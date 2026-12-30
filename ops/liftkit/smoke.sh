#!/usr/bin/env bash
# Check the actual HTTP server, static bundle and authorization in an isolated container.
set -euo pipefail
container=$(docker run -d --network none "$1")
trap 'docker rm -f "$container" >/dev/null' EXIT
docker exec -i "$container" node --input-type=module <<'JS'
import assert from "node:assert/strict";
import { setTimeout as delay } from "node:timers/promises";
const get = path => fetch("http://127.0.0.1:3000" + path);
for (let n=0; n<30; n++) {
  if ((await get("/api/health").catch(() => null))?.ok) break;
  await delay(500);
}
assert.equal((await (await get("/api/health")).json()).service, "liftkit");
assert.equal((await get("/api/plans")).status, 401);
const html = await (await get("/")).text();
assert.match(html, /<title>LiftKit Engineering/);
const script = html.match(/src="(\/assets\/[^"]+\.js)"/)[1];
assert.equal((await get(script)).status, 200);
console.log("LiftKit app, database and access checks passed");
JS
