import type { ReactNode } from 'react'

type Props = { href: string; className?: string; children: ReactNode }

/** Inline text link that opens in a new tab, marked with ↗. */
export default function ExternalLink({
  href,
  className = 'text-cyan-300 hover:text-cyan-200',
  children,
}: Props) {
  return (
    // The padding/negative margin pair gives touch screens a taller tap area without moving text.
    <a
      href={href}
      target="_blank"
      rel="noreferrer"
      className={`pointer-coarse:-my-2 pointer-coarse:inline-block pointer-coarse:py-2 ${className}`}
    >
      {children} <span aria-hidden="true">↗</span>
      <span className="sr-only">(opens in a new tab)</span>
    </a>
  )
}
