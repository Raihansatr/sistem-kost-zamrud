const KZ_ICONS = {
  dashboard:
    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/></svg>',
  kamar:
    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M2 7v11M22 7v11M2 13h20M6 7h12a2 2 0 0 1 2 2v4H4V9a2 2 0 0 1 2-2z"/></svg>',
  penghuni:
    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75"/></svg>',
  pembayaran:
    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="5" width="20" height="14" rx="2"/><path d="M2 10h20"/></svg>',
  kwitansi:
    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M4 2v20l2-1 2 1 2-1 2 1 2-1 2 1 2-1 2 1V2l-2 1-2-1-2 1-2-1-2 1-2-1-2 1z"/><path d="M8 9h8M8 13h6"/></svg>',
  pengaduan:
    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg>',
  booking:
    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="18" height="18" rx="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/><path d="m9 16 2 2 4-4"/></svg>',
  laporan:
    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><path d="M14 2v6h6M8 13h8M8 17h5"/></svg>',
  settings:
    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 1 1-4 0v-.09a1.65 1.65 0 0 0-1-1.51 1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 1 1 0-4h.09a1.65 1.65 0 0 0 1.51-1 1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 1 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9c.26.6.85 1 1.51 1H21a2 2 0 1 1 0 4h-.09c-.66 0-1.25.4-1.51 1z"/></svg>',
  logout:
    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><polyline points="16 17 21 12 16 7"/><line x1="21" y1="12" x2="9" y2="12"/></svg>',
  plus: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg>',
  bell: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M18 8a6 6 0 0 0-12 0c0 7-3 9-3 9h18s-3-2-3-9"/><path d="M13.73 21a2 2 0 0 1-3.46 0"/></svg>',
  upload:
    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="17 8 12 3 7 8"/><line x1="12" y1="3" x2="12" y2="15"/></svg>',
  download:
    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg>',
  check:
    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><path d="m9 12 2 2 4-4"/></svg>',
  alert:
    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/></svg>',
  print:
    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><polyline points="6 9 6 2 18 2 18 9"/><path d="M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2"/><rect x="6" y="14" width="12" height="8"/></svg>',
  edit: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/><path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"/></svg>',
  trash:
    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><polyline points="3 6 5 6 21 6"/><path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6"/><path d="M10 11v6M14 11v6"/><path d="M9 6V4a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2"/></svg>',
};

const NAV_ITEMS = [
  { key: "dashboard", label: "Dashboard", href: "dashboard.html" },
  { key: "kamar", label: "Data Kamar", href: "kamar.html" },
  { key: "penghuni", label: "Data Penghuni", href: "penghuni.html" },
  { key: "pembayaran", label: "Tagihan & Pembayaran", href: "pembayaran.html" },
  { key: "kwitansi", label: "Kwitansi Lunas", href: "kwitansi.html" },
  { key: "pengaduan", label: "Pengaduan Penghuni", href: "pengaduan.html" },
  { key: "booking", label: "Survei & Booking", href: "booking.html" },
  { key: "laporan", label: "Laporan & Cetak", href: "laporan.html" },
  { key: "settings", label: "Pengaturan Kost", href: "pengaturan.html" },
];

let kzShellListenersBound = false;

function setSidebarOpen(open) {
  const sidebar = document.getElementById("sidebar");
  const overlay = document.getElementById("sidebarOverlay");
  const menuBtn = document.getElementById("menuBtn");
  if (!sidebar || !overlay) return;
  sidebar.classList.toggle("open", open);
  overlay.classList.toggle("open", open);
  document.body.classList.toggle("nav-open", open);
  if (menuBtn) menuBtn.setAttribute("aria-expanded", String(open));
}

function renderShell(activeKey, title) {
  const settings = getSettings();
  const user = getSession() || {
    nama: settings.namaPengelola,
    inisial: getInitials(settings.namaPengelola),
    roleLabel: "Pengelola Kost",
  };
  const sidebar = document.getElementById("sidebar");
  const topbar = document.getElementById("topbar");

  sidebar.innerHTML = `
    <div class="sidebar-head">
      <div class="sidebar-logo">KZ</div>
      <div class="sidebar-brand-text">
        <strong>${escapeHtml(settings.nama)}</strong>
        <span>Panel Pengelola</span>
      </div>
      <button type="button" class="sidebar-close" id="sidebarClose" aria-label="Tutup menu">&times;</button>
    </div>
    <nav class="nav-list">
      ${NAV_ITEMS.map(
        (item) => `
        <a href="${item.href}" class="nav-item ${item.key === activeKey ? "active" : ""}">
          ${KZ_ICONS[item.key]} <span>${item.label}</span>
        </a>
      `,
      ).join("")}
    </nav>
    <div class="sidebar-foot">
      <button type="button" class="logout-btn" id="logoutBtn">${KZ_ICONS.logout} <span>Keluar Sistem</span></button>
    </div>
  `;

  topbar.innerHTML = `
    <div class="topbar-left">
      <button type="button" class="menu-btn" id="menuBtn" aria-label="Menu" aria-expanded="false">☰</button>
      <h1>${escapeHtml(title)}</h1>
    </div>
    <div class="topbar-right no-print">
      <a href="pembayaran.html" class="alert-pill" id="topbarAlert"></a>
      <div class="user-profile">
        <div class="avatar">${escapeHtml(user.inisial || "IR")}</div>
        <div class="user-meta">
          <strong>${escapeHtml(user.nama)}</strong>
          <span>${escapeHtml(user.roleLabel || "Pengelola Kost")}</span>
        </div>
      </div>
    </div>
  `;

  refreshTopbarBadge();

  const overlay = document.getElementById("sidebarOverlay");
  document.getElementById("menuBtn").addEventListener("click", () => {
    setSidebarOpen(!sidebar.classList.contains("open"));
  });
  document
    .getElementById("sidebarClose")
    .addEventListener("click", () => setSidebarOpen(false));
  overlay.addEventListener("click", () => setSidebarOpen(false));
  sidebar.querySelectorAll(".nav-item").forEach((link) => {
    link.addEventListener("click", () => setSidebarOpen(false));
  });
  document.getElementById("logoutBtn").addEventListener("click", logoutUser);

  if (!kzShellListenersBound) {
    kzShellListenersBound = true;
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") setSidebarOpen(false);
    });
    window.addEventListener("resize", () => {
      if (window.innerWidth > 768) setSidebarOpen(false);
    });
  }
}

function refreshTopbarBadge() {
  const el = document.getElementById("topbarAlert");
  if (!el) return;
  const count = getPendingCount(getDB());
  if (count > 0) {
    el.className = "alert-pill";
    el.setAttribute("aria-label", `${count} Tagihan Jatuh Tempo`);
    el.setAttribute("title", `${count} Jatuh Tempo`);
    el.innerHTML = `${KZ_ICONS.bell} <span class="alert-text-full">${count} Jatuh Tempo</span><span class="alert-text-short">${count}</span>`;
  } else {
    el.className = "alert-pill clear";
    el.setAttribute("aria-label", "Semua Tagihan Lunas");
    el.setAttribute("title", "Semua Lunas");
    el.innerHTML = `${KZ_ICONS.check} <span class="alert-text-full">Semua Lunas</span><span class="alert-text-short">Lunas</span>`;
  }
}
