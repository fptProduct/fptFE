import { useState } from "react";

import AppIcon from "@/components/app/app-icon";
import ColGroup from "@/components/common/col-group";
import { Checkbox } from "@/components/ui/checkbox";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

// import { cn } from "@/lib/utils";
// import ButtonPagination from "./button-pagination";
import EditOption from "./edit-option";
// import EditPagination from "./edit-pagination";
import type { Item } from "./index";
import Pagination from "./pagination";

interface Column {
  key: keyof Item;
  label?: string;
}

const columns: Column[] = [
  { key: "nom", label: "Nom" },
  { key: "prenom", label: "Prénom" },
  { key: "email", label: "Email" },
  { key: "telephone", label: "Téléphone" },
];

const dateColumn: Column = { key: "date", label: "Date de rencontre" };

interface TableDataProps {
  selectedItems: Set<number>;
  onSelectItem: (itemId: number, checked: boolean) => void;
  currentPage: number;
  setCurrentPage: (page: number) => void;
  pageSize: number;
  totalItems: number;
  data: Item[];
  setSearchParams: (params: { [key: string]: string }) => void;
  isAllSelected(): boolean;
  handleSelectAll: (checked: boolean) => void;
}

const TableData = ({
  selectedItems,
  onSelectItem,
  currentPage,
  setCurrentPage,
  pageSize,
  totalItems,
  data,
  setSearchParams,
  isAllSelected,
  handleSelectAll,
}: TableDataProps) => {
  // const [openEditPagination, setOpenEditPagination] = useState(false);
  const [openEditOptions, setOpenEditOptions] = useState<number | null>(null);

  const pageCount = Math.ceil(totalItems / pageSize);

  const updatePage = (newPage: number) => {
    const validPage = Math.max(0, Math.min(newPage, pageCount - 1));
    setCurrentPage(validPage);
    setSearchParams({ page: (validPage + 1).toString() });
  };

  // const goToFirstPage = () => updatePage(0);
  // const goToPrevPage = () => updatePage(currentPage - 1);
  // const goToNextPage = () => updatePage(currentPage + 1);
  // const goToLastPage = () => updatePage(pageCount - 1);

  const startIndex = currentPage * pageSize;
  const pagedData = data.slice(startIndex, startIndex + pageSize);

  // const handleCloseEditPagination = () => {
  //   setOpenEditPagination(false);
  // };

  // const handleSubmitPage = (pageNum: number) => {
  //   updatePage(pageNum - 1);
  // };

  const handleOptionClick = (rowIndex: number) => {
    setOpenEditOptions(openEditOptions === rowIndex ? null : rowIndex);
  };

  const handleCloseEditOptions = () => {
    setOpenEditOptions(null);
  };

  return (
    <div className="text-white">
      <Table className="input-border border bg-blackViolet">
        <ColGroup list={[18, 51, 196, 196, 239, 176, 176]} />
        <TableHeader className="table-header xl:hidden">
          <TableRow className="hover:bg-transparent">
            {/* column checkbox */}
            <TableHead className="input-border min-w-[40px] border-y px-0 text-center text-sm text-lavenderGray">
              <Checkbox
                className="border-whiteSmokeTransparent"
                checked={isAllSelected()}
                onCheckedChange={handleSelectAll}
              />
            </TableHead>
            {/* column option */}
            <TableHead className="input-border min-w-[60px] border-y px-0 text-center text-sm text-lavenderGray">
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
        <TableBody>
          {pagedData.map((row, index) => (
            <TableRow key={index} className="input-border border">
              {/* Cell checkbox */}
              <TableCell className="input-border border-y px-0 text-center">
                <Checkbox
                  className="border-whiteSmokeTransparent"
                  checked={selectedItems.has(currentPage * pageSize + index)}
                  onCheckedChange={(checked) =>
                    onSelectItem(
                      currentPage * pageSize + index,
                      checked as boolean,
                    )
                  }
                />
              </TableCell>
              {/* Cell option */}
              <TableCell className="input-border border-y px-0">
                <div
                  className="relative mx-auto flex size-[18px] cursor-pointer items-center justify-center gap-[2px] rounded-full border border-lavenderGray"
                  onClick={() => handleOptionClick(index)}
                >
                  {Array.from({ length: 3 }).map((_, index) => (
                    <div
                      key={index}
                      className="size-[2px] rounded-full bg-lavenderGray"
                    ></div>
                  ))}
                  {openEditOptions === index && (
                    <>
                      <div
                        className="fixed inset-0 z-30 cursor-default bg-transparent"
                        onClick={handleCloseEditOptions}
                      ></div>
                      <EditOption
                        className="absolute left-0 top-0 z-40"
                        onCloseEditOptions={handleCloseEditOptions}
                      />
                    </>
                  )}
                </div>
              </TableCell>
              {/* cell others */}
              {columns.map((col) => (
                <TableCell
                  key={col.key}
                  className="input-border border-y p-3 text-sm"
                >
                  <p className="min-w-[150px] break-word-table">
                    {row[col.key]}
                  </p>
                </TableCell>
              ))}
              {/* cell date */}
              <TableCell className="input-border border-y p-3 text-sm">
                {row[dateColumn.key]}
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>

      {/* Pagination */}
      {/* <div className="sticky bottom-[57px] flex h-[47px] w-full items-center justify-between border-t bg-[#0F0915] px-4 py-2 lg:bottom-0">
        <div className="hidden flex-1 sm:block"></div>
        <div className="flex flex-1 items-center justify-center gap-[6px]">
          <button
            className={cn(
              "flex size-5 items-center justify-center rounded bg-GunmetalGray",
              currentPage === 0 && "cursor-not-allowed",
            )}
            onClick={goToFirstPage}
            disabled={currentPage === 0}
          >
            <AppIcon src="/assets/double-back-icon.svg" width={9} height={9} />
          </button>
          <button
            className={cn(
              "flex size-5 items-center justify-center rounded bg-GunmetalGray",
              currentPage === 0 && "cursor-not-allowed",
            )}
            onClick={goToPrevPage}
            disabled={currentPage === 0}
          >
            <AppIcon src="/assets/return-icon.svg" width={9} height={9} />
          </button>
          <p className="text-sm font-medium text-lavenderGray">Page</p>
          <div className="relative">
            <ButtonPagination
              onClick={() => setOpenEditPagination(true)}
              currentPage={currentPage + 1}
              totalPage={pageCount}
            />
            <>
              <div
                className={cn(
                  "fixed inset-0 z-40 flex items-center justify-center bg-transparent",
                  openEditPagination ? "flex" : "hidden",
                )}
                onClick={handleCloseEditPagination}
              ></div>
              <EditPagination
                className={cn(
                  "absolute bottom-[37px] left-1/2 z-50 translate-x-[-50%] transition-all duration-300 ease-in-out",
                  openEditPagination
                    ? "opacity-100"
                    : "pointer-events-none opacity-0",
                )}
                visible={openEditPagination}
                onClose={handleCloseEditPagination}
                totalPage={pageCount}
                onSubmitPage={handleSubmitPage}
                currentPage={currentPage + 1}
              />
            </>
          </div>
          <button
            className={cn(
              "flex size-5 items-center justify-center rounded bg-GunmetalGray",
              currentPage === pageCount - 1 && "cursor-not-allowed",
            )}
            onClick={goToNextPage}
            disabled={currentPage === pageCount - 1}
          >
            <AppIcon
              src="/assets/return-icon.svg"
              width={9}
              height={9}
              className="rotate-180"
            />
          </button>
          <button
            className={cn(
              "flex size-5 items-center justify-center rounded bg-GunmetalGray",
              currentPage === pageCount - 1 && "cursor-not-allowed",
            )}
            onClick={goToLastPage}
            disabled={currentPage === pageCount - 1}
          >
            <AppIcon
              src="/assets/double-back-icon.svg"
              width={9}
              height={9}
              className="rotate-180"
            />
          </button>
        </div>
        <p className="flex-1 text-right text-lavenderGray">
          {currentPage * pageSize + 1}-
          {currentPage * pageSize + pagedData.length} sur {data.length}
        </p>
      </div> */}

      <div className="sticky bottom-[62px] flex h-[47px] w-full items-center justify-between border-t bg-blackViolet px-4 py-2 lg:bottom-0">
        <div className="hidden flex-1 sm:block"></div>
        <Pagination
          currentPage={currentPage + 1}
          totalPages={pageCount}
          onPageChange={(page) => updatePage(page - 1)}
        />
        <p className="flex-1 text-right text-sm font-medium text-lavenderGray">
          {currentPage * pageSize + 1}-
          {currentPage * pageSize + pagedData.length} sur {data.length}
        </p>
      </div>
    </div>
  );
};

export default TableData;
