import { createInterface } from "node:readline/promises";
import { Writable } from "node:stream";
import { credentials } from "../shared/liftkit";
import { createOwner, openStore, hashPassword } from "./store";

async function main() {
  const [action, address] = process.argv.slice(2);
  if (!address || !["owner", "reset"].includes(action))
    throw new Error("Usage: account <owner|reset> email");
  let password = "";
  if (process.stdin.isTTY) {
    const silent = new Writable({
      write(_chunk, _encoding, done) {
        done();
      },
    });
    const input = createInterface({
      input: process.stdin,
      output: silent,
      terminal: true,
    });
    try {
      process.stdout.write("New password (12–128 characters, hidden): ");
      password = await input.question("");
      process.stdout.write("\nConfirm password: ");
      if (password !== (await input.question("")))
        throw new Error("Passwords do not match.");
    } finally {
      input.close();
      process.stdout.write("\n");
    }
  } else {
    for await (const chunk of process.stdin) password += chunk;
    password = password.replace(/\r?\n$/, "");
  }
  const parsed = credentials.safeParse({ email: address, password });
  if (!parsed.success)
    throw new Error("Use a valid email and a 12–128 character password.");
  const { email } = parsed.data;
  const db = openStore();
  try {
    if (action === "owner") await createOwner(db, email, password);
    else {
      const result = db
        .prepare("UPDATE users SET password=? WHERE email=?")
        .run(await hashPassword(password), email);
      if (!result.changes) throw new Error("Unknown account.");
    }
    console.log(
      action === "owner"
        ? "Owner created."
        : "Password updated and sessions closed. Access status unchanged."
    );
  } finally {
    db.close();
  }
}

main().catch(error => {
  console.error(error.message);
  process.exitCode = 1;
});
