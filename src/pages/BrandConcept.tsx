import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { ArrowLeftIcon } from '@phosphor-icons/react/dist/csr/ArrowLeft'
import { ArrowRightIcon } from '@phosphor-icons/react/dist/csr/ArrowRight'
import { ArrowUpRightIcon } from '@phosphor-icons/react/dist/csr/ArrowUpRight'
import { LogoPlate } from '../branding/BrandGallery'
import { brandStudies, logoGalleryPath, studyPath, type BrandStudy } from '../branding/studies'
import { useStudio } from '../components/StudioUI'
import { NotFound } from './Project'

function Concept({ study, next }: { study: BrandStudy; next: BrandStudy }) {
  const [oneInk, setOneInk] = useState(false)
  const { startProject } = useStudio()
  useEffect(() => {
    document.title = study.name + ' | Branding concept | Anand Sarolkar'
  }, [study.name])

  return (
    <article className="shell brand-study">
      <Link to={logoGalleryPath} className="back-link" viewTransition>
        <ArrowLeftIcon aria-hidden="true" /> All logo concepts
      </Link>
      <header className="brand-study-heading">
        <div>
          <p className="brand-context">{study.business} · Self-initiated concept</p>
          <h1>{study.name}</h1>
        </div>
        <p className="brand-brief">{study.brief}</p>
      </header>
      <div className="brand-spread">
        <figure className="brand-proof">
          <LogoPlate study={study} oneInk={oneInk} />
          <figcaption className="brand-proof-bar">
            <span>Logo</span>
            <div className="brand-ink-switch" role="group" aria-label="Logo treatment">
              <button type="button" aria-pressed={!oneInk} onClick={() => setOneInk(false)}>
                Colour
              </button>
              <button type="button" aria-pressed={oneInk} onClick={() => setOneInk(true)}>
                One ink
              </button>
            </div>
          </figcaption>
        </figure>
        <figure className="brand-application">
          <img src={study.application} width={1440} height={1080} alt={study.applicationAlt} />
          <figcaption>{study.caption}</figcaption>
        </figure>
      </div>
      <div className="brand-notes">
        <section aria-labelledby="palette-title">
          <h2 id="palette-title">Colours</h2>
          <ul className="brand-palette">
            {study.colours.map((colour) => (
              <li key={colour.name}>
                <span style={{ backgroundColor: colour.hex }} aria-hidden="true" />
                {colour.name}
              </li>
            ))}
          </ul>
        </section>
        <section aria-labelledby="design-note-title">
          <h2 id="design-note-title">Design notes</h2>
          <p>{study.note}</p>
        </section>
      </div>
      <div className="brand-study-actions">
        <button
          type="button"
          className="ink-button"
          onClick={() =>
            startProject('brand', { prompt: 'Where would you like to use your logo?' })
          }
        >
          Discuss a logo <ArrowUpRightIcon aria-hidden="true" />
        </button>
        <Link className="line-link" to={studyPath(next.slug)} viewTransition>
          Next concept · {next.name} <ArrowRightIcon aria-hidden="true" />
        </Link>
      </div>
    </article>
  )
}

export default function BrandConcept() {
  const { slug } = useParams()
  const index = brandStudies.findIndex((study) => study.slug === slug)
  if (index === -1) return <NotFound />
  return (
    <Concept
      key={slug}
      study={brandStudies[index]}
      next={brandStudies[(index + 1) % brandStudies.length]}
    />
  )
}
