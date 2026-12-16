import Link from "next/link";
import { redirect } from "next/navigation";
import { getSession } from "../../lib/auth";

const roles = { petugas: "Petugas", manager: "Manager", admin: "Admin" };

export default async function LoginPage({ searchParams }) {
  const session = await getSession();
  if (session?.user) redirect("/dashboard");
  const params = await searchParams;
  const role = roles[params?.role] ? params.role : "";
  return (
    <main className="login-page">
      <div className="login-card">
        <div className="login-logo"><div className="brand-icon">N</div><h2>Nagitara Suites</h2><p>Portal Login Staff Hotel</p></div>
        <div className="login-role"><span>LOGIN SEBAGAI</span><h3>{role ? roles[role] : "Staff Hotel"}</h3></div>
        {params?.error && <p className="pesan">{params.error === "role" ? `Akun ini bukan akun ${roles[role] || "yang dipilih"}.` : "Username atau password salah."}</p>}
        <form method="post" action="/api/login">
          <input type="hidden" name="role" value={role} />
          <label>Username<input type="text" name="username" placeholder="Masukkan username" autoComplete="username" required autoFocus /></label>
          <label>Password<input type="password" name="password" placeholder="Masukkan password" autoComplete="current-password" required /></label>
          <button type="submit" className="btn">Masuk ke Dashboard →</button>
        </form>
        <Link href="/" className="login-back">← Kembali ke Beranda</Link>
      </div>
    </main>
  );
}
