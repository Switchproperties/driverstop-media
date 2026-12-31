"""Sound for the January Danny reels. python3 audio_jan.py resol|tea"""
import sys
import numpy as np
import audio_kit as k
from audio_kit import put, pop, vib, msgtone, dschime, tap, whoosh, wind, sigh, rustle, crunch, engine, creak, latch, dingdong, step, knock, zipper, bell, celesta, tick
reel = sys.argv[1]
rs = k.rs
def send(t): put('sfx', t, whoosh(.25, 1500, 6000), .08, .2); put('sfx', t + .03, pop(1040), .2, .2)
def recv(t): put('sfx', t, vib(.35), .2, .1); put('sfx', t + .02, msgtone(), .2, .1)
def walk(t0, n, rate=.3):
    for i in range(n): put('sfx', t0 + i * rate, crunch(), .12, -.1 + .05 * i)
def doorstep(P0, cheers_at):
    put('sfx', P0, whoosh(.2, 600, 5000), .08); put('sfx', P0, wind(3.0), .07)
    put('sfx', P0 + .08, dingdong(), .16, .3); put('sfx', P0 + .2, latch(), .3, .3); put('sfx', P0 + .25, creak(), .12, .3)
    put('sfx', P0 + 1.0, rustle(.35), .3, .1); put('sfx', cheers_at, pop(760), .22, .3)
def jobshot(J0, tap_at):
    put('sfx', J0 + .1, vib(.45), .22); put('sfx', J0 + .15, dschime(), .2); put('sfx', J0 + tap_at, tap(), .4); put('sfx', J0 + tap_at + .04, pop(900), .14)
def drive(D0, d):
    put('sfx', D0, engine(d, 36, 52), .35, -.2); put('sfx', D0 + .1, whoosh(d * .8, 300, 2500), .08)

if reel == 'resol':
    S = dict(list=0.0, read=4.2, job=7.2, coat=9.8, drive=12.4, drop=14.4, reply=17.4, end=20.8); TOTAL = 24.6
    k.start(TOTAL); k.groove(S['end'], full_from=4.0)
    L0 = S['list']; put('sfx', L0, vib(.5), .22); put('sfx', L0 + .05, pop(520), .2)
    for t in (.45, 1.15): recv(L0 + t)
    for t in (1.95, 2.55, 3.15): put('sfx', L0 + t, pop(700 + 60 * t), .18)
    R0 = S['read']; put('sfx', R0, wind(3.0), .08); put('sfx', R0 + .6, sigh(), .22, -.1); put('sfx', R0 + .15, pop(600), .16); put('sfx', R0 + 1.62, pop(820), .22)
    jobshot(S['job'], 1.45)
    C0 = S['coat']; put('sfx', C0, wind(2.6), .07); put('sfx', C0 + .38, whoosh(.4, 300, 4000), .14); put('sfx', C0 + .5, zipper(.35), .3)
    put('sfx', C0 + .97, celesta(91, .5), .22); put('sfx', C0 + 1.0, bell(96, .6), .12); walk(C0 + 1.75, 3)
    drive(S['drive'], 2.0)
    doorstep(S['drop'], S['drop'] + 1.5); put('sfx', S['drop'] + 2.07, celesta(91, .5), .22); put('sfx', S['drop'] + 2.1, bell(96, .6), .12)
    Y0 = S['reply']; send(Y0 + .15); recv(Y0 + 1.25); send(Y0 + 2.15)
    k.endcard(S['end'])
    k.finish('audio_resol.wav')
elif reel == 'tea':
    S = dict(text=0.0, street=3.6, job=6.6, drive=9.0, drop=10.8, mum=13.8, end=17.6); TOTAL = 21.4
    k.start(TOTAL); k.groove(S['end'], full_from=3.4)
    T0 = S['text']; put('sfx', T0, vib(.5), .22); put('sfx', T0 + .05, pop(520), .2)
    for t in (.45, 1.25, 2.1): recv(T0 + t)
    S0 = S['street']; put('sfx', S0, wind(3.0), .08); put('sfx', S0 + .05, tick(), .2); put('sfx', S0 + .1, pop(640), .16)
    put('sfx', S0 + .15, vib(.45), .2, .1); put('sfx', S0 + 1.5, pop(760), .2); put('sfx', S0 + 1.58, pop(880), .18)
    jobshot(S['job'], 1.3)
    drive(S['drive'], 1.8)
    doorstep(S['drop'], S['drop'] + 1.5); put('sfx', S['drop'] + .05, tick(), .2)
    M0 = S['mum']; put('sfx', M0, whoosh(.2, 600, 5000), .08); put('sfx', M0, wind(3.8), .07); put('sfx', M0 + .05, tick(), .2)
    for i in range(3): put('sfx', M0 + .12 + i * .17, knock(), .4, .3)
    put('sfx', M0 + .7, latch(), .3, .3); put('sfx', M0 + .75, creak(), .14, .3); put('sfx', M0 + 1.1, pop(760), .22, .3); put('sfx', M0 + 2.2, pop(880), .22, .3)
    put('sfx', M0 + 2.58, bell(96, .8), .2); put('sfx', M0 + 2.6, bell(103, .6), .12)
    k.endcard(S['end'])
    k.finish('audio_tea.wav')
elif reel == 'nye':
    S = dict(text=0.0, street=3.6, job=6.6, drive=9.0, drop=10.8, reply=13.8, end=17.0); TOTAL = 20.8
    k.start(TOTAL); k.groove(S['end'], full_from=3.4)
    T0 = S['text']; put('sfx', T0, vib(.5), .22); put('sfx', T0 + .05, pop(520), .2)
    for t in (.45, 1.2, 2.0): recv(T0 + t)
    S0 = S['street']; put('sfx', S0, wind(3.0), .08); put('sfx', S0 + .15, pop(640), .18); put('sfx', S0 + 1.3, pop(820), .22)
    put('sfx', S0 + 2.25, bell(96, .8), .18); put('sfx', S0 + 2.27, bell(103, .6), .1)
    jobshot(S['job'], 1.3)
    drive(S['drive'], 1.8)
    doorstep(S['drop'], S['drop'] + 1.5)
    for t in (.3, 1.1, 1.9, 2.6): put('sfx', S['drop'] + t, whoosh(.3, 2000, 8000), .05, .3); put('sfx', S['drop'] + t + .3, crunch(), .1, .3)
    Y0 = S['reply']; send(Y0 + .15); recv(Y0 + 1.2); send(Y0 + 2.05)
    k.endcard(S['end'])
    for t in (.2, .9, 1.6, 2.4, 3.1): put('sfx', S['end'] + t, whoosh(.3, 2000, 8000), .05, -.3 + .15 * t); put('sfx', S['end'] + t + .32, crunch(), .1)
    k.finish('audio_nye.wav')
