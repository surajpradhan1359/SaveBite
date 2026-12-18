import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(),tailwindcss()],
  server: {
    proxy: {
      // Directs any frontend request starting with '/api' to the backend
      '/api': {
        target: 'http://localhost:3000', // URL of your backend server
        changeOrigin: true,
        secure: false,
      }
    }
  }
})
