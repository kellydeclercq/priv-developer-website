import { Link } from 'react-router'
import type { Skill } from '../types'

const tones = {
  cyan: 'border-cyan-400/40 bg-cyan-950/70 text-cyan-200 hover:border-cyan-300',
  fuchsia: 'border-fuchsia-400/50 bg-fuchsia-950/70 text-fuchsia-200 hover:border-fuchsia-300',
}

type Props = { skill: Skill; tone?: keyof typeof tones; className?: string }

/** A skill pill that links to that skill on the Skills page. */
export default function SkillChip({ skill, tone = 'cyan', className = '' }: Props) {
  return (
    <Link
      to={`/skills#${skill.id}`}
      className={`inline-block rounded-full border px-3 py-1 text-xs whitespace-nowrap transition-colors ${tones[tone]} ${className}`}
    >
      {skill.name}
    </Link>
  )
}
