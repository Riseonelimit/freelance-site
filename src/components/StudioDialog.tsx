import { useLayoutEffect, useRef } from 'react'
import type { ReactNode } from 'react'

export function StudioDialog({
  className,
  titleId,
  onDismiss,
  children,
}: {
  className: string
  titleId: string
  onDismiss: () => void
  children: ReactNode
}) {
  const dialog = useRef<HTMLDialogElement>(null)
  useLayoutEffect(() => {
    const el = dialog.current
    if (!el) return
    const trigger = document.activeElement
    const previousOverflow = document.documentElement.style.overflow
    el.showModal()
    document.documentElement.style.overflow = 'hidden'
    return () => {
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
        onDismiss()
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
          onDismiss()
      }}
    >
      {children}
    </dialog>
  )
}
