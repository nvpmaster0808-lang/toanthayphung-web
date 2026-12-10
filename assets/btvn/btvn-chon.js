/* =====================================================================
   CHỌN CÂU CHO PHIẾU BTVN CÁ NHÂN HOÁ – toanthayphung.vn (bản 212, 04/12/2026: thêm cấu trúc lớp 10)
   Dùng chung cho máy chủ (Apps Script, tệp BTVN.gs chép nguyên hàm này) và thử nghiệm trên máy.
   items: [id, goc, ban, vip, cau, code, lv, loai, chuong(số), bai(số), src]
   kq:    { "VIP11:I-1": { st: "ok|part|bad|none", f: "kc|cb|" , ord: số thứ tự } }
   opt.gioi = true (điểm bài ≥ 9): PHẦN 1 chỉ gồm 20 bài VẬN DỤNG – bản nhân các câu VD em làm sai
     + 10 câu dự trữ (src "p1x": cùng mức VD, cùng mảng, KHÁC dạng các câu đã kiểm tra, trích đề mới nhất toanmath)
     + câu VD kho chung thuộc các mảng được kiểm tra (ưu tiên dạng chưa có trong phiếu). Phần 2, 3 giữ nguyên.
   ===================================================================== */
/* =====================================================================
   BẢN 261 (09/12/2026) – MA TRẬN BTVN 5 PHIẾU THEO THANG NĂNG LỰC "VỪA SỨC + 1" (thầy duyệt 09/12/2026)
   Điểm chọn phiếu x = 0,6 × bài tuần này + 0,4 × bài tuần trước (chưa có bài trước thì x = bài tuần này) → không nhảy phiếu vì 1 bài làm ẩu.
   ⭐ = câu thử thách vượt cấp (+2 nấc). Mọi phần xếp dễ → khó. Mỗi mẫu tối đa 1 câu (không 2 câu chỉ khác số).
   Phiếu  Điểm x        Mục tiêu      Phần 1 – bắt buộc (20)                          Phần 2 – cả chương đang học             Phần 3                                                     Tổng
   A      0 – 5         lên 6–7       vá lỗi + NB, TH đủ dạng + 3 câu M7               M6: 8 · M7: 10 · ⭐M8: 2               ôn chương trước M6: 5 · M7: 5                               50
   B      5 < x ≤ 7     lên 8         vá lỗi + TH + 5 câu M8                           M7: 6 · M8: 10 · ⭐M8,5: 4             ôn chương trước M7: 5 · M8: 7 · ⭐M9: 3                     55
   C      7 < x < 8     lên 8,5       vá lỗi + VD M8 + 3 câu M8,5 + 2 câu M9           M8: 6 · M8,5: 10 · ⭐M9: 4             chương trước M8: 5 · M9: 7 · ⭐M9,5: 3                      55
   D      8 ≤ x < 10    lên 9,5       vá lỗi + VD M8,5–9 + 3 câu VDC M9,5              M8,5: 6 · M9: 8 · M9,5: 4 · ⭐M10: 2   3A M9: 5 · M9,5: 5 · M10: 3 · 3B HSG8: 5 · HSG9: 5 · ⭐HSG10: 2   65
   E      10            giữ 10, HSG   VD–VDC M9–10 bài đang học                        M9,5: 8 · M10: 12                      3A M10: 10 · 3B HSG8: 4 · HSG9: 10 · ⭐HSG10: 6               70
   Nguồn: p1d (bài vừa học) · pool (cả chương đang học) · p3r (ôn xoắn ốc chương trước, mức 6–9) · p3a (câu điểm cao các chương, "hk") · p3b (HSG).
   Mức câu = cột 13 của it.json (6…10); thiếu thì suy NB 6 · TH 7 · VD 8,5 (VD "hk" 8) · VDC 9,5 (VDC HSG 10). Thiếu đúng mức thì lấy mức gần nhất.
   ===================================================================== */
