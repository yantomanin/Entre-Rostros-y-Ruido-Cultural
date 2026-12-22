import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'

export default defineConfig({
  base: '/Entre-Rostros-y-Ruido-Cultural/',
  plugins: [vue()],
  optimizeDeps: {
    include: ['firebase/app', 'firebase/firestore']
  }
})
