import { useEffect } from 'react'
import { Outlet, ScrollRestoration } from 'react-router'
import { useLocale, useT } from '../i18n/hooks.ts'
import Footer from './Footer.tsx'
import Navbar from './Navbar.tsx'

export default function Layout() {
  const locale = useLocale()
  const t = useT()

  // Screen readers and browser translation tools read the page language from <html lang>.
  useEffect(() => {
    document.documentElement.lang = locale
  }, [locale])

  return (
    <div className="bg-starfield flex min-h-screen flex-col overflow-x-clip">
      {/* First Tab stop: lets keyboard users jump past the menu. */}
      <a
        href="#main"
        className="bg-space-900 sr-only rounded-full border border-cyan-400 px-5 py-2.5 font-semibold text-cyan-200 focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50"
      >
        {t.nav.skipToContent}
      </a>
      <Navbar />
      <main id="main" tabIndex={-1} className="mx-auto w-full max-w-6xl flex-1 px-6 outline-none">
        <Outlet />
      </main>
      <Footer />
      <ScrollRestoration />
    </div>
  )
}
