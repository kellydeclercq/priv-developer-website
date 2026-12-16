/**
 * GET /api/content → { profile, about, aboutNl, skills, projects } (published projects only).
 * Dutch texts travel along (`aboutNl`, and `nl` fields on the profile and projects); the
 * browser picks the language.
 *
 * Runs on Vercel (and inside `yarn dev`, see vite.config.ts). Visitors' browsers only talk to
 * the site's own domain; this function talks to Firestore. That keeps the site working on
 * school and company networks that block Google's database domain.
 *
 * It reads with the same public web config as the browser, so the Firestore security rules
 * still apply: no admin key is needed or used here.
 */
import { getApps, initializeApp } from 'firebase/app'
import {
  collection,
  connectFirestoreEmulator,
  doc,
  getDoc,
  getDocs,
  getFirestore,
  query,
  where,
  type DocumentSnapshot,
  type Firestore,
} from 'firebase/firestore/lite'
import type { About, Content, Profile, Project, Skill } from '../src/types/index.ts'

let db: Firestore | undefined

function getDb(): Firestore {
  if (db) return db
  const env = process.env
  const useEmulators = env.VITE_USE_EMULATORS === 'true'
  // Reuse the app when the function instance is warm.
  const app =
    getApps()[0] ??
    initializeApp(
      useEmulators
        ? { projectId: 'demo-portfolio', apiKey: 'demo-key' }
        : {
            apiKey: env.VITE_FIREBASE_API_KEY,
            authDomain: env.VITE_FIREBASE_AUTH_DOMAIN,
            projectId: env.VITE_FIREBASE_PROJECT_ID,
            appId: env.VITE_FIREBASE_APP_ID,
          },
    )
  db = getFirestore(app)
  if (useEmulators) connectFirestoreEmulator(db, '127.0.0.1', 8080)
  return db
}

/** Firestore stores the id outside the document data; put it back on the object. */
function withId<T>(snap: DocumentSnapshot): T {
  return { ...snap.data(), id: snap.id } as T
}

export async function loadContent(): Promise<Content> {
  const db = getDb()
  const [profileSnap, aboutSnap, aboutNlSnap, skillsSnap, projectsSnap] = await Promise.all([
    getDoc(doc(db, 'profile', 'main')),
    getDoc(doc(db, 'profile', 'about')),
    getDoc(doc(db, 'profile', 'about-nl')),
    getDocs(collection(db, 'skills')),
    // The security rules only allow public queries that filter on published == true.
    getDocs(query(collection(db, 'projects'), where('published', '==', true))),
  ])
  if (!profileSnap.exists()) throw new Error('Firestore document profile/main is missing.')
  return {
    profile: profileSnap.data() as Profile,
    // Optional: the About page shows a placeholder until this document exists.
    about: aboutSnap.exists() ? (aboutSnap.data() as About) : undefined,
    // Optional: /nl shows the English About page until the Dutch one exists.
    aboutNl: aboutNlSnap.exists() ? (aboutNlSnap.data() as About) : undefined,
    skills: skillsSnap.docs.map((d) => withId<Skill>(d)),
    projects: projectsSnap.docs.map((d) => withId<Project>(d)).sort((a, b) => a.order - b.order),
  }
}

export async function GET(): Promise<Response> {
  try {
    return Response.json(await loadContent(), {
      headers: {
        // Vercel's CDN keeps the answer for 60 s, then serves the old copy while it fetches a
        // fresh one in the background. Browsers always ask the CDN again.
        'Cache-Control': 'public, max-age=0, s-maxage=60, stale-while-revalidate=86400',
      },
    })
  } catch (error) {
    console.error('[api/content]', error)
    return Response.json(
      { error: 'Could not load content.' },
      { status: 502, headers: { 'Cache-Control': 'no-store' } },
    )
  }
}
