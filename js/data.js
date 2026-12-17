const KZ_DB_KEY = "kz_db_v2";

const DEFAULT_SETTINGS = {
  nama: "Kost Zamrud",
  namaPengelola: "Ibu Ratna",
  alamat: "Jl. Zamrud Raya No. 12, Jakarta Selatan (ubah di Pengaturan)",
  mapsUrl: "https://maps.google.com/?q=Jakarta+Selatan",
  bank: "Bank BCA",
  norek: "8840129344",
  norekDisplay: "8840-1293-44",
  atasNama: "Ratna Wijaya",
  waPengelola: "081200008899",
  jatuhTempoHari: 10,
  dendaTerlambat: 50000,
  jamMalam:
    "23.00 WIB (pintu utama dikunci, penghuni membawa kunci masing-masing)",
  aturan: [
    "Dilarang merokok di dalam kamar",
    "Tamu lawan jenis hanya diperbolehkan di ruang tamu (maks. 21.00 WIB)",
    "Parkir motor wajib rapi di area yang disediakan",
    "Menjaga kebersihan dapur dan fasilitas bersama",
  ].join("\n"),
};

const DEFAULT_DB = {
  meta: {
    activePeriod: "2026-12",
  },
  settings: { ...DEFAULT_SETTINGS },
  accounts: [
    {
      username: "budi",
      email: "budi@kostzamrud.id",
      password: "password123",
      nama: "Budi Santoso",
      inisial: "BS",
      role: "penghuni",
      residentId: "P001",
    },
  ],
  rooms: [
    // Lantai 1 (A-101 s.d. A-112)
    {
      id: "A-101",
      nomor: "A-101",
      lantai: 1,
      tipe: "VIP AC",
      harga: 1650000,
      fasilitas: "AC, KM Dalam, Kasur, Meja",
      status: "terisi",
    },
    {
      id: "A-102",
      nomor: "A-102",
      lantai: 1,
      tipe: "VIP AC",
      harga: 1650000,
      fasilitas: "AC, KM Dalam, Kasur, WiFi",
      status: "kosong",
    },
    {
      id: "A-103",
      nomor: "A-103",
      lantai: 1,
      tipe: "Standar",
      harga: 1500000,
      fasilitas: "Kipas, KM Dalam, Lemari",
      status: "terisi",
    },
    {
      id: "A-104",
      nomor: "A-104",
      lantai: 1,
      tipe: "Standar",
      harga: 1500000,
      fasilitas: "Kipas, KM Dalam, Kasur, Meja",
      status: "terisi",
    },
    {
      id: "A-105",
      nomor: "A-105",
      lantai: 1,
      tipe: "VIP AC",
      harga: 1650000,
      fasilitas: "AC, KM Dalam, Lemari, WiFi",
      status: "terisi",
    },
    {
      id: "A-106",
      nomor: "A-106",
      lantai: 1,
      tipe: "Standar",
      harga: 1350000,
      fasilitas: "Kipas, Kasur, Meja Belajar",
      status: "terisi",
    },
    {
      id: "A-107",
      nomor: "A-107",
      lantai: 1,
      tipe: "VIP AC",
      harga: 1650000,
      fasilitas: "AC, KM Dalam, Kasur, WiFi",
      status: "terisi",
    },
    {
      id: "A-108",
      nomor: "A-108",
      lantai: 1,
      tipe: "Standar",
      harga: 1350000,
      fasilitas: "Kipas, Kasur, Lemari",
      status: "terisi",
    },
    {
      id: "A-109",
      nomor: "A-109",
      lantai: 1,
      tipe: "VIP AC",
      harga: 1650000,
      fasilitas: "AC, KM Dalam, Lemari, Meja",
      status: "terisi",
    },
    {
      id: "A-110",
      nomor: "A-110",
      lantai: 1,
      tipe: "Standar",
      harga: 1500000,
      fasilitas: "Kipas, KM Dalam, Lemari",
      status: "terisi",
    },
    {
      id: "A-111",
      nomor: "A-111",
      lantai: 1,
      tipe: "Standar",
      harga: 1350000,
      fasilitas: "Kipas, Kasur, Meja Belajar",
      status: "terisi",
    },
    {
      id: "A-112",
      nomor: "A-112",
      lantai: 1,
      tipe: "VIP AC",
      harga: 1650000,
      fasilitas: "AC, KM Dalam, Kasur, WiFi",
      status: "terisi",
    },
    // Lantai 2 (B-201 s.d. B-212)
    {
      id: "B-201",
      nomor: "B-201",
      lantai: 2,
      tipe: "Standar",
      harga: 1350000,
      fasilitas: "Kipas, Kasur, Meja Belajar",
      status: "kosong",
    },
    {
      id: "B-202",
      nomor: "B-202",
      lantai: 2,
      tipe: "Standar",
      harga: 1500000,
      fasilitas: "Kipas, KM Dalam, Kasur, WiFi",
      status: "terisi",
    },
    {
      id: "B-203",
      nomor: "B-203",
      lantai: 2,
      tipe: "Standar",
      harga: 1500000,
      fasilitas: "Kipas, KM Dalam, Meja, WiFi",
      status: "terisi",
    },
    {
      id: "B-204",
      nomor: "B-204",
      lantai: 2,
      tipe: "VIP AC",
      harga: 1750000,
      fasilitas: "AC, KM Dalam, Balkon, WiFi",
      status: "terisi",
    },
    {
      id: "B-205",
      nomor: "B-205",
      lantai: 2,
      tipe: "Standar",
      harga: 1350000,
      fasilitas: "Kipas, Kasur, Lemari, WiFi",
      status: "terisi",
    },
    {
      id: "B-206",
      nomor: "B-206",
      lantai: 2,
      tipe: "Standar",
      harga: 1500000,
      fasilitas: "Kipas, KM Dalam, Kasur",
      status: "terisi",
    },
    {
      id: "B-207",
      nomor: "B-207",
      lantai: 2,
      tipe: "VIP AC",
      harga: 1650000,
      fasilitas: "AC, KM Dalam, Kasur, Meja",
      status: "terisi",
    },
    {
      id: "B-208",
      nomor: "B-208",
      lantai: 2,
      tipe: "Standar",
      harga: 1350000,
      fasilitas: "Kipas, Kasur, Meja Belajar",
      status: "terisi",
    },
    {
      id: "B-209",
      nomor: "B-209",
      lantai: 2,
      tipe: "Standar",
      harga: 1500000,
      fasilitas: "Kipas, KM Dalam, Lemari",
      status: "terisi",
    },
    {
      id: "B-210",
      nomor: "B-210",
      lantai: 2,
      tipe: "VIP AC",
      harga: 1650000,
      fasilitas: "AC, KM Dalam, Kasur, WiFi",
      status: "kosong",
    },
    {
      id: "B-211",
      nomor: "B-211",
      lantai: 2,
      tipe: "Standar",
      harga: 1350000,
      fasilitas: "Kipas, Kasur, Lemari",
      status: "kosong",
    },
    {
      id: "B-212",
      nomor: "B-212",
      lantai: 2,
      tipe: "VIP AC",
      harga: 1750000,
      fasilitas: "AC, KM Dalam, Balkon, WiFi",
      status: "kosong",
    },
  ],
  residents: [
    {
      id: "P001",
      nama: "Budi Santoso",
      hp: "0812-3456-7890",
      roomId: "A-101",
      tglMasuk: "2026-06-01",
      deposit: 500000,
      status: "aktif",
    },
    {
      id: "P002",
      nama: "Siti Aminah",
      hp: "0812-4455-6677",
      roomId: "A-103",
      tglMasuk: "2026-07-15",
      deposit: 500000,
      status: "aktif",
    },
    {
      id: "P003",
      nama: "Dewi Lestari",
      hp: "0815-2233-4455",
      roomId: "A-104",
      tglMasuk: "2026-05-12",
      deposit: 500000,
      status: "aktif",
    },
    {
      id: "P004",
      nama: "Bagus Prakoso",
      hp: "0819-3344-5566",
      roomId: "A-105",
      tglMasuk: "2026-02-05",
      deposit: 500000,
      status: "aktif",
    },
    {
      id: "P005",
      nama: "Ahmad Fauzi",
      hp: "0857-9911-2233",
      roomId: "A-106",
      tglMasuk: "2026-07-15",
      deposit: 500000,
      status: "aktif",
    },
    {
      id: "P006",
      nama: "Fajar Nugroho",
      hp: "0813-7788-9900",
      roomId: "A-107",
      tglMasuk: "2026-03-04",
      deposit: 500000,
      status: "aktif",
    },
    {
      id: "P007",
      nama: "Nadia Putri",
      hp: "0878-5566-7788",
      roomId: "A-108",
      tglMasuk: "2026-09-01",
      deposit: 500000,
      status: "aktif",
    },
    {
      id: "P008",
      nama: "Rizky Hidayat",
      hp: "0822-1122-3344",
      roomId: "A-109",
      tglMasuk: "2026-04-18",
      deposit: 500000,
      status: "aktif",
    },
    {
      id: "P009",
      nama: "Putri Maharani",
      hp: "0811-6677-8899",
      roomId: "A-110",
      tglMasuk: "2026-05-20",
      deposit: 500000,
      status: "aktif",
    },
    {
      id: "P010",
      nama: "Arif Wibowo",
      hp: "0856-4433-2211",
      roomId: "A-111",
      tglMasuk: "2026-08-11",
      deposit: 500000,
      status: "aktif",
    },
    {
      id: "P011",
      nama: "Yoga Pratama",
      hp: "0818-2211-4433",
      roomId: "A-112",
      tglMasuk: "2026-06-25",
      deposit: 500000,
      status: "aktif",
    },
    {
      id: "P012",
      nama: "Dimas Pratama",
      hp: "0821-7788-4455",
      roomId: "B-202",
      tglMasuk: "2026-08-10",
      deposit: 500000,
      status: "aktif",
    },
    {
      id: "P013",
      nama: "Riko Saputra",
      hp: "0852-6677-8899",
      roomId: "B-203",
      tglMasuk: "2026-04-20",
      deposit: 500000,
      status: "aktif",
    },
    {
      id: "P014",
      nama: "Rina Kartika",
      hp: "0813-5566-1122",
      roomId: "B-204",
      tglMasuk: "2026-09-03",
      deposit: 500000,
      status: "aktif",
    },
    {
      id: "P015",
      nama: "Laras Putri",
      hp: "0877-9900-1122",
      roomId: "B-205",
      tglMasuk: "2026-07-02",
      deposit: 500000,
      status: "aktif",
    },
    {
      id: "P016",
      nama: "Hendra Gunawan",
      hp: "0812-8877-6655",
      roomId: "B-206",
      tglMasuk: "2026-03-14",
      deposit: 500000,
      status: "aktif",
    },
    {
      id: "P017",
      nama: "Maya Sari",
      hp: "0858-3322-1100",
      roomId: "B-207",
      tglMasuk: "2026-10-01",
      deposit: 500000,
      status: "aktif",
    },
    {
      id: "P018",
      nama: "Tegar Santoso",
      hp: "0817-5544-3322",
      roomId: "B-208",
      tglMasuk: "2026-08-22",
      deposit: 500000,
      status: "aktif",
    },
    {
      id: "P019",
      nama: "Vina Melati",
      hp: "0895-6655-4433",
      roomId: "B-209",
      tglMasuk: "2026-10-05",
      deposit: 500000,
      status: "aktif",
    },
    {
      id: "P020",
      nama: "Andi Wijaya",
      hp: "0896-1122-3344",
      roomId: "A-102",
      tglMasuk: "2026-01-12",
      deposit: 500000,
      status: "checkout",
      tglKeluar: "2026-11-30",
      alasanKeluar: "Pindah tugas kerja",
    },
  ],
  payments: [
    {
      id: "#TGH-1201",
      byrNo: "#BYR-042",
      trxNo: "TRX-2026-084",
      residentId: "P001",
      bulan: "2026-12",
      jumlah: 1650000,
      jatuhTempo: "2026-12-10",
      tglBayar: "2026-12-06",
      metode: "Transfer BCA",
      status: "verifikasi",
      rejectReason: "",
      bukti: {
        nama: "struk_bca_des2026.jpg",
        ukuran: "1.2 MB",
        bank: "Transfer BCA",
        tgl: "2026-12-06",
        pengirim: "Budi Santoso",
      },
    },
    {
      id: "#TGH-1202",
      trxNo: "-",
      residentId: "P002",
      bulan: "2026-12",
      jumlah: 1500000,
      jatuhTempo: "2026-12-10",
      tglBayar: "",
      metode: "",
      status: "terlambat",
      terlambatHari: 3,
      rejectReason: "",
    },
    {
      id: "#TGH-1203",
      trxNo: "-",
      residentId: "P012",
      bulan: "2026-12",
      jumlah: 1500000,
      jatuhTempo: "2026-12-20",
      tglBayar: "",
      metode: "",
      status: "belum_bayar",
      rejectReason: "",
    },
    {
      id: "#TGH-1204",
      trxNo: "TRX-2026-081",
      residentId: "P014",
      bulan: "2026-12",
      jumlah: 1750000,
      jatuhTempo: "2026-12-10",
      tglBayar: "2026-12-02",
      metode: "Transfer BCA",
      status: "lunas",
    },
    {
      id: "#TGH-1205",
      trxNo: "TRX-2026-082",
      residentId: "P004",
      bulan: "2026-12",
      jumlah: 1650000,
      jatuhTempo: "2026-12-10",
      tglBayar: "2026-12-03",
      metode: "Transfer Mandiri",
      status: "lunas",
    },
    {
      id: "#TGH-1206",
      trxNo: "TRX-2026-083",
      residentId: "P015",
      bulan: "2026-12",
      jumlah: 1350000,
      jatuhTempo: "2026-12-10",
      tglBayar: "2026-12-04",
      metode: "E-Wallet",
      status: "lunas",
    },
    {
      id: "#TGH-1207",
      trxNo: "TRX-2026-085",
      residentId: "P003",
      bulan: "2026-12",
      jumlah: 1500000,
      jatuhTempo: "2026-12-10",
      tglBayar: "2026-12-05",
      metode: "Transfer BCA",
      status: "lunas",
    },
    {
      id: "#TGH-1208",
      trxNo: "TRX-2026-086",
      residentId: "P005",
      bulan: "2026-12",
      jumlah: 1350000,
      jatuhTempo: "2026-12-10",
      tglBayar: "2026-12-05",
      metode: "Tunai",
      status: "lunas",
    },
    {
      id: "#TGH-1209",
      trxNo: "TRX-2026-087",
      residentId: "P006",
      bulan: "2026-12",
      jumlah: 1650000,
      jatuhTempo: "2026-12-10",
      tglBayar: "2026-12-06",
      metode: "Transfer BNI",
      status: "lunas",
    },
    {
      id: "#TGH-1210",
      trxNo: "TRX-2026-088",
      residentId: "P007",
      bulan: "2026-12",
      jumlah: 1350000,
      jatuhTempo: "2026-12-10",
      tglBayar: "2026-12-06",
      metode: "E-Wallet",
      status: "lunas",
    },
    {
      id: "#TGH-1211",
      trxNo: "TRX-2026-089",
      residentId: "P008",
      bulan: "2026-12",
      jumlah: 1650000,
      jatuhTempo: "2026-12-10",
      tglBayar: "2026-12-07",
      metode: "Transfer BCA",
      status: "lunas",
    },
    {
      id: "#TGH-1212",
      trxNo: "TRX-2026-090",
      residentId: "P009",
      bulan: "2026-12",
      jumlah: 1500000,
      jatuhTempo: "2026-12-10",
      tglBayar: "2026-12-07",
      metode: "Transfer Mandiri",
      status: "lunas",
    },
    {
      id: "#TGH-1213",
      trxNo: "TRX-2026-091",
      residentId: "P010",
      bulan: "2026-12",
      jumlah: 1350000,
      jatuhTempo: "2026-12-10",
      tglBayar: "2026-12-08",
      metode: "Tunai",
      status: "lunas",
    },
    {
      id: "#TGH-1214",
      trxNo: "TRX-2026-092",
      residentId: "P011",
      bulan: "2026-12",
      jumlah: 1650000,
      jatuhTempo: "2026-12-10",
      tglBayar: "2026-12-08",
      metode: "Transfer BCA",
      status: "lunas",
    },
    {
      id: "#TGH-1215",
      trxNo: "TRX-2026-093",
      residentId: "P013",
      bulan: "2026-12",
      jumlah: 1500000,
      jatuhTempo: "2026-12-10",
      tglBayar: "2026-12-09",
      metode: "E-Wallet",
      status: "lunas",
    },
    {
      id: "#TGH-1216",
      trxNo: "TRX-2026-094",
      residentId: "P016",
      bulan: "2026-12",
      jumlah: 1500000,
      jatuhTempo: "2026-12-10",
      tglBayar: "2026-12-09",
      metode: "Transfer BNI",
      status: "lunas",
    },
    {
      id: "#TGH-1217",
      trxNo: "TRX-2026-095",
      residentId: "P017",
      bulan: "2026-12",
      jumlah: 1650000,
      jatuhTempo: "2026-12-10",
      tglBayar: "2026-12-09",
      metode: "Transfer BCA",
      status: "lunas",
    },
    {
      id: "#TGH-1218",
      trxNo: "TRX-2026-096",
      residentId: "P018",
      bulan: "2026-12",
      jumlah: 1350000,
      jatuhTempo: "2026-12-10",
      tglBayar: "2026-12-10",
      metode: "Tunai",
      status: "lunas",
    },
    {
      id: "#TGH-1219",
      trxNo: "TRX-2026-097",
      residentId: "P019",
      bulan: "2026-12",
      jumlah: 1500000,
      jatuhTempo: "2026-12-10",
      tglBayar: "2026-12-10",
      metode: "Transfer BCA",
      status: "lunas",
    },
  ],
  revenueHistory: [
    { label: "Jul", total: 21500000 },
    { label: "Agu", total: 22800000 },
    { label: "Sep", total: 24200000 },
    { label: "Okt", total: 25100000 },
    { label: "Nov", total: 26300000 },
  ],
  complaints: [
    {
      id: "#ADU-018",
      residentId: "P003",
      kategori: "Air",
      judul: "Keran kamar mandi bocor",
      deskripsi:
        "Air terus menetes sejak pagi meski keran sudah ditutup rapat.",
      tanggal: "2026-12-16",
      status: "baru",
      catatan: "",
    },
    {
      id: "#ADU-017",
      residentId: "P001",
      kategori: "AC",
      judul: "AC kamar kurang dingin",
      deskripsi: "Udara AC hanya keluar angin saja sejak malam hari.",
      tanggal: "2026-12-15",
      status: "diproses",
      catatan: "Teknisi dijadwalkan besok pukul 10.00 WIB.",
    },
    {
      id: "#ADU-016",
      residentId: "P013",
      kategori: "WiFi",
      judul: "WiFi lantai 2 lambat",
      deskripsi: "Koneksi sering terputus di malam hari.",
      tanggal: "2026-12-14",
      status: "diproses",
      catatan: "Sedang pengecekan repeater lantai 2.",
    },
    {
      id: "#ADU-015",
      residentId: "P002",
      kategori: "Listrik",
      judul: "Lampu koridor berkedip",
      deskripsi: "Sudah diganti bohlam baru oleh penjaga kost.",
      tanggal: "2026-12-11",
      status: "selesai",
      catatan: "Selesai diganti lampu LED 12W.",
    },
    {
      id: "#ADU-014",
      residentId: "P012",
      kategori: "Furnitur",
      judul: "Engsel pintu berbunyi",
      deskripsi: "Pintu terasa sedikit seret dan berdecit saat dibuka penuh.",
      tanggal: "2026-12-16",
      status: "baru",
      catatan: "",
    },
    {
      id: "#ADU-013",
      residentId: "P014",
      kategori: "Listrik",
      judul: "Stop kontak meja longgar",
      deskripsi: "Sudah dikencangkan kembali oleh teknisi listrik.",
      tanggal: "2026-12-09",
      status: "selesai",
      catatan: "Sudah aman digunakan.",
    },
    {
      id: "#ADU-012",
      residentId: "P004",
      kategori: "Air",
      judul: "Saluran air mandi mampet",
      deskripsi: "Aliran air lantai kamar mandi lambat surut saat mandi.",
      tanggal: "2026-12-06",
      status: "selesai",
      catatan: "Sudah dibersihkan.",
    },
    {
      id: "#ADU-011",
      residentId: "P015",
      kategori: "Furnitur",
      judul: "Kunci loker sepatu hilang",
      deskripsi: "Kunci duplikat baru sudah diserahkan ke penghuni.",
      tanggal: "2026-12-03",
      status: "selesai",
      catatan: "Selesai.",
    },
  ],
  bookings: [
    {
      id: "#BKG-001",
      nama: "Rendra Saputra",
      hp: "0812-7000-2211",
      roomId: "A-102",
      jenis: "Booking",
      tglRencana: "2026-12-20",
      catatan: "Ingin masuk awal Januari 2027, rencana DP setelah survei.",
      status: "menunggu",
      createdAt: "2026-12-16",
    },
    {
      id: "#BKG-002",
      nama: "Citra Ayu",
      hp: "0857-3344-9988",
      roomId: "B-201",
      jenis: "Survei",
      tglRencana: "2026-12-19",
      catatan: "Survei pukul 14.00 WIB bersama orang tua.",
      status: "dijadwalkan",
      createdAt: "2026-12-15",
    },
  ],
};

