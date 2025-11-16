import { useEffect } from "react";
import { Controller, useForm } from "react-hook-form";

import { PAYMENT_CARDS } from "@/components/app/popup-subcription/components/payment-cards";
import BaseInput from "@/components/common/base-input";
import BaseLabel from "@/components/common/base-label";
import CloseButton from "@/components/common/close-button";
import { Loading } from "@/components/common/loading";

import Card from "@/assets/card-icon-1.svg";
import Sepa from "@/assets/sepa-icon.svg";
import { GetBillingInfoResponse } from "@/services/membership/types";

interface BillingInformationPopupProps {
  isOpen: boolean;
  onClose: () => void;
  billingData: GetBillingInfoResponse["payload"] | null;
  isLoading: boolean;
}

const BillingInformationPopup = ({
  isOpen,
  onClose,
  billingData,
  isLoading,
}: BillingInformationPopupProps) => {
  const { control, reset } = useForm({
    defaultValues: {
      fullName: "",
      date: "",
      email: "",
      cardNumber: "",
    },
  });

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
    if (!isOpen || !billingData) return;

    const { billing_details, card, type, sepa_debit } = billingData;
    const name = billing_details?.name || "";
    const email = billing_details?.email || "";

    const expirationDate =
      type === "card" && card?.exp_month && card?.exp_year
        ? `${card.exp_month}/${card.exp_year}`
        : "";

    const last4 = type === "card" ? card?.last4 || "" : sepa_debit?.last4 || "";

    reset({
      fullName: name,
      date: expirationDate,
      email: type === "sepa_debit" ? email : "",
      cardNumber: last4 ? `************${last4}` : "",
    });
  }, [isOpen, billingData, reset]);

  const paymentType = billingData?.type as "card" | "sepa_debit" | null;
  const cardBrand =
    billingData?.type === "card" ? billingData?.card?.brand || null : null;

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
                        isShowClear={false}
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

            <div className="mt-3 space-y-1">
              <BaseLabel title="Numéro de carte" />
              <Controller
                name="cardNumber"
                control={control}
                render={({ field, fieldState: { error } }) => (
                  <>
                    <BaseInput
                      {...field}
                      placeholder="************"
                      error={error?.message}
                      className="h-[35px]"
                      disabled
                      isShowClear={false}
                    />
                  </>
                )}
              />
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
                        isShowClear={false}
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
                        isShowClear={false}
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
