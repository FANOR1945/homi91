import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
 server: {
    host: true, // Esto permite acceder desde IPs y dominios externos
    port: 5174,
    allowedHosts: [
      '5174-fanor1945-homi91-fkilef20nhp.ws-us121.gitpod.io',
      '5174.homidominio.ddns.net'
    ],
  },
})
