# DriverStop reel kit

The cartoon world used for DriverStop UK's Instagram reels: Danny, his Mum, Leeds terraces, takeaways, doorsteps, phones and end cards. Everything is drawn in code on a 1080x1920 canvas, so new reels match the old ones exactly.

## Files
- `lib.js` people rig, cars, houses, stickers, speech bubbles, phone frame
- `cold.js` street, chat screens, lock screen, drive scene, takeaway front, cold snap reel (`VIDS.cold`)
- `biz.js`, `short.js`, `dont.js`, `pharm.js` earlier reels and their sets (pharmacy, shop interiors, four doorstep styles in `DROPS`)
- `jan.js` January reels (`VIDS.resol`, `VIDS.tea`) and the shared helpers new reels should use: `makeReel` (segments with dissolves), `hookPanel2` (audience label), `checklist`, `jobBanner` (plain "New job nearby" notification, no buttons), `jobPhone`, `clockTag`, `doorDrop`, `endDriver` (driver end card)
- `reels.js` put new reels here (loaded last)
- `render.js` renderer: `node render.js frames <vid> 1.2,3.4` (stills to `frames/`), `node render.js scene <vid> <name> <from> <to>` (MP4 to `scenes/`)
- `render_reel.sh <vid> <seconds>` renders a whole reel in 4 chunks, 2 at a time
- `audio_kit.py` original groove and sound effects; `audio_jan.py` shows how to place sounds for a reel
- `mux_reel.py <vid> <audio.wav> <out.mp4>` joins the chunks, adds sound at -14 LUFS

## Setup in a fresh session
```
npm i -g playwright && npx playwright install --with-deps chromium   # if playwright is missing
pip install numpy scipy pillow --break-system-packages               # if missing
export NODE_PATH=$(npm root -g)
```

## Making a reel
1. Write the scenes in `reels.js` with `makeReel([[name, seconds], ...], {name: fn})`. Each scene function gets its own local time `u`. Guard against negative `u` (the dissolve draws the next scene 0.2s early).
2. Draw stills at the busiest moments and look at them before the full render.
3. `bash render_reel.sh <vid> <seconds>`, write the sound script, then `python3 mux_reel.py <vid> audio_<vid>.wav ../posts/YYYY-MM-DD/<name>.mp4`.

## House rules for reels
- 20 to 25 seconds, calm pace with time for each beat. Hook and audience label ("Leeds drivers", "Leeds takeaways") in the first 3 seconds.
- Danny is the same character every time (cap, hi vis vest, stubble). Other people must not look like him.
- No app screens. The only phone UI is Mum's chat and the plain DriverStop notification banner.
- Motor vehicles only, no bikes or people delivering on foot.
- Driver end card: "Download DriverStop free", "Car, van, motorbike or moped", "Self employed. 30 days free, then fees apply."
- Business wording: "30 days free, then £10.99 a month. Cancel any time."
- Pay, if mentioned: "minimum wage plus a mileage bonus". Never a mileage rate or earnings figure.
