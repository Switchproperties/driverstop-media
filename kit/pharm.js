// Pharmacy business reel: prescription ready, no driver, Mum wants her tablets.
const PH = { skin: "#F0C6A2", skinD: "#D6A17F", hair: "#1F1612", longHair: 1, glasses: 1, top: "#F4F6F8", topL: "#FFFFFF", labcoat: 1, badge: "#1F8A5B",
  pants: "#2F3B4A", pantsL: "#425266", shoe: "#2A2A33", shoeD: "#1A1A22", sole: "#000" };
const MUM2 = { skin: "#F4D2B8", skinD: "#DDB096", hair: "#C9C9D2", longHair: 1, glasses: 1, top: "#C9708E", topL: "#DB8CA6", knit: 1,
  pants: "#5A5F72", pantsL: "#70768A", shoe: "#B07AA8", shoeD: "#8E5E88", sole: "#5A3A58" };
const DCOAT = { ...DC, short: 0, top: "#123E66", topL: "#2A5F94", puffer: 1 }; // Danny with his coat on, finally
const PHW = 680, PSX = 340;
const PSEG = [["hook", 3.2], ["text", 3.4], ["tip", 3.6], ["driver", 3.4], ["mum", 3.4], ["coat", 2.8], ["end", 4.0]];
let _pa = 0; const PT = {}; PSEG.forEach(([k, d]) => { PT[k] = _pa; _pa += d; }); const PHARM_LEN = _pa;

