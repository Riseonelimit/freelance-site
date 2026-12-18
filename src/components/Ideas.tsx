import { useEffect, useLayoutEffect, useRef, useState, type FormEvent } from 'react'
import { ArrowUpRightIcon } from '@phosphor-icons/react/dist/csr/ArrowUpRight'
import { LightningIcon } from '@phosphor-icons/react/dist/csr/Lightning'
import { MapPinIcon } from '@phosphor-icons/react/dist/csr/MapPin'
import { PlusIcon } from '@phosphor-icons/react/dist/csr/Plus'
import { projects } from '../content'
import { useStudio } from './StudioUI'
import './Ideas.css'

const storageKey = 'anandrise.freelance.idea'

function readIdea() {
  try {
    return localStorage.getItem(storageKey)
  } catch {
    return null
  }
}

function YourIdea() {
  const { startProject } = useStudio()
  const [saved, setSaved] = useState(readIdea)
  const [draft, setDraft] = useState<string | null>(null)
  const [message, setMessage] = useState('')
  const field = useRef<HTMLTextAreaElement>(null)
  const discuss = useRef<HTMLButtonElement>(null)
  const moveFocus = useRef(false)
  const writing = !saved || draft !== null

  useLayoutEffect(() => {
    if (moveFocus.current) {
      const target = writing ? field.current : discuss.current
      target?.focus({ preventScroll: true })
      moveFocus.current = false
    }
  }, [writing])

  useEffect(() => {
    function sync(event: StorageEvent) {
      if (event.key !== storageKey && event.key !== null) return
      setSaved(readIdea())
      setMessage('')
    }
    window.addEventListener('storage', sync)
    return () => window.removeEventListener('storage', sync)
  }, [])

  function save(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const idea = draft?.trim()
    if (!idea) {
      field.current?.setCustomValidity('Write a few words about your idea.')
      field.current?.reportValidity()
      return
    }
    try {
      localStorage.setItem(storageKey, idea)
      setMessage('Saved on this device. Share it when you’re ready.')
    } catch {
      setMessage('Added for this visit. Share it before leaving the page.')
    }
    moveFocus.current = true
    setSaved(idea)
    setDraft(null)
  }

  function remove() {
    try {
      localStorage.removeItem(storageKey)
      setMessage('Your idea was removed.')
    } catch {
      setMessage('Cleared from this page. The browser blocked access to saved ideas.')
    }
    moveFocus.current = true
    setSaved(null)
    setDraft(null)
  }

  return (
    <article className="your-idea" aria-labelledby="your-idea-title">
      <div className="your-idea-intro">
        <PlusIcon className="your-idea-mark" weight="regular" aria-hidden="true" />
        <h3 id="your-idea-title">
          {writing ? (saved ? 'Edit your idea' : 'Add your own idea') : 'Your idea'}
        </h3>
        <p>
          {writing
            ? 'What do you keep explaining, chasing or doing twice?'
            : 'Want to work on this together? Bring your note into an enquiry.'}
        </p>
      </div>
      <div className="your-idea-body">
        {writing ? (
          <form onSubmit={save} className="your-idea-form">
            <textarea
              ref={field}
              aria-labelledby="your-idea-title"
              aria-describedby="idea-status"
              name="idea"
              rows={3}
              required
              placeholder="I keep sending the same photos to new customers…"
              value={draft ?? ''}
              onChange={(event) => {
                event.target.setCustomValidity('')
                setDraft(event.target.value)
                setMessage('')
              }}
            />
            <div className="your-idea-actions">
              <button type="submit" className="idea-action">
                {saved ? 'Save changes' : 'Add my idea'}{' '}
                <PlusIcon weight="bold" aria-hidden="true" />
              </button>
              {saved && (
                <button
                  type="button"
                  className="idea-text-action"
                  onClick={() => {
                    moveFocus.current = true
                    setDraft(null)
                    setMessage('')
                  }}
                >
                  Cancel
                </button>
              )}
            </div>
          </form>
        ) : (
          <>
            <div className="your-idea-note" role="region" tabIndex={0} aria-label="Your saved idea">
              {saved}
            </div>
            <div className="your-idea-actions">
              <button
                ref={discuss}
                type="button"
                className="idea-action"
                onClick={() =>
                  startProject(undefined, { note: saved, prompt: 'Your idea for Anand' })
                }
              >
                Discuss with Anand <ArrowUpRightIcon weight="bold" aria-hidden="true" />
              </button>
              <button
                type="button"
                className="idea-text-action"
                onClick={() => {
                  moveFocus.current = true
                  setDraft(saved)
                  setMessage('')
                }}
              >
                Edit
              </button>
              <button type="button" className="idea-text-action" onClick={remove}>
                Remove
              </button>
            </div>
          </>
        )}
        <p className="idea-status" id="idea-status" role="status">
          {message || (saved ? 'Your private draft.' : 'Private until you share it with Anand.')}
        </p>
      </div>
    </article>
  )
}

const prints = {
  referral: (
    <div className="idea-referral">
      <div className="idea-map">
        <i />
        <MapPinIcon weight="fill" />
      </div>
      <div className="visit-card">
        <span className="visit-cross" />
        <span>Home visits</span>
        <small>Physio Durvesh · Pune</small>
      </div>
    </div>
  ),
  ticket: (
    <div className="idea-ticket">
      <span className="ticket-stub">
        <LightningIcon weight="fill" />
      </span>
      <span className="ticket-face">
        Slot reserved
        <i />
      </span>
    </div>
  ),
  journal: (
    <div className="idea-journal">
      <span className="journal-page" />
      <span className="journal-page journal-recto">
        <i />
      </span>
    </div>
  ),
}

export function Ideas() {
  return (
    <section id="ideas" className="ideas-section" data-navigation aria-labelledby="ideas-title">
      <div className="shell ideas-inner">
        <h2 id="ideas-title">Ideas I’ve worked on</h2>
        <div className="ideas-grid">
          <YourIdea />
          {projects.map(
            ({ slug, name, href, idea }) =>
              idea && (
                <article key={slug} className={'idea-example idea-' + idea.print + '-tile'}>
                  <div className="idea-art" aria-hidden="true">
                    {prints[idea.print]}
                  </div>
                  <div className="idea-example-copy">
                    <h3>{idea.question}</h3>
                    <p>{idea.answer}</p>
                    <a className="idea-source" href={href} target="_blank" rel="noreferrer">
                      {name} <ArrowUpRightIcon aria-hidden="true" />
                    </a>
                  </div>
                </article>
              ),
          )}
        </div>
      </div>
    </section>
  )
}
