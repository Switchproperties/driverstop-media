// "Short of a driver?" business reel, from Sahil's brief. Reuses the Pizza & Kebab, the owner and Danny.
const TS = { s2: 3.0, s3: 7.0, s4a: 11.0, s4b: 12.6, s4c: 13.8, s5a: 16.0, s5b: 17.6, s6b: 21.0, s7: 26.3, end: 30.9 };
// a younger guy behind the counter: white tee, charcoal apron, green cap
const STAFF2 = { skin: "#F4CDAA", skinD: "#DDAB88", hair: "#3B2618", top: "#F2F3F5", topL: "#FFFFFF", pants: "#2A2A33", pantsL: "#3A3A46", shoe: "#1E1E24", shoeD: "#111118", sole: "#000", apron: 1, apronCol: "#262B31", cap: true, capCol: "#1F6B52", capBadge: "#F2D27A" };
const OWNER_HAND = { top: STAFF2.top, topL: STAFF2.topL, skin: STAFF2.skin, skinD: STAFF2.skinD };
// new colours for the takeaway: sage and deep green with a wooden counter
const SHOP_THEME = { fasciaA: "#2A7A5E", fasciaB: "#1A5541", fasciaLine: "#F2D27A", glow: "rgba(140,255,200,.22)", counter: "#9A6438", counterTop: "#2A2D33", staff: STAFF2, wallIn: "#C3DCCB" };
function shopInterior2(c, t, door) {
  const G = 1600;
  c.fillStyle = lg(c, 0, 300, 0, 1000, [0, "#D3E7DA"], [1, "#B9D5C3"]); c.fillRect(-300, 200, 1700, 820);
  c.fillStyle = "#F5F8F3"; c.fillRect(-300, 1000, 1700, 600); c.strokeStyle = "rgba(40,100,80,.18)"; c.lineWidth = 3;
  for (let y = 1000, r = 0; y < G; y += 40, r++) { c.beginPath(); c.moveTo(-300, y); c.lineTo(1400, y); c.stroke(); for (let x = -300 + (r % 2) * 40; x < 1400; x += 80) { c.beginPath(); c.moveTo(x, y); c.lineTo(x, y + 40); c.stroke(); } }
  c.fillStyle = "#1F5C47"; c.fillRect(-300, 986, 1700, 16); c.fillStyle = "#B07A47"; c.fillRect(-300, 1002, 1700, 6);
  // menu boards in wooden frames
  [["PIZZA", 470], ["KEBAB", 640], ["SIDES", 810]].forEach(([h, x]) => {
    fillRR(c, x - 6, 494, 152, 262, 8, "#8A5A34"); fillRR(c, x, 500, 140, 250, 6, "#1C2622");
    txt(c, h, x + 70, 534, 30, "#F2D27A", 800); c.fillStyle = "rgba(255,255,255,.78)"; for (let i = 0; i < 6; i++) { c.fillRect(x + 16, 570 + i * 28, 70 - (i * 13 % 30), 7); c.fillRect(x + 104, 570 + i * 28, 22, 7); }
  });
  // pizza oven
  fillRR(c, 820, 1040, 260, 300, 18, "#8F96A6"); fillRR(c, 836, 1056, 228, 268, 14, "#B8BFCC");
  const fl = .85 + .15 * Math.sin(t * 13) * Math.sin(t * 7.3);
  c.fillStyle = "#1E1A18"; c.beginPath(); c.ellipse(950, 1250, 90, 54, 0, Math.PI, 0); c.fill();
  const og = c.createRadialGradient(950, 1240, 4, 950, 1240, 90); og.addColorStop(0, `rgba(255,200,90,${fl})`); og.addColorStop(1, "rgba(255,90,30,.2)"); c.fillStyle = og; c.beginPath(); c.ellipse(950, 1250, 80, 46, 0, Math.PI, 0); c.fill();
  // street door
  const dx = 110, dw = 220, dy = 880;
  fillRR(c, dx - 20, dy - 20, dw + 40, G - dy + 20, 6, "#1F2A28");
  c.fillStyle = lg(c, 0, dy, 0, G, [0, "#1A2848"], [1, "#33476E"]); c.fillRect(dx, dy, dw, G - dy);
  const R = rng(9); c.fillStyle = "rgba(255,255,255,.85)"; for (let i = 0; i < 26; i++) { const sx = dx + R() * dw, sy = dy + ((R() * (G - dy) + t * (60 + R() * 60)) % (G - dy)); c.beginPath(); c.arc(sx, sy, 2 + R() * 3, 0, Math.PI * 2); c.fill(); }
  const lw = dw * (1 - door * .8);
  c.fillStyle = "rgba(170,200,235,.35)"; c.fillRect(dx, dy, lw, G - dy); c.strokeStyle = "#2C3A36"; c.lineWidth = 16; c.strokeRect(dx + 8, dy + 8, lw - 16, G - dy - 16);
  fillRR(c, dx + lw - 34, dy + 300, 12, 90, 5, "#C9A04E");
  fillRR(c, dx + 40, dy + 70, 120, 50, 8, "#141820"); c.save(); softShadow(c, 12, 0, "rgba(255,60,60,1)"); txt(c, "OPEN", dx + 100, dy + 96, 30, "#FF5A5A", 800); noShadow(c); c.restore();
  // slate floor
  c.fillStyle = "#3A3F47"; c.fillRect(-300, G, 1700, 400);
  for (let x = -300, k = 0; x < 1400; x += 80, k++) for (let y = G, j = 0; y < G + 400; y += 80, j++) if ((k + j) % 2) { c.fillStyle = "#474D57"; c.fillRect(x, y, 80, 80); }
  c.fillStyle = "rgba(0,0,0,.25)"; c.fillRect(-300, G, 1700, 10);
}
// a ticket wall packed with orders
function ticketWall(c, t, n) {
  // two rails of order tickets right across the back wall
  [782, 938].forEach(ry => { c.fillStyle = "#AEB4C2"; c.fillRect(378, ry, 740, 12); c.fillStyle = "#E2E6EE"; c.fillRect(378, ry, 740, 4); });
  for (let i = 0; i < n; i++) {
    const row = i < 14 ? 1 : 0, k = i % 14, x = 392 + k * 51 + (row ? 0 : 20), y = row ? 946 : 790;
    const R = rng(100 + i), rot = (R() - .5) * .16 + Math.sin(t * 2 + i) * .012;
    c.save(); c.translate(x + 30, y); c.rotate(rot);
    softShadow(c, 6, 3, "rgba(0,0,0,.18)"); fillRR(c, -30, 0, 60, 130, 3, "#FFFFFF"); noShadow(c);
    c.fillStyle = "#1F6B52"; c.fillRect(-30, 0, 60, 16);
    txt(c, "#" + (41 + i), 0, 34, 17, "#10213A", 800);
    c.fillStyle = "rgba(30,30,40,.5)"; for (let q = 0; q < 6; q++) c.fillRect(-21, 52 + q * 12, 42 - (q * 9 % 18), 4);
    c.restore();
  }
}
function counterBiz2(c, t, printing, ringing) {
  c.fillStyle = lg(c, 0, 1380, 0, 1404, [0, "#3A3E46"], [1, "#1C1E22"]); c.fillRect(540, 1380, 700, 24); c.fillStyle = "rgba(255,255,255,.18)"; c.fillRect(540, 1380, 700, 4);
  c.fillStyle = lg(c, 0, 1404, 0, 1600, [0, "#AC7442"], [1, "#895630"]); c.fillRect(552, 1404, 690, 196);
  c.fillStyle = "rgba(60,30,10,.28)"; for (let x = 552; x < 1242; x += 46) c.fillRect(x, 1404, 3, 196);
  c.fillStyle = "#1F5C47"; c.fillRect(552, 1572, 690, 28);
  // shop phone sat in its dock on the counter
  const jig = ringing ? Math.sin(t * 70) * 3 : 0;
  fillRR(c, 846, 1360, 64, 20, 6, "#22252E");
  c.save(); c.translate(878 + jig, 1362); c.rotate(jig * .02); fillRR(c, -15, -86, 30, 90, 10, "#2E323C"); fillRR(c, -10, -76, 20, 26, 4, ringing ? "#7FE0FF" : "#56606E"); c.fillStyle = "#8A93A3"; for (let i = 0; i < 3; i++) for (let j = 0; j < 2; j++) c.fillRect(-8 + j * 10, -42 + i * 10, 6, 6); c.restore();
  fillRR(c, 930, 1310, 80, 70, 8, "#22252E"); fillRR(c, 938, 1318, 64, 38, 5, "#5AD1FF");
  fillRR(c, 1020, 1336, 70, 44, 8, "#2E323C");
  const L = printing ? 30 + 70 * ((t * 1.8) % 1) : 26;
  c.fillStyle = "#FFFFFF"; c.beginPath(); c.moveTo(1032, 1340); c.lineTo(1078, 1340); c.quadraticCurveTo(1082, 1340 - L * .7, 1070 + L * .25, 1340 - L); c.lineTo(1040 + L * .25, 1340 - L); c.quadraticCurveTo(1034, 1340 - L * .7, 1032, 1340); c.fill();
  c.fillStyle = "rgba(30,30,40,.4)"; for (let k = 1; k < L / 12; k++) c.fillRect(1042 + k * 2.5, 1340 - k * 12, 22, 3);
}
const CUST2 = { ...STYLE.cust, top: "#3E7F67", topL: "#5A9C83" };
function withD(over, fn) { const sv = {}; for (const k in over) { sv[k] = D[k]; D[k] = over[k]; } try { fn(); } finally { Object.assign(D, sv); } }
function warmGlow(c, a = .18) { c.save(); c.globalCompositeOperation = "lighter"; const wg = c.createRadialGradient(700, 500, 40, 700, 500, 1100); wg.addColorStop(0, `rgba(255,190,110,${a})`); wg.addColorStop(1, "rgba(255,190,110,0)"); c.fillStyle = wg; c.fillRect(0, 0, W, H); c.restore(); }
function wallClock(c, x, y, r) {
  circle(c, x, y, r + 8, "#2A2E3E"); circle(c, x, y, r, "#FFFFFF");
  c.fillStyle = "#2A2E3E"; for (let i = 0; i < 12; i++) { const a = i / 12 * Math.PI * 2; c.fillRect(x + Math.sin(a) * r * .82 - 3, y - Math.cos(a) * r * .82 - 3, 6, 6); }
  c.strokeStyle = "#10213A"; c.lineCap = "round"; c.lineWidth = 9; c.beginPath(); c.moveTo(x, y); c.lineTo(x - r * .5 * Math.sin(Math.PI * 2 * 7 / 12) * -1, y - r * .5 * Math.cos(Math.PI * 2 * 7 / 12)); c.stroke();
  c.lineWidth = 6; c.beginPath(); c.moveTo(x, y); c.lineTo(x, y - r * .75); c.stroke(); circle(c, x, y, 7, "#C8372D");
}
function wallPhone(c, x, y, ring, t) {
  fillRR(c, x - 34, y - 70, 68, 140, 14, "#E9E4DA"); fillRR(c, x - 26, y - 62, 52, 124, 12, "#D6CFC2");
  const jig = ring ? Math.sin(t * 60) * 4 : 0;
  c.save(); c.translate(x + jig, y - (ring ? 6 : 0)); fillRR(c, -20, -66, 40, 132, 18, "#F6F2EA"); c.fillStyle = "#B9B2A6"; for (let i = 0; i < 3; i++) for (let j = 0; j < 2; j++) c.fillRect(-10 + j * 14, -20 + i * 14, 8, 8); c.restore();
}
function ringArcs(c, x, y, k, r0) {
  if (k <= .05) return; c.save(); c.strokeStyle = `rgba(255,255,255,${Math.min(1, k)})`; c.lineWidth = 8; c.lineCap = "round"; softShadow(c, 10, 0, "rgba(0,0,30,.5)");
  [-1, 1].forEach(sd => [0, 1].forEach(i => { const r = r0 + i * 28; c.beginPath(); c.arc(x, y, r, sd > 0 ? -.55 : Math.PI - .55, sd > 0 ? .55 : Math.PI + .55); c.stroke(); })); c.restore();
}
function topBanner(c, k, tile, name, text) {
  if (k <= 0) return; const y = mix(120, 300, k);
  c.save(); c.globalAlpha = Math.min(1, k * 1.5);
  softShadow(c, 30, 12, "rgba(0,0,0,.4)"); fillRR(c, 60, y, 960, 190, 36, "rgba(255,255,255,.97)"); noShadow(c);
  tile(c, 92, y + 34, 80); txt(c, name, 196, y + 58, 34, "#111", 800, "left"); txt(c, "now", 984, y + 58, 26, "#8A8F9C", 600, "right");
  txt(c, text, 196, y + 126, 56, "#111", 800, "left");
  c.restore();
}
function msgTile(c, x, y, s) { c.fillStyle = lg(c, x, y, x, y + s, [0, "#5BE37D"], [1, "#2DBE4E"]); rr(c, x, y, s, s, s * .24); c.fill(); c.fillStyle = "#fff"; c.beginPath(); c.ellipse(x + s / 2, y + s * .46, s * .3, s * .24, 0, 0, Math.PI * 2); c.fill(); c.beginPath(); c.moveTo(x + s * .32, y + s * .6); c.lineTo(x + s * .26, y + s * .76); c.lineTo(x + s * .44, y + s * .66); c.fill(); }
// the owner's phone: a warm, blurry shop behind it, no snow indoors
function phoneSceneIn(c, t, screen, o = {}) {
  c.fillStyle = lg(c, 0, 0, 0, H, [0, "#4A2C1C"], [1, "#24160F"]); c.fillRect(0, 0, W, H);
  const R = rng(31); for (let i = 0; i < 16; i++) { const x = R() * W, y = R() * H, r = 60 + R() * 160, g = c.createRadialGradient(x, y, 0, x, y, r); g.addColorStop(0, `rgba(255,${160 + R() * 60 | 0},90,${.18 + R() * .2})`); g.addColorStop(1, "rgba(255,170,90,0)"); c.fillStyle = g; c.fillRect(x - r, y - r, r * 2, r * 2); }
  const buzz = o.buzz || 0, bz = buzz > 0 ? Math.sin(t * 95) * buzz : 0, push = o.push || 1;
  const cx = 540 + bz * 8, cy = o.cy || 1290, s = 1.72 * push, rot = -.025 + bz * .025;
  withD(OWNER_HAND, () => {
    c.save(); c.translate(cx, cy); c.rotate(rot); c.scale(s, s); holdingHand(c, 520, 1060); c.restore();
    phoneFrame(c, cx, cy, s, rot, (g, w, h) => screen(g, w, h));
    if (o.thumb) { c.save(); c.translate(cx, cy); c.rotate(rot); c.scale(s, s); thumb(c, o.thumb.x, o.thumb.y, o.thumb.a); c.restore(); }
  });
  return { cx, cy, s, rot };
}
// a simple DriverStop screen (no real app screens shown): post a job, job posted
function dsScreen(c, w, h, t, tPress) {
  c.fillStyle = "#F4F7FB"; c.fillRect(-w / 2, -h / 2, w, h);
  c.save(); c.translate(-w / 2, -h / 2);
  statusBar(c, w, false);
  c.fillStyle = lg(c, 0, 74, 0, 230, [0, tone(C.cyan, .1)], [1, C.cyanD]); c.fillRect(0, 74, w, 156);
  const L = IMG.logo, lw = 220, lh = lw * L.height / L.width; c.drawImage(L, w / 2 - lw / 2, 152 - lh / 2, lw, lh);
  const done = t > tPress + .12, pr = prog(t, tPress, tPress + .1) * (1 - prog(t, tPress + .12, tPress + .22));
  if (!done) {
    txt(c, "Pizza & Kebab", 40, 290, 28, "#7A8194", 700, "left");
    softShadow(c, 24, 8, "rgba(10,30,60,.12)"); fillRR(c, 28, 330, w - 56, 360, 30, "#FFFFFF"); noShadow(c);
    txt(c, "Need a driver?", 60, 400, 46, "#10213A", 800, "left");
    c.font = `600 28px ${FONT}`; wrapLines(c, "Post a job and drivers nearby get it straight away.", w - 120).forEach((l, i) => txt(c, l, 60, 460 + i * 38, 28, "#5A6275", 600, "left"));
    c.save(); c.translate(w / 2, 610); c.scale(1 - pr * .06, 1 - pr * .06); fillRR(c, -(w - 120) / 2, -46, w - 120, 92, 46, C.cyan); txt(c, "Post a job", 0, 2, 40, "#0B2340", 800); c.restore();
  } else {
    const k = eO(prog(t, tPress + .12, tPress + .4)), cy = 470;
    for (let i = 0; i < 3; i++) { const q = ((t - tPress - .2) * .9 - i * .3); if (q <= 0 || q > 1) continue; c.strokeStyle = `rgba(1,192,251,${.7 * (1 - q)})`; c.lineWidth = 8; c.beginPath(); c.arc(w / 2, cy, 100 + q * 260, 0, Math.PI * 2); c.stroke(); }
    c.save(); c.translate(w / 2, cy); c.scale(back(k), back(k)); circle(c, 0, 0, 96, "#2DBE6C"); c.strokeStyle = "#fff"; c.lineWidth = 18; c.lineCap = "round"; c.lineJoin = "round"; c.beginPath(); c.moveTo(-40, 2); c.lineTo(-10, 32); c.lineTo(44, -30); c.stroke(); c.restore();
    c.globalAlpha = eO(prog(t, tPress + .3, tPress + .5)); txt(c, "Job posted", w / 2, 640, 54, "#10213A", 800); txt(c, "Sent to drivers nearby", w / 2, 696, 30, "#5A6275", 600); c.globalAlpha = 1;
  }
  c.restore();
}
function bagsLeft(c, n) { const X = [585, 640, 695, 612]; for (let i = 0; i < n; i++) bag(c, X[i], i === 3 ? 1374 : 1380, 104, 132); }
function boxesLeft(c, n) { for (let i = 0; i < n; i++) { fillRR(c, 905 + (i % 2) * 5, 1310 - 20 * (i + 1) + 0, 120, 20, 3, i % 2 ? C.kraftD : C.kraft); } }
function hookPanel(c, k) {
  if (k <= 0) return; c.save(); c.translate(540, 520); const s = mix(.7, 1, back(k)); c.scale(s, s); c.rotate(-.015); c.globalAlpha = Math.min(1, k * 2);
  softShadow(c, 30, 12, "rgba(0,10,30,.45)"); c.fillStyle = lg(c, 0, -130, 0, 130, [0, "#163E66"], [1, "#0B2340"]); rr(c, -490, -130, 980, 260, 40); c.fill(); noShadow(c);
  c.strokeStyle = "rgba(255,255,255,.14)"; c.lineWidth = 2; rr(c, -489, -129, 978, 258, 39); c.stroke();
  txt(c, "Leeds takeaways, restaurants,", 0, -78, 42, "rgba(255,255,255,.92)", 700); txt(c, "pharmacies & grocers", 0, -30, 42, "rgba(255,255,255,.92)", 700);
  c.font = `800 96px ${FONT}`; const a = "Short of a ", b = "driver?", wa = c.measureText(a).width, wb = c.measureText(b).width, x0 = -(wa + wb) / 2;
  txt(c, a, x0, 62, 96, "#FFFFFF", 800, "left"); txt(c, b, x0 + wa, 62, 96, C.cyan, 800, "left");
  c.restore();
}
function mumCard(c, w, h, t, t0) {
  const k = eO(prog(t, t0, t0 + .28)); if (k <= 0) return;
  const x = -w / 2 + 18, y = -h / 2 + mix(-200, 608, k), cw = w - 36, ch = 156;
  c.save(); c.globalAlpha = Math.min(1, k * 1.6);
  softShadow(c, 30, 12, "rgba(0,0,0,.45)"); fillRR(c, x, y, cw, ch, 36, "rgba(22,28,44,.97)"); noShadow(c);
  iconTile(c, x + 26, y + 26, 64, "mum"); txt(c, "Mum", x + 108, y + 52, 28, "#FF8FB8", 800, "left"); txt(c, "now", x + cw - 26, y + 52, 22, "rgba(255,255,255,.55)", 600, "right");
  txt(c, "DANNY. Coat.", x + 108, y + 106, 40, "#fff", 800, "left");
  c.restore();
}