function btChon5(items, kq, seedStr, opt) {
  opt = opt || {};
  var h = 2166136261; for (var i = 0; i < seedStr.length; i++) { h ^= seedStr.charCodeAt(i); h = Math.imul(h, 16777619) >>> 0; }
  var s = h || 1;
  function rnd() { s |= 0; s = s + 0x6D2B79F5 | 0; var t = Math.imul(s ^ s >>> 15, 1 | s); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }
  function tron(a) { a = a.slice(); for (var j = a.length - 1; j > 0; j--) { var k = Math.floor(rnd() * (j + 1)), t = a[j]; a[j] = a[k]; a[k] = t; } return a; }
  var LVn = { NB: 0, TH: 1, VD: 2, VDC: 3 };
  var D0 = (opt.diem == null || opt.diem === "" || isNaN(+opt.diem)) ? 0 : +opt.diem;
  var DT = (opt.diemTruoc == null || opt.diemTruoc === "" || isNaN(+opt.diemTruoc)) ? null : +opt.diemTruoc;
  var D = DT === null ? D0 : Math.round((0.6 * D0 + 0.4 * DT) * 100) / 100;   // điểm chọn phiếu (trung bình có trọng số)
  var band = D >= 10 ? "E" : D >= 8 ? "D" : D > 7 ? "C" : D > 5 ? "B" : "A";
  var KH = {   // [mức, số câu, ⭐]
    A: { n1: 20, them: [[7, 3]], p2: [[6, 8], [7, 10], [8, 2, 1]], on: [[6, 5], [7, 5]], p3: [], h3: [] },
    B: { n1: 20, them: [[8, 5]], p2: [[7, 6], [8, 10], [8.5, 4, 1]], on: [[7, 5], [8, 7], [9, 3, 1]], p3: [], h3: [] },
    C: { n1: 20, them: [[8.5, 3], [9, 2]], p2: [[8, 6], [8.5, 10], [9, 4, 1]], on: [[8, 5], [9, 7], [9.5, 3, 1]], p3: [], h3: [] },
    D: { n1: 20, them: [[9.5, 3]], p2: [[8.5, 6], [9, 8], [9.5, 4], [10, 2, 1]], on: [], p3: [[9, 5], [9.5, 5], [10, 3]], h3: [[8, 5], [9, 5], [10, 2, 1]] },
    E: { n1: 20, them: [], p2: [[9.5, 8], [10, 12]], on: [], p3: [[10, 10]], h3: [[8, 4], [9, 10], [10, 6, 1]] }
  }[band];
  // nguồn đời cũ (bản 147–152: kho · p1x · p3 · p3t) → quy về cùng khung: bài vừa học = p1d, cùng chương = pool, chương khác = p3r (ôn xoắn ốc)
  var ch0 = {}, bai0 = {}; items.forEach(function (x) { if (x[10] === "vip" && String(x[4]).indexOf("#") < 0) { ch0[x[8]] = 1; bai0[x[8] + "|" + x[9]] = 1; } });   // bản 312: họ "slot#lần" (vá lỗi chương trước) không tính là chương đang học
  var all = items.map(function (x) {
    var lv = x[6], nh = x[11] || "", src = x[10], m = +x[12];
    if (src === "p1x") src = "p1d"; else if (src === "p3t") { src = "p3a"; nh = nh || "hk"; } else if (src === "kho") src = bai0[x[8] + "|" + x[9]] ? "p1d" : ch0[x[8]] ? "pool" : "p3r";
    if (!(m >= 1)) m = lv === "NB" ? 6 : lv === "TH" ? 7 : lv === "VD" ? (nh === "hk" ? 8 : 8.5) : lv === "VDC" ? ((nh === "hsg" || src === "p3b") ? 10 : 9.5) : 7;
    return { id: x[0], goc: x[1] || x[0], ban: x[2], vip: x[3], cau: x[4], code: x[5], lv: lv, ch: x[8], bai: x[9], src: src, nh: nh, m: m,
      hsg: nh === "hsg" || src === "p3b" || src === "p3" };
  });
  var dung = {}, mau = {};
  function lay(ds, ok) { for (var j = 0; j < ds.length; j++) { var it = ds[j]; if (!dung[it.id] && !mau[it.goc] && (!ok || ok(it))) { dung[it.id] = 1; mau[it.goc] = 1; return it; } } return null; }
  function layMuc(ds, m, ok) {   // đúng mức trước, rồi mức gần nhất (lệch ≤ 0,5 → ≤ 1 → bất kì)
    var r = lay(ds, function (x) { return x.m === m && (!ok || ok(x)); }); if (r) return r;
    var c = ds.filter(function (x) { return !dung[x.id] && !mau[x.goc] && (!ok || ok(x)); }).sort(function (a, b) { return Math.abs(a.m - m) - Math.abs(b.m - m); });
    return c.length ? lay([c[0]]) : null;
  }
  var chHoc = {}; all.forEach(function (x) { if (x.src === "vip" && String(x.cau).indexOf("#") < 0) chHoc[x.ch] = 1; });
  var nhan = {}; all.forEach(function (it) { if (it.src === "vip" && it.ban > 0) { var k = it.vip + ":" + it.cau; (nhan[k] = nhan[k] || []).push(it); } });
  Object.keys(nhan).forEach(function (k) { nhan[k] = tron(nhan[k]); });
  var RK = function (r) { if (!r) return 9; var bad = r.st === "bad" || r.st === "part"; if (bad && r.f !== "kc") return 0; if (r.f === "cb") return 1; if (bad) return 2; if (r.st === "none") return 3; return 9; };
  var sai = Object.keys(nhan).map(function (k) { return { k: k, r: RK(kq[k]), o: (kq[k] && kq[k].ord) || 0, it0: nhan[k][0] }; })
    .filter(function (e) { return e.r < 9; }).sort(function (a, b) { return a.r - b.r || a.o - b.o; });
  var p1d = tron(all.filter(function (x) { return x.src === "p1d"; })), pool = tron(all.filter(function (x) { return x.src === "pool"; }));
  var p3s = tron(all.filter(function (x) { return /^p3/.test(x.src); }));
  var bai = p1d.concat(pool);                 // bài đang học (phiếu lý thuyết cơ bản + mở rộng)
  /* ---------- PHẦN 1 ---------- */
  var P1 = [], dangSai = {}, N1 = KH.n1;
  var them = KH.them;
  var giu = them.reduce(function (a, t) { return a + t[1]; }, 0);
  if (band !== "E") sai.forEach(function (e) {
    if (P1.length >= N1 - giu) return; dangSai[e.it0.code] = 1;
    var c = (band !== "D" && LVn[e.it0.lv] >= 3)   // câu VDC sai ở phiếu A, B, C → câu bổ sung cùng dạng mức ≤ VD
      ? (lay(p1d, function (x) { return x.code === e.it0.code && LVn[x.lv] <= 2; }) || lay(nhan[e.k]))
      : lay(nhan[e.k]);
    if (c) P1.push(c);
  });
  them.forEach(function (t) { for (var q = 0; q < t[1]; q++) { var c = layMuc(bai, t[0], function (x) { return t[0] >= 9.5 ? LVn[x.lv] >= 3 : true; }); if (c) P1.push(c); } });
  var codes = []; p1d.forEach(function (x) { if (codes.indexOf(x.code) < 0) codes.push(x.code); });
  var hop = band === "A" ? function (x) { return LVn[x.lv] <= 1; } : band === "B" ? function (x) { return x.lv === "TH"; }
    : band === "C" ? function (x) { return x.lv === "VD" && x.m <= 8.5; } : band === "D" ? function (x) { return x.lv === "VD"; } : function (x) { return x.m >= 9; };
  var nguon1 = band === "C" || band === "D" || band === "E" ? bai : p1d;
  for (var v = 0; v < 80 && P1.length < N1; v++) {   // trải đều các dạng của ca lý thuyết, dạng em sai trước
    var dem = function (c) { return P1.filter(function (x) { return x.code === c; }).length; };
    var cand = codes.filter(function (c) { return nguon1.some(function (x) { return x.code === c && hop(x) && !dung[x.id] && !mau[x.goc]; }); })
      .sort(function (a, b) { return dem(a) - dem(b) || (dangSai[b] ? 1 : 0) - (dangSai[a] ? 1 : 0); });
    var it = cand.length ? lay(nguon1, function (x) { return x.code === cand[0] && hop(x); }) : (lay(nguon1, hop) || lay(Object.keys(nhan).reduce(function (a, k) { return a.concat(nhan[k]); }, []), hop));
    if (!it) break; P1.push(it);
  }
  var hop2 = band === "D" || band === "E" ? function (x) { return LVn[x.lv] >= 2; } : band === "C" ? function (x) { return LVn[x.lv] >= 1; } : function (x) { return LVn[x.lv] <= 2; };
  while (P1.length < N1) { var it9 = lay(bai, hop2); if (!it9) break; P1.push(it9); }   // nguồn thiếu câu đúng mức → bù câu gần mức nhất của bài đang học
  /* ---------- PHẦN 2: cả chương đang học (không lấy câu Phần 3, không lấy câu chương khác) ---------- */
  var nguon2 = pool.concat(p1d).filter(function (x) { return !Object.keys(chHoc).length || chHoc[x.ch]; });
  var P2 = [];
  /* bản 312: câu KHÓ của chương trước em làm sai (src "vl2", cột vip:cau = câu đề VIP tuần trước) → 1 câu cùng dạng vào Phần 2, thế chỗ câu cùng mức */
  var vl2 = {}; all.forEach(function (x) { if (x.src === "vl2") { var k = x.vip + ":" + x.cau; (vl2[k] = vl2[k] || []).push(x); } });
  var q2 = KH.p2.map(function (t) { return t[1]; }), vlG = KH.p2.map(function () { return []; });
  if (band !== "E") tron(Object.keys(vl2).filter(function (k) { return RK(kq[k]) <= 2; })).slice(0, { A: 2, B: 3, C: 3, D: 4 }[band]).forEach(function (k) {
    var c = lay(tron(vl2[k]), band === "A" ? function (x) { return x.m <= 9; } : null); if (!c) return;
    var bi = -1; KH.p2.forEach(function (t, i) { if (!t[2] && q2[i] > 0 && (bi < 0 || Math.abs(t[0] - c.m) < Math.abs(KH.p2[bi][0] - c.m))) bi = i; });
    if (bi < 0) return; q2[bi]--; vlG[bi].push(c);
  });
  KH.p2.forEach(function (t, i0) { var g = { m: t[0], sao: !!t[2], ds: vlG[i0].slice() }; for (var q = 0; q < q2[i0]; q++) { var c = layMuc(nguon2, t[0], function (x) { return !x.hsg; }) || layMuc(nguon2, t[0]); if (c) g.ds.push(c); } if (g.ds.length) P2.push(g); });
  /* ---------- PHẦN 3: A, B, C = ôn xoắn ốc chương trước (vừa sức + thử thách) · D, E = 3A câu điểm cao các chương + 3B HSG ---------- */
  var p3o = [], p3a = [], p3b = [], khac = function (x) { return !chHoc[x.ch]; };
  var nguon3 = tron(p3s.concat(pool, p1d).filter(function (x) { return !dung[x.id]; }));   // thiếu câu chương khác thì bù bằng câu cùng chương còn lại
  var onTap = nguon3.filter(function (x) { return !x.hsg && khac(x); }).sort(function (a, b) { return (b.src === "p3r" ? 1 : 0) - (a.src === "p3r" ? 1 : 0); });
  KH.on.forEach(function (t) { var g = { m: t[0], sao: !!t[2], ds: [] }; for (var q = 0; q < t[1]; q++) { var c = layMuc(onTap, t[0]) || layMuc(nguon3, t[0], function (x) { return !x.hsg; }); if (c) g.ds.push(c); } if (g.ds.length) p3o.push(g); });
  var thuong = nguon3.filter(function (x) { return !x.hsg && x.src !== "p3r"; });
  var hsg = nguon3.filter(function (x) { return x.hsg; }).sort(function (x, y) { return (chHoc[y.ch] ? 1 : 0) - (chHoc[x.ch] ? 1 : 0) || (+y.ch || 0) - (+x.ch || 0); });
  KH.p3.forEach(function (t) { var g = { m: t[0], sao: !!t[2], ds: [] }; for (var q = 0; q < t[1]; q++) { var c = layMuc(thuong, t[0]) || layMuc(nguon3, t[0], function (x) { return !x.hsg; }); if (c) g.ds.push(c); } if (g.ds.length) p3a.push(g); });
  KH.h3.forEach(function (t) { var g = { m: t[0], sao: !!t[2], ds: [] }; for (var q = 0; q < t[1]; q++) { var c = layMuc(hsg, t[0]); if (c) g.ds.push(c); } if (g.ds.length) p3b.push(g); });
  /* ---------- xếp: Phần 1 theo dạng (dễ → khó), Phần 2 / 3 theo mức tăng dần ---------- */
  var gp = {}; P1.forEach(function (x) { (gp[x.code] = gp[x.code] || []).push(x); });
  var cmp = function (a, b) { var A = a.split("."), B = b.split("."); for (var i = 0; i < 4; i++) { var d = (+A[i] || 0) - (+B[i] || 0); if (d) return d; } return 0; };
  var ids = function (a) { return a.slice().sort(function (x, y) { return x.m - y.m || LVn[x.lv] - LVn[y.lv]; }).map(function (x) { return x.id; }); };
  var mucG = function (gs) { return gs.map(function (g) { return { m: g.m, sao: g.sao ? 1 : 0, ids: ids(g.ds) }; }); };
  var tm = function (a) { return a.map(function (t) { return String(t[0]).replace(".", ","); }).join(", "); };
  var MT = { A: "LÊN MỨC 6 – 7", B: "LÊN MỨC 8", C: "LÊN MỨC 8,5", D: "LÊN MỨC 9,5", E: "GIỮ 10 – VƯƠN TỚI HSG" }[band];
  var TEN = {
    p1: "PHẦN 1. " + N1 + " BÀI BẮT BUỘC – " + (band === "E" ? "VẬN DỤNG, VẬN DỤNG CAO BÀI ĐANG HỌC" : "VÁ LỖI SAI VÀ CỦNG CỐ BÀI VỪA HỌC"),
    p2: "PHẦN 2. MỞ RỘNG CẢ CHƯƠNG ĐANG HỌC – MỨC " + tm(KH.p2),
    p3: KH.on.length ? "PHẦN 3. ÔN XOẮN ỐC CÁC CHƯƠNG ĐÃ HỌC – MỨC " + tm(KH.on) : "PHẦN 3. CHINH PHỤC ĐIỂM CAO VÀ HỌC SINH GIỎI – CÁC CHƯƠNG TỪ ĐẦU NĂM",
    p3a: "3A. Câu điểm cao các chương đã học – mức " + tm(KH.p3),
    p3b: "3B. Câu học sinh giỏi – mức " + tm(KH.h3),
    mt: "Mục tiêu tuần này: " + MT
  };
  return {
    k5: band, ten5: TEN, diem: D, loi: sai.length, gioi: band === "E", muc9: band === "D",
    p1: Object.keys(gp).sort(cmp).map(function (c) { return { code: c, ids: ids(gp[c]) }; }),
    p2: [], p2m: mucG(P2), p3o: mucG(p3o), p3a: mucG(p3a), p3b: mucG(p3b), diem0: D0, diemTruoc: DT,
    p3: [].concat.apply([], mucG(p3o).concat(mucG(p3a), mucG(p3b)).map(function (g) { return g.ids; })),
    tong: P1.length + P2.reduce(function (a, g) { return a + g.ds.length; }, 0) + p3o.concat(p3a, p3b).reduce(function (a, g) { return a + g.ds.length; }, 0)
  };
}

