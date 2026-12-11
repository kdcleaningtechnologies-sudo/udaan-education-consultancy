import { ChevronRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import type { ReactNode } from 'react'

export function PageHero({
  eyebrow,
  title,
  description,
  crumbs,
  aside,
}: {
  eyebrow?: string
  title: string
  description: string
  crumbs: { label: string; to?: string }[]
  aside?: ReactNode
}) {
  const json = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: crumbs.map((crumb, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: crumb.label,
      ...(crumb.to ? { item: crumb.to } : {}),
    })),
  }

  return (
    <section className="hero-wash text-white">
      <div className="container-page relative py-12 sm:py-16 lg:py-20">
        <nav aria-label="Breadcrumb" className="mb-5 flex flex-wrap items-center gap-1.5 text-xs font-medium text-white/70">
          {crumbs.map((crumb, index) => (
            <span key={crumb.label} className="inline-flex items-center gap-1.5">
              {crumb.to ? (
                <Link to={crumb.to} className="rounded-md px-1 py-0.5 transition-colors hover:text-white">
                  {crumb.label}
                </Link>
              ) : (
                <span className="rounded-md bg-white/10 px-2 py-0.5 text-white">{crumb.label}</span>
              )}
              {index < crumbs.length - 1 ? <ChevronRight className="size-3.5 text-white/45" aria-hidden="true" /> : null}
            </span>
          ))}
        </nav>

        <div className={aside ? 'grid items-end gap-8 lg:grid-cols-[1.2fr_0.8fr]' : undefined}>
          <div>
            {eyebrow ? (
              <p className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-3 py-1 text-[11px] font-bold uppercase tracking-[0.18em] text-accent backdrop-blur-xs">
                <span className="size-1.5 rounded-full bg-accent" aria-hidden="true" />
                {eyebrow}
              </p>
            ) : null}
            <h1 className="mt-4 max-w-3xl font-heading text-3xl font-bold leading-[1.12] tracking-tight text-white sm:text-4xl lg:text-5xl">
              {title}
            </h1>
            <p className="mt-4 max-w-2xl text-base leading-7 text-white/80 sm:text-lg">{description}</p>
          </div>
          {aside ? <div>{aside}</div> : null}
        </div>
      </div>
      <script type="application/ld+json">{JSON.stringify(json)}</script>
    </section>
  )
}

export function SectionHeading({
  eyebrow,
  title,
  text,
  action,
  align = 'left',
}: {
  eyebrow: string
  title: string
  text?: string
  action?: ReactNode
  align?: 'left' | 'center'
}) {
  if (align === 'center') {
    return (
      <div className="mx-auto max-w-2xl text-center">
        <p className="inline-flex items-center gap-2 rounded-full bg-action/8 px-3.5 py-1 text-xs font-bold uppercase tracking-[0.16em] text-action">
          <span className="size-1.5 rounded-full bg-accent" aria-hidden="true" />
          {eyebrow}
        </p>
        <h2 className="mt-3 font-heading text-3xl font-bold leading-tight text-navy sm:text-4xl">{title}</h2>
        {text ? <p className="mt-3 text-base leading-7 text-muted">{text}</p> : null}
        {action ? <div className="mt-5 flex justify-center">{action}</div> : null}
      </div>
    )
  }

  return (
    <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
      <div className="max-w-2xl">
        <p className="inline-flex items-center gap-2.5 text-xs font-bold uppercase tracking-[0.18em] text-action">
          <span className="h-0.5 w-7 rounded-full bg-accent" aria-hidden="true" />
          {eyebrow}
        </p>
        <h2 className="mt-2.5 font-heading text-3xl font-bold leading-tight text-navy sm:text-4xl">{title}</h2>
        {text ? <p className="mt-3 text-base leading-7 text-muted">{text}</p> : null}
      </div>
      {action ? <div className="shrink-0">{action}</div> : null}
    </div>
  )
}
