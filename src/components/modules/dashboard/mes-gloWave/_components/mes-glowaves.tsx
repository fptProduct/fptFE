import { useFetchListGlowave } from "@/services/glowave/hooks";

import ListGlowave from "./list-glowave";

const MesGlowaves = () => {
  const { glowaveOnline, glowaveOffline, isLoadingOnline, isLoadingOffline } =
    useFetchListGlowave();

  return (
    <div className="flex w-full flex-col gap-6 lg:mt-9">
      {/* Online */}
      <div className="flex flex-col gap-4">
        <h2 className="text-sm font-medium text-lavenderGray">En ligne</h2>
        <ListGlowave
          type="online"
          listGlowave={glowaveOnline || []}
          isLoading={isLoadingOnline}
        />
      </div>

      {/* Offline*/}
      <div className="flex flex-col gap-4">
        <h2 className="text-sm font-medium text-lavenderGray">Hors ligne</h2>
        <ListGlowave
          type="offline"
          listGlowave={glowaveOffline || []}
          isLoading={isLoadingOffline}
        />
      </div>
    </div>
  );
};

export default MesGlowaves;
