import type { ReactNode } from 'react'

type Props = { title: string; children?: ReactNode }

/** Temporary page body used until each page gets its real content. */
export default function PagePlaceholder({ title, children }: Props) {
  return (
    <section className="py-16">
      <h1 className="text-shadow-glow text-5xl font-bold">{title}</h1>
      <p className="mt-4 text-lg text-slate-400">{children ?? 'Coming soon.'}</p>
    </section>
  )
}
