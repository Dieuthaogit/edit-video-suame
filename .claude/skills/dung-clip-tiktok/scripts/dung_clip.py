"""Dung clip doc 1080x1920 tu video live theo tep cau hinh JSON."""
import argparse, difflib, json, os, subprocess, tempfile
from fontTools.ttLib import TTFont
from PIL import Image, ImageFont

KIEU = {  # t1, t2: tam chu; hong: [bat dau, dam han]; nang: day nguoi noi len bao nhieu px de phu de khong che mieng
    "kenh": dict(t1=1440, t2=1540, c1=124, c2=100, hong=(1230, 1500), hoa=False, nang=440),
    "mau-1": dict(t1=1280, t2=1400, c1=96, c2=98, hong=(1120, 1450), hoa=True, nang=480),
}
FPS = 25

ap = argparse.ArgumentParser()
ap.add_argument("cau_hinh"); ap.add_argument("--video", required=True); ap.add_argument("--loi", required=True, nargs="+")
ap.add_argument("--font", required=True); ap.add_argument("--ra", required=True)
ap.add_argument("--kieu", choices=KIEU, default="mau-1"); ap.add_argument("--hong", default="E561AC")
ap.add_argument("--nang", type=int, help="px day hinh len; tang khi phu de che mieng, giam khi mat dau")
ap.add_argument("--canh", help="thu muc anh dong do ve_canh.js cua skill ve-anh-dong tao ra")
a = ap.parse_args()
K = json.load(open(a.cau_hinh, encoding="utf-8")); S = KIEU[a.kieu]
hong = tuple(int(a.hong[i:i + 2], 16) for i in (0, 2, 4))
FONT = {"ClipSans": os.path.join(a.font, "ClipSans.ttf"), "ClipSansIt": os.path.join(a.font, "ClipSansIt.ttf")}
for f in FONT.values():
    if not os.path.exists(f): raise SystemExit("Thieu font: " + f)

doan = [(s, s + round((e - s) * FPS) / FPS, t) for s, e, t in K["doan"]]


def tach_nhan(chu):
    """Cum tu nam giua hai dau * la cum can nhan manh. Tra ve chu sach va so cum cua tung tu (None la tu thuong)."""
    phan = chu.split("*")
    if len(phan) % 2 == 0: raise SystemExit("Le dau * trong cau: " + chu)
    tu_, so = [], []
    for i, p in enumerate(phan):
        if i % 2 and not p.strip(): raise SystemExit("Cum nhan manh trong: " + chu)
        for w in p.split():
            if tu_ and not sach(w):  # dau cau dung rieng sau dau * thi nhap vao tu truoc
                tu_[-1] += w; continue
            tu_.append(w); so.append(i if i % 2 else None)
    return " ".join(tu_), so
tu = []
for p in a.loi:
    for c in json.load(open(p, encoding="utf-8")):
        tu += c["w"] if isinstance(c, dict) else c
tu.sort(key=lambda w: w[1])


def sach(x): return x.lower().strip(" ,.?!:;")


def khop(s, e, chu):
    """Gan moc gio cua may cho chu da sua tay."""
    may = [(sach(w), x, y) for w, x, y in tu if x >= s - .3 and y <= e + .35]
    t = chu.split(); ra = [None] * len(t)
    so = difflib.SequenceMatcher(None, [sach(x) for x in t], [m[0] for m in may], autojunk=False)
    for op, i1, i2, j1, j2 in so.get_opcodes():
        if op in ("delete", "insert"): continue
        x, y, n = may[j1][1], may[j2 - 1][2], i2 - i1
        for k in range(n):
            ra[i1 + k] = may[j1 + k][1:] if n == j2 - j1 else (x + (y - x) * k / n, x + (y - x) * (k + 1) / n)
    if not any(ra):  # khong khop duoc tu nao: chia deu
        return [(w, s + (e - s) * k / len(t), s + (e - s) * (k + 1) / len(t)) for k, w in enumerate(t)]
    truoc = s
    for k in range(len(t)):
        if ra[k] is None:
            sau = next((r[0] for r in ra[k + 1:] if r), e)
            ra[k] = (truoc, max(truoc, min(sau, truoc + .3)))
        truoc = ra[k][1]
    return [(w, min(max(s, x), e), min(max(s, y), e)) for w, (x, y) in zip(t, ra)]


def co_vua(chu, font, lon_nhat, rong=960):
    """Co chu lon nhat ma van vua be ngang. ASS tinh co theo usWinAscent + usWinDescent, khac PIL, nen phai doi ty le."""
    t = TTFont(FONT[font]); cao = (t["OS/2"].usWinAscent + t["OS/2"].usWinDescent) / t["head"].unitsPerEm
    ngang = ImageFont.truetype(FONT[font], 100).getlength(chu) / 100 / cao  # be ngang ung voi co ASS = 1
    return max(30, min(lon_nhat, int(rong / ngang)))


def gio(x):
    c = max(0, round(x * 100)); return f"{c // 360000}:{c // 6000 % 60:02d}:{c // 100 % 60:02d}.{c % 100:02d}"


