import { useMemo, useState } from "react";
import toast from "react-hot-toast";
import {
  CardCvcElement,
  CardExpiryElement,
  CardNumberElement,
  IbanElement,
  useElements,
  useStripe,
} from "@stripe/react-stripe-js";

// import BaseInput from "@/components/common/base-input";
import BaseLabel from "@/components/common/base-label";
import CommonButton from "@/components/common/button";
import QuantityCounter from "@/components/common/quantity-counter";

import Card from "@/assets/card-icon-1.svg";
import Lock from "@/assets/Lock-icon.svg";
import useHandleError from "@/hooks/use-handle-error";
import { MembershipActions } from "@/services/membership/actions";
import { getPlanConfig } from "@/services/membership/plan-config";
import { useUserStores } from "@/services/user/stores";

import { PAYMENT_CARDS } from "./payment-cards";
import PaymentMethod from "./payment-method";
import PreviewPopup from "./preview-popup";
import { PlanType } from "./subscription-pricing";

interface SubscriptionCheckoutProps {
  pricingPlan: boolean;
  currentPrice: number;
  selectedPlan?: PlanType;
  onSuccess?: () => void;
  onNavigateBack?: () => void;
  subDescription?: string;
  stripeDiscount?: {
    paymentType: "MONTHLY" | "YEARLY";
    discount: number;
  }[];
}

