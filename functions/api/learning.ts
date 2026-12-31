import { authorize, type AuthEnv } from "../../shared/authorize";
import { course } from "../../client/src/portfolio/course";

export async function onRequest({
  request,
  env,
}: {
  request: Request;
  env: AuthEnv;
}) {
  const headers = {
    "Cache-Control": "private, no-store",
    "X-Content-Type-Options": "nosniff",
  };
  try {
    const status =
      request.method === "GET" ? await authorize(request, env) : 405;
    return status === 200
      ? Response.json(course, { headers })
      : new Response(null, { status, headers });
  } catch {
    return new Response(null, { status: 503, headers });
  }
}
