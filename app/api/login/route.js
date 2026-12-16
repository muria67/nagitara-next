import { NextResponse } from "next/server";
import { query } from "../../../lib/db";
import { cekPassword, createSession } from "../../../lib/auth";

export async function POST(request) {
  const form = await request.formData();
  const username = String(form.get("username") || "").trim();
  const password = String(form.get("password") || "");
  const role = String(form.get("role") || "");
  const rows = await query("SELECT * FROM users WHERE username = ?", [username]);
  const user = rows[0];

  if (!user || !cekPassword(password, user.password)) {
    return NextResponse.redirect(new URL("/login?error=credentials", request.url), 303);
  }
  if (role && user.role !== role) {
    return NextResponse.redirect(new URL(`/login?role=${encodeURIComponent(role)}&error=role`, request.url), 303);
  }

  await createSession(user.id);
  return NextResponse.redirect(new URL("/dashboard", request.url), 303);
}
