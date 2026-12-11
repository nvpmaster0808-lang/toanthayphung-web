/* =====================================================================
   CHỨNG KHOÁN – TRỢ LÝ TỰ ĐỘNG CỦA APP ĐẦU TƯ (bản 1, 11/12/2026)
   Dự án gắn với Sheet "Đầu tư" – GitHub tự đẩy mã mới, thầy KHÔNG phải dán mã.
   KHÔNG dùng API Claude: lấy nến từ nguồn công khai (Vietcap, dự phòng DNSE), tự tính chỉ báo.
   Việc tự động:
     • Trong phiên (thứ 2–6, 9h–15h, mỗi giờ): cập nhật giá mã thầy đang giữ + theo dõi → báo Gmail nếu chạm cắt lỗ / chốt lời.
     • 15h30 thứ 2–6: cập nhật toàn bộ cổ phiếu sàn HOSE + HNX (+ danh mục), chấm điểm, kiểm tra cổ phiếu đang giữ.
     • 8h sáng thứ 7: quét cổ phiếu tiềm năng của tuần → gửi Gmail top 10.
     • Mỗi 10 phút (7h–22h): mã mới thầy thêm trong app → lấy dữ liệu ngay.
   CÀI 1 LẦN: mở Sheet Đầu tư → Tiện ích mở rộng → Apps Script → dự án "Chung khoan – Dau tu"
              → chọn hàm CK_caiDat → ▶ Chạy → Cho phép. Xong.
   ===================================================================== */

/* ==== LÕI TÍN HIỆU CHỨNG KHOÁN (dùng chung cho Apps Script và app Đầu tư) – bản 1, 11/12/2026 ====
   Trung hạn, khung chính 1D. Không gọi API Claude: mọi thứ tính bằng code.
   Nến: [{t (giây), o, h, l, c, v}] – giá tính bằng đồng. */
