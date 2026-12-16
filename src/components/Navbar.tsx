import { useState } from 'react'
import { useProfile } from '../hooks.ts'
import { useT } from '../i18n/hooks.ts'
import { Link, NavLink } from '../i18n/links.tsx'
import ButtonLink from './ButtonLink.tsx'
import LanguageSwitch from './LanguageSwitch.tsx'

function linkClass({ isActive }: { isActive: boolean }) {
  return isActive ? 'text-cyan-300' : 'text-slate-200 hover:text-cyan-300'
}

export default function Navbar() {
  const profile = useProfile()
  const t = useT()
  const [menuOpen, setMenuOpen] = useState(false)
  const closeMenu = () => setMenuOpen(false)

  const links = [
    { to: '/projects', label: t.nav.projects },
    { to: '/skills', label: t.nav.skills },
    { to: '/about', label: t.nav.about },
    { to: '/contact', label: t.nav.contact },
  ]

  return (
    <header className="border-line bg-space-950/80 border-b backdrop-blur">
      <nav
        aria-label={t.nav.label}
        className="mx-auto max-w-6xl px-6 py-3 sm:py-4"
        onKeyDown={(e) => e.key === 'Escape' && closeMenu()}
      >
        <div className="flex items-center justify-between gap-4">
          <Link
            to="/"
            onClick={closeMenu}
            className="font-display text-shadow-glow-sm py-2 text-xl font-bold text-cyan-300"
            aria-label={t.nav.home(profile.name)}
          >
            Kelly De Clercq
          </Link>

          <div className="flex items-center gap-3 sm:gap-7">
            {/* Desktop: links in a row. */}
            <div className="hidden items-center gap-7 text-[15px] sm:flex">
              {links.map((link) => (
                <NavLink key={link.to} to={link.to} className={linkClass}>
                  {link.label}
                </NavLink>
              ))}
              {profile.cvPdfUrl && (
                <ButtonLink
                  href={profile.cvPdfUrl}
                  variant="outline"
                  className="px-4! py-2! text-sm"
                >
                  {t.common.downloadCv}
                </ButtonLink>
              )}
            </div>

            <LanguageSwitch />

            {/* Phone: a menu button that opens the links below. */}
            <button
              type="button"
              className="-mr-2 flex size-11 items-center justify-center rounded-lg text-slate-200 hover:text-cyan-300 sm:hidden"
              aria-expanded={menuOpen}
              aria-controls="mobile-menu"
              onClick={() => setMenuOpen((open) => !open)}
            >
              <span className="sr-only">{menuOpen ? t.nav.closeMenu : t.nav.openMenu}</span>
              <svg
                aria-hidden="true"
                viewBox="0 0 24 24"
                className="size-6"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
              >
                {menuOpen ? (
                  <path d="M6 6l12 12M18 6L6 18" />
                ) : (
                  <path d="M4 7h16M4 12h16M4 17h16" />
                )}
              </svg>
            </button>
          </div>
        </div>

        <ul
          id="mobile-menu"
          hidden={!menuOpen}
          className="border-line mt-2 flex flex-col border-t pt-2 text-lg sm:hidden"
        >
          {links.map((link) => (
            <li key={link.to}>
              <NavLink
                to={link.to}
                onClick={closeMenu}
                className={(state) => `block py-3 ${linkClass(state)}`}
              >
                {link.label}
              </NavLink>
            </li>
          ))}
          {profile.cvPdfUrl && (
            <li className="py-3">
              <ButtonLink href={profile.cvPdfUrl} variant="outline">
                {t.common.downloadCv}
              </ButtonLink>
            </li>
          )}
        </ul>
      </nav>
    </header>
  )
}
