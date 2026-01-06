import { useEffect, useMemo, useState } from "react";
import { Controller, useForm } from "react-hook-form";
import { useSearchParams } from "react-router-dom";
import debounce from "lodash/debounce";

import AppIcon from "@/components/app/app-icon";
import BaseInput from "@/components/common/base-input";
import { useDashboard } from "@/components/layouts/dashboard-layout";
import {
  DateRangePicker,
  getPresetDateRange,
} from "@/components/ui/date-range-picker";

import useHandleError from "@/hooks/use-handle-error";
import { cn } from "@/lib/utils";
import { SalesActions } from "@/services/sales/actions";
import { formatEuroIntl } from "@/utils/format-currency";
import { toDayMonthYear, toYearMonthDay } from "@/utils/format-date-time";
import getTransactionParentProduct from "@/utils/get-transaction-parent-product";

import ResellerCommissionExportButton from "./reseller-commission-export-button";
import TransactionTableData from "./transaction-table-data";

export interface ItemTransaction {
  id: string;
  accountHolder: string;
  clientId: string;
  accountId: string;
  userId: string;
  transactionId: string;
  product: string | number;
  commissionPaid: string;
  status: string;
  date: string;
}

const lastMonthRange = getPresetDateRange("lastMonth");
const fromDefault: Date | undefined = lastMonthRange.from;
const toDefault: Date | undefined = lastMonthRange.to;

const PAGE_SIZE = 100;

