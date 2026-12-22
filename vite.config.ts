import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// Relative base so the built portfolio can be dropped on GitHub Pages,
// Vercel, Netlify or any sub-folder without extra configuration.
export default defineConfig({
  base: './',
  plugins: [react()],
  server: { port: 5173, strictPort: true },
  // Quick preview tunnels (Cloudflare Quick Tunnel, Tunnelmole) may proxy this build.
  preview: {
    port: 4173,
    strictPort: true,
    allowedHosts: ['.trycloudflare.com', '.tunnelmole.net'],
  },
})
