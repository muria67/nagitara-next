import PrintButton from "../../components/PrintButton";
import { redirect } from "next/navigation";
import { query } from "../../lib/db";
import { getSession, hashPassword } from "../../lib/auth";
import { rupiah } from "../../lib/utils";

export const dynamic = "force-dynamic";
const statuses = ["Menunggu","Dikonfirmasi","Check-in","Selesai","Dibatalkan"];
const roles = ["petugas","manager","admin"];

function Stat({ label, value }) {
  return <div className="ns-dash-stat gold"><div className="ns-dash-stat-top"><span>✦</span><span className="ns-dash-stat-label">{label}</span></div><strong>{value}</strong><small>Data keseluruhan hotel</small></div>;
}

export default async function DashboardPage({ searchParams }) {
  const session = await getSession();
  if (!session?.user) redirect("/login");
  const user = session.user;
  const params = await searchParams;
  const bookings = await query(`SELECT b.*, r.tipe FROM bookings b JOIN rooms r ON r.id=b.room_id ORDER BY b.id DESC`);

  let content;
  if (user.role === "petugas") {
    content = <>
      <section className="ns-dash-stats">
        <Stat label="Booking Masuk" value={bookings.length}/>
        <Stat label="Menunggu" value={bookings.filter(b=>b.status==="Menunggu").length}/>
        <Stat label="Tamu Check-in" value={bookings.filter(b=>b.status==="Check-in").length}/>
        <Stat label="Pesanan Selesai" value={bookings.filter(b=>b.status==="Selesai").length}/>
      </section>
      <section className="ns-dash-panel">
        <div className="ns-dash-panel-heading"><div><span className="ns-dash-eyebrow">RESERVATION MANAGEMENT</span><h3>Daftar Reservasi</h3><p>Kelola status pemesanan kamar tamu.</p></div></div>
        <div className="ns-dash-table-wrap"><table className="ns-dash-table"><thead><tr><th>Kode</th><th>Nama Tamu</th><th>Kamar</th><th>Tanggal</th><th>Total</th><th>Status</th><th>Kelola</th></tr></thead><tbody>
          {bookings.map(b=><tr key={b.id}><td><strong>NS-{b.id}</strong></td><td><strong>{b.nama_tamu}</strong><small className="ns-table-sub">{b.no_hp}</small></td><td>{b.tipe}</td><td>{b.check_in}<small className="ns-table-sub">s/d {b.check_out}</small></td><td>{rupiah(b.total)}</td><td>{b.status}</td><td><form method="post" action="/api/dashboard" className="ns-status-form"><input type="hidden" name="aksi" value="status"/><input type="hidden" name="id" value={b.id}/><select name="status" defaultValue={b.status}>{statuses.map(s=><option key={s}>{s}</option>)}</select><button className="btn kecil">Simpan</button></form></td></tr>)}
          {!bookings.length && <tr><td colSpan="7" className="ns-empty">Belum ada reservasi masuk.</td></tr>}
        </tbody></table></div>
      </section>
    </>;
  } else if (user.role === "manager") {
    const active = bookings.filter(b=>b.status!=="Dibatalkan");
    const income = bookings.filter(b=>b.status==="Selesai").reduce((sum,b)=>sum+Number(b.total||0),0);
    const counts = {};
    active.forEach(b=>counts[b.tipe]=(counts[b.tipe]||0)+Number(b.jumlah_kamar));
    content = <>
      <section className="ns-dash-stats"><Stat label="Total Reservasi" value={active.length}/><Stat label="Pendapatan Selesai" value={rupiah(income)}/><Stat label="Total Tamu Check-in" value={bookings.filter(b=>b.status==="Check-in").length}/><Stat label="Menunggu" value={bookings.filter(b=>b.status==="Menunggu").length}/></section>
      <section className="ns-dash-panel"><div className="ns-dash-panel-heading"><div><span className="ns-dash-eyebrow">BUSINESS REPORT</span><h3>Laporan Hotel</h3></div><PrintButton>Cetak Laporan</PrintButton></div><div className="ns-report-content"><h4>Jumlah Kamar Dipesan per Tipe</h4>{Object.entries(counts).map(([t,n])=><div key={t}>{t}: <b>{n}</b></div>)}</div></section>
      <section className="ns-dash-panel"><div className="ns-dash-panel-heading"><div><span className="ns-dash-eyebrow">ALL RESERVATIONS</span><h3>Riwayat Reservasi</h3></div></div><div className="ns-dash-table-wrap"><table className="ns-dash-table"><thead><tr><th>Kode</th><th>Tamu</th><th>Kamar</th><th>Tanggal</th><th>Total</th><th>Status</th></tr></thead><tbody>{bookings.map(b=><tr key={b.id}><td>NS-{b.id}</td><td>{b.nama_tamu}</td><td>{b.tipe}</td><td>{b.check_in} - {b.check_out}</td><td>{rupiah(b.total)}</td><td>{b.status}</td></tr>)}</tbody></table></div></section>
    </>;
  } else if (user.role === "admin") {
    const rooms = await query("SELECT * FROM rooms ORDER BY nuansa,harga");
    const users = await query("SELECT id,nama,username,role FROM users ORDER BY id");
    content = <>
      <section className="ns-dash-panel"><div className="ns-dash-panel-heading"><div><span className="ns-dash-eyebrow">USER MANAGEMENT</span><h3>Daftar Pengguna</h3></div><span>{users.length} akun</span></div><div className="ns-dash-table-wrap"><table className="ns-dash-table"><thead><tr><th>Nama</th><th>Username</th><th>Role</th><th>Aksi</th></tr></thead><tbody>{users.map(u=><tr key={u.id}><td>{u.nama}</td><td>{u.username}</td><td>{u.role}</td><td>{u.id===user.id?"Akun Anda":<form method="post" action="/api/dashboard"><input type="hidden" name="aksi" value="hapus_user"/><input type="hidden" name="id" value={u.id}/><button className="btn kecil merah">Hapus</button></form>}</td></tr>)}</tbody></table></div></section>
      <section className="ns-dash-panel"><div className="ns-dash-panel-heading"><div><span className="ns-dash-eyebrow">CREATE ACCOUNT</span><h3>Tambah Pengguna</h3></div></div><form method="post" action="/api/dashboard" className="ns-admin-form"><input type="hidden" name="aksi" value="tambah_user"/><label>Nama Lengkap<input name="nama" required/></label><label>Username<input name="username" required/></label><label>Password<input name="password" type="password" minLength="6" required/></label><label>Role<select name="role">{roles.map(r=><option key={r}>{r}</option>)}</select></label><button className="btn">Tambah Pengguna</button></form></section>
      <section className="ns-dash-panel"><div className="ns-dash-panel-heading"><div><span className="ns-dash-eyebrow">ROOM MANAGEMENT</span><h3>Kelola Kamar</h3></div></div><div className="ns-admin-grid">{rooms.map(r=><form key={r.id} method="post" action="/api/dashboard" className="ns-admin-card"><input type="hidden" name="aksi" value="kamar"/><input type="hidden" name="id" value={r.id}/><span className="ns-dash-eyebrow">{r.nuansa}</span><h3>{r.tipe}</h3><label>Harga<input type="number" name="harga" min="0" defaultValue={r.harga}/></label><label>Jumlah kamar<input type="number" name="stok" min="0" defaultValue={r.stok}/></label><label>Fasilitas<textarea name="fasilitas" rows="3" maxLength="255" defaultValue={r.fasilitas}/></label><button className="btn kecil">Simpan Perubahan</button></form>)}</div></section>
    </>;
  } else redirect("/");

  return <main className="ns-dashboard">
    <div className="ns-dashboard-topbar"><div><span className="ns-dash-eyebrow">NAGITARA SUITES</span><h1>Selamat Datang, {user.nama}</h1></div><span className="ns-role-badge">{user.role}</span></div>
    {params?.error && <p className="pesan">Terjadi kesalahan saat menyimpan data.</p>}
    {content}
  </main>;
}
