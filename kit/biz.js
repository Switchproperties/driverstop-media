// Business reel: Friday rush at the Pizza & Kebab, the driver lets them down, DriverStop sorts it.
const TB = { b2: 3.4, b3: 6.0, b4: 9.0, b5: 12.8, b6: 17.4, b7: 21.8, b8: 24.0, end: 28.2 };
const NT = 14; // orders on the rail

// ---------- the counter, tickets and bags ----------
function ticketRail(c, t, n, flyAt) {
  c.fillStyle = "#AEB4C2"; c.fillRect(468, 952, 484, 12); c.fillStyle = "#E2E6EE"; c.fillRect(468, 952, 484, 4);
  for (let i = 0; i < n; i++) {
    const x = 486 + i * 32, ft = flyAt ? flyAt[i] : 99, p = clamp((t - ft) / .4), pop = flyAt ? 1 : 1;
    if (p >= 1) continue;
    c.save(); c.translate(x + 22 + eI(p) * 260, 962 - eO(p) * 160 + p * p * 120); c.rotate(-.06 + (i % 3 - 1) * .05 + p * 1.4); c.globalAlpha = 1 - p * p;
    fillRR(c, -22, 0, 44, 92, 3, "#FFFFFF"); c.fillStyle = "#C8372D"; c.fillRect(-22, 0, 44, 10);
    c.fillStyle = "rgba(30,30,40,.55)"; for (let k = 0; k < 5; k++) c.fillRect(-15, 20 + k * 13, 30 - (k * 7 % 14), 5);
    if (p > 0) { c.strokeStyle = "#2DBE6C"; c.lineWidth = 7; c.lineCap = "round"; c.beginPath(); c.moveTo(-11, 52); c.lineTo(-2, 62); c.lineTo(14, 40); c.stroke(); }
    c.restore();
  }
}
function counterBiz(c, t, printing) {
  c.fillStyle = lg(c, 0, 1380, 0, 1404, [0, "#E2E6EE"], [1, "#AEB4C2"]); c.fillRect(540, 1380, 700, 24);
  c.fillStyle = lg(c, 0, 1404, 0, 1600, [0, "#9C2E2E"], [1, "#7A2222"]); c.fillRect(552, 1404, 690, 196);
  c.fillStyle = C.yellow; c.fillRect(552, 1440, 690, 8);
  fillRR(c, 860, 1310, 80, 70, 8, "#22252E"); fillRR(c, 868, 1318, 64, 38, 5, "#5AD1FF");
  // receipt printer spitting orders out
  fillRR(c, 950, 1336, 70, 44, 8, "#2E323C");
  const L = printing ? 30 + 70 * ((t * 1.8) % 1) : 26;
  c.fillStyle = "#FFFFFF"; c.beginPath(); c.moveTo(962, 1340); c.lineTo(1008, 1340); c.quadraticCurveTo(1012, 1340 - L * .7, 1000 + L * .25, 1340 - L); c.lineTo(970 + L * .25, 1340 - L); c.quadraticCurveTo(964, 1340 - L * .7, 962, 1340); c.fill();
  c.fillStyle = "rgba(30,30,40,.4)"; for (let k = 1; k < L / 12; k++) c.fillRect(972 + k * 2.5, 1340 - k * 12, 22, 3);
}
const BAGX = [590, 655, 720, 785, 690];
function counterBags(c, n) { for (let i = 0; i < n; i++) bag(c, BAGX[i], i === 4 ? 1380 - 6 : 1380, 104, 132); }
function boxStack(c, n) { for (let i = 0; i < n; i++) { fillRR(c, 600 - 70 + (i % 2) * 6, 1380 - 22 * (i + 1), 150, 22, 3, i % 2 ? C.kraftD : C.kraft); c.fillStyle = "rgba(0,0,0,.15)"; c.fillRect(530 + (i % 2) * 6, 1380 - 22 * (i + 1) + 18, 150, 4); } }
function palm(ST, wv) {
  return (g, hx, hy) => { g.save(); g.translate(hx + 2, hy - 10); g.rotate(-.12 + wv * .18); fillRR(g, -24, -34, 48, 40, 16, ST.skinD); fillRR(g, -22, -32, 44, 36, 14, ST.skin); for (let i = 0; i < 4; i++) { fillRR(g, -22 + i * 11.5, -58, 11, 30, 5.5, ST.skinD); fillRR(g, -21 + i * 11.5, -57, 9, 28, 4.5, ST.skin); } g.save(); g.translate(-22, -8); g.rotate(-.9); fillRR(g, -6, -24, 12, 26, 6, ST.skinD); fillRR(g, -5, -23, 10, 24, 5, ST.skin); g.restore(); g.restore(); };
}
function twoBags(g, x, y) { bag(g, x + 4, y + 300, 220, 280); bag(g, x + 70, y + 316, 220, 280); }
function sweat(c, P, t, k, z) {
  if (k <= 0 || !P._mouth) return; const m = P._mouth, sc = P.s * z;
  for (let i = 0; i < 3; i++) { const ph = (t * 1.7 + i / 3) % 1, dx = (40 + i * 30 + ph * 120) * sc, dy = (-230 + i * 20 - ph * 60 + ph * ph * 160) * sc;
    c.save(); c.globalAlpha = k * (1 - ph); c.translate(m.x + dx, m.y + dy); c.fillStyle = "#9FE3FF"; c.beginPath(); c.moveTo(0, -20 * sc * 2); c.quadraticCurveTo(12 * sc * 2, 0, 0, 10 * sc * 2); c.quadraticCurveTo(-12 * sc * 2, 0, 0, -20 * sc * 2); c.fill(); c.restore(); }
}
function bang(c, x, y, k, s = 1) { if (k <= 0) return; c.save(); c.translate(x, y); const q = back(k) * s; c.scale(q, q); c.rotate(.12); softShadow(c, 14, 4, "rgba(0,0,0,.4)"); txt(c, "!", 0, 0, 150, C.yellow, 800); noShadow(c); c.restore(); }

