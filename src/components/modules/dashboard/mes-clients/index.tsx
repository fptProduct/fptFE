import { useEffect, useState } from "react";
import toast from "react-hot-toast";

import CommonButton from "@/components/common/button";
import { useDashboard } from "@/components/layouts/dashboard-layout";

import useHandleError from "@/hooks/use-handle-error";
import { UserActions } from "@/services/user/actions";
import { useUserStores } from "@/services/user/stores";
import {
  InProgressCommissionForSaleItem,
  InProgressCommissionForSaleRequest,
} from "@/services/user/types";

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
  const [inProgressCommissionList, setInProgressCommissionList] = useState<{
    data: InProgressCommissionForSaleItem[];
    page: number;
    totalPages: number;
  }>({
    data: [],
    page: 1,
    totalPages: 0,
  });

  const [totalAmountInProgressCommission, setTotalAmountInProgressCommission] =
    useState(0);
  const [isLoadingInProgressCommission, setIsLoadingInProgressCommission] =
    useState(false);

  const handleTabChange = (tab: TabType) => {
    setActiveTab(tab);
  };

  useEffect(() => {
    const fetchInProgressCommissionList = async () => {
      const dataRequest: InProgressCommissionForSaleRequest = {
        limit: LIMIT,
        page: inProgressCommissionList.page,
      };
      try {
        setIsLoadingInProgressCommission(true);
        const res =
          await UserActions.GetInProgressCommissionForSale(dataRequest);
        setInProgressCommissionList((prev) => ({
          ...prev,
          data: res.payload.data,
          totalPages: Math.ceil(res.payload.total / LIMIT),
        }));
        setTotalAmountInProgressCommission(res.payload.totalAmount);
      } catch (error: any) {
        handleError(error);
      } finally {
        setIsLoadingInProgressCommission(false);
      }
    };

    if (user.userType === "R") {
      fetchInProgressCommissionList();
    }
  }, [inProgressCommissionList.page, user.userType]);

  if (user.userType === "C") {
    return <UnauthorizedPage />;
  }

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
                `${URL_REFERRAL}/dashboard?referralCode=${user.referralCode}`,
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
        {activeTab === "trial" ? (
          <TrialPeriod />
        ) : (
          <MyPayment
            inProgressCommissionList={inProgressCommissionList}
            setInProgressCommissionList={setInProgressCommissionList}
            isLoadingInProgressCommission={isLoadingInProgressCommission}
          />
        )}
      </div>
    </>
  );
};

export default MesClients;
