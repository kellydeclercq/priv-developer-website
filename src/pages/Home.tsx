import { useLoaderData } from 'react-router'
import ButtonLink from '../components/ButtonLink.tsx'
import ContactCta from '../components/ContactCta.tsx'
import ExternalLink from '../components/ExternalLink.tsx'
import ProjectStoryCard from '../components/ProjectStoryCard.tsx'
import SkillChip from '../components/SkillChip.tsx'
import SkillOrbit from '../components/SkillOrbit.tsx'
import StatusBadge from '../components/StatusBadge.tsx'
import { usePageTitle, useProfile } from '../hooks.ts'
import { useT } from '../i18n/hooks.ts'
import { Link } from '../i18n/links.tsx'
import type { homeLoader } from '../loaders.ts'

export default function Home() {
  const profile = useProfile()
  const t = useT()
  usePageTitle()
  const { featured, skills, orbitOuter, orbitInner } = useLoaderData<typeof homeLoader>()

  return (
    <>
      <section className="flex flex-wrap items-center gap-10 pt-10 pb-12 sm:gap-12 sm:pt-20 sm:pb-16">
        <div className="flex flex-[1_1_460px] flex-col gap-5">
          {profile.openToWork && (
            <StatusBadge pulse>
              {t.common.openToWork} · {profile.location}
            </StatusBadge>
          )}
          <div>
            <p className="font-display text-lg text-fuchsia-400">{t.home.greeting}</p>
            <h1 className="text-shadow-glow mt-2 text-5xl leading-[1.05] font-bold sm:text-6xl">
              {profile.name}
            </h1>
          </div>
          <p className="font-display text-xl text-cyan-200">{profile.title}</p>
          <p className="max-w-xl text-lg leading-relaxed text-slate-400">{profile.tagline}</p>
          <div className="mt-2 flex flex-wrap gap-3.5">
            <ButtonLink to="/projects">{t.home.viewProjects}</ButtonLink>
            {profile.cvPdfUrl && (
              <ButtonLink href={profile.cvPdfUrl} variant="secondary">
                {t.common.downloadCv}
              </ButtonLink>
            )}
          </div>
          <div className="flex flex-wrap gap-6 text-sm">
            <ExternalLink href={profile.githubUrl}>GitHub</ExternalLink>
            {profile.linkedinUrl && (
              <ExternalLink href={profile.linkedinUrl}>LinkedIn</ExternalLink>
            )}
            <a href={`mailto:${profile.email}`} className="text-cyan-300 hover:text-cyan-200">
              {t.common.email}
            </a>
          </div>
        </div>

        <div className="flex-[1_1_380px]">
          <div className="hidden sm:block">
            <SkillOrbit outer={orbitOuter} inner={orbitInner} />
          </div>
          <div className="sm:hidden">
            <SkillOrbit outer={orbitOuter} inner={orbitInner} decorative />
            <h2 className="mt-2 mb-3 text-xs font-semibold tracking-[0.12em] text-fuchsia-400 uppercase">
              {t.home.coreStack}
            </h2>
            <ul className="flex flex-wrap gap-2">
              {[...orbitOuter, ...orbitInner].map((skill) => (
                <li key={skill.id}>
                  <SkillChip skill={skill} tone={skill.category === 'tool' ? 'fuchsia' : 'cyan'} />
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="py-10" aria-labelledby="selected-work">
        <div className="mb-8 flex flex-wrap items-baseline justify-between gap-3">
          <h2 id="selected-work" className="text-3xl font-bold sm:text-4xl">
            {t.home.selectedWork}
          </h2>
          <Link to="/projects" className="text-cyan-300 hover:text-cyan-200">
            {t.common.allProjects} <span aria-hidden="true">→</span>
          </Link>
        </div>
        <div className="flex flex-col gap-8">
          {featured.map((project) => (
            <ProjectStoryCard key={project.id} project={project} skills={skills} />
          ))}
        </div>
      </section>

      <ContactCta />
    </>
  )
}
