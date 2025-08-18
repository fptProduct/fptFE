import ShareIcon from "@/assets/share.svg";

import AndroidPwaInstallButton from "./android-pwa-install-button";
import CloseButton from "./close-button";

interface PwaInstallButtonProps {
  isOpen: boolean;
  onClose: () => void;
}

const isIOS = () => {
  if (typeof window === "undefined") return false;
  return /iphone|ipad|ipod/.test(window.navigator.userAgent.toLowerCase());
};

const isAndroid = () => {
  if (typeof window === "undefined") return false;
  return /android/.test(window.navigator.userAgent.toLowerCase());
};

const PwaInstallButton = ({ isOpen, onClose }: PwaInstallButtonProps) => {
  if (!isOpen) return null;

  if (isAndroid()) {
    return (
      <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-40">
        <div className="relative w-[350px] max-w-full rounded-xl p-3 shadow-lg dark:bg-GunmetalGray">
          <div className="mb-5 flex w-full items-center justify-end">
            <button className="text-white" onClick={onClose}>
              <CloseButton onClose={onClose} />
            </button>
          </div>
          <AndroidPwaInstallButton onClose={onClose} />
        </div>
      </div>
    );
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-40">
      <div className="relative w-[350px] max-w-full rounded-xl p-3 shadow-lg dark:bg-GunmetalGray">
        <div className="mb-5 flex w-full items-center justify-end">
          {/* <h2 className="text-lg font-semibold text-white">
            Installer l'application sur l'écran d'accueil
          </h2> */}
          <button className="text-white" onClick={onClose}>
            <CloseButton onClose={onClose} />
          </button>
        </div>

        {/* iOS: luôn hiện hướng dẫn */}
        {!isAndroid() && isIOS() ? (
          <div className="flex flex-col items-center text-center">
            {/* Illustration principale */}
            <img
              src="/assets/share-icon.jpg"
              alt="Avatar"
              className="mx-auto mb-4 size-10 rounded-md object-cover"
            />
            {/* Titre */}
            <h2 className="mb-2 text-base font-semibold">
              Ajouter <span className="capitalize">hello</span> à votre écran
              d'accueil&nbsp;?
            </h2>
            {/* Description */}
            <p className="mb-4 text-sm text-lavenderGray">
              Add this app on your home screen for quick and easy access when
              you're on the go. Here's How:
            </p>
            {/* Étapes */}
            <div className="mb-2 flex flex-col items-center">
              <div className="mb-1 flex w-full items-center gap-2">
                <span className="text-sm font-semibold">
                  1. Tap the share menu below
                </span>
                <img src={ShareIcon} alt="share" />
              </div>
              <div className="flex w-full items-center">
                <span className="text-sm font-semibold">
                  2. Select 'Add to Home Screen'
                </span>
              </div>
            </div>
          </div>
        ) : (
          <p className="text-white">
            Votre appareil ne prend pas en charge l'installation de PWA ou
            veuillez réessayer sur un navigateur mobile.
          </p>
        )}
      </div>
    </div>
  );
};

export default PwaInstallButton;
