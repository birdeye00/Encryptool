import { useEffect, useMemo, useState } from 'react'
import { Alert, Button, CopyButton, Field, Panel, Segmented, Stat } from '../components/ui'

type Unit = 'auto' | 's' | 'ms' | 'us'

const unitOptions = [
  { value: 'auto' as Unit, label: 'Auto' },
  { value: 's' as Unit, label: 'Seconds' },
  { value: 'ms' as Unit, label: 'Milliseconds' },
  { value: 'us' as Unit, label: 'Microseconds' },
]

function relativeTime(target: number, now: number): string {
  const diff = target - now
  const absolute = Math.abs(diff)
  const formatter = new Intl.RelativeTimeFormat(undefined, { numeric: 'auto' })
  const units: Array<[Intl.RelativeTimeFormatUnit, number]> = [
    ['year', 31536000000],
    ['month', 2592000000],
    ['week', 604800000],
    ['day', 86400000],
    ['hour', 3600000],
    ['minute', 60000],
  ]
  for (const [unit, ms] of units) {
    if (absolute >= ms) return formatter.format(Math.round(diff / ms), unit)
  }
  return formatter.format(Math.round(diff / 1000), 'second')
}

function toLocalInputValue(date: Date): string {
  const pad = (value: number) => String(value).padStart(2, '0')
  return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}T${pad(date.getHours())}:${pad(date.getMinutes())}`
}

export function TimestampTool() {
  // Start from fixed values so the server and the first client render match,
  // then fill in the current time after hydration.
  const [now, setNow] = useState(0)
  const [input, setInput] = useState('')
  const [unit, setUnit] = useState<Unit>('auto')
  const [dateInput, setDateInput] = useState('')

  useEffect(() => {
    const start = Date.now()
    setNow(start)
    setInput(String(Math.floor(start / 1000)))
    setDateInput(toLocalInputValue(new Date(start)))
    const timer = window.setInterval(() => setNow(Date.now()), 1000)
    return () => window.clearInterval(timer)
  }, [])

  const parsed = useMemo(() => {
    const raw = input.trim()
    if (!raw) return { date: null as Date | null, error: '', detected: '' }
    if (!/^-?\d+(\.\d+)?$/.test(raw)) {
      return { date: null, error: 'Enter a numeric Unix timestamp.', detected: '' }
    }
    const numeric = Number(raw)
    let milliseconds: number
    let detected: string

    if (unit === 's') {
      milliseconds = numeric * 1000
      detected = 'seconds'
    } else if (unit === 'ms') {
      milliseconds = numeric
      detected = 'milliseconds'
    } else if (unit === 'us') {
      milliseconds = numeric / 1000
      detected = 'microseconds'
    } else if (Math.abs(numeric) < 1e11) {
      milliseconds = numeric * 1000
      detected = 'seconds (auto)'
    } else if (Math.abs(numeric) < 1e14) {
      milliseconds = numeric
      detected = 'milliseconds (auto)'
    } else {
      milliseconds = numeric / 1000
      detected = 'microseconds (auto)'
    }

    const date = new Date(milliseconds)
    if (Number.isNaN(date.getTime())) {
      return { date: null, error: 'That timestamp is outside the supported date range.', detected: '' }
    }
    return { date, error: '', detected }
  }, [input, unit])

  const fromDate = useMemo(() => {
    if (!dateInput) return null
    const date = new Date(dateInput)
    if (Number.isNaN(date.getTime())) return null
    return date
  }, [dateInput])

  return (
    <>
      <Panel
        title="Current time"
        icon="clock"
        actions={<CopyButton value={String(Math.floor(now / 1000))} label="Copy seconds" />}
      >
        <div className="stat-grid">
          <Stat label="Unix seconds" value={now ? Math.floor(now / 1000) : '…'} />
          <Stat label="Unix milliseconds" value={now ? now : '…'} />
          <Stat label="ISO 8601" value={now ? new Date(now).toISOString() : '…'} />
          <Stat
            label="Local time"
            value={
              now
                ? new Date(now).toLocaleString(undefined, { dateStyle: 'medium', timeStyle: 'medium' })
                : '…'
            }
          />
        </div>
      </Panel>

      <Panel
        title="Timestamp to date"
        icon="refresh"
        actions={<Segmented label="Input unit" value={unit} onChange={setUnit} options={unitOptions} />}
      >
        <Field
          label="Unix timestamp"
          htmlFor="timestamp-input"
          hint={parsed.detected ? `Interpreted as ${parsed.detected}.` : 'Paste an epoch value to convert it.'}
          actions={
            <Button size="sm" variant="ghost" onClick={() => setInput(String(Math.floor(Date.now() / 1000)))}>
              Now
            </Button>
          }
        >
          <input
            id="timestamp-input"
            className="input mono"
            value={input}
            spellCheck={false}
            placeholder="1700000000"
            onChange={(event) => setInput(event.target.value)}
          />
        </Field>

        {parsed.error ? <Alert tone="error">{parsed.error}</Alert> : null}

        {parsed.date ? (
          <>
            <div className="stat-grid mt-2">
              <Stat label="ISO 8601 (UTC)" value={parsed.date.toISOString()} />
              <Stat label="UTC string" value={parsed.date.toUTCString()} />
              <Stat
                label="Local time"
                value={parsed.date.toLocaleString(undefined, { dateStyle: 'full', timeStyle: 'long' })}
              />
              <Stat label="Relative" value={relativeTime(parsed.date.getTime(), now)} />
            </div>
            <div className="btn-row">
              <CopyButton value={parsed.date.toISOString()} label="Copy ISO" />
              <CopyButton value={String(parsed.date.getTime())} label="Copy milliseconds" />
            </div>
          </>
        ) : null}
      </Panel>

      <Panel title="Date to timestamp" icon="clock">
        <div className="field-row">
          <Field label="Date and time (your time zone)" htmlFor="date-input">
            <input
              id="date-input"
              type="datetime-local"
              className="input"
              value={dateInput}
              onChange={(event) => setDateInput(event.target.value)}
            />
          </Field>
          <Field label="Quick pick">
            <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap', paddingTop: 4 }}>
              <Button size="sm" variant="ghost" onClick={() => setDateInput(toLocalInputValue(new Date()))}>
                Now
              </Button>
              <Button
                size="sm"
                variant="ghost"
                onClick={() => setDateInput(toLocalInputValue(new Date(Date.now() + 86400000)))}
              >
                +1 day
              </Button>
              <Button
                size="sm"
                variant="ghost"
                onClick={() => setDateInput(toLocalInputValue(new Date(2030, 0, 1, 0, 0)))}
              >
                2030-01-01
              </Button>
            </div>
          </Field>
        </div>

        {fromDate ? (
          <>
            <div className="stat-grid mt-2">
              <Stat label="Unix seconds" value={Math.floor(fromDate.getTime() / 1000)} />
              <Stat label="Unix milliseconds" value={fromDate.getTime()} />
              <Stat label="ISO 8601 (UTC)" value={fromDate.toISOString()} />
            </div>
            <div className="btn-row">
              <CopyButton value={String(Math.floor(fromDate.getTime() / 1000))} label="Copy seconds" />
              <CopyButton value={fromDate.toISOString()} label="Copy ISO" />
            </div>
          </>
        ) : dateInput ? (
          <Alert tone="error">Pick a valid date and time.</Alert>
        ) : null}
      </Panel>
    </>
  )
}
