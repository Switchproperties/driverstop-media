// January driver reels. Danny and Mum, same cartoon world as the cold snap reel.
// VIDS.resol: Mum's list for 2027 (coat, room, extra money). VIDS.tea: Mum's tea at 6, Danny fits a job in first.
const DU = { ...STYLE.danny, short: 1 };            // Danny in uniform, no coat (as ever)
const DUC = { ...STYLE.danny, puffer: 1 };          // Danny in uniform with his coat on

// ---------- shared pieces ----------
function makeReel(SEG, FN, o = {}) {
  const T0 = {}; let a = 0; SEG.forEach(([k, d]) => { T0[k] = a; a += d; });
  const TMP = document.createElement("canvas"); TMP.width = W; TMP.height = H; const TX = TMP.getContext("2d");
  const XF = .4, hard = new Set(o.hard || []);
  const f = (c, t) => {
    if (o.pre) o.pre();
    let i = 0; while (i < SEG.length - 1 && t >= T0[SEG[i + 1][0]]) i++;
    const key = SEG[i][0], n0 = T0[key], n1 = n0 + SEG[i][1];
    const draw = (cc, j) => FN[SEG[j][0]](cc, t - T0[SEG[j][0]]);
    let pair = null;
    if (i < SEG.length - 1 && !hard.has(SEG[i + 1][0]) && t > n1 - XF / 2) pair = [i, i + 1, (t - (n1 - XF / 2)) / XF];
    else if (i > 0 && !hard.has(key) && t < n0 + XF / 2) pair = [i - 1, i, (t - (n0 - XF / 2)) / XF];
    if (!pair) return draw(c, i);
    draw(c, pair[0]);
    TX.setTransform(1, 0, 0, 1, 0, 0); TX.globalAlpha = 1; TX.globalCompositeOperation = "source-over"; noShadow(TX); TX.filter = "none";
    draw(TX, pair[1]);
    c.save(); c.setTransform(1, 0, 0, 1, 0, 0); c.globalAlpha = eIO(clamp(pair[2])); c.drawImage(TMP, 0, 0); c.restore();
  };
  f.len = a; f.T0 = T0; return f;
}
function hookPanel2(c, k, small, l1, l2, y = 300) {
  if (k <= 0) return; c.save(); c.translate(540, y); const s = mix(.7, 1, back(k)); c.scale(s, s); c.rotate(-.015); c.globalAlpha = Math.min(1, k * 2);
  softShadow(c, 30, 12, "rgba(0,10,30,.45)"); c.fillStyle = lg(c, 0, -140, 0, 140, [0, "#163E66"], [1, "#0B2340"]); rr(c, -470, -140, 940, 280, 40); c.fill(); noShadow(c);
  c.strokeStyle = "rgba(255,255,255,.14)"; c.lineWidth = 2; rr(c, -469, -139, 938, 278, 39); c.stroke();
  txt(c, small, 0, -84, 44, "rgba(255,255,255,.92)", 700);
  txt(c, l1, 0, -8, 84, "#FFFFFF", 800); txt(c, l2, 0, 82, 84, C.cyan, 800);
  c.restore();
}
// Mum's checklist card: three rows, ticks[i] from 0 to 1
function checklist(c, k, ticks, y = 330) {
  if (k <= 0) return;
  const w = 700, h = 330;
  c.save(); c.translate(540, y - (1 - eO(k)) * 60); c.globalAlpha = Math.min(1, k * 1.6); const s = mix(.85, 1, back(k)); c.scale(s, s); c.rotate(-.012);
  softShadow(c, 30, 12, "rgba(0,10,30,.45)"); fillRR(c, -w / 2, -h / 2, w, h, 36, "rgba(255,255,255,.97)"); noShadow(c);
  iconTile(c, -w / 2 + 30, -h / 2 + 26, 60, "mum"); txt(c, "Mum's list for 2027", -w / 2 + 108, -h / 2 + 57, 38, "#111", 800, "left");
  c.fillStyle = "#E3E5EA"; c.fillRect(-w / 2 + 30, -h / 2 + 104, w - 60, 3);
  ["Wear a coat", "Tidy your room", "Earn extra money"].forEach((it, i) => {
    const yy = -h / 2 + 150 + i * 62, tk = ticks[i] || 0, bx = -w / 2 + 40;
    c.strokeStyle = "#B8BECA"; c.lineWidth = 5; rr(c, bx, yy - 22, 44, 44, 11); c.stroke();
    if (tk > 0) {
      c.save(); c.translate(bx + 22, yy); const q = back(tk); c.scale(q, q);
      fillRR(c, -22, -22, 44, 44, 11, "#2DBE6C");
      c.strokeStyle = "#fff"; c.lineWidth = 7; c.lineCap = "round"; c.lineJoin = "round"; c.beginPath(); c.moveTo(-11, 1); c.lineTo(-3, 9); c.lineTo(12, -8); c.stroke();
      c.restore();
    }
    txt(c, `${i + 1}. ${it}`, bx + 68, yy + 2, 42, tk > .5 ? "#1F9A57" : "#22364F", 800, "left");
  });
  c.restore();
}
// a plain notification: no buttons, no app screen
function jobBanner(c, w, h, t, t0, tTap) {
  const k = eO(prog(t, t0, t0 + .28)); if (k <= 0) return null;
  const x = -w / 2 + 18, y = -h / 2 + mix(-260, 300, k), cw = w - 36, ch = 196;
  const pr = tTap != null ? prog(t, tTap, tTap + .08) * (1 - prog(t, tTap + .1, tTap + .24)) : 0;
  c.save(); c.globalAlpha = Math.min(1, k * 1.6); c.translate(x + cw / 2, y + ch / 2); c.scale(1 - pr * .05, 1 - pr * .05); c.translate(-(x + cw / 2), -(y + ch / 2));
  softShadow(c, 30, 12, "rgba(0,0,0,.45)"); fillRR(c, x, y, cw, ch, 36, pr > 0 ? "rgba(40,56,86,.97)" : "rgba(22,28,44,.97)"); noShadow(c);
  iconTile(c, x + 26, y + 28, 70, "ds"); txt(c, "DRIVERSTOP", x + 112, y + 50, 26, C.cyan, 800, "left"); txt(c, "now", x + cw - 26, y + 50, 22, "rgba(255,255,255,.55)", 600, "right");
  txt(c, "New job nearby", x + 112, y + 100, 38, "#fff", 800, "left"); txt(c, "0.4 miles away", x + 112, y + 146, 28, "rgba(255,255,255,.75)", 600, "left");
  c.restore();
  return { x: x + cw / 2, y: y + ch / 2 };
}
function jobPhone(c, u, tTap, seed) {
  const k = eO(prog(u, tTap - .55, tTap - .1));
  const th = { x: mix(420, 40, k), y: mix(900, -110, k) + 10 * Math.sin(Math.PI * prog(u, tTap - .05, tTap + .15)), a: -.55 };
  if (u > tTap + .4) { const q = eI(prog(u, tTap + .4, tTap + .75)); th.x = mix(th.x, 460, q); th.y = mix(th.y, 1000, q); }
  phoneScene(c, u, (g, w, h) => { lockScreen(g, w, h); jobBanner(g, w, h, u, .1, tTap); }, { buzz: buzzEnv(u, .1, .5), push: 1 + u * .012, thumb: th, seed });
}
function clockTag(c, x, y, k, text) {
  if (k <= 0) return; c.save(); c.translate(x, y); const s = back(k); c.scale(s, s); c.globalAlpha = Math.min(1, k * 2);
  c.font = `800 52px ${FONT}`; const tw = c.measureText(text).width, w = tw + 136, h = 98;
  softShadow(c, 24, 8, "rgba(0,10,30,.4)"); fillRR(c, -w / 2, -h / 2, w, h, 49, "#FFFFFF"); noShadow(c);
  const cx = -w / 2 + 54; circle(c, cx, 0, 29, C.navy); circle(c, cx, 0, 22, "#FFFFFF");
  c.strokeStyle = C.navy; c.lineWidth = 5; c.lineCap = "round"; c.beginPath(); c.moveTo(cx, 0); c.lineTo(cx, -14); c.moveTo(cx, 0); c.lineTo(cx + 11, 5); c.stroke();
  txt(c, text, -w / 2 + 100, 3, 52, "#10213A", 800, "left");
  c.restore();
}
function coatBurst(c, P, u, a, b) {
  if (u <= a || u >= b || !P._mouth) return; const hx = P._mouth.x - 40, hy = P._mouth.y + 220, k = prog(u, a, b);
  c.save(); c.strokeStyle = `rgba(255,255,255,${.9 * (1 - k)})`; c.lineWidth = 8; c.lineCap = "round";
  for (let i = 0; i < 6; i++) { const an = i / 6 * Math.PI * 2 + k * 3, r1 = 150 + k * 60, r2 = r1 + 40; c.beginPath(); c.moveTo(hx + Math.cos(an) * r1, hy + Math.sin(an) * r1 * 1.4); c.lineTo(hx + Math.cos(an) * r2, hy + Math.sin(an) * r2 * 1.4); c.stroke(); }
  c.restore();
}
function streetShot(c, u, P, ST, zk = 1) {
  const z = STREET_CAM[2] * zk;
  coldSky(c, u, 1920);
  c.save(); cam(c, STREET_CAM[0], STREET_CAM[1], z, STREET_CAM[3], STREET_CAM[4]); streetWorld(c, u);
  person(c, P, ST); parkedCar(c);
  c.restore();
}
function coldFinish(c, u) { snow(c, u, 70, 3, .9); coldGrade(c, .3); frostEdges(c, .8); }
// a doorstep handover: Danny gives the bag, the customer takes it
function doorDrop(c, u, d, who, line, o = {}) {
  const z = 1.52 + u * .01, s6 = .48;
  const open = eO(prog(u, .15, .4)), stepIn = eO(prog(u, .3, .55));
  const hand = eIO(prog(u, .9, 1.25)), take = eIO(prog(u, 1.15, 1.35)), passed = u > 1.35, retract = eIO(prog(u, 1.4, 1.75));
  const talk = u > 1.5 && u < 2.4;
  const CU = { x: mix(760, 716, stepIn), y: 1600, s: s6, flip: -1, mouth: talk ? (Math.sin(u * 15) > 0 ? "open" : "grin") : "smile", open: .55, gx: .8, gy: .1, brow: .6, lid: blinkAt(u, [2.5]),
    aB: mix(mix(-.1, .95, take), .3, retract), eB: mix(mix(.3, .35, take), 1.2, retract), gripB: 1, propB: passed ? bagProp : null, aF: .2, eF: .3 };
  const DA = { x: 340, y: 1640, s: s6, mouth: u > 1.4 ? "grin" : "smile", open: .4, gx: .75, gy: -.05, brow: .5, redNose: .6,
    aF: passed ? mix(1.15, .2, retract) : mix(.35, 1.15, hand), eF: passed ? mix(.25, .3, retract) : mix(1.1, .25, hand), gripF: 1, propF: passed ? null : bagProp, lid: blinkAt(u, [.6, 2.3]) };
  c.save(); cam(c, 545, 1360, z, 540, 1380);
  doorFacade2(c, u, open, d);
  if (open > 0) person(c, CU, who);
  person(c, DA, DUC);
  c.restore();
  breath(c, DA._mouth.x, DA._mouth.y, u, .2, 1, .8); breath(c, DA._mouth.x, DA._mouth.y, u, 2.0, 1, .7);
  snow(c, u, 60, 7, .85); coldGrade(c, .22); frostEdges(c, .6);
  const cm = CU._mouth || { x: 760, y: 900 };
  speechBubble(c, Math.min(780, cm.x - 30), cm.y - 170, line, back(prog(u, 1.5, 1.75)) * (1 - prog(u, 2.6, 2.75)), 60, { size: 62 });
  return { DA, CU };
}
function endDriver(c, u, line, o = {}) {
  const lt = u, GR = 1062, Z = 1.15;
  coldSky(c, u, GR);
  const rk = eO(prog(lt, .05, .55));
  c.save(); c.translate(0, (1 - rk) * 500);
  c.save(); cam(c, 540, GR, Z, 540, GR);
  terraceRow(c, u, -260, GR, 6, 5, 0);
  streetLamp(c, 250, GR + 6, 620, 1);
  c.fillStyle = lg(c, 0, GR, 0, GR + 50, [0, "#A9B2C8"], [1, "#8E97AE"]); c.fillRect(-300, GR, W + 600, 50); c.fillStyle = "rgba(240,247,255,.7)"; c.fillRect(-300, GR, W + 600, 7);
  c.fillStyle = lg(c, 0, GR + 50, 0, GR + 900, [0, "#2C3348"], [1, "#141A2C"]); c.fillRect(-300, GR + 50, W + 600, 1200);
  const up = eO(prog(lt, .7, .95)), wv = Math.sin((lt - .7) * 10) * (1 - prog(lt, 2.2, 2.8));
  const DA = { x: 331, y: GR + 26, s: PS, mouth: "grin", gx: .15, brow: .6, redNose: .7, aF: mix(.25, 1.15, up) + up * wv * .14, eF: mix(.4, 1.5, up) + up * wv * .22, lid: blinkAt(lt, [2.4]),
    wink: eIO(prog(lt, 2.7, 2.8)) * (1 - eIO(prog(lt, 3.15, 3.25))), propF: up > .3 ? palm(DUC, wv) : null };
  softEll(c, 335, GR + 40, 50, 6, .3); person(c, DA, DUC);
  carSide(c, 636, GR + 134, CS, { frost: 1, lights: 1 }); carLightsGlow(c, 636, GR + 134, CS, prog(lt, .6, .7));
  c.restore();
  breath(c, DA._mouth.x, DA._mouth.y, u, 1.1, 1, .5);
  c.restore();
  c.fillStyle = lg(c, 0, 0, 0, 800, [0, "rgba(10,14,36,.92)"], [.7, "rgba(10,14,36,.7)"], [1, "rgba(10,14,36,0)"]); c.fillRect(0, 0, W, 800);
  if (o.fx) o.fx(c, u);
  const L = IMG.logo, lw = 440, lh = lw * L.height / L.width, ly = 196;
  const kp = prog(lt, .05, .6), ky = (1 - elastic(kp)) * -700, kb = { y: 3 / 518, w: 289 / 1043, h: 289 / 518 };
  c.save(); c.translate(540, ly + lh * (kb.y + kb.h / 2) + ky); c.rotate((1 - eO(kp)) * -1.4); c.drawImage(IMG.key, -lw * kb.w / 2, -lh * kb.h / 2, lw * kb.w, lh * kb.h); c.restore();
  const wk = back(prog(lt, .25, .55)); if (wk > 0) { const wy = ly + lh * (324 / 518), ww = lw * (1039 / 1043), wh = lh * (192 / 518); c.save(); c.translate(540, wy + wh); c.scale(wk, wk); c.drawImage(IMG.word, -ww / 2, -wh, ww, wh); c.restore(); }
  const a1 = eO(prog(lt, .5, .8)); c.save(); c.globalAlpha = a1; softShadow(c, 18, 0, "rgba(0,0,30,1)"); c.font = `800 58px ${FONT}`; txt(c, line, 540, ly + lh + 48 + (1 - a1) * 20, Math.min(58, 58 * 960 / c.measureText(line).width), "#fff", 800); noShadow(c); c.restore();
  snow(c, u, 70, 9, .85);
  const py = 1300, pk = back(prog(lt, 1.1, 1.4));
  c.save(); c.translate(540, py); c.scale(pk, pk); softShadow(c, 30, 10, "rgba(1,192,251,.55)"); c.fillStyle = lg(c, 0, -66, 0, 66, [0, tone(C.cyan, .18)], [1, C.cyanD]); rr(c, -380, -66, 760, 132, 66); c.fill(); noShadow(c); txt(c, "Download DriverStop free", 0, 2, 56, "#0B2340", 800); c.restore();
  const a2 = eO(prog(lt, 1.35, 1.6));
  c.save(); c.globalAlpha = a2; softShadow(c, 16, 0, "rgba(0,0,20,1)");
  txt(c, "Car, van, motorbike or moped", 540, py + 114, 40, "#fff", 700);
  txt(c, "Self employed. 30 days free, then fees apply.", 540, py + 166, 33, "#fff", 700);
  txt(c, "@driverstop.uk", 540, py + 232, 46, "#fff", 800);
  noShadow(c); c.restore();
  fadeIn(c, u + 100, 100, "#0D1430", .2);
}

