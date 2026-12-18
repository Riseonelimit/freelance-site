import { useRef, useState } from 'react'
import type { FormEvent } from 'react'
import { ArrowUpRightIcon } from '@phosphor-icons/react/dist/csr/ArrowUpRight'
import { CopySimpleIcon } from '@phosphor-icons/react/dist/csr/CopySimple'
import { XIcon } from '@phosphor-icons/react/dist/csr/X'
import { services, studio, type ServiceId } from '../content'
import { copyText } from './StudioUI'
import { StudioDialog } from './StudioDialog'

export function ContactDialog({
  initialService,
  onDismiss,
}: {
  initialService?: ServiceId
  onDismiss: () => void
}) {
  const noteField = useRef<HTMLTextAreaElement>(null)
  const [service, setService] = useState<string>(initialService || '')
  const [name, setName] = useState('')
  const [note, setNote] = useState('')
  const [status, setStatus] = useState('')

  const topic = services.find((item) => item.id === service)?.title || 'Freelance project'
  const subject = `${topic} enquiry${name.trim() ? ' from ' + name.trim() : ''}`
  const brief = `Hi Anand,\n\n${note.trim()}\n\nProject focus: ${topic}${name.trim() ? '\n\n' + name.trim() : ''}`

  function validNote() {
    if (note.trim()) return true
    noteField.current?.setCustomValidity('Add a few words about your project.')
    noteField.current?.reportValidity()
    return false
  }

  function openDraft(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (!validNote()) return
    window.location.href = `mailto:${studio.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(brief)}`
    setStatus('Finish and send your message in your email app. You can also copy the brief below.')
  }

  return (
    <StudioDialog className="contact-dialog" titleId="inquiry-title" onDismiss={onDismiss}>
      <div className="dialog-top">
        <span className="kicker dark-kicker">
          <span />
          Project enquiry
        </span>
        <button
          type="button"
          onClick={onDismiss}
          className="light-circle"
          aria-label="Close project enquiry"
        >
          <XIcon />
        </button>
      </div>
      <h2 id="inquiry-title">
        Let’s <em>talk.</em>
      </h2>
      <p className="dialog-lead">Tell me a little about what you have in mind.</p>
      <form onSubmit={openDraft}>
        <div className="form-row">
          <label>
            Your name <span>(optional)</span>
            <input
              autoComplete="name"
              name="name"
              placeholder="Your name"
              value={name}
              onChange={(event) => setName(event.target.value)}
              maxLength={100}
            />
          </label>
          <label>
            Project focus
            <select
              name="focus"
              value={service}
              onChange={(event) => setService(event.target.value)}
            >
              <option value="">A mix of things</option>
              {services.map((item) => (
                <option key={item.id} value={item.id}>
                  {item.short}
                </option>
              ))}
            </select>
          </label>
        </div>
        <label>
          What would you like to make?
          <textarea
            name="brief"
            ref={noteField}
            rows={4}
            required
            placeholder="An idea, a problem to solve, or a link to what you have today…"
            value={note}
            onChange={(event) => {
              event.target.setCustomValidity('')
              setNote(event.target.value)
              setStatus('')
            }}
          />
        </label>
        <div className="form-actions">
          <button type="submit" className="button button-dark">
            Open email draft <ArrowUpRightIcon />
          </button>
          <button
            type="button"
            className="text-link dark-link"
            onClick={async () => {
              if (!validNote()) return
              setStatus(
                (await copyText(brief))
                  ? 'Project brief copied.'
                  : 'Select and copy the text in the project field.',
              )
            }}
          >
            <CopySimpleIcon /> Copy brief
          </button>
        </div>
        <p className="form-status" role="status">
          {status}
        </p>
      </form>
      <div className="direct-email">
        Or email me directly <a href={`mailto:${studio.email}`}>{studio.email}</a>
      </div>
    </StudioDialog>
  )
}
