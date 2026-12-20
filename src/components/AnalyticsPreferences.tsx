import { useEffect, useState } from 'react'
import { useLocation } from 'react-router-dom'
import { applyConsent, consentKey, readConsent, trackPage, type Consent } from '../analytics'

export function AnalyticsPreferences() {
  const { pathname } = useLocation()
  const [choice, setChoice] = useState(readConsent)
  const [open, setOpen] = useState(choice === null)

  useEffect(() => {
    applyConsent(choice)
    trackPage(pathname)
  }, [choice, pathname])

  useEffect(() => {
    const sync = (event: StorageEvent) => {
      if (event.key !== consentKey && event.key !== null) return
      const saved = readConsent()
      setChoice(saved)
      setOpen(saved === null)
    }
    window.addEventListener('storage', sync)
    return () => window.removeEventListener('storage', sync)
  }, [])

  function choose(value: Exclude<Consent, null>) {
    applyConsent(value)
    try {
      localStorage.setItem(consentKey, value)
    } catch {
      // The choice still applies to this visit when browser storage is unavailable.
    }
    setChoice(value)
    setOpen(false)
  }

  return (
    <>
      <button
        className="analytics-settings"
        type="button"
        aria-expanded={open}
        aria-controls={open ? 'analytics-preferences' : undefined}
        onClick={() => setOpen(!open)}
      >
        Analytics settings
      </button>
      {open && (
        <aside id="analytics-preferences" className="analytics-panel" aria-labelledby="analytics-heading">
          <h2 id="analytics-heading">Site analytics</h2>
          <p>
            Allow Google Analytics cookies to measure page visits and enquiry actions?{' '}
            <a href="https://policies.google.com/technologies/partner-sites" target="_blank" rel="noreferrer">
              How Google uses this data
            </a>
          </p>
          <div className="analytics-choices">
            <button type="button" aria-pressed={choice === 'decline'} onClick={() => choose('decline')}>
              Decline
            </button>
            <button type="button" aria-pressed={choice === 'allow'} onClick={() => choose('allow')}>
              Allow analytics
            </button>
          </div>
        </aside>
      )}
    </>
  )
}
