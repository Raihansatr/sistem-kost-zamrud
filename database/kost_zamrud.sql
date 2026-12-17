-- phpMyAdmin SQL Dump
-- version 5.2.1
-- https://www.phpmyadmin.net/
--
-- Host: 127.0.0.1
-- Generation Time: Dec 17, 2026 at 01:45 PM
-- Server version: 10.4.32-MariaDB
-- PHP Version: 8.2.12

SET SQL_MODE = "NO_AUTO_VALUE_ON_ZERO";
START TRANSACTION;
SET time_zone = "+00:00";


/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET @OLD_CHARACTER_SET_RESULTS=@@CHARACTER_SET_RESULTS */;
/*!40101 SET @OLD_COLLATION_CONNECTION=@@COLLATION_CONNECTION */;
/*!40101 SET NAMES utf8mb4 */;

--
-- Database: `kost_zamrud`
--

-- --------------------------------------------------------

--
-- Table structure for table `akun`
--

CREATE TABLE `akun` (
  `id` int(10) UNSIGNED NOT NULL,
  `username` varchar(50) NOT NULL,
  `email` varchar(120) NOT NULL,
  `password_hash` varchar(255) NOT NULL,
  `nama` varchar(100) NOT NULL,
  `inisial` varchar(4) DEFAULT NULL,
  `role` enum('pengelola','penghuni') NOT NULL,
  `penghuni_id` varchar(10) DEFAULT NULL,
  `dibuat_pada` timestamp NOT NULL DEFAULT current_timestamp()
) ;

--
-- Dumping data for table `akun`
--

INSERT INTO `akun` (`id`, `username`, `email`, `password_hash`, `nama`, `inisial`, `role`, `penghuni_id`, `dibuat_pada`) VALUES
(1, 'ratna', 'ratna.pengelola@kostzamrud.id', '$2y$10$i0FCuDlljmOWp0oKuPC2sOXHFpHqG4AKrCCYHKt2E35d4uFZsibnS', 'Ibu Ratna', 'IR', 'pengelola', NULL, '2026-12-17 12:17:46'),
(2, 'budi', 'budi@kostzamrud.id', '$2y$10$i0FCuDlljmOWp0oKuPC2sOXHFpHqG4AKrCCYHKt2E35d4uFZsibnS', 'Budi Santoso', 'BS', 'penghuni', 'P001', '2026-12-17 12:17:46');

-- --------------------------------------------------------

--
-- Table structure for table `booking`
--

