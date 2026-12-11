import { ArrowRight, Compass, FileCheck2, MessageSquareMore, Radar, ShieldCheck } from 'lucide-react'
import { Link } from 'react-router-dom'
import { PageHero } from '@/components/shared/PageHero'
import { Reveal } from '@/components/shared/Reveal'
import { Seo } from '@/components/shared/Seo'
import { Button } from '@/components/ui/button'
import { PROCESS_STEPS, SITE_NAME } from '@/lib/constants'

const stepIcons = [Compass, MessageSquareMore, FileCheck2, Radar]

export default function AdmissionProcessPage() {
  return (
    <>
      <Seo
        title={`Admission Process | ${SITE_NAME}`}
        description="See the four-step Udaan admission journey: explore courses, get counselling, complete your application and track progress. Admission remains subject to university rules."
        path="/admission-process"
      />
      <PageHero
        eyebrow="Admissions"
        title="Your Admission Journey – Made Simple."
        description="Four clear steps. The university still makes the academic decision, and only after you meet its published eligibility."
        crumbs={[{ label: 'Home', to: '/' }, { label: 'Admission Process' }]}
      />

      <section className="container-page py-12 sm:py-16 lg:py-20">
        <ol className="relative grid gap-6 md:grid-cols-4">
          <div
            className="pointer-events-none absolute left-[12.5%] right-[12.5%] top-9 hidden h-0.5 bg-gradient-to-r from-accent via-action to-navy/40 md:block"
            aria-hidden="true"
          />
          {PROCESS_STEPS.map((step, index) => {
            const StepIcon = stepIcons[index] ?? Compass
            return (
              <li key={step.step} className="h-full">
                <Reveal delay={index * 0.05} className="h-full">
                  <div className="group relative flex h-full flex-col rounded-3xl border border-action/15 bg-white p-6 shadow-[0_14px_36px_-26px_rgba(37,99,235,0.22)] transition-all duration-200 hover:-translate-y-1 hover:border-action/45 hover:shadow-[0_24px_48px_-24px_rgba(37,99,235,0.3)]">
                    <div className="flex items-center justify-between">
                      <span className="relative z-10 grid size-14 place-items-center rounded-2xl bg-gradient-to-br from-action to-blue-700 text-white shadow-[0_8px_20px_-6px_rgba(37,99,235,0.5)] ring-4 ring-surface transition-transform duration-200 group-hover:scale-105">
                        <StepIcon className="size-6" aria-hidden="true" />
                      </span>
                      <span className="rounded-full bg-blue-50 px-3 py-1 font-heading text-xs font-extrabold tracking-widest text-action ring-1 ring-action/15">
                        STEP {step.step}
                      </span>
                    </div>
                    <h2 className="mt-5 font-heading text-xl font-bold text-navy transition-colors group-hover:text-action">{step.title}</h2>
                    <p className="mt-2.5 flex-1 text-sm leading-6 text-muted">{step.text}</p>
                  </div>
                </Reveal>
              </li>
            )
          })}
        </ol>

        <div className="mt-10 grid gap-6 rounded-3xl border border-line bg-white p-6 shadow-xs sm:p-8 lg:grid-cols-[1.2fr_0.8fr] lg:items-center">
          <div className="space-y-3 text-sm leading-7 text-ink/85 sm:text-base">
            <div className="inline-flex items-center gap-2 rounded-full bg-emerald-50 px-3 py-1 text-xs font-semibold text-success">
              <ShieldCheck className="size-3.5" aria-hidden="true" />
              Eligibility First Principle
            </div>
            <p>
              On a phone, follow the steps from top to bottom. On a larger screen, read them left to right. You can pause after counselling if you are not eligible for the option you first had in mind.
            </p>
            <p>
              Udaan will not ask you to apply for a programme when the university’s published rules show that you do not qualify. There is no admission without eligibility.
            </p>
          </div>
          <div className="flex flex-col gap-3 sm:flex-row lg:flex-col">
            <Button size="lg" asChild>
              <Link to="/courses">
                Explore Courses
                <ArrowRight className="size-4" aria-hidden="true" />
              </Link>
            </Button>
            <Button size="lg" variant="outline" asChild>
              <Link to="/track">Track Your Admission Progress</Link>
            </Button>
          </div>
        </div>
      </section>
    </>
  )
}
