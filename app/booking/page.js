
import Link from "next/link";
import Image from "next/image";
import BookingForm from "../../components/BookingForm";
import PrintButton from "../../components/PrintButton";
import { query } from "../../lib/db";
import { gambarUrl, rupiah } from "../../lib/utils";

export const dynamic = "force-dynamic";

export default async function BookingPage({ searchParams }) {
  const params = await searchParams;

  const rooms = await query(
    "SELECT * FROM rooms ORDER BY nuansa, harga"
  );

  const selected = Number(params?.room || 0);
  const successId = Number(params?.sukses || 0);

  let booking = null;

  if (successId) {
    const rows = await query(
      `SELECT b.*, r.tipe, r.nuansa
       FROM bookings b
       JOIN rooms r ON r.id = b.room_id
       WHERE b.id = ?`,
      [successId]
    );

    booking = rows[0] || null;
  }

  if (booking) {
    const metode = booking.metode_pembayaran || "Bayar di Hotel";
    const statusBayar = booking.status_pembayaran || "Belum Dibayar";

    const keterangan = {
      "QRIS": "Pembayaran QRIS simulasi menunggu verifikasi petugas.",
      "Transfer Bank": "Konfirmasi transfer menunggu verifikasi petugas.",
      "Bayar di Hotel": "Silakan lakukan pembayaran di resepsionis saat check-in."
    };

    return (
      <main className="booking-page">
        <section className="booking-success">
          <div className="booking-success-icon">✓</div>

          <span className="booking-eyebrow">
            RESERVASI NAGITARA SUITES
          </span>

          <h1>Pemesanan Berhasil!</h1>

          <p>
            Terima kasih telah memilih Nagitara Suites.
            Simpan kode reservasi berikut dan tunjukkan
            kepada resepsionis saat kedatangan.
          </p>

          <div className="booking-confirm-card">
            <div className="booking-confirm-head">
              <span>KODE BOOKING</span>
              <strong>NS-{booking.id}</strong>
            </div>

            <div className="booking-confirm-room">
              <div className="booking-confirm-photo">
                <Image
                  src={gambarUrl(booking)}
                  alt={`Kamar ${booking.tipe}`}
                  fill
                  sizes="150px"
                />
              </div>

              <div>
                <small>{booking.nuansa}</small>
                <h2>{booking.tipe}</h2>
                <b>{booking.jumlah_kamar} kamar</b>
              </div>
            </div>

            <div className="booking-confirm-grid">
              <div>
                <small>Nama tamu</small>
                <b>{booking.nama_tamu}</b>
              </div>

              <div>
                <small>Check-in</small>
                <b>{String(booking.check_in).slice(0, 10)}</b>
              </div>

              <div>
                <small>Check-out</small>
                <b>{String(booking.check_out).slice(0, 10)}</b>
              </div>

              <div>
                <small>Layanan tambahan</small>
                <b>{booking.tambahan || "Tidak ada"}</b>
              </div>

              <div>
                <small>Metode pembayaran</small>
                <b>{metode}</b>
              </div>

              <div>
                <small>Status pembayaran</small>
                <b>{statusBayar}</b>
              </div>
            </div>

            <div className="booking-confirm-total">
              <span>Total pemesanan</span>
              <strong>{rupiah(booking.total)}</strong>
            </div>

            <p className="booking-payment-note">
              {keterangan[metode] || "Silakan hubungi petugas untuk informasi pembayaran."}
              {" "}
              Status pembayaran: <b>{statusBayar}</b>.
            </p>

            <div className="booking-confirm-actions">
              <PrintButton>Cetak Bukti</PrintButton>

              <Link href="/" className="booking-back-home">
                Kembali ke Beranda
              </Link>
            </div>
          </div>
        </section>
      </main>
    );
  }

  const today = new Intl.DateTimeFormat("en-CA", {
    timeZone: "Asia/Jakarta"
  }).format(new Date());

  const roomData = rooms.map(r => ({
    ...r,
    gambarUrl: gambarUrl(r)
  }));

  return (
    <main className="booking-page">
      <section className="booking-hero">
        <div className="booking-hero-image" />

        <div className="booking-hero-content">
          <span className="booking-eyebrow">
            A MEMORABLE STAY BEGINS HERE
          </span>

          <h1>
            Rencanakan Istirahat
            <br />
            <em>Terbaik Anda.</em>
          </h1>

          <p>
            Beberapa langkah sederhana untuk menemukan
            kenyamanan yang tepat di Nagitara Suites.
          </p>

          <div className="booking-hero-points">
            <span>✦ Pilihan kamar eksklusif</span>
            <span>✦ Reservasi mudah</span>
            <span>✦ Layanan 24 jam</span>
          </div>
        </div>
      </section>

      <section className="booking-main">
        <div className="booking-intro">
          <div>
            <span className="booking-eyebrow">
              BOOK YOUR EXPERIENCE
            </span>

            <h2>Reservasi Kamar</h2>

            <p>
              Lengkapi informasi di bawah ini untuk
              memesan kamar pilihan Anda.
            </p>
          </div>

          <Link href="/#kamar">
            ← Lihat pilihan kamar
          </Link>
        </div>

        <BookingForm
          rooms={roomData}
          selectedRoom={selected}
          today={today}
          error={params?.error ? decodeURIComponent(params.error) : ""}
        />
      </section>
    </main>
  );
}
