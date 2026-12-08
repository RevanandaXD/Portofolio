# Portfolio — Revananda Islami Pasha

Personal portfolio website built with a dark Swiss Typographic aesthetic, powered by **SvelteKit**, **Svelte 5 (Runes)**, **TypeScript**, and **Tailwind CSS 4**.

## Features

- **Bilingual Support (ID / EN)**: Instant language toggle in the sidebar with `localStorage` persistence.
- **Projects & Case Studies**: Selected projects with detailed breakdowns, deliverables, highlights, and live demo / GitHub links.
- **GitHub Activity**: Live GitHub contribution graph and stats fetched via server-side API.
- **Tech Stack & Certifications**: Categorized tools/technologies and verified learning credentials.
- **Downloadable CV**: Direct CV/Resume download from the hero section and sidebar.

## Pages

- `/` — Landing page (Hero, About, Selected Projects, Tech Stack, GitHub Activity, Certificates, Contact)
- `/project` — Full list of projects
- `/project/[slug]` — Project detail page generated from `src/lib/data/projects.ts`

## Getting Started

```sh
npm install
npm run dev
```

### Other Scripts

- `npm run check` — Run `svelte-check` for TypeScript and Svelte diagnostics
- `npm run lint` — Run Prettier & ESLint checks
- `npm run build` — Build for production
- `npm run preview` — Preview the production build locally

## Project Structure

- `src/routes` — Pages, layouts, and server endpoints
- `src/lib/components` — Reusable UI components (sidebar, footer, landing sections, charts)
- `src/lib/data` — Profile configuration, projects, certificates, and GitHub data types
- `src/lib/i18n.svelte.ts` — Bilingual (`id` / `en`) store and translations
- `src/lib/cv` — Resume / CV PDF asset
