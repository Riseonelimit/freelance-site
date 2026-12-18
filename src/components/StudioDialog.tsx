import { useLayoutEffect, useRef } from 'react'
import type { ReactNode } from 'react'

export function StudioDialog({
  className,
  titleId,
  motion = 'drawer',
  onDismiss,
  children,
}: {
  className: string
  titleId: string
  motion?: 'drawer' | 'fade'
  onDismiss: () => void
  children: (dismiss: () => void) => ReactNode
}) {
  const dialog = useRef<HTMLDialogElement>(null)
  const exit = useRef<Animation | null>(null)
  function dismiss() {
    const el = dialog.current
    if (exit.current) return
    if (!el?.animate || matchMedia('(prefers-reduced-motion: reduce)').matches) {
      onDismiss()
      return
    }
    el.classList.add('is-closing')
    exit.current = el.animate(
      motion === 'fade'
        ? [{ opacity: 1 }, { opacity: 0 }]
        : [{ transform: getComputedStyle(el).transform }, { transform: 'translateX(103%)' }],
      {
        duration: motion === 'fade' ? 140 : 240,
        easing: 'cubic-bezier(.52,.02,.82,.55)',
        fill: 'forwards',
      },
    )
    exit.current.onfinish = onDismiss
  }
  useLayoutEffect(() => {
    const el = dialog.current
    if (!el) return
    const trigger = document.activeElement
    const previousOverflow = document.documentElement.style.overflow
    el.showModal()
    document.documentElement.style.overflow = 'hidden'
    return () => {
      exit.current?.cancel()
      exit.current = null
      el.close()
      document.documentElement.style.overflow = previousOverflow
      if (trigger instanceof HTMLElement && trigger.isConnected)
        trigger.focus({ preventScroll: true })
    }
  }, [])
  return (
    <dialog
      ref={dialog}
      className={className}
      aria-labelledby={titleId}
      onCancel={(event) => {
        event.preventDefault()
        dismiss()
      }}
      onClick={(event) => {
        if (event.target !== event.currentTarget) return
        const box = event.currentTarget.getBoundingClientRect()
        if (
          event.clientX < box.left ||
          event.clientX > box.right ||
          event.clientY < box.top ||
          event.clientY > box.bottom
        )
          dismiss()
      }}
    >
      {children(dismiss)}
    </dialog>
  )
}
