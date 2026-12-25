import { useEffect, useState } from 'react'
import { md5 } from '@noble/hashes/legacy.js'
import { sha3_256, sha3_512 } from '@noble/hashes/sha3.js'
import bcrypt from 'bcryptjs'
import { Alert, Button, CopyButton, Field, Panel, Segmented, Stat } from '../components/ui'
import {
  bytesToBase64,
  bytesToHex,
  digest,
  formatBytes,
  fromBytes,
  hexToBytes,
  readFileAsBytes,
  toBytes,
} from '../lib/crypto'

type Source = 'text' | 'file'
type Encoding = 'hex' | 'base64'

const algorithms = [
  { value: 'SHA-256', label: 'SHA-256' },
  { value: 'SHA-512', label: 'SHA-512' },
  { value: 'SHA-384', label: 'SHA-384' },
  { value: 'SHA3-256', label: 'SHA3-256' },
  { value: 'SHA3-512', label: 'SHA3-512' },
  { value: 'MD5', label: 'MD5 (legacy)' },
  { value: 'SHA-1', label: 'SHA-1 (legacy)' },
  { value: 'bcrypt', label: 'bcrypt (password)' },
]

const bcryptRounds = [8, 10, 11, 12]

async function computeDigest(algorithm: string, bytes: Uint8Array<ArrayBuffer>, rounds: number): Promise<string> {
  switch (algorithm) {
    case 'MD5':
      return bytesToHex(md5(bytes))
    case 'SHA3-256':
      return bytesToHex(sha3_256(bytes))
    case 'SHA3-512':
      return bytesToHex(sha3_512(bytes))
    case 'bcrypt':
      return bcrypt.hash(fromBytes(bytes), rounds)
    default:
      return bytesToHex(await digest(algorithm, bytes))
  }
}

