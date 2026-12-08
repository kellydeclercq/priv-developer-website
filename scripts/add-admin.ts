/**
 * Makes a Google account an admin of the site by creating admins/{uid} in Firestore.
 * The account must have signed in on /admin at least once first.
 *
 *   yarn admin:add you@example.com
 *
 * Uses the same service account key as the seed script (GOOGLE_APPLICATION_CREDENTIALS).
 */
import { applicationDefault, initializeApp } from 'firebase-admin/app'
import { getAuth } from 'firebase-admin/auth'
import { FieldValue, getFirestore } from 'firebase-admin/firestore'

function fail(message: string): never {
  console.error(`\n✖ ${message}\n`)
  process.exit(1)
}

const email = process.argv[2]
if (!email) fail('Usage: yarn admin:add <email>')

const projectId = process.env.VITE_FIREBASE_PROJECT_ID
if (!projectId) fail('VITE_FIREBASE_PROJECT_ID is not set. Add it to .env.local.')
if (!process.env.GOOGLE_APPLICATION_CREDENTIALS) {
  fail('GOOGLE_APPLICATION_CREDENTIALS is not set. See the seed instructions in the README.')
}

initializeApp({ projectId, credential: applicationDefault() })

const user = await getAuth()
  .getUserByEmail(email)
  .catch(() => fail(`No user with email ${email}. Sign in once on /admin, then run this again.`))

await getFirestore().doc(`admins/${user.uid}`).set({ email, addedAt: FieldValue.serverTimestamp() })

console.log(`✔ ${email} is now an admin of "${projectId}" (uid ${user.uid}).`)
