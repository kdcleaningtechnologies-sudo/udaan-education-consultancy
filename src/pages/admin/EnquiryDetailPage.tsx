import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { toast } from 'sonner'
import { AdminHeader } from '@/components/admin/bits'
import { StatusBadge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Label, SelectInput, TextArea } from '@/components/ui/field'
import { api } from '@/lib/data/api'
import { useAuth } from '@/lib/auth'
import { formatDate, formatMobile } from '@/lib/utils'
import { ENQUIRY_STATUSES, type Application, type Counsellor, type Enquiry, type EnquiryStatus, type FollowUpNote } from '@/types'

export default function EnquiryDetailPage() {
  const { id = '' } = useParams()
  const { profile } = useAuth()
  const canEdit = profile?.role === 'admin' || profile?.role === 'counsellor'
  const [enquiry, setEnquiry] = useState<Enquiry | null>(null)
  const [notes, setNotes] = useState<FollowUpNote[]>([])
  const [counsellors, setCounsellors] = useState<Counsellor[]>([])
  const [application, setApplication] = useState<Application | null>(null)
  const [note, setNote] = useState('')
  const [error, setError] = useState('')

  async function load() {
    const [record, noteRows, counsellorRows, linked] = await Promise.all([
      api.getEnquiry(id),
      api.listNotes(id),
      api.listCounsellors(),
      api.getApplicationForEnquiry(id),
    ])
    setEnquiry(record)
    setNotes(noteRows)
    setCounsellors(counsellorRows.filter((item) => item.isActive))
    setApplication(linked)
  }

  useEffect(() => {
    load().catch((caught: unknown) => setError(caught instanceof Error ? caught.message : 'Unable to open this enquiry.'))
  }, [id])

  if (error) return <p className="text-sm text-danger">{error}</p>
  if (!enquiry) return <div className="h-64 animate-pulse rounded-3xl bg-white" />

  async function saveStatus(status: EnquiryStatus) {
    try {
      setEnquiry(await api.updateEnquiry(enquiry!.id, { status }))
      toast.success('Status updated.')
    } catch (caught) {
      toast.error(caught instanceof Error ? caught.message : 'Could not update status.')
    }
  }

  async function assign(counsellorId: string) {
    try {
      setEnquiry(await api.updateEnquiry(enquiry!.id, { assignedCounsellorId: counsellorId || null }))
      toast.success('Assignment saved.')
    } catch (caught) {
      toast.error(caught instanceof Error ? caught.message : 'Could not assign this enquiry.')
    }
  }

  async function addNote() {
    try {
      await api.addNote(enquiry!.id, note, profile?.fullName || 'Staff', profile?.id && profile.id !== 'preview-admin' ? profile.id : null)
      setNote('')
      setNotes(await api.listNotes(enquiry!.id))
    } catch (caught) {
      toast.error(caught instanceof Error ? caught.message : 'Could not save the note.')
    }
  }

  return (
    <div>
      <AdminHeader title={enquiry.leadId} text="Student contact details stay inside the dashboard. The public tracking page only confirms a matching reference and mobile number." action={<Button variant="outline" asChild><Link to="/admin/enquiries">All enquiries</Link></Button>} />
      <div className="grid gap-4 lg:grid-cols-[1.1fr_0.9fr]">
        <section className="rounded-2xl border border-line bg-white p-5">
          <div className="flex items-center justify-between gap-3">
            <h2 className="font-heading text-xl font-semibold text-navy">{enquiry.fullName}</h2>
            <StatusBadge status={enquiry.status} />
          </div>
          <dl className="mt-4 grid gap-3 text-sm sm:grid-cols-2">
            <Item label="Mobile" value={formatMobile(enquiry.mobile)} />
            <Item label="Email" value={enquiry.email} />
            <Item label="Qualification" value={enquiry.qualification} />
            <Item label="Course" value={enquiry.courseInterest} />
            <Item label="Learning mode" value={enquiry.learningMode} />
            <Item label="State" value={enquiry.state} />
            <Item label="University preference" value={enquiry.universityPreference || 'Not specified'} />
            <Item label="Enquiry date" value={formatDate(enquiry.createdAt)} />
          </dl>
          {enquiry.message ? <p className="mt-4 rounded-xl bg-surface p-3 text-sm leading-6">{enquiry.message}</p> : null}
          {application ? <p className="mt-4 text-sm">Application reference: <strong>{application.referenceCode}</strong></p> : null}
        </section>
        <section className="space-y-4">
          <div className="rounded-2xl border border-line bg-white p-5">
            <Label htmlFor="status">Status</Label>
            <SelectInput id="status" value={enquiry.status} disabled={!canEdit} onChange={(event) => void saveStatus(event.target.value as EnquiryStatus)}>
              {ENQUIRY_STATUSES.map((item) => <option key={item.value} value={item.value}>{item.label}</option>)}
            </SelectInput>
            <div className="mt-4">
              <Label htmlFor="assignee">Assign counsellor</Label>
              <SelectInput id="assignee" value={enquiry.assignedCounsellorId ?? ''} disabled={!canEdit} onChange={(event) => void assign(event.target.value)}>
                <option value="">Unassigned</option>
                {counsellors.map((counsellor) => <option key={counsellor.id} value={counsellor.id}>{counsellor.fullName}</option>)}
              </SelectInput>
            </div>
          </div>
          <div className="rounded-2xl border border-line bg-white p-5">
            <h2 className="font-heading text-lg font-semibold text-navy">Follow-up notes</h2>
            <div className="mt-3 space-y-3">
              {notes.length === 0 ? <p className="text-sm text-muted">No notes yet.</p> : notes.map((entry) => (
                <article key={entry.id} className="rounded-xl bg-surface p-3 text-sm">
                  <p>{entry.note}</p>
                  <p className="mt-1 text-xs text-muted">{entry.authorName} · {formatDate(entry.createdAt)}</p>
                </article>
              ))}
            </div>
            {canEdit ? (
              <div className="mt-4">
                <TextArea value={note} onChange={(event) => setNote(event.target.value)} placeholder="What was discussed?" />
                <Button className="mt-3" type="button" onClick={() => void addNote()}>Save note</Button>
              </div>
            ) : null}
          </div>
        </section>
      </div>
    </div>
  )
}

function Item({ label, value }: { label: string; value: string }) {
  return <div><dt className="text-muted">{label}</dt><dd className="font-medium text-navy">{value}</dd></div>
}
