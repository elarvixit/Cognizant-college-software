/* Homepage hero animation: a student climbs Class 10 → Exam ready and reaches the IIT and NEET flags.
   Drawn live on a canvas in the current theme's colours (re-reads them when the theme changes).
   The student is a jointed figure; legs use two-bone IK so knees bend on each stair.
   Pauses when off screen or the tab is hidden; reduced-motion users get a still frame. */
(function () {
  const cv = document.getElementById('heroClimb');
  if (!cv || !cv.getContext) return;
  const g = cv.getContext('2d');
  const kcv = document.createElement('canvas'), kc = kcv.getContext('2d');

  // scene box (in scene units) and geometry
  const BX = 444, BY = 80, BW = 512, BH = 418;
  const S = 1.3, GROUND = 488, RISE = 30, TREAD = 56, X0 = 520, NSTEP = 4, DEPTH = 9;
  const PLAT_X = X0 + NSTEP * TREAD, PLAT_END = 942;
  const STEPS = ['Class 10', 'Inter 1st yr', 'Inter 2nd yr', 'Exam ready'];
  const topY = (k) => GROUND - k * RISE;
  const levelAt = (x) => x < X0 ? 0 : x >= PLAT_X ? NSTEP + 1 : Math.floor((x - X0) / TREAD) + 1;
  const surf = (x) => topY(levelAt(x)) - 4;
  const ANK = 5 * S;
  const P = [468, 494, 548, 604, 660, 716, 774, 846, 870].map((x) => ({ x, y: surf(x) - ANK }));
  const LC1 = 32, LC2 = 31, LL = (LC1 + LC2) * S;
  const T_IN = 8, SW = 12, NSW = 7, T_CEL = 34, T_OUT = 8, T_REST = 10;
  const FRAMES = T_IN + SW * NSW + T_CEL + T_OUT + T_REST;

  const clamp = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v));
  const sm = (t) => t * t * (3 - 2 * t);
  const lerp = (a, b, t) => a + (b - a) * t;
  const TH = []; for (let j = 0; j < NSW; j++) TH[j] = 0.05 + 0.09 * clamp((P[j].y - P[j + 2].y) / 60); TH[NSW] = 0.03;

  // ---------- theme colours ----------
  let T = {};
  const hex = (c) => { c = c.trim(); if (c[0] === '#') { if (c.length === 4) c = '#' + [1, 2, 3].map((i) => c[i] + c[i]).join(''); return [1, 3, 5].map((i) => parseInt(c.slice(i, i + 2), 16)); }
    const m = c.match(/[\d.]+/g); return m ? m.slice(0, 3).map(Number) : [0, 0, 0]; };
  const mix = (a, b, t) => a.map((v, i) => Math.round(v + (b[i] - v) * t));
  const css = (a, al = 1) => `rgba(${a[0]},${a[1]},${a[2]},${al})`;
  function readTheme() {
    const st = getComputedStyle(document.documentElement), v = (n) => st.getPropertyValue(n);
    const bg = hex(v('--bg')), slate = hex(v('--slate')), acc = hex(v('--cyan')), ink = hex(v('--ink-rgb')), on = hex(v('--on-accent'));
    const dark = (bg[0] * .3 + bg[1] * .59 + bg[2] * .11) < 110, W = [255, 255, 255], K = [0, 0, 0];
    T = { dark, bg, slate, acc, ink, on,
      frontTop: dark ? mix(slate, W, .12) : mix(slate, W, .2), frontBot: dark ? mix(slate, bg, .35) : mix(slate, K, .12),
      treadA: dark ? mix(slate, W, .2) : mix(slate, W, .45), treadB: dark ? mix(slate, W, .28) : mix(slate, W, .65),
      nose: dark ? mix(slate, W, .4) : mix(slate, W, .85), endFace: dark ? mix(slate, bg, .55) : mix(slate, K, .2),
      shadow: dark ? [0, 0, 0] : [70, 45, 20], shadowK: dark ? 1.8 : 1,
      pole: dark ? mix(ink, bg, .45) : [19, 35, 58], neet: dark ? mix(ink, bg, .08) : [31, 58, 95], neetText: dark ? bg : [255, 255, 255],
      trouser: dark ? [52, 82, 128] : [31, 54, 88], trouserFar: dark ? [38, 62, 100] : [21, 36, 60] };
  }

  // ---------- motion ----------
  function swingFoot(a, b, t) {
    const s = t < .5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2;
    const hi = Math.min(a.y, b.y) - (a.y === b.y ? 9 : 16) * S;
    const c1 = { x: a.x + 6 * S, y: hi }, c2 = { x: b.x - 16 * S, y: hi }, u = 1 - s;
    const x = u * u * u * a.x + 3 * u * u * s * c1.x + 3 * u * s * s * c2.x + s * s * s * b.x;
    let y = u * u * u * a.y + 3 * u * u * s * c1.y + 3 * u * s * s * c2.y + s * s * s * b.y;
    y = Math.min(y, Math.min(surf(x - 8), surf(x + 20)) - ANK);
    return { x, y };
  }
  const shoeAngle = (t) => t < .35 ? 0.32 * Math.sin(Math.PI * t / .35) : -0.12 * Math.sin(Math.PI * (t - .35) / .65);
  const mid = (j) => ({ x: (P[j].x + P[j + 1].x) / 2 + 5 * S, y: (P[j].y + P[j + 1].y) / 2 });
  function pose(f) {
    const feet = [], ang = [0, 0]; let j = 0, t = 0, c = -1, alpha = 1;
    if (f < T_IN) { feet[0] = P[0]; feet[1] = P[1]; alpha = (f + 1) / T_IN; }
    else if (f < T_IN + SW * NSW) {
      const q = f - T_IN; j = Math.floor(q / SW); t = (q - j * SW) / SW;
      const s = j % 2; feet[s] = swingFoot(P[j], P[j + 2], t); feet[1 - s] = P[j + 1]; ang[s] = shoeAngle(t);
    } else { c = f - (T_IN + SW * NSW); j = NSW; feet[0] = P[8]; feet[1] = P[7]; if (c >= T_CEL) alpha = 1 - (c - T_CEL) / T_OUT; }
    const m0 = mid(j), m1 = c < 0 ? mid(j + 1) : m0, tt = c < 0 ? (t + sm(t)) / 2 : 0;
    const hip = { x: lerp(m0.x, m1.x, tt), y: lerp(m0.y, m1.y, sm(t)) - LL * 0.87 };
    for (const F of feet) { const dx = Math.abs(F.x - hip.x), r = LL * 0.99; hip.y = Math.max(hip.y, F.y - Math.sqrt(Math.max(0, r * r - dx * dx))); }
    const th = c < 0 ? lerp(TH[j], TH[j + 1], sm(t)) : lerp(TH[NSW], -0.02, sm(clamp(c / 8)));
    let aFar = -(feet[0].x - hip.x) * 0.009 / S, aNear = -(feet[1].x - hip.x) * 0.009 / S;
    let bFar = 0.3 + Math.max(0, aFar) * 0.9, bNear = 0.3 + Math.max(0, aNear) * 0.9, smile = 0, hop = 0;
    if (c >= 0) {
      const r = sm(clamp(c / 7)), w = Math.sin(c * 0.7) * 0.1 * r;
      aNear = lerp(aNear, Math.PI - 0.5, r) + w; aFar = lerp(aFar, Math.PI - 0.28, r) - w;
      bNear = lerp(bNear, 0.15, r); bFar = lerp(bFar, 0.1, r); smile = r;
      if (c >= 9 && c < 25) hop = -9 * S * Math.sin(Math.PI * ((c - 9) % 8) / 8);
    }
    const lift = (p) => ({ x: p.x, y: p.y + hop });
    const q = c < 0 && f >= T_IN ? clamp((f - T_IN) / 5) * clamp((T_IN + SW * NSW - f) / 5) : 0;
    const crown = c >= 0 ? clamp(c / 7) : 0;
    return { feet: feet.map(lift), hip: lift(hip), th, ang, arms: { aFar, aNear, bFar, bNear }, smile, alpha: clamp(alpha), c, hop, q, crown, f };
  }

  // ---------- student (drawing units) ----------
  const SK = { lit: '#C98C62', base: '#B67650', shade: '#9A603F' };
  function knee(Hp, F) {
    const dx = F.x - Hp.x, dy = F.y - Hp.y, d = Math.min(Math.hypot(dx, dy), LC1 + LC2 - 0.01), base = Math.atan2(dy, dx);
    const a = Math.acos(clamp((LC1 * LC1 + d * d - LC2 * LC2) / (2 * LC1 * d), -1, 1));
    const k1 = { x: Hp.x + LC1 * Math.cos(base - a), y: Hp.y + LC1 * Math.sin(base - a) };
    const k2 = { x: Hp.x + LC1 * Math.cos(base + a), y: Hp.y + LC1 * Math.sin(base + a) };
    return k1.x > k2.x ? k1 : k2;
  }
  function seg(c, a, b, w, col) { c.strokeStyle = col; c.lineWidth = w; c.beginPath(); c.moveTo(a.x, a.y); c.lineTo(b.x, b.y); c.stroke(); }
  function rr(c, x, y, w, h, r) { c.beginPath(); if (c.roundRect) c.roundRect(x, y, w, h, r); else c.rect(x, y, w, h); }
  function shoe(c, F, ang, far) {
    c.save(); c.translate(F.x, F.y); c.rotate(ang);
    c.fillStyle = far ? '#0D1420' : '#182030';
    c.beginPath(); c.moveTo(-6, -3); c.quadraticCurveTo(-6, -6.5, -1, -6.5); c.lineTo(5, -5.5); c.quadraticCurveTo(15, -3.5, 15.5, 2); c.lineTo(15.5, 4); c.lineTo(-6, 4); c.closePath(); c.fill();
    c.fillStyle = far ? '#8E96A1' : '#ECE7DE'; rr(c, -6.5, 3.2, 22.5, 2.6, 1.2); c.fill();
    c.strokeStyle = 'rgba(255,255,255,.28)'; c.lineWidth = 1.1; c.beginPath(); c.moveTo(0, -5.4); c.lineTo(6.5, -4.4); c.stroke();
    c.restore();
  }
  function leg(c, Hp, F, ang, far) {
    const K = knee(Hp, F), col = css(far ? T.trouserFar : T.trouser);
    c.lineCap = 'round';
    seg(c, Hp, K, 12.5, col); seg(c, K, F, 10.5, col);
    seg(c, { x: F.x - 0.5, y: F.y - 3 }, { x: F.x + 0.5, y: F.y + 1 }, 9, far ? '#C9CED6' : '#F2F2EE');
    if (!far) {
      const o = (p, q) => { const dx = q.x - p.x, dy = q.y - p.y, l = Math.hypot(dx, dy) || 1; return { x: -dy / l * 3, y: dx / l * 3 }; };
      const a = o(Hp, K), b = o(K, F);
      c.strokeStyle = 'rgba(255,255,255,.10)'; c.lineWidth = 2.4; c.beginPath();
      c.moveTo(Hp.x - a.x, Hp.y - a.y); c.lineTo(K.x - a.x, K.y - a.y); c.lineTo(F.x - b.x, F.y - b.y - 4); c.stroke();
    }
    shoe(c, F, ang, far);
  }
  function arm(c, Sh, phi, bend, far) {
    const E = { x: Sh.x + Math.sin(phi) * 23, y: Sh.y + Math.cos(phi) * 23 }, p2 = phi + bend;
    const Hd = { x: E.x + Math.sin(p2) * 20, y: E.y + Math.cos(p2) * 20 };
    c.lineCap = 'round';
    seg(c, Sh, E, 7.2, far ? SK.shade : SK.base); seg(c, E, Hd, 6.3, far ? SK.shade : SK.base);
    seg(c, Sh, { x: Sh.x + (E.x - Sh.x) * .55, y: Sh.y + (E.y - Sh.y) * .55 }, 10, far ? '#BCCBE0' : '#E6EEF8');
    c.fillStyle = far ? SK.shade : SK.base; c.beginPath(); c.arc(Hd.x, Hd.y, 3.9, 0, 7); c.fill();
  }
  function torso(c, hip, th) {
    c.save(); c.translate(hip.x, hip.y); c.rotate(th);
    let gr = c.createLinearGradient(-24, 0, -7, 0); gr.addColorStop(0, '#7E2A18'); gr.addColorStop(1, '#B4472A');
    c.fillStyle = gr; rr(c, -24, -43, 17, 32, 6); c.fill();
    c.fillStyle = '#8F321D'; rr(c, -23, -25, 13, 12, 4); c.fill();
    c.strokeStyle = '#E2A23B'; c.lineWidth = 1.2; c.beginPath(); c.moveTo(-21, -21); c.lineTo(-12, -21); c.stroke();
    c.strokeStyle = '#6E2414'; c.lineWidth = 2.2; c.beginPath(); c.arc(-15, -43, 4, Math.PI, 0); c.stroke();
    gr = c.createLinearGradient(-11, 0, 12, 0); gr.addColorStop(0, '#BFCFE5'); gr.addColorStop(.55, '#E4ECF7'); gr.addColorStop(1, '#F6F9FD');
    c.fillStyle = gr; c.beginPath(); c.moveTo(-10, 2); c.lineTo(-11, -36); c.quadraticCurveTo(-10, -44, -5, -45); c.lineTo(6, -45);
    c.quadraticCurveTo(12, -44, 12, -36); c.lineTo(11, 2); c.closePath(); c.fill();
    c.strokeStyle = 'rgba(60,80,110,.18)'; c.lineWidth = 1; c.beginPath(); c.moveTo(9.5, -38); c.lineTo(9, 0); c.stroke();
    c.beginPath(); c.moveTo(-6, -14); c.quadraticCurveTo(0, -11, 6, -13); c.stroke();
    c.strokeStyle = 'rgba(60,80,110,.25)'; rr(c, 2, -34, 6, 6, 1); c.stroke();
    c.fillStyle = '#FFFFFF'; c.beginPath(); c.moveTo(3, -45); c.lineTo(11, -45); c.lineTo(8, -40); c.closePath(); c.fill();
    c.fillStyle = '#922F1A'; c.beginPath(); c.moveTo(-7, -45); c.lineTo(-2, -45); c.lineTo(1, -20); c.lineTo(-4, -20); c.closePath(); c.fill();
    c.fillStyle = css(T.trouser); rr(c, -10.5, -3, 22, 11, 4); c.fill();
    c.fillStyle = '#10151E'; c.fillRect(-10.5, -3.5, 22, 3.2);
    c.fillStyle = '#E2A23B'; c.fillRect(8, -3.8, 3.2, 3.8);
    c.restore();
  }
  function head(c, N, th, smile, q, crown, f) {
    const cx = N.x + Math.sin(th) * 13 + 1.5, cy = N.y - Math.cos(th) * 13 - 2;
    c.lineCap = 'round'; seg(c, N, { x: cx - 1, y: cy + 6 }, 7.5, SK.shade);
    c.save(); c.translate(cx, cy); c.rotate(th * 0.5 - smile * 0.12); c.scale(0.9, 0.9);
    c.fillStyle = SK.base; c.beginPath(); c.ellipse(-2, 1, 2.8, 3.7, 0, 0, 7); c.fill();
    const gr = c.createRadialGradient(4, -3, 2, 0, 0, 15); gr.addColorStop(0, SK.lit); gr.addColorStop(1, SK.shade);
    c.fillStyle = gr; c.beginPath(); c.ellipse(0, 0, 11, 12.5, 0, 0, 7); c.fill();
    c.beginPath(); c.ellipse(5, 6, 6.5, 5.5, 0, 0, 7); c.fill();
    c.beginPath(); c.moveTo(10, -2); c.quadraticCurveTo(14, 3, 10.5, 4.5); c.fill();
    c.fillStyle = SK.shade; c.beginPath(); c.ellipse(-2, 1, 2.6, 3.4, 0, 0, 7); c.fill();
    c.fillStyle = '#8A5435'; c.beginPath(); c.ellipse(-1.6, 1.2, 1.1, 1.8, 0, 0, 7); c.fill();
    c.fillStyle = '#1B1410';
    c.beginPath(); c.moveTo(-11.5, 4); c.bezierCurveTo(-14.5, -10, -4, -17.5, 5, -14.5); c.bezierCurveTo(11.5, -13, 13.5, -8, 11.8, -4);
    c.quadraticCurveTo(6, -9.5, 1, -7.5); c.quadraticCurveTo(-3, -6, -4, -1); c.quadraticCurveTo(-7, 1, -8, 6.5); c.closePath(); c.fill();
    c.strokeStyle = 'rgba(255,255,255,.16)'; c.lineWidth = 1.6; c.beginPath(); c.arc(-1, -4, 10, Math.PI * 1.2, Math.PI * 1.65); c.stroke();
    c.fillStyle = '#FFFFFF'; c.beginPath(); c.ellipse(6.5, -0.5, 2.4, 1.8, 0, 0, 7); c.fill();
    c.fillStyle = '#1A1410'; c.beginPath(); c.arc(7.3, -0.4, 1.4, 0, 7); c.fill();
    c.fillStyle = '#FFFFFF'; c.fillRect(7.6, -1.3, 0.8, 0.8);
    c.strokeStyle = '#1B1410'; c.lineWidth = 1.5; c.beginPath(); c.moveTo(3.8, -4.2); c.lineTo(9.2, -4.9); c.stroke();
    c.fillStyle = 'rgba(200,90,70,.16)'; c.beginPath(); c.arc(4.5, 3.5, 3, 0, 7); c.fill();
    c.strokeStyle = '#6E3322'; c.lineWidth = 1.4; c.beginPath(); c.moveTo(5.5, 6.6); c.quadraticCurveTo(8, 8 + smile * 2.2, 10.2, 6.2); c.stroke();
    if (q > 0) thinking(c, q, f);
    if (crown > 0) crownOn(c, crown);
    c.restore();
  }
  // a thought bubble with a question mark, floating above the head while climbing
  function thinking(c, q, f) {
    const bob = Math.sin(f * 0.35) * 1.6, fill = css(T.dark ? mix(T.slate, [255, 255, 255], .18) : [255, 255, 255]);
    c.save(); c.globalAlpha *= q; c.rotate(-0.08);
    c.fillStyle = fill; c.strokeStyle = css(T.acc, .45); c.lineWidth = 1;
    c.beginPath(); c.arc(9, -18, 1.7, 0, 7); c.fill(); c.stroke();
    c.beginPath(); c.arc(12.5, -23.5, 2.6, 0, 7); c.fill(); c.stroke();
    c.beginPath(); c.arc(18, -35 + bob, 10, 0, 7); c.fill(); c.stroke();
    c.fillStyle = css(T.acc); c.font = '800 15px Inter, system-ui, sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle';
    c.fillText('?', 18, -34.5 + bob); c.textAlign = 'left'; c.textBaseline = 'alphabetic';
    c.restore();
  }
  // a gold crown that drops onto the head at the goal
  function crownOn(c, p) {
    const e = 1 - Math.pow(1 - p, 3), drop = (1 - e) * -28;
    c.save(); c.globalAlpha *= Math.min(1, p * 2); c.translate(1, -12.8 + drop); c.rotate(-0.12);
    const gr = c.createLinearGradient(0, -13, 0, 2); gr.addColorStop(0, '#FFE9A6'); gr.addColorStop(.55, '#E2A23B'); gr.addColorStop(1, '#A86A14');
    c.fillStyle = gr; c.beginPath(); c.moveTo(-10, 0); c.lineTo(-11.5, -10.5); c.lineTo(-5.5, -5); c.lineTo(0, -13); c.lineTo(5.5, -5); c.lineTo(11.5, -10.5); c.lineTo(10, 0); c.closePath(); c.fill();
    c.strokeStyle = 'rgba(120,70,10,.55)'; c.lineWidth = 0.8; c.stroke();
    c.fillStyle = '#B57A1C'; c.fillRect(-10, -2.4, 20, 2.8);
    c.fillStyle = '#C2362B'; c.beginPath(); c.arc(0, -5, 1.8, 0, 7); c.fill();
    c.fillStyle = '#2F6FB5'; c.beginPath(); c.arc(-6, -1, 1.1, 0, 7); c.arc(6, -1, 1.1, 0, 7); c.fill();
    c.fillStyle = '#FFF6D8'; [[-11.5, -10.5], [0, -13], [11.5, -10.5]].forEach(([x, y]) => { c.beginPath(); c.arc(x, y, 1.3, 0, 7); c.fill(); });
    c.restore();
  }
  function drawKid(c, ps) {
    const { feet, hip, th, ang, arms, smile } = ps, up = { x: Math.sin(th), y: -Math.cos(th) };
    const N = { x: hip.x + up.x * 45, y: hip.y + up.y * 45 }, Sh = { x: hip.x + up.x * 40, y: hip.y + up.y * 40 };
    arm(c, { x: Sh.x - 2, y: Sh.y }, arms.aFar, arms.bFar, true);
    leg(c, hip, feet[0], ang[0], true);
    torso(c, hip, th);
    leg(c, hip, feet[1], ang[1], false);
    head(c, N, th, smile, ps.q, ps.crown, ps.f);
    arm(c, { x: Sh.x + 1, y: Sh.y + 1 }, arms.aNear, arms.bNear, false);
  }

  // ---------- scene ----------
  function backdrop(c) {
    const gx = 863, gy = 236;
    let gr = c.createRadialGradient(gx, gy, 0, gx, gy, 180); gr.addColorStop(0, css(T.acc, T.dark ? .09 : .07)); gr.addColorStop(1, css(T.acc, 0));
    c.save(); c.fillStyle = gr;
    for (let i = 0; i < 12; i++) { const a = i * Math.PI / 6 + 0.13; c.beginPath(); c.moveTo(gx, gy); c.arc(gx, gy, 180, a, a + 0.16); c.closePath(); c.fill(); }
    c.restore();
    gr = c.createRadialGradient(gx, gy, 0, gx, gy, 160); gr.addColorStop(0, css(T.acc, T.dark ? .2 : .18)); gr.addColorStop(.55, css(T.acc, .06)); gr.addColorStop(1, css(T.acc, 0));
    c.fillStyle = gr; c.fillRect(gx - 165, gy - 165, 330, 330);
    c.save(); c.translate(730, GROUND + 2); c.scale(1, 0.05);
    gr = c.createRadialGradient(0, 0, 0, 0, 0, 240); gr.addColorStop(0, css(T.shadow, .22 * T.shadowK)); gr.addColorStop(1, css(T.shadow, 0));
    c.fillStyle = gr; c.beginPath(); c.arc(0, 0, 240, 0, 7); c.fill(); c.restore();
  }
  function block(c, x, w, top, label, accent) {
    let gr = c.createLinearGradient(0, top, 0, GROUND); gr.addColorStop(0, css(T.frontTop)); gr.addColorStop(1, css(T.frontBot));
    c.fillStyle = gr; c.fillRect(x, top, w, GROUND - top);
    gr = c.createLinearGradient(0, GROUND - 16, 0, GROUND); gr.addColorStop(0, css(T.shadow, 0)); gr.addColorStop(1, css(T.shadow, .13 * T.shadowK));
    c.fillStyle = gr; c.fillRect(x, GROUND - 16, w, 16);
    gr = c.createLinearGradient(0, top - DEPTH, 0, top); gr.addColorStop(0, css(T.treadA)); gr.addColorStop(1, css(T.treadB));
    c.fillStyle = gr; c.beginPath(); c.moveTo(x, top); c.lineTo(x + w, top); c.lineTo(x + w + DEPTH, top - DEPTH); c.lineTo(x + DEPTH, top - DEPTH); c.closePath(); c.fill();
    c.fillStyle = css(T.nose); c.fillRect(x, top, w, 1.5);
    c.fillStyle = css(T.shadow, .10 * T.shadowK); c.fillRect(x, top + 1.5, w, 3);
    c.fillStyle = css(T.shadow, .2 * T.shadowK); c.fillRect(x, top, 1.2, GROUND - top);
    c.fillStyle = accent ? css(T.acc) : css(T.ink, .82); c.font = accent ? '700 11px Inter, system-ui, sans-serif' : '600 9.2px Inter, system-ui, sans-serif'; c.textAlign = 'center';
    if ('letterSpacing' in c) c.letterSpacing = accent ? '1.5px' : '0px';
    c.fillText(label, x + w / 2, top + (accent ? 34 : 19.5)); c.textAlign = 'left'; if ('letterSpacing' in c) c.letterSpacing = '0px';
  }
  function stairs(c) {
    for (let i = 0; i < NSTEP; i++) block(c, X0 + i * TREAD, TREAD, topY(i + 1), STEPS[i], false);
    block(c, PLAT_X, PLAT_END - PLAT_X, topY(NSTEP + 1), 'YOUR GOAL', true);
    const t = topY(NSTEP + 1);
    c.fillStyle = css(T.endFace); c.beginPath(); c.moveTo(PLAT_END, t); c.lineTo(PLAT_END + DEPTH, t - DEPTH); c.lineTo(PLAT_END + DEPTH, GROUND - DEPTH); c.lineTo(PLAT_END, GROUND); c.closePath(); c.fill();
  }
  function flag(c, x, label, col, txt, f, dir) {
    const base = topY(NSTEP + 1) - 4, poleTop = base - 238, top = poleTop + 6, w = 50 * dir, h = 32, ph = f * 0.42;
    c.fillStyle = css(T.pole); c.fillRect(x - 1.8, poleTop, 3.6, base - poleTop);
    c.fillStyle = 'rgba(255,255,255,.22)'; c.fillRect(x - 0.6, poleTop, 1, base - poleTop);
    c.fillStyle = css(T.shadow, .18 * T.shadowK); c.beginPath(); c.ellipse(x + 2, base + 1, 7, 2, 0, 0, 7); c.fill();
    let gr = c.createRadialGradient(x - 1.5, poleTop - 4, 0.5, x, poleTop - 2, 5); gr.addColorStop(0, '#FFE7A8'); gr.addColorStop(1, '#B9791C');
    c.fillStyle = gr; c.beginPath(); c.arc(x, poleTop - 2, 4.3, 0, 7); c.fill();
    const wave = (u) => Math.sin(ph + u * 4.2) * 3.4 * u, x0 = x + dir * 1.5;
    gr = c.createLinearGradient(x0, 0, x0 + w, 0);
    for (let i = 0; i <= 16; i++) { const u = i / 16, k = 1 + 0.2 * Math.cos(ph + u * 4.2) * Math.min(1, u * 3); gr.addColorStop(u, css(col.map((v) => clamp(Math.round(v * k), 0, 255)))); }
    c.fillStyle = gr; c.beginPath();
    for (let i = 0; i <= 24; i++) { const u = i / 24; c.lineTo(x0 + u * w, top + wave(u)); }
    for (let i = 24; i >= 0; i--) { const u = i / 24; c.lineTo(x0 + u * w, top + h + wave(u)); }
    c.closePath(); c.fill();
    c.fillStyle = css(txt); c.font = '700 13px Inter, system-ui, sans-serif'; c.textAlign = 'center';
    c.fillText(label, x0 + w / 2, top + h / 2 + 5 + wave(.5)); c.textAlign = 'left';
  }
  function star(c, x, y, r, colour) {
    c.fillStyle = colour; c.beginPath();
    for (let i = 0; i < 8; i++) { const a = i * Math.PI / 4, q = i % 2 ? r * 0.35 : r; c.lineTo(x + Math.cos(a) * q, y + Math.sin(a) * q); }
    c.closePath(); c.fill();
  }
  function softEllipse(c, x, y, rx, ry, a) {
    a *= T.shadowK; if (a <= 0.005) return;
    c.save(); c.translate(x, y); c.scale(1, ry / rx);
    const gr = c.createRadialGradient(0, 0, 0, 0, 0, rx); gr.addColorStop(0, css(T.shadow, a)); gr.addColorStop(1, css(T.shadow, 0));
    c.fillStyle = gr; c.beginPath(); c.arc(0, 0, rx, 0, 7); c.fill(); c.restore();
  }
  const CONF = Array.from({ length: 28 }, (_, i) => ({ x: 863 + Math.sin(i * 7.3) * 64, vy: 2.2 + (i * 37 % 10) / 6, sw: (i * 53 % 10) / 10 * 6.28, k: i % 5, d: (i * 29 % 7) }));

  function frame(f) {
    const dpr = cv.width / BW;
    g.setTransform(1, 0, 0, 1, 0, 0); g.clearRect(0, 0, cv.width, cv.height);
    g.setTransform(dpr, 0, 0, dpr, -BX * dpr, -BY * dpr);
    backdrop(g); stairs(g);
    flag(g, 790, 'IIT', T.acc, T.on, f, 1); flag(g, 936, 'NEET', T.neet, T.neetText, f + 5, -1);
    [[700, 112, 0], [950, 196, 3], [863, 50, 6], [690, 214, 9], [760, 70, 12]].forEach(([x, y, o]) => {
      const s = (Math.sin((f + o) * 0.32) + 1) / 2; star(g, x, y, 2.5 + s * 4, `rgba(226,162,59,${0.3 + s * 0.6})`);
    });
    const ps = pose(Math.min(f, FRAMES - T_REST - 0.001));
    const show = f < FRAMES - T_REST ? ps.alpha : 0;
    ps.feet.forEach((F) => { const y = surf(F.x), lift = y - ANK - F.y; softEllipse(g, F.x + 5, y + 1, 16, 3.5, 0.26 * (1 - clamp(lift / 24)) * show); });
    softEllipse(g, ps.hip.x, surf(ps.hip.x) + 1, 30, 5, 0.10 * show * (1 - clamp(-ps.hop / 20)));
    if (show > 0) {
      if (kcv.width !== cv.width || kcv.height !== cv.height) { kcv.width = cv.width; kcv.height = cv.height; }
      kc.setTransform(1, 0, 0, 1, 0, 0); kc.clearRect(0, 0, kcv.width, kcv.height);
      kc.setTransform(dpr * S, 0, 0, dpr * S, -BX * dpr, -BY * dpr);
      const dv = (p) => ({ x: p.x / S, y: p.y / S });
      drawKid(kc, { ...ps, feet: ps.feet.map(dv), hip: dv(ps.hip) });
      g.save(); g.setTransform(1, 0, 0, 1, 0, 0); g.globalAlpha = show; g.drawImage(kcv, 0, 0); g.restore();
    }
    if (ps.c >= 0 && f < FRAMES - T_REST) {
      const c = ps.c, fade = clamp(1 - (c - 18) / 22), cols = [css(T.acc), '#E2A23B', css(T.neet), '#6C9BD2', '#E07A2E'];
      if (c < 16) { const r = 22 + c * 5, a = 1 - c / 16; for (let i = 0; i < 9; i++) { const q = -Math.PI / 2 + (i - 4) * 0.34; star(g, 863 + Math.cos(q) * r, 150 + Math.sin(q) * r * 0.8, 5, i % 2 ? css(T.acc, a) : `rgba(226,162,59,${a})`); } }
      CONF.forEach((p) => {
        const tc = c - p.d; if (tc < 0) return;
        const y = 70 + tc * p.vy * 2.4, x = p.x + Math.sin(p.sw + tc * 0.35) * 8;
        if (y > topY(NSTEP + 1) - 6) return;
        g.save(); g.globalAlpha = fade; g.translate(x, y); g.rotate(p.sw + tc * 0.4); g.scale(1, Math.abs(Math.cos(tc * 0.5 + p.sw)) + 0.15);
        g.fillStyle = cols[p.k]; g.fillRect(-3, -1.8, 6, 3.6); g.restore();
      });
    }
  }

  // ---------- sizing, theme, loop ----------
  const still = window.matchMedia('(prefers-reduced-motion: reduce)');
  let visible = true, raf = 0, start = performance.now(), lastF = 0;
  function size() {
    const dpr = Math.min(2, window.devicePixelRatio || 1), w = Math.round(Math.min(cv.clientWidth, cv.clientHeight ? cv.clientHeight * BW / BH : cv.clientWidth) * dpr);
    if (w && cv.width !== w) { cv.width = w; cv.height = Math.round(w * BH / BW); }
  }
  const STILL_F = T_IN + SW * NSW + 12;
  function draw() { size(); frame(still.matches ? STILL_F : lastF); }
  function tick(now) {
    raf = 0;
    if (!visible || document.hidden || still.matches) return;
    lastF = ((now - start) / 40) % FRAMES; // 25 frames per second
    size(); frame(lastF);
    raf = requestAnimationFrame(tick);
  }
  const run = () => { if (!raf && visible && !document.hidden && !still.matches) raf = requestAnimationFrame(tick); else if (still.matches) draw(); };
  readTheme();
  new MutationObserver(() => { readTheme(); draw(); }).observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });
  if ('IntersectionObserver' in window) new IntersectionObserver((es) => { visible = es[0].isIntersecting; run(); }).observe(cv);
  document.addEventListener('visibilitychange', run);
  window.addEventListener('resize', draw);
  if (still.addEventListener) still.addEventListener('change', run);
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(draw);
  draw(); run();
})();
