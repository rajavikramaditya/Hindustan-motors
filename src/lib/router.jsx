import { useEffect, useState } from 'react'

// Tiny History-API router (/models/chetak) — real URLs so Google can index every
// page. "/#services" = home page + scroll to a section. Old "#/models/chetak"
// links still work: they are rewritten to the clean URL on first load.
const NAV_EVENT = 'hm:navigate'

function migrateLegacyHash() {
  const { hash } = window.location
  if (hash.startsWith('#/')) {
    const [path, section] = hash.slice(1).split('#')
    window.history.replaceState(null, '', path + (section ? `#${section}` : ''))
  }
}

function parse() {
  const path = window.location.pathname.replace(/\/+$/, '') || '/'
  const section = window.location.hash.replace(/^#/, '') || null
  return { path, section }
}

export function useRoute() {
  const [route, setRoute] = useState(() => {
    migrateLegacyHash()
    return parse()
  })

  useEffect(() => {
    const onChange = () => setRoute(parse())
    window.addEventListener('popstate', onChange)
    window.addEventListener(NAV_EVENT, onChange)
    return () => {
      window.removeEventListener('popstate', onChange)
      window.removeEventListener(NAV_EVENT, onChange)
    }
  }, [])

  useEffect(() => {
    if (route.section) {
      const t = setTimeout(() => {
        document.getElementById(route.section)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
      }, 60)
      return () => clearTimeout(t)
    }
    window.scrollTo({ top: 0 })
  }, [route.path, route.section])

  return route
}

export function Link({ to, children, onClick, ...props }) {
  const handleClick = (event) => {
    onClick?.(event)
    if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return
    event.preventDefault()
    if (`${window.location.pathname}${window.location.hash}` !== to) {
      window.history.pushState(null, '', to)
      window.dispatchEvent(new Event(NAV_EVENT))
    } else {
      // already on this exact URL: just scroll (to the section, or to the top)
      const section = to.split('#')[1]
      if (section) document.getElementById(section)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
      else window.scrollTo({ top: 0, behavior: 'smooth' })
    }
  }
  return (
    <a href={to} onClick={handleClick} {...props}>
      {children}
    </a>
  )
}
