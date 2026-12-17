const KOST_INFO = getSettings(getDB());

const PORTAL_NAV = [
  {
    key: "dashboard",
    label: "Dashboard Saya",
    href: "penghuni-dashboard.html",
  },
  {
    key: "pembayaran",
    label: "Tagihan & Pembayaran",
    href: "penghuni-tagihan.html",
  },
  { key: "kwitansi", label: "Kwitansi Lunas", href: "kwitansi.html" },
  {
    key: "pengaduan",
    label: "Pengaduan Fasilitas",
    href: "penghuni-pengaduan.html",
  },
];

const UPLOAD_ALLOWED_EXT = ["jpg", "jpeg", "png", "pdf"];
const UPLOAD_MAX_BYTES = 5 * 1024 * 1024;
let kzPortalListenersBound = false;

function ensurePortalData() {
  const db = getDB();
  if (db.portalSeeded) return db;

  const extraPayments = [
    {
      id: "#TGH-1101",
      byrNo: "#BYR-039",
      trxNo: "TRX-2026-039",
      residentId: "P001",
      bulan: "2026-11",
      jumlah: 1650000,
      jatuhTempo: "2026-11-10",
      tglBayar: "2026-11-05",
      metode: "Transfer BCA",
      status: "lunas",
    },
    {
      id: "#TGH-1001",
      byrNo: "#BYR-031",
      trxNo: "TRX-2026-031",
      residentId: "P001",
      bulan: "2026-10",
      jumlah: 1650000,
      jatuhTempo: "2026-10-10",
      tglBayar: "2026-10-04",
      metode: "Transfer BCA",
      status: "lunas",
    },
    {
      id: "#TGH-0901",
      byrNo: "#BYR-024",
      trxNo: "TRX-2026-024",
      residentId: "P001",
      bulan: "2026-09",
      jumlah: 1650000,
      jatuhTempo: "2026-09-10",
      tglBayar: "2026-09-06",
      metode: "Transfer BCA",
      status: "lunas",
    },
    {
      id: "#TGH-0801",
      byrNo: "#BYR-015",
      trxNo: "TRX-2026-015",
      residentId: "P001",
      bulan: "2026-08",
      jumlah: 1650000,
      jatuhTempo: "2026-08-10",
      tglBayar: "2026-08-09",
      metode: "Transfer BCA",
      status: "lunas",
    },
  ];
  extraPayments.forEach((item) => {
    if (!db.payments.some((p) => p.id === item.id)) db.payments.push(item);
  });

  const extraComplaints = [
    {
      id: "#ADU-010",
      residentId: "P001",
      kategori: "Listrik",
      judul: "Lampu koridor lantai 1 berkedip",
      deskripsi: "Lampu depan kamar A-101 sering mati-nyala.",
      tanggal: "2026-11-20",
      status: "selesai",
      catatan: "Bohlam LED sudah diganti baru.",
    },
    {
      id: "#ADU-008",
      residentId: "P001",
      kategori: "Furnitur",
      judul: "Kunci pintu lemari longgar",
      deskripsi: "Engsel pintu lemari pakaian agak longgar.",
      tanggal: "2026-11-02",
      status: "selesai",
      catatan: "Sudah diperbaiki oleh penjaga kost.",
    },
  ];
  extraComplaints.forEach((c) => {
    if (!db.complaints.some((existing) => existing.id === c.id))
      db.complaints.push(c);
  });

  db.portalSeeded = true;
  saveDB(db);
  return db;
}

function getResidentContext() {
  const db = ensurePortalData();
  const session = getSession();
  const resident =
    db.residents.find((r) => r.id === session?.residentId) ||
    db.residents.find((r) => r.id === "P001");
  const room = resident ? db.rooms.find((r) => r.id === resident.roomId) : null;
  return { db, session, resident, room };
}

function togglePortalSidebar(open) {
  const sidebar = document.getElementById("sidebar");
  const overlay = document.getElementById("sidebarOverlay");
  const menuBtn = document.getElementById("menuBtn");
  if (!sidebar || !overlay) return;
  sidebar.classList.toggle("open", open);
  overlay.classList.toggle("open", open);
  document.body.classList.toggle("nav-open", open);
  if (menuBtn) menuBtn.setAttribute("aria-expanded", String(open));
}

