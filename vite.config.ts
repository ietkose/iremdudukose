import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// Supports both Firebase Hosting (VITE_BASE_PATH="/") and GitHub Pages (VITE_BASE_PATH="/<repo>/")
export default defineConfig({
  plugins: [react()],
  base: process.env.VITE_BASE_PATH || './',
  build: {
    target: 'es2022',
    chunkSizeWarningLimit: 900,
  },
})
