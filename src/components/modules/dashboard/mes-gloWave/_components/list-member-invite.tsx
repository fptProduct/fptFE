import { Members } from "@/services/glowave/types";
import { TeamMember } from "@/services/team/types";

import MemberInvite from "./member-invite";

interface ListMemberInviteProps {
  members: TeamMember[];
  id: string;
  setListUtilisateur?: React.Dispatch<React.SetStateAction<Members[]>>;
  fetchGetMembersInclude: () => Promise<void>;
  fetchGetMembersExclude: () => Promise<void>;
}

const ListMemberInvite = ({
  members,
  id,
  setListUtilisateur,
  fetchGetMembersInclude,
  fetchGetMembersExclude,
}: ListMemberInviteProps) => {
  if (!members || members.length === 0) {
    return (
      <div className="rounded-2xl p-6 text-center text-white/60">
        Aucune invitation pour le moment
      </div>
    );
  }

  return (
    <div className="flex h-max max-h-[280px] flex-col gap-3 overflow-y-auto pr-2">
      {members.map((member) => (
        <MemberInvite
          key={member.user.userId}
          name={`${member.user.firstName} ${member.user.lastName}`}
          email={member.user.email}
          userId={member._id}
          userIdFormat={member.user.userId}
          id={id}
          setListUtilisateur={setListUtilisateur}
          fetchGetMembersInclude={fetchGetMembersInclude}
          fetchGetMembersExclude={fetchGetMembersExclude}
        />
      ))}
    </div>
  );
};

export default ListMemberInvite;
