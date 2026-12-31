// DriverStop reel kit: shapes, Danny, the car, Leeds terraces, phone screens, weather.
const W = 1080, H = 1920, FONT = "PopReel", HUDF = "HudCond";
const C = { cyan: "#01C0FB", cyanD: "#0AA3DA", cyanDD: "#0786B8", navy: "#0E2F4F", navy2: "#173B63", ink: "#0B1A2E", kraft: "#C99A62", kraftD: "#A97B48", yellow: "#F6C744", pink: "#FF5FA2" };
const IMG = {};
const loadImg = (name, src) => new Promise(r => { const i = new Image(); i.onload = () => { IMG[name] = i; r(); }; i.src = src; });
window.ready = Promise.all([
  ...Object.entries(window.DATA || {}).map(([k, v]) => loadImg(k, v)),
  ...["800 40px PopReel", "700 40px PopReel", "600 40px PopReel", "italic 800 40px HudCond", "700 40px HudCond"].map(f => document.fonts.load(f, "AZaz£&°-")),
]);

// ---------- maths ----------
const clamp = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v));
const mix = (a, b, t) => a + (b - a) * t;
const prog = (t, a, b) => clamp((t - a) / (b - a));
const eO = t => 1 - Math.pow(1 - t, 3), eI = t => t * t * t, eIO = t => t < .5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
const back = t => { const c1 = 1.70158, c3 = c1 + 1; return t <= 0 ? 0 : 1 + c3 * Math.pow(t - 1, 3) + c1 * Math.pow(t - 1, 2); };
const elastic = t => t <= 0 ? 0 : t >= 1 ? 1 : Math.pow(2, -10 * t) * Math.sin((t * 10 - .75) * (2 * Math.PI / 3)) + 1;
function rng(seed) { let s = (seed >>> 0) || 1; return () => (s = (s * 1664525 + 1013904223) >>> 0) / 4294967296; }
const blinkAt = (t, ts) => ts.reduce((m, b) => Math.max(m, Math.max(0, 1 - Math.abs(t - b) / .07)), 0);

// ---------- colour and shapes ----------
function hexRgb(h) { h = h.replace("#", ""); if (h.length === 3) h = h.split("").map(x => x + x).join(""); const n = parseInt(h, 16); return [n >> 16 & 255, n >> 8 & 255, n & 255]; }
function tone(h, k) { if (!h.startsWith("#")) return h; const [r, g, b] = hexRgb(h), f = v => Math.round(k >= 0 ? v + (255 - v) * k : v * (1 + k)); return `rgb(${f(r)},${f(g)},${f(b)})`; }
function rgba(h, a) { const [r, g, b] = hexRgb(h); return `rgba(${r},${g},${b},${a})`; }
function lg(c, x0, y0, x1, y1, ...st) { const g = c.createLinearGradient(x0, y0, x1, y1); st.forEach(([o, col]) => g.addColorStop(o, col)); return g; }
function rr(c, x, y, w, h, r) { c.beginPath(); c.roundRect(x, y, w, h, r); }
function fillRR(c, x, y, w, h, r, f) { rr(c, x, y, w, h, r); c.fillStyle = f; c.fill(); }
function circle(c, x, y, r, f) { c.beginPath(); c.arc(x, y, Math.max(0, r), 0, Math.PI * 2); c.fillStyle = f; c.fill(); }
function ell(c, x, y, rx, ry, f, rot = 0) { c.beginPath(); c.ellipse(x, y, Math.max(0, rx), Math.max(0, ry), rot, 0, Math.PI * 2); c.fillStyle = f; c.fill(); }
function softShadow(c, blur, oy, col) { c.shadowColor = col; c.shadowBlur = blur; c.shadowOffsetX = 0; c.shadowOffsetY = oy; }
function noShadow(c) { c.shadowColor = "transparent"; c.shadowBlur = 0; c.shadowOffsetY = 0; }
function txt(c, s, x, y, size, col, w = 800, align = "center") { c.font = `${w} ${size}px ${FONT}`; c.textAlign = align; c.textBaseline = "middle"; c.fillStyle = col; c.fillText(s, x, y); }
function softEll(c, x, y, rx, ry, a, col = "10,15,35") { const g = c.createRadialGradient(x, y, 0, x, y, rx); g.addColorStop(0, `rgba(${col},${a})`); g.addColorStop(1, `rgba(${col},0)`); c.save(); c.translate(x, y); c.scale(1, ry / rx); c.translate(-x, -y); c.fillStyle = g; c.fillRect(x - rx, y - rx, rx * 2, rx * 2); c.restore(); }
const _tint = {};
function keyIcon(c, x, y, s, col = "#fff", rot = 0) {
  let im = IMG.key;
  if (col !== "#fff") { if (!_tint[col]) { const o = document.createElement("canvas"); o.width = im.width; o.height = im.height; const g = o.getContext("2d"); g.drawImage(im, 0, 0); g.globalCompositeOperation = "source-in"; g.fillStyle = col; g.fillRect(0, 0, o.width, o.height); _tint[col] = o; } im = _tint[col]; }
  c.save(); c.translate(x, y); c.rotate(rot); c.drawImage(im, -s / 2, -s / 2, s, s); c.restore();
}
function wrapLines(c, s, maxW) { const words = s.split(" "), out = []; let line = ""; words.forEach(w => { const tst = line ? line + " " + w : w; if (c.measureText(tst).width > maxW && line) { out.push(line); line = w; } else line = tst; }); if (line) out.push(line); return out; }

