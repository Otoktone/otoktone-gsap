# Repository Guidelines

## Project Structure & Module Organization

This repository is a Next.js App Router portfolio site. Route pages live in `src/app` (`page.tsx`, `profil/`, `portfolio/`, `mentions/`, `accessibilite/`, and `contact/`). Shared UI is under `src/app/components`; route-specific components sit beside their page in `components/`. Keep styles in colocated `*.module.scss` files, global styles and variables in `src/app/styles/`, and shared animation/text helpers in `src/app/utils/`. Place images, icons, and other static assets in `public/` and reference them by URL from the site root.

## Design System Compliance

- `AGENTS.md` defines the project workflow, technical conventions, and repository-specific precautions. `DESIGN_SYSTEM.md` documents design decisions, components, styles, animations, and visual behavior.
- Every new implementation and modification must respect both documents.
- Before changing an existing element, consult the relevant decisions in `DESIGN_SYSTEM.md`.
- Add durable design decisions to `DESIGN_SYSTEM.md` when relevant.
- If the documents conflict or leave an important ambiguity, do not decide arbitrarily; report the issue before proceeding with the affected change.

## Build, Test, and Development Commands

- `npm install` installs dependencies.
- `npm run dev` starts the local Next.js development server with Turbopack (normally at `http://localhost:3000`).
- `npm run build` creates the production build; use this to catch build-time and type errors.
- `npm start` serves the production build after building.
- `npm run lint` runs the configured Next.js lint command.

There is currently no dedicated test suite or test script. For changes without a relevant test, run the build and lint commands when practical.

## Coding Style & Naming Conventions

Follow `.prettierrc`: four spaces, spaces rather than tabs, semicolons, single-quoted strings, and ES5 trailing commas. Use TypeScript/TSX for application code. Name React components and component files in PascalCase (for example, `HeroPortfolio.tsx`); use camelCase for helpers and data modules (for example, `textUtils.tsx`, `projectsData.tsx`). Keep styles in matching `Component.module.scss` files and use the existing route and component organization rather than creating unrelated top-level folders.

### SCSS Conventions

- Use the Sass color variables defined in `src/app/styles/variables.scss` instead of hard-coded hex values in SCSS. In particular, use `$black` (`#040404`), `$dark` (`#1a1a1a`), and `$white` (`#ffffff`) instead of their literal hex equivalents. Use other existing color variables when they match the intended color. Apply this rule to new components and features as well as modifications.
- Native Sass nesting is mandatory when creating or modifying SCSS. Nest descendant selectors and elements belonging to the same component inside their parent selector; use `&` for pseudo-classes and pseudo-elements (for example, `&:hover` and `&::before`). Nest media queries inside the relevant component selector when that improves readability. Before completing any task that creates or modifies SCSS, inspect the changed styles and verify that related selectors follow this convention. Do not mass-reformat existing files as part of unrelated work.

## Testing Guidelines

No unit or integration testing framework is configured, and no test files are present. Check visual changes in the relevant route using `npm run dev`, including responsive layouts and animation behavior where applicable. Before submitting, run `npm run build` and `npm run lint`; describe any command that could not be run.

## Commit & Pull Request Guidelines

Recent commits use short, lowercase, scoped subjects with a `front:` prefix, such as `front: optimize seo` or `front: add noopener noreferrer to link`. Follow that pattern: `front: <concise imperative summary>`. Pull requests should explain the user-visible change, list validation performed, link related issues when available, and include screenshots for visual changes. Call out affected routes and any asset or animation changes.

## Security & Configuration

Do not commit secrets, local environment files, generated build output, or dependency directories. Keep public-facing metadata and links accurate, and apply safe link attributes when opening external destinations in a new tab.
