import { useState } from "react";

import { cn } from "@/lib/utils";

import ProspectEdit from "./prospect-edit";
import ProspectInfo from "./prospect-info";

interface ProspectGroupProps {
  onClose?: () => void;
}

const ProspectGroup = ({ onClose }: ProspectGroupProps) => {
  const [showEditForm, setShowEditForm] = useState(false);

  const handleShowEditForm = () => {
    setShowEditForm(true);
  };

  const handleCloseEditForm = () => {
    setShowEditForm(false);
  };

  console.log(showEditForm);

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
        <ProspectInfo onShowEditForm={handleShowEditForm} onClose={onClose} />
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
        />
      </div>
    </>
  );
};

export default ProspectGroup;
