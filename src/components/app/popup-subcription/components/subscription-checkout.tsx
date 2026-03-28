import { useCallback, useEffect, useMemo, useState } from "react";
import { Controller, useForm } from "react-hook-form";
import toast from "react-hot-toast";
import {
  CardCvcElement,
  CardExpiryElement,
  CardNumberElement,
  IbanElement,
  useElements,
  useStripe,
} from "@stripe/react-stripe-js";

import AppIcon from "@/components/app/app-icon";
import BaseInput from "@/components/common/base-input";
import BaseLabel from "@/components/common/base-label";
import CommonButton from "@/components/common/button";
import { Loading } from "@/components/common/loading";
import Overlay from "@/components/common/overlay";
import QuantityCounter from "@/components/common/quantity-counter";
import { Skeleton } from "@/components/ui/skeleton";

import Lock from "@/assets/Lock-icon.svg";
import useHandleError from "@/hooks/use-handle-error";
import { cn } from "@/lib/utils";
import { MembershipActions } from "@/services/membership/actions";
import { getPlanConfig, getPlanPrice } from "@/services/membership/plan-config";
import { useMembershipStore } from "@/services/membership/stores";
import { GetPreviewBuyMembershipResponse } from "@/services/membership/types";
import { useUserStores } from "@/services/user/stores";
import { formatEuroIntl } from "@/utils/format-currency";
import { convertDateFormat } from "@/utils/format-date-time";
import { formatPackageName } from "@/utils/format-package-name";
import { getCardIcon } from "@/utils/get-card-icon";
import { pollMembershipChanges } from "@/utils/membership-polling";

import PaymentMethod from "./payment-method";
import PreviewPopup from "./preview-popup";
import { PlanType } from "./subscription-pricing";

// Helper function to generate fingerprint from subscription data
const generateSubscriptionFingerprint = (
  selectedPlan: PlanType | undefined,
  pricingPlan: boolean,
  quantity: number,
  paymentMethodType: "card" | "sepa_debit",
): string => {
  const fingerprintData = {
    selectedPlan: selectedPlan?.toLowerCase() || "",
    pricingPlan,
    quantity,
    paymentMethodType,
  };
  return JSON.stringify(fingerprintData);
};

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
  isTrialMode?: boolean;
  onTrialPlan?: () => Promise<void>;
  isLoadingTrial?: boolean;
}

