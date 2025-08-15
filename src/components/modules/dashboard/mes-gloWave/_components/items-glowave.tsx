import { useState } from "react";
import { useNavigate } from "react-router-dom";

import CommonButton from "@/components/common/button";
import CardGradient from "@/components/common/card-gradient";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";

import cheveron from "@/assets/chevron-icon.svg";
import User from "@/assets/Members.svg";
import Pen from "@/assets/pen-icon.svg";
import save from "@/assets/save.svg";
import share from "@/assets/share.svg";
import view from "@/assets/view.svg";
import useLockScroll from "@/hooks/use-lock-scroll";
import { cn } from "@/lib/utils";
import { RouteNames } from "@/services/app/route-names";

import InviteUserPopup from "./invite-user-popup";

export interface GloWaveItemProps {
  name: string;
  id: string;
  avatar: string;
  bio?: string;
  views: number;
  subscribers: number;
  isOnline?: boolean;
  type: "online" | "offline";
  design?: {
    backgroundColor: string;
    widgetBackgroundColor: string;
    iconColor: string;
    appIcon: string;
  };
  contact?: {
    enabled: boolean;
    lastName: string;
    firstName: string;
    phone: string;
    email: string;
  };
  utilisateurs: Array<{ name: string; avatar: string; email?: string }>;
}

// Helper function to generate user initials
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
  views,
  subscribers,
  isOnline,
  type,
  utilisateurs,
}: GloWaveItemProps) => {
  const [openInvite, setOpenInvite] = useState(false);
  const navigate = useNavigate();

  // Build invite member objects from utilisateurs
  const inviteMembers = utilisateurs.map((u) => ({
    name: u.name,
    avatar: u.avatar,
    email: u.email,
    id: `${id.replace(/-G$/, "-U")}`,
  }));
  useLockScroll(openInvite);

  const handleEditClick = () => {
    const queryParams = new URLSearchParams({
      mode: "glowave",
      edit: "true",
      userId: id,
    });

    navigate(
      `${RouteNames.MesGloWave}/${RouteNames.CreateMesGlowave}?${queryParams.toString()}`,
    );
  };

  return (
    <CardGradient className="p-3" isDark={type === "offline"}>
      <div className="">
        {/* avatar infor */}
        <div className="flex-col gap-3 md:flex md:flex-row md:gap-4">
          {/* avatar */}
          <div className="h-[300px] w-full md:size-20">
            <img
              src={avatar}
              alt={name}
              className="size-full rounded-[14px] border border-solid border-borderImg object-cover md:size-full"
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
              <h3 className="text-lg font-medium text-white md:text-lg">
                {name}
              </h3>
              {/* id */}
              <div
                className="flex cursor-pointer gap-1"
                onClick={() => navigator.clipboard.writeText(id)}
              >
                <p className="text-xs text-lavenderGray">{id}</p>
                <img src={save} alt="save" className="size-[14px]" />
              </div>
            </div>
            <img src={share} alt="share" />
          </div>
        </div>

        {/* users */}
        <div className="mt-3">
          {/* button user */}
          <button
            className="flex w-full items-center justify-between"
            onClick={() => setOpenInvite(true)}
          >
            <p>Utilisateurs</p>
            <div className="flex items-center gap-3">
              <div className="flex -space-x-1">
                {utilisateurs.map((user, index) => {
                  const userInitials = getUserInitials(user.name);
                  return (
                    <Avatar key={index} className="size-6 border border-black">
                      <AvatarImage
                        src={user.avatar}
                        alt={user.name || "User"}
                      />
                      <AvatarFallback className="bg-electricPurple text-xs font-medium text-black">
                        {userInitials}
                      </AvatarFallback>
                    </Avatar>
                  );
                })}
              </div>
              <img src={cheveron} alt="cheveron" className="h-[14px] w-[7px]" />
            </div>
          </button>

          {/* user info */}
          <div className="mt-3 flex items-center gap-4">
            <div className="flex items-center gap-1">
              <img src={view} alt="view" />
              <span className="text-sm">{views} vues</span>
            </div>
            <div className="flex items-center gap-1">
              <img src={User} alt="view" className="size-4" />
              <span className="text-sm">{subscribers}</span>
              <span className="text-sm">
                {subscribers === 0 ? "abonné" : "abonnés"}
              </span>
            </div>
          </div>

          {/* modifile */}
          <CommonButton
            variant="secondary"
            className="mt-3 w-full"
            onClick={handleEditClick}
          >
            <img src={Pen} alt="pen" />
            <p className="text-base">Modifier</p>
          </CommonButton>
        </div>
        <InviteUserPopup
          open={openInvite}
          onClose={() => setOpenInvite(false)}
          members={inviteMembers}
        />
      </div>
    </CardGradient>
  );
};

export default GloWaveItem;
