import { useState } from 'react'
import { ArrowUpRightIcon } from '@phosphor-icons/react/dist/csr/ArrowUpRight'
import { ArrowDownIcon } from '@phosphor-icons/react/dist/csr/ArrowDown'
import { ArrowRightIcon } from '@phosphor-icons/react/dist/csr/ArrowRight'
import { ArrowsClockwiseIcon } from '@phosphor-icons/react/dist/csr/ArrowsClockwise'
import { PencilSimpleIcon } from '@phosphor-icons/react/dist/csr/PencilSimple'
import vasePhoto from '../assets/blue-bottle-vase.jpg'
import type { ServiceId } from '../content'
import { SectionLink, useStudio } from './StudioUI'
import './ClosingDesk.css'

const vaseSource = 'https://www.clevelandart.org/art/1940.694.2'
const fixes = {
  enquiry: {
    service: 'apps',
    action: 'Discuss follow-ups',
    note: 'I’d like a way to keep enquiries together, remember who needs a reply and have the right booking link to hand.',
  },
  photo: {
    service: 'content',
    action: 'Discuss my content',
    note: 'I have photos of finished work sitting in my camera roll. I’d like help turning them into posts with a clear way to enquire.',
  },
  date: {
    service: 'apps',
    action: 'Discuss my calendar',
    note: 'I update the same date in several places. I’d like the booking page and reminders to follow one calendar.',
  },
} satisfies Record<string, { service: ServiceId; action: string; note: string }>
type Moment = keyof typeof fixes

function EnquirySlip({ filed, onFile }: { filed: boolean; onFile: (value: boolean) => void }) {
  const [dragging, setDragging] = useState(false)
  return (
    <div className="tray-assembly" data-filed={filed} data-dragging={dragging}>
      <div className="tray-back" aria-hidden="true" />
      <div
        className="enquiry-ticket"
        draggable={!filed}
        onDragStart={(event) => {
          if (filed) return
          event.dataTransfer.setData('application/x-anand-enquiry', 'follow-up')
          event.dataTransfer.effectAllowed = 'move'
          setDragging(true)
        }}
        onDragEnd={() => setDragging(false)}
      >
        <span className="ticket-kicker">{filed ? 'Follow-up reminder' : 'Unanswered enquiry'}</span>
        <span className="ticket-message">
          {filed ? 'Reply tomorrow.' : '“Is there a slot on Saturday?”'}
        </span>
        {filed && (
          <SectionLink id="workshop-preview" className="paper-reference ticket-booking">
            Booking details <ArrowUpRightIcon aria-hidden="true" />
          </SectionLink>
        )}
        <button
          type="button"
          className="ticket-action"
          aria-pressed={filed}
          onClick={() => onFile(!filed)}
        >
          {filed ? 'Take slip out' : 'File for follow-up'} <ArrowDownIcon aria-hidden="true" />
        </button>
      </div>
      <div
        className="tray-mouth"
        onDragOver={(event) => {
          if (event.dataTransfer.types.includes('application/x-anand-enquiry')) {
            event.preventDefault()
            event.dataTransfer.dropEffect = 'move'
          }
        }}
        onDrop={(event) => {
          if (event.dataTransfer.getData('application/x-anand-enquiry') === 'follow-up') {
            event.preventDefault()
            setDragging(false)
            onFile(true)
          }
        }}
      >
        <span>Follow-up tray</span>
      </div>
    </div>
  )
}

function PhotoPrint({ drafted, onTurn }: { drafted: boolean; onTurn: () => void }) {
  return (
    <div className="photo-assembly">
      <div className="photo-pivot" data-drafted={drafted}>
        <span className="photo-rotor">
          <span className="photo-front" aria-hidden={drafted}>
            <img
              src={vasePhoto}
              width="626"
              height="893"
              loading="lazy"
              decoding="async"
              alt="Blue Bottle Vase from the Cleveland Museum of Art"
            />
            <span className="photo-title">Unpublished photo</span>
          </span>
          <span className="photo-reverse" aria-hidden={!drafted} inert={!drafted}>
            <span className="post-label">Post draft</span>
            <span className="post-picture">
              <img src={vasePhoto} alt="" width="626" height="893" loading="lazy" />
            </span>
            <span className="post-copy">
              A closer look at the curve and deep blue glaze of the Blue Bottle Vase.
            </span>
            <a className="paper-reference" href={vaseSource} target="_blank" rel="noreferrer">
              View the piece <ArrowUpRightIcon aria-hidden="true" />
            </a>
          </span>
        </span>
        <button type="button" className="photo-turn" aria-pressed={drafted} onClick={onTurn}>
          {drafted ? 'Show photo' : 'Flip into a post'} <ArrowsClockwiseIcon aria-hidden="true" />
        </button>
      </div>
    </div>
  )
}

