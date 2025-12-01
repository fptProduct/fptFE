import jsPDF from "jspdf";

import logoUrl from "@/assets/Logo.svg?url";

export const DEFAULT_PDF_CONFIG = {
  companyName: "Glowave",
  yourName: "Glowave",
  companyAddress: "123 Main St, Anytown, USA",
  companyCity: "Anytown",
  companyPostalCode: "12345",
  companyCountry: "USA",
};

export interface InvoiceItem {
  description: string;
  qty: number;
  rate: number;
  amount: number;
}

export interface InvoiceData {
  // default config
  yourName?: string;
  companyName?: string;
  companyAddress?: string;
  companyCity?: string;
  companyPostalCode?: string;
  companyCountry?: string;
  // client config
  clientName?: string;
  clientAddress?: string;
  clientCity?: string;
  clientPostalCode?: string;
  clientCountry?: string;
  items?: InvoiceItem[];
  taxRate?: number;
  id: string;
  invoiceDate: string;
  dueDate: string;
}

export const formatDateForPDF = (date: string) => {
  const dateParts = date.split("/");
  if (dateParts.length === 3) {
    const [day, month, year] = dateParts;
    const dateObj = new Date(`${year}-${month}-${day}`);
    return dateObj.toISOString();
  } else {
    return date;
  }
};

function loadImageAsDataUrl(src: string): Promise<string> {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.crossOrigin = "anonymous";
    img.onload = () => {
      const canvas = document.createElement("canvas");
      canvas.width = img.width;
      canvas.height = img.height;
      const ctx = canvas.getContext("2d");
      if (ctx) {
        ctx.drawImage(img, 0, 0);
        resolve(canvas.toDataURL("image/png"));
      } else {
        reject(new Error("Could not get canvas context"));
      }
    };
    img.onerror = reject;
    img.src = src;
  });
}

