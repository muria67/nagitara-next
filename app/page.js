import Link from "next/link";
import { query } from "../lib/db";
import { nuansaList } from "../lib/utils";
import RoomCard from "../components/RoomCard";

export const dynamic = "force-dynamic";

export default async function Home({ searchParams }) {
  const params = await searchParams;
  let selected = params?.nuansa || "";
  if (!Object.prototype.hasOwnProperty.call(nuansaList, selected)) selected = "";

  const rooms = selected
    ? await query("SELECT * FROM rooms WHERE nuansa = ? ORDER BY harga", [selected])
    : await query("SELECT * FROM rooms ORDER BY nuansa, harga");

  return (
    <>
      <section className="ns-hero">
        <div className="ns-hero-shade"></div>
        <div className="ns-hero-inner">
          <div className="ns-hero-copy">
            <span className="ns-eyebrow">WELCOME TO NAGITARA SUITES</span>
            <h1>Pengalaman Menginap<br />Terbaik, Kini Lebih Mudah.</h1>
            <p>Kenyamanan, kemewahan, dan pelayanan terbaik untuk setiap tamu kami.</p>
            <div className="ns-hero-actions">
              <Link href="/booking" className="ns-btn-gold">Pesan Kamar <span>→</span></Link>
              <Link href="#tentang" className="ns-btn-text">Tentang Kami ↓</Link>
            </div>
          </div>
          <div className="ns-hero-login">
            <div className="ns-login-brand"><span className="ns-login-emblem">N</span><span>Nagitara Suites</span></div>
            <h2>Login Staff</h2>
            <p>Silakan pilih peran Anda untuk melanjutkan.</p>
            <div className="ns-role-grid">
              <Link href="/login?role=petugas" className="ns-role"><span>♙</span><strong>Petugas</strong><small>Akses operasional harian</small></Link>
              <Link href="/login?role=manager" className="ns-role"><span>♟</span><strong>Manager</strong><small>Akses manajemen hotel</small></Link>
              <Link href="/login?role=admin" className="ns-role"><span>⚙</span><strong>Admin</strong><small>Akses penuh sistem</small></Link>
            </div>
            <Link href="/login" className="ns-login-continue">Lanjutkan →</Link>
            <div className="ns-login-divider"><span>atau</span></div>
            <Link href="/" className="ns-back-home">← Kembali ke Beranda</Link>
          </div>
        </div>
        <div className="ns-hero-bottom"><span>YOUR COMFORT IS OUR PRIORITY</span><span>01 / NAGITARA SUITES</span></div>
      </section>

      <section className="ns-benefits" id="tentang">
        <div className="ns-benefit"><span>✦</span><div><strong>Kamar Nyaman</strong><small>Interior premium</small></div></div>
        <div className="ns-benefit"><span>♨</span><div><strong>Fasilitas Lengkap</strong><small>Untuk kebutuhan Anda</small></div></div>
        <div className="ns-benefit"><span>⌁</span><div><strong>WiFi Gratis</strong><small>Internet cepat</small></div></div>
        <div className="ns-benefit"><span>◷</span><div><strong>Pelayanan 24 Jam</strong><small>Selalu siap membantu</small></div></div>
      </section>

      <section className="ns-theme-section">
        <div className="ns-section-heading">
          <span className="ns-eyebrow">DISCOVER YOUR STYLE</span>
          <h2>Enam Nuansa, Satu Kenyamanan.</h2>
          <p>Pilih suasana menginap yang paling sesuai dengan keinginan Anda.</p>
        </div>
        <div className="ns-theme-grid">
          {Object.entries(nuansaList).map(([name, desc], i) => (
            <Link key={name} className={`ns-theme-card ns-theme-${name.toLowerCase()}`} href={`/?nuansa=${encodeURIComponent(name)}#kamar`}>
              <span className="ns-theme-number">0{i + 1}</span>
              <div><strong>{name}</strong><span>{desc}</span></div>
              <span className="ns-theme-arrow">↗</span>
            </Link>
          ))}
        </div>
      </section>

      <main id="kamar" className="room-section ns-rooms">
        <div className="ns-section-heading">
          <span className="ns-eyebrow">OUR ACCOMMODATION</span>
          <h2>{selected ? `Kamar ${selected}` : "Temukan Kamar Pilihan Anda"}</h2>
          <p>Ruang istirahat yang dirancang untuk pengalaman terbaik.</p>
        </div>
        <div className="filter">
          <Link href="/#kamar" className={!selected ? "aktif" : ""}>Semua</Link>
          {Object.keys(nuansaList).map(n => <Link key={n} href={`/?nuansa=${encodeURIComponent(n)}#kamar`} className={selected === n ? "aktif" : ""}>{n}</Link>)}
        </div>
        <div className="room-grid">
          {rooms.length ? rooms.map(room => <RoomCard key={room.id} room={room} />) : <p>Belum ada kamar untuk kategori ini.</p>}
        </div>
      </main>

      <section className="ns-booking-banner">
        <div><span className="ns-eyebrow">MAKE YOUR STAY SPECIAL</span><h2>Waktunya menikmati pengalaman menginap yang berbeda.</h2><p>Temukan kamar favorit Anda di Nagitara Suites.</p></div>
        <Link href="/booking" className="ns-btn-gold">Reservasi Sekarang →</Link>
      </section>
    </>
  );
}
