import { STANDARD_ADMISSION_PROCESS, STANDARD_DISCLAIMER } from '@/lib/constants'
import { slugify } from '@/lib/utils'
import type { Course, University } from '@/types'

const SEEDED = '2026-11-19T00:00:00.000Z'

export const VOCATIONAL_SOURCE_NAME = 'Sikkim Skill University'
export const VOCATIONAL_SOURCE_URL = 'https://www.ssu.ac.in/vocational/index.php'

export const vocationalLevels = [
  { id: 'certificate', label: 'Certificate', duration: '6 Months', nsqf: '4', eligibility: '12th Pass or Equivalent', sortBase: 1000 },
  { id: 'diploma', label: 'Diploma', duration: '1 Year', nsqf: '5', eligibility: '12th Pass or Equivalent', sortBase: 2000 },
  { id: 'advanced-diploma', label: 'Advanced Diploma', duration: '2 Years', nsqf: '6', eligibility: '12th Pass or Equivalent', sortBase: 3000 },
  { id: 'bvoc', label: 'B.Voc', duration: '3 Years', nsqf: '7', eligibility: '12th Pass or Equivalent', sortBase: 4000 },
  { id: 'mvoc', label: 'M.Voc', duration: '2 Years', nsqf: '8', eligibility: 'B.Voc or Equivalent Bachelor degree', sortBase: 5000 },
] as const

export type VocationalLevelId = (typeof vocationalLevels)[number]['id']

const sharedStems = [
  'Computer Applications',
  'Information Technology',
  'Office Management',
  'Digital Marketing',
  'Web Designing',
  'Graphic Designing',
  'Data Entry & Typing Skills',
  'Financial Accounting (Tally/GST)',
  'Hospitality & Tourism Management',
  'Front Office Operations',
  'Retail Management',
  'Beauty & Wellness',
  'Yoga & Naturopathy',
  'Healthcare Assistant',
  'Medical Laboratory Assistant',
  'Pharmacy Assistant',
  'Electrician Skills',
  'Plumber Skills',
  'Welding Technology',
  'Automotive Service Technician',
  'Agriculture & Allied Skills',
  'Organic Farming',
  'Food Processing & Preservation',
  'Early Childhood Care & Education (ECCE)',
  'Entrepreneurship Development',
]

export const vocationalNames: Record<VocationalLevelId, string[]> = {
  certificate: [
    ...sharedStems.map((stem) => `Certificate in ${stem}`),
    'Certificate in Fashion Designing',
    'Certificate in Interior Designing',
    'Certificate in Event Management',
    'Certificate in Hospitality Housekeeping',
    'Certificate in Travel & Tourism Operations',
  ],
  diploma: [
    ...sharedStems.map((stem) => `Diploma in ${stem}`),
    'Diploma in Mechanical Engineering',
    'Diploma in Civil Engineering',
    'Diploma in Electrical Engineering',
    'Diploma in Computer Science & Engineering',
    'Diploma in Electronics & Communication',
  ],
  'advanced-diploma': [
    ...sharedStems.slice(0, 7).map((stem) => `Advanced Diploma in ${stem}`),
    'Advanced Diploma in Financial Accounting (Tally / GST)',
    ...sharedStems.slice(8).map((stem) => `Advanced Diploma in ${stem}`),
    'Advanced Diploma in Hospitality & Hotel Management',
    'Advanced Diploma in Fashion Designing',
    'Advanced Diploma in Event Management',
    'Advanced Diploma in Tourism & Travel Operations',
    'Advanced Diploma in Logistics & Supply Chain Management',
  ],
  bvoc: [
    'B.Voc in Computer Science',
    'B.Voc in Information Technology',
    'B.Voc in Software Development',
    'B.Voc in Web Designing',
    'B.Voc in Digital Marketing',
    'B.Voc in Graphic Designing',
    'B.Voc in Retail Management',
    'B.Voc in Hospitality & Tourism',
    'B.Voc in Front Office Operations',
    'B.Voc in Banking & Finance',
    'B.Voc in Accounting & Taxation',
    'B.Voc in Entrepreneurship',
    'B.Voc in Healthcare Assistant',
    'B.Voc in Medical Laboratory Technology',
    'B.Voc in Pharmacy Assistant',
    'B.Voc in Agriculture',
    'B.Voc in Organic Farming',
    'B.Voc in Food Processing',
    'B.Voc in Automotive Service Technician',
    'B.Voc in Electrician Skills',
    'B.Voc in Plumber Skills',
    'B.Voc in Welding Technology',
    'B.Voc in Yoga & Wellness',
    'B.Voc in Early Childhood Care & Education',
    'B.Voc in Animation & Multimedia',
    'B.Voc in Fashion Design',
    'B.Voc in Interior Design',
    'B.Voc in Journalism & Mass Communication',
    'B.Voc in Event Management',
    'B.Voc in Tourism & Travel Management',
  ],
  mvoc: [
    'M.Voc in Information Technology',
    'M.Voc in Digital Marketing',
    'M.Voc in Web & App Development',
    'M.Voc in Graphic Designing',
    'M.Voc in Financial Management',
    'M.Voc in Accounting & Taxation',
    'M.Voc in Entrepreneurship',
    'M.Voc in Hospitality & Tourism',
    'M.Voc in Retail Management',
    'M.Voc in Healthcare Management',
    'M.Voc in Nursing & Paramedical',
    'M.Voc in Yoga & Wellness',
    'M.Voc in Food Technology',
    'M.Voc in Agriculture & Allied Skills',
    'M.Voc in Organic Farming',
    'M.Voc in Applied Chemistry',
    'M.Voc in Renewable Energy',
    'M.Voc in Electrical & Electronics',
    'M.Voc in Mechanical Engineering',
    'M.Voc in Civil Engineering',
    'M.Voc in Computer Networking',
    'M.Voc in Cyber Security',
    'M.Voc in Data Science',
    'M.Voc in Artificial Intelligence',
    'M.Voc in Robotics',
    'M.Voc in Animation & Multimedia',
    'M.Voc in Event Management',
    'M.Voc in Supply Chain & Logistics',
    'M.Voc in Journalism & Mass Communication',
    'M.Voc in Social Work & Community Development',
  ],
}

