import { defineConfig } from 'vite'

export default defineConfig({
  base: './',
  envDir: false,
  publicDir: false,
  server: { host: '127.0.0.1', port: 3000 }
})
