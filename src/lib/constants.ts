import { assetUrl } from '@/lib/utils'
import type { SiteSettings } from '@/types'

export const SITE_NAME = 'Udaan Education Consultancy'
export const TAGLINE = 'Your Education, Our Guidance.'
export const BRAND_MESSAGE = 'Give Your Dreams a New Flight.'

export const STANDARD_DISCLAIMER =
  'Udaan Education Consultancy provides counselling and application support. We do not grant degrees. Admission, duration, fees and recognition are decided by the admitting university and apply only when you meet its published eligibility rules. We do not guarantee admission, and we do not offer retrospective degrees.'

export const STANDARD_ADMISSION_PROCESS = `1. Shortlist a programme that matches your qualification and preferred way of learning.
2. Speak with a Udaan counsellor and read the eligibility rules published by the university.
3. Collect the documents that university asks for.
4. Submit the application through the authorised channel.
5. Track document checks, university queries and the final decision.`

export const STANDARD_DOCUMENTS =
  'Each university publishes its own document list. Students are commonly asked for a recent photograph, government identity proof, academic mark sheets and certificates, and any category or employment papers the programme specifically requires.'

export const DEFAULT_SETTINGS: SiteSettings = {
  announcement: 'Admissions Open – Explore Your Higher Education Opportunities',
  aboutIntro:
    'Udaan Education Consultancy helps students and working professionals understand higher-education pathways, compare suitable programmes, and prepare applications according to university rules. We explain each step clearly and stay with you until the university communicates its decision.',
  contactEmail: 'consultancyudaaneducational@gmail.com',
  contactPhone: '+91 82943 14016',
  whatsappNumber: '',
  whatsappMessage:
    'Hello Udaan Education Consultancy, I would like to speak with a counsellor about higher education options.',
  address: 'Sector 31, Gurgaon\nHaspura, Aurangabad',
  officeHours: '',
  socialInstagram: '',
  socialFacebook: '',
  socialLinkedin: '',
  socialYoutube: '',
  gaMeasurementId: '',
  seoDescription:
    'Education consultancy in India for university admission guidance, online degrees, distance education, and undergraduate or postgraduate counselling. Explore courses and request free career counselling from Udaan.',
  notificationEmail: '',
}

export const NAV_LINKS = [
  { to: '/', label: 'Home' },
  { to: '/about', label: 'About Us' },
  { to: '/courses', label: 'Courses' },
  { to: '/universities', label: 'Universities' },
  { to: '/admission-process', label: 'Admission Process' },
  { to: '/student-support', label: 'Student Support' },
  { to: '/contact', label: 'Contact Us' },
] as const

export const QUALIFICATIONS = [
  '10+2 / Higher Secondary',
  'Diploma',
  "Bachelor's degree",
  "Master's degree",
  'Other',
]

export const LEARNING_MODES = [
  'Online',
  'Distance',
  'Campus, if offered by the university',
  'Not sure yet',
]

export const INDIAN_STATES = [
  'Andhra Pradesh',
  'Arunachal Pradesh',
  'Assam',
  'Bihar',
  'Chhattisgarh',
  'Goa',
  'Gujarat',
  'Haryana',
  'Himachal Pradesh',
  'Jharkhand',
  'Karnataka',
  'Kerala',
  'Madhya Pradesh',
  'Maharashtra',
  'Manipur',
  'Meghalaya',
  'Mizoram',
  'Nagaland',
  'Odisha',
  'Punjab',
  'Rajasthan',
  'Sikkim',
  'Tamil Nadu',
  'Telangana',
  'Tripura',
  'Uttar Pradesh',
  'Uttarakhand',
  'West Bengal',
  'Andaman and Nicobar Islands',
  'Chandigarh',
  'Delhi',
  'Jammu and Kashmir',
  'Ladakh',
  'Lakshadweep',
  'Puducherry',
]

export const IMAGES = {
  students: assetUrl('/images/students-collaborating.jpg'),
  campus: assetUrl('/images/campus-hall.jpg'),
  study: assetUrl('/images/studying.jpg'),
  mentoring: assetUrl('/images/mentoring.jpg'),
  architecture: assetUrl('/images/campus-architecture.jpg'),
  walking: assetUrl('/images/students-walking.jpg'),
  professional: assetUrl('/images/professional.jpg'),
  lecture: assetUrl('/images/lecture.jpg'),
  library: assetUrl('/images/library.jpg'),
  discussion: assetUrl('/images/discussion.jpg'),
  counsellor: assetUrl('/images/counsellor.jpg'),
  quad: assetUrl('/images/campus-quad.jpg'),
  classroom: assetUrl('/images/classroom.jpg'),
} as const

export const PROCESS_STEPS = [
  {
    step: '01',
    title: 'Explore Courses',
    text: 'Browse undergraduate, postgraduate, online and distance programmes and shortlist what matches your goal.',
  },
  {
    step: '02',
    title: 'Get Expert Counselling',
    text: 'A counsellor helps you read eligibility, learning mode and university conditions before you decide.',
  },
  {
    step: '03',
    title: 'Complete Your Application',
    text: 'Prepare the documents the university asks for and submit your application through the right channel.',
  },
  {
    step: '04',
    title: 'Track Your Admission Progress',
    text: 'Use your reference and mobile number to follow each stage until the university shares its decision.',
  },
] as const
