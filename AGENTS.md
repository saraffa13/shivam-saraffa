# Repository Guidelines

## Project Structure & Module Organization

This is a single-page React 19 portfolio built with Vite and Tailwind CSS v4. `src/main.jsx` mounts the app; `src/App.jsx` assembles the page in normal document flow. Section components live in `src/components/`, with their content arrays kept alongside the components. Keep navigation anchors in `Navbar.jsx` aligned with section IDs.

Use `src/assets/` for imported project images and `public/` for files served directly, including `resume.pdf` and favicons. Shared styles and theme tokens live in `src/styles.css`. Production output goes to `build/`, configured in both `vite.config.js` and `vercel.json`.

## Build, Test, and Development Commands

- `npm ci`: install dependencies from the committed lockfile.
- `npm run dev`: start the Vite development server.
- `npm run build`: create the production bundle in `build/`.
- `npm run preview`: serve the production build for local verification.
- `npm run lint`: run ESLint across the repository.

Keep the existing Vite tooling; do not reintroduce Create React App.

## Coding Style & Naming Conventions

Follow existing JavaScript ES modules: two-space indentation, single-quoted JavaScript strings, semicolons, and double-quoted JSX attributes. Use PascalCase component files and functions, such as `Projects.jsx`, and camelCase variables and handlers. Prefer functional components and hooks.

Use Tailwind utilities backed by the CSS theme tokens for colors and typography. Reuse `framer-motion` for animation, `lucide-react` for UI icons, and `react-icons/fa` for brand icons. ESLint enforces recommended JavaScript and React Hooks rules; no formatter is configured.

## Testing Guidelines

No automated test framework, test script, or coverage threshold is configured. Run lint and build checks before submitting changes. For UI changes, manually verify desktop and mobile layouts, anchor navigation, project expansion, resume downloads, and section scrolling. For contact changes, check validation and missing-configuration behavior. Document verification in the PR.

## Commit & Pull Request Guidelines

History uses short, descriptive messages such as `Add download link for resume in Hero component`; no strict commit prefix convention is established. Use imperative summaries and keep commits focused.

PRs should explain the change, link relevant issues, list validation results, and include screenshots for visual changes.

## Configuration & Security

Configure EmailJS in gitignored `.env.local` using `VITE_EMAILJS_SERVICE_ID`, `VITE_EMAILJS_TEMPLATE_ID`, and `VITE_EMAILJS_PUBLIC_KEY`. Vite exposes `VITE_*` values to browsers, so never put private credentials there. Preserve the contact form's missing-configuration fallback.
