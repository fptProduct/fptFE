// Firebase Messaging Service Worker
// Import Firebase scripts
importScripts(
  "https://www.gstatic.com/firebasejs/10.7.1/firebase-app-compat.js",
);
importScripts(
  "https://www.gstatic.com/firebasejs/10.7.1/firebase-messaging-compat.js",
);

// Initialize Firebase
firebase.initializeApp({
  apiKey: "AIzaSyDnGFgeZnj77nczFdBridVB3yO3KhPq4DI",
  authDomain: "bigfive-7319d.firebaseapp.com",
  projectId: "bigfive-7319d",
  storageBucket: "bigfive-7319d.firebasestorage.app",
  messagingSenderId: "1043421277290",
  appId: "1:1043421277290:web:e611a6a609e28478942e13",
  measurementId: "G-QM6S2PN8V9",
});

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
    tag: notificationId || `glowave-${Date.now()}`,
    data: { notificationId, type, sendData, content, body, title },
  });
});

// Focus client when notification is clicked
self.addEventListener("notificationclick", (event) => {
  event.notification.close();

  const { sendData, type, content, title, body, notificationId } =
    event.notification.data || {};

  const glowaveId = JSON.parse(sendData).glowave;

  event.waitUntil(
    clients
      .matchAll({ type: "window", includeUncontrolled: true })
      .then((clientList) => {
        // 1. Try to find an existing client to focus
        if (clientList.length > 0) {
          const client = clientList[0];
          return client.focus().then((windowClient) => {
            // Use a Promise to ensure the SW stays alive during the timeout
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

        // 2. Open new window with data in URL
        const urlToOpen = new URL(`/info/${glowaveId}`, self.location.origin);

        if (notificationId)
          urlToOpen.searchParams.set("notif_id", notificationId);

        if (type) urlToOpen.searchParams.set("notif_type", type);

        if (glowaveId)
          urlToOpen.searchParams.set("notif_glowave_id", glowaveId);

        if (title) urlToOpen.searchParams.set("notif_title", title);

        if (body) urlToOpen.searchParams.set("notif_body", body);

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
