import { useRef } from "react";
import { motion } from "framer-motion";

import CommonButton from "@/components/common/button";
import CloseButton from "@/components/common/close-button";

import useClickOutside from "@/hooks/use-click-outside";

interface NotificationPermissionPopupProps {
  onClose: () => void;
}

const NotificationPermissionPopup = ({
  onClose,
}: NotificationPermissionPopupProps) => {
  const popupRef = useRef<HTMLDivElement>(null);

  useClickOutside(popupRef, onClose);

  const instructions = {
    title: "Activer les notifications sur le navigateur",
    steps: [
      "Cliquez sur l'icône de cadenas (🔒) dans la barre d'adresse",
      "Sélectionnez Notifications",
      "Changez de Bloqué à Autorisé",
      "Actualisez la page et réessayez",
    ],
  };

  return (
    <div
      ref={popupRef}
      className="background-calendar filter-blur mx-auto h-max w-full max-w-sm overflow-y-auto rounded-2xl p-6 scrollbar-hide sm:max-w-md"
    >
      <div className="mb-4 flex items-center justify-between">
        <p className="text-lg font-semibold text-white">{instructions.title}</p>
        <CloseButton
          onClose={onClose}
          className="rounded-full bg-[#FFFFFF1F]"
          classNameContent="text-white"
        />
      </div>
      <motion.div
        initial={false}
        transition={{ type: "spring", stiffness: 200, damping: 25 }}
        className="flex flex-col gap-4"
      >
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
      </motion.div>
    </div>
  );
};

export default NotificationPermissionPopup;
