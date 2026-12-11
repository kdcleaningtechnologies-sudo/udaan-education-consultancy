import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { AdminHeader } from '@/components/admin/bits'
import { StatusBadge } from '@/components/ui/badge'
import { api } from '@/lib/data/api'
import { formatDate, formatMobile } from '@/lib/utils'
import type { DashboardStats } from '@/types'

export default function DashboardPage() {
  const [stats, setStats] = useState<DashboardStats | null>(null)
  const [error, setError] = useState('')

  useEffect(() => {
    api.dashboardStats().then(setStats).catch((caught: unknown) => setError(caught instanceof Error ? caught.message : 'Unable to load the dashboard.'))
  }, [])

  const cards = stats
    ? [
        ['Total enquiries', stats.totalEnquiries],
        ['New enquiries', stats.newEnquiries],
        ['Contacted students', stats.contacted],
        ['Applications in progress', stats.inProgress],
        ['Confirmed admissions', stats.confirmed],
      ]
    : []

  return (
    <div>
      <AdminHeader title="Dashboard" text="A live view of enquiries. Counts come from saved records, not from marketing claims." />
      {error ? <p className="text-sm text-danger">{error}</p> : null}
      {!stats ? <div className="h-40 animate-pulse rounded-3xl bg-white" /> : (
        <>
          <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-5">
            {cards.map(([label, value]) => (
              <article key={String(label)} className="rounded-2xl border border-line bg-white p-4">
                <p className="text-xs font-semibold uppercase tracking-wide text-muted">{label}</p>
                <p className="mt-2 font-heading text-3xl font-semibold text-navy">{value}</p>
              </article>
            ))}
          </div>
          <div className="mt-6 grid gap-4 lg:grid-cols-2">
            <BarCard title="Course-wise enquiries" items={stats.byCourse} />
            <BarCard title="University-wise enquiries" items={stats.byUniversity} />
          </div>
          <div className="mt-6 overflow-x-auto rounded-2xl border border-line bg-white">
            <table className="w-full min-w-[680px] text-left text-sm">
              <thead className="bg-surface text-xs uppercase tracking-wide text-muted">
                <tr>
                  <th className="px-4 py-3">Lead</th>
                  <th className="px-4 py-3">Student</th>
                  <th className="px-4 py-3">Course</th>
                  <th className="px-4 py-3">Status</th>
                  <th className="px-4 py-3">Created</th>
                </tr>
              </thead>
              <tbody>
                {stats.recent.map((enquiry) => (
                  <tr key={enquiry.id} className="border-t border-line">
                    <td className="px-4 py-3"><Link className="font-semibold text-action" to={`/admin/enquiries/${enquiry.id}`}>{enquiry.leadId}</Link></td>
                    <td className="px-4 py-3">{enquiry.fullName}<span className="block text-xs text-muted">{formatMobile(enquiry.mobile)}</span></td>
                    <td className="px-4 py-3">{enquiry.courseInterest}</td>
                    <td className="px-4 py-3"><StatusBadge status={enquiry.status} /></td>
                    <td className="px-4 py-3">{formatDate(enquiry.createdAt)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </>
      )}
    </div>
  )
}

function BarCard({ title, items }: { title: string; items: { label: string; count: number }[] }) {
  const max = Math.max(1, ...items.map((item) => item.count))
  return (
    <section className="rounded-2xl border border-line bg-white p-5">
      <h2 className="font-heading text-lg font-semibold text-navy">{title}</h2>
      {items.length === 0 ? <p className="mt-3 text-sm text-muted">No enquiries yet.</p> : (
        <ul className="mt-4 space-y-3">
          {items.map((item) => (
            <li key={item.label}>
              <div className="mb-1 flex justify-between gap-3 text-sm"><span className="truncate">{item.label}</span><span>{item.count}</span></div>
              <div className="h-2 rounded-full bg-surface"><div className="h-2 rounded-full bg-action" style={{ width: `${(item.count / max) * 100}%` }} /></div>
            </li>
          ))}
        </ul>
      )}
    </section>
  )
}
