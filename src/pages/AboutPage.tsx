import { ArrowRight, CheckCircle2, Compass, ShieldAlert, ShieldCheck } from 'lucide-react'
import { Link } from 'react-router-dom'
import { PageHero } from '@/components/shared/PageHero'
import { ImageReveal, Reveal } from '@/components/shared/Reveal'
import { Seo } from '@/components/shared/Seo'
import { Button } from '@/components/ui/button'
import { IMAGES, SITE_NAME, TAGLINE } from '@/lib/constants'
import { useSite } from '@/lib/site'

export default function AboutPage() {
  const { settings } = useSite()
  return (
    <>
      <Seo
        title={`About Us | ${SITE_NAME}`}
        description="Learn how Udaan Education Consultancy guides students and working professionals through university admissions without guaranteeing degrees or inventing affiliations."
        path="/about"
      />
      <PageHero
        eyebrow={TAGLINE}
        title="Guidance you can question, and a process you can follow."
        description={settings.aboutIntro}
        crumbs={[{ label: 'Home', to: '/' }, { label: 'About Us' }]}
      />

      <section className="container-page py-12 sm:py-16 lg:py-20">
        <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-14">
          <ImageReveal>
            <div className="overflow-hidden rounded-3xl border border-line bg-white p-2 shadow-[0_24px_60px_-34px_rgba(20,43,74,0.3)]">
              <img
                src={IMAGES.discussion}
                alt="Students in an academic discussion on campus"
                className="h-72 w-full rounded-[1.3rem] object-cover sm:h-[26rem]"
              />
            </div>
          </ImageReveal>

          <Reveal className="space-y-6">
            <div className="rounded-3xl border border-line bg-white p-6 shadow-xs sm:p-8">
              <div className="flex items-center gap-3">
                <span className="grid size-10 place-items-center rounded-xl bg-action/10 text-action">
                  <Compass className="size-5" aria-hidden="true" />
                </span>
                <h2 className="font-heading text-2xl font-bold text-navy">What we do</h2>
              </div>
              <div className="mt-4 space-y-3 text-sm leading-7 text-ink/85 sm:text-base">
                <p>
                  We help you understand undergraduate, postgraduate, online and distance options, read the eligibility a university has published, and prepare an application through the authorised channel.
                </p>
                <p>
                  Counsellors explain trade-offs in plain language: mode of learning, documents, likely timelines and what the university — not Udaan — will decide.
                </p>
              </div>
            </div>

            <div className="rounded-3xl border border-amber-200/80 bg-amber-50/50 p-6 sm:p-8">
              <div className="flex items-center gap-3">
                <span className="grid size-10 place-items-center rounded-xl bg-accent/20 text-navy">
                  <ShieldAlert className="size-5" aria-hidden="true" />
                </span>
                <h2 className="font-heading text-2xl font-bold text-navy">What we will not claim</h2>
              </div>
              <ul className="mt-4 space-y-2.5 text-sm leading-6 text-ink/90">
                {[
                  'We do not guarantee admission, scholarships or a degree.',
                  'We do not offer retrospective or backdated degrees.',
                  'We do not suggest that every university offers every programme.',
                  'We do not publish a university until its partnership or authorised admission facilitation has been verified.',
                ].map((claim) => (
                  <li key={claim} className="flex items-start gap-2.5">
                    <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-success" aria-hidden="true" />
                    <span>{claim}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="flex flex-wrap gap-3 pt-1">
              <Button size="lg" asChild>
                <Link to="/contact#enquiry">
                  Talk to a counsellor
                  <ArrowRight className="size-4" aria-hidden="true" />
                </Link>
              </Button>
              <Button size="lg" variant="outline" asChild>
                <Link to="/courses">
                  <ShieldCheck className="size-4 text-action" aria-hidden="true" />
                  Explore Courses
                </Link>
              </Button>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  )
}
