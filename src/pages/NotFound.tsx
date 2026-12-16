import ButtonLink from '../components/ButtonLink.tsx'
import { usePageTitle } from '../hooks.ts'
import { useT } from '../i18n/hooks.ts'

type Props = {
  title?: string
  message?: string
  /** False for other errors (e.g. content that failed to load): no "404", but a retry button. */
  notFound?: boolean
}

export default function NotFound({ title, message, notFound = true }: Props) {
  const t = useT()
  const heading = title ?? t.errors.notFoundTitle
  usePageTitle(heading)
  return (
    <section className="flex flex-col items-start gap-5 py-24">
      {notFound && <p className="font-display text-fuchsia-400">404</p>}
      <h1 className="text-shadow-glow text-4xl font-bold sm:text-5xl">{heading}</h1>
      <p className="text-lg text-slate-400">{message ?? t.errors.notFound}</p>
      <div className="flex flex-wrap gap-3.5">
        {!notFound && (
          <button
            type="button"
            onClick={() => window.location.reload()}
            className="text-space-950 shadow-glow-cyan inline-flex items-center gap-2 rounded-full bg-cyan-400 px-6 py-3 font-semibold transition-colors hover:bg-cyan-300"
          >
            {t.errors.tryAgain}
          </button>
        )}
        <ButtonLink to="/" variant={notFound ? 'primary' : 'outline'}>
          {t.errors.backHome}
        </ButtonLink>
      </div>
    </section>
  )
}
