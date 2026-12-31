// "Don't fear, DriverStop is here" reel. Danny off duty, Mum on the phone, a takeaway drowning in orders.
const TD = { b1: 7.0, b2: 8.0, b3: 9.4, c: 10.4, d: 14.6, e: 17.2, f: 19.8, g: 22.4, h: 25.6, i: 27.8, end: 32.2 };
const DC = { ...D, vest: false, cap: false, top: "#6F7A8F", topL: "#8893A8", pants: "#2F4F7F", pantsL: "#43679C", cuff: "#5D677A", shortHair: 1 }; // Danny off duty: plain tee and jeans
// the lad behind the counter: ginger, glasses, freckles, cap on backwards, so he looks nothing like Danny
const STAFF3 = { ...STAFF2, hair: "#C2652A", glasses: 1, freckles: 1, capBack: 1, skin: "#F7D7BF", skinD: "#E2B597" };
const SHOP3 = { ...SHOP_THEME, staff: STAFF3 };
// the driver in DriverStop uniform: cap and hi vis vest like Danny, but long auburn hair, long sleeves, navy scarf and gloves
const DRV = { ...STYLE.danny, stubble: false, skin: "#F3CCAE", skinD: "#DCAA8A", hair: "#7A4A2A", longHair: 1, scarf: "#123E66", glove: "#1B2A44" };
const DRVHAND = { skin: DRV.glove, skinD: tone(DRV.glove, -.25) };
const BUSY_THEME = { ...SHOP3, busy: 1 };
const GWD = 1000, SXD = 340;

