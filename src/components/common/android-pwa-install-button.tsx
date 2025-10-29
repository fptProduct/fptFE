import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import { useParams } from "react-router";

import useHandleError from "@/hooks/use-handle-error";
import { GlowaveActions } from "@/services/glowave/actions";
import {
  deferredPrompt as globalDeferredPrompt,
  setUserAcceptedInstall,
  showPWAInstallPrompt,
} from "@/utils/pwaDetection";
import { updateManifestWithIcon } from "@/utils/updateManifest";

import CommonButton from "./button";

interface AndroidPwaInstallButtonProps {
  onClose: () => void;
  avatarPwa: string;
  appName: string;
}

const AndroidPwaInstallButton = ({
  onClose,
  avatarPwa,
  appName,
}: AndroidPwaInstallButtonProps) => {
  const handleError = useHandleError();

  const [isInstallReady, setIsInstallReady] = useState(false);
  const [localPrompt, setLocalPrompt] = useState<any>(null);
  const { id } = useParams<{ id: string }>();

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
    const handleAppInstalled = async () => {
      try {
        await GlowaveActions.OnInstallation(id as string);
        toast.success("Installation android + 1");
      } catch (error) {
        handleError(error);
      } finally {
        setIsInstallReady(false);
        setLocalPrompt(null);
      }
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
    // Update manifest with custom data
    updateManifestWithIcon(avatarPwa, appName);

    // Wait a bit for manifest to be applied
    await new Promise((resolve) => setTimeout(resolve, 100));

    // Prefer locally captured prompt if available
    if (localPrompt) {
      localPrompt.prompt();
      const choiceResult = await localPrompt.userChoice;
      if (choiceResult.outcome === "accepted") {
        console.log("User accepted PWA install via local prompt");
        setUserAcceptedInstall();
      } else {
        console.log("User dismissed PWA install via local prompt");
      }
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
      <CommonButton
        onClick={handleInstallClick}
        // disabled={!isInstallReady}
      >
        Add to Home Screen
      </CommonButton>
      {!isInstallReady && (
        <p className="mt-2 text-xs text-lavenderGray">
          Waiting for browser to allow installation…
        </p>
      )}
    </div>
  );
};

export default AndroidPwaInstallButton;
