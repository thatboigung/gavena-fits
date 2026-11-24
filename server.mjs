import { createReadStream } from 'node:fs'
import { stat } from 'node:fs/promises'
import { createServer } from 'node:http'
import { extname, resolve, sep } from 'node:path'
import { fileURLToPath } from 'node:url'

const dist = fileURLToPath(new URL('./dist', import.meta.url))
const types = {
  '.html': 'text/html; charset=utf-8', '.css': 'text/css; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8', '.svg': 'image/svg+xml',
  '.png': 'image/png', '.jpg': 'image/jpeg', '.jpeg': 'image/jpeg',
  '.webp': 'image/webp', '.woff2': 'font/woff2', '.ico': 'image/x-icon'
}

async function serve(req, res) {
  try {
    if (!['GET', 'HEAD'].includes(req.method)) {
      res.writeHead(405).end()
      return
    }
    const path = decodeURIComponent(new URL(req.url, 'http://localhost').pathname)
    const file = resolve(dist, '.' + (path === '/' ? '/index.html' : path))
    if (!file.startsWith(dist + sep) || file === resolve(dist, '_headers')) {
      res.writeHead(404).end()
      return
    }
    const info = await stat(file)
    if (!info.isFile()) {
      res.writeHead(404).end()
      return
    }
    const etag = `"${info.size.toString(16)}-${info.mtimeMs.toString(16)}"`
    const cacheHeaders = {
      'ETag': 'W/' + etag,
      'Cache-Control': path.startsWith('/assets/') ? 'public, max-age=31536000, immutable' : 'no-cache'
    }
    const validators = req.headers['if-none-match']?.split(',').map(value => value.trim().replace(/^W\//, ''))
    if (validators?.includes(etag) || validators?.includes('*')) {
      res.writeHead(304, cacheHeaders).end()
      return
    }
    res.writeHead(200, {
      ...cacheHeaders,
      'Content-Type': types[extname(file)] ?? 'application/octet-stream',
      'Content-Length': info.size
    })
    if (req.method === 'HEAD') res.end()
    else createReadStream(file).on('error', () => res.destroy()).pipe(res)
  } catch {
    res.writeHead(404).end()
  }
}

createServer((req, res) => {
  res.setHeader('X-Content-Type-Options', 'nosniff')
  serve(req, res)
}).listen(Number(process.env.PORT || 3000))
