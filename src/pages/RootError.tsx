import { useEffect } from 'react'
import { useLocale, useT } from '../i18n/hooks.ts'

/**
 * Shown when the root loader fails, e.g. /api/content is down. The normal layout needs the
 * profile, which didn't load, so this page stands on its own (no navbar, no profile data).
 */
export default function RootError() {
  const t = useT()
  const locale = useLocale()

  useEffect(() => {
    document.title = t.errors.errorTitle
    document.documentElement.lang = locale
  }, [t, locale])

  return (
    <main className="bg-starfield flex min-h-screen items-center px-6">
      <section className="mx-auto flex w-full max-w-6xl flex-col items-start gap-5 py-24">
        <h1 className="text-shadow-glow text-4xl font-bold sm:text-5xl">{t.errors.errorTitle}</h1>
        <p className="text-lg text-slate-400">{t.errors.loadFailed}</p>
        <button
          type="button"
          onClick={() => window.location.reload()}
          className="text-space-950 shadow-glow-cyan inline-flex items-center gap-2 rounded-full bg-cyan-400 px-6 py-3 font-semibold transition-colors hover:bg-cyan-300"
        >
          {t.errors.tryAgain}
        </button>
      </section>
    </main>
  )
}
