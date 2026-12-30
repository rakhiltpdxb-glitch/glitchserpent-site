import express from "express";
import path from "node:path";
import { createApi } from "./api";
import { openStore } from "./store";

const app = express();
app.disable("x-powered-by");
app.use((_req, res, next) => {
  res.set({
    "Content-Security-Policy":
      "default-src 'self'; frame-ancestors 'none'; base-uri 'none'; form-action 'self'; object-src 'none'",
    "X-Content-Type-Options": "nosniff",
    "Referrer-Policy": "no-referrer",
  });
  next();
});
const db = openStore();
app.get("/api/health", (_req, res) => {
  res.set("Cache-Control", "no-store");
  try {
    db.prepare("SELECT id FROM users LIMIT 1").get();
    res.json({ service: "liftkit" });
  } catch {
    res.status(503).json({ error: "Storage unavailable" });
  }
});
const api = createApi(db);
if (process.env.LIFTKIT_TRUST_PROXY === "1") api.set("trust proxy", 1);
app.use("/api", api);
app.use(express.static(path.resolve("dist/public")));
const port = Number(process.env.PORT || 3000);
app.listen(port, () =>
  console.log(`LiftKit listening on port ${port}. Use HTTPS for sessions.`)
);
