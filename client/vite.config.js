import { cwd } from 'node:process'
import { defineConfig, loadEnv } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig(({ command, mode }) => {
  const env = loadEnv(mode, cwd())
  const apiOrigin = env.VITE_API_URL?.trim().replace(/\/+$/, '') || ''
  const isDev = command === 'serve'
  const proxyTarget = apiOrigin || 'http://localhost:5000'

  return {
    plugins: [react(), tailwindcss()],
    define: {
      'import.meta.env.VITE_API_URL': JSON.stringify(isDev ? '' : apiOrigin),
    },
    server: {
      headers: { 'Cross-Origin-Opener-Policy': 'same-origin-allow-popups' },
      proxy: {
        '^/api(?:/|$)': { target: proxyTarget, changeOrigin: true },
        '^/uploads(?:/|$)': { target: proxyTarget, changeOrigin: true },
      },
    },
  }
})
