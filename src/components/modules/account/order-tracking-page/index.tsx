import { useEffect, useMemo, useState } from "react";
import { Controller, useForm } from "react-hook-form";
import { useSearchParams } from "react-router-dom";
import debounce from "lodash/debounce";

import AppIcon from "@/components/app/app-icon";
import BaseInput from "@/components/common/base-input";
import {
  DateRangePicker,
  getPresetDateRange,
} from "@/components/ui/date-range-picker";

import useHandleError from "@/hooks/use-handle-error";
import { cn } from "@/lib/utils";
import { TransactionActions } from "@/services/transaction/actions";
import { formatEuroIntl } from "@/utils/format-currency";
import { toDayMonthYear, toYearMonthDay } from "@/utils/format-date-time";

import TableData from "./table-data";

export interface Item {
  id: string;
  date: string;
  payment: string;
  order: string;
  article: number;
  status: string;
  amount: string;
}

const lastMonthRange = getPresetDateRange("lastMonth");
const fromDefault: Date | undefined = lastMonthRange.from;
const toDefault: Date | undefined = lastMonthRange.to;

const PAGE_SIZE = 20;

const OrderTracking = () => {
  const { control } = useForm();
  const handleError = useHandleError();

  const getCurrentPage = () => {
    const pageNum = parseInt(searchParams.get("page") || "1", 10);
    return Math.max(1, pageNum);
  };

  const [openSearch, setOpenSearch] = useState(false);
  const [searchParams, setSearchParams] = useSearchParams();
  const [data, setData] = useState<Item[]>([]);
  const [totalItems, setTotalItems] = useState(0);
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

  const fetchTransactionList = async (currentPage: number = 1) => {
    try {
      setIsLoading(true);
      const res = await TransactionActions.GetTransactionList({
        page: currentPage,
        limit: PAGE_SIZE,
        q: debouncedSearch,
        from: selectedDateRange.from
          ? toYearMonthDay(selectedDateRange.from)
          : undefined,
        to: selectedDateRange.to
          ? toYearMonthDay(selectedDateRange.to)
          : undefined,
        type: "PVC_CARD",
        sortBy: "createdAt",
        orderBy: orderBy,
      });
      const data = res.payload.data.map((item) => ({
        id: item.orderId,
        date: toDayMonthYear(item.createdAt),
        payment: item.status,
        order: "Carte PVC",
        article: item.pvcProducts.reduce(
          (total, product) => total + product.quantity,
          0,
        ),
        status: item.status,
        amount: formatEuroIntl(item.amount),
      }));
      setData(data);
      setTotalItems(res.payload.total);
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
    fetchTransactionList(currentPage);
  }, [currentPage, debouncedSearch, selectedDateRange, orderBy]);

  return (
    <div className="absolute left-0 right-0 mt-8 bg-blackViolet md:static lg:mt-0 lg:h-screen">
      <div
        className={cn(
          "custom-border sticky top-0 z-20 flex h-[72px] items-center gap-[10px] border-b bg-shadowGrape px-3 transition-all duration-200",
        )}
      >
        <div className="flex w-full items-center justify-between">
          <p className="text-lg font-semibold">Suivie de commande</p>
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
        </div>
      </div>

      <div
        className={cn(
          "mb-[65px] bg-blackViolet lg:mb-0",
          data.length === 20 && "pb-0 md:pb-[63px] lg:pb-0",
        )}
      >
        <TableData
          currentPage={currentPage}
          pageSize={PAGE_SIZE}
          totalItems={totalItems}
          data={data}
          setSearchParams={setSearchParams}
          isLoading={isLoading}
          orderBy={orderBy}
          setOrderBy={setOrderBy}
        />
      </div>
    </div>
  );
};

export default OrderTracking;
