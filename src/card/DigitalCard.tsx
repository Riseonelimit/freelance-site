import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import type { KeyboardEvent } from 'react'
import { ArrowDownIcon as ArrowDown } from '@phosphor-icons/react/dist/csr/ArrowDown'
import { ArrowUpIcon as ArrowUp } from '@phosphor-icons/react/dist/csr/ArrowUp'
import { ArrowUpRightIcon as ArrowUpRight } from '@phosphor-icons/react/dist/csr/ArrowUpRight'
import { DownloadSimpleIcon as DownloadSimple } from '@phosphor-icons/react/dist/csr/DownloadSimple'
import signature from '../../artwork/instagram/anand-logo.svg'
import { trackInteraction } from '../analytics'
import { services, studio, type Service } from '../content'
import { editions } from './editions'
import { Folio } from './Folio'
import { observeCardViews } from './trackCardViews'

const tabs = ['About', ...services.map(service => editions[service.id].tab), 'Contact']
const last = tabs.length - 1
const vcard = './anand.vcf'
const clamp = (value: number) => Math.max(0, Math.min(1, value))
const ease = (t: number) => t * t * (3 - 2 * t)

function pose(desk: HTMLElement, leaves: HTMLElement[], progress: number) {
  const opening = ease(clamp(progress))
  const lift = Math.sin(Math.PI * (progress % 1))
  desk.style.setProperty('--shift', (-53 + 53 * opening) + '%')
  desk.style.setProperty('--center-y', (55 - 4 * opening) + '%')
  desk.style.setProperty('--zoom', String(1.18 - .18 * opening))
  desk.style.setProperty('--hit-width', String(1.18 + .82 * opening))
  desk.style.setProperty('--roll', (-8 + 6 * opening - 2 * lift) + 'deg')
  desk.style.setProperty('--pitch', (9 - 5 * opening + 5 * lift) + 'deg')
  desk.style.setProperty('--yaw', (-12 + 10 * opening - 4 * lift) + 'deg')
  desk.style.setProperty('--shadow-width', (50 + 29 * opening) + '%')
  leaves.forEach((leaf, index) => {
    const turn = ease(clamp((progress - index - .07) / .86))
    const depth = (leaves.length - index) * (1 - turn) + (index + 1) * turn
    leaf.style.setProperty('--turn', (-180 * turn) + 'deg')
    leaf.style.setProperty('--depth', (depth * 1.1) + 'px')
  })
}

function EmailLink() {
  return <a className="dc-text-link" href={'mailto:' + studio.email}
    onClick={() => trackInteraction('email_link_click', { placement: 'digital_card' })}>
    {studio.email}<ArrowUpRight aria-hidden="true" />
  </a>
}

function Chapter({ index, active, service }: { index: number; active: number; service?: Service }) {
  const edition = service && editions[service.id]
  const [lead, accent] = edition?.title ?? (index === 0 ? ['', 'Anand'] : ['Get in', 'touch'])
  const Heading = index === 0 ? 'h1' : 'h2'
  return (
    <section className="dc-chapter" id={'dc-chapter-' + index} data-current={index === active}
      data-card-section={service?.id ?? (index === last ? 'contact' : 'about')} aria-labelledby={'dc-heading-' + index}>
      <p className="dc-kicker">{index === 0 ? 'Digital business card' : edition ? 'What I do' : 'Contact'}</p>
      <Heading className="dc-title" id={'dc-heading-' + index}>
        {lead && <><span>{lead}</span>{' '}</>}<em>{accent}</em>
      </Heading>
      <p className="dc-description">{service ? service.intro : index === 0
        ? 'I’m an independent designer and full-stack engineer in India. I make websites, identities and tools for people building a business.'
        : 'Tell me what you’re working on, or save my details for the day you need them.'}</p>
      {service && edition ? <>
        <ul className="dc-accessible-outputs" aria-label="What’s included">{service.outputs.map(item => <li key={item}>{item}</li>)}</ul>
        <a className="dc-text-link" href={'../#/services/' + service.id}
          onClick={() => trackInteraction('card_link_click', { placement: 'digital_card', link_type: 'service', service_id: service.id })}>
          {edition.link}<ArrowUpRight aria-hidden="true" />
        </a>
      </> : <EmailLink />}
      {index === last && <div className="dc-profiles">
        <a href={studio.portfolio} onClick={() => trackInteraction('card_link_click', { placement: 'digital_card', link_type: 'portfolio' })}>
          Portfolio <ArrowUpRight />
        </a>
        <a href={studio.linkedin} onClick={() => trackInteraction('card_link_click', { placement: 'digital_card', link_type: 'linkedin' })}>
          LinkedIn <ArrowUpRight />
        </a>
      </div>}
    </section>
  )
}

