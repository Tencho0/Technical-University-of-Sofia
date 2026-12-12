import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

export default defineConfig({
  plugins: [react(), tailwindcss()],
  server: {
    // Forward /api requests to the ASP.NET Core backend
    proxy: {
      '/api': 'http://localhost:5080',
    },
  },
})
