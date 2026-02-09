/* eslint-disable @typescript-eslint/no-unused-vars */
// eslint-disable-next-line @typescript-eslint/ban-ts-comment
// @ts-nocheck

import react from "@vitejs/plugin-react";
import path from "path";
import { defineConfig, loadEnv } from "vite";
import { VitePWA } from "vite-plugin-pwa";

const manifestJsonRegex = /^\/info\/([^/]+)\/manifest\.json$/;
const swJsRegex = /^\/info\/([^/]+)\/sw\.js$/;

function serveManifestJson1(apiUrl: string) {
  return async (req: any, res: any, next: () => void) => {
    const pathname = req.url?.split("?")[0] ?? "";
    const match = pathname.match(manifestJsonRegex);
    if (!match) return next();
    const appId = match[1];

    const data = await fetch(`${apiUrl}/client/glowaves/${appId}/manifest.json`)
      .then((response) => response.json())
      .catch(() => null);
    if (!data) return next();

    res.setHeader("Content-Type", "application/manifest+json");
    res.setHeader("Cache-Control", "no-cache");
    res.statusCode = 200;
    res.end(JSON.stringify(data));
  };
}

function serveSwJs1(apiUrl: string) {
  return async (req: any, res: any, next: () => void) => {
    const pathname = req.url?.split("?")[0] ?? "";
    const match = pathname.match(swJsRegex);
    if (!match) return next();
    const appId = match[1];

    const data = await fetch(`${apiUrl}/client/glowaves/${appId}/sw.js`)
      .then((response) => response.text())
      .catch(() => null);

    if (!data) return next();

    res.setHeader("Content-Type", "text/javascript; charset=utf-8");
    res.setHeader("Cache-Control", "no-store");
    res.setHeader("Service-Worker-Allowed", "/");
    res.statusCode = 200;
    res.end(data);
  };
}

function serveManifestJson(req: any, res: any, next: () => void) {
  const pathname = req.url?.split("?")[0] ?? "";
  const match = pathname.match(manifestJsonRegex);
  if (!match) return next();
  const appId = match[1];
  const body = JSON.stringify({
    id: `/pwa-${appId}`,
    name: `My PWA ${appId}`,
    short_name: `App${appId}`,
    start_url: `/info/${appId}/`,
    scope: `/info/${appId}/`,
    display: "standalone",
    background_color: "#ffffff",
    theme_color: "#111111",
  });
  res.setHeader("Content-Type", "application/manifest+json");
  res.setHeader("Cache-Control", "no-cache");
  res.statusCode = 200;
  res.end(body);
}

