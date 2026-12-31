// Cold snap in Leeds: Mum, the coat, and a job nearby.
const VIDS = {};
const T = { s2: 2.8, s3: 5.6, s4: 8.4, s5: 12.0, sP: 14.6, sD: 18.4, s6: 20.0, s7: 25.0, s8: 28.2, s9: 30.4, end: 34.2 };
const PS = .26, CS = .82; // one scale for the whole world: Danny .26, his car .88, houses 1
const D = { ...STYLE.danny, short: 1 }; // short sleeves: no coat, bare arms in the cold

// ---------- backgrounds ----------
function bokehNight(c, t, seed = 5) {
  c.fillStyle = lg(c, 0, 0, 0, H, [0, "#0D1430"], [.55, "#1B2650"], [1, "#2A3360"]); c.fillRect(0, 0, W, H);
  const R = rng(seed);
  for (let i = 0; i < 26; i++) {
    const x = R() * W, y = 200 + R() * 1500, r = 40 + R() * 110, warm = R() > .45, a = .06 + R() * .12, dx = Math.sin(t * .4 + i) * 8;
    const g = c.createRadialGradient(x + dx, y, r * .2, x + dx, y, r); g.addColorStop(0, warm ? `rgba(255,200,120,${a})` : `rgba(150,190,255,${a})`); g.addColorStop(.8, warm ? `rgba(255,190,110,${a * .7})` : `rgba(150,190,255,${a * .7})`); g.addColorStop(1, "rgba(0,0,0,0)");
    c.fillStyle = g; c.beginPath(); c.arc(x + dx, y, r, 0, Math.PI * 2); c.fill();
  }
}
function coldSky(c, t, y1) {
  c.fillStyle = lg(c, 0, 0, 0, y1, [0, "#0C1330"], [.55, "#1C2750"], [1, "#39456F"]); c.fillRect(0, 0, W, y1);
  const R = rng(9); for (let i = 0; i < 7; i++) { const y = 160 + R() * (y1 - 300), x = ((R() * 1700 + t * (10 + R() * 12)) % 1700) - 300, w = 260 + R() * 320; ell(c, x, y, w, 24 + R() * 20, "rgba(130,145,190,.12)"); ell(c, x + w * .3, y - 14, w * .5, 18, "rgba(130,145,190,.1)"); }
  const m = c.createRadialGradient(860, 300, 10, 860, 300, 240); m.addColorStop(0, "rgba(200,215,255,.16)"); m.addColorStop(1, "rgba(200,215,255,0)"); c.fillStyle = m; c.fillRect(600, 60, 520, 480);
}
// a row of terraces from x0, scrolled
function terraceRow(c, t, x0, ground, n0, count, scroll = 0, xmin = -360, xmax = W + 20) {
  for (let i = 0; i < count; i++) {
    const x = x0 + i * 340 - scroll; if (x > xmax || x < xmin) continue;
    const n = n0 + i, R = rng(n * 7 + 3);
    terraceHouse(c, x, ground, { n, num: 21 + n * 2, lit1: R() > .5, lit2: R() > .6, lit3: R() > .35, frost: 1, door: ["#2C3E66", "#5A2A3A", "#1F4A44", "#2B2B3A"][n % 4] });
  }
}

// ---------- the phone ----------
function statusBar(c, w, dark) { const col = dark ? "#fff" : "#111"; txt(c, (window.SB_TIME || "18:42"), 70, 44, 26, col, 700); c.fillStyle = col; [0, 1, 2, 3].forEach(i => c.fillRect(w - 128 + i * 12, 50 - i * 6, 8, 6 + i * 6)); fillRR(c, w - 70, 34, 44, 22, 6, col); }
function chatScreen(c, w, h, t, msgs) {
  c.fillStyle = "#FFFFFF"; c.fillRect(-w / 2, -h / 2, w, h);
  c.save(); c.translate(-w / 2, -h / 2);
  statusBar(c, w, false);
  c.fillStyle = "#F4F5F8"; c.fillRect(0, 74, w, 112); c.fillStyle = "#E3E5EA"; c.fillRect(0, 185, w, 2);
  c.strokeStyle = "#1E7CF2"; c.lineWidth = 6; c.lineCap = "round"; c.beginPath(); c.moveTo(48, 112); c.lineTo(32, 130); c.lineTo(48, 148); c.stroke();
  iconTile(c, 74, 100, 62, "mum"); txt(c, "Mum", 154, 122, 36, "#111", 800, "left"); txt(c, "online", 154, 156, 22, "#7A7F8C", 600, "left");
  let y = 220;
  msgs.forEach(m => {
    const k = back(prog(t, m.t, m.t + .22)); if (k <= 0) return;
    c.font = `${m.bold ? 800 : 700} ${m.size || 40}px ${FONT}`; const lines = m.typing ? ["•••"] : wrapLines(c, m.text, 360), lh = (m.size || 40) * 1.22;
    const bw = m.typing ? 120 : Math.max(...lines.map(l => c.measureText(l).width)) + 56, bh = lines.length * lh + 34;
    c.save(); c.translate(28, y); c.scale(k, k); c.globalAlpha = Math.min(1, k * 2);
    fillRR(c, 0, 0, bw, bh, 34, "#E9EAEE");
    if (m.typing) { for (let i = 0; i < 3; i++) circle(c, 32 + i * 28, bh / 2, 8 + 3 * Math.max(0, Math.sin(t * 9 - i * .8)), "#8A8F9C"); }
    else lines.forEach((l, i) => txt(c, l, 28, 17 + lh * (i + .5), m.size || 40, "#111", m.bold ? 800 : 700, "left"));
    c.restore();
    y += bh + 16;
  });
  c.restore();
}
function lockScreen(c, w, h) {
  c.fillStyle = lg(c, 0, -h / 2, 0, h / 2, [0, "#18244A"], [1, "#2E2050"]); c.fillRect(-w / 2, -h / 2, w, h);
  c.save(); c.translate(-w / 2, -h / 2); statusBar(c, w, true); txt(c, (window.SB_TIME || "18:42"), w / 2, 250, 120, "rgba(255,255,255,.92)", 700); txt(c, (window.LS_DATE || "Thursday 3 December"), w / 2, 150, 28, "rgba(255,255,255,.8)", 600); c.restore();
}
function notifCard(c, w, h, t, t0, tPress) {
  const k = eO(prog(t, t0, t0 + .28)); if (k <= 0) return null;
  const x = -w / 2 + 18, y = -h / 2 + mix(-260, 290, k), cw = w - 36, ch = 300;
  c.save(); c.globalAlpha = Math.min(1, k * 1.6);
  softShadow(c, 30, 12, "rgba(0,0,0,.45)"); fillRR(c, x, y, cw, ch, 36, "rgba(22,28,44,.97)"); noShadow(c);
  iconTile(c, x + 26, y + 28, 70, "ds"); txt(c, "DRIVERSTOP", x + 112, y + 50, 26, C.cyan, 800, "left"); txt(c, "now", x + cw - 26, y + 50, 22, "rgba(255,255,255,.55)", 600, "right");
  txt(c, "New job nearby", x + 112, y + 92, 34, "#fff", 800, "left"); txt(c, "0.4 miles away", x + 112, y + 130, 26, "rgba(255,255,255,.75)", 600, "left");
  txt(c, "First to accept gets it", x + 26, y + 182, 27, "#FFD27A", 700, "left");
  const pr = tPress != null ? prog(t, tPress, tPress + .1) * (1 - prog(t, tPress + .12, tPress + .22)) : 0, done = tPress != null && t > tPress + .12;
  const bx = x + 26, by = y + 214, bw = cw - 52, bh = 62;
  c.save(); c.translate(bx + bw / 2, by + bh / 2); c.scale(1 - pr * .06, 1 - pr * .06);
  fillRR(c, -bw / 2, -bh / 2, bw, bh, 31, done ? "#2DBE6C" : C.cyan);
  if (done) { const ck = eO(prog(t, tPress + .12, tPress + .3)); c.strokeStyle = "#fff"; c.lineWidth = 7; c.lineCap = "round"; c.lineJoin = "round"; c.beginPath(); c.moveTo(-96, 0); c.lineTo(-84, 12); c.lineTo(-60 , -14); c.globalAlpha = ck; c.stroke(); c.globalAlpha = 1; txt(c, "Accepted", 14, 2, 32, "#fff", 800); }
  else txt(c, "Accept", 0, 2, 32, "#0B2340", 800);
  c.restore(); c.restore();
  return { x: bx + bw / 2, y: by + bh / 2 };
}
function thumb(c, x, y, ang) {
  c.save(); c.translate(x, y); c.rotate(ang);
  fillRR(c, -46, -10, 92, 360, 46, D.skinD); fillRR(c, -42, -8, 84, 352, 42, D.skin);
  ell(c, 0, 34, 26, 32, "rgba(255,230,220,.85)"); c.strokeStyle = "rgba(180,120,100,.35)"; c.lineWidth = 3; c.beginPath(); c.moveTo(-30, 120); c.quadraticCurveTo(0, 130, 30, 120); c.stroke();
  fillRR(c, -60, 300, 120, 200, 30, D.top);
  c.restore();
}
function holdingHand(c, w, h) {
  // fingers round the right edge, palm under the phone
  [[-160, 1], [-40, 1], [80, 1], [190, .9]].forEach(([fy, k]) => { fillRR(c, w / 2 - 16, fy, 54 * k, 66, 30, D.skinD); fillRR(c, w / 2 - 16, fy + 2, 50 * k, 60, 28, D.skin); });
  ell(c, -40, h / 2 + 120, 300, 190, D.skinD); ell(c, -40, h / 2 + 116, 290, 180, D.skin);
  fillRR(c, -w / 2 - 40, h / 2 + 120, 120, 70, 34, D.skin);
  c.fillStyle = D.top; c.fillRect(-320, h / 2 + 250, 560, 400); c.fillStyle = D.topL; c.fillRect(-320, h / 2 + 250, 560, 14);
}
function phoneScene(c, t, screen, o = {}) {
  bokehNight(c, t, o.seed || 5);
  snow(c, t, 50, 17, .7, 30);
  const buzz = o.buzz || 0, bz = buzz > 0 ? Math.sin(t * 95) * buzz : 0, push = o.push || 1;
  const cx = 540 + bz * 8, cy = (o.cy || 1290), s = 1.72 * push, rot = -.025 + bz * .025;
  c.save(); c.translate(cx, cy); c.rotate(rot); c.scale(s, s);
  holdingHand(c, 520, 1060);
  c.restore();
  phoneFrame(c, cx, cy, s, rot, (g, w, h) => screen(g, w, h));
  if (o.thumb) { c.save(); c.translate(cx, cy); c.rotate(rot); c.scale(s, s); thumb(c, o.thumb.x, o.thumb.y, o.thumb.a); c.restore(); }
  if (buzz > .05) {
    c.save(); c.strokeStyle = `rgba(255,255,255,${.85 * Math.min(1, buzz)})`; c.lineWidth = 7; c.lineCap = "round";
    [-1, 1].forEach(sd => [0, 1].forEach(i => { const r = 520 + i * 44; c.beginPath(); c.arc(cx + sd * 30, cy - 330, r, sd > 0 ? -.32 : Math.PI - .32, sd > 0 ? -.06 : Math.PI - .06 + 0); c.stroke(); }));
    c.restore();
  }
  snow(c, t, 14, 23, .9, 50);
}
const buzzEnv = (t, t0, d = .5) => (t > t0 && t < t0 + d) ? (1 - prog(t, t0, t0 + d)) * (.6 + .4 * Math.sign(Math.sin((t - t0) * 30))) : 0;

