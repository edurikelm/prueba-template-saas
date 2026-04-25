// Export Module - PDF/Excel utilities
// Usage: Copy to your project

import jsPDF from "jspdf";
import autoTable from "jspdf-autotable";
import * as XLSX from "xlsx";

export interface ExportOptions { filename: string; sheetName?: string; }

export async function exportToPDF<T extends Record<string, unknown>>(
  data: T[],
  columns: { header: string; key: keyof T }[],
  options: ExportOptions
): Promise<Blob> {
  const doc = new jsPDF();
  autoTable(doc, { head: [columns.map((col) => col.header)], body: data.map((row) => columns.map((col) => String(row[col.key] ?? ""))) });
  return doc.output("blob");
}

export async function exportToExcel<T extends Record<string, unknown>>(data: T[], options: ExportOptions): Promise<Blob> {
  const worksheet = XLSX.utils.json_to_sheet(data);
  const workbook = XLSX.utils.book_new();
  XLSX.utils.book_append_sheet(workbook, worksheet, options.sheetName || "Data");
  const excelBuffer = XLSX.write(workbook, { bookType: "xlsx", type: "array" });
  return new Blob([excelBuffer], { type: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet" });
}

export function downloadBlob(blob: Blob, filename: string): void {
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url; a.download = filename; a.click();
  URL.revokeObjectURL(url);
}