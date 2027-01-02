import { execFileSync } from 'node:child_process'
import { existsSync } from 'node:fs'
import { readFile } from 'node:fs/promises'
import http from 'node:http'
import path from 'node:path'
import process from 'node:process'

const host = process.env.E2E_HOST || '127.0.0.1'
const port = Number(process.env.E2E_PORT || '4173')
const origin = `http://${host}:${port}`

const rootDir = process.cwd()
const outDir = path.resolve(rootDir, 'dist-e2e')
const vueDir = path.resolve(rootDir, 'vue-remote')
const vueOutDir = path.join(outDir, 'vue-remote')

const localAngularDistDir = path.resolve(
  rootDir,
  process.env.E2E_ANGULAR_REMOTE_DIR || '../angular-remote/dist/angular-remote/browser',
)
const hasLocalAngularRemote = existsSync(path.join(localAngularDistDir, 'remoteEntry.js'))

const hostViteBin = path.resolve(rootDir, 'node_modules/vite/bin/vite.js')
const vueViteBin = path.resolve(vueDir, 'node_modules/vite/bin/vite.js')

function runViteBuild(viteBin, cwd, args, extraEnv) {
  execFileSync(process.execPath, [viteBin, 'build', ...args], {
    cwd,
    stdio: 'inherit',
    env: { ...process.env, ...extraEnv },
  })
}

function getContentType(filePath) {
  const ext = path.extname(filePath).toLowerCase()
  const mimeTypes = {
    '.html': 'text/html; charset=utf-8',
    '.js': 'application/javascript; charset=utf-8',
    '.mjs': 'application/javascript; charset=utf-8',
    '.css': 'text/css; charset=utf-8',
    '.svg': 'image/svg+xml',
    '.png': 'image/png',
    '.jpg': 'image/jpeg',
    '.jpeg': 'image/jpeg',
    '.ico': 'image/x-icon',
    '.pdf': 'application/pdf',
    '.woff2': 'font/woff2',
    '.woff': 'font/woff',
    '.ttf': 'font/ttf',
    '.eot': 'application/vnd.ms-fontobject',
    '.json': 'application/json; charset=utf-8',
  }
  return mimeTypes[ext] || 'application/octet-stream'
}

function resolveSafeFile(baseDir, relativePath) {
  const cleaned = (relativePath || 'index.html').replace(/^\/+/, '') || 'index.html'
  const resolvedBase = path.resolve(baseDir)
  const candidate = path.resolve(resolvedBase, cleaned)
  if (!candidate.startsWith(resolvedBase + path.sep) && candidate !== resolvedBase) {
    return null
  }
  return candidate
}

const angularRemoteEntry =
  process.env.VITE_ANGULAR_REMOTE_ENTRY ||
  (hasLocalAngularRemote ? `${origin}/angular-remote/remoteEntry.js` : undefined)

const hostBuildEnv = {
  VITE_BASE_PATH: '/',
  VITE_VUE_REMOTE_ENTRY: process.env.VITE_VUE_REMOTE_ENTRY || `${origin}/vue-remote/remoteEntry.js`,
  VITE_GA_MEASUREMENT_ID: process.env.VITE_GA_MEASUREMENT_ID || 'G-XXXXXXXXXX',
  ...(angularRemoteEntry ? { VITE_ANGULAR_REMOTE_ENTRY: angularRemoteEntry } : {}),
}

console.log(`[e2e-preview] Building host into ${outDir}`)
runViteBuild(hostViteBin, rootDir, ['--outDir', outDir, '--emptyOutDir'], hostBuildEnv)

console.log(`[e2e-preview] Building vue-remote into ${vueOutDir}`)
runViteBuild(vueViteBin, vueDir, ['--outDir', vueOutDir, '--emptyOutDir'], {
  VITE_BASE_PATH: '/vue-remote/',
})

const server = http.createServer(async (req, res) => {
  try {
    const requestUrl = new URL(req.url || '/', origin)
    const pathname = decodeURIComponent(requestUrl.pathname)

    let filePath = null
    if (hasLocalAngularRemote && pathname.startsWith('/angular-remote/')) {
      filePath = resolveSafeFile(localAngularDistDir, pathname.slice('/angular-remote/'.length))
    } else {
      filePath = resolveSafeFile(outDir, pathname === '/' ? 'index.html' : pathname)
    }

    if (!filePath) {
      res.statusCode = 403
      res.end('Forbidden')
      return
    }

    const data = await readFile(filePath)
    res.statusCode = 200
    res.setHeader('Content-Type', getContentType(filePath))
    res.setHeader('Access-Control-Allow-Origin', '*')
    res.setHeader('Cache-Control', 'no-store')
    res.end(data)
  } catch {
    res.statusCode = 404
    res.end('Not found')
  }
})

server.keepAliveTimeout = 1000

server.listen(port, host, () => {
  console.log(
    `[e2e-preview] Serving portfolio_host at ${origin} (vue-remote: local, angular-remote: ${hasLocalAngularRemote ? 'local' : angularRemoteEntry || 'production default'})`,
  )
})

function shutdown() {
  server.closeAllConnections()
  server.close(() => process.exit(0))
  setTimeout(() => process.exit(0), 250).unref()
}

for (const signal of ['SIGINT', 'SIGTERM']) {
  process.on(signal, shutdown)
}
