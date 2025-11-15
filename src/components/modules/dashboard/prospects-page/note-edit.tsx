import { useEffect } from "react";
import { Controller, useForm } from "react-hook-form";
import toast from "react-hot-toast";
import { zodResolver } from "@hookform/resolvers/zod";

import BaseTextarea from "@/components/common/base-textarea";
import CommonButton from "@/components/common/button";

import useHandleFormError from "@/hooks/use-handle-form-error";
import { TeamActions } from "@/services/team/actions";
import { Lead, UpdateLeadRequest } from "@/services/team/types";

import { noteInfoSchema, NoteInfoSchemaFormValues } from "./validate-prospect";

interface NoteEditProps {
  onShowEditForm?: () => void;
  onCloseEditForm?: () => void;
  showEditForm?: boolean;
  leadInfo?: Lead | null;
  setLeadInfo?: React.Dispatch<React.SetStateAction<Lead | null>>;
  fetchGetLeads?: (currentPage?: number) => void;
  currentPage?: number;
}

const NoteEdit = ({
  onCloseEditForm,
  showEditForm,
  leadInfo,
  setLeadInfo,
  fetchGetLeads,
  currentPage,
}: NoteEditProps) => {
  const handleError = useHandleFormError();

  const {
    handleSubmit,
    control,
    reset,
    formState: { isSubmitting: isLoading },
    ...form
  } = useForm<NoteInfoSchemaFormValues>({
    resolver: zodResolver(noteInfoSchema),
    defaultValues: {
      note: "",
    },
  });

  useEffect(() => {
    if (showEditForm && leadInfo) {
      const note = leadInfo?.adminNotes?.[0] || "";
      reset({
        note: note || "",
      });
    }
  }, [showEditForm, leadInfo, reset]);

  const onSubmit = async (data: NoteInfoSchemaFormValues) => {
    try {
      const dataRequest: Partial<UpdateLeadRequest> = {
        adminNotes: data.note?.trim() ? [data.note.trim()] : [],
      };

      const res = await TeamActions.UpdateLead(
        leadInfo!._id,
        dataRequest as UpdateLeadRequest,
      );
      setLeadInfo?.(res.payload);
      fetchGetLeads?.(currentPage);
      toast.success("La note a été mise à jour");
      onCloseEditForm?.();
    } catch (error) {
      handleError(form as any, error);
    }
  };

  return (
    <div className="pagination-background rounded-lg p-3">
      <h4 className="text-base font-semibold">Information du prospects</h4>
      <form onSubmit={handleSubmit(onSubmit)} className="mt-3">
        <div className="px-3">
          <Controller
            control={control}
            name="note"
            render={({ field, fieldState: { error } }) => (
              <BaseTextarea
                {...field}
                placeholder="Insérer une note"
                className="h-[84px]"
                error={error?.message}
              />
            )}
          />
        </div>
        <CommonButton
          variant="secondary"
          className="mt-3 w-full"
          type="button"
          onClick={() => {
            onCloseEditForm?.();
          }}
        >
          <span className="text-base">Annuler</span>
        </CommonButton>

        <CommonButton
          variant="primary"
          className="mt-2 w-full"
          type="submit"
          isLoading={isLoading}
        >
          <span className="text-base">Enregistrer</span>
        </CommonButton>
      </form>
    </div>
  );
};

export default NoteEdit;
