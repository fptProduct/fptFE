import { useEffect, useState } from "react";

import AppIcon from "@/components/app/app-icon";
import CommonButton from "@/components/common/button";
import { useDashboard } from "@/components/layouts/dashboard-layout";

import useHandleError from "@/hooks/use-handle-error";
import { UserActions } from "@/services/user/actions";
import { useUserStores } from "@/services/user/stores";
import { InProgressCommissionForSaleRequest } from "@/services/user/types";
import { handleCopyReferralLink } from "@/utils/copy-referral-link";

import UnauthorizedPage from "../../unauthorized-page";
import ButtonNavigate from "../_components/button-navigate";
import NavBar from "../_components/navbar";

import MyPayment from "./my-payment";
import TrialPeriod from "./trial-period";
import WalletCardMesClient from "./wallet-card-mes-client";

type TabType = "trial" | "payment";

const tabs = [
  { id: "trial" as TabType, label: "Période d'essai" },
  { id: "payment" as TabType, label: "Mes paiements" },
];

const URL_REFERRAL = window.location.origin;
const LIMIT = 6;

const MesClients = () => {
  const { isCollapsed, setIsCollapsed } = useDashboard();
  const user = useUserStores((state) => state.user!);
  const handleError = useHandleError();

  const [activeTab, setActiveTab] = useState<TabType>("trial");

  const [totalAmountInProgressCommission, setTotalAmountInProgressCommission] =
    useState(0);

  const handleTabChange = (tab: TabType) => {
    setActiveTab(tab);
  };

  useEffect(() => {
    const fetchInProgressCommissionList = async () => {
      const dataRequest: InProgressCommissionForSaleRequest = {
        limit: LIMIT,
        page: 1,
      };
      try {
        const res =
          await UserActions.GetInProgressCommissionForSale(dataRequest);
        setTotalAmountInProgressCommission(res.payload.totalAmount);
      } catch (error: any) {
        handleError(error);
      }
    };

    if (user.userType === "R") {
      fetchInProgressCommissionList();
    }
  }, [user.userType]);

  if (user.userType === "C") {
    return <UnauthorizedPage />;
  }

  return (
    <>
      {/* Navbar */}
      <NavBar onToggle={setIsCollapsed} isCollapsed={isCollapsed}>
        <div className="flex w-full items-center justify-between">
          <p className="text-lg font-semibold">Mes clients</p>
        </div>
      </NavBar>
      {/* Main Content */}
      <div className="mx-auto mb-[45px] max-w-[393px] px-4 py-8 md:max-w-[560px] md:px-0 lg:mb-0">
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
        <WalletCardMesClient
          totalAmountInProgressCommission={totalAmountInProgressCommission}
        />

        <div className="card-border-5 mb-[30px] rounded-[22px] bg-glassWhite p-3">
          <p className="text-base font-medium">Mon lien à partager</p>
          <div className="mt-3 flex items-center gap-[10px]">
            <div className="input-border input-gradient flex h-[35px] flex-1 items-center justify-between rounded-xl border px-3 py-2">
              <p className="line-clamp-1 flex-1 break-all text-sm font-medium">
                {`${URL_REFERRAL}/dashboard?referralCode=${user!.referralCode}`}
              </p>
              <div className="cursor-pointer" onClick={handleCopyReferralLink}>
                <AppIcon
                  src="/assets/copy-icon.svg#id"
                  width={18}
                  height={18}
                />
              </div>
            </div>
            <CommonButton onClick={handleCopyReferralLink} variant="secondary">
              <img src="/assets/link-icon.svg" alt="link" />
              <p className="text-base font-normal">Inviter</p>
            </CommonButton>
          </div>
        </div>
        {activeTab === "trial" ? <TrialPeriod /> : <MyPayment />}
      </div>
    </>
  );
};

export default MesClients;
