import { useEffect, useMemo, useState } from "react";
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
import { TeamActions } from "@/services/team/actions";

// import { toDayMonthYear, toYearMonthDay } from "@/utils/format-date-time";
import ButtonAction from "../_components/button-action";

import TableData from "./table-data";

export interface ItemResellers {
  id: string;
  accountHolder: string;
  accountId: string;
  activeCustomers: number;
  trialVersion: number;
  cardPVC: number;
  commissionPaid: number;
  commissionCollected: number;
  date: string;
}

const fromDefault: string | undefined = undefined;

const toDefault: string | undefined = undefined;

const PAGE_SIZE = 20;

const fakeData: ItemResellers[] = [
  {
    id: "1",
    accountHolder: "Agent Co Montpellier",
    accountId: "GWR-89462318",
    activeCustomers: 12,
    trialVersion: 2,
    cardPVC: 421,
    commissionPaid: 450,
    commissionCollected: 900,
    date: "2024-01-15",
  },
  {
    id: "2",
    accountHolder: "Agent Co Montpellier",
    accountId: "GWR-89462318",
    activeCustomers: 12,
    trialVersion: 2,
    cardPVC: 421,
    commissionPaid: 450,
    commissionCollected: 900,
    date: "2024-01-15",
  },
  {
    id: "3",
    accountHolder: "Agent Co Montpellier",
    accountId: "GWR-89462318",
    activeCustomers: 12,
    trialVersion: 2,
    cardPVC: 421,
    commissionPaid: 450,
    commissionCollected: 900,
    date: "2024-01-15",
  },
  {
    id: "4",
    accountHolder: "Agent Co Montpellier",
    accountId: "GWR-89462318",
    activeCustomers: 12,
    trialVersion: 2,
    cardPVC: 421,
    commissionPaid: 450,
    commissionCollected: 900,
    date: "2024-01-15",
  },
  {
    id: "5",
    accountHolder: "Agent Co Montpellier",
    accountId: "GWR-89462318",
    activeCustomers: 12,
    trialVersion: 2,
    cardPVC: 421,
    commissionPaid: 450,
    commissionCollected: 900,
    date: "2024-01-15",
  },
  {
    id: "6",
    accountHolder: "Agent Co Montpellier",
    accountId: "GWR-89462318",
    activeCustomers: 12,
    trialVersion: 2,
    cardPVC: 421,
    commissionPaid: 450,
    commissionCollected: 900,
    date: "2024-01-15",
  },
  {
    id: "7",
    accountHolder: "Agent Co Montpellier",
    accountId: "GWR-89462318",
    activeCustomers: 12,
    trialVersion: 2,
    cardPVC: 421,
    commissionPaid: 450,
    commissionCollected: 900,
    date: "2024-01-15",
  },
  {
    id: "8",
    accountHolder: "Agent Co Montpellier",
    accountId: "GWR-89462318",
    activeCustomers: 12,
    trialVersion: 2,
    cardPVC: 421,
    commissionPaid: 450,
    commissionCollected: 900,
    date: "2024-01-15",
  },
  {
    id: "9",
    accountHolder: "Agent Co Montpellier",
    accountId: "GWR-89462318",
    activeCustomers: 12,
    trialVersion: 2,
    cardPVC: 421,
    commissionPaid: 450,
    commissionCollected: 900,
    date: "2024-01-15",
  },
  {
    id: "10",
    accountHolder: "Agent Co Montpellier",
    accountId: "GWR-89462318",
    activeCustomers: 12,
    trialVersion: 2,
    cardPVC: 421,
    commissionPaid: 450,
    commissionCollected: 900,
    date: "2024-01-15",
  },
  {
    id: "11",
    accountHolder: "Agent Co Montpellier",
    accountId: "GWR-89462318",
    activeCustomers: 12,
    trialVersion: 2,
    cardPVC: 421,
    commissionPaid: 450,
    commissionCollected: 900,
    date: "2024-01-15",
  },
  {
    id: "12",
    accountHolder: "Agent Co Montpellier",
    accountId: "GWR-89462318",
    activeCustomers: 12,
    trialVersion: 2,
    cardPVC: 421,
    commissionPaid: 450,
    commissionCollected: 900,
    date: "2024-01-15",
  },
  {
    id: "13",
    accountHolder: "Agent Co Montpellier",
    accountId: "GWR-89462318",
    activeCustomers: 12,
    trialVersion: 2,
    cardPVC: 421,
    commissionPaid: 450,
    commissionCollected: 900,
    date: "2024-01-15",
  },
  {
    id: "14",
    accountHolder: "Agent Co Montpellier",
    accountId: "GWR-89462318",
    activeCustomers: 12,
    trialVersion: 2,
    cardPVC: 421,
    commissionPaid: 450,
    commissionCollected: 900,
    date: "2024-01-15",
  },
  {
    id: "15",
    accountHolder: "Agent Co Montpellier",
    accountId: "GWR-89462318",
    activeCustomers: 12,
    trialVersion: 2,
    cardPVC: 421,
    commissionPaid: 450,
    commissionCollected: 900,
    date: "2024-01-15",
  },
  {
    id: "16",
    accountHolder: "Agent Co Montpellier",
    accountId: "GWR-89462318",
    activeCustomers: 12,
    trialVersion: 2,
    cardPVC: 421,
    commissionPaid: 450,
    commissionCollected: 900,
    date: "2024-01-15",
  },
  {
    id: "17",
    accountHolder: "Agent Co Montpellier",
    accountId: "GWR-89462318",
    activeCustomers: 12,
    trialVersion: 2,
    cardPVC: 421,
    commissionPaid: 450,
    commissionCollected: 900,
    date: "2024-01-15",
  },
  {
    id: "18",
    accountHolder: "Agent Co Montpellier",
    accountId: "GWR-89462318",
    activeCustomers: 12,
    trialVersion: 2,
    cardPVC: 421,
    commissionPaid: 450,
    commissionCollected: 900,
    date: "2024-01-15",
  },
  {
    id: "19",
    accountHolder: "Agent Co Montpellier",
    accountId: "GWR-89462318",
    activeCustomers: 12,
    trialVersion: 2,
    cardPVC: 421,
    commissionPaid: 450,
    commissionCollected: 900,
    date: "2024-01-15",
  },
  {
    id: "20",
    accountHolder: "Agent Co Montpellier",
    accountId: "GWR-89462318",
    activeCustomers: 12,
    trialVersion: 2,
    cardPVC: 421,
    commissionPaid: 450,
    commissionCollected: 900,
    date: "2024-01-15",
  },
];

