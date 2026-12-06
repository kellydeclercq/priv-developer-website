import { createBrowserRouter } from 'react-router'
import Layout from './components/Layout.tsx'
import About from './pages/About.tsx'
import Contact from './pages/Contact.tsx'
import Home from './pages/Home.tsx'
import NotFound from './pages/NotFound.tsx'
import ProjectDetail from './pages/ProjectDetail.tsx'
import Projects from './pages/Projects.tsx'
import Skills from './pages/Skills.tsx'

export const router = createBrowserRouter([
  {
    path: '/',
    Component: Layout,
    children: [
      { index: true, Component: Home },
      { path: 'projects', Component: Projects },
      { path: 'projects/:slug', Component: ProjectDetail },
      { path: 'skills', Component: Skills },
      { path: 'about', Component: About },
      { path: 'contact', Component: Contact },
      { path: '*', Component: NotFound },
    ],
  },
  {
    // Loaded lazily so visitors never download the admin code.
    path: '/admin',
    lazy: async () => ({ Component: (await import('./admin/AdminPage.tsx')).default }),
  },
])
