import { useEffect, useId, useLayoutEffect, useRef, useState } from 'react'
import { ArrowsClockwiseIcon } from '@phosphor-icons/react/dist/csr/ArrowsClockwise'
import type { Service } from '../content'
import { trackInteraction } from '../analytics'
import { attachPaper } from './paperRenderer'

export function PaperSpecimen({ service }: { service: Service }) {
  const card = useRef<HTMLButtonElement>(null)
  const canvas = useRef<HTMLCanvasElement>(null)
  const renderer = useRef<ReturnType<typeof attachPaper>>(null)
  const initial = useRef(service)
  const outputsId = useId()
  const [backFor, setBackFor] = useState<string | null>(null)
  const [turn, setTurn] = useState<'waiting' | 'automatic' | 'manual'>('waiting')
  const [inView, setInView] = useState(false)
  const [fallback, setFallback] = useState(false)
  const back = backFor === service.id
  const action = back ? 'Flip back' : 'See what’s included'
  const waiting = turn === 'waiting'

  useEffect(() => {
    if (!waiting || !card.current) return
    let visible = false
    const sync = () => setInView(visible && !document.hidden)
    const observer = new IntersectionObserver(
      ([entry]) => {
        visible = entry.intersectionRatio >= 0.5
        sync()
      },
      { threshold: 0.5, rootMargin: '-64px 0px 0px' },
    )
    observer.observe(card.current)
    document.addEventListener('visibilitychange', sync)
    return () => {
      observer.disconnect()
      document.removeEventListener('visibilitychange', sync)
    }
  }, [waiting])

  useLayoutEffect(() => setBackFor(null), [service.id])
  useLayoutEffect(() => {
    if (!canvas.current) return
    const paper = attachPaper(canvas.current, initial.current)
    renderer.current = paper
    setFallback(!paper)
    return () => {
      paper?.dispose()
      renderer.current = null
    }
  }, [])
  useLayoutEffect(() => {
    renderer.current?.update(service, back)
  }, [service, back])

  function revealBack() {
    if (
      !waiting ||
      !inView ||
      document.hidden ||
      matchMedia('(prefers-reduced-motion: reduce)').matches
    )
      return
    setTurn('automatic')
    setBackFor(service.id)
  }

  return (
    <div className="specimen">
      <button
        ref={card}
        type="button"
        className="paper-control"
        aria-pressed={back}
        aria-label={
          back ? 'Flip back to the artwork for ' + service.short : action + ' for ' + service.short
        }
        aria-describedby={back ? outputsId : undefined}
        onClick={() => {
          if (!back) trackInteraction('service_details_view', { service_id: service.id })
          setTurn('manual')
          setBackFor(back ? null : service.id)
        }}
        onPointerMove={(event) => {
          if (event.pointerType === 'touch') return
          const b = event.currentTarget.getBoundingClientRect()
          renderer.current?.tilt(
            ((event.clientX - b.left) / b.width) * 2 - 1,
            ((event.clientY - b.top) / b.height) * 2 - 1,
          )
        }}
        onPointerLeave={() => renderer.current?.tilt(0, 0)}
      >
        <canvas ref={canvas} className="paper-canvas" aria-hidden="true" />
        {fallback && (
          <span className="paper-fallback">
            {back ? service.outputs.join(' / ') : service.title}
          </span>
        )}
        <span className="paper-tool" aria-hidden="true">
          <ArrowsClockwiseIcon weight="bold" />
          <span>{action}</span>
          {waiting && inView && (
            <span key={service.id} className="paper-turn-cue" onAnimationEnd={revealBack} />
          )}
        </span>
      </button>
      <span
        id={outputsId}
        className="visually-hidden"
        role="status"
        aria-live={turn === 'automatic' ? 'off' : 'polite'}
      >
        {back ? service.outputs.join(', ') : ''}
      </span>
    </div>
  )
}
