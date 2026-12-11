import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { ArrowRight, Menu, PhoneCall, X } from 'lucide-react'
import { useEffect, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { Logo } from '@/components/layout/Logo'
import { Button } from '@/components/ui/button'
import { NAV_LINKS } from '@/lib/constants'
import { cn } from '@/lib/utils'

export function Navbar() {
  const [openForPath, setOpenForPath] = useState<string | null>(null)
  const [scrolled, setScrolled] = useState(false)
  const { pathname } = useLocation()
  const reduce = useReducedMotion()
  const open = openForPath === pathname

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    if (!open) return
    const previous = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setOpenForPath(null)
    }
    window.addEventListener('keydown', onKeyDown)
    return () => {
      document.body.style.overflow = previous
      window.removeEventListener('keydown', onKeyDown)
    }
  }, [open])

  return (
    <header
      className={cn(
        'sticky top-0 z-40 w-full border-b bg-white/95 backdrop-blur-md transition-shadow duration-200',
        scrolled ? 'border-line/80 shadow-[0_10px_30px_-14px_rgba(20,43,74,0.18)]' : 'border-line/60 shadow-none',
      )}
    >
      <div className="container-page flex h-[4.5rem] items-center justify-between gap-6 xl:gap-8">
        <Logo />

        <nav className="hidden shrink-0 items-center gap-0.5 lg:flex xl:gap-1" aria-label="Primary">
          {NAV_LINKS.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              end={link.to === '/'}
              className={({ isActive }) =>
                cn(
                  'relative whitespace-nowrap rounded-lg px-2 py-2 text-[13px] font-medium transition-colors xl:px-2.5',
                  isActive ? 'font-semibold text-action' : 'text-ink/80 hover:bg-surface hover:text-navy',
                )
              }
            >
              {({ isActive }) => (
                <>
                  <span>{link.label}</span>
                  {isActive ? (
                    reduce ? (
                      <span className="absolute inset-x-2 -bottom-0.5 h-0.5 rounded-full bg-action" aria-hidden="true" />
                    ) : (
                      <motion.span
                        layoutId="navbar-active-indicator"
                        transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                        className="absolute inset-x-2 -bottom-0.5 h-0.5 rounded-full bg-action"
                        aria-hidden="true"
                      />
                    )
                  ) : null}
                </>
              )}
            </NavLink>
          ))}
        </nav>

        <div className="hidden shrink-0 items-center gap-2 lg:flex">
          <Button variant="outline" size="sm" className="hidden xl:inline-flex xl:h-10 xl:px-4" asChild>
            <Link to="/contact#enquiry">Talk to Counsellor</Link>
          </Button>
          <Button size="sm" className="h-10 px-4" asChild>
            <Link to="/apply">
              Apply Now
              <ArrowRight className="size-3.5" aria-hidden="true" />
            </Link>
          </Button>
        </div>

        <button
          type="button"
          className="grid size-11 place-items-center rounded-xl border border-line bg-white text-navy shadow-xs transition hover:border-navy/25 hover:bg-surface lg:hidden"
          aria-expanded={open}
          aria-controls="mobile-navigation"
          onClick={() => setOpenForPath(pathname)}
        >
          <Menu className="size-5" />
          <span className="sr-only">Open menu</span>
        </button>
      </div>

      <AnimatePresence>
        {open ? (
          <motion.div
            id="mobile-navigation"
            initial={reduce ? undefined : { opacity: 0 }}
            animate={reduce ? undefined : { opacity: 1 }}
            exit={reduce ? undefined : { opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-50 flex flex-col bg-slate-950/35 backdrop-blur-xs lg:hidden"
            onClick={(event) => {
              if (event.target === event.currentTarget) setOpenForPath(null)
            }}
          >
            <motion.div
              initial={reduce ? undefined : { x: '100%' }}
              animate={reduce ? undefined : { x: 0 }}
              exit={reduce ? undefined : { x: '100%' }}
              transition={{ type: 'spring', stiffness: 360, damping: 34 }}
              className="ml-auto flex h-full w-full max-w-sm flex-col bg-white shadow-2xl"
            >
              <div className="flex items-center justify-between border-b border-line px-5 py-4">
                <Logo />
                <button
                  type="button"
                  className="grid size-10 place-items-center rounded-xl border border-line bg-surface text-navy transition hover:bg-slate-100"
                  onClick={() => setOpenForPath(null)}
                  aria-label="Close menu"
                >
                  <X className="size-5" />
                </button>
              </div>

              <nav className="flex-1 overflow-y-auto px-4 py-4" aria-label="Mobile">
                <ul className="space-y-1">
                  {NAV_LINKS.map((link) => (
                    <li key={link.to}>
                      <NavLink
                        to={link.to}
                        end={link.to === '/'}
                        onClick={() => setOpenForPath(null)}
                        className={({ isActive }) =>
                          cn(
                            'flex items-center justify-between rounded-xl px-4 py-3.5 font-heading text-base font-semibold transition-colors',
                            isActive ? 'bg-action/10 text-action' : 'text-navy hover:bg-surface',
                          )
                        }
                      >
                        {({ isActive }) => (
                          <>
                            <span>{link.label}</span>
                            {isActive ? <span className="size-2 rounded-full bg-action" aria-hidden="true" /> : null}
                          </>
                        )}
                      </NavLink>
                    </li>
                  ))}
                  <li>
                    <NavLink
                      to="/track"
                      onClick={() => setOpenForPath(null)}
                      className={({ isActive }) =>
                        cn(
                          'flex items-center justify-between rounded-xl px-4 py-3.5 font-heading text-base font-semibold transition-colors',
                          isActive ? 'bg-action/10 text-action' : 'text-navy hover:bg-surface',
                        )
                      }
                    >
                      Track Application
                    </NavLink>
                  </li>
                </ul>
              </nav>

              <div className="border-t border-line bg-surface/60 p-5">
                <div className="grid gap-3">
                  <Button variant="outline" size="lg" className="w-full" asChild>
                    <Link to="/contact#enquiry" onClick={() => setOpenForPath(null)}>
                      <PhoneCall className="size-4" aria-hidden="true" />
                      Talk to Counsellor
                    </Link>
                  </Button>
                  <Button size="lg" className="w-full" asChild>
                    <Link to="/apply" onClick={() => setOpenForPath(null)}>
                      Apply Now
                      <ArrowRight className="size-4" aria-hidden="true" />
                    </Link>
                  </Button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </header>
  )
}
