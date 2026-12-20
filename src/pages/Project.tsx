import { useEffect, useLayoutEffect, useRef, useState, type MouseEvent } from 'react'
import { useLocation, useParams } from 'react-router-dom'
import { ArrowLeftIcon } from '@phosphor-icons/react/dist/csr/ArrowLeft'
import { ArrowUpRightIcon } from '@phosphor-icons/react/dist/csr/ArrowUpRight'
import { ArrowsOutSimpleIcon } from '@phosphor-icons/react/dist/csr/ArrowsOutSimple'
import { XIcon } from '@phosphor-icons/react/dist/csr/X'
import { StudioDialog } from '../components/StudioDialog'
import { SectionLink, useStudio } from '../components/StudioUI'
import { projects } from '../content'
import { trackInteraction } from '../analytics'
import './Project.css'

export function NotFound() {
  useEffect(() => {
    document.title = 'Page not found | Anand Sarolkar'
  }, [])
  return (
    <section className="shell missing-page">
      <h1>Page not found.</h1>
      <SectionLink id="services" className="line-link">
        <ArrowLeftIcon />
        All services
      </SectionLink>
    </section>
  )
}

type Project = (typeof projects)[number]

function ProjectDetail({ project }: { project: Project }) {
  const { name, description, preview } = project
  const location = useLocation()
  const fromIdeas = location.state?.from === 'ideas'
  const { startProject } = useStudio()
  const [zoomAt, setZoomAt] = useState<{ x: number; y: number } | null>(null)
  const screen = useRef<HTMLImageElement>(null)
  const pan = useRef<HTMLDivElement>(null)

  useEffect(() => {
    document.title = name + ' | Anand Sarolkar'
  }, [name])

  function enlarge(event: MouseEvent<HTMLButtonElement>) {
    trackInteraction('project_preview_open', { project_id: project.slug })
    const box = screen.current?.getBoundingClientRect()
    if (box && event.detail > 0 && event.clientY >= box.top && event.clientY < box.bottom) {
      setZoomAt({
        x: (event.clientX - box.left) / box.width,
        y: (event.clientY - box.top) / box.height,
      })
    } else {
      setZoomAt({ x: 0.45, y: 0.42 })
    }
  }

  useLayoutEffect(() => {
    const region = pan.current
    if (!zoomAt || !region) return
    region.scrollLeft = zoomAt.x * region.scrollWidth - region.clientWidth / 2
    region.scrollTop = zoomAt.y * region.scrollHeight - region.clientHeight / 2
  }, [zoomAt])

  return (
    <article className="shell project-page">
      <SectionLink id={fromIdeas ? 'ideas' : 'work'} className="back-link">
        <ArrowLeftIcon aria-hidden="true" /> {fromIdeas ? 'Back to ideas' : 'Back to projects'}
      </SectionLink>
      <div className="project-spread">
        <header className="project-intro">
          <h1>{name}</h1>
          <p>{description}</p>
        </header>
        <figure className="project-figure">
          <img
            ref={screen}
            src={preview.screen}
            alt={preview.alt}
            width={1360}
            height={840}
            fetchPriority="high"
          />
          <figcaption>
            <span>{preview.caption}</span>
            <button
              type="button"
              className="expand-screen"
              aria-haspopup="dialog"
              onClick={enlarge}
            >
              <ArrowsOutSimpleIcon aria-hidden="true" /> Enlarge screen
            </button>
          </figcaption>
        </figure>
        <div className="project-details">
          <h2>What you can do</h2>
          <ul>
            {project.steps.map((step) => (
              <li key={step}>{step}</li>
            ))}
          </ul>
          {project.credit && <p className="project-credit">{project.credit}</p>}
          <button
            type="button"
            className="line-link"
            onClick={() =>
              startProject(project.service, { prompt: 'What would you like to make?' })
            }
          >
            Discuss a similar project <ArrowUpRightIcon aria-hidden="true" />
          </button>
        </div>
      </div>
      {zoomAt && (
        <StudioDialog
          className="screen-dialog"
          titleId="screen-title"
          motion="fade"
          onDismiss={() => setZoomAt(null)}
        >
          {(dismiss) => (
            <>
              <header className="screen-dialog-bar">
                <h2 id="screen-title">{name} preview</h2>
                <button className="screen-close" type="button" onClick={dismiss}>
                  Close <XIcon aria-hidden="true" />
                </button>
              </header>
              <div
                ref={pan}
                className="screen-pan"
                role="region"
                aria-label={'Full-size ' + name + ' screen'}
                tabIndex={0}
              >
                <img src={preview.screen} alt={preview.alt} width={1360} height={840} />
              </div>
            </>
          )}
        </StudioDialog>
      )}
    </article>
  )
}

export default function ProjectPage() {
  const { slug } = useParams()
  const project = projects.find((item) => item.slug === slug)
  const website = project?.website
  useEffect(() => {
    if (website) window.location.replace(website)
  }, [website])
  if (website) {
    return (
      <section className="shell missing-page">
        <a className="line-link" href={website}>
          Visit the {project.name} website <ArrowUpRightIcon aria-hidden="true" />
        </a>
      </section>
    )
  }
  return project ? <ProjectDetail key={project.slug} project={project} /> : <NotFound />
}
