import { useEffect, useRef, useState } from 'react'
import { ArrowLeftIcon } from '@phosphor-icons/react/dist/csr/ArrowLeft'
import { ArrowRightIcon } from '@phosphor-icons/react/dist/csr/ArrowRight'
import { imagePath, studies } from '../content'

export function Artwork() {
  const [active, setActive] = useState(0)
  const stage = useRef<HTMLDivElement>(null)
  const swipeStart = useRef<{ x: number; y: number } | null>(null)
  const study = studies[active]

  function step(direction: number) {
    setActive((current) => (current + direction + studies.length) % studies.length)
  }

  useEffect(() => {
    const element = stage.current
    const canMove = window.matchMedia('(pointer: fine) and (prefers-reduced-motion: no-preference)')
    if (!element) return

    const move = (event: PointerEvent) => {
      if (!canMove.matches) return
      const box = element.getBoundingClientRect()
      const x = (event.clientX - box.left) / box.width - 0.5
      const y = (event.clientY - box.top) / box.height - 0.5
      element.style.setProperty('--art-x', `${x * 16}px`)
      element.style.setProperty('--art-y', `${y * 14}px`)
      element.style.setProperty('--art-tilt', `${x * 2}deg`)
    }
    const reset = () => {
      element.style.removeProperty('--art-x')
      element.style.removeProperty('--art-y')
      element.style.removeProperty('--art-tilt')
    }
    element.addEventListener('pointermove', move)
    element.addEventListener('pointerleave', reset)
    return () => {
      element.removeEventListener('pointermove', move)
      element.removeEventListener('pointerleave', reset)
    }
  }, [])

  return (
    <div
      className="artwork"
      role="region"
      aria-roledescription="carousel"
      aria-label="Studio form studies"
      onKeyDown={(event) => {
        if (event.key === 'ArrowRight' || event.key === 'ArrowLeft') {
          event.preventDefault()
          step(event.key === 'ArrowRight' ? 1 : -1)
        }
      }}
    >
      <div
        className="art-stage"
        ref={stage}
        onTouchStart={(event) => {
          if (event.touches.length !== 1) {
            swipeStart.current = null
            return
          }
          const touch = event.touches[0]
          swipeStart.current = { x: touch.clientX, y: touch.clientY }
        }}
        onTouchCancel={() => {
          swipeStart.current = null
        }}
        onTouchEnd={(event) => {
          if (!swipeStart.current) return
          const touch = event.changedTouches[0]
          const dx = touch.clientX - swipeStart.current.x
          const dy = touch.clientY - swipeStart.current.y
          if (Math.abs(dx) > 44 && Math.abs(dx) > Math.abs(dy) * 1.5) {
            if (event.cancelable) event.preventDefault()
            step(dx < 0 ? 1 : -1)
          }
          swipeStart.current = null
        }}
      >
        <div className="art-parallax">
          <img
            key={study.image}
            className="art-object"
            src={imagePath(study.image)}
            srcSet={`${imagePath(study.image, true)} 720w, ${imagePath(study.image)} 1440w`}
            sizes="(max-width: 680px) 100vw, 55vw"
            width="1440"
            height="960"
            fetchPriority={active === 0 ? 'high' : 'auto'}
            draggable="false"
            alt={study.alt}
          />
        </div>
      </div>
      <div className="art-controls">
        <div className="art-caption" aria-live="polite" aria-atomic="true">
          <span className="fig-line" aria-hidden="true" />
          <span className="fig-number">FIG. 0{active + 1}</span>
          <span className="caption-divider">/</span>
          <span>{study.name} study</span>
        </div>
        <div className="art-buttons">
          <button
            className="circle-control"
            type="button"
            aria-label="Previous form study"
            onClick={() => step(-1)}
          >
            <ArrowLeftIcon />
          </button>
          <button
            className="circle-control"
            type="button"
            aria-label="Next form study"
            onClick={() => step(1)}
          >
            <ArrowRightIcon />
          </button>
        </div>
      </div>
    </div>
  )
}
