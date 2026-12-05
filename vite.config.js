import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// Proxies /api and /uploads calls straight to the Spring Boot backend
// during development so the React app can just call relative paths.
export default defineConfig({
  plugins: [react()],
  server: {
    port: 5173,
    proxy: {
      '/api': 'http://localhost:8080',
      '/uploads': 'http://localhost:8080'
    }
  }
})
