import { useEffect, useLayoutEffect, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { ArrowDownRightIcon } from '@phosphor-icons/react/dist/csr/ArrowDownRight'
import { ArrowUpRightIcon } from '@phosphor-icons/react/dist/csr/ArrowUpRight'
import { PlusIcon } from '@phosphor-icons/react/dist/csr/Plus'
import { PlayCircleIcon } from '@phosphor-icons/react/dist/csr/PlayCircle'
import { Artwork } from '../components/Artwork'
import { StudioReel } from '../components/StudioReel'
import { ResponsiveImage, SectionLink, StudioMark, useStartProject } from '../components/StudioUI'
import { projects, services, studio, type Project, type ServiceId } from '../content'

function ProjectCard({ project, wide }: { project: Project; wide: boolean }) {
  return (
    <article className={'project-card' + (wide ? ' project-wide' : '')} data-reveal>
      <div className="project-item">
        <div className={`project-cover cover-${project.slug}`}>
          <ResponsiveImage
            name={project.slug}
            alt={project.imageAlt}
            sizes={wide ? '(max-width: 680px) 100vw, 64vw' : '(max-width: 680px) 100vw, 52vw'}
          />
          <span className="cover-tag">{project.category}</span>
        </div>
        <div className="project-caption">
          <div>
            <p className="project-type">{project.type}</p>
            <h3>
              <Link className="project-link" to={`/work/${project.slug}`} viewTransition>
                {project.name}
                <span className="visually-hidden"> case study</span>
              </Link>
            </h3>
            <p className="project-summary">{project.summary}</p>
          </div>
          <span className="project-arrow" aria-hidden="true">
            <ArrowUpRightIcon />
          </span>
        </div>
      </div>
    </article>
  )
}

function SelectedWork() {
  return (
    <section id="work" data-navigation className="work-section shell" aria-labelledby="work-title">
      <div className="section-heading" data-reveal>
        <h2 className="display-heading" id="work-title">
          Selected <em>work.</em>
          <sup>({String(projects.length).padStart(2, '0')})</sup>
        </h2>
        <a
          className="text-link archive-link"
          href={studio.github + '?tab=repositories'}
          target="_blank"
          rel="noreferrer"
        >
          <span>
            GitHub<span className="archive-word"> archive</span>
          </span>
          <ArrowUpRightIcon />
        </a>
      </div>
      <div className="project-grid">
        {projects.map((project, index) => (
          <ProjectCard key={project.slug} project={project} wide={index === 2} />
        ))}
      </div>
    </section>
  )
}

function Services({
  expanded,
  setExpanded,
  onPlayReel,
}: {
  expanded: ServiceId | null
  setExpanded: (value: ServiceId | null) => void
  onPlayReel: () => void
}) {
  const startProject = useStartProject()
  return (
    <section id="services" data-navigation className="services" aria-labelledby="services-title">
      <div className="shell services-grid">
        <div className="service-intro" data-reveal>
          <p className="kicker dark-kicker">
            <span />
            Services
          </p>
          <h2 className="display-heading" id="services-title">
            What I <em>do.</em>
          </h2>
          <p>
            Bring me the thing you’re trying to make, fix or grow. We’ll find the right place to
            start.
          </p>
        </div>
        <div className="service-list">
          {services.map((service) => {
            const open = expanded === service.id
            return (
              <article
                id={`service-${service.id}`}
                className={'service-row' + (open ? ' is-expanded' : '')}
                key={service.id}
              >
                <h3>
                  <button
                    type="button"
                    id={`toggle-${service.id}`}
                    aria-controls={`detail-${service.id}`}
                    aria-expanded={open}
                    onClick={() => setExpanded(open ? null : service.id)}
                  >
                    {service.title}
                    <span className="expand-icon">
                      <PlusIcon />
                    </span>
                  </button>
                </h3>
                <div
                  id={`detail-${service.id}`}
                  role="region"
                  aria-labelledby={`toggle-${service.id}`}
                  hidden={!open}
                  className="service-detail"
                >
                  <p>{service.description}</p>
                  <ul className="deliverables">
                    {service.deliverables.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                  <div className="service-actions">
                    <button
                      type="button"
                      className="text-link dark-link"
                      aria-label={`Let’s talk about ${service.title}`}
                      onClick={() => startProject(service.id)}
                    >
                      Let’s talk <ArrowUpRightIcon />
                    </button>
                    {service.id === 'content' && (
                      <button type="button" className="text-link dark-link" onClick={onPlayReel}>
                        <PlayCircleIcon /> Play studio reel
                      </button>
                    )}
                  </div>
                </div>
              </article>
            )
          })}
        </div>
      </div>
    </section>
  )
}

export default function Home() {
  const location = useLocation()
  const [expanded, setExpanded] = useState<ServiceId | null>('web')
  const [reelOpen, setReelOpen] = useState(false)
  useLayoutEffect(() => {
    const linked = services.find((item) => '#service-' + item.id === location.hash)
    if (linked) setExpanded(linked.id)
  }, [location.hash])
  useEffect(() => {
    document.title = 'Anand. Independent creative studio'
  }, [])

  return (
    <div className="home-page">
      <section id="home" data-navigation className="hero" aria-labelledby="hero-title">
        <div className="shell hero-inner">
          <div className="hero-copy">
            <p className="kicker hero-kicker">
              <span />
              Independent creative studio
            </p>
            <h1 id="hero-title" className="hero-title">
              <span>Ideas take</span>
              <em>
                shape<span>.</span>
              </em>
            </h1>
            <p className="hero-intro">
              I’m <strong>Anand Sarolkar</strong>. I design websites, shape brands and build digital
              tools around the way you work.
            </p>
            <div className="hero-actions">
              <SectionLink id="work" className="button button-ember">
                Explore my work <ArrowDownRightIcon weight="bold" />
              </SectionLink>
              <button
                type="button"
                className="text-link reel-trigger"
                onClick={() => setReelOpen(true)}
              >
                <PlayCircleIcon /> Play studio reel
              </button>
            </div>
          </div>
          <Artwork />
        </div>
      </section>
      <nav className="service-band" aria-label="Explore a service">
        <div className="shell band-inner">
          {services.map((service) => (
            <SectionLink
              key={service.id}
              id={`service-${service.id}`}
              onClick={() => setExpanded(service.id)}
            >
              <StudioMark small />
              {service.short}
            </SectionLink>
          ))}
        </div>
      </nav>
      <SelectedWork />
      <Services
        expanded={expanded}
        setExpanded={setExpanded}
        onPlayReel={() => setReelOpen(true)}
      />
      <section
        id="about"
        data-navigation
        className="about-section shell"
        aria-labelledby="about-title"
      >
        <div className="about-title" data-reveal>
          <p className="kicker">
            <span />
            About Anand
          </p>
          <h2 id="about-title" className="display-heading">
            A designer’s eye.
            <br />
            <em>An engineer’s hands.</em>
          </h2>
        </div>
        <div className="about-body" data-reveal>
          <p>
            I’m Anand Sarolkar, a full-stack product engineer based in India. I work directly with
            people who need a creative partner who can also build the thing.
          </p>
          <p>
            At Suvidha Foundation, I rebuilt the website and automated the journey from an
            offer-letter template to a PDF in someone’s inbox. I love finding that missing
            connection between a good interface and the work behind it.
          </p>
          <a className="text-link" href={studio.portfolio} target="_blank" rel="noreferrer">
            My personal portfolio <ArrowUpRightIcon />
          </a>
        </div>
      </section>
      {reelOpen && <StudioReel onDismiss={() => setReelOpen(false)} />}
    </div>
  )
}
