import { useEffect } from "react";
import { Controller, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";

import BaseInput from "@/components/common/base-input";
import BaseLabel from "@/components/common/base-label";
import CommonButton from "@/components/common/button";
import CloseButton from "@/components/common/close-button";

import { cn } from "@/lib/utils";

import {
  prospectInfoSchema,
  ProspectInfoSchemaFormValues,
} from "./validate-prospect";

interface ProspectEditProps {
  onClose?: () => void;
  onShowEditForm?: () => void;
  onCloseEditForm?: () => void;
  showEditForm?: boolean;
}

const ProspectEdit = ({
  onClose,
  onCloseEditForm,
  onShowEditForm,
  showEditForm,
}: ProspectEditProps) => {
  const {
    handleSubmit,
    control,
    reset,
    formState: { isSubmitting: isLoading },
  } = useForm<ProspectInfoSchemaFormValues>({
    resolver: zodResolver(prospectInfoSchema),
    defaultValues: {
      name: "",
      phoneNumber: "",
      email: "",
      place: "",
    },
  });

  useEffect(() => {
    if (showEditForm) {
      reset({
        name: "Stéphane Miralles",
        phoneNumber: "0102030405",
        email: "s.miralles@anfci.fr",
        place: "Salon de l’auto à Montpellier",
      });
    }
  }, [onShowEditForm]);

  const onSubmit = async (data: ProspectInfoSchemaFormValues) => {
    await new Promise((resolve) => setTimeout(resolve, 1000));
    console.log(data);
    onCloseEditForm?.();
  };
  return (
    <div className={cn("pagination-background rounded-[8px] p-3")}>
      <div className="flex items-center justify-between">
        <h4 className="text-base font-semibold">Information du prospects</h4>
        <CloseButton onClose={onClose} />
      </div>
      <form onSubmit={handleSubmit(onSubmit)} className="mt-3">
        <div className="space-y-1 px-3">
          <div className="space-y-1">
            <BaseLabel title="Nom & Prénom" />
            <Controller
              control={control}
              name="name"
              render={({ field, fieldState: { error } }) => (
                <BaseInput
                  {...field}
                  placeholder="Votre nom & prénom"
                  error={error?.message}
                />
              )}
            />
          </div>
          <div className="space-y-1">
            <BaseLabel title="Téléphone" />
            <Controller
              control={control}
              name="phoneNumber"
              render={({ field, fieldState: { error } }) => (
                <BaseInput
                  {...field}
                  placeholder="Votre téléphone"
                  error={error?.message}
                />
              )}
            />
          </div>
          <div className="space-y-1">
            <BaseLabel title="Email" />
            <Controller
              control={control}
              name="email"
              render={({ field, fieldState: { error } }) => (
                <BaseInput
                  {...field}
                  placeholder="Votre email"
                  error={error?.message}
                />
              )}
            />
          </div>
          <div className="space-y-1">
            <BaseLabel title="Lieu de rencontre" />
            <Controller
              control={control}
              name="place"
              render={({ field, fieldState: { error } }) => (
                <BaseInput
                  {...field}
                  placeholder="Votre lieu de rencontre"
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

export default ProspectEdit;
