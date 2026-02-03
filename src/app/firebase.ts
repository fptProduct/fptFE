import { FirebaseApp, getApp, initializeApp } from "firebase/app";
import { getMessaging, getToken, isSupported } from "firebase/messaging";

const firebaseConfig = {
  // apiKey: "AIzaSyBBMEBtZ3ifohXL7-StFbDAezSXebXFT_I",
  // authDomain: "developer-of.firebaseapp.com",
  // projectId: "developer-of",
  // storageBucket: "developer-of.firebasestorage.app",
  // messagingSenderId: "857652018174",
  // appId: "1:857652018174:web:c250cc74a0e52fc63d5eaf",
  // measurementId: "G-8VT75TN9RZ",

  apiKey: "AIzaSyDnGFgeZnj77nczFdBridVB3yO3KhPq4DI",
  authDomain: "bigfive-7319d.firebaseapp.com",
  projectId: "bigfive-7319d",
  storageBucket: "bigfive-7319d.firebasestorage.app",
  messagingSenderId: "1043421277290",
  appId: "1:1043421277290:web:e611a6a609e28478942e13",
  measurementId: "G-QM6S2PN8V9",
};

// Default Firebase app (for backward compatibility)
export const fbApp = initializeApp(firebaseConfig);

/**
 * Get or create a Firebase app instance for a specific appId
 * This ensures each app has its own Firebase instance and can get unique FCM tokens
 */
function getFirebaseAppForAppId(appId: string): FirebaseApp {
  const appName = `app-${appId}`;

  try {
    // Try to get existing app
    return getApp(appName);
  } catch {
    // App doesn't exist, create it
    console.log(
      `[Firebase] Creating new Firebase app instance for: ${appName}`,
    );
    return initializeApp(firebaseConfig, appName);
  }
}

export async function getFcmTokenWithSw(
  swReg: ServiceWorkerRegistration,
  appId?: string,
) {
  console.log("[getFcmTokenWithSw] Starting...");
  console.log("[getFcmTokenWithSw] App ID:", appId);
  console.log(
    "[getFcmTokenWithSw] Using service worker with scope:",
    swReg.scope,
  );

  const supported = await isSupported();
  if (!supported) {
    console.log("[getFcmTokenWithSw] FCM not supported");
    return null;
  }

  // Check service worker state
  const sw = swReg.installing || swReg.waiting || swReg.active;
  if (sw) {
    console.log(`[getFcmTokenWithSw] Service worker state: ${sw.state}`);
  } else {
    console.error(
      "[getFcmTokenWithSw] No service worker found in registration",
    );
    return null;
  }

  // CRITICAL: Use app-specific Firebase instance to get unique tokens
  const firebaseApp = appId ? getFirebaseAppForAppId(appId) : fbApp;
  console.log("[getFcmTokenWithSw] Using Firebase app:", firebaseApp.name);

  const messaging = getMessaging(firebaseApp);
  const vapidKey =
    "BJba85oXWrJ_Ky7wszE9GFYY1T9L1p1I8h1UDjCtLmqc_dexMv0jDIcwPX8d7YzReuAMoAosl6o2Qby3TLFzYZ4";
  // const vapidKey =
  // "BAzNfLxZQl6nt-YbwbhsQkxTeQojgyG-wontH7Gdzm_yZzsTHfDpN_vIG8M-vG4YPlgfoKLASiXHovSpSXcWK5E";

  try {
    // Generate token for this specific Firebase app instance + service worker
    console.log("[getFcmTokenWithSw] Generating token for app:", appId);
    const token = await getToken(messaging, {
      vapidKey,
      serviceWorkerRegistration: swReg,
    });

    if (token) {
      console.log("[getFcmTokenWithSw] ✅ Token obtained for app:", appId);
      console.log("[getFcmTokenWithSw] Token fingerprint:", {
        first30: token.substring(0, 30),
        last10: token.substring(token.length - 10),
        length: token.length,
      });
    } else {
      console.log("[getFcmTokenWithSw] No token returned");
    }

    return token || null;
  } catch (error) {
    console.error("[getFcmTokenWithSw] Error getting token:", error);
    return null;
  }
}
