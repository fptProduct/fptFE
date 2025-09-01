import { useEffect, useRef } from "react";
import { useLocation } from "react-router-dom";

import CloseButton from "@/components/common/close-button";

import Delete from "@/assets/Delete.svg";
import Dulicate from "@/assets/Dulicate.svg";
import Member from "@/assets/Members.svg";
import Notfication from "@/assets/Notfication.svg";
import Save from "@/assets/save.svg";
import View from "@/assets/view.svg";
import { cn } from "@/lib/utils";

import Close from "/public/assets/close-2.svg";
import Carte from "/public/assets/commander-icon.svg";

interface OptionsPopupProps {
  isOpen: boolean;
  onClose: () => void;
  onOptionSelect?: (option: string) => void;
  id: string;
}

const OptionsPopup = ({
  isOpen,
  onClose,
  onOptionSelect,
  id,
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
      icon: View,
      label: "Voir l'application",
    },
    {
      id: "user-management",
      icon: Member,
      label: "Gestion utilisateur",
    },
    {
      id: "duplicate-glowave",
      icon: Dulicate,
      label: "Dupliquer la GloWave",
    },
    {
      id: "delete-glowave",
      icon: Delete,
      label: "Supprimer la GloWave",
    },
  ];

  //setting edit glowave
  const editModeMenuItems = [
    {
      id: "view-app",
      icon: View,
      label: "Voir l'application",
    },
    {
      id: "user-management",
      icon: Member,
      label: "Gestion utilisateur",
    },
    {
      id: "order-pvc",
      icon: Carte,
      label: "Commander une carte PVC",
    },
    {
      id: "send-notification",
      icon: Notfication,
      label: "Envoyer une notification",
    },
    {
      id: "duplicate-glowave",
      icon: Dulicate,
      label: "Dupliquer la GloWave",
    },
    {
      id: "delete-glowave",
      icon: Delete,
      label: "Supprimer la GloWave",
    },
    {
      id: "set-offline",
      icon: Close,
      label: "Mettre en hors ligne",
    },
  ];

  // Choose menu settings
  const menuItems = isEditMode ? editModeMenuItems : defaultMenuItems;

  const gwcId = id;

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
        <div className="">
          <div className="absolute inset-0 bg-GunmetalGray/60 backdrop-blur-md" />
          <div className="relative flex flex-col gap-1 p-2">
            {/* Header */}
            <div className="mb-2 flex w-full justify-between px-2">
              <p className="text-sm font-semibold text-white">
                Voir les options
              </p>
              <CloseButton onClose={onClose} />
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
                <img src={item.icon} alt="" className="size-[18px]" />
                <span className="text-sm">{item.label}</span>
              </button>
            ))}

            {/* Footer with ID */}
            {id && (
              <button
                className="flex w-full items-center gap-3 rounded-lg bg-lavenderGray/20 px-4 py-2"
                onClick={() => navigator.clipboard.writeText(gwcId)}
              >
                <img src={Save} alt="" className="size-4" />
                <span className="text-sm text-white">{gwcId}</span>
              </button>
            )}
          </div>
        </div>
      </div>
    </>
  );
};

export default OptionsPopup;
