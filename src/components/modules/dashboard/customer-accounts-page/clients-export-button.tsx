import { useState } from "react";
import toast from "react-hot-toast";

import AppIcon from "@/components/app/app-icon";
import { Loading } from "@/components/common/loading";
import Overlay from "@/components/common/overlay";

import useHandleError from "@/hooks/use-handle-error";
import { ClientActions } from "@/services/clients/actions";
import { ExcelColumn, exportToExcel } from "@/utils/export-excel";
import { formatEuroIntl } from "@/utils/format-currency";
import { toDayMonthYear } from "@/utils/format-date-time";

import ButtonAction from "../_components/button-action";

import { getPlan } from ".";

interface AdminExportButtonProps {
  fileName?: string;
}

const ClientsExportButton = ({
  fileName = "Clients",
}: AdminExportButtonProps) => {
  const [loading, setLoading] = useState(false);
  const handleError = useHandleError();

  const fetchAllClients = async () => {
    const res = await ClientActions.GetClients();
    return res.payload.data;
  };

  const handleExport = async () => {
    setLoading(true);

    try {
      const rows = await fetchAllClients();
      if (!rows || rows.length === 0) {
        toast.error("Aucune donnée à exporter!");
        return;
      }

      const excelData = rows.map((item) => ({
        date: toDayMonthYear(item.createdAt),
        accountHolder: `${item.firstName || ""} ${item.lastName || ""}`,
        userId: item.userId,
        subscription: item.membership?.totalGlowave
          ? `${item.membership?.totalGlowave} ${item.membership.totalGlowave === 1 ? "GloWave Profile" : "GloWave Profiles"}`
          : "",
        plan: getPlan(
          item.membership?.tier,
          item.membership?.paymentType,
          item.membership?.isTrial,
        ),
        countGlowaves: item.countGlowaves,
        cardPVC: item.countPVC,
        notificationsSent: item.notificationsSent,
        countTemplates: item.countTemplates,
        CAGenerated: `${formatEuroIntl(item.moneyUsed)}€`,
      }));

      const columns: ExcelColumn[] = [
        { header: "Date création", key: "date", width: 25 },
        { header: "Titulaire du compte", key: "accountHolder", width: 25 },
        { header: "ID du compte", key: "userId", width: 25 },
        { header: "Abonnement", key: "subscription", width: 25 },
        { header: "Plan", key: "plan", width: 25 },
        { header: "GloWave Profile publiées", key: "countGlowaves", width: 25 },
        { header: "Carte PVC", key: "cardPVC", width: 25 },
        {
          header: "Notification envoyées",
          key: "notificationsSent",
          width: 25,
        },
        { header: "Modèles créés", key: "countTemplates", width: 25 },
        { header: "CA généré", key: "CAGenerated", width: 25 },
      ];

      await exportToExcel({
        data: excelData,
        fileName: `${fileName}.xlsx`,
        sheetName: "Clients",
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

export default ClientsExportButton;
