# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project

A single-page personal portfolio site (React + Vite) for Shivam Kumar Saraffa. Fresh Vite build, ported away from Create React App and deprecated packages — do not reintroduce CRA-style tooling.

## Commands

```bash
npm install
npm run dev       # Vite dev server
npm run build     # production build, outputs to build/ (not dist/ — see vite.config.js)
npm run preview   # preview the production build
npm run lint      # ESLint over the whole project
```

There is no test suite configured in this repo.

## Architecture

- **Single-page app, no router.** `src/App.jsx` renders one page as a fixed sequence of section components: `Navbar`, `Hero`, `Experience`, `Projects`, `Skills`, `Education`, `Contact`, `Footer`. Navigation is anchor-link scrolling (`#home`, `#experience`, etc.), not client-side routing — section `id`s in each component must match the `href`s in `Navbar.jsx`.
- **Each section is a self-contained component** in `src/components/`, typically owning its own local content data (arrays of links/projects/skills) inline at the top of the file rather than in a shared data/config module. When editing content (copy, links, project entries), find the relevant array inside that component file directly.
- **Styling is Tailwind CSS v4** via `@tailwindcss/vite` (no `tailwind.config.js` — v4 is configured through CSS). Design tokens (colors, fonts) are defined as an `@theme` block in `src/styles.css` using CSS custom properties (`--color-*`, `--font-*`), then referenced as Tailwind utility classes (e.g. `bg-surface-low`, `text-on-surface-variant`, `font-display`). Change the palette/typography by editing the `@theme` block, not by hardcoding hex values in components.
- **Animation** uses `framer-motion` throughout — the established pattern for section/element entrances is `initial={{ opacity: 0, y: 20 }}`, `whileInView={{ opacity: 1, y: 0 }}`, `viewport={{ once: true }}`. Follow this convention for new animated content rather than introducing a different animation library.
- **Icons** come from `lucide-react` (UI icons) and `react-icons/fa` (brand/social icons like GitHub/LinkedIn/Twitter) — both are already dependencies, don't add a third icon set.
- **Contact form** (`src/components/Contact.jsx`) sends mail client-side via `@emailjs/browser`, reading `VITE_EMAILJS_SERVICE_ID`, `VITE_EMAILJS_TEMPLATE_ID`, and `VITE_EMAILJS_PUBLIC_KEY` from Vite env vars (`.env.local`, gitignored). The component degrades gracefully (shows a "missing-config" status) if these are unset — preserve that behavior if touching this file.
- **Deployment** is to Vercel; `vercel.json` and `vite.config.js` both pin the build output directory to `build/` (Vite's default `dist/` is overridden) — keep these two in sync if changing the output path.
