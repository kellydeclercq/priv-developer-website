import { Link } from 'react-router'
import { formatPeriod, skillsFor, statusLabel } from '../data/format.ts'
import type { Project, Skill } from '../types'
import ExternalLink from './ExternalLink.tsx'
import SkillChip from './SkillChip.tsx'

type Props = { project: Project; skills: Skill[] }

/** Large project row: screenshot, summary, what I learned, skills and links. */
export default function ProjectStoryCard({ project, skills }: Props) {
  const repo = project.repoUrls[0]
  return (
    <article className="border-line bg-space-900/80 flex flex-wrap gap-8 rounded-2xl border p-7">
      <Link
        to={`/projects/${project.slug}`}
        className="border-line flex min-h-60 flex-[1_1_380px] items-center justify-center overflow-hidden rounded-xl border bg-linear-135 from-[#0e1a3a] to-[#1a0b2e] text-sm text-slate-500"
      >
        {project.coverImage ? (
          <img src={project.coverImage} alt="" className="size-full object-cover" />
        ) : (
          <span>[Screenshot]</span>
        )}
      </Link>

      <div className="flex flex-[1_1_420px] flex-col gap-3.5">
        <p className="text-sm text-slate-400">
          {formatPeriod(project)} · {statusLabel[project.status]}
        </p>
        <h3 className="text-2xl font-bold">
          <Link to={`/projects/${project.slug}`} className="hover:text-cyan-200">
            {project.title}
          </Link>
        </h3>
        <p className="leading-relaxed text-slate-400">{project.summary}</p>

        <div>
          <h4 className="mb-2 text-xs font-semibold tracking-[0.12em] text-fuchsia-400 uppercase">
            What I learned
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

        <div className="mt-1 flex flex-wrap gap-5 text-sm">
          <Link to={`/projects/${project.slug}`} className="text-cyan-300 hover:text-cyan-200">
            Read more <span aria-hidden="true">→</span>
          </Link>
          {repo && <ExternalLink href={repo.url}>Code</ExternalLink>}
          {project.liveUrl && (
            <ExternalLink
              href={project.liveUrl}
              className="text-fuchsia-300 hover:text-fuchsia-200"
            >
              Live demo
            </ExternalLink>
          )}
        </div>
      </div>
    </article>
  )
}
