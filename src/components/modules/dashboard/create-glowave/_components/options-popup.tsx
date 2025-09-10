import { useRef } from "react";
import toast from "react-hot-toast";
import { useLocation } from "react-router-dom";

import AppIcon from "@/components/app/app-icon";
import CloseButton from "@/components/common/close-button";

import Save from "@/assets/save.svg";
import useClickOutside from "@/hooks/use-click-outside";
import useHandleError from "@/hooks/use-handle-error";
import { cn } from "@/lib/utils";
import { GlowaveActions } from "@/services/glowave/actions";
import { useMembershipStore } from "@/services/membership/stores";

interface OptionsPopupProps {
  isOpen: boolean;
  onClose: () => void;
  onOptionSelect?: (option: string) => void;
  id: string;
  glowaveId: string;
  className?: string;
}

const OptionsPopup = ({
  isOpen,
  onClose,
  onOptionSelect,
  id,
  glowaveId,
  className = "",
}: OptionsPopupProps) => {
  const popupRef = useRef<HTMLDivElement>(null);
  const location = useLocation();
  const handleError = useHandleError();
  const { setGlowaves } = useMembershipStore();

  // Check if we're in edit mode based on URL
  const isEditMode = location.search.includes("edit=true");
  const isTemplateMode = location.search.includes("mode=model");

  useClickOutside(popupRef, onClose);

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
    // {
    //   id: "duplicate-glowave",
    //   icon: "/assets/dulicate-icon.svg#id",
    //   label: "Dupliquer la GloWave",
    // },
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
    <div
      ref={popupRef}
      className={cn(
        "absolute -right-32 z-50 mt-2",
        "min-w-[280px] overflow-hidden rounded-xl border border-white/10",
        className,
      )}
      onMouseDown={(e) => e.stopPropagation()}
    >
      <div className="py-3">
        <div className="absolute inset-0 bg-GunmetalGray/60 backdrop-blur-md" />
        <div className="relative flex flex-col gap-1 p-2">
          {/* Header */}
          <div className="mb-2 flex w-full justify-between px-2">
            <p className="text-sm font-semibold text-white">Voir les options</p>
            <CloseButton onClose={onClose} className="bg-[#FFFFFF1F]" />
          </div>

          {/* Menu Items */}
          {menuItems.map((item) => (
            <button
              key={item.id}
              // Duplicate Glowaves api
              onClick={async () => {
                if (item.id === "duplicate-glowave") {
                  try {
                    if (isTemplateMode) {
                      await GlowaveActions.DuplicateGlowaveTemplates({
                        glowaveTemplateIds: [id],
                      });
                      toast.success("Dupliqué avec succès");
                    } else {
                      const res = await GlowaveActions.DuplicateGlowave({
                        glowaveIds: [id],
                      });
                      setGlowaves(
                        res.payload.usedGlowaves,
                        res.payload.totalGlowaves,
                      );
                      toast.success("Dupliqué avec succès");
                    }
                  } catch (error) {
                    handleError(error);
                  } finally {
                    onClose();
                  }
                } else {
                  onOptionSelect?.(item.id);
                  onClose();
                }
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
  );
};

export default OptionsPopup;