var CK = (function () {
  function ema(a, n) { var k = 2 / (n + 1), o = [], e = null, s = 0; for (var i = 0; i < a.length; i++) { if (i < n - 1) { s += a[i]; o.push(null); continue; } if (e === null) { e = (s + a[i]) / n; } else e = a[i] * k + e * (1 - k); o.push(e); } return o; }
  function sma(a, n) { var o = [], s = 0; for (var i = 0; i < a.length; i++) { s += a[i]; if (i >= n) s -= a[i - n]; o.push(i >= n - 1 ? s / n : null); } return o; }
  function rsi(a, n) { n = n || 14; var o = a.map(function () { return null; }), g = 0, l = 0; for (var i = 1; i < a.length; i++) { var d = a[i] - a[i - 1], up = Math.max(d, 0), dn = Math.max(-d, 0); if (i <= n) { g += up; l += dn; if (i === n) { g /= n; l /= n; o[i] = l ? 100 - 100 / (1 + g / l) : 100; } } else { g = (g * (n - 1) + up) / n; l = (l * (n - 1) + dn) / n; o[i] = l ? 100 - 100 / (1 + g / l) : 100; } } return o; }
  function macd(c) { var a = ema(c, 12), b = ema(c, 26), m = c.map(function (x, i) { return a[i] != null && b[i] != null ? a[i] - b[i] : null; }), i0 = m.findIndex(function (x) { return x != null; }), sg = m.map(function () { return null; }); if (i0 >= 0) { var t = ema(m.slice(i0), 9); t.forEach(function (x, j) { sg[i0 + j] = x; }); } return { m: m, sg: sg, h: m.map(function (x, i) { return x != null && sg[i] != null ? x - sg[i] : null; }) }; }
  function atr(n, p) { p = p || 14; var o = n.map(function () { return null; }), a = null; for (var i = 1; i < n.length; i++) { var tr = Math.max(n[i].h - n[i].l, Math.abs(n[i].h - n[i - 1].c), Math.abs(n[i].l - n[i - 1].c)); if (i < p) { a = (a || 0) + tr; if (i === p - 1) a /= p - 1; } else { a = (a * (p - 1) + tr) / p; o[i] = a; } } return o; }
  function adx(n, p) { p = p || 14; var o = n.map(function () { return null; }), pd = o.slice(), md = o.slice(); if (n.length < 2 * p + 1) return { a: o, pd: pd, md: md }; var tr = 0, dp = 0, dm = 0, ax = null, dxs = [];
    for (var i = 1; i < n.length; i++) { var up = n[i].h - n[i - 1].h, dn = n[i - 1].l - n[i].l, P = up > dn && up > 0 ? up : 0, M = dn > up && dn > 0 ? dn : 0, T = Math.max(n[i].h - n[i].l, Math.abs(n[i].h - n[i - 1].c), Math.abs(n[i].l - n[i - 1].c));
      if (i <= p) { tr += T; dp += P; dm += M; if (i < p) continue; } else { tr = tr - tr / p + T; dp = dp - dp / p + P; dm = dm - dm / p + M; }
      var pi = tr ? 100 * dp / tr : 0, mi = tr ? 100 * dm / tr : 0, dx = pi + mi ? 100 * Math.abs(pi - mi) / (pi + mi) : 0; pd[i] = pi; md[i] = mi;
      if (ax == null) { dxs.push(dx); if (dxs.length === p) ax = dxs.reduce(function (x, y) { return x + y; }, 0) / p; } else ax = (ax * (p - 1) + dx) / p; o[i] = ax; }
    return { a: o, pd: pd, md: md }; }

  /* bước giá HOSE: <10.000đ: 10đ; 10.000–49.950đ: 50đ; ≥50.000đ: 100đ (HNX/UPCOM 100đ – làm tròn 100đ vẫn hợp lệ ở mọi sàn khi giá ≥ 10.000) */
  function buoc(g) { return g < 10000 ? 10 : g < 50000 ? 50 : 100; }
  function tron(g, xuong) { var b = buoc(g); return (xuong ? Math.floor(g / b) : Math.round(g / b)) * b; }

  /* đổi dữ liệu dạng cột {t,o,h,l,c,v} → danh sách nến */
  function tuCot(d) { if (!d || !d.t) return []; var o = []; for (var i = 0; i < d.t.length; i++) { var t = +d.t[i]; if (t > 1e12) t = Math.round(t / 1000); o.push({ t: t, o: +d.o[i], h: +d.h[i], l: +d.l[i], c: +d.c[i], v: +d.v[i] || 0 }); } return o.filter(function (x) { return x.c > 0; }); }
  function sangCot(n) { return { t: n.map(function (x) { return x.t; }), o: n.map(function (x) { return x.o; }), h: n.map(function (x) { return x.h; }), l: n.map(function (x) { return x.l; }), c: n.map(function (x) { return x.c; }), v: n.map(function (x) { return x.v; }) }; }
  /* gộp nến ngày thành tuần (thứ 2) hoặc tháng */
  function gop(n, kieu) { var o = [], key = null, cur = null; n.forEach(function (x) { var d = new Date((x.t + 7 * 3600) * 1000), k; if (kieu === 'M') k = d.getUTCFullYear() * 100 + d.getUTCMonth(); else { var dd = new Date(d.getTime()); dd.setUTCDate(dd.getUTCDate() - (dd.getUTCDay() + 6) % 7); k = dd.getUTCFullYear() * 10000 + dd.getUTCMonth() * 100 + dd.getUTCDate(); }
      if (k !== key) { if (cur) o.push(cur); key = k; cur = { t: x.t, o: x.o, h: x.h, l: x.l, c: x.c, v: x.v }; } else { cur.h = Math.max(cur.h, x.h); cur.l = Math.min(cur.l, x.l); cur.c = x.c; cur.v += x.v; } }); if (cur) o.push(cur); return o; }

  function chiBao(n) { var c = n.map(function (x) { return x.c; }), v = n.map(function (x) { return x.v; }), M = macd(c), D = adx(n);
    return { c: c, e20: ema(c, 20), e50: ema(c, 50), e200: ema(c, 200), r: rsi(c, 14), m: M.m, sg: M.sg, hi: M.h, atr: atr(n, 14), adx: D.a, pd: D.pd, md: D.md, vm20: sma(v, 20), vm5: sma(v, 5) }; }

  /* thị trường chung: map ngày → true (VN-Index trên EMA50) */
  function thiTruong(vni) { var m = {}; if (!vni || vni.length < 60) return m; var c = vni.map(function (x) { return x.c; }), e20 = ema(c, 20), e50 = ema(c, 50);
    vni.forEach(function (x, i) { if (e50[i] != null) m[ngay(x.t)] = { tot: c[i] > e50[i], xau: c[i] < e50[i] && e20[i] < e50[i] }; }); return m; }
  function ngay(t) { var d = new Date((t + 7 * 3600) * 1000); return d.getUTCFullYear() * 10000 + (d.getUTCMonth() + 1) * 100 + d.getUTCDate(); }

  /* chấm điểm tại nến i. tt = trạng thái thị trường ngày đó ({tot,xau}) hoặc null */
  function danhGia(n, B, i, tt) {
    var x = n[i], c = x.c, e20 = B.e20[i], e50 = B.e50[i], e200 = B.e200[i], r = B.r[i], a = B.atr[i];
    if (e50 == null || r == null || a == null || i < 60) return null;
    var d = 0, ck = [], ly = [], setup = '';
    function them(ten, ok, diem, ct) { ck.push([ten, !!ok, ct || '']); if (ok) d += diem; }
    /* 1. xu hướng – 35 điểm */
    them('Giá trên EMA50 (xu hướng trung hạn tăng)', c > e50, 10, 'EMA50 ' + Math.round(e50));
    them('EMA20 nằm trên EMA50', e20 > e50, 10);
    if (e200 != null) them('Giá trên EMA200 (xu hướng dài hạn)', c > e200, 10, 'EMA200 ' + Math.round(e200)); else { d += 5; }
    them('EMA50 đang dốc lên', B.e50[i - 5] != null && e50 > B.e50[i - 5], 5);
    /* 2. động lượng – 20 điểm */
    them('RSI 50–70: đà tốt, chưa quá mua', r >= 50 && r <= 70, 10, 'RSI ' + r.toFixed(0));
    if (r > 70 && r <= 75) d += 5;
    them('MACD nằm trên đường tín hiệu', B.m[i] != null && B.sg[i] != null && B.m[i] > B.sg[i], 5);
    them('Histogram MACD dương và đang tăng', B.hi[i] != null && B.hi[i] > 0 && B.hi[i - 1] != null && B.hi[i] > B.hi[i - 1], 5);
    /* 3. sức mạnh xu hướng – 10 điểm */
    var ad = B.adx[i], dc = B.pd[i] > B.md[i];
    them('ADX ≥ 20 và phe mua mạnh hơn (+DI > −DI)', ad != null && ad >= 20 && dc, 10, ad != null ? 'ADX ' + ad.toFixed(0) : '');
    if (ad != null && ad >= 15 && ad < 20 && dc) d += 5;
    /* 4. dòng tiền – 15 điểm */
    var vm = B.vm20[i], bung = vm && x.v >= 1.5 * vm && c >= x.o;
    them('Khối lượng xác nhận (≥1,5 lần TB20 phiên tăng, hoặc TB5 > TB20)', bung || (vm && B.vm5[i] >= 1.1 * vm), bung ? 15 : 8, vm ? 'KL/TB20 = ' + (x.v / vm).toFixed(1) : '');
    /* 5. điểm vào – 10 điểm */
    var dinh20 = -Infinity, day3 = Infinity; for (var j = Math.max(0, i - 20); j < i; j++) dinh20 = Math.max(dinh20, n[j].h); for (j = Math.max(0, i - 2); j <= i; j++) day3 = Math.min(day3, n[j].l);
    if (c > dinh20 && vm && x.v >= 1.3 * vm) setup = 'Bứt phá đỉnh 20 phiên kèm khối lượng';
    else if (c > e50 && e20 > e50 && day3 <= e20 * 1.02 && c > e20 && c >= x.o) setup = 'Điều chỉnh về EMA20 rồi bật lên';
    else { for (j = Math.max(1, i - 3); j <= i; j++) if (B.e20[j - 1] != null && B.e20[j - 1] <= B.e50[j - 1] && B.e20[j] > B.e50[j]) setup = 'EMA20 vừa cắt lên EMA50'; }
    them('Có điểm vào rõ ràng (pullback / bứt phá / giao cắt)', !!setup, 10, setup || 'chưa có');
    /* 6. thị trường chung – 10 điểm */
    them('VN-Index trên EMA50 (thị trường thuận)', tt ? tt.tot : false, 10, tt ? (tt.tot ? 'thuận' : tt.xau ? 'thị trường xấu' : 'trung tính') : 'chưa có dữ liệu');
    /* trừ điểm */
    var xa = e20 ? (c / e20 - 1) * 100 : 0;
    if (r > 75) { d -= 15; ly.push('RSI ' + r.toFixed(0) + ' – quá mua, dễ điều chỉnh'); }
    if (xa > 8) { d -= 10; ly.push('Giá đã cách EMA20 tới ' + xa.toFixed(1) + '% – không mua đuổi'); }
    var gtgd = vm ? vm * c : 0, thanhKhoan = gtgd >= 5e9;
    ck.push(['Thanh khoản TB20 ≥ 5 tỷ/phiên', thanhKhoan, (gtgd / 1e9).toFixed(1) + ' tỷ']);
    d = Math.max(0, Math.min(100, Math.round(d)));
    var thiTruongXau = tt && tt.xau, ban = c < e50 && e20 < e50 && B.m[i] != null && B.m[i] < B.sg[i];
    var th = 'CHỜ';
    if (ban) th = 'BÁN';
    else if (d >= 70 && setup && r <= 75 && xa <= 8 && c > e50 && thanhKhoan && (!thiTruongXau || d >= 80)) th = 'MUA';
    else if (d >= 55 && c > e50) th = 'THEO DÕI';
    if (th === 'MUA') ly.unshift(setup + ' trong xu hướng tăng, điểm ' + d + '/100');
    if (th === 'BÁN') ly.unshift('Giá dưới EMA50, EMA20 dưới EMA50, MACD dưới tín hiệu – xu hướng giảm');
    if (th === 'THEO DÕI') ly.unshift('Xu hướng còn tốt nhưng chưa có điểm vào đẹp – chờ ' + (setup ? 'xác nhận' : 'pullback về EMA20 hoặc bứt phá'));
    if (thiTruongXau) ly.push('VN-Index đang dưới EMA50 – thị trường chung xấu, giảm tỷ trọng');
    if (!thanhKhoan) ly.push('Thanh khoản thấp (' + (gtgd / 1e9).toFixed(1) + ' tỷ/phiên) – khó mua bán');
    /* kế hoạch giao dịch */
    var day10 = Infinity; for (j = Math.max(0, i - 9); j <= i; j++) day10 = Math.min(day10, n[j].l);
    var sl = Math.max(day10 * 0.995, c - 2.5 * a);
    if (c - sl < 1.5 * a) sl = c - 1.5 * a;
    if ((c - sl) / c > 0.09) sl = c * 0.92;
    sl = tron(sl, true); var R = c - sl, dinh52 = 0; for (j = Math.max(0, i - 250); j <= i; j++) dinh52 = Math.max(dinh52, n[j].h);
    var tp1 = tron(c + 2 * R), tp2 = tron(Math.min(c + 5 * R, Math.max(c + 3 * R, dinh52 > c + 2.2 * R ? dinh52 : 0)));
    var vao1 = setup.indexOf('EMA20 rồi') >= 0 ? tron(Math.max(e20, sl + 0.5 * R)) : tron(c * 0.99), vao2 = tron(c);
    return { i: i, t: x.t, gia: c, diem: d, th: th, setup: setup, ly: ly, ck: ck, rsi: r, adx: ad, atr: a, e20: e20, e50: e50, e200: e200,
      kh: { vao: [Math.min(vao1, vao2), Math.max(vao1, vao2)], sl: sl, tp1: tp1, tp2: tp2, R: R, pct: R / c * 100 } };
  }

  /* chạy lại lịch sử: mũi tên MUA/BÁN + thống kê (mỗi lần chỉ giữ 1 vị thế, thoát khi chạm SL, chạm TP2, hoặc đóng cửa dưới EMA50) */
  function lichSu(n, B, tm) {
    var dau = [], vt = null, lenh = [];
    for (var i = 60; i < n.length; i++) {
      var x = n[i];
      if (vt) {
        var ra = null, ly = '';
        if (x.l <= vt.sl) { ra = Math.min(x.o, vt.sl); ly = 'Chạm cắt lỗ'; }
        else if (x.h >= vt.tp2) { ra = Math.max(x.o, vt.tp2); ly = 'Chạm chốt lời 2'; }
        else if (B.e50[i] != null && x.c < B.e50[i] && x.c < B.e20[i]) { ra = x.c; ly = 'Đóng cửa dưới EMA50'; }
        if (vt && !ra && x.h >= vt.tp1 && vt.sl < vt.vao) vt.sl = vt.vao;  /* chạm TP1 → dời SL về giá vốn */
        if (ra) { var r = (ra - vt.vao) / vt.R; lenh.push({ vao: vt.vao, ra: ra, R: r, tu: vt.t, den: x.t, ly: ly }); dau.push({ i: i, t: x.t, loai: 'BÁN', gia: ra, ly: ly, R: r }); vt = null; }
        continue;
      }
      var g = danhGia(n, B, i, tm[ngay(x.t)]);
      if (g && g.th === 'MUA') { vt = { vao: x.c, sl: g.kh.sl, tp1: g.kh.tp1, tp2: g.kh.tp2, R: g.kh.R, t: x.t }; dau.push({ i: i, t: x.t, loai: 'MUA', gia: x.c, diem: g.diem, ly: g.setup }); }
    }
    var th = lenh.filter(function (l) { return l.R > 0; }).length, tR = lenh.reduce(function (s, l) { return s + l.R; }, 0);
    return { dau: dau, lenh: lenh, dangGiu: vt, tk: { so: lenh.length, thang: th, tiLe: lenh.length ? th / lenh.length : null, tongR: tR, kyVong: lenh.length ? tR / lenh.length : null } };
  }

  /* phân tích đầy đủ 1 mã: tín hiệu phiên cuối + lịch sử */
  function phanTich(n, vni) {
    if (!n || n.length < 70) return { loi: 'Chưa đủ dữ liệu (cần ≥ 70 phiên)' };
    var B = chiBao(n), tm = thiTruong(vni), L = n.length - 1, g = danhGia(n, B, L, tm[ngay(n[L].t)]), h = lichSu(n, B, tm);
    var p = n[L - 1] ? n[L - 1].c : n[L].c;
    g.doi = p ? (n[L].c / p - 1) * 100 : 0; g.lichSu = h.tk; g.ngay = ngay(n[L].t);
    return { g: g, B: B, h: h };
  }

  /* kiểm tra cổ phiếu đang giữ → danh sách sự kiện cần báo */
  function kiemTraGiu(p, n, vni) {
    var L = n.length - 1, x = n[L], A = phanTich(n, vni), ev = [], g = A.g || {}, B = A.B, von = +p.gia_mua, sl = +p.sl || 0, tp1 = +p.tp1 || 0, tp2 = +p.tp2 || 0, R = von - (+p.sl0 || sl);
    var lai = (x.c / von - 1) * 100, rr = R > 0 ? (x.c - von) / R : null;
    if (sl && x.l <= sl) ev.push({ k: 'SL', muc: 3, t: 'CHẠM CẮT LỖ ' + sl.toLocaleString('vi-VN') + ' (giá thấp nhất ' + x.l.toLocaleString('vi-VN') + ') – bán theo kỷ luật, không gồng lỗ.' });
    if (tp2 && x.h >= tp2) ev.push({ k: 'TP2', muc: 2, t: 'Chạm CHỐT LỜI 2 ' + tp2.toLocaleString('vi-VN') + ' – chốt phần còn lại hoặc nâng SL sát giá.' });
    else if (tp1 && x.h >= tp1) ev.push({ k: 'TP1', muc: 2, t: 'Chạm CHỐT LỜI 1 ' + tp1.toLocaleString('vi-VN') + ' – bán 1/2, dời cắt lỗ về giá vốn ' + von.toLocaleString('vi-VN') + '.' });
    if (B && B.e50[L] != null && x.c < B.e50[L] && (L < 1 || n[L - 1].c >= B.e50[L - 1])) ev.push({ k: 'E50', muc: 2, t: 'Đóng cửa DƯỚI EMA50 (' + Math.round(B.e50[L]).toLocaleString('vi-VN') + ') – xu hướng trung hạn gãy, cân nhắc bán.' });
    if (g.th === 'BÁN') ev.push({ k: 'BAN', muc: 2, t: 'Tín hiệu BÁN: ' + (g.ly[0] || '') });
    if (rr != null && rr >= 1.5 && sl < von) ev.push({ k: 'HV', muc: 1, t: 'Đã lãi ' + rr.toFixed(1) + 'R (' + lai.toFixed(1) + '%) – nên dời cắt lỗ về giá vốn ' + von.toLocaleString('vi-VN') + '.' });
    if (rr != null && rr >= 2.5 && B && B.e20[L] && g.atr) { var moi = tron(B.e20[L] - g.atr, true); if (moi > sl * 1.02 && moi < x.c) ev.push({ k: 'TS', muc: 1, t: 'Gợi ý nâng cắt lỗ lên ' + moi.toLocaleString('vi-VN') + ' (EMA20 − 1 ATR) để giữ lãi.' }); }
    return { ev: ev, lai: lai, R: rr, gia: x.c, g: g };
  }

  return { ema: ema, sma: sma, rsi: rsi, macd: macd, atr: atr, adx: adx, tuCot: tuCot, sangCot: sangCot, gop: gop, chiBao: chiBao, thiTruong: thiTruong, ngay: ngay, danhGia: danhGia, lichSu: lichSu, phanTich: phanTich, kiemTraGiu: kiemTraGiu, tron: tron, buoc: buoc };
})();

