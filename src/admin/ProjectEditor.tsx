import { useEffect, useState, type FormEvent } from 'react'
import { Link, useNavigate, useParams } from 'react-router'
import { clearDataCache } from '../data/api.ts'
import { statusLabel } from '../data/format.ts'
import {
  fetchAllProjects,
  fetchProject,
  saveProject,
  type ProjectInput,
} from '../firebase/admin.ts'
import { fetchSkills } from '../firebase/firestore.ts'
import type {
  Project,
  ProjectImage,
  ProjectStatus,
  ProjectTranslation,
  RepoLink,
  Skill,
} from '../types'
import { buttonClass, inputClass } from './styles.ts'
import { ErrorMessage, Field, Panel } from './ui.tsx'

/** A screenshot with its Dutch alt text next to it, so both move together. */
type FormImage = ProjectImage & { altNl: string }

/** The Dutch texts as the inputs hold them; empty fields fall back to English on the site. */
type DutchForm = {
  title: string
  summary: string
  problem: string
  built: string
  whatILearned: string
}

/** Form state: everything as the inputs hold it (strings), converted on save. */
type Form = {
  title: string
  slug: string
  summary: string
  problem: string
  built: string
  whatILearned: string
  skillIds: string[]
  repoUrls: RepoLink[]
  liveUrl: string
  images: FormImage[]
  status: ProjectStatus
  startDate: string
  endDate: string
  order: string
  featured: boolean
  published: boolean
  nl: DutchForm
}

const emptyDutch: DutchForm = { title: '', summary: '', problem: '', built: '', whatILearned: '' }

/** "Problem\n\nBuilt\n\nmore" → ['Problem', 'Built\n\nmore'] */
function splitDescription(description: string): [string, string] {
  const [problem = '', ...rest] = description.split('\n\n')
  return [problem, rest.join('\n\n')]
}

function joinDescription(problem: string, built: string): string {
  return [problem.trim(), built.trim()].filter(Boolean).join('\n\n')
}

function toLines(text: string): string[] {
  return text
    .split('\n')
    .map((line) => line.trim())
    .filter(Boolean)
}

/** Only the Dutch fields that are filled in; undefined when there are none. */
function toTranslation(nl: DutchForm, images: FormImage[]): ProjectTranslation | undefined {
  const translation: ProjectTranslation = {}
  if (nl.title.trim()) translation.title = nl.title.trim()
  if (nl.summary.trim()) translation.summary = nl.summary.trim()
  const description = joinDescription(nl.problem, nl.built)
  if (description) translation.description = description
  const whatILearned = toLines(nl.whatILearned)
  if (whatILearned.length > 0) translation.whatILearned = whatILearned
  const imageAlts = images.map((image) => image.altNl.trim())
  if (imageAlts.some(Boolean)) translation.imageAlts = imageAlts
  return Object.keys(translation).length > 0 ? translation : undefined
}

const SLUG_PATTERN = /^[a-z0-9]+(-[a-z0-9]+)*$/

function slugify(text: string): string {
  return text
    .toLowerCase()
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '') // strip accents
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
}

function emptyForm(order: number): Form {
  return {
    title: '',
    slug: '',
    summary: '',
    problem: '',
    built: '',
    whatILearned: '',
    skillIds: [],
    repoUrls: [{ label: 'GitHub repo', url: '' }],
    liveUrl: '',
    images: [],
    status: 'finished',
    startDate: '',
    endDate: '',
    order: String(order),
    featured: false,
    published: false,
    nl: emptyDutch,
  }
}

// The detail page shows the first paragraph as "The problem" and the rest as "What I built".
function toForm(p: Project): Form {
  const [problem, built] = splitDescription(p.description)
  const [nlProblem, nlBuilt] = splitDescription(p.nl?.description ?? '')
  return {
    title: p.title,
    slug: p.slug,
    summary: p.summary,
    problem,
    built,
    whatILearned: p.whatILearned.join('\n'),
    skillIds: p.skillIds,
    repoUrls: p.repoUrls.length > 0 ? p.repoUrls : [{ label: 'GitHub repo', url: '' }],
    liveUrl: p.liveUrl ?? '',
    images: p.images.map((image, i) => ({ ...image, altNl: p.nl?.imageAlts?.[i] ?? '' })),
    status: p.status,
    startDate: p.startDate,
    endDate: p.endDate ?? '',
    order: String(p.order),
    featured: p.featured,
    published: p.published,
    nl: {
      title: p.nl?.title ?? '',
      summary: p.nl?.summary ?? '',
      problem: nlProblem,
      built: nlBuilt,
      whatILearned: p.nl?.whatILearned?.join('\n') ?? '',
    },
  }
}

