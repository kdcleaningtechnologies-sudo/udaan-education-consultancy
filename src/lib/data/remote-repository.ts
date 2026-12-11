import { DEFAULT_SETTINGS } from '@/lib/constants'
import { requireSupabase } from '@/lib/supabase'
import { sanitizeText } from '@/lib/utils'
import type {
  AdminNotification,
  Profile,
  StaffRole,
  Application,
  ApplicationDocument,
  Counsellor,
  CounsellorInput,
  Course,
  CourseCategory,
  CourseInput,
  DashboardStats,
  Enquiry,
  EnquiryInput,
  EnquiryStatus,
  Faq,
  FaqInput,
  FollowUpNote,
  ListQuery,
  PageResult,
  PartnershipStatus,
  Programme,
  ProgrammeInput,
  ProgrammeOffer,
  SiteSettings,
  StudentRecord,
  Testimonial,
  TestimonialInput,
  TrackingResult,
  University,
  UniversityInput,
} from '@/types'

type Row = Record<string, unknown>

function text(row: Row, key: string) {
  const value = row[key]
  return typeof value === 'string' ? value : value == null ? '' : String(value)
}

function bool(row: Row, key: string) {
  return row[key] === true
}

function num(row: Row, key: string) {
  const value = row[key]
  return typeof value === 'number' ? value : Number(value ?? 0)
}

function nullable(row: Row, key: string) {
  const value = row[key]
  return typeof value === 'string' && value.length > 0 ? value : null
}

function fail(error: { message: string } | null) {
  if (error) throw new Error(error.message)
}

function mapCourse(row: Row): Course {
  return {
    id: text(row, 'id'),
    slug: text(row, 'slug'),
    name: text(row, 'name'),
    fullName: text(row, 'full_name'),
    category: text(row, 'category') as CourseCategory,
    shortDescription: text(row, 'short_description'),
    overview: text(row, 'overview'),
    duration: text(row, 'duration'),
    eligibility: text(row, 'eligibility'),
    learningMode: text(row, 'learning_mode'),
    admissionProcess: text(row, 'admission_process'),
    documentsRequired: text(row, 'documents_required'),
    disclaimer: text(row, 'disclaimer'),
    seoTitle: text(row, 'seo_title'),
    seoDescription: text(row, 'seo_description'),
    isPublished: bool(row, 'is_published'),
    sortOrder: num(row, 'sort_order'),
    createdAt: text(row, 'created_at'),
    updatedAt: text(row, 'updated_at'),
  }
}

function mapProgramme(row: Row): Programme {
  const course = row.courses as Row | null
  return {
    id: text(row, 'id'),
    courseId: text(row, 'course_id'),
    universityId: text(row, 'university_id'),
    courseName: course ? text(course, 'name') : text(row, 'course_name'),
    learningMode: text(row, 'learning_mode'),
    eligibilityNotes: text(row, 'eligibility_notes'),
    isPublished: bool(row, 'is_published'),
    createdAt: text(row, 'created_at'),
    updatedAt: text(row, 'updated_at'),
  }
}

function mapUniversity(row: Row): University {
  const programmes = Array.isArray(row.programmes) ? row.programmes.map((item) => mapProgramme(item as Row)) : []
  return {
    id: text(row, 'id'),
    slug: text(row, 'slug'),
    name: text(row, 'name'),
    logoUrl: text(row, 'logo_url'),
    websiteUrl: text(row, 'website_url'),
    learningModes: Array.isArray(row.learning_modes) ? row.learning_modes.map(String) : [],
    overview: text(row, 'overview'),
    partnershipStatus: text(row, 'partnership_status') as PartnershipStatus,
    verificationNotes: text(row, 'verification_notes'),
    verifiedAt: nullable(row, 'verified_at'),
    disclaimer: text(row, 'disclaimer'),
    seoTitle: text(row, 'seo_title'),
    seoDescription: text(row, 'seo_description'),
    isPublished: bool(row, 'is_published'),
    sortOrder: num(row, 'sort_order'),
    createdAt: text(row, 'created_at'),
    updatedAt: text(row, 'updated_at'),
    programmes,
  }
}

function mapFaq(row: Row): Faq {
  return {
    id: text(row, 'id'),
    question: text(row, 'question'),
    answer: text(row, 'answer'),
    category: text(row, 'category'),
    courseId: nullable(row, 'course_id'),
    isPublished: bool(row, 'is_published'),
    sortOrder: num(row, 'sort_order'),
    createdAt: text(row, 'created_at'),
    updatedAt: text(row, 'updated_at'),
  }
}

