import { offlineUsers, onlineUsers } from "@/services/user-data";

import GloWaveItem from "./items-glowave";

interface ListGlowaveProps {
  type: "online" | "offline";
}

const ListGlowave = ({ type }: ListGlowaveProps) => {
  return (
    <div>
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
        {type === "online" && (
          <>
            {onlineUsers.map((user, id) => (
              <GloWaveItem
                key={id}
                {...user}
                type={type}
                bio={user.bio}
                design={user.design}
                contact={user.contact}
              />
            ))}
          </>
        )}

        {type === "offline" && (
          <>
            {offlineUsers.map((user, id) => (
              <GloWaveItem
                key={id}
                {...user}
                type={type}
                bio={user.bio}
                design={user.design}
                contact={user.contact}
              />
            ))}
          </>
        )}
      </div>
    </div>
  );
};

export default ListGlowave;
