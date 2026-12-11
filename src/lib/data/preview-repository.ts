import { catalogCourses, catalogFaqs, sampleTestimonials } from '@/lib/data/catalog'
import { catalogUniversities } from '@/lib/data/universities'
import { DEFAULT_SETTINGS } from '@/lib/constants'
import {
  createReference,
  normalizeMobile,
  nowIso,
  sanitizeText,
  safeHttpUrl,
  safeImageUrl,
} from '@/lib/utils'
import { ENQUIRY_STATUSES, type Application, type ApplicationDocument, type Counsellor, type CounsellorInput, type Course, type CourseInput, type DashboardStats, type Enquiry, type EnquiryInput, type EnquiryStatus, type Faq, type FaqInput, type FollowUpNote, type ListQuery, type PageResult, type Profile, type Programme, type ProgrammeInput, type ProgrammeOffer, type SiteSettings, type StaffRole, type StudentRecord, type Testimonial, type TestimonialInput, type TrackingResult, type University, type UniversityInput, type AdminNotification } from '@/types'

const STORAGE_KEY = 'udaan.preview.v1'

type StoredDocument = ApplicationDocument & { dataUrl: string }

type PreviewDB = {
  settings: SiteSettings
  courses: Course[]
  universities: University[]
  faqs: Faq[]
  testimonials: Testimonial[]
  enquiries: Enquiry[]
  applications: Application[]
  documents: StoredDocument[]
  counsellors: Counsellor[]
  notes: FollowUpNote[]
  notifications: AdminNotification[]
}

function seed(): PreviewDB {
  return {
    settings: { ...DEFAULT_SETTINGS },
    courses: catalogCourses.map((course) => ({ ...course })),
    universities: catalogUniversities(catalogCourses),
    faqs: catalogFaqs.map((faq) => ({ ...faq })),
    testimonials: sampleTestimonials.map((item) => ({ ...item })),
    enquiries: [],
    applications: [],
    documents: [],
    counsellors: [],
    notes: [],
    notifications: [],
    }
}

function mergeUniversities(existing: University[] | undefined, seeded: University[]) {
  const current = Array.isArray(existing) ? [...existing] : []
  for (const university of seeded) {
    const index = current.findIndex((item) => item.slug === university.slug)
    if (index < 0) {
      current.push(university)
      continue
    }
    const found = current[index]!
    const seen = new Set(found.programmes.map((programme) => programme.courseId))
    const mergedProgrammes = [...found.programmes, ...university.programmes.filter((programme) => !seen.has(programme.courseId))]
    const isUntouchedPendingSeed = found.partnershipStatus === 'pending' && !found.verificationNotes
    current[index] = isUntouchedPendingSeed
      ? { ...university, id: found.id, programmes: mergedProgrammes }
      : {
          ...found,
          logoUrl: found.logoUrl || university.logoUrl,
          sortOrder: found.sortOrder || university.sortOrder,
          programmes: mergedProgrammes,
        }
  }
  return current
}

function mergeMissing<T>(existing: T[] | undefined, seeded: T[], idOf: (item: T) => string) {
  const current = Array.isArray(existing) ? existing : []
  const seen = new Set(current.map(idOf))
  return [...current, ...seeded.filter((item) => !seen.has(idOf(item)))]
}

function load(): PreviewDB {
  const seeded = seed()
  const raw = localStorage.getItem(STORAGE_KEY)
  if (!raw) {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(seeded))
    } catch {
      return seeded
    }
    return seeded
  }
  const parsed = JSON.parse(raw) as Partial<PreviewDB>
  return {
    ...seeded,
    ...parsed,
    settings: {
      ...DEFAULT_SETTINGS,
      ...parsed.settings,
      contactEmail: parsed.settings?.contactEmail || DEFAULT_SETTINGS.contactEmail,
      contactPhone:
        !parsed.settings?.contactPhone ||
        parsed.settings.contactPhone === '+91 62017 43715' ||
        parsed.settings.contactPhone === '6201743715'
          ? DEFAULT_SETTINGS.contactPhone
          : parsed.settings.contactPhone,
      address: parsed.settings?.address || DEFAULT_SETTINGS.address,
    },
    courses: mergeMissing(parsed.courses, seeded.courses, (course) => course.slug),
    universities: mergeUniversities(parsed.universities, seeded.universities),
    faqs: mergeMissing(parsed.faqs, seeded.faqs, (faq) => faq.id),
  }
}

