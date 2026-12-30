import { test } from "node:test";
import assert from "node:assert/strict";
import { once } from "node:events";
import { mkdtempSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import path from "node:path";
import { createApi } from "./api";
import { openStore, createOwner } from "./store";

test("access lifecycle, draft isolation and persistence", async t => {
  const directory = mkdtempSync(path.join(tmpdir(), "liftkit-"));
  const db = openStore(directory);
  const server = createApi(db).listen(0, "127.0.0.1");
  t.after(() => {
    server.close();
    if (db.isOpen) db.close();
    rmSync(directory, { recursive: true, force: true });
  });
  await once(server, "listening");
  const addr = server.address();
  assert.ok(addr && typeof addr === "object");
  const base = "http://127.0.0.1:" + addr.port;
  async function request(
    url: string,
    status: number,
    body?: object,
    cookie = ""
  ) {
    const res = await fetch(base + url, {
      method: body ? "POST" : "GET",
      headers: {
        "Content-Type": "application/json",
        "X-LiftKit": "1",
        cookie,
      },
      body: JSON.stringify(body),
    });
    const data = await res.json();
    assert.equal(res.status, status, url + " " + JSON.stringify(data));
    return { data, cookie: res.headers.get("set-cookie") || "" };
  }
  const owner = {
    email: "owner@example.org",
    password: "private owner phrase",
  };
  const member = {
    email: "member@example.org",
    password: "private member phrase",
  };
  const draft = {
    name: "Pump lift",
    craneModel: "Test",
    loadWeight: "2.5",
    workingRadius: "",
    boomLength: "",
    rigging: "",
  };
  assert.equal(
    (await fetch(base + "/signup", { method: "POST", body: "{}" })).status,
    403
  );
  await request("/plans", 401);
  await request("/signup", 400, { ...member, name: "Eve", owner: true });
  await request("/signup", 200, { ...member, name: "Kim" });
  await request("/login", 403, member);
  await request("/signup", 200, {
    email: owner.email,
    password: member.password,
    name: "Squatter",
  });
  await createOwner(db, owner.email, owner.password);
  await assert.rejects(
    createOwner(db, member.email, member.password),
    /already configured/
  );
  await request("/login", 401, { ...owner, password: member.password });
  const login = await request("/login", 200, owner);
  assert.match(login.cookie, /HttpOnly; Secure; SameSite=Strict/);
  const admin = login.cookie.split(";")[0];
  const { data: users } = await request("/members", 200, undefined, admin);
  assert.equal(users.length, 1);
  assert.equal(users[0].status, "pending");
  assert.equal(users[0].password, undefined);
  const action = "/members/" + users[0].id;
  await request(action, 200, { status: "rejected" }, admin);
  await request("/login", 403, member);
  await request(action, 200, { status: "approved" }, admin);
  const user = (await request("/login", 200, member)).cookie.split(";")[0];
  await request("/members", 403, undefined, user);
  await request(action, 403, { status: "approved" }, user);
  await request("/plans", 400, { ...draft, loadWeight: "-3" }, user);
  const { data: saved } = await request("/plans", 200, draft, user);
  await request("/plans/" + saved.id, 404, draft, admin);
  await request(
    "/plans/" + saved.id,
    200,
    { ...draft, boomLength: "12" },
    user
  );
  assert.deepEqual((await request("/plans", 200, undefined, admin)).data, []);
  assert.equal(
    (await request("/plans", 200, undefined, user)).data[0].draft.boomLength,
    "12"
  );
  const equipment = { craneModels: ["Example", "Example"], rigging: [] };
  await request("/equipment", 400, { ...equipment, capacity: 100 }, user);
  await request("/equipment", 200, equipment, user);
  assert.deepEqual(
    (await request("/equipment", 200, undefined, user)).data.craneModels,
    ["Example"]
  );
  assert.deepEqual(
    (await request("/equipment", 200, undefined, admin)).data.craneModels,
    []
  );
  await request(action, 200, { status: "revoked" }, admin);
  await request("/plans", 401, undefined, user);
  await request("/login", 403, member);
  await request(action, 200, { status: "approved" }, admin);
  await request("/session", 401, undefined, user);
  await request("/logout", 200, {}, admin);
  await request("/members", 401, undefined, admin);
  db.close();
  const reopened = openStore(directory);
  assert.equal(reopened.prepare("SELECT count(*) AS n FROM plans").get()?.n, 1);
  reopened.close();
});
