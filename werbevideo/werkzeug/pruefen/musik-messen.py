#!/usr/bin/env python3
# Ein Musikstück ausmessen, bevor es in werkzeug/ton.mjs eingesetzt wird: Länge, Tempo, Lage des Schlags, Pegel je Takt, Abschnitte, Harmoniefolge.
#   python3 werkzeug/pruefen/musik-messen.py <musik.mp3|wav> [schläge-je-minute]
# Aus den Zahlen folgen die Angaben in MUSIK (ton.mjs): „eins“ ist ein Abschnittsbeginn des Stücks, „aufFilm“ die Filmzeit, die er treffen soll.
# Der Film ist im Takt von 1,875 s geschnitten (128 Schläge je Minute). Ein Stück in anderem Tempo passt nicht auf das Raster.
# Braucht: ffmpeg, numpy.
import sys, subprocess
import numpy as np
datei = sys.argv[1]; sr = 24000
x = np.frombuffer(subprocess.run(['ffmpeg', '-v', 'error', '-i', datei, '-f', 'f32le', '-ar', str(sr), '-ac', '1', '-'], capture_output=True).stdout, dtype=np.float32)
print('Länge %.3f s' % (len(x) / sr))
def ma(x, k): c = np.cumsum(np.insert(x, 0, 0)); return (c[k:] - c[:-k]) / k
hop, win = 48, 96; dt = hop / sr
tief = ma(x, int(sr / 160)); tief = tief - ma(np.r_[tief, np.zeros(int(sr / 40))], int(sr / 40))[:len(tief)]      # etwa 40 bis 160 Hz: die große Trommel
el = np.sqrt(np.array([np.mean(tief[i * hop:i * hop + win * 2] ** 2) for i in range((len(tief) - win * 2) // hop)])); fl = np.maximum(0, np.diff(el))
# Tempo
if len(sys.argv) > 2: bpm = float(sys.argv[2])
else:
    f = fl - fl.mean(); best = None
    for b in np.arange(90, 180.01, 0.05):
        lag = 60 / b / dt; s = sum(np.dot(f[:-int(round(lag * m))], f[int(round(lag * m)):]) / (len(f) - int(round(lag * m))) for m in (1, 2, 4, 8, 16))
        if best is None or s > best[0]: best = (s, b)
    bpm = best[1]
T = 60 / bpm; print('Tempo: %.2f Schläge je Minute (Schlag %.5f s, Takt %.4f s)%s' % (bpm, T, 4 * T, '' if abs(bpm - 128) < 0.1 else '  ⚠ der Film läuft mit 128'))
def falte(sig, t0, t1, periode, faecher):
    a, b = int(t0 / dt), min(int(t1 / dt), len(sig)); tt = np.arange(a, b) * dt; h = np.zeros(faecher); np.add.at(h, ((tt % periode) / periode * faecher).astype(int) % faecher, sig[a:b]); return h
D = len(x) / sr
for a in np.arange(0, D - 20, 40):
    h = falte(fl, a, a + 40, T, 400); hs = np.convolve(np.r_[h, h, h], np.ones(5) / 5, 'same')[400:800]; k = int(np.argmax(hs))
    print('Schlag-Lage %3d–%3d s: %.4f s nach einem Vielfachen des Schlags (Schärfe %.1f)' % (a, a + 40, k / 400 * T, hs.max() / (hs.mean() + 1e-12)))
print('Pegel je Takt in dB (Takt ab 0 gezählt):')
print(' '.join('%d:%.0f' % (k, 20 * np.log10(np.sqrt(np.mean(x[int(k * 4 * T * sr):int((k + 1) * 4 * T * sr)] ** 2)) + 1e-9)) for k in range(int(D / (4 * T)))))
# Abschnitte: wo im Kreis von 32 Schlägen (8 Takte) sitzen die Höhen (Becken)? Dort beginnt meist ein Abschnitt.
hoch = x - np.r_[ma(x, 8), np.zeros(7)]; eh = np.sqrt(np.array([np.mean(hoch[i * hop:i * hop + win] ** 2) for i in range((len(x) - win) // hop)]))
h32 = falte(eh, D * 0.15, D * 0.95, T * 32, 32); k = int(np.argmax(h32))
print('Höhen über 32 Schläge (Fach = Schlag):', ' '.join('%.0f' % (v / h32.max() * 100) for v in h32))
print('→ Abschnitte von 8 Takten beginnen vermutlich auf Schlag %d (mod 32), also bei etwa %.2f s + n · %.3f s (an der Schlag-Lage oben genau ausrichten)' % (k, k * T, 32 * T))
# Harmoniefolge: wie ähnlich sind sich Takte im Abstand von 1 bis 16 Takten?
N = 16384; fr = np.fft.rfftfreq(N, 1 / sr); sel = (fr > 60) & (fr < 2000); pc = (np.round(12 * np.log2(fr[sel] / 440)) % 12).astype(int); C = []
for b in range(int(D * 0.15 / (4 * T)), int(D * 0.95 / (4 * T))):
    seg = x[int(b * 4 * T * sr):int((b + 1) * 4 * T * sr)]; v = np.zeros(12)
    for j in range(0, len(seg) - N, N // 2): np.add.at(v, pc, np.abs(np.fft.rfft(seg[j:j + N] * np.hanning(N)))[sel] ** 2)
    C.append(v / (np.linalg.norm(v) + 1e-12))
C = np.array(C); print('Ähnlichkeit der Takte im Abstand:', ' '.join('%d:%.3f' % (lag, np.mean([np.dot(C[i], C[i + lag]) for i in range(len(C) - lag)])) for lag in range(1, 17)))
print('→ der Abstand mit dem höchsten Wert ist die Länge der Harmoniefolge; nur in Vielfachen davon schneiden.')
