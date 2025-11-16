import toast from "react-hot-toast";

import { useMembershipStore } from "@/services/membership/stores";
import { TeamActions } from "@/services/team/actions";
import { Lead } from "@/services/team/types";
import { ExcelColumn, exportToExcel } from "@/utils/export-excel";
import { formatDateTime } from "@/utils/format-date-time";

interface ExportLeadParams {
  leadId: string;
  fileName?: string;
}

interface ExportAllLeadsParams {
  fileName?: string;
}

export const exportLeadToExcel = async ({
  leadId,
  fileName = "Prospect",
}: ExportLeadParams): Promise<void> => {
  const { tier } = useMembershipStore.getState();

  if (tier === "FREE") {
    toast.error(
      "Votre forfait Free ne permet pas d'exporter des fichiers. Veuillez mettre à niveau votre forfait pour pouvoir utiliser cette fonctionnalité",
    );
    return;
  }

  // Fetch lead detail from API
  const res = await TeamActions.GetLeadDetail(leadId);
  const lead = res.payload;

  if (!lead) {
    toast.error("Aucune donnée à exporter!");
    return;
  }

  const columns: ExcelColumn[] = [
    { header: "Nom", key: "lastName", width: 20 },
    { header: "Prénom", key: "firstName", width: 20 },
    { header: "Email", key: "email", width: 30 },
    { header: "Téléphone", key: "phoneNumber", width: 20 },
    { header: "Date de rencontre", key: "createdAt", width: 25 },
    { header: "Adresse", key: "address", width: 30 },
    { header: "Lieu de rencontre", key: "meetingAddress", width: 30 },
    { header: "Entreprise", key: "companyName", width: 30 },
    { header: "Adresse entreprise", key: "companyAddress", width: 30 },
    { header: "SIRET", key: "companySiret", width: 20 },
    { header: "Poste", key: "companyPosition", width: 30 },
    { header: "Lien web", key: "companyWeb", width: 40 },
    { header: "Notes", key: "adminNotes", width: 30 },
  ];

  await exportToExcel({
    data: [
      {
        ...lead,
        adminNotes: lead.adminNotes?.join("\n") || "",
      },
    ],
    fileName: `${fileName}.xlsx`,
    sheetName: "Prospects",
    columns,
  });
};

export const exportAllLeadsToExcel = async ({
  fileName = "Prospects",
}: ExportAllLeadsParams): Promise<void> => {
  const { tier } = useMembershipStore.getState();

  if (tier === "FREE") {
    toast.error(
      "Votre forfait Free ne permet pas d'exporter des fichiers. Veuillez mettre à niveau votre forfait pour pouvoir utiliser cette fonctionnalité",
    );
    return;
  }

  // Fetch all leads
  const res = await TeamActions.GetLeads();
  const allLeads: Lead[] = res.payload.data;

  if (!allLeads || allLeads.length === 0) {
    toast.error("Aucune donnée à exporter!");
    return;
  }

  const columns: ExcelColumn[] = [
    { header: "Nom", key: "lastName", width: 20 },
    { header: "Prénom", key: "firstName", width: 20 },
    { header: "Email", key: "email", width: 30 },
    { header: "Téléphone", key: "phoneNumber", width: 20 },
    { header: "Date de rencontre", key: "createdAt", width: 25 },
    { header: "Adresse", key: "address", width: 30 },
    { header: "Lieu de rencontre", key: "meetingAddress", width: 30 },
    { header: "Entreprise", key: "companyName", width: 30 },
    { header: "Adresse entreprise", key: "companyAddress", width: 30 },
    { header: "SIRET", key: "companySiret", width: 20 },
    { header: "Poste", key: "companyPosition", width: 30 },
    { header: "Lien web", key: "companyWeb", width: 40 },
    { header: "Notes", key: "adminNotes", width: 30 },
  ];

  const excelData = allLeads.map((lead) => ({
    ...lead,
    createdAt: formatDateTime(lead.createdAt),
    adminNotes: lead.adminNotes?.join("\n") || "",
  }));

  await exportToExcel({
    data: excelData,
    fileName: `${fileName}.xlsx`,
    sheetName: "Prospects",
    columns,
  });
};