// ================= Reel 1: Mum's list for 2027 =================
function r1List(c, u) {
  window.SB_TIME = "17:05";
  phoneScene(c, u, (g, w, h) => chatScreen2(g, w, h, u, [
    { typing: 1, t: -.1, until: .45 },
    { text: "DANNY.", bold: 1, size: 54, t: .45 },
    { text: "Your resolutions for 2027:", t: 1.15 },
    { text: "1. Wear a coat", t: 1.95 },
    { text: "2. Tidy your room", t: 2.55 },
    { text: "3. Earn some extra money", t: 3.15 },
  ]), { buzz: buzzEnv(u, 0, .6), push: 1 + u * .012, cy: 1400 });
  hookPanel2(c, prog(u, .05, .35), "Leeds drivers", "Mum's list", "for 2027.", 290);
}
function r1Read(c, u) {
  const roll = eIO(prog(u, .5, .75)) * (1 - eIO(prog(u, 1.1, 1.3))), look = eIO(prog(u, 1.3, 1.55)), talk = u > 1.6 && u < 2.45;
  const P = { x: DX, y: GW + 46, s: PS, mouth: talk ? (Math.sin(u * 15) > -.2 ? "grin" : "smile") : (roll > .3 ? "flat" : "smile"), frown: roll * .6, open: .4,
    gx: mix(mix(.45, .3, roll), .05, look), gy: mix(mix(.65, -1, roll), 0, look), lid: Math.max(.35 * roll, blinkAt(u, [2.6])), brow: mix(.2 - .3 * roll, .7, look), redNose: .8, headTilt: -.05 * roll,
    aF: mix(.95, .62, look), eF: mix(1.95, 1.5, look), aB: -.1, eB: .3, propF: phoneProp };
  streetShot(c, u, P, DU, 1 + u * .012);
  breath(c, P._mouth.x, P._mouth.y, u, .7, 1, 1.2); breath(c, P._mouth.x, P._mouth.y, u, 2.5, 1, .7);
  coldFinish(c, u);
  checklist(c, prog(u, .1, .4), [0, 0, 0]);
  const m = P._mouth, bx = Math.max(420, m.x + 70);
  speechBubble(c, bx, m.y - 170, ["Number 3?", "On it."], back(prog(u, 1.6, 1.85)) * (1 - prog(u, 2.8, 2.95)), clamp(m.x + 10 - bx, -240, 240), { size: 64, tailDx: -20 });
}
function r1Job(c, u) { window.SB_TIME = "17:08"; window.LS_DATE = "Monday 4 January"; jobPhone(c, u, 1.45, 8); }
function r1Coat(c, u) {
  const on = u > .45, zip = eIO(prog(u, .45, .8)), look = eIO(prog(u, .85, 1.05)), walkT = 1.7, walking = u > walkT;
  const P = { x: DX, y: GW + 46, s: PS, mouth: "grin", open: .4, gx: mix(.45, .1, look), gy: mix(.65, 0, look), brow: .6, redNose: .7, lid: blinkAt(u, [1.4]),
    aF: u < .9 ? mix(.95, .6, zip) : .35, eF: u < .9 ? mix(1.95, 2.6, zip) : .4, propF: u < .4 ? phoneProp : null, aB: -.1, eB: .3, bob: u > .42 && u < .6 ? Math.sin((u - .42) * 40) * 6 : 0 };
  if (walking) { const w = walkPose((u - walkT) * Math.PI * 2 * 1.7); Object.assign(P, { x: DX + (u - walkT) * 130, lF: w.lF, kF: w.kF, lB: w.lB, kB: w.kB, bob: w.bob, aF: .3 + w.aF * .4, eF: .35, aB: -.1 + w.aB * .4, gx: .9, gy: 0 }); }
  streetShot(c, u, P, on ? DUC : DU, 1.02 + u * .01);
  coatBurst(c, P, u, .4, .9);
  breath(c, P._mouth.x, P._mouth.y, u, 1.2, 1, .8);
  coldFinish(c, u);
  checklist(c, 1, [eO(prog(u, .95, 1.25)), 0, 0]);
  if (P._mouth) sparkles(c, P._mouth.x + 30, P._mouth.y - 140, u, 1.0, 110, 6);
}
function r1Drive(c, u) {
  u = Math.max(0, u); const a = 460, carX = CAR_STOP + .5 * a * u * u, camX = CAR_STOP + 60 + .5 * a * Math.max(0, u - .15) ** 2;
  driveScene(c, u, carX, { speed: a * u, camX });
}
const R1DOOR = { wall: "render", wallCol: "#E7E1D4", door: "composite", doorCol: "#3E5C7A", frame: "#F2F3F5", num: "8", bell: 1 };
function r1Drop(c, u) {
  doorDrop(c, u, R1DOOR, DROPS[0].who, ["Cheers!"]);
  checklist(c, prog(u, 1.7, 1.95), [1, 0, eO(prog(u, 2.05, 2.35))]);
}
function r1Reply(c, u) {
  window.SB_TIME = "17:41";
  phoneScene(c, u, (g, w, h) => chatScreen2(g, w, h, u, [
    { text: "2. Tidy your room", t: -9 },
    { text: "3. Earn some extra money", t: -9 },
    { text: "Coat on. Job done.", me: 1, t: .15 },
    { typing: 1, t: .75, until: 1.25 },
    { text: "And your room?", t: 1.25 },
    { text: "One thing at a time Mum", me: 1, t: 2.15 },
  ]), { buzz: buzzEnv(u, 1.25, .45), push: 1.02 + u * .01, cy: 1210 });
}
function r1End(c, u) { endDriver(c, u, "Delivery drivers wanted in Leeds"); }
const R1SEG = [["list", 4.2], ["read", 3.0], ["job", 2.6], ["coat", 2.6], ["drive", 2.0], ["drop", 3.0], ["reply", 3.4], ["end", 3.8]];
VIDS.resol = makeReel(R1SEG, { list: r1List, read: r1Read, job: r1Job, coat: r1Coat, drive: r1Drive, drop: r1Drop, reply: r1Reply, end: r1End }, { hard: ["end"], pre: () => { window.SHOP = SHOP3; } });

