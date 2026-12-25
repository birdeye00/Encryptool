import { useMemo, useState } from 'react'
import { Alert, Field, Panel, Stat } from '../components/ui'

type Candidate = {
  name: string
  family: string
  confidence: 'Likely' | 'Possible'
  reason: string
}

const HEX_LENGTHS: Record<number, Array<[string, string, string]>> = {
  8: [['CRC-32', 'Checksum', 'CRC-32 is exactly 8 hexadecimal digits.']],
  16: [
    ['CRC-64 / xxHash64', 'Checksum', '64-bit checksums are 16 hexadecimal digits.'],
    ['MySQL PASSWORD()', 'Legacy', 'The old MySQL password hash is 16 hexadecimal digits.'],
  ],
  32: [
    ['MD5', 'MD5', 'MD5 produces a 128-bit digest (32 hex digits).'],
    ['NTLM', 'Windows', 'NTLM is a 128-bit MD5-based Windows password hash.'],
    ['LM hash', 'Legacy', 'LM hashes are 128-bit values rendered as 32 hex digits.'],
  ],
  40: [
    ['SHA-1', 'SHA-1', 'SHA-1 produces a 160-bit digest (40 hex digits).'],
    ['RIPEMD-160', 'RIPEMD', 'RIPEMD-160 is also 160 bits long.'],
    ['MySQL5 PASSWORD()', 'Legacy', 'MySQL 5 native passwords are 40 hex digits with a leading asterisk in dumps.'],
  ],
  56: [
    ['SHA-224', 'SHA-2', 'SHA-224 is a truncated SHA-256 digest (224 bits).'],
    ['SHA3-224', 'SHA-3', 'SHA3-224 also produces 224 bits.'],
  ],
  64: [
    ['SHA-256', 'SHA-2', 'SHA-256 produces a 256-bit digest (64 hex digits).'],
    ['SHA3-256', 'SHA-3', 'SHA3-256 also produces 256 bits.'],
    ['BLAKE2s-256', 'BLAKE2', 'BLAKE2s-256 produces 256 bits.'],
  ],
  96: [
    ['SHA-384', 'SHA-2', 'SHA-384 is a truncated SHA-512 digest (384 bits).'],
    ['SHA3-384', 'SHA-3', 'SHA3-384 also produces 384 bits.'],
  ],
  128: [
    ['SHA-512', 'SHA-2', 'SHA-512 produces a 512-bit digest (128 hex digits).'],
    ['SHA3-512', 'SHA-3', 'SHA3-512 also produces 512 bits.'],
    ['BLAKE2b-512', 'BLAKE2', 'BLAKE2b-512 produces 512 bits.'],
    ['Whirlpool', 'Whirlpool', 'Whirlpool digests are 512 bits long.'],
  ],
}

