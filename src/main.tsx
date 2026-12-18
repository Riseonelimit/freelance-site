import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { createHashRouter, RouterProvider } from 'react-router-dom'
import Layout from './Layout'
import Home from './pages/Home'
import ServicePage from './pages/Service'
import ProjectPage, { NotFound } from './pages/Project'
import BrandConcept from './pages/BrandConcept'
import './styles.css'

const router = createHashRouter([
  {
    path: '/',
    element: <Layout />,
    children: [
      { index: true, element: <Home /> },
      { path: 'services/:id', element: <ServicePage /> },
      { path: 'services/brand/:slug', element: <BrandConcept /> },
      { path: 'work/:slug', element: <ProjectPage /> },
      { path: '*', element: <NotFound /> },
    ],
  },
])
createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>,
)
