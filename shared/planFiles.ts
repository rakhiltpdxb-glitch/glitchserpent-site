// A plan is an input to the drawing workflow only. Results are always PDFs.
export const maxPlanMiB = 40;
export const maxPlanBytes = maxPlanMiB * 1024 * 1024;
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
  // Only read the signature and ZIP directory. Avoid a second in-memory
  // copy of the full plan on mobile and in the Pages Function.
  const header = new DataView(await file.slice(0, 4).arrayBuffer());
  if (header.getUint32(0, true) !== 0x04034b50) return false;
  // The 22-byte end record can have up to 65535 bytes of comment.
  const tail = new DataView(await file.slice(-(22 + 65535)).arrayBuffer());
  let record = tail.byteLength - 22;
  while (record >= 0 && tail.getUint32(record, true) !== 0x06054b50) record--;
  if (
    record < 0 ||
    record + 22 + tail.getUint16(record + 20, true) !== tail.byteLength
  )
    return false;
  const entries = tail.getUint16(record + 10, true);
  // Bound work and declared expansion before handing off to the isolated
  // renderer. It must independently enforce limits while decompressing.
  if (
    entries > 10000 ||
    tail.getUint32(record + 4, true) !== 0 ||
    tail.getUint16(record + 8, true) !== entries
  )
    return false;
  const paths = new Set<string>();
  let expanded = 0;
  const end = file.size - tail.byteLength + record;
  let offset = tail.getUint32(record + 16, true);
  if (offset + tail.getUint32(record + 12, true) !== end) return false;
  const expected =
    type === planTypes.xlsx ? "xl/workbook.xml" : "word/document.xml";
  const decoder = new TextDecoder();
  let types = false,
    document = false;
  let base = 0;
  let zip: DataView | undefined;
  for (let i = 0; i < entries; i++) {
    if (offset + 46 > end) return false;
    // Bound each read, leaving room for the header and any 16-bit name.
    if (!zip || base + zip.byteLength < Math.min(end, offset + 46 + 65535)) {
      base = offset;
      const block = file.slice(base, Math.min(end, base + 128 * 1024));
      zip = new DataView(await block.arrayBuffer());
    }
    const pos = offset - base;
    if (
      zip.getUint32(pos, true) !== 0x02014b50 ||
      zip.getUint16(pos + 8, true) & 1
    )
      return false;
    expanded += zip.getUint32(pos + 24, true);
    const length = zip.getUint16(pos + 28, true);
    if (
      !length ||
      length > 1024 ||
      expanded > 256 * 1024 * 1024 ||
      ![0, 8].includes(zip.getUint16(pos + 10, true))
    )
      return false;
    const next =
      offset +
      46 +
      length +
      zip.getUint16(pos + 30, true) +
      zip.getUint16(pos + 32, true);
    if (next > end) return false;
    const path = decoder.decode(new Uint8Array(zip.buffer, pos + 46, length));
    if (
      /^[\/]|[\\:\u0000-\u001f]/.test(path) ||
      path.split("/").some(part => part === ".." || part === ".") ||
      paths.has(path)
    )
      return false;
    paths.add(path);
    if (/vbaproject\.bin$/i.test(path)) return false;
    if (path === "[Content_Types].xml") types = true;
    if (path === expected) document = true;
    offset = next;
  }
  return offset === end && types && document;
}
