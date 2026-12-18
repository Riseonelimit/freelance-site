import { Link } from 'react-router-dom'
import { ArrowRightIcon } from '@phosphor-icons/react/dist/csr/ArrowRight'
import { brandStudies, studyPath, type BrandStudy } from './studies'
import './branding.css'

export function LogoPlate({
  study,
  thumbnail = false,
  oneInk = false,
}: {
  study: BrandStudy
  thumbnail?: boolean
  oneInk?: boolean
}) {
  return (
    <div
      className={'brand-logo-plate' + (oneInk ? ' one-ink' : '')}
      style={{ backgroundColor: oneInk ? 'var(--paper)' : study.colours[0].hex }}
    >
      <img
        src={study.logo}
        alt={thumbnail ? '' : study.logoAlt}
        width={1440}
        height={684}
        loading={thumbnail ? 'lazy' : 'eager'}
      />
    </div>
  )
}

export function BrandGallery() {
  return (
    <section id="logo-concepts" className="brand-gallery" aria-labelledby="logo-concepts-title">
      <div className="shell">
        <header className="brand-gallery-heading">
          <h2 id="logo-concepts-title">Logo &amp; branding concepts</h2>
          <p>Open a logo to see how it works on a bag, a record sleeve or a shop sign.</p>
        </header>
        <ul className="brand-gallery-grid">
          {brandStudies.map((study) => (
            <li key={study.slug}>
              <Link className="brand-gallery-card" to={studyPath(study.slug)} viewTransition>
                <LogoPlate study={study} thumbnail />
                <div className="brand-card-caption">
                  <div>
                    <h3>{study.name}</h3>
                    <p>{study.business}</p>
                  </div>
                  <ArrowRightIcon aria-hidden="true" />
                </div>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
