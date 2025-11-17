import { useState } from "react";

import AppIcon from "@/components/app/app-icon";
import ColGroup from "@/components/common/col-group";
import { Loading } from "@/components/common/loading";
import Pagination from "@/components/common/pagination";
import { Checkbox } from "@/components/ui/checkbox";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

import EditOption from "./edit-option";
import type { Item } from "./index";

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
  selectedItems: string[];
  onSelectItem: (itemId: string, checked: boolean) => void;
  currentPage: number;
  pageSize: number;
  totalItems: number;
  data: Item[];
  setSearchParams: (params: { [key: string]: string }) => void;
  isAllSelected(): boolean;
  handleSelectAll: (checked: boolean) => void;
  fetchGetLeads: () => void;
  isLoading: boolean;
  onSort: () => void;
}

const TableData = ({
  selectedItems,
  onSelectItem,
  currentPage,
  pageSize,
  totalItems,
  data,
  setSearchParams,
  isAllSelected,
  handleSelectAll,
  fetchGetLeads,
  isLoading,
  onSort,
}: TableDataProps) => {
  const [openEditOptions, setOpenEditOptions] = useState<string | null>(null);

  const pageCount = Math.ceil(totalItems / pageSize);

  const updatePage = (newPage: number) => {
    const validPage = Math.max(1, Math.min(newPage, pageCount));
    setSearchParams({ page: validPage.toString() });
  };

  const handleOptionClick = (id: string) => {
    setOpenEditOptions(id);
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
            <TableHead className="input-border min-w-[60px] border-y px-0 text-center text-sm font-medium text-lavenderGray">
              Option
            </TableHead>
            {/* column others */}
            {columns.map((col) => (
              <TableHead
                key={col.key}
                className="input-border border-y p-3 text-sm font-medium text-lavenderGray"
              >
                {col.label}
              </TableHead>
            ))}
            {/* column date */}
            <TableHead className="input-border border-y p-3 text-sm font-medium text-lavenderGray">
              <div className="flex items-center justify-between">
                <span>{dateColumn.label}</span>
                <div className="flex cursor-pointer flex-col" onClick={onSort}>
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
          {isLoading ? (
            <TableRow>
              <TableCell
                colSpan={7}
                className="input-border border-y p-6 text-center"
              >
                <Loading
                  className="py-1"
                  classNameContent="size-8 border-[4px]"
                />
              </TableCell>
            </TableRow>
          ) : (
            data.map((row, index) => (
              <TableRow key={index} className="input-border border">
                {/* Cell checkbox */}
                <TableCell className="input-border border-y px-0 text-center">
                  <Checkbox
                    className="border-whiteSmokeTransparent"
                    checked={selectedItems.includes(row.id)}
                    onCheckedChange={(checked) =>
                      onSelectItem(row.id, checked as boolean)
                    }
                  />
                </TableCell>
                {/* Cell option */}
                <TableCell className="input-border border-y px-0">
                  <div
                    className="relative mx-auto flex size-[18px] cursor-pointer items-center justify-center gap-[2px] rounded-full border border-lavenderGray"
                    onClick={() => handleOptionClick(row.id)}
                  >
                    {Array.from({ length: 3 }).map((_, index) => (
                      <div
                        key={index}
                        className="size-[2px] rounded-full bg-lavenderGray"
                      ></div>
                    ))}
                    {openEditOptions === row.id && (
                      <EditOption
                        className="fixed right-0 top-0 z-40 lg:top-[130px]"
                        onCloseEditOptions={handleCloseEditOptions}
                        id={row.id}
                        fetchGetLeads={fetchGetLeads}
                        currentPage={currentPage}
                      />
                    )}
                  </div>
                </TableCell>
                {/* cell others */}
                {columns.map((col) => (
                  <TableCell
                    key={col.key}
                    className="input-border border-y p-3"
                  >
                    <p className="min-w-[150px] text-sm font-medium break-word-table">
                      {row[col.key]}
                    </p>
                  </TableCell>
                ))}
                {/* cell date */}
                <TableCell className="input-border border-y p-3 text-sm font-medium">
                  {row[dateColumn.key]}
                </TableCell>
              </TableRow>
            ))
          )}
        </TableBody>
      </Table>

      {/* Pagination */}
      <div className="sticky bottom-0 flex h-[47px] w-full items-center justify-between border-t bg-blackViolet px-4 py-2">
        <div className="hidden flex-1 sm:block"></div>
        {data.length > 0 && (
          <Pagination
            currentPage={currentPage}
            totalPages={pageCount}
            onPageChange={(page) => updatePage(page)}
          />
        )}
        <p className="flex-1 text-right text-sm font-medium text-lavenderGray">
          {totalItems === 0
            ? "0-0 sur 0"
            : data.length === 0
              ? `0-0 sur ${totalItems}`
              : `${(currentPage - 1) * pageSize + 1}-${(currentPage - 1) * pageSize + data.length} sur ${totalItems}`}
        </p>
      </div>
    </div>
  );
};

export default TableData;
