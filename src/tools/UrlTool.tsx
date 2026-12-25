import { useMemo, useState } from 'react'
import { Alert, Button, Checkbox, CopyButton, Field, Panel, Result, Segmented } from '../components/ui'

type Mode = 'encode' | 'decode'
type Scope = 'component' | 'full'

export function UrlTool() {
  const [mode, setMode] = useState<Mode>('encode')
  const [scope, setScope] = useState<Scope>('full')
  const [plusAsSpace, setPlusAsSpace] = useState(true)
  const [input, setInput] = useState('https://example.com/search?q=encryption tools&lang=en')

  const result = useMemo(() => {
    if (!input) return { output: '', error: '' }
    try {
      if (mode === 'encode') {
        return {
          output: scope === 'component' ? encodeURIComponent(input) : encodeURI(input),
          error: '',
        }
      }
      // '+' means space only in application/x-www-form-urlencoded components, not in URL paths.
      const prepared = plusAsSpace && scope === 'component' ? input.replace(/\+/g, ' ') : input
      return {
        output: scope === 'component' ? decodeURIComponent(prepared) : decodeURI(prepared),
        error: '',
      }
    } catch {
      return {
        output: '',
        error: 'The input contains an invalid percent-encoding sequence (for example a lone “%”).',
      }
    }
  }, [input, mode, scope, plusAsSpace])

  return (
    <Panel
      title="URL encoder / decoder"
      icon="link"
      actions={
        <Segmented
          label="Conversion direction"
          value={mode}
          onChange={setMode}
          options={[
            { value: 'encode', label: 'Encode' },
            { value: 'decode', label: 'Decode' },
          ]}
        />
      }
    >
      <Field label="Scope" hint="Component mode escapes reserved characters such as & and =. Full-URL mode keeps the URL structure intact.">
        <Segmented
          label="Encoding scope"
          value={scope}
          onChange={setScope}
          options={[
            { value: 'component', label: 'Component / query value' },
            { value: 'full', label: 'Complete URL' },
          ]}
        />
      </Field>

      <Field
        label={mode === 'encode' ? 'Text or URL to encode' : 'Encoded URL to decode'}
        htmlFor="url-input"
        hint={`${input.length} characters in · ${result.output.length} characters out`}
      >
        <textarea
          id="url-input"
          className="textarea"
          spellCheck={false}
          value={input}
          placeholder={mode === 'encode' ? 'Type or paste a URL…' : 'Type or paste a percent-encoded URL…'}
          onChange={(event) => setInput(event.target.value)}
        />
      </Field>

      {mode === 'decode' && scope === 'component' ? (
        <div className="mt-2">
          <Checkbox checked={plusAsSpace} onChange={setPlusAsSpace} label="Treat + as a space (form encoding)" />
        </div>
      ) : null}

      <div className="mt-2">
        <Field label="Output" actions={<CopyButton value={result.output} />}>
          <Result value={result.output} placeholder={mode === 'encode' ? 'Encoded result…' : 'Decoded result…'} />
        </Field>
      </div>

      {result.error ? <Alert tone="error">{result.error}</Alert> : null}

      <div className="btn-row">
        <Button
          variant="ghost"
          icon="swap"
          disabled={!result.output}
          onClick={() => {
            setInput(result.output)
            setMode(mode === 'encode' ? 'decode' : 'encode')
          }}
        >
          Use as input
        </Button>
        <Button variant="ghost" icon="refresh" onClick={() => setInput('')}>
          Clear
        </Button>
      </div>
    </Panel>
  )
}
