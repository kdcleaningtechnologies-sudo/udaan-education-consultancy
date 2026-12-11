import { ArrowRight } from 'lucide-react'
import { useEffect } from 'react'
import { Link, Outlet, useLocation } from 'react-router-dom'
import { Footer } from '@/components/layout/Footer'
import { Navbar } from '@/components/layout/Navbar'
import { WhatsAppButton } from '@/components/layout/WhatsAppButton'
import { dataMode } from '@/lib/data/api'
import { useSite } from '@/lib/site'

export function PublicLayout() {
  const { pathname, hash } = useLocation()
  const { settings } = useSite()

  useEffect(() => {
    if (hash && /^#[A-Za-z0-9-]+$/.test(hash)) {
      const target = document.querySelector(hash)
      if (target) {
        target.scrollIntoView({ behavior: 'smooth', block: 'start' })
        return
      }
    }
    window.scrollTo(0, 0)
  }, [pathname, hash])

  return (
    <div className="flex min-h-screen flex-col bg-surface text-ink">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:rounded-xl focus:bg-white focus:px-4 focus:py-2.5 focus:text-sm focus:font-semibold focus:text-navy focus:shadow-lg"
      >
        Skip to content
      </a>

      <div className="bg-navy text-white">
        <div className="container-page flex flex-wrap items-center justify-between gap-2 py-2 text-xs sm:text-[13px]">
          <p className="flex items-center gap-2 font-medium text-white/90">
            <span className="size-2 shrink-0 rounded-full bg-accent" aria-hidden="true" />
            <span>{settings.announcement}</span>
          </p>
          <Link
            to="/contact#enquiry"
            className="inline-flex w-fit items-center gap-1 rounded-full bg-accent px-3 py-1 text-xs font-bold text-navy transition hover:bg-amber-400"
          >
            <span>Talk to Counsellor</span>
            <ArrowRight className="size-3" aria-hidden="true" />
          </Link>
        </div>
      </div>

      {import.meta.env.DEV && dataMode === 'preview' ? (
        <div className="border-b border-amber-200/70 bg-amber-50 px-4 py-1.5 text-center text-xs font-medium text-navy">
          Local preview mode: enquiries are stored in this browser until Supabase keys are configured.
        </div>
      ) : null}

      <Navbar />

      <main id="main" className="flex-1">
        <Outlet />
      </main>

      <Footer />
      <WhatsAppButton />
    </div>
  )
}
