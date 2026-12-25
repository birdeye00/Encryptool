import { AppRoutes } from './AppRoutes'
import type { PageComponents } from './AppRoutes'
import { HomePage } from './pages/HomePage'
import { AllToolsPage } from './pages/AllToolsPage'
import { CategoryPage } from './pages/CategoryPage'
import { ToolPage } from './pages/ToolPage'
import { GuidesPage } from './pages/GuidesPage'
import { GuidePage } from './pages/GuidePage'
import { LongTailPage } from './pages/LongTailPage'
import { AboutPage } from './pages/AboutPage'
import { ContactPage } from './pages/ContactPage'
import { PrivacyPage } from './pages/PrivacyPage'
import { TermsPage } from './pages/TermsPage'
import { TestVectorsPage } from './pages/TestVectorsPage'
import { NotFoundPage } from './pages/NotFoundPage'

// Pages ship with the shell so hydration renders the same tree as the
// prerendered HTML. Tools stay lazy-loaded inside ToolMount.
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

export default function App() {
  return <AppRoutes pages={pages} />
}