const SubscriptionCheckout = ({
  pricingPlan,
  currentPrice,
  selectedPlan,
  onSuccess,
  onNavigateBack,
  subDescription,
  stripeDiscount,
}: SubscriptionCheckoutProps) => {
  const stripe = useStripe();
  const elements = useElements();
  const handleError = useHandleError();
  const { user } = useUserStores();
  const isMembership = Boolean(user?.isMembership);

  const [method, setMethod] = useState<"carte" | "sepa">("carte");
  const [quantity, setQuantity] = useState(1);
  const [isLoading, setIsLoading] = useState(false);
  const [showPreviewPopup, setShowPreviewPopup] = useState(false);

  const [formData, setFormData] = useState({
    card: { name: "", coupon: "" },
    sepa: { name: "", coupon: "", email: "" },
  });

  // const [showCouponInput, setShowCouponInput] = useState(true);
  const [brand, setBrand] = useState<string | null>(null);

  // Calculate discounted price if stripeDiscount exists
  const calculateDiscountedPrice = (originalPrice: number): number => {
    if (!stripeDiscount || stripeDiscount.length === 0) return originalPrice;

    // Find the discount for the current billing type
    const paymentType = pricingPlan ? "YEARLY" : "MONTHLY";
    const discountInfo = stripeDiscount.find(
      (d) => d.paymentType === paymentType,
    );

    if (!discountInfo?.discount) return originalPrice;

    const discountPercentage = discountInfo.discount / 100;
    return originalPrice * (1 - discountPercentage);
  };

  const discountedPrice = calculateDiscountedPrice(currentPrice);
  const finalPrice =
    discountedPrice !== currentPrice ? discountedPrice : currentPrice;

  const elementOptions = useMemo(
    () => ({
      style: {
        base: {
          color: "#E5E7EB",
          fontSize: "16px",
          fontSmoothing: "antialiased",
          "::placeholder": { color: "#8b8a90" },
          iconColor: "#A78BFA",
        },
        invalid: { color: "#FCA5A5" },
      },
      classes: { base: "stripe-input" },
    }),
    [],
  );

  const getCardIcon = (type: string | null) => {
    const found = PAYMENT_CARDS.find((c) => c.type === type);
    return found?.src ?? Card;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!stripe || !elements || !selectedPlan) return;

    setIsLoading(true);

    try {
      // Get plan configuration
      const billingType = pricingPlan ? "yearly" : "monthly";
      const planConfig = getPlanConfig(selectedPlan, billingType);

      if (!planConfig) {
        toast.error("Configuration du plan non trouvée");
        return;
      }

      // Prepare Elements references
      const cardElement =
        method === "carte" ? elements.getElement(CardNumberElement) : null;
      const ibanElement =
        method === "sepa" ? elements.getElement(IbanElement) : null;
      if (method === "carte" && !cardElement) {
        toast.error("Élément de carte non trouvé");
        return;
      }
      if (method === "sepa" && !ibanElement) {
        toast.error("Élément IBAN non trouvé");
        return;
      }

      // Call membership API
      const membershipData: {
        priceId: typeof planConfig.priceId;
        totalGlowaves: number;
        paymentMethodType: "card" | "sepa_debit";
      } = {
        priceId: planConfig.priceId,
        totalGlowaves: quantity,
        paymentMethodType: method === "carte" ? "card" : "sepa_debit",
      };

      const response = await MembershipActions.BuyMembership(membershipData);

      if (response.status === 200) {
        // Confirm payment intent using Elements directly (no createPaymentMethod)
        let confirmError: string | undefined;

        if (method === "carte") {
          const res = await stripe.confirmCardPayment(
            response.payload.clientSecret,
            {
              payment_method: {
                card: cardElement!,
                billing_details: { name: formData.card.name },
              },
              return_url: `${window.location.origin}/dashboard`,
            },
          );
          confirmError = res.error?.message;
        } else if (method === "sepa") {
          const res = await stripe.confirmSepaDebitPayment(
            response.payload.clientSecret,
            {
              payment_method: {
                sepa_debit: ibanElement!,
                billing_details: {
                  name: formData.sepa.name,
                  email: formData.sepa.email,
                },
              },
              return_url: `${window.location.origin}/dashboard`,
            },
          );
          confirmError = (res.error as any)?.message;
        }

        if (confirmError) {
          toast.error(`Erreur de confirmation: ${confirmError}`);
        } else {
          toast.success("Abonnement créé avec succès!");
          onSuccess?.();
        }
      } else {
        toast.error(
          response.message || "Erreur lors de la création de l'abonnement",
        );
      }
    } catch (error: any) {
      console.error("Error creating membership:", error);
      handleError(error);
    } finally {
      setIsLoading(false);
    }
  };
  return (
    <div className="mx-0 my-5 mt-[108px] sm:mx-14">
      <div className="mb-8 text-center">
        <p className="text-base font-medium text-lavenderGray">Montant total</p>
        <div className="my-2 flex items-end justify-center gap-2">
          {(() => {
            const paymentType = pricingPlan ? "YEARLY" : "MONTHLY";
            const discountInfo = stripeDiscount?.find(
              (d) => d.paymentType === paymentType,
            );
            const hasDiscount =
              discountInfo?.discount && discountInfo.discount > 0;

            return hasDiscount ? (
              <div className="flex items-end gap-2">
                {/* Original price with strikethrough */}
                <span className="text-3xl font-bold text-lavenderGray line-through">
                  {new Intl.NumberFormat("fr-FR", {
                    minimumFractionDigits: 2,
                    maximumFractionDigits: 2,
                  }).format(currentPrice * quantity) + " €"}
                </span>
                {/* Discounted price */}
                <span className="title-gradient text-5xl font-bold text-white">
                  {new Intl.NumberFormat("fr-FR", {
                    minimumFractionDigits: 2,
                    maximumFractionDigits: 2,
                  }).format(finalPrice * quantity) + " €"}
                </span>
              </div>
            ) : (
              <span className="title-gradient text-5xl font-bold text-white">
                {new Intl.NumberFormat("fr-FR", {
                  minimumFractionDigits: 2,
                  maximumFractionDigits: 2,
                }).format(finalPrice * quantity) + " €"}
              </span>
            );
          })()}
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
          <div className="flex flex-wrap items-center justify-between gap-1">
            <h3 className="text-3xl font-bold text-white">
              {selectedPlan === "basic"
                ? "Basic"
                : selectedPlan === "premium"
                  ? "Premium"
                  : "Free"}
            </h3>
            <div className="background-purple flex items-center gap-[2px] rounded-full border-1 border-lightPurple px-2 py-[6px] text-sm font-normal">
              <span className="gradient-text text-sm font-medium">
                {pricingPlan ? "Facturé annuellement" : "Facturé mensuellement"}
              </span>
            </div>
          </div>

          <div className="flex items-end gap-[6px] pt-3">
            {(() => {
              const paymentType = pricingPlan ? "YEARLY" : "MONTHLY";
              const discountInfo = stripeDiscount?.find(
                (d) => d.paymentType === paymentType,
              );
              const hasDiscount =
                discountInfo?.discount && discountInfo.discount > 0;

              return hasDiscount ? (
                <div className="flex items-end gap-2">
                  {/* Original price with strikethrough */}
                  <div className="flex items-end gap-[6px]">
                    <p className="text-2xl font-medium text-lavenderGray line-through">
                      {new Intl.NumberFormat("fr-FR", {
                        minimumFractionDigits: 2,
                        maximumFractionDigits: 2,
                      }).format(currentPrice) + " €"}
                    </p>
                    <p className="text-sm font-medium text-lavenderGray">
                      /{pricingPlan ? "an" : "mois"}
                    </p>
                  </div>
                  {/* Discounted price */}
                  <div className="flex items-end gap-[6px]">
                    <p className="text-3xl font-medium text-white">
                      {new Intl.NumberFormat("fr-FR", {
                        minimumFractionDigits: 2,
                        maximumFractionDigits: 2,
                      }).format(finalPrice) + " €"}
                    </p>
                    <p className="text-base font-medium text-lavenderGray">
                      /{pricingPlan ? "an" : "mois"}
                    </p>
                  </div>
                </div>
              ) : (
                <>
                  <p className="text-3xl font-medium text-white">
                    {new Intl.NumberFormat("fr-FR", {
                      minimumFractionDigits: 2,
                      maximumFractionDigits: 2,
                    }).format(finalPrice) + " €"}
                  </p>
                  <p className="text-base font-medium text-lavenderGray">
                    /{pricingPlan ? "an" : "mois"}
                  </p>
                </>
              );
            })()}
          </div>

          {pricingPlan && subDescription && (
            <p className="mt-1 text-sm font-semibold text-lavenderGray">
              {subDescription}
            </p>
          )}

          {/* Removed annual total display to always show monthly pricing in UI */}

          <div className="fading-line mx-10 mt-6"></div>

          <div className="flex items-center justify-between pt-6">
            <h3 className="text-base font-medium text-paleLavender">
              GloWave à publier
            </h3>
            <QuantityCounter value={quantity} onChange={setQuantity} />
          </div>
        </div>
      </div>

      {!isMembership && (
        <div className="glow-purple mx-auto max-w-[390px] rounded-[18px] border border-darkLavenderGrey bg-darkEggplant p-8 shadow-2xl sm:max-w-[460px]">
          <PaymentMethod method={method} setMethod={setMethod}>
            {/* Carte */}
            {method === "carte" && (
              <form className="space-y-4" onSubmit={handleSubmit}>
                {/* card number */}
                <div className="space-y-1">
                  <BaseLabel title="Numéro de carte" />
                  <div className="relative">
                    <CardNumberElement
                      options={elementOptions}
                      onChange={(e) => setBrand(e.brand)}
                      className="rounded-xl border p-3"
                    />
                    {brand && (
                      <div className="absolute right-[10px] top-1/2 -translate-y-1/2">
                        <img
                          src={getCardIcon(brand) || ""}
                          alt={brand}
                          className="h-7 w-auto"
                        />
                      </div>
                    )}
                  </div>
                </div>
                {/* expiry + cvc */}
                <div className="flex gap-2">
                  <div className="flex-1 space-y-1">
                    <BaseLabel title="Date d'expiration" />
                    <div className="">
                      <CardExpiryElement
                        className="rounded-xl border p-3"
                        options={elementOptions}
                      />
                    </div>
                  </div>
                  <div className="flex-1 space-y-1">
                    <BaseLabel title="Code de sécurité" />
                    <div className="">
                      <CardCvcElement
                        className="rounded-xl border p-3"
                        options={elementOptions}
                      />
                    </div>
                  </div>
                </div>

                {/* name on card */}
                <div className="space-y-1">
                  <BaseLabel title="Nom inscrit sur la carte" />
                  <div className="">
                    <input
                      className="w-full rounded-xl border bg-transparent p-3"
                      placeholder="Prénom Nom"
                      required
                      value={formData.card.name}
                      onChange={(e) =>
                        setFormData((prev) => ({
                          ...prev,
                          card: { ...prev.card, name: e.target.value },
                        }))
                      }
                    />
                  </div>
                </div>
                {/* Coupon */}
                <div className="space-y-1">
                  <BaseLabel title="Coupons" />
                  <div className="">
                    <input
                      className="w-full rounded-xl border bg-transparent p-3"
                      placeholder="Code de coupon"
                      value={formData.card.coupon}
                      onChange={(e) =>
                        setFormData((prev) => ({
                          ...prev,
                          card: { ...prev.card, coupon: e.target.value },
                        }))
                      }
                    />
                  </div>
                  {/* {showCouponInput ? (
                    <BaseInput
                      value={coupon}
                      onChange={(e) => setCoupon(e.target.value)}
                      placeholder="Coupons"
                      isShowClear={false}
                      icon={
                        <AppIcon
                          src="/assets/tick-icon.svg#id"
                          width={18}
                          height={18}
                          className="cursor-pointer"
                          onClick={() => {
                            if (coupon?.trim()) {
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
                            {coupon}
                          </p>
                          <AppIcon
                            src="/assets/close-2.svg#id"
                            width={18}
                            height={18}
                            className="cursor-pointer"
                            onClick={() => {
                              setCoupon("");
                              setShowCouponInput(true);
                            }}
                          />
                        </div>
                      </div>
                    </div>
                  )} */}
                </div>

                <div className="mt-6 flex flex-col gap-3">
                  <CommonButton
                    variant="primary"
                    className="w-full"
                    type="submit"
                    isLoading={isLoading}
                    disabled={isLoading}
                  >
                    Démarrez votre essai
                  </CommonButton>
                  <CommonButton
                    variant="quaternary"
                    className="w-full"
                    type="button"
                    disabled={isLoading}
                    onClick={onNavigateBack}
                  >
                    Sans méthode de paiement
                  </CommonButton>
                </div>
              </form>
            )}
            {/* SEPA */}
            {method === "sepa" && (
              <form className="space-y-4" onSubmit={handleSubmit}>
                <div className="space-y-1">
                  <BaseLabel title="IBAN" />
                  <div className="">
                    <IbanElement
                      options={{
                        supportedCountries: ["SEPA"],
                        placeholderCountry: "FR",
                        ...elementOptions,
                      }}
                      className="w-full rounded-xl border bg-transparent p-3"
                    />
                  </div>
                </div>
                {/* email */}
                <div className="space-y-1">
                  <BaseLabel title="Email" />
                  <div className="">
                    <input
                      className="w-full rounded-xl border bg-transparent p-3"
                      placeholder="Email"
                      required
                      value={formData.sepa.email}
                      onChange={(e) =>
                        setFormData((prev) => ({
                          ...prev,
                          sepa: { ...prev.sepa, email: e.target.value },
                        }))
                      }
                    />
                  </div>
                </div>
                {/* name on card */}
                <div className="space-y-1">
                  <BaseLabel title="Nom du titulaire" />
                  <div className="">
                    <input
                      className="w-full rounded-xl border bg-transparent p-3"
                      placeholder="Prénom Nom"
                      required
                      value={formData.sepa.name}
                      onChange={(e) =>
                        setFormData((prev) => ({
                          ...prev,
                          sepa: { ...prev.sepa, name: e.target.value },
                        }))
                      }
                    />
                  </div>
                </div>
                {/* Coupons */}
                <div className="space-y-1">
                  <BaseLabel title="Coupons" />
                  <div className="">
                    <input
                      className="w-full rounded-xl border bg-transparent p-3"
                      placeholder="Code de coupon"
                      value={formData.sepa.coupon}
                      onChange={(e) =>
                        setFormData((prev) => ({
                          ...prev,
                          sepa: { ...prev.sepa, coupon: e.target.value },
                        }))
                      }
                    />
                  </div>
                </div>

                <div className="mt-6 flex flex-col gap-3">
                  <CommonButton
                    variant="primary"
                    className="w-full"
                    type="submit"
                    isLoading={isLoading}
                    disabled={isLoading}
                  >
                    Démarrez votre essai
                  </CommonButton>
                  <CommonButton
                    variant="quaternary"
                    className="w-full"
                    type="button"
                    disabled={isLoading}
                    onClick={onNavigateBack}
                  >
                    Sans méthode de paiement
                  </CommonButton>
                </div>
              </form>
            )}
          </PaymentMethod>
        </div>
      )}

      {isMembership && (
        <div className="mx-auto mb-[30px] max-w-[390px] sm:max-w-[460px]">
          <CommonButton
            variant="primary"
            className="w-full"
            type="button"
            onClick={() => setShowPreviewPopup(true)}
          >
            Show Preview
          </CommonButton>
        </div>
      )}

      <PreviewPopup
        isOpen={showPreviewPopup}
        onClose={() => setShowPreviewPopup(false)}
        selectedPlan={selectedPlan}
        pricingPlan={pricingPlan}
        quantity={quantity}
        stripeDiscount={stripeDiscount}
      />
    </div>
  );
};

export default SubscriptionCheckout;
