import { execSync } from 'node:child_process'
import { createHash } from 'node:crypto'
import { readFile } from 'node:fs/promises'
import process from 'node:process'

function run(command, extraEnv = {}) {
  execSync(command, {
    stdio: 'inherit',
    env: { ...process.env, ...extraEnv },
  })
}

// 1. Build vue-remote first so its remoteEntry.js and hashed chunks are final
run('npm run build:vue')

// 2. Hash remoteEntry.js so the host always requests a cache-busted URL on GitHub Pages
const remoteEntryBytes = await readFile('vue-remote/dist/remoteEntry.js')
const vueRemoteVersion = createHash('sha256').update(remoteEntryBytes).digest('hex').slice(0, 12)
console.log(`Computed vue-remote entry version: ${vueRemoteVersion}`)

// 3. Build host with the exact versioned vue-remote entry URL
run('npm run build', { VITE_VUE_REMOTE_VERSION: vueRemoteVersion })

// 4. Copy vue-remote build into dist/vue-remote
run('node scripts/copy-remote.mjs')

// 5. Verify built dist artifacts, chunk references, cache-buster, and HTTP serving
run('node scripts/verify-dist.mjs', { VITE_VUE_REMOTE_VERSION: vueRemoteVersion })
