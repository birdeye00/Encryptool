import { Link } from 'react-router-dom'
import { Icon } from '../components/Icon'
import { useSeo } from '../lib/seo'
import { categories } from '../data/categories'

export function NotFoundPage() {
  useSeo({
    title: 'Page not found | Encryptool',
    description: 'The page you requested could not be found. Browse the Encryptool tool directory instead.',
    path: '/404',
    noindex: true,
    keywords: ['encryptool', 'developer tools'],
  })

  return (
    <div className="container">
      <div className="prose-layout" style={{ paddingTop: 64, textAlign: 'center' }}>
        <span className="badge" style={{ marginBottom: 16 }}>
          <Icon name="alert" size={12} /> 404
        </span>
        <h1 className="page-title">We could not find that page</h1>
        <p style={{ maxWidth: 480, margin: '0 auto 24px' }}>
          The link may be outdated, or the tool may have moved. Try the full directory or jump into a
          category.
        </p>
        <div style={{ display: 'flex', gap: 8, justifyContent: 'center', flexWrap: 'wrap' }}>
          <Link to="/tools" className="btn btn-primary">
            Browse all tools
          </Link>
          <Link to="/" className="btn btn-ghost">
            Back home
          </Link>
        </div>
        <div className="contact-grid" style={{ marginTop: 40, textAlign: 'left' }}>
          {categories.map((category) => (
            <Link key={category.id} to={`/tools/${category.id}`} className="contact-card">
              <span className="contact-icon">
                <Icon name={category.icon} size={17} />
              </span>
              <h3>{category.name}</h3>
              <p>{category.description}</p>
            </Link>
          ))}
        </div>
      </div>
    </div>
  )
}
