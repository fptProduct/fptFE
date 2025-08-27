import { useEffect, useState } from "react";

import { Loading } from "@/components/common/loading";

import useHandleError from "@/hooks/use-handle-error";
import { GlowaveActions } from "@/services/glowave/actions";
import { GetGlowaveRequest, GlowaveTemplate } from "@/services/glowave/types";

import TeamCard from "./team-items";

export interface Team {
  name: string;
  count: number;
  id: string;
}
const LIMIT = 20;
const IS_PUBLISHED = true;

export const TeamList = () => {
  const handleError = useHandleError();
  const [glowaveTemplates, setGlowaveTemplates] = useState<GlowaveTemplate[]>(
    [],
  );
  const [isLoading, setIsLoading] = useState(false);
  const page = 1;

  useEffect(() => {
    const fetchGlowaveTemplates = async () => {
      const dataRequest: GetGlowaveRequest = {
        limit: LIMIT,
        page: page,
        isPublished: IS_PUBLISHED,
      };
      try {
        setIsLoading(true);
        const res = await GlowaveActions.GetGlowaveTemplates(dataRequest);
        setGlowaveTemplates(res.payload.data);
      } catch (error) {
        handleError(error);
      } finally {
        setIsLoading(false);
      }
    };

    fetchGlowaveTemplates();
  }, []);

  return (
    <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
      {isLoading && <Loading className="col-span-3" />}
      {glowaveTemplates?.length === 0 && !isLoading && (
        <p className="col-span-3 text-center text-sm font-medium text-lavenderGray">
          Aucun glowave template.
        </p>
      )}
      {glowaveTemplates.map((team) => (
        <TeamCard
          key={team._id}
          name={team.templateName}
          count={team.glowavesCount}
          id={team._id}
        />
      ))}
    </div>
  );
};

export default TeamList;
