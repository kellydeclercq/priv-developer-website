import { Link, useLoaderData } from 'react-router'
import ButtonLink from '../components/ButtonLink.tsx'
import ContactCta from '../components/ContactCta.tsx'
import ExternalLink from '../components/ExternalLink.tsx'
import ProjectStoryCard from '../components/ProjectStoryCard.tsx'
import SkillOrbit from '../components/SkillOrbit.tsx'
import StatusBadge from '../components/StatusBadge.tsx'
import { useProfile } from '../hooks.ts'
import type { homeLoader } from '../loaders.ts'

export default function Home() {
  const profile = useProfile()
  const { featured, skills } = useLoaderData<typeof homeLoader>()

  // Languages and frameworks on the outer ring, tools on the inner ring.
  const outer = skills.filter((s) => s.category !== 'tool').slice(0, 6)
  const inner = skills.filter((s) => s.category === 'tool').slice(0, 3)

  return (
    <>
      <section className="flex flex-wrap items-center gap-12 pt-20 pb-16">
        <div className="flex flex-[1_1_460px] flex-col gap-5">
          {profile.openToWork && <StatusBadge pulse>Open to work · {profile.location}</StatusBadge>}
          <div>
            <p className="font-display text-lg text-fuchsia-400">Hi, I'm</p>
            <h1 className="text-shadow-glow mt-2 text-5xl leading-[1.05] font-bold sm:text-6xl">
              {profile.name}
            </h1>
          </div>
          <p className="font-display text-xl text-cyan-200">{profile.title}</p>
          <p className="max-w-xl text-lg leading-relaxed text-slate-400">{profile.tagline}</p>
          <div className="mt-2 flex flex-wrap gap-3.5">
            <ButtonLink to="/projects">View projects</ButtonLink>
            {profile.cvPdfUrl && (
              <ButtonLink href={profile.cvPdfUrl} variant="secondary">
                Download CV
              </ButtonLink>
            )}
          </div>
          <div className="flex flex-wrap gap-6 text-sm">
            <ExternalLink href={profile.githubUrl}>GitHub</ExternalLink>
            {profile.linkedinUrl && (
              <ExternalLink href={profile.linkedinUrl}>LinkedIn</ExternalLink>
            )}
            <a href={`mailto:${profile.email}`} className="text-cyan-300 hover:text-cyan-200">
              Email
            </a>
          </div>
        </div>

        <div className="flex flex-[1_1_380px] justify-center">
          <SkillOrbit outer={outer} inner={inner} />
        </div>
      </section>

      <section className="py-10" aria-labelledby="selected-work">
        <div className="mb-8 flex flex-wrap items-baseline justify-between gap-3">
          <h2 id="selected-work" className="text-4xl font-bold">
            Selected work
          </h2>
          <Link to="/projects" className="text-cyan-300 hover:text-cyan-200">
            All projects <span aria-hidden="true">→</span>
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