// ---------- people ----------
const STYLE = {
  danny: { skin: "#F2C9A6", skinD: "#D9A885", hair: "#4B2E1E", top: "#123E66", topL: "#2A5F94", pants: "#183D66", pantsL: "#2E5A8C", shoe: "#FFFFFF", shoeD: "#D8E6EE", sole: "#0B2340", vest: true, cap: true, stubble: true },
  cust: { skin: "#F4CFB0", skinD: "#DDAE8C", hair: "#9A9AA4", top: "#C98A2E", topL: "#E0A848", pants: "#3E4A5A", pantsL: "#566578", shoe: "#7A4E8C", shoeD: "#5E3A6E", sole: "#3A2440", beard: "#B9B9C2", bald: true, knit: true },
};
function walkPose(ph) {
  const s = Math.sin(ph), c2 = Math.cos(ph);
  return { lF: s * .42, kF: Math.max(0, -c2) * .55 + .06, lB: -s * .42, kB: Math.max(0, c2) * .55 + .06, aF: -s * .36, aB: s * .36, eF: .38, eB: .38, bob: Math.abs(c2) * 12 };
}
function limb(c, x, y, a1, l1, bend, l2, w, col, hi) {
  const x1 = x + Math.sin(a1) * l1, y1 = y + Math.cos(a1) * l1, a = a1 + bend, x2 = x1 + Math.sin(a) * l2, y2 = y1 + Math.cos(a) * l2;
  c.lineCap = "round"; c.lineJoin = "round"; c.strokeStyle = col; c.lineWidth = w;
  c.beginPath(); c.moveTo(x, y); c.lineTo(x1, y1); c.lineTo(x2, y2); c.stroke();
  if (hi) { c.strokeStyle = hi; c.lineWidth = w * .16; c.beginPath(); const o = w * .22; c.moveTo(x + o * Math.cos(a1), y - o * Math.sin(a1)); c.lineTo(x1 + o * Math.cos((a1 + a) / 2), y1 - o * Math.sin((a1 + a) / 2)); c.lineTo(x2 + o * Math.cos(a) * .9, y2 - o * Math.sin(a) * .9); c.stroke(); }
  return { x1, y1, x2, y2, a };
}
function drawShoe(c, x, y, ang, ST) {
  c.save(); c.translate(x, y); c.rotate(ang);
  fillRR(c, -48, -4, 166, 18, 9, ST.sole); c.fillStyle = "rgba(255,255,255,.25)"; c.fillRect(-40, -3, 150, 3);
  c.fillStyle = lg(c, 0, -52, 0, 0, [0, ST.shoe], [1, ST.shoeD]);
  c.beginPath(); c.moveTo(-46, -2); c.lineTo(-46, -36); c.quadraticCurveTo(-44, -52, -22, -52); c.lineTo(6, -50); c.quadraticCurveTo(36, -36, 66, -32); c.quadraticCurveTo(114, -28, 116, -8); c.lineTo(116, -2); c.closePath(); c.fill();
  c.strokeStyle = "rgba(0,0,0,.14)"; c.lineWidth = 3; c.stroke();
  c.fillStyle = "rgba(0,0,0,.28)"; c.beginPath(); c.ellipse(-16, -50, 22, 6, 0, 0, Math.PI * 2); c.fill();
  c.strokeStyle = "rgba(0,0,0,.2)"; c.lineWidth = 3; c.lineCap = "round"; [0, 1, 2].forEach(i => { c.beginPath(); c.moveTo(14 + i * 13, -44 + i * 3); c.lineTo(24 + i * 13, -36 + i * 3); c.stroke(); });
  if (ST.vest) { c.strokeStyle = C.cyan; c.lineWidth = 8; c.lineCap = "round"; c.beginPath(); c.moveTo(-8, -10); c.quadraticCurveTo(40, -16, 82, -38); c.stroke(); c.strokeStyle = "rgba(120,140,160,.5)"; c.lineWidth = 3; [0, 1, 2].forEach(i => { c.beginPath(); c.moveTo(60 + i * 12, -40); c.lineTo(70 + i * 12, -30); c.stroke(); }); }
  c.restore();
}
function drawLeg(c, x, y, a, k, ST, isBack) {
  const col = isBack ? tone(ST.pants, -.22) : ST.pants, hi = isBack ? null : ST.pantsL;
  const kx = x + Math.sin(a) * 172, ky = y + Math.cos(a) * 172, fx = kx + Math.sin(a - k) * 160, fy = ky + Math.cos(a - k) * 160;
  const L = limb(c, x, y, a, 172, -k, 124, 76, col, hi);
  drawShoe(c, fx - 6, fy + 2, Math.min(.35, Math.max(-.35, (a - k) * .6)), isBack ? { ...ST, shoe: ST.shoeD, shoeD: tone(ST.shoeD, -.1) } : ST);
  return { ...L, x2: fx, y2: fy };
}
function hand(c, x, y, ST, grip, ang = 0) {
  const sk = ST.glove || ST.skin, skD = ST.glove ? tone(ST.glove, -.25) : ST.skinD;
  if (!grip) { circle(c, x, y, 27, skD); circle(c, x - 1, y - 1, 25, sk); return; }
  c.save(); c.translate(x, y); c.rotate(ang);
  circle(c, -6, 0, 26, sk);
  for (let i = 0; i < 4; i++) { fillRR(c, 2, -26 + i * 13, 38, 14, 7, skD); fillRR(c, 2, -26 + i * 13, 36, 12, 6, sk); }
  c.restore();
}
function drawArm(c, x, y, a, e, ST, isBack, prop, grip) {
  const col = isBack ? tone(ST.top, -.25) : ST.top, hi = isBack ? null : ST.topL;
  let L;
  if (ST.short) {
    // bare arm with a short T-shirt sleeve over the top
    const sk = isBack ? ST.skinD : ST.skin;
    limb(c, x, y, a, 150, e, 140, 44, tone(sk, -.14));
    L = limb(c, x, y, a, 150, e, 140, 37, sk, isBack ? null : tone(ST.skin, .1));
    c.save(); c.translate(x, y); c.rotate(-a);
    fillRR(c, -30, -26, 60, 96, [24, 24, 8, 8], col);
    if (!isBack) { c.fillStyle = "rgba(255,255,255,.14)"; c.fillRect(8, -10, 8, 70); }
    c.fillStyle = ST.cuff ? (isBack ? tone(ST.cuff, -.2) : ST.cuff) : (isBack ? tone(C.cyan, -.25) : C.cyan); c.fillRect(-30, 58, 60, 12);
    c.restore();
  } else L = limb(c, x, y, a, 150, e, 140, 46, col, hi);
  if (prop) prop(c, L.x2, L.y2, L.a);
  hand(c, L.x2, L.y2, isBack ? { ...ST, skin: ST.skinD, skinD: tone(ST.skinD, -.1) } : ST, grip, L.a - Math.PI / 2);
  return L;
}
function drawTorso(c, ST) {
  // the top underneath
  c.fillStyle = ST.top; rr(c, -92, -728, 196, 330, 56); c.fill();
  if (ST.knit) {
    c.fillStyle = lg(c, -100, 0, 112, 0, [0, tone(ST.top, -.12)], [.5, ST.top], [1, tone(ST.top, .1)]); rr(c, -100, -730, 212, 372, [70, 70, 34, 34]); c.fill();
    c.strokeStyle = "rgba(0,0,0,.08)"; c.lineWidth = 4; for (let x = -84; x < 108; x += 18) { c.beginPath(); c.moveTo(x, -700); c.lineTo(x, -380); c.stroke(); }
    fillRR(c, -100, -392, 212, 34, 16, tone(ST.top, -.1));
    return;
  }
  if (!ST.vest) {
    c.fillStyle = lg(c, -100, 0, 112, 0, [0, tone(ST.top, -.1)], [1, tone(ST.top, .1)]); rr(c, -100, -730, 212, 370, [70, 70, 34, 34]); c.fill();
    if (ST.labcoat) { c.strokeStyle = "rgba(0,0,0,.14)"; c.lineWidth = 5; c.beginPath(); c.moveTo(-6, -726); c.lineTo(46, -600); c.lineTo(46, -380); c.stroke(); fillRR(c, 54, -560, 46, 54, 6, "rgba(0,0,0,.06)"); fillRR(c, 64, -580, 6, 34, 3, "#1E7CF2"); }
    if (ST.badge) { fillRR(c, 62, -652, 42, 24, 4, ST.badge); c.fillStyle = "#fff"; c.fillRect(68, -644, 28, 4); }
    if (ST.puffer) { c.strokeStyle = "rgba(0,0,0,.14)"; c.lineWidth = 5; for (let y = -680; y < -380; y += 52) { c.beginPath(); c.moveTo(-96, y); c.quadraticCurveTo(6, y + 12, 108, y); c.stroke(); } c.fillStyle = "rgba(255,255,255,.18)"; c.fillRect(40, -720, 6, 350); }
    if (ST.apron) {
      const ac = ST.apronCol || "#FFFFFF";
      c.fillStyle = lg(c, 0, -660, 0, -300, [0, tone(ac, .08)], [1, tone(ac, -.1)]); rr(c, 4, -664, 112, 380, [20, 30, 24, 24]); c.fill();
      c.fillStyle = tone(ac, -.15); c.fillRect(-100, -520, 214, 14);
      if (ST.apronCol) { c.strokeStyle = tone(ac, -.1); c.lineWidth = 12; c.lineCap = "round"; c.beginPath(); c.moveTo(16, -660); c.quadraticCurveTo(0, -700, -30, -716); c.stroke(); fillRR(c, 34, -470, 70, 64, 10, tone(ac, -.2)); c.fillStyle = "rgba(255,255,255,.18)"; c.fillRect(34, -470, 70, 6); }
    }
    return;
  }
  c.fillStyle = lg(c, -100, 0, 114, 0, [0, tone(C.cyan, -.08)], [.45, C.cyan], [1, tone(C.cyan, .1)]);
  rr(c, -100, -728, 214, 366, [64, 64, 38, 38]); c.fill();
  c.strokeStyle = "rgba(0,70,120,.28)"; c.lineWidth = 4; c.beginPath(); c.moveTo(44, -712); c.lineTo(44, -366); c.stroke();
  [-512, -452].forEach(y => {
    c.fillStyle = "#F4F8FB"; c.fillRect(-100, y, 214, 20);
    c.fillStyle = "rgba(150,165,180,.7)"; for (let x = -96; x < 112; x += 13) c.fillRect(x, y + 2, 4, 16);
    c.fillStyle = C.yellow; c.fillRect(-100, y + 22, 214, 6);
  });
  fillRR(c, -74, -426, 52, 38, 10, "rgba(0,70,120,.2)"); fillRR(c, 54, -426, 52, 38, 10, "rgba(0,70,120,.2)");
  keyIcon(c, 64, -612, 70, "#fff", -.62);
}
function drawCollar(c, ST, k) {
  if (ST.scarf) {
    // a chunky knitted scarf with a tail hanging down the front
    c.fillStyle = ST.scarf; rr(c, -76, -760, 166, 70, 34); c.fill();
    c.fillStyle = tone(ST.scarf, -.15); rr(c, 40, -726, 44, 170, 16); c.fill();
    c.fillStyle = "rgba(255,255,255,.75)"; [0, 1, 2].forEach(i => c.fillRect(40, -640 + i * 22, 44, 9));
    c.fillStyle = "rgba(0,0,0,.12)"; for (let i = 0; i < 6; i++) c.fillRect(-60 + i * 26, -754, 4, 58);
    return;
  }
  if (ST.short) {
    // a thin polo collar popped up: high at the back, low at the front so the throat still shows
    const h = mix(16, 64, k);
    c.fillStyle = lg(c, 0, -722 - h, 0, -704, [0, tone(ST.top, .1)], [1, tone(ST.top, -.08)]);
    c.beginPath(); c.moveTo(-54, -704); c.lineTo(-58 - k * 4, -722 - h); c.quadraticCurveTo(-14, -732 - h, 22, -720 - h * .78); c.lineTo(58 + k * 8, -712 - h * .22); c.lineTo(44, -700); c.closePath(); c.fill();
    c.strokeStyle = C.cyan; c.lineWidth = 6; c.lineCap = "round"; c.beginPath(); c.moveTo(-58 - k * 4, -722 - h); c.quadraticCurveTo(-14, -732 - h, 22, -720 - h * .78); c.lineTo(58 + k * 8, -712 - h * .22); c.stroke();
    return;
  }
  const h = mix(26, 92, k), w0 = mix(62, 78, k);
  c.fillStyle = lg(c, 0, -722 - h, 0, -706, [0, tone(ST.top, .08)], [1, tone(ST.top, -.1)]);
  c.beginPath(); c.moveTo(-w0 + 8, -706); c.lineTo(-w0 + 4 - k * 6, -722 - h * .9); c.quadraticCurveTo(10, -730 - h, w0 + 24 + k * 30, -716 - h * .82); c.lineTo(w0 + 20, -704); c.closePath(); c.fill();
  c.strokeStyle = "rgba(255,255,255,.18)"; c.lineWidth = 4; c.beginPath(); c.moveTo(-w0 + 8, -722 - h * .75); c.quadraticCurveTo(10, -728 - h * .9, w0 + 20 + k * 28, -714 - h * .7); c.stroke();
}
function drawHead(c, P, ST) {
  const hx = 12, hy = -140, R = 128, Ry = 136;
  // hair behind
  if (!ST.bald) ell(c, hx - 50, hy + 4, 96, 114, ST.hair);
  if (ST.longHair) { c.fillStyle = ST.hair; c.beginPath(); c.moveTo(hx + 10, hy - 150); c.bezierCurveTo(hx - 190, hy - 150, hx - 180, hy + 70, hx - 160, hy + 250); c.quadraticCurveTo(hx - 90, hy + 280, hx - 6, hy + 220); c.lineTo(hx + 20, hy + 40); c.closePath(); c.fill(); }
  c.fillStyle = lg(c, hx - R, 0, hx + R, 0, [0, ST.skinD], [.38, ST.skin], [1, tone(ST.skin, .07)]);
  c.beginPath(); c.ellipse(hx, hy, R, Ry, 0, 0, Math.PI * 2); c.fill();
  c.save(); c.beginPath(); c.ellipse(hx, hy, R, Ry, 0, 0, Math.PI * 2); c.clip();
  if (ST.stubble) { c.fillStyle = rgba(ST.skinD, .4); c.beginPath(); c.moveTo(hx - 40, hy + 70); c.quadraticCurveTo(hx + 40, hy + 40, hx + 140, hy + 34); c.lineTo(hx + 140, hy + 170); c.lineTo(hx - 70, hy + 170); c.closePath(); c.fill(); }
  if (ST.beard) { c.fillStyle = ST.beard; c.beginPath(); c.moveTo(hx - 30, hy + 20); c.quadraticCurveTo(hx + 60, hy + 34, hx + 140, hy + 26); c.lineTo(hx + 140, hy + 170); c.lineTo(hx - 70, hy + 170); c.closePath(); c.fill(); }
  if (!ST.bald) { c.fillStyle = ST.hair; c.beginPath(); c.moveTo(hx - R - 10, hy + 40); c.lineTo(hx - R - 10, hy - 140); c.lineTo(hx + 30, hy - 140); c.quadraticCurveTo(hx - 20, hy - 70, hx - 18, hy + 6); c.quadraticCurveTo(hx - 50, hy + 20, hx - 78, hy + 56); c.closePath(); c.fill(); }
  else { c.fillStyle = ST.hair; c.beginPath(); c.moveTo(hx - R - 10, hy + 50); c.lineTo(hx - R - 10, hy - 30); c.quadraticCurveTo(hx - 60, hy - 50, hx - 20, hy - 26); c.quadraticCurveTo(hx - 30, hy + 10, hx - 70, hy + 60); c.closePath(); c.fill(); c.fillStyle = "rgba(255,255,255,.18)"; ell(c, hx + 10, hy - 100, 60, 22, "rgba(255,255,255,.16)", -.2); }
  if (ST.shortHair && !ST.cap) { c.fillStyle = ST.hair; c.beginPath(); c.moveTo(hx - R - 12, hy + 14); c.quadraticCurveTo(hx - R - 6, hy - 150, hx + 16, hy - 146); c.quadraticCurveTo(hx + 112, hy - 146, hx + R + 8, hy - 70); c.quadraticCurveTo(hx + 76, hy - 104, hx + 34, hy - 98); c.quadraticCurveTo(hx - 38, hy - 86, hx - 66, hy + 8); c.closePath(); c.fill(); c.fillStyle = "rgba(255,255,255,.12)"; c.beginPath(); c.ellipse(hx + 10, hy - 122, 50, 12, -.1, 0, Math.PI * 2); c.fill(); }
  if (ST.longHair) { c.fillStyle = ST.hair; c.beginPath(); c.moveTo(hx - R - 10, hy - 30); c.quadraticCurveTo(hx - 20, hy - 190, hx + R + 20, hy - 70); c.quadraticCurveTo(hx + 60, hy - 96, hx + 10, hy - 92); c.quadraticCurveTo(hx - 50, hy - 60, hx - 80, hy + 10); c.closePath(); c.fill(); }
  c.restore();
  ell(c, hx - 48, hy + 8, 27, 35, ST.skin); ell(c, hx - 47, hy + 10, 15, 22, ST.skinD);
  if (ST.earring) circle(c, hx - 50, hy + 50, 9, ST.earring);
  // cheeks
  const bl = c.createRadialGradient(hx + 52, hy + 24, 4, hx + 52, hy + 24, 40); bl.addColorStop(0, "rgba(240,120,110,.42)"); bl.addColorStop(1, "rgba(240,120,110,0)"); c.fillStyle = bl; c.fillRect(hx + 10, hy - 20, 90, 90);
  if (ST.freckles) { c.fillStyle = "rgba(165,85,45,.55)"; [[40, 22], [56, 30], [70, 20], [96, 26], [110, 34], [84, 36], [62, 40]].forEach(([dx, dy]) => circle(c, hx + dx, hy + dy, 3.4, c.fillStyle)); }
  // eyes
  const gx = P.gx * 8, gy = P.gy * 9;
  [[hx + 34, hy - 26, 26, 31], [hx + 92, hy - 28, 23, 29]].forEach(([ex, ey, rx, ry], ei) => {
    ell(c, ex, ey, rx, ry, "#FFFFFF");
    c.save(); c.beginPath(); c.ellipse(ex, ey, rx, ry, 0, 0, Math.PI * 2); c.clip();
    circle(c, ex + gx, ey + gy, 16, "#6E4325"); circle(c, ex + gx, ey + gy, 12, "#4A2A16"); circle(c, ex + gx, ey + gy, 8, "#140B07"); circle(c, ex + gx - 5, ey + gy - 6, 4.5, "#FFFFFF");
    const lid = Math.max(P.lid || 0, P.lidHalf || 0, ei === 1 ? (P.wink || 0) : 0);
    if (lid > 0) { c.fillStyle = ST.skin; c.fillRect(ex - rx - 2, ey - ry - 2, rx * 2 + 4, (ry * 2 + 4) * lid); c.fillStyle = tone(ST.skinD, -.2); c.fillRect(ex - rx - 2, ey - ry - 2 + (ry * 2 + 4) * lid - 3, rx * 2 + 4, 4); }
    c.restore();
    if (ei === 1 && (P.wink || 0) > .9) { c.strokeStyle = tone(ST.skinD, -.4); c.lineWidth = 6; c.lineCap = "round"; c.beginPath(); c.moveTo(ex - rx, ey + 2); c.quadraticCurveTo(ex, ey + 14, ex + rx, ey); c.stroke(); }
    if (ST.glasses) { c.strokeStyle = "#1E3550"; c.lineWidth = 7; c.beginPath(); c.ellipse(ex, ey, rx + 7, ry + 5, 0, 0, Math.PI * 2); c.stroke(); }
  });
  // brows
  c.strokeStyle = ST.bald ? tone(ST.hair, -.3) : tone(ST.hair, -.1); c.lineWidth = 8; c.lineCap = "round";
  const by = hy - 72 - P.brow * 10, w = P.worry || 0;
  c.beginPath(); c.moveTo(hx + 16, by + 4 + w * 6); c.lineTo(hx + 50, by - w * 6); c.stroke();
  c.beginPath(); c.moveTo(hx + 78, by - 1 - w * 6); c.lineTo(hx + 106, by + 3 + w * 4); c.stroke();
  // nose
  c.strokeStyle = tone(ST.skinD, -.12); c.lineWidth = 5; c.beginPath(); c.moveTo(hx + 116, hy - 4); c.quadraticCurveTo(hx + 128, hy + 12, hx + 112, hy + 18); c.stroke();
  if (P.redNose) { const rn = c.createRadialGradient(hx + 122, hy + 8, 2, hx + 122, hy + 8, 22); rn.addColorStop(0, `rgba(235,80,80,${.55 * P.redNose})`); rn.addColorStop(1, "rgba(235,80,80,0)"); c.fillStyle = rn; c.fillRect(hx + 96, hy - 16, 52, 52); }
  // mouth
  const mx = hx + 80, my = hy + 56, o = P.open;
  if (P.mouth === "open") {
    c.fillStyle = "#6E1D2A"; c.beginPath(); c.moveTo(mx - 36, my - 4); c.lineTo(mx + 30, my - 9); c.quadraticCurveTo(mx + 26, my + 18 + 26 * o, mx - 4, my + 16 + 22 * o); c.quadraticCurveTo(mx - 30, my + 12 + 12 * o, mx - 36, my - 4); c.fill();
    c.save(); c.clip(); c.fillStyle = "#FFFFFF"; c.fillRect(mx - 40, my - 12, 76, 13); ell(c, mx - 2, my + 22 + 22 * o, 24, 12 + 6 * o, "#E8656C"); c.restore();
  } else if (P.mouth === "o") { ell(c, mx - 2, my + 6, 11 + 6 * o, 13 + 8 * o, "#6E1D2A"); }
  else if (P.mouth === "flat") { c.strokeStyle = "#6E1D2A"; c.lineWidth = 7; c.lineCap = "round"; c.beginPath(); c.moveTo(mx - 26, my + 4); c.quadraticCurveTo(mx, my + 1 + (P.frown || 0) * -6, mx + 22, my + 6 + (P.frown || 0) * 6); c.stroke(); }
  else if (P.mouth === "grin") { c.fillStyle = "#6E1D2A"; c.beginPath(); c.moveTo(mx - 38, my - 6); c.quadraticCurveTo(mx, my + 2, mx + 32, my - 12); c.quadraticCurveTo(mx + 20, my + 22, mx - 6, my + 22); c.quadraticCurveTo(mx - 30, my + 18, mx - 38, my - 6); c.fill(); c.save(); c.clip(); c.fillStyle = "#fff"; c.fillRect(mx - 40, my - 14, 76, 18); c.restore(); }
  else { c.strokeStyle = "#6E1D2A"; c.lineWidth = 7; c.lineCap = "round"; c.beginPath(); c.moveTo(mx - 30, my); c.quadraticCurveTo(mx, my + 16, mx + 26, my - 4); c.stroke(); }
  // cap
  if (ST.cap && P.cap !== 0) {
    const cy0 = hy - 34;
    if (ST.capBack) { c.save(); c.translate(2 * hx, 0); c.scale(-1, 1); }
    const cc = ST.capCol || C.cyan;
    c.fillStyle = lg(c, hx - 130, hy - 150, hx + 130, cy0, [0, tone(cc, -.1)], [.6, cc], [1, tone(cc, .14)]);
    c.beginPath(); c.moveTo(hx - 134, cy0 + 8); c.bezierCurveTo(hx - 140, hy - 120, hx - 60, hy - 160, hx + 6, hy - 158); c.bezierCurveTo(hx + 90, hy - 156, hx + 132, hy - 100, hx + 136, cy0 - 6); c.quadraticCurveTo(hx, cy0 - 18, hx - 134, cy0 + 8); c.fill();
    c.strokeStyle = "rgba(0,90,140,.3)"; c.lineWidth = 3.5; c.beginPath(); c.moveTo(hx + 4, hy - 156); c.quadraticCurveTo(hx - 70, hy - 110, hx - 92, cy0 - 2); c.moveTo(hx + 4, hy - 156); c.quadraticCurveTo(hx + 50, hy - 100, hx + 60, cy0 - 12); c.stroke();
    circle(c, hx + 4, hy - 158, 10, ST.capCol ? tone(cc, -.2) : C.cyanD);
    c.fillStyle = lg(c, 0, cy0 - 26, 0, cy0 + 4, [0, tone(cc, .06)], [1, ST.capCol ? tone(cc, -.3) : C.cyanDD]);
    c.beginPath(); c.moveTo(hx + 96, cy0 - 14); c.bezierCurveTo(hx + 150, cy0 - 30, hx + 214, cy0 - 26, hx + 222, cy0 - 10); c.quadraticCurveTo(hx + 226, cy0 + 2, hx + 206, cy0 + 2); c.quadraticCurveTo(hx + 150, cy0 - 6, hx + 100, cy0 + 2); c.closePath(); c.fill();
    if (!ST.capCol) keyIcon(c, hx + 40, hy - 104, 74, "#fff", -.55);
    else if (ST.capBadge && !ST.capBack) { circle(c, hx + 40, hy - 104, 30, ST.capBadge); }
    if (ST.capBack) {
      c.restore();
      c.fillStyle = ST.hair; c.beginPath(); c.moveTo(hx + 66, cy0 + 2); c.quadraticCurveTo(hx + 100, cy0 - 18, hx + 130, cy0 + 4); c.quadraticCurveTo(hx + 104, cy0 + 22, hx + 66, cy0 + 2); c.fill();
      c.fillStyle = tone(ST.capCol || C.cyan, -.35); c.beginPath(); c.ellipse(hx + 92, cy0 - 6, 24, 15, 0, Math.PI, 0); c.fill();
    }
  }
  if (ST.knitHat) {
    c.save(); c.translate(0, -52);
    c.fillStyle = ST.knitHat; c.beginPath(); c.moveTo(hx - 132, hy - 20); c.bezierCurveTo(hx - 136, hy - 150, hx + 130, hy - 160, hx + 132, hy - 30); c.closePath(); c.fill();
    fillRR(c, hx - 140, hy - 50, 280, 44, 22, "#F2F2F4"); circle(c, hx - 2, hy - 140, 28, "#F2F2F4");
    c.restore();
  }
}
function person(c, P0, ST) {
  const P = { s: .5, flip: 1, lean: 0, headTilt: 0, gx: .6, gy: 0, lid: 0, brow: 0, mouth: "smile", open: .5, aF: .15, eF: .25, aB: -.12, eB: .25, lF: 0, kF: 0, lB: 0, kB: 0, collar: 0, bob: 0, shiver: 0, shiverT: 0, ...P0 };
  c.save(); c.translate(P.x + (P.shiver ? Math.sin(P.shiverT * 90) * 3 * P.shiver : 0), P.y - P.bob * P.s); c.scale(P.flip * P.s, P.s);
  drawLeg(c, -26, -372, P.lB, P.kB, ST, true);
  drawLeg(c, 22, -372, P.lF, P.kF, ST, false);
  c.save(); c.translate(0, -372); c.rotate(P.lean); c.translate(0, 372);
  const LB = drawArm(c, -16, -690, P.aB, P.eB, ST, true, P.propB, P.gripB); const mb = c.getTransform(), hb = mb.transformPoint(new DOMPoint(LB.x2, LB.y2)); P0._hB = { x: hb.x, y: hb.y };
  drawTorso(c, ST);
  if (P.collar < .35) drawCollar(c, ST, P.collar);
  c.save(); c.translate(8, -722); c.rotate(P.headTilt); c.translate(0, P.headDrop || 0); drawHead(c, P, ST); c.restore();
  if (P.collar >= .35) drawCollar(c, ST, P.collar);
  const L = drawArm(c, 16, -688, P.aF, P.eF, ST, false, P.propF, P.gripF);
  const m = c.getTransform(), hp = m.transformPoint(new DOMPoint(L.x2, L.y2)), hd = m.transformPoint(new DOMPoint(8 + 12 + 80, -722 - 140 + 56));
  P0._hF = { x: hp.x, y: hp.y }; P0._mouth = { x: hd.x, y: hd.y };
  c.restore(); c.restore();
  return P;
}
// the paper delivery bag, centre bottom at (x, y)
function bag(c, x, y, w, h) {
  c.save(); c.translate(x, y);
  c.fillStyle = lg(c, -w / 2, 0, w / 2, 0, [0, C.kraftD], [.5, C.kraft], [1, tone(C.kraft, .08)]); c.fillRect(-w / 2, -h, w, h);
  c.fillStyle = tone(C.kraftD, -.05); c.beginPath(); c.moveTo(-w / 2, -h); for (let i = 0; i <= 8; i++) c.lineTo(-w / 2 + w * i / 8, -h - (i % 2 ? 12 : 0)); c.lineTo(w / 2, -h + 14); c.lineTo(-w / 2, -h + 14); c.closePath(); c.fill();
  c.strokeStyle = "rgba(90,60,30,.35)"; c.lineWidth = 3; c.beginPath(); c.moveTo(-w * .1, -h * .55); c.lineTo(-w * .1, -h * .12); c.moveTo(-w * .32, -h * .32); c.lineTo(w * .22, -h * .32); c.stroke();
  c.restore();
}

