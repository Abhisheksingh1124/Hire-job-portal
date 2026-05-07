import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
  plugins: [
    react(),
    tailwindcss(),
  ],
  server: {
    proxy: {
      '/api': 'http://localhost:5000'
    }
  },
  build: {
    rollupOptions: {
      output: {
        manualChunks(id) {
          if (!id.includes('node_modules')) return
          if (/(react|react-dom|axios|lucide-react)/.test(id)) return 'vendor'
          if (/(framer-motion|react-router-dom)/.test(id)) return 'ui'
        }
      }
    }
  }
})
