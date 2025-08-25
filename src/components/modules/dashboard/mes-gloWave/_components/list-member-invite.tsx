import React from "react";

import MemberInvite, { InviteMember } from "./member-invite";

interface ListMemberInviteProps {
  members: InviteMember[];
  onRemove?: (index: number) => void;
}

const ListMemberInvite: React.FC<ListMemberInviteProps> = ({
  members,
  onRemove,
}) => {
  if (!members || members.length === 0) {
    return (
      <div className="rounded-2xl p-6 text-center text-white/60">
        Aucune invitation pour le moment
      </div>
    );
  }

  return (
    <div className="flex h-max max-h-[180px] flex-col gap-3 overflow-auto pr-2 custom-scrollbar">
      {members.map((member, index) => (
        <MemberInvite
          key={`${member.email ?? member.name}-${index}`}
          {...member}
          onDelete={() => onRemove?.(index)}
        />
      ))}
    </div>
  );
};

export default ListMemberInvite;
