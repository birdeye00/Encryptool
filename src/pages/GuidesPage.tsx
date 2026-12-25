import { Link } from 'react-router-dom'
import { Icon } from '../components/Icon'
import { guides, guidePath } from '../data/content'
import { toolPath, tools } from '../data/tools'
import { breadcrumbSchema, SITE_URL, useSeo } from '../lib/seo'
import { formatDate } from '../lib/dates'

export function GuidesPage() {
  useSeo({
    title: 'Guides: Practical Cryptography & Developer Explainers',
    description:
      'Original, practical guides on hashing, AES-GCM, HMAC, JWT verification, subnetting, timestamps and more, each linked to a free browser tool you can use immediately.',
    path: '/guides',
    keywords: [
      'cryptography guides',
      'developer security guides',
      'hashing explained',
      'aes gcm guide',
      'jwt verification guide',
      'subnetting guide',
    ],
    jsonLd: [
      {
        '@type': 'CollectionPage',
        name: 'Encryptool guides',
        url: `${SITE_URL}/guides`,
        description:
          'Practical explainers on cryptography, encoding, networking and identifiers, each paired with a free browser tool.',
        isPartOf: { '@id': `${SITE_URL}/#website` },
        mainEntity: {
          '@type': 'ItemList',
          numberOfItems: guides.length,
          itemListElement: guides.map((guide, index) => ({
            '@type': 'ListItem',
            position: index + 1,
            name: guide.title,
            url: `${SITE_URL}${guidePath(guide)}`,
          })),
        },
      },
      breadcrumbSchema([
        { name: 'Home', path: '/' },
        { name: 'Guides', path: '/guides' },
      ]),
    ],
  })

  return (
    <>
      <section className="page-head">
        <div className="container">
          <div className="breadcrumbs">
            <Link to="/">Home</Link>
            <span className="sep">/</span>
            <span>Guides</span>
          </div>
          <h1 className="page-title">Guides</h1>
          <p className="page-lede">
            Short, accurate explainers on the ideas behind the tools, written to be useful before you
            paste anything into a terminal.
          </p>
          <div className="page-meta">
            <span className="badge">
              <Icon name="file" size={12} />
              {guides.length} guides
            </span>
          </div>
        </div>
      </section>

      <section className="section-tight" style={{ paddingBottom: 64 }}>
        <div className="container">
          <div className="guide-grid">
            {guides.map((guide) => {
              const tool = tools.find((entry) => entry.slug === guide.toolSlug)
              return (
                <article key={guide.slug} className="guide-card">
                  {tool ? (
                    <Link to={toolPath(tool)} className="badge">
                      <Icon name={tool.icon} size={12} />
                      {tool.name}
                    </Link>
                  ) : null}
                  <h2 className="guide-card-title">
                    <Link to={guidePath(guide)}>{guide.title}</Link>
                  </h2>
                  <p>{guide.description}</p>
                  <span className="guide-meta">
                    {guide.readMinutes} min read
                    {guide.dateModified ? ` · Updated ${formatDate(guide.dateModified)}` : ''}
                  </span>
                </article>
              )
            })}
          </div>
        </div>
      </section>
    </>
  )
}
