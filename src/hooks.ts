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
