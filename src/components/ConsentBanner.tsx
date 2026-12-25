import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { isEeaVisitor, readConsent, saveConsent } from '../lib/analytics'

/**
 * Minimal analytics consent bar for visitors in the EEA, UK and Switzerland.
 * Nothing is shown to visitors outside those regions, and the choice is stored
 * locally so the bar never asks twice.
 */
export function ConsentBanner() {
  const [open, setOpen] = useState(false)

  useEffect(() => {
    function onReopen() {
      setOpen(true)
    }
    window.addEventListener('encryptool:open-consent', onReopen)

    // Only visitors in the EEA, UK and Switzerland are asked up front.
    const timer = !readConsent() && isEeaVisitor() ? window.setTimeout(() => setOpen(true), 1200) : 0

    return () => {
      window.clearTimeout(timer)
      window.removeEventListener('encryptool:open-consent', onReopen)
    }
  }, [])

  if (!open) return null

  function decide(value: 'granted' | 'denied') {
    saveConsent(value)
    setOpen(false)
  }

  return (
    <div className="consent-bar" role="dialog" aria-live="polite" aria-label="Analytics consent">
      <p className="consent-text">
        Google Analytics counts visits to this site. It stays off unless you accept. Your tool input is
        never sent anywhere either way. Read the{' '}
        <Link to="/privacy">privacy policy</Link>.
      </p>
      <div className="consent-actions">
        <button type="button" className="btn btn-ghost btn-sm" onClick={() => decide('denied')}>
          Decline
        </button>
        <button type="button" className="btn btn-primary btn-sm" onClick={() => decide('granted')}>
          Accept analytics
        </button>
      </div>
    </div>
  )
}