var CK_SID = '1Ij5XwJZMrEnuAnKQgh_YWjdOIGWzSfsfSIF3x9vvPuY';
var CK_APP = 'https://claude.ai/artifact/7ym26d5NbJqmhp6vRo2kHd';
var CK_TZ = 'Asia/Ho_Chi_Minh';
var CK_UA = 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124.0 Safari/537.36';

/* rổ mặc định theo ngành (dùng khi không lấy được VN100/HNX30 từ nguồn) */
var CK_NGANH = {
  'Ngân hàng': 'VCB BID CTG TCB MBB ACB VPB HDB STB SHB TPB VIB LPB MSB OCB EIB SSB NAB',
  'Chứng khoán': 'SSI VND HCM VCI SHS MBS FTS BSI CTS VIX ORS VDS AGR',
  'Bất động sản': 'VHM VIC VRE NVL KDH NLG DXG PDR DIG CEO HDG NTL KHG',
  'Khu công nghiệp': 'KBC IDC SZC BCM VGC GVR PHR',
  'Thép – vật liệu': 'HPG HSG NKG VGS HT1 BMP NTP',
  'Dầu khí': 'GAS PLX PVS PVD BSR PVT OIL',
  'Bán lẻ – tiêu dùng': 'MWG FRT DGW PNJ MSN VNM SAB KDC DBC QNS',
  'Công nghệ – viễn thông': 'FPT CMG CTR VGI ELC',
  'Điện – năng lượng': 'POW REE GEG PC1 NT2 HDG GEX',
  'Hoá chất – phân bón': 'DGC DPM DCM CSV LAS BFC',
  'Cảng – vận tải – hàng không': 'GMD HAH VSC VOS VJC HVN ACV PVT',
  'Xây dựng – đầu tư công': 'VCG HHV CII FCN LCG C4G CTD HBC KSB',
  'Thuỷ sản – dệt may': 'VHC ANV FMC IDI TCM MSH STK',
  'Bảo hiểm – khác': 'BVH BMI REE SBT HAG HNG'
};
function CK_nganhCua_(m) { for (var k in CK_NGANH) if ((' ' + CK_NGANH[k] + ' ').indexOf(' ' + m + ' ') >= 0) return k; return 'Khác'; }
function CK_roMacDinh_() { var s = {}; for (var k in CK_NGANH) CK_NGANH[k].split(' ').forEach(function (m) { if (m) s[m] = 1; }); return Object.keys(s); }

