import { useEffect, useState } from "react";

interface AndroidPwaInstallButtonProps {
  onClose: () => void;
}

const AndroidPwaInstallButton = ({ onClose }: AndroidPwaInstallButtonProps) => {
  const [deferredPrompt, setDeferredPrompt] = useState<any>(null);
  const [androidReady, setAndroidReady] = useState(false);

  useEffect(() => {
    const handler = (e: any) => {
      e.preventDefault();
      setDeferredPrompt(e);
      setAndroidReady(true);
    };
    window.addEventListener("beforeinstallprompt", handler);
    return () => window.removeEventListener("beforeinstallprompt", handler);
  }, []);

  const handleInstallClick = async () => {
    if (deferredPrompt) {
      deferredPrompt.prompt();
      await deferredPrompt.userChoice;
      setDeferredPrompt(null);
      setAndroidReady(false);
      onClose();
    }
  };

  if (!androidReady) return null;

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