const learningMode =
  'Classroom, labs, field practice, on-the-job training or blended study, as described on the university’s vocational page.'

const documents =
  'Sikkim Skill University’s vocational page asks applicants to use its online admissions portal. It does not print one document list for every programme, so a counsellor will check the current list with you. Universities commonly ask for a photograph, identity proof and academic records.'

const disclaimer = `Programme name, duration, eligibility and NSQF level are taken from ${VOCATIONAL_SOURCE_NAME}’s vocational page at ${VOCATIONAL_SOURCE_URL}. Udaan Education Consultancy provides counselling and application support and does not award this qualification. Admission, fees and recognition are decided by the university.`

function levelById(id: VocationalLevelId) {
  const level = vocationalLevels.find((item) => item.id === id)
  if (!level) throw new Error(`Missing vocational level ${id}`)
  return level
}

export function vocationalLevelForSlug(slug: string) {
  if (slug.startsWith('advanced-diploma')) return levelById('advanced-diploma')
  if (slug.startsWith('certificate-')) return levelById('certificate')
  if (slug.startsWith('diploma-')) return levelById('diploma')
  if (slug.startsWith('b-voc-')) return levelById('bvoc')
  if (slug.startsWith('m-voc-')) return levelById('mvoc')
  return null
}

function buildCourse(name: string, levelId: VocationalLevelId, index: number): Course {
  const level = levelById(levelId)
  const slug = slugify(name)
  const multiExit =
    levelId === 'bvoc'
      ? ' The same page describes a multiple entry and exit path across certificate, diploma, advanced diploma and the B.Voc degree. Confirm which award applies to the session you join.'
      : ''
  return {
    id: `course-${slug}`,
    slug,
    name,
    fullName: name,
    category: 'vocational',
    shortDescription: `${level.duration} · NSQF level ${level.nsqf}. Listed from ${VOCATIONAL_SOURCE_NAME}’s vocational page. Eligibility published there: ${level.eligibility}.`,
    overview: `${name} is published on ${VOCATIONAL_SOURCE_NAME}’s vocational admissions page as a ${level.duration.toLowerCase()} programme at NSQF level ${level.nsqf}. The page lists eligibility as ${level.eligibility}. It describes vocational study through classrooms, labs, field practice, on-the-job training and blended options, and an assessment pattern of 40% continuous internal assessment, 30% practical skill assessment and 30% end-term examination.${multiExit} Udaan can help you check the current session before an application starts. This consultancy does not award the qualification.`,
    duration: level.duration,
    eligibility: `${level.eligibility}, as published for this programme on ${VOCATIONAL_SOURCE_NAME}’s vocational page. The university confirms the rule that applies to the current session.`,
    learningMode,
    admissionProcess: STANDARD_ADMISSION_PROCESS,
    documentsRequired: documents,
    disclaimer,
    seoTitle: `${name} | Vocational Admission Guidance`,
    seoDescription: `Admission guidance for ${name}. Duration ${level.duration}, NSQF level ${level.nsqf}, eligibility ${level.eligibility}, as published by ${VOCATIONAL_SOURCE_NAME}.`,
    isPublished: true,
    sortOrder: level.sortBase + index + 1,
    createdAt: SEEDED,
    updatedAt: SEEDED,
  }
}

export const vocationalCourses: Course[] = (Object.keys(vocationalNames) as VocationalLevelId[]).flatMap((levelId) =>
  vocationalNames[levelId].map((name, index) => buildCourse(name, levelId, index)),
)

export function vocationalUniversity(courses: Course[]): University {
  const id = 'university-sikkim-skill-university'
  const vocational = courses.filter((course) => course.category === 'vocational')
  return {
    id,
    slug: 'sikkim-skill-university',
    name: VOCATIONAL_SOURCE_NAME,
    logoUrl: '',
    websiteUrl: VOCATIONAL_SOURCE_URL,
    learningModes: ['Classroom', 'Blended', 'On-the-job training'],
    overview: `${VOCATIONAL_SOURCE_NAME} publishes certificate, diploma, advanced diploma, B.Voc and M.Voc programmes on its vocational admissions page. Published contact on that page: vocational@ssu.ac.in, Namthang Bazar, South Sikkim 737132. This record stays off the public university list until the partnership or authorised admission-facilitation status is verified and the record is published.`,
    partnershipStatus: 'pending',
    verificationNotes: '',
    verifiedAt: null,
    disclaimer: STANDARD_DISCLAIMER,
    seoTitle: `${VOCATIONAL_SOURCE_NAME} vocational programmes`,
    seoDescription: `Vocational programmes published by ${VOCATIONAL_SOURCE_NAME}. The university card appears on this website only after partnership verification.`,
    isPublished: false,
    sortOrder: 1,
    createdAt: SEEDED,
    updatedAt: SEEDED,
    programmes: vocational.map((course) => ({
      id: `programme-${course.slug}`,
      courseId: course.id,
      universityId: id,
      courseName: course.fullName,
      learningMode: course.learningMode,
      eligibilityNotes: course.eligibility,
      isPublished: true,
      createdAt: SEEDED,
      updatedAt: SEEDED,
    })),
  }
}
