"""Sound for the cold snap reel: an original light wintry groove (pizzicato, bells, shaker) plus phone, cold and street effects."""
import numpy as np
from scipy.signal import butter, sosfilt, fftconvolve
from scipy.io import wavfile
SR = 48000; TOTAL = 34.2; N = int(SR * TOTAL); rs = np.random.RandomState(7)
T = dict(s2=2.8, s3=5.6, s4=8.4, s5=12.0, sP=14.6, sD=18.4, s6=20.0, s7=25.0, s8=28.2, s9=30.4)
music = np.zeros((N, 2)); sfx = np.zeros((N, 2))
def tt(d): return np.arange(int(d * SR)) / SR
def filt(x, kind, f, order=2):
    if kind == 'bp': sos = butter(order, [max(20, f[0]), min(SR / 2 - 100, f[1])], 'band', fs=SR, output='sos')
    else: sos = butter(order, min(f, SR / 2 - 100), kind, fs=SR, output='sos')
    return sosfilt(sos, x)
lp = lambda x, f, o=2: filt(x, 'low', f, o); hp = lambda x, f, o=2: filt(x, 'high', f, o); bp = lambda x, a, b, o=2: filt(x, 'bp', (a, b), o)
midi = lambda n: 440 * 2 ** ((n - 69) / 12)
def put(buf, t, sig, g=1.0, pan=0.0):
    i = int(round(t * SR))
    if i >= N or i < 0: return
    sig = sig[:N - i]; l, r = np.cos((pan + 1) * np.pi / 4), np.sin((pan + 1) * np.pi / 4)
    buf[i:i + len(sig), 0] += sig * g * l * 1.414; buf[i:i + len(sig), 1] += sig * g * r * 1.414
env = lambda t, a, d: np.minimum(1, t / max(a, 1e-4)) * np.exp(-t / d)

# ---------- instruments ----------
def pizz(n, d=.35):
    t = tt(d); f = midi(n); s = sum(np.sin(2 * np.pi * f * k * t) * np.exp(-t * (6 + 5 * k)) / k for k in range(1, 6))
    return s * np.minimum(1, t / .003) * .9
def bell(n, d=1.2):
    t = tt(d); f = midi(n)
    s = np.sin(2 * np.pi * f * t) * np.exp(-t / .5) + .5 * np.sin(2 * np.pi * f * 2.76 * t) * np.exp(-t / .18) + .25 * np.sin(2 * np.pi * f * 5.4 * t) * np.exp(-t / .07)
    return s * np.minimum(1, t / .002) * .6
def celesta(n, d=.6):
    t = tt(d); f = midi(n); return (np.sin(2 * np.pi * f * t) + .3 * np.sin(4 * np.pi * f * t)) * np.exp(-t / .22) * np.minimum(1, t / .002)
def pad(ch, d, cut=1800):
    t = tt(d); s = sum(np.sin(2 * np.pi * midi(n) * t + rs.rand() * 6) + .3 * np.sin(2 * np.pi * midi(n) * 1.003 * t) for n in ch) / len(ch)
    return lp(s, cut) * np.minimum(1, t / .35) * np.minimum(1, (d - t) / .4)
def kick():
    t = tt(.4); return np.sin(2 * np.pi * np.cumsum(45 + 110 * np.exp(-t / .03)) / SR) * np.exp(-t / .16) * 1.0
def snap():
    t = tt(.15); return bp(rs.randn(len(t)), 1200, 6000) * np.exp(-t / .03) * 1.4
def shaker(k=1.0):
    t = tt(.09); return hp(rs.randn(len(t)), 5500) * np.exp(-t / .025) * k
def jingle(d=.3):
    o = np.zeros(int((d + .2) * SR))
    for _ in range(6):
        tq = tt(.12); f = 4000 + rs.rand() * 3000; s = (np.sin(2 * np.pi * f * tq) + .5 * np.sin(2 * np.pi * f * 1.4 * tq)) * np.exp(-tq / .03); i = int(rs.rand() * d * SR); o[i:i + len(s)] += s * .4
    return o + hp(rs.randn(len(o)), 6000) * np.exp(-np.arange(len(o)) / SR / .06) * .4