/* ---------------- NGUỒN DỮ LIỆU ---------------- */
function CK_vci_(syms, frame, countBack) {
  var out = {}, to = Math.floor(Date.now() / 1000) + 86400, reqs = [], lo = [];
  for (var i = 0; i < syms.length; i += 20) lo.push(syms.slice(i, i + 20));
  lo.forEach(function (g) {
    reqs.push({ url: 'https://trading.vietcap.com.vn/api/chart/OHLCChart/gap-chart', method: 'post', contentType: 'application/json', muteHttpExceptions: true,
      headers: { Accept: 'application/json, text/plain, */*', Origin: 'https://trading.vietcap.com.vn', Referer: 'https://trading.vietcap.com.vn/', 'User-Agent': CK_UA },
      payload: JSON.stringify({ timeFrame: frame, symbols: g, to: to, countBack: countBack }) });
  });
  var rs = []; try { rs = UrlFetchApp.fetchAll(reqs); } catch (err) { Logger.log('Vietcap lỗi: ' + err); return out; }
  rs.forEach(function (r) {
    if (r.getResponseCode() !== 200) return;
    var d; try { d = JSON.parse(r.getContentText()); } catch (err) { return; }
    (Array.isArray(d) ? d : (d && d.data) || []).forEach(function (x) {
      if (!x || !x.symbol || !x.t || !x.t.length) return;
      var n = CK.tuCot(x); out[String(x.symbol).toUpperCase()] = n;
    });
  });
  return out;
}
function CK_dnse_(syms, res) {
  var out = {}, to = Math.floor(Date.now() / 1000) + 86400, from = to - (res === '1D' ? 520 : 70) * 86400;
  var reqs = syms.map(function (m) { var idx = /INDEX$|^VN30$|^HNX30$/i.test(m);
    return { url: 'https://services.entrade.com.vn/chart-api/v2/ohlcs/' + (idx ? 'index' : 'stock') + '?from=' + from + '&to=' + to + '&symbol=' + encodeURIComponent(m) + '&resolution=' + res, muteHttpExceptions: true, headers: { 'User-Agent': CK_UA } }; });
  var rs = [];                                                /* bản 336: ~730 mã → gửi từng nhóm 40, nghỉ giữa các nhóm (tránh lỗi "gọi quá nhiều lần") */
  for (var k = 0; k < reqs.length; k += 40) {
    var nh = reqs.slice(k, k + 40), kq = null;
    for (var lan = 0; lan < 3 && !kq; lan++) { try { kq = UrlFetchApp.fetchAll(nh); } catch (err) { Logger.log('DNSE lỗi (nhóm ' + (k / 40 + 1) + ', lần ' + (lan + 1) + '): ' + err); Utilities.sleep(3000 * (lan + 1)); } }
    rs = rs.concat(kq || nh.map(function () { return { getResponseCode: function () { return 0; } }; }));
    if (k + 40 < reqs.length) Utilities.sleep(1200);
  }
  rs.forEach(function (r, i) {
    if (r.getResponseCode() !== 200) return; var d; try { d = JSON.parse(r.getContentText()); } catch (err) { return; }
    var n = CK.tuCot(d); if (!n.length) return;
    if (!/INDEX$|^VN30$|^HNX30$/i.test(syms[i])) n.forEach(function (x) { x.o *= 1000; x.h *= 1000; x.l *= 1000; x.c *= 1000; });  /* DNSE trả giá theo nghìn đồng */
    out[syms[i]] = n;
  });
  return out;
}
/* chuẩn hoá đơn vị: cổ phiếu lưu bằng ĐỒNG (FPT 125.500), chỉ số lưu bằng điểm */
function CK_chuan_(m, n) {
  if (!n || !n.length) return n;
  if (/INDEX$/i.test(m)) { n.forEach(function (x) { ['o', 'h', 'l', 'c'].forEach(function (k) { x[k] = Math.round(x[k] * 100) / 100; }); }); return n; }
  var c = n.map(function (x) { return x.c; }).sort(function (a, b) { return a - b; }), med = c[Math.floor(c.length / 2)];
  var k = med < 1000 ? 1000 : 1;
  n.forEach(function (x) { x.o = Math.round(x.o * k); x.h = Math.round(x.h * k); x.l = Math.round(x.l * k); x.c = Math.round(x.c * k); x.v = Math.round(x.v); });
  return n;
}
function CK_lay_(syms, khung) {
  var frame = khung === '1H' ? 'ONE_HOUR' : 'ONE_DAY', cb = khung === '1H' ? 260 : 320;
  var a = CK_vci_(syms, frame, cb), thieu = syms.filter(function (m) { return !a[m] || !a[m].length; }), nguon = { vietcap: syms.length - thieu.length, dnse: 0, loi: [] };
  if (thieu.length) { var b = CK_dnse_(thieu, khung === '1H' ? '1H' : '1D'); thieu.forEach(function (m) { if (b[m] && b[m].length) { a[m] = b[m]; nguon.dnse++; } else nguon.loi.push(m); }); }
  var o = {}; syms.forEach(function (m) { if (a[m] && a[m].length) o[m] = CK_chuan_(m, a[m]).slice(-cb); });
  CK_ghiNguon_(khung, nguon);
  return o;
}
function CK_ghiNguon_(khung, ng) { var P = PropertiesService.getScriptProperties(); P.setProperty('CK_NGUON_' + khung, JSON.stringify({ t: Date.now(), vietcap: ng.vietcap, dnse: ng.dnse, loi: ng.loi.slice(0, 30) })); }

