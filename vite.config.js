import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// base: './' permite que el prototipo cargue bien en GitHub Pages
// sin importar el nombre que le pongas a tu repositorio.
export default defineConfig({
  plugins: [react()],
  base: './',
})
