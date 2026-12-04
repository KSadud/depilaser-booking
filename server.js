// Laser & spa booking website: Express + SQLite + bcrypt logins.
// Start: npm install && ADMIN_EMAIL=you@example.com ADMIN_PASSWORD='a-long-password' npm start
'use strict';
const path = require('path');
const fs = require('fs');
const crypto = require('crypto');
const express = require('express');
const cookieParser = require('cookie-parser');
const bcrypt = require('bcryptjs');
const Database = require('better-sqlite3');
const createWhatsApp = require('./whatsapp');

const PORT = process.env.PORT || 3000;
const DB_FILE = process.env.DB_FILE || path.join(__dirname, 'data', 'spa.db');
const PROD = process.env.NODE_ENV === 'production';
const SESSION_DAYS = 30;
const STEP = 15; // booking grid in minutes

fs.mkdirSync(path.dirname(DB_FILE), { recursive: true });
const db = new Database(DB_FILE);
db.pragma('journal_mode = WAL');
db.pragma('foreign_keys = ON');
db.exec(`
CREATE TABLE IF NOT EXISTS users (
  id INTEGER PRIMARY KEY, role TEXT NOT NULL DEFAULT 'client', name TEXT NOT NULL,
  email TEXT UNIQUE COLLATE NOCASE, phone TEXT DEFAULT '', password_hash TEXT,
  must_change INTEGER DEFAULT 0, notes TEXT DEFAULT '', created_at INTEGER NOT NULL, last_login INTEGER);
CREATE TABLE IF NOT EXISTS sessions (
  token_hash TEXT PRIMARY KEY, user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE, expires_at INTEGER NOT NULL);
CREATE TABLE IF NOT EXISTS settings (key TEXT PRIMARY KEY, value TEXT NOT NULL);
CREATE TABLE IF NOT EXISTS treatments (
  id INTEGER PRIMARY KEY, name TEXT NOT NULL, category TEXT NOT NULL DEFAULT 'Spa', description TEXT DEFAULT '',
  mins INTEGER NOT NULL, buffer INTEGER NOT NULL DEFAULT 0, price REAL DEFAULT 0,
  max_parallel INTEGER NOT NULL DEFAULT 0, active INTEGER NOT NULL DEFAULT 1, sort INTEGER DEFAULT 0);
CREATE TABLE IF NOT EXISTS blocks (
  id INTEGER PRIMARY KEY, day TEXT NOT NULL, start INTEGER NOT NULL, end INTEGER NOT NULL,
  capacity INTEGER NOT NULL DEFAULT 0, reason TEXT DEFAULT '');
CREATE INDEX IF NOT EXISTS blocks_day ON blocks(day);
CREATE TABLE IF NOT EXISTS bookings (
  id INTEGER PRIMARY KEY, client_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  day TEXT NOT NULL, start INTEGER NOT NULL, end INTEGER NOT NULL, status TEXT NOT NULL DEFAULT 'booked',
  notes TEXT DEFAULT '', price REAL DEFAULT 0, created_at INTEGER NOT NULL, created_by TEXT NOT NULL);
CREATE INDEX IF NOT EXISTS bookings_day ON bookings(day);
CREATE TABLE IF NOT EXISTS booking_items (
  id INTEGER PRIMARY KEY, booking_id INTEGER NOT NULL REFERENCES bookings(id) ON DELETE CASCADE,
  treatment_id INTEGER NOT NULL, name TEXT NOT NULL, start INTEGER NOT NULL, end INTEGER NOT NULL, price REAL DEFAULT 0);
`);

// ---------- first run ----------
// English versions of treatment text (added later; older databases get the columns here).
for (const c of ['name_en', 'category_en', 'description_en'])
  if (!db.prepare('PRAGMA table_info(treatments)').all().some(x => x.name === c)) db.exec(`ALTER TABLE treatments ADD COLUMN ${c} TEXT DEFAULT ''`);
const DEFAULTS = {
  name: 'Depilaser', tagline: 'Depilación láser médica con láser diodo. Piel suave, sin jalones. Reserva en un minuto.',
  about: 'Depilación láser médica en Santa Cruz. Cada visita empieza con una breve consulta, y cada cabina se limpia entre clientes.',
  phone: '+591 600 35789', email: '', address: 'Av. Alemana y 2do Anillo, Santa Cruz', cur: 'Bs', promos: [{ id: 1, name: 'Black Friday', name_en: 'Black Friday', starts: '2026-11-05', ends: '2026-11-29' }], waAlertTo: '', waCmb: [],
  booths: 3, cancelHours: 48, leadHours: 2, windowDays: 60,
  // Rewards: points per Bs 10 paid, and the classes set by what a client spent in the last 12 months.
  rewards: { per10: 1, classes: [{ key: 'pearl', min: 0, mult: 1 }, { key: 'gold', min: 700, mult: 1.1 }, { key: 'platinum', min: 2500, mult: 1.25 }, { key: 'diamond', min: 4500, mult: 1.5 }] },
  hours: { 0: null, 1: ['09:00', '19:00'], 2: ['09:00', '19:00'], 3: ['09:00', '19:00'], 4: ['09:00', '19:00'], 5: ['09:00', '19:00'], 6: ['09:00', '15:00'] }
};
if (!db.prepare('SELECT 1 FROM settings').get()) {
  db.prepare('INSERT INTO settings VALUES (?, ?)').run('main', JSON.stringify(DEFAULTS));
  const ins = db.prepare('INSERT INTO treatments (name, category, description, mins, buffer, price, max_parallel, name_en, category_en, description_en, sort) VALUES (?,?,?,?,?,?,?,?,?,?,?)');
  [
    ['30 sesiones · áreas a elegir', 'Black Friday', 'Nuestra tarifa estrella: 30 sesiones para repartir entre las zonas que elijas. Válido hasta el 29 de noviembre.', 30, 10, 1500, 2, '30 sessions · areas of your choice', 'Black Friday', 'Our star deal: 30 sessions to split across the areas you choose. Valid until November 29.'],
    ['20 sesiones · áreas a elegir', 'Black Friday', '20 sesiones para repartir entre las zonas que elijas, con precio Black Friday.', 30, 10, 1150, 2, '20 sessions · areas of your choice', 'Black Friday', '20 sessions to split across the areas you choose, at the Black Friday price.'],
    ['Bikini brasileño · 8 sesiones', 'Black Friday', 'Ocho sesiones de bikini brasileño para lucir impecable, sin jalones ni molestias. Válido hasta el 29 de noviembre.', 30, 10, 750, 2, 'Brazilian bikini · 8 sessions', 'Black Friday', 'Eight Brazilian bikini sessions for a flawless finish, with no pulling or discomfort. Valid until November 29.'],
    ['Piernas · 8 sesiones', 'Black Friday', 'Ocho sesiones de piernas completas: muslos, rodillas y pantorrillas.', 60, 10, 750, 2, 'Legs · 8 sessions', 'Black Friday', 'Eight full-leg sessions: thighs, knees and calves.'],
    ['Rostro · 8 sesiones', 'Black Friday', 'Ocho sesiones de rostro completo: mejillas, mandíbula, bozo y mentón.', 30, 5, 700, 2, 'Face · 8 sessions', 'Black Friday', 'Eight full-face sessions: cheeks, jawline, upper lip and chin.'],
    ['Brazos · 8 sesiones', 'Black Friday', 'Ocho sesiones de brazos completos, de hombro a muñeca.', 30, 10, 650, 2, 'Arms · 8 sessions', 'Black Friday', 'Eight full-arm sessions, from shoulder to wrist.'],
    ['Axilas · 8 sesiones', 'Black Friday', 'Ocho sesiones para ambas axilas: chau irritación, al costo más bajo de la casa. Cupos limitados.', 15, 5, 350, 2, 'Underarms · 8 sessions', 'Black Friday', 'Eight sessions for both underarms: goodbye irritation, at our lowest price. Limited spots.'],
    ['Axilas', 'Depilación láser por zona', 'Sesión rápida y precisa para ambas axilas.', 15, 5, 0, 2, 'Underarms', 'Laser hair removal by area', 'A quick, precise session for both underarms.'],
    ['Bozo y mentón', 'Depilación láser por zona', 'Ajustes suaves para el vello fino del rostro.', 15, 5, 0, 2, 'Upper lip & chin', 'Laser hair removal by area', 'Gentle touch-ups for fine facial hair.'],
    ['Línea de bikini', 'Depilación láser por zona', 'Bikini clásico, con la forma que prefieras.', 20, 10, 0, 2, 'Bikini line', 'Laser hair removal by area', 'Classic bikini, shaped the way you like.'],
    ['Rostro completo', 'Depilación láser por zona', 'Mejillas, mandíbula, bozo y mentón en una sola sesión.', 30, 5, 0, 2, 'Full face', 'Laser hair removal by area', 'Cheeks, jawline, upper lip and chin in one session.'],
    ['Espalda', 'Depilación láser por zona', 'Espalda alta y baja completa.', 45, 10, 0, 2, 'Back', 'Laser hair removal by area', 'Full upper and lower back.'],
    ['Piernas completas', 'Depilación láser por zona', 'Muslos, rodillas y pantorrillas, por delante y por detrás.', 60, 10, 0, 2, 'Full legs', 'Laser hair removal by area', 'Thighs, knees and calves, front and back.'],
  ].forEach((t, i) => ins.run(...t, i));
}
if (!db.prepare("SELECT 1 FROM users WHERE role='admin'").get()) {
  const { ADMIN_EMAIL, ADMIN_PASSWORD } = process.env;
  if (ADMIN_EMAIL && ADMIN_PASSWORD && ADMIN_PASSWORD.length >= 10) {
    db.prepare("INSERT INTO users (role, name, email, password_hash, created_at) VALUES ('admin','Administración',?,?,?)")
      .run(ADMIN_EMAIL.toLowerCase(), bcrypt.hashSync(ADMIN_PASSWORD, 12), Date.now());
    console.log('Created admin account for', ADMIN_EMAIL);
  } else console.warn('No admin yet: set ADMIN_EMAIL and ADMIN_PASSWORD (10+ characters) and restart.');
}

// ---------- helpers ----------
// Dec 2026: clients can cancel online only up to 48 hours before (treatments need preparation). Moves sites still on the old 24 h default once; a value set by hand later is kept.
if (!db.prepare("SELECT 1 FROM settings WHERE key='mig_cancel48'").get()) {
  const row = db.prepare("SELECT value FROM settings WHERE key='main'").get();
  if (row) { const v = JSON.parse(row.value); if (v.cancelHours == null || v.cancelHours === 24) { v.cancelHours = 48; db.prepare("UPDATE settings SET value=? WHERE key='main'").run(JSON.stringify(v)); } }
  db.prepare("INSERT INTO settings VALUES ('mig_cancel48', '1')").run();
}
const settings = () => {
  const s = { ...DEFAULTS, ...JSON.parse(db.prepare("SELECT value FROM settings WHERE key='main'").get().value) };
  // Older sites kept a single undated promotion name; turn it into the dated list.
  if (!Array.isArray(s.promos)) s.promos = s.promo ? [{ id: 1, name: s.promo, name_en: s.promo_en || s.promo, starts: '', ends: '' }] : [];
  delete s.promo; delete s.promo_en; return s;
};
const saveSettings = next => db.prepare("UPDATE settings SET value=? WHERE key='main'").run(JSON.stringify(next));
// Promotions: a category of treatments shown only between its start and end dates (inclusive, clinic time).
const promoState = (p, today = todayKey()) => p.starts && today < p.starts ? 'scheduled' : p.ends && today > p.ends ? 'ended' : 'active';
const hiddenCats = () => new Set(settings().promos.filter(p => promoState(p) !== 'active').map(p => p.name));
const onSale = t => t.active && !hiddenCats().has(t.category);
const wa = createWhatsApp(db, settings);
// Client accounts are found by phone: phone_key is the phone in one standard form (591XXXXXXXX).
for (const [c, def] of [['phone_key', "TEXT DEFAULT ''"], ['wa_optin', 'INTEGER DEFAULT 1']])
  if (!db.prepare('PRAGMA table_info(users)').all().some(x => x.name === c)) db.exec(`ALTER TABLE users ADD COLUMN ${c} ${def}`);
