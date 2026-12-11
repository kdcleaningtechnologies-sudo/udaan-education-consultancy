import { lazy, Suspense } from 'react'
import { Route, Routes } from 'react-router-dom'
import { Analytics } from '@/components/shared/Analytics'
import { PublicLayout } from '@/components/layout/PublicLayout'
import AboutPage from '@/pages/AboutPage'
import AdmissionProcessPage from '@/pages/AdmissionProcessPage'
import ApplyPage from '@/pages/ApplyPage'
import ContactPage from '@/pages/ContactPage'
import CourseDetailPage from '@/pages/CourseDetailPage'
import CoursesPage from '@/pages/CoursesPage'
import HomePage from '@/pages/HomePage'
import { DisclaimerPage, NotFoundPage, PrivacyPage, TermsPage } from '@/pages/LegalPages'
import StudentSupportPage from '@/pages/StudentSupportPage'
import TrackPage from '@/pages/TrackPage'
import UniversitiesPage from '@/pages/UniversitiesPage'
import UniversityDetailPage from '@/pages/UniversityDetailPage'

const AdminApp = lazy(() => import('@/pages/admin/AdminApp'))

export default function App() {
  return (
    <>
      <Analytics />
      <Routes>
        <Route element={<PublicLayout />}>
          <Route index element={<HomePage />} />
          <Route path="about" element={<AboutPage />} />
          <Route path="courses" element={<CoursesPage />} />
          <Route path="courses/:slug" element={<CourseDetailPage />} />
          <Route path="universities" element={<UniversitiesPage />} />
          <Route path="universities/:slug" element={<UniversityDetailPage />} />
          <Route path="admission-process" element={<AdmissionProcessPage />} />
          <Route path="student-support" element={<StudentSupportPage />} />
          <Route path="contact" element={<ContactPage />} />
          <Route path="apply" element={<ApplyPage />} />
          <Route path="track" element={<TrackPage />} />
          <Route path="privacy" element={<PrivacyPage />} />
          <Route path="terms" element={<TermsPage />} />
          <Route path="disclaimer" element={<DisclaimerPage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Route>
        <Route
          path="admin/*"
          element={
            <Suspense fallback={<div className="grid min-h-screen place-items-center bg-surface text-navy">Loading dashboard…</div>}>
              <AdminApp />
            </Suspense>
          }
        />
      </Routes>
    </>
  )
}
