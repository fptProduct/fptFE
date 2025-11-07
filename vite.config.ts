// eslint-disable-next-line @typescript-eslint/ban-ts-comment
// @ts-nocheck

import react from "@vitejs/plugin-react";
import path from "path";
import { defineConfig } from "vite";
import { VitePWA } from "vite-plugin-pwa";

// https://vitejs.dev/config/
export default defineConfig({
  server: {
    host: true,
    port: 5173,
    strictPort: true,
    headers: {
      "Service-Worker-Allowed": "/",
    },
  },
  plugins: [
    react(),
    VitePWA({
      registerType: "autoUpdate",
      includeAssets: [
        "favicon.svg",
        "favicon.ico",
        "apple-touch-icon.png",
        "masked-icon.svg",
        "icons/LOGO-180.png",
      ],
      injectRegister: "auto",
      workbox: {
        globPatterns: ["**/*.{js,css,html,ico,png,svg,json,vue,txt,woff2}"],
        maximumFileSizeToCacheInBytes: 5 * 1024 * 1024,
        cleanupOutdatedCaches: true,
        skipWaiting: true,
        clientsClaim: true,
      },
      devOptions: {
        enabled: true,
        type: "module",
        // navigateFallback: "index.html",
      },

      manifest: false,

      // manifest: {
      //   name: "GloWave",
      //   short_name: "GloWave",
      //   description: "Custom PWA with dynamic icon",
      //   start_url: "/",
      //   scope: "/",
      //   display: "standalone",
      //   orientation: "any",
      //   background_color: "#FFFF00",
      //   theme_color: "#000",
      //   id: "/",
      //   categories: ["productivity", "utilities"],
      //   lang: "fr",
      //   icons: [
      //     {
      //       src: "icons/LOGO-512.png",
      //       sizes: "512x512",
      //       type: "image/png",
      //       purpose: "any",
      //     },
      //     {
      //       src: "icons/LOGO-192.png",
      //       sizes: "192x192",
      //       type: "image/png",
      //       purpose: "any",
      //     },
      //   ],
      // },
    }),
  ],
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },
});
