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
    <div className="scrollbar-hide flex max-h-60 flex-col gap-3 overflow-y-auto">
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
