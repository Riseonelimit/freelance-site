import { useEffect } from 'react'
import './StudioCursor.css'

const pressed = 0
const resting = 3
const open = 9
const zoom = 13
const controls = 'a[href], button, [role="combobox"], [role="option"]'
const nativeTargets =
  'input, textarea, select, iframe, [contenteditable]:not([contenteditable="false"]), :disabled, [aria-disabled="true"]'

// Every frame shares the same tip and hotspot. The browser moves the pointer itself.
function cursorFrame(step: number) {
  const fold = Math.min(step / open, 1)
  const wing = (15 + 12 * fold).toFixed(1) + ' ' + (14 - 4 * fold).toFixed(1)
  const crease = (10 + 5 * fold).toFixed(1) + ' ' + (13 + 2 * fold).toFixed(1)
  const tail = (7.5 - fold).toFixed(1) + ' ' + (17 + 8 * fold).toFixed(1)
  const badge = (step - open) / (zoom - open)
  const plus =
    badge > 0
      ? `<g transform="translate(23 22) scale(${badge})">
    <rect x="-6" y="-6" width="12" height="12" rx="3" fill="#253bdc" stroke="#f3f3ec" stroke-width="1.6"/>
    <path d="M-3 0h6M0-3v6" fill="none" stroke="#fff" stroke-width="1.5" stroke-linecap="round"/>
  </g>`
      : ''
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 32 32">
    <path d="M2 2L${wing} ${crease} ${tail}Z" fill="#253bdc" stroke="#f3f3ec" stroke-width="2.4" stroke-linejoin="round"/>
    <path d="M3.4 4L${crease} ${tail}Z" fill="#172881"/>
    <path d="M3.4 4L${crease}" stroke="#d4dbff" stroke-width="1.1" stroke-linecap="round"/>
    ${plus}</svg>`
  return 'url("data:image/svg+xml,' + encodeURIComponent(svg) + '")'
}

export function StudioCursor() {
  useEffect(() => {
    const root = document.documentElement
    const allowed = matchMedia(
      '(any-hover: hover) and (any-pointer: fine) and (prefers-reduced-motion: no-preference) and (forced-colors: none)',
    )
    let frames: string[] = []
    let current = resting
    let goal = resting
    let tick = 0
    let active = false
    let print: HTMLElement | null = null

    function draw(step: number) {
      current = step
      root.style.setProperty('--studio-pointer', frames[step])
    }

    function turnTo(next: number) {
      if (!active) {
        if (!frames.length) frames = Array.from({ length: zoom + 1 }, (_, i) => cursorFrame(i))
        draw(resting)
        root.setAttribute('data-fold-cursor', '')
        active = true
      }
      if (next === goal) return
      cancelAnimationFrame(tick)
      goal = next
      const start = performance.now()
      const from = current
      const duration = next === pressed ? 65 : 180
      function turn(now: number) {
        const progress = Math.max(0, Math.min((now - start) / duration, 1))
        const step = Math.round(from + (next - from) * (1 - (1 - progress) ** 2))
        if (step !== current) draw(step)
        if (progress < 1) tick = requestAnimationFrame(turn)
      }
      tick = requestAnimationFrame(turn)
    }

    function reset() {
      cancelAnimationFrame(tick)
      print?.remove()
      print = null
      root.removeAttribute('data-fold-cursor')
      root.style.removeProperty('--studio-pointer')
      active = false
      goal = resting
    }

    function pressMark(event: PointerEvent, target: Element) {
      print?.remove()
      const layer = document.createElement('span')
      layer.className = 'cursor-print'
      layer.setAttribute('aria-hidden', 'true')
      const host = target.closest('dialog[open]') ?? document.body
      host.append(layer)
      const bounds = layer.getBoundingClientRect()
      layer.style.setProperty('--print-x', event.clientX - bounds.left + 'px')
      layer.style.setProperty('--print-y', event.clientY - bounds.top + 'px')
      layer.addEventListener(
        'animationend',
        () => {
          layer.remove()
          if (print === layer) print = null
        },
        { once: true },
      )
      print = layer
    }

    function track(event: PointerEvent) {
      const target = event.target
      if (
        !allowed.matches ||
        event.pointerType !== 'mouse' ||
        !(target instanceof Element) ||
        target.closest(nativeTargets)
      ) {
        if (active) reset()
        return
      }
      if (event.type === 'pointerdown' && event.button === 0) pressMark(event, target)
      if (event.buttons & 1) turnTo(pressed)
      else if (target.closest('.expand-screen')) turnTo(zoom)
      else turnTo(target.closest(controls) ? open : resting)
    }

    // Layout changes can fire pointerover when the mouse hasn't moved, e.g. after Escape.
    function updateActive(event: PointerEvent) {
      if (active) track(event)
    }

    const events = new AbortController()
    const options = { capture: true, passive: true, signal: events.signal }
    document.addEventListener('pointerover', updateActive, options)
    document.addEventListener('pointerdown', track, options)
    document.addEventListener('pointerup', updateActive, options)
    document.addEventListener(
      'pointermove',
      (event) => {
        if (!active && event.pointerType === 'mouse') track(event)
      },
      options,
    )
    document.addEventListener(
      'pointerout',
      (event) => {
        if (active && !event.relatedTarget) reset()
      },
      options,
    )
    document.addEventListener('pointercancel', reset, options)
    document.addEventListener(
      'keydown',
      () => {
        if (active) reset()
      },
      options,
    )
    window.addEventListener('blur', reset, { signal: events.signal })
    allowed.addEventListener(
      'change',
      () => {
        if (!allowed.matches) reset()
      },
      options,
    )
    return () => {
      events.abort()
      reset()
    }
  }, [])
  return null
}
