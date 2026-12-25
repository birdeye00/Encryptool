import { useEffect } from 'react'

export const SITE_URL = 'https://encryptool.online'
export const SITE_NAME = 'Encryptool'
export const OG_IMAGE = `${SITE_URL}/og-image.png`
/** Review date for the legal and information pages. */
export const STATIC_PAGE_REVIEWED = '2026-12-24'

/** Every page title ends with the same site suffix. */
export function withSiteName(title: string): string {
  const trimmed = title.trim()
  return trimmed.endsWith('| Encryptool') ? trimmed : `${trimmed} | Encryptool`
}

/** Named author shown on About, guides and in structured data. */
export const AUTHOR = {
  name: 'Noman Chaudhary',
  role: 'Founder and editor',
  url: `${SITE_URL}/about#author`,
}

const DEFAULT_KEYWORDS = [
  'free online developer tools',
  'cryptography tools',
  'encryption online',
  'hash generator',
  'base64 encoder',
  'jwt decoder',
]

type JsonLd = Record<string, unknown>

export type SeoOptions = {
  title: string
  description: string
  path?: string
  keywords?: string[]
  type?: 'website' | 'article'
  image?: string
  imageAlt?: string
  noindex?: boolean
  jsonLd?: JsonLd | JsonLd[]
}

const ROBOTS_INDEX = 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1'
const ROBOTS_NOINDEX = 'noindex, follow'
const OG_IMAGE_ALT = 'Encryptool logo and the words: free, private cryptography and developer tools'

function upsertMeta(attribute: 'name' | 'property', key: string, content: string) {
  let element = document.head.querySelector<HTMLMetaElement>(`meta[${attribute}="${key}"]`)
  if (!element) {
    element = document.createElement('meta')
    element.setAttribute(attribute, key)
    document.head.appendChild(element)
  }
  element.setAttribute('content', content)
}

function upsertLink(rel: string, href: string) {
  let element = document.head.querySelector<HTMLLinkElement>(`link[rel="${rel}"]`)
  if (!element) {
    element = document.createElement('link')
    element.setAttribute('rel', rel)
    document.head.appendChild(element)
  }
  element.setAttribute('href', href)
}

function upsertJsonLd(data: JsonLd | JsonLd[]) {
  const id = 'encryptool-page-schema'
  let script = document.getElementById(id) as HTMLScriptElement | null
  if (!script) {
    script = document.createElement('script')
    script.id = id
    script.type = 'application/ld+json'
    document.head.appendChild(script)
  }
  const payload: JsonLd = Array.isArray(data)
    ? { '@context': 'https://schema.org', '@graph': data }
    : { '@context': 'https://schema.org', ...data }
  script.textContent = JSON.stringify(payload)
  return script
}

// --- Prerender collection -------------------------------------------------
// During the build, pages render on the server. Even though effects never run
// there, useSeo records the page metadata so the prerender step can write the
// same tags into the static HTML that the browser would add after hydration.
let ssrActive = false
let ssrSeo: SeoOptions | null = null

export function beginSsrRender() {
  ssrActive = true
  ssrSeo = null
}

export function collectSsrSeo(): SeoOptions | null {
  ssrActive = false
  return ssrSeo
}

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/"/g, '&quot;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
}

/** Builds the per-page head tags that go into the prerendered HTML. */
export function renderSeoHead({
  title: rawTitle,
  description,
  path = '/',
  keywords,
  type = 'website',
  image = OG_IMAGE,
  imageAlt = OG_IMAGE_ALT,
  noindex = false,
  jsonLd,
}: SeoOptions): string {
  const title = withSiteName(rawTitle)
  const url = `${SITE_URL}${path}`
  const keywordString = (keywords && keywords.length > 0 ? keywords : DEFAULT_KEYWORDS).join(', ')
  const tags = [
    `<title>${escapeHtml(title)}</title>`,
    `<meta name="description" content="${escapeHtml(description)}" />`,
    `<meta name="keywords" content="${escapeHtml(keywordString)}" />`,
    `<meta name="author" content="${escapeHtml(AUTHOR.name)}" />`,
    `<meta name="robots" content="${noindex ? ROBOTS_NOINDEX : ROBOTS_INDEX}" />`,
    `<link rel="canonical" href="${escapeHtml(url)}" />`,
    `<meta property="og:type" content="${type}" />`,
    `<meta property="og:site_name" content="${SITE_NAME}" />`,
    `<meta property="og:locale" content="en_US" />`,
    `<meta property="og:title" content="${escapeHtml(title)}" />`,
    `<meta property="og:description" content="${escapeHtml(description)}" />`,
    `<meta property="og:url" content="${escapeHtml(url)}" />`,
    `<meta property="og:image" content="${escapeHtml(image)}" />`,
    `<meta property="og:image:type" content="image/png" />`,
    `<meta property="og:image:width" content="1200" />`,
    `<meta property="og:image:height" content="630" />`,
    `<meta property="og:image:alt" content="${escapeHtml(imageAlt)}" />`,
    `<meta name="twitter:card" content="summary_large_image" />`,
    `<meta name="twitter:title" content="${escapeHtml(title)}" />`,
    `<meta name="twitter:description" content="${escapeHtml(description)}" />`,
    `<meta name="twitter:image" content="${escapeHtml(image)}" />`,
    `<meta name="twitter:image:alt" content="${escapeHtml(imageAlt)}" />`,
  ]

  if (jsonLd) {
    const payload = Array.isArray(jsonLd)
      ? { '@context': 'https://schema.org', '@graph': jsonLd }
      : { '@context': 'https://schema.org', ...jsonLd }
    tags.push(
      `<script type="application/ld+json" id="encryptool-page-schema">${JSON.stringify(payload).replace(/</g, '\\u003c')}</script>`,
    )
  }

  return tags.join('\n    ')
}

