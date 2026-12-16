import { useProfile } from '../hooks.ts'
import { useT } from '../i18n/hooks.ts'
import ButtonLink from './ButtonLink.tsx'

export default function ContactCta() {
  const { lookingFor } = useProfile()
  const t = useT()
  return (
    <section className="py-16">
      <div className="bg-space-900/80 rounded-3xl border border-cyan-400/30 px-5 py-10 text-center shadow-[inset_0_0_60px_#22d3ee22] sm:px-8 sm:py-12">
        <h2 className="text-2xl font-bold sm:text-3xl">{t.contactCta.title}</h2>
        <p className="mx-auto mt-3 mb-6 max-w-xl text-slate-400 sm:text-lg">
          {lookingFor ?? t.contactCta.fallback}
        </p>
        <ButtonLink to="/contact" variant="accent">
          {t.common.getInTouch}
        </ButtonLink>
      </div>
    </section>
  )
}