/* rổ quét (bản 336): TOÀN BỘ cổ phiếu sàn HOSE + HNX (lấy từ Vietcap, lưu 3 ngày) ∪ VN100, HNX30 ∪ rổ mặc định ∪ danh mục thầy */
function CK_nhom_(g) {
  var o = [];
  try { var r = UrlFetchApp.fetch('https://trading.vietcap.com.vn/api/price/symbols/getByGroup?group=' + g, { muteHttpExceptions: true, headers: { Origin: 'https://trading.vietcap.com.vn', Referer: 'https://trading.vietcap.com.vn/', 'User-Agent': CK_UA } });
    if (r.getResponseCode() === 200) JSON.parse(r.getContentText()).forEach(function (x) { if (x && x.symbol) o.push(String(x.symbol).toUpperCase()); }); } catch (err) { }
  return o;
}
function CK_tatCaMa_() {                                     /* dự phòng: danh sách mọi mã, lọc sàn HOSE (HSX) + HNX, chỉ cổ phiếu */
  var o = [];
  try { var r = UrlFetchApp.fetch('https://trading.vietcap.com.vn/api/price/symbols/getAll', { muteHttpExceptions: true, headers: { Origin: 'https://trading.vietcap.com.vn', Referer: 'https://trading.vietcap.com.vn/', 'User-Agent': CK_UA } });
    if (r.getResponseCode() === 200) JSON.parse(r.getContentText()).forEach(function (x) {
      var san = String(x.board || x.exchange || x.floor || '').toUpperCase(), loai = String(x.type || x.stockType || 'STOCK').toUpperCase();
      if (x && x.symbol && /^(HSX|HOSE|HNX)$/.test(san) && /STOCK/.test(loai)) o.push(String(x.symbol).toUpperCase()); }); } catch (err) { }
  return o;
}
function CK_vps_() {                                         /* dự phòng 2: VPS – mọi mã kèm sàn */
  var o = [];
  try { var r = UrlFetchApp.fetch('https://bgapidatafeed.vps.com.vn/getlistallstock', { muteHttpExceptions: true, headers: { 'User-Agent': CK_UA } });
    if (r.getResponseCode() === 200) JSON.parse(r.getContentText()).forEach(function (x) {
      var san = String(x.post_to || x.exchange || x.san || '').toUpperCase(), ma = String(x.stock_code || x.symbol || '').toUpperCase();
      if (ma && /^(HOSE|HSX|HNX)$/.test(san)) o.push(ma); }); } catch (err) { }
  return o;
}
function CK_ssi_(san) {                                      /* dự phòng 3: SSI iBoard theo sàn */
  var o = [];
  try { var r = UrlFetchApp.fetch('https://iboard-query.ssi.com.vn/stock/exchange/' + san, { muteHttpExceptions: true, headers: { 'User-Agent': CK_UA, Origin: 'https://iboard.ssi.com.vn', Referer: 'https://iboard.ssi.com.vn/' } });
    if (r.getResponseCode() === 200) { var d = JSON.parse(r.getContentText()); ((d && d.data) || []).forEach(function (x) { var ma = String(x.ss || x.stockSymbol || '').toUpperCase(), loai = String(x.st || x.stockType || 's').toLowerCase(); if (ma && (loai === 's' || loai === 'stock')) o.push(ma); }); } } catch (err) { }
  return o;
}
function CK_danhSachSan_() {
  var a = CK_nhom_('HOSE').concat(CK_nhom_('HNX')); if (a.length >= 300) return { ds: a, nguon: 'vietcap' };
  var b = CK_vps_(); if (b.length >= 300) return { ds: b, nguon: 'vps' };
  var c = CK_ssi_('hose').concat(CK_ssi_('hnx')); if (c.length >= 300) return { ds: c, nguon: 'ssi' };
  var d = CK_tatCaMa_(); return { ds: d.concat(a, b, c), nguon: 'gop' };
}
/* bản 337: phân ngành ICB cấp 2 (VNDirect) cho toàn sàn – lưu tab CK_Nganh, làm mới 7 ngày/lần */
function CK_nganhMap_(ep) {
  var P = PropertiesService.getScriptProperties(), sh = CK_tab_('CK_Nganh', ['Mã', 'Ngành (ICB cấp 2)']), o = {};
  var cu = +P.getProperty('CK_NGANH_T') || 0;
  if (ep || Date.now() - cu > 7 * 864e5 || sh.getLastRow() < 50) {
    try {
      var r = UrlFetchApp.fetch('https://api-finfo.vndirect.com.vn/v4/industry_classification?q=industryLevel:2&size=500', { muteHttpExceptions: true, headers: { 'User-Agent': CK_UA, Accept: 'application/json' } });
      if (r.getResponseCode() === 200) {
        (JSON.parse(r.getContentText()).data || []).forEach(function (g) { String(g.codeList || '').split(',').forEach(function (m) { m = m.trim().toUpperCase(); if (m) o[m] = g.vietnameseName || g.englishName || 'Khác'; }); });
        var rows = Object.keys(o).sort().map(function (m) { return [m, o[m]]; });
        if (rows.length > 300) { if (sh.getLastRow() > 1) sh.getRange(2, 1, sh.getLastRow() - 1, 2).clearContent(); sh.getRange(2, 1, rows.length, 2).setValues(rows); P.setProperty('CK_NGANH_T', String(Date.now())); return o; }
      }
    } catch (err) { Logger.log('Phân ngành lỗi: ' + err); }
  }
  if (sh.getLastRow() > 1) sh.getRange(2, 1, sh.getLastRow() - 1, 2).getValues().forEach(function (r) { if (r[0]) o[r[0]] = r[1]; });
  return o;
}
function CK_nganh_(m, map) { return /INDEX$/.test(m) ? 'Chỉ số' : (map && map[m]) || CK_nganhCua_(m); }
/* ghi lại cột Ngành của CK_Nen theo phân ngành mới */
function CK_capNhatNganh_() {
  var map = CK_nganhMap_(), sh = CK_tab_('CK_Nen'), L = sh.getLastRow(); if (L < 2) return 0;
  var v = sh.getRange(2, 1, L - 1, 2).getValues(), doi = 0;
  v.forEach(function (r) { if (!r[0]) return; var n = CK_nganh_(r[0], map); if (n !== r[1]) { r[1] = n; doi++; } });
  if (doi) sh.getRange(2, 1, L - 1, 2).setValues(v);
  return doi;
}
/* chỉ số ngành: trung bình cộng đều tỉ suất ngày của các mã trong ngành (chuỗi nối), gốc 100 – nến O/H/L/C + giá trị giao dịch (tỷ đồng) */
function CK_chiSoNganh_(N, ds) {
  var nhom = {}, by = {}; ds.forEach(function (x) { by[x.m] = x; });
  Object.keys(N).forEach(function (m) { if (/INDEX$/.test(m) || !by[m] || !N[m].d || N[m].d.length < 70) return; var g = N[m].nganh || 'Khác'; (nhom[g] = nhom[g] || []).push(m); });
  var out = [];
  Object.keys(nhom).forEach(function (g) {
    var ms = nhom[g]; if (ms.length < 2) return;
    var ngay = {}, map = {};
    ms.forEach(function (m) { var a = N[m].d.slice(-261); map[m] = {}; a.forEach(function (x, i) { map[m][x.t] = { x: x, p: i ? a[i - 1].c : null }; ngay[x.t] = 1; }); });
    var ts = Object.keys(ngay).map(Number).sort(function (a, b) { return a - b; }).slice(-260), idx = 100, nen = [];
    ts.forEach(function (t) {
      var so = 0, ro = 0, rh = 0, rl = 0, rc = 0, gt = 0;
      ms.forEach(function (m) { var z = map[m][t]; if (!z || !z.p || !(z.p > 0)) return; var x = z.x; so++; ro += x.o / z.p; rh += x.h / z.p; rl += x.l / z.p; rc += x.c / z.p; gt += x.c * x.v; });
      if (!so) return;
      var o = idx * ro / so, c = idx * rc / so, h = Math.max(idx * rh / so, o, c), l = Math.min(idx * rl / so, o, c);
      nen.push({ t: t, o: +o.toFixed(2), h: +h.toFixed(2), l: +l.toFixed(2), c: +c.toFixed(2), v: Math.round(gt / 1e9) }); idx = c;
    });
    if (nen.length < 30) return;
    var L = nen.length - 1, mua = ms.filter(function (m) { return by[m].th === 'MUA'; }), dm = ms.reduce(function (s, m) { return s + (by[m].dm || 0); }, 0) / ms.length;
    var c20 = nen.slice(-20)[0].c;
    out.push({ n: g, so: ms.length, doi: +((nen[L].c / nen[L - 1].c - 1) * 100).toFixed(2), d20: +((nen[L].c / c20 - 1) * 100).toFixed(2), mua: mua.length, dm: Math.round(dm), nen: nen });
  });
  out.sort(function (a, b) { return b.d20 - a.d20; });
  var sh = CK_tab_('CK_NganhChiSo'); sh.clearContents();
  var rows = [['Ngành', 'Số mã', 'Nến (JSON)', '% hôm nay', '% 20 phiên', 'Số mã MUA', 'Điểm TB']].concat(out.map(function (x) { return [x.n, x.so, JSON.stringify(CK.sangCot(x.nen)), x.doi, x.d20, x.mua, x.dm]; }));
  sh.getRange(1, 1, rows.length, 7).setValues(rows);
  return out.map(function (x) { return { n: x.n, so: x.so, doi: x.doi, d20: x.d20, mua: x.mua, dm: x.dm }; });
}
function CK_thuNganh() {                                     /* kiểm các nguồn phân ngành */
  var U = [['vnd_icb2', 'https://api-finfo.vndirect.com.vn/v4/industry_classification?q=industryLevel:2&size=500'],
    ['vnd_icb2b', 'https://finfo-api.vndirect.com.vn/v4/industry_classification?q=industryLevel:2&size=500'],
    ['vnd_stocks', 'https://api-finfo.vndirect.com.vn/v4/stocks?q=type:STOCK~status:LISTED&fields=code,floor,industryName&size=3000'],
    ['tcbs', 'https://apipubaws.tcbs.com.vn/tcanalysis/v1/ticker/FPT/overview'],
    ['ssi_org', 'https://fiin-core.ssi.com.vn/Master/GetListOrganization?language=vi'],
    ['ssi_icb', 'https://fiin-core.ssi.com.vn/Master/GetAllIcbIndustry?language=vi'],
    ['vps_ind', 'https://bgapidatafeed.vps.com.vn/getlistckindustry']], o = {};
  U.forEach(function (u) { try { var r = UrlFetchApp.fetch(u[1], { muteHttpExceptions: true, headers: { 'User-Agent': CK_UA, Accept: 'application/json' } }); o[u[0]] = r.getResponseCode() + ' ' + r.getContentText().slice(0, 300); } catch (e) { o[u[0]] = 'LỖI ' + e; } });
  Logger.log(JSON.stringify(o)); return o;
}
function CK_thuDanhSach() {
  var r = { vietcap_HOSE: CK_nhom_('HOSE').length, vietcap_HNX: CK_nhom_('HNX').length, vietcap_VN100: CK_nhom_('VN100').length, vps: CK_vps_().length, ssi_hose: CK_ssi_('hose').length, ssi_hnx: CK_ssi_('hnx').length, vietcap_all: CK_tatCaMa_().length };
  try { var x = UrlFetchApp.fetch('https://bgapidatafeed.vps.com.vn/getlistallstock', { muteHttpExceptions: true, headers: { 'User-Agent': CK_UA } }), d = JSON.parse(x.getContentText()), dem = {};
    d.forEach(function (z) { var k = String(z.post_to) + '|' + (/^[A-Z][A-Z0-9]{2}$/.test(String(z.stock_code)) ? '3' : 'dai'); dem[k] = (dem[k] || 0) + 1; });
    r.vps_mau = d.slice(0, 2); r.vps_dem = dem; } catch (e) { r.vps_loi = String(e); }
  r.ro = CK_ro_(CK_docDM_()).length;
  Logger.log(JSON.stringify(r)); return r;
}
function CK_ro_(dm) {
  var P = PropertiesService.getScriptProperties(), luu = null;
  try { luu = JSON.parse(P.getProperty('CK_RO2') || 'null'); } catch (err) { }
  if (!luu || Date.now() - luu.t > 3 * 864e5) {
    var dss = CK_danhSachSan_(), san = dss.ds;
    var ds = san.concat(CK_nhom_('VN100'), CK_nhom_('HNX30'));
    if (ds.length > 50) { luu = { t: Date.now(), ds: ds, san: san.length, nguon: dss.nguon }; P.setProperty('CK_RO2', JSON.stringify(luu)); }
    else if (!luu) luu = { t: 0, ds: ds };
  }
  var s = {}; CK_roMacDinh_().concat(luu.ds || [], CK_maDanhMuc_(dm)).forEach(function (m) { if (/^[A-Z][A-Z0-9]{2}$/.test(m)) s[m] = 1; });
  return Object.keys(s).sort();
}

