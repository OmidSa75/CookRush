import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'
import { VitePWA } from 'vite-plugin-pwa'

export default defineConfig({
  plugins: [
    react(),
    tailwindcss(),
    VitePWA({
      registerType: 'autoUpdate',
      manifest: {
        name: 'CookRush',
        short_name: 'CookRush',
        display: 'standalone',
        background_color: '#f5f5f5',
        theme_color: '#2d3142',
      },
    }),
  ],
  server: { host: true, allowedHosts: true },
})
