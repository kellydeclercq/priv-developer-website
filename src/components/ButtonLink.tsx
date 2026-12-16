import type { ReactNode } from 'react'
import { Link } from '../i18n/links.tsx'

const variants = {
  primary: 'bg-cyan-400 text-space-950 shadow-glow-cyan hover:bg-cyan-300',
  secondary:
    'border border-fuchsia-400 text-fuchsia-300 shadow-glow-fuchsia-soft hover:bg-fuchsia-400/10',
  outline: 'border border-cyan-400 text-cyan-300 hover:bg-cyan-400/10',
  accent: 'bg-fuchsia-400 text-space-950 shadow-glow-fuchsia hover:bg-fuchsia-300',
}

type Props = {
  variant?: keyof typeof variants
  className?: string
  children: ReactNode
} & ({ to: string; href?: never } | { href: string; to?: never })

/** A pill-shaped link styled as a button. `to` = page on this site, `href` = external (new tab). */
export default function ButtonLink({
  variant = 'primary',
  className = '',
  children,
  to,
  href,
}: Props) {
  const classes = `inline-flex items-center gap-2 rounded-full px-6 py-3 font-semibold transition-colors ${variants[variant]} ${className}`
  if (to !== undefined) {
    return (
      <Link to={to} className={classes}>
        {children}
      </Link>
    )
  }
  return (
    <a href={href} target="_blank" rel="noreferrer" className={classes}>
      {children}
    </a>
  )
}
