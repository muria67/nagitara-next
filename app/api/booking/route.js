import { NextResponse } from "next/server";
import { query } from "../../../lib/db";

const beds = ["1 King Bed", "1 Queen Bed", "2 Single Bed (Twin)"];
const extras = {
  "Extra Bed": { price: 150000, perNight: true },
  "Sarapan Ekstra": { price: 75000, perNight: true },
  "Jemput Bandara": { price: 200000, perNight: false }
};
const validDate = value => /^\d{4}-\d{2}-\d{2}$/.test(value) && !Number.isNaN(Date.parse(value));
const todayJakarta = () => new Intl.DateTimeFormat("en-CA", { timeZone: "Asia/Jakarta" }).format(new Date());

export async function POST(request) {
  const form = await request.formData();
  const get = key => String(form.get(key) || "").trim();
  const name = get("nama").slice(0,100);
  const phone = get("no_hp").slice(0,20);
  const count = Number(get("jumlah"));
  const bed = get("kasur");
  const checkIn = get("check_in");
  const checkOut = get("check_out");
  const note = get("catatan").slice(0,500);
  const roomId = Number(get("room_id"));
  const chosenExtras = [...new Set(form.getAll("tambahan").map(String))].filter(x => extras[x]);

  const fail = msg => NextResponse.redirect(new URL(`/booking?error=${encodeURIComponent(msg)}`, request.url), 303);
  const rooms = await query("SELECT * FROM rooms WHERE id=?", [roomId]);
  const room = rooms[0];

  if (!name || !phone || !room || !Number.isInteger(count) || count < 1 || count > 10 || !beds.includes(bed)) {
    return fail("Lengkapi semua data dengan benar.");
  }
  if (!validDate(checkIn) || !validDate(checkOut) || checkIn < todayJakarta() || checkOut <= checkIn) {
    return fail("Tanggal tidak valid. Check-out harus setelah check-in.");
  }

  const occupied = await query(
    `SELECT COALESCE(SUM(jumlah_kamar),0) AS total FROM bookings
     WHERE room_id=? AND status NOT IN ('Dibatalkan','Selesai') AND check_in < ? AND check_out > ?`,
    [room.id, checkOut, checkIn]
  );
  const remaining = Number(room.stok) - Number(occupied[0].total);
  if (count > remaining) return fail(`Maaf, kamar ${room.tipe} tersisa ${Math.max(0,remaining)} pada tanggal tersebut.`);

  const nights = (Date.parse(checkOut) - Date.parse(checkIn)) / 86400000;
  let total = Number(room.harga) * count * nights;
  for (const name of chosenExtras) {
    const item = extras[name];
    total += item.perNight ? item.price * count * nights : item.price;
  }

  const result = await query(
    `INSERT INTO bookings (nama_tamu,no_hp,room_id,jumlah_kamar,kasur,check_in,check_out,tambahan,catatan,total)
     VALUES (?,?,?,?,?,?,?,?,?,?)`,
    [name, phone, room.id, count, bed, checkIn, checkOut, chosenExtras.join(", "), note, total]
  );
  return NextResponse.redirect(new URL(`/booking?sukses=${result.insertId}`, request.url), 303);
}
