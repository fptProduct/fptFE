import { PAYMENT_CARDS } from "@/components/app/popup-subcription/components/payment-cards";

import Card from "@/assets/card-icon-1.svg";

export const getCardIcon = (type: string | null) => {
  const found = PAYMENT_CARDS.find((c) => c.type === type);
  return found?.src ?? Card;
};