/* ---------------- SHEET ---------------- */
function CK_ss_() { return SpreadsheetApp.openById(CK_SID); }
function CK_tab_(ten, dau) { var ss = CK_ss_(), sh = ss.getSheetByName(ten); if (!sh) { sh = ss.insertSheet(ten); if (dau) sh.getRange(1, 1, 1, dau.length).setValues([dau]).setFontWeight('bold'); } return sh; }
function CK_docDM_() { try { var v = CK_tab_('CK_DanhMuc').getRange('A1').getValue(); return v ? JSON.parse(v) : {}; } catch (err) { return {}; } }
function CK_maDanhMuc_(dm) { var s = {}; ((dm && dm.giu) || []).forEach(function (p) { if (p && p.ma) s[String(p.ma).toUpperCase()] = 1; }); ((dm && dm.theo) || []).forEach(function (m) { if (m) s[String(m).toUpperCase()] = 1; }); return Object.keys(s); }
/* đọc toàn bộ tab nến → {mã: {r: dòng, d: nến 1D, h: nến 1H}} */
function CK_docNen_(chi1D) {
  var sh = CK_tab_('CK_Nen', ['Mã', 'Ngành', 'Cập nhật', 'Nến 1D (JSON)', 'Nến 1H (JSON)']), L = sh.getLastRow(), o = {};
  if (L < 2) return o;
  var v = sh.getRange(2, 1, L - 1, chi1D ? 4 : 5).getValues();
  v.forEach(function (r, i) { if (!r[0]) return; var x = { r: i + 2, nganh: r[1] }; try { x.d = r[3] ? CK.tuCot(JSON.parse(r[3])) : []; } catch (err) { x.d = []; } if (!chi1D) { try { x.h = r[4] ? CK.tuCot(JSON.parse(r[4])) : []; } catch (err) { x.h = []; } } o[r[0]] = x; });
  return o;
}
function CK_ghiNen_(d1, h1) {                               /* bản 336: ghi theo khối (≈700 mã) thay vì từng ô */
  var sh = CK_tab_('CK_Nen', ['Mã', 'Ngành', 'Cập nhật', 'Nến 1D (JSON)', 'Nến 1H (JSON)']), L = sh.getLastRow(), dong = {}, NGM = CK_nganhMap_();
  if (L >= 2) sh.getRange(2, 1, L - 1, 1).getValues().forEach(function (r, i) { if (r[0]) dong[r[0]] = i + 2; });
  var bay = Utilities.formatDate(new Date(), CK_TZ, 'dd/MM HH:mm'), moi = [];
  var ma = {}; Object.keys(d1 || {}).concat(Object.keys(h1 || {})).forEach(function (m) { ma[m] = 1; });
  var nD = Object.keys(d1 || {}).filter(function (m) { return dong[m]; }).length;
  if (L >= 2 && nD > 40) {                                    /* nhiều mã: đọc cột C, D một lần, thay, ghi lại một lần */
    var cd = sh.getRange(2, 3, L - 1, 2).getValues();
    Object.keys(d1).forEach(function (m) { var r = dong[m]; if (r) { cd[r - 2][0] = bay; cd[r - 2][1] = JSON.stringify(CK.sangCot(d1[m])); } });
    sh.getRange(2, 3, L - 1, 2).setValues(cd);
    Object.keys(h1 || {}).forEach(function (m) { var r = dong[m]; if (r) sh.getRange(r, 5).setValue(JSON.stringify(CK.sangCot(h1[m]))); });
    Object.keys(ma).forEach(function (m) { if (!dong[m]) moi.push([m, CK_nganh_(m, NGM), bay, d1[m] ? JSON.stringify(CK.sangCot(d1[m])) : '', h1 && h1[m] ? JSON.stringify(CK.sangCot(h1[m])) : '']); });
  } else Object.keys(ma).forEach(function (m) {
    var r = dong[m], c1 = d1 && d1[m] ? JSON.stringify(CK.sangCot(d1[m])) : null, ch = h1 && h1[m] ? JSON.stringify(CK.sangCot(h1[m])) : null;
    if (r) { sh.getRange(r, 3).setValue(bay); if (c1) sh.getRange(r, 4).setValue(c1); if (ch) sh.getRange(r, 5).setValue(ch); }
    else moi.push([m, CK_nganh_(m, NGM), bay, c1 || '', ch || '']);
  });
  if (moi.length) sh.getRange(sh.getLastRow() + 1, 1, moi.length, 5).setValues(moi);
}

/* bản 336: tổng hợp dài (≈700 mã) → chia nhiều ô C1, C2… (mỗi ô ≤ 45.000 kí tự); A1 ghi {"__parts": n} để app ghép lại */
function CK_ghiDai_(sh, o) {
  var s = JSON.stringify(o), GH = 45000, n = Math.max(1, Math.ceil(s.length / GH)), ph = [];
  for (var i = 0; i < n; i++) ph.push([s.slice(i * GH, (i + 1) * GH)]);
  var cu = sh.getLastRow(); if (cu > n) sh.getRange(n + 1, 3, cu - n, 1).clearContent();
  sh.getRange(1, 3, n, 1).setNumberFormat('@').setValues(ph);
  sh.getRange('A1').setValue(JSON.stringify({ __parts: n, t: o.t, so: (o.ds || []).length }));
}
/* bản 335: 1 ô Google Sheet tối đa 50.000 kí tự → rút gọn dần (lý do ngắn lại, bỏ lý do của mã không có tín hiệu) cho vừa 1 ô */
function CK_vuaO_(o) {
  var s = JSON.stringify(o), GH = 49000; if (s.length <= GH || !o.ds) return s;
  var buoc = [
    function (x) { x.ly = (x.ly || []).slice(0, 2).map(function (t) { return String(t).slice(0, 90); }); },
    function (x) { if (x.th !== 'MUA' && x.th !== 'THEO DÕI' && x.th !== 'BÁN') x.ly = []; },
    function (x) { x.ly = x.th === 'MUA' ? (x.ly || []).slice(0, 1) : []; },
    function (x) { if (x.ls) x.ls = { so: x.ls.so, tiLe: x.ls.tiLe == null ? null : +(+x.ls.tiLe).toFixed(2), kyVong: x.ls.kyVong == null ? null : +(+x.ls.kyVong).toFixed(2) }; }
  ];
  for (var i = 0; i < buoc.length && s.length > GH; i++) { o.ds.forEach(buoc[i]); s = JSON.stringify(o); }
  while (s.length > GH && o.ds.length) { o.ds.pop(); o.bot = (o.bot || 0) + 1; s = JSON.stringify(o); }   // cuối cùng: bỏ mã điểm thấp nhất (ds đã xếp theo tín hiệu, điểm)
  return s;
}

