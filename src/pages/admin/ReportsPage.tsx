import { useEffect, useState } from 'react'
import { AdminHeader } from '@/components/admin/bits'
import { Button } from '@/components/ui/button'
import { Label, SelectInput, TextInput } from '@/components/ui/field'
import { downloadCsv, toCsv } from '@/lib/csv'
import { api } from '@/lib/data/api'
import { useAuth } from '@/lib/auth'
import { formatDate, formatMobile, statusLabel } from '@/lib/utils'
import { ENQUIRY_STATUSES, type Enquiry } from '@/types'

export default function ReportsPage() {
  const { profile } = useAuth()
  const canExport = profile?.role === 'admin' || profile?.role === 'counsellor'
  const [status, setStatus] = useState('')
  const [course, setCourse] = useState('')
  const [from, setFrom] = useState('')
  const [to, setTo] = useState('')
  const [courses, setCourses] = useState<string[]>([])
  const [rows, setRows] = useState<Enquiry[]>([])

  useEffect(() => {
    api.listCourses().then((items) => setCourses(items.map((item) => item.name))).catch(() => setCourses([]))
  }, [])

  useEffect(() => {
    api.reportEnquiries({ status, course, from, to, pageSize: 5000 }).then(setRows).catch(() => setRows([]))
  }, [course, from, status, to])

  function exportCsv() {
    const csv = toCsv(rows.map((row) => ({
      lead_id: row.leadId,
      name: row.fullName,
      mobile: formatMobile(row.mobile),
      email: row.email,
      qualification: row.qualification,
      course: row.courseInterest,
      university_preference: row.universityPreference,
      state: row.state,
      learning_mode: row.learningMode,
      status: statusLabel(row.status),
      created_at: formatDate(row.createdAt),
    })))
    downloadCsv('udaan-enquiries.csv', csv)
  }

  return (
    <div>
      <AdminHeader title="Reports" text="Filter enquiry records and export a spreadsheet for follow-up. The file is generated in your browser." action={canExport ? <Button type="button" onClick={exportCsv}>Export CSV</Button> : null} />
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        <div>
          <Label>Status</Label>
          <SelectInput value={status} onChange={(event) => setStatus(event.target.value)}>
            <option value="">All</option>
            {ENQUIRY_STATUSES.map((item) => <option key={item.value} value={item.value}>{item.label}</option>)}
          </SelectInput>
        </div>
        <div>
          <Label>Course</Label>
          <SelectInput value={course} onChange={(event) => setCourse(event.target.value)}>
            <option value="">All</option>
            {courses.map((item) => <option key={item}>{item}</option>)}
          </SelectInput>
        </div>
        <div>
          <Label htmlFor="from">From</Label>
          <TextInput id="from" type="date" value={from} onChange={(event) => setFrom(event.target.value)} />
        </div>
        <div>
          <Label htmlFor="to">To</Label>
          <TextInput id="to" type="date" value={to} onChange={(event) => setTo(event.target.value)} />
        </div>
      </div>
      <p className="mt-4 text-sm text-muted">{rows.length} matching enquiries.</p>
    </div>
  )
}
