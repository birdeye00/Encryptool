import { Link, useParams } from 'react-router-dom'
import { AuthorByline } from '../components/AuthorByline'
import { Icon } from '../components/Icon'
import { CopyButton } from '../components/ui'
import { getGuide, guidePath, guides } from '../data/content'
import { getCategory } from '../data/categories'
import { toolPath, tools } from '../data/tools'
import { articleSchema, breadcrumbSchema, useSeo } from '../lib/seo'
import { formatDate } from '../lib/dates'
import { NotFoundPage } from './NotFoundPage'

const LONG_HEX = /(\b[a-f0-9]{32,}\b)/gi

type ExampleChunk =
  | { type: 'text'; text: string }
  | { type: 'value'; text: string; trailing?: string }

/** Renders a step or result, turning long hex values into scrollable, copyable blocks. */
function ExampleText({ text }: { text: string }) {
  const parts = text.split(LONG_HEX)
  const chunks: ExampleChunk[] = []
  for (let index = 0; index < parts.length; index += 1) {
    if (index % 2 === 1) {
      chunks.push({ type: 'value', text: parts[index] })
      continue
    }
    let segment = parts[index]
    const previous = chunks[chunks.length - 1]
    if (previous?.type === 'value') {
      const punctuation = segment.match(/^([.,;:)]+)/)
      if (punctuation) {
        previous.trailing = punctuation[1]
        segment = segment.slice(punctuation[1].length).replace(/^\s+/, '')
      }
    }
    if (segment) chunks.push({ type: 'text', text: segment })
  }
  return (
    <>
      {chunks.map((chunk, index) =>
        chunk.type === 'value' ? (
          <span className="example-value" key={index}>
            <code>{chunk.text}</code>
            {chunk.trailing ? <span className="example-value-punct">{chunk.trailing}</span> : null}
            <CopyButton value={chunk.text} label="Copy" />
          </span>
        ) : (
          <span key={index}>{chunk.text}</span>
        ),
      )}
    </>
  )
}

export function GuidePage() {
  const { slug } = useParams()
  const guide = getGuide(slug)

  if (!guide) return <NotFoundPage />

  return <GuideArticle guide={guide} />
}

