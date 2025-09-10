import { useState } from "react";
import toast from "react-hot-toast";

import DeleteCard from "@/components/common/delete-card";
import Overlay from "@/components/common/overlay";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";

import Delete from "@/assets/Delete.svg";
import Save from "@/assets/save.svg";
import useHandleError from "@/hooks/use-handle-error";
import { cn } from "@/lib/utils";
import { GlowaveActions } from "@/services/glowave/actions";
import {
  DeleteMemberFromGlowaveRequest,
  Members,
} from "@/services/glowave/types";

import ButtonAction from "../../_components/button-action";

export interface InviteMember {
  name: string;
  avatar?: string;
  email: string;
  userId: string;
  userIdFormat: string;
  id: string;
  setListUtilisateur: React.Dispatch<React.SetStateAction<Members[]>>;
  fetchGetMembersInclude: () => Promise<void>;
  fetchGetMembersExclude: () => Promise<void>;
}

interface MemberInviteProps extends InviteMember {
  onCopyId?: (id: string) => void;
}

const MemberInvite = ({
  name,
  avatar,
  email,
  userIdFormat,
  userId,
  onCopyId,
  id,
  setListUtilisateur,
  fetchGetMembersInclude,
  fetchGetMembersExclude,
}: MemberInviteProps) => {
  const handleError = useHandleError();
  const [isOpenDeleteCard, setIsOpenDeleteCard] = useState(false);

  const initials = name
    ? name
        .split(" ")
        .map((word) => word.charAt(0).toUpperCase())
        .join("")
        .slice(0, 2)
    : "?";

  const handleCopyId = async () => {
    if (!userIdFormat) return;
    await navigator.clipboard.writeText(userIdFormat);
    onCopyId?.(userIdFormat);
    toast.success("ID copié");
  };

  const onDeleteMember = async () => {
    const dataRequest: DeleteMemberFromGlowaveRequest = {
      memberId: userId,
    };
    try {
      const res = await GlowaveActions.DeleteMemberGlowave(id, dataRequest);
      toast.success("Membre supprimé");

      setListUtilisateur(res.payload.slice(0, 3));
      fetchGetMembersInclude();
      fetchGetMembersExclude();

      setIsOpenDeleteCard(false);
    } catch (error) {
      handleError(error);
    }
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
          {userId && (
            <div className="flex gap-[2px]">
              <button
                onClick={handleCopyId}
                title="Copy ID"
                className="flex items-center gap-1"
              >
                <span className="text-xs font-medium text-lavenderGray">
                  {userId}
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
          onClick={() => setIsOpenDeleteCard(true)}
          className="size-6 rounded-[6px] p-1"
        />
      </div>

      <Overlay
        isOpen={isOpenDeleteCard}
        onClose={() => setIsOpenDeleteCard(false)}
      />
      <DeleteCard
        className={cn(
          "fixed left-1/2 top-1/2 z-50 -translate-x-1/2 -translate-y-1/2 !bg-[rgba(55,46,71,1)] transition-all duration-300 ease-in-out",
          isOpenDeleteCard ? "opacity-100" : "pointer-events-none opacity-0",
        )}
        title="Retirer un utilisateur"
        onClose={() => setIsOpenDeleteCard(false)}
        handleDelete={onDeleteMember}
      />
    </div>
  );
};

export default MemberInvite;
