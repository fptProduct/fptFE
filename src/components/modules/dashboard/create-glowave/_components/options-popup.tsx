import { useRef, useState } from "react";
import { createPortal } from "react-dom";
import toast from "react-hot-toast";
import { useLocation, useNavigate } from "react-router-dom";

import AppIcon from "@/components/app/app-icon";
import CloseButton from "@/components/common/close-button";
import DeleteCard from "@/components/common/delete-card";
import InviteUser from "@/components/modules/dashboard/mes-gloWave/_components/invite-user-popup";

import Save from "@/assets/save.svg";
import useClickOutside from "@/hooks/use-click-outside";
import useDefaultPVCProduct from "@/hooks/use-default-pvc-product";
import useHandleError from "@/hooks/use-handle-error";
import { cn } from "@/lib/utils";
import { RouteNames } from "@/services/app/route-names";
import { GlowaveActions } from "@/services/glowave/actions";
import { useMembershipStore } from "@/services/membership/stores";

interface OptionsPopupProps {
  isOpen: boolean;
  onClose: () => void;
  onOptionSelect?: (option: string) => void;
  onSaveDraft: (isPublished: boolean) => Promise<void>;
  glowaveId: string;
  glowaveIdFormat: string;
  glowaveTemplateId: string;
  glowaveTitle?: string;
  className?: string;
  profileMode?: "glowave" | "model";
  isPublishedGlowave: boolean;
}