/** BreadcrumbList JSON-LD for a page. The first item must be the home page. */
export function breadcrumbSchema(items: { name: string; path: string }[]): JsonLd {
  return {
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.name,
      item: `${SITE_URL}${item.path}`,
    })),
  }
}

/** Person markup shared by tools and guides. */
export function authorSchema(): JsonLd {
  return {
    '@type': 'Person',
    '@id': `${SITE_URL}/#author`,
    name: AUTHOR.name,
    url: AUTHOR.url,
    jobTitle: AUTHOR.role,
    worksFor: { '@id': `${SITE_URL}/#organization` },
  }
}

/** WebApplication markup for a free browser tool. Price is always 0. */
export function webApplicationSchema({
  name,
  description,
  path,
  category,
  features,
  dateModified,
}: {
  name: string
  description: string
  path: string
  category: string
  features: string[]
  dateModified: string
}): JsonLd {
  return {
    '@type': 'WebApplication',
    '@id': `${SITE_URL}${path}#app`,
    name,
    url: `${SITE_URL}${path}`,
    description,
    applicationCategory: 'UtilitiesApplication',
    applicationSubCategory: category,
    operatingSystem: 'Any (modern web browser)',
    browserRequirements: 'Requires JavaScript and the Web Crypto API',
    isAccessibleForFree: true,
    featureList: features,
    author: { '@id': `${SITE_URL}/#author` },
    dateModified,
    offers: {
      '@type': 'Offer',
      price: '0',
      priceCurrency: 'USD',
      availability: 'https://schema.org/InStock',
    },
    isPartOf: { '@id': `${SITE_URL}/#website` },
    publisher: { '@id': `${SITE_URL}/#organization` },
  }
}

/** FAQPage markup. Only pass questions that are rendered on the page. */
export function faqSchema(items: { q: string; a: string }[]): JsonLd {
  return {
    '@type': 'FAQPage',
    mainEntity: items.map((item) => ({
      '@type': 'Question',
      name: item.q,
      acceptedAnswer: { '@type': 'Answer', text: item.a },
    })),
  }
}

/** Article markup for an editorial guide. */
export function articleSchema({
  title,
  description,
  path,
  datePublished,
  dateModified,
  citations,
  keywords,
}: {
  title: string
  description: string
  path: string
  datePublished: string
  dateModified?: string
  citations?: string[]
  keywords?: string[]
}): JsonLd {
  return {
    '@type': 'Article',
    '@id': `${SITE_URL}${path}#article`,
    headline: title,
    name: title,
    description,
    url: `${SITE_URL}${path}`,
    mainEntityOfPage: { '@type': 'WebPage', '@id': `${SITE_URL}${path}` },
    datePublished,
    dateModified: dateModified ?? datePublished,
    ...(citations && citations.length > 0 ? { citation: citations } : {}),
    inLanguage: 'en',
    image: {
      '@type': 'ImageObject',
      url: OG_IMAGE,
      width: 1200,
      height: 630,
    },
    author: { '@id': `${SITE_URL}/#author` },
    publisher: { '@id': `${SITE_URL}/#organization` },
    isPartOf: { '@id': `${SITE_URL}/#website` },
    ...(keywords && keywords.length > 0 ? { keywords: keywords.join(', ') } : {}),
  }
}

export function useSeo({
  title: rawTitle,
  description,
  path = '/',
  keywords,
  type = 'website',
  image = OG_IMAGE,
  imageAlt = OG_IMAGE_ALT,
  noindex = false,
  jsonLd,
}: SeoOptions) {
  const title = withSiteName(rawTitle)
  if (ssrActive) {
    ssrSeo = { title, description, path, keywords, type, image, imageAlt, noindex, jsonLd }
  }

  const keywordString = (keywords && keywords.length > 0 ? keywords : DEFAULT_KEYWORDS).join(', ')
  const schemaString = jsonLd ? JSON.stringify(jsonLd) : ''

  useEffect(() => {
    const url = `${SITE_URL}${path}`

    document.title = title
    upsertMeta('name', 'description', description)
    upsertMeta('name', 'keywords', keywordString)
    upsertMeta('name', 'author', AUTHOR.name)
    upsertMeta('name', 'robots', noindex ? ROBOTS_NOINDEX : ROBOTS_INDEX)
    upsertLink('canonical', url)

    upsertMeta('property', 'og:title', title)
    upsertMeta('property', 'og:description', description)
    upsertMeta('property', 'og:url', url)
    upsertMeta('property', 'og:type', type)
    upsertMeta('property', 'og:site_name', SITE_NAME)
    upsertMeta('property', 'og:locale', 'en_US')
    upsertMeta('property', 'og:image', image)
    upsertMeta('property', 'og:image:type', 'image/png')
    upsertMeta('property', 'og:image:width', '1200')
    upsertMeta('property', 'og:image:height', '630')
    upsertMeta('property', 'og:image:alt', imageAlt)
    upsertMeta('name', 'twitter:card', 'summary_large_image')
    upsertMeta('name', 'twitter:title', title)
    upsertMeta('name', 'twitter:description', description)
    upsertMeta('name', 'twitter:image', image)
    upsertMeta('name', 'twitter:image:alt', imageAlt)

    const script = schemaString ? upsertJsonLd(JSON.parse(schemaString) as JsonLd | JsonLd[]) : null

    return () => {
      script?.remove()
    }
  }, [title, description, path, keywordString, type, image, imageAlt, noindex, schemaString])
}
