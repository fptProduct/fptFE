import { useEffect, useRef, useState } from "react";

import useHandleError from "@/hooks/use-handle-error";
import { GlowaveActions } from "@/services/glowave/actions";
import { GetGlowaveRequest, Glowave } from "@/services/glowave/types";

import ListGlowave from "./list-glowave";

const LIMIT = 20;
const IS_ONLINE = true;
const IS_OFFLINE = false;

interface MesGlowavesProps {
  selectionMode?: boolean;
  selectedIds?: string[];
  onToggleSelect?: (id: string) => void;
  onIdsLoaded?: (ids: string[]) => void;
}

const MesGlowaves = ({
  selectionMode,
  selectedIds = [],
  onToggleSelect,
  onIdsLoaded,
}: MesGlowavesProps) => {
  const handleError = useHandleError();
  const [glowaveOnline, setGlowaveOnline] = useState<Glowave[] | null>(null);
  const [glowaveOffline, setGlowaveOffline] = useState<Glowave[] | null>(null);
  const [isLoadingOnline, setIsLoadingOnline] = useState(false);
  const [isLoadingOffline, setIsLoadingOffline] = useState(false);
  const page = 1;

  useEffect(() => {
    const fetchGlowaveOnline = async () => {
      const dataRequest: GetGlowaveRequest = {
        limit: LIMIT,
        page: page,
        isPublished: IS_ONLINE,
      };
      try {
        setIsLoadingOnline(true);
        const res = await GlowaveActions.GetGlowave(dataRequest);
        setGlowaveOnline(res.payload.data);
      } catch (error) {
        handleError(error);
      } finally {
        setIsLoadingOnline(false);
      }
    };
    const fetchGlowaveOffline = async () => {
      const dataRequest: GetGlowaveRequest = {
        limit: LIMIT,
        page: page,
        isPublished: IS_OFFLINE,
      };
      try {
        setIsLoadingOffline(true);
        const res = await GlowaveActions.GetGlowave(dataRequest);
        setGlowaveOffline(res.payload.data);
      } catch (error) {
        handleError(error);
      } finally {
        setIsLoadingOffline(false);
      }
    };

    fetchGlowaveOnline();
    fetchGlowaveOffline();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Notify parent of all IDs when data changes
  const lastIdsRef = useRef<string[]>([]);
  useEffect(() => {
    const onlineIds = (glowaveOnline || []).map((g) => g._id);
    const offlineIds = (glowaveOffline || []).map((g) => g._id);
    const nextIds = [...onlineIds, ...offlineIds];

    // Only notify if changed (length or any element differs)
    const prev = lastIdsRef.current;
    const changed =
      prev.length !== nextIds.length || prev.some((id, i) => id !== nextIds[i]);

    if (changed) {
      lastIdsRef.current = nextIds;
      onIdsLoaded?.(nextIds);
    }
  }, [glowaveOnline, glowaveOffline, onIdsLoaded]);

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
