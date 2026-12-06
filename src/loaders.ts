import { data, type LoaderFunctionArgs } from 'react-router'
import { getProfile, getProjects, getSkills } from './data/api.ts'

export async function rootLoader() {
  return { profile: await getProfile() }
}

export async function homeLoader() {
  const [projects, skills] = await Promise.all([getProjects(), getSkills()])
  return { featured: projects.filter((p) => p.featured), skills }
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
