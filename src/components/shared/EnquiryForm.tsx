import { zodResolver } from '@hookform/resolvers/zod'
import { AlertCircle, ArrowRight, Check, CheckCircle2, Copy, Loader2, ShieldCheck } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import { useForm } from 'react-hook-form'
import { Link } from 'react-router-dom'
import { toast } from 'sonner'
import { Button } from '@/components/ui/button'
import { FieldError, Label, SelectInput, TextArea, TextInput } from '@/components/ui/field'
import { INDIAN_STATES, LEARNING_MODES, QUALIFICATIONS } from '@/lib/constants'
import { api } from '@/lib/data/api'
import { useSite } from '@/lib/site'
import { categoryLabel, cn, sanitizeText } from '@/lib/utils'
import { enquirySchema, type EnquiryFormValues } from '@/lib/validations'
import { buildWhatsAppLink } from '@/lib/whatsapp'

type CourseOption = { name: string; fullName: string; slug: string; category?: string }

const groupOrder = ['undergraduate', 'postgraduate', 'online', 'distance', 'vocational']

function courseGroups(courses: CourseOption[]) {
  const grouped = new Map<string, CourseOption[]>()
  for (const course of courses) {
    const key = course.category && groupOrder.includes(course.category) ? course.category : 'other'
    grouped.set(key, [...(grouped.get(key) ?? []), course])
  }
  return [...groupOrder, 'other']
    .filter((key) => grouped.has(key))
    .map((key) => ({ label: key === 'other' ? 'Other pathways' : categoryLabel(key), courses: grouped.get(key) ?? [] }))
}

