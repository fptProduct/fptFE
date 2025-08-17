import { useState } from "react";
import toast from "react-hot-toast";

import AppIcon from "@/components/app/app-icon";
import DeleteCard from "@/components/common/delete-card";
import Overlay from "@/components/common/overlay";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";

import useLockScroll from "@/hooks/use-lock-scroll";
import { cn } from "@/lib/utils";

import ButtonAction from "../_components/button-action";

import DropdownOption from "./dropdown-option";
import SelectMenu from "./select-menu";

interface MemberCardProps {
  avatar: string;
  name: string;
  email: string;
  code: string;
  options?: { value: string; label: string }[];
}
const MemberCard = ({
  avatar,
  name,
  email,
  code,
  options,
}: MemberCardProps) => {
  const [isOpenMenu, setIsOpenMenu] = useState(false);
  const [isOpenDeleteCard, setIsOpenDeleteCard] = useState(false);
  const [selectedValue, setSelectedValue] = useState("Administrateur");

  const initials = name
    ? name
        .split(" ")
        .map((word) => word.charAt(0).toUpperCase())
        .join("")
        .slice(0, 2)
    : "?";

  const handleOpenMenu = () => {
    setIsOpenMenu(true);
  };

  useLockScroll(isOpenDeleteCard);
  const handleDeleteMember = async () => {
    try {
      await new Promise((resolve) => setTimeout(resolve, 2000));
      toast.success("L’utilisateur k.estre@porsche.com a été supprimé.");
    } catch (error) {
      console.log(error);
      toast.error("Impossible de supprimer la fiche de contact");
    }
  };
  const handleSelect = (
    e: React.MouseEvent<HTMLSpanElement>,
    value: string,
  ) => {
    e.stopPropagation();
    setSelectedValue(value);
    setIsOpenMenu(false);
  };

  return (
    <div className="input-border member-background flex flex-col gap-4 rounded-[18px] border px-4 py-3 md:flex-row md:items-center md:gap-0">
      <div className="flex flex-1 items-center gap-3">
        <Avatar className="size-6">
          <AvatarImage src={avatar} alt={name || "User"} />
          <AvatarFallback className="bg-electricPurple text-xs font-medium text-black">
            {initials}
          </AvatarFallback>
        </Avatar>
        <div className="flex flex-col gap-[2px]">
          <p className="text-sm font-medium">{name}</p>
          <span className="text-xs font-medium text-lavenderGray">{email}</span>
          <div className="flex gap-[2px]">
            <span className="text-xs font-medium text-lavenderGray">
              {code}
            </span>
            <img src="/assets/list-icon.svg" width={12} height={12} />
          </div>
        </div>
      </div>
      <div className="flex flex-1 items-center justify-between gap-6 md:gap-0">
        <div className="relative ml-0 flex-1 md:ml-2">
          <SelectMenu
            selectedValue={selectedValue}
            onOpen={handleOpenMenu}
            className="w-full md:w-[145px]"
          />
          <Overlay
            isOpen={isOpenMenu}
            onClose={() => setIsOpenMenu(false)}
            className="bg-transparent"
          />

          <DropdownOption
            isOpen={isOpenMenu}
            onClose={() => setIsOpenMenu(false)}
            options={options || []}
            handleSelect={handleSelect}
            className="left-0 w-full md:-left-[44px] md:w-[232px]"
          />
        </div>
        <ButtonAction
          icon={
            <AppIcon src="/assets/delete-icon.svg#id" width={14} height={14} />
          }
          className="size-6 rounded-[6px] !bg-blackberryPlum"
          onClick={() => setIsOpenDeleteCard(true)}
        />
      </div>
      <Overlay
        isOpen={isOpenDeleteCard}
        onClose={() => setIsOpenDeleteCard(false)}
      />
      <DeleteCard
        className={cn(
          "fixed left-1/2 top-1/2 z-50 -translate-x-1/2 -translate-y-1/2 !backdrop-blur-[20px] transition-all duration-300 ease-in-out",
          isOpenDeleteCard ? "opacity-100" : "pointer-events-none opacity-0",
        )}
        title="Retirer un utilisateur"
        onClose={() => setIsOpenDeleteCard(false)}
        handleDelete={handleDeleteMember}
        isCloseButton={false}
      />
    </div>
  );
};

export default MemberCard;
