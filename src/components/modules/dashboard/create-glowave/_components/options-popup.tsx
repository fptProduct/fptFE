import { useEffect, useRef } from "react";
import { useLocation } from "react-router-dom";

import AppIcon from "@/components/app/app-icon";
import CloseButton from "@/components/common/close-button";

import Save from "@/assets/save.svg";
import { cn } from "@/lib/utils";

interface OptionsPopupProps {
  isOpen: boolean;
  onClose: () => void;
  onOptionSelect?: (option: string) => void;
  glowaveId: string;
}

const OptionsPopup = ({
  isOpen,
  onClose,
  onOptionSelect,
  glowaveId,
}: OptionsPopupProps) => {
  const popupRef = useRef<HTMLDivElement>(null);
  const location = useLocation();

  // Check if we're in edit mode based on URL
  const isEditMode = location.search.includes("edit=true");

  // Close popup when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        popupRef.current &&
        !popupRef.current.contains(event.target as Node)
      ) {
        onClose();
      }
    };

    if (isOpen) {
      document.addEventListener("mousedown", handleClickOutside);
    }

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [isOpen, onClose]);

  //setting create glowave and module glowave
  const defaultMenuItems = [
    {
      id: "view-app",
      icon: "/assets/view-icon.svg#id",
      label: "Voir l'application",
    },
    {
      id: "user-management",
      icon: "/assets/member-icon.svg#id",
      label: "Gestion utilisateur",
    },
    {
      id: "duplicate-glowave",
      icon: "/assets/dulicate-icon.svg#id",
      label: "Dupliquer la GloWave",
    },
    // {
    //   id: "delete-glowave",
    //   icon: Delete,
    //   label: "Supprimer la GloWave",
    // },
  ];

  //setting edit glowave
  const editModeMenuItems = [
    {
      id: "view-app",
      icon: "/assets/view-icon.svg#id",
      label: "Voir l'application",
    },
    {
      id: "user-management",
      icon: "/assets/member-icon.svg#id",
      label: "Gestion utilisateur",
    },
    {
      id: "order-pvc",
      icon: "/assets/commander-icon.svg#id",
      label: "Commander une carte PVC",
    },
    {
      id: "send-notification",
      icon: "/assets/notification-icon.svg#id",
      label: "Envoyer une notification",
    },
    {
      id: "duplicate-glowave",
      icon: "/assets/dulicate-icon.svg#id",
      label: "Dupliquer la GloWave",
    },
    {
      id: "delete-glowave",
      icon: "/assets/delete-icon.svg#id",
      label: "Supprimer la GloWave",
    },
    {
      id: "set-offline",
      icon: "/assets/close-2.svg#id",
      label: "Mettre en hors ligne",
    },
  ];

  // Choose menu settings
  const menuItems = isEditMode ? editModeMenuItems : defaultMenuItems;

  if (!isOpen) return null;

  return (
    <>
      <div className="fixed inset-0 z-40" onClick={onClose} />

      <div
        ref={popupRef}
        className={cn(
          "buttom-0 absolute -right-32 z-50 mt-2",
          "min-w-[280px] overflow-hidden rounded-xl border border-white/10",
        )}
      >
        <div className="py-3">
          <div className="absolute inset-0 bg-GunmetalGray/60 backdrop-blur-md" />
          <div className="relative flex flex-col gap-1 p-2">
            {/* Header */}
            <div className="mb-2 flex w-full justify-between px-2">
              <p className="text-sm font-semibold text-white">
                Voir les options
              </p>
              <CloseButton onClose={onClose} className="bg-[#FFFFFF1F]" />
            </div>

            {/* Menu Items */}
            {menuItems.map((item) => (
              <button
                key={item.id}
                onClick={() => {
                  onOptionSelect?.(item.id);
                  onClose();
                }}
                className={cn(
                  "flex w-full items-center gap-3 rounded-lg px-4 py-2 text-left transition-colors",
                  "text-white/80 hover:bg-lavenderGray/20",
                )}
              >
                {/* <span className="text-sm">{item.icon}</span> */}
                <div className="text-lavenderGray">
                  <AppIcon src={item.icon} width={18} height={18} />
                </div>
                <span className="text-sm">{item.label}</span>
              </button>
            ))}

            {/* Footer with ID */}
            {glowaveId && (
              <button
                className="flex w-full items-center gap-3 rounded-lg bg-lavenderGray/20 px-4 py-2"
                onClick={() => navigator.clipboard.writeText(glowaveId)}
              >
                <img src={Save} alt="" className="size-4" />
                <span className="text-sm text-white">{glowaveId}</span>
              </button>
            )}
          </div>
        </div>
      </div>
    </>
  );
};

export default OptionsPopup;
