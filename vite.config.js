import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// base './' : le site fonctionne aussi s'il est publié dans un sous-dossier
export default defineConfig({
  base: './',
  plugins: [react()],
})