function applyCompactTopbarAction(topbar) {
  const actionEl = topbar.querySelector(
    ".topbar-right > a, .topbar-right > button",
  );
  if (!actionEl) return;
  const text = actionEl.textContent.trim();
  if (!/unggah/i.test(text)) return;

  actionEl.setAttribute("aria-label", text);
  actionEl.setAttribute("title", text);
  const svg = actionEl.querySelector("svg");
  const iconHtml = svg ? `${svg.outerHTML} ` : "";
  actionEl.innerHTML = `${iconHtml}<span class="alert-text-full">${escapeHtml(text)}</span><span class="alert-text-short">Bayar</span>`;
}

function renderResidentShell(activeKey, title, topbarExtraHtml = "") {
  const settings = getSettings();
  const user = getSession() || {
    nama: "Budi Santoso",
    inisial: "BS",
    roleLabel: "Penghuni • Kamar A-101",
  };
  const sidebar = document.getElementById("sidebar");
  const topbar = document.getElementById("topbar");

  sidebar.innerHTML = `
    <div class="sidebar-head">
      <div class="sidebar-logo">KZ</div>
      <div class="sidebar-brand-text">
        <strong>${escapeHtml(settings.nama)}</strong>
        <span>Portal Penghuni</span>
      </div>
      <button type="button" class="sidebar-close" id="sidebarClose" aria-label="Tutup menu">&times;</button>
    </div>
    <nav class="nav-list">
      ${PORTAL_NAV.map(
        (item) => `
        <a href="${item.href}" class="nav-item ${item.key === activeKey ? "active" : ""}">
          ${KZ_ICONS[item.key]} <span>${item.label}</span>
        </a>
      `,
      ).join("")}
    </nav>
    <div class="sidebar-foot">
      <button type="button" class="logout-btn" id="logoutBtn">${KZ_ICONS.logout} <span>Keluar</span></button>
    </div>
  `;

  topbar.innerHTML = `
    <div class="topbar-left">
      <button type="button" class="menu-btn" id="menuBtn" aria-label="Menu" aria-expanded="false">☰</button>
      <h1>${escapeHtml(title)}</h1>
    </div>
    <div class="topbar-right no-print">
      ${topbarExtraHtml}
      <div class="user-profile">
        <div class="avatar">${escapeHtml(user.inisial || "BS")}</div>
        <div class="user-meta">
          <strong>${escapeHtml(user.nama)}</strong>
          <span>${escapeHtml(user.roleLabel || "Penghuni")}</span>
        </div>
      </div>
    </div>
  `;

  applyCompactTopbarAction(topbar);

  const overlay = document.getElementById("sidebarOverlay");
  document.getElementById("menuBtn").addEventListener("click", () => {
    togglePortalSidebar(!sidebar.classList.contains("open"));
  });
  document
    .getElementById("sidebarClose")
    .addEventListener("click", () => togglePortalSidebar(false));
  overlay.addEventListener("click", () => togglePortalSidebar(false));
  sidebar.querySelectorAll(".nav-item").forEach((link) => {
    link.addEventListener("click", () => togglePortalSidebar(false));
  });
  document.getElementById("logoutBtn").addEventListener("click", logoutUser);

  if (!kzPortalListenersBound) {
    kzPortalListenersBound = true;
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") togglePortalSidebar(false);
    });
    window.addEventListener("resize", () => {
      if (window.innerWidth > 768) togglePortalSidebar(false);
    });
  }
}

function formatFileSize(bytes) {
  if (bytes >= 1024 * 1024) return (bytes / (1024 * 1024)).toFixed(1) + " MB";
  return Math.max(1, Math.round(bytes / 1024)) + " KB";
}

function validateUploadFile(file) {
  if (!file) return { ok: false, message: "Pilih file bukti terlebih dahulu." };
  const ext = (file.name.split(".").pop() || "").toLowerCase();
  if (!UPLOAD_ALLOWED_EXT.includes(ext))
    return { ok: false, message: "Format file harus JPG, PNG, atau PDF." };
  if (file.size > UPLOAD_MAX_BYTES)
    return { ok: false, message: "Ukuran file maksimal 5 MB." };
  return { ok: true };
}

function genByrNo(db) {
  const max = db.payments.reduce((m, p) => {
    const n = parseInt(String(p.byrNo || "").replace(/\D/g, ""), 10);
    return isNaN(n) ? m : Math.max(m, n);
  }, 42);
  return `#BYR-${String(max + 1).padStart(3, "0")}`;
}

function genComplaintId(db) {
  const max = db.complaints.reduce((m, c) => {
    const n = parseInt(String(c.id || "").replace(/\D/g, ""), 10);
    return isNaN(n) ? m : Math.max(m, n);
  }, 18);
  return `#ADU-${String(max + 1).padStart(3, "0")}`;
}
