import express, {
  type ErrorRequestHandler,
  type RequestHandler,
} from "express";
import { randomBytes, createHash } from "node:crypto";
import type { DatabaseSync } from "node:sqlite";
import {
  decision,
  equipment,
  login,
  plan,
  signup,
  type User,
} from "../shared/liftkit";
import { hashPassword, matches } from "./store";

const digest = (token: string) =>
  createHash("sha256").update(token).digest("hex");

function authLimit(): RequestHandler {
  const attempts = new Map<string, number>();
  let reset = Date.now() + 60000;
  let inFlight = 0;
  return (req, res, next) => {
    if (Date.now() > reset) {
      attempts.clear();
      reset = Date.now() + 60000;
    }
    const key = req.ip || req.socket.remoteAddress || "local";
    const count = attempts.get(key) || 0;
    if (count >= 12 || inFlight >= 3) {
      return res
        .status(429)
        .json({ error: "Too many attempts. Try again in a minute." });
    }
    attempts.set(key, count + 1);
    inFlight++;
    res.once("close", () => inFlight--);
    next();
  };
}

export function createApi(db: DatabaseSync, secure = true) {
  const app = express();
  app.disable("x-powered-by");
  const cookie = secure ? "__Host-liftkit" : "liftkit";
  const options = {
    httpOnly: true,
    sameSite: "strict" as const,
    secure,
    path: "/",
  };
  const limit = authLimit();

  app.use((req, res, next) => {
    res.set("Cache-Control", "no-store");
    // Reject cross-origin writes, including simple form posts. No CORS.
    if (
      req.method !== "GET" &&
      (!req.is("application/json") ||
        req.get("X-LiftKit") !== "1" ||
        req.get("Sec-Fetch-Site") === "cross-site")
    ) {
      return res.status(403).json({ error: "Request blocked." });
    }
    const token = req.headers.cookie
      ?.split(/;\s*/)
      .find(c => c.startsWith(cookie + "="))
      ?.slice(cookie.length + 1);
    res.locals.token = digest(token || "");
    next();
  });
  app.use(express.json({ limit: "64kb" }));

  app.post("/signup", limit, (req, res, next) => {
    const input = signup.safeParse(req.body);
    if (!input.success)
      return res
        .status(400)
        .json({
          error:
            "Enter your name, a valid email and a 12–128 character password.",
        });
    const { email, password, name } = input.data;
    hashPassword(password)
      .then(hash => {
        db.prepare(
          "INSERT INTO users(email,name,password,created) VALUES(?,?,?,?) ON CONFLICT(email) DO NOTHING"
        ).run(email, name, hash, Date.now());
        res.json({ ok: true });
      })
      .catch(next);
  });

  app.post("/login", limit, (req, res, next) => {
    const input = login.safeParse(req.body);
    if (!input.success)
      return res
        .status(400)
        .json({ error: "Enter a valid email and password." });
    const { email, password, remember } = input.data;
    const stored = db
      .prepare("SELECT password FROM users WHERE email=?")
      .get(email)?.password as string | undefined;
    matches(password, stored)
      .then(valid => {
        const row =
          valid &&
          db
            .prepare(
              "SELECT id,name,email,owner,status FROM users WHERE email=? AND password=?"
            )
            .get(email, stored!);
        if (!row)
          return res
            .status(401)
            .json({ error: "Incorrect email or password." });
        if (row.status !== "approved")
          return res.status(403).json({
            error:
              row.status === "pending"
                ? "Your request is awaiting owner approval."
                : "Access denied. Contact the workspace owner.",
          });
        const token = randomBytes(32).toString("hex");
        const ttl = (remember ? 7 * 24 : 8) * 3600000;
        db.prepare("DELETE FROM sessions WHERE expires <= ? OR token=?").run(
          Date.now(),
          res.locals.token
        );
        db.prepare(
          "INSERT INTO sessions(token,user_id,expires) SELECT ?,id,? FROM users WHERE id=? AND status='approved' AND password=?"
        ).run(digest(token), Date.now() + ttl, row.id, stored!);
        res.cookie(
          cookie,
          token,
          remember ? { ...options, maxAge: ttl } : options
        );
        res.json({
          id: row.id,
          name: row.name,
          email: row.email,
          owner: !!row.owner,
        });
      })
      .catch(next);
  });

  app.post("/logout", (req, res) => {
    db.prepare("DELETE FROM sessions WHERE token=?").run(res.locals.token);
    res.clearCookie(cookie, options).json({ ok: true });
  });

  app.use((req, res, next) => {
    const row = db
      .prepare(
        `SELECT id,name,email,owner FROM users JOIN sessions ON users.id=sessions.user_id
      WHERE token=? AND expires>? AND status='approved'`
      )
      .get(res.locals.token, Date.now());
    if (
      !row ||
      (req.get("X-Account") && req.get("X-Account") !== String(row.id))
    ) {
      return res
        .status(401)
        .json({ error: "Your session ended. Please sign in again." });
    }
    res.locals.user = { ...row, owner: !!row.owner } as User;
    next();
  });
  app.get("/session", (_req, res) => res.json(res.locals.user));

  app.use("/members", (_req, res, next) => {
    if (!res.locals.user.owner)
      return res.status(403).json({ error: "Owner access required." });
    next();
  });
  app.get("/members", (_req, res) => {
    res.json(
      db
        .prepare(
          "SELECT id,name,email,status,created FROM users WHERE owner=0 ORDER BY status='pending' DESC,created DESC"
        )
        .all()
    );
  });
  app.post("/members/:id", (req, res) => {
    const status = decision.safeParse(req.body.status);
    if (!status.success)
      return res.status(400).json({ error: "Invalid decision." });
    const result = db
      .prepare("UPDATE users SET status=? WHERE id=? AND owner=0")
      .run(status.data, req.params.id);
    if (!result.changes)
      return res.status(404).json({ error: "Member not found." });
    res.json({ ok: true });
  });

  app.get("/plans", (_req, res) => {
    const rows = db
      .prepare(
        "SELECT id,draft,updated FROM plans WHERE user_id=? ORDER BY updated DESC"
      )
      .all(res.locals.user.id);
    res.json(
      rows.map(row => ({ ...row, draft: JSON.parse(String(row.draft)) }))
    );
  });
  app.post(["/plans", "/plans/:id"], (req, res) => {
    const input = plan.safeParse(req.body);
    if (!input.success)
      return res
        .status(400)
        .json({
          error:
            "Name your plan and enter positive numbers for any measurements.",
        });
    const draft = JSON.stringify(input.data);
    const user = res.locals.user.id;
    const updated = Date.now();
    const row = req.params.id
      ? db
          .prepare(
            "UPDATE plans SET draft=?,updated=? WHERE id=? AND user_id=? RETURNING id"
          )
          .get(draft, updated, req.params.id, user)
      : db
          .prepare(
            "INSERT INTO plans(draft,updated,user_id) VALUES(?,?,?) RETURNING id"
          )
          .get(draft, updated, user);
    if (!row) return res.status(404).json({ error: "Draft not found." });
    res.json({ id: row.id, updated, draft: input.data });
  });

  app.get("/equipment", (_req, res) => {
    const row = db
      .prepare("SELECT equipment FROM users WHERE id=?")
      .get(res.locals.user.id);
    res.json(JSON.parse(String(row!.equipment)));
  });
  app.post("/equipment", (req, res) => {
    const input = equipment.safeParse(req.body);
    if (!input.success)
      return res
        .status(400)
        .json({
          error:
            "Use the template with up to 200 names per list and 100 characters per name.",
        });
    db.prepare("UPDATE users SET equipment=? WHERE id=?").run(
      JSON.stringify(input.data),
      res.locals.user.id
    );
    res.json(input.data);
  });

  app.use((_req, res) => res.status(404).json({ error: "Unknown action." }));
  const handleError: ErrorRequestHandler = (error, _req, res, _next) => {
    if (
      error.type === "entity.parse.failed" ||
      error.type === "entity.too.large"
    )
      return res
        .status(400)
        .json({ error: "Invalid JSON or file larger than 64 KB." });
    console.error("LiftKit API failed", error.code);
    res.status(500).json({ error: "Server error. Please try again." });
  };
  app.use(handleError);
  return app;
}
