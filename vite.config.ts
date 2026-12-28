import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { VitePWA } from 'vite-plugin-pwa'

import { cloudflare } from "@cloudflare/vite-plugin";

export default defineConfig({
  plugins: [react(), VitePWA({
    registerType: 'autoUpdate',
    injectRegister: 'script-defer',
    workbox: {
      // Fonts and art are cached the first time they load, so lessons look right offline afterwards.
      runtimeCaching: [
        {
          urlPattern: ({ url }: { url: URL }) => url.pathname.endsWith('.ogg'),
          handler: 'CacheFirst',
          options: { cacheName: 'cb-sound', expiration: { maxEntries: 30 } },
        },
        {
          urlPattern: ({ url }: { url: URL }) => /\.(woff2?|webp|png|svg)$/.test(url.pathname),
          handler: 'CacheFirst',
          options: {
            cacheName: 'cb-assets',
            expiration: { maxEntries: 120, maxAgeSeconds: 60 * 60 * 24 * 90 },
          },
        },
      ],
    },
    manifest: {
      name: 'Career Bloom',
      short_name: 'Career Bloom',
      lang: 'ja',
      description: 'Career-consultant English, one terrace at a time.',
      theme_color: '#1f4d3a',
      background_color: '#f3f1e4',
      display: 'standalone',
      id: '/',
      start_url: '/',
      icons: [
        { src: 'icon-192.png', sizes: '192x192', type: 'image/png' },
        { src: 'icon-512.png', sizes: '512x512', type: 'image/png', purpose: 'any maskable' },
      ],
    },
  }), cloudflare()],
})