// ---------- scenes ----------
function s1(c, t) {
  // weekend rush: tickets landing, owner looks at the pile, then the door. Nobody there.
  const u = t, n = Math.min(28, 17 + Math.floor(u * 6));
  const pan = eIO(prog(u, 1.05, 1.45)) * (1 - eIO(prog(u, 2.15, 2.5)));
  const z = mix(1.72, 1.45, eO(prog(u, 0, .7))) + u * .01, cx = 545 + 60 * (1 - eO(prog(u, 0, .7))) - 60 * pan;
  const toDoor = pan, toCam = eIO(prog(u, 2.25, 2.5));
  const OW = { x: 800, y: 1560, s: .48, flip: -1, mouth: toDoor > .5 ? "o" : "flat", open: .4, gx: mix(mix(.35, 1, toDoor), .1, toCam), gy: mix(mix(.8, -.05, toDoor), 0, toCam), brow: mix(.3, 1, toDoor) - .2 * toCam, worry: .4 + .5 * toCam,
    lean: .06 * toDoor, aF: .55, eF: .5, aB: .4, eB: .5, lid: blinkAt(u, [.7, 2.8]) };
  c.save(); cam(c, cx, 1330, z, 540, 1380);
  shopInterior2(c, t, 0); wallClock(c, 220, 770, 46);
  ticketWall(c, t, n);
  person(c, OW, STAFF2);
  counterBiz2(c, t, 1, 0); bagsLeft(c, 4);
  c.restore();
  sweat(c, OW, t, toCam, z);
  warmGlow(c);
  const a = back(prog(u, .05, .3)); if (a > 0) { c.save(); c.translate(540, 300); c.scale(a, a); softShadow(c, 20, 8, "rgba(0,0,0,.4)"); fillRR(c, -180, -38, 360, 76, 38, C.yellow); noShadow(c); txt(c, "Weekend rush", 0, 2, 42, "#0B2340", 800); c.restore(); }
  hookPanel(c, prog(u, .1, .4));
}
function s2(c, t) {
  // phone rings, another order prints, a customer chases theirs
  const u = t - TS.s2, z = 1.9 + u * .015;
  const ringK = buzzEnv(t, TS.s2, 1.5), toPhone = eIO(prog(u, .15, .35)) * (1 - eIO(prog(u, .9, 1.1)));
  const stress = eIO(prog(u, 1.5, 1.8)) * (1 - eIO(prog(u, 2.2, 2.4))), talk = u > 2.3 && u < 3.6, bang = eIO(prog(u, 2.3, 2.45)) * (1 - eIO(prog(u, 2.6, 2.8)));
  const OW = { x: 800, y: 1560, s: .48, flip: toPhone > .5 ? 1 : -1, mouth: talk ? (Math.sin(u * 16) > 0 ? "open" : "flat") : stress > .3 ? "o" : "flat", open: .7,
    gx: toPhone > .5 ? .7 : (u > 1.0 && u < 1.5 ? .4 : .2), gy: toPhone > .5 ? .7 : (u > 1.0 && u < 1.5 ? .8 : 0), brow: talk ? -.4 : .9, worry: talk ? 0 : .9, frown: talk ? .8 : 0,
    aF: stress > 0 ? mix(.55, 2.3, stress) : mix(.55, .9, bang), eF: stress > 0 ? mix(.5, .95, stress) : mix(.5, 1.3, bang), aB: stress > 0 ? mix(.4, -2.3, stress) : .4, eB: stress > 0 ? mix(.5, .9, stress) : .5, bob: bang * 8 };
  c.save(); cam(c, 820, 1200, z, 540, 1200);
  shopInterior2(c, t, 0);
  ticketWall(c, t, 28);
  person(c, OW, STAFF2);
  counterBiz2(c, t, u > .5 && u < 1.6, ringK > .05); bagsLeft(c, 4);
  c.restore();
  ringArcs(c, 540 + (878 - 820) * z, 1200 + (1318 - 1200) * z, ringK * 1.3, 70);
  sweat(c, OW, t, 1, z);
  warmGlow(c);
  topBanner(c, eO(prog(u, 1.15, 1.4)) * (1 - eI(prog(u, 3.6, 3.85))), msgTile, "Customer", "Where's my order?");
  const om = OW._mouth;
  if (om) speechBubble(c, clamp(om.x - 40, 340, 740), om.y - 200, ["We need a driver.", "Now."], back(prog(u, 2.3, 2.55)) * (1 - prog(u, 3.85, 3.98)), clamp(om.x - clamp(om.x - 40, 340, 740), -200, 200), { size: 64 });
}
function s3(c, t) {
  // posts the job on DriverStop; it goes straight out to drivers
  const u = t - TS.s3, tPress = TS.s3 + 1.45;
  const k = eO(prog(t, TS.s3 + .7, TS.s3 + 1.2));
  const th = { x: mix(420, 60, k), y: mix(900, 64, k) + 12 * Math.sin(Math.PI * prog(t, tPress - .05, tPress + .15)), a: -.55 };
  if (t > tPress + .35) { const q = eI(prog(t, tPress + .35, tPress + .7)); th.x = mix(th.x, 460, q); th.y = mix(th.y, 1000, q); }
  window.SB_TIME = "19:03";
  const P = phoneSceneIn(c, t, (g, w, h) => dsScreen(g, w, h, t, tPress), { push: 1 + u * .012, thumb: th, cy: 1360 });
  // the job radiating out past the phone
  if (t > tPress + .2) { c.save(); for (let i = 0; i < 4; i++) { const q = (t - tPress - .2) * .7 - i * .25; if (q <= 0 || q > 1) continue; c.strokeStyle = `rgba(1,192,251,${.75 * (1 - q)})`; c.lineWidth = 12; c.beginPath(); c.arc(P.cx, P.cy - 400, 300 + q * 900, 0, Math.PI * 2); c.stroke(); } c.restore(); }
  sticker(c, ["Book a driver *in minutes.*"], 540, 340, prog(t, tPress + .35, tPress + .65), { size: 66 });
}
function s4a(c, t) {
  // Danny's phone: the job and Mum at the same time
  window.SB_TIME = "19:04"; window.LS_DATE = "Saturday";
  phoneScene(c, t, (g, w, h) => { lockScreen(g, w, h); notifCard(g, w, h, t, TS.s4a + .1, null); mumCard(g, w, h, t, TS.s4a + .55); }, { buzz: buzzEnv(t, TS.s4a + .1, .45) + buzzEnv(t, TS.s4a + .55, .4), push: 1 + (t - TS.s4a) * .012, seed: 8 });
}
function s4b(c, t) {
  // Danny on the street reads it and smiles
  const u = t - TS.s4b, z = STREET_CAM[2] * (1.06 + u * .02);
  coldSky(c, t, 1920);
  const look = eIO(prog(u, .65, .85)), laugh = u > .25 && u < .7;
  const P = { x: DX, y: GW + 46, s: PS, mouth: laugh ? "grin" : "smile", open: .4, gx: mix(.45, .08, look), gy: mix(.65, 0, look), brow: .5, lid: laugh ? .35 : 0, redNose: .7, collar: .4,
    aF: mix(.95, .7, look), eF: mix(1.95, 1.7, look), aB: -.1, eB: .3, propF: phoneProp, bob: laugh ? Math.abs(Math.sin(u * 16)) * 6 : 0, headTilt: laugh ? .06 : 0 };
  c.save(); cam(c, STREET_CAM[0], STREET_CAM[1], z, STREET_CAM[3], STREET_CAM[4]); streetWorld(c, t);
  person(c, P, D); parkedCar(c);
  c.restore();
  breath(c, P._mouth.x, P._mouth.y, t, TS.s4b + .3, 1, .8);
  snow(c, t, 70, 3, .9); coldGrade(c, .3); frostEdges(c, .8);
}
function s4c(c, t) {
  // taps Accept
  const tPress = TS.s4c + .85, k = eO(prog(t, TS.s4c + .2, TS.s4c + .65));
  const th = { x: mix(420, 70, k), y: mix(900, 14, k) + 12 * Math.sin(Math.PI * prog(t, tPress - .05, tPress + .15)), a: -.55 };
  if (t > tPress + .4) { const q = eI(prog(t, tPress + .4, tPress + .75)); th.x = mix(th.x, 460, q); th.y = mix(th.y, 1000, q); }
  window.SB_TIME = "19:04"; window.LS_DATE = "Saturday";
  phoneScene(c, t, (g, w, h) => { lockScreen(g, w, h); notifCard(g, w, h, t, -9, tPress); mumCard(g, w, h, t, -9); }, { push: 1.04 + (t - TS.s4c) * .01, thumb: th, seed: 8 });
  sticker(c, ["Job *accepted.*"], 540, 330, prog(t, tPress + .2, tPress + .5), { size: 70 });
}
function s5a(c, t) {
  // pulls up outside the takeaway
  const u = t - TS.s5a, v = 700, uB = .3, dB = 1.1, start = CAR_STOP - v * uB - v * dB / 2;
  const du = clamp(u - uB, 0, dB), carX = u < uB ? start + v * u : start + v * uB + v * (du - du * du / (2 * dB));
  driveScene(c, t, carX, { speed: u < uB ? v : v * (1 - du / dB), brake: u > uB ? 1 : 0 });
}
function s5b(c, t) {
  // Danny walks in, picks up the order
  const u = t - TS.s5b, s = .48, z = 1.45;
  const door = eO(prog(u, 0, .25)) * (1 - eIO(prog(u, .9, 1.15))) + eO(prog(u, 2.95, 3.2));
  const walkIn = prog(u, .05, .9), took = u > 1.45, out = u > 2.6, talk = u > 1.55 && u < 2.75;
  const OW = { x: 770, y: 1560, s, flip: -1, mouth: talk ? (Math.sin(u * 16) > 0 ? "open" : "grin") : "grin", open: .7, gx: .7, gy: .05, brow: .7, lid: blinkAt(u, [.6]),
    aF: took ? mix(1.15, .3, eIO(prog(u, 1.45, 1.75))) : mix(.5, 1.15, eIO(prog(u, .5, .9))), eF: took ? mix(.2, .5, eIO(prog(u, 1.45, 1.75))) : mix(.6, .2, eIO(prog(u, .5, .9))), gripF: 1, propF: took ? null : twoBags,
    aB: -.1, eB: .3 };
  if (u > 1.75) { const w = eO(prog(u, 1.75, 2.0)), wv = Math.sin((u - 1.75) * 9); Object.assign(OW, { aF: mix(.3, 1.05, w), eF: mix(.5, 2.2, w) + w * .15 * Math.sin(u * 20), aB: mix(-.1, -2.5, w), eB: .35, headTilt: -.06 * w }); }
  let DA;
  if (!out) {
    const w = walkIn < 1 ? walkPose(u * Math.PI * 2 * 1.6) : null, reach = eIO(prog(u, 1.1, 1.45));
    DA = { x: mix(150, 470, eO(walkIn)), y: 1600, s, collar: .4, redNose: .6, mouth: "grin", open: .4, gx: .7, gy: 0, brow: .5, lid: blinkAt(u, [2.2]),
      aF: took ? mix(1.15, .25, eIO(prog(u, 1.45, 1.8))) : mix(.3, 1.15, reach), eF: took ? .3 : mix(.4, .25, reach), gripF: 1, propF: took ? twoBags : null };
    if (w) Object.assign(DA, { lF: w.lF, kF: w.kF, lB: w.lB, kB: w.kB, bob: w.bob, aB: w.aB * .6 });
  } else {
    const w = walkPose((u - 2.6) * Math.PI * 2 * 1.6);
    DA = { x: 470 - (u - 2.6) * 320, y: 1600, s, flip: -1, collar: .4, redNose: .6, mouth: "grin", gx: .7, lid: 0, brow: .3, lF: w.lF, kF: w.kF, lB: w.lB, kB: w.kB, bob: w.bob, aB: w.aB * .6, aF: .25, eF: .3, gripF: 1, propF: twoBags };
  }
  c.save(); cam(c, 545, 1330, z, 540, 1380);
  shopInterior2(c, t, door); wallClock(c, 220, 770, 46);
  ticketWall(c, t, 28);
  person(c, OW, STAFF2);
  counterBiz2(c, t, 0, 0); boxStack(c, 4);
  person(c, DA, D);
  c.restore();
  warmGlow(c);
  [[0, .9], [2.95, 3.4]].forEach(([a, b]) => { const k = prog(u, a, b); if (k <= 0 || k >= 1) return; for (let i = 0; i < 5; i++) { const px = 300 + k * (260 + i * 40), py = 1500 - i * 110 + Math.sin(k * 4 + i) * 30, r = 80 + k * 140; const g = c.createRadialGradient(px, py, 0, px, py, r); g.addColorStop(0, `rgba(235,244,255,${.35 * (1 - k)})`); g.addColorStop(1, "rgba(235,244,255,0)"); c.fillStyle = g; c.beginPath(); c.arc(px, py, r, 0, Math.PI * 2); c.fill(); } });
  const om = OW._mouth;
  if (om) speechBubble(c, clamp(om.x - 60, 360, 730), om.y - 200, ["Sorted in minutes.", "Cheers Danny!"], back(prog(u, 1.55, 1.8)) * (1 - prog(u, 3.15, 3.3)), clamp(om.x - clamp(om.x - 60, 360, 730), -200, 200), { size: 62 });
  fadeIn(c, t, TS.s5b, "#0D1430", .12);
}
// ---------- deliveries round Leeds: different doors, different people ----------
const DROPS = [
  { dur: 1.3, wall: "brick", wallCol: "#7A3B2E", door: "panel", doorCol: "#2F4A7E", frame: "#EEF0F4", num: "27", wreath: 1, line: ["Thank you!"],
    who: { skin: "#F5D0B4", skinD: "#DEAF8F", hair: "#B08850", longHair: 1, earring: "#F2D27A", top: "#E77FA6", topL: "#F29BBE", pants: "#8A8F9C", pantsL: "#A2A7B4", shoe: "#F2F2F4", shoeD: "#D6D8DE", sole: "#B9BCC6" } },
  { dur: 1.2, wall: "stone", wallCol: "#CDB88E", door: "panel", doorCol: "#5C8A6E", frame: "#E8E0CE", num: "14", plant: 1, line: ["Cheers lad!"],
    who: { ...STYLE.cust } },
  { dur: 1.2, wall: "render", wallCol: "#E7E1D4", door: "composite", doorCol: "#4A515C", frame: "#F2F3F5", num: "8", bell: 1, line: ["Legend!"],
    who: { skin: "#F2C9A6", skinD: "#D9A885", hair: "#5A3A22", knitHat: "#D9534F", glasses: 1, top: "#2E3A59", topL: "#41507A", pants: "#2A2A33", pantsL: "#3A3A46", shoe: "#E9E9EE", shoeD: "#C9CAD2", sole: "#8A8F9C" } },
  { dur: 1.6, wall: "clad", wallCol: "#59616B", door: "glass", doorCol: "#B9C0CA", frame: "#3A4048", num: "Flat 3", buzzer: 1, line: ["Ta love!"],
    who: { skin: "#F4CFB0", skinD: "#DDAE8C", hair: "#3B2618", longHair: 1, top: "#2C8C8C", topL: "#3FA6A6", knit: 1, pants: "#3E4A5A", pantsL: "#566578", shoe: "#C98A2E", shoeD: "#A9702A", sole: "#6E4A1E" } },
];
function doorFacade2(c, t, open, d) {
  const G = 1600, dx = 560, dw = 270, dy = 1030, R = rng(7 + d.num.length);
  c.fillStyle = "#0E1530"; c.fillRect(-400, -400, W + 800, H + 800);
  if (d.wall === "brick") brickWall(c, -400, -200, W + 400, G, d.wallCol, 31);
  else if (d.wall === "stone") { c.fillStyle = d.wallCol; c.fillRect(-400, -200, W + 800, G + 200); for (let y = -200, r = 0; y < G; y += 90, r++) for (let x = -400 + (r % 2) * 100; x < W + 400; x += 200) { c.fillStyle = `rgba(${R() > .5 ? "255,255,255" : "90,70,40"},${.04 + R() * .08})`; c.fillRect(x + 3, y + 3, 194, 84); c.fillStyle = "rgba(90,70,40,.35)"; c.fillRect(x, y, 200, 3); c.fillRect(x, y, 3, 90); } }
  else if (d.wall === "render") { c.fillStyle = d.wallCol; c.fillRect(-400, -200, W + 800, G + 200); c.fillStyle = "rgba(0,0,0,.03)"; for (let i = 0; i < 900; i++) c.fillRect(-400 + R() * (W + 800), -200 + R() * (G + 200), 3, 3); brickWall(c, -400, G - 150, W + 400, G, "#8A5A44", 12); }
  else { c.fillStyle = d.wallCol; c.fillRect(-400, -200, W + 800, G + 200); c.fillStyle = "rgba(0,0,0,.18)"; for (let x = -400; x < W + 400; x += 56) c.fillRect(x, -200, 4, G + 200); c.fillStyle = "#3A4048"; c.fillRect(-400, 880, W + 800, 18); }
  // a window to the left, warm inside
  if (d.wall === "brick" || d.wall === "stone") { sashWindow(c, 110, 1060, 300, 360, 1, 1); sashWindow(c, 100, 300, 280, 360, 0, 1); sashWindow(c, 650, 300, 280, 360, 1, 1); }
  else { [[100, 1060, 320, 340, 1], [100, 330, 320, 320, 0], [640, 330, 320, 320, 1]].forEach(([x, y, w, h, lit]) => { fillRR(c, x - 12, y - 12, w + 24, h + 24, 6, "#2E333B"); c.fillStyle = lit ? lg(c, 0, y, 0, y + h, [0, "#FFE7A6"], [1, "#F7B860"]) : lg(c, 0, y, 0, y + h, [0, "#2A3352"], [1, "#1A2038"]); c.fillRect(x, y, w, h); c.fillStyle = "#2E333B"; c.fillRect(x + w / 2 - 5, y, 10, h); c.fillStyle = "rgba(235,244,255,.6)"; c.fillRect(x - 12, y + h + 6, w + 24, 8); }); }
  // door surround
  const glass = d.door === "glass";
  fillRR(c, dx - 26, dy - 110, dw + 52, G - dy + 110, [10, 10, 0, 0], d.frame);
  if (!glass) { c.fillStyle = "#F5C565"; c.fillRect(dx, dy - 92, dw, 78); c.fillStyle = d.frame; [1, 2].forEach(i => c.fillRect(dx + dw * i / 3 - 3, dy - 92, 6, 78)); }
  else { c.fillStyle = "#2E333B"; c.fillRect(dx, dy - 92, dw, 78); txt(c, d.num, dx + dw / 2, dy - 53, 34, "#FFFFFF", 800); }
  // inside
  c.fillStyle = glass ? lg(c, 0, dy, 0, G, [0, "#F4F1E8"], [1, "#D9D3C4"]) : lg(c, 0, dy, 0, G, [0, "#F2C47A"], [1, "#C98A4A"]); c.fillRect(dx, dy, dw, G - dy);
  if (open > 0) { c.save(); c.globalCompositeOperation = "lighter"; const g = c.createRadialGradient(dx + dw / 2, dy + 200, 10, dx + dw / 2, dy + 200, 700); g.addColorStop(0, `rgba(255,200,120,${.3 * open})`); g.addColorStop(1, "rgba(255,190,110,0)"); c.fillStyle = g; c.fillRect(-200, 600, W + 400, 1320); c.restore(); }
  // the door itself swinging in
  const lw = dw * (1 - open * .82), L = dx + dw - lw;
  c.save(); c.beginPath(); c.moveTo(L, dy); c.lineTo(dx + dw, dy - open * 10); c.lineTo(dx + dw, G + open * 6); c.lineTo(L, G); c.closePath(); c.clip();
  if (glass) { c.fillStyle = d.frame; c.fillRect(L, dy - 20, lw, G - dy + 40); c.fillStyle = "rgba(200,225,245,.55)"; c.fillRect(L + 18, dy + 18, lw - 36, G - dy - 36); c.fillStyle = "rgba(255,255,255,.35)"; c.fillRect(L + 30, dy + 30, Math.max(0, lw * .12), G - dy - 60); fillRR(c, L + 24, dy + 250, 12, 120, 5, "#D9DDE3"); }
  else {
    c.fillStyle = lg(c, L, 0, dx + dw, 0, [0, tone(d.doorCol, .12)], [1, tone(d.doorCol, -.15)]); c.fillRect(L, dy - 20, lw, G - dy + 40);
    if (d.door === "panel") { c.strokeStyle = "rgba(0,0,0,.25)"; c.lineWidth = 4; c.strokeRect(L + 22, dy + 26, lw - 44, 200); c.strokeRect(L + 22, dy + 270, lw - 44, 250); fillRR(c, L + 40, dy + 236, Math.max(10, lw - 160), 14, 6, "#C9A04E"); circle(c, L + 30, dy + 280, 9, "#C9A04E"); }
    else { c.fillStyle = "rgba(200,225,245,.7)"; c.fillRect(L + lw * .62, dy + 40, lw * .14, G - dy - 120); fillRR(c, L + 22, dy + 250, 12, 110, 5, "#D9DDE3"); }
    if (d.door !== "glass" && d.num && open < .5) { fillRR(c, L + lw / 2 - 34, dy + 120, 68, 46, 6, "#F5F1E6"); txt(c, d.num, L + lw / 2, dy + 145, 30, "#14213D", 800); }
    if (d.wreath && open < .4) { const wx = L + lw / 2, wy = dy + 80; c.strokeStyle = "#2E6B3E"; c.lineWidth = 22; c.beginPath(); c.arc(wx, wy, 40, 0, Math.PI * 2); c.stroke(); c.strokeStyle = "#3F8A50"; c.lineWidth = 8; c.beginPath(); c.arc(wx, wy, 40, 0, Math.PI * 2); c.stroke(); for (let i = 0; i < 6; i++) circle(c, wx + Math.cos(i) * 40, wy + Math.sin(i) * 40, 6, "#D9342B"); c.fillStyle = "#D9342B"; c.beginPath(); c.moveTo(wx, wy + 36); c.lineTo(wx - 22, wy + 64); c.lineTo(wx + 22, wy + 64); c.closePath(); c.fill(); }
  }
  c.restore();
  // extras by the door
  if (d.plant) { fillRR(c, dx - 150, G - 120, 90, 110, 10, "#8A5A44"); c.fillStyle = "#3F8A50"; for (let i = 0; i < 7; i++) { c.beginPath(); c.ellipse(dx - 105 + Math.cos(i * .9) * 30, G - 150 - i * 12, 26, 14, i * .6, 0, Math.PI * 2); c.fill(); } }
  if (d.bell) { fillRR(c, dx + dw + 40, dy + 230, 34, 80, 10, "#22252E"); circle(c, dx + dw + 57, dy + 284, 10, "#5AD1FF"); circle(c, dx + dw + 57, dy + 250, 6, "#3A3F4A"); }
  if (d.buzzer) { fillRR(c, dx + dw + 36, dy + 190, 70, 160, 8, "#B9C0CA"); for (let i = 0; i < 6; i++) { fillRR(c, dx + dw + 46, dy + 204 + i * 24, 50, 16, 4, "#2E333B"); } }
  if (d.wall !== "clad") { c.fillStyle = "rgba(255,230,160,.9)"; circle(c, dx + dw + 70, dy - 60, 18, "#FFE7A6"); c.save(); c.globalCompositeOperation = "lighter"; const lg2 = c.createRadialGradient(dx + dw + 70, dy - 60, 4, dx + dw + 70, dy - 60, 160); lg2.addColorStop(0, "rgba(255,220,150,.45)"); lg2.addColorStop(1, "rgba(255,220,150,0)"); c.fillStyle = lg2; c.fillRect(dx + dw - 100, dy - 230, 340, 340); c.restore(); }
  // step and pavement
  fillRR(c, dx - 40, G - 6, dw + 80, 30, 4, d.wall === "stone" ? "#B9A782" : "#9AA0B4");
  c.fillStyle = lg(c, 0, G + 24, 0, G + 120, [0, "#8E97AE"], [1, "#77819A"]); c.fillRect(-400, G + 24, W + 800, 96);
  c.fillStyle = "rgba(235,244,255,.55)"; c.fillRect(-400, G + 24, W + 800, 6); c.fillRect(dx - 40, G - 6, dw + 80, 6);
  c.fillStyle = "#B5BCCD"; c.fillRect(-400, G + 120, W + 800, 14); c.fillStyle = lg(c, 0, G + 134, 0, H, [0, "#2C3348"], [1, "#1A1F30"]); c.fillRect(-400, G + 134, W + 800, H);
}
function s6b(c, t) {
  let t0 = TS.s6b, i = 0; while (i < DROPS.length - 1 && t >= t0 + DROPS[i].dur) { t0 += DROPS[i].dur; i++; }
  const d = DROPS[i], u = t - t0, s6 = .48, z = mix(1.62, 1.52, eO(prog(u, 0, .25))) + u * .01;
  const open = eO(prog(u, 0, .22)), stepIn = eO(prog(u, .08, .3));
  const hand = eIO(prog(u, .1, .38)), take = eIO(prog(u, .3, .45)), passed = u > .45, retract = eIO(prog(u, .5, .75));
  const talk = u > .5 && u < d.dur - .1;
  const CU = { x: mix(760, 716, stepIn), y: 1600, s: s6, flip: -1, mouth: talk ? (Math.sin(u * 15) > 0 ? "open" : "grin") : "smile", open: .6, gx: .8, gy: .1, brow: .7, lid: 0,
    aB: mix(mix(-.1, .95, take), .12, retract), eB: mix(mix(.3, .35, take), .2, retract), gripB: 1, propB: passed ? bagProp : null, aF: .2, eF: .3 };
  if (u > .55) { const w = eO(prog(u, .55, .75)), wv = Math.sin((u - .55) * 10); Object.assign(CU, { aF: mix(.2, 1.15, w) + w * wv * .12, eF: mix(.3, 1.5, w) + w * wv * .2, propF: w > .3 ? palm(d.who, wv) : null }); }
  const DA = { x: 340, y: 1640, s: s6, mouth: "grin", open: .4, gx: .75, gy: -.05, brow: .4, collar: .4, redNose: .8,
    aF: passed ? mix(1.15, .2, retract) : mix(.9, 1.15, hand), eF: passed ? mix(.25, .3, retract) : mix(.5, .25, hand), gripF: 1, propF: passed ? null : bagProp };
  if (i === DROPS.length - 1 && u > .9) { const w = eO(prog(u, .9, 1.1)), wv = Math.sin((u - .9) * 10); Object.assign(DA, { gx: mix(.75, .1, w), aF: mix(.2, 1.15, w) + w * wv * .12, eF: mix(.3, 1.5, w) + w * wv * .2, propF: w > .3 ? palm(D, wv) : null }); }
  c.save(); cam(c, 545, 1360, z, 540, 1380);
  doorFacade2(c, t, open, d);
  if (open > 0) person(c, CU, d.who);
  person(c, DA, D);
  c.restore();
  breath(c, DA._mouth.x, DA._mouth.y, t, t0 + .2, 1, .7);
  snow(c, t, 60, 7 + i, .85); coldGrade(c, .22); frostEdges(c, .6);
  const cm = CU._mouth || { x: 760, y: 900 };
  speechBubble(c, Math.min(780, cm.x - 30), cm.y - 160, d.line, back(prog(u, .5, .7)) * (1 - prog(u, d.dur - .08, d.dur)), 50, { size: 66 });
  // running count of drops, popping up each time an order lands
  const n = i + (u > .45 ? 1 : 0);
  if (n > 0) { const pk = i === 0 ? prog(u, .45, .7) : 1, bump = 1 + .12 * (1 - eO(prog(u, .45, .65))) * (u > .45 ? 1 : 0); c.save(); c.translate(540, 330); c.scale(bump, bump); sticker(c, [n === 1 ? "Order *delivered.*" : `*${n}* orders delivered.`], 0, 0, pk, { size: 70 }); c.restore(); }
}
function s7(c, t) {
  window.SHOP = { ...SHOP_THEME, noStaff: 1 };
  const lt = t - TS.s7, GR = 1120, Z = .85;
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
  person(c, { x: sx + 572, y: GR - 2, s: PS, flip: -1, mouth: "grin", gx: .4, brow: .6, aF: mix(.25, 1.15, up) + up * wv * .14, eF: mix(.4, 1.5, up) + up * wv * .22, propF: up > .3 ? palm(STAFF2, wv) : null }, STAFF2);
  const DA = { x: 250, y: GR + 30, s: PS, mouth: "grin", gx: .15, brow: .6, collar: .4, redNose: .8, aF: mix(.25, 1.15, up) + up * wv * .14, eF: mix(.4, 1.5, up) + up * wv * .22, propF: up > .3 ? palm(D, wv) : null, aB: .15, eB: .3, gripB: 1, propB: twoBags, lid: blinkAt(lt, [2.6]) };
  softEll(c, 254, GR + 44, 50, 6, .3); person(c, DA, D);
  carSide(c, 560, GR + 134, CS, { frost: 1, lights: 1 }); carLightsGlow(c, 560, GR + 134, CS, prog(lt, .6, .7));
  c.restore(); c.restore();
  c.fillStyle = lg(c, 0, 0, 0, 640, [0, "rgba(10,14,36,.92)"], [.7, "rgba(10,14,36,.6)"], [1, "rgba(10,14,36,0)"]); c.fillRect(0, 0, W, 640);
  const L = IMG.logo, lw = 400, lh = lw * L.height / L.width, ly = 190;
  const kp = prog(lt, .05, .6), ky = (1 - elastic(kp)) * -700, kb = { y: 3 / 518, w: 289 / 1043, h: 289 / 518 };
  c.save(); c.translate(540, ly + lh * (kb.y + kb.h / 2) + ky); c.rotate((1 - eO(kp)) * -1.4); c.drawImage(IMG.key, -lw * kb.w / 2, -lh * kb.h / 2, lw * kb.w, lh * kb.h); c.restore();
  const wk = back(prog(lt, .25, .55)); if (wk > 0) { const wy = ly + lh * (324 / 518), ww = lw * (1039 / 1043), wh = lh * (192 / 518); c.save(); c.translate(540, wy + wh); c.scale(wk, wk); c.drawImage(IMG.word, -ww / 2, -wh, ww, wh); c.restore(); }
  const a1 = eO(prog(lt, .5, .8)); c.save(); c.globalAlpha = a1; softShadow(c, 18, 0, "rgba(0,0,30,1)");
  const tag = "On-demand delivery for your business"; c.font = `800 54px ${FONT}`; txt(c, tag, 540, ly + lh + 44 + (1 - a1) * 20, Math.min(54, 54 * 980 / c.measureText(tag).width), "#fff", 800); noShadow(c); c.restore();
  snow(c, t, 60, 9, .8);
  const py = 1300, pk = back(prog(lt, 1.1, 1.4));
  c.save(); c.translate(540, py); c.scale(pk, pk); softShadow(c, 30, 10, "rgba(1,192,251,.55)"); c.fillStyle = lg(c, 0, -64, 0, 64, [0, tone(C.cyan, .18)], [1, C.cyanD]); rr(c, -390, -64, 780, 128, 64); c.fill(); noShadow(c); txt(c, "Download the DriverStop app", 0, 2, 50, "#0B2340", 800); c.restore();
  const a2 = eO(prog(lt, 1.4, 1.7));
  c.save(); c.globalAlpha = a2; softShadow(c, 16, 0, "rgba(0,0,20,1)");
  // bookmark icon + save line
  c.font = `700 40px ${FONT}`; const sl = "Save this for your next busy night", sw = c.measureText(sl).width, bx = 540 - sw / 2 - 30;
  c.fillStyle = "#fff"; c.beginPath(); c.moveTo(bx - 16, py + 92); c.lineTo(bx + 16, py + 92); c.lineTo(bx + 16, py + 134); c.lineTo(bx, py + 120); c.lineTo(bx - 16, py + 134); c.closePath(); c.fill();
  txt(c, sl, 540 + 22, py + 114, 40, "#fff", 700);
  txt(c, "@driverstop.uk", 540, py + 186, 46, "#fff", 800);
  noShadow(c); c.restore();
  fadeIn(c, t, TS.s7, "#0D1430", .2);
}
VIDS.short = (c, t) => {
  window.SHOP = SHOP_THEME;
  if (t < TS.s2) return s1(c, t);
  if (t < TS.s3) return s2(c, t);
  if (t < TS.s4a) return s3(c, t);
  if (t < TS.s4b) return s4a(c, t);
  if (t < TS.s4c) return s4b(c, t);
  if (t < TS.s5a) return s4c(c, t);
  if (t < TS.s5b) return s5a(c, t);
  if (t < TS.s6b) return s5b(c, t);
  if (t < TS.s7) return s6b(c, t);
  return s7(c, t);
};

