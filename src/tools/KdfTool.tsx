import { useState } from 'react'
import { Alert, Button, CopyButton, Field, Panel, Segmented, Stat } from '../components/ui'
import { bytesToBase64, bytesToHex, getSubtle, randomBytes, toBytes } from '../lib/crypto'

type Mode = 'PBKDF2' | 'HKDF'
type Encoding = 'hex' | 'base64'

export function KdfTool() {
  const [mode, setMode] = useState<Mode>('PBKDF2')
  const [secret, setSecret] = useState('correct horse battery staple')
  const [salt, setSalt] = useState('encryptool-demo-salt')
  const [info, setInfo] = useState('encryptool-context')
  const [iterations, setIterations] = useState(210000)
  const [hash, setHash] = useState('SHA-256')
  const [length, setLength] = useState(32)
  const [encoding, setEncoding] = useState<Encoding>('hex')
  const [derivedHex, setDerivedHex] = useState('')
  const [error, setError] = useState('')
  const [busy, setBusy] = useState(false)

  async function derive() {
    setError('')
    setDerivedHex('')
    if (!secret) {
      setError('Enter the secret or passphrase to derive from.')
      return
    }
    setBusy(true)
    try {
      const subtle = getSubtle()
      const saltBytes = toBytes(salt)
      let bits: ArrayBuffer
      if (mode === 'PBKDF2') {
        const baseKey = await subtle.importKey('raw', toBytes(secret), 'PBKDF2', false, ['deriveBits'])
        bits = await subtle.deriveBits(
          { name: 'PBKDF2', salt: saltBytes, iterations, hash },
          baseKey,
          length * 8,
        )
      } else {
        const baseKey = await subtle.importKey('raw', toBytes(secret), 'HKDF', false, ['deriveBits'])
        bits = await subtle.deriveBits(
          { name: 'HKDF', hash, salt: saltBytes, info: toBytes(info) },
          baseKey,
          length * 8,
        )
      }
      setDerivedHex(bytesToHex(new Uint8Array(bits)))
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Key derivation failed.')
    } finally {
      setBusy(false)
    }
  }

  const output = derivedHex
    ? encoding === 'hex'
      ? derivedHex
      : bytesToBase64(Uint8Array.from(derivedHex.match(/.{2}/g) ?? [], (byte) => Number.parseInt(byte, 16)))
    : ''

  return (
    <>
      <Panel
        title="Key derivation"
        icon="layers"
        actions={
          <Segmented
            label="Derivation mode"
            value={mode}
            onChange={(value) => {
              setMode(value)
              setDerivedHex('')
              setError('')
            }}
            options={[
              { value: 'PBKDF2', label: 'PBKDF2' },
              { value: 'HKDF', label: 'HKDF' },
            ]}
          />
        }
      >
        <Field
          label={mode === 'PBKDF2' ? 'Passphrase' : 'Input key material'}
          htmlFor="kdf-secret"
          hint={
            mode === 'PBKDF2'
              ? 'PBKDF2 is designed for low-entropy human secrets.'
              : 'HKDF expects high-entropy input such as a shared secret or master key.'
          }
        >
          <textarea
            id="kdf-secret"
            className="textarea"
            style={{ minHeight: 90 }}
            value={secret}
            spellCheck={false}
            onChange={(event) => setSecret(event.target.value)}
          />
        </Field>

        <Field
          label="Salt"
          htmlFor="kdf-salt"
          hint="Unique per password or context. Stored alongside the derived key."
          actions={
            <Button size="sm" variant="ghost" onClick={() => setSalt(bytesToBase64(randomBytes(16)))}>
              Random salt
            </Button>
          }
        >
          <input
            id="kdf-salt"
            className="input mono"
            value={salt}
            spellCheck={false}
            onChange={(event) => setSalt(event.target.value)}
          />
        </Field>

        <div className="field-row mt-2">
          <Field label="Hash function" htmlFor="kdf-hash">
            <select id="kdf-hash" className="select" value={hash} onChange={(event) => setHash(event.target.value)}>
              <option value="SHA-256">SHA-256</option>
              <option value="SHA-512">SHA-512</option>
              <option value="SHA-1">SHA-1 (legacy)</option>
            </select>
          </Field>
          <Field label="Output length (bytes)" htmlFor="kdf-length">
            <select
              id="kdf-length"
              className="select"
              value={length}
              onChange={(event) => setLength(Number(event.target.value))}
            >
              {[16, 24, 32, 48, 64].map((option) => (
                <option key={option} value={option}>
                  {option} bytes ({option * 8} bits)
                </option>
              ))}
            </select>
          </Field>
        </div>

        {mode === 'PBKDF2' ? (
          <Field label="Iterations" htmlFor="kdf-iterations" hint="Higher is slower to crack but slower to derive.">
            <select
              id="kdf-iterations"
              className="select"
              value={iterations}
              onChange={(event) => setIterations(Number(event.target.value))}
            >
              {[100000, 210000, 310000, 600000].map((option) => (
                <option key={option} value={option}>
                  {option.toLocaleString()}
                </option>
              ))}
            </select>
          </Field>
        ) : (
          <Field label="Info / context" htmlFor="kdf-info" hint="Binds the derived key to a purpose. Optional but recommended.">
            <input
              id="kdf-info"
              className="input mono"
              value={info}
              spellCheck={false}
              onChange={(event) => setInfo(event.target.value)}
            />
          </Field>
        )}

        <div className="btn-row">
          <Button variant="primary" icon="key" onClick={() => void derive()} disabled={busy}>
            {busy ? 'Deriving…' : 'Derive key'}
          </Button>
        </div>

        {error ? <Alert tone="error">{error}</Alert> : null}
      </Panel>

      <Panel
        title="Derived key"
        icon="fingerprint"
        actions={
          <Segmented
            label="Output encoding"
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
          {output || 'Run a derivation to see the key material.'}
          {output ? (
            <div className="result-actions">
              <CopyButton value={output} />
            </div>
          ) : null}
        </div>

        <div className="stat-grid mt-2">
          <Stat label="Function" value={mode} />
          <Stat label="Hash" value={hash} />
          <Stat label="Output" value={`${length * 8} bits`} />
          {mode === 'PBKDF2' ? <Stat label="Iterations" value={iterations.toLocaleString()} /> : <Stat label="Info" value={info || 'Not set'} />}
        </div>

        <Alert>
          Derived keys are deterministic: the same secret, salt, parameters and length always produce the
          same bytes. Treat the output like a password and never log it in production.
        </Alert>
      </Panel>
    </>
  )
}