export function HashTool({
  defaultAlgorithm = 'SHA-256',
  defaultSource = 'text',
}: {
  defaultAlgorithm?: string
  defaultSource?: Source
} = {}) {
  const [source, setSource] = useState<Source>(defaultSource)
  const [text, setText] = useState('The quick brown fox jumps over the lazy dog')
  const [file, setFile] = useState<File | null>(null)
  const [algorithm, setAlgorithm] = useState(defaultAlgorithm)
  const [rounds, setRounds] = useState(10)
  const [encoding, setEncoding] = useState<Encoding>('hex')
  const [hashHex, setHashHex] = useState('')
  const [size, setSize] = useState(0)
  const [error, setError] = useState('')
  const [busy, setBusy] = useState(false)
  const [expected, setExpected] = useState('')

  useEffect(() => {
    let cancelled = false
    const timer = window.setTimeout(() => {
      async function run() {
        try {
          setBusy(true)
          let bytes: Uint8Array<ArrayBuffer>
          if (source === 'file') {
            if (!file) {
              setHashHex('')
              setSize(0)
              setBusy(false)
              return
            }
            bytes = await readFileAsBytes(file)
          } else {
            if (!text) {
              setHashHex('')
              setSize(0)
              setBusy(false)
              return
            }
            bytes = toBytes(text)
          }
          const result = await computeDigest(algorithm, bytes, rounds)
          if (cancelled) return
          setHashHex(result)
          setSize(bytes.length)
          setError('')
        } catch (err) {
          if (cancelled) return
          setHashHex('')
          setError(err instanceof Error ? err.message : 'The hash could not be computed.')
        } finally {
          if (!cancelled) setBusy(false)
        }
      }
      void run()
    }, 160)

    return () => {
      cancelled = true
      window.clearTimeout(timer)
    }
  }, [source, text, file, algorithm, rounds])

  const isBcrypt = algorithm === 'bcrypt'
  const output = hashHex ? (isBcrypt || encoding === 'hex' ? hashHex : bytesToBase64(hexToBytes(hashHex))) : ''
  const normalizedExpected = expected.replace(/\s+/g, '').toLowerCase()
  const matches = !isBcrypt && normalizedExpected.length > 0 && normalizedExpected === hashHex

  return (
    <>
      <Panel title="Hash input" icon="hash">
        <div className="field-row">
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
          <Field label="Algorithm" htmlFor="hash-algorithm">
            <select
              id="hash-algorithm"
              className="select"
              value={algorithm}
              onChange={(event) => setAlgorithm(event.target.value)}
            >
              {algorithms.map((option) => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              ))}
            </select>
          </Field>
          {isBcrypt ? (
            <Field label="Cost (rounds)" htmlFor="hash-rounds" hint="Each step doubles the work.">
              <select
                id="hash-rounds"
                className="select"
                value={rounds}
                onChange={(event) => setRounds(Number(event.target.value))}
              >
                {bcryptRounds.map((value) => (
                  <option key={value} value={value}>
                    {value} rounds
                  </option>
                ))}
              </select>
            </Field>
          ) : null}
        </div>

        {isBcrypt ? (
          <Alert>
            bcrypt treats the input as a password. A fresh random salt is used on every run, so the output starts
            with $2b$ and changes each time. Only the first 72 bytes are hashed.
          </Alert>
        ) : null}

        {source === 'text' ? (
          <Field
            label={isBcrypt ? 'Password to hash' : 'Text to hash'}
            htmlFor="hash-text"
            hint={`${size} bytes of UTF-8 input`}
          >
            <textarea
              id="hash-text"
              className="textarea"
              value={text}
              spellCheck={false}
              placeholder={isBcrypt ? 'Type the password to hash…' : 'Type or paste the text you want to hash…'}
              onChange={(event) => setText(event.target.value)}
            />
          </Field>
        ) : (
          <Field
            label={isBcrypt ? 'Password file' : 'File to hash'}
            htmlFor="hash-file"
            hint="The file is read locally and never uploaded."
          >
            <input
              id="hash-file"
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

      <Panel
        title="Digest"
        icon="fingerprint"
        actions={
          isBcrypt ? undefined : (
            <Segmented
              label="Output encoding"
              value={encoding}
              onChange={setEncoding}
              options={[
                { value: 'hex', label: 'Hex' },
                { value: 'base64', label: 'Base64' },
              ]}
            />
          )
        }
      >
        <div className="result" style={{ minHeight: 62 }}>
          {output || (busy ? 'Computing…' : 'Enter an input to compute a digest.')}
          {output ? (
            <div className="result-actions">
              <CopyButton value={output} />
            </div>
          ) : null}
        </div>

        <div className="stat-grid mt-2">
          <Stat label="Algorithm" value={isBcrypt ? `bcrypt (cost ${rounds})` : algorithm} />
          <Stat label="Digest bits" value={isBcrypt ? '184' : String(hashHex.length * 4)} />
          <Stat label="Input size" value={`${size} bytes`} />
          <Stat label="Encoding" value={isBcrypt ? 'Modular crypt' : encoding} />
        </div>

        {isBcrypt ? (
          <div className="mt-2">
            <Alert>
              bcrypt hashes cannot be compared as text because every run uses a new salt. Store the full $2b$ value
              and verify a candidate password with bcrypt.compare on your server.
            </Alert>
          </div>
        ) : (
          <>
            <div className="mt-2">
              <Field
                label="Verify against an expected digest"
                htmlFor="hash-expected"
                hint="Spaces are ignored. Comparison uses the hex digest regardless of output encoding."
              >
                <input
                  id="hash-expected"
                  className="input mono"
                  value={expected}
                  spellCheck={false}
                  placeholder="Paste the expected hash…"
                  onChange={(event) => setExpected(event.target.value)}
                />
              </Field>
            </div>

            {matches ? (
              <Alert tone="success">The computed digest matches the expected value.</Alert>
            ) : normalizedExpected ? (
              <Alert tone="error">The computed digest does not match the expected value.</Alert>
            ) : null}
          </>
        )}

        <div className="btn-row">
          <Button
            variant="ghost"
            icon="refresh"
            onClick={() => {
              setText('')
              setFile(null)
              setExpected('')
            }}
          >
            Clear
          </Button>
        </div>
      </Panel>
    </>
  )
}
