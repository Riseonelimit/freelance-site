import { useState, type FormEvent } from 'react'
import { ArrowUpRightIcon } from '@phosphor-icons/react/dist/csr/ArrowUpRight'
import { useStudio } from './StudioUI'
import './Pricing.css'

export function Pricing() {
  const { startProject } = useStudio()
  const [budget, setBudget] = useState('')

  function askForQuote(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    startProject(undefined, { budget: budget.trim() })
  }

  return (
    <section id="pricing" className="pricing-section" data-navigation aria-labelledby="pricing-title">
      <div className="shell pricing-inner" data-reveal>
        <div className="pricing-copy">
          <h2 id="pricing-title" className="section-label">
            Pricing
          </h2>
          <p className="pricing-headline">
            Your piggy bank <span>can relax.</span>
          </p>
          <p className="pricing-detail">
            We all start somewhere. Maybe a booking page or a logo for your first stall is plenty.
            We’ll pick what fits your budget, and I’ll give you a price before we start.
          </p>
        </div>
        <form className="quote-slip" action="." onSubmit={askForQuote}>
          <div className="quote-entry">
            <div className="quote-label">
              <label htmlFor="pricing-budget">
                Budget in mind? <span>(optional)</span>
              </label>
              <span className="quote-stamp" aria-hidden="true" />
            </div>
            <input
              id="pricing-budget"
              name="budget"
              type="text"
              value={budget}
              maxLength={100}
              placeholder="An amount or a rough range"
              onChange={(event) => setBudget(event.target.value)}
            />
          </div>
          <button className="quote-action" type="submit">
            Ask for a quote <ArrowUpRightIcon weight="bold" aria-hidden="true" />
          </button>
        </form>
      </div>
    </section>
  )
}