function persist(db: PreviewDB) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(db))
  } catch {
    throw new Error('This browser could not store the preview data. Connect Supabase to save it.')
  }
}

function assertWrite() {
  if (import.meta.env.PROD) {
    throw new Error('Connect Supabase before saving information on the published website.')
  }
}

function paginate<T>(rows: T[], query: ListQuery): PageResult<T> {
  const page = query.page ?? 1
  const pageSize = query.pageSize ?? 10
  const start = (page - 1) * pageSize
  return { rows: rows.slice(start, start + pageSize), total: rows.length }
}

function clean(value: string | undefined, max: number) {
  return sanitizeText(value ?? '').slice(0, max)
}

function findCourse(db: PreviewDB, name: string) {
  const target = name.trim().toLowerCase()
  return db.courses.find((course) => course.name.toLowerCase() === target || course.fullName.toLowerCase() === target) ?? null
}

function publicUniversity(university: University) {
  return university.isPublished && university.partnershipStatus === 'verified'
}

function offersFor(db: PreviewDB, courseId?: string): ProgrammeOffer[] {
  return db.universities
    .filter(publicUniversity)
    .flatMap((university) =>
      university.programmes
        .filter((programme) => programme.isPublished && (!courseId || programme.courseId === courseId))
        .map((programme) => ({
          ...programme,
          universityName: university.name,
          universitySlug: university.slug,
          universityWebsite: university.websiteUrl,
        })),
    )
}

function validateLead(input: EnquiryInput) {
  if (input.honeypot) throw new Error('Unable to submit this enquiry.')
  if (Date.now() - input.startedAt < 1500) throw new Error('Please take a moment to review the form before submitting.')
  if (!input.consent) throw new Error('Consent is required before we can contact you.')
}

function rememberEnquiry(db: PreviewDB, input: EnquiryInput, status: EnquiryStatus) {
  validateLead(input)
  const mobile = normalizeMobile(input.mobile)
  const recent = db.enquiries.filter(
    (enquiry) => enquiry.mobile === mobile && Date.now() - new Date(enquiry.createdAt).getTime() < 60 * 60 * 1000,
  )
  if (recent.length >= 5) throw new Error('Too many enquiries from this mobile number. Please try again in an hour.')

  const course = findCourse(db, input.courseInterest)
  const preference = clean(input.universityPreference, 160)
  const university =
    db.universities.find(
      (item) => publicUniversity(item) && item.name.toLowerCase() === preference.toLowerCase(),
    ) ?? null
  const timestamp = nowIso()
  const enquiry: Enquiry = {
    id: crypto.randomUUID(),
    leadId: createReference('UDN-E'),
    fullName: clean(input.fullName, 80),
    mobile,
    email: clean(input.email, 120).toLowerCase(),
    qualification: clean(input.qualification, 120),
    courseInterest: clean(input.courseInterest, 120),
    courseId: course?.id ?? null,
    universityPreference: preference,
    universityId: university?.id ?? null,
    state: clean(input.state, 80),
    learningMode: clean(input.learningMode, 80),
    message: clean(input.message, 1000),
    consent: true,
    status,
    assignedCounsellorId: null,
    assignedCounsellorName: '',
    source: clean(input.source, 40) || 'website',
    emailNotifiedAt: null,
    createdAt: timestamp,
    updatedAt: timestamp,
  }
  db.enquiries.unshift(enquiry)
  db.notifications.unshift({
    id: crypto.randomUUID(),
    enquiryId: enquiry.id,
    title: `New enquiry ${enquiry.leadId}`,
    body: `${enquiry.fullName} enquired about ${enquiry.courseInterest}.`,
    isRead: false,
    createdAt: timestamp,
  })
  return enquiry
}

function filterEnquiries(rows: Enquiry[], query: ListQuery) {
  const search = query.search?.trim().toLowerCase() ?? ''
  return rows.filter((enquiry) => {
    const haystack = `${enquiry.fullName} ${enquiry.email} ${enquiry.mobile} ${enquiry.leadId} ${enquiry.courseInterest}`.toLowerCase()
    if (search && !haystack.includes(search)) return false
    if (query.status && enquiry.status !== query.status) return false
    if (query.course && enquiry.courseInterest !== query.course) return false
    if (query.assignedTo && enquiry.assignedCounsellorId !== query.assignedTo) return false
    if (query.from && enquiry.createdAt < query.from) return false
    if (query.to && enquiry.createdAt > `${query.to}T23:59:59.999Z`) return false
    return true
  })
}

