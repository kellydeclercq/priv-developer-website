import type { User } from 'firebase/auth'
import { useState } from 'react'
import { Link, NavLink, Outlet } from 'react-router'
import { signInWithGoogle, signOutAdmin } from '../firebase/auth.ts'
import { buttonClass } from './styles.ts'
import { ErrorMessage, Panel } from './ui.tsx'
import { useAdminSession } from './useAdminSession.ts'

function adminNavClass({ isActive }: { isActive: boolean }) {
  return `pointer-coarse:py-2 ${isActive ? 'text-cyan-300' : 'text-slate-300 hover:text-cyan-300'}`
}

export default function AdminLayout() {
  const session = useAdminSession()
  const user = 'user' in session ? session.user : undefined

  return (
    <div className="bg-starfield min-h-screen">
      {/* React hoists these into <head>; keeps the admin out of search engines. */}
      <title>Admin · Portfolio</title>
      <meta name="robots" content="noindex" />

      <header className="border-line bg-space-950/80 border-b backdrop-blur">
        <div className="mx-auto flex max-w-5xl flex-wrap items-center justify-between gap-4 px-6 py-4">
          <Link to="/admin" className="font-display text-xl font-bold text-cyan-300">
            Admin
          </Link>
          <div className="flex flex-wrap items-center gap-4 text-sm">
            {session.status === 'admin' && (
              <>
                <NavLink to="/admin" end className={adminNavClass}>
                  Projects
                </NavLink>
                <NavLink to="/admin/about" className={adminNavClass}>
                  About page
                </NavLink>
              </>
            )}
            <Link to="/" className="text-slate-300 hover:text-cyan-300">
              View site
            </Link>
            {user && (
              <>
                <span className="max-w-full truncate text-slate-400">{user.email}</span>
                <button type="button" onClick={() => signOutAdmin()} className={buttonClass()}>
                  Sign out
                </button>
              </>
            )}
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-5xl px-6 py-10">
        {session.status === 'loading' && <p className="text-slate-400">Checking sign-in…</p>}
        {session.status === 'signed-out' && <SignIn />}
        {session.status === 'not-admin' && <NotAdmin user={session.user} />}
        {session.status === 'error' && <ErrorMessage>{session.message}</ErrorMessage>}
        {session.status === 'admin' && <Outlet />}
      </main>
    </div>
  )
}

function SignIn() {
  const [error, setError] = useState<string>()

  async function handleSignIn() {
    setError(undefined)
    try {
      await signInWithGoogle()
    } catch (err) {
      const code = (err as { code?: string }).code
      if (code === 'auth/popup-closed-by-user' || code === 'auth/cancelled-popup-request') return
      if (code === 'auth/unauthorized-domain') {
        setError(
          `This domain (${window.location.hostname}) is not allowed to sign in. Add it in ` +
            'Firebase console → Authentication → Settings → Authorized domains.',
        )
        return
      }
      setError(`Sign-in failed: ${code ?? String(err)}`)
    }
  }

  return (
    <div className="mx-auto max-w-md">
      <Panel title="Sign in">
        <p className="text-sm text-slate-400">
          Only the site owner can manage projects. Sign in with your Google account.
        </p>
        <button type="button" onClick={handleSignIn} className={buttonClass('primary')}>
          Sign in with Google
        </button>
        {error && <ErrorMessage>{error}</ErrorMessage>}
      </Panel>
    </div>
  )
}

function NotAdmin({ user }: { user: User }) {
  return (
    <div className="mx-auto max-w-xl">
      <Panel title="Not an admin yet">
        <p className="text-sm text-slate-300">
          You're signed in as <strong>{user.email}</strong>, but this account isn't an admin.
        </p>
        <p className="text-sm text-slate-400">
          If this is your account: in the Firebase console, open Firestore Database and add a
          document to the <code className="text-cyan-200">admins</code> collection with this user ID
          as its document ID. Then click “Check again”.
        </p>
        <pre className="border-line bg-space-950 overflow-x-auto rounded-lg border px-4 py-3 text-sm text-cyan-200">
          {user.uid}
        </pre>
        <div className="flex gap-3">
          <button
            type="button"
            onClick={() => window.location.reload()}
            className={buttonClass('primary')}
          >
            Check again
          </button>
          <button type="button" onClick={() => signOutAdmin()} className={buttonClass()}>
            Sign out
          </button>
        </div>
      </Panel>
    </div>
  )
}
