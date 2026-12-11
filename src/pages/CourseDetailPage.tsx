import {
  AlertTriangle,
  ArrowRight,
  BadgeCheck,
  BookOpen,
  Building2,
  Clock,
  ExternalLink,
  FileText,
  IndianRupee,
  ListChecks,
  MonitorCheck,
  ShieldCheck,
} from 'lucide-react'
import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { WhatsAppTextLink } from '@/components/layout/WhatsAppButton'
import { EnquiryForm } from '@/components/shared/EnquiryForm'
import { PageHero } from '@/components/shared/PageHero'
import { Seo } from '@/components/shared/Seo'
import { Accordion, AccordionItem } from '@/components/ui/accordion'
import { Button } from '@/components/ui/button'
import { SITE_NAME } from '@/lib/constants'
import { api } from '@/lib/data/api'
import { feeMetaBySlug, FEE_SOURCE_LABEL, FEE_SOURCE_SITE } from '@/lib/data/fee-programmes'
import { VOCATIONAL_SOURCE_NAME, VOCATIONAL_SOURCE_URL } from '@/lib/data/vocational'
import { categoryLabel, safeHttpUrl } from '@/lib/utils'
import { courseDetailsMessage, eligibilityMessage } from '@/lib/whatsapp'
import type { Course, Faq, ProgrammeOffer } from '@/types'

