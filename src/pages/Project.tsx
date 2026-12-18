import { useEffect } from 'react'
import { Navigate, useParams } from 'react-router-dom'
import { ArrowLeftIcon } from '@phosphor-icons/react/dist/csr/ArrowLeft'
import { SectionLink } from '../components/StudioUI'
import { projects } from '../content'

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

// Links shared from the earlier portfolio now land on the corresponding work entry.
export default function PreviousProject() {
  const { slug } = useParams()
  const project = projects.find((item) => item.slug === slug)
  return project ? <Navigate replace to={'/#work-' + project.slug} /> : <NotFound />
}
