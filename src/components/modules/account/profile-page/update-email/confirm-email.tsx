import { useEffect, useState } from "react";
import { Controller, useForm } from "react-hook-form";
import toast from "react-hot-toast";
import { zodResolver } from "@hookform/resolvers/zod";

import BaseInput from "@/components/common/base-input";
import BaseLabel from "@/components/common/base-label";
import CommonButton from "@/components/common/button";

import useHandleFormError from "@/hooks/use-handle-form-error";
import { cn } from "@/lib/utils";
import { UserActions } from "@/services/user/actions";

import {
  type ConfirmEmailFormValues,
  confirmEmailSchema,
} from "../validate-profile";

interface ConfirmEmailProps {
  isOpen?: boolean;
  onClose?: () => void;
  className?: string;
  fetchGetUser: () => Promise<void>;
}
const ConfirmEmail = ({
  isOpen,
  onClose,
  className = "",
  fetchGetUser,
}: ConfirmEmailProps) => {
  const handleError = useHandleFormError();
  const {
    handleSubmit,
    control,
    formState: { isSubmitting: isLoading },
    reset,
    trigger,
    getValues,
    ...form
  } = useForm<ConfirmEmailFormValues>({
    resolver: zodResolver(confirmEmailSchema),
    defaultValues: {
      email: "",
      code: "",
    },
  });

  const [isVerificationCode, setIsVerificationCode] = useState(false);

  const handleSubmitEmail = async (e: React.MouseEvent<HTMLButtonElement>) => {
    e.preventDefault();
    const isValid = await trigger("email");
    if (isValid) {
      try {
        await UserActions.SendCodeUpdateEmail(getValues("email").trim());
        form.setValue("email", getValues("email").trim());
        setIsVerificationCode(true);
      } catch (error: any) {
        handleError(form as any, error);
      }
    }
  };
  const onSubmit = async (data: ConfirmEmailFormValues) => {
    try {
      await UserActions.VerifyNewEmail(data.email, data.code);
      toast.success("Votre adresse email a bien été mise à jour");
      fetchGetUser();
      onClose?.();
    } catch (error: any) {
      handleError(form as any, error);
    }
  };

  const handleCancel = () => {
    reset();
    onClose?.();
  };

  useEffect(() => {
    if (!isOpen) {
      setIsVerificationCode(false);
      reset();
    }
  }, [isOpen]);

  return (
    <div
      className={cn(
        "w-full transition-all duration-300 ease-in-out",
        className,
      )}
    >
      <h4 className="text-base font-medium">Mettre à jour l’adresse email</h4>
      <p className="mt-[25px] text-sm font-medium">
        Veuillez entrer une nouvelle adresse e-mail et nous vous enverrons un
        code de vérification.
      </p>
      <form className="mt-3" onSubmit={handleSubmit(onSubmit)}>
        <div className="space-y-1">
          <BaseLabel title="Adresse email" />
          <Controller
            name="email"
            control={control}
            render={({ field, fieldState: { error } }) => (
              <>
                <BaseInput
                  {...field}
                  placeholder="Entrer votre nouvelle adresse email"
                  error={error?.message}
                  className="h-[35px]"
                  disabled={isVerificationCode}
                  isShowClear={!isVerificationCode}
                />
              </>
            )}
          />
        </div>

        {isVerificationCode && (
          <div className="mt-3 space-y-1">
            <BaseLabel
              title="Code de vérification – Nous venons de l'envoyer à votre nouvelle adresse e-mail"
              className="flex"
            />
            <Controller
              name="code"
              control={control}
              render={({ field, fieldState: { error } }) => (
                <>
                  <BaseInput
                    {...field}
                    placeholder="Coller ou taper le code"
                    error={error?.message}
                    className="h-[35px]"
                  />
                </>
              )}
            />
          </div>
        )}

        <div className="mt-[25px] flex flex-col gap-2 sm:flex-row">
          <CommonButton
            variant="secondary"
            type="button"
            className="order-2 h-[38px] flex-1 sm:order-1"
            onClick={handleCancel}
          >
            <span className="text-base">Annuler</span>
          </CommonButton>
          {isVerificationCode ? (
            <CommonButton
              variant="primary"
              className="order-1 h-[38px] flex-1 sm:order-2"
              isLoading={isLoading}
            >
              <span className="text-base">Vérifier l’email</span>
            </CommonButton>
          ) : (
            <CommonButton
              type="button"
              variant="primary"
              className="order-1 h-[38px] flex-1 sm:order-2"
              isLoading={isLoading}
              onClick={handleSubmitEmail}
            >
              <span className="text-base">Envoyer le code</span>
            </CommonButton>
          )}
        </div>
      </form>
    </div>
  );
};

export default ConfirmEmail;
