/* Opening animation: the laser sparkle draws the Depilaser logo.
   Plays once per browser tab session; skipped when the device asks for reduced motion; tap or any key skips. */
(function () {
  var box = document.getElementById('intro');
  if (!box) return;
  var seen = false; try { seen = sessionStorage.getItem('dl-intro') === '1'; } catch (e) {}
  var reduce = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (seen || reduce) { box.remove(); return; }
  try { sessionStorage.setItem('dl-intro', '1'); } catch (e) {}
  document.documentElement.classList.add('intro-on');
  var $ = function (s) { return document.getElementById('ix-' + s); };
  var ease = { io: function (t) { return t < .5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2; }, out: function (t) { return 1 - Math.pow(1 - t, 3); },
    back: function (t) { var c = 1.7; return 1 + (c + 1) * Math.pow(t - 1, 3) + c * Math.pow(t - 1, 2); } };
  var seg = function (t, a, b) { return Math.min(1, Math.max(0, (t - a) / (b - a))); };
  var ring = $('ringStroke'), blade = $('bladeStroke'), tail = $('tailStroke'), wipe = $('bulbWipe'), disk = $('disk'), pos = $('starPos'), star = $('star'), ping = $('ping'), flare = $('flare'), trail = $('trail');
  var ltrs = [].slice.call(box.querySelectorAll('.ix-ltr'));
  var RL = ring.getTotalLength(), BL = blade.getTotalLength(), TL = tail.getTotalLength();
  [[ring, RL], [blade, BL], [tail, TL]].forEach(function (x) { x[0].style.strokeDasharray = x[1]; });
  var END = { x: 413, y: 219 }, tEnd = tail.getPointAtLength(TL), OFF = { x: END.x - tEnd.x, y: END.y - tEnd.y };
  var NS = 'http://www.w3.org/2000/svg', POOL = [], MAX = 170;
  for (var i = 0; i < MAX; i++) { var u = document.createElementNS(NS, 'use'); u.setAttribute('href', '#ix-gl'); u.style.display = 'none'; trail.appendChild(u); POOL.push({ el: u, on: false }); }
  var seed = 7, next = 0, lastT = 0, acc = 0, burstDone = false, t0 = performance.now(), done = false, skip = false;
  var rnd = function () { return (seed = (seed * 16807) % 2147483647) / 2147483647; };
  function spawn(t, x, y, spd, up) {
    var p = POOL[next++ % MAX], a = rnd() * Math.PI * 2, v = spd * (0.4 + rnd());
    p.on = true; p.b = t; p.x = x + (rnd() - .5) * 7; p.y = y + (rnd() - .5) * 7; p.vx = Math.cos(a) * v; p.vy = Math.sin(a) * v - (up || 0);
    p.s = 2.2 + rnd() * 3.6; p.life = .55 + rnd() * .6; p.ph = rnd() * 6.28;
    p.el.style.display = ''; p.el.setAttribute('fill', rnd() < .8 ? (rnd() < .5 ? '#e9b436' : '#f6d266') : '#fff6d0');
  }
  function updateTrail(t) {
    POOL.forEach(function (p) {
      if (!p.on) return; var a = t - p.b;
      if (a > p.life || a < 0) { p.on = false; p.el.style.display = 'none'; return; }
      var k = a / p.life, tw = .65 + .35 * Math.sin(a * 34 + p.ph), sc = p.s * (1 - .65 * k) * (.8 + .4 * tw);
      p.el.setAttribute('transform', 'translate(' + (p.x + p.vx * a) + ' ' + (p.y + p.vy * a + 14 * a * a) + ') rotate(' + (p.ph * 57 + a * 90) + ') scale(' + sc + ')');
      p.el.setAttribute('opacity', ((1 - k) * tw).toFixed(3));
    });
  }
  function draw(t, dt) {
    disk.style.opacity = ease.out(seg(t, 0, .25));
    ring.style.strokeDashoffset = RL * (1 - ease.io(seg(t, 0, .75)));
    blade.style.strokeDashoffset = BL * (1 - ease.out(seg(t, .08, .38)));
    wipe.setAttribute('height', 165 * ease.out(seg(t, .28, .52)));
    var p = ease.io(seg(t, .55, 1.6)); tail.style.strokeDashoffset = TL * (1 - p);
    var pt = tail.getPointAtLength(TL * p), appear = ease.back(seg(t, .4, .58));
    var flash = seg(t, 1.6, 2.0), fl = flash > 0 && flash < 1 ? Math.sin(flash * Math.PI) : 0;
    var tw = t > .55 && t < 1.6 ? 1 + .14 * Math.sin(t * 26) : 1;
    var sc = (t < .55 ? appear * .55 : .55 + .45 * p) * (1 + .6 * fl) * tw;
    pos.setAttribute('transform', 'translate(' + (pt.x + OFF.x * p) + ' ' + (pt.y + OFF.y * p) + ')');
    star.setAttribute('transform', 'rotate(' + ((1 - p) * -220 + fl * 25) + ') scale(' + sc + ')');
    star.style.opacity = t < .4 ? 0 : 1;
    ping.setAttribute('opacity', Math.min(1, fl * 1.3)); ping.setAttribute('r', 30 + 70 * flash);
    var fk = seg(t, 1.57, 2.12), ff = fk > 0 && fk < 1 ? Math.sin(fk * Math.PI) : 0;
    flare.setAttribute('opacity', ff); flare.setAttribute('transform', 'rotate(' + (-12 + fk * 20) + ') scale(' + (.3 + ff * 1.1) + ')');
    if (t > .45 && t < 1.64) { acc += dt * 110 * (0.6 + p); while (acc >= 1) { acc--; spawn(t, pt.x + OFF.x * p, pt.y + OFF.y * p, 14, 0); } }
    if (t >= 1.6 && !burstDone) { burstDone = true; for (var j = 0; j < 46; j++) spawn(t, END.x, END.y, 70, 10); }
    updateTrail(t);
    ltrs.forEach(function (l, n) { var q = ease.out(seg(t, 1.62 + n * .045, 1.98 + n * .045)); l.style.opacity = q; l.style.transform = 'translateY(' + (1 - q) * 8 + 'px)'; });
  }
  function finish() {
    if (done) return; done = true;
    box.classList.add('ix-out');
    setTimeout(function () { box.remove(); document.documentElement.classList.remove('intro-on'); }, 480);
  }
  function frame(now) {
    if (done) return;
    var t = skip ? 2.6 : (now - t0) / 1000, dt = Math.max(0, t - lastT); lastT = t;
    draw(t, dt);
    var appReady = window.__appReady === true || t > 6;   // never hold visitors more than 6 s
    if ((t >= 2.6 || skip) && appReady) { finish(); return; }
    requestAnimationFrame(frame);
  }
  function onSkip() { skip = true; }
  box.addEventListener('click', onSkip);
  window.addEventListener('keydown', onSkip, { once: true });
  requestAnimationFrame(frame);
})();
