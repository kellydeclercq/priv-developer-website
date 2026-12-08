import { useLoaderData } from 'react-router'
import ProjectStoryCard from '../components/ProjectStoryCard.tsx'
import type { projectsLoader } from '../loaders.ts'

export default function Projects() {
  const { projects, skills } = useLoaderData<typeof projectsLoader>()
  return (
    <section className="py-10 sm:py-16">
      <h1 className="text-shadow-glow text-4xl font-bold sm:text-5xl">Projects</h1>
      <p className="mt-4 mb-10 max-w-2xl text-lg text-slate-400">
        Things I've built, and what each one taught me.
      </p>
      <div className="flex flex-col gap-8">
        {projects.map((project) => (
          <ProjectStoryCard key={project.id} project={project} skills={skills} />
        ))}
      </div>
    </section>
  )
}
