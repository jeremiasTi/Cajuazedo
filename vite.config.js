import { fileURLToPath, URL } from 'node:url'

import vue from '@vitejs/plugin-vue'
import { defineConfig } from 'vitest/config'

import { responderStatus } from './server/statusCheck.js'

/** Em desenvolvimento, atende `/api/status` como a Netlify Function faz em produção. */
function statusApi() {
  return {
    name: 'cajua-status-api',
    configureServer(server) {
      server.middlewares.use('/api/status', async (req, res) => {
        const { codigo, corpo } = await responderStatus(req.originalUrl)
        res.statusCode = codigo
        res.setHeader('content-type', 'application/json')
        res.setHeader('cache-control', 'no-store')
        res.end(JSON.stringify(corpo))
      })
    },
  }
}

export default defineConfig({
  // No GitHub Pages o site fica em /<repo>/ (definido via VITE_BASE no workflow).
  base: process.env.VITE_BASE || '/',
  plugins: [vue(), statusApi()],
  resolve: {
    alias: {
      '@': fileURLToPath(new URL('./src', import.meta.url)),
    },
  },
  test: {
    environment: 'jsdom',
    setupFiles: ['src/test/setup.js'],
    include: ['src/**/__tests__/**/*.spec.js', 'server/**/__tests__/**/*.spec.js'],
  },
})
