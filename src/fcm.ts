import { deleteToken, getToken } from "firebase/messaging";

// import { MessageTopicActions } from "./services/message-topic/actions";
import { messaging } from "./firebase";

export async function requestPermission() {
  const permission = await Notification.requestPermission();

  if (permission === "granted") {
    // Register service worker
    const registration = await navigator.serviceWorker.register(
      "/firebase-messaging-sw.js",
    );

    const token = await getToken(messaging, {
      vapidKey: import.meta.env.VITE_PUBLIC_VAPID_KEY,
      serviceWorkerRegistration: registration,
    });

    console.log("FCM Token:", token);
    return token;
  } else {
    console.warn("Notification permission not granted.");
    return null;
  }
}

// Foreground message listener
export function listenForegroundMessages() {
  // Custom foreground notifications are disabled.
  // If needed later, re-enable onMessage and show Notification here.
  // onMessage(messaging, (payload) => {
  //   console.log("Foreground message:", payload);
  //   new Notification(payload.notification?.title ?? "New Message", {
  //     body: payload.notification?.body,
  //   });
  // });
}

export async function removeFcmToken() {
  try {
    const deleted = await deleteToken(messaging);
    if (deleted) {
      console.log("FCM token deleted successfully.");
    } else {
      console.log("No FCM token to delete.");
    }
  } catch (err) {
    console.error("Unable to delete token.", err);
  }
}
