import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// base: './' باعث می‌شود سایت با هر نام مخزن در GitHub Pages کار کند
export default defineConfig({
  base: './',
  plugins: [react()],
  assetsInclude: ['**/*.webp'],
})
