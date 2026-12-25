import { Route, Routes } from 'react-router-dom'
import type { ComponentType } from 'react'
import { Layout } from './components/Layout'
import { landingPages } from './data/longtail'

/** Page components injected by the client (lazy) or the prerenderer (eager). */
export type PageComponents = {
  home: ComponentType
  allTools: ComponentType
  category: ComponentType
  tool: ComponentType
  guides: ComponentType
  guide: ComponentType
  landing: ComponentType<{ slug: string }>
  about: ComponentType
  contact: ComponentType
  privacy: ComponentType
  terms: ComponentType
  testVectors: ComponentType
  notFound: ComponentType
}

export function AppRoutes({ pages }: { pages: PageComponents }) {
  const {
    home: Home,
    allTools: AllTools,
    category: Category,
    tool: Tool,
    guides: Guides,
    guide: Guide,
    landing: Landing,
    about: About,
    contact: Contact,
    privacy: Privacy,
    terms: Terms,
    testVectors: TestVectors,
    notFound: NotFound,
  } = pages

  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<Home />} />
        <Route path="tools" element={<AllTools />} />
        <Route path="tools/:category" element={<Category />} />
        <Route path="tools/:category/:slug" element={<Tool />} />
        <Route path="guides" element={<Guides />} />
        <Route path="guides/:slug" element={<Guide />} />
        {landingPages.map((page) => (
          <Route key={page.slug} path={page.slug} element={<Landing slug={page.slug} />} />
        ))}
        <Route path="about" element={<About />} />
        <Route path="contact" element={<Contact />} />
        <Route path="privacy" element={<Privacy />} />
        <Route path="terms" element={<Terms />} />
        <Route path="test-vectors" element={<TestVectors />} />
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  )
}
