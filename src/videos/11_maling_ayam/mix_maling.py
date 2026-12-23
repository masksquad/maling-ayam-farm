#!/usr/bin/env python3
"""Maling Ayam mix: VO Andra (Linda) hard-paused dgn 7 gap meme SFX + bed malam
ducked + SFX synth (kentongan, boing, snore, notif, sting, fanfare) + earshot
scratch/gasp/wah. Tulis public/11_maling_ayam/{voice,mix}.wav + timeline.ts
(word times digeser gap). Verifikasi VO peak di tiap gap == 0."""
import subprocess, os, json, math
import numpy as np

SR = 44100
HERE = os.path.dirname(os.path.abspath(__file__))
CODE = os.path.abspath(os.path.join(HERE, '..', '..', '..'))
OUT = os.path.join(CODE, 'public', '11_maling_ayam')
VO_MP3 = os.path.expanduser('~/workspace/side-chats/01e40641-1814-4a14-b84f-dccefab101d2/shared/ElevenLabs_2026-12-23T03_40_06_Andra_-_Neutral_and_Diplomatic_pvc_s50_sim75_v4_0_dcpa.mp3')
SFX_DIR = os.path.expanduser('~/workspace/shorts/kontrakan-kosong/sfx')
os.makedirs(OUT, exist_ok=True)

# gaps: (raw_cut, dur, label) di batas frasa VO
GAPS = [(5.72, 0.70, 'scratch'), (9.97, 0.70, 'ngakak'), (14.96, 0.60, 'notif'),
        (19.12, 0.70, 'sting'), (26.02, 0.85, 'boing'), (30.43, 0.75, 'gasp'),
        (34.56, 0.65, 'fanfare')]
TAIL = 0.95

def decode(path, sr=SR):
    raw = subprocess.run(['ffmpeg', '-v', 'error', '-i', path, '-ac', '1', '-ar', str(sr),
                          '-f', 'f32le', '-'], capture_output=True, check=True).stdout
    return np.frombuffer(raw, dtype=np.float32).copy()

vo = decode(VO_MP3)
vo_dur = len(vo) / SR
TOTAL = vo_dur + sum(d for _, d, _ in GAPS) + TAIL
print(f'VO raw {vo_dur:.3f}s peak {np.abs(vo).max():.3f} TOTAL {TOTAL:.2f}s')

parts, prev, gap_spans, offset = [], 0, [], 0.0
for cut, dur, label in GAPS:
    i = int(cut * SR)
    parts.append(vo[prev:i]); parts.append(np.zeros(int(dur * SR), dtype=np.float32))
    gap_spans.append((label, cut + offset, cut + offset + dur)); offset += dur; prev = i
parts.append(vo[prev:])
gapped = np.concatenate(parts)
n = int(TOTAL * SR)
voice = np.zeros(n, dtype=np.float32); voice[:min(n, len(gapped))] = gapped[:n]
for label, a, b in gap_spans:
    seg = voice[int(a * SR):int(b * SR)]
    print(f'gap {label}: {a:.2f}-{b:.2f}s VO peak inside = {np.abs(seg).max() if len(seg) else 0:.6f}')

def write_wav(path, x):
    subprocess.run(['ffmpeg', '-y', '-v', 'error', '-f', 'f32le', '-ar', str(SR), '-ac', '1',
                    '-i', '-', '-c:a', 'pcm_s16le', path],
                   input=np.clip(x, -1, 1).astype(np.float32).tobytes(), check=True)
write_wav(os.path.join(OUT, 'voice.wav'), voice)

def shift(t):
    return t + sum(d for c, d, _ in GAPS if t >= c)

# ---- timeline.ts dari words-raw.json (silence-align) ----
words = json.load(open(os.path.join(HERE, 'words-raw.json')))
W = []
for i, w in enumerate(words):
    e = words[i + 1]['s'] if i + 1 < len(words) else vo_dur - 0.15
    W.append((w['w'], round(shift(w['s']), 3), round(shift(min(e, w['e'] + 0.25)), 3)))
