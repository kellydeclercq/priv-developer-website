import { useEffect, useState, type FormEvent, type ReactNode } from 'react'
import { Link, useSearchParams } from 'react-router'
import { clearDataCache } from '../data/api.ts'
import { fetchAbout, saveAbout } from '../firebase/admin.ts'
import { localizePath, type Locale } from '../i18n/locale.ts'
import {
  aboutIcons,
  type About,
  type AboutCard,
  type AboutFact,
  type AboutIcon,
  type AboutLink,
} from '../types'
import { buttonClass, inputClass } from './styles.ts'
import { ErrorMessage, Field, Panel } from './ui.tsx'

/** Form state: every optional text as an (empty) string, converted on save. */
type CardForm = { title: string; text: string; linkLabel: string; linkTo: string }
type StepForm = CardForm & { when: string; place: string }
type HobbyForm = CardForm & { icon: AboutIcon }
type Form = {
  intro: string
  facts: AboutFact[]
  strengths: CardForm[]
  journey: StepForm[]
  beyondCode: HobbyForm[]
}

const emptyCard: CardForm = { title: '', text: '', linkLabel: '', linkTo: '' }

function cardToForm(card: AboutCard): CardForm {
  return {
    title: card.title,
    text: card.text,
    linkLabel: card.link?.label ?? '',
    linkTo: card.link?.to ?? '',
  }
}

function toForm(about: About | undefined): Form {
  return {
    intro: about?.intro ?? '',
    facts: about?.facts ?? [],
    strengths: about?.strengths.map(cardToForm) ?? [],
    journey:
      about?.journey.map((s) => ({ ...cardToForm(s), when: s.when, place: s.place ?? '' })) ?? [],
    beyondCode: about?.beyondCode.map((h) => ({ ...cardToForm(h), icon: h.icon })) ?? [],
  }
}

// Firestore rejects undefined values, so empty optional fields are left out entirely.
// The link text used when the field is left empty, in the language being edited.
const defaultLinkLabel: Record<Locale, string> = { en: 'Read more', nl: 'Lees meer' }

function toLink(form: CardForm, lang: Locale): { link: AboutLink } | object {
  const to = form.linkTo.trim()
  return to ? { link: { label: form.linkLabel.trim() || defaultLinkLabel[lang], to } } : {}
}

function toAbout(form: Form, lang: Locale): About {
  const toCard = (card: CardForm): AboutCard => ({
    title: card.title.trim(),
    text: card.text.trim(),
    ...toLink(card, lang),
  })
  return {
    intro: form.intro.trim(),
    facts: form.facts
      .map((f) => ({ label: f.label.trim(), value: f.value.trim() }))
      .filter((f) => f.label && f.value),
    strengths: form.strengths.map(toCard),
    journey: form.journey.map((s) => ({
      when: s.when.trim(),
      ...toCard(s),
      ...(s.place.trim() ? { place: s.place.trim() } : {}),
    })),
    beyondCode: form.beyondCode.map((h) => ({ icon: h.icon, ...toCard(h) })),
  }
}

function validate(form: Form): string | undefined {
  if (!form.intro.trim()) return 'Write an introduction.'
  const sections: [string, CardForm[]][] = [
    ['What I bring', form.strengths],
    ['My journey', form.journey],
    ['Beyond code', form.beyondCode],
  ]
  for (const [name, items] of sections) {
    for (const [i, item] of items.entries()) {
      if (!item.title.trim()) return `${name}, item ${i + 1}: give it a title.`
      const to = item.linkTo.trim()
      if (to && !/^(\/|https:\/\/)./.test(to))
        return `${name}, item ${i + 1}: the link must start with / (a page on this site) or https://.`
    }
  }
  if (form.journey.some((s) => !s.when.trim())) return 'My journey: every step needs a "When".'
}

type ListProps<T> = {
  items: T[]
  onChange: (items: T[]) => void
  newItem: T
  noun: string
  render: (item: T, update: (changes: Partial<T>) => void) => ReactNode
}

/** A list of editable items with up / down / remove buttons and an "add" button. */
function ItemList<T>({ items, onChange, newItem, noun, render }: ListProps<T>) {
  function move(index: number, step: -1 | 1) {
    const next = [...items]
    ;[next[index], next[index + step]] = [next[index + step], next[index]]
    onChange(next)
  }

  return (
    <>
      {items.map((item, index) => (
        <div key={index} className="border-line flex flex-col gap-3 rounded-xl border p-4">
          {render(item, (changes) =>
            onChange(items.map((it, i) => (i === index ? { ...it, ...changes } : it))),
          )}
          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              className={buttonClass()}
              disabled={index === 0}
              onClick={() => move(index, -1)}
              aria-label={`Move ${noun} ${index + 1} up`}
            >
              ↑ Up
            </button>
            <button
              type="button"
              className={buttonClass()}
              disabled={index === items.length - 1}
              onClick={() => move(index, 1)}
              aria-label={`Move ${noun} ${index + 1} down`}
            >
              ↓ Down
            </button>
            <button
              type="button"
              className={buttonClass('danger')}
              onClick={() => onChange(items.filter((_, i) => i !== index))}
              aria-label={`Remove ${noun} ${index + 1}`}
            >
              Remove
            </button>
          </div>
        </div>
      ))}
      <button
        type="button"
        className={`${buttonClass()} self-start`}
        onClick={() => onChange([...items, newItem])}
      >
        + Add {noun}
      </button>
    </>
  )
}

