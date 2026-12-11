import { clsx, type ClassValue } from 'clsx'
import { twMerge } from 'tailwind-merge'
import { ENQUIRY_STATUSES, type EnquiryStatus } from '@/types'

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export function slugify(value: string) {
  return value
    .toLowerCase()
    .trim()
    .replace(/&/g, ' and ')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
}

export function sanitizeText(value: string) {
  return value.replace(/<[^>]*>/g, '').replace(/[\u0000-\u001F]/g, '').trim()
}

export function normalizeMobile(value: string) {
  let digits = value.replace(/\D/g, '')
  if (digits.length === 10) digits = `91${digits}`
  return digits
}

export function isValidMobile(value: string) {
  const digits = normalizeMobile(value)
  return digits.length >= 10 && digits.length <= 15
}

export function formatMobile(value: string) {
  const digits = normalizeMobile(value)
  if (digits.length === 12 && digits.startsWith('91')) {
    return `+91 ${digits.slice(2, 7)} ${digits.slice(7)}`
  }
  return digits ? `+${digits}` : ''
}

export function formatDate(iso: string) {
  const date = new Date(iso)
  if (Number.isNaN(date.getTime())) return ''
  return new Intl.DateTimeFormat('en-IN', {
    dateStyle: 'medium',
    timeStyle: 'short',
  }).format(date)
}

export function statusLabel(status: EnquiryStatus) {
  return ENQUIRY_STATUSES.find((item) => item.value === status)?.label ?? status
}

export function createReference(prefix: 'UDN-E' | 'UDN-A') {
  const alphabet = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789'
  const bytes = crypto.getRandomValues(new Uint8Array(8))
  let body = ''
  for (const byte of bytes) body += alphabet[byte % alphabet.length]
  return `${prefix}-${body}`
}

export function siteUrl() {
  return (import.meta.env.VITE_SITE_URL || 'https://www.udaaneducation.example').replace(/\/$/, '')
}

export function safeHttpUrl(value: string) {
  if (!value) return null
  try {
    const url = new URL(value)
    if (url.protocol !== 'https:' && url.protocol !== 'http:') return null
    return url.toString()
  } catch {
    return null
  }
}

export function assetUrl(path: string) {
  if (!path.startsWith('/') || path.startsWith('//')) return path
  const base = import.meta.env.BASE_URL || '/'
  return `${base.replace(/\/$/, '')}${path}`
}

export function safeImageUrl(value: string) {
  if (!value) return null
  if (value.startsWith('data:image/')) return value
  if (value.startsWith('/') && !value.startsWith('//')) return assetUrl(value)
  return safeHttpUrl(value)
}

export function categoryLabel(category: string) {
  switch (category) {
    case 'undergraduate':
      return 'Undergraduate'
    case 'postgraduate':
      return 'Postgraduate'
    case 'online':
      return 'Online Education'
    case 'distance':
      return 'Distance Education'
    case 'vocational':
      return 'Vocational'
    case 'programmes':
      return 'Programmes & fees'
    default:
      return category
  }
}

export function nowIso() {
  return new Date().toISOString()
}
