import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
  base: process.env.BASE_PATH || '/',
  plugins: [react(), tailwindcss()],
  server: {
    port: 4300,
    host: '127.0.0.1',
  },
  preview: {
    port: 4301,
    host: '127.0.0.1',
  },
})
