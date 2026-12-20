import { defineConfig, type Plugin } from 'vite';
import react from '@vitejs/plugin-react';
import { VitePWA } from 'vite-plugin-pwa';

// BackUp, veröffentlicht unter https://david18d.github.io/backup/
const app = {
  base: '/backup/',
  name: 'BackUp',
  description: 'Rücken stärken, Kraft aufbauen, zurück an die Wand.',
  farbe: '#FFF7EE',
  statusBar: 'default'
} as const;

export default defineConfig(() => {

  const html: Plugin = {
    name: 'app-html',
    transformIndexHtml: (s) =>
      s.replaceAll('%APP_NAME%', app.name).replaceAll('%APP_FARBE%', app.farbe).replaceAll('%APP_STATUSBAR%', app.statusBar)
  };

  return {
    base: app.base,
    plugins: [
      react(),
      html,
      VitePWA({
        registerType: 'autoUpdate',
        includeAssets: ['favicon.svg', 'apple-touch-icon.png'],
        manifest: {
          id: app.base,
          name: app.name,
          short_name: app.name,
          description: app.description,
          lang: 'de',
          start_url: app.base,
          scope: app.base,
          display: 'standalone',
          orientation: 'portrait',
          background_color: app.farbe,
          theme_color: app.farbe,
          icons: [
            { src: 'icon-192.png', sizes: '192x192', type: 'image/png' },
            { src: 'icon-512.png', sizes: '512x512', type: 'image/png' },
            { src: 'icon-maskable-512.png', sizes: '512x512', type: 'image/png', purpose: 'maskable' }
          ]
        },
        workbox: {
          globPatterns: ['**/*.{js,css,html,svg,png,woff2}']
        }
      })
    ],
    test: {
      include: ['src/**/*.test.ts']
    }
  };
});
