import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

export default defineConfig({
  base: './',
  devtools: false,
  build: { modulePreload: false, license: true },
  plugins: [react()],
})
