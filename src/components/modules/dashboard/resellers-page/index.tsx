import { useRef, useState } from "react";
import { useNavigate } from "react-router-dom";

import AppIcon from "@/components/app/app-icon";
import CommonButton from "@/components/common/button";
import { useDashboard } from "@/components/layouts/dashboard-layout";

import useLockScroll from "@/hooks/use-lock-scroll";
import { cn } from "@/lib/utils";
import { RouteNames } from "@/services/app/route-names";
import { useUserStores } from "@/services/user/stores";

import UnauthorizedPage from "../../unauthorized-page";
import ButtonNavigate from "../_components/button-navigate";
import NavBar from "../_components/navbar";

import AddAccountPopup from "./add-account-popup";
import Commission from "./commission";
import Resellers, { ResellersRef } from "./resellers";

export type TabType = "resellers" | "commission" | "historical";

const tabs = [
  { id: "resellers" as TabType, label: "Mes revendeurs" },
  { id: "commission" as TabType, label: "Commission" },
  // { id: "historical" as TabType, label: "Historique" },
];

const ResellersPage = () => {
  const { isCollapsed, setIsCollapsed } = useDashboard();
  const queryParams = new URLSearchParams(location.search);
  const navigate = useNavigate();
  const user = useUserStores((state) => state.user!);

  const initialTab = (queryParams.get("tab") as TabType) || tabs[0].id;
  const [activeTab, setActiveTab] = useState<TabType>(initialTab);
  const [isAddAccountPopupOpen, setIsAddAccountPopupOpen] = useState(false);
  const resellersRef = useRef<ResellersRef>(null);

  useLockScroll(isAddAccountPopupOpen);

  const handleTabChange = (tab: TabType) => {
    const queryParams = new URLSearchParams(location.search);
    queryParams.set("tab", tab);
    navigate(`${RouteNames.Resellers}?${queryParams.toString()}`, {
      replace: true,
    });
    setActiveTab(tab);
  };

  const handleRefreshResellers = () => {
    resellersRef.current?.refreshData();
  };

  const renderContent = () => {
    switch (activeTab) {
      case "resellers":
        return <Resellers ref={resellersRef} />;
      case "commission": {
        return <Commission />;
      }
      default:
        return null;
    }
  };

  if (!user.adminRole) {
    return <UnauthorizedPage />;
  }

  return (
    <div className="bg-black">
      <NavBar onToggle={setIsCollapsed} isCollapsed={isCollapsed}>
        <div className="flex w-full items-center justify-between">
          <p className="flex-1 text-lg font-semibold">Revendeurs</p>

          <div className="hidden flex-1 justify-center md:flex">
            <div className="filter-blur w-max bg-almostTransparentWhite">
              <div className="mx-auto flex h-[42px] w-max items-center gap-1 rounded-full border border-lightGray bg-deepPurple p-1">
                {tabs.map((tab) => (
                  <ButtonNavigate
                    key={tab.id}
                    onClick={() => handleTabChange(tab.id)}
                    isActive={activeTab === tab.id}
                    className="h-[34px] border text-boderSidebar"
                  >
                    {tab.label}
                  </ButtonNavigate>
                ))}
              </div>
            </div>
          </div>

          <div className="flex flex-1 justify-end">
            <CommonButton onClick={() => setIsAddAccountPopupOpen(true)}>
              <AppIcon src="/assets/user-icon.svg#id" width={18} height={18} />
              <span className="hidden text-base md:block">Créer un compte</span>
              <span className="text-base md:hidden">Créer</span>
            </CommonButton>
          </div>
        </div>
      </NavBar>

      <div
        className={cn(
          "fixed left-0 right-0 top-[72px] z-30 flex h-[72px] items-center justify-center border bg-black md:hidden",
          isCollapsed
            ? "lg:ml-[calc(var(--sidebar-collapsed-width)-2px)]"
            : "lg:ml-[var(--sidebar-full-width)]",
        )}
      >
        <div className="filter-blur w-max bg-almostTransparentWhite">
          <div className="mx-auto flex h-[42px] w-max items-center gap-1 rounded-full border border-lightGray bg-deepPurple p-1">
            {tabs.map((tab) => (
              <ButtonNavigate
                key={tab.id}
                onClick={() => handleTabChange(tab.id)}
                isActive={activeTab === tab.id}
                className="h-[34px] border text-boderSidebar"
              >
                {tab.label}
              </ButtonNavigate>
            ))}
          </div>
        </div>
      </div>

      {renderContent()}
      {isAddAccountPopupOpen && (
        <AddAccountPopup
          onClose={() => setIsAddAccountPopupOpen(false)}
          setActiveTab={setActiveTab}
          onSuccess={handleRefreshResellers}
        />
      )}
    </div>
  );
};

export default ResellersPage;
