// WhatsApp notifications through Meta's WhatsApp Cloud API.
//
// Works with Meta's free test number (up to 5 verified recipient phones, no payment method)
// and later with the business's own number: only the environment variables change.
//
//   WA_TOKEN            access token (temporary from API Setup, or a permanent System User token)
//   WA_PHONE_ID         "Phone number ID" of the sending number (API Setup page)
//   WA_TEMPLATES        "hello" (default) sends Meta's pre-approved hello_world template, so you can
//                       test before your own templates are approved; "custom" sends the templates below
//   WA_TPL_ALERT        template name for the alert to the business   (default nueva_reserva)
//   WA_TPL_CONFIRM      template name for the client's confirmation   (default confirmacion_cita)
//   WA_TPL_CANCEL       template name for the cancellation alert      (default cita_cancelada)
//   WA_TPL_LANG         template language code                         (default es)
//   WA_COUNTRY          country code added to local numbers            (default 591, Bolivia)
//   WA_API_VERSION      Graph API version                              (default v23.0)
//   WA_VERIFY_TOKEN     any secret word; Meta sends it back when you register the webhook
//   WA_APP_SECRET       app secret, used to check that webhook calls really come from Meta
//
// The phones that receive booking alerts are set by the admin in Admin → WhatsApp.
//
// CallMeBot (free, personal use) is the other way to get the booking ALERT: the business phone texts
// "I allow callmebot to send me messages" to CallMeBot's number once and receives its own API key, which the
// admin enters in Admin → WhatsApp. CallMeBot can only message phones that did this, so it can't send client
// confirmations: those need Meta's API above.
const crypto = require('crypto');

const env = k => (process.env[k] || '').trim();

