import vue from '@vitejs/plugin-vue'
import tailwindcss from '@tailwindcss/vite'
import { defineConfig } from 'vitest/config'

// https://vite.dev/config/
export default defineConfig({
  plugins: [vue(), tailwindcss()],
  // O jsdom finge um navegador (com localStorage) para os testes.
  test: {
    environment: 'jsdom',
  },
})
