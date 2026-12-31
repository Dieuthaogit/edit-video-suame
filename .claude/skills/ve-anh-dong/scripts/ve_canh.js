// Ve cac canh dong cua mot clip thanh anh PNG nen trong, 25 hinh/giay, 1080x1600.
// node ve_canh.js canh.js --clip clip.json --font thu-muc-font --ra thu-muc-anh [--xem 2.5,7,13.2]
const { chromium } = require('playwright'), fs = require('fs'), path = require('path');
const FPS = 25, a = process.argv.slice(2), lay = k => { const i = a.indexOf(k); return i < 0 ? null : a[i + 1]; };
const tepCanh = a[0], tepClip = lay('--clip'), font = lay('--font'), ra = lay('--ra'), xem = lay('--xem');
if (!tepCanh || !tepClip || !font || !ra) { console.error('Thieu tham so: canh.js --clip clip.json --font thu-muc --ra thu-muc'); process.exit(1); }
const tron = x => { const f = Math.floor(x), d = x - f; return Math.abs(d - .5) < 1e-9 ? (f % 2 ? f + 1 : f) : Math.round(x); }; // giong round() cua Python
// Giay trong live -> giay trong clip, tinh nhu dung_clip.py
let T = 0; const moc = JSON.parse(fs.readFileSync(tepClip, 'utf8')).doan.map(([s, e]) => { const d = tron((e - s) * FPS) / FPS, m = [s, s + d, T]; T += d; return m; });
const loi = m => { console.error('LOI: ' + m); process.exit(1); };

(async () => {
  const b = await chromium.launch();
  const mo = async () => {
    const p = await b.newPage(); p.on('pageerror', e => loi(e.message));
    const f = fs.readFileSync(path.join(font, 'ClipSans.ttf')).toString('base64');
    await p.setContent(`<style>@font-face{font-family:CS;src:url(data:font/ttf;base64,${f});font-weight:100 900}</style><canvas id=c width=1080 height=1600></canvas>`);
    await p.evaluate(async () => { await document.fonts.load('800 40px CS', 'Tập'); await document.fonts.ready; });
    await p.addScriptTag({ content: `const c=document.getElementById('c').getContext('2d'),MOC=${JSON.stringify(moc)};\n`
      + fs.readFileSync(path.join(__dirname, 'hinh.js'), 'utf8') + `\nconst CANH=(()=>{${fs.readFileSync(tepCanh, 'utf8')}\nreturn CANH})();` });
    return p;
  };
  const chup = async (p, t) => {
    const u = await p.evaluate(t => khung(t) ? document.getElementById('c').toDataURL('image/png') : null, t);
    return u && Buffer.from(u.split(',')[1], 'base64');
  };
  const p0 = await mo(), C = await p0.evaluate('CANH.map(s=>[s.a,s.b])');
  C.forEach(([x, y], i) => {
    if (!(y > x)) loi(`canh ${i} ket thuc truoc khi bat dau (${x}, ${y})`);
    if (y > T + .02) loi(`canh ${i} dai qua phan noi (${y.toFixed(2)} > ${T.toFixed(2)})`);
    if (i && x < C[i - 1][1] - 1e-6) loi(`canh ${i} chong len canh ${i - 1}`);
  });
  const tong = C.reduce((s, [x, y]) => s + y - x, 0);
  console.log(`${C.length} canh, ${tong.toFixed(1)}/${T.toFixed(1)} giay (${Math.round(tong / T * 100)}%)`);
  if (C[0][0] < 1) console.log('CHU Y: giay dau phai la mat nguoi noi, canh dau dang bat dau o ' + C[0][0].toFixed(2));
  if (tong / T > .6) console.log('CHU Y: canh dong hon 60% phan noi, nen bot de thay mat nguoi noi');
  fs.mkdirSync(ra, { recursive: true });
  if (xem) {
    for (const t of xem.split(',').map(Number)) {
      const d = await chup(p0, t);
      if (d) fs.writeFileSync(path.join(ra, `xem-${t.toFixed(2)}.png`), d); else console.log(`giay ${t}: khong co canh`);
    }
  } else {
    for (const f of fs.readdirSync(ra)) if (/^(\d+-\d{4}\.png|canh\.json)$/.test(f)) fs.unlinkSync(path.join(ra, f)); // chi xoa anh lan truoc
    const viec = [];
    C.forEach(([x, y], i) => { const n0 = tron(x * FPS), n1 = tron(y * FPS); for (let n = n0; n < n1; n++) viec.push([i, n - n0, Math.max(x, (n + .02) / FPS)]); });
    const tho = async p => { let v; while ((v = viec.shift())) { const d = await chup(p, v[2]); if (!d) loi(`canh ${v[0]} trong o giay ${v[2]}`); fs.writeFileSync(path.join(ra, `${v[0]}-${String(v[1]).padStart(4, '0')}.png`), d); } };
    const tam = await Promise.all([mo(), mo(), mo()]);
    await Promise.all([p0, ...tam].map(tho));
    fs.writeFileSync(path.join(ra, 'canh.json'), JSON.stringify(C)); // ghi sau cung: co tep nay la ve xong
  }
  await b.close();
})().catch(e => loi(e.message));