// ---------- the street where Danny stands ----------

// ---------- camera and the street in world units ----------
function cam(c, cx, cy, z, fx = 540, fy = 960) { c.translate(fx, fy); c.scale(z, z); c.translate(-cx, -cy); }
function pavementRoadW(c, g, x0, x1, frost) {
  c.fillStyle = lg(c, 0, g, 0, g + 70, [0, "#8E97AE"], [1, "#77819A"]); c.fillRect(x0, g, x1 - x0, 70);
  c.fillStyle = "rgba(20,25,45,.18)"; for (let x = Math.floor(x0 / 140) * 140; x < x1; x += 140) c.fillRect(x, g, 3, 70);
  c.fillStyle = "#B5BCCD"; c.fillRect(x0, g + 70, x1 - x0, 14); c.fillStyle = "#5D6680"; c.fillRect(x0, g + 84, x1 - x0, 8);
  c.fillStyle = lg(c, 0, g + 92, 0, g + 900, [0, "#2C3348"], [1, "#1A1F30"]); c.fillRect(x0, g + 92, x1 - x0, 1400);
  c.fillStyle = "rgba(255,255,255,.75)"; for (let x = Math.floor(x0 / 260) * 260; x < x1; x += 260) c.fillRect(x, g + 330, 150, 12);
  if (frost) { const R = rng(41); c.fillStyle = `rgba(235,244,255,${.5 * frost})`; for (let i = 0; i < (x1 - x0) / 12; i++) c.fillRect(x0 + R() * (x1 - x0), g + R() * 72, 2 + R() * 4, 2); c.fillStyle = `rgba(235,244,255,${.65 * frost})`; c.fillRect(x0, g + 66, x1 - x0, 5); }
}
const GW = 1000;          // where the house fronts meet the pavement, in world units
const DX = 40;            // where Danny stands
function streetWorld(c, t) {
  terraceRow(c, t, -500, GW, 3, 7, 0);
  streetLamp(c, 470, GW + 64, 620, 1);
  pavementRoadW(c, GW, -800, 1800, 1);
}
function parkedCar(c) { carSide(c, 330, GW + 152, CS, { frost: 1 }); }
const STREET_CAM = [110, GW - 150, 2.55, 540, 1080];
function phoneProp(g, x, y) { g.save(); g.translate(x + 4, y - 32); g.rotate(.12); fillRR(g, -15, -34, 30, 62, 7, "#121826"); g.fillStyle = "rgba(120,220,255,.9)"; g.fillRect(12, -30, 3, 54); g.restore(); }
function bagProp(g, x, y) { bag(g, x + 34, y + 290, 230, 290); }

