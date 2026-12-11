import { motion, useReducedMotion } from 'framer-motion'
import {
  ArrowRight,
  BadgeCheck,
  BookOpen,
  Briefcase,
  Building2,
  CheckCircle2,
  Compass,
  FileCheck2,
  GraduationCap,
  Headphones,
  Laptop,
  Layers,
  MessageSquareMore,
  Quote,
  Radar,
  Route,
  ShieldCheck,
  Sparkles,
} from 'lucide-react'
import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { WhatsAppTextLink } from '@/components/layout/WhatsAppButton'
import { CourseCard, UniversityCard } from '@/components/shared/Cards'
import { EnquiryForm } from '@/components/shared/EnquiryForm'
import { FeeCatalogue } from '@/components/shared/FeeCatalogue'
import { SectionHeading } from '@/components/shared/PageHero'
import { ImageReveal, Reveal } from '@/components/shared/Reveal'
import { Seo } from '@/components/shared/Seo'
import { VocationalCatalogue } from '@/components/shared/VocationalCatalogue'
import { Accordion, AccordionItem } from '@/components/ui/accordion'
import { Button } from '@/components/ui/button'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { IMAGES, PROCESS_STEPS, SITE_NAME, TAGLINE } from '@/lib/constants'
import { api } from '@/lib/data/api'
import { useSite } from '@/lib/site'
import { categoryLabel, safeImageUrl, siteUrl } from '@/lib/utils'
import { counsellorMessage } from '@/lib/whatsapp'
import type { Course, CourseCategory, Faq, Testimonial, University } from '@/types'

const benefits = [
  {
    icon: Compass,
    title: 'Personalised Career Guidance',
    text: 'A counsellor helps you match a programme to your qualification, schedule and goal before any application starts.',
  },
  {
    icon: Layers,
    title: 'Multiple Course Options',
    text: 'Look across undergraduate, postgraduate, online, distance and vocational pathways. A listing here is not a promise that every university offers it.',
  },
  {
    icon: Building2,
    title: 'University Admission Assistance',
    text: 'Prepare your application for a university only after its partnership or admission-facilitation status has been verified.',
  },
  {
    icon: Headphones,
    title: 'Dedicated Student Support',
    text: 'Ask about documents, eligibility and the next step, and keep your enquiry ID for every follow-up.',
  },
  {
    icon: BadgeCheck,
    title: 'Transparent Admission Process',
    text: 'You can see each stage, from counselling to the university’s decision. We do not promise admission in advance.',
  },
  {
    icon: Briefcase,
    title: 'Guidance for Working Professionals',
    text: 'Explore flexible modes a university actually offers, so you can continue studying alongside work.',
  },
]

const processIcons = [Compass, MessageSquareMore, FileCheck2, Radar]
const categories: CourseCategory[] = ['undergraduate', 'postgraduate', 'online', 'distance', 'vocational', 'programmes']

