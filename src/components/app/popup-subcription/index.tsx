import { useState } from "react";
import toast from "react-hot-toast";
import { useNavigate } from "react-router-dom";

import SubscriptionCheckout from "@/components/app/popup-subcription/components/subscription-checkout";
import SubscriptionPricing, {
  PlanType,
  TabType,
} from "@/components/app/popup-subcription/components/subscription-pricing";
import { Loading } from "@/components/common/loading";
import PopupActionConfirm from "@/components/common/popup-action-confirm";

import useHandleError from "@/hooks/use-handle-error";
import useLockScroll from "@/hooks/use-lock-scroll";
import { RouteNames } from "@/services/app/route-names";
import { MembershipActions } from "@/services/membership/actions";
import { getPricingMatrix } from "@/services/membership/plan-config";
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
  const [isCancelling, setIsCancelling] = useState(false);
  const [showCancelConfirm, setShowCancelConfirm] = useState(false);
  const [isTrialMode, setIsTrialMode] = useState(false);
  const navigate = useNavigate();
  const { user } = useUserStores();
  const { fetchMembership, stripePriceId, expiredAt } = useMembershipStore();
  const handleError = useHandleError();
  // useLockScroll(check);
  useLockScroll(isCancelling);

  const {
    basicMonthlyPrice,
    premiumMonthlyPrice,
    basicYearlyPrice,
    premiumYearlyPrice,
  } = getPricingMatrix();

  const getMonthlyDisplayed = (plan: PlanType, tab: TabType) => {
    if (plan === "Free") return 0;
    if (tab === "Annually") {
      // monthly-equivalent shown in checkout for annually billed plans
      if (plan === "Basic") return basicYearlyPrice * 12;
      return premiumYearlyPrice * 12;
    }
    // monthly price when billed monthly
    if (plan === "Basic") return basicMonthlyPrice;
    return premiumMonthlyPrice;
  };

  const currentPrice = getMonthlyDisplayed(selectedPlan, activeTab);

  // Handle trial subscription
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

  // Handle free plan subscription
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

  // Handle membership cancellation
  const onCancelMembership = async () => {
    setIsCancelling(true);

    try {
      await MembershipActions.CancelMembership();
      toast.success("Abonnement résilié avec succès!");
      await fetchMembership();
      navigate(RouteNames.DashBoard);
      onComplete?.();
    } catch (err: any) {
      handleError(err);
    } finally {
      setIsCancelling(false);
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

      {/* Loading overlay for cancelling membership */}
      {isCancelling && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-70">
          <div className="rounded-lg p-8 text-center">
            <Loading className="mb-4" />
          </div>
        </div>
      )}

      {/* Confirmation popup for canceling membership */}
      <PopupActionConfirm
        isOpen={showCancelConfirm}
        title="Résilier votre abonnement"
        description="Êtes-vous sûr de vouloir résilier votre abonnement ? Vous passerez au plan gratuit."
        expiredAt={expiredAt}
        cancelText="Annuler"
        confirmText="Résilier"
        onCancel={() => setShowCancelConfirm(false)}
        onConfirm={() => {
          setShowCancelConfirm(false);
          onCancelMembership();
        }}
      />

      {!check ? (
        <SubscriptionPricing
          activeTab={activeTab}
          onChangeTab={setActiveTab}
          onSelectPlan={(plan) => {
            if (plan === "Free") {
              // - If there is no active Stripe subscription → activate Free plan ("Get started" button)
              // - If there is an active Stripe subscription → show confirmation popup ("Switch to Free" button)
              // - If already on FREE tier → do nothing ("Your subscription" button)
              if (!stripePriceId) {
                onFreePlan();
              } else {
                setShowCancelConfirm(true);
              }
              return;
            }

            if (user?.allowTrial && plan === "Premium") {
              // Instead of calling onTrialPlan(), navigate to checkout with trial mode
              setSelectedPlan(plan);
              setIsTrialMode(true);
              setCheckState(true);
              onEnterCheckout?.();
              return;
            }

            setSelectedPlan(plan);
            setIsTrialMode(false);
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
                ? `Prélèvement annuel de ${basicYearlyPrice * 12}€`
                : `Prélèvement annuel de ${premiumYearlyPrice * 12}€`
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
            setIsTrialMode(false);
            onExitCheckout?.();
          }}
          stripeDiscount={user?.stripeDiscount}
          isTrialMode={isTrialMode}
          onTrialPlan={onTrialPlan}
          isLoadingTrial={isLoadingTrial}
        />
      )}
    </>
  );
};

export default PopupSubscription;
