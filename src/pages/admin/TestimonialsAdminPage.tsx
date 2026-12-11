import { useEffect, useState } from 'react'
import { toast } from 'sonner'
import { AdminHeader, Panel } from '@/components/admin/bits'
import { Button } from '@/components/ui/button'
import { Dialog } from '@/components/ui/dialog'
import { FieldError, Label, TextArea, TextInput } from '@/components/ui/field'
import { api } from '@/lib/data/api'
import { useAuth } from '@/lib/auth'
import { testimonialSchema } from '@/lib/validations'
import type { Testimonial, TestimonialInput } from '@/types'

const blank: TestimonialInput = {
  studentName: '',
  programmeLabel: '',
  quote: '',
  isSample: false,
  isVerified: false,
  consentNote: '',
  isPublished: false,
  sortOrder: 0,
}

export default function TestimonialsAdminPage() {
  const { profile } = useAuth()
  const [rows, setRows] = useState<Testimonial[]>([])
  const [draft, setDraft] = useState<TestimonialInput | null>(null)
  const [error, setError] = useState('')
  useEffect(() => { api.listTestimonials().then(setRows) }, [])
  if (profile?.role !== 'admin') return <p className="text-sm text-muted">Only an admin can publish a testimonial.</p>

  async function save() {
    const parsed = testimonialSchema.safeParse(draft)
    if (!parsed.success || !draft) {
      setError(parsed.success ? 'Check the form.' : parsed.error.issues[0]?.message ?? 'Check the form.')
      return
    }
    try {
      await api.saveTestimonial({ ...draft, ...parsed.data, id: draft.id })
      setDraft(null)
      setRows(await api.listTestimonials())
      toast.success('Testimonial saved.')
    } catch (caught) {
      setError(caught instanceof Error ? caught.message : 'Could not save.')
    }
  }

  return (
    <div>
      <AdminHeader title="Testimonials" text="Sample quotes stay unpublished. A review can go live only after it is marked verified and the consent note is filled in." action={<Button type="button" onClick={() => { setError(''); setDraft(blank) }}>Add testimonial</Button>} />
      <Panel>
        <table className="w-full min-w-[680px] text-left text-sm">
          <thead className="bg-surface text-xs uppercase tracking-wide text-muted"><tr><th className="px-4 py-3">Student</th><th className="px-4 py-3">Sample</th><th className="px-4 py-3">Verified</th><th className="px-4 py-3">Published</th><th></th></tr></thead>
          <tbody>
            {rows.map((item) => (
              <tr key={item.id} className="border-t border-line">
                <td className="px-4 py-3">{item.studentName}</td>
                <td className="px-4 py-3">{item.isSample ? 'Yes' : 'No'}</td>
                <td className="px-4 py-3">{item.isVerified ? 'Yes' : 'No'}</td>
                <td className="px-4 py-3">{item.isPublished ? 'Yes' : 'No'}</td>
                <td className="px-4 py-3 text-right">
                  <button type="button" className="font-semibold text-action" onClick={() => { setError(''); setDraft(item) }}>Edit</button>
                  <button type="button" className="ml-3 text-danger" onClick={() => void api.deleteTestimonial(item.id).then(() => api.listTestimonials().then(setRows))}>Delete</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </Panel>
      <Dialog open={Boolean(draft)} onOpenChange={(open) => { if (!open) setDraft(null) }} title="Testimonial">
        {draft ? (
          <div className="grid gap-3">
            <div><Label>Student name</Label><TextInput value={draft.studentName} onChange={(event) => setDraft({ ...draft, studentName: event.target.value })} /></div>
            <div><Label>Programme label</Label><TextInput value={draft.programmeLabel} onChange={(event) => setDraft({ ...draft, programmeLabel: event.target.value })} /></div>
            <div><Label>Quote</Label><TextArea value={draft.quote} onChange={(event) => setDraft({ ...draft, quote: event.target.value })} /></div>
            <div><Label>Consent note</Label><TextArea value={draft.consentNote} onChange={(event) => setDraft({ ...draft, consentNote: event.target.value })} /></div>
            <label className="text-sm"><input type="checkbox" checked={draft.isSample} onChange={(event) => setDraft({ ...draft, isSample: event.target.checked, isPublished: event.target.checked ? false : draft.isPublished })} /> Sample content</label>
            <label className="text-sm"><input type="checkbox" checked={draft.isVerified} onChange={(event) => setDraft({ ...draft, isVerified: event.target.checked })} /> Verified with the student</label>
            <label className="text-sm"><input type="checkbox" checked={draft.isPublished} disabled={draft.isSample || !draft.isVerified} onChange={(event) => setDraft({ ...draft, isPublished: event.target.checked })} /> Publish</label>
            {error ? <FieldError message={error} /> : null}
            <Button type="button" onClick={() => void save()}>Save</Button>
          </div>
        ) : null}
      </Dialog>
    </div>
  )
}
