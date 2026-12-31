import type { Equipment } from "@shared/liftkit";

export const equipmentPdfMiB = 30;
export const equipmentPdfBytes = equipmentPdfMiB * 1024 * 1024;

export function names(lines: string) {
  return Array.from(
    new Set(
      lines
        .split(/\r?\n/)
        .map(s => s.trim())
        .filter(Boolean)
    )
  );
}

// These are editable suggestions, never load data. Only accept named fields,
// lists, and common model identifiers. Skip chart rows and certificate details.
const hasLetter = new RegExp("\\p{L}", "u");
const heading =
  /^(crane(?:\s+(?:make\s*\/\s*)?(?:models?|types?|names?)|(?=\s*[:=]|$))|models?|rigging(?:\s+(?:gear|equipment|types?|names?|accessories)|(?=\s*[:=]|$))|sling types?|lifting accessories)(?:\s*[:=–—-]\s*|\s+|$)(.*)$/i;
const model =
  /\b(?:(?:liebherr|grove|tadano|terex|demag|xcmg|sany|kato|kobelco|manitowoc)\s+)?(?:LTM|LTC|LRT|LTR|LR|GMK|GRT|GR|ATF|AC|CC|RT|QY|XCT|SAC|STC|CKE|TC)\s*-?\s*\d[\w.-]*(?:[ /-]+[A-Z]{1,3}\d+)?\b/i;
const gear =
  /\b(?:slings?|shackles?|spreader (?:bars?|beams?)|lifting beams?|chain blocks?|master links?|lifting clamps?)\b/i;
const metadata =
  /\b(?:load charts?|capacity|working radius|boom length|WLL|SWL|serial|certificate|inspection|manufacturer|register|instructions|expiry|date|page|qty|quantity)\b/i;

export function suggestEquipment(
  lines: string[],
  previous?: Equipment
): Equipment {
  const craneModels = new Set(previous?.craneModels);
  const rigging = new Set(previous?.rigging);
  let list: Set<string> | undefined;
  for (const text of lines) {
    const row = text.trim().replace(/^(?:[-•·*]|\d+[.)])\s+/, "");
    if (!row || row.length > 500) continue;
    const match = row.match(heading);
    let value = row;
    if (match) {
      list = /^(crane|model)/i.test(match[1]) ? craneModels : rigging;
      value = match[2].trim();
      if (!value) continue;
    }
    const id = value.match(model)?.[0];
    if (id && (!match || metadata.test(value))) {
      if (craneModels.size < 200) craneModels.add(id);
      continue;
    }
    if (metadata.test(value) || /:/.test(value)) {
      list = undefined;
      continue;
    }
    const target = gear.test(value) ? rigging : list;
    if (!target) continue;
    for (const part of value.split(/[,;|]/)) {
      const name = part
        .replace(/^\d+(?:[.,]\d+)?\s*(?:t|tonnes?|tons?|kg|kN)\s+/i, "")
        .replace(/\s+\d+(?:[.,]\d+)?\s*(?:t|tonnes?|tons?|kg|kN)\b.*$/i, "")
        .trim();
      if (
        target.size < 200 &&
        name.length <= 100 &&
        hasLetter.test(name) &&
        !/^\d+(?:[.,]\d+)?\s*(?:t|kg|kN|m)$/i.test(name)
      )
        target.add(name);
    }
    if (match) list = undefined;
  }
  return { craneModels: Array.from(craneModels), rigging: Array.from(rigging) };
}
