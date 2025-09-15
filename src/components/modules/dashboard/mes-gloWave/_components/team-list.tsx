import { useEffect } from "react";

import { Loading } from "@/components/common/loading";

import { GlowaveTemplates } from "@/services/glowave/types";

import TeamCard from "./team-items";

export interface TeamListProps {
  glowaveTemplates: GlowaveTemplates[];
  selectionMode?: boolean;
  selectedIds?: string[];
  onToggleSelect?: (id: string) => void;
  fetchGlowaveTemplates: () => void;
  isLoadingTemplates: boolean;
}

export const TeamList = ({
  selectionMode,
  selectedIds = [],
  onToggleSelect,
  glowaveTemplates,
  fetchGlowaveTemplates,
  isLoadingTemplates,
}: TeamListProps) => {
  useEffect(() => {
    fetchGlowaveTemplates();
  }, []);

  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
      {isLoadingTemplates && <Loading className="col-span-3" />}
      {glowaveTemplates?.length === 0 && !isLoadingTemplates && (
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
          glowaveTemplateIdFormat={team.glowaveTemplateId}
          slug={team.slug}
          selectionMode={selectionMode}
          isSelected={selectedIds.includes(team._id)}
          onToggleSelect={onToggleSelect}
        />
      ))}
    </div>
  );
};

export default TeamList;
