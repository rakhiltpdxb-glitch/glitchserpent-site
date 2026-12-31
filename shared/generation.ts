import { plan } from "./liftkit";
import { looksLikePdf } from "./planFiles";

export type Mode = "full" | "drawing";
export const outputs = {
  full: ["drawing", "report", "full"],
  drawing: ["drawing"],
} as const;
export type Output = (typeof outputs.full)[number];
export type Documents = Partial<Record<Output, Blob>>;

// Drafts may be incomplete. A generation request must contain every field.
export const completePlan = plan.refine(data =>
  Object.values(data).every(value => value.length > 0)
);

// Rebuild responses from the expected PDF parts only. Reject unexpected parts,
// duplicates and incomplete results, including reports in drawing-only mode.
export async function readDocuments(body: FormData, mode: Mode) {
  const keys = outputs[mode];
  const documents: Documents = {};
  if (Array.from(body.keys()).length !== keys.length) return null;
  for (const key of keys) {
    const file = body.get(key);
    if (
      !(file instanceof Blob) ||
      file.type !== "application/pdf" ||
      !(await looksLikePdf(file))
    )
      return null;
    documents[key] = file;
  }
  return documents;
}
