import { Clock, Mail, MapPin, MessageCircle, Phone, ShieldCheck } from 'lucide-react'
import { useEffect, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { EnquiryForm } from '@/components/shared/EnquiryForm'
import { PageHero } from '@/components/shared/PageHero'
import { Seo } from '@/components/shared/Seo'
import { SITE_NAME } from '@/lib/constants'
import { api } from '@/lib/data/api'
import { useSite } from '@/lib/site'
import { buildWhatsAppLink, counsellorMessage } from '@/lib/whatsapp'
import type { Course } from '@/types'

export default function ContactPage() {
  const { settings } = useSite()
  const [params] = useSearchParams()
  const [courses, setCourses] = useState<Course[]>([])

  useEffect(() => {
    api.getPublishedCourses().then(setCourses)
  }, [])

  const counsellingCourses = courses.filter((course) => course.category !== 'programmes')
  const whatsapp = buildWhatsAppLink(settings.whatsappNumber, settings.whatsappMessage || counsellorMessage())

  return (
    <>
      <Seo
        title={`Contact Us | ${SITE_NAME}`}
        description="Contact Udaan Education Consultancy for free career counselling and university admission guidance. Share your qualification and the course you want to explore."
        path="/contact"
      />
      <PageHero
        eyebrow="Contact"
        title="Talk to an education counsellor."
        description="Tell us where you are in your studies. We will reply using the mobile number or email you share."
        crumbs={[{ label: 'Home', to: '/' }, { label: 'Contact Us' }]}
      />

      <section className="container-page grid gap-8 py-12 sm:py-16 lg:grid-cols-[0.8fr_1.2fr] lg:gap-10">
        <aside className="flex flex-col justify-between rounded-3xl bg-navy p-7 text-white shadow-[0_24px_60px_-32px_rgba(20,43,74,0.7)] sm:p-9">
          <div>
            <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-3 py-1 text-xs font-bold uppercase tracking-[0.14em] text-accent">
              Counselling Desk
            </span>
            <h2 className="mt-4 font-heading text-2xl font-bold text-white sm:text-3xl">Reach the team</h2>
            <p className="mt-2 text-sm leading-6 text-white/75">
              Speak directly with an advisor about course eligibility, document preparation, and learning modes.
            </p>

            <dl className="mt-7 space-y-5 text-sm leading-6 text-white/85">
              {settings.contactEmail ? (
                <div className="flex items-start gap-3">
                  <span className="grid size-9 shrink-0 place-items-center rounded-xl bg-white/10 text-accent">
                    <Mail className="size-4" aria-hidden="true" />
                  </span>
                  <div>
                    <dt className="text-xs font-semibold uppercase tracking-wider text-white/60">Email</dt>
                    <dd>
                      <a href={`mailto:${settings.contactEmail}`} className="font-medium text-white hover:text-accent">
                        {settings.contactEmail}
                      </a>
                    </dd>
                  </div>
                </div>
              ) : null}

              {settings.contactPhone ? (
                <div className="flex items-start gap-3">
                  <span className="grid size-9 shrink-0 place-items-center rounded-xl bg-white/10 text-accent">
                    <Phone className="size-4" aria-hidden="true" />
                  </span>
                  <div>
                    <dt className="text-xs font-semibold uppercase tracking-wider text-white/60">Phone</dt>
                    <dd>
                      <a href={`tel:${settings.contactPhone.replace(/\s/g, '')}`} className="font-medium text-white hover:text-accent">
                        {settings.contactPhone}
                      </a>
                    </dd>
                  </div>
                </div>
              ) : null}

              {whatsapp ? (
                <div className="flex items-start gap-3">
                  <span className="grid size-9 shrink-0 place-items-center rounded-xl bg-white/10 text-accent">
                    <MessageCircle className="size-4" aria-hidden="true" />
                  </span>
                  <div>
                    <dt className="text-xs font-semibold uppercase tracking-wider text-white/60">WhatsApp</dt>
                    <dd>
                      <a href={whatsapp} target="_blank" rel="noreferrer" className="font-medium text-white hover:text-accent">
                        Chat with an admission counsellor
                      </a>
                    </dd>
                  </div>
                </div>
              ) : null}

              {settings.address ? (
                <div className="flex items-start gap-3">
                  <span className="grid size-9 shrink-0 place-items-center rounded-xl bg-white/10 text-accent">
                    <MapPin className="size-4" aria-hidden="true" />
                  </span>
                  <div>
                    <dt className="text-xs font-semibold uppercase tracking-wider text-white/60">Address</dt>
                    <dd className="whitespace-pre-line">{settings.address}</dd>
                  </div>
                </div>
              ) : null}

              {settings.officeHours ? (
                <div className="flex items-start gap-3">
                  <span className="grid size-9 shrink-0 place-items-center rounded-xl bg-white/10 text-accent">
                    <Clock className="size-4" aria-hidden="true" />
                  </span>
                  <div>
                    <dt className="text-xs font-semibold uppercase tracking-wider text-white/60">Hours</dt>
                    <dd>{settings.officeHours}</dd>
                  </div>
                </div>
              ) : null}

              {!settings.contactEmail && !settings.contactPhone && !settings.address ? (
                <p className="rounded-2xl border border-white/10 bg-white/5 p-4 text-sm text-white/80">
                  Contact details will show here once the consultancy adds them. The form is the fastest way to reach a counsellor today.
                </p>
              ) : null}
            </dl>
          </div>

          <div className="mt-8 flex items-start gap-3 rounded-2xl border border-white/10 bg-white/5 p-4 text-xs leading-5 text-white/80">
            <ShieldCheck className="mt-0.5 size-4 shrink-0 text-accent" aria-hidden="true" />
            <span>Every enquiry receives a unique reference ID so you can track counselling and application updates anytime.</span>
          </div>
        </aside>

        <div id="enquiry">
          <EnquiryForm
            variant="full"
            courses={counsellingCourses.length > 0 ? counsellingCourses : courses}
            defaultCourse={params.get('course') ?? ''}
            source="contact"
            title="Request Free Career Counselling"
            description="Fill in your qualification and course interest. Our team will respond with clear eligibility guidance."
            submitLabel="Get Free Counselling"
            showUniversity
          />
        </div>
      </section>
    </>
  )
}
