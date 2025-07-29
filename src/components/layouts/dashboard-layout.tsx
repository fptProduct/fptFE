import { createContext, useContext, useState } from "react";
import { Outlet } from "react-router-dom";

import PopupGenMe from "@/components/app/popup-gen-me";
import PopupSubscription from "@/components/app/popup-subcription";

import { cn } from "@/lib/utils";

import PopupProfile from "../app/popup-profile";
import SideBar from "../modules/dashboard/_components/sidebar";
import SidebarIphone from "../modules/dashboard/_components/sidebar-mobile";

interface DashboardContextType {
  isCollapsed: boolean;
  setIsCollapsed: (collapsed: boolean) => void;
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
  const [isCollapsed, setIsCollapsed] = useState(false);
  const [showProfilePopup, setShowProfilePopup] = useState(true);
  const [showSubscriptionPopup, setShowSubscriptionPopup] = useState(false);
  const [showGenMePopup, setShowGenMePopup] = useState(false);
  const [isComplete, setIsComplete] = useState(false);

  const check = localStorage.getItem("check");
  const checkValue = check ? JSON.parse(check) : false;

  const handleProfileComplete = () => {
    setShowProfilePopup(false);
    setShowSubscriptionPopup(true);
  };

  const handleSubscriptionComplete = () => {
    setShowGenMePopup(true);
    setShowSubscriptionPopup(false);
  };

  const handleGenMeComplete = () => {
    setIsComplete(true);
  };

  return (
    <DashboardContext.Provider value={{ isCollapsed, setIsCollapsed }}>
      <div className="min-h-screen">
        <div className="hidden lg:block">
          <SideBar isCollapsed={isCollapsed} />
        </div>
        <SidebarIphone />

        <main
          className={cn(
            "dashboard-gradient min-h-screen overflow-y-auto transition-all duration-200",
            isCollapsed
              ? "lg:ml-[var(--sidebar-collapsed-width)]"
              : "lg:ml-[var(--sidebar-full-width)]",
          )}
        >
          <div className="">
            <Outlet />
          </div>
        </main>
        {!isComplete && checkValue && (
          <div className="absolute inset-0 z-40 bg-black">
            <PopupProfile
              isOpen={showProfilePopup}
              onClose={() => setShowProfilePopup(false)}
              onComplete={handleProfileComplete}
            />

            {showSubscriptionPopup && (
              <div className="fixed inset-0 z-50 flex items-center justify-center bg-black">
                <div className="relative z-10 max-h-[99vh] overflow-y-auto overflow-x-hidden [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
                  <PopupSubscription onComplete={handleSubscriptionComplete} />
                </div>
              </div>
            )}

            {showGenMePopup && <PopupGenMe onClose={handleGenMeComplete} />}
          </div>
        )}
      </div>
    </DashboardContext.Provider>
  );
};

export default DashboardLayout;
