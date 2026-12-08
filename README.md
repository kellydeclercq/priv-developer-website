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
src/
  admin/       Admin pages at /admin: sign-in, project list, project form
  components/  Shared UI (Layout, Navbar, Footer, ...)
  data/        Data access (api.ts), sample data, formatting helpers
  firebase/    Firebase initialization and Firestore queries
  pages/       Public pages (Home, Projects, Skills, About, Contact)
  types/       Firestore document types
scripts/       seed.ts (sample data → Firestore), add-admin.ts (grant admin access)
tests/         Firestore security rules tests
```

## Firebase / Firestore

Content (profile, skills, projects) lives in Firestore. Without Firebase config in `.env.local`
the site uses the sample data in `src/data/mock.ts`, so it always runs.

| Command                            | What it does                                                         |
| ---------------------------------- | -------------------------------------------------------------------- |
| `yarn emulators`                   | Start a local Firestore emulator (UI at http://localhost:4000)       |
| `yarn seed:emulator`               | Copy the sample data into the running emulator                       |
| `yarn seed`                        | Copy the sample data into the real project (needs a service account) |
| `yarn admin:add <email>`           | Make a Google account an admin (sign in on `/admin` first)           |
| `yarn auth:domains [add <domain>]` | List or add domains allowed to use Google sign-in                    |
| `yarn test:rules`                  | Test `firestore.rules` against the emulator                          |
| `yarn deploy:rules`                | Deploy `firestore.rules` and indexes to Firebase                     |

**Work against the emulator:** set `VITE_USE_EMULATORS=true` in `.env.local`, run
`yarn emulators` in one terminal, `yarn seed:emulator` once, then `yarn dev`.

**Seed the real project:** download a service account key (Firebase console → Project settings →
Service accounts), save it **outside this repo**, add
`GOOGLE_APPLICATION_CREDENTIALS=/path/to/key.json` to `.env.local`, then run `yarn seed`.

**Security rules:** anyone can read the profile, skills and _published_ projects. Only admins
(users with a document in the `admins` collection) can write, and project writes must have a valid
shape. The `admins` collection can't be changed from the browser: use `yarn admin:add`. The Firebase
console and the scripts (Admin SDK) bypass the rules.

## Admin

Go to `/admin` and sign in with Google. There you can create, edit, publish/unpublish and delete
projects. The first time, the page tells you to run `yarn admin:add <your email>` once.

## Deploying

Import the repo in Vercel (it detects Vite automatically) and add the `VITE_FIREBASE_*`
variables from `.env.example` under Project settings → Environment Variables.
`vercel.json` rewrites all routes to `index.html` so deep links like `/projects/my-app` work.