function mapTestimonial(row: Row): Testimonial {
  return {
    id: text(row, 'id'),
    studentName: text(row, 'student_name'),
    programmeLabel: text(row, 'programme_label'),
    quote: text(row, 'quote'),
    isSample: bool(row, 'is_sample'),
    isVerified: bool(row, 'is_verified'),
    consentNote: text(row, 'consent_note'),
    isPublished: bool(row, 'is_published'),
    sortOrder: num(row, 'sort_order'),
    createdAt: text(row, 'created_at'),
    updatedAt: text(row, 'updated_at'),
  }
}

function mapEnquiry(row: Row): Enquiry {
  const counsellor = row.counsellors as Row | Row[] | null
  const counsellorRow = Array.isArray(counsellor) ? counsellor[0] : counsellor
  return {
    id: text(row, 'id'),
    leadId: text(row, 'lead_id'),
    fullName: text(row, 'full_name'),
    mobile: text(row, 'mobile'),
    email: text(row, 'email'),
    qualification: text(row, 'qualification'),
    courseInterest: text(row, 'course_interest'),
    courseId: nullable(row, 'course_id'),
    universityPreference: text(row, 'university_preference'),
    universityId: nullable(row, 'university_id'),
    state: text(row, 'state'),
    learningMode: text(row, 'learning_mode'),
    message: text(row, 'message'),
    consent: bool(row, 'consent'),
    status: text(row, 'status') as EnquiryStatus,
    assignedCounsellorId: nullable(row, 'assigned_counsellor_id'),
    assignedCounsellorName: counsellorRow ? text(counsellorRow, 'full_name') : '',
    source: text(row, 'source'),
    emailNotifiedAt: nullable(row, 'email_notified_at'),
    createdAt: text(row, 'created_at'),
    updatedAt: text(row, 'updated_at'),
  }
}

function mapApplication(row: Row): Application {
  return {
    id: text(row, 'id'),
    referenceCode: text(row, 'reference_code'),
    enquiryId: nullable(row, 'enquiry_id'),
    fullName: text(row, 'full_name'),
    mobile: text(row, 'mobile'),
    email: text(row, 'email'),
    qualification: text(row, 'qualification'),
    courseInterest: text(row, 'course_interest'),
    courseId: nullable(row, 'course_id'),
    universityPreference: text(row, 'university_preference'),
    universityId: nullable(row, 'university_id'),
    state: text(row, 'state'),
    learningMode: text(row, 'learning_mode'),
    status: text(row, 'status') as EnquiryStatus,
    createdAt: text(row, 'created_at'),
    updatedAt: text(row, 'updated_at'),
  }
}

function mapSettings(publicValue: unknown, privateValue?: unknown): SiteSettings {
  const pub = typeof publicValue === 'object' && publicValue ? (publicValue as Partial<SiteSettings>) : {}
  const priv = typeof privateValue === 'object' && privateValue ? (privateValue as Partial<SiteSettings>) : {}
  return { ...DEFAULT_SETTINGS, ...pub, notificationEmail: priv.notificationEmail ?? '' }
}

function coursePayload(input: CourseInput) {
  return {
    slug: input.slug,
    name: sanitizeText(input.name),
    full_name: sanitizeText(input.fullName),
    category: input.category,
    short_description: sanitizeText(input.shortDescription),
    overview: sanitizeText(input.overview),
    duration: sanitizeText(input.duration),
    eligibility: sanitizeText(input.eligibility),
    learning_mode: sanitizeText(input.learningMode),
    admission_process: sanitizeText(input.admissionProcess),
    documents_required: sanitizeText(input.documentsRequired),
    disclaimer: sanitizeText(input.disclaimer),
    seo_title: sanitizeText(input.seoTitle),
    seo_description: sanitizeText(input.seoDescription),
    is_published: input.isPublished,
    sort_order: input.sortOrder,
    updated_at: new Date().toISOString(),
  }
}

function enquirySearch(search: string | undefined) {
  const term = search?.trim().replace(/[%_,]/g, '') ?? ''
  if (!term) return ''
  return `full_name.ilike.%${term}%,email.ilike.%${term}%,mobile.ilike.%${term}%,lead_id.ilike.%${term}%,course_interest.ilike.%${term}%`
}

