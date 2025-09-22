import { useEffect } from "react";
import { Controller, useForm } from "react-hook-form";
import toast from "react-hot-toast";
import { zodResolver } from "@hookform/resolvers/zod";

import BaseInput from "@/components/common/base-input";
import BaseLabel from "@/components/common/base-label";
import CommonButton from "@/components/common/button";

import useHandleFormError from "@/hooks/use-handle-form-error";
import { cn } from "@/lib/utils";
import { UserActions } from "@/services/user/actions";
import { IUser, IUserUpdate } from "@/services/user/types";

import { type ProfileFormValues, profileSchema } from "./validate-profile";

interface UpdateProfileProps {
  isOpen?: boolean;
  onClose?: () => void;
  className?: string;
  user: IUser | null;
  fetchGetUser: () => Promise<void>;
}
const UpdateProfile = ({
  isOpen,
  onClose,
  className,
  user,
  fetchGetUser,
}: UpdateProfileProps) => {
  const {
    handleSubmit,
    control,
    formState: { isSubmitting: isLoading },
    reset,
    ...form
  } = useForm<ProfileFormValues>({
    resolver: zodResolver(profileSchema),
    defaultValues: {
      firstName: "",
      lastName: "",
      companyName: "",
      address: "",
      additionalAddress: "",
      country: "",
      city: "",
      postalCode: "",
    },
  });

  const handleError = useHandleFormError();

  useEffect(() => {
    if (isOpen) {
      reset({
        firstName: user?.firstName,
        lastName: user?.lastName,
        companyName: user?.companyName,
        address: user?.address,
        additionalAddress: user?.additionalAddress,
        country: user?.country,
        city: user?.city,
        postalCode: user?.postalCode,
      });
    }
  }, [isOpen, reset]);

  const onSubmit = async (data: ProfileFormValues) => {
    const dataRequest: IUserUpdate = {
      firstName: data.firstName,
      lastName: data.lastName,
      companyName: data.companyName ? data.companyName : null,
      address: data.address ? data.address : null,
      additionalAddress: data.additionalAddress ? data.additionalAddress : null,
      country: data.country ? data.country : null,
      city: data.city ? data.city : null,
      postalCode: data.postalCode ? data.postalCode : null,
    };

    try {
      await UserActions.UpdateMe(dataRequest);
      toast.success("Profil mis à jour avec succès");
      fetchGetUser();
      onClose?.();
    } catch (error: any) {
      handleError(form as any, error);
    }
  };

  const handleCancel = () => {
    reset({
      firstName: user?.firstName,
      lastName: user?.lastName,
      companyName: user?.companyName,
      address: user?.address,
      additionalAddress: user?.additionalAddress,
      country: user?.country,
      city: user?.city,
      postalCode: user?.postalCode,
    });
    onClose?.();
  };

  return (
    <div
      className={cn(
        "background-calendar input-border filter-blur w-[356px] rounded-xl py-5 transition-all duration-300 ease-in-out sm:w-[440px]",
        isOpen ? "opacity-100" : "pointer-events-none opacity-0",
        className,
      )}
    >
      <h4 className="px-5 text-base font-medium">
        Mettre à jour le nom de profil
      </h4>
      <form
        className="mt-[25px] max-h-[380px] overflow-y-auto pl-5 lg:max-h-[520px]"
        onSubmit={handleSubmit(onSubmit)}
      >
        <div className="pr-5">
          <div className="space-y-1">
            <BaseLabel title="Prénom" />
            <Controller
              name="firstName"
              control={control}
              render={({ field, fieldState: { error } }) => (
                <>
                  <BaseInput
                    {...field}
                    placeholder="Entrez votre prénom"
                    error={error?.message}
                    className="h-[35px]"
                  />
                </>
              )}
            />
          </div>

          <div className="mt-3 space-y-1">
            <BaseLabel title="Nom" />
            <Controller
              name="lastName"
              control={control}
              render={({ field, fieldState: { error } }) => (
                <>
                  <BaseInput
                    {...field}
                    placeholder="Entrez votre nom"
                    error={error?.message}
                    className="h-[35px]"
                  />
                </>
              )}
            />
          </div>

          <div className="mt-3 space-y-1">
            <BaseLabel title="Entreprise" />
            <Controller
              name="companyName"
              control={control}
              render={({ field, fieldState: { error } }) => (
                <>
                  <BaseInput
                    {...field}
                    placeholder="Entrez le nom de votre entreprise"
                    error={error?.message}
                    className="h-[35px]"
                  />
                </>
              )}
            />
          </div>

          <div className="mt-3 space-y-1">
            <BaseLabel title="Adresse" />
            <Controller
              name="address"
              control={control}
              render={({ field, fieldState: { error } }) => (
                <>
                  <BaseInput
                    {...field}
                    placeholder="Entrez votre adresse"
                    error={error?.message}
                    className="h-[35px]"
                  />
                </>
              )}
            />
          </div>

          <div className="mt-3 space-y-1">
            <BaseLabel title="Complément d’adresse (facultatif)" />
            <Controller
              name="additionalAddress"
              control={control}
              render={({ field, fieldState: { error } }) => (
                <>
                  <BaseInput
                    {...field}
                    placeholder="Entrez votre complément d’adresse"
                    error={error?.message}
                    className="h-[35px]"
                  />
                </>
              )}
            />
          </div>

          <div className="mt-3 space-y-1">
            <BaseLabel title="Code postal" />
            <Controller
              name="postalCode"
              control={control}
              render={({ field, fieldState: { error } }) => (
                <>
                  <BaseInput
                    {...field}
                    placeholder="Entrez votre code postal"
                    error={error?.message}
                    className="h-[35px]"
                  />
                </>
              )}
            />
          </div>

          <div className="mt-3 space-y-1">
            <BaseLabel title="Ville" />
            <Controller
              name="city"
              control={control}
              render={({ field, fieldState: { error } }) => (
                <>
                  <BaseInput
                    {...field}
                    placeholder="Entrez votre ville"
                    error={error?.message}
                    className="h-[35px]"
                  />
                </>
              )}
            />
          </div>

          <div className="mt-3 space-y-1">
            <BaseLabel title="Pays" />
            <Controller
              name="country"
              control={control}
              render={({ field, fieldState: { error } }) => (
                <>
                  <BaseInput
                    {...field}
                    placeholder="Entrez votre pays"
                    error={error?.message}
                    className="h-[35px]"
                  />
                </>
              )}
            />
          </div>

          <div className="mt-[25px] flex flex-col gap-2 sm:flex-row">
            <CommonButton
              variant="secondary"
              type="button"
              className="order-2 h-[38px] flex-1 sm:order-1"
              onClick={handleCancel}
            >
              <span className="text-base">Annuler</span>
            </CommonButton>
            <CommonButton
              variant="primary"
              className="order-1 h-[38px] flex-1 sm:order-2"
              isLoading={isLoading}
            >
              <span className="text-base">Mettre à jour</span>
            </CommonButton>
          </div>
        </div>
      </form>
    </div>
  );
};

export default UpdateProfile;
