import { useEffect } from "react";
import { Controller, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";

import BaseInput from "@/components/common/base-input";
import BaseLabel from "@/components/common/base-label";
import CommonButton from "@/components/common/button";
import CloseButton from "@/components/common/close-button";

import useHandleFormError from "@/hooks/use-handle-form-error";
import { cn } from "@/lib/utils";
import { TeamActions } from "@/services/team/actions";
import { Lead, UpdateLeadRequest } from "@/services/team/types";

import { createExchangeSchema } from "../create-glowave/_components/validate-input";

import { ProspectInfoSchemaFormValues } from "./validate-prospect";

interface ProspectEditProps {
  onClose?: () => void;
  onShowEditForm?: () => void;
  onCloseEditForm?: () => void;
  showEditForm?: boolean;
  leadInfo: Lead | null;
  setLeadInfo: React.Dispatch<React.SetStateAction<Lead | null>>;
  fetchGetLeads: (currentPage?: number) => void;
  currentPage: number;
}

const ProspectEdit = ({
  onClose,
  onCloseEditForm,
  onShowEditForm,
  showEditForm,
  leadInfo,
  setLeadInfo,
  fetchGetLeads,
  currentPage,
}: ProspectEditProps) => {
  const handleError = useHandleFormError();

  const phoneInputRegex = /^[0-9+]*$/;

  const {
    handleSubmit,
    control,
    reset,
    formState: { isSubmitting: isLoading },
    ...form
  } = useForm<ProspectInfoSchemaFormValues>({
    resolver: zodResolver(createExchangeSchema),
    defaultValues: {
      firstName: "",
      lastName: "",
      phoneNumber: "",
      email: "",
      address: "",
      meetingPlace: "",
    },
  });

  useEffect(() => {
    if (showEditForm) {
      reset({
        firstName: leadInfo?.firstName,
        lastName: leadInfo?.lastName,
        phoneNumber: leadInfo?.phoneNumber,
        email: leadInfo?.email,
        address: leadInfo?.address,
        meetingPlace: leadInfo?.meetingAddress,
      });
    }
  }, [onShowEditForm]);

  const onSubmit = async (data: ProspectInfoSchemaFormValues) => {
    try {
      const dataRequest: UpdateLeadRequest = {
        firstName: data.firstName,
        lastName: data.lastName,
        phoneNumber: data.phoneNumber,
        email: data.email,
        address: data.address,
        meetingAddress: data.meetingPlace,
      };

      const res = await TeamActions.UpdateLead(leadInfo!._id, dataRequest);
      setLeadInfo(res.payload);
      fetchGetLeads(currentPage);
    } catch (error) {
      handleError(form as any, error);
    }
    onCloseEditForm?.();
  };
  return (
    <div className={cn("pagination-background rounded-lg p-3")}>
      <div className="flex items-center justify-between">
        <h4 className="text-base font-semibold">Information du prospects</h4>
        <CloseButton onClose={onClose} />
      </div>
      <form onSubmit={handleSubmit(onSubmit)} className="mt-3">
        <div className="space-y-1 px-3">
          <div className="space-y-1">
            <BaseLabel title="Nom" />
            <Controller
              control={control}
              name="lastName"
              render={({ field, fieldState: { error } }) => (
                <BaseInput
                  {...field}
                  placeholder="Votre nom"
                  error={error?.message}
                />
              )}
            />
          </div>

          <div className="space-y-1">
            <BaseLabel title="Prénom" />
            <Controller
              control={control}
              name="firstName"
              render={({ field, fieldState: { error } }) => (
                <BaseInput
                  {...field}
                  placeholder="Votre prénom"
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
                  onChange={(e) => {
                    if (!phoneInputRegex.test(e.target.value)) return;
                    field.onChange(e);
                  }}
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
            <BaseLabel title="Adresse" />
            <Controller
              control={control}
              name="address"
              render={({ field, fieldState: { error } }) => (
                <BaseInput
                  {...field}
                  placeholder="Votre adresse"
                  error={error?.message}
                />
              )}
            />
          </div>

          <div className="space-y-1">
            <BaseLabel title="Lieu de rencontre" />
            <Controller
              control={control}
              name="meetingPlace"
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