// ================= Reel 2: tea's at 6 =================
function r2Text(c, u) {
  window.SB_TIME = "16:58";
  phoneScene(c, u, (g, w, h) => chatScreen2(g, w, h, u, [
    { typing: 1, t: -.1, until: .45 },
    { text: "Tea's at 6.", bold: 1, size: 54, t: .45 },
    { text: "Don't be late.", t: 1.25 },
    { text: "And wear a coat.", t: 2.1 },
  ]), { buzz: buzzEnv(u, 0, .6), push: 1 + u * .012, cy: 1400 });
  hookPanel2(c, prog(u, .05, .35), "Leeds drivers", "Free till", "tea time?", 290);
}
function r2Street(c, u) {
  const lift = eIO(prog(u, .45, .75)), look = eIO(prog(u, 1.25, 1.5)), talk = u > 1.5 && u < 2.3;
  const P = { x: DX, y: GW + 46, s: PS, mouth: talk ? (Math.sin(u * 15) > -.2 ? "grin" : "smile") : "smile", open: .4,
    gx: mix(mix(.6, .45, lift), .05, look), gy: mix(mix(0, .65, lift), 0, look), brow: mix(.3, .7, look), redNose: .6, lid: blinkAt(u, [.3, 2.6]),
    aF: mix(mix(.15, .95, lift), .62, look), eF: mix(mix(.3, 1.95, lift), 1.5, look), propF: lift > .3 ? phoneProp : null, aB: -.1, eB: .3 };
  streetShot(c, u, P, DUC, 1 + u * .012);
  if (P._hF && lift < .5) ringArcs(c, P._hF.x + 10, P._hF.y - 20, buzzEnv(u, .15, .45) * 1.4, 34);
  breath(c, P._mouth.x, P._mouth.y, u, 1.0, 1, .8);
  coldFinish(c, u);
  clockTag(c, 540, 190, prog(u, .05, .3), "5:02pm");
  sticker(c, ["Pick the jobs", "that *suit you.*"], 540, 420, prog(u, 1.5, 1.8), { size: 70 });
  const m = P._mouth, bx = Math.max(420, m.x + 70);
  speechBubble(c, bx, m.y - 170, ["Back by 6?", "Easy."], back(prog(u, 1.55, 1.8)) * (1 - prog(u, 2.75, 2.9)), clamp(m.x + 10 - bx, -240, 240), { size: 64, tailDx: -20 });
}
function r2Job(c, u) { window.SB_TIME = "17:03"; window.LS_DATE = "Friday 8 January"; jobPhone(c, u, 1.3, 11); }
function r2Drive(c, u) { r1Drive(c, u); }
const R2DOOR = { wall: "stone", wallCol: "#CDB88E", door: "panel", doorCol: "#5C8A6E", frame: "#E8E0CE", num: "14" };
function r2Drop(c, u) {
  doorDrop(c, u, R2DOOR, DROPS[2].who, ["Cheers mate!"]);
  clockTag(c, 540, 190, prog(u, .05, .3), "5:31pm");
}
const MUMDOOR = { wall: "brick", wallCol: "#8A4A36", door: "panel", doorCol: "#7A2E3A", frame: "#EEF0F4", num: "12", wreath: 1 };
function r2Mum(c, u) {
  const z = 1.52 + u * .01, s6 = .48, knock = u > .1 && u < .6 ? Math.max(0, Math.sin((u - .1) * Math.PI * 6)) : 0;
  const open = eO(prog(u, .7, .95)), stepIn = eO(prog(u, .8, 1.0));
  const q1 = u > 1.1 && u < 2.0, q2 = u > 2.2 && u < 3.1, delight = eO(prog(u, 2.15, 2.4));
  const MU = { x: mix(760, 716, stepIn), y: 1600, s: s6, flip: -1, mouth: q1 || q2 ? (Math.sin(u * 13) > 0 ? "open" : "grin") : "smile", open: .6, gx: mix(.8, .7, delight), gy: mix(.1, .5, delight), brow: mix(.2, 1, delight),
    aF: mix(.2, .9, delight), eF: mix(.3, 1.6, delight), aB: mix(-.1, .9, delight), eB: mix(.3, 1.7, delight) };
  const DA = { x: 340, y: 1640, s: s6, mouth: "grin", open: .4, gx: .75, gy: -.05, brow: .5, redNose: .6, lid: blinkAt(u, [1.6]),
    aF: u < .7 ? 1.35 + knock * .12 : mix(1.35, .2, eIO(prog(u, .7, 1.0))), eF: u < .7 ? .9 - knock * .5 : mix(.9, .3, eIO(prog(u, .7, 1.0))), gripF: 1, aB: .15, eB: .3,
    wink: eIO(prog(u, 2.55, 2.65)) * (1 - eIO(prog(u, 3.0, 3.1))) };
  c.save(); cam(c, 545, 1360, z, 540, 1380);
  doorFacade2(c, u, open, MUMDOOR);
  if (open > 0) person(c, MU, MUM2);
  person(c, DA, DUC);
  c.restore();
  breath(c, DA._mouth.x, DA._mouth.y, u, .3, 1, .7);
  snow(c, u, 60, 7, .85); coldGrade(c, .22); frostEdges(c, .6);
  clockTag(c, 540, 190, prog(u, .05, .3), "5:59pm");
  const cm = MU._mouth || { x: 760, y: 900 };
  speechBubble(c, Math.min(780, cm.x - 30), cm.y - 190, ["Right on time."], back(prog(u, 1.1, 1.35)) * (1 - prog(u, 2.0, 2.12)), 60, { size: 62 });
  speechBubble(c, Math.min(780, cm.x - 30), cm.y - 190, ["And a coat!"], back(prog(u, 2.2, 2.45)) * (1 - prog(u, 3.3, 3.45)), 60, { size: 66 });
  if (DA._mouth) sparkles(c, DA._mouth.x + 30, DA._mouth.y - 140, u, 2.6, 110, 6);
}
function r2End(c, u) { endDriver(c, u, "Delivery drivers wanted in Leeds"); }
const R2SEG = [["text", 3.6], ["street", 3.0], ["job", 2.4], ["drive", 1.8], ["drop", 3.0], ["mum", 3.8], ["end", 3.8]];
VIDS.tea = makeReel(R2SEG, { text: r2Text, street: r2Street, job: r2Job, drive: r2Drive, drop: r2Drop, mum: r2Mum, end: r2End }, { hard: ["end"], pre: () => { window.SHOP = SHOP3; } });

// ---------- covers: a still from each reel with the title on top ----------
function coverTitle(c, l1, l2) {
  c.fillStyle = lg(c, 0, 0, 0, 760, [0, "rgba(10,14,36,.85)"], [1, "rgba(10,14,36,0)"]); c.fillRect(0, 0, W, 760);
  c.save(); c.translate(540, 340); c.rotate(-.02); softShadow(c, 30, 12, "rgba(0,10,30,.5)"); c.fillStyle = lg(c, 0, -170, 0, 170, [0, "#163E66"], [1, "#0B2340"]); rr(c, -480, -170, 960, 340, 44); c.fill(); noShadow(c);
  txt(c, l1, 0, -66, 104, "#FFFFFF", 800); txt(c, l2, 0, 70, 104, C.cyan, 800); c.restore();
}
VIDS.resolCover = (c) => { r1Read(c, 2.2); coverTitle(c, "Mum's list", "for 2027"); };
VIDS.teaCover = (c) => { r2Mum(c, 1.5); coverTitle(c, "Tea's at 6.", "Job first?"); };