function dannyX(t) { return -830 + 200 * Math.min(t, 6.6) + 40 * eO(prog(t, 6.6, 7.0)); }
function streetWorldD(c, t, camX, Z) {
  const xmin = camX - 540 / Z - 360, xmax = camX + 540 / Z + 20;
  terraceRow(c, t, -2380, GWD, 0, 8, 0, xmin, xmax);
  takeawayFront(c, t, SXD, GWD);
  terraceRow(c, t, SXD + SHOPW, GWD, 9, 6, 0, xmin, xmax);
  [-2000, -1380, -760, 1300, 1920].forEach(lx => streetLamp(c, lx, GWD + 64, 620, 1));
  pavementRoadW(c, GWD, -3200, 3200, 1);
}
function parkedD(c) { [[-1900, "#8A2E2E"], [-1150, "#2C3E6B"], [1500, "#B9BCC6"]].forEach(([px, col]) => carSide(c, px, GWD + 152, CS, { col, frost: 1 })); }
function shoutBubble(c, x, y, lines, k, tx, ty) {
  if (k <= 0) return; const s = back(k);
  c.save(); c.globalAlpha = Math.min(1, k * 2);
  c.font = `800 52px ${FONT}`; const w = Math.max(...lines.map(l => c.measureText(l).width)) + 120, h = lines.length * 62 + 90;
  c.translate(x, y); c.scale(s, s);
  // a jagged "shouting" bubble with a tail to the phone
  softShadow(c, 24, 8, "rgba(0,0,30,.4)");
  c.fillStyle = "#FFFFFF"; c.beginPath(); const N = 26;
  for (let i = 0; i <= N; i++) { const a = i / N * Math.PI * 2, r = i % 2 ? .86 : 1.06, px = Math.cos(a) * w / 2 * r, py = Math.sin(a) * h / 2 * r; i ? c.lineTo(px, py) : c.moveTo(px, py); }
  c.closePath(); c.fill();
  c.beginPath(); c.moveTo(-40, h * .38); c.lineTo((tx - x) / s, (ty - y) / s); c.lineTo(30, h * .4); c.closePath(); c.fill(); noShadow(c);
  c.strokeStyle = "#E0453A"; c.lineWidth = 6; c.beginPath();
  for (let i = 0; i <= N; i++) { const a = i / N * Math.PI * 2, r = i % 2 ? .86 : 1.06, px = Math.cos(a) * w / 2 * r, py = Math.sin(a) * h / 2 * r; i ? c.lineTo(px, py) : c.moveTo(px, py); }
  c.closePath(); c.stroke();
  lines.forEach((l, i) => txt(c, l, 0, -((lines.length - 1) * 62) / 2 + i * 62 + 2, 52, i === lines.length - 1 && l === l.toUpperCase() ? "#E0453A" : "#10213A", 800));
  c.restore();
}
function sparkles(c, x, y, t, t0, r = 160, n = 6) {
  const k = prog(t, t0, t0 + .7); if (k <= 0 || k >= 1) return;
  for (let i = 0; i < n; i++) { const a = i / n * Math.PI * 2 + t0, d = r * eO(k), sz = 26 * (1 - k) + 6, px = x + Math.cos(a) * d, py = y + Math.sin(a) * d;
    c.save(); c.translate(px, py); c.rotate(k * 2); c.fillStyle = i % 2 ? C.cyan : "#FFFFFF"; c.globalAlpha = 1 - k * .7; c.beginPath(); for (let j = 0; j < 8; j++) { const rr2 = j % 2 ? sz * .32 : sz; c.lineTo(Math.cos(j / 8 * Math.PI * 2) * rr2, Math.sin(j / 8 * Math.PI * 2) * rr2); } c.closePath(); c.fill(); c.restore(); }
}
function jobSticker(c, k) {
  if (k <= 0) return; c.save(); c.translate(540, 330); const s = back(k); c.scale(s, s); c.globalAlpha = Math.min(1, k * 2);
  softShadow(c, 24, 8, "rgba(0,10,30,.45)"); fillRR(c, -300, -62, 600, 124, 62, "#0B2340"); noShadow(c);
  iconTile(c, -282, -46, 92, "ds"); txt(c, "New job nearby", 52, 2, 54, "#FFFFFF", 800); c.restore();
}
function glassOverlay(c, t) {
  c.fillStyle = "rgba(170,200,235,.12)"; c.fillRect(0, 0, W, H);
  c.save(); c.globalAlpha = .16; c.fillStyle = "#FFFFFF"; [[120, 260], [420, 120], [760, 200]].forEach(([x, w]) => { c.beginPath(); c.moveTo(x, 0); c.lineTo(x + w, 0); c.lineTo(x + w - 700, H); c.lineTo(x - 700, H); c.closePath(); c.fill(); }); c.restore();
  const fr = c.createLinearGradient(0, H - 420, 0, H); fr.addColorStop(0, "rgba(235,244,255,0)"); fr.addColorStop(1, "rgba(235,244,255,.55)"); c.fillStyle = fr; c.fillRect(0, H - 420, W, 420);
  frostEdges(c, 1);
  c.fillStyle = "#1F2A28"; c.fillRect(0, 0, W, 70); c.fillRect(0, H - 90, W, 90); c.fillRect(0, 0, 60, H); c.fillRect(W - 60, 0, 60, H);
  fillRR(c, W - 300, 110, 200, 80, 12, "#141820"); c.save(); softShadow(c, 18, 0, "rgba(255,60,60,1)"); txt(c, "OPEN", W - 200, 152, 50, "#FF5A5A", 800); noShadow(c); c.restore();
}
function storeScreen(c, w, h, t, tGet, tOpen) {
  c.fillStyle = "#FFFFFF"; c.fillRect(-w / 2, -h / 2, w, h);
  c.save(); c.translate(-w / 2, -h / 2);
  statusBar(c, w, false);
  if (t > tOpen + .12) {
    // the app opening: a cyan splash with the logo
    const k = eO(prog(t, tOpen + .12, tOpen + .45)); c.fillStyle = lg(c, 0, 0, 0, h, [0, tone(C.cyan, .1)], [1, C.cyanD]); c.fillRect(0, 0, w, h);
    const L = IMG.logo, lw = 300 * (.8 + .2 * back(k)), lh = lw * L.height / L.width; c.globalAlpha = k; c.drawImage(L, w / 2 - lw / 2, h / 2 - lh / 2, lw, lh); c.restore(); return;
  }
  txt(c, "Search", 70, 112, 26, "#1E7CF2", 700, "left"); c.strokeStyle = "#1E7CF2"; c.lineWidth = 5; c.lineCap = "round"; c.beginPath(); c.moveTo(48, 100); c.lineTo(38, 112); c.lineTo(48, 124); c.stroke();
  c.fillStyle = lg(c, 0, 160, 0, 340, [0, tone(C.cyan, .12)], [1, C.cyanD]); rr(c, 36, 160, 180, 180, 40); c.fill();
  c.drawImage(IMG.key, 36 + 30, 160 + 30, 120, 120);
  txt(c, "DriverStop", 240, 208, 40, "#111", 800, "left"); txt(c, "Delivery Drivers", 240, 248, 23, "#7A7F8C", 600, "left"); txt(c, "on Demand", 240, 276, 23, "#7A7F8C", 600, "left");
  const bx = 240, by = 296, pressG = prog(t, tGet - .05, tGet + .08) * (1 - prog(t, tGet + .1, tGet + .2));
  if (t < tGet + .12) { c.save(); c.translate(bx + 66, by + 28); c.scale(1 - pressG * .08, 1 - pressG * .08); fillRR(c, -66, -28, 132, 56, 28, "#1E7CF2"); txt(c, "GET", 0, 2, 28, "#FFFFFF", 800); c.restore(); }
  else if (t < tOpen - .45) { const p = clamp((t - tGet - .12) / (tOpen - .45 - tGet - .12)); c.strokeStyle = "#E3E5EA"; c.lineWidth = 7; c.beginPath(); c.arc(bx + 30, by + 28, 24, 0, Math.PI * 2); c.stroke(); c.strokeStyle = "#1E7CF2"; c.beginPath(); c.arc(bx + 30, by + 28, 24, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * p); c.stroke(); c.fillStyle = "#1E7CF2"; c.fillRect(bx + 23, by + 21, 14, 14); }
  else { const pr = prog(t, tOpen - .05, tOpen + .08); c.save(); c.translate(bx + 72, by + 28); c.scale(1 - pr * .08, 1 - pr * .08); fillRR(c, -72, -28, 144, 56, 28, "#1E7CF2"); txt(c, "OPEN", 0, 2, 28, "#FFFFFF", 800); c.restore(); }
  c.fillStyle = "#E3E5EA"; c.fillRect(36, 380, w - 72, 2);
  // brand artwork card, not an app screen
  c.fillStyle = lg(c, 0, 410, 0, 760, [0, tone(C.cyan, .1)], [1, C.cyanDD]); rr(c, 36, 410, w - 72, 340, 30); c.fill();
  const L = IMG.logo, lw = 300, lh = lw * L.height / L.width; c.drawImage(L, w / 2 - lw / 2, 580 - lh / 2, lw, lh);
  c.restore();
}
function postScreen(c, w, h, t, tPress) {
  c.fillStyle = "#F4F7FB"; c.fillRect(-w / 2, -h / 2, w, h);
  c.save(); c.translate(-w / 2, -h / 2);
  statusBar(c, w, false);
  c.fillStyle = lg(c, 0, 74, 0, 230, [0, tone(C.cyan, .1)], [1, C.cyanD]); c.fillRect(0, 74, w, 156);
  const L = IMG.logo, lw = 220, lh = lw * L.height / L.width; c.drawImage(L, w / 2 - lw / 2, 152 - lh / 2, lw, lh);
  if (t < tPress + .12) {
    // the app itself stays blurred: only the one button is readable
    c.save(); c.filter = "blur(14px)";
    [[250, 150], [415, 110], [540, 0]].filter(([y, hh]) => hh > 0).forEach(([y, hh]) => { fillRR(c, 28, y, w - 56, hh, 26, "#FFFFFF"); c.fillStyle = "#C9D3E0"; c.fillRect(56, y + 30, w * .5, 20); c.fillRect(56, y + 64, w * .32, 16); fillRR(c, w - 140, y + 26, 90, 50, 25, "#BFEFFF"); });
    c.restore();
    const pr = prog(t, tPress - .05, tPress + .08) * (1 - prog(t, tPress + .1, tPress + .2));
    c.save(); c.translate(w / 2, 600); c.scale(1 - pr * .06, 1 - pr * .06); softShadow(c, 24, 8, "rgba(1,150,200,.4)"); fillRR(c, -(w - 100) / 2, -54, w - 100, 108, 54, C.cyan); noShadow(c); txt(c, "Post job", 0, 2, 46, "#0B2340", 800); c.restore();
  } else {
    const k = eO(prog(t, tPress + .12, tPress + .4)), cy = 400;
    for (let i = 0; i < 3; i++) { const q = ((t - tPress - .2) * .9 - i * .3); if (q <= 0 || q > 1) continue; c.strokeStyle = `rgba(1,192,251,${.7 * (1 - q)})`; c.lineWidth = 8; c.beginPath(); c.arc(w / 2, cy, 100 + q * 260, 0, Math.PI * 2); c.stroke(); }
    c.save(); c.translate(w / 2, cy); c.scale(back(k), back(k)); circle(c, 0, 0, 100, "#2DBE6C"); c.strokeStyle = "#fff"; c.lineWidth = 18; c.lineCap = "round"; c.lineJoin = "round"; c.beginPath(); c.moveTo(-40, 2); c.lineTo(-10, 32); c.lineTo(44, -30); c.stroke(); c.restore();
    c.globalAlpha = eO(prog(t, tPress + .3, tPress + .5)); txt(c, "Job posted", w / 2, 570, 56, "#10213A", 800); c.globalAlpha = 1;
  }
  c.restore();
}
// orders sit along the middle of the counter, well away from where Danny stands
function bagsC(c, n) { const X = [650, 705, 760, 678]; for (let i = 0; i < n; i++) bag(c, X[i], i === 3 ? 1374 : 1380, 104, 132); }
function interiorCam(c, cx, cy, z, fn) { c.save(); cam(c, cx, cy, z, 540, 1380); fn(); c.restore(); }

