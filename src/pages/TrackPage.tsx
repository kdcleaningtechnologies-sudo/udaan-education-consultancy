import { zodResolver } from '@hookform/resolvers/zod'
import { AlertCircle, CheckCircle2, Circle, Loader2, Search, ShieldCheck } from 'lucide-react'
import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { useSearchParams } from 'react-router-dom'
import { PageHero } from '@/components/shared/PageHero'
import { Seo } from '@/components/shared/Seo'
import { StatusBadge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { FieldError, Label, TextInput } from '@/components/ui/field'
import { SITE_NAME } from '@/lib/constants'
import { api } from '@/lib/data/api'
import { cn, formatDate } from '@/lib/utils'
import { trackingSchema } from '@/lib/validations'
import { ENQUIRY_STATUSES, type TrackingResult } from '@/types'
import type { z } from 'zod'

type Values = z.infer<typeof trackingSchema>

export default function TrackPage() {
  const [params] = useSearchParams()
  const [result, setResult] = useState<TrackingResult | null>(null)
  const [error, setError] = useState('')
  const form = useForm<Values>({
    resolver: zodResolver(trackingSchema),
    defaultValues: { reference: params.get('reference') ?? '', mobile: '' },
  })

  async function onSubmit(values: Values) {
    setError('')
    setResult(null)
    try {
      const next = await api.trackProgress(values.reference, values.mobile)
      if (!next.found) setError('No application matched that reference and mobile number.')
      else setResult(next)
    } catch (caught) {
      setError(caught instanceof Error ? caught.message : 'Unable to check progress right now.')
    }
  }

  const activeIndex = result?.status
    ? ENQUIRY_STATUSES.findIndex((item) => item.value === result.status)
    : -1

  return (
    <>
      <Seo
        title={`Track Application | ${SITE_NAME}`}
        description="Track your Udaan admission enquiry with your reference number and the mobile number used on the form. Only your own application is shown."
        path="/track"
      />
      <PageHero
        eyebrow="Tracking"
        title="Track your admission progress."
        description="Enter the enquiry ID or application reference together with the same mobile number. Notes meant for counsellors are not shown here."
        crumbs={[{ label: 'Home', to: '/' }, { label: 'Track application' }]}
      />

      <section className="container-page grid gap-8 py-12 sm:py-16 lg:grid-cols-[0.9fr_1.1fr] lg:gap-10">
        <form
          onSubmit={form.handleSubmit(onSubmit)}
          className="h-fit rounded-3xl border border-line bg-white p-6 shadow-[0_20px_50px_-34px_rgba(20,43,74,0.3)] sm:p-8"
          noValidate
        >
          <h2 className="font-heading text-xl font-bold text-navy">Look up your reference</h2>
          <p className="mt-1 text-sm text-muted">
            Both your reference ID and registered mobile number are required for privacy.
          </p>

          <div className="mt-5 space-y-4">
            <div>
              <Label htmlFor="reference" required>Enquiry ID or application reference</Label>
              <TextInput id="reference" placeholder="e.g. UDN-A-XXXXXXXX" {...form.register('reference')} />
              <FieldError message={form.formState.errors.reference?.message} />
            </div>
            <div>
              <Label htmlFor="track-mobile" required>Mobile number</Label>
              <TextInput id="track-mobile" inputMode="tel" placeholder="10-digit mobile number" {...form.register('mobile')} />
              <FieldError message={form.formState.errors.mobile?.message} />
            </div>
          </div>

          {error ? (
            <div className="mt-4 flex items-start gap-2 rounded-xl border border-danger/25 bg-red-50/70 px-3.5 py-3 text-sm text-danger" role="alert">
              <AlertCircle className="mt-0.5 size-4 shrink-0" aria-hidden="true" />
              <span>{error}</span>
            </div>
          ) : null}

          <Button className="mt-6 w-full" size="lg" type="submit" disabled={form.formState.isSubmitting}>
            {form.formState.isSubmitting ? (
              <>
                <Loader2 className="size-4 animate-spin" />
                <span>Checking…</span>
              </>
            ) : (
              <>
                <Search className="size-4" aria-hidden="true" />
                <span>Check progress</span>
              </>
            )}
          </Button>

          <p className="mt-4 flex items-center justify-center gap-1.5 text-xs text-muted">
            <ShieldCheck className="size-3.5 text-success" aria-hidden="true" />
            <span>Protected lookup: only matching records are displayed.</span>
          </p>
        </form>

        <div className="rounded-3xl border border-line bg-white p-6 shadow-[0_20px_50px_-34px_rgba(20,43,74,0.3)] sm:p-8">
          {!result?.found || !result.status ? (
            <div className="flex h-full min-h-64 flex-col items-center justify-center text-center">
              <span className="grid size-14 place-items-center rounded-2xl bg-surface text-action ring-1 ring-line">
                <Search className="size-6" aria-hidden="true" />
              </span>
              <h2 className="mt-4 font-heading text-lg font-bold text-navy">Application Status Preview</h2>
              <p className="mt-2 max-w-sm text-sm leading-6 text-muted">
                Your status and progress timeline will appear here once your reference ID and mobile number match.
              </p>
            </div>
          ) : (
            <div>
              <div className="flex flex-wrap items-start justify-between gap-3 border-b border-line pb-5">
                <div>
                  <p className="text-xs font-bold uppercase tracking-[0.14em] text-action">
                    {result.kind === 'application' ? 'Application' : 'Enquiry'} · {result.reference}
                  </p>
                  <h2 className="mt-1 font-heading text-2xl font-bold text-navy">{result.fullName}</h2>
                </div>
                <StatusBadge status={result.status} />
              </div>

              <dl className="mt-5 grid gap-3 rounded-2xl border border-line bg-surface/60 p-4 text-sm sm:grid-cols-2">
                <div>
                  <dt className="text-xs font-semibold uppercase tracking-wider text-muted">Course</dt>
                  <dd className="mt-0.5 font-semibold text-navy">{result.courseInterest}</dd>
                </div>
                <div>
                  <dt className="text-xs font-semibold uppercase tracking-wider text-muted">Learning mode</dt>
                  <dd className="mt-0.5 font-semibold text-navy">{result.learningMode}</dd>
                </div>
                {result.universityPreference ? (
                  <div>
                    <dt className="text-xs font-semibold uppercase tracking-wider text-muted">University preference</dt>
                    <dd className="mt-0.5 font-semibold text-navy">{result.universityPreference}</dd>
                  </div>
                ) : null}
                <div>
                  <dt className="text-xs font-semibold uppercase tracking-wider text-muted">Last updated</dt>
                  <dd className="mt-0.5 font-medium text-ink">{formatDate(result.updatedAt ?? '')}</dd>
                </div>
              </dl>

              <h3 className="mt-7 font-heading text-sm font-bold uppercase tracking-[0.12em] text-muted">
                Stage Timeline
              </h3>
              <ol className="mt-4 space-y-3">
                {ENQUIRY_STATUSES.map((status, idx) => {
                  const isCurrent = status.value === result.status
                  const isCompleted = activeIndex > idx && result.status !== 'closed'
                  return (
                    <li
                      key={status.value}
                      className={cn(
                        'flex items-center gap-3 rounded-xl border px-3.5 py-2.5 text-sm transition',
                        isCurrent
                          ? 'border-action/40 bg-action/5 font-semibold text-navy'
                          : isCompleted
                            ? 'border-emerald-200/70 bg-emerald-50/40 text-ink'
                            : 'border-transparent bg-surface/50 text-muted',
                      )}
                    >
                      {isCurrent || isCompleted ? (
                        <CheckCircle2
                          className={cn('size-4.5 shrink-0', isCurrent ? 'text-action' : 'text-success')}
                          aria-hidden="true"
                        />
                      ) : (
                        <Circle className="size-4.5 shrink-0 text-slate-300" aria-hidden="true" />
                      )}
                      <span>{status.label}</span>
                      {isCurrent ? (
                        <span className="ml-auto rounded-full bg-action px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-white">
                          Current
                        </span>
                      ) : null}
                    </li>
                  )
                })}
              </ol>
            </div>
          )}
        </div>
      </section>
    </>
  )
}
