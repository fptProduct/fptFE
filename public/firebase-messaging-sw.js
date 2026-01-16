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

  const { sendData, type, content, title, body } =
    event.notification.data || {};

  const glowaveId = JSON.parse(sendData).glowave;

  event.waitUntil(
    clients
      .matchAll({ type: "window", includeUncontrolled: true })
      .then((clientList) => {
        // 1. Try to find an existing client to focus
        if (clientList.length > 0) {
          const client = clientList[0];
          // Focus the client
          return client.focus().then(() => {
            setTimeout(() => {
              client.postMessage({
                glowaveId,
                type,
                content,
                title,
                body,
              });
            }, 500);
          });
        }

        // 2. If no client exists, open a new window
        // Get the current origin and construct the URL
        const urlToOpen = new URL(`/info/${glowaveId}`, self.location.origin)
          .href;

        // Try to open the URL
        return clients.openWindow(urlToOpen).then((windowClient) => {
          if (windowClient) {
            setTimeout(() => {
              windowClient.postMessage({
                glowaveId,
                type,
                content,
                title,
                body,
              });
            }, 1000);
          }
          return windowClient;
        });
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
