import { useEffect } from "react";
import { Controller, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";

import BaseInput from "@/components/common/base-input";
import BaseLabel from "@/components/common/base-label";
import CommonButton from "@/components/common/button";

import { cn } from "@/lib/utils";

import {
  type ConfirmPasswordFormValues,
  confirmPasswordSchema,
} from "../validate-profile";

interface ConfirmPasswordProps {
  onClose?: () => void;
  className?: string;
  isOpenPassword?: boolean;
  setIsCheckPassword: (value: boolean) => void;
}
const ConfirmPassword = ({
  onClose,
  className = "",
  isOpenPassword,
  setIsCheckPassword,
}: ConfirmPasswordProps) => {
  const {
    handleSubmit,
    control,
    formState: { isSubmitting: isLoading },
    reset,
  } = useForm<ConfirmPasswordFormValues>({
    resolver: zodResolver(confirmPasswordSchema),
    defaultValues: {
      password: "",
    },
  });

  useEffect(() => {
    reset({
      password: "",
    });
  }, [isOpenPassword, reset]);

  const onSubmit = async (data: ConfirmPasswordFormValues) => {
    await new Promise((resolve) => setTimeout(resolve, 2000));
    console.log(data);
    setIsCheckPassword(true);
  };

  const handleCancel = () => {
    reset();
    onClose?.();
  };

  return (
    <div className={cn("w-full", className)}>
      <h4 className="text-base font-medium">Mettre à jour l’adresse email</h4>
      <p className="mt-[25px] text-sm font-medium">
        Pour changer votre adresse email
        <span className="text-sm font-bold"> s.miralles@anfci.fr</span>,
        veuillez entrer votre mot de passe.
      </p>
      <form className="mt-3" onSubmit={handleSubmit(onSubmit)}>
        <div className="space-y-1">
          <BaseLabel title="Mot de passe actuel" />
          <Controller
            name="password"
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

export default ConfirmPassword;
