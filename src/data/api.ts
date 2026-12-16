import { isFirebaseConfigured } from '../env.ts'
import type { Locale } from '../i18n/locale.ts'
import type { About, Content, Profile, Project, Skill } from '../types'
import { localizeProject } from './localize.ts'
import * as mock from './mock.ts'

// The only place the pages get data from: the site's own /api/content endpoint (which reads
// Firestore on the server), or the sample data in mock.ts when Firebase isn't configured.
// The browser never talks to Firestore directly, so networks that block Google's database
// domain still see the content.

if (!isFirebaseConfigured && import.meta.env.DEV) {
  console.info('[data] Firebase is not configured: using sample data from src/data/mock.ts')
}

// Content changes rarely, so it is fetched once per visit and reused between pages.
let content: Promise<Content> | undefined
// After an admin edit, skip the CDN's 60-second cache once, so the change shows right away.
let bypassCdnCache = false

/** Forget cached content, e.g. after the admin saved a change. */
export function clearDataCache() {
  content = undefined
  bypassCdnCache = true
}

async function fetchContent(): Promise<Content> {
  if (!isFirebaseConfigured) {
    return {
      profile: mock.profile,
      about: mock.about,
      aboutNl: mock.aboutNl,
      skills: mock.skills,
      projects: mock.projects,
    }
  }
  const url = bypassCdnCache ? `/api/content?fresh=${Date.now()}` : '/api/content'
  bypassCdnCache = false
  const res = await fetch(url)
  if (!res.ok) throw new Error(`Could not load content (HTTP ${res.status}).`)
  return (await res.json()) as Content
}

function loadContent(): Promise<Content> {
  if (!content) {
    content = fetchContent()
    // Don't keep a failed request around: let the next navigation try again.
    content.catch(() => (content = undefined))
  }
  return content
}

/** The profile with its Dutch texts still in `nl`: `useProfile()` picks the language. */
export async function getProfile(): Promise<Profile> {
  return (await loadContent()).profile
}

/** The About page in the given language (English when there's no Dutch version yet). */
export async function getAbout(locale: Locale): Promise<About | undefined> {
  const { about, aboutNl } = await loadContent()
  return locale === 'nl' ? (aboutNl ?? about) : about
}

export async function getSkills(): Promise<Skill[]> {
  return (await loadContent()).skills
}

/** Published projects in display order, with their texts in the given language. */
export async function getProjects(locale: Locale): Promise<Project[]> {
  return (await loadContent()).projects
    .filter((p) => p.published)
    .sort((a, b) => a.order - b.order)
    .map((p) => localizeProject(p, locale))
}
