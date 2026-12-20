import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import {
  Outlet,
  ScrollRestoration,
  useLocation,
  useNavigationType,
  type Location,
} from 'react-router-dom'
import { ArrowUpRightIcon } from '@phosphor-icons/react/dist/csr/ArrowUpRight'
import { CopySimpleIcon } from '@phosphor-icons/react/dist/csr/CopySimple'
import { ListIcon } from '@phosphor-icons/react/dist/csr/List'
import { XIcon } from '@phosphor-icons/react/dist/csr/X'
import { ContactDialog } from './components/ContactDialog'
import { AnalyticsPreferences } from './components/AnalyticsPreferences'
import { analyticsConfigured, trackInteraction } from './analytics'
import { StudioCursor } from './components/StudioCursor'
import {
  SectionLink,
  copyText,
  type BriefSeed,
  type StartProject,
  type StudioContext,
} from './components/StudioUI'
import { services, studio, type ServiceId } from './content'

const sections = [
  ['Services', 'services'],
  ['Process', 'process'],
  ['Ideas', 'ideas'],
  ['Pricing', 'pricing'],
  ['Work', 'work'],
  ['About', 'about'],
] as const

function scrollKey(location: Location) {
  // A manually opened hash URL can share the default history key with the previous page.
  return location.key === 'default'
    ? location.pathname + location.search + location.hash
    : location.key
}

function Masthead({ startProject }: { startProject: StartProject }) {
  const [menu, setMenu] = useState(false)
  const header = useRef<HTMLElement>(null)
  const toggle = useRef<HTMLButtonElement>(null)
  const location = useLocation()
  const [view, setView] = useState('services')
  useEffect(() => {
    setMenu(false)
    if (location.pathname !== '/') {
      const section = location.pathname.split('/')[1]
      setView(section === 'work' || section === 'services' ? section : '')
      return
    }
    const positions = new Map<Element, boolean>()
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => positions.set(entry.target, entry.isIntersecting))
        const shown = Array.from(positions)
          .filter(([, inside]) => inside)
          .map(([element]) => element.id)
        const target = location.hash.startsWith('#work-') ? 'work' : location.hash.slice(1)
        setView(shown.includes(target) ? target : shown[0] || '')
      },
      { rootMargin: '-12% 0px -55% 0px' },
    )
    document.querySelectorAll('[data-navigation]').forEach((element) => observer.observe(element))
    return () => observer.disconnect()
  }, [location.pathname, location.hash])
  useEffect(() => {
    if (!menu) return
    const outside = (e: PointerEvent) => {
      if (!header.current?.contains(e.target as Node)) setMenu(false)
    }
    const key = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setMenu(false)
        toggle.current?.focus()
      }
    }
    document.addEventListener('pointerdown', outside)
    document.addEventListener('keydown', key)
    return () => {
      document.removeEventListener('pointerdown', outside)
      document.removeEventListener('keydown', key)
    }
  }, [menu])
  return (
    <header className="masthead" ref={header}>
      <div className="shell masthead-inner">
        <SectionLink
          id="home"
          className="wordmark"
          aria-label="Anand home"
          onClick={() => setMenu(false)}
        >
          <span className="fold-mark" aria-hidden="true">
            <i />
            <i />
          </span>
          anand
        </SectionLink>
        <span className="role-line">
          Independent designer
          <br />
          &amp; developer
        </span>
        <nav
          id="primary-navigation"
          className={'main-nav' + (menu ? ' nav-open' : '')}
          aria-label="Main navigation"
        >
          {sections.map(([label, id]) => (
            <SectionLink
              key={label}
              id={id}
              aria-current={view === id ? 'location' : undefined}
              onClick={() => {
                trackInteraction('section_select', { section_id: id })
                setMenu(false)
              }}
            >
              {label}
            </SectionLink>
          ))}
        </nav>
        <button
          className="contact-trigger"
          type="button"
          onClick={() => {
            setMenu(false)
            startProject()
          }}
        >
          Contact <ArrowUpRightIcon weight="bold" />
        </button>
        <button
          type="button"
          className="menu-toggle"
          ref={toggle}
          aria-label={menu ? 'Close navigation' : 'Open navigation'}
          aria-expanded={menu}
          aria-controls="primary-navigation"
          onClick={() => setMenu(!menu)}
        >
          {menu ? <XIcon /> : <ListIcon />}
        </button>
      </div>
    </header>
  )
}

