import { useState } from "react";

import CommonButton from "@/components/common/button";
import CloseButton from "@/components/common/close-button";

import { cn } from "@/lib/utils";

interface DeleteCardProps {
  className?: string;
  onClose?: () => void;
}
const DeleteCard = ({ className = "", onClose }: DeleteCardProps) => {
  const [isLoading, setIsLoading] = useState(false);
  const handleDelete = async () => {
    try {
      setIsLoading(true);
      await new Promise((resolve) => setTimeout(resolve, 1000));
      onClose?.();
    } catch (error) {
      console.log(error);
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
        <p className="flex-1 text-center text-base font-medium">
          Supprimer la fiche contact
        </p>
        <CloseButton onClose={onClose} />
      </div>

      <div className="mt-[25px]">
        <CommonButton
          className="w-full"
          isLoading={isLoading}
          onClick={handleDelete}
        >
          <span className="text-base">Oui, supprimer</span>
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
