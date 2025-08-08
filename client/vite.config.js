import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  server: {
    allowedHosts: ['5173-fanor26-nodejsnunjucks-f6hfbuujq5j.ws-us120.gitpod.io']
  }
})
