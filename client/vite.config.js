import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import historyApiFallback from 'connect-history-api-fallback'

export default defineConfig({
  plugins: [react()],
  server: {
    port: 3000,
    middlewareMode: false,
    middleware: [historyApiFallback()],
    proxy: {
      '/api': {
        target: 'http://localhost:5001', 
        changeOrigin: true,
      }
    },
  },
})
