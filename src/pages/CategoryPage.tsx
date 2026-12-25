import { Fragment } from 'react'
import { Link, useParams } from 'react-router-dom'
import { Icon } from '../components/Icon'
import { ToolCard } from '../components/ToolCard'
import { categories, getCategory } from '../data/categories'
import { getToolsByCategory, toolPath } from '../data/tools'
import { breadcrumbSchema, faqSchema, SITE_URL, useSeo } from '../lib/seo'
import { NotFoundPage } from './NotFoundPage'

export function CategoryPage() {
  const { category: categoryId } = useParams()
  const category = getCategory(categoryId)

  if (!category) return <NotFoundPage />

  return <CategoryContent categoryId={category.id} />
}

function CategoryContent({ categoryId }: { categoryId: string }) {
  const category = getCategory(categoryId)!
  const categoryTools = getToolsByCategory(categoryId)
  const path = `/tools/${category.id}`

  useSeo({
    title: `${category.name} Tools: Free & Online | Encryptool`,
    description: category.metaDescription,
    path,
    keywords: [
      `${category.shortName.toLowerCase()} tools`,
      `free online ${category.shortName.toLowerCase()} tools`,
      ...categoryTools.map((tool) => tool.name.toLowerCase()),
      ...categoryTools.flatMap((tool) => tool.keywords.slice(0, 2)),
    ],
    jsonLd: [
      {
        '@type': 'CollectionPage',
        name: `${category.name} Tools`,
        url: `${SITE_URL}${path}`,
        description: category.metaDescription,
        isPartOf: { '@id': `${SITE_URL}/#website` },
        mainEntity: {
          '@type': 'ItemList',
          numberOfItems: categoryTools.length,
          itemListElement: categoryTools.map((tool, index) => ({
            '@type': 'ListItem',
            position: index + 1,
            name: tool.name,
            url: `${SITE_URL}${toolPath(tool)}`,
          })),
        },
      },
      ...(category.faq.length ? [faqSchema(category.faq)] : []),
      breadcrumbSchema([
        { name: 'Home', path: '/' },
        { name: 'All tools', path: '/tools' },
        { name: category.name, path },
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
            <Link to="/tools">Tools</Link>
            <span className="sep">/</span>
            <span>{category.name}</span>
          </div>
          <h1 className="page-title">{category.name}</h1>
          <p className="page-lede">{category.intro}</p>
          <div className="page-meta">
            <span className="badge">
              <Icon name={category.icon} size={12} />
              {categoryTools.length} tools
            </span>
            <span className="badge badge-neutral">Runs locally</span>
          </div>
        </div>
      </section>

      <section className="section-tight" style={{ paddingBottom: 64 }}>
        <div className="container">
          <div className="tool-grid">
            {categoryTools.map((tool) => (
              <ToolCard key={tool.slug} tool={tool} />
            ))}
          </div>

          <div className="prose-layout" style={{ marginTop: 48 }}>
            {category.sections.map((section) => (
              <Fragment key={section.heading}>
                <h2>{section.heading}</h2>
                {section.paragraphs.map((paragraph) => (
                  <p key={paragraph.slice(0, 32)}>{paragraph}</p>
                ))}
              </Fragment>
            ))}

            <h2>{category.shortName} tools: frequently asked questions</h2>
            <div className="faq-list">
              {category.faq.map((item) => (
                <details key={item.q} className="faq-item">
                  <summary>{item.q}</summary>
                  <p>{item.a}</p>
                </details>
              ))}
            </div>
          </div>

          <div style={{ marginTop: 48 }}>
            <h2 className="section-title" style={{ fontSize: 20, marginBottom: 12 }}>
              Other categories
            </h2>
            <div className="category-grid">
              {categories
                .filter((other) => other.id !== category.id)
                .map((other) => (
                  <Link key={other.id} to={`/tools/${other.id}`} className="category-card">
                    <span className="category-icon">
                      <Icon name={other.icon} size={18} />
                    </span>
                    <span className="category-name">{other.name}</span>
                    <span className="category-desc">{other.description}</span>
                  </Link>
                ))}
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
