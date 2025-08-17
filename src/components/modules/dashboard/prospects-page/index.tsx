import { useEffect, useState } from "react";
import { Controller, useForm } from "react-hook-form";
import toast from "react-hot-toast";
import { useSearchParams } from "react-router-dom";

import AppIcon from "@/components/app/app-icon";
import BaseInput from "@/components/common/base-input";
import CommonButton from "@/components/common/button";
import ColGroup from "@/components/common/col-group";
import DeleteCard from "@/components/common/delete-card";
import Overlay from "@/components/common/overlay";
import { useDashboard } from "@/components/layouts/dashboard-layout";
import { Checkbox } from "@/components/ui/checkbox";
import { DateRangePicker } from "@/components/ui/date-range-picker";
import { Table, TableHead, TableHeader, TableRow } from "@/components/ui/table";

import { cn } from "@/lib/utils";

import ButtonAction from "../_components/button-action";
import NavBar from "../_components/navbar";
import SelectAttached from "../_components/select-attached";

import TableData from "./table-data";

export interface Item {
  id: number;
  option: string;
  nom: string;
  prenom: string;
  email: string;
  telephone: string;
  date: string;
}

const attached = [
  { name: "Formation" },
  { name: "Support" },
  { name: "Vente" },
];

const columns = [
  { key: "nom", label: "Nom" },
  { key: "prenom", label: "Prénom" },
  { key: "email", label: "Email" },
  { key: "telephone", label: "Téléphone" },
];

const dateColumn = { key: "date", label: "Date de rencontre" };

const fromDefault = new Date(
  new Date().setDate(new Date().getDate() - 7),
).toISOString();

const toDefault = new Date().toISOString();

