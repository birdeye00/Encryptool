import { Link, useParams } from 'react-router-dom'
import { AuthorByline } from '../components/AuthorByline'
import { Icon } from '../components/Icon'
import { CodeSnippets } from '../components/CodeSnippets'
import { ToolMount } from '../components/ToolMount'
import { getCategory } from '../data/categories'
import { getToolContent, guideForTool, guidePath } from '../data/content'
import { landingPagesForTool } from '../data/longtail'
import { snippets } from '../data/snippets'
import { getTool, toolPath, tools } from '../data/tools'
import { formatDate } from '../lib/dates'
import {
  breadcrumbSchema,
  faqSchema,
  useSeo,
  webApplicationSchema,
} from '../lib/seo'
import { toolComponents } from '../tools/registry'
import { NotFoundPage } from './NotFoundPage'

export function ToolPage() {
  const { category: categoryId, slug } = useParams()
  const tool = getTool(categoryId, slug)

  if (!tool) return <NotFoundPage />

  return <ToolContent tool={tool} />
}

function ToolContent({ tool }: { tool: NonNullable<ReturnType<typeof getTool>> }) {
  const category = getCategory(tool.category)!
  const ToolComponent = toolComponents[tool.slug]
  const content = getToolContent(tool.slug)
  const snippet = snippets[tool.slug]
  const landing = landingPagesForTool(tool.slug)
  const guide = guideForTool(tool.slug)
  const related = tools
    .filter((entry) => entry.category === tool.category && entry.slug !== tool.slug)
    .slice(0, 4)
  const url = toolPath(tool)
  const title = content?.seoTitle ?? `${tool.name}: Free Online Tool | Encryptool`
  const description = content?.metaDescription ?? tool.description
  const keywords = Array.from(
    new Set([
      ...tool.keywords,
      ...(content?.keywords ?? []),
      `${tool.name.toLowerCase()} online`,
      `free ${tool.name.toLowerCase()}`,
      'encryptool',
    ]),
  )

  useSeo({
    title,
    description,
    path: url,
    keywords,
    type: 'article',
    jsonLd: [
      webApplicationSchema({
        name: tool.name,
        description,
        path: url,
        category: category.name,
        features: tool.features,
        dateModified: tool.reviewed,
      }),
      ...(content?.faq.length ? [faqSchema(content.faq)] : []),
      breadcrumbSchema([
        { name: 'Home', path: '/' },
        { name: 'All tools', path: '/tools' },
        { name: category.shortName, path: `/tools/${category.id}` },
        { name: tool.name, path: url },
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
            <Link to={`/tools/${category.id}`}>{category.shortName}</Link>
            <span className="sep">/</span>
            <span>{tool.name}</span>
          </div>
          <h1 className="page-title">{tool.name}</h1>
          <p className="page-lede">{tool.description}</p>
          <div className="page-meta">
            <Link to={`/tools/${category.id}`} className="badge">
              <Icon name={category.icon} size={12} />
              {category.shortName}
            </Link>
            <span className="badge badge-neutral">
              <Icon name="shield-check" size={12} />
              Client-side
            </span>
            <span className="badge badge-neutral">
              <Icon name="clock" size={12} />
              Last reviewed: {formatDate(tool.reviewed)}
            </span>
          </div>
        </div>
      </section>

      <div className="container">
        <AuthorByline />
      </div>

      <div className="container">
        <div className="tool-layout">
          <div className="tool-main">
            {ToolComponent ? (
              <ToolMount label={tool.name}>
                <ToolComponent />
              </ToolMount>
            ) : (
              <div className="panel">
                <div className="panel-body">This tool is unavailable.</div>
              </div>
            )}

            <section className="panel">
              <div className="panel-body">
                <h2 className="panel-title" style={{ marginBottom: 12 }}>
                  <Icon name="info" size={16} />
                  About {tool.name}
                </h2>
                {tool.about.map((paragraph) => (
                  <p key={paragraph.slice(0, 24)} className="tool-copy">
                    {paragraph}
                  </p>
                ))}

                {content?.sections.map((section) => (
                  <div key={section.heading} className="tool-copy-block">
                    <h3>{section.heading}</h3>
                    {section.paragraphs.map((paragraph) => (
                      <p key={paragraph.slice(0, 32)} className="tool-copy">
                        {paragraph}
                      </p>
                    ))}
                  </div>
                ))}
              </div>
            </section>

            {content?.faq.length ? (
              <section className="panel" aria-labelledby="tool-faq">
                <div className="panel-body">
                  <h2 className="panel-title" id="tool-faq" style={{ marginBottom: 12 }}>
                    <Icon name="info" size={16} />
                    {tool.name} FAQ
                  </h2>
                  <div className="faq-list">
                    {content.faq.map((item) => (
                      <details key={item.q} className="faq-item">
                        <summary>{item.q}</summary>
                        <p>{item.a}</p>
                      </details>
                    ))}
                  </div>
                </div>
              </section>
            ) : null}

            {snippet ? <CodeSnippets title={`${tool.name} code snippets`} snippets={snippet} /> : null}

            {guide ? (
              <section className="panel">
                <div className="panel-body guide-teaser">
                  <div>
                    <span className="eyebrow eyebrow-muted">Guide</span>
                    <h2 className="guide-teaser-title">
                      <Link to={guidePath(guide)}>{guide.title}</Link>
                    </h2>
                    <p className="tool-copy">{guide.description}</p>
                  </div>
                  <Link to={guidePath(guide)} className="btn btn-ghost">
                    Read the guide
                    <Icon name="arrow-right" size={14} />
                  </Link>
                </div>
              </section>
            ) : null}
          </div>

          <aside className="tool-aside">
            <div className="side-card">
              <h3>What it does</h3>
              <ul className="side-list">
                {tool.features.map((feature) => (
                  <li key={feature}>
                    <Icon name="check" size={14} />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
            </div>

            {landing.length > 0 ? (
              <div className="side-card">
                <h3>Related pages</h3>
                <ul className="side-links">
                  {landing.map((page) => (
                    <li key={page.slug}>
                      <Link to={`/${page.slug}`}>
                        <span>{page.h1}</span>
                        <Icon name="arrow-right" size={13} />
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ) : null}

            {related.length > 0 ? (
              <div className="side-card">
                <h3>Related tools</h3>
                <ul className="side-links">
                  {related.map((entry) => (
                    <li key={entry.slug}>
                      <Link to={toolPath(entry)}>
                        <span>{entry.name}</span>
                        <Icon name="arrow-right" size={13} />
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ) : null}

            <div className="side-card">
              <h3>More reading</h3>
              <ul className="side-links">
                {guide ? (
                  <li>
                    <Link to={guidePath(guide)}>
                      <span>{guide.title}</span>
                      <Icon name="arrow-right" size={13} />
                    </Link>
                  </li>
                ) : null}
                <li>
                  <Link to="/guides">
                    <span>All guides</span>
                    <Icon name="arrow-right" size={13} />
                  </Link>
                </li>
                <li>
                  <Link to={`/tools/${category.id}`}>
                    <span>All {category.shortName.toLowerCase()} tools</span>
                    <Icon name="arrow-right" size={13} />
                  </Link>
                </li>
              </ul>
            </div>
          </aside>
        </div>
      </div>
    </>
  )
}
