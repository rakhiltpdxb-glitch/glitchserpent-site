import {
  completePlan,
  outputs,
  readDocuments,
  type Mode,
} from "../../shared/generation";

import {
  isPlanType,
  looksLikePlan,
  maxPlanBytes,
} from "../../shared/planFiles";

// Cloudflare Pages Function. No engine host, credentials or implementation
// are exposed to the browser. The optional binding is private to the worker.
type Env = {
  VITE_SUPABASE_URL?: string;
  VITE_SUPABASE_PUBLISHABLE_KEY?: string;
  LIFTKIT_ENGINE?: { fetch(request: Request): Promise<Response> };
};
const headers = {
  "Cache-Control": "private, no-store",
  "X-Content-Type-Options": "nosniff",
};
function error(status: number) {
  return new Response(null, { status, headers });
}

async function authorize(request: Request, env: Env) {
  const authorization = request.headers.get("Authorization");
  if (!authorization?.match(/^Bearer [^\s]+$/i)) return 401;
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

async function limitedBody(message: Request | Response, limit: number) {
  if (!message.body || Number(message.headers.get("content-length")) > limit)
    return null;
  const reader = message.body.getReader();
  const chunks: Uint8Array[] = [];
  let size = 0;
  while (true) {
    const { done, value } = await reader.read();
    if (done) break;
    size += value.byteLength;
    if (size > limit) {
      await reader.cancel();
      return null;
    }
    chunks.push(value);
  }
  return new Blob(chunks);
}

export async function onRequest({
  request,
  env,
}: {
  request: Request;
  env: Env;
}) {
  if (!["GET", "POST"].includes(request.method)) return error(405);
  if (!env.LIFTKIT_ENGINE) return error(503);
  try {
    const status = await authorize(request, env);
    if (status !== 200) return error(status);
    if (request.method === "GET")
      return Response.json({ available: true }, { headers });

    const type = request.headers.get("Content-Type")?.split(";")[0].trim();
    let mode: Mode;
    let body: Blob | string;
    if (isPlanType(type)) {
      mode = "drawing";
      const raw = await limitedBody(request, maxPlanBytes);
      if (!raw) return error(413);
      if (!(await looksLikePlan(raw, type))) return error(400);
      body = raw;
    } else if (type === "application/json") {
      mode = "full";
      const raw = await limitedBody(request, 8192);
      if (!raw) return error(413);
      const data = completePlan.safeParse(
        await new Response(raw).json().catch(() => null)
      );
      if (!data.success) return error(400);
      body = JSON.stringify(data.data);
    } else return error(415);

    // Private Service Binding only. Forward neither auth nor browser metadata.
    const result = await env.LIFTKIT_ENGINE.fetch(
      new Request("https://liftkit.internal/" + mode, {
        method: "POST",
        body,
        headers: { "Content-Type": type },
        redirect: "manual",
        signal: request.signal,
      })
    );
    if (result.status === 422) return error(422);
    const contentType = result.headers.get("Content-Type");
    if (
      result.status !== 200 ||
      !contentType?.startsWith("multipart/form-data;")
    )
      return error(502);
    const bytes = await limitedBody(result, 16 * 1024 * 1024);
    if (!bytes) return error(502);
    const parts = await new Response(bytes, {
      headers: { "Content-Type": contentType },
    }).formData();
    const documents = await readDocuments(parts, mode);
    if (!documents) return error(502);
    // Rendering can take time. A revocation during the job must block delivery.
    const deliveryStatus = await authorize(request, env);
    if (deliveryStatus !== 200) return error(deliveryStatus);
    const response = new FormData();
    for (const key of outputs[mode])
      response.append(key, documents[key]!, key + ".pdf");
    return new Response(response, { headers });
  } catch {
    // Never pass through upstream diagnostics or internal addresses.
    return error(502);
  }
}
