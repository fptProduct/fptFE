// eslint-disable-next-line @typescript-eslint/ban-ts-comment
// @ts-nocheck

import react from "@vitejs/plugin-react";
import path from "path";
import { defineConfig } from "vite";
import { VitePWA } from "vite-plugin-pwa";

function isMobileOrTabletSafari(options = {}) {
  try {
    const { includeInApp = false } = options;

    const ua = navigator.userAgent || "";
    const vendor = navigator.vendor || "";
    const platform = navigator.platform || "";
    const maxTouch = navigator.maxTouchPoints || 0;

    const isIPhoneOrIPod = /\b(iPhone|iPod)\b/i.test(ua);
    const isIPadUA = /\biPad\b/i.test(ua);
    const isIPadDesktopMode = platform === "MacIntel" && maxTouch > 1; // iPadOS 13+ "Request Desktop Website"
    const isIOSDevice = isIPhoneOrIPod || isIPadUA || isIPadDesktopMode;

    const isMacDesktop = /Macintosh/i.test(ua) && maxTouch < 2;

    const hasSafariToken = /Safari\/\d+/i.test(ua);
    const hasVersionToken = /Version\/\d+/i.test(ua);

    const otherBrowserOrAppRe =
      /(CriOS|EdgiOS|FxiOS|OPiOS|OPT|OPRGX|YaBrowser|UCBrowser|AlohaBrowser|DuckDuckGo|Brave|Vivaldi|Puffin|Mercury|QQBrowser|Baidu|MiuiBrowser|QHBrowser|Quark|SamsungBrowser|GSA|Gmail|FBAN|FBAV|FB_IAB|Instagram|Line\/|MicroMessenger|WeChat|KAKAOTALK|Twitter|Pinterest|LinkedInApp|Snapchat|TikTok|Zalo|OPR)/i;

    const isKnownInAppWebView =
      /(FBAN|FBAV|FB_IAB|Instagram|Line\/|MicroMessenger|WeChat|GSA|Gmail|Twitter|Pinterest|LinkedInApp|Snapchat|TikTok|Zalo)/i.test(
        ua,
      );

    const safariFeatureHint = "standalone" in navigator; // true/false

    const isAppleVendor = /Apple/i.test(vendor);

    const looksLikeSafari =
      hasSafariToken && hasVersionToken && !otherBrowserOrAppRe.test(ua);
    let isSafari = looksLikeSafari && (safariFeatureHint || isAppleVendor);

    if (!includeInApp && isKnownInAppWebView) {
      isSafari = false;
    }

    return Boolean(isIOSDevice && !isMacDesktop && isSafari);
  } catch {
    return false;
  }
}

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
  plugins: isMobileOrTabletSafari()
    ? [react()]
    : [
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

          manifest: {
            name: "GloWave",
            short_name: "GloWave",
            description: "Custom PWA with dynamic icon",
            start_url: "/",
            scope: "/",
            display: "standalone",
            orientation: "any",
            background_color: "#FFFF00",
            theme_color: "#000",
            id: "/",
            categories: ["productivity", "utilities"],
            lang: "fr",
            icons: [
              {
                src: "icons/LOGO-512.png",
                sizes: "512x512",
                type: "image/png",
                purpose: "any",
              },
              {
                src: "icons/LOGO-192.png",
                sizes: "192x192",
                type: "image/png",
                purpose: "any",
              },
            ],
          },
        }),
      ],
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },
});