const SubscriptionCheckout = ({
  pricingPlan,
  currentPrice,
  selectedPlan,
  onSuccess,
  // onNavigateBack,
  subDescription,
  stripeDiscount,
  isTrialMode = false,
  onTrialPlan,
  isLoadingTrial = false,
}: SubscriptionCheckoutProps) => {
  const stripe = useStripe();
  const elements = useElements();
  const handleError = useHandleError();
  const { user } = useUserStores();
  const isMembership = Boolean(user?.isMembership);

  const {
    fetchMembership,
    pricing,
    stripePriceId,
    subscriptionExtraGlowaves,
    totalGlowave,
  } = useMembershipStore();

  const [method, setMethod] = useState<"carte" | "sepa">("carte");

  const [quantity, setQuantity] = useState(0);

  const handleQuantityChange = (value: number) => {
    setQuantity(value);
  };
  const [isLoading, setIsLoading] = useState(false);
  const [showPreviewPopup, setShowPreviewPopup] = useState(false);
  const [checkoutPricesReady, setCheckoutPricesReady] = useState(
    () => isTrialMode || !selectedPlan,
  );

  // Save client_secret and subscriptionId when payment fails
  const [savedClientSecret, setSavedClientSecret] = useState<string | null>(
    null,
  );
  const [savedSubscriptionId, setSavedSubscriptionId] = useState<string | null>(
    null,
  );
  const [savedSubscriptionFingerprint, setSavedSubscriptionFingerprint] =
    useState<string | null>(null);

  const [formData, setFormData] = useState({
    card: { name: "", coupon: "" },
    sepa: { name: "", coupon: "", email: "" },
  });

  const [showCouponInput, setShowCouponInput] = useState(true);
  const [brand, setBrand] = useState<string | null>(null);
  const [cardPreviewData, setCardPreviewData] = useState<
    GetPreviewBuyMembershipResponse["payload"] | null
  >(null);
  const [sepaPreviewData, setSepaPreviewData] = useState<
    GetPreviewBuyMembershipResponse["payload"] | null
  >(null);
  // Store applied coupon codes per payment method
  const [appliedCardCouponCode, setAppliedCardCouponCode] =
    useState<string>("");
  const [appliedSepaCouponCode, setAppliedSepaCouponCode] =
    useState<string>("");

  // Form for coupon - carte
  const carteForm = useForm<{ coupon: string }>({
    defaultValues: {
      coupon: "",
    },
  });

  // Form for coupon - sepa
  const sepaForm = useForm<{ coupon: string }>({
    defaultValues: {
      coupon: "",
    },
  });

  // Show coupon input state for sepa
  const [showSepaCouponInput, setShowSepaCouponInput] = useState(true);

  useEffect(() => {
    if (selectedPlan !== "Premium") {
      setQuantity(0);
      return;
    }
    if (isTrialMode) {
      setQuantity(0);
      return;
    }
    // const newQuantityGloPre = Math.max(0, subscriptionExtraGlowaves ?? 0);
    const newQuantityGloPre = Math.max(0, totalGlowave - 3);
    setQuantity(newQuantityGloPre);
  }, [selectedPlan, isTrialMode, subscriptionExtraGlowaves, totalGlowave]);

  // Clear saved data when subscription data changes
  useEffect(() => {
    if (!savedSubscriptionFingerprint) return;

    const currentFingerprint = generateSubscriptionFingerprint(
      selectedPlan,
      pricingPlan,
      quantity,
      method === "carte" ? "card" : "sepa_debit",
    );

    if (savedSubscriptionFingerprint !== currentFingerprint) {
      setSavedClientSecret(null);
      setSavedSubscriptionId(null);
      setSavedSubscriptionFingerprint(null);
    }
  }, [
    selectedPlan,
    pricingPlan,
    quantity,
    method,
    savedSubscriptionFingerprint,
  ]);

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

  const billingType = pricingPlan ? "yearly" : "monthly";

  const planConfig = useMemo(() => {
    if (!selectedPlan) return null;
    return getPlanConfig(selectedPlan.toLowerCase(), billingType);
  }, [selectedPlan, billingType]);

  // Function to fetch preview data
  const fetchPreviewData = useCallback(
    async (paymentMethod: "carte" | "sepa", coupon: string = "") => {
      if (isTrialMode || !selectedPlan || !planConfig) {
        setCheckoutPricesReady(true);
        return;
      }
      try {
        const response = await MembershipActions.GetPreviewBuyMembership({
          priceId: planConfig.priceId,
          totalExtraGlowaves: quantity,
          couponCode: coupon,
        });
        if (response.status === 200) {
          if (paymentMethod === "carte") setCardPreviewData(response.payload);
          else setSepaPreviewData(response.payload);
        }
      } catch (error) {
        console.error("Error fetching preview:", error);
      } finally {
        setCheckoutPricesReady(true);
      }
    },
    [isTrialMode, selectedPlan, planConfig, quantity],
  );

  // Derive applied coupon based on current payment method
  const appliedCouponCode =
    method === "carte" ? appliedCardCouponCode : appliedSepaCouponCode;

  const previewData = method === "carte" ? cardPreviewData : sepaPreviewData;

  // Skeleton only when plan/billing (or trial) context changes — not when only quantity updates.
  useEffect(() => {
    if (isTrialMode || !selectedPlan || !planConfig) {
      setCheckoutPricesReady(true);
      return;
    }
    setCheckoutPricesReady(false);
  }, [isTrialMode, selectedPlan, planConfig]);

  useEffect(() => {
    if (isTrialMode || !selectedPlan || !planConfig) return;
    void fetchPreviewData(method, appliedCouponCode);
  }, [
    fetchPreviewData,
    method,
    appliedCouponCode,
    isTrialMode,
    selectedPlan,
    planConfig,
  ]);

  const extraGlowavesCount = Math.max(0, quantity);
  const couponApplied = appliedCouponCode.trim().length > 0;

  const rawPreviewExtra = previewData?.totalExtraGlowaves;

  const normalizedPreviewExtraGlowaves =
    previewData == null
      ? NaN
      : rawPreviewExtra == null
        ? couponApplied
          ? extraGlowavesCount
          : NaN
        : Number(rawPreviewExtra);
  const previewAlignedWithQuantity =
    Boolean(previewData) &&
    checkoutPricesReady &&
    normalizedPreviewExtraGlowaves === extraGlowavesCount;

  const useCouponPreview =
    couponApplied && previewAlignedWithQuantity && Boolean(previewData);

  const discountedPrice = calculateDiscountedPrice(currentPrice);
  const calculatedFinalPrice =
    discountedPrice !== currentPrice ? discountedPrice : currentPrice;
  const effectiveQuantity = quantity > 0 ? quantity : 1;
  const billingQuantity = selectedPlan === "Premium" ? effectiveQuantity : 1;
  const finalPrice = useCouponPreview
    ? previewData!.total / effectiveQuantity
    : calculatedFinalPrice;

  const premiumUiEnabled = selectedPlan === "Premium" && !isTrialMode;

  const matrixMonthlySlotPrice =
    currentPrice > 0
      ? pricingPlan
        ? currentPrice / 12
        : currentPrice
      : (planConfig?.price ?? 0);

  // Custom pricing rule for Premium (quantity = extra Glowaves):
  // - Premium monthly: each extra Glowave adds +5€/month
  // - Premium yearly: each extra Glowave adds +4€/month => 4*12€/year
  let premiumRecurringAmount = 0;
  if (premiumUiEnabled) {
    const baseMonthlyPrice = calculateDiscountedPrice(matrixMonthlySlotPrice);
    let premiumClientTotal = 0;
    if (!pricingPlan) {
      premiumClientTotal = baseMonthlyPrice + 5 * extraGlowavesCount;
    } else {
      const baseAnnual = baseMonthlyPrice * 12;
      const extraAnnualPerGlowave = 4 * 12;
      premiumClientTotal =
        baseAnnual + extraAnnualPerGlowave * extraGlowavesCount;
    }

    premiumRecurringAmount =
      useCouponPreview && previewData != null
        ? previewData.total
        : premiumClientTotal;
  }

  const premiumStartDate = convertDateFormat(new Date().toISOString());

  const glowaveBasePrice = matrixMonthlySlotPrice;
  // Banner price - only use stripeDiscount, not coupon discount, and always display as monthly
  // For yearly plans we convert yearly amounts into equivalent monthly amounts
  const glowaveFinalPrice = calculateDiscountedPrice(glowaveBasePrice);

  // List (non–env-discount) slot price for strikethrough; matrix slot may already be DISCOUNT_PLAN_PRICES
  const listMonthlySlotPrice =
    selectedPlan === "Basic" || selectedPlan === "Premium"
      ? (getPlanPrice(
          selectedPlan.toLowerCase(),
          pricingPlan ? "yearly" : "monthly",
          false,
        ) ?? matrixMonthlySlotPrice)
      : matrixMonthlySlotPrice;

  // Calculate banner prices with coupon discount if available
  // When coupon is applied: use preview data to calculate per-glowave *monthly* prices
  // Otherwise: strikethrough = catalogue list price, final = matrix + stripe (glowaveFinalPrice)
  const bannerOriginalPrice =
    useCouponPreview && previewData
      ? previewData.subtotal / (previewData.paymentType === "YEARLY" ? 12 : 1)
      : listMonthlySlotPrice;
  const bannerFinalPrice =
    useCouponPreview && previewData
      ? previewData.total / (previewData.paymentType === "YEARLY" ? 12 : 1)
      : glowaveFinalPrice;
  const bannerHasDiscount =
    useCouponPreview && previewData
      ? bannerFinalPrice !== bannerOriginalPrice
      : Math.abs(glowaveFinalPrice - listMonthlySlotPrice) > 0.005;

  const montantListTotal =
    useCouponPreview && previewData
      ? previewData.subtotal
      : pricingPlan
        ? listMonthlySlotPrice * 12 * billingQuantity
        : listMonthlySlotPrice * billingQuantity;

  const montantFinalTotal =
    useCouponPreview && previewData
      ? previewData.total
      : finalPrice * billingQuantity;

  const montantTotalHasDiscount =
    Math.abs(montantListTotal - montantFinalTotal) > 0.005;

  const showCheckoutPriceSkeleton =
    !checkoutPricesReady && !isTrialMode && Boolean(selectedPlan);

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

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!stripe || !elements || !selectedPlan) return;

    setIsLoading(true);

    try {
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

      const paymentMethodType = method === "carte" ? "card" : "sepa_debit";
      const currentFingerprint = generateSubscriptionFingerprint(
        selectedPlan,
        pricingPlan,
        quantity,
        paymentMethodType,
      );

      let clientSecret: string | undefined;
      let subscriptionId: string | undefined;

      // Step 1: Check if there is a saved client_secret
      if (
        savedClientSecret &&
        savedSubscriptionId &&
        savedSubscriptionFingerprint === currentFingerprint
      ) {
        // Use saved client_secret (do not call BuyMembership API)
        clientSecret = savedClientSecret;
        subscriptionId = savedSubscriptionId;
      } else {
        // Step 1: Call BuyMembership API to get new client_secret
        // Get coupon code from applied coupon or current form
        const currentCouponCode =
          appliedCouponCode ||
          (method === "carte"
            ? carteForm.getValues("coupon")
            : sepaForm.getValues("coupon")) ||
          "";

        const membershipData: {
          priceId: typeof planConfig.priceId;
          totalExtraGlowaves: number;
          paymentMethodType: "card" | "sepa_debit";
          couponCode?: string;
        } = {
          priceId: planConfig.priceId,
          totalExtraGlowaves: quantity,
          paymentMethodType,
          ...(currentCouponCode.trim() && {
            couponCode: currentCouponCode.trim(),
          }),
        };

        const response = await MembershipActions.BuyMembership(membershipData);

        if (response.status !== 200) {
          toast.error(
            response.message || "Erreur lors de la création de l'abonnement",
          );
          return;
        }

        clientSecret = response.payload.clientSecret;
        subscriptionId = response.payload.subscriptionId;

        if (!clientSecret) {
          toast.error("client_secret missing");
          return;
        }

        // Save client_secret and subscriptionId
        setSavedClientSecret(clientSecret);
        setSavedSubscriptionId(subscriptionId);
        setSavedSubscriptionFingerprint(currentFingerprint);
      }

      // Step 2: Confirm Payment Stripe
      let confirmError: string | undefined;

      if (method === "carte") {
        const res = await stripe.confirmCardPayment(clientSecret, {
          payment_method: {
            card: cardElement!,
            billing_details: { name: formData.card.name },
          },
          return_url: `${window.location.origin}/dashboard`,
        });
        confirmError = res.error?.message;
      } else if (method === "sepa") {
        const res = await stripe.confirmSepaDebitPayment(clientSecret, {
          payment_method: {
            sepa_debit: ibanElement!,
            billing_details: {
              name: formData.sepa.name,
              email: formData.sepa.email,
            },
          },
          return_url: `${window.location.origin}/dashboard`,
        });
        confirmError = (res.error as any)?.message;
      }

      // Step 3: Handle result
      if (confirmError) {
        // Payment failed => Keep client_secret for retry (go back to step 2)
        toast.error(`Erreur de confirmation: ${confirmError}`);
        return;
      }

      // Payment successful => Clear saved data and show notification
      setSavedClientSecret(null);
      setSavedSubscriptionId(null);
      setSavedSubscriptionFingerprint(null);

      toast.success("Abonnement créé avec succès!");
      const initialMembershipState = useMembershipStore.getState();
      await pollMembershipChanges(initialMembershipState, fetchMembership);
      setTimeout(() => {
        if (elements && stripe) {
          onSuccess?.();
        }
      }, 300);
    } catch (error: any) {
      console.error("Error creating membership:", error);
      handleError(error);
    } finally {
      setIsLoading(false);
    }
  };
  return (
    <div className="mx-0 mb-20 mt-[108px] sm:mx-14">
      <>
        <Overlay isOpen={isLoading} onClose={() => {}} />
        {isLoading && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm">
            <Loading />
          </div>
        )}
      </>

      <div className="mb-8 text-center">
        {premiumUiEnabled ? (
          <div className="mb-2 text-center">
            <p className="text-3xl font-medium text-lavenderGray">
              Aujourd’hui :{" "}
              {showCheckoutPriceSkeleton ? (
                <Skeleton className="inline-block h-[2.75rem] w-[9rem] rounded-lg bg-white/15 align-middle sm:w-[10.5rem]" />
              ) : (
                <span className="title-gradient text-5xl font-bold text-white">
                  {formatEuroIntl(premiumRecurringAmount)}€
                </span>
              )}
            </p>
            {!isTrialMode && selectedPlan === "Premium" && !stripePriceId && (
              <p className="mt-2 text-lg font-medium text-lavenderGray">
                {showCheckoutPriceSkeleton ? (
                  <Skeleton className="mx-auto mt-1 h-7 w-[min(100%,280px)] rounded-md bg-white/10" />
                ) : (
                  <>
                    À partir du {premiumStartDate} :{" "}
                    {formatEuroIntl(premiumRecurringAmount)}
                    {pricingPlan ? "€/an" : "€/mois"}
                  </>
                )}
              </p>
            )}
            <p className="mt-2 text-base font-medium text-lavenderGray">
              Nous enverrons un rappel 2 jours avant le prélèvement.
            </p>
          </div>
        ) : (
          <>
            <p className="text-base font-medium text-lavenderGray">
              Montant total
            </p>
            <div className="my-2 flex items-end justify-center gap-2">
              {isTrialMode ? (
                <>
                  <span className="title-gradient text-5xl font-bold text-white">
                    0€
                  </span>
                  <span className="-mt-1 text-2xl font-semibold text-lavenderGray">
                    /7 jours/glowave
                  </span>
                </>
              ) : showCheckoutPriceSkeleton ? (
                <div className="flex items-end justify-center gap-2">
                  <Skeleton className="h-14 w-44 rounded-lg bg-white/15 sm:w-52" />
                  {/* <Skeleton className="mb-1.5 h-8 w-14 rounded-md bg-white/10" /> */}
                </div>
              ) : montantTotalHasDiscount ? (
                <div className="flex items-end gap-2">
                  {/* Original price with strikethrough */}
                  <span className="text-3xl font-bold text-lavenderGray line-through">
                    {formatEuroIntl(montantListTotal) + " "}
                  </span>
                  {/* Discounted price */}
                  <span className="title-gradient text-5xl font-bold text-white">
                    {formatEuroIntl(montantFinalTotal) + " "}
                  </span>
                  <span className="-mt-1 text-2xl font-semibold text-lavenderGray">
                    {pricingPlan ? "/an" : "/mois"}
                  </span>
                </div>
              ) : (
                <>
                  <span className="title-gradient text-5xl font-bold text-white">
                    {formatEuroIntl(montantFinalTotal)}€
                  </span>
                  <span className="-mt-1 text-2xl font-semibold text-lavenderGray">
                    {pricingPlan ? "/an" : "/mois"}
                  </span>
                </>
              )}
            </div>
          </>
        )}
        <div className="mb-2 gap-[6px] flex-center">
          <img src={Lock} alt="lock" />
          <span className="text-sm font-medium text-lavenderGray">
            Paiement sécurisé
          </span>
        </div>
      </div>

      {/* Banner with selected plan and price */}
      <div className="banner-gradient mx-auto mb-[30px] max-w-[390px] rounded-[25px] p-[2px] sm:max-w-[460px]">
        <div className="rounded-[25px] bg-DarkBurgundy p-6">
          <div className="flex flex-wrap items-center justify-between gap-1">
            <h3 className="text-3xl font-bold text-white">
              {formatPackageName(
                selectedPlan === "Premium"
                  ? "PREMIUM"
                  : selectedPlan === "Basic"
                    ? "BASIC"
                    : "FREE",
              )}
            </h3>
            <div className="background-purple flex items-center gap-[2px] rounded-full border-1 border-lightPurple px-2 py-[6px] text-sm font-normal">
              <span className="gradient-text text-sm font-medium !leading-[14px]">
                {pricingPlan ? "Facturé annuellement" : "Facturé mensuellement"}
              </span>
            </div>
          </div>

          <div className="flex items-end gap-[6px] pt-3">
            {isTrialMode ? (
              <>
                <p className="text-3xl font-medium text-white">0€</p>
                <p className="text-base font-medium text-lavenderGray">
                  /7 jours/glowave
                </p>
              </>
            ) : showCheckoutPriceSkeleton ? (
              <div className="flex items-end gap-2">
                <Skeleton className="h-8 w-24 rounded-md bg-white/15" />
                {/* <Skeleton className="h-9 w-28 rounded-md bg-white/15" />
                <Skeleton className="mb-0.5 h-5 w-14 rounded bg-white/10" /> */}
              </div>
            ) : bannerHasDiscount ? (
              <div className="flex items-end gap-2">
                {/* Original price with strikethrough - current price */}
                <div className="flex items-end gap-[6px]">
                  <p className="text-2xl font-medium text-lavenderGray line-through">
                    {formatEuroIntl(bannerOriginalPrice) + " "}
                  </p>
                </div>
                {/* Discounted price - current price - (subtotal - total) */}
                <div className="flex items-end gap-[6px]">
                  <p className="text-3xl font-medium text-white">
                    {formatEuroIntl(bannerFinalPrice)}€
                  </p>
                  <p className="text-base font-medium text-lavenderGray">
                    /mois
                  </p>
                </div>
              </div>
            ) : (
              <>
                <p className="text-3xl font-medium text-white">
                  {formatEuroIntl(bannerFinalPrice)}€
                </p>
                <p className="text-base font-medium text-lavenderGray">/mois</p>
              </>
            )}
          </div>

          {pricingPlan && subDescription && (
            <p className="mt-1 text-sm font-semibold text-lavenderGray">
              {subDescription}
            </p>
          )}

          {/* Removed annual total display to always show monthly pricing in UI */}
          {/* basic */}
          {selectedPlan !== "Basic" && (
            <>
              <div className="fading-line mx-10 mt-6"></div>

              <div className="flex items-center justify-between pt-6">
                <div className="flex flex-col items-start">
                  <h3 className="text-base font-medium text-paleLavender">
                    GloWave Profile supplémentaire
                  </h3>
                  <p className="text-xs font-medium text-lavenderGray">
                    3 inclus dans l’abonnement
                  </p>
                </div>
                <QuantityCounter
                  value={quantity}
                  onChange={handleQuantityChange}
                  min={0}
                  disabled={isTrialMode}
                />
              </div>
            </>
          )}
        </div>
      </div>

      {/* Button Essai gratuit - only shown when isTrialMode = true */}
      {isTrialMode && onTrialPlan && (
        <div className="mx-auto mb-[30px] max-w-[390px] sm:max-w-[460px]">
          <CommonButton
            variant="primary"
            className="w-full"
            type="button"
            onClick={onTrialPlan}
            isLoading={isLoadingTrial}
            disabled={isLoadingTrial}
          >
            Essai gratuit
          </CommonButton>
        </div>
      )}

      {/* Payment form - only shown when not in trial mode */}
      {!isTrialMode && (!isMembership || !pricing) && (
        <div className="glow-purple mx-auto max-w-[390px] rounded-[18px] border border-darkLavenderGrey bg-darkEggplant p-8 shadow-2xl sm:max-w-[460px]">
          <PaymentMethod
            method={method}
            setMethod={setMethod}
            children={{
              carte: (
                <form
                  className={cn("space-y-4", method !== "carte" && "hidden")}
                  onSubmit={handleSubmit}
                >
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
                      <CardExpiryElement
                        className="rounded-xl border p-3"
                        options={elementOptions}
                      />
                    </div>
                    <div className="flex-1 space-y-1">
                      <BaseLabel title="Code de sécurité" />
                      <CardCvcElement
                        className="rounded-xl border p-3"
                        options={elementOptions}
                      />
                    </div>
                  </div>

                  {/* name */}
                  <div className="space-y-1">
                    <BaseLabel title="Nom inscrit sur la carte" />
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

                  {/* Coupon */}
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
                                onClick={async () => {
                                  const couponValue = field.value?.trim();
                                  if (couponValue) {
                                    setShowCouponInput(false);
                                    // Save applied coupon code for card method
                                    setAppliedCardCouponCode(couponValue);
                                    // Call API to update preview with new coupon code
                                    fetchPreviewData("carte", couponValue);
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
                                // Clear applied coupon code for card method
                                setAppliedCardCouponCode("");
                                // Reset preview data and fetch original price without coupon
                                setCardPreviewData(null);
                                fetchPreviewData("carte", "");
                              }}
                            />
                          </div>
                        </div>
                      </div>
                    )}
                  </div>

                  {/* buttons */}
                  <div className="mt-6 flex flex-col gap-3">
                    <CommonButton
                      variant="primary"
                      className="w-full"
                      type="submit"
                      isLoading={isLoading}
                      disabled={isLoading}
                    >
                      Payer
                    </CommonButton>
                    {/* <CommonButton
                      variant="quaternary"
                      className="w-full"
                      type="button"
                      disabled={isLoading}
                      onClick={onNavigateBack}
                    >
                      Sans méthode de paiement
                    </CommonButton> */}
                  </div>
                </form>
              ),

              sepa: (
                <form
                  className={cn("space-y-4", method !== "sepa" && "hidden")}
                  onSubmit={handleSubmit}
                >
                  <div className="space-y-1">
                    <BaseLabel title="IBAN" />
                    <IbanElement
                      options={{
                        supportedCountries: ["SEPA"],
                        placeholderCountry: "FR",
                        ...elementOptions,
                      }}
                      className="w-full rounded-xl border bg-transparent p-3"
                    />
                  </div>

                  <div className="space-y-1">
                    <BaseLabel title="Email" />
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

                  <div className="space-y-1">
                    <BaseLabel title="Nom du titulaire" />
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

                  {/* Coupon */}
                  <div className="space-y-1">
                    <BaseLabel title="Coupons" />
                    {showSepaCouponInput ? (
                      <Controller
                        name="coupon"
                        control={sepaForm.control}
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
                                onClick={async () => {
                                  const couponValue = field.value?.trim();
                                  if (couponValue) {
                                    setShowSepaCouponInput(false);
                                    // Save applied coupon code for SEPA method
                                    setAppliedSepaCouponCode(couponValue);
                                    // Call API to update preview with new coupon code
                                    await fetchPreviewData("sepa", couponValue);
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
                              {sepaForm.watch("coupon")}
                            </p>
                            <AppIcon
                              src="/assets/close-2.svg#id"
                              width={18}
                              height={18}
                              className="cursor-pointer"
                              onClick={() => {
                                sepaForm.setValue("coupon", "");
                                setShowSepaCouponInput(true);
                                // Clear applied coupon code for SEPA method
                                setAppliedSepaCouponCode("");
                                // Reset preview data and fetch original price without coupon
                                setSepaPreviewData(null);
                                fetchPreviewData("sepa", "");
                              }}
                            />
                          </div>
                        </div>
                      </div>
                    )}
                  </div>

                  <div className="mt-6 flex flex-col gap-3">
                    <CommonButton
                      variant="primary"
                      className="w-full"
                      type="submit"
                      disabled={isLoading}
                    >
                      Payer
                    </CommonButton>
                    {/* <CommonButton
                      variant="quaternary"
                      className="w-full"
                      type="button"
                      disabled={isLoading}
                      onClick={onNavigateBack}
                    >
                      Sans méthode de paiement
                    </CommonButton> */}
                  </div>
                </form>
              ),
            }}
          />
        </div>
      )}

      {/* Only show button "Modifier votre abonnement" if not trial mode */}
      {!isTrialMode && isMembership && pricing && (
        <div className="mx-auto mb-[30px] max-w-[390px] sm:max-w-[460px]">
          <CommonButton
            variant="primary"
            className="w-full"
            type="button"
            onClick={() => setShowPreviewPopup(true)}
          >
            Modifier votre abonnement
          </CommonButton>
        </div>
      )}

      {!isTrialMode && selectedPlan === "Premium" && !stripePriceId && (
        <p className="mt-[42px] text-center text-sm font-medium text-lavenderGray">
          Votre abonnement commencera le {premiumStartDate}. <br />
          Vous pouvez le modifier ou l’annuler à tout moment.
        </p>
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
