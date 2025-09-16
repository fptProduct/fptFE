import { useEffect, useState } from "react";

import { cn } from "@/lib/utils";
import { Lead } from "@/services/team/types";

import ProspectEdit from "./prospect-edit";
import ProspectInfo from "./prospect-info";

interface ProspectGroupProps {
  onClose?: () => void;
  lead: Lead | null;
  fetchGetLeads: (currentPage?: number) => void;
  currentPage: number;
}

const ProspectGroup = ({
  onClose,
  lead,
  fetchGetLeads,
  currentPage,
}: ProspectGroupProps) => {
  const [showEditForm, setShowEditForm] = useState(false);
  const [leadInfo, setLeadInfo] = useState<Lead | null>(lead);

  useEffect(() => {
    setLeadInfo(lead);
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
        <ProspectInfo
          onShowEditForm={handleShowEditForm}
          onClose={onClose}
          leadInfo={leadInfo}
        />
      </div>

      <div
        className={cn(
          "w-[376px] transition-all duration-500 ease-in-out",
          showEditForm ? "h-auto opacity-100" : "h-0 overflow-hidden opacity-0",
        )}
      >
        <ProspectEdit
          onClose={onClose}
          onShowEditForm={handleShowEditForm}
          onCloseEditForm={handleCloseEditForm}
          showEditForm={showEditForm}
          leadInfo={leadInfo}
          setLeadInfo={setLeadInfo}
          fetchGetLeads={fetchGetLeads}
          currentPage={currentPage}
        />
      </div>
    </>
  );
};

export default ProspectGroup;
