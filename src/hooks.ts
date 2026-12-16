import { useEffect } from 'react'
import { useRouteLoaderData } from 'react-router'
import { localizeProfile } from './data/localize.ts'
import { useLocale } from './i18n/hooks.ts'
import type { rootLoader } from './loaders.ts'

/** Profile data loaded once by the root route, in the current page's language. */
export function useProfile() {
  const data = useRouteLoaderData<typeof rootLoader>('root')
  const locale = useLocale()
  if (!data) throw new Error('useProfile must be used inside the root route')
  return localizeProfile(data.profile, locale)
}

/**
 * Sets the browser tab title: "Projects · Kelly De Clercq", or "Kelly De Clercq | Full-stack
 * developer" without a page name. Set via document.title, because index.html's own <title>
 * comes first and would win over a React <title>.
 */
export function usePageTitle(page?: string) {
  const { name, title } = useProfile()
  const text = page ? `${page} · ${name}` : `${name} | ${title}`
  useEffect(() => {
    document.title = text
  }, [text])
}
