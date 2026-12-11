import { useEffect, useState } from 'react'
import { toast } from 'sonner'
import { AdminHeader, Panel } from '@/components/admin/bits'
import { Button } from '@/components/ui/button'
import { Dialog } from '@/components/ui/dialog'
import { Label, SelectInput, TextInput } from '@/components/ui/field'
import { api } from '@/lib/data/api'
import { useAuth } from '@/lib/auth'
import type { Counsellor, CounsellorInput, Profile, StaffRole } from '@/types'

const blank: CounsellorInput = { profileId: null, fullName: '', email: '', phone: '', isActive: true }

export default function CounsellorsAdminPage() {
  const { profile } = useAuth()
  const [rows, setRows] = useState<Counsellor[]>([])
  const [profiles, setProfiles] = useState<Profile[]>([])
  const [draft, setDraft] = useState<CounsellorInput | null>(null)

  function load() {
    Promise.all([api.listCounsellors(), api.listProfiles()]).then(([counsellorRows, profileRows]) => {
      setRows(counsellorRows)
      setProfiles(profileRows)
    }).catch(() => undefined)
  }
  useEffect(() => { load() }, [])
  if (profile?.role !== 'admin') return <p className="text-sm text-muted">Only an admin can manage counsellor records and staff roles.</p>

  return (
    <div>
      <AdminHeader title="Counsellors" text="Create the directory used for lead assignment. Staff login roles are changed below when Supabase Authentication is connected." action={<Button type="button" onClick={() => setDraft(blank)}>Add counsellor</Button>} />
      <Panel>
        <table className="w-full min-w-[640px] text-left text-sm">
          <thead className="bg-surface text-xs uppercase tracking-wide text-muted"><tr><th className="px-4 py-3">Name</th><th className="px-4 py-3">Email</th><th className="px-4 py-3">Active</th><th></th></tr></thead>
          <tbody>
            {rows.map((counsellor) => (
              <tr key={counsellor.id} className="border-t border-line">
                <td className="px-4 py-3">{counsellor.fullName}</td>
                <td className="px-4 py-3">{counsellor.email}</td>
                <td className="px-4 py-3">{counsellor.isActive ? 'Yes' : 'No'}</td>
                <td className="px-4 py-3 text-right">
                  <button type="button" className="font-semibold text-action" onClick={() => setDraft(counsellor)}>Edit</button>
                  <button type="button" className="ml-3 text-danger" onClick={() => void api.deleteCounsellor(counsellor.id).then(load)}>Delete</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </Panel>
      {profiles.length > 0 ? (
        <section className="mt-6 rounded-2xl border border-line bg-white p-5">
          <h2 className="font-heading text-lg font-semibold text-navy">Staff access</h2>
          <ul className="mt-3 space-y-3">
            {profiles.map((member) => (
              <li key={member.id} className="grid items-center gap-2 sm:grid-cols-[1fr_12rem]">
                <span className="text-sm">{member.fullName || member.email}<span className="block text-xs text-muted">{member.email}</span></span>
                <SelectInput value={member.role} onChange={(event) => void api.updateProfileRole(member.id, event.target.value as StaffRole).then(() => { toast.success('Role updated.'); load() })}>
                  <option value="admin">Admin</option>
                  <option value="counsellor">Counsellor</option>
                  <option value="viewer">Viewer</option>
                  <option value="student">No dashboard access</option>
                </SelectInput>
              </li>
            ))}
          </ul>
        </section>
      ) : null}
      <Dialog open={Boolean(draft)} onOpenChange={(open) => { if (!open) setDraft(null) }} title="Counsellor">
        {draft ? (
          <div className="grid gap-3">
            <div><Label>Full name</Label><TextInput value={draft.fullName} onChange={(event) => setDraft({ ...draft, fullName: event.target.value })} /></div>
            <div><Label>Email</Label><TextInput value={draft.email} onChange={(event) => setDraft({ ...draft, email: event.target.value })} /></div>
            <div><Label>Phone</Label><TextInput value={draft.phone} onChange={(event) => setDraft({ ...draft, phone: event.target.value })} /></div>
            <label className="text-sm"><input type="checkbox" checked={draft.isActive} onChange={(event) => setDraft({ ...draft, isActive: event.target.checked })} /> Active</label>
            <Button type="button" onClick={() => void api.saveCounsellor(draft).then(() => { setDraft(null); load(); toast.success('Counsellor saved.') })}>Save</Button>
          </div>
        ) : null}
      </Dialog>
    </div>
  )
}
