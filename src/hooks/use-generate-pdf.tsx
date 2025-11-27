import { useUserStores } from "@/services/user/stores";
import {
  formatDateForPDF,
  generateInvoicePDF,
  InvoiceItem,
} from "@/utils/generate-invoice-pdf";

export const useGeneratePDF = () => {
  const user = useUserStores((state) => state.user);

  const generatePDF = async ({
    id,
    items,
    invoiceDate,
    dueDate,
  }: {
    id: string;
    items: InvoiceItem[];
    invoiceDate: string;
    dueDate: string;
  }) => {
    await generateInvoicePDF({
      id,
      invoiceDate: formatDateForPDF(invoiceDate),
      dueDate: formatDateForPDF(dueDate),
      // client config
      clientName: `${user?.firstName} ${user?.lastName}`.trim(),
      clientAddress: user?.additionalAddress || user?.address || "",
      clientCity: user?.city || "",
      clientPostalCode: user?.postalCode || "",
      clientCountry: user?.country || "",
      items,
      taxRate: 0,
    });
  };

  return { generatePDF };
};
