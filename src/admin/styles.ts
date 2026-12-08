// Shared Tailwind class strings for the admin forms, in the site's neon theme.

export const inputClass =
  'w-full rounded-lg border border-line bg-space-950 px-3 py-2 text-slate-100 placeholder:text-slate-500 focus:border-cyan-400 focus:outline-none'

const buttonVariants = {
  primary: 'bg-cyan-400 text-space-950 shadow-glow-cyan-soft hover:bg-cyan-300',
  secondary: 'border border-line text-slate-200 hover:border-cyan-400 hover:text-cyan-200',
  danger: 'border border-red-400/50 text-red-300 hover:bg-red-400/10',
}

export function buttonClass(variant: keyof typeof buttonVariants = 'secondary') {
  return `inline-flex items-center justify-center gap-2 rounded-full px-4 py-2 text-sm font-semibold transition-colors disabled:opacity-50 pointer-coarse:min-h-11 pointer-coarse:px-5 ${buttonVariants[variant]}`
}
