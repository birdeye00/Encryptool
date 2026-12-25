import type { Guide, ToolContent } from './content-types'
import { cryptographyContent } from './content/cryptography'
import { encodingContent } from './content/encoding'
import { networkingContent } from './content/networking'
import { generatorsContent } from './content/generators'
import { tools } from './tools'

export const toolContent: Record<string, ToolContent> = {
  ...cryptographyContent,
  ...encodingContent,
  ...networkingContent,
  ...generatorsContent,
}

export type GuideWithTool = Guide & { toolSlug: string; toolName: string }

export const guides: GuideWithTool[] = Object.entries(toolContent).map(([toolSlug, content]) => ({
  ...content.guide,
  toolSlug,
  toolName: tools.find((tool) => tool.slug === toolSlug)?.name ?? 'Encryptool',
}))

export function getToolContent(slug: string | undefined): ToolContent | undefined {
  return slug ? toolContent[slug] : undefined
}

export function getGuide(slug: string | undefined): GuideWithTool | undefined {
  return slug ? guides.find((guide) => guide.slug === slug) : undefined
}

export function guidePath(guide: Pick<Guide, 'slug'>): string {
  return `/guides/${guide.slug}`
}

export function guideForTool(toolSlug: string): GuideWithTool | undefined {
  return guides.find((guide) => guide.toolSlug === toolSlug)
}