# shot starts = kata pertama tiap beat (raw) -> shifted
SHOT_RAW = {'s1': 0.0, 's2': 5.97, 's3': 10.29, 's4': 15.21, 's5': 19.40, 's6': 26.30, 's7': 30.68, 's8': 34.87}
SHOT_REAL = {k: round(shift(v), 3) for k, v in SHOT_RAW.items()}
SHOT_START = {k: int(round(v * 30)) for k, v in SHOT_REAL.items()}
END_REAL = round(TOTAL - 0.15, 2); VOICE_END = round(TOTAL, 2)
tl = f"""// Maling Ayam Jaga Ronda 7 Malam timeline — VO Andra Linda 40.99dtk (silence-align
// words-raw.json) + 7 meme-SFX gaps INSERTED (hard-pause): {', '.join(f'{l} {c}+{d}' for c, d, l in GAPS)} (raw VO times).
// Identity warp. CAPS = 1 word each (Sunpeb captions, tanpa tanda baca di engine).
export const FPS = 30;
export const OLD_TOTAL = {int(round(VOICE_END * 30))};
export const WORDS: [string, number, number][] = {json.dumps(W)};
export const CAPS: [number, number][] = {json.dumps([[i, i] for i in range(len(W))])};
export const SHOT_START: Record<string, number> = {json.dumps(SHOT_START)};
export const SHOT_REAL: Record<string, number> = {json.dumps(SHOT_REAL)};
export const WORDS_REAL = WORDS;
export const END_REAL = {END_REAL};
export const VOICE_END = {VOICE_END};
export const WARP: [number, number][] = [[0, 0], [{VOICE_END}, {VOICE_END}]];
export const warp = (t: number) => t;
"""
open(os.path.join(HERE, 'timeline.ts'), 'w').write(tl)
print('timeline.ts', SHOT_REAL, 'END', END_REAL)

# ---- bed malam + duck ----
t = np.arange(n) / SR
chords = [(220.0, 261.63, 329.63), (174.61, 220.0, 261.63), (130.81, 164.81, 196.0), (196.0, 246.94, 293.66)]
bar = 2.4; bed = np.zeros(n)
for i, ch in enumerate(chords * 10):
    a, b = int(i * bar * SR), min(n, int((i + 1) * bar * SR))
    if a >= n: break
    tt = t[a:b] - i * bar; env = np.minimum(1, tt / 0.3) * np.minimum(1, (bar - tt) / 0.5)
    for fq in ch:
        bed[a:b] += 0.04 * env * (np.sin(2 * np.pi * fq * tt) + 0.35 * np.sin(2 * np.pi * fq * 2 * tt))
    for j, fq in enumerate(ch):
        s0 = int((i * bar + j * 0.6) * SR)
        if s0 >= n: break
        m = min(n - s0, int(0.5 * SR)); pt = np.arange(m) / SR
        bed[s0:s0 + m] += 0.05 * np.exp(-pt * 6) * np.sin(2 * np.pi * fq * 2 * pt)
rng = np.random.default_rng(11)
cricket = np.zeros(n)
for start in np.arange(0.3, TOTAL - 0.2, 0.47):
    i0 = int(start * SR); m = int(0.09 * SR); pt = np.arange(m) / SR
    cricket[i0:i0 + m] += 0.010 * np.sin(2 * np.pi * 4300 * pt) * np.sin(np.pi * pt / 0.09) ** 2
