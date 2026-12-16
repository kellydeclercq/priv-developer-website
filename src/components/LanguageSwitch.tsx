import { Link, useLocation } from 'react-router'
import { useLocale, useT } from '../i18n/hooks.ts'
import { localizePath, stripLocale, type Locale } from '../i18n/locale.ts'

const options: { locale: Locale; short: string; name: string }[] = [
  { locale: 'en', short: 'EN', name: 'English' },
  { locale: 'nl', short: 'NL', name: 'Nederlands' },
]

/** EN | NL toggle that opens the current page in the other language, at the same scroll spot. */
export default function LanguageSwitch() {
  const { pathname, hash } = useLocation()
  const current = useLocale()
  const t = useT()
  const path = stripLocale(pathname)

  return (
    <div
      role="group"
      aria-label={t.nav.language}
      className="border-line flex shrink-0 rounded-full border p-0.5 text-sm"
    >
      {options.map(({ locale, short, name }) => {
        const active = locale === current
        return (
          <Link
            key={locale}
            to={localizePath(path, locale) + hash}
            hrefLang={locale}
            lang={locale}
            title={name}
            aria-current={active ? 'true' : undefined}
            preventScrollReset
            className={`flex min-w-9 items-center justify-center rounded-full px-2.5 py-1 font-semibold transition-colors pointer-coarse:min-h-10 pointer-coarse:min-w-11 ${
              active ? 'bg-cyan-400/15 text-cyan-200' : 'text-slate-400 hover:text-cyan-300'
            }`}
          >
            <span aria-hidden="true">{short}</span>
            <span className="sr-only">{name}</span>
          </Link>
        )
      })}
    </div>
  )
}
