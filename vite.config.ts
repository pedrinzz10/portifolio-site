import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// https://vite.dev/config/
export default defineConfig({
  // O Tailwind v4 e um plugin do Vite: nao existe tailwind.config.js nem
  // postcss.config.js. Toda a configuracao vive no @theme de global.css.
  plugins: [react(), tailwindcss()],
  // Se for publicar em GitHub Pages num repo (nao em usuario.github.io),
  // troque para: base: '/portifolio-site/'
  base: '/',
})
