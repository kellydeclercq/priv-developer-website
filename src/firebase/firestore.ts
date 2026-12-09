import { collection, getDocs, type DocumentSnapshot } from 'firebase/firestore/lite'
import type { Skill } from '../types'
import { getDb } from './config.ts'

// Firestore collection names, matching the security rules.
export const COLLECTIONS = {
  profile: 'profile',
  projects: 'projects',
  skills: 'skills',
} as const

/** Firestore stores the id outside the document data; put it back on the object. */
function withId<T extends { id: string }>(snap: DocumentSnapshot): T {
  return { ...snap.data(), id: snap.id } as T
}

export async function fetchSkills(): Promise<Skill[]> {
  const snap = await getDocs(collection(getDb(), COLLECTIONS.skills))
  return snap.docs.map((d) => withId<Skill>(d))
}
