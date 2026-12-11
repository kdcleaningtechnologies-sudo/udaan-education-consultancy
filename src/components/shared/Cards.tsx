import {
  ArrowRight,
  BadgeCheck,
  BookOpen,
  Briefcase,
  Building2,
  ExternalLink,
  GraduationCap,
  Laptop,
  Layers,
  MonitorCheck,
  Route,
} from 'lucide-react'
import { Link } from 'react-router-dom'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { categoryLabel, cn, safeHttpUrl, safeImageUrl } from '@/lib/utils'
import type { Course, CourseCategory, University } from '@/types'

const CATEGORY_ICONS: Record<CourseCategory, typeof BookOpen> = {
  undergraduate: BookOpen,
  postgraduate: GraduationCap,
  online: Laptop,
  distance: Route,
  vocational: Briefcase,
  programmes: Layers,
}

const CATEGORY_ACCENTS: Record<CourseCategory, { bar: string; iconBg: string; badge: string }> = {
  undergraduate: {
    bar: 'from-action to-sky-400',
    iconBg: 'bg-blue-50 text-action ring-blue-100 group-hover:bg-action group-hover:text-white group-hover:ring-action',
    badge: 'bg-blue-50 text-action',
  },
  postgraduate: {
    bar: 'from-navy to-action',
    iconBg: 'bg-slate-100 text-navy ring-slate-200 group-hover:bg-navy group-hover:text-white group-hover:ring-navy',
    badge: 'bg-navy/8 text-navy',
  },
  online: {
    bar: 'from-emerald-600 to-teal-400',
    iconBg: 'bg-emerald-50 text-success ring-emerald-100 group-hover:bg-success group-hover:text-white group-hover:ring-success',
    badge: 'bg-emerald-50 text-success',
  },
  distance: {
    bar: 'from-accent to-orange-400',
    iconBg: 'bg-amber-50 text-amber-700 ring-amber-200/80 group-hover:bg-accent group-hover:text-navy group-hover:ring-accent',
    badge: 'bg-amber-50 text-amber-800',
  },
  vocational: {
    bar: 'from-sky-500 to-action',
    iconBg: 'bg-sky-50 text-sky-700 ring-sky-100 group-hover:bg-sky-600 group-hover:text-white group-hover:ring-sky-600',
    badge: 'bg-sky-50 text-sky-800',
  },
  programmes: {
    bar: 'from-navy to-accent',
    iconBg: 'bg-slate-100 text-navy ring-slate-200 group-hover:bg-navy group-hover:text-white group-hover:ring-navy',
    badge: 'bg-slate-100 text-navy',
  },
}

function CategoryIcon({ category }: { category: CourseCategory }) {
  const Icon = CATEGORY_ICONS[category] ?? Layers
  return <Icon className="size-5" aria-hidden="true" />
}

function shortModeLabel(course: Course) {
  if (course.category === 'online') return 'Online Mode'
  if (course.category === 'distance') return 'Distance Mode'
  if (course.category === 'vocational') return 'Skill / NSQF'
  if (course.category === 'programmes') return 'University Programme'
  return 'Campus / Online / Distance'
}

export function CourseCard({ course }: { course: Course }) {
  const accent = CATEGORY_ACCENTS[course.category] ?? CATEGORY_ACCENTS.undergraduate
  return (
    <article className="group relative flex h-full flex-col overflow-hidden rounded-3xl border border-line bg-white p-6 shadow-[0_14px_34px_-24px_rgba(20,43,74,0.3)] transition-all duration-200 hover:-translate-y-1.5 hover:border-action/30 hover:shadow-[0_26px_52px_-28px_rgba(37,99,235,0.28)]">
      <div className={cn('absolute inset-x-0 top-0 h-1 bg-gradient-to-r opacity-85 transition-opacity group-hover:opacity-100', accent.bar)} aria-hidden="true" />

      <div className="flex items-start justify-between gap-3 pt-1">
        <span className={cn('grid size-12 shrink-0 place-items-center rounded-2xl ring-1 transition-all duration-200', accent.iconBg)}>
          <CategoryIcon category={course.category} />
        </span>
        <Badge className={accent.badge}>{categoryLabel(course.category)}</Badge>
      </div>

      <div className="mt-5">
        <h3 className="font-heading text-xl font-bold text-navy transition-colors group-hover:text-action sm:text-2xl">
          {course.name}
        </h3>
        <p className="mt-0.5 text-sm font-medium text-muted">{course.fullName}</p>
      </div>

      <p className="mt-3 flex-1 text-sm leading-6 text-ink/80">{course.shortDescription}</p>

      <div className="mt-5 space-y-3 rounded-2xl border border-line/70 bg-surface/80 p-4 text-xs">
        <div>
          <p className="font-bold uppercase tracking-[0.1em] text-navy">Eligibility</p>
          <p className="mt-1 line-clamp-2 leading-5 text-muted">{course.eligibility}</p>
        </div>
        <div className="flex items-center justify-between gap-2 border-t border-line/80 pt-2.5">
          <span className="inline-flex items-center gap-1.5 font-semibold text-navy">
            <MonitorCheck className="size-3.5 text-action" aria-hidden="true" />
            {shortModeLabel(course)}
          </span>
        </div>
      </div>

      <div className="mt-5 flex flex-wrap gap-2.5">
        <Button size="sm" variant="navy" className="flex-1" asChild>
          <Link to={`/courses/${course.slug}`}>
            Explore Course
            <ArrowRight className="size-3.5" aria-hidden="true" />
          </Link>
        </Button>
        <Button size="sm" variant="outline" className="flex-1" asChild>
          <Link to={`/contact?course=${encodeURIComponent(course.name)}#enquiry`}>Enquire Now</Link>
        </Button>
      </div>
    </article>
  )
}