function Footer({ startProject }: { startProject: StartProject }) {
  const [copied, setCopied] = useState('')
  return (
    <footer className="site-footer">
      <div className="shell footer-inner">
        <button className="footer-invite" type="button" onClick={() => startProject()}>
          Start a project <ArrowUpRightIcon />
        </button>
        <div className="footer-bottom">
          <div className="footer-email">
            <a
              href={'mailto:' + studio.email}
              onClick={() => trackInteraction('email_link_click', { placement: 'footer' })}
            >
              {studio.email}
            </a>
            <button
              type="button"
              title="Copy email address"
              aria-label="Copy email address"
              onClick={async () =>
                setCopied(
                  (await copyText(studio.email))
                    ? 'Email copied.'
                    : 'Select the address to copy it.',
                )
              }
            >
              <CopySimpleIcon />
            </button>
            <span role="status">{copied}</span>
          </div>
          <div className="social-links">
            {analyticsConfigured && <AnalyticsPreferences />}
            <a href={studio.linkedin} target="_blank" rel="noreferrer">
              LinkedIn <ArrowUpRightIcon />
            </a>
          </div>
        </div>
      </div>
    </footer>
  )
}

export default function Layout() {
  const [inquiry, setInquiry] = useState<({ service?: ServiceId } & BriefSeed) | null>(null)
  const [activeService, selectService] = useState(services[0])
  const location = useLocation()
  const navType = useNavigationType()
  const previous = useRef(location.pathname)
  const shutters = useRef<HTMLDivElement>(null)
  const startProject: StartProject = (service, brief) => {
    trackInteraction('enquiry_open', {
      service_id: service,
      enquiry_type: brief?.budget !== undefined ? 'quote' : 'project',
    })
    setInquiry({ service, ...brief })
  }
  useLayoutEffect(() => {
    const changed = previous.current !== location.pathname
    if (changed) {
      document.documentElement.classList.remove('section-navigation')
      if (navType !== 'POP' && !location.hash)
        document.getElementById('main-content')?.focus({ preventScroll: true })
      if (
        !('startViewTransition' in document) &&
        !matchMedia('(prefers-reduced-motion: reduce)').matches
      ) {
        shutters.current
          ?.querySelectorAll('i')
          .forEach((strip, i) =>
            strip.animate([{ transform: 'scaleY(1)' }, { transform: 'scaleY(0)' }], {
              duration: 440,
              delay: i * 40,
              easing: 'cubic-bezier(.7,0,.2,1)',
              fill: 'backwards',
            }),
          )
      }
    }
    previous.current = location.pathname
    if (navType === 'PUSH' && location.hash) {
      const target = document.getElementById(location.hash.slice(1))
      const heading =
        target?.querySelector<HTMLElement>('h1, h2, a') ??
        (target?.hasAttribute('tabindex') ? target : null)
      if (heading) {
        if (!heading.matches('a')) heading.tabIndex = -1
        heading.focus({ preventScroll: true })
      }
    }
    const timer = setTimeout(
      () => document.documentElement.classList.remove('section-navigation'),
      900,
    )
    return () => clearTimeout(timer)
  }, [location, navType])

  useEffect(() => {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const observer = new IntersectionObserver(
      (entries) =>
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('in-view')
            observer.unobserve(entry.target)
          }
        }),
      { threshold: 0.12 },
    )
    document.querySelectorAll('[data-reveal]').forEach((el) => observer.observe(el))
    return () => observer.disconnect()
  }, [location.pathname])
  return (
    <>
      <a
        className="skip-link"
        href="#main-content"
        onClick={(e) => {
          e.preventDefault()
          document.getElementById('main-content')?.focus()
        }}
      >
        Skip to content
      </a>
      <Masthead startProject={startProject} />
      <main id="main-content" tabIndex={-1}>
        <Outlet context={{ startProject, activeService, selectService } satisfies StudioContext} />
      </main>
      <Footer startProject={startProject} />
      <div className="route-shutters" aria-hidden="true" ref={shutters}>
        <i />
        <i />
        <i />
      </div>
      {inquiry && (
        <ContactDialog
          initialService={inquiry.service}
          initialNote={inquiry.note}
          initialBudget={inquiry.budget}
          prompt={inquiry.prompt}
          onDismiss={() => setInquiry(null)}
        />
      )}
      <ScrollRestoration getKey={scrollKey} />
      <StudioCursor />
    </>
  )
}