function getDB() {
  const raw = localStorage.getItem(KZ_DB_KEY);
  if (!raw) {
    saveDB(DEFAULT_DB);
    return structuredClone(DEFAULT_DB);
  }
  try {
    const db = JSON.parse(raw);
    if (
      !Array.isArray(db.rooms) ||
      !Array.isArray(db.residents) ||
      !Array.isArray(db.payments) ||
      !Array.isArray(db.complaints)
    ) {
      throw new Error("Invalid DB");
    }
    if (!Array.isArray(db.revenueHistory))
      db.revenueHistory = structuredClone(DEFAULT_DB.revenueHistory);
    if (!Array.isArray(db.bookings))
      db.bookings = structuredClone(DEFAULT_DB.bookings);
    if (!Array.isArray(db.accounts))
      db.accounts = structuredClone(DEFAULT_DB.accounts);
    if (!db.meta || !db.meta.activePeriod)
      db.meta = { activePeriod: "2026-12" };
    db.settings = { ...DEFAULT_SETTINGS, ...(db.settings || {}) };
    return db;
  } catch {
    saveDB(DEFAULT_DB);
    return structuredClone(DEFAULT_DB);
  }
}

function saveDB(db) {
  syncRoomStatuses(db);
  try {
    localStorage.setItem(KZ_DB_KEY, JSON.stringify(db));
    return true;
  } catch (err) {
    showToast(
      "Penyimpanan browser penuh. Perkecil lampiran atau reset data demo.",
      "error",
    );
    return false;
  }
}