export default function HomePage() {
  const { settings } = useSite()
  const reduce = useReducedMotion()
  const [courses, setCourses] = useState<Course[]>([])
  const counsellingCourses = courses.filter((course) => course.category !== 'programmes')
  const [universities, setUniversities] = useState<University[]>([])
  const [faqs, setFaqs] = useState<Faq[]>([])
  const [testimonials, setTestimonials] = useState<Testimonial[]>([])
  const [samples, setSamples] = useState(false)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    Promise.all([
      api.getPublishedCourses(),
      api.getPublicUniversities(),
      api.getPublishedFaqs(),
      api.getPublishedTestimonials(),
    ])
      .then(async ([courseRows, universityRows, faqRows, quotes]) => {
        setCourses(courseRows)
        setUniversities(universityRows)
        setFaqs(faqRows.filter((faq) => faq.category === 'general'))
        if (quotes.length > 0) setTestimonials(quotes)
        else if (import.meta.env.DEV) {
          setTestimonials(await api.getSampleTestimonials())
          setSamples(true)
        }
      })
      .finally(() => setLoading(false))
  }, [])

  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'EducationalOrganization',
        name: SITE_NAME,
        slogan: TAGLINE,
        description: settings.seoDescription,
        url: siteUrl(),
        areaServed: 'IN',
        ...(settings.contactEmail ? { email: settings.contactEmail } : {}),
        ...(settings.contactPhone ? { telephone: settings.contactPhone } : {}),
      },
      {
        '@type': 'FAQPage',
        mainEntity: faqs.map((faq) => ({
          '@type': 'Question',
          name: faq.question,
          acceptedAnswer: { '@type': 'Answer', text: faq.answer },
        })),
      },
    ],
  }

  return (
    <>
      <Seo
        title={`${SITE_NAME} | ${TAGLINE}`}
        description={settings.seoDescription}
        path="/"
        jsonLd={jsonLd}
      />

      {/* HERO SECTION */}
      <section className="home-hero-surface relative overflow-hidden border-b border-line/70">
        <div className="home-hero-grid pointer-events-none absolute inset-0" aria-hidden="true" />
        <div
          className="pointer-events-none absolute -right-24 -top-24 size-[30rem] rounded-full bg-action/8 blur-3xl"
          aria-hidden="true"
        />
        <div
          className="pointer-events-none absolute -left-24 bottom-0 size-80 rounded-full bg-accent/12 blur-3xl"
          aria-hidden="true"
        />

        <div className="container-page relative grid items-center gap-12 py-12 sm:py-16 lg:grid-cols-[1.06fr_0.94fr] lg:gap-14 lg:py-20">
          {/* Hero Left */}
          <motion.div
            initial={reduce ? undefined : { opacity: 0, y: 16 }}
            animate={reduce ? undefined : { opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          >
            <p className="inline-flex items-center gap-2 rounded-full border border-navy/12 bg-white px-3.5 py-1.5 text-xs font-bold uppercase tracking-[0.16em] text-navy shadow-xs">
              <Sparkles className="size-3.5 text-accent" aria-hidden="true" />
              <span>YOUR FUTURE STARTS HERE</span>
            </p>

            <h1 className="mt-5 font-heading text-4xl font-extrabold leading-[1.07] tracking-tight text-navy sm:text-5xl lg:text-[3.4rem]">
              Give Your Dreams a{' '}
              <span className="relative inline-block text-action">
                New Flight
                <svg
                  viewBox="0 0 210 14"
                  className="pointer-events-none absolute -bottom-1.5 left-0 w-full text-accent"
                  fill="none"
                  aria-hidden="true"
                >
                  <path
                    d="M3 10.5C58 3.5 142 2.5 207 9.5"
                    stroke="currentColor"
                    strokeWidth="4.2"
                    strokeLinecap="round"
                  />
                </svg>
              </span>{' '}
              with the <span className="text-[#D97706]">Right Education</span>.
            </h1>

            <p className="mt-6 max-w-xl text-base leading-7 text-muted sm:text-lg sm:leading-8">
              Discover the right educational opportunities with personalised guidance, university admission assistance and dedicated student support.
            </p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
              <Button size="lg" asChild>
                <Link to="/courses">
                  Explore Courses
                  <ArrowRight className="size-4" aria-hidden="true" />
                </Link>
              </Button>
              <Button variant="outline" size="lg" asChild>
                <a href="#enquiry">Free Career Counselling</a>
              </Button>
            </div>

            <div className="mt-8 border-t border-line/80 pt-6">
              <p className="font-heading text-sm font-bold text-navy">
                Your Journey. Your Goals. Our Guidance.
              </p>
              <ul className="mt-3.5 flex flex-wrap gap-2.5">
                {[
                  { icon: Compass, label: 'Personalised counselling' },
                  { icon: ShieldCheck, label: 'Eligibility checked first' },
                  { icon: BadgeCheck, label: 'Verified university partners' },
                ].map((item) => (
                  <li
                    key={item.label}
                    className="inline-flex items-center gap-2 rounded-full border border-line bg-white px-3.5 py-1.5 text-xs font-medium text-ink shadow-2xs"
                  >
                    <item.icon className="size-3.5 shrink-0 text-action" aria-hidden="true" />
                    <span>{item.label}</span>
                  </li>
                ))}
              </ul>
            </div>
          </motion.div>

          {/* Hero Right: Photography Composition + Floating UI Cards */}
          <motion.div
            initial={reduce ? undefined : { opacity: 0, scale: 0.97 }}
            animate={reduce ? undefined : { opacity: 1, scale: 1 }}
            transition={{ duration: 0.55, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
            className="relative mx-auto w-full max-w-xl lg:max-w-none"
          >
            <div
              className="pointer-events-none absolute -right-4 -top-4 h-44 w-44 rounded-3xl border border-action/20 bg-action/5 sm:-right-6 sm:-top-6"
              aria-hidden="true"
            />
            <div
              className="pointer-events-none absolute -bottom-4 -left-4 h-40 w-40 rounded-3xl bg-accent/15 sm:-bottom-5 sm:-left-5"
              aria-hidden="true"
            />

            <div className="relative grid grid-cols-12 gap-3.5 sm:gap-4">
              <div className="col-span-7 overflow-hidden rounded-[1.75rem] border border-white bg-white p-1.5 shadow-[0_24px_60px_-24px_rgba(20,43,74,0.3)] ring-1 ring-navy/5">
                <img
                  src={IMAGES.students}
                  alt="Indian university students collaborating over laptops during an academic session"
                  className="h-64 w-full rounded-[1.35rem] object-cover sm:h-[22.5rem]"
                  fetchPriority="high"
                />
              </div>

              <div className="col-span-5 grid gap-3.5 sm:gap-4">
                <div className="overflow-hidden rounded-[1.5rem] border border-white bg-white p-1.5 shadow-[0_18px_45px_-22px_rgba(20,43,74,0.25)] ring-1 ring-navy/5">
                  <img
                    src={IMAGES.campus}
                    alt="Modern university lecture hall with students seated"
                    className="h-[7.2rem] w-full rounded-[1.1rem] object-cover sm:h-[10.35rem]"
                  />
                </div>
                <div className="overflow-hidden rounded-[1.5rem] border border-white bg-white p-1.5 shadow-[0_18px_45px_-22px_rgba(20,43,74,0.25)] ring-1 ring-navy/5">
                  <img
                    src={IMAGES.library}
                    alt="University students studying in a bright academic library"
                    className="h-[7.2rem] w-full rounded-[1.1rem] object-cover sm:h-[10.35rem]"
                  />
                </div>
              </div>
            </div>

            <div className="relative z-10 mt-4 grid gap-3 sm:mt-0 sm:block">
              <div className="flex items-center gap-3 rounded-2xl border border-line bg-white/95 px-4 py-3 shadow-[0_20px_40px_-18px_rgba(20,43,74,0.32)] backdrop-blur-md sm:absolute sm:-left-5 sm:top-6">
                <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-emerald-50 text-success">
                  <ShieldCheck className="size-5" aria-hidden="true" />
                </span>
                <div>
                  <p className="font-heading text-xs font-bold text-navy">Eligibility Verified First</p>
                  <p className="text-[11px] text-muted">Published university norms</p>
                </div>
              </div>

              <a
                href="#enquiry"
                className="group flex items-center justify-between gap-3 rounded-2xl border border-line bg-white/95 px-4 py-3 shadow-[0_20px_40px_-18px_rgba(20,43,74,0.32)] backdrop-blur-md transition hover:-translate-y-0.5 hover:border-action/30 sm:absolute sm:-bottom-5 sm:right-4"
              >
                <div className="flex items-center gap-3">
                  <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-navy text-accent">
                    <GraduationCap className="size-5" aria-hidden="true" />
                  </span>
                  <div>
                    <p className="flex items-center gap-1.5 font-heading text-xs font-bold text-navy">
                      <span className="size-2 rounded-full bg-emerald-500" aria-hidden="true" />
                      Free 1-on-1 Counselling
                    </p>
                    <p className="text-[11px] text-muted">UG, PG, Online & Distance</p>
                  </div>
                </div>
                <ArrowRight className="size-4 text-action transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
              </a>
            </div>
          </motion.div>
        </div>
      </section>

      {/* QUICK PATHWAY STRIP */}
      <section className="relative z-20 bg-surface pt-8 sm:pt-10">
        <div className="container-page">
          <div className="grid grid-cols-2 gap-2.5 rounded-3xl border border-line bg-white p-2.5 shadow-[0_20px_50px_-34px_rgba(20,43,74,0.28)] sm:grid-cols-3 lg:grid-cols-6">
            {[
              { icon: BookOpen, label: 'Undergraduate', sub: 'BA, BBA, BCA, B.Com', to: '/courses?category=undergraduate' },
              { icon: GraduationCap, label: 'Postgraduate', sub: 'MBA, MCA, MA, M.Sc', to: '/courses?category=postgraduate' },
              { icon: Laptop, label: 'Online Degrees', sub: 'Flexible digital mode', to: '/courses?category=online' },
              { icon: Route, label: 'Distance Mode', sub: 'Self-paced pathways', to: '/courses?category=distance' },
              { icon: Briefcase, label: 'Vocational', sub: 'NSQF skill awards', to: '/courses?category=vocational' },
              { icon: BadgeCheck, label: 'Fees & Courses', sub: 'Programme sheet', to: '/courses?category=programmes' },
            ].map((item) => (
              <Link
                key={item.label}
                to={item.to}
                className="group flex items-center gap-3 rounded-2xl p-3 transition-all duration-150 hover:bg-surface"
              >
                <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-action/8 text-action transition-colors group-hover:bg-action group-hover:text-white">
                  <item.icon className="size-4.5" aria-hidden="true" />
                </span>
                <span className="min-w-0">
                  <span className="block truncate font-heading text-xs font-bold text-navy group-hover:text-action sm:text-sm">
                    {item.label}
                  </span>
                  <span className="block truncate text-[11px] text-muted">{item.sub}</span>
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* UNIVERSITY LOGO SHOWCASE BAR */}
      {universities.length > 0 ? (
        <section className="bg-surface pt-10 sm:pt-12" aria-label="Featured university logos">
          <div className="container-page">
            <div className="rounded-3xl border border-line bg-white px-5 py-6 shadow-[0_14px_36px_-28px_rgba(20,43,74,0.22)] sm:px-8">
              <div className="flex flex-col items-start justify-between gap-2 sm:flex-row sm:items-center">
                <p className="text-xs font-bold uppercase tracking-[0.16em] text-muted">
                  Universities We Counsel For
                </p>
                <Link
                  to="/universities"
                  className="inline-flex items-center gap-1 text-xs font-semibold text-action hover:underline"
                >
                  <span>View all {universities.length} universities</span>
                  <ArrowRight className="size-3.5" aria-hidden="true" />
                </Link>
              </div>
              <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-4 lg:grid-cols-8">
                {universities.map((university) => {
                  const logo = safeImageUrl(university.logoUrl)
                  return (
                    <Link
                      key={university.id}
                      to={`/universities/${university.slug}`}
                      title={university.name}
                      className="group flex h-20 flex-col items-center justify-center rounded-2xl border border-line/80 bg-surface/40 p-3 transition-all duration-200 hover:-translate-y-0.5 hover:border-action/35 hover:bg-white hover:shadow-sm"
                    >
                      {logo ? (
                        <img
                          src={logo}
                          alt={university.name}
                          className="max-h-11 w-auto max-w-full object-contain transition-transform duration-200 group-hover:scale-105"
                          loading="lazy"
                        />
                      ) : (
                        <span className="text-center font-heading text-xs font-bold text-navy">{university.name}</span>
                      )}
                    </Link>
                  )
                })}
              </div>
            </div>
          </div>
        </section>
      ) : null}

      {/* A. WHY CHOOSE UDAAN */}
      <section className="relative overflow-hidden py-16 lg:py-24">
        <div className="container-page relative">
          <Reveal>
            <SectionHeading
              eyebrow="Why students stay"
              title="Why Choose UDAAN?"
              text="Clear counselling, a visible process, and honest guidance grounded in published university rules."
            />
          </Reveal>

          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {benefits.map((benefit, index) => (
              <Reveal key={benefit.title} delay={index * 0.04} className="h-full">
                <article className="group relative flex h-full flex-col overflow-hidden rounded-3xl border border-action/15 bg-white p-6 shadow-[0_14px_34px_-24px_rgba(37,99,235,0.22)] transition-all duration-200 hover:-translate-y-1 hover:border-action/45 hover:shadow-[0_24px_48px_-24px_rgba(37,99,235,0.32)]">
                  <div className="flex items-center justify-between">
                    <span className="grid size-12 place-items-center rounded-2xl bg-gradient-to-br from-action to-blue-700 text-white shadow-[0_8px_20px_-6px_rgba(37,99,235,0.5)] transition-transform duration-200 group-hover:scale-105">
                      <benefit.icon className="size-5" aria-hidden="true" />
                    </span>
                    <span className="font-heading text-2xl font-extrabold text-action/20 transition-colors group-hover:text-action/40">
                      0{index + 1}
                    </span>
                  </div>
                  <h3 className="mt-5 font-heading text-lg font-bold text-navy transition-colors group-hover:text-action">
                    {benefit.title}
                  </h3>
                  <p className="mt-2.5 flex-1 text-sm leading-6 text-muted">{benefit.text}</p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* B. EXPLORE COURSES */}
      <section className="border-y border-line/70 bg-white py-16 lg:py-24">
        <div className="container-page">
          <Reveal>
            <SectionHeading
              eyebrow="Programmes"
              title="Explore Courses Built Around Your Goals."
              text="Browse pathways we counsel students on, including Sikkim Skill University vocational programmes and the 1 July 2025 fee-structure list. Availability, duration, eligibility and fees are confirmed before you apply."
              action={
                <Button variant="outline" asChild>
                  <Link to="/courses">
                    View all courses
                    <ArrowRight className="size-4" aria-hidden="true" />
                  </Link>
                </Button>
              }
            />
          </Reveal>

          {loading ? (
            <div className="mt-10 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
              {[0, 1, 2].map((skeleton) => (
                <div key={skeleton} className="h-72 animate-pulse rounded-3xl border border-line bg-surface" />
              ))}
            </div>
          ) : (
            <Tabs defaultValue="undergraduate">
              <div className="mt-8">
                <TabsList>
                  {categories.map((category) => (
                    <TabsTrigger key={category} value={category}>
                      {categoryLabel(category)}
                    </TabsTrigger>
                  ))}
                </TabsList>
              </div>
              {categories.map((category) => (
                <TabsContent key={category} value={category}>
                  {category === 'vocational' ? (
                    <VocationalCatalogue courses={courses.filter((course) => course.category === 'vocational')} mode="summary" />
                  ) : category === 'programmes' ? (
                    <FeeCatalogue courses={courses.filter((course) => course.category === 'programmes')} mode="summary" />
                  ) : (
                    <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
                      {courses
                        .filter((course) => course.category === category)
                        .map((course) => (
                          <CourseCard key={course.id} course={course} />
                        ))}
                    </div>
                  )}
                </TabsContent>
              ))}
            </Tabs>
          )}
        </div>
      </section>

      {/* WHO WE GUIDE */}
      <section className="container-page py-16 lg:py-24">
        <Reveal>
          <SectionHeading
            eyebrow="Who we guide"
            title="Your Education Journey Doesn’t Have to Stop."
            text="Whether you are starting after school, continuing alongside a career, or returning to complete a qualification, we map realistic options."
          />
        </Reveal>

        <div className="mt-10 grid gap-6 lg:grid-cols-3">
          {[
            {
              image: IMAGES.professional,
              tag: 'Flexible Modes',
              title: 'Working Professionals',
              text: 'Continue your education while managing your professional commitments.',
              alt: 'Working professional reviewing study materials on a laptop',
            },
            {
              image: IMAGES.study,
              tag: 'Degree Completion',
              title: 'Students Restarting Their Education',
              text: 'Explore legitimate re-admission and degree-completion pathways according to university eligibility rules.',
              alt: 'Student taking handwritten notes during study',
            },
            {
              image: IMAGES.lecture,
              tag: 'Career Foundations',
              title: 'Higher Education Aspirants',
              text: 'Get guidance to select the right undergraduate and postgraduate programme.',
              alt: 'University students attending an academic lecture',
            },
          ].map((item, idx) => (
            <ImageReveal key={item.title} delay={idx * 0.06}>
              <article className="group relative h-[23rem] overflow-hidden rounded-3xl border border-line bg-navy shadow-[0_24px_50px_-32px_rgba(20,43,74,0.65)]">
                <img
                  src={item.image}
                  alt={item.alt}
                  className="absolute inset-0 h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-navy via-navy/65 to-navy/15" />
                <div className="absolute inset-x-0 bottom-0 p-6 text-white sm:p-7">
                  <span className="inline-flex rounded-full bg-accent px-3 py-0.5 text-[11px] font-bold uppercase tracking-wider text-navy shadow-xs">
                    {item.tag}
                  </span>
                  <h3 className="mt-3 font-heading text-2xl font-bold text-white">{item.title}</h3>
                  <p className="mt-2 text-sm leading-6 text-white/85">{item.text}</p>
                </div>
              </article>
            </ImageReveal>
          ))}
        </div>

        <div className="mt-8 flex flex-wrap items-center gap-3">
          <Button size="lg" asChild>
            <Link to="/contact#enquiry">
              Talk to an Education Counsellor
              <ArrowRight className="size-4" aria-hidden="true" />
            </Link>
          </Button>
          <WhatsAppTextLink message={counsellorMessage()}>Talk to an Admission Counsellor</WhatsAppTextLink>
        </div>
      </section>

      {/* C. UNIVERSITY PARTNERS */}
      <section className="border-y border-line/70 bg-white py-16 lg:py-24">
        <div className="container-page">
          <Reveal>
            <SectionHeading
              eyebrow="Verified Institutions"
              title="University Partners"
              text="Explore the universities in our directory, their official learning modes, and direct counselling guidance."
              action={
                <Button variant="outline" asChild>
                  <Link to="/universities">
                    View all universities
                    <ArrowRight className="size-4" aria-hidden="true" />
                  </Link>
                </Button>
              }
            />
          </Reveal>

          {universities.length === 0 ? (
            <div className="mt-10 grid overflow-hidden rounded-3xl border border-line bg-surface/50 shadow-[0_20px_50px_-36px_rgba(20,43,74,0.4)] md:grid-cols-[1.05fr_0.95fr]">
              <img
                src={IMAGES.architecture}
                alt="University campus architecture"
                className="h-60 w-full object-cover md:h-full"
                loading="lazy"
              />
              <div className="flex flex-col justify-center p-7 sm:p-10">
                <span className="inline-flex w-fit items-center gap-1.5 rounded-full bg-emerald-50 px-3 py-1 text-xs font-semibold text-success">
                  <ShieldCheck className="size-3.5" aria-hidden="true" />
                  Verification First Policy
                </span>
                <h3 className="mt-4 font-heading text-2xl font-bold text-navy">
                  University cards are added only after verification.
                </h3>
                <p className="mt-3 text-sm leading-7 text-muted">
                  We do not display invented partnerships, accreditations or affiliations. Speak with a counsellor about the verified options currently available for your profile.
                </p>
                <Button className="mt-6 w-fit" asChild>
                  <Link to="/contact#enquiry">
                    Talk to a counsellor
                    <ArrowRight className="size-4" aria-hidden="true" />
                  </Link>
                </Button>
              </div>
            </div>
          ) : (
            <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
              {universities.map((university) => (
                <UniversityCard key={university.id} university={university} />
              ))}
            </div>
          )}
        </div>
      </section>

      {/* D. ADMISSION PROCESS */}
      <section className="container-page py-16 lg:py-24">
        <Reveal>
          <SectionHeading
            eyebrow="Admission Process"
            title="Your Admission Journey – Made Simple."
            text="A structured four-step workflow so you always know what happens next and why."
            action={
              <Button variant="outline" asChild>
                <Link to="/admission-process">Full process guide</Link>
              </Button>
            }
          />
        </Reveal>

        <ol className="relative mt-12 grid gap-6 md:grid-cols-4">
          <div
            className="pointer-events-none absolute left-[12.5%] right-[12.5%] top-9 hidden h-0.5 bg-gradient-to-r from-accent via-action to-navy/40 md:block"
            aria-hidden="true"
          />
          {PROCESS_STEPS.map((step, index) => {
            const StepIcon = processIcons[index] ?? Compass
            return (
              <li key={step.step} className="h-full">
                <Reveal delay={index * 0.06} className="h-full">
                  <div className="group relative flex h-full flex-col rounded-3xl border border-action/15 bg-white p-6 shadow-[0_14px_36px_-26px_rgba(37,99,235,0.22)] transition-all duration-200 hover:-translate-y-1 hover:border-action/45 hover:shadow-[0_24px_48px_-24px_rgba(37,99,235,0.3)]">
                    <div className="flex items-center justify-between">
                      <span className="relative z-10 grid size-14 place-items-center rounded-2xl bg-gradient-to-br from-action to-blue-700 text-white shadow-[0_8px_20px_-6px_rgba(37,99,235,0.5)] ring-4 ring-surface transition-transform duration-200 group-hover:scale-105">
                        <StepIcon className="size-6" aria-hidden="true" />
                      </span>
                      <span className="rounded-full bg-blue-50 px-3 py-1 font-heading text-xs font-extrabold tracking-widest text-action ring-1 ring-action/15">
                        STEP {step.step}
                      </span>
                    </div>
                    <h3 className="mt-5 font-heading text-lg font-bold text-navy transition-colors group-hover:text-action">{step.title}</h3>
                    <p className="mt-2 flex-1 text-sm leading-6 text-muted">{step.text}</p>
                  </div>
                </Reveal>
              </li>
            )
          })}
        </ol>
      </section>

      {/* E. STUDENT SUPPORT & COUNSELLING FORM */}
      <section id="enquiry" className="border-y border-line/70 bg-white py-16 lg:py-24">
        <div className="container-page">
          <div className="grid items-stretch gap-8 lg:grid-cols-[0.88fr_1.12fr] lg:gap-10">
            <div className="relative flex flex-col justify-between overflow-hidden rounded-3xl bg-navy p-7 text-white shadow-[0_24px_60px_-30px_rgba(20,43,74,0.65)] sm:p-10">
              <img
                src={IMAGES.mentoring}
                alt="An education counsellor speaking with a student"
                className="absolute inset-0 h-full w-full object-cover opacity-30"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-navy via-navy/85 to-navy/55" />

              <div className="relative">
                <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-3 py-1 text-xs font-bold uppercase tracking-[0.16em] text-accent">
                  Free Student Support
                </span>
                <h2 className="mt-4 font-heading text-3xl font-bold leading-tight text-white sm:text-4xl">
                  Not Sure Which Course Is Right for You?
                </h2>
                <p className="mt-4 text-base leading-7 text-white/80">
                  Our education counsellors help you compare eligible programmes, understand documents, and pick a learning mode that fits your life.
                </p>
              </div>

              <ul className="relative mt-8 space-y-3 border-t border-white/15 pt-6 text-sm text-white/90">
                {[
                  'One-on-one eligibility review before applying',
                  'Clear explanation of online, distance & campus modes',
                  'Trackable reference ID for every enquiry',
                ].map((point) => (
                  <li key={point} className="flex items-start gap-2.5">
                    <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-accent" aria-hidden="true" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <EnquiryForm
                variant="full"
                courses={counsellingCourses}
                source="home-lead"
                title="Request Free Career Counselling"
                description="Share your qualification and goals. A counsellor will get in touch with suitable options."
                submitLabel="Get Free Counselling"
              />
            </div>
          </div>
        </div>
      </section>

      {/* F. STUDENT TESTIMONIALS */}
      <section className="container-page py-16 lg:py-24">
        <Reveal>
          <SectionHeading
            eyebrow="Student Stories"
            title="What Students Say About Their Journey"
            text="Honest reflections from students and working professionals navigating their higher-education options."
          />
        </Reveal>

        {samples ? (
          <p className="mt-6 rounded-2xl border border-amber-200 bg-amber-50 px-4 py-3 text-sm font-medium text-navy">
            Sample preview — these are not verified student reviews. They are shown only while the site is in development.
          </p>
        ) : null}

        {testimonials.length === 0 ? (
          <div className="mt-8 rounded-3xl border border-line bg-white p-8 text-sm leading-7 text-muted">
            Verified student stories are published only after the student and the experience have been confirmed. Nothing on this page is presented as a review unless that check is complete.
          </div>
        ) : (
          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {testimonials.map((item, idx) => (
              <Reveal key={item.id} delay={idx * 0.05} className="h-full">
                <figure className="relative flex h-full flex-col justify-between overflow-hidden rounded-3xl border border-line bg-white p-6 shadow-[0_14px_36px_-28px_rgba(20,43,74,0.35)] transition-all duration-200 hover:-translate-y-1 hover:border-action/30">
                  <div className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-accent via-action to-navy opacity-75" aria-hidden="true" />
                  <div>
                    <div className="flex items-center justify-between pt-1">
                      <span className="grid size-10 place-items-center rounded-2xl bg-accent/15 text-accent">
                        <Quote className="size-5" aria-hidden="true" />
                      </span>
                      {item.isSample ? (
                        <span className="rounded-full bg-amber-50 px-2.5 py-0.5 text-[11px] font-semibold text-navy ring-1 ring-amber-200">
                          Sample preview
                        </span>
                      ) : null}
                    </div>
                    <blockquote className="mt-4 text-sm leading-7 text-ink/90">
                      “{item.quote}”
                    </blockquote>
                  </div>

                  <figcaption className="mt-6 flex items-center gap-3 border-t border-line pt-4">
                    <span className="grid size-10 shrink-0 place-items-center rounded-full bg-navy font-heading text-xs font-bold text-white">
                      {item.studentName
                        .split(' ')
                        .map((part) => part[0])
                        .slice(0, 2)
                        .join('')
                        .toUpperCase()}
                    </span>
                    <div className="min-w-0">
                      <span className="block truncate font-heading text-sm font-bold text-navy">{item.studentName}</span>
                      <span className="block truncate text-xs text-muted">{item.programmeLabel}</span>
                    </div>
                  </figcaption>
                </figure>
              </Reveal>
            ))}
          </div>
        )}
      </section>

      {/* G. FAQ */}
      <section className="border-t border-line/70 bg-white py-16 lg:py-24">
        <div className="container-page grid gap-10 lg:grid-cols-[0.75fr_1.25fr]">
          <div className="lg:sticky lg:top-24 lg:self-start">
            <SectionHeading
              eyebrow="Frequently Asked Questions"
              title="Answers Before You Apply"
              text="If your question is about a specific university rule or eligibility criterion, a counsellor will review the official information with you."
            />
            <div className="mt-6 rounded-2xl border border-line bg-surface p-5">
              <p className="font-heading text-sm font-bold text-navy">Still have a question?</p>
              <p className="mt-1 text-xs leading-5 text-muted">
                Reach out to our counselling desk for direct clarification on eligibility, documents, or timelines.
              </p>
              <Button size="sm" variant="outline" className="mt-4" asChild>
                <Link to="/contact#enquiry">Ask a Counsellor</Link>
              </Button>
            </div>
          </div>

          <Accordion>
            {faqs.map((faq) => (
              <AccordionItem key={faq.id} value={faq.id} title={faq.question}>
                {faq.answer}
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </section>

      {/* H. FINAL CTA */}
      <section className="container-page py-16 lg:py-20">
        <div className="relative overflow-hidden rounded-[2rem] bg-navy px-6 py-12 text-white shadow-[0_30px_70px_-36px_rgba(20,43,74,0.85)] sm:px-12 lg:py-16">
          <img
            src={IMAGES.quad}
            alt=""
            className="absolute inset-y-0 right-0 hidden h-full w-[48%] object-cover opacity-40 lg:block"
            loading="lazy"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-navy via-navy/95 to-navy/35" />
          <div
            className="pointer-events-none absolute -right-12 -top-12 size-64 rounded-full bg-action/20 blur-3xl"
            aria-hidden="true"
          />

          <div className="relative max-w-xl">
            <p className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-3 py-1 text-xs font-bold uppercase tracking-[0.16em] text-accent">
              {TAGLINE}
            </p>
            <h2 className="mt-4 font-heading text-3xl font-bold leading-tight text-white sm:text-5xl">
              Your Future Deserves the Right Beginning.
            </h2>
            <p className="mt-4 text-base leading-7 text-white/80">
              Speak with an education counsellor to confirm your eligibility, shortlist programmes, and start your application with clarity.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Button variant="accent" size="lg" asChild>
                <Link to="/contact#enquiry">
                  Talk to Our Counsellor
                  <ArrowRight className="size-4" aria-hidden="true" />
                </Link>
              </Button>
              <Button variant="light" size="lg" asChild>
                <Link to="/apply">Apply Now</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
