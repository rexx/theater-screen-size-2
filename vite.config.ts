import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { VitePWA } from 'vite-plugin-pwa'

// https://vite.dev/config/
export default defineConfig({
  plugins: [
    react(),
    tailwindcss(),
    VitePWA({
      registerType: 'autoUpdate',
      manifest: {
        name: '台灣影廳大銀幕尺寸比一比',
        short_name: '影廳比一比',
        description: '專業的台灣影廳銀幕尺寸視覺化比較工具，包含 IMAX, LUXE, Titan 等各大影城數據。',
        lang: 'zh-TW',
        start_url: './',
        display: 'standalone',
        background_color: '#0f172a',
        theme_color: '#06b6d4',
        icons: [
          { src: 'android-chrome-192x192.png', sizes: '192x192', type: 'image/png' },
          { src: 'android-chrome-512x512.png', sizes: '512x512', type: 'image/png' },
        ],
      },
    }),
  ],
  base: './', // Use relative paths for GitHub Pages compatibility
})
