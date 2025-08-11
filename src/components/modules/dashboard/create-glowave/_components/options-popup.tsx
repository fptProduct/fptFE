import { useEffect, useRef } from "react";

import CloseButton from "@/components/common/close-button";

import Delete from "@/assets/Delete.svg";
import Dulicate from "@/assets/Dulicate.svg";
import Member from "@/assets/Members.svg";
import Save from "@/assets/save.svg";
import View from "@/assets/view.svg";
import { cn } from "@/lib/utils";

interface OptionsPopupProps {
  isOpen: boolean;
  onClose: () => void;
  onOptionSelect?: (option: string) => void;
}

const OptionsPopup = ({
  isOpen,
  onClose,
  onOptionSelect,
}: OptionsPopupProps) => {
  const popupRef = useRef<HTMLDivElement>(null);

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

  const menuItems = [
    {
      id: "view-app",
      icon: View,
      label: "Voir l'application",
    },
    {
      id: "user-management",
      icon: Member,
      label: "Ajouter un modérateur",
    },
    {
      id: "duplicate-glowave",
      icon: Dulicate,
      label: "Dupliquer le modèle",
    },
    {
      id: "delete-glowave",
      icon: Delete,
      label: "Supprimer la GloWave",
    },
  ];

  const gwcId = "ID GWC-846964268-G1";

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
              <h2 className="text-sm font-semibold text-white">
                Voir les options
              </h2>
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
                <img src={item.icon} alt="" className="size-4" />
                <span className="text-sm">{item.label}</span>
              </button>
            ))}

            {/* Footer with ID */}
            <button
              className="flex w-full items-center gap-3 rounded-lg bg-lavenderGray/20 px-4 py-2"
              onClick={() => navigator.clipboard.writeText(gwcId)}
            >
              <img src={Save} alt="" className="size-4" />
              <span className="text-sm text-white">{gwcId}</span>
            </button>
          </div>
        </div>
      </div>
    </>
  );
};

export default OptionsPopup;
