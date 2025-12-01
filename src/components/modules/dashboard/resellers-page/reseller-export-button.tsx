import { useState } from "react";
import toast from "react-hot-toast";

import AppIcon from "@/components/app/app-icon";
import { Loading } from "@/components/common/loading";
import Overlay from "@/components/common/overlay";

import useHandleError from "@/hooks/use-handle-error";
import { SalesActions } from "@/services/sales/actions";
import { ExcelColumn, exportToExcel } from "@/utils/export-excel";
import { toDayMonthYear } from "@/utils/format-date-time";

import ButtonAction from "../_components/button-action";

type Reseller = {
  createdAt: string;
  firstName: string;
  lastName: string;
  userId: string;
};

interface ResellerExportButtonProps {
  fileName?: string;
}

const ResellerExportButton = ({
  fileName = "Resellers",
}: ResellerExportButtonProps) => {
  const [loading, setLoading] = useState(false);
  const handleError = useHandleError();

  const fetchAllResellers = async (): Promise<Reseller[]> => {
    const res = await SalesActions.GetSaleAccount();
    return res.payload.data;
  };

  const handleExport = async () => {
    setLoading(true);
    try {
      const rows = await fetchAllResellers();
      if (!rows || rows.length === 0) {
        toast.error("Aucune donnée à exporter!");
        return;
      }

      const excelData = rows.map((item) => ({
        date: toDayMonthYear(item.createdAt),
        prenom: item.firstName,
        nom: item.lastName,
        userId: item.userId,
      }));

      const columns: ExcelColumn[] = [
        { header: "Date de création", key: "date", width: 25 },
        { header: "Prénom", key: "prenom", width: 20 },
        { header: "Nom", key: "nom", width: 20 },
        { header: "ID du compte", key: "userId", width: 30 },
        { header: "Clients actifs", key: "entreprise", width: 25 },
        { header: "Version essai", key: "adresse", width: 30 },
        {
          header: "Carte PVC",
          key: "adresseComplementaire",
          width: 30,
        },
        { header: "Commission versée", key: "pays", width: 20 },
        { header: "Commission à percevoir", key: "ville", width: 30 },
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
    <>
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
    </>
  );
};

export default ResellerExportButton;
