import { useEffect, useState } from 'react'
import { Alert, Button, Checkbox, CopyButton, Field, Panel, Result, Stat } from '../components/ui'
import { entropyBits, randomInt } from '../lib/crypto'

const CHARACTER_SETS = {
  lower: 'abcdefghijklmnopqrstuvwxyz',
  upper: 'ABCDEFGHIJKLMNOPQRSTUVWXYZ',
  digits: '0123456789',
  symbols: '!@#$%^&*()-_=+[]{};:,.?/',
}

const AMBIGUOUS = new Set(['I', 'l', '1', 'O', '0', 'o', '|', '`', "'", '"'])

function removeAmbiguous(pool: string): string {
  return Array.from(pool)
    .filter((character) => !AMBIGUOUS.has(character))
    .join('')
}

function buildPassword(pools: string[], length: number): string {
  const all = pools.join('')
  const characters: string[] = pools.map((pool) => pool[randomInt(pool.length)])
  while (characters.length < length) {
    characters.push(all[randomInt(all.length)])
  }
  for (let i = characters.length - 1; i > 0; i -= 1) {
    const j = randomInt(i + 1)
    const temp = characters[i]
    characters[i] = characters[j]
    characters[j] = temp
  }
  return characters.join('')
}

function strengthOf(bits: number): { label: string; color: string } {
  if (bits < 50) return { label: 'Weak', color: 'var(--danger)' }
  if (bits < 70) return { label: 'Fair', color: '#d97706' }
  if (bits < 90) return { label: 'Strong', color: 'var(--success)' }
  return { label: 'Very strong', color: 'var(--success)' }
}

export function PasswordTool() {
  const [length, setLength] = useState(24)
  const [lower, setLower] = useState(true)
  const [upper, setUpper] = useState(true)
  const [digits, setDigits] = useState(true)
  const [symbols, setSymbols] = useState(true)
  const [excludeAmbiguous, setExcludeAmbiguous] = useState(false)
  const [count, setCount] = useState(3)
  const [seed, setSeed] = useState(0)
  const [passwords, setPasswords] = useState<string[]>([])
  const [poolSize, setPoolSize] = useState(0)
  const [error, setError] = useState('')

  useEffect(() => {
    const pools: string[] = []
    if (lower) pools.push(CHARACTER_SETS.lower)
    if (upper) pools.push(CHARACTER_SETS.upper)
    if (digits) pools.push(CHARACTER_SETS.digits)
    if (symbols) pools.push(CHARACTER_SETS.symbols)

    if (pools.length === 0) {
      setPasswords([])
      setPoolSize(0)
      setError('Select at least one character set.')
      return
    }

    setError('')
    const prepared = excludeAmbiguous ? pools.map(removeAmbiguous) : pools
    const combined = prepared.join('')
    setPoolSize(combined.length)
    setPasswords(Array.from({ length: count }, () => buildPassword(prepared, length)))
  }, [length, lower, upper, digits, symbols, excludeAmbiguous, count, seed])

  const bits = entropyBits(length, poolSize)
  const strength = strengthOf(bits)

  return (
    <>
      <Panel title="Password options" icon="dice">
        <Field
          label={
            <span style={{ display: 'flex', justifyContent: 'space-between', width: '100%' }}>
              <span>Length</span>
              <span className="mono">{length} characters</span>
            </span>
          }
          htmlFor="password-length"
        >
          <input
            id="password-length"
            type="range"
            min={8}
            max={128}
            step={1}
            value={length}
            style={{ width: '100%', accentColor: 'var(--primary)' }}
            onChange={(event) => setLength(Number(event.target.value))}
          />
        </Field>

        <div className="field-row mt-2">
          <Field label="Character sets">
            <div className="check-grid">
              <Checkbox checked={lower} onChange={setLower} label="Lowercase (a to z)" />
              <Checkbox checked={upper} onChange={setUpper} label="Uppercase (A to Z)" />
              <Checkbox checked={digits} onChange={setDigits} label="Digits (0 to 9)" />
              <Checkbox checked={symbols} onChange={setSymbols} label="Symbols (!@#$…)" />
              <Checkbox
                checked={excludeAmbiguous}
                onChange={setExcludeAmbiguous}
                label="Exclude look-alikes (Il1O0o)"
              />
            </div>
          </Field>
          <Field label="How many" htmlFor="password-count">
            <select
              id="password-count"
              className="select"
              value={count}
              onChange={(event) => setCount(Number(event.target.value))}
            >
              {[1, 3, 5, 10].map((option) => (
                <option key={option} value={option}>
                  {option}
                </option>
              ))}
            </select>
          </Field>
        </div>

        <div className="btn-row">
          <Button variant="primary" icon="dice" onClick={() => setSeed((value) => value + 1)}>
            Generate new passwords
          </Button>
          <CopyButton value={passwords.join('\n')} label="Copy all" />
        </div>

        {error ? <Alert tone="error">{error}</Alert> : null}

        <div className="stat-grid mt-2">
          <Stat label="Entropy" value={`${bits} bits`} />
          <Stat
            label="Strength"
            value={<span style={{ color: strength.color, fontWeight: 600 }}>{strength.label}</span>}
          />
          <Stat label="Character pool" value={`${poolSize} symbols`} />
        </div>
      </Panel>

      <Panel title="Generated passwords" icon="key" actions={<CopyButton value={passwords.join('\n')} label="Copy all" />}>
        {passwords.length === 0 ? (
          <div className="empty-state">Select at least one character set to generate passwords.</div>
        ) : (
          <div style={{ display: 'grid', gap: 8 }}>
            {passwords.map((password, index) => (
              <Result key={`${password}-${index}`} value={password} />
            ))}
          </div>
        )}

        <Alert>
          Generated with crypto.getRandomValues, not Math.random. Store passwords in a password manager;
          screen-read text, notes and chat messages are not safe storage.
        </Alert>
      </Panel>
    </>
  )
}
