-- PERHATIAN: baris pertama menghapus database lama beserta isinya
DROP DATABASE IF EXISTS nagitara;
CREATE DATABASE nagitara;
USE nagitara;

CREATE TABLE users (
  id INT AUTO_INCREMENT PRIMARY KEY,
  nama VARCHAR(100) NOT NULL,
  username VARCHAR(50) NOT NULL UNIQUE,
  password VARCHAR(255) NOT NULL,
  role ENUM('admin','petugas','manager') NOT NULL
);

CREATE TABLE rooms (
  id INT AUTO_INCREMENT PRIMARY KEY,
  tipe VARCHAR(50) NOT NULL,
  nuansa VARCHAR(30) NOT NULL,
  harga INT NOT NULL,
  stok INT NOT NULL,
  fasilitas VARCHAR(255) NOT NULL,
  gambar VARCHAR(100) NOT NULL
);

CREATE TABLE bookings (
  id INT AUTO_INCREMENT PRIMARY KEY,
  nama_tamu VARCHAR(100) NOT NULL,
  no_hp VARCHAR(20) NOT NULL,
  room_id INT NOT NULL,
  jumlah_kamar INT NOT NULL,
  kasur VARCHAR(30) NOT NULL,
  check_in DATE NOT NULL,
  check_out DATE NOT NULL,
  tambahan VARCHAR(255) NOT NULL,
  catatan TEXT,
  total INT NOT NULL,
  status VARCHAR(20) NOT NULL DEFAULT 'Menunggu',
  dibuat TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE sessions (
  id VARCHAR(128) PRIMARY KEY,
  data TEXT NOT NULL,
  updated INT NOT NULL
);

-- password: admin123, petugas123, manager123
INSERT INTO users (nama, username, password, role) VALUES
('Admin Nagitara','admin','8d596c4c6972b26e0d187d61c5a7b6d5:6f9badae4ac82a99178fb833bf57091b96ee93f59105ef7e039af530ee1cffd6c066314fc90f011ab928aaaf3783074299c8838d4d3fbb6ec86273341dc357bc','admin'),
('Petugas Resepsionis','petugas','dba6ad4f9f57ba710e8e499d31f47480:5ce3128cf3b13b67c28ff3c717a99c41c016e07a9340333a6770e5f0ed9191626b0d04a4cc0a406439158f94f64b27325a82c4d840483f94bd0d5928e4104067','petugas'),
('Manager Hotel','manager','023febf9cc2f21e62e1a4182a83a22f1:4bcf0d5c981819e412c37b309cb5bb296c915c37cc8ebf4436920bd4eaea8387c7143171f665a204f9fb5f813cf80d4d29767b99d2dbd06145d3c4879ebb2dd1','manager');

INSERT INTO rooms (tipe, nuansa, harga, stok, fasilitas, gambar) VALUES
('Vintage Medium', 'Vintage', 375000, 8, 'AC, Radio retro, Lantai tegel, WiFi', 'vintage-medium.jpg'),
('Vintage VIP', 'Vintage', 675000, 5, 'AC, Piringan hitam, Meja rias antik, Air panas, Sarapan', 'vintage-vip.jpg'),
('Vintage VVIP', 'Vintage', 1200000, 2, 'AC, Bathtub kaki singa, Ruang baca, Teras, Sarapan', 'vintage-vvip.jpg'),
('Classic Medium', 'Classic', 350000, 8, 'AC, TV, Meja kerja, WiFi', 'classic-medium.jpg'),
('Classic VIP', 'Classic', 625000, 5, 'AC, Smart TV, Sofa, Air panas, Sarapan', 'classic-vip.jpg'),
('Classic VVIP', 'Classic', 1125000, 2, 'AC, Ruang tamu, Bathtub, Mini bar, Sarapan', 'classic-vvip.jpg'),
('Modern Medium', 'Modern', 400000, 8, 'AC, Smart TV, WiFi cepat, Shower', 'modern-medium.jpg'),
('Modern VIP', 'Modern', 725000, 5, 'AC, Smart lock, Coffee maker, Kulkas mini, Sarapan', 'modern-vip.jpg'),
('Modern VVIP', 'Modern', 1275000, 2, 'AC, Home theater, Jacuzzi, Dapur kecil, Sarapan', 'modern-vvip.jpg'),
('Mewah Medium', 'Mewah', 600000, 8, 'AC, Smart TV, Air panas, Kulkas mini', 'mewah-medium.jpg'),
('Mewah VIP', 'Mewah', 1075000, 5, 'AC, Bathtub marmer, Mini bar, Lounge, Sarapan', 'mewah-vip.jpg'),
('Mewah VVIP', 'Mewah', 1925000, 2, 'AC, Kolam pribadi, Ruang makan, Butler 24 jam, Sarapan', 'mewah-vvip.jpg'),
('Tropis Medium', 'Tropis', 375000, 8, 'AC, Kipas rotan, Balkon, WiFi', 'tropis-medium.jpg'),
('Tropis VIP', 'Tropis', 675000, 5, 'AC, Balkon taman, Air panas, Hammock, Sarapan', 'tropis-vip.jpg'),
('Tropis VVIP', 'Tropis', 1225000, 2, 'AC, Vila taman, Kolam rendam, Gazebo, Sarapan', 'tropis-vvip.jpg'),
('Japandi Medium', 'Japandi', 425000, 8, 'AC, Furnitur kayu, Teko teh, WiFi', 'japandi-medium.jpg'),
('Japandi VIP', 'Japandi', 750000, 5, 'AC, Area tatami, Air panas, Set teh, Sarapan', 'japandi-vip.jpg'),
('Japandi VVIP', 'Japandi', 1350000, 2, 'AC, Bathtub kayu, Taman batu, Ruang santai, Sarapan', 'japandi-vvip.jpg');