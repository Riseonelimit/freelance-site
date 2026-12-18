import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { Outlet, ScrollRestoration, useLocation, useNavigationType } from 'react-router-dom'
import { ArrowUpRightIcon } from '@phosphor-icons/react/dist/csr/ArrowUpRight'
import { ArrowUpIcon } from '@phosphor-icons/react/dist/csr/ArrowUp'
import { CopySimpleIcon } from '@phosphor-icons/react/dist/csr/CopySimple'
import { ListIcon } from '@phosphor-icons/react/dist/csr/List'
import { XIcon } from '@phosphor-icons/react/dist/csr/X'
import { ContactDialog } from './components/ContactDialog'
import { SectionLink, StudioMark, copyText, type StartProject } from './components/StudioUI'
import { studio, type ServiceId } from './content'

const navItems = ['Work', 'Services', 'About'] as const

function Header({ startProject }: { startProject: StartProject }) {
  const [menu, setMenu] = useState(false)
  const [active, setActive] = useState('')
  const header = useRef<HTMLElement>(null)
  const menuButton = useRef<HTMLButtonElement>(null)
  const location = useLocation()

  useEffect(() => {
    setMenu(false)
    if (location.pathname !== '/') {
      setActive(location.pathname.startsWith('/work/') ? 'work' : '')
      return
    }
    setActive('')
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setActive(entry.target.id)
        }
      },
      { rootMargin: '-16% 0px -66% 0px' },
    )
    document.querySelectorAll('[data-navigation]').forEach((section) => observer.observe(section))
    return () => observer.disconnect()
  }, [location.pathname])

  useEffect(() => {
    if (!menu) return
    const dismissOutside = (event: PointerEvent) => {
      if (!header.current?.contains(event.target as Node)) setMenu(false)
    }
    const escape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMenu(false)
        menuButton.current?.focus()
      }
    }
    document.addEventListener('pointerdown', dismissOutside)
    document.addEventListener('keydown', escape)
    return () => {
      document.removeEventListener('pointerdown', dismissOutside)
      document.removeEventListener('keydown', escape)
    }
  }, [menu])

  return (
    <header className="site-header" ref={header}>
      <div className="shell header-inner">
        <SectionLink
          id="home"
          className="wordmark"
          aria-label="Anand home"
          onClick={() => setMenu(false)}
        >
          <StudioMark />
          <span>
            Anand<span className="wordmark-period">.</span>
          </span>
        </SectionLink>
        <nav
          className={'primary-nav' + (menu ? ' is-open' : '')}
          id="main-nav"
          aria-label="Main navigation"
        >
          {navItems.map((label) => (
            <SectionLink
              key={label}
              id={label.toLowerCase()}
              aria-current={active === label.toLowerCase() ? 'location' : undefined}
              onClick={() => setMenu(false)}
            >
              {label}
            </SectionLink>
          ))}
        </nav>
        <div className="header-actions">
          <button
            className="talk-button"
            type="button"
            onClick={() => {
              setMenu(false)
              startProject()
            }}
          >
            Let’s talk <ArrowUpRightIcon weight="bold" />
          </button>
          <button
            className="menu-toggle circle-control"
            ref={menuButton}
            type="button"
            aria-label={menu ? 'Close navigation' : 'Open navigation'}
            aria-controls="main-nav"
            aria-expanded={menu}
            onClick={() => setMenu((value) => !value)}
          >
            {menu ? <XIcon /> : <ListIcon />}
          </button>
        </div>
      </div>
    </header>
  )
}

function Footer({ startProject }: { startProject: StartProject }) {
  const [copyStatus, setCopyStatus] = useState('')
  return (
    <footer id="contact" data-navigation>
      <div className="contact-banner">
        <div className="shell contact-inner">
          <div>
            <p className="kicker dark-kicker">
              <span />
              Get in touch
            </p>
            <h2>
              Have something
              <br />
              <em>in mind?</em>
            </h2>
          </div>
          <div className="contact-action">
            <button type="button" className="button button-dark" onClick={() => startProject()}>
              Let’s talk <ArrowUpRightIcon weight="bold" />
            </button>
            <div className="email-line">
              <a href={`mailto:${studio.email}`}>{studio.email}</a>
              <button
                type="button"
                aria-label="Copy email address"
                title="Copy email address"
                onClick={async () => {
                  setCopyStatus(
                    (await copyText(studio.email))
                      ? 'Email copied.'
                      : 'Select the email address to copy it.',
                  )
                }}
              >
                <CopySimpleIcon />
              </button>
            </div>
            <span className="copy-status" role="status">
              {copyStatus}
            </span>
          </div>
        </div>
      </div>
      <div className="shell footer-base">
        <span>© {new Date().getFullYear()} Anand Sarolkar</span>
        <div className="footer-social">
          <a href={studio.github} target="_blank" rel="noreferrer">
            GitHub <ArrowUpRightIcon />
          </a>
          <a href={studio.linkedin} target="_blank" rel="noreferrer">
            LinkedIn <ArrowUpRightIcon />
          </a>
        </div>
        <button
          type="button"
          className="top-link"
          onClick={() => {
            const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
            window.scrollTo({ top: 0, behavior: reduced ? 'instant' : 'smooth' })
            document.getElementById('main-content')?.focus({ preventScroll: true })
          }}
        >
          Back to top <ArrowUpIcon />
        </button>
      </div>
    </footer>
  )
}

export default function Layout() {
  const [inquiry, setInquiry] = useState<{ service?: ServiceId } | null>(null)
  const location = useLocation()
  const navigationType = useNavigationType()
  const previousPath = useRef(location.pathname)
  const startProject: StartProject = (service) => setInquiry({ service })

  useLayoutEffect(() => {
    if (previousPath.current !== location.pathname) {
      document.documentElement.classList.remove('section-navigation')
      if (navigationType !== 'POP' && !location.hash)
        document.getElementById('main-content')?.focus({ preventScroll: true })
    }
    previousPath.current = location.pathname
    if (navigationType === 'PUSH' && location.hash) {
      const section = document.getElementById(location.hash.slice(1))
      const heading = section?.querySelector<HTMLElement>('h3 > button, h1, h2')
      if (heading) {
        if (heading.tagName !== 'BUTTON') heading.tabIndex = -1
        heading.focus({ preventScroll: true })
      }
    }
    const timer = window.setTimeout(
      () => document.documentElement.classList.remove('section-navigation'),
      800,
    )
    return () => window.clearTimeout(timer)
  }, [location, navigationType])

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.classList.add('revealed')
            observer.unobserve(entry.target)
          }
        }
      },
      { threshold: 0.07 },
    )
    document.querySelectorAll('[data-reveal]').forEach((element) => observer.observe(element))
    return () => observer.disconnect()
  }, [location.pathname])

  return (
    <>
      <a
        className="skip-link"
        href="#main-content"
        onClick={(event) => {
          event.preventDefault()
          document.getElementById('main-content')?.focus()
        }}
      >
        Skip to content
      </a>
      <Header startProject={startProject} />
      <main id="main-content" tabIndex={-1}>
        <Outlet context={{ startProject }} />
      </main>
      <Footer startProject={startProject} />
      {inquiry && (
        <ContactDialog initialService={inquiry.service} onDismiss={() => setInquiry(null)} />
      )}
      <ScrollRestoration />
    </>
  )
}
