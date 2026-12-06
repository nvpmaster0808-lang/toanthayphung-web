/* =====================================================================
   CÔNG CỤ GIẢNG DẠY – ĐỢT 1 (bản 159): TÍCH PHÂN THỰC TẾ 12 + HÌNH HỌC KHÔNG GIAN
   Mỗi công cụ: tham số (sửa được) → đề + lời giải từng bước (tính chính xác bằng phân số / căn) + hình động.
   Lời giải bám SGK Kết nối tri thức. Thêm công cụ: viết thêm 1 phần tử vào mảng CC.TOOLS.
   ===================================================================== */
(function (W) {
  'use strict';
  const { q, poly, rtex, rval, soVN, lamTron, LAM_TRON, gocTex, veTronXoay, veDaDien, MAU, v3 } = W.CC;
  const R = String.raw;
  const n = x => soVN(q(x).v(), 4);                   // số hiển thị trong chữ
  const nt = x => soVN(q(x).v(), 4, true);            // số trong công thức
  const par = x => (q(x).isInt() && q(x).sign() >= 0) ? q(x).tex() : R`\left(${q(x).tex()}\right)`;
  const LIT = { mm: 1e-6, cm: 1e-3, dm: 1, m: 1e3 };
  const U3 = u => R`\ \text{${u}}^3`;
  const N12_13 = { lop: 12, chuong: 'Chương IV. Nguyên hàm và tích phân', bai: 'Bài 13. Ứng dụng hình học của tích phân' };
  const N12_12 = { lop: 12, chuong: 'Chương IV. Nguyên hàm và tích phân', bai: 'Bài 12. Tích phân' };
  const N11 = b => ({ lop: 11, chuong: 'Chương VII. Quan hệ vuông góc trong không gian', bai: b });
  const N12_HH = { lop: 12, chuong: 'Ôn thi TN THPT – Hình học không gian', bai: 'Góc, khoảng cách, thể tích' };
  const P_U = { k: 'u', ten: 'Đơn vị độ dài', kieu: 'chon', opts: ['cm', 'dm', 'm'] };
  const P_LT = { k: 'lt', ten: 'Làm tròn đến', kieu: 'chon', opts: Object.keys(LAM_TRON) };
  const P_RA = { k: 'ra', ten: 'Đáp số theo', kieu: 'chon', opts: ['lít', 'đơn vị khối'] };
  const DP = lt => LAM_TRON[lt];
  /* đổi thể tích (hệ số của π, đơn vị u³) → câu đổi đơn vị + đáp số */
  function doiTT(vq, u, ra, lt, pi = true) {
    const v = (pi ? Math.PI : 1) * q(vq).v(), dp = DP(lt);
    if (ra === 'lít') {
      const L = v * LIT[u], dong = u === 'cm' ? R`Vì $1\ \text{dm}^3 = 1000\ \text{cm}^3 = 1$ lít nên` : u === 'dm' ? R`Vì $1\ \text{dm}^3 = 1$ lít nên` : u === 'm' ? R`Vì $1\ \text{m}^3 = 1000$ lít nên` : R`Vì $1$ lít $= 10^6\ \text{mm}^3$ nên`;
      return { v, ans: lamTron(L, lt), unit: 'lít', dong: `${dong} $V \\approx ${soVN(lamTron(L, lt), dp, true)}$ lít.`, dp };
    }
    return { v, ans: lamTron(v, lt), unit: u + '³', dong: '', dp };
  }
  /* khung kích thước: thước đo dọc bên trái (toạ độ màn hình) */
  function thuocDoc(V, zTop, zBot, xLeft, txt) {
    const a = V.P([0, 0, zTop]), b = V.P([0, 0, zBot]), x = xLeft, c = V.ctx; c.save(); c.strokeStyle = MAU.net; c.lineWidth = 1.2;
    c.beginPath(); c.moveTo(x, a[1]); c.lineTo(x, b[1]); c.moveTo(x - 6, a[1]); c.lineTo(x + 6, a[1]); c.moveTo(x - 6, b[1]); c.lineTo(x + 6, b[1]); c.stroke(); c.restore();
    V.text(txt, x - 8, (a[1] + b[1]) / 2, { al: 'r', it: false, s: 16 });
  }
  const leftOf = (V, r) => V.cx - r * V.k * 1.08 - 22;
  /* trục toạ độ của vật tròn xoay: Ox đứng, Oy ngang */
  function trucXoay(V, z0, z1, rY, ticks) {
    V.arrow([0, 0, z0], [0, 0, z1], { w: 1.3 }); V.label('x', [0, 0, z1], 12, 2, { s: 18 });
    V.arrow([0, 0, 0], [rY, 0, 0], { w: 1.3 }); V.label('y', [rY, 0, 0], 4, 14, { s: 18 });
    V.label('O', [0, 0, 0], -12, 12, { s: 17 }); (ticks || []).forEach(([z, t]) => { V.dot([0, 0, z]); V.label(t, [0, 0, z], -20, 0, { it: false, s: 14 }); });
  }

  /* ================== 1. THÙNG / LU / TRỐNG CẠNH PARABOL ================== */
  const thung = {
    id: 'thung-parabol', noi: [N12_13], muc: 'VD', dang: 'Thể tích vật thể tròn xoay thực tế – đường sinh parabol',
    ten: 'Thực tế: thùng rượu, lu sành, trống', mo: 'Thùng phình giữa, mặt cắt qua trục là parabol – kéo mặt cắt, quay đường sinh 360°.',
    params: [{ k: 'vat', ten: 'Vật', kieu: 'chon', opts: ['thùng rượu', 'lu sành đựng nước', 'chiếc trống', 'thùng gỗ'] }, P_U,
      { k: 'r', ten: 'Bán kính đáy', kieu: 'so', buoc: 1, min: 0.1 }, { k: 'R', ten: 'Bán kính mặt cắt chính giữa', kieu: 'so', buoc: 1, min: 0.1 },
      { k: 'h', ten: 'Chiều cao', kieu: 'so', buoc: 1, min: 0.1 }, P_RA, P_LT],
    presets: [
      { ten: 'Thùng rượu: đáy 30 cm, giữa 40 cm, cao 100 cm', p: { vat: 'thùng rượu', u: 'cm', r: 30, R: 40, h: 100, ra: 'lít', lt: 'hàng phần mười' } },
      { ten: 'Lu sành: đáy 20 cm, giữa 30 cm, cao 60 cm', p: { vat: 'lu sành đựng nước', u: 'cm', r: 20, R: 30, h: 60, ra: 'lít', lt: 'hàng phần mười' } },
      { ten: 'Trống: mặt 25 cm, giữa 30 cm, cao 50 cm', p: { vat: 'chiếc trống', u: 'cm', r: 25, R: 30, h: 50, ra: 'lít', lt: 'hàng phần mười' } },
      { ten: 'Thùng gỗ: đáy 3 dm, giữa 3,5 dm, cao 8 dm', p: { vat: 'thùng gỗ', u: 'dm', r: 3, R: 3.5, h: 8, ra: 'lít', lt: 'hàng phần trăm' } }],
    kiem(p) { if (q(p.r).eq(p.R)) return 'Bán kính đáy và bán kính giữa phải khác nhau (bằng nhau là hình trụ).'; },
    build(p) {
      const r = q(p.r), Rr = q(p.R), h = q(p.h), m = h.div(2), a = r.sub(Rr).div(m.pow(2)), u = p.u, vat = p.vat;
      const c4 = a.pow(2), c2 = a.mul(Rr).mul(2), c0 = Rr.pow(2);
      const vq = c4.div(5).mul(m.pow(5)).add(c2.div(3).mul(m.pow(3))).add(c0.mul(m)).mul(2), D = doiTT(vq, u, p.ra, p.lt);
      const de = `Một ${vat} có bán kính hai đáy bằng ${n(r)} ${u}, bán kính mặt cắt chính giữa (cách đều hai đáy) bằng ${n(Rr)} ${u}, chiều cao ${n(h)} ${u}. Mặt phẳng chứa trục cắt mặt xung quanh của ${vat} theo các đường parabol.<br><b>Tính thể tích ${vat}</b> (đơn vị ${D.unit}, làm tròn kết quả đến ${p.lt}).`;
      const yx = poly([[a, 'x^2'], [Rr, '']]);
      const steps = [
        { t: 'Hệ trục, đường sinh', h: R`Chọn trục $Ox$ là trục của ${vat}, gốc $O$ ở tâm mặt cắt chính giữa. Đường sinh: $y = ax^2 + ${Rr.tex()}$.<br>Parabol đi qua mép đáy $\left(${m.tex()};\,${r.tex()}\right)$ nên $a\cdot ${par(m)}^2 + ${Rr.tex()} = ${r.tex()} \Rightarrow a = ${a.tex()}$.<br>Vậy $y = ${yx},\quad -${m.tex()} \le x \le ${m.tex()}$.` },
        { t: 'Công thức', h: R`Thể tích khối tròn xoay khi quay đường sinh quanh $Ox$:\[V = \pi\int_{-${m.tex()}}^{${m.tex()}}\left(${yx}\right)^2 dx.\]` },
        { t: 'Tính, đổi đơn vị', h: R`\[V = \pi\int_{-${m.tex()}}^{${m.tex()}}\left(${poly([[c4, 'x^4'], [c2, 'x^2'], [c0, '']])}\right)dx\]\[= \pi\left(${poly([[c4.div(5), 'x^5'], [c2.div(3), 'x^3'], [c0, 'x']])}\right)\Bigg|_{-${m.tex()}}^{${m.tex()}}\]\[= ${vq.tex(1)}\pi \approx ${soVN(D.v, 2, true)}${U3(u)}.\]${D.dong}` }];
      const dap = `Thể tích ${vat} khoảng <b>${soVN(D.ans, D.dp)} ${D.unit}</b>.`;
      const mv = m.v(), Rv = Rr.v(), rv = r.v(), av = a.v(), f = z => av * z * z + Rv, RM = Math.max(Rv, rv);
      return { de, steps, dap, sliders: [
        { k: 'x', ten: 'Vị trí cắt x', min: -mv, max: mv, buoc: mv / 100, v: mv * 0.06, tu: 2, fmt: v => `${soVN(v, 1)} ${u} (S = ${soVN(Math.PI * f(v) ** 2, 1)} ${u}²)` },
        { k: 'phi', ten: 'Góc quay', min: 0, max: 360, buoc: 1, v: 360, fmt: v => Math.round(v) + '°' }],
        scene(V, st, s) {
          V.fit(Math.max(mv * 1.25, RM * 1.6), [0, 0, 0]);
          veTronXoay(V, { f, z0: -mv, z1: mv, capTop: true, capBot: true, phi: s.phi, cut: st >= 2 ? s.x : null, sinh: st >= 1 });
          if (st === 0) {
            thuocDoc(V, mv, -mv, leftOf(V, RM), `${n(h)} ${u}`);
            V.line([[0, 0, 0], [Rv, 0, 0]], { dash: 1 }); V.dot([0, 0, 0]); V.label(`${n(Rr)} ${u}`, [Rv, 0, 0], 40, -10, { it: false });
            V.line([[0, 0, -mv], [rv, 0, -mv]], { dash: 1 }); V.dot([0, 0, -mv]); V.label(`${n(r)} ${u}`, [rv, 0, -mv], 40, 8, { it: false });
          } else {
            trucXoay(V, -mv * 1.2, mv * 1.32, RM * 1.5, [[mv, n(m)], [-mv, '−' + n(m)]]);
            V.label('Đường sinh', [f(mv * 0.45), 0, mv * 0.45], 52, 0, { c: MAU.do, it: false, s: 15 });
            if (st >= 2) { const rx = f(s.x); V.text(`S ≈ ${soVN(Math.PI * rx * rx, 1)} ${u}²`, 14, 22, { al: 'l', c: MAU.vang, s: 17 }); V.text(`R ≈ ${soVN(rx, 2)} ${u}`, V.w - 14, 22, { al: 'r', c: MAU.vang, s: 17 }); }
            if (st >= 3) V.text(`V ≈ ${soVN(D.ans, D.dp)} ${D.unit}`, 14, V.h - 20, { al: 'l', c: MAU.do, s: 19, it: false });
          }
        } };
    } };

  /* ================== 2. CHÉN / BÁT LÒNG PARABOL ================== */
  const chen = {
    id: 'chen-parabol', noi: [N12_13], muc: 'TH', dang: 'Thể tích vật thể tròn xoay thực tế – đường sinh parabol',
    ten: 'Thực tế: lòng chén, bát, ly parabol', mo: 'Lòng chén là mặt tròn xoay tạo bởi cung parabol – thể tích = nửa hình trụ.',
    params: [{ k: 'vat', ten: 'Vật', kieu: 'chon', opts: ['cái chén', 'cái bát', 'chiếc ly'] }, P_U,
      { k: 'D', ten: 'Đường kính miệng', kieu: 'so', buoc: 1, min: 0.1 }, { k: 'd', ten: 'Độ sâu lòng', kieu: 'so', buoc: 1, min: 0.1 },
      { k: 'ra', ten: 'Đáp số theo', kieu: 'chon', opts: ['đơn vị khối', 'lít'] }, P_LT],
    presets: [
      { ten: 'Cái chén: miệng 8 cm, sâu 6 cm', p: { vat: 'cái chén', u: 'cm', D: 8, d: 6, ra: 'đơn vị khối', lt: 'hàng phần mười' } },
      { ten: 'Cái bát: miệng 14 cm, sâu 7 cm', p: { vat: 'cái bát', u: 'cm', D: 14, d: 7, ra: 'đơn vị khối', lt: 'hàng phần mười' } },
      { ten: 'Chiếc ly: miệng 6 cm, sâu 10 cm', p: { vat: 'chiếc ly', u: 'cm', D: 6, d: 10, ra: 'đơn vị khối', lt: 'hàng phần mười' } }],
    build(p) {
      const r = q(p.D).div(2), d = q(p.d), k = r.pow(2).div(d), vq = k.mul(d.pow(2)).div(2), u = p.u, vat = p.vat, D = doiTT(vq, u, p.ra, p.lt);
      const de = `Lòng của ${vat} là mặt tròn xoay tạo bởi một cung parabol quay quanh trục của nó. Miệng ${vat} là hình tròn đường kính ${n(p.D)} ${u}, lòng ${vat} sâu ${n(d)} ${u}.<br><b>Tính thể tích lòng ${vat}</b> (đơn vị ${D.unit}, làm tròn kết quả đến ${p.lt}).`;
      const steps = [
        { t: 'Hệ trục, đường sinh', h: R`Chọn trục $Ox$ là trục của ${vat} (hướng lên), gốc $O$ tại đáy lòng ${vat}. Thiết diện qua trục là parabol đỉnh $O$: $y^2 = kx$.<br>Miệng có bán kính $${r.tex()}$, cách đáy $${d.tex()}$ nên parabol qua $\left(${d.tex()};\,${r.tex()}\right)$: $${par(r)}^2 = k\cdot ${d.tex()} \Rightarrow k = ${k.tex()}$.<br>Vậy $y^2 = ${poly([[k, 'x']])},\quad 0 \le x \le ${d.tex()}$.` },
        { t: 'Công thức', h: R`\[V = \pi\int_{0}^{${d.tex()}} y^2\,dx = \pi\int_{0}^{${d.tex()}} ${poly([[k, 'x']])}\,dx.\]` },
        { t: 'Tính', h: R`\[V = \pi\cdot ${poly([[k.div(2), 'x^2']])}\Bigg|_{0}^{${d.tex()}} = ${vq.tex(1)}\pi \approx ${soVN(D.v, 2, true)}${U3(u)}.\]${D.dong || R`(Nhận xét: $V = \dfrac{1}{2}\pi r^2 d$ – bằng nửa thể tích hình trụ cùng miệng, cùng độ sâu.)`}` }];
      const dap = `Thể tích lòng ${vat} khoảng <b>${soVN(D.ans, D.dp)} ${D.unit}</b>.`;
      const dv = d.v(), rv = r.v(), kv = k.v(), f = z => Math.sqrt(Math.max(0, kv * z));
      return { de, steps, dap, sliders: [
        { k: 'x', ten: 'Vị trí cắt x', min: 0, max: dv, buoc: dv / 100, v: dv * 0.6, tu: 2, fmt: v => `${soVN(v, 1)} ${u} (S = ${soVN(Math.PI * kv * v, 1)} ${u}²)` },
        { k: 'phi', ten: 'Góc quay', min: 0, max: 360, buoc: 1, v: 360, fmt: v => Math.round(v) + '°' }],
        scene(V, st, s) {
          V.fit(Math.max(dv * 0.8, rv * 1.5), [0, 0, dv / 2]);
          veTronXoay(V, { f, z0: 0, z1: dv, capTop: false, capBot: false, phi: s.phi, cut: st >= 2 ? s.x : null, sinh: st >= 1, rings: 3 });
          if (st === 0) { V.line([[0, 0, dv], [rv, 0, dv]], { dash: 1 }); V.label(`${n(p.D)} ${u}`, [rv / 2, 0, dv], 0, -16, { it: false }); thuocDoc(V, dv, 0, leftOf(V, rv), `${n(d)} ${u}`); }
          else { trucXoay(V, -dv * 0.12, dv * 1.3, rv * 1.45, [[dv, n(d)]]); V.label('Đường sinh', [f(dv * 0.5), 0, dv * 0.5], 50, 0, { c: MAU.do, it: false, s: 15 });
            if (st >= 2) V.text(`S ≈ ${soVN(Math.PI * kv * s.x, 1)} ${u}²`, 14, 22, { al: 'l', c: MAU.vang, s: 17 });
            if (st >= 3) V.text(`V ≈ ${soVN(D.ans, D.dp)} ${D.unit}`, 14, V.h - 20, { al: 'l', c: MAU.do, s: 19, it: false }); }
        } };
    } };

  /* ================== 3. VẬT HÌNH ELIP TRÒN XOAY ================== */
  const elip = {
    id: 'elipsoid', noi: [N12_13], muc: 'TH', dang: 'Thể tích vật thể tròn xoay thực tế – đường sinh elip',
    ten: 'Thực tế: quả bóng bầu dục, bồn elip', mo: 'Khối tròn xoay sinh bởi elip quay quanh trục lớn: V = 4/3·π·a·b².',
    params: [{ k: 'vat', ten: 'Vật', kieu: 'chon', opts: ['quả bóng bầu dục', 'bồn chứa nước', 'quả trứng trang trí'] }, P_U,
      { k: 'L', ten: 'Chiều dài (trục lớn)', kieu: 'so', buoc: 1, min: 0.1 }, { k: 'Wd', ten: 'Chỗ rộng nhất (đường kính)', kieu: 'so', buoc: 1, min: 0.1 }, P_RA, P_LT],
    presets: [
      { ten: 'Bóng bầu dục: dài 28 cm, rộng 17 cm', p: { vat: 'quả bóng bầu dục', u: 'cm', L: 28, Wd: 17, ra: 'lít', lt: 'hàng phần trăm' } },
      { ten: 'Bồn nước: dài 4 m, rộng 2 m', p: { vat: 'bồn chứa nước', u: 'm', L: 4, Wd: 2, ra: 'lít', lt: 'hàng đơn vị' } },
      { ten: 'Trứng trang trí: dài 12 cm, rộng 8 cm', p: { vat: 'quả trứng trang trí', u: 'cm', L: 12, Wd: 8, ra: 'đơn vị khối', lt: 'hàng phần mười' } }],
    kiem(p) { if (q(p.Wd).v() > q(p.L).v()) return 'Chiều dài (trục lớn) phải không nhỏ hơn chỗ rộng nhất.'; },
    build(p) {
      const a = q(p.L).div(2), b = q(p.Wd).div(2), u = p.u, vat = p.vat, b2 = b.pow(2), k = b2.div(a.pow(2)), vq = a.mul(b2).mul(4).div(3), D = doiTT(vq, u, p.ra, p.lt);
      const de = `Một ${vat} có dạng khối tròn xoay sinh bởi một elip quay quanh trục lớn của nó. Chiều dài của ${vat} là ${n(p.L)} ${u}, chỗ rộng nhất có đường kính ${n(p.Wd)} ${u}.<br><b>Tính thể tích ${vat}</b> (đơn vị ${D.unit}, làm tròn kết quả đến ${p.lt}).`;
      const steps = [
        { t: 'Hệ trục, đường sinh', h: R`Chọn $Ox$ là trục lớn, $O$ là tâm. Thiết diện qua trục là elip có bán trục $a = ${a.tex()}$, $b = ${b.tex()}$:\[\frac{x^2}{${par(a)}^2} + \frac{y^2}{${par(b)}^2} = 1 \Rightarrow y^2 = ${poly([[b2, ''], [k.neg(), 'x^2']])}.\]` },
        { t: 'Công thức', h: R`\[V = \pi\int_{-${a.tex()}}^{${a.tex()}} y^2\,dx = \pi\int_{-${a.tex()}}^{${a.tex()}}\left(${poly([[b2, ''], [k.neg(), 'x^2']])}\right)dx.\]` },
        { t: 'Tính, đổi đơn vị', h: R`\[V = \pi\left(${poly([[b2, 'x'], [k.neg().div(3), 'x^3']])}\right)\Bigg|_{-${a.tex()}}^{${a.tex()}} = ${vq.tex(1)}\pi \approx ${soVN(D.v, 2, true)}${U3(u)}.\]${D.dong}<br>(Công thức nhanh: $V = \dfrac{4}{3}\pi a b^2$.)` }];
      const dap = `Thể tích ${vat} khoảng <b>${soVN(D.ans, D.dp)} ${D.unit}</b>.`;
      const av = a.v(), bv = b.v(), f = z => bv * Math.sqrt(Math.max(0, 1 - z * z / (av * av)));
      return { de, steps, dap, sliders: [
        { k: 'x', ten: 'Vị trí cắt x', min: -av, max: av, buoc: av / 100, v: av * 0.3, tu: 2, fmt: v => `${soVN(v, 2)} ${u} (S = ${soVN(Math.PI * f(v) ** 2, 2)} ${u}²)` },
        { k: 'phi', ten: 'Góc quay', min: 0, max: 360, buoc: 1, v: 360, fmt: v => Math.round(v) + '°' }],
        scene(V, st, s) {
          V.fit(Math.max(av * 1.2, bv * 1.6), [0, 0, 0]);
          veTronXoay(V, { f, z0: -av, z1: av, phi: s.phi, cut: st >= 2 ? s.x : null, sinh: st >= 1, rings: 5 });
          if (st === 0) { thuocDoc(V, av, -av, leftOf(V, bv), `${n(p.L)} ${u}`); V.line([[-bv, 0, 0], [bv, 0, 0]], { dash: 1 }); V.label(`${n(p.Wd)} ${u}`, [bv, 0, 0], 40, -8, { it: false }); }
          else { trucXoay(V, -av * 1.18, av * 1.3, bv * 1.5, [[av, n(a)], [-av, '−' + n(a)]]); V.label('Elip', [f(av * 0.45), 0, av * 0.45], 34, 0, { c: MAU.do, it: false, s: 15 });
            if (st >= 2) V.text(`S ≈ ${soVN(Math.PI * f(s.x) ** 2, 2)} ${u}²`, 14, 22, { al: 'l', c: MAU.vang, s: 17 });
            if (st >= 3) V.text(`V ≈ ${soVN(D.ans, D.dp)} ${D.unit}`, 14, V.h - 20, { al: 'l', c: MAU.do, s: 19, it: false }); }
        } };
    } };

  /* ================== 4. THỂ TÍCH KHI BIẾT DIỆN TÍCH THIẾT DIỆN ================== */
  const thietDien = {
    id: 'thiet-dien', noi: [N12_13], muc: 'VD', dang: 'Thể tích vật thể khi biết diện tích thiết diện S(x)',
    ten: 'Khối có đáy tròn, thiết diện vuông / tam giác đều / nửa tròn', mo: 'Cắt khối bởi mặt phẳng vuông góc Ox được thiết diện S(x) – kéo lát cắt để thấy V = ∫S(x)dx.',
    params: [{ k: 'loai', ten: 'Thiết diện', kieu: 'chon', opts: ['hình vuông', 'tam giác đều', 'nửa hình tròn'] }, P_U, { k: 'Rb', ten: 'Bán kính đáy', kieu: 'so', buoc: 1, min: 0.1 }],
    presets: [
      { ten: 'Đáy tròn R = 3, thiết diện tam giác đều', p: { loai: 'tam giác đều', u: 'cm', Rb: 3 } },
      { ten: 'Đáy tròn R = 2, thiết diện hình vuông', p: { loai: 'hình vuông', u: 'dm', Rb: 2 } },
      { ten: 'Đáy tròn R = 4, thiết diện nửa hình tròn', p: { loai: 'nửa hình tròn', u: 'cm', Rb: 4 } }],
    build(p) {
      const Rb = q(p.Rb), u = p.u, L = p.loai, R2 = Rb.pow(2), R3 = Rb.pow(3);
      const Sx = L === 'hình vuông' ? R`S(x) = \left(2\sqrt{${R2.tex()} - x^2}\right)^2 = 4\left(${R2.tex()} - x^2\right)` : L === 'tam giác đều' ? R`S(x) = \frac{\sqrt{3}}{4}\left(2\sqrt{${R2.tex()} - x^2}\right)^2 = \sqrt{3}\left(${R2.tex()} - x^2\right)` : R`S(x) = \frac{1}{2}\pi\left(\sqrt{${R2.tex()} - x^2}\right)^2 = \frac{\pi}{2}\left(${R2.tex()} - x^2\right)`;
      const hs = L === 'hình vuông' ? '4' : L === 'tam giác đều' ? R`\sqrt{3}` : R`\frac{\pi}{2}`;
      const core = R3.mul(4).div(3);  // ∫(R²−x²) = 4R³/3
      const val = L === 'hình vuông' ? core.mul(4).tex(1) : L === 'tam giác đều' ? R`${core.tex(1)}\sqrt{3}` : R`${core.div(2).tex(1)}\pi`;
      const num = (L === 'hình vuông' ? 4 : L === 'tam giác đều' ? Math.sqrt(3) : Math.PI / 2) * core.v();
      const tenTD = L === 'nửa hình tròn' ? 'nửa hình tròn có đường kính là dây cung' : `${L} có một cạnh là dây cung`;
      const de = `Một vật thể có đáy là hình tròn bán kính ${n(Rb)} ${u}. Cắt vật thể bởi mặt phẳng vuông góc với một đường kính cố định của đáy tại điểm có hoành độ $x$ $(-${Rb.tex()} \\le x \\le ${Rb.tex()})$ được thiết diện là ${tenTD} của đáy.<br><b>Tính thể tích vật thể</b> (đơn vị ${u}³, làm tròn đến hàng phần trăm).`;
      const steps = [
        { t: 'Hệ trục, dây cung', h: R`Chọn $Ox$ chứa đường kính cố định, $O$ là tâm đáy: đáy là hình tròn $x^2 + y^2 \le ${R2.tex()}$.<br>Tại hoành độ $x$, dây cung của đáy có độ dài $2\sqrt{${R2.tex()} - x^2}$.` },
        { t: 'Diện tích thiết diện', h: R`\[${Sx}.\]\[V = \int_{-${Rb.tex()}}^{${Rb.tex()}} S(x)\,dx.\]` },
        { t: 'Tính', h: R`\[V = ${hs}\int_{-${Rb.tex()}}^{${Rb.tex()}}\left(${R2.tex()} - x^2\right)dx = ${hs}\left(${poly([[R2, 'x'], [q(-1).div(3), 'x^3']])}\right)\Bigg|_{-${Rb.tex()}}^{${Rb.tex()}}\]\[= ${val} \approx ${soVN(num, 2, true)}${U3(u)}.\]` }];
      const dap = `Thể tích vật thể là $${val}$ ${u}³ <b>≈ ${soVN(num, 2)} ${u}³</b>.`;
      const rv = Rb.v(), c = x => Math.sqrt(Math.max(0, rv * rv - x * x));
      const shape = (x, cc) => L === 'hình vuông' ? [[x, -cc, 0], [x, cc, 0], [x, cc, 2 * cc], [x, -cc, 2 * cc]] : L === 'tam giác đều' ? [[x, -cc, 0], [x, cc, 0], [x, 0, Math.sqrt(3) * cc]] : Array.from({ length: 25 }, (_, i) => [x, cc * Math.cos(Math.PI * i / 24), cc * Math.sin(Math.PI * i / 24)]);
      const SxV = x => { const cc = c(x); return L === 'hình vuông' ? 4 * cc * cc : L === 'tam giác đều' ? Math.sqrt(3) * cc * cc : Math.PI * cc * cc / 2; };
      return { de, steps, dap, sliders: [{ k: 'x', ten: 'Vị trí lát cắt x', min: -rv * 0.98, max: rv * 0.98, buoc: rv / 100, v: rv * 0.2, tu: 1, fmt: v => `${soVN(v, 2)} ${u} (S = ${soVN(SxV(v), 2)} ${u}²)` }],
        view: { yaw: -0.95, pitch: 0.42 },
        scene(V, st, s) {
          const H = L === 'hình vuông' ? 2 * rv : L === 'tam giác đều' ? Math.sqrt(3) * rv : rv;
          V.fit(rv * 1.45, [0, 0, H * 0.3]);
          const disk = []; for (let i = 0; i <= 96; i++) { const t = 2 * Math.PI * i / 96; disk.push([rv * Math.cos(t), rv * Math.sin(t), 0]); }
          V.fill(disk, MAU.nen + '0.22)'); V.line(disk, { w: 1.6 });
          const K = 14; for (let i = 1; i < K; i++) { const x = -rv + 2 * rv * i / K, sh = shape(x, c(x)); V.fill(sh, MAU.nen + '0.10)'); V.line(sh, { w: 0.9, close: L !== 'nửa hình tròn', c: 'rgba(11,31,58,.55)' }); }
          // đường gờ trên cùng
          const top = []; for (let i = 0; i <= 60; i++) { const x = -rv + 2 * rv * i / 60, cc = c(x); top.push(L === 'hình vuông' ? [x, cc, 2 * cc] : L === 'tam giác đều' ? [x, 0, Math.sqrt(3) * cc] : [x, 0, cc]); } V.line(top, { w: 1.6 });
          if (L === 'hình vuông') { const t2 = top.map(p => [p[0], -p[1], p[2]]); V.line(t2, { w: 1.6 }); }
          if (st >= 1) { V.arrow([-rv * 1.3, 0, 0], [rv * 1.4, 0, 0], { w: 1.2 }); V.label('x', [rv * 1.4, 0, 0], 6, 12, { s: 18 }); V.label('O', [0, 0, 0], -6, 14);
            const cc = c(s.x); V.line([[s.x, -cc, 0], [s.x, cc, 0]], { c: MAU.do, w: 2.4 }); V.dot([s.x, 0, 0]); V.label('x', [s.x, 0, 0], 8, 14, { c: MAU.do }); }
          if (st >= 2) { const sh = shape(s.x, c(s.x)); V.fill(sh, MAU.vangNen + '0.6)'); V.line(sh, { c: MAU.vang, w: 2, close: L !== 'nửa hình tròn' }); V.text(`S(x) ≈ ${soVN(SxV(s.x), 2)} ${u}²`, 14, 22, { al: 'l', c: MAU.vang, s: 17 }); }
          if (st >= 3) V.text(`V ≈ ${soVN(num, 2)} ${u}³`, 14, V.h - 20, { al: 'l', c: MAU.do, s: 19, it: false });
        } };
    } };

  /* ================== 5. CỔNG PARABOL – DIỆN TÍCH, CHI PHÍ ================== */
  const cong = {
    id: 'cong-parabol', noi: [N12_13], muc: 'VD', dang: 'Diện tích hình phẳng trong thực tế (cổng, cửa parabol)',
    ten: 'Thực tế: cổng parabol – diện tích, chi phí trang trí', mo: 'Cổng hình parabol có cửa chữ nhật: tính diện tích phần trang trí và chi phí; minh hoạ tích phân bằng các dải chữ nhật.',
    params: [{ k: 'w', ten: 'Khoảng cách hai chân cổng (m)', kieu: 'so', buoc: 1, min: 0.1 }, { k: 'h', ten: 'Chiều cao cổng (m)', kieu: 'so', buoc: 1, min: 0.1 },
      { k: 'c', ten: 'Chiều rộng cửa (m, 0 = không có cửa)', kieu: 'so', buoc: 0.5, min: 0 }, { k: 'gia', ten: 'Đơn giá trang trí (đồng/m²)', kieu: 'so', buoc: 50000, min: 0 }],
    presets: [
      { ten: 'Cổng trường: rộng 8 m, cao 8 m, cửa 4 m', p: { w: 8, h: 8, c: 4, gia: 1200000 } },
      { ten: 'Cổng làng: rộng 6 m, cao 4,5 m, cửa 3 m', p: { w: 6, h: 4.5, c: 3, gia: 900000 } },
      { ten: 'Cổng chào: rộng 10 m, cao 6 m, cửa 6 m', p: { w: 10, h: 6, c: 6, gia: 1500000 } }],
    kiem(p) { if (q(p.c).v() >= q(p.w).v()) return 'Chiều rộng cửa phải nhỏ hơn khoảng cách hai chân cổng.'; },
    build(p) {
      const w = q(p.w), h = q(p.h), c = q(p.c), gia = q(p.gia), k = h.mul(4).div(w.pow(2)), hw = w.div(2), Sc = w.mul(h).mul(2).div(3);
      const hc = h.sub(k.mul(c.pow(2)).div(4)), Sd = c.mul(hc), St = Sc.sub(Sd), tien = St.mul(gia), coCua = c.sign() > 0;
      const tienLT = Math.round(tien.v() / 1000) * 1000;
      const de = `Cổng ra vào có dạng một parabol, khoảng cách giữa hai chân cổng là ${n(w)} m, chiều cao cổng là ${n(h)} m.${coCua ? ` Người ta làm cửa hình chữ nhật rộng ${n(c)} m, hai đỉnh phía trên của cửa nằm trên parabol.` : ''} Phần ${coCua ? 'còn lại của cổng' : 'mặt cổng'} được trang trí với chi phí ${soVN(gia.v(), 0)} đồng/m².<br><b>Tính chi phí trang trí</b> (làm tròn đến hàng nghìn đồng).`;
      const yx = poly([[k.neg(), 'x^2'], [h, '']]);
      const steps = [
        { t: 'Hệ trục, phương trình parabol', h: R`Chọn $O$ là trung điểm hai chân cổng, $Oy$ là trục đối xứng. Parabol có đỉnh $(0;\,${h.tex()})$ và đi qua $\left(\pm ${hw.tex()};\,0\right)$:\[y = ${h.tex()} - kx^2,\quad ${h.tex()} - k\cdot ${par(hw)}^2 = 0 \Rightarrow k = ${k.tex()}.\]Vậy $y = ${yx}$.` },
        { t: 'Diện tích mặt cổng', h: R`Gọi $S_1$ là diện tích mặt cổng (phần dưới parabol):\[S_1 = \int_{-${hw.tex()}}^{${hw.tex()}}\left(${yx}\right)dx = \left(${poly([[h, 'x'], [k.neg().div(3), 'x^3']])}\right)\Bigg|_{-${hw.tex()}}^{${hw.tex()}} = ${Sc.tex(1)}\ \text{m}^2.\]` },
        coCua ? { t: 'Diện tích cửa', h: R`Gọi $S_2$ là diện tích cửa. Hai đỉnh trên của cửa có hoành độ $x = \pm ${c.div(2).tex()}$ nên chiều cao cửa\[y\left(${c.div(2).tex()}\right) = ${h.tex()} - ${k.tex()}\cdot ${par(c.div(2))}^2 = ${hc.tex(1)}\ \text{m}.\]\[S_2 = ${c.tex()}\cdot ${par(hc)} = ${Sd.tex(1)}\ \text{m}^2.\]` } : null,
        { t: 'Chi phí', h: R`Diện tích trang trí: $S = ${coCua ? R`S_1 - S_2 = ${Sc.tex(1)} - ${par(Sd)} = ` : ''}${St.tex(1)} \approx ${soVN(St.v(), 2, true)}\ \text{m}^2$.<br>Chi phí: $${St.tex(1)} \cdot ${soVN(gia.v(), 0, true)} \approx ${soVN(tien.v(), 0, true)}$ đồng.` }].filter(Boolean);
      const dap = `Chi phí trang trí khoảng <b>${soVN(tienLT, 0)} đồng</b>.`;
      const wv = w.v(), hv = h.v(), kv = k.v(), cv = c.v(), hcv = hc.v(), y = x => hv - kv * x * x;
      return { de, steps, dap, hai: 1, sliders: [{ k: 'nn', ten: 'Số dải chữ nhật (xấp xỉ tích phân)', min: 0, max: 60, buoc: 1, v: 0, tu: 1, fmt: v => v ? `${v} dải` : 'tắt' }],
        scene(V, st, s) {
          const x = V.ctx, sc = Math.min((V.w - 70) / (wv * 1.25), (V.h - 70) / (hv * 1.25)), ox = V.w / 2, oy = V.h - 40, X = t => ox + t * sc, Y = t => oy - t * sc;
          x.save(); x.strokeStyle = MAU.net; x.lineWidth = 1.2; x.beginPath(); x.moveTo(X(-wv * 0.62), Y(0)); x.lineTo(X(wv * 0.62), Y(0)); x.stroke();
          x.beginPath(); for (let i = 0; i <= 100; i++) { const t = -wv / 2 + wv * i / 100; i ? x.lineTo(X(t), Y(y(t))) : x.moveTo(X(t), Y(y(t))); } x.closePath(); x.fillStyle = MAU.nen + '0.35)'; x.fill(); x.lineWidth = 2; x.stroke();
          if (cv > 0) { x.fillStyle = '#fff'; x.fillRect(X(-cv / 2), Y(hcv), cv * sc, hcv * sc); x.lineWidth = 1.6; x.strokeRect(X(-cv / 2), Y(hcv), cv * sc, hcv * sc); }
          const nn = s.nn | 0; if (st >= 1 && nn) { let sum = 0; x.strokeStyle = MAU.vang; x.fillStyle = MAU.vangNen + '0.28)'; x.lineWidth = 1;
            for (let i = 0; i < nn; i++) { const a = -wv / 2 + wv * i / nn, b = a + wv / nn, m = (a + b) / 2, hh = y(m); sum += hh * (b - a); x.fillRect(X(a), Y(hh), (b - a) * sc, hh * sc); x.strokeRect(X(a), Y(hh), (b - a) * sc, hh * sc); }
            V.text(`Tổng ${nn} dải ≈ ${soVN(sum, 3)} m²  (đúng: ${soVN(Sc.v(), 3)} m²)`, 14, 22, { al: 'l', c: MAU.vang, s: 15, it: false }); }
          x.restore();
          if (st >= 1) { const a = V.ctx; a.save(); a.strokeStyle = MAU.net; a.lineWidth = 1.1; a.setLineDash([]); a.beginPath(); a.moveTo(X(0), Y(-0.05 * hv)); a.lineTo(X(0), Y(hv * 1.15)); a.stroke(); a.restore();
            V.text('y', X(0) + 12, Y(hv * 1.15), { s: 18 }); V.text('x', X(wv * 0.62) - 4, Y(0) + 14, { s: 18 }); V.text('O', X(0) - 12, Y(0) + 14, { s: 17 }); }
          V.text(`${n(w)} m`, X(0) + (st >= 1 ? 40 : 0), Y(0) + 18, { it: false, s: 15 }); V.text(`${n(h)} m`, X(0) + 26, Y(hv) - 12, { it: false, s: 15 });
          if (cv > 0) { V.text(`${n(c)} m`, X(0), Y(hcv) + 16, { it: false, s: 14 }); if (st >= 2) V.text(`${soVN(hcv, 2)} m`, X(cv / 2) + 30, Y(hcv / 2), { it: false, s: 14, c: MAU.do }); }
          if (st >= steps.length) V.text(`≈ ${soVN(tienLT, 0)} đồng`, V.w - 14, 50, { al: 'r', c: MAU.do, s: 17, it: false });
        } };
    } };

  /* ================== 6. XE PHANH – QUÃNG ĐƯỜNG TỪ VẬN TỐC ================== */
  const xe = {
    id: 'xe-phanh', noi: [N12_12], muc: 'VD', dang: 'Ứng dụng tích phân: quãng đường từ vận tốc',
    ten: 'Thực tế: ô tô phanh gấp trước vật cản', mo: 'Thời gian phản ứng + phanh chậm dần đều: quãng đường = diện tích dưới đồ thị v(t). Kéo thời gian cho xe chạy.',
    params: [{ k: 'v0', ten: 'Vận tốc ban đầu v₀ (m/s)', kieu: 'so', buoc: 1, min: 1 }, { k: 't1', ten: 'Thời gian phản ứng (s)', kieu: 'so', buoc: 0.1, min: 0 },
      { k: 'a', ten: 'Độ giảm vận tốc khi phanh a (m/s²)', kieu: 'so', buoc: 1, min: 0.1 }, { k: 'D', ten: 'Khoảng cách tới vật cản (m)', kieu: 'so', buoc: 1, min: 1 }],
    presets: [
      { ten: 'v₀ = 20 m/s, phản ứng 1 s, a = 10, vật cản 50 m', p: { v0: 20, t1: 1, a: 10, D: 50 } },
      { ten: 'v₀ = 15 m/s, phản ứng 1 s, a = 5, vật cản 30 m', p: { v0: 15, t1: 1, a: 5, D: 30 } },
      { ten: 'v₀ = 25 m/s, phản ứng 0,8 s, a = 8, vật cản 60 m', p: { v0: 25, t1: 0.8, a: 8, D: 60 } }],
    build(p) {
      const v0 = q(p.v0), t1 = q(p.t1), a = q(p.a), D = q(p.D), T = v0.div(a), s1 = v0.mul(t1), s2 = v0.pow(2).div(a.mul(2)), s = s1.add(s2), du = D.sub(s), va = du.sign() <= 0;
      const de = `Một ô tô đang chạy với vận tốc ${n(v0)} m/s thì người lái phát hiện vật cản phía trước cách xe ${n(D)} m. Sau ${n(t1)} giây phản ứng, người lái đạp phanh; từ thời điểm đó ô tô chuyển động chậm dần đều với vận tốc $v(t) = ${poly([[v0, ''], [a.neg(), 't']])}$ (m/s), $t$ là thời gian tính từ lúc đạp phanh.<br><b>Hỏi ô tô có va vào vật cản không? Nếu không, xe dừng lại cách vật cản bao nhiêu mét?</b>`;
      const steps = [
        { t: 'Quãng đường phản ứng', h: R`Trong ${n(t1)} giây phản ứng xe vẫn chạy đều với vận tốc $${v0.tex()}$ m/s:\[s_1 = ${v0.tex()}\cdot ${t1.tex()} = ${s1.tex()}\ \text{m}.\]` },
        { t: 'Quãng đường phanh', h: R`Xe dừng khi $v(t) = 0 \Leftrightarrow ${poly([[v0, ''], [a.neg(), 't']])} = 0 \Leftrightarrow t = ${T.tex()}$ (s).\[s_2 = \int_0^{${T.tex()}}\left(${poly([[v0, ''], [a.neg(), 't']])}\right)dt = \left(${poly([[v0, 't'], [a.neg().div(2), 't^2']])}\right)\Bigg|_0^{${T.tex()}} = ${s2.tex(1)}\ \text{m}.\]` },
        { t: 'So sánh với vật cản', h: R`Tổng quãng đường từ lúc phát hiện đến khi dừng: $s = s_1 + s_2 = ${s.tex(1)}${s.isInt() ? '' : R` \approx ${soVN(s.v(), 2, true)}`}$ m.<br>${va ? R`Vì $s \ge ${D.tex()}$ nên <b>xe va vào vật cản</b>.` : R`Vì $s < ${D.tex()}$ nên xe không va vào vật cản và dừng cách vật cản $${D.tex()} - ${par(s)} = ${du.tex(1)}${du.isInt() ? '' : R` \approx ${soVN(du.v(), 2, true)}`}$ m.`}` }];
      const dap = va ? `Ô tô <b>va vào vật cản</b> (cần ${soVN(s.v(), 2)} m mới dừng, chỉ có ${n(D)} m).` : `Ô tô không va vào vật cản, dừng lại cách vật cản <b>${soVN(du.v(), 2)} m</b>.`;
      const v0v = v0.v(), t1v = t1.v(), av = a.v(), Tv = T.v(), Dv = D.v(), sv = s.v(), tMax = t1v + Tv;
      const pos = t => t <= t1v ? v0v * t : (t >= tMax ? sv : v0v * t1v + v0v * (t - t1v) - av * (t - t1v) ** 2 / 2);
      const vel = t => t <= t1v ? v0v : Math.max(0, v0v - av * (t - t1v));
      return { de, steps, dap, hai: 1, sliders: [{ k: 't', ten: 'Thời gian từ lúc phát hiện (s)', min: 0, max: tMax, buoc: tMax / 200, v: tMax, fmt: t => `${soVN(t, 2)} s · đã đi ${soVN(pos(t), 2)} m · v = ${soVN(vel(t), 2)} m/s` }],
        scene(V, st, s) {
          const x = V.ctx, L = Math.max(Dv, sv) * 1.12, pad = 40, sx = (V.w - 2 * pad) / L, X = d => pad + d * sx, yR = V.h * 0.34;
          x.save(); x.fillStyle = '#eef2f8'; x.fillRect(pad - 10, yR - 26, V.w - 2 * pad + 20, 44); x.strokeStyle = MAU.net; x.lineWidth = 1.2;
          x.beginPath(); x.moveTo(pad, yR + 18); x.lineTo(V.w - pad, yR + 18); x.stroke();
          for (let d = 0; d <= L; d += L > 80 ? 20 : 10) { x.beginPath(); x.moveTo(X(d), yR + 15); x.lineTo(X(d), yR + 21); x.stroke(); V.text(String(d), X(d), yR + 32, { it: false, s: 12 }); }
          V.text('s (m)', V.w - pad + 4, yR + 32, { it: true, s: 13 });
          // vật cản
          x.fillStyle = '#a8841f'; x.fillRect(X(Dv) - 3, yR - 40, 6, 58); x.fillStyle = '#f1c40f'; for (let i = 0; i < 3; i++) x.fillRect(X(Dv) - 9, yR - 2 + i * 6, 18, 3);
          V.text(`vật cản cách ${n(D)} m`, X(Dv), yR - 50, { it: false, s: 13, c: '#a8841f' });
          if (st >= 1) { x.strokeStyle = MAU.net; x.lineWidth = 1.3; const ar = (a, b, yy, t) => { x.beginPath(); x.moveTo(X(a), yy); x.lineTo(X(b), yy); x.stroke(); x.beginPath(); x.moveTo(X(b), yy); x.lineTo(X(b) - 7, yy - 4); x.lineTo(X(b) - 7, yy + 4); x.fill(); V.text(t, (X(a) + X(b)) / 2, yy - 10, { it: false, s: 13 }); };
            x.fillStyle = MAU.net; ar(0, s1.v(), yR - 62, `phản ứng: ${soVN(s1.v(), 2)} m`); if (st >= 2) ar(s1.v(), sv, yR - 40, `phanh: ${soVN(s2.v(), 2)} m`); }
          // xe
          const cxp = X(pos(s.t)); x.fillStyle = '#8e1b2b'; x.beginPath(); x.moveTo(cxp - 34, yR + 12); x.lineTo(cxp - 34, yR + 2); x.lineTo(cxp - 20, yR - 2); x.lineTo(cxp - 12, yR - 12); x.lineTo(cxp + 6, yR - 12); x.lineTo(cxp + 14, yR - 2); x.lineTo(cxp + 2, yR - 2); x.lineTo(cxp + 2, yR + 12); x.closePath(); x.fill();
          x.fillStyle = '#222'; [[-24], [-6]].forEach(([d]) => { x.beginPath(); x.arc(cxp + d, yR + 13, 5, 0, 7); x.fill(); });
          // đồ thị v(t)
          const gx0 = pad + 10, gy0 = V.h - 34, gw = V.w - 2 * pad - 20, gh = V.h * 0.34, tx = t => gx0 + t / (tMax * 1.08) * gw, ty = v => gy0 - v / (v0v * 1.2) * gh;
          x.strokeStyle = MAU.net; x.lineWidth = 1.2; x.beginPath(); x.moveTo(gx0, gy0); x.lineTo(gx0 + gw, gy0); x.moveTo(gx0, gy0); x.lineTo(gx0, gy0 - gh - 8); x.stroke();
          V.text('t (s)', gx0 + gw + 2, gy0 + 14, { s: 13 }); V.text('v', gx0 - 12, gy0 - gh - 6, { s: 15 }); V.text(soVN(v0v, 1), gx0 - 16, ty(v0v), { it: false, s: 12 });
          x.beginPath(); x.moveTo(tx(0), gy0); for (let i = 0; i <= 80; i++) { const t = Math.min(s.t, tMax * i / 80); x.lineTo(tx(t), ty(vel(t))); } x.lineTo(tx(Math.min(s.t, tMax)), gy0); x.closePath(); x.fillStyle = 'rgba(34,209,253,.35)'; x.fill();
          x.beginPath(); for (let i = 0; i <= 80; i++) { const t = tMax * i / 80; i ? x.lineTo(tx(t), ty(vel(t))) : x.moveTo(tx(t), ty(vel(t))); } x.strokeStyle = MAU.do; x.lineWidth = 2.2; x.stroke();
          V.text(`S = ${soVN(pos(s.t), 2)} m`, tx(Math.min(s.t, tMax) / 2), gy0 - 18, { it: false, s: 14 }); V.text('y = v(t)', tx(tMax * 0.85), ty(vel(tMax * 0.8)) - 14, { s: 14, c: MAU.do });
          if (st >= 3) V.text(va ? 'VA VÀO VẬT CẢN!' : `Dừng cách vật cản ${soVN(du.v(), 2)} m`, 14, 22, { al: 'l', c: MAU.do, s: 16, it: false });
          x.restore();
        } };
    } };

  /* ================== HÌNH HỌC KHÔNG GIAN (độ dài theo a; lưu bình phương để tính chính xác) ================== */
  const heSoTex = (sq, u = 'a') => rtex(sq, u);
  const docHS = (s, ten) => { const v = W.CC.docHeSo(s); if (!v) throw new Error(`${ten} chưa đúng (vd: 2, √3, 2√3, √6/2, 3/2).`); return v; };
  const gocKQ = (tan2, ten) => { const g = gocTex(tan2); return { g, tex: g.g ? R`${ten} = ${g.g}^\circ` : R`${ten} = \arctan ${rtex(tan2)} \approx ${soVN(g.deg, 2, true)}^\circ`, txt: g.g ? g.g + '°' : '≈ ' + soVN(g.deg, 2) + '°' }; };
  const P_SA = { k: 'SA', ten: 'SA = … · a (vd 1, √2, √3, 2√3, √6/2)', kieu: 'heso' }, P_AD = { k: 'AD', ten: 'AD = … · a (1 = đáy hình vuông)', kieu: 'heso' };
  function chopVuong(SA2, AD2) {        // toạ độ (a = 1)
    const m = Math.sqrt(AD2.v()), h = Math.sqrt(SA2.v());
    return { A: [0, 0, 0], B: [1, 0, 0], C: [1, m, 0], D: [0, m, 0], S: [0, 0, h] };
  }
  const FACES_CHOP = [['S', 'A', 'B'], ['S', 'B', 'C'], ['S', 'C', 'D'], ['S', 'D', 'A'], ['A', 'B', 'C', 'D']];
  const deDay = AD2 => AD2.eq(1) ? 'hình vuông cạnh $a$' : R`hình chữ nhật với $AB = a$, $AD = ${heSoTex(AD2)}$`;
  const fitPts = (V, P, extra) => { const ks = Object.values(P), c = v3.mul(ks.reduce((s, p) => v3.add(s, p), [0, 0, 0]), 1 / ks.length); const r = Math.max(...ks.map(p => Math.hypot(...v3.sub(p, c)))); V.fit(r * (extra || 1.02), c); };
  const VIEW_CHOP = { yaw: -0.3, pitch: 0.5 }, VIEW_SBD = { yaw: 0.28, pitch: 0.45 };
  const foot = (A, B, C) => { const d = v3.sub(C, B), t = v3.dot(v3.sub(A, B), d) / v3.dot(d, d); return v3.add(B, v3.mul(d, t)); };   // chân đường vuông góc từ A xuống BC

  /* ---- K1. Góc giữa SC và đáy ---- */
  const gocSC = {
    id: 'goc-sc-day', noi: [N11('Bài 24. Phép chiếu vuông góc. Góc giữa đường thẳng và mặt phẳng'), N12_HH], muc: 'TH', dang: 'Góc giữa đường thẳng và mặt phẳng (cạnh bên – đáy)',
    ten: 'Góc giữa SC và mặt đáy (SA ⊥ đáy)', mo: 'Tìm hình chiếu của SC lên đáy, đưa về góc trong tam giác vuông SAC.',
    params: [P_SA, P_AD], view: VIEW_CHOP,
    presets: [{ ten: 'Đáy vuông cạnh a, SA = a√2', p: { SA: '√2', AD: '1' } }, { ten: 'Đáy vuông cạnh a, SA = a√6', p: { SA: '√6', AD: '1' } }, { ten: 'Đáy chữ nhật AD = a√3, SA = 2a', p: { SA: '2', AD: '√3' } }, { ten: 'Đáy vuông cạnh a, SA = a', p: { SA: '1', AD: '1' } }],
    build(p) {
      const SA2 = docHS(p.SA, 'SA'), AD2 = docHS(p.AD, 'AD'), AC2 = AD2.add(1), t2 = SA2.div(AC2), K = gocKQ(t2, R`\widehat{SCA}`);
      const de = R`Cho hình chóp $S.ABCD$ có đáy $ABCD$ là ${deDay(AD2)}, $SA \perp (ABCD)$ và $SA = ${heSoTex(SA2)}$.<br><b>Tính góc giữa đường thẳng $SC$ và mặt phẳng $(ABCD)$.</b>`;
      const steps = [
        { t: 'Xác định góc', h: R`Vì $SA \perp (ABCD)$ nên $A$ là hình chiếu của $S$ trên $(ABCD)$, do đó $AC$ là hình chiếu của $SC$ trên $(ABCD)$.<br>Suy ra $\left(SC,\,(ABCD)\right) = (SC,\,AC) = \widehat{SCA}$.` },
        { t: 'Tính AC', h: R`Tam giác $ABC$ vuông tại $B$: $AC = \sqrt{AB^2 + BC^2} = \sqrt{a^2 + ${AD2.eq(1) ? 'a^2' : R`\left(${heSoTex(AD2)}\right)^2`}} = ${heSoTex(AC2)}$.` },
        { t: 'Tính góc', h: R`Tam giác $SAC$ vuông tại $A$:\[\tan\widehat{SCA} = \frac{SA}{AC} = \frac{${heSoTex(SA2)}}{${heSoTex(AC2)}} = ${rtex(t2)} \Rightarrow ${K.tex}.\]` }];
      const dap = R`Góc giữa $SC$ và $(ABCD)$ bằng <b>${K.txt}</b>.`;
      const P = chopVuong(SA2, AD2);
      return { de, steps, dap, sliders: [], scene(V, st) { fitPts(V, P);
        veDaDien(V, { pts: P, faces: FACES_CHOP, net: st >= 1 ? [['A', 'C', { c: MAU.do, w: 2.2 }], ['S', 'C', { c: MAU.do, w: 2.2, thay: 1 }]] : [], vuong: st >= 2 ? [['A', 'S', 'C'], ['A', 'B', 'D']] : [], cung: st >= 1 ? [['C', 'S', 'A', st >= 3 ? K.txt.replace('≈ ', '') : 'α']] : [] }); } };
    } };

  /* ---- K2. Góc giữa mặt phẳng chứa S và đáy ---- */
  const gocMP = {
    id: 'goc-mat-day', noi: [N11('Bài 25. Hai mặt phẳng vuông góc'), N12_HH], muc: 'VD', dang: 'Góc giữa hai mặt phẳng (mặt bên – đáy)',
    ten: 'Góc giữa (SBC), (SCD), (SBD) và mặt đáy', mo: 'Tìm giao tuyến, dựng hai đường cùng vuông góc với giao tuyến – góc nhị diện.',
    params: [{ k: 'mp', ten: 'Mặt phẳng', kieu: 'chon', opts: ['(SBC)', '(SCD)', '(SBD)'] }, P_SA, P_AD], view: VIEW_SBD,
    presets: [{ ten: '(SBD), đáy vuông cạnh a, SA = a√6/2… → 60°', p: { mp: '(SBD)', SA: '√6/2', AD: '1' } }, { ten: '(SBC), đáy vuông cạnh a, SA = a√3', p: { mp: '(SBC)', SA: '√3', AD: '1' } }, { ten: '(SCD), AD = 2a, SA = 2a', p: { mp: '(SCD)', SA: '2', AD: '2' } }, { ten: '(SBD), đáy chữ nhật AD = a√3, SA = a', p: { mp: '(SBD)', SA: '1', AD: '√3' } }],
    build(p) {
      const SA2 = docHS(p.SA, 'SA'), AD2 = docHS(p.AD, 'AD'), mp = p.mp, P = chopVuong(SA2, AD2), vuong = AD2.eq(1);
      let gt, H, dung, AH2, tinh;
      if (mp === '(SBC)') { gt = 'BC'; H = 'B'; AH2 = q(1); dung = R`$BC \perp AB$ (vì $ABCD$ là hình ${vuong ? 'vuông' : 'chữ nhật'}) và $BC \perp SA$ (vì $SA \perp (ABCD)$) nên $BC \perp (SAB) \Rightarrow BC \perp SB$.`; tinh = R`$AB = a$.`; }
      else if (mp === '(SCD)') { gt = 'CD'; H = 'D'; AH2 = AD2; dung = R`$CD \perp AD$ và $CD \perp SA$ nên $CD \perp (SAD) \Rightarrow CD \perp SD$.`; tinh = R`$AD = ${heSoTex(AD2)}$.`; }
      else { gt = 'BD'; H = vuong ? 'O' : 'H'; AH2 = AD2.div(AD2.add(1)); P[H] = foot(P.A, P.B, P.D); dung = vuong ? R`Gọi $O = AC \cap BD$. Vì $ABCD$ là hình vuông nên $AO \perp BD$; lại có $BD \perp SA$ nên $BD \perp (SAO) \Rightarrow BD \perp SO$.` : R`Kẻ $AH \perp BD$ ($H \in BD$). Vì $BD \perp SA$ nên $BD \perp (SAH) \Rightarrow BD \perp SH$.`;
        tinh = vuong ? R`$AO = \dfrac{AC}{2} = \dfrac{a\sqrt{2}}{2}$.` : R`Tam giác $ABD$ vuông tại $A$: $\dfrac{1}{AH^2} = \dfrac{1}{AB^2} + \dfrac{1}{AD^2} \Rightarrow AH = ${heSoTex(AH2)}$.`; }
      const t2 = SA2.div(AH2), gocT = R`\widehat{S${H}A}`, K = gocKQ(t2, gocT);
      const de = R`Cho hình chóp $S.ABCD$ có đáy $ABCD$ là ${deDay(AD2)}, $SA \perp (ABCD)$ và $SA = ${heSoTex(SA2)}$.<br><b>Tính góc giữa mặt phẳng $${mp}$ và mặt phẳng $(ABCD)$.</b>`;
      const steps = [
        { t: 'Giao tuyến, dựng góc', h: R`$${mp} \cap (ABCD) = ${gt}$.<br>${dung}<br>Hai đường $S${H}$ và $A${H}$ cùng vuông góc với giao tuyến $${gt}$ nên góc giữa $${mp}$ và $(ABCD)$ bằng $${gocT}$.` },
        { t: `Tính A${H}`, h: tinh },
        { t: 'Tính góc', h: R`Tam giác $SA${H}$ vuông tại $A$:\[\tan${gocT} = \frac{SA}{A${H}} = \frac{${heSoTex(SA2)}}{${heSoTex(AH2)}} = ${rtex(t2)} \Rightarrow ${K.tex}.\]` }];
      const dap = R`Góc giữa $${mp}$ và $(ABCD)$ bằng <b>${K.txt}</b>.`;
      return { de, steps, dap, sliders: [], scene(V, st) { fitPts(V, P);
        const net = []; if (mp === '(SBD)') net.push(['B', 'D']); if (vuong && mp === '(SBD)') net.push(['A', 'C']);
        if (st >= 1) { net.push(['A', H, { c: MAU.do, w: 2.2 }], ['S', H, { c: MAU.do, w: 2.2 }]); }
        veDaDien(V, { pts: P, faces: FACES_CHOP, net, to: st >= 1 ? [{ p: mp === '(SBC)' ? ['S', 'B', 'C'] : mp === '(SCD)' ? ['S', 'C', 'D'] : ['S', 'B', 'D'] }] : [],
          vuong: st >= 1 ? [[H, 'A', mp === '(SBC)' ? 'C' : mp === '(SCD)' ? 'C' : 'D'], ...(st >= 2 ? [['A', 'S', H]] : [])] : [], cung: st >= 1 ? [[H, 'S', 'A', st >= 3 ? K.txt.replace('≈ ', '') : 'φ']] : [] }); } };
    } };

  /* ---- K3. Khoảng cách từ điểm đến mặt phẳng ---- */
  const kcach = {
    id: 'khoang-cach-chop', noi: [N11('Bài 26. Khoảng cách'), N12_HH], muc: 'VD', dang: 'Khoảng cách từ điểm đến mặt phẳng (chóp có cạnh bên vuông góc đáy)',
    ten: 'Khoảng cách từ A, C, D đến mặt bên', mo: 'Dựng đường vuông góc từ chân đường cao; đổi điểm nhờ song song / trung điểm.',
    params: [{ k: 'loai', ten: 'Khoảng cách', kieu: 'chon', opts: ['A → (SBC)', 'A → (SCD)', 'A → (SBD)', 'D → (SBC)', 'C → (SBD)'] }, P_SA, P_AD], view: VIEW_CHOP,
    presets: [{ ten: 'A → (SBC), đáy vuông, SA = a√3', p: { loai: 'A → (SBC)', SA: '√3', AD: '1' } }, { ten: 'A → (SBD), đáy vuông, SA = a', p: { loai: 'A → (SBD)', SA: '1', AD: '1' } }, { ten: 'D → (SBC), đáy vuông, SA = 2a', p: { loai: 'D → (SBC)', SA: '2', AD: '1' } }, { ten: 'C → (SBD), AD = 2a, SA = 2a', p: { loai: 'C → (SBD)', SA: '2', AD: '2' } }],
    build(p) {
      const SA2 = docHS(p.SA, 'SA'), AD2 = docHS(p.AD, 'AD'), L = p.loai, P = chopVuong(SA2, AD2), vuong = AD2.eq(1), net = [], vg = [], to = [];
      let doi = '', mp, d2, dung, tinh;
      const inv = x => q(1).div(x);
      if (L.endsWith('(SBC)')) { mp = '(SBC)'; P.H = foot(P.A, P.S, P.B); d2 = inv(inv(SA2).add(1)); dung = R`$BC \perp AB$, $BC \perp SA \Rightarrow BC \perp (SAB) \Rightarrow BC \perp AH$ với $AH \perp SB$ ($H \in SB$).<br>Mà $AH \perp SB$ nên $AH \perp (SBC)$, do đó $d\left(A,(SBC)\right) = AH$.`;
        tinh = R`Tam giác $SAB$ vuông tại $A$, đường cao $AH$:\[\frac{1}{AH^2} = \frac{1}{SA^2} + \frac{1}{AB^2} = \frac{1}{${SA2.mul(1).eq(1) ? 'a^2' : R`\left(${heSoTex(SA2)}\right)^2`}} + \frac{1}{a^2} \Rightarrow AH = ${heSoTex(d2)}.\]`; vg.push(['H', 'A', 'S']); to.push({ p: ['S', 'B', 'C'] });
        if (L.startsWith('D')) doi = R`Vì $AD \parallel BC$ nên $AD \parallel (SBC)$, suy ra $d\left(D,(SBC)\right) = d\left(A,(SBC)\right)$.<br>`; }
      else if (L.endsWith('(SCD)')) { mp = '(SCD)'; P.H = foot(P.A, P.S, P.D); d2 = inv(inv(SA2).add(inv(AD2))); dung = R`$CD \perp AD$, $CD \perp SA \Rightarrow CD \perp (SAD) \Rightarrow CD \perp AH$ với $AH \perp SD$ ($H \in SD$).<br>Do đó $AH \perp (SCD)$ và $d\left(A,(SCD)\right) = AH$.`;
        tinh = R`Tam giác $SAD$ vuông tại $A$: $\dfrac{1}{AH^2} = \dfrac{1}{SA^2} + \dfrac{1}{AD^2} \Rightarrow AH = ${heSoTex(d2)}$.`; vg.push(['H', 'A', 'S']); to.push({ p: ['S', 'C', 'D'] }); }
      else { mp = '(SBD)'; const K = vuong ? 'O' : 'K'; P[K] = foot(P.A, P.B, P.D); P.H = foot(P.A, P.S, P[K]); const AK2 = AD2.div(AD2.add(1)); d2 = inv(inv(SA2).add(inv(AK2)));
        dung = R`Kẻ $A${K} \perp BD$ ($${K} \in BD$)${vuong ? R` – với đáy hình vuông, $${K}$ là tâm $O$` : ''}, kẻ $AH \perp S${K}$ ($H \in S${K}$).<br>$BD \perp A${K}$, $BD \perp SA \Rightarrow BD \perp (SA${K}) \Rightarrow BD \perp AH$. Mà $AH \perp S${K}$ nên $AH \perp (SBD)$.`;
        tinh = R`$\dfrac{1}{A${K}^2} = \dfrac{1}{AB^2} + \dfrac{1}{AD^2}$; tam giác $SA${K}$ vuông tại $A$:\[\frac{1}{AH^2} = \frac{1}{SA^2} + \frac{1}{A${K}^2} = \frac{1}{SA^2} + \frac{1}{AB^2} + \frac{1}{AD^2} \Rightarrow AH = ${heSoTex(d2)}.\]`;
        net.push(['B', 'D'], ['A', K], ['S', K]); vg.push(['H', 'A', 'S'], [K, 'A', 'D']); to.push({ p: ['S', 'B', 'D'] });
        if (L.startsWith('C')) { P.O = P.O || v3.mul(v3.add(P.A, P.C), 0.5); net.push(['A', 'C']); doi = R`Gọi $O = AC \cap BD$, $O$ là trung điểm $AC$ nên $d\left(C,(SBD)\right) = d\left(A,(SBD)\right)$.<br>`; } }
      net.push(['A', 'H', { c: MAU.do, w: 2.3 }]);
      const diem = L[0], de = R`Cho hình chóp $S.ABCD$ có đáy $ABCD$ là ${deDay(AD2)}, $SA \perp (ABCD)$ và $SA = ${heSoTex(SA2)}$.<br><b>Tính khoảng cách từ điểm $${diem}$ đến mặt phẳng $${mp}$.</b>`;
      const steps = [{ t: 'Dựng khoảng cách', h: doi + dung }, { t: 'Tính', h: tinh }];
      const dap = R`$d\left(${diem},${mp}\right) = ${heSoTex(d2)}$ <b>≈ ${soVN(rval(d2), 3)}·a</b>.`;
      return { de, steps, dap, sliders: [], scene(V, st) { fitPts(V, P);
        veDaDien(V, { pts: P, faces: FACES_CHOP, net: st >= 1 ? net : net.filter(x => !x[2] && !x.some(v => ['H', 'K', 'O'].includes(v))), to: st >= 1 ? to : [], vuong: st >= 1 ? vg : [], an: st >= 1 ? [] : ['H', 'K', 'O'] }); } };
    } };

  /* ---- K4. Thể tích khối chóp ---- */
  const theTichChop = {
    id: 'the-tich-chop', noi: [N11('Bài 27. Thể tích'), N12_HH], muc: 'TH', dang: 'Thể tích khối chóp có cạnh bên vuông góc với đáy',
    ten: 'Thể tích khối chóp S.ABCD (cho SA hoặc cho góc)', mo: 'V = 1/3·S·h; nếu cho góc giữa SC và đáy thì tìm đường cao SA trước.',
    params: [{ k: 'cho', ten: 'Dữ kiện', kieu: 'chon', opts: ['cho SA', 'cho góc giữa SC và đáy'] }, P_SA, { k: 'goc', ten: 'Góc giữa SC và đáy', kieu: 'chon', opts: ['30°', '45°', '60°'] }, P_AD], view: VIEW_CHOP,
    presets: [{ ten: 'Đáy vuông cạnh a, SC tạo với đáy 60°', p: { cho: 'cho góc giữa SC và đáy', SA: '1', goc: '60°', AD: '1' } }, { ten: 'Đáy vuông cạnh a, SA = a√3', p: { cho: 'cho SA', SA: '√3', goc: '45°', AD: '1' } }, { ten: 'Đáy chữ nhật AD = 2a, SC tạo với đáy 45°', p: { cho: 'cho góc giữa SC và đáy', SA: '1', goc: '45°', AD: '2' } }],
    build(p) {
      const AD2 = docHS(p.AD, 'AD'), AC2 = AD2.add(1), coGoc = p.cho !== 'cho SA', g = parseInt(p.goc), tan2 = q(g === 30 ? '1/3' : g === 45 ? 1 : 3);
      const SA2 = coGoc ? AC2.mul(tan2) : docHS(p.SA, 'SA'), S2 = AD2, V2 = S2.mul(SA2).div(9), P = chopVuong(SA2, AD2);
      const de = R`Cho hình chóp $S.ABCD$ có đáy $ABCD$ là ${deDay(AD2)}, $SA \perp (ABCD)$${coGoc ? R` và góc giữa $SC$ với mặt phẳng $(ABCD)$ bằng $${g}^\circ$` : R` và $SA = ${heSoTex(SA2)}$`}.<br><b>Tính thể tích khối chóp $S.ABCD$.</b>`;
      const steps = [];
      if (coGoc) steps.push({ t: 'Tìm đường cao SA', h: R`$AC$ là hình chiếu của $SC$ trên $(ABCD)$ nên $\widehat{SCA} = ${g}^\circ$. $AC = ${heSoTex(AC2)}$.\[SA = AC\cdot\tan ${g}^\circ = ${heSoTex(SA2)}.\]` });
      steps.push({ t: 'Diện tích đáy', h: R`$S_{ABCD} = AB\cdot AD = ${rtex(S2, 'a^2')}$.` });
      steps.push({ t: 'Thể tích', h: R`\[V = \frac{1}{3}S_{ABCD}\cdot SA = \frac{1}{3}\cdot ${rtex(S2, 'a^2')}\cdot ${heSoTex(SA2)} = ${rtex(V2, 'a^3')}.\]` });
      const dap = R`$V_{S.ABCD} = ${rtex(V2, 'a^3')}$.`;
      return { de, steps, dap, sliders: [], scene(V, st) { fitPts(V, P);
        veDaDien(V, { pts: P, faces: FACES_CHOP, net: coGoc && st >= 1 ? [['A', 'C', { c: MAU.do, w: 2 }]] : [], to: st >= (coGoc ? 2 : 1) ? [{ p: ['A', 'B', 'C', 'D'] }] : [], vuong: [['A', 'S', 'B']], cung: coGoc ? [['C', 'S', 'A', g + '°']] : [] });
        if (st >= steps.length) V.text(`V = ${rval(V2).toFixed(3).replace('.', ',')}·a³`, 14, V.h - 20, { al: 'l', c: MAU.do, s: 18, it: false }); } };
    } };

  /* ---- K5. Chóp tứ giác đều ---- */
  const chopDeu = {
    id: 'chop-tu-giac-deu', noi: [N11('Bài 27. Thể tích'), N12_HH], muc: 'VD', dang: 'Hình chóp tứ giác đều: thể tích, góc, khoảng cách',
    ten: 'Chóp tứ giác đều: thể tích, góc, khoảng cách', mo: 'Đường cao SO qua tâm đáy; trung điểm M của CD để dựng góc mặt bên và khoảng cách.',
    params: [{ k: 'hoi', ten: 'Câu hỏi', kieu: 'chon', opts: ['Thể tích', 'Góc giữa cạnh bên và đáy', 'Góc giữa mặt bên và đáy', 'Khoảng cách từ O đến (SCD)'] }, { k: 'b', ten: 'Cạnh bên = … · a (lớn hơn √2/2)', kieu: 'heso' }],
    view: VIEW_CHOP,
    presets: [{ ten: 'Cạnh bên 2a – thể tích', p: { hoi: 'Thể tích', b: '2' } }, { ten: 'Cạnh bên a√2 – góc cạnh bên & đáy', p: { hoi: 'Góc giữa cạnh bên và đáy', b: '√2' } }, { ten: 'Cạnh bên a – góc mặt bên & đáy', p: { hoi: 'Góc giữa mặt bên và đáy', b: '1' } }, { ten: 'Cạnh bên a√3 – khoảng cách O → (SCD)', p: { hoi: 'Khoảng cách từ O đến (SCD)', b: '√3' } }],
    kiem(p) { const b2 = W.CC.docHeSo(p.b); if (!b2) return 'Cạnh bên chưa đúng (vd 2, √3, 3/2).'; if (b2.v() <= 0.5) return 'Cạnh bên phải lớn hơn a√2/2 (nửa đường chéo đáy).'; },
    build(p) {
      const b2 = docHS(p.b, 'Cạnh bên'), OA2 = q('1/2'), SO2 = b2.sub(OA2), OM2 = q('1/4'), H = p.hoi, h = Math.sqrt(SO2.v());
      const P = { A: [0, 0, 0], B: [1, 0, 0], C: [1, 1, 0], D: [0, 1, 0], S: [0.5, 0.5, h], O: [0.5, 0.5, 0] };
      const de = R`Cho hình chóp tứ giác đều $S.ABCD$ có cạnh đáy bằng $a$, cạnh bên bằng $${heSoTex(b2)}$. Gọi $O$ là tâm của đáy.<br><b>${H === 'Thể tích' ? R`Tính thể tích khối chóp $S.ABCD$.` : H === 'Góc giữa cạnh bên và đáy' ? R`Tính góc giữa cạnh bên $SA$ và mặt phẳng đáy.` : H === 'Góc giữa mặt bên và đáy' ? R`Tính góc giữa mặt bên $(SCD)$ và mặt phẳng đáy.` : R`Tính khoảng cách từ $O$ đến mặt phẳng $(SCD)$.`}</b>`;
      const s1 = { t: 'Đường cao SO', h: R`Vì $S.ABCD$ là chóp đều nên $SO \perp (ABCD)$, $OA = \dfrac{AC}{2} = \dfrac{a\sqrt{2}}{2}$.\[SO = \sqrt{SA^2 - OA^2} = \sqrt{${b2.eq(1) ? 'a^2' : R`\left(${heSoTex(b2)}\right)^2`} - \frac{a^2}{2}} = ${heSoTex(SO2)}.\]` };
      let steps, dap, net = [['A', 'C'], ['B', 'D'], ['S', 'O']], vg = [['O', 'S', 'A']], cung = [], to = [];
      if (H === 'Thể tích') { const V2 = SO2.div(9); steps = [s1, { t: 'Thể tích', h: R`\[V = \frac{1}{3}S_{ABCD}\cdot SO = \frac{1}{3}a^2\cdot ${heSoTex(SO2)} = ${rtex(V2, 'a^3')}.\]` }]; dap = R`$V = ${rtex(V2, 'a^3')}$.`; to.push({ p: ['A', 'B', 'C', 'D'] }); }
      else if (H === 'Góc giữa cạnh bên và đáy') { const t2 = SO2.div(OA2), K = gocKQ(t2, R`\widehat{SAO}`); steps = [s1, { t: 'Góc', h: R`$OA$ là hình chiếu của $SA$ trên đáy nên góc cần tìm là $\widehat{SAO}$.\[\tan\widehat{SAO} = \frac{SO}{OA} = ${rtex(t2)} \Rightarrow ${K.tex}.\]` }]; dap = R`Góc giữa $SA$ và đáy bằng <b>${K.txt}</b>.`; cung.push(['A', 'S', 'O', 'α']); net.push(['S', 'A', { c: MAU.do, w: 2.2, thay: 1 }]); }
      else { P.M = [0.5, 1, 0]; net.push(['O', 'M', { c: MAU.do, w: 2 }], ['S', 'M', { c: MAU.do, w: 2, thay: 1 }]); vg.push(['M', 'O', 'C']); to.push({ p: ['S', 'C', 'D'] });
        if (H === 'Góc giữa mặt bên và đáy') { const t2 = SO2.div(OM2), K = gocKQ(t2, R`\widehat{SMO}`); steps = [s1, { t: 'Dựng góc', h: R`Gọi $M$ là trung điểm $CD$: $OM \perp CD$, $SM \perp CD$ (tam giác $SCD$ cân) nên góc giữa $(SCD)$ và đáy là $\widehat{SMO}$, $OM = \dfrac{a}{2}$.` }, { t: 'Tính góc', h: R`\[\tan\widehat{SMO} = \frac{SO}{OM} = ${rtex(t2)} \Rightarrow ${K.tex}.\]` }]; dap = R`Góc giữa $(SCD)$ và đáy bằng <b>${K.txt}</b>.`; cung.push(['M', 'S', 'O', 'φ']); }
        else { const d2 = q(1).div(q(1).div(SO2).add(q(1).div(OM2))); P.H = foot(P.O, P.S, P.M); net.push(['O', 'H', { c: MAU.do, w: 2.3 }]); vg.push(['H', 'O', 'S']);
          steps = [s1, { t: 'Dựng khoảng cách', h: R`Gọi $M$ là trung điểm $CD$, kẻ $OH \perp SM$. Vì $CD \perp OM$, $CD \perp SO$ nên $CD \perp (SOM) \Rightarrow CD \perp OH$. Do đó $OH \perp (SCD)$, $d\left(O,(SCD)\right) = OH$.` }, { t: 'Tính', h: R`\[\frac{1}{OH^2} = \frac{1}{SO^2} + \frac{1}{OM^2} \Rightarrow OH = ${heSoTex(d2)}.\]` }]; dap = R`$d\left(O,(SCD)\right) = ${heSoTex(d2)}$.`; } }
      return { de, steps, dap, sliders: [], scene(V, st) { fitPts(V, P, 0.98);
        veDaDien(V, { pts: P, faces: [['S', 'A', 'B'], ['S', 'B', 'C'], ['S', 'C', 'D'], ['S', 'D', 'A'], ['A', 'B', 'C', 'D']], net: st >= 1 ? net : [['A', 'C'], ['B', 'D'], ['S', 'O']], to: st >= 2 ? to : [], vuong: st >= 1 ? vg : [], cung: st >= 2 ? cung : [], an: st >= 1 ? [] : ['M', 'H'] }); } };
    } };

  /* ---- K6. Lăng trụ đứng tam giác đều ---- */
  const langTru = {
    id: 'lang-tru-deu', noi: [N11('Bài 27. Thể tích'), N12_HH], muc: 'TH', dang: 'Lăng trụ đứng tam giác đều: thể tích, góc, khoảng cách',
    ten: "Lăng trụ đứng ABC.A'B'C' đáy tam giác đều", mo: "Thể tích, góc giữa A'B và đáy, khoảng cách từ A đến (A'BC).",
    params: [{ k: 'hoi', ten: 'Câu hỏi', kieu: 'chon', opts: ['Thể tích', "Góc giữa A'B và đáy", "Khoảng cách từ A đến (A'BC)"] }, { k: 'h', ten: "AA' = … · a", kieu: 'heso' }],
    view: { yaw: -0.42, pitch: 0.42 },
    presets: [{ ten: "AA' = a√3 – thể tích", p: { hoi: 'Thể tích', h: '√3' } }, { ten: "AA' = a√3 – góc A'B với đáy", p: { hoi: "Góc giữa A'B và đáy", h: '√3' } }, { ten: "AA' = a – khoảng cách A → (A'BC)", p: { hoi: "Khoảng cách từ A đến (A'BC)", h: '1' } }],
    build(p) {
      const h2 = docHS(p.h, "AA'"), H = p.hoi, h = Math.sqrt(h2.v()), s3 = Math.sqrt(3) / 2;
      const P = { A: [0, 0, 0], B: [1, 0, 0], C: [0.5, s3, 0], "A'": [0, 0, h], "B'": [1, 0, h], "C'": [0.5, s3, h] };
      const F = [['A', 'B', 'C'], ["A'", "B'", "C'"], ['A', 'B', "B'", "A'"], ['B', 'C', "C'", "B'"], ['C', 'A', "A'", "C'"]];
      const de = R`Cho lăng trụ đứng $ABC.A'B'C'$ có đáy $ABC$ là tam giác đều cạnh $a$, $AA' = ${heSoTex(h2)}$.<br><b>${H === 'Thể tích' ? R`Tính thể tích khối lăng trụ.` : H.startsWith('Góc') ? R`Tính góc giữa đường thẳng $A'B$ và mặt phẳng $(ABC)$.` : R`Tính khoảng cách từ $A$ đến mặt phẳng $(A'BC)$.`}</b>`;
      let steps, dap, net = [], vg = [], cung = [], to = [];
      if (H === 'Thể tích') { const V2 = h2.mul(3).div(16); steps = [{ t: 'Diện tích đáy', h: R`$S_{ABC} = \dfrac{a^2\sqrt{3}}{4}$.` }, { t: 'Thể tích', h: R`\[V = S_{ABC}\cdot AA' = \frac{a^2\sqrt{3}}{4}\cdot ${heSoTex(h2)} = ${rtex(V2, 'a^3')}.\]` }]; dap = R`$V = ${rtex(V2, 'a^3')}$.`; to.push({ p: ['A', 'B', 'C'] }); }
      else if (H.startsWith('Góc')) { const K = gocKQ(h2, R`\widehat{A'BA}`); steps = [{ t: 'Xác định góc', h: R`$AA' \perp (ABC)$ nên $AB$ là hình chiếu của $A'B$ trên $(ABC)$; góc cần tìm là $\widehat{A'BA}$.` }, { t: 'Tính góc', h: R`\[\tan\widehat{A'BA} = \frac{AA'}{AB} = ${rtex(h2)} \Rightarrow ${K.tex}.\]` }]; dap = R`Góc giữa $A'B$ và $(ABC)$ bằng <b>${K.txt}</b>.`; net.push(["A'", 'B', { c: MAU.do, w: 2.2 }]); vg.push(['A', "A'", 'B']); cung.push(['B', "A'", 'A', 'α']); }
      else { P.M = [0.75, s3 / 2, 0]; const AM2 = q('3/4'), d2 = q(1).div(q(1).div(h2).add(q(1).div(AM2))); P.H = foot(P.A, P["A'"], P.M);
        steps = [{ t: 'Dựng khoảng cách', h: R`Gọi $M$ là trung điểm $BC$: $AM \perp BC$, $AA' \perp BC \Rightarrow BC \perp (AA'M)$. Kẻ $AH \perp A'M$ thì $AH \perp BC$ nên $AH \perp (A'BC)$.` }, { t: 'Tính', h: R`$AM = \dfrac{a\sqrt{3}}{2}$. Tam giác $AA'M$ vuông tại $A$:\[\frac{1}{AH^2} = \frac{1}{AA'^2} + \frac{1}{AM^2} \Rightarrow AH = ${heSoTex(d2)}.\]` }];
        dap = R`$d\left(A,(A'BC)\right) = ${heSoTex(d2)}$.`; net.push(["A'", 'B'], ["A'", 'C'], ['A', 'M'], ["A'", 'M'], ['A', 'H', { c: MAU.do, w: 2.3 }]); vg.push(['H', 'A', "A'"], ['M', 'A', 'B']); to.push({ p: ["A'", 'B', 'C'] }); }
      return { de, steps, dap, sliders: [], scene(V, st) { fitPts(V, P, 0.95); veDaDien(V, { pts: P, faces: F, net: st >= 1 ? net : [], to: st >= 1 ? to : [], vuong: st >= 1 ? vg : [], cung: st >= 1 ? cung : [], an: st >= 1 ? [] : ['M', 'H'] }); } };
    } };

  W.CC.TOOLS = [thung, chen, elip, thietDien, cong, xe, gocSC, gocMP, kcach, theTichChop, chopDeu, langTru];
})(window);
