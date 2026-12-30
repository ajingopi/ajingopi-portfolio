# AGENTS.md

## Scope

React 19 + Vite micro-frontend host (`portfolio_host`) and co-located Vue 3 + Vuetify remote (`vue-remote/`), integrating the separately deployed Angular remote (`angular_remote`) via Module Federation.

## Architecture Rules

- Keep federated remote configs (`vite.config.ts`, `vue-remote/vite.config.ts`), shared singletons (`react`, `react-dom`), exposed entries (`vue_remote/RolesPanel`), and host type declarations (`src/types/remote.d.ts`) explicit and backward-compatible.
- Preserve Shadow DOM style isolation and clean mount, `EN`/`DE` language sync, and unmount cleanup across host wrappers (`src/components/VueRolesPanel.tsx`, `src/components/AngularProjectsPanel.tsx`) and `vue-remote/src/federation/roles-panel.ts`.
- Use `src/styles/design-tokens.css` (`--ds-*` variables) as the single source of truth for styling, and keep `vue-remote/src/styles/vuetify-theme.ts` aligned with those tokens.
- Never hardcode secrets, API keys, or environment-specific URLs/base paths; configure them via `VITE_*` variables (`VITE_BASE_PATH`, `VITE_VUE_REMOTE_ENTRY`, `VITE_VUE_REMOTE_VERSION`, `VITE_ANGULAR_REMOTE_ENTRY`) and keep `.env.*.example` files updated (`VITE_*` values are public).
- Preserve the combined build and pre-deploy verification pipeline (`scripts/build-all.mjs`, `scripts/copy-remote.mjs` into `dist/vue-remote`, `scripts/verify-dist.mjs`) and `public/.nojekyll` required for GitHub Pages Module Federation assets.
- Never use the em dash (U+2014) in any UI text, comments, or documentation; use commas, colons, periods, or standard hyphens (`-`) instead.

## Verification

- Run `npm run validate` (`oxfmt --check`, `oxlint`, `eslint`, `tsc`, `vue-tsc`, and unit tests across host and `vue-remote`) before considering a task complete.
- Run `npm run test:all` (or `npm run test:unit` for host / `npm run test:unit --prefix vue-remote -- --run` for `vue-remote`) while iterating on tests, and `npm run build:all` when modifying Module Federation configs, build scripts, or remote interfaces.
- Summarize any changes to federated exports/contracts, design tokens, environment variables, or build configs.
