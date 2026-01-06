import { useState } from "react";
import toast from "react-hot-toast";

import AppIcon from "@/components/app/app-icon";
import { Loading } from "@/components/common/loading";
import Overlay from "@/components/common/overlay";

import useHandleError from "@/hooks/use-handle-error";
import { SalesActions } from "@/services/sales/actions";
import { SaleCommissionItem } from "@/services/sales/types";
import checkTransactionStatus from "@/utils/check-transaction-status";
import { ExcelColumn, exportToExcel } from "@/utils/export-excel";
import { toDayMonthYear } from "@/utils/format-date-time";
import getTransactionParentProduct from "@/utils/get-transaction-parent-product";

import ButtonAction from "../_components/button-action";

interface ResellerExportButtonProps {
  fileName?: string;
}

const ResellerCommissionExportButton = ({
  fileName = "ResellersCommission",
}: ResellerExportButtonProps) => {
  const [loading, setLoading] = useState(false);
  const handleError = useHandleError();

  const fetchAllResellersCommission = async (): Promise<
    SaleCommissionItem[]
  > => {
    const res = await SalesActions.GetSaleCommission({
      page: 1,
      limit: 10000,
      type: "COMMISSION",
      accountType: "R",
    });

    return res.payload.data;
  };

  const handleExport = async () => {
    setLoading(true);
    try {
      const rows = await fetchAllResellersCommission();
      if (!rows || rows.length === 0) {
        toast.error("Aucune donnée à exporter!");
        return;
      }

      const excelData = rows.map((item) => {
        const { text } = checkTransactionStatus(item.status);

        return {
          date: toDayMonthYear(item.createdAt),
          accountHolder:
            item.user.firstName +
            " " +
            item.user.lastName,
          accountId: item.user.userId,
          clientId: item.transactionParent?.user?.userId || "",
          transactionId: item.transactionParent?.orderId || "",
          product: getTransactionParentProduct(
            item.transactionParent,
            "dot",
            item.commissionType,
          ),
          commissionPaid:
            (item.transactionParent?.amount || 0).toLocaleString("fr-FR") + " €",
          status: text,
        };
      });

      const columns: ExcelColumn[] = [
        { header: "Date création", key: "date", width: 25 },
        {
          header: "Titulaire du compte",
          key: "accountHolder",
          width: 30,
        },
        { header: "ID revendeur", key: "accountId", width: 30 },
        { header: "ID client", key: "clientId", width: 30 },
        { header: "ID transaction", key: "transactionId", width: 30 },
        { header: "Produit", key: "product", width: 30 },
        { header: "Commissions payées", key: "commissionPaid", width: 25 },
        { header: "Statut", key: "status", width: 20 },
      ];

      await exportToExcel({
        data: excelData,
        fileName: `${fileName}.xlsx`,
        sheetName: "Resellers",
        columns,
      });
    } catch (err) {
      handleError(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex h-[33px] gap-2">
      <ButtonAction
        icon={
          <AppIcon src="/assets/share-icon.svg#id" width={14} height={14} />
        }
        className="h-full w-[33px] rounded-xl border text-lavenderGray"
        onClick={handleExport}
        disabled={loading}
      />

      {loading && (
        <>
          <Overlay isOpen={loading} onClose={() => {}} className="z-[60]" />
          <div className="pointer-events-none fixed inset-0 z-[70] flex items-center justify-center">
            <Loading />
          </div>
        </>
      )}
    </div>
  );
};

export default ResellerCommissionExportButton;
