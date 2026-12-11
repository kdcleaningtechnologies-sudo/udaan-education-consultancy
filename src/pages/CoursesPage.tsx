import { Search, ShieldCheck } from 'lucide-react'
import { useEffect, useMemo, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { CourseCard } from '@/components/shared/Cards'
import { FeeCatalogue } from '@/components/shared/FeeCatalogue'
import { PageHero } from '@/components/shared/PageHero'
import { Seo } from '@/components/shared/Seo'
import { VocationalCatalogue } from '@/components/shared/VocationalCatalogue'
import { TextInput } from '@/components/ui/field'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { SITE_NAME } from '@/lib/constants'
import { api } from '@/lib/data/api'
import { categoryLabel } from '@/lib/utils'
import type { Course, CourseCategory } from '@/types'

const categories: CourseCategory[] = ['undergraduate', 'postgraduate', 'online', 'distance', 'vocational', 'programmes']

export default function CoursesPage() {
  const [params] = useSearchParams()
  const requested = params.get('category')
  const initial = categories.includes(requested as CourseCategory) ? (requested as CourseCategory) : 'undergraduate'
  const [courses, setCourses] = useState<Course[]>([])
  const [loading, setLoading] = useState(true)
  const [query, setQuery] = useState('')

  useEffect(() => {
    api.getPublishedCourses().then(setCourses).finally(() => setLoading(false))
  }, [])

  const trimmedQuery = query.trim().toLowerCase()

  const filteredByCategory = useMemo(() => {
    const map = new Map<CourseCategory, Course[]>()
    for (const cat of categories) {
      map.set(
        cat,
        courses.filter((course) => {
          if (course.category !== cat) return false
          if (!trimmedQuery || cat === 'vocational' || cat === 'programmes') return true
          return (
            course.name.toLowerCase().includes(trimmedQuery) ||
            course.fullName.toLowerCase().includes(trimmedQuery) ||
            course.shortDescription.toLowerCase().includes(trimmedQuery)
          )
        }),
      )
    }
    return map
  }, [courses, trimmedQuery])

  return (
    <>
      <Seo
        title={`Courses | ${SITE_NAME}`}
        description="Explore undergraduate, postgraduate, online, distance and vocational programmes with Udaan Education Consultancy. Vocational listings follow Sikkim Skill University’s published page. Eligibility is confirmed before you apply."
        path="/courses"
      />
      <PageHero
        eyebrow="Courses & Pathways"
        title="Find the Right Course for Your Future."
        description="Choose a level or learning mode. A counsellor will confirm which verified universities currently offer it for your qualification."
        crumbs={[{ label: 'Home', to: '/' }, { label: 'Courses' }]}
        aside={
          <div className="rounded-2xl border border-white/15 bg-white/10 p-4 text-sm text-white/90 backdrop-blur-sm">
            <p className="flex items-center gap-2 font-heading text-xs font-bold uppercase tracking-[0.14em] text-accent">
              <ShieldCheck className="size-4" aria-hidden="true" />
              Eligibility First
            </p>
            <p className="mt-1.5 text-xs leading-5 text-white/80">
              Every listing below is verified against published university eligibility and duration norms before your application starts.
            </p>
          </div>
        }
      />

      <section className="container-page py-12 sm:py-16">
        {loading ? (
          <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
            {[0, 1, 2, 3, 4, 5].map((item) => (
              <div key={item} className="h-72 animate-pulse rounded-3xl border border-line bg-white" />
            ))}
          </div>
        ) : (
          <Tabs defaultValue={initial}>
            <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
              <TabsList>
                {categories.map((category) => (
                  <TabsTrigger key={category} value={category}>
                    {categoryLabel(category)}
                  </TabsTrigger>
                ))}
              </TabsList>
            </div>

            {categories.map((category) => {
              const items = filteredByCategory.get(category) ?? []
              return (
                <TabsContent key={category} value={category}>
                  {category === 'vocational' ? (
                    <VocationalCatalogue
                      courses={items}
                      mode="full"
                      initialLevel={params.get('level')}
                    />
                  ) : category === 'programmes' ? (
                    <FeeCatalogue
                      courses={items}
                      mode="full"
                      initialFaculty={params.get('faculty')}
                    />
                  ) : (
                    <div>
                      <div className="mb-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                        <p className="text-xs font-semibold uppercase tracking-[0.12em] text-muted">
                          Showing {items.length} {categoryLabel(category).toLowerCase()} {items.length === 1 ? 'programme' : 'programmes'}
                        </p>
                        <label className="relative block w-full sm:max-w-xs">
                          <span className="sr-only">Search courses in {categoryLabel(category)}</span>
                          <Search className="pointer-events-none absolute left-3.5 top-1/2 size-4 -translate-y-1/2 text-muted" aria-hidden="true" />
                          <TextInput
                            value={query}
                            onChange={(event) => setQuery(event.target.value)}
                            placeholder={`Search ${categoryLabel(category).toLowerCase()}…`}
                            className="pl-10"
                          />
                        </label>
                      </div>

                      {items.length === 0 ? (
                        <div className="rounded-3xl border border-dashed border-line bg-white p-10 text-center">
                          <p className="font-heading text-base font-semibold text-navy">No matching courses found</p>
                          <p className="mt-1 text-sm text-muted">Try clearing your search or checking another learning mode tab.</p>
                        </div>
                      ) : (
                        <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
                          {items.map((course) => (
                            <CourseCard key={course.id} course={course} />
                          ))}
                        </div>
                      )}
                    </div>
                  )}
                </TabsContent>
              )
            })}
          </Tabs>
        )}
      </section>
    </>
  )
}
