import { NextResponse } from "next/server";
import { getSession, hashPassword } from "../../../lib/auth";
import { query } from "../../../lib/db";

const allowedStatuses = ["Menunggu","Dikonfirmasi","Check-in","Selesai","Dibatalkan"];
const allowedRoles = ["petugas","manager","admin"];

export async function POST(request) {
  const session = await getSession();
  if (!session?.user) return NextResponse.redirect(new URL("/login", request.url), 303);
  const user = session.user;
  const form = await request.formData();
  const get = key => String(form.get(key) || "").trim();
  const action = get("aksi");
  const id = Number(get("id")) || 0;

  if (action === "status" && user.role === "petugas" && allowedStatuses.includes(get("status"))) {
    await query("UPDATE bookings SET status=? WHERE id=?", [get("status"), id]);
    return NextResponse.redirect(new URL("/dashboard", request.url), 303);
  }
  if (user.role !== "admin") return new NextResponse("Aksi tidak diizinkan.", { status: 403 });

  if (action === "kamar") {
    await query("UPDATE rooms SET harga=?, stok=?, fasilitas=? WHERE id=?", [
      Math.max(0, parseInt(get("harga"),10)||0),
      Math.max(0, parseInt(get("stok"),10)||0),
      get("fasilitas").slice(0,255), id
    ]);
  } else if (action === "tambah_user") {
    const name = get("nama"), username = get("username"), password = String(form.get("password")||""), role = get("role");
    if (!name || !username || password.length < 6 || !allowedRoles.includes(role)) {
      return NextResponse.redirect(new URL("/dashboard?error=1", request.url), 303);
    }
    const exists = await query("SELECT id FROM users WHERE username=?", [username]);
    if (exists.length) return NextResponse.redirect(new URL("/dashboard?error=1", request.url), 303);
    await query("INSERT INTO users (nama,username,password,role) VALUES (?,?,?,?)", [name,username,hashPassword(password),role]);
  } else if (action === "hapus_user" && id !== user.id) {
    await query("DELETE FROM users WHERE id=?", [id]);
  } else {
    return new NextResponse("Aksi tidak diizinkan.", { status: 403 });
  }
  return NextResponse.redirect(new URL("/dashboard", request.url), 303);
}
