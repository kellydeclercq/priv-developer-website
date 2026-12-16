// The site's languages. English lives at the root (/projects), Dutch under /nl (/nl/projects).

export const locales = ['en', 'nl'] as const
export type Locale = (typeof locales)[number]

/** '/nl' and '/nl/…' → 'nl'; every other path → 'en'. */
export function localeFromPath(pathname: string): Locale {
  return pathname === '/nl' || pathname.startsWith('/nl/') ? 'nl' : 'en'
}

/** The locale of a loader's request URL. */
export function localeFromRequest(request: Request): Locale {
  return localeFromPath(new URL(request.url).pathname)
}

/** The path without its language prefix: '/nl/projects' → '/projects', '/nl' → '/'. */
export function stripLocale(pathname: string): string {
  return localeFromPath(pathname) === 'nl' ? pathname.slice(3) || '/' : pathname
}

/** A site path in the given language: ('/projects', 'nl') → '/nl/projects'. Leaves URLs alone. */
export function localizePath(path: string, locale: Locale): string {
  if (locale === 'en' || !path.startsWith('/')) return path
  return path === '/' ? '/nl' : `/nl${path}`
}
