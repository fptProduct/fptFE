import { useEffect } from "react";
import { Controller, useForm } from "react-hook-form";
import toast from "react-hot-toast";
import { zodResolver } from "@hookform/resolvers/zod";

import BaseInput from "@/components/common/base-input";
import BaseLabel from "@/components/common/base-label";
import CommonButton from "@/components/common/button";

import useHandleError from "@/hooks/use-handle-error";
import { cn } from "@/lib/utils";
import { WithdrawActions } from "@/services/withdraw/actions";
import { formatCurrencyInput, unformatCurrency } from "@/utils/format-currency";

import { WithdrawFormValues, withdrawSchema } from "./validate-withdraw";

interface withdrawPopupProps {
  isOpen?: boolean;
  onClose?: () => void;
  className?: string;
  onSuccess?: () => void;
  onLoadingChange?: (isLoading: boolean) => void;
}
const WithdrawPopup = ({
  onClose,
  className = "",
  onSuccess,
  onLoadingChange,
}: withdrawPopupProps) => {
  const handleError = useHandleError();
  const {
    control,
    handleSubmit,
    formState: { isSubmitting: isLoading },
    reset,
  } = useForm<WithdrawFormValues>({
    resolver: zodResolver(withdrawSchema),
    defaultValues: {
      amount: "",
    },
  });

  useEffect(() => {
    onLoadingChange?.(isLoading);
  }, [isLoading, onLoadingChange]);

  const onSubmit = async (data: WithdrawFormValues) => {
    try {
      const amount = Number(unformatCurrency(data.amount));
      await WithdrawActions.Withdraw({ amount });
      toast.success("Demande de retrait envoyée avec succès");
      reset();
      onSuccess?.();
      onClose?.();
    } catch (error: any) {
      handleError(error);
    }
  };

  const handleCancel = () => {
    reset();
    onClose?.();
  };

  return (
    <div
      className={cn(
        "w-full transition-all duration-300 ease-in-out",
        className,
      )}
    >
      <h4 className="text-base font-medium">Demande de retrait</h4>
      <form className="mt-3" onSubmit={handleSubmit(onSubmit)}>
        <div className="space-y-1">
          <BaseLabel title="Montant" />
          <Controller
            name="amount"
            control={control}
            render={({ field, fieldState: { error } }) => (
              <BaseInput
                {...field}
                placeholder="Entrez le montant à retirer"
                error={error?.message}
                className="h-[35px]"
                value={formatCurrencyInput(field.value)}
                onChange={(e) => {
                  const formatted = formatCurrencyInput(e.target.value);
                  field.onChange(formatted);
                }}
              />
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
            type="submit"
            variant="primary"
            className="order-1 h-[38px] flex-1 sm:order-2"
            isLoading={isLoading}
          >
            <span className="text-base">Envoyer</span>
          </CommonButton>
        </div>
      </form>
    </div>
  );
};

export default WithdrawPopup;
