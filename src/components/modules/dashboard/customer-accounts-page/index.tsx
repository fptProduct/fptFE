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
import NavBar from "../_components/navbar";

import TableData from "./table-data";

export interface Item {
  id: string;
  accountHolder: string;
  accountId: string;
  subcription: number;
  plan: string;
  gloWavePublished: number;
  cardPVC: number;
  notificationSent: number;
  modelsCreated: number;
  CAGenerated: number;
  date: string;
}

const fromDefault: string | undefined = undefined;

const toDefault: string | undefined = undefined;

const PAGE_SIZE = 20;

const fakeData: Item[] = [
  {
    id: "1",
    accountHolder: "Jean Dupont",
    accountId: "GWC001",
    subcription: 1,
    plan: "Premium",
    gloWavePublished: 15,
    cardPVC: 3,
    notificationSent: 8,
    modelsCreated: 12,
    CAGenerated: 2500,
    date: "15/01/2024",
  },
  {
    id: "2",
    accountHolder: "Marie Martin",
    accountId: "GWC002",
    subcription: 2,
    plan: "Basic",
    gloWavePublished: 8,
    cardPVC: 1,
    notificationSent: 5,
    modelsCreated: 6,
    CAGenerated: 1200,
    date: "14/01/2024",
  },
  {
    id: "3",
    accountHolder: "Pierre Durand",
    accountId: "GWC003",
    subcription: 1,
    plan: "Premium",
    gloWavePublished: 22,
    cardPVC: 5,
    notificationSent: 12,
    modelsCreated: 18,
    CAGenerated: 3200,
    date: "13/01/2024",
  },
  {
    id: "4",
    accountHolder: "Sophie Bernard",
    accountId: "GWC004",
    subcription: 3,
    plan: "Enterprise",
    gloWavePublished: 35,
    cardPVC: 8,
    notificationSent: 20,
    modelsCreated: 25,
    CAGenerated: 4500,
    date: "12/01/2024",
  },
  {
    id: "5",
    accountHolder: "Lucas Moreau",
    accountId: "GWC005",
    subcription: 1,
    plan: "Basic",
    gloWavePublished: 6,
    cardPVC: 2,
    notificationSent: 3,
    modelsCreated: 4,
    CAGenerated: 800,
    date: "11/01/2024",
  },
  {
    id: "6",
    accountHolder: "Emma Petit",
    accountId: "GWC006",
    subcription: 2,
    plan: "Premium",
    gloWavePublished: 18,
    cardPVC: 4,
    notificationSent: 10,
    modelsCreated: 14,
    CAGenerated: 2800,
    date: "10/01/2024",
  },
  {
    id: "7",
    accountHolder: "Thomas Roux",
    accountId: "GWC007",
    subcription: 1,
    plan: "Basic",
    gloWavePublished: 9,
    cardPVC: 1,
    notificationSent: 4,
    modelsCreated: 7,
    CAGenerated: 1100,
    date: "09/01/2024",
  },
  {
    id: "8",
    accountHolder: "Julie Blanc",
    accountId: "GWC008",
    subcription: 2,
    plan: "Premium",
    gloWavePublished: 25,
    cardPVC: 6,
    notificationSent: 15,
    modelsCreated: 20,
    CAGenerated: 3600,
    date: "08/01/2024",
  },
  {
    id: "9",
    accountHolder: "Antoine Garcia",
    accountId: "GWC009",
    subcription: 3,
    plan: "Enterprise",
    gloWavePublished: 42,
    cardPVC: 10,
    notificationSent: 25,
    modelsCreated: 32,
    CAGenerated: 5200,
    date: "07/01/2024",
  },
  {
    id: "10",
    accountHolder: "Camille Lopez",
    accountId: "GWC010",
    subcription: 1,
    plan: "Basic",
    gloWavePublished: 7,
    cardPVC: 2,
    notificationSent: 3,
    modelsCreated: 5,
    CAGenerated: 900,
    date: "06/01/2024",
  },
  {
    id: "11",
    accountHolder: "Nicolas Simon",
    accountId: "GWC011",
    subcription: 2,
    plan: "Premium",
    gloWavePublished: 16,
    cardPVC: 3,
    notificationSent: 9,
    modelsCreated: 13,
    CAGenerated: 2400,
    date: "05/01/2024",
  },
  {
    id: "12",
    accountHolder: "Laura Michel",
    accountId: "GWC012",
    subcription: 1,
    plan: "Basic",
    gloWavePublished: 11,
    cardPVC: 2,
    notificationSent: 6,
    modelsCreated: 8,
    CAGenerated: 1400,
    date: "04/01/2024",
  },
  {
    id: "13",
    accountHolder: "Maxime David",
    accountId: "GWC013",
    subcription: 3,
    plan: "Enterprise",
    gloWavePublished: 38,
    cardPVC: 9,
    notificationSent: 22,
    modelsCreated: 28,
    CAGenerated: 4800,
    date: "03/01/2024",
  },
  {
    id: "14",
    accountHolder: "Chloé Robert",
    accountId: "GWC014",
    subcription: 2,
    plan: "Premium",
    gloWavePublished: 20,
    cardPVC: 5,
    notificationSent: 12,
    modelsCreated: 16,
    CAGenerated: 3000,
    date: "02/01/2024",
  },
  {
    id: "15",
    accountHolder: "Alexandre Thomas",
    accountId: "GWC015",
    subcription: 1,
    plan: "Basic",
    gloWavePublished: 5,
    cardPVC: 1,
    notificationSent: 2,
    modelsCreated: 3,
    CAGenerated: 600,
    date: "01/01/2024",
  },
  {
    id: "16",
    accountHolder: "Manon Richard",
    accountId: "GWC016",
    subcription: 2,
    plan: "Premium",
    gloWavePublished: 19,
    cardPVC: 4,
    notificationSent: 11,
    modelsCreated: 15,
    CAGenerated: 2700,
    date: "31/12/2023",
  },
  {
    id: "17",
    accountHolder: "Hugo Leroy",
    accountId: "GWC017",
    subcription: 1,
    plan: "Basic",
    gloWavePublished: 8,
    cardPVC: 2,
    notificationSent: 4,
    modelsCreated: 6,
    CAGenerated: 1000,
    date: "30/12/2023",
  },
  {
    id: "18",
    accountHolder: "Léa Moreau",
    accountId: "GWC018",
    subcription: 3,
    plan: "Enterprise",
    gloWavePublished: 45,
    cardPVC: 11,
    notificationSent: 28,
    modelsCreated: 35,
    CAGenerated: 5800,
    date: "29/12/2023",
  },
  {
    id: "19",
    accountHolder: "Baptiste Petit",
    accountId: "GWC019",
    subcription: 2,
    plan: "Premium",
    gloWavePublished: 17,
    cardPVC: 4,
    notificationSent: 10,
    modelsCreated: 14,
    CAGenerated: 2600,
    date: "28/12/2023",
  },
  {
    id: "20",
    accountHolder: "Océane Bernard",
    accountId: "GWC020",
    subcription: 1,
    plan: "Basic",
    gloWavePublished: 12,
    cardPVC: 3,
    notificationSent: 7,
    modelsCreated: 9,
    CAGenerated: 1600,
    date: "27/12/2023",
  },
];

const CustomerAccountsPage = () => {
  const { control } = useForm();
  const { isCollapsed, setIsCollapsed } = useDashboard();
  const handleError = useHandleError();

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

export default CustomerAccountsPage;
