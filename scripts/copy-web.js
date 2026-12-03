const fs = require('node:fs')
const path = require('node:path')

const root = path.resolve(__dirname, '..')
const source = path.join(root, '..', 'file-viewer-standalone', 'dist')
const target = path.join(root, 'web')

try {
  if (!fs.statSync(path.join(source, 'index.html'), { throwIfNoEntry: false })?.isFile()) {
    throw new Error('Build file-viewer-standalone first: missing dist/index.html')
  }

  fs.cpSync(source, target, { recursive: true })
  console.log('[dist:web] Copied the standalone build to web/')
} catch (error) {
  console.error('[dist:web]', error.message)
  process.exitCode = 1
}
