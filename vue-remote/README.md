# vue-remote

Vue 3 + Vuetify 4 Module Federation remote (`vue_remote`) exposing `./RolesPanel` for the `ajingopi-portfolio` React host.

## Architecture

- **Federated entry**: `src/federation/roles-panel.ts` mounts `RolesPanel.vue` inside an isolated Shadow DOM root, creates a fresh Vuetify instance per mount, injects shared `--ds-*` tokens from `../src/styles/design-tokens.css` plus Vuetify and subset MDI styles, syncs `EN`/`DE` updates, and cleans up styles and media listeners on `unmount()`.
- **Theme alignment**: `src/styles/vuetify-theme.ts` mirrors the host light/dark palette tokens.
- **Environment variables**: `VITE_BASE_PATH` defaults to `/` in development and `/ajingopi-portfolio/vue-remote/` in production (see `.env.development.example` and `.env.production.example`).

## Scripts

```sh
npm install
npm run dev           # Local dev server on http://localhost:5174
npm run format:check  # Check formatting with oxfmt
npm run lint          # Run oxlint and eslint
npm run type-check    # Run vue-tsc
npm run test:unit -- --run  # Run Vitest unit and federation tests
npm run build         # Run prebuild validation and build remoteEntry.js
```
