import { Loading } from "@/components/common/loading";

import { useFetchListGlowaveTemplates } from "@/services/glowave/hooks";

import TeamCard from "./team-items";

export interface Team {
  name: string;
  count: number;
  id: string;
}

export const TeamList = () => {
  const { isLoading, glowaveTemplates } = useFetchListGlowaveTemplates();

  return (
    <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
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
          slug={team.slug}
        />
      ))}
    </div>
  );
};

export default TeamList;
