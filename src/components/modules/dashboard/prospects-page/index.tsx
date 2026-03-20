import { useEffect, useMemo, useState } from "react";
import { Controller, useForm } from "react-hook-form";
import toast from "react-hot-toast";
import { useSearchParams } from "react-router-dom";
import { AxiosError } from "axios";
import debounce from "lodash/debounce";

import AppIcon from "@/components/app/app-icon";
import BaseInput from "@/components/common/base-input";
import CommonButton from "@/components/common/button";
// import CommonButton from "@/components/common/button";
import ColGroup from "@/components/common/col-group";
import DeleteCard from "@/components/common/delete-card";
import Overlay from "@/components/common/overlay";
import { useDashboard } from "@/components/layouts/dashboard-layout";
import { Checkbox } from "@/components/ui/checkbox";
import {
  DateRangePicker,
  getPresetDateRange,
} from "@/components/ui/date-range-picker";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { Table, TableHead, TableHeader, TableRow } from "@/components/ui/table";

import useCheckAdmin from "@/hooks/use-check-admin";
import useHandleError from "@/hooks/use-handle-error";
import { cn } from "@/lib/utils";
import { GlowaveActions } from "@/services/glowave/actions";
import { GetGlowaveRequest, Glowave } from "@/services/glowave/types";
import { TeamActions } from "@/services/team/actions";
import { formatDateTime, toYearMonthDay } from "@/utils/format-date-time";

import ButtonAction from "../_components/button-action";
import NavBar from "../_components/navbar";
import SelectAttached, {
  SelectAttachedType,
} from "../_components/select-attached";

// import ProspectsExportButton from "./prospects-export-button";
import { exportAllLeadsToExcel } from "./export-detail-button";
import TableData from "./table-data";

export interface Item {
  id: string;
  nom: string;
  prenom: string;
  email: string;
  telephone: string;
  date: string;
}

const columns = [
  { key: "nom", label: "Nom" },
  { key: "prenom", label: "Prénom" },
  { key: "email", label: "Email" },
  { key: "telephone", label: "Téléphone" },
];

const dateColumn = { key: "date", label: "Date de rencontre" };

const allRange = getPresetDateRange("all");
const fromDefault: Date | undefined = allRange.from;
const toDefault: Date | undefined = allRange.to;

const PAGE_SIZE = 50;

