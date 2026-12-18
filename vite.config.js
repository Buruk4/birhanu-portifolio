import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig(({ mode }) => ({
  plugins: [react()],
  // GitHub Pages serves this project from /birhanu-portifolio/.
  // Local `npm run dev` keeps using the root path.
  base: mode === 'development' ? '/' : '/birhanu-portifolio/',
}))
