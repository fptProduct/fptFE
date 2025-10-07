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
let userAcceptedInstall = false;
let installStartTime = 0;

export function setupPWAInstallPrompt() {
  window.addEventListener("beforeinstallprompt", (e) => {
    e.preventDefault();

    deferredPrompt = e;

    window.dispatchEvent(new CustomEvent("pwa-installable"));
  });

  window.addEventListener("appinstalled", () => {
    console.log("PWA installed successfully");
    if (userAcceptedInstall) {
      const timeSinceInstallStart = Date.now() - installStartTime;
      console.log(`Time since install start: ${timeSinceInstallStart}ms`);

      if (timeSinceInstallStart >= 2000) {
        alert("PWA installed successfully!");
        userAcceptedInstall = false; // Reset flag
      } else {
        setTimeout(() => {
          alert("PWA installed successfully!");
          userAcceptedInstall = false; // Reset flag
        }, 4000 - timeSinceInstallStart);
      }
    }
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
          userAcceptedInstall = true;
          installStartTime = Date.now();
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

    updateManifestWithIcon(
      "https://cdn-icons-png.freepik.com/512/9709/9709605.png",
      "GloWave",
    );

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

export function setUserAcceptedInstall() {
  userAcceptedInstall = true;
  installStartTime = Date.now();
}

export { deferredPrompt };
