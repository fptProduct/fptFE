import Pagination from "@/components/common/pagination";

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
  // Pagination props
  currentPageOnline: number;
  currentPageOffline: number;
  totalPagesOnline: number;
  totalPagesOffline: number;
  onPageChangeOnline: (page: number) => void;
  onPageChangeOffline: (page: number) => void;
}

const MesGlowaves = ({
  selectionMode,
  selectedIds = [],
  onToggleSelect,
  glowaveOnline,
  glowaveOffline,
  isLoadingOnline,
  isLoadingOffline,
  currentPageOnline,
  currentPageOffline,
  totalPagesOnline,
  totalPagesOffline,
  onPageChangeOnline,
  onPageChangeOffline,
}: MesGlowavesProps) => {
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
        {/* Online Pagination */}
        {totalPagesOnline > 1 && (
          <div className="flex items-center justify-center px-4 py-2">
            <Pagination
              currentPage={currentPageOnline}
              totalPages={totalPagesOnline}
              onPageChange={onPageChangeOnline}
            />
          </div>
        )}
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
        {/* Offline Pagination */}
        {totalPagesOffline > 1 && (
          <div className="flex items-center justify-center px-4 py-2">
            <Pagination
              currentPage={currentPageOffline}
              totalPages={totalPagesOffline}
              onPageChange={onPageChangeOffline}
            />
          </div>
        )}
      </div>
    </div>
  );
};

export default MesGlowaves;
