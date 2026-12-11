import { STANDARD_ADMISSION_PROCESS, STANDARD_DISCLAIMER } from '@/lib/constants'
import { slugify } from '@/lib/utils'
import type { Course, Programme } from '@/types'

const SEEDED = '2026-11-19T00:00:00.000Z'

export const FEE_SOURCE_NAME = 'Sikkim Skill University'
export const FEE_SOURCE_LABEL = 'fee structure applicable on 1 July 2025'
export const FEE_SOURCE_SITE = 'https://www.ssu.ac.in'

export const feeFaculties = [
  { id: 'commerce', label: 'Commerce and Management' },
  { id: 'hospitality', label: 'Hospitality and Tourism' },
  { id: 'science', label: 'Science' },
  { id: 'fine-arts', label: 'Fine Arts' },
  { id: 'arts', label: 'Arts, Humanities and Social Sciences' },
  { id: 'library', label: 'Library and Information Science' },
  { id: 'computing', label: 'Computing and Information Technology' },
  { id: 'engineering', label: 'Engineering and Technology' },
  { id: 'pharmacy', label: 'Pharmaceutical Sciences' },
  { id: 'paramedical', label: 'Paramedical Sciences' },
  { id: 'yoga', label: 'Yoga' },
  { id: 'agriculture', label: 'Agricultural Sciences' },
  { id: 'journalism', label: 'Journalism and Mass Communication' },
  { id: 'animation', label: 'Animation, Design and Performance' },
  { id: 'education', label: 'Education' },
  { id: 'vocational-education', label: 'Vocational Education' },
  { id: 'law', label: 'Law' },
  { id: 'research', label: 'Research' },
] as const

export type FeeFacultyId = (typeof feeFaculties)[number]['id']

type FeeDraft = {
  faculty: FeeFacultyId
  name: string
  duration: string
  eligibility: string
  fee: number
  basis?: 'yearly' | 'total'
  note?: string
}

const y3 = '3 Years · 6 Semesters'
const y4 = '4 Years · 8 Semesters'
const y2 = '2 Years · 4 Semesters'
const y1 = '1 Year · 2 Semesters'
const xii = 'XII from a recognised board'
const xiiScience = 'XII (Science) from a recognised board'
const bachelor45 = 'Bachelor’s degree in any discipline with at least 45% marks or equivalent grades'
const relevantBachelor = 'Bachelor’s degree in the relevant stream'

