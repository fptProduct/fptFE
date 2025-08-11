import { useEffect, useState } from "react";

import {
  isPWAInstalled,
  isPWASupported,
  isServiceWorkerActive,
} from "@/utils/pwaDetection";

interface PWADebugProps {
  show?: boolean;
}

const PWADebug = ({ show = false }: PWADebugProps) => {
  const [pwaStatus, setPwaStatus] = useState<any>({});

  useEffect(() => {
    const checkPWAStatus = () => {
      const status = {
        supported: isPWASupported(),
        installed: isPWAInstalled(),
        standalone: window.matchMedia("(display-mode: standalone)").matches,
        serviceWorker: isServiceWorkerActive(),
        userAgent: navigator.userAgent,
        manifest: null as any,
      };

      // Check manifest
      try {
        const manifestLink = document.querySelector('link[rel="manifest"]');
        if (manifestLink) {
          status.manifest = {
            href: manifestLink.getAttribute("href"),
            crossorigin: manifestLink.getAttribute("crossorigin"),
          };
        }
      } catch (error) {
        status.manifest = { error: error };
      }

      setPwaStatus(status);
    };

    checkPWAStatus();
  }, []);

  if (!show) return null;

  return (
    <div className="fixed bottom-4 right-4 z-50 max-w-sm rounded-lg bg-black/80 p-4 text-white backdrop-blur-sm">
      <h3 className="mb-2 font-bold">PWA Debug Info</h3>
      <div className="space-y-1 text-xs">
        <div>
          <strong>Supported:</strong> {pwaStatus.supported ? "✅" : "❌"}
        </div>
        <div>
          <strong>Installed:</strong> {pwaStatus.installed ? "✅" : "❌"}
        </div>
        <div>
          <strong>Standalone:</strong> {pwaStatus.standalone ? "✅" : "❌"}
        </div>
        <div>
          <strong>Manifest:</strong> {pwaStatus.manifest ? "✅" : "❌"}
        </div>
        <div>
          <strong>Service Worker:</strong>{" "}
          {pwaStatus.serviceWorker ? "✅" : "❌"}
        </div>
        <div className="mt-2 text-xs opacity-70">
          <div>UA: {pwaStatus.userAgent?.substring(0, 50)}...</div>
        </div>
      </div>
    </div>
  );
};

export default PWADebug;
