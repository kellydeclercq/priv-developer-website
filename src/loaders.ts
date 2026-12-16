import { data, type LoaderFunctionArgs } from 'react-router'
import { getAbout, getProfile, getProjects, getSkills } from './data/api.ts'
import type { Project, Skill } from './types'

export async function rootLoader() {
  return { profile: await getProfile() }
}

/** How many published projects use each skill. */
function countSkillUsage(projects: Project[]): Map<string, number> {
  const usage = new Map<string, number>()
  for (const id of projects.flatMap((p) => p.skillIds)) usage.set(id, (usage.get(id) ?? 0) + 1)
  return usage
}

export async function homeLoader() {
  const [projects, skills] = await Promise.all([getProjects(), getSkills()])
  const usage = countSkillUsage(projects)

  // The orbit shows the skills marked `highlight`; without any, the most-used skills.
  const highlighted = skills.filter((s) => s.highlight)
  const pool = highlighted.length > 0 ? highlighted : skills.filter((s) => usage.has(s.id))
  const ranked = pool.sort(
    (a, b) => (usage.get(b.id) ?? 0) - (usage.get(a.id) ?? 0) || a.name.localeCompare(b.name),
  )

  return {
    featured: projects.filter((p) => p.featured),
    skills,
    // Languages and frameworks on the outer ring, tools on the inner ring
    // (as many as fit without overlapping).
    orbitOuter: ranked.filter((s) => s.category !== 'tool').slice(0, 8),
    orbitInner: ranked.filter((s) => s.category === 'tool').slice(0, 5),
  }
}

export async function skillsLoader() {
  const [projects, skills] = await Promise.all([getProjects(), getSkills()])
  const usage = countSkillUsage(projects)
  const byName = (a: Skill, b: Skill) => a.name.localeCompare(b.name)
  return {
    // Skills used in a project, each with those projects; most-used first.
    used: skills
      .filter((s) => usage.has(s.id))
      .sort((a, b) => usage.get(b.id)! - usage.get(a.id)! || byName(a, b))
      .map((skill) => ({ skill, projects: projects.filter((p) => p.skillIds.includes(skill.id)) })),
    unused: skills.filter((s) => !usage.has(s.id)).sort(byName),
  }
}

export async function aboutLoader() {
  return { about: await getAbout() }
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
