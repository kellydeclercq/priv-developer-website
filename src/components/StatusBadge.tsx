import type { ReactNode } from 'react'

type Props = { children: ReactNode; pulse?: boolean }

/** Small green pill, used for "Open to work" and project status. */
export default function StatusBadge({ children, pulse = false }: Props) {
  return (
    <span className="inline-flex items-center gap-2 self-start rounded-full border border-green-400/40 bg-green-950/40 px-3.5 py-1.5 text-sm text-green-300">
      {pulse && <span className="size-2 rounded-full bg-green-400 shadow-[0_0_8px_#4ade80]" />}
      {children}
    </span>
  )
}
