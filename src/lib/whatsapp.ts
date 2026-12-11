import { sanitizeText } from '@/lib/utils'

export function buildWhatsAppLink(phone: string, message: string) {
  const digits = phone.replace(/\D/g, '')
  if (digits.length < 10 || digits.length > 15) return null
  const text = sanitizeText(message).slice(0, 500)
  return `https://wa.me/${digits}?text=${encodeURIComponent(text)}`
}

export function courseDetailsMessage(courseName: string) {
  return `Hello Udaan Education Consultancy, I would like the details, eligibility and currently facilitated university options for ${courseName}.`
}

export function eligibilityMessage(courseName?: string) {
  return `Hello Udaan Education Consultancy, I would like to check admission eligibility${courseName ? ` for ${courseName}` : ''}.`
}

export function counsellorMessage(reference?: string) {
  const suffix = reference ? ` My reference is ${reference}.` : ''
  return `Hello Udaan Education Consultancy, I would like to talk to an admission counsellor.${suffix}`
}
