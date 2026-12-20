import { trackInteraction } from '../analytics'
import { services, type ServiceId } from '../content'

export function observeCardViews(card: HTMLElement) {
  const chapters = new Map<Element, ServiceId | 'contact'>()
  const timers = new Map<Element, number>()
  const sections = [...services.map(({ id }) => id), 'contact'] as const
  for (const id of sections) {
    const chapter = card.querySelector('[data-card-section="' + id + '"]')
    if (chapter) chapters.set(chapter, id)
  }

  let opened = false
  // Observe the printed spreads and the small-screen reading layout the same way.
  const threshold = 0.35
  const observer = new IntersectionObserver(entries => {
    for (const entry of entries) {
      const chapter = entry.target
      const id = chapters.get(chapter)
      window.clearTimeout(timers.get(chapter))
      timers.delete(chapter)
      const visible = entry.isIntersecting && entry.boundingClientRect.height > 0 && entry.intersectionRatio >= threshold
      if (!id || !visible || document.hidden) continue

      if (!opened) {
        opened = true
        trackInteraction('card_open', { placement: 'digital_card' })
      }
      // Count each chapter once per card visit, after it has stayed in view.
      timers.set(chapter, window.setTimeout(() => {
        timers.delete(chapter)
        if (document.hidden) return
        if (id === 'contact') {
          trackInteraction('card_contact_view', { placement: 'digital_card' })
        } else {
          trackInteraction('service_details_view', { placement: 'digital_card', service_id: id })
        }
        observer.unobserve(chapter)
        chapters.delete(chapter)
      }, 850))
    }
  }, { threshold })

  function stopObserving() {
    observer.disconnect()
    for (const timer of timers.values()) window.clearTimeout(timer)
    timers.clear()
  }

  function syncVisibility() {
    stopObserving()
    if (document.hidden) return
    for (const chapter of chapters.keys()) observer.observe(chapter)
  }

  syncVisibility()
  document.addEventListener('visibilitychange', syncVisibility)
  return () => {
    stopObserving()
    document.removeEventListener('visibilitychange', syncVisibility)
  }
}
