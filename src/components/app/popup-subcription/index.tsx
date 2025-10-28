import { useState } from "react";
import { useNavigate } from "react-router-dom";

import SubscriptionCheckout from "@/components/app/popup-subcription/components/subscription-checkout";
import SubscriptionPricing, {
  PlanType,
  TabType,
} from "@/components/app/popup-subcription/components/subscription-pricing";

import { RouteNames } from "@/services/app/route-names";
import { useUserStores } from "@/services/user/stores";

interface PopupSubscriptionProps {
  onComplete?: () => void;
  onEnterCheckout?: () => void;
  onExitCheckout?: () => void;
}

interface PopupSubscriptionControlledProps {
  isCheckout?: boolean;
  setCheckout?: (value: boolean) => void;
}

const PopupSubscription = ({
  onComplete,
  onEnterCheckout,
  onExitCheckout,
  isCheckout,
  setCheckout,
}: PopupSubscriptionProps & PopupSubscriptionControlledProps) => {
  const [activeTab, setActiveTab] = useState<TabType>("Monthly");
  const [internalCheck, setInternalCheck] = useState(false);
  const check = isCheckout !== undefined ? isCheckout : internalCheck;
  const setCheckState = setCheckout ?? setInternalCheck;
  const [selectedPlan, setSelectedPlan] = useState<PlanType>("premium");
  const navigate = useNavigate();
  const { user } = useUserStores();

  const getMonthlyDisplayed = (plan: PlanType, tab: TabType) => {
    if (plan === "free") return 0;
    if (tab === "Annually") {
      // monthly-equivalent when billed annually
      if (plan === "basic") return 4.13;
      return 7.46;
    }
    // monthly price when billed monthly
    if (plan === "basic") return 4.95;
    return 8.95;
  };

  const currentPrice = getMonthlyDisplayed(selectedPlan, activeTab);

  return (
    <>
      {!check ? (
        <SubscriptionPricing
          activeTab={activeTab}
          onChangeTab={setActiveTab}
          onSelectPlan={(plan) => {
            if (plan === "free") {
              navigate(RouteNames.DashBoard);
              onComplete?.();
              return;
            }
            setSelectedPlan(plan);
            setCheckState(true);
            onEnterCheckout?.();
          }}
        />
      ) : (
        <SubscriptionCheckout
          pricingPlan={activeTab === "Annually"}
          currentPrice={currentPrice}
          selectedPlan={selectedPlan}
          onSuccess={() => {
            navigate(RouteNames.DashBoard);
            onComplete?.();
            onExitCheckout?.();
          }}
          stripeDiscount={user?.stripeDiscount}
        />
      )}
    </>
  );
};

export default PopupSubscription;
