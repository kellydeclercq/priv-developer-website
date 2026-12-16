import type { Locale } from '../i18n/locale.ts'
import type { Profile, Project } from '../types'

// Content is stored in English with optional Dutch texts in an `nl` field. These helpers pick
// the right language; a Dutch text that is missing or empty falls back to the English one.

export function localizeProfile(profile: Profile, locale: Locale): Profile {
  const nl = locale === 'nl' ? profile.nl : undefined
  if (!nl) return profile
  return {
    ...profile,
    title: nl.title || profile.title,
    tagline: nl.tagline || profile.tagline,
    bio: nl.bio || profile.bio,
    location: nl.location || profile.location,
    lookingFor: nl.lookingFor || profile.lookingFor,
  }
}

export function localizeProject(project: Project, locale: Locale): Project {
  const nl = locale === 'nl' ? project.nl : undefined
  if (!nl) return project
  return {
    ...project,
    title: nl.title || project.title,
    summary: nl.summary || project.summary,
    description: nl.description || project.description,
    whatILearned: nl.whatILearned?.length ? nl.whatILearned : project.whatILearned,
    images: project.images.map((image, i) => ({ ...image, alt: nl.imageAlts?.[i] || image.alt })),
  }
}
