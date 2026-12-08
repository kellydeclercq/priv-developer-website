import type { Skill } from '../types'
import SkillChip from './SkillChip.tsx'

const SIZE = 440
const OUTER_RADIUS = 190
const INNER_RADIUS = 115

// Paused while hovered or while a chip has keyboard focus, so the links are easy to click.
const pause =
  'group-hover:[animation-play-state:paused] group-focus-within:[animation-play-state:paused]'

type RingProps = {
  skills: Skill[]
  radius: number
  tone: 'cyan' | 'fuchsia'
  reverse?: boolean
  decorative?: boolean
}

function Ring({ skills, radius, tone, reverse = false, decorative = false }: RingProps) {
  const ringSpin = reverse ? 'motion-safe:animate-orbit-reverse' : 'motion-safe:animate-orbit'
  // Each chip spins the opposite way to the ring, so its text stays upright.
  const chipSpin = reverse ? 'motion-safe:animate-orbit' : 'motion-safe:animate-orbit-reverse'

  return (
    // The ring covers the whole orbit, so it must let clicks through to the ring underneath;
    // only the chips themselves catch the pointer.
    <div className={`pointer-events-none absolute inset-0 ${ringSpin} ${pause}`}>
      {skills.map((skill, i) => {
        const angle = (360 / skills.length) * i + (reverse ? 30 : -90)
        return (
          <div
            key={skill.id}
            className="absolute top-1/2 left-1/2"
            style={{
              transform: `rotate(${angle}deg) translateX(${radius}px) rotate(${-angle}deg)`,
            }}
          >
            <div className={`relative size-0 ${chipSpin} ${pause}`}>
              <SkillChip
                skill={skill}
                tone={tone}
                decorative={decorative}
                className="pointer-events-auto absolute top-0 left-0 -translate-x-1/2 -translate-y-1/2 text-[13px]"
              />
            </div>
          </div>
        )
      })}
    </div>
  )
}

type Props = {
  outer: Skill[]
  inner: Skill[]
  /** Small, non-clickable version for phones, where moving links are too hard to tap. */
  decorative?: boolean
}

/** A glowing planet with skills orbiting it on two rings (fits 8 outer and 5 inner skills). */
export default function SkillOrbit({ outer, inner, decorative = false }: Props) {
  const scale = decorative ? 0.7 : 1
  return (
    // The outer box takes the orbit's visual size, so a scaled orbit never makes the page
    // wider than the screen; the orbit itself is centred inside it.
    <div
      className="relative mx-auto"
      style={{ width: SIZE * scale, height: SIZE * scale }}
      aria-hidden={decorative || undefined}
    >
      <div
        className="group absolute top-1/2 left-1/2 -translate-1/2"
        style={{ width: SIZE, height: SIZE, scale: String(scale) }}
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute rounded-full border border-dashed border-cyan-400/25"
          style={{ inset: SIZE / 2 - OUTER_RADIUS }}
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute rounded-full border border-dashed border-fuchsia-400/25"
          style={{ inset: SIZE / 2 - INNER_RADIUS }}
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-1/2 left-1/2 size-24 -translate-1/2 rounded-full bg-[radial-gradient(circle_at_35%_35%,#a5f3fc,#0891b2_55%,#164e63)] shadow-[0_0_60px_#22d3eeaa]"
        />
        <Ring skills={outer} radius={OUTER_RADIUS} tone="cyan" decorative={decorative} />
        <Ring skills={inner} radius={INNER_RADIUS} tone="fuchsia" reverse decorative={decorative} />
      </div>
    </div>
  )
}
