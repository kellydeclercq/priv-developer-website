import type { Profile, Project, Skill } from '../types'
import * as mock from './mock.ts'

// The only place the pages get data from. Today it returns sample data;
// in the Firestore phase these functions will query Firestore instead.

export async function getProfile(): Promise<Profile> {
  return mock.profile
}

export async function getSkills(): Promise<Skill[]> {
  return mock.skills
}

export async function getProjects(): Promise<Project[]> {
  return mock.projects.filter((p) => p.published).sort((a, b) => a.order - b.order)
}

export async function getProjectBySlug(slug: string): Promise<Project | undefined> {
  return (await getProjects()).find((p) => p.slug === slug)
}
