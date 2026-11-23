import { defineConfig } from 'vite'
import { sellerApi } from './lib/seller-api.mjs'

export default defineConfig({
  base: './',
  envDir: false,
  publicDir: false,
  plugins: [{
    name: 'seller-api',
    configureServer(server) { server.middlewares.use(sellerApi({ local: true })) },
    configurePreviewServer(server) { server.middlewares.use(sellerApi()) }
  }],
  server: { host: '127.0.0.1', port: 3000, fs: {
    deny: ['.env', '.env.*', '*.{crt,pem}', '**/.git/**', '**/.runtime/**']
  } }
})
