import { useEffect, useRef, useState } from "react";

import CommonButton from "@/components/common/button";

import useClickOutside from "@/hooks/use-click-outside";
import { isPWAInstalled } from "@/utils/pwaDetection";

type BrowserKey = "default" | "chrome" | "brave" | "edge";

type BraveNavigator = Navigator & {
  brave?: {
    isBrave?: () => Promise<boolean>;
  };
};

type Instructions = {
  title: string;
  steps: string[];
};

const instructionsByBrowser: Record<BrowserKey, Instructions> = {
  chrome: {
    title: "Activer les notifications sur le navigateur",
    steps: [
      "Cliquez sur l'icône de cadenas (🔒) dans la barre d'adresse",
      "Sélectionnez Notifications",
      "Changez de Bloqué à Autorisé",
      "Actualisez la page et réessayez",
    ],
  },

  brave: {
    title: "Activer les notifications sur Brave",

    steps: [
      "Ouvrez les paramètres de Brave, puis rendez-vous dans la section « Confidentialité et sécurité ».",
      "Activez l’option « Utiliser les services Google pour la messagerie push » (désactivée par défaut sur Brave).",
      "Cliquez sur l’icône de cadenas (🔒) dans la barre d'adresse.",
      "Choisissez « Notifications » dans la liste des autorisations.",
      "Modifiez l’option de « Bloqué » à « Autorisé ».",
      "Actualisez la page, puis réessayez.",
    ],
  },

  edge: {
    title: "Activer les notifications sur Microsoft Edge",

    steps: [
      "Ouvrez les paramètres de Microsoft Edge, puis accédez à la section « Confidentialité, recherche et services ».",
      "Dans les autorisations du site, sélectionnez « Notifications » et définissez l’option sur « Autoriser ».",
      "Actualisez la page puis réessayez.",
    ],
  },

  default: {
    title: "Activer les notifications sur le navigateur",
    steps: [
      "Cliquez sur l'icône de cadenas (🔒) dans la barre d'adresse",
      "Sélectionnez Notifications",
      "Changez de Bloqué à Autorisé",
      "Actualisez la page et réessayez",
    ],
  },
};

const detectBrowser = async (): Promise<BrowserKey> => {
  if (typeof navigator === "undefined") {
    return "default";
  }

  const nav = navigator as BraveNavigator;
  const ua = nav.userAgent.toLowerCase();

  try {
    const isBrave = await nav.brave?.isBrave?.();
    if (isBrave) {
      return "brave";
    }
  } catch {
    // ignore detection errors
  }

  if (ua.includes("edg")) {
    return "edge";
  }

  if (ua.includes("brave")) {
    return "brave";
  }

  if (ua.includes("chrome") || nav.vendor?.toLowerCase().includes("google")) {
    return "chrome";
  }

  return "default";
};

interface NotificationPermissionPopupProps {
  onClose: () => void;
}

const NotificationPermissionPopup = ({
  onClose,
}: NotificationPermissionPopupProps) => {
  const popupRef = useRef<HTMLDivElement>(null);
  const [instructions, setInstructions] = useState<Instructions>(
    instructionsByBrowser.default,
  );
  const isPWA = isPWAInstalled();

  useClickOutside(popupRef, onClose);

  useEffect(() => {
    let cancelled = false;

    const resolveInstructions = async () => {
      const browser = await detectBrowser();
      if (!cancelled) {
        setInstructions(
          instructionsByBrowser[browser] ?? instructionsByBrowser.default,
        );
      }
    };

    resolveInstructions();

    return () => {
      cancelled = true;
    };
  }, []);

  return (
    <div
      ref={popupRef}
      className="background-calendar filter-blur mx-auto h-max w-full max-w-sm overflow-y-auto rounded-2xl p-6 scrollbar-hide sm:max-w-md"
    >
      <p className="mb-4 text-center text-base font-semibold text-white">
        {isPWA
          ? "Activer les notifications de l'application"
          : instructions.title}
      </p>

      <div className="flex flex-col gap-4">
        {isPWA ? (
          <>
            <p className="text-sm leading-relaxed text-white/90">
              L'autorisation de notifications pour cette application a été
              refusée. Veuillez vérifier les paramètres de l'application dans
              les réglages de votre téléphone.
            </p>
            <CommonButton onClick={onClose} className="w-full">
              <span className="text-base">Fermer</span>
            </CommonButton>
          </>
        ) : (
          <>
            <div className="space-y-3">
              {instructions.steps.map((step, index) => (
                <div key={index} className="flex gap-3">
                  <div className="flex h-6 w-6 flex-shrink-0 items-center justify-center rounded-full bg-white/20 text-sm font-semibold text-white">
                    {index + 1}
                  </div>
                  <p className="flex-1 text-sm leading-relaxed text-white/90">
                    {step}
                  </p>
                </div>
              ))}
            </div>
            <CommonButton onClick={onClose} className="w-full">
              <span className="text-base">Fermer</span>
            </CommonButton>
          </>
        )}
      </div>
    </div>
  );
};

export default NotificationPermissionPopup;
