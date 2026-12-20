# React + Vite

This is a portfolio project built with React and Vite. It showcases personal work, skills, and projects in a responsive web UI.

## How to run locally

The Vue remote must run alongside the React host because Module Federation
loads it from `http://localhost:5174/remoteEntry.js`.

1. Install dependencies for the host:

   ```bash
   npm install
   ```

2. Install dependencies for the Vue remote:

   ```bash
   cd vue-remote
   npm install
   ```

3. Start both servers from the repository root, each in its own terminal.
   In the first terminal, start the Vue remote:

   ```bash
   cd vue-remote
   npm run dev
   ```

4. Start the React host in another terminal:

   ```bash
   npm run dev
   ```

5. Open `http://localhost:5173`.

The remote uses the same port for preview builds:

```bash
cd vue-remote
npm run build
npm run preview
```

## Build

```bash
npm run build
```

## Deploy

- For static-hosting platforms (Netlify, Vercel, GitHub Pages, Cloudflare Pages):
  - Build first: `npm run build`
  - Deploy contents of `dist/`
- Many personalization setups support a convenience deploy command:
  - `npm run deploy` (publishes to https://ajingopi.github.io/ajingopi-portfolio/)
- For Vercel, simply connect the repo and use:
  - build command: `npm run build`
  - output directory: `dist`


