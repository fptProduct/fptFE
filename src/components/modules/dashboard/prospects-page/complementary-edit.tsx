import { useEffect } from "react";
import { Controller, useForm } from "react-hook-form";
import toast from "react-hot-toast";
import { zodResolver } from "@hookform/resolvers/zod";

import BaseInput from "@/components/common/base-input";
import BaseLabel from "@/components/common/base-label";
import CommonButton from "@/components/common/button";

import useHandleFormError from "@/hooks/use-handle-form-error";
import { TeamActions } from "@/services/team/actions";
import { Lead, UpdateLeadRequest } from "@/services/team/types";

import {
  complementaryInfoSchema,
  ComplementaryInfoSchemaFormValues,
} from "./validate-prospect";

interface ComplementaryEditProps {
  onShowEditForm?: () => void;
  onCloseEditForm?: () => void;
  leadInfo: Lead | null;
  showEditForm?: boolean;
  setLeadInfo: React.Dispatch<React.SetStateAction<Lead | null>>;
  fetchGetLeads: (currentPage?: number) => void;
  currentPage: number;
}

const ComplementaryEdit = ({
  onCloseEditForm,
  showEditForm,
  leadInfo,
  setLeadInfo,
  fetchGetLeads,
  currentPage,
}: ComplementaryEditProps) => {
  const handleError = useHandleFormError();

  const {
    handleSubmit,
    control,
    reset,
    formState: { isSubmitting: isLoading },
    ...form
  } = useForm<ComplementaryInfoSchemaFormValues>({
    resolver: zodResolver(complementaryInfoSchema),
    defaultValues: {
      companyName: "",
      companyAddress: "",
      companySiret: "",
      companyPosition: "",
      companyWeb: "",
    },
  });

  useEffect(() => {
    if (showEditForm && leadInfo) {
      reset({
        companyName: leadInfo?.companyName || "",
        companyAddress: leadInfo?.companyAddress || "",
        companySiret: leadInfo?.companySiret || "",
        companyPosition: leadInfo?.companyPosition || "",
        companyWeb: leadInfo?.companyWeb || "",
      });
    }
  }, [showEditForm, leadInfo, reset]);

  const onSubmit = async (data: ComplementaryInfoSchemaFormValues) => {
    try {
      const dataRequest: Partial<UpdateLeadRequest> = {
        companyName: data.companyName || undefined,
        companyAddress: data.companyAddress || undefined,
        companySiret: data.companySiret || undefined,
        companyPosition: data.companyPosition || undefined,
        companyWeb: data.companyWeb || undefined,
      };

      const res = await TeamActions.UpdateLead(
        leadInfo!._id,
        dataRequest as UpdateLeadRequest,
      );
      setLeadInfo(res.payload);
      fetchGetLeads(currentPage);
      toast.success("Les informations complémentaires ont été mises à jour");
      onCloseEditForm?.();
    } catch (error) {
      handleError(form as any, error);
    }
  };

  return (
    <div className="pagination-background rounded-lg p-3">
      <h4 className="text-base font-semibold">Information du prospects</h4>
      <form onSubmit={handleSubmit(onSubmit)} className="mt-3">
        <div className="space-y-1 px-3">
          <div className="space-y-1">
            <BaseLabel title="Entreprise" />
            <Controller
              control={control}
              name="companyName"
              render={({ field, fieldState: { error } }) => (
                <BaseInput
                  {...field}
                  placeholder="Nom de l’entreprise"
                  error={error?.message}
                />
              )}
            />
          </div>
          <div className="space-y-1">
            <BaseLabel title="Adresse" />
            <Controller
              control={control}
              name="companyAddress"
              render={({ field, fieldState: { error } }) => (
                <BaseInput
                  {...field}
                  placeholder="Adresse de l’entreprise"
                  error={error?.message}
                />
              )}
            />
          </div>
          <div className="space-y-1">
            <BaseLabel title="Siret" />
            <Controller
              control={control}
              name="companySiret"
              render={({ field, fieldState: { error } }) => (
                <BaseInput
                  {...field}
                  error={error?.message}
                  placeholder="Siret de l’entreprise"
                />
              )}
            />
          </div>
          <div className="space-y-1">
            <BaseLabel title="Poste" />
            <Controller
              control={control}
              name="companyPosition"
              render={({ field, fieldState: { error } }) => (
                <BaseInput
                  {...field}
                  placeholder="Poste occupé"
                  error={error?.message}
                />
              )}
            />
          </div>

          <div className="space-y-1">
            <BaseLabel title="Lien web" />
            <Controller
              control={control}
              name="companyWeb"
              render={({ field, fieldState: { error } }) => (
                <BaseInput
                  {...field}
                  placeholder="Insérer un lien"
                  error={error?.message}
                />
              )}
            />
          </div>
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

export default ComplementaryEdit;
