import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// base './' means the same build works on GitHub Pages and Cloudflare Pages.
export default defineConfig({
  base: './',
  plugins: [react(), tailwindcss()],
})
