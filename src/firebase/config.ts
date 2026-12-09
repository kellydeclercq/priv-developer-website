import { initializeApp, type FirebaseApp } from 'firebase/app'
import { connectFirestoreEmulator, getFirestore, type Firestore } from 'firebase/firestore/lite'
import { useEmulators } from '../env.ts'

// These values are not secret: Firestore security rules protect the data.
// They live in .env.local (locally) and in Vercel's environment variables (production).
// Used by the admin pages; public pages get their content from /api/content.
const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY,
  authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN,
  projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID,
  storageBucket: import.meta.env.VITE_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID,
  appId: import.meta.env.VITE_FIREBASE_APP_ID,
}

let app: FirebaseApp | undefined
let db: Firestore | undefined

export function getApp(): FirebaseApp {
  // The emulator uses a "demo-" project, which needs no real Firebase project.
  // Keep this id in sync with the emulator scripts in package.json.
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
