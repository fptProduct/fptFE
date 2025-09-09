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

import QrPopup from "../../create-glowave/_components/qr-popup";

import InviteUserPopup from "./invite-user-popup";

export interface GloWaveItemProps {
  name: string;
  id: string;
  avatar: string;
  totalViews: number;
  followersCount: number;
  isOnline?: boolean;
  type: "online" | "offline";
  utilisateurs: Members[];
  // Selection props (controlled by parent)
  isSelected?: boolean;
  selectionMode?: boolean;
  onToggleSelect?: (id: string) => void;
  slug: string;
  glowaveId: string;
}

const IMAGE_DEFAULT = "/assets/logo.svg#id";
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
  followersCount,
  isOnline,
  type,
  utilisateurs,
  isSelected,
  onToggleSelect,
  slug,
  glowaveId,
}: GloWaveItemProps) => {
  const navigate = useNavigate();
  const [openInvite, setOpenInvite] = useState(false);
  const [openQr, setOpenQr] = useState(false);

  // Build invite member objects from utilisateurs
  const inviteMembers = utilisateurs.map((u) => ({
    name: u.user.firstName + " " + u.user.lastName,
    avatar: u.user.avatar,
    email: u.user.email,
    id: u.user._id,
  }));
  useLockScroll(openInvite);

  const handleEditClick = () => {
    const queryParams = new URLSearchParams({
      mode: "glowave",
      edit: "true",
      glowave_id: slug,
    });

    navigate(
      `${RouteNames.MesGloWave}/${RouteNames.CreateMesGlowave}?${queryParams.toString()}`,
      {
        state: {
          id: id,
          glowaveId: glowaveId,
        },
      },
    );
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
          <div className="flex-col gap-3 md:flex md:flex-row md:gap-4">
            {/* avatar */}
            <div className="w-full md:size-20">
              <img
                src={avatar || IMAGE_DEFAULT}
                alt={name}
                className="size-full rounded-[14px] border border-solid border-borderImg object-cover md:size-full"
                onError={(e) => {
                  e.currentTarget.onerror = null;
                  e.currentTarget.src = IMAGE_DEFAULT;
                }}
              />
            </div>

            {/* info */}
            <div className="mt-3 flex w-full items-start justify-between xl:w-[200px]">
              <div className="flex flex-col">
                {/* online */}
                <div className="flex">
                  <p
                    className={cn(
                      "rounded-[50px] border px-2 py-1 text-xs md:py-1",
                      isOnline
                        ? "border-emerald text-emerald"
                        : "border-red-500 text-red-500",
                    )}
                  >
                    {isOnline ? "En ligne" : "Hors ligne"}
                  </p>
                </div>
                {/* name */}
                <h3 className="line-clamp-1 text-lg font-medium text-white md:text-lg">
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
                    navigator.clipboard.writeText(id);
                    toast.success("ID copié");
                  }}
                >
                  <p className="text-xs text-lavenderGray">{glowaveId}</p>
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
              onClick={(e) => {
                e.stopPropagation();
                setOpenInvite(true);
              }}
            >
              <p>Utilisateurs</p>
              <div className="flex items-center gap-3">
                <div className="flex -space-x-1">
                  {utilisateurs.map((u) => {
                    const userInitials = getUserInitials(
                      u.user.firstName + " " + u.user.lastName,
                    );
                    return (
                      <Avatar
                        key={u.user._id}
                        className="size-6 border border-black"
                      >
                        <AvatarImage
                          src={u.user.avatar}
                          alt={u.user.name || "User"}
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
            <div className="mt-3 flex items-center gap-4">
              <div className="flex items-center gap-1">
                <img src={view} alt="view" />
                <span className="text-sm">{totalViews} vues</span>
              </div>
              <div className="flex items-center gap-1">
                <img src={User} alt="view" className="size-4" />
                <span className="text-sm">{followersCount}</span>
                <span className="text-sm">
                  {followersCount === 0 ? "abonné" : "abonnés"}
                </span>
              </div>
            </div>

            {/* modifile */}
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
          <InviteUserPopup
            open={openInvite}
            onClose={() => setOpenInvite(false)}
            members={inviteMembers}
          />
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
