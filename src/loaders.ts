import { data, type LoaderFunctionArgs } from 'react-router'
import { getProfile, getProjects, getSkills } from './data/api.ts'

export async function rootLoader() {
  return { profile: await getProfile() }
}

export async function homeLoader() {
  const [projects, skills] = await Promise.all([getProjects(), getSkills()])

  // Rank skills by how many published projects use them, for the orbit on the homepage.
  const usage = new Map<string, number>()
  for (const id of projects.flatMap((p) => p.skillIds)) usage.set(id, (usage.get(id) ?? 0) + 1)
  const ranked = skills
    .filter((s) => usage.has(s.id))
    .sort((a, b) => usage.get(b.id)! - usage.get(a.id)! || a.name.localeCompare(b.name))

  return {
    featured: projects.filter((p) => p.featured),
    skills,
    // Languages and frameworks on the outer ring, tools on the inner ring.
    orbitOuter: ranked.filter((s) => s.category !== 'tool').slice(0, 6),
    orbitInner: ranked.filter((s) => s.category === 'tool').slice(0, 3),
  }
}

export async function projectsLoader() {
  const [projects, skills] = await Promise.all([getProjects(), getSkills()])
  return { projects, skills }
}

export async function projectDetailLoader({ params }: LoaderFunctionArgs) {
  const [projects, skills] = await Promise.all([getProjects(), getSkills()])
  const index = projects.findIndex((p) => p.slug === params.slug)
  if (index === -1) throw data('Project not found', { status: 404 })
  return {
    project: projects[index],
    skills,
    previous: projects[index - 1],
    next: projects[index + 1],
  }
}