function rxBag(c, x, y, w, h) {
  // white pharmacy bag with a folded top and a green cross label
  c.save(); c.translate(x, y);
  softEll(c, 0, 0, w * .5, 8, .25);
  c.fillStyle = lg(c, -w / 2, 0, w / 2, 0, [0, "#E6EAEE"], [.5, "#FFFFFF"], [1, "#DDE2E7"]); c.fillRect(-w / 2, -h, w, h);
  c.fillStyle = "#EEF1F4"; c.beginPath(); c.moveTo(-w / 2, -h); c.lineTo(-w / 2 + 6, -h - h * .12); c.lineTo(w / 2 - 6, -h - h * .12); c.lineTo(w / 2, -h); c.closePath(); c.fill();
  c.fillStyle = "rgba(0,0,0,.08)"; c.fillRect(-w / 2, -h + h * .08, w, 3);
  const s = w * .34; fillRR(c, -s / 2, -h * .62, s, s, s * .14, "#1F8A5B"); c.fillStyle = "#fff"; c.fillRect(-s * .1, -h * .62 + s * .2, s * .2, s * .6); c.fillRect(-s * .3, -h * .62 + s * .4, s * .6, s * .2);
  c.fillStyle = "rgba(30,40,50,.35)"; c.fillRect(-w * .3, -h * .22, w * .6, 4); c.fillRect(-w * .3, -h * .14, w * .4, 4);
  c.restore();
}
function rxProp(g, x, y) { rxBag(g, x + 30, y + 250, 190, 230); }
function greenCross(c, x, y, s, t) {
  const fl = .85 + .15 * Math.sin(t * 6);
  c.save(); c.globalCompositeOperation = "lighter"; const gl = c.createRadialGradient(x, y, 4, x, y, s * 2.2); gl.addColorStop(0, `rgba(80,255,150,${.35 * fl})`); gl.addColorStop(1, "rgba(80,255,150,0)"); c.fillStyle = gl; c.fillRect(x - s * 2.4, y - s * 2.4, s * 4.8, s * 4.8); c.restore();
  c.fillStyle = `rgba(40,${180 + 60 * fl | 0},110,1)`; c.fillRect(x - s * .3, y - s, s * .6, s * 2); c.fillRect(x - s, y - s * .3, s * 2, s * .6);
  c.fillStyle = "rgba(255,255,255,.35)"; c.fillRect(x - s * .3, y - s, s * .6, s * .2);
}
function hookPanelRx(c, k) {
  if (k <= 0) return; c.save(); c.translate(540, 400); const s = mix(.7, 1, back(k)); c.scale(s, s); c.rotate(-.015); c.globalAlpha = Math.min(1, k * 2);
  softShadow(c, 30, 12, "rgba(0,10,30,.45)"); c.fillStyle = lg(c, 0, -140, 0, 140, [0, "#163E66"], [1, "#0B2340"]); rr(c, -490, -140, 980, 280, 40); c.fill(); noShadow(c);
  txt(c, "Leeds pharmacies", 0, -84, 44, "rgba(255,255,255,.92)", 700);
  txt(c, "Prescription ready,", 0, -8, 84, "#FFFFFF", 800); txt(c, "no driver?", 0, 82, 84, C.cyan, 800);
  c.restore();
}
function shelves(c, x0, x1, y0, rows, t) {
  const R = rng(77), cols = ["#E8F4FF", "#FFFFFF", "#FDEBD3", "#E3F7EC", "#FCE4EC", "#EDE7F6"], stripe = ["#1E7CF2", "#1F8A5B", "#E0453A", "#F2A33A", "#8E5EC9", "#2C8C8C"];
  for (let r = 0; r < rows; r++) {
    const y = y0 + r * 140; c.fillStyle = "#D9CDB8"; c.fillRect(x0, y, x1 - x0, 14); c.fillStyle = "rgba(0,0,0,.12)"; c.fillRect(x0, y + 14, x1 - x0, 6);
    for (let x = x0 + 8; x < x1 - 30;) { const w = 28 + R() * 34, h = 54 + R() * 60, k = (R() * cols.length) | 0; fillRR(c, x, y - h, w, h, 3, cols[k]); c.fillStyle = stripe[(R() * stripe.length) | 0]; c.fillRect(x, y - h + h * .25, w, 8); c.fillStyle = "rgba(0,0,0,.08)"; c.fillRect(x + w - 4, y - h, 4, h); x += w + 4; }
  }
}
function pharmacyInterior(c, t, door) {
  const G = 1600;
  c.fillStyle = lg(c, 0, 200, 0, 1000, [0, "#E6F4EE"], [1, "#D2EADF"]); c.fillRect(-300, 200, 1700, 820);
  c.fillStyle = "#FAFBFA"; c.fillRect(-300, 1000, 1700, 600);
  c.fillStyle = "#1F8A5B"; c.fillRect(-300, 990, 1700, 12);
  fillRR(c, 470, 500, 620, 84, 14, "#1F8A5B"); txt(c, "PRESCRIPTIONS", 780, 544, 46, "#FFFFFF", 800);
  fillRR(c, 456, 600, 648, 700, 10, "#EFE7D8"); shelves(c, 470, 1092, 740, 4, t);
  greenCross(c, 380, 680, 46, t);
  // street door
  const dx = 110, dw = 220, dy = 880;
  fillRR(c, dx - 20, dy - 20, dw + 40, G - dy + 20, 6, "#2C3A36");
  c.fillStyle = lg(c, 0, dy, 0, G, [0, "#1A2848"], [1, "#33476E"]); c.fillRect(dx, dy, dw, G - dy);
  const R = rng(9); c.fillStyle = "rgba(255,255,255,.85)"; for (let i = 0; i < 26; i++) { const sx = dx + R() * dw, sy = dy + ((R() * (G - dy) + t * (60 + R() * 60)) % (G - dy)); c.beginPath(); c.arc(sx, sy, 2 + R() * 3, 0, Math.PI * 2); c.fill(); }
  const lw = dw * (1 - door * .8);
  c.fillStyle = "rgba(170,200,235,.35)"; c.fillRect(dx, dy, lw, G - dy); c.strokeStyle = "#2C3A36"; c.lineWidth = 16; c.strokeRect(dx + 8, dy + 8, lw - 16, G - dy - 16);
  fillRR(c, dx + lw - 34, dy + 300, 12, 90, 5, "#C9CED8");
  // floor
  c.fillStyle = "#D5DAD6"; c.fillRect(-300, G, 1700, 400); c.strokeStyle = "rgba(0,0,0,.06)"; c.lineWidth = 3; for (let x = -300; x < 1400; x += 100) { c.beginPath(); c.moveTo(x, G); c.lineTo(x - 60, G + 400); c.stroke(); }
  c.fillStyle = "rgba(0,0,0,.18)"; c.fillRect(-300, G, 1700, 8);
}
function pharmacyCounter(c, t, ringing, bagOn) {
  c.fillStyle = lg(c, 0, 1380, 0, 1404, [0, "#FFFFFF"], [1, "#E2E6EA"]); c.fillRect(540, 1380, 700, 24);
  c.fillStyle = lg(c, 0, 1404, 0, 1600, [0, "#6CC3A2"], [1, "#4FA585"]); c.fillRect(552, 1404, 690, 196);
  c.fillStyle = "rgba(255,255,255,.5)"; c.fillRect(552, 1446, 690, 6); greenCross(c, 640, 1510, 30, t);
  const jig = ringing ? Math.sin(t * 70) * 3 : 0;
  fillRR(c, 846, 1360, 64, 20, 6, "#22252E");
  c.save(); c.translate(878 + jig, 1362); c.rotate(jig * .02); fillRR(c, -15, -86, 30, 90, 10, "#2E323C"); fillRR(c, -10, -76, 20, 26, 4, ringing ? "#7FE0FF" : "#56606E"); c.fillStyle = "#8A93A3"; for (let i = 0; i < 3; i++) for (let j = 0; j < 2; j++) c.fillRect(-8 + j * 10, -42 + i * 10, 6, 6); c.restore();
  fillRR(c, 930, 1310, 80, 70, 8, "#22252E"); fillRR(c, 938, 1318, 64, 38, 5, "#5AD1FF");
  if (bagOn) rxBag(c, 680, 1380, 110, 134);
}
function pharmacyFront(c, t, x, g, o = {}) {
  const top = g - 700, w = PHW;
  brickWall(c, x, top, x + w, g, "#7A3B2E", 63);
  fillRR(c, x - 6, top - 18, w + 12, 22, 4, "#2A3046"); c.fillStyle = "rgba(240,247,255,.9)"; for (let i = 0; i < 14; i++) { c.beginPath(); c.ellipse(x + 20 + i * 48, top - 18, 30, 11, 0, Math.PI, 0); c.fill(); }
  sashWindow(c, x + 120, top + 90, 130, 170, 0, 1); sashWindow(c, x + 430, top + 90, 130, 170, 1, 1);
  fillRR(c, x + 6, g - 372, w - 12, 372, 6, "#22302C");
  c.fillStyle = lg(c, 0, g - 366, 0, g - 274, [0, "#24A06B"], [1, "#16764E"]); rr(c, x + 14, g - 366, w - 28, 92, 10); c.fill();
  c.strokeStyle = "#FFFFFF"; c.lineWidth = 4; rr(c, x + 22, g - 358, w - 44, 76, 7); c.stroke();
  txt(c, "PHARMACY", x + w / 2 + 30, g - 318, 62, "#FFFFFF", 800); greenCross(c, x + 90, g - 320, 26, t);
  c.fillStyle = "rgba(240,247,255,.85)"; c.fillRect(x + 14, g - 370, w - 28, 7);
  // projecting cross sign on a bracket
  c.fillStyle = "#2A3046"; c.fillRect(x + w - 30, g - 520, 60, 8); greenCross(c, x + w + 30, g - 470, 40, t);
  // window: bright shop inside
  const wx = x + 26, wy = g - 262, ww = 440, wh = 222;
  c.save(); rr(c, wx, wy, ww, wh, 4); c.clip();
  c.fillStyle = lg(c, 0, wy, 0, wy + wh, [0, "#F3FBF7"], [1, "#D9F0E6"]); c.fillRect(wx, wy, ww, wh);
  c.save(); c.translate(wx, wy - 40); c.scale(.42, .42); shelves(c, 20, ww / .42 - 20, 260, 2, t); c.restore();
  if (!o.noStaff) person(c, { x: wx + 300, y: g + 10, s: PS * .95, flip: -1, mouth: o.worried ? "o" : "smile", worry: o.worried ? 1 : 0, gx: .6, aF: .5, eF: 1.2 }, PH);
  c.fillStyle = "#5FB89A"; c.fillRect(wx, wy + wh - 92, ww, 92); c.fillStyle = "#FFFFFF"; c.fillRect(wx, wy + wh - 98, ww, 10);
  c.fillStyle = "rgba(255,255,255,.22)"; c.beginPath(); c.moveTo(wx + 60, wy); c.lineTo(wx + 130, wy); c.lineTo(wx + 40, wy + wh); c.lineTo(wx - 30, wy + wh); c.closePath(); c.fill();
  c.restore();
  c.strokeStyle = "#22302C"; c.lineWidth = 10; c.strokeRect(wx, wy, ww, wh); c.beginPath(); c.moveTo(wx + ww / 2, wy); c.lineTo(wx + ww / 2, wy + wh); c.stroke();
  const dx = x + 494, dw = 156, dy = g - 262;
  fillRR(c, dx, dy, dw, 262, 4, "#3A3F52"); c.fillStyle = lg(c, 0, dy, 0, g, [0, "#F3FBF7"], [1, "#CFE8DD"]); c.fillRect(dx + 14, dy + 14, dw - 28, 234);
  c.fillStyle = "rgba(255,255,255,.3)"; c.fillRect(dx + 26, dy + 20, 16, 220); fillRR(c, dx + 18, dy + 120, 10, 60, 4, "#C9CED8");
  c.fillStyle = "#9AA0B4"; c.fillRect(x, g - 8, w, 10);
}
function streetWorldP(c, t, camX, Z, o) {
  const xmin = camX - 540 / Z - 360, xmax = camX + 540 / Z + 20;
  terraceRow(c, t, -2380, GWD, 0, 8, 0, xmin, xmax);
  pharmacyFront(c, t, PSX, GWD, o);
  terraceRow(c, t, PSX + PHW, GWD, 9, 6, 0, xmin, xmax);
  [-2000, -1380, -760, 1300, 1920].forEach(lx => streetLamp(c, lx, GWD + 64, 620, 1));
  pavementRoadW(c, GWD, -3200, 3200, 1);
}
function inPharmacy(c, cx, cy, z, fn) { c.save(); cam(c, cx, cy, z, 540, 1380); fn(); c.restore(); }
function coolGlow(c) { c.save(); c.globalCompositeOperation = "lighter"; const g = c.createRadialGradient(700, 500, 40, 700, 500, 1100); g.addColorStop(0, "rgba(200,255,230,.12)"); g.addColorStop(1, "rgba(200,255,230,0)"); c.fillStyle = g; c.fillRect(0, 0, W, H); c.restore(); }
function coldPuff(c, u, a, b) { const k = prog(u, a, b); if (k <= 0 || k >= 1) return; for (let i = 0; i < 5; i++) { const px = 300 + k * (260 + i * 40), py = 1500 - i * 110 + Math.sin(k * 4 + i) * 30, r = 80 + k * 140; const g = c.createRadialGradient(px, py, 0, px, py, r); g.addColorStop(0, `rgba(235,244,255,${.35 * (1 - k)})`); g.addColorStop(1, "rgba(235,244,255,0)"); c.fillStyle = g; c.beginPath(); c.arc(px, py, r, 0, Math.PI * 2); c.fill(); } }

