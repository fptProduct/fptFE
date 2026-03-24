import { createContext, useContext, useEffect, useState } from "react";
import { Outlet, useSearchParams } from "react-router-dom";

import PopupGenMe from "@/components/app/popup-gen-me";
import LimitPopup from "@/components/common/limit-popup";

import useCheckAdmin from "@/hooks/use-check-admin";
import useLockScroll from "@/hooks/use-lock-scroll";
import { cn } from "@/lib/utils";
import { UserActions } from "@/services/user/actions";
import { useUserStores } from "@/services/user/stores";

import NavbarModeAdmin from "../app/navbar-mode-admin";
import PopupProfile from "../app/popup-profile";
import PopupRecommended from "../app/popup-recommended";
import PopupSubscription from "../app/popup-subcription";
import SideBar from "../modules/dashboard/_components/sidebar";
import SidebarIphone from "../modules/dashboard/_components/sidebar-mobile";
import HeaderSignIn from "../modules/sign-in/_components/basic-profile/header-sign-in";
import PopupBasicProfile, {
  BasicProfileFormValues,
} from "../modules/sign-in/_components/basic-profile/popup-basic-profile";

import type { SubscriptionLimitPopupPayload } from "./subscription-guard";
import { SUBSCRIPTION_LIMIT_POPUPS } from "./subscription-limit-popup-queries.tsx";

interface DashboardContextType {
  isCollapsed: boolean;
  setIsCollapsed: (collapsed: boolean) => void;
  openSubscriptionPopup: () => void;
}

const DashboardContext = createContext<DashboardContextType | undefined>(
  undefined,
);

export const useDashboard = () => {
  const context = useContext(DashboardContext);
  if (!context) {
    throw new Error("useDashboard must be used within DashboardLayout");
  }
  return context;
};

