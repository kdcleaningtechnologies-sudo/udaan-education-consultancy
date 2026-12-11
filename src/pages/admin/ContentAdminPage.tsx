import { useEffect, useState } from 'react'
import { toast } from 'sonner'
import { AdminHeader } from '@/components/admin/bits'
import { Button } from '@/components/ui/button'
import { Label, TextArea, TextInput } from '@/components/ui/field'
import { DEFAULT_SETTINGS } from '@/lib/constants'
import { api, dataMode } from '@/lib/data/api'
import { previewApi } from '@/lib/data/preview-repository'
import { useSite } from '@/lib/site'
import { useAuth } from '@/lib/auth'
import type { SiteSettings } from '@/types'

const fields: { key: keyof SiteSettings; label: string; area?: boolean }[] = [
  { key: 'announcement', label: 'Announcement bar' },
  { key: 'aboutIntro', label: 'About introduction', area: true },
  { key: 'seoDescription', label: 'Default SEO description', area: true },
  { key: 'contactEmail', label: 'Contact email' },
  { key: 'contactPhone', label: 'Contact phone' },
  { key: 'whatsappNumber', label: 'WhatsApp number' },
  { key: 'whatsappMessage', label: 'Default WhatsApp message', area: true },
  { key: 'address', label: 'Address', area: true },
  { key: 'officeHours', label: 'Office hours' },
  { key: 'socialInstagram', label: 'Instagram URL' },
  { key: 'socialFacebook', label: 'Facebook URL' },
  { key: 'socialLinkedin', label: 'LinkedIn URL' },
  { key: 'socialYoutube', label: 'YouTube URL' },
  { key: 'gaMeasurementId', label: 'Google Analytics measurement ID' },
  { key: 'notificationEmail', label: 'Admin notification email' },
]

export default function ContentAdminPage() {
  const { profile } = useAuth()
  const { refresh } = useSite()
  const [settings, setSettings] = useState<SiteSettings>(DEFAULT_SETTINGS)
  useEffect(() => {
    api.getAdminSettings().then(setSettings).catch(() => setSettings(DEFAULT_SETTINGS))
  }, [])
  if (profile?.role !== 'admin') return <p className="text-sm text-muted">Only an admin can edit website content and contact settings.</p>

  return (
    <div>
      <AdminHeader title="Website content" text="Contact details, the announcement and WhatsApp stay empty until you add them. Do not invent a phone number." />
      <form className="grid max-w-3xl gap-4" onSubmit={(event) => {
        event.preventDefault()
        void api.saveAdminSettings(settings).then(async () => {
          await refresh()
          toast.success('Website settings saved.')
        })
      }}>
        {fields.map((field) => (
          <div key={field.key}>
            <Label htmlFor={field.key}>{field.label}</Label>
            {field.area ? (
              <TextArea id={field.key} value={settings[field.key]} onChange={(event) => setSettings({ ...settings, [field.key]: event.target.value })} />
            ) : (
              <TextInput id={field.key} value={settings[field.key]} onChange={(event) => setSettings({ ...settings, [field.key]: event.target.value })} />
            )}
          </div>
        ))}
        <Button type="submit">Save content</Button>
      </form>
      {dataMode === 'preview' ? (
        <Button type="button" variant="outline" className="mt-6" onClick={() => { previewApi.resetPreview(); window.location.reload() }}>
          Reset local preview data
        </Button>
      ) : null}
    </div>
  )
}
