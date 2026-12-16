import type { ReactNode } from 'react'
import { useLoaderData } from 'react-router'
import ButtonLink from '../components/ButtonLink.tsx'
import ContactCta from '../components/ContactCta.tsx'
import ExternalLink from '../components/ExternalLink.tsx'
import PagePlaceholder from '../components/PagePlaceholder.tsx'
import StatusBadge from '../components/StatusBadge.tsx'
import { usePageTitle, useProfile } from '../hooks.ts'
import { useT } from '../i18n/hooks.ts'
import { Link } from '../i18n/links.tsx'
import type { aboutLoader } from '../loaders.ts'
import type { AboutCard, AboutIcon, AboutLink } from '../types'

const sectionHeading = 'mb-6 text-3xl font-bold sm:text-4xl'
const card = 'border-line bg-space-900/80 rounded-2xl border p-6'
const linkClass =
  'text-cyan-300 hover:text-cyan-200 pointer-coarse:-my-2 pointer-coarse:inline-block pointer-coarse:py-2'

/** Site paths use the router; anything else (https://…) opens in a new tab. */
function MoreLink({ link }: { link: AboutLink }) {
  const label = (
    <>
      {link.label} <span aria-hidden="true">→</span>
    </>
  )
  return link.to.startsWith('/') ? (
    <Link to={link.to} className={`${linkClass} text-sm`}>
      {label}
    </Link>
  ) : (
    <ExternalLink href={link.to} className="text-sm text-cyan-300 hover:text-cyan-200">
      {link.label}
    </ExternalLink>
  )
}

/** Simple line icons (24×24, drawn with the current text colour). */
const icons: Record<AboutIcon, ReactNode> = {
  dance: (
    <path d="M13 4.5a1.5 1.5 0 1 0 0-3 1.5 1.5 0 0 0 0 3ZM9 22l3-7 3 3v4M12 15l-1-5 5-2 3 3M11 10 6 9l-2 3" />
  ),
  mountain: <path d="m3 20 6.5-11 4 6.5 2.5-4L21 20H3ZM8 12.5l1.5 1 1.5-1" />,
  language: (
    <path d="M4 5h9M8.5 3v2M6 5c.5 3 2.5 5.5 5.5 7M11 5c-.8 3.5-3.2 6.2-7 8M13 21l4-9 4 9M14.4 18h5.2" />
  ),
  heart: <path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10Z" />,
  code: <path d="m8 7-5 5 5 5M16 7l5 5-5 5M14 4l-4 16" />,
  star: (
    <path d="m12 3 2.7 5.6 6.1.8-4.5 4.2 1.1 6.1L12 16.8l-5.4 2.9 1.1-6.1-4.5-4.2 6.1-.8L12 3Z" />
  ),
}

function CardBody({ item }: { item: AboutCard }) {
  return (
    <>
      <h3 className="text-xl font-semibold">{item.title}</h3>
      <p className="leading-relaxed text-slate-400">{item.text}</p>
      {item.link && (
        <div className="mt-auto pt-1">
          <MoreLink link={item.link} />
        </div>
      )}
    </>
  )
}