function resetDemoData() {
  const fresh = structuredClone(DEFAULT_DB);
  localStorage.setItem(KZ_DB_KEY, JSON.stringify(fresh));
  return fresh;
}

function syncRoomStatuses(db) {
  const occupied = new Set(
    db.residents
      .filter((r) => r.status === "aktif" && r.roomId)
      .map((r) => r.roomId),
  );
  db.rooms.forEach((room) => {
    if (occupied.has(room.id)) room.status = "terisi";
    else if (room.status === "terisi") room.status = "kosong";
  });
}

function getSettings(db = null) {
  const data = db || getDB();
  return { ...DEFAULT_SETTINGS, ...(data.settings || {}) };
}

function activePeriod(db = null) {
  const data = db || getDB();
  return data.meta?.activePeriod || "2026-12";
}

function getPeriodList(db = null) {
  const data = db || getDB();
  const set = new Set(data.payments.map((p) => p.bulan).filter(Boolean));
  set.add(activePeriod(data));
  return [...set].sort((a, b) => b.localeCompare(a));
}

function getPendingCount(db) {
  const data = db || getDB();
  return data.payments.filter(
    (p) => p.bulan === activePeriod(data) && p.status !== "lunas",
  ).length;
}

function generateMonthlyBills(db, period) {
  const settings = getSettings(db);
  const dueDay = String(
    Math.min(28, Math.max(1, Number(settings.jatuhTempoHari) || 10)),
  ).padStart(2, "0");
  const activeResidents = db.residents.filter((r) => r.status === "aktif");
  let created = 0;

  activeResidents.forEach((res) => {
    const exists = db.payments.some(
      (p) => p.residentId === res.id && p.bulan === period,
    );
    if (exists) return;
    const room = db.rooms.find((r) => r.id === res.roomId);
    db.payments.unshift({
      id: genBillId(db),
      trxNo: "-",
      residentId: res.id,
      bulan: period,
      jumlah: room ? Number(room.harga) : 0,
      jatuhTempo: `${period}-${dueDay}`,
      tglBayar: "",
      metode: "",
      status: "belum_bayar",
      rejectReason: "",
    });
    created += 1;
  });

  return created;
}

