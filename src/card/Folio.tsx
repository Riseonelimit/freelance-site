import { useLayoutEffect, useRef } from 'react'
import { makePrint, PRINT_HEIGHT, PRINT_WIDTH } from '../components/specimenPrint'
import { services, studio, type Service } from '../content'
import { editions } from './editions'

// These two folds are the studio monogram used on Anand’s printed cards.
const monogram = 'M0 123 59 0H96L37 123Z M102 10l55 113h-38l-10-20-60 20 14-29 33-12-14-29Z'

function Cover() {
  return (
    <div className="dc-cover">
      <div className="dc-cover-name">Anand Sarolkar</div>
      <svg className="dc-cover-print" viewBox="-13 -16 194 177" aria-hidden="true">
        {Array.from({ length: 11 }, (_, i) => (
          <path key={i} d={monogram} fill="none" stroke="currentColor" strokeWidth=".7"
            transform={'translate(' + (14 - i * 1.3) + ' ' + (23 - i * 2) + ')'} />
        ))}
        <path d={monogram} fill="currentColor" />
      </svg>
      <div className="dc-cover-foot"><span>Design &amp;<br />development</span><span>anandrise.dev</span></div>
    </div>
  )
}

function ServicePrint({ service }: { service: Service }) {
  const canvas = useRef<HTMLCanvasElement>(null)
  useLayoutEffect(() => {
    const context = canvas.current?.getContext('2d')
    if (context) context.drawImage(makePrint(service, false), 0, 0)
  }, [service])
  return (
    <div className={'dc-print dc-stock-' + service.id}>
      <canvas ref={canvas} width={PRINT_WIDTH} height={PRINT_HEIGHT} />
      <div className="dc-print-foot"><span>{service.short}</span><span className="dc-small-arrow">↗</span></div>
    </div>
  )
}

function ServiceNotes({ service }: { service: Service }) {
  return (
    <div className="dc-notes">
      <span className="dc-note-heading">{service.title}</span>
      <strong className="dc-note-line">{editions[service.id].note}</strong>
      <ul>{service.outputs.map(item => <li key={item}>{item}</li>)}</ul>
    </div>
  )
}

function ContactNotes() {
  return (
    <div className="dc-notes dc-contact-notes">
      <span className="dc-note-heading">Correspondence</span>
      <strong className="dc-note-line">Drop me a line.</strong>
      <div className="dc-contact-print"><span>Anand Sarolkar</span><span>{studio.email}</span></div>
    </div>
  )
}

export function Folio({ onTurn, label }: { onTurn: () => void; label: string }) {
  return (
    <div className="dc-desk">
      <div className="dc-shadow" aria-hidden="true" />
      <div className="dc-perspective" aria-hidden="true">
        <div className="dc-book">
          <div className="dc-endboard">
            <div className="dc-end-art"><svg viewBox="0 0 158 124"><path d={monogram} fill="currentColor" /></svg></div>
            <span className="dc-end-word">Anand Sarolkar</span>
          </div>
          {[null, ...services].map((service, index) => (
            <div className="dc-leaf" key={service?.id ?? 'cover'}>
              <div className="dc-face dc-front">{service ? <ServicePrint service={service} /> : <Cover />}</div>
              <div className="dc-face dc-back">{services[index] ? <ServiceNotes service={services[index]} /> : <ContactNotes />}</div>
            </div>
          ))}
        </div>
      </div>
      <button className="dc-art-turn" type="button" aria-label={label} onClick={onTurn} />
    </div>
  )
}
