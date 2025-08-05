import { useState } from "react";

import { cn } from "@/lib/utils";

import NoteEdit from "./note-edit";
import NoteInfo from "./note-info";

const NoteGroup = () => {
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
        <NoteInfo onShowEditForm={handleShowEditForm} />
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
        />
      </div>
    </>
  );
};

export default NoteGroup;
