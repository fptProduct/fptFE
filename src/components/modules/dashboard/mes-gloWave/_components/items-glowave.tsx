import { useState } from "react";
import toast from "react-hot-toast";
import { useNavigate } from "react-router-dom";

import AppIcon from "@/components/app/app-icon";
import CommonButton from "@/components/common/button";
import CardGradient from "@/components/common/card-gradient";
import Overlay from "@/components/common/overlay";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";

import cheveron from "@/assets/chevron-icon.svg";
import User from "@/assets/Members.svg";
import save from "@/assets/save.svg";
import share from "@/assets/share.svg";
import view from "@/assets/view.svg";
import useLockScroll from "@/hooks/use-lock-scroll";
import { cn } from "@/lib/utils";
import { RouteNames } from "@/services/app/route-names";
import { Members } from "@/services/glowave/types";
import { useMembershipStore } from "@/services/membership/stores";

import QrPopup from "../../create-glowave/_components/qr-popup";

import InviteUserPopup from "./invite-user-popup";

export interface GloWaveItemProps {
  name: string;
  id: string;
  avatar: string;
  totalViews: number;
  totalFollowers: number;
  isOnline?: boolean;
  type: "online" | "offline";
  utilisateurs: Members[];
  // Selection props (controlled by parent)
  isSelected?: boolean;
  selectionMode?: boolean;
  onToggleSelect?: (id: string) => void;
  glowaveIdFormat: string;
}

const IMAGE_DEFAULT = "/assets/GloWave.png";

const getUserInitials = (name: string): string => {
  return name
    ? name
        .split(" ")
        .map((word) => word.charAt(0).toUpperCase())
        .join("")
        .slice(0, 2)
    : "?";
};

