import Link from "next/link";

export default function Header({ user = null }) {
  return (
    <header className="site-header">
      <Link href="/" className="brand">
        <span className="brand-icon">N</span>
        <span>Nagitara <b>Suites</b></span>
      </Link>
      <nav className="main-nav">
        <Link href="/">Beranda</Link>
        <Link href="/#kamar">Kamar</Link>
        <Link href="/#tentang">Fasilitas</Link>
        {user ? (
          <>
            <Link href="/dashboard">Dashboard</Link>
            <form method="post" action="/api/logout">
              <button type="submit" className="nav-logout">Keluar</button>
            </form>
          </>
        ) : <Link href="/login">Login Staff</Link>}
        <Link href="/booking" className="nav-booking">Pesan Kamar <span>→</span></Link>
      </nav>
    </header>
  );
}
