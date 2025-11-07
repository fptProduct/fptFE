import { useEffect, useMemo, useState } from "react";
import { Controller, useForm } from "react-hook-form";
import { useNavigate, useSearchParams } from "react-router-dom";
import debounce from "lodash/debounce";

import AppIcon from "@/components/app/app-icon";
import NavbarModeAdmin from "@/components/app/navbar-mode-admin";
import BaseInput from "@/components/common/base-input";
import { DateRangePicker } from "@/components/ui/date-range-picker";

import Burger from "@/assets/burger.svg";
import useCheckAdmin from "@/hooks/use-check-admin";
// import useHandleError from "@/hooks/use-handle-error";
import { cn } from "@/lib/utils";
import { RouteNames } from "@/services/app/route-names";

// import { toDayMonthYear, toYearMonthDay } from "@/utils/format-date-time";
import ButtonReturn from "../../dashboard/_components/button-return";
import SidebarIphone from "../../dashboard/_components/sidebar-mobile";

import TableData from "./table-data";

export interface Item {
  id: string;
  invoices: string;
  date: string;
  status: string;
  amount: number;
}

const fromDefault: string | undefined = undefined;

const toDefault: string | undefined = undefined;

const PAGE_SIZE = 20;

const dataFake: Item[] = Array.from({ length: 20 }, (_, i) => ({
  id: i.toString(),
  invoices: "Abonnement",
  date: "01/01/2023",
  status: "Paid",
  amount: 25.9,
}));
const InvoicesPage = () => {
  const { control } = useForm();
  // const handleError = useHandleError();

  const getCurrentPage = () => {
    const pageNum = parseInt(searchParams.get("page") || "1", 10);
    return Math.max(1, pageNum);
  };

  const [openSearch, setOpenSearch] = useState(false);
  // const [selectedItems, setSelectedItems] = useState<string[]>([]);
  const [searchParams, setSearchParams] = useSearchParams();
  // const [data, setData] = useState<Item[]>([]);
  // const [totalItems, setTotalItems] = useState(0);
  const currentPage = getCurrentPage();
  const [selectedDateRange, setSelectedDateRange] = useState<{
    from: string | undefined;
    to: string | undefined;
  }>({
    from: fromDefault,
    to: toDefault,
  });

  const [debouncedSearch, setDebouncedSearch] = useState<string>("");
  const [isCollapsed, setIsCollapsed] = useState(false);

  const isAdminMode = useCheckAdmin();

  const navigate = useNavigate();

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

  // const fetchGetClients = useCallback(
  //   async (currentPage: number = 1) => {
  //     const res = await ClientActions.GetClients({
  //       page: currentPage,
  //       limit: PAGE_SIZE,
  //       q: debouncedSearch,
  //       startAt: selectedDateRange.from
  //         ? toYearMonthDay(selectedDateRange.from)
  //         : undefined,
  //       endAt: selectedDateRange.to
  //         ? toYearMonthDay(selectedDateRange.to)
  //         : undefined,
  //     });
  //     const data = res.payload.data.map((client: Clients) => ({
  //       id: client._id,
  //       accountHolder: `${client.firstName} ${client.lastName}`,
  //       date: toDayMonthYear(client.createdAt),
  //       accountId: client.userId,
  //       subcription: client.countTeamMembers,
  //       plan: "",
  //       gloWavePublished: client.countGlowaves,
  //       cardPVC: 0,
  //       notificationSent: client.notificationsSent,
  //       modelsCreated: client.countTemplates,
  //       CAGenerated: 0,
  //     }));
  //     setData(data);
  //     setTotalItems(res.payload.total);
  //   },
  //   [debouncedSearch, selectedDateRange.from, selectedDateRange.to],
  // );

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
    // fetchGetClients(currentPage);
  }, [currentPage, debouncedSearch, selectedDateRange]);

  return (
    <div className="bg-black">
      {isAdminMode && <NavbarModeAdmin />}

      <div
        className={cn(
          "pagination-background fixed left-0 z-30 hidden h-screen flex-col border-r border-GunmetalGray bg-[#FFFFFF05] px-3 py-3 transition-all duration-300 lg:flex",
          isAdminMode ? "top-[43px]" : "top-0",
          isCollapsed ? "w-[97px]" : "w-[220px]",
        )}
      >
        <ButtonReturn onClick={() => navigate(RouteNames.Billing)} />
      </div>
      <SidebarIphone />
      <main
        className={cn(
          "dashboard-gradient min-h-screen transition-all duration-200",
          isAdminMode && "pt-[43px]",
          isCollapsed ? "lg:ml-[97px]" : "lg:ml-[220px]",
        )}
      >
        <div
          className={cn(
            "pagination-background custom-border filter-blur sticky z-20 flex h-[72px] items-center gap-[10px] border-b px-3 transition-all duration-200",
            isAdminMode ? "top-[43px]" : "top-0",
          )}
        >
          {/* Burger icon */}
          <img
            src={Burger}
            alt="Burger"
            className={cn(
              "hidden cursor-pointer transition-transform duration-200 lg:block",
              isCollapsed && "rotate-180",
            )}
            onClick={() => setIsCollapsed(!isCollapsed)}
          />
          <div className="flex w-full items-center justify-between">
            <p className="text-lg font-semibold">Factures</p>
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
            "fixed left-0 right-0 top-[72px] z-30",
            isCollapsed ? "lg:ml-[97px]" : "lg:ml-[220px]",
          )}
        ></div>

        <div className={cn("mb-[65px] bg-blackViolet lg:mb-0")}>
          <TableData
            currentPage={currentPage}
            pageSize={PAGE_SIZE}
            totalItems={dataFake.length}
            data={dataFake}
            setSearchParams={setSearchParams}

            // fetchGetLeads={fetchGetClients}
          />
        </div>
      </main>
    </div>
  );
};

export default InvoicesPage;
