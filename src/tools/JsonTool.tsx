import { useMemo, useState } from 'react'
import { Alert, Button, Checkbox, CopyButton, Field, Panel, Segmented } from '../components/ui'

type View = 'format' | 'minify'

const sample = `{"project":"encryptool","version":2,"tools":[{"slug":"hash-generator","category":"cryptography"},{"slug":"base64","category":"encoding"}],"private":true,"stats":{"tools":17,"categories":4}}`

function describeError(message: string, input: string): string {
  const match = /position (\d+)/.exec(message)
  if (!match) return message
  const position = Number(match[1])
  const before = input.slice(0, position)
  const line = before.split('\n').length
  const column = position - before.lastIndexOf('\n')
  const base = message.replace(/\s*\(line \d+ column \d+\)/, '')
  return `${base} (line ${line}, column ${column})`
}

function sortValue(value: unknown): unknown {
  if (Array.isArray(value)) return value.map(sortValue)
  if (value && typeof value === 'object') {
    const record = value as Record<string, unknown>
    return Object.fromEntries(Object.keys(record).sort().map((key) => [key, sortValue(record[key])]))
  }
  return value
}

export function JsonTool() {
  const [input, setInput] = useState(sample)
  const [view, setView] = useState<View>('format')
  const [indent, setIndent] = useState('2')
  const [sortKeys, setSortKeys] = useState(false)

  const parsed = useMemo<{ data: unknown; error: string }>(() => {
    if (!input.trim()) return { data: undefined, error: '' }
    try {
      return { data: JSON.parse(input) as unknown, error: '' }
    } catch (error) {
      return {
        data: undefined,
        error: describeError(error instanceof Error ? error.message : 'Invalid JSON', input.trim()),
      }
    }
  }, [input])

  const output = useMemo(() => {
    if (!input.trim() || parsed.error) return ''
    try {
      const value = sortKeys ? sortValue(parsed.data) : parsed.data
      if (view === 'minify') return JSON.stringify(value)
      return JSON.stringify(value, null, indent === 'tab' ? '\t' : Number(indent))
    } catch {
      return ''
    }
  }, [input, parsed, sortKeys, view, indent])

  const size = new TextEncoder().encode(output).length
  const topLevelType = Array.isArray(parsed.data)
    ? 'array'
    : parsed.data === null
      ? 'null'
      : typeof parsed.data

  return (
    <Panel
      title="JSON formatter"
      icon="braces"
      actions={
        <Segmented
          label="Output style"
          value={view}
          onChange={setView}
          options={[
            { value: 'format', label: 'Format' },
            { value: 'minify', label: 'Minify' },
          ]}
        />
      }
    >
      <Field
        label="JSON input"
        htmlFor="json-input"
        hint="The document is validated with the native JSON parser as you type."
        actions={
          <div style={{ display: 'flex', gap: 6 }}>
            <Button size="sm" variant="ghost" onClick={() => setInput(sample)}>
              Sample
            </Button>
            <Button size="sm" variant="ghost" onClick={() => setInput('')}>
              Clear
            </Button>
          </div>
        }
      >
        <textarea
          id="json-input"
          className="textarea"
          spellCheck={false}
          style={{ minHeight: 190 }}
          value={input}
          placeholder='{"hello":"world"}'
          onChange={(event) => setInput(event.target.value)}
        />
      </Field>

      <div className="field-row mt-2">
        <Field label="Indentation">
          <select
            className="select"
            value={indent}
            disabled={view === 'minify'}
            onChange={(event) => setIndent(event.target.value)}
          >
            <option value="2">2 spaces</option>
            <option value="4">4 spaces</option>
            <option value="tab">Tab</option>
          </select>
        </Field>
        <Field label="Options">
          <div style={{ paddingTop: 8 }}>
            <Checkbox checked={sortKeys} onChange={setSortKeys} label="Sort keys alphabetically" />
          </div>
        </Field>
      </div>

      {parsed.error ? <Alert tone="error">{parsed.error}</Alert> : null}

      {!parsed.error && output ? (
        <>
          <div className="mt-2">
            <div className="field-label" style={{ marginBottom: 6 }}>
              <span>Formatted JSON</span>
              <span style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
                <span className="badge">{size} bytes</span>
                <span className="badge badge-neutral">top level: {topLevelType}</span>
              </span>
            </div>
            <pre className="code-block" style={{ maxHeight: 360 }}>
              {output}
            </pre>
            <div className="btn-row">
              <CopyButton value={output} label="Copy JSON" />
            </div>
          </div>
        </>
      ) : null}

      {!input.trim() ? <Alert>Paste a JSON document to format, minify or validate it.</Alert> : null}
    </Panel>
  )
}