function genBillId(db) {
  const max = db.payments.reduce((m, p) => {
    const n = parseInt(String(p.id).replace(/\D/g, ""), 10);
    return isNaN(n) ? m : Math.max(m, n);
  }, 1200);
  return `#TGH-${max + 1}`;
}

function genTrxNo(db) {
  const year = new Date().getFullYear();
  const max = db.payments.reduce((m, p) => {
    const n = parseInt(
      String(p.trxNo || "")
        .split("-")
        .pop(),
      10,
    );
    return isNaN(n) ? m : Math.max(m, n);
  }, 80);
  return `TRX-${year}-${String(max + 1).padStart(3, "0")}`;
}

function genBookingId(db) {
  const max = (db.bookings || []).reduce((m, b) => {
    const n = parseInt(String(b.id).replace(/\D/g, ""), 10);
    return isNaN(n) ? m : Math.max(m, n);
  }, 0);
  return `#BKG-${String(max + 1).padStart(3, "0")}`;
}

function genId(prefix) {
  return prefix + Date.now().toString(36).toUpperCase().slice(-4);
}

function getInitials(name) {
  return (
    String(name || "KZ")
      .trim()
      .split(/\s+/)
      .slice(0, 2)
      .map((s) => s[0]?.toUpperCase() || "")
      .join("") || "KZ"
  );
}

