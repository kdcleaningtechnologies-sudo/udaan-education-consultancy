import {
  ArrowRight,
  BadgeCheck,
  Briefcase,
  Compass,
  FileText,
  Radar,
  RefreshCw,
} from 'lucide-react'
import { Link } from 'react-router-dom'
import { WhatsAppTextLink } from '@/components/layout/WhatsAppButton'
import { PageHero } from '@/components/shared/PageHero'
import { ImageReveal, Reveal } from '@/components/shared/Reveal'
import { Seo } from '@/components/shared/Seo'
import { Button } from '@/components/ui/button'
import { IMAGES, SITE_NAME } from '@/lib/constants'
import { counsellorMessage } from '@/lib/whatsapp'

const blocks = [
  {
    icon: Compass,
    title: 'Counselling',
    text: 'Talk through your qualification, work hours and preferred mode of study before you choose a programme.',
  },
  {
    icon: FileText,
    title: 'Document guidance',
    text: 'We explain the kinds of papers universities commonly ask for. The final list always comes from that university.',
  },
  {
    icon: Radar,
    title: 'Application tracking',
    text: 'Use your enquiry ID or application reference with your mobile number to see the current stage.',
  },
  {
    icon: Briefcase,
    title: 'Working professionals',
    text: 'If a university offers an online or distance mode, we help you read whether it fits a working schedule.',
  },
  {
    icon: BadgeCheck,
    title: 'Recognition checks',
    text: 'Verify a university on its official website and with the relevant statutory authority. Our listing is not a substitute for that check.',
  },
  {
    icon: RefreshCw,
    title: 'Restarting study',
    text: 'Re-admission or degree completion is possible only when a university’s own rules allow it. We do not offer retrospective degrees.',
  },
]

export default function StudentSupportPage() {
  return (
    <>
      <Seo
        title={`Student Support | ${SITE_NAME}`}
        description="Get education counselling, document guidance and application tracking from Udaan Education Consultancy. Support is available for students and working professionals."
        path="/student-support"
      />
      <PageHero
        eyebrow="Student Support"
        title="Support that stays with you after the first conversation."
        description="From the first question to the university’s decision, you have a reference number and a counsellor who can explain the next step."
        crumbs={[{ label: 'Home', to: '/' }, { label: 'Student Support' }]}
      />

      <section className="container-page grid gap-8 py-12 sm:py-16 lg:grid-cols-[1.15fr_0.85fr] lg:gap-10">
        <div className="grid gap-4 sm:grid-cols-2">
          {blocks.map((block, index) => (
            <Reveal key={block.title} delay={index * 0.04} className="h-full">
              <article className="group flex h-full flex-col rounded-3xl border border-action/15 bg-white p-6 shadow-[0_12px_32px_-24px_rgba(37,99,235,0.22)] transition-all duration-200 hover:-translate-y-1 hover:border-action/45 hover:shadow-[0_24px_48px_-24px_rgba(37,99,235,0.3)]">
                <span className="grid size-12 place-items-center rounded-2xl bg-gradient-to-br from-action to-blue-700 text-white shadow-[0_8px_20px_-6px_rgba(37,99,235,0.5)] transition-transform duration-200 group-hover:scale-105">
                  <block.icon className="size-5" aria-hidden="true" />
                </span>
                <h2 className="mt-4 font-heading text-lg font-bold text-navy transition-colors group-hover:text-action">{block.title}</h2>
                <p className="mt-2 flex-1 text-sm leading-6 text-muted">{block.text}</p>
              </article>
            </Reveal>
          ))}
        </div>

        <ImageReveal className="lg:sticky lg:top-24 lg:self-start">
          <div className="overflow-hidden rounded-3xl border border-line bg-white p-3 shadow-[0_20px_50px_-30px_rgba(20,43,74,0.3)]">
            <img
              src={IMAGES.counsellor}
              alt="An education counsellor speaking with a student"
              className="h-80 w-full rounded-2xl object-cover object-top sm:h-96"
            />
            <div className="p-4 pt-5">
              <h2 className="font-heading text-xl font-bold text-navy">Dedicated Counsellor Desk</h2>
              <p className="mt-1.5 text-sm leading-6 text-muted">
                Have a question about eligibility, mode of study, or tracking an existing enquiry? Reach out directly.
              </p>
              <div className="mt-5 grid gap-2.5">
                <Button size="lg" className="w-full" asChild>
                  <Link to="/contact#enquiry">
                    Talk to an Education Counsellor
                    <ArrowRight className="size-4" aria-hidden="true" />
                  </Link>
                </Button>
                <Button size="lg" variant="outline" className="w-full" asChild>
                  <Link to="/track">Track progress</Link>
                </Button>
                <WhatsAppTextLink message={counsellorMessage()}>Talk to an Admission Counsellor</WhatsAppTextLink>
              </div>
            </div>
          </div>
        </ImageReveal>
      </section>
    </>
  )
}
