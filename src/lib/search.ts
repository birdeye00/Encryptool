import { tools } from '../data/tools'
import type { Tool } from '../data/tools'
import { getCategory } from '../data/categories'

export function searchTools(query: string, limit = 8): Tool[] {
  const normalized = query.trim().toLowerCase()
  if (!normalized) return []

  const terms = normalized.split(/\s+/).filter(Boolean)

  const scored = tools
    .map((tool) => {
      const name = tool.name.toLowerCase()
      const description = tool.description.toLowerCase()
      const keywords = tool.keywords.join(' ').toLowerCase()
      const categoryName = (getCategory(tool.category)?.name ?? '').toLowerCase()

      let score = 0
      for (const term of terms) {
        if (name.startsWith(term)) score += 5
        else if (name.includes(term)) score += 4
        if (keywords.includes(term)) score += 3
        if (categoryName.includes(term)) score += 2
        if (description.includes(term)) score += 1
      }

      return { tool, score }
    })
    .filter((entry) => entry.score > 0)

  scored.sort((a, b) => b.score - a.score || a.tool.name.localeCompare(b.tool.name))
  return scored.slice(0, limit).map((entry) => entry.tool)
}
