import { Search, ShieldCheck } from 'lucide-react'
import { useEffect, useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { UniversityCard } from '@/components/shared/Cards'
import { PageHero } from '@/components/shared/PageHero'
import { Seo } from '@/components/shared/Seo'
import { Button } from '@/components/ui/button'
import { TextInput } from '@/components/ui/field'
import { IMAGES, SITE_NAME } from '@/lib/constants'
import { api } from '@/lib/data/api'
import type { University } from '@/types'

export default function UniversitiesPage() {
  const [universities, setUniversities] = useState<University[]>([])
  const [loading, setLoading] = useState(true)
  const [query, setQuery] = useState('')

  useEffect(() => {
    api.getPublicUniversities().then(setUniversities).finally(() => setLoading(false))
  }, [])

  const filtered = useMemo(() => {
    const needle = query.trim().toLowerCase()
    if (!needle) return universities
    return universities.filter(
      (university) =>
        university.name.toLowerCase().includes(needle) ||
        university.programmes.some((programme) => programme.courseName.toLowerCase().includes(needle)),
    )
  }, [universities, query])

  return (
    <>
      <Seo
        title={`Universities | ${SITE_NAME}`}
        description="Explore university opportunities listed by Udaan Education Consultancy only after partnership or authorised admission facilitation has been verified."
        path="/universities"
      />
      <PageHero
        eyebrow="Verified Institutions"
        title="Explore Our University Opportunities"
        description="We publish a university only after recording how its partnership or authorised admission facilitation was verified."
        crumbs={[{ label: 'Home', to: '/' }, { label: 'Universities' }]}
        aside={
          <div className="rounded-2xl border border-white/15 bg-white/10 p-4 text-sm text-white/90 backdrop-blur-sm">
            <p className="flex items-center gap-2 font-heading text-xs font-bold uppercase tracking-[0.14em] text-accent">
              <ShieldCheck className="size-4" aria-hidden="true" />
              Zero Fictional Claims
            </p>
            <p className="mt-1.5 text-xs leading-5 text-white/80">
              Every listed institution has a recorded verification status. We never display unverified affiliations.
            </p>
          </div>
        }
      />

      <section className="container-page py-12 sm:py-16">
        {loading ? (
          <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
            {[0, 1, 2].map((item) => (
              <div key={item} className="h-72 animate-pulse rounded-3xl border border-line bg-white" />
            ))}
          </div>
        ) : universities.length === 0 ? (
          <div className="rounded-3xl border border-dashed border-line bg-white px-6 py-12 text-center shadow-xs sm:px-10">
            <img
              src={IMAGES.quad}
              alt="A university quadrangle"
              className="mx-auto h-56 w-full max-w-2xl rounded-2xl object-cover shadow-sm"
            />
            <h2 className="mt-7 font-heading text-2xl font-bold text-navy">No verified universities are published yet.</h2>
            <p className="mx-auto mt-2.5 max-w-xl text-sm leading-6 text-muted">
              This is intentional. Partnerships are added from the admin dashboard after verification, and they are never invented for the website.
            </p>
            <Button className="mt-6" asChild>
              <Link to="/contact#enquiry">Talk to a counsellor</Link>
            </Button>
          </div>
        ) : (
          <>
            {universities.length > 1 ? (
              <div className="mb-8 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                <p className="text-xs font-semibold uppercase tracking-[0.12em] text-muted">
                  Showing {filtered.length} verified {filtered.length === 1 ? 'university' : 'universities'}
                </p>
                <label className="relative block w-full sm:max-w-xs">
                  <span className="sr-only">Search universities or programmes</span>
                  <Search className="pointer-events-none absolute left-3.5 top-1/2 size-4 -translate-y-1/2 text-muted" aria-hidden="true" />
                  <TextInput
                    value={query}
                    onChange={(event) => setQuery(event.target.value)}
                    placeholder="Search university or programme"
                    className="pl-10"
                  />
                </label>
              </div>
            ) : null}

            {filtered.length === 0 ? (
              <div className="rounded-3xl border border-dashed border-line bg-white p-10 text-center text-sm text-muted">
                No verified university matches that search query.
              </div>
            ) : (
              <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                {filtered.map((university) => (
                  <UniversityCard key={university.id} university={university} />
                ))}
              </div>
            )}
          </>
        )}
      </section>
    </>
  )
}