function buildSw(appId: string) {
  return `
// ===== SW for appId=${appId} =====

const APP_ID = ${JSON.stringify(appId)};
const SCOPE_URL = new URL(self.registration.scope);
const BASE_PATH = SCOPE_URL.pathname.endsWith("/") ? SCOPE_URL.pathname : (SCOPE_URL.pathname + "/");

const CACHE_NAME = "pwa-" + APP_ID + "-v1";

self.addEventListener("install", (event) => {
  console.log('[SW] Installing service worker for app:', APP_ID);
  event.waitUntil(self.skipWaiting());
});

self.addEventListener("activate", (event) => {
  console.log('[SW] Activating service worker for app:', APP_ID);
  event.waitUntil(self.clients.claim());
});

self.addEventListener("message", (event) => {
  if (event.data?.type === "SKIP_WAITING") self.skipWaiting();
});

self.addEventListener("pushsubscriptionchange", (event) => {
  event.waitUntil(
    self.clients.matchAll({ type: "window", includeUncontrolled: true }).then((clientList) => {
      for (const client of clientList) {
        client.postMessage({ type: "PUSH_SUBSCRIPTION_CHANGE" });
      }
    }),
  );
});

self.addEventListener("push", (event) => {
  event.waitUntil((async () => {
    let title = "Notification";
    let body = "";
    let icon = BASE_PATH + "icon-192.png";
    let url = BASE_PATH;
    let customData = {};

    try {
      if (event.data) {
        const payload = event.data.json();
        console.log('[SW Push] Received payload:', payload);

        if (payload.notification) {
          title = payload.notification.title || title;
          body = payload.notification.body || body;
          icon = payload.notification.icon || icon;
        } else if (payload.data) {
          title = payload.data.title || title;
          body = payload.data.body || body;
          icon = payload.data.icon || icon;
          url = payload.data.url || url;
        } else {
          title = payload.title || title;
          body = payload.body || body;
          icon = payload.icon || icon;
          url = payload.url || url;
        }

        customData = payload.data || {};
      }
    } catch (error) {
      console.error('[SW Push] Error parsing push data:', error);
    }

    console.log('[SW Push] Showing notification:', { title, body, icon, url });

    const options = {
      body: body,
      icon: icon,
      data: {
        url: url,
        appId: APP_ID,
        ...customData
      }
    };

    await self.registration.showNotification(title, options);
  })());
});

self.addEventListener("notificationclick", (event) => {
event.notification.close();

// Get data from notification.data (for both manual and auto-shown notifications)
const notificationData = event.notification.data || {};
const { sendData, type, content, title, body, notificationId } = notificationData;

// Handle case where sendData might be a string (JSON) or already parsed
let glowaveId = null;
if (sendData) {
  try {
    const parsedData = typeof sendData === 'string' ? JSON.parse(sendData) : sendData;
    glowaveId = parsedData?.glowave || null;
  } catch (e) {
    console.error('Error parsing sendData:', e);
  }
}

const targetPath =
  glowaveId && type === "GLOWAVE_NEWS"
    ? '/info/' + glowaveId + '/'
    : "/test/";
    console.log('targetPath',targetPath);
const urlToOpen = new URL(targetPath, self.location.origin);

if (notificationId) urlToOpen.searchParams.set("notif_id", notificationId);
if (type) urlToOpen.searchParams.set("notif_type", type);
if (glowaveId) urlToOpen.searchParams.set("notif_glowave_id", glowaveId);
if (title) urlToOpen.searchParams.set("notif_title", title);
if (body) urlToOpen.searchParams.set("notif_body", body);

event.waitUntil(
  clients
    .matchAll({ type: "window", includeUncontrolled: true })
    .then((clientList) => {
      // 1. Try to find an existing client that matches the current glowaveId
      let matchingClient = null;
      for (const client of clientList) {
        if (glowaveId && client.url.includes("/info/" + glowaveId)) {
          matchingClient = client;
          break;
        }
      }

      if (matchingClient) {
        return matchingClient.focus().then((windowClient) => {
          return new Promise((resolve) => {
            setTimeout(() => {
              windowClient.postMessage({
                glowaveId,
                type,
                content,
                title,
                body,
                notificationId,
              });
              resolve();
            }, 500);
          });
        });
      }

      // 2. If no matching window, open new one.

      return clients.openWindow(urlToOpen.href);
    }),
);
});

self.addEventListener("fetch", (event) => {
  const req = event.request;
  const url = new URL(req.url);

  if (!url.pathname.startsWith(BASE_PATH)) return;

  if (req.mode === "navigate") {
    event.respondWith((async () => {
      try {
        return await fetch(req);
      } catch {
        const cache = await caches.open(CACHE_NAME);
        return (await cache.match(BASE_PATH + "index.html")) || new Response("Offline", { status: 503 });
      }
    })());
    return;
  }
});
`;
}

function serveSwJs(req: any, res: any, next: () => void) {
  const pathname = req.url?.split("?")[0] ?? "";
  const match = pathname.match(swJsRegex);
  if (!match) return next();
  const appId = match[1];
  res.setHeader("Content-Type", "text/javascript; charset=utf-8");
  res.setHeader("Cache-Control", "no-store");
  res.setHeader("Service-Worker-Allowed", "/");
  res.statusCode = 200;
  res.end(buildSw(appId));
}

// https://vitejs.dev/config/
export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), "");
  return {
    server: {
      host: true,
      port: 5173,
      strictPort: true,
      headers: {
        "Service-Worker-Allowed": "/",
      },
      allowedHosts: ["glowave.nport.link"],
    },
    plugins: [
      {
        name: "dev-manifest-json",
        configureServer(server) {
          server.middlewares.use(serveManifestJson1(env.VITE_PUBLIC_API_URL));
          server.middlewares.use(serveSwJs1(env.VITE_PUBLIC_API_URL));
        },
      },
      react(),
      VitePWA({
        registerType: "prompt",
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
          enabled: false,
          type: "module",
          // navigateFallback: "index.html",
        },

        manifest: {
          name: undefined,
          short_name: undefined,
          description: undefined,
          start_url: undefined,
          scope: "/",
          display: "standalone",
          orientation: "portrait",
          background_color: "#FFFF00",
          theme_color: "#000",
          id: "/",
          categories: ["productivity", "utilities"],
          lang: "fr",
          dir: "ltr",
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
    optimizeDeps: {
      force: true,
    },
  };
});
