import { Loading } from "@/components/common/loading";

import type { Glowave } from "@/services/glowave/types";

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
  isLoading = false,
  selectionMode,
  selectedIds = [],
  onToggleSelect,
}: ListGlowaveProps) => {
  if (isLoading) {
    return (
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
        <Loading className="col-span-3" />
      </div>
    );
  }

  if (listGlowave.length === 0) {
    return (
      <div className="grid grid-cols-1 gap-4">
        <p className="col-span-3 text-center text-sm font-medium text-lavenderGray">
          {type === "online"
            ? "Aucune GloWave Profile en ligne."
            : "Aucune GloWave Profile en ligne."}
        </p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
      {listGlowave.map((item) => (
        <GloWaveItem
          key={item._id}
          type={type}
          avatar={item.avatar}
          name={item.name}
          totalViews={item.totalViews}
          totalFollowers={item.totalFollowers}
          id={item._id}
          utilisateurs={item.members}
          isSelected={selectedIds.includes(item._id)}
          selectionMode={selectionMode}
          onToggleSelect={onToggleSelect}
          isOnline={item.isPublished}
          glowaveIdFormat={item.glowaveId}
        />
      ))}
    </div>
  );
};

export default ListGlowave;
