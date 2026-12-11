const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
}

Deno.serve(async (request) => {
  if (request.method === 'OPTIONS') {
    return new Response('ok', { headers: corsHeaders })
  }

  try {
    const { leadId } = await request.json()
    if (typeof leadId !== 'string' || !leadId.startsWith('UDN-')) {
      return json({ emailed: false, reason: 'invalid_reference' }, 400)
    }

    const supabaseUrl = Deno.env.get('SUPABASE_URL')
    const serviceKey = Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')
    if (!supabaseUrl || !serviceKey) {
      return json({ emailed: false, reason: 'function_not_configured' }, 500)
    }

    const enquiryResponse = await fetch(
      `${supabaseUrl}/rest/v1/enquiries?lead_id=eq.${encodeURIComponent(leadId)}&select=id,lead_id,full_name,email,mobile,course_interest,created_at,email_notified_at`,
      {
        headers: {
          apikey: serviceKey,
          Authorization: `Bearer ${serviceKey}`,
        },
      },
    )
    const enquiries = await enquiryResponse.json()
    const enquiry = Array.isArray(enquiries) ? enquiries[0] : null
    if (!enquiry) return json({ emailed: false, reason: 'not_found' }, 404)
    if (enquiry.email_notified_at) return json({ emailed: false, reason: 'already_sent' })

    const age = Date.now() - new Date(enquiry.created_at).getTime()
    if (age > 15 * 60 * 1000) return json({ emailed: false, reason: 'expired' })

    const settingsResponse = await fetch(
      `${supabaseUrl}/rest/v1/website_settings?key=eq.notifications&select=value`,
      { headers: { apikey: serviceKey, Authorization: `Bearer ${serviceKey}` } },
    )
    const settingsRows = await settingsResponse.json()
    const to = Array.isArray(settingsRows) ? settingsRows[0]?.value?.notificationEmail : ''
    const resendKey = Deno.env.get('RESEND_API_KEY')
    const from = Deno.env.get('NOTIFY_FROM_EMAIL')

    if (!to || !resendKey || !from) {
      return json({ emailed: false, reason: 'email_not_configured' })
    }

    const emailResponse = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${resendKey}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        from,
        to: [to],
        subject: `New Udaan enquiry ${enquiry.lead_id}`,
        text: `${enquiry.full_name} enquired about ${enquiry.course_interest}.\nMobile: ${enquiry.mobile}\nEmail: ${enquiry.email}\nEnquiry ID: ${enquiry.lead_id}`,
      }),
    })

    if (!emailResponse.ok) return json({ emailed: false, reason: 'provider_error' }, 502)

    await fetch(`${supabaseUrl}/rest/v1/enquiries?id=eq.${enquiry.id}`, {
      method: 'PATCH',
      headers: {
        apikey: serviceKey,
        Authorization: `Bearer ${serviceKey}`,
        'Content-Type': 'application/json',
        Prefer: 'return=minimal',
      },
      body: JSON.stringify({ email_notified_at: new Date().toISOString() }),
    })

    return json({ emailed: true })
  } catch {
    return json({ emailed: false, reason: 'unexpected_error' }, 500)
  }
})

function json(body: unknown, status = 200) {
  return new Response(JSON.stringify(body), {
    status,
    headers: { ...corsHeaders, 'Content-Type': 'application/json' },
  })
}