// ---------- scenes (each gets its own local time u) ----------
function pHook(c, u) {
  const z = mix(1.7, 1.48, eO(prog(u, 0, .7))), ring = buzzEnv(u, .1, 2.4), talk = u > 1.1 && u < 3.0;
  const OW = { x: 800, y: 1560, s: .48, flip: -1, mouth: talk ? (Math.sin(u * 15) > 0 ? "open" : "flat") : "o", open: .6, gx: u < .9 ? .35 : .2, gy: u < .9 ? .8 : 0, brow: .9, worry: 1, aF: .55, eF: .5, aB: .4, eB: .5, lid: blinkAt(u, [.6]) };
  inPharmacy(c, 600 - 40 * (1 - eO(prog(u, 0, .7))), 1300, z, () => { pharmacyInterior(c, u, 0); person(c, OW, PH); pharmacyCounter(c, u, ring > .05, 1); });
  ringArcs(c, 540 + (878 - (600 - 40 * (1 - eO(prog(u, 0, .7))))) * z, 1380 + (1318 - 1300) * z, ring * 1.3, 60);
  coolGlow(c);
  hookPanelRx(c, prog(u, .05, .35));
  const om = OW._mouth;
  if (om) speechBubble(c, clamp(om.x - 80, 360, 730), om.y - 230, ["Prescription ready.", "No driver.", "Customer's waiting."], back(prog(u, 1.1, 1.35)) * (1 - prog(u, 3.05, 3.2)), clamp(om.x - clamp(om.x - 80, 360, 730), -200, 200), { size: 54 });
}
function pText(c, u) {
  // Danny strolling past, hands in pockets, no coat. Mum texts.
  const x = 530 - 180 * (1.3 - Math.min(u, 1.3)), walking = u < 1.35, Z = 2.3 + (u > 2.4 ? (u - 2.4) * .06 : 0), camX = x + 90 - 30 * eO(prog(u, 1.0, 1.8));
  const out = eIO(prog(u, .55, .85)), look = eO(prog(u, 2.45, 2.6));
  const P = { x, y: GWD + 46, s: PS, mouth: look > .5 ? "o" : "smile", open: .5, gx: look > .5 ? 0 : (out > .5 ? .45 : .7), gy: look > .5 ? -.1 : (out > .5 ? .65 : 0), brow: look > .5 ? 1 : .2, redNose: .9,
    aF: mix(-.15, .95, out), eF: mix(.35, 1.95, out), propF: out > .5 ? phoneProp : null, aB: .1, eB: .45, lid: blinkAt(u, [1.9]) };
  if (walking) { const w = walkPose(u * Math.PI * 2 * 1.6); Object.assign(P, { lF: w.lF, kF: w.kF, lB: w.lB, kB: w.kB, bob: w.bob }); }
  coldSky(c, u, 1920);
  c.save(); cam(c, camX, GWD - 150, Z, 540, 1080); streetWorldP(c, u, camX, Z, { worried: 1 }); person(c, P, DC); c.restore();
  const h = P._hF; ringArcs(c, h.x + 10, h.y - 20, buzzEnv(u, .5, .5) * 1.4, 34);
  snow(c, u, 80, 3, .9); coldGrade(c, .3); frostEdges(c, .8);
  // Mum's text, big
  const k = eO(prog(u, .9, 1.15)) * (1 - eI(prog(u, 2.35, 2.55)));
  if (k > 0) { c.save(); c.globalAlpha = Math.min(1, k * 1.5); c.translate(540, 560 + (1 - k) * 60); const s = mix(.85, 1, back(k)); c.scale(s, s);
    softShadow(c, 34, 12, "rgba(0,0,0,.45)"); fillRR(c, -480, -150, 960, 300, 44, "rgba(255,255,255,.97)"); noShadow(c);
    iconTile(c, -440, -110, 96, "mum"); txt(c, "Mum", -320, -70, 40, "#111", 800, "left"); txt(c, "now", 440, -70, 30, "#8A8F9C", 600, "right");
    txt(c, "DANNY.", -440, 30, 84, "#111", 800, "left"); txt(c, "My tablets.", -440, 112, 72, "#E0453A", 800, "left"); c.restore(); }
  if (look > 0) bang(c, P._mouth.x + 40, P._mouth.y - 300, prog(u, 2.5, 2.75) * (1 - prog(u, 3.2, 3.35)), 1.6);
}
function pTip(c, u) {
  // Danny pokes his head in: download DriverStop and post the job
  const z = 1.48, door = eO(prog(u, 0, .3)) * (1 - eIO(prog(u, 3.2, 3.5)));
  const talk = (u > .3 && u < 1.25) || (u > 1.35 && u < 2.45), phone = eIO(prog(u, 2.1, 2.4)), tap = u > 2.65 && u < 2.75;
  const DA = { x: 260, y: 1600, s: .48, lean: mix(0, .12, eO(prog(u, .05, .35))), mouth: talk ? (Math.sin(u * 15) > -.3 ? "grin" : "open") : "grin", open: .5, gx: .7, gy: 0, brow: .8, redNose: .8, aF: .2, eF: .5, aB: -.1, eB: .4 };
  const OW = { x: 800, y: 1560, s: .48, flip: -1, mouth: u > 1.4 ? "smile" : "o", open: .5, gx: phone > .5 ? .3 : .7, gy: phone > .5 ? .7 : 0, brow: .8, worry: mix(1, .2, prog(u, 1.2, 2.2)),
    aF: mix(.55, .95, phone), eF: mix(.5, 1.7, phone), aB: mix(.4, .9, phone), eB: mix(.5, 1.9, phone) + (tap ? .15 : 0), propF: phone > .3 ? phoneProp : null, gripF: phone > .3 };
  inPharmacy(c, 560, 1300, z, () => { pharmacyInterior(c, u, door); person(c, OW, PH); pharmacyCounter(c, u, 0, 1); person(c, DA, DC); });
  coolGlow(c); coldPuff(c, u, 0, .9);
  if (u > 2.75 && OW._hF) { const h = OW._hF; c.save(); for (let i = 0; i < 4; i++) { const k = (u - 2.75 - i * .2); if (k < 0 || k > .9) continue; c.strokeStyle = `rgba(1,192,251,${.9 * (1 - k / .9)})`; c.lineWidth = 12; c.beginPath(); c.arc(h.x, h.y - 30, 40 + k * 900, 0, Math.PI * 2); c.stroke(); } c.restore(); }
  const dm = DA._mouth;
  speechBubble(c, clamp(dm.x + 120, 330, 720), dm.y - 180, ["Short of a driver?"], back(prog(u, .3, .55)) * (1 - prog(u, 1.25, 1.35)), clamp(dm.x - clamp(dm.x + 120, 330, 720), -240, 240), { size: 62 });
  speechBubble(c, clamp(dm.x + 120, 330, 720), dm.y - 200, ["Download DriverStop", "and post the job."], back(prog(u, 1.35, 1.6)) * (1 - prog(u, 2.45, 2.55)), clamp(dm.x - clamp(dm.x + 120, 330, 720), -240, 240), { size: 58 });
  sticker(c, ["Post the job on *DriverStop.*"], 540, 330, prog(u, 2.75, 3.0), { size: 62 });
}
function pDriver(c, u) {
  // a separate driver walks in for it
  const s = .48, z = 1.45, door = eO(prog(u, .15, .4)) * (1 - eIO(prog(u, 1.2, 1.45))) + eO(prog(u, 2.9, 3.15));
  const walkIn = prog(u, .3, 1.35), took = u > 1.85, out = u > 2.6, talk = u > 1.3 && u < 2.4;
  let DR;
  if (!out) {
    const w = walkIn < 1 ? walkPose(u * Math.PI * 2 * 1.5) : null, reach = eIO(prog(u, 1.5, 1.85));
    DR = { x: mix(130, 560, eO(walkIn)), y: 1626, s, mouth: talk ? (Math.sin(u * 14) > -.2 ? "grin" : "smile") : "smile", open: .4, gx: .7, gy: 0, brow: .5,
      aF: took ? mix(1.15, .3, eIO(prog(u, 1.85, 2.2))) : mix(.25, 1.15, reach), eF: took ? .3 : mix(.4, .25, reach), gripF: 1, propF: took ? rxProp : null, aB: .1, eB: .3 };
    if (w) Object.assign(DR, { lF: w.lF, kF: w.kF, lB: w.lB, kB: w.kB, bob: w.bob, aB: w.aB * .6, aF: -w.aB * .4 });
  } else {
    const w = walkPose((u - 2.6) * Math.PI * 2 * 1.5);
    DR = { x: 560 - (u - 2.6) * 300, y: 1626, s, flip: -1, mouth: "smile", gx: .7, lF: w.lF, kF: w.kF, lB: w.lB, kB: w.kB, bob: w.bob, aB: w.aB * .6, aF: .3, eF: .3, gripF: 1, propF: rxProp };
  }
  const DA = { x: 330, y: 1600, s, flip: u > .3 && u < 1.2 ? -1 : 1, mouth: "grin", open: .4, gx: .7, gy: 0, brow: .7, redNose: .7, aF: .25, eF: .4, aB: -.1, eB: .3 };
  const wave = eO(prog(u, 2.6, 2.85)), wv = Math.sin((u - 2.6) * 10);
  const OW = { x: 800, y: 1560, s, flip: -1, mouth: "grin", open: .6, gx: .7, gy: 0, brow: .8, aF: wave > 0 ? mix(.6, 1.15, wave) + wave * wv * .12 : .6, eF: wave > 0 ? mix(.5, 1.5, wave) + wave * wv * .2 : .5, aB: .4, eB: .5, propF: wave > .3 ? palm(PH, wv) : null };
  inPharmacy(c, 560, 1330, z, () => { pharmacyInterior(c, u, door); person(c, OW, PH); pharmacyCounter(c, u, 0, !took); person(c, DA, DC); person(c, DR, DRV); });
  coolGlow(c); coldPuff(c, u, .15, 1.0); coldPuff(c, u, 2.9, 3.4);
  sticker(c, ["Nearby driver *accepted.*"], 540, 330, prog(u, .05, .3) * (1 - prog(u, 1.2, 1.4)), { size: 62 });
  const rm = DR._mouth;
  if (rm) speechBubble(c, clamp(rm.x + 60, 360, 740), rm.y - 190, ["Here for the", "delivery."], back(prog(u, 1.3, 1.55)) * (1 - prog(u, 2.4, 2.5)), clamp(rm.x - clamp(rm.x + 60, 360, 740), -200, 200), { size: 62 });
}
function pMum(c, u) {
  // the driver knocks at Mum's; Mum gets her tablets
  const z = 1.52 + u * .01, s6 = .48, knock = u > .1 && u < .6 ? Math.max(0, Math.sin((u - .1) * Math.PI * 6)) : 0;
  const open = eO(prog(u, .7, .95)), stepIn = eO(prog(u, .8, 1.0));
  const hand = eIO(prog(u, 1.3, 1.6)), take = eIO(prog(u, 1.55, 1.75)), passed = u > 1.75, retract = eIO(prog(u, 1.8, 2.1)), talk = u > 1.1 && u < 2.7;
  const d = { wall: "brick", wallCol: "#8A4A36", door: "panel", doorCol: "#7A2E3A", frame: "#EEF0F4", num: "12", wreath: 1 };
  const MU = { x: mix(760, 716, stepIn), y: 1600, s: s6, flip: -1, mouth: talk ? (Math.sin(u * 13) > 0 ? "open" : "flat") : "smile", open: .6, gx: .8, gy: .1, brow: talk ? -.2 : .5, frown: talk ? .6 : 0,
    aB: mix(mix(-.1, .95, take), .3, retract), eB: mix(mix(.3, .35, take), 1.2, retract), gripB: 1, propB: passed ? rxProp : null, aF: .2, eF: .3 };
  const DR = { x: 340, y: 1640, s: s6, mouth: "smile", open: .4, gx: .75, gy: -.05, brow: .4,
    aF: passed ? mix(1.15, .2, retract) : (u < .7 ? 1.35 + knock * .12 : mix(.9, 1.15, hand)), eF: passed ? mix(.25, .3, retract) : (u < .7 ? .9 - knock * .5 : mix(.4, .25, hand)), gripF: 1,
    propB: passed ? null : rxProp, gripB: 1, aB: .15, eB: .3 };
  if (u > 1.75) { const w = eO(prog(u, 2.6, 2.85)), wv = Math.sin((u - 2.6) * 10); Object.assign(DR, { aF: mix(DR.aF, 1.15, w) + w * wv * .12, eF: mix(DR.eF, 1.5, w) + w * wv * .2, propF: w > .3 ? palm(DRVHAND, wv) : null }); }
  if (!passed && u > 1.0) Object.assign(DR, { propF: rxProp, propB: null, aB: -.1, eB: .3 });
  c.save(); cam(c, 545, 1360, z, 540, 1380);
  doorFacade2(c, u, open, d);
  if (open > 0) person(c, MU, MUM2);
  person(c, DR, DRV);
  c.restore();
  breath(c, DR._mouth.x, DR._mouth.y, u, .3, 1, .7);
  snow(c, u, 60, 7, .85); coldGrade(c, .22); frostEdges(c, .6);
  const cm = MU._mouth || { x: 760, y: 900 };
  speechBubble(c, Math.min(760, cm.x - 30), cm.y - 190, ["About time.", "I need my tablets."], back(prog(u, 1.1, 1.35)) * (1 - prog(u, 2.75, 2.9)), 60, { size: 60 });
}
function pCoat(c, u) {
  // Danny puts his coat on and texts Mum back
  const x = 530, Z = 2.45 + u * .03, camX = x + 60;
  const on = u > .5, zip = eIO(prog(u, .5, .9)), sent = prog(u, 1.0, 1.25) * (1 - prog(u, 2.5, 2.7)), wink = eIO(prog(u, 2.0, 2.1)) * (1 - eIO(prog(u, 2.45, 2.55)));
  const P = { x, y: GWD + 46, s: PS, mouth: "grin", open: .4, gx: u > 1.9 ? .1 : .45, gy: u > 1.9 ? 0 : .65, brow: .6, redNose: .7, wink,
    aF: u < .9 ? mix(.95, .6, zip) : .95, eF: u < .9 ? mix(1.95, 2.6, zip) : 1.95, propF: u < .45 || u > .95 ? phoneProp : null, aB: -.1, eB: .3, bob: u > .45 && u < .6 ? Math.sin((u - .45) * 40) * 6 : 0 };
  coldSky(c, u, 1920);
  c.save(); cam(c, camX, GWD - 150, Z, 540, 1080); streetWorldP(c, u, camX, Z, {}); person(c, P, on ? DCOAT : DC); c.restore();
  if (u > .4 && u < .9) { const hx = P._mouth.x - 40, hy = P._mouth.y + 220, k = prog(u, .4, .9); c.save(); c.strokeStyle = `rgba(255,255,255,${.9 * (1 - k)})`; c.lineWidth = 8; c.lineCap = "round"; for (let i = 0; i < 6; i++) { const a = i / 6 * Math.PI * 2 + k * 3, r1 = 150 + k * 60, r2 = r1 + 40; c.beginPath(); c.moveTo(hx + Math.cos(a) * r1, hy + Math.sin(a) * r1 * 1.4); c.lineTo(hx + Math.cos(a) * r2, hy + Math.sin(a) * r2 * 1.4); c.stroke(); } c.restore(); }
  snow(c, u, 80, 3, .9); coldGrade(c, .3); frostEdges(c, .8);
  if (sent > 0 && P._hF) { const hx2 = P._hF.x, hy2 = P._hF.y; c.save(); c.translate(clamp(hx2 + 180, 330, 750), hy2 - 230 - (u > 2.3 ? (u - 2.3) * 300 : 0)); const q = back(sent); c.scale(q, q); c.globalAlpha = Math.min(1, sent * 2); softShadow(c, 20, 6, "rgba(0,0,30,.4)"); fillRR(c, -260, -56, 520, 112, 44, "#1E7CF2"); noShadow(c); txt(c, "Sorted. Coat's on.", 0, 2, 54, "#fff", 800); c.restore(); }
  if (P._mouth) sparkles(c, P._mouth.x + 30, P._mouth.y - 120, u, 2.05, 90, 6);
}
function pEnd(c, u) {
  const lt = u, GR = 1120, Z = .85;
  coldSky(c, u, GR);
  const rk = eO(prog(lt, .05, .55));
  c.save(); c.translate(0, (1 - rk) * 500);
  c.save(); cam(c, 540, GR, Z, 540, GR);
  const sx = 540 - PHW / 2;
  terraceRow(c, u, sx - 340 * 3, GR, 4, 3, 0, -2000, 9000);
  pharmacyFront(c, u, sx, GR, { noStaff: 1 });
  terraceRow(c, u, sx + PHW, GR, 10, 3, 0, -2000, 9000);
  c.fillStyle = lg(c, 0, GR, 0, GR + 60, [0, "#A9B2C8"], [1, "#8E97AE"]); c.fillRect(-600, GR, W + 1200, 60); c.fillStyle = "rgba(240,247,255,.7)"; c.fillRect(-600, GR, W + 1200, 7);
  c.fillStyle = lg(c, 0, GR + 60, 0, GR + 900, [0, "#2C3348"], [1, "#141A2C"]); c.fillRect(-600, GR + 60, W + 1600, 1200);
  const wv = Math.sin((lt - .7) * 10) * (1 - prog(lt, 2.4, 3.0)), up = eO(prog(lt, .7, .95));
  const arm = { aF: mix(.25, 1.15, up) + up * wv * .14, eF: mix(.4, 1.5, up) + up * wv * .22 };
  person(c, { x: sx + 572, y: GR - 2, s: PS, flip: -1, mouth: "grin", gx: .4, brow: .6, ...arm, propF: up > .3 ? palm(PH, wv) : null }, PH);
  softEll(c, 254, GR + 44, 50, 6, .3);
  person(c, { x: 250, y: GR + 30, s: PS, mouth: "grin", gx: .15, brow: .6, ...arm, propF: up > .3 ? palm(DRVHAND, wv) : null, aB: .15, eB: .3, gripB: 1, propB: rxProp }, DRV);
  person(c, { x: sx + 420, y: GR + 24, s: PS, mouth: "grin", gx: .1, brow: .6, redNose: .6, ...arm, aB: -.1, eB: .3, propF: up > .3 ? palm(DC, wv) : null, wink: eIO(prog(lt, 2.6, 2.7)) * (1 - eIO(prog(lt, 3.0, 3.1))) }, DCOAT);
  carSide(c, 560, GR + 134, CS, { frost: 1, lights: 1 }); carLightsGlow(c, 560, GR + 134, CS, prog(lt, .6, .7));
  c.restore(); c.restore();
  c.fillStyle = lg(c, 0, 0, 0, 640, [0, "rgba(10,14,36,.92)"], [.7, "rgba(10,14,36,.6)"], [1, "rgba(10,14,36,0)"]); c.fillRect(0, 0, W, 640);
  const L = IMG.logo, lw = 400, lh = lw * L.height / L.width, ly = 190;
  const kp = prog(lt, .05, .6), ky = (1 - elastic(kp)) * -700, kb = { y: 3 / 518, w: 289 / 1043, h: 289 / 518 };
  c.save(); c.translate(540, ly + lh * (kb.y + kb.h / 2) + ky); c.rotate((1 - eO(kp)) * -1.4); c.drawImage(IMG.key, -lw * kb.w / 2, -lh * kb.h / 2, lw * kb.w, lh * kb.h); c.restore();
  const wk = back(prog(lt, .25, .55)); if (wk > 0) { const wy = ly + lh * (324 / 518), ww = lw * (1039 / 1043), wh = lh * (192 / 518); c.save(); c.translate(540, wy + wh); c.scale(wk, wk); c.drawImage(IMG.word, -ww / 2, -wh, ww, wh); c.restore(); }
  const a1 = eO(prog(lt, .5, .8)); c.save(); c.globalAlpha = a1; softShadow(c, 18, 0, "rgba(0,0,30,1)");
  const tag = "On-demand delivery for your business"; c.font = `800 54px ${FONT}`; txt(c, tag, 540, ly + lh + 44 + (1 - a1) * 20, Math.min(54, 54 * 980 / c.measureText(tag).width), "#fff", 800); noShadow(c); c.restore();
  snow(c, u, 60, 9, .8);
  const py = 1300, pk = back(prog(lt, 1.1, 1.4));
  c.save(); c.translate(540, py); c.scale(pk, pk); softShadow(c, 30, 10, "rgba(1,192,251,.55)"); c.fillStyle = lg(c, 0, -64, 0, 64, [0, tone(C.cyan, .18)], [1, C.cyanD]); rr(c, -390, -64, 780, 128, 64); c.fill(); noShadow(c); txt(c, "Download the DriverStop app", 0, 2, 50, "#0B2340", 800); c.restore();
  const a2 = eO(prog(lt, 1.4, 1.7));
  c.save(); c.globalAlpha = a2; softShadow(c, 16, 0, "rgba(0,0,20,1)");
  c.font = `700 40px ${FONT}`; const sl = "Save this for your next busy day", sw = c.measureText(sl).width, bx = 540 - sw / 2 - 30;
  c.fillStyle = "#fff"; c.beginPath(); c.moveTo(bx - 16, py + 92); c.lineTo(bx + 16, py + 92); c.lineTo(bx + 16, py + 134); c.lineTo(bx, py + 120); c.lineTo(bx - 16, py + 134); c.closePath(); c.fill();
  txt(c, sl, 540 + 22, py + 114, 40, "#fff", 700);
  txt(c, "@driverstop.uk", 540, py + 186, 46, "#fff", 800);
  noShadow(c); c.restore();
  fadeIn(c, u + 100, 100, "#0D1430", .2);
}
const PFN = { hook: pHook, text: pText, tip: pTip, driver: pDriver, mum: pMum, coat: pCoat, end: pEnd };
const PTMP = document.createElement("canvas"); PTMP.width = W; PTMP.height = H; const PTX = PTMP.getContext("2d");
VIDS.pharm = (c, t) => {
  window.SHOP = SHOP3;
  let i = 0; while (i < PSEG.length - 1 && t >= PT[PSEG[i + 1][0]]) i++;
  const key = PSEG[i][0], n0 = PT[key], n1 = n0 + PSEG[i][1], XFp = .4;
  const draw = (cc, j) => PFN[PSEG[j][0]](cc, t - PT[PSEG[j][0]]);
  let pair = null;
  if (i < PSEG.length - 2 && key !== "tip" && t > n1 - XFp / 2) pair = [i, i + 1, (t - (n1 - XFp / 2)) / XFp];
  else if (i > 0 && i < PSEG.length - 1 && PSEG[i - 1][0] !== "tip" && t < n0 + XFp / 2) pair = [i - 1, i, (t - (n0 - XFp / 2)) / XFp];
  if (!pair) return draw(c, i);
  draw(c, pair[0]);
  PTX.setTransform(1, 0, 0, 1, 0, 0); PTX.globalAlpha = 1; PTX.globalCompositeOperation = "source-over"; noShadow(PTX); PTX.filter = "none";
  draw(PTX, pair[1]);
  c.save(); c.setTransform(1, 0, 0, 1, 0, 0); c.globalAlpha = eIO(clamp(pair[2])); c.drawImage(PTMP, 0, 0); c.restore();
};
