import { useEffect, useState } from "react";
import { Controller, useForm } from "react-hook-form";
import toast from "react-hot-toast";
import { useSearchParams } from "react-router-dom";

import AppIcon from "@/components/app/app-icon";
import BaseInput from "@/components/common/base-input";
import CommonButton from "@/components/common/button";
import ColGroup from "@/components/common/col-group";
import DeleteCard from "@/components/common/delete-card";
import { useDashboard } from "@/components/layouts/dashboard-layout";
import { Checkbox } from "@/components/ui/checkbox";
import { Table, TableHead, TableHeader, TableRow } from "@/components/ui/table";

import { cn } from "@/lib/utils";

import ButtonAction from "../_components/button-action";
import NavBar from "../_components/navbar";
import Select from "../notification-push-page/select";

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

  const columns = [
    { key: "nom", label: "Nom" },
    { key: "prenom", label: "Prénom" },
    { key: "email", label: "Email" },
    { key: "telephone", label: "Téléphone" },
  ];

  const dateColumn = { key: "date", label: "Date de rencontre" };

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
  const handleClose = () => {
    setIsOpenDeleteCard(false);
  };

  useEffect(() => {
    const fetchData = async () => {
      const response = Array.from({ length: 1000 }, (_, i) => ({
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
            <AppIcon src="/assets/share-icon.svg" width={18} height={18} />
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
          <div className="flex gap-3">
            <div className="cursor-pointer" onClick={() => setOpenSearch(true)}>
              <Controller
                control={control}
                name="search"
                render={({ field }) => (
                  <BaseInput
                    {...field}
                    className={cn(
                      openSearch
                        ? "h-[35px] w-[200px] transition-all duration-300 ease-in-out"
                        : "size-[35px] rounded-xl",
                    )}
                    classNameInput={cn(
                      openSearch
                        ? "cursor-text"
                        : "flex justify-center gap-[10px] p-0 cursor-pointer",
                    )}
                    classNameIcon={cn(openSearch ? "" : "top-[18px] right-2")}
                    placeholder={openSearch ? "Rechercher" : ""}
                    icon={
                      <AppIcon
                        src="/assets/search-icon.svg"
                        width={18}
                        height={18}
                      />
                    }
                  />
                )}
              />
            </div>
            <ButtonAction
              icon={
                <AppIcon src="/assets/filter-icon.svg" width={14} height={14} />
              }
              className="flex size-[35px] rounded-xl md:hidden"
            />
            <div className="relative" onClick={() => setOpenSelect(true)}>
              <ButtonAction
                icon={
                  <div className="flex cursor-pointer items-center gap-[6px]">
                    <span className="text-sm font-medium">Tout</span>
                    <AppIcon
                      src="/assets/select-icon.svg"
                      width={10}
                      height={10}
                    />
                  </div>
                }
                className="h-[35px] w-[67px] rounded-xl"
              />

              <>
                <div
                  className={cn(
                    "fixed inset-0 z-40",
                    openSelect ? "flex" : "hidden",
                  )}
                  onClick={(e) => {
                    e.stopPropagation();
                    setOpenSelect(false);
                  }}
                ></div>
                <Select
                  className={cn(
                    "absolute top-[37px] z-50 transition-all duration-300 ease-in-out",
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
          </div>
          <ButtonAction
            icon={
              <AppIcon src="/assets/delete-icon.svg" width={14} height={14} />
            }
            className="size-6 rounded-[6px]"
            onClick={() => setIsOpenDeleteCard(true)}
            disabled={selectedItems.size === 0}
          />
        </div>
        <Table className="hidden bg-blackViolet xl:table">
          <ColGroup list={[18, 51, 196, 196, 239, 176, 176]} />
          <TableHeader>
            <TableRow className="hover:bg-transparent">
              {/* column checkbox */}
              <TableHead className="input-border border px-0 text-center text-sm text-lavenderGray">
                <Checkbox
                  className="border-translucentWhite"
                  checked={isAllSelected()}
                  onCheckedChange={handleSelectAll}
                />
              </TableHead>
              {/* column option */}
              <TableHead className="input-border border px-0 text-center text-sm text-lavenderGray">
                Option
              </TableHead>
              {/* column others */}
              {columns.map((col) => (
                <TableHead
                  key={col.key}
                  className="input-border border p-3 text-sm text-lavenderGray"
                >
                  {col.label}
                </TableHead>
              ))}
              {/* column date */}
              <TableHead className="input-border border p-3 text-sm text-lavenderGray">
                <div className="flex items-center justify-between">
                  <span>{dateColumn.label}</span>
                  <div className="flex flex-col">
                    <AppIcon
                      src="/assets/sort-up-icon.svg"
                      width={8}
                      height={8}
                    />
                    <AppIcon
                      src="/assets/sort-down-icon.svg"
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

      <div className="mt-[132px] xl:mt-[177px]">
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
        <div
          className={cn(
            "fixed inset-0 z-40 flex h-full w-full cursor-default items-center justify-center bg-black/50",
            isOpenDeleteCard ? "flex" : "hidden",
          )}
          onClick={(e) => {
            e.stopPropagation();
            setIsOpenDeleteCard(false);
          }}
        ></div>
        <DeleteCard
          className={cn(
            "fixed left-1/2 top-1/2 z-50 -translate-x-1/2 -translate-y-1/2 transition-all duration-300 ease-in-out",
            isOpenDeleteCard ? "opacity-100" : "pointer-events-none opacity-0",
          )}
          title="Supprimer les éléments sélectionnés"
          onClose={handleClose}
          handleDelete={handleDeleteUser}
        />
      </>
    </div>
  );
};

export default ProspectsPage;
