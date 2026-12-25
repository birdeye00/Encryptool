import { Suspense, useEffect, useState } from 'react'
import type { ReactNode } from 'react'

/**
 * Mounts a tool only after hydration. Prerendered HTML contains the page copy,
 * H1, FAQ and structured data, while the interactive tool hydrates on top.
 * Rendering the same placeholder on the server and on the first client render
 * keeps hydration exact.
 */
export function ToolMount({ label, children }: { label: string; children: ReactNode }) {
  const [ready, setReady] = useState(false)

  useEffect(() => {
    setReady(true)
  }, [])

  const placeholder = (
    <div className="panel tool-loading" aria-busy="true" aria-live="polite">
      <div className="panel-body">Loading {label}…</div>
    </div>
  )

  if (!ready) return placeholder

  return <Suspense fallback={placeholder}>{children}</Suspense>
}
