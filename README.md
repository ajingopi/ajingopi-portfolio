# React Host + Vue Remote Portfolio

This portfolio keeps a React host application and a Vue remote application in
the same repository. The host loads the Vue remote through Module Federation,
and both are built and deployed together to GitHub Pages. Husky pre-commit and
pre-push hooks run formatting, lint, and type checks to help maintain code
quality.

## How to run locally

The Vue remote must run alongside the React host because Module Federation
loads it from `http://localhost:5174/remoteEntry.js`.

Vite only exposes variables prefixed with `VITE_`; these values are public and
must not contain secrets. Copy the development examples to local env files:

```powershell
Copy-Item .env.development.example .env.development.local
Copy-Item vue-remote\.env.development.example vue-remote\.env.development.local
```

The host uses `VITE_VUE_REMOTE_ENTRY`; each app uses `VITE_BASE_PATH`.
Development uses `/` and the local Vue server. Production settings are in
`.env.production.example` and `vue-remote/.env.production.example`; copy or merge
those values into the corresponding `.env.production` files before building.
The Vue remote's env file belongs in `vue-remote/` because it is a separate Vite
project.

1. Install dependencies for the host:

   ```bash
   npm install
   ```

2. Install dependencies for the Vue remote:

   ```bash
   cd vue-remote
   npm install
   ```

3. Start the Vue remote in one terminal:

   ```bash
   cd vue-remote
   npm run dev
   ```

4. Start the React host from the repository root in another terminal:

   ```bash
   npm run dev
   ```

5. Open `http://localhost:5173/`. Confirm the Vue remote server is available at
   `http://localhost:5174/remoteEntry.js`.

The remote uses the same port for preview builds:

```bash
cd vue-remote
npm run build
npm run preview
```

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
- `npm run validate` runs formatting, lint, and TypeScript checks for both apps.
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
