import { ArrowLeft } from 'lucide-react'
import { Link } from 'react-router-dom'
import { PageHero } from '@/components/shared/PageHero'
import { Seo } from '@/components/shared/Seo'
import { Button } from '@/components/ui/button'
import { SITE_NAME } from '@/lib/constants'

function Legal({ title, path, description, children }: { title: string; path: string; description: string; children: string[] }) {
  return (
    <>
      <Seo title={`${title} | ${SITE_NAME}`} description={description} path={path} />
      <PageHero title={title} description={description} crumbs={[{ label: 'Home', to: '/' }, { label: title }]} />
      <section className="container-page py-12 sm:py-16">
        <article className="legal-copy mx-auto max-w-3xl rounded-3xl border border-line bg-white p-6 shadow-xs sm:p-10">
          {children.map((paragraph) => (
            <p key={paragraph} className="mt-4 first:mt-0">
              {paragraph}
            </p>
          ))}
          <p className="mt-6 rounded-2xl border border-line bg-surface p-4 text-sm text-muted">
            These pages are a practical starting point and should be reviewed by the consultancy’s legal adviser before launch.
          </p>
        </article>
      </section>
    </>
  )
}

export function PrivacyPage() {
  return (
    <Legal title="Privacy Policy" path="/privacy" description="How Udaan Education Consultancy collects and uses enquiry information.">
      {[
        'We collect the details you type into an enquiry or application form: your name, mobile number, email address, qualification, course interest, state, preferred learning mode, optional university preference and message. We also store the date of the enquiry and the status our team assigns.',
        'We use this information to contact you about education options, assign a counsellor, prepare an application you have asked for, and keep a record of follow-up. We do not sell student data.',
        'Application documents are stored in a private storage area. Only authorised staff can open them. Students can see their own application status by combining their reference with the mobile number used on the form.',
        'You can ask us to correct or delete your enquiry by contacting the consultancy through the details published on this website. We keep enquiry records for as long as needed to complete counselling and meet ordinary record-keeping duties.',
        'The site may use a privacy-respecting analytics measurement ID if the consultancy configures one. Form fields are limited to what a counsellor needs. A hidden spam field is not stored as part of your enquiry.',
      ]}
    </Legal>
  )
}

export function TermsPage() {
  return (
    <Legal title="Terms & Conditions" path="/terms" description="The terms for using the Udaan Education Consultancy website and counselling services.">
      {[
        'Udaan Education Consultancy provides education counselling and admission assistance. We are not a university and we do not award degrees, mark sheets or migration certificates.',
        'Submitting a form does not create an admission. A university admits a student only under its own eligibility, intake and verification rules. Fees, duration and recognition are published by that university.',
        'You agree to provide accurate information. If a document or qualification does not match what you entered, the application may be paused or closed.',
        'Website content, including course descriptions, can change when universities change their rules. Programme cards are configurable by the consultancy and may be unpublished.',
        'Do not misuse the enquiry forms, attempt to view another student’s application, or upload documents you do not have the right to share.',
      ]}
    </Legal>
  )
}

export function DisclaimerPage() {
  return (
    <Legal title="Disclaimer" path="/disclaimer" description="Important limits on what Udaan Education Consultancy can claim about admissions and universities.">
      {[
        'Course names on this website describe programmes students often ask about. They do not mean that every university offers every programme, or that you are eligible.',
        'University names, logos and programme links are shown only after the consultancy records a verified partnership or authorised admission-facilitation status. Absence from the list does not, by itself, comment on a university’s recognition.',
        'We do not guarantee admission, placement, scholarships, a completion timeline or a degree. We do not provide retrospective or backdated qualifications, and we do not support admission where the university’s eligibility rules are not met.',
        'Please confirm recognition, approvals and programme details on the university’s official website and with the relevant statutory authority before you pay any fee or resign from work.',
        'Sample testimonials, if visible during development, are labelled as samples and are not student reviews.',
      ]}
    </Legal>
  )
}

export function NotFoundPage() {
  return (
    <section className="container-page py-20">
      <Seo title={`Page not found | ${SITE_NAME}`} description="The page you requested is not available on the Udaan Education Consultancy website." path="/404" />
      <div className="mx-auto max-w-xl rounded-3xl border border-line bg-white p-8 text-center shadow-xs sm:p-10">
        <p className="font-heading text-sm font-bold uppercase tracking-[0.18em] text-action">404</p>
        <h1 className="mt-2 font-heading text-3xl font-bold text-navy sm:text-4xl">This page is not available.</h1>
        <p className="mt-3 text-sm leading-6 text-muted">Check the address, or return to the courses and counselling pages.</p>
        <Button className="mt-6" asChild>
          <Link to="/">
            <ArrowLeft className="size-4" aria-hidden="true" />
            Back to home
          </Link>
        </Button>
      </div>
    </section>
  )
}
