import { isFirebaseConfigured } from '../firebase/config.ts'
import { fetchProfile, fetchPublishedProjects, fetchSkills } from '../firebase/firestore.ts'
import type { Profile, Project, Skill } from '../types'
import * as mock from './mock.ts'

// The only place the pages get data from: Firestore when it is configured,
// otherwise the sample data in mock.ts.

if (!isFirebaseConfigured && import.meta.env.DEV) {
  console.info('[data] Firebase is not configured: using sample data from src/data/mock.ts')
}

// Content changes rarely, so each collection is fetched once per visit and reused
// when the visitor navigates between pages.
const cache = new Map<string, Promise<unknown>>()

/** Forget cached content, e.g. after the admin saved a change. */
export function clearDataCache() {
  cache.clear()
}

function cached<T>(key: string, load: () => Promise<T>): Promise<T> {
  let promise = cache.get(key) as Promise<T> | undefined
  if (!promise) {
    promise = load()
    cache.set(key, promise)
    // Don't keep a failed request around: let the next navigation try again.
    promise.catch(() => cache.delete(key))
  }
  return promise
}

export function getProfile(): Promise<Profile> {
  return cached('profile', async () => (isFirebaseConfigured ? fetchProfile() : mock.profile))
}

export function getSkills(): Promise<Skill[]> {
  return cached('skills', async () => (isFirebaseConfigured ? fetchSkills() : mock.skills))
}

export function getProjects(): Promise<Project[]> {
  return cached('projects', async () => {
    const projects = isFirebaseConfigured
      ? await fetchPublishedProjects()
      : mock.projects.filter((p) => p.published)
    return projects.sort((a, b) => a.order - b.order)
  })
}

export async function getProjectBySlug(slug: string): Promise<Project | undefined> {
  return (await getProjects()).find((p) => p.slug === slug)
}
