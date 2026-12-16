import type { Locale } from '../i18n/locale.ts'
import { messages } from '../i18n/messages.ts'
import type { Project, Skill } from '../types'

const monthYear: Record<Locale, Intl.DateTimeFormat> = {
  en: new Intl.DateTimeFormat('en', { month: 'short', year: 'numeric' }),
  nl: new Intl.DateTimeFormat('nl-BE', { month: 'short', year: 'numeric' }),
}

/** "2025-02" → "Feb 2025" (English) or "feb 2025" (Dutch) */
export function formatMonth(value: string, locale: Locale = 'en'): string {
  const [year, month = '1'] = value.split('-')
  return monthYear[locale].format(new Date(Number(year), Number(month) - 1))
}

export function formatPeriod(
  project: Pick<Project, 'startDate' | 'endDate' | 'status'>,
  locale: Locale = 'en',
): string {
  const start = formatMonth(project.startDate, locale)
  if (project.endDate && project.endDate !== project.startDate)
    return `${start} – ${formatMonth(project.endDate, locale)}`
  if (project.endDate) return start
  return project.status === 'in-progress' ? `${start} – ${messages[locale].common.now}` : start
}

/** English status labels, for the admin. The public pages use the current language's. */
export const statusLabel = messages.en.status

/** Look up the skills a project references, keeping the project's order. */
export function skillsFor(skillIds: string[], skills: Skill[]): Skill[] {
  const byId = new Map(skills.map((s) => [s.id, s]))
  return skillIds.flatMap((id) => byId.get(id) ?? [])
}
