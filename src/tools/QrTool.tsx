import { useEffect, useState } from 'react'
import { toDataURL, toString as qrToString } from 'qrcode'
import { Alert, Button, Field, Panel } from '../components/ui'

type Level = 'L' | 'M' | 'Q' | 'H'

export function QrTool() {
  const [text, setText] = useState('https://encryptool.online')
  const [size, setSize] = useState(320)
  const [margin, setMargin] = useState(2)
  const [level, setLevel] = useState<Level>('M')
  const [dataUrl, setDataUrl] = useState('')
  const [svg, setSvg] = useState('')
  const [error, setError] = useState('')
  const [busy, setBusy] = useState(false)

  useEffect(() => {
    let cancelled = false
    if (!text.trim()) {
      setDataUrl('')
      setSvg('')
      setError('')
      return
    }

    setBusy(true)
    // The SVG is what gets displayed: it scales to the container without the
    // horizontal squashing that turns a raster QR into stripes. The PNG is
    // generated at the chosen size for download.
    Promise.all([
      qrToString(text, {
        type: 'svg',
        margin,
        errorCorrectionLevel: level,
        color: { dark: '#0b1322', light: '#ffffff' },
      }),
      toDataURL(text, {
        width: size,
        margin,
        errorCorrectionLevel: level,
        color: { dark: '#0b1322', light: '#ffffff' },
      }),
    ])
      .then(([svgMarkup, url]) => {
        if (cancelled) return
        setSvg(svgMarkup)
        setDataUrl(url)
        setError('')
      })
      .catch((err: unknown) => {
        if (cancelled) return
        setDataUrl('')
        setSvg('')
        setError(err instanceof Error ? err.message : 'The QR code could not be generated.')
      })
      .finally(() => {
        if (!cancelled) setBusy(false)
      })

    return () => {
      cancelled = true
    }
  }, [text, size, margin, level])

  async function downloadSvg() {
    try {
      const svg = await qrToString(text, {
        type: 'svg',
        margin,
        errorCorrectionLevel: level,
        color: { dark: '#0b1322', light: '#ffffff' },
      })
      const blob = new Blob([svg], { type: 'image/svg+xml' })
      const url = URL.createObjectURL(blob)
      const anchor = document.createElement('a')
      anchor.href = url
      anchor.download = 'encryptool-qr.svg'
      anchor.click()
      URL.revokeObjectURL(url)
    } catch {
      setError('The SVG could not be generated.')
    }
  }

  return (
    <Panel title="QR code generator" icon="qr">
      <Field
        label="Content"
        htmlFor="qr-text"
        hint="A URL, plain text, Wi-Fi credentials or contact details."
      >
        <textarea
          id="qr-text"
          className="textarea"
          style={{ minHeight: 100 }}
          value={text}
          placeholder="https://example.com"
          onChange={(event) => setText(event.target.value)}
        />
      </Field>

      <div className="field-row mt-2">
        <Field label="Size" htmlFor="qr-size">
          <select
            id="qr-size"
            className="select"
            value={size}
            onChange={(event) => setSize(Number(event.target.value))}
          >
            <option value={256}>256 px</option>
            <option value={320}>320 px</option>
            <option value={512}>512 px</option>
            <option value={1024}>1024 px</option>
          </select>
        </Field>
        <Field label="Quiet zone" htmlFor="qr-margin">
          <select
            id="qr-margin"
            className="select"
            value={margin}
            onChange={(event) => setMargin(Number(event.target.value))}
          >
            <option value={1}>1 module</option>
            <option value={2}>2 modules</option>
            <option value={4}>4 modules</option>
            <option value={8}>8 modules</option>
          </select>
        </Field>
        <Field label="Error correction" htmlFor="qr-level">
          <select
            id="qr-level"
            className="select"
            value={level}
            onChange={(event) => setLevel(event.target.value as Level)}
          >
            <option value="L">L: 7%</option>
            <option value="M">M: 15%</option>
            <option value="Q">Q: 25%</option>
            <option value="H">H: 30%</option>
          </select>
        </Field>
      </div>

      {error ? <Alert tone="error">{error}</Alert> : null}

      <div
        style={{
          marginTop: 18,
          display: 'grid',
          placeItems: 'center',
          padding: 18,
          border: '1px solid var(--border)',
          borderRadius: 12,
          background: 'var(--surface-2)',
          minHeight: 220,
        }}
      >
        {svg ? (
          <div
            className="qr-preview"
            role="img"
            aria-label={`QR code for ${text.slice(0, 60)}`}
            style={{ width: Math.min(size, 320) }}
            dangerouslySetInnerHTML={{ __html: svg }}
          />
        ) : (
          <span style={{ color: 'var(--faint)', fontSize: 13 }}>
            {busy ? 'Generating…' : 'Enter content to generate a QR code.'}
          </span>
        )}
      </div>

      <div className="btn-row">
        <a
          className={`btn btn-primary${dataUrl ? '' : ' disabled'}`}
          href={dataUrl || undefined}
          download="encryptool-qr.png"
          aria-disabled={!dataUrl}
          style={dataUrl ? undefined : { pointerEvents: 'none', opacity: 0.5 }}
        >
          Download PNG
        </a>
        <Button variant="ghost" icon="download" disabled={!text.trim()} onClick={downloadSvg}>
          Download SVG
        </Button>
      </div>

      <Alert>
        Download the PNG for slides and screenshots, or the SVG when the code will be printed at large
        sizes. Higher error correction makes the pattern denser but survives more damage.
      </Alert>
    </Panel>
  )
}
