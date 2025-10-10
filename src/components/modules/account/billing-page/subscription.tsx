// import { useState } from "react";

import PopupSubscription from "@/components/app/popup-subcription";

// import SubscriptionPricing from "@/components/app/popup-subcription/components/subscriptionPricing";

// import { SUBSCRIPTION_PLAN } from "@/services/app/constants";

const Subscription = () => {
  // const [pricingPlan, setPricingPlan] = useState(SUBSCRIPTION_PLAN.MONTH);
  // const [memberCount, setMemberCount] = useState(1);

  return (
    <div>
      <PopupSubscription />
      {/* <SubscriptionPricing
        pricingPlan={pricingPlan}
        setPricingPlan={setPricingPlan}
        memberCount={memberCount}
        setMemberCount={setMemberCount}
        className="w-full"
        classNameContent="px-4 md:px-8"
      /> */}
    </div>
  );
};

export default Subscription;
