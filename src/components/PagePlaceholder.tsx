import type { ReactNode } from 'react'

type Props = { title: string; children?: ReactNode }

/** Temporary page body used until each page gets its real content. */
export default function PagePlaceholder({ title, children }: Props) {
  return (
    <section>
      <h1 className="text-3xl font-bold tracking-tight">{title}</h1>
      <p className="mt-4 text-slate-500">{children ?? 'Coming soon.'}</p>
    </section>
  )
}