const artsSubjects = [
  'Philosophy', 'Psychology', 'Sanskrit', 'Public Administration', 'Political Science', 'Mathematics',
  'Social Science', 'Sociology', 'Economics', 'English', 'Geography', 'Hindi', 'History', 'Home Science',
]
const artsOneYear = [
  'English', 'Hindi', 'Sanskrit', 'Sociology', 'History', 'Political Science', 'Philosophy', 'Psychology',
  'Economics', 'Public Administration', 'Geography', 'Rural Development', 'Visual Arts', 'Fine Arts', 'Home Science',
]
const mscTwoYear = [
  'Physics', 'Chemistry — Organic', 'Chemistry — Inorganic', 'Chemistry — Physical', 'Chemistry — Analytical',
  'Mathematics', 'Zoology', 'Botany',
]
const mscOneYear = [
  'Physics', 'Chemistry', 'Mathematics', 'Zoology', 'Botany', 'Microbiology', 'Environmental Science', 'Yoga',
  'Computer Science', 'Information Technology', 'Home Science', 'Food and Nutrition', 'Biotechnology',
  'Biochemistry', 'Biological Science', 'Statistics',
]
const bscHonsFour = [
  'Statistics', 'Electronics', 'Fire Safety and Hazard Management (FSHM)', 'Automobile', 'Physics', 'Mathematics',
  'Environmental Science', 'Food and Nutrition', 'Chemistry', 'Microbiology', 'Bio Science', 'Biochemistry',
  'Geology', 'Botany', 'Zoology', 'Bio-Informatics',
]
const bscHonsThree = [
  'Microbiology', 'Biological Science', 'Biochemistry', 'Food and Nutrition', 'Environmental Science',
  'Statistics', 'Electronic Science', 'Home Science',
]
const mbaTwoYear = [
  'Supply Chain Management', 'Event Management', 'Fire and Safety Management', 'Hospital and Health Care Management',
  'Hotel Management', 'Agribusiness Management', 'Aviation Management', 'Advertising Management', 'Banking and Finance',
  'E-Commerce Management', 'Finance', 'Human Resources Management', 'Information Technology', 'International Business',
  'Marketing Management', 'Operations Management', 'Production Management', 'Project Management', 'Digital Marketing Management',
]
const emba = [
  'Marketing', 'Finance', 'Human Resource Management', 'International Business', 'Digital Marketing',
  'Supply Chain Management', 'E-Commerce', 'Retail Management', 'Hospitality Management', 'Tourism Management',
  'Event Management', 'Healthcare Management', 'Operations Management', 'Banking and Insurance', 'Information Technology',
  'Sports Management', 'Aviation Management', 'Agri-Business Management', 'Real Estate Management', 'Banking and Finance',
  'Pharmaceutical Management', 'Project Management', 'Strategic Management', 'Quality Management', 'Rural Management',
  'Transport Management', 'Media and Entertainment Management', 'Taxation', 'Risk Management', 'Production Management',
  'Disaster Management', 'Sustainability Management', 'Fire and Safety Management',
]
const pgDiplomaManagement = [
  'Supply Chain Management', 'Event Management', 'Hospital and Health Care Management', 'Agribusiness Management',
  'Aviation Management', 'Advertising Management', 'Finance', 'Human Resources Management', 'Information Technology',
  'International Business', 'Marketing Management', 'Operations Management', 'Pharmaceutical Management',
  'Production Management', 'Project Management', 'Retail Management', 'Digital Marketing Management',
]
const diplomaManagement = [
  'Supply Chain Management', 'Hospital Management', 'Event Management', 'Fire and Safety Management', 'Taxation',
  'Accounting and Finance', 'Cost Accounting', 'Finance', 'Human Resource', 'Insurance and Risk Management',
  'International Business', 'Marketing Management', 'Operations Management', 'Hotel Management',
]
const bbaSpecs = [
  'General', 'Advertising and Marketing', 'Banking and Finance', 'Aviation Management', 'Tourism and Event Management',
  'Human Resources Management', 'Finance Management', 'Marketing Management', 'Hospital and Health Care Management',
]
const clinical = [
  'Dialysis Technician', 'ECG Technician', 'Medical Lab Technology (MLT)', 'Multipurpose Health Worker',
  'Operation Theater Technology (OTT)', 'X-Ray Technician', 'CT Scan Technician',
  'Radiology and Imaginary Technology (RIT)', 'Cardiac Care Technology',
]
const clinicalDiploma = [
  'Dental Technician and Hygiene', ...clinical, 'Physiotherapy', 'EEG Technician', 'Medical Record Technology (MRT)',
]
const clinicalCertificate = [
  ...clinicalDiploma, 'Pharmacy Assistant', 'Medical Dresser', 'Naturopathy and Yoga',
]
const btech = [
  'Bio-Technology', 'Civil', 'Mechanical', 'Computer Science Engineering', 'Electricals and Electronics',
  'Electronics and Communication', 'Agricultural',
]
const engDiploma = [
  'Biotechnology', 'Civil Engineering', 'Chemical Engineering', 'Electrical Engineering',
  'Electricals and Electronics Engineering', 'Electronics and Communication Engineering', 'Mechanical Engineering',
  'Mining Engineering',
]
const mtech = [
  ['Civil Engineering with Structural Engineering and Construction Management', 'M.Tech in Civil Engineering — Structural Engineering and Construction Management'],
  ['Computer Science and Engineering — Networking and Cyber Security', 'M.Tech (CSE) in Networking and Cyber Security'],
  ['Computer Science and Engineering — Software Engineering', 'M.Tech (CSE) in Software Engineering'],
  ['Computer Science and Engineering — Data Science', 'M.Tech (CSE) in Data Science'],
  ['Electronics and Communication — Digital Communication', 'M.Tech (ECE) in Digital Communication'],
  ['Electronics and Communication — Industrial Automation', 'M.Tech (ECE) in Industrial Automation'],
  ['Mechanical Engineering — Machine Design', 'M.Tech (ME) in Machine Design'],
  ['Mechanical Engineering — Production and Industrial Engineering', 'M.Tech (ME) in Production and Industrial Engineering'],
  ['Biotechnology', 'M.Tech in Biotechnology'],
] as const
const vocationGeneral = [
  'Multi-Purpose Health Workers', 'Operation Management', 'Manufacturing', 'Logistics', 'Facilities and Hygiene Management',
  'Digital Media and Design', 'Data Analytics', 'Computer Applications', 'Aviation', 'Culling Arts', 'Beauty and Wellness',
  'Export and Import Management', 'Interior Designing', 'Fashion Designing', 'Textile Designing', 'Retail Management',
  'Printing Technology', 'Organic Agriculture', 'Web Technologies', 'Automobile', 'Food Processing and Quality Management',
  'Tea Husbandry and Technology', 'Animation', 'Applied Computer Technology', 'Health Care', 'Library Science',
  'Web Designing', 'Hair Stylist and Hair Care', 'Nutrition and Health Management', 'Garment Construction and Embroidery',
  'Hotel Management', 'Editing and Sound Recording', 'Early Childhood Care and Education', 'Health Quality Management Skill',
  'Tourist Guide Skill', 'Nutrition and Dietetics', 'Rural Development', 'Laboratory Skills for Science',
  'Industrial Electronics', 'Mechanical Manufacturing', 'Footwear Production', 'Hospitality — Ethnic Foods and Sweets Processing',
  'Piping Technology', 'Cosmetology and Wellness', 'Applied Arts', 'Sanitary Health Inspector',
  'Production — Press Tool and Die Maintenance',
]
const vocationClinical = [
  'Pharmacy Assistant', 'Radiology Technician', 'X-ray Technician', 'Dialysis Technician', 'Ayurveda Dietetics',
  'Sports Nutrition and Physiotherapy', 'Voice Over Artist', 'VFX Editor', 'Unit Production Manager', 'Storyboard Artist',
  'Texturing Artist', 'Sound Engineer', 'Sound Editor', 'Make-up Artist', 'Line Producer', 'Editor',
  'Director of Photography', 'Camera Operator', 'Art Director / Set Designer', 'Art Director', 'Anaesthesia Technician',
  'Assistant Physiotherapist', 'Cardiac Care Technician', 'Dental Technician', 'Dento Oral Hygienist',
  'Medical Equipment Technician (Basic Clinical Equipment)', 'Medical Laboratory Technician',
  'Medical Records and Health Information Technician', 'Operating Theatre Technician',
]
const bvocGeneral = vocationGeneral.slice(0, vocationGeneral.indexOf('Laboratory Skills for Science') + 1)

