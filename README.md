# Portfolio — Revananda Islami Pasha

Personal portfolio site with a dark Swiss Typographic style, built with SvelteKit, Svelte 5 (runes), TypeScript, and Tailwind CSS 4.

## Pages

- `/` — home: intro, selected work, and contact form
- `/about` — profile, experience, and tech stack
- `/work/[slug]` — project detail generated from `src/lib/data/projects.ts`

## Run locally

```sh
npm install
npm run dev
```

Other scripts: `npm run check`, `npm run lint`, `npm run build`, `npm run preview`.

## Where things live

- `src/routes` — pages and layout
- `src/lib/components` — reusable UI (sidebar, footer, home sections, development notice)
- `src/lib/data` — profile info and project data

The "work in progress" notice is controlled by `isDevelopmentMode` in `src/lib/data/config.ts`. Set it to `false` when the site is ready.
