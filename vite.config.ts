import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';
import { VitePWA } from 'vite-plugin-pwa';

export default defineConfig({
  plugins: [
    react(),
    tailwindcss(),
    VitePWA({
      registerType: 'autoUpdate', // Автоматически обновлять приложение при выходе новой версии
      includeAssets: ['favicon.svg', 'icons/*.png'],
      manifest: {
        name: 'Мой Ежедневник',
        short_name: 'Ежедневник',
        description: 'Личный ежедневник с быстрым вводом задач',
        theme_color: '#4f46e5', // Цвет шапки на телефоне
        background_color: '#f8f9fa', // Цвет фона при загрузке
        display: 'standalone', // Скрыть адресную строку браузера
        start_url: '/',
        icons: [
          {
            src: 'icons/icon-192.png',
            sizes: '192x192',
            type: 'image/png',
          },
          {
            src: 'icons/icon-512.png',
            sizes: '512x512',
            type: 'image/png',
          },
        ],
      },
    }),
  ],
});