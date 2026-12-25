import { useEffect, useState } from 'react'
import { Alert, CopyButton, Field, Panel, Result, Segmented, Stat } from '../components/ui'
import { adler32, crc16, crc32, formatBytes, readFileAsBytes, toBytes } from '../lib/crypto'

type Source = 'text' | 'file'

function hex(value: number, digits: number): string {
  return value.toString(16).padStart(digits, '0').toUpperCase()
}

export function ChecksumTool() {
  const [source, setSource] = useState<Source>('text')
  const [text, setText] = useState('The quick brown fox jumps over the lazy dog')
  const [file, setFile] = useState<File | null>(null)
  const [values, setValues] = useState<{ crc32: number; crc16: number; adler32: number; size: number } | null>(null)
  const [error, setError] = useState('')
  const [expected, setExpected] = useState('')

  useEffect(() => {
    let cancelled = false
    const timer = window.setTimeout(() => {
      async function run() {
        try {
          let bytes: Uint8Array
          if (source === 'file') {
            if (!file) {
              setValues(null)
              return
            }
            bytes = await readFileAsBytes(file)
          } else {
            if (!text) {
              setValues(null)
              return
            }
            bytes = toBytes(text)
          }
          if (cancelled) return
          setValues({
            crc32: crc32(bytes),
            crc16: crc16(bytes),
            adler32: adler32(bytes),
            size: bytes.length,
          })
          setError('')
        } catch (err) {
          if (cancelled) return
          setError(err instanceof Error ? err.message : 'The checksum could not be computed.')
          setValues(null)
        }
      }
      void run()
    }, 120)

    return () => {
      cancelled = true
      window.clearTimeout(timer)
    }
  }, [text, file, source])

  const normalized = expected.replace(/\s+/g, '').toLowerCase()
  const crc32Hex = values ? hex(values.crc32, 8) : ''
  const matches = normalized.length > 0 && normalized === crc32Hex.toLowerCase()

  return (
    <>
      <Panel title="Checksum input" icon="calculator">
        <Field label="Source">
          <Segmented
            label="Input source"
            value={source}
            onChange={setSource}
            options={[
              { value: 'text', label: 'Text' },
              { value: 'file', label: 'File' },
            ]}
          />
        </Field>

        {source === 'text' ? (
          <Field label="Text" htmlFor="checksum-text">
            <textarea
              id="checksum-text"
              className="textarea"
              value={text}
              spellCheck={false}
              onChange={(event) => setText(event.target.value)}
            />
          </Field>
        ) : (
          <Field label="File" htmlFor="checksum-file" hint="Read locally with the File API.">
            <input
              id="checksum-file"
              type="file"
              className="input"
              onChange={(event) => setFile(event.target.files?.[0] ?? null)}
            />
          </Field>
        )}

        {file && source === 'file' ? (
          <Alert>
            {file.name} · {formatBytes(file.size)}
          </Alert>
        ) : null}

        {error ? <Alert tone="error">{error}</Alert> : null}
      </Panel>

      <Panel title="Checksums" icon="hash">
        {values ? (
          <>
            <div className="stat-grid">
              <Stat label="CRC-32 (hex)" value={crc32Hex} />
              <Stat label="CRC-32 (decimal)" value={String(values.crc32)} />
              <Stat label="CRC-16/CCITT-FALSE" value={hex(values.crc16, 4)} />
              <Stat label="Adler-32" value={hex(values.adler32, 8)} />
              <Stat label="Input size" value={`${values.size} bytes`} />
              <Stat label="CRC-32 bits" value="32" />
            </div>

            <div style={{ marginTop: 14 }}>
              <Field label="CRC-32 value" actions={<CopyButton value={crc32Hex} />}>
                <Result value={crc32Hex} />
              </Field>
            </div>
          </>
        ) : (
          <div className="empty-state">Enter text or choose a file to compute checksums.</div>
        )}
      </Panel>

      <Panel title="Verify a CRC-32" icon="check">
        <Field label="Expected CRC-32 (hex)" htmlFor="checksum-expected">
          <input
            id="checksum-expected"
            className="input mono"
            value={expected}
            spellCheck={false}
            placeholder="e.g. 414FA339"
            onChange={(event) => setExpected(event.target.value)}
          />
        </Field>
        {matches ? (
          <Alert tone="success">The CRC-32 matches the expected value.</Alert>
        ) : normalized ? (
          <Alert tone="error">The CRC-32 does not match.</Alert>
        ) : (
          <Alert>
            CRC-32 confirms integrity against accidents, not attackers. Use a cryptographic hash or HMAC
            if tampering is a concern.
          </Alert>
        )}
      </Panel>
    </>
  )
}
