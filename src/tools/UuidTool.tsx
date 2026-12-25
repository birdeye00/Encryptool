import { useState } from 'react'
import { Alert, Button, Checkbox, CopyButton, Field, Panel, Result } from '../components/ui'
import { bytesToHex, randomBytes } from '../lib/crypto'

function uuidV4(): string {
  const bytes = randomBytes(16)
  bytes[6] = (bytes[6] & 0x0f) | 0x40
  bytes[8] = (bytes[8] & 0x3f) | 0x80
  const hex = bytesToHex(bytes)
  return `${hex.slice(0, 8)}-${hex.slice(8, 12)}-${hex.slice(12, 16)}-${hex.slice(16, 20)}-${hex.slice(20)}`
}

function formatUuid(uuid: string, uppercase: boolean, noHyphens: boolean, braces: boolean): string {
  let output = uuid
  if (noHyphens) output = output.replace(/-/g, '')
  if (uppercase) output = output.toUpperCase()
  if (braces) output = `{${output}}`
  return output
}

function validateUuid(value: string) {
  const trimmed = value.trim().replace(/^\{/, '').replace(/\}$/, '')
  const hyphenless = trimmed.replace(/-/g, '')
  if (
    !/^[0-9a-f]{32}$/i.test(trimmed) &&
    !/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(trimmed)
  ) {
    return null
  }
  if (!/^[0-9a-f]{32}$/i.test(hyphenless)) return null
  const canonical =
    `${hyphenless.slice(0, 8)}-${hyphenless.slice(8, 12)}-${hyphenless.slice(12, 16)}-` +
    `${hyphenless.slice(16, 20)}-${hyphenless.slice(20)}`.toLowerCase()
  const version = Number.parseInt(canonical[14], 16)
  const variantNibble = Number.parseInt(canonical[19], 16)
  const variant = variantNibble < 8 ? 'NCS (reserved)' : variantNibble < 12 ? 'RFC 4122' : variantNibble < 14 ? 'Microsoft' : 'Future (reserved)'
  const nil = /^0{8}-0{4}-0{4}-0{4}-0{12}$/.test(canonical)
  return { canonical, version, variant, nil }
}

export function UuidTool() {
  const [count, setCount] = useState(5)
  const [uppercase, setUppercase] = useState(false)
  const [noHyphens, setNoHyphens] = useState(false)
  const [braces, setBraces] = useState(false)
  const [rawIds, setRawIds] = useState<string[]>(() => Array.from({ length: 5 }, uuidV4))
  const [validationInput, setValidationInput] = useState('')

  const formatted = rawIds.map((id) => formatUuid(id, uppercase, noHyphens, braces))
  const validation = validateUuid(validationInput)

  function generate() {
    setRawIds(Array.from({ length: count }, uuidV4))
  }

  return (
    <>
      <Panel title="Generate UUID v4" icon="fingerprint">
        <div className="field-row">
          <Field label="How many" htmlFor="uuid-count">
            <select
              id="uuid-count"
              className="select"
              value={count}
              onChange={(event) => setCount(Number(event.target.value))}
            >
              {[1, 5, 10, 25, 50, 100].map((option) => (
                <option key={option} value={option}>
                  {option}
                </option>
              ))}
            </select>
          </Field>
          <Field label="Options">
            <div style={{ display: 'grid', gap: 7, paddingTop: 6 }}>
              <Checkbox checked={uppercase} onChange={setUppercase} label="Uppercase" />
              <Checkbox checked={noHyphens} onChange={setNoHyphens} label="Remove hyphens" />
              <Checkbox checked={braces} onChange={setBraces} label="Wrap in braces" />
            </div>
          </Field>
        </div>

        <div className="btn-row">
          <Button variant="primary" icon="refresh" onClick={generate}>
            Generate {count} UUID{count === 1 ? '' : 's'}
          </Button>
          <CopyButton value={formatted.join('\n')} label="Copy all" />
        </div>

        <div style={{ display: 'grid', gap: 8, marginTop: 16 }}>
          {formatted.map((value, index) => (
            <Result key={`${value}-${index}`} value={value} />
          ))}
        </div>

        <Alert>
          Version 4 UUIDs are random: 122 bits of entropy. They can be generated on any device without
          coordinating, and collisions are not a practical concern.
        </Alert>
      </Panel>

      <Panel title="Validate a UUID" icon="check">
        <Field label="UUID" htmlFor="uuid-validate" hint="Hyphens are optional; braces are accepted.">
          <input
            id="uuid-validate"
            className="input"
            value={validationInput}
            spellCheck={false}
            placeholder="e.g. 3f2504e0-4f89-41d3-9a0c-0305e82c3301"
            onChange={(event) => setValidationInput(event.target.value)}
          />
        </Field>

        {validationInput.trim() === '' ? null : validation ? (
          <>
            <div className="stat-grid mt-2">
              <StatInline label="Canonical form" value={validation.canonical} />
              <StatInline label="Version" value={String(validation.version)} />
              <StatInline label="Variant" value={validation.variant} />
              <StatInline label="Nil UUID" value={validation.nil ? 'Yes' : 'No'} />
            </div>
            <Alert tone="success">This string is a structurally valid UUID.</Alert>
          </>
        ) : (
          <Alert tone="error">This is not a valid UUID: expected 32 hexadecimal digits.</Alert>
        )}
      </Panel>
    </>
  )
}

function StatInline({ label, value }: { label: string; value: string }) {
  return (
    <div className="stat">
      <div className="stat-label">{label}</div>
      <div className="stat-value">{value}</div>
    </div>
  )
}
