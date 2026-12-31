export type AuthEnv = {
  VITE_SUPABASE_URL?: string;
  VITE_SUPABASE_PUBLISHABLE_KEY?: string;
};

export const privateHeaders = {
  "Cache-Control": "private, no-store",
  "X-Content-Type-Options": "nosniff",
  "Cross-Origin-Resource-Policy": "same-origin",
  "Content-Security-Policy":
    "default-src 'none'; frame-ancestors 'none'; sandbox",
  "Strict-Transport-Security": "max-age=31536000",
};

export async function authorize(request: Request, env: AuthEnv) {
  // Browser clients use only same-origin fetch. Headers may be absent
  // outside browsers, so the bearer and database checks are still required.
  const site = request.headers.get("Sec-Fetch-Site");
  const origin = request.headers.get("Origin");
  if (
    (site !== null && site !== "same-origin") ||
    (origin !== null && origin !== new URL(request.url).origin)
  )
    return 403;
  const authorization = request.headers.get("Authorization");
  if (
    !authorization ||
    authorization.length > 8192 ||
    !/^Bearer [a-z0-9._~-]+$/i.test(authorization)
  )
    return 401;
  const url = env.VITE_SUPABASE_URL?.replace(/\/$/, "");
  const apikey = env.VITE_SUPABASE_PUBLISHABLE_KEY;
  if (
    !url ||
    !/^https:\/\/[a-z0-9-]+\.supabase\.co$/.test(url) ||
    !apikey?.startsWith("sb_publishable_")
  )
    return 503;
  // Verify the bearer with Auth. Read the current user's own row under RLS
  // on every request, even if an earlier request was approved.
  const options = {
    headers: { authorization, apikey },
    redirect: "manual" as const,
    cache: "no-store" as const,
  };
  const user = await fetch(url + "/auth/v1/user", options);
  if (!user.ok) return user.status >= 500 ? 503 : 401;
  const { id, email_confirmed_at } = (await user.json()) as {
    id: string;
    email_confirmed_at?: string;
  };
  if (!id || !email_confirmed_at) return 403;
  const profile = await fetch(
    url +
      "/rest/v1/liftkit_profiles?select=id,verified,status&id=eq." +
      encodeURIComponent(id),
    options
  );
  if (!profile.ok) return 503;
  const rows = (await profile.json()) as {
    id: string;
    verified: boolean;
    status: string;
  }[];
  return rows.length === 1 &&
    rows[0].id === id &&
    rows[0].verified === true &&
    rows[0].status === "approved"
    ? 200
    : 403;
}
