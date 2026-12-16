import { useLocation } from 'react-router'
import { localeFromPath, localizePath, type Locale } from './locale.ts'
import { messages } from './messages.ts'

/** The language of the current page, from its URL (/nl/… is Dutch). */
export function useLocale(): Locale {
  return localeFromPath(useLocation().pathname)
}

/** The UI texts in the current page's language. */
export function useT() {
  return messages[useLocale()]
}

/** Turns a site path into the same page in the current language: '/skills' → '/nl/skills'. */
export function useLocalizePath() {
  const locale = useLocale()
  return (path: string) => localizePath(path, locale)
}