function daysAfter(date: Date, days: number) {
  const result = new Date(date)
  result.setDate(result.getDate() + days)
  return result
}
function nextSaturday() {
  const now = new Date()
  now.setHours(12, 0, 0, 0)
  return daysAfter(now, (6 - now.getDay() + 7) % 7 || 7)
}
const shortDate = new Intl.DateTimeFormat('en-GB', {
  weekday: 'short',
  day: 'numeric',
  month: 'short',
})
const monthDay = new Intl.DateTimeFormat('en-GB', { weekday: 'long', month: 'short' })

function WorkshopDate({ date, onMove }: { date: Date; onMove: () => void }) {
  return (
    <div className="calendar-assembly">
      <div className="date-pad">
        <span className="calendar-rings" aria-hidden="true">
          <i />
          <i />
        </span>
        <span className="date-kicker">Workshop date</span>
        <div className="date-figure" key={date.toDateString()}>
          <span>{date.getDate()}</span>
          <span>
            {monthDay
              .formatToParts(date)
              .filter((part) => part.type !== 'literal')
              .map((part) => (
                <span key={part.type}>{part.value}</span>
              ))}
          </span>
        </div>
        <button type="button" className="move-date" onClick={onMove}>
          Move one day <ArrowRightIcon aria-hidden="true" />
        </button>
      </div>
      <dl className="calendar-copies" id="workshop-preview" tabIndex={-1}>
        <div>
          <dt>Booking page</dt>
          <dd>{shortDate.format(date)}</dd>
        </div>
        <div>
          <dt>Reminder</dt>
          <dd>{shortDate.format(daysAfter(date, -1))}</dd>
        </div>
      </dl>
    </div>
  )
}

export function ClosingDesk() {
  const { startProject } = useStudio()
  const [filed, setFiled] = useState(false)
  const [drafted, setDrafted] = useState(false)
  const [firstDate] = useState(nextSaturday)
  const [offset, setOffset] = useState(0)
  const [moment, setMoment] = useState<Moment | null>(null)
  const date = daysAfter(firstDate, offset)
  const changed = filed || drafted || offset > 0
  const fix = moment ? fixes[moment] : null
  const messages = {
    enquiry: 'Tomorrow’s reminder keeps the enquiry and its booking link together.',
    photo: 'The photo now has a draft caption and a link to the piece.',
    date:
      'The booking page now shows ' +
      shortDate.format(date) +
      '. The reminder moves to ' +
      shortDate.format(daysAfter(date, -1)) +
      '.',
  }

  return (
    <section
      id="closing-desk"
      className="closing-desk"
      data-navigation
      aria-labelledby="closing-title"
    >
      <div className="shell closing-inner">
        <header className="closing-header">
          <h2 id="closing-title">What slipped through today?</h2>
          <p>Pick an object on the desk and try a fix.</p>
        </header>
        <div className="bench-surface">
          <div className="bench-objects">
            <EnquirySlip
              filed={filed}
              onFile={(value) => {
                setFiled(value)
                setMoment(value ? 'enquiry' : null)
              }}
            />
            <PhotoPrint
              drafted={drafted}
              onTurn={() => {
                setDrafted(!drafted)
                setMoment(drafted ? null : 'photo')
              }}
            />
            <WorkshopDate
              date={date}
              onMove={() => {
                setOffset((value) => value + 1)
                setMoment('date')
              }}
            />
          </div>
          <div className="bench-edge">
            <div className="bench-readout">
              <p role="status">
                {moment ? messages[moment] : 'What keeps getting lost or repeated in your day?'}
              </p>
              {fix && (
                <div className="bench-links">
                  <button
                    type="button"
                    className="line-link"
                    onClick={() => startProject(fix.service, { note: fix.note })}
                  >
                    {fix.action} <ArrowUpRightIcon aria-hidden="true" />
                  </button>
                </div>
              )}
            </div>
            <button
              type="button"
              className="own-slip"
              onClick={() =>
                startProject(undefined, {
                  prompt: 'What keeps getting lost or repeated in your day?',
                })
              }
            >
              <PencilSimpleIcon aria-hidden="true" />
              Mine’s different <ArrowUpRightIcon aria-hidden="true" />
            </button>
          </div>
        </div>
        <button
          type="button"
          className="bench-reset"
          disabled={!changed}
          onClick={() => {
            setFiled(false)
            setDrafted(false)
            setOffset(0)
            setMoment(null)
          }}
        >
          <ArrowsClockwiseIcon aria-hidden="true" /> Reset desk
        </button>
      </div>
    </section>
  )
}
