import { Link } from 'react-router'

export default function NotFound() {
  return (
    <section>
      <h1 className="text-3xl font-bold tracking-tight">Page not found</h1>
      <p className="mt-4 text-slate-500">
        This page doesn't exist.{' '}
        <Link to="/" className="text-sky-600 underline">
          Back to home
        </Link>
      </p>
    </section>
  )
}
