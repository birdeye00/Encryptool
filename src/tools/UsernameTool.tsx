import { useEffect, useState } from 'react'
import { Button, CopyButton, Field, Panel, Result } from '../components/ui'
import { pick, randomInt } from '../lib/crypto'

type Style = 'kebab' | 'snake' | 'dot' | 'camel' | 'title'

const adjectives = [
  'amber', 'ancient', 'brave', 'bright', 'calm', 'clever', 'cosmic', 'crimson',
  'daring', 'electric', 'feral', 'frosty', 'gentle', 'golden', 'hidden', 'iron',
  'ivory', 'jade', 'jovial', 'lucky', 'lunar', 'misty', 'neon', 'noble',
  'ocean', 'pixel', 'quiet', 'rapid', 'royal', 'silent', 'solar', 'steel',
  'sunset', 'swift', 'thunder', 'urban', 'velvet', 'vivid', 'wild', 'zen',
]

const nouns = [
  'anvil', 'beacon', 'canyon', 'cipher', 'comet', 'delta', 'echo', 'ember',
  'falcon', 'forest', 'glacier', 'harbor', 'helix', 'iris', 'juniper', 'kestrel',
  'lantern', 'matrix', 'nexus', 'onyx', 'orbit', 'prism', 'quartz', 'quark',
  'raven', 'river', 'sable', 'summit', 'tide', 'tundra', 'vector', 'vertex',
  'warden', 'willow', 'wolf', 'xenon', 'yarrow', 'zephyr', 'pixel', 'flux',
]

const styleOptions: Array<{ value: Style; label: string }> = [
  { value: 'kebab', label: 'kebab-case' },
  { value: 'snake', label: 'snake_case' },
  { value: 'dot', label: 'dot.case' },
  { value: 'camel', label: 'camelCase' },
  { value: 'title', label: 'TitleCase' },
]

function capitalize(value: string): string {
  return value.charAt(0).toUpperCase() + value.slice(1)
}

function leet(value: string): string {
  return value
    .replace(/a/g, '4')
    .replace(/e/g, '3')
    .replace(/i/g, '1')
    .replace(/o/g, '0')
}

function join(adjective: string, noun: string, style: Style): string {
  switch (style) {
    case 'kebab':
      return `${adjective}-${noun}`
    case 'snake':
      return `${adjective}_${noun}`
    case 'dot':
      return `${adjective}.${noun}`
    case 'camel':
      return `${adjective}${capitalize(noun)}`
    case 'title':
      return `${capitalize(adjective)}${capitalize(noun)}`
  }
}

function makeUsername(style: Style, maxLength: number, digits: boolean, useLeet: boolean): string {
  for (let attempt = 0; attempt < 40; attempt += 1) {
    const noun = useLeet ? leet(pick(nouns)) : pick(nouns)
    const base = join(pick(adjectives), noun, style)
    const candidate = digits ? `${base}${randomInt(90) + 10}` : base
    if (candidate.length <= maxLength) return candidate
  }
  const fallback = join('pixel', 'wolf', style)
  const suffix = digits ? String(randomInt(90) + 10) : ''
  return `${fallback}${suffix}`.slice(0, maxLength)
}

export function UsernameTool() {
  const [style, setStyle] = useState<Style>('kebab')
  const [maxLength, setMaxLength] = useState(20)
  const [count, setCount] = useState(8)
  const [digits, setDigits] = useState(true)
  const [useLeet, setUseLeet] = useState(false)
  const [seed, setSeed] = useState(0)
  const [usernames, setUsernames] = useState<string[]>([])

  useEffect(() => {
    setUsernames(Array.from({ length: count }, () => makeUsername(style, maxLength, digits, useLeet)))
  }, [style, maxLength, count, digits, useLeet, seed])

  return (
    <Panel title="Username generator" icon="user">
      <div className="field-row">
        <Field label="Style" htmlFor="username-style">
          <select
            id="username-style"
            className="select"
            value={style}
            onChange={(event) => setStyle(event.target.value as Style)}
          >
            {styleOptions.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
        </Field>
        <Field label="Max length" htmlFor="username-length">
          <select
            id="username-length"
            className="select"
            value={maxLength}
            onChange={(event) => setMaxLength(Number(event.target.value))}
          >
            <option value={12}>12 characters</option>
            <option value={16}>16 characters</option>
            <option value={20}>20 characters</option>
            <option value={24}>24 characters</option>
          </select>
        </Field>
        <Field label="How many" htmlFor="username-count">
          <select
            id="username-count"
            className="select"
            value={count}
            onChange={(event) => setCount(Number(event.target.value))}
          >
            {[5, 8, 12, 20].map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </select>
        </Field>
      </div>

      <div className="field-row mt-2">
        <Field label="Suffix">
          <div className="check-grid">
            <label className="check">
              <input type="checkbox" checked={digits} onChange={(event) => setDigits(event.target.checked)} />
              Add two digits
            </label>
            <label className="check">
              <input type="checkbox" checked={useLeet} onChange={(event) => setUseLeet(event.target.checked)} />
              Leetspeak (n0uns)
            </label>
          </div>
        </Field>
      </div>

      <div className="btn-row">
        <Button variant="primary" icon="dice" onClick={() => setSeed((value) => value + 1)}>
          Generate more
        </Button>
        <CopyButton value={usernames.join('\n')} label="Copy all" />
      </div>

      <div style={{ display: 'grid', gap: 8, marginTop: 16 }}>
        {usernames.map((username, index) => (
          <Result key={`${username}-${index}`} value={username} />
        ))}
      </div>

      <p className="field-hint mt-2">
        Generated names are suggestions, not reservations. Check availability on the platform you plan
        to use.
      </p>
    </Panel>
  )
}
