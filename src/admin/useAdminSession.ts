import type { User } from 'firebase/auth'
import { useEffect, useState } from 'react'
import { isAdmin } from '../firebase/admin.ts'
import { watchUser } from '../firebase/auth.ts'

export type AdminSession =
  | { status: 'loading' }
  | { status: 'signed-out' }
  | { status: 'not-admin'; user: User }
  | { status: 'admin'; user: User }
  | { status: 'error'; message: string }

/** Tracks the signed-in Google user and whether they are listed in admins/{uid}. */
export function useAdminSession(): AdminSession {
  const [session, setSession] = useState<AdminSession>({ status: 'loading' })

  useEffect(
    () =>
      watchUser(async (user) => {
        if (!user) return setSession({ status: 'signed-out' })
        setSession({ status: 'loading' })
        try {
          setSession({ status: (await isAdmin(user.uid)) ? 'admin' : 'not-admin', user })
        } catch (error) {
          setSession({ status: 'error', message: String(error) })
        }
      }),
    [],
  )

  return session
}