function unique(values: string[]) {
  const seen = new Set<string>()
  return values.filter((value) => {
    const key = value.trim().toLowerCase()
    if (!key || seen.has(key)) return false
    seen.add(key)
    return true
  })
}

function named(faculty: FeeFacultyId, prefix: string, specs: string[], duration: string, eligibility: string, fee: number, basis?: FeeDraft['basis']): FeeDraft[] {
  return unique(specs).map((spec) => ({ faculty, name: `${prefix}${spec}`.replace(/\s+/g, ' ').trim(), duration, eligibility, fee, basis }))
}

function one(faculty: FeeFacultyId, name: string, duration: string, eligibility: string, fee: number, basis?: FeeDraft['basis'], note?: string): FeeDraft {
  return { faculty, name, duration, eligibility, fee, basis, note }
}

const drafts: FeeDraft[] = [
  one('commerce', 'Bachelor of Commerce', y3, xii, 17000),
  one('commerce', 'B.Com. (Honours) in Commerce', y4, '10+2 (Higher Secondary) from a recognised board', 20000),
  one('commerce', 'B.Com. (Honours with Research) in Commerce', y4, '10+2 (Higher Secondary) from a recognised board', 20000),
  one('commerce', 'Master of Commerce (M.Com)', y2, 'Graduation with minimum 45% marks in Economics, Statistics, Mathematics, Commerce or Accounts as a subject', 20000),
  one('commerce', 'Master of Commerce (M.Com) — 1 Year', y1, 'NHEQF Level 6 certification in Commerce or equivalent', 25000),
  ...named('commerce', 'MBA in ', mbaTwoYear, y2, 'Bachelor’s degree in any discipline with 45% or equivalent grades', 45000),
  ...named('commerce', 'MBA (1 Year) in ', ['Marketing', 'Finance', 'Human Resource Management'], y1, 'NHEQF Level 6 certification in Management, PGDBM or equivalent', 60000),
  ...named('commerce', 'Executive MBA in ', emba, y1, 'Bachelor’s degree', 70000),
  ...named('commerce', 'BBA in ', bbaSpecs, y3, xii, 33000),
  one('commerce', 'BBA (NEP) General', y4, xii, 35000),
  one('commerce', 'BBA (Honours) General', y3, xii, 30000),
  one('commerce', 'BBA (Honours with Research) General', y3, xii, 30000),
  ...named('commerce', 'Post Graduate Diploma in ', pgDiplomaManagement, y1, 'Bachelor’s degree with minimum 45% marks or equivalent grades', 45000),
  ...named('commerce', 'Diploma in ', diplomaManagement, '2 Years · 4 Semesters', xii, 30000),

  one('hospitality', 'Bachelor of Hotel Management and Catering Technology (BHMCT)', y4, xii, 38000),
  one('hospitality', 'Bachelor of Science (Hotel and Hospitality Management)', y3, xii, 30000),
  one('hospitality', 'MBA in Tourism and Hospitality Management', y2, bachelor45, 40000),
  one('hospitality', 'MBA in Tourism and Travel Management', y2, bachelor45, 40000),
  one('hospitality', 'Post Graduate Diploma in Hotel Management', y1, bachelor45, 22000),
  one('hospitality', 'Diploma in Hotel Management and Catering Technology — 1 Year', y1, xii, 20000),
  one('hospitality', 'Diploma in Hotel Management and Catering Technology — 3 Years', y3, 'Xth from a recognised board', 24000),

  ...named('science', 'M.Sc. in ', mscTwoYear, y2, 'Bachelor’s degree in the relevant field, B.Sc. (Hons.) in the relevant stream, B.Sc. PCM or PCB, or B.E. / B.Tech. Mechanical', 28000),
  ...named('science', 'M.Sc. (1 Year) in ', mscOneYear, y1, 'NHEQF Level 6 certification in the relevant stream or equivalent', 30000),
  one('science', 'B.Sc. (PCM) in Physics, Chemistry and Mathematics', y3, xiiScience, 22000),
  one('science', 'B.Sc. (PCB) in Physics, Chemistry and Biology', y3, xiiScience, 22000),
  one('science', 'B.Sc. (ZBC) in Zoology, Botany and Chemistry', y3, xiiScience, 22000),
  ...named('science', 'B.Sc. (Honours) in ', bscHonsFour, y4, '12th with the relevant science subjects from a recognised board', 25000),
  ...named('science', 'B.Sc. (Honours with Research) in ', bscHonsFour, y4, '12th with the relevant science subjects from a recognised board', 25000),
  ...named('science', 'B.Sc. (Hons.) in ', bscHonsThree, y3, xiiScience, 25000),

  ...named('fine-arts', 'B.A. in ', ['Fine Arts', 'Music', 'Dance'], y3, xii, 18000),
  ...named('fine-arts', 'M.A. in ', ['Fine Arts', 'Music', 'Dance'], y2, 'Bachelor’s degree in the relevant stream with minimum 45% marks or equivalent grades', 20000),
  ...named('fine-arts', 'Bachelor of Fine Arts in ', ['Painting', 'Textile Design', 'Interior Design'], y4, xii, 25000),
  ...named('fine-arts', 'Master of Fine Arts in ', ['Painting', 'Textile Design', 'Interior Design'], y2, 'BFA in the relevant stream', 35000),

  one('arts', 'Bachelor of Arts (B.A.) General', y3, xii, 17000),
  ...named('arts', 'B.A. (Honours) in ', artsSubjects, y4, xii, 17000),
  ...named('arts', 'B.A. (Honours with Research) in ', artsSubjects, y4, xii, 17000),
  ...named('arts', 'M.A. in ', artsSubjects, y2, 'Bachelor’s degree in the relevant stream with minimum 45% marks or equivalent grades', 17000),
  ...named('arts', 'M.A. (1 Year) in ', artsOneYear, y1, 'NHEQF Level 6 certification in the relevant stream or equivalent', 17000),
  one('arts', 'Bachelor of Social Work (BSW)', y3, xii, 19000),
  one('arts', 'B.S.W. (Honours) in Social Work', y4, '10+2 (Higher Secondary) from a recognised board', 19000),
  one('arts', 'B.S.W. (Honours with Research) in Social Work', y4, '10+2 (Higher Secondary) from a recognised board', 19000),
  one('arts', 'Master of Social Work (MSW)', y2, 'BSW or B.A. Sociology', 20000),
  one('arts', 'MSW in Social Work — 1 Year', y1, 'NHEQF Level 6 certification in the relevant stream or equivalent', 20000),

  one('library', 'Diploma in Library and Information Sciences (D.Lis.I.Sc.)', y1, 'XIIth from a recognised board', 20000),
  one('library', 'Bachelor of Library and Information Sciences (B.Lis.I.Sc.)', y1, 'Any bachelor’s degree with minimum 45% marks or equivalent grades', 30000),
  one('library', 'Master of Library and Information Sciences (M.Lis.I.Sc.)', y1, 'B.Lib.I.Sc. or B.Lis.I.Sc.', 30000),

  one('computing', 'Master of Computer Applications (MCA)', y2, 'BCA, B.Sc. Computer Science, B.Sc. IT, B.E. or B.Tech. in CSE or IT, or another graduation, preferably with Mathematics, Business Mathematics or Statistics at 10+2 or graduation', 40000),
  one('computing', 'M.C.A. General — 1 Year', y1, 'NHEQF Level 6 certification in Computer Science or equivalent', 40000),
  one('computing', 'M.Sc. in Information Technology', y2, 'B.Tech., B.Sc. IT or Computer Science, PGDCA or BCA', 34000),
  one('computing', 'M.Sc. in Computer Science', y2, 'B.Tech., B.Sc. IT or Computer Science, PGDCA or BCA', 34000),
  one('computing', 'Bachelor of Computer Applications (BCA)', y3, xii, 30000),
  one('computing', 'B.C.A. (Honours)', y4, '12th with Mathematics or equivalent', 34000),
  one('computing', 'B.C.A. (Honours with Research)', y4, '12th with Mathematics or equivalent', 34000),
  ...named('computing', 'B.Sc. (Hons.) in ', ['Computer Science', 'Information Technology', 'Artificial Intelligence'], y3, 'XII with minimum 45% marks or equivalent grades', 28000),
  ...named('computing', 'PG Diploma in ', ['Computer Science', 'Information Technology', 'Computer Application', 'Artificial Intelligence'], y1, relevantBachelor, 35000),
  ...named('computing', 'Diploma in ', ['Computer Application', 'Web Designing', 'Hardware and Networking', 'Software Testing', 'Radio Mechanic', 'Wireless Operator'], y1, xii, 25000),

  ...mtech.map(([, name]) => one('engineering', name, y2, 'B.Tech. / B.E. or M.Sc. in the relevant field', 80000)),
  ...named('engineering', 'B.Tech. in ', btech, y4, 'ITI, XII, or a diploma in engineering in the relevant stream', 65000),
  ...named('engineering', 'B.Tech. (Lateral Entry) in ', btech, y3, 'D.Voc or diploma (3 years after 10th, or 2 years after 12th), B.Sc. with Mathematics at 12th, or another qualification as per AICTE', 65000),
  ...named('engineering', 'Diploma in ', engDiploma, y3, 'Xth from a recognised board', 35000),
  ...named('engineering', 'Diploma (Lateral Entry) in ', engDiploma, y2, 'XII (PCM) or a 2-year ITI from an NCVT-recognised institution', 35000),
  ...named('engineering', 'Certificate in ', ['Mechanic — Diesel', 'Electrician', 'Fitter', 'Radio'], y1, 'Xth from a recognised board', 20000),

  one('pharmacy', 'Diploma in Pharmacy (D.Pharmacy)', '2 Years', 'XII with PCM or PCB and 45% or equivalent grades', 120000),
  one('pharmacy', 'Bachelor in Pharmacy (B.Pharmacy)', y4, 'XII with Science from a recognised board', 100000, 'yearly', 'The fee sheet marks this programme with an asterisk and does not explain it in the table.'),

  one('paramedical', 'Bachelor in Public Health (BPH)', '4 Years', xiiScience, 48000),
  one('paramedical', 'Master in Public Health (MPH)', y2, 'BPH, BDS, BPT, MBBS, BNYS, BAMS, BHMS, BSMS, BUMS or another equivalent degree', 58000),
  one('paramedical', 'Bachelor in Medical Lab Technology (BMLT)', y3, 'XII with Biology from a recognised board', 40000),
  one('paramedical', 'Multipurpose Health Workers (MPHW)', y2, 'XII with Biology from a recognised board', 58000),
  one('paramedical', 'Bachelor of Physiotherapy (BPT)', '4.5 Years · 8 Semesters + 6 months internship', 'XII with Biology from a recognised board', 60000),
  one('paramedical', 'Bachelor of Physiotherapy — Lateral Entry (BPT-LE)', '3.5 Years · 6 Semesters + 6 months internship', 'XII with a 2-year DPT', 58000),
  one('paramedical', 'Diploma in Community Medical Service and Essential Drugs (CMS and ED)', '18 Months · 3 Semesters', 'Xth from a recognised board', 60000, 'total'),
  ...named('paramedical', 'M.Sc. in ', clinical, y2, 'B.Sc. in the relevant stream', 40000),
  ...named('paramedical', 'B.Sc. in ', clinical, y3, 'XII with Biology from a recognised board', 40000),
  ...named('paramedical', 'PG Diploma in ', [...clinical, 'Maternal and Child Health'], y1, 'Graduation in the relevant stream', 65000),
  ...named('paramedical', 'Diploma in ', clinicalDiploma, y2, 'XII with Science from a recognised board', 35000),
  ...named('paramedical', 'Certificate in ', unique(clinicalCertificate), y1, 'Xth from a recognised board', 30000),

  one('yoga', 'Bachelor of Naturopathy and Yogic Sciences (BNYS)', '4.5 Years + 1 Year internship', 'XII with Biology from a recognised board', 50000),
  one('yoga', 'Bachelor of Naturopathy and Yogic Sciences — Lateral Entry (BNYS-LE)', '3 Years + 1 Year internship', 'XII with a 2-year DNYS', 50000),
  one('yoga', 'Diploma in Naturopathy and Yogic Sciences (DNYS)', y2, xii, 32000),
  one('yoga', 'B.A. in Yoga', y3, xii, 22000),
  one('yoga', 'B.Sc. in Yoga', y3, xii, 22000),
  one('yoga', 'M.A. in Yoga', y2, bachelor45, 22000),
  one('yoga', 'M.Sc. in Yoga', y2, bachelor45, 22000),
  one('yoga', 'Post Graduate Diploma in Yoga', y1, bachelor45, 35000),

  ...named('agriculture', 'M.Sc. Agriculture in ', ['Agronomy', 'Horticulture'], y2, 'B.Sc. Agriculture in the relevant degree', 38000),
  ...named('agriculture', 'B.Sc. in ', ['Agronomy', 'Horticulture', 'Agriculture', 'Food Science'], y4, xiiScience, 35000),
  ...named('agriculture', 'Diploma in ', ['Agronomy', 'Horticulture', 'Dairy Technology', 'Food Science'], y2, 'XII with PCB from a recognised board', 30000),

  one('journalism', 'M.A. in Journalism and Mass Communication', y2, bachelor45, 28000),
  one('journalism', 'M.A. in Journalism and Mass Communication — 1 Year', y1, 'NHEQF Level 6 certification in Journalism or equivalent', 30000),
  one('journalism', 'B.A. in Journalism and Mass Communication', y3, xii, 26000),
  one('journalism', 'B.A. (Honours) in Journalism and Mass Communication', y4, '10+2 (Higher Secondary) from a recognised board', 30000),
  one('journalism', 'B.A. (Honours with Research) in Journalism and Mass Communication', y4, '10+2 (Higher Secondary) from a recognised board', 30000),
  one('journalism', 'Post Graduate Diploma in Journalism and Mass Communication', y1, bachelor45, 28000),

  one('animation', 'Diploma in Animation, Graphics and Web Designing', y2, xii, 20000),
  one('animation', 'Diploma in Fashion and Apparel Design', y2, xii, 20000),
  one('animation', 'B.Sc. in Animation, Graphics and Web Designing', y3, xii, 26000),
  one('animation', 'M.Sc. in Animation, Graphics and Web Designing', y2, relevantBachelor, 40000),
  one('animation', 'Post Graduate Diploma in Animation, Graphics and Web Designing', y1, relevantBachelor, 35000),
  one('animation', 'Bachelor of Design (B.Des.) in Animation', y4, xii, 45000),
  one('animation', 'Master of Design (M.Des.) in Animation', y2, relevantBachelor, 55000),

  one('education', 'M.A. in Education', y2, 'Bachelor’s degree in education (B.A. Education, B.Ed., B.Sc.-B.Ed. or another relevant 3–5 year education degree) with minimum 45% or equivalent', 30000),
  one('education', 'M.A. in Education — 1 Year', y1, 'NHEQF Level 6 certification in Education or equivalent', 35000),
  one('education', 'B.A. (Honours) in Education', y4, '10+2 (Higher Secondary) from a recognised board', 25000),
  one('education', 'B.A. (Honours with Research) in Education', y4, '10+2 (Higher Secondary) from a recognised board', 25000),
  one('education', 'B.A. in Physical Education', y3, xii, 30000),
  one('education', 'M.A. in Physical Education', y2, 'B.P.Ed., BAPE, BPES or another graduation in the relevant stream', 40000),
  one('education', 'Bachelor of Physical Education and Sports (BPES)', y3, xii, 30000),
  one('education', 'B.P.E.S. (Honours) in Physical Education and Sports', y4, '10+2 (Higher Secondary) from a recognised board', 30000),
  one('education', 'B.P.E.S. (Honours with Research) in Physical Education and Sports', y4, '10+2 (Higher Secondary) from a recognised board', 30000),
  one('education', 'Master of Physical Education and Sports (MPES)', y2, 'B.P.Ed., BAPE, BPES or another graduation in the relevant stream', 40000),
  one('education', 'M.P.E.S. in Physical Education and Sports — 1 Year', y1, 'NHEQF Level 6 certification in Physical Education or equivalent', 40000),
  one('education', 'Post Graduate Diploma in Guidance and Counselling', y1, 'Any bachelor’s degree with minimum 45% marks or equivalent grades', 40000),

  ...named('vocational-education', 'D.Voc. (3 Years) in ', vocationGeneral, y3, 'Xth from a recognised board', 30000),
  ...named('vocational-education', 'D.Voc. (3 Years) in ', vocationClinical, y3, 'Xth from a recognised board', 34000),
  ...named('vocational-education', 'D.Voc. (1 Year) in ', vocationGeneral, y1, xii, 30000),
  ...named('vocational-education', 'D.Voc. (1 Year) in ', vocationClinical, y1, xii, 35000),
  ...named('vocational-education', 'Advanced Diploma in ', vocationGeneral, y2, xii, 35000),
  ...named('vocational-education', 'Advanced Diploma in ', vocationClinical, y2, xii, 35000),
  ...named('vocational-education', 'B.Voc. in ', bvocGeneral, y3, xii, 32000),
  ...named('vocational-education', 'B.Voc. in ', vocationClinical, y3, '12th from a recognised board', 35000),
  ...named('vocational-education', 'PG Diploma in ', vocationGeneral, y1, 'Bachelor’s degree or B.Voc. from a recognised university', 45000),
  ...named('vocational-education', 'PG Diploma in ', vocationClinical, y1, 'Bachelor’s degree or B.Voc. from a recognised university', 65000),
  ...named('vocational-education', 'M.Voc. in ', vocationGeneral, y2, 'B.Voc. or graduation in the relevant stream', 45000),
  ...named('vocational-education', 'M.Voc. in ', vocationClinical, y2, 'B.Voc. or graduation in the relevant stream', 45000),

  ...named('law', 'LL.M. in ', ['Criminal Law', 'Environmental Law', 'Human Rights Law', 'Intellectual Property Rights', 'Taxation Law', 'Cyber Law', 'International Law', 'Civil Law', 'Corporate Law'], y2, 'LL.B., B.A. LL.B. or another law degree as per the Bar Council of India', 80000),
  one('law', 'Bachelor of Law (LL.B.)', y3, 'Graduation with minimum 45% marks or equivalent grades', 60000),
  one('law', 'B.A. LL.B.', '5 Years · 10 Semesters', xii, 60000),

  one('research', 'Ph.D. (running faculties)', '3 Years', 'Master’s degree in the relevant stream from a recognised university with minimum 55%', 120000, 'yearly', 'The fee sheet lists one Ph.D. route for the faculties the university is running. It does not name a separate fee for each faculty.'),
]