export default function About() {
  const profile = useProfile()
  const { about } = useLoaderData<typeof aboutLoader>()
  const t = useT()
  usePageTitle(t.about.title)

  if (!about) {
    return <PagePlaceholder title={t.about.placeholderTitle}>{t.about.placeholder}</PagePlaceholder>
  }

  const paragraphs = about.intro
    .split(/\n\s*\n/)
    .map((p) => p.trim())
    .filter(Boolean)

  return (
    <>
      <section className="flex flex-wrap items-start gap-10 pt-10 pb-12 sm:pt-16 sm:pb-16">
        <div className="flex min-w-0 flex-[1_1_520px] flex-col gap-5">
          <h1 className="text-shadow-glow text-4xl font-bold sm:text-5xl">{t.about.title}</h1>
          <p className="font-display text-xl text-fuchsia-300">
            {t.about.greeting(profile.name.split(' ')[0])}
          </p>
          {paragraphs.map((paragraph) => (
            <p key={paragraph} className="max-w-2xl text-lg leading-relaxed text-slate-300">
              {paragraph}
            </p>
          ))}
          <div className="mt-2 flex flex-wrap gap-3.5">
            {profile.cvPdfUrl && (
              <ButtonLink href={profile.cvPdfUrl}>{t.common.downloadCv}</ButtonLink>
            )}
            <ButtonLink to="/contact" variant={profile.cvPdfUrl ? 'secondary' : 'primary'}>
              {t.common.getInTouch}
            </ButtonLink>
          </div>
        </div>

        <aside
          className={`${card} flex flex-[1_1_300px] flex-col gap-5`}
          aria-label={t.about.quickFacts}
        >
          <div className="flex items-center gap-4">
            {profile.avatarUrl ? (
              <img
                src={profile.avatarUrl}
                alt={profile.name}
                className="size-16 shrink-0 rounded-full border border-cyan-400/50 object-cover shadow-[0_0_24px_#22d3ee55]"
              />
            ) : (
              <span
                aria-hidden="true"
                className="size-14 shrink-0 rounded-full bg-[radial-gradient(circle_at_35%_35%,#a5f3fc,#0891b2_55%,#164e63)] shadow-[0_0_32px_#22d3ee88]"
              />
            )}
            <div className="min-w-0">
              <p className="font-display text-lg font-semibold text-slate-50">{profile.name}</p>
              <p className="text-cyan-200">{profile.title}</p>
            </div>
          </div>
          {profile.openToWork && <StatusBadge pulse>{t.common.openToWork}</StatusBadge>}
          <dl className="flex flex-col gap-3 text-[15px]">
            {[{ label: t.common.basedIn, value: profile.location }, ...about.facts].map((fact) => (
              <div key={fact.label}>
                <dt className="text-xs font-semibold tracking-[0.12em] text-fuchsia-400 uppercase">
                  {fact.label}
                </dt>
                <dd className="mt-0.5 text-slate-200">{fact.value}</dd>
              </div>
            ))}
          </dl>
          <div className="border-line flex flex-wrap gap-x-5 gap-y-1 border-t pt-4 text-sm">
            <ExternalLink href={profile.githubUrl}>GitHub</ExternalLink>
            {profile.linkedinUrl && (
              <ExternalLink href={profile.linkedinUrl}>LinkedIn</ExternalLink>
            )}
            <a href={`mailto:${profile.email}`} className={linkClass}>
              {t.common.email}
            </a>
          </div>
        </aside>
      </section>

      {about.strengths.length > 0 && (
        <section aria-labelledby="what-i-bring" className="py-10">
          <h2 id="what-i-bring" className={sectionHeading}>
            {t.about.whatIBring}
          </h2>
          <ul className="grid gap-5 md:grid-cols-3">
            {about.strengths.map((item) => (
              <li key={item.title} className={`${card} flex flex-col gap-3`}>
                <CardBody item={item} />
              </li>
            ))}
          </ul>
        </section>
      )}

      {about.journey.length > 0 && (
        <section aria-labelledby="my-journey" className="py-10">
          <h2 id="my-journey" className={sectionHeading}>
            {t.about.journey}
          </h2>
          <ol className="relative flex flex-col gap-8 pl-8 before:absolute before:top-2 before:bottom-2 before:left-[7px] before:w-px before:bg-linear-to-b before:from-cyan-400/70 before:via-fuchsia-400/50 before:to-transparent">
            {about.journey.map((step, i) => (
              <li key={step.title} className="relative">
                <span
                  aria-hidden="true"
                  className={`absolute top-1.5 -left-8 size-[15px] rounded-full border-2 ${
                    i === 0
                      ? 'border-cyan-300 bg-cyan-400 shadow-[0_0_14px_#22d3ee]'
                      : 'bg-space-950 border-fuchsia-300'
                  }`}
                />
                <p className="text-sm font-medium text-cyan-300">{step.when}</p>
                <h3 className="mt-1 text-xl font-semibold">{step.title}</h3>
                {step.place && <p className="text-slate-300">{step.place}</p>}
                <p className="mt-2 max-w-2xl leading-relaxed text-slate-400">{step.text}</p>
                {step.link && (
                  <p className="mt-2">
                    <MoreLink link={step.link} />
                  </p>
                )}
              </li>
            ))}
          </ol>
        </section>
      )}

      {about.beyondCode.length > 0 && (
        <section aria-labelledby="beyond-code" className="py-10">
          <h2 id="beyond-code" className={sectionHeading}>
            {t.about.beyondCode}
          </h2>
          <ul className="grid gap-5 md:grid-cols-3">
            {about.beyondCode.map((item) => (
              <li key={item.title} className={`${card} flex flex-col gap-3`}>
                <span
                  aria-hidden="true"
                  className="flex size-11 items-center justify-center rounded-full border border-fuchsia-400/40 bg-fuchsia-950/50 text-fuchsia-200"
                >
                  <svg
                    viewBox="0 0 24 24"
                    className="size-6"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.6"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    {icons[item.icon] ?? icons.star}
                  </svg>
                </span>
                <CardBody item={item} />
              </li>
            ))}
          </ul>
        </section>
      )}

      <ContactCta />
    </>
  )
}
