import { useMemo, useState } from 'react'
import { Alert, Button, CopyButton, Field, Panel, Stat } from '../components/ui'
import { base64ToBytes, bytesToBase64, fromBytes, toBytes } from '../lib/crypto'

function base64url(value: unknown): string {
  return bytesToBase64(toBytes(JSON.stringify(value)))
    .replace(/\+/g, '-')
    .replace(/\//g, '_')
    .replace(/=+$/, '')
}

function sampleToken(): string {
  const now = Math.floor(Date.now() / 1000)
  const header = { alg: 'HS256', typ: 'JWT' }
  const payload = {
    sub: '1234567890',
    name: 'Ada Lovelace',
    role: 'admin',
    iat: now - 600,
    exp: now + 3600,
  }
  return `${base64url(header)}.${base64url(payload)}.c2FtcGxlLXNpZ25hdHVyZQ`
}

function decodeSegment(segment: string): unknown {
  const text = fromBytes(base64ToBytes(segment))
  return JSON.parse(text) as unknown
}

function formatTime(value: unknown): string {
  if (typeof value !== 'number' || !Number.isFinite(value)) return String(value)
  return new Date(value * 1000).toLocaleString(undefined, {
    dateStyle: 'medium',
    timeStyle: 'medium',
  })
}

type Decoded = {
  header: Record<string, unknown>
  payload: Record<string, unknown>
  signature: string
  error: string
}

export function JwtTool() {
  const [input, setInput] = useState(sampleToken)

  const decoded = useMemo<Decoded>(() => {
    const trimmed = input.trim()
    if (!trimmed) return { header: {}, payload: {}, signature: '', error: '' }
    const parts = trimmed.split('.')
    if (parts.length < 2) {
      return { header: {}, payload: {}, signature: '', error: 'A JWT needs at least three dot-separated segments.' }
    }
    try {
      const header = decodeSegment(parts[0]) as Record<string, unknown>
      const payload = decodeSegment(parts[1]) as Record<string, unknown>
      if (!header || typeof header !== 'object' || Array.isArray(header)) {
        throw new Error('The header segment is not a JSON object.')
      }
      if (!payload || typeof payload !== 'object' || Array.isArray(payload)) {
        throw new Error('The payload segment is not a JSON object.')
      }
      return { header, payload, signature: parts[2] ?? '', error: '' }
    } catch (error) {
      return {
        header: {},
        payload: {},
        signature: '',
        error: error instanceof Error ? error.message : 'Could not decode this token.',
      }
    }
  }, [input])

  const exp = typeof decoded.payload.exp === 'number' ? decoded.payload.exp : null
  const iat = typeof decoded.payload.iat === 'number' ? decoded.payload.iat : null
  const expired = exp !== null ? exp * 1000 < Date.now() : false
  const algorithm = typeof decoded.header.alg === 'string' ? decoded.header.alg : null

  return (
    <>
      <Panel
        title="Token"
        icon="file"
        actions={
          <div style={{ display: 'flex', gap: 6 }}>
            <Button size="sm" variant="ghost" onClick={() => setInput(sampleToken())}>
              Sample
            </Button>
            <Button size="sm" variant="ghost" onClick={() => setInput('')}>
              Clear
            </Button>
          </div>
        }
      >
        <Field
          label="JWT"
          htmlFor="jwt-input"
          hint="Decoding is not verification. This tool never validates the signature."
        >
          <textarea
            id="jwt-input"
            className="textarea"
            spellCheck={false}
            value={input}
            placeholder="eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9…"
            onChange={(event) => setInput(event.target.value)}
          />
        </Field>

        {decoded.error ? <Alert tone="error">{decoded.error}</Alert> : null}
      </Panel>

      {!decoded.error && input.trim() ? (
        <>
          <Panel title="Header" icon="layers" actions={<CopyButton value={JSON.stringify(decoded.header, null, 2)} />}>
            <div className="stat-grid" style={{ marginBottom: 12 }}>
              <Stat label="Algorithm" value={algorithm ?? 'unknown'} />
              <Stat label="Type" value={String(decoded.header.typ ?? 'Not set')} />
              <Stat label="Key ID" value={String(decoded.header.kid ?? 'Not set')} />
            </div>
            <pre className="code-block">{JSON.stringify(decoded.header, null, 2)}</pre>
          </Panel>

          <Panel title="Payload" icon="braces" actions={<CopyButton value={JSON.stringify(decoded.payload, null, 2)} />}>
            <div className="stat-grid" style={{ marginBottom: 12 }}>
              <Stat label="Issuer (iss)" value={String(decoded.payload.iss ?? 'Not set')} />
              <Stat label="Subject (sub)" value={String(decoded.payload.sub ?? 'Not set')} />
              <Stat label="Audience (aud)" value={String(decoded.payload.aud ?? 'Not set')} />
              <Stat label="Issued at (iat)" value={iat !== null ? formatTime(iat) : 'Not set'} />
              <Stat label="Expires (exp)" value={exp !== null ? formatTime(exp) : 'Not set'} />
            </div>

            {exp !== null ? (
              <Alert tone={expired ? 'error' : 'success'}>
                {expired
                  ? `This token expired on ${formatTime(exp)}.`
                  : `This token is valid until ${formatTime(exp)}.`}
              </Alert>
            ) : (
              <Alert>This token has no exp claim, so it does not expire on its own.</Alert>
            )}

            {algorithm === 'none' ? (
              <Alert tone="error">
                The header declares alg “none”. Such tokens are unsigned and must never be trusted.
              </Alert>
            ) : algorithm && algorithm.startsWith('HS') ? (
              <Alert>
                {algorithm} is a symmetric algorithm. Verification requires the shared secret, which this
                tool does not handle.
              </Alert>
            ) : null}

            <pre className="code-block" style={{ marginTop: 12 }}>
              {JSON.stringify(decoded.payload, null, 2)}
            </pre>
          </Panel>

          <Panel title="Signature" icon="fingerprint">
            <p className="field-hint" style={{ marginBottom: 8 }}>
              The signature is shown as-is. Use your auth library to verify it against the issuer’s key.
            </p>
            <div className="result">
              {decoded.signature || 'No signature segment.'}
              {decoded.signature ? (
                <div className="result-actions">
                  <CopyButton value={decoded.signature} />
                </div>
              ) : null}
            </div>
          </Panel>
        </>
      ) : null}
    </>
  )
}
