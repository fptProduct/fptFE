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
    },
  });

  const handleError = useHandleFormError();

  useEffect(() => {
    if (isOpen) {
      reset({
        firstName: user?.firstName,
        lastName: user?.lastName,
      });
    }
  }, [isOpen, reset]);

  const onSubmit = async (data: ProfileFormValues) => {
    const dataRequest: IUserUpdate = {
      firstName: data.firstName.trim(),
      lastName: data.lastName.trim(),
      address: user?.address || "",
      country: user?.country || "",
      city: user?.city || "",
      postalCode: user?.postalCode || "",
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
    });
    onClose?.();
  };

  return (
    <div
      className={cn(
        "background-calendar input-border filter-blur w-[356px] rounded-xl p-5 transition-all duration-300 ease-in-out sm:w-[440px]",
        isOpen ? "opacity-100" : "pointer-events-none opacity-0",
        className,
      )}
    >
      <h4 className="text-base font-medium">Mettre à jour le nom de profil</h4>
      <form className="mt-[25px]" onSubmit={handleSubmit(onSubmit)}>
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
      </form>
    </div>
  );
};

export default UpdateProfile;
