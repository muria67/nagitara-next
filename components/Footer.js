import Link from "next/link";

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-main">
        <div className="footer-brand">
          <Link href="/" className="brand footer-logo">
            <span className="brand-icon">N</span>
            <span>Nagitara <b>Suites</b></span>
          </Link>
          <p>Menghadirkan kenyamanan dan pengalaman menginap istimewa untuk setiap tamu.</p>
          <span className="footer-tagline">STAY BETTER, LIVE LUXURIOUS.</span>
        </div>
        <div className="footer-column">
          <h4>Navigasi</h4>
          <Link href="/">Beranda</Link>
          <Link href="/#kamar">Pilihan Kamar</Link>
          <Link href="/#tentang">Fasilitas</Link>
          <Link href="/login">Login Staff</Link>
        </div>
        <div className="footer-column">
          <h4>Hubungi Kami</h4>
          <span>info@nagitarasuites.com</span>
          <span>+62 812-0000-0000</span>
          <span>Jakarta, Indonesia</span>
        </div>
        <div className="footer-column">
          <h4>Jam Pelayanan</h4>
          <span>Resepsionis 24 Jam</span>
          <span>Check-in sesuai ketentuan hotel</span>
          <span>Check-out sesuai ketentuan hotel</span>
        </div>
      </div>
      <div className="footer-bottom">
        <span>© {new Date().getFullYear()} Nagitara Suites. All rights reserved.</span>
        <span>Designed with elegance.</span>
      </div>
    </footer>
  );
}