function btChon(items, kq, seedStr, opt) {
  opt = opt || {};
  if (!opt.cu && opt.diem != null && opt.diem !== "" && !isNaN(+opt.diem)) return btChon5(items, kq, seedStr, opt);   // bản 260: 5 phiếu theo điểm (opt.cu = cách chọn cũ)
  var N1 = opt.n1 || 20, NG = opt.nhomP2 || 3, N2 = opt.n2 || 10, N3 = opt.n3 || 30, N3VDC = opt.n3vdc || 0;   // bản 152: Phần 3 = 30 câu trích đề thi thử TN THPT + đề HSG (không lấy bản nhân đề)
  var h = 2166136261; for (var i = 0; i < seedStr.length; i++) { h ^= seedStr.charCodeAt(i); h = Math.imul ? Math.imul(h, 16777619) >>> 0 : (h * 16777619) >>> 0; }
  var s = h || 1;
  function rnd() { s |= 0; s = s + 0x6D2B79F5 | 0; var t = Math.imul(s ^ s >>> 15, 1 | s); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }
  function tron(a) { a = a.slice(); for (var j = a.length - 1; j > 0; j--) { var k = Math.floor(rnd() * (j + 1)), t = a[j]; a[j] = a[k]; a[k] = t; } return a; }
  var LV = { NB: 0, TH: 1, VD: 2, VDC: 3 };
  /* bản 212 (04/12/2026): CẤU TRÚC BTVN LỚP 10 (skill bgo-tao-btvn-lop-10) – tự bật khi nguồn có câu src "pool"/"p3a"
     PHẦN 1 (20 bài, ≤ mức 8): mỗi câu sai của đề VIP → ĐÚNG 1 bản nhân (câu VDC sai → câu bổ sung cùng dạng mức ≤ VD) + bổ sung đủ mọi dạng
       của phiếu lý thuyết cơ bản (src "p1d"), rồi thêm câu "p1d" ưu tiên dạng em sai; xếp theo dạng, dễ → khó.
     Em đạt 9 – 10 điểm (opt.gioi): KHÔNG vá lỗi – PHẦN 1 = 20 câu VẬN DỤNG (src "pool", mức VD), mỗi MẪU (cột goc) tối đa 1 câu.
     PHẦN 2: 20 câu VD – VDC (src "pool", nhóm dạng ở cột cau = g1…g4), khác mẫu với Phần 1, mỗi nhóm ~5 câu, VD trước VDC.
     PHẦN 3: 3A = toàn bộ câu src "p3a", 3B = toàn bộ câu src "p3b" (giữ thứ tự nguồn), nhóm theo dạng (cột code). */
  if (items.some(function (x) { return x[10] === "pool" || x[10] === "p3a"; })) {
    var LVa = { NB: 0, TH: 1, VD: 2, VDC: 3 }, dung = {}, dungMau = {}, T = {};
    items.forEach(function (x) { T[x[0]] = { id: x[0], goc: x[1], ban: x[2], vip: x[3], cau: x[4], code: x[5], lv: x[6], src: x[10], nh: x[11] || "", ch: x[8] }; });   // bản 258: cột 12 = nhãn nguồn ("hk": trích đề GHK/HK/KSCL/thi thử · "hsg": trích đề HSG)
    var all = items.map(function (x) { return T[x[0]]; });
    var nhan = {}; all.forEach(function (it) { if (it.src === "vip" && it.ban > 0) { var k = it.vip + ":" + it.cau; (nhan[k] = nhan[k] || []).push(it); } });
    Object.keys(nhan).forEach(function (k) { nhan[k] = tron(nhan[k]); });
    var RK = function (r) { if (!r) return 9; var bad = r.st === "bad" || r.st === "part"; if (bad && r.f !== "kc") return 0; if (r.f === "cb") return 1; if (bad) return 2; if (r.st === "none") return 3; return 9; };
    var sai = Object.keys(nhan).map(function (k) { return { k: k, r: RK(kq[k]), o: (kq[k] && kq[k].ord) || 0, it0: nhan[k][0] }; })
      .filter(function (e) { return e.r < 9; }).sort(function (a, b) { return a.r - b.r || a.o - b.o; });
    var p1d = tron(all.filter(function (it) { return it.src === "p1d"; })), pool = tron(all.filter(function (it) { return it.src === "pool"; }));
    var lay1 = function (ds, ok) { for (var j = 0; j < ds.length; j++) { var it = ds[j]; if (!dung[it.id] && !dungMau[it.goc] && (!ok || ok(it))) { dung[it.id] = 1; dungMau[it.goc] = 1; return it; } } return null; };
    var P1 = [], GIOI1 = !!opt.gioi, MUC9 = !GIOI1 && !!opt.muc9, dangSai = {};   // bản 236: 3 mức Phần 1 (< 8 · 8 – dưới 10 · 10 điểm)
    if (GIOI1) {
      var nh = ["g1", "g2", "g3", "g4"], z = 0;
      while (P1.length < N1 && z < 400) { var it = lay1(pool, (function (g) { return function (x) { return x.lv === "VD" && x.cau === g; }; })(nh[z % 4])); if (it) P1.push(it); z++; }
      while (P1.length < N1) { var it2 = lay1(pool, function (x) { return x.lv === "VD"; }) || lay1(pool); if (!it2) break; P1.push(it2); }
    } else {
      sai.forEach(function (e) {
        if (P1.length >= N1) return; dangSai[e.it0.code] = 1;
        var c = (MUC9 && e.it0.lv === "NB") ? (lay1(p1d.concat(pool), function (x) { return x.code === e.it0.code && LVa[x.lv] >= 2; }) || lay1(p1d, function (x) { return x.code === e.it0.code && x.lv === "TH"; }) || lay1(p1d.concat(pool), function (x) { return x.code.split(".").slice(0, 2).join(".") === e.it0.code.split(".").slice(0, 2).join(".") && LVa[x.lv] >= 2; }) || lay1(nhan[e.k])) :   // mức 9: câu NB sai → nâng lên câu VD cùng dạng
          (MUC9 || LVa[e.it0.lv] <= 2) ? lay1(nhan[e.k]) : (lay1(p1d, function (x) { return x.code === e.it0.code; }) || lay1(p1d, function (x) { return x.code.split(".").slice(0, 2).join(".") === e.it0.code.split(".").slice(0, 2).join("."); }));
        if (c) P1.push(c);
      });
      if (MUC9) {   // bản 236 – mức 9: sau bản nhân câu sai (giữ mức gốc) chỉ lấy câu VẬN DỤNG: dạng em sai trước, rồi trải đều các dạng; không có câu nhận biết
        var vd = function (x) { return LVa[x.lv] >= 2; }, ds9 = p1d.concat(pool);
        ds9.filter(function (x) { return vd(x) && dangSai[x.code]; }).forEach(function () { if (P1.length < N1) { var t = lay1(ds9, function (x) { return vd(x) && dangSai[x.code]; }); if (t) P1.push(t); } });
        for (var v9 = 0; v9 < 80 && P1.length < N1; v9++) { var t2 = lay1(p1d, function (x) { return vd(x) && !P1.some(function (y) { return y.code === x.code; }); }) || lay1(p1d, vd) || lay1(pool, function (x) { return x.lv === "VD"; }) || lay1(pool, vd); if (!t2) break; P1.push(t2); }
      } else {
      var codes1 = []; p1d.forEach(function (x) { if (codes1.indexOf(x.code) < 0) codes1.push(x.code); });
      codes1.sort(function (a, b) { var A = a.split("."), B2 = b.split("."); for (var i = 1; i < 4; i++) { var d = (+A[i] || 0) - (+B2[i] || 0); if (d) return d; } return 0; });
      codes1.forEach(function (c) { if (P1.length < N1 && !P1.some(function (x) { return x.code === c; })) { var it = lay1(p1d, function (x) { return x.code === c && x.lv === "TH"; }) || lay1(p1d, function (x) { return x.code === c; }); if (it) P1.push(it); } });
      // thêm câu bổ sung: mỗi lần chọn dạng đang ít bài nhất (ưu tiên dạng em sai), mỗi MẪU tối đa 1 câu – không có 2 câu chỉ khác số liệu
      for (var vg = 0; vg < 60 && P1.length < N1; vg++) {
        var dem = function (c) { return P1.filter(function (x) { return x.code === c; }).length; };
        var cand = codes1.filter(function (c) { return p1d.some(function (x) { return x.code === c && !dung[x.id] && !dungMau[x.goc]; }); })
          .sort(function (a, b) { return dem(a) - dem(b) || (dangSai[b] ? 1 : 0) - (dangSai[a] ? 1 : 0); });
        if (!cand.length) break; var it3 = lay1(p1d, function (x) { return x.code === cand[0]; }); if (it3) P1.push(it3);
      }
      // hết mẫu bổ sung: thêm bản nhân các câu khác của đề VIP (mức ≤ VD), mỗi câu tối đa 1 bản
      tron(Object.keys(nhan)).forEach(function (k) { if (P1.length < N1 && LVa[nhan[k][0].lv] <= 2) { var it4 = lay1(nhan[k]); if (it4) P1.push(it4); } });
      }
    }
    var gp = {}, ma1 = GIOI1 ? function (x) { return x.cau; } : function (x) { return x.code; };
    P1.forEach(function (x) { (gp[ma1(x)] = gp[ma1(x)] || []).push(x); });
    var k1 = Object.keys(gp).sort(function (a, b) { var A = a.replace(/^g/, "").split("."), B2 = b.replace(/^g/, "").split("."); for (var i = 0; i < 4; i++) { var d = (+A[i] || 0) - (+B2[i] || 0); if (d) return d; } return 0; });
    /* bản 258 (thầy chốt 08/12/2026 – quy định chung BTVN BGO): Phần 2 / Phần 3 theo điểm bài kiểm tra (opt.diem)
       < 7 điểm: Phần 2 = câu mức 7, 8, 8+ (câu bổ sung TH – VD theo dạng phiếu cơ bản, dạng em sai trước) + khoảng 5 câu lên mức 9 (VD, không trích HSG); KHÔNG Phần 3.
       7 – dưới 8: Phần 2 = CHỈ câu trích đề GHK / HK / KSCL / thi thử (nhãn "hk") mức 8, 9, 10 – không câu HSG; KHÔNG Phần 3.
       từ 8 trở lên: Phần 2, Phần 3 như cũ. */
    var DIEM = (opt.diem == null || opt.diem === "" || isNaN(+opt.diem)) ? null : +opt.diem, T7 = DIEM !== null && DIEM < 7, T78 = DIEM !== null && DIEM >= 7 && DIEM < 8, KO3 = T7 || T78;
    var P2 = [], NN2 = opt.n2 || 20, nhom2 = ["g1", "g2", "g3", "g4"], z3 = 0, chon2 = {}, p2k = T7 ? "p2y" : T78 ? "p2k" : "p2", p2nhom = null;
    var cmpC = function (a, b) { var A = String(a).replace(/^(g|p3a\.|p3b\.)/, "").split("."), B2 = String(b).replace(/^(g|p3a\.|p3b\.)/, "").split("."); var pa = /^p3/.test(a) ? 1 : 0, pb = /^p3/.test(b) ? 1 : 0; if (pa !== pb) return pa - pb; for (var i = 0; i < 4; i++) { var d = (+A[i] || 0) - (+B2[i] || 0); if (d) return d; } return 0; };
    var sx = function (a, b) { return (a.m9 ? 1 : 0) - (b.m9 ? 1 : 0) || LVa[a.lv] - LVa[b.lv]; }, ids = function (a) { return a.sort(sx).map(function (x) { return x.id; }); };
    if (T7) {
      var N9 = Math.min(5, NN2), N78 = NN2 - N9, cds = [];
      p1d.forEach(function (x) { if (cds.indexOf(x.code) < 0) cds.push(x.code); });
      cds.sort(cmpC); var cdsS = cds.slice().sort(function (a, b) { return (dangSai[b] ? 1 : 0) - (dangSai[a] ? 1 : 0) || cmpC(a, b); });
      for (var v7 = 0; v7 < 40 && P2.length < N78; v7++) {
        var them7 = 0;
        cdsS.forEach(function (c) { if (P2.length < N78) { var t = lay1(p1d, function (x) { return x.code === c && x.lv === "TH"; }) || lay1(p1d, function (x) { return x.code === c && x.lv === "VD"; }); if (t) { P2.push(t); them7++; } } });
        if (!them7) break;
      }
      tron(Object.keys(nhan)).forEach(function (k) { if (P2.length < N78) { var t = lay1(nhan[k], function (x) { return x.lv === "TH" || x.lv === "VD"; }); if (t) P2.push(t); } });
      while (P2.length < NN2) { var t9 = lay1(pool, function (x) { return x.lv === "VD" && x.nh !== "hsg" && dangSai[x.code]; }) || lay1(pool, function (x) { return x.lv === "VD" && x.nh !== "hsg"; }); if (!t9) break; t9.m9 = 1; P2.push(t9); }
      p2nhom = function (x) { return x.code; };
    } else if (T78) {
      var hk = function (lv) { return function (x) { return x.nh === "hk" && x.lv === lv; }; }, NVD = Math.round(NN2 * 0.65);
      for (z3 = 0; P2.length < NVD && z3 < 400; z3++) { var gg = nhom2[z3 % 4], t8 = lay1(pool, (function (g) { return function (x) { return x.cau === g && x.nh === "hk" && x.lv === "VD"; }; })(gg)); if (t8) P2.push(t8); }
      while (P2.length < NVD) { var t8b = lay1(pool, hk("VD")); if (!t8b) break; P2.push(t8b); }
      var chBai = {}; all.forEach(function (x) { if (x.src === "vip") chBai[x.ch] = 1; });   // ưu tiên câu thuộc các chương của bài kiểm tra
      var p3aBai = all.filter(function (x) { return x.src === "p3a" && chBai[x.ch]; }), p3aKhac = all.filter(function (x) { return x.src === "p3a" && !chBai[x.ch]; });
      var hk2 = function (x) { return x.nh === "hk"; };
      while (P2.length < NN2) { var t10 = lay1(pool, hk("VDC")) || lay1(p3aBai, hk2) || lay1(pool, hk("VD")) || lay1(p3aKhac, hk("VD")) || lay1(p3aKhac, hk2); if (!t10) break; P2.push(t10); }
      p2nhom = function (x) { return x.src === "pool" ? x.cau : x.code; };
    } else {
      while (P2.length < NN2 && z3 < 400) { var g = nhom2[z3 % 4]; if ((chon2[g] || 0) < Math.ceil(NN2 / 4)) { var it5 = lay1(pool, function (x) { return x.cau === g; }); if (it5) { P2.push(it5); chon2[g] = (chon2[g] || 0) + 1; } } z3++; }
      while (P2.length < NN2) { var it6 = lay1(pool); if (!it6) break; P2.push(it6); }
      p2nhom = function (x) { return x.cau; };
    }
    var g2 = {}; P2.forEach(function (x) { var k = p2nhom(x); (g2[k] = g2[k] || []).push(x); });
    var nhomP3 = function (src) { var o = [], m = {}; if (KO3) return o; items.forEach(function (x) { if (x[10] === src) { if (!m[x[5]]) { m[x[5]] = { code: x[5], ids: [] }; o.push(m[x[5]]); } m[x[5]].ids.push(x[0]); } }); return o; };
    var p3a = nhomP3("p3a"), p3b = nhomP3("p3b");
    return {
      p1: k1.map(function (c) { return { code: c, ids: ids(gp[c]) }; }),
      p2: Object.keys(g2).sort(cmpC).map(function (g) { return { code: g, ids: ids(g2[g]) }; }), p2k: p2k,
      p3: [].concat.apply([], p3a.concat(p3b).map(function (g) { return g.ids; })), p3a: p3a, p3b: p3b,
      loi: sai.length, gioi: GIOI1, muc9: MUC9, l10: true, diem: DIEM, ko3: KO3
    };
  }
  var used = {}, byKey = {}, byCode = {}, byCh = {}, byId = {}, keyLv = {}, keyCode = {}, keyCh = {};
  items.forEach(function (x) {
    var it = { id: x[0], goc: x[1], ban: x[2], vip: x[3], cau: x[4], code: x[5], lv: x[6], loai: x[7], ch: x[8], bai: x[9], src: x[10] };
    byId[it.id] = it;
    if (it.src === "vip" && it.ban > 0) { var key = it.vip + ":" + it.cau; (byKey[key] = byKey[key] || []).push(it); keyLv[key] = it.lv; keyCode[key] = it.code; keyCh[key] = it.ch; }
    (byCode[it.code] = byCode[it.code] || []).push(it);
    if (it.src !== "p3" && it.src !== "p3t" && it.src !== "p1x") (byCh[it.ch] = byCh[it.ch] || []).push(it);
  });
  Object.keys(byKey).forEach(function (k) { byKey[k] = tron(byKey[k]); });
  Object.keys(byCode).forEach(function (k) { byCode[k] = tron(byCode[k]); });
  Object.keys(byCh).forEach(function (k) { byCh[k] = tron(byCh[k]); });
  function lay(list, ok) { for (var j = 0; j < (list || []).length; j++) { var it = list[j]; if (!used[it.id] && (!ok || ok(it))) { used[it.id] = 1; return it; } } return null; }
  // 1) xếp các câu gốc theo mức độ cần vá
  var RANK = function (r) {
    if (!r) return 9;
    var bad = r.st === "bad" || r.st === "part";
    if (bad && r.f !== "kc") return 0;          // sai – chắc chắn (hoặc sai không đánh dấu)
    if (r.f === "cb") return 1;                  // chưa biết làm
    if (bad) return 2;                           // sai – không chắc
    if (r.st === "none") return 3;               // chưa làm
    if (r.f === "kc") return 4;                  // đúng – không chắc
    return 9;
  };
  var E = Object.keys(byKey).map(function (k) { return { k: k, r: RANK(kq[k]), o: (kq[k] && kq[k].ord) || 0 }; })
    .filter(function (e) { return e.r < 9; }).sort(function (a, b) { return a.r - b.r || a.o - b.o; });
  // 2) PHẦN 1: 20 bài – bản nhân của câu sai + câu cùng dạng khác cách hỏi (mức TH–VD)
  var p1 = [], vong = 0, vua = function (it) { return it.lv === "TH" || it.lv === "VD"; };
  var GIOI = !!opt.gioi, laVD = function (it) { return it.lv === "VD"; };
  if (GIOI) {   // bản 147: học sinh đạt 9–10 điểm – PHẦN 1 = 20 bài vận dụng
    var EV = E.filter(function (e) { return keyLv[e.k] === "VD"; }), daCode = {};
    for (var r1 = 0; r1 < 2 && p1.length < 10; r1++) EV.forEach(function (e) { if (p1.length < 10) { var c = lay(byKey[e.k]); if (c) { p1.push(c); daCode[c.code] = 1; } } });
    tron(items.filter(function (x) { return x[10] === "p1x"; }).map(function (x) { return x[0]; })).forEach(function (id) {
      if (p1.length < N1 && !used[id]) { var x = byId[id]; used[id] = 1; p1.push(x); daCode[x.code] = 1; } });
    var chs1 = Object.keys(byCh), z1 = 0;
    for (var luot = 0; luot < 2 && p1.length < N1; luot++) {   // lượt 1: dạng mới; lượt 2: dạng nào cũng được
      z1 = 0; while (p1.length < N1 && z1 < chs1.length * 60) { var it1 = lay(byCh[chs1[z1 % chs1.length]], function (x) { return laVD(x) && (luot || !daCode[x.code]); }); if (it1) { p1.push(it1); daCode[it1.code] = 1; } z1++; }
    }
  }
  while (!GIOI && p1.length < N1 && E.length && vong < 6) {
    var them = 0;
    for (var a = 0; a < E.length && p1.length < N1; a++) {
      var e = E[a], c = lay(byKey[e.k]);
      if (c && LV[c.lv] <= 2) { p1.push(c); them++; } else if (c) used[c.id] = 0;   // bản 147: câu VDC sai không vào Phần 1 (đã có ở Phần 3)
      if (p1.length >= N1) break;
      var d = lay(byCode[keyCode[e.k]], function (it) { return vua(it) && it.goc !== (byKey[e.k][0] || {}).goc && !(it.src === "vip" && it.vip + ":" + it.cau === e.k); });
      if (d) { p1.push(d); them++; }
    }
    vong++; if (!them) break;
  }
  if (!GIOI && p1.length < N1) {   // em làm tốt: thêm câu TH–VD trải đều các chương của bộ
    var chs = Object.keys(byCh), z = 0;
    while (p1.length < N1 && z < 400) { var it2 = lay(byCh[chs[z % chs.length]], vua); if (it2) p1.push(it2); z++; }
  }
  // 3) PHẦN 2: 2–3 mảng (chương) yếu nhất, mỗi mảng ≥ 10 bài VD–VDC
  var w = {}; E.forEach(function (e) { var ch = keyCh[e.k]; w[ch] = (w[ch] || 0) + (5 - e.r) * (1 + LV[keyLv[e.k]]); });
  var nhom = Object.keys(byCh).filter(function (ch) { return byCh[ch].filter(function (it) { return !used[it.id] && LV[it.lv] >= 2; }).length >= N2; })
    .sort(function (a, b) { return (w[b] || 0) - (w[a] || 0) || a - b; });
  var soNhom = E.length ? Math.min(NG, Math.max(2, Object.keys(w).length)) : 2;
  nhom = nhom.slice(0, soNhom);
  var p2 = nhom.map(function (ch) {
    var ds = [];
    E.forEach(function (e) { if (ds.length < 4 && keyCh[e.k] == ch && LV[keyLv[e.k]] >= 2) { var c = lay(byKey[e.k]); if (c) ds.push(c); } });
    while (ds.length < N2) { var it = lay(byCh[ch], function (x) { return LV[x.lv] >= 2; }); if (!it) break; ds.push(it); }
    ds.sort(function (a, b) { return LV[a.lv] - LV[b.lv] || a.bai - b.bai; });
    return { ch: +ch, ids: ds.map(function (x) { return x.id; }) };
  });
  // 4) PHẦN 3 (bản 152): 30 câu trích đề thi thử TN THPT + đề HSG trường/cụm/tỉnh (VDC trước), thiếu thì câu VDC kho cùng chương
  var p3 = [], vdcKeys = Object.keys(byKey).filter(function (k) { return keyLv[k] === "VDC"; });
  vdcKeys.sort(function (a, b) { return RANK(kq[a]) - RANK(kq[b]); });
  tron(vdcKeys.filter(function (k) { return RANK(kq[k]) === 9; })).forEach(function (k) { vdcKeys.splice(vdcKeys.indexOf(k), 1); vdcKeys.push(k); });
  for (var v = 0; v < vdcKeys.length && p3.length < N3VDC; v++) { var c3 = lay(byKey[vdcKeys[v]]); if (c3) p3.push(c3); }
  // bản 152b: 15 câu đề thi thử / chính thức TN THPT (src p3t, xếp trước) + 15 câu đề HSG (src p3); nhóm nào thiếu thì nhóm kia bù
  var N3T = opt.n3t || 15, lvR = { VDC: 0, VD: 1, TH: 2, NB: 3 };
  var nhom = function (src) { var a = items.filter(function (x) { return x[10] === src; }), out = [];
    [0, 1, 2, 3].forEach(function (r) { out = out.concat(tron(a.filter(function (x) { return (lvR[x[6]] == null ? 3 : lvR[x[6]]) === r; }).map(function (x) { return x[0]; }))); }); return out; };
  var dsT = nhom("p3t"), dsH = nhom("p3"), p3t = [], p3h = [];
  dsT.forEach(function (id) { if (p3t.length < N3T && !used[id]) { used[id] = 1; p3t.push({ id: id }); } });
  dsH.forEach(function (id) { if (p3t.length + p3h.length < N3 && !used[id]) { used[id] = 1; p3h.push({ id: id }); } });
  dsT.forEach(function (id) { if (p3t.length + p3h.length < N3 && !used[id]) { used[id] = 1; p3t.push({ id: id }); } });
  var lvOf = {}; items.forEach(function (x) { lvOf[x[0]] = lvR[x[6]] == null ? 3 : lvR[x[6]]; });
  var deTruoc = function (a, b) { return lvOf[b.id] - lvOf[a.id]; };   // trong mỗi nhóm: câu dễ trước, khó sau
  p3 = p3.concat(p3t.sort(deTruoc), p3h.sort(deTruoc));
  if (p3.length < N3) Object.keys(byCh).forEach(function (ch) { var it = lay(byCh[ch], function (x) { return x.lv === "VDC"; }); if (it && p3.length < N3) p3.push(it); });
  // nhóm Phần 1 theo dạng (thứ tự bài học), trong dạng dễ trước khó sau
  var g = {}; p1.forEach(function (x) { (g[x.code] = g[x.code] || []).push(x); });
  var codes = Object.keys(g).sort(function (a, b) { var A = a.split("."), B = b.split("."); for (var i = 1; i < 4; i++) { var d = (+A[i] || 0) - (+B[i] || 0); if (d) return d; } return 0; });
  return {
    p1: codes.map(function (c) { return { code: c, ids: g[c].sort(function (a, b) { return LV[a.lv] - LV[b.lv]; }).map(function (x) { return x.id; }) }; }),
    p2: p2, p3: p3.map(function (x) { return x.id; }),
    loi: E.length, gioi: GIOI
  };
}
if (typeof module !== "undefined") module.exports = { btChon: btChon };
