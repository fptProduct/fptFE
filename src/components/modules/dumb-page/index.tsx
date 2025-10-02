import { useState } from "react";
import { useNavigate } from "react-router-dom";

import SubscriptionCheckout from "@/components/app/popup-subcription/components/subscriptionCheckout copy 2";
import SubscriptionPricingCopy, {
  PlanType,
  TabType,
} from "@/components/app/popup-subcription/components/subscriptionPricing copy";

import { RouteNames } from "@/services/app/route-names";

interface DumbPageProps {
  onComplete?: () => void;
}

const DumbPage = ({ onComplete }: DumbPageProps) => {
  const [activeTab, setActiveTab] = useState<TabType>("Monthly");
  const [check, setCheck] = useState(false);
  const [selectedPlan, setSelectedPlan] = useState<PlanType>("premium");
  const navigate = useNavigate();

  const getMonthlyPrice = (plan: PlanType) => {
    if (plan === "free") return 0;
    if (plan === "basic") return 4.95;
    return 8.95;
  };

  const getAnnualTotal = (plan: PlanType) => {
    if (plan === "free") return 0;
    if (plan === "basic") return 49.5;
    return 89.5;
  };

  const currentPrice =
    activeTab === "Annually"
      ? getAnnualTotal(selectedPlan)
      : getMonthlyPrice(selectedPlan);

  return (
    <div>
      {!check ? (
        <SubscriptionPricingCopy
          activeTab={activeTab}
          onChangeTab={setActiveTab}
          onSelectPlan={(plan) => {
            if (plan === "free") {
              navigate(RouteNames.DashBoard);
              onComplete?.();
              return;
            }
            setSelectedPlan(plan);
            setCheck(true);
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
          }}
        />
      )}
    </div>
  );
};

export default DumbPage;
