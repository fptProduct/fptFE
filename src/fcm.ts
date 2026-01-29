import { deleteToken, getToken } from "firebase/messaging";

import { AppActions } from "./services/app/actions";
import { MessageTopicActions } from "./services/message-topic/actions";
import { isMobileOrTabletSafari } from "./utils/check-ios";
import { isPWAInstalled } from "./utils/pwaDetection";
// import { onMessage } from "firebase/messaging";
import { messaging } from "./firebase";

export async function requestPermission() {
  const isIOSSafari = isMobileOrTabletSafari();
  const isStandalone = isPWAInstalled();
  const accessToken = AppActions.getAccessToken();

  if (isIOSSafari && !isStandalone) {
    return null;
  }

  // if (!isStandalone) {
  //   return null;
  // }

  let permission = Notification.permission;

  if (permission === "denied") {
    console.warn("Notification permission denied.");
    return null;
  }

  if (permission === "default") {
    permission = await Notification.requestPermission();
  }

  if (permission === "granted") {
    const registration = await navigator.serviceWorker.register(
      "/firebase-messaging-sw.js",
    );

    const readyRegistration = await navigator.serviceWorker.ready;

    if (!readyRegistration.active) {
      throw new Error("Service Worker is not active");
    }

    const token = await getToken(messaging, {
      vapidKey: import.meta.env.VITE_PUBLIC_VAPID_KEY,
      serviceWorkerRegistration: registration,
    });

    if (token) {
      AppActions.setFcmToken(token);
      if (accessToken) {
        try {
          await MessageTopicActions.SubscribeMessageTopic(token);
          // eslint-disable-next-line @typescript-eslint/no-unused-vars
        } catch (error) {
          // console.warn("FCM subscription failed:", error);
        }
      }
    }

    // return token;
  }

  // re-use registration if exists
  const existing = await navigator.serviceWorker.getRegistration("/");
  const registration =
    existing ||
    (await navigator.serviceWorker.register("/firebase-messaging-sw.js", {
      scope: "/",
    }));

  await navigator.serviceWorker.ready;

  const token = await getToken(messaging, {
    vapidKey: import.meta.env.VITE_PUBLIC_VAPID_KEY,
    serviceWorkerRegistration: registration,
  });

  if (token) {
    AppActions.setFcmToken(token);
    const accessToken = AppActions.getAccessToken();
    if (accessToken) {
      try {
        await MessageTopicActions.SubscribeMessageTopic(token);
      } catch (error) {
        console.warn("FCM subscription failed:", error);
      }
    }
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
