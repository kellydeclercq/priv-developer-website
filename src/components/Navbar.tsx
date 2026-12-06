import { Link, NavLink } from 'react-router'
import { useProfile } from '../hooks.ts'
import ButtonLink from './ButtonLink.tsx'

const links = [
  { to: '/projects', label: 'Projects' },
  { to: '/skills', label: 'Skills' },
  { to: '/about', label: 'About' },
  { to: '/contact', label: 'Contact' },
]

export default function Navbar() {
  const profile = useProfile()
  return (
    <header className="border-line bg-space-950/80 border-b backdrop-blur">
      <nav
        aria-label="Main"
        className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-6 py-4"
      >
        <Link
          to="/"
          className="font-display text-shadow-glow-sm text-xl font-bold text-cyan-300"
          aria-label={`${profile.name}, home`}
        >
          Kelly De Clercq
        </Link>
        <div className="flex flex-wrap items-center gap-x-7 gap-y-2 text-[15px]">
          {links.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              className={({ isActive }) =>
                isActive ? 'text-cyan-300' : 'text-slate-200 hover:text-cyan-300'
              }
            >
              {link.label}
            </NavLink>
          ))}
          {profile.cvPdfUrl && (
            <ButtonLink href={profile.cvPdfUrl} variant="outline" className="px-4! py-2! text-sm">
              Download CV
            </ButtonLink>
          )}
        </div>
      </nav>
    </header>
  )
}
