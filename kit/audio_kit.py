"""Sound kit for DriverStop reels: an original light wintry groove (pizzicato, bells, shaker) plus phone, street and door effects.
Import it, call start(total), place sounds with put(), then call finish(path, music_until)."""
import numpy as np
from scipy.signal import butter, sosfilt, fftconvolve
from scipy.io import wavfile
SR = 48000; rs = np.random.RandomState(7)
TOTAL = 20.0; N = int(SR * TOTAL)
music = np.zeros((N, 2)); sfx = np.zeros((N, 2))
def start(total):
    global TOTAL, N, music, sfx
    TOTAL = total; N = int(SR * TOTAL); music = np.zeros((N, 2)); sfx = np.zeros((N, 2))
def tt(d): return np.arange(int(d * SR)) / SR
def filt(x, kind, f, order=2):
    if kind == 'bp': sos = butter(order, [max(20, f[0]), min(SR / 2 - 100, f[1])], 'band', fs=SR, output='sos')
    else: sos = butter(order, min(f, SR / 2 - 100), kind, fs=SR, output='sos')
    return sosfilt(sos, x)
lp = lambda x, f, o=2: filt(x, 'low', f, o); hp = lambda x, f, o=2: filt(x, 'high', f, o); bp = lambda x, a, b, o=2: filt(x, 'bp', (a, b), o)
midi = lambda n: 440 * 2 ** ((n - 69) / 12)
def put(buf, t, sig, g=1.0, pan=0.0):
    buf = {'music': music, 'sfx': sfx}[buf] if isinstance(buf, str) else buf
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
    for b, n in ((0, root - 12), (1, root - 5), (2, root - 12), (2.5, root - 10), (3, root - 5)): put('music', t0 + b * .5, pizz(n, .4), .5, -.15)
    for b in (0, 1.5, 2, 3.5): put('music', t0 + b * .5, pizz(ch[1] + 12, .25), .16, .3); put('music', t0 + b * .5, pizz(ch[2] + 12, .25), .14, .35)
    put('music', t0, pad([n + 12 for n in ch], 2.05, 1500), .12)
    if full:
        for b in (0, 2): put('music', t0 + b * .5, kick(), .55)
        for b in (1, 3): put('music', t0 + b * .5, snap(), .3, .05)
        for s in range(8): put('music', t0 + s * .25, shaker(.9 if s % 2 else .5), .18, .3)
    if light:
        for s in range(4): put('music', t0 + s * .5 + .25, shaker(.5), .12, .3)
    if mel:
        for b, n in MEL[i % 4]: put('music', t0 + b * .5, bell(n, .9), .2, -.2)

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

def dingdong():
    o = np.zeros(int(1.2 * SR))
    for j, n in ((0, 88), (.16, 84)): b = bell(n, 1.0); i = int(j * SR); o[i:i + len(b)] += b
    return o
def step():
    t = tt(.08); return bp(rs.randn(len(t)), 900, 5000) * np.exp(-t / .012) * .8 + np.sin(2 * np.pi * 160 * t) * np.exp(-t / .02) * .5

def printer(d):
    t = tt(d); g = (np.sin(2 * np.pi * 16 * t) > 0).astype(float); return bp(rs.randn(len(t)), 1800, 6000) * g * .6 + np.sin(2 * np.pi * 95 * t) * g * .15
def ring(d):
    t = tt(d); g = ((t % .6) < .4).astype(float); return (np.sin(2 * np.pi * 440 * t) + np.sin(2 * np.pi * 480 * t)) * g * .35 * (np.sin(2 * np.pi * 20 * t) > -.3)
def tick():
    t = tt(.06); return np.sin(2 * np.pi * 1800 * t) * np.exp(-t / .01)

# ---- doors and coats ----
def knock():
    t = tt(.12); return lp(rs.randn(len(t)), 900) * np.exp(-t / .02) * 2.2 + np.sin(2 * np.pi * 140 * t) * np.exp(-t / .03) * .9
def zipper(d):
    t = tt(d); f = 2000 + 4000 * t / d; g = (np.sin(2 * np.pi * 38 * t) > 0).astype(float); return bp(rs.randn(len(t)), 1500, 7000) * g * .7 * np.sin(np.pi * t / d)

def groove(until, full_from, mel_from=1.0):
    i = 0; b0 = 0.0
    while b0 < until - .01:
        full = b0 >= full_from
        bar(b0, i, full=full, light=not full, mel=b0 >= mel_from); b0 += 2; i += 1
    bar(until, 0, full=True)
    fin = until + 2.0
    put('music', fin, kick(), .5)
    for n in [60, 64, 67, 72, 76]: put('music', fin, bell(n + 12, 1.8), .1)
    put('music', fin, pad([48, 55, 60, 64], 2.0, 1500), .3); put('music', fin, pizz(36, .6), .5)
def endcard(E0, d=3.8):
    e_ = lambda x: E0 + x
    put('sfx', E0, whoosh(.35, 400, 3500), .12); put('sfx', e_(.45), clink(), .2); put('sfx', e_(.27), pop(300), .25)
    put('sfx', e_(.56), horn(), .14, .3); put('sfx', e_(.72), horn(.2), .14, .3)
    put('sfx', e_(1.05), pop(640), .22); put('sfx', e_(1.32), pop(800), .16); put('sfx', e_(2.72), bell(96, .6), .12)
    put('sfx', E0, wind(TOTAL - E0), .05)
def finish(path):
    global music
    irt = tt(1.2); ir = [lp(hp(rs.randn(len(irt)) * np.exp(-irt / .3), 300), 7000) for _ in range(2)]
    m = music + np.stack([fftconvolve(music[:, k], ir[k])[:N] for k in range(2)], 1) * .06
    mx = m * .55 + sfx
    fd = np.ones(N); a = int((TOTAL - .25) * SR); fd[a:] = np.linspace(1, 0, N - a)
    mx = np.tanh(mx * fd[:, None] * .8) / .8
    mx = hp(mx.T, 30).T * .62
    print("peak", round(float(np.abs(mx).max()), 3))
    wavfile.write(path, SR, (np.clip(mx, -1, 1) * 32767).astype("int16"))