module.exports = function createWhatsApp(db, getSettings) {
  db.exec(`CREATE TABLE IF NOT EXISTS wa_messages (
    id INTEGER PRIMARY KEY, booking_id INTEGER, kind TEXT NOT NULL, to_phone TEXT, template TEXT, body TEXT,
    status TEXT NOT NULL, wa_id TEXT, error TEXT, created_at INTEGER NOT NULL, updated_at INTEGER)`);
  db.exec('CREATE INDEX IF NOT EXISTS wa_by_waid ON wa_messages(wa_id)');

  const cfg = () => ({
    token: env('WA_TOKEN'), phoneId: env('WA_PHONE_ID'), mode: env('WA_TEMPLATES') === 'custom' ? 'custom' : 'hello',
    tpl: { alert: env('WA_TPL_ALERT') || 'nueva_reserva', confirm: env('WA_TPL_CONFIRM') || 'confirmacion_cita', cancel: env('WA_TPL_CANCEL') || 'cita_cancelada', reset: env('WA_TPL_RESET') || 'codigo_acceso' },
    lang: env('WA_TPL_LANG') || 'es', country: env('WA_COUNTRY') || '591', version: env('WA_API_VERSION') || 'v23.0',
    base: env('WA_GRAPH_URL') || 'https://graph.facebook.com', // overridable for tests
    cmbBase: env('WA_CMB_URL') || 'https://api.callmebot.com',
  });
  const configured = () => { const c = cfg(); return !!(c.token && c.phoneId); };

  // "7012 3456", "+591 70123456", "00591…" → "59170123456". Returns '' when it can't be a phone number.
  function normalize(raw) {
    let d = String(raw || '').replace(/[^\d+]/g, '');
    if (d.startsWith('+')) d = d.slice(1); else if (d.startsWith('00')) d = d.slice(2);
    else if (d.length <= 9) d = cfg().country + d.replace(/^0+/, '');
    d = d.replace(/\D/g, '');
    return d.length >= 10 && d.length <= 15 ? d : '';
  }

  const pad = n => String(n).padStart(2, '0');
  const time = m => `${pad(Math.floor(m / 60))}:${pad(m % 60)}`;
  const date = day => new Intl.DateTimeFormat('es-BO', { weekday: 'long', day: 'numeric', month: 'long', timeZone: 'UTC' }).format(new Date(day + 'T12:00:00Z'));

  // Text of each template, with {{1}}… placeholders. The same wording goes into WhatsApp Manager (see README),
  // and is kept here so the admin log shows exactly what was sent.
  const TEXT = {
    alert: 'Nueva reserva: {{1}} reservó para el {{2}} a las {{3}} ({{4}}). Teléfono del cliente: {{5}}. Revisa la agenda en el sistema de Depilaser.',
    confirm: 'Hola {{1}}, tu cita en Depilaser está confirmada para el {{2}} a las {{3}}. Tratamientos: {{4}}. Te esperamos en {{5}}. Si necesitas cambiar tu cita, responde a este mensaje.',
    cancel: 'Cita cancelada: {{1}} canceló su cita del {{2}} a las {{3}}. El horario vuelve a estar disponible en la agenda.',
    reset: '*{{1}}* es tu código de verificación. Por tu seguridad, no lo compartas.',
    hello: 'Hello World — Welcome and congratulations!! This message demonstrates your ability to send a WhatsApp message notification from the Cloud API, hosted by Meta.',
  };
  // CallMeBot sends free text (no templates), so the alert can be laid out and carry a tap-to-chat link.
  const CMB = {
    alert: p => `*Nueva reserva · Depilaser*\nCliente: ${p[0]}\nFecha: ${p[1]}, ${p[2]}\nTratamientos: ${p[3]}\nTeléfono: ${p[4]}${p[5] ? `\nEscribirle: https://wa.me/${p[5]}` : ''}`,
    cancel: p => `*Cita cancelada · Depilaser*\n${p[0]} canceló su cita del ${p[1]} a las ${p[2]}. El horario vuelve a estar libre.`,
  };
  const fill = (s, p) => s.replace(/\{\{(\d)\}\}/g, (_, i) => p[i - 1] ?? '');
  const oneLine = s => String(s || '').replace(/\s+/g, ' ').trim().slice(0, 300) || '—'; // template params can't hold newlines

  function booking(id) {
    const b = db.prepare('SELECT b.*, u.name AS client_name, u.phone AS client_phone FROM bookings b JOIN users u ON u.id=b.client_id WHERE b.id=?').get(id);
    if (!b) return null;
    b.items = db.prepare('SELECT name FROM booking_items WHERE booking_id=? ORDER BY start').all(id).map(i => i.name);
    return b;
  }

  const log = db.prepare('INSERT INTO wa_messages (booking_id, kind, to_phone, template, body, status, error, created_at) VALUES (?,?,?,?,?,?,?,?)');
  const setSent = db.prepare("UPDATE wa_messages SET status='sent', wa_id=?, updated_at=? WHERE id=?");
  const setFail = db.prepare("UPDATE wa_messages SET status='failed', error=?, updated_at=? WHERE id=?");

  async function send(bookingId, kind, to, params) {
    const c = cfg(), phone = normalize(to);
    const tplName = c.mode === 'hello' ? 'hello_world' : c.tpl[kind];
    const body = fill(TEXT[kind], params);
    if (!phone) return log.run(bookingId, kind, String(to || ''), tplName, body, 'skipped', 'No valid phone number', Date.now());
    if (kind === 'reset' && c.mode === 'hello') return log.run(bookingId, kind, phone, c.tpl.reset, body, 'skipped', 'Test mode: the hello_world sample can’t carry a code. Set WA_TEMPLATES=custom once the codigo_acceso template is approved.', Date.now());
    if (!configured()) return log.run(bookingId, kind, phone, tplName, body, 'skipped', kind === 'confirm' ? 'Client confirmations need Meta’s WhatsApp API (WA_TOKEN / WA_PHONE_ID). CallMeBot can only message phones registered with it.' : 'Meta’s WhatsApp API is not connected yet (WA_TOKEN / WA_PHONE_ID)', Date.now());
    const id = log.run(bookingId, kind, phone, tplName, body, 'sending', null, Date.now()).lastInsertRowid;
    const template = c.mode === 'hello'
      ? { name: 'hello_world', language: { code: 'en_US' } }
      : { name: tplName, language: { code: c.lang }, components: [{ type: 'body', parameters: params.map(text => ({ type: 'text', text: oneLine(text) })) },
        // authentication templates have a "copy code" button that carries the same code
        ...(kind === 'reset' ? [{ type: 'button', sub_type: 'url', index: '0', parameters: [{ type: 'text', text: params[0] }] }] : [])] };
    try {
      const r = await fetch(`${c.base}/${c.version}/${c.phoneId}/messages`, {
        method: 'POST', headers: { Authorization: `Bearer ${c.token}`, 'Content-Type': 'application/json' },
        body: JSON.stringify({ messaging_product: 'whatsapp', to: phone, type: 'template', template }),
        signal: AbortSignal.timeout(15000),
      });
      const j = await r.json().catch(() => ({}));
      if (!r.ok) throw new Error(j.error ? `${j.error.code || r.status}: ${j.error.error_data?.details || j.error.message}` : `HTTP ${r.status}`);
      setSent.run(j.messages?.[0]?.id || null, Date.now(), id);
    } catch (e) { setFail.run(String(e.message || e).slice(0, 400), Date.now(), id); console.error('[whatsapp]', kind, phone, e.message); }
  }

  async function sendCmb(bookingId, kind, rcpt, params) {
    const c = cfg(), phone = normalize(rcpt.phone), body = CMB[kind](params);
    const id = log.run(bookingId, kind, phone, 'callmebot', body, 'sending', null, Date.now()).lastInsertRowid;
    try {
      const u = `${c.cmbBase}/whatsapp.php?phone=%2B${phone}&text=${encodeURIComponent(body)}&apikey=${encodeURIComponent(rcpt.key)}`;
      const r = await fetch(u, { signal: AbortSignal.timeout(20000) }), txt = (await r.text()).replace(/<[^>]*>/g, ' ').replace(/\s+/g, ' ').trim();
      if (!r.ok || !/queued|sent/i.test(txt) || /error|invalid|not ?valid/i.test(txt)) throw new Error(`CallMeBot: ${txt.slice(0, 200) || 'HTTP ' + r.status}`);
      setSent.run(null, Date.now(), id);
    } catch (e) { setFail.run(String(e.message || e).slice(0, 400), Date.now(), id); console.error('[callmebot]', kind, phone, e.message); }
  }
  const cmbList = () => (getSettings().waCmb || []).filter(x => x && normalize(x.phone) && x.key);
  const alertPhones = () => String(getSettings().waAlertTo || '').split(/[,;\n]/).map(s => s.trim()).filter(Boolean);
  const later = fn => setImmediate(() => fn().catch(e => console.error('[whatsapp]', e)));

  return {
    configured, normalize,
    status: () => { const c = cfg(), k = cmbList()[0]; return { connected: configured(), mode: c.mode, templates: c.tpl, lang: c.lang, version: c.version, phoneIdEnd: c.phoneId.slice(-4), webhook: !!env('WA_VERIFY_TOKEN'), cmb: k ? { phone: k.phone, keyEnd: String(k.key).slice(-2) } : null }; },
    // After a booking is saved: alert the business; confirm to the client if they agreed to WhatsApp messages.
    booked(bookingId, { confirm }) {
      later(async () => {
        const b = booking(bookingId); if (!b) return;
        const s = getSettings(), when = date(b.day), at = time(b.start), list = b.items.join(', ');
        const cmb = cmbList(), viaCmb = new Set(cmb.map(x => normalize(x.phone)));
        for (const r of cmb) await sendCmb(b.id, 'alert', r, [b.client_name, when, at, list, b.client_phone || '—', normalize(b.client_phone)]);
        for (const to of alertPhones()) if (!viaCmb.has(normalize(to))) await send(b.id, 'alert', to, [b.client_name, when, at, list, b.client_phone || '—']);
        if (confirm) await send(b.id, 'confirm', b.client_phone, [b.client_name.split(' ')[0], when, at, list, s.address || s.name]);
      });
    },
    cancelled(bookingId) {
      later(async () => {
        const b = booking(bookingId); if (!b) return;
        const p = [b.client_name, date(b.day), time(b.start)], cmb = cmbList(), viaCmb = new Set(cmb.map(x => normalize(x.phone)));
        for (const r of cmb) await sendCmb(b.id, 'cancel', r, p);
        for (const to of alertPhones()) if (!viaCmb.has(normalize(to))) await send(b.id, 'cancel', to, p);
      });
    },
    testCmb() { const r = cmbList()[0]; return r ? sendCmb(null, 'alert', r, ['Cliente de prueba', date(new Date().toISOString().slice(0, 10)), '10:00', 'Mensaje de prueba', '+' + normalize(r.phone), normalize(r.phone)]) : Promise.resolve(); },
    resetCode(user, code) { later(() => send(null, 'reset', user.phone, [code])); },
    // A sample booking alert (or hello_world in test mode) to check the connection from Admin → WhatsApp.
    test(to) { return send(null, 'alert', to, ['Cliente de prueba', date(new Date().toISOString().slice(0, 10)), '10:00', 'Mensaje de prueba', normalize(to) ? '+' + normalize(to) : to]); },
    log: (limit = 100) => db.prepare('SELECT * FROM wa_messages ORDER BY id DESC LIMIT ?').all(limit),
    text: TEXT,

    // Webhook: Meta calls this with delivery/read receipts and with clients' replies.
    verify(q) { return q['hub.mode'] === 'subscribe' && env('WA_VERIFY_TOKEN') && q['hub.verify_token'] === env('WA_VERIFY_TOKEN') ? String(q['hub.challenge']) : null; },
    signatureOk(raw, header) {
      const secret = env('WA_APP_SECRET'); if (!secret) return true; // not set: accept (set it before going live)
      const want = 'sha256=' + crypto.createHmac('sha256', secret).update(raw).digest('hex');
      return !!header && header.length === want.length && crypto.timingSafeEqual(Buffer.from(header), Buffer.from(want));
    },
    incoming(payload) {
      const upd = db.prepare('UPDATE wa_messages SET status=?, error=COALESCE(?, error), updated_at=? WHERE wa_id=?');
      const rank = { sending: 0, sent: 1, delivered: 2, read: 3, failed: 9 };
      for (const e of payload?.entry || []) for (const ch of e.changes || []) {
        const v = ch.value || {};
        for (const st of v.statuses || []) {
          const row = db.prepare('SELECT status FROM wa_messages WHERE wa_id=?').get(st.id);
          if (row && (rank[st.status] ?? 0) >= (rank[row.status] ?? 0)) upd.run(st.status, st.errors?.[0] ? `${st.errors[0].code}: ${st.errors[0].title}` : null, Date.now(), st.id);
        }
        for (const m of v.messages || []) {
          const name = v.contacts?.find(c => c.wa_id === m.from)?.profile?.name || '';
          const text = m.text?.body || m.button?.text || m.interactive?.button_reply?.title || `[${m.type}]`;
          db.prepare("INSERT INTO wa_messages (kind, to_phone, body, status, wa_id, created_at) VALUES ('reply',?,?,'received',?,?)").run(m.from, (name ? name + ': ' : '') + text.slice(0, 1000), m.id, Date.now());
        }
      }
    },
  };
};
