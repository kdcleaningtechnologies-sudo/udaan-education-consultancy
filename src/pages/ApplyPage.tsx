import { CheckCircle2, FileCheck2, ShieldCheck } from 'lucide-react'
import { useEffect, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { EnquiryForm } from '@/components/shared/EnquiryForm'
import { PageHero } from '@/components/shared/PageHero'
import { Seo } from '@/components/shared/Seo'
import { SITE_NAME } from '@/lib/constants'
import { api } from '@/lib/data/api'
import type { Course } from '@/types'

export default function ApplyPage() {
  const [params] = useSearchParams()
  const [courses, setCourses] = useState<Course[]>([])

  useEffect(() => {
    api.getPublishedCourses().then(setCourses)
  }, [])

  const counsellingCourses = courses.filter((course) => course.category !== 'programmes')

  return (
    <>
      <Seo
        title={`Apply Now | ${SITE_NAME}`}
        description="Start a university admission application with Udaan Education Consultancy. You will receive an application reference and can track progress with your mobile number."
        path="/apply"
      />
      <PageHero
        eyebrow="Apply Now"
        title="Start your application with a clear reference."
        description="This creates an enquiry and an application reference. It does not by itself confirm admission. A counsellor will review eligibility with you."
        crumbs={[{ label: 'Home', to: '/' }, { label: 'Apply Now' }]}
      />

      <section className="container-page py-12 sm:py-16">
        <div className="mx-auto max-w-3xl space-y-6">
          <div className="grid gap-3 sm:grid-cols-3">
            {[
              { icon: ShieldCheck, title: '1. Eligibility check', text: 'Your qualification is reviewed against university rules.' },
              { icon: FileCheck2, title: '2. Document guidance', text: 'A counsellor tells you exactly which papers are needed.' },
              { icon: CheckCircle2, title: '3. Instant reference', text: 'Get a UDN-A code to track every stage online.' },
            ].map((item) => (
              <div key={item.title} className="rounded-2xl border border-line bg-white p-4 shadow-2xs">
                <item.icon className="size-5 text-action" aria-hidden="true" />
                <p className="mt-2 font-heading text-sm font-bold text-navy">{item.title}</p>
                <p className="mt-1 text-xs leading-5 text-muted">{item.text}</p>
              </div>
            ))}
          </div>

          <EnquiryForm
            variant="full"
            intent="application"
            courses={counsellingCourses.length > 0 ? counsellingCourses : courses}
            defaultCourse={params.get('course') ?? ''}
            source="apply"
            title="Application details"
            description="Use the mobile number you can answer. You will need it, with your reference, to track progress."
            submitLabel="Submit application"
            showUniversity
          />
        </div>
      </section>
    </>
  )
}
