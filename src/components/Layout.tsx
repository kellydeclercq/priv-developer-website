import { useEffect } from 'react'
import { Outlet, ScrollRestoration } from 'react-router'
import { useLocale } from '../i18n/hooks.ts'
import Footer from './Footer.tsx'
import Navbar from './Navbar.tsx'

export default function Layout() {
  const locale = useLocale()

  // Screen readers and browser translation tools read the page language from <html lang>.
  useEffect(() => {
    document.documentElement.lang = locale
  }, [locale])

  return (
    <div className="bg-starfield flex min-h-screen flex-col overflow-x-clip">
      <Navbar />
      <main className="mx-auto w-full max-w-6xl flex-1 px-6">
        <Outlet />
      </main>
      <Footer />
      <ScrollRestoration />
    </div>
  )
}
