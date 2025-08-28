import { useEffect } from "react";

import type { Glowave } from "@/services/glowave/types";

import ListGlowave from "./list-glowave";

interface MesGlowavesProps {
  selectionMode?: boolean;
  selectedIds?: string[];
  onToggleSelect?: (id: string) => void;
  glowaveOnline: Glowave[] | null;
  glowaveOffline: Glowave[] | null;
  isLoadingOnline: boolean;
  isLoadingOffline: boolean;
  fetchGlowaveOffline: () => void;
  fetchGlowaveOnline: () => void;
}

const MesGlowaves = ({
  selectionMode,
  selectedIds = [],
  onToggleSelect,
  glowaveOnline,
  glowaveOffline,
  isLoadingOnline,
  isLoadingOffline,
  fetchGlowaveOnline,
  fetchGlowaveOffline,
}: MesGlowavesProps) => {
  useEffect(() => {
    fetchGlowaveOffline();
    fetchGlowaveOnline();
  }, []);

  return (
    <div className="flex w-full flex-col gap-6 lg:mt-9">
      {/* Online */}
      <div className="flex flex-col gap-4">
        <h2 className="text-sm font-medium text-lavenderGray">En ligne</h2>
        <ListGlowave
          type="online"
          listGlowave={glowaveOnline || []}
          isLoading={isLoadingOnline}
          selectionMode={selectionMode}
          selectedIds={selectedIds}
          onToggleSelect={onToggleSelect}
        />
      </div>

      {/* Offline*/}
      <div className="flex flex-col gap-4">
        <h2 className="text-sm font-medium text-lavenderGray">Hors ligne</h2>
        <ListGlowave
          type="offline"
          listGlowave={glowaveOffline || []}
          isLoading={isLoadingOffline}
          selectionMode={selectionMode}
          selectedIds={selectedIds}
          onToggleSelect={onToggleSelect}
        />
      </div>
    </div>
  );
};

export default MesGlowaves;
