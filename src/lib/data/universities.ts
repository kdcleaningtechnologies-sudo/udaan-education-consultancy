import { STANDARD_DISCLAIMER } from '@/lib/constants'
import { feeProgrammes } from '@/lib/data/fee-programmes'
import { vocationalUniversity } from '@/lib/data/vocational'
import type { Course, University } from '@/types'

const SEEDED = '2026-12-11T00:00:00.000Z'
const VERIFICATION_NOTE =
  'Added to the Udaan university directory by the consultancy. Confirm current session intake, eligibility and statutory recognition on the official university website before applying.'

type UniversitySeed = {
  id: string
  slug: string
  name: string
  logoUrl: string
  websiteUrl: string
  learningModes: string[]
  overview: string
  sortOrder: number
}

const universitySeeds: UniversitySeed[] = [
  {
    id: 'university-asian-international-university',
    slug: 'asian-international-university',
    name: 'Asian International University',
    logoUrl: '/images/universities/aiu.png',
    websiteUrl: 'https://aiu.edu.in',
    learningModes: ['Campus', 'Flexible / Blended (as published)'],
    overview:
      'Asian International University is a multidisciplinary university based in Manipur. Udaan counsellors help students review published eligibility criteria, programme availability, document requirements and application steps for the current academic session.',
    sortOrder: 1,
  },
  {
    id: 'university-nalanda-open-university',
    slug: 'nalanda-open-university',
    name: 'Nalanda Open University',
    logoUrl: '/images/universities/nou.png',
    websiteUrl: 'https://www.nou.ac.in',
    learningModes: ['Distance'],
    overview:
      'Nalanda Open University is a state open university in Bihar focused on open and distance learning programmes. Our counselling desk helps learners check programme eligibility, session schedules and official admission instructions.',
    sortOrder: 2,
  },
  {
    id: 'university-lovely-professional-university',
    slug: 'lovely-professional-university',
    name: 'Lovely Professional University',
    logoUrl: '/images/universities/lpu.svg',
    websiteUrl: 'https://www.lpu.in',
    learningModes: ['Campus', 'Online', 'Distance'],
    overview:
      'Lovely Professional University offers undergraduate, postgraduate, online and distance learning pathways across management, computing, commerce, arts and sciences. Udaan helps applicants verify eligibility and learning-mode rules published for the current intake.',
    sortOrder: 3,
  },
  {
    id: 'university-amity-university',
    slug: 'amity-university',
    name: 'Amity University',
    logoUrl: '/images/universities/amity.png',
    websiteUrl: 'https://www.amity.edu',
    learningModes: ['Campus', 'Online'],
    overview:
      'Amity University offers undergraduate and postgraduate programmes across campus and online learning formats. Our counsellors guide students and working professionals through official eligibility checks and documentation.',
    sortOrder: 4,
  },
  {
    id: 'university-chandigarh-university',
    slug: 'chandigarh-university',
    name: 'Chandigarh University',
    logoUrl: '/images/universities/cu.png',
    websiteUrl: 'https://www.cuchd.in',
    learningModes: ['Campus', 'Online', 'Distance'],
    overview:
      'Chandigarh University offers a broad range of campus, online and distance degree programmes. Udaan assists applicants in comparing study modes and confirming published admission requirements.',
    sortOrder: 5,
  },
  {
    id: 'university-jain-university',
    slug: 'jain-university',
    name: 'Jain University',
    logoUrl: '/images/universities/jain.png',
    websiteUrl: 'https://www.jainuniversity.ac.in',
    learningModes: ['Campus', 'Online'],
    overview:
      'JAIN (Deemed-to-be University) offers undergraduate and postgraduate programmes in management, commerce, IT, humanities and sciences across campus and online formats. Udaan supports students with eligibility checks and guided application filing.',
    sortOrder: 6,
  },
  {
    id: 'university-manipal-university-jaipur',
    slug: 'manipal-university-jaipur',
    name: 'Manipal University Jaipur',
    logoUrl: '/images/universities/muj.svg',
    websiteUrl: 'https://jaipur.manipal.edu',
    learningModes: ['Campus', 'Online'],
    overview:
      'Manipal University Jaipur offers campus and online degree programmes designed for fresh learners and working professionals. Our team helps applicants review published prerequisites, fee schedules and document checklists.',
    sortOrder: 7,
  },
]

function buildUniversity(seed: UniversitySeed): University {
  return {
    id: seed.id,
    slug: seed.slug,
    name: seed.name,
    logoUrl: seed.logoUrl,
    websiteUrl: seed.websiteUrl,
    learningModes: seed.learningModes,
    overview: seed.overview,
    partnershipStatus: 'verified',
    verificationNotes: VERIFICATION_NOTE,
    verifiedAt: SEEDED,
    disclaimer: STANDARD_DISCLAIMER,
    seoTitle: `${seed.name} Admission Guidance | Udaan Education Consultancy`,
    seoDescription: `Explore admission guidance, learning modes and eligibility requirements for ${seed.name} with Udaan Education Consultancy.`,
    isPublished: true,
    sortOrder: seed.sortOrder,
    createdAt: SEEDED,
    updatedAt: SEEDED,
    programmes: [],
  }
}

export function catalogUniversities(courses: Course[]): University[] {
  const baseSsu = vocationalUniversity(courses)
  const seen = new Set(baseSsu.programmes.map((programme) => programme.courseId))
  const extraFeeProgrammes = feeProgrammes(baseSsu.id, courses).filter((programme) => !seen.has(programme.courseId))
  const ssu: University = {
    ...baseSsu,
    logoUrl: '/images/universities/ssu.png',
    websiteUrl: 'https://www.ssu.ac.in',
    overview:
      'Sikkim Skill University publishes vocational (Certificate, Diploma, Advanced Diploma, B.Voc, M.Voc) and degree programmes across multiple faculties. Udaan counsellors help students verify current-session eligibility, fees and admission instructions before applying.',
    partnershipStatus: 'verified',
    verificationNotes: VERIFICATION_NOTE,
    verifiedAt: SEEDED,
    isPublished: true,
    sortOrder: 8,
    programmes: [...baseSsu.programmes, ...extraFeeProgrammes],
  }

  return [...universitySeeds.map(buildUniversity), ssu]
}
