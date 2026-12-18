import type { ComponentProps } from 'react'
import { Link, useLocation, useOutletContext } from 'react-router-dom'
import type { Service, ServiceId } from '../content'

export interface BriefSeed {
  note?: string
  prompt?: string
  budget?: string
}
export type StartProject = (service?: ServiceId, brief?: BriefSeed) => void
export interface StudioContext {
  startProject: StartProject
  activeService: Service
  selectService: (service: Service) => void
}

export const useStudio = () => useOutletContext<StudioContext>()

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
      to={'/#' + id}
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
          if (location.hash === '#' + id) document.getElementById(id)?.scrollIntoView()
        }
      }}
    >
      {children}
    </Link>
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
