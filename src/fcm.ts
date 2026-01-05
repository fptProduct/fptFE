import { deleteToken, getToken } from "firebase/messaging";

import { isMobileOrTabletSafari } from "./utils/check-ios";
import { isPWAInstalled } from "./utils/pwaDetection";
// import { onMessage } from "firebase/messaging";
import { messaging } from "./firebase";

export async function requestPermission() {
  const isIOSSafari = isMobileOrTabletSafari();
  const isStandalone = isPWAInstalled();

  if (isIOSSafari && !isStandalone) {
    return null;
  }

  let permission = Notification.permission;

  if (permission === "denied") {
    console.warn("Notification permission denied.");
    return null;
  }

  if (permission === "default") {
    permission = await Notification.requestPermission();
  }

  if (permission === "granted") {
    // const registration = await navigator.serviceWorker.register(
    //   "/firebase-messaging-sw.js",
    // );

    const registration = await navigator.serviceWorker.ready;

    const token = await getToken(messaging, {
      vapidKey: import.meta.env.VITE_PUBLIC_VAPID_KEY,
      serviceWorkerRegistration: registration,
    });

    return token;
  } else {
    console.warn("Notification permission not granted.");

    return null;
  }
}

// Foreground message listener
// export function listenFCM() {
//   // Custom foreground notifications are disabled.
//   // If needed later, re-enable onMessage and show Notification here.
//   onMessage(messaging, (payload) => {
//     console.log(" FCM foreground:", payload);
//   });
// }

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
