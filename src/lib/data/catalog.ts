import {
  STANDARD_ADMISSION_PROCESS,
  STANDARD_DISCLAIMER,
  STANDARD_DOCUMENTS,
} from '@/lib/constants'
import { feeCourses } from '@/lib/data/fee-programmes'
import { vocationalCourses } from '@/lib/data/vocational'
import type { Course, CourseCategory, Faq, Testimonial } from '@/types'

const SEEDED = '2026-11-19T00:00:00.000Z'

const learningModeFor = (category: CourseCategory) => {
  if (category === 'online') return 'Online, where the admitting university offers the programme in that mode'
  if (category === 'distance') return 'Distance, where the admitting university offers the programme in that mode'
  return 'Campus, online or distance — only where a verified university offers that mode'
}

const eligibilityFor = (level: 'ug' | 'pg') =>
  level === 'ug'
    ? 'Applicants are commonly expected to have completed 10+2 or an equivalent qualification from a recognised board. Minimum marks, required subjects and any age rule differ by university and must be confirmed before you apply.'
    : 'Applicants are commonly expected to hold a bachelor’s degree from a recognised university. The admitting university may also set minimum marks, entrance requirements or work-experience conditions. Final eligibility is confirmed only by that university.'

type CourseSeed = {
  slug: string
  name: string
  fullName: string
  category: CourseCategory
  shortDescription: string
  overview: string
  level: 'ug' | 'pg'
  sortOrder: number
}

