import { useRouteLoaderData } from 'react-router'
import type { rootLoader } from './loaders.ts'

/** Profile data loaded once by the root route, available on every page. */
export function useProfile() {
  const data = useRouteLoaderData<typeof rootLoader>('root')
  if (!data) throw new Error('useProfile must be used inside the root route')
  return data.profile
}