const ProspectsPage = () => {
  const { control } = useForm();
  const { isCollapsed, setIsCollapsed } = useDashboard();
  const handleError = useHandleError();

  const getCurrentPage = () => {
    const pageNum = parseInt(searchParams.get("page") || "1", 10);
    return Math.max(1, pageNum);
  };

  const [openSelect, setOpenSelect] = useState(false);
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
    from: allRange.from?.toISOString(),
    to: allRange.to?.toISOString(),
  });
  const [attached, setAttached] = useState<SelectAttachedType[]>([]);
  const [selectedAttached, setSelectedAttached] = useState<string[]>([]);
  const [debouncedSearch, setDebouncedSearch] = useState<string>("");
  const [isLoading, setIsLoading] = useState(false);
  const [isAttachedLoaded, setIsAttachedLoaded] = useState(false);
  const [isLoadingExport, setIsLoadingExport] = useState(false);
  const [orderBy, setOrderBy] = useState<"asc" | "desc">("asc");

  const isAdminMode = useCheckAdmin();

  const getSelectedAttachedDisplayText = () => {
    if (selectedAttached.length === 0) {
      return "Aucun";
    }

    if (selectedAttached.length === attached.length && attached.length > 0) {
      return "Tout";
    }

    return `${selectedAttached.length} sélectionnées`;
  };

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

  const onSort = () => {
    if (orderBy === "asc") {
      setOrderBy("desc");
    } else {
      setOrderBy("asc");
    }
  };

  const fetchGetLeads = async (currentPage: number = 1) => {
    try {
      setIsLoading(true);
      const res = await TeamActions.GetLeads({
        page: currentPage,
        limit: PAGE_SIZE,
        q: debouncedSearch,
        startAt: selectedDateRange.from
          ? toYearMonthDay(selectedDateRange.from)
          : undefined,
        endAt: selectedDateRange.to
          ? toYearMonthDay(selectedDateRange.to)
          : undefined,
        glowaves: selectedAttached.join(","),
        sortBy: "createdAt",
        orderBy: orderBy,
      });
      const data = res.payload.data.map((item) => ({
        id: item._id,
        nom: item.lastName,
        prenom: item.firstName,
        email: item.email,
        telephone: item.phoneNumber,
        date: formatDateTime(item.createdAt),
      }));
      setData(data);
      setTotalItems(res.payload.total);
    } catch (error) {
      if (
        error instanceof AxiosError &&
        error.response?.data?.key === "TIER_LEAD_VIEW_PAGE_LIMIT_EXCEEDED"
      ) {
        setSearchParams({ page: "1" });
        toast.error(
          "Votre forfait ne permet de consulter que la première page de prospects. Veuillez mettre à niveau votre forfait pour pouvoir consulter tous vos prospects.",
        );
      } else if (
        error instanceof AxiosError &&
        error.response?.data?.key === "TIER_LEAD_VIEW_NONE_NOT_ALLOWED"
      ) {
        toast.error(
          "Votre forfait ne permet de consulter aucun prospect. Veuillez mettre à niveau votre forfait pour pouvoir consulter des prospects.",
        );
      } else {
        handleError(error);
      }
    } finally {
      setIsLoading(false);
    }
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
      fetchGetLeads();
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

  const handleExport = async () => {
    setIsLoadingExport(true);
    try {
      await exportAllLeadsToExcel({
        fileName: "Prospects",
      });
    } catch (err) {
      handleError(err);
    } finally {
      setIsLoadingExport(false);
    }
  };

  useEffect(() => {
    const fetchAttached = async () => {
      const dataRequest: GetGlowaveRequest = {
        limit: 40,
        page: 1,
        isPublished: true,
        q: "",
      };
      try {
        const res = await GlowaveActions.GetGlowave(dataRequest);
        const dataAttached = res.payload.data.map((item: Glowave) => ({
          name: item.name,
          value: item._id,
        }));
        setAttached(dataAttached);
        // Set all GloWaves as selected by default
        setSelectedAttached(dataAttached.map((item) => item.value));
        setIsAttachedLoaded(true);
      } catch (error) {
        handleError(error);
        setIsAttachedLoaded(true);
      }
    };

    fetchAttached();
  }, []);

  useEffect(() => {
    if (isAttachedLoaded) {
      fetchGetLeads(currentPage);
    }
  }, [
    currentPage,
    PAGE_SIZE,
    debouncedSearch,
    selectedDateRange,
    selectedAttached,
    isAttachedLoaded,
    orderBy,
  ]);

  return (
    <div className="bg-black">
      <NavBar
        onToggle={setIsCollapsed}
        isCollapsed={isCollapsed}
        className="z-40"
      >
        <div className="flex w-full items-center justify-between">
          <div className="group relative flex cursor-pointer">
            <p className="text-lg font-semibold">Prospects</p>
            <p className="mt-[1px] text-xs font-medium">?</p>
            <p className="input-border background-calendar filter-blur absolute left-0 top-full z-[100] hidden w-max max-w-[min(320px,calc(100vw-2rem))] translate-x-0 break-all rounded-xl border p-[10px] text-left text-sm font-medium text-white group-hover:block md:left-1/2 md:max-w-[320px] md:-translate-x-1/2">
              Accédez à toutes les informations de vos prospects en un coup
              d'œil. Filtrez, triez et exportez facilement vos listes pour
              optimiser votre suivi et vos actions commerciales.
            </p>
          </div>

          {/* <ProspectsExportButton />  */}

          <CommonButton onClick={handleExport} disabled={isLoadingExport}>
            <AppIcon src="/assets/share-icon.svg#id" width={18} height={18} />
            <span>Export</span>
          </CommonButton>
        </div>
      </NavBar>

      <div
        className={cn(
          "fixed left-0 right-0 z-30",
          isAdminMode ? "top-[115px]" : "top-[72px]",
          isCollapsed
            ? "lg:ml-[calc(var(--sidebar-collapsed-width)+5px)]"
            : "lg:ml-[var(--sidebar-full-width)]",
        )}
      >
        <div className="flex items-center justify-between border bg-blackViolet p-3">
          <div className="flex h-[33px] gap-3">
            <div
              className={cn(
                "relative h-full",
                openSelect && "pointer-events-none",
              )}
              onClick={() => setOpenSelect(true)}
            >
              <ButtonAction
                icon={
                  <div className="flex cursor-pointer items-center gap-[6px]">
                    <span className="text-sm font-medium">
                      {getSelectedAttachedDisplayText()}
                    </span>
                    <AppIcon
                      src="/assets/select-icon.svg#id"
                      width={10}
                      height={10}
                    />
                  </div>
                }
                className="h-full w-max rounded-xl px-2"
              />

              <SelectAttached
                attached={attached}
                initialSelectedIds={selectedAttached}
                isOpen={openSelect}
                setSelectedAttached={setSelectedAttached}
                className={cn(
                  "absolute top-[37px] z-50 transition-all duration-300 ease-in-out",
                  openSelect
                    ? "pointer-events-auto opacity-100"
                    : "pointer-events-none opacity-0",
                )}
                onClose={() => setOpenSelect(false)}
              />
            </div>

            <div className="block h-full md:hidden">
              <Popover>
                <PopoverTrigger asChild>
                  <div className="h-full w-max">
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
                <PopoverContent className="w-max p-4">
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

            {/* <ButtonAction
              icon={
                <AppIcon
                  src="/assets/share-icon.svg#id"
                  width={14}
                  height={14}
                />
              }
              className="h-full w-[33px] rounded-xl border text-lavenderGray"
            /> */}
          </div>
        </div>
        <Table className="hidden bg-blackViolet xl:table">
          <ColGroup list={[18, 51, 196, 196, 239, 176, 176]} />
          <TableHeader>
            <TableRow className="border-x hover:bg-transparent">
              {/* column checkbox */}
              <TableHead className="input-border border-y px-0 text-center text-sm text-lavenderGray">
                <Checkbox
                  className="border-whiteSmokeTransparent"
                  checked={isAllSelected()}
                  onCheckedChange={handleSelectAll}
                />
              </TableHead>
              {/* column option */}
              <TableHead className="input-border border-y px-0 text-center text-sm text-lavenderGray">
                Option
              </TableHead>
              {/* column others */}
              {columns.map((col) => (
                <TableHead
                  key={col.key}
                  className="input-border border-y p-3 text-sm text-lavenderGray"
                >
                  {col.label}
                </TableHead>
              ))}
              {/* column date */}
              <TableHead className="input-border border-y p-3 text-sm text-lavenderGray">
                <div className="flex items-center justify-between">
                  <span>{dateColumn.label}</span>
                  <div
                    className="flex cursor-pointer flex-col"
                    onClick={onSort}
                  >
                    <AppIcon
                      src="/assets/sort-up-icon.svg#id"
                      width={8}
                      height={8}
                    />
                    <AppIcon
                      src="/assets/sort-down-icon.svg#id"
                      width={8}
                      height={8}
                    />
                  </div>
                </div>
              </TableHead>
            </TableRow>
          </TableHeader>
        </Table>
      </div>

      <div
        className={cn(
          "mb-[67px] mt-[58px] bg-blackViolet lg:mb-0 xl:mt-[103px]",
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
          fetchGetLeads={fetchGetLeads}
          isLoading={isLoading}
          onSort={onSort}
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

export default ProspectsPage;
