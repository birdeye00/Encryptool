import { useEffect, useState } from 'react'
import { Alert, CopyButton, Field, Panel, Segmented, Stat } from '../components/ui'
import { bytesToBase64, bytesToHex, getSubtle, hexToBytes, toBytes } from '../lib/crypto'

type Encoding = 'hex' | 'base64'

const hashes = ['SHA-256', 'SHA-512', 'SHA-384', 'SHA-1']

export function HmacTool() {
  const [message, setMessage] = useState('{"event":"payment.succeeded","id":"evt_123"}')
  const [secret, setSecret] = useState('whsec_example_shared_secret')
  const [hash, setHash] = useState('SHA-256')
  const [encoding, setEncoding] = useState<Encoding>('hex')
  const [signatureHex, setSignatureHex] = useState('')
  const [error, setError] = useState('')
  const [busy, setBusy] = useState(false)
  const [expected, setExpected] = useState('')

  useEffect(() => {
    let cancelled = false
    const timer = window.setTimeout(() => {
      async function sign() {
        if (!secret) {
          setSignatureHex('')
          return
        }
        try {
          setBusy(true)
          const key = await getSubtle().importKey(
            'raw',
            toBytes(secret),
            { name: 'HMAC', hash },
            false,
            ['sign'],
          )
          const signature = await getSubtle().sign('HMAC', key, toBytes(message))
          if (cancelled) return
          setSignatureHex(bytesToHex(new Uint8Array(signature)))
          setError('')
        } catch (err) {
          if (cancelled) return
          setSignatureHex('')
          setError(err instanceof Error ? err.message : 'The signature could not be computed.')
        } finally {
          if (!cancelled) setBusy(false)
        }
      }
      void sign()
    }, 200)

    return () => {
      cancelled = true
      window.clearTimeout(timer)
    }
  }, [message, secret, hash])

  const signature = signatureHex
    ? encoding === 'hex'
      ? signatureHex
      : bytesToBase64(hexToBytes(signatureHex))
    : ''

  const normalizedExpected = expected.replace(/\s+/g, '').toLowerCase()
  const matches = normalizedExpected.length > 0 && normalizedExpected === signatureHex

  return (
    <>
      <Panel title="Message" icon="file">
        <Field label="Message / payload" htmlFor="hmac-message" hint="Sign the exact bytes the receiver will verify.">
          <textarea
            id="hmac-message"
            className="textarea"
            value={message}
            spellCheck={false}
            placeholder="Paste the raw request body…"
            onChange={(event) => setMessage(event.target.value)}
          />
        </Field>

        <div className="field-row mt-2">
          <Field label="Secret key" htmlFor="hmac-secret" hint="Shared with the receiver; never use a production secret in a demo.">
            <input
              id="hmac-secret"
              className="input mono"
              type="text"
              value={secret}
              spellCheck={false}
              placeholder="Shared secret…"
              onChange={(event) => setSecret(event.target.value)}
            />
          </Field>
          <Field label="Hash function" htmlFor="hmac-hash">
            <select
              id="hmac-hash"
              className="select"
              value={hash}
              onChange={(event) => setHash(event.target.value)}
            >
              {hashes.map((option) => (
                <option key={option} value={option}>
                  {option}
                </option>
              ))}
            </select>
          </Field>
        </div>
      </Panel>

      <Panel
        title="Signature"
        icon="key"
        actions={
          <Segmented
            label="Signature encoding"
            value={encoding}
            onChange={setEncoding}
            options={[
              { value: 'hex', label: 'Hex' },
              { value: 'base64', label: 'Base64' },
            ]}
          />
        }
      >
        <div className="result" style={{ minHeight: 54 }}>
          {signature || (busy ? 'Signing…' : secret ? 'No signature yet.' : 'Enter a secret key.')}
          {signature ? (
            <div className="result-actions">
              <CopyButton value={signature} />
            </div>
          ) : null}
        </div>

        <div className="stat-grid mt-2">
          <Stat label="Algorithm" value={`HMAC-${hash.replace('SHA-', 'SHA')}`} />
          <Stat label="Signature bits" value={String(signatureHex.length * 4)} />
          <Stat label="Encoding" value={encoding} />
        </div>

        {error ? <Alert tone="error">{error}</Alert> : null}
      </Panel>

      <Panel title="Verify a signature" icon="check">
        <Field
          label="Expected signature (hex)"
          htmlFor="hmac-expected"
          hint="Spaces are ignored. Comparison uses the hex signature regardless of output encoding."
        >
          <input
            id="hmac-expected"
            className="input mono"
            value={expected}
            spellCheck={false}
            placeholder="Paste the signature from the sender…"
            onChange={(event) => setExpected(event.target.value)}
          />
        </Field>

        {matches ? (
          <Alert tone="success">The signatures match. The message and secret agree.</Alert>
        ) : normalizedExpected ? (
          <Alert tone="error">The signatures do not match. Check the secret, hash and exact message bytes.</Alert>
        ) : (
          <Alert>
            HMAC proves integrity and authenticity, not confidentiality. Anyone with the secret can produce
            the same signature.
          </Alert>
        )}
      </Panel>
    </>
  )
}
