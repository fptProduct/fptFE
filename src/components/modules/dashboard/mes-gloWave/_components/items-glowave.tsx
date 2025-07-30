import { useState } from "react";

import CardNotification from "@/components/common/card-notification";
import SelectsDropdown, {
  MenuItem,
} from "@/components/common/selects-dropdown";

import cheveron from "@/assets/chevron-icon.svg";
import Close from "@/assets/Close.svg";
import Commander from "@/assets/Commender.svg";
import Delete from "@/assets/Delete.svg";
import Dulicate from "@/assets/Dulicate.svg";
import Eye from "@/assets/eye-icon.svg";
import Member from "@/assets/Members.svg";
import Pen from "@/assets/pen-icon.svg";
import save from "@/assets/save.svg";
import share from "@/assets/share.svg";
import view from "@/assets/view.svg";
import { cn } from "@/lib/utils";

export interface GloWaveItemProps {
  name: string;
  id: string;
  avatar: string;
  views: number;
  subscribers: number;
  isOnline?: boolean;
}

const GloWaveItem = ({
  name,
  id,
  avatar,
  views,
  subscribers,
  isOnline,
}: GloWaveItemProps) => {
  const [isChecked, setIsChecked] = useState(false);
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);

  const menuItems: MenuItem[] = [
    {
      label: "Modifier l'application",
      icon: Pen,
      to: "#",
      onClick: () => console.log("Modifier clicked"),
    },
    {
      label: "Voir l'application",
      icon: Eye,
      to: "#",
    },
    {
      label: "Gestion utilisateur",
      icon: Member,
      to: "#",
    },
    {
      label: "Commander une carte PVC",
      icon: Commander,
      to: "#",
    },
    {
      label: "Dupliquer l'application",
      icon: Dulicate,
      to: "#",
    },
    {
      label: "Supprimer l'application",
      icon: Delete,
      to: "#",
      onClick: () => console.log("Delete clicked"),
    },
    {
      label: "Mettre hors ligne",
      icon: Close,
      to: "#",
    },
  ];

  return (
    <CardNotification
      shadow
      className="relative flex flex-col justify-between rounded-xl p-3 md:p-4"
    >
      {/* Checkbox */}
      <div className="absolute right-2 top-2 md:right-4 md:top-4">
        <label className="relative inline-flex cursor-pointer items-center">
          <input
            type="checkbox"
            className="peer sr-only"
            checked={isChecked}
            onChange={(e) => setIsChecked(e.target.checked)}
          />
          <div className="relative size-4 rounded-[4px] border border-lavenderGray bg-transparent transition-all duration-200 peer-checked:border-none peer-checked:bg-[#7B3FE4] md:size-4">
            {/* checkbox icon */}
            <svg
              className={cn(
                "absolute left-1/2 top-1/2 size-3 -translate-x-1/2 -translate-y-1/2 transform text-white transition-opacity duration-200 md:size-4",
                isChecked ? "opacity-100" : "opacity-0",
              )}
              viewBox="0 0 24 24"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M5 13L9 17L19 7"
                stroke="currentColor"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </div>
        </label>
      </div>

      <div className="flex items-start gap-3 md:items-center md:gap-4">
        {/* Avatar */}
        <div className="relative">
          <img
            src={avatar}
            alt={name}
            className="size-20 rounded-lg object-cover md:size-20"
          />
        </div>

        {/* Info */}
        <div className="flex flex-col gap-2">
          <div className="flex">
            <p
              className={cn(
                "rounded-[50px] border px-2 py-0.5 text-xs md:py-1",
                isOnline
                  ? "border-emerald text-emerald"
                  : "border-red-500 text-red-500",
              )}
            >
              {isOnline ? "En ligne" : "Hors ligne"}
            </p>
          </div>
          <h3 className="text-base font-medium text-white md:text-lg">
            {name}
          </h3>
          <div className="flex gap-1">
            <p className="text-xs text-lavenderGray">{id}</p>
            <img src={save} alt="save" className="size-[14px]" />
          </div>
        </div>
      </div>
      <div className="flex items-center gap-2 text-xs text-lavenderGray md:gap-4 xl:pl-24">
        <div className="flex items-center gap-1">
          <img src={view} alt="view" className="size-4" />
          <span className="text-sm">{views} vues</span>
        </div>
        <div className="flex items-center gap-1">
          <img src={view} alt="view" className="size-4" />
          <span className="text-sm">{subscribers}</span>
          <span className="text-sm">
            {subscribers === 0 ? "abonné" : "abonnés"}
          </span>
        </div>
        <button className="flex items-center gap-1">
          <img src={share} alt="share" className="size-[18px]" />
          <span className="text-sm">Partager</span>
        </button>
      </div>

      <div className="relative">
        <button
          className="mt-3 flex w-full items-center justify-between gap-2 rounded-[12px] bg-lightGray/30 px-4 py-2 text-sm text-white backdrop-blur-md md:mt-4 md:px-5"
          onClick={() => setIsDropdownOpen(!isDropdownOpen)}
        >
          <span>Sélectionner</span>
          <img
            src={cheveron}
            alt="left"
            className={cn(
              "size-4 transition-transform duration-200 md:size-4",
              isDropdownOpen && "rotate-90",
            )}
          />
        </button>

        <SelectsDropdown
          isOpen={isDropdownOpen}
          onClose={() => setIsDropdownOpen(false)}
          buttonLabel="Sélectionner"
          items={menuItems}
        />
      </div>
    </CardNotification>
  );
};

export default GloWaveItem;