/* ---------------- TỔNG HỢP TÍN HIỆU ---------------- */
function CK_tongHop_() {
  var N = CK_docNen_(true), vni = N.VNINDEX ? N.VNINDEX.d : [], ds = [], dm = CK_docDM_();
  Object.keys(N).forEach(function (m) {
    if (/INDEX$/.test(m)) return; var n = N[m].d; if (!n || n.length < 70) return;
    var A; try { A = CK.phanTich(n, vni); } catch (err) { return; } if (!A.g) return; var g = A.g;
    ds.push({ m: m, n: N[m].nganh, gia: g.gia, doi: +g.doi.toFixed(2), th: g.th, dm: g.diem, s: g.setup, kh: { vao: g.kh.vao, sl: g.kh.sl, tp1: g.kh.tp1, tp2: g.kh.tp2 }, ly: g.ly.slice(0, 3), ls: g.lichSu, ng: g.ngay });
  });
  var ord = { 'MUA': 0, 'THEO DÕI': 1, 'CHỜ': 2, 'BÁN': 3 };
  ds.sort(function (a, b) { return (ord[a.th] - ord[b.th]) || (b.dm - a.dm); });
  var vt = null;
  if (vni && vni.length > 60) { var c = vni.map(function (x) { return x.c; }), e50 = CK.ema(c, 50), e20 = CK.ema(c, 20), L = c.length - 1;
    vt = { gia: c[L], doi: +((c[L] / c[L - 1] - 1) * 100).toFixed(2), e50: Math.round(e50[L]), tot: c[L] > e50[L], xau: c[L] < e50[L] && e20[L] < e50[L], ng: CK.ngay(vni[L].t) }; }
  var ngh = []; try { ngh = CK_chiSoNganh_(N, ds); } catch (err) { Logger.log('Chỉ số ngành lỗi: ' + err); }
  var P = PropertiesService.getScriptProperties(), th = { t: Date.now(), vni: vt, ds: ds, ngh: ngh, nguon: { d: JSON.parse(P.getProperty('CK_NGUON_1D') || 'null'), h: JSON.parse(P.getProperty('CK_NGUON_1H') || 'null') } };
  var sh = CK_tab_('CK_TongHop'); CK_ghiDai_(sh, th);
  /* bảng dễ đọc cho thầy */
  var tb = CK_tab_('CK_TinHieu'); tb.clear();
  var rows = [['Mã', 'Ngành', 'Giá', '% ngày', 'Tín hiệu', 'Điểm', 'Điểm vào', 'Vùng mua', 'Cắt lỗ', 'Chốt lời 1', 'Chốt lời 2', 'Lịch sử tín hiệu (1 năm)', 'Đang giữ?']];
  var giu = {}; (dm.giu || []).forEach(function (p) { giu[p.ma] = 1; });
  ds.forEach(function (x) { rows.push([x.m, x.n, x.gia, x.doi / 100, x.th, x.dm, x.s, x.kh.vao[0] + ' – ' + x.kh.vao[1], x.kh.sl, x.kh.tp1, x.kh.tp2, x.ls && x.ls.so ? x.ls.so + ' lệnh, thắng ' + Math.round(x.ls.tiLe * 100) + '%, ' + (x.ls.kyVong > 0 ? '+' : '') + x.ls.kyVong.toFixed(2) + 'R/lệnh' : '—', giu[x.m] ? 'Đang giữ' : '']); });
  tb.getRange(1, 1, rows.length, rows[0].length).setValues(rows); tb.getRange(1, 1, 1, rows[0].length).setFontWeight('bold').setBackground('#0C447C').setFontColor('#ffffff');
  if (rows.length > 1) { tb.getRange(2, 4, rows.length - 1, 1).setNumberFormat('0.00%'); tb.getRange(2, 3, rows.length - 1, 1).setNumberFormat('#,##0'); tb.getRange(2, 9, rows.length - 1, 3).setNumberFormat('#,##0'); }
  tb.setFrozenRows(1);
  return th;
}

/* ---------------- CẢNH BÁO CỔ PHIẾU ĐANG GIỮ ---------------- */
function CK_canhBao_(chiGap) {
  var dm = CK_docDM_(), giu = (dm.giu || []).filter(function (p) { return p && p.ma && +p.gia_mua > 0; });
  if (!giu.length) return 0;
  var N = CK_docNen_(true), vni = N.VNINDEX ? N.VNINDEX.d : [], nk = CK_tab_('CK_NhatKy', ['Thời điểm', 'Mã', 'Loại', 'Nội dung', 'Khoá']), daCo = {}, L = nk.getLastRow();
  if (L >= 2) nk.getRange(Math.max(2, L - 500), 5, Math.min(L - 1, 501), 1).getValues().forEach(function (r) { daCo[r[0]] = 1; });
  var tin = [], ghi = [], bay = Utilities.formatDate(new Date(), CK_TZ, 'dd/MM/yyyy HH:mm');
  giu.forEach(function (p) {
    var x = N[p.ma]; if (!x || !x.d || x.d.length < 70) return;
    var K = CK.kiemTraGiu(p, x.d, vni), ng = CK.ngay(x.d[x.d.length - 1].t);
    K.ev.forEach(function (e) {
      if (chiGap && e.muc < 2) return;
      var khoa = (e.k === 'HV' || e.k === 'TS' ? (p.id || p.ma) + '|' + e.k + '|' + (e.k === 'TS' ? Math.round(K.gia / 1000) : '') : ng + '|' + (p.id || p.ma) + '|' + e.k);
      if (daCo[khoa]) return; daCo[khoa] = 1;
      tin.push({ ma: p.ma, e: e, K: K, p: p }); ghi.push([bay, p.ma, e.k, e.t, khoa]);
    });
  });
  if (!tin.length) return 0;
  nk.getRange(nk.getLastRow() + 1, 1, ghi.length, 5).setValues(ghi);
  var gap = tin.some(function (x) { return x.e.muc >= 3; }), dsMa = {}; tin.forEach(function (x) { dsMa[x.ma] = 1; });
  var tieuDe = (gap ? '🔴 ' : '🔔 ') + '[Chứng khoán] ' + Object.keys(dsMa).join(', ') + ' – ' + tin.map(function (x) { return { SL: 'chạm cắt lỗ', TP1: 'chạm chốt lời 1', TP2: 'chạm chốt lời 2', E50: 'gãy EMA50', BAN: 'tín hiệu bán', HV: 'dời SL về hoà vốn', TS: 'nâng cắt lỗ' }[x.e.k]; }).filter(function (v, i, a) { return a.indexOf(v) === i; }).join(', ');
  var html = '<div style="font-family:Arial,sans-serif;max-width:640px"><h2 style="color:#0C447C;margin:0 0 8px">Cảnh báo cổ phiếu thầy đang giữ</h2><p style="color:#555;margin:0 0 14px">' + bay + '</p>' +
    tin.map(function (x) { var c = x.e.muc >= 3 ? '#A32D2D' : x.e.muc === 2 ? '#854F0B' : '#185FA5';
      return '<div style="border-left:4px solid ' + c + ';padding:8px 12px;margin:0 0 10px;background:#f7f7f7"><b style="font-size:16px">' + x.ma + '</b> · giá ' + x.K.gia.toLocaleString('vi-VN') + ' · ' + (x.K.lai >= 0 ? '+' : '') + x.K.lai.toFixed(1) + '%' + (x.K.R != null ? ' (' + (x.K.R >= 0 ? '+' : '') + x.K.R.toFixed(1) + 'R)' : '') +
        '<br><span style="color:' + c + '">' + x.e.t + '</span><br><span style="color:#777;font-size:13px">Giá vốn ' + (+x.p.gia_mua).toLocaleString('vi-VN') + ' · KL ' + (+x.p.kl || 0).toLocaleString('vi-VN') + ' · Cắt lỗ ' + (+x.p.sl || 0).toLocaleString('vi-VN') + '</span></div>'; }).join('') +
    '<p><a href="' + CK_APP + '" style="background:#0C447C;color:#fff;padding:10px 16px;border-radius:8px;text-decoration:none">Mở app Đầu tư</a> &nbsp; <a href="https://s24.mbs.com.vn" style="color:#0C447C">Vào sàn MBS</a></p>' +
    '<p style="color:#888;font-size:12px">Trợ lý tự động tính từ giá thật, không dùng API Claude. Đây là tín hiệu kỹ thuật để thầy tham khảo, thầy tự quyết định lệnh.</p></div>';
  MailApp.sendEmail({ to: Session.getEffectiveUser().getEmail(), subject: tieuDe.slice(0, 240), htmlBody: html, name: 'Trợ lý Đầu tư' });
  return tin.length;
}

