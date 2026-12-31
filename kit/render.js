// node render.js frames <vid> t1,t2,...      -> frames/<vid>_<t>.png
// node render.js scene <vid> <name> <from> <to> -> scenes/<vid>_<name>.mp4
const { chromium } = require("playwright");
const fs = require("fs"), path = require("path"), { spawn } = require("child_process");
const dir = __dirname, [mode, vid, a3, a4, a5] = process.argv.slice(2);
const b64 = f => "data:image/png;base64," + fs.readFileSync(path.join(dir, f)).toString("base64");
const html = `<!doctype html><html><head><meta charset="utf-8"><style>${fs.readFileSync(path.join(dir, "fonts.css"), "utf8")} body{margin:0;background:#000}</style></head>
<body><canvas id="cv" width="1080" height="1920"></canvas>
<script>window.DATA=${JSON.stringify({ key: b64("key.png"), word: b64("word.png"), logo: b64("logo.png") })};</script>
<script>${fs.readFileSync(path.join(dir, "lib.js"), "utf8")}</script>
<script>${fs.readFileSync(path.join(dir, "cold.js"), "utf8")}</script>
<script>${fs.existsSync(path.join(dir, "biz.js")) ? fs.readFileSync(path.join(dir, "biz.js"), "utf8") : ""}</script>
<script>${fs.existsSync(path.join(dir, "short.js")) ? fs.readFileSync(path.join(dir, "short.js"), "utf8") : ""}</script>
<script>${fs.existsSync(path.join(dir, "dont.js")) ? fs.readFileSync(path.join(dir, "dont.js"), "utf8") : ""}</script>
<script>${fs.existsSync(path.join(dir, "pharm.js")) ? fs.readFileSync(path.join(dir, "pharm.js"), "utf8") : ""}</script>
<script>${fs.existsSync(path.join(dir, "jan.js")) ? fs.readFileSync(path.join(dir, "jan.js"), "utf8") : ""}</script>
<script>${fs.existsSync(path.join(dir, "reels.js")) ? fs.readFileSync(path.join(dir, "reels.js"), "utf8") : ""}</script>
<script>
const cv = document.getElementById("cv"), ctx = cv.getContext("2d");
const off = document.createElement("canvas"); off.width = 1080; off.height = 1920; const oc = off.getContext("2d");
window.renderFrame = (vid, t, n, fmt) => {
  const dt = 1 / 30 / 3 / n;
  for (let i = 0; i < n; i++) {
    oc.setTransform(1, 0, 0, 1, 0, 0); oc.globalAlpha = 1; oc.globalCompositeOperation = "source-over"; noShadow(oc);
    VIDS[vid](oc, t + i * dt);
    ctx.globalAlpha = 1 / (i + 1); ctx.drawImage(off, 0, 0);
  }
  ctx.globalAlpha = 1; finish(ctx, t);
  return cv.toDataURL(fmt === "png" ? "image/png" : "image/jpeg", .95);
};
</script></body></html>`;
(async () => {
  const br = await chromium.launch(); const p = await br.newPage({ viewport: { width: 1080, height: 1920 } });
  p.on("pageerror", e => console.log("PAGE ERROR", e.message)); p.on("console", m => { if (m.type() === "error") console.log("CONSOLE", m.text()); });
  await p.setContent(html); await p.evaluate(() => window.ready);
  const save = (f, d) => fs.writeFileSync(f, Buffer.from(d.split(",")[1], "base64"));
  if (mode === "frames") {
    fs.mkdirSync(path.join(dir, "frames"), { recursive: true });
    for (const t of a3.split(",")) save(path.join(dir, "frames", `${vid}_${t}.png`), await p.evaluate(([v, t]) => renderFrame(v, t, 8, "png"), [vid, +t]));
  } else if (mode === "scene") {
    fs.mkdirSync(path.join(dir, "scenes"), { recursive: true });
    const name = a3, f0 = Math.round(+a4 * 30), f1 = Math.round(+a5 * 30), out = path.join(dir, "scenes", `${vid}_${name}.mp4`), tmp = out.replace(".mp4", ".tmp.mp4");
    const ff = spawn("ffmpeg", ["-y", "-loglevel", "error", "-f", "image2pipe", "-framerate", "30", "-c:v", "mjpeg", "-i", "-", "-vf", "scale=1080:1920:flags=lanczos,format=yuv420p", "-c:v", "libx264", "-preset", "slow", "-tune", "animation", "-crf", "14", "-g", "60", "-colorspace", "bt709", "-color_primaries", "bt709", "-color_trc", "bt709", "-pix_fmt", "yuv420p", tmp]);
    const t0 = Date.now();
    for (let f = f0; f < f1; f++) { const d = await p.evaluate(([v, t]) => renderFrame(v, t, 8, "jpg"), [vid, f / 30]); if (!ff.stdin.write(Buffer.from(d.split(",")[1], "base64"))) await new Promise(r => ff.stdin.once("drain", r)); }
    ff.stdin.end(); await new Promise((r, j) => ff.on("close", code => code === 0 ? r() : j(new Error("ffmpeg " + code))));
    fs.renameSync(tmp, out); console.log(name, f1 - f0, "frames", ((Date.now() - t0) / 1000).toFixed(1) + "s");
  }
  await br.close();
})();
