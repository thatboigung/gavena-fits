import { createServer } from 'node:http'
import { httpServerHandler } from 'cloudflare:node'
import { env } from 'cloudflare:workers'
import { sellerApi } from './lib/seller-api.mjs'

const api = sellerApi({ settings: env })
const server = createServer((req, res) => {
  res.setHeader('X-Content-Type-Options', 'nosniff')
  api(req, res, () => res.writeHead(404).end())
})
server.listen(8080)

const handler = httpServerHandler({ port: 8080 })
export default {
  fetch(request, bindings, ctx) {
    if (new URL(request.url).pathname.startsWith('/api/sellers/')) {
      return handler.fetch(request, bindings, ctx)
    }
    return bindings.ASSETS.fetch(request)
  }
}
