import type { EnquiryStatus } from '@/types'
import { cn, statusLabel } from '@/lib/utils'

const tones: Record<EnquiryStatus, string> = {
  new: 'bg-action/10 text-action',
  contacted: 'bg-sky-50 text-sky-800',
  counselling_completed: 'bg-indigo-50 text-indigo-800',
  application_started: 'bg-accent/20 text-navy',
  documents_pending: 'bg-orange-50 text-orange-800',
  submitted_to_university: 'bg-violet-50 text-violet-800',
  admission_confirmed: 'bg-emerald-50 text-emerald-800',
  closed: 'bg-slate-100 text-slate-600',
}

export function StatusBadge({ status }: { status: EnquiryStatus }) {
  return (
    <span className={cn('inline-flex rounded-full px-2.5 py-1 text-xs font-semibold', tones[status])}>
      {statusLabel(status)}
    </span>
  )
}

export function Badge({ children, className }: { children: string; className?: string }) {
  return (
    <span className={cn('inline-flex rounded-full bg-navy/5 px-2.5 py-1 text-xs font-semibold text-navy', className)}>
      {children}
    </span>
  )
}
