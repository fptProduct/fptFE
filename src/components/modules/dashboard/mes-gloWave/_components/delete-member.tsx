import { createPortal } from "react-dom";

import DeleteCard from "@/components/common/delete-card";
import Overlay from "@/components/common/overlay";

import { cn } from "@/lib/utils";

interface DeleteMemberProps {
  isOpen: boolean;
  onClose: () => void;
  onDelete: () => void;
}

const DeleteMember = ({ isOpen, onClose, onDelete }: DeleteMemberProps) => {
  return createPortal(
    <Overlay isOpen={isOpen} onClose={onClose} className="z-[1000]">
      <DeleteCard
        className={cn(
          "background-calendar transition-all duration-300 ease-in-out",
          isOpen ? "opacity-100" : "pointer-events-none opacity-0",
        )}
        title="Retirer un utilisateur"
        onClose={onClose}
        handleDelete={onDelete}
      />
    </Overlay>,
    document.body,
  );
};

export default DeleteMember;
