import { Link } from 'react-router-dom'
import { assetUrl, cn } from '@/lib/utils'

export function Logo({
  tone = 'dark',
  compact = false,
  variant = 'horizontal',
}: {
  tone?: 'dark' | 'light'
  compact?: boolean
  variant?: 'horizontal' | 'full'
}) {
  const light = tone === 'light'

  if (variant === 'full') {
    return (
      <Link
        to="/"
        className="inline-flex rounded-2xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-action focus-visible:ring-offset-2"
        aria-label="Udaan Education Consultancy home"
      >
        <img
          src={assetUrl('/images/udaan-logo.png')}
          alt="Udaan Education Consultancy — Your Education, Our Guidance."
          className={cn(
            'h-24 w-auto object-contain',
            light ? 'rounded-2xl bg-white p-2.5 shadow-sm' : '',
          )}
        />
      </Link>
    )
  }

  return (
    <Link
      to="/"
      className="group flex shrink-0 items-center gap-2.5 rounded-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-action focus-visible:ring-offset-2"
      aria-label="Udaan Education Consultancy home"
    >
      <span
        className={cn(
          'grid size-11 shrink-0 place-items-center overflow-hidden rounded-xl bg-white p-1 transition-transform duration-200 group-hover:scale-[1.03]',
          light ? 'shadow-sm' : 'ring-1 ring-line/90 shadow-[0_6px_16px_-8px_rgba(20,43,74,0.35)]',
        )}
      >
        <img
          src={assetUrl('/images/udaan-mark.png')}
          alt=""
          className="h-full w-full object-contain"
        />
      </span>
      <span className="leading-tight">
        <span className={cn('block whitespace-nowrap font-heading text-base font-extrabold tracking-[0.14em]', light ? 'text-white' : 'text-navy')}>
          UDAAN
        </span>
        {compact ? null : (
          <span className={cn('block whitespace-nowrap text-[9.5px] font-bold uppercase tracking-[0.13em]', light ? 'text-white/75' : 'text-action')}>
            Education Consultancy
          </span>
        )}
      </span>
    </Link>
  )
}
