# AGENTS.md

## Scope

React 19 + Vite micro-frontend host (`portfolio_host`) and co-located Vue 3 + Vuetify remote (`vue-remote/`), integrating the separately deployed Angular remote (`angular_remote`) via Module Federation.

## Architecture Rules

- Keep federated remote configs (`vite.config.ts`, `vue-remote/vite.config.ts`), shared singletons (`react`, `react-dom`), exposed entries (`vue_remote/RolesPanel`), and host type declarations (`src/types/remote.d.ts`) explicit and backward-compatible.
- Load federated remotes lazily inside host wrappers (`src/components/VueRolesPanel.tsx`, `src/components/AngularProjectsPanel.tsx`) with dedicated sibling container refs, fallback error UI with Retry recovery, Shadow DOM style isolation, `EN`/`DE` language sync, and clean unmount teardown across wrappers and `vue-remote/src/federation/roles-panel.ts`.
- Use `src/styles/design-tokens.css` (`--ds-*` variables) as the single source of truth for styling, and keep `vue-remote/src/styles/vuetify-theme.ts` aligned with those tokens.
- Keep the shared profile favicon (`public/favicon.ico` and `vue-remote/public/favicon.ico`) in sync with `src/assets/profile.png`.
- Never hardcode secrets, API keys, analytics measurement IDs, or environment-specific URLs/base paths; configure them via `VITE_*` variables (`VITE_BASE_PATH`, `VITE_VUE_REMOTE_ENTRY`, `VITE_VUE_REMOTE_VERSION`, `VITE_ANGULAR_REMOTE_ENTRY`, `VITE_GA_MEASUREMENT_ID`) and keep `.env.*.example` files updated (`VITE_*` values are public).
- Preserve the combined build and pre-deploy verification pipeline (`scripts/build-all.mjs`, `scripts/copy-remote.mjs` into `dist/vue-remote`, `scripts/verify-dist.mjs`) and `public/.nojekyll` required for GitHub Pages Module Federation assets.
- Keep unit tests (`src/__tests__/*.test.{ts,tsx}`) and integration tests (`src/__tests__/integration/*.integration.test.{ts,tsx}`) cleanly separated via `vitest.config.ts` and `vitest.integration.config.ts`.
- Never use the em dash (U+2014) in any UI text, comments, or documentation; use commas, colons, periods, or standard hyphens (`-`) instead.

## Verification

- Run `npm run validate` (`oxfmt --check`, `oxlint`, `eslint`, `tsc`, `vue-tsc`, unit tests across host and `vue-remote`, and host integration tests via `npm run test:integration`) before considering a task complete.
- Run `npm run test:all` (or `npm run test:unit` for host / `npm run test:unit --prefix vue-remote -- --run` for `vue-remote`) and `npm run test:integration` while iterating on tests, and `npm run build:all` when modifying Module Federation configs, build scripts, or remote interfaces.
- Summarize any changes to federated exports/contracts, design tokens, environment variables, or build configs.
