function buildSw(appId) {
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
      : "/dashboard/";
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

export default function handler(req, res) {
  if (req.method === "OPTIONS") {
    res.setHeader("Access-Control-Allow-Origin", "*");
    res.setHeader("Access-Control-Allow-Methods", "GET, OPTIONS");
    res.setHeader("Access-Control-Allow-Headers", "Content-Type, Authorization");
    res.setHeader("Access-Control-Max-Age", "86400");
    res.status(204).end();
    return;
  }

  if (req.method !== "GET") {
    res.status(405).end();
    return;
  }

  const appId = req.query.id;
  if (!appId) {
    res.status(400).json({ error: "Missing app id" });
    return;
  }

  res.setHeader("Content-Type", "text/javascript; charset=utf-8");
  res.setHeader("Cache-Control", "no-store");
  res.setHeader("Access-Control-Allow-Origin", "*");
  res.setHeader("Access-Control-Allow-Methods", "GET, OPTIONS");
  res.setHeader("Access-Control-Allow-Headers", "Content-Type");
  res.setHeader("Service-Worker-Allowed", "/");
  res.status(200).send(buildSw(appId));
}