const seeds: CourseSeed[] = [
  {
    slug: 'ba',
    name: 'BA',
    fullName: 'Bachelor of Arts',
    category: 'undergraduate',
    shortDescription:
      'An arts bachelor’s pathway across humanities and social sciences. Specialisations depend on the university you apply to.',
    overview:
      'BA is an undergraduate programme in the arts and humanities. Subjects, electives and the mode of study are set by the university that admits you. Udaan helps you compare suitable options and prepare an application that follows the published eligibility rules.',
    level: 'ug',
    sortOrder: 10,
  },
  {
    slug: 'bba',
    name: 'BBA',
    fullName: 'Bachelor of Business Administration',
    category: 'undergraduate',
    shortDescription:
      'A business administration bachelor’s pathway for students exploring management, finance, marketing or entrepreneurship.',
    overview:
      'BBA introduces management and business fundamentals at undergraduate level. The curriculum and available specialisations vary by university. We help you check whether a particular BBA pathway matches your qualification and preferred mode of learning.',
    level: 'ug',
    sortOrder: 20,
  },
  {
    slug: 'bca',
    name: 'BCA',
    fullName: 'Bachelor of Computer Applications',
    category: 'undergraduate',
    shortDescription:
      'A computer applications bachelor’s pathway for students who want a structured start in software, data and information technology.',
    overview:
      'BCA is an undergraduate programme focused on computer applications. Programming languages, projects and assessments are decided by the admitting university. Udaan explains the eligibility and helps you prepare a complete application.',
    level: 'ug',
    sortOrder: 30,
  },
  {
    slug: 'bcom',
    name: 'B.Com',
    fullName: 'Bachelor of Commerce',
    category: 'undergraduate',
    shortDescription:
      'A commerce bachelor’s pathway covering accounting, finance and business studies, subject to the university’s own syllabus.',
    overview:
      'B.Com is an undergraduate commerce programme. Papers, practicals and specialisations differ across universities. We help you identify a suitable pathway and understand the documents that university requires.',
    level: 'ug',
    sortOrder: 40,
  },
  {
    slug: 'bsc',
    name: 'B.Sc',
    fullName: 'Bachelor of Science',
    category: 'undergraduate',
    shortDescription:
      'A science bachelor’s pathway. Available subjects depend on the university and are not offered uniformly everywhere.',
    overview:
      'B.Sc is an undergraduate science programme. Subject combinations and laboratory requirements are specific to each university. A counsellor can help you read those conditions before you apply.',
    level: 'ug',
    sortOrder: 50,
  },
  {
    slug: 'mba',
    name: 'MBA',
    fullName: 'Master of Business Administration',
    category: 'postgraduate',
    shortDescription:
      'A postgraduate management pathway for graduates who want to build on work experience or move into a business specialisation.',
    overview:
      'MBA is a postgraduate management programme. Entrance tests, work experience and specialisations are set by the admitting university. Udaan helps you compare eligible options, including pathways suited to working professionals where a university offers them.',
    level: 'pg',
    sortOrder: 60,
  },
  {
    slug: 'mca',
    name: 'MCA',
    fullName: 'Master of Computer Applications',
    category: 'postgraduate',
    shortDescription:
      'A postgraduate computer applications pathway. Prior qualifications in computing or mathematics may be required by the university.',
    overview:
      'MCA builds on computing at postgraduate level. Some universities ask for a specific bachelor’s background or bridge papers. We help you check those conditions instead of assuming every graduate is eligible.',
    level: 'pg',
    sortOrder: 70,
  },
  {
    slug: 'ma',
    name: 'MA',
    fullName: 'Master of Arts',
    category: 'postgraduate',
    shortDescription:
      'A postgraduate arts pathway. Subject availability and eligibility follow the rules of the university you choose.',
    overview:
      'MA is a postgraduate programme in the arts and humanities. The subject you can apply for depends on your bachelor’s background and on what that university currently offers.',
    level: 'pg',
    sortOrder: 80,
  },
  {
    slug: 'mcom',
    name: 'M.Com',
    fullName: 'Master of Commerce',
    category: 'postgraduate',
    shortDescription:
      'A postgraduate commerce pathway for graduates who want to continue in accounting, finance or business studies.',
    overview:
      'M.Com extends commerce study at postgraduate level. Universities may prefer a B.Com or a related bachelor’s degree. Final eligibility is always confirmed from the official programme rules.',
    level: 'pg',
    sortOrder: 90,
  },
  {
    slug: 'msc',
    name: 'M.Sc',
    fullName: 'Master of Science',
    category: 'postgraduate',
    shortDescription:
      'A postgraduate science pathway. Subject options and prerequisites vary and must be checked university by university.',
    overview:
      'M.Sc is a postgraduate science programme. Laboratories, dissertations and eligible bachelor’s subjects are defined by the admitting university. We do not assume a subject is available at every institution.',
    level: 'pg',
    sortOrder: 100,
  },
  {
    slug: 'online-mba',
    name: 'Online MBA',
    fullName: 'Online Master of Business Administration',
    category: 'online',
    shortDescription:
      'Counselling for online MBA programmes delivered through a university’s own digital learning system.',
    overview:
      'An online MBA is offered and awarded by a university, not by this consultancy. Learning platforms, examinations and any campus contact sessions follow that university’s design. We help working professionals check eligibility before they apply.',
    level: 'pg',
    sortOrder: 110,
  },
  {
    slug: 'online-bba',
    name: 'Online BBA',
    fullName: 'Online Bachelor of Business Administration',
    category: 'online',
    shortDescription:
      'Guidance for an online BBA where a university has published an online mode for the programme.',
    overview:
      'Online BBA follows the curriculum and assessment pattern of the admitting university. It is a suitable conversation for learners who need flexibility, but admission still depends on meeting the published eligibility.',
    level: 'ug',
    sortOrder: 120,
  },
  {
    slug: 'online-bca',
    name: 'Online BCA',
    fullName: 'Online Bachelor of Computer Applications',
    category: 'online',
    shortDescription:
      'Support for students exploring an online BCA with a university that officially offers the programme online.',
    overview:
      'Online BCA covers computer applications through the university’s online learning system. Technical requirements, examinations and specialisations are specific to that university.',
    level: 'ug',
    sortOrder: 130,
  },
  {
    slug: 'online-mca',
    name: 'Online MCA',
    fullName: 'Online Master of Computer Applications',
    category: 'online',
    shortDescription:
      'Counselling for an online MCA, including the prior-qualification rules a university may apply.',
    overview:
      'Online MCA is a postgraduate computing programme delivered online by a university. Bridge courses or a specific bachelor’s degree may be required. We check those points with you before an application starts.',
    level: 'pg',
    sortOrder: 140,
  },
  {
    slug: 'distance-ba',
    name: 'BA',
    fullName: 'Distance Bachelor of Arts',
    category: 'distance',
    shortDescription:
      'Guidance for a distance-mode BA offered by a university for learners studying away from a full-time campus.',
    overview:
      'Distance BA is different from every online programme. Study material, contact sessions and examinations are arranged by the university. Udaan helps you confirm that the distance mode is officially offered and that you are eligible.',
    level: 'ug',
    sortOrder: 150,
  },
  {
    slug: 'distance-bcom',
    name: 'B.Com',
    fullName: 'Distance Bachelor of Commerce',
    category: 'distance',
    shortDescription:
      'Admission guidance for a distance-mode B.Com, subject to the university’s eligibility and session rules.',
    overview:
      'A distance B.Com can suit learners who need to study alongside work or other commitments. The degree is awarded by the university, and only after its academic requirements are met.',
    level: 'ug',
    sortOrder: 160,
  },
  {
    slug: 'distance-ma',
    name: 'MA',
    fullName: 'Distance Master of Arts',
    category: 'distance',
    shortDescription:
      'Support for a distance-mode MA. Subject choices follow what the university has published for the session.',
    overview:
      'Distance MA lets eligible graduates continue an arts subject away from a full-time campus. Availability of a subject in distance mode must be confirmed for the university and session you are considering.',
    level: 'pg',
    sortOrder: 170,
  },
  {
    slug: 'distance-mcom',
    name: 'M.Com',
    fullName: 'Distance Master of Commerce',
    category: 'distance',
    shortDescription:
      'Counselling for a distance-mode M.Com for graduates who meet the university’s commerce background rules.',
    overview:
      'Distance M.Com is a postgraduate commerce programme structured by the admitting university. We help you read the eligibility, document list and learning pattern before you apply.',
    level: 'pg',
    sortOrder: 180,
  },
  {
    slug: 'distance-other',
    name: 'Other eligible programmes',
    fullName: 'Other eligible distance programmes',
    category: 'distance',
    shortDescription:
      'A counselling route for other distance programmes that a verified university currently offers and for which you are eligible.',
    overview:
      'Not every distance programme can be listed in advance. If you are looking for another undergraduate or postgraduate subject in distance mode, a counsellor can check which verified universities currently facilitate it and whether your qualification fits.',
    level: 'ug',
    sortOrder: 190,
  },
]

