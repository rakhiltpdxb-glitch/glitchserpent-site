import { planFileType } from "@shared/planFiles";
import { createClient } from "@supabase/supabase-js";
import {
  equipment,
  plan,
  signup,
  login,
  decision,
  type User,
  type Member,
  type SavedPlan,
} from "@shared/liftkit";

export class RequestError extends Error {
  constructor(
    message: string,
    readonly status: number
  ) {
    super(message);
  }
}

const url = import.meta.env.VITE_SUPABASE_URL;
const key = import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY;
const redirect = window.location.origin + "/";
const fragment = new URLSearchParams(location.hash.slice(1));
export const recovering =
  fragment.get("type") === "recovery" && fragment.has("access_token");
export const linkFailed =
  fragment.has("error") || new URLSearchParams(location.search).has("error");

// Keep non-remembered sessions in this browser tab only.
const storage = {
  getItem(name: string) {
    return sessionStorage.getItem(name) ?? localStorage.getItem(name);
  },
  setItem(name: string, value: string) {
    const remember =
      sessionStorage.getItem("liftkit-remember") === "yes" ||
      (!sessionStorage.getItem("liftkit-remember") &&
        localStorage.getItem(name) !== null);
    (remember ? localStorage : sessionStorage).setItem(name, value);
    (remember ? sessionStorage : localStorage).removeItem(name);
  },
  removeItem(name: string) {
    sessionStorage.removeItem(name);
    localStorage.removeItem(name);
  },
};
const client =
  url && key
    ? createClient(url, key, { auth: { storage, flowType: "implicit" } })
    : null;
export const configured = client !== null;
function db() {
  if (!client)
    throw new Error(
      "LiftKit isn’t connected to Supabase yet. Contact the site owner."
    );
  return client;
}
function ended(): never {
  window.dispatchEvent(new Event("session-ended"));
  throw new RequestError("Please sign in again.", 401);
}
function check(error: { message: string; code?: string } | null) {
  if (!error) return;
  if (error.code === "PGRST301" || error.code === "42501") ended();
  if (error.code === "PGRST205" || error.code === "42P01")
    throw new Error("The owner must finish the LiftKit database setup.");
  throw new Error(error.message);
}
export async function register(input: unknown) {
  const result = signup.safeParse(input);
  if (!result.success)
    throw new Error("Use a name, valid email and 12–128 character password.");
  const { name, email, password } = result.data;
  const { data, error } = await db().auth.signUp({
    email,
    password,
    options: { data: { name }, emailRedirectTo: redirect },
  });
  check(error);
  if (data.session) await logout();
}
export async function sendReset(email: string) {
  const { error } = await db().auth.resetPasswordForEmail(email.trim(), {
    redirectTo: redirect,
  });
  check(error);
}
export async function setPassword(password: string) {
  if (password.length < 12 || password.length > 128)
    throw new Error("Use 12–128 characters.");
  const { error } = await db().auth.updateUser({ password });
  check(error);
  // Revoke refresh tokens on all devices after password recovery.
  await logout("global");
}
export async function logout(scope: "local" | "global" = "local") {
  const { error } = await db().auth.signOut({ scope });
  check(error);
  sessionStorage.removeItem("liftkit-remember");
}
export async function signIn(input: unknown) {
  const parsed = login.safeParse(input);
  if (!parsed.success) throw new Error("Enter a valid email and password.");
  const { email, password, remember } = parsed.data;
  sessionStorage.setItem("liftkit-remember", remember ? "yes" : "no");
  const { error } = await db().auth.signInWithPassword({ email, password });
  check(error);
  return profile();
}
export async function profile(expected?: string): Promise<User> {
  const { data, error } = await db().auth.getSession();
  check(error);
  const id = data.session?.user.id;
  if (!id && !expected) throw new RequestError("Please sign in.", 401);
  if (!id || (expected && id !== expected)) ended();
  const { data: row, error: readError } = await db()
    .from("liftkit_profiles")
    .select("id,name,email,owner,status,verified")
    .eq("id", id)
    .maybeSingle();
  check(readError);
  if (!row)
    throw new Error(
      "Profile missing. Ask the owner to check the database setup."
    );
  if (!row.verified || row.status !== "approved") {
    await logout();
    if (expected) ended();
    throw new RequestError(
      !row.verified
        ? "Check your inbox to confirm your email."
        : row.status === "pending"
          ? "Your email is confirmed. Your account is awaiting owner approval."
          : "Access denied. Contact the workspace owner.",
      403
    );
  }
  return { id, name: row.name, email: row.email, owner: row.owner };
}

