/**
 * Copies the sample data from src/data/mock.ts into Firestore.
 *
 *   yarn seed:emulator          → local emulator (start it first with `yarn emulators`)
 *   yarn seed                   → your real Firebase project (needs a service account key)
 *   add -- --force              → overwrite when the database already has projects
 *
 * Uses the Admin SDK, which bypasses the security rules.
 */
import { applicationDefault, initializeApp } from 'firebase-admin/app'
import { getFirestore } from 'firebase-admin/firestore'
import { profile, projects, skills } from '../src/data/mock.ts'

const force = process.argv.includes('--force')
const emulatorHost = process.env.FIRESTORE_EMULATOR_HOST

function fail(message: string): never {
  console.error(`\n✖ ${message}\n`)
  process.exit(1)
}

let projectId: string
if (emulatorHost) {
  projectId = 'demo-portfolio' // same id as src/firebase/config.ts uses for the emulator
  initializeApp({ projectId })
} else {
  projectId = process.env.VITE_FIREBASE_PROJECT_ID ?? ''
  if (!projectId) fail('VITE_FIREBASE_PROJECT_ID is not set. Add it to .env.local.')
  if (!process.env.GOOGLE_APPLICATION_CREDENTIALS) {
    fail(
      'GOOGLE_APPLICATION_CREDENTIALS is not set.\n' +
        '  Download a key in Firebase console → Project settings → Service accounts,\n' +
        '  save it OUTSIDE this repo, and add its path to .env.local:\n' +
        '  GOOGLE_APPLICATION_CREDENTIALS=/Users/you/keys/portfolio-admin.json',
    )
  }
  initializeApp({ projectId, credential: applicationDefault() })
}

const db = getFirestore()
const target = emulatorHost ? `emulator (${emulatorHost})` : `project "${projectId}"`

const existing = await db.collection('projects').limit(1).get()
if (!existing.empty && !force) {
  fail(`${target} already has projects. Run again with --force to overwrite them.`)
}

const batch = db.batch()
batch.set(db.doc('profile/main'), profile)
for (const { id, ...data } of skills) batch.set(db.collection('skills').doc(id), data)
for (const { id, ...data } of projects) batch.set(db.collection('projects').doc(id), data)
await batch.commit()

console.log(`✔ Seeded ${target}: 1 profile, ${skills.length} skills, ${projects.length} projects.`)
