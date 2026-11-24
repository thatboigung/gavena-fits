import { defineConfig } from 'vite'

export default defineConfig({
  base: './',
  envDir: false,
  publicDir: false,
  plugins: [{
    name: 'cloudflare-asset-cache',
    apply: 'build',
    generateBundle() {
      // Vite fingerprints the files in /assets/ and Cloudflare revalidates the HTML by default.
      this.emitFile({
        type: 'asset',
        fileName: '_headers',
        source: '/assets/*\n  Cache-Control: public, max-age=31536000, immutable\n'
      })
    }
  }],
  server: { host: '127.0.0.1', port: 3000, fs: {
    deny: ['.env', '.env.*', '*.{crt,pem}', '**/.git/**', '**/.runtime/**']
  } }
})
