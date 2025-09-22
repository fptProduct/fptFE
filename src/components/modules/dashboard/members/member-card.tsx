import { useState } from "react";
import toast from "react-hot-toast";

import AppIcon from "@/components/app/app-icon";
import DeleteCard from "@/components/common/delete-card";
import Overlay from "@/components/common/overlay";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";

import useHandleError from "@/hooks/use-handle-error";
import useLockScroll from "@/hooks/use-lock-scroll";
import { cn } from "@/lib/utils";
import { TeamActions } from "@/services/team/actions";
import { useUserStores } from "@/services/user/stores";
import {
  canChangeMemberRole,
  isRoleOptionDisabled,
  type TeamRole,
} from "@/utils/role-hierarchy";

import ButtonAction from "../_components/button-action";

import DropdownOption from "./dropdown-option";

interface MemberCardProps {
  avatar: string;
  name: string;
  email: string;
  code: string;
  memberId: string;
  role: string;
  options?: { value: string; label: string }[];
  onDeleteSuccess?: () => void;
}
const MemberCard = ({
  avatar,
  name,
  email,
  code,
  memberId,
  role,
  options,
  onDeleteSuccess,
}: MemberCardProps) => {
  const [isOpenDeleteCard, setIsOpenDeleteCard] = useState(false);
  const [selectedValue, setSelectedValue] = useState(role);
  const [openOption, setOpenOption] = useState(false);
  const [isUpdatingRole, setIsUpdatingRole] = useState(false);

  // Get role of user from API response
  const { user } = useUserStores();
  const currentUserRole = user?.role as TeamRole;

  // Map role value to display label
  const getRoleLabel = (roleValue: TeamRole) => {
    const roleMap: Record<TeamRole, string> = {
      ADMIN: "Administrateur",
      MODERATOR: "Modérateur",
      USER: "Utilisateur",
      OWNER: "Administrateur",
      SUPER_ADMIN: "Administrateur",
    };
    return roleMap[roleValue] || roleValue;
  };

  // Filter and disable options based on role hierarchy
  const getFilteredOptions = () => {
    if (!options) return [];

    return options.map((option) => ({
      ...option,
      disabled: isRoleOptionDisabled(option.value as TeamRole, currentUserRole),
    }));
  };

  // Check if the user has permission to change this member's role
  const canChangeRole = () => {
    return canChangeMemberRole(currentUserRole, role as TeamRole);
  };

  // Check if the user has permission to delete this member's role
  const canDeleteMember = () => {
    return canChangeMemberRole(currentUserRole, role as TeamRole);
  };

  const initials = name
    ? name
        .split(" ")
        .map((word) => word.charAt(0).toUpperCase())
        .join("")
        .slice(0, 2)
    : "?";

  useLockScroll(isOpenDeleteCard);
  const handleError = useHandleError();

  const handleDeleteMember = async () => {
    try {
      await TeamActions.DeleteMember(memberId);
      toast.success("Utilisateur supprimé avec succès.");
      setIsOpenDeleteCard(false);
      onDeleteSuccess?.();
    } catch (error) {
      handleError(error);
    }
  };
  const handleSelect = async (value: string) => {
    setOpenOption(false);
    if (value === selectedValue) return;
    try {
      setIsUpdatingRole(true);
      await TeamActions.UpdateMember(memberId, { role: value, glowaves: [] });
      setSelectedValue(value);
      toast.success("Rôle mis à jour avec succès.");
    } catch (error) {
      handleError(error);
    } finally {
      setIsUpdatingRole(false);
    }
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
          <div
            className="flex cursor-pointer gap-[2px]"
            onClick={(e) => {
              e.stopPropagation();
              navigator.clipboard.writeText(code);
              toast.success("ID copié");
            }}
          >
            <span className="text-xs font-medium text-lavenderGray">
              {code}
            </span>
            <img src="/assets/list-icon.svg" width={12} height={12} />
          </div>
        </div>
      </div>
      <div className="flex flex-1 items-center justify-between gap-6 md:gap-0">
        <div className="ml-0 flex-1 md:ml-2">
          <DropdownOption
            isOpen={openOption}
            setIsOpen={setOpenOption}
            options={getFilteredOptions()}
            selectedValue={getRoleLabel(selectedValue as TeamRole)}
            handleSelect={handleSelect}
            className="w-full md:w-[145px]"
            classNameContent="w-[var(--radix-popover-trigger-width)] md:w-[232px]"
            disabled={!canChangeRole() || isUpdatingRole}
          />
        </div>
        <ButtonAction
          icon={
            <AppIcon src="/assets/delete-icon.svg#id" width={14} height={14} />
          }
          className="size-6 rounded-[6px] !bg-blackberryPlum"
          disabled={!canDeleteMember()}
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
