import { MessageCircle } from 'lucide-react'
import { useSite } from '@/lib/site'
import { buildWhatsAppLink, counsellorMessage } from '@/lib/whatsapp'

export function WhatsAppButton({ message, label = 'Talk to Counsellor' }: { message?: string; label?: string }) {
  const { settings } = useSite()
  const href = buildWhatsAppLink(settings.whatsappNumber, message || settings.whatsappMessage || counsellorMessage())
  if (!href) return null
  return (
    <a
      href={href}
      target="_blank"
      rel="noreferrer"
      aria-label="Chat with an admission counsellor on WhatsApp"
      className="fixed bottom-4 right-4 z-40 inline-flex items-center gap-2.5 rounded-full bg-[#128C7E] px-4 py-3 text-sm font-semibold text-white shadow-[0_14px_34px_-10px_rgba(18,140,126,0.8)] ring-2 ring-white/80 transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#0f766a] hover:shadow-[0_18px_40px_-10px_rgba(18,140,126,0.9)] sm:bottom-6 sm:right-6"
    >
      <MessageCircle className="size-5 shrink-0" aria-hidden="true" />
      <span className="hidden sm:inline">{label}</span>
    </a>
  )
}

export function WhatsAppTextLink({ message, children }: { message: string; children: string }) {
  const { settings } = useSite()
  const href = buildWhatsAppLink(settings.whatsappNumber, message)
  if (!href) return null
  return (
    <a
      href={href}
      target="_blank"
      rel="noreferrer"
      className="inline-flex h-11 items-center justify-center gap-2 rounded-xl border border-[#128C7E]/30 bg-white px-4 text-sm font-semibold text-[#0f6b61] shadow-xs transition hover:-translate-y-0.5 hover:border-[#128C7E]/50 hover:bg-emerald-50/70"
    >
      <MessageCircle className="size-4 shrink-0" aria-hidden="true" />
      <span>{children}</span>
    </a>
  )
}