# ---------- the groove ----------
CH = {"C": [48, 52, 55], "Am": [45, 48, 52], "F": [41, 45, 48], "G": [43, 47, 50], "Dm": [50, 53, 57]}
PROG = ["C", "Am", "F", "G"]
MEL = [[(0, 76), (.5, 79), (1, 77), (1.5, 76), (2.5, 74), (3, 72)], [(0, 72), (.5, 76), (1, 74), (2, 72), (2.5, 69), (3, 71)],
       [(0, 69), (.5, 72), (1, 77), (1.5, 76), (2.5, 74), (3, 72)], [(0, 74), (.5, 71), (1, 74), (1.5, 79), (2.5, 77), (3, 74)]]
def bar(t0, i, full=True, mel=True, light=False):
    nm = PROG[i % 4]; ch = CH[nm]; root = ch[0]
    for b, n in ((0, root - 12), (1, root - 5), (2, root - 12), (2.5, root - 10), (3, root - 5)): put(music, t0 + b * .5, pizz(n, .4), .5, -.15)
    for b in (0, 1.5, 2, 3.5): put(music, t0 + b * .5, pizz(ch[1] + 12, .25), .16, .3); put(music, t0 + b * .5, pizz(ch[2] + 12, .25), .14, .35)
    put(music, t0, pad([n + 12 for n in ch], 2.05, 1500), .12)
    if full:
        for b in (0, 2): put(music, t0 + b * .5, kick(), .55)
        for b in (1, 3): put(music, t0 + b * .5, snap(), .3, .05)
        for s in range(8): put(music, t0 + s * .25, shaker(.9 if s % 2 else .5), .18, .3)
    if light:
        for s in range(4): put(music, t0 + s * .5 + .25, shaker(.5), .12, .3)
    if mel:
        for b, n in MEL[i % 4]: put(music, t0 + b * .5, bell(n, .9), .2, -.2)
# intro over the phone: bells and pizz, no drums
# bars are laid out so the last one ends exactly on the cut to the line
bar(0.2, 0, full=False, light=True)
put(music, 1.8, jingle(.3), .2)
i = 1; b0 = 2.2
while b0 < T['s8'] - .01:
    # drums drop back to a light shaker while Danny stands in the cold, then come in when he heads for the car
    full = not (T['s2'] <= b0 < T['s4'] + 2)
    bar(b0, i, full=full, light=not full, mel=(i % 2 == 1) or b0 > 10); b0 += 2; i += 1
# the line: drums out, a soft pad and two bell notes
put(music, T['s8'], pad([60, 64, 67, 72], 2.2, 2000), .3)
put(music, T['s8'] + .1, bell(79, 1.2), .25); put(music, T['s8'] + .8, bell(76, 1.4), .25)
put(music, T['s8'] + 1.25, pizz(36, .5), .4)
# end card
bar(T['s9'], 0, full=True);
fin = T['s9'] + 2.0
put(music, fin, kick(), .5)
for n in [60, 64, 67, 72, 76]: put(music, fin, bell(n + 12, 1.6), .1)
put(music, fin, pad([48, 55, 60, 64], 1.7, 1500), .3); put(music, fin, pizz(36, .6), .5)
# stop the groove cleanly at the cut to the line
cut = int(T['s8'] * SR); fade = int(.06 * SR); music[cut - fade:cut] *= np.linspace(1, 0, fade)[:, None]
music[cut:cut + int(.02 * SR)] *= 0

# ---------- effects ----------
def vib(d=.22):
    t = tt(d); s = np.sign(np.sin(2 * np.pi * 160 * t)) * .5 + np.sin(2 * np.pi * 80 * t) * .7 + bp(rs.randn(len(t)), 300, 1500) * .3
    return lp(s, 900) * (.6 + .4 * np.sin(2 * np.pi * 36 * t)) * np.minimum(1, t / .01) * np.minimum(1, (d - t) / .02)
