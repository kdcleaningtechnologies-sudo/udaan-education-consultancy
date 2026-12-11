export const ENQUIRY_STATUSES = [
  { value: 'new', label: 'New' },
  { value: 'contacted', label: 'Contacted' },
  { value: 'counselling_completed', label: 'Counselling Completed' },
  { value: 'application_started', label: 'Application Started' },
  { value: 'documents_pending', label: 'Documents Pending' },
  { value: 'submitted_to_university', label: 'Submitted to University' },
  { value: 'admission_confirmed', label: 'Admission Confirmed' },
  { value: 'closed', label: 'Closed' },
] as const

export type EnquiryStatus = (typeof ENQUIRY_STATUSES)[number]['value']

export type CourseCategory = 'undergraduate' | 'postgraduate' | 'online' | 'distance' | 'vocational' | 'programmes'

export type PartnershipStatus = 'pending' | 'verified' | 'suspended'

export type StaffRole = 'admin' | 'counsellor' | 'viewer' | 'student'

export type Course = {
  id: string
  slug: string
  name: string
  fullName: string
  category: CourseCategory
  shortDescription: string
  overview: string
  duration: string
  eligibility: string
  learningMode: string
  admissionProcess: string
  documentsRequired: string
  disclaimer: string
  seoTitle: string
  seoDescription: string
  isPublished: boolean
  sortOrder: number
  createdAt: string
  updatedAt: string
}

export type Programme = {
  id: string
  courseId: string
  universityId: string
  courseName: string
  learningMode: string
  eligibilityNotes: string
  isPublished: boolean
  createdAt: string
  updatedAt: string
}

export type ProgrammeOffer = Programme & {
  universityName: string
  universitySlug: string
  universityWebsite: string
}

export type University = {
  id: string
  slug: string
  name: string
  logoUrl: string
  websiteUrl: string
  learningModes: string[]
  overview: string
  partnershipStatus: PartnershipStatus
  verificationNotes: string
  verifiedAt: string | null
  disclaimer: string
  seoTitle: string
  seoDescription: string
  isPublished: boolean
  sortOrder: number
  createdAt: string
  updatedAt: string
  programmes: Programme[]
}

export type Faq = {
  id: string
  question: string
  answer: string
  category: string
  courseId: string | null
  isPublished: boolean
  sortOrder: number
  createdAt: string
  updatedAt: string
}

export type Testimonial = {
  id: string
  studentName: string
  programmeLabel: string
  quote: string
  isSample: boolean
  isVerified: boolean
  consentNote: string
  isPublished: boolean
  sortOrder: number
  createdAt: string
  updatedAt: string
}

export type SiteSettings = {
  announcement: string
  aboutIntro: string
  contactEmail: string
  contactPhone: string
  whatsappNumber: string
  whatsappMessage: string
  address: string
  officeHours: string
  socialInstagram: string
  socialFacebook: string
  socialLinkedin: string
  socialYoutube: string
  gaMeasurementId: string
  seoDescription: string
  notificationEmail: string
}

export type Enquiry = {
  id: string
  leadId: string
  fullName: string
  mobile: string
  email: string
  qualification: string
  courseInterest: string
  courseId: string | null
  universityPreference: string
  universityId: string | null
  state: string
  learningMode: string
  message: string
  consent: boolean
  status: EnquiryStatus
  assignedCounsellorId: string | null
  assignedCounsellorName: string
  source: string
  emailNotifiedAt: string | null
  createdAt: string
  updatedAt: string
}

export type Application = {
  id: string
  referenceCode: string
  enquiryId: string | null
  fullName: string
  mobile: string
  email: string
  qualification: string
  courseInterest: string
  courseId: string | null
  universityPreference: string
  universityId: string | null
  state: string
  learningMode: string
  status: EnquiryStatus
  createdAt: string
  updatedAt: string
}

export type ApplicationDocument = {
  id: string
  applicationId: string
  documentType: string
  storagePath: string
  fileName: string
  createdAt: string
}

export type Counsellor = {
  id: string
  profileId: string | null
  fullName: string
  email: string
  phone: string
  isActive: boolean
  createdAt: string
  updatedAt: string
}

export type FollowUpNote = {
  id: string
  enquiryId: string
  authorId: string | null
  authorName: string
  note: string
  createdAt: string
}

export type StudentRecord = {
  id: string
  fullName: string
  mobile: string
  email: string
  qualification: string
  state: string
  enquiryCount: number
  latestStatus: EnquiryStatus
  updatedAt: string
}

export type AdminNotification = {
  id: string
  enquiryId: string | null
  title: string
  body: string
  isRead: boolean
  createdAt: string
}

export type Profile = {
  id: string
  fullName: string
  email: string
  role: StaffRole
  isActive: boolean
}

export type EnquiryInput = {
  fullName: string
  mobile: string
  email: string
  qualification: string
  courseInterest: string
  universityPreference?: string
  state: string
  learningMode: string
  message?: string
  consent: boolean
  honeypot?: string
  source: string
  startedAt: number
}

export type TrackingResult = {
  found: boolean
  kind?: 'enquiry' | 'application'
  reference?: string
  fullName?: string
  courseInterest?: string
  universityPreference?: string
  learningMode?: string
  status?: EnquiryStatus
  createdAt?: string
  updatedAt?: string
}

export type DashboardStats = {
  totalEnquiries: number
  newEnquiries: number
  contacted: number
  inProgress: number
  confirmed: number
  byCourse: { label: string; count: number }[]
  byUniversity: { label: string; count: number }[]
  recent: Enquiry[]
}

export type ListQuery = {
  search?: string
  status?: string
  page?: number
  pageSize?: number
  course?: string
  from?: string
  to?: string
  assignedTo?: string
}

export type PageResult<T> = {
  rows: T[]
  total: number
}

export type CourseInput = Omit<Course, 'id' | 'createdAt' | 'updatedAt'> & { id?: string }
export type UniversityInput = Omit<University, 'id' | 'createdAt' | 'updatedAt' | 'programmes' | 'verifiedAt'> & {
  id?: string
}
export type ProgrammeInput = Omit<Programme, 'id' | 'createdAt' | 'updatedAt' | 'courseName'> & { id?: string }
export type FaqInput = Omit<Faq, 'id' | 'createdAt' | 'updatedAt'> & { id?: string }
export type TestimonialInput = Omit<Testimonial, 'id' | 'createdAt' | 'updatedAt'> & { id?: string }
export type CounsellorInput = Omit<Counsellor, 'id' | 'createdAt' | 'updatedAt'> & { id?: string }