const learningMode = 'The fee sheet does not state whether this programme is campus, online or distance. Confirm the mode for the current session.'
const documents = 'The 1 July 2025 fee sheet does not list documents. A counsellor will check the current document list for this programme before an application starts.'

function inr(value: number) {
  return `₹${value.toLocaleString('en-IN')}`
}

function feeText(draft: FeeDraft) {
  return draft.basis === 'total' ? `${inr(draft.fee)} total programme fee` : `${inr(draft.fee)} yearly tuition fee`
}

const usedSlugs = new Set<string>()
const usedNames = new Set<string>()

for (const draft of drafts) {
  const key = draft.name.toLowerCase()
  if (usedNames.has(key)) {
    const faculty = feeFaculties.find((item) => item.id === draft.faculty)?.label ?? draft.faculty
    draft.name = `${draft.name} (${faculty})`
  }
  usedNames.add(draft.name.toLowerCase())
}

function courseSlug(name: string, duration: string) {
  let slug = `ssu-${slugify(name)}`
  if (usedSlugs.has(slug)) slug = `ssu-${slugify(`${name} ${duration}`)}`
  let extra = 2
  while (usedSlugs.has(slug)) {
    slug = `ssu-${slugify(name)}-${extra}`
    extra += 1
  }
  usedSlugs.add(slug)
  return slug
}