def pop(f=700):
    t = tt(.1); return np.sin(2 * np.pi * np.cumsum(f * (1 + 1.5 * np.exp(-t / .01))) / SR) * np.exp(-t / .03)
def msgtone():
    o = np.zeros(int(.6 * SR))
    for j, n in ((0, 84), (.1, 91)): s = celesta(n, .45); i = int(j * SR); o[i:i + len(s)] += s
    return o
def dschime():
    o = np.zeros(int(.9 * SR))
    for j, n in ((0, 79), (.08, 84), (.16, 88)): s = bell(n, .7); i = int(j * SR); o[i:i + len(s)] += s
    return o
def success():
    o = np.zeros(int(.8 * SR))
    for j, n in ((0, 84), (.09, 88), (.18, 91)): s = celesta(n, .5); i = int(j * SR); o[i:i + len(s)] += s
    return o
def tap():
    t = tt(.05); return bp(rs.randn(len(t)), 1500, 6000) * np.exp(-t / .006) + np.sin(2 * np.pi * 220 * t) * np.exp(-t / .012) * .6
def whoosh(d=.3, f0=400, f1=4000):
    t = tt(d); n = rs.randn(len(t)); o = np.zeros(len(t)); seg = 10
    for k in range(seg):
        a, b = int(k * len(t) / seg), int((k + 1) * len(t) / seg); f = f0 + (f1 - f0) * k / seg; o[a:b] = bp(n, f * .6, f * 1.5)[a:b]
    return o * np.sin(np.pi * t / d) ** 2
def wind(d):
    t = tt(d); n = rs.randn(len(t)); g = .6 + .4 * np.sin(2 * np.pi * .3 * t) * np.sin(2 * np.pi * .13 * t + 1)
    return (bp(n, 300, 900) * .6 + bp(n, 1200, 2600) * .2 * g) * g
def sigh():
    t = tt(1.0); n = rs.randn(len(t)); e = np.minimum(1, t / .12) * np.exp(-np.maximum(0, t - .2) / .3)
    return (bp(n, 500, 1400) * .7 + bp(n, 1800, 3200) * .3) * e
def rustle(d=.3):
    t = tt(d); return bp(rs.randn(len(t)), 1500, 6000) * (np.abs(np.sin(2 * np.pi * 14 * t)) ** 2) * np.sin(np.pi * t / d)
def chatter(d=.5):
    o = np.zeros(int(d * SR))
    for k in range(int(d * 22)):
        s = tap() * .7; i = int(k / 22 * SR + rs.rand() * 200); o[i:i + len(s)] += s[:max(0, len(o) - i)]
    return o
def crunch():
    t = tt(.14); return bp(rs.randn(len(t)), 800, 5000) * np.exp(-t / .04) * (1 + .5 * rs.rand(len(t))) * .8 + np.sin(2 * np.pi * 120 * t) * np.exp(-t / .02) * .4
def engine(d, f0=34, f1=40):
    t = tt(d); f = np.linspace(f0, f1, len(t)) + 1.5 * np.sin(2 * np.pi * .7 * t); ph = 2 * np.pi * np.cumsum(f) / SR
    s = lp(np.sign(np.sin(ph)) * .4 + .5 * np.sin(2 * ph) + .3 * np.sin(3 * ph + 1) + .1 * rs.randn(len(t)), 700)
    return s * np.minimum(1, t / .1) * np.minimum(1, (d - t) / .2)
def creak():
    t = tt(.4); f = 480 + 160 * np.sin(2 * np.pi * 3 * t); return bp(np.sign(np.sin(2 * np.pi * np.cumsum(f) / SR)) * .5 + rs.randn(len(t)) * .2, 600, 3200) * np.sin(np.pi * t / .4) * .7
