import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import fs from 'fs'
import path from 'path'

export default defineConfig(({ mode }) => ({
  base: mode === 'production' ? '/Entre-Rostros-y-Ruido-Cultural/' : '/',
  plugins: [vue()],
}))
