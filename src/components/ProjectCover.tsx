import type { ProjectImage } from '../types'

type Props = {
  image?: ProjectImage
  title: string
  /** The big image at the top of a detail page: loads right away, larger placeholder. */
  hero?: boolean
  className?: string
}

/** A project's cover screenshot, or a starfield placeholder with the title when there is none. */
export default function ProjectCover({ image, title, hero = false, className = '' }: Props) {
  if (image) {
    return (
      <img
        src={image.src}
        alt={image.alt}
        loading={hero ? 'eager' : 'lazy'}
        fetchPriority={hero ? 'high' : 'auto'}
        decoding="async"
        // Screenshots usually have the important part at the top.
        className={`bg-space-900 size-full object-cover object-top ${className}`}
      />
    )
  }
  return (
    <div
      aria-hidden="true"
      className={`bg-cover-placeholder flex size-full flex-col items-center justify-center p-6 ${
        hero ? 'gap-4 sm:gap-5' : 'gap-3'
      } ${className}`}
    >
      {/* A small glowing planet, like the one in the homepage orbit. */}
      <span
        className={`shrink-0 rounded-full bg-[radial-gradient(circle_at_35%_35%,#a5f3fc,#0891b2_55%,#164e63)] ${
          hero
            ? 'size-12 shadow-[0_0_50px_#22d3ee99] sm:size-16'
            : 'size-9 shadow-[0_0_28px_#22d3ee88]'
        }`}
      />
      <span
        className={`font-display text-shadow-glow-sm text-center font-bold text-cyan-100/70 ${
          hero ? 'text-xl sm:text-4xl' : 'text-xl'
        }`}
      >
        {title}
      </span>
    </div>
  )
}
