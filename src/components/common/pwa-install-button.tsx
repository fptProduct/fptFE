import { useEffect, useState } from "react";

function App() {
  const [deferredPrompt, setDeferredPrompt] = useState<any>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const handler = (e: any) => {
      e.preventDefault();

      setDeferredPrompt(e);
      setIsVisible(true);
    };

    window.addEventListener("beforeinstallprompt", handler);

    return () => window.removeEventListener("beforeinstallprompt", handler);
  }, []);

  const handleInstallClick = async () => {
    if (deferredPrompt) {
      deferredPrompt.prompt();
      const { outcome } = await deferredPrompt.userChoice;
      console.log("User response to the install prompt:", outcome);
      setDeferredPrompt(null);
      setIsVisible(false);
    }
  };

  return (
    <div>
      <h1>My PWA App</h1>
      {isVisible && <button onClick={handleInstallClick}>Install App</button>}
    </div>
  );
}

export default App;