const Commission = () => {
  const { control } = useForm();
  const { isCollapsed } = useDashboard();
  const handleError = useHandleError();

  const getCurrentPage = () => {
    const pageNum = parseInt(searchParams.get("page") || "1", 10);
    return Math.max(1, pageNum);
  };

  const [openSearch, setOpenSearch] = useState(false);
  // const [selectedItems, setSelectedItems] = useState<string[]>([]);
  const [searchParams, setSearchParams] = useSearchParams();
  const [data, setData] = useState<ItemTransaction[]>([]);
  const [totalItems, setTotalItems] = useState(0);
  const [totalAmount, setTotalAmount] = useState<number>(0);
  const currentPage = getCurrentPage();
  const [selectedDateRange, setSelectedDateRange] = useState<{
    from: string | undefined;
    to: string | undefined;
  }>({
    from: lastMonthRange.from?.toISOString(),
    to: lastMonthRange.to?.toISOString(),
  });

  const [debouncedSearch, setDebouncedSearch] = useState<string>("");
  const [isLoading, setIsLoading] = useState(false);
  const [orderBy, setOrderBy] = useState<"asc" | "desc">("desc");

  const debouncedSearchHandler = useMemo(
    () =>
      debounce((value: string) => {
        setSearchParams({ page: "1" });
        setDebouncedSearch((value || "").trim());
      }, 400),
    [setSearchParams],
  );

  useEffect(() => {
    return () => {
      debouncedSearchHandler.cancel();
    };
  }, [debouncedSearchHandler]);

  // const isAllSelected = () => {
  //   return data.every((item) => selectedItems.includes(item.id));
  // };

  // const handleSelectAll = (checked: boolean) => {
  //   const currentPageIds = data.map((d) => d.id);
  //   if (checked) {
  //     setSelectedItems((prev) =>
  //       Array.from(new Set([...prev, ...currentPageIds])),
  //     );
  //   } else {
  //     setSelectedItems((prev) =>
  //       prev.filter((id) => !currentPageIds.includes(id)),
  //     );
  //   }
  // };

  // const handleSelectItem = (itemId: string, checked: boolean) => {
  //   if (checked) {
  //     setSelectedItems((prev) =>
  //       prev.includes(itemId) ? prev : [...prev, itemId],
  //     );
  //   } else {
  //     setSelectedItems((prev) => prev.filter((id) => id !== itemId));
  //   }
  // };

  const fetchSaleCommission = async (currentPage: number = 1) => {
    try {
      setIsLoading(true);
      const res = await SalesActions.GetSaleCommission({
        page: currentPage,
        limit: PAGE_SIZE,
        q: debouncedSearch,
        from: selectedDateRange.from
          ? toYearMonthDay(selectedDateRange.from)
          : undefined,
        to: selectedDateRange.to
          ? toYearMonthDay(selectedDateRange.to)
          : undefined,
        type: "COMMISSION",
        accountType: "R",
        sortBy: "createdAt",
        orderBy: orderBy,
      });
      const data = res.payload.data
        .filter((item) => item.transactionParent !== null)
        .map((item) => ({
          id: item._id,
          accountHolder: item.user.firstName + " " + item.user.lastName,
          clientId: item.transactionParent?.user?.userId || "",
          accountId: item.user.userId,
          userId: item.user._id,
          transactionId: item.transactionParent?.orderId || "",
          product: item.transactionParent
            ? getTransactionParentProduct(
                item.transactionParent,
                "dot",
                item.commissionType,
              )
            : "",
          commissionPaid:
            item.commissionType === "PVC"
              ? formatEuroIntl(
                  (item.transactionParent?.pvcProducts?.reduce(
                    (total, product) => total + product.quantity,
                    0,
                  ) || 0) * 10,
                )
              : formatEuroIntl(item.transactionParent?.amount || 0),
          status: item.status,
          date: toDayMonthYear(item.createdAt),
        }));
      setData(data);
      setTotalItems(res.payload.total);
      setTotalAmount(res.payload.totalAmount);
    } catch (error) {
      handleError(error);
    } finally {
      setIsLoading(false);
    }
  };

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
    fetchSaleCommission(currentPage);
  }, [currentPage, PAGE_SIZE, debouncedSearch, selectedDateRange, orderBy]);

  return (
    <div className="bg-black pb-[0.5px] md:pb-0">
      <div
        className={cn(
          "fixed left-0 right-0 top-[144px] z-30 md:top-[72px]",
          isCollapsed
            ? "lg:ml-[calc(var(--sidebar-collapsed-width)+5px)]"
            : "lg:ml-[var(--sidebar-full-width)]",
        )}
      >
        <div className="flex items-center justify-between border bg-blackViolet p-3">
          <div className="flex h-[33px] gap-3">
            <div
              className="block cursor-pointer md:hidden"
              onClick={() => setOpenSearch(true)}
            >
              <Controller
                control={control}
                name="search"
                render={({ field }) => (
                  <BaseInput
                    {...field}
                    className={cn(
                      openSearch
                        ? "h-[33px] w-[200px] transition-all duration-300 ease-in-out"
                        : "size-[33px] rounded-xl",
                    )}
                    classNameInput={cn(
                      openSearch
                        ? "cursor-text"
                        : "flex justify-center gap-[10px] p-0 cursor-pointer",
                    )}
                    classNameIcon={cn(
                      openSearch ? "" : "top-[17px] right-[7px]",
                    )}
                    placeholder={openSearch ? "Rechercher" : ""}
                    onChange={(e) => {
                      field.onChange(e);
                      debouncedSearchHandler(e.target.value);
                    }}
                    icon={
                      <AppIcon
                        src="/assets/search-icon.svg#id"
                        width={18}
                        height={18}
                      />
                    }
                  />
                )}
              />
            </div>
            <div className="hidden md:block">
              <Controller
                control={control}
                name="search"
                render={({ field }) => (
                  <BaseInput
                    {...field}
                    className="h-full w-[225px]"
                    placeholder="Rechercher"
                    onChange={(e) => {
                      field.onChange(e);
                      debouncedSearchHandler(e.target.value);
                    }}
                    icon={
                      <AppIcon
                        src="/assets/search-icon.svg#id"
                        width={18}
                        height={18}
                      />
                    }
                  />
                )}
              />
            </div>

            <DateRangePicker
              onUpdate={(values) => {
                handleDateRangeChange(values.range.from, values.range.to);
                setSearchParams({ page: "1" });
              }}
              initialDateFrom={fromDefault}
              initialDateTo={toDefault}
              align="start"
            />
          </div>
          <ResellerCommissionExportButton />
        </div>
      </div>

      <div
        className={cn(
          "mb-[64px] mt-[130px] bg-blackViolet md:mt-[58px] lg:mb-0",
        )}
      >
        <TransactionTableData
          // selectedItems={selectedItems}
          // onSelectItem={handleSelectItem}
          currentPage={currentPage}
          pageSize={PAGE_SIZE}
          totalItems={totalItems}
          data={data}
          setSearchParams={setSearchParams}
          // handleSelectAll={handleSelectAll}
          // isAllSelected={isAllSelected}
          // fetchSaleCommission={fetchSaleCommission}
          isLoading={isLoading}
          orderBy={orderBy}
          setOrderBy={setOrderBy}
          totalAmount={totalAmount}
        />
      </div>
    </div>
  );
};

export default Commission;
