import { useEffect, useState } from "react";

import { Loading } from "@/components/common/loading";
import Pagination from "@/components/common/pagination";
import {
  DateRangePicker,
  getPresetDateRange,
} from "@/components/ui/date-range-picker";

import useHandleError from "@/hooks/use-handle-error";
import { UserActions } from "@/services/user/actions";
import { useUserStores } from "@/services/user/stores";
import {
  GetReferralCommissionRequest,
  InProgressCommissionForSaleItem,
  ReferralCommissionItem,
} from "@/services/user/types";
import { formatEuroIntl } from "@/utils/format-currency";
import { toDayMonthYear, toYearMonthDay } from "@/utils/format-date-time";
import getTransactionCommission from "@/utils/get-transaction-commissions";
import getTransactionParentProduct from "@/utils/get-transaction-parent-product";

import ClientPaymentItem from "./client-payment-item";

const lastMonthRange = getPresetDateRange("lastMonth");
const fromDefault: Date | undefined = lastMonthRange.from;
const toDefault: Date | undefined = lastMonthRange.to;

const LIMIT = 6;

interface MyPaymentProps {
  inProgressCommissionList: {
    data: InProgressCommissionForSaleItem[];
    page: number;
    totalPages: number;
  };
  setInProgressCommissionList: React.Dispatch<
    React.SetStateAction<{
      data: InProgressCommissionForSaleItem[];
      page: number;
      totalPages: number;
    }>
  >;
  isLoadingInProgressCommission: boolean;
}

const MyPayment = ({
  inProgressCommissionList,
  setInProgressCommissionList,
  isLoadingInProgressCommission,
}: MyPaymentProps) => {
  const handleError = useHandleError();

  const user = useUserStores((state) => state.user!);

  const [selectedDateRange, setSelectedDateRange] = useState<{
    from: string | undefined;
    to: string | undefined;
  }>({
    from: lastMonthRange.from?.toISOString(),
    to: lastMonthRange.to?.toISOString(),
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

  const [totalAmountReferralCommission, setTotalAmountReferralCommission] =
    useState(0);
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
        setTotalAmountReferralCommission(res.payload.totalAmount);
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
      <h2 className="mb-[15px] text-base font-medium text-lavenderGray">
        En cours
      </h2>
      {isLoadingInProgressCommission && <Loading />}
      {!isLoadingInProgressCommission &&
        inProgressCommissionList.data.length === 0 && (
          <p className="mb-[30px] text-center text-sm font-medium text-lavenderGray">
            Aucun paiement en cours.
          </p>
        )}
      <div className="mb-[30px] space-y-3">
        {inProgressCommissionList.data.map((item, index) => (
          <ClientPaymentItem
            key={index}
            name={item.user.firstName + " " + item.user.lastName}
            date={toDayMonthYear(item.createdAt)}
            userId={item.user.userId}
            packagePayment={getTransactionParentProduct(item, "slash")}
            price={
              formatEuroIntl(
                getTransactionCommission(user.userType, item) || 0,
              ) || "0"
            }
            type="inprogress"
          />
        ))}
      </div>
      {/* pagination */}
      {inProgressCommissionList.totalPages > 1 && (
        <div className="mt-3 flex justify-center">
          <Pagination
            currentPage={inProgressCommissionList.page}
            totalPages={inProgressCommissionList.totalPages}
            onPageChange={(p) =>
              setInProgressCommissionList((prev) => ({ ...prev, page: p }))
            }
          />
        </div>
      )}

      <h2 className="text-base font-medium text-lavenderGray">Historique</h2>
      <div className="my-[15px] flex flex-col items-start justify-between lg:flex-row lg:items-center">
        <DateRangePicker
          onUpdate={(values) => {
            handleDateRangeChange(values.range.from, values.range.to);
          }}
          initialDateFrom={fromDefault}
          initialDateTo={toDefault}
          align="start"
          isDisplayDatePicker
        />
        <p className="self-end pr-4 text-end text-lg font-semibold text-Green lg:self-center">
          {formatEuroIntl(totalAmountReferralCommission)}€
        </p>
      </div>
      <div className="mb-[30px] space-y-3">
        {isLoadingReferralCommission && <Loading />}
        {!isLoadingReferralCommission &&
          referralCommissionList.data.length === 0 && (
            <p className="text-center text-sm font-medium text-lavenderGray">
              Aucun paiement historique.
            </p>
          )}
        {referralCommissionList.data.map((item, index) => (
          <ClientPaymentItem
            key={index}
            name={
              item.transactionParent.user.firstName +
              " " +
              item.transactionParent.user.lastName
            }
            date={toDayMonthYear(item.createdAt)}
            userId={item.transactionParent.user.userId}
            packagePayment={getTransactionParentProduct(
              item.transactionParent,
              "slash",
              item.commissionType,
            )}
            price={
              formatEuroIntl(
                getTransactionCommission(
                  user.userType,
                  item.transactionParent,
                ) || 0,
              ) || "0"
            }
            type="history"
          />
        ))}
      </div>
      {/* pagination */}
      {referralCommissionList.totalPages > 1 && (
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