function attachCounsellor(db: PreviewDB, enquiry: Enquiry): Enquiry {
  const counsellor = db.counsellors.find((item) => item.id === enquiry.assignedCounsellorId)
  return { ...enquiry, assignedCounsellorName: counsellor?.fullName ?? '' }
}

function assertStatus(status: string): EnquiryStatus {
  const match = ENQUIRY_STATUSES.find((item) => item.value === status)
  if (!match) throw new Error('Choose a valid status.')
  return match.value
}

export const previewApi = {
  async getPublicSettings() {
    const settings = load().settings
    return { ...settings, notificationEmail: '' }
  },
  async getAdminSettings() {
    assertWrite()
    return load().settings
  },
  async saveAdminSettings(settings: SiteSettings) {
    assertWrite()
    const db = load()
    db.settings = { ...DEFAULT_SETTINGS, ...settings }
    persist(db)
  },
  async getPublishedCourses() {
    return load()
      .courses.filter((course) => course.isPublished)
      .sort((a, b) => a.sortOrder - b.sortOrder)
  },
  async getPublishedCourseBySlug(slug: string) {
    return load().courses.find((course) => course.isPublished && course.slug === slug) ?? null
  },
  async listCourses() {
    assertWrite()
    return load().courses.sort((a, b) => a.sortOrder - b.sortOrder)
  },
  async saveCourse(input: CourseInput) {
    assertWrite()
    const db = load()
    const timestamp = nowIso()
    const duplicate = db.courses.find((course) => course.slug === input.slug && course.id !== input.id)
    if (duplicate) throw new Error('A course with this address already exists.')
    if (input.id) {
      const index = db.courses.findIndex((course) => course.id === input.id)
      if (index < 0) throw new Error('Course not found.')
      const current = db.courses[index]
      if (!current) throw new Error('Course not found.')
      db.courses[index] = { ...current, ...input, id: current.id, updatedAt: timestamp }
      persist(db)
      return db.courses[index]
    }
    const course: Course = { ...input, id: crypto.randomUUID(), createdAt: timestamp, updatedAt: timestamp }
    db.courses.push(course)
    persist(db)
    return course
  },
  async deleteCourse(id: string) {
    assertWrite()
    const db = load()
    db.courses = db.courses.filter((course) => course.id !== id)
    db.enquiries.forEach((enquiry) => {
      if (enquiry.courseId === id) enquiry.courseId = null
    })
    db.universities.forEach((university) => {
      university.programmes = university.programmes.filter((programme) => programme.courseId !== id)
    })
    persist(db)
  },
  async getPublicUniversities() {
    return load()
      .universities.filter(publicUniversity)
      .map((university) => ({
        ...university,
        programmes: university.programmes.filter((programme) => programme.isPublished),
      }))
      .sort((a, b) => a.sortOrder - b.sortOrder)
  },
  async getPublicUniversityBySlug(slug: string) {
    const university = load().universities.find((item) => item.slug === slug && publicUniversity(item))
    if (!university) return null
    return { ...university, programmes: university.programmes.filter((programme) => programme.isPublished) }
  },
  async listUniversities() {
    assertWrite()
    return load().universities.sort((a, b) => a.sortOrder - b.sortOrder)
  },
  async saveUniversity(input: UniversityInput) {
    assertWrite()
    if (input.isPublished && input.partnershipStatus !== 'verified') {
      throw new Error('Only a verified university can be published.')
    }
    if (input.partnershipStatus === 'verified' && input.verificationNotes.trim().length < 12) {
      throw new Error('Record how this university partnership was verified.')
    }
    if (!safeHttpUrl(input.websiteUrl)) throw new Error('Enter a valid official website URL.')
    if (input.logoUrl && !safeImageUrl(input.logoUrl)) throw new Error('Logo must be an image URL.')
    const db = load()
    const duplicate = db.universities.find((item) => item.slug === input.slug && item.id !== input.id)
    if (duplicate) throw new Error('A university with this address already exists.')
    const timestamp = nowIso()
    if (input.id) {
      const index = db.universities.findIndex((item) => item.id === input.id)
      if (index < 0) throw new Error('University not found.')
      const current = db.universities[index]
      if (!current) throw new Error('University not found.')
      const becameVerified = current.partnershipStatus !== 'verified' && input.partnershipStatus === 'verified'
      db.universities[index] = {
        ...current,
        ...input,
        id: current.id,
        verifiedAt: input.partnershipStatus === 'verified' ? current.verifiedAt ?? (becameVerified ? timestamp : current.verifiedAt) : null,
        updatedAt: timestamp,
      }
      persist(db)
      return db.universities[index]
    }
    const university: University = {
      ...input,
      id: crypto.randomUUID(),
      programmes: [],
      verifiedAt: input.partnershipStatus === 'verified' ? timestamp : null,
      createdAt: timestamp,
      updatedAt: timestamp,
    }
    db.universities.push(university)
    persist(db)
    return university
  },
  async deleteUniversity(id: string) {
    assertWrite()
    const db = load()
    db.universities = db.universities.filter((item) => item.id !== id)
    persist(db)
  },
  async saveProgramme(input: ProgrammeInput) {
    assertWrite()
    const db = load()
    const university = db.universities.find((item) => item.id === input.universityId)
    const course = db.courses.find((item) => item.id === input.courseId)
    if (!university || !course) throw new Error('Choose a valid course and university.')
    const timestamp = nowIso()
    const next: Programme = {
      id: input.id ?? crypto.randomUUID(),
      courseId: course.id,
      universityId: university.id,
      courseName: course.name,
      learningMode: clean(input.learningMode, 80),
      eligibilityNotes: clean(input.eligibilityNotes, 1000),
      isPublished: input.isPublished,
      createdAt: timestamp,
      updatedAt: timestamp,
    }
    const existing = university.programmes.findIndex((item) => item.id === input.id)
    if (input.id && existing >= 0) university.programmes[existing] = { ...university.programmes[existing], ...next, createdAt: university.programmes[existing]?.createdAt ?? timestamp }
    else university.programmes.push(next)
    university.updatedAt = timestamp
    persist(db)
    return next
  },
  async deleteProgramme(id: string) {
    assertWrite()
    const db = load()
    db.universities.forEach((university) => {
      university.programmes = university.programmes.filter((programme) => programme.id !== id)
    })
    persist(db)
  },
  async getProgrammeOffers(courseId: string) {
    return offersFor(load(), courseId)
  },
  async getPublishedFaqs(courseId?: string | null) {
    return load()
      .faqs.filter((faq) => faq.isPublished && (!courseId || faq.courseId === null || faq.courseId === courseId))
      .sort((a, b) => a.sortOrder - b.sortOrder)
  },
  async listFaqs() {
    assertWrite()
    return load().faqs.sort((a, b) => a.sortOrder - b.sortOrder)
  },
  async saveFaq(input: FaqInput) {
    assertWrite()
    const db = load()
    const timestamp = nowIso()
    if (input.id) {
      const index = db.faqs.findIndex((faq) => faq.id === input.id)
      if (index < 0) throw new Error('FAQ not found.')
      const current = db.faqs[index]
      if (!current) throw new Error('FAQ not found.')
      db.faqs[index] = { ...current, ...input, id: current.id, updatedAt: timestamp }
      persist(db)
      return db.faqs[index]
    }
    const faq: Faq = { ...input, id: crypto.randomUUID(), createdAt: timestamp, updatedAt: timestamp }
    db.faqs.push(faq)
    persist(db)
    return faq
  },
  async deleteFaq(id: string) {
    assertWrite()
    const db = load()
    db.faqs = db.faqs.filter((faq) => faq.id !== id)
    persist(db)
  },
  async getPublishedTestimonials() {
    return load()
      .testimonials.filter((item) => item.isPublished && item.isVerified && !item.isSample)
      .sort((a, b) => a.sortOrder - b.sortOrder)
  },
  async getSampleTestimonials() {
    return load().testimonials.filter((item) => item.isSample)
  },
  async listTestimonials() {
    assertWrite()
    return load().testimonials.sort((a, b) => a.sortOrder - b.sortOrder)
  },
  async saveTestimonial(input: TestimonialInput) {
    assertWrite()
    if (input.isPublished && (input.isSample || !input.isVerified)) {
      throw new Error('Only a verified, non-sample testimonial can be published.')
    }
    if (input.isVerified && input.consentNote.trim().length < 8) {
      throw new Error('Add a note confirming the student agreed to this review.')
    }
    const db = load()
    const timestamp = nowIso()
    if (input.id) {
      const index = db.testimonials.findIndex((item) => item.id === input.id)
      if (index < 0) throw new Error('Testimonial not found.')
      const current = db.testimonials[index]
      if (!current) throw new Error('Testimonial not found.')
      db.testimonials[index] = { ...current, ...input, id: current.id, updatedAt: timestamp }
      persist(db)
      return db.testimonials[index]
    }
    const testimonial: Testimonial = { ...input, id: crypto.randomUUID(), createdAt: timestamp, updatedAt: timestamp }
    db.testimonials.push(testimonial)
    persist(db)
    return testimonial
  },
  async deleteTestimonial(id: string) {
    assertWrite()
    const db = load()
    db.testimonials = db.testimonials.filter((item) => item.id !== id)
    persist(db)
  },
  async submitEnquiry(input: EnquiryInput) {
    assertWrite()
    const db = load()
    const enquiry = rememberEnquiry(db, input, 'new')
    persist(db)
    return { leadId: enquiry.leadId, enquiryId: enquiry.id }
  },
  async submitApplication(input: EnquiryInput) {
    assertWrite()
    const db = load()
    const enquiry = rememberEnquiry(db, input, 'application_started')
    const timestamp = nowIso()
    const application: Application = {
      id: crypto.randomUUID(),
      referenceCode: createReference('UDN-A'),
      enquiryId: enquiry.id,
      fullName: enquiry.fullName,
      mobile: enquiry.mobile,
      email: enquiry.email,
      qualification: enquiry.qualification,
      courseInterest: enquiry.courseInterest,
      courseId: enquiry.courseId,
      universityPreference: enquiry.universityPreference,
      universityId: enquiry.universityId,
      state: enquiry.state,
      learningMode: enquiry.learningMode,
      status: 'application_started',
      createdAt: timestamp,
      updatedAt: timestamp,
    }
    db.applications.unshift(application)
    persist(db)
    return {
      leadId: enquiry.leadId,
      enquiryId: enquiry.id,
      referenceCode: application.referenceCode,
      applicationId: application.id,
    }
  },
  async trackProgress(reference: string, mobile: string): Promise<TrackingResult> {
    const db = load()
    const normalized = normalizeMobile(mobile)
    const token = reference.trim().toUpperCase()
    const application = db.applications.find(
      (item) => item.referenceCode.toUpperCase() === token && item.mobile === normalized,
    )
    if (application) {
      return {
        found: true,
        kind: 'application',
        reference: application.referenceCode,
        fullName: application.fullName,
        courseInterest: application.courseInterest,
        universityPreference: application.universityPreference,
        learningMode: application.learningMode,
        status: application.status,
        createdAt: application.createdAt,
        updatedAt: application.updatedAt,
      }
    }
    const enquiry = db.enquiries.find((item) => item.leadId.toUpperCase() === token && item.mobile === normalized)
    if (!enquiry) return { found: false }
    return {
      found: true,
      kind: 'enquiry',
      reference: enquiry.leadId,
      fullName: enquiry.fullName,
      courseInterest: enquiry.courseInterest,
      universityPreference: enquiry.universityPreference,
      learningMode: enquiry.learningMode,
      status: enquiry.status,
      createdAt: enquiry.createdAt,
      updatedAt: enquiry.updatedAt,
    }
  },
  async notifyAdmin() {
    return
  },
  async listEnquiries(query: ListQuery) {
    assertWrite()
    const db = load()
    const rows = filterEnquiries(db.enquiries, query).map((enquiry) => attachCounsellor(db, enquiry))
    return paginate(rows, query)
  },
  async getEnquiry(id: string) {
    assertWrite()
    const db = load()
    const enquiry = db.enquiries.find((item) => item.id === id)
    return enquiry ? attachCounsellor(db, enquiry) : null
  },
  async updateEnquiry(id: string, patch: { status?: EnquiryStatus; assignedCounsellorId?: string | null }) {
    assertWrite()
    const db = load()
    const enquiry = db.enquiries.find((item) => item.id === id)
    if (!enquiry) throw new Error('Enquiry not found.')
    if (patch.status) enquiry.status = assertStatus(patch.status)
    if (patch.assignedCounsellorId !== undefined) enquiry.assignedCounsellorId = patch.assignedCounsellorId
    enquiry.updatedAt = nowIso()
    const application = db.applications.find((item) => item.enquiryId === enquiry.id)
    if (application && patch.status) {
      application.status = enquiry.status
      application.updatedAt = enquiry.updatedAt
    }
    persist(db)
    return attachCounsellor(db, enquiry)
  },
  async listNotes(enquiryId: string) {
    assertWrite()
    return load()
      .notes.filter((note) => note.enquiryId === enquiryId)
      .sort((a, b) => b.createdAt.localeCompare(a.createdAt))
  },
  async addNote(enquiryId: string, note: string, authorName: string, authorId: string | null) {
    assertWrite()
    const db = load()
    const entry: FollowUpNote = {
      id: crypto.randomUUID(),
      enquiryId,
      authorId,
      authorName: clean(authorName, 80) || 'Staff',
      note: clean(note, 2000),
      createdAt: nowIso(),
    }
    if (entry.note.length < 2) throw new Error('Write a note before saving.')
    db.notes.unshift(entry)
    persist(db)
    return entry
  },
  async listStudents(search = '') {
    assertWrite()
    const term = search.trim().toLowerCase()
    const grouped = new Map<string, StudentRecord>()
    for (const enquiry of load().enquiries) {
      const current = grouped.get(enquiry.mobile)
      if (!current) {
        grouped.set(enquiry.mobile, {
          id: enquiry.mobile,
          fullName: enquiry.fullName,
          mobile: enquiry.mobile,
          email: enquiry.email,
          qualification: enquiry.qualification,
          state: enquiry.state,
          enquiryCount: 1,
          latestStatus: enquiry.status,
          updatedAt: enquiry.updatedAt,
        })
      } else {
        current.enquiryCount += 1
        if (enquiry.updatedAt > current.updatedAt) {
          current.latestStatus = enquiry.status
          current.updatedAt = enquiry.updatedAt
          current.fullName = enquiry.fullName
          current.email = enquiry.email
          current.qualification = enquiry.qualification
          current.state = enquiry.state
        }
      }
    }
    return [...grouped.values()]
      .filter((student) => `${student.fullName} ${student.email} ${student.mobile}`.toLowerCase().includes(term))
      .sort((a, b) => b.updatedAt.localeCompare(a.updatedAt))
  },
  async listApplications(query: ListQuery) {
    assertWrite()
    const search = query.search?.trim().toLowerCase() ?? ''
    const rows = load().applications.filter((application) => {
      const haystack = `${application.fullName} ${application.email} ${application.referenceCode} ${application.courseInterest}`.toLowerCase()
      if (search && !haystack.includes(search)) return false
      if (query.status && application.status !== query.status) return false
      return true
    })
    return paginate(rows, query)
  },
  async getApplicationForEnquiry(enquiryId: string) {
    assertWrite()
    return load().applications.find((application) => application.enquiryId === enquiryId) ?? null
  },
  async updateApplication(id: string, status: EnquiryStatus) {
    assertWrite()
    const db = load()
    const application = db.applications.find((item) => item.id === id)
    if (!application) throw new Error('Application not found.')
    application.status = assertStatus(status)
    application.updatedAt = nowIso()
    const enquiry = db.enquiries.find((item) => item.id === application.enquiryId)
    if (enquiry) {
      enquiry.status = application.status
      enquiry.updatedAt = application.updatedAt
    }
    persist(db)
    return application
  },
  async listDocuments(applicationId: string) {
    assertWrite()
    return load().documents.filter((document) => document.applicationId === applicationId)
  },
  async addDocument(applicationId: string, file: File, documentType: string) {
    assertWrite()
    if (file.size > 1_500_000) throw new Error('In local preview, keep documents under 1.5 MB.')
    const allowed = ['application/pdf', 'image/png', 'image/jpeg', 'image/webp']
    if (!allowed.includes(file.type)) throw new Error('Upload a PDF, JPG, PNG or WebP file.')
    const dataUrl = await readFile(file)
    const db = load()
    const document: StoredDocument = {
      id: crypto.randomUUID(),
      applicationId,
      documentType: clean(documentType, 80) || 'Supporting document',
      storagePath: `preview/${applicationId}/${file.name}`,
      fileName: file.name,
      createdAt: nowIso(),
      dataUrl,
    }
    db.documents.unshift(document)
    persist(db)
    return document
  },
  async getDocumentUrl(document: ApplicationDocument) {
    assertWrite()
    const stored = load().documents.find((item) => item.id === document.id)
    if (!stored?.dataUrl) throw new Error('Document file is unavailable.')
    return stored.dataUrl
  },
  async listCounsellors() {
    assertWrite()
    return load().counsellors.sort((a, b) => a.fullName.localeCompare(b.fullName))
  },
  async saveCounsellor(input: CounsellorInput) {
    assertWrite()
    const db = load()
    const timestamp = nowIso()
    if (input.id) {
      const index = db.counsellors.findIndex((item) => item.id === input.id)
      if (index < 0) throw new Error('Counsellor not found.')
      const current = db.counsellors[index]
      if (!current) throw new Error('Counsellor not found.')
      db.counsellors[index] = { ...current, ...input, id: current.id, updatedAt: timestamp }
      persist(db)
      return db.counsellors[index]
    }
    const counsellor: Counsellor = { ...input, id: crypto.randomUUID(), createdAt: timestamp, updatedAt: timestamp }
    db.counsellors.push(counsellor)
    persist(db)
    return counsellor
  },
  async deleteCounsellor(id: string) {
    assertWrite()
    const db = load()
    db.counsellors = db.counsellors.filter((item) => item.id !== id)
    db.enquiries.forEach((enquiry) => {
      if (enquiry.assignedCounsellorId === id) enquiry.assignedCounsellorId = null
    })
    persist(db)
  },
  async dashboardStats(): Promise<DashboardStats> {
    assertWrite()
    const db = load()
    const inProgress = new Set(['application_started', 'documents_pending', 'submitted_to_university'])
    const byCourse = countBy(db.enquiries.map((enquiry) => enquiry.courseInterest || 'Not specified'))
    const byUniversity = countBy(db.enquiries.map((enquiry) => enquiry.universityPreference || 'Not specified'))
    return {
      totalEnquiries: db.enquiries.length,
      newEnquiries: db.enquiries.filter((enquiry) => enquiry.status === 'new').length,
      contacted: db.enquiries.filter((enquiry) => enquiry.status === 'contacted').length,
      inProgress: db.enquiries.filter((enquiry) => inProgress.has(enquiry.status)).length,
      confirmed: db.enquiries.filter((enquiry) => enquiry.status === 'admission_confirmed').length,
      byCourse,
      byUniversity,
      recent: db.enquiries.slice(0, 6).map((enquiry) => attachCounsellor(db, enquiry)),
    }
  },
  async listNotifications() {
    assertWrite()
    return load().notifications.sort((a, b) => b.createdAt.localeCompare(a.createdAt))
  },
  async markNotificationsRead(ids?: string[]) {
    assertWrite()
    const db = load()
    db.notifications.forEach((notification) => {
      if (!ids || ids.includes(notification.id)) notification.isRead = true
    })
    persist(db)
  },
  async reportEnquiries(query: ListQuery) {
    assertWrite()
    const db = load()
    return filterEnquiries(db.enquiries, { ...query, page: 1, pageSize: 5000 }).slice(0, 5000)
  },
  async listProfiles() {
    assertWrite()
    return [] as Profile[]
  },
  async updateProfileRole(_id: string, _role: StaffRole) {
    assertWrite()
    throw new Error('Staff roles are stored in Supabase Authentication. Connect Supabase to change them.')
  },
  async uploadLogo(file: File) {
    assertWrite()
    if (!file.type.startsWith('image/')) throw new Error('Upload an image file for the logo.')
    if (file.size > 1_500_000) throw new Error('In local preview, keep logos under 1.5 MB.')
    return readFile(file)
  },
  resetPreview() {
    localStorage.removeItem(STORAGE_KEY)
  },
}

function countBy(values: string[]) {
  const map = new Map<string, number>()
  values.forEach((value) => map.set(value, (map.get(value) ?? 0) + 1))
  return [...map.entries()]
    .map(([label, count]) => ({ label, count }))
    .sort((a, b) => b.count - a.count)
    .slice(0, 6)
}

function readFile(file: File) {
  return new Promise<string>((resolve, reject) => {
    const reader = new FileReader()
    reader.onload = () => resolve(String(reader.result))
    reader.onerror = () => reject(new Error('Could not read the file.'))
    reader.readAsDataURL(file)
  })
}
