/**
 * PWA Utility Functions
 * Helper functions for Progressive Web App setup and configuration
 */

import { getBackendManifestUrl } from "@/utils/updateManifest";

/**
 * Extract app ID from the current URL pathname
 * Expected format: /app/{appId}/...
 * @returns The app ID or null if not found
 */
export function getAppIdFromPath(): string | null {
  if (typeof window === "undefined") return null;

  const parts = window.location.pathname.split("/").filter(Boolean);
  // /app/123/... -> ["app", "123", ...]
  if (parts[0] === "info" && parts[1]) {
    return parts[1];
  }
  return null;
}

/**
 * Dynamically set or update the manifest link element
 * @param appId - The application ID
 */
export function setManifest(appId: string): void {
  // const href = `/info/${appId}/manifest.json`;
  const href = getBackendManifestUrl(appId);
  let link = document.querySelector(
    'link[rel="manifest"]',
  ) as HTMLLinkElement | null;

  if (!link) {
    link = document.createElement("link");
    link.rel = "manifest";
    document.head.appendChild(link);
  }

  link.href = href;
  console.log(`[PWA] Manifest set to: ${href}`);
}

const API_BASE_URL = "https://ml6d7340-3005.asse.devtunnels.ms/api/v1.0/client";

/**
 * Register a service worker scoped to a specific app
 * @param appId - The application ID
 * @returns Promise resolving to the ServiceWorkerRegistration
 */
export async function registerAppSw(
  appId: string,
): Promise<ServiceWorkerRegistration> {
  const apiSwUrl = `${API_BASE_URL}/glowaves/${appId}/sw.js`;
  const scope = `/info/${appId}/`;
  // Always register same-origin URL; when API is cross-origin, server (Vite/Vercel) proxies to backend
  const finalSwUrl = `/info/${appId}/sw.js`;

  console.log(
    `[PWA] Registering service worker: ${finalSwUrl} (backend: ${apiSwUrl}) scope: ${scope}`,
  );

  try {
    const registration = await navigator.serviceWorker.register(finalSwUrl, {
      scope,
      updateViaCache: "none",
    });

    console.log(`[PWA] Service worker registered successfully`);
    console.log(`[PWA] Registration state:`, {
      installing: registration.installing?.state,
      waiting: registration.waiting?.state,
      active: registration.active?.state,
      scope: registration.scope,
    });

    // Listen for updates
    registration.addEventListener("updatefound", () => {
      const newWorker = registration.installing;
      console.log(
        "[PWA] Service worker update found, new worker state:",
        newWorker?.state,
      );

      newWorker?.addEventListener("statechange", () => {
        console.log("[PWA] New service worker state:", newWorker.state);
      });
    });

    return registration;
  } catch (error) {
    console.error("[PWA] Service worker registration failed:", error);
    throw error;
  }
}