const DashboardLayout = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const user = useUserStores((state) => state.user!);
  const [isCollapsed, setIsCollapsed] = useState(false);
  const [isInCheckoutStep, setIsInCheckoutStep] = useState(false);
  const [showProfilePopup, setShowProfilePopup] = useState(false);
  const [showSubscriptionPopup, setShowSubscriptionPopup] = useState(false);
  const [showGenMePopup, setShowGenMePopup] = useState(false);
  const [showRecommendedPopup, setShowRecommendedPopup] = useState(true);
  const [showBasicProfilePopup, setShowBasicProfilePopup] = useState(false);

  const [isComplete, setIsComplete] = useState(false);
  const [basicProfile, setBasicProfile] = useState<BasicProfileFormValues>({
    firstName: "",
    lastName: "",
    companyName: "",
    referralParent: "",
  });

  const [acceptNotification, setAcceptNotification] = useState(false);

  const [subscriptionLimitOpen, setSubscriptionLimitOpen] = useState(false);
  const [subscriptionLimitPayload, setSubscriptionLimitPayload] =
    useState<SubscriptionLimitPopupPayload | null>(null);

  useEffect(() => {
    const params = new URLSearchParams(searchParams);
    for (const key of Object.keys(SUBSCRIPTION_LIMIT_POPUPS)) {
      if (params.get(key) !== "true") continue;
      const payload = SUBSCRIPTION_LIMIT_POPUPS[key];
      if (!payload) continue;
      setSubscriptionLimitPayload(payload);
      setSubscriptionLimitOpen(true);
      params.delete(key);
      setSearchParams(params, { replace: true });
      return;
    }
  }, [searchParams, setSearchParams]);

  useLockScroll(subscriptionLimitOpen);

  const shouldShowSubscriptionPopup =
    !user.isMembership &&
    !user.isInMembershipTeam &&
    !user.adminRole &&
    !user.hasRegisteredTrial;

  const hasPopup =
    !isComplete && (!user.isUpdatedProfile || shouldShowSubscriptionPopup);

  useLockScroll(showSubscriptionPopup || hasPopup);

  const isAdminMode = useCheckAdmin();

  const handleProfileComplete = () => {
    setShowProfilePopup(false);
    setShowSubscriptionPopup(true);
    setIsInCheckoutStep(false);
  };

  const handleSubscriptionComplete = () => {
    setShowGenMePopup(true);
    setShowSubscriptionPopup(false);
    setIsInCheckoutStep(false);
  };

  const handleGenMeComplete = async () => {
    setIsComplete(true);
    const res = await UserActions.GetMe();
    UserActions.setState({ user: res.payload });
  };

  const handleRecommendedComplete = () => {
    setShowRecommendedPopup(false);
    setShowBasicProfilePopup(true);
  };

  const handleBasicProfileComplete = () => {
    setShowBasicProfilePopup(false);
    setShowProfilePopup(true);
  };

  const openSubscriptionPopup = () => setShowSubscriptionPopup(true);

  return (
    <DashboardContext.Provider
      value={{ isCollapsed, setIsCollapsed, openSubscriptionPopup }}
    >
      <div className="relative min-h-screen">
        {isAdminMode && <NavbarModeAdmin />}

        {/* Sidebar desktop */}
        <div className="hidden lg:block">
          <SideBar
            isCollapsed={isCollapsed}
            className={cn(isAdminMode && "top-[43px]")}
          />
        </div>

        {!hasPopup && <SidebarIphone />}

        <main
          className={cn(
            "dashboard-gradient min-h-screen transition-all duration-200",
            isAdminMode && "pt-[43px]",
            isCollapsed
              ? "lg:ml-[calc(var(--sidebar-collapsed-width)+5px)]"
              : "lg:ml-[var(--sidebar-full-width)]",
            hasPopup && "overflow-hidden",
          )}
        >
          <Outlet />
        </main>

        {/* Popup flow */}
        {(hasPopup || showSubscriptionPopup) && (
          <div className="fixed inset-0 z-40 overflow-y-auto overflow-x-hidden bg-blackViolet [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
            <HeaderSignIn
              className="fixed top-0 z-50 w-full"
              email={user?.email}
              isInCheckoutStep={isInCheckoutStep}
              handleNavigatePricing={() => {
                setIsInCheckoutStep(false);
              }}
            />
            <div className="flex min-h-full items-center justify-center">
              {/* Popup recommended */}
              {showRecommendedPopup && !user?.isUpdatedProfile && (
                <div className="relative z-10 max-h-[99vh] w-full overflow-y-auto rounded-2xl bg-blackViolet p-6 duration-300 animate-in fade-in zoom-in scrollbar-hide">
                  <PopupRecommended
                    onRecommended={handleRecommendedComplete}
                    acceptNotification={acceptNotification}
                    setAcceptNotification={setAcceptNotification}
                  />
                </div>
              )}

              {/* Popup basic profile */}
              {showBasicProfilePopup && (
                <PopupBasicProfile
                  onComplete={handleBasicProfileComplete}
                  setBasicProfile={setBasicProfile}
                />
              )}

              {/* Popup profile */}
              {showProfilePopup && (
                <PopupProfile
                  isOpen={showProfilePopup}
                  onClose={() => setShowProfilePopup(false)}
                  onComplete={handleProfileComplete}
                  basicProfile={basicProfile}
                  acceptNotification={acceptNotification}
                />
              )}

              {/* Popup subscription */}
              {(showSubscriptionPopup ||
                (!showProfilePopup &&
                  user.isUpdatedProfile &&
                  shouldShowSubscriptionPopup)) && (
                <div className="mx-auto w-full max-w-[1100px] px-6">
                  <PopupSubscription
                    onComplete={handleSubscriptionComplete}
                    onEnterCheckout={() => setIsInCheckoutStep(true)}
                    onExitCheckout={() => setIsInCheckoutStep(false)}
                    isCheckout={isInCheckoutStep}
                    setCheckout={setIsInCheckoutStep}
                  />
                </div>
              )}

              {/* Popup GenMe */}
              {showGenMePopup && !user.adminRole && (
                <PopupGenMe onClose={handleGenMeComplete} />
              )}
            </div>
          </div>
        )}
      </div>

      <LimitPopup
        isOpen={subscriptionLimitOpen}
        onClose={() => {
          setSubscriptionLimitOpen(false);
          setSubscriptionLimitPayload(null);
        }}
        title={subscriptionLimitPayload?.title}
      >
        {subscriptionLimitPayload?.children}
      </LimitPopup>
    </DashboardContext.Provider>
  );
};

export default DashboardLayout;
