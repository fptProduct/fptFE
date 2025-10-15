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
import { DateRangePicker } from "@/components/ui/date-range-picker";

import useHandleError from "@/hooks/use-handle-error";
import { cn } from "@/lib/utils";
import { ClientActions } from "@/services/clients/actions";
import type { Clients } from "@/services/clients/types";
import { TeamActions } from "@/services/team/actions";
import { useUserStores } from "@/services/user/stores";
import { toDayMonthYear, toYearMonthDay } from "@/utils/format-date-time";

import UnauthorizedPage from "../../unauthorized-page";
import ButtonAction from "../_components/button-action";
import NavBar from "../_components/navbar";

import TableData from "./table-data";

export interface Item {
  id: string;
  accountHolder: string;
  date: string;
  accountId: string;
  subcription: number;
  plan: string;
  gloWavePublished: number;
  cardPVC: number;
  notificationSent: number;
  modelsCreated: number;
  CAGenerated: number;
}

const fromDefault: string | undefined = undefined;

const toDefault: string | undefined = undefined;

const PAGE_SIZE = 20;

// Removed fake data - only using real data from BE

const CustomerAccountsPage = () => {
  const { control } = useForm();
  const { isCollapsed, setIsCollapsed } = useDashboard();
  const handleError = useHandleError();
  const user = useUserStores((state) => state.user!);

  const getCurrentPage = () => {
    const pageNum = parseInt(searchParams.get("page") || "1", 10);
    return Math.max(1, pageNum);
  };

  const [openSearch, setOpenSearch] = useState(false);
  const [selectedItems, setSelectedItems] = useState<string[]>([]);
  const [searchParams, setSearchParams] = useSearchParams();
  const [data, setData] = useState<Item[]>([]);
  const [totalItems, setTotalItems] = useState(0);
  const currentPage = getCurrentPage();
  const [isOpenDeleteCard, setIsOpenDeleteCard] = useState(false);
  const [selectedDateRange, setSelectedDateRange] = useState<{
    from: string | undefined;
    to: string | undefined;
  }>({
    from: fromDefault,
    to: toDefault,
  });

  const [debouncedSearch, setDebouncedSearch] = useState<string>("");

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
      });
      const data = res.payload.data.map((client: Clients) => ({
        id: client._id,
        accountHolder: `${client.firstName} ${client.lastName}`,
        date: toDayMonthYear(client.createdAt),
        accountId: client.userId,
        subcription: 0,
        plan: "",
        gloWavePublished: 0,
        cardPVC: 0,
        notificationSent: 0,
        modelsCreated: 0,
        CAGenerated: 0,
      }));
      setData(data);
      setTotalItems(res.payload.total);
    },
    [debouncedSearch, selectedDateRange.from, selectedDateRange.to],
  );

  const handleDeleteUser = async () => {
    const dataRequest = {
      leadIds: selectedItems,
    };
    try {
      await TeamActions.DeleteLead(dataRequest);
      toast.success("Les éléments sélectionnés ont été supprimés.");
      setSelectedItems([]);
      setIsOpenDeleteCard(false);
      fetchGetClients();
      setSearchParams({ page: "1" });
    } catch (error) {
      handleError(error);
    }
  };
  const handleCloseDeleteCard = () => {
    setIsOpenDeleteCard(false);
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
    if (user.adminRole) {
      fetchGetClients(currentPage);
    }
  }, [
    currentPage,
    debouncedSearch,
    selectedDateRange,
    fetchGetClients,
    user.adminRole,
  ]);

  if (!user.adminRole) {
    return <UnauthorizedPage />;
  }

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
            ? "lg:ml-[calc(var(--sidebar-collapsed-width)-2px)]"
            : "lg:ml-[var(--sidebar-full-width)]",
        )}
      >
        <div className="flex items-center justify-between border bg-charcoalBlack p-3">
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
                <AppIcon src="/assets/lock-red.svg" width={14} height={14} />
              }
              className="h-full w-[33px] rounded-xl border text-lavenderGray"
              onClick={() => setIsOpenDeleteCard(true)}
              disabled={selectedItems.length === 0}
            />

            <ButtonAction
              icon={
                <AppIcon
                  src="/assets/share-icon.svg#id"
                  width={14}
                  height={14}
                />
              }
              className="h-full w-[33px] rounded-xl border text-lavenderGray"
            />
          </div>
        </div>
      </div>

      <div
        className={cn(
          "mt-[58px] bg-blackViolet lg:pb-0",
          data.length === 20 && "pb-14",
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
          fetchGetLeads={fetchGetClients}
        />
      </div>

      <>
        <Overlay isOpen={isOpenDeleteCard} onClose={handleCloseDeleteCard} />
        <DeleteCard
          className={cn(
            "fixed left-1/2 top-1/2 z-50 -translate-x-1/2 -translate-y-1/2 transition-all duration-300 ease-in-out",
            isOpenDeleteCard ? "opacity-100" : "pointer-events-none opacity-0",
          )}
          title="Supprimer les éléments sélectionnés"
          onClose={handleCloseDeleteCard}
          handleDelete={handleDeleteUser}
        />
      </>
    </div>
  );
};

export default CustomerAccountsPage;
