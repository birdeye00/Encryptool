import { useState } from 'react'
import { Alert, Button, CopyButton, Field, Panel, Segmented } from '../components/ui'
import { base64ToBytes, bytesToBase64, bytesToPem, getSubtle, pemToBytes, toBytes } from '../lib/crypto'

type Algorithm = 'RSA-OAEP' | 'ECDSA'

function describeError(error: unknown, fallback: string): string {
  if (error instanceof DOMException) {
    if (error.name === 'OperationError') {
      return `${fallback} The value may be too long for this key size or the key may be invalid.`
    }
    return `${error.name}: ${error.message}`
  }
  return error instanceof Error ? error.message : fallback
}

export function RsaTool() {
  const [algorithm, setAlgorithm] = useState<Algorithm>('RSA-OAEP')
  const [modulusLength, setModulusLength] = useState(2048)
  const [curve, setCurve] = useState('P-256')
  const [publicPem, setPublicPem] = useState('')
  const [privatePem, setPrivatePem] = useState('')
  const [generating, setGenerating] = useState(false)
  const [keyError, setKeyError] = useState('')
  const [plaintext, setPlaintext] = useState('Encryptool RSA-OAEP demo message')
  const [ciphertext, setCiphertext] = useState('')
  const [decrypted, setDecrypted] = useState('')
  const [opError, setOpError] = useState('')
  const [busy, setBusy] = useState(false)

  async function generateKeys() {
    setKeyError('')
    setGenerating(true)
    setCiphertext('')
    setDecrypted('')
    try {
      const subtle = getSubtle()
      let keyPair: CryptoKeyPair
      if (algorithm === 'RSA-OAEP') {
        keyPair = (await subtle.generateKey(
          {
            name: 'RSA-OAEP',
            modulusLength,
            publicExponent: new Uint8Array([1, 0, 1]),
            hash: 'SHA-256',
          },
          true,
          ['encrypt', 'decrypt'],
        )) as CryptoKeyPair
      } else {
        keyPair = (await subtle.generateKey(
          { name: 'ECDSA', namedCurve: curve },
          true,
          ['sign', 'verify'],
        )) as CryptoKeyPair
      }

      const spki = await subtle.exportKey('spki', keyPair.publicKey)
      const pkcs8 = await subtle.exportKey('pkcs8', keyPair.privateKey)
      setPublicPem(bytesToPem(new Uint8Array(spki), 'PUBLIC KEY'))
      setPrivatePem(bytesToPem(new Uint8Array(pkcs8), 'PRIVATE KEY'))
    } catch (error) {
      setKeyError(describeError(error, 'Key generation failed.'))
    } finally {
      setGenerating(false)
    }
  }

  async function encrypt() {
    setOpError('')
    setDecrypted('')
    setBusy(true)
    try {
      if (algorithm !== 'RSA-OAEP') {
        throw new Error('Encryption requires an RSA-OAEP key pair. Switch the algorithm and generate keys.')
      }
      if (!publicPem.trim()) throw new Error('Generate a key pair or paste a public key first.')
      if (!plaintext) throw new Error('Enter a message to encrypt.')
      const key = await getSubtle().importKey(
        'spki',
        pemToBytes(publicPem),
        { name: 'RSA-OAEP', hash: 'SHA-256' },
        false,
        ['encrypt'],
      )
      const encrypted = await getSubtle().encrypt({ name: 'RSA-OAEP' }, key, toBytes(plaintext))
      setCiphertext(bytesToBase64(new Uint8Array(encrypted)))
    } catch (error) {
      setCiphertext('')
      setOpError(describeError(error, 'Encryption failed.'))
    } finally {
      setBusy(false)
    }
  }

  async function decrypt() {
    setOpError('')
    setBusy(true)
    try {
      if (algorithm !== 'RSA-OAEP') {
        throw new Error('Decryption requires an RSA-OAEP key pair.')
      }
      if (!privatePem.trim()) throw new Error('Generate a key pair or paste a private key first.')
      if (!ciphertext.trim()) throw new Error('Encrypt a message first, or paste a Base64 ciphertext.')
      const key = await getSubtle().importKey(
        'pkcs8',
        pemToBytes(privatePem),
        { name: 'RSA-OAEP', hash: 'SHA-256' },
        false,
        ['decrypt'],
      )
      const plain = await getSubtle().decrypt({ name: 'RSA-OAEP' }, key, base64ToBytes(ciphertext))
      setDecrypted(new TextDecoder().decode(plain))
    } catch (error) {
      setDecrypted('')
      setOpError(describeError(error, 'Decryption failed.'))
    } finally {
      setBusy(false)
    }
  }

  return (
    <>
      <Panel title="Key generation" icon="shield">
        <div className="field-row">
          <Field label="Algorithm">
            <Segmented
              label="Key algorithm"
              value={algorithm}
              onChange={(value) => {
                setAlgorithm(value)
                setPublicPem('')
                setPrivatePem('')
                setCiphertext('')
                setDecrypted('')
              }}
              options={[
                { value: 'RSA-OAEP', label: 'RSA-OAEP' },
                { value: 'ECDSA', label: 'ECDSA' },
              ]}
            />
          </Field>

          {algorithm === 'RSA-OAEP' ? (
            <Field label="Modulus size" htmlFor="rsa-size">
              <select
                id="rsa-size"
                className="select"
                value={modulusLength}
                onChange={(event) => setModulusLength(Number(event.target.value))}
              >
                <option value={2048}>2048 bits (fast, common)</option>
                <option value={3072}>3072 bits</option>
                <option value={4096}>4096 bits (slower)</option>
              </select>
            </Field>
          ) : (
            <Field label="Curve" htmlFor="rsa-curve">
              <select
                id="rsa-curve"
                className="select"
                value={curve}
                onChange={(event) => setCurve(event.target.value)}
              >
                <option value="P-256">P-256 (128-bit security)</option>
                <option value="P-384">P-384 (192-bit security)</option>
              </select>
            </Field>
          )}
        </div>

        <div className="btn-row">
          <Button variant="primary" icon="key" onClick={() => void generateKeys()} disabled={generating}>
            {generating ? 'Generating…' : 'Generate key pair'}
          </Button>
        </div>

        {keyError ? <Alert tone="error">{keyError}</Alert> : null}

        <Alert>
          Keys are created with the browser Web Crypto API and exist only in this tab until you copy them.
          For production, generate and store keys in a secrets manager or HSM.
        </Alert>
      </Panel>

      <Panel title="Keys (PEM)" icon="file">
        <Field
          label="Public key (SPKI)"
          htmlFor="rsa-public"
          actions={<CopyButton value={publicPem} />}
          hint="Safe to share. Used to encrypt messages or verify signatures."
        >
          <textarea
            id="rsa-public"
            className="textarea"
            spellCheck={false}
            style={{ minHeight: 120 }}
            value={publicPem}
            placeholder="-----BEGIN PUBLIC KEY-----"
            onChange={(event) => setPublicPem(event.target.value)}
          />
        </Field>

        <Field
          label="Private key (PKCS#8)"
          htmlFor="rsa-private"
          actions={<CopyButton value={privatePem} />}
          hint="Never commit this value or share it. It decrypts everything encrypted to the public key."
        >
          <textarea
            id="rsa-private"
            className="textarea"
            spellCheck={false}
            style={{ minHeight: 150 }}
            value={privatePem}
            placeholder="-----BEGIN PRIVATE KEY-----"
            onChange={(event) => setPrivatePem(event.target.value)}
          />
        </Field>
      </Panel>

      <Panel title="RSA encrypt / decrypt" icon="lock">
        {algorithm !== 'RSA-OAEP' ? (
          <Alert>
            RSA-OAEP is the encryption scheme here. ECDSA keys are for signatures only. Switch the
            algorithm above to encrypt messages.
          </Alert>
        ) : (
          <>
            <Field
              label="Plaintext"
              htmlFor="rsa-plaintext"
              hint="RSA-OAEP with a 2048-bit key encrypts at most about 190 bytes. Use it to wrap a symmetric key."
            >
              <textarea
                id="rsa-plaintext"
                className="textarea"
                style={{ minHeight: 90 }}
                value={plaintext}
                onChange={(event) => setPlaintext(event.target.value)}
              />
            </Field>

            <div className="btn-row">
              <Button variant="primary" icon="lock" onClick={() => void encrypt()} disabled={busy}>
                Encrypt with public key
              </Button>
              <Button variant="ghost" icon="refresh" onClick={() => void decrypt()} disabled={busy || !ciphertext}>
                Decrypt with private key
              </Button>
            </div>

            <Field label="Ciphertext (Base64)" htmlFor="rsa-ciphertext" actions={<CopyButton value={ciphertext} />}>
              <textarea
                id="rsa-ciphertext"
                className="textarea"
                spellCheck={false}
                style={{ minHeight: 90 }}
                value={ciphertext}
                placeholder="Encrypted output appears here…"
                onChange={(event) => setCiphertext(event.target.value)}
              />
            </Field>

            {decrypted ? (
              <Field label="Decrypted text" actions={<CopyButton value={decrypted} />}>
                <div className="result">{decrypted}</div>
              </Field>
            ) : null}

            {opError ? <Alert tone="error">{opError}</Alert> : null}
          </>
        )}
      </Panel>
    </>
  )
}
