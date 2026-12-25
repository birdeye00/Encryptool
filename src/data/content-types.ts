export type ContentSection = {
  heading: string
  paragraphs: string[]
  /** Optional bullet list, rendered after the paragraphs on guide pages. */
  list?: string[]
  /** Optional comparison table, rendered after the paragraphs on guide pages. */
  table?: ComparisonTable
  /** Optional worked example, rendered after the paragraphs on guide pages. */
  example?: WorkedExample
}

export type ComparisonTable = {
  caption: string
  columns: string[]
  rows: string[][]
}

export type WorkedExample = {
  title: string
  prompt?: string
  code?: { label: string; text: string }
  steps: string[]
  result: string
}

export type GuideSource = {
  label: string
  url: string
  note: string
}

export type FaqItem = {
  q: string
  a: string
}

export type Guide = {
  /** URL segment under /guides/ */
  slug: string
  title: string
  /** Roughly 60 characters, unique across the site. */
  seoTitle: string
  /** Roughly 155 characters. */
  description: string
  keywords: string[]
  datePublished: string
  /** Set only when the guide content changes materially. */
  dateModified?: string
  readMinutes: number
  intro: string
  sections: ContentSection[]
  takeaway: string
  /** Primary sources cited in the guide. */
  sources?: GuideSource[]
  /** Slugs of related guides. */
  relatedGuides: string[]
}

export type ToolContent = {
  /** Roughly 60 characters, unique across the site. */
  seoTitle: string
  /** Roughly 155 characters. */
  metaDescription: string
  keywords: string[]
  sections: ContentSection[]
  faq: FaqItem[]
  guide: Guide
}
