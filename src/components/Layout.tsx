import { useEffect, useRef, useState } from 'react'
import { Link, NavLink, Outlet, useLocation } from 'react-router-dom'
import { ConsentBanner } from './ConsentBanner'
import { Icon } from './Icon'
import { Logo } from './Logo'
import { SearchDialog } from './SearchDialog'
import { useTheme } from './ThemeProvider'
import { categories } from '../data/categories'
import { tools, toolPath, totalTools } from '../data/tools'
import { trackPageView } from '../lib/analytics'

const popularSlugs = ['hash-generator', 'aes-encryption', 'base64', 'jwt-decoder', 'uuid-generator']

function ScrollToTop() {
  const { pathname } = useLocation()
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior })
  }, [pathname])
  return null
}

export function Layout() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [categoriesOpen, setCategoriesOpen] = useState(false)
  const [searchOpen, setSearchOpen] = useState(false)
  const dropdownRef = useRef<HTMLDivElement>(null)
  const { theme, toggleTheme } = useTheme()
  const location = useLocation()
  const firstPageView = useRef(true)

  useEffect(() => {
    setMenuOpen(false)
    setCategoriesOpen(false)
  }, [location.pathname])

  // gtag already records the first page view; client-side navigations need their own event.
  useEffect(() => {
    if (firstPageView.current) {
      firstPageView.current = false
      return
    }
    // Only the path is reported. Query strings can contain input, so they never leave the page.
    trackPageView(location.pathname, document.title)
  }, [location.pathname, location.search])

  useEffect(() => {
    if (!categoriesOpen) return
    function onPointerDown(event: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setCategoriesOpen(false)
      }
    }
    function onKeyDown(event: KeyboardEvent) {
      if (event.key === 'Escape') setCategoriesOpen(false)
    }
    document.addEventListener('mousedown', onPointerDown)
    document.addEventListener('keydown', onKeyDown)
    return () => {
      document.removeEventListener('mousedown', onPointerDown)
      document.removeEventListener('keydown', onKeyDown)
    }
  }, [categoriesOpen])

  useEffect(() => {
    function onKeyDown(event: KeyboardEvent) {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault()
        setSearchOpen(true)
      }
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [])

  const onCategoryPath = categories.some((category) => location.pathname.startsWith(`/tools/${category.id}`))

  const popularTools = popularSlugs
    .map((slug) => tools.find((tool) => tool.slug === slug))
    .filter((tool): tool is (typeof tools)[number] => Boolean(tool))

  return (
    <div className="app-shell">
      <ScrollToTop />
      <a href="#main" className="skip-link">
        Skip to content
      </a>

      <header className="site-header">
        <div className="container header-inner">
          <Link to="/" className="brand" aria-label="Encryptool home">
            <Logo size={32} className="brand-logo" />
            Encryptool
          </Link>

          <nav className="nav" aria-label="Primary">
            <NavLink to="/" end className={({ isActive }) => `nav-link${isActive ? ' is-active' : ''}`}>
              Home
            </NavLink>
            <NavLink to="/tools" end className={({ isActive }) => `nav-link${isActive ? ' is-active' : ''}`}>
              All tools
            </NavLink>
            <div className="nav-dropdown" ref={dropdownRef}>
              <button
                type="button"
                className={`nav-link nav-dropdown-toggle${onCategoryPath ? ' is-active' : ''}`}
                aria-expanded={categoriesOpen}
                aria-haspopup="true"
                onClick={() => setCategoriesOpen((open) => !open)}
              >
                Categories
                <Icon name="chevron-down" size={13} />
              </button>
              {categoriesOpen ? (
                <div className="nav-dropdown-menu">
                  {categories.map((category) => (
                    <NavLink
                      key={category.id}
                      to={`/tools/${category.id}`}
                      className={({ isActive }) => `nav-dropdown-item${isActive ? ' is-active' : ''}`}
                    >
                      <Icon name={category.icon} size={16} />
                      <span>
                        <strong>{category.name}</strong>
                        <small>{tools.filter((tool) => tool.category === category.id).length} tools</small>
                      </span>
                    </NavLink>
                  ))}
                </div>
              ) : null}
            </div>
            <NavLink to="/guides" className={({ isActive }) => `nav-link${isActive ? ' is-active' : ''}`}>
              Guides
            </NavLink>
            <NavLink to="/about" className={({ isActive }) => `nav-link${isActive ? ' is-active' : ''}`}>
              About
            </NavLink>
            <NavLink to="/privacy" className={({ isActive }) => `nav-link${isActive ? ' is-active' : ''}`}>
              Privacy Policy
            </NavLink>
          </nav>

          <div className="header-actions">
            <button
              type="button"
              className="search-trigger"
              onClick={() => setSearchOpen(true)}
              aria-label="Search tools"
            >
              <Icon name="search" size={15} />
              <span>Search tools</span>
              <kbd>⌘K</kbd>
            </button>
            <button
              type="button"
              className="icon-btn"
              onClick={toggleTheme}
              aria-label={theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'}
              title={theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'}
            >
              <Icon name={theme === 'dark' ? 'sun' : 'moon'} size={16} />
            </button>
            <button
              type="button"
              className="icon-btn mobile-toggle"
              onClick={() => setMenuOpen((open) => !open)}
              aria-expanded={menuOpen}
              aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            >
              <Icon name={menuOpen ? 'close' : 'menu'} size={17} />
            </button>
          </div>
        </div>

        <div className={`mobile-nav${menuOpen ? ' open' : ''}`}>
          <Link to="/">Home</Link>
          <Link to="/tools">All tools</Link>
          <Link to="/guides">Guides</Link>
          <div className="mobile-group-label">Categories</div>
          {categories.map((category) => (
            <Link key={category.id} to={`/tools/${category.id}`}>
              {category.name}
            </Link>
          ))}
          <div className="mobile-group-label">Company</div>
          <Link to="/about">About</Link>
          <Link to="/privacy">Privacy Policy</Link>
        </div>
      </header>

      <main id="main" className="main">
        <Outlet />
      </main>

      <footer className="footer">
        <div className="container">
          <div className="footer-inner">
            <div className="footer-brand">
              <Link to="/" className="brand">
                <Logo size={32} className="brand-logo" />
                Encryptool
              </Link>
              <p>
                {totalTools} focused tools for hashing, encryption, encoding, networking and generation.
                Everything runs in your browser. Nothing is uploaded.
              </p>
            </div>

            <div>
              <h4>Categories</h4>
              <ul className="footer-links">
                {categories.map((category) => (
                  <li key={category.id}>
                    <Link to={`/tools/${category.id}`}>{category.shortName}</Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h4>Popular tools</h4>
              <ul className="footer-links">
                {popularTools.map((tool) => (
                  <li key={tool.slug}>
                    <Link to={toolPath(tool)}>{tool.name}</Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h4>Encryptool</h4>
              <ul className="footer-links">
                <li>
                  <Link to="/tools">All tools</Link>
                </li>
                <li>
                  <Link to="/guides">Guides</Link>
                </li>
                <li>
                  <Link to="/about">About</Link>
                </li>
                <li>
                  <Link to="/contact">Contact</Link>
                </li>
                <li>
                  <Link to="/privacy">Privacy Policy</Link>
                </li>
                <li>
                  <Link to="/terms">Terms of Service</Link>
                </li>
                <li>
                  <Link to="/test-vectors">Test vectors</Link>
                </li>
                <li>
                  <a
                    href="https://github.com/birdeye00/Encryptool"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    GitHub repository
                  </a>
                </li>
              </ul>
            </div>
          </div>

        </div>
      </footer>

      <ConsentBanner />
      <SearchDialog open={searchOpen} onClose={() => setSearchOpen(false)} />
    </div>
  )
}
