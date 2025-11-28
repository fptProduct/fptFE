import { useEffect, useState } from "react";

import AppIcon from "@/components/app/app-icon";
import CommonButton from "@/components/common/button";
import { Loading } from "@/components/common/loading";
import Pagination from "@/components/common/pagination";
import { useDashboard } from "@/components/layouts/dashboard-layout";

import useHandleError from "@/hooks/use-handle-error";
import { UserActions } from "@/services/user/actions";
import { useUserStores } from "@/services/user/stores";
import {
  GetReferralCommissionRequest,
  GetReferralRequest,
  ReferralCommissionItem,
  ReferralItem,
} from "@/services/user/types";
import { handleCopyReferralLink } from "@/utils/copy-referral-link";
import { formatEuroIntl } from "@/utils/format-currency";
import { convertDateFormat } from "@/utils/format-date-time";

import UnauthorizedPage from "../../unauthorized-page";
// import PushTestPage from "../../push-test";
import NavBar from "../_components/navbar";

import Historical from "./historical";
import InProgress from "./in-progress";
import ReferralCard from "./referral-card";
import WalletCard from "./wallet-card";

export interface SponsorshipProps {
  name: string;
  status: string;
}
export interface HistoricalProps {
  name: string;
  daytime: string;
  price: string;
}

const LIMIT = 6;

const Sponsorship = () => {
  const { isCollapsed, setIsCollapsed } = useDashboard();
  const handleError = useHandleError();
  const user = useUserStores((state) => state.user!);

  const [referralList, setReferralList] = useState<{
    data: ReferralItem[];
    page: number;
    totalPages: number;
  }>({
    data: [],
    page: 1,
    totalPages: 0,
  });

  const [referralCommissionList, setReferralCommissionList] = useState<{
    data: ReferralCommissionItem[];
    page: number;
    totalPages: number;
  }>({
    data: [],
    page: 1,
    totalPages: 0,
  });

  const [isLoadingReferral, setIsLoadingReferral] = useState(false);
  const [isLoadingReferralCommission, setIsLoadingReferralCommission] =
    useState(false);

  const fetchReferralCommissionList = async () => {
    const dataRequest: GetReferralCommissionRequest = {
      limit: LIMIT,
      page: referralCommissionList.page,
      type: "COMMISSION,WITHDRAW",
      status: "FINISHED",
    };
    try {
      setIsLoadingReferralCommission(true);
      const res = await UserActions.GetReferralCommission(dataRequest);
      setReferralCommissionList((prev) => ({
        ...prev,
        data: res.payload.data,
        totalPages: Math.ceil(res.payload.total / LIMIT),
      }));
    } catch (error: any) {
      handleError(error);
    } finally {
      setIsLoadingReferralCommission(false);
    }
  };

  useEffect(() => {
    const fetchReferralList = async () => {
      const dataRequest: GetReferralRequest = {
        limit: LIMIT,
        page: referralList.page,
      };
      try {
        setIsLoadingReferral(true);
        const res = await UserActions.GetReferrals(dataRequest);
        setReferralList((prev) => ({
          ...prev,
          data: res.payload.data,
          totalPages: Math.ceil(res.payload.total / LIMIT),
        }));
      } catch (error: any) {
        handleError(error);
      } finally {
        setIsLoadingReferral(false);
      }
    };

    if (user.userType === "C") {
      fetchReferralList();
    }
  }, [referralList.page, user.userType]);

  useEffect(() => {
    if (user.userType === "C") {
      fetchReferralCommissionList();
    }
  }, [referralCommissionList.page, user.userType]);

  if (user.userType === "R") {
    return <UnauthorizedPage />;
  }

  return (
    <>
      <NavBar onToggle={setIsCollapsed} isCollapsed={isCollapsed}>
        <div className="flex w-full items-center justify-between">
          <p className="text-lg font-semibold">Parrainage</p>
          <CommonButton variant="primary" onClick={handleCopyReferralLink}>
            <div className="text-white">
              <AppIcon
                src="/assets/add-user-icon.svg#id"
                width={18}
                height={18}
              />
            </div>
            Parrainer
          </CommonButton>
        </div>
      </NavBar>
      <div className="mx-auto max-w-[393px] px-4 py-8 md:max-w-[560px] md:px-0">
        <div>
          <h2 className="text-xl font-semibold text-white">Parrainage</h2>
          <p className="text-sm font-medium text-lavenderGray">
            Gérer vos parrainages et votre cagnotte
          </p>
          {/* <PushTestPage /> */}
        </div>

        <WalletCard fetchReferralCommissionList={fetchReferralCommissionList} />

        <ReferralCard />

        <div className="mb-[30px]">
          <h2 className="mb-[15px] text-base font-medium text-lavenderGray">
            En cours
          </h2>
          <div className="flex flex-col gap-3">
            {/* In Progress Sponsorships */}
            {isLoadingReferral && <Loading />}
            {!isLoadingReferral && referralList.data.length === 0 && (
              <p className="text-center text-sm font-medium text-lavenderGray">
                Aucun parrainage en cours.
              </p>
            )}
            {referralList.data.map((item) => (
              <InProgress
                key={item._id}
                name={item.email}
                isMembership={item.membership}
              />
            ))}
          </div>

          {/* pagination */}
          {referralList.totalPages > 0 && (
            <div className="mt-3 flex justify-center">
              <Pagination
                currentPage={referralList.page}
                totalPages={referralList.totalPages}
                onPageChange={(p) =>
                  setReferralList((prev) => ({ ...prev, page: p }))
                }
              />
            </div>
          )}
        </div>

        <div className="mb-[60px] lg:mb-0">
          <h2 className="mb-[15px] text-base font-medium text-lavenderGray">
            Historique
          </h2>
          <div className="flex flex-col gap-3">
            {isLoadingReferralCommission && <Loading />}
            {!isLoadingReferralCommission &&
              referralCommissionList.data.length === 0 && (
                <p className="text-center text-sm font-medium text-lavenderGray">
                  Aucun parrainage historique.
                </p>
              )}
            {referralCommissionList.data.map((item) => (
              <Historical
                key={item._id}
                name={
                  item.type === "COMMISSION"
                    ? `${item.transactionParent.user.firstName} ${item.transactionParent.user.lastName}`
                    : `${item.user.firstName} ${item.user.lastName}`
                }
                daytime={convertDateFormat(item.createdAt)}
                price={formatEuroIntl(item.amount)}
                type={item.type}
              />
            ))}
          </div>

          {/* pagination */}
          {referralCommissionList.totalPages > 0 && (
            <div className="mt-3 flex justify-center">
              <Pagination
                currentPage={referralCommissionList.page}
                totalPages={referralCommissionList.totalPages}
                onPageChange={(p) =>
                  setReferralCommissionList((prev) => ({ ...prev, page: p }))
                }
              />
            </div>
          )}
        </div>
      </div>
    </>
  );
};

export default Sponsorship;
