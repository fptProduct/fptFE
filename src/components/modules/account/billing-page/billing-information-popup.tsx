import { useEffect, useState } from "react";
import { Controller, useForm } from "react-hook-form";

import { PAYMENT_CARDS } from "@/components/app/popup-subcription/components/payment-cards";
import BaseInput from "@/components/common/base-input";
import BaseLabel from "@/components/common/base-label";
import CloseButton from "@/components/common/close-button";
import { Loading } from "@/components/common/loading";

import Card from "@/assets/card-icon-1.svg";
import Sepa from "@/assets/sepa-icon.svg";
import useHandleError from "@/hooks/use-handle-error";
import { MembershipActions } from "@/services/membership/actions";

interface BillingInformationPopupProps {
  isOpen: boolean;
  onClose: () => void;
}

const BillingInformationPopup = ({
  isOpen,
  onClose,
}: BillingInformationPopupProps) => {
  const { control, reset } = useForm({
    defaultValues: {
      fullName: "",
      date: "",
      email: "",
    },
  });
  const handleError = useHandleError();
  const [cardBrand, setCardBrand] = useState<string | null>(null);
  const [paymentType, setPaymentType] = useState<"card" | "sepa_debit" | null>(
    null,
  );
  const [isLoading, setIsLoading] = useState(true);

  const getCardIcon = (brand: string | null, type: string | null) => {
    if (type === "sepa_debit") {
      return Sepa;
    }

    if (!brand) return Card;
    const normalizedBrand = brand.toLowerCase().trim();

    const found = PAYMENT_CARDS.find((c) => c.type === normalizedBrand);
    return found?.src ?? Card;
  };

  useEffect(() => {
    if (!isOpen) return;

    const fetchBillingInfo = async () => {
      setIsLoading(true);
      try {
        const res = await MembershipActions.GetBillingInfo();
        const { billing_details, card, type } = res.payload;
        const name = billing_details?.name || "";
        const email = billing_details?.email || "";
        const brand = card?.brand || null;

        setPaymentType(type as "card" | "sepa_debit");
        setCardBrand(type === "card" ? brand : null);

        const expirationDate =
          type === "card" && card?.exp_month && card?.exp_year
            ? `${card.exp_month}/${card.exp_year}`
            : "";

        reset({
          fullName: name,
          date: expirationDate,
          email: type === "sepa_debit" ? email : "",
        });
      } catch (error) {
        handleError(error);
      } finally {
        setIsLoading(false);
      }
    };

    fetchBillingInfo();
  }, [isOpen, reset]);

  return (
    <div className="glow-purple mx-auto max-w-[390px] rounded-[18px] border border-darkLavenderGrey bg-darkEggplant p-4 shadow-2xl sm:max-w-[460px]">
      <div>
        <div className="flex justify-end">
          <CloseButton
            onClose={onClose}
            className="rounded-full bg-[#FFFFFF1F]"
            classNameContent="text-white"
          />
        </div>

        {isLoading ? (
          <div className="py-8">
            <Loading />
          </div>
        ) : (
          <>
            <div className="space-y-1">
              <BaseLabel title="Nom inscrit sur la carte" />
              <div className="flex items-center gap-1">
                <Controller
                  name="fullName"
                  control={control}
                  render={({ field, fieldState: { error } }) => (
                    <>
                      <BaseInput
                        {...field}
                        placeholder="Entrez votre prénom"
                        error={error?.message}
                        className="h-[35px] flex-1"
                        disabled
                      />
                    </>
                  )}
                />
                <img
                  src={getCardIcon(cardBrand, paymentType)}
                  alt={cardBrand || paymentType || "payment"}
                  className="h-[22px] w-10"
                />
              </div>
            </div>

            {paymentType === "card" && (
              <div className="mt-3 space-y-1">
                <BaseLabel title="Date d'expiration" />
                <Controller
                  name="date"
                  control={control}
                  render={({ field, fieldState: { error } }) => (
                    <>
                      <BaseInput
                        {...field}
                        placeholder="MM/YY"
                        error={error?.message}
                        className="h-[35px]"
                        disabled
                      />
                    </>
                  )}
                />
              </div>
            )}

            {paymentType === "sepa_debit" && (
              <div className="mt-3 space-y-1">
                <BaseLabel title="Email" />
                <Controller
                  name="email"
                  control={control}
                  render={({ field, fieldState: { error } }) => (
                    <>
                      <BaseInput
                        {...field}
                        placeholder="Entrez votre email"
                        error={error?.message}
                        className="h-[35px]"
                        disabled
                      />
                    </>
                  )}
                />
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
};

export default BillingInformationPopup;
