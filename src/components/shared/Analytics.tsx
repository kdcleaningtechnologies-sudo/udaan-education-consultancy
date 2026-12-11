import { useEffect } from 'react'
import { useSite } from '@/lib/site'

export function Analytics() {
  const { settings } = useSite()

  useEffect(() => {
    const configured = settings.gaMeasurementId || import.meta.env.VITE_GA_MEASUREMENT_ID || ''
    if (!/^G-[A-Z0-9]+$/.test(configured)) return
    if (document.getElementById('ga-script')) return
    const loader = document.createElement('script')
    loader.id = 'ga-script'
    loader.async = true
    loader.src = `https://www.googletagmanager.com/gtag/js?id=${configured}`
    const inline = document.createElement('script')
    inline.id = 'ga-inline'
    inline.text = `window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}gtag('js', new Date());gtag('config','${configured}');`
    document.head.append(loader, inline)
  }, [settings.gaMeasurementId])

  return null
}
