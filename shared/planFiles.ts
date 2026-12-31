// A plan is an input to the drawing workflow only. Results are always PDFs.
export const maxPlanBytes = 10 * 1024 * 1024;
export const planTypes = {
  pdf: "application/pdf",
  xlsx: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
  docx: "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
} as const;
type PlanType = (typeof planTypes)[keyof typeof planTypes];

export const planAccept = Object.entries(planTypes)
  .flatMap(([ext, type]) => ["." + ext, type])
  .join(",");

export function isPlanType(type: string | undefined): type is PlanType {
  return Object.values(planTypes).some(mime => mime === type);
}

export function planFileType(file: File) {
  const extension = file.name.toLowerCase().split(".").pop();
  if (
    !file.name.includes(".") ||
    !extension ||
    !Object.hasOwn(planTypes, extension)
  )
    return;
  const type = planTypes[extension as keyof typeof planTypes];
  // Some mobile pickers report generic binary or ZIP for Office documents.
  if (
    !file.type ||
    file.type === type ||
    file.type === "application/octet-stream" ||
    (type !== planTypes.pdf && file.type === "application/zip")
  )
    return type;
}

export async function looksLikePdf(file: Blob) {
  return (
    (await file.slice(0, 5).text()) === "%PDF-" &&
    (await file.slice(-1024).text()).includes("%%EOF")
  );
}

// Check the ZIP directory for the Office document type without decompressing
// content or evaluating formulas. The renderer must still validate in isolation.
export async function looksLikePlan(file: Blob, type: PlanType) {
  if (!file.size || file.size > maxPlanBytes) return false;
  if (type === planTypes.pdf) return looksLikePdf(file);
  if (file.size < 22) return false;
  const zip = new DataView(await file.arrayBuffer());
  if (zip.getUint32(0, true) !== 0x04034b50) return false;
  // The end record is followed by at most 65535 bytes of archive comment.
  let end = file.size - 22;
  const first = Math.max(0, end - 65535);
  while (end >= first && zip.getUint32(end, true) !== 0x06054b50) end--;
  if (end < first || end + 22 + zip.getUint16(end + 20, true) !== file.size)
    return false;
  const entries = zip.getUint16(end + 10, true);
  let offset = zip.getUint32(end + 16, true);
  if (offset + zip.getUint32(end + 12, true) !== end) return false;
  const expected =
    type === planTypes.xlsx ? "xl/workbook.xml" : "word/document.xml";
  const decoder = new TextDecoder();
  let types = false,
    document = false;
  for (let i = 0; i < entries; i++) {
    if (
      offset + 46 > end ||
      zip.getUint32(offset, true) !== 0x02014b50 ||
      zip.getUint16(offset + 8, true) & 1
    )
      return false;
    const length = zip.getUint16(offset + 28, true);
    const next =
      offset +
      46 +
      length +
      zip.getUint16(offset + 30, true) +
      zip.getUint16(offset + 32, true);
    if (next > end) return false;
    const path = decoder.decode(
      new Uint8Array(zip.buffer, offset + 46, length)
    );
    if (/vbaproject\.bin$/i.test(path)) return false;
    if (path === "[Content_Types].xml") types = true;
    if (path === expected) document = true;
    offset = next;
  }
  return offset === end && types && document;
}