function toProject(form: Form): ProjectInput {
  const images = form.images.filter((image) => image.src.trim())
  return {
    title: form.title.trim(),
    slug: form.slug.trim(),
    summary: form.summary.trim(),
    description: joinDescription(form.problem, form.built),
    whatILearned: toLines(form.whatILearned),
    skillIds: form.skillIds,
    repoUrls: form.repoUrls
      .map((r) => ({ label: r.label.trim() || 'Repository', url: r.url.trim() }))
      .filter((r) => r.url),
    liveUrl: form.liveUrl.trim() || undefined,
    images: images.map((image) => ({ src: image.src.trim(), alt: image.alt.trim() })),
    status: form.status,
    startDate: form.startDate,
    endDate: form.endDate || undefined,
    order: Number(form.order) || 0,
    featured: form.featured,
    published: form.published,
    nl: toTranslation(form.nl, images),
  }
}

export default function ProjectEditor() {
  const { id } = useParams()
  const navigate = useNavigate()
  const isNew = !id

  const [form, setForm] = useState<Form>()
  const [skills, setSkills] = useState<Skill[]>([])
  const [otherSlugs, setOtherSlugs] = useState<string[]>([])
  const [slugEdited, setSlugEdited] = useState(!isNew)
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState<string>()

  useEffect(() => {
    async function load() {
      try {
        const [allSkills, all, project] = await Promise.all([
          fetchSkills(),
          fetchAllProjects(),
          id ? fetchProject(id) : Promise.resolve(undefined),
        ])
        if (id && !project) return setError('This project does not exist (anymore).')
        setSkills(allSkills.sort((a, b) => a.name.localeCompare(b.name)))
        setOtherSlugs(all.filter((p) => p.id !== id).map((p) => p.slug))
        setForm(project ? toForm(project) : emptyForm(Math.max(0, ...all.map((p) => p.order)) + 1))
      } catch (err) {
        setError(`Could not load: ${String(err)}`)
      }
    }
    void load()
  }, [id])

  if (!form) {
    return error ? <ErrorMessage>{error}</ErrorMessage> : <p className="text-slate-400">Loading…</p>
  }

  function update(changes: Partial<Form>) {
    setForm((current) => (current ? { ...current, ...changes } : current))
  }

  function updateRepo(index: number, changes: Partial<RepoLink>) {
    update({ repoUrls: form!.repoUrls.map((r, i) => (i === index ? { ...r, ...changes } : r)) })
  }

  function toggleSkill(skillId: string) {
    const selected = form!.skillIds.includes(skillId)
    update({
      skillIds: selected
        ? form!.skillIds.filter((s) => s !== skillId)
        : [...form!.skillIds, skillId],
    })
  }

  function validate(f: Form): string | undefined {
    if (!f.title.trim()) return 'Give the project a title.'
    if (!SLUG_PATTERN.test(f.slug))
      return 'The URL name may only contain a–z, 0–9 and single dashes.'
    if (otherSlugs.includes(f.slug)) return `Another project already uses the URL name "${f.slug}".`
    if (!f.startDate) return 'Choose a start month.'
    if (f.endDate && f.endDate < f.startDate) return 'The end month is before the start month.'
    const images = f.images.filter((image) => image.src.trim())
    if (images.length > 10) return 'A project can have at most 10 screenshots.'
    for (const [i, image] of images.entries()) {
      if (!/^(\/|https:\/\/)./.test(image.src.trim()))
        return `Screenshot ${i + 1}: the path must start with / (a file in public/) or https://.`
      if (!image.alt.trim()) return `Screenshot ${i + 1}: describe what it shows (alt text).`
    }
  }

  function updateDutch(changes: Partial<DutchForm>) {
    update({ nl: { ...form!.nl, ...changes } })
  }

  function updateImage(index: number, changes: Partial<FormImage>) {
    update({ images: form!.images.map((img, i) => (i === index ? { ...img, ...changes } : img)) })
  }

  /** Moves a screenshot up (-1) or down (+1); the first one is the cover. */
  function moveImage(index: number, step: -1 | 1) {
    const images = [...form!.images]
    ;[images[index], images[index + step]] = [images[index + step], images[index]]
    update({ images })
  }

  async function handleSubmit(event: FormEvent) {
    event.preventDefault()
    const problem = validate(form!)
    if (problem) return setError(problem)
    setError(undefined)
    setSaving(true)
    try {
      await saveProject(id, toProject(form!))
      clearDataCache()
      navigate('/admin')
    } catch (err) {
      const code = (err as { code?: string }).code
      setError(
        code === 'permission-denied'
          ? 'Firestore refused the save. Check the fields, or whether you are still signed in as admin.'
          : `Could not save: ${String(err)}`,
      )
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
          <h1 className="mt-2 text-3xl font-bold">
            {isNew ? 'New project' : form.title || 'Edit project'}
          </h1>
        </div>
        {!isNew && form.published && (
          <Link to={`/projects/${form.slug}`} className={buttonClass()}>
            View on site
          </Link>
        )}
      </div>

      <Panel title="Basics">
        <Field label="Title *">
          <input
            className={inputClass}
            value={form.title}
            maxLength={120}
            onChange={(e) =>
              update({
                title: e.target.value,
                ...(slugEdited ? {} : { slug: slugify(e.target.value) }),
              })
            }
          />
        </Field>
        <Field label="URL name *" hint={`The page will be at /projects/${form.slug || '…'}`}>
          <input
            className={inputClass}
            value={form.slug}
            onChange={(e) => {
              setSlugEdited(true)
              update({ slug: e.target.value.toLowerCase() })
            }}
          />
        </Field>
        <Field label="Summary" hint="One line: what it does and who it is for. Shown on the cards.">
          <input
            className={inputClass}
            value={form.summary}
            maxLength={300}
            onChange={(e) => update({ summary: e.target.value })}
          />
        </Field>
      </Panel>

      <Panel title="The story">
        <Field label="The problem" hint="Why did this project exist? Who had the problem?">
          <textarea
            className={`${inputClass} min-h-28`}
            value={form.problem}
            onChange={(e) => update({ problem: e.target.value })}
          />
        </Field>
        <Field
          label="What I built"
          hint="What the app does, your role, the interesting technical choices."
        >
          <textarea
            className={`${inputClass} min-h-28`}
            value={form.built}
            onChange={(e) => update({ built: e.target.value })}
          />
        </Field>
        <Field label="What I learned" hint="One lesson or skill per line.">
          <textarea
            className={`${inputClass} min-h-28`}
            value={form.whatILearned}
            onChange={(e) => update({ whatILearned: e.target.value })}
          />
        </Field>
      </Panel>

      <Panel title="Dutch version">
        <p className="text-sm text-slate-400">
          Shown at <code className="text-cyan-200">/nl/projects/{form.slug || '…'}</code>. Every
          field is optional: an empty one shows the English text. Translate the meaning, not word
          for word.
        </p>
        <Field label="Title (Dutch)" hint="Leave empty when the name stays the same.">
          <input
            className={inputClass}
            value={form.nl.title}
            maxLength={120}
            onChange={(e) => updateDutch({ title: e.target.value })}
          />
        </Field>
        <Field label="Summary (Dutch)">
          <input
            className={inputClass}
            value={form.nl.summary}
            maxLength={300}
            onChange={(e) => updateDutch({ summary: e.target.value })}
          />
        </Field>
        <Field label="The problem (Dutch)">
          <textarea
            className={`${inputClass} min-h-28`}
            value={form.nl.problem}
            onChange={(e) => updateDutch({ problem: e.target.value })}
          />
        </Field>
        <Field label="What I built (Dutch)">
          <textarea
            className={`${inputClass} min-h-28`}
            value={form.nl.built}
            onChange={(e) => updateDutch({ built: e.target.value })}
          />
        </Field>
        <Field label="What I learned (Dutch)" hint="One lesson or skill per line.">
          <textarea
            className={`${inputClass} min-h-28`}
            value={form.nl.whatILearned}
            onChange={(e) => updateDutch({ whatILearned: e.target.value })}
          />
        </Field>
      </Panel>

      <Panel title="Skills used">
        <fieldset className="flex flex-wrap gap-2">
          <legend className="sr-only">Skills used</legend>
          {skills.map((skill) => {
            const selected = form.skillIds.includes(skill.id)
            return (
              <label
                key={skill.id}
                className={`cursor-pointer rounded-full border px-3 py-1.5 text-sm transition-colors has-focus-visible:outline-2 has-focus-visible:outline-cyan-300 ${
                  selected
                    ? 'border-cyan-400 bg-cyan-950 text-cyan-100'
                    : 'border-line text-slate-300 hover:border-cyan-400/60'
                }`}
              >
                <input
                  type="checkbox"
                  className="sr-only"
                  checked={selected}
                  onChange={() => toggleSkill(skill.id)}
                />
                {selected ? '✓ ' : ''}
                {skill.name}
              </label>
            )
          })}
        </fieldset>
        {skills.length === 0 && (
          <p className="text-sm text-slate-400">No skills in Firestore yet.</p>
        )}
      </Panel>

      <Panel title="Links">
        {form.repoUrls.map((repo, index) => (
          <div key={index} className="flex flex-wrap items-end gap-3">
            <Field label="Repo label" className="flex-[1_1_160px]">
              <input
                className={inputClass}
                value={repo.label}
                onChange={(e) => updateRepo(index, { label: e.target.value })}
              />
            </Field>
            <Field label="Repo URL" className="flex-[3_1_280px]">
              <input
                type="url"
                className={inputClass}
                placeholder="https://github.com/kellydeclercq/…"
                value={repo.url}
                onChange={(e) => updateRepo(index, { url: e.target.value })}
              />
            </Field>
            <button
              type="button"
              className={buttonClass('danger')}
              aria-label={`Remove repo ${index + 1}`}
              onClick={() => update({ repoUrls: form.repoUrls.filter((_, i) => i !== index) })}
            >
              Remove
            </button>
          </div>
        ))}
        <button
          type="button"
          className={`${buttonClass()} self-start`}
          onClick={() => update({ repoUrls: [...form.repoUrls, { label: '', url: '' }] })}
        >
          + Add repo
        </button>
        <Field label="Live demo URL">
          <input
            type="url"
            className={inputClass}
            placeholder="https://…"
            value={form.liveUrl}
            onChange={(e) => update({ liveUrl: e.target.value })}
          />
        </Field>
      </Panel>

      <Panel title="Screenshots">
        <p className="text-sm text-slate-400">
          Put the files in{' '}
          <code className="text-cyan-200">public/projects/{form.slug || '…'}/</code> and push them;
          fill in the path below, e.g.{' '}
          <code className="text-cyan-200">/projects/{form.slug || '…'}/cover.webp</code>. The first
          screenshot is the cover. Use WebP, about 1600 px wide, preferably under 300 KB.
        </p>
        {form.images.map((image, index) => (
          <div
            key={index}
            className="border-line flex flex-wrap items-start gap-4 rounded-xl border p-4"
          >
            <div className="bg-space-950 border-line flex aspect-[16/10] w-40 shrink-0 items-center justify-center overflow-hidden rounded-lg border text-xs text-slate-500">
              {image.src.trim() ? (
                <img src={image.src.trim()} alt="" className="size-full object-cover object-top" />
              ) : (
                'Preview'
              )}
            </div>
            <div className="flex min-w-0 flex-[1_1_260px] flex-col gap-3">
              <Field label={index === 0 ? 'Path (cover)' : 'Path'}>
                <input
                  className={inputClass}
                  placeholder={`/projects/${form.slug || 'my-project'}/${index === 0 ? 'cover' : index + 1}.webp`}
                  value={image.src}
                  onChange={(e) => updateImage(index, { src: e.target.value })}
                />
              </Field>
              <Field label="Alt text" hint="What the screenshot shows, for screen readers.">
                <input
                  className={inputClass}
                  maxLength={200}
                  value={image.alt}
                  onChange={(e) => updateImage(index, { alt: e.target.value })}
                />
              </Field>
              <Field label="Alt text (Dutch)" hint="Optional. Empty shows the English alt text.">
                <input
                  className={inputClass}
                  maxLength={200}
                  value={image.altNl}
                  onChange={(e) => updateImage(index, { altNl: e.target.value })}
                />
              </Field>
              <div className="flex flex-wrap gap-2">
                <button
                  type="button"
                  className={buttonClass()}
                  disabled={index === 0}
                  onClick={() => moveImage(index, -1)}
                  aria-label={`Move screenshot ${index + 1} up`}
                >
                  ↑ Up
                </button>
                <button
                  type="button"
                  className={buttonClass()}
                  disabled={index === form.images.length - 1}
                  onClick={() => moveImage(index, 1)}
                  aria-label={`Move screenshot ${index + 1} down`}
                >
                  ↓ Down
                </button>
                <button
                  type="button"
                  className={buttonClass('danger')}
                  onClick={() => update({ images: form.images.filter((_, i) => i !== index) })}
                  aria-label={`Remove screenshot ${index + 1}`}
                >
                  Remove
                </button>
              </div>
            </div>
          </div>
        ))}
        {form.images.length < 10 && (
          <button
            type="button"
            className={`${buttonClass()} self-start`}
            onClick={() => update({ images: [...form.images, { src: '', alt: '', altNl: '' }] })}
          >
            + Add screenshot
          </button>
        )}
      </Panel>

      <Panel title="Status and visibility">
        <div className="grid gap-5 sm:grid-cols-3">
          <Field label="Status">
            <select
              className={inputClass}
              value={form.status}
              onChange={(e) => update({ status: e.target.value as ProjectStatus })}
            >
              {Object.entries(statusLabel).map(([value, label]) => (
                <option key={value} value={value}>
                  {label}
                </option>
              ))}
            </select>
          </Field>
          <Field label="Start month *">
            <input
              type="month"
              placeholder="YYYY-MM"
              pattern="[0-9]{4}-[0-9]{2}"
              className={inputClass}
              value={form.startDate}
              onChange={(e) => update({ startDate: e.target.value })}
            />
          </Field>
          <Field label="End month" hint="Leave empty if ongoing.">
            <input
              type="month"
              placeholder="YYYY-MM"
              pattern="[0-9]{4}-[0-9]{2}"
              className={inputClass}
              value={form.endDate}
              onChange={(e) => update({ endDate: e.target.value })}
            />
          </Field>
        </div>
        <div className="flex flex-wrap items-end gap-6">
          <Field label="Order" hint="Lower numbers are shown first." className="w-32">
            <input
              type="number"
              className={inputClass}
              value={form.order}
              onChange={(e) => update({ order: e.target.value })}
            />
          </Field>
          <label className="flex min-h-11 items-center gap-3 text-sm text-slate-200 sm:pb-6">
            <input
              type="checkbox"
              className="size-5 accent-cyan-400"
              checked={form.featured}
              onChange={(e) => update({ featured: e.target.checked })}
            />
            Featured on the homepage
          </label>
          <label className="flex min-h-11 items-center gap-3 text-sm text-slate-200 sm:pb-6">
            <input
              type="checkbox"
              className="size-5 accent-cyan-400"
              checked={form.published}
              onChange={(e) => update({ published: e.target.checked })}
            />
            Published (visible to everyone)
          </label>
        </div>
      </Panel>

      {error && <ErrorMessage>{error}</ErrorMessage>}

      <div className="flex flex-wrap gap-3">
        <button type="submit" disabled={saving} className={buttonClass('primary')}>
          {saving ? 'Saving…' : isNew ? 'Create project' : 'Save changes'}
        </button>
        <Link to="/admin" className={buttonClass()}>
          Cancel
        </Link>
      </div>
    </form>
  )
}
