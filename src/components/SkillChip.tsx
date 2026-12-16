import { Link } from '../i18n/links.tsx'
import type { Skill } from '../types'

const tones = {
  cyan: 'border-cyan-400/40 bg-cyan-950/70 text-cyan-200 hover:border-cyan-300',
  fuchsia: 'border-fuchsia-400/50 bg-fuchsia-950/70 text-fuchsia-200 hover:border-fuchsia-300',
}

type Props = {
  skill: Skill
  tone?: keyof typeof tones
  className?: string
  /** Render as plain text instead of a link (for decoration). */
  decorative?: boolean
}

/** A skill pill that links to that skill on the Skills page. */
export default function SkillChip({ skill, tone = 'cyan', className = '', decorative }: Props) {
  // On touch screens the pill gets a bigger tap area.
  const classes = `inline-block rounded-full border px-3 py-1 text-xs whitespace-nowrap transition-colors pointer-coarse:px-3.5 pointer-coarse:py-2 pointer-coarse:text-sm ${tones[tone]} ${className}`
  if (decorative) return <span className={classes}>{skill.name}</span>
  return (
    <Link to={`/skills#${skill.id}`} className={classes}>
      {skill.name}
    </Link>
  )
}