const catalogue: Course[] = seeds.map((seed) => ({
  id: `course-${seed.slug}`,
  slug: seed.slug,
  name: seed.name,
  fullName: seed.fullName,
  category: seed.category,
  shortDescription: seed.shortDescription,
  overview: seed.overview,
  duration: 'As prescribed by the admitting university',
  eligibility: eligibilityFor(seed.level),
  learningMode: learningModeFor(seed.category),
  admissionProcess: STANDARD_ADMISSION_PROCESS,
  documentsRequired: STANDARD_DOCUMENTS,
  disclaimer: STANDARD_DISCLAIMER,
  seoTitle: `${seed.fullName} Admission Guidance | Udaan Education Consultancy`,
  seoDescription: `Get ${seed.name} admission guidance, including eligibility, learning mode and application support. University options are listed only after partnership verification.`,
  isPublished: true,
  sortOrder: seed.sortOrder,
  createdAt: SEEDED,
  updatedAt: SEEDED,
}))

export const catalogCourses: Course[] = [...catalogue, ...vocationalCourses, ...feeCourses]

const otherDistance = catalogCourses.find((course) => course.slug === 'distance-other')
if (otherDistance) {
  otherDistance.eligibility =
    'Eligibility depends on the specific programme. Undergraduate options commonly require 10+2 or an equivalent qualification, while postgraduate options commonly require a bachelor’s degree. The admitting university confirms the rule that applies to you.'
}

