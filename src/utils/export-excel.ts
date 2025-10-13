import ExcelJS from "exceljs";
import { saveAs } from "file-saver";

export type ExcelColumn = {
  header: string;
  key: string;
  width?: number;
};

interface ExportExcelOptions<T> {
  data: T[];
  fileName: string;
  sheetName?: string;
  columns: ExcelColumn[];
}

export async function exportToExcel<T>({
  data,
  fileName,
  sheetName = "Sheet1",
  columns,
}: ExportExcelOptions<T>): Promise<void> {
  try {
    // Create workbook & worksheet
    const workbook = new ExcelJS.Workbook();
    const worksheet = workbook.addWorksheet(sheetName);

    // Define columns
    worksheet.columns = columns;

    // Add style to header
    worksheet.getRow(1).eachCell((cell) => {
      cell.font = { bold: true, color: { argb: "FFFFFFFF" } };
      cell.fill = {
        type: "pattern",
        pattern: "solid",
        fgColor: { argb: "FF0070C0" },
      };
      cell.alignment = { horizontal: "center", vertical: "middle" };
      cell.border = {
        top: { style: "thin" },
        bottom: { style: "thin" },
        left: { style: "thin" },
        right: { style: "thin" },
      };
    });

    // Add data to Excel
    worksheet.addRows(data);

    // Create buffer and download
    const buffer = await workbook.xlsx.writeBuffer();
    saveAs(new Blob([buffer]), fileName);
  } catch (err) {
    console.error("Error Export:", err);
    throw err;
  }
}
