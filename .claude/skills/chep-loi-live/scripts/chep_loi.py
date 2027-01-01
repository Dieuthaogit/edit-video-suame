"""Chep loi video thanh JSON co moc gio tung tu."""
import argparse, json, re, subprocess
from concurrent.futures import ThreadPoolExecutor
import numpy as np
from faster_whisper import WhisperModel

ap = argparse.ArgumentParser()
ap.add_argument("video"); ap.add_argument("--mo-hinh", required=True); ap.add_argument("--ra", required=True)
ap.add_argument("--goi-y", default=""); ap.add_argument("--tu", type=float, default=0); ap.add_argument("--den", type=float)
ap.add_argument("--luong", type=int, default=4)
a = ap.parse_args()
SR = 16000
raw = subprocess.run(["ffmpeg", "-v", "error", "-i", a.video, "-af", "aresample=async=1:first_pts=0",  # tieng vao tre hon hinh thi chen im lang, de moc gio khop video
                      "-ac", "1", "-ar", str(SR), "-f", "s16le", "-"],
                     check=True, capture_output=True).stdout
am = np.frombuffer(raw, np.int16).astype(np.float32) / 32768
den = min(a.den or len(am) / SR, len(am) / SR)
# Chia khoi tai cho im lang de khong cat ngang tu
log = subprocess.run(["ffmpeg", "-i", a.video, "-vn", "-af", "silencedetect=-35dB:0.4", "-f", "null", "-"],
                     capture_output=True, text=True).stderr
lang = [float(x) + .2 for x in re.findall(r"silence_start: ([\d.]+)", log)]
cap = re.findall(r"silence_start: ([\d.]+).*?silence_end: ([\d.]+)", log, re.S)
im = [(float(x) + .3, float(y) - .3) for x, y in cap if float(y) - float(x) >= 1]  # im lang dai: tu nam trong day la may tu che
n = max(1, round((den - a.tu) / 90)); moc = [a.tu]
for i in range(1, n):
    x = a.tu + (den - a.tu) * i / n
    c = min((s for s in lang if moc[-1] + 5 < s < den - 5), key=lambda s: abs(s - x), default=x)
    if c > moc[-1]: moc.append(c)
moc.append(den)
goi_y = "Tư vấn nuôi con bằng sữa mẹ." + (f" {a.goi_y}." if a.goi_y else "")
m = WhisperModel(a.mo_hinh, device="cpu", compute_type="int8", cpu_threads=1, num_workers=a.luong)

def chep(i):
    s, e = moc[i], moc[i + 1]
    seg, _ = m.transcribe(am[int(s * SR):int(e * SR)], language="vi", word_timestamps=True, beam_size=5,
                          condition_on_previous_text=False, initial_prompt=goi_y)
    ra = []
    for x in seg:
        w = [[y.word.strip(), round(y.start + s, 2), round(y.end + s, 2)] for y in x.words]
        w = [y for y in w if not any(p < (y[1] + y[2]) / 2 < q for p, q in im)]
        if w: ra.append(dict(s=w[0][1], e=w[-1][2], t=" ".join(y[0] for y in w), w=w))
    return ra

with ThreadPoolExecutor(a.luong) as p:
    ra = [x for r in p.map(chep, range(len(moc) - 1)) for x in r]
with open(a.ra, "w", encoding="utf-8") as f:
    json.dump(ra, f, ensure_ascii=False)
with open(a.ra.removesuffix(".json") + ".txt", "w", encoding="utf-8") as f:  # ban gon de doc, khong co moc tung tu
    f.writelines(f"[{x['s']:.1f}-{x['e']:.1f}] {x['t']}\n" for x in ra)
print(f"{len(ra)} cau, {a.tu:.0f}-{den:.0f} giay")
for x, y in zip(ra, ra[1:]):
    if y["s"] - x["e"] > 30: print(f"Khoang trong: {x['e']:.0f}-{y['s']:.0f} giay")
