import { useEffect } from 'react'
import { SITE_NAME } from '@/lib/constants'
import { siteUrl } from '@/lib/utils'

export function Seo({
  title,
  description,
  path,
  jsonLd,
}: {
  title: string
  description: string
  path: string
  jsonLd?: unknown
}) {
  const canonical = `${siteUrl()}${path}`
  const serialized = jsonLd ? JSON.stringify(jsonLd) : ''

  useEffect(() => {
    document.title = title
    setMeta('name', 'description', description)
    setMeta('property', 'og:title', title)
    setMeta('property', 'og:description', description)
    setMeta('property', 'og:url', canonical)
    setMeta('property', 'og:type', 'website')
    setMeta('property', 'og:site_name', SITE_NAME)
    setMeta('property', 'og:image', `${siteUrl()}/images/campus-hall.jpg`)
    setMeta('name', 'twitter:card', 'summary_large_image')
    setMeta('name', 'twitter:title', title)
    setMeta('name', 'twitter:description', description)
    setMeta('name', 'twitter:image', `${siteUrl()}/images/campus-hall.jpg`)

    let link = document.querySelector<HTMLLinkElement>('link[rel="canonical"]')
    if (!link) {
      link = document.createElement('link')
      link.rel = 'canonical'
      document.head.appendChild(link)
    }
    link.href = canonical

    const existing = document.getElementById('page-jsonld')
    if (serialized) {
      const script = existing ?? document.createElement('script')
      script.id = 'page-jsonld'
      script.setAttribute('type', 'application/ld+json')
      script.textContent = serialized
      if (!existing) document.head.appendChild(script)
    } else {
      existing?.remove()
    }
  }, [canonical, description, serialized, title])

  return null
}

function setMeta(attribute: 'name' | 'property', key: string, content: string) {
  let tag = document.head.querySelector<HTMLMetaElement>(`meta[${attribute}="${key}"]`)
  if (!tag) {
    tag = document.createElement('meta')
    tag.setAttribute(attribute, key)
    document.head.appendChild(tag)
  }
  tag.content = content
}
