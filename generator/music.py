"""Synthesizes an original, royalty-free background track for the Reels.
Usage: python3 music.py out.wav seconds
"""
import sys, wave
import numpy as np

SR = 44100
BPM = 112
out, secs = sys.argv[1], float(sys.argv[2])
n = int(SR * secs)
t = np.arange(n) / SR
beat = 60 / BPM
mix = np.zeros(n)

def note(m):
    return 440.0 * 2 ** ((m - 69) / 12)

def env(length, a=0.01, r=0.2):
    e = np.ones(length)
    ai, ri = int(a * SR), int(r * SR)
    if ai: e[:ai] = np.linspace(0, 1, ai)
    if ri: e[-ri:] *= np.linspace(1, 0, ri)
    return e

def lowpass(x, k):
    # simple one-pole lowpass
    y = np.empty_like(x); acc = 0.0
    for i in range(len(x)):
        acc += k * (x[i] - acc); y[i] = acc
    return y

# Chords: Am - F - C - G (2 bars each at 4/4)
chords = [[57, 60, 64], [53, 57, 60], [48, 55, 60], [55, 59, 62]]
bar = 4 * beat
pad = np.zeros(n)
for ci in range(int(secs / (2 * bar)) + 2):
    ch = chords[ci % 4]
    s = int(ci * 2 * bar * SR); L = int(2 * bar * SR)
    if s >= n: break
    L = min(L, n - s); tt = np.arange(L) / SR
    seg = np.zeros(L)
    for m in ch:
        for det in (-0.12, 0.12):
            f = note(m) * 2 ** (det / 12)
            seg += 2 * ((tt * f) % 1) - 1  # saw
    pad[s:s + L] += seg * env(L, 0.12, 0.12) / 6
pad = lowpass(pad, 0.035)
mix += pad * 0.55

# Arp pluck (16th notes over chord tones, up an octave)
step = beat / 2
for k in range(int(secs / step)):
    ci = int(k * step / (2 * bar)) % 4
    ch = chords[ci]
    m = ch[[0, 1, 2, 1][k % 4]] + 12
    s = int(k * step * SR); L = int(0.22 * SR)
    if s + L > n: break
    tt = np.arange(L) / SR
    seg = np.sin(2 * np.pi * note(m) * tt) + 0.3 * np.sin(4 * np.pi * note(m) * tt)
    mix[s:s + L] += seg * np.exp(-tt * 14) * 0.16

# Kick on every beat, hat on off-beats, clap on 2 and 4
rng = np.random.default_rng(7)
for k in range(int(secs / beat)):
    s = int(k * beat * SR)
    L = int(0.35 * SR)
    if s + L > n: break
    tt = np.arange(L) / SR
    f = 50 + 90 * np.exp(-tt * 30)
    mix[s:s + L] += np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-tt * 9) * 0.55
    hs = int((k + 0.5) * beat * SR); HL = int(0.05 * SR)
    if hs + HL < n:
        hn = rng.standard_normal(HL); hn = hn - lowpass(hn, 0.3)
        mix[hs:hs + HL] += hn * np.exp(-np.arange(HL) / SR * 80) * 0.08
    if k % 2 == 1:
        CL = int(0.12 * SR)
        cn = rng.standard_normal(CL)
        mix[s:s + CL] += (cn - lowpass(cn, 0.08)) * np.exp(-np.arange(CL) / SR * 30) * 0.12

# Fade in/out, normalize
fi, fo = int(0.6 * SR), int(1.5 * SR)
mix[:fi] *= np.linspace(0, 1, fi)
mix[-fo:] *= np.linspace(1, 0, fo)
mix = np.tanh(mix * 1.2)
mix = mix / np.max(np.abs(mix)) * 0.8
pcm = (mix * 32767).astype(np.int16)
with wave.open(out, 'wb') as w:
    w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR); w.writeframes(pcm.tobytes())
print('ok', out, secs)
