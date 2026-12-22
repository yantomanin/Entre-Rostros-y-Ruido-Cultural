import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import fs from 'fs'
import path from 'path'

export default defineConfig({
  base: '/Entre-Rostros-y-Ruido-Cultural/',
  plugins: [vue()],
  build: {
    rolldownOptions: {
      external: [/^firebase(\/|$)/]
    }
  },
