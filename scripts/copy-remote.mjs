import { cp, mkdir, rm } from 'node:fs/promises'

const remoteDist = 'vue-remote/dist'
const target = 'dist/vue-remote'

// Clean any previous remote output
await rm(target, { recursive: true, force: true })

// Create destination
await mkdir(target, { recursive: true })

// Copy Vue build into React dist
await cp(remoteDist, target, { recursive: true })

console.log('Vue remote copied successfully!')