const GloWaveItem = ({
  name,
  id,
  avatar,
  totalViews,
  totalFollowers,
  isOnline,
  type,
  isSelected,
  onToggleSelect,
  glowaveIdFormat,
  utilisateurs,
}: GloWaveItemProps) => {
  const navigate = useNavigate();
  const { tier } = useMembershipStore();

  const [openInvite, setOpenInvite] = useState(false);
  const [openQr, setOpenQr] = useState(false);
  const [listUtilisateur, setListUtilisateur] =
    useState<Members[]>(utilisateurs);

  useLockScroll(openInvite);

  const handleEditClick = () => {
    const queryParams = new URLSearchParams({
      mode: "glowave",
      edit: "true",
      glowave_id: id,
    });

    navigate(
      `${RouteNames.MesGloWave}/${RouteNames.CreateMesGlowave}?${queryParams.toString()}`,
    );
  };

  const onAddClickInvite = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (tier === "FREE") {
      toast.error(
        "Votre forfait Free ne permet pas d'inviter des utilisateurs. Veuillez mettre à niveau votre forfait pour pouvoir utiliser cette fonctionnalité",
      );
      return;
    }

    setOpenInvite(true);
  };

  return (
    <div
      onClick={() => onToggleSelect?.(id)}
      className={cn(
        "cursor-pointer rounded-[14px] border-2 transition-colors",
        isSelected ? "border-blueViolet" : "border-transparent",
      )}
    >
      <CardGradient className="p-3" isDark={type === "offline"}>
        <div className="">
          {/* avatar infor */}
          <div className="flex-col items-center gap-3 md:flex md:flex-row md:gap-4">
            {/* avatar */}
            <div className="h-[459px] w-full shrink-0 sm:h-[250px] md:size-20">
              <img
                src={avatar || IMAGE_DEFAULT}
                alt={name}
                className="size-full rounded-[14px] border border-solid border-borderImg object-cover"
                onError={(e) => {
                  e.currentTarget.onerror = null;
                  e.currentTarget.src = IMAGE_DEFAULT;
                }}
              />
            </div>

            {/* info */}
            <div className="mt-3 flex w-full items-start justify-between md:mt-0 xl:w-[200px]">
              <div className="flex flex-col">
                {/* online */}
                <div className="flex">
                  <p
                    className={cn(
                      "rounded-[50px] border px-2 py-1 text-[10px] font-medium md:py-1",
                      isOnline
                        ? "border-emerald text-emerald"
                        : "border-crimsonBloom text-crimsonBloom",
                    )}
                  >
                    {isOnline ? "En ligne" : "Hors ligne"}
                  </p>
                </div>
                {/* name */}
                <h3 className="line-clamp-1 break-all text-lg font-semibold text-white md:text-lg">
                  {name}
                </h3>
                {/* id */}
                <div
                  className="flex cursor-pointer gap-1"
                  onMouseDown={(e) => {
                    e.stopPropagation();
                  }}
                  onClick={(e) => {
                    e.stopPropagation();
                    navigator.clipboard.writeText(glowaveIdFormat);
                    toast.success("ID copié");
                  }}
                >
                  <p className="text-xs font-medium text-lavenderGray">
                    {glowaveIdFormat}
                  </p>
                  <img src={save} alt="save" className="size-[14px]" />
                </div>
              </div>

              <img
                src={share}
                alt="share"
                onClick={(e) => {
                  e.stopPropagation();
                  setOpenQr(true);
                }}
                onMouseDown={(e) => {
                  e.stopPropagation();
                }}
              />
            </div>
          </div>

          {/* users */}
          <div className="mt-3">
            {/* button user */}
            <button
              className="flex w-full items-center justify-between"
              onMouseDown={(e) => {
                e.stopPropagation();
              }}
              onClick={onAddClickInvite}
            >
              <p className="text-base font-medium text-white">Utilisateurs</p>
              <div className="flex items-center gap-3">
                <div className="flex -space-x-1">
                  {listUtilisateur.map((u) => {
                    const userInitials = getUserInitials(
                      u.user.firstName + " " + u.user.lastName,
                    );
                    return (
                      <Avatar
                        key={u.user._id}
                        className="size-6 border border-black"
                      >
                        <AvatarImage
                          src={u.user?.avatar}
                          alt={u.user.firstName || "User"}
                        />
                        <AvatarFallback className="bg-electricPurple text-xs font-medium text-black">
                          {userInitials}
                        </AvatarFallback>
                      </Avatar>
                    );
                  })}
                </div>
                <img
                  src={cheveron}
                  alt="cheveron"
                  className="h-[14px] w-[7px]"
                />
              </div>
            </button>

            {/* user info */}
            <div className="mt-3 flex items-center gap-3">
              <div className="flex items-center gap-[6px]">
                <img src={view} alt="view" />
                <span className="text-sm font-medium text-lavenderGray">
                  {totalViews} vues
                </span>
              </div>
              <div className="flex items-center gap-[6px]">
                <img src={User} alt="view" className="size-4" />
                <div className="text-sm font-medium text-lavenderGray">
                  <span className="text-sm">{totalFollowers} </span>
                  <span className="text-sm">
                    {totalFollowers === 0 ? "abonné" : "abonnés"}
                  </span>
                </div>
              </div>
            </div>

            {/* modify */}
            <CommonButton
              variant="secondary"
              className="mt-3 w-full"
              onMouseDown={(e) => {
                e.stopPropagation();
              }}
              onClick={(e) => {
                e.stopPropagation();
                handleEditClick();
              }}
            >
              <AppIcon src="/assets/edit-icon.svg#id" width={20} height={20} />
              <span className="text-base">Modifier</span>
            </CommonButton>
          </div>
          {openInvite && (
            <InviteUserPopup
              onClose={() => setOpenInvite(false)}
              id={id}
              setListUtilisateur={setListUtilisateur}
            />
          )}
        </div>
      </CardGradient>

      {openQr && (
        <>
          <Overlay isOpen={openQr} onClose={() => setOpenQr(false)} />
          <div className="fixed left-1/2 top-1/2 z-50 w-[360px] -translate-x-1/2 -translate-y-1/2">
            <QrPopup
              onClose={() => setOpenQr(false)}
              className="p-5"
              classNameClose="rounded"
              id={id}
            />
          </div>
        </>
      )}
    </div>
  );
};

export default GloWaveItem;
