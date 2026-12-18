import { useEffect } from 'react'
import { Link, useParams } from 'react-router-dom'
import { ArrowDownIcon } from '@phosphor-icons/react/dist/csr/ArrowDown'
import { ArrowLeftIcon } from '@phosphor-icons/react/dist/csr/ArrowLeft'
import { ArrowUpRightIcon } from '@phosphor-icons/react/dist/csr/ArrowUpRight'
import { PaperSpecimen } from '../components/PaperSpecimen'
import { SectionLink, useStudio } from '../components/StudioUI'
import { BrandGallery } from '../branding/BrandGallery'
import { logoGalleryPath } from '../branding/studies'
import { services } from '../content'
import { NotFound } from './Project'

export default function ServicePage() {
  const { id } = useParams()
  const service = services.find((item) => item.id === id)
  const { startProject, selectService } = useStudio()
  useEffect(() => {
    if (service) {
      selectService(service)
      document.title = service.title + ' | Anand Sarolkar'
    }
  }, [service, selectService])
  if (!service) return <NotFound />
  const hasLogos = service.id === 'brand'
  return (
    <article key={service.id} className="service-page">
      <header className="shell service-hero">
        <div className="service-heading">
          <SectionLink id="services" className="back-link">
            <ArrowLeftIcon />
            All services
          </SectionLink>
          <h1 style={{ viewTransitionName: 'title-' + service.id }}>{service.short}</h1>
          <p>{service.intro}</p>
          <div className="service-actions">
            <button type="button" className="ink-button" onClick={() => startProject(service.id)}>
              {service.enquiry}
              <ArrowUpRightIcon />
            </button>
            {hasLogos && (
              <Link className="line-link" to={logoGalleryPath}>
                See logo concepts <ArrowDownIcon aria-hidden="true" />
              </Link>
            )}
          </div>
        </div>
        <PaperSpecimen service={service} />
      </header>
      {hasLogos && <BrandGallery />}
      <section className="scope-section">
        <div className="shell scope-grid">
          <h2 className="section-label" data-reveal>
            What I can take on
          </h2>
          <div className="scope-list">
            {service.scope.map(([title, body]) => (
              <section key={title} className="scope-row" data-reveal>
                <h3>{title}</h3>
                <p>{body}</p>
              </section>
            ))}
          </div>
        </div>
      </section>
      <nav className="shell other-services" aria-label="Other services">
        <span className="section-label">Other services</span>
        <div>
          {services
            .filter((item) => item.id !== service.id)
            .map((item) => (
              <Link key={item.id} to={'/services/' + item.id} viewTransition>
                {item.short}
                <ArrowUpRightIcon />
              </Link>
            ))}
        </div>
      </nav>
    </article>
  )
}
