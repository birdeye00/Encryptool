import { Fragment, useEffect, useMemo, useState } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import { Icon } from '../components/Icon'
import { ToolCard } from '../components/ToolCard'
import { categories, toolsHub } from '../data/categories'
import type { CategoryId } from '../data/categories'
import { tools, toolPath, totalTools } from '../data/tools'
import { breadcrumbSchema, faqSchema, SITE_URL, useSeo } from '../lib/seo'

type Filter = 'all' | CategoryId

export function AllToolsPage() {
  const [searchParams] = useSearchParams()
  const [query, setQuery] = useState('')
  const [filter, setFilter] = useState<Filter>('all')

  // Read ?q= after hydration so the prerendered directory matches the first client render.
  useEffect(() => {
    const initial = searchParams.get('q')
    if (initial) setQuery(initial)
  }, [searchParams])

  useSeo({
    title: `All ${totalTools} Free Developer Tools: Hash, AES, Base64, JWT | Encryptool`,
    description: `Browse all ${totalTools} Encryptool utilities: hash generators, AES-256 encryption, HMAC, RSA keys, Base64, JSON and JWT tools, subnet math, UUIDs, timestamps and QR codes. Free and entirely browser-based.`,
    path: '/tools',
    // Filtered directory results are user input, not indexable content.
    noindex: searchParams.has('q'),
    keywords: [
      'all developer tools',
      'free online tools list',
      'cryptography tools list',
      'encoding tools',
      'network tools',
      'browser based utilities',
    ],
    jsonLd: [
      {
        '@type': 'CollectionPage',
        name: 'All Encryptool tools',
        url: `${SITE_URL}/tools`,
        description: `The complete directory of ${totalTools} free browser-based cryptography, encoding, networking and generator tools.`,
        isPartOf: { '@id': `${SITE_URL}/#website` },
        mainEntity: {
          '@type': 'ItemList',
          numberOfItems: tools.length,
          itemListElement: tools.map((tool, index) => ({
            '@type': 'ListItem',
            position: index + 1,
            name: tool.name,
            url: `${SITE_URL}${toolPath(tool)}`,
          })),
        },
      },
      ...(toolsHub.faq.length ? [faqSchema(toolsHub.faq)] : []),
      breadcrumbSchema([
        { name: 'Home', path: '/' },
        { name: 'All tools', path: '/tools' },
      ]),
    ],
  })

  const filtered = useMemo(() => {
    const normalized = query.trim().toLowerCase()
    return tools.filter((tool) => {
      if (filter !== 'all' && tool.category !== filter) return false
      if (!normalized) return true
      return (
        tool.name.toLowerCase().includes(normalized) ||
        tool.description.toLowerCase().includes(normalized) ||
        tool.keywords.some((keyword) => keyword.includes(normalized))
      )
    })
  }, [query, filter])

  return (
    <>
      <section className="page-head">
        <div className="container">
          <div className="breadcrumbs">
            <a href="/">Home</a>
            <span className="sep">/</span>
            <span>All tools</span>
          </div>
          <h1 className="page-title">All tools</h1>
          <p className="page-lede">
            The complete Encryptool directory: {totalTools} focused utilities, all running locally in
            your browser.
          </p>
        </div>
      </section>

      <section className="section-tight">
        <div className="container">
          <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap', alignItems: 'center', marginBottom: 20 }}>
            <div className="hero-search-field" style={{ maxWidth: 380, flex: '1 1 260px', margin: 0 }}>
              <Icon name="search" size={16} />
              <input
                type="search"
                value={query}
                placeholder="Search by name or keyword…"
                aria-label="Filter tools"
                onChange={(event) => setQuery(event.target.value)}
              />
            </div>
            <div className="segmented" role="group" aria-label="Filter by category">
              <button
                type="button"
                className={`seg${filter === 'all' ? ' is-active' : ''}`}
                onClick={() => setFilter('all')}
              >
                All
              </button>
              {categories.map((category) => (
                <button
                  key={category.id}
                  type="button"
                  className={`seg${filter === category.id ? ' is-active' : ''}`}
                  onClick={() => setFilter(category.id)}
                >
                  {category.shortName}
                </button>
              ))}
            </div>
          </div>

          <p className="field-hint" style={{ marginBottom: 16 }}>
            Showing {filtered.length} of {totalTools} tools
          </p>

          {filtered.length === 0 ? (
            <div className="empty-state">
              No tools match your filters. Try a different keyword or category.
            </div>
          ) : (
            <div className="tool-grid">
              {filtered.map((tool) => (
                <ToolCard key={tool.slug} tool={tool} />
              ))}
            </div>
          )}

          <div className="prose-layout" style={{ marginTop: 48 }}>
            {toolsHub.sections.map((section) => (
              <Fragment key={section.heading}>
                <h2>{section.heading}</h2>
                {section.paragraphs.map((paragraph) => (
                  <p key={paragraph.slice(0, 32)}>{paragraph}</p>
                ))}
              </Fragment>
            ))}

            <h2>All tools: frequently asked questions</h2>
            <div className="faq-list">
              {toolsHub.faq.map((item) => (
                <details key={item.q} className="faq-item">
                  <summary>{item.q}</summary>
                  <p>{item.a}</p>
                </details>
              ))}
            </div>

            <p>
              Jump into a category: 
              {categories.map((category, index) => (
                <Fragment key={category.id}>
                  <Link to={`/tools/${category.id}`}>{category.name}</Link>
                  {index < categories.length - 1 ? ' · ' : '.'}
                </Fragment>
              ))}
            </p>
          </div>
        </div>
      </section>
    </>
  )
}
