import { isRouteErrorResponse, useRouteError } from 'react-router'
import { useT } from '../i18n/hooks.ts'
import NotFound from './NotFound.tsx'

/** Shown inside the layout when a page's loader fails (e.g. unknown project slug). */
export default function RouteError() {
  const error = useRouteError()
  const t = useT()
  if (isRouteErrorResponse(error) && error.status === 404) {
    return <NotFound title={t.errors.projectNotFoundTitle} message={t.errors.projectNotFound} />
  }
  return <NotFound title={t.errors.errorTitle} message={t.errors.error} notFound={false} />
}