const OptionsPopup = ({
  isOpen,
  onClose,
  onOptionSelect,
  onSaveDraft,
  glowaveId,
  glowaveIdFormat,
  glowaveTemplateId,
  glowaveTitle,
  className = "",
  // profileMode = "glowave",
  isPublishedGlowave,
}: OptionsPopupProps) => {
  const popupRef = useRef<HTMLDivElement>(null);
  const location = useLocation();
  const navigate = useNavigate();
  const handleError = useHandleError();
  const { setGlowaves, tier } = useMembershipStore();
  const { productId: pvcProductId } = useDefaultPVCProduct();

  const [isOpenDeleteCard, setIsOpenDeleteCard] = useState(false);
  const [openInvite, setOpenInvite] = useState(false);

  const onOpenDeleteCard = () => setIsOpenDeleteCard(true);
  const onCloseDeleteCard = () => setIsOpenDeleteCard(false);

  // Delete Glowave
  const onDeleteGlowave = async (
    isTemplateMode: boolean,
    handleCloseDeleteCard: () => void,
    onClose: () => void,
  ) => {
    try {
      if (!isTemplateMode) {
        const res = await GlowaveActions.DeleteGlowave({
          glowaveIds: [glowaveId],
        });
        setGlowaves(res.payload.usedGlowave, res.payload.totalGlowave);
        toast.success("Suppression réussie");
        navigate(`${RouteNames.MesGloWave}?tab=glowave`);
      } else {
        await GlowaveActions.DeleteGlowaveTemplates({
          glowaveTemplateIds: [glowaveTemplateId],
        });
        toast.success("Suppression réussie");
        navigate(`${RouteNames.MesGloWave}?tab=model`);
      }
    } catch (error) {
      handleError(error);
    } finally {
      handleCloseDeleteCard();
      onClose();
    }
  };

  const addInviteMember = () => {
    if (tier === "FREE") {
      toast.error(
        "Votre forfait Free ne permet pas d'inviter des utilisateurs. Veuillez mettre à niveau votre forfait pour pouvoir utiliser cette fonctionnalité",
      );
      return;
    }
    setOpenInvite(true);
  };

  const addOrderPVC = () => {
    if (!pvcProductId) {
      toast.error(
        "Aucun produit PVC disponible. Veuillez réessayer plus tard.",
      );
      return;
    }
    navigate(
      `${RouteNames.Shop}/${RouteNames.CardPVCPreview}?productId=${pvcProductId}`,
      {
        state: {
          selectedGlowaveId: glowaveId,
          cardTitle: glowaveTitle,
        },
      },
    );
  };

  const addNotification = () => {
    if (tier === "FREE") {
      toast.error(
        "Votre forfait Free ne permet pas de créer des notifications. Veuillez mettre à niveau votre forfait pour pouvoir utiliser cette fonctionnalité",
      );
      return;
    }
    navigate(`${RouteNames.Notifications}/push?tab=notification`, {
      state: {
        selectedGlowaveId: glowaveId,
      },
    });
  };

  // Duplicate Glowave
  const onDuplicateGlowave = async () => {
    try {
      if (isTemplateMode) {
        await GlowaveActions.DuplicateGlowaveTemplates({
          glowaveTemplateIds: [glowaveTemplateId],
        });
        toast.success("Dupliqué avec succès");
      } else {
        await GlowaveActions.DuplicateGlowave({
          glowaveIds: [glowaveId],
        });

        toast.success("Dupliqué avec succès");
      }
    } catch (error) {
      handleError(error);
    } finally {
      onClose();
    }
  };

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
    // ...(profileMode === "glowave"
    //   ? [
    //       {
    //         id: "set-offline",
    //         icon: "/assets/close-2.svg#id",
    //         label: "Mettre hors ligne",
    //       },
    //     ]
    //   : []),
    // {
    //   id: "user-management",
    //   icon: "/assets/member-icon.svg#id",
    //   label: "Gestion utilisateur",
    // },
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
      label: "Mettre hors ligne",
    },
  ];

  //setting edit glowave template
  const editModeTemplateMenuItems = [
    {
      id: "view-app",
      icon: "/assets/view-icon.svg#id",
      label: "Voir l'application",
    },
    {
      id: "duplicate-glowave",
      icon: "/assets/dulicate-icon.svg#id",
      label: "Dupliquer le modèle",
    },
    {
      id: "delete-glowave",
      icon: "/assets/delete-icon.svg#id",
      label: "Supprimer le modèle",
    },
  ];

  // Choose menu settings
  const menuItems = isEditMode
    ? isTemplateMode
      ? editModeTemplateMenuItems
      : isPublishedGlowave
        ? editModeMenuItems
        : editModeMenuItems.filter(
            (item) =>
              item.id !== "set-offline" &&
              item.id !== "order-pvc" &&
              item.id !== "send-notification",
          )
    : defaultMenuItems;

  if (!isOpen) return null;

  return (
    <div
      ref={popupRef}
      className={cn(
        "absolute z-40 mt-2",
        "min-w-[280px] overflow-hidden rounded-xl border border-white/10",
        isEditMode ? "-right-32" : "-right-[103px]",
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
                switch (item.id) {
                  case "duplicate-glowave":
                    onDuplicateGlowave();
                    break;
                  case "delete-glowave":
                    onOpenDeleteCard();
                    break;
                  case "set-offline":
                    await onSaveDraft(false);
                    onClose();
                    break;
                  case "user-management":
                    addInviteMember();
                    break;
                  case "order-pvc":
                    addOrderPVC();
                    break;
                  case "send-notification":
                    addNotification();
                    break;
                  default:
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
          {glowaveIdFormat && (
            <button
              className={cn(
                "flex w-full items-center gap-3 rounded-lg px-4 py-2 text-left transition-colors",
                "text-white/80 hover:bg-lavenderGray/20",
              )}
              onClick={() => {
                navigator.clipboard.writeText(glowaveIdFormat);
                toast.success("ID copié");
              }}
            >
              <img src={Save} alt="" className="size-4" />
              <span className="text-sm">{glowaveIdFormat}</span>
            </button>
          )}
        </div>
      </div>
      {/* Delete Glowave */}
      {isOpenDeleteCard &&
        createPortal(
          <div
            className="fixed inset-0 z-40 flex cursor-default items-center justify-center bg-black/60 p-4"
            onClick={onCloseDeleteCard}
          >
            <DeleteCard
              className="fixed left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2"
              title="Supprimer la GloWave Profile ?"
              onClose={onCloseDeleteCard}
              handleDelete={async () => {
                onDeleteGlowave(isTemplateMode, onCloseDeleteCard, onClose);
              }}
            />
          </div>,
          document.body,
        )}

      {openInvite &&
        createPortal(
          <InviteUser onClose={() => setOpenInvite(false)} id={glowaveId} />,
          document.body,
        )}
    </div>
  );
};

export default OptionsPopup;
