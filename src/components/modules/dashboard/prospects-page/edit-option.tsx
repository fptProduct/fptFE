import { useState } from "react";
import toast from "react-hot-toast";

import CommonButton from "@/components/common/button";
import DeleteCard from "@/components/common/delete-card";

import useLockScroll from "@/hooks/use-lock-scroll";
import { cn } from "@/lib/utils";

import ComplementaryGroup from "./complementary-group";
import NoteGroup from "./note-group";
import ProspectGroup from "./prospect-group";

interface EditOptionProps {
  className?: string;
  onCloseEditOptions?: () => void;
}

const EditOption = ({
  className = "",
  onCloseEditOptions,
}: EditOptionProps) => {
  const [isOpenDeleteCard, setIsOpenDeleteCard] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  useLockScroll(isOpenDeleteCard);

  const handleDownload = async () => {
    try {
      setIsLoading(true);
      await new Promise((resolve) => setTimeout(resolve, 1000));
    } catch (error) {
      console.log(error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleDeleteEdit = async () => {
    try {
      await new Promise((resolve) => setTimeout(resolve, 2000));
      toast.success("La fiche de contact a été supprimée");
    } catch (error) {
      console.log(error);
      toast.error("Impossible de supprimer la fiche de contact");
    }
  };
  const handleClose = () => {
    setIsOpenDeleteCard(false);
  };
  return (
    <>
      <div
        className={cn(
          "background-calendar filter-blur scrollbar-hide input-border relative h-[718px] w-[400px] cursor-default overflow-y-auto rounded-xl border p-3",
          className,
        )}
        onClick={(e) => {
          e.stopPropagation();
        }}
      >
        <ProspectGroup onClose={onCloseEditOptions} />
        <div className="mt-3">
          <ComplementaryGroup />
        </div>
        <div className="mt-3">
          <NoteGroup />
        </div>

        <div className="mt-3 pt-[18px]">
          <CommonButton
            variant="primary"
            className="w-full"
            onClick={handleDownload}
            isLoading={isLoading}
          >
            <span className="text-base">Télécharger la fiche contact</span>
          </CommonButton>

          <p
            className="mt-[10px] cursor-pointer text-center text-base text-lavenderGray underline transition duration-300 hover:text-blueViolet"
            onClick={() => setIsOpenDeleteCard(true)}
          >
            Supprimer la fiche contact
          </p>
        </div>
      </div>
      {
        <>
          <div
            className={cn(
              "fixed inset-0 z-40 flex h-full w-full cursor-default items-center justify-center bg-black/50",
              isOpenDeleteCard ? "flex" : "hidden",
            )}
            onClick={(e) => {
              e.stopPropagation();
              setIsOpenDeleteCard(false);
            }}
          ></div>
          <DeleteCard
            className={cn(
              "fixed left-1/2 top-1/2 z-50 -translate-x-1/2 -translate-y-1/2 transition-all duration-300 ease-in-out",
              isOpenDeleteCard
                ? "opacity-100"
                : "pointer-events-none opacity-0",
            )}
            title="Supprimer la fiche contact"
            onClose={handleClose}
            handleDelete={handleDeleteEdit}
          />
        </>
      }
    </>
  );
};

export default EditOption;
