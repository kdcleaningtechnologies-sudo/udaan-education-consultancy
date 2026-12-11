import { useEffect, useState } from 'react'
import { toast } from 'sonner'
import { AdminHeader, Panel } from '@/components/admin/bits'
import { Button } from '@/components/ui/button'
import { Dialog } from '@/components/ui/dialog'
import { FieldError, Label, SelectInput, TextArea, TextInput } from '@/components/ui/field'
import { LEARNING_MODES, STANDARD_DISCLAIMER } from '@/lib/constants'
import { api } from '@/lib/data/api'
import { useAuth } from '@/lib/auth'
import { slugify } from '@/lib/utils'
import { universitySchema } from '@/lib/validations'
import type { Course, PartnershipStatus, University, UniversityInput } from '@/types'

const modes = LEARNING_MODES.filter((mode) => mode !== 'Not sure yet')

const blank: UniversityInput = {
  name: '',
  slug: '',
  logoUrl: '',
  websiteUrl: 'https://',
  learningModes: [],
  overview: '',
  partnershipStatus: 'pending',
  verificationNotes: '',
  disclaimer: STANDARD_DISCLAIMER,
  seoTitle: '',
  seoDescription: '',
  isPublished: false,
  sortOrder: 0,
}

export default function UniversitiesAdminPage() {
  const { profile } = useAuth()
  const [rows, setRows] = useState<University[]>([])
  const [courses, setCourses] = useState<Course[]>([])
  const [draft, setDraft] = useState<UniversityInput | null>(null)
  const [current, setCurrent] = useState<University | null>(null)
  const [error, setError] = useState('')
  const [programmeCourse, setProgrammeCourse] = useState('')
  const [programmeMode, setProgrammeMode] = useState('Online')
  const [programmeNotes, setProgrammeNotes] = useState('')

  function load() {
    Promise.all([api.listUniversities(), api.listCourses()]).then(([universities, courseRows]) => {
      setRows(universities)
      setCourses(courseRows)
    })
  }
  useEffect(() => { load() }, [])
  if (profile?.role !== 'admin') return <p className="text-sm text-muted">Only an admin can publish a university, and only after verification.</p>

  async function save() {
    const parsed = universitySchema.safeParse({ ...draft, learningModes: draft?.learningModes ?? [] })
    if (!parsed.success || !draft) {
      setError(parsed.success ? 'Check the form.' : parsed.error.issues[0]?.message ?? 'Check the form.')
      return
    }
    try {
      const saved = await api.saveUniversity({ ...draft, ...parsed.data, id: draft.id })
      toast.success('University saved.')
      setError('')
      setDraft(saved)
      setCurrent(saved)
      load()
    } catch (caught) {
      setError(caught instanceof Error ? caught.message : 'Could not save the university.')
    }
  }

  return (
    <div>
      <AdminHeader title="Universities" text="Leave partnership status as pending until you have recorded how the relationship was verified. Pending universities stay off the public website." action={<Button type="button" onClick={() => { setError(''); setCurrent(null); setDraft(blank) }}>Add university</Button>} />
      <Panel>
        <table className="w-full min-w-[720px] text-left text-sm">
          <thead className="bg-surface text-xs uppercase tracking-wide text-muted"><tr><th className="px-4 py-3">University</th><th className="px-4 py-3">Status</th><th className="px-4 py-3">Published</th><th className="px-4 py-3"></th></tr></thead>
          <tbody>
            {rows.map((university) => (
              <tr key={university.id} className="border-t border-line">
                <td className="px-4 py-3 font-medium">{university.name}</td>
                <td className="px-4 py-3 capitalize">{university.partnershipStatus}</td>
                <td className="px-4 py-3">{university.isPublished ? 'Yes' : 'No'}</td>
                <td className="px-4 py-3 text-right">
                  <button type="button" className="font-semibold text-action" onClick={() => { setError(''); setCurrent(university); setDraft(university) }}>Edit</button>
                  <button type="button" className="ml-3 font-semibold text-danger" onClick={() => void api.deleteUniversity(university.id).then(load)}>Delete</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </Panel>
      <Dialog open={Boolean(draft)} onOpenChange={(open) => { if (!open) { setDraft(null); setCurrent(null) } }} title="University record" description="Publishing is allowed only when the status is verified and the verification note explains the evidence.">
        {draft ? (
          <div className="grid gap-3">
            <Field label="Name" value={draft.name} onChange={(name) => setDraft({ ...draft, name, slug: draft.slug || slugify(name) })} />
            <Field label="Slug" value={draft.slug} onChange={(slug) => setDraft({ ...draft, slug })} />
            <Field label="Official website" value={draft.websiteUrl} onChange={(websiteUrl) => setDraft({ ...draft, websiteUrl })} />
            <Field label="Logo URL" value={draft.logoUrl} onChange={(logoUrl) => setDraft({ ...draft, logoUrl })} />
            <label className="text-sm font-medium text-navy">
              Upload logo
              <input className="mt-1 block w-full text-sm" type="file" accept="image/*" onChange={(event) => {
                const file = event.target.files?.[0]
                if (!file || !draft) return
                void api.uploadLogo(file).then((logoUrl) => setDraft({ ...draft, logoUrl })).catch((caught: unknown) => setError(caught instanceof Error ? caught.message : 'Upload failed.'))
              }} />
            </label>
            <div>
              <Label>Learning modes</Label>
              <div className="mt-2 grid gap-2">
                {modes.map((mode) => (
                  <label key={mode} className="flex items-center gap-2 text-sm">
                    <input type="checkbox" checked={draft.learningModes.includes(mode)} onChange={(event) => {
                      const learningModes = event.target.checked ? [...draft.learningModes, mode] : draft.learningModes.filter((item) => item !== mode)
                      setDraft({ ...draft, learningModes })
                    }} />
                    {mode}
                  </label>
                ))}
              </div>
            </div>
            <div><Label>Overview</Label><TextArea value={draft.overview} onChange={(event) => setDraft({ ...draft, overview: event.target.value })} /></div>
            <div>
              <Label>Partnership status</Label>
              <SelectInput value={draft.partnershipStatus} onChange={(event) => setDraft({ ...draft, partnershipStatus: event.target.value as PartnershipStatus, isPublished: event.target.value === 'verified' ? draft.isPublished : false })}>
                <option value="pending">Pending</option>
                <option value="verified">Verified</option>
                <option value="suspended">Suspended</option>
              </SelectInput>
            </div>
            <div><Label>Verification notes</Label><TextArea value={draft.verificationNotes} onChange={(event) => setDraft({ ...draft, verificationNotes: event.target.value })} /></div>
            <div><Label>Disclaimer</Label><TextArea value={draft.disclaimer} onChange={(event) => setDraft({ ...draft, disclaimer: event.target.value })} /></div>
            <Field label="SEO title" value={draft.seoTitle} onChange={(seoTitle) => setDraft({ ...draft, seoTitle })} />
            <div><Label>SEO description</Label><TextArea value={draft.seoDescription} onChange={(event) => setDraft({ ...draft, seoDescription: event.target.value })} /></div>
            <label className="flex items-center gap-2 text-sm font-medium"><input type="checkbox" checked={draft.isPublished} disabled={draft.partnershipStatus !== 'verified'} onChange={(event) => setDraft({ ...draft, isPublished: event.target.checked })} /> Publish on the website</label>
            {error ? <FieldError message={error} /> : null}
            <Button type="button" onClick={() => void save()}>Save university</Button>
            {current ? (
              <div className="rounded-2xl bg-surface p-4">
                <h3 className="font-semibold text-navy">Programmes</h3>
                <ul className="mt-2 space-y-2 text-sm">
                  {current.programmes.map((programme) => (
                    <li key={programme.id} className="flex items-center justify-between gap-2">
                      <span>{programme.courseName} · {programme.learningMode}</span>
                      <button type="button" className="text-danger" onClick={() => void api.deleteProgramme(programme.id).then(async () => {
                        const fresh = await api.listUniversities()
                        const next = fresh.find((item) => item.id === current.id) ?? null
                        setCurrent(next)
                        setRows(fresh)
                      })}>Remove</button>
                    </li>
                  ))}
                </ul>
                <div className="mt-3 grid gap-2">
                  <SelectInput value={programmeCourse} onChange={(event) => setProgrammeCourse(event.target.value)}>
                    <option value="">Select course</option>
                    {courses.map((course) => <option key={course.id} value={course.id}>{course.fullName}</option>)}
                  </SelectInput>
                  <TextInput value={programmeMode} onChange={(event) => setProgrammeMode(event.target.value)} placeholder="Learning mode" />
                  <TextArea value={programmeNotes} onChange={(event) => setProgrammeNotes(event.target.value)} placeholder="University-specific eligibility notes" />
                  <Button type="button" variant="outline" onClick={() => {
                    if (!programmeCourse) return
                    void api.saveProgramme({ courseId: programmeCourse, universityId: current.id, learningMode: programmeMode, eligibilityNotes: programmeNotes, isPublished: true }).then(async () => {
                      const fresh = await api.listUniversities()
                      setRows(fresh)
                      setCurrent(fresh.find((item) => item.id === current.id) ?? null)
                      setProgrammeNotes('')
                      toast.success('Programme linked.')
                    })
                  }}>Add programme</Button>
                </div>
              </div>
            ) : <p className="text-sm text-muted">Save the university before linking programmes.</p>}
          </div>
        ) : null}
      </Dialog>
    </div>
  )
}

function Field({ label, value, onChange }: { label: string; value: string; onChange: (value: string) => void }) {
  return <div><Label>{label}</Label><TextInput value={value} onChange={(event) => onChange(event.target.value)} /></div>
}
