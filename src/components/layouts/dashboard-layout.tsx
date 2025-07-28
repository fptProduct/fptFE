import { useState } from "react";
import { Outlet } from "react-router-dom";

import PopupGenMe from "@/components/app/popup-gen-me";
import PopupSubscription from "@/components/app/popup-subcription";

import { cn } from "@/lib/utils";

import PopupProfile from "../app/popup-profile";
import NavBar from "../modules/dashboard/_components/navbar";
import SideBar from "../modules/dashboard/_components/sidebar";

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
    <div className="min-h-screen">
      <SideBar isCollapsed={isCollapsed} />
      <NavBar onToggle={setIsCollapsed} isCollapsed={isCollapsed} />
      <main
        className={cn(
          "min-h-screen overflow-y-auto pt-[72px] transition-all duration-200",
          isCollapsed
            ? "ml-[var(--sidebar-collapsed-width)]"
            : "ml-[var(--sidebar-full-width)]",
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
            <div className="fixed inset-0 z-50 flex items-center justify-center">
              <div className="relative z-10 max-h-[99vh] overflow-y-auto overflow-x-hidden [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
                <PopupSubscription onComplete={handleSubscriptionComplete} />
              </div>
            </div>
          )}

          {showGenMePopup && <PopupGenMe onClose={handleGenMeComplete} />}
        </div>
      )}
    </div>
  );
};

export default DashboardLayout;