const ProspectsPage = () => {
  const pageSize = 100;
  const { control } = useForm();
  const { isCollapsed, setIsCollapsed } = useDashboard();

  const getCurrentPage = () => {
    const pageNum = parseInt(searchParams.get("page") || "1", 10) - 1;
    return Math.max(0, pageNum);
  };

  const [openSearch, setOpenSearch] = useState(false);
  const [openSelect, setOpenSelect] = useState(false);
  const [selectedItems, setSelectedItems] = useState<Set<number>>(new Set());
  const [searchParams, setSearchParams] = useSearchParams();
  const [data, setData] = useState<Item[]>([]);
  const [totalItems, setTotalItems] = useState(0);
  const [currentPage, setCurrentPage] = useState(getCurrentPage());
  const [isOpenDeleteCard, setIsOpenDeleteCard] = useState(false);
  const [selectedDateRange, setSelectedDateRange] = useState({
    from: fromDefault,
    to: toDefault,
  });

  console.log("selectedDateRange", {
    fromFormatted: new Date(selectedDateRange.from).toLocaleDateString("fr-FR"),
    toFormatted: new Date(selectedDateRange.to).toLocaleDateString("fr-FR"),
  });

  const isAllSelected = () => {
    const startIndex = currentPage * pageSize;
    const currentPageSize = Math.min(pageSize, totalItems - startIndex);
    const currentPageItems = Array.from(
      { length: currentPageSize },
      (_, i) => startIndex + i,
    );
    return currentPageItems.every((item) => selectedItems.has(item));
  };

  const handleSelectAll = (checked: boolean) => {
    const startIndex = currentPage * pageSize;
    const currentPageSize = Math.min(pageSize, totalItems - startIndex);
    const currentPageItems = Array.from(
      { length: currentPageSize },
      (_, i) => startIndex + i,
    );

    if (checked) {
      setSelectedItems((prev) => new Set([...prev, ...currentPageItems]));
    } else {
      setSelectedItems((prev) => {
        const newSet = new Set(prev);
        currentPageItems.forEach((item) => newSet.delete(item));
        return newSet;
      });
    }
  };

  const handleSelectItem = (itemId: number, checked: boolean) => {
    if (checked) {
      setSelectedItems((prev) => new Set([...prev, itemId]));
    } else {
      setSelectedItems((prev) => {
        const newSet = new Set(prev);
        newSet.delete(itemId);
        return newSet;
      });
    }
  };

  const handleDeleteUser = async () => {
    try {
      await new Promise((resolve) => setTimeout(resolve, 2000));
      toast.success("Les éléments sélectionnés ont été supprimés.");
    } catch (error) {
      console.log(error);
      toast.error("Les éléments sélectionnés ne peuvent pas être supprimés.");
    }
  };
  const handleCloseDeleteCard = () => {
    setIsOpenDeleteCard(false);
  };

  const handleCloseSelect = () => {
    setOpenSelect(false);
  };

  const handleDateRangeChange = (
    from: Date | undefined,
    to: Date | undefined,
  ) => {
    if (from && to) {
      const newDateRange = {
        from: from.toISOString(),
        to: to.toISOString(),
      };

      setSelectedDateRange(newDateRange);
    }
  };

  useEffect(() => {
    const fetchData = async () => {
      const response = Array.from({ length: 500 }, (_, i) => ({
        id: i + 1,
        option: "Option 1",
        nom: "Miralles",
        prenom: "Stéphane",
        email: "s.miralles@anfci.fr",
        telephone: "0102030405",
        date: "07/04/2025 à 17h36",
      }));
      setData(response);
      setTotalItems(response.length);
    };
    fetchData();
  }, []);

  return (
    <div className="bg-black">
      <NavBar onToggle={setIsCollapsed} isCollapsed={isCollapsed}>
        <div className="flex w-full items-center justify-between">
          <div className="flex">
            <p className="text-lg font-semibold">Prospects</p>
            <p className="mt-[1px] text-xs font-medium">?</p>
          </div>

          <CommonButton>
            <AppIcon src="/assets/share-icon.svg#id" width={18} height={18} />
            <span className="text-base">Export</span>
          </CommonButton>
        </div>
      </NavBar>

      <div
        className={cn(
          "fixed left-0 right-0 top-[72px] z-30",
          isCollapsed
            ? "lg:ml-[calc(var(--sidebar-collapsed-width)-2px)]"
            : "lg:ml-[calc(var(--sidebar-full-width)-2px)]",
        )}
      >
        <div className="flex items-center justify-between border bg-charcoalBlack p-3">
          <div className="flex h-[33px] gap-3">
            <div
              className="relative h-full"
              onClick={() => setOpenSelect(true)}
            >
              <ButtonAction
                icon={
                  <div className="flex cursor-pointer items-center gap-[6px]">
                    <span className="text-sm font-medium">Tout</span>
                    <AppIcon
                      src="/assets/select-icon.svg#id"
                      width={10}
                      height={10}
                    />
                  </div>
                }
                className="h-full w-[67px] rounded-xl"
              />

              <>
                <Overlay
                  isOpen={openSelect}
                  onClose={handleCloseSelect}
                  className="bg-transparent"
                />
                <SelectAttached
                  attached={attached}
                  className={cn(
                    "absolute -right-[55px] top-[37px] z-50 transition-all duration-300 ease-in-out md:left-0",
                    openSelect
                      ? "opacity-100"
                      : "pointer-events-none opacity-0",
                  )}
                  onClose={() => {
                    setOpenSelect(false);
                  }}
                />
              </>
            </div>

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
              disabled={selectedItems.size === 0}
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
                  <div className="flex flex-col">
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

      <div className="mt-[58px] bg-blackViolet pb-14 xl:mt-[103px] xl:pb-0">
        <TableData
          selectedItems={selectedItems}
          onSelectItem={handleSelectItem}
          currentPage={currentPage}
          setCurrentPage={setCurrentPage}
          pageSize={pageSize}
          totalItems={totalItems}
          data={data}
          setSearchParams={setSearchParams}
          handleSelectAll={handleSelectAll}
          isAllSelected={isAllSelected}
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