export async function members(): Promise<Member[]> {
  const { data, error } = await db()
    .from("liftkit_profiles")
    .select("id,name,email,status,verified,created")
    .eq("owner", false)
    .order("created", { ascending: false });
  check(error);
  return (data ?? []).map(row => ({
    ...row,
    created: Date.parse(row.created),
  }));
}
export async function decide(member: Member, status: Member["status"]) {
  const { data, error } = await db()
    .from("liftkit_profiles")
    .update({ status: decision.parse(status) })
    .eq("id", member.id)
    .eq("email", member.email)
    .eq("verified", member.verified)
    .eq("status", member.status)
    .eq("owner", false)
    .select("id")
    .maybeSingle();
  check(error);
  if (!data)
    throw new Error(
      "Access request changed. Refresh requests and review the account again."
    );
}
export async function getEquipment(user_id: string) {
  const { data, error } = await db()
    .from("liftkit_equipment")
    .select("catalog")
    .eq("user_id", user_id)
    .maybeSingle();
  check(error);
  return data
    ? equipment.parse(data.catalog)
    : { craneModels: [], rigging: [] };
}
export async function importEquipment(user_id: string, input: unknown) {
  const result = equipment.safeParse(input);
  if (!result.success)
    throw new Error(
      "Enter up to 200 names per list, with a maximum of 100 characters per name."
    );
  const { error } = await db()
    .from("liftkit_equipment")
    .upsert({ user_id, catalog: result.data });
  check(error);
  return result.data;
}
function saved(row: {
  id: string;
  draft: unknown;
  updated: string;
}): SavedPlan {
  return {
    id: row.id,
    draft: plan.parse(row.draft),
    updated: Date.parse(row.updated),
  };
}
export async function getPlans(user_id: string) {
  const { data, error } = await db()
    .from("liftkit_plans")
    .select("id,draft,updated")
    .eq("user_id", user_id)
    .order("updated", { ascending: false });
  check(error);
  return (data ?? []).map(saved);
}
export async function savePlan(user_id: string, input: unknown, id?: string) {
  const result = plan.safeParse(input);
  if (!result.success)
    throw new Error(
      "Name the plan and enter positive numbers for any measurements."
    );
  const draft = result.data;
  const plans = db().from("liftkit_plans");
  const query = id
    ? plans.update({ draft }).eq("id", id).eq("user_id", user_id)
    : plans.insert({ user_id, draft });
  const { data, error } = await query.select("id,draft,updated").single();
  check(error);
  if (!data) throw new Error("Cannot save this draft.");
  return saved(data);
}

export function message(error: unknown) {
  return error instanceof Error
    ? error.message
    : "Something went wrong. Try again.";
}

// Only the same-origin Pages Function receives the Supabase access token.
// Check the account again in case another tab has changed the session.
async function accessToken(account: string) {
  const { data, error } = await db().auth.getSession();
  check(error);
  const session = data.session;
  if (!session || session.user.id !== account) return ended();
  return session.access_token;
}

export async function requestLearning(account: string, signal: AbortSignal) {
  const response = await fetch("/api/learning", {
    headers: { Authorization: "Bearer " + (await accessToken(account)) },
    redirect: "error",
    mode: "same-origin",
    cache: "no-store",
    signal,
  });
  if (signal.aborted) throw signal.reason;
  if (response.status === 401 || response.status === 403) return ended();
  if (!response.ok) throw new Error("Learning is temporarily unavailable.");
  return response.json();
}

export async function requestEngine(
  account: string,
  signal: AbortSignal,
  body?: File | string
) {
  const type =
    typeof body === "string" ? "application/json" : body && planFileType(body);
  if (body !== undefined && !type) throw new Error("Unsupported plan file.");
  const response = await fetch("/api/liftkit", {
    method: body === undefined ? "GET" : "POST",
    redirect: "error",
    mode: "same-origin",
    cache: "no-store",
    signal,
    body,
    headers: {
      Authorization: "Bearer " + (await accessToken(account)),
      ...(type ? { "Content-Type": type } : {}),
    },
  });
  if (response.status === 401 || response.status === 403) return ended();
  return response;
}

const bookBucket = "liftkit-books";
const bookPath = "lifting-operations.pdf";
export async function hasBook(account: string) {
  await accessToken(account);
  const { data } = await db()
    .storage.from(bookBucket)
    .list("", { search: bookPath });
  return data?.some(file => file.name === bookPath) ?? false;
}

export async function fetchBook(account: string, signal: AbortSignal) {
  const token = await accessToken(account);
  const response = await fetch(
    new URL(
      "/storage/v1/object/authenticated/" + bookBucket + "/" + bookPath,
      url
    ),
    {
      headers: { Authorization: "Bearer " + token, apikey: key },
      cache: "no-store",
      redirect: "error",
      signal,
    }
  );
  if (!response.ok) throw new Error("Book unavailable");
  return response.arrayBuffer();
}

export async function installBook(account: string, file: File) {
  await accessToken(account);
  const { data, error } = await db().rpc("liftkit_book_ready");
  if (error || data !== true)
    throw new Error(
      "Run the setup SQL in your LiftKit project and check that you are signed in as the owner."
    );
  const result = await db().storage.from(bookBucket).upload(bookPath, file, {
    contentType: "application/pdf",
    cacheControl: "0",
    upsert: false,
  });
  if (result.error)
    throw new Error(
      "Upload failed. Check your connection or retry opening the book if it was already uploaded."
    );
}
