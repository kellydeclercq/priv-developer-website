import type { Skill } from '../types'
import SkillChip from './SkillChip.tsx'

const SIZE = 440
const OUTER_RADIUS = 190
const INNER_RADIUS = 115

/** How many chips fit on each ring without overlapping. */
const ORBIT_CAPACITY = { outer: 8, inner: 5 }

// Paused while hovered or while a chip has keyboard focus, so the links are easy to click.
const pause =
  'group-hover:[animation-play-state:paused] group-focus-within:[animation-play-state:paused]'

type RingProps = {
  skills: Skill[]
  radius: number
  tone: 'cyan' | 'fuchsia'
  reverse?: boolean
}

function Ring({ skills, radius, tone, reverse = false }: RingProps) {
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
                className="pointer-events-auto absolute top-0 left-0 -translate-x-1/2 -translate-y-1/2 text-[13px]"
              />
            </div>
          </div>
        )
      })}
    </div>
  )
}

type Props = { outer: Skill[]; inner: Skill[] }

/** A glowing planet with skills orbiting it on two rings. */
export default function SkillOrbit({ outer, inner }: Props) {
  return (
    <div className="flex h-[320px] w-full items-center justify-center sm:h-[440px]">
      <div
        className="group relative shrink-0 scale-[0.7] sm:scale-100"
        style={{ width: SIZE, height: SIZE }}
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
        <Ring skills={outer.slice(0, ORBIT_CAPACITY.outer)} radius={OUTER_RADIUS} tone="cyan" />
        <Ring
          skills={inner.slice(0, ORBIT_CAPACITY.inner)}
          radius={INNER_RADIUS}
          tone="fuchsia"
          reverse
        />
      </div>
    </div>
  )
}