export const catalogFaqs: Faq[] = [
  {
    id: 'faq-what',
    question: 'What is UDAAN Education Consultancy?',
    answer:
      'Udaan Education Consultancy is a student guidance service. We help you understand undergraduate, postgraduate, online and distance education options, check published eligibility, and prepare an application. We are not a university and we do not award degrees.',
    category: 'general',
    courseId: null,
    isPublished: true,
    sortOrder: 1,
    createdAt: SEEDED,
    updatedAt: SEEDED,
  },
  {
    id: 'faq-courses',
    question: 'Which courses can I apply for?',
    answer:
      'You can explore BA, BBA, BCA, B.Com, B.Sc, MBA, MCA, MA, M.Com, M.Sc, selected online or distance programmes, and vocational certificate, diploma, advanced diploma, B.Voc and M.Voc programmes published by Sikkim Skill University. A course appearing on this website does not mean every university offers it. Your counsellor will only take an application forward when a university’s published rules show that you are eligible.',
    category: 'general',
    courseId: null,
    isPublished: true,
    sortOrder: 2,
    createdAt: SEEDED,
    updatedAt: SEEDED,
  },
  {
    id: 'faq-online',
    question: 'What is online education?',
    answer:
      'Online education is a mode in which a university delivers a programme through its own digital learning system. The degree, eligibility, examinations and recognition depend on that university. A counsellor can help you read the official programme information before you apply.',
    category: 'general',
    courseId: null,
    isPublished: true,
    sortOrder: 3,
    createdAt: SEEDED,
    updatedAt: SEEDED,
  },
  {
    id: 'faq-distance',
    question: 'What is distance education?',
    answer:
      'Distance education is a flexible mode offered by a university for learners who study away from a full-time campus, with learning material and contact sessions arranged by that university. It is not the same as every online programme. The degree is awarded only under the university’s published rules.',
    category: 'general',
    courseId: null,
    isPublished: true,
    sortOrder: 4,
    createdAt: SEEDED,
    updatedAt: SEEDED,
  },
  {
    id: 'faq-professionals',
    question: 'Can working professionals continue their education?',
    answer:
      'Yes. Many professionals continue through online or distance programmes, or through another flexible mode where a university offers it. You still need to meet the eligibility criteria. Udaan does not arrange admission without eligibility, and we do not offer guaranteed or retrospective degrees.',
    category: 'general',
    courseId: null,
    isPublished: true,
    sortOrder: 5,
    createdAt: SEEDED,
    updatedAt: SEEDED,
  },
  {
    id: 'faq-assistance',
    question: 'How can I get admission assistance?',
    answer:
      'Submit the enquiry form or apply online. You will receive an enquiry ID. A counsellor then contacts you on the mobile number or email you provided, explains suitable pathways, and helps you complete the application for a university whose partnership status has been verified.',
    category: 'general',
    courseId: null,
    isPublished: true,
    sortOrder: 6,
    createdAt: SEEDED,
    updatedAt: SEEDED,
  },
  {
    id: 'faq-recognition',
    question: 'How do I check university recognition?',
    answer:
      'Use the university’s official website and the public information published by the relevant statutory authorities. Udaan does not replace that check. A university is shown on this website only after its partnership or authorised admission-facilitation status has been recorded and verified in our system.',
    category: 'general',
    courseId: null,
    isPublished: true,
    sortOrder: 7,
    createdAt: SEEDED,
    updatedAt: SEEDED,
  },
  {
    id: 'faq-contact',
    question: 'How can I contact a counsellor?',
    answer:
      'Use the enquiry form on this website. If a WhatsApp number has been configured by the consultancy, you can also message a counsellor from the WhatsApp button and share your enquiry ID. Please use the contact details published on this website, which are managed from the admin settings.',
    category: 'general',
    courseId: null,
    isPublished: true,
    sortOrder: 8,
    createdAt: SEEDED,
    updatedAt: SEEDED,
  },
  {
    id: 'faq-mba',
    question: 'Does every university offer the same MBA specialisation?',
    answer:
      'No. Specialisations, entrance requirements and the mode of learning are specific to each university. We will only discuss an MBA option that the university has published and for which your profile is eligible.',
    category: 'course',
    courseId: 'course-mba',
    isPublished: true,
    sortOrder: 9,
    createdAt: SEEDED,
    updatedAt: SEEDED,
  },
  {
    id: 'faq-bca',
    question: 'What should I know before applying for BCA?',
    answer:
      'Check the university’s required subjects at 10+2, any mathematics condition, and whether the programme is offered on campus, online or in distance mode. Those conditions are not identical across institutions.',
    category: 'course',
    courseId: 'course-bca',
    isPublished: true,
    sortOrder: 10,
    createdAt: SEEDED,
    updatedAt: SEEDED,
  },
]

export const sampleTestimonials: Testimonial[] = [
  {
    id: 'sample-1',
    studentName: 'Sample Student A',
    programmeLabel: 'Illustrative MBA journey',
    quote:
      'This is sample copy for layout preview. It is not a review from a real student and must not be published as one.',
    isSample: true,
    isVerified: false,
    consentNote: '',
    isPublished: false,
    sortOrder: 1,
    createdAt: SEEDED,
    updatedAt: SEEDED,
  },
  {
    id: 'sample-2',
    studentName: 'Sample Student B',
    programmeLabel: 'Illustrative BCA journey',
    quote:
      'This is sample copy so the testimonial component can be reviewed during development. Replace it with a verified student story before publishing.',
    isSample: true,
    isVerified: false,
    consentNote: '',
    isPublished: false,
    sortOrder: 2,
    createdAt: SEEDED,
    updatedAt: SEEDED,
  },
  {
    id: 'sample-3',
    studentName: 'Sample Student C',
    programmeLabel: 'Illustrative working-professional journey',
    quote:
      'This placeholder shows how a verified quote will look. It does not describe a real admission outcome.',
    isSample: true,
    isVerified: false,
    consentNote: '',
    isPublished: false,
    sortOrder: 3,
    createdAt: SEEDED,
    updatedAt: SEEDED,
  },
]
