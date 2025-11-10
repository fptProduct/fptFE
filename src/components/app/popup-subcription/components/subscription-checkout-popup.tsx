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

import Card from "@/assets/card-icon-1.svg";
import useHandleError from "@/hooks/use-handle-error";
import { cn } from "@/lib/utils";
import { MembershipActions } from "@/services/membership/actions";

import { PAYMENT_CARDS } from "./payment-cards";
import PaymentMethod from "./payment-method";

interface SubscriptionCheckoutPopupProps {
  onSuccess?: () => void;
  onNavigateBack?: () => void;
  onLoadingChange?: (loading: boolean) => void;
}

const SubscriptionCheckoutPopup = ({
  onSuccess,
  onNavigateBack,
  onLoadingChange,
}: SubscriptionCheckoutPopupProps) => {
  const stripe = useStripe();
  const elements = useElements();
  const handleError = useHandleError();

  const [method, setMethod] = useState<"carte" | "sepa">("carte");
  const [isLoading, setIsLoading] = useState(false);

  const setLoading = (val: boolean) => {
    setIsLoading(val);
    onLoadingChange?.(val);
  };

  const [formData, setFormData] = useState({
    card: { name: "", coupon: "" },
    sepa: { name: "", coupon: "", email: "" },
  });

  // const [showCouponInput, setShowCouponInput] = useState(true);
  const [brand, setBrand] = useState<string | null>(null);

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

  // Confirm SetupIntent to obtain payment_method (card or sepa)
  const confirmSetup = async (clientSecret: string): Promise<string> => {
    if (!stripe || !elements) throw new Error("Stripe non initialisé");

    if (method === "carte") {
      const card = elements.getElement(CardNumberElement);
      if (!card) throw new Error("Card element introuvable");

      const result = await stripe.confirmCardSetup(clientSecret, {
        payment_method: {
          card,
          billing_details: { name: formData.card.name },
        },
      });
      if (result.error) throw result.error;
      return (result.setupIntent as any)?.payment_method as string;
    }

    const iban = elements.getElement(IbanElement);
    if (!iban) throw new Error("IBAN introuvable");

    const result = await stripe.confirmSepaDebitSetup(clientSecret, {
      payment_method: {
        sepa_debit: iban,
        billing_details: {
          name: formData.sepa.name,
          email: formData.sepa.email,
        },
      },
    });

    if (result.error) throw result.error;
    return (result.setupIntent as any)?.payment_method as string;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!stripe || !elements) return;

    setLoading(true);

    try {
      // 1) Get client secret for setup intent
      const getPaymentMethodResponse =
        await MembershipActions.GetPaymentMethod();
      const clientSecret = getPaymentMethodResponse.payload.clientSecret;

      if (!clientSecret) {
        toast.error("Client secret introuvable");
        return;
      }

      // 2) Confirm setup to obtain payment_method
      const paymentMethodId = await confirmSetup(clientSecret);

      if (!paymentMethodId) {
        toast.error("Échec de la création du moyen de paiement");
        return;
      }

      // 3) Call API to update payment method
      const updatePaymentResponse = await MembershipActions.UpdatePaymentMethod(
        {
          paymentMethodId,
        },
      );

      if (updatePaymentResponse.status === 200) {
        toast.success("Moyen de paiement mis à jour avec succès!");
        // Delay to allow Stripe cleanup finish
        setTimeout(() => {
          if (elements && stripe) {
            onSuccess?.();
          }
        }, 300);
      } else {
        toast.error(
          updatePaymentResponse.message ||
            "Échec de la mise à jour du moyen de paiement",
        );
      }
    } catch (error: any) {
      handleError(error);
    } finally {
      setLoading(false);
    }
  };
  return (
    <div className="glow-purple mx-auto max-w-[390px] rounded-[18px] border border-darkLavenderGrey bg-darkEggplant p-8 shadow-2xl sm:max-w-[460px]">
      <PaymentMethod method={method} setMethod={setMethod}>
        {{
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
              </div>

              <div className="mt-6 flex flex-col gap-3">
                <CommonButton
                  variant="primary"
                  className="w-full"
                  type="submit"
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
          ),

          sepa: (
            <form
              className={cn("space-y-4", method !== "sepa" && "hidden")}
              onSubmit={handleSubmit}
            >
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
          ),
        }}
      </PaymentMethod>
    </div>
  );
};

export default SubscriptionCheckoutPopup;
