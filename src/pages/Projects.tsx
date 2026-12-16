import { useLoaderData } from 'react-router'
import ProjectStoryCard from '../components/ProjectStoryCard.tsx'
import { usePageTitle } from '../hooks.ts'
import { useT } from '../i18n/hooks.ts'
import type { projectsLoader } from '../loaders.ts'

export default function Projects() {
  const { projects, skills } = useLoaderData<typeof projectsLoader>()
  const t = useT()
  usePageTitle(t.projects.title)
  return (
    <section className="py-10 sm:py-16">
      <h1 className="text-shadow-glow text-4xl font-bold sm:text-5xl">{t.projects.title}</h1>
      <p className="mt-4 mb-10 max-w-2xl text-lg text-slate-400">{t.projects.intro}</p>
      <div className="flex flex-col gap-8">
        {projects.map((project) => (
          <ProjectStoryCard key={project.id} project={project} skills={skills} />
        ))}
      </div>
    </section>
  )
}
