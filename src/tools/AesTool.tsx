import { useState } from 'react'
import { Alert, Button, CopyButton, Field, Panel, Segmented, Stat } from '../components/ui'
import {
  base64ToBytes,
  bytesToBase64,
  formatBytes,
  fromBytes,
  getSubtle,
  randomBytes,
  readFileAsBytes,
  toBytes,
} from '../lib/crypto'
import { opensslDecrypt, opensslEncrypt } from '../lib/openssl'

type Mode = 'encrypt' | 'decrypt'
type Format = 'encryptool' | 'openssl'
type Source = 'text' | 'file'

const ITERATIONS = 210000
const GCM_SALT_LENGTH = 16
const GCM_IV_LENGTH = 12

async function deriveKey(passphrase: string, salt: Uint8Array<ArrayBuffer>): Promise<CryptoKey> {
  const subtle = getSubtle()
  const baseKey = await subtle.importKey('raw', toBytes(passphrase), 'PBKDF2', false, ['deriveKey'])
  return subtle.deriveKey(
    { name: 'PBKDF2', salt, iterations: ITERATIONS, hash: 'SHA-256' },
    baseKey,
    { name: 'AES-GCM', length: 256 },
    false,
    ['encrypt', 'decrypt'],
  )
}

function parseV1(payload: string): { salt: Uint8Array<ArrayBuffer>; iv: Uint8Array<ArrayBuffer>; ciphertext: Uint8Array<ArrayBuffer> } {
  const parts = payload.trim().split('.')
  if (parts.length !== 4 || parts[0] !== 'v1') {
    throw new Error('Expected an Encryptool payload in the form v1.salt.iv.ciphertext')
  }
  return {
    salt: base64ToBytes(parts[1]),
    iv: base64ToBytes(parts[2]),
    ciphertext: base64ToBytes(parts[3]),
  }
}

