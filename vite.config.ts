import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

export default defineConfig({
  base: './',
  build: {
    license: { fileName: 'licenses/dependencies.md' },
    rollupOptions: { input: { portfolio: 'index.html', card: 'card/index.html' } },
  },
  plugins: [react()],
})
