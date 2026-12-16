import { useState } from 'react'
import { Link, useLoaderData } from 'react-router'
import ButtonLink from '../components/ButtonLink.tsx'
import ExternalLink from '../components/ExternalLink.tsx'
import ImageLightbox from '../components/ImageLightbox.tsx'
import ProjectCover from '../components/ProjectCover.tsx'
import SkillChip from '../components/SkillChip.tsx'
import StatusBadge from '../components/StatusBadge.tsx'
import { formatPeriod, skillsFor, statusLabel } from '../data/format.ts'
import type { projectDetailLoader } from '../loaders.ts'

const sidebarHeading = 'mb-3.5 text-xs font-semibold tracking-[0.12em] text-fuchsia-400 uppercase'
const sidebarCard = 'rounded-2xl border border-line bg-space-900/80 p-6'

export default function ProjectDetail() {
  const { project, skills, previous, next } = useLoaderData<typeof projectDetailLoader>()
  const [problem, built] = project.description.split('\n\n')
  const repo = project.repoUrls[0]
  // Which screenshot is open full-screen, if any.
  const [viewing, setViewing] = useState<number | null>(null)

  return (
    <article className="pt-8 pb-16 sm:pt-12 sm:pb-20">
      <Link
        to="/projects"
        className="text-sm text-cyan-300 hover:text-cyan-200 pointer-coarse:-my-2 pointer-coarse:inline-block pointer-coarse:py-2"
      >
        <span aria-hidden="true">←</span> All projects
      </Link>

      <header className="mt-6 flex flex-wrap items-end justify-between gap-6">
        <div className="flex flex-[1_1_520px] flex-col gap-3">
          <div className="flex flex-wrap items-center gap-3 text-sm">
            <StatusBadge>{statusLabel[project.status]}</StatusBadge>
            <span className="text-slate-400">{formatPeriod(project)}</span>
          </div>
          <h1 className="text-shadow-glow text-3xl leading-tight font-bold sm:text-5xl">
            {project.title}
          </h1>
          <p className="text-lg leading-relaxed text-slate-400">{project.summary}</p>
        </div>
        <div className="flex flex-wrap gap-3">
          {project.liveUrl && <ButtonLink href={project.liveUrl}>Live demo ↗</ButtonLink>}
          {repo && (
            <ButtonLink href={repo.url} variant="outline">
              GitHub repo ↗
            </ButtonLink>
          )}
        </div>
      </header>

      <div className="border-line mt-8 h-52 overflow-hidden rounded-2xl border shadow-[0_0_80px_#22d3ee18] sm:mt-9 sm:h-[420px]">
        {project.images.length > 0 ? (
          <button
            type="button"
            onClick={() => setViewing(0)}
            className="block size-full cursor-zoom-in"
            aria-label={`View screenshot full screen: ${project.images[0].alt}`}
          >
            <ProjectCover image={project.images[0]} title={project.title} hero />
          </button>
        ) : (
          <ProjectCover title={project.title} hero />
        )}
      </div>

      <div className="mt-10 flex flex-wrap items-start gap-8 sm:mt-12 sm:gap-10">
        <div className="flex min-w-0 flex-[999_1_560px] flex-col gap-9">
          <section>
            <h2 className="mb-3 text-2xl font-bold">The problem</h2>
            <p className="leading-relaxed text-slate-400">{problem}</p>
          </section>
          {built && (
            <section>
              <h2 className="mb-3 text-2xl font-bold">What I built</h2>
              <p className="leading-relaxed text-slate-400">{built}</p>
            </section>
          )}
          <section className="rounded-2xl border border-fuchsia-400/35 bg-fuchsia-950/30 p-6 shadow-[inset_0_0_40px_#e879f91a]">
            <h2 className="mb-3.5 text-2xl font-bold text-fuchsia-200!">What I learned</h2>
            <ul className="list-disc space-y-1.5 pl-5 text-slate-200">
              {project.whatILearned.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </section>
          {project.images.length > 1 && (
            <section>
              <h2 className="mb-4 text-2xl font-bold">Screenshots</h2>
              <ul className="grid grid-cols-2 gap-3 sm:grid-cols-[repeat(auto-fill,minmax(200px,1fr))] sm:gap-4">
                {project.images.map((image, i) => (
                  <li key={image.src}>
                    <button
                      type="button"
                      onClick={() => setViewing(i)}
                      className="border-line block aspect-[16/10] w-full cursor-zoom-in overflow-hidden rounded-xl border transition-colors hover:border-cyan-400"
                      aria-label={`View screenshot ${i + 1} full screen: ${image.alt}`}
                    >
                      <ProjectCover image={image} title={project.title} />
                    </button>
                  </li>
                ))}
              </ul>
            </section>
          )}
          <ImageLightbox images={project.images} index={viewing} onIndexChange={setViewing} />
        </div>

        <aside className="flex flex-[1_1_280px] flex-col gap-5">
          <div className={sidebarCard}>
            <h2 className={sidebarHeading}>Tech stack</h2>
            <div className="flex flex-wrap gap-2">
              {skillsFor(project.skillIds, skills).map((skill) => (
                <SkillChip key={skill.id} skill={skill} className="text-[13px]" />
              ))}
            </div>
          </div>
          {project.repoUrls.length > 0 && (
            <div className={sidebarCard}>
              <h2 className={sidebarHeading}>Repositories</h2>
              <ul className="flex flex-col gap-2.5">
                {project.repoUrls.map((r) => (
                  <li key={r.url + r.label}>
                    <ExternalLink href={r.url}>{r.label}</ExternalLink>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </aside>
      </div>

      <nav
        aria-label="More projects"
        className="border-line mt-12 flex flex-wrap justify-between gap-4 border-t pt-7 sm:mt-16"
      >
        {previous ? (
          <Link
            to={`/projects/${previous.slug}`}
            className="text-cyan-300 hover:text-cyan-200 pointer-coarse:-my-2 pointer-coarse:inline-block pointer-coarse:py-2"
          >
            <span aria-hidden="true">←</span> {previous.title}
          </Link>
        ) : (
          <span />
        )}
        {next && (
          <Link
            to={`/projects/${next.slug}`}
            className="text-cyan-300 hover:text-cyan-200 pointer-coarse:-my-2 pointer-coarse:inline-block pointer-coarse:py-2"
          >
            {next.title} <span aria-hidden="true">→</span>
          </Link>
        )}
      </nav>
    </article>
  )
}
