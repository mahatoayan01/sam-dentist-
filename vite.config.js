import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// For GitHub Pages project sites, set base to '/<repo-name>/' (e.g., '/dr-sampats-dental-clinic/').
// Keep '/' for Vercel, Netlify, or custom domains.
export default defineConfig({
  plugins: [react()],
  base: '/',
})
