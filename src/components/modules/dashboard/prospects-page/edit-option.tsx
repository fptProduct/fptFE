import { useEffect, useRef, useState } from "react";
import toast from "react-hot-toast";
import { motion, Variants } from "framer-motion";

// import CommonButton from "@/components/common/button";
import DeleteCard from "@/components/common/delete-card";
import Overlay from "@/components/common/overlay";

import useHandleError from "@/hooks/use-handle-error";
// import useLockScroll from "@/hooks/use-lock-scroll";
import { cn } from "@/lib/utils";
import { TeamActions } from "@/services/team/actions";
import { Lead } from "@/services/team/types";

import ComplementaryGroup from "./complementary-group";
import ExportDetailButton from "./export-detail-button";
import NoteGroup from "./note-group";
import ProspectGroup from "./prospect-group";

interface EditOptionProps {
  className?: string;
  onCloseEditOptions?: () => void;
  id: string;
  fetchGetLeads: (currentPage?: number) => void;
  currentPage: number;
}

const editVariants: Variants = {
  hidden: {
    opacity: 0,
  },
  visible: {
    opacity: 1,
    transition: {
      duration: 0.3,
    },
  },
};

const EditOption = ({
  className = "",
  onCloseEditOptions,
  id,
  fetchGetLeads,
  currentPage,
}: EditOptionProps) => {
  const handleError = useHandleError();

  const [isOpenDeleteCard, setIsOpenDeleteCard] = useState(false);
  // const [isLoading, setIsLoading] = useState(false);
  const editRef = useRef<HTMLDivElement>(null);
  const [lead, setLead] = useState<Lead | null>(null);

  // useLockScroll(isOpenDeleteCard);

  // const handleDownload = async () => {
  //   try {
  //     setIsLoading(true);
  //     await new Promise((resolve) => setTimeout(resolve, 1000));
  //   } catch (error) {
  //     console.log(error);
  //   } finally {
  //     setIsLoading(false);
  //   }
  // };

  const handleDeleteEdit = async () => {
    try {
      await TeamActions.DeleteLead({ leadIds: [id] });
      toast.success("La fiche de contact a été supprimée");
      fetchGetLeads();
      onCloseEditOptions?.();
    } catch (error) {
      handleError(error);
    }
  };
  const handleCloseDeleteCard = () => {
    setIsOpenDeleteCard(false);
  };

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        editRef.current &&
        !editRef.current.contains(event.target as Node) &&
        !isOpenDeleteCard
      ) {
        onCloseEditOptions?.();
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [onCloseEditOptions, isOpenDeleteCard]);

  useEffect(() => {
    const fetchLeadDetail = async () => {
      try {
        const res = await TeamActions.GetLeadDetail(id);
        setLead(res.payload);
      } catch (error) {
        handleError(error);
      }
    };
    fetchLeadDetail();
  }, []);

  return (
    <>
      <motion.div
        ref={editRef}
        className={cn(
          "background-calendar filter-blur input-border relative max-h-[85vh] w-[400px] cursor-default overflow-y-auto rounded-xl border p-3 scrollbar-hide",
          className,
        )}
        onClick={(e) => {
          e.stopPropagation();
        }}
        variants={editVariants}
        initial="hidden"
        animate="visible"
      >
        <ProspectGroup
          onClose={onCloseEditOptions}
          lead={lead}
          fetchGetLeads={fetchGetLeads}
          currentPage={currentPage}
        />

        <div className="mt-3">
          <ComplementaryGroup
            lead={lead}
            fetchGetLeads={fetchGetLeads}
            currentPage={currentPage}
          />
        </div>
        <div className="mt-3">
          <NoteGroup
            lead={lead}
            fetchGetLeads={fetchGetLeads}
            currentPage={currentPage}
          />
        </div>

        <div className="mt-3 pt-[18px]">
          <ExportDetailButton lead={lead} />

          <p
            className="mt-[10px] cursor-pointer text-center text-base text-lavenderGray underline transition duration-300 hover:text-blueViolet"
            onClick={() => setIsOpenDeleteCard(true)}
          >
            Supprimer la fiche contact
          </p>
        </div>
      </motion.div>

      {
        <>
          <Overlay isOpen={isOpenDeleteCard} onClose={handleCloseDeleteCard} />
          <DeleteCard
            className={cn(
              "fixed left-1/2 top-1/2 z-50 -translate-x-1/2 -translate-y-1/2 transition-all duration-300 ease-in-out",
              isOpenDeleteCard
                ? "opacity-100"
                : "pointer-events-none opacity-0",
            )}
            title="Supprimer la fiche contact"
            onClose={handleCloseDeleteCard}
            handleDelete={handleDeleteEdit}
          />
        </>
      }
    </>
  );
};

export default EditOption;
