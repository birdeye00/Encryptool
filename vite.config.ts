import { mkdirSync, writeFileSync } from 'node:fs'
import { resolve } from 'node:path'
import { defineConfig, loadEnv } from 'vite'
import type { Plugin } from 'vite'
import react from '@vitejs/plugin-react'
import { categories } from './src/data/categories'
import { guides, guidePath } from './src/data/content'
import { landingPages } from './src/data/longtail'
import { toolPath, tools } from './src/data/tools'

const SITE_URL = 'https://encryptool.online'

function escapeAttribute(value: string): string {
  return value.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;')
}

/**
 * Search Console verification and privacy-friendly analytics are opt-in through
 * environment variables, so nothing is hard-coded and no tag renders without a
 * value. Tool input is never sent to analytics: the app only reports page views.
 */
function seoPlugin(env: Record<string, string>, isSsrBuild: boolean): Plugin {
  const verification = env.VITE_GOOGLE_SITE_VERIFICATION?.trim()
  const plausibleDomain = env.VITE_PLAUSIBLE_DOMAIN?.trim()
  const plausibleSrc = env.VITE_PLAUSIBLE_SRC?.trim() || 'https://plausible.io/js/script.js'
  const umamiId = env.VITE_UMAMI_WEBSITE_ID?.trim()
  const umamiSrc = env.VITE_UMAMI_SRC?.trim()

  const tags: string[] = []
  if (verification) {
    tags.push(`<meta name="google-site-verification" content="${escapeAttribute(verification)}" />`)
  }
  if (plausibleDomain) {
    tags.push(
      `<script defer data-domain="${escapeAttribute(plausibleDomain)}" src="${escapeAttribute(plausibleSrc)}"></script>`,
    )
  }
  if (umamiId && umamiSrc) {
    tags.push(
      `<script defer src="${escapeAttribute(umamiSrc)}" data-website-id="${escapeAttribute(umamiId)}"></script>`,
    )
  }

  return {
    name: 'encryptool-seo',
    transformIndexHtml(html) {
      if (tags.length === 0) return html
      return html.replace('</head>', `    ${tags.join('\n    ')}\n  </head>`)
    },
    closeBundle() {
      if (isSsrBuild) return
      const outDir = resolve(process.cwd(), 'dist')
      const latest = (dates: string[]): string =>
        dates.reduce((newest, date) => (date > newest ? date : newest), '')
      const guideDate = (guide: (typeof guides)[number]): string => guide.dateModified ?? guide.datePublished
      const reviewed = (toolSlug: string): string => tools.find((tool) => tool.slug === toolSlug)?.reviewed ?? '2026-12-24'

      type Entry = { loc: string; lastmod: string; priority: string; changefreq: string }
      const entries: Entry[] = [
        { loc: '/', lastmod: '2026-12-25', priority: '1.0', changefreq: 'weekly' },
        { loc: '/tools', lastmod: latest(tools.map((tool) => tool.reviewed)), priority: '0.9', changefreq: 'weekly' },
        { loc: '/guides', lastmod: latest(guides.map(guideDate)), priority: '0.8', changefreq: 'weekly' },
        ...landingPages.map((page) => ({
          loc: `/${page.slug}`,
          lastmod: reviewed(page.toolSlug),
          priority: '0.9',
          changefreq: 'monthly',
        })),
        ...categories.map((category) => ({
          loc: `/tools/${category.id}`,
          lastmod: latest(
            tools.filter((tool) => tool.category === category.id).map((tool) => tool.reviewed),
          ),
          priority: '0.8',
          changefreq: 'monthly',
        })),
        ...tools.map((tool) => ({
          loc: toolPath(tool),
          lastmod: tool.reviewed,
          priority: '0.8',
          changefreq: 'monthly',
        })),
        ...guides.map((guide) => ({
          loc: guidePath(guide),
          lastmod: guideDate(guide),
          priority: '0.7',
          changefreq: 'monthly',
        })),
        { loc: '/about', lastmod: '2026-12-24', priority: '0.5', changefreq: 'yearly' },
        { loc: '/contact', lastmod: '2026-12-24', priority: '0.4', changefreq: 'yearly' },
        { loc: '/privacy', lastmod: '2026-12-24', priority: '0.4', changefreq: 'yearly' },
        { loc: '/terms', lastmod: '2026-12-24', priority: '0.3', changefreq: 'yearly' },
        { loc: '/test-vectors', lastmod: '2026-12-24', priority: '0.6', changefreq: 'monthly' },
      ]

      const seen = new Set<string>()
      const urls = entries.filter((entry) => {
        if (seen.has(entry.loc)) return false
        seen.add(entry.loc)
        return true
      })

      const sitemap = [
        '<?xml version="1.0" encoding="UTF-8"?>',
        '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
        ...urls.map(
          (entry) =>
            `  <url><loc>${SITE_URL}${entry.loc}</loc><lastmod>${entry.lastmod}</lastmod><changefreq>${entry.changefreq}</changefreq><priority>${entry.priority}</priority></url>`,
        ),
        '</urlset>',
        '',
      ].join('\n')

      const robots = [
        'User-agent: *',
        'Allow: /',
        '',
        '# Filtered tool-directory results are not content and must not be indexed.',
        'Disallow: /tools?q=',
        'Disallow: /404',
        '',
        `Sitemap: ${SITE_URL}/sitemap.xml`,
        '',
      ].join('\n')

      mkdirSync(outDir, { recursive: true })
      writeFileSync(resolve(outDir, 'sitemap.xml'), sitemap, 'utf8')
      writeFileSync(resolve(outDir, 'robots.txt'), robots, 'utf8')
    },
  }
}

export default defineConfig(({ mode, isSsrBuild }) => {
  const env = loadEnv(mode, process.cwd(), '')

  return {
    plugins: [react(), seoPlugin(env, Boolean(isSsrBuild))],
    server: {
      host: '0.0.0.0',
      port: 3000,
    },
    build: {
      outDir: 'dist',
      cssCodeSplit: true,
      reportCompressedSize: false,
      rollupOptions: {
        output: {
          manualChunks: isSsrBuild
            ? undefined
            : (id: string) => {
                if (id.includes('node_modules/react') || id.includes('node_modules/scheduler')) {
                  return 'react-vendor'
                }
                if (id.includes('node_modules/qrcode') || id.includes('node_modules/dijkstrajs')) {
                  return 'qr-vendor'
                }
                return undefined
              },
        },
      },
    },
  }
})
