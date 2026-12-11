import { z } from 'zod'
import { isValidMobile } from '@/lib/utils'

const requiredText = (label: string, max = 120) =>
  z.string().trim().min(2, `${label} is required`).max(max)

export const enquirySchema = z.object({
  fullName: requiredText('Full name', 80),
  mobile: z.string().trim().refine(isValidMobile, 'Enter a valid mobile number'),
  email: z.string().trim().email('Enter a valid email address').max(120),
  qualification: requiredText('Current qualification'),
  courseInterest: requiredText('Interested course'),
  otherCourse: z.string().trim().max(120).optional().or(z.literal('')),
  universityPreference: z.string().trim().max(160).optional().or(z.literal('')),
  state: requiredText('State', 80),
  learningMode: requiredText('Preferred learning mode', 80),
  message: z.string().trim().max(1000, 'Message must be under 1000 characters').optional().or(z.literal('')),
  consent: z.boolean().refine((value) => value, 'Please agree so we can contact you about this enquiry.'),
  website: z.string().max(0).optional().or(z.literal('')),
})

export type EnquiryFormValues = z.infer<typeof enquirySchema>

export const trackingSchema = z.object({
  reference: z
    .string()
    .trim()
    .min(6, 'Enter your enquiry ID or application reference')
    .max(40),
  mobile: z.string().trim().refine(isValidMobile, 'Enter the mobile number used in the enquiry'),
})

export const loginSchema = z.object({
  email: z.string().trim().email('Enter the email address for your staff account'),
  password: z.string().min(8, 'Password must be at least 8 characters'),
})

export const courseSchema = z.object({
  name: requiredText('Course name', 80),
  fullName: requiredText('Full programme name', 140),
  slug: z
    .string()
    .trim()
    .min(2)
    .max(80)
    .regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/, 'Use lowercase letters, numbers and hyphens'),
  category: z.enum(['undergraduate', 'postgraduate', 'online', 'distance', 'vocational', 'programmes']),
  shortDescription: requiredText('Short description', 280),
  overview: requiredText('Overview', 2000),
  duration: requiredText('Duration', 180),
  eligibility: requiredText('Eligibility', 2000),
  learningMode: requiredText('Learning mode', 240),
  admissionProcess: requiredText('Admission process', 2000),
  documentsRequired: requiredText('Documents', 2000),
  disclaimer: requiredText('Disclaimer', 1000),
  seoTitle: requiredText('SEO title', 140),
  seoDescription: requiredText('SEO description', 240),
  isPublished: z.boolean(),
  sortOrder: z.coerce.number().int().min(0).max(9999),
})

export const universitySchema = z
  .object({
    name: requiredText('University name', 160),
    slug: z
      .string()
      .trim()
      .min(2)
      .max(80)
      .regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/, 'Use lowercase letters, numbers and hyphens'),
    logoUrl: z.string().trim().max(500).optional().or(z.literal('')),
    websiteUrl: z.string().trim().url('Enter a valid official website URL').max(300),
    learningModes: z.array(z.string()).min(1, 'Select at least one learning mode'),
    overview: requiredText('Overview', 2000),
    partnershipStatus: z.enum(['pending', 'verified', 'suspended']),
    verificationNotes: z.string().trim().max(2000),
    disclaimer: requiredText('Disclaimer', 1000),
    seoTitle: requiredText('SEO title', 140),
    seoDescription: requiredText('SEO description', 240),
    isPublished: z.boolean(),
    sortOrder: z.coerce.number().int().min(0).max(9999),
  })
  .superRefine((value, context) => {
    if (value.partnershipStatus === 'verified' && value.verificationNotes.trim().length < 12) {
      context.addIssue({
        code: z.ZodIssueCode.custom,
        path: ['verificationNotes'],
        message: 'Record how the partnership or admission facilitation was verified.',
      })
    }
    if (value.isPublished && value.partnershipStatus !== 'verified') {
      context.addIssue({
        code: z.ZodIssueCode.custom,
        path: ['isPublished'],
        message: 'Only a verified university can be published.',
      })
    }
  })

export const testimonialSchema = z
  .object({
    studentName: requiredText('Student name', 80),
    programmeLabel: requiredText('Programme label', 120),
    quote: requiredText('Quote', 600),
    isSample: z.boolean(),
    isVerified: z.boolean(),
    consentNote: z.string().trim().max(400),
    isPublished: z.boolean(),
    sortOrder: z.coerce.number().int().min(0).max(9999),
  })
  .superRefine((value, context) => {
    if (value.isVerified && value.consentNote.trim().length < 8) {
      context.addIssue({
        code: z.ZodIssueCode.custom,
        path: ['consentNote'],
        message: 'Add a short note confirming the student agreed to this review.',
      })
    }
    if (value.isPublished && (value.isSample || !value.isVerified)) {
      context.addIssue({
        code: z.ZodIssueCode.custom,
        path: ['isPublished'],
        message: 'Only a verified, non-sample testimonial can be published.',
      })
    }
  })
