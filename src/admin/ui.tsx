import type { ReactNode } from 'react'

// Small form building blocks for the admin pages, in the site's neon theme.

type FieldProps = { label: string; hint?: string; children: ReactNode; className?: string }

/** A labelled form control. Wraps the control in the <label>, so no id is needed. */
export function Field({ label, hint, children, className = '' }: FieldProps) {
  return (
    <label className={`flex flex-col gap-1.5 ${className}`}>
      <span className="text-sm font-medium text-slate-200">{label}</span>
      {children}
      {hint && <span className="text-xs text-slate-400">{hint}</span>}
    </label>
  )
}

export function Panel({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="border-line bg-space-900/80 flex flex-col gap-5 rounded-2xl border p-6">
      <h2 className="text-lg font-semibold">{title}</h2>
      {children}
    </section>
  )
}

export function ErrorMessage({ children }: { children: ReactNode }) {
  return (
    <p
      role="alert"
      className="rounded-lg border border-red-400/40 bg-red-950/40 px-4 py-3 text-sm text-red-200"
    >
      {children}
    </p>
  )
}
