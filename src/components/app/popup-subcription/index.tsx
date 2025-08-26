import { useState } from "react";

import "./components/payment.js";

import { SUBSCRIPTION_PLAN } from "@/services/app/constants";

// import SubscriptionCheckout from "./components/subscriptionCheckout";
import SubscriptionPricing from "./components/subscriptionPricing";

interface PopupSubscriptionProps {
  onComplete?: () => void;
}

const PopupSubscription = ({ onComplete }: PopupSubscriptionProps) => {
  // const [check, setCheck] = useState(false);

  const [pricingPlan, setPricingPlan] = useState(SUBSCRIPTION_PLAN.MONTH);
  const [memberCount, setMemberCount] = useState(1);

  // const monthlyPrice = 9.9;
  // const annualPrice = monthlyPrice * 10 * memberCount;
  // const currentPrice = pricingPlan ? annualPrice : monthlyPrice * memberCount;

  return (
    <>
      {/* {check ? (
        <SubscriptionCheckout
          pricingPlan={pricingPlan}
          currentPrice={currentPrice}
          onComplete={onComplete}
        />
      ) : ( */}
      <SubscriptionPricing
        title="Choisir un abonnement"
        // setCheck={setCheck}
        pricingPlan={pricingPlan}
        setPricingPlan={setPricingPlan}
        memberCount={memberCount}
        setMemberCount={setMemberCount}
        description="Commencez l'aventure GloWave"
        onComplete={onComplete}
      />
      {/* )} */}
    </>
  );
};

export default PopupSubscription;
