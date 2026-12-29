"""Xep hang video TikTok theo muc tuong tac. Chi doc tep JSON, khong goi mang."""
import argparse, json
from datetime import datetime, timedelta, timezone

ap = argparse.ArgumentParser()
ap.add_argument("tep"); ap.add_argument("--top", type=int, default=3)
ap.add_argument("--xem-toi-thieu", type=int, default=200); ap.add_argument("--gio-toi-thieu", type=float, default=48)
ap.add_argument("--luc", help="moc hien tai, ISO; mac dinh la bay gio (UTC)")
a = ap.parse_args()
d = json.load(open(a.tep, encoding="utf-8"))
d = d.get("data", d) if isinstance(d, dict) else d

def gio(s):
    t = datetime.fromisoformat(s.replace("Z", "+00:00"))
    return t if t.tzinfo else t.replace(tzinfo=timezone.utc)

luc = gio(a.luc) if a.luc else datetime.now(timezone.utc)
so = lambda v, k: float(v.get(k) or 0)
du, bo = [], []
for v in d:
    x = so(v, "video_views_count")
    if x < a.xem_toi_thieu: bo.append((v, "it luot xem")); continue
    if luc - gio(v["video_create_datetime"]) < timedelta(hours=a.gio_toi_thieu): bo.append((v, "chua du 48 gio")); continue
    v["diem"] = (so(v, "video_likes") + 2 * so(v, "video_comments") + 3 * so(v, "video_favorites") + 3 * so(v, "video_shares")) / x
    du.append(v)
du.sort(key=lambda v: -v["diem"])
ten = lambda v: (v.get("video_caption") or "(khong co mo ta)").split("#")[0].strip()[:60]
for i, v in enumerate(du, 1):
    print(f"{'*' if i <= a.top else ' '} {i:2} {v['diem']:6.2%} {int(so(v, 'video_views_count')):>8} {ten(v)}")
if du: print("Nhieu luot xem nhat:", ten(max(du, key=lambda v: so(v, "video_views_count"))))
for v, l in bo: print("De ky sau:", ten(v), "-", l)
if len(du) < 5: print("Duoi 5 video du dieu kien: chua du de ket luan.")
