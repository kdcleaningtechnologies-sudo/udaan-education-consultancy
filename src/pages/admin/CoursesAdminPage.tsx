import { useEffect, useState } from 'react'
import { toast } from 'sonner'
import { AdminHeader, Panel } from '@/components/admin/bits'
import { Button } from '@/components/ui/button'
import { Dialog } from '@/components/ui/dialog'
import { FieldError, Label, SelectInput, TextArea, TextInput } from '@/components/ui/field'
import { STANDARD_ADMISSION_PROCESS, STANDARD_DISCLAIMER, STANDARD_DOCUMENTS } from '@/lib/constants'
import { api } from '@/lib/data/api'
import { useAuth } from '@/lib/auth'
import { categoryLabel, slugify } from '@/lib/utils'
import { courseSchema } from '@/lib/validations'
import type { Course, CourseCategory, CourseInput } from '@/types'

const blank: CourseInput = {
  name: '',
  fullName: '',
  slug: '',
  category: 'undergraduate',
  shortDescription: '',
  overview: '',
  duration: 'As prescribed by the admitting university',
  eligibility: '',
  learningMode: '',
  admissionProcess: STANDARD_ADMISSION_PROCESS,
  documentsRequired: STANDARD_DOCUMENTS,
  disclaimer: STANDARD_DISCLAIMER,
  seoTitle: '',
  seoDescription: '',
  isPublished: false,
  sortOrder: 0,
}

export default function CoursesAdminPage() {
  const { profile } = useAuth()
  const [rows, setRows] = useState<Course[]>([])
  const [draft, setDraft] = useState<CourseInput | null>(null)
  const [error, setError] = useState('')

  function load() {
    api.listCourses().then(setRows)
  }
  useEffect(() => { load() }, [])
  if (profile?.role !== 'admin') return <p className="text-sm text-muted">Only an admin can change the public course catalogue.</p>

  async function save() {
    const parsed = courseSchema.safeParse(draft)
    if (!parsed.success || !draft) {
      setError(parsed.success ? 'Check the form.' : parsed.error.issues[0]?.message ?? 'Check the form.')
      return
    }
    try {
      await api.saveCourse({ ...draft, ...parsed.data, id: draft.id })
      setDraft(null)
      load()
      toast.success('Course saved.')
    } catch (caught) {
      setError(caught instanceof Error ? caught.message : 'Could not save the course.')
    }
  }

  return (
    <div>
      <AdminHeader title="Courses" text="Programme information shown on the website is edited here. Publishing a course does not claim that every university offers it." action={<Button type="button" onClick={() => { setError(''); setDraft(blank) }}>Add course</Button>} />
      <Panel>
        <table className="w-full min-w-[680px] text-left text-sm">
          <thead className="bg-surface text-xs uppercase tracking-wide text-muted"><tr><th className="px-4 py-3">Course</th><th className="px-4 py-3">Category</th><th className="px-4 py-3">Published</th><th className="px-4 py-3"></th></tr></thead>
          <tbody>
            {rows.map((course) => (
              <tr key={course.id} className="border-t border-line">
                <td className="px-4 py-3 font-medium">{course.fullName}<span className="block text-xs text-muted">/{course.slug}</span></td>
                <td className="px-4 py-3">{categoryLabel(course.category)}</td>
                <td className="px-4 py-3">{course.isPublished ? 'Yes' : 'No'}</td>
                <td className="px-4 py-3 text-right">
                  <button type="button" className="font-semibold text-action" onClick={() => { setError(''); setDraft(course) }}>Edit</button>
                  <button type="button" className="ml-3 font-semibold text-danger" onClick={() => void api.deleteCourse(course.id).then(load)}>Delete</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </Panel>
      <Dialog open={Boolean(draft)} onOpenChange={(open) => { if (!open) setDraft(null) }} title={draft?.id ? 'Edit course' : 'Add course'} description="Keep eligibility and the disclaimer specific. Do not promise admission.">
        {draft ? (
          <div className="grid gap-3 sm:grid-cols-2">
            <Field label="Course name" value={draft.name} onChange={(name) => setDraft({ ...draft, name, slug: draft.slug || slugify(name) })} />
            <Field label="Full name" value={draft.fullName} onChange={(fullName) => setDraft({ ...draft, fullName })} />
            <Field label="Slug" value={draft.slug} onChange={(slug) => setDraft({ ...draft, slug })} />
            <div>
              <Label>Category</Label>
              <SelectInput value={draft.category} onChange={(event) => setDraft({ ...draft, category: event.target.value as CourseCategory })}>
                <option value="undergraduate">Undergraduate</option>
                <option value="postgraduate">Postgraduate</option>
                <option value="online">Online</option>
                <option value="distance">Distance</option>
                <option value="vocational">Vocational</option>
                <option value="programmes">Programmes and fees</option>
              </SelectInput>
            </div>
            <Area label="Short description" value={draft.shortDescription} onChange={(shortDescription) => setDraft({ ...draft, shortDescription })} />
            <Area label="Overview" value={draft.overview} onChange={(overview) => setDraft({ ...draft, overview })} />
            <Area label="Eligibility" value={draft.eligibility} onChange={(eligibility) => setDraft({ ...draft, eligibility })} />
            <Field label="Learning mode" value={draft.learningMode} onChange={(learningMode) => setDraft({ ...draft, learningMode })} />
            <Field label="Duration" value={draft.duration} onChange={(duration) => setDraft({ ...draft, duration })} />
            <Area label="Admission process" value={draft.admissionProcess} onChange={(admissionProcess) => setDraft({ ...draft, admissionProcess })} />
            <Area label="Documents" value={draft.documentsRequired} onChange={(documentsRequired) => setDraft({ ...draft, documentsRequired })} />
            <Area label="Disclaimer" value={draft.disclaimer} onChange={(disclaimer) => setDraft({ ...draft, disclaimer })} />
            <Field label="SEO title" value={draft.seoTitle} onChange={(seoTitle) => setDraft({ ...draft, seoTitle })} />
            <Area label="SEO description" value={draft.seoDescription} onChange={(seoDescription) => setDraft({ ...draft, seoDescription })} />
            <Field label="Sort order" value={String(draft.sortOrder)} onChange={(value) => setDraft({ ...draft, sortOrder: Number(value) || 0 })} />
            <label className="flex items-center gap-2 text-sm font-medium text-navy"><input type="checkbox" checked={draft.isPublished} onChange={(event) => setDraft({ ...draft, isPublished: event.target.checked })} /> Published</label>
            {error ? <FieldError message={error} /> : null}
            <div className="sm:col-span-2"><Button type="button" onClick={() => void save()}>Save course</Button></div>
          </div>
        ) : null}
      </Dialog>
    </div>
  )
}

function Field({ label, value, onChange }: { label: string; value: string; onChange: (value: string) => void }) {
  return <div><Label>{label}</Label><TextInput value={value} onChange={(event) => onChange(event.target.value)} /></div>
}

function Area({ label, value, onChange }: { label: string; value: string; onChange: (value: string) => void }) {
  return <div className="sm:col-span-2"><Label>{label}</Label><TextArea value={value} onChange={(event) => onChange(event.target.value)} /></div>
}
