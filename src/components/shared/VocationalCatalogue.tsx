import { ArrowRight, ExternalLink, Search } from 'lucide-react'
import { useMemo, useState, type ReactNode } from 'react'
import { Link } from 'react-router-dom'
import { Button } from '@/components/ui/button'
import { TextInput } from '@/components/ui/field'
import {
  VOCATIONAL_SOURCE_NAME,
  VOCATIONAL_SOURCE_URL,
  vocationalLevelForSlug,
  vocationalLevels,
  type VocationalLevelId,
} from '@/lib/data/vocational'
import type { Course } from '@/types'

const levelIds = new Set<string>(vocationalLevels.map((level) => level.id))

export function VocationalCatalogue({
  courses,
  mode,
  initialLevel = null,
}: {
  courses: Course[]
  mode: 'summary' | 'full'
  initialLevel?: string | null
}) {
  const startingLevel = initialLevel && levelIds.has(initialLevel) ? (initialLevel as VocationalLevelId) : 'all'
  const [level, setLevel] = useState<VocationalLevelId | 'all'>(startingLevel)
  const [query, setQuery] = useState('')
  const groups = vocationalLevels.map((item) => ({
    ...item,
    count: courses.filter((course) => vocationalLevelForSlug(course.slug)?.id === item.id).length,
  }))
  const filtered = useMemo(() => {
    const needle = query.trim().toLowerCase()
    return courses.filter((course) => {
      const meta = vocationalLevelForSlug(course.slug)
      if (level !== 'all' && meta?.id !== level) return false
      if (!needle) return true
      return course.fullName.toLowerCase().includes(needle)
    })
  }, [courses, level, query])

  if (mode === 'summary') {
    return (
      <div>
        <p className="max-w-3xl text-sm leading-6 text-muted">
          Certificate, diploma, advanced diploma, B.Voc and M.Voc programmes listed from{' '}
          <a className="inline-flex items-center gap-1 font-semibold text-action hover:underline" href={VOCATIONAL_SOURCE_URL} target="_blank" rel="noreferrer">
            {VOCATIONAL_SOURCE_NAME}’s vocational page
            <ExternalLink className="size-3" aria-hidden="true" />
          </a>
          . Duration, eligibility and NSQF level follow that page. The university card appears here only after partnership verification.
        </p>
        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
          {groups.map((group) => (
            <Link
              key={group.id}
              to={`/courses?category=vocational&level=${group.id}`}
              className="group flex flex-col justify-between rounded-3xl border border-line bg-surface/60 p-5 transition-all duration-200 hover:-translate-y-1 hover:border-action/40 hover:bg-white hover:shadow-[0_20px_40px_-28px_rgba(37,99,235,0.35)]"
            >
              <div>
                <span className="inline-flex rounded-full bg-action/10 px-2.5 py-0.5 text-xs font-semibold text-action">
                  {group.count} programmes
                </span>
                <h3 className="mt-3 font-heading text-lg font-bold text-navy group-hover:text-action">{group.label}</h3>
                <p className="mt-2 text-sm font-medium text-ink">{group.duration}</p>
                <p className="mt-0.5 text-xs text-muted">NSQF level {group.nsqf}</p>
              </div>
              <span className="mt-4 inline-flex items-center gap-1 text-xs font-semibold text-action">
                Browse level <ArrowRight className="size-3.5 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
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
        {courses.length} programmes from{' '}
        <a className="inline-flex items-center gap-1 font-semibold text-action hover:underline" href={VOCATIONAL_SOURCE_URL} target="_blank" rel="noreferrer">
          {VOCATIONAL_SOURCE_NAME}’s vocational admissions page
          <ExternalLink className="size-3" aria-hidden="true" />
        </a>
        . A counsellor confirms the current session before an application starts.
      </div>

      <div className="mt-5 flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
        <div className="flex gap-2 overflow-x-auto pb-1 [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
          <LevelButton active={level === 'all'} onClick={() => setLevel('all')}>All ({courses.length})</LevelButton>
          {groups.map((group) => (
            <LevelButton key={group.id} active={level === group.id} onClick={() => setLevel(group.id)}>
              {group.label} ({group.count})
            </LevelButton>
          ))}
        </div>
        <label className="relative block w-full lg:max-w-xs">
          <span className="sr-only">Search vocational programmes</span>
          <Search className="pointer-events-none absolute left-3.5 top-1/2 size-4 -translate-y-1/2 text-muted" aria-hidden="true" />
          <TextInput
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Search vocational programmes"
            className="pl-10"
          />
        </label>
      </div>

      <p className="mt-4 text-xs font-semibold uppercase tracking-[0.12em] text-muted">{filtered.length} matching programmes</p>

      {filtered.length === 0 ? (
        <div className="mt-4 rounded-3xl border border-dashed border-line bg-white p-8 text-center text-sm text-muted">
          No programme matches that search. Try another name or award level.
        </div>
      ) : (
        <>
          <div className="mt-4 grid gap-3 md:hidden">
            {filtered.map((course) => {
              const meta = vocationalLevelForSlug(course.slug)
              return (
                <article key={course.id} className="rounded-2xl border border-line bg-white p-4 shadow-xs">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="rounded-full bg-navy/5 px-2.5 py-0.5 text-xs font-semibold text-navy">{course.duration}</span>
                    {meta?.nsqf ? (
                      <span className="rounded-full bg-action/10 px-2.5 py-0.5 text-xs font-semibold text-action">NSQF {meta.nsqf}</span>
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
                  <th className="px-5 py-3.5">NSQF</th>
                  <th className="px-5 py-3.5 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-line">
                {filtered.map((course) => {
                  const meta = vocationalLevelForSlug(course.slug)
                  return (
                    <tr key={course.id} className="transition-colors hover:bg-surface/60">
                      <td className="px-5 py-4 font-semibold text-navy">{course.fullName}</td>
                      <td className="px-5 py-4 whitespace-nowrap text-ink">{course.duration}</td>
                      <td className="px-5 py-4 text-muted">{meta?.eligibility}</td>
                      <td className="px-5 py-4 font-medium text-navy">{meta?.nsqf}</td>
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

function LevelButton({ active, onClick, children }: { active: boolean; onClick: () => void; children: ReactNode }) {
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
