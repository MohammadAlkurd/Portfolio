# Mohammed Kord — Portfolio

Personal portfolio for Mohammed Kord, a Computer Engineering student at Palestine Polytechnic University. It is a static single-page application built with React, TypeScript, and Vite, and deployed to GitHub Pages with GitHub Actions.

## Implementation note

This portfolio was built primarily by AI coding tools, starting from an online template. Mohammed provided the content, requirements, and direction, then reviewed and iterated on the generated result; he did not hand-write most of the frontend implementation.

## Local development

```bash
npm install
npm run dev
```

Vite prints the local development URL in the terminal.

## Checks and production build

```bash
npm run lint
npm run typecheck
npm run build
npm run preview
```

- `lint` runs ESLint.
- `typecheck` runs TypeScript without emitting files.
- `build` typechecks the app and creates the production bundle in `dist/`.
- `preview` serves the production build locally.

## Editing portfolio content

Identity details, navigation items, hero copy, skills, projects, education, contact links, and footer text all live in **`src/data/content.ts`**.

Update the typed `content` object there instead of editing markup throughout the app. TypeScript validates the shape of the data, including optional project fields such as `repo`, `demo`, `featured`, and `genre`.

Projects use the `kind` field to control grouping:

- `kind: 'code'` appears under **Code projects**.
- `kind: 'game'` appears under **Playable games**.

The resume button points to `public/mohammed-kord-cv.pdf` through the configured GitHub Pages URL. Replacing that PDF with the same filename updates the downloadable resume without changing code.

## Project structure

- `index.html` — HTML shell, metadata, initial theme bootstrap, and React mount point
- `src/main.tsx` — React root setup
- `src/App.tsx` — page layout, navigation state, theme toggle, and rendering logic
- `src/data/content.ts` — typed portfolio content and content interfaces
- `src/styles.css` — theme tokens, responsive layout, accessibility styles, and visual design
- `public/` — static assets copied into the production build
- `.github/workflows/deploy.yml` — GitHub Pages deployment pipeline

## Styling approach

Tailwind CSS is installed and processed through PostCSS, but most of the design is implemented with handwritten semantic CSS classes and CSS custom properties in `src/styles.css`. The light/dark theme is controlled by the `data-theme` attribute on the root HTML element.

The stylesheet includes responsive grid/flex layouts, fluid typography, keyboard focus styles, reduced-motion handling, and mobile navigation behavior.

## Deployment

The repository includes a GitHub Actions workflow at `.github/workflows/deploy.yml`. On every push to `main`, it:

1. checks out the repository;
2. installs dependencies with `npm ci`;
3. runs the production build;
4. uploads `dist/` as a GitHub Pages artifact;
5. deploys it to GitHub Pages.

The Vite base path is configured in `vite.config.ts` for:

`https://mohammadalkurd.github.io/Portfolio/`

If Pages is not enabled automatically, use **Settings → Pages → Build and deployment → GitHub Actions**.
