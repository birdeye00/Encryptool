import { useState } from 'react'
import { CopyButton } from './ui'
import { Icon } from './Icon'
import type { Snippet } from '../data/snippets'

type Lang = 'js' | 'python' | 'cli'

const LABELS: Record<Lang, string> = {
  js: 'JavaScript',
  python: 'Python',
  cli: 'CLI',
}

const ORDER: Lang[] = ['js', 'python', 'cli']

/** Tabbed JavaScript, Python and command-line examples for a tool. */
export function CodeSnippets({ title = 'Code snippets', snippets }: { title?: string; snippets: Snippet }) {
  const [lang, setLang] = useState<Lang>('js')

  return (
    <section className="panel" aria-labelledby="code-snippets-title">
      <div className="panel-body">
        <div className="snippet-head">
          <h2 className="panel-title" id="code-snippets-title">
            <Icon name="code" size={16} />
            {title}
          </h2>
          <div className="segmented" role="group" aria-label="Snippet language">
            {ORDER.map((key) => (
              <button
                key={key}
                type="button"
                className={`seg${lang === key ? ' is-active' : ''}`}
                aria-pressed={lang === key}
                onClick={() => setLang(key)}
              >
                {LABELS[key]}
              </button>
            ))}
          </div>
        </div>
        <pre className="code-block snippet-code">
          <code>{snippets[lang]}</code>
        </pre>
        <div className="snippet-actions">
          <CopyButton value={snippets[lang]} label={`Copy ${LABELS[lang]} snippet`} />
        </div>
      </div>
    </section>
  )
}
