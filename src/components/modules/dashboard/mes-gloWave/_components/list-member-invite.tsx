import React from "react";

import { TeamMember } from "@/services/team/types";

import MemberInvite from "./member-invite";

interface ListMemberInviteProps {
  members: TeamMember[];
  onRemove?: (index: number) => void;
}

const ListMemberInvite = ({ members, onRemove }: ListMemberInviteProps) => {
  if (!members || members.length === 0) {
    return (
      <div className="rounded-2xl p-6 text-center text-white/60">
        Aucune invitation pour le moment
      </div>
    );
  }

  return (
    <div className="flex h-max max-h-[280px] flex-col gap-3 overflow-y-auto pr-2">
      {members.map((member, index) => (
        <MemberInvite
          key={member.user.userId}
          name={`${member.user.firstName} ${member.user.lastName}`}
          email={member.user.email}
          id={member.user.userId}
          onDelete={() => onRemove?.(index)}
        />
      ))}
    </div>
  );
};

export default ListMemberInvite;
