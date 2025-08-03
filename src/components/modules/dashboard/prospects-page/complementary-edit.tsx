import { useEffect } from "react";
import { Controller, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";

import BaseInput from "@/components/common/base-input";
import BaseLabel from "@/components/common/base-label";
import CommonButton from "@/components/common/button";

import {
  complementaryInfoSchema,
  ComplementaryInfoSchemaFormValues,
} from "./validate-prospect";

interface ComplementaryEditProps {
  onShowEditForm?: () => void;
  onCloseEditForm?: () => void;
  showEditForm?: boolean;
}

const ComplementaryEdit = ({
  onCloseEditForm,
  showEditForm,
}: ComplementaryEditProps) => {
  const {
    handleSubmit,
    control,
    reset,
    formState: { isSubmitting: isLoading },
  } = useForm<ComplementaryInfoSchemaFormValues>({
    resolver: zodResolver(complementaryInfoSchema),
    defaultValues: {
      businessName: "",
      address: "",
      siret: "",
      job: "",
      companyName: "",
      linkWeb: "",
    },
  });

  useEffect(() => {
    if (showEditForm) {
      reset({
        businessName: "Entreprise",
        address: "Adresse",
        siret: "Siret",
        job: "Poste",
        companyName: "Société",
        linkWeb: "https://Lien web",
      });
    }
  }, [showEditForm]);

  const onSubmit = async (data: ComplementaryInfoSchemaFormValues) => {
    await new Promise((resolve) => setTimeout(resolve, 1000));
    console.log(data);
    onCloseEditForm?.();
  };

  return (
    <div className="pagination-background rounded-[8px] p-3">
      <h4 className="text-base font-semibold">Information du prospects</h4>
      <form onSubmit={handleSubmit(onSubmit)} className="mt-3">
        <div className="space-y-1 px-3">
          <div className="space-y-1">
            <BaseLabel title="Entreprise" />
            <Controller
              control={control}
              name="businessName"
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
              name="address"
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
              name="siret"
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
              name="job"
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
            <BaseLabel title="Société" />
            <Controller
              control={control}
              name="companyName"
              render={({ field, fieldState: { error } }) => (
                <BaseInput
                  {...field}
                  placeholder="Nom de la société"
                  error={error?.message}
                />
              )}
            />
          </div>
          <div className="space-y-1">
            <BaseLabel title="Lien web" />
            <Controller
              control={control}
              name="linkWeb"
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
          isLoading={isLoading}
        >
          <span className="text-base">Enregistrer</span>
        </CommonButton>
      </form>
    </div>
  );
};

export default ComplementaryEdit;
