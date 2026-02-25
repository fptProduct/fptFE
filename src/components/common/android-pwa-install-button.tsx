import { useEffect, useState } from "react";
import { useParams } from "react-router";

import useHandleError from "@/hooks/use-handle-error";
// import { GlowaveActions } from "@/services/glowave/actions";
import {
  deferredPrompt as globalDeferredPrompt,
  showPWAInstallPrompt,
} from "@/utils/pwaDetection";
import { updateManifestWithIcon } from "@/utils/updateManifest";

import CommonButton from "./button";

interface AndroidPwaInstallButtonProps {
  onClose: () => void;
  avatarPwa: string;
  appName: string;
  onAlreadyInstalled?: () => void;
}

const AndroidPwaInstallButton = ({
  onClose,
  avatarPwa,
  appName,
  onAlreadyInstalled,
}: AndroidPwaInstallButtonProps) => {
  const handleError = useHandleError();
  const { id } = useParams<{ id: string }>();
  const manifestKey = id ?? "default";

  const [isInstallReady, setIsInstallReady] = useState(false);
  const [isInstalling, setIsInstalling] = useState(false);
  const [localPrompt, setLocalPrompt] = useState<any>(null);
  const [manifestUpdated, setManifestUpdated] = useState(false);
  const [lastManifestKey, setLastManifestKey] = useState<string | null>(null);

  useEffect(() => {
    // Check if app is already installed (only relevant when accessed from browser)
    // If beforeinstallprompt event exists, app is not installed or was uninstalled
    const installedKey = `pwa_installed_${manifestKey}`;
    const isInstalled = localStorage.getItem(installedKey) === "true";

    if (
      isInstalled &&
      !globalDeferredPrompt &&
      !localPrompt &&
      onAlreadyInstalled
    ) {
      // Wait a bit to see if beforeinstallprompt event fires
      const timer = setTimeout(() => {
        // Double check - if still no prompt, app is installed
        if (!localPrompt && !globalDeferredPrompt) {
          onAlreadyInstalled();
        }
      }, 500);
      return () => clearTimeout(timer);
    }
  }, [onAlreadyInstalled, manifestKey, localPrompt]);

  useEffect(() => {
    const savedIcon =
      localStorage.getItem(`customIcon_${manifestKey}`) ||
      localStorage.getItem("customIcon");
    const savedAppName =
      localStorage.getItem(`customAppName_${manifestKey}`) ||
      localStorage.getItem("customAppName");

    const needsManifestRefresh =
      !manifestUpdated ||
      lastManifestKey !== manifestKey ||
      savedIcon !== avatarPwa ||
      savedAppName !== appName;

    if (needsManifestRefresh) {
      updateManifestWithIcon(avatarPwa, appName, manifestKey);
      setManifestUpdated(true);
      setLastManifestKey(manifestKey);
    }

    if (globalDeferredPrompt) {
      setIsInstallReady(true);
    }

    const handleInstallable = () => {
      setIsInstallReady(true);
    };
    const handleInstalled = () => {
      setIsInstallReady(false);
    };

    const handleBeforeInstallPrompt = (e: any) => {
      if (e && typeof e.prompt === "function") {
        e.preventDefault();
        setLocalPrompt(e);
        setIsInstallReady(true);
      } else {
        console.error("Invalid beforeinstallprompt event", e);
      }
    };
    const handleAppInstalled = async () => {
      setIsInstallReady(false);
      setLocalPrompt(null);
      setIsInstalling(false);

      const installedKey = `pwa_installed_${manifestKey}`;
      localStorage.setItem(installedKey, "true");

      // Dispatch custom event to notify parent component
      window.dispatchEvent(new CustomEvent("pwa-installed"));

      // Hidden: POST download/install statistics (Android PWA install event)
      // try {
      //   await GlowaveActions.OnInstallation(id as string);
      // } catch (error) {
      //   console.error("Failed to track installation:", error);
      //   handleError(error);
      // }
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
  }, [
    avatarPwa,
    appName,
    handleError,
    id,
    lastManifestKey,
    manifestKey,
    manifestUpdated,
  ]);

  const handleInstallClick = async () => {
    if (isInstalling || !isInstallReady) {
      return;
    }

    // Check if app is already installed (only relevant when accessed from browser)
    // If beforeinstallprompt exists, app is not installed
    if (localPrompt || globalDeferredPrompt) {
      // App is not installed, proceed with installation
    } else {
      // No prompt available - check localStorage
      const installedKey = `pwa_installed_${manifestKey}`;
      const isInstalled = localStorage.getItem(installedKey) === "true";
      if (isInstalled) {
        if (onAlreadyInstalled) {
          onAlreadyInstalled();
        }
        onClose();
        return;
      }
    }

    setIsInstalling(true);

    try {
      // Prefer locally captured prompt if available
      const promptToUse = localPrompt || globalDeferredPrompt;

      if (promptToUse && typeof promptToUse.prompt === "function") {
        try {
          await promptToUse.prompt();
          const choiceResult = await promptToUse.userChoice;

          if (choiceResult.outcome === "accepted") {
            // API call will be handled by appinstalled event listener
          } else {
            setLocalPrompt(null);
            setIsInstallReady(false);
            setIsInstalling(false);
          }
        } catch (error) {
          console.error("Error showing install prompt:", error);
          setIsInstalling(false);
        }

        // Close modal quickly without waiting for API
        onClose();
        return;
      }

      // Fallback to global helper if prompt not available
      const accepted = await showPWAInstallPrompt();

      if (accepted) {
        // API call will be handled by appinstalled event listener
      }

      setIsInstallReady(false);
      setIsInstalling(false);
      onClose();
    } catch (error) {
      console.error("Error during install:", error);
      setIsInstalling(false);
      setIsInstallReady(false);
      onClose();
    }
  };

  return (
    <div className="flex flex-col items-center text-center">
      <img
        src={avatarPwa}
        alt="logo"
        className="mb-3 size-12 rounded-md object-cover"
      />
      <p className="mb-4 text-sm text-lavenderGray">
        Ajoutez cette application à votre écran d'accueil Android pour un accès
        rapide.
      </p>
      <CommonButton
        onClick={handleInstallClick}
        disabled={!isInstallReady || isInstalling}
      >
        {isInstalling ? "Installation…" : "Ajouter à l'écran d'accueil"}
      </CommonButton>
      {!isInstallReady && !isInstalling && (
        <p className="mt-2 text-xs text-lavenderGray">
          En attente de l'autorisation du navigateur pour l'installation…
        </p>
      )}
      {isInstalling && (
        <p className="mt-2 text-xs text-lavenderGray">Veuillez patienter…</p>
      )}
    </div>
  );
};

export default AndroidPwaInstallButton;