// ---------- the scenes ----------
function sc1(c, t) {
  // Mum's text
  phoneScene(c, t, (g, w, h) => chatScreen(g, w, h, t, (t < .48 ? [{ typing: 1, t: -.1 }] : []).concat([{ text: "DANNY.", bold: 1, size: 54, t: .45 }, { text: "It's freezing in Leeds. Where's your coat?", t: 1.05 }])), { buzz: buzzEnv(t, 0, .6), push: 1 + t * .015 });
}
function sc2(c, t) {
  // Danny reads it, sighs, gives us a look
  const u = t - T.s2, z = STREET_CAM[2] * (1 + u * .012);
  coldSky(c, t, 1920);
  c.save(); cam(c, STREET_CAM[0], STREET_CAM[1], z, STREET_CAM[3], STREET_CAM[4]); streetWorld(c, t);
  const sigh = eIO(prog(t, T.s2 + .7, T.s2 + 1.1)) * (1 - eIO(prog(t, T.s2 + 2.0, T.s2 + 2.3))), look = eIO(prog(t, T.s2 + 1.9, T.s2 + 2.2));
  const P = { x: DX, y: GW + 46, s: PS, mouth: sigh > .3 ? "o" : "flat", frown: look * .6, open: .3, gx: mix(mix(.45, .5, sigh), .05, look), gy: mix(.65, 0, look), lid: Math.max(.5 * sigh, .3 * look), worry: .6 * sigh, brow: .2 - .3 * look,
    headTilt: .08 * sigh, headDrop: 6 * sigh, lean: .03 * sigh, aF: mix(.95, .5, look), eF: mix(1.95, 1.2, look), aB: -.1, eB: .3, propF: phoneProp, redNose: .8, lidBlink: 0 };
  person(c, P, D); parkedCar(c);
  c.restore();
  breath(c, P._mouth.x, P._mouth.y, t, T.s2 + .8, 1, 1.6); breath(c, P._mouth.x, P._mouth.y, t, T.s2 + 2.0, 1, .8);
  snow(c, t, 70, 3, .9);
  coldGrade(c, .3); frostEdges(c, .8);
  sticker(c, ["Danny. Leeds.", "*-1°C* tonight."], 540, 470, prog(t, T.s2 + .15, T.s2 + .45), { size: 72 });
  noCoatTag(c, t, T.s2 + 1.0, P);
}
function noCoatTag(c, t, t0, P) {
  const k = prog(t, t0, t0 + .3); if (k <= 0) return;
  const tx = 790, ty = 1080;
  // arrow: drawn on, from the tag to his bare arm
  const ex = 452, ey = 1150, d = eO(prog(t, t0 + .15, t0 + .5));
  c.save(); c.strokeStyle = "#fff"; c.lineWidth = 9; c.lineCap = "round"; c.lineJoin = "round"; softShadow(c, 12, 3, "rgba(0,0,20,.5)");
  const bz = u => { const x0 = tx - 175, y0 = ty + 20, cx = 540, cy = ty + 40; return [(1 - u) * (1 - u) * x0 + 2 * u * (1 - u) * cx + u * u * ex, (1 - u) * (1 - u) * y0 + 2 * u * (1 - u) * cy + u * u * ey]; };
  if (d > 0) { c.beginPath(); for (let i = 0; i <= 24; i++) { const [x, y] = bz(d * i / 24); i ? c.lineTo(x, y) : c.moveTo(x, y); } c.stroke();
    if (d > .95) { const [x1, y1] = bz(1), [x0, y0] = bz(.9), an = Math.atan2(y1 - y0, x1 - x0); c.beginPath(); c.moveTo(x1 - 34 * Math.cos(an - .55), y1 - 34 * Math.sin(an - .55)); c.lineTo(x1, y1); c.lineTo(x1 - 34 * Math.cos(an + .55), y1 - 34 * Math.sin(an + .55)); c.stroke(); } }
  noShadow(c); c.restore();
  c.save(); c.translate(tx, ty); const s = back(k); c.scale(s, s); c.rotate(-.06); c.globalAlpha = Math.min(1, k * 2);
  softShadow(c, 24, 8, "rgba(0,0,20,.45)"); fillRR(c, -175, -58, 350, 116, 30, "#fff"); noShadow(c);
  txt(c, "No coat.", 0, 2, 66, "#10213A", 800);
  c.restore();
}
function sc3(c, t) {
  // the job comes in
  const u = t - T.s3, tPress = T.s3 + 1.85;
  const k = eO(prog(t, T.s3 + 1.25, T.s3 + 1.7));
  const th = { x: mix(420, 70, k), y: mix(900, 14, k) + 12 * Math.sin(Math.PI * prog(t, tPress - .05, tPress + .15)), a: -.55 };
  if (t > T.s3 + 2.35) { const q = eI(prog(t, T.s3 + 2.35, T.s3 + 2.7)); th.x = mix(th.x, 460, q); th.y = mix(th.y, 1000, q); }
  phoneScene(c, t, (g, w, h) => { lockScreen(g, w, h); notifCard(g, w, h, t, T.s3 + .1, tPress); }, { buzz: buzzEnv(t, T.s3 + .1, .5), push: 1 + u * .012, thumb: th, seed: 8 });
}
function sc4(c, t) {
  // collar up, Mum again, eye roll, off to the car
  const u = t - T.s4, z = STREET_CAM[2] * (1.02 + u * .01);
  coldSky(c, t, 1920);
  const pocket = eIO(prog(t, T.s4, T.s4 + .25)), pull = eIO(prog(t, T.s4 + .35, T.s4 + .75)), shiv = prog(t, T.s4 + .75, T.s4 + .85) * (1 - prog(t, T.s4 + 1.5, T.s4 + 1.7));
  const look = eIO(prog(t, T.s4 + 1.5, T.s4 + 1.8)) * (1 - eIO(prog(t, T.s4 + 2.2, T.s4 + 2.4))), roll = eIO(prog(t, T.s4 + 2.2, T.s4 + 2.45)) * (1 - eIO(prog(t, T.s4 + 2.75, T.s4 + 2.9)));
  const walkT = T.s4 + 2.9, walking = t > walkT;
  const P = { x: DX, y: GW + 46, s: PS, mouth: shiv > .2 ? (Math.sin(t * 50) > 0 ? "grin" : "flat") : (roll > .2 ? "flat" : "smile"), frown: roll, open: .3,
    gx: mix(.6, .25, Math.max(look, roll)), gy: mix(0, -1, Math.max(look, roll)), lid: .35 * roll, brow: .4 * look - .2 * roll, worry: .5 * shiv, headTilt: -.05 * roll, collar: pull, shiver: shiv, shiverT: t, redNose: .9,
    aF: mix(mix(.95, .15, pocket), .72, pull), eF: mix(mix(1.95, .3, pocket), 2.72, pull), aB: mix(-.1, .62, pull), eB: mix(.3, 2.62, pull), propF: pocket < .5 ? phoneProp : null, lid2: 0 };
  if (walking) {
    const w = walkPose((t - walkT) * Math.PI * 2 * 1.7), d = (t - walkT) * 120;
    Object.assign(P, { x: DX + d, lF: w.lF, kF: w.kF, lB: w.lB, kB: w.kB, bob: w.bob, aF: mix(.72, .4, prog(t, walkT, walkT + .3)) + w.aF * .3, eF: mix(2.72, 1.2, prog(t, walkT, walkT + .3)) });
  }
  c.save(); cam(c, STREET_CAM[0], STREET_CAM[1], z, STREET_CAM[3], STREET_CAM[4]); streetWorld(c, t);
  person(c, P, D); parkedCar(c);
  c.restore();
  [T.s4 + .85, T.s4 + 1.25, T.s4 + 2.5].forEach(b => breath(c, P._mouth.x, P._mouth.y, t, b, 1, .9));
  snow(c, t, 70, 3, .9);
  coldGrade(c, .3); frostEdges(c, .8);
  const bk = eO(prog(t, T.s4 + 1.15, T.s4 + 1.4)) * (1 - eI(prog(t, T.s5 - .35, T.s5 - .1)));
  if (bk > 0) {
    const y = mix(120, 300, bk);
    c.save(); c.globalAlpha = Math.min(1, bk * 1.5);
    softShadow(c, 30, 12, "rgba(0,0,0,.4)"); fillRR(c, 60, y, 960, 190, 36, "rgba(255,255,255,.97)"); noShadow(c);
    iconTile(c, 92, y + 34, 80, "mum"); txt(c, "Mum", 196, y + 58, 34, "#111", 800, "left"); txt(c, "now", 984, y + 58, 26, "#8A8F9C", 600, "right");
    txt(c, "Scarf. Gloves. COAT.", 196, y + 126, 56, "#111", 800, "left");
    c.restore();
  }
}
function driverIn() {
  return g => {
    g.save(); g.translate(-14, -152); g.scale(PS / CS, PS / CS);
    g.fillStyle = D.top; rr(g, -90, -40, 200, 220, 60); g.fill();
    g.fillStyle = C.cyan; rr(g, -100, -10, 180, 220, 50); g.fill();
    drawHead(g, { gx: .9, gy: 0, lid: 0, brow: .1, mouth: "smile", open: .3, redNose: .8 }, D);
    g.fillStyle = D.top; g.beginPath(); g.moveTo(-60, 10); g.lineTo(-60, -66); g.quadraticCurveTo(10, -86, 110, -56); g.lineTo(110, 10); g.closePath(); g.fill();
    g.restore();
  };
}
// ---------- the drive: a Leeds street with the takeaway on it ----------
const STAFF = { skin: "#F3CBA8", skinD: "#DBA987", hair: "#2B1E16", top: "#C8372D", topL: "#E0574A", pants: "#2A2A33", pantsL: "#3A3A46", shoe: "#1E1E24", shoeD: "#111118", sole: "#000", beard: "#3A2A20", apron: 1 };
const SHOPX = 2040, SHOPW = 680, CAR_STOP = 2320;
function takeawayFront(c, t, x, g) {
  const top = g - 700, w = SHOPW, TH = window.SHOP || {};
  brickWall(c, x, top, x + w, g, "#6E3A2C", 55);
  c.fillStyle = "rgba(0,0,0,.25)"; c.fillRect(x + w - 3, top, 3, w);
  fillRR(c, x - 6, top - 18, w + 12, 22, 4, "#2A3046"); c.fillStyle = "rgba(240,247,255,.9)"; for (let i = 0; i < 14; i++) { c.beginPath(); c.ellipse(x + 20 + i * 48, top - 18, 30, 11, 0, Math.PI, 0); c.fill(); }
  sashWindow(c, x + 120, top + 90, 130, 170, 1, 1); sashWindow(c, x + 430, top + 90, 130, 170, 0, 1);
  // shopfront
  fillRR(c, x + 6, g - 372, w - 12, 372, 6, "#262A38");
  // lit fascia sign, big and clear of the lamp posts
  c.save(); c.globalCompositeOperation = "lighter"; const gl = c.createRadialGradient(x + w / 2, g - 320, 20, x + w / 2, g - 320, 420); gl.addColorStop(0, TH.glow || "rgba(255,120,90,.28)"); gl.addColorStop(1, "rgba(255,120,90,0)"); c.fillStyle = gl; c.fillRect(x - 200, g - 700, w + 400, 700); c.restore();
  c.fillStyle = lg(c, 0, g - 366, 0, g - 274, [0, TH.fasciaA || "#D93A36"], [1, TH.fasciaB || "#A9232A"]); rr(c, x + 14, g - 366, w - 28, 92, 10); c.fill();
  c.strokeStyle = TH.fasciaLine || C.yellow; c.lineWidth = 5; rr(c, x + 22, g - 358, w - 44, 76, 7); c.stroke();
  softShadow(c, 10, 0, "rgba(255,230,180,.8)"); txt(c, "PIZZA & KEBAB", x + w / 2, g - 318, 62, "#FFFFFF", 800); noShadow(c);
  c.fillStyle = "rgba(240,247,255,.85)"; c.fillRect(x + 14, g - 370, w - 28, 7);
  // big warm window with the counter and the staff inside
  const wx = x + 26, wy = g - 262, ww = 440, wh = 222;
  c.save(); rr(c, wx, wy, ww, wh, 4); c.clip();
  c.fillStyle = lg(c, 0, wy, 0, wy + wh, [0, "#FFE7B5"], [1, "#F3B86A"]); c.fillRect(wx, wy, ww, wh);
  c.fillStyle = "#2B2622"; c.fillRect(wx + 30, wy + 16, ww - 60, 54); c.fillStyle = "rgba(246,199,68,.9)"; for (let i = 0; i < 3; i++) { c.fillRect(wx + 46 + i * 128, wy + 26, 70, 8); c.fillRect(wx + 46 + i * 128, wy + 42, 96, 5); c.fillRect(wx + 46 + i * 128, wy + 54, 80, 5); }
  if (TH.wallIn) { c.fillStyle = TH.wallIn; c.fillRect(wx, wy + 70, ww, wh - 70); }
  if (TH.busy) { for (let i = 0; i < 16; i++) { c.save(); c.translate(wx + 22 + i * 25, wy + 78 + (i % 2) * 6); c.rotate((i % 3 - 1) * .08); c.fillStyle = "#fff"; c.fillRect(0, 0, 20, 42); c.fillStyle = "#1F6B52"; c.fillRect(0, 0, 20, 6); c.restore(); } }
  const busyX = TH.busy ? Math.sin(t * 5) * 70 : 0;
  if (!TH.noStaff) person(c, { x: wx + 300 + busyX, y: g + 10, s: PS * .95, flip: TH.busy && Math.cos(t * 5) > 0 ? 1 : -1, mouth: TH.busy ? "o" : "smile", worry: TH.busy ? 1 : 0, gx: .6, aF: TH.busy ? 1.0 : .5, eF: 1.2 }, TH.staff || STAFF);
  c.fillStyle = TH.counter || "#8E2A2A"; c.fillRect(wx, wy + wh - 92, ww, 92); c.fillStyle = TH.counterTop || "#C9CED8"; c.fillRect(wx, wy + wh - 98, ww, 10);
  if (TH.busy) [40, 92, 144, 66, 118].forEach((bx, i) => bag(c, wx + bx, wy + wh - 98 - (i > 2 ? 52 : 0), 50, 60));
  c.fillStyle = "rgba(255,255,255,.22)"; c.beginPath(); c.moveTo(wx + 60, wy); c.lineTo(wx + 130, wy); c.lineTo(wx + 40, wy + wh); c.lineTo(wx - 30, wy + wh); c.closePath(); c.fill();
  c.fillStyle = "rgba(235,244,255,.55)"; c.beginPath(); c.moveTo(wx, wy + wh); c.quadraticCurveTo(wx + 30, wy + wh - 40, wx + 90, wy + wh); c.fill(); c.beginPath(); c.moveTo(wx + ww, wy + wh); c.quadraticCurveTo(wx + ww - 30, wy + wh - 34, wx + ww - 100, wy + wh); c.fill();
  c.restore();
  c.strokeStyle = "#262A38"; c.lineWidth = 10; c.strokeRect(wx, wy, ww, wh); c.beginPath(); c.moveTo(wx + ww / 2, wy); c.lineTo(wx + ww / 2, wy + wh); c.stroke();
  // OPEN sign
  fillRR(c, wx + ww - 120, wy + 92, 96, 40, 8, "#141820"); c.save(); softShadow(c, 12, 0, "rgba(255,60,60,1)"); txt(c, "OPEN", wx + ww - 72, wy + 113, 26, "#FF5A5A", 800); noShadow(c); c.restore();
  // glass door
  const dx = x + 494, dw = 156, dy = g - 262;
  fillRR(c, dx, dy, dw, 262, 4, "#3A3F52"); c.fillStyle = lg(c, 0, dy, 0, g, [0, "#FFE2A8"], [1, "#EDAE62"]); c.fillRect(dx + 14, dy + 14, dw - 28, 234);
  c.fillStyle = "rgba(255,255,255,.2)"; c.fillRect(dx + 26, dy + 20, 16, 220); fillRR(c, dx + 18, dy + 120, 10, 60, 4, "#C9CED8");
  c.fillStyle = "#9AA0B4"; c.fillRect(x, g - 8, w, 10);
}
function driveScene(c, t, carX, o = {}) {
  const GD = 1000, carY = GD + 300, camX = o.camX ?? carX + 60, Z = 1.42;
  coldSky(c, t, 1920);
  c.save(); cam(c, camX, GD + 40, Z, 500, 1150);
  const xmin = camX - 500 / Z - 360, xmax = camX + 580 / Z + 20;
  terraceRow(c, t, -340, GD, 0, 7, 0, xmin, xmax);
  takeawayFront(c, t, SHOPX, GD);
  terraceRow(c, t, SHOPX + SHOPW, GD, 9, 12, 0, xmin, xmax);
  [230, 850, 1470, 2930, 3550, 4170, 4790].forEach(lx => streetLamp(c, lx, GD + 64, 620, 1));
  pavementRoadW(c, GD, -600, 7000, 1);
  [[1100, "#8A2E2E"], [1660, "#2C3E6B"], [3260, "#B9BCC6"], [3980, "#3E7F67"]].forEach(([px, col]) => carSide(c, px, GD + 152, CS, { col, frost: 1 }));
  const spd = o.speed || 0;
  for (let i = 0; i < 6; i++) { const k = ((t * 1.6 + i / 6) % 1); const px = carX - 268 * CS - k * (60 + spd * .25), py = carY - 52 * CS - k * 50, r = 10 + k * 46; const g = c.createRadialGradient(px, py, 0, px, py, r); g.addColorStop(0, `rgba(235,242,255,${.45 * (1 - k)})`); g.addColorStop(1, "rgba(235,242,255,0)"); c.fillStyle = g; c.beginPath(); c.arc(px, py, r, 0, Math.PI * 2); c.fill(); }
  carSide(c, carX, carY, CS, { frost: .9, frostGlass: 0, lights: 1, brake: o.brake || 0, dist: carX / CS, bob: Math.sin(t * 19) * 1.4 * Math.min(1, spd / 300), driver: driverIn() });
  carLightsGlow(c, carX, carY, CS, 1);
  c.restore();
  const sk = Math.min(1, spd / 700);
  if (sk > .05) { c.save(); c.strokeStyle = "rgba(255,255,255,.5)"; c.lineWidth = 3; const R = rng(4); for (let i = 0; i < 40; i++) { const x = ((R() * 1300 - camX * 1.3) % 1300 + 1300) % 1300 - 100, y = R() * H; c.globalAlpha = (.3 + R() * .4) * sk; c.beginPath(); c.moveTo(x, y); c.lineTo(x + 26 * sk, y + 8 * sk); c.stroke(); } c.restore(); }
  snow(c, t, 60, 11, .8, -380 * sk - 30);
  coldGrade(c, .28); frostEdges(c, .6);
}
function sc5(c, t) {
  // drive to the takeaway, slow down and stop outside it
  const u = t - T.s5, v = 700, uB = 1.2, dB = 1.1, start = CAR_STOP - v * uB - v * dB / 2;
  const du = clamp(u - uB, 0, dB), carX = u < uB ? start + v * u : start + v * uB + v * (du - du * du / (2 * dB));
  const speed = u < uB ? v : v * (1 - du / dB);
  driveScene(c, t, carX, { speed, brake: u > uB ? 1 : 0 });
}
function scD(c, t) {
  // pull away from the takeaway with the food
  const u = t - T.sD, a = 460, carX = CAR_STOP + .5 * a * u * u;
  const camX = CAR_STOP + 60 + .5 * a * Math.max(0, u - .15) ** 2;
  driveScene(c, t, carX, { speed: a * u, camX });
}
// ---------- the pickup inside the takeaway ----------
function shopInterior(c, t, door) {
  const G = 1600;
  c.fillStyle = lg(c, 0, 300, 0, 1000, [0, "#F6E7C8"], [1, "#EED9B0"]); c.fillRect(-300, 200, 1700, 820);
  c.fillStyle = "#FFFFFF"; c.fillRect(-300, 1000, 1700, 600); c.strokeStyle = "rgba(150,140,120,.25)"; c.lineWidth = 3;
  for (let y = 1000; y < G; y += 60) { c.beginPath(); c.moveTo(-300, y); c.lineTo(1400, y); c.stroke(); } for (let x = -300; x < 1400; x += 60) { c.beginPath(); c.moveTo(x, 1000); c.lineTo(x, G); c.stroke(); }
  c.fillStyle = "#C8372D"; c.fillRect(-300, 990, 1700, 14);
  // menu boards
  [["PIZZA", 470], ["KEBAB", 640], ["SIDES", 810]].forEach(([h, x]) => {
    fillRR(c, x - 6, 614, 152, 272, 8, "#5A4636"); fillRR(c, x, 620, 140, 260, 6, "#2B2622");
    txt(c, h, x + 70, 656, 30, C.yellow, 800); c.fillStyle = "rgba(255,255,255,.75)"; for (let i = 0; i < 6; i++) { c.fillRect(x + 16, 694 + i * 30, 70 - (i * 13 % 30), 7); c.fillRect(x + 104, 694 + i * 30, 22, 7); }
  });
  // pizza oven glowing at the back
  fillRR(c, 820, 1040, 260, 300, 18, "#8F96A6"); fillRR(c, 836, 1056, 228, 268, 14, "#B8BFCC");
  const fl = .85 + .15 * Math.sin(t * 13) * Math.sin(t * 7.3);
  c.fillStyle = "#1E1A18"; c.beginPath(); c.ellipse(950, 1250, 90, 54, 0, Math.PI, 0); c.fill();
  const og = c.createRadialGradient(950, 1240, 4, 950, 1240, 90); og.addColorStop(0, `rgba(255,200,90,${fl})`); og.addColorStop(1, "rgba(255,90,30,.2)"); c.fillStyle = og; c.beginPath(); c.ellipse(950, 1250, 80, 46, 0, Math.PI, 0); c.fill();
  // the door to the street: cold blue night through the glass
  const dx = 110, dw = 220, dy = 880;
  fillRR(c, dx - 20, dy - 20, dw + 40, G - dy + 20, 6, "#2A2E3E");
  c.fillStyle = lg(c, 0, dy, 0, G, [0, "#1A2848"], [1, "#33476E"]); c.fillRect(dx, dy, dw, G - dy);
  const R = rng(9); c.fillStyle = "rgba(255,255,255,.85)"; for (let i = 0; i < 26; i++) { const sx = dx + R() * dw, sy = dy + ((R() * (G - dy) + t * (60 + R() * 60)) % (G - dy)); c.beginPath(); c.arc(sx, sy, 2 + R() * 3, 0, Math.PI * 2); c.fill(); }
  const lw = dw * (1 - door * .8);
  c.fillStyle = "rgba(170,200,235,.35)"; c.fillRect(dx, dy, lw, G - dy); c.strokeStyle = "#3A3F52"; c.lineWidth = 16; c.strokeRect(dx + 8, dy + 8, lw - 16, G - dy - 16);
  fillRR(c, dx + lw - 34, dy + 300, 12, 90, 5, "#C9CED8");
  fillRR(c, dx + 40, dy + 70, 120, 50, 8, "#141820"); c.save(); softShadow(c, 12, 0, "rgba(255,60,60,1)"); txt(c, "OPEN", dx + 100, dy + 96, 30, "#FF5A5A", 800); noShadow(c); c.restore();
  // floor
  c.fillStyle = "#3B3A44"; c.fillRect(-300, G, 1700, 400);
  for (let x = -300, k = 0; x < 1400; x += 80, k++) for (let y = G, j = 0; y < G + 400; y += 80, j++) if ((k + j) % 2) { c.fillStyle = "#E9E4DA"; c.fillRect(x, y, 80, 80); }
  c.fillStyle = "rgba(0,0,0,.25)"; c.fillRect(-300, G, 1700, 10);
  return { G };
}
function counterFront(c) {
  c.fillStyle = lg(c, 0, 1380, 0, 1404, [0, "#E2E6EE"], [1, "#AEB4C2"]); c.fillRect(540, 1380, 700, 24);
  c.fillStyle = lg(c, 0, 1404, 0, 1600, [0, "#9C2E2E"], [1, "#7A2222"]); c.fillRect(552, 1404, 690, 196);
  c.fillStyle = C.yellow; c.fillRect(552, 1440, 690, 8);
  fillRR(c, 820, 1310, 90, 70, 8, "#22252E"); fillRR(c, 830, 1318, 70, 40, 5, "#5AD1FF");
  [[940, "#D9342B"], [962, "#F6C744"]].forEach(([x, col]) => { fillRR(c, x - 9, 1316, 18, 64, 6, col); fillRR(c, x - 4, 1306, 8, 12, 3, col); });
}
function scP(c, t) {
  const u = t - T.sP, s = .48, z = 1.45;
  const door = eO(prog(u, 0, .25)) * (1 - eIO(prog(u, .9, 1.2))) + eO(prog(u, 3.15, 3.4));
  const walkIn = prog(u, .05, 1.0), passed = u > 1.85, out = u > 2.8;
  const talk = u > 1.15 && u < 2.0, reach = eIO(prog(u, 1.5, 1.85)) * (1 - eIO(prog(u, 1.95, 2.3)));
  const wave = eO(prog(u, 2.9, 3.15)), wv = Math.sin((u - 2.9) * 10);
  const SF = { x: 760, y: 1560, s, flip: -1, mouth: talk ? (Math.sin(u * 16) > 0 ? "open" : "smile") : "smile", open: .6, gx: .7, gy: .1, brow: .5,
    aF: passed ? mix(.15, 1.15, wave) + wave * wv * .12 : mix(.4, 1.2, eIO(prog(u, 1.5, 1.85))), eF: passed ? mix(.25, 1.5, wave) + wave * wv * .2 : mix(1.0, .2, eIO(prog(u, 1.5, 1.85))), gripF: !passed,
    propF: passed ? (wave > .3 ? openPalm(wv) : null) : bagProp, aB: -.1, eB: .3, lid: blinkAt(u, [.6, 2.5]) };
  let DA;
  if (!out) {
    const w = walkIn < 1 ? walkPose(u * Math.PI * 2 * 1.6) : null;
    const smirk = eIO(prog(u, 2.0, 2.2));
    DA = { x: mix(150, 440, eO(walkIn)), y: 1600, s, collar: 1, redNose: 1, mouth: smirk > .5 ? "smile" : "smile", gx: .7, gy: smirk > .5 ? -.2 : 0, lid: Math.max(.45 * smirk, blinkAt(u, [1.3])), brow: -.25 * smirk + .2,
      shiver: 1 - prog(u, .4, 1.2), shiverT: t, worry: .5 * (1 - prog(u, .4, 1.2)),
      aF: passed ? mix(1.15, .2, eIO(prog(u, 1.9, 2.3))) : mix(.3, 1.15, reach > 0 ? eIO(prog(u, 1.5, 1.85)) : 0), eF: passed ? mix(.25, .3, eIO(prog(u, 1.9, 2.3))) : mix(.4, .25, eIO(prog(u, 1.5, 1.85))), gripF: 1, propF: passed ? bagProp : null };
    if (w) Object.assign(DA, { lF: w.lF, kF: w.kF, lB: w.lB, kB: w.kB, bob: w.bob, aB: w.aB * .6 });
  } else {
    const w = walkPose((u - 2.8) * Math.PI * 2 * 1.6);
    DA = { x: 440 - (u - 2.8) * 300, y: 1600, s, flip: -1, collar: 1, redNose: 1, mouth: "smile", gx: .7, lid: 0, brow: .1, lF: w.lF, kF: w.kF, lB: w.lB, kB: w.kB, bob: w.bob, aB: w.aB * .6, aF: .2, eF: .3, gripF: 1, propF: bagProp, shiver: prog(u, 3.3, 3.6), shiverT: t };
  }
  c.save(); cam(c, 545, 1330, z, 540, 1380);
  shopInterior(c, t, door);
  person(c, SF, STAFF);
  counterFront(c);
  person(c, DA, D);
  c.restore();
  // warm light, and a puff of cold air whenever the door opens
  c.save(); c.globalCompositeOperation = "lighter"; const wg = c.createRadialGradient(700, 500, 40, 700, 500, 1100); wg.addColorStop(0, "rgba(255,190,110,.18)"); wg.addColorStop(1, "rgba(255,190,110,0)"); c.fillStyle = wg; c.fillRect(0, 0, W, H); c.restore();
  [[0, .9], [3.15, 3.9]].forEach(([a, b]) => { const k = prog(u, a, b); if (k <= 0 || k >= 1) return; for (let i = 0; i < 5; i++) { const px = 300 + k * (260 + i * 40), py = 1500 - i * 110 + Math.sin(k * 4 + i) * 30, r = 80 + k * 140; const g = c.createRadialGradient(px, py, 0, px, py, r); g.addColorStop(0, `rgba(235,244,255,${.35 * (1 - k)})`); g.addColorStop(1, "rgba(235,244,255,0)"); c.fillStyle = g; c.beginPath(); c.arc(px, py, r, 0, Math.PI * 2); c.fill(); } });
  const sm = SF._mouth;
  if (sm) speechBubble(c, clamp(sm.x - 60, 330, 760), sm.y - 170, ["Still hot.", "Unlike you!"], back(prog(u, 1.15, 1.4)) * (1 - prog(u, 2.6, 2.75)), clamp(sm.x - clamp(sm.x - 60, 330, 760), -150, 150), { size: 60 });
  fadeIn(c, t, T.sP, "#0D1430", .12);
}
function openPalm(wv) {
  return (g, hx, hy) => { g.save(); g.translate(hx + 2, hy - 10); g.rotate(-.12 + wv * .18); fillRR(g, -24, -34, 48, 40, 16, STAFF.skinD); fillRR(g, -22, -32, 44, 36, 14, STAFF.skin); for (let i = 0; i < 4; i++) { fillRR(g, -22 + i * 11.5, -58, 11, 30, 5.5, STAFF.skinD); fillRR(g, -21 + i * 11.5, -57, 9, 28, 4.5, STAFF.skin); } g.save(); g.translate(-22, -8); g.rotate(-.9); fillRR(g, -6, -24, 12, 26, 6, STAFF.skinD); fillRR(g, -5, -23, 10, 24, 5, STAFF.skin); g.restore(); g.restore(); };
}
// the doorstep: a close facade where the door is a bit taller than the people
function doorFacade(c, t, open) {
  const G = 1600;
  c.fillStyle = "#0E1530"; c.fillRect(-400, -400, W + 800, H + 800);
  brickWall(c, -400, -200, W + 400, G, "#7A3B2E", 31);
  sashWindow(c, 110, 1060, 300, 360, 1, 1);
  sashWindow(c, 100, 300, 280, 360, 0, 1); sashWindow(c, 650, 300, 280, 360, 1, 1);
  const dx = 560, dw = 270, dy = 1030;
  fillRR(c, dx - 26, dy - 110, dw + 52, G - dy + 110, [10, 10, 0, 0], "#5A5F86");
  c.fillStyle = "#F5C565"; c.fillRect(dx, dy - 92, dw, 78); c.fillStyle = "#EEF1F6"; [1, 2].forEach(i => c.fillRect(dx + dw * i / 3 - 3, dy - 92, 6, 78));
  fillRR(c, dx + dw / 2 - 40, dy - 82, 80, 56, 6, "#fff"); txt(c, "27", dx + dw / 2, dy - 53, 38, "#14213D", 800);
  c.fillStyle = lg(c, 0, dy, 0, G, [0, "#F2C47A"], [1, "#C98A4A"]); c.fillRect(dx, dy, dw, G - dy);
  c.fillStyle = "rgba(120,60,30,.35)"; c.fillRect(dx, G - 120, dw, 120);
  if (open > 0) { c.save(); c.globalCompositeOperation = "lighter"; const g = c.createRadialGradient(dx + dw / 2, dy + 200, 10, dx + dw / 2, dy + 200, 700); g.addColorStop(0, `rgba(255,200,120,${.35 * open})`); g.addColorStop(1, "rgba(255,190,110,0)"); c.fillStyle = g; c.fillRect(-200, 600, W + 400, 1320); c.restore(); }
  const lw = dw * (1 - open * .82);
  c.fillStyle = lg(c, dx, 0, dx + lw, 0, [0, "#3A4E7E"], [1, "#22305A"]); c.beginPath(); c.moveTo(dx + dw - lw, dy); c.lineTo(dx + dw, dy - open * 10); c.lineTo(dx + dw, G + open * 6); c.lineTo(dx + dw - lw, G); c.closePath(); c.fill();
  if (open < .6) { c.strokeStyle = "rgba(0,0,0,.25)"; c.lineWidth = 4; c.strokeRect(dx + dw - lw + 22, dy + 26, lw - 44, 200); c.strokeRect(dx + dw - lw + 22, dy + 270, lw - 44, 250); fillRR(c, dx + dw - lw + 40, dy + 236, Math.max(10, lw - 160), 14, 6, "#C9A04E"); circle(c, dx + dw - lw + 30, dy + 280, 9, "#C9A04E"); }
  fillRR(c, dx - 40, G - 6, dw + 80, 30, 4, "#9AA0B4");
  c.fillStyle = lg(c, 0, G + 24, 0, G + 120, [0, "#8E97AE"], [1, "#77819A"]); c.fillRect(-400, G + 24, W + 800, 96);
  c.fillStyle = "rgba(235,244,255,.55)"; c.fillRect(-400, G + 24, W + 800, 6); c.fillRect(dx - 40, G - 6, dw + 80, 6);
  c.fillStyle = "#B5BCCD"; c.fillRect(-400, G + 120, W + 800, 14); c.fillStyle = lg(c, 0, G + 134, 0, H, [0, "#2C3348"], [1, "#1A1F30"]); c.fillRect(-400, G + 134, W + 800, H);
  return { G, dx, dw };
}
function mugProp() { return (g, x, y) => { g.save(); g.translate(x + 26, y - 6); fillRR(g, -26, -48, 52, 62, 10, "#E8F4F8"); g.fillStyle = C.cyan; g.fillRect(-26, -30, 52, 14); g.strokeStyle = "#E8F4F8"; g.lineWidth = 9; g.beginPath(); g.arc(30, -18, 15, -1.2, 1.2); g.stroke(); g.restore(); }; }
function steam(c, x, y, t, s = 1) { c.save(); c.strokeStyle = "rgba(255,255,255,.6)"; c.lineWidth = 6 * s; c.lineCap = "round"; for (let i = 0; i < 3; i++) { const ph = t * 2.2 + i * 2; c.globalAlpha = .55 - .1 * i; c.beginPath(); for (let k = 0; k <= 10; k++) { const yy = y - k * 12 * s, xx = x + (-14 + i * 14 + Math.sin(ph + k * .6) * 8) * s; k ? c.lineTo(xx, yy) : c.moveTo(xx, yy); } c.stroke(); } c.restore(); }
function sc6(c, t) {
  const u = t - T.s6, z = 1.52 + u * .01, s6 = .48;
  const open = eO(prog(t, T.s6 + .15, T.s6 + .4)), stepIn = eO(prog(t, T.s6 + .3, T.s6 + .55));
  const hand = eIO(prog(t, T.s6 + 1.0, T.s6 + 1.35)), take = eIO(prog(t, T.s6 + 1.25, T.s6 + 1.45)), passed = t > T.s6 + 1.45, retract = eIO(prog(t, T.s6 + 1.5, T.s6 + 1.85));
  const q1 = T.s6 + .65, q2 = T.s6 + 2.45, talk1 = t > q1 && t < q2 - .2, talk2 = t > q2 && t < T.s6 + 3.9, laugh = t > T.s6 + 4.0;
  const CU = { x: mix(760, 716, stepIn), y: 1600, s: s6, flip: -1, mouth: laugh ? "open" : talk1 ? (Math.sin(u * 16) > 0 ? "open" : "smile") : talk2 ? "open" : "smile", open: laugh ? .8 : talk2 ? .7 : .35,
    gx: .8, gy: .1, brow: talk2 || laugh ? .8 : .5, worry: talk1 ? .3 : 0, aF: .95, eF: 1.55, propF: mugProp(), gripF: 1, lid: blinkAt(t, [T.s6 + 2.2, T.s6 + 3.6]),
    aB: mix(mix(-.1, .95, take), .12, retract), eB: mix(mix(.3, .35, take), .2, retract), gripB: 1, propB: passed ? bagProp : null, bob: laugh ? Math.abs(Math.sin(u * 12)) * 8 : 0 };
  const DA = { x: 340, y: 1640, s: s6, mouth: talk2 ? (Math.sin(u * 15) > -.2 ? "grin" : "smile") : laugh ? "grin" : "smile", open: .4, gx: .75, gy: -.05, brow: talk2 ? .6 : .2, collar: 1, redNose: 1,
    aF: passed ? mix(1.15, .2, retract) : mix(.35, 1.15, hand), eF: passed ? mix(.25, .3, retract) : mix(1.1, .25, hand), gripF: 1, propF: passed ? null : bagProp, lid: blinkAt(t, [T.s6 + .5, T.s6 + 3.2]), bob: laugh ? Math.abs(Math.sin(u * 11)) * 6 : 0 };
  const gl = eIO(prog(t, T.s6 + 4.35, T.s6 + 4.55)); DA.gx = mix(DA.gx, .45, gl); DA.gy = mix(DA.gy, .85, gl); DA.brow = mix(DA.brow, .7, gl);
  c.save(); cam(c, 545, 1360, z, 540, 1380);
  doorFacade(c, t, open);
  if (open > 0) person(c, CU, STYLE.cust);
  person(c, DA, D);
  c.restore();
  { const bz = Math.min(1, buzzEnv(t, T.s6 + 4.2, .7) * 1.6), px = 540 + (DA.x + 40 * s6 - 545) * z, py = 1380 + (DA.y - 400 * s6 - 1360) * z;
    if (bz > .05) { c.save(); c.strokeStyle = `rgba(255,255,255,${Math.min(1, bz * 1.2)})`; c.lineWidth = 9; c.lineCap = "round"; softShadow(c, 10, 0, "rgba(0,0,30,.6)"); [-1, 1].forEach(sd => [0, 1].forEach(i => { const r = 52 + i * 30; c.beginPath(); c.arc(px, py, r, sd > 0 ? -.5 : Math.PI - .5, sd > 0 ? .5 : Math.PI + .5); c.stroke(); })); c.restore(); } }
  if (open > 0) { const m = CU._hF; steam(c, m.x - 26 * s6 * z, m.y - 60 * s6 * z, t, s6 * z); }
  breath(c, DA._mouth.x, DA._mouth.y, t, T.s6 + .25, 1, .8); breath(c, DA._mouth.x, DA._mouth.y, t, T.s6 + 2.5, 1, .9); breath(c, DA._mouth.x, DA._mouth.y, t, T.s6 + 4.05, 1, .7);
  snow(c, t, 60, 7, .85);
  coldGrade(c, .22); frostEdges(c, .6);
  const cm = CU._mouth || { x: 760, y: 900 }, dm = DA._mouth;
  speechBubble(c, Math.min(800, cm.x - 40), cm.y - 160, ["You must be freezing!", "Where's your coat?"], back(prog(t, q1, q1 + .25)) * (1 - prog(t, q2 - .15, q2 - .05)), 60, { size: 58 });
  const bx2 = Math.max(390, dm.x + 40); speechBubble(c, bx2, dm.y - 160, ["Mum asked that too."], back(prog(t, q2, q2 + .25)) * (1 - prog(t, T.s7 - .1, T.s7)), clamp(dm.x + 10 - bx2, -240, 240), { size: 62, tailDx: -20 });
}
function coatPhoto(c, x, y, w, h) {
  c.save(); rr(c, x, y, w, h, 28); c.clip();
  c.fillStyle = lg(c, 0, y, 0, y + h, [0, "#EEDFC6"], [1, "#D8C29E"]); c.fillRect(x, y, w, h);
  c.fillStyle = "#F7F2EA"; c.fillRect(x, y + h - 120, w, 120); c.strokeStyle = "rgba(0,0,0,.08)"; c.lineWidth = 4; for (let i = 0; i < 8; i++) { c.beginPath(); c.moveTo(x + 20 + i * 40, y + h - 110); c.lineTo(x + 20 + i * 40, y + h - 20); c.stroke(); }
  fillRR(c, x + 30, y + 54, w - 60, 22, 6, "#8A5A34"); [x + 80, x + w / 2, x + w - 80].forEach(hx => { c.strokeStyle = "#6E7480"; c.lineWidth = 6; c.beginPath(); c.moveTo(hx, y + 76); c.quadraticCurveTo(hx, y + 100, hx + 14, y + 96); c.stroke(); });
  const cx = x + w / 2, cy = y + 92;
  // the coat: a navy puffer with a cyan zip
  c.fillStyle = "#1E3F6A"; c.beginPath(); c.moveTo(cx - 30, cy); c.quadraticCurveTo(cx - 92, cy + 16, cx - 104, cy + 70); c.lineTo(cx - 118, cy + 238); c.quadraticCurveTo(cx - 100, cy + 252, cx - 82, cy + 240); c.lineTo(cx - 80, cy + 262); c.lineTo(cx + 80, cy + 262); c.lineTo(cx + 82, cy + 240); c.quadraticCurveTo(cx + 100, cy + 252, cx + 118, cy + 238); c.lineTo(cx + 104, cy + 70); c.quadraticCurveTo(cx + 92, cy + 16, cx + 30, cy); c.closePath(); c.fill();
  c.strokeStyle = "rgba(255,255,255,.16)"; c.lineWidth = 5; for (let i = 0; i < 5; i++) { c.beginPath(); c.moveTo(cx - 98 + i * 2, cy + 70 + i * 40); c.quadraticCurveTo(cx, cy + 82 + i * 40, cx + 98 - i * 2, cy + 70 + i * 40); c.stroke(); }
  c.fillStyle = "#16314F"; c.beginPath(); c.ellipse(cx, cy + 6, 40, 22, 0, 0, Math.PI * 2); c.fill();
  c.fillStyle = C.cyan; c.fillRect(cx - 3, cy + 26, 6, 236);
  // scarf over the hook
  c.fillStyle = "#D9342B"; c.beginPath(); c.moveTo(cx - 34, cy - 4); c.quadraticCurveTo(cx, cy + 22, cx + 34, cy - 4); c.lineTo(cx + 30, cy + 20); c.quadraticCurveTo(cx, cy + 44, cx - 30, cy + 20); c.closePath(); c.fill();
  fillRR(c, cx + 14, cy + 20, 30, 150, 10, "#D9342B"); fillRR(c, cx - 30, cy + 20, 28, 120, 10, "#C22C24");
  c.fillStyle = "#fff"; [cx + 14, cx - 30].forEach((sx, k) => { for (let i = 0; i < 3; i++) c.fillRect(sx, cy + 60 + i * 30 + k * 6, k ? 28 : 30, 7); });
  // gloves on the radiator
  fillRR(c, x + 24, y + h - 150, w - 48, 26, 8, "#FFFFFF"); [x + 60, x + 112].forEach((gx, k) => { c.save(); c.translate(gx, y + h - 152); c.rotate(k ? .25 : -.15); fillRR(c, -18, -30, 36, 34, 10, "#7D8796"); for (let i = 0; i < 4; i++) fillRR(c, -17 + i * 9, -48, 8, 22, 4, "#7D8796"); fillRR(c, -18, 0, 36, 12, 4, "#5E6878"); c.restore(); });
  c.restore();
}
function chatScreen2(c, w, h, t, msgs, hdr) {
  c.fillStyle = "#FFFFFF"; c.fillRect(-w / 2, -h / 2, w, h);
  c.save(); c.translate(-w / 2, -h / 2);
  // lay the bubbles out, then scroll so the newest one is in view
  let y = 220; const lay = [];
  msgs.forEach(m => {
    const fs = m.size || 40; c.font = `${m.bold ? 800 : 700} ${fs}px ${FONT}`;
    const lines = m.typing ? ["•••"] : m.photo ? [] : wrapLines(c, m.text, 400), lh = fs * 1.22;
    const bw = m.photo ? 308 : m.typing ? 120 : Math.max(...lines.map(l => c.measureText(l).width)) + 56, bh = m.photo ? 362 : lines.length * lh + 34;
    const k = prog(t, m.t, m.t + .22), gone = m.until !== undefined && t > m.until;
    lay.push({ m, lines, lh, fs, bw, bh, y, k, gone });
    if (k > 0 && !gone && !m.typing) y += bh + 16 + (m.me ? 30 : 0);
    else if (k > 0 && !gone) y += bh + 16;
  });
  let target = 0, prev = 0;
  lay.forEach(L => { if (L.k > 0 && !L.gone) { const bottom = L.y + L.bh + (L.m.me ? 40 : 0); const want = Math.max(0, bottom - 720); const e = eIO(clamp(L.k * 1.4)); target = mix(prev, want, e); prev = want; } });
  c.save(); c.translate(0, -target);
  lay.forEach(L => {
    if (L.k <= 0 || L.gone) return; const { m, lines, lh, fs, bw, bh } = L, k = back(L.k);
    const x = m.me ? w - 28 - bw : 28;
    c.save(); c.translate(x + (m.me ? bw : 0), L.y); c.scale(k, k); c.translate(m.me ? -bw : 0, 0); c.globalAlpha = Math.min(1, L.k * 2);
    if (m.photo) { fillRR(c, 0, 0, bw, bh, 30, "#E9EAEE"); c.save(); c.translate(10, 10); c.scale(.9, .9); coatPhoto(c, 0, 0, 320, 380); c.restore(); }
    else {
      fillRR(c, 0, 0, bw, bh, 34, m.me ? "#1E7CF2" : "#E9EAEE");
      if (m.typing) { for (let i = 0; i < 3; i++) circle(c, 32 + i * 28, bh / 2, 8 + 3 * Math.max(0, Math.sin(t * 9 - i * .8)), "#8A8F9C"); }
      else lines.forEach((l, i) => txt(c, l, 28, 17 + lh * (i + .5), fs, m.me ? "#FFFFFF" : "#111", m.bold ? 800 : 700, "left"));
      if (m.me) txt(c, "Delivered", bw - 6, bh + 22, 20, "#8A8F9C", 600, "right");
    }
    c.restore();
  });
  c.restore();
  // header stays on top
  c.fillStyle = "#FFFFFF"; c.fillRect(0, 0, w, 74);
  statusBar(c, w, false);
  c.fillStyle = "#F4F5F8"; c.fillRect(0, 74, w, 112); c.fillStyle = "#E3E5EA"; c.fillRect(0, 185, w, 2);
  c.strokeStyle = "#1E7CF2"; c.lineWidth = 6; c.lineCap = "round"; c.beginPath(); c.moveTo(48, 112); c.lineTo(32, 130); c.lineTo(48, 148); c.stroke();
  if (hdr) { c.fillStyle = lg(c, 74, 100, 74, 162, [0, hdr.c1], [1, hdr.c2]); rr(c, 74, 100, 62, 62, 31); c.fill(); txt(c, hdr.letter, 105, 133, 31, "#fff", 800); } else iconTile(c, 74, 100, 62, "mum");
  txt(c, hdr ? hdr.name : "Mum", 154, 122, 36, "#111", 800, "left"); txt(c, "online", 154, 156, 22, "#7A7F8C", 600, "left");
  c.restore();
}
function sc7(c, t) {
  const t0 = T.s7;
  phoneScene(c, t, (g, w, h) => chatScreen2(g, w, h, t, [
    { text: "It's freezing in Leeds. Where's your coat?", t: -9 },
    { text: "Scarf. Gloves. COAT.", t: -9 },
    { typing: 1, t: t0 + .05, until: t0 + .7 },
    { photo: 1, t: t0 + .7 },
    { text: "Look what you left.", t: t0 + 1.2 },
    { text: "Love you Mum", me: 1, t: t0 + 2.1 },
  ]), { buzz: buzzEnv(t, t0, .55) * 1.2 + buzzEnv(t, t0 + .7, .4) * .8, push: 1.02 + (t - t0) * .01, cy: 1210 });
}
function sc8(c, t) {
  bokehNight(c, t, 12);
  snow(c, t, 80, 5, .9);
  const k1 = prog(t, T.s8 + .1, T.s8 + .45), k2 = prog(t, T.s8 + .8, T.s8 + 1.15);
  const line = (parts, y, k) => { if (k <= 0) return; c.save(); c.translate(540, y + (1 - eO(k)) * 40); c.globalAlpha = Math.min(1, k * 1.6); const fs = 118; c.font = `800 ${fs}px ${FONT}`; let tw = 0; parts.forEach(([s]) => tw += c.measureText(s).width); const sc = Math.min(1, 960 / tw); c.scale(sc, sc); let x = -tw / 2; softShadow(c, 24, 6, "rgba(0,0,0,.5)"); parts.forEach(([s, col]) => { txt(c, s, x, 0, fs, col, 800, "left"); x += c.measureText(s).width; }); noShadow(c); c.restore(); };
  line([["You can pick", "#fff"]], 640, k1); line([["your ", "#fff"], ["shifts.", C.cyan]], 770, k1);
  line([["You can't pick", "#fff"]], 1000, k2); line([["your ", "#fff"], ["mum.", "#FF8FB8"]], 1130, k2);
  fadeIn(c, t, T.s8, "#0D1430", .15);
}
function sc9(c, t) {
  const lt = t - T.s9, GR = 1062, Z = 1.15;
  coldSky(c, t, GR);
  const rk = eO(prog(lt, .05, .55));
  c.save(); c.translate(0, (1 - rk) * 500);
  c.save(); cam(c, 540, GR, Z, 540, GR);
  terraceRow(c, t, -260, GR, 6, 5, 0);
  streetLamp(c, 250, GR + 6, 620, 1);
  c.fillStyle = lg(c, 0, GR, 0, GR + 50, [0, "#A9B2C8"], [1, "#8E97AE"]); c.fillRect(-300, GR, W + 600, 50); c.fillStyle = "rgba(240,247,255,.7)"; c.fillRect(-300, GR, W + 600, 7);
  c.fillStyle = lg(c, 0, GR + 50, 0, GR + 900, [0, "#2C3348"], [1, "#141A2C"]); c.fillRect(-300, GR + 50, W + 600, 1200);
  const up = eO(prog(lt, .7, .95)), wv = Math.sin((lt - .7) * 10) * (1 - prog(lt, 2.2, 2.8));
  const DA = { x: 331, y: GR + 26, s: PS, mouth: "grin", gx: .15, brow: .6, collar: 1, redNose: 1, aF: mix(.25, 1.15, up) + up * wv * .14, eF: mix(.4, 1.5, up) + up * wv * .22, lid: blinkAt(lt, [2.4]) };
  DA.propF = (g, hx, hy) => { if (up < .3) return; g.save(); g.translate(hx + 2, hy - 10); g.rotate(-.12 + wv * .18); fillRR(g, -24, -34, 48, 40, 16, D.skinD); fillRR(g, -22, -32, 44, 36, 14, D.skin); for (let i = 0; i < 4; i++) { fillRR(g, -22 + i * 11.5, -58, 11, 30, 5.5, D.skinD); fillRR(g, -21 + i * 11.5, -57, 9, 28, 4.5, D.skin); } g.save(); g.translate(-22, -8); g.rotate(-.9); fillRR(g, -6, -24, 12, 26, 6, D.skinD); fillRR(g, -5, -23, 10, 24, 5, D.skin); g.restore(); g.restore(); };
  softEll(c, 335, GR + 40, 50, 6, .3); person(c, DA, D);
  carSide(c, 636, GR + 134, CS, { frost: 1, lights: 1 }); carLightsGlow(c, 636, GR + 134, CS, prog(lt, .6, .7));
  c.restore();
  breath(c, DA._mouth.x, DA._mouth.y, t, T.s9 + 1.1, 1, .5);
  c.restore();
  c.fillStyle = lg(c, 0, 0, 0, 800, [0, "rgba(10,14,36,.92)"], [.7, "rgba(10,14,36,.7)"], [1, "rgba(10,14,36,0)"]); c.fillRect(0, 0, W, 800);
  const L = IMG.logo, lw = 440, lh = lw * L.height / L.width, ly = 196;
  const kp = prog(lt, .05, .6), ky = (1 - elastic(kp)) * -700, kb = { y: 3 / 518, w: 289 / 1043, h: 289 / 518 };
  c.save(); c.translate(540, ly + lh * (kb.y + kb.h / 2) + ky); c.rotate((1 - eO(kp)) * -1.4); c.drawImage(IMG.key, -lw * kb.w / 2, -lh * kb.h / 2, lw * kb.w, lh * kb.h); c.restore();
  const wk = back(prog(lt, .25, .55)); if (wk > 0) { const wy = ly + lh * (324 / 518), ww = lw * (1039 / 1043), wh = lh * (192 / 518); c.save(); c.translate(540, wy + wh); c.scale(wk, wk); c.drawImage(IMG.word, -ww / 2, -wh, ww, wh); c.restore(); }
  const a1 = eO(prog(lt, .5, .8)); c.save(); c.globalAlpha = a1; softShadow(c, 18, 0, "rgba(0,0,30,1)"); c.font = `800 58px ${FONT}`; txt(c, "Delivery drivers wanted in Leeds", 540, ly + lh + 48 + (1 - a1) * 20, Math.min(58, 58 * 960 / c.measureText("Delivery drivers wanted in Leeds").width), "#fff", 800); noShadow(c); c.restore();
  snow(c, t, 70, 9, .85);
  const py = 1306, pk = back(prog(lt, 1.1, 1.4));
  c.save(); c.translate(540, py); c.scale(pk, pk); softShadow(c, 30, 10, "rgba(1,192,251,.55)"); c.fillStyle = lg(c, 0, -66, 0, 66, [0, tone(C.cyan, .18)], [1, C.cyanD]); rr(c, -258, -66, 516, 132, 66); c.fill(); noShadow(c); txt(c, "Try it free", 0, 2, 68, "#0B2340", 800); c.restore();
  const a2 = eO(prog(lt, 1.35, 1.6));
  c.save(); c.globalAlpha = a2; softShadow(c, 16, 0, "rgba(0,0,20,1)"); txt(c, "Up to 7 working days, then fees apply", 540, py + 112, 38, "#fff", 700); txt(c, "Self employed", 540, py + 158, 33, "#fff", 700); txt(c, "@driverstop.uk", 540, py + 220, 46, "#fff", 800); noShadow(c); c.restore();
  fadeIn(c, t, T.s9, "#0D1430", .2);
}
VIDS.cold = (c, t) => {
  if (t < T.s2) return sc1(c, t);
  if (t < T.s3) return sc2(c, t);
  if (t < T.s4) return sc3(c, t);
  if (t < T.s5) return sc4(c, t);
  if (t < T.sP) return sc5(c, t);
  if (t < T.sD) return scP(c, t);
  if (t < T.s6) return scD(c, t);
  if (t < T.s7) return sc6(c, t);
  if (t < T.s8) return sc7(c, t);
  if (t < T.s9) return sc8(c, t);
  return sc9(c, t);
};

