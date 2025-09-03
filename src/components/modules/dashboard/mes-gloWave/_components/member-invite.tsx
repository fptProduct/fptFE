import React from "react";
import toast from "react-hot-toast";

import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";

import Delete from "@/assets/Delete.svg";
import Save from "@/assets/save.svg";

import ButtonAction from "../../_components/button-action";

export interface InviteMember {
  name: string;
  avatar?: string;
  email?: string;
  id?: string;
}

interface MemberInviteProps extends InviteMember {
  onDelete?: () => void;
  onCopyId?: (id: string) => void;
}

const MemberInvite: React.FC<MemberInviteProps> = ({
  name,
  avatar,
  email,
  id,
  onDelete,
  onCopyId,
}) => {
  const initials = name
    ? name
        .split(" ")
        .map((word) => word.charAt(0).toUpperCase())
        .join("")
        .slice(0, 2)
    : "?";

  const handleCopyId = async () => {
    if (!id) return;
    await navigator.clipboard.writeText(id);
    onCopyId?.(id);
    toast.success("ID copié");
  };

  return (
    <div className="input-border member-background flex justify-between rounded-[18px] border px-4 py-3 md:flex-row md:items-center md:gap-0">
      <div className="flex items-center gap-3">
        <Avatar className="size-6">
          <AvatarImage src={avatar} alt={name || "User"} />
          <AvatarFallback className="bg-electricPurple text-xs font-medium text-black">
            {initials}
          </AvatarFallback>
        </Avatar>
        <div className="flex flex-col gap-[2px]">
          <p className="text-sm font-medium">{name}</p>
          {email && (
            <span className="text-xs font-medium text-lavenderGray">
              {email}
            </span>
          )}
          {id && (
            <div className="flex gap-[2px]">
              <button
                onClick={handleCopyId}
                title="Copy ID"
                className="flex items-center gap-1"
              >
                <span className="text-xs font-medium text-lavenderGray">
                  {id}
                </span>
                <img src={Save} alt="Save" width={12} height={12} />
              </button>
            </div>
          )}
        </div>
      </div>
      <div className="flex items-center">
        <ButtonAction
          icon={
            // <AppIcon src="/assets/delete-icon.svg" width={14} height={14} />
            <img src={Delete} alt="Delete" className="size-4" />
          }
          onClick={onDelete}
          className="size-6 rounded-[6px] p-1"
        />
      </div>
    </div>
  );
};

export default MemberInvite;