// ---------- scenes ----------
function notifCards(c, t, items) {
  items.forEach(([t0, text], i) => {
    const k = eO(prog(t, t0, t0 + .22)) * (1 - eI(prog(t, 2.05, 2.2))); if (k <= 0) return;
    const y = 270 + i * 116 - (1 - k) * 60;
    c.save(); c.globalAlpha = Math.min(1, k * 1.5);
    softShadow(c, 24, 8, "rgba(0,0,0,.35)"); fillRR(c, 60, y, 960, 104, 30, "rgba(255,255,255,.97)"); noShadow(c);
    iconTile(c, 82, y + 18, 68, "mum"); txt(c, "Mum", 170, y + 34, 26, "#111", 800, "left"); txt(c, "now", 990, y + 34, 22, "#8A8F9C", 600, "right");
    txt(c, text, 170, y + 74, 40, "#111", 800, "left");
    c.restore();
  });
}
function dPhone(c, t) {
  // Danny's phone: Mum going off in the chat
  window.SB_TIME = "19:01";
  const M = [
    { text: "DANNY.", bold: 1, size: 54, t: -9 }, { text: "It's minus one out there", t: -9 }, { text: "WHERE'S YOUR COAT", bold: 1, t: -9 }, { text: "???", bold: 1, t: -9 },
    { text: "And your scarf", t: 2.45 }, { text: "And your gloves", t: 2.75 }, { text: "And a HAT", bold: 1, t: 3.05 },
    { text: "Mum I'm fine", me: 1, t: 3.9 },
    { typing: 1, t: 4.2, until: 4.75 }, { text: "You're shivering. I can tell.", t: 4.75 },
  ];
  const bz = [2.45, 2.75, 3.05, 4.75].reduce((a, b) => a + buzzEnv(t, b, .3), 0);
  withD({ top: DC.top, topL: DC.topL }, () => phoneScene(c, t, (g, w, h) => chatScreen2(g, w, h, t, M), { buzz: Math.min(1.4, bz), push: 1.02 + (t - 2.2) * .012, seed: 5 }));
}
function dA(c, t) {
  // walking down the street, phone going off in his hand
  const x = dannyX(t), walking = t < 6.85, Z = 2.3 + (t > TD.b1 ? (t - TD.b1) * .05 : 0), camX = x + 90 - (t > 6.6 ? 30 * eO(prog(t, 6.6, 7.2)) : 0);
  const roll = eIO(prog(t, 1.45, 1.65)) * (1 - eIO(prog(t, 1.95, 2.15))), shake = t > 6.05 && t < 6.6 ? Math.sin((t - 6.05) * 28) * .07 : 0;
  const dt = t > TD.b1 && t < TD.b2 ? 1 : 0, snap = eO(prog(t, TD.b1 + .08, TD.b1 + .2));
  const P = { x, y: GWD + 46, s: PS, mouth: dt ? "o" : roll > .3 || shake ? "flat" : "smile", open: .5,
    gx: dt ? mix(.4, 0, snap) : mix(.45, .2, roll), gy: dt ? mix(.6, -.1, snap) : mix(.65, -1, roll), brow: dt ? 1 : .2 - .3 * roll, lid: dt ? 0 : Math.max(.3 * roll, blinkAt(t, [.9, 6.4])), redNose: .9,
    shiver: t > 5.6 && t < 7 ? .5 : 0, shiverT: t, headTilt: shake,
    aF: dt ? mix(.95, .5, snap) : .95, eF: dt ? mix(1.95, .9, snap) : 1.95, aB: -.1, eB: .3, propF: phoneProp };
  if (walking) { const w = walkPose(t * Math.PI * 2 * 1.7); Object.assign(P, { lF: w.lF, kF: w.kF, lB: w.lB, kB: w.kB, bob: w.bob, aB: w.aB * .7 }); }
  coldSky(c, t, 1920);
  c.save(); cam(c, camX, GWD - 150, Z, 540, 1080);
  streetWorldD(c, t, camX, Z); person(c, P, DC); parkedD(c);
  c.restore();
  const h = P._hF;
  const bz = [.15, .45, .75, 1.05, 6.0].reduce((a, b) => a + buzzEnv(t, b, .3), 0);
  ringArcs(c, h.x + 10, h.y - 20, Math.min(1.4, bz * 1.4), 34);
  breath(c, P._mouth.x, P._mouth.y, t, 1.7, 1, .8); breath(c, P._mouth.x, P._mouth.y, t, 6.2, 1, .7);
  snow(c, t, 80, 3, .9); coldGrade(c, .3); frostEdges(c, .8);
  if (t < 2.2) notifCards(c, t, [[.15, "DANNY."], [.45, "It's minus one out there"], [.75, "WHERE'S YOUR COAT"], [1.05, "???"]]);
  topBanner(c, eO(prog(t, 5.95, 6.15)) * (1 - eI(prog(t, 6.75, 6.95))), (cc, xx, yy, ss) => iconTile(cc, xx, yy, ss, "mum"), "Mum", "DANNY. COAT.");
  if (t < 2.4 && t > 2.0) {}
  if (dt) bang(c, P._mouth.x + 40, P._mouth.y - 300, prog(t, TD.b1 + .1, TD.b1 + .35) * (1 - prog(t, TD.b1 + .8, TD.b1 + .9)), 1.6);
}
function dB2(c, t) {
  // what Danny sees through the window
  const u = t - TD.b2, sw = Math.sin(u * 6), z = 1.22 + u * .02;
  const OW = { x: 760 + sw * 70, y: 1560, s: .48, flip: Math.cos(u * 6) > 0 ? 1 : -1, mouth: "o", open: .6, gx: .6, gy: .2, brow: 1, worry: 1, aF: 1.0 + .3 * Math.sin(u * 11), eF: 1.3, aB: .9, eB: 1.4 };
  interiorCam(c, 730, 1270, z + .3, () => { shopInterior2(c, t, 0); ticketWall(c, t, 28); person(c, OW, STAFF3); counterBiz2(c, t, 1, buzzEnv(t, TD.b2 + .3, 1.0) > .05); bagsLeft(c, 4); });
  sweat(c, OW, t, 1, z);
  warmGlow(c, .14);
  glassOverlay(c, t);
  snow(c, t, 70, 13, 1);
}
function dC(c, t) {
  // pops in: "What's going on here?"
  const u = t - TD.c, s = .48, z = 1.45;
  const door = eO(prog(u, 0, .25)) * (1 - eIO(prog(u, .9, 1.15))), walkIn = prog(u, .05, .95);
  const talkD = u > 1.0 && u < 2.0, talkO = u > 2.05 && u < 4.1, ring = buzzEnv(t, TD.c + 2.6, 1.2);
  const OW = { x: 800, y: 1560, s, flip: -1, mouth: talkO ? (Math.sin(u * 16) > 0 ? "open" : "flat") : "o", open: .7, gx: .7, gy: 0, brow: .9, worry: 1, lid: 0,
    aF: talkO ? 1.1 + .2 * Math.sin(u * 8) : .6, eF: talkO ? 1.4 : .5, aB: talkO ? .9 : .4, eB: .9 };
  const w = walkIn < 1 ? walkPose(u * Math.PI * 2 * 1.6) : null;
  const DA = { x: mix(150, 410, eO(walkIn)), y: 1600, s, mouth: talkD ? (Math.sin(u * 15) > 0 ? "open" : "smile") : "smile", open: .5, gx: .7, gy: 0, brow: talkD ? .9 : .5, redNose: .7, aF: .25, eF: .4, aB: -.1, eB: .3, lid: blinkAt(u, [3.2]) };
  if (w) Object.assign(DA, { lF: w.lF, kF: w.kF, lB: w.lB, kB: w.kB, bob: w.bob, aB: w.aB * .6, aF: -w.aB * .4 });
  interiorCam(c, 545, 1330, z, () => { shopInterior2(c, t, door); wallClock(c, 220, 770, 46); ticketWall(c, t, 28); person(c, OW, STAFF3); counterBiz2(c, t, 1, ring > .05); bagsC(c, 4); person(c, DA, DC); });
  ringArcs(c, 540 + (878 - 545) * z, 1380 + (1318 - 1330) * z, ring * 1.3, 60);
  sweat(c, OW, t, 1, z);
  warmGlow(c);
  [[0, .9]].forEach(([a, b]) => { const k = prog(u, a, b); if (k <= 0 || k >= 1) return; for (let i = 0; i < 5; i++) { const px = 300 + k * (260 + i * 40), py = 1500 - i * 110 + Math.sin(k * 4 + i) * 30, r = 80 + k * 140; const g = c.createRadialGradient(px, py, 0, px, py, r); g.addColorStop(0, `rgba(235,244,255,${.35 * (1 - k)})`); g.addColorStop(1, "rgba(235,244,255,0)"); c.fillStyle = g; c.beginPath(); c.arc(px, py, r, 0, Math.PI * 2); c.fill(); } });
  const dm = DA._mouth, om = OW._mouth;
  speechBubble(c, clamp(dm.x + 60, 330, 720), dm.y - 170, ["What's going", "on here?"], back(prog(u, 1.0, 1.25)) * (1 - prog(u, 1.9, 2.0)), clamp(dm.x - clamp(dm.x + 60, 330, 720), -150, 150), { size: 60 });
  speechBubble(c, clamp(om.x - 60, 360, 730), om.y - 230, ["Our driver cancelled!", "We can't get these", "orders out."], back(prog(u, 2.05, 2.3)) * (1 - prog(u, 4.1, 4.2)), clamp(om.x - clamp(om.x - 60, 360, 730), -200, 200), { size: 54 });
}
function dD(c, t) {
  // "Don't fear, DriverStop is here. Download the app."
  const u = t - TD.d, s = .48, z = 1.7 + u * .02;
  const talk = (u > .1 && u < 1.3) || (u > 1.35 && u < 2.5);
  const OW = { x: 800, y: 1560, s, flip: -1, mouth: "o", open: .5, gx: .7, gy: 0, brow: mix(.9, .6, prog(u, 1.4, 1.8)), worry: mix(1, .3, prog(u, .3, 1.5)), aF: .6, eF: .5, aB: .4, eB: .5 };
  const DA = { x: 415, y: 1600, s, mouth: talk ? (Math.sin(u * 14) > -.3 ? "grin" : "open") : "grin", open: .5, gx: mix(.7, .2, prog(u, 1.3, 1.5)), gy: 0, brow: .8, redNose: .7, lean: .07,
    aF: .8, eF: .5, aB: u > 1.35 ? mix(-.1, 1.2, eO(prog(u, 1.35, 1.6))) : -.1, eB: u > 1.35 ? mix(.3, 1.6, eO(prog(u, 1.35, 1.6))) : .3 };
  interiorCam(c, 620, 1300, z, () => { shopInterior2(c, t, 0); ticketWall(c, t, 28); person(c, OW, STAFF3); counterBiz2(c, t, 1, 0); bagsC(c, 4); person(c, DA, DC); });
  warmGlow(c);
  sparkles(c, DA._mouth.x - 40, DA._mouth.y - 60, t, TD.d + .15, 200, 8);
  const dm = DA._mouth;
  speechBubble(c, clamp(dm.x + 80, 330, 720), dm.y - 180, ["Don't fear,", "DriverStop is here!"], back(prog(u, .1, .35)) * (1 - prog(u, 1.25, 1.35)), clamp(dm.x - clamp(dm.x + 80, 330, 720), -200, 200), { size: 60 });
  speechBubble(c, clamp(dm.x + 80, 330, 720), dm.y - 180, ["Download the app."], back(prog(u, 1.35, 1.6)) * (1 - prog(u, 2.5, 2.6)), clamp(dm.x - clamp(dm.x + 80, 330, 720), -200, 200), { size: 60 });
}
function dE(c, t) {
  // clip 1: downloading it
  const u = t - TD.e, tGet = TD.e + .75, tOpen = TD.e + 1.95;
  const k = eO(prog(u, .25, .65));
  let th = { x: mix(420, 120, k), y: mix(900, -200, k), a: -.55 };
  const tapY = 12 * Math.sin(Math.PI * prog(t, tGet - .05, tGet + .15)) + 12 * Math.sin(Math.PI * prog(t, tOpen - .05, tOpen + .15));
  if (u > 1.0) { const q = eIO(prog(u, 1.2, 1.7)); th.x = mix(120, 128, q); th.y = mix(-200, -200, q); }
  th.y += tapY;
  if (u > 2.15) { const q = eI(prog(u, 2.15, 2.5)); th.x = mix(th.x, 460, q); th.y = mix(th.y, 1000, q); }
  window.SB_TIME = "19:06";
  phoneSceneIn(c, t, (g, w, h) => storeScreen(g, w, h, t, tGet, tOpen), { push: 1 + u * .012, thumb: th, cy: 1360 });
  sticker(c, ["*1.* Download DriverStop"], 540, 330, prog(u, .1, .4), { size: 66 });
}
function dF(c, t) {
  // clip 2: booking the driver
  const u = t - TD.f, tPress = TD.f + 1.0, k = eO(prog(u, .3, .8));
  const th = { x: mix(420, 60, k), y: mix(900, 70, k) + 12 * Math.sin(Math.PI * prog(t, tPress - .05, tPress + .15)), a: -.55 };
  if (u > 1.35) { const q = eI(prog(u, 1.35, 1.7)); th.x = mix(th.x, 460, q); th.y = mix(th.y, 1000, q); }
  window.SB_TIME = "19:07";
  const P = phoneSceneIn(c, t, (g, w, h) => postScreen(g, w, h, t, tPress), { push: 1 + u * .012, thumb: th, cy: 1360 });
  if (t > tPress + .2) { c.save(); for (let i = 0; i < 4; i++) { const q = (t - tPress - .2) * .7 - i * .25; if (q <= 0 || q > 1) continue; c.strokeStyle = `rgba(1,192,251,${.75 * (1 - q)})`; c.lineWidth = 12; c.beginPath(); c.arc(P.cx, P.cy - 380, 300 + q * 900, 0, Math.PI * 2); c.stroke(); } c.restore(); }
  if (t < tPress + .25) sticker(c, ["*2.* Post the job"], 540, 330, prog(u, .1, .4), { size: 66 });
  else sticker(c, ["*Job posted.* Nearby drivers notified."], 540, 330, prog(t, tPress + .25, tPress + .5), { size: 50 });
}
function dG(c, t) {
  // pan to Danny: his phone goes, he spins into uniform
  const u = t - TD.g, s = .48, pan = eIO(prog(u, 0, .55)), widen = eIO(prog(u, 1.4, 1.85)), z = mix(1.55, 1.38, widen);
  const cx = mix(mix(740, 470, pan), 630, widen), buzz = buzzEnv(t, TD.g + .5, .7), glance = eIO(prog(u, .7, .9)) * (1 - eIO(prog(u, 1.15, 1.3)));
  const spinK = prog(u, 1.6, 2.2), sx = Math.cos(spinK * Math.PI * 2), uniform = spinK >= .25;
  const DA = { x: 450, y: 1600, s, mouth: u > 1.2 ? "grin" : "smile", open: .4, gx: mix(mix(.6, .45, glance), .1, prog(u, 1.15, 1.35)), gy: mix(0, .85, glance), brow: u > 1.2 ? .7 : .3, redNose: .6, collar: uniform ? .4 : 0,
    aF: .25, eF: .4, aB: -.1, eB: .3, bob: spinK > 0 && spinK < 1 ? Math.sin(spinK * Math.PI) * 30 : 0 };
  const shock = eO(prog(u, 1.7, 1.9)), awe = eIO(prog(u, 2.3, 2.7));
  const OW = { x: 800, y: 1560, s, flip: -1, mouth: shock > .3 ? (awe > .5 ? "grin" : "open") : "smile", open: shock > .3 ? mix(1, .6, awe) : .4,
    gx: shock > 0 ? .85 : .7, gy: shock > 0 ? .05 : .3, brow: shock > 0 ? mix(1.3, 1.0, awe) : .6, lid: awe * .18, lean: -.08 * shock * (1 - awe), bob: shock * (1 - awe) * 8,
    aF: shock > 0 ? mix(mix(.95, 1.9, shock), 1.3, awe) : .95, eF: shock > 0 ? mix(mix(1.7, .4, shock), 1.95, awe) : 1.7,
    aB: shock > 0 ? mix(mix(.9, -1.9, shock), -.1, awe) : .9, eB: shock > 0 ? mix(.3, .3, awe) : 1.9,
    propF: shock > .3 ? (awe > .6 ? null : palm(STAFF3, 0)) : phoneProp, gripF: shock < .3 };
  interiorCam(c, cx, 1330, z, () => {
    shopInterior2(c, t, 0); ticketWall(c, t, 28); person(c, OW, STAFF3); counterBiz2(c, t, 0, 0); bagsC(c, 4);
    c.save(); c.translate(DA.x, 0); c.scale(Math.abs(sx) < .08 ? .08 * Math.sign(sx || 1) : sx, 1); c.translate(-DA.x, 0); person(c, DA, uniform ? D : DC); c.restore();
  });
  warmGlow(c);
  const px = 540 + (DA.x + 40 * s - cx) * z, py = 1380 + (DA.y - 400 * s - 1330) * z;
  ringArcs(c, px, py, buzz * 1.5, 50);
  // the spin: cyan swirl and sparkles
  if (spinK > 0 && spinK < 1.2) { const hx = 540 + (DA.x - cx) * z, hy = 1380 + (DA.y - 240 - 1330) * z; c.save(); c.lineCap = "round"; for (let i = 0; i < 4; i++) { const a0 = spinK * 14 + i * 1.6, r = 150 + i * 26; c.strokeStyle = `rgba(1,192,251,${.8 * (1 - Math.max(0, spinK - .8) * 4)})`; c.lineWidth = 14 - i * 2; c.beginPath(); c.ellipse(hx, hy, r, r * .35, 0, a0, a0 + 1.6); c.stroke(); } c.restore(); }
  sparkles(c, 540 + (DA.x - cx) * z, 1380 + (DA.y - 300 - 1330) * z, t, TD.g + 2.1, 260, 10);
  jobSticker(c, prog(u, .6, .9) * (1 - prog(u, 1.55, 1.75)));
  const om = OW._mouth;
  if (om) {
    if (awe > .3) sparkles(c, om.x - 20, om.y - 120, t, TD.g + 2.35, 150, 8);
    speechBubble(c, clamp(om.x - 40, 380, 740), om.y - 210, ["Woah..."], back(prog(u, 2.35, 2.6)) * (1 - prog(u, 3.05, 3.2)), clamp(om.x - clamp(om.x - 40, 380, 740), -200, 200), { size: 66 });
  }
}
function dH(c, t) {
  // "I've got it from here." Wink.
  const u = t - TD.h, s = .48, z = 1.75 + u * .03, took = u > .45;
  const wink = eIO(prog(u, 1.5, 1.6)) * (1 - eIO(prog(u, 1.95, 2.05))), talk = u > .2 && u < 1.45;
  const DA = { x: mix(450, 540, eIO(prog(u, 0, .35))), y: 1600, s, mouth: talk ? (Math.sin(u * 15) > -.2 ? "grin" : "smile") : "grin", open: .4, gx: .1, gy: 0, brow: .7, redNose: .6, collar: .4, wink,
    aF: took ? .3 : mix(.25, 1.1, eIO(prog(u, 0, .4))), eF: took ? .3 : mix(.4, .25, eIO(prog(u, 0, .4))), gripF: 1, propF: took ? twoBags : null, aB: took ? .2 : -.1, eB: .3, gripB: 1, propB: took ? twoBags : null };
  const OW = { x: 800, y: 1560, s, flip: -1, mouth: "grin", open: .6, gx: .8, gy: 0, brow: 1.0, lid: .18, aF: 1.3, eF: 1.95, aB: -.1, eB: .3 };
  interiorCam(c, 600, 1300, z, () => { shopInterior2(c, t, 0); ticketWall(c, t, took ? 20 : 28); person(c, OW, STAFF3); counterBiz2(c, t, 0, 0); bagsC(c, took ? 0 : 4); person(c, DA, D); });
  warmGlow(c);
  const dm = DA._mouth;
  speechBubble(c, clamp(dm.x + 80, 330, 720), dm.y - 180, ["I've got it", "from here."], back(prog(u, .2, .45)) * (1 - prog(u, 1.45, 1.55)), clamp(dm.x - clamp(dm.x + 80, 330, 720), -200, 200), { size: 64 });
  sparkles(c, dm.x + 30, dm.y - 120, t, TD.h + 1.6, 90, 6);
}
function dI(c, t) {
  window.SHOP = { ...SHOP3, noStaff: 1 }; // he's waving at the door, so nobody in the window
  const lt = t - TD.i, GR = 1120, Z = .85;
  coldSky(c, t, GR);
  const rk = eO(prog(lt, .05, .55));
  c.save(); c.translate(0, (1 - rk) * 500);
  c.save(); cam(c, 540, GR, Z, 540, GR);
  const sx = 540 - SHOPW / 2;
  terraceRow(c, t, sx - 340 * 3, GR, 4, 3, 0, -2000, 9000);
  takeawayFront(c, t, sx, GR);
  terraceRow(c, t, sx + SHOPW, GR, 10, 3, 0, -2000, 9000);
  c.fillStyle = lg(c, 0, GR, 0, GR + 60, [0, "#A9B2C8"], [1, "#8E97AE"]); c.fillRect(-600, GR, W + 1200, 60); c.fillStyle = "rgba(240,247,255,.7)"; c.fillRect(-600, GR, W + 1200, 7);
  c.fillStyle = lg(c, 0, GR + 60, 0, GR + 900, [0, "#2C3348"], [1, "#141A2C"]); c.fillRect(-600, GR + 60, W + 1600, 1200);
  const wv = Math.sin((lt - .7) * 10) * (1 - prog(lt, 2.4, 3.0)), up = eO(prog(lt, .7, .95));
  person(c, { x: sx + 572, y: GR - 2, s: PS, flip: -1, mouth: "grin", gx: .4, brow: .6, aF: mix(.25, 1.15, up) + up * wv * .14, eF: mix(.4, 1.5, up) + up * wv * .22, propF: up > .3 ? palm(STAFF3, wv) : null }, STAFF3);
  const DA = { x: 250, y: GR + 30, s: PS, mouth: "grin", gx: .15, brow: .6, collar: .4, redNose: .8, aF: mix(.25, 1.15, up) + up * wv * .14, eF: mix(.4, 1.5, up) + up * wv * .22, propF: up > .3 ? palm(D, wv) : null, aB: .15, eB: .3, gripB: 1, propB: twoBags, wink: eIO(prog(lt, 2.6, 2.7)) * (1 - eIO(prog(lt, 3.0, 3.1))) };
  softEll(c, 254, GR + 44, 50, 6, .3); person(c, { ...DA, collar: 0, redNose: 0, wink: 0, propF: up > .3 ? palm(DRVHAND, wv) : null }, DRV);
  person(c, { x: sx + 420, y: GR + 24, s: PS, mouth: "grin", gx: .1, brow: .6, redNose: .8, aF: DA.aF, eF: DA.eF, aB: -.1, eB: .3, propF: up > .3 ? palm(DC, wv) : null, wink: DA.wink }, DC);
  carSide(c, 560, GR + 134, CS, { frost: 1, lights: 1 }); carLightsGlow(c, 560, GR + 134, CS, prog(lt, .6, .7));
  c.restore(); c.restore();
  c.fillStyle = lg(c, 0, 0, 0, 660, [0, "rgba(10,14,36,.92)"], [.7, "rgba(10,14,36,.6)"], [1, "rgba(10,14,36,0)"]); c.fillRect(0, 0, W, 660);
  const L = IMG.logo, lw = 380, lh = lw * L.height / L.width, ly = 190;
  const kp = prog(lt, .05, .6), ky = (1 - elastic(kp)) * -700, kb = { y: 3 / 518, w: 289 / 1043, h: 289 / 518 };
  c.save(); c.translate(540, ly + lh * (kb.y + kb.h / 2) + ky); c.rotate((1 - eO(kp)) * -1.4); c.drawImage(IMG.key, -lw * kb.w / 2, -lh * kb.h / 2, lw * kb.w, lh * kb.h); c.restore();
  const wk = back(prog(lt, .25, .55)); if (wk > 0) { const wy = ly + lh * (324 / 518), ww = lw * (1039 / 1043), wh = lh * (192 / 518); c.save(); c.translate(540, wy + wh); c.scale(wk, wk); c.drawImage(IMG.word, -ww / 2, -wh, ww, wh); c.restore(); }
  const a1 = eO(prog(lt, .5, .8)); c.save(); c.globalAlpha = a1; softShadow(c, 18, 0, "rgba(0,0,30,1)");
  txt(c, "Driver let you down?", 540, ly + lh + 44 + (1 - a1) * 20, 52, "#fff", 800);
  c.font = `800 52px ${FONT}`; const t2a = "Post the job on ", t2b = "DriverStop.", w2 = c.measureText(t2a + t2b).width;
  txt(c, t2a, 540 - w2 / 2, ly + lh + 106 + (1 - a1) * 20, 52, "#fff", 800, "left"); txt(c, t2b, 540 - w2 / 2 + c.measureText(t2a).width, ly + lh + 106 + (1 - a1) * 20, 52, C.cyan, 800, "left");
  noShadow(c); c.restore();
  snow(c, t, 60, 9, .8);
  const py = 1300, pk = back(prog(lt, 1.1, 1.4));
  c.save(); c.translate(540, py); c.scale(pk, pk); softShadow(c, 30, 10, "rgba(1,192,251,.55)"); c.fillStyle = lg(c, 0, -62, 0, 62, [0, tone(C.cyan, .18)], [1, C.cyanD]); rr(c, -330, -62, 660, 124, 62); c.fill(); noShadow(c); txt(c, "Download DriverStop", 0, 2, 54, "#0B2340", 800); c.restore();
  const a2 = eO(prog(lt, 1.4, 1.7));
  c.save(); c.globalAlpha = a2; softShadow(c, 16, 0, "rgba(0,0,20,1)");
  txt(c, "7 days free, then £10.99 a month.", 540, py + 96, 38, "#fff", 700); txt(c, "Cancel any time.", 540, py + 140, 38, "#fff", 700);
  txt(c, "Trial covers the subscription. You pay your driver.", 540, py + 180, 26, "rgba(255,255,255,.85)", 600);
  txt(c, "@driverstop.uk", 540, py + 234, 44, "#fff", 800);
  noShadow(c); c.restore();
  fadeIn(c, t, TD.i, "#0D1430", .2);
}
// ---------- the tighter cut ----------
function dOpen(c, u) {
  // first 3 seconds: who it's for, Mum's texts, and Danny already at the takeaway by 5s
  const x = u < 4.2 ? 530 - 200 * (4.2 - u) : 530 + 24 * eO(prog(u, 4.2, 4.6)), walking = u < 4.4;
  const Z = 2.3 + (u > 4.5 ? (u - 4.5) * .05 : 0), camX = x + 90 - 30 * eO(prog(u, 4.0, 4.8));
  const roll = eIO(prog(u, 2.2, 2.4)) * (1 - eIO(prog(u, 2.75, 2.95))), dt = u > 4.5, snap = eO(prog(u, 4.55, 4.7));
  const P = { x, y: GWD + 46, s: PS, mouth: dt ? "o" : roll > .3 ? "flat" : "smile", open: .5,
    gx: dt ? mix(.4, 0, snap) : mix(.45, .2, roll), gy: dt ? mix(.6, -.1, snap) : mix(.65, -1, roll), brow: dt ? 1 : .2 - .3 * roll, lid: dt ? 0 : Math.max(.3 * roll, blinkAt(u, [1.3])), redNose: .9,
    aF: dt ? mix(.95, .5, snap) : .95, eF: dt ? mix(1.95, .9, snap) : 1.95, aB: -.1, eB: .3, propF: phoneProp };
  if (walking) { const w = walkPose(u * Math.PI * 2 * 1.7); Object.assign(P, { lF: w.lF, kF: w.kF, lB: w.lB, kB: w.kB, bob: w.bob, aB: w.aB * .7 }); }
  window.SHOP = BUSY_THEME;
  coldSky(c, u, 1920);
  c.save(); cam(c, camX, GWD - 150, Z, 540, 1080);
  streetWorldD(c, u, camX, Z); person(c, P, DC); parkedD(c);
  c.restore();
  const h = P._hF, bz = [.5, 1.0, 1.5].reduce((a, b) => a + buzzEnv(u, b, .3), 0);
  ringArcs(c, h.x + 10, h.y - 20, Math.min(1.4, bz * 1.4), 34);
  breath(c, P._mouth.x, P._mouth.y, u, 2.3, 1, .8);
  snow(c, u, 80, 3, .9); coldGrade(c, .3); frostEdges(c, .8);
  // who it's for, big, from the first frame
  c.save(); c.translate(0, -120); hookPanel(c, prog(u, .05, .35) * (1 - prog(u, 3.6, 3.9))); c.restore();
  [[.5, "DANNY."], [1.0, "It's minus one out there"], [1.5, "WHERE'S YOUR COAT???"]].forEach(([t0, text], i) => {
    const k = eO(prog(u, t0, t0 + .22)) * (1 - eI(prog(u, 3.6, 3.85))); if (k <= 0) return;
    const y = 570 + i * 102 - (1 - k) * 40;
    c.save(); c.globalAlpha = Math.min(1, k * 1.5); softShadow(c, 20, 6, "rgba(0,0,0,.35)"); fillRR(c, 90, y, 900, 90, 28, "rgba(255,255,255,.97)"); noShadow(c);
    iconTile(c, 108, y + 15, 60, "mum"); txt(c, "Mum", 186, y + 30, 24, "#111", 800, "left"); txt(c, "now", 962, y + 30, 20, "#8A8F9C", 600, "right");
    txt(c, text, 186, y + 64, 36, "#111", 800, "left"); c.restore();
  });
  if (dt) bang(c, P._mouth.x + 40, P._mouth.y - 300, prog(u, 4.6, 4.85) * (1 - prog(u, 5.2, 5.35)), 1.6);
}
function dNew(c, u) {
  // a different driver turns up for the job; Danny just grins and winks
  const s = .48, z = 1.45;
  const door = eO(prog(u, .2, .45)) * (1 - eIO(prog(u, 1.4, 1.65))) + eO(prog(u, 4.2, 4.45));
  const walkIn = prog(u, .35, 1.6), took = u > 2.3, out = u > 3.4, talk = u > 1.7 && u < 2.9;
  let DR;
  if (!out) {
    const w = walkIn < 1 ? walkPose(u * Math.PI * 2 * 1.5) : null, reach = eIO(prog(u, 1.95, 2.3));
    DR = { x: mix(130, 560, eO(walkIn)), y: 1626, s, mouth: talk ? (Math.sin(u * 14) > -.2 ? "grin" : "smile") : "smile", open: .4, gx: .7, gy: 0, brow: .5, lid: blinkAt(u, [1.2]),
      aF: took ? mix(1.15, .25, eIO(prog(u, 2.3, 2.6))) : mix(.25, 1.15, reach), eF: took ? .3 : mix(.4, .25, reach), gripF: 1, propF: took ? twoBags : null, aB: .1, eB: .3 };
    if (w) Object.assign(DR, { lF: w.lF, kF: w.kF, lB: w.lB, kB: w.kB, bob: w.bob, aB: w.aB * .6, aF: -w.aB * .4 });
  } else {
    const w = walkPose((u - 3.4) * Math.PI * 2 * 1.5);
    DR = { x: 560 - (u - 3.4) * 260, y: 1626, s, flip: -1, mouth: "smile", gx: .7, lF: w.lF, kF: w.kF, lB: w.lB, kB: w.kB, bob: w.bob, aB: w.aB * .6, aF: .25, eF: .3, gripF: 1, propF: twoBags };
  }
  const watch = u > .3 && u < 1.5, wink = eIO(prog(u, 2.95, 3.05)) * (1 - eIO(prog(u, 3.4, 3.5)));
  const DA = { x: 415, y: 1600, s, flip: watch ? -1 : 1, mouth: "grin", open: .4, gx: u > 2.8 ? .1 : .7, gy: 0, brow: .7, redNose: .7, wink, aF: .25, eF: .4, aB: -.1, eB: .3 };
  const wave = eO(prog(u, 3.5, 3.75)), wv = Math.sin((u - 3.5) * 10);
  const OW = { x: 800, y: 1560, s, flip: -1, mouth: "grin", open: .6, gx: .7, gy: 0, brow: .8, aF: wave > 0 ? mix(.6, 1.15, wave) + wave * wv * .12 : .6, eF: wave > 0 ? mix(.5, 1.5, wave) + wave * wv * .2 : .5, aB: .4, eB: .5, propF: wave > .3 ? palm(STAFF3, wv) : null };
  interiorCam(c, 560, 1330, z, () => { shopInterior2(c, u, door); wallClock(c, 220, 770, 46); ticketWall(c, u, took ? 20 : 28); person(c, OW, STAFF3); counterBiz2(c, u, 0, 0); bagsC(c, took ? 0 : 4); person(c, DA, DC); person(c, DR, DRV); });
  warmGlow(c);
  [[.2, 1.1], [4.2, 5.0]].forEach(([a, b]) => { const k = prog(u, a, b); if (k <= 0 || k >= 1) return; for (let i = 0; i < 5; i++) { const px = 300 + k * (260 + i * 40), py = 1500 - i * 110 + Math.sin(k * 4 + i) * 30, r = 80 + k * 140; const g = c.createRadialGradient(px, py, 0, px, py, r); g.addColorStop(0, `rgba(235,244,255,${.35 * (1 - k)})`); g.addColorStop(1, "rgba(235,244,255,0)"); c.fillStyle = g; c.beginPath(); c.arc(px, py, r, 0, Math.PI * 2); c.fill(); } });
  sticker(c, ["Nearby driver *accepted.*"], 540, 330, prog(u, .05, .35) * (1 - prog(u, 1.6, 1.8)), { size: 64 });
  const rm = DR._mouth;
  if (rm) speechBubble(c, clamp(rm.x + 60, 360, 740), rm.y - 190, ["I've got it", "from here."], back(prog(u, 1.7, 1.95)) * (1 - prog(u, 2.85, 2.95)), clamp(rm.x - clamp(rm.x + 60, 360, 740), -200, 200), { size: 62 });
  if (DA._mouth) sparkles(c, DA._mouth.x + 30, DA._mouth.y - 120, u, 3.0, 90, 6);
}
const SEGS = [
  // [scene time from, scene time to, length on screen, scene]
  [0, 5.4, 5.4, dOpen], [8.0, 9.4, 1.8, (c, t) => dB2(c, t)], [10.4, 14.6, 4.0, dC], [14.6, 17.2, 3.0, dD],
  [17.2, 19.8, 2.6, dE], [19.8, 22.4, 2.6, dF], [0, 5.2, 5.2, dNew], [27.8, 32.2, 4.0, dI],
];
let _acc = 0; SEGS.forEach(sg => { sg.push(_acc); _acc += sg[2]; });
const DONT_LEN = _acc, XF = .4, HARDCUT = new Set([2]); // inside the shop, closer framing: a clean cut reads better than a ghosted dissolve
const TMPC = document.createElement("canvas"); TMPC.width = W; TMPC.height = H; const TMPX = TMPC.getContext("2d");
function segDraw(c, i, t) {
  const [o0, o1, len, fn, n0] = SEGS[i], tv = o0 + (t - n0) * (o1 - o0) / len;
  window.SHOP = SHOP3;
  fn(c, tv);
}
VIDS.dont = (c, t) => {
  let i = 0; while (i < SEGS.length - 1 && t >= SEGS[i + 1][4]) i++;
  const n0 = SEGS[i][4], n1 = n0 + SEGS[i][2];
  let pair = null;
  if (i < SEGS.length - 2 && !HARDCUT.has(i) && t > n1 - XF / 2) pair = [i, i + 1, (t - (n1 - XF / 2)) / XF];
  else if (i > 0 && i < SEGS.length - 1 && !HARDCUT.has(i - 1) && t < n0 + XF / 2) pair = [i - 1, i, (t - (n0 - XF / 2)) / XF];
  if (!pair) return segDraw(c, i, t);
  segDraw(c, pair[0], t);
  TMPX.setTransform(1, 0, 0, 1, 0, 0); TMPX.globalAlpha = 1; TMPX.globalCompositeOperation = "source-over"; noShadow(TMPX); TMPX.filter = "none";
  segDraw(TMPX, pair[1], t);
  c.save(); c.setTransform(1, 0, 0, 1, 0, 0); c.globalAlpha = eIO(clamp(pair[2])); c.drawImage(TMPC, 0, 0); c.restore();
};
function dB3(c, t) {
  // "Gotta go Mum." and off to the door
  const u = t - TD.b3, x0 = dannyX(7.0), walk = u > .55, x = x0 + (walk ? (u - .55) * 200 : 0), Z = 2.35, camX = x0 + 60 + (walk ? (u - .55) * 120 : 0);
  const P = { x, y: GWD + 46, s: PS, mouth: "grin", open: .5, gx: u < .45 ? .45 : .7, gy: u < .45 ? .65 : 0, brow: .7, redNose: .9,
    aF: u < .45 ? mix(.95, .2, eIO(prog(u, .25, .45))) : .2, eF: u < .45 ? mix(1.95, .4, eIO(prog(u, .25, .45))) : .4, propF: u < .4 ? phoneProp : null, aB: -.1, eB: .3 };
  if (walk) { const w = walkPose((u - .55) * Math.PI * 2 * 1.7); Object.assign(P, { lF: w.lF, kF: w.kF, lB: w.lB, kB: w.kB, bob: w.bob, aB: w.aB * .7, aF: -w.aB * .5 }); }
  coldSky(c, t, 1920);
  c.save(); cam(c, camX, GWD - 150, Z, 540, 1080);
  streetWorldD(c, t, camX, Z); person(c, P, DC); parkedD(c);
  c.restore();
  snow(c, t, 80, 3, .9); coldGrade(c, .3); frostEdges(c, .8);
  const sk = prog(u, .1, .3) * (1 - prog(u, .75, .9));
  if (sk > 0 && P._hF) { const hx2 = P._hF.x, hy2 = P._hF.y; c.save(); c.translate(clamp(hx2 + 120, 300, 760), hy2 - 190 - (u > .6 ? (u - .6) * 300 : 0)); const q = back(sk); c.scale(q, q); c.globalAlpha = Math.min(1, sk * 2); softShadow(c, 20, 6, "rgba(0,0,30,.4)"); fillRR(c, -230, -50, 460, 100, 40, "#1E7CF2"); noShadow(c); txt(c, "Gotta go Mum x", 0, 2, 50, "#fff", 800); c.restore(); }
}
