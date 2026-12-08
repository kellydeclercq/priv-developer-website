import { initializeApp, type FirebaseApp } from 'firebase/app'
import { connectFirestoreEmulator, getFirestore, type Firestore } from 'firebase/firestore/lite'

// These values are not secret: Firestore security rules protect the data.
// They live in .env.local (locally) and in Vercel's environment variables (production).
const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY,
  authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN,
  projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID,
  storageBucket: import.meta.env.VITE_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID,
  appId: import.meta.env.VITE_FIREBASE_APP_ID,
}

export const useEmulators = import.meta.env.VITE_USE_EMULATORS === 'true'

/** True when Firestore can be used: real config is set, or the local emulator is on. */
export const isFirebaseConfigured = useEmulators || Boolean(firebaseConfig.projectId)

let app: FirebaseApp | undefined
let db: Firestore | undefined

export function getApp(): FirebaseApp {
  // The emulator uses a "demo-" project, which needs no real Firebase project.
  // Keep this id in sync with the emulator scripts in package.json and scripts/seed.ts.
  app ??= initializeApp(
    useEmulators ? { projectId: 'demo-portfolio', apiKey: 'demo-key' } : firebaseConfig,
  )
  return app
}

export function getDb(): Firestore {
  if (!db) {
    db = getFirestore(getApp())
    if (useEmulators) connectFirestoreEmulator(db, '127.0.0.1', 8080)
  }
  return db
}
