// Environment flags without importing Firebase, so public pages don't download its SDK.

export const useEmulators = import.meta.env.VITE_USE_EMULATORS === 'true'

/** True when Firestore can be used: real config is set, or the local emulator is on. */
export const isFirebaseConfigured =
  useEmulators || Boolean(import.meta.env.VITE_FIREBASE_PROJECT_ID)