CREATE TABLE `booking` (
  `id` varchar(12) NOT NULL COMMENT 'mis. #BKG-001',
  `nama` varchar(100) NOT NULL,
  `hp` varchar(20) NOT NULL,
  `kamar_id` varchar(10) NOT NULL,
  `jenis` enum('Booking','Survei') NOT NULL,
  `tgl_rencana` date NOT NULL,
  `catatan` varchar(255) DEFAULT NULL,
  `status` enum('menunggu','dijadwalkan','dikonversi','dibatalkan') NOT NULL DEFAULT 'menunggu',
  `dibuat_pada` date NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `booking`
--

INSERT INTO `booking` (`id`, `nama`, `hp`, `kamar_id`, `jenis`, `tgl_rencana`, `catatan`, `status`, `dibuat_pada`) VALUES
('#BKG-001', 'Rendra Saputra', '0812-7000-2211', 'A-102', 'Booking', '2026-12-20', 'Ingin masuk awal Januari 2027, rencana DP setelah survei.', 'menunggu', '2026-12-16'),
('#BKG-002', 'Citra Ayu', '0857-3344-9988', 'B-201', 'Survei', '2026-12-19', 'Survei pukul 14.00 WIB bersama orang tua.', 'dijadwalkan', '2026-12-15');

-- --------------------------------------------------------

--
-- Table structure for table `bukti_bayar`
--

CREATE TABLE `bukti_bayar` (
  `id` int(10) UNSIGNED NOT NULL,
  `pembayaran_id` varchar(12) NOT NULL,
  `nama_file` varchar(150) NOT NULL,
  `path_file` varchar(255) DEFAULT NULL,
  `tipe_mime` varchar(50) DEFAULT NULL,
  `ukuran` varchar(20) DEFAULT NULL,
  `bank` varchar(50) DEFAULT NULL,
  `pengirim` varchar(100) DEFAULT NULL,
  `tgl_transfer` date DEFAULT NULL,
  `diunggah_pada` timestamp NOT NULL DEFAULT current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `bukti_bayar`
--

INSERT INTO `bukti_bayar` (`id`, `pembayaran_id`, `nama_file`, `path_file`, `tipe_mime`, `ukuran`, `bank`, `pengirim`, `tgl_transfer`, `diunggah_pada`) VALUES
(1, '#TGH-1201', 'struk_bca_des2026.jpg', NULL, NULL, '1.2 MB', 'Transfer BCA', 'Budi Santoso', '2026-12-06', '2026-12-17 12:17:46');

-- --------------------------------------------------------

--
-- Table structure for table `kamar`
--

CREATE TABLE `kamar` (
  `id` varchar(10) NOT NULL COMMENT 'mis. A-101',
  `nomor` varchar(10) NOT NULL,
  `lantai` tinyint(3) UNSIGNED NOT NULL,
  `tipe` varchar(30) NOT NULL COMMENT 'VIP AC / Standar',
  `harga` int(10) UNSIGNED NOT NULL COMMENT 'sewa per bulan (Rp)',
  `fasilitas` varchar(255) DEFAULT NULL,
  `status` enum('kosong','terisi') NOT NULL DEFAULT 'kosong'
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `kamar`
--

INSERT INTO `kamar` (`id`, `nomor`, `lantai`, `tipe`, `harga`, `fasilitas`, `status`) VALUES
('A-101', 'A-101', 1, 'VIP AC', 1650000, 'AC, KM Dalam, Kasur, Meja', 'terisi'),
('A-102', 'A-102', 1, 'VIP AC', 1650000, 'AC, KM Dalam, Kasur, WiFi', 'kosong'),
('A-103', 'A-103', 1, 'Standar', 1500000, 'Kipas, KM Dalam, Lemari', 'terisi'),
('A-104', 'A-104', 1, 'Standar', 1500000, 'Kipas, KM Dalam, Kasur, Meja', 'terisi'),
('A-105', 'A-105', 1, 'VIP AC', 1650000, 'AC, KM Dalam, Lemari, WiFi', 'terisi'),
('A-106', 'A-106', 1, 'Standar', 1350000, 'Kipas, Kasur, Meja Belajar', 'terisi'),
('A-107', 'A-107', 1, 'VIP AC', 1650000, 'AC, KM Dalam, Kasur, WiFi', 'terisi'),
('A-108', 'A-108', 1, 'Standar', 1350000, 'Kipas, Kasur, Lemari', 'terisi'),
('A-109', 'A-109', 1, 'VIP AC', 1650000, 'AC, KM Dalam, Lemari, Meja', 'terisi'),
('A-110', 'A-110', 1, 'Standar', 1500000, 'Kipas, KM Dalam, Lemari', 'terisi'),
('A-111', 'A-111', 1, 'Standar', 1350000, 'Kipas, Kasur, Meja Belajar', 'terisi'),
('A-112', 'A-112', 1, 'VIP AC', 1650000, 'AC, KM Dalam, Kasur, WiFi', 'terisi'),
('B-201', 'B-201', 2, 'Standar', 1350000, 'Kipas, Kasur, Meja Belajar', 'kosong'),
('B-202', 'B-202', 2, 'Standar', 1500000, 'Kipas, KM Dalam, Kasur, WiFi', 'terisi'),
('B-203', 'B-203', 2, 'Standar', 1500000, 'Kipas, KM Dalam, Meja, WiFi', 'terisi'),
('B-204', 'B-204', 2, 'VIP AC', 1750000, 'AC, KM Dalam, Balkon, WiFi', 'terisi'),
('B-205', 'B-205', 2, 'Standar', 1350000, 'Kipas, Kasur, Lemari, WiFi', 'terisi'),
('B-206', 'B-206', 2, 'Standar', 1500000, 'Kipas, KM Dalam, Kasur', 'terisi'),
('B-207', 'B-207', 2, 'VIP AC', 1650000, 'AC, KM Dalam, Kasur, Meja', 'terisi'),
('B-208', 'B-208', 2, 'Standar', 1350000, 'Kipas, Kasur, Meja Belajar', 'terisi'),
('B-209', 'B-209', 2, 'Standar', 1500000, 'Kipas, KM Dalam, Lemari', 'terisi'),
('B-210', 'B-210', 2, 'VIP AC', 1650000, 'AC, KM Dalam, Kasur, WiFi', 'kosong'),
('B-211', 'B-211', 2, 'Standar', 1350000, 'Kipas, Kasur, Lemari', 'kosong'),
('B-212', 'B-212', 2, 'VIP AC', 1750000, 'AC, KM Dalam, Balkon, WiFi', 'kosong');

-- --------------------------------------------------------

--
-- Table structure for table `pembayaran`
--

CREATE TABLE `pembayaran` (
  `id` varchar(12) NOT NULL COMMENT 'nomor tagihan, mis. #TGH-1201',
  `no_bayar` varchar(12) DEFAULT NULL COMMENT 'mis. #BYR-042',
  `no_transaksi` varchar(20) DEFAULT NULL COMMENT 'mis. TRX-2026-084 (terisi saat lunas/diajukan)',
  `penghuni_id` varchar(10) NOT NULL,
  `bulan` char(7) NOT NULL COMMENT 'periode YYYY-MM',
  `jumlah` int(10) UNSIGNED NOT NULL,
  `jatuh_tempo` date NOT NULL,
  `tgl_bayar` date DEFAULT NULL,
  `metode` varchar(30) DEFAULT NULL,
  `status` enum('belum_bayar','verifikasi','lunas','terlambat') NOT NULL DEFAULT 'belum_bayar',
  `terlambat_hari` smallint(5) UNSIGNED DEFAULT NULL,
  `alasan_tolak` varchar(255) DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `pembayaran`
--

INSERT INTO `pembayaran` (`id`, `no_bayar`, `no_transaksi`, `penghuni_id`, `bulan`, `jumlah`, `jatuh_tempo`, `tgl_bayar`, `metode`, `status`, `terlambat_hari`, `alasan_tolak`) VALUES
('#TGH-1201', '#BYR-042', 'TRX-2026-084', 'P001', '2026-12', 1650000, '2026-12-10', '2026-12-06', 'Transfer BCA', 'verifikasi', NULL, NULL),
('#TGH-1202', NULL, NULL, 'P002', '2026-12', 1500000, '2026-12-10', NULL, NULL, 'terlambat', 3, NULL),
('#TGH-1203', NULL, NULL, 'P012', '2026-12', 1500000, '2026-12-20', NULL, NULL, 'belum_bayar', NULL, NULL),
('#TGH-1204', NULL, 'TRX-2026-081', 'P014', '2026-12', 1750000, '2026-12-10', '2026-12-02', 'Transfer BCA', 'lunas', NULL, NULL),
('#TGH-1205', NULL, 'TRX-2026-082', 'P004', '2026-12', 1650000, '2026-12-10', '2026-12-03', 'Transfer Mandiri', 'lunas', NULL, NULL),
('#TGH-1206', NULL, 'TRX-2026-083', 'P015', '2026-12', 1350000, '2026-12-10', '2026-12-04', 'E-Wallet', 'lunas', NULL, NULL),
('#TGH-1207', NULL, 'TRX-2026-085', 'P003', '2026-12', 1500000, '2026-12-10', '2026-12-05', 'Transfer BCA', 'lunas', NULL, NULL),
('#TGH-1208', NULL, 'TRX-2026-086', 'P005', '2026-12', 1350000, '2026-12-10', '2026-12-05', 'Tunai', 'lunas', NULL, NULL),
('#TGH-1209', NULL, 'TRX-2026-087', 'P006', '2026-12', 1650000, '2026-12-10', '2026-12-06', 'Transfer BNI', 'lunas', NULL, NULL),
('#TGH-1210', NULL, 'TRX-2026-088', 'P007', '2026-12', 1350000, '2026-12-10', '2026-12-06', 'E-Wallet', 'lunas', NULL, NULL),
('#TGH-1211', NULL, 'TRX-2026-089', 'P008', '2026-12', 1650000, '2026-12-10', '2026-12-07', 'Transfer BCA', 'lunas', NULL, NULL),
('#TGH-1212', NULL, 'TRX-2026-090', 'P009', '2026-12', 1500000, '2026-12-10', '2026-12-07', 'Transfer Mandiri', 'lunas', NULL, NULL),
('#TGH-1213', NULL, 'TRX-2026-091', 'P010', '2026-12', 1350000, '2026-12-10', '2026-12-08', 'Tunai', 'lunas', NULL, NULL),
('#TGH-1214', NULL, 'TRX-2026-092', 'P011', '2026-12', 1650000, '2026-12-10', '2026-12-08', 'Transfer BCA', 'lunas', NULL, NULL),
('#TGH-1215', NULL, 'TRX-2026-093', 'P013', '2026-12', 1500000, '2026-12-10', '2026-12-09', 'E-Wallet', 'lunas', NULL, NULL),
('#TGH-1216', NULL, 'TRX-2026-094', 'P016', '2026-12', 1500000, '2026-12-10', '2026-12-09', 'Transfer BNI', 'lunas', NULL, NULL),
('#TGH-1217', NULL, 'TRX-2026-095', 'P017', '2026-12', 1650000, '2026-12-10', '2026-12-09', 'Transfer BCA', 'lunas', NULL, NULL),
('#TGH-1218', NULL, 'TRX-2026-096', 'P018', '2026-12', 1350000, '2026-12-10', '2026-12-10', 'Tunai', 'lunas', NULL, NULL),
('#TGH-1219', NULL, 'TRX-2026-097', 'P019', '2026-12', 1500000, '2026-12-10', '2026-12-10', 'Transfer BCA', 'lunas', NULL, NULL);

-- --------------------------------------------------------

--
-- Table structure for table `pengaduan`
--

CREATE TABLE `pengaduan` (
  `id` varchar(12) NOT NULL COMMENT 'mis. #ADU-018',
  `penghuni_id` varchar(10) NOT NULL,
  `kategori` varchar(30) NOT NULL COMMENT 'Air, AC, WiFi, Listrik, Furnitur, ...',
  `judul` varchar(150) NOT NULL,
  `deskripsi` text DEFAULT NULL,
  `tanggal` date NOT NULL,
  `status` enum('baru','diproses','selesai') NOT NULL DEFAULT 'baru',
  `catatan` varchar(255) DEFAULT NULL COMMENT 'tanggapan pengelola',
  `lampiran` varchar(255) DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `pengaduan`
--

INSERT INTO `pengaduan` (`id`, `penghuni_id`, `kategori`, `judul`, `deskripsi`, `tanggal`, `status`, `catatan`, `lampiran`) VALUES
('#ADU-011', 'P015', 'Furnitur', 'Kunci loker sepatu hilang', 'Kunci duplikat baru sudah diserahkan ke penghuni.', '2026-12-03', 'selesai', 'Selesai.', NULL),
('#ADU-012', 'P004', 'Air', 'Saluran air mandi mampet', 'Aliran air lantai kamar mandi lambat surut saat mandi.', '2026-12-06', 'selesai', 'Sudah dibersihkan.', NULL),
('#ADU-013', 'P014', 'Listrik', 'Stop kontak meja longgar', 'Sudah dikencangkan kembali oleh teknisi listrik.', '2026-12-09', 'selesai', 'Sudah aman digunakan.', NULL),
('#ADU-014', 'P012', 'Furnitur', 'Engsel pintu berbunyi', 'Pintu terasa sedikit seret dan berdecit saat dibuka penuh.', '2026-12-16', 'baru', NULL, NULL),
('#ADU-015', 'P002', 'Listrik', 'Lampu koridor berkedip', 'Sudah diganti bohlam baru oleh penjaga kost.', '2026-12-11', 'selesai', 'Selesai diganti lampu LED 12W.', NULL),
('#ADU-016', 'P013', 'WiFi', 'WiFi lantai 2 lambat', 'Koneksi sering terputus di malam hari.', '2026-12-14', 'diproses', 'Sedang pengecekan repeater lantai 2.', NULL),
('#ADU-017', 'P001', 'AC', 'AC kamar kurang dingin', 'Udara AC hanya keluar angin saja sejak malam hari.', '2026-12-15', 'diproses', 'Teknisi dijadwalkan besok pukul 10.00 WIB.', NULL),
('#ADU-018', 'P003', 'Air', 'Keran kamar mandi bocor', 'Air terus menetes sejak pagi meski keran sudah ditutup rapat.', '2026-12-16', 'baru', NULL, NULL);

-- --------------------------------------------------------

--
-- Table structure for table `pengaturan`
--

CREATE TABLE `pengaturan` (
  `id` tinyint(3) UNSIGNED NOT NULL DEFAULT 1,
  `nama_kost` varchar(100) NOT NULL,
  `nama_pengelola` varchar(100) NOT NULL,
  `alamat` varchar(255) NOT NULL,
  `maps_url` varchar(255) DEFAULT NULL,
  `bank` varchar(50) NOT NULL,
  `no_rekening` varchar(30) NOT NULL,
  `no_rekening_tampil` varchar(30) DEFAULT NULL,
  `atas_nama` varchar(100) NOT NULL,
  `wa_pengelola` varchar(20) NOT NULL,
  `jatuh_tempo_hari` tinyint(3) UNSIGNED NOT NULL DEFAULT 10,
  `denda_terlambat` int(10) UNSIGNED NOT NULL DEFAULT 0,
  `jam_malam` varchar(255) DEFAULT NULL,
  `aturan` text DEFAULT NULL,
  `periode_aktif` char(7) NOT NULL COMMENT 'format YYYY-MM'
) ;

--
-- Dumping data for table `pengaturan`
--

INSERT INTO `pengaturan` (`id`, `nama_kost`, `nama_pengelola`, `alamat`, `maps_url`, `bank`, `no_rekening`, `no_rekening_tampil`, `atas_nama`, `wa_pengelola`, `jatuh_tempo_hari`, `denda_terlambat`, `jam_malam`, `aturan`, `periode_aktif`) VALUES
(1, 'Kost Zamrud', 'Ibu Ratna', 'Jl. Zamrud Raya No. 12, Jakarta Selatan (ubah di Pengaturan)', 'https://maps.google.com/?q=Jakarta+Selatan', 'Bank BCA', '8840129344', '8840-1293-44', 'Ratna Wijaya', '081200008899', 10, 50000, '23.00 WIB (pintu utama dikunci, penghuni membawa kunci masing-masing)', 'Dilarang merokok di dalam kamar\nTamu lawan jenis hanya diperbolehkan di ruang tamu (maks. 21.00 WIB)\nParkir motor wajib rapi di area yang disediakan\nMenjaga kebersihan dapur dan fasilitas bersama', '2026-12');

-- --------------------------------------------------------

--
-- Table structure for table `penghuni`
--

CREATE TABLE `penghuni` (
  `id` varchar(10) NOT NULL COMMENT 'mis. P001',
  `nama` varchar(100) NOT NULL,
  `hp` varchar(20) NOT NULL,
  `kamar_id` varchar(10) DEFAULT NULL COMMENT 'kamar yang ditempati / terakhir ditempati',
  `tgl_masuk` date NOT NULL,
  `deposit` int(10) UNSIGNED NOT NULL DEFAULT 0,
  `status` enum('aktif','checkout') NOT NULL DEFAULT 'aktif',
  `tgl_keluar` date DEFAULT NULL,
  `alasan_keluar` varchar(255) DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `penghuni`
--

INSERT INTO `penghuni` (`id`, `nama`, `hp`, `kamar_id`, `tgl_masuk`, `deposit`, `status`, `tgl_keluar`, `alasan_keluar`) VALUES
('P001', 'Budi Santoso', '0812-3456-7890', 'A-101', '2026-06-01', 500000, 'aktif', NULL, NULL),
('P002', 'Siti Aminah', '0812-4455-6677', 'A-103', '2026-07-15', 500000, 'aktif', NULL, NULL),
('P003', 'Dewi Lestari', '0815-2233-4455', 'A-104', '2026-05-12', 500000, 'aktif', NULL, NULL),
('P004', 'Bagus Prakoso', '0819-3344-5566', 'A-105', '2026-02-05', 500000, 'aktif', NULL, NULL),
('P005', 'Ahmad Fauzi', '0857-9911-2233', 'A-106', '2026-07-15', 500000, 'aktif', NULL, NULL),
('P006', 'Fajar Nugroho', '0813-7788-9900', 'A-107', '2026-03-04', 500000, 'aktif', NULL, NULL),
('P007', 'Nadia Putri', '0878-5566-7788', 'A-108', '2026-09-01', 500000, 'aktif', NULL, NULL),
('P008', 'Rizky Hidayat', '0822-1122-3344', 'A-109', '2026-04-18', 500000, 'aktif', NULL, NULL),
('P009', 'Putri Maharani', '0811-6677-8899', 'A-110', '2026-05-20', 500000, 'aktif', NULL, NULL),
('P010', 'Arif Wibowo', '0856-4433-2211', 'A-111', '2026-08-11', 500000, 'aktif', NULL, NULL),
('P011', 'Yoga Pratama', '0818-2211-4433', 'A-112', '2026-06-25', 500000, 'aktif', NULL, NULL),
('P012', 'Dimas Pratama', '0821-7788-4455', 'B-202', '2026-08-10', 500000, 'aktif', NULL, NULL),
('P013', 'Riko Saputra', '0852-6677-8899', 'B-203', '2026-04-20', 500000, 'aktif', NULL, NULL),
('P014', 'Rina Kartika', '0813-5566-1122', 'B-204', '2026-09-03', 500000, 'aktif', NULL, NULL),
('P015', 'Laras Putri', '0877-9900-1122', 'B-205', '2026-07-02', 500000, 'aktif', NULL, NULL),
('P016', 'Hendra Gunawan', '0812-8877-6655', 'B-206', '2026-03-14', 500000, 'aktif', NULL, NULL),
('P017', 'Maya Sari', '0858-3322-1100', 'B-207', '2026-10-01', 500000, 'aktif', NULL, NULL),
('P018', 'Tegar Santoso', '0817-5544-3322', 'B-208', '2026-08-22', 500000, 'aktif', NULL, NULL),
('P019', 'Vina Melati', '0895-6655-4433', 'B-209', '2026-10-05', 500000, 'aktif', NULL, NULL),
('P020', 'Andi Wijaya', '0896-1122-3344', 'A-102', '2026-01-12', 500000, 'checkout', '2026-11-30', 'Pindah tugas kerja');

-- --------------------------------------------------------

--
-- Table structure for table `riwayat_pendapatan`
--

CREATE TABLE `riwayat_pendapatan` (
  `id` int(10) UNSIGNED NOT NULL,
  `bulan` char(7) NOT NULL COMMENT 'YYYY-MM',
  `label` varchar(10) NOT NULL,
  `total` bigint(20) UNSIGNED NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `riwayat_pendapatan`
--

INSERT INTO `riwayat_pendapatan` (`id`, `bulan`, `label`, `total`) VALUES
(1, '2026-07', 'Jul', 21500000),
(2, '2026-08', 'Agu', 22800000),
(3, '2026-09', 'Sep', 24200000),
(4, '2026-10', 'Okt', 25100000),
(5, '2026-11', 'Nov', 26300000);

-- --------------------------------------------------------

--
-- Stand-in structure for view `v_pendapatan_bulanan`
-- (See below for the actual view)
--
CREATE TABLE `v_pendapatan_bulanan` (
`bulan` char(7)
,`diterima` decimal(32,0)
,`belum_diterima` decimal(32,0)
,`jumlah_tagihan` bigint(21)
);

-- --------------------------------------------------------

--
-- Stand-in structure for view `v_ringkasan_kamar`
-- (See below for the actual view)
--
CREATE TABLE `v_ringkasan_kamar` (
`id` varchar(10)
,`lantai` tinyint(3) unsigned
,`tipe` varchar(30)
,`harga` int(10) unsigned
,`status` enum('kosong','terisi')
,`penghuni_aktif` varchar(100)
);

-- --------------------------------------------------------

--
-- Stand-in structure for view `v_tagihan`
-- (See below for the actual view)
--
CREATE TABLE `v_tagihan` (
`no_tagihan` varchar(12)
,`bulan` char(7)
,`penghuni` varchar(100)
,`hp` varchar(20)
,`kamar_id` varchar(10)
,`jumlah` int(10) unsigned
,`jatuh_tempo` date
,`tgl_bayar` date
,`metode` varchar(30)
,`status` enum('belum_bayar','verifikasi','lunas','terlambat')
,`terlambat_hari` smallint(5) unsigned
);

-- --------------------------------------------------------

--
-- Structure for view `v_pendapatan_bulanan`
--
DROP TABLE IF EXISTS `v_pendapatan_bulanan`;

CREATE ALGORITHM=UNDEFINED DEFINER=`root`@`localhost` SQL SECURITY DEFINER VIEW `v_pendapatan_bulanan`  AS SELECT `pembayaran`.`bulan` AS `bulan`, sum(case when `pembayaran`.`status` = 'lunas' then `pembayaran`.`jumlah` else 0 end) AS `diterima`, sum(case when `pembayaran`.`status` <> 'lunas' then `pembayaran`.`jumlah` else 0 end) AS `belum_diterima`, count(0) AS `jumlah_tagihan` FROM `pembayaran` GROUP BY `pembayaran`.`bulan` ;

-- --------------------------------------------------------

--
-- Structure for view `v_ringkasan_kamar`
--
DROP TABLE IF EXISTS `v_ringkasan_kamar`;

CREATE ALGORITHM=UNDEFINED DEFINER=`root`@`localhost` SQL SECURITY DEFINER VIEW `v_ringkasan_kamar`  AS SELECT `k`.`id` AS `id`, `k`.`lantai` AS `lantai`, `k`.`tipe` AS `tipe`, `k`.`harga` AS `harga`, `k`.`status` AS `status`, `pg`.`nama` AS `penghuni_aktif` FROM (`kamar` `k` left join `penghuni` `pg` on(`pg`.`kamar_id` = `k`.`id` and `pg`.`status` = 'aktif')) ;

-- --------------------------------------------------------

--
-- Structure for view `v_tagihan`
--
DROP TABLE IF EXISTS `v_tagihan`;

CREATE ALGORITHM=UNDEFINED DEFINER=`root`@`localhost` SQL SECURITY DEFINER VIEW `v_tagihan`  AS SELECT `p`.`id` AS `no_tagihan`, `p`.`bulan` AS `bulan`, `pg`.`nama` AS `penghuni`, `pg`.`hp` AS `hp`, `pg`.`kamar_id` AS `kamar_id`, `p`.`jumlah` AS `jumlah`, `p`.`jatuh_tempo` AS `jatuh_tempo`, `p`.`tgl_bayar` AS `tgl_bayar`, `p`.`metode` AS `metode`, `p`.`status` AS `status`, `p`.`terlambat_hari` AS `terlambat_hari` FROM (`pembayaran` `p` join `penghuni` `pg` on(`pg`.`id` = `p`.`penghuni_id`)) ;

--
-- Indexes for dumped tables
--

--
-- Indexes for table `akun`
--
ALTER TABLE `akun`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `uq_akun_username` (`username`),
  ADD UNIQUE KEY `uq_akun_email` (`email`),
  ADD UNIQUE KEY `uq_akun_penghuni` (`penghuni_id`);

--
-- Indexes for table `booking`
--
ALTER TABLE `booking`
  ADD PRIMARY KEY (`id`),
  ADD KEY `idx_booking_status` (`status`),
  ADD KEY `idx_booking_kamar` (`kamar_id`);

--
-- Indexes for table `bukti_bayar`
--
ALTER TABLE `bukti_bayar`
  ADD PRIMARY KEY (`id`),
  ADD KEY `idx_bukti_bayar` (`pembayaran_id`);

--
-- Indexes for table `kamar`
--
ALTER TABLE `kamar`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `uq_kamar_nomor` (`nomor`),
  ADD KEY `idx_kamar_status` (`status`),
  ADD KEY `idx_kamar_lantai` (`lantai`);

--
-- Indexes for table `pembayaran`
--
ALTER TABLE `pembayaran`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `uq_bayar_penghuni_bulan` (`penghuni_id`,`bulan`),
  ADD UNIQUE KEY `uq_bayar_trx` (`no_transaksi`),
  ADD KEY `idx_bayar_bulan_status` (`bulan`,`status`);

--
-- Indexes for table `pengaduan`
--
ALTER TABLE `pengaduan`
  ADD PRIMARY KEY (`id`),
  ADD KEY `idx_adu_status` (`status`),
  ADD KEY `idx_adu_penghuni` (`penghuni_id`);

--
-- Indexes for table `pengaturan`
--
ALTER TABLE `pengaturan`
  ADD PRIMARY KEY (`id`);

--
-- Indexes for table `penghuni`
--
ALTER TABLE `penghuni`
  ADD PRIMARY KEY (`id`),
  ADD KEY `idx_penghuni_kamar` (`kamar_id`),
  ADD KEY `idx_penghuni_status` (`status`);

--
-- Indexes for table `riwayat_pendapatan`
--
ALTER TABLE `riwayat_pendapatan`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `uq_riwayat_bulan` (`bulan`);

--
-- AUTO_INCREMENT for dumped tables
--

--
-- AUTO_INCREMENT for table `akun`
--
ALTER TABLE `akun`
  MODIFY `id` int(10) UNSIGNED NOT NULL AUTO_INCREMENT;

--
-- AUTO_INCREMENT for table `bukti_bayar`
--
ALTER TABLE `bukti_bayar`
  MODIFY `id` int(10) UNSIGNED NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=2;

--
-- AUTO_INCREMENT for table `riwayat_pendapatan`
--
ALTER TABLE `riwayat_pendapatan`
  MODIFY `id` int(10) UNSIGNED NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=6;

--
-- Constraints for dumped tables
--

--
-- Constraints for table `akun`
--
ALTER TABLE `akun`
  ADD CONSTRAINT `fk_akun_penghuni` FOREIGN KEY (`penghuni_id`) REFERENCES `penghuni` (`id`) ON DELETE CASCADE ON UPDATE CASCADE;

--
-- Constraints for table `booking`
--
ALTER TABLE `booking`
  ADD CONSTRAINT `fk_booking_kamar` FOREIGN KEY (`kamar_id`) REFERENCES `kamar` (`id`) ON DELETE CASCADE ON UPDATE CASCADE;

--
-- Constraints for table `bukti_bayar`
--
ALTER TABLE `bukti_bayar`
  ADD CONSTRAINT `fk_bukti_bayar` FOREIGN KEY (`pembayaran_id`) REFERENCES `pembayaran` (`id`) ON DELETE CASCADE ON UPDATE CASCADE;

--
-- Constraints for table `pembayaran`
--
ALTER TABLE `pembayaran`
  ADD CONSTRAINT `fk_bayar_penghuni` FOREIGN KEY (`penghuni_id`) REFERENCES `penghuni` (`id`) ON UPDATE CASCADE;

--
-- Constraints for table `pengaduan`
--
ALTER TABLE `pengaduan`
  ADD CONSTRAINT `fk_adu_penghuni` FOREIGN KEY (`penghuni_id`) REFERENCES `penghuni` (`id`) ON DELETE CASCADE ON UPDATE CASCADE;

--
-- Constraints for table `penghuni`
--
ALTER TABLE `penghuni`
  ADD CONSTRAINT `fk_penghuni_kamar` FOREIGN KEY (`kamar_id`) REFERENCES `kamar` (`id`) ON DELETE SET NULL ON UPDATE CASCADE;
COMMIT;

/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
