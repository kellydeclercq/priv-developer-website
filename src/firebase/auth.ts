// Only imported by the admin pages, so visitors never download Firebase Auth.
import {
  connectAuthEmulator,
  getAuth,
  GoogleAuthProvider,
  onAuthStateChanged,
  signInWithPopup,
  signOut,
  type Auth,
  type User,
} from 'firebase/auth'
import { useEmulators } from '../env.ts'
import { getApp } from './config.ts'

let auth: Auth | undefined

function getAdminAuth(): Auth {
  if (!auth) {
    auth = getAuth(getApp())
    if (useEmulators) connectAuthEmulator(auth, 'http://127.0.0.1:9099', { disableWarnings: true })
  }
  return auth
}

export function signInWithGoogle() {
  return signInWithPopup(getAdminAuth(), new GoogleAuthProvider())
}

export function signOutAdmin() {
  return signOut(getAdminAuth())
}

/** Calls `callback` with the signed-in user (or null) now and on every change. Returns unsubscribe. */
export function watchUser(callback: (user: User | null) => void) {
  return onAuthStateChanged(getAdminAuth(), callback)
}
