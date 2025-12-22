import { createPortal } from "react-dom";

import Overlay from "@/components/common/overlay";

import ShareIcon from "@/assets/share.svg";

import AndroidPwaInstallButton from "./android-pwa-install-button";
import CloseButton from "./close-button";

interface PwaInstallButtonProps {
  isOpen: boolean;
  onClose: () => void;
  avatar?: string | null;
  name?: string;
  avatarPwa: string;
  appName: string;
}

const IMAGE_DEFAULT = "/assets/logo.svg";
const isIOS = () => {
  if (typeof window === "undefined") return false;
  return /iphone|ipad|ipod/.test(window.navigator.userAgent.toLowerCase());
};

const isAndroid = () => {
  if (typeof window === "undefined") return false;
  return /android/.test(window.navigator.userAgent.toLowerCase());
};

const PwaInstallButton = ({
  isOpen,
  onClose,
  avatar,
  name,
  avatarPwa,
  appName,
}: PwaInstallButtonProps) => {
  if (!isOpen) return null;

  if (isAndroid()) {
    return createPortal(
      <Overlay isOpen={isOpen} onClose={onClose}>
        <div className="fixed left-1/2 top-1/2 z-[100] w-[350px] max-w-full -translate-x-1/2 -translate-y-1/2 rounded-2xl bg-white p-6 shadow-xl dark:bg-GunmetalGray">
          <div
            className="relative w-[350px] max-w-full rounded-xl dark:bg-GunmetalGray"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="mb-5 flex w-full items-center justify-end">
              <button className="text-white" onClick={onClose}>
                <CloseButton onClose={onClose} />
              </button>
            </div>
            <AndroidPwaInstallButton
              avatarPwa={avatarPwa}
              appName={appName}
              onClose={onClose}
            />
          </div>
        </div>
      </Overlay>,
      document.body,
    );
  }

  return createPortal(
    <Overlay isOpen={isOpen} onClose={onClose}>
      <div
        className="fixed left-1/2 top-1/2 w-[350px] max-w-full -translate-x-1/2 -translate-y-1/2 rounded-2xl p-4 shadow-xl dark:bg-GunmetalGray"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="w-[350px] max-w-full">
          <div className="flex w-full items-center justify-end">
            <button className="text-white" onClick={onClose}>
              <CloseButton onClose={onClose} />
            </button>
          </div>

          {!isAndroid() && isIOS() ? (
            <div className="flex flex-col items-center text-center">
              {/* Illustration principale */}
              <img
                src={avatar || IMAGE_DEFAULT}
                alt="Avatar"
                className="mb-3 flex size-12 justify-center rounded-md object-cover"
                onError={(e) => {
                  e.currentTarget.onerror = null;
                  e.currentTarget.src = IMAGE_DEFAULT;
                }}
              />
              {/* Titre */}
              <h2 className="mb-2 text-base font-semibold">
                Ajouter <span className="capitalize">{name || "GloWave"}</span>à
                votre écran d'accueil&nbsp;?
              </h2>
              {/* Description */}
              <p className="mb-4 text-sm text-lavenderGray">
                Ajoutez cette application à votre écran d'accueil pour un accès
                rapide et facile lorsque vous êtes en déplacement. Voici comment
                :
              </p>
              {/* Étapes */}
              <div className="mb-2 flex flex-col items-center">
                <div className="mb-1 flex w-full items-center gap-2">
                  <span className="text-sm font-semibold">
                    1. Appuyez sur le menu de partage ci-dessous
                  </span>
                  <img src={ShareIcon} alt="share" />
                </div>
                <div className="flex w-full items-center">
                  <span className="text-sm font-semibold">
                    2. Sélectionnez 'Ajouter à l'écran d'accueil'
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
    </Overlay>,
    document.body,
  );
};

export default PwaInstallButton;