export default function CourseDetailPage() {
  const { slug = '' } = useParams()
  const [state, setState] = useState<{
    slug: string
    course: Course | null
    offers: ProgrammeOffer[]
    faqs: Faq[]
    courses: Course[]
    missing: boolean
  }>({
    slug: '',
    course: null,
    offers: [],
    faqs: [],
    courses: [],
    missing: false,
  })

  useEffect(() => {
    let active = true
    Promise.all([api.getPublishedCourseBySlug(slug), api.getPublishedCourses()]).then(async ([found, all]) => {
      if (!active) return
      if (!found) {
        setState({ slug, course: null, offers: [], faqs: [], courses: all, missing: true })
        return
      }
      const [offerRows, faqRows] = await Promise.all([api.getProgrammeOffers(found.id), api.getPublishedFaqs(found.id)])
      if (!active) return
      setState({ slug, course: found, offers: offerRows, faqs: faqRows, courses: all, missing: false })
    })
    return () => {
      active = false
    }
  }, [slug])

  const isLoading = state.slug !== slug

  if (!isLoading && state.missing) {
    return (
      <section className="container-page py-20">
        <div className="max-w-xl rounded-3xl border border-line bg-white p-8 shadow-sm">
          <h1 className="font-heading text-3xl font-bold text-navy sm:text-4xl">This course is not published.</h1>
          <p className="mt-3 text-sm leading-6 text-muted">
            The requested programme may have been moved or is not currently listed. Explore our active catalogue below.
          </p>
          <Button className="mt-6" asChild>
            <Link to="/courses">Back to courses</Link>
          </Button>
        </div>
      </section>
    )
  }

  if (isLoading || !state.course) {
    return (
      <div className="container-page py-16">
        <div className="h-96 animate-pulse rounded-3xl border border-line bg-white" />
      </div>
    )
  }

  const { course, offers, faqs, courses } = state
  const feeMeta = feeMetaBySlug.get(course.slug)
  const counsellingCourses = courses.filter((item) => item.category !== 'programmes')

  return (
    <>
      <Seo
        title={course.seoTitle || `${course.fullName} | ${SITE_NAME}`}
        description={course.seoDescription || course.shortDescription}
        path={`/courses/${course.slug}`}
        jsonLd={{
          '@context': 'https://schema.org',
          '@type': 'Service',
          name: `${course.fullName} admission guidance`,
          serviceType: 'Education counselling',
          description: course.overview,
          provider: { '@type': 'EducationalOrganization', name: SITE_NAME },
        }}
      />

      <PageHero
        eyebrow={categoryLabel(course.category)}
        title={course.fullName}
        description={course.shortDescription}
        crumbs={[{ label: 'Home', to: '/' }, { label: 'Courses', to: '/courses' }, { label: course.name }]}
        aside={
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-1">
            <div className="rounded-2xl border border-white/15 bg-white/10 p-4 backdrop-blur-sm">
              <p className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.14em] text-accent">
                <Clock className="size-3.5" aria-hidden="true" />
                Duration
              </p>
              <p className="mt-1 text-sm font-medium text-white">{course.duration}</p>
            </div>
            <div className="rounded-2xl border border-white/15 bg-white/10 p-4 backdrop-blur-sm">
              <p className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.14em] text-accent">
                <MonitorCheck className="size-3.5" aria-hidden="true" />
                Learning Mode
              </p>
              <p className="mt-1 text-sm font-medium text-white">{course.learningMode}</p>
            </div>
          </div>
        }
      />

      <section className="container-page grid gap-8 py-12 sm:py-16 lg:grid-cols-[1.15fr_0.85fr] lg:gap-10">
        <div className="space-y-6">
          {/* Course Overview */}
          <article className="rounded-3xl border border-line bg-white p-6 shadow-[0_12px_36px_-28px_rgba(20,43,74,0.35)] sm:p-7">
            <div className="flex items-center gap-3">
              <span className="grid size-10 place-items-center rounded-xl bg-action/10 text-action">
                <BookOpen className="size-5" aria-hidden="true" />
              </span>
              <h2 className="font-heading text-xl font-bold text-navy sm:text-2xl">Course overview</h2>
            </div>
            <p className="mt-4 whitespace-pre-line text-sm leading-7 text-ink/85 sm:text-[15px]">{course.overview}</p>
          </article>

          {/* Key Info Grid */}
          <div className="grid gap-4 sm:grid-cols-2">
            <article className="rounded-3xl border border-line bg-white p-6 shadow-xs">
              <div className="flex items-center gap-2.5 text-action">
                <Clock className="size-5" aria-hidden="true" />
                <h2 className="font-heading text-lg font-bold text-navy">Duration</h2>
              </div>
              <p className="mt-3 text-sm leading-6 text-muted">{course.duration}</p>
            </article>

            <article className="rounded-3xl border border-line bg-white p-6 shadow-xs">
              <div className="flex items-center gap-2.5 text-action">
                <MonitorCheck className="size-5" aria-hidden="true" />
                <h2 className="font-heading text-lg font-bold text-navy">Learning mode</h2>
              </div>
              <p className="mt-3 text-sm leading-6 text-muted">{course.learningMode}</p>
            </article>
          </div>

          {/* Eligibility Card */}
          <article className="rounded-3xl border border-action/20 bg-white p-6 shadow-[0_12px_36px_-28px_rgba(37,99,235,0.28)] sm:p-7">
            <div className="flex items-center gap-3">
              <span className="grid size-10 place-items-center rounded-xl bg-emerald-50 text-success">
                <ShieldCheck className="size-5" aria-hidden="true" />
              </span>
              <h2 className="font-heading text-xl font-bold text-navy sm:text-2xl">Eligibility criteria</h2>
            </div>
            <p className="mt-4 whitespace-pre-line text-sm leading-7 text-ink/85 sm:text-[15px]">{course.eligibility}</p>
          </article>

          {/* Tuition Fee Card */}
          {feeMeta ? (
            <article className="rounded-3xl border border-emerald-200/80 bg-emerald-50/40 p-6 sm:p-7">
              <div className="flex items-center gap-3">
                <span className="grid size-10 place-items-center rounded-xl bg-emerald-100 text-success">
                  <IndianRupee className="size-5" aria-hidden="true" />
                </span>
                <h2 className="font-heading text-xl font-bold text-navy sm:text-2xl">Tuition fee</h2>
              </div>
              <p className="mt-4 text-sm leading-7 text-ink/90">
                <strong className="font-semibold text-navy">{feeMeta.feeLabel}</strong>. Published in the Sikkim Skill University{' '}
                {FEE_SOURCE_LABEL}. Confirm the current amount on{' '}
                <a className="font-semibold text-action hover:underline" href={FEE_SOURCE_SITE} target="_blank" rel="noreferrer">
                  {FEE_SOURCE_SITE}
                </a>{' '}
                before payment. {feeMeta.note ?? ''}
              </p>
            </article>
          ) : null}

          {/* Admission Process */}
          <article className="rounded-3xl border border-line bg-white p-6 shadow-xs sm:p-7">
            <div className="flex items-center gap-3">
              <span className="grid size-10 place-items-center rounded-xl bg-navy text-accent">
                <ListChecks className="size-5" aria-hidden="true" />
              </span>
              <h2 className="font-heading text-xl font-bold text-navy sm:text-2xl">Admission process</h2>
            </div>
            <p className="mt-4 whitespace-pre-line text-sm leading-7 text-ink/85 sm:text-[15px]">{course.admissionProcess}</p>
          </article>

          {/* Documents Required */}
          <article className="rounded-3xl border border-line bg-white p-6 shadow-xs sm:p-7">
            <div className="flex items-center gap-3">
              <span className="grid size-10 place-items-center rounded-xl bg-surface text-navy ring-1 ring-line">
                <FileText className="size-5" aria-hidden="true" />
              </span>
              <h2 className="font-heading text-xl font-bold text-navy sm:text-2xl">Documents required</h2>
            </div>
            <p className="mt-4 whitespace-pre-line text-sm leading-7 text-ink/85 sm:text-[15px]">{course.documentsRequired}</p>
          </article>

          {/* Available Universities */}
          <article className="rounded-3xl border border-line bg-white p-6 shadow-xs sm:p-7">
            <div className="flex items-center gap-3">
              <span className="grid size-10 place-items-center rounded-xl bg-action/10 text-action">
                <Building2 className="size-5" aria-hidden="true" />
              </span>
              <h2 className="font-heading text-xl font-bold text-navy sm:text-2xl">Available universities</h2>
            </div>

            {offers.length === 0 ? (
              <p className="mt-4 text-sm leading-7 text-muted">
                University options for this programme are published only after partnership verification. A counsellor can tell you which verified pathways currently match your profile.
              </p>
            ) : (
              <ul className="mt-5 space-y-3">
                {offers.map((offer) => {
                  const website = safeHttpUrl(offer.universityWebsite)
                  return (
                    <li
                      key={offer.id}
                      className="rounded-2xl border border-line bg-surface/60 p-4 transition hover:border-action/30 hover:bg-white"
                    >
                      <div className="flex flex-wrap items-start justify-between gap-2">
                        <div>
                          <Link
                            to={`/universities/${offer.universitySlug}`}
                            className="inline-flex items-center gap-1.5 font-heading text-base font-bold text-navy hover:text-action"
                          >
                            <span>{offer.universityName}</span>
                            <ArrowRight className="size-3.5" aria-hidden="true" />
                          </Link>
                          <p className="mt-1 text-xs font-medium text-muted">{offer.learningMode}</p>
                        </div>
                        <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-2.5 py-0.5 text-[11px] font-semibold text-success">
                          <BadgeCheck className="size-3" aria-hidden="true" />
                          Verified
                        </span>
                      </div>
                      {offer.eligibilityNotes ? (
                        <p className="mt-2.5 text-sm leading-6 text-ink/80">{offer.eligibilityNotes}</p>
                      ) : null}
                      {website ? (
                        <a
                          className="mt-2.5 inline-flex items-center gap-1 text-xs font-semibold text-action hover:underline"
                          href={website}
                          target="_blank"
                          rel="noreferrer"
                        >
                          <span>Official website</span>
                          <ExternalLink className="size-3" aria-hidden="true" />
                        </a>
                      ) : null}
                    </li>
                  )
                })}
              </ul>
            )}
          </article>

          {course.category === 'vocational' ? (
            <p className="rounded-2xl border border-line bg-white px-5 py-4 text-sm leading-7 text-muted">
              These programme facts are taken from{' '}
              <a className="font-semibold text-action hover:underline" href={VOCATIONAL_SOURCE_URL} target="_blank" rel="noreferrer">
                {VOCATIONAL_SOURCE_NAME}’s vocational admissions page
              </a>
              . The university card on this website appears only after partnership verification.
            </p>
          ) : null}

          {/* Disclaimer */}
          <div className="flex items-start gap-3 rounded-2xl border border-amber-200 bg-amber-50/70 px-5 py-4 text-sm leading-6 text-navy">
            <AlertTriangle className="mt-0.5 size-5 shrink-0 text-accent" aria-hidden="true" />
            <p>{course.disclaimer}</p>
          </div>

          <div className="flex flex-wrap gap-3">
            <WhatsAppTextLink message={courseDetailsMessage(course.fullName)}>Get Course Details</WhatsAppTextLink>
            <WhatsAppTextLink message={eligibilityMessage(course.fullName)}>Check Admission Eligibility</WhatsAppTextLink>
          </div>

          {faqs.length > 0 ? (
            <div className="pt-2">
              <h2 className="mb-4 font-heading text-2xl font-bold text-navy">Frequently asked questions</h2>
              <Accordion>
                {faqs.map((faq) => (
                  <AccordionItem key={faq.id} value={faq.id} title={faq.question}>
                    {faq.answer}
                  </AccordionItem>
                ))}
              </Accordion>
            </div>
          ) : null}
        </div>

        <div className="lg:sticky lg:top-24 lg:self-start">
          <EnquiryForm
            variant="full"
            courses={counsellingCourses.length > 0 ? counsellingCourses : courses}
            defaultCourse={course.name}
            source={`course-${course.slug}`}
            title="Enquire about this course"
            description="Confirm eligibility, duration, and verified university options with a counsellor."
            submitLabel="Enquire Now"
            showUniversity
          />
        </div>
      </section>
    </>
  )
}
