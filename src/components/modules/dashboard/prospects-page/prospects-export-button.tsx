// import { useState } from "react";
// import toast from "react-hot-toast";

// import AppIcon from "@/components/app/app-icon";
// import CommonButton from "@/components/common/button";

// import useHandleError from "@/hooks/use-handle-error";
// import { useMembershipStore } from "@/services/membership/stores";
// import { TeamActions } from "@/services/team/actions";
// import { ExcelColumn, exportToExcel } from "@/utils/export-excel";
// import { formatDateTime } from "@/utils/format-date-time";

// type Lead = {
//   nom: string;
//   prenom: string;
//   email: string;
//   adresse?: string;
//   adresseRdv?: string;
//   telephone?: string;
//   date: string;
// };

// interface ClientExportButtonProps {
//   fileName?: string;
// }

// const ProspectsExportButton = ({
//   fileName = "Prospects",
// }: ClientExportButtonProps) => {
//   const [loading, setLoading] = useState(false);
//   const handleError = useHandleError();
//   const { tier } = useMembershipStore();

//   const fetchAllLeads = async (): Promise<Lead[]> => {
//     const res = await TeamActions.GetLeads();
//     const rows: Lead[] = res.payload.data.map((item) => ({
//       nom: item.lastName,
//       prenom: item.firstName,
//       email: item.email,
//       telephone: item.phoneNumber,
//       adresse: item.address,
//       adresseRdv: item.meetingAddress,
//       date: formatDateTime(item.createdAt),
//     }));
//     return rows;
//   };

//   const handleExport = async () => {
//     if (tier === "FREE") {
//       toast.error(
//         "Votre forfait Free ne permet pas d’exporter des fichiers. Veuillez mettre à niveau votre forfait pour pouvoir utiliser cette fonctionnalité",
//       );
//       return false;
//     }
//     const rows = await fetchAllLeads();
//     if (!rows || rows.length === 0) {
//       toast.error("Aucune donnée à exporter!");
//       return;
//     }

//     setLoading(true);
//     try {
//       const rows = await fetchAllLeads();

//       const columns: ExcelColumn[] = [
//         { header: "Nom", key: "nom", width: 20 },
//         { header: "Prénom", key: "prenom", width: 20 },
//         { header: "Email", key: "email", width: 30 },
//         { header: "Téléphone", key: "telephone", width: 20 },
//         { header: "Date de rencontre", key: "date", width: 25 },
//         { header: "Adresse", key: "adresse", width: 30 },
//         { header: "Lieu de recontre", key: "adresseRdv", width: 30 },
//       ];

//       await exportToExcel({
//         data: rows,
//         fileName: `${fileName}.xlsx`,
//         sheetName: "Prospects",
//         columns,
//       });
//     } catch (err) {
//       handleError(err);
//     } finally {
//       setLoading(false);
//     }
//   };

//   return (
//     <CommonButton onClick={handleExport} disabled={loading}>
//       <AppIcon src="/assets/share-icon.svg#id" width={18} height={18} />
//       <span>Export</span>
//     </CommonButton>
//   );
// };

// export default ProspectsExportButton;