export const remoteApi = {
  async getPublicSettings() {
    const { data, error } = await requireSupabase().from('website_settings').select('value').eq('key', 'public').maybeSingle()
    fail(error)
    return { ...mapSettings(data?.value), notificationEmail: '' }
  },
  async getAdminSettings() {
    const { data, error } = await requireSupabase().from('website_settings').select('key, value')
    fail(error)
    const rows = data ?? []
    const pub = rows.find((row) => row.key === 'public')?.value
    const priv = rows.find((row) => row.key === 'notifications')?.value
    return mapSettings(pub, priv)
  },
  async saveAdminSettings(settings: SiteSettings) {
    const { notificationEmail, ...publicSettings } = settings
    const timestamp = new Date().toISOString()
    const { error } = await requireSupabase().from('website_settings').upsert([
      { key: 'public', value: publicSettings, is_public: true, updated_at: timestamp },
      { key: 'notifications', value: { notificationEmail }, is_public: false, updated_at: timestamp },
    ])
    fail(error)
  },
  async getPublishedCourses() {
    const { data, error } = await requireSupabase()
      .from('courses')
      .select('*')
      .eq('is_published', true)
      .order('sort_order')
    fail(error)
    return (data ?? []).map((row) => mapCourse(row as Row))
  },
  async getPublishedCourseBySlug(slug: string) {
    const { data, error } = await requireSupabase()
      .from('courses')
      .select('*')
      .eq('slug', slug)
      .eq('is_published', true)
      .maybeSingle()
    fail(error)
    return data ? mapCourse(data as Row) : null
  },
  async listCourses() {
    const { data, error } = await requireSupabase().from('courses').select('*').order('sort_order')
    fail(error)
    return (data ?? []).map((row) => mapCourse(row as Row))
  },
  async saveCourse(input: CourseInput) {
    const payload = coursePayload(input)
    if (input.id) {
      const { data, error } = await requireSupabase().from('courses').update(payload).eq('id', input.id).select('*').single()
      fail(error)
      return mapCourse(data as Row)
    }
    const { data, error } = await requireSupabase().from('courses').insert(payload).select('*').single()
    fail(error)
    return mapCourse(data as Row)
  },
  async deleteCourse(id: string) {
    const { error } = await requireSupabase().from('courses').delete().eq('id', id)
    fail(error)
  },
  async getPublicUniversities() {
    const { data, error } = await requireSupabase()
      .from('universities')
      .select('*, programmes(*, courses(name))')
      .eq('is_published', true)
      .eq('partnership_status', 'verified')
      .order('sort_order')
    fail(error)
    return (data ?? []).map((row) => {
      const university = mapUniversity(row as Row)
      return { ...university, programmes: university.programmes.filter((programme) => programme.isPublished) }
    })
  },
  async getPublicUniversityBySlug(slug: string) {
    const { data, error } = await requireSupabase()
      .from('universities')
      .select('*, programmes(*, courses(name))')
      .eq('slug', slug)
      .eq('is_published', true)
      .eq('partnership_status', 'verified')
      .maybeSingle()
    fail(error)
    if (!data) return null
    const university = mapUniversity(data as Row)
    return { ...university, programmes: university.programmes.filter((programme) => programme.isPublished) }
  },
  async listUniversities() {
    const { data, error } = await requireSupabase()
      .from('universities')
      .select('*, programmes(*, courses(name))')
      .order('sort_order')
    fail(error)
    return (data ?? []).map((row) => mapUniversity(row as Row))
  },
  async saveUniversity(input: UniversityInput) {
    const timestamp = new Date().toISOString()
    const payload = {
      slug: input.slug,
      name: sanitizeText(input.name),
      logo_url: input.logoUrl,
      website_url: input.websiteUrl,
      learning_modes: input.learningModes,
      overview: sanitizeText(input.overview),
      partnership_status: input.partnershipStatus,
      verification_notes: sanitizeText(input.verificationNotes),
      verified_at: input.partnershipStatus === 'verified' ? timestamp : null,
      disclaimer: sanitizeText(input.disclaimer),
      seo_title: sanitizeText(input.seoTitle),
      seo_description: sanitizeText(input.seoDescription),
      is_published: input.isPublished,
      sort_order: input.sortOrder,
      updated_at: timestamp,
    }
    if (input.id) {
      const { data, error } = await requireSupabase().from('universities').update(payload).eq('id', input.id).select('*').single()
      fail(error)
      return mapUniversity(data as Row)
    }
    const { data, error } = await requireSupabase().from('universities').insert(payload).select('*').single()
    fail(error)
    return mapUniversity(data as Row)
  },
  async deleteUniversity(id: string) {
    const { error } = await requireSupabase().from('universities').delete().eq('id', id)
    fail(error)
  },
  async saveProgramme(input: ProgrammeInput) {
    const payload = {
      course_id: input.courseId,
      university_id: input.universityId,
      learning_mode: sanitizeText(input.learningMode),
      eligibility_notes: sanitizeText(input.eligibilityNotes),
      is_published: input.isPublished,
      updated_at: new Date().toISOString(),
    }
    if (input.id) {
      const { data, error } = await requireSupabase()
        .from('programmes')
        .update(payload)
        .eq('id', input.id)
        .select('*, courses(name)')
        .single()
      fail(error)
      return mapProgramme(data as Row)
    }
    const { data, error } = await requireSupabase().from('programmes').insert(payload).select('*, courses(name)').single()
    fail(error)
    return mapProgramme(data as Row)
  },
  async deleteProgramme(id: string) {
    const { error } = await requireSupabase().from('programmes').delete().eq('id', id)
    fail(error)
  },
  async getProgrammeOffers(courseId: string) {
    const { data, error } = await requireSupabase()
      .from('programmes')
      .select('*, courses(name), universities!inner(name, slug, website_url, is_published, partnership_status)')
      .eq('course_id', courseId)
      .eq('is_published', true)
      .eq('universities.is_published', true)
      .eq('universities.partnership_status', 'verified')
    fail(error)
    return (data ?? []).map((row) => {
      const record = row as Row
      const university = record.universities as Row
      const programme = mapProgramme(record)
      const offer: ProgrammeOffer = {
        ...programme,
        universityName: text(university, 'name'),
        universitySlug: text(university, 'slug'),
        universityWebsite: text(university, 'website_url'),
      }
      return offer
    })
  },
  async getPublishedFaqs(courseId?: string | null) {
    const { data, error } = await requireSupabase().from('faqs').select('*').eq('is_published', true).order('sort_order')
    fail(error)
    return (data ?? [])
      .map((row) => mapFaq(row as Row))
      .filter((faq) => !courseId || faq.courseId === null || faq.courseId === courseId)
  },
  async listFaqs() {
    const { data, error } = await requireSupabase().from('faqs').select('*').order('sort_order')
    fail(error)
    return (data ?? []).map((row) => mapFaq(row as Row))
  },
  async saveFaq(input: FaqInput) {
    const payload = {
      question: sanitizeText(input.question),
      answer: sanitizeText(input.answer),
      category: input.category,
      course_id: input.courseId,
      is_published: input.isPublished,
      sort_order: input.sortOrder,
      updated_at: new Date().toISOString(),
    }
    if (input.id) {
      const { data, error } = await requireSupabase().from('faqs').update(payload).eq('id', input.id).select('*').single()
      fail(error)
      return mapFaq(data as Row)
    }
    const { data, error } = await requireSupabase().from('faqs').insert(payload).select('*').single()
    fail(error)
    return mapFaq(data as Row)
  },
  async deleteFaq(id: string) {
    const { error } = await requireSupabase().from('faqs').delete().eq('id', id)
    fail(error)
  },
  async getPublishedTestimonials() {
    const { data, error } = await requireSupabase()
      .from('testimonials')
      .select('*')
      .eq('is_published', true)
      .eq('is_verified', true)
      .eq('is_sample', false)
      .order('sort_order')
    fail(error)
    return (data ?? []).map((row) => mapTestimonial(row as Row))
  },
  async getSampleTestimonials() {
    const { data, error } = await requireSupabase().from('testimonials').select('*').eq('is_sample', true).order('sort_order')
    fail(error)
    return (data ?? []).map((row) => mapTestimonial(row as Row))
  },
  async listTestimonials() {
    const { data, error } = await requireSupabase().from('testimonials').select('*').order('sort_order')
    fail(error)
    return (data ?? []).map((row) => mapTestimonial(row as Row))
  },
  async saveTestimonial(input: TestimonialInput) {
    const payload = {
      student_name: sanitizeText(input.studentName),
      programme_label: sanitizeText(input.programmeLabel),
      quote: sanitizeText(input.quote),
      is_sample: input.isSample,
      is_verified: input.isVerified,
      consent_note: sanitizeText(input.consentNote),
      is_published: input.isPublished,
      sort_order: input.sortOrder,
      updated_at: new Date().toISOString(),
    }
    if (input.id) {
      const { data, error } = await requireSupabase().from('testimonials').update(payload).eq('id', input.id).select('*').single()
      fail(error)
      return mapTestimonial(data as Row)
    }
    const { data, error } = await requireSupabase().from('testimonials').insert(payload).select('*').single()
    fail(error)
    return mapTestimonial(data as Row)
  },
  async deleteTestimonial(id: string) {
    const { error } = await requireSupabase().from('testimonials').delete().eq('id', id)
    fail(error)
  },
  async submitEnquiry(input: EnquiryInput) {
    if (Date.now() - input.startedAt < 1500) throw new Error('Please take a moment to review the form before submitting.')
    const { data, error } = await requireSupabase().rpc('submit_enquiry', {
      p_full_name: input.fullName,
      p_mobile: input.mobile,
      p_email: input.email,
      p_qualification: input.qualification,
      p_course_interest: input.courseInterest,
      p_university_preference: input.universityPreference ?? '',
      p_state: input.state,
      p_learning_mode: input.learningMode,
      p_message: input.message ?? '',
      p_consent: input.consent,
      p_honeypot: input.honeypot ?? '',
      p_source: input.source,
      p_started_at: new Date(input.startedAt).toISOString(),
    })
    fail(error)
    const result = data as { lead_id: string; enquiry_id: string }
    return { leadId: result.lead_id, enquiryId: result.enquiry_id }
  },
  async submitApplication(input: EnquiryInput) {
    if (Date.now() - input.startedAt < 1500) throw new Error('Please take a moment to review the form before submitting.')
    const { data, error } = await requireSupabase().rpc('submit_application', {
      p_full_name: input.fullName,
      p_mobile: input.mobile,
      p_email: input.email,
      p_qualification: input.qualification,
      p_course_interest: input.courseInterest,
      p_university_preference: input.universityPreference ?? '',
      p_state: input.state,
      p_learning_mode: input.learningMode,
      p_message: input.message ?? '',
      p_consent: input.consent,
      p_honeypot: input.honeypot ?? '',
      p_source: input.source,
      p_started_at: new Date(input.startedAt).toISOString(),
    })
    fail(error)
    const result = data as { lead_id: string; enquiry_id: string; reference_code: string; application_id: string }
    return {
      leadId: result.lead_id,
      enquiryId: result.enquiry_id,
      referenceCode: result.reference_code,
      applicationId: result.application_id,
    }
  },
  async trackProgress(reference: string, mobile: string): Promise<TrackingResult> {
    const { data, error } = await requireSupabase().rpc('track_progress', {
      p_reference: reference,
      p_mobile: mobile,
    })
    fail(error)
    const result = data as TrackingResult & { found: boolean }
    if (!result?.found) return { found: false }
    return {
      found: true,
      kind: result.kind,
      reference: result.reference,
      fullName: result.fullName,
      courseInterest: result.courseInterest,
      universityPreference: result.universityPreference,
      learningMode: result.learningMode,
      status: result.status,
      createdAt: result.createdAt,
      updatedAt: result.updatedAt,
    }
  },
  async notifyAdmin(leadId: string) {
    const { error } = await requireSupabase().functions.invoke('notify-enquiry', { body: { leadId } })
    if (error) return
  },
  async listEnquiries(query: ListQuery): Promise<PageResult<Enquiry>> {
    const page = query.page ?? 1
    const pageSize = query.pageSize ?? 10
    const from = (page - 1) * pageSize
    let request = requireSupabase().from('enquiries').select('*, counsellors(full_name)', { count: 'exact' })
    if (query.status) request = request.eq('status', query.status)
    if (query.course) request = request.eq('course_interest', query.course)
    if (query.assignedTo) request = request.eq('assigned_counsellor_id', query.assignedTo)
    if (query.from) request = request.gte('created_at', query.from)
    if (query.to) request = request.lte('created_at', `${query.to}T23:59:59.999Z`)
    const search = enquirySearch(query.search)
    if (search) request = request.or(search)
    const { data, error, count } = await request.order('created_at', { ascending: false }).range(from, from + pageSize - 1)
    fail(error)
    return { rows: (data ?? []).map((row) => mapEnquiry(row as Row)), total: count ?? 0 }
  },
  async getEnquiry(id: string) {
    const { data, error } = await requireSupabase()
      .from('enquiries')
      .select('*, counsellors(full_name)')
      .eq('id', id)
      .maybeSingle()
    fail(error)
    return data ? mapEnquiry(data as Row) : null
  },
  async updateEnquiry(id: string, patch: { status?: EnquiryStatus; assignedCounsellorId?: string | null }) {
    const payload: Row = { updated_at: new Date().toISOString() }
    if (patch.status) payload.status = patch.status
    if (patch.assignedCounsellorId !== undefined) payload.assigned_counsellor_id = patch.assignedCounsellorId
    const { data, error } = await requireSupabase()
      .from('enquiries')
      .update(payload)
      .eq('id', id)
      .select('*, counsellors(full_name)')
      .single()
    fail(error)
    if (patch.status) {
      await requireSupabase()
        .from('applications')
        .update({ status: patch.status, updated_at: payload.updated_at })
        .eq('enquiry_id', id)
    }
    return mapEnquiry(data as Row)
  },
  async listNotes(enquiryId: string) {
    const { data, error } = await requireSupabase()
      .from('follow_up_notes')
      .select('*')
      .eq('enquiry_id', enquiryId)
      .order('created_at', { ascending: false })
    fail(error)
    return (data ?? []).map((row) => {
      const record = row as Row
      const note: FollowUpNote = {
        id: text(record, 'id'),
        enquiryId: text(record, 'enquiry_id'),
        authorId: nullable(record, 'author_id'),
        authorName: text(record, 'author_name'),
        note: text(record, 'note'),
        createdAt: text(record, 'created_at'),
      }
      return note
    })
  },
  async addNote(enquiryId: string, note: string, authorName: string, authorId: string | null) {
    const { data, error } = await requireSupabase()
      .from('follow_up_notes')
      .insert({
        enquiry_id: enquiryId,
        author_id: authorId,
        author_name: sanitizeText(authorName) || 'Staff',
        note: sanitizeText(note),
      })
      .select('*')
      .single()
    fail(error)
    const record = data as Row
    return {
      id: text(record, 'id'),
      enquiryId: text(record, 'enquiry_id'),
      authorId: nullable(record, 'author_id'),
      authorName: text(record, 'author_name'),
      note: text(record, 'note'),
      createdAt: text(record, 'created_at'),
    }
  },
  async listStudents(search = '') {
    const [studentsResult, enquiriesResult] = await Promise.all([
      requireSupabase().from('students').select('*').order('updated_at', { ascending: false }),
      requireSupabase().from('enquiries').select('mobile, status, updated_at, full_name, email, qualification, state'),
    ])
    fail(studentsResult.error)
    fail(enquiriesResult.error)
    const enquiries = (enquiriesResult.data ?? []) as Row[]
    const term = search.trim().toLowerCase()
    return ((studentsResult.data ?? []) as Row[])
      .map((row) => {
        const mobile = text(row, 'mobile')
        const related = enquiries.filter((enquiry) => text(enquiry, 'mobile') === mobile)
        const latest = related.sort((a, b) => text(b, 'updated_at').localeCompare(text(a, 'updated_at')))[0]
        const student: StudentRecord = {
          id: text(row, 'id'),
          fullName: text(row, 'full_name'),
          mobile,
          email: text(row, 'email'),
          qualification: text(row, 'qualification'),
          state: text(row, 'state'),
          enquiryCount: related.length,
          latestStatus: (latest ? text(latest, 'status') : 'new') as EnquiryStatus,
          updatedAt: text(row, 'updated_at'),
        }
        return student
      })
      .filter((student) => `${student.fullName} ${student.email} ${student.mobile}`.toLowerCase().includes(term))
  },
  async listApplications(query: ListQuery): Promise<PageResult<Application>> {
    const page = query.page ?? 1
    const pageSize = query.pageSize ?? 10
    const from = (page - 1) * pageSize
    let request = requireSupabase().from('applications').select('*', { count: 'exact' })
    if (query.status) request = request.eq('status', query.status)
    if (query.search?.trim()) {
      const term = query.search.trim().replace(/[%_,]/g, '')
      request = request.or(
        `full_name.ilike.%${term}%,email.ilike.%${term}%,reference_code.ilike.%${term}%,course_interest.ilike.%${term}%`,
      )
    }
    const { data, error, count } = await request.order('created_at', { ascending: false }).range(from, from + pageSize - 1)
    fail(error)
    return { rows: (data ?? []).map((row) => mapApplication(row as Row)), total: count ?? 0 }
  },
  async getApplicationForEnquiry(enquiryId: string) {
    const { data, error } = await requireSupabase().from('applications').select('*').eq('enquiry_id', enquiryId).maybeSingle()
    fail(error)
    return data ? mapApplication(data as Row) : null
  },
  async updateApplication(id: string, status: EnquiryStatus) {
    const timestamp = new Date().toISOString()
    const { data, error } = await requireSupabase()
      .from('applications')
      .update({ status, updated_at: timestamp })
      .eq('id', id)
      .select('*')
      .single()
    fail(error)
    const application = mapApplication(data as Row)
    if (application.enquiryId) {
      await requireSupabase().from('enquiries').update({ status, updated_at: timestamp }).eq('id', application.enquiryId)
    }
    return application
  },
  async listDocuments(applicationId: string) {
    const { data, error } = await requireSupabase()
      .from('application_documents')
      .select('*')
      .eq('application_id', applicationId)
      .order('created_at', { ascending: false })
    fail(error)
    return (data ?? []).map((row) => {
      const record = row as Row
      const document: ApplicationDocument = {
        id: text(record, 'id'),
        applicationId: text(record, 'application_id'),
        documentType: text(record, 'document_type'),
        storagePath: text(record, 'storage_path'),
        fileName: text(record, 'file_name'),
        createdAt: text(record, 'created_at'),
      }
      return document
    })
  },
  async addDocument(applicationId: string, file: File, documentType: string) {
    if (file.size > 10_000_000) throw new Error('Documents must be 10 MB or smaller.')
    const allowed = ['application/pdf', 'image/png', 'image/jpeg', 'image/webp']
    if (!allowed.includes(file.type)) throw new Error('Upload a PDF, JPG, PNG or WebP file.')
    const safeName = file.name.replace(/[^a-zA-Z0-9.]+/g, '-').slice(0, 80)
    const path = `${applicationId}/${crypto.randomUUID()}-${safeName}`
    const uploaded = await requireSupabase().storage.from('application-documents').upload(path, file, { contentType: file.type })
    fail(uploaded.error)
    const { data, error } = await requireSupabase()
      .from('application_documents')
      .insert({
        application_id: applicationId,
        document_type: sanitizeText(documentType) || 'Supporting document',
        storage_path: path,
        file_name: file.name,
      })
      .select('*')
      .single()
    fail(error)
    const record = data as Row
    return {
      id: text(record, 'id'),
      applicationId: text(record, 'application_id'),
      documentType: text(record, 'document_type'),
      storagePath: text(record, 'storage_path'),
      fileName: text(record, 'file_name'),
      createdAt: text(record, 'created_at'),
    }
  },
  async getDocumentUrl(document: ApplicationDocument) {
    const { data, error } = await requireSupabase()
      .storage.from('application-documents')
      .createSignedUrl(document.storagePath, 60)
    fail(error)
    if (!data?.signedUrl) throw new Error('Could not open this document.')
    return data.signedUrl
  },
  async listCounsellors() {
    const { data, error } = await requireSupabase().from('counsellors').select('*').order('full_name')
    fail(error)
    return (data ?? []).map((row) => mapCounsellor(row as Row))
  },
  async saveCounsellor(input: CounsellorInput) {
    const payload = {
      profile_id: input.profileId,
      full_name: sanitizeText(input.fullName),
      email: sanitizeText(input.email),
      phone: sanitizeText(input.phone),
      is_active: input.isActive,
      updated_at: new Date().toISOString(),
    }
    if (input.id) {
      const { data, error } = await requireSupabase().from('counsellors').update(payload).eq('id', input.id).select('*').single()
      fail(error)
      return mapCounsellor(data as Row)
    }
    const { data, error } = await requireSupabase().from('counsellors').insert(payload).select('*').single()
    fail(error)
    return mapCounsellor(data as Row)
  },
  async deleteCounsellor(id: string) {
    const { error } = await requireSupabase().from('counsellors').delete().eq('id', id)
    fail(error)
  },
  async dashboardStats(): Promise<DashboardStats> {
    const { data, error } = await requireSupabase()
      .from('enquiries')
      .select('id, lead_id, full_name, mobile, email, qualification, course_interest, course_id, university_preference, university_id, state, learning_mode, message, consent, status, assigned_counsellor_id, source, email_notified_at, created_at, updated_at')
      .order('created_at', { ascending: false })
      .limit(1000)
    fail(error)
    const enquiries = (data ?? []).map((row) => mapEnquiry(row as Row))
    const inProgress = new Set(['application_started', 'documents_pending', 'submitted_to_university'])
    return {
      totalEnquiries: enquiries.length,
      newEnquiries: enquiries.filter((enquiry) => enquiry.status === 'new').length,
      contacted: enquiries.filter((enquiry) => enquiry.status === 'contacted').length,
      inProgress: enquiries.filter((enquiry) => inProgress.has(enquiry.status)).length,
      confirmed: enquiries.filter((enquiry) => enquiry.status === 'admission_confirmed').length,
      byCourse: countBy(enquiries.map((enquiry) => enquiry.courseInterest || 'Not specified')),
      byUniversity: countBy(enquiries.map((enquiry) => enquiry.universityPreference || 'Not specified')),
      recent: enquiries.slice(0, 6),
    }
  },
  async listNotifications() {
    const { data, error } = await requireSupabase()
      .from('admin_notifications')
      .select('*')
      .order('created_at', { ascending: false })
      .limit(30)
    fail(error)
    return (data ?? []).map((row) => {
      const record = row as Row
      const notification: AdminNotification = {
        id: text(record, 'id'),
        enquiryId: nullable(record, 'enquiry_id'),
        title: text(record, 'title'),
        body: text(record, 'body'),
        isRead: bool(record, 'is_read'),
        createdAt: text(record, 'created_at'),
      }
      return notification
    })
  },
  async markNotificationsRead(ids?: string[]) {
    let request = requireSupabase().from('admin_notifications').update({ is_read: true })
    request = ids?.length ? request.in('id', ids) : request.eq('is_read', false)
    const { error } = await request
    fail(error)
  },
  async reportEnquiries(query: ListQuery) {
    let request = requireSupabase().from('enquiries').select('*')
    if (query.status) request = request.eq('status', query.status)
    if (query.course) request = request.eq('course_interest', query.course)
    if (query.assignedTo) request = request.eq('assigned_counsellor_id', query.assignedTo)
    if (query.from) request = request.gte('created_at', query.from)
    if (query.to) request = request.lte('created_at', `${query.to}T23:59:59.999Z`)
    const search = enquirySearch(query.search)
    if (search) request = request.or(search)
    const { data, error } = await request.order('created_at', { ascending: false }).limit(5000)
    fail(error)
    return (data ?? []).map((row) => mapEnquiry(row as Row))
  },
  async listProfiles() {
    const { data, error } = await requireSupabase().from('profiles').select('id, full_name, email, role, is_active').order('email')
    fail(error)
    return (data ?? []).map((row) => {
      const record = row as Row
      const profile: Profile = {
        id: text(record, 'id'),
        fullName: text(record, 'full_name'),
        email: text(record, 'email'),
        role: text(record, 'role') as StaffRole,
        isActive: bool(record, 'is_active'),
      }
      return profile
    })
  },
  async updateProfileRole(id: string, role: StaffRole) {
    const { error } = await requireSupabase().from('profiles').update({ role }).eq('id', id)
    fail(error)
  },
  async uploadLogo(file: File) {
    if (!file.type.startsWith('image/')) throw new Error('Upload an image file for the logo.')
    if (file.size > 2_000_000) throw new Error('Logos must be 2 MB or smaller.')
    const safeName = file.name.replace(/[^a-zA-Z0-9.]+/g, '-').slice(0, 80)
    const path = `${crypto.randomUUID()}-${safeName}`
    const uploaded = await requireSupabase().storage.from('university-logos').upload(path, file, { contentType: file.type })
    fail(uploaded.error)
    const { data } = requireSupabase().storage.from('university-logos').getPublicUrl(path)
    return data.publicUrl
  },
}

function mapCounsellor(row: Row): Counsellor {
  return {
    id: text(row, 'id'),
    profileId: nullable(row, 'profile_id'),
    fullName: text(row, 'full_name'),
    email: text(row, 'email'),
    phone: text(row, 'phone'),
    isActive: bool(row, 'is_active'),
    createdAt: text(row, 'created_at'),
    updatedAt: text(row, 'updated_at'),
  }
}

function countBy(values: string[]) {
  const map = new Map<string, number>()
  values.forEach((value) => map.set(value, (map.get(value) ?? 0) + 1))
  return [...map.entries()]
    .map(([label, count]) => ({ label, count }))
    .sort((a, b) => b.count - a.count)
    .slice(0, 6)
}
