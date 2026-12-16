// Firestore reads and writes for the admin pages. The security rules decide what is
// actually allowed; these functions only work for a signed-in admin.
import {
  addDoc,
  collection,
  deleteDoc,
  doc,
  getDoc,
  getDocs,
  setDoc,
  updateDoc,
} from 'firebase/firestore/lite'
import type { Locale } from '../i18n/locale.ts'
import type { About, Project } from '../types'
import { getDb } from './config.ts'
import { COLLECTIONS } from './firestore.ts'

export type ProjectInput = Omit<Project, 'id'>

/** True when an `admins/{uid}` document exists for this user. */
export async function isAdmin(uid: string): Promise<boolean> {
  return (await getDoc(doc(getDb(), 'admins', uid))).exists()
}

/** All projects, drafts included (only allowed for admins). */
export async function fetchAllProjects(): Promise<Project[]> {
  const snap = await getDocs(collection(getDb(), COLLECTIONS.projects))
  return snap.docs
    .map((d) => ({ ...d.data(), id: d.id }) as Project)
    .sort((a, b) => a.order - b.order)
}

export async function fetchProject(id: string): Promise<Project | undefined> {
  const snap = await getDoc(doc(getDb(), COLLECTIONS.projects, id))
  return snap.exists() ? ({ ...snap.data(), id: snap.id } as Project) : undefined
}

/** Firestore rejects `undefined` values, so optional fields that are empty are left out. */
function clean(data: ProjectInput): Record<string, unknown> {
  return Object.fromEntries(
    Object.entries(data).filter(([, value]) => value !== undefined && value !== ''),
  )
}

/** Creates the project when `id` is undefined, otherwise replaces it. Returns the id. */
export async function saveProject(id: string | undefined, data: ProjectInput): Promise<string> {
  if (id) {
    await setDoc(doc(getDb(), COLLECTIONS.projects, id), clean(data))
    return id
  }
  const ref = await addDoc(collection(getDb(), COLLECTIONS.projects), clean(data))
  return ref.id
}

/** The About page lives in profile/about (English) and profile/about-nl (Dutch). */
const aboutDocId: Record<Locale, string> = { en: 'about', nl: 'about-nl' }

/** The About page in one language, or undefined if it was never saved. */
export async function fetchAbout(locale: Locale): Promise<About | undefined> {
  const snap = await getDoc(doc(getDb(), COLLECTIONS.profile, aboutDocId[locale]))
  return snap.exists() ? (snap.data() as About) : undefined
}

export function saveAbout(about: About, locale: Locale) {
  return setDoc(doc(getDb(), COLLECTIONS.profile, aboutDocId[locale]), about)
}

export function setProjectPublished(id: string, published: boolean) {
  return updateDoc(doc(getDb(), COLLECTIONS.projects, id), { published })
}

export function deleteProject(id: string) {
  return deleteDoc(doc(getDb(), COLLECTIONS.projects, id))
}
