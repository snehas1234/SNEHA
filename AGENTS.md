# AGENTS.md

## Stack & commands
- Vite 8 + React 19 + TypeScript (`~6.0.3`) SPA, Tailwind CSS v4 via `@tailwindcss/vite`, Motion, Lenis. ESM (`"type": "module"`). No test suite or CI configured.
- `npm run dev` — Vite dev server. `npm run build` — runs `tsc -b` (project refs: `tsconfig.app.json`, `tsconfig.node.json`) then `vite build`; treat this as the typecheck/build verification. `npm run lint` — ESLint flat config over `**/*.{ts,tsx}` (`dist` ignored). `npm run preview` — serve production build.

## Architecture & content model
- Single-page app: `src/main.tsx` mounts `App.tsx`, which composes sections in order `Home, About, Journey, Skills, Projects, Contact` inside shared layout (`Header`/`Footer`) and enables smooth scrolling with `useLenis()`.
- Site content is primarily data-driven in `src/data/` (`personal.ts`, `education.ts`, `experience.ts`, `skills.ts`, `projects.ts`) typed by `src/types/index.ts`; prefer editing data files over hardcoding copy in section components.
- `src/data/personal.ts` also defines nav links/socials and `sectionIds` used for active-section behavior—keep `navLinks`/`sectionIds` consistent with actual section ids in components.
- `projects` support optional `githubUrl`/`liveUrl` and a `visual` key (`sensor | vision | books | care`) rendered by `components/ui/ProjectArtwork`; update artwork/types if adding a new visual.

## Repo-specific quirks
- Theme is class-based on `<html>` (`dark`) with storage key `sneha-theme`; `index.html` contains an inline pre-paint script to avoid flash—keep it in sync with `src/hooks/useTheme.ts` if changing theme behavior.
- Contact form posts to Formspree via `VITE_FORMSPREE_ENDPOINT` (`.env.example`); without it the UI intentionally shows an error/email fallback. `.env` is gitignored—never commit secrets/endpoints you don’t intend to share.
- `public/resume.pdf` is served at `/resume.pdf`; replacing it with an updated CV is a content task, not code.
- `src/data/experience.ts`: only entries with non-empty `company` and `period` are exported as `publishedExperience`/rendered—placeholders stay hidden until filled.
- Global styling lives in `src/styles/index.css` (plus tokens/components there). Static assets live in `src/assets/` and `public/`.
- `README.md` documents personalization points and project structure; trust `package.json` scripts/config over prose if they diverge.
