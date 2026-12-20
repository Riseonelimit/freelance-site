import { useEffect, type CSSProperties } from 'react'
import { Link, Navigate, useLocation } from 'react-router-dom'
import { ArrowUpRightIcon } from '@phosphor-icons/react/dist/csr/ArrowUpRight'
import { ArrowRightIcon } from '@phosphor-icons/react/dist/csr/ArrowRight'
import { PaperSpecimen } from '../components/PaperSpecimen'
import { ProcessSheet } from '../components/ProcessSheet'
import { Ideas } from '../components/Ideas'
import { Pricing } from '../components/Pricing'
import { useStudio } from '../components/StudioUI'
import { logoGalleryPath } from '../branding/studies'
import { projects, services, studio } from '../content'

function ServiceDesk() {
  const { activeService: active, selectService, startProject } = useStudio()
  return (
    <section className="desk" id="services" data-navigation aria-labelledby="desk-title">
      <div className="shell desk-grid">
        <div className="desk-index">
          <h1 id="desk-title">What can I make for you?</h1>
          <nav className="service-index" aria-label="Explore a service">
            {services.map((service, i) => (
              <Link
                key={service.id}
                to={'/services/' + service.id}
                viewTransition
                aria-label={service.short}
                className={'service-link' + (service.id === active.id ? ' is-current' : '')}
                style={{ '--order': i } as CSSProperties}
                onPointerEnter={(event) => {
                  if (event.pointerType !== 'touch') selectService(service)
                }}
                onFocus={() => selectService(service)}
              >
                <span
                  className="service-word"
                  style={{ viewTransitionName: 'title-' + service.id }}
                  aria-hidden="true"
                >
                  {Array.from(service.short, (letter, index) => (
                    <span
                      key={index}
                      className={'service-letter' + (letter === ' ' ? ' word-space' : '')}
                      style={{ '--letter': index } as CSSProperties}
                    >
                      {letter}
                    </span>
                  ))}
                </span>
                <ArrowUpRightIcon className="service-arrow" weight="regular" aria-hidden="true" />
              </Link>
            ))}
          </nav>
        </div>
        <div className="desk-print">
          <PaperSpecimen service={active} />
        </div>
        <div className="desk-caption" key={active.id}>
          <div className="caption-title">
            <span className="ink-square" aria-hidden="true" />
            {active.title}
          </div>
          <p>
            {active.intro}
            {active.id === 'brand' && (
              <>
                {' '}
                <Link className="caption-examples" to={logoGalleryPath} viewTransition>
                  See logo concepts
                </Link>
              </>
            )}
          </p>
          <button type="button" className="line-link" onClick={() => startProject(active.id)}>
            {active.enquiry}
            <ArrowUpRightIcon />
          </button>
        </div>
      </div>
    </section>
  )
}

function Practice() {
  return (
    <div className="practice">
      <div className="shell practice-grid">
        <section
          id="about"
          data-navigation
          aria-labelledby="about-title"
          className="about-note"
          data-reveal
        >
          <h2 id="about-title" className="section-label">
            Working with me
          </h2>
          <p className="personal-line">
            I’m Anand Sarolkar, a designer and full-stack engineer in India.
          </p>
          <p className="note-detail">
            You work directly with me. Bring a sketch, a half-built site or the tools your team
            already uses.
          </p>
          <a className="line-link" href={studio.portfolio} target="_blank" rel="noreferrer">
            About Anand <ArrowUpRightIcon />
          </a>
        </section>
        <section
          id="work"
          data-navigation
          className="work-note"
          aria-labelledby="work-title"
          data-reveal
        >
          <h2 className="section-label" id="work-title">
            Previous work
          </h2>
          <ul className="work-index">
            {projects.map((project) => (
              <li key={project.slug} id={'work-' + project.slug}>
                <Link
                  to={project.website ?? '/work/' + project.slug}
                  aria-label={project.website ? 'Visit the ' + project.name + ' website' : undefined}
                  viewTransition
                >
                  <img
                    className="work-thumb"
                    src={project.preview.thumb}
                    width={680}
                    height={420}
                    loading="lazy"
                    alt=""
                  />
                  <span className="work-info">
                    <span className="work-name">{project.name}</span>
                    <span className="work-kind">{project.type}</span>
                  </span>
                  {project.website ? (
                    <ArrowUpRightIcon aria-hidden="true" />
                  ) : (
                    <ArrowRightIcon aria-hidden="true" />
                  )}
                </Link>
              </li>
            ))}
          </ul>
        </section>
      </div>
    </div>
  )
}

export default function Home() {
  const location = useLocation()
  useEffect(() => {
    document.title = 'Anand Sarolkar | Independent design & development'
  }, [])
  if (location.hash.startsWith('#service-')) {
    const oldService = services.find((service) => service.id === location.hash.slice(9))
    return <Navigate replace to={oldService ? '/services/' + oldService.id : '/#services'} />
  }
  if (location.hash === '#closing-desk' || location.hash === '#workshop-preview') {
    return <Navigate replace to="/#ideas" />
  }
  return (
    <div id="home" className="home-page">
      <ServiceDesk />
      <ProcessSheet />
      <Ideas />
      <Pricing />
      <Practice />
    </div>
  )
}