export async function generateInvoicePDF(data: InvoiceData) {
  const doc = new jsPDF();
  const pageWidth = doc.internal.pageSize.getWidth();
  const pageHeight = doc.internal.pageSize.getHeight();
  const margin = 20;
  let yPos = margin;

  const checkPageBreak = (requiredHeight: number) => {
    if (yPos + requiredHeight > pageHeight - margin) {
      doc.addPage();
      yPos = margin;
      return true;
    }
    return false;
  };

  // Colors
  const darkGray: [number, number, number] = [60, 60, 60];
  const lightGray: [number, number, number] = [150, 150, 150];
  const mediumGray: [number, number, number] = [120, 120, 120];
  const headerBg: [number, number, number] = [101, 101, 101];
  const totalBg: [number, number, number] = [225, 225, 225];

  // Header section - Logo and INVOICE on same row
  const logoWidth = 20;
  const logoHeight = 20;
  try {
    const logoDataUrl = await loadImageAsDataUrl(logoUrl);
    doc.addImage(logoDataUrl, "PNG", margin, yPos, logoWidth, logoHeight);
  } catch (error) {
    console.warn("Could not load logo:", error);
  }

  doc.setFontSize(32);
  doc.setTextColor(darkGray[0], darkGray[1], darkGray[2]);
  doc.text("INVOICE", pageWidth - margin, yPos + logoHeight / 2, {
    align: "right",
  });
  yPos += logoHeight + 8;

  // Company info (left side) - Row 1
  doc.setFontSize(16);
  doc.setFont("helvetica", "bold");
  doc.text(data.companyName || DEFAULT_PDF_CONFIG.companyName, margin, yPos);
  yPos += 8;

  doc.setFontSize(10);
  doc.setFont("helvetica", "normal");
  doc.setTextColor(lightGray[0], lightGray[1], lightGray[2]);
  const companyInfo = [
    data.yourName || DEFAULT_PDF_CONFIG.yourName,
    data.companyAddress || DEFAULT_PDF_CONFIG.companyAddress,
    data.companyCity && data.companyPostalCode
      ? `${data.companyCity}, ${data.companyPostalCode}`
      : data.companyCity || DEFAULT_PDF_CONFIG.companyCity,
    data.companyCountry || DEFAULT_PDF_CONFIG.companyCountry,
  ];

  companyInfo.forEach((line) => {
    if (line) {
      doc.text(line, margin, yPos);
      yPos += 5;
    }
  });

  yPos += 10;

  // Row 2: Two columns side by side
  // Left column: Bill To section
  const billToStartY = yPos;
  doc.setFontSize(12);
  doc.setFont("helvetica", "bold");
  doc.setTextColor(darkGray[0], darkGray[1], darkGray[2]);
  doc.text("Bill To:", margin, billToStartY);
  let billToY = billToStartY + 8;

  doc.setFontSize(10);
  doc.setFont("helvetica", "normal");
  doc.setTextColor(lightGray[0], lightGray[1], lightGray[2]);
  const clientInfo = [
    data.clientName || "",
    data.clientAddress || "",
    data.clientCity && data.clientPostalCode
      ? `${data.clientCity}, ${data.clientPostalCode}`
      : data.clientCity || "",
    data.clientCountry || "",
  ];

  clientInfo.forEach((line) => {
    if (line) {
      doc.text(line, margin, billToY);
      billToY += 5;
    }
  });

  // Right column: Invoice details
  const invoiceDetailsX = pageWidth - margin - 80;
  let invoiceY = billToStartY;

  doc.setFontSize(10);
  doc.setFont("helvetica", "normal");
  doc.setTextColor(darkGray[0], darkGray[1], darkGray[2]);

  const invoiceNumber = data.id || "INV-12";

  const invoiceDate = new Date(data.invoiceDate || "").toLocaleDateString(
    "fr-FR",
    {
      year: "numeric",
      month: "short",
      day: "numeric",
    },
  );
  const dueDate = new Date(new Date(data.dueDate || "")).toLocaleDateString(
    "fr-FR",
    {
      year: "numeric",
      month: "short",
      day: "numeric",
    },
  );

  doc.text("Invoice#", invoiceDetailsX, invoiceY);
  doc.setTextColor(lightGray[0], lightGray[1], lightGray[2]);
  doc.text(invoiceNumber, invoiceDetailsX + 40, invoiceY);
  invoiceY += 7;

  doc.setTextColor(darkGray[0], darkGray[1], darkGray[2]);
  doc.text("Invoice Date", invoiceDetailsX, invoiceY);
  doc.setTextColor(lightGray[0], lightGray[1], lightGray[2]);
  doc.text(invoiceDate, invoiceDetailsX + 40, invoiceY);
  invoiceY += 7;

  doc.setTextColor(darkGray[0], darkGray[1], darkGray[2]);
  doc.text("Due Date", invoiceDetailsX, invoiceY);
  doc.setTextColor(lightGray[0], lightGray[1], lightGray[2]);
  doc.text(dueDate, invoiceDetailsX + 40, invoiceY);

  // Update yPos to the bottom of row 2 for table positioning
  yPos = Math.max(billToY, invoiceY) + 15;

  // Table header
  // Calculate available width (pageWidth - 2*margin - padding)
  const availableWidth = pageWidth - 2 * margin - 10;
  const colWidths = {
    description: availableWidth * 0.55,
    qty: availableWidth * 0.15,
    rate: availableWidth * 0.15,
    amount: availableWidth * 0.15,
  };
  const tableStartX = margin;
  const tableWidth = pageWidth - 2 * margin;

  // Check page break before table header
  checkPageBreak(20);

  // Header background
  doc.setFillColor(headerBg[0], headerBg[1], headerBg[2]);
  doc.rect(tableStartX, yPos - 8, tableWidth, 10, "F");

  // Header text
  doc.setFontSize(10);
  doc.setFont("helvetica", "bold");
  doc.setTextColor(255, 255, 255);
  doc.text("Item Description", tableStartX + 5, yPos - 2);
  const qtyX = tableStartX + colWidths.description + colWidths.qty / 2;
  const rateX =
    tableStartX + colWidths.description + colWidths.qty + colWidths.rate / 2;
  const amountX =
    tableStartX +
    colWidths.description +
    colWidths.qty +
    colWidths.rate +
    colWidths.amount / 2;
  doc.text("Qty", qtyX, yPos - 2, { align: "center" });
  doc.text("Rate", rateX, yPos - 2, { align: "center" });
  doc.text("Amount", amountX, yPos - 2, { align: "center" });

  yPos += 10;

  // Table rows
  doc.setFontSize(10);
  doc.setFont("helvetica", "normal");
  doc.setTextColor(lightGray[0], lightGray[1], lightGray[2]);

  // Prepare items list
  const items: InvoiceItem[] = data.items || [];

  // Render items
  let totalAmount = 0;
  const lineHeight = 5;
  items.forEach((item, index) => {
    const descriptionX = tableStartX + 5;
    const qtyX = tableStartX + colWidths.description + colWidths.qty / 2;
    const rateX =
      tableStartX + colWidths.description + colWidths.qty + colWidths.rate / 2;
    const amountX =
      tableStartX +
      colWidths.description +
      colWidths.qty +
      colWidths.rate +
      colWidths.amount / 2;

    // Handle text wrapping for description
    const descriptionWidthMm = colWidths.description - 10;
    const descriptionLines = doc.splitTextToSize(
      item.description,
      descriptionWidthMm,
    );
    const estimatedItemHeight = descriptionLines.length * lineHeight + 4;

    // Check page break before rendering item
    if (checkPageBreak(estimatedItemHeight)) {
      // Redraw table header on new page
      doc.setFillColor(headerBg[0], headerBg[1], headerBg[2]);
      doc.rect(tableStartX, yPos - 8, tableWidth, 10, "F");
      doc.setFontSize(10);
      doc.setFont("helvetica", "bold");
      doc.setTextColor(255, 255, 255);
      doc.text("Item Description", tableStartX + 5, yPos - 2);
      doc.text("Qty", qtyX, yPos - 2, { align: "center" });
      doc.text("Rate", rateX, yPos - 2, { align: "center" });
      doc.text("Amount", amountX, yPos - 2, { align: "center" });
      yPos += 10;
    }

    // Calculate the height needed for this item (based on description lines)
    const itemPaddingTop = 4;
    const itemPaddingBottom = index ? -4 : 0;
    const numLines = descriptionLines.length;
    const contentHeight = numLines * lineHeight;
    const itemHeight = contentHeight + itemPaddingTop + itemPaddingBottom;
    const itemStartY = yPos;

    // Calculate center Y position - midpoint of the description content
    // Description starts at itemStartY + itemPaddingTop
    // Description ends at itemStartY + itemPaddingTop + (numLines - 1) * lineHeight
    // Center of description = start + (end - start) / 2
    const descriptionStartY = itemStartY + itemPaddingTop;
    const descriptionEndY = descriptionStartY + (numLines - 1) * lineHeight;
    const centerY =
      descriptionStartY + (descriptionEndY - descriptionStartY) / 2;

    // Render description with text wrap, starting from calculated position with padding
    // Ensure text color is set for description
    doc.setFontSize(10);
    doc.setFont("helvetica", "normal");
    doc.setTextColor(lightGray[0], lightGray[1], lightGray[2]);
    descriptionLines.forEach((line: string, lineIndex: number) => {
      doc.text(line, descriptionX, descriptionStartY + lineIndex * lineHeight);
    });

    // Render Qty, Rate, Amount centered vertically with the description
    // Ensure text color is set for Qty, Rate, Amount
    doc.setTextColor(lightGray[0], lightGray[1], lightGray[2]);
    doc.text(item.qty.toString(), qtyX, centerY, { align: "center" });
    doc.text(item.rate.toFixed(2), rateX, centerY, { align: "center" });
    doc.text(item.amount.toFixed(2), amountX, centerY, { align: "center" });

    totalAmount += item.amount;
    // Space before divider
    yPos = itemStartY + itemHeight + 4;

    // Add divider between items (except after last item)
    if (index < items.length - 1) {
      doc.setDrawColor(lightGray[0], lightGray[1], lightGray[2]);
      doc.line(tableStartX, yPos, tableStartX + tableWidth, yPos);
      // Space after divider
      yPos += 4;
    }
  });

  // Separator line (after all items)
  yPos += 2;
  doc.setDrawColor(lightGray[0], lightGray[1], lightGray[2]);
  doc.line(tableStartX, yPos, tableStartX + tableWidth, yPos);
  yPos += 10;

  // Summary section (right aligned)
  const totalBarPadding = 5;
  const summaryWidth = 85;
  const totalBarWidth = summaryWidth + totalBarPadding * 2;
  const totalBarX = pageWidth - margin - totalBarWidth;
  const summaryX = totalBarX + totalBarPadding;

  // Check page break before summary section
  checkPageBreak(40);

  doc.setFontSize(10);
  doc.setFont("helvetica", "normal");

  const subtotal = totalAmount;
  const taxRate = data.taxRate ?? 0.1;
  const tax = subtotal * taxRate;
  const total = subtotal + tax;

  // Label with lighter color
  doc.setFont("helvetica", "normal");
  doc.setTextColor(mediumGray[0], mediumGray[1], mediumGray[2]);
  doc.text("Sub Total", summaryX, yPos);
  // Value with darker color and bold
  doc.setFont("helvetica", "bold");
  doc.setTextColor(darkGray[0], darkGray[1], darkGray[2]);
  doc.text(
    subtotal.toFixed(2),
    summaryX + summaryWidth - totalBarPadding,
    yPos,
    {
      align: "right",
    },
  );
  yPos += 7;

  // Label with lighter color
  doc.setFont("helvetica", "normal");
  doc.setTextColor(mediumGray[0], mediumGray[1], mediumGray[2]);
  doc.text(`Sale Tax (${(taxRate * 100).toFixed(0)}%)`, summaryX, yPos);
  // Value with darker color and bold
  doc.setFont("helvetica", "bold");
  doc.setTextColor(darkGray[0], darkGray[1], darkGray[2]);
  doc.text(tax.toFixed(2), summaryX + summaryWidth - totalBarPadding, yPos, {
    align: "right",
  });
  yPos += 10;

  // Total bar with padding
  doc.setFillColor(totalBg[0], totalBg[1], totalBg[2]);
  doc.rect(totalBarX, yPos - 8, totalBarWidth, 10, "F");

  doc.setFontSize(10);
  doc.setFont("helvetica", "bold");
  doc.setTextColor(darkGray[0], darkGray[1], darkGray[2]);
  doc.text("TOTAL", summaryX, yPos - 2);
  doc.text(
    `€ ${total.toFixed(2)}`,
    summaryX + summaryWidth - totalBarPadding,
    yPos - 2,
    {
      align: "right",
    },
  );

  // Save PDF
  const fileName = `Invoice-${invoiceNumber}-${new Date().toISOString().split("T")[0]}.pdf`;
  doc.save(fileName);
}
