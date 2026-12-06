import ButtonLink from './ButtonLink.tsx'

export default function ContactCta() {
  return (
    <section className="py-16">
      <div className="bg-space-900/80 rounded-3xl border border-cyan-400/30 px-8 py-12 text-center shadow-[inset_0_0_60px_#22d3ee22]">
        <h2 className="text-3xl font-bold">Let's build something together</h2>
        <p className="mx-auto mt-3 mb-6 max-w-xl text-lg text-slate-400">
          [Short line on what kind of role you're looking for.]
        </p>
        <ButtonLink to="/contact" variant="accent">
          Get in touch
        </ButtonLink>
      </div>
    </section>
  )
}