db.exec(`CREATE INDEX IF NOT EXISTS users_phone ON users(phone_key);
CREATE TABLE IF NOT EXISTS signup_codes (phone_key TEXT PRIMARY KEY, name TEXT NOT NULL, email TEXT, phone TEXT NOT NULL, wa_optin INTEGER NOT NULL, password_hash TEXT NOT NULL, code_hash TEXT NOT NULL, expires_at INTEGER NOT NULL, sent_at INTEGER NOT NULL, tries INTEGER NOT NULL DEFAULT 0, sends INTEGER NOT NULL DEFAULT 1);
CREATE TABLE IF NOT EXISTS reset_codes (user_id INTEGER PRIMARY KEY REFERENCES users(id) ON DELETE CASCADE, code_hash TEXT NOT NULL, expires_at INTEGER NOT NULL, tries INTEGER NOT NULL DEFAULT 0);`);
for (const u of db.prepare("SELECT id, phone FROM users WHERE phone<>'' AND (phone_key IS NULL OR phone_key='')").all()) db.prepare('UPDATE users SET phone_key=? WHERE id=?').run(wa.normalize(u.phone), u.id);
// Packages: a treatment with sessions > 1 is sold as a package; each visit uses one session.
if (!db.prepare('PRAGMA table_info(treatments)').all().some(x => x.name === 'sessions')) {
  db.exec('ALTER TABLE treatments ADD COLUMN sessions INTEGER NOT NULL DEFAULT 1');
  for (const t of db.prepare('SELECT id, name FROM treatments').all()) { const m = t.name.match(/(\d+)\s*sesiones/i); if (m) db.prepare('UPDATE treatments SET sessions=? WHERE id=?').run(+m[1], t.id); }
}
for (const c of ['package_id', 'session_no']) if (!db.prepare('PRAGMA table_info(booking_items)').all().some(x => x.name === c)) db.exec(`ALTER TABLE booking_items ADD COLUMN ${c} INTEGER`);
db.exec(`CREATE TABLE IF NOT EXISTS packages (
  id INTEGER PRIMARY KEY, client_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE, treatment_id INTEGER NOT NULL, name TEXT NOT NULL,
  total INTEGER NOT NULL, used INTEGER NOT NULL DEFAULT 0, price REAL DEFAULT 0, status TEXT NOT NULL DEFAULT 'active',
  origin_booking INTEGER, created_at INTEGER NOT NULL, notes TEXT DEFAULT '');
CREATE INDEX IF NOT EXISTS packages_client ON packages(client_id);`);
const pendingOf = pid => db.prepare("SELECT COUNT(*) n FROM booking_items i JOIN bookings b ON b.id=i.booking_id WHERE i.package_id=? AND b.status='booked'").get(pid).n;
// The client's package for this treatment that still has a session free (used + already booked < total).
const openPackage = (clientId, tid) => db.prepare("SELECT * FROM packages WHERE client_id=? AND treatment_id=? AND status='active' ORDER BY id").all(clientId, tid).find(p => p.used + pendingOf(p.id) < p.total);
const packagesOf = clientId => db.prepare('SELECT * FROM packages WHERE client_id=? ORDER BY status=\'active\' DESC, id DESC').all(clientId).map(p => ({ ...p, pending: pendingOf(p.id) }));
// Blocks can close specific cabins ("[2]" or "all") with a reason and a note; older blocks only had a number of booths open.
for (const [c, def] of [['kind', "TEXT DEFAULT ''"], ['cabins', 'TEXT'], ['by_name', "TEXT DEFAULT ''"], ['created_at', 'INTEGER'], ['by_user', 'INTEGER'], ['by_role', "TEXT DEFAULT ''"], ['removed_at', 'INTEGER'], ['removed_by', "TEXT DEFAULT ''"]])
  if (!db.prepare('PRAGMA table_info(blocks)').all().some(x => x.name === c)) db.exec(`ALTER TABLE blocks ADD COLUMN ${c} ${def}`);
const syncPhone = id => { const u = db.prepare('SELECT phone FROM users WHERE id=?').get(id); if (u) db.prepare('UPDATE users SET phone_key=? WHERE id=?').run(wa.normalize(u.phone), id); };
// The client who owns this phone (one with a password first, i.e. someone who registered).
const clientByPhone = (phone, exceptId = 0) => { const k = wa.normalize(phone); return k ? db.prepare("SELECT * FROM users WHERE role='client' AND phone_key=? AND id<>? ORDER BY password_hash IS NULL, id").get(k, exceptId) : null; };
const activeTreatments = () => { const off = hiddenCats(); return db.prepare('SELECT * FROM treatments WHERE active=1 ORDER BY sort, id').all().filter(t => !off.has(t.category)); };
const sha = s => crypto.createHash('sha256').update(s).digest('hex');
const okEmail = e => typeof e === 'string' && e.length <= 200 && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(e);
const str = (v, max = 200) => String(v ?? '').trim().slice(0, max);
const pad = n => String(n).padStart(2, '0');
const keyOf = d => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
const todayKey = () => keyOf(new Date());
const addDays = (k, n) => { const d = new Date(k + 'T00:00'); d.setDate(d.getDate() + n); return keyOf(d); };
const mm = t => { const [h, m] = String(t).split(':').map(Number); return h * 60 + (m || 0); };
const validDay = d => typeof d === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(d) && !isNaN(new Date(d + 'T00:00'));
const dow = d => new Date(d + 'T00:00').getDay();
const ceilStep = n => Math.ceil(n / STEP) * STEP;
const minutesUntil = (day, start) => (new Date(day + 'T00:00') - new Date()) / 6e4 + start;
const bad = (msg, status = 400) => Object.assign(new Error(msg), { status });
const publicUser = u => u && { id: u.id, role: u.role, name: u.name, email: u.email, phone: u.phone, wa_optin: u.wa_optin !== 0, must_change: !!u.must_change };

function hoursFor(day) { const h = settings().hours[dow(day)]; return h ? [mm(h[0]), mm(h[1])] : null; }

// Everything that limits a day: hours, booths, blocks and existing bookings.
function dayState(day) {
  return {
    hours: hoursFor(day), booths: Math.max(1, +settings().booths || 1),
    blocks: db.prepare('SELECT * FROM blocks WHERE day=? AND removed_at IS NULL ORDER BY start').all(day),
    items: db.prepare(`SELECT i.treatment_id AS tid, i.start, i.end, b.id AS bid FROM booking_items i JOIN bookings b ON b.id=i.booking_id WHERE b.day=? AND b.status='booked'`).all(day),
  };
}
// Booths available at minute t (the lowest of any block covering it; 0 = blocked)
const cabinsOf = b => b.cabins == null || b.cabins === '' ? null : b.cabins === 'all' ? 'all' : JSON.parse(b.cabins);
function capAt(st, t) { // booths open at minute t: each blocked cabin takes one away
  const off = new Set(); let c = st.booths;
  for (const b of st.blocks) if (t >= b.start && t < b.end) {
    const cab = cabinsOf(b);
    if (cab === 'all') return 0;
    if (cab) cab.forEach(n => n <= st.booths && off.add(n)); else c = Math.min(c, b.capacity);
  }
  return Math.max(0, Math.min(c, st.booths - off.size));
}
// Treatments run back to back; each takes its treatment time + clean-up time, rounded up to 15 min.
function plan(start, treats) {
  let t = start;
  return treats.map(tr => { const len = ceilStep(tr.mins + tr.buffer); const s = { tid: tr.id, name: tr.name, start: t, end: t + len, price: tr.price, max: tr.max_parallel, sessions: tr.sessions || 1 }; t += len; return s; });
}
function fits(st, segs) {
  for (const s of segs) for (let t = s.start; t < s.end; t += STEP) {
    const over = st.items.filter(i => i.start < t + STEP && i.end > t);
    if (over.length + 1 > capAt(st, t)) return false;                                   // every booth busy or blocked
    if (s.max > 0 && over.filter(i => i.tid === s.tid).length + 1 > s.max) return false; // e.g. only 2 laser machines
  }
  return true;
}
function freeStarts(day, treats, { admin = false } = {}) {
  const s = settings();
  if (!validDay(day) || !treats.length) return [];
  if (day < todayKey() || (!admin && day > addDays(todayKey(), s.windowDays))) return [];
  const st = dayState(day); if (!st.hours) return [];
  const total = plan(0, treats).at(-1).end, out = [];
  for (let n = st.hours[0]; n + total <= st.hours[1]; n += STEP) {
    if (minutesUntil(day, n) < (admin ? -(STEP - 1) : s.leadHours * 60)) continue; // staff can book the slot already under way (walk-ins)
    if (fits(st, plan(n, treats))) out.push(n);
  }
  return out;
}
function treatsFrom(ids, includeHidden = false, clientId = 0) {
  if (!Array.isArray(ids) || !ids.length || ids.length > 8) throw bad('Choose between 1 and 8 treatments.');
  // A client can always book the remaining sessions of a package they own, even after its promotion ends.
  const own = clientId ? db.prepare("SELECT t.* FROM treatments t JOIN packages p ON p.treatment_id=t.id WHERE p.client_id=? AND p.status='active'").all(clientId) : [];
  const all = includeHidden ? db.prepare('SELECT * FROM treatments').all() : [...activeTreatments(), ...own];
  return ids.map(id => { const t = all.find(x => x.id === +id); if (!t) throw bad('A chosen treatment is no longer offered.'); return t; });
}
// Check and save in one transaction so two people can never take the last booth.
const bookTx = db.transaction((clientId, treats, day, start, notes, by, force) => {
  const segs = plan(start, treats);
  if (!force && !freeStarts(day, treats, { admin: by !== 'client' }).includes(start)) throw bad('That time was just taken. Please pick another.', 409);
  const id = db.prepare('INSERT INTO bookings (client_id, day, start, end, notes, price, created_at, created_by) VALUES (?,?,?,?,?,?,?,?)')
    .run(clientId, day, start, segs.at(-1).end, notes, 0, Date.now(), by).lastInsertRowid;
  const ins = db.prepare('INSERT INTO booking_items (booking_id, treatment_id, name, start, end, price, package_id, session_no) VALUES (?,?,?,?,?,?,?,?)');
  let total = 0;
  for (const s of segs) {
    if (s.sessions > 1) {
      // Use a session from the client's package, or start a new package (its price is charged on this first visit).
      let p = openPackage(clientId, s.tid), price = 0;
      if (!p) { const pid = db.prepare('INSERT INTO packages (client_id, treatment_id, name, total, price, origin_booking, created_at) VALUES (?,?,?,?,?,?,?)').run(clientId, s.tid, s.name, s.sessions, s.price, id, Date.now()).lastInsertRowid; p = db.prepare('SELECT * FROM packages WHERE id=?').get(pid); price = s.price; }
      ins.run(id, s.tid, s.name, s.start, s.end, price, p.id, p.used + pendingOf(p.id) + 1); total += price;
    } else { ins.run(id, s.tid, s.name, s.start, s.end, s.price, null, null); total += s.price; }
  }
  db.prepare('UPDATE bookings SET price=? WHERE id=?').run(total, id);
  return id;
});
// Changing a visit's status keeps package counts right: "done" uses a session, undoing gives it back.
// Cancelling the visit that started a package, before any session was used, removes that package.
const setStatus = db.transaction((id, status, by) => {
  const b = db.prepare('SELECT * FROM bookings WHERE id=?').get(id); if (!b || b.status === status) return;
  if (status === 'done') visitPoints(b, by); else if (b.status === 'done') reverseFor('booking_id', b.id, by, 'Visit marked as not done');
  db.prepare('UPDATE bookings SET status=? WHERE id=?').run(status, id);
  const d = (status === 'done') - (b.status === 'done');
  for (const i of db.prepare('SELECT package_id FROM booking_items WHERE booking_id=? AND package_id IS NOT NULL').all(id)) {
    if (d) db.prepare("UPDATE packages SET used=MAX(0, MIN(total, used+?)), status=CASE WHEN MAX(0, MIN(total, used+?))>=total THEN 'completed' ELSE 'active' END WHERE id=? AND status<>'cancelled'").run(d, d, i.package_id);
    const p = db.prepare('SELECT * FROM packages WHERE id=?').get(i.package_id);
    if (status === 'cancelled' && p && p.origin_booking === id && p.used === 0 && !pendingOf(p.id)) { db.prepare('UPDATE booking_items SET package_id=NULL WHERE package_id=?').run(p.id); db.prepare('DELETE FROM packages WHERE id=?').run(p.id); }
  }
});
function bookingsWhere(sql, ...args) {
  const rows = db.prepare(`SELECT b.*, u.name AS client_name, u.email AS client_email, u.phone AS client_phone FROM bookings b JOIN users u ON u.id=b.client_id WHERE ${sql} ORDER BY b.day, b.start`).all(...args);
  const items = db.prepare('SELECT i.id, i.treatment_id, i.name, i.start, i.end, i.price, i.package_id, i.session_no, p.total AS pkg_total FROM booking_items i LEFT JOIN packages p ON p.id=i.package_id WHERE i.booking_id=? ORDER BY i.start');
  return rows.map(r => ({ ...r, items: items.all(r.id) }));
}

