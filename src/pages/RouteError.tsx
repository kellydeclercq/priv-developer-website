import { isRouteErrorResponse, useRouteError } from 'react-router'
import NotFound from './NotFound.tsx'

/** Shown inside the layout when a page's loader fails (e.g. unknown project slug). */
export default function RouteError() {
  const error = useRouteError()
  if (isRouteErrorResponse(error) && error.status === 404) {
    return <NotFound title="Project not found" message="There's no project at this address." />
  }
  return (
    <NotFound title="Something went wrong" message="Please try again or go back to the homepage." />
  )
}
