
"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import { rupiah } from "../lib/utils";

const extras = [
  { name: "Extra Bed", price: 150000, detail: "Per kamar / malam", icon: "＋" },
  { name: "Sarapan Ekstra", price: 75000, detail: "Per kamar / malam", icon: "☕" },
  { name: "Jemput Bandara", price: 200000, detail: "Sekali perjalanan", icon: "✈" },
];

function hitungMalam(masuk, keluar) {
  if (!masuk || !keluar) return 0;
  const a = new Date(`${masuk}T00:00:00`);
  const b = new Date(`${keluar}T00:00:00`);
  return Math.max(0, Math.round((b - a) / 86400000));
}

export default function BookingForm({
  rooms,
  selectedRoom = 0,
  today,
  error = ""
}) {
  const [roomId, setRoomId] = useState(String(selectedRoom || ""));
  const [jumlah, setJumlah] = useState(1);
  const [checkIn, setCheckIn] = useState("");
  const [checkOut, setCheckOut] = useState("");
  const [tambahan, setTambahan] = useState([]);
  const [kasur, setKasur] = useState("1 King Bed");
  const [metodePembayaran, setMetodePembayaran] = useState("QRIS");

  const room = rooms.find((r) => String(r.id) === roomId);
  const malam = hitungMalam(checkIn, checkOut);

  const biayaKamar =
    room && malam ? Number(room.harga) * jumlah * malam : 0;

  const biayaTambahan = useMemo(() => {
    return tambahan.reduce((sum, name) => {
      const item = extras.find((x) => x.name === name);
      if (!item) return sum;

      return sum + item.price *
        (name === "Jemput Bandara" ? 1 : jumlah * malam);
    }, 0);
  }, [tambahan, jumlah, malam]);

  const total = biayaKamar + biayaTambahan;

  function toggleExtra(name) {
    setTambahan((old) =>
      old.includes(name)
        ? old.filter((x) => x !== name)
        : [...old, name]
    );
  }

  const keteranganPembayaran = {
    "QRIS": "Pembayaran QRIS ini hanya simulasi. Petugas akan memverifikasi pembayaran.",
    "Transfer Bank": "Silakan gunakan rekening contoh yang ditampilkan oleh petugas. Pembayaran menunggu verifikasi.",
    "Bayar di Hotel": "Pembayaran dilakukan langsung di resepsionis saat check-in."
  };

  return (
    <form
      method="post"
      action="/api/booking"
      className="booking-layout"
    >
      <div className="booking-form-panel">

        {/* INFORMASI PEMESAN */}
        <div className="booking-step-heading">
          <span className="booking-step">01</span>
          <div>
            <h2>Informasi Pemesan</h2>
            <p>Masukkan detail kontak untuk konfirmasi reservasi.</p>
          </div>
        </div>

        {error && (
          <div className="booking-error" role="alert">
            ⚠ {error}
          </div>
        )}

        <div className="booking-fields two">
          <label className="booking-field">
            Nama lengkap
            <input
              name="nama"
              required
              maxLength="100"
              placeholder="Nama sesuai identitas"
              autoComplete="name"
            />
          </label>

          <label className="booking-field">
            Nomor WhatsApp
            <input
              name="no_hp"
              type="tel"
              required
              maxLength="20"
              placeholder="Contoh: 081234567890"
              autoComplete="tel"
            />
          </label>
        </div>

        {/* PILIH KAMAR */}
        <div className="booking-step-heading room-step">
          <span className="booking-step">02</span>
          <div>
            <h2>Pilih Kamar</h2>
            <p>Pilih nuansa dan tipe kamar sesuai kebutuhan Anda.</p>
          </div>
        </div>

        <label className="booking-field">
          Tipe kamar
          <select
            name="room_id"
            required
            value={roomId}
            onChange={(e) => setRoomId(e.target.value)}
          >
            <option value="" disabled>-- Pilih kamar --</option>

            {["Vintage", "Classic", "Modern", "Mewah", "Tropis", "Japandi"].map(theme => {
              const group = rooms.filter(r => r.nuansa === theme);

              return (
                <optgroup key={theme} label={`Nuansa ${theme}`}>
                  {group.map(r => (
                    <option key={r.id} value={r.id}>
                      {r.tipe} · {rupiah(r.harga)} / malam
                    </option>
                  ))}
                </optgroup>
              );
            })}
          </select>
        </label>

        {room ? (
          <div className="booking-room-preview">
            <div className="booking-room-photo">
              <Image
                src={room.gambarUrl}
                alt={`Kamar ${room.tipe}`}
                fill
                sizes="(max-width: 700px) 100vw, 420px"
              />
              <span>{room.nuansa}</span>
            </div>

            <div className="booking-room-info">
              <span className="booking-room-kicker">KAMAR PILIHAN</span>
              <h3>{room.tipe}</h3>
              <strong>
                {rupiah(room.harga)} <small>/ malam</small>
              </strong>
              <p>{room.fasilitas}</p>
            </div>
          </div>
        ) : (
          <div className="booking-empty-preview">
            <span>✧</span>
            <p>Foto dan detail kamar akan muncul setelah Anda memilih tipe kamar.</p>
          </div>
        )}

        <div className="booking-fields two booking-dates">
          <label className="booking-field">
            Check-in
            <input
              type="date"
              name="check_in"
              min={today}
              required
              value={checkIn}
              onChange={(e) => setCheckIn(e.target.value)}
            />
          </label>

          <label className="booking-field">
            Check-out
            <input
              type="date"
              name="check_out"
              min={checkIn || today}
              required
              value={checkOut}
              onChange={(e) => setCheckOut(e.target.value)}
            />
          </label>
        </div>

        <div className="booking-fields two">
          <label className="booking-field">
            Jumlah kamar
            <input
              type="number"
              name="jumlah"
              min="1"
              max="10"
              required
              value={jumlah}
              onChange={(e) =>
                setJumlah(Math.min(10, Math.max(1, Number(e.target.value) || 1)))
              }
            />
          </label>

          <label className="booking-field">
            Pilihan tempat tidur
            <select
              name="kasur"
              value={kasur}
              onChange={(e) => setKasur(e.target.value)}
            >
              <option>1 King Bed</option>
              <option>1 Queen Bed</option>
              <option>2 Single Bed (Twin)</option>
            </select>
          </label>
        </div>

        {malam > 0 && (
          <p className="booking-night-note">
            ✦ Durasi menginap: <b>{malam} malam</b>
          </p>
        )}

        {/* LAYANAN TAMBAHAN */}
        <div className="booking-step-heading room-step">
          <span className="booking-step">03</span>
          <div>
            <h2>Layanan Tambahan</h2>
            <p>Buat pengalaman menginap lebih nyaman.</p>
          </div>
        </div>

        <div className="booking-extras">
          {extras.map(item => (
            <label
              className={`booking-extra ${
                tambahan.includes(item.name) ? "selected" : ""
              }`}
              key={item.name}
            >
              <input
                type="checkbox"
                name="tambahan"
                value={item.name}
                checked={tambahan.includes(item.name)}
                onChange={() => toggleExtra(item.name)}
              />

              <span className="booking-extra-icon">{item.icon}</span>

              <span className="booking-extra-copy">
                <b>{item.name}</b>
                <small>{item.detail}</small>
              </span>

              <strong>{rupiah(item.price)}</strong>
            </label>
          ))}
        </div>

        {/* METODE PEMBAYARAN */}
        <div className="booking-step-heading room-step">
          <span className="booking-step">04</span>
          <div>
            <h2>Metode Pembayaran</h2>
            <p>Pilih cara pembayaran untuk reservasi Anda.</p>
          </div>
        </div>

        <div className="booking-payment-options">
          <label className={`booking-payment-option ${metodePembayaran === "QRIS" ? "selected" : ""}`}>
            <input
              type="radio"
              name="metode_pembayaran"
              value="QRIS"
              checked={metodePembayaran === "QRIS"}
              onChange={(e) => setMetodePembayaran(e.target.value)}
            />
            <span className="booking-payment-icon">▦</span>
            <span>
              <b>QRIS</b>
              <small>Simulasi pembayaran</small>
            </span>
          </label>

          <label className={`booking-payment-option ${metodePembayaran === "Transfer Bank" ? "selected" : ""}`}>
            <input
              type="radio"
              name="metode_pembayaran"
              value="Transfer Bank"
              checked={metodePembayaran === "Transfer Bank"}
              onChange={(e) => setMetodePembayaran(e.target.value)}
            />
            <span className="booking-payment-icon">▤</span>
            <span>
              <b>Transfer Bank</b>
              <small>Simulasi transfer</small>
            </span>
          </label>

          <label className={`booking-payment-option ${metodePembayaran === "Bayar di Hotel" ? "selected" : ""}`}>
            <input
              type="radio"
              name="metode_pembayaran"
              value="Bayar di Hotel"
              checked={metodePembayaran === "Bayar di Hotel"}
              onChange={(e) => setMetodePembayaran(e.target.value)}
            />
            <span className="booking-payment-icon">⌂</span>
            <span>
              <b>Bayar di Hotel</b>
              <small>Bayar saat check-in</small>
            </span>
          </label>
        </div>

        <div className="booking-payment-preview">
          <b>Informasi Pembayaran</b>
          <p>{keteranganPembayaran[metodePembayaran]}</p>
        </div>

        {/* CATATAN */}
        <label className="booking-field booking-note">
          Catatan khusus <span>(opsional)</span>
          <textarea
            name="catatan"
            rows="4"
            maxLength="500"
            placeholder="Contoh: kamar bebas rokok, lantai atas, atau kebutuhan khusus lainnya."
          />
        </label>
      </div>

      {/* RINGKASAN */}
      <aside className="booking-summary">
        <div className="booking-summary-top">
          <span>RINGKASAN RESERVASI</span>
          <b>✦</b>
        </div>

        <h2>Detail Pesanan</h2>
        <p className="booking-summary-sub">
          Periksa kembali pilihan Anda sebelum melanjutkan.
        </p>

        <div className="booking-summary-room">
          {room ? (
            <>
              <div className="booking-summary-thumb">
                <Image src={room.gambarUrl} alt="" fill sizes="100px" />
              </div>
              <div>
                <b>{room.tipe}</b>
                <small>Nuansa {room.nuansa}</small>
              </div>
            </>
          ) : (
            <div className="booking-summary-placeholder">
              Pilih kamar untuk melihat ringkasan
            </div>
          )}
        </div>

        <div className="booking-summary-line">
          <span>Check-in</span>
          <b>{checkIn || "Belum dipilih"}</b>
        </div>

        <div className="booking-summary-line">
          <span>Check-out</span>
          <b>{checkOut || "Belum dipilih"}</b>
        </div>

        <div className="booking-summary-line">
          <span>Jumlah kamar</span>
          <b>{jumlah} kamar</b>
        </div>

        <div className="booking-summary-line">
          <span>Durasi</span>
          <b>{malam ? `${malam} malam` : "—"}</b>
        </div>

        <div className="booking-summary-divider" />

        <div className="booking-summary-line">
          <span>Biaya kamar</span>
          <b>{rupiah(biayaKamar)}</b>
        </div>

        {tambahan.map(name => {
          const item = extras.find(x => x.name === name);
          const cost = item.price *
            (name === "Jemput Bandara" ? 1 : jumlah * malam);

          return (
            <div className="booking-summary-line" key={name}>
              <span>{name}</span>
              <b>{rupiah(cost)}</b>
            </div>
          );
        })}

        <div className="booking-summary-line">
          <span>Metode pembayaran</span>
          <b>{metodePembayaran}</b>
        </div>

        <div className="booking-summary-total">
          <span>Estimasi total</span>
          <strong>{rupiah(total)}</strong>
        </div>

        <small className="booking-summary-hint">
          Total akhir dihitung kembali oleh sistem berdasarkan ketersediaan kamar.
        </small>

        <button
          className="booking-submit"
          type="submit"
          disabled={!room || !checkIn || !checkOut || malam < 1}
        >
          Konfirmasi Pemesanan <span>→</span>
        </button>

        <div className="booking-safe">
          <span>♧</span>
          <p>
            <b>Reservasi aman</b>
            <br />
            Pembayaran diproses sesuai metode pilihan Anda.
          </p>
        </div>

        <div className="booking-help">
          Butuh bantuan? Hubungi resepsionis kami melalui WhatsApp.
        </div>
      </aside>
    </form>
  );
}
