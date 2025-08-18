import { useState } from "react";

import SubscriptionPricing from "@/components/app/popup-subcription/components/subscriptionPricing";

const Subscription = () => {
  const [isAnnual, setIsAnnual] = useState(false);
  const [memberCount, setMemberCount] = useState(1);

  return (
    <div className="mb-20 flex justify-center lg:mb-6">
      <SubscriptionPricing
        isAnnual={isAnnual}
        setIsAnnual={setIsAnnual}
        memberCount={memberCount}
        setMemberCount={setMemberCount}
        className="w-full"
        classNameContent="px-4 md:px-8"
      />
    </div>
  );
};

export default Subscription;
