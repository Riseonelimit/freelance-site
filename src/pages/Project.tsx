import { useEffect } from 'react'
import { Link, useParams } from 'react-router-dom'
import { ArrowLeftIcon } from '@phosphor-icons/react/dist/csr/ArrowLeft'
import { ArrowRightIcon } from '@phosphor-icons/react/dist/csr/ArrowRight'
import { ArrowUpRightIcon } from '@phosphor-icons/react/dist/csr/ArrowUpRight'
import { ResponsiveImage, SectionLink } from '../components/StudioUI'
import { imagePath, projects } from '../content'

export function NotFound() {
  useEffect(() => {
    document.title = 'Page not found | Anand.'
  }, [])
  return (
    <div className="shell not-found">
      <p className="kicker">
        <span />
        404
      </p>
      <h1 className="display-heading">
        Page <em>not found.</em>
      </h1>
      <SectionLink className="button button-ember" id="work">
        <ArrowLeftIcon /> Back to work
      </SectionLink>
    </div>
  )
}

export default function ProjectPage() {
  const { slug } = useParams()
  const index = projects.findIndex((item) => item.slug === slug)
  const project = projects[index]
  useEffect(() => {
    if (project) document.title = `${project.name} | Selected work by Anand Sarolkar`
  }, [project])
  if (!project) return <NotFound />
  const next = projects[(index + 1) % projects.length]

  return (
    <article className="case-page" key={project.slug}>
      <header className="shell case-header">
        <SectionLink id="work" className="case-back">
          <ArrowLeftIcon /> Selected work
        </SectionLink>
        <p className="kicker">
          <span />
          {project.category} <i>/</i> {project.type}
        </p>
        <h1>
          {project.name}
          <em>.</em>
        </h1>
        <p className="case-headline">{project.headline}</p>
      </header>
      <div className={`shell case-art case-art-${project.slug}`}>
        <ResponsiveImage
          name={project.slug}
          alt={project.imageAlt}
          sizes="(max-width: 1550px) 94vw, 1460px"
          eager
        />
      </div>
      <div className="shell case-main">
        <aside className="case-specs" aria-label="Project details">
          <h2>Built with</h2>
          <ul>
            {project.stack.map((tool) => (
              <li key={tool}>{tool}</li>
            ))}
          </ul>
          <a className="text-link" href={project.source} target="_blank" rel="noreferrer">
            Project source <ArrowUpRightIcon />
          </a>
        </aside>
        <div className="case-story" data-reveal>
          <h2>
            The <em>project.</em>
          </h2>
          <p className="story-lead">{project.context}</p>
          <p>{project.approach}</p>
          <h3>{project.detailLabel}</h3>
          <p>{project.detail}</p>
        </div>
      </div>
      <figure className={'shell interface-figure interface-' + project.slug} data-reveal>
        <div className="interface-mount">
          <img
            src={imagePath(project.slug + '-screen')}
            alt={project.screenAlt}
            width="1440"
            height="900"
            loading="lazy"
            decoding="async"
          />
        </div>
        <figcaption>
          <span>{project.name}</span>
          <span>Original interface</span>
        </figcaption>
      </figure>
      <div className="shell next-project">
        <span className="kicker">
          <span />
          Next project
        </span>
        <Link to={`/work/${next.slug}`} viewTransition>
          {next.name}
          <ArrowRightIcon />
        </Link>
      </div>
    </article>
  )
}
