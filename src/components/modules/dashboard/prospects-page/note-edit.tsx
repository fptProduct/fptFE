import { useEffect } from "react";
import { Controller, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";

import BaseTextarea from "@/components/common/base-textarea";
import CommonButton from "@/components/common/button";

import { noteInfoSchema, NoteInfoSchemaFormValues } from "./validate-prospect";

interface NoteEditProps {
  onShowEditForm?: () => void;
  onCloseEditForm?: () => void;
  showEditForm?: boolean;
}

const NoteEdit = ({ onCloseEditForm, showEditForm }: NoteEditProps) => {
  const {
    handleSubmit,
    control,
    reset,
    formState: { isSubmitting: isLoading },
  } = useForm<NoteInfoSchemaFormValues>({
    resolver: zodResolver(noteInfoSchema),
    defaultValues: {
      note: "",
    },
  });

  useEffect(() => {
    if (showEditForm) {
      reset({
        note: "Aucune note",
      });
    }
  }, [showEditForm]);

  const onSubmit = async (data: NoteInfoSchemaFormValues) => {
    await new Promise((resolve) => setTimeout(resolve, 1000));
    console.log(data);
    onCloseEditForm?.();
  };

  return (
    <div className="pagination-background rounded-[8px] p-3">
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
          isLoading={isLoading}
        >
          <span className="text-base">Enregistrer</span>
        </CommonButton>
      </form>
    </div>
  );
};

export default NoteEdit;