def latch():
    t = tt(.12); return bp(rs.randn(len(t)), 1500, 7000) * np.exp(-t / .012) * .7 + np.sin(2 * np.pi * 900 * t) * np.exp(-t / .02) * .2
def horn(d=.14):
    t = tt(d); s = np.sign(np.sin(2 * np.pi * 415 * t)) * .5 + np.sign(np.sin(2 * np.pi * 523 * t)) * .5
    return lp(s, 2400) * np.minimum(1, t / .008) * np.minimum(1, (d - t) / .02)
def clink():
    t = tt(.5); return (np.sin(2 * np.pi * 2400 * t) * np.exp(-t / .08) + .6 * np.sin(2 * np.pi * 3700 * t) * np.exp(-t / .05)) * .5

# phone, Mum's text
put(sfx, 0.0, vib(), .3); put(sfx, .3, vib(.2), .26)
put(sfx, .43, msgtone(), .2, .1); put(sfx, .45, pop(760), .2); put(sfx, 1.05, pop(900), .2)
# the street: wind all the way through the outdoor scenes
put(sfx, T['s2'], wind(T['s3'] - T['s2']), .1); put(sfx, T['s4'], wind(T['s5'] - T['s4']), .1); put(sfx, T['s6'], wind(T['s7'] - T['s6']), .07)
put(sfx, T['s2'], whoosh(.25, 600, 5000), .1); put(sfx, T['s2'] + .15, pop(640), .22)
put(sfx, T['s2'] + .65, sigh(), .5, .1); put(sfx, T['s2'] + 1.0, pop(560), .2, .2); put(sfx, T['s2'] + 1.15, whoosh(.3, 1500, 6000), .05, .1); put(sfx, T['s2'] + 1.95, pop(420), .14)
# the job
put(sfx, T['s3'], whoosh(.25, 600, 5000), .1); put(sfx, T['s3'] + .1, vib(.25), .22); put(sfx, T['s3'] + .12, dschime(), .22)
put(sfx, T['s3'] + 1.85, tap(), .4); put(sfx, T['s3'] + 1.95, success(), .22)
# collar up, shivering, Mum again, eye roll, off to the car
put(sfx, T['s4'], whoosh(.22, 600, 5000), .08); put(sfx, T['s4'] + .02, rustle(.22), .2, -.1); put(sfx, T['s4'] + .38, rustle(.38), .35, -.1)
put(sfx, T['s4'] + .78, chatter(.75), .2, .1)
put(sfx, T['s4'] + 1.15, msgtone(), .22, .2); put(sfx, T['s4'] + 1.16, pop(820), .16, .2)
put(sfx, T['s4'] + 2.25, sigh()[:int(.6 * SR)], .25, .1)
for k in range(4): put(sfx, T['s4'] + 2.95 + k * .294, crunch(), .22, .1)
put(sfx, T['s5'] - .15, latch(), .18, .3)
# driving to the takeaway, braking to a stop outside
put(sfx, T['s5'], whoosh(.3, 300, 3000), .1); put(sfx, T['s5'], engine(T['sP'] - T['s5'] + .1, 42, 30), .2)
put(sfx, T['s5'], lp(rs.randn(int((T['sP'] - T['s5'] - .4) * SR)), 600) * .9, .08)
put(sfx, T['s5'] + .7, whoosh(.5, 200, 1500), .06, .5); put(sfx, T['s5'] + 1.3, whoosh(.9, 2500, 700), .03, .2)
# the pickup: door bell, warm room, footsteps on tiles, the bag
def dingdong():
    o = np.zeros(int(1.2 * SR))
    for j, n in ((0, 88), (.16, 84)): b = bell(n, 1.0); i = int(j * SR); o[i:i + len(b)] += b
    return o
def step():
    t = tt(.08); return bp(rs.randn(len(t)), 900, 5000) * np.exp(-t / .012) * .8 + np.sin(2 * np.pi * 160 * t) * np.exp(-t / .02) * .5
