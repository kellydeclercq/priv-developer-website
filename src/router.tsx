import { createBrowserRouter } from 'react-router'
import Layout from './components/Layout.tsx'
import {
  aboutLoader,
  homeLoader,
  projectDetailLoader,
  projectsLoader,
  rootLoader,
  skillsLoader,
} from './loaders.ts'
import About from './pages/About.tsx'
import Contact from './pages/Contact.tsx'
import Home from './pages/Home.tsx'
import NotFound from './pages/NotFound.tsx'
import ProjectDetail from './pages/ProjectDetail.tsx'
import Projects from './pages/Projects.tsx'
import RootError from './pages/RootError.tsx'
import RouteError from './pages/RouteError.tsx'
import Skills from './pages/Skills.tsx'

/** The public pages. Mounted twice: at the root (English) and under /nl (Dutch). */
function pages() {
  return [
    { index: true, loader: homeLoader, Component: Home },
    { path: 'projects', loader: projectsLoader, Component: Projects },
    { path: 'projects/:slug', loader: projectDetailLoader, Component: ProjectDetail },
    { path: 'skills', loader: skillsLoader, Component: Skills },
    { path: 'about', loader: aboutLoader, Component: About },
    { path: 'contact', Component: Contact },
    { path: '*', Component: NotFound },
  ]
}

export const router = createBrowserRouter([
  {
    id: 'root',
    path: '/',
    loader: rootLoader,
    Component: Layout,
    HydrateFallback: () => null,
    // When the profile itself can't load (e.g. /api/content is down).
    ErrorBoundary: RootError,
    children: [
      {
        // Pathless route so loader errors render inside the layout (navbar stays visible).
        ErrorBoundary: RouteError,
        children: [...pages(), { path: 'nl', children: pages() }],
      },
    ],
  },
  {
    // Loaded lazily so visitors never download the admin code (or Firebase Auth).
    path: '/admin',
    lazy: async () => ({ Component: (await import('./admin/AdminLayout.tsx')).default }),
    children: [
      {
        index: true,
        lazy: async () => ({ Component: (await import('./admin/ProjectList.tsx')).default }),
      },
      {
        path: 'about',
        lazy: async () => ({ Component: (await import('./admin/AboutEditor.tsx')).default }),
      },
      {
        path: 'projects/new',
        lazy: async () => ({ Component: (await import('./admin/ProjectEditor.tsx')).default }),
      },
      {
        path: 'projects/:id',
        lazy: async () => ({ Component: (await import('./admin/ProjectEditor.tsx')).default }),
      },
    ],
  },
])
