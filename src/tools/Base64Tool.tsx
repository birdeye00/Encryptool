import { useMemo, useState } from 'react'
import { Alert, Button, Checkbox, CopyButton, Field, Panel, Result, Segmented } from '../components/ui'
import { decodeBase64, encodeBase64 } from '../lib/crypto'

type Mode = 'encode' | 'decode'

export function Base64Tool() {
  const [mode, setMode] = useState<Mode>('encode')
  const [input, setInput] = useState('Encryptool: private by design 🔐')
  const [urlSafe, setUrlSafe] = useState(false)

  const result = useMemo(() => {
    if (!input) return { output: '', error: '' }
    try {
      if (mode === 'encode') {
        return { output: encodeBase64(input, urlSafe), error: '' }
      }
      return { output: decodeBase64(input), error: '' }
    } catch (error) {
      return { output: '', error: error instanceof Error ? error.message : 'Conversion failed.' }
    }
  }, [input, mode, urlSafe])

  return (
    <Panel
      title="Base64 converter"
      icon="code"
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
      <Field
        label={mode === 'encode' ? 'Text to encode' : 'Base64 to decode'}
        htmlFor="base64-input"
        hint={`${input.length} characters in · ${result.output.length} characters out`}
      >
        <textarea
          id="base64-input"
          className="textarea"
          spellCheck={false}
          value={input}
          placeholder={mode === 'encode' ? 'Type or paste plain text…' : 'Type or paste Base64…'}
          onChange={(event) => setInput(event.target.value)}
        />
      </Field>

      {mode === 'encode' ? (
        <div className="mt-2">
          <Checkbox
            checked={urlSafe}
            onChange={setUrlSafe}
            label="URL-safe alphabet (uses - and _ and removes padding)"
          />
        </div>
      ) : null}

      <div className="mt-2">
        <Field label="Output" actions={<CopyButton value={result.output} />}>
          <Result
            value={result.output}
            placeholder={mode === 'encode' ? 'Encoded Base64 will appear here.' : 'Decoded text will appear here.'}
          />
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
