import { useEffect, useState, type ReactNode } from 'react'
import ButtonLink from '../components/ButtonLink.tsx'
import StatusBadge from '../components/StatusBadge.tsx'
import { useProfile } from '../hooks.ts'

const card = 'border-line bg-space-900/80 rounded-2xl border p-6'

/** A 24×24 line icon in a glowing circle. */
function Icon({ children, tone = 'cyan' }: { children: ReactNode; tone?: 'cyan' | 'fuchsia' }) {
  const colors =
    tone === 'cyan'
      ? 'border-cyan-400/40 bg-cyan-950/50 text-cyan-200'
      : 'border-fuchsia-400/40 bg-fuchsia-950/50 text-fuchsia-200'
  return (
    <span
      aria-hidden="true"
      className={`flex size-11 shrink-0 items-center justify-center rounded-full border ${colors}`}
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
        {children}
      </svg>
    </span>
  )
}

const mailIcon = <path d="M3 6h18v12H3zM3 7l9 6 9-6" />
const briefcaseIcon = <path d="M3 8h18v11H3zM9 8V5h6v3M3 13h18" />
const codeIcon = <path d="m8 7-5 5 5 5M16 7l5 5-5 5M14 4l-4 16" />
const pinIcon = (
  <path d="M12 21s-6.5-5.6-6.5-11a6.5 6.5 0 0 1 13 0c0 5.4-6.5 11-6.5 11ZM12 12.5a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5Z" />
)

type CopyState = 'idle' | 'copied' | 'failed'

/** Copies the email address; many work laptops have no mail app behind mailto: links. */
function CopyEmailButton({ email }: { email: string }) {
  const [state, setState] = useState<CopyState>('idle')

  useEffect(() => {
    if (state === 'idle') return
    const timer = setTimeout(() => setState('idle'), 2500)
    return () => clearTimeout(timer)
  }, [state])

  async function copy() {
    try {
      await navigator.clipboard.writeText(email)
      setState('copied')
    } catch {
      setState('failed')
    }
  }

  return (
    <>
      <button
        type="button"
        onClick={copy}
        className="inline-flex items-center gap-2 rounded-full border border-cyan-400 px-6 py-3 font-semibold text-cyan-300 transition-colors hover:bg-cyan-400/10"
      >
        {state === 'copied' ? '✓ Copied' : 'Copy email'}
      </button>
      <span role="status" className="sr-only">
        {state === 'copied' ? 'Email address copied' : ''}
      </span>
      {state === 'failed' && (
        <p className="w-full text-sm text-slate-400">
          Copying didn't work here: select the address above instead.
        </p>
      )}
    </>
  )
}

function LinkCard({
  href,
  icon,
  title,
  text,
}: {
  href: string
  icon: ReactNode
  title: string
  text: string
}) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noreferrer"
      className={`${card} group flex items-center gap-4 transition-colors hover:border-cyan-400/60`}
    >
      <Icon>{icon}</Icon>
      <span className="min-w-0">
        <span className="font-display block text-lg font-semibold text-slate-50 group-hover:text-cyan-200">
          {title} <span aria-hidden="true">↗</span>
          <span className="sr-only">(opens in a new tab)</span>
        </span>
        <span className="block text-sm text-slate-400">{text}</span>
      </span>
    </a>
  )
}

/** "https://github.com/name/" → "github.com/name" */
function displayUrl(url: string) {
  return url.replace(/^https?:\/\/(www\.)?/, '').replace(/\/$/, '')
}

export default function Contact() {
  const profile = useProfile()

  return (
    <div className="pt-10 pb-16 sm:pt-16">
      <section className="flex max-w-3xl flex-col gap-5">
        <h1 className="text-shadow-glow text-4xl font-bold sm:text-5xl">Get in touch</h1>
        {profile.openToWork && <StatusBadge pulse>Open to work</StatusBadge>}
        {profile.lookingFor && (
          <p className="text-lg leading-relaxed text-slate-300">{profile.lookingFor}</p>
        )}
        <p className="leading-relaxed text-slate-400">
          Have a role, a project or a question? Email is the quickest way to reach me; you can also
          find me on LinkedIn.
        </p>
      </section>

      <div className="mt-10 grid grid-cols-1 gap-5 lg:grid-cols-[3fr_2fr]">
        <section
          aria-labelledby="email-heading"
          className={`${card} flex min-w-0 flex-col gap-5 sm:p-8`}
        >
          <div className="flex items-center gap-4">
            <Icon tone="fuchsia">{mailIcon}</Icon>
            <h2 id="email-heading" className="text-xl font-semibold">
              Email
            </h2>
          </div>
          <a
            href={`mailto:${profile.email}`}
            className="font-display text-lg font-semibold break-all text-cyan-200 hover:text-cyan-100 sm:text-2xl"
          >
            {profile.email}
          </a>
          <div className="flex flex-wrap items-center gap-3.5">
            {/* Not ButtonLink: that opens a new tab, which leaves an empty tab for mailto:. */}
            <a
              href={`mailto:${profile.email}`}
              className="text-space-950 shadow-glow-cyan inline-flex items-center gap-2 rounded-full bg-cyan-400 px-6 py-3 font-semibold transition-colors hover:bg-cyan-300"
            >
              Write an email
            </a>
            <CopyEmailButton email={profile.email} />
          </div>
          <p className="border-line border-t pt-5 text-sm leading-relaxed text-slate-400">
            <span className="font-semibold text-slate-300">Recruiter?</span> Mention the role, the
            team and where it is based, so I can give you a useful answer straight away.
          </p>
        </section>

        <div className="flex min-w-0 flex-col gap-5">
          {profile.linkedinUrl && (
            <LinkCard
              href={profile.linkedinUrl}
              icon={briefcaseIcon}
              title="LinkedIn"
              text="Experience, education and recommendations"
            />
          )}
          <LinkCard
            href={profile.githubUrl}
            icon={codeIcon}
            title="GitHub"
            text={displayUrl(profile.githubUrl)}
          />
          <div className={`${card} flex items-center gap-4`}>
            <Icon>{pinIcon}</Icon>
            <div className="min-w-0">
              <p className="font-display text-lg font-semibold text-slate-50">Based in</p>
              <p className="text-sm text-slate-400">{profile.location}</p>
            </div>
          </div>
          {profile.cvPdfUrl && (
            <ButtonLink href={profile.cvPdfUrl} variant="secondary" className="self-start">
              Download CV
            </ButtonLink>
          )}
        </div>
      </div>
    </div>
  )
}
