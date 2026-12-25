import { lazy } from 'react'
import { Link } from 'react-router-dom'
import { AuthorByline } from '../components/AuthorByline'
import { CodeSnippets } from '../components/CodeSnippets'
import { Icon } from '../components/Icon'
import { ToolMount } from '../components/ToolMount'
import { getLandingPage } from '../data/longtail'
import type { LandingPage } from '../data/longtail'
import { toolPath, tools } from '../data/tools'
import { formatDate } from '../lib/dates'
import {
  CONTENT_UPDATED,
  breadcrumbSchema,
  faqSchema,
  useSeo,
  webApplicationSchema,
} from '../lib/seo'
import { NotFoundPage } from './NotFoundPage'

const HashTool = lazy(() => import('../tools/HashTool').then((m) => ({ default: m.HashTool })))
const HmacTool = lazy(() => import('../tools/HmacTool').then((m) => ({ default: m.HmacTool })))

function EmbeddedTool({ page }: { page: LandingPage }) {
  if (page.toolSlug === 'hmac-generator') return <HmacTool />
  return <HashTool defaultAlgorithm={page.preset?.algorithm} defaultSource={page.preset?.source} />
}

export function LongTailPage({ slug }: { slug: string }) {
  const page = getLandingPage(slug)
  if (!page) return <NotFoundPage />

  return <LandingContent page={page} />
}

function LandingContent({ page }: { page: LandingPage }) {
  const path = `/${page.slug}`
  const tool = tools.find((entry) => entry.slug === page.toolSlug)

  useSeo({
    title: page.seoTitle,
    description: page.description,
    path,
    keywords: page.keywords,
    type: 'article',
    jsonLd: [
      webApplicationSchema({
        name: page.toolName,
        description: page.description,
        path,
        category: 'Cryptography',
        features: tool?.features ?? [],
      }),
      faqSchema(page.faq),
      breadcrumbSchema([
        { name: 'Home', path: '/' },
        { name: page.h1, path },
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
            <span>{page.h1}</span>
          </div>
          <h1 className="page-title">{page.h1}</h1>
          <p className="page-lede">{page.lede}</p>
          <div className="page-meta">
            <span className="badge">
              <Icon name="zap" size={12} />
              Free tool
            </span>
            <span className="badge badge-neutral">
              <Icon name="shield-check" size={12} />
              Runs in your browser
            </span>
            <span className="badge badge-neutral">
              <Icon name="clock" size={12} />
              Last reviewed: {formatDate(CONTENT_UPDATED)}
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
            <ToolMount label={page.toolName}>
              <EmbeddedTool page={page} />
            </ToolMount>

            <section className="panel">
              <div className="panel-body">
                <h2 className="panel-title" style={{ marginBottom: 12 }}>
                  <Icon name="info" size={16} />
                  About this {page.eyebrow.toLowerCase()}
                </h2>
                {page.sections.map((section) => (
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

            <section className="panel" aria-labelledby="landing-faq">
              <div className="panel-body">
                <h2 className="panel-title" id="landing-faq" style={{ marginBottom: 12 }}>
                  <Icon name="info" size={16} />
                  Frequently asked questions
                </h2>
                <div className="faq-list">
                  {page.faq.map((item) => (
                    <details key={item.q} className="faq-item">
                      <summary>{item.q}</summary>
                      <p>{item.a}</p>
                    </details>
                  ))}
                </div>
              </div>
            </section>

            <CodeSnippets title="Code examples" snippets={page.snippets} />
          </div>

          <aside className="tool-aside">
            {tool ? (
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
            ) : null}

            {tool ? (
              <div className="side-card">
                <h3>Full tool</h3>
                <ul className="side-links">
                  <li>
                    <Link to={toolPath(tool)}>
                      <span>{tool.name}</span>
                      <Icon name="arrow-right" size={13} />
                    </Link>
                  </li>
                  <li>
                    <Link to={`/tools/${tool.category}`}>
                      <span>More {tool.category} tools</span>
                      <Icon name="arrow-right" size={13} />
                    </Link>
                  </li>
                </ul>
              </div>
            ) : null}

            <div className="side-card">
              <h3>Next steps</h3>
              <ul className="side-links">
                <li>
                  <Link to="/guides">
                    <span>All guides</span>
                    <Icon name="arrow-right" size={13} />
                  </Link>
                </li>
                <li>
                  <Link to="/tools">
                    <span>Browse all tools</span>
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
