/**
 * PWA and FCM Boot Workflow
 * Main entry point for initializing PWA features and Firebase Cloud Messaging
 */

import { getFcmTokenWithSw } from "@/app/firebase";

import { getAppIdFromPath, registerAppSw } from "./pwa-utils";

/**
 * Request notification permission (must be called from a user gesture)
 * @returns Promise resolving to the permission status ("granted", "denied", or "default")
 */
export async function requestNotificationPermission(): Promise<
  "granted" | "denied" | "default"
> {
  if (!("Notification" in window)) {
    console.warn("[PWA Boot] Notifications are not supported in this browser");
    return "denied";
  }

  const permission = await Notification.requestPermission();
  return permission;
}

/**
 * Boot PWA and FCM workflow
 *
 * This function:
 * 1. Extracts app ID from URL path
 * 2. Sets up dynamic manifest
 * 3. Checks for service worker support
 * 4. Checks notification permission (must be granted already)
 * 5. Registers service worker
 * 6. Obtains FCM token
 * 7. Registers token with backend
 * 8. Subscribes to a topic
 *
 * Note: Notification permission must be requested separately using
 * requestNotificationPermission() from a user gesture before calling this function.
 *
 * @param topic - Optional topic to subscribe to (defaults to "news")
 * @returns Promise resolving to the FCM token or null
 */
export async function bootPwaAndFcm(): Promise<string | null> {
  try {
    console.log("[PWA Boot] Starting PWA and FCM initialization...");

    // Step 1: Get app ID from path
    const appId = getAppIdFromPath();
    if (!appId) {
      console.warn(
        "[PWA Boot] No app ID found in path. Expected format: /info/{appId}/...",
      );
      return null;
    }
    // console.log(`[PWA Boot] App ID: ${appId}`);

    // // Step 2: Set manifest
    // setManifest(appId);

    // Step 3: Check service worker support
    if (!("serviceWorker" in navigator)) {
      console.warn(
        "[PWA Boot] Service workers are not supported in this browser",
      );
      return null;
    }

    // Step 4: Check notification permission
    // Note: requestPermission() can only be called from a user gesture
    // So we check the current permission status instead
    let permission = Notification.permission;
    console.log(`[PWA Boot] Current notification permission: ${permission}`);

    if (permission === "default") {
      console.warn(
        "[PWA Boot] Notification permission not yet requested. Permission must be requested from a user gesture.",
      );

      permission = await Notification.requestPermission();
    }

    if (permission !== "granted") {
      console.warn(`[PWA Boot] Notification permission denied: ${permission}`);
      return null;
    }

    console.log("[PWA Boot] Notification permission:", permission);
    console.log("[PWA Boot] Notification permission already granted");

    // Step 5: Register service worker
    console.log("[PWA Boot] Registering service worker...");
    const swReg = await registerAppSw(appId);
    console.log("[PWA Boot] Service worker registered:", swReg);

    // CRITICAL: Verify we're using the correct service worker scope
    const expectedScope = `${window.location.origin}/info/${appId}/`;
    console.log("[PWA Boot] Expected scope:", expectedScope);
    console.log("[PWA Boot] Actual scope:", swReg.scope);

    if (swReg.scope !== expectedScope) {
      console.error("[PWA Boot] ⚠️ SERVICE WORKER SCOPE MISMATCH!");
      console.error(
        "[PWA Boot] This may cause FCM token sharing between apps!",
      );
      console.error("[PWA Boot] Expected:", expectedScope);
      console.error("[PWA Boot] Got:", swReg.scope);
    } else {
      console.log("[PWA Boot] ✅ Service worker scope is correct");
    }

    // Wait for service worker to activate
    console.log("[PWA Boot] Waiting for service worker to activate...");
    const sw = swReg.installing || swReg.waiting || swReg.active;

    if (sw) {
      console.log(`[PWA Boot] Service worker current state: ${sw.state}`);

      if (sw.state !== "activated") {
        // Wait for activation with timeout
        await new Promise<void>((resolve) => {
          const timeout = setTimeout(() => {
            console.warn(
              "[PWA Boot] Service worker activation timeout, continuing anyway...",
            );
            resolve();
          }, 3000); // Shorter timeout - 3 seconds

          const handler = () => {
            console.log(
              `[PWA Boot] Service worker state changed to: ${sw.state}`,
            );
            if (sw.state === "activated") {
              clearTimeout(timeout);
              sw.removeEventListener("statechange", handler);
              resolve();
            }
          };

          sw.addEventListener("statechange", handler);

          // If already activated, resolve immediately
          if (sw.state === "activated") {
            clearTimeout(timeout);
            sw.removeEventListener("statechange", handler);
            resolve();
          }
        });
      }

      console.log(`[PWA Boot] Service worker final state: ${sw.state}`);
    } else {
      console.warn("[PWA Boot] No service worker found in registration");
    }

    // Step 6: Get FCM token
    console.log("[PWA Boot] Obtaining FCM token...");
    const token = await getFcmTokenWithSw(swReg, appId);
    if (!token) {
      console.warn("[PWA Boot] Failed to obtain FCM token");
      return null;
    }
    console.log(`[PWA Boot] ✅ FCM token obtained`);
    console.log(
      `[PWA Boot] Token (first 30 chars): ${token.substring(0, 30)}...`,
    );
    console.log(
      `[PWA Boot] Token (last 10 chars): ...${token.substring(token.length - 10)}`,
    );
    console.log(`[PWA Boot] Token length: ${token.length}`);

    // // Step 7: Register token with backend
    // console.log("[PWA Boot] Registering token with backend...");
    // const registerResponse = await fetch(
    //   "https://330lf4mm-9002.asse.devtunnels.ms/api/fcm/register",
    //   {
    //     method: "POST",
    //     headers: { "Content-Type": "application/json" },
    //     body: JSON.stringify({ appId, token }),
    //   },
    // );

    // if (!registerResponse.ok) {
    //   const error = await registerResponse.json();
    //   console.error("[PWA Boot] Failed to register token:", error);
    //   throw new Error(error.error || "Failed to register token");
    // }

    // const registerResult = await registerResponse.json();
    // console.log("[PWA Boot] Token registered successfully:", registerResult);

    // // Step 8: Subscribe to topic
    // console.log(`[PWA Boot] Subscribing to topic: ${topic}...`);
    // const subscribeResponse = await fetch(
    //   "https://330lf4mm-9002.asse.devtunnels.ms/api/fcm/subscribe",
    //   {
    //     method: "POST",
    //     headers: { "Content-Type": "application/json" },
    //     body: JSON.stringify({ appId, token, topic }),
    //   },
    // );

    // if (!subscribeResponse.ok) {
    //   const error = await subscribeResponse.json();
    //   console.error("[PWA Boot] Failed to subscribe to topic:", error);
    //   throw new Error(error.error || "Failed to subscribe to topic");
    // }

    // const subscribeResult = await subscribeResponse.json();
    // console.log(
    //   "[PWA Boot] Subscribed to topic successfully:",
    //   subscribeResult,
    // );

    // console.log("[PWA Boot] ✅ PWA and FCM initialization complete!");
    return token;
  } catch (error) {
    console.error("[PWA Boot] Error during boot:", error);
    return null;
  }
}
