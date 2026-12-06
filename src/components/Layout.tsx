import { Outlet, ScrollRestoration } from 'react-router'
import Footer from './Footer.tsx'
import Navbar from './Navbar.tsx'

export default function Layout() {
  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />
      <main className="mx-auto w-full max-w-5xl flex-1 px-4 py-10">
        <Outlet />
      </main>
      <Footer />
      <ScrollRestoration />
    </div>
  )
}
