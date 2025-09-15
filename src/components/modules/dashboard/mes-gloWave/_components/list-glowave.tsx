import { Loading } from "@/components/common/loading";

import { Glowave } from "@/services/glowave/types";

import GloWaveItem from "./items-glowave";

interface ListGlowaveProps {
  type: "online" | "offline";
  listGlowave: Glowave[];
  isLoading?: boolean;
  selectionMode?: boolean;
  selectedIds?: string[];
  onToggleSelect?: (id: string) => void;
}

const ListGlowave = ({
  type,
  listGlowave,
  isLoading,
  selectionMode,
  selectedIds = [],
  onToggleSelect,
}: ListGlowaveProps) => {
  return (
    <div>
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
        {isLoading && <Loading className="col-span-3" />}
        {listGlowave?.length === 0 && !isLoading && (
          <p className="col-span-3 text-center text-sm font-medium text-lavenderGray">
            {type === "online"
              ? "Aucun glowave en ligne."
              : "Aucun glowave hors ligne."}
          </p>
        )}
        {listGlowave?.map((item) => (
          <GloWaveItem
            key={item._id}
            type={type}
            avatar={item.avatar}
            name={item.name}
            totalViews={item.totalViews}
            followersCount={item.followersCount}
            id={item._id}
            utilisateurs={item.members}
            isSelected={selectedIds.includes(item._id)}
            selectionMode={selectionMode}
            onToggleSelect={onToggleSelect}
            isOnline={item.isPublished}
            slug={item.slug}
            glowaveIdFormat={item.glowaveId}
          />
        ))}
      </div>
    </div>
  );
};

export default ListGlowave;
