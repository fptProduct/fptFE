import { useMemo, useState } from "react";
import {
  CardCvcElement,
  CardExpiryElement,
  CardNumberElement,
} from "@stripe/react-stripe-js";

import { PAYMENT_CARDS } from "@/components/app/popup-subcription/components/payment-cards";
import BaseLabel from "@/components/common/base-label";

import Card from "@/assets/card-icon-1.svg";

const PaymentMethod = () => {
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

  const [formData, setFormData] = useState({
    card: { name: "", coupon: "" },
    sepa: { name: "", coupon: "", email: "" },
  });

  const getCardIcon = (type: string | null) => {
    const found = PAYMENT_CARDS.find((c) => c.type === type);
    return found?.src ?? Card;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    console.log(e);
  };

  return (
    <div>
      <BaseLabel
        title="Votre méthode de paiement"
        className="text-base font-medium text-white"
      />
      <div className="card-border-5 card-border-2 mt-3 rounded-[18px] p-6">
        <p className="mb-3 text-base font-medium text-white">Carte de crédit</p>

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
        </form>
      </div>
    </div>
  );
};

export default PaymentMethod;
