import {
  forwardRef,
  useEffect,
  useImperativeHandle,
  useMemo,
  useState,
} from "react";
import { Controller, useForm } from "react-hook-form";
import toast from "react-hot-toast";
import { useSearchParams } from "react-router-dom";
import debounce from "lodash/debounce";

import AppIcon from "@/components/app/app-icon";
import BaseInput from "@/components/common/base-input";
import DeleteCard from "@/components/common/delete-card";
import Overlay from "@/components/common/overlay";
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

import ButtonAction from "../_components/button-action";

import ResellerExportButton from "./reseller-export-button";
import TableData from "./table-data";

export interface ItemResellers {
  id: string;
  accountHolder: string;
  accountId: string;
  activeCustomers: number;
  trialVersion: number;
  cardPVC: number;
  commissionPaid: string;
  commissionCollected: string;
  date: string;
}

const lastMonthRange = getPresetDateRange("lastMonth");
const fromDefault: Date | undefined = lastMonthRange.from;
const toDefault: Date | undefined = lastMonthRange.to;

const PAGE_SIZE = 100;

export interface ResellersRef {
  refreshData: () => void;
}

const Resellers = forwardRef<ResellersRef>((_, ref) => {
  const { control } = useForm();
  const { isCollapsed } = useDashboard();
  const handleError = useHandleError();

  const getCurrentPage = () => {
    const pageNum = parseInt(searchParams.get("page") || "1", 10);
    return Math.max(1, pageNum);
  };

  const [openSearch, setOpenSearch] = useState(false);
  const [selectedItems, setSelectedItems] = useState<string[]>([]);
  const [searchParams, setSearchParams] = useSearchParams();
  const [data, setData] = useState<ItemResellers[]>([]);
  const [totalItems, setTotalItems] = useState(0);
  const currentPage = getCurrentPage();
  const [isOpenBlockCard, setIsOpenBlockCard] = useState(false);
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

  const isAllSelected = () => {
    return data.every((item) => selectedItems.includes(item.id));
  };

  const handleSelectAll = (checked: boolean) => {
    const currentPageIds = data.map((d) => d.id);
    if (checked) {
      setSelectedItems((prev) =>
        Array.from(new Set([...prev, ...currentPageIds])),
      );
    } else {
      setSelectedItems((prev) =>
        prev.filter((id) => !currentPageIds.includes(id)),
      );
    }
  };

  const handleSelectItem = (itemId: string, checked: boolean) => {
    if (checked) {
      setSelectedItems((prev) =>
        prev.includes(itemId) ? prev : [...prev, itemId],
      );
    } else {
      setSelectedItems((prev) => prev.filter((id) => id !== itemId));
    }
  };

  const fetchGetSaleAccount = async (currentPage: number = 1) => {
    try {
      setIsLoading(true);
      const res = await SalesActions.GetSaleAccount({
        page: currentPage,
        limit: PAGE_SIZE,
        q: debouncedSearch,
        startAt: selectedDateRange.from
          ? toYearMonthDay(selectedDateRange.from)
          : undefined,
        endAt: selectedDateRange.to
          ? toYearMonthDay(selectedDateRange.to)
          : undefined,
        sortBy: "createdAt",
        orderBy: orderBy,
      });
      const data = res.payload.data.map((item) => ({
        id: item._id,
        accountHolder: `${item.firstName} ${item.lastName}`,
        accountId: item.userId,
        activeCustomers: item.membershipUserCount,
        trialVersion: item.trialUserCount,
        cardPVC: item.pvcCount,
        commissionPaid: formatEuroIntl(item.commission),
        commissionCollected: formatEuroIntl(item.pendingCommission),
        date: toDayMonthYear(item.createdAt),
      }));
      setData(data);
      setTotalItems(res.payload.total);
    } catch (error) {
      handleError(error);
    } finally {
      setIsLoading(false);
    }
  };

  useImperativeHandle(ref, () => ({
    refreshData: () => {
      fetchGetSaleAccount(1);
      setSearchParams({ page: "1" });
    },
  }));

  const handleBlockUser = async () => {
    const dataRequest = {
      saleIds: selectedItems,
    };
    try {
      await SalesActions.BlockSaleAccount(dataRequest);
      toast.success("Les éléments sélectionnés ont été bloqués.");
      setSelectedItems([]);
      setIsOpenBlockCard(false);
      fetchGetSaleAccount();
      setSearchParams({ page: "1" });
    } catch (error) {
      handleError(error);
    }
  };
  const handleCloseBlockCard = () => {
    setIsOpenBlockCard(false);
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
    fetchGetSaleAccount(currentPage);
  }, [currentPage, PAGE_SIZE, debouncedSearch, selectedDateRange, orderBy]);

  return (
    <div className="bg-black">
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
          <div className="flex h-[33px] gap-2">
            <ButtonAction
              icon={
                <AppIcon
                  src="/assets/delete-icon.svg#id"
                  width={14}
                  height={14}
                />
              }
              className="h-full w-[33px] rounded-xl border text-lavenderGray"
              onClick={() => setIsOpenBlockCard(true)}
              disabled={selectedItems.length === 0}
            />

            <ResellerExportButton />
          </div>
        </div>
      </div>

      <div
        className={cn(
          "mb-[65px] mt-[130px] bg-blackViolet md:mt-[58px] lg:mb-0",
        )}
      >
        <TableData
          selectedItems={selectedItems}
          onSelectItem={handleSelectItem}
          currentPage={currentPage}
          pageSize={PAGE_SIZE}
          totalItems={totalItems}
          data={data}
          setSearchParams={setSearchParams}
          handleSelectAll={handleSelectAll}
          isAllSelected={isAllSelected}
          isLoading={isLoading}
          orderBy={orderBy}
          setOrderBy={setOrderBy}
        />
      </div>

      <>
        <Overlay isOpen={isOpenBlockCard} onClose={handleCloseBlockCard} />
        <DeleteCard
          className={cn(
            "fixed left-1/2 top-1/2 z-50 -translate-x-1/2 -translate-y-1/2 transition-all duration-300 ease-in-out",
            isOpenBlockCard ? "opacity-100" : "pointer-events-none opacity-0",
          )}
          title="Supprimer les éléments sélectionnés"
          onClose={handleCloseBlockCard}
          handleDelete={handleBlockUser}
        />
      </>
    </div>
  );
});

Resellers.displayName = "Resellers";

export default Resellers;