put(sfx, T['sP'], whoosh(.2, 600, 5000), .08); put(sfx, T['sP'] + .05, dingdong(), .16, -.4); put(sfx, T['sP'], wind(.9), .12, -.5)
put(sfx, T['sP'], lp(rs.randn(int((T['sD'] - T['sP']) * SR)), 300) * 1.4, .05)
for k in range(4): put(sfx, T['sP'] + .1 + k * .3125, step(), .2, -.3 + k * .1)
put(sfx, T['sP'] + 1.15, pop(700), .22, .3); put(sfx, T['sP'] + 1.85, rustle(.3), .3, .1); put(sfx, T['sP'] + 2.05, pop(520), .12, -.1)
for k in range(4): put(sfx, T['sP'] + 2.85 + k * .3125, step(), .2, .1 - k * .15)
put(sfx, T['sP'] + 3.15, dingdong(), .14, -.5); put(sfx, T['sP'] + 3.15, wind(.7), .1, -.5)
# pulling away with the food
put(sfx, T['sD'], whoosh(.25, 600, 5000), .08); put(sfx, T['sD'], engine(T['s6'] - T['sD'] + .1, 30, 46), .22)
put(sfx, T['sD'] + .9, whoosh(.5, 200, 1500), .05, .5)
# the doorstep
put(sfx, T['s6'], whoosh(.2, 600, 5000), .08); put(sfx, T['s6'] + .1, latch(), .3); put(sfx, T['s6'] + .15, creak(), .14, .3)
put(sfx, T['s6'] + .65, pop(700), .22, .3); put(sfx, T['s6'] + 1.28, rustle(.3), .28, .1)
put(sfx, T['s6'] + 2.45, pop(820), .22, -.2); put(sfx, T['s6'] + 4.0, clink(), .1, .3)
put(sfx, T['s6'] + 4.2, lp(vib(.3), 500), .3, -.2); put(sfx, T['s6'] + 4.55, lp(vib(.25), 500), .26, -.2)
# quick cut: Mum's typing again
put(sfx, T['s7'], vib(.24), .34); put(sfx, T['s7'] + .26, vib(.2), .3)
put(sfx, T['s7'] + .7, msgtone(), .2, .1); put(sfx, T['s7'] + .7, pop(760), .2); put(sfx, T['s7'] + 1.2, pop(900), .2)
put(sfx, T['s7'] + 2.05, whoosh(.25, 1500, 6000), .08, .3); put(sfx, T['s7'] + 2.1, pop(1040), .2, .3)
# the line and the end card
put(sfx, T['s8'] + .1, pop(620), .2); put(sfx, T['s8'] + .8, pop(780), .2)
put(sfx, T['s9'], whoosh(.35, 400, 3500), .12); put(sfx, T['s9'] + .5, clink(), .2); put(sfx, T['s9'] + .3, pop(300), .25)
put(sfx, T['s9'] + .62, horn(), .14, .3); put(sfx, T['s9'] + .8, horn(.2), .14, .3)
put(sfx, T['s9'] + 1.15, pop(640), .22)
put(sfx, T['s9'], wind(TOTAL - T['s9']), .05)

# ---------- mix ----------
irt = tt(1.2); ir = [lp(hp(rs.randn(len(irt)) * np.exp(-irt / .3), 300), 7000) for _ in range(2)]
music = music + np.stack([fftconvolve(music[:, k], ir[k])[:N] for k in range(2)], 1) * .06
mix = music * .55 + sfx
fd = np.ones(N); a = int((TOTAL - .25) * SR); fd[a:] = np.linspace(1, 0, N - a)
mix = np.tanh(mix * fd[:, None] * .8) / .8
mix = hp(mix.T, 30).T * .7
print("peak", round(float(np.abs(mix).max()), 3))
wavfile.write("audio.wav", SR, (np.clip(mix, -1, 1) * 32767).astype("int16"))
