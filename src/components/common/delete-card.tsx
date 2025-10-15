import { useState } from "react";

import CommonButton from "@/components/common/button";
import CloseButton from "@/components/common/close-button";

import { cn } from "@/lib/utils";

interface DeleteCardProps {
  className?: string;
  onClose?: () => void;
  handleDelete: () => void;
  title: string;
  isCloseButton?: boolean;
  titleButton?: string;
}
const DeleteCard = ({
  className = "",
  onClose,
  handleDelete,
  title,
  isCloseButton = true,
  titleButton = "Oui, supprimer",
}: DeleteCardProps) => {
  const [isLoading, setIsLoading] = useState(false);
  const onDelete = async () => {
    try {
      setIsLoading(true);
      await handleDelete();
      onClose?.();
    } finally {
      setIsLoading(false);
    }
  };
  return (
    <div
      className={cn(
        "background-calendar filter-blur input-border w-[410px] cursor-default rounded-xl p-5",
        className,
      )}
      onClick={(e) => {
        e.stopPropagation();
      }}
    >
      <div className="flex items-center">
        <p className="flex-1 text-center text-base font-medium">{title}</p>
        {isCloseButton && <CloseButton onClose={onClose} />}
      </div>

      <div className="mt-[25px]">
        <CommonButton
          className="w-full"
          isLoading={isLoading}
          onClick={onDelete}
        >
          <span className="text-base">{titleButton}</span>
        </CommonButton>
        <CommonButton
          variant="secondary"
          className="mt-3 w-full"
          onClick={onClose}
        >
          <span className="text-base">Annuler</span>
        </CommonButton>
      </div>
    </div>
  );
};

export default DeleteCard;
