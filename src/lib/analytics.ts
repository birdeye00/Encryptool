export type ConsentValue = 'granted' | 'denied'

const STORAGE_KEY = 'encryptool-consent'
const SITE_URL = 'https://encryptool.online'

declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void
  }
}

export function readConsent(): ConsentValue | null {
  try {
    const value = window.localStorage.getItem(STORAGE_KEY)
    return value === 'granted' || value === 'denied' ? value : null
  } catch {
    return null
  }
}

export function saveConsent(value: ConsentValue) {
  try {
    window.localStorage.setItem(STORAGE_KEY, value)
  } catch {
    // Storage can be blocked; the choice still applies to this page view.
  }
  // Analytics storage only; advertising signals stay denied for everyone.
  window.gtag?.('consent', 'update', {
    analytics_storage: value,
    ad_storage: 'denied',
    ad_user_data: 'denied',
    ad_personalization: 'denied',
  })
  window.dispatchEvent(new CustomEvent('encryptool:consent', { detail: value }))
}

/** Visitors in the EEA, UK and Switzerland get asked before analytics cookies are used. */
export function isEeaVisitor(): boolean {
  try {
    const timeZone = Intl.DateTimeFormat().resolvedOptions().timeZone ?? ''
    return timeZone.startsWith('Europe/') || timeZone === 'Atlantic/Canary' || timeZone === 'Atlantic/Madeira'
  } catch {
    return false
  }
}

/** Single-page apps do not trigger a page_view on navigation, so send it ourselves. */
export function trackPageView(path: string, title: string) {
  window.gtag?.('event', 'page_view', {
    page_path: path,
    page_location: `${SITE_URL}${path}`,
    page_title: title,
  })
}
