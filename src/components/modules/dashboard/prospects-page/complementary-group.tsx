import { useState } from "react";

import { cn } from "@/lib/utils";

import ComplementaryEdit from "./complementary-edit";
import ComplementaryInfo from "./complementary-info";

const ComplementaryGroup = () => {
  const [showEditForm, setShowEditForm] = useState(false);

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
        <ComplementaryInfo onShowEditForm={handleShowEditForm} />
      </div>

      <div
        className={cn(
          "w-[376px] transition-all duration-500 ease-in-out",
          showEditForm ? "h-auto opacity-100" : "h-0 overflow-hidden opacity-0",
        )}
      >
        <ComplementaryEdit
          showEditForm={showEditForm}
          onShowEditForm={handleShowEditForm}
          onCloseEditForm={handleCloseEditForm}
        />
      </div>
    </>
  );
};

export default ComplementaryGroup;
