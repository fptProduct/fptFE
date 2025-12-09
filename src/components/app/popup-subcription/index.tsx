import { useState } from "react";
import toast from "react-hot-toast";
import { useNavigate } from "react-router-dom";

import SubscriptionCheckout from "@/components/app/popup-subcription/components/subscription-checkout";
import SubscriptionPricing, {
  PlanType,
  TabType,
} from "@/components/app/popup-subcription/components/subscription-pricing";
import { Loading } from "@/components/common/loading";

import useHandleError from "@/hooks/use-handle-error";
// import useLockScroll from "@/hooks/use-lock-scroll";
import { RouteNames } from "@/services/app/route-names";
import { MembershipActions } from "@/services/membership/actions";
import { useMembershipStore } from "@/services/membership/stores";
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
  const [selectedPlan, setSelectedPlan] = useState<PlanType>("Premium");
  const [isLoadingTrial, setIsLoadingTrial] = useState(false);
  const navigate = useNavigate();
  const { user } = useUserStores();
  const { fetchMembership } = useMembershipStore();
  const handleError = useHandleError();
  // useLockScroll(check);

  const getMonthlyDisplayed = (plan: PlanType, tab: TabType) => {
    if (plan === "Free") return 0;
    if (tab === "Annually") {
      // monthly-equivalent when billed annually
      if (plan === "Basic") return 49.5;
      return 89.5;
    }
    // monthly price when billed monthly
    if (plan === "Basic") return 4.95;
    return 8.95;
  };

  const currentPrice = getMonthlyDisplayed(selectedPlan, activeTab);

  const onTrialPlan = async () => {
    setIsLoadingTrial(true);

    try {
      await MembershipActions.RegisterTrial();
      await fetchMembership();
      toast.success("Essai gratuit activé avec succès!");
      navigate(RouteNames.DashBoard);
      onComplete?.();
    } catch (err: any) {
      handleError(err);
    } finally {
      setIsLoadingTrial(false);
    }
  };

  const onFreePlan = async () => {
    try {
      await MembershipActions.RegisterFree();
      await fetchMembership();
      toast.success("Abonnement gratuit activé avec succès!");
      navigate(RouteNames.DashBoard);
      onComplete?.();
    } catch (err: any) {
      handleError(err);
    }
  };

  return (
    <>
      {/* Loading overlay for trial */}
      {isLoadingTrial && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-70">
          <div className="rounded-lg p-8 text-center">
            <Loading className="mb-4" />
            <p className="text-white">Activation de l'essai gratuit...</p>
          </div>
        </div>
      )}

      {!check ? (
        <SubscriptionPricing
          activeTab={activeTab}
          onChangeTab={setActiveTab}
          onSelectPlan={(plan) => {
            if (plan === "Free") {
              onFreePlan();
              return;
            }

            if (user?.allowTrial && plan === "Premium") {
              onTrialPlan();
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
          subDescription={
            activeTab === "Annually" && selectedPlan !== "Free"
              ? selectedPlan === "Basic"
                ? "Prélèvement annuel de 49,50€"
                : "Prélèvement annuel de 89,50€"
              : undefined
          }
          onSuccess={async () => {
            await fetchMembership();
            navigate(RouteNames.DashBoard);
            onComplete?.();
            onExitCheckout?.();
          }}
          onNavigateBack={() => {
            setCheckState(false);
            onExitCheckout?.();
          }}
          stripeDiscount={user?.stripeDiscount}
        />
      )}
    </>
  );
};

export default PopupSubscription;