def thoat(x): return x.replace("\\", "").replace("{", "(").replace("}", ")")


def co_nhan(chu):  # cum dai thi thu nho, theo dung co chu cua cac clip chi da duyet
    return min(104, int(104 * 960 / ImageFont.truetype(FONT["ClipSans"], 104).getlength(chu)))


T, dong, giay_nhan = 0.0, [], []
for s, e, chu in doan:
    cum = [[]]; chu, so = tach_nhan(thoat(chu)); tu_khop = khop(s, e, chu)
    for k, (w, x, y) in enumerate(tu_khop):
        if k and so[k] != so[k - 1] and cum[-1]: cum.append([])
        cum[-1].append((w.strip(","), x - s + T, y - s + T, so[k] is not None))
        if w.endswith(",") and not (so[k] is not None and k + 1 < len(so) and so[k + 1] == so[k]): cum.append([])
    nhom = []
    for p in cum:
        if p and p[0][3]: nhom.append(p); continue  # cum nhan manh hien tron mot lan
        i = 0
        while i < len(p):
            n = 2 if len(p) - i in (2, 4) else 3
            nhom.append(p[i:i + n]); i += n
    for g, gr in enumerate(nhom):
        if gr[0][3]:
            x = gr[0][1]; het = nhom[g + 1][0][1] if g + 1 < len(nhom) else gr[-1][2] + .1; c = " ".join(z[0] for z in gr).upper()
            dong.append((x, max(het, x + .3), r"{\rKey\fs%d\fscx55\fscy55\t(0,110,\fscx116\fscy116)\t(110,210,\fscx100\fscy100)}" % co_nhan(c) + c))
            giay_nhan.append(round(x, 3)); continue
        for k, (_, x, y, _) in enumerate(gr):
            het = gr[k + 1][1] if k + 1 < len(gr) else nhom[g + 1][0][1] if g + 1 < len(nhom) else y + .1
            dong.append((x, max(het, x + .05), " ".join(
                r"{\c&HDB901E&\3c&HFFFFFF&}" + z[0] + r"{\c&HFFFFFF&\3c&H000000&}" if j == k else z[0] for j, z in enumerate(gr))))
    T += e - s
dong = [(x, min(y, dong[i + 1][0]) if i + 1 < len(dong) else y, t) for i, (x, y, t) in enumerate(dong)]
CUOI = float(K["the_cuoi"].get("giay", 5)) if K.get("the_cuoi") else 0.0
CANH = []
if a.canh:
    CANH = json.load(open(os.path.join(a.canh, "canh.json")))
    if any(y > T + .02 for _, y in CANH): raise SystemExit("Canh dong dai qua phan noi: ve lai canh theo dung clip.json nay")
d1, d2 = thoat(K["dong1"]), thoat(K["dong2"])
if S["hoa"]: d1, d2 = d1.upper(), d2.upper()
co1 = co_vua(d1, "ClipSans", S["c1"])
co2 = co_vua(d2, "ClipSansIt", S["c2"] if S["hoa"] else min(S["c2"], int(co1 * .85)))
ev = [f"Dialogue: 1,{gio(x)},{gio(y)},Cap,,0,0,0,,{t}" for x, y, t in dong if y > x]
for st, y, c, t in (("T1", S["t1"], co1, d1), ("T2", S["t2"], co2, d2)):
    ev.append(f"Dialogue: 2,{gio(0)},{gio(T)},{st},,0,0,0,,{{\\an5\\pos(540,{y})\\fs{c}}}{t}")
if CUOI:
    ds = [(560, "T1", K["the_cuoi"]["tieu_de"], 70)] + [(720 + 90 * i, "E", t, 62) for i, t in enumerate(K["the_cuoi"]["y"][:4])]
    ds.append((1160, "T2", "Lưu lại để mẹ yên tâm hơn nhé!", 50))
    for y, st, t, c in ds:
        t = thoat(t); f = "ClipSansIt" if st == "T2" else "ClipSans"
        ev.append(f"Dialogue: 2,{gio(T)},{gio(T + CUOI)},{st},,0,0,0,,{{\\an5\\pos(540,{y})\\fs{co_vua(t, f, c)}\\fad(200,0)}}{t}")
