import { useEffect, useState } from "react";

interface AndroidPwaInstallButtonProps {
  onClose: () => void;
}

const AndroidPwaInstallButton = ({ onClose }: AndroidPwaInstallButtonProps) => {
  const [deferredPrompt, setDeferredPrompt] = useState<any>(null);
  const [androidReady, setAndroidReady] = useState(false);

  useEffect(() => {
    const handler = (e: any) => {
      console.log("beforeinstallprompt fired", e);
      if (e && typeof e.prompt === "function") {
        e.preventDefault();
        setDeferredPrompt(e);
        setAndroidReady(true);
      } else {
        console.error("Invalid beforeinstallprompt event", e);
      }
    };
    window.addEventListener("beforeinstallprompt", handler);
    return () => window.removeEventListener("beforeinstallprompt", handler);
  }, []);

  const handleInstallClick = async () => {
    console.log("beforeinstallprompt fired", deferredPrompt);
    if (deferredPrompt) {
      deferredPrompt.prompt();
      await deferredPrompt.userChoice;
      setDeferredPrompt(null);
      setAndroidReady(false);
      onClose();
    }
  };

  return (
    <div className="flex flex-col items-center text-center">
      <p className="mb-4 text-sm text-lavenderGray">
        Add this app to your Android home screen for quick access.
      </p>
      <button
        className="w-full rounded-lg bg-blue-600 py-2 font-medium text-white"
        onClick={handleInstallClick}
      >
        Add to Home Screen
      </button>
    </div>
  );
};

export default AndroidPwaInstallButton;
