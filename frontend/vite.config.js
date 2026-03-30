import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  server: {
    port: 3000,
    proxy: {
      '/api': {
        target: 'http://127.0.0.1:5000',
        changeOrigin: true,
        secure: false
      },
      '/start-stress': {
        target: 'http://127.0.0.1:5000',
        changeOrigin: true
      },
      '/stop-stress': {
        target: 'http://127.0.0.1:5000',
        changeOrigin: true
      },
      '/optimize': {
        target: 'http://127.0.0.1:5000',
        changeOrigin: true
      }
    }
  }
})
