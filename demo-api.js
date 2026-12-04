/* DEMO ONLY: a stand-in for server.js that runs inside the browser so the site can be tried from a link.
   Same rules (15-min grid, booths, machine limits, blocks, Sundays closed, roles), same messages.
   Data lives in this browser's localStorage; nothing is sent anywhere. The real site uses server.js. */
(function () {
  'use strict';
  const KEY = 'depilaser-demo-v25', STEP = 15;
  let mem = null;
  const load = () => { try { return JSON.parse(localStorage.getItem(KEY)); } catch (e) { return mem; } };
  let full = false; const save = db => { mem = db; full = false; try { localStorage.setItem(KEY, JSON.stringify(db)); } catch (e) { full = true; } };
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
    phone: '+591 600 35789', email: '', address: 'Av. Alemana y 2do Anillo, Santa Cruz', cur: 'Bs', promos: [{ id: 1, name: 'Black Friday', name_en: 'Black Friday', starts: '2026-11-05', ends: new Date(Date.now() + 30 * 864e5).toISOString().slice(0, 10) }] /* demo: the offer stays open so packages can be booked and paid */, waAlertTo: '+591 70000000', waCmb: [], booths: 3, cancelHours: 48, leadHours: 2, windowDays: 60,
    rewards: { per10: 1, classes: [{ key: 'pearl', min: 0, mult: 1 }, { key: 'gold', min: 700, mult: 1.1 }, { key: 'platinum', min: 2500, mult: 1.25 }, { key: 'diamond', min: 4500, mult: 1.5 }] },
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

  const REWARDS = [ // name, English name, description, English description, points, class needed, times a year (0 = no limit)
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
  ];
  async function seed() {
    const now = Date.now(), db = { settings: { ...DEFAULTS }, treatments: [], users: [], bookings: [], blocks: [], pkgs: [], points: [], rewards: [], slides: [], me: null, n: 100 };
    [ // the three built-in banners, as on a fresh server
      ['img/slides/ofertas.svg', 'Fondo dorado con destellos', 'Gold background with sparkles', 'Black Friday en Depilaser', 'Black Friday at Depilaser', 'Paquetes de depilación láser a precio especial, por tiempo limitado.', 'Laser hair removal packages at a special price, for a limited time.', 'Ver ofertas', 'See offers', '#treatments'],
      ['img/slides/club.svg', 'Tarjeta de miembro dorada', 'Gold member card', 'Únete a Club Depilaser', 'Join Club Depilaser', 'Gana puntos en cada visita y cámbialos por sesiones extra y más.', 'Earn points on every visit and swap them for extra sessions and more.', 'Únete gratis', 'Join free', '#club'],
      ['img/slides/reserva.svg', 'Calendario con un horario marcado', 'Calendar with a time marked', 'Reserva en línea en un minuto', 'Book online in a minute', 'Elige tus zonas y un horario libre. Te confirmamos al instante.', 'Choose your areas and a free time. Confirmed instantly.', 'Reservar', 'Book now', '#book'],
    ].forEach((r, i) => db.slides.push({ id: ++db.n, image: r[0], alt: r[1], alt_en: r[2], title: r[3], title_en: r[4], text: r[5], text_en: r[6], button: r[7], button_en: r[8], link: r[9], overlay: true, focus: 'right', starts: null, ends: null, active: true, sort: i }));
    REWARDS.forEach((r, i) => db.rewards.push({ id: ++db.n, name: r[0], name_en: r[1], description: r[2], description_en: r[3], points: r[4], min_class: r[5], per_year: r[6], active: r[2] === 'Solo con membresía.' ? 0 : 1, sort: i })); // member-only rewards wait for memberships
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
    pk.used = 3; pk.origin_booking = db.bookings.find(b => b.client_id === lu.id && b.price > 0).id; // paid on its first visit, like a package booked online
    const adm = db.users.find(u => u.role === 'admin'), rec = db.users.find(u => u.role === 'desk'), at = d => now + d * 864e5;
    // Lucía: points for paying her package on the first visit, and one small reward redeemed at the front desk.
    db.points.push({ id: ++db.n, client_id: lu.id, delta: 75, kind: 'visit', label: bk.name, booking_id: db.bookings.find(b => b.client_id === lu.id && b.price > 0).id, by_user: adm.id, by_name: adm.name, by_role: 'admin', created_at: at(-84) });
    db.points.push({ id: ++db.n, client_id: lu.id, delta: 25, kind: 'adjust', label: 'Points added', note: 'Bono de bienvenida por crear su cuenta', by_user: adm.id, by_name: adm.name, by_role: 'admin', created_at: at(-80) });
    // María: two packages sold at the clinic (Bs 2.950 in the last year: Platinum), one reward already redeemed.
    const ma = c[0], t30 = db.treatments.find(t => t.name.startsWith('30 sesiones')), tf = db.treatments.find(t => t.name.startsWith('Rostro ·')), tl = db.treatments.find(t => t.name.startsWith('Piernas ·'));
    [[t30, -150], [tf, -60], [tl, -20]].forEach(([t, d], k) => { const p = { id: ++db.n, client_id: ma.id, treatment_id: t.id, name: t.name, total: t.sessions, used: k ? 1 : 6, price: t.price, status: 'active', created_at: at(d) }; db.pkgs.push(p);
      db.points.push({ id: ++db.n, client_id: ma.id, delta: Math.floor(t.price / 10), kind: 'package', label: t.name, package_id: p.id, by_user: adm.id, by_name: adm.name, by_role: 'admin', created_at: at(d) }); });
    // Sofía: Diamond a year ago; an old package has just left her 12-month window, so she's Platinum by spend
    // but keeps Diamond for 3 more months (the softer step down).
    c[2].card_code = '7Q4MK2XP'; // the number in the design mockup
    const so = c[2], t20 = db.treatments.find(t => t.name.startsWith('20 sesiones'));
    [[t30, -385, 1], [tl, -385, 1], [t20, -200, 1], [t30, -100, 1.25]].forEach(([t, d, m]) => { const p = { id: ++db.n, client_id: so.id, treatment_id: t.id, name: t.name, total: t.sessions, used: Math.min(t.sessions, 4), price: t.price, status: 'active', created_at: at(d) }; db.pkgs.push(p);
      db.points.push({ id: ++db.n, client_id: so.id, delta: Math.floor(t.price / 10 * m), kind: 'package', label: t.name, package_id: p.id, by_user: adm.id, by_name: adm.name, by_role: 'admin', created_at: at(d) }); });
    const kit = db.rewards.find(r => r.points === 150);
    db.points.push({ id: ++db.n, client_id: ma.id, delta: -kit.points, kind: 'redeem', label: kit.name, note: 'Control antes de su próxima sesión', reward_id: kit.id, by_user: rec.id, by_name: rec.name, by_role: 'desk', created_at: at(-12) });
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
    pending: '*Reserva recibida · pendiente de pago*\nHola {{1}}, apartamos tu horario del {{2}} a las {{3}} ({{4}}). Para confirmarlo, paga *{{5}}* hasta el {{6}} con el QR de Depilaser y envíanos el comprobante por aquí.',
    paid: '*¡Tu cita está confirmada!*\nHola {{1}}, recibimos tu pago de {{2}}. Te esperamos el {{3}} a las {{4}}. Puedes cancelar hasta 48 horas antes.',
    paidAlert: 'Pago registrado: {{1}} · {{2}} por {{3}}. Verificado por {{4}}. Cita del {{5}} a las {{6}} confirmada.',
    released: 'Reserva liberada: {{1}} no pagó a tiempo su cita del {{2}} a las {{3}}. El horario volvió a la agenda.',
  };
  const waNorm = raw => { let d = String(raw || '').replace(/[^\d+]/g, ''); if (d.startsWith('+')) d = d.slice(1); else if (d.startsWith('00')) d = d.slice(2); else if (d.length <= 9) d = '591' + d.replace(/^0+/, ''); d = d.replace(/\D/g, ''); return d.length >= 10 && d.length <= 15 ? d : ''; };
const signupCode = (db, phone) => { const d = String(phone).replace(/\D/g, ''); db.wa = db.wa || []; const m = { id: ++db.n, kind: 'reset', to_phone: waNorm(phone), template: 'codigo_acceso', body: '*0000* es tu código de verificación. Por tu seguridad, no lo compartas.', status: 'simulated', created_at: Date.now() }; db.wa.push(m); return { verify: true, phone, to: '•••• ' + d.slice(-4), minutes: 10, demoCode: '0000', waPreview: [{ kind: 'reset', to: m.to_phone, body: m.body }] }; };
  const waDate = day => new Intl.DateTimeFormat('es-BO', { weekday: 'long', day: 'numeric', month: 'long', timeZone: 'UTC' }).format(new Date(day + 'T12:00:00Z'));
  const waTime = m => `${pad(Math.floor(m / 60))}:${pad(m % 60)}`;
  function waSend(db, bookingId, kind, to, p) {
    db.wa = db.wa || []; const phone = waNorm(to), body = WA[kind].replace(/\{\{(\d)\}\}/g, (_, i) => p[i - 1] ?? '');
    const m = { id: ++db.n, booking_id: bookingId, kind, to_phone: phone || String(to || ''), template: { alert: 'nueva_reserva', confirm: 'confirmacion_cita', cancel: 'cita_cancelada', pending: 'reserva_pendiente', paid: 'cita_pagada', paidAlert: 'pago_registrado', released: 'reserva_liberada' }[kind], body, status: phone ? 'simulated' : 'skipped', error: phone ? null : 'No valid phone number', created_at: Date.now() };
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
    if (b.pay_status === 'pending') out.push(waSend(db, b.id, 'pending', u.phone, [String(u.name || '').split(' ')[0], waDate(b.day), waTime(b.start), list, 'Bs ' + b.price, waDate(new Date(b.pay_due).toISOString().slice(0, 10)) + ' a las ' + waTime(new Date(b.pay_due).getHours() * 60 + new Date(b.pay_due).getMinutes())]));
    else if (confirm) out.push(waSend(db, b.id, 'confirm', u.phone, [String(u.name || '').split(' ')[0], waDate(b.day), waTime(b.start), list, db.settings.address || db.settings.name]));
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
    if (by === 'client' && b.price > 0) { b.pay_status = 'pending'; b.pay_due = payDue(b.created_at, day, start); }
    return b.id;
  }
  // Payment deadline (demo of the planned flow): 24 h after booking or 48 h before the visit, whichever is first; visits less than 48 h away get 2 hours.
  function payDue(created, day, start) { const visit = new Date(day + 'T00:00').getTime() + start * 6e4, cut = visit - 48 * 36e5; return cut - created < 2 * 36e5 ? created + 2 * 36e5 : Math.min(created + 24 * 36e5, cut); }
  function releaseUnpaid(db) { const now = Date.now(); let n = 0; for (const b of db.bookings) if (b.status === 'booked' && b.pay_status === 'pending' && b.pay_due < now) { b.status = 'cancelled'; b.pay_status = 'released'; n++; const u = db.users.find(x => x.id === b.client_id) || {}; for (const to of String(db.settings.waAlertTo || '').split(',').map(x => x.trim()).filter(Boolean)) waSend(db, b.id, 'released', to, [u.name, waDate(b.day), waTime(b.start)]); } if (n) save(db); }
  // ---- packages
  const pendingOf = (db, pid) => db.bookings.filter(b => b.status === 'booked').reduce((n, b) => n + b.items.filter(i => i.package_id === pid).length, 0);
  const openPackage = (db, cid, tid) => (db.pkgs || (db.pkgs = [])).filter(p => p.client_id === cid && p.treatment_id === tid && p.status === 'active').find(p => p.used + pendingOf(db, p.id) < p.total);
  const pkgsOf = (db, cid) => (db.pkgs || []).filter(p => p.client_id === cid).sort((a, b) => (b.status === 'active') - (a.status === 'active') || b.id - a.id).map(p => ({ ...p, pending: pendingOf(db, p.id) }));
  const withPkg = (db, b) => ({ ...b, items: b.items.map(i => i.package_id ? { ...i, pkg_total: (db.pkgs || []).find(p => p.id === i.package_id)?.total } : i) });
  function setStatus(db, b, status, by) {
    if (!b || b.status === status) return; const was = b.status;
    if (status === 'done') visitPts(db, b, by); else if (was === 'done') reverseFor(db, 'booking_id', b.id, by, 'Visit marked as not done');
    b.status = status; const d = (status === 'done') - (was === 'done');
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

  // ---- rewards (same rules as server.js): a ledger of point movements, never edited; mistakes are undone with a reversing row
  const tierOrder = r => ({ gold: 1, platinum: 2, diamond: 3 }[r.min_class] || 0); // everyone, then Platinum, then Diamond
  const rwRules = db => { const r = db.settings.rewards || DEFAULTS.rewards; return { per10: +r.per10 || 0, classes: [...r.classes].sort((a, b) => a.min - b.min) }; };
  const balanceOf = (db, cid) => (db.points || []).filter(p => p.client_id === cid).reduce((a, p) => a + p.delta, 0);
  // A class comes from 12 months of spending; a class reached in the last 3 months is kept until 3 months after that.
  const GRACE_DAYS = 90;
  function paymentsOf(db, cid, except = 0) {
    const from = addDays(todayKey(), -365 - GRACE_DAYS), cut = Date.now() - (365 + GRACE_DAYS + 1) * 864e5;
    const today = todayKey(); // a visit marked done ahead of its date counts as paid today
    return [...db.bookings.filter(b => b.client_id === cid && b.status === 'done' && b.price > 0 && b.day >= from && b.id !== except).map(b => ({ day: b.day > today ? today : b.day, price: +b.price })),
      ...(db.pkgs || []).filter(p => p.client_id === cid && !p.origin_booking && p.status !== 'cancelled' && p.price > 0 && p.created_at >= cut).map(p => ({ day: keyOf(new Date(p.created_at)), price: +p.price }))];
  }
  const classFor = (db, spend) => { const cl = rwRules(db).classes; return cl.filter(c => spend >= c.min).at(-1) || cl[0]; };
  const classRank = (db, key) => Math.max(0, rwRules(db).classes.findIndex(c => c.key === key));
  function standing(db, cid, except = 0) {
    const today = todayKey(), pays = paymentsOf(db, cid, except);
    const spendAt = t => { const from = addDays(t, -365); return pays.reduce((a, p) => a + (p.day >= from && p.day <= t ? p.price : 0), 0); };
    const spend = spendAt(today), earnedCls = classFor(db, spend), since = addDays(today, -GRACE_DAYS);
    let cls = earnedCls, until = null;
    for (const t of pays.map(p => addDays(p.day, 365)).filter(t => t >= since && t < today)) {
      const c = classFor(db, spendAt(t)), r = classRank(db, c.key);
      if (r > classRank(db, cls.key) || (r === classRank(db, cls.key) && r > classRank(db, earnedCls.key) && t > until)) { cls = c; until = t; }
    }
    return { spend, class: cls, earned: earnedCls, keptUntil: cls.key !== earnedCls.key ? addDays(until, GRACE_DAYS) : null };
  }
  const spendOf = (db, cid, except = 0) => standing(db, cid, except).spend;
  function ptsSummary(db, cid) { const rs = rwRules(db), st = standing(db, cid), nx = rs.classes.find(c => c.min > st.spend); return { balance: balanceOf(db, cid), spend: st.spend, class: st.class, earnedClass: st.earned, keptUntil: st.keptUntil, graceDays: GRACE_DAYS, next: nx ? { ...nx, remaining: nx.min - st.spend } : null, per10: rs.per10, classes: rs.classes }; }
  const isRev = (db, id) => (db.points || []).some(r => r.reverses === id);
  const histOf = (db, cid, n = 100) => (db.points || []).filter(p => p.client_id === cid).sort((a, b) => b.id - a.id).slice(0, n).map(p => ({ ...p, reversed: isRev(db, p.id) ? 1 : null }));
  const addPts = (db, cid, delta, kind, f = {}) => { const r = { id: ++db.n, client_id: cid, delta, kind, label: f.label || '', note: f.note || '', booking_id: f.booking_id ?? null, package_id: f.package_id ?? null, reward_id: f.reward_id ?? null, reverses: f.reverses ?? null, by_user: f.by?.id ?? null, by_name: f.by?.name || '', by_role: f.by?.role || '', created_at: Date.now() }; (db.points = db.points || []).push(r); return r.id; };
  const earned = (db, cid, amount, except) => Math.floor((amount / 10) * rwRules(db).per10 * standing(db, cid, except).class.mult);
  function visitPts(db, b, by) {
    if (!(b.price > 0) || (db.points || []).some(p => p.booking_id === b.id && p.kind === 'visit' && !isRev(db, p.id))) return;
    const n = earned(db, b.client_id, b.price, b.id); if (n > 0) addPts(db, b.client_id, n, 'visit', { label: b.items.map(i => i.name).join(', '), booking_id: b.id, by });
  }
  function reverseFor(db, col, id, by, note) {
    for (const r of (db.points || []).filter(p => p[col] === id && ['visit', 'package'].includes(p.kind) && !p.reverses && !isRev(db, p.id)))
      addPts(db, r.client_id, -r.delta, 'reversal', { label: r.label, note, booking_id: r.booking_id, package_id: r.package_id, reverses: r.id, by });
  }
  const byOf = u => u && { id: u.id, name: u.name, role: u.role };
  // Club card numbers (same rules as server.js): 8 characters, no 0/O, 1/I/L.
  const CARD_ABC = '23456789ABCDEFGHJKMNPQRSTUVWXYZ';
  function newCard(db, u) { let c; do { c = Array.from(crypto.getRandomValues(new Uint8Array(8)), b => CARD_ABC[b % CARD_ABC.length]).join(''); } while (db.users.some(x => x.card_code === c)); u.card_code = c; return c; }
  const cardOf = (db, u) => u.card_code || newCard(db, u);
  const cardFrom = raw => { const m = /([2-9A-HJ-NP-Z]{4})[\s-]?([2-9A-HJ-NP-Z]{4})\s*$/i.exec(String(raw || '').trim()); return m ? (m[1] + m[2]).toUpperCase() : null; };
  const activeRewards = db => (db.rewards || []).filter(r => r.active).sort((a, b) => tierOrder(a) - tierOrder(b) || a.points - b.points || a.sort - b.sort).map(r => ({ ...r, active: !!r.active, min_class: r.min_class || 'pearl', per_year: r.per_year || 0 }));
  const takenThisYear = (db, cid, rid) => (db.points || []).filter(p => p.client_id === cid && p.reward_id === rid && p.kind === 'redeem' && p.created_at >= Date.now() - 365 * 864e5 && !isRev(db, p.id)).length;
  const rewardsFor = (db, cid) => { const rank = classRank(db, standing(db, cid).class.key); return activeRewards(db).map(r => ({ ...r, unlocked: rank >= classRank(db, r.min_class), left: r.per_year ? Math.max(0, r.per_year - takenThisYear(db, cid, r.id)) : null })); };

  // ---- home page slideshow (same rules as server.js; uploaded pictures are kept in this browser as data URLs)
  const slideState = (sl, today = todayKey()) => !sl.active ? 'hidden' : sl.starts && today < sl.starts ? 'scheduled' : sl.ends && today > sl.ends ? 'ended' : 'live';
  const liveSlides = db => [...(db.slides || [])].sort((a, b) => a.sort - b.sort || a.id - b.id).filter(sl => slideState(sl) === 'live').map(({ active, sort, starts, ends, ...sl }) => sl);
  function slideBody(b) {
    const img = String(b.image || ''), link = str(b.link, 300);
    if (!/^(data:image\/(jpeg|png|webp);base64,[A-Za-z0-9+/=]+|img\/slides\/[a-z0-9-]+\.svg)$/.test(img)) throw bad('Choose an image for the slide.');
    if (!(['', '#home', '#treatments', '#club', '#book', '#account'].includes(link) || /^https:\/\/[^\s"'<>]+$/.test(link))) throw bad('The link must be a page of the site or a web address starting with https://.');
    const day = v => { const d = str(v, 10); if (d && !validDay(d)) throw bad('Pick a valid date.'); return d || null; };
    const r = { image: img, alt: str(b.alt, 200), alt_en: str(b.alt_en, 200), title: str(b.title, 80), title_en: str(b.title_en, 80), text: str(b.text, 200), text_en: str(b.text_en, 200), button: str(b.button, 30), button_en: str(b.button_en, 30), link, overlay: b.overlay !== false, focus: ['left', 'center', 'right'].includes(b.focus) ? b.focus : 'center', starts: day(b.starts), ends: day(b.ends), active: b.active !== false };
    if (!r.alt) throw bad('Describe the image in a few words. People who can’t see it hear this description.');
    if (r.starts && r.ends && r.ends < r.starts) throw bad('The end date must be on or after the start date.');
    if (r.button && !r.link) throw bad('Choose where the button goes, or leave the button text empty.');
    return r;
  }

  // ---------- routes ----------
  async function handle(method, path, q, body) {
    let db = load(); if (!db) db = await seed();
    const me = db.users.find(u => u.id === db.me) || null;
    const staff = me && ['admin', 'desk'].includes(me.role), admin = me && me.role === 'admin';
    releaseUnpaid(db);
    const need = lvl => { if (!me) throw bad('Please sign in.', 401); if (lvl === 'staff' && !staff) throw bad('Staff only.', 403); if (lvl === 'admin' && !admin) throw bad('Staff only.', 403); };
    const id = +(path.split('/')[2] || 0), id3 = +(path.split('/')[2] || 0);
    const done = r => { save(db); return r; };
    const ids = s => String(s || '').split(',').filter(Boolean).map(Number);
    const R = (m, re) => method === m && re.test(path);

    if (R('GET', /^config$/)) { const s = db.settings; return { settings: { name: s.name, tagline: s.tagline, about: s.about, phone: s.phone, email: s.email, address: s.address, cur: s.cur, hours: s.hours, cancelHours: s.cancelHours, leadHours: s.leadHours, windowDays: s.windowDays, promos: promosOf(db).filter(p => promoState(p) === 'active').map(({ name, name_en, ends }) => ({ name, name_en, ends })), today: todayKey(), wa: 'demo', verify: true, payments: true }, slides: liveSlides(db), treatments: db.treatments.filter(t => onSale(db, t)).sort((a, b) => a.sort - b.sort) }; }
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
      // Step 1 of 2: the real site sends a 4-digit code by WhatsApp; in the demo the code is always 0000.
      const salt = rid(); db.signups = db.signups || {};
      db.signups[waNorm(phone)] = { name, email, phone, wa_optin: body.wa === false ? 0 : 1, salt, password_hash: await hash(pw, salt), exp: Date.now() + 10 * 6e4, tries: 0 };
      return done(signupCode(db, phone));
    }
    if (R('POST', /^register\/resend$/)) { const p = (db.signups || {})[waNorm(body.phone)]; if (!p) throw bad('Start again: fill in the form to get a code.'); p.exp = Date.now() + 10 * 6e4; p.tries = 0; return done({ ok: true, ...signupCode(db, p.phone) }); }
    if (R('POST', /^register\/verify$/)) {
      const key = waNorm(body.phone), p = (db.signups || {})[key], code = str(body.code, 10).replace(/\D/g, '');
      if (!p || p.exp < Date.now() || p.tries >= 5) throw bad('That code has expired. Ask for a new one.');
      if (code !== '0000') { p.tries++; save(db); throw bad('That code isn’t right. Check the WhatsApp message and try again.'); }
      if (byPhone(db, p.phone)) throw bad('There’s already an account with this phone number. Sign in, or use “Forgot your password?”.', 409);
      delete db.signups[key];
      const u = { id: ++db.n, role: 'client', name: p.name, email: p.email, phone: p.phone, wa_optin: p.wa_optin, notes: '', salt: p.salt, password_hash: p.password_hash, must_change: 0, created_at: Date.now(), last_login: Date.now() };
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

    if (R('GET', /^staff\/payments$/)) { need('staff'); return { payments: db.bookings.filter(b => b.status === 'booked' && b.pay_status === 'pending').sort((a, b) => a.pay_due - b.pay_due).map(b => withPkg(db, withClient(db, b))) }; }
    if (R('POST', /^staff\/payments\/\d+$/)) {
      need('staff'); const b = db.bookings.find(x => x.id === +path.split('/')[2]);
      if (!b || b.status !== 'booked' || b.pay_status !== 'pending') throw bad('That booking has no payment pending.');
      if (!body.verified) throw bad('Check the payment in the bank app first, then tick the box.');
      if (+body.amount !== b.price) throw bad('The amount must be the full total of the visit.');
      Object.assign(b, { pay_status: 'paid', paid_amount: b.price, paid_at: Date.now(), paid_by: me.name, paid_how: str(body.how, 40) || 'QR / transferencia', paid_ref: str(body.ref, 60) });
      const u = db.users.find(x => x.id === b.client_id) || {}, sent = [waSend(db, b.id, 'paid', u.phone, [String(u.name || '').split(' ')[0], 'Bs ' + b.price, waDate(b.day), waTime(b.start)])];
      for (const to of String(db.settings.waAlertTo || '').split(',').map(x => x.trim()).filter(Boolean)) sent.push(waSend(db, b.id, 'paidAlert', to, [u.name, 'Bs ' + b.price, b.paid_how, me.name, waDate(b.day), waTime(b.start)]));
      return done({ ok: true, waPreview: sent.map(m => ({ kind: m.kind, to: m.to_phone, body: m.body })) });
    }
    if (R('GET', /^my\/bookings$/)) { need(); return { bookings: sorted(db.bookings.filter(b => b.client_id === me.id).map(b => withPkg(db, withClient(db, b)))) }; }
    if (R('GET', /^my\/packages$/)) { need(); return { packages: pkgsOf(db, me.id).map(p => ({ ...p, treatment: db.treatments.find(t => t.id === p.treatment_id) })) }; }
    if (R('POST', /^my\/bookings$/)) { need(); if (me.role !== 'client') throw bad('Staff accounts book from the schedule.'); const bid = book(db, me.id, treatsFrom(db, body.items, false, me.id), String(body.day), +body.start, str(body.notes, 1000), 'client', false); const sent = waBooked(db, db.bookings.find(x => x.id === bid), body.wa !== false); return done({ id: bid, wa: body.wa !== false && !!waNorm(me.phone), waPreview: sent.map(m => ({ kind: m.kind, to: m.to_phone, body: m.body, via: m.template, link: m.link })) }); }
    if (R('POST', /^my\/bookings\/\d+\/cancel$/)) {
      need(); const b = db.bookings.find(x => x.id === id3 && x.client_id === me.id && x.status === 'booked');
      if (!b) throw bad('That booking can’t be cancelled.');
      if (minutesUntil(b.day, b.start) < db.settings.cancelHours * 60) throw bad(`Appointments can only be cancelled at least ${db.settings.cancelHours} hours before.`);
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

    // ---- slideshow
    if (R('POST', /^admin\/uploads$/)) { need('admin'); const m = /^data:image\/(jpeg|png|webp);base64,[A-Za-z0-9+/=]+$/.exec(String(body.data || '')); if (!m) throw bad('Upload a JPG, PNG or WebP image.'); if (body.data.length > 7e6) throw bad('The image is too large. Use one under 5 MB.'); return { url: body.data }; }
    if (R('GET', /^admin\/slides$/)) { need('admin'); return { slides: [...(db.slides || [])].sort((a, b) => a.sort - b.sort || a.id - b.id).map(sl => ({ ...sl, state: slideState(sl) })) }; }
    if (R('POST', /^admin\/slides$/) || R('PUT', /^admin\/slides\/\d+$/)) {
      need('admin'); const r = slideBody(body); db.slides = db.slides || [];
      if (method === 'POST') { const n = { id: ++db.n, ...r, sort: Math.max(-1, ...db.slides.map(x => x.sort)) + 1 }; db.slides.push(n); done({}); if (full) { db.slides.pop(); save(db); throw bad('The demo keeps pictures in this browser, and it’s full. Use a smaller picture or delete a slide first.'); } return { id: n.id }; }
      const sl = db.slides.find(x => x.id === id); if (!sl) throw bad('That slide no longer exists.'); const old = { ...sl }; Object.assign(sl, r); done({});
      if (full) { Object.assign(sl, old); save(db); throw bad('The demo keeps pictures in this browser, and it’s full. Use a smaller picture or delete a slide first.'); } return { ok: true };
    }
    if (R('POST', /^admin\/slides\/\d+\/move$/)) { need('admin'); const all = [...db.slides].sort((a, b) => a.sort - b.sort || a.id - b.id), i = all.findIndex(x => x.id === id), j = i + (body.dir === 'up' ? -1 : 1); if (i < 0) throw bad('That slide no longer exists.'); if (j >= 0 && j < all.length) [all[i], all[j]] = [all[j], all[i]]; all.forEach((x, k) => x.sort = k); return done({ ok: true }); }
    if (R('DELETE', /^admin\/slides\/\d+$/)) { need('admin'); db.slides = (db.slides || []).filter(x => x.id !== id); return done({ ok: true }); }
    // ---- rewards
    if (R('GET', /^club$/)) { const r = rwRules(db); return { per10: r.per10, classes: r.classes, graceDays: GRACE_DAYS, rewards: activeRewards(db) }; }
    if (R('GET', /^my\/points$/)) { need(); const card = cardOf(db, me); done({}); return { ...ptsSummary(db, me.id), card, history: histOf(db, me.id, 50).map(({ by_user, by_role, note, ...h }) => h), rewards: rewardsFor(db, me.id) }; }
    if (R('POST', /^my\/card\/reset$/)) { need(); if (me.role !== 'client') throw bad('Only clients have a club card.', 403); const card = newCard(db, me); return done({ card }); }
    if (R('GET', /^staff\/card\/.+$/)) { need('staff'); const code = cardFrom(decodeURIComponent(path.slice(11))); if (!code) throw bad('That isn’t a Club Depilaser card number. It has 8 letters and numbers, like 7Q4M-K2XP.'); const c = db.users.find(u => u.card_code === code && u.role === 'client'); if (!c) throw bad('No client has that card. They may have replaced it: ask them to open the card in their account.', 404); return { client: { id: c.id, name: c.name } }; }
    if (R('GET', /^staff\/points\/\d+$/)) { need('staff'); const c = db.users.find(u => u.id === id && u.role === 'client'); if (!c) throw bad('Choose a client.'); const card = cardOf(db, c); done({}); return { client: { id: c.id, name: c.name, phone: c.phone }, card, ...ptsSummary(db, c.id), history: histOf(db, c.id), rewards: rewardsFor(db, c.id) }; }
    if (R('POST', /^staff\/points\/redeem$/)) {
      need('staff'); const cid = +body.client, r = (db.rewards || []).find(x => x.id === +body.reward && x.active);
      if (!db.users.some(u => u.id === cid && u.role === 'client')) throw bad('Choose a client.'); if (!r) throw bad('Choose a reward.');
      if (classRank(db, standing(db, cid).class.key) < classRank(db, r.min_class || 'pearl')) throw bad(`This reward is for the ${{ gold: 'Gold', platinum: 'Platinum', diamond: 'Diamond' }[r.min_class] || r.min_class} class and up.`);
      if (r.per_year && takenThisYear(db, cid, r.id) >= r.per_year) throw bad(`The client already used this reward ${r.per_year === 1 ? 'once' : r.per_year + ' times'} in the last 12 months.`);
      const bal = balanceOf(db, cid); if (bal < r.points) throw bad(`Not enough points: this reward needs ${r.points} and the client has ${bal}.`);
      const pid = addPts(db, cid, -r.points, 'redeem', { label: r.name, note: str(body.note, 300), reward_id: r.id, by: byOf(me) }); return done({ id: pid, balance: balanceOf(db, cid) });
    }
    if (R('POST', /^staff\/points\/\d+\/undo$/)) {
      need('staff'); const r = (db.points || []).find(x => x.id === id && x.kind === 'redeem'); if (!r) throw bad('That redemption no longer exists.');
      if (isRev(db, r.id)) throw bad('That redemption was already undone.');
      if (me.role === 'desk' && (r.by_user !== me.id || new Date(r.created_at).toDateString() !== new Date().toDateString())) throw bad('The front desk can only undo its own redemptions, on the same day. Ask the admin.', 403);
      addPts(db, r.client_id, -r.delta, 'reversal', { label: r.label, note: str(body.note, 300) || 'Redemption undone', reward_id: r.reward_id, reverses: r.id, by: byOf(me) }); return done({ ok: true, balance: balanceOf(db, r.client_id) });
    }
    if (R('POST', /^admin\/points\/adjust$/)) {
      need('admin'); const cid = +body.client, delta = Math.round(+body.delta), note = str(body.note, 300);
      if (!db.users.some(u => u.id === cid && u.role === 'client')) throw bad('Choose a client.'); if (!delta || Math.abs(delta) > 100000) throw bad('Enter the points to add or take off.');
      if (note.length < 3) throw bad('Write a note explaining the change. It’s required.'); if (balanceOf(db, cid) + delta < 0) throw bad('That would leave the client with fewer than 0 points.');
      addPts(db, cid, delta, 'adjust', { label: delta > 0 ? 'Points added' : 'Points taken off', note, by: byOf(me) }); return done({ ok: true, balance: balanceOf(db, cid) });
    }
    if (R('GET', /^admin\/points\/log$/)) { need('admin'); return { log: [...(db.points || [])].sort((a, b) => b.id - a.id).slice(0, 300).map(p => ({ ...p, client_name: db.users.find(u => u.id === p.client_id)?.name || '—', reversed: isRev(db, p.id) ? 1 : null })) }; }
    if (R('GET', /^admin\/rewards$/)) { need('admin'); return { rewards: [...(db.rewards || [])].sort((a, b) => b.active - a.active || tierOrder(a) - tierOrder(b) || a.points - b.points || a.sort - b.sort).map(r => ({ ...r, active: !!r.active, used: (db.points || []).filter(p => p.reward_id === r.id && p.kind === 'redeem').length })), rules: rwRules(db) }; }
    if (R('POST', /^admin\/rewards$/) || R('PUT', /^admin\/rewards\/\d+$/)) {
      need('admin'); const r = { name: str(body.name, 80), name_en: str(body.name_en, 80), description: str(body.description, 300), description_en: str(body.description_en, 300), points: Math.round(+body.points), active: body.active === false ? 0 : 1, sort: Math.round(+body.sort || 0),
        min_class: rwRules(db).classes.some(c => c.key === body.min_class) ? body.min_class : rwRules(db).classes[0].key, per_year: Math.max(0, Math.min(52, Math.round(+body.per_year || 0))) };
      if (!r.name) throw bad('Name the reward.'); if (!(r.points >= 0 && r.points <= 100000)) throw bad('A reward costs between 0 and 100000 points.');
      if (r.points === 0 && !r.per_year) throw bad('A free reward needs a limit of times per year.');
      if (method === 'POST') { const n = { id: ++db.n, ...r }; (db.rewards = db.rewards || []).push(n); return done({ id: n.id }); }
      Object.assign((db.rewards || []).find(x => x.id === id) || {}, r); return done({ ok: true });
    }
    if (R('DELETE', /^admin\/rewards\/\d+$/)) { need('admin'); const used = (db.points || []).some(p => p.reward_id === id && p.kind === 'redeem'); if (used) { const r = db.rewards.find(x => x.id === id); if (r) r.active = 0; } else db.rewards = (db.rewards || []).filter(x => x.id !== id); return done({ ok: true, hidden: used }); }
    if (R('PUT', /^admin\/rewards-rules$/)) {
      need('admin'); const per10 = +body.per10, cl = body.classes, cur = rwRules(db);
      if (!(per10 >= 0 && per10 <= 100)) throw bad('Points per Bs 10 must be between 0 and 100.'); if (!Array.isArray(cl) || cl.length !== cur.classes.length) throw bad('Fill in every class.');
      const classes = cur.classes.map((c, i) => ({ key: c.key, min: i ? Math.round(+cl[i].min) : 0, mult: +cl[i].mult }));
      if (classes.some(c => !(c.min >= 0) || !(c.mult >= 1 && c.mult <= 5))) throw bad('Each class needs a spend of 0 or more and a multiplier from 1 to 5.');
      if (classes.some((c, i) => i && c.min <= classes[i - 1].min)) throw bad('Each class must need more spend than the one before.');
      db.settings.rewards = { per10, classes }; return done({ ok: true });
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
    if (R('PATCH', /^admin\/bookings\/\d+$/)) { need('admin'); if (!['booked', 'done', 'no-show', 'cancelled'].includes(body.status)) throw bad('Unknown status.'); const b = db.bookings.find(x => x.id === id); setStatus(db, b, body.status, byOf(me)); return done({ ok: true }); }

    if (R('GET', /^desk\/clients$/)) { need('staff'); return { clients: clientsOnly(db).map(u => ({ id: u.id, name: u.name, phone: u.phone, points: balanceOf(db, u.id), class: standing(db, u.id).class.key })) }; }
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
    if (R('GET', /^admin\/clients$/)) { need('admin'); return { clients: clientsOnly(db).map(u => ({ id: u.id, name: u.name, email: u.email, phone: u.phone, notes: u.notes, created_at: u.created_at, last_login: u.last_login, must_change: u.must_change, has_password: u.password_hash ? 1 : 0, bookings: sorted(db.bookings.filter(b => b.client_id === u.id).map(b => withPkg(db, withClient(db, b)))), packages: pkgsOf(db, u.id), points: balanceOf(db, u.id), class: standing(db, u.id).class.key })) }; }
    if (R('POST', /^admin\/clients\/\d+\/packages$/)) { need('admin'); const t = db.treatments.find(x => x.id === +body.treatment_id); if (!t || !(t.sessions > 1)) throw bad('Choose a package treatment.'); if (!db.users.some(u => u.id === id && u.role === 'client')) throw bad('Choose a client.');
      const n = earned(db, id, t.price), p = { id: ++db.n, client_id: id, treatment_id: t.id, name: t.name, total: t.sessions, used: Math.max(0, Math.min(t.sessions, Math.round(+body.used || 0))), price: t.price, status: 'active', created_at: Date.now() }; (db.pkgs = db.pkgs || []).push(p);
      if (n > 0 && body.points !== false) addPts(db, id, n, 'package', { label: t.name, package_id: p.id, by: byOf(me) }); return done({ id: p.id }); }
    if (R('PATCH', /^admin\/packages\/\d+$/)) { need('admin'); const p = (db.pkgs || []).find(x => x.id === id); if (!p) throw bad('That package no longer exists.'); if (body.status === 'cancelled') { p.status = 'cancelled'; reverseFor(db, 'package_id', p.id, byOf(me), 'Package cancelled'); return done({ ok: true }); }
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
    chip.innerHTML = '<span>Demo · datos de ejemplo, guardados solo en este dispositivo.</span><span>Clientes de prueba: celular <b>744 98765</b> (Camila, Perla), <b>711 22334</b> (Lucía, Oro) o <b>700 11111</b> (María, Platino) o <b>722 00000</b> (Sofía, Diamante por 3 meses más) · Administración: <b>admin@depilaser.demo</b> · Recepción: <b>recepcion@depilaser.demo</b> · contraseña <b>demo1234</b></span><button type="button" class="sm">Reiniciar demo</button>';
    chip.querySelector('button').addEventListener('click', () => { try { localStorage.removeItem(KEY); sessionStorage.clear(); } catch (e) {} mem = null; location.hash = '#home'; location.reload(); });
    document.querySelector('footer .wrap')?.appendChild(chip);
  });
})();
