import { useState } from "react";

import "./components/payment.js";

import SubscriptionCheckout from "./components/subscriptionCheckout";
import SubscriptionPricing from "./components/subscriptionPricing";

interface PopupSubscriptionProps {
  onComplete?: () => void;
}

const PopupSubscription = ({ onComplete }: PopupSubscriptionProps) => {
  const [check, setCheck] = useState(false);

  const [isAnnual, setIsAnnual] = useState(false);
  const [memberCount, setMemberCount] = useState(1);

  const monthlyPrice = 9.9;
  const annualPrice = monthlyPrice * 10 * memberCount;
  const currentPrice = isAnnual ? annualPrice : monthlyPrice * memberCount;

  return (
    <>
      {check ? (
        <SubscriptionCheckout
          isAnnual={isAnnual}
          currentPrice={currentPrice}
          onComplete={onComplete}
        />
      ) : (
        <SubscriptionPricing
          setCheck={setCheck}
          isAnnual={isAnnual}
          setIsAnnual={setIsAnnual}
          memberCount={memberCount}
          setMemberCount={setMemberCount}
        />
      )}
    </>
  );
};

export default PopupSubscription;