// ---------- rewards ----------
// Every change to a client's points is a row in this ledger; rows are never edited or deleted, so the balance
// is always the sum and every movement shows who made it. A mistake is undone with a reversing row.
db.exec(`CREATE TABLE IF NOT EXISTS points (
  id INTEGER PRIMARY KEY, client_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE, delta INTEGER NOT NULL, kind TEXT NOT NULL,
  label TEXT DEFAULT '', note TEXT DEFAULT '', booking_id INTEGER, package_id INTEGER, reward_id INTEGER, reverses INTEGER,
  by_user INTEGER, by_name TEXT DEFAULT '', by_role TEXT DEFAULT '', created_at INTEGER NOT NULL);
CREATE INDEX IF NOT EXISTS points_client ON points(client_id);
CREATE TABLE IF NOT EXISTS rewards (
  id INTEGER PRIMARY KEY, name TEXT NOT NULL, name_en TEXT DEFAULT '', description TEXT DEFAULT '', description_en TEXT DEFAULT '',
  points INTEGER NOT NULL, active INTEGER NOT NULL DEFAULT 1, sort INTEGER DEFAULT 0, min_class TEXT DEFAULT 'pearl', per_year INTEGER DEFAULT 0);`);
// Added later: which class a reward needs, and how many times a client can take it in 12 months (0 = no limit).
for (const [c, d] of [['min_class', "TEXT DEFAULT 'pearl'"], ['per_year', 'INTEGER DEFAULT 0']]) if (!db.prepare('PRAGMA table_info(rewards)').all().some(x => x.name === c)) db.exec(`ALTER TABLE rewards ADD COLUMN ${c} ${d}`);
db.prepare("UPDATE rewards SET active=0 WHERE name LIKE 'Horario de sábado%'").run(); // Saturday priority was dropped from the program
if (db.prepare('SELECT 1 FROM rewards').get() && !db.prepare("SELECT 1 FROM rewards WHERE min_class='pearl'").get()) { // before Perla, 'gold' meant everyone
  db.prepare("UPDATE rewards SET min_class='pearl' WHERE min_class='gold' OR min_class IS NULL").run();
  db.prepare("UPDATE rewards SET min_class='gold' WHERE name LIKE 'Control de piel con%especialista%' OR name LIKE 'Kit de cuidado: gel%'").run();
}
if (!db.prepare('SELECT 1 FROM rewards').get()) {
  const ins = db.prepare('INSERT INTO rewards (name, name_en, description, description_en, points, min_class, per_year, sort) VALUES (?,?,?,?,?,?,?,?)');
  [
    ['Sesión extra de zona pequeña', 'Extra small-area session', 'En un horario libre: axilas, bozo, mentón y similares.', 'In a free slot: underarms, upper lip, chin and similar.', 110, 'pearl', 0],
    ['Sesión de zona pequeña para regalar', 'Small-area session for a friend', 'Regala una sesión a alguien que todavía no viene a Depilaser.', 'Give a session to someone who isn’t a client yet.', 110, 'pearl', 0],
    ['Control de piel con especialista (15 min)', 'Skin check with the specialist (15 min)', '', '', 150, 'gold', 0],
    ['Sesión extra de zona mediana', 'Extra medium-area session', 'En un horario libre: rostro, brazos, bikini y similares.', 'In a free slot: face, arms, bikini and similar.', 220, 'platinum', 0],
    ['Bolso o botella Depilaser', 'Depilaser tote bag or water bottle', '', '', 250, 'pearl', 0],
    ['Kit de cuidado: gel calmante y FPS 50', 'After-care kit: soothing gel and SPF 50', '', '', 400, 'gold', 0],
    ['Control de piel gratis', 'Free skin check', 'Beneficio de las clases Platino y Diamante.', 'A Platinum and Diamond benefit.', 0, 'platinum', 1],
    ['20% de descuento en un paquete para un familiar', '20% off a package for a family member', '', '', 350, 'diamond', 0],
    ['Sesión extra de zona grande', 'Extra large-area session', 'En un horario libre: piernas completas, espalda y similares.', 'In a free slot: full legs, back and similar.', 440, 'diamond', 0],
    ['Kit de cuidado premium', 'Premium after-care kit', 'Gel calmante, FPS 50 y crema hidratante en tamaño grande.', 'Soothing gel, SPF 50 and a large moisturiser.', 650, 'diamond', 0],
    ['Pausar el plan un mes, manteniendo el precio', 'Pause the plan for a month, keeping its price', 'Solo con membresía.', 'For members.', 250, 'pearl', 0],
    ['Subir al plan siguiente por un mes', 'Move up to the next plan for a month', 'Solo con membresía.', 'For members.', 500, 'pearl', 0],
    ['Precio congelado por 12 meses', 'Price locked for 12 months', 'Solo con membresía.', 'For members.', 600, 'pearl', 0],
  ].forEach((r, i) => ins.run(...r, i));
  // These three only make sense with memberships, which aren't launched yet: they start switched off.
  db.prepare("UPDATE rewards SET active=0 WHERE description IN ('Solo con membresía.', 'Para socias con membresía.')").run();
}
const rwSettings = () => {
  const r = settings().rewards || DEFAULTS.rewards; let classes = [...r.classes];
  // Sites set up before Perla existed had Gold as the first class: put Perla under it with the new Gold rule.
  if (!classes.some(c => c.key === 'pearl')) classes = [{ key: 'pearl', min: 0, mult: 1 }, ...classes.map(c => c.key === 'gold' && !c.min ? { ...c, min: 700, mult: Math.max(c.mult, 1.1) } : c)];
  return { per10: +r.per10 || 0, classes: classes.sort((a, b) => a.min - b.min) };
};
const balanceOf = cid => db.prepare('SELECT COALESCE(SUM(delta),0) n FROM points WHERE client_id=?').get(cid).n;
// What the client paid in the last 12 months: visits marked done, plus packages sold at the clinic.
// What the client paid, newest first: visits marked done, plus packages sold at the clinic. Goes back 15 months,
// because the class looks at 12 months and a lost class is kept for 3 more.
const GRACE_DAYS = 90;
function paymentsOf(cid, exceptBooking = 0) {
  const from = addDays(todayKey(), -365 - GRACE_DAYS);
  const visits = db.prepare("SELECT day, price FROM bookings WHERE client_id=? AND status='done' AND price>0 AND day>=? AND id<>?").all(cid, from, exceptBooking);
  const sold = db.prepare("SELECT created_at, price FROM packages WHERE client_id=? AND origin_booking IS NULL AND status<>'cancelled' AND price>0 AND created_at>=?").all(cid, Date.now() - (365 + GRACE_DAYS + 1) * 864e5)
    .map(p => ({ day: keyOf(new Date(p.created_at)), price: p.price }));
  const today = todayKey(); // a visit marked done ahead of its date counts as paid today
  return [...visits.map(v => v.day > today ? { ...v, day: today } : v), ...sold];
}
const classFor = spend => { const cl = rwSettings().classes; return cl.filter(c => spend >= c.min).at(-1) || cl[0]; };
const classRank = key => Math.max(0, rwSettings().classes.findIndex(c => c.key === key));
// A client's class comes from the last 12 months of spending. A softer step down: a class reached at any point
// in the last 3 months is kept until 3 months after that point, so nobody drops a class overnight.
function standing(cid, exceptBooking = 0) {
  const today = todayKey(), pays = paymentsOf(cid, exceptBooking);
  const spendAt = t => { const from = addDays(t, -365); return pays.reduce((a, p) => a + (p.day >= from && p.day <= t ? p.price : 0), 0); };
  const spend = spendAt(today), earnedCls = classFor(spend), since = addDays(today, -GRACE_DAYS);
  let cls = earnedCls, until = null;
  // Spend over a 12-month window only falls on the day after a payment leaves it, so these days are the only ones to check.
  for (const t of pays.map(p => addDays(p.day, 365)).filter(t => t >= since && t < today)) {
    const c = classFor(spendAt(t)), r = classRank(c.key);
    if (r > classRank(cls.key) || (r === classRank(cls.key) && r > classRank(earnedCls.key) && t > until)) { cls = c; until = t; }
  }
  return { spend, class: cls, earned: earnedCls, keptUntil: cls.key !== earnedCls.key ? addDays(until, GRACE_DAYS) : null };
}
const spendOf = (cid, exceptBooking = 0) => standing(cid, exceptBooking).spend;
function pointsSummary(cid) {
  const rs = rwSettings(), st = standing(cid), nxt = rs.classes.find(c => c.min > st.spend);
  return { balance: balanceOf(cid), spend: st.spend, class: st.class, earnedClass: st.earned, keptUntil: st.keptUntil, graceDays: GRACE_DAYS, next: nxt ? { ...nxt, remaining: nxt.min - st.spend } : null, per10: rs.per10, classes: rs.classes };
}
const historyOf = (cid, limit = 100) => db.prepare(`SELECT p.*, (SELECT 1 FROM points r WHERE r.reverses=p.id) AS reversed FROM points p WHERE p.client_id=? ORDER BY p.id DESC LIMIT ?`).all(cid, limit);
const addPoints = (cid, delta, kind, f = {}) => db.prepare('INSERT INTO points (client_id, delta, kind, label, note, booking_id, package_id, reward_id, reverses, by_user, by_name, by_role, created_at) VALUES (?,?,?,?,?,?,?,?,?,?,?,?,?)')
  .run(cid, delta, kind, f.label || '', f.note || '', f.booking_id ?? null, f.package_id ?? null, f.reward_id ?? null, f.reverses ?? null, f.by?.id ?? null, f.by?.name || '', f.by?.role || '', Date.now()).lastInsertRowid;
// Points for what was paid: Bs paid ÷ 10 × points per Bs 10 × the class multiplier (class from spend before this payment).
const earned = (cid, amount, exceptBooking) => Math.floor((amount / 10) * rwSettings().per10 * standing(cid, exceptBooking).class.mult);
function visitPoints(b, by) {
  if (!(b.price > 0) || db.prepare("SELECT 1 FROM points p WHERE booking_id=? AND kind='visit' AND NOT EXISTS (SELECT 1 FROM points r WHERE r.reverses=p.id)").get(b.id)) return;
  const n = earned(b.client_id, b.price, b.id), names = db.prepare('SELECT name FROM booking_items WHERE booking_id=? ORDER BY start').all(b.id).map(i => i.name).join(', ');
  if (n > 0) addPoints(b.client_id, n, 'visit', { label: names, booking_id: b.id, by });
}
// Undo every live row tied to a visit or package (e.g. a visit put back from done, a package cancelled).
function reverseFor(col, id, by, note) {
  for (const r of db.prepare(`SELECT * FROM points p WHERE ${col}=? AND kind IN ('visit','package') AND reverses IS NULL AND NOT EXISTS (SELECT 1 FROM points r WHERE r.reverses=p.id)`).all(id))
    addPoints(r.client_id, -r.delta, 'reversal', { label: r.label, note, booking_id: r.booking_id, package_id: r.package_id, reverses: r.id, by });
}
const staffBy = u => ({ id: u.id, name: u.name, role: u.role });
// Club card: each client gets a random 8-character member code (no 0/O, 1/I/L, so it reads aloud cleanly).
// It's printed on the card and in its QR; it reveals nothing by itself and the client can replace it.
if (!db.prepare('PRAGMA table_info(users)').all().some(x => x.name === 'card_code')) db.exec('ALTER TABLE users ADD COLUMN card_code TEXT');
db.exec('CREATE UNIQUE INDEX IF NOT EXISTS users_card ON users(card_code)');
const CARD_ABC = '23456789ABCDEFGHJKMNPQRSTUVWXYZ';
function newCardCode(cid) {
  for (;;) { const c = Array.from(crypto.randomBytes(8), b => CARD_ABC[b % CARD_ABC.length]).join('');
    try { db.prepare('UPDATE users SET card_code=? WHERE id=?').run(c, cid); return c; } catch (e) { if (!/UNIQUE/.test(e.message)) throw e; } }
}
const cardOf = cid => db.prepare('SELECT card_code FROM users WHERE id=?').get(cid)?.card_code || newCardCode(cid);
// What a scanner or a typed number may contain: the QR text "DEPILASER-CLUB:7Q4MK2XP", or the code with or without the dash.
const cardFrom = raw => { const m = /([2-9A-HJ-NP-Z]{4})[\s-]?([2-9A-HJ-NP-Z]{4})\s*$/i.exec(String(raw || '').trim()); return m ? (m[1] + m[2]).toUpperCase() : null; };

