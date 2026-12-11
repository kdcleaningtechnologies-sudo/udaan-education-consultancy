import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { AdminHeader, Pager, Panel } from '@/components/admin/bits'
import { StatusBadge } from '@/components/ui/badge'
import { SelectInput, TextInput } from '@/components/ui/field'
import { api } from '@/lib/data/api'
import { ENQUIRY_STATUSES, type Enquiry } from '@/types'
import { formatDate, formatMobile } from '@/lib/utils'

export default function EnquiriesPage() {
  const [rows, setRows] = useState<Enquiry[]>([])
  const [total, setTotal] = useState(0)
  const [search, setSearch] = useState('')
  const [status, setStatus] = useState('')
  const [page, setPage] = useState(1)
  const [error, setError] = useState('')

  useEffect(() => {
    api.listEnquiries({ search, status, page, pageSize: 10 })
      .then((result) => {
        setRows(result.rows)
        setTotal(result.total)
      })
      .catch((caught: unknown) => setError(caught instanceof Error ? caught.message : 'Unable to load enquiries.'))
  }, [page, search, status])

  return (
    <div>
      <AdminHeader title="Enquiries" text="Search by name, mobile, email or enquiry ID. Open a record to assign a counsellor, change status or add a follow-up note." />
      <div className="mb-4 grid gap-3 sm:grid-cols-[1fr_16rem]">
        <TextInput placeholder="Search enquiries" value={search} onChange={(event) => { setSearch(event.target.value); setPage(1) }} />
        <SelectInput value={status} onChange={(event) => { setStatus(event.target.value); setPage(1) }}>
          <option value="">All statuses</option>
          {ENQUIRY_STATUSES.map((item) => <option key={item.value} value={item.value}>{item.label}</option>)}
        </SelectInput>
      </div>
      {error ? <p className="mb-3 text-sm text-danger">{error}</p> : null}
      <Panel>
        <table className="w-full min-w-[760px] text-left text-sm">
          <thead className="bg-surface text-xs uppercase tracking-wide text-muted">
            <tr>
              <th className="px-4 py-3">Enquiry</th>
              <th className="px-4 py-3">Student</th>
              <th className="px-4 py-3">Course</th>
              <th className="px-4 py-3">State</th>
              <th className="px-4 py-3">Status</th>
              <th className="px-4 py-3">Date</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((enquiry) => (
              <tr key={enquiry.id} className="border-t border-line">
                <td className="px-4 py-3"><Link className="font-semibold text-action" to={`/admin/enquiries/${enquiry.id}`}>{enquiry.leadId}</Link></td>
                <td className="px-4 py-3">{enquiry.fullName}<span className="block text-xs text-muted">{formatMobile(enquiry.mobile)}</span></td>
                <td className="px-4 py-3">{enquiry.courseInterest}</td>
                <td className="px-4 py-3">{enquiry.state}</td>
                <td className="px-4 py-3"><StatusBadge status={enquiry.status} /></td>
                <td className="px-4 py-3">{formatDate(enquiry.createdAt)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </Panel>
      <Pager page={page} total={total} pageSize={10} onPage={setPage} />
    </div>
  )
}
