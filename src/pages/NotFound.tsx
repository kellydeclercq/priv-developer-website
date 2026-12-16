import ButtonLink from '../components/ButtonLink.tsx'
import { useT } from '../i18n/hooks.ts'

type Props = { title?: string; message?: string }

export default function NotFound({ title, message }: Props) {
  const t = useT()
  return (
    <section className="flex flex-col items-start gap-5 py-24">
      <p className="font-display text-fuchsia-400">404</p>
      <h1 className="text-shadow-glow text-4xl font-bold sm:text-5xl">
        {title ?? t.errors.notFoundTitle}
      </h1>
      <p className="text-lg text-slate-400">{message ?? t.errors.notFound}</p>
      <ButtonLink to="/">{t.errors.backHome}</ButtonLink>
    </section>
  )
}
