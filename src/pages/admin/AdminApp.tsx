import { Bell, LogOut } from 'lucide-react'
import { useEffect, useState } from 'react'
import { Link, NavLink, Navigate, Outlet, Route, Routes } from 'react-router-dom'
import { Logo } from '@/components/layout/Logo'
import { api, dataMode } from '@/lib/data/api'
import { useAuth } from '@/lib/auth'
import { cn } from '@/lib/utils'
import type { AdminNotification } from '@/types'
import ApplicationsPage from '@/pages/admin/ApplicationsPage'
import ContentAdminPage from '@/pages/admin/ContentAdminPage'
import CounsellorsAdminPage from '@/pages/admin/CounsellorsAdminPage'
import CoursesAdminPage from '@/pages/admin/CoursesAdminPage'
import DashboardPage from '@/pages/admin/DashboardPage'
import EnquiriesPage from '@/pages/admin/EnquiriesPage'
import EnquiryDetailPage from '@/pages/admin/EnquiryDetailPage'
import FaqsAdminPage from '@/pages/admin/FaqsAdminPage'
import LoginPage from '@/pages/admin/LoginPage'
import ReportsPage from '@/pages/admin/ReportsPage'
import StudentsPage from '@/pages/admin/StudentsPage'
import TestimonialsAdminPage from '@/pages/admin/TestimonialsAdminPage'
import UniversitiesAdminPage from '@/pages/admin/UniversitiesAdminPage'

const links = [
  { to: '/admin', label: 'Overview', end: true, admin: false },
  { to: '/admin/enquiries', label: 'Enquiries', end: false, admin: false },
  { to: '/admin/students', label: 'Students', end: false, admin: false },
  { to: '/admin/applications', label: 'Applications', end: false, admin: false },
  { to: '/admin/reports', label: 'Reports', end: false, admin: false },
  { to: '/admin/courses', label: 'Courses', end: false, admin: true },
  { to: '/admin/universities', label: 'Universities', end: false, admin: true },
  { to: '/admin/testimonials', label: 'Testimonials', end: false, admin: true },
  { to: '/admin/faqs', label: 'FAQs', end: false, admin: true },
  { to: '/admin/counsellors', label: 'Counsellors', end: false, admin: true },
  { to: '/admin/content', label: 'Website content', end: false, admin: true },
]

function RequireStaff() {
  const { loading, profile } = useAuth()
  if (loading) return <div className="grid min-h-screen place-items-center bg-surface text-navy">Checking access…</div>
  if (!profile) return <Navigate to="/admin/login" replace />
  return <Outlet />
}

function AdminLayout() {
  const { profile, signOut } = useAuth()
  const [open, setOpen] = useState(false)
  const [notes, setNotes] = useState<AdminNotification[]>([])
  const [showNotes, setShowNotes] = useState(false)
  const visible = links.filter((link) => !link.admin || profile?.role === 'admin')

  useEffect(() => {
    api.listNotifications().then(setNotes).catch(() => setNotes([]))
  }, [])

  const unread = notes.filter((note) => !note.isRead).length

  return (
    <div className="min-h-screen bg-surface lg:grid lg:grid-cols-[16rem_1fr]">
      <aside className={cn('z-30 bg-navy text-white lg:sticky lg:top-0 lg:h-screen', open ? 'fixed inset-0' : 'hidden lg:block')}>
        <div className="flex h-full flex-col px-4 py-5">
          <div className="flex items-center justify-between">
            <Logo tone="light" compact />
            <button type="button" className="text-sm lg:hidden" onClick={() => setOpen(false)}>Close</button>
          </div>
          {dataMode === 'preview' ? <p className="mt-4 rounded-xl bg-white/10 px-3 py-2 text-xs leading-5 text-white/80">Local preview data. Connect Supabase before publishing.</p> : null}
          <nav className="mt-6 flex flex-1 flex-col gap-1 overflow-y-auto">
            {visible.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                end={link.end}
                onClick={() => setOpen(false)}
                className={({ isActive }) => cn('rounded-xl px-3 py-2.5 text-sm font-medium', isActive ? 'bg-white text-navy' : 'text-white/80 hover:bg-white/10')}
              >
                {link.label}
              </NavLink>
            ))}
          </nav>
          <button type="button" className="mt-4 inline-flex items-center gap-2 rounded-xl px-3 py-2 text-sm text-white/80 hover:bg-white/10" onClick={() => void signOut()}>
            <LogOut className="size-4" /> Sign out
          </button>
        </div>
      </aside>
      <div>
        <header className="flex items-center justify-between border-b border-line bg-white px-4 py-3">
          <button type="button" className="rounded-lg border border-line px-3 py-2 text-sm font-semibold text-navy lg:hidden" onClick={() => setOpen(true)}>Menu</button>
          <p className="hidden text-sm text-muted lg:block">{profile?.fullName} · {profile?.role}</p>
          <div className="relative">
            <button type="button" className="relative grid size-10 place-items-center rounded-xl border border-line" aria-label="Notifications" onClick={() => setShowNotes((value) => !value)}>
              <Bell className="size-4" />
              {unread > 0 ? <span className="absolute right-1 top-1 grid size-4 place-items-center rounded-full bg-accent text-[10px] font-bold text-navy">{unread}</span> : null}
            </button>
            {showNotes ? (
              <div className="absolute right-0 z-20 mt-2 w-80 rounded-2xl border border-line bg-white p-3 shadow-xl">
                <div className="mb-2 flex items-center justify-between">
                  <p className="text-sm font-semibold text-navy">Notifications</p>
                  <button type="button" className="text-xs font-semibold text-action" onClick={() => { void api.markNotificationsRead().then(() => api.listNotifications().then(setNotes)) }}>Mark all read</button>
                </div>
                {notes.length === 0 ? <p className="text-sm text-muted">No notifications yet.</p> : notes.slice(0, 6).map((note) => (
                  <Link key={note.id} to={note.enquiryId ? `/admin/enquiries/${note.enquiryId}` : '/admin/enquiries'} className="block rounded-xl px-2 py-2 text-sm hover:bg-surface" onClick={() => setShowNotes(false)}>
                    <span className="font-semibold text-navy">{note.title}</span>
                    <span className="mt-0.5 block text-muted">{note.body}</span>
                  </Link>
                ))}
              </div>
            ) : null}
          </div>
        </header>
        <div className="px-4 py-6 sm:px-6">
          <Outlet />
        </div>
      </div>
    </div>
  )
}

export default function AdminApp() {
  return (
    <Routes>
      <Route path="login" element={<LoginPage />} />
      <Route element={<RequireStaff />}>
        <Route element={<AdminLayout />}>
          <Route index element={<DashboardPage />} />
          <Route path="enquiries" element={<EnquiriesPage />} />
          <Route path="enquiries/:id" element={<EnquiryDetailPage />} />
          <Route path="students" element={<StudentsPage />} />
          <Route path="applications" element={<ApplicationsPage />} />
          <Route path="reports" element={<ReportsPage />} />
          <Route path="courses" element={<CoursesAdminPage />} />
          <Route path="universities" element={<UniversitiesAdminPage />} />
          <Route path="testimonials" element={<TestimonialsAdminPage />} />
          <Route path="faqs" element={<FaqsAdminPage />} />
          <Route path="counsellors" element={<CounsellorsAdminPage />} />
          <Route path="content" element={<ContentAdminPage />} />
        </Route>
      </Route>
    </Routes>
  )
}
