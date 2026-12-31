"""Tron nhac nen va tieng hieu ung vao clip da dung.
python them_am_thanh.py clip-dong.mp4 --tieng tieng.json --ra clip-nhac.mp4"""
import argparse, json, os, subprocess, sys, tempfile
import numpy as np
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import amthanh as A

LOAI = {"bup": A.bup, "vut": A.vut, "ting": A.ting, "nhan": A.nhan_, "lap_lanh": A.lap_lanh, "soat": A.soat, "xi": A.xi,
        "cach": A.cach, "um": A.um, "truot_xuong": A.truot_xuong, "giat": A.giat, "chim": A.chim}
ap = argparse.ArgumentParser()
ap.add_argument("clip"); ap.add_argument("--tieng", required=True); ap.add_argument("--ra", required=True)
ap.add_argument("--moc", help="mac dinh: <clip>.moc.json do dung_clip.py ghi ra")
a = ap.parse_args()
if os.path.abspath(a.clip) == os.path.abspath(a.ra): raise SystemExit("--ra phai khac tep vao")
M = json.load(open(a.moc or os.path.splitext(a.clip)[0] + ".moc.json"))
C = json.load(open(a.tieng, encoding="utf-8"))
T, E = M["tong"], M["noi"]

ds = []
for x in C.get("tieng", []):
    if x["loai"] not in LOAI: raise SystemExit(f"Khong co loai tieng '{x['loai']}'. Co: {', '.join(LOAI)}")
    if not 0 <= x["luc"] < T: raise SystemExit(f"Tieng {x['loai']} o giay {x['luc']} nam ngoai clip ({T:.1f} giay)")
    y = LOAI[x["loai"]](*x.get("so", []))
    ds.append((x["luc"], y[::-1] if x.get("nguoc") else y, x.get("to", .35), x.get("lech", 0)))

B = np.zeros((2, int(T * A.R)))
for t, y, g, p in ds: A.cong(B, y, t, g, p)
for x, y in M["canh"]:  # vao canh, ra canh
    A.cong(B, A.vut(), x - .12, .30); A.cong(B, A.vut()[::-1], y - .34, C.get("vut_ra", .16))
for x in M["nhan"]:  # chu nhan manh: tieng ting nhe, bo qua khi gan do da co tieng khac
    if all(abs(x - t) > .3 for t, *_ in ds): A.cong(B, A.ting(86 + C.get("giong", 0)), x, .13)
if M["dong_the"]:
    A.cong(B, A.lap_lanh(), E + .04, .34)
    for i in range(M["dong_the"]): A.cong(B, A.bup(), E + .4 + i * .28, .22)
B = A.vang(B, .9, .10); B *= min(1, .9 / max(np.abs(B).max(), 1e-9))
N = A.nhac(T, C.get("nhip", 84), C.get("giong", 0), C.get("vong", 0)); N /= np.abs(N).max() * 1.25

with tempfile.TemporaryDirectory() as tam:
    n, s = os.path.join(tam, "n.wav"), os.path.join(tam, "s.wav"); A.ghi(n, N); A.ghi(s, B)
    subprocess.run(["ffmpeg", "-v", "error", "-y", "-i", a.clip, "-i", n, "-i", s, "-filter_complex",
        f"[0:a]asplit=2[v][k];[1:a]volume={C.get('nhac', .45)}[m];"
        "[m][k]sidechaincompress=threshold=0.03:ratio=3:attack=60:release=500[md];"  # nhac tu nho lai khi co tieng noi
        f"[2:a]volume={C.get('hieu_ung', .45)}[s];[v][md][s]amix=inputs=3:normalize=0,alimiter=limit=0.79:level=0,aresample=48000[a]",
        "-map", "0:v", "-map", "[a]", "-c:v", "copy", "-c:a", "aac", "-b:a", "192k", "-movflags", "+faststart", a.ra], check=True)
print(f"{a.ra}: {T:.1f} giay, {len(ds)} tieng dat tay, {len(M['nhan'])} chu nhan manh, {os.path.getsize(a.ra) / 1e6:.1f} MB")
