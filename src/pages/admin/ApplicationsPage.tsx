import { useEffect, useState } from 'react'
import { toast } from 'sonner'
import { AdminHeader, Pager, Panel } from '@/components/admin/bits'
import { StatusBadge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { SelectInput, TextInput } from '@/components/ui/field'
import { api } from '@/lib/data/api'
import { useAuth } from '@/lib/auth'
import { formatDate } from '@/lib/utils'
import { ENQUIRY_STATUSES, type Application, type ApplicationDocument, type EnquiryStatus } from '@/types'

export default function ApplicationsPage() {
  const { profile } = useAuth()
  const canEdit = profile?.role === 'admin' || profile?.role === 'counsellor'
  const [rows, setRows] = useState<Application[]>([])
  const [total, setTotal] = useState(0)
  const [page, setPage] = useState(1)
  const [search, setSearch] = useState('')
  const [status, setStatus] = useState('')
  const [selected, setSelected] = useState<Application | null>(null)
  const [documents, setDocuments] = useState<ApplicationDocument[]>([])
  const [documentType, setDocumentType] = useState('Academic record')

  function load(nextPage = page) {
    api.listApplications({ search, status, page: nextPage, pageSize: 8 }).then((result) => {
      setRows(result.rows)
      setTotal(result.total)
    })
  }

  useEffect(() => {
    load(page)
  }, [page, search, status])

  async function open(application: Application) {
    setSelected(application)
    setDocuments(await api.listDocuments(application.id))
  }

  return (
    <div>
      <AdminHeader title="Applications" text="Update the stage and attach private documents. Students can see the stage only with their reference and mobile number." />
      <div className="mb-4 grid gap-3 sm:grid-cols-[1fr_14rem]">
        <TextInput placeholder="Search applications" value={search} onChange={(event) => { setSearch(event.target.value); setPage(1) }} />
        <SelectInput value={status} onChange={(event) => { setStatus(event.target.value); setPage(1) }}>
          <option value="">All statuses</option>
          {ENQUIRY_STATUSES.map((item) => <option key={item.value} value={item.value}>{item.label}</option>)}
        </SelectInput>
      </div>
      <Panel>
        <table className="w-full min-w-[720px] text-left text-sm">
          <thead className="bg-surface text-xs uppercase tracking-wide text-muted">
            <tr><th className="px-4 py-3">Reference</th><th className="px-4 py-3">Student</th><th className="px-4 py-3">Course</th><th className="px-4 py-3">Status</th><th className="px-4 py-3"></th></tr>
          </thead>
          <tbody>
            {rows.map((application) => (
              <tr key={application.id} className="border-t border-line">
                <td className="px-4 py-3 font-semibold">{application.referenceCode}</td>
                <td className="px-4 py-3">{application.fullName}</td>
                <td className="px-4 py-3">{application.courseInterest}</td>
                <td className="px-4 py-3"><StatusBadge status={application.status} /></td>
                <td className="px-4 py-3 text-right"><button type="button" className="font-semibold text-action" onClick={() => void open(application)}>Open</button></td>
              </tr>
            ))}
          </tbody>
        </table>
      </Panel>
      <Pager page={page} total={total} pageSize={8} onPage={setPage} />
      {selected ? (
        <section className="mt-5 rounded-2xl border border-line bg-white p-5">
          <h2 className="font-heading text-xl font-semibold text-navy">{selected.referenceCode}</h2>
          <p className="text-sm text-muted">{selected.fullName} · updated {formatDate(selected.updatedAt)}</p>
          <div className="mt-4 max-w-sm">
            <SelectInput value={selected.status} disabled={!canEdit} onChange={(event) => {
              const status = event.target.value as EnquiryStatus
              void api.updateApplication(selected.id, status).then((updated) => {
                setSelected(updated)
                load()
                toast.success('Application updated.')
              })
            }}>
              {ENQUIRY_STATUSES.map((item) => <option key={item.value} value={item.value}>{item.label}</option>)}
            </SelectInput>
          </div>
          <div className="mt-5">
            <h3 className="font-semibold text-navy">Documents</h3>
            <ul className="mt-2 space-y-2 text-sm">
              {documents.map((document) => (
                <li key={document.id}>
                  <button type="button" className="font-semibold text-action" onClick={() => void api.getDocumentUrl(document).then((url) => window.open(url, '_blank', 'noopener'))}>
                    {document.fileName}
                  </button>
                  <span className="text-muted"> · {document.documentType}</span>
                </li>
              ))}
            </ul>
            {canEdit ? (
              <div className="mt-3 flex flex-col gap-2 sm:flex-row">
                <TextInput value={documentType} onChange={(event) => setDocumentType(event.target.value)} />
                <input type="file" accept=".pdf,image/png,image/jpeg,image/webp" onChange={(event) => {
                  const file = event.target.files?.[0]
                  if (!file) return
                  void api.addDocument(selected.id, file, documentType).then(() => open(selected)).then(() => toast.success('Document stored.')).catch((caught: unknown) => toast.error(caught instanceof Error ? caught.message : 'Upload failed.'))
                }} />
              </div>
            ) : null}
          </div>
          <Button className="mt-4" variant="outline" type="button" onClick={() => setSelected(null)}>Close</Button>
        </section>
      ) : null}
    </div>
  )
}
