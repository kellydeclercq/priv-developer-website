import { formatPeriod, skillsFor } from '../data/format.ts'
import { useLocale, useT } from '../i18n/hooks.ts'
import { Link } from '../i18n/links.tsx'
import type { Project, Skill } from '../types'
import ExternalLink from './ExternalLink.tsx'
import ProjectCover from './ProjectCover.tsx'
import SkillChip from './SkillChip.tsx'

type Props = { project: Project; skills: Skill[] }

/** Large project row: screenshot, summary, what I learned, skills and links. */
export default function ProjectStoryCard({ project, skills }: Props) {
  const repo = project.repoUrls[0]
  const locale = useLocale()
  const t = useT()
  return (
    <article className="border-line bg-space-900/80 flex flex-wrap gap-6 rounded-2xl border p-5 sm:gap-8 sm:p-7">
      {/* Same destination as the title link, so it's skipped by keyboard and screen readers. */}
      <Link
        to={`/projects/${project.slug}`}
        tabIndex={-1}
        aria-hidden="true"
        className="border-line block aspect-[16/10] flex-[1_1_380px] self-start overflow-hidden rounded-xl border transition-colors hover:border-cyan-400/60"
      >
        <ProjectCover image={project.images[0]} title={project.title} />
      </Link>

      <div className="flex min-w-0 flex-[1_1_420px] flex-col gap-3.5">
        <p className="text-sm text-slate-400">
          {formatPeriod(project, locale)} · {t.status[project.status]}
        </p>
        <h3 className="text-2xl font-bold">
          <Link to={`/projects/${project.slug}`} className="hover:text-cyan-200">
            {project.title}
          </Link>
        </h3>
        <p className="leading-relaxed text-slate-400">{project.summary}</p>

        <div>
          <h4 className="mb-2 text-xs font-semibold tracking-[0.12em] text-fuchsia-400 uppercase">
            {t.common.whatILearned}
          </h4>
          <ul className="list-disc space-y-1 pl-5 text-[15px]">
            {project.whatILearned.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>

        <div className="flex flex-wrap gap-2">
          {skillsFor(project.skillIds, skills).map((skill) => (
            <SkillChip key={skill.id} skill={skill} />
          ))}
        </div>

        <div className="mt-1 flex flex-wrap gap-x-5 gap-y-1 text-sm">
          <Link
            to={`/projects/${project.slug}`}
            className="text-cyan-300 hover:text-cyan-200 pointer-coarse:-my-2 pointer-coarse:inline-block pointer-coarse:py-2"
          >
            {t.projects.readMore} <span aria-hidden="true">→</span>
          </Link>
          {repo && <ExternalLink href={repo.url}>{t.projects.code}</ExternalLink>}
          {project.liveUrl && (
            <ExternalLink
              href={project.liveUrl}
              className="text-fuchsia-300 hover:text-fuchsia-200"
            >
              {t.projects.liveDemo}
            </ExternalLink>
          )}
        </div>
      </div>
    </article>
  )
}