function GuideArticle({ guide }: { guide: NonNullable<ReturnType<typeof getGuide>> }) {
  const tool = tools.find((entry) => entry.slug === guide.toolSlug)
  const toolCategory = tool ? getCategory(tool.category) : undefined
  const path = guidePath(guide)
  const related = guide.relatedGuides
    .map((relatedSlug) => guides.find((entry) => entry.slug === relatedSlug))
    .filter((entry): entry is (typeof guides)[number] => Boolean(entry))

  useSeo({
    title: guide.seoTitle,
    description: guide.description,
    path,
    keywords: guide.keywords,
    type: 'article',
    jsonLd: [
      articleSchema({
        title: guide.title,
        description: guide.description,
        path,
        datePublished: guide.datePublished,
        dateModified: guide.dateModified ?? guide.datePublished,
        citations: guide.sources?.map((source) => source.url),
        keywords: guide.keywords,
      }),
      breadcrumbSchema([
        { name: 'Home', path: '/' },
        { name: 'Guides', path: '/guides' },
        { name: guide.title, path },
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
            <Link to="/guides">Guides</Link>
            <span className="sep">/</span>
            <span>{guide.title}</span>
          </div>
          <h1 className="page-title">{guide.title}</h1>
          <p className="page-lede">{guide.description}</p>
          <div className="page-meta">
            <span className="badge">
              <Icon name="clock" size={12} />
              {guide.readMinutes} min read
            </span>
            <span className="badge badge-neutral">
              <Icon name="clock" size={12} />
              Published: {formatDate(guide.datePublished)}
            </span>
            {guide.dateModified ? (
              <span className="badge badge-neutral">
                <Icon name="clock" size={12} />
                Updated: {formatDate(guide.dateModified)}
              </span>
            ) : null}
          </div>
        </div>
      </section>

      <div className="container">
        <AuthorByline nameOnly />
      </div>

      <div className="container">
        <div className="article-layout">
          <article className="article-body">
            <p className="article-lede">{guide.intro}</p>

            {guide.sections.map((section) => (
              <section key={section.heading}>
                <h2>{section.heading}</h2>
                {section.paragraphs.map((paragraph) => (
                  <p key={paragraph.slice(0, 32)}>{paragraph}</p>
                ))}
                {section.list && section.list.length > 0 ? (
                  <ul className="article-list">
                    {section.list.map((item) => (
                      <li key={item.slice(0, 32)}>{item}</li>
                    ))}
                  </ul>
                ) : null}
                {section.table ? (
                  <figure className="article-figure">
                    <figcaption className="article-table-caption">{section.table.caption}</figcaption>
                    <div className="vector-scroll">
                      <table className="vector-table article-table">
                        <thead>
                          <tr>
                            {section.table.columns.map((column) => (
                              <th key={column} scope="col">
                                {column}
                              </th>
                            ))}
                          </tr>
                        </thead>
                        <tbody>
                          {section.table.rows.map((row) => (
                            <tr key={row.join('|')}>
                              {row.map((cell, cellIndex) =>
                                cellIndex === 0 ? (
                                  <th key={cellIndex} scope="row">
                                    {cell}
                                  </th>
                                ) : (
                                  <td key={cellIndex} data-label={section.table?.columns[cellIndex]}>
                                    {cell}
                                  </td>
                                ),
                              )}
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </figure>
                ) : null}
                {section.example ? (
                  <div className="article-example">
                    <h3>{section.example.title}</h3>
                    {section.example.prompt ? <p>{section.example.prompt}</p> : null}
                    {section.example.code ? (
                      <div className="article-code">
                        <div className="article-code-head">
                          <span className="article-code-label">{section.example.code.label}</span>
                          <CopyButton value={section.example.code.text} label="Copy code" />
                        </div>
                        <pre className="code-block">
                          <code>{section.example.code.text}</code>
                        </pre>
                      </div>
                    ) : null}
                    <ol>
                      {section.example.steps.map((step) => (
                        <li key={step.slice(0, 32)}>
                          <ExampleText text={step} />
                        </li>
                      ))}
                    </ol>
                    <p className="article-example-result">
                      <ExampleText text={section.example.result} />
                    </p>
                  </div>
                ) : null}
              </section>
            ))}

            <aside className="article-takeaway">
              <h2>Takeaway</h2>
              <p>{guide.takeaway}</p>
            </aside>

            {guide.sources && guide.sources.length > 0 ? (
              <section className="article-sources">
                <h2>Primary sources</h2>
                <ul>
                  {guide.sources.map((source) => (
                    <li key={source.url}>
                      <a href={source.url} target="_blank" rel="noopener noreferrer">
                        {source.label}
                      </a>{' '}
                      · {source.note}
                    </li>
                  ))}
                </ul>
              </section>
            ) : null}

            {tool ? (
              <div className="article-cta">
                <div>
                  <h2>Try it in the {tool.name}</h2>
                  <p>{tool.description}</p>
                </div>
                <Link to={toolPath(tool)} className="btn btn-primary">
                  Open {tool.name}
                  <Icon name="arrow-right" size={14} />
                </Link>
              </div>
            ) : null}
          </article>

          <aside className="tool-aside">
            {tool ? (
              <div className="side-card">
                <h3>Tool used here</h3>
                <ul className="side-links">
                  <li>
                    <Link to={toolPath(tool)}>
                      <span>{tool.name}</span>
                      <Icon name="arrow-right" size={13} />
                    </Link>
                  </li>
                  {toolCategory ? (
                    <li>
                      <Link to={`/tools/${toolCategory.id}`}>
                        <span>{toolCategory.shortName} tools</span>
                        <Icon name="arrow-right" size={13} />
                      </Link>
                    </li>
                  ) : null}
                </ul>
              </div>
            ) : null}

            {related.length > 0 ? (
              <div className="side-card">
                <h3>Related guides</h3>
                <ul className="side-links">
                  {related.map((entry) => (
                    <li key={entry.slug}>
                      <Link to={guidePath(entry)}>
                        <span>{entry.title}</span>
                        <Icon name="arrow-right" size={13} />
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ) : null}

            <div className="side-card">
              <h3>All guides</h3>
              <ul className="side-links">
                <li>
                  <Link to="/guides">
                    <span>Browse every guide</span>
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