function identify(raw: string): { candidates: Candidate[]; length: number; charset: string } {
  const value = raw.trim()
  const length = value.length
  const candidates: Candidate[] = []

  if (!value) return { candidates, length, charset: 'Unknown' }

  if (/^\$2[aby]?\$\d{2}\$[./A-Za-z0-9]{53}$/.test(value)) {
    return {
      candidates: [
        {
          name: 'bcrypt',
          family: 'Password hashing',
          confidence: 'Likely',
          reason: 'Modular crypt format $2a$/$2b$/$2y$ with a 53-character digest: bcrypt.',
        },
      ],
      length,
      charset: 'modular crypt (Base64 variant)',
    }
  }

  if (value.startsWith('$argon2')) {
    const variant = /^\$argon2(id|i|d)\$/.exec(value)?.[1] ?? 'id'
    return {
      candidates: [
        {
          name: `Argon2${variant}`,
          family: 'Password hashing',
          confidence: 'Likely',
          reason: 'PHC string format with an Argon2 identifier and parameters.',
        },
      ],
      length,
      charset: 'PHC string',
    }
  }

  const cryptPrefixes: Array<[RegExp, string, string]> = [
    [/^\$6\$/, 'SHA-512 crypt', 'The $6$ prefix selects SHA-512 crypt (sha512crypt).'],
    [/^\$5\$/, 'SHA-256 crypt', 'The $5$ prefix selects SHA-256 crypt (sha256crypt).'],
    [/^\$1\$/, 'MD5 crypt', 'The $1$ prefix selects the legacy MD5-based crypt scheme.'],
    [/^\$y\$/, 'yescrypt', 'The $y$ prefix selects yescrypt.'],
    [/^\$P\$/, 'PHPass / WordPress', 'Portable PHP password hashes start with $P$.'],
    [/^\$S\$/, 'Drupal 7', 'Drupal 7 password hashes start with $S$.'],
  ]
  for (const [pattern, name, reason] of cryptPrefixes) {
    if (pattern.test(value)) {
      return {
        candidates: [{ name, family: 'Password hashing', confidence: 'Likely', reason }],
        length,
        charset: 'modular crypt format',
      }
    }
  }

  if (/^[0-9a-fA-F]+$/.test(value)) {
    const matches = HEX_LENGTHS[length] ?? []
    for (const [name, family, reason] of matches) {
      candidates.push({ name, family, reason, confidence: 'Possible' })
    }
    if (candidates.length === 0) {
      candidates.push({
        name: `Unknown (${length * 4}-bit hex value)`,
        family: 'Unknown',
        confidence: 'Possible',
        reason: 'The value is hexadecimal, but its length does not match a common digest size.',
      })
    }
    return { candidates, length, charset: 'hexadecimal' }
  }

  if (/^[A-Za-z0-9+/=_-]+$/.test(value)) {
    const byBase64Length: Record<number, Array<[string, string, string]>> = {
      24: [['MD5 (Base64)', 'MD5', 'A 16-byte digest encoded as Base64 is 24 characters.']],
      44: [['SHA-256 (Base64)', 'SHA-2', 'A 32-byte digest encoded as Base64 is 44 characters.']],
      64: [['SHA-384 (Base64)', 'SHA-2', 'A 48-byte digest encoded as Base64 is 64 characters.']],
      88: [['SHA-512 (Base64)', 'SHA-2', 'A 64-byte digest encoded as Base64 is 88 characters.']],
    }
    const matches = byBase64Length[length] ?? []
    for (const [name, family, reason] of matches) {
      candidates.push({ name, family, confidence: 'Possible', reason })
    }
    return {
      candidates: candidates.length > 0
        ? candidates
        : [
            {
              name: 'Unknown Base64-like value',
              family: 'Unknown',
              confidence: 'Possible',
              reason: 'The alphabet looks like Base64, but the length does not match a common digest.',
            },
          ],
      length,
      charset: 'Base64 / Base64URL',
    }
  }

  return {
    candidates: [
      {
        name: 'Not a recognisable hash',
        family: 'Unknown',
        confidence: 'Possible',
        reason: 'The value contains characters outside hexadecimal and Base64 alphabets.',
      },
    ],
    length,
    charset: 'mixed',
  }
}

export function HashIdentifyTool() {
  const [input, setInput] = useState('5f4dcc3b5aa765d61d8327deb882cf99')
  const result = useMemo(() => identify(input), [input])

  return (
    <>
      <Panel title="Hash value" icon="fingerprint">
        <Field
          label="Hash or digest"
          htmlFor="hash-identify-input"
          hint="Paste a single hash. Leading and trailing whitespace is ignored."
        >
          <textarea
            id="hash-identify-input"
            className="textarea"
            style={{ minHeight: 100 }}
            spellCheck={false}
            value={input}
            placeholder="Paste a hash such as 5f4dcc3b5aa765d61d8327deb882cf99…"
            onChange={(event) => setInput(event.target.value)}
          />
        </Field>

        <div className="stat-grid mt-2">
          <Stat label="Length" value={`${result.length} characters`} />
          <Stat label="Charset" value={result.charset} />
          <Stat label="Candidates" value={String(result.candidates.length)} />
        </div>
      </Panel>

      <Panel title="Likely algorithms" icon="search">
        {input.trim() === '' ? (
          <div className="empty-state">Paste a hash to see likely algorithms.</div>
        ) : (
          <div style={{ display: 'grid', gap: 12 }}>
            {result.candidates.map((candidate) => (
              <div
                key={candidate.name}
                style={{
                  border: '1px solid var(--border)',
                  borderRadius: 10,
                  padding: '12px 14px',
                  background: 'var(--surface-2)',
                }}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', gap: 10, alignItems: 'center' }}>
                  <strong style={{ fontSize: 14 }}>{candidate.name}</strong>
                  <span className={`badge${candidate.confidence === 'Possible' ? ' badge-neutral' : ''}`}>
                    {candidate.confidence}
                  </span>
                </div>
                <div className="field-hint" style={{ marginTop: 4 }}>
                  {candidate.family}: {candidate.reason}
                </div>
              </div>
            ))}
          </div>
        )}

        <Alert>
          Identification is heuristic. Lengths collide across algorithms (SHA-256 and SHA3-256 are both
          64 hex characters), and salted or truncated digests can fit several families. Confirm the
          algorithm with the system that produced the hash.
        </Alert>
      </Panel>
    </>
  )
}
