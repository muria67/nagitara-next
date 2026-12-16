import crypto from "node:crypto";
import { cookies } from "next/headers";
import { query } from "./db";

const SESSION_AGE = 2 * 60 * 60;
const now = () => Math.floor(Date.now() / 1000);

export function hashPassword(password) {
  const salt = crypto.randomBytes(16).toString("hex");
  return salt + ":" + crypto.scryptSync(password, salt, 64).toString("hex");
}

export function cekPassword(password, stored) {
  if (!stored || !stored.includes(":")) return false;
  const [salt, hash] = stored.split(":");
  try {
    const expected = Buffer.from(hash, "hex");
    const actual = crypto.scryptSync(password, salt, 64);
    return expected.length === actual.length &&
      crypto.timingSafeEqual(actual, expected);
  } catch {
    return false;
  }
}

export async function getSession() {
  const jar = await cookies();
  const id = jar.get("sid")?.value;
  if (!id || !/^[a-f0-9]{64}$/.test(id)) return null;

  const rows = await query(
    "SELECT data FROM sessions WHERE id = ? AND updated > ?",
    [id, now() - SESSION_AGE]
  );
  if (!rows.length) return null;

  try {
    const data = JSON.parse(rows[0].data);
    if (!data.userId) return null;
    const users = await query(
      "SELECT id, nama, username, role FROM users WHERE id = ?",
      [data.userId]
    );
    return users[0] ? { ...data, user: users[0] } : null;
  } catch {
    return null;
  }
}

export async function createSession(userId) {
  const jar = await cookies();
  const oldId = jar.get("sid")?.value;
  if (oldId && /^[a-f0-9]{64}$/.test(oldId)) {
    await query("DELETE FROM sessions WHERE id = ?", [oldId]);
  }

  const id = crypto.randomBytes(32).toString("hex");
  await query(
    "INSERT INTO sessions (id, data, updated) VALUES (?, ?, ?)",
    [id, JSON.stringify({ userId }), now()]
  );

  jar.set("sid", id, {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: SESSION_AGE
  });
}

export async function destroySession() {
  const jar = await cookies();
  const id = jar.get("sid")?.value;
  if (id && /^[a-f0-9]{64}$/.test(id)) {
    await query("DELETE FROM sessions WHERE id = ?", [id]);
  }
  jar.delete("sid");
}
