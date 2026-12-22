import { fileURLToPath, URL } from 'node:url'

import ui from '@nuxt/ui/vite'
import vue from '@vitejs/plugin-vue'
import { defineConfig } from 'vite'
import vueDevTools from 'vite-plugin-vue-devtools'

export default defineConfig({
  plugins: [
    vue(),
    vueDevTools(),
    ui({
      ui: {
        colors: {
          neutral: 'custom-neutral',
          primary: 'custom-primary',
          error: 'custom-error',
        },
      },
      icon: {
        size: '18px',
        clientBundle: {
          icons: [
            'jam:stop-sign',
            'fluent:record-stop-12-regular',
            'fluent:record-24-regular',
            'ic:baseline-filter-alt',
            'ic:outline-filter-alt',
            'mdi:bug-outline',
            'mdi:cog-outline',
          ],
        },
      },
    }),
  ],
  resolve: {
    alias: {
      '@': fileURLToPath(new URL('./src', import.meta.url)),
    },
  },
})
