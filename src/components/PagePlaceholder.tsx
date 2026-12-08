import type { ReactNode } from 'react'

type Props = { title: string; children?: ReactNode }

/** Temporary page body used until each page gets its real content. */
export default function PagePlaceholder({ title, children }: Props) {
  return (
    <section className="py-10 sm:py-16">
      <h1 className="text-shadow-glow text-4xl font-bold sm:text-5xl">{title}</h1>
      <p className="mt-4 text-lg text-slate-400">{children ?? 'Coming soon.'}</p>
    </section>
  )
}