export const feeCourses: Course[] = drafts.map((draft, index) => {
  const slug = courseSlug(draft.name, draft.duration)
  const faculty = feeFaculties.find((item) => item.id === draft.faculty)?.label ?? draft.faculty
  const money = feeText(draft)
  const note = draft.note ? ` ${draft.note}` : ''
  return {
    id: `course-${slug}`,
    slug,
    name: draft.name,
    fullName: draft.name,
    category: 'programmes',
    shortDescription: `${draft.duration}. ${money}, published in the Sikkim Skill University ${FEE_SOURCE_LABEL}. Faculty: ${faculty}.`,
    overview: `${draft.name} is listed under ${faculty} in the Sikkim Skill University ${FEE_SOURCE_LABEL}. Duration: ${draft.duration}. Eligibility on that sheet: ${draft.eligibility}. ${money.charAt(0).toUpperCase()}${money.slice(1)}.${note} The sheet says the admissions committee decides who is admitted. Udaan can help you check the current session. This consultancy does not set the fee and does not award the qualification.`,
    duration: draft.duration,
    eligibility: `${draft.eligibility}. This is the eligibility printed for this programme on the ${FEE_SOURCE_LABEL}. The university confirms the rule for the current session.`,
    learningMode,
    admissionProcess: STANDARD_ADMISSION_PROCESS,
    documentsRequired: documents,
    disclaimer: `${STANDARD_DISCLAIMER} Tuition figures are copied from the Sikkim Skill University ${FEE_SOURCE_LABEL} and should be confirmed on ${FEE_SOURCE_SITE} before payment.`,
    seoTitle: `${draft.name} | Admission Guidance`,
    seoDescription: `${draft.name}: ${draft.duration}, ${money}. Eligibility and the fee are taken from the Sikkim Skill University fee structure of 1 July 2025.`,
    isPublished: true,
    sortOrder: 6000 + index + 1,
    createdAt: SEEDED,
    updatedAt: SEEDED,
  }
})

export const feeMetaBySlug = new Map(drafts.map((draft, index) => {
  const course = feeCourses[index]
  return [course.slug, { ...draft, facultyLabel: feeFaculties.find((item) => item.id === draft.faculty)?.label ?? draft.faculty, feeLabel: feeText(draft) }] as const
}))

export function feeProgrammes(universityId: string, courses: Course[]): Programme[] {
  return courses
    .filter((course) => course.category === 'programmes')
    .map((course) => ({
      id: `programme-${course.slug}`,
      courseId: course.id,
      universityId,
      courseName: course.fullName,
      learningMode: course.learningMode,
      eligibilityNotes: course.shortDescription,
      isPublished: true,
      createdAt: SEEDED,
      updatedAt: SEEDED,
    }))
}
