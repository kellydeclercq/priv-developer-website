/**
 * Uploads the Dutch texts in content/portfolio.nl.json to Firestore. Only the Dutch parts are
 * written; the English content is left alone:
 *
 *   profile/main        → field `nl`
 *   profile/about-nl    → the whole document (the Dutch About page)
 *   projects/<id>       → field `nl` (found by slug)
 *
 *   yarn upload:dutch:emulator  → local emulator (start it first with `yarn emulators`)
 *   yarn upload:dutch           → your real Firebase project (needs a service account key)
 *   add -- --dry-run            → only show what would be written
 *
 * After this, edit the Dutch texts in /admin (projects, About page) or, for the profile,
 * in the Firebase console. Uses the Admin SDK, which bypasses the security rules.
 */
import { readFileSync } from 'node:fs'
import { applicationDefault, initializeApp } from 'firebase-admin/app'
import { getFirestore } from 'firebase-admin/firestore'
import type { About, ProfileTranslation, ProjectTranslation } from '../src/types/index.ts'

type DutchContent = {
  profile: ProfileTranslation
  about: About
  /** Keyed by project slug. */
  projects: Record<string, ProjectTranslation>
}

const dryRun = process.argv.includes('--dry-run')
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
        '  save it OUTSIDE this repo, and add its path to .env.local.',
    )
  }
  initializeApp({ projectId, credential: applicationDefault() })
}

const dutch = JSON.parse(
  readFileSync(new URL('../content/portfolio.nl.json', import.meta.url), 'utf8'),
) as DutchContent

const db = getFirestore()
const target = emulatorHost ? `emulator (${emulatorHost})` : `project "${projectId}"`

const profileRef = db.doc('profile/main')
if (!(await profileRef.get()).exists) fail(`${target} has no profile/main document.`)

// Find each project's document id by its slug.
const projectsSnap = await db.collection('projects').get()
const idBySlug = new Map(projectsSnap.docs.map((d) => [d.get('slug') as string, d.id]))
const missing = Object.keys(dutch.projects).filter((slug) => !idBySlug.has(slug))

const batch = db.batch()
batch.update(profileRef, { nl: dutch.profile })
batch.set(db.doc('profile/about-nl'), dutch.about)
for (const [slug, nl] of Object.entries(dutch.projects)) {
  const id = idBySlug.get(slug)
  if (id) batch.update(db.collection('projects').doc(id), { nl })
}

const count = Object.keys(dutch.projects).length - missing.length
if (dryRun) {
  console.log(
    `Dry run on ${target}: would write the profile, the About page and ${count} projects.`,
  )
} else {
  await batch.commit()
  console.log(`✔ Uploaded Dutch texts to ${target}: profile, About page, ${count} projects.`)
}
if (missing.length > 0) {
  console.warn(`⚠ No project with these slugs, skipped: ${missing.join(', ')}`)
}
