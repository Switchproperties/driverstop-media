// New reels go here. See README.md and jan.js for the helpers.

// ---------- fireworks: bursts of dots in screen space ----------
function fireworks(c, u, seed, n, box) {
  const cols = ["#29C5F6", "#FFD36E", "#FF7FB0", "#FFFFFF", "#8CF0FF"];
  c.save(); c.globalCompositeOperation = "lighter";
  for (let i = 0; i < n; i++) {
    const per = 1.6 + (i % 3) * .3, off = (i * .53 + seed * .37) % per;
    let age = (u + off) % per; const cyc = Math.floor((u + off) / per);
    const r1 = Math.sin((i + 1) * 12.9898 + cyc * 78.233 + seed) * 43758.5453, rx = r1 - Math.floor(r1);
    const r2 = Math.sin((i + 1) * 39.346 + cyc * 11.135 + seed) * 24634.6345, ry = r2 - Math.floor(r2);
    const x = box[0] + rx * (box[2] - box[0]), y = box[1] + ry * (box[3] - box[1]);
    if (age > 1.1) continue;
    const k = eO(Math.min(1, age / .7)), R = 70 + 60 * ((i * 7) % 3) / 2, a = Math.max(0, 1 - age / 1.1), col = cols[(i + cyc) % cols.length];
    for (let j = 0; j < 18; j++) {
      const an = j / 18 * Math.PI * 2, rr = R * k, px = x + Math.cos(an) * rr, py = y + Math.sin(an) * rr + age * age * 40;
      c.globalAlpha = a; c.fillStyle = col; c.beginPath(); c.arc(px, py, 6 * (1 - age * .5), 0, Math.PI * 2); c.fill();
      c.globalAlpha = a * .35; c.strokeStyle = col; c.lineWidth = 3; c.beginPath(); c.moveTo(x + Math.cos(an) * rr * .55, y + Math.sin(an) * rr * .55); c.lineTo(px, py); c.stroke();
    }
  }
  c.restore();
}

// ================= New Year's Eve: Danny's plans =================
function nyText(c, u) {
  window.SB_TIME = "18:02";
  phoneScene(c, u, (g, w, h) => chatScreen2(g, w, h, u, [
    { typing: 1, t: -.1, until: .45 },
    { text: "DANNY.", bold: 1, size: 54, t: .45 },
    { text: "It's New Year's Eve.", t: 1.2 },
    { text: "Are you going out tonight?", t: 2.0 },
  ]), { buzz: buzzEnv(u, 0, .6), push: 1 + u * .012, cy: 1400 });
  hookPanel2(c, prog(u, .05, .35), "Leeds drivers", "New Year's Eve", "plans?", 290);
}
function nyStreet(c, u) {
  const look = eIO(prog(u, 1.0, 1.25)), talk = u > 1.3 && u < 2.1;
  const P = { x: DX, y: GW + 46, s: PS, mouth: talk ? (Math.sin(u * 15) > -.2 ? "grin" : "smile") : "smile", open: .4,
    gx: mix(.45, .05, look), gy: mix(.65, 0, look), brow: mix(.3, .8, look), redNose: .6, lid: blinkAt(u, [.5, 2.5]),
    wink: eIO(prog(u, 2.2, 2.3)) * (1 - eIO(prog(u, 2.6, 2.7))),
    aF: mix(.95, .62, look), eF: mix(1.95, 1.5, look), propF: phoneProp, aB: -.1, eB: .3 };
  streetShot(c, u, P, DUC, 1 + u * .012);
  breath(c, P._mouth.x, P._mouth.y, u, .6, 1, .8);
  coldFinish(c, u);
  sticker(c, ["Leeds is", "*ordering in.*"], 540, 330, prog(u, .15, .45), { size: 74 });
  const m = P._mouth, bx = Math.max(420, m.x + 70);
  speechBubble(c, bx, m.y - 170, ["Out?", "Sort of."], back(prog(u, 1.3, 1.55)) * (1 - prog(u, 2.75, 2.9)), clamp(m.x + 10 - bx, -240, 240), { size: 66, tailDx: -20 });
  if (P._mouth) sparkles(c, P._mouth.x + 30, P._mouth.y - 140, u, 2.25, 110, 6);
}
function nyJob(c, u) { window.SB_TIME = "18:41"; window.LS_DATE = "Thursday 31 December"; jobPhone(c, u, 1.3, 5); }
function nyDrive(c, u) { r1Drive(c, u); }
const NYDOOR = { wall: "render", wallCol: "#E4DDD0", door: "composite", doorCol: "#2E4A6B", frame: "#F2F3F5", num: "21", bell: 1 };
function nyDrop(c, u) {
  doorDrop(c, u, NYDOOR, DROPS[3].who, ["Happy New Year!"]);
  fireworks(c, u, 3, 3, [120, 140, 960, 520]);
}
function nyReply(c, u) {
  window.SB_TIME = "19:12";
  phoneScene(c, u, (g, w, h) => chatScreen2(g, w, h, u, [
    { text: "It's New Year's Eve.", t: -9 },
    { text: "Are you going out tonight?", t: -9 },
    { text: "Out working. Back for midnight.", me: 1, t: .15 },
    { typing: 1, t: .75, until: 1.2 },
    { text: "Wear a coat!", t: 1.2 },
    { text: "Already on.", me: 1, t: 2.05 },
  ]), { buzz: buzzEnv(u, 1.2, .45), push: 1.02 + u * .01, cy: 1210 });
}
function nyEnd(c, u) { endDriver(c, u, "Delivery drivers wanted in Leeds", { fx: (g, t) => fireworks(g, t, 7, 4, [80, 90, 1000, 640]) }); }
const NYSEG = [["text", 3.6], ["street", 3.0], ["job", 2.4], ["drive", 1.8], ["drop", 3.0], ["reply", 3.2], ["end", 3.8]];
VIDS.nye = makeReel(NYSEG, { text: nyText, street: nyStreet, job: nyJob, drive: nyDrive, drop: nyDrop, reply: nyReply, end: nyEnd }, { hard: ["end"], pre: () => { window.SHOP = SHOP3; } });
