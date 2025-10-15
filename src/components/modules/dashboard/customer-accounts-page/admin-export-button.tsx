import { useState } from "react";
import toast from "react-hot-toast";

import AppIcon from "@/components/app/app-icon";

import useHandleError from "@/hooks/use-handle-error";
import { ClientActions } from "@/services/clients/actions";
import { ExcelColumn, exportToExcel } from "@/utils/export-excel";
import { toDayMonthYear } from "@/utils/format-date-time";

import ButtonAction from "../_components/button-action";

type Customer = {
  _id: string;
  email: string;
  firstName: string;
  lastName: string;
  userId: string;
  createdAt: string;
};

interface AdminExportButtonProps {
  fileName?: string;
}

const AdminExportButton = ({
  fileName = "Clients",
}: AdminExportButtonProps) => {
  const [loading, setLoading] = useState(false);
  const handleError = useHandleError();

  const fetchAllClients = async (): Promise<Customer[]> => {
    const res = await ClientActions.GetClients();
    const rows: Customer[] = res.payload.data.map((item) => ({
      _id: item._id,
      email: item.email,
      firstName: item.firstName,
      lastName: item.lastName,
      userId: item.userId,
      createdAt: item.createdAt,
    }));
    return rows;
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
        id: item._id,
        nom: item.lastName,
        prenom: item.firstName,
        email: item.email,
        userId: item.userId,
        date: toDayMonthYear(item.createdAt),
      }));

      const columns: ExcelColumn[] = [
        { header: "Date de création", key: "date", width: 25 },
        { header: "ID", key: "id", width: 30 },
        { header: "Prénom", key: "prenom", width: 20 },
        { header: "Nom", key: "nom", width: 20 },
        { header: "Email", key: "email", width: 30 },
        { header: "ID Utilisateur", key: "userId", width: 25 },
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
    <ButtonAction
      icon={<AppIcon src="/assets/share-icon.svg#id" width={14} height={14} />}
      className="h-full w-[33px] rounded-xl border text-lavenderGray"
      onClick={handleExport}
      disabled={loading}
    />
  );
};

export default AdminExportButton;
