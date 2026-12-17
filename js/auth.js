const KZ_SESSION_KEY = "kz_session_v2";

// Kredensial demo lokal — ganti ke backend PHP/MySQL + password_hash() saat produksi
const DEMO_ADMINS = [
  {
    username: "ratna",
    email: "ratna.pengelola@kostzamrud.id",
    password: "password123",
    role: "pengelola",
  },
];

function getSession() {
  try {
    const s = JSON.parse(localStorage.getItem(KZ_SESSION_KEY));
    if (!s) return null;
    if (s.expiresAt && Date.now() > s.expiresAt) {
      localStorage.removeItem(KZ_SESSION_KEY);
      return null;
    }
    return s;
  } catch {
    return null;
  }
}

function loginUser(identity, password, role, remember30) {
  const id = identity.trim().toLowerCase();
  const db = getDB();
  const settings = getSettings(db);

  if (role === "pengelola") {
    const admin = DEMO_ADMINS.find(
      (a) => (a.email === id || a.username === id) && a.password === password,
    );
    if (!admin) {
      return {
        ok: false,
        message: "Username/email atau kata sandi pengelola tidak sesuai.",
      };
    }
    const session = {
      nama: settings.namaPengelola || "Ibu Ratna",
      inisial: getInitials(settings.namaPengelola || "Ibu Ratna"),
      email: admin.email,
      role: "pengelola",
      roleLabel: "Pengelola Kost",
      residentId: null,
      roomId: null,
      expiresAt: remember30 ? Date.now() + 30 * 60 * 1000 : null,
    };
    localStorage.setItem(KZ_SESSION_KEY, JSON.stringify(session));
    return { ok: true, role: "pengelola" };
  }

  const found = (db.accounts || []).find(
    (a) =>
      a.role === "penghuni" &&
      (String(a.email).toLowerCase() === id ||
        String(a.username).toLowerCase() === id) &&
      a.password === password,
  );
  if (!found) {
    return {
      ok: false,
      message: "Username/email atau kata sandi penghuni tidak sesuai.",
    };
  }
  const resident = db.residents.find((r) => r.id === found.residentId);
  const roomId = resident?.roomId || "-";
  const session = {
    nama: resident?.nama || found.nama,
    inisial: found.inisial || getInitials(resident?.nama || found.nama),
    email: found.email,
    role: "penghuni",
    roleLabel: `Penghuni • Kamar ${roomId}`,
    residentId: found.residentId,
    roomId,
    expiresAt: remember30 ? Date.now() + 30 * 60 * 1000 : null,
  };
  localStorage.setItem(KZ_SESSION_KEY, JSON.stringify(session));
  return { ok: true, role: "penghuni" };
}

function logoutUser() {
  localStorage.removeItem(KZ_SESSION_KEY);
  window.location.href = "login.html";
}

function requireAuth(expectedRole = "pengelola") {
  const s = getSession();
  if (!s || (expectedRole && s.role !== expectedRole)) {
    window.location.href = "login.html";
  }
  return s;
}

function requireAnyAuth() {
  const s = getSession();
  if (!s) window.location.href = "login.html";
  return s;
}
