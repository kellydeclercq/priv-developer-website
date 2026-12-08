import { Link, useLoaderData, useLocation } from 'react-router'
import type { skillsLoader } from '../loaders.ts'
import type { SkillCategory } from '../types'

const categories: { id: SkillCategory; title: string }[] = [
  { id: 'language', title: 'Languages' },
  { id: 'framework', title: 'Frameworks & libraries' },
  { id: 'tool', title: 'Tools & platforms' },
  { id: 'soft', title: 'Soft skills' },
]

export default function Skills() {
  const { used, unused } = useLoaderData<typeof skillsLoader>()
  // The skill a link pointed to (/skills#react). CSS :target doesn't update on in-app
  // navigation, so the highlight is driven by the router's location instead.
  const activeId = decodeURIComponent(useLocation().hash.slice(1))

  return (
    <section className="py-10 sm:py-16">
      <h1 className="text-shadow-glow text-4xl font-bold sm:text-5xl">Skills</h1>
      <p className="mt-4 max-w-2xl text-lg text-slate-400">
        Every skill links to the projects where I used it.
      </p>

      {categories.map(({ id, title }) => {
        const items = used.filter((entry) => entry.skill.category === id)
        if (items.length === 0) return null
        return (
          <section key={id} aria-labelledby={`category-${id}`} className="mt-10 sm:mt-14">
            <h2 id={`category-${id}`} className="mb-6 text-2xl font-bold">
              {title}
            </h2>
            <ul className="grid grid-cols-[repeat(auto-fill,minmax(260px,1fr))] gap-5">
              {items.map(({ skill, projects }) => (
                // The id is the target of /skills#<id> links (chips and the homepage orbit);
                // the router scrolls to it.
                <li
                  key={skill.id}
                  id={skill.id}
                  className={`bg-space-900/80 scroll-mt-8 rounded-2xl border p-5 transition-shadow ${
                    skill.id === activeId ? 'shadow-glow-cyan border-cyan-400' : 'border-line'
                  }`}
                >
                  <h3 className="text-lg font-semibold">{skill.name}</h3>
                  <p className="mt-1 text-sm text-slate-400">
                    Used in {projects.length} {projects.length === 1 ? 'project' : 'projects'}
                  </p>
                  <ul className="mt-3 flex flex-col gap-1.5 text-[15px]">
                    {projects.map((project) => (
                      <li key={project.id}>
                        <Link
                          to={`/projects/${project.slug}`}
                          className="text-cyan-300 hover:text-cyan-200 pointer-coarse:-my-2 pointer-coarse:inline-block pointer-coarse:py-2"
                        >
                          {project.title}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </li>
              ))}
            </ul>
          </section>
        )
      })}

      {unused.length > 0 && (
        <section aria-labelledby="also-familiar" className="mt-10 sm:mt-14">
          <h2 id="also-familiar" className="mb-4 text-2xl font-bold">
            Also familiar with
          </h2>
          <ul className="flex flex-wrap gap-2">
            {unused.map((skill) => (
              <li
                key={skill.id}
                id={skill.id}
                className={`scroll-mt-8 rounded-full border px-3 py-1 text-sm text-slate-300 ${
                  skill.id === activeId ? 'border-cyan-400' : 'border-line'
                }`}
              >
                {skill.name}
              </li>
            ))}
          </ul>
        </section>
      )}
    </section>
  )
}