function formatRupiah(n) {
  return "Rp " + Number(n || 0).toLocaleString("id-ID");
}

function formatJuta(n) {
  const jt = Number(n || 0) / 1000000;
  return `Rp ${jt.toLocaleString("id-ID", { minimumFractionDigits: 1, maximumFractionDigits: 1 })} Jt`;
}

function formatBulan(ym, short = false) {
  if (!ym) return "-";
  const [y, m] = ym.split("-");
  const full = [
    "Januari",
    "Februari",
    "Maret",
    "April",
    "Mei",
    "Juni",
    "Juli",
    "Agustus",
    "September",
    "Oktober",
    "November",
    "Desember",
  ];
  const abbr = [
    "Jan",
    "Feb",
    "Mar",
    "Apr",
    "Mei",
    "Jun",
    "Jul",
    "Agu",
    "Sep",
    "Okt",
    "Nov",
    "Des",
  ];
  return `${(short ? abbr : full)[Number(m) - 1] || m} ${y}`;
}

function formatTanggal(iso) {
  if (!iso) return "-";
  const [y, m, d] = iso.split("-");
  const abbr = [
    "Jan",
    "Feb",
    "Mar",
    "Apr",
    "Mei",
    "Jun",
    "Jul",
    "Agu",
    "Sep",
    "Okt",
    "Nov",
    "Des",
  ];
  return `${d} ${abbr[Number(m) - 1] || m} ${y}`;
}