export function AesTool() {
  const [mode, setMode] = useState<Mode>('encrypt')
  const [format, setFormat] = useState<Format>('encryptool')
  const [source, setSource] = useState<Source>('text')
  const [passphrase, setPassphrase] = useState('')
  const [input, setInput] = useState('Meet me at the usual place at noon.')
  const [file, setFile] = useState<File | null>(null)
  const [output, setOutput] = useState('')
  const [outputBytes, setOutputBytes] = useState<Uint8Array | null>(null)
  const [outputName, setOutputName] = useState('')
  const [error, setError] = useState('')
  const [busy, setBusy] = useState(false)

  function resetOutput() {
    setOutput('')
    setOutputBytes(null)
    setOutputName('')
    setError('')
  }

  async function run() {
    resetOutput()
    if (!passphrase) {
      setError('Enter a passphrase to derive the encryption key.')
      return
    }
    if (source === 'text' && !input.trim()) {
      setError(mode === 'encrypt' ? 'Enter the text you want to encrypt.' : 'Paste the encrypted payload.')
      return
    }
    if (source === 'file' && !file) {
      setError('Choose a file first.')
      return
    }

    setBusy(true)
    try {
      const subtle = getSubtle()
      if (source === 'text') {
        if (format === 'encryptool') {
          if (mode === 'encrypt') {
            const salt = randomBytes(GCM_SALT_LENGTH)
            const iv = randomBytes(GCM_IV_LENGTH)
            const key = await deriveKey(passphrase, salt)
            const ciphertext = new Uint8Array(
              await subtle.encrypt({ name: 'AES-GCM', iv }, key, toBytes(input)),
            )
            setOutput(`v1.${bytesToBase64(salt)}.${bytesToBase64(iv)}.${bytesToBase64(ciphertext)}`)
          } else {
            const { salt, iv, ciphertext } = parseV1(input)
            const key = await deriveKey(passphrase, salt)
            const plaintext = await subtle.decrypt({ name: 'AES-GCM', iv }, key, ciphertext)
            setOutput(fromBytes(new Uint8Array(plaintext)))
          }
        } else if (mode === 'encrypt') {
          const payload = await opensslEncrypt(passphrase, toBytes(input))
          setOutput(bytesToBase64(payload))
        } else {
          const plaintext = await opensslDecrypt(passphrase, toBytes(input.replace(/\s+/g, '')))
          setOutput(fromBytes(plaintext))
        }
        return
      }

      // File mode: work on raw bytes and offer the result as a download.
      const bytes = await readFileAsBytes(file!)
      if (format === 'encryptool') {
        if (mode === 'encrypt') {
          const salt = randomBytes(GCM_SALT_LENGTH)
          const iv = randomBytes(GCM_IV_LENGTH)
          const key = await deriveKey(passphrase, salt)
          const ciphertext = new Uint8Array(await subtle.encrypt({ name: 'AES-GCM', iv }, key, bytes))
          setOutput(`v1.${bytesToBase64(salt)}.${bytesToBase64(iv)}.${bytesToBase64(ciphertext)}`)
          setOutputName(`${file!.name}.enc.txt`)
        } else {
          const { salt, iv, ciphertext } = parseV1(fromBytes(bytes))
          const key = await deriveKey(passphrase, salt)
          const plaintext = new Uint8Array(await subtle.decrypt({ name: 'AES-GCM', iv }, key, ciphertext))
          setOutputBytes(plaintext)
          setOutputName(`${file!.name.replace(/\.enc(\.txt)?$/i, '')}.dec`)
        }
      } else if (mode === 'encrypt') {
        setOutputBytes(await opensslEncrypt(passphrase, bytes))
        setOutputName(`${file!.name}.enc`)
      } else {
        setOutputBytes(await opensslDecrypt(passphrase, bytes))
        setOutputName(`${file!.name.replace(/\.enc$/i, '')}.dec`)
      }
    } catch (err) {
      if (mode === 'decrypt' && err instanceof DOMException) {
        setError('Decryption failed. Check the passphrase and make sure the payload was not modified.')
      } else {
        setError(err instanceof Error ? err.message : 'The operation failed.')
      }
    } finally {
      setBusy(false)
    }
  }

  function downloadOutput() {
    const blob = outputBytes
      ? new Blob([new Uint8Array(outputBytes)], { type: 'application/octet-stream' })
      : output
        ? new Blob([output], { type: 'text/plain' })
        : null
    if (!blob) return
    const url = URL.createObjectURL(blob)
    const anchor = document.createElement('a')
    anchor.href = url
    anchor.download = outputName || 'encryptool-output.txt'
    document.body.appendChild(anchor)
    anchor.click()
    anchor.remove()
    URL.revokeObjectURL(url)
  }

  const hasOutput = Boolean(output || outputBytes)
  const isOpenSsl = format === 'openssl'
  const fileHint =
    source === 'file' && file ? `${file.name} · ${formatBytes(file.size)}` : undefined

  return (
    <>
      <Panel
        title={isOpenSsl ? 'AES-256-CBC (OpenSSL)' : 'AES-256-GCM'}
        icon="lock"
        actions={
          <Segmented
            label="Operation"
            value={mode}
            onChange={(value) => {
              setMode(value)
              resetOutput()
            }}
            options={[
              { value: 'encrypt', label: 'Encrypt' },
              { value: 'decrypt', label: 'Decrypt' },
            ]}
          />
        }
      >
        <div className="field-row">
          <Field
            label="Format"
            hint={
              isOpenSsl
                ? 'Same output as openssl enc -aes-256-cbc -md sha256 -salt, with or without -a.'
                : 'Authenticated AES-256-GCM with a fresh salt and IV for every message.'
            }
          >
            <Segmented
              label="Encryption format"
              value={format}
              onChange={(value) => {
                setFormat(value)
                resetOutput()
              }}
              options={[
                { value: 'encryptool', label: 'Encryptool (GCM)' },
                { value: 'openssl', label: 'OpenSSL compatible' },
              ]}
            />
          </Field>
          <Field label="Input">
            <Segmented
              label="Input source"
              value={source}
              onChange={(value) => {
                setSource(value)
                resetOutput()
              }}
              options={[
                { value: 'text', label: 'Text' },
                { value: 'file', label: 'File' },
              ]}
            />
          </Field>
        </div>

        <Field
          label="Passphrase"
          htmlFor="aes-passphrase"
          hint={
            isOpenSsl
              ? 'The key and IV are derived with EVP_BytesToKey (SHA-256, salted). Use the same passphrase in openssl.'
              : 'The key is derived with PBKDF2-SHA256 (210,000 iterations). Use a long, unique passphrase.'
          }
        >
          <input
            id="aes-passphrase"
            className="input"
            type="password"
            value={passphrase}
            autoComplete="off"
            placeholder="Enter a passphrase…"
            onChange={(event) => setPassphrase(event.target.value)}
          />
        </Field>

        {source === 'text' ? (
          <Field
            label={mode === 'encrypt' ? 'Plaintext' : 'Encrypted payload'}
            htmlFor="aes-input"
            hint={
              mode === 'decrypt'
                ? isOpenSsl
                  ? 'Base64 output from openssl enc -a -in, or raw binary pasted as text.'
                  : 'Format: v1.salt.iv.ciphertext (Base64 segments).'
                : `${input.length} characters`
            }
          >
            <textarea
              id="aes-input"
              className="textarea"
              spellCheck={false}
              value={input}
              placeholder={
                mode === 'encrypt'
                  ? 'Text to encrypt…'
                  : isOpenSsl
                    ? 'Base64 payload starting with U2FsdGVkX1…'
                    : 'v1.…'
              }
              onChange={(event) => setInput(event.target.value)}
            />
          </Field>
        ) : (
          <Field
            label={mode === 'encrypt' ? 'File to encrypt' : 'File to decrypt'}
            htmlFor="aes-file"
            hint={fileHint ?? 'The file is read locally and never uploaded.'}
          >
            <input
              id="aes-file"
              type="file"
              className="input"
              onChange={(event) => setFile(event.target.files?.[0] ?? null)}
            />
          </Field>
        )}

        <div className="btn-row">
          <Button variant="primary" icon="lock" onClick={() => void run()} disabled={busy}>
            {busy ? 'Working…' : mode === 'encrypt' ? 'Encrypt' : 'Decrypt'}
          </Button>
          {source === 'text' ? (
            <Button
              variant="ghost"
              icon="swap"
              disabled={!output}
              onClick={() => {
                setInput(output)
                setMode(mode === 'encrypt' ? 'decrypt' : 'encrypt')
                resetOutput()
              }}
            >
              Use as input
            </Button>
          ) : null}
          <Button
            variant="ghost"
            icon="refresh"
            onClick={() => {
              setInput('')
              setFile(null)
              resetOutput()
            }}
          >
            Clear
          </Button>
        </div>

        {error ? <Alert tone="error">{error}</Alert> : null}
      </Panel>

      {hasOutput ? (
        <Panel
          title="Output"
          icon="terminal"
          actions={
            <>
              {output ? <CopyButton value={output} /> : null}
              <Button variant="ghost" size="sm" icon="download" onClick={downloadOutput}>
                Download
              </Button>
            </>
          }
        >
          {outputBytes ? (
            <div className="result" style={{ minHeight: 60 }}>
              {outputName || 'output.bin'} · {formatBytes(outputBytes.length)} ready to download
            </div>
          ) : (
            <div className="result" style={{ minHeight: 60 }}>
              {output}
              <div className="result-actions">
                <CopyButton value={output} />
              </div>
            </div>
          )}
          <div className="stat-grid mt-2">
            {isOpenSsl ? (
              <>
                <Stat label="Algorithm" value="AES-256-CBC" />
                <Stat label="Key derivation" value="EVP_BytesToKey (SHA-256)" />
                <Stat label="Header" value="Salted__ + 8-byte salt" />
                <Stat label="Output form" value={outputBytes ? 'Binary file' : 'Base64 text'} />
              </>
            ) : (
              <>
                <Stat label="Algorithm" value="AES-256-GCM" />
                <Stat label="Key derivation" value="PBKDF2-SHA256" />
                <Stat label="Iterations" value={ITERATIONS.toLocaleString()} />
                <Stat label="Salt / IV" value="128-bit / 96-bit" />
              </>
            )}
          </div>
        </Panel>
      ) : null}

      <Panel title="How this works" icon="info">
        <ul className="side-list">
          {isOpenSsl ? (
            <>
              <li>
                <span>
                  The output starts with the eight bytes Salted__ and an 8-byte random salt, followed by
                  AES-256-CBC ciphertext with PKCS#7 padding, exactly what <code>openssl enc -aes-256-cbc -md
                  sha256 -salt</code> writes.
                </span>
              </li>
              <li>
                <span>
                  Add <code>-a</code> or <code>-base64</code> to the OpenSSL command to get Base64 text for the
                  text mode here; drop it for a binary file to use with file mode.
                </span>
              </li>
              <li>
                <span>
                  The key and IV come from OpenSSL&apos;s EVP_BytesToKey with SHA-256. That is compatible with
                  OpenSSL, but it is weaker than a modern password KDF; prefer Encryptool format for new data.
                </span>
              </li>
            </>
          ) : (
            <>
              <li>
                <span>
                  A random 128-bit salt and 96-bit IV are generated for every message, so encrypting the same
                  text twice produces different output.
                </span>
              </li>
              <li>
                <span>
                  GCM authenticates the ciphertext: if the payload or IV is altered, decryption fails instead
                  of returning corrupted text.
                </span>
              </li>
              <li>
                <span>
                  The passphrase is never stored. Losing it means the payload cannot be recovered. There is no
                  reset.
                </span>
              </li>
            </>
          )}
        </ul>
      </Panel>
    </>
  )
}
