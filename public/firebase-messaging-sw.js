// Firebase Messaging Service Worker
// Import Firebase scripts
importScripts(
  "https://www.gstatic.com/firebasejs/10.7.1/firebase-app-compat.js",
);
importScripts(
  "https://www.gstatic.com/firebasejs/10.7.1/firebase-messaging-compat.js",
);

const firebaseConfig = {
  apiKey: "AIzaSyDnGFgeZnj77nczFdBridVB3yO3KhPq4DI",
  authDomain: "bigfive-7319d.firebaseapp.com",
  projectId: "bigfive-7319d",
  storageBucket: "bigfive-7319d.firebasestorage.app",
  messagingSenderId: "1043421277290",
  appId: "1:1043421277290:web:e611a6a609e28478942e13",
  measurementId: "G-QM6S2PN8V9",
};

// Initialize Firebase
firebase.initializeApp(firebaseConfig);

// Initialize Firebase Messaging
const messaging = firebase.messaging();

let glowaveNotificationId = "";

messaging.onBackgroundMessage((payload) => {
  const { notificationId, type, title, body, sendData, content } = payload.data;

  if (glowaveNotificationId === notificationId) {
    return;
  }

  glowaveNotificationId = notificationId;

  return self.registration.showNotification(title, {
    body,
    icon: "/icons/LOGO-192.png",
    badge: "/icons/LOGO-192.png",
    tag: notificationId || `glowave-${Date.now()}`,
    data: { notificationId, type, sendData, content, body, title },
  });
});

// Focus client when notification is clicked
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
