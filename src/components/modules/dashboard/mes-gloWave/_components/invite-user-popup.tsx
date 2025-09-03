import React, { useMemo, useState } from "react";

import CommonButton from "@/components/common/button";
import Overlay from "@/components/common/overlay";

import DropdownAddTo from "../../members/dropdown-add-to";
import SelectMenu from "../../members/select-menu";

import ListMemberInvite from "./list-member-invite";
import type { InviteMember } from "./member-invite";

interface InviteUserPopupProps {
  open: boolean;
  onClose: () => void;
  members: InviteMember[];
  onAdd?: (member: InviteMember | null) => void;
}

const InviteUser = ({
  open,
  onClose,
  members,
  onAdd,
}: InviteUserPopupProps) => {
  const [selectedIndex, setSelectedIndex] = useState<string>("Aucun");
  const [isOpenMenu, setIsOpenMenu] = useState(false);

  const options = useMemo(() => {
    return [
      { label: "Aucun", value: "none" },
      ...members.map((m, idx) => ({ label: m.name, value: String(idx) })),
    ];
  }, [members]);

  if (!open) return null;

  const handleOpenMenu = () => {
    setIsOpenMenu(true);
  };

  const handleSelect = (
    e: React.MouseEvent<HTMLSpanElement>,
    value: string,
  ) => {
    e.stopPropagation();
    setSelectedIndex(
      value === "none" ? "Aucun" : members[Number(value)]?.name || "Aucun",
    );
    setIsOpenMenu(false);
  };

  const handleAdd = () => {
    if (selectedIndex === "Aucun") {
      onAdd?.(null);
      return onClose();
    }
    const idx = members.findIndex((m) => m.name === selectedIndex);
    const chosen = idx >= 0 ? members[idx] : null;
    onAdd?.(chosen);
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center bg-black/60 p-4"
      onClick={(e) => {
        e.stopPropagation();
        onClose();
      }}
    >
      <div
        className="background-calendar filter-blur w-full max-w-[600px] rounded-2xl p-5 text-white shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex flex-col gap-6">
          <div className="space-y-3">
            <p className="text-base font-semibold text-white/90">Utilisateur</p>
            <div className="rounded-2xl">
              <ListMemberInvite members={members} />
            </div>
          </div>

          <div className="space-y-3">
            <p className="mb-2 text-sm font-medium text-white/80">
              Ajouter un utilisateur
            </p>
            <div className="relative">
              <SelectMenu
                selectedValue={selectedIndex}
                onOpen={handleOpenMenu}
                className="input-border input-gradient w-full border"
              />
              <Overlay
                isOpen={isOpenMenu}
                onClose={() => setIsOpenMenu(false)}
                className="bg-transparent"
              />
              <DropdownAddTo
                isOpen={isOpenMenu}
                onClose={() => setIsOpenMenu(false)}
                options={options}
                handleSelect={handleSelect}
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
