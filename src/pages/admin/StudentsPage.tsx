import { useEffect, useState } from 'react'
import { AdminHeader, Panel } from '@/components/admin/bits'
import { StatusBadge } from '@/components/ui/badge'
import { TextInput } from '@/components/ui/field'
import { api } from '@/lib/data/api'
import { formatDate, formatMobile } from '@/lib/utils'
import type { StudentRecord } from '@/types'

export default function StudentsPage() {
  const [search, setSearch] = useState('')
  const [rows, setRows] = useState<StudentRecord[]>([])

  useEffect(() => {
    api.listStudents(search).then(setRows).catch(() => setRows([]))
  }, [search])

  return (
    <div>
      <AdminHeader title="Students" text="Students are created from enquiries. Each person is grouped by mobile number so repeat enquiries stay together." />
      <TextInput className="mb-4" placeholder="Search students" value={search} onChange={(event) => setSearch(event.target.value)} />
      <Panel>
        <table className="w-full min-w-[720px] text-left text-sm">
          <thead className="bg-surface text-xs uppercase tracking-wide text-muted">
            <tr>
              <th className="px-4 py-3">Name</th>
              <th className="px-4 py-3">Contact</th>
              <th className="px-4 py-3">Qualification</th>
              <th className="px-4 py-3">Enquiries</th>
              <th className="px-4 py-3">Latest status</th>
              <th className="px-4 py-3">Updated</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((student) => (
              <tr key={student.id} className="border-t border-line">
                <td className="px-4 py-3 font-medium">{student.fullName}</td>
                <td className="px-4 py-3">{formatMobile(student.mobile)}<span className="block text-xs text-muted">{student.email}</span></td>
                <td className="px-4 py-3">{student.qualification}</td>
                <td className="px-4 py-3">{student.enquiryCount}</td>
                <td className="px-4 py-3"><StatusBadge status={student.latestStatus} /></td>
                <td className="px-4 py-3">{formatDate(student.updatedAt)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </Panel>
    </div>
  )
}
