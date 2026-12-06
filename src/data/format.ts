import type { Project, ProjectStatus, Skill } from '../types'

const monthYear = new Intl.DateTimeFormat('en', { month: 'short', year: 'numeric' })

/** "2025-02" → "Feb 2025" */
export function formatMonth(value: string): string {
  const [year, month = '1'] = value.split('-')
  return monthYear.format(new Date(Number(year), Number(month) - 1))
}

export function formatPeriod(project: Pick<Project, 'startDate' | 'endDate' | 'status'>): string {
  const start = formatMonth(project.startDate)
  if (project.endDate) return `${start} – ${formatMonth(project.endDate)}`
  return project.status === 'in-progress' ? `${start} – now` : start
}

export const statusLabel: Record<ProjectStatus, string> = {
  finished: 'Finished',
  'in-progress': 'In progress',
  archived: 'Archived',
}

/** Look up the skills a project references, keeping the project's order. */
export function skillsFor(skillIds: string[], skills: Skill[]): Skill[] {
  const byId = new Map(skills.map((s) => [s.id, s]))
  return skillIds.flatMap((id) => byId.get(id) ?? [])
}