ass = """[Script Info]
ScriptType: v4.00+
PlayResX: 1080
PlayResY: 1920
WrapStyle: 2
ScaledBorderAndShadow: yes
[V4+ Styles]
Format: Name,Fontname,Fontsize,PrimaryColour,SecondaryColour,OutlineColour,BackColour,Bold,Italic,Underline,StrikeOut,ScaleX,ScaleY,Spacing,Angle,BorderStyle,Outline,Shadow,Alignment,MarginL,MarginR,MarginV,Encoding
Style: Cap,ClipSans,76,&H00FFFFFF,&H00FFFFFF,&H00000000,&H00000000,0,0,0,0,100,100,0,0,1,6,0,2,60,60,745,1
Style: Key,ClipSans,104,&H0037E6FF,&H00FFFFFF,&H00401A3A,&H00000000,0,0,0,0,100,100,0,0,1,9,0,2,40,40,735,1
Style: T1,ClipSans,92,&H00DB901E,&H00FFFFFF,&H00FFFFFF,&H00000000,0,0,0,0,100,100,0,0,1,7,0,5,40,40,0,1
Style: T2,ClipSansIt,70,&H00FFFFFF,&H00FFFFFF,&H00000000,&H00000000,0,0,0,0,100,100,0,0,1,VIEN,5,40,40,0,1
Style: E,ClipSans,54,&H00FFFFFF,&H00FFFFFF,&H00602040,&H00000000,0,0,0,0,100,100,0,0,1,2,0,5,40,40,0,1
[Events]
Format: Layer,Start,End,Style,Name,MarginL,MarginR,MarginV,Effect,Text
""".replace("VIEN", "0,0" if a.kieu == "kenh" else "3,2") + "\n".join(ev) + "\n"

with tempfile.TemporaryDirectory() as tam:
    open(os.path.join(tam, "c.ass"), "w", encoding="utf-8").write(ass)
    for ten, f in FONT.items(): os.symlink(os.path.abspath(f), os.path.join(tam, ten + ".ttf"))
    g = Image.new("RGBA", (1080, 1920)); y0, y1 = S["hong"]
    for y in range(1920):
        g.paste((*hong, int(255 * min(1, max(0, (y - y0) / (y1 - y0))))), (0, y, 1080, y + 1))
    g.save(os.path.join(tam, "g.png"))
    f, n, nang = [], len(doan), S["nang"] if a.nang is None else a.nang
    for i, (s, e, _) in enumerate(doan):
        z = 1.0 if i % 2 == 0 else 1.07; w = int(1080 * z) // 2 * 2; d = e - s  # phong nhe xen ke de che cho noi
        tren = int(nang * z) + int(40 * (z - 1))
        # phan hut o day khung duoc lap bang mau hong (nen hong da dam han tu y=1500)
        f.append(f"[{i}:v]scale={w}:-2:flags=lanczos,crop=1080:'min(ih-{tren},1920)':(iw-1080)/2:{tren},pad=1080:1920:0:0:color=0x{a.hong},"
                 f"fps={FPS},trim=end_frame={round(d * FPS)},"
                 f"setpts=PTS-STARTPTS,setsar=1,format=yuv420p[v{i}];[{i}:a]aresample=48000,aformat=channel_layouts=stereo,"
                 f"atrim=duration={d:.2f},apad=whole_dur={d:.2f},afade=t=in:d=0.02,afade=t=out:st={d - .03:.3f}:d=0.03[a{i}]")
    m = n
    if CUOI:
        f.append(f"color=c=0x{a.hong}:s=1080x1920:r={FPS}:d={CUOI},format=yuv420p,setsar=1[v{n}];anullsrc=r=48000:cl=stereo:d={CUOI}[a{n}]"); m += 1
    f.append("".join(f"[v{i}][a{i}]" for i in range(m)) + f"concat=n={m}:v=1:a=1[v][a]")
    truoc = "[v]"
    for i, (x, _) in enumerate(CANH):  # canh dong nam duoi nen hong, phu de va tieu de
        f.append(f"[{n + 1 + i}:v]setpts=PTS+{round(x * FPS) / FPS}/TB[h{i}];{truoc}[h{i}]overlay=0:0:eof_action=pass[p{i}]"); truoc = f"[p{i}]"
    f.append(f"{truoc}[{n}:v]overlay=0:0:enable='lt(t,{T:.3f})',ass=c.ass:fontsdir=.[vo];[a]highpass=f=80,loudnorm=I=-14:TP=-1.5:LRA=11,aresample=48000[ao]")
    lenh = ["ffmpeg", "-v", "error", "-y"]
    for s, e, _ in doan: lenh += ["-ss", str(s), "-t", f"{e - s + .2:.3f}", "-i", os.path.abspath(a.video)]
    lenh += ["-i", "g.png"]
    for i in range(len(CANH)): lenh += ["-framerate", str(FPS), "-i", os.path.join(os.path.abspath(a.canh), f"{i}-%04d.png")]
    lenh += ["-filter_complex", ";".join(f), "-map", "[vo]", "-map", "[ao]", "-c:v", "libx264", "-preset", "medium",
             "-crf", "21", "-maxrate", "2900k", "-bufsize", "5800k", "-pix_fmt", "yuv420p", "-c:a", "aac", "-b:a", "160k",
             "-movflags", "+faststart", os.path.abspath(a.ra)]
    subprocess.run(lenh, check=True, cwd=tam)
moc = dict(noi=T, tong=T + CUOI, nhan=giay_nhan, canh=CANH, dong_the=len(K["the_cuoi"]["y"][:4]) if CUOI else 0)
json.dump(moc, open(os.path.splitext(a.ra)[0] + ".moc.json", "w"))  # skill them-am-thanh doc tep nay
print(f"{a.ra}: {T + CUOI:.1f} giay, {os.path.getsize(a.ra) / 1e6:.1f} MB")
