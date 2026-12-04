import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { defineConfig } from 'vite'

// Built into ../app so GitHub Pages (main branch, root) serves it at /uidesigntest1forclaude/app/
export default defineConfig({
  base: '/uidesigntest1forclaude/app/',
  plugins: [react(), tailwindcss()],
  build: { outDir: '../app', emptyOutDir: true },
})
