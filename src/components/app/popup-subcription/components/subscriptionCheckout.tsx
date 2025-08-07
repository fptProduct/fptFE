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
import ButtonPrimary from "@/components/common/button-primary";

import Lock from "@/assets/Lock-icon.svg";
import Visa from "@/assets/Visa-icon.svg";
import { formatCurrency } from "@/utils/format-currency";

import AppIcon from "../../app-icon";

import { PAYMENT_CARDS } from "./payment-cards";
import PaymentMethod from "./payment-method";

interface SubscriptionCheckoutProps {
  isAnnual: boolean;
  currentPrice: number;
  onComplete?: () => void;
}

const SubscriptionCheckout = ({
  isAnnual,
  currentPrice,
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
      coupons: "",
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
            /{isAnnual ? "an" : "mois"}
          </span>
        </div>
        <div className="mb-2 gap-[6px] flex-center">
          <img src={Lock} alt="lock" />
          <span className="text-sm font-medium text-lavenderGray">
            Paiement sécurisé
          </span>
        </div>
      </div>

      <div className="glow-purple mx-auto w-[390px] max-w-[400px] rounded-[18px] border border-darkLavenderGrey bg-darkEggplant p-8 shadow-2xl md:w-[400px]">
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
                    name="coupons"
                    control={carteForm.control}
                    render={({ field, fieldState: { error } }) => (
                      <BaseInput
                        {...field}
                        value={field.value ?? ""}
                        placeholder="Coupons"
                        isShowClear={false}
                        icon={
                          <AppIcon
                            src="/assets/tick-icon.svg"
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
                            src="/assets/coupon-icon.svg"
                            width={18}
                            height={18}
                          />
                        }
                        error={error?.message}
                      />
                    )}
                  />
                ) : (
                  <div className="input-gradient input-border rounded-[14px] border px-3 py-[10px]">
                    <div className="flex flex-wrap justify-between">
                      <div className="flex items-center gap-3">
                        <AppIcon
                          src="/assets/coupon-icon.svg"
                          width={18}
                          height={18}
                        />
                        <p className="text-sm font-medium text-outerSpace">
                          Coupons
                        </p>
                      </div>

                      <div className="flex items-center gap-1">
                        <p className="text-sm font-medium uppercase text-emerald">
                          {carteForm.watch("coupons")}
                        </p>
                        <AppIcon
                          src="/assets/close-2.svg"
                          width={18}
                          height={18}
                          className="cursor-pointer"
                          onClick={() => {
                            carteForm.setValue("coupons", "");
                            setShowCouponInput(true);
                          }}
                        />
                      </div>
                    </div>
                  </div>
                )}
              </div>
              <div className="mt-6 flex flex-col gap-3">
                <ButtonPrimary
                  type="submit"
                  title="Démarrez votre essai"
                  isLoading={carteForm.formState.isSubmitting}
                  className="w-full px-5 py-2"
                />
                <button
                  className="btn-gradient-border w-full rounded-[12px] border border-darkLavenderGrey px-5 py-2"
                  type="button"
                >
                  Sans méthode de paiement
                </button>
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
                            src="/assets/coupon-icon.svg"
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
                          src="/assets/coupon-icon.svg"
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
                          src="/assets/close-2.svg"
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
                <ButtonPrimary
                  type="submit"
                  isLoading={sepaForm.formState.isSubmitting}
                  title="Démarrez votre essai"
                  className="w-full px-5 py-2"
                />
                <button
                  className="btn-gradient-border w-full rounded-[12px] border border-darkLavenderGrey px-5 py-2"
                  type="button"
                >
                  Sans méthode de paiement
                </button>
              </div>
            </form>
          )}
        </PaymentMethod>
      </div>
    </div>
  );
};

export default SubscriptionCheckout;