const Resellers = () => {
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

  // const fetchGetLeads = async (currentPage: number = 1) => {
  //   const res = await TeamActions.GetLeads({
  //     page: currentPage,
  //     limit: PAGE_SIZE,
  //     q: debouncedSearch,
  //     startAt: selectedDateRange.from
  //       ? toYearMonthDay(selectedDateRange.from)
  //       : undefined,
  //     endAt: selectedDateRange.to
  //       ? toYearMonthDay(selectedDateRange.to)
  //       : undefined,
  //   });
  //   const data = res.payload.data.map((item) => ({
  //     id: item._id,
  //     nom: item.lastName,
  //     prenom: item.firstName,
  //     email: item.email,
  //     telephone: item.phoneNumber,
  //     date: toDayMonthYear(item.createdAt),
  //   }));
  //   setData(data);
  //   setTotalItems(res.payload.total);
  // };

  const fetchData = async () => {
    // Fake data for testing

    // setData(res.payload.data);
    // setTotalItems(res.payload.total);
    setData(fakeData);
    setTotalItems(20);
  };
  const handleDeleteUser = async () => {
    const dataRequest = {
      leadIds: selectedItems,
    };
    try {
      await TeamActions.DeleteLead(dataRequest);
      toast.success("Les éléments sélectionnés ont été supprimés.");
      setSelectedItems([]);
      setIsOpenDeleteCard(false);
      // fetchGetLeads();
      fetchData();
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
    // fetchGetLeads(currentPage);
    fetchData();
  }, [currentPage, PAGE_SIZE, debouncedSearch, selectedDateRange]);

  return (
    <div className="bg-black">
      <div
        className={cn(
          "fixed left-0 right-0 top-[144px] z-30 md:top-[72px]",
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
                <AppIcon
                  src="/assets/delete-icon.svg#id"
                  width={14}
                  height={14}
                />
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
          "mt-[130px] bg-blackViolet md:mt-[58px] lg:pb-0",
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
          // fetchGetLeads={fetchGetLeads}
          fetchGetLeads={fetchData}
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

export default Resellers;
