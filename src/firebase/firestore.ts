import {
  collection,
  doc,
  getDoc,
  getDocs,
  query,
  where,
  type DocumentSnapshot,
} from 'firebase/firestore/lite'
import type { Profile, Project, Skill } from '../types'
import { getDb } from './config.ts'

// Firestore collection names, shared with the seed script and the security rules.
export const COLLECTIONS = {
  profile: 'profile',
  projects: 'projects',
  skills: 'skills',
} as const

/** Firestore stores the id outside the document data; put it back on the object. */
function withId<T extends { id: string }>(snap: DocumentSnapshot): T {
  return { ...snap.data(), id: snap.id } as T
}

export async function fetchProfile(): Promise<Profile> {
  const snap = await getDoc(doc(getDb(), COLLECTIONS.profile, 'main'))
  if (!snap.exists())
    throw new Error('Firestore document profile/main is missing. Run the seed script.')
  return snap.data() as Profile
}

export async function fetchSkills(): Promise<Skill[]> {
  const snap = await getDocs(collection(getDb(), COLLECTIONS.skills))
  return snap.docs.map((d) => withId<Skill>(d))
}

/**
 * Only published projects. The security rules refuse queries that could return drafts,
 * so the `published == true` filter is required, not just an optimisation.
 */
export async function fetchPublishedProjects(): Promise<Project[]> {
  const q = query(collection(getDb(), COLLECTIONS.projects), where('published', '==', true))
  const snap = await getDocs(q)
  return snap.docs.map((d) => withId<Project>(d))
}
