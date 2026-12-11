import { useEffect, useState } from 'react'
import { toast } from 'sonner'
import { AdminHeader, Panel } from '@/components/admin/bits'
import { Button } from '@/components/ui/button'
import { Dialog } from '@/components/ui/dialog'
import { Label, SelectInput, TextArea, TextInput } from '@/components/ui/field'
import { api } from '@/lib/data/api'
import { useAuth } from '@/lib/auth'
import type { Course, Faq, FaqInput } from '@/types'

const blank: FaqInput = { question: '', answer: '', category: 'general', courseId: null, isPublished: true, sortOrder: 0 }

export default function FaqsAdminPage() {
  const { profile } = useAuth()
  const [rows, setRows] = useState<Faq[]>([])
  const [courses, setCourses] = useState<Course[]>([])
  const [draft, setDraft] = useState<FaqInput | null>(null)
  useEffect(() => {
    Promise.all([api.listFaqs(), api.listCourses()]).then(([faqs, courseRows]) => {
      setRows(faqs)
      setCourses(courseRows)
    })
  }, [])
  if (profile?.role !== 'admin') return <p className="text-sm text-muted">Only an admin can edit FAQs.</p>

  return (
    <div>
      <AdminHeader title="FAQs" text="Answers should stay accurate. Do not add claims about recognition that a counsellor has not checked." action={<Button type="button" onClick={() => setDraft(blank)}>Add FAQ</Button>} />
      <Panel>
        <table className="w-full min-w-[640px] text-left text-sm">
          <thead className="bg-surface text-xs uppercase tracking-wide text-muted"><tr><th className="px-4 py-3">Question</th><th className="px-4 py-3">Published</th><th></th></tr></thead>
          <tbody>
            {rows.map((faq) => (
              <tr key={faq.id} className="border-t border-line">
                <td className="px-4 py-3">{faq.question}</td>
                <td className="px-4 py-3">{faq.isPublished ? 'Yes' : 'No'}</td>
                <td className="px-4 py-3 text-right">
                  <button type="button" className="font-semibold text-action" onClick={() => setDraft(faq)}>Edit</button>
                  <button type="button" className="ml-3 text-danger" onClick={() => void api.deleteFaq(faq.id).then(() => api.listFaqs().then(setRows))}>Delete</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </Panel>
      <Dialog open={Boolean(draft)} onOpenChange={(open) => { if (!open) setDraft(null) }} title="FAQ">
        {draft ? (
          <div className="grid gap-3">
            <div><Label>Question</Label><TextInput value={draft.question} onChange={(event) => setDraft({ ...draft, question: event.target.value })} /></div>
            <div><Label>Answer</Label><TextArea value={draft.answer} onChange={(event) => setDraft({ ...draft, answer: event.target.value })} /></div>
            <div>
              <Label>Related course</Label>
              <SelectInput value={draft.courseId ?? ''} onChange={(event) => setDraft({ ...draft, courseId: event.target.value || null })}>
                <option value="">General</option>
                {courses.map((course) => <option key={course.id} value={course.id}>{course.fullName}</option>)}
              </SelectInput>
            </div>
            <label className="text-sm"><input type="checkbox" checked={draft.isPublished} onChange={(event) => setDraft({ ...draft, isPublished: event.target.checked })} /> Published</label>
            <Button type="button" onClick={() => {
              if (draft.question.trim().length < 8 || draft.answer.trim().length < 8) return
              void api.saveFaq(draft).then(async () => {
                setDraft(null)
                setRows(await api.listFaqs())
                toast.success('FAQ saved.')
              })
            }}>Save</Button>
          </div>
        ) : null}
      </Dialog>
    </div>
  )
}
