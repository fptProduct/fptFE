import { useState } from "react";
import toast from "react-hot-toast";

import AppIcon from "@/components/app/app-icon";
import CommonButton from "@/components/common/button";

import useHandleError from "@/hooks/use-handle-error";
import { TeamActions } from "@/services/team/actions";
import { ExcelColumn, exportToExcel } from "@/utils/export-excel";
import { formatDateTime } from "@/utils/format-date-time";

type Lead = {
  id: string;
  nom: string;
  prenom: string;
  email: string;
  adresse?: string;
  adresseRdv?: string;
  telephone?: string;
  date: string;
};

interface ClientExportButtonProps {
  fileName?: string;
}

const ClientExportButton = ({
  fileName = "Prospects",
}: ClientExportButtonProps) => {
  const [loading, setLoading] = useState(false);
  const handleError = useHandleError();

  const fetchAllLeads = async (): Promise<Lead[]> => {
    const res = await TeamActions.GetLeads();
    const rows: Lead[] = res.payload.data.map((item) => ({
      id: item._id,
      nom: item.lastName,
      prenom: item.firstName,
      email: item.email,
      telephone: item.phoneNumber,
      adresse: item.address,
      adresseRdv: item.meetingAddress,
      date: formatDateTime(item.createdAt),
    }));
    return rows;
  };

  const handleExport = async () => {
    const rows = await fetchAllLeads();
    if (!rows || rows.length === 0) {
      toast.error("Aucune donnée à exporter!");
      return;
    }

    setLoading(true);
    try {
      const rows = await fetchAllLeads();

      const columns: ExcelColumn[] = [
        { header: "ID", key: "id", width: 30 },
        { header: "Nom", key: "nom", width: 20 },
        { header: "Prénom", key: "prenom", width: 20 },
        { header: "Email", key: "email", width: 30 },
        { header: "Téléphone", key: "telephone", width: 20 },
        { header: "Adresse", key: "adresse", width: 30 },
        { header: "Lieu de recontre", key: "adresseRdv", width: 30 },
        { header: "Date de rencontre", key: "date", width: 25 },
      ];

      await exportToExcel({
        data: rows,
        fileName: `${fileName}.xlsx`,
        sheetName: "Prospects",
        columns,
      });
    } catch (err) {
      handleError(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <CommonButton onClick={handleExport} disabled={loading}>
      <AppIcon src="/assets/share-icon.svg#id" width={18} height={18} />
      <span>Export</span>
    </CommonButton>
  );
};

export default ClientExportButton;
