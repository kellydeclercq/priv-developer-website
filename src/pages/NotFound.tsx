import ButtonLink from '../components/ButtonLink.tsx'

type Props = { title?: string; message?: string }

export default function NotFound({
  title = 'Lost in space',
  message = "This page doesn't exist, or it drifted off.",
}: Props) {
  return (
    <section className="flex flex-col items-start gap-5 py-24">
      <p className="font-display text-fuchsia-400">404</p>
      <h1 className="text-shadow-glow text-4xl font-bold sm:text-5xl">{title}</h1>
      <p className="text-lg text-slate-400">{message}</p>
      <ButtonLink to="/">Back to home</ButtonLink>
    </section>
  )
}
