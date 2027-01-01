# React Host + Vue and Angular Remotes

This portfolio uses a React host with Vue and Angular remotes through Module
Federation. The host and Vue remote are in this repository; the Angular remote
is maintained separately in `https://github.com/ajingopi/angular-remote` and deployed separately.
Husky hooks and GitHub Actions run formatting, lint, type checks, unit tests, and integration tests to maintain code quality.

## Shared design system

`src/styles/design-tokens.css` is the canonical source for typography, colors,
surfaces, borders, focus rings, card radii, shadows, and interaction timing.
The host imports it from `src/index.css`; the Vue remote imports the same file
into its federated Shadow DOM and its standalone app. Vuetify's theme palette
is defined in `vue-remote/src/styles/vuetify-theme.ts` to match those tokens.

New remotes should consume these `--ds-*` variables rather than introducing
their own font, color, hover, or focus values.

## How to run locally

All three apps must be available locally: the host on port 5173, Vue on 5174,
and the Angular remote on 4201. The Angular app must be built and served as
static files; `ng serve` does not generate its Module Federation entry.

Vite only exposes variables prefixed with `VITE_`; these values are public and
must not contain secrets. Copy the development examples to local env files:

```
Copy  .env.development.example to .env.development.local
Copy vue-remote\.env.development.example to vue-remote\.env.development.local
```

The host uses `VITE_BASE_PATH`, `VITE_VUE_REMOTE_ENTRY`, `VITE_ANGULAR_REMOTE_ENTRY`,
and `VITE_GA_MEASUREMENT_ID` (initialized only in production builds); the Vue remote
uses `VITE_BASE_PATH`. Development uses `/` and the local remote servers. Production
settings are in `.env.production.example` and `vue-remote/.env.production.example`;
copy or merge those values into the corresponding `.env.production` files before building.
The Vue remote's env file belongs in `vue-remote/` because it is a separate Vite project.

Install dependencies once:

```
npm install
npm install --prefix vue-remote
```

In a terminal at `angular-remote`, build the remote and serve it with
CORS enabled:

```
npm install
npm run build
npm run serve:remote
```

In a second terminal at `ajingopi-portfolio`, start Vue:

```
npm run dev --prefix vue-remote
```

In a third terminal at the host repository root, start React:

```
npm run dev
```

Open `http://localhost:5173/`, then select **Roles** or **Projects**. Confirm
the Vue entry is reachable at `http://localhost:5174/remoteEntry.js` and the
Angular entry at `http://localhost:4201/remoteEntry.js`. The Angular server
command enables CORS for its federated JavaScript chunks.

## Build

```bash
npm run build:all
```

`npm run build:all` (via `scripts/build-all.mjs`) runs the full automated
production pipeline in order:

1. Builds `vue-remote` first (including its formatting, lint, type-check, and unit tests).
2. Computes a SHA-256 content hash of `vue-remote/dist/remoteEntry.js` and passes it as `VITE_VUE_REMOTE_VERSION` when building the React host, appending `?v=<hash>` to the production `vue_remote` entry URL. This prevents GitHub Pages' 10-minute `Cache-Control: max-age=600` cache from serving a stale `remoteEntry.js` that points to deleted chunks after a deployment.
3. Copies `vue-remote/dist` into `dist/vue-remote` (`scripts/copy-remote.mjs`).
4. Runs `npm run verify:dist` (`scripts/verify-dist.mjs`) to verify `.nojekyll`, `remoteEntry.js` exports, cache-busted host references, every referenced JS/CSS/font/icon asset on disk, and real local HTTP `200 OK` responses under `/ajingopi-portfolio/`.

For GitHub Pages, the host base is `/ajingopi-portfolio/` and the Vue remote
base is `/ajingopi-portfolio/vue-remote/`. The host's remote entry URL must
match the deployed Vue `remoteEntry.js`.

## Quality checks

- `npm run format` formats supported files; `npm run format:check` checks them
  without changing files.
- `npm run test:unit` runs host unit tests; `npm run test:all` runs unit tests
  for both the host and Vue remote.
- `npm run test:integration` runs the host integration test suite
  (`src/__tests__/integration/*.integration.test.{ts,tsx}`) using `vitest.integration.config.ts`.
- `npm run validate` runs formatting, lint, TypeScript checks, unit tests for
  both apps, and host integration tests.
- `npm run verify:dist` verifies the built `dist/` bundle graph and serves it
  locally to confirm zero 404s on host or Vue remote chunks.
- `npm run build`, `npm run build:vue`, and `npm run build:all` run validation
  before building. `npm run build:all` and `npm run deploy` automatically block
  deployment if `verify:dist` fails.
- Husky runs `npm run validate` before commits and pushes. The hooks are
  installed by `npm install`.
- GitHub Actions runs `npm run build:all` (validation, build, copy, and
  `verify:dist`) on pushes and pull requests to `main`. To block unvalidated
  changes from reaching `main`, require pull requests and the
  `Quality checks / validate-build` status check in branch protection, and
  restrict direct pushes in GitHub settings.

## Deploy

- Always deploy using `npm run deploy` (for GitHub Pages) or `npm run build:all`
  (for other static hosts). Do not deploy using `npm run build` alone, because
  that skips building `vue-remote`, computing `VITE_VUE_REMOTE_VERSION`, copying
  `dist/vue-remote`, and running `verify:dist`.
- For GitHub Pages:
  - Run `npm run deploy` (runs `npm run build:all` including `verify:dist`, then publishes `dist/` with `gh-pages -d dist --dotfiles` to https://ajingopi.github.io/ajingopi-portfolio/).
  - `.nojekyll` is included so GitHub Pages serves underscore-prefixed Module Federation runtime assets.
- For other static-hosting platforms (Netlify, Vercel, Cloudflare Pages):
  - Build command: `npm run build:all`
  - Output directory: `dist`
- If `angular-remote` is updated separately, deploy it first (Vercel serves its `remoteEntry.js` with `Cache-Control: public, max-age=0, must-revalidate`) before verifying the live portfolio.