/** Title, text and optional link: shared by every kind of card. */
function CardFields({
  item,
  update,
}: {
  item: CardForm
  update: (changes: Partial<CardForm>) => void
}) {
  return (
    <>
      <Field label="Title *">
        <input
          className={inputClass}
          value={item.title}
          onChange={(e) => update({ title: e.target.value })}
        />
      </Field>
      <Field label="Text">
        <textarea
          className={`${inputClass} min-h-24`}
          value={item.text}
          onChange={(e) => update({ text: e.target.value })}
        />
      </Field>
      <div className="flex flex-wrap gap-3">
        <Field label="Link text" className="flex-[1_1_180px]">
          <input
            className={inputClass}
            placeholder="Read more"
            value={item.linkLabel}
            onChange={(e) => update({ linkLabel: e.target.value })}
          />
        </Field>
        <Field
          label="Link to"
          hint="Optional. A page on this site (/projects/…) or https://…"
          className="flex-[2_1_260px]"
        >
          <input
            className={inputClass}
            placeholder="/projects/…"
            value={item.linkTo}
            onChange={(e) => update({ linkTo: e.target.value })}
          />
        </Field>
      </div>
    </>
  )
}

const languages: { locale: Locale; name: string }[] = [
  { locale: 'en', name: 'English' },
  { locale: 'nl', name: 'Dutch' },
]

