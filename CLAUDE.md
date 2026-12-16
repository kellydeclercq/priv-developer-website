# CLAUDE.md

Personal developer portfolio / online CV for Kelly De Clercq. The audience is **recruiters**: they
should quickly see who Kelly is, the projects, what each taught, the skills and how to get in touch.
Setup, scripts, structure and deployment are in `README.md`; read it first.

## Stack in one breath

Vite + React 19 + TypeScript, Tailwind v4 (tokens in `src/index.css` `@theme`), React Router 8
(data router: loaders in `src/loaders.ts`, routes in `src/router.tsx`). Firestore + Firebase Auth.
Hosted on Vercel (`vercel.json`, Node 24): live at https://kellydeclercq-dev.vercel.app, deploys on
every push to `main`. Package manager: **yarn** (never npm).

## How content flows

- Public pages never talk to Firestore: they fetch `/api/content` (`api/content.ts`, a Vercel
  function), because school and company networks block Google's database domain. Keep it that way.
- Firestore: `profile/main` (profile, `lookingFor`, location), `profile/about` (About page),
  `profile/about-nl` (Dutch About page), `skills`, `projects` (public only when
  `published == true`). Types: `src/types/index.ts`.
- Dutch source texts are in `content/portfolio.nl.json`; `yarn upload:dutch` writes them to
  Firestore (only the Dutch parts).
- The admin (`/admin`, lazy-loaded) edits projects and the About page. The profile is edited in the
  Firebase console; no admin page for it is wanted.
- Without Firebase env vars the site uses `src/data/mock.ts`; keep it in sync with the real shape.
- Project screenshots live in `public/projects/<slug>/` (WebP); the first image is the cover.
- `firestore.rules` is tested by `yarn test:rules`; deploy with `yarn deploy:rules`.

## Before you finish a change

`yarn format && yarn typecheck && yarn lint && yarn build`. For UI changes, check desktop **and**
phone width (~390 px): no horizontal overflow, tap targets big enough (`pointer-coarse:` variants).

## Preferences

- **Two languages:** English at `/…`, Dutch at `/nl/…`. Keep them separate: no Dutch words on
  English pages and no English UI text on Dutch pages (tech terms are fine). Dutch is written for
  Flemish readers, idiomatic, never word for word. UI text: `src/i18n/messages.ts` (both
  languages, same keys). Content: `nl` fields on `profile/main` and projects, plus
  `profile/about-nl`; missing Dutch falls back to English. Use `Link`/`NavLink` from
  `src/i18n/links.tsx` on public pages so links stay in the visitor's language.
- Design: dark neon space vibe (space-950 background, cyan and fuchsia glows, starfield). Reuse the
  existing components (`ButtonLink`, `ExternalLink`, `SkillChip`, `ContactCta`, admin `ui.tsx`).
- Mobile-friendly first; accessible markup (semantic HTML, alt text, focus states).
- Don't invent facts about Kelly. When content is missing, ask.
- Instructions for consoles (Firebase, Vercel) must match the real UI; if unsure, say so or use an API.
- **Ask before committing or pushing.** Commit messages are short and in English.

## Confidential

The Volvo Cars internship project is internal and not yet public. Never use its internal product
name, and don't name internal Volvo systems. Refer to it only as the real-time punches dashboard
for Volvo Cars (`/projects/volvo-punches-dashboard`).

## Secrets

`.env.local` (gitignored) holds the Firebase web config and a path to a service-account key. Never
commit either, and never print the key. Cloud sessions don't have them: they can change code, not
Firestore data.
