import { useEffect, useState } from "react";

import { Loading } from "@/components/common/loading";

import useHandleError from "@/hooks/use-handle-error";
import { GlowaveActions } from "@/services/glowave/actions";
import { Glowave } from "@/services/glowave/types";

import GloWaveItem from "./items-glowave";

interface ListGlowaveProps {
  type: "online" | "offline";
}

const ListGlowave = ({ type }: ListGlowaveProps) => {
  const handleError = useHandleError();
  const [glowaveOnline, setGlowaveOnline] = useState<Glowave[] | null>(null);
  const [glowaveOffline, setGlowaveOffline] = useState<Glowave[] | null>(null);
  const [isLoadingOnline, setIsLoadingOnline] = useState(false);
  const [isLoadingOffline, setIsLoadingOffline] = useState(false);

  useEffect(() => {
    const fetchGlowaveOnline = async () => {
      try {
        setIsLoadingOnline(true);
        const res = await GlowaveActions.GetGlowave(20, 1, true);
        setGlowaveOnline(res.payload.data);
      } catch (error) {
        handleError(error);
        setIsLoadingOnline(false);
      } finally {
        setIsLoadingOnline(false);
      }
    };
    const fetchGlowaveOffline = async () => {
      try {
        setIsLoadingOffline(true);
        const res = await GlowaveActions.GetGlowave(20, 1, false);
        setGlowaveOffline(res.payload.data);
      } catch (error) {
        handleError(error);
        setIsLoadingOffline(false);
      } finally {
        setIsLoadingOffline(false);
      }
    };

    fetchGlowaveOnline();
    fetchGlowaveOffline();
  }, []);

  return (
    <div>
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
        {type === "online" && (
          <>
            {isLoadingOnline && <Loading className="col-span-3" />}
            {glowaveOnline?.length === 0 && (
              <p className="col-span-3 text-center text-sm font-medium text-lavenderGray">
                Aucun glowave en ligne.
              </p>
            )}
            {glowaveOnline?.map((item) => (
              <GloWaveItem
                key={item._id}
                type={type}
                avatar={item.avatar}
                name={item.name}
                totalViews={item.totalViews}
                followersCount={item.followersCount}
                id={item._id}
                utilisateurs={item.members}
                isOnline={true}
              />
            ))}
          </>
        )}

        {type === "offline" && (
          <>
            {isLoadingOffline && <Loading className="col-span-3" />}
            {glowaveOffline?.length === 0 && (
              <p className="col-span-3 text-center text-sm font-medium text-lavenderGray">
                Aucun glowave hors ligne.
              </p>
            )}
            {glowaveOffline?.map((item) => (
              <GloWaveItem
                key={item._id}
                type={type}
                avatar={item.avatar}
                name={item.name}
                totalViews={item.totalViews}
                followersCount={item.followersCount}
                id={item._id}
                utilisateurs={item.members}
                isOnline={false}
              />
            ))}
          </>
        )}
      </div>
    </div>
  );
};

export default ListGlowave;
