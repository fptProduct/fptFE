import { useEffect, useState } from "react";
import toast from "react-hot-toast";

import CommonButton from "@/components/common/button";
import Overlay from "@/components/common/overlay";

import useHandleError from "@/hooks/use-handle-error";
import { EXCLUDE_JOINED, INCLUDE_JOINED } from "@/services/app/constants";
import { GlowaveActions } from "@/services/glowave/actions";
import { InviteMemberGlowaveRequest, Members } from "@/services/glowave/types";
import { TeamActions } from "@/services/team/actions";
import { TeamMember, TeamMembersRequest } from "@/services/team/types";
import { useUserStores } from "@/services/user/stores";
import { addOrRemoveStringArray } from "@/utils/add-or-remove-string-array";

import DropdownAddTo from "../../members/dropdown-add-to";
import SelectMenu from "../../members/select-menu";

import ListMemberInvite from "./list-member-invite";

interface InviteUserPopupProps {
  id: string;
  onClose: () => void;
  setListUtilisateur?: React.Dispatch<React.SetStateAction<Members[]>>;
}

const InviteUser = ({
  id,
  onClose,
  setListUtilisateur,
}: InviteUserPopupProps) => {
  const handleError = useHandleError();
  const [isOpenMenu, setIsOpenMenu] = useState(false);
  const [selectedMembers, setSelectedMembers] = useState<string[]>([]);
  const [selectedMemberNames, setSelectedMemberNames] = useState<string[]>([]);
  const [membersInclude, setMembersInclude] = useState<TeamMember[]>([]);
  const [membersExclude, setMembersExclude] = useState([
    { value: "None", label: "Aucun" },
  ]);

  // get role from store
  const { user } = useUserStores();
  const currentUserRole = user?.role || "USER";

  const fetchGetMembersExclude = async () => {
    const dataRequest: TeamMembersRequest = {
      glowave: id,
      purpose: EXCLUDE_JOINED,
    };
    try {
      const res = await TeamActions.GetTeamMembers(dataRequest);
      const membersOptions = [
        { value: "None", label: "Aucun" },
        ...(res?.payload.data || []).map((item) => ({
          value: item._id,
          label: item.user.firstName + " " + item.user.lastName,
        })),
      ];
      setMembersExclude(membersOptions);
    } catch (error) {
      handleError(error);
    }
  };

  const fetchGetMembersInclude = async () => {
    const dataRequest: TeamMembersRequest = {
      glowave: id,
      purpose: INCLUDE_JOINED,
    };
    try {
      const res = await TeamActions.GetTeamMembers(dataRequest);
      setMembersInclude(res.payload.data);
    } catch (error) {
      handleError(error);
    }
  };

  const handleOpenMenu = () => {
    setIsOpenMenu(true);
  };

  const handleSelectAddTo = (
    e: React.MouseEvent<HTMLSpanElement>,
    value: string,
    label: string,
  ) => {
    e.stopPropagation();

    if (value === "None") {
      setSelectedMembers([]);
      setSelectedMemberNames([]);
    } else {
      setSelectedMembers((prev) => addOrRemoveStringArray(prev, value));
      setSelectedMemberNames((prev) => addOrRemoveStringArray(prev, label));
    }
  };

  const handleAdd = async () => {
    const dataRequest: InviteMemberGlowaveRequest = {
      memberIds: selectedMembers,
    };
    try {
      const res = await GlowaveActions.InviteMemberGlowave(id, dataRequest);
      toast.success("Membres invités à GloWave Profile avec succès");

      setListUtilisateur?.(res.payload.slice(0, 3));
      setSelectedMembers([]);
      setSelectedMemberNames([]);

      fetchGetMembersInclude();
      fetchGetMembersExclude();
    } catch (error) {
      handleError(error);
    }
  };

  useEffect(() => {
    fetchGetMembersInclude();
    fetchGetMembersExclude();
  }, []);

  return (
    <div
      className="fixed inset-0 z-40 flex cursor-default items-center justify-center bg-black/60 p-4"
      onClick={(e) => {
        e.stopPropagation();
        onClose();
      }}
    >
      <div
        className="background-calendar filter-blur w-full max-w-[410px] rounded-2xl p-5 text-white shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex flex-col gap-6">
          <div className="space-y-3">
            <p className="text-base font-medium">Utilisateur</p>
            <div className="rounded-2xl">
              <ListMemberInvite
                members={membersInclude}
                id={id}
                setListUtilisateur={setListUtilisateur}
                fetchGetMembersInclude={fetchGetMembersInclude}
                fetchGetMembersExclude={fetchGetMembersExclude}
              />
            </div>
          </div>

          <div className="space-y-3">
            <p className="mb-2 text-base font-medium">Ajouter un utilisateur</p>
            <div className="relative">
              <SelectMenu
                selectedValue={
                  selectedMemberNames.length === 0
                    ? "Aucun"
                    : selectedMemberNames.length === 1
                      ? selectedMemberNames[0]
                      : `${selectedMemberNames.length} Membres sélectionnées`
                }
                onOpen={handleOpenMenu}
                className="input-border input-gradient w-full border"
                disabled={currentUserRole === "USER"}
              />

              <Overlay
                isOpen={isOpenMenu}
                onClose={() => setIsOpenMenu(false)}
                className="bg-transparent"
              />
              <DropdownAddTo
                isOpen={isOpenMenu}
                onClose={() => setIsOpenMenu(false)}
                options={membersExclude}
                handleSelect={handleSelectAddTo}
                selectedValues={selectedMembers}
                className="left-0 w-full !bg-midnightPlum"
              />
            </div>
          </div>

          <div className="flex items-center justify-between gap-3">
            <CommonButton
              variant="secondary"
              onClick={onClose}
              className="flex-1"
            >
              Annuler
            </CommonButton>
            <CommonButton
              variant="primary"
              onClick={handleAdd}
              className="flex-1"
              disabled={
                selectedMembers.length === 0 || currentUserRole === "USER"
              }
            >
              Ajouter
            </CommonButton>
          </div>
        </div>
      </div>
    </div>
  );
};

export default InviteUser;
