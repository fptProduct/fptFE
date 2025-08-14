import { useEffect } from "react";
import { Controller, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";

import BaseInput from "@/components/common/base-input";
import BaseLabel from "@/components/common/base-label";
import CommonButton from "@/components/common/button";

import { cn } from "@/lib/utils";

import { type PasswordFormValues, passwordSchema } from "./validate-profile";

interface UpdatePasswordProps {
  isOpen?: boolean;
  onClose?: () => void;
  className?: string;
}
const UpdatePassword = ({
  isOpen,
  onClose,
  className,
}: UpdatePasswordProps) => {
  const {
    handleSubmit,
    control,
    formState: { isSubmitting: isLoading },
    reset,
  } = useForm<PasswordFormValues>({
    resolver: zodResolver(passwordSchema),
    defaultValues: {
      currentPassword: "",
      newPassword: "",
      confirmPassword: "",
    },
  });

  useEffect(() => {
    reset({
      currentPassword: "",
      newPassword: "",
      confirmPassword: "",
    });
  }, [isOpen, reset]);

  const onSubmit = async (data: PasswordFormValues) => {
    await new Promise((resolve) => setTimeout(resolve, 2000));
    console.log(data);
    onClose?.();
  };

  const handleCancel = () => {
    reset();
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
      <h4 className="text-base font-medium">Mettre à jour le mot de passe</h4>
      <form className="mt-[25px]" onSubmit={handleSubmit(onSubmit)}>
        <div className="space-y-1">
          <BaseLabel title="Mot de passe actuel" />
          <Controller
            name="currentPassword"
            control={control}
            render={({ field, fieldState: { error } }) => (
              <>
                <BaseInput
                  {...field}
                  type="password"
                  placeholder="Entrer votre mot de passe actuel"
                  error={error?.message}
                  className="h-[35px]"
                />
              </>
            )}
          />
        </div>

        <div className="mt-[25px] space-y-1">
          <BaseLabel title="Nouveau mot de passe" />
          <Controller
            name="newPassword"
            control={control}
            render={({ field, fieldState: { error } }) => (
              <>
                <BaseInput
                  {...field}
                  type="password"
                  placeholder="Entre le nouveau mot de passe"
                  error={error?.message}
                  className="h-[35px]"
                />
              </>
            )}
          />
        </div>

        <div className="mt-[25px] space-y-1">
          <BaseLabel title="Nouveau mot de passe – répétez" />
          <Controller
            name="confirmPassword"
            control={control}
            render={({ field, fieldState: { error } }) => (
              <>
                <BaseInput
                  {...field}
                  type="password"
                  placeholder="Répétez le nouveau mot de passe"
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

export default UpdatePassword;