// ---------- the car, side on, facing right; (x, y) is the ground under its middle ----------
function carSide(c, x, y, s, o = {}) {
  const body = o.col || "#F6F7F9", dist = o.dist || 0;
  c.save(); c.translate(x, y); c.scale(s, s);
  softEll(c, 0, 0, 300, 26, .45);
  c.save(); c.translate(0, o.bob || 0);
  const path = new Path2D();
  path.moveTo(-252, -46); path.lineTo(-262, -118); path.quadraticCurveTo(-262, -150, -240, -156); path.lineTo(-214, -246);
  path.quadraticCurveTo(-206, -264, -184, -264); path.lineTo(26, -264); path.quadraticCurveTo(46, -264, 60, -252); path.lineTo(142, -162);
  path.lineTo(236, -148); path.quadraticCurveTo(264, -142, 264, -112); path.lineTo(264, -62); path.quadraticCurveTo(264, -44, 246, -44); path.closePath();
  c.fillStyle = lg(c, 0, -264, 0, -44, [0, tone(body, .06)], [.55, body], [1, tone(body, -.14)]); c.fill(path);
  c.strokeStyle = "rgba(20,40,70,.18)"; c.lineWidth = 3; c.stroke(path);
  // windows
  const win = (pts) => { const p = new Path2D(); pts.forEach(([a, b], i) => i ? p.lineTo(a, b) : p.moveTo(a, b)); p.closePath(); return p; };
  const wr = win([[-204, -162], [-190, -244], [-62, -244], [-62, -162]]), wf = win([[-48, -162], [-48, -244], [36, -244], [118, -162]]);
  [wr, wf].forEach(p => { c.fillStyle = lg(c, 0, -244, 0, -162, [0, "#7FA6BF"], [1, "#4A6E8A"]); c.fill(p); });
  if (o.driver) { c.save(); c.clip(wf); o.driver(c); c.restore(); }
  [wr, wf].forEach(p => { c.save(); c.clip(p); c.fillStyle = "rgba(255,255,255,.28)"; c.beginPath(); c.moveTo(-170, -244); c.lineTo(-130, -244); c.lineTo(-180, -162); c.lineTo(-220, -162); c.closePath(); c.moveTo(0, -244); c.lineTo(30, -244); c.lineTo(-20, -162); c.lineTo(-50, -162); c.closePath(); c.fill(); c.restore(); });
  if (o.frost && o.frostGlass !== 0) { c.save(); c.globalAlpha = o.frost; [wr, wf].forEach(p => { c.save(); c.clip(p); c.fillStyle = "rgba(230,240,250,.55)"; c.fillRect(-220, -250, 360, 100); c.restore(); }); c.restore(); }
  c.strokeStyle = "rgba(20,40,70,.22)"; c.lineWidth = 3; c.beginPath(); c.moveTo(-55, -162); c.lineTo(-55, -50); c.moveTo(128, -156); c.lineTo(128, -50); c.moveTo(-200, -160); c.lineTo(-210, -60); c.stroke();
  fillRR(c, -44, -142, 30, 9, 4, "rgba(20,40,70,.45)"); fillRR(c, 92, -142, 30, 9, 4, "rgba(20,40,70,.45)");
  c.fillStyle = C.cyan; c.fillRect(-256, -84, 518, 12);
  fillRR(c, 112, -182, 26, 16, 5, tone(body, -.12));
  fillRR(c, 238, -128, 26, 30, 8, o.lights ? "#FFF6D8" : "#E4E2DA");
  fillRR(c, -264, -138, 14, 40, 5, o.brake ? "#FF3B3B" : "#C0262E");
  fillRR(c, 240, -66, 28, 18, 6, "#B9C2CC"); fillRR(c, -268, -66, 28, 18, 6, "#B9C2CC");
  if (o.frost) { c.fillStyle = `rgba(240,248,255,${.9 * o.frost})`; c.beginPath(); c.moveTo(-210, -262); for (let i = 0; i <= 24; i++) c.lineTo(-210 + i * 10, -264 - (i % 3 ? 6 : 12)); c.lineTo(36, -262); c.closePath(); c.fill(); c.beginPath(); c.moveTo(142, -160); for (let i = 0; i <= 9; i++) c.lineTo(142 + i * 10, -158 - (i % 2 ? 5 : 9)); c.lineTo(236, -150); c.closePath(); c.fill(); }
  c.restore();
  [[-160, -54], [166, -54]].forEach(([wx, wy]) => {
    circle(c, wx, wy, 62, "#1A2232"); circle(c, wx, wy, 52, "#22262E"); circle(c, wx, wy, 34, "#C9D1DA"); circle(c, wx, wy, 30, "#AEB8C3");
    c.save(); c.translate(wx, wy); c.rotate(dist / 52); c.strokeStyle = "#6F7C8A"; c.lineWidth = 7; c.lineCap = "round"; for (let i = 0; i < 5; i++) { c.rotate(Math.PI * 2 / 5); c.beginPath(); c.moveTo(0, 4); c.lineTo(0, 27); c.stroke(); } c.restore();
    circle(c, wx, wy, 8, "#52606E");
  });
  c.restore();
}
function carLightsGlow(c, x, y, s, k) {
  if (k <= 0) return; const hx = x + 254 * s, hy = y - 113 * s;
  c.save(); c.globalCompositeOperation = "lighter";
  const g = c.createRadialGradient(hx, hy, 2, hx, hy, 140 * s); g.addColorStop(0, `rgba(255,240,200,${.8 * k})`); g.addColorStop(1, "rgba(255,240,200,0)"); c.fillStyle = g; c.fillRect(hx - 140 * s, hy - 140 * s, 280 * s, 280 * s);
  const b = c.createLinearGradient(hx, 0, hx + 520 * s, 0); b.addColorStop(0, `rgba(255,240,200,${.28 * k})`); b.addColorStop(1, "rgba(255,240,200,0)"); c.fillStyle = b; c.beginPath(); c.moveTo(hx, hy - 10 * s); c.lineTo(hx + 520 * s, hy - 90 * s); c.lineTo(hx + 520 * s, hy + 120 * s); c.lineTo(hx, hy + 14 * s); c.closePath(); c.fill();
  c.restore();
}

