import { useEffect, useState } from "react";

import { Loading } from "@/components/common/loading";
import Pagination from "@/components/common/pagination";
import { DateRangePicker } from "@/components/ui/date-range-picker";

import useHandleError from "@/hooks/use-handle-error";
import { UserActions } from "@/services/user/actions";
import {
  GetReferralCommissionRequest,
  ReferralCommissionItem,
} from "@/services/user/types";
import { toYearMonthDay } from "@/utils/format-date-time";

import ClientPaymentItem from "./client-payment-item";
import WalletCardMesClient from "./wallet-card-mes-client";

// const IN_PROGRESS_CLIENTS = [
//   {
//     avatar: "/assets/avatar.png",
//     name: "Kevin Estre",
//     birthday: "24/06/2025",
//     code: "GWC-846964968",
//     packagePayment: "Pack 10 / mois",
//     price: "25,00€",
//   },
//   {
//     avatar: "/assets/avatar.png",
//     name: "Kevin Estre",
//     birthday: "24/06/2025",
//     code: "GWC-846964968",
//     packagePayment: "Carte PVC 1 ex",
//     price: "25,00€",
//   },
// ];

// const HISTORY_CLIENTS = [
//   {
//     avatar: "/assets/avatar.png",
//     name: "Kevin Estre",
//     birthday: "24/06/2025",
//     code: "GWC-846964968",
//     packagePayment: "Pack 10 / mois",
//     price: "49,90€",
//   },
//   {
//     avatar: "/assets/avatar.png",
//     name: "Kevin Estre",
//     birthday: "24/06/2025",
//     code: "GWC-846964968",
//     packagePayment: "Carte PVC 1 ex",
//     price: "10,00€",
//   },
//   {
//     avatar: "/assets/avatar.png",
//     name: "Kevin Estre",
//     birthday: "24/06/2025",
//     code: "GWC-846964968",
//     packagePayment: "Pack 50 / an",
//     price: "849,50€",
//   },
//   {
//     avatar: "/assets/avatar.png",
//     name: "Kevin Estre",
//     birthday: "24/06/2025",
//     code: "GWC-846964968",
//     packagePayment: "Pack 2 / an",
//     price: "74,50€",
//   },
//   {
//     avatar: "/assets/avatar.png",
//     name: "Kevin Estre",
//     birthday: "24/06/2025",
//     code: "GWC-846964968",
//     packagePayment: "Pack 10 / mois",
//     price: "49,90€",
//   },
//   {
//     avatar: "/assets/avatar.png",
//     name: "Kevin Estre",
//     birthday: "24/06/2025",
//     code: "GWC-846964968",
//     packagePayment: "Carte PVC 20 ex",
//     price: "200,00€",
//   },
// ];

const fromDefault: string | undefined = undefined;

const toDefault: string | undefined = undefined;

const LIMIT = 6;

const MyPayment = () => {
  const handleError = useHandleError();

  const [selectedDateRange, setSelectedDateRange] = useState<{
    from: string | undefined;
    to: string | undefined;
  }>({
    from: fromDefault,
    to: toDefault,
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

  const [isLoadingReferralCommission, setIsLoadingReferralCommission] =
    useState(false);

  const handleDateRangeChange = (
    from: Date | undefined,
    to: Date | undefined,
  ) => {
    if (!from && !to) {
      setSelectedDateRange({ from: undefined, to: undefined });
      return;
    }
    if (from && to) {
      setSelectedDateRange({ from: from.toISOString(), to: to.toISOString() });
    }
  };

  useEffect(() => {
    const fetchReferralCommissionList = async () => {
      const dataRequest: GetReferralCommissionRequest = {
        limit: LIMIT,
        page: referralCommissionList.page,
        type: "COMMISSION",
        status: "FINISHED",
        from: selectedDateRange.from
          ? toYearMonthDay(selectedDateRange.from)
          : undefined,
        to: selectedDateRange.to
          ? toYearMonthDay(selectedDateRange.to)
          : undefined,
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

    fetchReferralCommissionList();
  }, [referralCommissionList.page, selectedDateRange]);

  return (
    <>
      {/* Wallet Card Mes Client */}
      <WalletCardMesClient />
      <h2 className="mb-[15px] text-base font-medium text-lavenderGray">
        En cours
      </h2>
      {/* <div className="mb-[30px] space-y-3">
        {IN_PROGRESS.data.map((item, index) => (
          <ClientPaymentItem
            key={index}
            referralCommission={item}
            type="inprogress"
          />
        ))}
      </div> */}
      <h2 className="text-base font-medium text-lavenderGray">Historique</h2>
      <div className="my-[15px] flex items-center justify-between">
        <DateRangePicker
          onUpdate={(values) => {
            handleDateRangeChange(values.range.from, values.range.to);
          }}
          initialDateFrom={fromDefault}
          initialDateTo={toDefault}
          align="start"
        />
        <p className="pr-4 text-end text-lg font-semibold text-Green">
          589,89€
        </p>
      </div>
      <div className="mb-16 space-y-3">
        {isLoadingReferralCommission && <Loading />}
        {!isLoadingReferralCommission &&
          referralCommissionList.data.length === 0 && (
            <p className="text-center text-sm font-medium text-lavenderGray">
              Aucun paiement en cours.
            </p>
          )}
        {referralCommissionList.data.map((item, index) => (
          <ClientPaymentItem
            key={index}
            referralCommission={item}
            type="history"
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
    </>
  );
};

export default MyPayment;
