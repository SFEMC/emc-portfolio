import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'

const SITE = 'https://www.eddystonemersey.com'

function setMeta(selector: string, attr: 'name' | 'property', key: string, value: string) {
  let el = document.head.querySelector<HTMLMetaElement>(selector)
  if (!el) {
    el = document.createElement('meta')
    el.setAttribute(attr, key)
    document.head.appendChild(el)
  }
  const previous = el.content
  el.content = value
  return previous
}

/**
 * Sets the document title, meta description, canonical URL and Open Graph
 * title, description and URL while the calling page is mounted, then restores
 * the previous values on unmount.
 */
export function usePageMeta(title: string, description: string) {
  const { pathname } = useLocation()

  useEffect(() => {
    const url = SITE + (pathname === '/' ? '/' : pathname.replace(/\/$/, ''))
    const previousTitle = document.title
    document.title = title

    const prevDesc = setMeta('meta[name="description"]', 'name', 'description', description)
    const prevOgTitle = setMeta('meta[property="og:title"]', 'property', 'og:title', title)
    const prevOgDesc = setMeta('meta[property="og:description"]', 'property', 'og:description', description)
    const prevOgUrl = setMeta('meta[property="og:url"]', 'property', 'og:url', url)

    let canonical = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]')
    const createdCanonical = !canonical
    if (!canonical) {
      canonical = document.createElement('link')
      canonical.rel = 'canonical'
      document.head.appendChild(canonical)
    }
    const prevCanonical = canonical.getAttribute('href') ?? ''
    canonical.setAttribute('href', url)

    return () => {
      // Restore only what this page still owns, so a page that has already
      // mounted and set its own values is never overwritten.
      if (document.title === title) document.title = previousTitle
      const own = (sel: string, v: string) => document.head.querySelector<HTMLMetaElement>(sel)?.content === v
      if (own('meta[name="description"]', description)) setMeta('meta[name="description"]', 'name', 'description', prevDesc)
      if (own('meta[property="og:title"]', title)) setMeta('meta[property="og:title"]', 'property', 'og:title', prevOgTitle)
      if (own('meta[property="og:description"]', description)) setMeta('meta[property="og:description"]', 'property', 'og:description', prevOgDesc)
      if (own('meta[property="og:url"]', url)) setMeta('meta[property="og:url"]', 'property', 'og:url', prevOgUrl)
      if (canonical && canonical.getAttribute('href') === url) {
        if (createdCanonical || !prevCanonical) canonical.remove()
        else canonical.setAttribute('href', prevCanonical)
      }
    }
  }, [title, description, pathname])
}
