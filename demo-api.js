/* DEMO ONLY: a stand-in for server.js that runs inside the browser so the site can be tried from a link.
   Same rules (15-min grid, booths, machine limits, blocks, Sundays closed, roles), same messages.
   Data lives in this browser's localStorage; nothing is sent anywhere. The real site uses server.js. */
(function () {
  'use strict';
  const KEY = 'depilaser-demo-v12', STEP = 15;
  let mem = null;
  const load = () => { try { return JSON.parse(localStorage.getItem(KEY)); } catch (e) { return mem; } };
  const save = db => { mem = db; try { localStorage.setItem(KEY, JSON.stringify(db)); } catch (e) {} };
  const pad = n => String(n).padStart(2, '0');
  const keyOf = d => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
  const todayKey = () => keyOf(new Date());
  const addDays = (k, n) => { const d = new Date(k + 'T00:00'); d.setDate(d.getDate() + n); return keyOf(d); };
  const mm = t => { const [h, m] = String(t).split(':').map(Number); return h * 60 + (m || 0); };
  const validDay = d => typeof d === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(d) && !isNaN(new Date(d + 'T00:00'));
  const dow = d => new Date(d + 'T00:00').getDay();
  const ceilStep = n => Math.ceil(n / STEP) * STEP;
  const minutesUntil = (day, start) => (new Date(day + 'T00:00') - new Date()) / 6e4 + start;
  const okEmail = e => typeof e === 'string' && e.length <= 200 && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(e);
  const str = (v, max = 200) => String(v ?? '').trim().slice(0, max);
  const bad = (msg, status = 400) => Object.assign(new Error(msg), { status });
  const rid = () => Math.random().toString(36).slice(2, 10);
  const hex = b => [...new Uint8Array(b)].map(x => x.toString(16).padStart(2, '0')).join('');
  const hash = async (pw, salt) => hex(await crypto.subtle.digest('SHA-256', new TextEncoder().encode(salt + '|' + pw)));
  const tempPw = () => rid().slice(0, 8);

  const DEFAULTS = {
    name: 'Depilaser', tagline: 'Depilación láser médica con láser diodo. Piel suave, sin jalones. Reserva en un minuto.',
    about: 'Depilación láser médica en Santa Cruz. Cada visita empieza con una breve consulta, y cada cabina se limpia entre clientes.',
    phone: '+591 600 35789', email: '', address: 'Av. Alemana y 2do Anillo, Santa Cruz', cur: 'Bs', promos: [{ id: 1, name: 'Black Friday', name_en: 'Black Friday', starts: '2026-11-05', ends: '2026-11-29' }], waAlertTo: '+591 70000000', waCmb: [], booths: 3, cancelHours: 24, leadHours: 2, windowDays: 60,
    hours: { 0: null, 1: ['09:00', '19:00'], 2: ['09:00', '19:00'], 3: ['09:00', '19:00'], 4: ['09:00', '19:00'], 5: ['09:00', '19:00'], 6: ['09:00', '15:00'] }
  };
  const TREATS = [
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
  ];

  async function seed() {
    const now = Date.now(), db = { settings: { ...DEFAULTS }, treatments: [], users: [], bookings: [], blocks: [], pkgs: [], me: null, n: 100 };
    TREATS.forEach((t, i) => db.treatments.push({ id: i + 1, name: t[0], category: t[1], description: t[2], mins: t[3], buffer: t[4], price: t[5], max_parallel: t[6], name_en: t[7], category_en: t[8], description_en: t[9], sessions: +(t[0].match(/(\d+)\s*sesiones/i) || [0, 1])[1], active: 1, sort: i }));
    const mk = async (role, name, email, phone, pw, extra = {}) => { const salt = rid(); const u = { id: ++db.n, role, name, email, phone, notes: '', salt, password_hash: pw ? await hash(pw, salt) : null, must_change: 0, created_at: now - 864e5 * 20, last_login: null, ...extra }; db.users.push(u); return u; };
    await mk('admin', 'Administración', 'admin@depilaser.demo', '', 'demo1234');
    await mk('desk', 'Recepción', 'recepcion@depilaser.demo', '', 'demo1234');
    const c = [
      await mk('client', 'María López', 'maria@ejemplo.com', '+591 700 11111', 'demo1234', { notes: 'Piel tipo III. Prueba de parche realizada.' }),
      await mk('client', 'Lucía Mamani', 'lucia@ejemplo.com', '+591 711 22334', 'demo1234'),
      await mk('client', 'Sofía Quispe', 'sofia@ejemplo.com', '+591 722 00000', 'demo1234'),
      await mk('client', 'Valentina Rojas', null, '+591 733 45678', null),
      await mk('client', 'Camila Flores', 'camila@ejemplo.com', '+591 744 98765', 'demo1234'),
      await mk('client', 'Elena Choque', null, '+591 755 13579', null),
    ];
    // sample bookings on the next open days so the agenda looks lived-in
    let day = todayKey(), placed = 0;
    const plan = [[0, [1, 3], 540], [1, [7], 570], [2, [6], 600], [3, [10], 660], [4, [2, 1], 720], [5, [9], 900], [0, [4], 960], [2, [8], 1020]];
    for (let d = 1; d <= 6 && placed < plan.length; d++) {
      day = addDays(todayKey(), d); if (!db.settings.hours[dow(day)]) continue;
      for (let k = 0; k < 3 && placed < plan.length; k++, placed++) {
        const [ci, items, start] = plan[placed];
        try { book(db, c[ci].id, items.map(id => db.treatments.find(t => t.id === id)), day, start, '', 'staff', false); } catch (e) {}
      }
    }
    // Mock client Lucía (mobile 711 22334): Brazilian bikini package bought 3 months ago, 3 sessions done, the 4th booked.
    const lu = c[1], bk = db.treatments.find(t => t.name.startsWith('Bikini brasileño')), pk = { id: ++db.n, client_id: lu.id, treatment_id: bk.id, name: bk.name, total: 8, used: 0, price: bk.price, status: 'active', created_at: now - 864e5 * 90 };
    db.pkgs.push(pk);
    [-84, -56, -28].forEach((off, k) => { const day = addDays(todayKey(), off), end = 600 + ceilStep(bk.mins + bk.buffer);
      db.bookings.push({ id: ++db.n, client_id: lu.id, day, start: 600, end, status: 'done', notes: '', price: k ? 0 : bk.price, created_at: now + off * 864e5 - 864e5 * 7, created_by: 'client', items: [{ id: ++db.n, treatment_id: bk.id, name: bk.name, start: 600, end, price: k ? 0 : bk.price, package_id: pk.id, session_no: k + 1 }] }); });
    pk.used = 3;
    for (let d = 2; d <= 9; d++) { const day = addDays(todayKey(), d); if (!db.settings.hours[dow(day)]) continue; try { book(db, lu.id, [bk], day, 660, 'Cuarta sesión', 'client', false); break; } catch (e) {} }
    const lunch = addDays(todayKey(), 1); if (db.settings.hours[dow(lunch)]) db.blocks.push({ id: ++db.n, day: lunch, start: 780, end: 840, capacity: 2, reason: 'Almuerzo de Andrea (cabina 3)', kind: 'break', cabins: '[3]', by_name: 'Administración', created_at: Date.now() });
    save(db); return db;
  }

  // ---------- availability (same logic as server.js) ----------
  const hoursFor = (db, day) => { const h = db.settings.hours[dow(day)]; return h ? [mm(h[0]), mm(h[1])] : null; };
  function dayState(db, day) {
    const items = []; db.bookings.filter(b => b.day === day && b.status === 'booked').forEach(b => b.items.forEach(i => items.push({ tid: i.treatment_id, start: i.start, end: i.end, bid: b.id })));
    return { hours: hoursFor(db, day), booths: Math.max(1, +db.settings.booths || 1), blocks: db.blocks.filter(b => b.day === day && !b.removed_at).sort((a, b) => a.start - b.start), items };
  }
  const cabinsOf = b => b.cabins == null || b.cabins === '' ? null : b.cabins === 'all' ? 'all' : JSON.parse(b.cabins);
  const capAt = (st, t) => { // each blocked cabin takes one booth away (same as server.js)
    const off = new Set(); let c = st.booths;
    for (const b of st.blocks) if (t >= b.start && t < b.end) { const cab = cabinsOf(b); if (cab === 'all') return 0; if (cab) cab.forEach(n => n <= st.booths && off.add(n)); else c = Math.min(c, b.capacity); }
    return Math.max(0, Math.min(c, st.booths - off.size));
  };
  function plan(start, treats) { let t = start; return treats.map(tr => { const len = ceilStep(tr.mins + tr.buffer); const s = { tid: tr.id, name: tr.name, start: t, end: t + len, price: tr.price, max: tr.max_parallel, sessions: tr.sessions || 1 }; t += len; return s; }); }
  function fits(st, segs) {
    for (const s of segs) for (let t = s.start; t < s.end; t += STEP) {
      const over = st.items.filter(i => i.start < t + STEP && i.end > t);
      if (over.length + 1 > capAt(st, t)) return false;
      if (s.max > 0 && over.filter(i => i.tid === s.tid).length + 1 > s.max) return false;
    }
    return true;
  }
  function freeStarts(db, day, treats, admin) {
    const s = db.settings;
    if (!validDay(day) || !treats.length) return [];
    if (day < todayKey() || (!admin && day > addDays(todayKey(), s.windowDays))) return [];
    const st = dayState(db, day); if (!st.hours) return [];
    const total = plan(0, treats).at(-1).end, out = [];
    for (let n = st.hours[0]; n + total <= st.hours[1]; n += STEP) {
      if (minutesUntil(day, n) < (admin ? -(STEP - 1) : s.leadHours * 60)) continue;
      if (fits(st, plan(n, treats))) out.push(n);
    }
    return out;
  }
  // Promotions: their treatments are on sale only between the start and end dates.
  const promoState = (p, today = todayKey()) => p.starts && today < p.starts ? 'scheduled' : p.ends && today > p.ends ? 'ended' : 'active';
  const promosOf = db => Array.isArray(db.settings.promos) ? db.settings.promos : (db.settings.promos = db.settings.promo ? [{ id: 1, name: db.settings.promo, name_en: db.settings.promo_en || db.settings.promo, starts: '', ends: '' }] : []);
  const onSale = (db, t) => t.active && !promosOf(db).some(p => p.name === t.category && promoState(p) !== 'active');
  function treatsFrom(db, ids, hidden, clientId = 0) {
    if (!Array.isArray(ids) || !ids.length || ids.length > 8) throw bad('Choose between 1 and 8 treatments.');
    const own = new Set((db.pkgs || []).filter(p => p.client_id === clientId && p.status === 'active').map(p => p.treatment_id)); // remaining sessions stay bookable after the promotion
    return ids.map(id => { const t = db.treatments.find(x => x.id === +id && (hidden || onSale(db, x) || own.has(x.id))); if (!t) throw bad('A chosen treatment is no longer offered.'); return t; });
  }
  // ---- WhatsApp, simulated: builds the same messages server.js would send through Meta, but sends nothing.
  const WA = {
    alert: 'Nueva reserva: {{1}} reservó para el {{2}} a las {{3}} ({{4}}). Teléfono del cliente: {{5}}. Revisa la agenda en el sistema de Depilaser.',
    confirm: 'Hola {{1}}, tu cita en Depilaser está confirmada para el {{2}} a las {{3}}. Tratamientos: {{4}}. Te esperamos en {{5}}. Si necesitas cambiar tu cita, responde a este mensaje.',
    cancel: 'Cita cancelada: {{1}} canceló su cita del {{2}} a las {{3}}. El horario vuelve a estar disponible en la agenda.',
  };
  const waNorm = raw => { let d = String(raw || '').replace(/[^\d+]/g, ''); if (d.startsWith('+')) d = d.slice(1); else if (d.startsWith('00')) d = d.slice(2); else if (d.length <= 9) d = '591' + d.replace(/^0+/, ''); d = d.replace(/\D/g, ''); return d.length >= 10 && d.length <= 15 ? d : ''; };
  const waDate = day => new Intl.DateTimeFormat('es-BO', { weekday: 'long', day: 'numeric', month: 'long', timeZone: 'UTC' }).format(new Date(day + 'T12:00:00Z'));
  const waTime = m => `${pad(Math.floor(m / 60))}:${pad(m % 60)}`;
  function waSend(db, bookingId, kind, to, p) {
    db.wa = db.wa || []; const phone = waNorm(to), body = WA[kind].replace(/\{\{(\d)\}\}/g, (_, i) => p[i - 1] ?? '');
    const m = { id: ++db.n, booking_id: bookingId, kind, to_phone: phone || String(to || ''), template: { alert: 'nueva_reserva', confirm: 'confirmacion_cita', cancel: 'cita_cancelada' }[kind], body, status: phone ? 'simulated' : 'skipped', error: phone ? null : 'No valid phone number', created_at: Date.now() };
    db.wa.push(m); return m;
  }
  // CallMeBot: free text to the owner's own phone. The demo can't call it from the page, so each alert carries
  // the real CallMeBot link; opening it sends the message for real (it's the same request the server makes).
  const CMB = {
    alert: p => `*Nueva reserva · Depilaser*\nCliente: ${p[0]}\nFecha: ${p[1]}, ${p[2]}\nTratamientos: ${p[3]}\nTeléfono: ${p[4]}${p[5] ? `\nEscribirle: https://wa.me/${p[5]}` : ''}`,
    cancel: p => `*Cita cancelada · Depilaser*\n${p[0]} canceló su cita del ${p[1]} a las ${p[2]}. El horario vuelve a estar libre.`,
  };
  function cmbSend(db, bookingId, kind, r, p) {
    db.wa = db.wa || []; const phone = waNorm(r.phone), body = CMB[kind](p);
    const m = { id: ++db.n, booking_id: bookingId, kind, to_phone: phone, template: 'callmebot', body, status: 'simulated', created_at: Date.now(),
      link: `https://api.callmebot.com/whatsapp.php?phone=%2B${phone}&text=${encodeURIComponent(body)}&apikey=${encodeURIComponent(r.key)}` };
    db.wa.push(m); return m;
  }
  const cmbList = db => (db.settings.waCmb || []).filter(x => x && waNorm(x.phone) && x.key);
  function waBooked(db, b, confirm) {
    const u = db.users.find(x => x.id === b.client_id) || {}, list = b.items.map(i => i.name).join(', '), out = [];
    const cmb = cmbList(db), viaCmb = new Set(cmb.map(x => waNorm(x.phone)));
    for (const r of cmb) out.push(cmbSend(db, b.id, 'alert', r, [u.name, waDate(b.day), waTime(b.start), list, u.phone || '—', waNorm(u.phone)]));
    for (const to of String(db.settings.waAlertTo || '').split(',').map(x => x.trim()).filter(Boolean)) if (!viaCmb.has(waNorm(to))) out.push(waSend(db, b.id, 'alert', to, [u.name, waDate(b.day), waTime(b.start), list, u.phone || '—']));
    if (confirm) out.push(waSend(db, b.id, 'confirm', u.phone, [String(u.name || '').split(' ')[0], waDate(b.day), waTime(b.start), list, db.settings.address || db.settings.name]));
    return out;
  }

  function book(db, clientId, treats, day, start, notes, by, force) {
    const segs = plan(start, treats);
    if (!force && !freeStarts(db, day, treats, by !== 'client').includes(start)) throw bad('That time was just taken. Please pick another.', 409);
    const b = { id: ++db.n, client_id: clientId, day, start, end: segs.at(-1).end, status: 'booked', notes, price: 0, created_at: Date.now(), created_by: by, items: [] };
    db.bookings.push(b);
    for (const s of segs) {
      const it = { id: ++db.n, treatment_id: s.tid, name: s.name, start: s.start, end: s.end, price: s.price };
      if (s.sessions > 1) { // same package rules as server.js
        let p = openPackage(db, clientId, s.tid);
        if (!p) { p = { id: ++db.n, client_id: clientId, treatment_id: s.tid, name: s.name, total: s.sessions, used: 0, price: s.price, status: 'active', origin_booking: b.id, created_at: Date.now() }; db.pkgs.push(p); }
        else it.price = 0;
        it.session_no = p.used + pendingOf(db, p.id) + 1; it.package_id = p.id;
      }
      b.items.push(it); b.price += it.price;
    }
    return b.id;
  }
  // ---- packages
  const pendingOf = (db, pid) => db.bookings.filter(b => b.status === 'booked').reduce((n, b) => n + b.items.filter(i => i.package_id === pid).length, 0);
  const openPackage = (db, cid, tid) => (db.pkgs || (db.pkgs = [])).filter(p => p.client_id === cid && p.treatment_id === tid && p.status === 'active').find(p => p.used + pendingOf(db, p.id) < p.total);
  const pkgsOf = (db, cid) => (db.pkgs || []).filter(p => p.client_id === cid).sort((a, b) => (b.status === 'active') - (a.status === 'active') || b.id - a.id).map(p => ({ ...p, pending: pendingOf(db, p.id) }));
  const withPkg = (db, b) => ({ ...b, items: b.items.map(i => i.package_id ? { ...i, pkg_total: (db.pkgs || []).find(p => p.id === i.package_id)?.total } : i) });
  function setStatus(db, b, status) {
    if (!b || b.status === status) return; const was = b.status; b.status = status; const d = (status === 'done') - (was === 'done');
    for (const i of b.items.filter(i => i.package_id)) {
      const p = (db.pkgs || []).find(p => p.id === i.package_id); if (!p) continue;
      if (d && p.status !== 'cancelled') { p.used = Math.max(0, Math.min(p.total, p.used + d)); p.status = p.used >= p.total ? 'completed' : 'active'; }
      if (status === 'cancelled' && p.origin_booking === b.id && p.used === 0 && !pendingOf(db, p.id)) { db.pkgs = db.pkgs.filter(x => x !== p); db.bookings.forEach(x => x.items.forEach(it => { if (it.package_id === p.id) delete it.package_id; })); }
    }
  }
  const withClient = (db, b) => { const u = db.users.find(x => x.id === b.client_id) || {}; return { ...b, client_name: u.name, client_email: u.email, client_phone: u.phone }; };
  const sorted = list => list.sort((a, b) => a.day.localeCompare(b.day) || a.start - b.start);
  const pub = u => u && { id: u.id, role: u.role, name: u.name, email: u.email, phone: u.phone, wa_optin: u.wa_optin !== 0, must_change: !!u.must_change };
  const byPhone = (db, phone, except = 0) => { const k = waNorm(phone); return k ? db.users.filter(u => u.role === 'client' && u.id !== except && waNorm(u.phone) === k).sort((a, b) => !!b.password_hash - !!a.password_hash)[0] : null; };
  const clientsOnly = db => db.users.filter(u => u.role === 'client').sort((a, b) => a.name.localeCompare(b.name));

  // ---------- routes ----------
  async function handle(method, path, q, body) {
    let db = load(); if (!db) db = await seed();
    const me = db.users.find(u => u.id === db.me) || null;
    const staff = me && ['admin', 'desk'].includes(me.role), admin = me && me.role === 'admin';
    const need = lvl => { if (!me) throw bad('Please sign in.', 401); if (lvl === 'staff' && !staff) throw bad('Staff only.', 403); if (lvl === 'admin' && !admin) throw bad('Staff only.', 403); };
    const id = +(path.split('/')[2] || 0), id3 = +(path.split('/')[2] || 0);
    const done = r => { save(db); return r; };
    const ids = s => String(s || '').split(',').filter(Boolean).map(Number);
    const R = (m, re) => method === m && re.test(path);

    if (R('GET', /^config$/)) { const s = db.settings; return { settings: { name: s.name, tagline: s.tagline, about: s.about, phone: s.phone, email: s.email, address: s.address, cur: s.cur, hours: s.hours, cancelHours: s.cancelHours, leadHours: s.leadHours, windowDays: s.windowDays, promos: promosOf(db).filter(p => promoState(p) === 'active').map(({ name, name_en, ends }) => ({ name, name_en, ends })), today: todayKey(), wa: 'demo' }, treatments: db.treatments.filter(t => onSale(db, t)).sort((a, b) => a.sort - b.sort) }; }
    if (R('GET', /^me$/)) return { user: pub(me) };
    if (R('GET', /^availability$/)) return { slots: freeStarts(db, String(q.get('day')), treatsFrom(db, ids(q.get('items')), staff, me?.id), staff) };
    if (R('GET', /^calendar$/)) { const tr = treatsFrom(db, ids(q.get('items')), false, me?.id), out = {}; for (let i = 0; i < 21; i++) { const k = addDays(todayKey(), i); out[k] = freeStarts(db, k, tr, false).length; } return { counts: out }; }
    if (R('POST', /^register$/)) {
      const name = str(body.name, 100), email = str(body.email).toLowerCase() || null, phone = str(body.phone, 40), pw = String(body.password || '');
      if (str(body.website) || !(+body.ft >= 2500)) throw bad('Something went wrong. Please try again.');
      if (!name) throw bad('Enter your full name.'); if (!waNorm(phone)) throw bad('Enter a valid mobile number, e.g. 7123 4567.');
      if (email && !okEmail(email)) throw bad('That email doesn’t look right.'); if (pw.length < 8) throw bad('Use 8 or more characters for your password.');
      const same = byPhone(db, phone);
      if (same?.password_hash) throw bad('There’s already an account with this phone number. Sign in, or use “Forgot your password?”.', 409);
      if (same) throw bad('We already have a client record with this phone from an earlier visit. To protect your details, ask us at the front desk or on WhatsApp to activate your access.', 409);
      if (email && db.users.some(u => u.email === email)) throw bad('An account with that email already exists. Sign in instead, or ask us to set up your login.', 409);
      const salt = rid(), u = { id: ++db.n, role: 'client', name, email, phone, wa_optin: body.wa === false ? 0 : 1, notes: '', salt, password_hash: await hash(pw, salt), must_change: 0, created_at: Date.now(), last_login: Date.now() };
      db.users.push(u); db.me = u.id; return done({ user: pub(u) });
    }
    if (R('POST', /^login$/)) {
      const id = str(body.login ?? body.email).toLowerCase(), u = id.includes('@') ? db.users.find(x => x.email === id) : byPhone(db, id);
      if (!u || !u.password_hash || await hash(String(body.password || ''), u.salt) !== u.password_hash) throw bad('That phone or email and password don’t match.', 401);
      u.last_login = Date.now(); db.me = u.id; return done({ user: pub(u) });
    }
    // Forgotten password: the code would go by WhatsApp; the demo shows that message on the page instead.
    if (R('POST', /^password\/forgot$/)) {
      if (!waNorm(body.phone)) throw bad('Enter a valid mobile number, e.g. 7123 4567.');
      const u = byPhone(db, body.phone); if (!u) return { ok: true, waPreview: [] };
      const code = String(Math.floor(Math.random() * 1e6)).padStart(6, '0'); db.resets = db.resets || {}; db.resets[u.id] = { code, exp: Date.now() + 15 * 6e4, tries: 0 };
      db.wa = db.wa || []; const m = { id: ++db.n, kind: 'reset', to_phone: waNorm(u.phone), template: 'codigo_acceso', body: `*${code}* es tu código de verificación. Por tu seguridad, no lo compartas.`, status: 'simulated', created_at: Date.now() };
      db.wa.push(m); return done({ ok: true, waPreview: [{ kind: 'reset', to: m.to_phone, body: m.body }] });
    }
    if (R('POST', /^password\/reset$/)) {
      const u = byPhone(db, body.phone), r = u && (db.resets || {})[u.id], code = str(body.code, 10).replace(/\D/g, ''), pw = String(body.password || '');
      if (!r || r.exp < Date.now() || r.tries >= 5) throw bad('That code has expired. Ask for a new one.');
      if (r.code !== code) { r.tries++; save(db); throw bad('That code isn’t right. Check the WhatsApp message and try again.'); }
      if (pw.length < 8) throw bad('Use 8 or more characters for your password.');
      u.salt = rid(); u.password_hash = await hash(pw, u.salt); u.must_change = 0; delete db.resets[u.id]; db.me = u.id; return done({ user: pub(u) });
    }
    if (R('POST', /^logout$/)) { db.me = null; return done({ ok: true }); }

    if (R('GET', /^my\/bookings$/)) { need(); return { bookings: sorted(db.bookings.filter(b => b.client_id === me.id).map(b => withPkg(db, withClient(db, b)))) }; }
    if (R('GET', /^my\/packages$/)) { need(); return { packages: pkgsOf(db, me.id).map(p => ({ ...p, treatment: db.treatments.find(t => t.id === p.treatment_id) })) }; }
    if (R('POST', /^my\/bookings$/)) { need(); if (me.role !== 'client') throw bad('Staff accounts book from the schedule.'); const bid = book(db, me.id, treatsFrom(db, body.items, false, me.id), String(body.day), +body.start, str(body.notes, 1000), 'client', false); const sent = waBooked(db, db.bookings.find(x => x.id === bid), body.wa !== false); return done({ id: bid, wa: body.wa !== false && !!waNorm(me.phone), waPreview: sent.map(m => ({ kind: m.kind, to: m.to_phone, body: m.body, via: m.template, link: m.link })) }); }
    if (R('POST', /^my\/bookings\/\d+\/cancel$/)) {
      need(); const b = db.bookings.find(x => x.id === id3 && x.client_id === me.id && x.status === 'booked');
      if (!b) throw bad('That booking can’t be cancelled.');
      if (minutesUntil(b.day, b.start) < db.settings.cancelHours * 60) throw bad(`Online cancellation closes ${db.settings.cancelHours} hours before your visit. Please call us.`);
      setStatus(db, b, 'cancelled'); const u = me, p = [u.name, waDate(b.day), waTime(b.start)], cmb = cmbList(db), viaCmb = new Set(cmb.map(x => waNorm(x.phone))); cmb.forEach(r => cmbSend(db, b.id, 'cancel', r, p)); for (const to of String(db.settings.waAlertTo || '').split(',').map(x => x.trim()).filter(Boolean)) if (!viaCmb.has(waNorm(to))) waSend(db, b.id, 'cancel', to, p); return done({ ok: true });
    }
    if (R('PATCH', /^my\/profile$/)) {
      need(); const name = str(body.name, 100), phone = str(body.phone, 40), email = str(body.email).toLowerCase() || null, client = me.role === 'client'; if (!name) throw bad('Enter your name.');
      if (client && !waNorm(phone)) throw bad('Enter a valid mobile number, e.g. 7123 4567.');
      if (client && byPhone(db, phone, me.id)?.password_hash) throw bad('Another account already uses that phone number.');
      if (email && !okEmail(email)) throw bad('That email doesn’t look right.'); if (email && db.users.some(u => u.email === email && u.id !== me.id)) throw bad('Another account already uses that email.');
      if (!client && !email) throw bad('Staff accounts need an email to sign in.');
      Object.assign(me, { name, phone, email, wa_optin: body.wa === false ? 0 : 1 }); return done({ ok: true });
    }
    if (R('POST', /^my\/password$/)) {
      need(); if (!me.password_hash || await hash(String(body.current || ''), me.salt) !== me.password_hash) throw bad('Your current password is wrong.');
      if (String(body.next || '').length < 8) throw bad('Use 8 or more characters.');
      me.salt = rid(); me.password_hash = await hash(String(body.next), me.salt); me.must_change = 0; return done({ ok: true });
    }

    if (R('GET', /^admin\/day$/)) {
      need('staff'); const day = String(q.get('day')); if (!validDay(day)) throw bad('Pick a valid date.');
      const st = dayState(db, day), timeline = [];
      if (st.hours) for (let t = st.hours[0]; t < st.hours[1]; t += STEP) timeline.push({ t, used: st.items.filter(i => i.start < t + STEP && i.end > t).length, cap: capAt(st, t) });
      let bookings = sorted(db.bookings.filter(b => b.day === day).map(b => withPkg(db, withClient(db, b))));
      if (me.role === 'desk') bookings = bookings.map(({ client_email, ...b }) => b);
      return { day, hours: st.hours, booths: st.booths, blocks: st.blocks, timeline, bookings };
    }
    if (R('POST', /^admin\/bookings$/)) {
      need('staff'); if (!db.users.some(u => u.id === +body.client && u.role === 'client')) throw bad('Choose a client.');
      const day = String(body.day), start = +body.start; if (!validDay(day) || !(start >= 0 && start < 1440 && start % STEP === 0)) throw bad('Pick a valid time.');
      const bid = book(db, +body.client, treatsFrom(db, body.items, true), day, start, str(body.notes, 1000), admin ? 'staff' : 'desk', admin && !!body.force); waBooked(db, db.bookings.find(x => x.id === bid), !!body.wa); return done({ id: bid });
    }
    if (R('PATCH', /^admin\/bookings\/\d+$/)) { need('admin'); if (!['booked', 'done', 'no-show', 'cancelled'].includes(body.status)) throw bad('Unknown status.'); const b = db.bookings.find(x => x.id === id); setStatus(db, b, body.status); return done({ ok: true }); }

    if (R('GET', /^desk\/clients$/)) { need('staff'); return { clients: clientsOnly(db).map(u => ({ id: u.id, name: u.name, phone: u.phone })) }; }
    if (R('POST', /^desk\/clients$/)) {
      need('staff'); const name = str(body.name, 100), phone = str(body.phone, 40), email = str(body.email).toLowerCase() || null;
      if (!name) throw bad('Enter a name.'); if (!phone) throw bad('Add a phone number for the walk-in client.');
      if (email && db.users.some(u => u.email === email)) throw bad('A client with that email already exists.');
      const same = byPhone(db, phone); if (same) return { id: same.id, existing: same.name };
      const u = { id: ++db.n, role: 'client', name, email, phone, notes: '', salt: rid(), password_hash: null, must_change: 0, created_at: Date.now(), last_login: null }; db.users.push(u); return done({ id: u.id });
    }
    if (R('GET', /^admin\/staff$/)) { need('admin'); return { staff: db.users.filter(u => u.role !== 'client').sort((a, b) => a.role.localeCompare(b.role) || a.name.localeCompare(b.name)).map(u => ({ id: u.id, name: u.name, email: u.email, role: u.role, created_at: u.created_at, last_login: u.last_login, must_change: u.must_change })) }; }
    if (R('POST', /^admin\/staff$/)) {
      need('admin'); const name = str(body.name, 100), email = str(body.email).toLowerCase();
      if (!name || !okEmail(email)) throw bad('Enter a name and a valid email.'); if (db.users.some(u => u.email === email)) throw bad('That email is already in use.');
      const temp = tempPw(), salt = rid(), u = { id: ++db.n, role: 'desk', name, email, phone: '', notes: '', salt, password_hash: await hash(temp, salt), must_change: 1, created_at: Date.now(), last_login: null };
      db.users.push(u); return done({ id: u.id, temp });
    }
    if (R('POST', /^admin\/(staff|clients)\/\d+\/reset-password$/)) {
      need('admin'); const role = path.startsWith('admin/staff') ? 'desk' : 'client', u = db.users.find(x => x.id === id && x.role === role);
      if (!u) throw bad('That front desk account no longer exists.'); if (!u.email && !waNorm(u.phone)) throw bad('Add a mobile number or an email for this client first.');
      const temp = tempPw(); u.salt = rid(); u.password_hash = await hash(temp, u.salt); u.must_change = 1; return done({ temp });
    }
    if (R('DELETE', /^admin\/staff\/\d+$/)) { need('admin'); db.users = db.users.filter(u => !(u.id === id && u.role === 'desk')); return done({ ok: true }); }
    if (R('GET', /^admin\/clients$/)) { need('admin'); return { clients: clientsOnly(db).map(u => ({ id: u.id, name: u.name, email: u.email, phone: u.phone, notes: u.notes, created_at: u.created_at, last_login: u.last_login, must_change: u.must_change, has_password: u.password_hash ? 1 : 0, bookings: sorted(db.bookings.filter(b => b.client_id === u.id).map(b => withPkg(db, withClient(db, b)))), packages: pkgsOf(db, u.id) })) }; }
    if (R('POST', /^admin\/clients\/\d+\/packages$/)) { need('admin'); const t = db.treatments.find(x => x.id === +body.treatment_id); if (!t || !(t.sessions > 1)) throw bad('Choose a package treatment.'); if (!db.users.some(u => u.id === id && u.role === 'client')) throw bad('Choose a client.');
      const p = { id: ++db.n, client_id: id, treatment_id: t.id, name: t.name, total: t.sessions, used: Math.max(0, Math.min(t.sessions, Math.round(+body.used || 0))), price: t.price, status: 'active', created_at: Date.now() }; (db.pkgs = db.pkgs || []).push(p); return done({ id: p.id }); }
    if (R('PATCH', /^admin\/packages\/\d+$/)) { need('admin'); const p = (db.pkgs || []).find(x => x.id === id); if (!p) throw bad('That package no longer exists.'); if (body.status === 'cancelled') { p.status = 'cancelled'; return done({ ok: true }); }
      p.used = Math.max(0, Math.min(p.total, Math.round(+body.used))); p.status = p.used >= p.total ? 'completed' : 'active'; return done({ ok: true }); }
    if (R('POST', /^admin\/clients$/)) {
      need('admin'); const name = str(body.name, 100), email = str(body.email).toLowerCase() || null;
      if (!name) throw bad('Enter a name.'); if (email && !okEmail(email)) throw bad('That email doesn’t look right.'); if (email && db.users.some(u => u.email === email)) throw bad('A client with that email already exists.');
      const u = { id: ++db.n, role: 'client', name, email, phone: str(body.phone, 40), notes: str(body.notes, 4000), salt: rid(), password_hash: null, must_change: 0, created_at: Date.now(), last_login: null }; db.users.push(u); return done({ id: u.id });
    }
    if (R('PATCH', /^admin\/clients\/\d+$/)) {
      need('admin'); const u = db.users.find(x => x.id === id && x.role === 'client'), name = str(body.name, 100), email = str(body.email).toLowerCase() || null;
      if (!name) throw bad('Enter a name.'); if (email && !okEmail(email)) throw bad('That email doesn’t look right.'); if (email && db.users.some(x => x.email === email && x.id !== id)) throw bad('Another client uses that email.');
      if (u) Object.assign(u, { name, email, phone: str(body.phone, 40), notes: str(body.notes, 4000) }); return done({ ok: true });
    }
    if (R('DELETE', /^admin\/clients\/\d+$/)) { need('admin'); db.users = db.users.filter(u => !(u.id === id && u.role === 'client')); db.bookings = db.bookings.filter(b => b.client_id !== id); return done({ ok: true }); }
    if (R('GET', /^admin\/treatments$/)) { need('staff'); return { treatments: [...db.treatments].sort((a, b) => a.sort - b.sort || a.id - b.id) }; }
    if (R('POST', /^admin\/treatments$/) || R('PUT', /^admin\/treatments\/\d+$/)) {
      need('admin'); const t = { name: str(body.name, 80), category: str(body.category, 60) || 'Spa', description: str(body.description, 600), name_en: str(body.name_en, 80), category_en: str(body.category_en, 60), description_en: str(body.description_en, 600), mins: Math.round(+body.mins), buffer: Math.max(0, Math.round(+body.buffer || 0)), sessions: Math.max(1, Math.min(100, Math.round(+body.sessions || 1))), price: Math.max(0, +body.price || 0), max_parallel: Math.max(0, Math.round(+body.max_parallel || 0)), active: body.active === false ? 0 : 1, sort: Math.round(+body.sort || 0) };
      if (!t.name) throw bad('Name the treatment.'); if (!(t.mins >= 5 && t.mins <= 480) || t.buffer > 120) throw bad('Treatment time must be 5 to 480 minutes, clean-up up to 120.');
      if (method === 'POST') { const n = { id: ++db.n, ...t }; db.treatments.push(n); return done({ id: n.id }); }
      Object.assign(db.treatments.find(x => x.id === id) || {}, t); return done({ ok: true });
    }
    if (R('DELETE', /^admin\/treatments\/\d+$/)) { need('admin'); db.treatments = db.treatments.filter(t => t.id !== id); return done({ ok: true }); }
    if (R('GET', /^admin\/promos$/)) { need('admin'); return { today: todayKey(), promos: promosOf(db).map(p => ({ ...p, state: promoState(p), treatments: db.treatments.filter(t => t.category === p.name).length })) }; }
    if (R('POST', /^admin\/promos$/) || R('PUT', /^admin\/promos\/\d+$/)) {
      need('admin'); const list = promosOf(db), old = method === 'PUT' ? list.find(x => x.id === id) : null; if (method === 'PUT' && !old) throw bad('That promotion no longer exists.');
      const p = { name: str(body.name, 60), name_en: str(body.name_en, 60), starts: str(body.starts, 10), ends: str(body.ends, 10) };
      if (!p.name) throw bad('Name the promotion.'); if (list.some(o => o !== old && o.name.toLowerCase() === p.name.toLowerCase())) throw bad('There’s already a promotion with that name.');
      if ((p.starts && !validDay(p.starts)) || (p.ends && !validDay(p.ends))) throw bad('Pick valid dates.'); if (p.starts && p.ends && p.ends < p.starts) throw bad('The end date is before the start date.');
      if (old) { if (p.name !== old.name) db.treatments.forEach(t => { if (t.category === old.name) t.category = p.name; }); Object.assign(old, p); }
      else { p.id = Math.max(0, ...list.map(x => x.id)) + 1; list.push(p); }
      return done({ ok: true, id: old ? old.id : p.id });
    }
    if (R('DELETE', /^admin\/promos\/\d+$/)) { need('admin'); const list = promosOf(db), old = list.find(x => x.id === id); if (old) { if (db.treatments.some(t => t.category === old.name)) throw bad('Move or delete this promotion’s treatments first.'); db.settings.promos = list.filter(x => x !== old); } return done({ ok: true }); }
    if (R('GET', /^admin\/whatsapp$/)) { need('admin'); const k = cmbList(db)[0]; return { status: { connected: false, demo: true, mode: 'demo', cmb: k ? { phone: k.phone, keyEnd: String(k.key).slice(-2) } : null }, alertTo: db.settings.waAlertTo || '', log: [...(db.wa || [])].reverse().slice(0, 100), texts: WA }; }
    if (R('PUT', /^admin\/whatsapp$/)) {
      need('admin'); const list = String(body.alertTo || '').split(/[,;\n]/).map(x => x.trim()).filter(Boolean);
      if ('alertTo' in body) { if (list.length > 5) throw bad('Use up to 5 phone numbers.'); const badOne = list.find(x => !waNorm(x)); if (badOne) throw bad(`“${badOne}” doesn’t look like a phone number.`); db.settings.waAlertTo = list.join(', '); }
      if ('cmbPhone' in body) { const phone = str(body.cmbPhone, 40), key = str(body.cmbKey, 40) || (db.settings.waCmb || [])[0]?.key || '';
        if (phone && !waNorm(phone)) throw bad(`“${phone}” doesn’t look like a phone number.`); if (phone && !key) throw bad('Enter the API key CallMeBot sent to that phone.');
        db.settings.waCmb = phone ? [{ phone, key }] : []; }
      return done({ ok: true });
    }
    if (R('POST', /^admin\/whatsapp\/test$/) && body.via === 'callmebot') { need('admin'); const r = cmbList(db)[0]; if (!r) throw bad('Save a CallMeBot phone and key first.'); cmbSend(db, null, 'alert', r, ['Cliente de prueba', waDate(todayKey()), '10:00', 'Mensaje de prueba', '+' + waNorm(r.phone), waNorm(r.phone)]); return done({ ok: true }); }
    if (R('POST', /^admin\/whatsapp\/test$/)) { need('admin'); const to = str(body.to, 40) || String(db.settings.waAlertTo || '').split(',')[0]; if (!waNorm(to)) throw bad('Add a phone number to send the test to.'); waSend(db, null, 'alert', to, ['Cliente de prueba', waDate(todayKey()), '10:00', 'Mensaje de prueba', '+' + waNorm(to)]); return done({ ok: true }); }
    if (R('POST', /^admin\/whatsapp\/\d+\/reply$/)) { need('admin'); const m = (db.wa || []).find(x => x.id === id && x.kind === 'confirm'); if (!m) throw bad('Message not found.'); const u = db.users.find(x => waNorm(x.phone) === m.to_phone); db.wa.push({ id: ++db.n, kind: 'reply', to_phone: m.to_phone, body: (u ? u.name.split(' ')[0] + ': ' : '') + '¡Gracias! ¿Puedo llegar 10 minutos antes?', status: 'received', created_at: Date.now() }); return done({ ok: true }); }
    if (R('GET', /^admin\/settings$/)) { need('admin'); return { settings: db.settings, blocks: db.blocks.filter(b => b.day >= todayKey() && !b.removed_at).sort((a, b) => a.day.localeCompare(b.day) || a.start - b.start) }; }
    if (R('PUT', /^admin\/settings$/)) {
      need('admin'); const s = db.settings, b = body;
      for (const k of ['name', 'tagline', 'phone', 'email', 'address', 'cur']) if (k in b) s[k] = str(b[k], 200);
      if ('about' in b) s.about = str(b.about, 1500);
      for (const [k, lo, hi] of [['booths', 1, 50], ['cancelHours', 0, 168], ['leadHours', 0, 72], ['windowDays', 1, 365]]) if (k in b) { const n = Math.round(+b[k]); if (!(n >= lo && n <= hi)) throw bad(`${k} must be between ${lo} and ${hi}.`); s[k] = n; }
      if (b.hours) { const h = {}; for (let d = 0; d < 7; d++) { const v = b.hours[d]; if (!v) { h[d] = null; continue; } if (!/^\d\d:\d\d$/.test(v[0]) || !/^\d\d:\d\d$/.test(v[1]) || mm(v[0]) >= mm(v[1]) || mm(v[0]) % STEP || mm(v[1]) % STEP) throw bad('Opening hours must be on the quarter hour, and closing after opening.'); h[d] = [v[0], v[1]]; } s.hours = h; }
      if (!s.name) s.name = DEFAULTS.name; return done({ ok: true });
    }
    if (R('POST', /^admin\/blocks$/)) {
      need('staff'); const desk = me.role === 'desk'; const day = String(body.day), start = +body.start, end = +body.end, booths = Math.max(1, +db.settings.booths || 1);
      if (!validDay(day)) throw bad('Pick a date.'); if (desk && day < todayKey()) throw bad('Pick today or a later date.'); if (!(start >= 0 && end <= 1440 && start < end) || start % STEP || end % STEP) throw bad('Pick a start and end time on the quarter hour.');
      const cabins = body.cabins === 'all' ? 'all' : [...new Set((Array.isArray(body.cabins) ? body.cabins : []).map(Number))].filter(n => Number.isInteger(n) && n >= 1 && n <= booths).sort((x, y) => x - y);
      if (cabins !== 'all' && !cabins.length) throw bad('Choose which cabins to block.');
      if (!['staff', 'equipment', 'maintenance', 'training', 'break', 'holiday', 'other'].includes(body.kind)) throw bad('Choose the reason for the block.');
      const note = str(body.reason, 300); if (desk && note.length < 3) throw bad('Write a note explaining the block. It’s required.'); if (desk && +body.repeatDays > 1) throw bad('The front desk blocks one day at a time.');
      const all = cabins === 'all' || cabins.length >= booths, n = Math.min(Math.max(1, Math.round(+body.repeatDays || 1)), 366);
      for (let i = 0; i < n; i++) db.blocks.push({ id: ++db.n, day: addDays(day, i), start, end, capacity: all ? 0 : booths - cabins.length, reason: note, kind: body.kind, cabins: all ? 'all' : JSON.stringify(cabins), by_name: me.name, created_at: Date.now(), by_user: me.id, by_role: me.role });
      const clash = [];
      for (let i = 0; i < n; i++) { const d = addDays(day, i), st = dayState(db, d); for (let t = start; t < end; t += STEP) { const over = st.items.filter(x => x.start < t + STEP && x.end > t); if (over.length > capAt(st, t)) over.forEach(x => { if (!clash.includes(x.bid)) clash.push(x.bid); }); } }
      return done({ ok: true, clashes: clash.map(id => { const b = db.bookings.find(x => x.id === id), u = db.users.find(x => x.id === b.client_id) || {}; return { day: b.day, start: b.start, name: u.name }; }) });
    }
    if (R('DELETE', /^admin\/blocks\/\d+$/)) { need('staff'); const b = db.blocks.find(x => x.id === id && !x.removed_at); if (b) { if (me.role === 'desk' && b.by_user !== me.id) throw bad('Only the admin can remove a block made by someone else.', 403); b.removed_at = Date.now(); b.removed_by = me.name; } return done({ ok: true }); }
    if (R('GET', /^admin\/blocks\/history$/)) { need('admin'); const a = addDays(todayKey(), -30), z = addDays(todayKey(), 60); return { blocks: db.blocks.filter(b => b.day >= a && b.day <= z).sort((x, y) => (y.removed_at || y.created_at || 0) - (x.removed_at || x.created_at || 0)).slice(0, 200) }; }
    throw bad('Something went wrong.', 404);
  }

  const realFetch = window.fetch.bind(window);
  window.fetch = async (input, init = {}) => {
    const url = typeof input === 'string' ? input : input.url;
    if (!url.startsWith('/api/')) return realFetch(input, init);
    const u = new URL(url, location.origin), path = u.pathname.slice(5), method = (init.method || 'GET').toUpperCase();
    let body = {}; try { body = init.body ? JSON.parse(init.body) : {}; } catch (e) {}
    const ct = new Headers(init.headers || {}).get('Content-Type') || '';
    if (method !== 'GET' && !ct.includes('application/json')) return new Response(JSON.stringify({ error: 'Send JSON.' }), { status: 415, headers: { 'Content-Type': 'application/json' } }); // same rule as server.js
    await new Promise(r => setTimeout(r, 120));   // feel like a real network round trip
    try { return new Response(JSON.stringify(await handle(method, path, u.searchParams, body)), { status: 200, headers: { 'Content-Type': 'application/json' } }); }
    catch (e) { return new Response(JSON.stringify({ error: e.status ? e.message : 'Something went wrong.' }), { status: e.status || 500, headers: { 'Content-Type': 'application/json' } }); }
  };

  // small "demo" chip with a reset button
  addEventListener('DOMContentLoaded', () => {
    const chip = document.createElement('div');
    chip.className = 'demo-chip'; chip.setAttribute('role', 'region'); chip.setAttribute('aria-label', 'Demo');
    chip.innerHTML = '<span>Demo · datos de ejemplo, guardados solo en este dispositivo.</span><span>Cliente de prueba: celular <b>711 22334</b> · Administración: <b>admin@depilaser.demo</b> · Recepción: <b>recepcion@depilaser.demo</b> · contraseña <b>demo1234</b></span><button type="button" class="sm">Reiniciar demo</button>';
    chip.querySelector('button').addEventListener('click', () => { try { localStorage.removeItem(KEY); sessionStorage.clear(); } catch (e) {} mem = null; location.hash = '#home'; location.reload(); });
    document.querySelector('footer .wrap')?.appendChild(chip);
  });
})();
