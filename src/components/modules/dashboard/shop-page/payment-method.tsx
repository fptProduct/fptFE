import {
  forwardRef,
  useCallback,
  useEffect,
  useImperativeHandle,
  useMemo,
  useState,
} from "react";
import toast from "react-hot-toast";
import {
  CardCvcElement,
  CardExpiryElement,
  CardNumberElement,
  useElements,
  useStripe,
} from "@stripe/react-stripe-js";

import BaseLabel from "@/components/common/base-label";
import { Loading } from "@/components/common/loading";

import useHandleError from "@/hooks/use-handle-error";
import { TransactionActions } from "@/services/transaction/actions";
import { getCardIcon } from "@/utils/get-card-icon";

type PaymentMethodProps = {
  selectedAddressId?: string;
  onSuccess?: (transactionId: string) => void;
  onLoadingChange?: (loading: boolean) => void;
};

export type PaymentMethodRef = {
  submitPayment: () => Promise<void>;
};

const PaymentMethod = forwardRef<PaymentMethodRef, PaymentMethodProps>(
  ({ selectedAddressId, onSuccess, onLoadingChange }, ref) => {
    const stripe = useStripe();
    const elements = useElements();
    const handleError = useHandleError();

    const [brand, setBrand] = useState<string | null>(null);
    const [isLoading, setIsLoading] = useState(false);

    // Save client_secret and transactionId when payment fails
    const [savedClientSecret, setSavedClientSecret] = useState<string | null>(
      null,
    );
    const [savedTransactionId, setSavedTransactionId] = useState<string | null>(
      null,
    );
    const [savedAddressId, setSavedAddressId] = useState<string | null>(null);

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

    const [formData, setFormData] = useState({
      card: { name: "" },
    });

    // Clear saved data when addressId changes
    useEffect(() => {
      if (savedAddressId && savedAddressId !== selectedAddressId) {
        setSavedClientSecret(null);
        setSavedTransactionId(null);
        setSavedAddressId(null);
      }
    }, [selectedAddressId, savedAddressId]);

    const submitPayment = useCallback(async () => {
      if (!selectedAddressId) {
        toast.error("Veuillez sélectionner une adresse de livraison");
        return;
      }
      if (!stripe || !elements) return;

      const cardElement = elements.getElement(CardNumberElement);
      if (!cardElement) {
        toast.error("Élément de carte non trouvé");
        return;
      }

      setIsLoading(true);
      onLoadingChange?.(true);
      try {
        let clientSecret: string | undefined;
        let transactionId: string | undefined;

        // Step 1: Check if there is a saved client_secret
        if (
          savedClientSecret &&
          savedTransactionId &&
          savedAddressId === selectedAddressId
        ) {
          // Use saved client_secret (do not call CheckoutTransactions API)
          clientSecret = savedClientSecret;
          transactionId = savedTransactionId;
        } else {
          // Step 1: Call CheckoutTransactions API to get new client_secret
          const res = await TransactionActions.CheckoutTransactions({
            userAddressId: selectedAddressId,
          });

          if (res.status !== 200) {
            toast.error(res.message || "Checkout échoué");
            return;
          }

          clientSecret = res.payload?.client_secret;
          transactionId = res.payload?.transaction?._id as string | undefined;

          if (!clientSecret) {
            toast.error("client_secret manquant");
            return;
          }

          // Save client_secret and transactionId
          setSavedClientSecret(clientSecret);
          setSavedTransactionId(transactionId || null);
          setSavedAddressId(selectedAddressId);
        }

        // Step 2: Confirm Payment Stripe
        const confirm = await stripe.confirmCardPayment(clientSecret, {
          payment_method: {
            card: cardElement,
            billing_details: { name: formData.card.name },
          },
        });

        // Step 3: Handle result
        if (confirm.error) {
          // Payment failed => Keep client_secret for retry (go back to step 2)
          toast.error(confirm.error.message || "Erreur de confirmation");
          return;
        }

        // Payment successful => Clear saved data and show notification
        setSavedClientSecret(null);
        setSavedTransactionId(null);
        setSavedAddressId(null);

        toast.success("Paiement confirmé");
        if (transactionId) onSuccess?.(transactionId);
        else onSuccess?.("");
      } catch (err) {
        handleError(err);
      } finally {
        setIsLoading(false);
        onLoadingChange?.(false);
      }
    }, [
      elements,
      handleError,
      onSuccess,
      onLoadingChange,
      selectedAddressId,
      stripe,
      formData.card.name,
      savedClientSecret,
      savedTransactionId,
      savedAddressId,
    ]);

    useImperativeHandle(ref, () => ({ submitPayment }), [submitPayment]);

    return (
      <div>
        <BaseLabel
          title="Votre méthode de paiement"
          className="text-base font-medium text-white"
        />
        <div className="card-border-5 card-border-2 relative mt-3 rounded-[18px] p-6">
          {isLoading && !onLoadingChange && (
            <div className="absolute inset-0 z-10 rounded-[18px] bg-black/40">
              <Loading className="h-full" />
            </div>
          )}
          <p className="mb-3 text-base font-medium text-white">
            Carte de crédit
          </p>

          <div
            className={`space-y-4 ${
              isLoading ? "pointer-events-none opacity-50" : ""
            }`}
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
          </div>
        </div>
      </div>
    );
  },
);

export default PaymentMethod;
