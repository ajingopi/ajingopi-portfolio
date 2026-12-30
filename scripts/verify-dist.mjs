import { createHash } from 'node:crypto'
import { access, readdir, readFile } from 'node:fs/promises'
import http from 'node:http'
import path from 'node:path'
import process from 'node:process'

const distDir = path.resolve('dist')
const vueDistDir = path.join(distDir, 'vue-remote')
const basePath = (process.env.VITE_BASE_PATH || '/ajingopi-portfolio/').replace(/\/?$/, '/')

async function assertFileExists(filePath, label) {
  try {
    await access(filePath)
  } catch {
    throw new Error(`Missing required build artifact (${label}): ${filePath}`)
  }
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

function extractRelativeAssetRefs(source) {
  const refs = new Set()
  for (const match of source.matchAll(
    /["'`]((?:\.\/)?assets\/[A-Za-z0-9_@.-]+\.(?:js|mjs|css|woff2|woff|ttf|eot|svg|png))["'`]/g,
  )) {
    refs.add(match[1].replace(/^\.\//, ''))
  }
  for (const match of source.matchAll(
    /["'`](\.\/[A-Za-z0-9_@.-]+\.(?:js|mjs|css|woff2|woff|ttf|eot|svg|png))["'`]/g,
  )) {
    refs.add(`assets/${match[1].slice(2)}`)
  }
  return [...refs]
}

async function startStaticServer() {
  const server = http.createServer(async (req, res) => {
    try {
      const requestUrl = new URL(req.url || '/', 'http://127.0.0.1')
      let pathname = decodeURIComponent(requestUrl.pathname)
      if (!pathname.startsWith(basePath)) {
        res.statusCode = 404
        res.end('Not found')
        return
      }
      const relativePath = pathname.slice(basePath.length) || 'index.html'
      const normalized = path.normalize(relativePath).replace(/^(\.\.[/\\])+/, '')
      const filePath = path.join(distDir, normalized)
      const data = await readFile(filePath)
      res.statusCode = 200
      res.setHeader('Content-Type', getContentType(filePath))
      res.end(data)
    } catch {
      res.statusCode = 404
      res.end('Not found')
    }
  })

  await new Promise((resolve) => server.listen(0, '127.0.0.1', resolve))
  const address = server.address()
  if (!address || typeof address === 'string') {
    throw new Error('Unable to determine local verification server port')
  }
  return { server, origin: `http://127.0.0.1:${address.port}` }
}

async function assertHttpOk(url, expectedContentType) {
  const response = await fetch(url)
  if (!response.ok) {
    throw new Error(`HTTP ${response.status} while fetching ${url}`)
  }
  if (expectedContentType) {
    const contentType = response.headers.get('content-type') || ''
    if (!contentType.includes(expectedContentType)) {
      throw new Error(
        `Unexpected Content-Type for ${url}: expected "${expectedContentType}", received "${contentType}"`,
      )
    }
  }
  return response.text()
}

// 1. Assert required top-level and remote files exist
const requiredFiles = [
  [path.join(distDir, '.nojekyll'), 'GitHub Pages .nojekyll marker'],
  [path.join(distDir, 'index.html'), 'host index.html'],
  [path.join(vueDistDir, 'remoteEntry.js'), 'vue-remote remoteEntry.js'],
  [path.join(vueDistDir, 'index.html'), 'vue-remote index.html'],
]
for (const [filePath, label] of requiredFiles) {
  await assertFileExists(filePath, label)
}

// 2. Verify vue-remote remoteEntry.js exposes ./RolesPanel and every referenced chunk exists
const remoteEntryPath = path.join(vueDistDir, 'remoteEntry.js')
const remoteEntrySource = await readFile(remoteEntryPath, 'utf8')
const expectedVersion =
  process.env.VITE_VUE_REMOTE_VERSION ||
  createHash('sha256').update(remoteEntrySource).digest('hex').slice(0, 12)

if (!remoteEntrySource.includes('./RolesPanel')) {
  throw new Error('dist/vue-remote/remoteEntry.js does not expose ./RolesPanel')
}
if (
  !/export\s*\{[^}]*\bget\b[^}]*\binit\b|export\s*\{[^}]*\binit\b[^}]*\bget\b/.test(
    remoteEntrySource,
  )
) {
  throw new Error('dist/vue-remote/remoteEntry.js does not export Module Federation get/init')
}

const vueAssetsDir = path.join(vueDistDir, 'assets')
const vueAssetFiles = await readdir(vueAssetsDir)
const rolesPanelChunks = vueAssetFiles.filter((file) =>
  /^roles-panel-[A-Za-z0-9_-]+\.js$/.test(file),
)
if (rolesPanelChunks.length !== 1) {
  throw new Error(
    `Expected exactly 1 roles-panel-*.js chunk in dist/vue-remote/assets, found ${rolesPanelChunks.length}: ${rolesPanelChunks.join(', ')}`,
  )
}

const vueRefsToVerify = new Set(extractRelativeAssetRefs(remoteEntrySource))
if (!vueRefsToVerify.has(`assets/${rolesPanelChunks[0]}`)) {
  throw new Error(
    `dist/vue-remote/remoteEntry.js does not reference dist/vue-remote/assets/${rolesPanelChunks[0]}`,
  )
}

for (const assetFile of vueAssetFiles) {
  if (!assetFile.endsWith('.js')) continue
  const chunkSource = await readFile(path.join(vueAssetsDir, assetFile), 'utf8')
  for (const ref of extractRelativeAssetRefs(chunkSource)) {
    vueRefsToVerify.add(ref)
  }
}

for (const ref of vueRefsToVerify) {
  await assertFileExists(path.join(vueDistDir, ref), `vue-remote chunk reference ${ref}`)
}

// 3. Verify host index.html and host bundles reference the exact versioned vue-remote entry URL
const hostIndexHtml = await readFile(path.join(distDir, 'index.html'), 'utf8')
const expectedVersionParam = `remoteEntry.js?v=${expectedVersion}`
const hostAssetsDir = path.join(distDir, 'assets')
const hostAssetFiles = await readdir(hostAssetsDir)

let foundVersionedVueEntry = hostIndexHtml.includes(expectedVersionParam)
if (!foundVersionedVueEntry) {
  for (const file of hostAssetFiles) {
    if (!file.endsWith('.js')) continue
    const content = await readFile(path.join(hostAssetsDir, file), 'utf8')
    if (content.includes(expectedVersionParam)) {
      foundVersionedVueEntry = true
      break
    }
  }
}
if (!foundVersionedVueEntry) {
  throw new Error(
    `Host build does not reference cache-busted vue-remote entry (${expectedVersionParam}). Build via "npm run build:all".`,
  )
}

// Verify every host asset referenced from dist/index.html exists
const hostIndexRefs = new Set()
for (const match of hostIndexHtml.matchAll(/(?:src|href)=["']([^"']+)["']/g)) {
  const href = match[1]
  if (href.startsWith(basePath)) {
    hostIndexRefs.add(href.slice(basePath.length))
  }
}
for (const ref of hostIndexRefs) {
  await assertFileExists(path.join(distDir, ref), `host index.html reference ${ref}`)
}

// 4. Real local HTTP smoke test over the built GitHub Pages subpath
const { server, origin } = await startStaticServer()
try {
  await assertHttpOk(`${origin}${basePath}`, 'text/html')
  await assertHttpOk(
    `${origin}${basePath}vue-remote/remoteEntry.js?v=${expectedVersion}`,
    'application/javascript',
  )

  for (const ref of hostIndexRefs) {
    await assertHttpOk(`${origin}${basePath}${ref}`)
  }

  for (const ref of vueRefsToVerify) {
    await assertHttpOk(`${origin}${basePath}vue-remote/${ref}`)
  }
} finally {
  server.close()
}

console.log(
  `Verified dist build successfully: host (${hostIndexRefs.size} refs), vue-remote v=${expectedVersion} (${vueRefsToVerify.size} chunks/assets, HTTP 200).`,
)
