# sito-portfolio

Personal portfolio site (SSR/prerender via `src/entry-server.tsx`, Firebase Hosting).

## Hard rules (always)

- No Tailwind utility strings in TSX: semantic class names in a sibling `styles.css` (`@apply`), `@import`ed from `src/shared/ui/styles/styles.css`; no CSS from TSX, no `@reference` there, no CSS-in-JS/modules. State via data attributes (`data-open`), runtime values as CSS vars in `style`.
- One component/hook per file (named export); helpers/constants/types in sibling `utils.ts`/`constants.ts`/`types.ts`; public API via `index.ts`; imports via `@/` alias.
- Dependency direction `app -> features -> shared, lang`; `shared/` never imports features/app/lang (text via props); features use each other's `index.ts` only.
- Routes only from `shared/config/routes.ts`; section ids from `shared/config/site.ts`; env read only in `src/shared/config/`.
- i18n: English is source of truth; use `useTranslation` from `@/features/i18n`; shared UI receives text via props. Prerendered code must render same on server and first client render (window/document/storage only in effects).
- Moves first, improvements second: never mix a file move with a visual change.
- Before finishing: `pnpm format && pnpm lint && pnpm build` (zero lint warnings). CI deploys on push to `master`.

## On-demand docs

- `ARCHITECTURE_RULES.md`: MUST read before any code change that adds/moves files or touches providers, routing, i18n or tooling (folder structure, "where does a component go").
- `STYLE_GUIDE.md`: MUST read before any CSS/styling change or new component styles.
- `AGENTS.md`: mostly duplicated above; read only if unsure about `@sito/ui` layering.

## Stack

- React 19.2, TypeScript 7, Vite 8, React Router 7, i18next 25 / react-i18next 15
- Tailwind CSS 4 + `@sito/ui` 0.12 (imported into `components.sito-ui` sub-layer)
- oxlint (type-aware), Prettier 3, husky; pnpm 10, Node ^22.13
- Toolchain mirrors `../apps/wallet`: copy versions/config shape from there when upgrading

## Commands

- Dev: `pnpm dev`; build: `pnpm build 2>&1 | tail -40` (`tsc -b && vite build`)
- Lint: `pnpm lint 2>&1 | tail -40`; fix: `pnpm lint:fix`; format: `pnpm format` (run BEFORE `git add`: pre-commit formats after staging) / `pnpm format:check`
- Tests: none configured
- Deploy: `pnpm deploy` (`firebase deploy --only hosting:sito-portfolio`)
- Push and open PRs with `gh1` (account `sito8943`), not `gh`.

## Structure

- `src/app` composition/routes; `src/main.tsx`, `src/entry-server.tsx`
- `src/features/i18n`; `src/shared/{config,hooks,ui,utils}`; `src/lang` translations; `src/assets`
- `src/shared/ui/styles/components.css` component styles; `variables.css` tokens/breakpoints
- `plugins/` Vite plugins (`inlineCss`, `langPages`, `preloads`); `public` static assets

## Conventions

- Reuse `@sito/ui`; its hover/`:active` rules only match `:enabled` buttons; anchors styled as buttons use `a.sito-ui-button` rules in `components.css`.
- Do not move `@sito/ui` import out of `components.sito-ui` (specificity battles).
- Tailwind `scale-*` sets CSS `scale`, not `transform`: elements with own transition must list `scale` too.
- Unlayered global CSS beats Tailwind utilities; keep element defaults in `@layer base`.
- Breakpoints desktop-first (`md:` = max 767px), via `@custom-variant` in `variables.css`.

## Don't read

- `node_modules`, `dist`, `.firebase`, `pnpm-lock.yaml`, `public/~partytown`
