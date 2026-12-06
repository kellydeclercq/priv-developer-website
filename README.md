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
  admin/       Private admin panel (lazy-loaded at /admin)
  components/  Shared UI (Layout, Navbar, Footer, ...)
  firebase/    Firebase initialization
  pages/       Public pages (Home, Projects, Skills, About, Contact)
  types/       Firestore document types
```

## Deploying

Import the repo in Vercel (it detects Vite automatically) and add the `VITE_FIREBASE_*`
variables from `.env.example` under Project settings → Environment Variables.
`vercel.json` rewrites all routes to `index.html` so deep links like `/projects/my-app` work.