/* ---------------- VIỆC CHẠY TỰ ĐỘNG ---------------- */
function CK_gioVN_() { var d = new Date(), s = Utilities.formatDate(d, CK_TZ, 'u H m'); var p = s.split(' '); return { thu: +p[0], gio: +p[1], phut: +p[2] }; } /* thu: 1=T2 … 7=CN */
function CK_trongPhien() {
  var g = CK_gioVN_(); if (g.thu > 5 || g.gio < 9 || g.gio > 15) return;
  var dm = CK_docDM_(), ma = CK_maDanhMuc_(dm); if (!ma.length) return;
  var d1 = CK_lay_(ma.concat(['VNINDEX']), '1D'), h1 = CK_lay_(ma, '1H');
  CK_ghiNen_(d1, h1); CK_tongHop_(); CK_canhBao_(true);
}
function CK_cuoiNgay() {
  var g = CK_gioVN_(); if (g.thu > 5) return;
  CK_capNhatHet_(); CK_canhBao_(false);
}
function CK_capNhatHet_() {
  var dm = CK_docDM_(), ro = CK_ro_(dm), ma = CK_maDanhMuc_(dm);
  var d1 = CK_lay_(ro.concat(['VNINDEX', 'HNXINDEX']), '1D'), h1 = ma.length ? CK_lay_(ma, '1H') : {};
  CK_ghiNen_(d1, h1); try { CK_capNhatNganh_(); } catch (err) { Logger.log(err); } return CK_tongHop_();
}
function CK_xuLyMoi() {
  var g = CK_gioVN_(); if (g.gio < 7 || g.gio >= 22) return;
  var dm = CK_docDM_(), ma = CK_maDanhMuc_(dm); if (!ma.length) return;
  var sh = CK_tab_('CK_Nen', ['Mã', 'Ngành', 'Cập nhật', 'Nến 1D (JSON)', 'Nến 1H (JSON)']), L = sh.getLastRow(), co = {};
  if (L >= 2) sh.getRange(2, 1, L - 1, 5).getValues().forEach(function (r) { if (r[0] && r[3]) co[r[0]] = { h: !!r[4] }; });
  var thieu = ma.filter(function (m) { return !co[m] || !co[m].h; });
  var yc = String(dm.lamMoi || '');  /* app bấm "Làm mới ngay" */
  var P = PropertiesService.getScriptProperties(), cu = P.getProperty('CK_LAMMOI') || '';
  if (!thieu.length && (!yc || yc === cu)) return;
  if (yc) P.setProperty('CK_LAMMOI', yc);
  var lay = thieu.length && yc === cu ? thieu : ma;
  CK_ghiNen_(CK_lay_(lay.concat(['VNINDEX']), '1D'), CK_lay_(lay, '1H')); CK_tongHop_();
}
function CK_quetTuan() {
  var th = CK_capNhatHet_(), ds = th.ds.filter(function (x) { return x.th === 'MUA' || (x.th === 'THEO DÕI' && x.dm >= 65); }).slice(0, 10);
  var tq = { t: Date.now(), vni: th.vni, ds: ds };
  CK_tab_('CK_TongHop').getRange('A2').setValue(CK_vuaO_(tq));
  var vn = th.vni, f = function (x) { return (+x).toLocaleString('vi-VN'); };
  var html = '<div style="font-family:Arial,sans-serif;max-width:720px"><h2 style="color:#0C447C;margin:0">Cổ phiếu tiềm năng tuần này</h2>' +
    '<p style="color:#555">Quét ' + th.ds.length + ' mã (toàn bộ sàn HOSE, HNX và danh mục của thầy) theo khung ngày, trung hạn. ' + (vn ? 'VN-Index ' + f(Math.round(vn.gia)) + ' – ' + (vn.tot ? 'trên EMA50, thị trường thuận.' : vn.xau ? '<b style="color:#A32D2D">dưới EMA50, thị trường xấu – nên giải ngân ít, ưu tiên giữ tiền.</b>' : 'trung tính.') : '') + '</p>' +
    (ds.length ? '<table style="border-collapse:collapse;width:100%;font-size:14px"><tr style="background:#0C447C;color:#fff"><th style="padding:6px;text-align:left">Mã</th><th style="padding:6px">Tín hiệu</th><th style="padding:6px">Điểm</th><th style="padding:6px">Vùng mua</th><th style="padding:6px">Cắt lỗ</th><th style="padding:6px">Chốt lời 1 / 2</th></tr>' +
      ds.map(function (x, i) { return '<tr style="background:' + (i % 2 ? '#f4f6f9' : '#fff') + '"><td style="padding:6px"><b>' + x.m + '</b><br><span style="color:#777;font-size:12px">' + x.n + ' · ' + (x.s || '') + '</span></td><td style="padding:6px;text-align:center;color:' + (x.th === 'MUA' ? '#27500A' : '#854F0B') + '"><b>' + x.th + '</b></td><td style="padding:6px;text-align:center">' + x.dm + '</td><td style="padding:6px;text-align:center">' + f(x.kh.vao[0]) + '–' + f(x.kh.vao[1]) + '</td><td style="padding:6px;text-align:center;color:#A32D2D">' + f(x.kh.sl) + '</td><td style="padding:6px;text-align:center;color:#27500A">' + f(x.kh.tp1) + ' / ' + f(x.kh.tp2) + '</td></tr>'; }).join('') + '</table>'
      : '<p><b>Tuần này không có mã nào đạt chuẩn mua.</b> Đứng ngoài cũng là một quyết định đúng.</p>') +
    '<p><a href="' + CK_APP + '" style="background:#0C447C;color:#fff;padding:10px 16px;border-radius:8px;text-decoration:none">Mở app xem biểu đồ</a></p>' +
    '<p style="color:#888;font-size:12px">Điểm 0–100 tính từ xu hướng (EMA20/50/200), động lượng (RSI, MACD), ADX, khối lượng, điểm vào và VN-Index. Không dùng API Claude. Tín hiệu kỹ thuật để tham khảo – thầy tự quyết định.</p></div>';
  MailApp.sendEmail({ to: Session.getEffectiveUser().getEmail(), subject: '📈 [Chứng khoán] Tiềm năng tuần ' + Utilities.formatDate(new Date(), CK_TZ, 'dd/MM') + ': ' + (ds.length ? ds.map(function (x) { return x.m; }).join(', ') : 'không có mã đạt chuẩn'), htmlBody: html, name: 'Trợ lý Đầu tư' });
}

/* ▶ CHẠY 1 LẦN: tạo tab, đặt lịch tự động, lấy dữ liệu lần đầu */
function CK_caiDat() {
  CK_tab_('CK_DanhMuc'); CK_tab_('CK_TongHop'); CK_tab_('CK_NhatKy', ['Thời điểm', 'Mã', 'Loại', 'Nội dung', 'Khoá']);
  CK_tab_('CK_Nen', ['Mã', 'Ngành', 'Cập nhật', 'Nến 1D (JSON)', 'Nến 1H (JSON)']); CK_tab_('CK_TinHieu');
  ScriptApp.getProjectTriggers().forEach(function (t) { if (/^CK_/.test(t.getHandlerFunction())) ScriptApp.deleteTrigger(t); });
  ScriptApp.newTrigger('CK_trongPhien').timeBased().everyHours(1).create();
  ScriptApp.newTrigger('CK_cuoiNgay').timeBased().everyDays(1).atHour(15).nearMinute(30).inTimezone(CK_TZ).create();
  ScriptApp.newTrigger('CK_quetTuan').timeBased().onWeekDay(ScriptApp.WeekDay.SATURDAY).atHour(8).inTimezone(CK_TZ).create();
  ScriptApp.newTrigger('CK_xuLyMoi').timeBased().everyMinutes(10).create();
  var th = CK_capNhatHet_(), P = PropertiesService.getScriptProperties();
  Logger.log('✅ CÀI XONG. Đã lấy ' + th.ds.length + ' mã. VN-Index: ' + (th.vni ? th.vni.gia : 'chưa lấy được') +
    '\nNguồn 1D: ' + P.getProperty('CK_NGUON_1D') + '\nTín hiệu MUA hôm nay: ' + th.ds.filter(function (x) { return x.th === 'MUA'; }).map(function (x) { return x.m; }).join(', ') +
    '\nLịch tự động: mỗi giờ trong phiên · 15h30 thứ 2–6 · 8h thứ 7 quét tiềm năng · 10 phút xử lý mã mới.');
}
/* chạy tay để kiểm tra nguồn dữ liệu */
function CK_kiemTraNguon() {
  var a = CK_vci_(['FPT', 'VNINDEX'], 'ONE_DAY', 5), b = CK_dnse_(['FPT', 'VNINDEX'], '1D');
  Logger.log('Vietcap: ' + JSON.stringify(Object.keys(a).map(function (m) { return m + ' ' + a[m].length + ' nến, đóng cửa ' + a[m][a[m].length - 1].c; })) +
    '\nDNSE: ' + JSON.stringify(Object.keys(b).map(function (m) { return m + ' ' + b[m].length + ' nến, đóng cửa ' + b[m][b[m].length - 1].c; })));
}