function todayISO() {
  const d = new Date();
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
}

function escapeHtml(str) {
  return String(str ?? "")
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

function safeHref(url) {
  const s = String(url || "").trim();
  return /^https?:\/\//i.test(s) ? s : "";
}

function getWaUrl(hp, pesan) {
  const digits = String(hp || "").replace(/\D/g, "");
  const intl = digits.startsWith("0") ? "62" + digits.slice(1) : digits;
  return `https://wa.me/${intl}?text=${encodeURIComponent(pesan)}`;
}

function terbilang(n) {
  n = Math.floor(Math.abs(Number(n) || 0));
  const satuan = [
    "",
    "satu",
    "dua",
    "tiga",
    "empat",
    "lima",
    "enam",
    "tujuh",
    "delapan",
    "sembilan",
    "sepuluh",
    "sebelas",
  ];
  if (n === 0) return "nol";
  if (n < 12) return satuan[n];
  if (n < 20) return `${terbilang(n - 10)} belas`;
  if (n < 100)
    return `${terbilang(Math.floor(n / 10))} puluh${n % 10 ? " " + terbilang(n % 10) : ""}`;
  if (n < 200) return `seratus${n - 100 ? " " + terbilang(n - 100) : ""}`;
  if (n < 1000)
    return `${terbilang(Math.floor(n / 100))} ratus${n % 100 ? " " + terbilang(n % 100) : ""}`;
  if (n < 2000) return `seribu${n - 1000 ? " " + terbilang(n - 1000) : ""}`;
  if (n < 1000000)
    return `${terbilang(Math.floor(n / 1000))} ribu${n % 1000 ? " " + terbilang(n % 1000) : ""}`;
  if (n < 1000000000)
    return `${terbilang(Math.floor(n / 1000000))} juta${n % 1000000 ? " " + terbilang(n % 1000000) : ""}`;
  return `${terbilang(Math.floor(n / 1000000000))} miliar${n % 1000000000 ? " " + terbilang(n % 1000000000) : ""}`;
}

function formatTerbilangRupiah(n) {
  const txt = terbilang(n).trim();
  return txt.charAt(0).toUpperCase() + txt.slice(1) + " rupiah";
}

/* Kompres gambar agar pratinjau struk/foto aman disimpan di localStorage */
function compressImageToDataUrl(file, maxWidth = 900, quality = 0.72) {
  return new Promise((resolve) => {
    if (!file || !file.type.startsWith("image/")) return resolve("");
    const reader = new FileReader();
    reader.onload = (ev) => {
      const img = new Image();
      img.onload = () => {
        const scale = Math.min(1, maxWidth / img.width);
        const canvas = document.createElement("canvas");
        canvas.width = Math.round(img.width * scale);
        canvas.height = Math.round(img.height * scale);
        canvas
          .getContext("2d")
          .drawImage(img, 0, 0, canvas.width, canvas.height);
        resolve(canvas.toDataURL("image/jpeg", quality));
      };
      img.onerror = () => resolve("");
      img.src = ev.target.result;
    };
    reader.onerror = () => resolve("");
    reader.readAsDataURL(file);
  });
}

function statusBadgeRoom(status) {
  if (status === "terisi")
    return '<span class="badge badge-blue">Terisi</span>';
  if (status === "perbaikan")
    return '<span class="badge badge-amber">Perbaikan</span>';
  return '<span class="badge badge-green">Kosong</span>';
}

function statusBadgePay(status, terlambatHari) {
  if (status === "lunas") return '<span class="badge badge-green">Lunas</span>';
  if (status === "verifikasi")
    return '<span class="badge badge-blue">Menunggu Verifikasi</span>';
  if (status === "terlambat")
    return `<span class="badge badge-red">Terlambat${terlambatHari ? ` (${terlambatHari} hr)` : ""}</span>`;
  return '<span class="badge badge-amber">Belum Bayar</span>';
}

function statusBadgePayShort(status) {
  if (status === "lunas") return '<span class="badge badge-green">Lunas</span>';
  if (status === "verifikasi")
    return '<span class="badge badge-blue">Cek Bukti</span>';
  if (status === "terlambat")
    return '<span class="badge badge-red">Terlambat</span>';
  return '<span class="badge badge-amber">Belum Bayar</span>';
}

function statusBadgeRes(status) {
  return status === "aktif"
    ? '<span class="badge badge-green">Aktif</span>'
    : '<span class="badge badge-gray">Checkout</span>';
}

function statusBadgeComplaint(status) {
  if (status === "selesai")
    return '<span class="badge badge-green">Selesai</span>';
  if (status === "diproses")
    return '<span class="badge badge-amber">Diproses</span>';
  return '<span class="badge badge-blue">Baru</span>';
}

function statusBadgeBooking(status) {
  if (status === "diterima")
    return '<span class="badge badge-green">Diterima</span>';
  if (status === "dijadwalkan")
    return '<span class="badge badge-blue">Dijadwalkan</span>';
  if (status === "ditolak")
    return '<span class="badge badge-red">Ditolak</span>';
  return '<span class="badge badge-amber">Menunggu</span>';
}

function showToast(msg, type = "success") {
  let wrap = document.querySelector(".toast-wrap");
  if (!wrap) {
    wrap = document.createElement("div");
    wrap.className = "toast-wrap";
    document.body.appendChild(wrap);
  }
  const el = document.createElement("div");
  el.className = `toast ${type}`;
  el.textContent = msg;
  wrap.appendChild(el);
  setTimeout(() => el.remove(), 2800);
}
