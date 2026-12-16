import { useEffect } from 'react'

interface PageMetadataOptions {
  ogType?: string
  structuredData?: Record<string, unknown>
}

function setMetaTag(
  attributeName: 'name' | 'property',
  attributeValue: string,
  content: string,
): () => void {
  let tag = document.querySelector<HTMLMetaElement>(
    `meta[${attributeName}="${attributeValue}"]`,
  )
  let created = false
  if (!tag) {
    tag = document.createElement('meta')
    tag.setAttribute(attributeName, attributeValue)
    document.head.appendChild(tag)
    created = true
  }
  const previousContent = tag.content
  tag.content = content

  return () => {
    if (created) {
      tag.remove()
    } else {
      tag.content = previousContent
    }
  }
}

function setCanonicalLink(href: string): () => void {
  let link = document.querySelector<HTMLLinkElement>('link[rel="canonical"]')
  let created = false
  if (!link) {
    link = document.createElement('link')
    link.setAttribute('rel', 'canonical')
    document.head.appendChild(link)
    created = true
  }
  const previousHref = link.getAttribute('href')
  link.setAttribute('href', href)

  return () => {
    if (created) {
      link.remove()
    } else if (previousHref !== null) {
      link.setAttribute('href', previousHref)
    } else {
      link.removeAttribute('href')
    }
  }
}

/**
 * Updates document title, description, canonical link, Open Graph, Twitter cards, and JSON-LD structured data.
 */
export function usePageMetadata(
  title: string,
  description: string,
  options?: PageMetadataOptions,
) {
  const ogType = options?.ogType ?? 'website'
  const structuredDataJson = options?.structuredData
    ? JSON.stringify(options.structuredData)
    : undefined

  useEffect(() => {
    const previousTitle = document.title
    document.title = title

    const configuredBaseUrl = import.meta.env.VITE_SITE_URL?.trim().replace(
      /\/$/,
      '',
    )
    const baseUrl = configuredBaseUrl || window.location.origin
    const canonicalUrl = `${baseUrl}${window.location.pathname}`

    const cleanups: Array<() => void> = [
      setMetaTag('name', 'description', description),
      setMetaTag('property', 'og:title', title),
      setMetaTag('property', 'og:description', description),
      setMetaTag('property', 'og:site_name', 'RAADAIL – IT Services & Business Solutions'),
      setMetaTag('property', 'og:type', ogType),
      setMetaTag('property', 'og:url', canonicalUrl),
      setMetaTag('name', 'twitter:card', 'summary_large_image'),
      setMetaTag('name', 'twitter:title', title),
      setMetaTag('name', 'twitter:description', description),
      setCanonicalLink(canonicalUrl),
    ]

    let scriptEl: HTMLScriptElement | null = null
    if (structuredDataJson) {
      scriptEl = document.createElement('script')
      scriptEl.type = 'application/ld+json'
      scriptEl.setAttribute('data-raadail-schema', 'true')
      scriptEl.textContent = structuredDataJson
      document.head.appendChild(scriptEl)
    }

    return () => {
      document.title = previousTitle
      for (const cleanup of cleanups) {
        cleanup()
      }
      if (scriptEl) {
        scriptEl.remove()
      }
    }
  }, [title, description, ogType, structuredDataJson])
}
