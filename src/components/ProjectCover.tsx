import type { ProjectImage } from '../types'

type Props = {
  image?: ProjectImage
  title: string
  /** Load right away (the big image at the top of a page) instead of when scrolled near. */
  eager?: boolean
  className?: string
}

/** A project's cover screenshot, or a starfield placeholder with the title when there is none. */
export default function ProjectCover({ image, title, eager = false, className = '' }: Props) {
  if (image) {
    return (
      <img
        src={image.src}
        alt={image.alt}
        loading={eager ? 'eager' : 'lazy'}
        fetchPriority={eager ? 'high' : 'auto'}
        decoding="async"
        // Screenshots usually have the important part at the top.
        className={`bg-space-900 size-full object-cover object-top ${className}`}
      />
    )
  }
  return (
    <div
      aria-hidden="true"
      className={`bg-starfield flex size-full items-center justify-center bg-linear-135 from-[#0e1a3a] to-[#1a0b2e] p-6 ${className}`}
    >
      <span className="font-display text-shadow-glow-sm text-center text-2xl font-bold text-cyan-200/60">
        {title}
      </span>
    </div>
  )
}