export default function AboutEditor() {
  // Which version is being edited: /admin/about (English) or /admin/about?lang=nl (Dutch).
  const [searchParams, setSearchParams] = useSearchParams()
  const lang: Locale = searchParams.get('lang') === 'nl' ? 'nl' : 'en'

  const [form, setForm] = useState<Form>()
  // True when the Dutch version doesn't exist yet and the form starts from the English text.
  const [copiedFromEnglish, setCopiedFromEnglish] = useState(false)
  const [dirty, setDirty] = useState(false)
  const [saving, setSaving] = useState(false)
  const [saved, setSaved] = useState(false)
  const [error, setError] = useState<string>()

  useEffect(() => {
    async function load() {
      setForm(undefined)
      setError(undefined)
      setSaved(false)
      setDirty(false)
      try {
        const about = await fetchAbout(lang)
        const fallback = !about && lang === 'nl' ? await fetchAbout('en') : undefined
        setCopiedFromEnglish(fallback !== undefined)
        setForm(toForm(about ?? fallback))
      } catch (err) {
        setError(`Could not load: ${String(err)}`)
      }
    }
    void load()
  }, [lang])

  function switchLanguage(locale: Locale) {
    if (locale === lang) return
    if (dirty && !window.confirm('You have unsaved changes. Switch language and lose them?')) return
    setSearchParams(locale === 'nl' ? { lang: 'nl' } : {})
  }

  const languageTabs = (
    <div role="group" aria-label="Language" className="flex flex-wrap gap-2">
      {languages.map(({ locale, name }) => (
        <button
          key={locale}
          type="button"
          aria-pressed={locale === lang}
          onClick={() => switchLanguage(locale)}
          className={buttonClass(locale === lang ? 'primary' : 'secondary')}
        >
          {name}
        </button>
      ))}
    </div>
  )

  if (!form) {
    return (
      <div className="flex flex-col gap-6">
        {languageTabs}
        {error ? <ErrorMessage>{error}</ErrorMessage> : <p className="text-slate-400">Loading…</p>}
      </div>
    )
  }

  function update(changes: Partial<Form>) {
    setSaved(false)
    setDirty(true)
    setForm((current) => (current ? { ...current, ...changes } : current))
  }

  async function handleSubmit(event: FormEvent) {
    event.preventDefault()
    const problem = validate(form!)
    if (problem) return setError(problem)
    setError(undefined)
    setSaving(true)
    try {
      await saveAbout(toAbout(form!, lang), lang)
      clearDataCache()
      setSaved(true)
      setDirty(false)
      setCopiedFromEnglish(false)
    } catch (err) {
      const code = (err as { code?: string }).code
      setError(
        code === 'permission-denied'
          ? 'Firestore refused the save. Are you still signed in as admin?'
          : `Could not save: ${String(err)}`,
      )
    } finally {
      setSaving(false)
    }
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-6" noValidate>
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <Link to="/admin" className="text-sm text-cyan-300 hover:text-cyan-200">
            ← All projects
          </Link>
          <h1 className="mt-2 text-3xl font-bold">About page</h1>
        </div>
        <Link to={localizePath('/about', lang)} className={buttonClass()}>
          View on site
        </Link>
      </div>
      {languageTabs}
      <p className="text-sm text-slate-400">
        Your name, role, location, photo, CV and links come from the profile (Firestore →{' '}
        <code className="text-cyan-200">profile/main</code>; its Dutch texts are in the{' '}
        <code className="text-cyan-200">nl</code> field).
        {lang === 'nl' &&
          ' This is the Dutch version, shown at /nl/about. Links to /projects/… automatically go to the Dutch page.'}
      </p>
      {copiedFromEnglish && (
        <p
          role="status"
          className="rounded-lg border border-fuchsia-400/40 bg-fuchsia-950/40 px-4 py-3 text-sm text-fuchsia-100"
        >
          There is no Dutch version yet, so the form starts with the English text. Translate it and
          save; until then /nl/about shows the English page.
        </p>
      )}

      <Panel title="Introduction">
        <Field label="Introduction *" hint="Separate paragraphs with an empty line.">
          <textarea
            className={`${inputClass} min-h-40`}
            value={form.intro}
            onChange={(e) => update({ intro: e.target.value })}
          />
        </Field>
      </Panel>

      <Panel title="Quick facts">
        <p className="text-sm text-slate-400">
          Shown in the card next to the introduction, below “Based in”.
        </p>
        <ItemList
          items={form.facts}
          onChange={(facts) => update({ facts })}
          newItem={{ label: '', value: '' }}
          noun="fact"
          render={(fact, change) => (
            <div className="flex flex-wrap gap-3">
              <Field label="Label" className="flex-[1_1_160px]">
                <input
                  className={inputClass}
                  placeholder="Graduating"
                  value={fact.label}
                  onChange={(e) => change({ label: e.target.value })}
                />
              </Field>
              <Field label="Value" className="flex-[2_1_260px]">
                <input
                  className={inputClass}
                  placeholder="January 2027"
                  value={fact.value}
                  onChange={(e) => change({ value: e.target.value })}
                />
              </Field>
            </div>
          )}
        />
      </Panel>

      <Panel title="What I bring">
        <ItemList
          items={form.strengths}
          onChange={(strengths) => update({ strengths })}
          newItem={emptyCard}
          noun="strength"
          render={(item, change) => <CardFields item={item} update={change} />}
        />
      </Panel>

      <Panel title="My journey">
        <p className="text-sm text-slate-400">Newest first. The first step glows.</p>
        <ItemList
          items={form.journey}
          onChange={(journey) => update({ journey })}
          newItem={{ ...emptyCard, when: '', place: '' }}
          noun="step"
          render={(step, change) => (
            <>
              <div className="flex flex-wrap gap-3">
                <Field label="When *" className="flex-[1_1_180px]">
                  <input
                    className={inputClass}
                    placeholder="Sep 2026 – Jan 2027"
                    value={step.when}
                    onChange={(e) => change({ when: e.target.value })}
                  />
                </Field>
                <Field label="Place" className="flex-[2_1_260px]">
                  <input
                    className={inputClass}
                    placeholder="Company or school"
                    value={step.place}
                    onChange={(e) => change({ place: e.target.value })}
                  />
                </Field>
              </div>
              <CardFields item={step} update={change} />
            </>
          )}
        />
      </Panel>

      <Panel title="Beyond code">
        <ItemList
          items={form.beyondCode}
          onChange={(beyondCode) => update({ beyondCode })}
          newItem={{ ...emptyCard, icon: 'star' } satisfies HobbyForm}
          noun="interest"
          render={(item, change) => (
            <>
              <Field label="Icon" className="w-48">
                <select
                  className={inputClass}
                  value={item.icon}
                  onChange={(e) => change({ icon: e.target.value as AboutIcon })}
                >
                  {aboutIcons.map((icon) => (
                    <option key={icon} value={icon}>
                      {icon}
                    </option>
                  ))}
                </select>
              </Field>
              <CardFields item={item} update={change} />
            </>
          )}
        />
      </Panel>

      {error && <ErrorMessage>{error}</ErrorMessage>}
      {saved && (
        <p
          role="status"
          className="rounded-lg border border-emerald-400/40 bg-emerald-950/40 px-4 py-3 text-sm text-emerald-200"
        >
          Saved. The public site shows the change within a minute.
        </p>
      )}

      <div className="flex flex-wrap gap-3">
        <button type="submit" disabled={saving} className={buttonClass('primary')}>
          {saving ? 'Saving…' : 'Save changes'}
        </button>
        <Link to="/admin" className={buttonClass()}>
          Back
        </Link>
      </div>
    </form>
  )
}
