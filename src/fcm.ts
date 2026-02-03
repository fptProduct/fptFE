import { deleteToken } from "firebase/messaging";

// import { onMessage } from "firebase/messaging";

export async function requestPermission() { }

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
