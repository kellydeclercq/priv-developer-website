import { useEffect, useState } from 'react'
import { Link } from 'react-router'
import { clearDataCache } from '../data/api.ts'
import { formatPeriod, statusLabel } from '../data/format.ts'
import { deleteProject, fetchAllProjects, setProjectPublished } from '../firebase/admin.ts'
import type { Project } from '../types'
import { buttonClass } from './styles.ts'
import { ErrorMessage } from './ui.tsx'

export default function ProjectList() {
  const [projects, setProjects] = useState<Project[]>()
  const [error, setError] = useState<string>()

  // Bumped after every change to reload the list.
  const [version, setVersion] = useState(0)

  useEffect(() => {
    let active = true
    fetchAllProjects()
      .then((list) => active && setProjects(list))
      .catch((err) => active && setError(`Could not load projects: ${String(err)}`))
    return () => {
      active = false
    }
  }, [version])

  async function run(action: () => Promise<void>) {
    setError(undefined)
    try {
      await action()
      clearDataCache()
      setVersion((v) => v + 1)
    } catch (err) {
      setError(String(err))
    }
  }

  function handleDelete(project: Project) {
    if (!window.confirm(`Delete "${project.title}"? This cannot be undone.`)) return
    void run(() => deleteProject(project.id))
  }

  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <h1 className="text-3xl font-bold">Projects</h1>
        <Link to="/admin/projects/new" className={buttonClass('primary')}>
          + New project
        </Link>
      </div>

      {error && <ErrorMessage>{error}</ErrorMessage>}
      {!projects && !error && <p className="text-slate-400">Loading…</p>}
      {projects?.length === 0 && <p className="text-slate-400">No projects yet.</p>}

      <ul className="flex flex-col gap-3">
        {projects?.map((project) => (
          <li
            key={project.id}
            className="border-line bg-space-900/80 flex flex-wrap items-center gap-4 rounded-xl border px-5 py-4"
          >
            <span className="w-8 text-sm text-slate-500" title="Order">
              #{project.order}
            </span>
            <div className="min-w-48 flex-1">
              <Link
                to={`/admin/projects/${project.id}`}
                className="font-semibold text-slate-100 hover:text-cyan-200"
              >
                {project.title}
              </Link>
              <p className="text-sm text-slate-400">
                {formatPeriod(project)} · {statusLabel[project.status]}
                {project.featured && ' · ★ Featured'}
              </p>
            </div>
            <span
              className={`rounded-full px-3 py-1 text-xs ${
                project.published
                  ? 'border border-green-400/40 bg-green-950/40 text-green-300'
                  : 'border-line border text-slate-400'
              }`}
            >
              {project.published ? 'Published' : 'Draft'}
            </span>
            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                className={buttonClass()}
                onClick={() => void run(() => setProjectPublished(project.id, !project.published))}
              >
                {project.published ? 'Unpublish' : 'Publish'}
              </button>
              {project.published && (
                <Link to={`/projects/${project.slug}`} className={buttonClass()}>
                  View
                </Link>
              )}
              <Link to={`/admin/projects/${project.id}`} className={buttonClass()}>
                Edit
              </Link>
              <button
                type="button"
                className={buttonClass('danger')}
                onClick={() => handleDelete(project)}
              >
                Delete
              </button>
            </div>
          </li>
        ))}
      </ul>
    </div>
  )
}
