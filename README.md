# Nagitara Suites — Next.js

Project ini adalah migrasi dari versi Node.js biasa ke Next.js App Router.

## Persiapan

1. Install Node.js versi LTS.
2. Pastikan MySQL/Laragon aktif.
3. Import `database.sql` ke phpMyAdmin atau HeidiSQL.
   **Catatan:** file SQL ini menjalankan `DROP DATABASE IF EXISTS nagitara;`
   sehingga database lama bernama `nagitara` akan dihapus dan dibuat ulang.
   Backup database lama sebelum mengimpor jika masih ada data penting.
4. Salin `.env.example` menjadi `.env.local`, lalu sesuaikan koneksi MySQL.

Contoh untuk Laragon:
```
DB_HOST=127.0.0.1
DB_PORT=3306
DB_USER=root
DB_PASS=
DB_NAME=nagitara
DB_SSL=false
```

## Menjalankan

Di terminal VS Code, dari folder project:

```
npm install
npm run dev
```

Buka http://localhost:3000

## Akun awal

Database SQL menyediakan akun:
- Admin: username `admin`
- Petugas: username `petugas`
- Manager: username `manager`

Password awal sesuai komentar di database SQL:
- `admin123`
- `petugas123`
- `manager123`

Ganti password akun setelah login pertama jika digunakan di luar lingkungan latihan.

## Catatan

- Foto kamar tetap menggunakan file dari `public/img/kamar`.
- Nama file gambar mengandung spasi; URL dibuat dengan encoding otomatis.
- Login memeriksa role yang dipilih dan tetap meminta username serta password.
- Sesi disimpan di tabel `sessions` MySQL.
"# nagitara-next" 
