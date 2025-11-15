import { useEffect, useState } from "react";

import { cn } from "@/lib/utils";
import { Lead } from "@/services/team/types";

import ComplementaryEdit from "./complementary-edit";
import ComplementaryInfo from "./complementary-info";

interface ComplementaryGroupProps {
  lead?: Lead | null;
  fetchGetLeads: (currentPage?: number) => void;
  currentPage: number;
}

const ComplementaryGroup = ({
  lead,
  fetchGetLeads,
  currentPage,
}: ComplementaryGroupProps) => {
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
        <ComplementaryInfo
          onShowEditForm={handleShowEditForm}
          leadInfo={leadInfo}
        />
      </div>

      <div
        className={cn(
          "w-[376px] transition-all duration-500 ease-in-out",
          showEditForm ? "h-auto opacity-100" : "h-0 overflow-hidden opacity-0",
        )}
      >
        <ComplementaryEdit
          showEditForm={showEditForm}
          leadInfo={leadInfo}
          setLeadInfo={setLeadInfo}
          onShowEditForm={handleShowEditForm}
          onCloseEditForm={handleCloseEditForm}
          fetchGetLeads={fetchGetLeads}
          currentPage={currentPage}
        />
      </div>
    </>
  );
};

export default ComplementaryGroup;
