import { useRef, useState, type FormEvent } from 'react'
import { ArrowUpRightIcon } from '@phosphor-icons/react/dist/csr/ArrowUpRight'
import { CopySimpleIcon } from '@phosphor-icons/react/dist/csr/CopySimple'
import { XIcon } from '@phosphor-icons/react/dist/csr/X'
import { services, studio, type ServiceId } from '../content'
import { copyText } from './StudioUI'
import { StudioDialog } from './StudioDialog'
import { ServiceSelect } from './ServiceSelect'

export function ContactDialog({
  initialService,
  initialNote = '',
  initialBudget,
  prompt = 'Tell me about the project',
  onDismiss,
}: {
  initialService?: ServiceId
  initialNote?: string
  initialBudget?: string
  prompt?: string
  onDismiss: () => void
}) {
  const noteField = useRef<HTMLTextAreaElement>(null)
  const [service, setService] = useState<string>(initialService || '')
  const [name, setName] = useState('')
  const [note, setNote] = useState(initialNote)
  const [budget, setBudget] = useState(initialBudget ?? '')
  const [status, setStatus] = useState('')
  const isQuote = initialBudget !== undefined
  const topic = services.find((item) => item.id === service)?.title || 'Freelance project'
  const subject =
    topic + (isQuote ? ' quote request' : ' enquiry') + (name.trim() ? ' from ' + name.trim() : '')
  const brief = [
    'Hi Anand,',
    isQuote && 'I’d like a quote for this project.',
    note.trim(),
    'Project focus: ' + topic,
    budget.trim() && 'Budget: ' + budget.trim(),
    name.trim(),
  ]
    .filter(Boolean)
    .join('\n\n')
  function validNote() {
    if (note.trim()) return true
    noteField.current?.setCustomValidity('Add a few words about your project.')
    noteField.current?.reportValidity()
    return false
  }
  function openDraft(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    if (!validNote()) return
    window.location.href =
      'mailto:' +
      studio.email +
      '?subject=' +
      encodeURIComponent(subject) +
      '&body=' +
      encodeURIComponent(brief)
    setStatus('Send your message in your email app, or copy the brief here.')
  }
  return (
    <StudioDialog className="contact-dialog" titleId="inquiry-title" onDismiss={onDismiss}>
      {(dismiss) => (
        <>
          <div className="dialog-bar">
            <span className="dialog-brand">anand</span>
            <button
              className="dialog-close"
              type="button"
              aria-label="Close project enquiry"
              onClick={dismiss}
            >
              <XIcon />
            </button>
          </div>
          <h2 id="inquiry-title">{isQuote ? 'Ask for a quote' : 'Project enquiry'}</h2>
          <form onSubmit={openDraft}>
            <label>
              Your name <span>(optional)</span>
              <input
                name="name"
                autoComplete="name"
                value={name}
                maxLength={100}
                onChange={(e) => setName(e.target.value)}
              />
            </label>
            <ServiceSelect variant="enquiry" value={service} onChange={setService} />
            {isQuote && (
              <label>
                Your budget <span>(optional)</span>
                <input
                  name="budget"
                  value={budget}
                  maxLength={100}
                  onChange={(e) => {
                    setBudget(e.target.value)
                    setStatus('')
                  }}
                />
              </label>
            )}
            <label>
              {prompt}
              <textarea
                name="brief"
                rows={4}
                required
                ref={noteField}
                value={note}
                placeholder="A few lines or a link is plenty."
                onChange={(e) => {
                  e.target.setCustomValidity('')
                  setNote(e.target.value)
                  setStatus('')
                }}
              />
            </label>
            <div className="form-actions">
              <button className="ink-button" type="submit">
                Open email draft <ArrowUpRightIcon />
              </button>
              <button
                className="line-link"
                type="button"
                onClick={async () => {
                  if (validNote())
                    setStatus(
                      (await copyText(brief))
                        ? 'Project brief copied.'
                        : 'Select the project text to copy it.',
                    )
                }}
              >
                <CopySimpleIcon />
                Copy brief
              </button>
            </div>
            <p className="form-status" role="status">
              {status}
            </p>
          </form>
          <a className="direct-email" href={'mailto:' + studio.email}>
            {studio.email}
            <ArrowUpRightIcon />
          </a>
        </>
      )}
    </StudioDialog>
  )
}
