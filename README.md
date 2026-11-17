# Sneha S. — Personal Portfolio

An editorial-style personal developer portfolio built with React, TypeScript, Vite, Tailwind CSS v4, and Motion for React.

## Run locally

```bash
npm install
npm run dev
```

Production build:

```bash
npm run build
npm run preview
```

## Project structure

```text
src/
  assets/           Portrait and project images
  components/
    common/         Section headings, reveal wrapper, typewriter
    layout/         Header and footer
    sections/       Home, About, Journey, Skills, Projects, Contact
    ui/             Buttons, social links, theme toggle, project artwork
  data/             Editable content (personal details, education, experience, skills, projects)
  hooks/            Theme, active section, Lenis smooth scrolling
  styles/           Tailwind entry point, design tokens, component styles
  types/            Shared TypeScript interfaces
public/
  resume.pdf        CV served at /resume.pdf (included)
```

## Personalise

- **Portrait:** replace `src/assets/portrait.jpg` (used in the hero and About sections). The hero crops it to a 4:5 arch — adjust `object-position` in `src/styles/index.css` if the framing needs to shift.
- **Resume:** replace `public/resume.pdf` with an updated CV. The Download CV button already points to `/resume.pdf`.
- **GitHub / Instagram:** add the URLs in `src/data/personal.ts`. Empty links render as inactive social buttons.
- **Project links:** add `githubUrl` and/or `liveUrl` in `src/data/projects.ts`.
- **Full stack internship:** fill in the second entry in `src/data/experience.ts` (company, dates, responsibilities). It is hidden until published.
- **Project artwork:** the four project cards use original inline SVG artwork. Replace `ProjectArtwork` with real screenshots when available.

## Contact form

The form posts to Formspree and does not show a success state unless Formspree confirms delivery.

1. Create a form at [formspree.io](https://formspree.io).
2. Copy `.env.example` to `.env`.
3. Set `VITE_FORMSPREE_ENDPOINT` to your form endpoint, for example `https://formspree.io/f/abcdwxyz`.
4. Restart the dev server.

Without an endpoint, the form shows an honest error and an email fallback.

## Theme

Light and dark themes are class-based, persisted in `localStorage`, and initialised before paint to avoid a flash of the wrong theme. Theme transitions respect `prefers-reduced-motion`.
