import { defineConfig } from 'vite'

export default defineConfig({
  root: 'src',
  base: '/11_Gilito/',
  build: {
    outDir: "../dist",
    emptyOutDir: true,
  },

  server: {
    port: 5173,
    strictPort: false
  }
})
