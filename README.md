# priv-developer-website

My developer portfolio and online CV: the projects I've built, the skills they taught me, and links to their GitHub repos.

## Stack

- [Vite](https://vite.dev) + React + TypeScript
- [Tailwind CSS](https://tailwindcss.com) v4
- [React Router](https://reactrouter.com)
- [Firebase](https://firebase.google.com): Firestore (content), Auth (admin sign-in), Storage (images, CV PDF)
- Hosted on [Vercel](https://vercel.com)

## Getting started

```bash
yarn install
cp .env.example .env.local   # fill in your Firebase web app config
yarn dev
```

## Scripts

| Command             | What it does                     |
| ------------------- | -------------------------------- |
| `yarn dev`          | Start the dev server             |
| `yarn build`        | Type-check and build to `dist/`  |
| `yarn preview`      | Serve the production build       |
| `yarn typecheck`    | Run the TypeScript compiler only |
| `yarn lint`         | Lint with oxlint                 |
| `yarn format`       | Format all files with Prettier   |
| `yarn format:check` | Check formatting (for CI)        |

## Project structure

```
api/           Vercel functions: content.ts serves the public content
src/
  admin/       Admin pages at /admin: sign-in, project list, project form, About editor
  components/  Shared UI (Layout, Navbar, Footer, ...)
  data/        Data access (api.ts), sample data, formatting helpers
  firebase/    Firebase initialization and Firestore queries
  pages/       Public pages (Home, Projects, Skills, About, Contact)
  types/       Firestore document types
tests/         Firestore security rules tests
```

## Firebase / Firestore

Content lives in Firestore: `profile/main` (name, links, location, `lookingFor`, ...),
`profile/about` (the About page text), `skills` and `projects`. Public pages don't talk to Firestore
directly: they fetch `/api/content`, a Vercel function (`api/content.ts`) that reads Firestore
on the server. Visitors only contact the site's own domain, so networks that block
`firestore.googleapis.com` (schools, companies, ad blockers) still see the content. Vercel's CDN
caches the answer for 60 seconds; after an admin edit the site skips that cache once.
`yarn dev` serves the same function (see `vite.config.ts`).

The admin pages (`/admin`) still use Firebase Auth and Firestore directly.

Without Firebase config in `.env.local` the site uses the sample data in `src/data/mock.ts`.

| Command             | What it does                                                   |
| ------------------- | -------------------------------------------------------------- |
| `yarn emulators`    | Start a local Firestore emulator (UI at http://localhost:4000) |
| `yarn test:rules`   | Test `firestore.rules` against the emulator                    |
| `yarn deploy:rules` | Deploy `firestore.rules` and indexes to Firebase               |

**Work against the emulator:** set `VITE_USE_EMULATORS=true` in `.env.local`, run
`yarn emulators` in one terminal, then `yarn dev`. The emulator starts empty: add test data in its UI.

**Security rules:** anyone can read the profile, skills and _published_ projects. Only admins
(users with a document in the `admins` collection) can write, and project writes must have a valid
shape. The `admins` collection can't be changed from the browser: add admins in the Firebase console
(document id = the user's UID). The Firebase console bypasses the rules.

## Languages

The site is in English (`/projects`) and Dutch (`/nl/projects`); the EN | NL switch in the navbar
opens the same page in the other language.

- **Interface text** (buttons, headings): `src/i18n/messages.ts`. TypeScript makes sure every
  English text has a Dutch one.
- **Content**: the Dutch texts sit next to the English ones in Firestore. Anything without a
  Dutch version shows the English text.
  - Projects: field `nl` (title, summary, description, whatILearned, imageAlts). Edit in
    `/admin` → project → "Dutch version".
  - About page: document `profile/about-nl`. Edit in `/admin/about` → Dutch.
  - Profile: field `nl` in `profile/main` (title, tagline, bio, location, lookingFor). Edit it in
    the Firebase console.
- **First upload**: `content/portfolio.nl.json` holds the Dutch translations.
  `yarn upload:dutch --dry-run` shows what would be written; `yarn upload:dutch` writes only the
  Dutch parts (needs `GOOGLE_APPLICATION_CREDENTIALS` in `.env.local`, like the old seed script).
  `yarn upload:dutch:emulator` does the same against the local emulator.

## Admin

Go to `/admin` and sign in with Google. There you can create, edit, publish/unpublish and delete
projects, and edit the About page (`/admin/about`). The profile (`profile/main`) is edited in the
Firebase console. A new account first needs an `admins/{uid}` document; the page shows the UID to use.

## Project screenshots

Screenshots live in the repo and are served from the site's own domain (never blocked by
school or company networks). One folder per project, named after its URL name (slug):

```
public/projects/nordictrails/cover.webp   → /projects/nordictrails/cover.webp
public/projects/nordictrails/2.webp
```

Commit and push the files, then add the paths and alt text to the project in `/admin` →
Screenshots. The first screenshot is the cover; up to 10 per project.

- Format: WebP (convert PNG/JPG at https://squoosh.app)
- Size: about 1600 px wide, preferably under 300 KB
- Animated demos: a short muted MP4 instead of a GIF

## Deploying

Import the repo in Vercel (it detects Vite automatically) and add the `VITE_FIREBASE_*`
variables from `.env.example` under Project settings → Environment Variables.
`vercel.json` rewrites all routes to `index.html` so deep links like `/projects/my-app` work.
