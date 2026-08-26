import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  server: {
    watch: {
      // Ignore the harshit subfolder and any other non-source folders to avoid EBUSY errors
      ignored: [
        '**/harshit/**',
        '**/node_modules/**',
        '**/dist/**',
        '**/.git/**',
      ],
    },
  },
})