export function DigitalCard() {
  const track = useRef<HTMLElement>(null)
  const shell = useRef<HTMLDivElement>(null)
  const extent = useRef({ top: 0, travel: 0 })
  const [active, setActive] = useState(0)

  useLayoutEffect(() => {
    const rail = track.current!
    const frame = shell.current!
    const desk = frame.querySelector<HTMLElement>('.dc-desk')!
    const leaves = Array.from(desk.querySelectorAll<HTMLElement>('.dc-leaf'))
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)')
    let pending = 0
    const paint = () => {
      pending = 0
      const { top, travel } = extent.current
      const progress = travel > 0 ? clamp((window.scrollY - top) / travel) * last : 0
      const current = Math.round(progress)
      setActive(current)
      pose(desk, leaves, reduced.matches ? current : progress)
    }
    const requestPaint = () => {
      if (!pending) pending = window.requestAnimationFrame(paint)
    }
    const measure = () => {
      extent.current = { top: rail.getBoundingClientRect().top + window.scrollY, travel: rail.offsetHeight - frame.offsetHeight }
      requestPaint()
    }
    measure()
    const observer = new ResizeObserver(measure)
    observer.observe(rail)
    observer.observe(frame)
    window.addEventListener('scroll', requestPaint, { passive: true })
    window.addEventListener('pageshow', measure)
    reduced.addEventListener('change', requestPaint)
    return () => {
      window.cancelAnimationFrame(pending)
      observer.disconnect()
      window.removeEventListener('scroll', requestPaint)
      window.removeEventListener('pageshow', measure)
      reduced.removeEventListener('change', requestPaint)
    }
  }, [])

  useEffect(() => observeCardViews(track.current!), [])

  function goTo(index: number) {
    const { top, travel } = extent.current
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    window.scrollTo({ top: top + travel * index / last, behavior: reduced ? 'instant' : 'smooth' })
  }

  function navigate(event: KeyboardEvent<HTMLElement>) {
    const buttons = Array.from(event.currentTarget.querySelectorAll('button'))
    const focused = buttons.indexOf(event.target as HTMLButtonElement)
    if (focused < 0) return
    let next: number
    switch (event.key) {
      case 'ArrowRight': next = Math.min(last, focused + 1); break
      case 'ArrowLeft': next = Math.max(0, focused - 1); break
      case 'Home': next = 0; break
      case 'End': next = last; break
      default: return
    }
    event.preventDefault()
    buttons[next].focus({ preventScroll: true })
    goTo(next)
  }

  return (
    <main className="dc-track" ref={track}>
      <div className="dc-shell" ref={shell}>
        <header className="dc-header">
          <img className="dc-signature" src={signature} alt="Anand" width="532" height="124" />
          <a className="dc-save" href={vcard} download="Anand.vcf"
            onClick={() => trackInteraction('contact_save', { placement: 'digital_card' })}>
            <DownloadSimple aria-hidden="true" />Save contact
          </a>
        </header>
        <div className="dc-body">
          <div className="dc-copy" aria-live="polite">
            <Chapter index={0} active={active} />
            {services.map((service, i) => <Chapter key={service.id} index={i + 1} active={active} service={service} />)}
            <Chapter index={last} active={active} />
          </div>
          <Folio onTurn={() => goTo(active === last ? 0 : active + 1)}
            label={active === last ? 'Close the card' : 'Open the ' + tabs[active + 1] + ' spread'} />
        </div>
        <footer className="dc-footer">
          <nav className="dc-index" aria-label="Card sections" onKeyDown={navigate}>
            {tabs.map((tab, i) => <button key={tab} aria-current={active === i ? 'step' : undefined}
              onClick={() => goTo(i)}>{tab}</button>)}
          </nav>
          <button className="dc-turn" onClick={() => goTo(active === last ? 0 : active + 1)}>
            {active === 0 ? 'Scroll to open' : active === last ? 'Back to cover' : 'Turn the page'}
            <span>{active === last ? <ArrowUp /> : <ArrowDown />}</span>
          </button>
        </footer>
      </div>
    </main>
  )
}