// ---------- Leeds terraces ----------
const BRICK = ["#7A3B2E", "#844234", "#6E3428", "#8A4A38"];
function brickWall(c, x0, y0, x1, y1, base, seed) {
  c.fillStyle = base; c.fillRect(x0, y0, x1 - x0, y1 - y0);
  const R = rng(seed); c.fillStyle = "rgba(0,0,0,.12)";
  for (let y = y0, r = 0; y < y1; y += 22, r++) { c.fillRect(x0, y, x1 - x0, 2); for (let x = x0 + (r % 2 ? 24 : 0); x < x1; x += 48) c.fillRect(x, y, 2, 22); }
  for (let i = 0; i < (x1 - x0) * (y1 - y0) / 9000; i++) { c.fillStyle = R() > .5 ? "rgba(255,255,255,.04)" : "rgba(0,0,0,.06)"; const bx = x0 + Math.floor(R() * (x1 - x0) / 48) * 48, by = y0 + Math.floor(R() * (y1 - y0) / 22) * 22; c.fillRect(bx + 2, by + 2, 46, 20); }
}
function sashWindow(c, x, y, w, h, lit, frost) {
  fillRR(c, x - 14, y - 14, w + 28, h + 22, 4, "#5A5F86");
  if (lit) { c.fillStyle = lg(c, 0, y, 0, y + h, [0, "#FFE7A6"], [1, "#F7B860"]); c.fillRect(x, y, w, h); c.fillStyle = "rgba(190,100,40,.35)"; c.fillRect(x, y, w * .18, h); c.fillRect(x + w * .82, y, w * .18, h); }
  else { c.fillStyle = lg(c, 0, y, 0, y + h, [0, "#2A3352"], [1, "#1A2038"]); c.fillRect(x, y, w, h); c.fillStyle = "rgba(255,255,255,.07)"; c.beginPath(); c.moveTo(x + w * .2, y); c.lineTo(x + w * .45, y); c.lineTo(x, y + h * .5); c.lineTo(x, y + h * .2); c.closePath(); c.fill(); }
  c.fillStyle = "#EEF1F6"; c.fillRect(x + w / 2 - 4, y, 8, h); c.fillRect(x, y + h * .5 - 4, w, 8);
  fillRR(c, x - 22, y + h + 6, w + 44, 16, 3, "#C9CCD8");
  if (frost) { c.fillStyle = `rgba(245,250,255,${frost})`; fillRR(c, x - 22, y + h + 2, w + 44, 7, 3, `rgba(245,250,255,${frost})`); c.save(); c.globalAlpha = frost * .5; c.fillStyle = "#EAF3FB"; c.beginPath(); c.moveTo(x, y + h); c.quadraticCurveTo(x + w * .3, y + h - 20, x + w * .5, y + h - 8); c.quadraticCurveTo(x + w * .75, y + h - 24, x + w, y + h); c.closePath(); c.fill(); c.restore(); }
}
function terraceHouse(c, x, ground, o = {}) {
  // one house, 340 wide; ground = pavement line
  const w = 340, top = ground - 700;
  brickWall(c, x, top, x + w, ground, BRICK[(o.n || 0) % 4], 7 + (o.n || 0));
  c.fillStyle = "rgba(0,0,0,.25)"; c.fillRect(x + w - 3, top, 3, ground - top);
  sashWindow(c, x + 40, top + 90, 110, 170, o.lit1, o.frost); sashWindow(c, x + 190, top + 90, 110, 170, o.lit2, o.frost);
  sashWindow(c, x + 170, ground - 330, 140, 190, o.lit3, o.frost);
  // door
  const dx = x + 36, dw = 112, dy = ground - 300;
  fillRR(c, dx - 12, dy - 70, dw + 24, 300 + 70, [6, 6, 0, 0], "#5A5F86");
  c.fillStyle = o.lit3 || o.fan ? "#F5C565" : "#2A3352"; c.fillRect(dx, dy - 58, dw, 50);
  c.fillStyle = "#EEF1F6"; c.fillRect(dx + dw / 3 - 2, dy - 58, 4, 50); c.fillRect(dx + dw * 2 / 3 - 2, dy - 58, 4, 50);
  if (o.num) { fillRR(c, dx + dw / 2 - 26, dy - 52, 52, 36, 4, "#fff"); txt(c, String(o.num), dx + dw / 2, dy - 33, 24, "#14213D", 800); }
  if (!o.doorOpen) {
    c.fillStyle = lg(c, dx, 0, dx + dw, 0, [0, tone(o.door || "#2C3E66", .06)], [1, tone(o.door || "#2C3E66", -.12)]); c.fillRect(dx, dy, dw, 300);
    c.strokeStyle = "rgba(0,0,0,.25)"; c.lineWidth = 3; c.strokeRect(dx + 14, dy + 16, dw - 28, 110); c.strokeRect(dx + 14, dy + 150, dw - 28, 130);
    fillRR(c, dx + 22, dy + 128, 52, 10, 4, "#C9A04E"); circle(c, dx + dw - 18, dy + 150, 7, "#C9A04E");
  }
  // gutter and the roof edge with frost
  c.fillStyle = "#2B2F45"; c.fillRect(x - 4, top - 18, w + 8, 18);
  c.fillStyle = lg(c, 0, top - 120, 0, top - 18, [0, "#3E4460"], [1, "#2E3350"]); c.beginPath(); c.moveTo(x - 4, top - 18); c.lineTo(x + 20, top - 120); c.lineTo(x + w - 20, top - 120); c.lineTo(x + w + 4, top - 18); c.closePath(); c.fill();
  if (o.frost) { c.fillStyle = `rgba(240,247,255,${.85 * o.frost})`; c.beginPath(); c.moveTo(x + 20, top - 120); c.lineTo(x + w - 20, top - 120); c.lineTo(x + w - 14, top - 96); for (let i = 12; i >= 0; i--) c.lineTo(x + 26 + i * (w - 52) / 12, top - 100 + (i % 2 ? 4 : 10)); c.closePath(); c.fill(); }
  if (o.n % 2 === 0) { c.fillStyle = "#6E3428"; c.fillRect(x + w - 60, top - 190, 80, 72); c.fillStyle = "#2B2F45"; c.fillRect(x + w - 66, top - 196, 92, 12); c.fillStyle = "#8A4A38"; c.fillRect(x + w - 50, top - 222, 22, 28); c.fillRect(x + w - 14, top - 222, 22, 28); if (o.frost) { c.fillStyle = `rgba(240,247,255,${.8 * o.frost})`; c.fillRect(x + w - 66, top - 202, 92, 6); } }
  return { dx, dw, dy };
}
function streetLamp(c, x, ground, h = 520, on = 1) {
  c.fillStyle = "#26304A"; c.fillRect(x - 7, ground - h, 14, h); fillRR(c, x - 16, ground - 26, 32, 26, 4, "#26304A");
  c.fillStyle = "#26304A"; c.beginPath(); c.moveTo(x, ground - h); c.quadraticCurveTo(x + 10, ground - h - 30, x + 60, ground - h - 26); c.lineTo(x + 60, ground - h - 14); c.quadraticCurveTo(x + 14, ground - h - 18, x + 7, ground - h + 10); c.closePath(); c.fill();
  ell(c, x + 66, ground - h - 14, 34, 12, "#26304A"); ell(c, x + 66, ground - h - 8, 24, 7, on ? "#FFE8B0" : "#888");
  if (on) { c.save(); c.globalCompositeOperation = "lighter"; const g = c.createRadialGradient(x + 66, ground - h, 4, x + 66, ground - h, 220); g.addColorStop(0, "rgba(255,214,140,.55)"); g.addColorStop(1, "rgba(255,200,120,0)"); c.fillStyle = g; c.fillRect(x - 160, ground - h - 220, 440, 440);
    const cone = c.createLinearGradient(0, ground - h, 0, ground); cone.addColorStop(0, "rgba(255,214,140,.22)"); cone.addColorStop(1, "rgba(255,214,140,.04)"); c.fillStyle = cone; c.beginPath(); c.moveTo(x + 46, ground - h - 4); c.lineTo(x + 86, ground - h - 4); c.lineTo(x + 230, ground); c.lineTo(x - 100, ground); c.closePath(); c.fill(); c.restore(); }
}
function pavementRoad(c, ground, scroll, frost) {
  c.fillStyle = lg(c, 0, ground, 0, ground + 70, [0, "#8E97AE"], [1, "#77819A"]); c.fillRect(0, ground, W, 70);
  c.fillStyle = "rgba(20,25,45,.18)"; for (let x = -((scroll % 140) + 140); x < W + 140; x += 140) c.fillRect(x, ground, 3, 70);
  c.fillStyle = "#B5BCCD"; c.fillRect(0, ground + 70, W, 14); c.fillStyle = "#5D6680"; c.fillRect(0, ground + 84, W, 8);
  c.fillStyle = lg(c, 0, ground + 92, 0, H, [0, "#2C3348"], [1, "#1A1F30"]); c.fillRect(0, ground + 92, W, H - ground);
  c.fillStyle = "rgba(255,255,255,.75)"; for (let x = -((scroll % 260) + 260); x < W + 260; x += 260) c.fillRect(x, ground + 330, 150, 12);
  if (frost) { const R = rng(41); c.fillStyle = `rgba(235,244,255,${.5 * frost})`; for (let i = 0; i < 160; i++) { const fx = ((R() * 2400 - scroll) % 2400 + 2400) % 2400 - 200, fy = ground + R() * 72; c.fillRect(fx, fy, 2 + R() * 4, 2); } c.fillStyle = `rgba(235,244,255,${.65 * frost})`; c.fillRect(0, ground + 66, W, 5); }
}