// ---------- scenes ----------
function b1(c, t) {
  // Friday rush: tickets piling up, printer going, owner flat out
  const u = t, z = 1.6 + u * .02, n = Math.min(NT, 8 + Math.floor(u * 2.2));
  const busy = Math.sin(u * 9);
  const OW = { x: 770, y: 1560, s: .48, flip: u % 1.6 < .8 ? -1 : 1, mouth: Math.sin(u * 5) > .3 ? "o" : "flat", open: .5, gx: .5 + .4 * Math.sin(u * 7), gy: .1, brow: .9, worry: 1,
    aF: 1.0 + .35 * busy, eF: 1.2 + .4 * Math.sin(u * 9 + 1), aB: .9 - .35 * busy, eB: 1.3, lid: 0 };
  c.save(); cam(c, 650, 1250, z, 540, 1200);
  shopInterior(c, t, 0);
  ticketRail(c, t, n);
  person(c, OW, STAFF);
  counterBiz(c, t, 1); boxStack(c, Math.min(6, 2 + Math.floor(u * 1.4))); counterBags(c, Math.min(5, 1 + Math.floor(u * 1.3)));
  c.restore();
  sweat(c, OW, t, 1, z);
  c.save(); c.globalCompositeOperation = "lighter"; const wg = c.createRadialGradient(700, 500, 40, 700, 500, 1100); wg.addColorStop(0, "rgba(255,190,110,.18)"); wg.addColorStop(1, "rgba(255,190,110,0)"); c.fillStyle = wg; c.fillRect(0, 0, W, H); c.restore();
  sticker(c, ["Friday night.", `*${n} orders* waiting.`], 540, 400, prog(u, .25, .55), { size: 72 });
}
function b2(c, t) {
  // the usual driver bails
  const t0 = TB.b2;
  phoneScene(c, t, (g, w, h) => chatScreen2(g, w, h, t, [
    { text: "You on tonight? It's mad busy", me: 1, t: -9 },
    { typing: 1, t: t0 + .15, until: t0 + .75 },
    { text: "Can't make it tonight mate", t: t0 + .75 },
    { text: "Car's packed in. Sorry", t: t0 + 1.4 },
  ], { name: "Gaz (driver)", letter: "G", c1: "#9AA3B5", c2: "#6B7489" }), { buzz: buzzEnv(t, t0 + .7, .5) + buzzEnv(t, t0 + 1.35, .4) * .8, push: 1 + (t - t0) * .012, seed: 21 });
}
function b3(c, t) {
  // head in hands, then the idea: post a job on DriverStop
  const u = t - TB.b3, z = 2.15 + u * .02;
  const palmFace = eIO(prog(u, 0, .25)) * (1 - eIO(prog(u, 1.0, 1.2)));
  const idea = eO(prog(u, 1.05, 1.3)), phone = eIO(prog(u, 1.35, 1.6)), tap = u > 1.85 && u < 1.95;
  const OW = { x: 770, y: 1560, s: .48, flip: -1, mouth: palmFace > .5 ? "flat" : idea > .5 && phone < .5 ? "o" : "smile", open: .6, gx: phone > .5 ? .3 : .75, gy: phone > .5 ? .7 : 0,
    brow: mix(.1, 1, idea), worry: palmFace, lid: palmFace * .6, headDrop: 10 * palmFace,
    aF: phone > 0 ? mix(1.9, .95, phone) : mix(.2, 1.9, palmFace), eF: phone > 0 ? mix(1.34, 1.7, phone) : mix(.3, 1.34, palmFace),
    aB: mix(-.1, .9, phone), eB: mix(.3, 1.9, phone) + (tap ? .15 : 0), propF: phone > .4 ? phoneProp : null, gripF: phone > .4 };
  c.save(); cam(c, 760, 1180, z, 540, 1180);
  shopInterior(c, t, 0);
  ticketRail(c, t, NT);
  person(c, OW, STAFF);
  counterBiz(c, t, 1); boxStack(c, 6); counterBags(c, 5);
  c.restore();
  sweat(c, OW, t, 1 - idea, z);
  const m = OW._mouth;
  if (m) bang(c, m.x + 40, m.y - 300, prog(u, 1.05, 1.3) * (1 - prog(u, 1.75, 1.85)), 1.7);
  // the job goes out: cyan rings from his phone
  if (u > 1.9 && OW._hF) { const h = OW._hF; c.save(); for (let i = 0; i < 4; i++) { const k = (u - 1.9 - i * .22); if (k < 0 || k > .9) continue; c.strokeStyle = `rgba(1,192,251,${.9 * (1 - k / .9)})`; c.lineWidth = 12; c.beginPath(); c.arc(h.x, h.y - 30, 40 + k * 900, 0, Math.PI * 2); c.stroke(); } c.restore(); }
  c.save(); c.globalCompositeOperation = "lighter"; const wg = c.createRadialGradient(700, 500, 40, 700, 500, 1100); wg.addColorStop(0, "rgba(255,190,110,.16)"); wg.addColorStop(1, "rgba(255,190,110,0)"); c.fillStyle = wg; c.fillRect(0, 0, W, H); c.restore();
  sticker(c, ["Posts a job on", "*DriverStop*"], 540, 420, prog(u, 1.95, 2.25), { size: 70 });
}
function b4(c, t) {
  // Danny round the corner gets the job and drives over
  const u = t - TB.b4, v = 700, ua = .7, da = .6, dc = 1.3, db = 1.1, start = CAR_STOP - (v * da / 2 + v * dc + v * db / 2);
  let carX, speed;
  if (u < ua) { carX = start; speed = 0; }
  else if (u < ua + da) { const q = u - ua; carX = start + v * q * q / (2 * da); speed = v * q / da; }
  else if (u < ua + da + dc) { const q = u - ua - da; carX = start + v * da / 2 + v * q; speed = v; }
  else { const q = Math.min(db, u - ua - da - dc); carX = start + v * da / 2 + v * dc + v * (q - q * q / (2 * db)); speed = v * (1 - q / db); }
  driveScene(c, t, carX, { speed, brake: (u > ua + da + dc || u < ua) ? 1 : 0 });
  // the job pops up over his car, then it's accepted
  const camX = carX + 60, rx = 500 + (carX - 20 - camX) * 1.42, ry = 1150 + (1300 - 216 - 1040) * 1.42;
  const k = prog(u, .2, .45) * (1 - prog(u, 1.45, 1.65)), acc = u > .75;
  if (k > 0) {
    c.save(); c.translate(rx + 40, ry - 110); const s = back(k); c.scale(s, s); c.globalAlpha = Math.min(1, k * 2);
    softShadow(c, 24, 8, "rgba(0,0,20,.45)"); fillRR(c, -250, -120, 500, 110, 55, acc ? "#2DBE6C" : "#FFFFFF");
    c.beginPath(); c.moveTo(-22, -12); c.lineTo(22, -12); c.lineTo(0, 22); c.closePath(); c.fill(); noShadow(c);
    if (acc) { c.strokeStyle = "#fff"; c.lineWidth = 12; c.lineCap = "round"; c.beginPath(); c.moveTo(-190, -66); c.lineTo(-168, -44); c.lineTo(-130, -88); c.stroke(); txt(c, "Accepted", 30, -64, 52, "#fff", 800); }
    else { iconTile(c, -232, -104, 78, "ds"); txt(c, "New job nearby", 46, -64, 46, "#10213A", 800); }
    c.restore();
  }
}
function b5(c, t) {
  // Danny walks in, the owner could hug him, Danny takes the lot
  const u = t - TB.b5, s = .48, z = 1.45;
  const door = eO(prog(u, 0, .25)) * (1 - eIO(prog(u, .9, 1.2))) + eO(prog(u, 3.55, 3.8)) * (1 - eIO(prog(u, 4.3, 4.55)));
  const walkIn = prog(u, .05, 1.0), took = u > 2.85, out = u > 3.1;
  const talkD = u > 1.0 && u < 1.8, cheer = eO(prog(u, 1.9, 2.15)) * (1 - eIO(prog(u, 2.9, 3.1))), talkO = u > 2.0 && u < 2.8, talkO2 = u > 3.4 && u < 4.1;
  const reach = eIO(prog(u, 2.5, 2.85)) * (1 - eIO(prog(u, 2.85, 3.1)));
  const OW = { x: 770, y: 1560, s, flip: -1, mouth: talkO || talkO2 ? (Math.sin(u * 16) > 0 ? "open" : "grin") : cheer > .3 ? "grin" : "smile", open: .7, gx: .7, gy: .05, brow: .7, worry: (1 - prog(u, .6, 1.4)) * .8,
    aF: mix(.3, 1.05, cheer), eF: mix(.5, 2.25, cheer) + cheer * .15 * Math.sin(u * 22), aB: mix(-.1, -2.6, cheer), eB: mix(.3, .35, cheer), headTilt: -.08 * cheer, lid: blinkAt(u, [3.0]), bob: cheer * Math.abs(Math.sin(u * 14)) * 10 };
  if (u > 3.3) { const wv = Math.sin((u - 3.3) * 10), w = eO(prog(u, 3.3, 3.5)); Object.assign(OW, { aF: mix(.3, 1.15, w) + w * wv * .12, eF: mix(.5, 1.5, w) + w * wv * .2, propF: w > .3 ? palm(STAFF, wv) : null }); }
  let DA;
  if (!out) {
    const w = walkIn < 1 ? walkPose(u * Math.PI * 2 * 1.6) : null;
    DA = { x: mix(150, 440, eO(walkIn)), y: 1600, s, collar: 1, redNose: .7, mouth: talkD ? (Math.sin(u * 15) > -.2 ? "grin" : "smile") : "grin", open: .4, gx: .7, gy: 0, brow: .5, lid: blinkAt(u, [1.9]),
      aF: took ? mix(1.2, .25, eIO(prog(u, 2.85, 3.1))) : mix(.3, 1.2, reach), eF: took ? .3 : mix(.4, .3, reach), gripF: 1, propF: took ? twoBags : null,
      aB: took ? .15 : mix(-.1, 1.0, reach), eB: .3, gripB: 1, propB: took ? twoBags : null };
    if (w) Object.assign(DA, { lF: w.lF, kF: w.kF, lB: w.lB, kB: w.kB, bob: w.bob, aB: w.aB * .6 });
  } else {
    const w = walkPose((u - 3.1) * Math.PI * 2 * 1.6);
    DA = { x: 440 - (u - 3.1) * 290, y: 1600, s, flip: -1, collar: 1, redNose: .7, mouth: "grin", gx: .7, lid: 0, brow: .3, lF: w.lF, kF: w.kF, lB: w.lB, kB: w.kB, bob: w.bob, aB: .15, eB: .3, aF: .25, eF: .3, gripF: 1, gripB: 1, propF: twoBags, propB: twoBags };
  }
  c.save(); cam(c, 545, 1330, z, 540, 1380);
  shopInterior(c, t, door);
  ticketRail(c, t, NT);
  person(c, OW, STAFF);
  counterBiz(c, t, 0); boxStack(c, 6); counterBags(c, took ? 0 : 5);
  person(c, DA, D);
  c.restore();
  c.save(); c.globalCompositeOperation = "lighter"; const wg = c.createRadialGradient(700, 500, 40, 700, 500, 1100); wg.addColorStop(0, "rgba(255,190,110,.18)"); wg.addColorStop(1, "rgba(255,190,110,0)"); c.fillStyle = wg; c.fillRect(0, 0, W, H); c.restore();
  [[0, .9], [3.55, 4.4]].forEach(([a, b]) => { const k = prog(u, a, b); if (k <= 0 || k >= 1) return; for (let i = 0; i < 5; i++) { const px = 300 + k * (260 + i * 40), py = 1500 - i * 110 + Math.sin(k * 4 + i) * 30, r = 80 + k * 140; const g = c.createRadialGradient(px, py, 0, px, py, r); g.addColorStop(0, `rgba(235,244,255,${.35 * (1 - k)})`); g.addColorStop(1, "rgba(235,244,255,0)"); c.fillStyle = g; c.beginPath(); c.arc(px, py, r, 0, Math.PI * 2); c.fill(); } });
  const dm = DA._mouth, om = OW._mouth;
  if (dm) speechBubble(c, clamp(dm.x + 60, 330, 720), dm.y - 170, ["Someone need", "a driver?"], back(prog(u, 1.0, 1.25)) * (1 - prog(u, 1.85, 1.95)), clamp(dm.x - clamp(dm.x + 60, 330, 720), -150, 150), { size: 60 });
  if (om) speechBubble(c, clamp(om.x - 60, 360, 740), om.y - 190, ["You're a lifesaver!"], back(prog(u, 2.0, 2.25)) * (1 - prog(u, 2.85, 2.95)), clamp(om.x - clamp(om.x - 60, 360, 740), -200, 200), { size: 60 });
  if (om) speechBubble(c, clamp(om.x - 60, 360, 740), om.y - 190, ["Still no coat?!"], back(prog(u, 3.4, 3.65)) * (1 - prog(u, 4.35, 4.5)), clamp(om.x - clamp(om.x - 60, 360, 740), -200, 200), { size: 60 });
  fadeIn(c, t, TB.b5, "#0D1430", .12);
}
function b6(c, t) {
  // every order goes out, owner puts the kettle on
  const u = t - TB.b6, z = 1.7 + u * .015;
  const flyAt = Array.from({ length: NT }, (_, i) => TB.b6 + .25 + i * .17);
  const done = flyAt.filter(f => t > f + .2).length;
  const relax = eIO(prog(u, 2.7, 3.1)), talk = u > 3.2 && u < 4.2;
  const OW = { x: 770, y: 1560, s: .48, flip: -1, mouth: talk ? (Math.sin(u * 15) > 0 ? "open" : "smile") : "smile", open: .5, gx: mix(.5, .8, relax), gy: mix(-.6, 0, relax), brow: .6, lid: mix(.15, .35, relax) * (talk ? .5 : 1),
    lean: -.04 * relax, aF: mix(.3, .95, relax), eF: mix(.5, 1.55, relax), gripF: 1, propF: relax > .3 ? mugProp() : null, aB: -.1, eB: .3, headTilt: -.05 * relax };
  c.save(); cam(c, 690, 1220, z, 540, 1200);
  shopInterior(c, t, 0);
  ticketRail(c, t, NT, flyAt);
  person(c, OW, STAFF);
  counterBiz(c, t, 0); boxStack(c, Math.max(0, 6 - Math.floor(u * 3)));
  c.restore();
  if (relax > .3 && OW._hF) steam(c, OW._hF.x + 26 * .48 * z, OW._hF.y - 60 * .48 * z, t, .48 * z);
  c.save(); c.globalCompositeOperation = "lighter"; const wg = c.createRadialGradient(700, 500, 40, 700, 500, 1100); wg.addColorStop(0, "rgba(255,190,110,.18)"); wg.addColorStop(1, "rgba(255,190,110,0)"); c.fillStyle = wg; c.fillRect(0, 0, W, H); c.restore();
  sticker(c, [`Orders out: *${done}/${NT}*`], 540, 360, prog(u, .1, .35), { size: 70 });
  const om = OW._mouth;
  if (om) speechBubble(c, clamp(om.x - 80, 360, 720), om.y - 200, ["Should've done this", "ages ago."], back(prog(u, 3.2, 3.45)) * (1 - prog(u, 4.25, 4.4)), clamp(om.x - clamp(om.x - 80, 360, 720), -200, 200), { size: 60 });
}
function b7(c, t) {
  bokehNight(c, t, 14);
  const k1 = prog(t, TB.b7 + .1, TB.b7 + .45), k2 = prog(t, TB.b7 + .8, TB.b7 + 1.15);
  const line = (parts, y, k) => { if (k <= 0) return; c.save(); c.translate(540, y + (1 - eO(k)) * 40); c.globalAlpha = Math.min(1, k * 1.6); const fs = 118; c.font = `800 ${fs}px ${FONT}`; let tw = 0; parts.forEach(([s]) => tw += c.measureText(s).width); const sc = Math.min(1, 960 / tw); c.scale(sc, sc); let x = -tw / 2; softShadow(c, 24, 6, "rgba(0,0,0,.5)"); parts.forEach(([s, col]) => { txt(c, s, x, 0, fs, col, 800, "left"); x += c.measureText(s).width; }); noShadow(c); c.restore(); };
  line([["Driver let", "#fff"]], 640, k1); line([["you down?", "#fff"]], 770, k1);
  line([["Post a job", C.cyan]], 1000, k2); line([["on DriverStop.", "#fff"]], 1130, k2);
  fadeIn(c, t, TB.b7, "#0D1430", .15);
}
function b8(c, t) {
  const lt = t - TB.b8, GR = 1120, Z = .85;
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
  // owner waving from the door, Danny by his car with the bags
  const wv = Math.sin((lt - .7) * 10) * (1 - prog(lt, 2.4, 3.0)), up = eO(prog(lt, .7, .95));
  const OW = { x: sx + 572, y: GR - 2, s: PS, flip: -1, mouth: "grin", gx: .4, brow: .6, aF: mix(.25, 1.15, up) + up * wv * .14, eF: mix(.4, 1.5, up) + up * wv * .22, propF: up > .3 ? palm(STAFF, wv) : null };
  person(c, OW, STAFF);
  const DA = { x: 250, y: GR + 30, s: PS, mouth: "grin", gx: .15, brow: .6, collar: 1, redNose: .8, aF: mix(.25, 1.15, up) + up * wv * .14, eF: mix(.4, 1.5, up) + up * wv * .22, propF: up > .3 ? palm(D, wv) : null, aB: .15, eB: .3, gripB: 1, propB: twoBags, lid: blinkAt(lt, [2.6]) };
  softEll(c, 254, GR + 44, 50, 6, .3); person(c, DA, D);
  carSide(c, 560, GR + 134, CS, { frost: 1, lights: 1 }); carLightsGlow(c, 560, GR + 134, CS, prog(lt, .6, .7));
  c.restore(); c.restore();
  c.fillStyle = lg(c, 0, 0, 0, 640, [0, "rgba(10,14,36,.92)"], [.7, "rgba(10,14,36,.6)"], [1, "rgba(10,14,36,0)"]); c.fillRect(0, 0, W, 640);
  const L = IMG.logo, lw = 400, lh = lw * L.height / L.width, ly = 190;
  const kp = prog(lt, .05, .6), ky = (1 - elastic(kp)) * -700, kb = { y: 3 / 518, w: 289 / 1043, h: 289 / 518 };
  c.save(); c.translate(540, ly + lh * (kb.y + kb.h / 2) + ky); c.rotate((1 - eO(kp)) * -1.4); c.drawImage(IMG.key, -lw * kb.w / 2, -lh * kb.h / 2, lw * kb.w, lh * kb.h); c.restore();
  const wk = back(prog(lt, .25, .55)); if (wk > 0) { const wy = ly + lh * (324 / 518), ww = lw * (1039 / 1043), wh = lh * (192 / 518); c.save(); c.translate(540, wy + wh); c.scale(wk, wk); c.drawImage(IMG.word, -ww / 2, -wh, ww, wh); c.restore(); }
  const a1 = eO(prog(lt, .5, .8)); c.save(); c.globalAlpha = a1; softShadow(c, 18, 0, "rgba(0,0,30,1)");
  const tag = "Delivery drivers for Leeds takeaways"; c.font = `800 54px ${FONT}`; txt(c, tag, 540, ly + lh + 44 + (1 - a1) * 20, Math.min(54, 54 * 980 / c.measureText(tag).width), "#fff", 800); noShadow(c); c.restore();
  snow(c, t, 60, 9, .8);
  const py = 1300, pk = back(prog(lt, 1.1, 1.4));
  c.save(); c.translate(540, py); c.scale(pk, pk); softShadow(c, 30, 10, "rgba(1,192,251,.55)"); c.fillStyle = lg(c, 0, -64, 0, 64, [0, tone(C.cyan, .18)], [1, C.cyanD]); rr(c, -330, -64, 660, 128, 64); c.fill(); noShadow(c); txt(c, "Try it free for 7 days", 0, 2, 58, "#0B2340", 800); c.restore();
  const a2 = eO(prog(lt, 1.35, 1.6));
  c.save(); c.globalAlpha = a2; softShadow(c, 16, 0, "rgba(0,0,20,1)");
  txt(c, "Then £10.99 a month. No commission.", 540, py + 98, 38, "#fff", 700); txt(c, "Cancel any time.", 540, py + 142, 38, "#fff", 700);
  txt(c, "Trial covers the subscription. You pay your drivers.", 540, py + 182, 26, "rgba(255,255,255,.85)", 600);
  txt(c, "@driverstop.uk", 540, py + 236, 44, "#fff", 800);
  noShadow(c); c.restore();
  fadeIn(c, t, TB.b8, "#0D1430", .2);
}
VIDS.biz = (c, t) => {
  if (t < TB.b2) return b1(c, t);
  if (t < TB.b3) return b2(c, t);
  if (t < TB.b4) return b3(c, t);
  if (t < TB.b5) return b4(c, t);
  if (t < TB.b6) return b5(c, t);
  if (t < TB.b7) return b6(c, t);
  if (t < TB.b8) return b7(c, t);
  return b8(c, t);
};
