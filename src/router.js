import { useEffect, useState } from 'react'

const read = () => {
  const h = window.location.hash
  const path = h.startsWith('#/') ? h.slice(1) : '/'
  const [pathname, query = ''] = path.split('?')
  return { path: pathname || '/', params: new URLSearchParams(query), anchor: h.startsWith('#/') ? null : h.slice(1) || null }
}

export function useRoute() {
  const [route, setRoute] = useState(read)
  useEffect(() => {
    const on = () => setRoute(read())
    window.addEventListener('hashchange', on)
    return () => window.removeEventListener('hashchange', on)
  }, [])
  return route
}

export const go = path => { window.location.hash = path }

/* Smooth-scroll to a section on the landing page without changing the route */
export function scrollToId(event, id) {
  event?.preventDefault()
  document.getElementById(id)?.scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth', block: 'start' })
}
