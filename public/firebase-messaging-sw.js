// Firebase Messaging Service Worker
// Import Firebase scripts
importScripts(
  "https://www.gstatic.com/firebasejs/10.7.1/firebase-app-compat.js",
);
importScripts(
  "https://www.gstatic.com/firebasejs/10.7.1/firebase-messaging-compat.js",
);

/**
 * IMPORTANT:
 * - This SW file is in /public so it cannot read Vite env directly.
 * - We will receive firebaseConfig from the app via postMessage:
 *   { type: "INIT_FIREBASE", payload: firebaseConfig }
 */

let messaging = null;
let firebaseReadyResolve;
const firebaseReady = new Promise((resolve) => {
  firebaseReadyResolve = resolve;
});

let isFirebaseInitialized = false;

// Optional: if background message arrives before init completes, we queue it.
const pendingBackgroundPayloads = [];

// Receive config from client (React app)
self.addEventListener("message", (event) => {
  const data = event?.data;

  if (
    data?.type === "INIT_FIREBASE" &&
    data?.payload &&
    !isFirebaseInitialized
  ) {
    try {
      firebase.initializeApp(data.payload);
      messaging = firebase.messaging();
      isFirebaseInitialized = true;

      // Setup background handler after init
      setupBackgroundMessageHandler();

      // Flush queued payloads (if any)
      if (pendingBackgroundPayloads.length) {
        pendingBackgroundPayloads
          .splice(0)
          .forEach((p) => handleBackgroundMessage(p));
      }

      firebaseReadyResolve(true);
    } catch (e) {
      console.error("[SW] Failed to initialize Firebase:", e);
    }
  }
});

let glowaveNotificationId = "";

/**
 * Separate handler so we can call it both directly & from queue.
 */
function handleBackgroundMessage(payload) {
  try {
    const { notificationId, type, title, body, sendData, content } =
      payload?.data || {};

    if (!title && !body) return;

    if (glowaveNotificationId === notificationId) return;
    glowaveNotificationId = notificationId;

    return self.registration.showNotification(title, {
      body,
      icon: "/icons/LOGO-192.png",
      badge: "/icons/LOGO-192.png",
      tag: notificationId || `glowave-${Date.now()}`,
      data: { notificationId, type, sendData, content, body, title },
    });
  } catch (e) {
    console.error("[SW] handleBackgroundMessage error:", e);
  }
}

function setupBackgroundMessageHandler() {
  if (!messaging || !messaging.onBackgroundMessage) return;

  messaging.onBackgroundMessage((payload) => {
    // If init somehow not ready, queue
    if (!isFirebaseInitialized) {
      pendingBackgroundPayloads.push(payload);
      return;
    }
    return handleBackgroundMessage(payload);
  });
}

// Focus client when notification is clicked
self.addEventListener("notificationclick", (event) => {
  event.notification.close();

  // Get data from notification.data (for both manual and auto-shown notifications)
  const notificationData = event.notification.data || {};
  const { sendData, type, content, title, body, notificationId } =
    notificationData;

  // Handle case where sendData might be a string (JSON) or already parsed
  let glowaveId = null;
  if (sendData) {
    try {
      const parsedData =
        typeof sendData === "string" ? JSON.parse(sendData) : sendData;
      glowaveId = parsedData?.glowave || null;
    } catch (e) {
      console.error("Error parsing sendData:", e);
    }
  }

  const targetPath =
    glowaveId && type === "GLOWAVE_NEWS"
      ? `/info/${glowaveId}/`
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
          if (glowaveId && client.url.includes(`/info/${glowaveId}`)) {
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

// Handle service worker installation
self.addEventListener("install", (event) => {
  self.skipWaiting();
});

// Handle service worker activation
self.addEventListener("activate", (event) => {
  event.waitUntil(self.clients.claim());
});
