import { useEffect, useState } from "react";

import { cn } from "@/lib/utils";
import { Lead } from "@/services/team/types";

import NoteEdit from "./note-edit";
import NoteInfo from "./note-info";

interface NoteGroupProps {
  lead?: Lead | null;
  fetchGetLeads?: (currentPage?: number) => void;
  currentPage?: number;
}

const NoteGroup = ({ lead, fetchGetLeads, currentPage }: NoteGroupProps) => {
  const [showEditForm, setShowEditForm] = useState(false);
  const [leadInfo, setLeadInfo] = useState<Lead | null>(lead || null);

  useEffect(() => {
    setLeadInfo(lead || null);
  }, [lead]);

  const handleShowEditForm = () => {
    setShowEditForm(true);
  };

  const handleCloseEditForm = () => {
    setShowEditForm(false);
  };

  return (
    <>
      <div
        className={cn(
          "w-[376px] transition-all duration-500 ease-in-out",
          !showEditForm
            ? "h-auto opacity-100"
            : "h-0 overflow-hidden opacity-0",
        )}
      >
        <NoteInfo onShowEditForm={handleShowEditForm} leadInfo={leadInfo} />
      </div>

      <div
        className={cn(
          "w-[376px] transition-all duration-500 ease-in-out",
          showEditForm ? "h-auto opacity-100" : "h-0 overflow-hidden opacity-0",
        )}
      >
        <NoteEdit
          showEditForm={showEditForm}
          onShowEditForm={handleShowEditForm}
          onCloseEditForm={handleCloseEditForm}
          leadInfo={leadInfo}
          setLeadInfo={setLeadInfo}
          fetchGetLeads={fetchGetLeads}
          currentPage={currentPage}
        />
      </div>
    </>
  );
};

export default NoteGroup;
