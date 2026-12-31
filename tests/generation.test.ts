import test from "node:test";
import assert from "node:assert/strict";
import { onRequest } from "../functions/api/liftkit";
import {
  looksLikePlan,
  maxPlanBytes,
  planFileType,
  planTypes,
} from "../shared/planFiles";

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
  body?: string | Blob,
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
    env,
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
  assert.equal(forwarded.length, 0);
});

test("plans up to 40 MiB reach the drawing service and one extra byte is rejected", async t => {
  const { send, forwarded, service } = fixture(t);
  service.response = () => results("drawing");
  const mib = 1024 * 1024;
  const block = new Blob([new Uint8Array(mib)]);
  function sizedPdf(size: number) {
    return new Blob([
      "%PDF-1.7\n",
      ...Array(size - 1).fill(block),
      block.slice(0, mib - 14),
      "%%EOF",
    ]);
  }
  assert.equal(maxPlanBytes, 40 * mib);
  for (const size of [30, 40]) {
    const source = sizedPdf(size);
    assert.equal(source.size, size * mib);
    assert.equal((await send(request(source, planTypes.pdf))).status, 200);
    assert.equal((await forwarded.pop()!.blob()).size, source.size);
  }
  const oversize = new Blob([sizedPdf(40), " "]);
  assert.equal(await looksLikePlan(oversize, planTypes.pdf), false);
  assert.equal((await send(request(oversize, planTypes.pdf))).status, 413);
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

// Minimal stored ZIP entries exercise the container check without including
// any user plans, actual calculations or an Office parser in the public site.
function office(...paths: string[]) {
  const parts: Buffer[] = [];
  const directory: Buffer[] = [];
  let offset = 0;
  for (const path of ["[Content_Types].xml", ...paths]) {
    const name = Buffer.from(path);
    const local = Buffer.alloc(30);
    local.writeUInt32LE(0x04034b50);
    local.writeUInt16LE(20, 4);
    local.writeUInt16LE(name.length, 26);
    parts.push(local, name);
    const record = Buffer.alloc(46);
    record.writeUInt32LE(0x02014b50);
    record.writeUInt16LE(20, 4);
    record.writeUInt16LE(20, 6);
    record.writeUInt16LE(name.length, 28);
    record.writeUInt32LE(offset, 42);
    directory.push(record, name);
    offset += local.length + name.length;
  }
  const index = Buffer.concat(directory);
  const end = Buffer.alloc(22);
  end.writeUInt32LE(0x06054b50);
  end.writeUInt16LE(paths.length + 1, 8);
  end.writeUInt16LE(paths.length + 1, 10);
  end.writeUInt32LE(index.length, 12);
  end.writeUInt32LE(offset, 16);
  return new Blob([Buffer.concat([...parts, index, end])]);
}

test("Excel and Word plans request only a drawing and preserve the document type", async t => {
  const { send, service, forwarded } = fixture(t);
  for (const [extension, source] of [
    ["xlsx", office("xl/workbook.xml")],
    ["docx", office("word/document.xml")],
  ] as const) {
    const type = planTypes[extension];
    const file = new File([source], "plan." + extension, {
      type: "application/zip",
    });
    assert.equal(planFileType(file), type);
    service.response = () => results("drawing");
    const response = await send(request(file, type));
    assert.equal(response.status, 200);
    assert.deepEqual(Array.from((await response.formData()).keys()), [
      "drawing",
    ]);
    const forwardedPlan = forwarded.at(-1)!;
    assert.equal(new URL(forwardedPlan.url).pathname, "/drawing");
    assert.equal(forwardedPlan.headers.get("Content-Type"), type);
    assert.deepEqual(
      await forwardedPlan.arrayBuffer(),
      await file.arrayBuffer()
    );
    service.response = () => results("drawing", "report");
    assert.equal((await send(request(file, type))).status, 502);
  }
});

test("reject unsupported, mislabeled and incomplete Office plans before rendering", async t => {
  const { send, forwarded } = fixture(t);
  const sheet = office("xl/workbook.xml");
  assert.equal(planFileType(new File([sheet], "plan.xlsm")), undefined);
  assert.equal(
    planFileType(new File([sheet], "plan.pdf", { type: planTypes.xlsx })),
    undefined
  );
  for (const source of [
    sheet,
    sheet.slice(0, 35),
    office("word/document.xml", "word/vbaProject.bin"),
    new Blob([pdf]),
  ])
    assert.equal((await send(request(source, planTypes.docx))).status, 400);
  assert.equal((await send(request(sheet, "application/zip"))).status, 415);
  assert.equal(forwarded.length, 0);
});

test("check all Office directory blocks without reading the full archive", async () => {
  const paths = Array.from(
    { length: 2500 },
    (_, i) => "xl/media/image" + i + ".png"
  );
  const sheet = office(...paths, "xl/workbook.xml");
  assert.ok(sheet.size > 256 * 1024);
  assert.equal(await looksLikePlan(sheet, planTypes.xlsx), true);
  assert.equal(
    await looksLikePlan(
      office(...paths, "xl/workbook.xml", "xl/vbaProject.bin"),
      planTypes.xlsx
    ),
    false
  );
});

test("learning verifies each request without an engine and never caches lessons", async t => {
  const { env, profile, user } = fixture(t);
  const { onRequest: learning } = await import("../functions/api/learning");
  async function read(status: number, token = "Bearer fixture") {
    const res = await learning({
      env,
      request: new Request("https://example.org/api/learning", {
        headers: { authorization: token },
      }),
    });
    assert.equal(res.status, status);
    assert.equal(res.headers.get("cache-control"), "private, no-store");
    if (status !== 200) assert.equal(await res.text(), "");
    return res;
  }
  await read(401, "");
  await read(401, "Bearer invalid");
  user.email_confirmed_at = "";
  await read(403);
  user.email_confirmed_at = "2026-01-01";
  profile.verified = false;
  await read(403);
  profile.verified = true;
  profile.status = "pending";
  await read(403);
  profile.status = "approved";
  const result = await (await read(200)).json();
  assert.equal(result.all.length, 83);
  assert.equal(result.topics.length, 7);
  profile.status = "denied";
  await read(403);
});

test("private APIs reject foreign browser origins before contacting Auth", async t => {
  const { env } = fixture(t);
  const { onRequest: learning } = await import("../functions/api/learning");
  const calls = t.mock.method(globalThis, "fetch", async () =>
    Response.error()
  );
  for (const handle of [learning, onRequest]) {
    for (const [key, value, expected] of [
      ["Origin", "https://other.example.org", 403],
      ["Origin", "null", 403],
      ["Sec-Fetch-Site", "cross-site", 403],
      ["Sec-Fetch-Site", "same-site", 403],
      ["Authorization", "Bearer " + "a".repeat(8200), 401],
      ["Authorization", "Bearer one,two", 401],
    ] as const) {
      const req = request();
      req.headers.set(key, value);
      const response = await handle({ request: req, env });
      assert.equal(response.status, expected);
      assert.equal(
        response.headers.get("cross-origin-resource-policy"),
        "same-origin"
      );
      assert.equal(await response.text(), "");
    }
  }
  assert.equal(calls.mock.callCount(), 0);
});

test("approved same-origin requests still reach the service", async t => {
  const { send } = fixture(t);
  const req = request(json);
  req.headers.set("Origin", "https://example.org");
  req.headers.set("Sec-Fetch-Site", "same-origin");
  assert.equal((await send(req)).status, 200);
});

test("reject ambiguous Office paths and excessive declared expansion", async () => {
  for (const path of [
    "../file",
    "/file",
    "word\\file",
    "word/../file",
    "word/document.xml",
  ]) {
    assert.equal(
      await looksLikePlan(office("word/document.xml", path), planTypes.docx),
      false
    );
  }
  const index = Buffer.from(await office("word/document.xml").arrayBuffer());
  index.writeUInt32LE(
    300 * 1024 * 1024,
    index.indexOf(Buffer.from("PK\x01\x02")) + 24
  );
  assert.equal(await looksLikePlan(new Blob([index]), planTypes.docx), false);
});
