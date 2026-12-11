import { ArrowRight, ExternalLink, Search } from 'lucide-react'
import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { Button } from '@/components/ui/button'
import { TextInput } from '@/components/ui/field'
import { FEE_SOURCE_LABEL, FEE_SOURCE_NAME, FEE_SOURCE_SITE, feeFaculties, feeMetaBySlug, type FeeFacultyId } from '@/lib/data/fee-programmes'
import type { Course } from '@/types'

const facultyIds = new Set<string>(feeFaculties.map((faculty) => faculty.id))

export function FeeCatalogue({
  courses,
  mode,
  initialFaculty = null,
}: {
  courses: Course[]
  mode: 'summary' | 'full'
  initialFaculty?: string | null
}) {
  const starting = initialFaculty && facultyIds.has(initialFaculty) ? (initialFaculty as FeeFacultyId) : 'all'
  const [faculty, setFaculty] = useState<FeeFacultyId | 'all'>(starting)
  const [query, setQuery] = useState('')
  const groups = feeFaculties
    .map((item) => ({
      ...item,
      count: courses.filter((course) => feeMetaBySlug.get(course.slug)?.faculty === item.id).length,
    }))
    .filter((item) => item.count > 0)
  const filtered = useMemo(() => {
    const needle = query.trim().toLowerCase()
    return courses.filter((course) => {
      const meta = feeMetaBySlug.get(course.slug)
      if (faculty !== 'all' && meta?.faculty !== faculty) return false
      if (!needle) return true
      return course.fullName.toLowerCase().includes(needle) || (meta?.facultyLabel.toLowerCase().includes(needle) ?? false)
    })
  }, [courses, faculty, query])

  if (mode === 'summary') {
    return (
      <div>
        <p className="max-w-3xl text-sm leading-6 text-muted">
          {courses.length} programmes from the {FEE_SOURCE_NAME} {FEE_SOURCE_LABEL}. Yearly tuition follows that sheet. A counsellor confirms the current fee and eligibility before an application starts.
        </p>
        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {groups.map((group) => (
            <Link
              key={group.id}
              to={`/courses?category=programmes&faculty=${group.id}`}
              className="group flex items-center justify-between gap-4 rounded-3xl border border-line bg-surface/60 p-5 transition-all duration-200 hover:-translate-y-1 hover:border-action/40 hover:bg-white hover:shadow-[0_20px_40px_-28px_rgba(37,99,235,0.35)]"
            >
              <div>
                <span className="inline-flex rounded-full bg-action/10 px-2.5 py-0.5 text-xs font-semibold text-action">
                  {group.count} programmes
                </span>
                <h3 className="mt-2.5 font-heading text-lg font-bold text-navy group-hover:text-action">{group.label}</h3>
              </div>
              <span className="grid size-9 shrink-0 place-items-center rounded-xl bg-white text-action ring-1 ring-line transition group-hover:bg-action group-hover:text-white">
                <ArrowRight className="size-4" aria-hidden="true" />
              </span>
            </Link>
          ))}
        </div>
      </div>
    )
  }

  return (
    <div>
      <div className="rounded-2xl border border-line bg-surface/70 p-4 text-sm leading-6 text-muted">
        {courses.length} programmes from the {FEE_SOURCE_NAME}{' '}
        <a className="inline-flex items-center gap-1 font-semibold text-action hover:underline" href={FEE_SOURCE_SITE} target="_blank" rel="noreferrer">
          {FEE_SOURCE_LABEL}
          <ExternalLink className="size-3" aria-hidden="true" />
        </a>
        . The sheet says the admissions committee decides who is admitted. Where a list ends with “etc.”, only the named programmes are shown.
      </div>

      <div className="mt-5 flex flex-col gap-3">
        <div className="flex gap-2 overflow-x-auto pb-1 [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
          <LevelButton active={faculty === 'all'} onClick={() => setFaculty('all')}>All faculties</LevelButton>
          {groups.map((group) => (
            <LevelButton key={group.id} active={faculty === group.id} onClick={() => setFaculty(group.id)}>
              {group.label}
            </LevelButton>
          ))}
        </div>
        <label className="relative block w-full lg:max-w-sm">
          <span className="sr-only">Search programmes and fees</span>
          <Search className="pointer-events-none absolute left-3.5 top-1/2 size-4 -translate-y-1/2 text-muted" aria-hidden="true" />
          <TextInput
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Search by programme or faculty"
            className="pl-10"
          />
        </label>
      </div>

      <p className="mt-4 text-xs font-semibold uppercase tracking-[0.12em] text-muted">{filtered.length} matching programmes</p>

      {filtered.length === 0 ? (
        <div className="mt-4 rounded-3xl border border-dashed border-line bg-white p-8 text-center text-sm text-muted">
          No programme matches that search.
        </div>
      ) : (
        <>
          <div className="mt-4 grid gap-3 md:hidden">
            {filtered.map((course) => {
              const meta = feeMetaBySlug.get(course.slug)
              return (
                <article key={course.id} className="rounded-2xl border border-line bg-white p-4 shadow-xs">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="rounded-full bg-navy/5 px-2.5 py-0.5 text-xs font-semibold text-navy">{course.duration}</span>
                    {meta?.feeLabel ? (
                      <span className="rounded-full bg-emerald-50 px-2.5 py-0.5 text-xs font-bold text-success">{meta.feeLabel}</span>
                    ) : null}
                  </div>
                  <h3 className="mt-2.5 font-heading text-base font-bold text-navy">{course.fullName}</h3>
                  {meta?.eligibility ? <p className="mt-1.5 text-xs leading-5 text-muted">Eligibility: {meta.eligibility}</p> : null}
                  <div className="mt-4 flex flex-wrap gap-2">
                    <Button size="sm" variant="navy" className="flex-1" asChild>
                      <Link to={`/courses/${course.slug}`}>Explore Details</Link>
                    </Button>
                    <Button size="sm" variant="outline" className="flex-1" asChild>
                      <Link to={`/contact?course=${encodeURIComponent(course.name)}#enquiry`}>Enquire Now</Link>
                    </Button>
                  </div>
                </article>
              )
            })}
          </div>

          <div className="mt-4 hidden overflow-hidden rounded-3xl border border-line bg-white shadow-[0_12px_36px_-28px_rgba(20,43,74,0.45)] md:block">
            <table className="w-full text-left text-sm">
              <thead className="border-b border-line bg-surface/80 text-xs font-bold uppercase tracking-[0.1em] text-muted">
                <tr>
                  <th className="px-5 py-3.5">Programme</th>
                  <th className="px-5 py-3.5">Duration</th>
                  <th className="px-5 py-3.5">Eligibility</th>
                  <th className="px-5 py-3.5">Tuition fee</th>
                  <th className="px-5 py-3.5 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-line">
                {filtered.map((course) => {
                  const meta = feeMetaBySlug.get(course.slug)
                  return (
                    <tr key={course.id} className="transition-colors hover:bg-surface/60">
                      <td className="px-5 py-4 font-semibold text-navy">{course.fullName}</td>
                      <td className="px-5 py-4 whitespace-nowrap text-ink">{course.duration}</td>
                      <td className="max-w-xs px-5 py-4 text-muted">{meta?.eligibility}</td>
                      <td className="px-5 py-4 whitespace-nowrap font-semibold text-success">{meta?.feeLabel}</td>
                      <td className="px-5 py-4">
                        <div className="flex justify-end gap-2">
                          <Button size="sm" variant="navy" asChild><Link to={`/courses/${course.slug}`}>Explore Details</Link></Button>
                          <Button size="sm" variant="outline" asChild><Link to={`/contact?course=${encodeURIComponent(course.name)}#enquiry`}>Enquire Now</Link></Button>
                        </div>
                      </td>
                    </tr>
                  )
                })}
              </tbody>
            </table>
          </div>
        </>
      )}
    </div>
  )
}

function LevelButton({ active, onClick, children }: { active: boolean; onClick: () => void; children: string }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`shrink-0 cursor-pointer rounded-full border px-4 py-2 text-xs font-semibold transition sm:text-sm ${
        active
          ? 'border-navy bg-navy text-white shadow-xs'
          : 'border-line bg-white text-navy hover:border-navy/30 hover:bg-surface'
      }`}
    >
      {children}
    </button>
  )
}