bed += cricket
blk = 2048
env = np.abs(voice[: (n // blk) * blk]).reshape(-1, blk).max(axis=1); env = np.repeat(env, blk)
if len(env) < n: env = np.pad(env, (0, n - len(env)))
env_s = np.convolve(env, np.ones(4410) / 4410, mode='same')
bed *= 1.0 - 0.78 * np.minimum(1, env_s * 2.2)
for label, a, b in gap_spans: bed[int(a * SR):int(b * SR)] *= 0.3

mix = voice.astype(np.float64) + bed
def place(x, at, gain):
    i = int(at * SR); m = min(len(x), n - i)
    if m > 0: mix[i:i + m] += gain * x[:m].astype(np.float64)
def norm(x, peak=0.95):
    p = np.abs(x).max(); return x * (peak / p) if p > 0 else x
spans = {l: (a, b) for l, a, b in gap_spans}

def tone(f0, f1, dur, decay=6, harm=0.3):
    m = int(dur * SR); pt = np.arange(m) / SR
    f = f0 + (f1 - f0) * pt / dur; ph = 2 * np.pi * np.cumsum(f) / SR
    return (np.sin(ph) + harm * np.sin(2 * ph)) * np.exp(-pt * decay)
def kentongan():
    out = np.zeros(int(0.55 * SR))
    for k, at in enumerate([0, 0.16, 0.32]):
        m = int(0.16 * SR); pt = np.arange(m) / SR
        tok = (np.sin(2 * np.pi * 820 * pt) * np.exp(-pt * 55) + 0.6 * np.sin(2 * np.pi * 1240 * pt) * np.exp(-pt * 70)
               + 0.4 * rng.standard_normal(m) * np.exp(-pt * 90))
        i = int(at * SR); out[i:i + m] += tok * (1.0 - k * 0.12)
    return norm(out)
def boing():
    m = int(0.7 * SR); pt = np.arange(m) / SR
    f = 90 + 260 * np.exp(-pt * 7) * (1 + 0.35 * np.sin(2 * np.pi * 13 * pt))
    return norm(np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-pt * 4.5))
def snore():
    m = int(0.9 * SR); pt = np.arange(m) / SR
    buzz = (np.mod(np.cumsum(58 + 22 * np.sin(np.pi * pt / 0.9)) / SR, 1) < 0.3).astype(float)
    return norm(buzz * np.sin(np.pi * pt / 0.9) ** 2 * 0.8)
def laugh():
    out = np.zeros(int(0.65 * SR))
    for k in range(5):
        m = int(0.09 * SR); pt = np.arange(m) / SR
        ha = np.sin(2 * np.pi * (520 - k * 35) * pt) * np.exp(-pt * 26) * (0.7 + 0.3 * np.sin(2 * np.pi * 31 * pt))
        i = int(k * 0.115 * SR); out[i:i + m] += ha
    return norm(out)
def fanfare():
    out = np.zeros(int(0.62 * SR))
    for k, fq in enumerate([523.25, 659.25, 783.99]):
        m = int(0.34 * SR); pt = np.arange(m) / SR
        note = sum(np.sin(2 * np.pi * fq * h * pt) / h ** 1.4 for h in (1, 2, 3)) * np.minimum(1, pt / 0.03) * np.exp(-pt * 5)
        i = int(k * 0.14 * SR); out[i:i + m] += note
    return norm(out)

place(norm(decode(os.path.join(SFX_DIR, 'scratch.wav'))), spans['scratch'][0] + 0.02, 1.0)
place(laugh(), spans['ngakak'][0] + 0.03, 0.95)
place(norm(tone(1318, 1318, 0.14, 14)), spans['notif'][0] + 0.05, 0.8)
place(norm(tone(1760, 1760, 0.2, 12)), spans['notif'][0] + 0.18, 0.8)
for j, fq in enumerate((146.83, 110.0, 98.0)):
    place(norm(tone(fq, fq, 0.34, 5, 0.5)), spans['sting'][0] + 0.03 + j * 0.16, 0.95)
place(boing(), spans['boing'][0] + 0.03, 1.0)
place(norm(decode(os.path.join(SFX_DIR, 'wah.wav'))), spans['boing'][0] + 0.35, 0.85)
place(norm(decode(os.path.join(SFX_DIR, 'gasp.wav'))), spans['gasp'][0] + 0.02, 1.0)
place(fanfare(), spans['fanfare'][0] + 0.03, 0.9)
# SFX aksi di bawah VO (ducked bed, hit jelas): senter hook, snore tidur, congkel, kentongan, ending
place(norm(tone(1900, 700, 0.22, 10)), shift(1.85), 0.45)          # ayam kabur squeak-ish
place(snore(), shift(11.15), 0.55); place(snore(), shift(12.15), 0.5)  # malam1 ngorok
place(norm(tone(2400, 2400, 0.1, 18)), shift(13.95), 0.4)          # notif HP
place(kentongan(), shift(20.35), 0.95)                              # mukul kentongan (kata kentongan)
place(kentongan(), shift(21.55), 0.8)                               # teriak maling
place(fanfare(), shift(39.6), 0.75)                                 # naik jabatan satpam

peak = np.abs(mix).max()
if peak > 0.98: mix *= 0.98 / peak
write_wav(os.path.join(OUT, 'mix.wav'), mix.astype(np.float32))
print(f'mix {TOTAL:.2f}s peak {np.abs(mix).max():.3f} -> {OUT}/mix.wav')
print(json.dumps({'gaps': gap_spans, 'shot_real': SHOT_REAL}))
