import {
  getDocument,
  GlobalWorkerOptions,
  type PDFDocumentProxy,
} from "pdfjs-dist/legacy/build/pdf.mjs";
import worker from "pdfjs-dist/legacy/build/pdf.worker.min.mjs?url";
import { suggestEquipment } from "./equipmentNames";
import type { Equipment } from "@shared/liftkit";

GlobalWorkerOptions.workerSrc = worker;

export async function readEquipmentPdf(
  file: File,
  signal: AbortSignal,
  progress: (status: string) => void
) {
  signal.throwIfAborted();
  const data = await file.arrayBuffer();
  signal.throwIfAborted();
  const task = getDocument({
    data,
    useWasm: false,
    useWorkerFetch: false,
    disableFontFace: true,
    useSystemFonts: true,
    maxImageSize: 24000000,
  });
  // Cancelling the import, replacing the file or closing the dialog frees the worker.
  signal.addEventListener("abort", () => void task.destroy(), { once: true });
  const pdf = await task.promise;
  let catalog: Equipment = { craneModels: [], rigging: [] };
  for (let i = 1; i <= pdf.numPages; i++) {
    signal.throwIfAborted();
    progress(`Reading page ${i} of ${pdf.numPages}…`);
    const page = await pdf.getPage(i);
    const text = await page.getTextContent();
    const lines: string[] = [];
    let row = "";
    for (const item of text.items) {
      if (!("str" in item)) continue;
      row += item.str;
      if (item.hasEOL) {
        lines.push(row);
        row = "";
      }
    }
    if (row) lines.push(row);
    catalog = suggestEquipment(lines, catalog);
    page.cleanup();
  }
  return { catalog, pdf };
}

export type EquipmentDocument = PDFDocumentProxy;
