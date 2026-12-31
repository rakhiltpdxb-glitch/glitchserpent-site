import { authorize, type AuthEnv } from "../../shared/authorize";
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
type Env = AuthEnv & {
  LIFTKIT_ENGINE?: { fetch(request: Request): Promise<Response> };
};
const headers = {
  "Cache-Control": "private, no-store",
  "X-Content-Type-Options": "nosniff",
};
function error(status: number) {
  return new Response(null, { status, headers });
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