export function EnquiryForm({
  id,
  variant,
  intent = 'enquiry',
  courses,
  defaultCourse = '',
  source,
  title,
  description,
  submitLabel,
  showUniversity = false,
  className,
}: {
  id?: string
  variant: 'compact' | 'full'
  intent?: 'enquiry' | 'application'
  courses: CourseOption[]
  defaultCourse?: string
  source: string
  title?: string
  description?: string
  submitLabel: string
  showUniversity?: boolean
  className?: string
}) {
  const { settings } = useSite()
  const startedAt = useRef(Date.now())
  const [result, setResult] = useState<{ leadId: string; referenceCode?: string } | null>(null)
  const [copied, setCopied] = useState(false)
  const form = useForm<EnquiryFormValues>({
    resolver: zodResolver(enquirySchema),
    defaultValues: {
      fullName: '',
      mobile: '',
      email: '',
      qualification: variant === 'compact' ? 'To be confirmed during counselling' : '',
      courseInterest: defaultCourse,
      otherCourse: '',
      universityPreference: '',
      state: variant === 'compact' ? 'To be confirmed during counselling' : '',
      learningMode: variant === 'compact' ? 'Not sure yet' : '',
      message: '',
      consent: false,
      website: '',
    },
  })

  useEffect(() => {
    if (defaultCourse) form.setValue('courseInterest', defaultCourse)
  }, [defaultCourse, form])

  const courseChoice = form.watch('courseInterest')

  async function onSubmit(values: EnquiryFormValues) {
    const courseInterest = values.courseInterest === 'Other' ? sanitizeText(values.otherCourse ?? '') : values.courseInterest
    if (courseInterest.trim().length < 2) {
      form.setError('otherCourse', { message: 'Tell us which course you are considering.' })
      return
    }
    try {
      const payload = {
        fullName: values.fullName,
        mobile: values.mobile,
        email: values.email,
        qualification: values.qualification,
        courseInterest,
        universityPreference: values.universityPreference ?? '',
        state: values.state,
        learningMode: values.learningMode,
        message: values.message ?? '',
        consent: values.consent,
        honeypot: values.website ?? '',
        source,
        startedAt: startedAt.current,
      }
      if (intent === 'application') {
        const saved = await api.submitApplication(payload)
        void api.notifyAdmin(saved.leadId)
        setResult({ leadId: saved.leadId, referenceCode: saved.referenceCode })
      } else {
        const saved = await api.submitEnquiry(payload)
        void api.notifyAdmin(saved.leadId)
        setResult({ leadId: saved.leadId })
      }
      toast.success(intent === 'application' ? 'Application reference created.' : 'Enquiry received.')
    } catch (error) {
      const message = error instanceof Error ? error.message : 'We could not save this enquiry.'
      form.setError('root', { message })
      toast.error(message)
    }
  }

  if (result) {
    const reference = result.referenceCode ?? result.leadId
    const whatsapp = buildWhatsAppLink(
      settings.whatsappNumber,
      `Hello Udaan Education Consultancy, I just submitted an enquiry. My reference is ${reference}.`,
    )
    return (
      <div
        className={cn(
          'rounded-3xl border border-line bg-white p-6 text-ink shadow-[0_24px_60px_-32px_rgba(20,43,74,0.3)] sm:p-8',
          className,
        )}
        role="status"
      >
        <div className="flex items-center gap-3">
          <span className="grid size-11 shrink-0 place-items-center rounded-2xl bg-emerald-50 text-success">
            <CheckCircle2 className="size-6" />
          </span>
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-success">
              {result.referenceCode ? 'Application recorded' : 'Enquiry saved'}
            </p>
            <h3 className="font-heading text-xl font-bold text-navy sm:text-2xl">Your reference is ready.</h3>
          </div>
        </div>
        <p className="mt-4 text-sm leading-6 text-muted">
          Keep this reference ID safe. A counsellor will contact you using the mobile number and email you provided. Admission remains subject to the university’s published eligibility rules.
        </p>
        <div className="mt-5 flex items-center justify-between gap-3 rounded-2xl border border-line bg-surface px-4 py-3.5">
          <div className="min-w-0">
            <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-muted">
              {result.referenceCode ? 'Application reference' : 'Enquiry ID'}
            </p>
            <p className="mt-0.5 truncate font-heading text-lg font-bold text-navy">{reference}</p>
          </div>
          <button
            type="button"
            className="inline-flex shrink-0 items-center gap-1.5 rounded-xl border border-line bg-white px-3 py-2 text-xs font-semibold text-navy shadow-xs transition hover:border-action/30 hover:text-action"
            onClick={() => {
              void navigator.clipboard.writeText(reference)
              setCopied(true)
              toast.success('Reference copied to clipboard')
            }}
          >
            {copied ? <Check className="size-3.5 text-success" /> : <Copy className="size-3.5" />}
            {copied ? 'Copied' : 'Copy'}
          </button>
        </div>
        {result.referenceCode ? <p className="mt-3 text-xs font-medium text-muted">Linked Enquiry ID: {result.leadId}</p> : null}
        <div className="mt-6 flex flex-wrap gap-3">
          <Button variant="navy" asChild>
            <Link to={`/track?reference=${encodeURIComponent(reference)}`}>
              Track progress
              <ArrowRight className="size-4" />
            </Link>
          </Button>
          {whatsapp ? (
            <a
              href={whatsapp}
              target="_blank"
              rel="noreferrer"
              className="inline-flex h-11 items-center justify-center rounded-xl bg-[#128C7E] px-5 text-sm font-semibold text-white shadow-sm transition hover:bg-[#0f766a]"
            >
              Continue on WhatsApp
            </a>
          ) : null}
        </div>
      </div>
    )
  }

  return (
    <form
      id={id}
      onSubmit={form.handleSubmit(onSubmit)}
      className={cn(
        'rounded-3xl border border-line bg-white p-6 text-ink shadow-[0_24px_60px_-34px_rgba(20,43,74,0.28)] sm:p-8',
        className,
      )}
      noValidate
    >
      {title ? (
        <div className="border-b border-line pb-4">
          <h3 className="font-heading text-xl font-bold text-navy sm:text-2xl">{title}</h3>
          {description ? <p className="mt-1.5 text-sm leading-6 text-muted">{description}</p> : null}
        </div>
      ) : description ? (
        <p className="text-sm leading-6 text-muted">{description}</p>
      ) : null}

      <div className={cn(title ? 'mt-5' : 'mt-1', variant === 'full' ? 'grid gap-4 sm:grid-cols-2' : 'grid gap-3.5')}>
        <div className={variant === 'full' ? 'sm:col-span-1' : ''}>
          <Label htmlFor={`${source}-name`} required>Full name</Label>
          <TextInput id={`${source}-name`} autoComplete="name" placeholder="Enter your full name" {...form.register('fullName')} />
          <FieldError message={form.formState.errors.fullName?.message} />
        </div>
        <div>
          <Label htmlFor={`${source}-mobile`} required>Mobile number</Label>
          <TextInput id={`${source}-mobile`} inputMode="tel" autoComplete="tel" placeholder="10-digit mobile number" {...form.register('mobile')} />
          <FieldError message={form.formState.errors.mobile?.message} />
        </div>
        <div className={variant === 'full' ? 'sm:col-span-2' : ''}>
          <Label htmlFor={`${source}-email`} required>Email address</Label>
          <TextInput id={`${source}-email`} type="email" autoComplete="email" placeholder="you@example.com" {...form.register('email')} />
          <FieldError message={form.formState.errors.email?.message} />
        </div>
        <div className={variant === 'full' ? 'sm:col-span-2' : ''}>
          <Label htmlFor={`${source}-course`} required>Interested course</Label>
          <SelectInput id={`${source}-course`} {...form.register('courseInterest')}>
            <option value="">Select a course</option>
            {courseGroups(courses).map((group) => (
              <optgroup key={group.label} label={group.label}>
                {group.courses.map((course) => (
                  <option key={course.slug} value={course.name}>{course.fullName}</option>
                ))}
              </optgroup>
            ))}
            <option value="Not sure yet">Not sure yet</option>
            <option value="Other">Other</option>
          </SelectInput>
          <FieldError message={form.formState.errors.courseInterest?.message} />
        </div>
        {courseChoice === 'Other' ? (
          <div className={variant === 'full' ? 'sm:col-span-2' : ''}>
            <Label htmlFor={`${source}-other`} required>Course name</Label>
            <TextInput id={`${source}-other`} placeholder="Specify the course you are considering" {...form.register('otherCourse')} />
            <FieldError message={form.formState.errors.otherCourse?.message} />
          </div>
        ) : null}
        {variant === 'full' ? (
          <>
            <div>
              <Label htmlFor={`${source}-qualification`} required>Current qualification</Label>
              <SelectInput id={`${source}-qualification`} {...form.register('qualification')}>
                <option value="">Select qualification</option>
                {QUALIFICATIONS.map((item) => <option key={item}>{item}</option>)}
              </SelectInput>
              <FieldError message={form.formState.errors.qualification?.message} />
            </div>
            <div>
              <Label htmlFor={`${source}-mode`} required>Preferred learning mode</Label>
              <SelectInput id={`${source}-mode`} {...form.register('learningMode')}>
                <option value="">Select a mode</option>
                {LEARNING_MODES.map((item) => <option key={item}>{item}</option>)}
              </SelectInput>
              <FieldError message={form.formState.errors.learningMode?.message} />
            </div>
            <div className="sm:col-span-2">
              <Label htmlFor={`${source}-state`} required>State</Label>
              <SelectInput id={`${source}-state`} {...form.register('state')}>
                <option value="">Select your state</option>
                {INDIAN_STATES.map((item) => <option key={item}>{item}</option>)}
              </SelectInput>
              <FieldError message={form.formState.errors.state?.message} />
            </div>
            {showUniversity ? (
              <div className="sm:col-span-2">
                <Label htmlFor={`${source}-university`}>University preference</Label>
                <TextInput id={`${source}-university`} placeholder="Optional. Leave blank if you would like a recommendation." {...form.register('universityPreference')} />
              </div>
            ) : null}
            <div className="sm:col-span-2">
              <Label htmlFor={`${source}-message`}>Message</Label>
              <TextArea id={`${source}-message`} placeholder="Tell us about your goal, work schedule or questions." {...form.register('message')} />
              <FieldError message={form.formState.errors.message?.message} />
            </div>
          </>
        ) : null}
      </div>

      <input tabIndex={-1} autoComplete="off" aria-hidden="true" className="hidden" {...form.register('website')} />

      <label className="mt-5 flex cursor-pointer items-start gap-3 rounded-2xl border border-line bg-surface/70 p-3.5 text-xs leading-5 text-ink/90 transition hover:border-slate-300 sm:text-sm sm:leading-6">
        <input type="checkbox" className="mt-0.5 size-4.5 shrink-0 cursor-pointer rounded accent-action" {...form.register('consent')} />
        <span>
          I agree to be contacted about this enquiry and I have read the{' '}
          <Link className="font-semibold text-action underline-offset-2 hover:underline" to="/privacy">Privacy Policy</Link>.
        </span>
      </label>
      <FieldError message={form.formState.errors.consent?.message} />

      {form.formState.errors.root ? (
        <div className="mt-4 flex items-start gap-2.5 rounded-xl border border-danger/25 bg-red-50/70 px-3.5 py-3 text-sm text-danger" role="alert">
          <AlertCircle className="mt-0.5 size-4 shrink-0" aria-hidden="true" />
          <span>{form.formState.errors.root.message}</span>
        </div>
      ) : null}

      <Button type="submit" className="mt-5 w-full" size="lg" disabled={form.formState.isSubmitting}>
        {form.formState.isSubmitting ? (
          <>
            <Loader2 className="size-4 animate-spin" />
            <span>Sending…</span>
          </>
        ) : (
          <>
            <span>{submitLabel}</span>
            <ArrowRight className="size-4" />
          </>
        )}
      </Button>

      <p className="mt-3.5 flex items-center justify-center gap-1.5 text-center text-xs text-muted">
        <ShieldCheck className="size-3.5 text-success" aria-hidden="true" />
        <span>Your details are kept private and used only for counselling guidance.</span>
      </p>
    </form>
  )
}
