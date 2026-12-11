import { AlertTriangle, ArrowRight, BadgeCheck, ExternalLink, GraduationCap } from 'lucide-react'
import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { EnquiryForm } from '@/components/shared/EnquiryForm'
import { PageHero } from '@/components/shared/PageHero'
import { Seo } from '@/components/shared/Seo'
import { Button } from '@/components/ui/button'
import { SITE_NAME } from '@/lib/constants'
import { api } from '@/lib/data/api'
import { safeHttpUrl, safeImageUrl } from '@/lib/utils'
import type { Course, University } from '@/types'

export default function UniversityDetailPage() {
  const { slug = '' } = useParams()
  const [university, setUniversity] = useState<University | null>(null)
  const [courses, setCourses] = useState<Course[]>([])
  const [missing, setMissing] = useState(false)

  useEffect(() => {
    Promise.all([api.getPublicUniversityBySlug(slug), api.getPublishedCourses()]).then(([found, courseRows]) => {
      setCourses(courseRows)
      if (!found) setMissing(true)
      else setUniversity(found)
    })
  }, [slug])

  if (missing) {
    return (
      <section className="container-page py-20">
        <div className="max-w-xl rounded-3xl border border-line bg-white p-8 shadow-sm">
          <h1 className="font-heading text-3xl font-bold text-navy sm:text-4xl">This university is not available.</h1>
          <p className="mt-3 text-sm leading-6 text-muted">It may be unpublished, or its partnership may not be verified yet.</p>
          <Button className="mt-6" asChild>
            <Link to="/universities">Back to universities</Link>
          </Button>
        </div>
      </section>
    )
  }

  if (!university) {
    return (
      <div className="container-page py-16">
        <div className="h-80 animate-pulse rounded-3xl border border-line bg-white" />
      </div>
    )
  }

  const website = safeHttpUrl(university.websiteUrl)
  const logo = safeImageUrl(university.logoUrl)
  const counsellingCourses = courses.filter((item) => item.category !== 'programmes')

  return (
    <>
      <Seo
        title={university.seoTitle || `${university.name} | ${SITE_NAME}`}
        description={university.seoDescription || university.overview}
        path={`/universities/${university.slug}`}
      />
      <PageHero
        eyebrow="Verified university"
        title={university.name}
        description={university.overview}
        crumbs={[
          { label: 'Home', to: '/' },
          { label: 'Universities', to: '/universities' },
          { label: university.name },
        ]}
      />

      <section className="container-page grid gap-8 py-12 sm:py-16 lg:grid-cols-[1.15fr_0.85fr] lg:gap-10">
        <div className="space-y-6">
          {/* University Identity Card */}
          <div className="flex flex-col gap-5 rounded-3xl border border-line bg-white p-6 shadow-[0_12px_36px_-28px_rgba(20,43,74,0.35)] sm:flex-row sm:items-center">
            {logo ? (
              <div className="flex h-24 w-full shrink-0 items-center justify-center rounded-2xl border border-line bg-white p-3.5 sm:w-52">
                <img src={logo} alt={`${university.name} logo`} className="max-h-16 w-auto max-w-full object-contain" />
              </div>
            ) : (
              <span className="grid size-20 shrink-0 place-items-center rounded-2xl bg-navy font-heading text-2xl font-bold text-white">
                {university.name.slice(0, 1)}
              </span>
            )}
            <div className="min-w-0 flex-1">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 px-3 py-1 text-xs font-semibold text-success">
                <BadgeCheck className="size-3.5" aria-hidden="true" />
                Partnership status: verified
              </span>
              <div className="mt-3 flex flex-wrap gap-1.5">
                {university.learningModes.map((mode) => (
                  <span key={mode} className="rounded-lg border border-line bg-surface px-2.5 py-1 text-xs font-medium text-navy">
                    {mode}
                  </span>
                ))}
              </div>
              {website ? (
                <a
                  className="mt-3 inline-flex items-center gap-1.5 text-sm font-semibold text-action hover:underline"
                  href={website}
                  target="_blank"
                  rel="noreferrer"
                >
                  <span>Visit the official website</span>
                  <ExternalLink className="size-3.5" aria-hidden="true" />
                </a>
              ) : null}
            </div>
          </div>

          {/* Available Programmes */}
          <div className="rounded-3xl border border-line bg-white p-6 shadow-xs sm:p-7">
            <div className="flex items-center gap-3">
              <span className="grid size-10 place-items-center rounded-xl bg-action/10 text-action">
                <GraduationCap className="size-5" aria-hidden="true" />
              </span>
              <h2 className="font-heading text-xl font-bold text-navy sm:text-2xl">Programmes we can discuss</h2>
            </div>

            {university.programmes.length === 0 ? (
              <p className="mt-4 text-sm leading-6 text-muted">
                Programme links will appear here once they are published for this university. Speak with a counsellor for current session availability.
              </p>
            ) : (
              <ul className="mt-5 grid gap-3 sm:grid-cols-2">
                {university.programmes.map((programme) => (
                  <li
                    key={programme.id}
                    className="flex flex-col justify-between rounded-2xl border border-line bg-surface/60 p-4 transition hover:border-action/30 hover:bg-white"
                  >
                    <div>
                      <p className="font-heading text-base font-bold text-navy">{programme.courseName}</p>
                      <p className="mt-1 inline-flex rounded-md bg-white px-2 py-0.5 text-xs font-medium text-muted ring-1 ring-line">
                        {programme.learningMode}
                      </p>
                      {programme.eligibilityNotes ? (
                        <p className="mt-2.5 text-xs leading-5 text-ink/80">{programme.eligibilityNotes}</p>
                      ) : null}
                    </div>
                    <Link
                      to={`/contact?course=${encodeURIComponent(programme.courseName)}#enquiry`}
                      className="mt-3 inline-flex items-center gap-1 text-xs font-semibold text-action hover:underline"
                    >
                      <span>Enquire for this programme</span>
                      <ArrowRight className="size-3" aria-hidden="true" />
                    </Link>
                  </li>
                ))}
              </ul>
            )}
          </div>

          <div className="flex items-start gap-3 rounded-2xl border border-amber-200 bg-amber-50/70 px-5 py-4 text-sm leading-6 text-navy">
            <AlertTriangle className="mt-0.5 size-5 shrink-0 text-accent" aria-hidden="true" />
            <p>{university.disclaimer}</p>
          </div>
        </div>

        <div className="lg:sticky lg:top-24 lg:self-start">
          <EnquiryForm
            variant="full"
            courses={counsellingCourses.length > 0 ? counsellingCourses : courses}
            source={`university-${university.slug}`}
            title="Ask about this university"
            description={`Get verified guidance on programmes and eligibility at ${university.name}.`}
            submitLabel="Enquire Now"
            showUniversity
          />
        </div>
      </section>
    </>
  )
}
