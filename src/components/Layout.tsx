import { Outlet, ScrollRestoration } from 'react-router'
import Footer from './Footer.tsx'
import Navbar from './Navbar.tsx'

export default function Layout() {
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
