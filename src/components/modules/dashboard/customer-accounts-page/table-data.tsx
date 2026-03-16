import AppIcon from "@/components/app/app-icon";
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

import useHandleError from "@/hooks/use-handle-error";
import { cn } from "@/lib/utils";
import { AppActions } from "@/services/app/actions";
import { RouteNames } from "@/services/app/route-names";
import { ClientActions } from "@/services/clients/actions";

import type { Item } from "./index";

interface Column {
  key: keyof Item;
  label?: string;
  className?: string;
}

const columns: Column[] = [
  {
    key: "accountHolder",
    label: "Titulaire du compte",
  },
  { key: "accountId", label: "ID du compte" },
  { key: "subscription", label: "Abonnement" },
  { key: "plan", label: "Plan" },
  {
    key: "gloWavePublished",
    label: "GloWave Profile publiées",
  },
  { key: "cardPVC", label: "Carte PVC" },
  {
    key: "notificationSent",
    label: "Notification envoyées",
  },
  { key: "modelsCreated", label: "Modèles créés" },
  { key: "CAGenerated", label: "CA généré" },
];

const dateColumn: Column = { key: "date", label: "Date création" };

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
  orderBy: "asc" | "desc";
  setOrderBy: React.Dispatch<React.SetStateAction<"asc" | "desc">>;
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
  isLoading,
  orderBy,
  setOrderBy,
}: TableDataProps) => {
  const handleError = useHandleError();
  const pageCount = Math.ceil(totalItems / pageSize);

  const onControl = async (id: string) => {
    try {
      const res = await ClientActions.GetClientDetail(id);
      AppActions.setAdminToken(AppActions.getAccessToken() || "");
      AppActions.setAdminReturnPath(RouteNames.CustomerAccounts);
      AppActions.setAccessToken(res.payload.impersonationToken);
      window.location.href = "/dashboard";
    } catch (error) {
      handleError(error);
    }
  };

  const updatePage = (newPage: number) => {
    const validPage = Math.max(1, Math.min(newPage, pageCount));
    setSearchParams({ page: validPage.toString() });
  };

  const onSort = () => {
    if (orderBy === "asc") {
      setOrderBy("desc");
    } else {
      setOrderBy("asc");
    }
  };

  return (
    <div className="pb-[10px] text-white sm:pb-0">
      <Table
        className="input-border border bg-blackViolet"
        style={{ tableLayout: "fixed" }}
      >
        <colgroup>
          <col className="w-[40px]" />
          <col className="w-[180px]" />
          <col className="w-[220px]" />
          <col className="w-[160px]" />
          <col className="w-[130px]" />
          <col className="w-[170px]" />
          <col className="w-[141px]" />
          <col className="w-[91px]" />
          <col className="w-[168px]" />
          <col className="w-[160px]" />
          <col className="w-[170px]" />
        </colgroup>
        <TableHeader>
          <TableRow className="hover:bg-transparent">
            {/* column checkbox */}
            <TableHead className="input-border border-y px-0 text-center text-sm text-lavenderGray">
              <Checkbox
                className="border-whiteSmokeTransparent"
                checked={isAllSelected()}
                onCheckedChange={handleSelectAll}
              />
            </TableHead>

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

            {/* column others */}
            {columns.map((col) => (
              <TableHead
                key={col.key}
                className={cn(
                  "input-border border-y p-3 text-sm text-lavenderGray",
                )}
              >
                {col.label}
              </TableHead>
            ))}
          </TableRow>
        </TableHeader>
        <TableBody>
          {isLoading ? (
            <TableRow>
              <TableCell
                colSpan={11}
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

                {/* cell date */}
                <TableCell className="input-border border-y p-3 text-sm font-medium">
                  {row[dateColumn.key]}
                </TableCell>

                {/* cell others */}
                {columns.map((col) => (
                  <TableCell
                    key={col.key}
                    className="input-border border-y p-3"
                  >
                    <p
                      className={cn(
                        "min-w-[150px] text-sm font-medium break-word-table",
                        col.key === "accountId" &&
                          "cursor-pointer text-lightPurple",
                      )}
                      onClick={
                        col.key === "accountId"
                          ? () => onControl(row.id)
                          : undefined
                      }
                    >
                      {col.key === "subscription" && row[col.key]
                        ? `${row[col.key]} ${Number(row[col.key]) === 1 ? "GloWave Profile" : "GloWave Profiles"}`
                        : col.key === "CAGenerated"
                          ? `${row[col.key]}€`
                          : row[col.key]}
                    </p>
                  </TableCell>
                ))}
              </TableRow>
            ))
          )}
        </TableBody>
      </Table>

      {/* Pagination */}
      <div className="sticky bottom-0 flex h-[47px] w-full items-center justify-between border-t bg-blackViolet px-4 py-2">
        <div className="hidden flex-1 sm:block"></div>
        {pageCount > 1 && (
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
