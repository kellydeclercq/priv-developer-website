const year = new Date().getFullYear()

export default function Footer() {
  return (
    <footer className="border-t border-slate-200 py-6 text-center text-sm text-slate-500 dark:border-slate-800">
      © {year} Kelly De Clercq
    </footer>
  )
}