// ---------- reel cover ----------
function icyText(c, s, x, y, size) {
  const oc = document.createElement("canvas"); oc.width = W; oc.height = Math.ceil(size * 1.9); const g = oc.getContext("2d"), by = Math.round(size * 1.2);
  g.font = `800 ${size}px ${FONT}`; g.textAlign = "center"; g.textBaseline = "alphabetic"; g.fillStyle = "#fff"; g.fillText(s, W / 2, by);
  const img = g.getImageData(0, 0, W, oc.height).data, A = (px, py) => img[(py * W + px) * 4 + 3];
  // icicles hanging under the letters
  const R = rng(5);
  for (let px = 0; px < W; px += 16 + Math.floor(R() * 16)) {
    let bot = -1; for (let py = by + 4; py > by - 14; py--) if (A(px, py) > 160) { bot = py; break; }
    if (bot < 0) continue; const len = 14 + R() * size * .2, wd = 5 + R() * 5;
    g.beginPath(); g.moveTo(px - wd, bot - 4); g.lineTo(px + wd, bot - 4); g.lineTo(px + R() * 3, bot + len); g.closePath(); g.fill();
  }
  g.globalCompositeOperation = "source-in";
  g.fillStyle = lg(g, 0, by - size * .8, 0, by + size * .35, [0, "#FFFFFF"], [.45, "#D6F4FF"], [1, "#5CCDF5"]); g.fillRect(0, 0, W, oc.height);
  g.globalCompositeOperation = "source-atop";
  g.fillStyle = "rgba(255,255,255,.55)"; for (let i = 0; i < 900; i++) g.fillRect(R() * W, R() * oc.height, 2 + R() * 3, 2);
  g.fillStyle = "rgba(255,255,255,.35)"; g.fillRect(0, by - size * .62, W, size * .1);
  // snow sitting on top of the letters
  g.globalCompositeOperation = "source-over"; g.fillStyle = "#FFFFFF";
  for (let px = 0; px < W; px += 7) { let top = -1; for (let py = 0; py < by; py++) if (A(px, py) > 160) { top = py; break; } if (top < 0) continue; g.beginPath(); g.arc(px, top + 2, 7 + R() * 5, 0, Math.PI * 2); g.fill(); }
  c.save(); softShadow(c, 34, 10, "rgba(0,10,40,.85)"); c.drawImage(oc, x - W / 2, y - by); noShadow(c); c.restore();
}
VIDS.cover = (c, t) => {
  const Z = 2.4, CX = DX + 140 / Z, CY = GW + 46 - 760 / Z;
  coldSky(c, t, 1920);
  c.save(); cam(c, CX, CY, Z, 540, 960);
  streetWorld(c, t);
  const P = { x: DX, y: GW + 46, s: PS, mouth: "o", open: .5, gx: .9, gy: .25, lid: .3, worry: .9, brow: .25, collar: 1, redNose: 1, headDrop: 4, lean: .02,
    aF: .95, eF: 1.98, aB: .82, eB: 2.12 };
  person(c, P, D); parkedCar(c);
  c.restore();
  breath(c, P._mouth.x, P._mouth.y, t, t - .42, 1, 1.5);
  // shiver marks
  { const hx = P._mouth.x - 60, hy = P._mouth.y + 170; c.save(); c.strokeStyle = "rgba(255,255,255,.9)"; c.lineWidth = 8; c.lineCap = "round"; softShadow(c, 10, 0, "rgba(0,0,30,.6)");
    [[-150, 0], [-170, 70], [-150, 140]].forEach(([dx, dy]) => { c.beginPath(); c.moveTo(hx + dx, hy + dy - 26); c.quadraticCurveTo(hx + dx - 18, hy + dy, hx + dx, hy + dy + 26); c.stroke(); });
    noShadow(c); c.restore(); }
  snow(c, t, 110, 3, 1);
  coldGrade(c, .3); frostEdges(c, 1);
  c.fillStyle = lg(c, 0, 0, 0, 1000, [0, "rgba(10,14,36,.9)"], [.75, "rgba(10,14,36,.55)"], [1, "rgba(10,14,36,0)"]); c.fillRect(0, 0, W, 1000);
  // logo
  const L = IMG.logo, lw = 250, lh = lw * L.height / L.width; c.save(); softShadow(c, 18, 0, "rgba(0,0,30,.8)"); c.drawImage(L, 540 - lw / 2, 250, lw, lh); noShadow(c); c.restore();
  // Mum's text
  const y = 420; c.save(); softShadow(c, 30, 12, "rgba(0,0,0,.45)"); fillRR(c, 60, y, 960, 214, 36, "rgba(255,255,255,.97)"); noShadow(c);
  iconTile(c, 92, y + 30, 80, "mum"); txt(c, "Mum", 196, y + 56, 34, "#111", 800, "left"); txt(c, "now", 984, y + 56, 26, "#8A8F9C", 600, "right");
  c.font = `800 48px ${FONT}`; const l1 = "DANNY. It's freezing in Leeds.", f1 = Math.min(48, 48 * 790 / c.measureText(l1).width);
  txt(c, l1, 196, y + 118, f1, "#111", 800, "left"); txt(c, "Where's your coat?", 196, y + 174, f1, "#111", 800, "left"); c.restore();
  icyText(c, "-1°C", 540, 900, 270);
  // No coat tag at his bare arm
  const ax = P._hF.x + 30, ay = P._hF.y + 110, tx = 790, ty = 1255;
  c.save(); c.strokeStyle = "#fff"; c.lineWidth = 10; c.lineCap = "round"; c.lineJoin = "round"; softShadow(c, 12, 3, "rgba(0,0,20,.5)");
  c.beginPath(); c.moveTo(tx - 190, ty + 10); c.quadraticCurveTo((tx - 190 + ax) / 2 + 10, ty + 70, ax + 20, ay + 6); c.stroke();
  const an = Math.atan2(ay + 6 - (ty + 50), ax + 20 - ((tx - 190 + ax) / 2 + 10)); c.beginPath(); c.moveTo(ax + 20 - 38 * Math.cos(an - .55), ay + 6 - 38 * Math.sin(an - .55)); c.lineTo(ax + 20, ay + 6); c.lineTo(ax + 20 - 38 * Math.cos(an + .55), ay + 6 - 38 * Math.sin(an + .55)); c.stroke();
  noShadow(c); c.restore();
  c.save(); c.translate(tx, ty); c.rotate(-.06); softShadow(c, 24, 8, "rgba(0,0,20,.45)"); fillRR(c, -190, -64, 380, 128, 32, "#fff"); noShadow(c); txt(c, "No coat.", 0, 2, 74, "#10213A", 800); c.restore();
};
