import { useState } from "react";

import AppIcon from "@/components/app/app-icon";
import ColGroup from "@/components/common/col-group";
import { Checkbox } from "@/components/ui/checkbox";
import { Table, TableBody, TableCell, TableRow } from "@/components/ui/table";

import { cn } from "@/lib/utils";

import ButtonPagination from "./button-pagination";
import EditOption from "./edit-option";
import EditPagination from "./edit-pagination";
import type { Item } from "./index";

interface Column {
  key: keyof Item;
}

const columns: Column[] = [
  { key: "nom" },
  { key: "prenom" },
  { key: "email" },
  { key: "telephone" },
];

const dateColumn: Column = { key: "date" };

interface TableDataProps {
  selectedItems: Set<number>;
  onSelectItem: (itemId: number, checked: boolean) => void;
  currentPage: number;
  setCurrentPage: (page: number) => void;
  pageSize: number;
  totalItems: number;
  data: Item[];
  setSearchParams: (params: { [key: string]: string }) => void;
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
}: TableDataProps) => {
  console.log(data);

  console.log("currentPage", currentPage);

  const [openEditPagination, setOpenEditPagination] = useState(false);
  const [openEditOptions, setOpenEditOptions] = useState<number | null>(null);

  const pageCount = Math.ceil(totalItems / pageSize);

  const updatePage = (newPage: number) => {
    const validPage = Math.max(0, Math.min(newPage, pageCount - 1));
    setCurrentPage(validPage);
    setSearchParams({ page: (validPage + 1).toString() });
  };

  const goToFirstPage = () => updatePage(0);
  const goToPrevPage = () => updatePage(currentPage - 1);
  const goToNextPage = () => updatePage(currentPage + 1);
  const goToLastPage = () => updatePage(pageCount - 1);

  const startIndex = currentPage * pageSize;
  const pagedData = data.slice(startIndex, startIndex + pageSize);

  const handleCloseEditPagination = () => {
    setOpenEditPagination(false);
  };

  const handleSubmitPage = (pageNum: number) => {
    updatePage(pageNum - 1);
  };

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
        <TableBody>
          {pagedData.map((row, index) => (
            <TableRow key={index} className="input-border border">
              {/* Cell checkbox */}
              <TableCell className="input-border border px-0 text-center">
                <Checkbox
                  className="border-translucentWhite"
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
              <TableCell className="input-border border px-0">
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
                  className="input-border border p-3 text-sm"
                >
                  {row[col.key]}
                </TableCell>
              ))}
              {/* cell date */}
              <TableCell className="input-border border p-3 text-sm">
                {row[dateColumn.key]}
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>

      {/* Pagination */}
      <div className="sticky bottom-[57px] flex h-[47px] w-full items-center justify-between border-t bg-[#0F0915] px-4 py-2 lg:bottom-0">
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
      </div>
    </div>
  );
};

export default TableData;
