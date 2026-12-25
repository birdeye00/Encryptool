import { renderToString } from 'react-dom/server'
import { StaticRouter } from 'react-router-dom'
import { AppRoutes } from '../AppRoutes'
import type { PageComponents } from '../AppRoutes'
import { ThemeProvider } from '../components/ThemeProvider'
import { HomePage } from '../pages/HomePage'
import { AllToolsPage } from '../pages/AllToolsPage'
import { CategoryPage } from '../pages/CategoryPage'
import { ToolPage } from '../pages/ToolPage'
import { GuidesPage } from '../pages/GuidesPage'
import { GuidePage } from '../pages/GuidePage'
import { LongTailPage } from '../pages/LongTailPage'
import { AboutPage } from '../pages/AboutPage'
import { ContactPage } from '../pages/ContactPage'
import { PrivacyPage } from '../pages/PrivacyPage'
import { TermsPage } from '../pages/TermsPage'
import { TestVectorsPage } from '../pages/TestVectorsPage'
import { NotFoundPage } from '../pages/NotFoundPage'
import { categories } from '../data/categories'
import { tools, toolPath } from '../data/tools'
import { guides, guidePath } from '../data/content'
import { landingPages } from '../data/longtail'
import { beginSsrRender, collectSsrSeo, renderSeoHead } from '../lib/seo'

const pages: PageComponents = {
  home: HomePage,
  allTools: AllToolsPage,
  category: CategoryPage,
  tool: ToolPage,
  guides: GuidesPage,
  guide: GuidePage,
  landing: LongTailPage,
  about: AboutPage,
  contact: ContactPage,
  privacy: PrivacyPage,
  terms: TermsPage,
  testVectors: TestVectorsPage,
  notFound: NotFoundPage,
}

/** Every indexable route, in sitemap form (no trailing slash). */
export const routes: string[] = Array.from(
  new Set([
    '/',
    '/tools',
    '/guides',
    ...categories.map((category) => `/tools/${category.id}`),
    ...tools.map(toolPath),
    ...guides.map(guidePath),
    ...landingPages.map((page) => `/${page.slug}`),
    '/about',
    '/contact',
    '/privacy',
    '/terms',
    '/test-vectors',
  ]),
)

export function render(url: string): { html: string; head: string } {
  beginSsrRender()
  const html = renderToString(
    <StaticRouter location={url}>
      <ThemeProvider>
        <AppRoutes pages={pages} />
      </ThemeProvider>
    </StaticRouter>,
  )
  const seo = collectSsrSeo()
  return { html, head: seo ? renderSeoHead(seo) : '' }
}
