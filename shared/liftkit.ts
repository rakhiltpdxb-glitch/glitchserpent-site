import { z } from "zod";

// Use the CSP-compatible validator in both the browser and Pages Function.
z.config({ jitless: true });

const label = z.string().trim().min(1).max(100);
export const credentials = z.strictObject({
  email: z.string().trim().toLowerCase().max(254).email(),
  password: z.string().min(12).max(128),
});
export const signup = credentials.extend({ name: label });
export const login = credentials.extend({ remember: z.boolean().optional() });

export type User = { id: string; email: string; name: string; owner: boolean };
export const decision = z.enum(["approved", "rejected", "revoked"]);
export type Member = Omit<User, "owner"> & {
  status: "pending" | z.infer<typeof decision>;
  verified: boolean;
  created: number;
};

// These are unverified, user-entered values. Drafts may have empty fields.
const dimension = z
  .string()
  .max(24)
  .refine(s => s === "" || (/^\d+(\.\d+)?$/.test(s) && Number(s) > 0));
export const plan = z.strictObject({
  name: label,
  craneModel: z.string().trim().max(100),
  loadWeight: dimension, // metric tonnes
  workingRadius: dimension, // metres
  boomLength: dimension, // metres
  rigging: z.string().trim().max(100),
});
export type Draft = z.infer<typeof plan>;
export type SavedPlan = { id: string; draft: Draft; updated: number };
const labels = z
  .array(label)
  .max(200)
  .transform(values => Array.from(new Set(values)));
export const equipment = z
  .strictObject({ craneModels: labels, rigging: labels })
  .refine(data => data.craneModels.length + data.rigging.length > 0);
export type Equipment = z.infer<typeof equipment>;
