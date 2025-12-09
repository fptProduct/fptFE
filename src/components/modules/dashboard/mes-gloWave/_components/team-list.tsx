import { useEffect } from "react";

import { Loading } from "@/components/common/loading";
import Pagination from "@/components/common/pagination";

import { GlowaveTemplates } from "@/services/glowave/types";

import TeamCard from "./team-items";

export interface TeamListProps {
  glowaveTemplates: GlowaveTemplates[];
  selectionMode?: boolean;
  selectedIds?: string[];
  onToggleSelect?: (id: string) => void;
  fetchGlowaveTemplates: () => void;
  isLoadingTemplates: boolean;
  // Pagination props
  currentPage: number;
  totalPages: number;
  onPageChange: (page: number) => void;
}

export const TeamList = ({
  selectionMode,
  selectedIds = [],
  onToggleSelect,
  glowaveTemplates,
  fetchGlowaveTemplates,
  isLoadingTemplates,
  currentPage,
  totalPages,
  onPageChange,
}: TeamListProps) => {
  useEffect(() => {
    fetchGlowaveTemplates();
  }, []);

  return (
    <div className="flex w-full flex-col gap-4">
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
            selectionMode={selectionMode}
            isSelected={selectedIds.includes(team._id)}
            onToggleSelect={onToggleSelect}
          />
        ))}
      </div>

      {/* Templates Pagination */}
      {totalPages > 1 && (
        <div className="flex items-center justify-center px-4 py-2">
          <Pagination
            currentPage={currentPage}
            totalPages={totalPages}
            onPageChange={onPageChange}
          />
        </div>
      )}
    </div>
  );
};

export default TeamList;
