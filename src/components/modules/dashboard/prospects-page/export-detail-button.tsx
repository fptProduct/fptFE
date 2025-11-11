import { useState } from "react";
import toast from "react-hot-toast";

import CommonButton from "@/components/common/button";

import useHandleError from "@/hooks/use-handle-error";
import { useMembershipStore } from "@/services/membership/stores";
import { ExcelColumn, exportToExcel } from "@/utils/export-excel";

// Local lead type
type Lead = {
  _id: string;
  firstName: string;
  lastName: string;
  email: string;
  phoneNumber?: string;
  address?: string;
  meetingAddress?: string;
  createdAt: string;
};

interface ExportDetailButtonProps {
  fileName?: string;
  lead: Lead | null;
}

const ExportDetailButton = ({
  fileName = "Prospects",
  lead,
}: ExportDetailButtonProps) => {
  const [loading, setLoading] = useState(false);
  const handleError = useHandleError();
  const { tier } = useMembershipStore();

  const handleExport = async () => {
    if (tier === "FREE") {
      toast.error(
        "Votre forfait Free ne permet pas d’exporter des fichiers. Veuillez mettre à niveau votre forfait pour pouvoir utiliser cette fonctionnalité",
      );
      return;
    }
    if (!lead) {
      toast.error("Aucune donnée à exporter!");
      return;
    }

    setLoading(true);
    try {
      // const rows = await fetchAllLeads();

      const columns: ExcelColumn[] = [
        { header: "ID", key: "id", width: 30 },
        { header: "Nom", key: "nom", width: 20 },
        { header: "Prénom", key: "prenom", width: 20 },
        { header: "Téléphone", key: "telephone", width: 20 },
        { header: "Email", key: "email", width: 30 },
        { header: "Adresse", key: "adresse", width: 30 },
        { header: "Lieu de rencontre", key: "adresseRdv", width: 30 },
        // { header: "Date de création", key: "date", width: 25 },
      ];

      await exportToExcel({
        data: [
          {
            id: lead._id,
            nom: lead.lastName,
            prenom: lead.firstName,
            email: lead.email,
            adresse: lead.address,
            adresseRdv: lead.meetingAddress,
            telephone: lead.phoneNumber,
          },
        ],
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
    <CommonButton
      variant="primary"
      className="w-full"
      onClick={handleExport}
      disabled={loading}
    >
      <span className="text-base">Télécharger la fiche contact</span>
    </CommonButton>
  );
};

export default ExportDetailButton;