export function UniversityCard({ university }: { university: University }) {
  const website = safeHttpUrl(university.websiteUrl)
  const logo = safeImageUrl(university.logoUrl)
  const programmes = university.programmes.map((programme) => programme.courseName).filter(Boolean)
  const initials = university.name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((word) => word[0])
    .join('')
    .toUpperCase()

  return (
    <article className="group relative flex h-full flex-col overflow-hidden rounded-3xl border border-line bg-white p-5 shadow-[0_14px_34px_-24px_rgba(20,43,74,0.3)] transition-all duration-200 hover:-translate-y-1.5 hover:border-action/35 hover:shadow-[0_26px_52px_-28px_rgba(37,99,235,0.28)]">
      <div className="flex h-24 w-full items-center justify-center rounded-2xl border border-line/80 bg-gradient-to-b from-white to-surface/60 px-5 py-3 transition-colors group-hover:border-action/20">
        {logo ? (
          <img
            src={logo}
            alt={`${university.name} logo`}
            className="max-h-16 w-auto max-w-full object-contain transition-transform duration-300 group-hover:scale-[1.03]"
            loading="lazy"
          />
        ) : (
          <span className="grid size-14 place-items-center rounded-2xl bg-navy font-heading text-lg font-bold tracking-wide text-white shadow-sm">
            {initials}
          </span>
        )}
      </div>

      <div className="mt-4">
        <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 px-2.5 py-0.5 text-[11px] font-semibold text-success">
          <BadgeCheck className="size-3.5" aria-hidden="true" />
          Verified institution
        </span>
        <h3 className="mt-2 font-heading text-lg font-bold leading-snug text-navy transition-colors group-hover:text-action">
          {university.name}
        </h3>
      </div>

      <dl className="mt-4 flex-1 space-y-3 rounded-2xl border border-line/70 bg-surface/75 p-4 text-sm">
        <div>
          <dt className="flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-[0.08em] text-navy">
            <Building2 className="size-3.5 text-action" aria-hidden="true" />
            Available programmes
          </dt>
          <dd className="mt-1.5 line-clamp-3 text-xs leading-5 text-muted">
            {programmes.length > 0
              ? programmes.slice(0, 5).join(', ') + (programmes.length > 5 ? ` + ${programmes.length - 5} more` : '')
              : 'Programme options are confirmed with the university for your profile.'}
          </dd>
        </div>
        <div className="border-t border-line/80 pt-3">
          <dt className="text-[11px] font-bold uppercase tracking-[0.08em] text-navy">Learning modes</dt>
          <dd className="mt-1.5 flex flex-wrap gap-1.5">
            {(university.learningModes.length > 0 ? university.learningModes : ['As published']).map((mode) => (
              <span key={mode} className="rounded-lg border border-line bg-white px-2 py-0.5 text-[11px] font-medium text-ink">
                {mode}
              </span>
            ))}
          </dd>
        </div>
      </dl>

      <div className="mt-4 flex flex-wrap items-center gap-2">
        <Button size="sm" variant="navy" className="flex-1" asChild>
          <Link to={`/universities/${university.slug}`}>
            Explore Courses
            <ArrowRight className="size-3.5" aria-hidden="true" />
          </Link>
        </Button>
        {website ? (
          <a
            href={website}
            target="_blank"
            rel="noreferrer"
            className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-line bg-white px-3 text-xs font-semibold text-action transition hover:border-action/30 hover:bg-surface"
          >
            <span>Website</span>
            <ExternalLink className="size-3" aria-hidden="true" />
          </a>
        ) : null}
      </div>
    </article>
  )
}
