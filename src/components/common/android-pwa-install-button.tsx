import { useEffect, useState } from "react";

import {
  deferredPrompt as globalDeferredPrompt,
  showPWAInstallPrompt,
} from "@/utils/pwaDetection";

interface AndroidPwaInstallButtonProps {
  onClose: () => void;
}

const AndroidPwaInstallButton = ({ onClose }: AndroidPwaInstallButtonProps) => {
  const [isInstallReady, setIsInstallReady] = useState(false);
  const [localPrompt, setLocalPrompt] = useState<any>(null);

  useEffect(() => {
    if (globalDeferredPrompt) {
      console.log("Global deferredPrompt:", globalDeferredPrompt);
      setIsInstallReady(true);
    }

    const handleInstallable = () => {
      console.log("pwa-installable event fired");
      setIsInstallReady(true);
    };
    const handleInstalled = () => {
      console.log("pwa-installed event fired");
      setIsInstallReady(false);
    };

    const handleBeforeInstallPrompt = (e: any) => {
      console.log("beforeinstallprompt fired", e);
      if (e && typeof e.prompt === "function") {
        e.preventDefault();
        setLocalPrompt(e);
        setIsInstallReady(true);
      } else {
        console.error("Invalid beforeinstallprompt event", e);
      }
    };
    const handleAppInstalled = () => {
      console.log("appinstalled event fired");
      setIsInstallReady(false);
      setLocalPrompt(null);
    };

    window.addEventListener("pwa-installable", handleInstallable);
    window.addEventListener("pwa-installed", handleInstalled);
    window.addEventListener("beforeinstallprompt", handleBeforeInstallPrompt);
    window.addEventListener("appinstalled", handleAppInstalled);

    return () => {
      window.removeEventListener("pwa-installable", handleInstallable);
      window.removeEventListener("pwa-installed", handleInstalled);
      window.removeEventListener(
        "beforeinstallprompt",
        handleBeforeInstallPrompt,
      );
      window.removeEventListener("appinstalled", handleAppInstalled);
    };
  }, []);

  const handleInstallClick = async () => {
    // Prefer locally captured prompt if available
    if (localPrompt) {
      localPrompt.prompt();
      await localPrompt.userChoice;
      setLocalPrompt(null);
      setIsInstallReady(false);
      onClose();
      return;
    }

    // Fallback to global helper
    const accepted = await showPWAInstallPrompt();
    if (accepted) {
      setIsInstallReady(false);
      onClose();
    }
  };

  return (
    <div className="flex flex-col items-center text-center">
      <p className="mb-4 text-sm text-lavenderGray">
        Add this app to your Android home screen for quick access.
      </p>
      <button
        className="w-full rounded-lg bg-blue-600 py-2 font-medium text-white disabled:cursor-not-allowed disabled:opacity-50"
        onClick={handleInstallClick}
        // disabled={!isInstallReady}
      >
        Add to Home Screen
      </button>
      {!isInstallReady && (
        <p className="mt-2 text-xs text-lavenderGray">
          Waiting for browser to allow installation…
        </p>
      )}
    </div>
  );
};

export default AndroidPwaInstallButton;
