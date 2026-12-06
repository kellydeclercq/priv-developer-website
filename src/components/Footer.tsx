import { useProfile } from '../hooks.ts'

const year = new Date().getFullYear()

export default function Footer() {
  const profile = useProfile()
  return (
    <footer className="border-line border-t py-6 text-center text-sm text-slate-500">
      © {year} {profile.name}
    </footer>
  )
}
