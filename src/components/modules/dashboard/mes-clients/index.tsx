import { useState } from "react";
import toast from "react-hot-toast";

import CommonButton from "@/components/common/button";
import { useDashboard } from "@/components/layouts/dashboard-layout";

import { useUserStores } from "@/services/user/stores";

import ButtonNavigate from "../_components/button-navigate";
import NavBar from "../_components/navbar";

import MyPayment from "./my-payment";
import TrialPeriod from "./trial-period";

type TabType = "trial" | "payment";

const tabs = [
  { id: "trial" as TabType, label: "Période d'essai" },
  { id: "payment" as TabType, label: "Mes paiements" },
];

const URL_REFERRAL = window.location.origin;

const MesClients = () => {
  const { isCollapsed, setIsCollapsed } = useDashboard();
  const { user } = useUserStores.getState();

  const [activeTab, setActiveTab] = useState<TabType>("trial");

  const handleTabChange = (tab: TabType) => {
    setActiveTab(tab);
  };

  return (
    <>
      {/* Navbar */}
      <NavBar onToggle={setIsCollapsed} isCollapsed={isCollapsed}>
        <div className="flex w-full items-center justify-between">
          <p className="text-lg font-semibold">Mes clients</p>
          <CommonButton
            variant="primary"
            onClick={() => {
              navigator.clipboard.writeText(
                `${URL_REFERRAL}/dashboard?referralCode=${user!.referralCode}`,
              );
              toast.success("Lien copié");
            }}
          >
            <div className="text-white">
              <img src="/assets/link-icon.svg" alt="link" />
            </div>
            Lien d'affiliation
          </CommonButton>
        </div>
      </NavBar>
      {/* Main Content */}
      <div className="mx-auto max-w-[393px] px-4 py-8 md:max-w-[560px] md:px-0">
        {/* Button Navigate */}
        <div className="mx-auto flex h-[42px] w-[295px] items-center rounded-full border-2 border-lightGray p-1">
          {tabs.map((tab) => (
            <ButtonNavigate
              key={tab.id}
              onClick={() => handleTabChange(tab.id)}
              isActive={activeTab === tab.id}
              className="h-[34px] w-full"
            >
              {tab.label}
            </ButtonNavigate>
          ))}
        </div>
        {activeTab === "trial" ? <TrialPeriod /> : <MyPayment />}
      </div>
    </>
  );
};

export default MesClients;
