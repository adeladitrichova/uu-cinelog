import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  // API is on the same host/port when using Express + Vite middleware (npm start).
  // Proxy only applies if you run `npm run dev` inside frontend/ on port 5173.
  server: {
    proxy: {
      '/movie': { target: 'http://localhost:3000', changeOrigin: true },
      '/review': { target: 'http://localhost:3000', changeOrigin: true },
      '/health': { target: 'http://localhost:3000', changeOrigin: true },
    },
  },
})
