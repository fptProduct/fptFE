import { loadSavedManifest, updateManifestWithIcon } from "./updateManifest";

export function isPWASupported(): boolean {
  if (isPWAInstalled()) {
    return true;
  }

  return (
    "serviceWorker" in navigator &&
    "PushManager" in window &&
    "Notification" in window
  );
}

export function isPWAInstalled(): boolean {
  if ((navigator as any).standalone) {
    return true;
  }

  if (window.matchMedia("(display-mode: standalone)").matches) {
    return true;
  }

  return false;
}

let deferredPrompt: any;

export function setupPWAInstallPrompt() {
  window.addEventListener("beforeinstallprompt", (e) => {
    e.preventDefault();

    deferredPrompt = e;

    console.log("PWA install prompt ready");

    window.dispatchEvent(new CustomEvent("pwa-installable"));
  });

  window.addEventListener("appinstalled", () => {
    console.log("PWA installed successfully");
    deferredPrompt = null;

    window.dispatchEvent(new CustomEvent("pwa-installed"));
  });
}

// Trigger PWA install prompt
export function showPWAInstallPrompt(): Promise<boolean> {
  return new Promise((resolve) => {
    if (deferredPrompt) {
      deferredPrompt.prompt();

      deferredPrompt.userChoice.then((choiceResult: any) => {
        if (choiceResult.outcome === "accepted") {
          console.log("User accepted PWA install");
          resolve(true);
        } else {
          console.log("User dismissed PWA install");
          resolve(false);
        }
        deferredPrompt = null;
      });
    } else {
      console.log("PWA install prompt not available");
      resolve(false);
    }
  });
}

export function initializePWA() {
  try {
    if (!isPWASupported()) {
      console.warn("PWA not supported in this browser");
      return;
    }

    // Setup install prompt
    setupPWAInstallPrompt();

    const saved = loadSavedManifest();
    if (saved) {
      console.log("Restored saved PWA manifest:", saved);
    } else {
      updateManifestWithIcon(
        "https://cdn-icons-png.freepik.com/512/9709/9709605.png",
        "GloWave",
      );
      console.log("Initialized default PWA manifest");
    }

    // Log PWA status
    // console.log("PWA Status:", {
    //   supported: isPWASupported(),
    //   installed: isPWAInstalled(),
    //   standalone: window.matchMedia("(display-mode: standalone)").matches,
    // });
  } catch (error) {
    console.error("Error initializing PWA:", error);
  }
}

export function refreshPWAManifest() {
  // Remove current manifest
  const manifestLinks = document.querySelectorAll('link[rel="manifest"]');
  manifestLinks.forEach((link) => link.remove());

  // Reload saved manifest
  const saved = loadSavedManifest();
  if (saved) {
    updateManifestWithIcon(saved.icon, saved.appName);
  }
}

export function isServiceWorkerActive(): boolean {
  if (isPWAInstalled()) {
    return true;
  }

  return "serviceWorker" in navigator;
}

export { deferredPrompt };
