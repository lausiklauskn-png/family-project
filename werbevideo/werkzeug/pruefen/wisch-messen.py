#!/usr/bin/env python3
# Lage des Scanner-Balkens im Bild und des Scanner-Tons in der Tonspur der FERTIGEN Datei.
#   python3 werkzeug/pruefen/wisch-messen.py <film.mp4> <ton-mit-scanner.wav> <ton-ohne-scanner.wav>
# Die zwei Tonspuren entstehen so:
#   node geraeusche.mjs && node werkzeug/ton.mjs && cp assets/ton.wav /tmp/mit.wav
#   OHNE_SCAN=1 node geraeusche.mjs && node werkzeug/ton.mjs && cp assets/ton.wav /tmp/ohne.wav     (danach wieder: node geraeusche.mjs && node werkzeug/ton.mjs)
# Bild: im Fenster der Prüfer die Spalte mit dem stärksten Türkis (G minus R), Bild für Bild.
# Ton:  der Scanner-Ton ist der Unterschied der zwei Mischungen; die Tonspur der Datei wird gegen die Mischung verschoben gemessen (Kreuzkorrelation).
# Braucht: ffmpeg, numpy.
import sys, subprocess, wave
import numpy as np
film, mit_p, ohne_p = sys.argv[1], sys.argv[2], sys.argv[3]
BEAT = 60 / 128; B = 15.0                                   # Z.B in index.html; je Prüfer beginnt der Wisch auf Schlag 6 und dauert 1,2 s (js/film.js)
WISCHE = [('Wisch 1 (Sende-Prüfer)', B + 6 * BEAT), ('Wisch 2 (Auslieferungsprüfer)', B + 18 * BEAT)]
X0, X1, Y0, Y1 = 290, 1630, 170, 970                         # das Fenster im Bild bei 1920 × 1080 (index.html: .win, ohne die Titelleiste)
def bilder(t0, t1, b=960, h=540):
    n = int(round((t1 - t0) * 30))
    r = subprocess.run(['ffmpeg', '-v', 'error', '-ss', '%.4f' % t0, '-i', film, '-frames:v', str(n), '-vf', 'scale=%d:%d' % (b, h), '-f', 'rawvideo', '-pix_fmt', 'rgb24', '-'], capture_output=True)
    return np.frombuffer(r.stdout, dtype=np.uint8).reshape(-1, h, b, 3).astype(np.int16)
for name, soll in WISCHE:
    t0 = round((soll - 0.3) * 30) / 30
    zeilen = []
    for i, f in enumerate(bilder(t0, t0 + 2.0)):
        aus = f[Y0 // 2:Y1 // 2, X0 // 2:X1 // 2]
        tuerkis = np.clip(aus[:, :, 1] - aus[:, :, 0], 0, 255).mean(axis=0)
        k = int(np.argmax(tuerkis)); zeilen.append((t0 + i / 30, k, float(tuerkis[k])))
    gr = max(z[2] for z in zeilen); da = [z for z in zeilen if z[2] > gr * 0.5]
    sprung = max(((da[i + 1][1] - da[i][1]), (da[i][0] + da[i + 1][0]) / 2) for i in range(len(da) - 1))
    print('%s, Bild: Balken zu sehen von %.3f bis %.3f s (Bilder %d bis %d) · am schnellsten bei %.3f s · Soll %.4f bis %.4f s' % (name, da[0][0], da[-1][0], round(da[0][0] * 30), round(da[-1][0] * 30), sprung[1], soll, soll + 1.2))
def lies(p):
    w = wave.open(p); n = w.getnframes(); d = np.frombuffer(w.readframes(n), dtype=np.int16).reshape(-1, 2).astype(np.float32) / 32768; return d.mean(1), w.getframerate()
mit, sr = lies(mit_p); ohne, _ = lies(ohne_p)
x = np.frombuffer(subprocess.run(['ffmpeg', '-v', 'error', '-i', film, '-vn', '-f', 'f32le', '-ar', str(sr), '-ac', '1', '-'], capture_output=True).stdout, dtype=np.float32)
A, L, M = int(30 * sr), int(20 * sr), int(0.05 * sr); ref = mit[A:A + L]; best = None
for lag in range(-M, M + 1):
    seg = x[A + lag:A + lag + L]; c = float(np.dot(ref, seg) / (np.linalg.norm(ref) * np.linalg.norm(seg) + 1e-12))
    if best is None or c > best[0]: best = (c, lag)
lag = best[1] / sr
print('Tonspur der Datei gegen die Mischung: %+.2f ms (Übereinstimmung %.4f)' % (lag * 1000, best[0]))
d = mit - ohne; k = int(sr * 0.005); env = np.sqrt(np.convolve(d ** 2, np.ones(k) / k, 'same'))
print('Unterschied der zwei Mischungen außerhalb der Wische (0 bis %.1f s): %.5f' % (WISCHE[0][1] - 1, float(np.abs(d[:int((WISCHE[0][1] - 1) * sr)]).max())))
for name, soll in WISCHE:
    a, b = int((soll - 0.8) * sr), int((soll + 2.2) * sr); e = env[a:b]; pk = e.max(); t0 = soll - 0.8
    i50 = np.argmax(e > pk * 0.5); j50 = len(e) - 1 - np.argmax(e[::-1] > pk * 0.5); j5 = len(e) - 1 - np.argmax(e[::-1] > pk * 0.05); nz = np.nonzero(np.abs(d[a:b]) > 1e-4)[0]
    print('%s, Ton in der Datei: beginnt %.3f s · über der Hälfte seiner Spitze %.3f bis %.3f s · am lautesten %.3f s (Balken am schnellsten %.4f s) · unter 5 %% ab %.3f s' % (
        name, t0 + nz[0] / sr + lag, t0 + i50 / sr + lag, t0 + j50 / sr + lag, t0 + np.argmax(e) / sr + lag, soll + 0.6, t0 + j5 / sr + lag))
