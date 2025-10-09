import { useEffect, useRef, useState } from "react";
import { Controller, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";

import {
  CardCheckoutFormValues,
  cardCheckoutSchema,
  SepaCheckoutFormValues,
  sepaCheckoutSchema,
} from "@/components/app/popup-subcription/components/subscription-checkout.schema";
import BaseInput from "@/components/common/base-input";
import BaseLabel from "@/components/common/base-label";
import CommonButton from "@/components/common/button";
import QuantityCounter from "@/components/common/quantity-counter";

import Lock from "@/assets/Lock-icon.svg";
import Visa from "@/assets/Visa-icon.svg";
import { formatCurrency } from "@/utils/format-currency";

import AppIcon from "../../app-icon";

import { PAYMENT_CARDS } from "./payment-cards";
import PaymentMethod from "./payment-method";
import { PlanType } from "./subscriptionPricing copy";

interface SubscriptionCheckoutProps {
  pricingPlan: boolean;
  currentPrice: number;
  selectedPlan?: PlanType;
  onComplete?: () => void;
}

const SubscriptionCheckout = ({
  pricingPlan,
  currentPrice,
  selectedPlan,
  onComplete,
}: SubscriptionCheckoutProps) => {
  const [method, setMethod] = useState<"carte" | "sepa">("carte");
  const [cardType, setCardType] = useState<string | null>(null);
  const [showCouponInput, setShowCouponInput] = useState(true);
  const [showSepaInput, setShowSepaInput] = useState(true);

  const carteForm = useForm<CardCheckoutFormValues>({
    resolver: zodResolver(cardCheckoutSchema),
    mode: "onChange",
    defaultValues: {
      cardType: "",
      cardNumber: "",
      cardExpirationDate: "",
      cardCVV: "",
      cardHolder: "",
      coupon: "",
    },
  });

  const sepaForm = useForm<SepaCheckoutFormValues>({
    resolver: zodResolver(sepaCheckoutSchema),
    mode: "onChange",
    defaultValues: {
      sepaIban: "",
      sepaHolder: "",
      sepaPromoCode: "",
    },
  });

  useEffect(() => {
    if (method === "carte") {
      carteForm.reset(undefined, { keepValues: true });
    } else {
      sepaForm.reset(undefined, { keepValues: true });
    }
  }, [method]);

  const cardNumberRef = useRef<HTMLInputElement | null>(null);
  const expRef = useRef<HTMLInputElement | null>(null);
  const cvvRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    // eslint-disable-next-line @typescript-eslint/ban-ts-comment
    // @ts-ignore
    if (cardNumberRef.current) Payment.formatCardNumber(cardNumberRef.current);
    // eslint-disable-next-line @typescript-eslint/ban-ts-comment
    // @ts-ignore
    if (expRef.current) Payment.formatCardExpiry(expRef.current);
    // eslint-disable-next-line @typescript-eslint/ban-ts-comment
    // @ts-ignore
    if (cvvRef.current) Payment.formatCardCVC(cvvRef.current);
  }, []);

  const getCardIcon = (type: string | null) => {
    const found = PAYMENT_CARDS.find((c) => c.type === type);
    return found?.src ?? Visa;
  };

  const onSubmitCarte = async (data: CardCheckoutFormValues) => {
    // Simulate successful payment
    await new Promise((resolve) => setTimeout(resolve, 1000));
    // localStorage.setItem("subscription", JSON.stringify(data));
    console.log(data);

    onComplete?.();
  };
  const onSubmitSepa = async (data: SepaCheckoutFormValues) => {
    // Simulate successful payment
    await new Promise((resolve) => setTimeout(resolve, 1000));
    console.log(data);

    onComplete?.();
  };

  const getMonthlyDisplayed = (): number => {
    if (!selectedPlan) return 0;
    if (pricingPlan) {
      if (selectedPlan === "basic") return 4.13;
      if (selectedPlan === "premium") return 7.46;
      return 0;
    }
    if (selectedPlan === "basic") return 4.95;
    if (selectedPlan === "premium") return 8.95;
    return 0;
  };

  const getAnnualTotal = (): number => {
    if (!pricingPlan || !selectedPlan) return 0;
    if (selectedPlan === "basic") return 49.5;
    if (selectedPlan === "premium") return 89.5;
    return 0;
  };

  return (
    <div className="mx-0 my-4 sm:mx-14">
      <div className="mb-8 text-center">
        <p className="text-base font-medium text-lavenderGray">Montant total</p>
        <div className="my-2 flex items-end justify-center gap-2">
          <span className="title-gradient text-5xl font-bold text-white">
            {formatCurrency({
              value: currentPrice,
              currency: "€",
              isPrefix: false,
              isWithoutSpace: false,
              options: { minimumFractionDigits: 2, maximumFractionDigits: 2 },
            })}
          </span>
          <span className="-mt-1 text-2xl font-semibold text-lavenderGray">
            /{pricingPlan ? "an" : "mois"}
          </span>
        </div>
        <div className="mb-2 gap-[6px] flex-center">
          <img src={Lock} alt="lock" />
          <span className="text-sm font-medium text-lavenderGray">
            Paiement sécurisé
          </span>
        </div>
      </div>

      <div className="banner-gradient mx-auto mb-[30px] max-w-[390px] rounded-[25px] p-[2px] sm:max-w-[460px]">
        <div className="rounded-[25px] bg-DarkBurgundy p-6">
          <div className="flex items-center justify-between">
            <h3 className="text-3xl font-bold text-white">
              {selectedPlan === "basic"
                ? "Basic"
                : selectedPlan === "premium"
                  ? "Premium"
                  : "Free"}
            </h3>
            <div className="flex items-center gap-[2px] rounded-full border-2 border-lightPurple bg-shadowPurple px-2 py-[6px] text-sm font-normal">
              <span className="gradient-text text-sm font-medium">
                {pricingPlan ? "Facturé annuellement" : "Facturé mensuellement"}
              </span>
            </div>
          </div>

          <div className="flex items-end gap-[6px] pt-3">
            <p className="text-3xl font-medium text-white">
              {formatCurrency({
                value: getMonthlyDisplayed(),
                currency: "€",
                isPrefix: false,
                isWithoutSpace: false,
                options: { minimumFractionDigits: 2, maximumFractionDigits: 2 },
              })}
            </p>
            <p className="text-base font-medium text-lavenderGray">/mois</p>
          </div>

          {pricingPlan && (
            <p className="pt-1 text-sm font-medium text-lavenderGray">
              Prélèvement annuel de {""}
              {formatCurrency({
                value: getAnnualTotal(),
                currency: "€",
                isPrefix: false,
                isWithoutSpace: false,
                options: { minimumFractionDigits: 2, maximumFractionDigits: 2 },
              })}
            </p>
          )}

          <div className="fading-line mt-4"></div>

          <div className="flex items-center justify-between pt-6">
            <h3 className="text-base font-medium text-white">
              GloWave à publier
            </h3>
            <QuantityCounter />
          </div>
        </div>
      </div>

      <div className="glow-purple mx-auto max-w-[390px] rounded-[18px] border border-darkLavenderGrey bg-darkEggplant p-8 shadow-2xl sm:max-w-[460px]">
        <PaymentMethod method={method} setMethod={setMethod}>
          {/* Carte */}
          {method === "carte" && (
            <form
              onSubmit={carteForm.handleSubmit(onSubmitCarte)}
              className="space-y-4"
            >
              <div className="space-y-1">
                <BaseLabel title="Numéro de carte" />
                <Controller
                  name="cardNumber"
                  control={carteForm.control}
                  render={({ field, fieldState: { error } }) => (
                    <BaseInput
                      {...field}
                      value={field.value ?? ""}
                      ref={(el: HTMLInputElement | null) => {
                        cardNumberRef.current = el;
                      }}
                      placeholder="1234 1234 1234 1234"
                      icon={
                        <img
                          src={getCardIcon(cardType || "")}
                          width={39}
                          height={22}
                        />
                      }
                      onChange={(e) => {
                        field.onChange(e);
                        // eslint-disable-next-line @typescript-eslint/ban-ts-comment
                        // @ts-ignore
                        const type = Payment.fns.cardType(e.target.value);
                        setCardType(type);
                        // Update cardType in form
                        carteForm.setValue("cardType", type || "");
                      }}
                      isShowClear={false}
                      error={error?.message}
                    />
                  )}
                />
              </div>
              <div className="flex gap-2">
                <div className="space-y-1">
                  <BaseLabel title="Date d'expiration" />
                  <Controller
                    name="cardExpirationDate"
                    control={carteForm.control}
                    render={({ field, fieldState: { error } }) => (
                      <BaseInput
                        {...field}
                        value={field.value ?? ""}
                        ref={(el: HTMLInputElement | null) => {
                          expRef.current = el;
                        }}
                        placeholder="MM / AAAA"
                        error={error?.message}
                      />
                    )}
                  />
                </div>
                <div className="space-y-1">
                  <BaseLabel title="Code de sécurité" />
                  <Controller
                    name="cardCVV"
                    control={carteForm.control}
                    render={({ field, fieldState: { error } }) => (
                      <BaseInput
                        {...field}
                        value={field.value ?? ""}
                        ref={(el: HTMLInputElement | null) => {
                          cvvRef.current = el;
                        }}
                        placeholder="CVC"
                        error={error?.message}
                      />
                    )}
                  />
                </div>
              </div>
              <div className="space-y-1">
                <BaseLabel title="Nom inscrit sur la carte" />
                <Controller
                  name="cardHolder"
                  control={carteForm.control}
                  render={({ field, fieldState: { error } }) => (
                    <BaseInput
                      {...field}
                      value={field.value ?? ""}
                      placeholder="Prénom Nom"
                      type="text"
                      error={error?.message}
                    />
                  )}
                />
              </div>
              <div className="space-y-1">
                <BaseLabel title="Coupons" />
                {showCouponInput ? (
                  <Controller
                    name="coupon"
                    control={carteForm.control}
                    render={({ field, fieldState: { error } }) => (
                      <BaseInput
                        {...field}
                        value={field.value ?? ""}
                        placeholder="Coupons"
                        isShowClear={false}
                        icon={
                          <AppIcon
                            src="/assets/tick-icon.svg#id"
                            width={18}
                            height={18}
                            className="cursor-pointer"
                            onClick={() => {
                              if (field.value?.trim()) {
                                setShowCouponInput(false);
                              }
                            }}
                          />
                        }
                        leftIcon={
                          <AppIcon
                            src="/assets/coupon-icon.svg#id"
                            width={18}
                            height={18}
                          />
                        }
                        error={error?.message}
                      />
                    )}
                  />
                ) : (
                  <div className="input-gradient input-border rounded-[14px] border px-[10px] py-[10px]">
                    <div className="flex flex-wrap justify-between">
                      <div className="flex items-center gap-[11px]">
                        <AppIcon
                          src="/assets/coupon-icon.svg#id"
                          width={18}
                          height={18}
                        />
                        <p className="text-sm font-medium text-outerSpace">
                          Coupons
                        </p>
                      </div>

                      <div className="flex items-center gap-1">
                        <p className="text-sm font-medium uppercase text-emerald">
                          {carteForm.watch("coupon")}
                        </p>
                        <AppIcon
                          src="/assets/close-2.svg#id"
                          width={18}
                          height={18}
                          className="cursor-pointer"
                          onClick={() => {
                            carteForm.setValue("coupon", "");
                            setShowCouponInput(true);
                          }}
                        />
                      </div>
                    </div>
                  </div>
                )}
              </div>

              <div className="mt-6 flex flex-col gap-3">
                <CommonButton
                  type="submit"
                  isLoading={carteForm.formState.isSubmitting}
                  className="w-full"
                >
                  Démarrez votre essa
                </CommonButton>
                <CommonButton
                  variant="quaternary"
                  className="w-full"
                  type="submit"
                >
                  Sans méthode de paiement
                </CommonButton>
              </div>
            </form>
          )}
          {/* SEPA */}
          {method === "sepa" && (
            <form
              className="space-y-4"
              onSubmit={sepaForm.handleSubmit(onSubmitSepa)}
            >
              <div className="space-y-1">
                <BaseLabel title="IBAN" />
                <Controller
                  name="sepaIban"
                  control={sepaForm.control}
                  render={({ field, fieldState: { error } }) => (
                    <BaseInput
                      {...field}
                      value={field.value ?? ""}
                      placeholder="FR76 3000 6000 0112 3456 7890 189"
                      error={error?.message}
                    />
                  )}
                />
              </div>
              <div className="space-y-1">
                <BaseLabel title="Nom du titulaire" />
                <Controller
                  name="sepaHolder"
                  control={sepaForm.control}
                  render={({ field, fieldState: { error } }) => (
                    <BaseInput
                      {...field}
                      value={field.value ?? ""}
                      placeholder="Prénom Nom"
                      error={error?.message}
                    />
                  )}
                />
              </div>
              <div className="space-y-1">
                <BaseLabel title="Coupons" />
                {showSepaInput ? (
                  <Controller
                    name="sepaPromoCode"
                    control={sepaForm.control}
                    render={({ field, fieldState: { error } }) => (
                      <BaseInput
                        {...field}
                        value={field.value ?? ""}
                        placeholder="Coupons"
                        error={error?.message}
                        isShowClear={false}
                        icon={
                          <AppIcon
                            src="/assets/tick-icon.svg"
                            width={18}
                            height={18}
                            className="cursor-pointer"
                            onClick={() => {
                              if (field.value?.trim()) {
                                setShowSepaInput(false);
                              }
                            }}
                          />
                        }
                        leftIcon={
                          <AppIcon
                            src="/assets/coupon-icon.svg#id"
                            width={18}
                            height={18}
                          />
                        }
                      />
                    )}
                  />
                ) : (
                  <div className="input-gradient input-border rounded-[14px] border px-3 py-[10px]">
                    <div className="flex flex-wrap justify-between">
                      <div className="flex items-center gap-3">
                        <AppIcon
                          src="/assets/coupon-icon.svg#id"
                          width={18}
                          height={18}
                        />
                        <p className="text-sm font-medium text-outerSpace">
                          Code promo
                        </p>
                      </div>

                      <div className="flex items-center gap-1">
                        <p className="text-sm font-medium uppercase text-emerald">
                          {sepaForm.watch("sepaPromoCode")}
                        </p>
                        <AppIcon
                          src="/assets/close-2.svg#id"
                          width={18}
                          height={18}
                          className="cursor-pointer"
                          onClick={() => {
                            sepaForm.setValue("sepaPromoCode", "");
                            setShowSepaInput(true);
                          }}
                        />
                      </div>
                    </div>
                  </div>
                )}
              </div>
              <div className="mt-6 flex flex-col gap-3">
                <CommonButton variant="primary" className="w-full">
                  Démarrez votre essai
                </CommonButton>
                <CommonButton
                  variant="quaternary"
                  className="w-full"
                  type="submit"
                >
                  Sans méthode de paiement
                </CommonButton>
              </div>
            </form>
          )}
        </PaymentMethod>
      </div>
    </div>
  );
};

export default SubscriptionCheckout;
