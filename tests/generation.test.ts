import test from "node:test";
import assert from "node:assert/strict";
import { onRequest } from "../functions/api/liftkit";
import { maxPlanBytes } from "../shared/generation";

const plan = {
  name: "Example",
  craneModel: "Example crane",
  loadWeight: "4.5",
  workingRadius: "8",
  boomLength: "17",
  rigging: "Example sling",
};
const json = JSON.stringify(plan);
const pdf = "%PDF-1.6\nfixture only\n%%EOF";

function request(
  body?: string,
  type = "application/json",
  token = "Bearer fixture"
) {
  return new Request("https://example.org/api/liftkit", {
    method: body === undefined ? "GET" : "POST",
    body,
    headers: { "Content-Type": type, Authorization: token, Cookie: "private" },
  });
}

function results(...keys: string[]) {
  const data = new FormData();
  for (const key of keys)
    data.append(
      key,
      new Blob([pdf], { type: "application/pdf" }),
      "private-name.pdf"
    );
  return new Response(data, { headers: { "X-Internal": "private" } });
}

function fixture(t: import("node:test").TestContext) {
  const user = { id: "test-user", email_confirmed_at: "2026-01-01" };
  const profile = { id: user.id, verified: true, status: "approved" };
  const forwarded: Request[] = [];
  const service = {
    response: () => results("drawing", "report", "full"),
    async fetch(req: Request) {
      forwarded.push(req);
      return service.response();
    },
  };
  const url = "https://liftkit-test.supabase.co";
  const env = {
    LIFTKIT_ENGINE: service,
    VITE_SUPABASE_URL: url,
    VITE_SUPABASE_PUBLISHABLE_KEY: "sb_publishable_test_only",
  };
  // No network, credentials or real engineering output in these tests.
  t.mock.method(
    globalThis,
    "fetch",
    async (path: string, options: RequestInit) => {
      assert.equal(options.redirect, "manual");
      const headers = new Headers(options.headers);
      if (headers.get("authorization") !== "Bearer fixture")
        return new Response(null, { status: 401 });
      assert.equal(headers.get("apikey"), env.VITE_SUPABASE_PUBLISHABLE_KEY);
      if (path === url + "/auth/v1/user") return Response.json(user);
      assert.equal(
        path,
        url +
          "/rest/v1/liftkit_profiles?select=id,verified,status&id=eq.test-user"
      );
      return Response.json([profile]);
    }
  );
  return {
    user,
    profile,
    forwarded,
    service,
    send: (request: Request) => onRequest({ env, request }),
  };
}

test("no private service is an offline workspace", async () => {
  for (const req of [
    request(),
    request(json),
    request(pdf, "application/pdf"),
  ]) {
    const response = await onRequest({ request: req, env: {} });
    assert.equal(response.status, 503);
    assert.equal(req.bodyUsed, false);
  }
});

test("only currently approved, verified users can generate", async t => {
  const { send, profile, user, forwarded } = fixture(t);
  for (const auth of ["", "Bearer expired"]) {
    assert.equal(
      (await send(request(json, "application/json", auth))).status,
      401
    );
  }
  assert.deepEqual(await (await send(request())).json(), { available: true });
  for (const status of ["pending", "rejected", "revoked"]) {
    profile.status = status;
    assert.equal((await send(request(json))).status, 403);
    assert.equal((await send(request(pdf, "application/pdf"))).status, 403);
  }
  profile.status = "approved";
  profile.id = "another-user";
  assert.equal((await send(request(json))).status, 403);
  profile.id = user.id;
  profile.verified = false;
  assert.equal((await send(request(json))).status, 403);
  profile.verified = true;
  user.email_confirmed_at = "";
  assert.equal((await send(request(json))).status, 403);
  assert.equal(forwarded.length, 0);
});

test("an incomplete draft, unknown fields or invalid file never reach the renderer", async t => {
  const { send, forwarded } = fixture(t);
  for (const body of [
    "{",
    "{}",
    JSON.stringify({ ...plan, name: " " }),
    JSON.stringify({ ...plan, loadWeight: "0" }),
    JSON.stringify({ ...plan, boomLength: "" }),
    JSON.stringify({ ...plan, owner: true }),
  ]) {
    assert.equal((await send(request(body))).status, 400);
  }
  assert.equal((await send(request(pdf, "text/plain"))).status, 415);
  assert.equal((await send(request("invalid", "application/pdf"))).status, 400);
  assert.equal(
    (await send(request("a".repeat(maxPlanBytes + 1), "application/pdf")))
      .status,
    413
  );
  assert.equal(forwarded.length, 0);
});

test("send only the requested input and return only named PDFs", async t => {
  const { send, service, forwarded } = fixture(t);
  const response = await send(request(json));
  assert.equal(response.status, 200);
  assert.equal(response.headers.get("x-internal"), null);
  assert.match(response.headers.get("cache-control")!, /no-store/);
  const files = await response.formData();
  assert.deepEqual(Array.from(files.keys()), ["drawing", "report", "full"]);
  assert.equal((files.get("report") as File).name, "report.pdf");
  assert.equal(new URL(forwarded[0].url).pathname, "/full");
  assert.deepEqual(await forwarded[0].json(), plan);

  service.response = () => results("drawing");
  const drawing = await send(request(pdf, "application/pdf"));
  assert.equal(drawing.status, 200);
  const drawingFiles = await drawing.formData();
  assert.deepEqual(Array.from(drawingFiles.keys()), ["drawing"]);
  assert.equal(await (drawingFiles.get("drawing") as File).text(), pdf);
  assert.equal(new URL(forwarded[1].url).pathname, "/drawing");
  assert.equal(await forwarded[1].text(), pdf);
  for (const req of forwarded) {
    assert.equal(req.redirect, "manual");
    assert.equal(req.headers.get("authorization"), null);
    assert.equal(req.headers.get("cookie"), null);
    assert.equal(req.headers.get("apikey"), null);
  }
});

test("reject incomplete, extra, duplicate or malformed outputs and hide internal errors", async t => {
  const { send, service } = fixture(t);
  const invalid = new FormData();
  invalid.append(
    "drawing",
    new Blob(["not a PDF"], { type: "application/pdf" }),
    "bad.pdf"
  );
  for (const response of [
    () => results("drawing", "report"),
    () => results("drawing", "drawing"),
    () => results("full"),
    () => new Response(invalid),
    () => new Response("private details", { status: 500 }),
    () => {
      throw new Error("private details");
    },
  ]) {
    service.response = response;
    const result = await send(request(pdf, "application/pdf"));
    assert.equal(result.status, 502);
    assert.equal(await result.text(), "");
  }
  service.response = () => results("drawing");
  assert.equal((await send(request(json))).status, 502);
  service.response = () => new Response("private details", { status: 422 });
  const result = await send(request(json));
  assert.equal(result.status, 422);
  assert.equal(await result.text(), "");
});

test("withhold results if the owner revokes access during generation", async t => {
  const { send, profile, service } = fixture(t);
  service.response = () => {
    profile.status = "revoked";
    return results("drawing");
  };
  const result = await send(request(pdf, "application/pdf"));
  assert.equal(result.status, 403);
  assert.equal(await result.text(), "");
});
