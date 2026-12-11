import { Clock, Mail, MapPin, MessageCircle, Phone } from 'lucide-react'
import type { SVGProps } from 'react'
import { Link } from 'react-router-dom'
import { Logo } from '@/components/layout/Logo'
import { STANDARD_DISCLAIMER } from '@/lib/constants'
import { useSite } from '@/lib/site'
import { safeHttpUrl } from '@/lib/utils'
import { buildWhatsAppLink } from '@/lib/whatsapp'

const CURRENT_YEAR = new Date().getFullYear()

const courseLinks = [
  ['BBA', '/courses/bba'],
  ['BCA', '/courses/bca'],
  ['MBA', '/courses/mba'],
  ['Online MBA', '/courses/online-mba'],
  ['Distance BA', '/courses/distance-ba'],
  ['Vocational courses', '/courses?category=vocational'],
  ['Programmes and fees', '/courses?category=programmes'],
]

function InstagramIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" {...props}>
      <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
    </svg>
  )
}

function FacebookIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" {...props}>
      <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
    </svg>
  )
}

function LinkedinIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" {...props}>
      <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
      <rect width="4" height="12" x="2" y="9" />
      <circle cx="4" cy="4" r="2" />
    </svg>
  )
}

function YoutubeIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" {...props}>
      <path d="M2.5 17a24.12 24.12 0 0 1 0-10 2 2 0 0 1 1.4-1.4 49.56 49.56 0 0 1 16.2 0A2 2 0 0 1 21.5 7a24.12 24.12 0 0 1 0 10 2 2 0 0 1-1.4 1.4 49.55 49.55 0 0 1-16.2 0A2 2 0 0 1 2.5 17" />
      <path d="m10 15 5-3-5-3v6Z" />
    </svg>
  )
}

const socialIcons = {
  Instagram: InstagramIcon,
  Facebook: FacebookIcon,
  LinkedIn: LinkedinIcon,
  YouTube: YoutubeIcon,
} as const

export function Footer() {
  const { settings } = useSite()
  const socials = (
    [
      ['Instagram', settings.socialInstagram],
      ['Facebook', settings.socialFacebook],
      ['LinkedIn', settings.socialLinkedin],
      ['YouTube', settings.socialYoutube],
    ] as const
  ).flatMap(([label, url]) => {
    const safe = safeHttpUrl(url ?? '')
    return safe ? [{ label, url: safe, Icon: socialIcons[label] }] : []
  })
  const whatsapp = buildWhatsAppLink(settings.whatsappNumber, settings.whatsappMessage)

  return (
    <footer className="bg-navy text-white">
      <div className="container-page grid gap-10 py-14 sm:grid-cols-2 lg:grid-cols-[1.25fr_0.85fr_0.9fr_1.1fr] lg:py-16">
        <div>
          <Logo tone="light" />
          <p className="mt-4 max-w-xs text-sm leading-6 text-white/75">
            Your Education, Our Guidance. We help students and working professionals choose a higher-education pathway that matches published university rules.
          </p>
          {socials.length > 0 ? (
            <ul className="mt-6 flex flex-wrap gap-2.5" aria-label="Social media">
              {socials.map(({ label, url, Icon }) => (
                <li key={label}>
                  <a
                    href={url}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={label}
                    className="grid size-10 place-items-center rounded-xl border border-white/15 bg-white/5 text-white/80 transition hover:border-accent/50 hover:bg-white/10 hover:text-white"
                  >
                    <Icon className="size-4" aria-hidden="true" />
                  </a>
                </li>
              ))}
            </ul>
          ) : null}
        </div>

        <div>
          <h2 className="font-heading text-xs font-bold uppercase tracking-[0.16em] text-accent">Quick links</h2>
          <ul className="mt-4 space-y-2.5 text-sm text-white/80">
            {[
              ['About Us', '/about'],
              ['Courses', '/courses'],
              ['Universities', '/universities'],
              ['Admission Process', '/admission-process'],
              ['Student Support', '/student-support'],
              ['Track Application', '/track'],
              ['Apply Now', '/apply'],
            ].map(([label, to]) => (
              <li key={to}>
                <Link className="inline-flex transition-colors hover:text-white" to={to}>{label}</Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h2 className="font-heading text-xs font-bold uppercase tracking-[0.16em] text-accent">Courses</h2>
          <ul className="mt-4 space-y-2.5 text-sm text-white/80">
            {courseLinks.map(([label, to]) => (
              <li key={to}>
                <Link className="inline-flex transition-colors hover:text-white" to={to}>{label}</Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h2 className="font-heading text-xs font-bold uppercase tracking-[0.16em] text-accent">Contact</h2>
          <ul className="mt-4 space-y-3 text-sm text-white/80">
            {settings.contactEmail ? (
              <li>
                <a className="flex items-start gap-2.5 transition-colors hover:text-white" href={`mailto:${settings.contactEmail}`}>
                  <Mail className="mt-0.5 size-4 shrink-0 text-accent" aria-hidden="true" />
                  <span className="break-all">{settings.contactEmail}</span>
                </a>
              </li>
            ) : null}
            {settings.contactPhone ? (
              <li>
                <a className="flex items-start gap-2.5 transition-colors hover:text-white" href={`tel:${settings.contactPhone.replace(/\s/g, '')}`}>
                  <Phone className="mt-0.5 size-4 shrink-0 text-accent" aria-hidden="true" />
                  <span>{settings.contactPhone}</span>
                </a>
              </li>
            ) : null}
            {whatsapp ? (
              <li>
                <a className="flex items-start gap-2.5 transition-colors hover:text-white" href={whatsapp} target="_blank" rel="noreferrer">
                  <MessageCircle className="mt-0.5 size-4 shrink-0 text-accent" aria-hidden="true" />
                  <span>WhatsApp a counsellor</span>
                </a>
              </li>
            ) : null}
            {settings.address ? (
              <li className="flex items-start gap-2.5 leading-6">
                <MapPin className="mt-1 size-4 shrink-0 text-accent" aria-hidden="true" />
                <span className="whitespace-pre-line">{settings.address}</span>
              </li>
            ) : null}
            {settings.officeHours ? (
              <li className="flex items-start gap-2.5">
                <Clock className="mt-0.5 size-4 shrink-0 text-accent" aria-hidden="true" />
                <span>{settings.officeHours}</span>
              </li>
            ) : null}
            {!settings.contactEmail && !settings.contactPhone && !whatsapp && !settings.address ? (
              <li className="leading-6 text-white/75">
                Send an enquiry and a counsellor will reply using the details you share.{' '}
                <Link to="/contact#enquiry" className="font-semibold text-accent underline-offset-2 hover:underline">
                  Request counselling
                </Link>
              </li>
            ) : null}
          </ul>
        </div>
      </div>

      <div className="border-t border-white/10 bg-black/15">
        <div className="container-page py-5">
          <p className="mb-4 text-xs leading-5 text-white/55">{STANDARD_DISCLAIMER}</p>
          <div className="flex flex-col gap-3 border-t border-white/10 pt-4 text-xs text-white/65 sm:flex-row sm:items-center sm:justify-between">
            <p>© {CURRENT_YEAR} Udaan Education Consultancy. All rights reserved.</p>
            <div className="flex flex-wrap gap-5">
              <Link to="/privacy" className="transition-colors hover:text-white">Privacy Policy</Link>
              <Link to="/terms" className="transition-colors hover:text-white">Terms & Conditions</Link>
              <Link to="/disclaimer" className="transition-colors hover:text-white">Disclaimer</Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}
