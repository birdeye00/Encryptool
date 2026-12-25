import type { ReactNode } from 'react'

/**
 * Tools are imported with the page bundle, so the widget markup is part of the
 * prerendered HTML and hydrates in place without a loading shell.
 */
export function ToolMount({ children }: { label?: string; children: ReactNode }) {
  return <>{children}</>
}
