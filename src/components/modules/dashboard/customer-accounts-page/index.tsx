import { useCallback, useEffect, useMemo, useState } from "react";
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
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";

import useHandleError from "@/hooks/use-handle-error";
import { cn } from "@/lib/utils";
import { ClientActions } from "@/services/clients/actions";
import type { Clients } from "@/services/clients/types";
import { formatEuroIntl } from "@/utils/format-currency";
import { toDayMonthYear, toYearMonthDay } from "@/utils/format-date-time";

import ButtonAction from "../_components/button-action";
import NavBar from "../_components/navbar";

import ClientsExportButton from "./clients-export-button";
import MembershipFilter from "./membership-filter";
import TableData from "./table-data";

export interface Item {
  id: string;
  accountHolder: string;
  date: string;
  accountId: string;
  subscription: string;
  plan: string;
  gloWavePublished: number;
  cardPVC: number;
  notificationSent: number;
  modelsCreated: number;
  CAGenerated: string;
}

const lastMonthRange = getPresetDateRange("lastMonth");

const fromDefault: Date | undefined = lastMonthRange.from;
const toDefault: Date | undefined = lastMonthRange.to;

const PAGE_SIZE = 100;

export const getPlan = (
  tier: "FREE" | "BASIC" | "PREMIUM" | undefined,
  paymentType: "MONTHLY" | "YEARLY" | undefined,
  isTrial: boolean | undefined,
) => {
  if (!tier) {
    return "";
  }

  if (tier === "FREE") {
    return "Free";
  }

  const subscriptionType =
    tier.charAt(0).toUpperCase() + tier.slice(1).toLowerCase();
  const subscriptionPeriod = isTrial
    ? "7 jours"
    : paymentType === "YEARLY"
      ? "an"
      : "mois";
  return `${subscriptionType} / ${subscriptionPeriod}`;
};

const CustomerAccountsPage = () => {
  const { control } = useForm();
  const { isCollapsed, setIsCollapsed } = useDashboard();
  const handleError = useHandleError();

  const getCurrentPage = () => {
    const pageNum = parseInt(searchParams.get("page") || "1", 10);
    return Math.max(1, pageNum);
  };

  const [selectedItems, setSelectedItems] = useState<string[]>([]);
  const [searchParams, setSearchParams] = useSearchParams();
  const [data, setData] = useState<Item[]>([]);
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
  const [selectedMemberships, setSelectedMemberships] = useState<string[]>([]);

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

  const fetchGetClients = useCallback(
    async (currentPage: number = 1) => {
      try {
        setIsLoading(true);
        const membershipParam =
          selectedMemberships.length > 0
            ? selectedMemberships.join(",")
            : undefined;
        const res = await ClientActions.GetClients({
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
          membership: membershipParam,
        });
        const data = res.payload.data.map((client: Clients) => ({
          id: client._id,
          accountHolder: `${client.firstName || ""} ${client.lastName || ""}`,
          date: toDayMonthYear(client.createdAt),
          accountId: client.userId,
          subscription: client.membership?.totalGlowave.toString() || "",
          plan: getPlan(
            client.membership?.tier,
            client.membership?.paymentType,
            client.membership?.isTrial,
          ),
          gloWavePublished: client.countGlowaves,
          cardPVC: client.countPVC,
          notificationSent: client.notificationsSent,
          modelsCreated: client.countTemplates,
          CAGenerated: formatEuroIntl(client.moneyUsed),
        }));
        setData(data);
        setTotalItems(res.payload.total);
      } catch (error) {
        handleError(error);
      } finally {
        setIsLoading(false);
      }
    },
    [
      debouncedSearch,
      selectedDateRange.from,
      selectedDateRange.to,
      orderBy,
      selectedMemberships,
    ],
  );

  const handleDeleteUser = async () => {
    const dataRequest = {
      clientIds: selectedItems,
    };
    try {
      await ClientActions.BlockClients(dataRequest);
      toast.success("Les éléments sélectionnés ont été bloqués.");
      setSelectedItems([]);
      setIsOpenBlockCard(false);
      fetchGetClients();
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
    fetchGetClients(currentPage);
  }, [
    currentPage,
    debouncedSearch,
    selectedDateRange,
    fetchGetClients,
    orderBy,
  ]);

  return (
    <div className="bg-black">
      <NavBar onToggle={setIsCollapsed} isCollapsed={isCollapsed}>
        <div className="flex w-full items-center justify-between">
          <div className="flex">
            <p className="text-lg font-semibold">Comptes clients</p>
          </div>
        </div>
      </NavBar>

      <div
        className={cn(
          "fixed left-0 right-0 top-[72px] z-30",
          isCollapsed
            ? "lg:ml-[calc(var(--sidebar-collapsed-width)+5px)]"
            : "lg:ml-[var(--sidebar-full-width)]",
        )}
      >
        <div className="flex items-center justify-between gap-3 border bg-blackViolet p-3">
          <div className="flex h-[33px] flex-wrap gap-3">
            <Popover>
              <PopoverTrigger asChild>
                <div className="block h-full 2xl:hidden">
                  <ButtonAction
                    icon={
                      <AppIcon
                        src="/assets/search-icon.svg#id"
                        width={18}
                        height={18}
                      />
                    }
                    className="h-full w-[33px] rounded-xl"
                  />
                </div>
              </PopoverTrigger>
              <PopoverContent className="w-max p-4" align="start">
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
              </PopoverContent>
            </Popover>

            <div className="hidden 2xl:block">
              <Controller
                control={control}
                name="search"
                render={({ field }) => (
                  <BaseInput
                    {...field}
                    className="h-[33px] w-[225px]"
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

            <MembershipFilter
              selectedValues={selectedMemberships}
              onSelectionChange={(values) => {
                setSelectedMemberships(values);
                setSearchParams({ page: "1" });
              }}
            />
          </div>

          <div className="flex h-[33px] flex-shrink-0 gap-2">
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

            <ClientsExportButton />
          </div>
        </div>
      </div>

      <div className={cn("mb-[65px] mt-[58px] bg-blackViolet lg:mb-0")}>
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
          fetchGetLeads={fetchGetClients}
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
          handleDelete={handleDeleteUser}
        />
      </>
    </div>
  );
};

export default CustomerAccountsPage;
