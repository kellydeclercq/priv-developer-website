import type { ReactNode } from 'react'

type Props = { href: string; className?: string; children: ReactNode }

/** Inline text link that opens in a new tab, marked with ↗. */
export default function ExternalLink({
  href,
  className = 'text-cyan-300 hover:text-cyan-200',
  children,
}: Props) {
  return (
    <a href={href} target="_blank" rel="noreferrer" className={className}>
      {children} <span aria-hidden="true">↗</span>
      <span className="sr-only">(opens in a new tab)</span>
    </a>
  )
}
