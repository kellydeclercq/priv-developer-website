import { useEffect, useRef } from 'react'
import { useT } from '../i18n/hooks.ts'
import type { ProjectImage } from '../types'

type Props = {
  images: ProjectImage[]
  /** Index of the image to show, or null when closed. */
  index: number | null
  onIndexChange: (index: number | null) => void
}

const SWIPE_DISTANCE = 50

/**
 * Full-screen image viewer. Uses the native <dialog>, which gives Escape-to-close and keeps
 * keyboard focus inside. Arrow keys / swipe left-right go to the previous or next image;
 * swiping down or tapping outside the image closes it.
 */
export default function ImageLightbox({ images, index, onIndexChange }: Props) {
  const dialog = useRef<HTMLDialogElement>(null)
  const touchStart = useRef<{ x: number; y: number } | null>(null)
  const t = useT()

  useEffect(() => {
    const el = dialog.current
    if (!el) return
    if (index !== null && !el.open) el.showModal()
    if (index === null && el.open) el.close()
  }, [index])

  const image = index !== null ? images[index] : undefined
  const many = images.length > 1

  function go(step: number) {
    if (index === null) return
    onIndexChange((index + step + images.length) % images.length)
  }

  const iconButton =
    'flex size-12 items-center justify-center rounded-full border border-line bg-space-900/90 text-slate-100 hover:border-cyan-400 hover:text-cyan-200'

  return (
    <dialog
      ref={dialog}
      aria-label={t.lightbox.label}
      onClose={() => onIndexChange(null)}
      onKeyDown={(e) => {
        if (e.key === 'ArrowRight') go(1)
        if (e.key === 'ArrowLeft') go(-1)
      }}
      onTouchStart={(e) => {
        touchStart.current = { x: e.touches[0].clientX, y: e.touches[0].clientY }
      }}
      onTouchEnd={(e) => {
        const start = touchStart.current
        touchStart.current = null
        if (!start) return
        const dx = e.changedTouches[0].clientX - start.x
        const dy = e.changedTouches[0].clientY - start.y
        if (Math.abs(dx) > SWIPE_DISTANCE && Math.abs(dx) > Math.abs(dy)) go(dx < 0 ? 1 : -1)
        else if (dy > SWIPE_DISTANCE * 1.5) dialog.current?.close()
      }}
      className="bg-space-950/95 fixed inset-0 m-0 size-full max-h-none max-w-none p-0 text-slate-200 backdrop:bg-transparent"
    >
      {image && (
        <div
          // Tapping the dark area around the image closes the viewer.
          onClick={(e) => e.target === e.currentTarget && dialog.current?.close()}
          className="flex size-full flex-col items-center justify-center gap-4 p-4 sm:p-10"
        >
          <img
            src={image.src}
            alt={image.alt}
            className="max-h-[78vh] max-w-full rounded-lg object-contain shadow-[0_0_80px_#22d3ee22]"
          />
          <p className="max-w-2xl text-center text-sm text-slate-300">
            {image.alt}
            {many && (
              <span className="text-slate-500">
                {' '}
                · {index! + 1} / {images.length}
              </span>
            )}
          </p>
        </div>
      )}

      <button
        type="button"
        autoFocus
        onClick={() => dialog.current?.close()}
        className={`${iconButton} absolute top-4 right-4`}
        aria-label={t.lightbox.close}
      >
        <svg
          aria-hidden="true"
          viewBox="0 0 24 24"
          className="size-6"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
        >
          <path d="M6 6l12 12M18 6L6 18" />
        </svg>
      </button>
      {many && (
        <>
          <button
            type="button"
            onClick={() => go(-1)}
            className={`${iconButton} absolute top-1/2 left-3 -translate-y-1/2 sm:left-6`}
            aria-label={t.lightbox.previous}
          >
            <svg
              aria-hidden="true"
              viewBox="0 0 24 24"
              className="size-6"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
            >
              <path d="M15 5l-7 7 7 7" />
            </svg>
          </button>
          <button
            type="button"
            onClick={() => go(1)}
            className={`${iconButton} absolute top-1/2 right-3 -translate-y-1/2 sm:right-6`}
            aria-label={t.lightbox.next}
          >
            <svg
              aria-hidden="true"
              viewBox="0 0 24 24"
              className="size-6"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
            >
              <path d="M9 5l7 7-7 7" />
            </svg>
          </button>
        </>
      )}
    </dialog>
  )
}