// ---------- weather and air ----------
function snow(c, t, n = 90, seed = 3, k = 1, wind = 40) {
  const R = rng(seed);
  for (let i = 0; i < n; i++) {
    const z = .4 + R() * .9, sp = 60 + 90 * z, x0 = R() * (W + 200) - 100, y0 = R() * H, ph = R() * 6.28;
    const y = (y0 + t * sp) % (H + 60) - 30, x = ((x0 + t * wind * z + Math.sin(t * 1.3 + ph) * 18) % (W + 200) + W + 200) % (W + 200) - 100;
    c.globalAlpha = k * (.35 + .5 * z); circle(c, x, y, 2.2 + 3.4 * z, "#FFFFFF");
  }
  c.globalAlpha = 1;
}
function breath(c, x, y, t, t0, dir = 1, big = 1) {
  const u = (t - t0) / (1.1 * big); if (u < 0 || u > 1) return;
  c.save();
  for (let i = 0; i < 4; i++) {
    const k = clamp(u * 1.3 - i * .1); if (k <= 0) continue;
    const px = x + dir * (20 + 120 * big * eO(k)) + i * dir * 10, py = y - 30 * big * k - i * 6, r = (14 + 46 * big * eO(k)) * (1 - i * .12);
    const g = c.createRadialGradient(px, py, 0, px, py, r); g.addColorStop(0, `rgba(240,246,255,${.5 * (1 - k)})`); g.addColorStop(1, "rgba(240,246,255,0)");
    c.fillStyle = g; c.beginPath(); c.arc(px, py, r, 0, Math.PI * 2); c.fill();
  }
  c.restore();
}
function coldGrade(c, k = 1) {
  c.save(); c.globalCompositeOperation = "multiply"; c.globalAlpha = k;
  c.fillStyle = lg(c, 0, 0, 0, H, [0, "#B8C6E8"], [.6, "#C9D3EC"], [1, "#A8B4D6"]); c.fillRect(0, 0, W, H); c.restore();
}
function frostEdges(c, k = 1) {
  if (k <= 0) return; c.save(); c.globalAlpha = k;
  const g = c.createRadialGradient(540, 960, 500, 540, 960, 1150); g.addColorStop(0, "rgba(220,235,255,0)"); g.addColorStop(1, "rgba(220,235,255,.38)"); c.fillStyle = g; c.fillRect(0, 0, W, H); c.restore();
}
function finish(c, t) {
  c.save(); c.globalCompositeOperation = "multiply";
  const v = c.createRadialGradient(540, 960, 600, 540, 960, 1250); v.addColorStop(0, "rgba(255,255,255,1)"); v.addColorStop(1, "rgba(150,160,190,1)"); c.fillStyle = v; c.fillRect(0, 0, W, H); c.restore();
}
function fadeIn(c, t, t0, col, d) { const k = 1 - prog(t, t0, t0 + d); if (k <= 0 || t < t0) return; c.save(); c.globalAlpha = k; c.fillStyle = col; c.fillRect(0, 0, W, H); c.restore(); }

