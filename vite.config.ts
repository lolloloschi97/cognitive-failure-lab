import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// base relativa: funziona su GitHub Pages (sottocartella) e su Vercel
export default defineConfig({
  base: './',
  plugins: [react(), tailwindcss()],
})
