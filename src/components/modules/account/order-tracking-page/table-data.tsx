import AppIcon from "@/components/app/app-icon";
import { Loading } from "@/components/common/loading";
import Pagination from "@/components/common/pagination";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

import { useGeneratePDF } from "@/hooks/use-generate-pdf";
import { cn } from "@/lib/utils";
import { TransactionStatus } from "@/services/transaction/types";
import checkDeliveryStatus from "@/utils/check-delivery-status";
import checkTransactionStatus from "@/utils/check-transaction-status";
import { formatDateForPDF, InvoiceItem } from "@/utils/generate-invoice-pdf";

import type { Item } from "./index";

interface Column {
  key: keyof Item;
  label?: string;
  className?: string;
}

const columns: Column[] = [
  { key: "id", label: "ID" },
  { key: "date", label: "Date" },
  {
    key: "payment",
    label: "Paiement",
  },
  { key: "order", label: "Commande" },
  { key: "article", label: "Article" },
  { key: "status", label: "Statut" },
  { key: "amount", label: "Montant" },
];

interface TableDataProps {
  currentPage: number;
  pageSize: number;
  totalItems: number;
  data: Item[];
  setSearchParams: (params: { [key: string]: string }) => void;
  isLoading: boolean;
  orderBy: "asc" | "desc";
  setOrderBy: React.Dispatch<React.SetStateAction<"asc" | "desc">>;
}

const TableData = ({
  currentPage,
  pageSize,
  totalItems,
  data,
  setSearchParams,
  isLoading,
  orderBy,
  setOrderBy,
}: TableDataProps) => {
  const { generatePDF } = useGeneratePDF();
  const pageCount = Math.ceil(totalItems / pageSize);

  const updatePage = (newPage: number) => {
    const validPage = Math.max(1, Math.min(newPage, pageCount));
    setSearchParams({ page: validPage.toString() });
  };

  const handleDownloadPDF = async (row: Item) => {
    const items: InvoiceItem[] = [
      {
        amount: Number(row.amount.replace(",", ".")),
        description: row.order,
        qty: row.article,
        rate: 0,
      },
    ];

    generatePDF({
      id: row.id,
      items,
      invoiceDate: formatDateForPDF(row.date),
      dueDate: formatDateForPDF(row.date),
    });
  };

  const onSort = () => {
    if (orderBy === "asc") {
      setOrderBy("desc");
    } else {
      setOrderBy("asc");
    }
  };

  return (
    <div className="text-white">
      <Table
        className="input-border border-0 bg-blackViolet"
        style={{ tableLayout: "fixed" }}
      >
        <colgroup>
          <col className="w-[130px]" />
          <col className="w-[110px]" />
          <col className="w-[250px]" />
          <col className="w-[275px]" />
          <col className="w-[70px]" />
          <col className="w-[275px]" />
          <col className="w-[150px]" />
          <col className="w-[70px]" />
        </colgroup>
        <TableHeader>
          <TableRow className="border hover:bg-transparent sm:border-x-0">
            {/* column others */}
            {columns.map((col) => {
              if (col.key === "date") {
                return (
                  <TableHead
                    key={col.key}
                    className={cn(
                      "input-border border-y p-3 text-sm text-lavenderGray",
                    )}
                  >
                    <div className="flex items-center justify-between">
                      <span>{col.label}</span>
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
                );
              }
              return (
                <TableHead
                  key={col.key}
                  className={cn(
                    "input-border border-y p-3 text-sm text-lavenderGray",
                  )}
                >
                  {col.label}
                </TableHead>
              );
            })}
            <TableHead className="input-border border-y p-3"></TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {isLoading ? (
            <TableRow>
              <TableCell
                colSpan={8}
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
              <TableRow
                key={index}
                className="input-border border sm:border-l-0"
              >
                {columns.map((col) => {
                  if (col.key === "payment") {
                    const { color, text } = checkTransactionStatus(
                      row.status as TransactionStatus,
                    );
                    return (
                      <TableCell
                        key={col.key}
                        className="input-border border-y p-3 text-sm font-medium"
                      >
                        <div
                          className={cn("flex items-center gap-[6px]", color)}
                        >
                          <div
                            className="size-[6px] rounded-full"
                            style={{ backgroundColor: "currentcolor" }}
                          ></div>
                          <p className="text-sm font-medium text-white">
                            {text}
                          </p>
                        </div>
                      </TableCell>
                    );
                  }

                  if (col.key === "status") {
                    const { color, text } = checkDeliveryStatus(
                      row.status as TransactionStatus,
                    );
                    return (
                      <TableCell
                        key={col.key}
                        className="input-border border-y p-3 text-sm font-medium"
                      >
                        <div
                          className={cn("flex items-center gap-[6px]", color)}
                        >
                          <div
                            className="size-[6px] rounded-full"
                            style={{ backgroundColor: "currentcolor" }}
                          ></div>
                          <p className="text-sm font-medium text-white">
                            {text}
                          </p>
                        </div>
                      </TableCell>
                    );
                  }

                  if (col.key === "amount") {
                    return (
                      <TableCell
                        key={col.key}
                        className="input-border border-y p-3"
                      >
                        <p
                          className={cn(
                            "min-w-[150px] text-sm font-medium break-word-table",
                          )}
                        >
                          {row[col.key]}€
                        </p>
                      </TableCell>
                    );
                  }
                  return (
                    <TableCell
                      key={col.key}
                      className="input-border border-y p-3"
                    >
                      <p
                        className={cn(
                          "min-w-[150px] text-sm font-medium break-word-table",
                        )}
                      >
                        {row[col.key]}
                      </p>
                    </TableCell>
                  );
                })}
                <TableCell>
                  <button onClick={() => handleDownloadPDF(row)}>
                    <AppIcon
                      src="/assets/sheet-icon.svg#id"
                      width={20}
                      height={20}
                    />
                  </button>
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
