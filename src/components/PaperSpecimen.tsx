import { useLayoutEffect, useRef, useState } from 'react'
import { ArrowsClockwiseIcon } from '@phosphor-icons/react/dist/csr/ArrowsClockwise'
import type { Service } from '../content'
import { attachPaper } from './paperRenderer'

export function PaperSpecimen({ service }: { service: Service }) {
  const canvas = useRef<HTMLCanvasElement>(null)
  const renderer = useRef<ReturnType<typeof attachPaper>>(null)
  const initial = useRef(service)
  const [backFor, setBackFor] = useState<string | null>(null)
  const [fallback, setFallback] = useState(false)
  const back = backFor === service.id
  const action = back ? 'Show front' : 'See what’s included'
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
  return (
    <div className="specimen">
      <button
        type="button"
        className="paper-control"
        aria-pressed={back}
        aria-label={action + ' for ' + service.short}
        onClick={() => setBackFor(back ? null : service.id)}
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
          <ArrowsClockwiseIcon />
          <span>{action}</span>
        </span>
      </button>
      <span className="visually-hidden" role="status">
        {back ? service.outputs.join(', ') : ''}
      </span>
    </div>
  )
}
