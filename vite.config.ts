import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// PLACERA frontend: React + TS + Tailwind v4 (CSS-first tokens)
export default defineConfig({
  plugins: [react(), tailwindcss()],
})
