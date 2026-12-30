import { DatabaseSync } from "node:sqlite";
import { randomBytes, scrypt, timingSafeEqual } from "node:crypto";
import { mkdirSync } from "node:fs";
import path from "node:path";

export function openStore(
  directory = process.env.LIFTKIT_DATA_DIR || ".liftkit"
) {
  const memory = directory === ":memory:";
  if (!memory) mkdirSync(directory, { recursive: true, mode: 0o700 });
  const db = new DatabaseSync(
    memory ? directory : path.resolve(directory, "liftkit.sqlite")
  );
  db.exec(`
    PRAGMA foreign_keys = ON;
    PRAGMA busy_timeout = 5000;
    CREATE TABLE IF NOT EXISTS users (
      id INTEGER PRIMARY KEY,
      email TEXT UNIQUE NOT NULL,
      name TEXT NOT NULL,
      password TEXT NOT NULL,
      status TEXT NOT NULL DEFAULT 'pending' CHECK(status IN ('pending','approved','rejected','revoked')),
      owner INTEGER NOT NULL DEFAULT 0 CHECK(owner IN (0,1)),
      created INTEGER NOT NULL,
      equipment TEXT NOT NULL DEFAULT '{"craneModels":[],"rigging":[]}'
    );
    CREATE UNIQUE INDEX IF NOT EXISTS one_owner ON users(owner) WHERE owner = 1;
    CREATE TABLE IF NOT EXISTS sessions (
      token TEXT PRIMARY KEY,
      user_id INTEGER NOT NULL REFERENCES users(id),
      expires INTEGER NOT NULL
    );
    CREATE TABLE IF NOT EXISTS plans (
      id INTEGER PRIMARY KEY,
      user_id INTEGER NOT NULL REFERENCES users(id),
      draft TEXT NOT NULL,
      updated INTEGER NOT NULL
    );
    CREATE INDEX IF NOT EXISTS user_plans ON plans(user_id,updated);
    CREATE TRIGGER IF NOT EXISTS invalidate_sessions AFTER UPDATE OF status,password ON users
    BEGIN
      DELETE FROM sessions WHERE user_id = NEW.id;
    END;
  `);
  return db;
}

function derive(password: string, salt: string) {
  return new Promise<Buffer>((resolve, reject) => {
    scrypt(
      password,
      salt,
      64,
      { N: 131072, r: 8, p: 1, maxmem: 160 * 1024 * 1024 },
      (error, key) => (error ? reject(error) : resolve(key))
    );
  });
}

export async function hashPassword(password: string) {
  const salt = randomBytes(16).toString("hex");
  return salt + ":" + (await derive(password, salt)).toString("hex");
}

export async function matches(password: string, stored?: string) {
  // Pay the same derivation cost for unknown accounts.
  const [salt, hash] = (stored || "unknown:").split(":");
  const key = await derive(password, salt);
  return !!hash && timingSafeEqual(key, Buffer.from(hash, "hex"));
}

// Only called from the server console, never via HTTP.
export async function createOwner(
  db: DatabaseSync,
  email: string,
  password: string
) {
  const hash = await hashPassword(password);
  // A pending signup cannot reserve the owner's address. Never reuse its password.
  const result = db
    .prepare(
      `INSERT INTO users(email,name,password,status,owner,created)
    SELECT ?, 'Owner', ?, 'approved', 1, ? WHERE NOT EXISTS (SELECT 1 FROM users WHERE owner = 1)
    ON CONFLICT(email) DO UPDATE SET password=excluded.password, status='approved', owner=1, name='Owner'
    WHERE users.status='pending'`
    )
    .run(email, hash, Date.now());
  if (!result.changes) throw new Error("Owner already configured.");
}
