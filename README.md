# React Host + Vue and Angular Remotes

This portfolio uses a React host with Vue and Angular remotes through Module
Federation. The host and Vue remote are in this repository; the Angular remote
is maintained separately in `https://github.com/ajingopi/angular-remote` and deployed separately.
Husky hooks run formatting, lint, and type checks to help maintain code quality.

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

The host uses `VITE_VUE_REMOTE_ENTRY`; each app uses `VITE_BASE_PATH`.
Development uses `/` and the local Vue server. Production settings are in
`.env.production.example` and `vue-remote/.env.production.example`; copy or merge
those values into the corresponding `.env.production` files before building.
The Vue remote's env file belongs in `vue-remote/` because it is a separate Vite
project.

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

For GitHub Pages, the host base is `/ajingopi-portfolio/` and the Vue remote
base is `/ajingopi-portfolio/vue-remote/`. The host's remote entry URL must
match the deployed Vue `remoteEntry.js`.

## Quality checks

- `npm run format` formats supported files; `npm run format:check` checks them
  without changing files.
- `npm run test:unit` runs host unit tests; `npm run test:all` runs unit tests
  for both the host and Vue remote.
- `npm run validate` runs formatting, lint, TypeScript checks, and unit tests
  for both apps.
- `npm run build`, `npm run build:vue`, and `npm run build:all` run validation
  before building.
- Husky runs `npm run validate` before commits and pushes. The hooks are
  installed by `npm install`.
- GitHub Actions runs the build on pushes and pull requests to `main`. To block
  unvalidated changes from reaching `main`, require pull requests and the
  `Quality checks / validate-build` status check in branch protection, and
  restrict direct pushes in GitHub settings.

## Deploy

- For static-hosting platforms (Netlify, Vercel, GitHub Pages, Cloudflare Pages):
  - Build first: `npm run build`
  - Deploy contents of `dist/`
- The GitHub Pages build includes `.nojekyll` so Module Federation's underscore-prefixed
  runtime assets are published for both the host and Vue remote. The deploy script
  passes `--dotfiles` so `gh-pages` includes that marker.
- Many personalization setups support a convenience deploy command:
  - `npm run deploy` (publishes to https://ajingopi.github.io/ajingopi-portfolio/)
- For Vercel, simply connect the repo and use:
  - build command: `npm run build`
  - output directory: `dist`