// ---------- stickers, bubbles and phones ----------
function sticker(c, lines, x, y, k, o = {}) {
  if (k <= 0) return;
  c.save(); c.translate(x, y); const s = mix(.6, 1, back(k)); c.scale(s, s); c.rotate(o.rot ?? -.02); c.globalAlpha = Math.min(1, k * 2);
  const fs = o.size || 64; c.font = `800 ${fs}px ${FONT}`;
  const wMax = Math.max(...lines.map(l => c.measureText(l.replace(/\*/g, "")).width)), lh = fs * 1.18, h = lines.length * lh + 44, w = wMax + 80;
  softShadow(c, 30, 12, "rgba(0,10,30,.45)"); c.fillStyle = lg(c, 0, -h / 2, 0, h / 2, [0, "#163E66"], [1, "#0B2340"]); rr(c, -w / 2, -h / 2, w, h, 36); c.fill(); noShadow(c);
  c.strokeStyle = "rgba(255,255,255,.14)"; c.lineWidth = 2; rr(c, -w / 2 + 1, -h / 2 + 1, w - 2, h - 2, 35); c.stroke();
  lines.forEach((l, i) => {
    const y2 = -h / 2 + 22 + lh * (i + .5);
    if (l.includes("*")) { const parts = l.split("*"); let tw = 0; parts.forEach(p => tw += c.measureText(p).width); let xx = -tw / 2; parts.forEach((p, j) => { txt(c, p, xx, y2, fs, j % 2 ? C.cyan : "#fff", 800, "left"); xx += c.measureText(p).width; }); }
    else txt(c, l, 0, y2, fs, "#fff", 800);
  });
  c.restore();
}
function speechBubble(c, x, y, lines, k, tailX, o = {}) {
  if (k <= 0) return;
  const fs = o.size || 50; c.font = `800 ${fs}px ${FONT}`;
  const lh = fs * 1.2, w = Math.max(...lines.map(l => c.measureText(l).width)) + 70, h = lines.length * lh + 46;
  c.save(); c.translate(x, y); const s = back(k); c.scale(s, s); c.globalAlpha = Math.min(1, k * 2);
  softShadow(c, 26, 10, "rgba(0,10,30,.4)"); c.fillStyle = o.fill || "#FFFFFF"; rr(c, -w / 2, -h, w, h, 34); c.fill();
  c.beginPath(); const tx = (tailX ?? 0); c.moveTo(tx - 26, -6); c.lineTo(tx + 26, -6); c.lineTo(tx + (o.tailDx ?? 10), 40); c.closePath(); c.fill(); noShadow(c);
  lines.forEach((l, i) => txt(c, l, 0, -h + 23 + lh * (i + .5), fs, o.col || "#10213A", 800));
  c.restore();
}
function phoneFrame(c, cx, cy, s, rot, screen) {
  const w = 520, h = 1060;
  c.save(); c.translate(cx, cy); c.rotate(rot); c.scale(s, s);
  softShadow(c, 60, 30, "rgba(0,8,25,.55)"); fillRR(c, -w / 2 - 18, -h / 2 - 18, w + 36, h + 36, 78, "#101624"); noShadow(c);
  fillRR(c, -w / 2 - 12, -h / 2 - 12, w + 24, h + 24, 72, "#1C2436");
  c.save(); rr(c, -w / 2, -h / 2, w, h, 62); c.clip(); screen(c, w, h); c.restore();
  fillRR(c, -70, -h / 2 + 18, 140, 36, 18, "#06080E");
  c.restore();
}
function iconTile(c, x, y, size, kind) {
  if (kind === "ds") { fillRR(c, x, y, size, size, size * .24, C.cyan); keyIcon(c, x + size / 2, y + size / 2, size * .7, "#fff"); }
  else { c.fillStyle = lg(c, x, y, x, y + size, [0, "#FF8FB8"], [1, "#E8547E"]); rr(c, x, y, size, size, size / 2); c.fill(); txt(c, "M", x + size / 2, y + size / 2 + 2, size * .5, "#fff", 800); }
}