// ---------- home page slideshow ----------
// Each slide is an image (uploaded by the admin, or one of the built-in banners) with optional text over it and a link.
const UPLOADS = path.join(path.dirname(DB_FILE), 'uploads');
fs.mkdirSync(UPLOADS, { recursive: true });
db.exec(`CREATE TABLE IF NOT EXISTS slides (
  id INTEGER PRIMARY KEY, image TEXT NOT NULL, alt TEXT DEFAULT '', alt_en TEXT DEFAULT '', title TEXT DEFAULT '', title_en TEXT DEFAULT '',
  text TEXT DEFAULT '', text_en TEXT DEFAULT '', button TEXT DEFAULT '', button_en TEXT DEFAULT '', link TEXT DEFAULT '',
  overlay INTEGER NOT NULL DEFAULT 1, focus TEXT DEFAULT 'center', starts TEXT, ends TEXT, active INTEGER NOT NULL DEFAULT 1, sort INTEGER DEFAULT 0, created_at INTEGER);`);
if (!db.prepare('SELECT 1 FROM slides').get()) {
  const ins = db.prepare('INSERT INTO slides (image, alt, alt_en, title, title_en, text, text_en, button, button_en, link, focus, sort, created_at) VALUES (?,?,?,?,?,?,?,?,?,?,?,?,?)');
  [
    ['img/slides/ofertas.svg', 'Fondo dorado con destellos', 'Gold background with sparkles', 'Black Friday en Depilaser', 'Black Friday at Depilaser', 'Paquetes de depilación láser a precio especial, por tiempo limitado.', 'Laser hair removal packages at a special price, for a limited time.', 'Ver ofertas', 'See offers', '#treatments', 'right'],
    ['img/slides/club.svg', 'Tarjeta de miembro dorada', 'Gold member card', 'Únete a Club Depilaser', 'Join Club Depilaser', 'Gana puntos en cada visita y cámbialos por sesiones extra y más.', 'Earn points on every visit and swap them for extra sessions and more.', 'Únete gratis', 'Join free', '#club', 'right'],
    ['img/slides/reserva.svg', 'Calendario con un horario marcado', 'Calendar with a time marked', 'Reserva en línea en un minuto', 'Book online in a minute', 'Elige tus zonas y un horario libre. Te confirmamos al instante.', 'Choose your areas and a free time. Confirmed instantly.', 'Reservar', 'Book now', '#book', 'right'],
  ].forEach((r, i) => ins.run(...r, i, Date.now()));
}
const LINKS = ['', '#home', '#treatments', '#club', '#book', '#account'];
const slideState = (sl, today = todayKey()) => !sl.active ? 'hidden' : sl.starts && today < sl.starts ? 'scheduled' : sl.ends && today > sl.ends ? 'ended' : 'live';
const slideRow = sl => sl && { ...sl, overlay: !!sl.overlay, active: !!sl.active };
const liveSlides = () => db.prepare('SELECT * FROM slides ORDER BY sort, id').all().filter(sl => slideState(sl) === 'live').map(({ created_at, active, sort, starts, ends, ...sl }) => ({ ...sl, overlay: !!sl.overlay }));
// Remove an uploaded file once no slide uses it any more.
function dropUpload(img) {
  if (!img?.startsWith('/uploads/') || db.prepare('SELECT 1 FROM slides WHERE image=?').get(img)) return;
  const f = path.join(UPLOADS, path.basename(img)); fs.rm(f, () => {});
}
function slideBody(b) {
  const img = str(b.image, 300), link = str(b.link, 300);
  if (!/^(\/uploads\/[a-f0-9]{24}\.(jpg|png|webp)|img\/slides\/[a-z0-9-]+\.svg)$/.test(img)) throw bad('Choose an image for the slide.');
  if (!(LINKS.includes(link) || /^https:\/\/[^\s"'<>]+$/.test(link))) throw bad('The link must be a page of the site or a web address starting with https://.');
  const day = v => { const d = str(v, 10); if (d && !validDay(d)) throw bad('Pick a valid date.'); return d || null; };
  const r = { image: img, alt: str(b.alt, 200), alt_en: str(b.alt_en, 200), title: str(b.title, 80), title_en: str(b.title_en, 80), text: str(b.text, 200), text_en: str(b.text_en, 200), button: str(b.button, 30), button_en: str(b.button_en, 30), link, overlay: b.overlay === false ? 0 : 1, focus: ['left', 'center', 'right'].includes(b.focus) ? b.focus : 'center', starts: day(b.starts), ends: day(b.ends), active: b.active === false ? 0 : 1 };
  if (!r.alt) throw bad('Describe the image in a few words. People who can’t see it hear this description.');
  if (r.starts && r.ends && r.ends < r.starts) throw bad('The end date must be on or after the start date.');
  if (r.button && !r.link) throw bad('Choose where the button goes, or leave the button text empty.');
  return r;
}
// ---------- login protection ----------
const tries = new Map();
const limited = key => (tries.get(key)?.until || 0) > Date.now();
function failed(key) { const t = tries.get(key) || { n: 0, until: 0 }; if (++t.n >= 5) { t.until = Date.now() + 5 * 6e4; t.n = 0; } tries.set(key, t); }
function startSession(res, userId) {
  const token = crypto.randomBytes(32).toString('base64url');
  db.prepare('INSERT INTO sessions VALUES (?,?,?)').run(sha(token), userId, Date.now() + SESSION_DAYS * 864e5);
  db.prepare('UPDATE users SET last_login=? WHERE id=?').run(Date.now(), userId);
  res.cookie('sid', token, { httpOnly: true, sameSite: 'strict', secure: PROD, maxAge: SESSION_DAYS * 864e5 });
}
function currentUser(req) {
  const t = req.cookies.sid; if (!t) return null;
  return db.prepare('SELECT u.* FROM sessions s JOIN users u ON u.id=s.user_id WHERE s.token_hash=? AND s.expires_at>?').get(sha(t), Date.now()) || null;
}

// ---------- app ----------
const app = express();
app.set('trust proxy', 1);
const jsonSmall = express.json({ limit: '100kb', verify: (req, res, buf) => { if (req.path === '/api/whatsapp/webhook') req.rawBody = buf; } });
const jsonUpload = express.json({ limit: '8mb' }); // slideshow images arrive as base64; only this route accepts large bodies
app.use((req, res, next) => (req.path === '/api/admin/uploads' ? jsonUpload : jsonSmall)(req, res, next));
app.use(cookieParser());
app.use((req, res, next) => {
  res.set({ 'X-Content-Type-Options': 'nosniff', 'X-Frame-Options': 'DENY', 'Referrer-Policy': 'same-origin',
    'Content-Security-Policy': "default-src 'self'; script-src 'self'; style-src 'self' 'unsafe-inline' https://fonts.googleapis.com; font-src 'self' https://fonts.gstatic.com; img-src 'self' data:" });
  if (req.path.startsWith('/api/') && req.method !== 'GET' && !req.is('application/json')) return res.status(415).json({ error: 'Send JSON.' });
  req.user = currentUser(req); next();
});
const auth = (req, res, next) => req.user ? next() : res.status(401).json({ error: 'Please sign in.' });
const admin = (req, res, next) => req.user?.role === 'admin' ? next() : res.status(403).json({ error: 'Staff only.' });
// Front desk ('desk') and admin: view the schedule and book walk-ins
const staff = (req, res, next) => ['admin', 'desk'].includes(req.user?.role) ? next() : res.status(403).json({ error: 'Staff only.' });
const isStaff = u => ['admin', 'desk'].includes(u?.role);
const wrap = fn => (req, res) => { try { fn(req, res); } catch (e) { if (!e.status) console.error(e); res.status(e.status || 500).json({ error: e.status ? e.message : 'Something went wrong.' }); } };
const ids = q => String(q || '').split(',').filter(Boolean).map(Number);

// public
app.get('/api/config', (req, res) => {
  const s = settings();
  res.json({ settings: { name: s.name, tagline: s.tagline, about: s.about, phone: s.phone, email: s.email, address: s.address, cur: s.cur, hours: s.hours, cancelHours: s.cancelHours, leadHours: s.leadHours, windowDays: s.windowDays, promos: s.promos.filter(p => promoState(p) === 'active').map(({ name, name_en, ends }) => ({ name, name_en, ends })), today: todayKey(), wa: wa.configured() ? 'on' : 'off', verify: verifyOn() },
    slides: liveSlides(),
    treatments: activeTreatments().map(({ id, name, category, description, name_en, category_en, description_en, mins, buffer, price, sessions }) => ({ id, name, category, description, name_en, category_en, description_en, mins, buffer, price, sessions })) });
});
app.get('/api/me', (req, res) => res.json({ user: publicUser(req.user) }));
app.get('/api/availability', wrap((req, res) => {
  const treats = treatsFrom(ids(req.query.items), isStaff(req.user), req.user?.id);
  res.json({ slots: freeStarts(String(req.query.day), treats, { admin: isStaff(req.user) }) });
}));
app.get('/api/calendar', wrap((req, res) => { // free start counts for the next 21 days
  const treats = treatsFrom(ids(req.query.items), false, req.user?.id), out = {};
  for (let i = 0; i < 21; i++) { const k = addDays(todayKey(), i); out[k] = freeStarts(k, treats).length; }
  res.json({ counts: out });
}));

// accounts
// Sign-up happens in two steps when WhatsApp is connected: the form, then a 4-digit code sent to that number by WhatsApp.
// The account is only created once the code is right, so nobody can open accounts with numbers that aren't theirs.
// Bots are also kept out without a visible captcha: a hidden field people never fill in, a minimum time on the form,
// and caps per connection and per number. Without WhatsApp connected there's no way to send the code, so sign-up
// stays one step (Admin → WhatsApp says so).
const signups = new Map(), codeAsks = new Map();
const CODE_MIN = 10, CODE_GAP = 60e3; // code lasts 10 minutes; a new one at most once a minute
const verifyOn = () => { const w = wa.status(); return w.connected && w.mode !== 'hello'; }; // test mode (hello_world) can't carry a code
const maskPhone = p => { const d = String(p).replace(/\D/g, '').slice(-8); return d.length < 4 ? p : '•••• ' + d.slice(-4); };
function checkSignup(req) {
  const b = req.body, name = str(b.name, 100), phone = str(b.phone, 40), email = str(b.email).toLowerCase() || null, pw = String(b.password || '');
  const recent = (signups.get(req.ip) || []).filter(t => Date.now() - t < 36e5);
  if (str(b.website) || !(+b.ft >= 2500)) throw bad('Something went wrong. Please try again.'); // honeypot filled or form sent faster than a person can type
  if (recent.length >= 5) throw bad('Too many new accounts from this connection. Try again later or ask us at the front desk.', 429);
  if (!name) throw bad('Enter your full name.');
  if (!wa.normalize(phone)) throw bad('Enter a valid mobile number, e.g. 7123 4567.');
  if (email && !okEmail(email)) throw bad('That email doesn’t look right.');
  if (pw.length < 8 || pw.length > 200) throw bad('Use 8 or more characters for your password.');
  checkFree(phone, email);
  return { name, phone, email, pw, wa_optin: b.wa === false ? 0 : 1 };
}
function checkFree(phone, email) {
  const same = clientByPhone(phone);
  if (same?.password_hash) throw bad('There’s already an account with this phone number. Sign in, or use “Forgot your password?”.', 409);
  if (same) throw bad('We already have a client record with this phone from an earlier visit. To protect your details, ask us at the front desk or on WhatsApp to activate your access.', 409);
  if (email && db.prepare('SELECT 1 FROM users WHERE email=?').get(email)) throw bad('An account with that email already exists. Sign in instead, or ask us to set up your login.', 409);
}
function createClient(req, res, d) {
  const now = Date.now();
  const id = db.prepare('INSERT INTO users (name, email, phone, phone_key, wa_optin, password_hash, created_at) VALUES (?,?,?,?,?,?,?)')
    .run(d.name, d.email, d.phone, wa.normalize(d.phone), d.wa_optin, d.password_hash, now).lastInsertRowid;
  signups.set(req.ip, [...(signups.get(req.ip) || []).filter(t => now - t < 36e5), now]);
  startSession(res, id); res.json({ user: publicUser(db.prepare('SELECT * FROM users WHERE id=?').get(id)) });
}
function sendSignupCode(req, key, phone) {
  const now = Date.now(), k = req.ip + '|' + key, recent = (codeAsks.get(k) || []).filter(t => now - t < 36e5);
  if (recent.length >= 5) throw bad('Too many codes requested. Wait an hour or ask us at the front desk.', 429);
  codeAsks.set(k, [...recent, now]);
  const code = String(crypto.randomInt(0, 1e4)).padStart(4, '0');
  db.prepare('UPDATE signup_codes SET code_hash=?, expires_at=?, sent_at=?, tries=0 WHERE phone_key=?').run(sha(key + ':' + code), now + CODE_MIN * 6e4, now, key);
  wa.resetCode({ phone }, code); // same WhatsApp template as password codes: "*1234* es tu código de verificación"
}
app.post('/api/register', wrap((req, res) => {
  const d = checkSignup(req), hash = bcrypt.hashSync(d.pw, 12);
  if (!verifyOn()) return createClient(req, res, { ...d, password_hash: hash });
  const key = wa.normalize(d.phone), prev = db.prepare('SELECT sent_at FROM signup_codes WHERE phone_key=?').get(key);
  if (prev && Date.now() - prev.sent_at < CODE_GAP) throw bad('We just sent a code to this number. Wait a minute before asking for another.', 429);
  db.prepare('INSERT OR REPLACE INTO signup_codes (phone_key, name, email, phone, wa_optin, password_hash, code_hash, expires_at, sent_at) VALUES (?,?,?,?,?,?,?,?,?)')
    .run(key, d.name, d.email, d.phone, d.wa_optin, hash, '', 0, 0);
  sendSignupCode(req, key, d.phone);
  res.json({ verify: true, phone: d.phone, to: maskPhone(d.phone), minutes: CODE_MIN });
}));
app.post('/api/register/resend', wrap((req, res) => {
  const key = wa.normalize(req.body.phone), p = key && db.prepare('SELECT * FROM signup_codes WHERE phone_key=?').get(key);
  if (!p) throw bad('Start again: fill in the form to get a code.');
  if (Date.now() - p.sent_at < CODE_GAP) throw bad('We just sent a code to this number. Wait a minute before asking for another.', 429);
  sendSignupCode(req, key, p.phone); res.json({ ok: true, to: maskPhone(p.phone), minutes: CODE_MIN });
}));
app.post('/api/register/verify', wrap((req, res) => {
  const key = wa.normalize(req.body.phone), code = str(req.body.code, 10).replace(/\D/g, '');
  const p = key && db.prepare('SELECT * FROM signup_codes WHERE phone_key=?').get(key);
  if (!p || p.expires_at < Date.now() || p.tries >= 5) throw bad('That code has expired. Ask for a new one.');
  if (p.code_hash !== sha(key + ':' + code)) { db.prepare('UPDATE signup_codes SET tries=tries+1 WHERE phone_key=?').run(key); throw bad('That code isn’t right. Check the WhatsApp message and try again.'); }
  checkFree(p.phone, p.email); // someone may have taken the number or email in the meantime
  db.prepare('DELETE FROM signup_codes WHERE phone_key=?').run(key);
  createClient(req, res, p);
}));
setInterval(() => db.prepare('DELETE FROM signup_codes WHERE sent_at < ?').run(Date.now() - 864e5), 36e5).unref();
app.post('/api/login', wrap((req, res) => {
  const id = str(req.body.login ?? req.body.email).toLowerCase(), key = req.ip + '|' + id; // phone or email
  if (limited(key)) throw bad('Too many tries. Wait a few minutes and try again.', 429);
  const u = id.includes('@') ? db.prepare('SELECT * FROM users WHERE email=?').get(id) : clientByPhone(id);
  if (!u || !u.password_hash || !bcrypt.compareSync(String(req.body.password || ''), u.password_hash)) { failed(key); throw bad('That phone or email and password don’t match.', 401); }
  tries.delete(key); startSession(res, u.id); res.json({ user: publicUser(u) });
}));
app.post('/api/logout', (req, res) => { if (req.cookies.sid) db.prepare('DELETE FROM sessions WHERE token_hash=?').run(sha(req.cookies.sid)); res.clearCookie('sid'); res.json({ ok: true }); });

// Forgotten password: a 6-digit code sent to the account's WhatsApp, valid 15 minutes, 5 tries.
const resetAsks = new Map();
app.post('/api/password/forgot', wrap((req, res) => {
  const k = wa.normalize(req.body.phone), now = Date.now();
  if (!k) throw bad('Enter a valid mobile number, e.g. 7123 4567.');
  const recent = (resetAsks.get(req.ip + '|' + k) || []).filter(t => now - t < 36e5);
  if (recent.length >= 3) throw bad('Too many codes requested. Wait an hour or ask us at the front desk.', 429);
  resetAsks.set(req.ip + '|' + k, [...recent, now]);
  const u = clientByPhone(k);
  if (u) {
    const code = String(crypto.randomInt(0, 1e6)).padStart(6, '0');
    db.prepare('INSERT OR REPLACE INTO reset_codes VALUES (?,?,?,0)').run(u.id, sha(u.id + ':' + code), now + 15 * 6e4);
    wa.resetCode(u, code);
  }
  res.json({ ok: true }); // same answer whether or not the number has an account
}));
app.post('/api/password/reset', wrap((req, res) => {
  const u = clientByPhone(req.body.phone), pw = String(req.body.password || ''), code = str(req.body.code, 10).replace(/\D/g, '');
  const r = u && db.prepare('SELECT * FROM reset_codes WHERE user_id=?').get(u.id);
  if (!r || r.expires_at < Date.now() || r.tries >= 5) throw bad('That code has expired. Ask for a new one.');
  if (r.code_hash !== sha(u.id + ':' + code)) { db.prepare('UPDATE reset_codes SET tries=tries+1 WHERE user_id=?').run(u.id); throw bad('That code isn’t right. Check the WhatsApp message and try again.'); }
  if (pw.length < 8 || pw.length > 200) throw bad('Use 8 or more characters for your password.');
  db.prepare('UPDATE users SET password_hash=?, must_change=0 WHERE id=?').run(bcrypt.hashSync(pw, 12), u.id);
  db.prepare('DELETE FROM reset_codes WHERE user_id=?').run(u.id); db.prepare('DELETE FROM sessions WHERE user_id=?').run(u.id);
  startSession(res, u.id); res.json({ user: publicUser(db.prepare('SELECT * FROM users WHERE id=?').get(u.id)) });
}));

// packages
app.get('/api/my/packages', auth, (req, res) => res.json({ packages: packagesOf(req.user.id).map(p => ({ ...p, treatment: db.prepare('SELECT id, name, name_en, category, description, description_en, mins, buffer, price, sessions FROM treatments WHERE id=?').get(p.treatment_id) })) }));
app.post('/api/admin/clients/:id/packages', auth, admin, wrap((req, res) => { // sold at the clinic, outside a booking
  const t = db.prepare('SELECT * FROM treatments WHERE id=?').get(+req.body.treatment_id); if (!t || t.sessions < 2) throw bad('Choose a package treatment.');
  if (!db.prepare("SELECT 1 FROM users WHERE id=? AND role='client'").get(+req.params.id)) throw bad('Choose a client.');
  const cid = +req.params.id, n = earned(cid, t.price); // points on the package price, at the client's class before this sale
  const pid = db.prepare('INSERT INTO packages (client_id, treatment_id, name, total, used, price, created_at, notes) VALUES (?,?,?,?,?,?,?,?)').run(cid, t.id, t.name, t.sessions, Math.max(0, Math.min(t.sessions, Math.round(+req.body.used || 0))), t.price, Date.now(), str(req.body.notes, 300)).lastInsertRowid;
  if (n > 0 && req.body.points !== false) addPoints(cid, n, 'package', { label: t.name, package_id: pid, by: staffBy(req.user) });
  res.json({ id: pid });
}));
app.patch('/api/admin/packages/:id', auth, admin, wrap((req, res) => { // manual correction of sessions used, or cancel
  const p = db.prepare('SELECT * FROM packages WHERE id=?').get(+req.params.id); if (!p) throw bad('That package no longer exists.');
  if (req.body.status === 'cancelled') { db.transaction(() => { db.prepare("UPDATE packages SET status='cancelled' WHERE id=?").run(p.id); reverseFor('package_id', p.id, staffBy(req.user), 'Package cancelled'); })(); return res.json({ ok: true }); }
  const used = Math.max(0, Math.min(p.total, Math.round(+req.body.used)));
  if (!Number.isFinite(used)) throw bad('Enter the sessions used.');
  db.prepare('UPDATE packages SET used=?, status=? WHERE id=?').run(used, used >= p.total ? 'completed' : 'active', p.id); res.json({ ok: true });
}));

// ---------- rewards: points ----------
const rewardRow = r => r && { id: r.id, name: r.name, name_en: r.name_en, description: r.description, description_en: r.description_en, points: r.points, active: !!r.active, sort: r.sort, min_class: r.min_class || 'pearl', per_year: r.per_year || 0 };
// How many times a client already took a reward in the last 12 months (undone redemptions don't count).
const takenThisYear = (cid, rid) => db.prepare("SELECT COUNT(*) n FROM points p WHERE client_id=? AND reward_id=? AND kind='redeem' AND created_at>=? AND NOT EXISTS (SELECT 1 FROM points r WHERE r.reverses=p.id)").get(cid, rid, Date.now() - 365 * 864e5).n;
// The rewards with, for one client, whether their class reaches it and how many uses are left this year.
const rewardsFor = cid => { const rank = classRank(standing(cid).class.key); return activeRewards().map(r => ({ ...r, unlocked: rank >= classRank(r.min_class), left: r.per_year ? Math.max(0, r.per_year - takenThisYear(cid, r.id)) : null })); };
// Rewards for everyone first, then Platinum, then Diamond; cheapest first within each.
const activeRewards = () => db.prepare("SELECT * FROM rewards WHERE active=1 ORDER BY CASE min_class WHEN 'diamond' THEN 3 WHEN 'platinum' THEN 2 WHEN 'gold' THEN 1 ELSE 0 END, points, sort, id").all().map(rewardRow);
// Public: how Club Depilaser works and the rewards on offer (for the club page; no sign-in needed).
app.get('/api/club', (req, res) => { const r = rwSettings(); res.json({ per10: r.per10, classes: r.classes, graceDays: GRACE_DAYS, rewards: activeRewards() }); });
app.get('/api/my/points', auth, (req, res) => res.json({ ...pointsSummary(req.user.id), card: cardOf(req.user.id), history: historyOf(req.user.id, 50).map(({ by_user, by_role, note, ...h }) => h), rewards: rewardsFor(req.user.id) }));
// A client replaces their card code (lost phone, shared picture): the old card stops working at once.
app.post('/api/my/card/reset', auth, (req, res) => { if (req.user.role !== 'client') return res.status(403).json({ error: 'Only clients have a club card.' }); res.json({ card: newCardCode(req.user.id) }); });
// Front desk and admin: find a client from their card (scanned or typed).
app.get('/api/staff/card/:code', auth, staff, wrap((req, res) => {
  const code = cardFrom(req.params.code); if (!code) throw bad('That isn’t a Club Depilaser card number. It has 8 letters and numbers, like 7Q4M-K2XP.');
  const c = db.prepare("SELECT id, name FROM users WHERE card_code=? AND role='client'").get(code); if (!c) throw bad('No client has that card. They may have replaced it: ask them to open the card in their account.', 404);
  res.json({ client: c });
}));
// Front desk and admin: a client's points, history and the rewards they can swap points for.
app.get('/api/staff/points/:id', auth, staff, wrap((req, res) => {
  const c = db.prepare("SELECT id, name, phone FROM users WHERE id=? AND role='client'").get(+req.params.id); if (!c) throw bad('Choose a client.');
  res.json({ client: c, card: cardOf(c.id), ...pointsSummary(c.id), history: historyOf(c.id), rewards: rewardsFor(c.id) });
}));
// Redeem a reward: takes its points off the balance. Never below zero; recorded with who did it.
app.post('/api/staff/points/redeem', auth, staff, wrap((req, res) => {
  const cid = +req.body.client, r = db.prepare('SELECT * FROM rewards WHERE id=? AND active=1').get(+req.body.reward), note = str(req.body.note, 300);
  if (!db.prepare("SELECT 1 FROM users WHERE id=? AND role='client'").get(cid)) throw bad('Choose a client.');
  if (!r) throw bad('Choose a reward.');
  const id = db.transaction(() => {
    if (classRank(standing(cid).class.key) < classRank(r.min_class)) throw bad(`This reward is for the ${{ gold: 'Gold', platinum: 'Platinum', diamond: 'Diamond' }[r.min_class] || r.min_class} class and up.`);
    if (r.per_year && takenThisYear(cid, r.id) >= r.per_year) throw bad(`The client already used this reward ${r.per_year === 1 ? 'once' : r.per_year + ' times'} in the last 12 months.`);
    const bal = balanceOf(cid); if (bal < r.points) throw bad(`Not enough points: this reward needs ${r.points} and the client has ${bal}.`);
    return addPoints(cid, -r.points, 'redeem', { label: r.name, note, reward_id: r.id, by: staffBy(req.user) });
  })();
  res.json({ id, balance: balanceOf(cid) });
}));
// Undo a redemption (the points go back). The front desk can only undo its own, on the same day.
app.post('/api/staff/points/:id/undo', auth, staff, wrap((req, res) => {
  const r = db.prepare("SELECT * FROM points WHERE id=? AND kind='redeem'").get(+req.params.id); if (!r) throw bad('That redemption no longer exists.');
  if (db.prepare('SELECT 1 FROM points WHERE reverses=?').get(r.id)) throw bad('That redemption was already undone.');
  if (req.user.role === 'desk' && (r.by_user !== req.user.id || new Date(r.created_at).toDateString() !== new Date().toDateString())) throw bad('The front desk can only undo its own redemptions, on the same day. Ask the admin.', 403);
  addPoints(r.client_id, -r.delta, 'reversal', { label: r.label, note: str(req.body.note, 300) || 'Redemption undone', reward_id: r.reward_id, reverses: r.id, by: staffBy(req.user) });
  res.json({ ok: true, balance: balanceOf(r.client_id) });
}));
// Admin only: add or take off points by hand (a goodwill gesture, a correction). A note is required.
app.post('/api/admin/points/adjust', auth, admin, wrap((req, res) => {
  const cid = +req.body.client, delta = Math.round(+req.body.delta), note = str(req.body.note, 300);
  if (!db.prepare("SELECT 1 FROM users WHERE id=? AND role='client'").get(cid)) throw bad('Choose a client.');
  if (!delta || Math.abs(delta) > 100000) throw bad('Enter the points to add or take off.');
  if (note.length < 3) throw bad('Write a note explaining the change. It’s required.');
  if (balanceOf(cid) + delta < 0) throw bad('That would leave the client with fewer than 0 points.');
  addPoints(cid, delta, 'adjust', { label: delta > 0 ? 'Points added' : 'Points taken off', note, by: staffBy(req.user) }); res.json({ ok: true, balance: balanceOf(cid) });
}));
// Admin: every movement, newest first, with the client's name.
app.get('/api/admin/points/log', auth, admin, (req, res) => res.json({ log: db.prepare('SELECT p.*, u.name AS client_name, (SELECT 1 FROM points r WHERE r.reverses=p.id) AS reversed FROM points p JOIN users u ON u.id=p.client_id ORDER BY p.id DESC LIMIT 300').all() }));
// Admin: the rewards catalogue and the rules for earning.
app.get('/api/admin/rewards', auth, admin, (req, res) => res.json({ rewards: db.prepare(`SELECT r.*, (SELECT COUNT(*) FROM points p WHERE p.reward_id=r.id AND p.kind='redeem') AS used FROM rewards r ORDER BY active DESC, CASE r.min_class WHEN 'diamond' THEN 3 WHEN 'platinum' THEN 2 WHEN 'gold' THEN 1 ELSE 0 END, points, sort, id`).all().map(r => ({ ...rewardRow(r), used: r.used })), rules: rwSettings() }));
function rewardBody(b) {
  const r = { name: str(b.name, 80), name_en: str(b.name_en, 80), description: str(b.description, 300), description_en: str(b.description_en, 300), points: Math.round(+b.points), active: b.active === false ? 0 : 1, sort: Math.round(+b.sort || 0),
    min_class: rwSettings().classes.some(c => c.key === b.min_class) ? b.min_class : rwSettings().classes[0].key, per_year: Math.max(0, Math.min(52, Math.round(+b.per_year || 0))) };
  if (!r.name) throw bad('Name the reward.'); if (!(r.points >= 0 && r.points <= 100000)) throw bad('A reward costs between 0 and 100000 points.');
  if (r.points === 0 && !r.per_year) throw bad('A free reward needs a limit of times per year.');
  return r;
}
app.post('/api/admin/rewards', auth, admin, wrap((req, res) => res.json({ id: db.prepare('INSERT INTO rewards (name, name_en, description, description_en, points, active, sort, min_class, per_year) VALUES (@name,@name_en,@description,@description_en,@points,@active,@sort,@min_class,@per_year)').run(rewardBody(req.body)).lastInsertRowid })));
app.put('/api/admin/rewards/:id', auth, admin, wrap((req, res) => { db.prepare('UPDATE rewards SET name=@name, name_en=@name_en, description=@description, description_en=@description_en, points=@points, active=@active, sort=@sort, min_class=@min_class, per_year=@per_year WHERE id=@id').run({ ...rewardBody(req.body), id: +req.params.id }); res.json({ ok: true }); }));
// A reward that was ever redeemed stays in the history, so it's switched off instead of deleted.
app.delete('/api/admin/rewards/:id', auth, admin, (req, res) => {
  const used = db.prepare("SELECT 1 FROM points WHERE reward_id=? AND kind='redeem'").get(+req.params.id);
  if (used) db.prepare('UPDATE rewards SET active=0 WHERE id=?').run(+req.params.id); else db.prepare('DELETE FROM rewards WHERE id=?').run(+req.params.id);
  res.json({ ok: true, hidden: !!used });
});
app.put('/api/admin/rewards-rules', auth, admin, wrap((req, res) => {
  const per10 = +req.body.per10, cl = req.body.classes, cur = rwSettings();
  if (!(per10 >= 0 && per10 <= 100)) throw bad('Points per Bs 10 must be between 0 and 100.');
  if (!Array.isArray(cl) || cl.length !== cur.classes.length) throw bad('Fill in every class.');
  const classes = cur.classes.map((c, i) => ({ key: c.key, min: i ? Math.round(+cl[i].min) : 0, mult: +cl[i].mult }));
  if (classes.some(c => !(c.min >= 0) || !(c.mult >= 1 && c.mult <= 5))) throw bad('Each class needs a spend of 0 or more and a multiplier from 1 to 5.');
  if (classes.some((c, i) => i && c.min <= classes[i - 1].min)) throw bad('Each class must need more spend than the one before.');
  saveSettings({ ...settings(), rewards: { per10, classes } }); res.json({ ok: true });
}));

// ---------- slideshow (admin) ----------
app.use('/uploads', express.static(UPLOADS, { maxAge: '30d', immutable: true, index: false }));
// Images come in as a data URL (the browser shrinks them first). Only real JPEG, PNG or WebP files are kept.
app.post('/api/admin/uploads', auth, admin, wrap((req, res) => {
  const m = /^data:image\/(jpeg|png|webp);base64,([A-Za-z0-9+/=]+)$/.exec(String(req.body.data || ''));
  if (!m) throw bad('Upload a JPG, PNG or WebP image.');
  const buf = Buffer.from(m[2], 'base64');
  if (buf.length > 5 * 1024 * 1024) throw bad('The image is too large. Use one under 5 MB.');
  const kind = buf[0] === 0xff && buf[1] === 0xd8 && buf[2] === 0xff ? 'jpg' : buf.slice(0, 8).equals(Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a])) ? 'png' : buf.slice(0, 4).toString() === 'RIFF' && buf.slice(8, 12).toString() === 'WEBP' ? 'webp' : null;
  if (!kind) throw bad('Upload a JPG, PNG or WebP image.');
  const name = crypto.randomBytes(12).toString('hex') + '.' + kind;
  fs.writeFileSync(path.join(UPLOADS, name), buf);
  res.json({ url: '/uploads/' + name });
}));
app.get('/api/admin/slides', auth, admin, (req, res) => { const today = todayKey(); res.json({ slides: db.prepare('SELECT * FROM slides ORDER BY sort, id').all().map(sl => ({ ...slideRow(sl), state: slideState(sl, today) })) }); });
app.post('/api/admin/slides', auth, admin, wrap((req, res) => {
  const r = slideBody(req.body), sort = (db.prepare('SELECT MAX(sort) m FROM slides').get().m ?? -1) + 1;
  res.json({ id: db.prepare('INSERT INTO slides (image, alt, alt_en, title, title_en, text, text_en, button, button_en, link, overlay, focus, starts, ends, active, sort, created_at) VALUES (@image,@alt,@alt_en,@title,@title_en,@text,@text_en,@button,@button_en,@link,@overlay,@focus,@starts,@ends,@active,@sort,@created_at)').run({ ...r, sort, created_at: Date.now() }).lastInsertRowid });
}));
app.put('/api/admin/slides/:id', auth, admin, wrap((req, res) => {
  const old = db.prepare('SELECT * FROM slides WHERE id=?').get(+req.params.id); if (!old) throw bad('That slide no longer exists.');
  const r = slideBody(req.body);
  db.prepare('UPDATE slides SET image=@image, alt=@alt, alt_en=@alt_en, title=@title, title_en=@title_en, text=@text, text_en=@text_en, button=@button, button_en=@button_en, link=@link, overlay=@overlay, focus=@focus, starts=@starts, ends=@ends, active=@active WHERE id=@id').run({ ...r, id: old.id });
  if (old.image !== r.image) dropUpload(old.image);
  res.json({ ok: true });
}));
app.post('/api/admin/slides/:id/move', auth, admin, wrap((req, res) => {
  const all = db.prepare('SELECT id FROM slides ORDER BY sort, id').all().map(x => x.id), i = all.indexOf(+req.params.id), j = i + (req.body.dir === 'up' ? -1 : 1);
  if (i < 0) throw bad('That slide no longer exists.');
  if (j >= 0 && j < all.length) { [all[i], all[j]] = [all[j], all[i]]; const up = db.prepare('UPDATE slides SET sort=? WHERE id=?'); db.transaction(() => all.forEach((id, k) => up.run(k, id)))(); }
  res.json({ ok: true });
}));
app.delete('/api/admin/slides/:id', auth, admin, (req, res) => {
  const old = db.prepare('SELECT * FROM slides WHERE id=?').get(+req.params.id);
  if (old) { db.prepare('DELETE FROM slides WHERE id=?').run(old.id); dropUpload(old.image); }
  res.json({ ok: true });
});
// client self-service
app.get('/api/my/bookings', auth, (req, res) => res.json({ bookings: bookingsWhere('b.client_id=?', req.user.id) }));
app.post('/api/my/bookings', auth, wrap((req, res) => {
  if (req.user.role !== 'client') throw bad('Staff accounts book from the schedule.');
  const treats = treatsFrom(req.body.items, false, req.user.id);
  const id = bookTx(req.user.id, treats, String(req.body.day), +req.body.start, str(req.body.notes, 1000), 'client', false);
  wa.booked(id, { confirm: req.body.wa !== false }); // alert to the business, confirmation to the client if they agreed
  res.json({ id, wa: req.body.wa !== false && wa.configured() && !!wa.normalize(req.user.phone) });
}));
app.post('/api/my/bookings/:id/cancel', auth, wrap((req, res) => {
  const b = db.prepare("SELECT * FROM bookings WHERE id=? AND client_id=? AND status='booked'").get(+req.params.id, req.user.id);
  if (!b) throw bad('That booking can’t be cancelled.');
  if (minutesUntil(b.day, b.start) < settings().cancelHours * 60) throw bad(`Appointments can only be cancelled at least ${settings().cancelHours} hours before.`);
  setStatus(b.id, 'cancelled'); wa.cancelled(b.id); res.json({ ok: true });
}));
app.patch('/api/my/profile', auth, wrap((req, res) => {
  const name = str(req.body.name, 100), phone = str(req.body.phone, 40), email = str(req.body.email).toLowerCase() || null; if (!name) throw bad('Enter your name.');
  const client = req.user.role === 'client';
  if (client && !wa.normalize(phone)) throw bad('Enter a valid mobile number, e.g. 7123 4567.');
  if (client && clientByPhone(phone, req.user.id)?.password_hash) throw bad('Another account already uses that phone number.');
  if (email && !okEmail(email)) throw bad('That email doesn’t look right.');
  if (email && db.prepare('SELECT 1 FROM users WHERE email=? AND id<>?').get(email, req.user.id)) throw bad('Another account already uses that email.');
  if (!client && !email) throw bad('Staff accounts need an email to sign in.');
  db.prepare('UPDATE users SET name=?, phone=?, phone_key=?, email=?, wa_optin=? WHERE id=?').run(name, phone, wa.normalize(phone), email, req.body.wa === false ? 0 : 1, req.user.id); res.json({ ok: true });
}));
app.post('/api/my/password', auth, wrap((req, res) => {
  if (!bcrypt.compareSync(String(req.body.current || ''), req.user.password_hash || '')) throw bad('Your current password is wrong.');
  if (String(req.body.next || '').length < 8) throw bad('Use 8 or more characters.');
  db.prepare('UPDATE users SET password_hash=?, must_change=0 WHERE id=?').run(bcrypt.hashSync(String(req.body.next), 12), req.user.id);
  db.prepare('DELETE FROM sessions WHERE user_id=? AND token_hash<>?').run(req.user.id, sha(req.cookies.sid));
  res.json({ ok: true });
}));

// ---------- staff ----------
app.get('/api/admin/day', auth, staff, wrap((req, res) => {
  const day = String(req.query.day); if (!validDay(day)) throw bad('Pick a valid date.');
  const st = dayState(day), timeline = [];
  if (st.hours) for (let t = st.hours[0]; t < st.hours[1]; t += STEP)
    timeline.push({ t, used: st.items.filter(i => i.start < t + STEP && i.end > t).length, cap: capAt(st, t) });
  let bookings = bookingsWhere('b.day=?', day);
  if (req.user.role === 'desk') bookings = bookings.map(({ client_email, ...b }) => b); // front desk sees name and phone only
  res.json({ day, hours: st.hours, booths: st.booths, blocks: st.blocks, timeline, bookings });
}));
app.get('/api/admin/upcoming', auth, admin, (req, res) => res.json({ bookings: bookingsWhere("b.day>=? AND b.day<=? AND b.status='booked'", todayKey(), addDays(todayKey(), 6)) }));
app.post('/api/admin/bookings', auth, staff, wrap((req, res) => {
  if (!db.prepare("SELECT 1 FROM users WHERE id=? AND role='client'").get(+req.body.client)) throw bad('Choose a client.');
  const treats = treatsFrom(req.body.items, true), day = String(req.body.day), start = +req.body.start;
  if (!validDay(day) || !(start >= 0 && start < 1440 && start % STEP === 0)) throw bad('Pick a valid time.');
  const id = bookTx(+req.body.client, treats, day, start, str(req.body.notes, 1000), req.user.role === 'admin' ? 'staff' : 'desk', req.user.role === 'admin' && !!req.body.force);
  wa.booked(id, { confirm: !!req.body.wa }); // staff tick "send WhatsApp confirmation" for phone bookings
  res.json({ id });
}));
app.patch('/api/admin/bookings/:id', auth, admin, wrap((req, res) => {
  if (!['booked', 'done', 'no-show', 'cancelled'].includes(req.body.status)) throw bad('Unknown status.');
  setStatus(+req.params.id, req.body.status, staffBy(req.user)); res.json({ ok: true });
}));

// front desk: pick an existing client or add a walk-in (name + phone only, no client history or notes)
app.get('/api/desk/clients', auth, staff, (req, res) => res.json({ clients: db.prepare("SELECT id, name, phone FROM users WHERE role='client' ORDER BY name").all().map(c => ({ ...c, points: balanceOf(c.id), class: standing(c.id).class.key })) }));
app.post('/api/desk/clients', auth, staff, wrap((req, res) => {
  const name = str(req.body.name, 100), phone = str(req.body.phone, 40), email = str(req.body.email).toLowerCase() || null;
  if (!name) throw bad('Enter a name.'); if (!phone) throw bad('Add a phone number for the walk-in client.');
  if (email && !okEmail(email)) throw bad('That email doesn’t look right.');
  if (email && db.prepare('SELECT 1 FROM users WHERE email=?').get(email)) throw bad('A client with that email already exists.');
  const same = clientByPhone(phone); if (same) return res.json({ id: same.id, existing: same.name }); // already a client: book under their record
  res.json({ id: db.prepare('INSERT INTO users (name, email, phone, phone_key, created_at) VALUES (?,?,?,?,?)').run(name, email, phone, wa.normalize(phone), Date.now()).lastInsertRowid });
}));

// staff accounts (admin only)
app.get('/api/admin/staff', auth, admin, (req, res) => res.json({ staff: db.prepare("SELECT id, name, email, role, created_at, last_login, must_change FROM users WHERE role IN ('admin','desk') ORDER BY role, name").all() }));
app.post('/api/admin/staff', auth, admin, wrap((req, res) => {
  const name = str(req.body.name, 100), email = str(req.body.email).toLowerCase();
  if (!name || !okEmail(email)) throw bad('Enter a name and a valid email.');
  if (db.prepare('SELECT 1 FROM users WHERE email=?').get(email)) throw bad('That email is already in use.');
  const temp = crypto.randomBytes(6).toString('base64url');
  const id = db.prepare("INSERT INTO users (role, name, email, password_hash, must_change, created_at) VALUES ('desk',?,?,?,1,?)").run(name, email, bcrypt.hashSync(temp, 12), Date.now()).lastInsertRowid;
  res.json({ id, temp });
}));
app.post('/api/admin/staff/:id/reset-password', auth, admin, wrap((req, res) => {
  const temp = crypto.randomBytes(6).toString('base64url');
  const r = db.prepare("UPDATE users SET password_hash=?, must_change=1 WHERE id=? AND role='desk'").run(bcrypt.hashSync(temp, 12), +req.params.id);
  if (!r.changes) throw bad('That front desk account no longer exists.');
  db.prepare('DELETE FROM sessions WHERE user_id=?').run(+req.params.id);
  res.json({ temp });
}));
app.delete('/api/admin/staff/:id', auth, admin, (req, res) => { db.prepare("DELETE FROM users WHERE id=? AND role='desk'").run(+req.params.id); res.json({ ok: true }); });

app.get('/api/admin/clients', auth, admin, (req, res) => {
  const rows = db.prepare("SELECT id, name, email, phone, notes, created_at, last_login, must_change, password_hash IS NOT NULL AS has_password FROM users WHERE role='client' ORDER BY name").all();
  const all = bookingsWhere("u.role='client'");
  const pk = db.prepare('SELECT * FROM packages ORDER BY id DESC').all().map(p => ({ ...p, pending: pendingOf(p.id) }));
  res.json({ clients: rows.map(r => ({ ...r, bookings: all.filter(b => b.client_id === r.id), packages: pk.filter(p => p.client_id === r.id), points: balanceOf(r.id), class: standing(r.id).class.key })) });
});
app.post('/api/admin/clients', auth, admin, wrap((req, res) => {
  const name = str(req.body.name, 100), email = str(req.body.email).toLowerCase() || null;
  if (!name) throw bad('Enter a name.'); if (email && !okEmail(email)) throw bad('That email doesn’t look right.');
  if (email && db.prepare('SELECT 1 FROM users WHERE email=?').get(email)) throw bad('A client with that email already exists.');
  const id = db.prepare('INSERT INTO users (name, email, phone, notes, created_at) VALUES (?,?,?,?,?)').run(name, email, str(req.body.phone, 40), str(req.body.notes, 4000), Date.now()).lastInsertRowid;
  syncPhone(id); res.json({ id });
}));
app.patch('/api/admin/clients/:id', auth, admin, wrap((req, res) => {
  const name = str(req.body.name, 100), email = str(req.body.email).toLowerCase() || null;
  if (!name) throw bad('Enter a name.'); if (email && !okEmail(email)) throw bad('That email doesn’t look right.');
  if (email && db.prepare('SELECT 1 FROM users WHERE email=? AND id<>?').get(email, +req.params.id)) throw bad('Another client uses that email.');
  db.prepare("UPDATE users SET name=?, email=?, phone=?, notes=? WHERE id=? AND role='client'").run(name, email, str(req.body.phone, 40), str(req.body.notes, 4000), +req.params.id);
  syncPhone(+req.params.id); res.json({ ok: true });
}));
app.delete('/api/admin/clients/:id', auth, admin, (req, res) => { db.prepare("DELETE FROM users WHERE id=? AND role='client'").run(+req.params.id); res.json({ ok: true }); });
app.post('/api/admin/clients/:id/reset-password', auth, admin, wrap((req, res) => {
  const temp = crypto.randomBytes(6).toString('base64url');
  const c = db.prepare("SELECT * FROM users WHERE id=? AND role='client'").get(+req.params.id); if (!c) throw bad('Choose a client.');
  if (!c.email && !wa.normalize(c.phone)) throw bad('Add a mobile number or an email for this client first.');
  if (wa.normalize(c.phone) && clientByPhone(c.phone, c.id)?.password_hash) throw bad('Another account already signs in with this phone number.');
  db.prepare('UPDATE users SET password_hash=?, must_change=1 WHERE id=?').run(bcrypt.hashSync(temp, 12), c.id);
  db.prepare('DELETE FROM sessions WHERE user_id=?').run(+req.params.id);
  res.json({ temp });
}));

app.get('/api/admin/treatments', auth, staff, (req, res) => res.json({ treatments: db.prepare('SELECT * FROM treatments ORDER BY sort, id').all() }));
function treatmentBody(b) {
  const t = { name: str(b.name, 80), category: str(b.category, 60) || 'Spa', description: str(b.description, 600), name_en: str(b.name_en, 80), category_en: str(b.category_en, 60), description_en: str(b.description_en, 600), mins: Math.round(+b.mins), buffer: Math.max(0, Math.round(+b.buffer || 0)),
    price: Math.max(0, +b.price || 0), sessions: Math.max(1, Math.min(100, Math.round(+b.sessions || 1))), max_parallel: Math.max(0, Math.round(+b.max_parallel || 0)), active: b.active === false ? 0 : 1, sort: Math.round(+b.sort || 0) };
  if (!t.name) throw bad('Name the treatment.');
  if (!(t.mins >= 5 && t.mins <= 480) || t.buffer > 120) throw bad('Treatment time must be 5 to 480 minutes, clean-up up to 120.');
  return t;
}
app.post('/api/admin/treatments', auth, admin, wrap((req, res) => {
  const t = treatmentBody(req.body);
  res.json({ id: db.prepare('INSERT INTO treatments (name, category, description, name_en, category_en, description_en, mins, buffer, price, sessions, max_parallel, active, sort) VALUES (@name,@category,@description,@name_en,@category_en,@description_en,@mins,@buffer,@price,@sessions,@max_parallel,@active,@sort)').run(t).lastInsertRowid });
}));
app.put('/api/admin/treatments/:id', auth, admin, wrap((req, res) => {
  const t = treatmentBody(req.body);
  db.prepare('UPDATE treatments SET name=@name, category=@category, description=@description, name_en=@name_en, category_en=@category_en, description_en=@description_en, mins=@mins, buffer=@buffer, price=@price, sessions=@sessions, max_parallel=@max_parallel, active=@active, sort=@sort WHERE id=@id').run({ ...t, id: +req.params.id });
  res.json({ ok: true });
}));
app.delete('/api/admin/treatments/:id', auth, admin, (req, res) => { db.prepare('DELETE FROM treatments WHERE id=?').run(+req.params.id); res.json({ ok: true }); });

// Block history for the admin: every block in the last 30 days and the next 60, including removed ones, with who did what.
app.get('/api/admin/blocks/history', auth, admin, (req, res) => res.json({ blocks: db.prepare('SELECT * FROM blocks WHERE day>=? AND day<=? ORDER BY COALESCE(removed_at, created_at, 0) DESC LIMIT 200').all(addDays(todayKey(), -30), addDays(todayKey(), 60)) }));
app.get('/api/admin/settings', auth, admin, (req, res) => res.json({ settings: { ...settings(), waCmb: undefined }, blocks: db.prepare('SELECT * FROM blocks WHERE day>=? AND removed_at IS NULL ORDER BY day, start').all(todayKey()) }));
app.put('/api/admin/settings', auth, admin, wrap((req, res) => {
  const b = req.body, cur = settings(), next = { ...cur };
  for (const k of ['name', 'tagline', 'phone', 'email', 'address', 'cur']) if (k in b) next[k] = str(b[k], 200);
  if ('about' in b) next.about = str(b.about, 1500);
  for (const [k, lo, hi] of [['booths', 1, 50], ['cancelHours', 0, 168], ['leadHours', 0, 72], ['windowDays', 1, 365]])
    if (k in b) { const n = Math.round(+b[k]); if (!(n >= lo && n <= hi)) throw bad(`${k} must be between ${lo} and ${hi}.`); next[k] = n; }
  if (b.hours) {
    const h = {};
    for (let d = 0; d < 7; d++) {
      const v = b.hours[d];
      if (!v) { h[d] = null; continue; }
      if (!/^\d\d:\d\d$/.test(v[0]) || !/^\d\d:\d\d$/.test(v[1]) || mm(v[0]) >= mm(v[1]) || mm(v[0]) % STEP || mm(v[1]) % STEP) throw bad('Opening hours must be on the quarter hour, and closing after opening.');
      h[d] = [v[0], v[1]];
    }
    next.hours = h;
  }
  if (!next.name) next.name = DEFAULTS.name;
  db.prepare("UPDATE settings SET value=? WHERE key='main'").run(JSON.stringify(next)); res.json({ ok: true });
}));
const BLOCK_KINDS = ['staff', 'equipment', 'maintenance', 'training', 'break', 'holiday', 'other'];
app.post('/api/admin/blocks', auth, staff, wrap((req, res) => { // admin and front desk
  const b = req.body, day = String(b.day), start = +b.start, end = +b.end, booths = Math.max(1, +settings().booths || 1);
  if (!validDay(day)) throw bad('Pick a date.');
  if (req.user.role === 'desk' && day < todayKey()) throw bad('Pick today or a later date.');
  if (!(start >= 0 && end <= 1440 && start < end) || start % STEP || end % STEP) throw bad('Pick a start and end time on the quarter hour.');
  const cabins = b.cabins === 'all' ? 'all' : [...new Set((Array.isArray(b.cabins) ? b.cabins : []).map(Number))].filter(n => Number.isInteger(n) && n >= 1 && n <= booths).sort((x, y) => x - y);
  if (cabins !== 'all' && !cabins.length) throw bad('Choose which cabins to block.');
  if (!BLOCK_KINDS.includes(b.kind)) throw bad('Choose the reason for the block.');
  const note = str(b.reason, 300), desk = req.user.role === 'desk';
  if (desk && note.length < 3) throw bad('Write a note explaining the block. It’s required.'); // the front desk must always say why
  if (desk && +b.repeatDays > 1) throw bad('The front desk blocks one day at a time.');
  const all = cabins === 'all' || cabins.length >= booths;
  const days = Math.min(Math.max(1, Math.round(+b.repeatDays || 1)), 366), ins = db.prepare('INSERT INTO blocks (day, start, end, capacity, reason, kind, cabins, by_name, created_at, by_user, by_role) VALUES (?,?,?,?,?,?,?,?,?,?,?)');
  db.transaction(() => { for (let i = 0; i < days; i++) ins.run(addDays(day, i), start, end, all ? 0 : booths - cabins.length, note, b.kind, all ? 'all' : JSON.stringify(cabins), req.user.name, Date.now(), req.user.id, req.user.role); })();
  // Bookings already made that no longer fit in the cabins left open: tell the admin who to move or call.
  const clash = [];
  for (let i = 0; i < days; i++) {
    const d = addDays(day, i), st = dayState(d);
    for (let t = start; t < end; t += STEP) {
      const over = st.items.filter(x => x.start < t + STEP && x.end > t), cap = capAt(st, t);
      if (over.length > cap) over.forEach(x => { if (!clash.some(c => c.bid === x.bid)) clash.push({ bid: x.bid, day: d }); });
    }
  }
  const who = clash.map(c => { const r = db.prepare('SELECT b.day, b.start, u.name FROM bookings b JOIN users u ON u.id=b.client_id WHERE b.id=?').get(c.bid); return r && { day: r.day, start: r.start, name: r.name }; }).filter(Boolean);
  res.json({ ok: true, clashes: who });
}));
// Blocks are never erased: removing one keeps it in the history with who removed it. The front desk can only remove its own.
app.delete('/api/admin/blocks/:id', auth, staff, wrap((req, res) => {
  const b = db.prepare('SELECT * FROM blocks WHERE id=? AND removed_at IS NULL').get(+req.params.id); if (!b) return res.json({ ok: true });
  if (req.user.role === 'desk' && b.by_user !== req.user.id) throw bad('Only the admin can remove a block made by someone else.', 403);
  db.prepare('UPDATE blocks SET removed_at=?, removed_by=? WHERE id=?').run(Date.now(), req.user.name, b.id); res.json({ ok: true });
}));

// ---------- promotions ----------
app.get('/api/admin/promos', auth, admin, (req, res) => {
  const count = db.prepare('SELECT COUNT(*) n FROM treatments WHERE category=?');
  res.json({ today: todayKey(), promos: settings().promos.map(p => ({ ...p, state: promoState(p), treatments: count.get(p.name).n })) });
});
function promoBody(b, others) {
  const p = { name: str(b.name, 60), name_en: str(b.name_en, 60), starts: str(b.starts, 10), ends: str(b.ends, 10) };
  if (!p.name) throw bad('Name the promotion.');
  if (others.some(o => o.name.toLowerCase() === p.name.toLowerCase())) throw bad('There’s already a promotion with that name.');
  if ((p.starts && !validDay(p.starts)) || (p.ends && !validDay(p.ends))) throw bad('Pick valid dates.');
  if (p.starts && p.ends && p.ends < p.starts) throw bad('The end date is before the start date.');
  return p;
}
app.post('/api/admin/promos', auth, admin, wrap((req, res) => {
  const s = settings(), p = promoBody(req.body, s.promos); p.id = Math.max(0, ...s.promos.map(x => x.id)) + 1;
  saveSettings({ ...s, promos: [...s.promos, p] }); res.json({ id: p.id });
}));
app.put('/api/admin/promos/:id', auth, admin, wrap((req, res) => {
  const s = settings(), old = s.promos.find(x => x.id === +req.params.id); if (!old) throw bad('That promotion no longer exists.');
  const p = { ...promoBody(req.body, s.promos.filter(x => x !== old)), id: old.id };
  if (p.name !== old.name) db.prepare('UPDATE treatments SET category=? WHERE category=?').run(p.name, old.name); // its treatments follow the new name
  saveSettings({ ...s, promos: s.promos.map(x => x === old ? p : x) }); res.json({ ok: true });
}));
app.delete('/api/admin/promos/:id', auth, admin, wrap((req, res) => {
  const s = settings(), old = s.promos.find(x => x.id === +req.params.id); if (!old) return res.json({ ok: true });
  if (db.prepare('SELECT 1 FROM treatments WHERE category=?').get(old.name)) throw bad('Move or delete this promotion’s treatments first.');
  saveSettings({ ...s, promos: s.promos.filter(x => x !== old) }); res.json({ ok: true });
}));

// ---------- WhatsApp ----------
app.get('/api/admin/whatsapp', auth, admin, (req, res) => res.json({ status: wa.status(), alertTo: settings().waAlertTo, log: wa.log(), texts: wa.text }));
app.put('/api/admin/whatsapp', auth, admin, wrap((req, res) => {
  const list = String(req.body.alertTo ?? settings().waAlertTo ?? '').split(/[,;\n]/).map(x => x.trim()).filter(Boolean);
  if (list.length > 5) throw bad('Use up to 5 phone numbers.');
  const badOne = list.find(x => !wa.normalize(x)); if (badOne) throw bad(`“${badOne}” doesn’t look like a phone number.`);
  const cur = JSON.parse(db.prepare("SELECT value FROM settings WHERE key='main'").get().value), next = { ...cur };
  if ('alertTo' in req.body) next.waAlertTo = list.join(', ');
  if ('cmbPhone' in req.body) { // CallMeBot: one phone + its own API key; a blank key keeps the saved one
    const phone = str(req.body.cmbPhone, 40), key = str(req.body.cmbKey, 40) || (cur.waCmb || [])[0]?.key || '';
    if (phone && !wa.normalize(phone)) throw bad(`“${phone}” doesn’t look like a phone number.`);
    if (phone && !key) throw bad('Enter the API key CallMeBot sent to that phone.');
    next.waCmb = phone ? [{ phone, key }] : [];
  }
  db.prepare("UPDATE settings SET value=? WHERE key='main'").run(JSON.stringify(next));
  res.json({ ok: true });
}));
app.post('/api/admin/whatsapp/test', auth, admin, wrap((req, res) => {
  if (req.body.via === 'callmebot') { if (!wa.status().cmb) throw bad('Save a CallMeBot phone and key first.'); return wa.testCmb().then(() => res.json({ ok: true })); }
  const to = str(req.body.to, 40) || settings().waAlertTo.split(',')[0];
  if (!wa.normalize(to)) throw bad('Add a phone number to send the test to.');
  wa.test(to).then(() => res.json({ ok: true, log: wa.log() }));
}));
// Meta's webhook: delivery/read receipts and clients' replies. Register https://<your-site>/api/whatsapp/webhook in the app dashboard.
app.get('/api/whatsapp/webhook', (req, res) => { const c = wa.verify(req.query); c ? res.type('text').send(c) : res.sendStatus(403); });
app.post('/api/whatsapp/webhook', (req, res) => {
  if (!wa.signatureOk(req.rawBody || Buffer.from(''), req.get('x-hub-signature-256'))) return res.sendStatus(401);
  try { wa.incoming(req.body); } catch (e) { console.error('[whatsapp webhook]', e); }
  res.sendStatus(200);
});

app.use(express.static(path.join(__dirname, 'public')));
setInterval(() => db.prepare('DELETE FROM sessions WHERE expires_at<?').run(Date.now()), 36e5).unref();
if (require.main === module) // Gender-neutral wording (Dec 2026): rename seeded text that hasn't been edited in Admin.
for (const [a, b] of [['Sesión de zona pequeña para una amiga', 'Sesión de zona pequeña para regalar'], ['Regala una sesión a alguien que aún no es clienta.', 'Regala una sesión a alguien que todavía no viene a Depilaser.'], ['Control de piel con la especialista (15 min)', 'Control de piel con especialista (15 min)'], ['Para socias con membresía.', 'Solo con membresía.'], ['Tarjeta de socia dorada', 'Tarjeta de miembro dorada']])
  for (const [tb, cols] of [['rewards', ['name', 'description']], ['slides', ['alt']]]) for (const c of cols) db.prepare(`UPDATE ${tb} SET ${c}=? WHERE ${c}=?`).run(b, a);

app.listen(PORT, () => console.log(`Booking site on http://localhost:${PORT}`));
module.exports = app;
