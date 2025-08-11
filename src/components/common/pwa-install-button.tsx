import { useEffect, useState } from "react";

import { isPWAInstalled, showPWAInstallPrompt } from "@/utils/pwaDetection";

import CommonButton from "./button";

interface PWAInstallButtonProps {
  className?: string;
  children?: React.ReactNode;
}

const PWAInstallButton = ({ className, children }: PWAInstallButtonProps) => {
  const [canInstall, setCanInstall] = useState(false);
  const [isInstalled, setIsInstalled] = useState(false);
  const [isInstalling, setIsInstalling] = useState(false);

  useEffect(() => {
    setIsInstalled(isPWAInstalled());

    const handleInstallable = () => {
      setCanInstall(true);
      console.log("PWA installable event received");
    };

    const handleInstalled = () => {
      setIsInstalled(true);
      setCanInstall(false);
      setIsInstalling(false);
      console.log("PWA installed event received");
    };

    window.addEventListener("pwa-installable", handleInstallable);
    window.addEventListener("pwa-installed", handleInstalled);

    return () => {
      window.removeEventListener("pwa-installable", handleInstallable);
      window.removeEventListener("pwa-installed", handleInstalled);
    };
  }, []);

  const handleInstall = async () => {
    if (!canInstall || isInstalling) return;

    setIsInstalling(true);
    try {
      const success = await showPWAInstallPrompt();
      if (success) {
        setIsInstalled(true);
        setCanInstall(false);
      }
    } catch (error) {
      console.error("Error installing PWA:", error);
    } finally {
      setIsInstalling(false);
    }
  };

  if (isInstalled || (!canInstall && !isInstalling)) {
    return null;
  }

  return (
    <CommonButton
      variant="primary"
      className={className}
      onClick={handleInstall}
      disabled={isInstalling}
    >
      {isInstalling ? (
        <>
          <div className="h-4 w-4 animate-spin rounded-full border-2 border-current border-t-transparent" />
          <span>Setting...</span>
        </>
      ) : (
        children || (
          <>
            <span>📱</span>
            <span>Install App</span>
          </>
        )
      )}
    </CommonButton>
  );
};

export default PWAInstallButton;
