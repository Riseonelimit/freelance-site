import type { ComponentProps } from 'react'
import { Link, useLocation, useOutletContext } from 'react-router-dom'
import { imagePath, type ServiceId } from '../content'

export type StartProject = (service?: ServiceId) => void
export const useStartProject = () => useOutletContext<{ startProject: StartProject }>().startProject

export function StudioMark({ small = false }: { small?: boolean }) {
  return (
    <span className={small ? 'studio-mark small-mark' : 'studio-mark'} aria-hidden="true">
      <i />
      <i />
      <i />
      <i />
      <i />
      <i />
    </span>
  )
}

export function SectionLink({
  id,
  children,
  onClick,
  ...props
}: Omit<ComponentProps<typeof Link>, 'to' | 'id'> & { id: string }) {
  const location = useLocation()
  return (
    <Link
      {...props}
      to={`/#${id}`}
      viewTransition={location.pathname !== '/'}
      onClick={(event) => {
        onClick?.(event)
        if (
          event.defaultPrevented ||
          event.metaKey ||
          event.ctrlKey ||
          event.shiftKey ||
          event.altKey
        )
          return
        if (location.pathname === '/') {
          document.documentElement.classList.add('section-navigation')
          if (location.hash === `#${id}`) document.getElementById(id)?.scrollIntoView()
        }
      }}
    >
      {children}
    </Link>
  )
}

export function ResponsiveImage({
  name,
  alt,
  sizes,
  eager = false,
  className,
}: {
  name: string
  alt: string
  sizes: string
  eager?: boolean
  className?: string
}) {
  return (
    <img
      className={className}
      src={imagePath(name)}
      srcSet={`${imagePath(name, true)} 720w, ${imagePath(name)} 1440w`}
      sizes={sizes}
      alt={alt}
      width="1440"
      height="960"
      loading={eager ? 'eager' : 'lazy'}
      decoding="async"
    />
  )
}

export async function copyText(text: string) {
  try {
    await navigator.clipboard.writeText(text)
    return true
  } catch {
    const active = document.activeElement
    const field = document.createElement('textarea')
    field.value = text
    field.className = 'clipboard-field'
    const root = document.querySelector('dialog[open]') || document.body
    root.append(field)
    field.select()
    try {
      return document.execCommand('copy')
    } catch {
      return false
    } finally {
      field.remove()
      if (active instanceof HTMLElement) active.focus({ preventScroll: true })
    }
  }
}
