import { useEffect } from 'react'
import { ROUTES, jsonLd, pageMeta } from '@/lib/seo'

function setMeta(attr, key, value) {
  let el = document.head.querySelector(`meta[${attr}="${key}"]`)
  if (!el) {
    el = document.createElement('meta')
    el.setAttribute(attr, key)
    document.head.appendChild(el)
  }
  el.setAttribute('content', value)
}

// Keeps <title>, description, canonical, Open Graph and JSON-LD in step with the
// current page when the visitor navigates (the first load already has them baked
// into the static HTML by scripts/prerender.mjs).
export function useSeo(path) {
  useEffect(() => {
    const meta = pageMeta(path)
    const origin = window.location.origin
    const url = origin + (path === '/' ? '/' : path)

    document.title = meta.title
    setMeta('name', 'description', meta.description)
    setMeta('property', 'og:title', meta.title)
    setMeta('property', 'og:description', meta.description)
    setMeta('property', 'og:url', url)
    setMeta('property', 'og:image', origin + meta.image)
    setMeta('name', 'twitter:title', meta.title)
    setMeta('name', 'twitter:description', meta.description)

    setMeta('name', 'robots', ROUTES.includes(path) ? 'index, follow, max-image-preview:large' : 'noindex')

    let canonical = document.head.querySelector('link[rel="canonical"]')
    if (!canonical) {
      canonical = document.createElement('link')
      canonical.rel = 'canonical'
      document.head.appendChild(canonical)
    }
    canonical.href = url

    document.head.querySelectorAll('script[data-seo]').forEach((s) => s.remove())
    jsonLd(path, origin).forEach((data) => {
      const s = document.createElement('script')
      s.type = 'application/ld+json'
      s.dataset.seo = ''
      s.textContent = JSON.stringify(data)
      document.head.appendChild(s)
    })
  }, [path])
}