// ---------- reel cover ----------
VIDS.shortcover = (c, t) => {
  window.SHOP = SHOP_THEME;
  const z = 1.55, s = .48;
  const OW = { x: 800, y: 1560, s, flip: -1, mouth: "grin", open: .7, gx: .7, gy: .05, brow: .8, aF: 1.05, eF: 2.25, aB: -2.6, eB: .35, headTilt: -.06 };
  const DA = { x: 470, y: 1600, s, collar: .4, redNose: .6, mouth: "grin", open: .4, gx: .12, gy: 0, brow: .6, aF: .3, eF: .3, gripF: 1, propF: twoBags, aB: .25, eB: .3, gripB: 1, propB: twoBags };
  c.save(); cam(c, 610, 1079, z, 540, 690 + (1079 - 782) * z);
  shopInterior2(c, t, 0); wallClock(c, 220, 770, 46);
  ticketWall(c, t, 28);
  person(c, OW, STAFF2);
  counterBiz2(c, t, 1, 0);
  person(c, DA, D);
  c.restore();
  warmGlow(c);
  // logo on a navy pill so it reads on the light wall
  const L = IMG.logo, lw = 210, lh = lw * L.height / L.width;
  c.save(); softShadow(c, 24, 8, "rgba(0,10,30,.4)"); fillRR(c, 540 - 160, 252, 320, lh + 26, (lh + 26) / 2, "#0B2340"); noShadow(c); c.drawImage(L, 540 - lw / 2, 265, lw, lh); c.restore();
  c.save(); c.translate(0, 30); hookPanel(c, 1); c.restore();
};
