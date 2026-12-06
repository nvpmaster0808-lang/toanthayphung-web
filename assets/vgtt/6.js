/* Vạn Giới Toán Tiên – gói câu hỏi mở rộng LỚP 6 (Phàm Nhân Giới) – toanthayphung.vn
   Chương II. Tính chia hết trong tập hợp các số tự nhiên (SGK Kết nối tri thức 6) */
(function () {
  "use strict";
  const { R, P, SH, gcd, M, uniq } = window.VGH;
  const lcm = (a, b) => a / gcd(a, b) * b;
  const isP = n => { if (n < 2) return false; for (let i = 2; i * i <= n; i++) if (n % i === 0) return false; return true; };
  const PR = [2, 3, 5, 7, 11, 13, 17, 19, 23, 29, 31, 37, 41, 43, 47, 53, 59, 61, 67, 71, 73, 79, 83, 89, 97];
  const fac = n => { const o = []; let m = n; for (let p = 2; p * p <= m; p++) { let e = 0; while (m % p === 0) { m /= p; e++; } if (e) o.push([p, e]); } if (m > 1) o.push([m, 1]); return o; };
  const facTex = n => fac(n).map(([p, e]) => e > 1 ? p + "^{" + e + "}" : String(p)).join(" \\cdot ");
  const nDiv = n => fac(n).reduce((s, [, e]) => s * (e + 1), 1);
  const divs = n => { const o = []; for (let i = 1; i <= n; i++) if (n % i === 0) o.push(i); return o; };
  const comp = r => { let x; do { x = R(r, 12, 99); } while (isP(x)); return x; };

  const L = [
    [ // 1. dấu hiệu chia hết cho 2, cho 5
      r => { const k = P(r, [2, 5]); const ok = k === 5 ? R(r, 10, 199) * 5 : R(r, 50, 999) * 2; const ds = []; while (ds.length < 3) { const x = R(r, 101, 1999); if (x % k && !ds.includes(x)) ds.push(x); }
        return { t: "mc", q: `Số nào sau đây **chia hết cho ${k}**?`, a: M(ok), d: ds.map(M),
          lg: `Bước 1: Dấu hiệu chia hết cho ${k}: chữ số tận cùng là ${k === 2 ? "0; 2; 4; 6; 8" : "0 hoặc 5"}.\nBước 2: Chỉ có ${ok} có chữ số tận cùng là ${ok % 10}.\nKết luận: ${ok} chia hết cho ${k}.` }; },
      r => { const x = R(r, 100, 9999), both = x % 10 === 0; return { t: "tf", q: `Số ${M(x)} chia hết cho **cả 2 và 5**.`, a: both,
        lg: `Bước 1: Một số chia hết cho cả 2 và 5 khi chữ số tận cùng là 0.\nBước 2: Chữ số tận cùng của ${x} là ${x % 10}.\nKết luận: Khẳng định ${both ? "ĐÚNG" : "SAI"}.` }; }
    ],
    [ // 2. dấu hiệu chia hết cho 3, cho 9
      r => { const k = P(r, [3, 9]); let ok; do { ok = R(r, 1000, 99999); } while (ok % k); const ds = []; while (ds.length < 3) { const x = R(r, 1000, 99999); if (x % 3 && !ds.includes(x)) ds.push(x); }
        const s = String(ok).split("").reduce((a, b) => a + +b, 0);
        return { t: "mc", q: `Số nào sau đây **chia hết cho ${k}**?`, a: M(ok), d: ds.map(M),
          lg: `Bước 1: Một số chia hết cho ${k} khi tổng các chữ số chia hết cho ${k}.\nBước 2: Tổng các chữ số của ${ok} là ${String(ok).split("").join(" + ")} = ${s}, chia hết cho ${k}.\nKết luận: ${ok} chia hết cho ${k}.` }; },
      r => { const a = R(r, 1, 9), b = R(r, 0, 9), c = R(r, 0, 9), s0 = a + b + c; const star = (9 - s0 % 9) % 9; const sols = star === 0 ? [0, 9] : [star];
        return { t: "num", q: `Thay dấu * bởi chữ số **lớn nhất** để số ${M("\\overline{" + a + b + c + "*}")} chia hết cho 9.`, a: Math.max(...sols),
          lg: `Bước 1: Tổng các chữ số là ${a} + ${b} + ${c} + * = ${s0} + *.\nBước 2: Cần ${s0} + * chia hết cho 9, với * là chữ số từ 0 đến 9: * ∈ {${sols.join("; ")}}.\nKết luận: Chữ số lớn nhất là ${Math.max(...sols)}.` }; }
    ],
    [ // 3. ước và bội
      r => { const n = P(r, [12, 18, 20, 24, 28, 30, 36, 40, 42, 45, 48, 50, 54, 60, 72, 80, 84, 90, 96, 100]); const k = divs(n).length;
        return { t: "num", q: `Số ${M(n)} có bao nhiêu ước?`, a: k,
          lg: `Bước 1: Liệt kê các ước của ${n}: ${divs(n).join("; ")}.\nBước 2: Đếm được ${k} ước.\nKết luận: ${n} có ${k} ước.` }; },
      r => { const k = R(r, 3, 12), lim = R(r, 40, 120), c = Math.floor((lim - 1) / k); const bs = Array.from({ length: c + 1 }, (_, i) => i * k);
        return { t: "num", q: `Có bao nhiêu bội của ${M(k)} nhỏ hơn ${M(lim)} (kể cả số 0)?`, a: c + 1,
          lg: `Bước 1: Các bội của ${k} có dạng ${k}·m với m ∈ ℕ: ${bs.slice(0, 4).join("; ")}; … ; ${bs[bs.length - 1]}.\nBước 2: Từ 0 đến ${c} có ${c + 1} giá trị của m.\nKết luận: Có ${c + 1} bội.` }; }
    ],
    [ // 4. số nguyên tố, hợp số
      r => { const p = P(r, PR.filter(x => x > 10)); const ds = []; while (ds.length < 3) { const x = comp(r); if (x % 2 && !ds.includes(x)) ds.push(x); else if (!ds.includes(x) && r() < 0.2) ds.push(x); }
        return { t: "mc", q: "Số nào sau đây là **số nguyên tố**?", a: M(p), d: ds.map(M),
          lg: `Bước 1: Số nguyên tố là số tự nhiên lớn hơn 1 chỉ có hai ước là 1 và chính nó.\nBước 2: ${ds.map(x => x + " = " + facTex(x).replace(/ \\cdot /g, " · ").replace(/\^\{(\d+)\}/g, "^$1")).join("; ")} đều là hợp số; ${p} không chia hết cho số nguyên tố nào nhỏ hơn hoặc bằng ${Math.floor(Math.sqrt(p))}.\nKết luận: ${p} là số nguyên tố.` }; },
      r => { const x = P(r, [0, 1, 2, ...PR.slice(0, 8), 9, 15, 21, 27, 33, 39, 51, 57]); const pr = isP(x);
        return { t: "tf", q: `Số ${M(x)} là số nguyên tố.`, a: pr,
          lg: x < 2 ? `Bước 1: Số nguyên tố phải lớn hơn 1.\nKết luận: ${x} không là số nguyên tố, khẳng định SAI.` : `Bước 1: Xét các ước của ${x}: ${divs(x).join("; ")}.\nKết luận: ${x} ${pr ? "chỉ có hai ước nên là số nguyên tố – ĐÚNG" : "có nhiều hơn hai ước nên là hợp số – SAI"}.` }; }
    ],
    [ // 5. phân tích ra thừa số nguyên tố
      r => { const n = P(r, [60, 72, 84, 90, 96, 108, 120, 126, 140, 150, 168, 180, 198, 210, 225, 252, 270, 300, 315, 360]); const a = M(n + " = " + facTex(n));
        const f = fac(n); const w1 = f.map(([p, e]) => p + "^{" + (e + 1) + "}").join(" \\cdot "), w2 = f.map(([p, e]) => p + "^{" + e + "}").join(" + "), w3 = f.map(([p, e]) => (p * e)).join(" \\cdot ");
        return { t: "mc", q: `Phân tích số ${M(n)} ra thừa số nguyên tố được kết quả nào?`, a, d: uniq(a, [M(n + " = " + w1), M(n + " = " + w2), M(n + " = " + w3), M(n + " = 2 \\cdot " + n / 2)]),
          lg: `Bước 1: Chia liên tiếp ${n} cho các số nguyên tố từ nhỏ đến lớn.\nBước 2: Gom các thừa số giống nhau thành luỹ thừa.\nKết luận: ${a}.` }; },
      r => { const n = P(r, [36, 48, 72, 100, 108, 144, 180, 200, 225, 288, 360, 400]); const k = nDiv(n);
        return { t: "num", q: `Biết ${M(n + " = " + facTex(n))}. Số ${M(n)} có bao nhiêu ước?`, a: k,
          lg: `Bước 1: Nếu ${M("n = a^x \\cdot b^y \\cdot c^z")} (a, b, c nguyên tố) thì số ước là ${M("(x+1)(y+1)(z+1)")}.\nBước 2: ${fac(n).map(([, e]) => "(" + e + " + 1)").join(" · ")} = ${k}.\nKết luận: ${n} có ${k} ước.` }; }
    ],
    [ // 6. ƯCLN
      r => { const g = R(r, 2, 18), a = g * R(r, 2, 9), b = g * R(r, 2, 9); const G = gcd(a, b);
        return { t: "num", q: `Tìm ${M("\\text{ƯCLN}(" + a + ", " + b + ")")}.`, a: G,
          lg: `Bước 1: ${M(a + " = " + facTex(a))}; ${M(b + " = " + facTex(b))}.\nBước 2: Lấy các thừa số nguyên tố chung với số mũ nhỏ nhất.\nKết luận: ${M("\\text{ƯCLN}(" + a + ", " + b + ") = " + G)}.` }; },
      r => { const g = R(r, 4, 24), a = g * P(r, [2, 3, 5]), b = g * P(r, [7, 9, 11]); const G = gcd(a, b), k = divs(G).length;
        return { t: "num", q: `Số ${M(a)} và số ${M(b)} có bao nhiêu **ước chung**?`, a: k,
          lg: `Bước 1: Ước chung của hai số là ước của ƯCLN của chúng: ${M("\\text{ƯCLN}(" + a + ", " + b + ") = " + G)}.\nBước 2: Các ước của ${G}: ${divs(G).join("; ")}.\nKết luận: Có ${k} ước chung.` }; }
    ],
    [ // 7. BCNN
      r => { const a = R(r, 4, 30), b = R(r, 4, 30); const L0 = lcm(a, b);
        return { t: "num", q: `Tìm ${M("\\text{BCNN}(" + a + ", " + b + ")")}.`, a: L0,
          lg: `Bước 1: ${M(a + " = " + facTex(a))}; ${M(b + " = " + facTex(b))}.\nBước 2: Lấy tất cả thừa số nguyên tố chung và riêng với số mũ lớn nhất.\nKết luận: ${M("\\text{BCNN}(" + a + ", " + b + ") = " + L0)}.` }; },
      r => { const a = P(r, [4, 6, 8, 9, 10, 12, 15]), b = P(r, [6, 9, 10, 14, 15, 18, 20]), L0 = lcm(a, b), lo = R(r, 1, 3) * L0 + R(r, 1, L0 - 1), hi = lo + L0 * R(r, 2, 4);
        const ms = []; for (let x = Math.ceil(lo / L0) * L0; x <= hi; x += L0) ms.push(x);
        return { t: "num", q: `Có bao nhiêu số tự nhiên trong khoảng từ ${M(lo)} đến ${M(hi)} vừa chia hết cho ${M(a)}, vừa chia hết cho ${M(b)}?`, a: ms.length,
          lg: `Bước 1: Số chia hết cho cả ${a} và ${b} là bội của ${M("\\text{BCNN}(" + a + ", " + b + ") = " + L0)}.\nBước 2: Các bội của ${L0} trong khoảng đó: ${ms.join("; ")}.\nKết luận: Có ${ms.length} số.` }; }
    ],
    [ // 8. tính chất chia hết của tổng
      r => { const k = P(r, [3, 4, 5, 6, 7]); const a = k * R(r, 3, 40), b = k * R(r, 3, 40), c = R(r, 10, 99); const ok = (a + b + c) % k === 0;
        return { t: "tf", q: `Không tính tổng, cho biết: tổng ${M(a + " + " + b + " + " + c)} chia hết cho ${M(k)}.`, a: ok,
          lg: `Bước 1: ${a} và ${b} đều chia hết cho ${k}.\nBước 2: Tổng chia hết cho ${k} khi và chỉ khi ${c} chia hết cho ${k}; ${c} chia ${k} dư ${c % k}.\nKết luận: Khẳng định ${ok ? "ĐÚNG" : "SAI"}.` }; },
      r => { const k = P(r, [3, 4, 6, 7, 9]), a = k * R(r, 5, 30), b = R(r, 1, 50); const need = (k - b % k) % k;
        return { t: "num", q: `Tìm số tự nhiên ${M("x")} **nhỏ nhất** sao cho ${M(a + " + " + b + " + x")} chia hết cho ${M(k)}.`, a: need,
          lg: `Bước 1: ${a} chia hết cho ${k}, nên cần ${M(b + " + x")} chia hết cho ${k}.\nBước 2: ${b} chia ${k} dư ${b % k}, cần thêm ${need} để tròn bội của ${k}.\nKết luận: ${M("x = " + need)}.` }; }
    ],
    [ // 9. bài toán thực tế ƯCLN
      r => { const g = R(r, 4, 16), m = R(r, 2, 9), n = R(r, 2, 9), u = gcd(m, n) === 1 ? 1 : 0; const a = g * m * (u ? 1 : 1), b = g * n; const G = gcd(a, b);
        return { t: "num", q: `Cô giáo có ${M(a)} quyển vở và ${M(b)} chiếc bút. Cô muốn chia đều vở và bút thành các phần quà như nhau. Có thể chia được **nhiều nhất** bao nhiêu phần quà?`, a: G,
          lg: `Bước 1: Số phần quà là ước chung của ${a} và ${b}; nhiều nhất là ${M("\\text{ƯCLN}(" + a + ", " + b + ")")}.\nBước 2: ${M("\\text{ƯCLN}(" + a + ", " + b + ") = " + G)}.\nKết luận: Nhiều nhất ${G} phần quà (mỗi phần ${a / G} vở, ${b / G} bút).` }; },
      r => { const g = R(r, 3, 12), m = R(r, 3, 12), n = R(r, 2, 9); const a = g * m, b = g * n, G = gcd(a, b);
        return { t: "num", q: `Một mảnh vườn hình chữ nhật có kích thước ${M(a)} m và ${M(b)} m được chia thành các ô vuông bằng nhau có cạnh là số tự nhiên (mét), không thừa đất. Cạnh ô vuông **lớn nhất** là bao nhiêu mét?`, a: G,
          lg: `Bước 1: Cạnh ô vuông phải là ước chung của ${a} và ${b}.\nBước 2: Cạnh lớn nhất là ${M("\\text{ƯCLN}(" + a + ", " + b + ") = " + G)}.\nKết luận: ${G} m.` }; }
    ],
    [ // 10. bài toán thực tế BCNN (điểm 10)
      r => { const [a, b, c] = SH(r, [10, 12, 15, 18, 20, 24, 30, 36]).slice(0, 3); const L0 = lcm(lcm(a, b), c); const k = R(r, 1, 3); const lo = L0 * k - R(r, 1, Math.floor(L0 / 2)), hi = lo + L0 - 1; const x = Math.ceil(lo / L0) * L0;
        return { t: "num", q: `Số học sinh của một trường khi xếp hàng ${a}, hàng ${b}, hàng ${c} đều vừa đủ. Biết số học sinh trong khoảng từ ${M(lo)} đến ${M(hi)}. Trường có bao nhiêu học sinh?`, a: x,
          lg: `Bước 1: Số học sinh là bội chung của ${a}, ${b}, ${c}.\nBước 2: ${M("\\text{BCNN}(" + a + ", " + b + ", " + c + ") = " + L0)}, các bội: ${L0}; ${2 * L0}; ${3 * L0}; …\nBước 3: Bội nằm trong khoảng ${lo} – ${hi} là ${x}.\nKết luận: Trường có ${x} học sinh.` }; },
      r => { const [a, b, c] = SH(r, [3, 4, 5, 6, 8, 9, 10, 12]).slice(0, 3); const L0 = lcm(lcm(a, b), c); const k = R(r, 2, 6); const x = L0 * k - 1;
        return { t: "num", q: `Một số học sinh khi xếp hàng ${a}, hàng ${b}, hàng ${c} đều **thiếu 1 bạn**. Biết số học sinh nằm trong khoảng từ ${M(L0 * (k - 1))} đến ${M(L0 * k + 1)}. Tìm số học sinh.`, a: x,
          lg: `Bước 1: Thêm 1 bạn thì xếp hàng ${a}, ${b}, ${c} đều vừa đủ, nên (số học sinh + 1) là bội chung của ${a}, ${b}, ${c}.\nBước 2: ${M("\\text{BCNN}(" + a + ", " + b + ", " + c + ") = " + L0)}; bội trong khoảng ${L0 * (k - 1) + 1} – ${L0 * k + 2} là ${L0 * k}.\nBước 3: Số học sinh là ${L0 * k} − 1 = ${x}.\nKết luận: ${x} học sinh.` }; }
    ]
  ];
  const BAO = ["Chia hết cho 2: tận cùng 0; 2; 4; 6; 8. Chia hết cho 5: tận cùng 0 hoặc 5",
    "Chia hết cho 3 (cho 9): tổng các chữ số chia hết cho 3 (cho 9)",
    "$n = a^x \\cdot b^y \\cdot c^z$ thì $n$ có $(x+1)(y+1)(z+1)$ ước",
    "ƯCLN: thừa số **chung**, số mũ **nhỏ nhất**; BCNN: thừa số **chung và riêng**, số mũ **lớn nhất**",
    "Chia đều nhiều nhất → ƯCLN; cùng lúc / xếp hàng vừa đủ → BCNN"];
  const G = window.GAME_DE = window.GAME_DE || {};
  G["6"] = Object.assign(G["6"] || {}, { 1: { ten: "Tính chia hết", lv: L, bao: BAO } });
})();
/* Lượt 2 – LỚP 6 · Chương II. Tính chia hết trong tập hợp các số tự nhiên: thêm 2 mẫu mỗi cảnh giới (đủ 4 mẫu) – không dùng ⇔, ⇒ */
(function () {
  "use strict";
  const { R, P, SH, gcd, M, uniq } = window.VGH;
  const lcm = (a, b) => a / gcd(a, b) * b;
  const isP = n => { if (n < 2) return false; for (let i = 2; i * i <= n; i++) if (n % i === 0) return false; return true; };
  const ds = n => String(n).split("").reduce((s, c) => s + +c, 0);
  const divs = n => { const o = []; for (let i = 1; i <= n; i++) if (n % i === 0) o.push(i); return o; };
  const fac = n => { const o = []; let m = n; for (let p = 2; p * p <= m; p++) while (m % p === 0) { o.push(p); m /= p; } if (m > 1) o.push(m); return o; };
  const facT = n => { const c = {}; fac(n).forEach(p => c[p] = (c[p] || 0) + 1); return Object.keys(c).map(p => p + (c[p] > 1 ? "^" + c[p] : "")).join(" \\cdot "); };
  const ADD = [
    [ // 1. chia hết cho 2, 5
      r => { const ab = R(r, 10, 99), k = R(r, 0, 2); const cond = ["chia hết cho cả 2 và 5", "chia hết cho 2 nhưng không chia hết cho 5, và * lớn nhất", "chia hết cho 5 nhưng không chia hết cho 2"][k], d = [0, 8, 5][k];
        return { t: "fill", q: `Kéo thả chữ số thích hợp thay cho dấu * để số ${M("\\overline{" + ab + "*}")} ${cond}: * = [[1]]`, slots: [String(d)], extra: uniq(String(d), ["0", "5", "8", "2", "4"]).slice(0, 3),
          lg: `Bước 1: Chia hết cho 2: chữ số tận cùng chẵn; chia hết cho 5: tận cùng là 0 hoặc 5.\nBước 2: ${["Cần tận cùng vừa chẵn vừa là 0 hoặc 5, nên * = 0.", "Tận cùng chẵn và khác 0, chữ số lớn nhất là 8.", "Tận cùng là 0 hoặc 5 nhưng lẻ, nên * = 5."][k]}\nKết luận: * = ${d}.` }; },
      r => { const xs = SH(r, Array.from({ length: 40 }, (_, i) => R(r, 100, 999))).slice(0, 5); const k = P(r, [2, 5]); const good = xs.filter(x => x % k === 0);
        if (!good.length) xs[0] = xs[0] - (xs[0] % k); const g = xs.filter(x => x % k === 0); const ga = M("\\{" + g.join("; ") + "\\}");
        const all = M("\\{" + xs.join("; ") + "\\}"), other = M("\\{" + xs.filter(x => x % k !== 0).join("; ") + "\\}"), half = M("\\{" + xs.filter(x => x % (7 - k) === 0).join("; ") + "\\}");
        return { t: "mc", q: `Trong các số ${xs.map(M).join(", ")}, tập hợp các số **chia hết cho ${k}** là`, a: ga, d: uniq(ga, [all, other, half, M("\\{" + xs.slice(0, 2).join("; ") + "\\}"), M("\\varnothing")]).slice(0, 3),
          lg: `Bước 1: Số chia hết cho ${k} khi chữ số tận cùng ${k === 2 ? "là chữ số chẵn" : "là 0 hoặc 5"}.\nBước 2: Xét chữ số tận cùng của từng số.\nKết luận: ${ga}.` }; }
    ],
    [ // 2. chia hết cho 3, 9
      r => { const a = R(r, 1, 9), b = R(r, 0, 9), c = R(r, 0, 9); const s = a + b + c; let d = (9 - s % 9) % 9;
        return { t: "fill", q: `Kéo thả chữ số **nhỏ nhất** thay cho dấu * để số ${M("\\overline{" + a + b + c + "*}")} chia hết cho 9: * = [[1]]`, slots: [String(d)], extra: uniq(String(d), [String((d + 3) % 10), String((d + 1) % 10), String(9 - d), String((d + 6) % 10)]).slice(0, 3),
          lg: `Bước 1: Số chia hết cho 9 khi tổng các chữ số chia hết cho 9.\nBước 2: Tổng ${a} + ${b} + ${c} + * = ${s} + *.\nBước 3: Chữ số nhỏ nhất để ${s} + * chia hết cho 9 là ${d}.\nKết luận: * = ${d}.` }; },
      r => { const n = R(r, 100, 9999); const t = n % 3 === 0 && n % 9 !== 0;
        return { t: "tf", q: `Số ${M(n)} chia hết cho 3 nhưng **không** chia hết cho 9.`, a: t,
          lg: `Bước 1: Tổng các chữ số của ${n} là ${ds(n)}.\nBước 2: ${ds(n)} ${ds(n) % 3 === 0 ? "chia hết" : "không chia hết"} cho 3, ${ds(n) % 9 === 0 ? "chia hết" : "không chia hết"} cho 9.\nKết luận: Khẳng định ${t ? "ĐÚNG" : "SAI"}.` }; }
    ],
    [ // 3. ước và bội
      r => { const n = P(r, [12, 18, 20, 24, 28, 30, 36, 40, 42, 45, 48, 50, 54, 56, 60, 63, 72, 80, 84, 90]); const it = SH(r, divs(n)).slice(0, 4).sort((a, b) => a - b);
        return { t: "order", q: `Các số sau đều là ước của ${M(n)}. Kéo thả để sắp xếp chúng theo thứ tự **tăng dần** (nhỏ ở trên):`, items: it.map(M),
          lg: `Bước 1: Tập ước của ${n}: ${M("\\{" + divs(n).join("; ") + "\\}")}.\nKết luận: Thứ tự tăng dần: ${it.join(", ")}.` }; },
      r => { const k = R(r, 3, 15), a = R(r, 10, 80), b = a + R(r, 20, 120); const n = Math.floor(b / k) - Math.floor((a - 1) / k);
        return { t: "num", q: `Có bao nhiêu bội của ${M(k)} nằm trong đoạn từ ${M(a)} đến ${M(b)}?`, a: n,
          lg: `Bước 1: Bội nhỏ nhất ${M("\\ge " + a)} là ${Math.ceil(a / k) * k}; bội lớn nhất ${M("\\le " + b)} là ${Math.floor(b / k) * k}.\nBước 2: Số bội: ${M("(" + Math.floor(b / k) * k + " - " + Math.ceil(a / k) * k + ") : " + k + " + 1 = " + n)}.\nKết luận: ${n} bội.` }; }
    ],
    [ // 4. số nguyên tố, hợp số
      r => { const pr = SH(r, [2, 3, 5, 7, 11, 13, 17, 19, 23, 29, 31, 37, 41, 43, 47, 53, 59, 61, 67, 71]).slice(0, 3); const h = P(r, [51, 57, 87, 91, 93, 111, 119, 133, 143, 161, 187, 203]); const good = M(h); const f = fac(h);
        return { t: "mc", q: "Số nào sau đây là **hợp số**?", a: good, d: pr.map(M),
          lg: `Bước 1: Các số ${pr.join(", ")} chỉ có hai ước là 1 và chính nó nên là số nguyên tố.\nBước 2: ${M(h + " = " + f.join(" \\cdot "))} có nhiều hơn hai ước.\nKết luận: ${good}.` }; },
      r => { const p = P(r, [2, 3, 5, 7, 11, 13, 17, 19, 23, 29]), q = P(r, [3, 5, 7, 11, 13, 17, 19, 23, 29, 31]); const s = p + q; const t = isP(s);
        return { t: "tf", q: `Tổng của hai số nguyên tố ${M(p)} và ${M(q)} là một số nguyên tố.`, a: t,
          lg: `Bước 1: ${M(p + " + " + q + " = " + s)}.\nBước 2: ${t ? s + " chỉ có hai ước là 1 và " + s : M(s + " = " + fac(s).join(" \\cdot ")) + " nên là hợp số"}.\nKết luận: Khẳng định ${t ? "ĐÚNG" : "SAI"}.` }; }
    ],
    [ // 5. phân tích ra thừa số nguyên tố
      r => { const a = R(r, 1, 4), b = R(r, 1, 3), c = R(r, 1, 2); const n = 2 ** a * 3 ** b * 5 ** c;
        return { t: "fill", q: `Phân tích ${M(n + " = 2^a \\cdot 3^b \\cdot 5^c")}. Kéo thả số mũ thích hợp: ${M("a =")} [[1]], ${M("b =")} [[2]], ${M("c =")} [[3]]`, slots: [String(a), String(b), String(c)], extra: [...new Set([String(a + 1), String(b + 1), String(c + 1), "0", "5", "6"])].filter(x => ![String(a), String(b), String(c)].includes(x)).slice(0, 3),
          lg: `Bước 1: Chia liên tiếp cho 2: được ${a} lần; cho 3: ${b} lần; cho 5: ${c} lần.\nBước 2: ${M(n + " = 2^" + a + " \\cdot 3^" + b + " \\cdot 5^" + c)}.\nKết luận: Các số mũ lần lượt là ${a}, ${b}, ${c}.` }; },
      r => { const n = P(r, [2, 3]) * P(r, [2, 3, 5]) * P(r, [2, 3, 5, 7]) * P(r, [5, 7, 11]); const f = fac(n); const steps = []; let m = n; f.forEach(p => { steps.push(M(m + " : " + p + " = " + m / p)); m /= p; });
        if (new Set(steps).size !== steps.length || steps.length < 3) return { t: "num", q: `Số ${M(n)} có bao nhiêu ước nguyên tố khác nhau?`, a: new Set(f).size, lg: `Bước 1: ${M(n + " = " + facT(n))}.\nKết luận: ${new Set(f).size}.` };
        return { t: "order", q: `Phân tích ${M(n)} ra thừa số nguyên tố bằng cách chia liên tiếp cho ước nguyên tố nhỏ nhất. Kéo thả để sắp xếp các phép chia đúng thứ tự:`, items: steps,
          lg: `Bước 1: Mỗi lần chia cho ước nguyên tố nhỏ nhất của thương hiện tại.\nBước 2: ${steps.join("; ")}.\nKết luận: ${M(n + " = " + facT(n))}.` }; }
    ],
    [ // 6. ƯCLN
      r => { const g = R(r, 2, 15), x = R(r, 2, 12); let y = R(r, 2, 12); while (gcd(x, y) !== 1 || x === y) y = y >= 12 ? 2 : y + 1; const a = g * x, b = g * y; const sh = r() < 0.5; const claim = sh ? g : g * P(r, [2, 3]) > Math.min(a, b) ? g + 1 : g * 2; const t = claim === g;
        return { t: "tf", q: `${M("\\text{ƯCLN}(" + a + ", " + b + ") = " + claim)}.`, a: t,
          lg: `Bước 1: ${M(a + " = " + facT(a))}, ${M(b + " = " + facT(b))}.\nBước 2: Lấy các thừa số chung với số mũ nhỏ nhất: ${M("\\text{ƯCLN} = " + g)}.\nKết luận: Khẳng định ${t ? "ĐÚNG" : "SAI"}.` }; },
      r => { const g = R(r, 2, 12), x = R(r, 2, 9); let y = R(r, 2, 9); while (gcd(x, y) !== 1 || x === y) y = y >= 9 ? 2 : y + 1; const a = g * x, b = g * y, l = g * x * y;
        return { t: "fill", q: `Kéo thả số thích hợp: ${M("\\text{ƯCLN}(" + a + ", " + b + ") =")} [[1]] và ${M("\\text{BCNN}(" + a + ", " + b + ") =")} [[2]]`, slots: [String(g), String(l)], extra: uniq("x", [String(a * b), String(g * x), String(l * 2), "1"]).filter(v => v !== String(g) && v !== String(l)).slice(0, 3),
          lg: `Bước 1: ${M(a + " = " + facT(a))}, ${M(b + " = " + facT(b))}.\nBước 2: ƯCLN: thừa số chung, số mũ nhỏ nhất: ${g}. BCNN: thừa số chung và riêng, số mũ lớn nhất: ${l}.\nKết luận: ƯCLN = ${g}, BCNN = ${l}.` }; }
    ],
    [ // 7. BCNN
      r => { const a = P(r, [4, 6, 8, 9, 10, 12, 14, 15, 16, 18, 20]); let b = P(r, [6, 9, 10, 12, 15, 21, 24, 25, 27, 30]); if (b === a) b += 2; const l = lcm(a, b); const good = M(l);
        return { t: "mc", q: `${M("\\text{BCNN}(" + a + ", " + b + ")")} bằng`, a: good, d: uniq(good, [M(a * b), M(gcd(a, b)), M(l * 2), M(l + a)]).slice(0, 3),
          lg: `Bước 1: ${M(a + " = " + facT(a))}, ${M(b + " = " + facT(b))}.\nBước 2: Lấy tích các thừa số chung và riêng với số mũ lớn nhất: ${M(facT(l) + " = " + l)}.\nKết luận: ${good}.` }; },
      r => { const a = P(r, [12, 18, 20, 24, 28, 30, 36, 40]); let b = P(r, [15, 16, 21, 27, 42, 45, 48]); const l = lcm(a, b);
        return { t: "order", q: `Kéo thả để sắp xếp đúng các bước tìm ${M("\\text{BCNN}(" + a + ", " + b + ")")}:`, items: [`Phân tích: ${M(a + " = " + facT(a))}, ${M(b + " = " + facT(b))}`, "Chọn các thừa số nguyên tố chung và riêng", "Lấy mỗi thừa số với số mũ lớn nhất", `Lập tích: ${M(facT(l) + " = " + l)}`],
          lg: `Bước 1: Phân tích ra thừa số nguyên tố.\nBước 2: Chọn thừa số chung và riêng.\nBước 3: Lấy số mũ lớn nhất.\nKết luận: ${M("\\text{BCNN}(" + a + ", " + b + ") = " + l)}.` }; }
    ],
    [ // 8. tính chất chia hết của tổng
      r => { const k = P(r, [3, 4, 6, 7, 8, 9]); const a = k * R(r, 3, 30), b = k * R(r, 3, 30) + R(r, 1, k - 1), c = k * R(r, 2, 20); const both = r() < 0.5; const s = both ? a + c : a + b; const t = s % k === 0;
        return { t: "tf", q: `Không cần tính, khẳng định: tổng ${M(both ? a + " + " + c : a + " + " + b)} chia hết cho ${M(k)}.`, a: t,
          lg: `Bước 1: ${M(a)} chia hết cho ${k}; ${both ? M(c) + " chia hết cho " + k : M(b) + " chia cho " + k + " dư " + (b % k)}.\nBước 2: ${both ? "Cả hai số hạng đều chia hết cho " + k + " nên tổng chia hết cho " + k : "Một số hạng chia hết, một số hạng không chia hết cho " + k + " nên tổng không chia hết cho " + k}.\nKết luận: Khẳng định ${t ? "ĐÚNG" : "SAI"}.` }; },
      r => { const k = P(r, [3, 5, 6, 7, 9]), a = R(r, 20, 200), b = R(r, 20, 200); const x = (k - (a + b) % k) % k;
        return { t: "num", q: `Tìm số tự nhiên ${M("x")} nhỏ nhất để ${M(a + " + " + b + " + x")} chia hết cho ${M(k)}.`, a: x,
          lg: `Bước 1: ${M(a + " + " + b + " = " + (a + b))}, chia ${k} dư ${(a + b) % k}.\nBước 2: Cần thêm ${M("x")} để bù đủ một bội của ${k}: ${M("x = " + x)}.\nKết luận: ${M("x = " + x)}.` }; }
    ],
    [ // 9. bài toán thực tế ƯCLN
      r => { const g = R(r, 3, 12), x = R(r, 2, 9); let y = R(r, 2, 9); while (gcd(x, y) !== 1 || x === y) y = y >= 9 ? 2 : y + 1; const nam = g * x, nu = g * y;
        return { t: "num", q: `Một lớp có ${M(nam)} nam và ${M(nu)} nữ. Cô muốn chia thành các tổ sao cho số nam, số nữ ở các tổ đều bằng nhau. Chia được **nhiều nhất** bao nhiêu tổ?`, a: g,
          lg: `Bước 1: Số tổ là ước chung của ${nam} và ${nu}; nhiều nhất là ${M("\\text{ƯCLN}(" + nam + ", " + nu + ")")}.\nBước 2: ${M(nam + " = " + facT(nam))}, ${M(nu + " = " + facT(nu))}: ƯCLN = ${g}.\nKết luận: ${g} tổ.` }; },
      r => { const g = R(r, 3, 15), x = R(r, 2, 8); let y = R(r, 2, 8); while (gcd(x, y) !== 1 || x === y) y = y >= 8 ? 2 : y + 1; const a = g * x, b = g * y; const good = M(x + " \\text{ quyển vở và } " + y + " \\text{ bút}");
        return { t: "mc", q: `Có ${M(a)} quyển vở và ${M(b)} chiếc bút chia đều thành nhiều phần thưởng nhất có thể (mỗi phần như nhau). Mỗi phần thưởng gồm`, a: good, d: uniq(good, [M(y + " \\text{ quyển vở và } " + x + " \\text{ bút}"), M(g + " \\text{ quyển vở và } " + g + " \\text{ bút}"), M((x + 1) + " \\text{ quyển vở và } " + y + " \\text{ bút}"), M(x + " \\text{ quyển vở và } " + (y + 1) + " \\text{ bút}")]).slice(0, 3),
          lg: `Bước 1: Số phần thưởng nhiều nhất: ${M("\\text{ƯCLN}(" + a + ", " + b + ") = " + g)}.\nBước 2: Mỗi phần: ${M(a + " : " + g + " = " + x)} quyển vở, ${M(b + " : " + g + " = " + y)} bút.\nKết luận: ${good}.` }; }
    ],
    [ // 10. bài toán BCNN nâng cao (điểm 9–10)
      r => { const [a, b] = P(r, [[4, 6], [6, 8], [6, 9], [8, 12], [9, 12], [10, 15], [12, 18], [6, 10], [8, 10]]), rr = R(r, 1, Math.min(a, b) - 1); const l = lcm(a, b), n = l + rr;
        return { t: "num", q: `Tìm số tự nhiên nhỏ nhất (lớn hơn ${M(rr)}) mà chia cho ${M(a)} và chia cho ${M(b)} đều dư ${M(rr)}.`, a: n,
          lg: `Bước 1: Gọi số cần tìm là ${M("n")}: ${M("n - " + rr)} chia hết cho cả ${a} và ${b}.\nBước 2: ${M("n - " + rr)} nhỏ nhất khác 0 là ${M("\\text{BCNN}(" + a + ", " + b + ") = " + l)}.\nBước 3: ${M("n = " + l + " + " + rr + " = " + n)}.\nKết luận: ${n}.` }; },
      r => { const [a, b, c] = P(r, [[10, 12, 15], [12, 15, 18], [8, 10, 12], [6, 8, 10], [9, 12, 15], [12, 16, 18]]), rr = R(r, 1, 5); const l = lcm(lcm(a, b), c); const k = R(r, 2, 4); const lo = l * k - R(r, 1, l - 1 - rr), hi = lo + l - 1; let n = 0; for (let v = lo; v <= hi; v++) if (v % l === rr) n = v;
        return { t: "num", q: `Số học sinh của một trường trong khoảng từ ${M(lo)} đến ${M(hi)}. Khi xếp hàng ${M(a)}, hàng ${M(b)}, hàng ${M(c)} đều thừa ${M(rr)} em. Trường có bao nhiêu học sinh?`, a: n,
          lg: `Bước 1: Số học sinh bớt ${rr} chia hết cho ${a}, ${b}, ${c}, tức là bội của ${M("\\text{BCNN}(" + a + ", " + b + ", " + c + ") = " + l)}.\nBước 2: Trong khoảng ${M("[" + (lo - rr) + "; " + (hi - rr) + "]")} chỉ có bội ${n - rr}.\nBước 3: Số học sinh: ${M((n - rr) + " + " + rr + " = " + n)}.\nKết luận: ${n} học sinh.` }; }
    ]
  ];
  const G = window.GAME_DE;
  ADD.forEach((gs, i) => G["6"][1].lv[i].push(...gs));
})();
/* =====================================================================
   VẠN GIỚI TOÁN TIÊN – GÓI CÂU VẬN DỤNG / VẬN DỤNG CAO
   LỚP 6 – CHƯƠNG I. TẬP HỢP CÁC SỐ TỰ NHIÊN (SGK Kết nối tri thức) – mã chương GAME_DE["6"][0]
   100 mẫu: 60 VD (cảnh giới 7–9, mỗi cảnh giới 20 mẫu) + 40 VDC (cảnh giới 10).
   Mỗi mẫu là hàm g(rng) sinh câu đổi số (≥ 100 bản khác nhau / mẫu).
   Lời giải 2 tầng: "Bước n: <bản ngắn> ⟦<bản siêu chi tiết>⟧" – web chỉ hiện bản ngắn,
   nút "Xem chi tiết" mở mọi khối ⟦…⟧.  q.gy = gợi ý 1 câu; q.tag = tag ẩn (xuất tài liệu).
   Th.S Nguyễn Văn Phùng – toanthayphung.vn – soạn 26/11/2026
   ===================================================================== */
(function () {
  "use strict";
  const H = window.VGH || {};
  const R = H.R || ((r, a, b) => a + Math.floor(r() * (b - a + 1)));
  const P = H.P || ((r, arr) => arr[Math.floor(r() * arr.length)]);
  const SH = H.SH || ((r, arr) => { const a = arr.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; });
  const M = s => "$" + s + "$";
  const uniq = (a, arr) => [...new Set(arr.map(String))].filter(x => x !== String(a));
  // số có từ 5 chữ số trở lên: tách lớp nghìn bằng khoảng trắng mảnh (dùng trong công thức)
  const N = x => { const s = String(x); return s.length > 4 ? s.replace(/\B(?=(\d{3})+(?!\d))/g, "\\,") : s; };
  const NT = x => { const s = String(x); return s.length > 4 ? s.replace(/\B(?=(\d{3})+(?!\d))/g, " ") : s; }; // trong lời văn
  // một bước lời giải 2 tầng
  const S = (ngan, ct, dt, lam, them) => ngan + " ⟦Công thức dùng: " + ct + "\nDùng thế nào: " + dt + "\nLàm chi tiết:\n" + lam.map(x => "• " + x).join("\n") + (them ? "\n" + them : "") + "⟧";
  const LG = (pt, steps, kl) => "Phân tích: " + pt + "\n" + steps.map((s, i) => "Bước " + (i + 1) + ": " + s).join("\n") + "\nKết luận: " + kl;
  const D3 = (a, arr, more) => { let d = uniq(a, arr); let k = 1; while (d.length < 3) { d = uniq(a, d.concat(more ? more(k) : [String(a) + k])); k++; } return d.slice(0, 3); };
  const ROM = n => { const v = [[10, "X"], [9, "IX"], [5, "V"], [4, "IV"], [1, "I"]]; let s = ""; for (const [k, c] of v) while (n >= k) { s += c; n -= k; } return s; };
  const cnt = (lo, hi, f) => { let c = 0; for (let x = lo; x <= hi; x++) if (f(x)) c++; return c; };
  const ds = n => String(n).split("").reduce((s, c) => s + +c, 0);
  const pw = (b, e) => b + "^{" + e + "}";
  const big = (b, e) => { let x = 1n; for (let i = 0; i < e; i++) x *= BigInt(b); return x; };
  const SV = (w, h, body) => `<svg viewBox="0 0 ${w} ${h}" class="tc-fig" xmlns="http://www.w3.org/2000/svg" font-family="Times New Roman,serif" font-size="12">${body}</svg>`;
  const MAU = [];
  const add = (lv, bai, dang, nguon, f) => MAU.push({ lv, bai, dang, nguon, f });
  const G6 = "Phát triển từ đề giữa HK1 Toán 6 năm 2026–2027 ";
  const SGK = "Phát triển từ dạng toán SGK Toán 6 Kết nối tri thức – ";
  /* ======================= CẢNH GIỚI 7 – VẬN DỤNG (1) ======================= */
  // 01 số phần tử của tập hợp cho bởi tính chất đặc trưng
  add(7, "Bài 1. Tập hợp", "Số phần tử của tập hợp cho bởi tính chất đặc trưng", G6 + "trường TH-THCS Tây Hồ – Hà Nội (Câu 9)", r => {
    const a = R(r, 11, 80), b = a + R(r, 25, 140), par = P(r, [0, 1]), sl = P(r, [0, 1]), sr = P(r, [0, 1]);
    const ok = x => x % 2 === par && (sl ? x > a : x >= a) && (sr ? x < b : x <= b);
    let f = sl ? a + 1 : a; while (f % 2 !== par) f++; let l = sr ? b - 1 : b; while (l % 2 !== par) l--;
    const n = (l - f) / 2 + 1, tc = par ? "lẻ" : "chẵn";
    return { t: "num", q: `Gọi A là tập hợp các số tự nhiên ${tc} x thoả mãn ${M(`${a} ${sl ? "<" : "\\le"} x ${sr ? "<" : "\\le"} ${b}`)}. Tập hợp A có bao nhiêu phần tử?`, a: n,
      gy: `Tìm số ${tc} nhỏ nhất và lớn nhất thuộc A, rồi đếm các số cách nhau 2 đơn vị.`,
      c: { a, b, par, sl, sr },
      lg: LG(`A gồm các số ${tc} từ ${f} đến ${l}, cách đều nhau 2 đơn vị; đếm bằng công thức số số hạng của dãy cách đều.`, [
        S(`Phần tử nhỏ nhất là ${f}, lớn nhất là ${l}.`, `Kí hiệu ${M("<")} là "nhỏ hơn" (không lấy dấu bằng), ${M("\\le")} là "nhỏ hơn hoặc bằng" (được lấy dấu bằng).`,
          `Đọc hai điều kiện ở hai đầu để biết có lấy ${a} và ${b} hay không, rồi chọn số ${tc} gần nhất.`,
          [`Điều kiện bên trái ${M(a + (sl ? " < x" : " \\le x"))}: ${sl ? `không lấy ${a}, x bắt đầu từ ${a + 1}` : `được lấy ${a}`}.`, `Số ${tc} nhỏ nhất thoả mãn là ${f}.`,
           `Điều kiện bên phải ${M("x " + (sr ? "< " : "\\le ") + b)}: ${sr ? `không lấy ${b}, x lớn nhất là ${b - 1}` : `được lấy ${b}`}.`, `Số ${tc} lớn nhất thoả mãn là ${l}.`],
          `Lỗi hay gặp: quên xét dấu ${M("<")} hay ${M("\\le")} nên đếm thừa hoặc thiếu 1 phần tử.`),
        S(`Số phần tử: ${M(`(${l} - ${f}) : 2 + 1 = ${n}`)}.`, `Số số hạng của dãy cách đều = (số cuối − số đầu) : khoảng cách + 1.`,
          `Dãy ${f}; ${f + 2}; ${f + 4}; …; ${l} có khoảng cách 2, số đầu ${f}, số cuối ${l}.`,
          [`Số cuối − số đầu: ${M(`${l} - ${f} = ${l - f}`)}.`, `Chia cho khoảng cách: ${M(`${l - f} : 2 = ${(l - f) / 2}`)}.`, `Cộng thêm 1 (tính cả số đầu): ${M(`${(l - f) / 2} + 1 = ${n}`)}.`],
          `Kiểm tra lại: với dãy nhỏ 2; 4; 6 thì ${M("(6-2):2+1 = 3")} phần tử, đúng.`)],
        `Tập hợp A có ${n} phần tử.`) };
  });
  // 02 tổng các phần tử của tập hợp
  add(7, "Bài 1. Tập hợp", "Tổng các phần tử của tập hợp", G6 + "trường THCS Việt Yên 1 – Bắc Ninh (Câu 4)", r => {
    const a = R(r, 5, 45), n = R(r, 12, 45), b = a + n, sl = P(r, [0, 1]);
    const f = sl ? a + 1 : a, l = sl ? b : b - 1, k = l - f + 1, s = (f + l) * k / 2;
    return { t: "num", q: `Tính tổng tất cả các phần tử của tập hợp ${M(`B = \\{x \\in \\mathbb{N} \\mid ${a} ${sl ? "<" : "\\le"} x ${sl ? "\\le" : "<"} ${b}\\}`)}.`, a: s,
      gy: `Các phần tử là các số tự nhiên liên tiếp; tổng = (số đầu + số cuối) × số số hạng : 2.`, c: { a, b, sl },
      lg: LG(`B gồm các số tự nhiên liên tiếp từ ${f} đến ${l}; dùng công thức tính tổng dãy cách đều.`, [
        S(`B = {${f}; ${f + 1}; …; ${l}}, có ${M(`${l} - ${f} + 1 = ${k}`)} phần tử.`, `Số số hạng của dãy cách đều = (số cuối − số đầu) : khoảng cách + 1.`,
          `Xác định phần tử đầu, cuối theo dấu ${M("<")}, ${M("\\le")}; các số tự nhiên liên tiếp có khoảng cách 1.`,
          [`${sl ? `${M(a + " < x")} nên không lấy ${a}; phần tử nhỏ nhất là ${f}.` : `${M(a + " \\le x")} nên lấy cả ${a}; phần tử nhỏ nhất là ${f}.`}`, `${sl ? `${M("x \\le " + b)} nên lấy cả ${b}` : `${M("x < " + b)} nên không lấy ${b}`}; phần tử lớn nhất là ${l}.`, `Số phần tử: ${M(`(${l} - ${f}) : 1 + 1 = ${k}`)}.`]),
        S(`Tổng ${M(`= (${f} + ${l}) \\cdot ${k} : 2 = ${s}`)}.`, `Tổng dãy cách đều = (số đầu + số cuối) · số số hạng : 2.`,
          `Ghép cặp số đầu với số cuối, số thứ hai với số kế cuối…: mỗi cặp có tổng ${f + l}.`,
          [`Số đầu + số cuối: ${M(`${f} + ${l} = ${f + l}`)}.`, `Nhân với số số hạng: ${M(`${f + l} \\cdot ${k} = ${(f + l) * k}`)}.`, `Chia 2: ${M(`${(f + l) * k} : 2 = ${s}`)}.`], `Mẹo nhớ: "đầu cộng cuối, nhân số số hạng, chia đôi".`)],
        `Tổng các phần tử của B là ${s}.`) };
  });
  // 03 chữ số chung của hai số
  add(7, "Bài 1. Tập hợp", "Tập hợp các chữ số của một số", G6 + "trường THCS Đinh Tiên Hoàng – Ninh Bình (Câu 2)", r => {
    const mk = () => { const pool = SH(r, [0, 1, 2, 3, 4, 5, 6, 7, 8, 9]).slice(0, R(r, 3, 5)); let s; do { s = Array.from({ length: R(r, 6, 8) }, () => P(r, pool)).join(""); } while (s[0] === "0" || new Set(s).size < pool.length); return s; };
    const x = mk(), y = mk(); const A = [...new Set(x)].sort(), B = [...new Set(y)].sort(), C = A.filter(d => B.includes(d));
    return { t: "num", q: `Gọi A là tập hợp các chữ số của số ${M(N(x))}, B là tập hợp các chữ số của số ${M(N(y))}. Có bao nhiêu chữ số vừa thuộc A vừa thuộc B?`, a: C.length,
      gy: `Liệt kê A và B (mỗi chữ số chỉ viết một lần), rồi đếm chữ số có mặt ở cả hai.`, c: { x, y },
      lg: LG(`Mỗi phần tử của tập hợp chỉ liệt kê một lần, nên chữ số lặp lại chỉ tính một lần.`, [
        S(`${M(`A = \\{${A.join("; ")}\\}`)}, ${M(`B = \\{${B.join("; ")}\\}`)}.`, `Khi liệt kê, mỗi phần tử của tập hợp được viết đúng một lần, thứ tự tuỳ ý.`,
          `Đọc lần lượt từng chữ số của mỗi số, chữ số nào đã viết rồi thì bỏ qua.`,
          [`Các chữ số của ${NT(x)} (bỏ trùng): ${A.join(", ")}.`, `Các chữ số của ${NT(y)} (bỏ trùng): ${B.join(", ")}.`]),
        S(`Chữ số có ở cả hai tập: ${C.length ? C.join("; ") : "không có"}.`, `Phần tử ${M("a")} vừa thuộc A vừa thuộc B khi ${M("a \\in A")} và ${M("a \\in B")}.`,
          `Lấy từng phần tử của A, kiểm tra xem nó có trong B không.`,
          A.map(d => `${d}: ${B.includes(d) ? "có trong B → nhận" : "không có trong B → loại"}.`))],
        `Có ${C.length} chữ số vừa thuộc A vừa thuộc B.`) };
  });
  // 04 phép tính với số La Mã
  add(7, "Bài 2. Cách ghi số tự nhiên", "Số La Mã", G6 + "trường TH&THCS Hòa Cường – Đà Nẵng (Câu 1)", r => {
    const op = P(r, ["+", "-"]); let x, y, z;
    if (op === "+") { x = R(r, 3, 24); y = R(r, 3, 30 - x); z = x + y; } else { x = R(r, 12, 30); y = R(r, 2, x - 3); z = x - y; }
    const d = D3(ROM(z), [z + 1, z - 1, z + 10, z - 10, op === "+" ? x - y : x + y].filter(v => v >= 1 && v <= 39).map(ROM));
    return { t: "mc", q: `Tính ${ROM(x)} ${op === "+" ? "+" : "−"} ${ROM(y)} rồi viết kết quả bằng số La Mã.`, a: ROM(z), d,
      gy: `Đổi hai số La Mã ra số tự nhiên, tính, rồi đổi kết quả về số La Mã.`, c: { x, y, op },
      lg: LG(`Đổi về hệ thập phân để tính, sau đó viết lại bằng số La Mã (I = 1, V = 5, X = 10; IV = 4, IX = 9).`, [
        S(`${ROM(x)} = ${x}, ${ROM(y)} = ${y}.`, `Số La Mã: I = 1, V = 5, X = 10; hai số đặc biệt IV = 4, IX = 9; ghép các thành phần thì cộng giá trị.`,
          `Tách số La Mã thành các thành phần (X, IX, V, IV, I) rồi cộng giá trị của chúng.`,
          [`${ROM(x)} = ${ROM(x).match(/IX|IV|X|V|I/g).join(" + ")} → ${x}.`, `${ROM(y)} = ${ROM(y).match(/IX|IV|X|V|I/g).join(" + ")} → ${y}.`]),
        S(`${M(`${x} ${op} ${y} = ${z}`)}.`, `Phép ${op === "+" ? "cộng" : "trừ"} số tự nhiên.`, `Tính trong hệ thập phân.`, [`${M(`${x} ${op} ${y} = ${z}`)}.`]),
        S(`${z} = ${ROM(z)}.`, `Viết số từ 1 đến 30 bằng số La Mã: viết số chục bằng X, phần còn lại (1 đến 9) bằng I, II, III, IV, V, VI, VII, VIII, IX.`,
          `Tách ${z} thành chục và đơn vị rồi ghép.`, [`${z} = ${Math.floor(z / 10) * 10} + ${z % 10}.`, `${Math.floor(z / 10) * 10} → ${"X".repeat(Math.floor(z / 10)) || "(không có)"}; ${z % 10} → ${z % 10 ? ROM(z % 10) : "(không có)"}.`, `Ghép lại: ${ROM(z)}.`],
          `Lỗi hay gặp: viết 4 là IIII, 9 là VIIII (sai); phải viết IV, IX.`)],
        `Chọn ${ROM(z)}.`) };
  });
  // 05 giá trị chữ số theo hàng
  add(7, "Bài 2. Cách ghi số tự nhiên", "Giá trị của chữ số theo hàng", G6 + "trường THCS Tiên Du 1 – Bắc Ninh (Câu 20)", r => {
    const HANG = ["đơn vị", "chục", "trăm", "nghìn", "chục nghìn", "trăm nghìn", "triệu"];
    const L = R(r, 6, 7), d = R(r, 1, 9); const p1 = R(r, 3, L - 1), p2 = p1 - R(r, 1, 3);
    const s = []; for (let i = 0; i < L; i++) { let c; if (i === p1 || i === p2) c = d; else do { c = R(r, i === L - 1 ? 1 : 0, 9); } while (c === d); s.unshift(c); }
    const num = s.join(""), k = Math.pow(10, p1 - p2);
    return { t: "num", q: `Trong số ${M(N(num))}, giá trị của chữ số ${d} ở hàng ${HANG[p1]} gấp bao nhiêu lần giá trị của chữ số ${d} ở hàng ${HANG[p2]}?`, a: k,
      gy: `Viết giá trị của mỗi chữ số ${d} (chữ số × giá trị của hàng) rồi chia cho nhau.`, c: { num, d, p1, p2 },
      lg: LG(`Giá trị của một chữ số = chữ số đó × giá trị của hàng (đơn vị 1, chục 10, trăm 100, …).`, [
        S(`Chữ số ${d} ở hàng ${HANG[p1]} có giá trị ${M(N(d * Math.pow(10, p1)))}; ở hàng ${HANG[p2]} có giá trị ${M(N(d * Math.pow(10, p2)))}.`, `Trong hệ thập phân, mỗi hàng gấp 10 lần hàng ngay bên phải nó: đơn vị = 1, chục = 10, trăm = 100, nghìn = 1 000, …`,
          `Đếm vị trí từ phải sang trái để biết hàng của mỗi chữ số ${d}.`, [`Hàng ${HANG[p1]} có giá trị ${NT(Math.pow(10, p1))}, nên chữ số ${d} ở đó có giá trị ${d} × ${NT(Math.pow(10, p1))} = ${NT(d * Math.pow(10, p1))}.`, `Hàng ${HANG[p2]} có giá trị ${NT(Math.pow(10, p2))}, nên chữ số ${d} ở đó có giá trị ${NT(d * Math.pow(10, p2))}.`]),
        S(`${M(`${N(d * Math.pow(10, p1))} : ${N(d * Math.pow(10, p2))} = ${k}`)}.`, `Muốn biết a gấp bao nhiêu lần b, ta tính ${M("a : b")}.`, `Chia giá trị lớn cho giá trị nhỏ.`,
          [`${NT(d * Math.pow(10, p1))} : ${NT(d * Math.pow(10, p2))} = ${k}.`], `Mẹo nhớ: cách nhau 1 hàng gấp 10 lần, 2 hàng gấp 100 lần, 3 hàng gấp 1 000 lần.`)],
        `Gấp ${k} lần.`) };
  });
  // 06 số lớn nhất / nhỏ nhất có 4 chữ số với tổng chữ số cho trước
  add(7, "Bài 2. Cách ghi số tự nhiên", "Số lớn nhất, nhỏ nhất có tổng các chữ số cho trước", G6 + "trường THCS Chu Văn An – Đà Nẵng (Câu 4)", r => {
    const lon = P(r, [1, 0]), kh = P(r, [1, 0]); const s = kh ? R(r, 6, 30) : R(r, 2, 35);
    let best = null; for (let x = 1000; x <= 9999; x++) { if (ds(x) !== s) continue; if (kh && new Set(String(x)).size < 4) continue; if (best === null || (lon ? x > best : x < best)) best = x; }
    if (best === null) return MAU[5].f(r);
    const dg = String(best).split("");
    return { t: "num", q: `Tìm số ${lon ? "lớn nhất" : "nhỏ nhất"} có bốn chữ số${kh ? " khác nhau" : ""} mà tổng các chữ số bằng ${s}.`, a: best,
      gy: lon ? `Muốn số lớn nhất, đặt chữ số lớn nhất có thể ở hàng nghìn, rồi lần lượt các hàng sau.` : `Muốn số nhỏ nhất, hàng nghìn nhỏ nhất có thể (khác 0), để dành chữ số lớn cho các hàng sau.`,
      c: { lon, kh, s },
      lg: LG(`So sánh hai số có cùng số chữ số: số nào có chữ số ở hàng cao hơn lớn hơn thì lớn hơn. Vì vậy chọn từng chữ số từ hàng nghìn.`, [
        S(`Hàng nghìn là ${dg[0]}.`, `So sánh hai số có bốn chữ số: so sánh từ hàng nghìn; hàng nghìn khác 0.`,
          lon ? `Chọn chữ số hàng nghìn lớn nhất sao cho ba chữ số còn lại vẫn đủ tạo tổng ${s}${kh ? " và khác nhau" : ""}.` : `Chọn chữ số hàng nghìn nhỏ nhất (khác 0) sao cho ba chữ số còn lại (mỗi chữ số không quá 9${kh ? ", khác nhau" : ""}) vẫn đủ tạo tổng ${s}.`,
          [`Thử hàng nghìn bằng ${dg[0]}: ba chữ số còn lại có tổng ${M(`${s} - ${dg[0]} = ${s - +dg[0]}`)}.`, lon ? `Nếu hàng nghìn lớn hơn ${dg[0]} thì không còn cách chọn ba chữ số còn lại cho đúng điều kiện.` : `Nếu hàng nghìn nhỏ hơn ${dg[0]} thì ba chữ số còn lại phải có tổng lớn hơn mức tối đa có thể${kh ? " với các chữ số khác nhau" : " (27)"}.`]),
        S(`Ba hàng còn lại: ${dg[1]}, ${dg[2]}, ${dg[3]}.`, `Làm tương tự cho hàng trăm, hàng chục, hàng đơn vị.`,
          lon ? `Mỗi hàng chọn chữ số lớn nhất có thể; phần tổng còn lại dồn về các hàng sau.` : `Mỗi hàng chọn chữ số nhỏ nhất có thể, để dành tổng cho các hàng thấp hơn.`,
          [`Hàng trăm ${dg[1]}, hàng chục ${dg[2]}, hàng đơn vị ${dg[3]}.`, `Kiểm tra tổng: ${M(dg.join(" + ") + " = " + s)}.`]),
        S(`Số cần tìm là ${best}.`, `Ghép các chữ số theo thứ tự hàng nghìn, trăm, chục, đơn vị.`, `Viết liền các chữ số đã chọn.`, [`Ghép: ${best}.`], `Kiểm tra lại: các chữ số ${kh ? "đôi một khác nhau, " : ""}tổng bằng ${s}.`)],
        `Số cần tìm là ${best}.`) };
  });
  // 07 kéo thả: sắp xếp các số có cùng chữ số
  add(7, "Bài 3. Thứ tự trong tập hợp các số tự nhiên", "Sắp xếp các số tự nhiên", G6 + "trường THCS Chu Văn An – Đà Nẵng (Câu 13b)", r => {
    const dg = SH(r, [0, 1, 2, 3, 4, 5, 6, 7, 8, 9]).slice(0, 4); const set = new Set();
    let g = 0; while (set.size < 5 && g < 200) { g++; const p = SH(r, dg); if (p[0] !== 0) set.add(+p.join("")); }
    if (set.size < 5) return MAU[6].f(r);
    const tang = P(r, [1, 0]); const arr = [...set].sort((a, b) => tang ? a - b : b - a);
    return { t: "order", q: `Sắp xếp các số sau theo thứ tự ${tang ? "tăng dần (nhỏ đến lớn)" : "giảm dần (lớn đến nhỏ)"}.`, items: arr.map(x => M(String(x))),
      gy: `So sánh từ hàng nghìn; hàng nghìn bằng nhau thì so sánh hàng trăm, rồi hàng chục…`, c: { arr, tang },
      lg: LG(`Các số đều có bốn chữ số nên so sánh lần lượt từ hàng cao nhất.`, [
        S(`So sánh hàng nghìn, rồi hàng trăm, hàng chục, hàng đơn vị.`, `Trong hai số tự nhiên có cùng số chữ số, số nào có chữ số đầu tiên (tính từ trái) lớn hơn ở cùng một hàng thì lớn hơn.`,
          `Xét chữ số hàng nghìn của các số; số nào bằng nhau ở hàng nghìn thì xét tiếp hàng trăm.`, arr.map(x => `${x}: hàng nghìn ${String(x)[0]}, hàng trăm ${String(x)[1]}, hàng chục ${String(x)[2]}.`)),
        S(`Thứ tự ${tang ? "tăng" : "giảm"} dần: ${arr.join("; ")}.`, `a < b thì trên tia số điểm a nằm bên trái điểm b.`, `Xếp theo kết quả so sánh.`, [arr.join(tang ? " < " : " > ")])],
        `${arr.join(tang ? " < " : " > ")}.`) };
  });
  // 08 đếm số tự nhiên trong khoảng có chữ số hàng đơn vị cho trước
  add(7, "Bài 3. Thứ tự trong tập hợp các số tự nhiên", "Đếm số tự nhiên nằm giữa hai số", SGK + "Bài 3. Thứ tự trong tập hợp các số tự nhiên", r => {
    const a = R(r, 20, 400), b = a + R(r, 60, 500), d = R(r, 0, 9);
    let f = a + 1; while (f % 10 !== d) f++; let l = b - 1; while (l % 10 !== d) l--; const n = (l - f) / 10 + 1;
    return { t: "num", q: `Trên tia số, có bao nhiêu điểm biểu diễn số tự nhiên nằm giữa điểm ${a} và điểm ${b} (không kể hai điểm đó) mà số đó có chữ số hàng đơn vị là ${d}?`, a: n,
      gy: `Các số có chữ số tận cùng ${d} cách nhau 10 đơn vị; tìm số đầu, số cuối rồi đếm.`, c: { a, b, d },
      lg: LG(`Các số cần đếm là ${f}; ${f + 10}; …; ${l}, cách đều 10 đơn vị.`, [
        S(`Số nhỏ nhất là ${f}, lớn nhất là ${l}.`, `Điểm nằm giữa a và b trên tia số biểu diễn số x với ${M("a < x < b")}.`, `Tìm số lớn hơn ${a} gần nhất và số nhỏ hơn ${b} gần nhất có tận cùng ${d}.`,
          [`Số đầu tiên lớn hơn ${a} có tận cùng ${d}: ${f}.`, `Số cuối cùng nhỏ hơn ${b} có tận cùng ${d}: ${l}.`]),
        S(`Số các số: ${M(`(${l} - ${f}) : 10 + 1 = ${n}`)}.`, `Số số hạng = (số cuối − số đầu) : khoảng cách + 1.`, `Khoảng cách giữa hai số liên tiếp có cùng chữ số tận cùng là 10.`,
          [`${M(`${l} - ${f} = ${l - f}`)}.`, `${M(`${l - f} : 10 = ${(l - f) / 10}`)}.`, `${M(`${(l - f) / 10} + 1 = ${n}`)}.`])],
        `Có ${n} điểm.`) };
  });
  // 09 tính nhanh tổng bằng giao hoán, kết hợp
  add(7, "Bài 4. Phép cộng và phép trừ số tự nhiên", "Tính nhanh tổng", G6 + "trường TH-THCS Tây Hồ – Hà Nội (Bài 2b)", r => {
    const t1 = R(r, 3, 9) * 100, t2 = R(r, 3, 9) * 100; const a = R(r, 101, t1 - 101), b = R(r, 101, t2 - 101);
    const L = SH(r, [a, t1 - a, b, t2 - b]); if (new Set(L).size < 4) return MAU[8].f(r); const s = t1 + t2;
    return { t: "num", q: `Tính nhanh: ${M(L.join(" + "))}.`, a: s, gy: `Ghép các số hạng có tổng tròn trăm.`, c: { L },
      lg: LG(`Dùng tính chất giao hoán và kết hợp để ghép các cặp có tổng tròn trăm.`, [
        S(`${M(`= (${a} + ${t1 - a}) + (${b} + ${t2 - b})`)}.`, `Giao hoán: ${M("a + b = b + a")}; kết hợp: ${M("(a + b) + c = a + (b + c)")}.`, `Đổi chỗ các số hạng để đưa hai số có tổng tròn trăm đứng cạnh nhau, rồi đặt ngoặc.`,
          [`${a} có chữ số tận cùng ${a % 10}, ${t1 - a} có tận cùng ${(t1 - a) % 10}: ghép được tròn chục, tròn trăm.`, `Tương tự ghép ${b} với ${t2 - b}.`]),
        S(`${M(`= ${t1} + ${t2} = ${s}`)}.`, `Phép cộng số tự nhiên.`, `Tính từng ngoặc rồi cộng.`, [`${M(`${a} + ${t1 - a} = ${t1}`)}.`, `${M(`${b} + ${t2 - b} = ${t2}`)}.`, `${M(`${t1} + ${t2} = ${s}`)}.`])],
        `Kết quả bằng ${s}.`) };
  });
  // 10 tìm x có dấu ngoặc
  add(7, "Bài 4. Phép cộng và phép trừ số tự nhiên", "Tìm x trong phép cộng, phép trừ", G6 + "trường THCS Hoài Đức – Hà Nội (Bài 2.1a)", r => {
    const x = R(r, 15, 900), b = R(r, 10, 300), k = P(r, [0, 1]); let q, st;
    if (k === 0) { const a = R(r, x + b + 10, x + b + 900); const c = a - (x + b); q = `${a} - (x + ${b}) = ${c}`;
      st = [S(M(`x + ${b} = ${a} - ${c} = ${a - c}`), `Số trừ = số bị trừ − hiệu.`, `Coi ${M(`(x + ${b})`)} là số trừ của phép trừ ${M(`${a} - (\\dots) = ${c}`)}.`, [`Số bị trừ là ${a}, hiệu là ${c}.`, `Số trừ: ${M(`${a} - ${c} = ${a - c}`)}.`]),
        S(M(`x = ${a - c} - ${b} = ${x}`), `Số hạng chưa biết = tổng − số hạng đã biết.`, `Trong ${M(`x + ${b} = ${a - c}`)}, x là số hạng chưa biết.`, [`${M(`x = ${a - c} - ${b}`)}.`, `${M(`x = ${x}`)}.`])]; }
    else { const c = R(r, 10, 400), a = x - b + c; if (x - b < 0) return MAU[9].f(r); q = `(x - ${b}) + ${c} = ${a}`;
      st = [S(M(`x - ${b} = ${a} - ${c} = ${a - c}`), `Số hạng chưa biết = tổng − số hạng đã biết.`, `Coi ${M(`(x - ${b})`)} là một số hạng của tổng bằng ${a}.`, [`Tổng ${a}, số hạng đã biết ${c}.`, `${M(`x - ${b} = ${a} - ${c} = ${a - c}`)}.`]),
        S(M(`x = ${a - c} + ${b} = ${x}`), `Số bị trừ = hiệu + số trừ.`, `Trong ${M(`x - ${b} = ${a - c}`)}, x là số bị trừ.`, [`${M(`x = ${a - c} + ${b}`)}.`, `${M(`x = ${x}`)}.`])]; }
    return { t: "num", q: `Tìm số tự nhiên x, biết: ${M(q)}.`, a: x, gy: `Coi cả biểu thức trong ngoặc là một số chưa biết, tìm nó trước.`, c: { eq: q },
      lg: LG(`Tìm dần từ ngoài vào trong: tìm cả ngoặc trước, sau đó mới tìm x.`, st, `${M(`x = ${x}`)}.`) };
  });
  // 11 tính nhanh bằng tính chất phân phối
  add(7, "Bài 5. Phép nhân và phép chia số tự nhiên", "Tính nhanh bằng tính chất phân phối", G6 + "trường THCS Hoài Đức – Hà Nội (Bài 1b)", r => {
    const a = R(r, 12, 99), tot = P(r, [10, 100]); let b, c, d;
    do { b = R(r, 11, tot === 10 ? 40 : 90); c = R(r, 11, tot === 10 ? 40 : 90); d = b + c - tot; } while (d < 2 || d === b || d === c);
    const s = a * tot; const f = P(r, [0, 1]);
    const ex = f ? `${a} \\cdot ${b} + ${a} \\cdot ${c} - ${a} \\cdot ${d}` : `${b} \\cdot ${a} + ${a} \\cdot ${c} - ${d} \\cdot ${a}`;
    return { t: "num", q: `Tính nhanh: ${M(ex)}.`, a: s, gy: `Đặt thừa số chung ${a} ra ngoài.`, c: { ex },
      lg: LG(`Ba tích có chung thừa số ${a}, dùng tính chất phân phối của phép nhân đối với phép cộng và phép trừ.`, [
        S(M(`= ${a} \\cdot (${b} + ${c} - ${d})`), `${M("a \\cdot b + a \\cdot c - a \\cdot d = a \\cdot (b + c - d)")}.`, `Đổi chỗ thừa số (giao hoán phép nhân) để ${a} đứng trước, rồi đặt ${a} ra ngoài ngoặc.`,
          f ? [`Ba tích đều có thừa số ${a}.`] : [`${M(`${b} \\cdot ${a} = ${a} \\cdot ${b}`)}, ${M(`${d} \\cdot ${a} = ${a} \\cdot ${d}`)}.`, `Ba tích đều có thừa số ${a}.`]),
        S(M(`= ${a} \\cdot ${tot} = ${s}`), `Thứ tự thực hiện: trong ngoặc trước.`, `Tính ${M(`${b} + ${c} - ${d}`)} rồi nhân.`, [`${M(`${b} + ${c} = ${b + c}`)}.`, `${M(`${b + c} - ${d} = ${tot}`)}.`, `${M(`${a} \\cdot ${tot} = ${s}`)}.`])],
        `Kết quả bằng ${s}.`) };
  });
  // 12 số xe cần thuê
  add(7, "Bài 5. Phép nhân và phép chia số tự nhiên", "Bài toán thực tế phép chia có dư", G6 + "trường TH-THCS Tây Hồ – Hà Nội (Bài 4)", r => {
    const k = P(r, [16, 29, 35, 40, 45]), q0 = R(r, 3, 20), rr = R(r, 1, k - 1), n = q0 * k + rr, gv = P(r, [0, 1]) ? R(r, 2, 12) : 0, tot = n + gv;
    const q = Math.floor(tot / k), du = tot % k, ans = du ? q + 1 : q;
    return { t: "num", q: `Một trường có ${n} học sinh${gv ? ` và ${gv} thầy cô` : ""} đi tham quan. Mỗi xe chở được nhiều nhất ${k} người. Cần ít nhất bao nhiêu xe để chở hết mọi người?`, a: ans,
      gy: `Chia tổng số người cho ${k}; nếu còn dư thì cần thêm 1 xe.`, c: { n, gv, k },
      lg: LG(`Số xe ít nhất = thương của phép chia, cộng thêm 1 nếu phép chia còn dư.`, [
        S(`Tổng số người: ${gv ? M(`${n} + ${gv} = ${tot}`) : tot}.`, `Cộng số tự nhiên.`, `Phải chở cả học sinh${gv ? " và thầy cô" : ""}.`, [gv ? `${M(`${n} + ${gv} = ${tot}`)} người.` : `Có ${tot} người.`]),
        S(`${M(`${tot} = ${k} \\cdot ${q} + ${du}`)}.`, `Phép chia có dư: ${M("a = b \\cdot q + r")} với ${M("0 \\le r < b")}.`, `Chia tổng số người cho số chỗ mỗi xe.`,
          [`${M(`${k} \\cdot ${q} = ${k * q}`)}.`, `${M(`${tot} - ${k * q} = ${du}`)} (nhỏ hơn ${k}).`, `Vậy thương ${q}, dư ${du}.`]),
        S(du ? `Còn ${du} người nên cần ${M(`${q} + 1 = ${ans}`)} xe.` : `Không dư nên cần ${ans} xe.`, `Số xe phải đủ chở hết người: phần dư (nếu có) cần thêm 1 xe.`, `${q} xe chở đầy ${k * q} người${du ? `; ${du} người còn lại cần thêm 1 xe` : ""}.`,
          [du ? `${q} xe chưa đủ (còn ${du} người).` : `${q} xe vừa đủ.`, `Số xe ít nhất: ${ans}.`], `Lỗi hay gặp: lấy luôn thương ${q} làm đáp số, quên số người còn dư.`)],
        `Cần ít nhất ${ans} xe.`) };
  });
  // 13 số bị chia khi số dư lớn nhất
  add(7, "Bài 5. Phép nhân và phép chia số tự nhiên", "Phép chia có dư: số dư lớn nhất", G6 + "trường THCS Lam Sơn – Lâm Đồng (Câu 5)", r => {
    const b = R(r, 6, 99), q = R(r, 5, Math.floor(9000 / b)), lon = P(r, [1, 0]); const rr = lon ? b - 1 : 1, a = b * q + rr;
    return { t: "num", q: `Trong một phép chia cho ${b}, thương bằng ${q} và số dư là số ${lon ? "lớn nhất" : "nhỏ nhất (khác 0)"} có thể. Tìm số bị chia.`, a,
      gy: `Số dư luôn nhỏ hơn số chia; số dư ${lon ? "lớn nhất là số chia − 1" : "nhỏ nhất khác 0 là 1"}.`, c: { b, q, lon },
      lg: LG(`Dùng ${M("a = b \\cdot q + r")} với ${M("0 \\le r < b")}.`, [
        S(`Số dư ${M(`r = ${rr}`)}.`, `Trong phép chia có dư cho b, số dư r thoả mãn ${M("0 < r < b")}.`, lon ? `r lớn nhất là ${M(`b - 1 = ${b} - 1`)}.` : `r nhỏ nhất (khác 0) là 1.`, [lon ? `${M(`r = ${b} - 1 = ${rr}`)}.` : `${M("r = 1")}.`]),
        S(`${M(`a = ${b} \\cdot ${q} + ${rr} = ${a}`)}.`, `Số bị chia = số chia × thương + số dư.`, `Thay ${M(`b = ${b}`)}, ${M(`q = ${q}`)}, ${M(`r = ${rr}`)}.`, [`${M(`${b} \\cdot ${q} = ${b * q}`)}.`, `${M(`${b * q} + ${rr} = ${a}`)}.`], `Kiểm tra lại: ${a} : ${b} = ${q} dư ${rr}.`)],
        `Số bị chia là ${a}.`) };
  });
  // 14 viết dưới dạng một luỹ thừa
  add(7, "Bài 6. Luỹ thừa với số mũ tự nhiên", "Viết gọn dưới dạng một luỹ thừa", G6 + "trường THCS Tân Bình – Hải Phòng (Bài 1c)", r => {
    const b = P(r, [2, 3, 5]); const tb = { 2: [4, 8, 16, 32, 64], 3: [9, 27, 81], 5: [25, 125] }[b];
    const nn = P(r, tb), e1 = R(r, 2, 9), e2 = R(r, 2, 8), dv = P(r, [0, 1]); const en = Math.round(Math.log(nn) / Math.log(b));
    let e3 = dv ? R(r, 1, e1 + e2 + en - 1) : 0; const tot = e1 + en + e2 - e3;
    const ex = `${pw(b, e1)} \\cdot ${nn} \\cdot ${pw(b, e2)}` + (dv ? ` : ${pw(b, e3)}` : "");
    const d = D3(M(pw(b, tot)), [M(pw(b, e1 + e2 - e3)), M(pw(b, e1 * e2 + en - e3)), M(pw(b, tot + 1)), M(pw(b, e1 + e2 + nn - e3)), M(pw(b * b, tot))]);
    return { t: "mc", q: `Viết kết quả phép tính dưới dạng một luỹ thừa: ${M(ex)}.`, a: M(pw(b, tot)), d, gy: `Viết ${nn} thành luỹ thừa của ${b} trước.`, c: { ex },
      lg: LG(`Đưa mọi thừa số về luỹ thừa cùng cơ số ${b}, rồi cộng (trừ) số mũ.`, [
        S(M(`${nn} = ${pw(b, en)}`), `${M("a^n = a \\cdot a \\cdots a")} (n thừa số a).`, `Phân tích ${nn} thành tích các thừa số ${b}.`, [`${M(`${nn} = ${Array(en).fill(b).join(" \\cdot ")}`)}, gồm ${en} thừa số ${b}.`, `Vậy ${M(`${nn} = ${pw(b, en)}`)}.`]),
        S(M(`${pw(b, e1)} \\cdot ${pw(b, en)} \\cdot ${pw(b, e2)} = ${pw(b, e1 + en + e2)}`), `${M("a^m \\cdot a^n = a^{m+n}")}.`, `Giữ nguyên cơ số ${b}, cộng các số mũ.`, [`${M(`${e1} + ${en} + ${e2} = ${e1 + en + e2}`)}.`]),
        ...(dv ? [S(M(`${pw(b, e1 + en + e2)} : ${pw(b, e3)} = ${pw(b, tot)}`), `${M("a^m : a^n = a^{m-n}")} (a ≠ 0, m ≥ n).`, `Giữ nguyên cơ số, trừ số mũ.`, [`${M(`${e1 + en + e2} - ${e3} = ${tot}`)}.`])] : [])],
        `Chọn ${M(pw(b, tot))}.`) };
  });
  // 15 tìm số mũ x: c·b^x = N
  add(7, "Bài 6. Luỹ thừa với số mũ tự nhiên", "Tìm số mũ của luỹ thừa", G6 + "trường THCS Long Xuyên – Hải Phòng (Câu 3.4)", r => {
    const b = P(r, [2, 3, 5]), x = R(r, 2, b === 2 ? 11 : b === 3 ? 7 : 5), c = R(r, 2, 15), k = R(r, 0, 30); const V = c * Math.pow(b, x) + k;
    const ex = k ? `${c} \\cdot ${b}^{x} + ${k} = ${N(V)}` : `${c} \\cdot ${b}^{x} = ${N(V)}`;
    return { t: "num", q: `Tìm số tự nhiên x, biết: ${M(ex)}.`, a: x, gy: `Tìm ${M(b + "^x")} trước, rồi viết nó thành luỹ thừa của ${b}.`, c: { b, c, k, V },
      lg: LG(`Tìm thành phần chưa biết từ ngoài vào trong, đến ${M(b + "^x")} thì so sánh với luỹ thừa của ${b}.`, [
        ...(k ? [S(M(`${c} \\cdot ${b}^{x} = ${N(V)} - ${k} = ${N(V - k)}`), `Số hạng chưa biết = tổng − số hạng đã biết.`, `Coi ${M(`${c} \\cdot ${b}^x`)} là số hạng chưa biết.`, [`${M(`${N(V)} - ${k} = ${N(V - k)}`)}.`])] : []),
        S(M(`${b}^{x} = ${N(V - k)} : ${c} = ${Math.pow(b, x)}`), `Thừa số chưa biết = tích : thừa số đã biết.`, `Trong ${M(`${c} \\cdot ${b}^x = ${N(V - k)}`)}, ${M(b + "^x")} là thừa số chưa biết.`, [`${M(`${N(V - k)} : ${c} = ${Math.pow(b, x)}`)}.`]),
        S(M(`${Math.pow(b, x)} = ${pw(b, x)}`) + `, nên ${M(`x = ${x}`)}.`, `Hai luỹ thừa cùng cơ số (khác 0 và 1) bằng nhau thì số mũ bằng nhau.`, `Viết ${Math.pow(b, x)} thành tích các thừa số ${b}.`, [`${M(`${Math.pow(b, x)} = ${Array(x).fill(b).join(" \\cdot ")}`)} (${x} thừa số).`, `${M(`${b}^x = ${pw(b, x)}`)} nên ${M(`x = ${x}`)}.`])],
        `${M(`x = ${x}`)}.`) };
  });
  // 16 giá trị biểu thức có luỹ thừa
  add(7, "Bài 6. Luỹ thừa với số mũ tự nhiên", "Tính giá trị biểu thức có luỹ thừa", G6 + "trường TH-THCS Tây Hồ – Hà Nội (Câu 10)", r => {
    const a = R(r, 2, 4), e1 = R(r, 3, a === 2 ? 9 : a === 3 ? 6 : 4), b = R(r, 2, 9), c = R(r, 2, 9), e3 = R(r, 2, 3), k = R(r, 2, 9);
    const v1 = Math.pow(a, e1), v2 = b * b * k, v3 = Math.pow(c, e3); if (v1 + v2 - v3 < 0) return MAU[15].f(r); const s = v1 + v2 - v3;
    return { t: "num", q: `Tính giá trị biểu thức: ${M(`${pw(a, e1)} + ${k} \\cdot ${b}^{2} - ${pw(c, e3)}`)}.`, a: s, gy: `Tính luỹ thừa trước, rồi nhân, cuối cùng cộng trừ từ trái sang phải.`, c: { ex: `${pw(a, e1)} + ${k} \\cdot ${b}^{2} - ${pw(c, e3)}` },
      lg: LG(`Biểu thức không có ngoặc: luỹ thừa → nhân, chia → cộng, trừ.`, [
        S(M(`${pw(a, e1)} = ${v1};\\ ${b}^{2} = ${b * b};\\ ${pw(c, e3)} = ${v3}`), `${M("a^n = a \\cdot a \\cdots a")} (n thừa số a).`, `Tính từng luỹ thừa.`, [`${M(`${pw(a, e1)} = ${Array(e1).fill(a).join(" \\cdot ")} = ${v1}`)}.`, `${M(`${b}^2 = ${b} \\cdot ${b} = ${b * b}`)}.`, `${M(`${pw(c, e3)} = ${Array(e3).fill(c).join(" \\cdot ")} = ${v3}`)}.`]),
        S(M(`${k} \\cdot ${b * b} = ${v2}`), `Nhân trước cộng, trừ.`, `Tính tích.`, [`${M(`${k} \\cdot ${b * b} = ${v2}`)}.`]),
        S(M(`${v1} + ${v2} - ${v3} = ${s}`), `Cộng, trừ từ trái sang phải.`, `Lấy ${v1} cộng ${v2} rồi trừ ${v3}.`, [`${M(`${v1} + ${v2} = ${v1 + v2}`)}.`, `${M(`${v1 + v2} - ${v3} = ${s}`)}.`])],
        `Giá trị biểu thức là ${s}.`) };
  });
  // 17 biểu thức có dấu ngoặc và luỹ thừa
  add(7, "Bài 7. Thứ tự thực hiện các phép tính", "Biểu thức có dấu ngoặc và luỹ thừa", G6 + "trường THCS Phú Diễn – Hà Nội (Bài 1d)", r => {
    const p = R(r, 3, 9), q = R(r, 1, p - 1), m = R(r, (p - q) * (p - q) + 5, 150), k = R(r, 2, 12), t = R(r, 2, 9), u = R(r, 1, 20) * t;
    const inner = m - (p - q) * (p - q), s = k * inner + u / t; const ex = `${k} \\cdot [${m} - (${p} - ${q})^{2}] + ${u} : ${t}`;
    return { t: "num", q: `Tính giá trị biểu thức: ${M(ex)}.`, a: s, gy: `Làm ( ) trước, rồi [ ]; sau đó nhân, chia trước, cộng sau.`, c: { ex },
      lg: LG(`Biểu thức có ngoặc: ( ) → [ ] → { }; trong mỗi ngoặc: luỹ thừa → nhân, chia → cộng, trừ.`, [
        S(M(`(${p} - ${q})^{2} = ${p - q}^{2} = ${(p - q) * (p - q)}`), `Ngoặc tròn trước, sau đó luỹ thừa.`, `Tính ${M(`${p} - ${q}`)} rồi bình phương.`, [`${M(`${p} - ${q} = ${p - q}`)}.`, `${M(`${p - q}^2 = ${p - q} \\cdot ${p - q} = ${(p - q) * (p - q)}`)}.`]),
        S(M(`[${m} - ${(p - q) * (p - q)}] = ${inner}`), `Ngoặc vuông sau ngoặc tròn.`, `Thay kết quả vừa tính vào ngoặc vuông.`, [`${M(`${m} - ${(p - q) * (p - q)} = ${inner}`)}.`]),
        S(M(`${k} \\cdot ${inner} + ${u} : ${t} = ${k * inner} + ${u / t} = ${s}`), `Ngoài ngoặc: nhân, chia trước; cộng, trừ sau.`, `Tính tích và thương rồi cộng.`, [`${M(`${k} \\cdot ${inner} = ${k * inner}`)}.`, `${M(`${u} : ${t} = ${u / t}`)}.`, `${M(`${k * inner} + ${u / t} = ${s}`)}.`])],
        `Giá trị biểu thức là ${s}.`) };
  });
  // 18 biểu thức không có ngoặc
  add(7, "Bài 7. Thứ tự thực hiện các phép tính", "Thứ tự thực hiện phép tính không có ngoặc", G6 + "trường THCS Đồi Ngô – Bắc Ninh (Câu 6)", r => {
    const a = R(r, 2, 25), b = R(r, 2, 9), d = R(r, 2, 12), c = d * R(r, 2, 40), e = R(r, 5, 200);
    const v = a * b * b, s = v - c / d + e; if (v - c / d < 0) return MAU[17].f(r); const ex = `${a} \\cdot ${b}^{2} - ${c} : ${d} + ${e}`;
    const d3 = D3(s, [a * b * 2 - c / d + e, (a * b) * (a * b) - c / d + e, v - c / (d + e), Math.round((v - c) / d) + e, v - c / d - e].filter(x => Number.isInteger(x) && x >= 0));
    return { t: "mc", q: `Giá trị của biểu thức ${M(ex)} là:`, a: M(String(s)), d: d3.map(x => M(x)), gy: `Luỹ thừa trước, rồi nhân chia, cuối cùng cộng trừ từ trái sang phải.`, c: { ex },
      lg: LG(`Không có ngoặc: luỹ thừa → nhân, chia → cộng, trừ (từ trái sang phải).`, [
        S(M(`${b}^{2} = ${b * b}`), `${M("a^2 = a \\cdot a")}.`, `Tính luỹ thừa trước tiên.`, [`${M(`${b}^2 = ${b} \\cdot ${b} = ${b * b}`)}.`], `Lỗi hay gặp: nhân ${a} với ${b} trước rồi mới bình phương.`),
        S(M(`${a} \\cdot ${b * b} = ${v};\\ ${c} : ${d} = ${c / d}`), `Nhân, chia trước cộng, trừ.`, `Tính tích và thương.`, [`${M(`${a} \\cdot ${b * b} = ${v}`)}.`, `${M(`${c} : ${d} = ${c / d}`)}.`]),
        S(M(`${v} - ${c / d} + ${e} = ${s}`), `Chỉ còn cộng, trừ thì làm từ trái sang phải.`, `Trừ trước (vì đứng trước), cộng sau.`, [`${M(`${v} - ${c / d} = ${v - c / d}`)}.`, `${M(`${v - c / d} + ${e} = ${s}`)}.`])],
        `Chọn ${M(String(s))}.`) };
  });
  // 19 tiền thừa khi mua hàng
  add(7, "Bài 5. Phép nhân và phép chia số tự nhiên", "Bài toán thực tế tính tiền", G6 + "trường THCS Việt Yên 1 – Bắc Ninh (Câu 4)", r => {
    const HV = P(r, [["quyển vở", "chiếc bút bi"], ["cái bánh", "hộp sữa"], ["quyển truyện", "cây bút chì"], ["gói kẹo", "chai nước"]]);
    const x = R(r, 3, 12), p = R(r, 5, 25), y = R(r, 2, 10), q = R(r, 3, 15), tot = x * p + y * q; const T = Math.ceil((tot + R(r, 1, 150)) / 50) * 50;
    return { t: "num", q: `Bạn Minh mua ${x} ${HV[0]} giá ${p} nghìn đồng mỗi ${HV[0].split(" ")[0]} và ${y} ${HV[1]} giá ${q} nghìn đồng mỗi ${HV[1].split(" ")[0]}. Minh đưa cô bán hàng ${T} nghìn đồng. Cô phải trả lại Minh bao nhiêu nghìn đồng?`, a: T - tot,
      gy: `Tính tổng tiền phải trả, rồi lấy số tiền đưa trừ đi.`, c: { x, p, y, q, T },
      lg: LG(`Tiền trả lại = tiền đưa − tổng tiền hàng; tiền mỗi loại = số lượng × đơn giá.`, [
        S(M(`${x} \\cdot ${p} + ${y} \\cdot ${q} = ${tot}`) + ` (nghìn đồng).`, `Thành tiền = số lượng × đơn giá; tổng tiền = cộng thành tiền các loại.`, `Tính tiền từng loại rồi cộng.`, [`Tiền ${HV[0]}: ${M(`${x} \\cdot ${p} = ${x * p}`)} nghìn đồng.`, `Tiền ${HV[1]}: ${M(`${y} \\cdot ${q} = ${y * q}`)} nghìn đồng.`, `Tổng: ${M(`${x * p} + ${y * q} = ${tot}`)} nghìn đồng.`]),
        S(M(`${T} - ${tot} = ${T - tot}`) + ` (nghìn đồng).`, `Tiền trả lại = tiền đưa − tiền phải trả.`, `Lấy ${T} trừ ${tot}.`, [`${M(`${T} - ${tot} = ${T - tot}`)}.`], `Kiểm tra lại: ${tot} + ${T - tot} = ${T}.`)],
        `Cô trả lại ${T - tot} nghìn đồng.`) };
  });
  // 20 tìm x trong phép nhân, chia có ngoặc
  add(7, "Bài 5. Phép nhân và phép chia số tự nhiên", "Tìm x trong phép nhân, phép chia", G6 + "trường THCS Long Xuyên – Hải Phòng (Câu 3.3)", r => {
    const x = R(r, 12, 400), b = R(r, 2, 11), a = R(r, 3, 25), k = P(r, [0, 1]); let q, st;
    if (k === 0) { const c = a * (x - b); if (x - b <= 0) return MAU[19].f(r); q = `${a} \\cdot (x - ${b}) = ${c}`;
      st = [S(M(`x - ${b} = ${c} : ${a} = ${x - b}`), `Thừa số chưa biết = tích : thừa số đã biết.`, `Coi ${M(`(x - ${b})`)} là thừa số chưa biết.`, [`${M(`${c} : ${a} = ${x - b}`)}.`]),
        S(M(`x = ${x - b} + ${b} = ${x}`), `Số bị trừ = hiệu + số trừ.`, `x là số bị trừ trong ${M(`x - ${b} = ${x - b}`)}.`, [`${M(`x = ${x - b} + ${b} = ${x}`)}.`])]; }
    else { const m = R(r, Math.ceil((b + 12) / a), Math.floor(600 / a) + 2), cc = a * m, x2 = cc - b; q = `(x + ${b}) : ${a} = ${m}`;
      return { t: "num", q: `Tìm số tự nhiên x, biết: ${M(q)}.`, a: x2, gy: `Tìm cả biểu thức trong ngoặc trước.`, c: { eq: q },
        lg: LG(`Coi biểu thức trong ngoặc là một số chưa biết, tìm nó rồi tìm x.`, [
          S(M(`x + ${b} = ${m} \\cdot ${a} = ${cc}`), `Số bị chia = thương × số chia.`, `Coi ${M(`(x + ${b})`)} là số bị chia.`, [`${M(`${m} \\cdot ${a} = ${cc}`)}.`]),
          S(M(`x = ${cc} - ${b} = ${x2}`), `Số hạng chưa biết = tổng − số hạng đã biết.`, `x là số hạng chưa biết.`, [`${M(`x = ${cc} - ${b} = ${x2}`)}.`])], `${M(`x = ${x2}`)}.`) };
      st = [S(M(`x + ${b} = ${cc / a} \\cdot ${a} = ${cc}`), `Số bị chia = thương × số chia.`, `Coi ${M(`(x + ${b})`)} là số bị chia.`, [`${M(`${cc / a} \\cdot ${a} = ${cc}`)}.`]),
        S(M(`x = ${cc} - ${b} = ${x}`), `Số hạng chưa biết = tổng − số hạng đã biết.`, `x là số hạng chưa biết.`, [`${M(`x = ${cc} - ${b} = ${x}`)}.`])]; }
    return { t: "num", q: `Tìm số tự nhiên x, biết: ${M(q)}.`, a: x, gy: `Tìm cả biểu thức trong ngoặc trước.`, c: { eq: q },
      lg: LG(`Coi biểu thức trong ngoặc là một số chưa biết, tìm nó rồi tìm x.`, st, `${M(`x = ${x}`)}.`) };
  });
  /* ======================= CẢNH GIỚI 8 – VẬN DỤNG (2) ======================= */
  // 21 đếm số chia cho d dư r trong đoạn
  add(8, "Bài 1. Tập hợp", "Số phần tử của tập hợp các số cách đều", G6 + "trường TH-THCS Tây Hồ – Hà Nội (Câu 9)", r => {
    const d = R(r, 3, 12), rr = R(r, 1, d - 1), a = R(r, 10, 200), b = a + R(r, 80, 900);
    let f = a; while (f % d !== rr) f++; let l = b; while (l % d !== rr) l--; const n = (l - f) / d + 1;
    return { t: "num", q: `Cho C là tập hợp các số tự nhiên x thoả mãn ${M(`${a} \\le x \\le ${N(b)}`)} và x chia cho ${d} dư ${rr}. Tập hợp C có bao nhiêu phần tử?`, a: n,
      gy: `Các số chia cho ${d} dư ${rr} cách nhau ${d} đơn vị; tìm số nhỏ nhất, lớn nhất trong đoạn rồi đếm.`, c: { a, b, d, rr },
      lg: LG(`Các số chia cho ${d} dư ${rr} có dạng ${M(`${d} \\cdot k + ${rr}`)}, hai số liên tiếp cách nhau ${d}.`, [
        S(`Số nhỏ nhất là ${f}, số lớn nhất là ${NT(l)}.`, `Phép chia có dư: ${M(`x = ${d} \\cdot q + ${rr}`)}.`, `Tìm số đầu tiên từ ${a} trở đi và số cuối cùng không vượt quá ${NT(b)} có số dư ${rr} khi chia cho ${d}.`,
          [`${a} chia ${d} dư ${a % d}; cộng thêm dần tới khi dư ${rr}: được ${f} (${f} = ${d} · ${(f - rr) / d} + ${rr}).`, `${NT(b)} chia ${d} dư ${b % d}; lùi dần tới khi dư ${rr}: được ${NT(l)} (${NT(l)} = ${d} · ${(l - rr) / d} + ${rr}).`]),
        S(M(`(${N(l)} - ${f}) : ${d} + 1 = ${n}`), `Số số hạng = (số cuối − số đầu) : khoảng cách + 1.`, `Khoảng cách là ${d}.`,
          [`${M(`${N(l)} - ${f} = ${N(l - f)}`)}.`, `${M(`${N(l - f)} : ${d} = ${(l - f) / d}`)}.`, `${M(`${(l - f) / d} + 1 = ${n}`)}.`])],
        `C có ${n} phần tử.`) };
  });
  // 22 thuộc A nhưng không thuộc B
  add(8, "Bài 1. Tập hợp", "Phần tử thuộc tập hợp này, không thuộc tập hợp kia", G6 + "trường THCS Chu Văn An – Đà Nẵng (Câu 1)", r => {
    const a = R(r, 5, 60), b = a + R(r, 20, 80), c = R(r, a - 10, b - 15), d = c + R(r, 5, 40);
    const inA = x => x >= a && x <= b, inB = x => x > c && x < d; const n = cnt(Math.min(a, c), Math.max(b, d), x => inA(x) && !inB(x));
    const lo = Math.max(a, c + 1), hi = Math.min(b, d - 1), chung = hi >= lo ? hi - lo + 1 : 0;
    return { t: "num", q: `Cho ${M(`A = \\{x \\in \\mathbb{N} \\mid ${a} \\le x \\le ${b}\\}`)} và ${M(`B = \\{x \\in \\mathbb{N} \\mid ${c} < x < ${d}\\}`)}. Có bao nhiêu số thuộc A nhưng không thuộc B?`, a: n,
      gy: `Đếm số phần tử của A, rồi trừ đi số các số vừa thuộc A vừa thuộc B.`, c: { a, b, c, d },
      lg: LG(`Số thuộc A mà không thuộc B = (số phần tử của A) − (số các số thuộc cả A và B).`, [
        S(`A có ${M(`${b} - ${a} + 1 = ${b - a + 1}`)} phần tử.`, `Số các số tự nhiên từ m đến n là ${M("n - m + 1")}.`, `A gồm các số tự nhiên từ ${a} đến ${b} (lấy cả hai đầu vì dấu ${M("\\le")}).`, [`${M(`${b} - ${a} + 1 = ${b - a + 1}`)}.`]),
        S(chung ? `Các số thuộc cả A và B là từ ${lo} đến ${hi}: có ${chung} số.` : `Không có số nào thuộc cả A và B.`, `x thuộc cả A và B khi x thoả mãn đồng thời hai điều kiện.`,
          `B gồm các số từ ${c + 1} đến ${d - 1} (dấu ${M("<")} nên không lấy ${c} và ${d}). Lấy phần chung với đoạn từ ${a} đến ${b}.`,
          [`Đầu dưới chung: số lớn hơn trong hai số ${a} và ${c + 1} là ${Math.max(a, c + 1)}.`, `Đầu trên chung: số nhỏ hơn trong hai số ${b} và ${d - 1} là ${Math.min(b, d - 1)}.`, chung ? `Số các số chung: ${M(`${hi} - ${lo} + 1 = ${chung}`)}.` : `Đầu dưới lớn hơn đầu trên nên không có số chung.`]),
        S(M(`${b - a + 1} - ${chung} = ${n}`), `Phép trừ số tự nhiên.`, `Bỏ các số chung ra khỏi A.`, [`${M(`${b - a + 1} - ${chung} = ${n}`)}.`])],
        `Có ${n} số.`) };
  });
  // 23 kéo thả: sắp xếp số La Mã
  add(8, "Bài 2. Cách ghi số tự nhiên", "Đọc và so sánh số La Mã", G6 + "trường THCS Đa Phước – TP HCM (Câu 2)", r => {
    const v = SH(r, Array.from({ length: 29 }, (_, i) => i + 2)).slice(0, 5); const tang = P(r, [1, 0]); const s = v.slice().sort((a, b) => tang ? a - b : b - a);
    return { t: "order", q: `Sắp xếp các số La Mã sau theo thứ tự ${tang ? "tăng dần" : "giảm dần"}.`, items: s.map(ROM), gy: `Đổi từng số La Mã ra số tự nhiên rồi so sánh.`, c: { v: s, tang },
      lg: LG(`Đổi về hệ thập phân để so sánh (I = 1, V = 5, X = 10, IV = 4, IX = 9).`, [
        S(s.map(x => `${ROM(x)} = ${x}`).join("; ") + ".", `Giá trị số La Mã = tổng giá trị các thành phần X, IX, V, IV, I.`, `Tách mỗi số thành các thành phần rồi cộng.`, s.map(x => `${ROM(x)} = ${ROM(x).match(/IX|IV|X|V|I/g).join(" + ")} → ${x}.`)),
        S(`${s.join(tang ? " < " : " > ")}.`, `So sánh số tự nhiên.`, `Xếp theo giá trị vừa đổi.`, [`Thứ tự: ${s.map(ROM).join(tang ? " < " : " > ")}.`], `Lỗi hay gặp: nghĩ số La Mã nhiều kí tự hơn thì lớn hơn (VIII có 4 kí tự nhưng nhỏ hơn X).`)],
        `${s.map(ROM).join(tang ? " < " : " > ")}.`) };
  });
  // 24 hiệu số lớn nhất và nhỏ nhất lập từ 4 chữ số
  add(8, "Bài 2. Cách ghi số tự nhiên", "Lập số từ các chữ số cho trước", G6 + "trường TH&THCS Hòa Cường – Đà Nẵng (Bài 1c)", r => {
    const dg = SH(r, [0, 1, 2, 3, 4, 5, 6, 7, 8, 9]).slice(0, 4).sort((a, b) => a - b); const big = +dg.slice().reverse().join("");
    const sm = dg[0] === 0 ? +[dg[1], 0, dg[2], dg[3]].join("") : +dg.join(""); const h = big - sm;
    return { t: "num", q: `Từ bốn chữ số ${dg.join("; ")}, lập số lớn nhất và số nhỏ nhất có bốn chữ số khác nhau. Tính hiệu của hai số đó.`, a: h,
      gy: `Số lớn nhất: xếp chữ số giảm dần; số nhỏ nhất: xếp tăng dần nhưng chữ số đầu khác 0.`, c: { dg },
      lg: LG(`Chữ số càng lớn đặt ở hàng càng cao thì số càng lớn; chữ số hàng nghìn phải khác 0.`, [
        S(`Số lớn nhất: ${big}.`, `So sánh từ hàng nghìn: chữ số hàng cao lớn hơn thì số lớn hơn.`, `Xếp các chữ số theo thứ tự giảm dần.`, [`${dg.slice().reverse().join(" > ")}.`, `Ghép lại: ${big}.`]),
        S(`Số nhỏ nhất: ${sm}.`, `Chữ số hàng nghìn của số có bốn chữ số phải khác 0.`, dg[0] === 0 ? `Có chữ số 0 nên không đặt 0 ở hàng nghìn: đặt chữ số nhỏ nhất khác 0 là ${dg[1]} ở hàng nghìn, rồi 0, rồi các chữ số còn lại tăng dần.` : `Xếp các chữ số tăng dần.`,
          dg[0] === 0 ? [`Hàng nghìn: ${dg[1]}; hàng trăm: 0; hàng chục: ${dg[2]}; hàng đơn vị: ${dg[3]}.`, `Số nhỏ nhất: ${sm}.`] : [`${dg.join(" < ")}.`, `Ghép lại: ${sm}.`], dg[0] === 0 ? `Lỗi hay gặp: viết ${dg.join("")} – đây không phải số có bốn chữ số.` : ""),
        S(M(`${big} - ${sm} = ${h}`), `Phép trừ số tự nhiên.`, `Lấy số lớn trừ số nhỏ.`, [`${M(`${big} - ${sm} = ${h}`)}.`])],
        `Hiệu bằng ${h}.`) };
  });
  // 25 số chữ số cần viết từ a đến b
  add(8, "Bài 2. Cách ghi số tự nhiên", "Đếm số chữ số khi viết dãy số", SGK + "Bài 2. Cách ghi số tự nhiên", r => {
    const a = R(r, 1, 95), b = R(r, Math.max(a + 30, 120), 999);
    const c1 = cnt(a, Math.min(b, 9), () => 1), c2 = Math.max(0, Math.min(b, 99) - Math.max(a, 10) + 1), c3 = Math.max(0, b - Math.max(a, 100) + 1), tot = c1 + 2 * c2 + 3 * c3;
    const st = [];
    if (c1) st.push(S(`Từ ${a} đến 9: ${c1} số, dùng ${c1} chữ số.`, `Số có một chữ số dùng 1 chữ số.`, `Đếm các số có một chữ số trong dãy.`, [`${M(`9 - ${a} + 1 = ${c1}`)} số.`, `${c1} · 1 = ${c1} chữ số.`]));
    if (c2) { const s2 = Math.max(a, 10); st.push(S(`Từ ${s2} đến 99: ${c2} số, dùng ${M(`${c2} \\cdot 2 = ${2 * c2}`)} chữ số.`, `Số có hai chữ số dùng 2 chữ số; số các số từ m đến n là ${M("n - m + 1")}.`, `Đếm các số có hai chữ số trong dãy.`, [`${M(`99 - ${s2} + 1 = ${c2}`)} số.`, `${c2} · 2 = ${2 * c2} chữ số.`])); }
    if (c3) { const s3 = Math.max(a, 100); st.push(S(`Từ ${s3} đến ${b}: ${c3} số, dùng ${M(`${c3} \\cdot 3 = ${3 * c3}`)} chữ số.`, `Số có ba chữ số dùng 3 chữ số.`, `Đếm các số có ba chữ số trong dãy.`, [`${M(`${b} - ${s3} + 1 = ${c3}`)} số.`, `${c3} · 3 = ${3 * c3} chữ số.`])); }
    st.push(S(`Tổng: ${M([c1 ? c1 : null, c2 ? 2 * c2 : null, c3 ? 3 * c3 : null].filter(x => x !== null).join(" + ") + " = " + tot)} chữ số.`, `Cộng số chữ số của các nhóm.`, `Cộng các kết quả trên.`, [`${tot} chữ số.`]));
    return { t: "num", q: `Viết liên tiếp các số tự nhiên từ ${a} đến ${b} thành một dãy chữ số. Cần dùng tất cả bao nhiêu chữ số?`, a: tot, gy: `Chia các số thành nhóm có 1, 2, 3 chữ số rồi đếm từng nhóm.`, c: { a, b },
      lg: LG(`Mỗi số có k chữ số cần k chữ số; đếm riêng từng nhóm số rồi cộng.`, st, `Cần ${tot} chữ số.`) };
  });
  // 26 số có ba chữ số đều lẻ (chẵn) nhỏ hơn N
  add(8, "Bài 3. Thứ tự trong tập hợp các số tự nhiên", "Đếm số thoả mãn điều kiện về chữ số", SGK + "Bài 3. Thứ tự trong tập hợp các số tự nhiên", r => {
    const le = P(r, [1, 0]), Nn = R(r, 150, 999); const ok = x => String(x).split("").every(c => (+c) % 2 === le);
    const n = cnt(100, Nn - 1, ok); const ch = le ? [1, 3, 5, 7, 9] : [0, 2, 4, 6, 8]; const h0 = Math.floor(Nn / 100);
    const full = ch.filter(c => c > 0 && c < h0).length;
    return { t: "num", q: `Có bao nhiêu số tự nhiên có ba chữ số, nhỏ hơn ${Nn}, mà cả ba chữ số đều là chữ số ${le ? "lẻ" : "chẵn"}?`, a: n,
      gy: `Xét từng chữ số hàng trăm có thể chọn; mỗi hàng trăm ứng với ${le ? 25 : 25} số nếu không bị giới hạn.`, c: { le, Nn },
      lg: LG(`Các chữ số ${le ? "lẻ" : "chẵn"} là ${ch.join(", ")}${le ? "" : " (hàng trăm phải khác 0)"}. So sánh với ${Nn} theo từng hàng.`, [
        S(`Hàng trăm nhỏ hơn ${h0}: có ${full} cách, mỗi cách ${M("5 \\cdot 5 = 25")} số, được ${full * 25} số.`, `So sánh số có ba chữ số: hàng trăm nhỏ hơn thì số nhỏ hơn.`, `Với hàng trăm nhỏ hơn ${h0}, mọi cách chọn hàng chục và đơn vị đều nhỏ hơn ${Nn}.`,
          [`Các chữ số hàng trăm hợp lệ nhỏ hơn ${h0}: ${ch.filter(c => c > 0 && c < h0).join(", ") || "không có"}.`, `Hàng chục có 5 cách, hàng đơn vị có 5 cách, nên mỗi hàng trăm cho ${M("5 \\cdot 5 = 25")} số.`, `${full} · 25 = ${full * 25}.`]),
        S(`Hàng trăm bằng ${h0}: thêm ${n - full * 25} số.`, `Hàng trăm bằng nhau thì so sánh hàng chục, rồi hàng đơn vị.`, ch.includes(h0) && h0 > 0 ? `Hàng trăm ${h0} là chữ số ${le ? "lẻ" : "chẵn"}, nên liệt kê các số ${h0}xy (x, y ${le ? "lẻ" : "chẵn"}) nhỏ hơn ${Nn}.` : `${h0} không phải chữ số ${le ? "lẻ" : "chẵn"} nên không có số nào.`,
          ch.includes(h0) && h0 > 0 ? [`Đếm các số ${h0}xy < ${Nn}: có ${n - full * 25} số.`] : [`Không có số nào.`]),
        S(M(`${full * 25} + ${n - full * 25} = ${n}`), `Cộng hai trường hợp.`, `Cộng kết quả.`, [`${n} số.`])],
        `Có ${n} số.`) };
  });
  // 27 hiệu tổng các số chẵn và tổng các số lẻ
  add(8, "Bài 4. Phép cộng và phép trừ số tự nhiên", "Tính hợp lí tổng có quy luật", SGK + "Bài 4. Phép cộng và phép trừ số tự nhiên", r => {
    const n = R(r, 25, 999), st = P(r, [0, 1]);
    const ex = st ? `(2 + 4 + 6 + \\dots + ${N(2 * n)}) - (1 + 3 + 5 + \\dots + ${N(2 * n - 1)})` : `(1 + 3 + 5 + \\dots + ${N(2 * n + 1)}) - (2 + 4 + 6 + \\dots + ${N(2 * n)})`;
    const ans = st ? n : n + 1;
    return { t: "num", q: `Tính: ${M(ex)}.`, a: ans, gy: `Ghép từng số của ngoặc thứ nhất với số tương ứng của ngoặc thứ hai.`, c: { n, st },
      lg: LG(`Không cần tính từng tổng: ghép cặp để mỗi cặp có hiệu bằng 1.`, [
        S(st ? `Mỗi ngoặc có ${n} số hạng.` : `Ngoặc đầu có ${n + 1} số hạng, ngoặc sau có ${n} số hạng.`, `Số số hạng = (số cuối − số đầu) : khoảng cách + 1.`, `Khoảng cách 2.`,
          st ? [`Số chẵn: ${M(`(${N(2 * n)} - 2) : 2 + 1 = ${n}`)}.`, `Số lẻ: ${M(`(${N(2 * n - 1)} - 1) : 2 + 1 = ${n}`)}.`] : [`Số lẻ: ${M(`(${N(2 * n + 1)} - 1) : 2 + 1 = ${n + 1}`)}.`, `Số chẵn: ${M(`(${N(2 * n)} - 2) : 2 + 1 = ${n}`)}.`]),
        S(st ? M(`= (2 - 1) + (4 - 3) + \\dots + (${N(2 * n)} - ${N(2 * n - 1)})`) : M(`= 1 + (3 - 2) + (5 - 4) + \\dots + (${N(2 * n + 1)} - ${N(2 * n)})`), `Tính chất giao hoán, kết hợp: được đổi chỗ và nhóm các số hạng.`, `Ghép số thứ nhất của ngoặc này với số tương ứng của ngoặc kia.`,
          [`Mỗi cặp có hiệu bằng 1.`, st ? `Có ${n} cặp.` : `Còn lẻ số 1 ở đầu và ${n} cặp.`]),
        S(st ? M(`= 1 \\cdot ${n} = ${n}`) : M(`= 1 + ${n} = ${n + 1}`), `Nhân, cộng số tự nhiên.`, `Cộng giá trị các cặp.`, [st ? `${n} cặp, mỗi cặp bằng 1: tổng ${n}.` : `1 + ${n} · 1 = ${n + 1}.`])],
        `Kết quả bằng ${ans}.`) };
  });
  // 28 tính hợp lí a − b + c − d
  add(8, "Bài 4. Phép cộng và phép trừ số tự nhiên", "Tính hợp lí biểu thức cộng trừ", G6 + "trường THCS B Hải Xuân – Ninh Bình (Bài 1a)", r => {
    const T1 = R(r, 2, 9) * 1000, T2 = R(r, 1, T1 / 1000 - 1) * 1000; const a = R(r, 1001, T1 - 101), b = R(r, 101, T2 - 101), c = T1 - a, d = T2 - b;
    if (a <= b || new Set([a, b, c, d]).size < 4) return MAU[27].f(r); const s = T1 - T2;
    return { t: "num", q: `Tính hợp lí: ${M(`${a} - ${b} + ${c} - ${d}`)}.`, a: s, gy: `Nhóm các số được cộng với nhau và các số bị trừ với nhau.`, c: { ex: `${a} - ${b} + ${c} - ${d}` },
      lg: LG(`${M(`a - b + c - d = (a + c) - (b + d)`)}; chọn cặp có tổng tròn nghìn.`, [
        S(M(`= (${a} + ${c}) - (${b} + ${d})`), `${M("a - b + c - d = (a + c) - (b + d)")}.`, `Gom các số mang dấu + vào một ngoặc, các số bị trừ vào ngoặc có dấu − đứng trước.`, [`Số được cộng: ${a}, ${c}.`, `Số bị trừ: ${b}, ${d}.`]),
        S(M(`= ${T1} - ${T2} = ${s}`), `Cộng, trừ số tự nhiên.`, `Tính từng ngoặc rồi trừ.`, [`${M(`${a} + ${c} = ${T1}`)}.`, `${M(`${b} + ${d} = ${T2}`)}.`, `${M(`${T1} - ${T2} = ${s}`)}.`], `Kiểm tra lại: tính lần lượt từ trái sang phải cũng ra ${s}.`)],
        `Kết quả bằng ${s}.`) };
  });
  // 29 tính nhanh tích 25·4, 125·8
  add(8, "Bài 5. Phép nhân và phép chia số tự nhiên", "Tính nhanh tích", G6 + "trường THCS Đinh Tiên Hoàng – Ninh Bình (Bài 1a)", r => {
    const k = P(r, [[25, 4], [125, 8], [50, 2], [20, 5]]); const T = k[0] * k[1]; let x, y; do { x = R(r, 3, 49); y = R(r, 2, 29); } while (x * y * T > 9999 || x === y);
    const L = SH(r, [String(k[0]), String(x), String(k[1]), String(y)]); const s = T * x * y;
    return { t: "num", q: `Tính nhanh: ${M(L.join(" \\cdot "))}.`, a: s, gy: `Ghép ${k[0]} với ${k[1]} để được tích tròn.`, c: { ex: L.join(" \\cdot ") },
      lg: LG(`Dùng tính chất giao hoán, kết hợp của phép nhân để ghép ${k[0]} với ${k[1]}.`, [
        S(M(`= (${k[0]} \\cdot ${k[1]}) \\cdot (${x} \\cdot ${y})`), `Giao hoán ${M("a \\cdot b = b \\cdot a")}; kết hợp ${M("(a \\cdot b) \\cdot c = a \\cdot (b \\cdot c)")}.`, `Đổi chỗ để ${k[0]} và ${k[1]} đứng cạnh nhau.`, [`${M(`${k[0]} \\cdot ${k[1]} = ${T}`)} là số tròn.`]),
        S(M(`= ${T} \\cdot ${x * y} = ${s}`), `Nhân với ${T}: viết thêm các chữ số 0 vào bên phải.`, `Tính ${M(`${x} \\cdot ${y}`)} rồi nhân với ${T}.`, [`${M(`${x} \\cdot ${y} = ${x * y}`)}.`, `${M(`${x * y} \\cdot ${T} = ${s}`)}.`])],
        `Kết quả bằng ${s}.`) };
  });
  // 30 kéo thả: đóng hộp
  add(8, "Bài 5. Phép nhân và phép chia số tự nhiên", "Bài toán thực tế phép chia có dư", G6 + "trường THCS Phước Bửu – TP HCM (Bài 3b)", r => {
    const k = R(r, 6, 24), q = R(r, 12, 99), rr = R(r, 1, k - 1), n = k * q + rr; if (q === rr) return MAU[29].f(r); const vat = P(r, [["viên kẹo", "hộp"], ["quả trứng", "khay"], ["chiếc bánh", "túi"], ["quyển vở", "gói"]]);
    const ex = uniq("", [q + 1, q - 1, rr + 1, k - rr, rr - 1].map(String)).filter(x => x !== String(q) && x !== String(rr) && +x > 0).slice(0, 3);
    return { t: "fill", q: `Có ${n} ${vat[0]}, xếp vào các ${vat[1]}, mỗi ${vat[1]} đúng ${k} ${vat[0]}. Xếp được nhiều nhất [[1]] ${vat[1]} đầy và còn thừa [[2]] ${vat[0]}.`, slots: [String(q), String(rr)], extra: ex,
      gy: `Chia ${n} cho ${k}: thương là số ${vat[1]}, số dư là số ${vat[0]} thừa.`, c: { n, k },
      lg: LG(`Dùng phép chia có dư ${M(`${n} = ${k} \\cdot q + r`)} với ${M(`0 \\le r < ${k}`)}.`, [
        S(M(`${n} = ${k} \\cdot ${q} + ${rr}`), `Phép chia có dư: ${M("a = b \\cdot q + r")}, ${M("0 \\le r < b")}.`, `Tìm số lớn nhất nhân với ${k} không vượt quá ${n}.`, [`${M(`${k} \\cdot ${q} = ${k * q} \\le ${n}`)}.`, `${M(`${k} \\cdot ${q + 1} = ${k * (q + 1)} > ${n}`)}.`, `Số dư ${M(`${n} - ${k * q} = ${rr}`)}.`]),
        S(`Thương ${q} là số ${vat[1]} đầy; dư ${rr} là số ${vat[0]} thừa.`, `Số dư luôn nhỏ hơn số chia nên không đủ thêm một ${vat[1]}.`, `Đọc kết quả phép chia.`, [`${q} ${vat[1]}, thừa ${rr} ${vat[0]} (${rr} < ${k}).`])],
        `${q} ${vat[1]} đầy, thừa ${rr} ${vat[0]}.`) };
  });
  // 31 tìm x: (a·x + b) : c = d
  add(8, "Bài 5. Phép nhân và phép chia số tự nhiên", "Tìm x trong biểu thức có nhân, chia", G6 + "trường THCS Đinh Tiên Hoàng – Ninh Bình (Bài 2a)", r => {
    const a = R(r, 2, 15), x = R(r, 3, 120), b = R(r, 1, 200), cc = P(r, [2, 3, 4, 5, 6, 7, 8, 9, 10]); const t = a * x + b; if (t % cc) return MAU[30].f(r); const d = t / cc;
    const eq = `(${a}x + ${b}) : ${cc} = ${d}`;
    return { t: "num", q: `Tìm số tự nhiên x, biết: ${M(eq)}.`, a: x, gy: `Tìm ${M(`${a}x + ${b}`)} trước (số bị chia = thương × số chia).`, c: { eq },
      lg: LG(`Tìm dần từng thành phần: số bị chia → số hạng → thừa số.`, [
        S(M(`${a}x + ${b} = ${d} \\cdot ${cc} = ${t}`), `Số bị chia = thương × số chia.`, `Coi ${M(`(${a}x + ${b})`)} là số bị chia.`, [`${M(`${d} \\cdot ${cc} = ${t}`)}.`]),
        S(M(`${a}x = ${t} - ${b} = ${a * x}`), `Số hạng chưa biết = tổng − số hạng đã biết.`, `${M(`${a}x`)} là số hạng chưa biết.`, [`${M(`${t} - ${b} = ${a * x}`)}.`]),
        S(M(`x = ${a * x} : ${a} = ${x}`), `Thừa số chưa biết = tích : thừa số đã biết.`, `${M(`${a}x`)} nghĩa là ${M(`${a} \\cdot x`)}.`, [`${M(`${a * x} : ${a} = ${x}`)}.`], `Kiểm tra lại: ${M(`(${a} \\cdot ${x} + ${b}) : ${cc} = ${t} : ${cc} = ${d}`)}.`)],
        `${M(`x = ${x}`)}.`) };
  });
  // 32 tìm x trong luỹ thừa bậc 2, bậc 3
  add(8, "Bài 6. Luỹ thừa với số mũ tự nhiên", "Tìm x trong đẳng thức có luỹ thừa", G6 + "trường THCS Phú Diễn – Hà Nội (Bài 2c)", r => {
    const e = P(r, [2, 3]), y = e === 2 ? R(r, 4, 30) : R(r, 2, 12), m = P(r, [0, 1]), a = R(r, 1, 60), k = P(r, [1, 2, 3]); let x, eq, inner;
    if (m === 0) { x = y + a; inner = `x - ${a}`; } else { x = y - a; if (x < 0) return MAU[31].f(r); inner = `x + ${a}`; }
    const V = Math.pow(y, e), c = k * V; eq = k > 1 ? `${k} \\cdot (${inner})^{${e}} = ${N(c)}` : `(${inner})^{${e}} = ${N(c)}`;
    return { t: "num", q: `Tìm số tự nhiên x, biết: ${M(eq)}.`, a: x, gy: `Đưa về dạng ${M(`(\\dots)^{${e}} = ${N(V)}`)} rồi viết ${N(V)} thành luỹ thừa bậc ${e}.`, c: { eq },
      lg: LG(`Tìm luỹ thừa ${M(`(${inner})^{${e}}`)}, viết vế phải thành luỹ thừa cùng số mũ ${e} để tìm cơ số.`, [
        ...(k > 1 ? [S(M(`(${inner})^{${e}} = ${N(c)} : ${k} = ${N(V)}`), `Thừa số chưa biết = tích : thừa số đã biết.`, `Chia hai vế cho ${k}.`, [`${M(`${N(c)} : ${k} = ${N(V)}`)}.`])] : []),
        S(M(`${N(V)} = ${y}^{${e}}`), `${M(`a^{${e}}`)} là tích của ${e} thừa số bằng a.`, `Tìm số tự nhiên mà ${e === 2 ? "bình phương" : "lập phương"} bằng ${NT(V)}.`, [`Thử: ${M(`${Array(e).fill(y).join(" \\cdot ")} = ${N(V)}`)}.`]),
        S(M(`${inner} = ${y}`) + `, nên ${M(`x = ${x}`)}.`, `Hai luỹ thừa cùng số mũ (khác 0) của hai số tự nhiên bằng nhau thì hai cơ số bằng nhau.`, `So sánh cơ số rồi tìm x.`, [`${M(`${inner} = ${y}`)}.`, m === 0 ? `${M(`x = ${y} + ${a} = ${x}`)} (số bị trừ = hiệu + số trừ).` : `${M(`x = ${y} - ${a} = ${x}`)} (số hạng = tổng − số hạng kia).`])],
        `${M(`x = ${x}`)}.`) };
  });
  // 33 kéo thả: viết số dưới dạng tổng các luỹ thừa của 10
  add(8, "Bài 6. Luỹ thừa với số mũ tự nhiên", "Viết số dưới dạng tổng các luỹ thừa của 10", G6 + "trường THCS Tân Bình – Hải Phòng (Bài 1b)", r => {
    const L = R(r, 4, 7); let dg; do { dg = Array.from({ length: L }, (_, i) => i === 0 ? R(r, 1, 9) : (r() < 0.35 ? 0 : R(r, 1, 9))); } while (dg.filter(d => d).length < 3 || dg.filter(d => d).length > 4);
    const num = dg.join(""); const terms = dg.map((d, i) => [d, L - 1 - i]).filter(([d]) => d);
    const txt = terms.map(([d, e], i) => `${d} \\cdot 10^{${e}}`).join(" + ");
    const qtx = terms.map(([d], i) => `${M(d + " \\cdot 10")}^[[${i + 1}]]`).join(" + ");
    const slots = terms.map(([, e]) => String(e)); const ex = [...Array(L + 1).keys()].map(String).filter(x => !slots.includes(x)).slice(0, 2);
    if (ex.length < 1) ex.push(String(L + 1));
    return { t: "fill", q: `Kéo số mũ thích hợp vào ô trống: ${M(N(num))} = ${qtx}`, slots, extra: ex, gy: `Chữ số ở hàng ứng với ${M("10^k")}: đơn vị ${M("10^0")}, chục ${M("10^1")}, trăm ${M("10^2")}, …`, c: { num },
      lg: LG(`Mỗi chữ số nhân với giá trị của hàng; giá trị các hàng là luỹ thừa của 10.`, [
        S(`Hàng đơn vị ${M("= 10^0")}, chục ${M("= 10^1")}, trăm ${M("= 10^2")}, nghìn ${M("= 10^3")}, …`, `${M("10^n = 1\\underbrace{0\\dots0}_{n}")} (n chữ số 0); quy ước ${M("10^0 = 1")}.`, `Đếm vị trí của chữ số từ phải sang trái, bắt đầu từ 0.`, terms.map(([d, e]) => `Chữ số ${d} đứng ở vị trí thứ ${e} (từ phải, bắt đầu 0) nên nhân với ${M(`10^{${e}}`)}.`)),
        S(M(`${N(num)} = ${txt}`), `Cấu tạo thập phân: số bằng tổng (chữ số × giá trị hàng).`, `Bỏ qua các chữ số 0.`, [`Các ô trống lần lượt: ${slots.join(", ")}.`])],
        `${M(`${N(num)} = ${txt}`)}.`) };
  });
  // 34 so sánh hai luỹ thừa cùng số mũ
  add(8, "Bài 6. Luỹ thừa với số mũ tự nhiên", "So sánh hai luỹ thừa", G6 + "trường THCS Đồng Hỷ – Thái Nguyên (Câu 1)", r => {
    const C = P(r, [[2, 3, 3, 2], [2, 5, 5, 2], [3, 3, 5, 2], [2, 7, 5, 3], [3, 2, 2, 3], [2, 4, 3, 3], [5, 2, 2, 5], [3, 4, 4, 3], [2, 10, 10, 3]]);
    const [a, p, b, q] = C, m = R(r, 5, 80); const L = `${a}^{${p * m}}`, Rr = `${b}^{${q * m}}`; const va = Math.pow(a, p), vb = Math.pow(b, q); const sgn = va > vb ? ">" : "<";
    const opts = [`${L} > ${Rr}`, `${L} < ${Rr}`, `${L} = ${Rr}`, `${L} = ${b}^{${p * m}}`].map(M); const A = M(`${L} ${sgn} ${Rr}`);
    return { t: "mc", q: `Khẳng định nào sau đây đúng?`, a: A, d: opts.filter(x => x !== A), gy: `Viết cả hai luỹ thừa dưới dạng luỹ thừa có cùng số mũ ${m}.`, c: { a, p, b, q, m },
      lg: LG(`Hai số mũ ${p * m} và ${q * m} cùng gấp ${m} lần; đưa về cùng số mũ ${m} rồi so sánh cơ số.`, [
        S(M(`${L} = (${a}^{${p}})^{${m}} = ${va}^{${m}}`), `${M("a^{m \\cdot n} = (a^m)^n")} (luỹ thừa của luỹ thừa: viết ${M("a^{m \\cdot n}")} thành tích n nhóm, mỗi nhóm ${M("a^m")}).`, `Tách số mũ ${p * m} = ${p} · ${m}.`, [`${M(`${a}^{${p * m}} = ${a}^{${p} \\cdot ${m}}`)}: nhóm ${p} thừa số ${a} thành một nhóm, có ${m} nhóm.`, `Mỗi nhóm bằng ${M(`${a}^{${p}} = ${va}`)}, nên ${M(`${L} = ${va}^{${m}}`)}.`]),
        S(M(`${Rr} = (${b}^{${q}})^{${m}} = ${vb}^{${m}}`), `Như bước 1.`, `Tách số mũ ${q * m} = ${q} · ${m}.`, [`${M(`${b}^{${q}} = ${vb}`)}, nên ${M(`${Rr} = ${vb}^{${m}}`)}.`]),
        S(M(`${va} ${sgn} ${vb}`) + ` nên ${M(`${L} ${sgn} ${Rr}`)}.`, `Hai luỹ thừa cùng số mũ (khác 0): cơ số lớn hơn thì luỹ thừa lớn hơn.`, `So sánh hai cơ số ${va} và ${vb}.`, [`${va} ${sgn} ${vb}.`, `Vậy ${M(`${va}^{${m}} ${sgn} ${vb}^{${m}}`)}.`], `Lỗi hay gặp: thấy số mũ ${Math.max(p, q) * m} lớn hơn liền kết luận luỹ thừa đó lớn hơn.`)],
        `Chọn ${M(`${L} ${sgn} ${Rr}`)}.`) };
  });
  // 35 số chữ số của 2^a·5^b
  add(8, "Bài 6. Luỹ thừa với số mũ tự nhiên", "Số chữ số của một tích luỹ thừa", SGK + "Bài 6. Luỹ thừa với số mũ tự nhiên", r => {
    const t = R(r, 6, 40), dd = R(r, 0, 9), w = P(r, [2, 5]); const a = w === 2 ? t + dd : t, b = w === 2 ? t : t + dd; const rest = Math.pow(w, dd); const n = t + String(rest).length;
    return { t: "num", q: `Số ${M(`A = 2^{${a}} \\cdot 5^{${b}}`)} khi viết trong hệ thập phân có bao nhiêu chữ số?`, a: n, gy: `Ghép mỗi thừa số 2 với một thừa số 5 để được 10.`, c: { a, b },
      lg: LG(`${M("2 \\cdot 5 = 10")}; ghép thành luỹ thừa của 10, phần còn lại là một số nhỏ.`, [
        S(M(`A = (2 \\cdot 5)^{${t}} \\cdot ${w}^{${dd}} = 10^{${t}} \\cdot ${rest}`), `${M("a^n \\cdot b^n")} là tích n cặp ${M("a \\cdot b")}, nên bằng ${M("(a \\cdot b)^n")}; và ${M("a^{m+n} = a^m \\cdot a^n")}.`, `Tách luỹ thừa có số mũ lớn hơn: ${M(`${w}^{${t + dd}} = ${w}^{${t}} \\cdot ${w}^{${dd}}`)}.`,
          [`${M(`2^{${t}} \\cdot 5^{${t}}`)} gồm ${t} cặp ${M("2 \\cdot 5 = 10")}, bằng ${M(`10^{${t}}`)}.`, `${M(`${w}^{${dd}} = ${rest}`)}.`]),
        S(`A là ${rest} viết thêm ${t} chữ số 0: có ${M(`${String(rest).length} + ${t} = ${n}`)} chữ số.`, `${M("m \\cdot 10^n")}: viết thêm n chữ số 0 vào bên phải m.`, `Đếm chữ số của ${rest} rồi cộng ${t}.`, [`${rest} có ${String(rest).length} chữ số.`, `${M(`${String(rest).length} + ${t} = ${n}`)}.`])],
        `A có ${n} chữ số.`) };
  });
  // 36 biểu thức có ba loại ngoặc
  add(8, "Bài 7. Thứ tự thực hiện các phép tính", "Biểu thức có các loại dấu ngoặc", G6 + "trường THCS Tân Bình – Hải Phòng (Câu 3c)", r => {
    const d = R(r, 2, 6), e = R(r, 1, d - 1), c = R(r, (d - e) * (d - e) * 2 + 2, 60), k = R(r, 2, 5);
    const in1 = c - (d - e) * (d - e) * 2, b = R(r, k * in1 + 5, k * in1 + 300), in2 = b - k * in1, m = R(r, 2, 9), a = R(r, 1, 300);
    const s = a + m * in2; const ex = `${a} + ${m} \\cdot \\{${b} - ${k} \\cdot [${c} - 2 \\cdot (${d} - ${e})^{2}]\\}`;
    return { t: "num", q: `Tính giá trị biểu thức: ${M(ex)}.`, a: s, gy: `Thứ tự: ( ) → [ ] → { }, trong mỗi ngoặc làm luỹ thừa, nhân chia rồi cộng trừ.`, c: { ex },
      lg: LG(`Làm từ ngoặc trong cùng ra ngoài.`, [
        S(M(`(${d} - ${e})^{2} = ${(d - e) * (d - e)}`), `Ngoặc tròn trước, rồi luỹ thừa.`, `${M(`${d} - ${e} = ${d - e}`)}, rồi bình phương.`, [`${M(`${d - e}^2 = ${(d - e) * (d - e)}`)}.`]),
        S(M(`[${c} - 2 \\cdot ${(d - e) * (d - e)}] = ${in1}`), `Trong ngoặc: nhân trước, trừ sau.`, `Tính ${M(`2 \\cdot ${(d - e) * (d - e)}`)} rồi trừ.`, [`${M(`2 \\cdot ${(d - e) * (d - e)} = ${2 * (d - e) * (d - e)}`)}.`, `${M(`${c} - ${2 * (d - e) * (d - e)} = ${in1}`)}.`]),
        S(M(`\\{${b} - ${k} \\cdot ${in1}\\} = ${in2}`), `Ngoặc nhọn sau ngoặc vuông; nhân trước trừ sau.`, `Thay kết quả ngoặc vuông.`, [`${M(`${k} \\cdot ${in1} = ${k * in1}`)}.`, `${M(`${b} - ${k * in1} = ${in2}`)}.`]),
        S(M(`${a} + ${m} \\cdot ${in2} = ${a} + ${m * in2} = ${s}`), `Ngoài ngoặc: nhân trước, cộng sau.`, `Tính tích rồi cộng.`, [`${M(`${m} \\cdot ${in2} = ${m * in2}`)}.`, `${M(`${a} + ${m * in2} = ${s}`)}.`])],
        `Giá trị biểu thức là ${s}.`) };
  });
  // 37 tìm x: a − (x + b) = c^2·d
  add(8, "Bài 7. Thứ tự thực hiện các phép tính", "Tìm x trong đẳng thức có luỹ thừa và ngoặc", G6 + "trường THCS Chu Văn An – Hà Nội (Bài 2a)", r => {
    const c = R(r, 2, 9), d = R(r, 2, 9), rhs = c * c * d, x = R(r, 3, 400), b = R(r, 2, 150), a = rhs + x + b;
    const eq = `${a} - (x + ${b}) = ${c}^{2} \\cdot ${d}`;
    return { t: "num", q: `Tìm số tự nhiên x, biết: ${M(eq)}.`, a: x, gy: `Tính vế phải trước, rồi tìm ${M(`x + ${b}`)} như tìm số trừ.`, c: { eq },
      lg: LG(`Rút gọn vế phải, tìm ngoặc ${M(`(x + ${b})`)}, rồi tìm x.`, [
        S(M(`${c}^{2} \\cdot ${d} = ${c * c} \\cdot ${d} = ${rhs}`), `Luỹ thừa trước, nhân sau.`, `Tính vế phải.`, [`${M(`${c}^2 = ${c * c}`)}.`, `${M(`${c * c} \\cdot ${d} = ${rhs}`)}.`]),
        S(M(`x + ${b} = ${a} - ${rhs} = ${a - rhs}`), `Số trừ = số bị trừ − hiệu.`, `${M(`(x + ${b})`)} là số trừ.`, [`${M(`${a} - ${rhs} = ${a - rhs}`)}.`]),
        S(M(`x = ${a - rhs} - ${b} = ${x}`), `Số hạng chưa biết = tổng − số hạng đã biết.`, `Tìm x.`, [`${M(`${a - rhs} - ${b} = ${x}`)}.`])],
        `${M(`x = ${x}`)}.`) };
  });
  // 38 tìm x: a + b·(x − c) = d^k
  add(8, "Bài 7. Thứ tự thực hiện các phép tính", "Tìm x trong đẳng thức nhiều phép tính", G6 + "trường THCS Long Xuyên – Hải Phòng (Câu 3.2)", r => {
    const dd = P(r, [2, 3, 5]), k = R(r, dd === 2 ? 5 : 3, dd === 2 ? 11 : dd === 3 ? 7 : 5), V = Math.pow(dd, k), b = R(r, 2, 12); const y = R(r, 1, Math.floor((V - 1) / b)); const a = V - b * y; const c = R(r, 1, 80), x = y + c;
    if (a < 1) return MAU[37].f(r); const eq = `${a} + ${b} \\cdot (x - ${c}) = ${dd}^{${k}}`;
    return { t: "num", q: `Tìm số tự nhiên x, biết: ${M(eq)}.`, a: x, gy: `Tính ${M(`${dd}^{${k}}`)}, rồi tìm lần lượt ${M(`${b}(x - ${c})`)}, ${M(`x - ${c}`)}, x.`, c: { eq },
      lg: LG(`Tính luỹ thừa vế phải, rồi tìm từng thành phần chưa biết từ ngoài vào trong.`, [
        S(M(`${dd}^{${k}} = ${V}`), `${M("a^n")} là tích n thừa số a.`, `Tính luỹ thừa.`, [`${M(`${dd}^{${k}} = ${Array(k).fill(dd).join(" \\cdot ")} = ${V}`)}.`]),
        S(M(`${b} \\cdot (x - ${c}) = ${V} - ${a} = ${b * y}`), `Số hạng chưa biết = tổng − số hạng đã biết.`, `${M(`${b}(x - ${c})`)} là số hạng chưa biết.`, [`${M(`${V} - ${a} = ${b * y}`)}.`]),
        S(M(`x - ${c} = ${b * y} : ${b} = ${y}`), `Thừa số chưa biết = tích : thừa số đã biết.`, `Chia cho ${b}.`, [`${M(`${b * y} : ${b} = ${y}`)}.`]),
        S(M(`x = ${y} + ${c} = ${x}`), `Số bị trừ = hiệu + số trừ.`, `Tìm x.`, [`${M(`${y} + ${c} = ${x}`)}.`])],
        `${M(`x = ${x}`)}.`) };
  });
  // 39 kéo thả: sắp xếp giá trị các biểu thức có luỹ thừa
  add(8, "Bài 7. Thứ tự thực hiện các phép tính", "So sánh giá trị các biểu thức có luỹ thừa", G6 + "trường THCS Đồng Hỷ – Thái Nguyên (Câu 4)", r => {
    const pool = []; for (const [b, e] of [[2, 5], [2, 6], [2, 7], [3, 3], [3, 4], [5, 2], [5, 3], [4, 3], [6, 2], [7, 2], [8, 2], [9, 2], [10, 2], [2, 8], [3, 5], [4, 4]]) pool.push([`${b}^{${e}}`, Math.pow(b, e)]);
    for (let i = 0; i < 6; i++) { const b = R(r, 2, 9), e = 2, k = R(r, 1, 30); pool.push([`${b}^{2} + ${k}`, b * b + k]); const b2 = R(r, 2, 4), e2 = R(r, 3, 5), k2 = R(r, 2, 5); pool.push([`${k2} \\cdot ${b2}^{${e2}}`, k2 * Math.pow(b2, e2)]); }
    let pick; let g = 0; do { pick = SH(r, pool).slice(0, 4); g++; } while (new Set(pick.map(p => p[1])).size < 4 && g < 50);
    if (new Set(pick.map(p => p[1])).size < 4) return MAU[38].f(r);
    const tang = P(r, [1, 0]); pick.sort((x, y) => tang ? x[1] - y[1] : y[1] - x[1]);
    return { t: "order", q: `Sắp xếp các biểu thức sau theo thứ tự giá trị ${tang ? "tăng dần" : "giảm dần"}.`, items: pick.map(p => M(p[0])), gy: `Tính giá trị từng biểu thức (luỹ thừa trước, rồi nhân, cộng).`, c: { ex: pick.map(p => p[0]), tang },
      lg: LG(`Tính giá trị từng biểu thức rồi so sánh.`, [
        S(pick.map(p => M(`${p[0]} = ${p[1]}`)).join("; ") + ".", `${M("a^n")} là tích n thừa số a; luỹ thừa → nhân → cộng.`, `Tính lần lượt.`, pick.map(p => `${M(`${p[0]} = ${p[1]}`)}.`)),
        S(`${pick.map(p => p[1]).join(tang ? " < " : " > ")}.`, `So sánh số tự nhiên.`, `Xếp theo giá trị.`, [pick.map(p => M(p[0])).join(tang ? " < " : " > ")])],
        `${pick.map(p => M(p[0])).join(tang ? " < " : " > ")}.`) };
  });
  // 40 xếp hàng: hàng cuối thiếu bao nhiêu
  add(8, "Bài 5. Phép nhân và phép chia số tự nhiên", "Bài toán xếp hàng (phép chia có dư)", G6 + "trường THCS Lê Quý Đôn – Bắc Ninh (Câu 17)", r => {
    const k = R(r, 6, 25), q = R(r, 8, 60), rr = R(r, 1, k - 1), n = k * q + rr, thieu = k - rr;
    return { t: "num", q: `Một đoàn ${n} học sinh xếp hàng, mỗi hàng ${k} em. Hàng cuối cùng còn thiếu bao nhiêu em thì đủ ${k} em?`, a: thieu, gy: `Chia ${n} cho ${k}: số dư là số em ở hàng cuối.`, c: { n, k },
      lg: LG(`Số dư của phép chia ${n} cho ${k} là số em ở hàng cuối chưa đủ.`, [
        S(M(`${n} = ${k} \\cdot ${q} + ${rr}`), `Phép chia có dư ${M("a = b \\cdot q + r")}, ${M("0 \\le r < b")}.`, `Chia ${n} cho ${k}.`, [`${M(`${k} \\cdot ${q} = ${k * q}`)}.`, `${M(`${n} - ${k * q} = ${rr}`)}.`]),
        S(`Hàng cuối có ${rr} em, thiếu ${M(`${k} - ${rr} = ${thieu}`)} em.`, `Số còn thiếu = số chỗ một hàng − số em đang có ở hàng đó.`, `Lấy ${k} trừ ${rr}.`, [`${M(`${k} - ${rr} = ${thieu}`)}.`], `Lỗi hay gặp: trả lời số dư ${rr} (đó là số em đang có, không phải số em còn thiếu).`)],
        `Thiếu ${thieu} em.`) };
  });
  /* ======================= CẢNH GIỚI 9 – VẬN DỤNG (3) ======================= */
  // 41 đếm số có ba chữ số có tổng chữ số cho trước
  add(9, "Bài 1. Tập hợp", "Số phần tử của tập hợp các số có điều kiện về chữ số", G6 + "trường THCS Đinh Tiên Hoàng – Ninh Bình (Câu 5)", r => {
    const s = R(r, 2, 26), kd = P(r, ["", "khác nhau", "chẵn", "lẻ", "không 0"]);
    const ok = x => ds(x) === s && (kd !== "khác nhau" || new Set(String(x)).size === 3) && (kd !== "chẵn" || x % 2 === 0) && (kd !== "lẻ" || x % 2 === 1) && (kd !== "không 0" || !String(x).includes("0"));
    const L = []; for (let x = 100; x <= 999; x++) if (ok(x)) L.push(x); if (L.length < 2) return MAU[40].f(r);
    const by = {}; L.forEach(x => { const h = Math.floor(x / 100); (by[h] = by[h] || []).push(x); });
    const dk = kd === "không 0" ? " và không có chữ số 0" : kd === "khác nhau" ? ", các chữ số khác nhau" : kd === "chẵn" ? " và là số chẵn" : kd === "lẻ" ? " và là số lẻ" : "";
    return { t: "num", q: `Gọi E là tập hợp các số tự nhiên có ba chữ số mà tổng các chữ số bằng ${s}${dk}. Tập hợp E có bao nhiêu phần tử?`, a: L.length,
      gy: `Xét lần lượt chữ số hàng trăm từ 1 đến 9, đếm các cách chọn hai chữ số còn lại.`, c: { s, kd },
      lg: LG(`Liệt kê có hệ thống theo chữ số hàng trăm để không sót, không trùng.`, [
        S(`Xét từng chữ số hàng trăm.`, `Số có ba chữ số: hàng trăm từ 1 đến 9, hàng chục và đơn vị từ 0 đến 9.`, `Với hàng trăm h, hai chữ số còn lại có tổng ${M(`${s} - h`)}${dk ? " và thoả thêm điều kiện" : ""}.`,
          Object.keys(by).map(h => `Hàng trăm ${h}: ${by[h].length} số (${by[h].slice(0, 6).join(", ")}${by[h].length > 6 ? ", …" : ""}).`)),
        S(`Tổng: ${M(Object.values(by).map(v => v.length).join(" + ") + " = " + L.length)}.`, `Cộng số phần tử của các nhóm rời nhau.`, `Cộng kết quả các trường hợp.`, [`${L.length} số.`])],
        `E có ${L.length} phần tử.`) };
  });
  // 42 tập hợp các tổng của hai phần tử khác nhau
  add(9, "Bài 1. Tập hợp", "Viết tập hợp từ các phần tử của tập hợp khác", G6 + "trường TH&THCS Tiên Dương – Hà Nội (Bài 1)", r => {
    const A = SH(r, Array.from({ length: 30 }, (_, i) => i + 1)).slice(0, R(r, 4, 5)).sort((a, b) => a - b); const sums = []; for (let i = 0; i < A.length; i++) for (let j = i + 1; j < A.length; j++) sums.push(A[i] + A[j]);
    const B = [...new Set(sums)].sort((a, b) => a - b);
    return { t: "num", q: `Cho ${M(`A = \\{${A.join("; ")}\\}`)}. Gọi B là tập hợp các số có dạng ${M("x + y")} với ${M("x, y \\in A")} và ${M("x \\ne y")}. Tập hợp B có bao nhiêu phần tử?`, a: B.length,
      gy: `Lập bảng tất cả các tổng của hai số khác nhau, các tổng trùng nhau chỉ tính một lần.`, c: { A },
      lg: LG(`Tính mọi tổng của hai phần tử khác nhau, rồi bỏ các giá trị lặp lại (mỗi phần tử của tập hợp chỉ viết một lần).`, [
        S(`Các tổng: ${sums.join(", ")}.`, `Cặp ${M("x + y")} và ${M("y + x")} cho cùng một tổng (giao hoán), nên chỉ xét ${M("x < y")}.`, `Lấy lần lượt mỗi phần tử cộng với các phần tử đứng sau nó.`,
          A.slice(0, -1).map((x, i) => `${x} + ${A.slice(i + 1).join(`, ${x} + `)} → ${A.slice(i + 1).map(y => x + y).join(", ")}.`)),
        S(`${M(`B = \\{${B.join("; ")}\\}`)} có ${B.length} phần tử.`, `Mỗi phần tử của tập hợp chỉ liệt kê một lần.`, `Bỏ các tổng bị lặp.`, [`Có ${sums.length} tổng, trong đó ${sums.length - B.length} tổng bị lặp.`, `Còn ${B.length} giá trị khác nhau.`], `Lỗi hay gặp: đếm cả các tổng trùng nhau, hoặc xét cả ${M("x = y")}.`)],
        `B có ${B.length} phần tử.`) };
  });
  // 43 lập số có ba chữ số khác nhau
  add(9, "Bài 2. Cách ghi số tự nhiên", "Đếm số lập được từ các chữ số cho trước", G6 + "trường TH&THCS Hòa Cường – Đà Nẵng (Bài 1c)", r => {
    const z = P(r, [1, 0]); const dg = SH(r, z ? [1, 2, 3, 4, 5, 6, 7, 8, 9] : [1, 2, 3, 4, 5, 6, 7, 8, 9]).slice(0, z ? 3 : 4); if (z) dg.push(0); dg.sort((a, b) => a - b);
    const chan = P(r, [0, 1]); const L = []; for (let x = 100; x <= 999; x++) { const s = String(x).split("").map(Number); if (new Set(s).size === 3 && s.every(c => dg.includes(c)) && (!chan || x % 2 === 0)) L.push(x); }
    if (!L.length) return MAU[42].f(r);
    return { t: "num", q: `Từ các chữ số ${dg.join("; ")}, lập được bao nhiêu số tự nhiên có ba chữ số khác nhau${chan ? " và là số chẵn" : ""}?`, a: L.length,
      gy: chan ? `Chọn chữ số hàng đơn vị (chẵn) trước, rồi hàng trăm (khác 0), cuối cùng hàng chục.` : `Hàng trăm khác 0; đếm số cách chọn từng hàng.`, c: { dg, chan },
      lg: LG(`Đếm có hệ thống theo từng trường hợp, nhớ chữ số hàng trăm phải khác 0 và các chữ số khác nhau.`, [
        S(chan ? `Chia theo chữ số hàng đơn vị (chẵn).` : `Chia theo chữ số hàng trăm.`, `Số có ba chữ số: hàng trăm khác 0; "khác nhau" nghĩa là không có hai chữ số nào giống nhau.`, chan ? `Số chẵn có hàng đơn vị là 0, 2, 4, 6 hoặc 8; chọn trong các chữ số đã cho.` : `Mỗi chữ số khác 0 đứng ở hàng trăm, rồi chọn hàng chục, hàng đơn vị trong các chữ số còn lại.`,
          (chan ? dg.filter(c => c % 2 === 0).map(u => `Hàng đơn vị ${u}: ${L.filter(x => x % 10 === u).length} số (${L.filter(x => x % 10 === u).join(", ")}).`) : dg.filter(c => c).map(h => `Hàng trăm ${h}: ${L.filter(x => Math.floor(x / 100) === h).length} số (${L.filter(x => Math.floor(x / 100) === h).join(", ")}).`))),
        S(`Tổng cộng ${L.length} số.`, `Cộng số lượng các trường hợp rời nhau.`, `Cộng lại.`, [`${L.length} số.`], z ? `Lỗi hay gặp: tính cả các số có chữ số 0 đứng đầu như ${"0" + dg.filter(c => c)[0] + dg.filter(c => c)[1]}.` : "")],
        `Lập được ${L.length} số.`) };
  });
  // 44 viết thêm chữ số vào bên phải
  add(9, "Bài 2. Cách ghi số tự nhiên", "Cấu tạo số: viết thêm chữ số", SGK + "Bài 2. Cách ghi số tự nhiên", r => {
    const x = R(r, 100, 999), d = R(r, 0, 9), S0 = 9 * x + d;
    return { t: "num", q: `Một số tự nhiên có ba chữ số. Nếu viết thêm chữ số ${d} vào bên phải số đó thì được số mới lớn hơn số ban đầu ${NT(S0)} đơn vị. Tìm số ban đầu.`, a: x,
      gy: `Viết thêm chữ số ${d} vào bên phải số x thì được số ${M(`10x + ${d}`)}.`, c: { d, S0 },
      lg: LG(`Gọi số ban đầu là x. Viết thêm một chữ số vào bên phải làm số gấp 10 lần rồi cộng chữ số đó.`, [
        S(`Số mới là ${M(`10x + ${d}`)}.`, `Cấu tạo số: ${M(`\\overline{abc${d}} = \\overline{abc} \\cdot 10 + ${d}`)}.`, `Các chữ số của x lùi lên một hàng (giá trị gấp 10), chữ số ${d} đứng ở hàng đơn vị.`, [`Ví dụ: 123 viết thêm ${d} thành ${123 * 10 + d} = 123 · 10 + ${d}.`]),
        S(M(`(10x + ${d}) - x = ${N(S0)}`) + `, tức ${M(`9x + ${d} = ${N(S0)}`)}.`, `Số mới − số cũ = phần lớn hơn.`, `Lập đẳng thức theo đề.`, [`${M(`10x - x = 9x`)}.`, `${M(`9x + ${d} = ${N(S0)}`)}.`]),
        S(M(`9x = ${N(S0 - d)}`) + `, ${M(`x = ${N(S0 - d)} : 9 = ${x}`)}.`, `Số hạng chưa biết = tổng − số hạng kia; thừa số chưa biết = tích : thừa số kia.`, `Tìm 9x rồi tìm x.`, [`${M(`${N(S0)} - ${d} = ${N(S0 - d)}`)}.`, `${M(`${N(S0 - d)} : 9 = ${x}`)}.`], `Kiểm tra lại: ${NT(x * 10 + d)} − ${x} = ${NT(S0)}.`)],
        `Số ban đầu là ${x}.`) };
  });
  // 45 tổng các chữ số của 10^n − k
  add(9, "Bài 6. Luỹ thừa với số mũ tự nhiên", "Luỹ thừa của 10 và cấu tạo số", SGK + "Bài 6. Luỹ thừa với số mũ tự nhiên", r => {
    const n = R(r, 6, 40), k = R(r, 2, 99); const v = (10n ** BigInt(n) - BigInt(k)).toString(); const s = ds(v);
    const tail = String(100 - k).padStart(2, "0"); const k1 = k < 10;
    return { t: "num", q: `Số ${M(`A = 10^{${n}} - ${k}`)} khi viết trong hệ thập phân có tổng các chữ số bằng bao nhiêu?`, a: s, gy: `${M(`10^{${n}}`)} là số 1 và ${n} chữ số 0; thử với số nhỏ như ${M(`10^4 - ${k}`)} để thấy quy luật.`, c: { n, k },
      lg: LG(`Viết ${M(`10^{${n}} - ${k}`)} dưới dạng các chữ số 9 đứng trước và vài chữ số cuối.`, [
        S(`${M(`10^{${n}} - ${k}`)} gồm ${k1 ? n - 1 : n - 2} chữ số 9 rồi đến ${k1 ? 10 - k : tail}.`, `${M("10^n")} là số 1 và n chữ số 0; trừ đi một số nhỏ thì các chữ số 0 phía trước "mượn" thành 9.`, `Thử với số nhỏ: ${M(`10^4 - ${k} = ${10000 - k}`)}.`,
          [`${M(`10^{${n}} - 1`)} gồm ${n} chữ số 9.`, k1 ? `Trừ thêm ${k - 1}: chữ số cuối là ${9 - (k - 1)}, còn ${n - 1} chữ số 9 phía trước.` : `${M(`10^{${n}} - ${k} = (10^{${n}} - 100) + ${100 - k}`)}: ${n - 2} chữ số 9, rồi hai chữ số cuối là ${tail}.`]),
        S(`Tổng các chữ số: ${M(k1 ? `9 \\cdot ${n - 1} + ${10 - k} = ${s}` : `9 \\cdot ${n - 2} + ${tail[0]} + ${tail[1]} = ${s}`)}.`, `Cộng các chữ số.`, `Có nhiều chữ số 9 giống nhau nên dùng phép nhân.`, [k1 ? `${M(`9 \\cdot ${n - 1} = ${9 * (n - 1)}`)}, cộng ${10 - k} được ${s}.` : `${M(`9 \\cdot ${n - 2} = ${9 * (n - 2)}`)}, cộng ${+tail[0] + +tail[1]} được ${s}.`])],
        `Tổng các chữ số bằng ${s}.`) };
  });
  // 46 tìm hai số biết tổng và hiệu
  add(9, "Bài 4. Phép cộng và phép trừ số tự nhiên", "Tìm hai số biết tổng và hiệu", SGK + "Bài 4. Phép cộng và phép trừ số tự nhiên", r => {
    const b = R(r, 20, 3000), h = R(r, 2, 2000), a = b + h, lon = P(r, [1, 0]); const ctx = P(r, ["Hai kho thóc có tổng cộng", "Hai lớp quyên góp được tổng cộng", "Hai thùng có tổng cộng"]);
    const dv = { "Hai kho thóc có tổng cộng": ["kg thóc", "kho"], "Hai lớp quyên góp được tổng cộng": ["quyển sách", "lớp"], "Hai thùng có tổng cộng": ["lít dầu", "thùng"] }[ctx];
    return { t: "num", q: `${ctx} ${NT(a + b)} ${dv[0]}, ${dv[1]} thứ nhất nhiều hơn ${dv[1]} thứ hai ${h} ${dv[0]}. Hỏi ${dv[1]} thứ ${lon ? "nhất" : "hai"} có bao nhiêu ${dv[0]}?`, a: lon ? a : b,
      gy: `Số lớn = (tổng + hiệu) : 2; số bé = (tổng − hiệu) : 2.`, c: { s: a + b, h, lon },
      lg: LG(`Bớt phần hơn ở số lớn thì hai phần bằng nhau, mỗi phần là số bé.`, [
        S(`Hai lần số bé: ${M(`${N(a + b)} - ${h} = ${N(2 * b)}`)}.`, `Số bé = (tổng − hiệu) : 2.`, `Lấy tổng trừ phần hơn thì được hai lần số bé.`, [`${M(`${N(a + b)} - ${h} = ${N(2 * b)}`)}.`]),
        S(`Số bé: ${M(`${N(2 * b)} : 2 = ${N(b)}`)}${lon ? `; số lớn: ${M(`${N(b)} + ${h} = ${N(a)}`)}` : ""}.`, `Số lớn = số bé + hiệu.`, `Chia đôi, rồi cộng hiệu nếu cần.`, [`${M(`${N(2 * b)} : 2 = ${N(b)}`)}.`, lon ? `${M(`${N(b)} + ${h} = ${N(a)}`)}.` : `Kiểm tra: ${NT(b)} + ${h} = ${NT(a)}; ${NT(a)} + ${NT(b)} = ${NT(a + b)}.`])],
        `${dv[1][0].toUpperCase() + dv[1].slice(1)} thứ ${lon ? "nhất" : "hai"} có ${NT(lon ? a : b)} ${dv[0]}.`) };
  });
  // 47 tìm n biết 1 + 2 + … + n = S
  add(9, "Bài 4. Phép cộng và phép trừ số tự nhiên", "Tìm số số hạng của tổng dãy số", SGK + "Bài 4. Phép cộng và phép trừ số tự nhiên", r => {
    const n = R(r, 12, 260), S0 = n * (n + 1) / 2;
    return { t: "num", q: `Tìm số tự nhiên n, biết: ${M(`1 + 2 + 3 + \\dots + n = ${N(S0)}`)}.`, a: n, gy: `Tổng = ${M("n \\cdot (n + 1) : 2")}; tìm hai số tự nhiên liên tiếp có tích ${M(N(2 * S0))}.`, c: { S0 },
      lg: LG(`Dùng công thức tổng dãy cách đều, đưa về tích hai số tự nhiên liên tiếp.`, [
        S(M(`n \\cdot (n + 1) : 2 = ${N(S0)}`), `Tổng dãy cách đều = (số đầu + số cuối) · số số hạng : 2.`, `Dãy 1; 2; …; n có n số hạng, số đầu 1, số cuối n.`, [`Tổng ${M("= (1 + n) \\cdot n : 2")}.`]),
        S(M(`n \\cdot (n + 1) = ${N(2 * S0)} = ${n} \\cdot ${n + 1}`), `Số bị chia = thương × số chia.`, `Nhân hai vế với 2, rồi tìm hai số liên tiếp có tích ${NT(2 * S0)}.`, [`${M(`${N(S0)} \\cdot 2 = ${N(2 * S0)}`)}.`, `Ước lượng: ${n}² = ${n * n} gần ${NT(2 * S0)}; thử ${M(`${n} \\cdot ${n + 1} = ${N(2 * S0)}`)} đúng.`]),
        S(M(`n = ${n}`), `Hai tích ${M("n(n+1)")} với n khác nhau thì khác nhau (n tăng thì tích tăng).`, `So sánh.`, [`${M(`n = ${n}`)}.`], `Kiểm tra lại: ${M(`${n} \\cdot ${n + 1} : 2 = ${N(S0)}`)}.`)],
        `${M(`n = ${n}`)}.`) };
  });
  // 48 phép chia có dư biết tổng số bị chia, số chia, số dư
  add(9, "Bài 5. Phép nhân và phép chia số tự nhiên", "Phép chia có dư: tìm số bị chia", SGK + "Bài 5. Phép nhân và phép chia số tự nhiên", r => {
    const q = R(r, 3, 30), b = R(r, 5, 120), rr = R(r, 1, b - 1), a = b * q + rr; if (a > 9999) return MAU[47].f(r); const T = a + b + rr;
    return { t: "num", q: `Trong một phép chia có thương bằng ${q} và số dư bằng ${rr}. Tổng của số bị chia, số chia và số dư bằng ${NT(T)}. Tìm số bị chia.`, a,
      gy: `Viết số bị chia ${M(`a = ${q}b + ${rr}`)} rồi thay vào tổng.`, c: { q, rr, T },
      lg: LG(`Gọi số chia là b. Dùng ${M("a = b \\cdot q + r")} để đưa tổng về một ẩn b.`, [
        S(M(`a = ${q} \\cdot b + ${rr}`), `Số bị chia = số chia × thương + số dư.`, `Thay thương ${q}, dư ${rr}.`, [`${M(`a = ${q}b + ${rr}`)}.`]),
        S(M(`(${q}b + ${rr}) + b + ${rr} = ${N(T)}`) + `, nên ${M(`${q + 1}b = ${N(T - 2 * rr)}`)}.`, `Tính chất phân phối: ${M(`${q}b + b = ${q + 1}b`)}.`, `Thay a vào tổng rồi gom các số hạng chứa b.`, [`${M(`${q}b + b = ${q + 1}b`)}; ${M(`${rr} + ${rr} = ${2 * rr}`)}.`, `${M(`${q + 1}b = ${N(T)} - ${2 * rr} = ${N(T - 2 * rr)}`)}.`]),
        S(M(`b = ${N(T - 2 * rr)} : ${q + 1} = ${b}`), `Thừa số chưa biết = tích : thừa số kia.`, `Tìm b, kiểm tra ${M(`${rr} < b`)}.`, [`${M(`b = ${b}`)}, thoả mãn ${rr} < ${b}.`]),
        S(M(`a = ${q} \\cdot ${b} + ${rr} = ${a}`), `Số bị chia = số chia × thương + số dư.`, `Thay b.`, [`${M(`${q} \\cdot ${b} = ${q * b}`)}.`, `${M(`${q * b} + ${rr} = ${a}`)}.`], `Kiểm tra lại: ${a} + ${b} + ${rr} = ${T}.`)],
        `Số bị chia là ${a}.`) };
  });
  // 49 đọc sách: ngày cuối là thứ mấy
  add(9, "Bài 5. Phép nhân và phép chia số tự nhiên", "Bài toán thực tế phép chia có dư (ngày trong tuần)", SGK + "Bài 5. Phép nhân và phép chia số tự nhiên", r => {
    const TH = ["Thứ Hai", "Thứ Ba", "Thứ Tư", "Thứ Năm", "Thứ Sáu", "Thứ Bảy", "Chủ nhật"];
    const p = R(r, 8, 30), days = R(r, 9, 60), Np = p * (days - 1) + R(r, 1, p); const st = R(r, 0, 6);
    const D = Math.ceil(Np / p), end = (st + D - 1) % 7; const d = TH.filter((_, i) => i !== end); const dd = SH(r, d).slice(0, 3);
    return { t: "mc", q: `Bạn Lan đọc một cuốn truyện dày ${Np} trang, mỗi ngày đọc ${p} trang (ngày cuối có thể đọc ít hơn). Lan bắt đầu đọc vào ${TH[st]}. Lan đọc xong cuốn truyện vào ngày nào trong tuần?`, a: TH[end], d: dd,
      gy: `Tính số ngày đọc (chia có dư, dư thì thêm 1 ngày), rồi chia số ngày cho 7.`, c: { Np, p, st },
      lg: LG(`Hai bước chia có dư: số ngày đọc, rồi vị trí của ngày cuối trong tuần (một tuần 7 ngày).`, [
        S(M(`${Np} = ${p} \\cdot ${Math.floor(Np / p)} + ${Np % p}`) + ` nên Lan đọc ${D} ngày.`, `Phép chia có dư; còn dư thì cần thêm 1 ngày.`, `Chia số trang cho số trang mỗi ngày.`, [`${M(`${p} \\cdot ${Math.floor(Np / p)} = ${p * Math.floor(Np / p)}`)}.`, Np % p ? `Còn ${Np % p} trang, đọc thêm 1 ngày: ${Math.floor(Np / p)} + 1 = ${D} ngày.` : `Không dư: ${D} ngày.`]),
        S(`Ngày cuối là ngày thứ ${D}, cách ngày đầu ${D - 1} ngày: ${M(`${D - 1} = 7 \\cdot ${Math.floor((D - 1) / 7)} + ${(D - 1) % 7}`)}.`, `Cứ 7 ngày thì lặp lại cùng một thứ.`, `Lấy số ngày cách ngày đầu chia cho 7, xem số dư.`, [`Sau ${7 * Math.floor((D - 1) / 7)} ngày lại là ${TH[st]}.`, `Đi tiếp ${(D - 1) % 7} ngày nữa.`]),
        S(`Từ ${TH[st]} đếm thêm ${(D - 1) % 7} ngày: ${TH[end]}.`, `Thứ tự trong tuần: Thứ Hai → Thứ Ba → … → Chủ nhật → Thứ Hai.`, `Đếm tiếp theo vòng.`, [`${TH[st]} + ${(D - 1) % 7} ngày = ${TH[end]}.`], `Lỗi hay gặp: đếm ${D} ngày từ ngày đầu (thừa 1 ngày) – ngày đầu đã là ngày đọc thứ nhất.`)],
        `Chọn ${TH[end]}.`) };
  });
  // 50 tìm x: b^{x+m} ± b^x = V
  add(9, "Bài 6. Luỹ thừa với số mũ tự nhiên", "Tìm x bằng cách đặt luỹ thừa chung", G6 + "trường THCS Tân Bình – Hải Phòng (Câu 4b)", r => {
    const b = P(r, [2, 3, 4, 5]), m = R(r, 1, b === 2 ? 4 : 2), x = R(r, 2, b === 2 ? 12 : b === 3 ? 8 : b === 4 ? 6 : 5), cong = P(r, [0, 1]); const bm = Math.pow(b, m), h = cong ? bm + 1 : bm - 1; const V = h * Math.pow(b, x);
    const ex1 = m === 1 ? `${b}^{x+1}` : `${b}^{x+${m}}`; const eq = `${ex1} ${cong ? "+" : "-"} ${b}^{x} = ${N(V)}`;
    return { t: "num", q: `Tìm số tự nhiên x, biết: ${M(eq)}.`, a: x, gy: `Viết ${M(`${ex1} = ${b}^x \\cdot ${b}^{${m}}`)} rồi đặt ${M(`${b}^x`)} làm thừa số chung.`, c: { b, m, cong, V },
      lg: LG(`Tách ${M(ex1)}, đặt thừa số chung ${M(`${b}^x`)} để đưa về ${M(`${b}^x = \\dots`)}.`, [
        S(M(`${b}^{x} \\cdot ${b}^{${m}} ${cong ? "+" : "-"} ${b}^{x} = ${b}^{x} \\cdot (${bm} ${cong ? "+" : "-"} 1) = ${h} \\cdot ${b}^{x}`), `${M("a^{m+n} = a^m \\cdot a^n")}; phân phối ${M("a \\cdot b \\pm a = a \\cdot (b \\pm 1)")}.`, `${M(`${ex1} = ${b}^x \\cdot ${b}^{${m}}`)}, rồi đặt ${M(`${b}^x`)} ra ngoài.`, [`${M(`${b}^{${m}} = ${bm}`)}.`, `${M(`${b}^x \\cdot ${bm} ${cong ? "+" : "-"} ${b}^x \\cdot 1 = ${b}^x \\cdot ${h}`)}.`]),
        S(M(`${b}^{x} = ${N(V)} : ${h} = ${N(Math.pow(b, x))}`), `Thừa số chưa biết = tích : thừa số kia.`, `Chia cho ${h}.`, [`${M(`${N(V)} : ${h} = ${N(Math.pow(b, x))}`)}.`]),
        S(M(`${N(Math.pow(b, x))} = ${b}^{${x}}`) + ` nên ${M(`x = ${x}`)}.`, `Hai luỹ thừa cùng cơ số (lớn hơn 1) bằng nhau thì số mũ bằng nhau.`, `Viết ${NT(Math.pow(b, x))} thành luỹ thừa của ${b}.`, [`${M(`${N(Math.pow(b, x))} = ${Array(x).fill(b).join(" \\cdot ")}`)}.`, `${M(`x = ${x}`)}.`])],
        `${M(`x = ${x}`)}.`) };
  });
  // 51 so sánh bằng cách đưa về cùng cơ số
  add(9, "Bài 6. Luỹ thừa với số mũ tự nhiên", "So sánh luỹ thừa bằng cách đưa về cùng cơ số", G6 + "trường THCS Đồng Hỷ – Thái Nguyên (Câu 1)", r => {
    const C = P(r, [[2, 4, 8], [2, 8, 16], [3, 9, 27], [5, 25, 125], [2, 4, 16], [3, 27, 81], [2, 8, 32], [2, 16, 32]]); const [g, u, v] = C; const eu = Math.round(Math.log(u) / Math.log(g)), ev = Math.round(Math.log(v) / Math.log(g));
    let p, q; do { p = R(r, 5, 60); q = R(r, 5, 60); } while (eu * p === ev * q);
    const A = `${u}^{${p}}`, B = `${v}^{${q}}`; const sg = eu * p > ev * q ? ">" : "<"; const ans = M(`${A} ${sg} ${B}`);
    const wr = p + q === eu * p ? eu * p + 1 : p + q; const opts = [`${A} > ${B}`, `${A} < ${B}`, `${A} = ${B}`, `${A} = ${g}^{${wr}}`].map(M);
    return { t: "mc", q: `So sánh ${M(A)} và ${M(B)}. Khẳng định nào đúng?`, a: ans, d: opts.filter(x => x !== ans), gy: `Viết ${u} và ${v} thành luỹ thừa của ${g}.`, c: { u, p, v, q },
      lg: LG(`Đưa hai luỹ thừa về cùng cơ số ${g} rồi so sánh số mũ.`, [
        S(M(`${A} = (${g}^{${eu}})^{${p}} = ${g}^{${eu * p}}`), `${M(`${u} = ${g}^{${eu}}`)}; ${M("(a^m)^n = a^{m \\cdot n}")} (n nhóm, mỗi nhóm m thừa số a).`, `Thay ${u} bởi ${M(`${g}^{${eu}}`)} rồi nhân số mũ.`, [`${M(`${u} = ${Array(eu).fill(g).join(" \\cdot ")} = ${g}^{${eu}}`)}.`, `${M(`${eu} \\cdot ${p} = ${eu * p}`)}.`]),
        S(M(`${B} = (${g}^{${ev}})^{${q}} = ${g}^{${ev * q}}`), `Như bước 1.`, `Thay ${v} bởi ${M(`${g}^{${ev}}`)}.`, [`${M(`${ev} \\cdot ${q} = ${ev * q}`)}.`]),
        S(M(`${eu * p} ${sg} ${ev * q}`) + ` nên ${M(`${A} ${sg} ${B}`)}.`, `Cùng cơ số lớn hơn 1: số mũ lớn hơn thì luỹ thừa lớn hơn.`, `So sánh hai số mũ.`, [`${eu * p} ${sg} ${ev * q}.`])],
        `Chọn ${ans}.`) };
  });
  // 52 chữ số tận cùng của luỹ thừa (chu kì 4)
  add(9, "Bài 6. Luỹ thừa với số mũ tự nhiên", "Chữ số tận cùng của một luỹ thừa", SGK + "Bài 6. Luỹ thừa với số mũ tự nhiên", r => {
    const base = P(r, [2, 3, 7, 8, 12, 13, 17, 22, 23, 27, 28, 33, 37, 47, 53, 2026, 2027, 2028]), n = R(r, 21, 2100); const u = base % 10; const cyc = [1, 2, 3, 4].map(k => Math.pow(u, k) % 10);
    const rr = n % 4, ans = cyc[(rr + 3) % 4];
    return { t: "num", q: `Tìm chữ số tận cùng của số ${M(`${base}^{${n}}`)}.`, a: ans, gy: `Chỉ cần chữ số tận cùng ${u}; chữ số tận cùng của ${M(`${u}^1, ${u}^2, ${u}^3, ${u}^4`)} lặp lại theo chu kì 4.`, c: { base, n },
      lg: LG(`Chữ số tận cùng của tích chỉ phụ thuộc chữ số tận cùng của các thừa số; với ${u} nó lặp lại sau mỗi 4 lần nhân.`, [
        S(`Tận cùng của ${M(`${u}^1, ${u}^2, ${u}^3, ${u}^4`)} là ${cyc.join(", ")}, rồi lặp lại.`, `Chữ số tận cùng của ${M("a \\cdot b")} = chữ số tận cùng của (tận cùng a × tận cùng b).`, `Nhân liên tiếp với ${u}, mỗi lần chỉ giữ chữ số cuối.`, [`${u}^1 → ${cyc[0]}.`, `${cyc[0]} · ${u} = ${cyc[0] * u} → ${cyc[1]}.`, `${cyc[1]} · ${u} = ${cyc[1] * u} → ${cyc[2]}.`, `${cyc[2]} · ${u} = ${cyc[2] * u} → ${cyc[3]}; tiếp theo lại là ${cyc[0]}.`]),
        S(M(`${n} = 4 \\cdot ${Math.floor(n / 4)} + ${rr}`), `Phép chia có dư cho 4.`, `Chia số mũ cho 4 để biết vị trí trong chu kì.`, [`${M(`${n} : 4`)} được ${Math.floor(n / 4)} dư ${rr}.`, rr === 0 ? `Dư 0: ứng với vị trí thứ 4 của chu kì.` : `Dư ${rr}: ứng với vị trí thứ ${rr} của chu kì.`]),
        S(`Chữ số tận cùng là ${ans}.`, `Mỗi chu kì 4 lũy thừa kết thúc ở chữ số ${cyc[3]}.`, `Đọc chữ số ở vị trí tương ứng.`, [`Vị trí ${rr === 0 ? 4 : rr} → ${ans}.`], `Lỗi hay gặp: lấy dư 0 tưởng là vị trí đầu tiên.`)],
        `Chữ số tận cùng là ${ans}.`) };
  });
  // 53 kéo thả: sắp xếp luỹ thừa cơ số 2, 4, 8, 16
  add(9, "Bài 6. Luỹ thừa với số mũ tự nhiên", "Sắp xếp các luỹ thừa", SGK + "Bài 6. Luỹ thừa với số mũ tự nhiên", r => {
    const B = SH(r, [[2, 1], [4, 2], [8, 3], [16, 4], [32, 5]]).slice(0, 4); let it; let g = 0;
    do { it = B.map(([b, k]) => { const e = R(r, 4, 40); return [b, e, k * e]; }); g++; } while (new Set(it.map(x => x[2])).size < 4 && g < 50);
    if (new Set(it.map(x => x[2])).size < 4) return MAU[52].f(r); const tang = P(r, [1, 0]); it.sort((x, y) => tang ? x[2] - y[2] : y[2] - x[2]);
    return { t: "order", q: `Sắp xếp các số sau theo thứ tự ${tang ? "tăng dần" : "giảm dần"}.`, items: it.map(([b, e]) => M(`${b}^{${e}}`)), gy: `Viết tất cả dưới dạng luỹ thừa của 2 rồi so sánh số mũ.`, c: { it, tang },
      lg: LG(`Các cơ số đều là luỹ thừa của 2; đưa về cùng cơ số 2.`, [
        S(it.map(([b, e, t]) => M(`${b}^{${e}} = 2^{${t}}`)).join("; ") + ".", `${M("(a^m)^n = a^{m \\cdot n}")}.`, `Viết cơ số thành luỹ thừa của 2 rồi nhân số mũ.`, it.map(([b, e, t]) => `${M(`${b} = 2^{${t / e}}`)} nên ${M(`${b}^{${e}} = 2^{${t / e} \\cdot ${e}} = 2^{${t}}`)}.`)),
        S(`So sánh số mũ: ${it.map(x => x[2]).join(tang ? " < " : " > ")}.`, `Cùng cơ số 2: số mũ lớn hơn thì luỹ thừa lớn hơn.`, `Xếp theo số mũ.`, [it.map(([b, e]) => M(`${b}^{${e}}`)).join(tang ? " < " : " > ")])],
        `${it.map(([b, e]) => M(`${b}^{${e}}`)).join(tang ? " < " : " > ")}.`) };
  });
  // 54 tính (a^m + a^n) : a^p
  add(9, "Bài 6. Luỹ thừa với số mũ tự nhiên", "Tính nhanh biểu thức luỹ thừa bằng đặt thừa số chung", G6 + "trường THCS Phú Diễn – Hà Nội (Bài 6)", r => {
    const a = P(r, [2, 3, 5, 7, 10]), p = R(r, 8, 40), u = R(r, 1, a === 2 ? 6 : a === 3 ? 4 : 2), w = P(r, [0, 1]); const m = p + u, n = p;
    const v = Math.pow(a, u) + (w ? 1 : -1) * 1; const ex = `(${a}^{${m}} ${w ? "+" : "-"} ${a}^{${n}}) : ${a}^{${p}}`;
    return { t: "num", q: `Tính: ${M(ex)}.`, a: v, gy: `Đặt ${M(`${a}^{${p}}`)} làm thừa số chung trong ngoặc.`, c: { a, m, n, p, w },
      lg: LG(`Không tính các luỹ thừa lớn: tách ${M(`${a}^{${m}} = ${a}^{${p}} \\cdot ${a}^{${u}}`)} rồi đặt thừa số chung.`, [
        S(M(`${a}^{${m}} ${w ? "+" : "-"} ${a}^{${n}} = ${a}^{${p}} \\cdot (${a}^{${u}} ${w ? "+" : "-"} 1)`), `${M("a^{m+n} = a^m \\cdot a^n")}; phân phối ${M("x \\cdot y \\pm x = x \\cdot (y \\pm 1)")}.`, `Tách số mũ ${m} = ${p} + ${u}.`, [`${M(`${a}^{${m}} = ${a}^{${p}} \\cdot ${a}^{${u}}`)}.`, `Đặt ${M(`${a}^{${p}}`)} ra ngoài.`]),
        S(M(`[${a}^{${p}} \\cdot (${a}^{${u}} ${w ? "+" : "-"} 1)] : ${a}^{${p}} = ${a}^{${u}} ${w ? "+" : "-"} 1`), `${M("(x \\cdot y) : x = y")} (x khác 0).`, `Chia cho ${M(`${a}^{${p}}`)}.`, [`Còn lại ${M(`${a}^{${u}} ${w ? "+" : "-"} 1`)}.`]),
        S(M(`${a}^{${u}} ${w ? "+" : "-"} 1 = ${Math.pow(a, u)} ${w ? "+" : "-"} 1 = ${v}`), `Tính luỹ thừa rồi cộng, trừ.`, `Tính.`, [`${M(`${a}^{${u}} = ${Math.pow(a, u)}`)}.`, `Kết quả ${v}.`])],
        `Kết quả bằng ${v}.`) };
  });
  // 55 tìm x: a^x : a^b + c = d
  add(9, "Bài 7. Thứ tự thực hiện các phép tính", "Tìm x trong đẳng thức có phép chia luỹ thừa", G6 + "trường THCS Tân Bình – Hải Phòng (Câu 4b)", r => {
    const a = P(r, [2, 3, 5]), b = R(r, 1, 6), k = R(r, 1, a === 2 ? 9 : a === 3 ? 5 : 3), x = b + k, c = R(r, 2, 300), d = Math.pow(a, k) + c;
    const eq = `${a}^{x} : ${a}^{${b}} + ${c} = ${d}`;
    return { t: "num", q: `Tìm số tự nhiên x, biết: ${M(eq)}.`, a: x, gy: `Tìm ${M(`${a}^x : ${a}^{${b}}`)} trước, rồi dùng ${M("a^m : a^n = a^{m-n}")}.`, c: { eq },
      lg: LG(`Tìm thương ${M(`${a}^x : ${a}^{${b}}`)}, viết thành luỹ thừa của ${a}, rồi so sánh số mũ.`, [
        S(M(`${a}^{x} : ${a}^{${b}} = ${d} - ${c} = ${Math.pow(a, k)}`), `Số hạng chưa biết = tổng − số hạng kia.`, `Coi ${M(`${a}^x : ${a}^{${b}}`)} là số hạng chưa biết.`, [`${M(`${d} - ${c} = ${Math.pow(a, k)}`)}.`]),
        S(M(`${a}^{x - ${b}} = ${a}^{${k}}`), `${M("a^m : a^n = a^{m-n}")}; ${M(`${Math.pow(a, k)} = ${a}^{${k}}`)}.`, `Viết hai vế cùng cơ số ${a}.`, [`Vế trái: ${M(`${a}^{x - ${b}}`)}.`, `Vế phải: ${M(`${Math.pow(a, k)} = ${Array(k).fill(a).join(" \\cdot ")} = ${a}^{${k}}`)}.`]),
        S(M(`x - ${b} = ${k}`) + `, ${M(`x = ${x}`)}.`, `Cùng cơ số (lớn hơn 1) thì số mũ bằng nhau; số bị trừ = hiệu + số trừ.`, `So sánh số mũ.`, [`${M(`x = ${k} + ${b} = ${x}`)}.`])],
        `${M(`x = ${x}`)}.`) };
  });
  // 56 tiền lãi bán hàng
  add(9, "Bài 7. Thứ tự thực hiện các phép tính", "Bài toán thực tế nhiều phép tính", G6 + "trường THCS Phú Diễn – Hà Nội (Bài 3)", r => {
    const H = P(r, [["thùng sữa", "hộp"], ["thùng nước ngọt", "lon"], ["hộp bút", "chiếc"], ["thùng mì", "gói"]]); const x = R(r, 3, 20), y = P(r, [6, 10, 12, 24, 30, 48]), p = R(r, 3, 15), lai = R(r, 1, 5), q = p + lai;
    const L = lai * x * y; if (L > 9999) return MAU[55].f(r);
    return { t: "num", q: `Một cửa hàng nhập ${x} ${H[0]}, mỗi thùng/hộp có ${y} ${H[1]}, giá nhập ${p} nghìn đồng một ${H[1]}. Cửa hàng bán hết với giá ${q} nghìn đồng một ${H[1]}. Cửa hàng lãi bao nhiêu nghìn đồng?`, a: L,
      gy: `Tính tổng số ${H[1]}, rồi lấy tiền lãi mỗi ${H[1]} nhân với số ${H[1]}.`, c: { x, y, p, q },
      lg: LG(`Tiền lãi = tiền bán − tiền nhập; có thể tính nhanh theo lãi của mỗi ${H[1]}.`, [
        S(`Số ${H[1]}: ${M(`${x} \\cdot ${y} = ${x * y}`)}.`, `Tổng = số thùng × số ${H[1]} mỗi thùng.`, `Nhân.`, [`${M(`${x} \\cdot ${y} = ${x * y}`)} ${H[1]}.`]),
        S(`Lãi mỗi ${H[1]}: ${M(`${q} - ${p} = ${lai}`)} nghìn đồng.`, `Lãi một sản phẩm = giá bán − giá nhập.`, `Trừ.`, [`${M(`${q} - ${p} = ${lai}`)}.`]),
        S(`Tổng lãi: ${M(`${lai} \\cdot ${x * y} = ${L}`)} nghìn đồng.`, `Tính chất phân phối: ${M("q \\cdot n - p \\cdot n = (q - p) \\cdot n")}.`, `Nhân lãi mỗi ${H[1]} với số ${H[1]}.`, [`${M(`${lai} \\cdot ${x * y} = ${L}`)}.`], `Kiểm tra lại: tiền bán ${q * x * y}, tiền nhập ${p * x * y}, hiệu ${L}.`)],
        `Cửa hàng lãi ${L} nghìn đồng.`) };
  });
  // 57 tuổi: sau bao nhiêu năm tuổi bố gấp k lần tuổi con
  add(9, "Bài 4. Phép cộng và phép trừ số tự nhiên", "Bài toán về tuổi (hiệu không đổi)", SGK + "Bài 4. Phép cộng và phép trừ số tự nhiên", r => {
    const k = P(r, [2, 3, 4]), con2 = R(r, 6, 18); const hieu = (k - 1) * con2; const t = R(r, 1, 15), C = con2 - t; if (C < 1) return MAU[56].f(r); const F = C + hieu; if (F < 22 || F > 70) return MAU[56].f(r);
    return { t: "num", q: `Năm nay bố ${F} tuổi, con ${C} tuổi. Hỏi sau bao nhiêu năm nữa tuổi bố gấp ${k} lần tuổi con?`, a: t, gy: `Hiệu số tuổi không đổi; lúc tuổi bố gấp ${k} lần thì hiệu bằng ${k - 1} lần tuổi con.`, c: { F, C, k },
      lg: LG(`Mỗi năm cả hai cùng thêm 1 tuổi nên hiệu số tuổi luôn bằng ${hieu}.`, [
        S(`Hiệu số tuổi: ${M(`${F} - ${C} = ${hieu}`)}.`, `Hiệu hai số không đổi khi cùng cộng thêm một số.`, `Trừ.`, [`${M(`${F} - ${C} = ${hieu}`)}.`]),
        S(`Khi đó tuổi con: ${M(`${hieu} : ${k - 1} = ${con2}`)}.`, `Tuổi bố = ${k} lần tuổi con nên hiệu = ${k} − 1 = ${k - 1} lần tuổi con.`, `Chia hiệu cho ${k - 1}.`, [`Bố = ${k} phần, con = 1 phần, hiệu = ${k - 1} phần = ${hieu} tuổi.`, `1 phần = ${M(`${hieu} : ${k - 1} = ${con2}`)}.`]),
        S(`Số năm: ${M(`${con2} - ${C} = ${t}`)}.`, `Số năm = tuổi con lúc đó − tuổi con hiện nay.`, `Trừ.`, [`${M(`${con2} - ${C} = ${t}`)}.`], `Kiểm tra lại: sau ${t} năm bố ${F + t}, con ${C + t}, ${F + t} = ${k} · ${C + t}.`)],
        `Sau ${t} năm nữa.`) };
  });
  // 58 ba số liên tiếp
  add(9, "Bài 3. Thứ tự trong tập hợp các số tự nhiên", "Số liền trước, liền sau, các số liên tiếp", G6 + "trường THCS Lê Quý Đôn – Bắc Ninh (Câu 2)", r => {
    const loai = P(r, ["tự nhiên", "chẵn", "lẻ"]), step = loai === "tự nhiên" ? 1 : 2, kk = P(r, [3, 4]); let m = R(r, 10, 2000); if (loai === "chẵn" && m % 2) m++; if (loai === "lẻ" && m % 2 === 0) m++;
    const arr = Array.from({ length: kk }, (_, i) => m + i * step), T = arr.reduce((s, x) => s + x, 0), lon = P(r, [1, 0]); const ans = lon ? arr[kk - 1] : arr[0];
    const sh = arr.map((_, i) => i * step).reduce((s, x) => s + x, 0);
    return { t: "num", q: `Tổng của ${kk} số ${loai} liên tiếp bằng ${NT(T)}. Tìm số ${lon ? "lớn nhất" : "nhỏ nhất"} trong ${kk} số đó.`, a: ans, gy: `Gọi số nhỏ nhất là a; các số tiếp theo là a + ${step}, a + ${2 * step}, …`, c: { loai, kk, T, lon },
      lg: LG(`Hai số ${loai} liên tiếp hơn kém nhau ${step} đơn vị.`, [
        S(`Các số: ${M(arr.map((_, i) => i ? `a + ${i * step}` : "a").join(";\\ "))}.`, `Số liền sau của số ${loai} a là ${M(`a + ${step}`)}.`, `Gọi số nhỏ nhất là a.`, [`Tổng ${M(`= ${kk}a + ${sh}`)}.`]),
        S(M(`${kk}a + ${sh} = ${N(T)}`) + `, ${M(`a = (${N(T)} - ${sh}) : ${kk} = ${m}`)}.`, `Số hạng = tổng − số hạng kia; thừa số = tích : thừa số kia.`, `Tìm ${kk}a rồi tìm a.`, [`${M(`${N(T)} - ${sh} = ${N(T - sh)}`)}.`, `${M(`${N(T - sh)} : ${kk} = ${m}`)}.`]),
        S(lon ? `Số lớn nhất: ${M(`${m} + ${(kk - 1) * step} = ${ans}`)}.` : `Số nhỏ nhất là ${m}.`, `Các số liên tiếp.`, `Viết đủ các số.`, [`Các số: ${arr.join(", ")}; tổng ${NT(T)}.`])],
        `Số cần tìm là ${ans}.`) };
  });
  // 59 tìm số chia
  add(9, "Bài 5. Phép nhân và phép chia số tự nhiên", "Phép chia có dư: tìm số chia", SGK + "Bài 5. Phép nhân và phép chia số tự nhiên", r => {
    const b = R(r, 8, 300), q = R(r, 2, 40), rr = R(r, 1, b - 1), Nn = b * q + rr; if (Nn > 99999) return MAU[58].f(r);
    return { t: "num", q: `Chia ${NT(Nn)} cho một số tự nhiên thì được thương là ${q} và số dư là ${rr}. Tìm số chia.`, a: b, gy: `Số chia × thương = số bị chia − số dư.`, c: { Nn, q, rr },
      lg: LG(`Từ ${M("a = b \\cdot q + r")} suy ra ${M("b \\cdot q = a - r")}.`, [
        S(M(`b \\cdot ${q} = ${N(Nn)} - ${rr} = ${N(Nn - rr)}`), `Số bị chia = số chia × thương + số dư.`, `Bớt số dư khỏi số bị chia.`, [`${M(`${N(Nn)} - ${rr} = ${N(Nn - rr)}`)}.`]),
        S(M(`b = ${N(Nn - rr)} : ${q} = ${b}`), `Thừa số chưa biết = tích : thừa số kia.`, `Chia cho thương ${q}.`, [`${M(`${N(Nn - rr)} : ${q} = ${b}`)}.`]),
        S(`Kiểm tra: số dư ${rr} < ${b} (thoả mãn).`, `Số dư phải nhỏ hơn số chia.`, `So sánh.`, [`${rr} < ${b}.`, `${NT(Nn)} = ${b} · ${q} + ${rr}.`])],
        `Số chia là ${b}.`) };
  });
  // 60 số nhỏ nhất / lớn nhất có ba chữ số chia cho a dư r
  add(9, "Bài 5. Phép nhân và phép chia số tự nhiên", "Tìm số theo điều kiện chia có dư", SGK + "Bài 5. Phép nhân và phép chia số tự nhiên", r => {
    const a = R(r, 6, 47), rr = R(r, 1, a - 1), lon = P(r, [1, 0]), cs = P(r, [3, 4]); const lo = cs === 3 ? 100 : 1000, hi = cs === 3 ? 999 : 9999;
    let x = lon ? hi : lo; while (x % a !== rr) x += lon ? -1 : 1;
    const q0 = lon ? Math.floor(hi / a) : Math.ceil(lo / a);
    return { t: "num", q: `Tìm số ${lon ? "lớn nhất" : "nhỏ nhất"} có ${cs} chữ số mà khi chia cho ${a} thì dư ${rr}.`, a: x, gy: `Số đó có dạng ${M(`${a} \\cdot q + ${rr}`)}; bắt đầu từ số ${lon ? "lớn nhất" : "nhỏ nhất"} có ${cs} chữ số.`, c: { a, rr, lon, cs },
      lg: LG(`Số cần tìm có dạng ${M(`${a}q + ${rr}`)}; chọn q ${lon ? "lớn nhất" : "nhỏ nhất"} sao cho số vẫn có ${cs} chữ số.`, [
        S(`${M(`${N(lon ? hi : lo)} = ${a} \\cdot ${Math.floor((lon ? hi : lo) / a)} + ${(lon ? hi : lo) % a}`)}.`, `Phép chia có dư.`, `Chia số ${lon ? "lớn nhất" : "nhỏ nhất"} có ${cs} chữ số cho ${a}.`, [`${NT(lon ? hi : lo)} chia ${a} được ${Math.floor((lon ? hi : lo) / a)} dư ${(lon ? hi : lo) % a}.`]),
        S(lon ? `Lùi về số gần nhất chia ${a} dư ${rr}: ${NT(x)}.` : `Tiến tới số gần nhất chia ${a} dư ${rr}: ${NT(x)}.`, `Các số chia cho ${a} dư ${rr} cách nhau ${a} đơn vị.`, lon ? `Số dư hiện tại ${hi % a}; ${hi % a >= rr ? `trừ đi ${hi % a - rr}` : `trừ đi ${hi % a + a - rr}`} để được dư ${rr}.` : `Số dư hiện tại ${lo % a}; ${lo % a <= rr ? `cộng thêm ${rr - lo % a}` : `cộng thêm ${a - lo % a + rr}`} để được dư ${rr}.`,
          [`${NT(x)} = ${a} · ${(x - rr) / a} + ${rr}.`, lon ? `Số tiếp theo ${NT(x + a)} có ${cs + 1} chữ số nên không lấy.` : `Số trước đó ${NT(x - a)} chỉ có ${cs - 1} chữ số nên không lấy.`])],
        `Số cần tìm là ${NT(x)}.`) };
  });
  /* ======================= CẢNH GIỚI 10 – VẬN DỤNG CAO (điểm 10) ======================= */
  // 61 tổng các luỹ thừa cùng cơ số → tìm số mũ
  add(10, "Bài 6. Luỹ thừa với số mũ tự nhiên", "Tổng các luỹ thừa cùng cơ số", G6 + "trường THCS Tân Bình – Hải Phòng (Câu 7)", r => {
    const b = P(r, [2, 3, 4, 5, 6]), n = R(r, 8, 120), tu0 = P(r, [0, 1]); const h = b - 1, c = tu0 ? 1 : b, x = n + 1;
    const Sx = tu0 ? `1 + ${b} + ${b}^{2} + \\dots + ${b}^{${n}}` : `${b} + ${b}^{2} + ${b}^{3} + \\dots + ${b}^{${n}}`;
    const eq = `${h > 1 ? h : ""}S + ${c} = ${b}^{x}`;
    return { t: "num", q: `Cho ${M(`S = ${Sx}`)}. Tìm số tự nhiên x, biết ${M(eq)}.`, a: x, gy: `Nhân S với ${b} rồi trừ cho S: các số hạng ở giữa triệt tiêu.`, c: { b, n, tu0 },
      lg: LG(`Kĩ thuật "nhân với cơ số rồi trừ": ${M(`${b}S - S`)} chỉ còn số hạng đầu và cuối.`, [
        S(M(`${b}S = ${tu0 ? `${b} + ${b}^{2} + \\dots + ${b}^{${n + 1}}` : `${b}^{2} + ${b}^{3} + \\dots + ${b}^{${n + 1}}`}`), `Tính chất phân phối: ${M("b \\cdot (u + v + \\dots) = b u + b v + \\dots")}; ${M("b \\cdot b^k = b^{k+1}")}.`, `Nhân từng số hạng của S với ${b}.`, [tu0 ? `${M(`${b} \\cdot 1 = ${b}`)}, ${M(`${b} \\cdot ${b} = ${b}^2`)}, …, ${M(`${b} \\cdot ${b}^{${n}} = ${b}^{${n + 1}}`)}.` : `${M(`${b} \\cdot ${b} = ${b}^2`)}, …, ${M(`${b} \\cdot ${b}^{${n}} = ${b}^{${n + 1}}`)}.`, `Mỗi số mũ tăng thêm 1.`]),
        S(M(`${b}S - S = ${b}^{${n + 1}} - ${c}`) + (h > 1 ? `, tức ${M(`${h}S = ${b}^{${n + 1}} - ${c}`)}` : ``) + `.`, `Trừ hai tổng: các số hạng giống nhau triệt tiêu; ${M(`${b}S - S = ${h}S`)}.`, `Đặt hai tổng thẳng hàng theo số mũ rồi trừ.`, [tu0 ? `Các số hạng ${M(`${b}, ${b}^2, \\dots, ${b}^{${n}}`)} có ở cả hai tổng → triệt tiêu.` : `Các số hạng ${M(`${b}^2, \\dots, ${b}^{${n}}`)} có ở cả hai tổng → triệt tiêu.`, `Còn ${M(`${b}^{${n + 1}}`)} (chỉ có trong ${b}S) và ${M(String(c))} (chỉ có trong S).`]),
        S(M(`${h > 1 ? h : ""}S + ${c} = ${b}^{${n + 1}}`) + ` nên ${M(`x = ${x}`)}.`, `Cùng cơ số (lớn hơn 1) thì số mũ bằng nhau.`, `Cộng ${c} vào hai vế rồi so sánh với ${M(`${b}^x`)}.`, [`${M(`${h > 1 ? h : ""}S + ${c} = ${b}^{${n + 1}} - ${c} + ${c} = ${b}^{${n + 1}}`)}.`, `${M(`${b}^x = ${b}^{${n + 1}}`)} nên ${M(`x = ${x}`)}.`], `Mẹo nhớ: tổng "${tu0 ? "1 + b + … + b^n" : "b + … + b^n"}" nhân (b − 1) rồi cộng ${tu0 ? "1" : "b"} luôn ra ${M("b^{n+1}")}.`)],
        `${M(`x = ${x}`)}.`) };
  });
  // 62 chữ số tận cùng của tổng / hiệu hai luỹ thừa
  add(10, "Bài 6. Luỹ thừa với số mũ tự nhiên", "Chữ số tận cùng của tổng các luỹ thừa", SGK + "Bài 6. Luỹ thừa với số mũ tự nhiên", r => {
    const td = u => [1, 2, 3, 4].map(k => Math.pow(u, k) % 10); const last = (b, n) => td(b % 10)[(n % 4 + 3) % 4];
    const a = P(r, [2, 3, 7, 8, 12, 13, 17, 18, 22, 27]), m = R(r, 100, 2100), b = P(r, [3, 4, 7, 9, 13, 14, 19, 23, 24, 29]), n = R(r, 100, 2100), cong = P(r, [1, 1, 0]);
    const la = last(a, m), lb = last(b, n); let ans; if (cong) ans = (la + lb) % 10; else { if (big(a, 0) && Math.log(a) * m <= Math.log(b) * n) return MAU[61].f(r); ans = (la - lb + 10) % 10; }
    const ex = `${a}^{${m}} ${cong ? "+" : "-"} ${b}^{${n}}`;
    return { t: "num", q: `Tìm chữ số tận cùng của số ${M(`A = ${ex}`)}.`, a: ans, gy: `Tìm riêng chữ số tận cùng của từng luỹ thừa (chu kì 4), rồi ${cong ? "cộng" : "trừ"}.`, c: { a, m, b, n, cong },
      lg: LG(`Chữ số tận cùng của ${cong ? "tổng" : "hiệu"} chỉ phụ thuộc chữ số tận cùng của từng số hạng.`, [
        S(`${M(`${a}^{${m}}`)} tận cùng ${la}.`, `Tận cùng của ${M(`${a % 10}^1, ${a % 10}^2, ${a % 10}^3, ${a % 10}^4`)} là ${td(a % 10).join(", ")} (lặp chu kì 4).`, `Chia số mũ ${m} cho 4.`, [`${M(`${m} = 4 \\cdot ${Math.floor(m / 4)} + ${m % 4}`)}.`, `Vị trí ${m % 4 || 4} trong chu kì → ${la}.`]),
        S(`${M(`${b}^{${n}}`)} tận cùng ${lb}.`, `Tận cùng của ${M(`${b % 10}^1, \\dots, ${b % 10}^4`)} là ${td(b % 10).join(", ")}.`, `Chia số mũ ${n} cho 4.`, [`${M(`${n} = 4 \\cdot ${Math.floor(n / 4)} + ${n % 4}`)}.`, `Vị trí ${n % 4 || 4} → ${lb}.`]),
        S(cong ? `${la} + ${lb} = ${la + lb}, tận cùng ${ans}.` : `Tận cùng của hiệu: ${la >= lb ? `${la} − ${lb}` : `${la + 10} − ${lb}`} = ${ans}.`, cong ? `Tận cùng của tổng = tận cùng của (tổng hai chữ số tận cùng).` : `Số bị trừ lớn hơn số trừ; nếu chữ số tận cùng nhỏ hơn thì mượn 10.`, cong ? `Cộng hai chữ số tận cùng.` : `${M(`${a}^{${m}} > ${b}^{${n}}`)} nên hiệu là số tự nhiên.`, [cong ? `${la} + ${lb} = ${la + lb} → ${ans}.` : `${la < lb ? `${la} < ${lb} nên mượn: ${la + 10} − ${lb} = ${ans}.` : `${la} − ${lb} = ${ans}.`}`])],
        `Chữ số tận cùng là ${ans}.`) };
  });
  // 63 so sánh luỹ thừa qua số trung gian
  add(10, "Bài 6. Luỹ thừa với số mũ tự nhiên", "So sánh luỹ thừa qua số trung gian", SGK + "Bài 6. Luỹ thừa với số mũ tự nhiên", r => {
    const p = P(r, [3, 4, 5, 6]), q = P(r, [3, 4, 5, 6]); const a = Math.pow(2, p) - 1, b = Math.pow(2, q) + 1; let m, n; do { m = R(r, 5, 40); n = R(r, 5, 40); } while (p * m > q * n || m === n);
    const A = `${a}^{${m}}`, B = `${b}^{${n}}`, ans = M(`${A} < ${B}`);
    const opts = [`${A} < ${B}`, `${A} > ${B}`, `${A} = ${B}`, `${A} = 2^{${p * m}}`].map(M);
    return { t: "mc", q: `So sánh ${M(A)} và ${M(B)}.`, a: ans, d: opts.filter(x => x !== ans), gy: `${a} gần ${Math.pow(2, p)} = ${M(`2^{${p}}`)}, ${b} gần ${Math.pow(2, q)} = ${M(`2^{${q}}`)}: so sánh qua luỹ thừa của 2.`, c: { a, m, b, n },
      lg: LG(`Hai cơ số và hai số mũ đều khác nhau: chọn số trung gian là luỹ thừa của 2.`, [
        S(M(`${A} < ${Math.pow(2, p)}^{${m}} = 2^{${p * m}}`), `Cùng số mũ: cơ số nhỏ hơn thì luỹ thừa nhỏ hơn; ${M("(a^m)^n = a^{mn}")}.`, `${a} < ${Math.pow(2, p)} = ${M(`2^{${p}}`)}.`, [`${M(`${a} < ${Math.pow(2, p)}`)} nên ${M(`${a}^{${m}} < ${Math.pow(2, p)}^{${m}}`)}.`, `${M(`${Math.pow(2, p)}^{${m}} = (2^{${p}})^{${m}} = 2^{${p * m}}`)}.`]),
        S(M(`2^{${q * n}} = ${Math.pow(2, q)}^{${n}} < ${B}`), `Như bước 1.`, `${Math.pow(2, q)} < ${b}.`, [`${M(`2^{${q * n}} = (2^{${q}})^{${n}} = ${Math.pow(2, q)}^{${n}}`)}.`, `${M(`${Math.pow(2, q)} < ${b}`)} nên ${M(`${Math.pow(2, q)}^{${n}} < ${b}^{${n}}`)}.`]),
        S(M(`2^{${p * m}} ${p * m < q * n ? "<" : "="} 2^{${q * n}}`) + `, nên ${M(`${A} < ${B}`)}.`, `Cùng cơ số 2: số mũ lớn hơn thì lớn hơn; tính chất bắc cầu ${M("a < b,\\ b \\le c")} thì ${M("a < c")}.`, `So sánh ${p * m} và ${q * n}, rồi nối các bất đẳng thức.`, [`${p * m} ${p * m < q * n ? "<" : "="} ${q * n}.`, `${M(`${A} < 2^{${p * m}} \\le 2^{${q * n}} < ${B}`)}.`], `Lỗi hay gặp: so sánh riêng cơ số (${a} > ${b} hay không) hoặc riêng số mũ.`)],
        `Chọn ${ans}.`) };
  });
  // 64 đánh số trang: biết số chữ số → số trang
  add(10, "Bài 2. Cách ghi số tự nhiên", "Đánh số trang sách", SGK + "Bài 2. Cách ghi số tự nhiên", r => {
    const n = R(r, 120, 2500); const D = n < 1000 ? 9 + 180 + 3 * (n - 99) : 9 + 180 + 2700 + 4 * (n - 999);
    const st = n < 1000 ? [S(`Trang 1 → 9: 9 chữ số; trang 10 → 99: 180 chữ số; tổng 189.`, `Số có k chữ số dùng k chữ số; từ 10 đến 99 có 90 số.`, `Đếm hai nhóm đầu.`, [`9 · 1 = 9.`, `90 · 2 = 180.`, `9 + 180 = 189 < ${NT(D)} nên sách có trang ba chữ số.`]),
      S(`Còn ${M(`${N(D)} - 189 = ${N(D - 189)}`)} chữ số cho các trang có ba chữ số: ${M(`${N(D - 189)} : 3 = ${n - 99}`)} trang.`, `Mỗi trang có ba chữ số dùng 3 chữ số.`, `Chia số chữ số còn lại cho 3.`, [`${M(`${N(D)} - 189 = ${N(D - 189)}`)}.`, `${M(`${N(D - 189)} : 3 = ${n - 99}`)} trang (từ trang 100).`]),
      S(`Số trang: ${M(`99 + ${n - 99} = ${n}`)}.`, `Trang cuối = 99 + số trang có ba chữ số.`, `Cộng.`, [`${M(`99 + ${n - 99} = ${n}`)}.`])]
      : [S(`Trang 1 → 999 dùng ${M("9 + 180 + 2\\,700 = 2\\,889")} chữ số.`, `Từ 100 đến 999 có 900 số, mỗi số 3 chữ số.`, `Đếm ba nhóm.`, [`9 + 180 = 189.`, `900 · 3 = 2 700.`, `189 + 2 700 = 2 889 < ${NT(D)}.`]),
      S(`Còn ${M(`${N(D)} - 2\\,889 = ${N(D - 2889)}`)} chữ số: ${M(`${N(D - 2889)} : 4 = ${n - 999}`)} trang có bốn chữ số.`, `Mỗi trang có bốn chữ số dùng 4 chữ số.`, `Chia cho 4.`, [`${M(`${N(D - 2889)} : 4 = ${n - 999}`)}.`]),
      S(`Số trang: ${M(`999 + ${n - 999} = ${N(n)}`)}.`, `Cộng.`, `Cộng.`, [`${NT(n)} trang.`])];
    return { t: "num", q: `Để đánh số trang một cuốn sách (bắt đầu từ trang 1) người ta dùng hết ${NT(D)} chữ số. Cuốn sách có bao nhiêu trang?`, a: n, gy: `Trừ dần số chữ số dùng cho các trang có 1, 2${n >= 1000 ? ", 3" : ""} chữ số.`, c: { D },
      lg: LG(`Tính số chữ số dùng cho từng nhóm trang (1 chữ số, 2 chữ số, …) rồi trừ dần.`, st, `Cuốn sách có ${NT(n)} trang.`) };
  });
  // 65 chữ số thứ k của dãy 123456789101112…
  add(10, "Bài 2. Cách ghi số tự nhiên", "Chữ số ở vị trí thứ k của dãy viết liền", SGK + "Bài 2. Cách ghi số tự nhiên", r => {
    const k = R(r, 12, 2880); let s = ""; for (let i = 1; s.length < k; i++) s += i; const ans = +s[k - 1];
    let st;
    if (k <= 189) { const p = k - 9, num = 10 + Math.floor((p - 1) / 2), pos = (p - 1) % 2;
      st = [S(`9 chữ số đầu là của các số 1 → 9; còn ${M(`${k} - 9 = ${p}`)} chữ số thuộc các số có hai chữ số.`, `Số có một chữ số dùng 1 chữ số.`, `Trừ 9.`, [`${k} − 9 = ${p}.`]),
        S(M(`${p} = 2 \\cdot ${Math.floor((p - 1) / 2)} + ${pos + 1}`) + `: là chữ số thứ ${pos + 1} của số ${num}.`, `Mỗi số có hai chữ số chiếm 2 vị trí; số thứ t (tính từ 10) là ${M("10 + t - 1")}.`, `Chia cho 2.`, [`Đã viết trọn ${Math.floor((p - 1) / 2)} số (10 → ${9 + Math.floor((p - 1) / 2)}).`, `Chữ số tiếp theo thuộc số ${num}, vị trí thứ ${pos + 1}: ${ans}.`])]; }
    else { const p = k - 189, num = 100 + Math.floor((p - 1) / 3), pos = (p - 1) % 3;
      st = [S(`Các số 1 → 99 dùng 189 chữ số; còn ${M(`${k} - 189 = ${p}`)} chữ số thuộc số có ba chữ số.`, `1 → 9: 9 chữ số; 10 → 99: 90 · 2 = 180 chữ số.`, `Trừ 189.`, [`9 + 180 = 189.`, `${k} − 189 = ${p}.`]),
        S(M(`${p} = 3 \\cdot ${Math.floor((p - 1) / 3)} + ${pos + 1}`) + `: là chữ số thứ ${pos + 1} của số ${num}.`, `Mỗi số có ba chữ số chiếm 3 vị trí; số thứ t (tính từ 100) là ${M("100 + t - 1")}.`, `Chia cho 3.`, [`Đã viết trọn ${Math.floor((p - 1) / 3)} số (100 → ${99 + Math.floor((p - 1) / 3)}).`, `Chữ số tiếp theo thuộc số ${num}, vị trí thứ ${pos + 1}: ${ans}.`])]; }
    return { t: "num", q: `Viết liên tiếp các số tự nhiên bắt đầu từ 1: 123456789101112131415… Chữ số ở vị trí thứ ${NT(k)} là chữ số nào?`, a: ans, gy: `Trừ dần số chữ số của nhóm số có 1 chữ số, 2 chữ số…`, c: { k },
      lg: LG(`Xác định chữ số đó thuộc số nào bằng cách đếm số chữ số theo từng nhóm.`, st, `Chữ số cần tìm là ${ans}.`) };
  });
  // 66 viết thêm chữ số vào bên trái → gấp k lần
  const L66 = []; for (const Lg of [2, 3]) for (let d = 1; d <= 9; d++) for (let k = 2; k < 200; k++) { const v = d * Math.pow(10, Lg); if (v % (k - 1) === 0) { const x = v / (k - 1); if (x >= Math.pow(10, Lg - 1) && x < Math.pow(10, Lg)) L66.push([Lg, d, k, x]); } }
  add(10, "Bài 2. Cách ghi số tự nhiên", "Cấu tạo số: viết thêm chữ số bên trái", SGK + "Bài 2. Cách ghi số tự nhiên", r => {
    const [Lg, d, k, x] = P(r, L66); const p = Math.pow(10, Lg);
    return { t: "num", q: `Tìm số tự nhiên có ${Lg === 2 ? "hai" : "ba"} chữ số, biết rằng nếu viết thêm chữ số ${d} vào bên trái số đó thì được số mới gấp ${k} lần số ban đầu.`, a: x, gy: `Viết thêm chữ số ${d} vào bên trái số có ${Lg} chữ số x thì được ${M(`${N(d * p)} + x`)}.`, c: { Lg, d, k },
      lg: LG(`Gọi số cần tìm là x. Chữ số ${d} viết bên trái đứng ở hàng ${Lg === 2 ? "trăm" : "nghìn"}, có giá trị ${NT(d * p)}.`, [
        S(`Số mới ${M(`= ${N(d * p)} + x`)}.`, `Cấu tạo số: ${Lg === 2 ? M(`\\overline{${d}ab} = ${d} \\cdot 100 + \\overline{ab}`) : M(`\\overline{${d}abc} = ${d} \\cdot 1000 + \\overline{abc}`)}.`, `Chữ số ${d} đứng ở hàng ${Lg === 2 ? "trăm" : "nghìn"}.`, [`Giá trị chữ số ${d}: ${d} · ${NT(p)} = ${NT(d * p)}.`]),
        S(M(`${N(d * p)} + x = ${k}x`) + `, nên ${M(`${k - 1}x = ${N(d * p)}`)}.`, `Số hạng chưa biết = tổng − số hạng kia: ${M(`${k}x - x = ${k - 1}x`)}.`, `Lập đẳng thức "số mới = ${k} lần số cũ" rồi bớt x ở hai vế.`, [`${M(`${k}x - x = ${k - 1}x`)}.`, `${M(`${k - 1}x = ${N(d * p)}`)}.`]),
        S(M(`x = ${N(d * p)} : ${k - 1} = ${x}`), `Thừa số chưa biết = tích : thừa số kia.`, `Chia.`, [`${M(`${N(d * p)} : ${k - 1} = ${x}`)}.`], `Kiểm tra lại: ${NT(d * p + x)} = ${k} · ${x}.`)],
        `Số cần tìm là ${x}.`) };
  });
  // 67 tìm x: (x+1)+(x+2)+…+(x+n) = S
  add(10, "Bài 4. Phép cộng và phép trừ số tự nhiên", "Tìm x trong tổng dãy số", G6 + "trường THCS Hoài Đức – Hà Nội (Bài 2.1)", r => {
    const n = R(r, 10, 100), step = P(r, [1, 2]), x = R(r, 1, 120); const tot = step === 1 ? n * (n + 1) / 2 : n * n; const S0 = n * x + tot; const lastk = step === 1 ? n : 2 * n - 1;
    const ex = step === 1 ? `(x + 1) + (x + 2) + (x + 3) + \\dots + (x + ${n}) = ${N(S0)}` : `(x + 1) + (x + 3) + (x + 5) + \\dots + (x + ${lastk}) = ${N(S0)}`;
    return { t: "num", q: `Tìm số tự nhiên x, biết: ${M(ex)}.`, a: x, gy: `Có ${n} ngoặc: tách thành ${n} số x cộng với tổng ${step === 1 ? `1 + 2 + … + ${n}` : `1 + 3 + … + ${lastk}`}.`, c: { n, step, S0 },
      lg: LG(`Nhóm các số x với nhau và các số còn lại với nhau (giao hoán, kết hợp).`, [
        S(`Có ${n} ngoặc, nên ${M(`${n}x + (${step === 1 ? `1 + 2 + \\dots + ${n}` : `1 + 3 + \\dots + ${lastk}`}) = ${N(S0)}`)}.`, `Số số hạng = (cuối − đầu) : khoảng cách + 1.`, `Đếm số ngoặc: ${M(`(${lastk} - 1) : ${step} + 1 = ${n}`)}.`, [`Mỗi ngoặc có một x: tổng các x là ${M(`${n}x`)}.`]),
        S(M(`${step === 1 ? `1 + 2 + \\dots + ${n}` : `1 + 3 + \\dots + ${lastk}`} = ${N(tot)}`), `Tổng dãy cách đều = (đầu + cuối) · số số hạng : 2.`, `Thay đầu 1, cuối ${lastk}, ${n} số hạng.`, [`${M(`(1 + ${lastk}) \\cdot ${n} : 2 = ${N(tot)}`)}.`]),
        S(M(`${n}x = ${N(S0)} - ${N(tot)} = ${N(n * x)}`) + `, ${M(`x = ${x}`)}.`, `Số hạng = tổng − số hạng kia; thừa số = tích : thừa số kia.`, `Tìm ${n}x rồi chia cho ${n}.`, [`${M(`${N(S0)} - ${N(tot)} = ${N(n * x)}`)}.`, `${M(`${N(n * x)} : ${n} = ${x}`)}.`])],
        `${M(`x = ${x}`)}.`) };
  });
  // 68 tìm x: p^x · (p^2)^(x+c) = p^k
  add(10, "Bài 6. Luỹ thừa với số mũ tự nhiên", "Tìm x bằng cách đưa về cùng cơ số", G6 + "trường THCS Lê Quý Đôn – Bắc Ninh (Câu 24)", r => {
    const p = P(r, [2, 3, 5]), t = P(r, [2, 3]), q = Math.pow(p, t), x = R(r, 1, 30), c = R(r, 1, 9), k = x + t * (x + c);
    const eq = `${p}^{x} \\cdot ${q}^{x + ${c}} = ${p}^{${k}}`;
    return { t: "num", q: `Tìm số tự nhiên x, biết: ${M(eq)}.`, a: x, gy: `Viết ${q} = ${M(`${p}^{${t}}`)}, rồi cộng các số mũ.`, c: { p, q, t, c, k },
      lg: LG(`Đưa vế trái về một luỹ thừa cơ số ${p}, so sánh số mũ hai vế.`, [
        S(M(`${q}^{x + ${c}} = (${p}^{${t}})^{x + ${c}} = ${p}^{${t}x + ${t * c}}`), `${M(`${q} = ${p}^{${t}}`)}; ${M("(a^m)^n = a^{m \\cdot n}")}; phân phối ${M(`${t}(x + ${c}) = ${t}x + ${t * c}`)}.`, `Thay ${q} bởi ${M(`${p}^{${t}}`)}.`, [`${M(`${q} = ${Array(t).fill(p).join(" \\cdot ")}`)}.`, `Số mũ: ${M(`${t} \\cdot (x + ${c}) = ${t}x + ${t * c}`)}.`]),
        S(M(`${p}^{x} \\cdot ${p}^{${t}x + ${t * c}} = ${p}^{${t + 1}x + ${t * c}}`), `${M("a^m \\cdot a^n = a^{m+n}")}.`, `Cộng số mũ: ${M(`x + ${t}x + ${t * c}`)}.`, [`${M(`x + ${t}x = ${t + 1}x`)}.`]),
        S(M(`${t + 1}x + ${t * c} = ${k}`) + `, ${M(`x = (${k} - ${t * c}) : ${t + 1} = ${x}`)}.`, `Cùng cơ số (lớn hơn 1) thì số mũ bằng nhau.`, `Giải tìm x.`, [`${M(`${t + 1}x = ${k} - ${t * c} = ${k - t * c}`)}.`, `${M(`x = ${k - t * c} : ${t + 1} = ${x}`)}.`])],
        `${M(`x = ${x}`)}.`) };
  });
  // 69 số chính phương trong một khoảng
  add(10, "Bài 6. Luỹ thừa với số mũ tự nhiên", "Đếm các bình phương trong một khoảng", SGK + "Bài 6. Luỹ thừa với số mũ tự nhiên", r => {
    const a = R(r, 10, 3000), b = a + R(r, 100, 9000), lp = P(r, [2, 3]); const ok = x => { const t = Math.round(Math.pow(x, 1 / lp)); return [t - 1, t, t + 1].some(u => u >= 0 && Math.pow(u, lp) === x); };
    let lo = 0; while (Math.pow(lo, lp) < a) lo++; if (Math.pow(lo, lp) > b) return MAU[68].f(r); let hi = lo; while (Math.pow(hi + 1, lp) <= b) hi++; const n = hi - lo + 1;
    return { t: "num", q: `Có bao nhiêu số tự nhiên trong đoạn từ ${NT(a)} đến ${NT(b)} viết được dưới dạng ${lp === 2 ? "bình phương" : "lập phương"} của một số tự nhiên (dạng ${M(lp === 2 ? "k^2" : "k^3")})?`, a: n,
      gy: `Tìm k nhỏ nhất và lớn nhất sao cho ${M(lp === 2 ? "k^2" : "k^3")} nằm trong đoạn.`, c: { a, b, lp },
      lg: LG(`${M(lp === 2 ? "k^2" : "k^3")} tăng khi k tăng, nên chỉ cần tìm k nhỏ nhất và k lớn nhất.`, [
        S(`k nhỏ nhất là ${lo}: ${M(`${lo - 1}^{${lp}} = ${N(Math.pow(lo - 1, lp))} < ${N(a)} \\le ${lo}^{${lp}} = ${N(Math.pow(lo, lp))}`)}.`, `${M(lp === 2 ? "k^2 = k \\cdot k" : "k^3 = k \\cdot k \\cdot k")}; k càng lớn thì luỹ thừa càng lớn.`, `Ước lượng rồi thử các số gần.`, [`${M(`${lo - 1}^{${lp}} = ${N(Math.pow(lo - 1, lp))}`)} (nhỏ hơn ${NT(a)}).`, `${M(`${lo}^{${lp}} = ${N(Math.pow(lo, lp))}`)} (không nhỏ hơn ${NT(a)}).`]),
        S(`k lớn nhất là ${hi}: ${M(`${hi}^{${lp}} = ${N(Math.pow(hi, lp))} \\le ${N(b)} < ${hi + 1}^{${lp}} = ${N(Math.pow(hi + 1, lp))}`)}.`, `Như trên.`, `Thử các số gần.`, [`${M(`${hi}^{${lp}} = ${N(Math.pow(hi, lp))}`)} ≤ ${NT(b)}.`, `${M(`${hi + 1}^{${lp}} = ${N(Math.pow(hi + 1, lp))}`)} > ${NT(b)}.`]),
        S(`Số giá trị k: ${M(`${hi} - ${lo} + 1 = ${n}`)}.`, `Số các số tự nhiên từ m đến n là ${M("n - m + 1")}.`, `Đếm.`, [`${n} số.`])],
        `Có ${n} số.`) };
  });
  // 70 số mũ n thoả a < k^n < b
  add(10, "Bài 6. Luỹ thừa với số mũ tự nhiên", "Tìm số mũ thoả mãn bất đẳng thức", G6 + "trường THCS Lê Quý Đôn – Bắc Ninh (Câu 24)", r => {
    const k = P(r, [2, 3, 4, 5, 6, 7]); const a = R(r, 2, 5000), b = a * R(r, 20, 4000) + R(r, 1, 999);
    const L = []; let v = 1; for (let n = 0; v <= b * k; n++) { if (v > a && v < b) L.push(n); v *= k; } if (!L.length) return MAU[69].f(r);
    return { t: "num", q: `Có bao nhiêu số tự nhiên n thoả mãn ${M(`${N(a)} < ${k}^{n} < ${N(b)}`)}?`, a: L.length, gy: `Liệt kê các luỹ thừa ${M(`${k}^0, ${k}^1, ${k}^2, \\dots`)} cho đến khi vượt ${NT(b)}.`, c: { k, a, b },
      lg: LG(`${M(`${k}^n`)} tăng khi n tăng; tìm n nhỏ nhất và lớn nhất thoả mãn.`, [
        S(`n nhỏ nhất là ${L[0]}: ${M(`${k}^{${L[0]}} = ${N(Math.pow(k, L[0]))}`)}.`, `${M(`${k}^{n+1} = ${k}^n \\cdot ${k}`)}: mỗi luỹ thừa gấp ${k} lần luỹ thừa trước.`, `Nhân liên tiếp với ${k} từ 1.`, [`${L[0] > 0 ? `${M(`${k}^{${L[0] - 1}} = ${N(Math.pow(k, L[0] - 1))}`)} chưa lớn hơn ${NT(a)}.` : `${M(`${k}^0 = 1`)} đã lớn hơn ${NT(a)}.`}`, `${M(`${k}^{${L[0]}} = ${N(Math.pow(k, L[0]))} > ${N(a)}`)}.`]),
        S(`n lớn nhất là ${L[L.length - 1]}: ${M(`${k}^{${L[L.length - 1]}} = ${N(Math.pow(k, L[L.length - 1]))} < ${N(b)} < ${k}^{${L[L.length - 1] + 1}}`)}.`, `Như trên.`, `Tiếp tục nhân.`, [`${M(`${k}^{${L[L.length - 1] + 1}} = ${N(Math.pow(k, L[L.length - 1] + 1))}`)} ≥ ${NT(b)}.`]),
        S(`Số giá trị: ${M(`${L[L.length - 1]} - ${L[0]} + 1 = ${L.length}`)}.`, `Số các số từ m đến n: ${M("n - m + 1")}.`, `Đếm.`, [`n ∈ {${L.join("; ")}}.`])],
        `Có ${L.length} số.`) };
  });
  // 71 vi khuẩn nhân đôi
  add(10, "Bài 6. Luỹ thừa với số mũ tự nhiên", "Bài toán thực tế về luỹ thừa (tăng trưởng)", SGK + "Bài 6. Luỹ thừa với số mũ tự nhiên", r => {
    const A = P(r, [1, 2, 3, 5, 10, 25, 50, 100]), g = P(r, [2, 3]), k = P(r, [10, 15, 20, 30, 40]), m = R(r, 3, g === 2 ? 14 : 9); const Nn = A * Math.pow(g, m); if (Nn > 9e7) return MAU[70].f(r);
    const t = k * m;
    return { t: "num", q: `Một loại vi khuẩn cứ sau ${k} phút thì mỗi con ${g === 2 ? "phân chia thành 2 con" : "phân chia thành 3 con"}. Ban đầu có ${A} con. Sau bao nhiêu phút thì có đúng ${NT(Nn)} con?`, a: t,
      gy: `Sau mỗi ${k} phút số vi khuẩn gấp ${g} lần: sau m lần là ${M(`${A} \\cdot ${g}^m`)}.`, c: { A, g, k, Nn },
      lg: LG(`Số vi khuẩn sau m lần phân chia là ${M(`${A} \\cdot ${g}^m`)}; tìm m rồi nhân với ${k} phút.`, [
        S(M(`${A} \\cdot ${g}^{m} = ${N(Nn)}`) + `, nên ${M(`${g}^{m} = ${N(Nn / A)}`)}.`, `Mỗi lần gấp ${g}: sau m lần gấp ${M(`${g} \\cdot ${g} \\cdots ${g} = ${g}^m`)} lần.`, `Lập đẳng thức rồi chia cho ${A}.`, [`${M(`${N(Nn)} : ${A} = ${N(Nn / A)}`)}.`]),
        S(M(`${N(Nn / A)} = ${g}^{${m}}`) + `, ${M(`m = ${m}`)}.`, `Cùng cơ số thì số mũ bằng nhau.`, `Viết ${NT(Nn / A)} thành luỹ thừa của ${g}.`, [`Chia liên tiếp cho ${g}: được ${m} lần thì bằng 1.`]),
        S(`Thời gian: ${M(`${m} \\cdot ${k} = ${t}`)} phút.`, `Thời gian = số lần × thời gian mỗi lần.`, `Nhân.`, [`${M(`${m} \\cdot ${k} = ${t}`)}.`])],
        `Sau ${t} phút.`) };
  });
  // 72 vé giảm giá từ vé thứ n
  add(10, "Bài 7. Thứ tự thực hiện các phép tính", "Bài toán thực tế tính tiền có ưu đãi", G6 + "trường THCS Phú Diễn – Hà Nội (Bài 3)", r => {
    const g1 = R(r, 25, 120), g2 = g1 - R(r, 5, Math.floor(g1 / 2)), m = P(r, [5, 10, 15, 20]), Nn = R(r, m + 3, m + 70); const T = m * g1 + (Nn - m) * g2; if (T > 9999) return MAU[71].f(r);
    return { t: "num", q: `Giá vé vào khu vui chơi là ${g1} nghìn đồng một vé. Nếu mua nhiều, từ vé thứ ${m + 1} trở đi mỗi vé chỉ còn ${g2} nghìn đồng. Lớp 6A mua ${Nn} vé. Lớp phải trả bao nhiêu nghìn đồng?`, a: T,
      gy: `${m} vé đầu giá ${g1}, các vé còn lại giá ${g2}.`, c: { g1, g2, m, Nn },
      lg: LG(`Chia số vé thành hai nhóm theo giá.`, [
        S(`${m} vé đầu: ${M(`${m} \\cdot ${g1} = ${m * g1}`)} nghìn đồng.`, `Thành tiền = số lượng × đơn giá.`, `Vé thứ 1 đến thứ ${m} giá ${g1}.`, [`${M(`${m} \\cdot ${g1} = ${m * g1}`)}.`]),
        S(`Còn ${M(`${Nn} - ${m} = ${Nn - m}`)} vé: ${M(`${Nn - m} \\cdot ${g2} = ${(Nn - m) * g2}`)} nghìn đồng.`, `Như trên.`, `Từ vé thứ ${m + 1} đến vé thứ ${Nn}: có ${Nn} − ${m} = ${Nn - m} vé.`, [`${M(`${Nn - m} \\cdot ${g2} = ${(Nn - m) * g2}`)}.`], `Lỗi hay gặp: tính ${Nn - m - 1} vé (từ ${m + 1} đến ${Nn} có ${Nn - m} vé).`),
        S(`Tổng: ${M(`${m * g1} + ${(Nn - m) * g2} = ${T}`)}.`, `Cộng hai phần.`, `Cộng.`, [`${T} nghìn đồng.`])],
        `Lớp phải trả ${T} nghìn đồng.`) };
  });
  // 73 dãy hình que diêm (có hình)
  add(10, "Bài 4. Phép cộng và phép trừ số tự nhiên", "Quy luật dãy hình", G6 + "trường THCS Quế Võ – Bắc Ninh (Câu 24b)", r => {
    const kind = P(r, ["vuong", "tamgiac"]); const a1 = kind === "vuong" ? 4 : 3, d = kind === "vuong" ? 3 : 2; const hoi = P(r, ["que", "hinh"]);
    const n = R(r, 15, 400), Q = a1 + (n - 1) * d;
    const fig = (() => { const u = 20; let b = ""; let x0 = 10; for (let h = 1; h <= 3; h++) { const w = kind === "vuong" ? h * u : (h + 1) * u / 2; for (let i = 0; i < h; i++) { if (kind === "vuong") b += `<rect x="${x0 + i * u}" y="20" width="${u}" height="${u}" fill="#22D1FD" fill-opacity=".35" stroke="#0b1f5c" stroke-width="2"/>`; else { const px = x0 + i * u / 2, up = i % 2 === 0; b += up ? `<polygon points="${px},${45} ${px + u},${45} ${px + u / 2},${45 - u * .87}" fill="#22D1FD" fill-opacity=".35" stroke="#0b1f5c" stroke-width="2"/>` : ""; } }
      if (kind === "tamgiac") { /* hàng tam giác xen kẽ: vẽ cạnh trên */ for (let i = 1; i < h; i += 2) { const px = x0 + i * u / 2; b += `<polygon points="${px},${45 - u * .87} ${px + u},${45 - u * .87} ${px + u / 2},45" fill="#22D1FD" fill-opacity=".2" stroke="#0b1f5c" stroke-width="2"/>`; } }
      b += `<text x="${x0 + w / 2}" y="68" text-anchor="middle" fill="#0b1f5c">Hình ${h}</text>`; x0 += w + 28; } return SV(x0, 78, b); })();
    const ten = kind === "vuong" ? "hình vuông xếp thành một hàng" : "tam giác xếp xen kẽ thành một dải";
    const q = hoi === "que" ? `Người ta dùng que diêm xếp các ${ten} như hình (Hình 1 có 1 ô, Hình 2 có 2 ô, …; hai ô cạnh nhau dùng chung một que). Hình thứ ${n} cần bao nhiêu que diêm?` : `Người ta dùng que diêm xếp các ${ten} như hình (Hình 1 có 1 ô, Hình 2 có 2 ô, …; hai ô cạnh nhau dùng chung một que). Hình nào cần đúng ${NT(Q)} que diêm? (Trả lời số thứ tự của hình.)`;
    return { t: "num", q, fig, a: hoi === "que" ? Q : n, gy: `Hình 1 cần ${a1} que, mỗi hình sau cần thêm ${d} que.`, c: { kind, hoi, n, Q },
      lg: LG(`Đếm que ở vài hình đầu để thấy quy luật: mỗi ô mới thêm ${d} que.`, [
        S(`Hình 1: ${a1} que; Hình 2: ${a1 + d} que; Hình 3: ${a1 + 2 * d} que.`, `Quan sát hình: ô mới dùng chung 1 que với ô trước nên chỉ thêm ${d} que.`, `Đếm trên hình.`, [`Hình 1: ${a1} que.`, `Thêm một ô: +${d} que.`]),
        S(`Hình thứ n cần ${M(`${a1} + ${d} \\cdot (n - 1)`)} que.`, `Dãy cách đều: số hạng thứ n = số đầu + khoảng cách × (n − 1).`, `Từ Hình 1 đến Hình n thêm (n − 1) lần, mỗi lần ${d} que.`, [`Số que = ${a1} + ${d}(n − 1).`]),
        S(hoi === "que" ? M(`${a1} + ${d} \\cdot ${n - 1} = ${N(Q)}`) : M(`${a1} + ${d}(n - 1) = ${N(Q)}`) + `, ${M(`n - 1 = ${n - 1}`)}, ${M(`n = ${n}`)}.`, hoi === "que" ? `Thay n.` : `Số hạng = tổng − số hạng kia; thừa số = tích : thừa số kia.`, hoi === "que" ? `Thay ${M(`n = ${n}`)}.` : `Giải tìm n.`,
          hoi === "que" ? [`${M(`${d} \\cdot ${n - 1} = ${d * (n - 1)}`)}.`, `${M(`${a1} + ${d * (n - 1)} = ${N(Q)}`)}.`] : [`${M(`${d}(n - 1) = ${N(Q)} - ${a1} = ${N(Q - a1)}`)}.`, `${M(`n - 1 = ${N(Q - a1)} : ${d} = ${n - 1}`)}.`, `${M(`n = ${n}`)}.`])],
        hoi === "que" ? `Hình thứ ${n} cần ${NT(Q)} que diêm.` : `Đó là Hình ${n}.`) };
  });
  // 74 số nhỏ nhất có các chữ số khác nhau và tích các chữ số bằng p (có thể quy định số chữ số)
  const L74 = { 0: {}, 3: {}, 4: {} }; for (let x = 1; x <= 9999; x++) { const s = String(x); if (s.includes("0") || new Set(s).size < s.length) continue; const p = s.split("").reduce((a, c) => a * c, 1); if (!(p in L74[0])) L74[0][p] = x; if (s.length >= 3 && !(p in L74[s.length])) L74[s.length][p] = x; }
  const K74 = []; for (const Lg of [0, 3, 4]) Object.keys(L74[Lg]).map(Number).filter(p => p >= 12 && String(L74[Lg][p]).length >= 2 && (Lg === 0 || L74[0][p] !== L74[Lg][p])).forEach(p => K74.push([Lg, p]));
  add(10, "Bài 2. Cách ghi số tự nhiên", "Số nhỏ nhất có tích các chữ số cho trước", SGK + "Bài 2. Cách ghi số tự nhiên", r => {
    const [Lg, p] = P(r, K74), x = L74[Lg][p], dg = String(x).split("");
    const dk = Lg ? ` có ${Lg === 3 ? "ba" : "bốn"} chữ số khác nhau` : ` có các chữ số khác nhau`;
    return { t: "num", q: `Tìm số tự nhiên nhỏ nhất${dk} mà tích các chữ số của nó bằng ${p}.`, a: x, gy: Lg ? `Chữ số 1 không làm thay đổi tích; đặt chữ số nhỏ ở hàng cao.` : `Ít chữ số nhất là tốt nhất; với cùng số chữ số, chữ số nhỏ đặt ở hàng cao.`, c: { p, Lg },
      lg: LG(Lg ? `Số có ${Lg} chữ số: muốn nhỏ nhất thì chữ số hàng cao nhất phải nhỏ nhất có thể (ưu tiên chữ số 1), các chữ số khác nhau.` : `Số có ít chữ số hơn thì nhỏ hơn; nên tìm cách viết ${p} thành tích ít thừa số (mỗi thừa số từ 1 đến 9, khác nhau) nhất.`, [
        S(`${p} = ${dg.join(" · ")}.`, `Mỗi chữ số không vượt quá 9; các chữ số phải khác nhau; chữ số 0 làm tích bằng 0 nên không dùng.`, Lg ? `Tìm các bộ ${Lg} chữ số khác nhau có tích ${p}; chọn bộ cho số nhỏ nhất.` : `Thử viết ${p} thành tích ${dg.length - 1} chữ số khác nhau: không được.`, Lg ? [`Bộ chữ số chọn được: ${dg.slice().sort().join(", ")} (tích ${p}).`, `Bộ này có chữ số nhỏ nhất ở hàng cao nhất so với các bộ khác.`] : [`Cách viết với ${dg.length} chữ số: ${dg.join(" · ")} = ${p}.`, dg.length > 2 ? `Với ${dg.length - 1} chữ số khác nhau (≤ 9) không có cách nào cho tích ${p}.` : `Một chữ số không thể có giá trị ${p} (lớn hơn 9).`]),
        S(`Xếp các chữ số tăng dần: ${x}.`, `So sánh số cùng số chữ số: so từ hàng cao nhất.`, `Chữ số nhỏ đặt ở hàng cao.`, [`${dg.join(" < ")}.`, `Số nhỏ nhất: ${x}.`], `Kiểm tra lại: ${dg.join(" · ")} = ${p}, các chữ số khác nhau.`)],
        `Số cần tìm là ${x}.`) };
  });
  // 75 kéo thả: tăng số bị chia
  add(10, "Bài 5. Phép nhân và phép chia số tự nhiên", "Phép chia có dư khi thay đổi số bị chia", SGK + "Bài 5. Phép nhân và phép chia số tự nhiên", r => {
    const b = R(r, 7, 40), q = R(r, 10, 200), rr = R(r, 1, b - 1), k = R(r, b + 1, 6 * b); const a = b * q + rr, a2 = a + k, q2 = Math.floor(a2 / b), r2 = a2 % b;
    if (q2 === r2 || [q2, r2].includes(q) ) return MAU[74].f(r);
    const ex = uniq("", [q2 + 1, q2 - 1, (rr + k) % 1000, q + Math.floor(k / b), r2 + 1].map(String)).filter(x => x !== String(q2) && x !== String(r2) && +x >= 0).slice(0, 3);
    return { t: "fill", q: `Số a chia cho ${b} được thương ${q} và dư ${rr}. Nếu tăng a thêm ${k} đơn vị thì số mới chia cho ${b} được thương [[1]] và dư [[2]].`, slots: [String(q2), String(r2)], extra: ex,
      gy: `Tách ${k} = ${b} · ${Math.floor(k / b)} + ${k % b} rồi cộng vào số dư ${rr}.`, c: { b, q, rr, k },
      lg: LG(`Không cần tính a: viết ${M(`a = ${b} \\cdot ${q} + ${rr}`)} rồi cộng thêm ${k}.`, [
        S(M(`a + ${k} = ${b} \\cdot ${q} + ${rr} + ${k} = ${b} \\cdot ${q} + ${rr + k}`), `${M("a = b \\cdot q + r")}; cộng các số hạng.`, `Gom ${rr} + ${k}.`, [`${M(`${rr} + ${k} = ${rr + k}`)}.`]),
        S(M(`${rr + k} = ${b} \\cdot ${Math.floor((rr + k) / b)} + ${(rr + k) % b}`), `Số dư phải nhỏ hơn số chia ${b}.`, `${rr + k} ≥ ${b} nên chia tiếp cho ${b}.`, [`${M(`${rr + k} : ${b}`)} được ${Math.floor((rr + k) / b)} dư ${(rr + k) % b}.`]),
        S(M(`a + ${k} = ${b} \\cdot (${q} + ${Math.floor((rr + k) / b)}) + ${r2} = ${b} \\cdot ${q2} + ${r2}`), `Phân phối: ${M(`${b} \\cdot ${q} + ${b} \\cdot ${Math.floor((rr + k) / b)} = ${b} \\cdot (${q} + ${Math.floor((rr + k) / b)})`)}.`, `Gộp lại.`, [`Thương mới ${q2}, số dư mới ${r2} (${r2} < ${b}).`], `Kiểm tra lại: a = ${a}, a + ${k} = ${a2} = ${b} · ${q2} + ${r2}.`)],
        `Thương ${q2}, dư ${r2}.`) };
  });
  // 76 tổng các số có ba chữ số khác nhau lập từ ba chữ số
  add(10, "Bài 2. Cách ghi số tự nhiên", "Tổng các số lập được từ các chữ số cho trước", G6 + "trường TH&THCS Hòa Cường – Đà Nẵng (Bài 1c)", r => {
    const z = P(r, [0, 0, 1]); let dg; if (z) dg = [0, ...SH(r, [1, 2, 3, 4, 5, 6, 7, 8, 9]).slice(0, 2)]; else dg = SH(r, [1, 2, 3, 4, 5, 6, 7, 8, 9]).slice(0, 3); dg.sort((a, b) => a - b);
    const L = []; for (let x = 100; x <= 999; x++) { const s = String(x).split("").map(Number); if (new Set(s).size === 3 && s.every(c => dg.includes(c))) L.push(x); } const T = L.reduce((s, x) => s + x, 0);
    const sd = dg.reduce((s, x) => s + x, 0);
    const st = !z ? [S(`Lập được 6 số; mỗi chữ số đứng ở mỗi hàng đúng 2 lần.`, `Ba chữ số khác nhau (khác 0) xếp vào ba hàng: 3 · 2 · 1 = 6 cách.`, `Liệt kê: ${L.join(", ")}.`, [`Mỗi chữ số đứng ở hàng trăm 2 lần, hàng chục 2 lần, hàng đơn vị 2 lần.`]),
      S(M(`T = 2 \\cdot (${dg.join(" + ")}) \\cdot (100 + 10 + 1) = 2 \\cdot ${sd} \\cdot 111 = ${T}`), `Cấu tạo số ${M("\\overline{abc} = 100a + 10b + c")}; phân phối.`, `Cộng theo từng hàng.`, [`Hàng trăm: ${M(`2 \\cdot ${sd} \\cdot 100 = ${200 * sd}`)}.`, `Hàng chục: ${M(`2 \\cdot ${sd} \\cdot 10 = ${20 * sd}`)}.`, `Hàng đơn vị: ${M(`2 \\cdot ${sd} = ${2 * sd}`)}.`, `Tổng ${M(`${200 * sd} + ${20 * sd} + ${2 * sd} = ${T}`)}.`])]
      : [S(`Lập được 4 số: ${L.join(", ")}.`, `Hàng trăm khác 0: có 2 cách chọn, rồi 2 cách cho hàng chục, 1 cách cho hàng đơn vị.`, `Liệt kê.`, [`Hàng trăm ${dg[1]}: ${L.filter(x => Math.floor(x / 100) === dg[1]).join(", ")}.`, `Hàng trăm ${dg[2]}: ${L.filter(x => Math.floor(x / 100) === dg[2]).join(", ")}.`]),
      S(M(`T = ${L.join(" + ")} = ${T}`), `Cộng các số tự nhiên (có thể ghép cặp cho nhanh).`, `Cộng.`, [`${M(`${L[0]} + ${L[3]} = ${L[0] + L[3]}`)}; ${M(`${L[1]} + ${L[2]} = ${L[1] + L[2]}`)}.`, `Tổng ${T}.`], `Lỗi hay gặp: dùng công thức 222 × tổng chữ số khi có chữ số 0 (sai vì 0 không đứng ở hàng trăm).`)];
    return { t: "num", q: `Tính tổng tất cả các số tự nhiên có ba chữ số khác nhau được lập từ ba chữ số ${dg.join("; ")}.`, a: T, gy: z ? `Có chữ số 0 nên không đặt 0 ở hàng trăm; liệt kê rồi cộng.` : `Mỗi chữ số xuất hiện ở mỗi hàng đúng 2 lần.`, c: { dg },
      lg: LG(`Lập đủ các số, rồi cộng theo từng hàng để tính nhanh.`, st, `Tổng bằng ${T}.`) };
  });
  // 77 bài toán gà – chó (giả thiết tạm)
  add(10, "Bài 5. Phép nhân và phép chia số tự nhiên", "Bài toán giả thiết tạm", SGK + "Bài 5. Phép nhân và phép chia số tự nhiên", r => {
    const C = P(r, [["gà", "chó", 2, 4, "chân"], ["xe đạp", "ô tô", 2, 4, "bánh xe"], ["ghế 3 chân", "ghế 4 chân", 3, 4, "chân ghế"], ["thuyền 2 người", "thuyền 5 người", 2, 5, "chỗ ngồi"]]);
    const y = R(r, 3, 80), x = R(r, 3, 80), T = x + y, Lg = C[2] * x + C[3] * y, hoi = P(r, [0, 1]);
    return { t: "num", q: `Có tất cả ${T} ${C[0]} và ${C[1]}, tổng số ${C[4]} là ${Lg}. Hỏi có bao nhiêu ${hoi ? C[1] : C[0]}?`, a: hoi ? y : x, gy: `Giả sử tất cả đều là ${C[0]}, tính số ${C[4]} còn thiếu so với ${Lg}.`, c: { T, Lg, u: C[2], v: C[3], hoi },
      lg: LG(`Giả thiết tạm: coi tất cả là ${C[0]} (${C[2]} ${C[4]} mỗi cái), phần ${C[4]} thiếu là do mỗi ${C[1]} có thêm ${C[3] - C[2]} ${C[4]}.`, [
        S(`Nếu tất cả là ${C[0]}: ${M(`${T} \\cdot ${C[2]} = ${T * C[2]}`)} ${C[4]}.`, `Phép nhân: số lượng × số ${C[4]} mỗi cái.`, `Nhân.`, [`${M(`${T} \\cdot ${C[2]} = ${T * C[2]}`)}.`]),
        S(`Thiếu ${M(`${Lg} - ${T * C[2]} = ${Lg - T * C[2]}`)} ${C[4]}.`, `Phép trừ.`, `So với thực tế.`, [`${M(`${Lg} - ${T * C[2]} = ${Lg - T * C[2]}`)}.`]),
        S(`Số ${C[1]}: ${M(`${Lg - T * C[2]} : ${C[3] - C[2]} = ${y}`)}${hoi ? "" : `; số ${C[0]}: ${M(`${T} - ${y} = ${x}`)}`}.`, `Mỗi ${C[1]} hơn mỗi ${C[0]} ${M(`${C[3]} - ${C[2]} = ${C[3] - C[2]}`)} ${C[4]}.`, `Chia phần thiếu cho phần hơn mỗi cái.`, [`${M(`${Lg - T * C[2]} : ${C[3] - C[2]} = ${y}`)}.`, hoi ? `Kiểm tra: ${x} · ${C[2]} + ${y} · ${C[3]} = ${Lg}.` : `${M(`${T} - ${y} = ${x}`)}.`])],
        `Có ${hoi ? y : x} ${hoi ? C[1] : C[0]}.`) };
  });
  // 78 tích có một thừa số bằng 0
  add(10, "Bài 7. Thứ tự thực hiện các phép tính", "Tính nhanh tích có thừa số bằng 0", SGK + "Bài 7. Thứ tự thực hiện các phép tính", r => {
    const k = R(r, 4, 15), Nn = k * k, m = R(r, k + 1, k + 25), loai = P(r, [2, 3]); const NV = loai === 2 ? Nn : k * k * k;
    const ex = `(${N(NV)} - 1^{${loai}}) \\cdot (${N(NV)} - 2^{${loai}}) \\cdot (${N(NV)} - 3^{${loai}}) \\cdots (${N(NV)} - ${m}^{${loai}})`;
    return { t: "num", q: `Tính giá trị của tích ${M(`A = ${ex}`)} (tích có ${m} thừa số, các thừa số đều là số tự nhiên đến thừa số chứa ${M(`${k}^{${loai}}`)}).`, a: 0, gy: `Tìm thừa số có ${M(`${N(NV)} - n^{${loai}} = 0`)}.`, c: { k, loai, m },
      lg: LG(`Một tích có một thừa số bằng 0 thì bằng 0.`, [
        S(M(`${N(NV)} = ${k}^{${loai}}`), `${M(`${k}^{${loai}} = ${Array(loai).fill(k).join(" \\cdot ")}`)}.`, `Tính.`, [`${M(`${Array(loai).fill(k).join(" \\cdot ")} = ${N(NV)}`)}.`]),
        S(`Thừa số thứ ${k} là ${M(`${N(NV)} - ${k}^{${loai}} = 0`)}.`, `Thừa số thứ n là ${M(`${N(NV)} - n^{${loai}}`)}.`, `Thay n = ${k} (vì ${k} ≤ ${m} nên thừa số này có trong tích).`, [`${M(`${N(NV)} - ${N(NV)} = 0`)}.`]),
        S(`A = 0.`, `${M("a \\cdot 0 = 0")}.`, `Tích có thừa số 0.`, [`A = 0.`], `Lỗi hay gặp: cố tính từng thừa số – không cần.`)],
        `A = 0.`) };
  });
  // 79 tổng các số lẻ liên tiếp là một bình phương
  add(10, "Bài 6. Luỹ thừa với số mũ tự nhiên", "Tổng các số lẻ liên tiếp", SGK + "Bài 6. Luỹ thừa với số mũ tự nhiên", r => {
    const n = R(r, 12, 600), ans = M(`${n}^{2}`); const d = [M(`${2 * n - 1}^{2}`), M(`${n + 1}^{2}`), M(`2^{${n}}`), M(`${2 * n}^{2}`), M(`${n - 1}^{2}`)];
    return { t: "mc", q: `Viết tổng ${M(`1 + 3 + 5 + \\dots + ${N(2 * n - 1)}`)} dưới dạng một luỹ thừa.`, a: ans, d: D3(ans, d), gy: `Đếm số số hạng, rồi dùng công thức tổng dãy cách đều.`, c: { n },
      lg: LG(`Tính tổng bằng công thức dãy cách đều; kết quả là một số chính phương.`, [
        S(`Số số hạng: ${M(`(${N(2 * n - 1)} - 1) : 2 + 1 = ${n}`)}.`, `Số số hạng = (cuối − đầu) : khoảng cách + 1.`, `Khoảng cách 2.`, [`${M(`${N(2 * n - 2)} : 2 = ${n - 1}`)}; cộng 1 được ${n}.`]),
        S(`Tổng ${M(`= (1 + ${N(2 * n - 1)}) \\cdot ${n} : 2 = ${N(2 * n)} \\cdot ${n} : 2 = ${n} \\cdot ${n}`)}.`, `Tổng = (đầu + cuối) · số số hạng : 2.`, `Thay số.`, [`${M(`1 + ${N(2 * n - 1)} = ${N(2 * n)}`)}.`, `${M(`${N(2 * n)} : 2 = ${n}`)}, nên tổng ${M(`= ${n} \\cdot ${n}`)}.`]),
        S(M(`${n} \\cdot ${n} = ${n}^{2}`), `${M("a \\cdot a = a^2")}.`, `Viết dưới dạng luỹ thừa.`, [`${M(`${n}^2`)}.`], `Mẹo nhớ: tổng n số lẻ đầu tiên bằng ${M("n^2")}.`)],
        `Chọn ${ans}.`) };
  });
  // 80 tìm n biết n + S(n) = N
  add(10, "Bài 2. Cách ghi số tự nhiên", "Tìm số khi biết tổng của số và tổng các chữ số", SGK + "Bài 2. Cách ghi số tự nhiên", r => {
    let n, T, sols; let g = 0; do { n = R(r, 100, 9800); T = n + ds(n); sols = []; for (let m = Math.max(1, T - 40); m < T; m++) if (m + ds(m) === T) sols.push(m); g++; } while (sols.length !== 1 && g < 50);
    if (sols.length !== 1) return MAU[79].f(r);
    return { t: "num", q: `Tìm số tự nhiên n, biết n cộng với tổng các chữ số của n bằng ${NT(T)}.`, a: n, gy: `Tổng các chữ số của số có tối đa 4 chữ số không vượt quá 36, nên n chỉ có thể từ ${T - 36} đến ${T - 1}.`, c: { T },
      lg: LG(`Giới hạn khoảng chứa n bằng tổng chữ số lớn nhất có thể, rồi thử có hệ thống.`, [
        S(`n nằm trong khoảng từ ${NT(T - 36)} đến ${NT(T - 1)}.`, `Mỗi chữ số không vượt quá 9; số có 4 chữ số có tổng chữ số không quá ${M("4 \\cdot 9 = 36")}.`, `Từ ${M(`n + S(n) = ${N(T)}`)} và ${M("1 \\le S(n) \\le 36")}.`, [`${M(`n = ${N(T)} - S(n)`)}, nên ${M(`${N(T - 36)} \\le n \\le ${N(T - 1)}`)}.`]),
        S(`Thử: chỉ có ${M(`n = ${N(n)}`)} thoả mãn.`, `Cấu tạo số và tổng các chữ số.`, `Viết n theo các chữ số, so sánh chữ số tận cùng và hàng chục để thu hẹp.`, [`${NT(n)} + (${String(n).split("").join(" + ")}) = ${NT(n)} + ${ds(n)} = ${NT(T)}.`, `Các số khác trong khoảng đều cho kết quả khác ${NT(T)}.`])],
        `${M(`n = ${N(n)}`)}.`) };
  });
  // 81 tìm x: x(x + 1) = N
  add(10, "Bài 5. Phép nhân và phép chia số tự nhiên", "Tích hai số tự nhiên liên tiếp", SGK + "Bài 5. Phép nhân và phép chia số tự nhiên", r => {
    const x = R(r, 8, 300), k = P(r, [1, 2]); const V = x * (x + k);
    return { t: "num", q: `Tìm số tự nhiên x, biết: ${M(`x \\cdot (x + ${k}) = ${N(V)}`)}.`, a: x, gy: `x và x + ${k} là hai số ${k === 1 ? "liên tiếp" : "hơn kém nhau 2"}; tìm số có bình phương gần ${NT(V)} rồi thử.`, c: { k, V },
      lg: LG(`Vế trái tăng khi x tăng, nên ước lượng x bằng số có bình phương gần ${NT(V)} rồi thử.`, [
        S(M(`${x}^{2} = ${N(x * x)} \\le ${N(V)} < ${x + 1}^{2} = ${N((x + 1) * (x + 1))}`) + `${k === 2 ? "" : ""}.`, `${M("x^2 = x \\cdot x")}; x càng lớn thì ${M("x(x + " + k + ")")} càng lớn.`, `x nhỏ hơn x + ${k} nên ${M(`x \\cdot x < ${N(V)}`)}; tìm số có bình phương gần ${NT(V)}.`, [`${M(`${x}^2 = ${N(x * x)}`)}.`, `${M(`${x + 1}^2 = ${N((x + 1) * (x + 1))}`)}.`]),
        S(`Thử ${M(`x = ${x}`)}: ${M(`${x} \\cdot ${x + k} = ${N(V)}`)} (đúng).`, `Phép nhân số tự nhiên.`, `Thử giá trị.`, [`${M(`${x} \\cdot ${x + k} = ${N(V)}`)}.`, `Với x = ${x - 1}: ${M(`${x - 1} \\cdot ${x - 1 + k} = ${N((x - 1) * (x - 1 + k))}`)} < ${NT(V)}; với x = ${x + 1}: ${M(`${x + 1} \\cdot ${x + 1 + k} = ${N((x + 1) * (x + 1 + k))}`)} > ${NT(V)}.`])],
        `${M(`x = ${x}`)}.`) };
  });
  // 82 số có ba chữ số chứa ít nhất một chữ số d
  add(10, "Bài 2. Cách ghi số tự nhiên", "Đếm số có ít nhất một chữ số cho trước", SGK + "Bài 2. Cách ghi số tự nhiên", r => {
    const d = R(r, 0, 9), lo = P(r, [100, 100, R(r, 1, 8) * 100]), hi = P(r, [999, R(r, lo / 100 + 1, 9) * 100 - 1]); const has = x => String(x).includes(String(d));
    const tot = hi - lo + 1, khong = cnt(lo, hi, x => !has(x)), n = tot - khong;
    return { t: "num", q: `Có bao nhiêu số tự nhiên từ ${lo} đến ${hi} có ít nhất một chữ số ${d}?`, a: n, gy: `Đếm các số KHÔNG có chữ số ${d} rồi lấy tổng số trừ đi.`, c: { d, lo, hi },
      lg: LG(`Đếm phần bù: số có ít nhất một chữ số ${d} = tất cả − số không có chữ số ${d}.`, [
        S(`Từ ${lo} đến ${hi} có ${M(`${hi} - ${lo} + 1 = ${tot}`)} số.`, `Số các số tự nhiên từ m đến n là ${M("n - m + 1")}.`, `Đếm.`, [`${M(`${hi} - ${lo} + 1 = ${tot}`)}.`]),
        S(`Số không có chữ số ${d}: ${khong}.`, `Đếm theo từng hàng: mỗi hàng chọn chữ số khác ${d}.`, `Hàng trăm chọn trong các chữ số từ ${lo / 100} đến ${Math.floor(hi / 100)} khác ${d}; hàng chục, đơn vị chọn trong 10 chữ số trừ ${d} (9 cách).`, [`Số chữ số hàng trăm hợp lệ: ${[...Array(Math.floor(hi / 100) - lo / 100 + 1).keys()].map(i => i + lo / 100).filter(h => h !== d).length}.`, `Mỗi hàng chục, đơn vị: 9 cách.`, `Số không chứa ${d}: ${[...Array(Math.floor(hi / 100) - lo / 100 + 1).keys()].map(i => i + lo / 100).filter(h => h !== d).length} · 9 · 9 = ${khong}.`]),
        S(M(`${tot} - ${khong} = ${n}`), `Phép trừ.`, `Lấy tất cả trừ phần không chứa ${d}.`, [`${n} số.`], `Lỗi hay gặp: cộng riêng số có ${d} ở hàng trăm, hàng chục, hàng đơn vị rồi đếm trùng các số có hai chữ số ${d}.`)],
        `Có ${n} số.`) };
  });
  // 83 luỹ thừa tầng
  add(10, "Bài 6. Luỹ thừa với số mũ tự nhiên", "Luỹ thừa tầng và luỹ thừa của luỹ thừa", SGK + "Bài 6. Luỹ thừa với số mũ tự nhiên", r => {
    const a = R(r, 2, 30), b = R(r, 2, 4), c = R(r, 2, b === 4 ? 3 : 4); const bc = Math.pow(b, c), e = bc - b * c;
    if (e <= 0) return MAU[82].f(r);
    return { t: "num", q: `Biết ${M(`${a}^{${b}^{${c}}} : (${a}^{${b}})^{${c}} = ${a}^{n}`)}. Tìm n.`, a: e, gy: `${M(`${a}^{${b}^{${c}}}`)} nghĩa là ${a} mũ (${M(`${b}^{${c}}`)}); còn ${M(`(${a}^{${b}})^{${c}}`)} là ${a} mũ (${b} · ${c}).`, c: { a, b, c },
      lg: LG(`Phân biệt luỹ thừa tầng ${M(`a^{b^c}`)} (tính ${M("b^c")} trước) với luỹ thừa của luỹ thừa ${M("(a^b)^c = a^{b \\cdot c}")}.`, [
        S(M(`${a}^{${b}^{${c}}} = ${a}^{${bc}}`), `Luỹ thừa tầng: tính số mũ trên cùng trước.`, `${M(`${b}^{${c}} = ${bc}`)}.`, [`${M(`${b}^{${c}} = ${Array(c).fill(b).join(" \\cdot ")} = ${bc}`)}.`]),
        S(M(`(${a}^{${b}})^{${c}} = ${a}^{${b * c}}`), `${M("(a^m)^n = a^{m \\cdot n}")}.`, `Nhân số mũ.`, [`${c} nhóm, mỗi nhóm ${b} thừa số ${a}: ${M(`${b} \\cdot ${c} = ${b * c}`)} thừa số.`]),
        S(M(`${a}^{${bc}} : ${a}^{${b * c}} = ${a}^{${e}}`) + `, ${M(`n = ${e}`)}.`, `${M("a^m : a^n = a^{m-n}")}.`, `Trừ số mũ.`, [`${M(`${bc} - ${b * c} = ${e}`)}.`], `Lỗi hay gặp: coi ${M(`${a}^{${b}^{${c}}}`)} bằng ${M(`(${a}^{${b}})^{${c}}`)} nên ra n = 0.`)],
        `${M(`n = ${e}`)}.`) };
  });
  // 84 ab + ba = S
  add(10, "Bài 2. Cách ghi số tự nhiên", "Cấu tạo số: đổi chỗ các chữ số", SGK + "Bài 2. Cách ghi số tự nhiên", r => {
    const loai = P(r, [0, 1, 2, 2]); let L, q, sol;
    if (loai === 2) { const ac = R(r, 2, 18), bb = R(r, 0, 9), S0 = 101 * ac + 20 * bb; sol = []; for (let a = 1; a <= 9; a++) for (let c = 1; c <= 9; c++) if (a + c === ac) sol.push(100 * a + 10 * bb + c); L = sol.length;
      return { t: "num", q: `Có bao nhiêu số tự nhiên có ba chữ số ${M("\\overline{abc}")} (a, c khác 0) sao cho ${M(`\\overline{abc} + \\overline{cba} = ${N(S0)}`)}?`, a: L, gy: `${M("\\overline{abc} + \\overline{cba} = 101(a + c) + 20b")}.`, c: { loai, S0 },
        lg: LG(`Phân tích theo cấu tạo số rồi so sánh theo từng phần.`, [
          S(M(`\\overline{abc} + \\overline{cba} = 101(a + c) + 20b`), `${M("\\overline{abc} = 100a + 10b + c")}; phân phối.`, `Cộng theo từng chữ số.`, [`${M("100a + a = 101a")}, ${M("10b + 10b = 20b")}, ${M("c + 100c = 101c")}.`]),
          S(M(`101(a + c) + 20b = ${N(S0)}`) + `: ${M(`a + c = ${ac}`)}, ${M(`b = ${bb}`)}.`, `Thừa số = tích : thừa số kia; b là chữ số từ 0 đến 9.`, `Thử b từ 0 đến 9: chỉ khi ${M(`b = ${bb}`)} thì ${M(`${N(S0)} - 20b`)} chia cho 101 được số tự nhiên.`, [`${M(`${N(S0)} - 20 \\cdot ${bb} = ${N(S0 - 20 * bb)} = 101 \\cdot ${ac}`)}.`, `Với các b khác, ${M(`${N(S0)} - 20b`)} không chia hết cho 101.`, `Vậy ${M(`a + c = ${ac}`)}.`]),
          S(`Các số: ${sol.join(", ")} → ${L} số.`, `a, c từ 1 đến 9 với ${M(`a + c = ${ac}`)}.`, `Liệt kê a.`, [`${sol.join(", ")}.`])],
          `Có ${L} số.`) }; }
    if (loai === 0) { const s = R(r, 2, 18); const S0 = 11 * s; sol = []; for (let a = 1; a <= 9; a++) for (let b = 1; b <= 9; b++) if (a + b === s) sol.push(10 * a + b); L = sol.length; q = `Có bao nhiêu số tự nhiên có hai chữ số ${M("\\overline{ab}")} (các chữ số khác 0) sao cho ${M(`\\overline{ab} + \\overline{ba} = ${S0}`)}?`;
      if (!L) return MAU[83].f(r);
      return { t: "num", q, a: L, gy: `${M("\\overline{ab} + \\overline{ba} = 11(a + b)")}.`, c: { loai, S0 },
        lg: LG(`Phân tích theo cấu tạo số.`, [
          S(M(`\\overline{ab} + \\overline{ba} = (10a + b) + (10b + a) = 11(a + b)`), `${M("\\overline{ab} = 10a + b")}; phân phối.`, `Cộng theo từng chữ số.`, [`${M("10a + a = 11a")}, ${M("b + 10b = 11b")}.`, `Tổng ${M("= 11a + 11b = 11(a + b)")}.`]),
          S(M(`11(a + b) = ${S0}`) + `, nên ${M(`a + b = ${s}`)}.`, `Thừa số = tích : thừa số kia.`, `Chia cho 11.`, [`${M(`${S0} : 11 = ${s}`)}.`]),
          S(`Các số: ${sol.join(", ")} → ${L} số.`, `a, b là chữ số từ 1 đến 9.`, `Liệt kê a từ 1 đến 9, ${M(`b = ${s} - a`)} phải từ 1 đến 9.`, [`${sol.join(", ")}.`])],
          `Có ${L} số.`) }; }
    const h = R(r, 1, 8), D = 9 * h, lon = P(r, [1, 0]); sol = []; for (let a = 1; a <= 9; a++) for (let b = 1; b <= 9; b++) if (lon ? b - a === h : a - b === h) sol.push(10 * a + b); L = sol.length; if (!L) return MAU[83].f(r);
    q = `Có bao nhiêu số tự nhiên có hai chữ số (các chữ số khác 0) mà khi đổi chỗ hai chữ số thì được số mới ${lon ? "lớn" : "nhỏ"} hơn số ban đầu ${D} đơn vị?`;
    return { t: "num", q, a: L, gy: `${M("\\overline{ba} - \\overline{ab} = 9(b - a)")}.`, c: { loai, h, lon },
      lg: LG(`Hiệu của số mới và số cũ phụ thuộc hiệu hai chữ số.`, [
        S(M(lon ? `\\overline{ba} - \\overline{ab} = (10b + a) - (10a + b) = 9(b - a)` : `\\overline{ab} - \\overline{ba} = 9(a - b)`), `${M("\\overline{ab} = 10a + b")}; ${M("10b - b = 9b")}, ${M("10a - a = 9a")}.`, `Trừ theo từng chữ số.`, [`Hiệu ${M(lon ? "= 9b - 9a = 9(b - a)" : "= 9a - 9b = 9(a - b)")}.`]),
        S(M(lon ? `9(b - a) = ${D}` : `9(a - b) = ${D}`) + `, nên ${M(lon ? `b - a = ${h}` : `a - b = ${h}`)}.`, `Thừa số = tích : thừa số kia.`, `Chia cho 9.`, [`${M(`${D} : 9 = ${h}`)}.`]),
        S(`Các số: ${sol.join(", ")} → ${L} số.`, `a, b từ 1 đến 9.`, `Liệt kê.`, [`${sol.join(", ")}.`])],
      `Có ${L} số.`) };
  });
  // 85 số chuyến xe buýt trong ngày
  add(10, "Bài 5. Phép nhân và phép chia số tự nhiên", "Bài toán thực tế về thời gian (dãy cách đều)", SGK + "Bài 5. Phép nhân và phép chia số tự nhiên", r => {
    const h0 = R(r, 5, 7), m0 = P(r, [0, 10, 15, 20, 30]), k = P(r, [8, 10, 12, 15, 20, 25, 30, 40, 45]), h1 = R(r, 18, 22), m1 = P(r, [0, 0, 30, 15, 45]);
    const t0 = h0 * 60 + m0, t1 = h1 * 60 + m1; const n = Math.floor((t1 - t0) / k) + 1; const last = t0 + (n - 1) * k; const hm = t => `${Math.floor(t / 60)} giờ ${String(t % 60).padStart(2, "0")} phút`;
    return { t: "num", q: `Một tuyến xe buýt có chuyến đầu tiên xuất bến lúc ${hm(t0)}, cứ ${k} phút lại có một chuyến, chuyến cuối cùng xuất bến không muộn hơn ${hm(t1)}. Mỗi ngày tuyến có bao nhiêu chuyến?`, a: n,
      gy: `Đổi ra phút; số chuyến = (thời gian từ chuyến đầu đến mốc cuối) : ${k}, lấy phần nguyên rồi cộng 1.`, c: { t0, t1, k },
      lg: LG(`Các thời điểm xuất bến cách đều ${k} phút: dùng phép chia có dư và công thức đếm số số hạng.`, [
        S(`Khoảng thời gian: ${M(`${N(t1)} - ${N(t0)} = ${t1 - t0}`)} phút.`, `1 giờ = 60 phút.`, `Đổi các mốc ra phút tính từ 0 giờ.`, [`${hm(t0)} = ${h0} · 60 + ${m0} = ${t0} phút.`, `${hm(t1)} = ${h1} · 60 + ${m1} = ${t1} phút.`, `Hiệu: ${t1 - t0} phút.`]),
        S(M(`${t1 - t0} = ${k} \\cdot ${n - 1} + ${(t1 - t0) % k}`), `Phép chia có dư.`, `Chia cho ${k}: thương là số khoảng ${k} phút trọn vẹn.`, [`Sau chuyến đầu có thêm ${n - 1} chuyến.`, `Chuyến cuối lúc ${hm(last)}.`]),
        S(`Số chuyến: ${M(`${n - 1} + 1 = ${n}`)}.`, `Số số hạng = số khoảng + 1.`, `Cộng chuyến đầu tiên.`, [`${n} chuyến.`], `Lỗi hay gặp: quên cộng 1 (chuyến đầu tiên).`)],
        `Có ${n} chuyến.`) };
  });
  // 86 tìm x: 2^x + 3^x = N
  add(10, "Bài 6. Luỹ thừa với số mũ tự nhiên", "Tìm số mũ bằng cách xét tính tăng", SGK + "Bài 6. Luỹ thừa với số mũ tự nhiên", r => {
    const A = P(r, [[2, 3], [2, 5], [3, 4], [2, 7], [3, 5], [1, 2], [2, 4], [4, 5], [2, 9], [3, 7]]); const [p, q] = A, x = R(r, 1, q >= 7 ? 5 : 8), c = P(r, [0, 0, R(r, 1, 50)]); const V = Math.pow(p, x) + Math.pow(q, x) + c;
    if (V > 1e7) return MAU[85].f(r); const lhs = (p === 1 ? "1" : `${p}^{x}`) + ` + ${q}^{x}` + (c ? ` + ${c}` : "");
    return { t: "num", q: `Tìm số tự nhiên x, biết: ${M(`${lhs} = ${N(V)}`)}.`, a: x, gy: `Vế trái tăng khi x tăng; thử lần lượt x = 0, 1, 2, …`, c: { p, q, c, V },
      lg: LG(`Không đưa được về cùng cơ số; nhận xét vế trái tăng dần theo x nên chỉ có tối đa một giá trị thoả mãn.`, [
        S(`Vế trái tăng khi x tăng.`, `Cơ số lớn hơn 1: số mũ tăng thì luỹ thừa tăng.`, `${q > 1 ? `${M(`${q}^{x+1} = ${q}^x \\cdot ${q} > ${q}^x`)}` : ""}${p > 1 ? `; tương tự với ${M(`${p}^x`)}` : ""}.`, [`Khi x tăng 1, mỗi luỹ thừa (cơ số lớn hơn 1) tăng lên, nên tổng tăng.`]),
        S(`Thử: x = ${x} cho ${M(`${p === 1 ? "1" : `${p}^{${x}}`} + ${q}^{${x}}${c ? ` + ${c}` : ""} = ${N(V)}`)}.`, `Tính luỹ thừa.`, `Thử từ nhỏ đến lớn.`, [x > 1 ? `x = ${x - 1}: ${M(`${Math.pow(p, x - 1)} + ${Math.pow(q, x - 1)}${c ? ` + ${c}` : ""} = ${N(Math.pow(p, x - 1) + Math.pow(q, x - 1) + c)}`)} < ${NT(V)}.` : `x = 0: ${M(`1 + 1${c ? ` + ${c}` : ""} = ${2 + c}`)} < ${NT(V)}.`, `x = ${x}: ${M(`${Math.pow(p, x)} + ${N(Math.pow(q, x))}${c ? ` + ${c}` : ""} = ${N(V)}`)} ✓.`]),
        S(`Vì vế trái tăng nên ${M(`x = ${x}`)} là giá trị duy nhất.`, `Tính tăng.`, `x lớn hơn thì vế trái lớn hơn ${NT(V)}.`, [`${M(`x = ${x}`)}.`])],
        `${M(`x = ${x}`)}.`) };
  });
  // 87 đếm hình vuông trong lưới ô vuông (có hình)
  add(10, "Bài 4. Phép cộng và phép trừ số tự nhiên", "Đếm hình vuông trong lưới ô vuông", G6 + "trường THCS Quế Võ – Bắc Ninh (Câu 24b)", r => {
    const m = R(r, 2, 12), n = R(r, m, 18); let T = 0; const rows = []; for (let k = 1; k <= m; k++) { const c = (m - k + 1) * (n - k + 1); T += c; rows.push([k, c]); }
    const u = Math.min(22, Math.floor(300 / n)); let b = `<rect x="10" y="10" width="${n * u}" height="${m * u}" fill="#22D1FD" fill-opacity=".3" stroke="#0b1f5c" stroke-width="2"/>`;
    for (let i = 1; i < n; i++) b += `<line x1="${10 + i * u}" y1="10" x2="${10 + i * u}" y2="${10 + m * u}" stroke="#0b1f5c" stroke-width="1.2"/>`; for (let j = 1; j < m; j++) b += `<line x1="10" y1="${10 + j * u}" x2="${10 + n * u}" y2="${10 + j * u}" stroke="#0b1f5c" stroke-width="1.2"/>`;
    const fig = SV(n * u + 20, m * u + 20, b);
    return { t: "num", q: `Một bảng hình chữ nhật được chia thành ${m} hàng và ${n} cột ô vuông bằng nhau (như hình). Có tất cả bao nhiêu hình vuông (mọi kích thước) được tạo bởi các đường kẻ?`, fig, a: T,
      gy: `Đếm riêng hình vuông cạnh 1 ô, 2 ô, …, ${m} ô rồi cộng.`, c: { m, n },
      lg: LG(`Hình vuông cạnh k ô có góc trên bên trái đặt được ở ${M(`(${m} - k + 1)`)} hàng và ${M(`(${n} - k + 1)`)} cột.`, [
        S(`Hình vuông cạnh k ô: ${M(`(${m} - k + 1) \\cdot (${n} - k + 1)`)} hình.`, `Đếm theo vị trí: số cách = số vị trí theo hàng × số vị trí theo cột.`, `Một hình vuông cạnh k ô chiếm k hàng liên tiếp, k cột liên tiếp.`, [`Theo chiều dọc có ${m} − k + 1 vị trí, theo chiều ngang có ${n} − k + 1 vị trí.`]),
        S(rows.map(([k, c]) => `cạnh ${k}: ${c}`).join("; ") + ".", `Thay k = 1, 2, …, ${m}.`, `Tính từng tích.`, rows.map(([k, c]) => `${M(`k = ${k}`)}: ${M(`${m - k + 1} \\cdot ${n - k + 1} = ${c}`)}.`)),
        S(`Tổng: ${M(rows.map(x => x[1]).join(" + ") + " = " + T)}.`, `Cộng các trường hợp.`, `Cộng.`, [`${T} hình vuông.`], `Lỗi hay gặp: chỉ đếm ${m * n} ô vuông nhỏ.`)],
        `Có ${T} hình vuông.`) };
  });
  // 88 mua k tặng 1
  add(10, "Bài 5. Phép nhân và phép chia số tự nhiên", "Bài toán thực tế khuyến mãi", SGK + "Bài 5. Phép nhân và phép chia số tự nhiên", r => {
    const k = R(r, 2, 6), g = R(r, 5, 30), Nn = R(r, 15, 200); const nhom = Math.floor(Nn / (k + 1)), du = Nn % (k + 1), tra = nhom * k + du, T = tra * g; if (T > 9999) return MAU[87].f(r);
    const vat = P(r, ["chai nước", "cái bánh", "quyển vở", "hộp sữa"]);
    return { t: "num", q: `Một cửa hàng khuyến mãi "mua ${k} tặng 1": cứ mua ${k} ${vat} thì được tặng thêm 1 ${vat}. Giá mỗi ${vat} là ${g} nghìn đồng. Lớp 6B cần đúng ${Nn} ${vat}. Lớp phải trả ít nhất bao nhiêu nghìn đồng?`, a: T,
      gy: `Mỗi nhóm ${k + 1} ${vat} chỉ phải trả tiền ${k} cái; chia ${Nn} cho ${k + 1}.`, c: { k, g, Nn },
      lg: LG(`Gom thành các nhóm ${k + 1} ${vat} (${k} mua + 1 tặng); phần lẻ còn lại phải mua đủ.`, [
        S(M(`${Nn} = ${k + 1} \\cdot ${nhom} + ${du}`), `Phép chia có dư.`, `Chia ${Nn} cho ${k + 1}.`, [`${nhom} nhóm đủ ${k + 1} cái, lẻ ${du} cái (${du} < ${k + 1}, lẻ ${du} cái không đủ ${k} để được tặng${du === k ? " – mua đủ " + k + " được tặng thêm nhưng không cần" : ""}).`]),
        S(`Số ${vat} phải trả tiền: ${M(`${nhom} \\cdot ${k} + ${du} = ${tra}`)}.`, `Mỗi nhóm trả ${k} cái.`, `Cộng số cái trả tiền.`, [`${M(`${nhom} \\cdot ${k} = ${nhom * k}`)}.`, `${M(`${nhom * k} + ${du} = ${tra}`)}.`]),
        S(`Số tiền: ${M(`${tra} \\cdot ${g} = ${T}`)} nghìn đồng.`, `Thành tiền = số lượng × đơn giá.`, `Nhân.`, [`${T} nghìn đồng.`], `Lỗi hay gặp: trả tiền cả ${Nn} cái, hoặc lấy ${Nn} : ${k}.`)],
        `Phải trả ${T} nghìn đồng.`) };
  });
  // 89 tổng các lập phương
  add(10, "Bài 6. Luỹ thừa với số mũ tự nhiên", "Quy luật tổng các lập phương", SGK + "Bài 6. Luỹ thừa với số mũ tự nhiên", r => {
    const n = R(r, 6, 140), t = n * (n + 1) / 2, nguoc = P(r, [0, 1]);
    if (nguoc) return { t: "num", q: `Biết ${M("1^3 + 2^3 = 3^2")}, ${M("1^3 + 2^3 + 3^3 = 6^2")}, ${M("1^3 + 2^3 + 3^3 + 4^3 = 10^2")}. Theo quy luật đó, tìm số tự nhiên n sao cho ${M(`1^3 + 2^3 + \\dots + n^3 = ${N(t)}^2`)}.`, a: n,
      gy: `Cơ số của bình phương bằng ${M("1 + 2 + \\dots + n")}.`, c: { t },
      lg: LG(`Cơ số của bình phương là tổng ${M("1 + 2 + \\dots + n")}.`, [
        S(`3 = 1 + 2; 6 = 1 + 2 + 3; 10 = 1 + 2 + 3 + 4.`, `Quan sát quy luật.`, `So sánh cơ số với các số được lập phương.`, [`Với 2 số: 3; với 3 số: 6; với 4 số: 10.`]),
        S(M(`1 + 2 + \\dots + n = n(n + 1) : 2 = ${N(t)}`), `Tổng dãy cách đều = (đầu + cuối) · số số hạng : 2.`, `Áp dụng.`, [`${M(`n(n + 1) = ${N(2 * t)}`)}.`]),
        S(M(`${n} \\cdot ${n + 1} = ${N(2 * t)}`) + `, ${M(`n = ${n}`)}.`, `Tích hai số tự nhiên liên tiếp tăng khi n tăng.`, `Ước lượng ${M(`n^2`)} gần ${NT(2 * t)} rồi thử.`, [`${M(`${n} \\cdot ${n + 1} = ${N(2 * t)}`)} ✓.`])],
      `${M(`n = ${n}`)}.`) };
    return { t: "num", q: `Biết ${M("1^3 + 2^3 = 3^2")}, ${M("1^3 + 2^3 + 3^3 = 6^2")}, ${M("1^3 + 2^3 + 3^3 + 4^3 = 10^2")}. Theo quy luật đó, ${M(`1^3 + 2^3 + \\dots + ${n}^3 = a^2`)}. Tìm a.`, a: t,
      gy: `3 = 1 + 2; 6 = 1 + 2 + 3; 10 = 1 + 2 + 3 + 4.`, c: { n },
      lg: LG(`Nhận ra cơ số của bình phương là tổng ${M("1 + 2 + \\dots + n")}.`, [
        S(`3 = 1 + 2; 6 = 1 + 2 + 3; 10 = 1 + 2 + 3 + 4.`, `Quan sát quy luật.`, `So sánh cơ số với các số được lập phương.`, [`Với 2 số: 1 + 2 = 3.`, `Với 3 số: 1 + 2 + 3 = 6.`, `Với 4 số: 1 + 2 + 3 + 4 = 10.`]),
        S(M(`a = 1 + 2 + \\dots + ${n} = (1 + ${n}) \\cdot ${n} : 2 = ${N(t)}`), `Tổng dãy cách đều = (đầu + cuối) · số số hạng : 2.`, `Áp dụng với n = ${n}.`, [`${M(`(1 + ${n}) \\cdot ${n} = ${(n + 1) * n}`)}.`, `${M(`${(n + 1) * n} : 2 = ${N(t)}`)}.`])],
        `${M(`a = ${N(t)}`)}.`) };
  });
  // 90 kéo thả: 2^x · 3^y = N
  add(10, "Bài 6. Luỹ thừa với số mũ tự nhiên", "Tìm hai số mũ", SGK + "Bài 6. Luỹ thừa với số mũ tự nhiên", r => {
    const p = P(r, [[2, 3], [2, 5], [3, 5], [2, 7]]), x = R(r, 1, 10), y = R(r, 1, p[1] === 3 ? 7 : 4); const V = Math.pow(p[0], x) * Math.pow(p[1], y); if (V > 1e7 || x === y) return MAU[89].f(r);
    const ex = uniq("", [x + 1, y + 1, x - 1, y - 1, x + y].map(String)).filter(z => z !== String(x) && z !== String(y) && +z >= 0).slice(0, 3);
    return { t: "fill", q: `Biết ${M(`${p[0]}^{x} \\cdot ${p[1]}^{y} = ${N(V)}`)} với x, y là số tự nhiên. Khi đó ${M("x =")} [[1]] và ${M("y =")} [[2]].`, slots: [String(x), String(y)], extra: ex,
      gy: `Chia ${NT(V)} liên tiếp cho ${p[0]} đến khi không chia hết, rồi chia tiếp cho ${p[1]}.`, c: { p, V },
      lg: LG(`Tách ${NT(V)} thành tích các thừa số ${p[0]} và ${p[1]} bằng cách chia liên tiếp.`, [
        S(`${NT(V)} chia liên tiếp cho ${p[0]} được ${x} lần, còn ${NT(Math.pow(p[1], y))}.`, `${M("a^n")} là tích n thừa số a.`, `Chia cho ${p[0]} cho đến khi thương không chia hết cho ${p[0]}.`, [`${NT(V)} : ${p[0]}${x > 1 ? ` : ${p[0]} …` : ""} (${x} lần) = ${NT(Math.pow(p[1], y))}.`]),
        S(M(`${N(Math.pow(p[1], y))} = ${p[1]}^{${y}}`), `Như trên.`, `Chia liên tiếp cho ${p[1]}.`, [`${y} lần chia cho ${p[1]} thì bằng 1.`]),
        S(M(`${N(V)} = ${p[0]}^{${x}} \\cdot ${p[1]}^{${y}}`) + `: ${M(`x = ${x},\\ y = ${y}`)}.`, `Cách viết một số thành tích các luỹ thừa của ${p[0]} và ${p[1]} là duy nhất.`, `Đối chiếu.`, [`x = ${x}, y = ${y}.`])],
        `${M(`x = ${x}`)}, ${M(`y = ${y}`)}.`) };
  });
  // 91 xoá chữ số hàng đơn vị
  add(10, "Bài 2. Cách ghi số tự nhiên", "Cấu tạo số: xoá một chữ số", SGK + "Bài 2. Cách ghi số tự nhiên", r => {
    const y = R(r, 100, 999), d = R(r, 0, 9), x = 10 * y + d, S0 = x + y;
    return { t: "num", q: `Một số tự nhiên có bốn chữ số. Nếu xoá chữ số hàng đơn vị của nó thì được một số có ba chữ số. Tổng của số ban đầu và số mới bằng ${NT(S0)}. Tìm số ban đầu.`, a: x,
      gy: `Gọi số mới là y, chữ số bị xoá là d: số ban đầu là ${M("10y + d")}.`, c: { S0 },
      lg: LG(`Số ban đầu = 10 × (số mới) + chữ số hàng đơn vị bị xoá.`, [
        S(M(`(10y + d) + y = ${N(S0)}`) + `, tức ${M(`11y + d = ${N(S0)}`)}.`, `Cấu tạo số: ${M("\\overline{abcd} = 10 \\cdot \\overline{abc} + d")}.`, `Gọi y là số mới, d là chữ số bị xoá (${M("0 \\le d \\le 9")}).`, [`${M("10y + y = 11y")}.`]),
        S(M(`${N(S0)} = 11 \\cdot ${y} + ${d}`) + `, nên ${M(`y = ${y},\\ d = ${d}`)}.`, `Phép chia có dư cho 11: d là số dư (vì ${M("d < 11")}).`, `Chia ${NT(S0)} cho 11.`, [`${M(`${N(S0)} : 11`)} được ${y} dư ${d}.`, `d = ${d} là một chữ số (hợp lệ).`]),
        S(`Số ban đầu: ${M(`10 \\cdot ${y} + ${d} = ${N(x)}`)}.`, `Cấu tạo số.`, `Ghép.`, [`${NT(x)}.`], `Kiểm tra lại: ${NT(x)} + ${y} = ${NT(S0)}.`)],
        `Số ban đầu là ${NT(x)}.`) };
  });
  // 92 tích tăng khi tăng một thừa số
  add(10, "Bài 5. Phép nhân và phép chia số tự nhiên", "Tích thay đổi khi thay đổi thừa số", SGK + "Bài 5. Phép nhân và phép chia số tự nhiên", r => {
    const a = R(r, 12, 200), b = R(r, 5, 60), k = R(r, 2, 15), D = k * b, Pp = a * b; if (Pp > 99999) return MAU[91].f(r); const hoi = P(r, [0, 1]);
    return { t: "num", q: `Tích của hai số tự nhiên bằng ${NT(Pp)}. Nếu tăng thừa số thứ nhất thêm ${k} đơn vị (giữ nguyên thừa số thứ hai) thì tích mới là ${NT(Pp + D)}. Tìm thừa số thứ ${hoi ? "nhất" : "hai"}.`, a: hoi ? a : b,
      gy: `Tích tăng thêm đúng ${k} lần thừa số thứ hai.`, c: { Pp, k, D, hoi },
      lg: LG(`${M("(a + k) \\cdot b = a \\cdot b + k \\cdot b")}: tích tăng thêm ${M("k \\cdot b")}.`, [
        S(`Tích tăng: ${M(`${N(Pp + D)} - ${N(Pp)} = ${D}`)}.`, `Phép trừ.`, `So sánh hai tích.`, [`${M(`${N(Pp + D)} - ${N(Pp)} = ${D}`)}.`]),
        S(M(`${k} \\cdot b = ${D}`) + `, ${M(`b = ${D} : ${k} = ${b}`)}.`, `Phân phối: ${M("(a + k) \\cdot b = a b + k b")}.`, `Phần tăng là ${k} lần thừa số thứ hai.`, [`${M(`${D} : ${k} = ${b}`)}.`]),
        ...(hoi ? [S(M(`a = ${N(Pp)} : ${b} = ${a}`), `Thừa số = tích : thừa số kia.`, `Chia.`, [`${M(`${N(Pp)} : ${b} = ${a}`)}.`])] : [])],
        `Thừa số thứ ${hoi ? "nhất" : "hai"} là ${hoi ? a : b}.`) };
  });
  // 93 đặt các tích riêng thẳng cột
  add(10, "Bài 5. Phép nhân và phép chia số tự nhiên", "Phép nhân bị đặt tính sai", SGK + "Bài 5. Phép nhân và phép chia số tự nhiên", r => {
    const m = R(r, 12, 98); if (m % 10 === 0) return MAU[92].f(r); const t = Math.floor(m / 10), u = m % 10, x = R(r, 11, Math.floor(9999 / m)); const D = 9 * t * x, Pp = m * x;
    return { t: "num", q: `Khi nhân một số tự nhiên với ${m}, bạn An đã đặt hai tích riêng thẳng cột với nhau (quên lùi tích riêng thứ hai sang trái một hàng) nên được kết quả nhỏ hơn kết quả đúng ${NT(D)} đơn vị. Tìm tích đúng.`, a: Pp,
      gy: `Đặt thẳng cột thì An đã tính số đó nhân với ${t} + ${u} = ${t + u} thay vì ${m}.`, c: { m, D },
      lg: LG(`Tích riêng thứ hai (nhân với ${t} chục) bị đặt thẳng cột nên chỉ được tính như nhân với ${t}.`, [
        S(`An tính ${M(`x \\cdot (${t} + ${u}) = ${t + u}x`)} thay vì ${M(`${m}x`)}.`, `Đặt tính nhân với số có hai chữ số: tích riêng thứ hai (nhân với chữ số hàng chục) phải lùi sang trái một hàng (tức gấp 10).`, `Không lùi thì tích riêng đó chỉ có giá trị ${M(`${t}x`)} thay vì ${M(`${10 * t}x`)}.`, [`Kết quả đúng: ${M(`${u}x + ${10 * t}x = ${m}x`)}.`, `Kết quả sai: ${M(`${u}x + ${t}x = ${t + u}x`)}.`]),
        S(M(`${m}x - ${t + u}x = ${9 * t}x = ${N(D)}`) + `, ${M(`x = ${x}`)}.`, `Phân phối: ${M("a x - b x = (a - b) x")}; thừa số = tích : thừa số kia.`, `Lập đẳng thức theo phần chênh lệch.`, [`${M(`${m} - ${t + u} = ${9 * t}`)}.`, `${M(`x = ${N(D)} : ${9 * t} = ${x}`)}.`]),
        S(`Tích đúng: ${M(`${m} \\cdot ${x} = ${N(Pp)}`)}.`, `Phép nhân.`, `Nhân.`, [`${NT(Pp)}.`], `Kiểm tra lại: tích sai ${NT((t + u) * x)}, chênh lệch ${NT(Pp - (t + u) * x)}.`)],
        `Tích đúng là ${NT(Pp)}.`) };
  });
  // 94 kéo thả: tích các số viết dưới dạng a·10^n
  add(10, "Bài 6. Luỹ thừa với số mũ tự nhiên", "Luỹ thừa của 10 trong thực tế", SGK + "Bài 6. Luỹ thừa với số mũ tự nhiên", r => {
    const C = P(r, [["Ánh sáng đi được khoảng", "km mỗi giây", "giây", "km"], ["Một nhà máy sản xuất", "chai nước mỗi ngày", "ngày", "chai nước"], ["Một đội tàu chở", "tấn hàng mỗi chuyến", "chuyến", "tấn hàng"], ["Một máy chủ xử lí", "yêu cầu mỗi giây", "giây", "yêu cầu"]]);
    let a, b; do { a = R(r, 2, 4); b = R(r, 2, 4); } while (a * b > 9); const m = R(r, 2, 8), n = R(r, 1, 5); if (a * b === m + n) return MAU[93].f(r);
    const ex = uniq("", [a + b, a * b + 1, m * n, m + n + 1, m + n - 1].map(String)).filter(z => z !== String(a * b) && z !== String(m + n)).slice(0, 3);
    return { t: "fill", q: `${C[0]} ${M(`${a} \\cdot 10^{${m}}`)} ${C[1]}. Trong ${M(`${b} \\cdot 10^{${n}}`)} ${C[2]} thì được tổng cộng bao nhiêu ${C[3]}? Viết kết quả dạng ${M("k \\cdot 10^{t}")} với k là số có một chữ số: [[1]] ${M("\\cdot\\ 10")}^[[2]].`, slots: [String(a * b), String(m + n)], extra: ex,
      gy: `Nhân hai hệ số với nhau, nhân hai luỹ thừa của 10 bằng cách cộng số mũ.`, c: { a, b, m, n },
      lg: LG(`Tổng = lượng mỗi đơn vị × số đơn vị; dùng giao hoán, kết hợp và ${M("10^m \\cdot 10^n = 10^{m+n}")}.`, [
        S(M(`(${a} \\cdot 10^{${m}}) \\cdot (${b} \\cdot 10^{${n}}) = (${a} \\cdot ${b}) \\cdot (10^{${m}} \\cdot 10^{${n}})`), `Giao hoán, kết hợp của phép nhân.`, `Gom các hệ số với nhau và các luỹ thừa của 10 với nhau.`, [`Hệ số: ${a} và ${b}.`, `Luỹ thừa: ${M(`10^{${m}}`)} và ${M(`10^{${n}}`)}.`]),
        S(M(`= ${a * b} \\cdot 10^{${m + n}}`), `${M("a^m \\cdot a^n = a^{m+n}")}.`, `Nhân hệ số, cộng số mũ.`, [`${M(`${a} \\cdot ${b} = ${a * b}`)}.`, `${M(`${m} + ${n} = ${m + n}`)}.`], `Lỗi hay gặp: nhân hai số mũ (${m} · ${n}) thay vì cộng.`)],
        `${M(`${a * b} \\cdot 10^{${m + n}}`)}.`) };
  });
  // 95 xé một tờ sách
  add(10, "Bài 4. Phép cộng và phép trừ số tự nhiên", "Bài toán đánh số trang có tờ bị mất", SGK + "Bài 4. Phép cộng và phép trừ số tự nhiên", r => {
    let n, k, S0, sol; let g = 0; do { n = R(r, 20, 130); if (n % 2) n++; k = R(r, 1, n / 2); S0 = n * (n + 1) / 2 - (4 * k - 1); sol = [];
      for (let m = 2; m <= 140; m += 2) { const T = m * (m + 1) / 2; for (let j = 1; j <= m / 2; j++) if (T - (4 * j - 1) === S0) sol.push([m, j]); } g++; } while (sol.length !== 1 && g < 60);
    if (sol.length !== 1) return MAU[94].f(r); const T = n * (n + 1) / 2;
    return { t: "num", q: `Một cuốn sách được đánh số trang liên tiếp từ 1 (mỗi tờ có hai trang: một số lẻ ở mặt trước và số chẵn liền sau ở mặt sau; trang cuối là số chẵn). Bị mất một tờ, tổng các số trang còn lại là ${NT(S0)}. Tìm tổng hai số trang của tờ bị mất.`, a: 4 * k - 1,
      gy: `Tổng các số trang 1 + 2 + … + n chỉ lớn hơn ${NT(S0)} một chút; tìm n chẵn phù hợp.`, c: { S0 },
      lg: LG(`Tờ bị mất có hai trang ${M("2j - 1")} và ${M("2j")}, tổng ${M("4j - 1")} – là một số nhỏ hơn ${M("2n")}.`, [
        S(`Số trang ${M(`n = ${n}`)}: ${M(`1 + 2 + \\dots + ${n} = ${N(T)}`)}.`, `Tổng dãy cách đều ${M("1 + 2 + \\dots + n = n(n + 1) : 2")}.`, `Cần tổng lớn hơn ${NT(S0)} nhưng phần dư ra nhỏ hơn ${M("2n")} (tổng hai trang tối đa ${M("(n-1) + n")}).`, [`${n - 2}: ${M(`${n - 2} \\cdot ${n - 1} : 2 = ${N((n - 2) * (n - 1) / 2)}`)}${(n - 2) * (n - 1) / 2 < S0 ? ` < ${NT(S0)} (quá nhỏ)` : ""}.`, `${n}: ${M(`${n} \\cdot ${n + 1} : 2 = ${N(T)}`)}, dư ra ${T - S0}.`]),
        S(`Tổng hai trang bị mất: ${M(`${N(T)} - ${N(S0)} = ${4 * k - 1}`)}.`, `Phép trừ.`, `Lấy tổng đầy đủ trừ tổng còn lại.`, [`${M(`${N(T)} - ${N(S0)} = ${4 * k - 1}`)}.`, `Đó là trang ${2 * k - 1} và ${2 * k}: ${2 * k - 1} + ${2 * k} = ${4 * k - 1}.`])],
        `Tổng hai trang của tờ bị mất là ${4 * k - 1}.`) };
  });
  // 96 tổng số bị trừ, số trừ, hiệu
  add(10, "Bài 4. Phép cộng và phép trừ số tự nhiên", "Quan hệ giữa các thành phần phép trừ", SGK + "Bài 4. Phép cộng và phép trừ số tự nhiên", r => {
    const a = R(r, 50, 4000), b = R(r, 1, a - 1), h = a - b, S0 = a + b + h, hoi = P(r, ["bị trừ", "trừ"]);
    if (hoi === "trừ" && b === h) return MAU[95].f(r);
    const qq = hoi === "bị trừ" ? `Tổng của số bị trừ, số trừ và hiệu trong một phép trừ bằng ${NT(S0)}. Tìm số bị trừ.` : `Tổng của số bị trừ, số trừ và hiệu trong một phép trừ bằng ${NT(S0)}; số trừ ${b > h ? "lớn" : "nhỏ"} hơn hiệu ${Math.abs(b - h)} đơn vị. Tìm số trừ.`;
    return { t: "num", q: qq, a: hoi === "bị trừ" ? a : b, gy: `Số trừ + hiệu = số bị trừ, nên tổng ba số bằng 2 lần số bị trừ.`, c: { S0, hoi, dd: b - h },
      lg: LG(`Trong phép trừ ${M("a - b = h")} ta có ${M("b + h = a")}.`, [
        S(M(`a + (b + h) = a + a = 2a = ${N(S0)}`) + `, ${M(`a = ${N(a)}`)}.`, `Số bị trừ = số trừ + hiệu.`, `Thay ${M("b + h")} bởi a.`, [`${M(`2a = ${N(S0)}`)}.`, `${M(`a = ${N(S0)} : 2 = ${N(a)}`)}.`]),
        ...(hoi === "trừ" ? [S(`${M(`b + h = ${N(a)}`)}, ${M(`b ${b > h ? "-" : "+"} ${Math.abs(b - h)} = h`)}: ${M(`b = (${N(a)} ${b > h ? "+" : "-"} ${Math.abs(b - h)}) : 2 = ${N(b)}`)}.`, `Tìm hai số biết tổng và hiệu: số lớn = (tổng + hiệu) : 2, số bé = (tổng − hiệu) : 2.`, `Số trừ là số ${b > h ? "lớn" : "bé"}.`, [`${M(`(${N(a)} ${b > h ? "+" : "-"} ${Math.abs(b - h)}) : 2 = ${N(b)}`)}.`, `Kiểm tra: hiệu ${NT(a)} − ${NT(b)} = ${NT(h)}.`])] : [])],
        hoi === "bị trừ" ? `Số bị trừ là ${NT(a)}.` : `Số trừ là ${NT(b)}.`) };
  });
  // 97 đếm số lần xuất hiện của chữ số d
  add(10, "Bài 2. Cách ghi số tự nhiên", "Đếm số lần xuất hiện của một chữ số", SGK + "Bài 2. Cách ghi số tự nhiên", r => {
    const d = R(r, 1, 9), Nn = R(r, 50, 999); let c = 0; for (let x = 1; x <= Nn; x++) for (const ch of String(x)) if (+ch === d) c++;
    const cu = Math.floor((Nn - d) / 10) + 1, cc = (() => { let k = 0; for (let x = 1; x <= Nn; x++) if (Math.floor(x / 10) % 10 === d) k++; return k; })(), ct = c - cu - cc;
    return { t: "num", q: `Khi viết các số tự nhiên từ 1 đến ${Nn}, chữ số ${d} được viết bao nhiêu lần?`, a: c, gy: `Đếm riêng số lần ${d} ở hàng đơn vị, hàng chục, hàng trăm.`, c: { d, Nn },
      lg: LG(`Mỗi lần chữ số ${d} xuất hiện ở một hàng được đếm một lần; đếm theo từng hàng.`, [
        S(`Hàng đơn vị: ${cu} lần.`, `Các số có hàng đơn vị là ${d}: ${d}, ${10 + d}, ${20 + d}, … cách nhau 10.`, `Số cuối ≤ ${Nn} có tận cùng ${d}: ${Nn - ((Nn - d) % 10)}.`, [`${M(`(${Nn - ((Nn - d) % 10)} - ${d}) : 10 + 1 = ${cu}`)}.`]),
        S(`Hàng chục: ${cc} lần.`, `Mỗi trăm có 10 số có hàng chục là ${d} (từ ${d}0 đến ${d}9).`, `Đếm theo từng trăm, trăm cuối có thể chưa đủ.`, [`Có ${cc} số từ 1 đến ${Nn} có chữ số hàng chục là ${d}.`]),
        S(`Hàng trăm: ${ct} lần.`, `Các số từ ${d}00 đến ${d}99 có hàng trăm là ${d}.`, `Phần các số có hàng trăm ${d} nằm trong 1…${Nn}.`, [`${ct} số.`]),
        S(`Tổng: ${M(`${cu} + ${cc} + ${ct} = ${c}`)}.`, `Cộng.`, `Cộng.`, [`${c} lần.`])],
        `Chữ số ${d} được viết ${c} lần.`) };
  });
  // 98 (x − k)^a = (x − k)^b
  add(10, "Bài 6. Luỹ thừa với số mũ tự nhiên", "Hai luỹ thừa cùng cơ số chưa biết", SGK + "Bài 6. Luỹ thừa với số mũ tự nhiên", r => {
    const k = R(r, 1, 60), a = R(r, 2, 9), b = R(r, a + 1, 15), loai = P(r, ["tong", "lon"]);
    const ans = loai === "tong" ? 2 * k + 1 : k + 1;
    return { t: "num", q: `Tìm ${loai === "tong" ? "tổng tất cả các" : "giá trị lớn nhất của"} số tự nhiên x thoả mãn ${M(`(x - ${k})^{${a}} = (x - ${k})^{${b}}`)}.`, a: ans, gy: `Đặt ${M(`t = x - ${k}`)}: số tự nhiên nào có ${M(`t^{${a}} = t^{${b}}`)}?`, c: { k, a, b, loai },
      lg: LG(`Với số mũ khác nhau, ${M(`t^{${a}} = t^{${b}}`)} chỉ xảy ra khi t = 0 hoặc t = 1.`, [
        S(`Đặt ${M(`t = x - ${k}`)} (số tự nhiên): ${M(`t^{${a}} = t^{${b}}`)}.`, `${M(`x - ${k}`)} là số tự nhiên khi ${M(`x \\ge ${k}`)}.`, `Thay cho gọn.`, [`Cần t để hai luỹ thừa bằng nhau.`]),
        S(`t = 0 hoặc t = 1.`, `${M("0^n = 0")}, ${M("1^n = 1")} (n ≥ 1); nếu ${M("t \\ge 2")} thì ${M(`t^{${b}} = t^{${a}} \\cdot t^{${b - a}} > t^{${a}}`)}.`, `Xét t ≥ 2: số mũ lớn hơn cho luỹ thừa lớn hơn nên không bằng.`, [`t = 0: ${M(`0^{${a}} = 0^{${b}} = 0`)} ✓.`, `t = 1: ${M(`1^{${a}} = 1^{${b}} = 1`)} ✓.`, `t ≥ 2: ${M(`t^{${b}} > t^{${a}}`)} ✗.`]),
        S(`${M(`x = ${k}`)} hoặc ${M(`x = ${k + 1}`)}; ${loai === "tong" ? `tổng ${M(`${k} + ${k + 1} = ${2 * k + 1}`)}` : `lớn nhất là ${k + 1}`}.`, `Số bị trừ = hiệu + số trừ.`, `x = t + ${k}.`, [`t = 0 → x = ${k}; t = 1 → x = ${k + 1}.`], `Lỗi hay gặp: chỉ tìm được một nghiệm, bỏ sót x = ${k} (t = 0).`)],
        loai === "tong" ? `Tổng bằng ${2 * k + 1}.` : `Giá trị lớn nhất là ${k + 1}.`) };
  });
  // 99 cắt giấy
  add(10, "Bài 5. Phép nhân và phép chia số tự nhiên", "Bài toán quy luật (cắt giấy)", SGK + "Bài 5. Phép nhân và phép chia số tự nhiên", r => {
    const k = R(r, 3, 10), n = R(r, 5, 400), hoi = P(r, [0, 1]); const T = 1 + n * (k - 1);
    const q = hoi ? `Có 1 tờ giấy. Lần thứ nhất cắt tờ giấy đó thành ${k} mảnh. Mỗi lần sau, lấy một mảnh bất kì cắt thành ${k} mảnh. Sau ${n} lần cắt có tất cả bao nhiêu mảnh giấy?` : `Có 1 tờ giấy. Lần thứ nhất cắt tờ giấy đó thành ${k} mảnh. Mỗi lần sau, lấy một mảnh bất kì cắt thành ${k} mảnh. Sau bao nhiêu lần cắt thì có đúng ${NT(T)} mảnh?`;
    return { t: "num", q, a: hoi ? T : n, gy: `Mỗi lần cắt, một mảnh biến thành ${k} mảnh: số mảnh tăng thêm ${k - 1}.`, c: { k, n, hoi },
      lg: LG(`Sau mỗi lần cắt số mảnh tăng đúng ${k - 1}, nên số mảnh lập thành dãy cách đều.`, [
        S(`Mỗi lần cắt thêm ${M(`${k} - 1 = ${k - 1}`)} mảnh.`, `Bớt 1 mảnh, thêm ${k} mảnh: tăng ${k} − 1.`, `Xét một lần cắt.`, [`Trước: m mảnh; sau: m − 1 + ${k} = m + ${k - 1} mảnh.`]),
        S(`Sau n lần: ${M(`1 + ${k - 1} \\cdot n`)} mảnh.`, `Dãy cách đều: số đầu 1, khoảng cách ${k - 1}.`, `Ban đầu 1 mảnh, n lần tăng.`, [`Số mảnh = 1 + ${k - 1}n.`]),
        S(hoi ? M(`1 + ${k - 1} \\cdot ${n} = ${N(T)}`) : M(`1 + ${k - 1}n = ${N(T)}`) + `, ${M(`n = ${N(T - 1)} : ${k - 1} = ${n}`)}.`, hoi ? `Thay n.` : `Số hạng = tổng − số hạng kia; thừa số = tích : thừa số kia.`, hoi ? `Thay ${M(`n = ${n}`)}.` : `Giải tìm n.`, hoi ? [`${M(`${k - 1} \\cdot ${n} = ${N(T - 1)}`)}.`, `${M(`1 + ${N(T - 1)} = ${N(T)}`)}.`] : [`${M(`${k - 1}n = ${N(T)} - 1 = ${N(T - 1)}`)}.`, `${M(`n = ${n}`)}.`])],
        hoi ? `Có ${NT(T)} mảnh.` : `Sau ${n} lần cắt.`) };
  });
  // 100 đếm n ≤ N mà n^2 có chữ số tận cùng d
  add(10, "Bài 6. Luỹ thừa với số mũ tự nhiên", "Chữ số tận cùng của bình phương", SGK + "Bài 6. Luỹ thừa với số mũ tự nhiên", r => {
    const d = P(r, [0, 1, 4, 5, 6, 9]), Nn = R(r, 30, 3000); const okU = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9].filter(u => (u * u) % 10 === d); const n = cnt(1, Nn, x => (x * x) % 10 === d);
    return { t: "num", q: `Có bao nhiêu số tự nhiên n với ${M(`1 \\le n \\le ${N(Nn)}`)} mà ${M("n^2")} có chữ số tận cùng là ${d}?`, a: n, gy: `Chữ số tận cùng của ${M("n^2")} chỉ phụ thuộc chữ số tận cùng của n.`, c: { d, Nn },
      lg: LG(`Lập bảng chữ số tận cùng của ${M("u^2")} với u = 0, 1, …, 9.`, [
        S(`${M("n^2")} tận cùng ${d} khi n tận cùng là ${okU.join(" hoặc ")}.`, `Tận cùng của ${M("n \\cdot n")} = tận cùng của (tận cùng n)².`, `Tính ${M("u^2")} với u từ 0 đến 9.`, [`0→0, 1→1, 2→4, 3→9, 4→6, 5→5, 6→6, 7→9, 8→4, 9→1.`, `Chọn u có ${M("u^2")} tận cùng ${d}: ${okU.join(", ")}.`]),
        S(`Đếm các n ≤ ${NT(Nn)} có tận cùng ${okU.join(" hoặc ")}: ${n} số.`, `Các số có cùng chữ số tận cùng cách nhau 10.`, `Đếm từng loại tận cùng.`, okU.map(u => `Tận cùng ${u}: ${cnt(1, Nn, x => x % 10 === u)} số.`)),
        S(`Tổng: ${M(okU.map(u => cnt(1, Nn, x => x % 10 === u)).join(" + ") + " = " + n)}.`, `Cộng.`, `Cộng.`, [`${n} số.`])],
        `Có ${n} số.`) };
  });
  /* ======================= ĐĂNG KÝ VÀO GAME ======================= */
  const LOP = "6", CH = 0, TEN_CH = "Chương I. Tập hợp các số tự nhiên";
  MAU.forEach((m, i) => {
    m.id = LOP + "." + (CH + 1) + "." + String(i + 1).padStart(3, "0");
    m.g = r => { const q = m.f(r); delete q.c; q.tag = { lop: LOP, chuong: TEN_CH, bai: m.bai, dang: m.dang, muc: m.lv === 10 ? "VDC" : "VD", canh_gioi: m.lv, nguon: m.nguon, mau: m.id }; return q; };
  });
  window.VGTT_VDC = window.VGTT_VDC || {};
  window.VGTT_VDC[LOP + "-" + CH] = MAU;
  const G = window.GAME_DE && window.GAME_DE[LOP] && window.GAME_DE[LOP][CH];
  if (G && !G.vdc) { G.vdc = 1; MAU.forEach(m => G.lv[m.lv - 1].push(m.g)); }
})();
/* =====================================================================
   VẠN GIỚI TOÁN TIÊN – GÓI CÂU HỎI BÍ CẢNH "SỐ NGUYÊN"
   LỚP 6 – CHƯƠNG III. SỐ NGUYÊN (SGK Kết nối tri thức, tập một) – mã chương GAME_DE["6"][2]
   160 mẫu: cảnh giới 1–6 mỗi cảnh giới 10 mẫu (NB, TH); cảnh giới 7–9 mỗi cảnh giới 20 mẫu (VD);
   cảnh giới 10: 40 mẫu (VDC). Mỗi mẫu là hàm g(rng) sinh câu đổi số (≥ 100 bản khác nhau / mẫu).
   Lời giải 2 tầng: "Bước n: <bản ngắn> ⟦<bản siêu chi tiết>⟧" – web chỉ hiện bản ngắn,
   nút "Xem chi tiết" mở mọi khối ⟦…⟧.  q.gy = gợi ý 1 câu; q.tag = tag ẩn (xuất tài liệu).
   Th.S Nguyễn Văn Phùng – toanthayphung.vn – soạn 26/11/2026
   ===================================================================== */
(function () {
  "use strict";
  const H = window.VGH || {};
  const R = H.R || ((r, a, b) => a + Math.floor(r() * (b - a + 1)));
  const P = H.P || ((r, arr) => arr[Math.floor(r() * arr.length)]);
  const SH = H.SH || ((r, arr) => { const a = arr.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; });
  const M = s => "$" + s + "$";
  const uniq = (a, arr) => [...new Set(arr.map(String))].filter(x => x !== String(a));
  const N = x => { const s = String(x); return s.replace(/\d+/g, t => t.length > 4 ? t.replace(/\B(?=(\d{3})+(?!\d))/g, "\\,") : t); };
  const NT = x => { const s = String(x); return s.replace(/\d+/g, t => t.length > 4 ? t.replace(/\B(?=(\d{3})+(?!\d))/g, " ") : t); };
  const S = (ngan, ct, dt, lam, them) => ngan + " ⟦Công thức dùng: " + ct + "\nDùng thế nào: " + dt + "\nLàm chi tiết:\n" + lam.map(x => "• " + x).join("\n") + (them ? "\n" + them : "") + "⟧";
  const LG = (pt, steps, kl) => "Phân tích: " + pt + "\n" + steps.map((s, i) => "Bước " + (i + 1) + ": " + s).join("\n") + "\nKết luận: " + kl;
  const D3 = (a, arr, more) => { let d = uniq(a, arr); let k = 1; while (d.length < 3) { d = uniq(a, d.concat(more ? more(k) : [String(a) + k])); k++; } return d.slice(0, 3); };
  const gcd = (a, b) => { a = Math.abs(a); b = Math.abs(b); while (b) [a, b] = [b, a % b]; return a; };
  const divs = n => { n = Math.abs(n); const o = []; for (let i = 1; i <= n; i++) if (n % i === 0) o.push(i); return o; };
  const isP = n => { if (n < 2) return false; for (let i = 2; i * i <= n; i++) if (n % i === 0) return false; return true; };
  const sumR = (a, b) => (a + b) * (b - a + 1) / 2;
  /* ---------- số nguyên: cách viết ---------- */
  const Z = x => x < 0 ? "(" + N(x) + ")" : N(x);                 // số trong biểu thức: số âm đặt trong ngoặc
  const MZ = x => M(N(x));                                         // số đứng riêng
  const TD = arr => arr.map((x, i) => i === 0 ? N(x) : (x < 0 ? " - " + N(-x) : " + " + N(x))).join("");   // tổng đại số a - b + c
  const TC = arr => arr.map(Z).join(" + ");                        // tổng a + (-b) + c
  const TM = x => x < 0 ? "−" + (-x) : String(x);                 // số âm trong hình SVG
  const DAU = x => x > 0 ? "dương" : x < 0 ? "âm" : "bằng 0";
  /* ---------- quy tắc SGK KNTT 6 (Chương III) ---------- */
  const QT = {
    cong2am: `Muốn cộng hai số nguyên âm, ta cộng hai số đối của chúng rồi thêm dấu “−” đằng trước kết quả: ${M("(-m) + (-n) = -(m + n)")} với ${M("m, n \\in \\mathbb{N}^*")}.`,
    congkd: `Hai số nguyên đối nhau có tổng bằng 0. Muốn cộng hai số nguyên khác dấu (không đối nhau), ta tìm hiệu hai phần số tự nhiên của chúng (số lớn trừ số nhỏ) rồi đặt trước hiệu tìm được dấu của số có phần số tự nhiên lớn hơn.`,
    tru: `Muốn trừ số nguyên a cho số nguyên b, ta cộng a với số đối của b: ${M("a - b = a + (-b)")}.`,
    nhankd: `Muốn nhân hai số nguyên khác dấu, ta nhân hai phần số tự nhiên của chúng rồi đặt dấu “−” trước kết quả: ${M("m \\cdot (-n) = -(m \\cdot n)")}.`,
    nhancd: `Tích của hai số nguyên âm là một số nguyên dương: ${M("(-m) \\cdot (-n) = m \\cdot n")}.`,
    chia: `Phép chia hết hai số nguyên: chia hai phần số tự nhiên cho nhau; hai số cùng dấu thì thương dương, khác dấu thì thương âm.`,
    ngoac: `Khi bỏ dấu ngoặc có dấu “−” đằng trước, ta phải đổi dấu tất cả các số hạng trong ngoặc (“+” thành “−”, “−” thành “+”); khi bỏ dấu ngoặc có dấu “+” đằng trước thì giữ nguyên dấu các số hạng.`,
    uoc: `Nếu ${M("a = b \\cdot q")} (a, b, q là số nguyên, ${M("b \\ne 0")}) thì a chia hết cho b; khi đó a là bội của b và b là ước của a. Nếu b là ước của a thì ${M("-b")} cũng là ước của a.`,
    sosanh: `Trên trục số nằm ngang, điểm a nằm bên trái điểm b thì ${M("a < b")}. Mọi số nguyên âm nhỏ hơn 0 và nhỏ hơn mọi số nguyên dương; với ${M("m, n \\in \\mathbb{N}^*")}, nếu ${M("m > n")} thì ${M("-m < -n")}.`,
    pp: `Tính chất phân phối của phép nhân đối với phép cộng (phép trừ): ${M("a \\cdot (b + c) = a \\cdot b + a \\cdot c")}, ${M("a \\cdot (b - c) = a \\cdot b - a \\cdot c")}.`,
    daunhieu: `Tích có một số chẵn thừa số nguyên âm thì mang dấu “+”; có một số lẻ thừa số nguyên âm thì mang dấu “−”; có một thừa số bằng 0 thì tích bằng 0.`
  };
  // chi tiết của phép cộng a + b (trả về mảng dòng "Làm chi tiết")
  const lamCong = (a, b) => {
    const s = a + b;
    if (a >= 0 && b >= 0) return [`Hai số không âm: cộng như số tự nhiên: ${M(`${N(a)} + ${N(b)} = ${N(s)}`)}.`];
    if (a === 0 || b === 0) return [`Cộng với 0: ${M(`${Z(a)} + ${Z(b)} = ${N(s)}`)}.`];
    if (a < 0 && b < 0) return [`Hai số cùng âm. Số đối của chúng là ${N(-a)} và ${N(-b)}: ${M(`${N(-a)} + ${N(-b)} = ${N(-s)}`)}.`, `Thêm dấu “−”: ${M(`${Z(a)} + ${Z(b)} = ${N(s)}`)}.`];
    if (a === -b) return [`${M(N(a))} và ${M(N(b))} là hai số đối nhau nên tổng bằng 0.`];
    const pa = Math.abs(a), pb = Math.abs(b), big = pa > pb ? a : b;
    return [`Hai số khác dấu; phần số tự nhiên là ${N(pa)} và ${N(pb)}.`, `Hiệu (lớn trừ nhỏ): ${M(`${N(Math.max(pa, pb))} - ${N(Math.min(pa, pb))} = ${N(Math.abs(s))}`)}.`,
      `Số có phần số tự nhiên lớn hơn là ${M(N(big))} (${big > 0 ? "dương" : "âm"}), nên ${M(`${Z(a)} + ${Z(b)} = ${N(s)}`)}.`];
  };
  const ctCong = (a, b) => a < 0 && b < 0 ? QT.cong2am : (a >= 0 && b >= 0) ? "Cộng hai số nguyên dương như cộng hai số tự nhiên." : QT.congkd;
  const lamTru = (a, b) => [`Đổi phép trừ thành phép cộng với số đối: ${M(`${Z(a)} - ${Z(b)} = ${Z(a)} + ${Z(-b)}`)}.`, ...lamCong(a, -b)];
  const lamNhan = (a, b) => {
    const p = a * b;
    if (a === 0 || b === 0) return [`Có thừa số bằng 0 nên ${M(`${Z(a)} \\cdot ${Z(b)} = 0`)}.`];
    const pa = Math.abs(a), pb = Math.abs(b);
    return [`Nhân hai phần số tự nhiên: ${M(`${N(pa)} \\cdot ${N(pb)} = ${N(pa * pb)}`)}.`, (a < 0) === (b < 0) ? `Hai số cùng dấu nên tích dương: ${M(`${Z(a)} \\cdot ${Z(b)} = ${N(p)}`)}.` : `Hai số khác dấu nên đặt dấu “−”: ${M(`${Z(a)} \\cdot ${Z(b)} = ${N(p)}`)}.`];
  };
  const ctNhan = (a, b) => (a < 0) === (b < 0) ? QT.nhancd + " Tích hai số nguyên dương tính như số tự nhiên." : QT.nhankd;
  const lamChia = (a, b) => [`Chia hai phần số tự nhiên: ${M(`${N(Math.abs(a))} : ${N(Math.abs(b))} = ${N(Math.abs(a / b))}`)}.`, (a < 0) === (b < 0) ? `Hai số cùng dấu nên thương dương: ${M(`${Z(a)} : ${Z(b)} = ${N(a / b)}`)}.` : `Hai số khác dấu nên thương âm: ${M(`${Z(a)} : ${Z(b)} = ${N(a / b)}`)}.`];
  /* ---------- hình SVG ---------- */
  const SV = (w, h, body) => `<svg viewBox="0 0 ${w} ${h}" class="tc-fig" xmlns="http://www.w3.org/2000/svg" font-family="Times New Roman,serif" font-size="12">${body}</svg>`;
  const NV = "#0b1f5c", CY = "#22D1FD", DO = "#d9480f";
  const AR = `<defs><marker id="mt" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0,0 L10,5 L0,10 z" fill="${NV}"/></marker><marker id="mo" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0,0 L10,5 L0,10 z" fill="${DO}"/></marker></defs>`;
  // trục số: pts = [{v, ten, mau}], jumps = [{a, b, nhan}] (mũi tên cong phía trên), lab: "all" | bước nhãn
  const figTruc = (lo, hi, pts = [], jumps = [], opt = {}) => {
    const n = hi - lo, u = Math.max(9, Math.min(34, Math.floor(520 / n))), x0 = 30, W = n * u + 60, jh = j => 10 + 0.32 * Math.abs(j.b - j.a) * u, top = jumps.length ? 16 + Math.max(...jumps.slice(0, 6).map(jh)) : 18, Y = top + 22, Hh = Y + 34;
    const X = v => x0 + (v - lo) * u; let b = AR;
    b += `<line x1="${x0 - 14}" y1="${Y}" x2="${X(hi) + 22}" y2="${Y}" stroke="${NV}" stroke-width="1.6" marker-end="url(#mt)"/>`;
    const st = opt.buoc || (n <= 20 ? 1 : n <= 50 ? 5 : 10);
    for (let v = lo; v <= hi; v++) {
      const big = v % st === 0; if (u < 12 && !big && !pts.some(p => p.v === v)) continue;
      b += `<line x1="${X(v)}" y1="${Y - (big ? 5 : 3)}" x2="${X(v)}" y2="${Y + (big ? 5 : 3)}" stroke="${NV}" stroke-width="1.3"/>`;
      const hide = opt.an && opt.an.includes(v);
      if ((big || pts.some(p => p.v === v && p.so)) && !hide) b += `<text x="${X(v)}" y="${Y + 18}" text-anchor="middle" fill="${NV}">${TM(v * (opt.k || 1))}</text>`;
    }
    pts.forEach(p => { b += `<circle cx="${X(p.v)}" cy="${Y}" r="4" fill="${p.mau || DO}" stroke="${NV}" stroke-width="1"/>`; if (p.ten) b += `<text x="${X(p.v)}" y="${Y - 9}" text-anchor="middle" font-style="italic" font-weight="bold" fill="${NV}">${p.ten}</text>`; });
    jumps.slice(0, 6).forEach((j, i) => { const x1 = X(j.a), x2 = X(j.b), h = jh(j), xm = (x1 + x2) / 2; b += `<path d="M${x1},${Y - 6} Q${xm},${Y - 6 - 2 * h} ${x2},${Y - 6}" fill="none" stroke="${DO}" stroke-width="1.5" marker-end="url(#mo)"/>`; if (j.nhan) b += `<text x="${xm}" y="${Y - 9 - h}" text-anchor="middle" fill="${DO}" font-size="11">${j.nhan}</text>`; });
    return SV(W, Hh, b);
  };
  // thang đo dọc (độ cao so với mực nước biển / tầng / mực nước / nhiệt kế)
  const thang = (lo, hi, step, items, kieu) => {
    const Hs = 210, y0 = 16, Y = v => y0 + (hi - v) / (hi - lo) * Hs, W = 300; let b = AR;
    const xA = kieu === "nhiet" ? 52 : 60;
    if (kieu === "bien") { b += `<rect x="${xA - 30}" y="${Y(0)}" width="${W - xA + 20}" height="${Y(lo) - Y(0) + 6}" fill="${CY}" fill-opacity="0.35"/><line x1="${xA - 30}" y1="${Y(0)}" x2="${W - 10}" y2="${Y(0)}" stroke="${NV}" stroke-width="1.6" stroke-dasharray="6 4"/><text x="${W - 12}" y="${Y(0) - 5}" text-anchor="end" fill="${NV}">mực nước biển (0 m)</text>`; }
    if (kieu === "nuoc") { const t = items.length ? items[items.length - 1].v : 0; b += `<rect x="${xA + 8}" y="${Y(Math.max(lo, Math.min(hi, t)))}" width="120" height="${Y(lo) - Y(Math.max(lo, Math.min(hi, t)))}" fill="${CY}" fill-opacity="0.35"/><line x1="${xA}" y1="${Y(0)}" x2="${xA + 150}" y2="${Y(0)}" stroke="${NV}" stroke-width="1.4" stroke-dasharray="6 4"/><text x="${xA + 152}" y="${Y(0) + 4}" fill="${NV}">mực chuẩn 0</text><rect x="${xA + 8}" y="${y0 - 4}" width="120" height="${Hs + 8}" fill="none" stroke="${NV}" stroke-width="1.6"/>`; }
    if (kieu === "nhiet") { const t = items.length ? items[items.length - 1].v : lo; b += `<rect x="${xA - 8}" y="${y0 - 6}" width="16" height="${Hs + 12}" rx="8" fill="#fff" stroke="${NV}" stroke-width="1.6"/><circle cx="${xA}" cy="${y0 + Hs + 18}" r="12" fill="${CY}" fill-opacity="0.85" stroke="${NV}" stroke-width="1.6"/><rect x="${xA - 4}" y="${Y(t)}" width="8" height="${y0 + Hs + 8 - Y(t)}" fill="${CY}" fill-opacity="0.85"/><text x="${xA}" y="${y0 - 10}" text-anchor="middle" fill="${NV}">°C</text>`; }
    b += `<line x1="${xA}" y1="${Y(hi) - 4}" x2="${xA}" y2="${Y(lo) + 4}" stroke="${NV}" stroke-width="1.4"/>`;
    for (let v = lo; v <= hi; v += step) { b += `<line x1="${xA - 5}" y1="${Y(v)}" x2="${xA + (kieu === "nhiet" ? -1 : 5)}" y2="${Y(v)}" stroke="${NV}" stroke-width="1.2"/><text x="${xA - (kieu === "nhiet" ? 13 : 9)}" y="${Y(v) + 4}" text-anchor="end" fill="${NV}">${TM(v)}</text>`; }
    const used = [];
    items.forEach(it => { let ty = Y(it.v); while (used.some(u => Math.abs(u - ty) < 14)) ty += 14; used.push(ty); const x2 = xA + (kieu === "nhiet" ? 12 : kieu === "nuoc" ? 10 : 6);
      b += `<circle cx="${xA}" cy="${Y(it.v)}" r="3.5" fill="${DO}" stroke="${NV}" stroke-width="1"/><line x1="${x2 + 2}" y1="${Y(it.v)}" x2="${xA + 150}" y2="${ty}" stroke="${NV}" stroke-width="0.9" stroke-dasharray="3 3"/><text x="${xA + 154}" y="${ty + 4}" fill="${NV}">${it.ten}</text>`; });
    return SV(W + 60, Hs + (kieu === "nhiet" ? 50 : 34), b);
  };
  const nice = (lo, hi, k = 8) => { const raw = (hi - lo) / k, c = [1, 2, 5, 10, 20, 25, 50, 100, 200, 250, 500, 1000, 2000, 5000]; const st = c.find(x => x >= raw) || 5000; return [Math.floor(lo / st) * st, Math.ceil(hi / st) * st, st]; };
  const figBien = items => { const vs = items.map(i => i.v).concat([0]); const [lo, hi, st] = nice(Math.min(...vs), Math.max(...vs)); return thang(lo, hi, st, items, "bien"); };
  const figNhiet = items => { const vs = items.map(i => i.v).concat([0]); let [lo, hi, st] = nice(Math.min(...vs) - 1, Math.max(...vs) + 1, 10); return thang(lo, hi, st, items, "nhiet"); };
  const figNuoc = items => { const vs = items.map(i => i.v).concat([0]); const [lo, hi, st] = nice(Math.min(...vs) - 2, Math.max(...vs) + 2); return thang(lo, hi, st, items, "nuoc"); };
  // toà nhà: tầng lo..hi (tầng âm là tầng hầm), marks = [{v, ten}]
  const figTang = (lo, hi, marks) => {
    const h = Math.max(13, Math.min(22, Math.floor(230 / (hi - lo + 1)))), W = 300, x0 = 70, w = 70, top = 14, Y = f => top + (hi - f) * h; let b = AR;
    for (let f = lo; f <= hi; f++) { b += `<rect x="${x0}" y="${Y(f)}" width="${w}" height="${h}" fill="${f < 0 ? CY : "#fff"}" fill-opacity="${f < 0 ? 0.35 : 1}" stroke="${NV}" stroke-width="1.2"/><text x="${x0 - 8}" y="${Y(f) + h / 2 + 4}" text-anchor="end" fill="${NV}">${f === 0 ? "0 (trệt)" : TM(f)}</text>`; }
    b += `<line x1="${x0 - 60}" y1="${Y(-1)}" x2="${x0 + w + 30}" y2="${Y(-1)}" stroke="${NV}" stroke-width="2.2"/><text x="${x0 + w + 32}" y="${Y(-1) + 4}" fill="${NV}">mặt đất</text>`;
    marks.forEach((m, i) => { const y = Y(m.v) + h / 2; b += `<circle cx="${x0 + w / 2}" cy="${y}" r="4" fill="${DO}"/><line x1="${x0 + w + 4}" y1="${y}" x2="${x0 + w + 40}" y2="${y + (i % 2 ? 6 : -6)}" stroke="${NV}" stroke-width="0.9" stroke-dasharray="3 3"/><text x="${x0 + w + 44}" y="${y + (i % 2 ? 10 : -2)}" fill="${NV}">${m.ten}</text>`; });
    return SV(W + 40, Y(lo) + h + 10, b);
  };
  // bảng số liệu: rows[0] là hàng đầu (nền xanh nhạt)
  const figBang = (rows, opt = {}) => {
    const nc = Math.max(...rows.map(r => r.length)), cw = Array.from({ length: nc }, (_, j) => Math.max(36, ...rows.map(r => String(r[j] == null ? "" : r[j]).length * 6.6 + 14)));
    const rh = 24, W = cw.reduce((s, x) => s + x, 0) + 4, Hh = rows.length * rh + 4; let b = "", y = 2;
    rows.forEach((r, i) => { let x = 2; for (let j = 0; j < nc; j++) { b += `<rect x="${x}" y="${y}" width="${cw[j]}" height="${rh}" fill="${i === 0 || (opt.cot0 && j === 0) ? "#d7f0fb" : "#fff"}" stroke="${NV}" stroke-width="1.2"/><text x="${x + cw[j] / 2}" y="${y + 16}" text-anchor="middle" fill="${NV}"${i === 0 ? ' font-weight="bold"' : ""}>${String(r[j] == null ? "" : r[j]).replace(/-(\d)/g, "−$1")}</text>`; x += cw[j]; } y += rh; });
    return SV(W, Hh, b);
  };
  const MAU = [];
  const add = (lv, k, bai, dang, nguon, f) => MAU.push({ lv, bai, dang, nguon, f: r => { for (let t = 0; t < 400; t++) { const q = f(r); if (q) { q.c = Object.assign({}, q.c || {}, { mk: k }); return q; } } throw new Error("khong sinh duoc " + k); } });
  const B13 = "Bài 13. Tập hợp các số nguyên", B14 = "Bài 14. Phép cộng và phép trừ số nguyên", B15 = "Bài 15. Quy tắc dấu ngoặc", B16 = "Bài 16. Phép nhân số nguyên", B17 = "Bài 17. Phép chia hết. Ước và bội của một số nguyên", BCC = "Bài tập cuối chương III";
  const SGK = b => "Phát triển từ dạng toán SGK Toán 6 KNTT – " + b;
  const AP = (k, cau) => `Phát triển từ Đề số ${String(k).padStart(2, "0")} (${cau}), bộ 15 đề KSCL cuối HK1 Toán 6 năm học 2026–2027 – Trạm Toán Aplus (thcs.toanmath.com)`;
  const HN = (t, cau) => `Phát triển từ đề cuối HK1 Toán 6 năm 2025–2026 trường THCS ${t} – Hà Nội (${cau})`;
  /* ======================= CẢNH GIỚI 1 – NHẬN BIẾT ======================= */
  const DC = "^{\\circ}\\text{C}";
  // 001 nhiệt độ dưới 0 °C
  add(1, "nhiet-duoi0", B13, "Số nguyên âm biểu thị nhiệt độ", HN("Lý Sơn", "Câu 1"), r => {
    const tp = P(r, ["Mát-xcơ-va", "Sa Pa", "Bắc Kinh", "Xơ-un", "Ôt-ta-oa", "Hen-xin-ki", "Mẫu Sơn", "Cáp Nhĩ Tân"]), x = R(r, 2, 35), duoi = r() < 0.75, v = duoi ? -x : x;
    const a = M(v + DC), d = D3(a, [M(-v + DC), M((duoi ? -(x + 1) : x + 1) + DC), M((duoi ? x + 1 : -(x + 1)) + DC)]);
    return { t: "mc", q: `Một ngày mùa đông, nhiệt độ ở ${tp} là ${x} độ ${duoi ? "dưới" : "trên"} ${M("0" + DC)} (nhiệt kế ở hình bên). Số nguyên biểu thị nhiệt độ đó là`, a, d,
      gy: `Nhiệt độ dưới ${M("0" + DC)} viết bằng số nguyên âm (có dấu “−”), trên ${M("0" + DC)} viết bằng số nguyên dương.`, c: { x, duoi },
      fig: figNhiet([{ v, ten: `${tp}: ?` }]),
      lg: LG(`Số nguyên âm dùng để chỉ nhiệt độ dưới ${M("0" + DC)}.`, [
        S(`${x} độ ${duoi ? "dưới" : "trên"} ${M("0" + DC)} viết là ${M(v + DC)}.`, `Nhiệt độ dưới ${M("0" + DC)} được biểu thị bằng số nguyên âm: ${M("m")} độ dưới ${M("0" + DC)} viết là ${M("-m" + DC)}; nhiệt độ trên ${M("0" + DC)} viết bằng số nguyên dương.`,
          `Đọc chữ “${duoi ? "dưới" : "trên"}” để chọn dấu.`, [`Phần số là ${x}.`, duoi ? `Vì ở dưới ${M("0" + DC)} nên thêm dấu “−”: ${M(v + DC)}.` : `Vì ở trên ${M("0" + DC)} nên giữ số dương: ${M(v + DC)}.`, `Trên nhiệt kế, vạch chỉ nằm ${duoi ? "dưới" : "trên"} vạch 0, khớp với kết quả.`],
          `Lỗi hay gặp: quên dấu “−” khi nhiệt độ ở dưới ${M("0" + DC)}.`)],
        `Chọn ${M(v + DC)}.`) };
  });
  // 002 độ cao dưới mực nước biển
  add(1, "bien-docao", B13, "Số nguyên âm biểu thị độ cao", HN("Phúc Đồng", "Bài 1"), r => {
    const duoi = r() < 0.75, vt = duoi ? P(r, ["Một tàu ngầm", "Một thợ lặn", "Một rạn san hô", "Một xác tàu đắm", "Một đàn cá"]) : P(r, ["Một máy bay", "Một đỉnh núi", "Một khinh khí cầu", "Một chú chim hải âu"]);
    const x = duoi ? R(r, 5, 400) : R(r, 20, 3000), v = duoi ? -x : x;
    const a = M(N(v) + "\\text{ m}"), d = D3(a, [M(N(-v) + "\\text{ m}"), M(N(duoi ? -(x + 10) : x + 10) + "\\text{ m}"), M(N(duoi ? x + 10 : -(x + 10)) + "\\text{ m}")]);
    return { t: "mc", q: `${vt} ở ${duoi ? "độ sâu" : "độ cao"} ${NT(x)} m ${duoi ? "dưới" : "trên"} mực nước biển (hình bên). Độ cao của ${vt.slice(4).trim()} so với mực nước biển được biểu thị bởi số nguyên nào?`, a, d,
      gy: `Mực nước biển ứng với 0 m; dưới mực nước biển dùng số âm.`, c: { x, duoi },
      fig: figBien([{ v, ten: `${vt.slice(4).trim()}: ?` }]),
      lg: LG(`Lấy mực nước biển làm mốc 0 m: phía trên ứng với số dương, phía dưới ứng với số âm.`, [
        S(`${duoi ? "Dưới" : "Trên"} mực nước biển ${NT(x)} m: độ cao là ${M(N(v) + "\\text{ m}")}.`, `Độ cao dưới mực nước biển được biểu thị bằng số nguyên âm (ví dụ ${M("-50 \\text{ m}")} là 50 m dưới mực nước biển).`,
          `Xác định vật ở trên hay dưới mực nước biển, rồi chọn dấu.`, [`Phần số là ${NT(x)}.`, duoi ? `Vật ở dưới mực nước biển nên độ cao là số âm: ${M(N(v))} m.` : `Vật ở trên mực nước biển nên độ cao là số dương: ${M(N(v))} m.`],
          `Lỗi hay gặp: “độ sâu ${NT(x)} m” vẫn là độ cao ${M(N(-x))} m – độ sâu dương nhưng độ cao âm.`)],
        `Chọn ${M(N(v) + "\\text{ m}")}.`) };
  });
  // 003 số đối
  add(1, "so-doi", B13, "Số đối của một số nguyên", AP(2, "Câu 1"), r => {
    let x = R(r, 1, 999) * (r() < 0.6 ? -1 : 1);
    const a = M(N(-x)), d = D3(a, [M(N(x)), M("0"), M(N(-2 * x))]); const cach = P(r, [0, 1]);
    return { t: "mc", q: cach ? `Số đối của số nguyên ${M(N(x))} là` : `Trên trục số, điểm biểu diễn số đối của ${M(N(x))} là điểm biểu diễn số nào?`, a, d,
      gy: `Số đối của a là ${M("-a")}: đổi dấu của a.`, c: { x },
      lg: LG(`Hai số đối nhau nằm ở hai phía của điểm 0 và cách đều điểm 0.`, [
        S(`Số đối của ${M(N(x))} là ${M(N(-x))}.`, `Số đối của số nguyên a kí hiệu là ${M("-a")}; số đối của ${M("-a")} là a; số đối của 0 là 0.`,
          `Đổi dấu ${M(N(x))}.`, [x < 0 ? `${M(N(x))} là số âm, đổi dấu thành số dương ${M(N(-x))}.` : `${M(N(x))} là số dương, đổi dấu thành số âm ${M(N(-x))}.`, `Kiểm tra: ${M(`${Z(x)} + ${Z(-x)} = 0`)}.`],
          `Mẹo nhớ: hai số đối nhau có tổng bằng 0.`)],
        `Chọn ${M(N(-x))}.`) };
  });
  // 004 thuộc / không thuộc N, Z
  add(1, "tf-thuoc", B13, "Kí hiệu thuộc tập hợp số nguyên", SGK(B13), r => {
    const v = R(r, -99, 99), ty = R(r, 0, 5); let st, ok;
    if (ty === 0) { st = M(`${N(v)} \\in \\mathbb{N}`); ok = v >= 0; }
    if (ty === 1) { st = M(`${N(v)} \\in \\mathbb{Z}`); ok = true; }
    if (ty === 2) { st = M(`${N(v)} \\notin \\mathbb{N}`); ok = v < 0; }
    if (ty === 3) { st = M(`${N(v)} \\notin \\mathbb{Z}`); ok = false; }
    if (ty === 4) { st = `${M(N(v))} là số nguyên âm`; ok = v < 0; }
    if (ty === 5) { st = `${M(N(v))} là số nguyên dương`; ok = v > 0; }
    return { t: "tf", q: `Khẳng định sau đúng hay sai: “${st}”?`, a: ok, gy: `${M("\\mathbb{N}")} chỉ gồm các số 0; 1; 2; …; ${M("\\mathbb{Z}")} gồm cả số nguyên âm, số 0 và số nguyên dương.`, c: { v, ty },
      lg: LG(`Nhớ tập ${M("\\mathbb{Z} = \\{\\dots; -2; -1; 0; 1; 2; \\dots\\}")} gồm số nguyên âm, số 0 và số nguyên dương; ${M("\\mathbb{N}")} không có số âm.`, [
        S(`${M(N(v))} là ${v > 0 ? "số nguyên dương" : v < 0 ? "số nguyên âm" : "số 0 (không âm, không dương)"}.`, `Số nguyên âm có dấu “−” đằng trước (${M("-1; -2; \\dots")}); số 0 không phải số nguyên âm, cũng không phải số nguyên dương; ${M("\\mathbb{N} \\subset \\mathbb{Z}")}.`,
          `Xem dấu của ${M(N(v))}.`, [v < 0 ? `${M(N(v))} có dấu “−” nên là số nguyên âm: thuộc ${M("\\mathbb{Z}")}, không thuộc ${M("\\mathbb{N}")}.` : v > 0 ? `${M(N(v))} là số nguyên dương: vừa thuộc ${M("\\mathbb{N}")}, vừa thuộc ${M("\\mathbb{Z}")}.` : `0 thuộc cả ${M("\\mathbb{N}")} và ${M("\\mathbb{Z}")}.`]),
        S(`Khẳng định “${st}” là ${ok ? "ĐÚNG" : "SAI"}.`, `Kí hiệu ${M("\\in")}: thuộc; ${M("\\notin")}: không thuộc.`, `So khẳng định với kết quả Bước 1.`, [`Khẳng định ${ok ? "khớp" : "không khớp"} với Bước 1.`])],
        `Khẳng định ${ok ? "đúng" : "sai"}.`) };
  });
  // 005 đọc số trên trục số
  add(1, "doc-truc", B13, "Biểu diễn số nguyên trên trục số", SGK(B13), r => {
    const lo = -R(r, 7, 12), hi = R(r, 4, 8); let v, b; do { v = R(r, lo + 1, -1); b = R(r, lo + 1, hi - 1); } while (b === v || b === 0 || Math.abs(b - v) < 2);
    const [ta, tb] = P(r, [["A", "B"], ["M", "N"], ["C", "D"], ["P", "Q"], ["E", "F"], ["H", "K"]]);
    const an = []; for (let x = lo; x <= hi; x++) if (x !== 0) an.push(x);
    return { t: "num", q: `Trên trục số ở hình bên (mỗi vạch cách nhau 1 đơn vị), điểm ${tb} biểu diễn số ${M(N(b))}. Điểm ${ta} biểu diễn số nguyên nào?`, a: v,
      gy: `Đếm số vạch từ điểm 0 đến điểm ${ta}; bên trái điểm 0 là số âm.`, c: { v, b, lo, hi },
      fig: figTruc(lo, hi, [{ v, ten: ta }, { v: b, ten: tb, mau: "#fff" }], [], { an }),
      lg: LG(`Trên trục số nằm ngang, các số nguyên âm nằm bên trái điểm 0; điểm nằm bên trái 0 cách 0 đúng m vạch biểu diễn số ${M("-m")}.`, [
        S(`${ta} nằm bên trái 0, cách 0 đúng ${-v} vạch.`, `Mỗi vạch ứng với 1 đơn vị; điểm 0 là gốc.`, `Đếm từ 0 sang trái đến ${ta}.`, [`Từ 0 sang trái lần lượt là ${M("-1; -2; \\dots")}.`, `Đếm được ${-v} vạch.`, `Kiểm tra với điểm ${tb}: ${tb} cách 0 đúng ${Math.abs(b)} vạch về phía ${b > 0 ? "phải" : "trái"}, đúng là ${M(N(b))}.`]),
        S(`${ta} biểu diễn số ${M(N(v))}.`, `Điểm bên trái 0 cách 0 m đơn vị biểu diễn ${M("-m")}.`, `Gắn dấu “−” vì ${ta} ở bên trái 0.`, [`${M(`m = ${-v}`)} nên số cần tìm là ${M(N(v))}.`], `Lỗi hay gặp: đếm cả vạch 0 nên lệch 1 đơn vị.`)],
        `Điểm ${ta} biểu diễn số ${M(N(v))}.`) };
  });
  // 006 số nhỏ nhất / lớn nhất trong 4 số
  add(1, "min-max", B13, "So sánh, tìm số nhỏ nhất – lớn nhất", AP(9, "Câu 2"), r => {
    const s = new Set(); while (s.size < 4) s.add(R(r, -60, 40)); const arr = [...s]; if (arr.filter(x => x < 0).length < 2) return null;
    const nho = r() < 0.6, a = nho ? Math.min(...arr) : Math.max(...arr), srt = arr.slice().sort((x, y) => x - y);
    return { t: "mc", q: `Cho bốn số nguyên ${arr.map(x => M(N(x))).join("; ")}. Trong các số đó, số ${nho ? "nhỏ nhất" : "lớn nhất"} là`, a: M(N(a)), d: arr.filter(x => x !== a).map(x => M(N(x))),
      gy: `Số âm nhỏ hơn 0 và nhỏ hơn số dương; trong hai số âm, số nào có phần số tự nhiên lớn hơn thì nhỏ hơn.`, c: { arr, nho },
      lg: LG(`Sắp xếp các số theo thứ tự tăng dần rồi lấy số ${nho ? "đầu tiên" : "cuối cùng"}.`, [
        S(`Thứ tự tăng dần: ${srt.map(x => M(N(x))).join(" ; ")}.`, QT.sosanh, `Xếp số âm trước (số âm có phần số tự nhiên lớn hơn đứng trước), rồi đến 0, rồi số dương.`,
          [`Các số âm: ${srt.filter(x => x < 0).map(x => M(N(x))).join("; ")} (phần số tự nhiên càng lớn thì số càng nhỏ).`, `Các số không âm: ${srt.filter(x => x >= 0).map(x => M(N(x))).join("; ") || "không có"}.`]),
        S(`Số ${nho ? "nhỏ nhất" : "lớn nhất"} là ${M(N(a))}.`, `Số đứng ${nho ? "đầu" : "cuối"} dãy tăng dần là số ${nho ? "nhỏ nhất" : "lớn nhất"}.`, `Đọc kết quả.`, [`${M(N(a))}.`])],
        `Chọn ${M(N(a))}.`) };
  });
  // 007 sắp xếp tăng / giảm
  add(1, "order-so", B13, "Sắp xếp các số nguyên", HN("Giang Biên", "Câu 5"), r => {
    const s = new Set(); while (s.size < 5) s.add(R(r, -99, 99)); const arr = [...s]; if (arr.filter(x => x < 0).length < 2 || arr.filter(x => x >= 0).length < 1) return null;
    const tang = r() < 0.5, o = arr.slice().sort((x, y) => tang ? x - y : y - x);
    return { t: "order", q: `Sắp xếp các số nguyên sau theo thứ tự ${tang ? "tăng dần" : "giảm dần"}.`, items: o.map(x => M(N(x))),
      gy: `Số âm < 0 < số dương; hai số âm: số có phần số tự nhiên lớn hơn thì nhỏ hơn.`, c: { arr, tang },
      lg: LG(`Chia thành nhóm số âm và nhóm số không âm, so sánh trong từng nhóm.`, [
        S(`Nhóm số âm (tăng dần): ${o.filter(x => x < 0).sort((x, y) => x - y).map(x => M(N(x))).join("; ")}.`, QT.sosanh, `Với số âm: phần số tự nhiên lớn hơn thì số nhỏ hơn.`, o.filter(x => x < 0).sort((x, y) => x - y).map(x => `${M(N(x))} có phần số tự nhiên ${-x}.`)),
        S(`Thứ tự ${tang ? "tăng" : "giảm"} dần: ${o.map(x => M(N(x))).join(" ; ")}.`, `Mọi số âm đều nhỏ hơn 0 và nhỏ hơn mọi số dương.`, `Ghép nhóm âm rồi đến nhóm không âm${tang ? "" : ", sau đó viết ngược lại"}.`, [`${o.map(x => M(N(x))).join(", ")}.`])],
        `${o.map(x => M(N(x))).join(" ; ")}.`) };
  });
  // 008 năm trước Công nguyên
  add(1, "nam-tcn", B13, "Số nguyên âm biểu thị năm trước Công nguyên", SGK(B13), r => {
    const x = R(r, 100, 999), truoc = r() < 0.7, v = truoc ? -x : x;
    const vat = P(r, ["Một đồng tiền cổ được đúc vào", "Một bức tượng cổ được tạc vào", "Một tấm bia đá được dựng vào", "Một con thuyền cổ được đóng vào", "Một bản đồ cổ được vẽ vào", "Một chiếc trống đồng được đúc vào"]);
    return { t: "num", q: `${vat} năm ${x} ${truoc ? "trước" : "sau"} Công nguyên. Số nguyên biểu thị năm đó là bao nhiêu?`, a: v,
      gy: `Năm trước Công nguyên viết bằng số nguyên âm.`, c: { x, truoc },
      lg: LG(`Lấy năm bắt đầu Công nguyên làm mốc: các năm trước mốc biểu thị bằng số âm, sau mốc bằng số dương.`, [
        S(`Năm ${x} ${truoc ? "trước" : "sau"} Công nguyên viết là ${M(N(v))}.`, `Năm m trước Công nguyên được biểu thị bằng số nguyên âm ${M("-m")}; năm m (sau Công nguyên) là số dương m.`, `Xem chữ “${truoc ? "trước" : "sau"}” để chọn dấu.`, [truoc ? `Trước Công nguyên nên thêm dấu “−”: ${M(N(v))}.` : `Sau Công nguyên nên giữ nguyên số dương: ${M(N(v))}.`],
          `Mẹo nhớ: giống trục thời gian, quá khứ xa hơn mốc 0 nằm bên trái (số âm).`)],
        `Năm đó được biểu thị bởi số ${M(N(v))}.`) };
  });
  // 009 kéo thả: ý nghĩa số nguyên âm
  add(1, "fill-y-nghia", B13, "Ý nghĩa của số nguyên âm trong thực tế", SGK(B13), r => {
    const ctx = P(r, [["Lãi", "triệu đồng", "Lỗ", "triệu đồng"], ["Có", "nghìn đồng", "Nợ", "nghìn đồng"], ["Cao hơn mực nước biển", "m", "Thấp hơn mực nước biển", "m"], ["Trên 0 °C", "độ", "Dưới 0 °C", "độ"], ["Sau Công nguyên", "năm thứ", "Trước Công nguyên", "năm thứ"]]);
    const a = R(r, 2, 99); let b; do { b = R(r, 2, 99); } while (b === a); const am1 = r() < 0.5;
    const s1 = am1 ? -b : a, s2 = am1 ? a : -b;
    const t1 = am1 ? `${ctx[2]} ${b} ${ctx[3]}` : `${ctx[0]} ${a} ${ctx[1]}`, t2 = am1 ? `${ctx[0]} ${a} ${ctx[1]}` : `${ctx[2]} ${b} ${ctx[3]}`;
    const ex = uniq("", [-s1, -s2, a + b].map(x => M(N(x)))).filter(z => z !== M(N(s1)) && z !== M(N(s2))).slice(0, 3);
    return { t: "fill", q: `Kéo số nguyên thích hợp vào ô trống. ${t1} được biểu thị là [[1]]; ${t2} được biểu thị là [[2]].`, slots: [M(N(s1)), M(N(s2))], extra: ex,
      gy: `Đại lượng “${ctx[2].toLowerCase()}” dùng số âm, “${ctx[0].toLowerCase()}” dùng số dương.`, c: { a, b, am1 },
      lg: LG(`Hai đại lượng ngược nhau: một đại lượng dùng số dương, đại lượng ngược lại dùng số âm.`, [
        S(`${ctx[0]} ${a} → ${M(N(a))}; ${ctx[2].toLowerCase()} ${b} → ${M(N(-b))}.`, `Số nguyên âm dùng để biểu thị các đại lượng có hướng ngược với đại lượng được quy ước là dương (lỗ, nợ, dưới mực nước biển, dưới 0 °C, trước Công nguyên).`,
          `Xác định đại lượng nào mang dấu “−”.`, [`“${ctx[0]}” quy ước là dương: ${M(N(a))}.`, `“${ctx[2]}” là đại lượng ngược lại: ${M(N(-b))}.`])],
        `Ô 1: ${M(N(s1))}; ô 2: ${M(N(s2))}.`) };
  });
  // 010 số liền trước, liền sau
  add(1, "lien-truoc-sau", B13, "Số nguyên liền trước, liền sau", SGK(B13), r => {
    const x = -R(r, 2, 500), sau = r() < 0.5, v = sau ? x + 1 : x - 1;
    const a = M(N(v)), d = D3(a, [M(N(sau ? x - 1 : x + 1)), M(N(-v)), M(N(-x + (sau ? 1 : -1)))]);
    return { t: "mc", q: `Số nguyên liền ${sau ? "sau" : "trước"} của ${M(N(x))} là`, a, d,
      gy: `Liền sau là cộng thêm 1 (đi sang phải trên trục số), liền trước là bớt đi 1 (đi sang trái).`, c: { x, sau },
      lg: LG(`Trên trục số, số liền sau nằm ngay bên phải, số liền trước nằm ngay bên trái.`, [
        S(`Liền ${sau ? "sau" : "trước"} của ${M(N(x))} là ${M(`${N(x)} ${sau ? "+" : "-"} 1 = ${N(v)}`)}.`, `Số liền sau của a là ${M("a + 1")}; số liền trước của a là ${M("a - 1")}.`,
          `Với số âm, đi sang phải thì phần số tự nhiên giảm, sang trái thì tăng.`, [sau ? `Đi sang phải 1 đơn vị từ ${M(N(x))}: được ${M(N(v))} (gần 0 hơn).` : `Đi sang trái 1 đơn vị từ ${M(N(x))}: được ${M(N(v))} (xa 0 hơn).`],
          `Lỗi hay gặp: nghĩ số liền sau của ${M(N(x))} là ${M(N(x - 1))} vì “${-x + 1} lớn hơn ${-x}”.`)],
        `Chọn ${M(N(v))}.`) };
  });
  /* ======================= CẢNH GIỚI 2 – NHẬN BIẾT ======================= */
  // 011 so sánh hai số nguyên âm
  add(2, "ss-2am", B13, "So sánh hai số nguyên âm", AP(4, "Câu 5"), r => {
    const m = R(r, 2, 99); let n; do { n = R(r, 1, 99); } while (n === m); const s = -Math.max(m, n), l = -Math.min(m, n);
    const a = M(`${N(s)} < ${N(l)}`), d = [M(`${N(s)} > ${N(l)}`), M(`${N(l)} < ${N(s)}`), M(`${N(s)} > 0`)];
    return { t: "mc", q: `Khẳng định nào sau đây đúng?`, a, d, gy: `Hai số âm: số nào có phần số tự nhiên lớn hơn thì nhỏ hơn.`, c: { m, n },
      lg: LG(`So sánh hai số âm bằng phần số tự nhiên của chúng (theo quy tắc ngược lại).`, [
        S(`${Math.max(m, n)} > ${Math.min(m, n)} nên ${M(`${N(s)} < ${N(l)}`)}.`, QT.sosanh, `Áp dụng với hai số ${M(N(s))}, ${M(N(l))}.`,
          [`Phần số tự nhiên: ${Math.max(m, n)} và ${Math.min(m, n)}.`, `${M(`${Math.max(m, n)} > ${Math.min(m, n)}`)} nên ${M(`${N(s)} < ${N(l)}`)}.`, `Trên trục số, ${M(N(s))} nằm bên trái ${M(N(l))}.`, `Số âm luôn nhỏ hơn 0 nên “${M(`${N(s)} > 0`)}” sai.`],
          `Lỗi hay gặp: so sánh như số tự nhiên và kết luận ${M(`${N(s)} > ${N(l)}`)}.`)],
        `Chọn ${M(`${N(s)} < ${N(l)}`)}.`) };
  });
  // 012 đếm số nguyên trong khoảng
  add(2, "dem-khoang", B13, "Đếm số nguyên thoả mãn bất đẳng thức kép", SGK(B13), r => {
    const a = R(r, 1, 40), b = R(r, 1, 40), sl = P(r, [0, 1]), sr = P(r, [0, 1]);
    const f = sl ? -a + 1 : -a, l = sr ? b - 1 : b, n = l - f + 1;
    return { t: "num", q: `Có bao nhiêu số nguyên x thoả mãn ${M(`${N(-a)} ${sl ? "<" : "\\le"} x ${sr ? "<" : "\\le"} ${b}`)}?`, a: n,
      gy: `Tìm số nguyên nhỏ nhất và lớn nhất thoả mãn, rồi đếm cả số 0.`, c: { a, b, sl, sr },
      lg: LG(`Các số nguyên thoả mãn là các số liên tiếp từ ${M(N(f))} đến ${M(N(l))}.`, [
        S(`x nhỏ nhất là ${M(N(f))}, lớn nhất là ${M(N(l))}.`, `Dấu “<” không lấy đầu mút, dấu “${M("\\le")}” lấy cả đầu mút.`, `Đọc hai đầu.`, [`Bên trái: ${sl ? `không lấy ${M(N(-a))}, bắt đầu từ ${M(N(f))}` : `lấy cả ${M(N(-a))}`}.`, `Bên phải: ${sr ? `không lấy ${b}, kết thúc ở ${l}` : `lấy cả ${b}`}.`]),
        S(`Số các số nguyên: ${M(`${l} - (${N(f)}) + 1 = ${n}`)}.`, `Số các số nguyên liên tiếp từ p đến q là ${M("q - p + 1")}.`, `Hoặc đếm: ${-f > 0 ? -f : 0} số âm, số 0 và ${l > 0 ? l : 0} số dương.`, [`Số âm: từ ${M(N(f))} đến ${M("-1")} có ${f < 0 ? -f : 0} số.`, `Số 0: 1 số.`, `Số dương: từ 1 đến ${l} có ${l} số.`, `Tổng: ${M(`${f < 0 ? -f : 0} + 1 + ${l} = ${n}`)}.`], `Lỗi hay gặp: quên đếm số 0.`)],
        `Có ${n} số nguyên x.`) };
  });
  // 013 số nằm giữa hai số âm
  add(2, "giua-2am", B13, "Số nguyên nằm giữa hai số cho trước", AP(8, "Câu 3"), r => {
    const n = R(r, 1, 30), m = n + R(r, 2, 6), x = R(r, -m + 1, -n - 1);
    const cand = [-m, -n, m, n, -m - 1, -n + 1].filter(v => !(v > -m && v < -n));
    const d = D3(M(N(x)), SH(r, cand).map(v => M(N(v))));
    return { t: "mc", q: `Số nguyên nào sau đây lớn hơn ${M(N(-m))} và nhỏ hơn ${M(N(-n))}?`, a: M(N(x)), d,
      gy: `Cần số x với ${M(`${N(-m)} < x < ${N(-n)}`)}.`, c: { m, n, x },
      lg: LG(`Các số nguyên thoả mãn ${M(`${N(-m)} < x < ${N(-n)}`)} là ${Array.from({ length: m - n - 1 }, (_, i) => M(N(-m + 1 + i))).join("; ")}.`, [
        S(`Các số nằm giữa: ${Array.from({ length: m - n - 1 }, (_, i) => M(N(-m + 1 + i))).join("; ")}.`, QT.sosanh, `Đi từ ${M(N(-m))} sang phải từng đơn vị đến trước ${M(N(-n))}.`, [`Bắt đầu từ ${M(N(-m + 1))}.`, `Kết thúc ở ${M(N(-n - 1))}.`, `Không lấy hai đầu ${M(N(-m))} và ${M(N(-n))}.`]),
        S(`Trong các phương án chỉ có ${M(N(x))} nằm giữa.`, `Kiểm tra từng phương án.`, `So với hai đầu.`, d.map(o => `${o}: không nằm giữa ${M(N(-m))} và ${M(N(-n))}.`))],
        `Chọn ${M(N(x))}.`) };
  });
  // 014 cộng hai số nguyên âm
  add(2, "cong-2am", B14, "Cộng hai số nguyên âm", AP(5, "Câu 1"), r => {
    const a = -R(r, 5, 499), b = -R(r, 5, 499); if (a + b < -999) return null;
    return { t: "num", q: `Tính ${M(`${Z(a)} + ${Z(b)}`)}.`, a: a + b, gy: `Cộng hai số đối của chúng rồi thêm dấu “−”.`, c: { a, b },
      lg: LG(`Hai số cùng âm: kết quả là số âm.`, [S(`${M(`${Z(a)} + ${Z(b)} = -(${N(-a)} + ${N(-b)}) = ${N(a + b)}`)}.`, QT.cong2am, `Thay ${M(`m = ${-a},\\ n = ${-b}`)}.`, lamCong(a, b), `Lỗi hay gặp: viết kết quả là ${N(-(a + b))} (quên dấu “−”).`)],
        `${M(`${Z(a)} + ${Z(b)} = ${N(a + b)}`)}.`) };
  });
  // 015 cộng hai số nguyên khác dấu
  add(2, "cong-kd", B14, "Cộng hai số nguyên khác dấu", AP(1, "Câu 4"), r => {
    let a = R(r, 3, 600), b = R(r, 3, 600); if (a === b) return null; if (r() < 0.5) a = -a; else b = -b;
    return { t: "num", q: `Tính ${M(`${Z(a)} + ${Z(b)}`)}.`, a: a + b, gy: `Lấy phần số tự nhiên lớn trừ phần số tự nhiên nhỏ, rồi đặt dấu của số có phần số tự nhiên lớn hơn.`, c: { a, b },
      lg: LG(`Hai số khác dấu, không đối nhau.`, [S(`${M(`${Z(a)} + ${Z(b)} = ${N(a + b)}`)}.`, QT.congkd, `So sánh hai phần số tự nhiên ${Math.abs(a)} và ${Math.abs(b)}.`, lamCong(a, b), `Kiểm tra lại: trên trục số, từ ${M(N(a))} đi sang ${b > 0 ? "phải" : "trái"} ${Math.abs(b)} đơn vị thì đến ${M(N(a + b))}.`)],
        `${M(`${Z(a)} + ${Z(b)} = ${N(a + b)}`)}.`) };
  });
  // 016 đúng/sai: dấu của tổng
  add(2, "tf-dau-tong", B14, "Dấu của tổng hai số nguyên", AP(15, "Câu 7"), r => {
    const m = R(r, 2, 300); let n; do { n = R(r, 2, 300); } while (n === m); const am1 = r() < 0.5, x = am1 ? -m : m, y = am1 ? n : -n, s = x + y, claim = P(r, ["dương", "âm"]), ok = (claim === "dương") === (s > 0);
    return { t: "tf", q: `Đúng hay sai: “Tổng ${M(`${Z(x)} + ${Z(y)}`)} là một số nguyên ${claim}”?`, a: ok, gy: `Tổng hai số khác dấu mang dấu của số có phần số tự nhiên lớn hơn.`, c: { x, y, claim },
      lg: LG(`Không cần tính hết: chỉ cần so sánh hai phần số tự nhiên để biết dấu của tổng.`, [
        S(`Phần số tự nhiên lớn hơn là ${Math.max(m, n)} (của ${M(N(Math.abs(x) > Math.abs(y) ? x : y))}), nên tổng ${s > 0 ? "dương" : "âm"}.`, QT.congkd, `So sánh ${m} và ${n}.`, lamCong(x, y)),
        S(`Khẳng định “là số ${claim}” là ${ok ? "ĐÚNG" : "SAI"}.`, `Đối chiếu dấu.`, `So với Bước 1.`, [`Tổng bằng ${M(N(s))}, là số ${s > 0 ? "dương" : "âm"}.`], `Lỗi hay gặp: nghĩ “tổng của số âm và số dương luôn dương”.`)],
        `Khẳng định ${ok ? "đúng" : "sai"}.`) };
  });
  // 017 điểm đối xứng qua gốc O
  add(2, "doi-xung-O", B13, "Hai điểm cách đều gốc O trên trục số", AP(15, "Câu 3"), r => {
    const k = R(r, 1, 15), a = r() < 0.5 ? -k : k, [ta, tb] = P(r, [["A", "B"], ["M", "N"], ["C", "D"], ["P", "Q"], ["E", "F"], ["H", "K"]]);
    const lo = -k - 2, hi = k + 2;
    const A = M(N(-a)), d = D3(A, [M(N(a)), M("0"), M(N(2 * a)), M(N(-2 * a))]);
    return { t: "mc", q: `Trên trục số (hình bên), điểm ${ta} biểu diễn số ${M(N(a))}. Điểm ${tb} nằm khác phía với điểm ${ta} so với gốc O và cách O một khoảng bằng ${ta}O. Điểm ${tb} biểu diễn số`, a: A, d,
      gy: `Hai điểm cách đều 0 và nằm hai phía của 0 biểu diễn hai số đối nhau.`, c: { a },
      fig: figTruc(lo, hi, [{ v: a, ten: ta }, { v: -a, ten: tb }], [], { an: [-a], buoc: hi - lo > 20 ? 5 : 1 }),
      lg: LG(`Hai số đối nhau được biểu diễn bởi hai điểm nằm về hai phía của điểm 0 và cách đều điểm 0.`, [
        S(`${ta}O = ${k} đơn vị, ${tb} ở phía ${a > 0 ? "trái" : "phải"} của O.`, `Khoảng cách từ điểm a đến gốc O là phần số tự nhiên của a.`, `Đọc vị trí ${ta}.`, [`${ta} biểu diễn ${M(N(a))}, ở phía ${a > 0 ? "phải" : "trái"} O, cách O ${k} đơn vị.`]),
        S(`${tb} biểu diễn số ${M(N(-a))}, số đối của ${M(N(a))}.`, `Số đối của a là ${M("-a")}.`, `Lấy số đối.`, [`Đi từ O sang ${a > 0 ? "trái" : "phải"} ${k} đơn vị được ${M(N(-a))}.`])],
        `Chọn ${M(N(-a))}.`) };
  });
  // 018 kéo thả dấu so sánh
  add(2, "fill-ss", B13, "Điền dấu so sánh hai số nguyên", SGK(B13), r => {
    const mk = () => { const ty = R(r, 0, 2); let x, y; if (ty === 0) { x = -R(r, 1, 99); y = -R(r, 1, 99); } else if (ty === 1) { x = -R(r, 1, 99); y = R(r, 0, 99); } else { x = R(r, 1, 99); y = -x; } if (r() < 0.5) [x, y] = [y, x]; return [x, y]; };
    let p1, p2; do { p1 = mk(); p2 = mk(); } while (p1[0] === p1[1] || p2[0] === p2[1] || (p1[0] < p1[1]) === (p2[0] < p2[1]));
    const sg = ([x, y]) => x < y ? "<" : ">";
    return { t: "fill", q: `Kéo dấu thích hợp vào ô trống: ${M(N(p1[0]))} [[1]] ${M(N(p1[1]))}; ${M(N(p2[0]))} [[2]] ${M(N(p2[1]))}.`, slots: [M(sg(p1)), M(sg(p2))], extra: [M("=")],
      gy: `Số âm < 0 < số dương; hai số âm: phần số tự nhiên lớn hơn thì số nhỏ hơn.`, c: { p1, p2 },
      lg: LG(`So sánh từng cặp theo quy tắc so sánh số nguyên.`, [
        S(`${M(`${N(p1[0])} ${sg(p1)} ${N(p1[1])}`)}.`, QT.sosanh, `Xét dấu hai số.`, [p1[0] < 0 && p1[1] < 0 ? `Hai số âm: so phần số tự nhiên ${-p1[0]} và ${-p1[1]}, số nào lớn hơn thì số âm tương ứng nhỏ hơn.` : `Số âm nhỏ hơn số không âm.`]),
        S(`${M(`${N(p2[0])} ${sg(p2)} ${N(p2[1])}`)}.`, QT.sosanh, `Xét dấu hai số.`, [p2[0] < 0 && p2[1] < 0 ? `Hai số âm: so phần số tự nhiên ${-p2[0]} và ${-p2[1]}.` : `Số âm nhỏ hơn số không âm.`])],
        `Ô 1: ${M(sg(p1))}; ô 2: ${M(sg(p2))}.`) };
  });
  // 019 nhiệt độ tăng
  add(2, "nhiet-tang", B14, "Bài toán nhiệt độ (phép cộng)", HN("Lý Sơn", "Câu 1"), r => {
    const a = R(r, 2, 20), b = R(r, 1, 25); if (a === b) return null; const v = -a + b, noi = P(r, ["phòng ướp lạnh", "kho đông lạnh", "thị trấn vùng núi", "trạm khí tượng trên núi", "tủ cấp đông"]);
    const A = M(N(v) + DC), d = D3(A, [M(N(-a - b) + DC), M(N(a + b) + DC), M(N(a - b) + DC)]);
    return { t: "mc", q: `Nhiệt độ buổi sáng ở một ${noi} là ${M(N(-a) + DC)} (hình bên). Buổi chiều nhiệt độ tăng thêm ${M(b + DC)} so với buổi sáng. Nhiệt độ buổi chiều là`, a: A, d,
      gy: `Tăng thêm b độ: cộng thêm b.`, c: { a, b }, fig: figNhiet([{ v: -a, ten: `Buổi sáng: ${TM(-a)} °C` }]),
      lg: LG(`Nhiệt độ tăng thì cộng, giảm thì trừ.`, [S(`${M(`${Z(-a)} + ${b} = ${N(v)}`)}.`, ctCong(-a, b), `Nhiệt độ buổi chiều = nhiệt độ buổi sáng + phần tăng.`, lamCong(-a, b), `Kiểm tra lại: trên nhiệt kế, từ vạch ${M(N(-a))} đi lên ${b} vạch được ${M(N(v))}.`)],
        `Chọn ${M(N(v) + DC)}.`) };
  });
  // 020 phép trừ số nguyên
  add(2, "tru", B14, "Phép trừ hai số nguyên", AP(10, "Câu 2"), r => {
    const a = R(r, -300, 300), b = R(r, -300, 300); if (a === 0 || b === 0 || (a > 0 && b > 0 && a > b) || Math.abs(a - b) > 999) return null;
    return { t: "num", q: `Tính ${M(`${Z(a)} - ${Z(b)}`)}.`, a: a - b, gy: `Trừ đi một số là cộng với số đối của nó.`, c: { a, b },
      lg: LG(`Đổi phép trừ thành phép cộng với số đối.`, [
        S(`${M(`${Z(a)} - ${Z(b)} = ${Z(a)} + ${Z(-b)}`)}.`, QT.tru, `Số đối của ${M(N(b))} là ${M(N(-b))}.`, [`Thay dấu trừ bằng dấu cộng, đổi ${M(N(b))} thành ${M(N(-b))}.`], `Lỗi hay gặp: chỉ đổi dấu trừ mà không đổi dấu của số trừ.`),
        S(`${M(`${Z(a)} + ${Z(-b)} = ${N(a - b)}`)}.`, ctCong(a, -b), `Cộng hai số nguyên.`, lamCong(a, -b))],
        `${M(`${Z(a)} - ${Z(b)} = ${N(a - b)}`)}.`) };
  });
  /* ======================= CẢNH GIỚI 3 – NHẬN BIẾT ======================= */
  // 021 nhân hai số khác dấu
  add(3, "nhan-kd", B16, "Nhân hai số nguyên khác dấu", AP(11, "Câu 3"), r => {
    let a = R(r, 2, 99), b = R(r, 2, 99); if (a * b > 999) return null; if (r() < 0.5) a = -a; else b = -b;
    return { t: "num", q: `Tính ${M(`${Z(a)} \\cdot ${Z(b)}`)}.`, a: a * b, gy: `Nhân hai phần số tự nhiên rồi đặt dấu “−”.`, c: { a, b },
      lg: LG(`Hai số khác dấu nên tích là số âm.`, [S(`${M(`${Z(a)} \\cdot ${Z(b)} = -(${Math.abs(a)} \\cdot ${Math.abs(b)}) = ${N(a * b)}`)}.`, QT.nhankd, `Thay hai phần số tự nhiên ${Math.abs(a)} và ${Math.abs(b)}.`, lamNhan(a, b), `Lỗi hay gặp: nhầm với phép cộng khác dấu (lấy hiệu).`)],
        `${M(`${Z(a)} \\cdot ${Z(b)} = ${N(a * b)}`)}.`) };
  });
  // 022 nhân hai số nguyên âm
  add(3, "nhan-am", B16, "Nhân hai số nguyên âm", AP(13, "Câu 3"), r => {
    const a = -R(r, 2, 99), b = -R(r, 2, 99); if (a * b > 9999) return null;
    return { t: "num", q: `Tính ${M(`${Z(a)} \\cdot ${Z(b)}`)}.`, a: a * b, gy: `Tích hai số nguyên âm là số nguyên dương.`, c: { a, b },
      lg: LG(`Hai số cùng âm nên tích dương.`, [S(`${M(`${Z(a)} \\cdot ${Z(b)} = ${-a} \\cdot ${-b} = ${N(a * b)}`)}.`, QT.nhancd, `Nhân hai phần số tự nhiên.`, lamNhan(a, b), `Mẹo nhớ: “âm nhân âm ra dương”.`)],
        `${M(`${Z(a)} \\cdot ${Z(b)} = ${N(a * b)}`)}.`) };
  });
  // 023 chia hết hai số nguyên
  add(3, "chia", B17, "Phép chia hết hai số nguyên", AP(14, "Câu 3"), r => {
    const q0 = R(r, 2, 60), b0 = R(r, 2, 30), sa = P(r, [-1, 1]), sb = P(r, [-1, 1]); if (sa > 0 && sb > 0) return null; const b = sb * b0, a = sa * q0 * b0;
    return { t: "num", q: `Tính ${M(`${Z(a)} : ${Z(b)}`)}.`, a: a / b, gy: `Chia hai phần số tự nhiên; cùng dấu thì thương dương, khác dấu thì thương âm.`, c: { a, b },
      lg: LG(`Dấu của thương xác định giống như dấu của tích.`, [S(`${M(`${Z(a)} : ${Z(b)} = ${N(a / b)}`)}.`, QT.chia, `Xét dấu: ${(a < 0) === (b < 0) ? "cùng dấu" : "khác dấu"}.`, lamChia(a, b), `Kiểm tra lại: ${M(`${Z(a / b)} \\cdot ${Z(b)} = ${N(a)}`)}.`)],
        `${M(`${Z(a)} : ${Z(b)} = ${N(a / b)}`)}.`) };
  });
  // 024 đúng/sai dấu của tích nhiều thừa số
  add(3, "tf-dau-tich", B16, "Dấu của tích nhiều số nguyên", AP(5, "Câu 6"), r => {
    const n = R(r, 3, 5), v = Array.from({ length: n }, () => R(r, 2, 15) * (r() < 0.55 ? -1 : 1)); const k = v.filter(x => x < 0).length; if (k === 0) return null;
    const claim = P(r, ["dương", "âm"]), dau = k % 2 ? "âm" : "dương", ok = claim === dau;
    return { t: "tf", q: `Đúng hay sai: “Tích ${M(v.map(Z).join(" \\cdot "))} là một số nguyên ${claim}”?`, a: ok, gy: `Đếm số thừa số âm: chẵn thì tích dương, lẻ thì tích âm.`, c: { v, claim },
      lg: LG(`Chỉ cần đếm số thừa số âm, không cần tính tích.`, [
        S(`Có ${k} thừa số âm (${k % 2 ? "lẻ" : "chẵn"}) nên tích ${dau}.`, QT.daunhieu, `Đếm các thừa số có dấu “−”.`, [`Các thừa số âm: ${v.filter(x => x < 0).map(x => M(N(x))).join("; ")}.`, `Số thừa số âm là ${k}, là số ${k % 2 ? "lẻ" : "chẵn"}.`, `Tích bằng ${M(N(v.reduce((s, x) => s * x, 1)))}.`]),
        S(`Khẳng định “là số ${claim}” là ${ok ? "ĐÚNG" : "SAI"}.`, `Đối chiếu.`, `So với Bước 1.`, [`Tích là số ${dau}.`])],
        `Khẳng định ${ok ? "đúng" : "sai"}.`) };
  });
  // 025 ước của số nguyên
  add(3, "uoc", B17, "Nhận biết ước của một số nguyên", SGK(B17), r => {
    const n = P(r, [12, 18, 20, 24, 28, 30, 36, 40, 42, 45, 48, 50, 54, 56, 60, 63, 72, 75, 80, 84, 90, 96]), sn = P(r, [-1, 1]), dv = divs(n).filter(x => x > 1 && x < n);
    const dd = P(r, dv) * P(r, [-1, 1]); const non = []; for (let x = 2; x < n + 10; x++) if (n % x) non.push(x);
    const d = SH(r, non).slice(0, 3).map(x => M(N(x * P(r, [-1, 1]))));
    return { t: "mc", q: `Số nào sau đây là ước của ${M(N(sn * n))}?`, a: M(N(dd)), d, gy: `b là ước của a khi a chia hết cho b; nếu b là ước thì ${M("-b")} cũng là ước.`, c: { n: sn * n, dd },
      lg: LG(`Kiểm tra phép chia hết; dấu của số không ảnh hưởng đến việc là ước.`, [
        S(`${M(`${N(sn * n)} = ${Z(dd)} \\cdot ${Z(sn * n / dd)}`)} nên ${M(N(dd))} là ước của ${M(N(sn * n))}.`, QT.uoc, `Chia ${n} cho phần số tự nhiên của từng phương án.`, [`${n} : ${Math.abs(dd)} = ${n / Math.abs(dd)} (chia hết).`, ...d.map(o => `${o}: ${n} không chia hết cho phần số tự nhiên của nó.`)])],
        `Chọn ${M(N(dd))}.`) };
  });
  // 026 bội của số nguyên
  add(3, "boi", B17, "Nhận biết bội của một số nguyên", SGK(B17), r => {
    const k = R(r, 3, 13), sk = P(r, [-1, 1]), m = R(r, 2, 15) * P(r, [-1, 1]), b = k * m;
    const non = []; for (let x = 2 * k; x < 16 * k; x++) if (x % k) non.push(x);
    const d = SH(r, non).slice(0, 3).map(x => M(N(x * P(r, [-1, 1]))));
    return { t: "mc", q: `Số nào sau đây là bội của ${M(N(sk * k))}?`, a: M(N(b)), d, gy: `a là bội của b khi a chia hết cho b.`, c: { k: sk * k, b },
      lg: LG(`Bội của ${M(N(sk * k))} là các số dạng ${M(N(sk * k) + " \\cdot q")} (q nguyên).`, [
        S(`${M(`${N(b)} = ${Z(sk * k)} \\cdot ${Z(b / (sk * k))}`)}.`, QT.uoc, `Chia phần số tự nhiên của từng phương án cho ${k}.`, [`${Math.abs(b)} : ${k} = ${Math.abs(m)} (chia hết).`, ...d.map(o => `${o}: không chia hết cho ${k}.`)])],
        `Chọn ${M(N(b))}.`) };
  });
  // 027 kéo thả: bỏ dấu ngoặc
  add(3, "fill-bo-ngoac", B15, "Bỏ dấu ngoặc", SGK(B15), r => {
    const a = R(r, 10, 99), [b, c, e] = SH(r, Array.from({ length: 40 }, (_, i) => i + 2)).slice(0, 3), tru = r() < 0.65, s1 = P(r, [1, -1]);
    const inner = [s1 * b, -c, e];  // biểu thức trong ngoặc: ±b - c + e
    const res = inner.map(x => tru ? -x : x), chip = x => M((x < 0 ? "-\\," : "+\\,") + Math.abs(x));
    const inTex = TD(inner);
    return { t: "fill", q: `Kéo thả để hoàn thành phép bỏ dấu ngoặc: ${M(`${a} ${tru ? "-" : "+"} (${inTex})`)} ${M("=")} ${M(String(a))} [[1]] [[2]] [[3]].`, slots: res.map(chip), extra: res.map(x => chip(-x)),
      gy: tru ? `Trước ngoặc là dấu “−”: đổi dấu mọi số hạng trong ngoặc.` : `Trước ngoặc là dấu “+”: giữ nguyên dấu các số hạng.`, c: { a, inner, tru },
      lg: LG(`Áp dụng quy tắc dấu ngoặc cho từng số hạng trong ngoặc.`, [
        S(`${M(`${a} ${tru ? "-" : "+"} (${inTex}) = ${TD([a, ...res])}`)}.`, QT.ngoac, `Trước ngoặc là dấu “${tru ? "−" : "+"}”.`, inner.map((x, i) => `Số hạng ${M((x < 0 ? "-" : "+") + Math.abs(x))} ${tru ? "đổi thành" : "giữ nguyên là"} ${M((res[i] < 0 ? "-" : "+") + Math.abs(res[i]))}.`), `Lỗi hay gặp: chỉ đổi dấu số hạng đầu tiên trong ngoặc.`)],
        `${M(`${TD([a, ...res])}`)} (kết quả ${M(N(a + res.reduce((s, x) => s + x, 0)))}).`) };
  });
  // 028 thợ lặn
  add(3, "tho-lan", B14, "Bài toán độ cao – thợ lặn", AP(1, "Câu 5"), r => {
    const a = R(r, 6, 40), b = R(r, 1, a - 1), c = R(r, 1, 25), v = -a + b - c;
    const A = M(N(v) + "\\text{ m}"), d = D3(A, [M(N(-a - b - c) + "\\text{ m}"), M(N(-a + b + c) + "\\text{ m}"), M(N(a + b - c) + "\\text{ m}"), M(N(-a - b + c) + "\\text{ m}")]);
    return { t: "mc", q: `Một thợ lặn đang ở độ cao ${M(N(-a))} m so với mực nước biển (hình bên), sau đó nổi lên ${b} m rồi lặn xuống thêm ${c} m. Khi đó thợ lặn ở độ cao bao nhiêu mét so với mực nước biển?`, a: A, d,
      gy: `Nổi lên: cộng; lặn xuống: trừ.`, c: { a, b, c }, fig: figBien([{ v: -a, ten: `Thợ lặn lúc đầu: ${TM(-a)} m` }]),
      lg: LG(`Lấy độ cao ban đầu, nổi lên b m thì cộng b, lặn xuống c m thì trừ c.`, [
        S(`Sau khi nổi lên: ${M(`${Z(-a)} + ${b} = ${N(-a + b)}`)} (m).`, ctCong(-a, b), `Nổi lên làm độ cao tăng.`, lamCong(-a, b)),
        S(`Sau khi lặn thêm: ${M(`${Z(-a + b)} - ${c} = ${N(v)}`)} (m).`, QT.tru, `Lặn xuống làm độ cao giảm.`, lamTru(-a + b, c), `Kiểm tra lại: tính gộp ${M(`${N(-a)} + ${b} - ${c} = ${N(v)}`)}.`)],
        `Chọn ${M(N(v) + "\\text{ m}")}.`) };
  });
  // 029 thang máy – tầng cuối
  add(3, "tang-cuoi", B14, "Bài toán thang máy – tầng hầm", AP(3, "Bài 3a"), r => {
    const ham = R(r, 2, 3), cao = R(r, 6, 9), p = R(r, -ham, cao); const m1 = R(r, -6, 6), m2 = R(r, -6, 6); if (!m1 || !m2) return null; const p1 = p + m1, p2 = p1 + m2; if (p1 < -ham || p1 > cao || p2 < -ham || p2 > cao || p2 === p) return null;
    const tx = m => m > 0 ? `đi lên ${m} tầng` : `đi xuống ${-m} tầng`, tt = f => f === 0 ? "tầng trệt (tầng 0)" : f < 0 ? `tầng hầm ${M(N(f))}` : `tầng ${f}`;
    return { t: "num", q: `Một toà nhà có ${ham} tầng hầm (đánh số ${Array.from({ length: ham }, (_, i) => M(N(-ham + i))).join(", ")}), tầng trệt là tầng 0 và các tầng ${M(`1; 2; \\dots; ${cao}`)} (hình bên). Thang máy đang ở ${tt(p)}, ${tx(m1)} rồi ${tx(m2)}. Hỏi thang máy dừng ở tầng nào? (Ghi số nguyên chỉ tầng.)`, a: p2,
      gy: `Đi lên: cộng; đi xuống: trừ.`, c: { p, m1, m2, ham, cao }, fig: figTang(-ham, cao, [{ v: p, ten: "xuất phát" }]),
      lg: LG(`Số tầng biểu thị bằng số nguyên; tầng hầm là số âm.`, [
        S(`${M(`${Z(p)} ${m1 > 0 ? "+" : "-"} ${Math.abs(m1)} = ${N(p1)}`)}.`, m1 > 0 ? ctCong(p, m1) : QT.tru, `Lần di chuyển thứ nhất.`, m1 > 0 ? lamCong(p, m1) : lamTru(p, -m1)),
        S(`${M(`${Z(p1)} ${m2 > 0 ? "+" : "-"} ${Math.abs(m2)} = ${N(p2)}`)}.`, m2 > 0 ? ctCong(p1, m2) : QT.tru, `Lần di chuyển thứ hai.`, m2 > 0 ? lamCong(p1, m2) : lamTru(p1, -m2))],
        `Thang máy dừng ở tầng ${M(N(p2))}.`) };
  });
  // 030 đúng/sai về trục số
  add(3, "tf-truc", B13, "Khoảng cách, vị trí trên trục số", AP(8, "Câu 7"), r => {
    const ty = R(r, 0, 2); let st, ok, c;
    if (ty === 0) { const a = R(r, -40, -1), d0 = r() < 0.5 ? -a : -a + P(r, [-1, 1, 2]); st = `Trên trục số, điểm ${M(N(a))} cách gốc O một khoảng bằng ${d0} đơn vị`; ok = d0 === -a; c = { ty, a, d0 }; }
    else if (ty === 1) { const a = R(r, 1, 40), b = r() < 0.5 ? -a : -(a + R(r, 1, 3)); st = `Hai điểm ${M(N(a))} và ${M(N(b))} trên trục số cách đều gốc O`; ok = b === -a; c = { ty, a, b }; }
    else { const a = R(r, -60, 20); let b; do { b = R(r, -60, 20); } while (b === a); st = `Trên trục số nằm ngang, điểm ${M(N(a))} nằm bên trái điểm ${M(N(b))}`; ok = a < b; c = { ty, a, b }; }
    return { t: "tf", q: `Đúng hay sai: “${st}”?`, a: ok, gy: `Khoảng cách từ điểm a đến O là phần số tự nhiên của a; số nhỏ hơn nằm bên trái.`, c,
      lg: LG(`Dùng các tính chất của trục số: khoảng cách đến gốc O và thứ tự trái – phải.`, [
        S(ty === 0 ? `Điểm ${M(N(c.a))} cách O đúng ${-c.a} đơn vị.` : ty === 1 ? `${M(N(c.a))} cách O ${c.a} đơn vị; ${M(N(c.b))} cách O ${-c.b} đơn vị.` : `${M(`${N(c.a)} ${c.a < c.b ? "<" : ">"} ${N(c.b)}`)}.`,
          ty === 2 ? QT.sosanh : `Điểm biểu diễn số a cách gốc O một khoảng bằng phần số tự nhiên của a (số a bỏ dấu).`, `Áp dụng với số đã cho.`,
          [ty === 0 ? `Phần số tự nhiên của ${M(N(c.a))} là ${-c.a}.` : ty === 1 ? `Hai khoảng cách ${c.a} và ${-c.b} ${c.a === -c.b ? "bằng nhau" : "khác nhau"}.` : `Số nhỏ hơn nằm bên trái: ${M(N(Math.min(c.a, c.b)))} nằm bên trái.`]),
        S(`Khẳng định ${ok ? "ĐÚNG" : "SAI"}.`, `Đối chiếu.`, `So với Bước 1.`, [ok ? `Khớp với Bước 1.` : `Không khớp với Bước 1.`])],
        `Khẳng định ${ok ? "đúng" : "sai"}.`) };
  });
  /* ======================= CẢNH GIỚI 4 – THÔNG HIỂU ======================= */
  // 031 tổng đại số 4 số hạng
  add(4, "tong-dai-so", B15, "Tính tổng đại số", SGK(B15), r => {
    const v = Array.from({ length: 4 }, () => R(r, 5, 99) * (r() < 0.5 ? -1 : 1)); if (v.filter(x => x < 0).length < 2 || v.filter(x => x > 0).length < 1) return null;
    const s = v.reduce((a, b) => a + b, 0), du = v.filter(x => x > 0), am = v.filter(x => x < 0), sd = du.reduce((a, b) => a + b, 0), sa = am.reduce((a, b) => a + b, 0);
    return { t: "num", q: `Tính ${M(TD(v))}.`, a: s, gy: `Gom các số hạng dương với nhau, các số hạng âm với nhau.`, c: { v },
      lg: LG(`Tổng đại số ${M(TD(v))} là tổng ${M(TC(v))}; dùng tính chất giao hoán, kết hợp để gom nhóm.`, [
        S(`Các số hạng dương: ${M(du.join(" + ") + " = " + sd)}.`, `Tính chất giao hoán và kết hợp của phép cộng: được đổi chỗ, nhóm các số hạng tuỳ ý.`, `Gom các số hạng mang dấu “+”.`, [`${M(du.join(" + ") + " = " + sd)}.`]),
        S(`Các số hạng âm: ${M(am.map(Z).join(" + ") + " = " + N(sa))}.`, QT.cong2am, `Gom các số hạng mang dấu “−”.`, [`Phần số tự nhiên: ${M(am.map(x => -x).join(" + ") + " = " + (-sa))}.`, `Thêm dấu “−”: ${M(N(sa))}.`]),
        S(`${M(`${sd} + ${Z(sa)} = ${N(s)}`)}.`, ctCong(sd, sa), `Cộng hai kết quả.`, lamCong(sd, sa))],
        `${M(`${TD(v)} = ${N(s)}`)}.`) };
  });
  // 032 tính hợp lí: nhóm thành số tròn trăm
  add(4, "nhom-tron", B14, "Tính hợp lí (nhóm số hạng)", AP(1, "Bài 1b"), r => {
    const p = R(r, 11, 89), q = R(r, 11, 89), k = R(r, 1, 3), m = R(r, 1, 3); if (p === q || k === m) return null;
    const t = [-p, q, 100 * k + p, -(100 * m + q)]; const o = SH(r, [0, 1, 2, 3]); if (o[0] === 0 && o[1] === 2) return null; const v = o.map(i => t[i]), s = 100 * (k - m);
    return { t: "num", q: `Tính hợp lí: ${M(TC(v))}.`, a: s, gy: `Ghép hai số hạng có tổng tròn trăm.`, c: { v },
      lg: LG(`Hai cặp có tổng đẹp: ${M(`${Z(-p)} + ${100 * k + p}`)} và ${M(`${q} + ${Z(-(100 * m + q))}`)}.`, [
        S(`${M(`[${Z(-p)} + ${100 * k + p}] + [${q} + ${Z(-(100 * m + q))}]`)}.`, `Tính chất giao hoán, kết hợp của phép cộng số nguyên.`, `Đổi chỗ để các số có phần tận cùng “bù nhau” đứng cạnh nhau.`, [`${p} và ${100 * k + p} có cùng hai chữ số cuối.`, `${q} và ${100 * m + q} có cùng hai chữ số cuối.`]),
        S(`${M(`${Z(-p)} + ${100 * k + p} = ${100 * k}`)}; ${M(`${q} + ${Z(-(100 * m + q))} = ${-100 * m}`)}.`, QT.congkd, `Cộng từng cặp khác dấu.`, [...lamCong(-p, 100 * k + p), ...lamCong(q, -(100 * m + q))]),
        S(`${M(`${100 * k} + ${Z(-100 * m)} = ${N(s)}`)}.`, ctCong(100 * k, -100 * m), `Cộng hai kết quả.`, lamCong(100 * k, -100 * m))],
        `Kết quả bằng ${M(N(s))}.`) };
  });
  // 033 tìm x: x + a = b
  add(4, "tim-x-cong", B14, "Tìm x trong phép cộng", HN("Giang Biên", "Bài 3a"), r => {
    const a = R(r, -90, 90), x = R(r, -90, 90); if (!a || !x || (a > 0 && x > 0)) return null; const b = x + a, sw = r() < 0.5;
    return { t: "num", q: `Tìm số nguyên x, biết ${M(sw ? `${Z(a)} + x = ${N(b)}` : `x + ${Z(a)} = ${N(b)}`)}.`, a: x, gy: `Số hạng chưa biết = tổng − số hạng đã biết.`, c: { a, b },
      lg: LG(`x là số hạng chưa biết của một tổng.`, [
        S(`${M(`x = ${N(b)} - ${Z(a)}`)}.`, `Muốn tìm số hạng chưa biết, ta lấy tổng trừ đi số hạng đã biết.`, `Tổng là ${M(N(b))}, số hạng đã biết là ${M(N(a))}.`, [`${M(`x = ${N(b)} - ${Z(a)}`)}.`]),
        S(`${M(`x = ${N(b)} + ${Z(-a)} = ${N(x)}`)}.`, QT.tru, `Đổi phép trừ thành cộng số đối.`, lamTru(b, a), `Kiểm tra lại: ${M(`${Z(x)} + ${Z(a)} = ${N(b)}`)}.`)],
        `${M(`x = ${N(x)}`)}.`) };
  });
  // 034 tìm x có phép trừ
  add(4, "tim-x-tru", B14, "Tìm x trong phép trừ", HN("Giang Biên", "Bài 3b"), r => {
    const a = R(r, -90, 90), x = R(r, -90, 90); if (!a || !x || x === a) return null; const ty = r() < 0.5, b = ty ? a - x : x - a;
    return { t: "num", q: `Tìm số nguyên x, biết ${M(ty ? `${N(a)} - x = ${N(b)}` : `x - ${Z(a)} = ${N(b)}`)}.`, a: x, gy: ty ? `Số trừ = số bị trừ − hiệu.` : `Số bị trừ = hiệu + số trừ.`, c: { a, b, ty },
      lg: LG(ty ? `x là số trừ.` : `x là số bị trừ.`, [
        S(`${M(ty ? `x = ${N(a)} - ${Z(b)}` : `x = ${N(b)} + ${Z(a)}`)}.`, ty ? `Muốn tìm số trừ, ta lấy số bị trừ trừ đi hiệu.` : `Muốn tìm số bị trừ, ta lấy hiệu cộng với số trừ.`, `Xác định vai trò của x trong phép tính.`, [ty ? `Số bị trừ ${M(N(a))}, hiệu ${M(N(b))}.` : `Hiệu ${M(N(b))}, số trừ ${M(N(a))}.`]),
        S(`${M(`x = ${N(x)}`)}.`, ty ? QT.tru : ctCong(b, a), `Tính.`, ty ? lamTru(a, b) : lamCong(b, a), `Kiểm tra lại: thay ${M(`x = ${N(x)}`)} vào đề thấy đúng.`)],
        `${M(`x = ${N(x)}`)}.`) };
  });
  // 035 bỏ ngoặc rồi tính
  add(4, "bo-ngoac-tinh", B15, "Bỏ ngoặc rồi tính", SGK(B15), r => {
    const a = R(r, 20, 300), b = R(r, 10, 200), c = R(r, 10, 200), ty = R(r, 0, 2); if (b === c) return null;
    const ex = ty === 0 ? `${a} - (${b} - ${c})` : ty === 1 ? `${a} - (${b} + ${c})` : `${a} - (-${b} + ${c})`;
    const v = ty === 0 ? a - b + c : ty === 1 ? a - b - c : a + b - c, bn = ty === 0 ? `${a} - ${b} + ${c}` : ty === 1 ? `${a} - ${b} - ${c}` : `${a} + ${b} - ${c}`;
    const d = D3(M(N(v)), [a - b - c, a + b - c, a - b + c, a + b + c, -a + b - c].map(x => M(N(x))));
    return { t: "mc", q: `Giá trị của biểu thức ${M(ex)} là`, a: M(N(v)), d, gy: `Trước ngoặc là dấu “−” nên đổi dấu mọi số hạng trong ngoặc.`, c: { a, b, c, ty },
      lg: LG(`Bỏ ngoặc theo quy tắc dấu ngoặc rồi tính từ trái sang phải.`, [
        S(`${M(`${ex} = ${bn}`)}.`, QT.ngoac, `Trước ngoặc là dấu “−”: đổi dấu từng số hạng.`, [`Các số hạng trong ngoặc đổi dấu.`, `Được ${M(bn)}.`], `Lỗi hay gặp: chỉ đổi dấu số hạng đầu tiên trong ngoặc.`),
        S(`${M(`${bn} = ${N(v)}`)}.`, `Tính lần lượt từ trái sang phải.`, `Cộng, trừ lần lượt.`, (() => { const t = bn.split(" "); let cur = +t[0]; const o = []; for (let i = 1; i < t.length; i += 2) { const nx = t[i] === "+" ? cur + +t[i + 1] : cur - +t[i + 1]; o.push(`${M(`${N(cur)} ${t[i]} ${t[i + 1]} = ${N(nx)}`)}.`); cur = nx; } return o; })())],
        `Chọn ${M(N(v))}.`) };
  });
  // 036 chênh lệch độ cao: máy bay – tàu ngầm
  add(4, "chenh-docao", B14, "Chênh lệch độ cao", AP(2, "Câu 8"), r => {
    const cap = P(r, [["Một máy bay", "một tàu ngầm"], ["Một đỉnh núi", "đáy một hồ nước"], ["Một khinh khí cầu", "một xác tàu đắm"], ["Một chú chim hải âu", "một thợ lặn"]]);
    const h = cap[0] === "Một chú chim hải âu" ? R(r, 10, 99) : R(r, 3, 90) * 100, d = cap[1] === "một thợ lặn" ? R(r, 5, 40) : R(r, 2, 60) * 10, s = h + d; if (s > 9999) return null;
    return { t: "num", q: `${cap[0]} ở độ cao ${NT(h)} m và ${cap[1]} ở độ cao ${M(N(-d))} m so với mực nước biển (hình bên). Vị trí thứ nhất cao hơn vị trí thứ hai bao nhiêu mét?`, a: s,
      gy: `Lấy độ cao lớn hơn trừ độ cao nhỏ hơn.`, c: { h, d }, fig: figBien([{ v: h, ten: `${cap[0].slice(4)}: ${NT(h)} m` }, { v: -d, ten: `${cap[1].slice(4)}: ${TM(-d)} m` }]),
      lg: LG(`Độ chênh lệch = độ cao lớn hơn − độ cao nhỏ hơn.`, [
        S(`${M(`${N(h)} - (${N(-d)}) = ${N(h)} + ${d} = ${N(s)}`)} (m).`, QT.tru, `Số bị trừ là ${NT(h)}, số trừ là ${M(N(-d))}.`, lamTru(h, -d), `Lỗi hay gặp: tính ${NT(h)} − ${d} = ${NT(h - d)} (quên rằng vị trí thứ hai ở dưới mực nước biển).`)],
        `Cao hơn ${NT(s)} m.`) };
  });
  // 037 nhiệt độ ba thời điểm
  add(4, "nhiet-3moc", B14, "Bài toán nhiệt độ thay đổi nhiều lần", AP(8, "Bài 3"), r => {
    const a = R(r, 1, 12), b = R(r, 3, 15), c = R(r, 3, 18), v = -a + b - c, noi = P(r, ["Sa Pa", "Mẫu Sơn", "Đồng Văn", "Mù Cang Chải", "Bắc Kinh", "Xơ-un"]); if (v === -a || -a + b === 0) return null;
    return { t: "num", q: `Một ngày mùa đông ở ${noi}, lúc 6 giờ sáng nhiệt độ là ${M(N(-a) + DC)}. Đến 12 giờ trưa nhiệt độ tăng thêm ${M(b + DC)}, đến tối nhiệt độ giảm ${M(c + DC)} so với lúc 12 giờ trưa. Nhiệt độ lúc tối là bao nhiêu độ C?`, a: v,
      gy: `Tăng thì cộng, giảm thì trừ, làm lần lượt.`, c: { a, b, c }, fig: figNhiet([{ v: -a, ten: `6 giờ: ${TM(-a)} °C` }]),
      lg: LG(`Tính nhiệt độ lúc 12 giờ trước, rồi đến lúc tối.`, [
        S(`12 giờ: ${M(`${Z(-a)} + ${b} = ${N(-a + b)}`)} (°C).`, ctCong(-a, b), `Tăng ${b} độ.`, lamCong(-a, b)),
        S(`Tối: ${M(`${Z(-a + b)} - ${c} = ${N(v)}`)} (°C).`, QT.tru, `Giảm ${c} độ.`, lamTru(-a + b, c))],
        `Nhiệt độ lúc tối là ${M(N(v) + DC)}.`) };
  });
  // 038 sắp xếp các biểu thức
  add(4, "order-bt", B14, "So sánh giá trị các biểu thức", SGK(B14), r => {
    const mk = () => { const x = R(r, -30, 30), y = R(r, -30, 30); const op = P(r, ["+", "-"]); return { tx: `${Z(x)} ${op} ${Z(y)}`, v: op === "+" ? x + y : x - y }; };
    const L0 = []; let g = 0; while (L0.length < 4 && g++ < 200) { const e = mk(); if (!L0.some(z => z.v === e.v || z.tx === e.tx)) L0.push(e); } if (L0.length < 4) return null;
    const tang = r() < 0.5, o = L0.slice().sort((p, q) => tang ? p.v - q.v : q.v - p.v);
    return { t: "order", q: `Sắp xếp các biểu thức sau theo thứ tự giá trị ${tang ? "tăng dần" : "giảm dần"}.`, items: o.map(e => M(e.tx)), gy: `Tính giá trị từng biểu thức rồi so sánh.`, c: { ex: o.map(e => e.tx), tang },
      lg: LG(`Tính từng biểu thức rồi so sánh các số nguyên.`, [
        S(`Giá trị: ${o.map(e => M(`${e.tx} = ${N(e.v)}`)).join("; ")}.`, `${QT.tru} ${QT.congkd}`, `Tính lần lượt.`, o.map(e => `${M(`${e.tx} = ${N(e.v)}`)}.`)),
        S(`Thứ tự ${tang ? "tăng" : "giảm"} dần: ${o.map(e => M(N(e.v))).join(" ; ")}.`, QT.sosanh, `So sánh các giá trị.`, [`${o.map(e => N(e.v)).join(tang ? " < " : " > ")}.`])],
        `${o.map(e => M(e.tx)).join(" ; ")}.`) };
  });
  // 039 kéo thả: số lớn nhất, nhỏ nhất thoả mãn
  add(4, "fill-maxmin", B13, "Số nguyên lớn nhất, nhỏ nhất trong một khoảng", SGK(B13), r => {
    const a = R(r, 2, 40), b = R(r, -a + 3, 40), sl = P(r, [0, 1]), sr = P(r, [0, 1]); const f = sl ? -a + 1 : -a, l = sr ? b - 1 : b; if (l - f < 2) return null;
    const ex = uniq("", [-a, b, -f, -l, f - 1, l + 1].map(x => M(N(x)))).filter(z => z !== M(N(f)) && z !== M(N(l))).slice(0, 3);
    return { t: "fill", q: `Cho các số nguyên x thoả mãn ${M(`${N(-a)} ${sl ? "<" : "\\le"} x ${sr ? "<" : "\\le"} ${N(b)}`)}. Số x lớn nhất là [[1]], số x nhỏ nhất là [[2]].`, slots: [M(N(l)), M(N(f))], extra: ex,
      gy: `Dấu “<” không lấy đầu mút, dấu “${M("\\le")}” lấy cả đầu mút.`, c: { a, b, sl, sr },
      lg: LG(`Xét từng đầu mút.`, [
        S(`x lớn nhất là ${M(N(l))}.`, `Dấu “${M("\\le")}” cho phép dấu bằng; dấu “<” thì không.`, `Đầu phải là ${M(N(b))}.`, [sr ? `${M(`x < ${N(b)}`)} nên x lớn nhất là ${M(`${N(b)} - 1 = ${N(l)}`)}.` : `${M(`x \\le ${N(b)}`)} nên x lớn nhất là ${M(N(b))}.`]),
        S(`x nhỏ nhất là ${M(N(f))}.`, `Như trên.`, `Đầu trái là ${M(N(-a))}.`, [sl ? `${M(`${N(-a)} < x`)} nên x nhỏ nhất là ${M(`${N(-a)} + 1 = ${N(f)}`)}.` : `${M(`${N(-a)} \\le x`)} nên x nhỏ nhất là ${M(N(-a))}.`], `Lỗi hay gặp: với số âm, nghĩ số liền sau của ${M(N(-a))} là ${M(N(-a - 1))}.`)],
        `Lớn nhất ${M(N(l))}; nhỏ nhất ${M(N(f))}.`) };
  });
  // 040 tổng các số nguyên trong khoảng
  add(4, "tong-khoang", B14, "Tổng các số nguyên thoả mãn bất đẳng thức kép", AP(8, "Câu 9"), r => {
    const a = R(r, 2, 45), b = R(r, 2, 45), sl = P(r, [0, 1]), sr = P(r, [0, 1]); if (a === b) return null; const f = sl ? -a + 1 : -a, l = sr ? b - 1 : b; if (f >= l) return null;
    const s = sumR(f, l); if (s < -999) return null; const k = Math.min(-f, l);
    return { t: "num", q: `Tính tổng tất cả các số nguyên x thoả mãn ${M(`${N(-a)} ${sl ? "<" : "\\le"} x ${sr ? "<" : "\\le"} ${b}`)}.`, a: s, gy: `Ghép từng cặp số đối nhau (tổng bằng 0).`, c: { a, b, sl, sr },
      lg: LG(`Các số nguyên từ ${M(N(f))} đến ${M(N(l))}; các cặp số đối nhau có tổng 0.`, [
        S(`x ∈ {${M(N(f))}; …; ${M(N(l))}}.`, `Dấu “<” không lấy đầu mút.`, `Xác định hai đầu.`, [`Nhỏ nhất ${M(N(f))}, lớn nhất ${M(N(l))}.`]),
        S(`Các cặp ${M(`(-${k}) + ${k}`)}, …, ${M("(-1) + 1")} và số 0 có tổng bằng 0.`, `Hai số đối nhau có tổng bằng 0; tính chất giao hoán, kết hợp.`, `Ghép mỗi số âm với số đối của nó.`, [`Từ ${M(N(-k))} đến ${k} có tổng bằng 0.`]),
        S(`Còn lại: ${-f > l ? `${M(`${N(f)} + \\dots + ${N(-k - 1)}`)}` : `${M(`${k + 1} + \\dots + ${l}`)}`} ${M("= " + N(s))}.`, `Tổng dãy cách đều = (số đầu + số cuối) · số số hạng : 2.`, `Tính tổng các số chưa ghép cặp.`,
          [-f > l ? `Các số ${M(N(f))} đến ${M(N(-k - 1))}: có ${-f - k} số, tổng ${M(`(${N(f)} + (${N(-k - 1)})) \\cdot ${-f - k} : 2 = ${N(s)}`)}.` : `Các số ${k + 1} đến ${l}: có ${l - k} số, tổng ${M(`(${k + 1} + ${l}) \\cdot ${l - k} : 2 = ${N(s)}`)}.`], `Lỗi hay gặp: quên số còn lại không có số đối trong dãy.`)],
        `Tổng bằng ${M(N(s))}.`) };
  });
  /* ======================= CẢNH GIỚI 5 – THÔNG HIỂU ======================= */
  // 041 tính chất phân phối
  add(5, "phan-phoi", B16, "Tính hợp lí bằng tính chất phân phối", HN("Lý Sơn", "Câu 2b"), r => {
    const k = R(r, 11, 49), dlt = P(r, [10, 20, -10, -20]), m = R(r, 21, 89), n = m + dlt; if (n < 11 || n > 99) return null; const ty = R(r, 0, 1);
    const ex = ty ? `${k} \\cdot (-${m}) + ${k} \\cdot ${n}` : `(-${k}) \\cdot ${m} + ${k} \\cdot ${n}`, v = k * (n - m);
    return { t: "num", q: `Tính hợp lí: ${M(ex)}.`, a: v, gy: `Đưa về thừa số chung ${k}: ${M(`${k} \\cdot (\\dots + \\dots)`)}.`, c: { k, m, n, ty },
      lg: LG(`Hai tích có chung thừa số ${k} (sau khi chuyển dấu “−”).`, [
        S(`${M(`${ex} = ${k} \\cdot (-${m}) + ${k} \\cdot ${n}`)}.`, `${M("(-a) \\cdot b = a \\cdot (-b) = -(a \\cdot b)")}.`, `${ty ? "Đã có dạng chung thừa số." : `Viết ${M(`(-${k}) \\cdot ${m} = ${k} \\cdot (-${m})`)}.`}`, [`Hai tích cùng có thừa số ${k}.`]),
        S(`${M(`= ${k} \\cdot (-${m} + ${n}) = ${k} \\cdot ${Z(n - m)}`)}.`, QT.pp, `Đặt ${k} ra ngoài.`, lamCong(-m, n)),
        S(`${M(`${k} \\cdot ${Z(n - m)} = ${N(v)}`)}.`, ctNhan(k, n - m), `Nhân.`, lamNhan(k, n - m))],
        `Kết quả bằng ${M(N(v))}.`) };
  });
  // 042 tích các số nguyên trong khoảng
  add(5, "tich-khoang", B16, "Tích các số nguyên thoả mãn bất đẳng thức kép", AP(5, "Câu 9"), r => {
    let p, q, prod; const zero = r() < 0.2;
    if (zero) { p = R(r, 1, 9); q = R(r, 1, 9); prod = 0; }
    else { p = R(r, 2, 8); q = R(r, 1, p - 1); prod = 1; for (let x = -p; x <= -q; x++) prod *= x; if (prod < -999 || prod > 9999) return null; }
    const lo = -p, hi = zero ? q : -q, sl = P(r, [0, 1]), sr = P(r, [0, 1]); const A = sl ? lo - 1 : lo, B = sr ? hi + 1 : hi;
    const xs = []; for (let x = lo; x <= hi; x++) xs.push(x); const k = xs.filter(x => x < 0).length;
    return { t: "num", q: `Tính tích của tất cả các số nguyên x thoả mãn ${M(`${N(A)} ${sl ? "<" : "\\le"} x ${sr ? "<" : "\\le"} ${N(B)}`)}.`, a: prod, gy: zero ? `Trong các số x có số nào đặc biệt?` : `Xác định dấu của tích bằng cách đếm số thừa số âm.`, c: { A, B, sl, sr },
      lg: LG(`Liệt kê các số x rồi xét dấu tích.`, [
        S(`x ∈ {${xs.map(x => M(N(x))).join("; ")}}.`, `Dấu “<” không lấy đầu mút.`, `Liệt kê từ ${M(N(lo))} đến ${M(N(hi))}.`, [`Nhỏ nhất ${M(N(lo))}, lớn nhất ${M(N(hi))}.`]),
        zero ? S(`Có thừa số 0 nên tích bằng 0.`, QT.daunhieu, `Trong các số x có số 0.`, [`${M(xs.map(Z).join(" \\cdot "))} có thừa số 0.`], `Lỗi hay gặp: mải nhân các số khác mà bỏ qua số 0.`)
          : S(`Có ${k} thừa số âm nên tích ${prod > 0 ? "dương" : "âm"}: ${M(`= ${prod > 0 ? "" : "-"}(${xs.map(x => -x).join(" \\cdot ")}) = ${N(prod)}`)}.`, QT.daunhieu, `Đếm thừa số âm rồi nhân các phần số tự nhiên.`, [`Số thừa số âm: ${k} (${k % 2 ? "lẻ" : "chẵn"}).`, `${M(xs.map(x => -x).join(" \\cdot ") + " = " + Math.abs(prod))}.`, `Tích: ${M(N(prod))}.`])],
        `Tích bằng ${M(N(prod))}.`) };
  });
  // 043 tìm x: a·x = b
  add(5, "tim-x-nhan", B17, "Tìm x trong phép nhân", AP(14, "Câu 9"), r => {
    const a = R(r, 2, 15) * P(r, [-1, 1]), x = R(r, 2, 40) * P(r, [-1, 1]); if (a > 0 && x > 0) return null; const b = a * x;
    return { t: "num", q: `Tìm số nguyên x, biết ${M(`${N(a)} \\cdot x = ${N(b)}`)}.`, a: x, gy: `Thừa số chưa biết = tích : thừa số đã biết.`, c: { a, b },
      lg: LG(`x là thừa số chưa biết.`, [S(`${M(`x = ${N(b)} : ${Z(a)} = ${N(x)}`)}.`, `Muốn tìm thừa số chưa biết, ta lấy tích chia cho thừa số đã biết. ${QT.chia}`, `Tích ${M(N(b))}, thừa số đã biết ${M(N(a))}.`, lamChia(b, a), `Kiểm tra lại: ${M(`${Z(a)} \\cdot ${Z(x)} = ${N(b)}`)}.`)],
        `${M(`x = ${N(x)}`)}.`) };
  });
  // 044 tìm x: a·x + b = c
  add(5, "tim-x-ax+b", B17, "Tìm x: dạng a·x + b = c", HN("Giang Biên", "Bài 3b"), r => {
    const a = R(r, 2, 12) * P(r, [-1, 1]), x = R(r, 1, 20) * P(r, [-1, 1]), b = R(r, 5, 99) * P(r, [-1, 1]), c = a * x + b;
    return { t: "num", q: `Tìm số nguyên x, biết ${M(`${N(a)} x ${b < 0 ? "-" : "+"} ${Math.abs(b)} = ${N(c)}`)}.`, a: x, gy: `Tìm ${M(N(a) + "x")} trước, rồi mới tìm x.`, c: { a, b, c },
      lg: LG(`Coi ${M(N(a) + "x")} là một số hạng chưa biết.`, [
        S(`${M(`${N(a)}x = ${N(c)} ${b < 0 ? "+" : "-"} ${Math.abs(b)} = ${N(a * x)}`)}.`, b < 0 ? `Số bị trừ = hiệu + số trừ.` : `Số hạng chưa biết = tổng − số hạng đã biết.`, `Chuyển ${Math.abs(b)} sang vế phải.`, b < 0 ? lamCong(c, -b) : lamTru(c, b)),
        S(`${M(`x = ${N(a * x)} : ${Z(a)} = ${N(x)}`)}.`, `Thừa số chưa biết = tích : thừa số đã biết. ${QT.chia}`, `Chia cho ${M(N(a))}.`, lamChia(a * x, a), `Kiểm tra lại: ${M(`${N(a)} \\cdot ${Z(x)} ${b < 0 ? "-" : "+"} ${Math.abs(b)} = ${N(c)}`)}.`)],
        `${M(`x = ${N(x)}`)}.`) };
  });
  // 045 sắp xếp các tích
  add(5, "order-tich", B16, "So sánh các tích", SGK(B16), r => {
    const L0 = []; let g = 0; while (L0.length < 4 && g++ < 300) { const x = R(r, -15, 15), y = R(r, -15, 15); if (!x || !y || (x > 0 && y > 0)) continue; const e = { tx: `${Z(x)} \\cdot ${Z(y)}`, v: x * y, x, y }; if (!L0.some(z => z.v === e.v)) L0.push(e); } if (L0.length < 4) return null;
    const tang = r() < 0.5, o = L0.slice().sort((p, q) => tang ? p.v - q.v : q.v - p.v);
    return { t: "order", q: `Sắp xếp các tích sau theo thứ tự giá trị ${tang ? "tăng dần" : "giảm dần"}.`, items: o.map(e => M(e.tx)), gy: `Xác định dấu từng tích trước: tích dương lớn hơn tích âm.`, c: { ps: o.map(e => [e.x, e.y]), tang },
      lg: LG(`Tính từng tích theo quy tắc dấu rồi so sánh.`, [
        S(`${o.map(e => M(`${e.tx} = ${N(e.v)}`)).join("; ")}.`, `${QT.nhankd} ${QT.nhancd}`, `Tính từng tích.`, o.map(e => `${M(`${e.tx} = ${N(e.v)}`)} (${(e.x < 0) === (e.y < 0) ? "cùng dấu" : "khác dấu"}).`)),
        S(`${o.map(e => N(e.v)).join(tang ? " < " : " > ")}.`, QT.sosanh, `So sánh các giá trị.`, [`Tích âm nhỏ hơn tích dương.`])],
        `${o.map(e => M(e.tx)).join(" ; ")}.`) };
  });
  // 046 lãi lỗ 4 tháng (bảng)
  add(5, "lai-lo-4", B14, "Bài toán lãi – lỗ (cộng nhiều số nguyên)", AP(4, "Bài 3a"), r => {
    const v = Array.from({ length: 4 }, () => R(r, 3, 40) * (r() < 0.45 ? -1 : 1)); if (v.filter(x => x < 0).length < 1 || v.filter(x => x > 0).length < 1) return null; const s = v.reduce((a, b) => a + b, 0); if (!s) return null;
    const ten = P(r, ["Cửa hàng bánh Nắng Mai", "Một cửa hàng văn phòng phẩm", "Một quán nước", "Một cửa hàng hoa quả", "Một tiệm sách"]);
    return { t: "num", q: `${ten} ghi lợi nhuận 4 tháng đầu năm trong bảng bên (đơn vị: triệu đồng; số dương là lãi, số âm là lỗ). Tính tổng lợi nhuận của cửa hàng sau 4 tháng (triệu đồng).`, a: s,
      gy: `Cộng bốn số nguyên trong bảng.`, c: { v }, fig: figBang([["Tháng", "1", "2", "3", "4"], ["Lợi nhuận", ...v.map(String)]], { cot0: true }),
      lg: LG(`Tổng lợi nhuận = tổng các số trong bảng; kết quả dương là lãi, âm là lỗ.`, [
        S(`${M(TC(v))}.`, `Lãi biểu thị bằng số dương, lỗ biểu thị bằng số âm.`, `Đọc bảng.`, v.map((x, i) => `Tháng ${i + 1}: ${x > 0 ? "lãi" : "lỗ"} ${Math.abs(x)} triệu → ${M(N(x))}.`)),
        S(`Tổng ${M("= " + N(s))}.`, `Tính chất giao hoán, kết hợp: gom số dương, gom số âm.`, `Cộng nhóm dương, nhóm âm rồi cộng lại.`, [`Nhóm dương: ${v.filter(x => x > 0).join(" + ")} = ${v.filter(x => x > 0).reduce((a, b) => a + b, 0)}.`, `Nhóm âm: ${M(v.filter(x => x < 0).map(Z).join(" + ") + " = " + N(v.filter(x => x < 0).reduce((a, b) => a + b, 0)))}.`, ...lamCong(v.filter(x => x > 0).reduce((a, b) => a + b, 0), v.filter(x => x < 0).reduce((a, b) => a + b, 0))])],
        `Tổng lợi nhuận là ${M(N(s))} triệu đồng (${s > 0 ? "lãi" : "lỗ"} ${Math.abs(s)} triệu đồng).`) };
  });
  // 047 kho lạnh giảm đều
  add(5, "kho-lanh", B16, "Nhiệt độ giảm đều (phép nhân)", SGK(B16), r => {
    const t0 = R(r, -5, 12), a = R(r, 2, 6), h = R(r, 2, 8), v = t0 - a * h; if (v > -2) return null;
    return { t: "num", q: `Nhiệt độ trong một kho đông lạnh lúc bắt đầu chạy máy là ${M(N(t0) + DC)} (hình bên). Cứ mỗi giờ nhiệt độ giảm ${M(a + DC)}. Sau ${h} giờ nhiệt độ trong kho là bao nhiêu độ C?`, a: v,
      gy: `Mỗi giờ thay đổi ${M(N(-a))} độ; ${h} giờ thay đổi ${M(`${h} \\cdot (-${a})`)} độ.`, c: { t0, a, h }, fig: figNhiet([{ v: t0, ten: `Lúc đầu: ${TM(t0)} °C` }]),
      lg: LG(`Giảm ${a} độ mỗi giờ nghĩa là mỗi giờ nhiệt độ thay đổi ${M(N(-a))} độ.`, [
        S(`Sau ${h} giờ nhiệt độ thay đổi ${M(`${h} \\cdot (-${a}) = ${N(-a * h)}`)} (°C).`, QT.nhankd, `Nhân số giờ với mức thay đổi mỗi giờ.`, lamNhan(h, -a)),
        S(`${M(`${Z(t0)} + ${Z(-a * h)} = ${N(v)}`)} (°C).`, ctCong(t0, -a * h), `Cộng nhiệt độ ban đầu với mức thay đổi.`, lamCong(t0, -a * h))],
        `Sau ${h} giờ nhiệt độ là ${M(N(v) + DC)}.`) };
  });
  // 048 số ước nguyên
  add(5, "so-uoc", B17, "Đếm các ước nguyên của một số", AP(6, "Câu 9"), r => {
    const n = R(r, 6, 120); const dv = divs(n); if (dv.length < 4) return null; const sn = P(r, [-1, 1]);
    return { t: "num", q: `Số ${M(N(sn * n))} có tất cả bao nhiêu ước là số nguyên (kể cả ước âm)?`, a: 2 * dv.length, gy: `Mỗi ước dương d cho thêm một ước âm ${M("-d")}.`, c: { n: sn * n },
      lg: LG(`Tìm các ước dương rồi nhân đôi.`, [
        S(`Ước dương của ${n}: ${dv.join("; ")} (${dv.length} ước).`, `Ước của ${M("-n")} cũng là ước của n. Tìm ước dương bằng cách xét các cặp tích bằng n.`, `Liệt kê theo cặp.`, dv.filter(d => d * d <= n).map(d => `${M(`${n} = ${d} \\cdot ${n / d}`)}.`)),
        S(`Số ước nguyên: ${M(`2 \\cdot ${dv.length} = ${2 * dv.length}`)}.`, QT.uoc, `Mỗi ước dương d ứng với ước âm ${M("-d")}.`, [`Các ước âm: ${dv.map(d => M(N(-d))).join("; ")}.`], `Lỗi hay gặp: chỉ đếm ước dương.`)],
        `Có ${2 * dv.length} ước nguyên.`) };
  });
  // 049 kéo thả: bội trong khoảng
  add(5, "fill-boi-khoang", B17, "Bội của một số nguyên trong một khoảng", AP(2, "Bài 2b"), r => {
    const k = R(r, 3, 9), m = R(r, 12, 60); const xs = []; for (let x = -m + 1; x < m; x++) if (x % k === 0) xs.push(x); const cnt = xs.length, mx = Math.max(...xs); if (String(cnt) === String(mx)) return null;
    const ex = uniq("", [cnt + 1, cnt - 1, mx + k, m, cnt + 2].map(String)).filter(z => z !== String(cnt) && z !== String(mx)).slice(0, 3);
    return { t: "fill", q: `Cho x là bội của ${M(N(-k))} và ${M(`${N(-m)} < x < ${m}`)}. Có tất cả [[1]] số x như vậy; số x lớn nhất là [[2]].`, slots: [String(cnt), String(mx)], extra: ex,
      gy: `Bội của ${M(N(-k))} cũng là bội của ${k}: ${M(`0; \\pm ${k}; \\pm ${2 * k}; \\dots`)}`, c: { k, m },
      lg: LG(`Bội của ${M(N(-k))} là các số ${M(k + "q")} (q nguyên), nằm đối xứng qua 0.`, [
        S(`Các bội dương nhỏ hơn ${m}: ${xs.filter(x => x > 0).join("; ")}.`, QT.uoc, `Lấy ${k}, ${2 * k}, … đến khi còn nhỏ hơn ${m}.`, [`Số lớn nhất là ${mx} (vì ${mx + k} ≥ ${m}).`]),
        S(`Số x: ${M(`2 \\cdot ${(cnt - 1) / 2} + 1 = ${cnt}`)} (cả số 0).`, `Nếu b là bội thì ${M("-b")} cũng là bội; 0 là bội của mọi số nguyên khác 0.`, `Đếm bội dương, bội âm và số 0.`, [`${(cnt - 1) / 2} bội dương, ${(cnt - 1) / 2} bội âm và số 0.`], `Lỗi hay gặp: quên số 0.`)],
        `Có ${cnt} số; lớn nhất là ${mx}.`) };
  });
  // 050 đúng/sai về phép nhân
  add(5, "tf-nhan", B16, "Tính chất của phép nhân số nguyên", AP(12, "Câu 8"), r => {
    const ty = R(r, 0, 2); let st, ok, c;
    if (ty === 0) { const x = R(r, -20, -2), y = R(r, -20, 20); if (!y) return null; const z = r() < 0.5 ? x * y : -x * y; st = `${M(`${Z(x)} \\cdot ${Z(y)} = ${N(z)}`)}`; ok = z === x * y; c = { ty, x, y, z }; }
    else if (ty === 1) { const x = R(r, -20, 19); let y; do { y = R(r, -20, 20); } while (y <= x); const k = R(r, 2, 9) * P(r, [-1, 1]); st = `Vì ${M(`${N(x)} < ${N(y)}`)} nên ${M(`${Z(x)} \\cdot ${Z(k)} < ${Z(y)} \\cdot ${Z(k)}`)}`; ok = x * k < y * k; c = { ty, x, y, k }; }
    else { const n = R(r, 2, 9), e = R(r, 3, 4), sg = r() < 0.5; const v = Math.pow(-n, e) * (sg ? 1 : -1); st = `${M(Array(e).fill(`(-${n})`).join(" \\cdot ") + " = " + N(v))}`; ok = v === Math.pow(-n, e); c = { ty, n, e, v }; }
    return { t: "tf", q: `Đúng hay sai: “${st}”?`, a: ok, gy: ty === 1 ? `Nhân hai vế với số âm thì dấu bất đẳng thức đổi chiều.` : `Kiểm tra dấu của tích trước.`, c,
      lg: LG(`Xét dấu theo quy tắc nhân số nguyên rồi kiểm tra.`, [
        ty === 0 ? S(`${M(`${Z(c.x)} \\cdot ${Z(c.y)} = ${N(c.x * c.y)}`)}.`, ctNhan(c.x, c.y), `Tính tích.`, lamNhan(c.x, c.y))
          : ty === 1 ? S(`${M(`${Z(c.x)} \\cdot ${Z(c.k)} = ${N(c.x * c.k)}`)}, ${M(`${Z(c.y)} \\cdot ${Z(c.k)} = ${N(c.y * c.k)}`)}.`, `${QT.nhankd} ${QT.nhancd}`, `Tính hai vế.`, [...lamNhan(c.x, c.k), ...lamNhan(c.y, c.k), `So sánh: ${M(`${N(c.x * c.k)} ${c.x * c.k < c.y * c.k ? "<" : ">"} ${N(c.y * c.k)}`)}.`])
            : S(`Có ${c.e} thừa số âm (${c.e % 2 ? "lẻ" : "chẵn"}) nên tích bằng ${M(N(Math.pow(-c.n, c.e)))}.`, QT.daunhieu, `Đếm số thừa số âm và nhân phần số tự nhiên.`, [`${M(Array(c.e).fill(c.n).join(" \\cdot ") + " = " + Math.pow(c.n, c.e))}.`, `Dấu: ${c.e % 2 ? "“−”" : "“+”"}.`]),
        S(`Khẳng định ${ok ? "ĐÚNG" : "SAI"}.`, `Đối chiếu.`, `So với Bước 1.`, [ok ? `Khớp.` : `Không khớp.`], ty === 1 ? `Mẹo nhớ: nhân với số âm thì “đổi chiều” dấu ${M("<")}.` : undefined)],
        `Khẳng định ${ok ? "đúng" : "sai"}.`) };
  });
  /* ======================= CẢNH GIỚI 6 – THÔNG HIỂU ======================= */
  // 051 tính nhanh tích
  add(6, "nhanh-tich", B16, "Tính nhanh tích (giao hoán, kết hợp)", SGK(B16), r => {
    const pr = P(r, [[25, 4], [50, 2], [20, 5], [4, 25], [2, 50], [5, 20]]), s1 = P(r, [-1, 1]), s2 = P(r, [-1, 1]), s3 = P(r, [-1, 1]), m = R(r, 3, 99); if (s1 > 0 && s2 > 0 && s3 > 0) return null;
    const x = s1 * pr[0], y = s2 * pr[1], z = s3 * m, v = x * y * z; if (v < -999 || v > 9999 || m % 10 === 0) return null; const ord = P(r, [[x, z, y], [z, x, y], [x, y, z]]);
    return { t: "num", q: `Tính nhanh: ${M(ord.map(Z).join(" \\cdot "))}.`, a: v, gy: `Ghép ${M(`${Z(x)} \\cdot ${Z(y)}`)} trước.`, c: { f: ord },
      lg: LG(`${pr[0]} · ${pr[1]} = 100 nên ghép hai thừa số này trước.`, [
        S(`${M(`= [${Z(x)} \\cdot ${Z(y)}] \\cdot ${Z(z)}`)}.`, `Tính chất giao hoán và kết hợp của phép nhân.`, `Đổi chỗ để hai thừa số có tích tròn trăm đứng cạnh nhau.`, [`${pr[0]} · ${pr[1]} = 100.`]),
        S(`${M(`${Z(x)} \\cdot ${Z(y)} = ${N(x * y)}`)}.`, ctNhan(x, y), `Nhân cặp đã ghép.`, lamNhan(x, y)),
        S(`${M(`${Z(x * y)} \\cdot ${Z(z)} = ${N(v)}`)}.`, ctNhan(x * y, z), `Nhân với thừa số còn lại.`, lamNhan(x * y, z))],
        `Kết quả bằng ${M(N(v))}.`) };
  });
  // 052 thứ tự thực hiện phép tính
  add(6, "thu-tu", B17, "Thứ tự thực hiện phép tính với số nguyên", AP(6, "Bài 1b"), r => {
    const b = R(r, 2, 9), q0 = R(r, 2, 15), a = -b * q0, c = R(r, 2, 12), d = R(r, 2, 12) * P(r, [-1, 1]), op = P(r, ["+", "-"]);
    const t1 = a / b, t2 = c * d, v = op === "+" ? t1 + t2 : t1 - t2;
    return { t: "num", q: `Tính ${M(`${Z(a)} : ${b} ${op} ${c} \\cdot ${Z(d)}`)}.`, a: v, gy: `Nhân, chia trước; cộng, trừ sau.`, c: { a, b, c, d, op },
      lg: LG(`Biểu thức không có ngoặc: làm phép chia, phép nhân trước rồi mới ${op === "+" ? "cộng" : "trừ"}.`, [
        S(`${M(`${Z(a)} : ${b} = ${N(t1)}`)}.`, QT.chia, `Phép chia.`, lamChia(a, b)),
        S(`${M(`${c} \\cdot ${Z(d)} = ${N(t2)}`)}.`, ctNhan(c, d), `Phép nhân.`, lamNhan(c, d)),
        S(`${M(`${Z(t1)} ${op} ${Z(t2)} = ${N(v)}`)}.`, op === "+" ? ctCong(t1, t2) : QT.tru, `Phép tính cuối.`, op === "+" ? lamCong(t1, t2) : lamTru(t1, t2), `Lỗi hay gặp: làm từ trái sang phải mà không ưu tiên nhân, chia.`)],
        `Kết quả bằng ${M(N(v))}.`) };
  });
  // 053 tìm x: (x + a)·b = c
  add(6, "tim-x-ngoac", B17, "Tìm x: dạng (x + a) · b = c", AP(7, "Bài 2b"), r => {
    const a = R(r, 1, 20) * P(r, [-1, 1]), b = R(r, 2, 9) * P(r, [-1, 1]), x = R(r, -25, 25); if (x + a === 0 || !x) return null; const c = (x + a) * b;
    const lhs = `(x ${a < 0 ? "-" : "+"} ${Math.abs(a)}) \\cdot ${Z(b)}`;
    return { t: "num", q: `Tìm số nguyên x, biết ${M(`${lhs} = ${N(c)}`)}.`, a: x, gy: `Tìm ${M(`x ${a < 0 ? "-" : "+"} ${Math.abs(a)}`)} trước.`, c: { a, b, c },
      lg: LG(`Coi ${M(`x ${a < 0 ? "-" : "+"} ${Math.abs(a)}`)} là thừa số chưa biết.`, [
        S(`${M(`x ${a < 0 ? "-" : "+"} ${Math.abs(a)} = ${N(c)} : ${Z(b)} = ${N(x + a)}`)}.`, `Thừa số chưa biết = tích : thừa số đã biết. ${QT.chia}`, `Chia cho ${M(N(b))}.`, lamChia(c, b)),
        S(`${M(`x = ${N(x + a)} ${a < 0 ? "+" : "-"} ${Math.abs(a)} = ${N(x)}`)}.`, a < 0 ? `Số bị trừ = hiệu + số trừ.` : `Số hạng chưa biết = tổng − số hạng đã biết.`, `Tìm x.`, a < 0 ? lamCong(x + a, -a) : lamTru(x + a, a), `Kiểm tra lại: ${M(`(${N(x)} ${a < 0 ? "-" : "+"} ${Math.abs(a)}) \\cdot ${Z(b)} = ${Z(x + a)} \\cdot ${Z(b)} = ${N(c)}`)}.`)],
        `${M(`x = ${N(x)}`)}.`) };
  });
  // 054 tìm x: a·(x − b) + c = 0
  add(6, "tim-x-pp", B17, "Tìm x: dạng a · (x − b) + c = 0", AP(8, "Bài 2b"), r => {
    const a = R(r, 2, 9), b = R(r, 1, 15), t = R(r, -12, 12); if (!t) return null; const c = -a * t, x = b + t; if (!x) return null;
    return { t: "num", q: `Tìm số nguyên x, biết ${M(`${a} \\cdot (x - ${b}) ${c < 0 ? "-" : "+"} ${Math.abs(c)} = 0`)}.`, a: x, gy: `Tìm ${M(`${a} \\cdot (x - ${b})`)} trước, rồi đến ${M(`x - ${b}`)}.`, c: { a, b, c },
      lg: LG(`Đi từ ngoài vào trong: tìm tích, rồi thừa số, rồi x.`, [
        S(`${M(`${a} \\cdot (x - ${b}) = ${N(-c)}`)}.`, `Hai số có tổng bằng 0 là hai số đối nhau.`, `${M(`${a}(x - ${b})`)} và ${M(N(c))} có tổng bằng 0.`, [`Số đối của ${M(N(c))} là ${M(N(-c))}.`]),
        S(`${M(`x - ${b} = ${N(-c)} : ${a} = ${N(t)}`)}.`, `Thừa số = tích : thừa số đã biết. ${QT.chia}`, `Chia cho ${a}.`, lamChia(-c, a)),
        S(`${M(`x = ${N(t)} + ${b} = ${N(x)}`)}.`, `Số bị trừ = hiệu + số trừ.`, `Cộng ${b}.`, lamCong(t, b), `Kiểm tra lại: ${M(`${a} \\cdot ${Z(t)} ${c < 0 ? "-" : "+"} ${Math.abs(c)} = 0`)}.`)],
        `${M(`x = ${N(x)}`)}.`) };
  });
  // 055 kéo thả: hai số biết tổng và hiệu
  add(6, "fill-tong-hieu", B14, "Tìm hai số nguyên biết tổng và hiệu", AP(1, "Câu 9"), r => {
    const a = R(r, -40, 40), b = R(r, -40, 40); if (a <= b || (a > 0 && b > 0) || !a || !b) return null; const s = a + b, d = a - b; if (!s) return null;
    const ex = uniq("", [-a, -b, s, d, b - 1].map(x => M(N(x)))).filter(z => z !== M(N(a)) && z !== M(N(b))).slice(0, 3);
    return { t: "fill", q: `Hai số nguyên a và b có tổng bằng ${M(N(s))} và a lớn hơn b là ${d} đơn vị. Khi đó ${M("a =")} [[1]] và ${M("b =")} [[2]].`, slots: [M(N(a)), M(N(b))], extra: ex,
      gy: `${M(`a + b = ${N(s)}`)} và ${M(`a - b = ${d}`)}: cộng hai đẳng thức để được 2a.`, c: { s, d },
      lg: LG(`Số lớn = (tổng + hiệu) : 2; số nhỏ = số lớn − hiệu.`, [
        S(`${M(`a = (${N(s)} + ${d}) : 2 = ${N(2 * a)} : 2 = ${N(a)}`)}.`, `Cộng ${M("a + b")} với ${M("a - b")}: ${M("(a + b) + (a - b) = 2a")}.`, `Thay tổng và hiệu.`, [...lamCong(s, d), ...lamChia(2 * a, 2)]),
        S(`${M(`b = ${N(a)} - ${d} = ${N(b)}`)}.`, QT.tru, `Lấy số lớn trừ hiệu.`, lamTru(a, d), `Kiểm tra lại: ${M(`${Z(a)} + ${Z(b)} = ${N(s)}`)}.`)],
        `${M(`a = ${N(a)},\\ b = ${N(b)}`)}.`) };
  });
  // 056 mực nước hồ chứa
  add(6, "muc-nuoc", B14, "Bài toán mực nước thay đổi", AP(12, "Bài 3"), r => {
    const a = R(r, 2, 15), b = R(r, 2, 15), c = R(r, 5, 30), v = -a - b + c; if (v === 0) return null;
    return { t: "num", q: `Mực nước của một hồ chứa lúc đầu đúng bằng mực chuẩn (0 cm). Ngày thứ nhất mực nước giảm ${a} cm; ngày thứ hai giảm thêm ${b} cm; ngày thứ ba mực nước dâng lên ${c} cm. Sau ba ngày, mực nước của hồ so với mực chuẩn được biểu thị bởi số nguyên nào (cm)?`, a: v,
      gy: `Giảm: số âm; dâng: số dương; cộng lại.`, c: { a, b, c }, fig: figNuoc([{ v: -a, ten: `sau ngày 1: ${TM(-a)} cm` }, { v: -a - b, ten: `sau ngày 2: ${TM(-a - b)} cm` }]),
      lg: LG(`Mỗi lần thay đổi là một số nguyên: giảm a cm là ${M("-a")}, dâng c cm là ${M("+c")}.`, [
        S(`Sau ngày 2: ${M(`${Z(-a)} + ${Z(-b)} = ${N(-a - b)}`)} (cm).`, QT.cong2am, `Hai lần giảm liên tiếp.`, lamCong(-a, -b)),
        S(`Sau ngày 3: ${M(`${Z(-a - b)} + ${c} = ${N(v)}`)} (cm).`, ctCong(-a - b, c), `Dâng lên ${c} cm.`, lamCong(-a - b, c))],
        `Mực nước là ${M(N(v))} cm (${v > 0 ? "cao hơn" : "thấp hơn"} mực chuẩn ${Math.abs(v)} cm).`) };
  });
  // 057 thang máy – tổng số tầng đã đi
  add(6, "thang-tong", B14, "Thang máy: tổng quãng đường di chuyển", AP(3, "Bài 3b"), r => {
    const ham = R(r, 2, 4), cao = R(r, 6, 9), f = [R(r, -ham, cao)]; for (let i = 0; i < 3; i++) { let g; do { g = R(r, -ham, cao); } while (g === f[f.length - 1]); f.push(g); } if (!f.some(x => x < 0)) return null;
    const leg = f.slice(1).map((x, i) => Math.abs(x - f[i])), s = leg.reduce((a, b) => a + b, 0), tt = x => x === 0 ? "tầng trệt" : `tầng ${M(N(x))}`;
    return { t: "num", q: `Một toà nhà có ${ham} tầng hầm (đánh số âm), tầng trệt là tầng 0 và các tầng ${M(`1; \\dots; ${cao}`)} (hình bên). Thang máy xuất phát từ ${tt(f[0])}, đi đến ${tt(f[1])}, rồi đến ${tt(f[2])}, cuối cùng đến ${tt(f[3])}. Thang máy đã di chuyển qua tổng cộng bao nhiêu tầng?`, a: s,
      gy: `Mỗi chặng: số tầng = số lớn − số bé.`, c: { f }, fig: figTang(-ham, cao, [{ v: f[0], ten: "xuất phát" }]),
      lg: LG(`Quãng đường mỗi chặng là hiệu giữa số tầng lớn hơn và số tầng nhỏ hơn; cộng ba chặng.`, f.slice(1).map((x, i) => {
        const hi = Math.max(x, f[i]), lo = Math.min(x, f[i]);
        return S(`Chặng ${i + 1}: ${M(`${N(hi)} - ${Z(lo)} = ${hi - lo}`)} tầng.`, `Khoảng cách giữa hai tầng = số tầng cao hơn − số tầng thấp hơn. ${QT.tru}`, `Từ ${tt(f[i])} đến ${tt(x)}.`, lamTru(hi, lo));
      }).concat([S(`Tổng: ${M(leg.join(" + ") + " = " + s)} tầng.`, `Cộng các số tự nhiên.`, `Cộng ba chặng.`, [`${leg.join(" + ")} = ${s}.`], `Lỗi hay gặp: cộng các số tầng có dấu (đi xuống không làm quãng đường âm).`)]),
        `Thang máy di chuyển qua ${s} tầng.`) };
  });
  // 058 rút gọn biểu thức có ngoặc
  add(6, "rut-gon-ngoac", B15, "Tính nhanh bằng quy tắc dấu ngoặc", SGK(B15), r => {
    const A = R(r, 100, 3000), u = R(r, 11, 99), v = R(r, 11, 99), w = R(r, 11, 99); if (new Set([u, v, w]).size < 3) return null;
    const ex = `(${A} + ${u} - ${v}) - (${u} - ${v} - ${w})`, val = A + w;
    const d = D3(M(N(val)), [A - w, A + 2 * u - 2 * v + w, A - 2 * v + w, A + 2 * u - w].map(x => M(N(x))));
    return { t: "mc", q: `Giá trị của biểu thức ${M(ex)} là`, a: M(N(val)), d, gy: `Bỏ ngoặc rồi nhóm các số đối nhau.`, c: { A, u, v, w },
      lg: LG(`Bỏ ngoặc, các số ${u} và ${v} sẽ triệt tiêu.`, [
        S(`${M(`= ${A} + ${u} - ${v} - ${u} + ${v} + ${w}`)}.`, QT.ngoac, `Ngoặc thứ hai có dấu “−” đằng trước: đổi dấu ${M(`+${u}`)}, ${M(`-${v}`)}, ${M(`-${w}`)}.`, [`Ngoặc thứ nhất giữ nguyên: ${M(`${A} + ${u} - ${v}`)}.`, `Ngoặc thứ hai đổi dấu: ${M(`- ${u} + ${v} + ${w}`)}.`]),
        S(`${M(`= ${A} + (${u} - ${u}) + (-${v} + ${v}) + ${w} = ${N(val)}`)}.`, `Tính chất giao hoán, kết hợp; hai số đối nhau có tổng bằng 0.`, `Nhóm các cặp đối nhau.`, [`${M(`${u} - ${u} = 0`)}, ${M(`-${v} + ${v} = 0`)}.`, `${M(`${A} + ${w} = ${N(val)}`)}.`])],
        `Chọn ${M(N(val))}.`) };
  });
  // 059 con kiến trên trục số
  add(6, "kien-truc", B14, "Di chuyển trên trục số", SGK(B14), r => {
    const a = R(r, -6, 6), b = R(r, 2, 9), c = R(r, 2, 9), sang = P(r, [0, 1]), m1 = sang ? -b : b, p1 = a + m1, v = p1 + (sang ? c : -c); if (v === a || Math.abs(p1) > 14 || Math.abs(v) > 14) return null;
    const con = P(r, ["Một con kiến", "Một chú ếch", "Một robot", "Một chú rùa"]);
    const lo = Math.min(a, p1, v, 0) - 2, hi = Math.max(a, p1, v, 0) + 2;
    return { t: "num", q: `${con} đang ở điểm ${M(N(a))} trên trục số. Nó di chuyển sang ${sang ? "trái" : "phải"} ${b} đơn vị, rồi sang ${sang ? "phải" : "trái"} ${c} đơn vị (hình bên). Hỏi lúc đó nó ở điểm nào?`, a: v,
      gy: `Sang phải: cộng; sang trái: trừ.`, c: { a, m1, m2: sang ? c : -c }, fig: figTruc(lo, hi, [{ v: a, ten: "S" }], [{ a, b: p1, nhan: (m1 > 0 ? "+" : "−") + Math.abs(m1) }, { a: p1, b: v, nhan: (sang ? "+" : "−") + c }], { an: [v, p1] }),
      lg: LG(`Di chuyển sang phải m đơn vị là cộng m; sang trái m đơn vị là trừ m.`, [
        S(`${M(`${Z(a)} ${m1 > 0 ? "+" : "-"} ${b} = ${N(p1)}`)}.`, m1 > 0 ? ctCong(a, b) : QT.tru, `Lần thứ nhất sang ${sang ? "trái" : "phải"} ${b}.`, m1 > 0 ? lamCong(a, b) : lamTru(a, b)),
        S(`${M(`${Z(p1)} ${sang ? "+" : "-"} ${c} = ${N(v)}`)}.`, sang ? ctCong(p1, c) : QT.tru, `Lần thứ hai sang ${sang ? "phải" : "trái"} ${c}.`, sang ? lamCong(p1, c) : lamTru(p1, c))],
        `Nó ở điểm ${M(N(v))}.`) };
  });
  // 060 chữ số trong so sánh số âm
  add(6, "chu-so-ss", B13, "So sánh số nguyên âm có chữ số chưa biết", SGK(B13), r => {
    const d = R(r, 0, 9), p = R(r, 2, 9), e = R(r, 0, 9), lon = r() < 0.5, T = 10 * p + e; let cnt = 0; for (let x = 1; x <= 9; x++) { const v = 10 * x + d; if (lon ? v < T : v > T) cnt++; } if (cnt === 0 || cnt === 9) return null;
    return { t: "num", q: `Có bao nhiêu chữ số x (${M("x \\ne 0")}) để ${M(`-\\overline{x${d}} ${lon ? ">" : "<"} -${T}`)}?`, a: cnt, gy: `${M(`-\\overline{x${d}} ${lon ? ">" : "<"} -${T}`)} khi và chỉ khi ${M(`\\overline{x${d}} ${lon ? "<" : ">"} ${T}`)}.`, c: { d, T, lon },
      lg: LG(`Hai số âm: số nào có phần số tự nhiên nhỏ hơn thì lớn hơn.`, [
        S(`Đưa về ${M(`\\overline{x${d}} ${lon ? "<" : ">"} ${T}`)}.`, QT.sosanh, `So sánh hai phần số tự nhiên theo chiều ngược lại.`, [`${M(`-\\overline{x${d}} ${lon ? ">" : "<"} -${T}`)} nghĩa là ${M(`\\overline{x${d}}`)} ${lon ? "nhỏ hơn" : "lớn hơn"} ${T}.`], `Lỗi hay gặp: giữ nguyên chiều dấu khi bỏ dấu “−”.`),
        S(`Các chữ số x thoả mãn: ${Array.from({ length: 9 }, (_, i) => i + 1).filter(x => lon ? 10 * x + d < T : 10 * x + d > T).join("; ")}.`, `So sánh hai số có hai chữ số: so chữ số hàng chục trước.`, `Thử x từ 1 đến 9.`, [`${M(`\\overline{x${d}} = 10x + ${d}`)}.`, `Kiểm tra x = ${p}: ${10 * p + d} ${lon ? (10 * p + d < T ? "< " : "≥ ") : (10 * p + d > T ? "> " : "≤ ")}${T}.`, `Đếm được ${cnt} chữ số.`])],
        `Có ${cnt} chữ số x.`) };
  });
  /* ======================= CẢNH GIỚI 7 – VẬN DỤNG ======================= */
  // 061 tổng xen kẽ dấu
  add(7, "xen-ke", B14, "Tính tổng dãy số xen kẽ dấu", AP(3, "Câu 9"), r => {
    const n = R(r, 10, 100), le = r() < 0.5, last = le ? 2 * n + 1 : 2 * n, v = le ? n + 1 : -n;
    return { t: "num", q: `Tính ${M(`S = 1 - 2 + 3 - 4 + \\dots ${le ? `- ${2 * n} + ${2 * n + 1}` : `+ ${2 * n - 1} - ${2 * n}`}`)}.`, a: v,
      gy: `Ghép từng cặp ${M("(1 - 2), (3 - 4), \\dots")}; mỗi cặp bằng ${M("-1")}.`, c: { n, le },
      lg: LG(`Dãy có ${last} số hạng; ghép hai số liên tiếp thành một cặp có giá trị ${M("-1")}.`, [
        S(`${M(`S = (1 - 2) + (3 - 4) + \\dots + (${2 * n - 1} - ${2 * n})${le ? ` + ${2 * n + 1}` : ""}`)}.`, `Tính chất kết hợp của phép cộng: được nhóm các số hạng liên tiếp.`, `Ghép số lẻ với số chẵn liền sau.`, [`Từ 1 đến ${2 * n} có ${2 * n} số, ghép được ${n} cặp.`, le ? `Còn thừa số hạng cuối ${2 * n + 1}.` : `Không thừa số hạng nào.`]),
        S(`${M(`S = ${n} \\cdot (-1)${le ? ` + ${2 * n + 1}` : ""} = ${v}`)}.`, `Mỗi cặp ${M("(2k - 1) - 2k = -1")}. ${QT.nhankd}`, `${n} cặp, mỗi cặp ${M("-1")}.`, [`${M(`${n} \\cdot (-1) = ${-n}`)}.`, ...(le ? lamCong(-n, 2 * n + 1) : [])], `Kiểm tra lại với dãy ngắn: ${M("1 - 2 + 3 - 4 = -2")} (2 cặp), đúng.`)],
        `${M(`S = ${v}`)}.`) };
  });
  // 062 tổng các số chẵn liên tiếp từ âm sang dương
  add(7, "tong-chan", B14, "Tổng các số nguyên chẵn liên tiếp", AP(3, "Bài 1c"), r => {
    const a = R(r, 10, 50), b = R(r, 10, 50); if (a === b) return null; const lo = -2 * a, hi = 2 * b; let s = 0; for (let x = lo; x <= hi; x += 2) s += x; if (s < -999) return null;
    const k = Math.min(a, b);
    return { t: "num", q: `Tính tổng ${M(`M = ${TC([lo, lo + 2, lo + 4])} + \\dots + ${TC([hi - 2, hi])}`)} (tổng các số nguyên chẵn từ ${M(N(lo))} đến ${hi}).`, a: s,
      gy: `Ghép các cặp số đối nhau như ${M(`(-${2 * k}) + ${2 * k}`)}.`, c: { lo, hi },
      lg: LG(`Các số chẵn từ ${M(N(-2 * k))} đến ${2 * k} triệt tiêu từng cặp; chỉ còn các số ${a > b ? `từ ${M(N(lo))} đến ${M(N(-2 * k - 2))}` : `từ ${2 * k + 2} đến ${hi}`}.`, [
        S(`Các cặp ${M(`(-${2 * k}) + ${2 * k}`)}, …, ${M("(-2) + 2")} và số 0 có tổng bằng 0.`, `Hai số đối nhau có tổng bằng 0; tính chất giao hoán, kết hợp.`, `Ghép mỗi số âm với số đối của nó.`, [`Từ ${M(N(-2 * k))} đến ${2 * k} có tổng 0.`]),
        S(`Còn lại: ${a > b ? M(`${N(lo)} + \\dots + (${N(-2 * k - 2)})`) : M(`${2 * k + 2} + \\dots + ${hi}`)} ${M("= " + N(s))}.`, `Tổng dãy cách đều = (số đầu + số cuối) · số số hạng : 2; số số hạng = (cuối − đầu) : khoảng cách + 1.`, `Áp dụng cho các số chưa ghép.`,
          a > b ? [`Số số hạng: ${M(`(${2 * a} - ${2 * k + 2}) : 2 + 1 = ${a - k}`)}.`, `Tổng phần số tự nhiên: ${M(`(${2 * k + 2} + ${2 * a}) \\cdot ${a - k} : 2 = ${-s}`)}.`, `Các số đều âm nên tổng là ${M(N(s))}.`] : [`Số số hạng: ${M(`(${hi} - ${2 * k + 2}) : 2 + 1 = ${b - k}`)}.`, `Tổng: ${M(`(${2 * k + 2} + ${hi}) \\cdot ${b - k} : 2 = ${s}`)}.`])],
        `${M(`M = ${N(s)}`)}.`) };
  });
  // 063 hiệu tổng chẵn – tổng lẻ
  add(7, "chan-tru-le", B15, "Tính hợp lí hiệu hai tổng", AP(1, "Bài 1c"), r => {
    const n = R(r, 20, 100), ty = r() < 0.5, v = ty ? n : n + 1;
    const ex = ty ? `S = (2 + 4 + 6 + \\dots + ${2 * n}) - (1 + 3 + 5 + \\dots + ${2 * n - 1})` : `S = (1 + 3 + 5 + \\dots + ${2 * n + 1}) - (2 + 4 + 6 + \\dots + ${2 * n})`;
    const d = D3(M(N(v)), [-v, ty ? n + 1 : n, 2 * v, -n - 1, n - 1].map(x => M(N(x))));
    return { t: "mc", q: `Giá trị của ${M(ex)} là`, a: M(N(v)), d, gy: `Bỏ ngoặc rồi ghép từng cặp ${ty ? M("2 - 1, 4 - 3, \\dots") : M("1, (3 - 2), (5 - 4), \\dots")}.`, c: { n, ty },
      lg: LG(`Bỏ ngoặc, ghép mỗi số chẵn với số lẻ liền ${ty ? "trước" : "sau"} nó, mỗi cặp bằng 1.`, [
        S(ty ? M(`S = (2 - 1) + (4 - 3) + \\dots + (${2 * n} - ${2 * n - 1})`) : M(`S = 1 + (3 - 2) + (5 - 4) + \\dots + (${2 * n + 1} - ${2 * n})`), QT.ngoac + ` Sau đó dùng tính chất giao hoán, kết hợp.`, `Bỏ ngoặc: các số trong ngoặc sau đổi dấu, rồi nhóm lại.`, [`Có ${n} số chẵn ${ty ? "và " + n + " số lẻ" : "và " + (n + 1) + " số lẻ"}.`, ty ? `Ghép được ${n} cặp.` : `Để riêng số 1, ghép được ${n} cặp.`]),
        S(`${M(`S = ${ty ? `${n} \\cdot 1` : `1 + ${n} \\cdot 1`} = ${v}`)}.`, `Mỗi cặp bằng 1.`, `Cộng các cặp.`, [`${n} cặp, mỗi cặp bằng 1.`], `Lỗi hay gặp: tính riêng hai tổng lớn rồi trừ, dễ nhầm.`)],
        `Chọn ${M(N(v))}.`) };
  });
  // 064 trung điểm trên trục số
  add(7, "trung-diem", B13, "Điểm chính giữa hai điểm trên trục số", SGK(B13), r => {
    const a = R(r, -12, -1), b = R(r, a + 2, 12); if ((a + b) % 2 || b - a > 22) return null; const m = (a + b) / 2, [ta, tb, tm] = P(r, [["A", "B", "M"], ["C", "D", "I"], ["P", "Q", "K"], ["E", "F", "O'"]].filter(t => t[2] !== "O'"));
    return { t: "num", q: `Trên trục số (hình bên), điểm ${ta} biểu diễn số ${M(N(a))}, điểm ${tb} biểu diễn số ${M(N(b))}. Điểm ${tm} nằm chính giữa ${ta} và ${tb}. Điểm ${tm} biểu diễn số nguyên nào?`, a: m,
      gy: `Tính khoảng cách ${ta}${tb}, lấy một nửa, rồi đi từ ${ta} sang phải chừng ấy đơn vị.`, c: { a, b },
      fig: figTruc(Math.min(a, 0) - 1, Math.max(b, 0) + 1, [{ v: a, ten: ta }, { v: b, ten: tb }, { v: m, ten: tm }], [], { an: [m], buoc: 1 }),
      lg: LG(`Điểm chính giữa cách đều hai đầu, mỗi bên bằng nửa khoảng cách ${ta}${tb}.`, [
        S(`${ta}${tb} ${M(`= ${N(b)} - (${N(a)}) = ${b - a}`)} (đơn vị).`, `Khoảng cách giữa hai điểm a < b trên trục số là ${M("b - a")}.`, `Lấy số lớn trừ số nhỏ.`, lamTru(b, a)),
        S(`${ta}${tm} ${M(`= ${b - a} : 2 = ${(b - a) / 2}`)}.`, `Điểm chính giữa chia đoạn thành hai phần bằng nhau.`, `Chia đôi khoảng cách.`, [`${M(`${b - a} : 2 = ${(b - a) / 2}`)}.`]),
        S(`${tm} biểu diễn ${M(`${N(a)} + ${(b - a) / 2} = ${N(m)}`)}.`, `Đi sang phải k đơn vị là cộng k.`, `Từ ${ta} đi sang phải ${(b - a) / 2} đơn vị.`, lamCong(a, (b - a) / 2), `Kiểm tra lại: ${tm}${tb} ${M(`= ${N(b)} - (${N(m)}) = ${b - m}`)}, bằng ${ta}${tm}.`)],
        `Điểm ${tm} biểu diễn số ${M(N(m))}.`) };
  });
  // 065 chênh lệch nhiệt độ cao nhất – thấp nhất (bảng)
  add(7, "bang-nhiet", B14, "Chênh lệch nhiệt độ từ bảng số liệu", HN("Ái Mộ", "Câu 1"), r => {
    const ten = SH(r, ["Hà Nội", "Sa Pa", "Mát-xcơ-va", "Bắc Kinh", "Xơ-un", "Ôt-ta-oa", "Băng Cốc", "Tô-ky-ô"]).slice(0, 5), t = ten.map(() => R(r, -25, 32)); if (Math.min(...t) >= 0 || new Set(t).size < 5) return null;
    const mx = Math.max(...t), mn = Math.min(...t), v = mx - mn;
    return { t: "num", q: `Bảng bên cho biết nhiệt độ lúc ${R(r, 5, 7)} giờ sáng ngày ${R(r, 1, 28)} tháng ${P(r, [12, 1, 2])} ở năm thành phố (đơn vị °C). Nhiệt độ ở nơi ấm nhất cao hơn nhiệt độ ở nơi lạnh nhất bao nhiêu độ C?`, a: v,
      gy: `Tìm nhiệt độ cao nhất và thấp nhất, rồi lấy cao nhất trừ thấp nhất.`, c: { t }, fig: figBang([["Thành phố", ...ten], ["Nhiệt độ (°C)", ...t.map(String)]], { cot0: true }),
      lg: LG(`Độ chênh lệch = nhiệt độ cao nhất − nhiệt độ thấp nhất.`, [
        S(`Cao nhất ${M(N(mx) + DC)} (${ten[t.indexOf(mx)]}), thấp nhất ${M(N(mn) + DC)} (${ten[t.indexOf(mn)]}).`, QT.sosanh, `So sánh năm số nguyên.`, [`Thứ tự tăng dần: ${t.slice().sort((x, y) => x - y).map(x => M(N(x))).join("; ")}.`]),
        S(`${M(`${N(mx)} - (${N(mn)}) = ${N(v)}`)}.`, QT.tru, `Lấy cao nhất trừ thấp nhất.`, lamTru(mx, mn), `Lỗi hay gặp: tính ${M(`${N(mx)} - ${-mn}`)} (quên dấu “−” của nhiệt độ thấp nhất).`)],
        `Cao hơn ${M(N(v) + DC)}.`) };
  });
  // 066 hiệu số bàn thắng – bàn thua
  add(7, "hieu-so", B14, "Hiệu số bàn thắng – bàn thua", SGK(B14), r => {
    const th = Array.from({ length: 4 }, () => R(r, 0, 5)), tu = Array.from({ length: 4 }, () => R(r, 0, 5)), T = th.reduce((a, b) => a + b, 0), U = tu.reduce((a, b) => a + b, 0), h = T - U; if (h === 0 || T === U || h === T || -h === U) return null;
    const doi = P(r, ["Đội Sao Mai", "Đội Hoa Phượng", "Đội Rồng Xanh", "Đội Bình Minh", "Đội lớp 6A"]);
    const d = D3(M(N(h)), [-h, T, -U, T + U].map(x => M(N(x))));
    return { t: "mc", q: `${doi} đá 4 trận, số bàn thắng và bàn thua ghi ở bảng bên. Hiệu số bàn thắng – bàn thua (tổng bàn thắng trừ tổng bàn thua) của đội sau 4 trận là`, a: M(N(h)), d,
      gy: `Mỗi trận hiệu số = bàn thắng − bàn thua; cộng các hiệu số.`, c: { th, tu }, fig: figBang([["Trận", "1", "2", "3", "4"], ["Bàn thắng", ...th.map(String)], ["Bàn thua", ...tu.map(String)]], { cot0: true }),
      lg: LG(`Hiệu số là một số nguyên: dương nếu thắng nhiều hơn thua, âm nếu ngược lại.`, [
        S(`Hiệu số từng trận: ${th.map((x, i) => M(N(x - tu[i]))).join("; ")}.`, QT.tru, `Lấy bàn thắng trừ bàn thua từng trận.`, th.map((x, i) => `Trận ${i + 1}: ${M(`${x} - ${tu[i]} = ${N(x - tu[i])}`)}.`)),
        S(`Tổng: ${M(th.map((x, i) => Z(x - tu[i])).join(" + ") + " = " + N(h))}.`, `Cộng các số nguyên (gom số dương, số âm).`, `Cộng bốn hiệu số.`, [`Cách khác: ${M(`${T} - ${U} = ${N(h)}`)}.`])],
        `Chọn ${M(N(h))}.`) };
  });
  // 067 giá trị biểu thức (x − a)(x + b)
  add(7, "gia-tri-bt", B16, "Tính giá trị biểu thức chứa chữ", SGK(B16), r => {
    const a = R(r, 1, 12), b = R(r, 1, 12), x = -R(r, 1, 12); if (x + b === 0 || a === b) return null; const v = (x - a) * (x + b);
    const d = D3(M(N(v)), [-v, (x + a) * (x + b), (x - a) * (x - b), (-x - a) * (-x + b)].map(z => M(N(z))));
    return { t: "mc", q: `Giá trị của biểu thức ${M(`A = (x - ${a}) \\cdot (x + ${b})`)} tại ${M(`x = ${N(x)}`)} là`, a: M(N(v)), d, gy: `Thay x bằng ${M(`(${N(x)})`)} – nhớ để số âm trong ngoặc.`, c: { a, b, x },
      lg: LG(`Thay giá trị của x vào biểu thức, tính trong ngoặc trước.`, [
        S(`${M(`A = (${N(x)} - ${a}) \\cdot (${N(x)} + ${b})`)}.`, `Muốn tính giá trị của biểu thức tại một giá trị của chữ, ta thay chữ bằng số đó rồi tính.`, `Thay ${M(`x = ${N(x)}`)}.`, [`Viết số âm trong ngoặc khi cần.`]),
        S(`${M(`${N(x)} - ${a} = ${N(x - a)}`)}; ${M(`${N(x)} + ${b} = ${N(x + b)}`)}.`, `${QT.tru} ${QT.congkd}`, `Tính hai ngoặc.`, [...lamTru(x, a), ...lamCong(x, b)]),
        S(`${M(`A = ${Z(x - a)} \\cdot ${Z(x + b)} = ${N(v)}`)}.`, ctNhan(x - a, x + b), `Nhân hai kết quả.`, lamNhan(x - a, x + b))],
        `Chọn ${M(N(v))}.`) };
  });
  // 068 phân phối với ba tích
  add(7, "pp-3", B16, "Tính hợp lí: đặt thừa số chung", SGK(B16), r => {
    const k = R(r, 11, 59), b = R(r, -95, 95), c = R(r, -95, 95), t = P(r, [10, -10, 20, -20, 100, -100]), d = b + c - t; if (!b || !c || !d || Math.abs(d) > 99 || (b > 0 && c > 0 && d > 0)) return null; const v = k * t; if (v < -999 || v > 9999) return null;
    const ex = `${k} \\cdot ${Z(b)} + ${k} \\cdot ${Z(c)} - ${k} \\cdot ${Z(d)}`;
    const dd = D3(M(N(v)), [-v, k * (b + c + d), k * (b - c - d), k * (t + 2 * d)].map(z => M(N(z))));
    return { t: "mc", q: `Giá trị của biểu thức ${M(ex)} là`, a: M(N(v)), d: dd, gy: `Đặt ${k} ra ngoài: ${M(`${k} \\cdot [\\dots]`)}.`, c: { k, b, c, d },
      lg: LG(`Ba tích có chung thừa số ${k}.`, [
        S(`${M(`= ${k} \\cdot [${Z(b)} + ${Z(c)} - ${Z(d)}]`)}.`, QT.pp, `Đặt thừa số chung ${k}.`, [`Ba số hạng đều có thừa số ${k}.`]),
        S(`${M(`${Z(b)} + ${Z(c)} - ${Z(d)} = ${N(t)}`)}.`, `${QT.congkd} ${QT.tru}`, `Tính trong ngoặc từ trái sang phải.`, [...lamCong(b, c), ...lamTru(b + c, d)]),
        S(`${M(`${k} \\cdot ${Z(t)} = ${N(v)}`)}.`, ctNhan(k, t), `Nhân.`, lamNhan(k, t))],
        `Chọn ${M(N(v))}.`) };
  });
  // 069 tính điểm bài thi trắc nghiệm
  add(7, "diem-thi", B16, "Tính điểm bài trắc nghiệm (cộng, trừ điểm)", SGK(B16), r => {
    const n = P(r, [20, 25, 30, 40]), cd = P(r, [3, 4, 5, 10]), tr = P(r, [1, 2]), x = R(r, 2, n - 2), y = R(r, 1, n - x), z = n - x - y; const v = x * cd - y * tr;
    return { t: "num", q: `Một bài thi có ${n} câu: mỗi câu đúng được ${M("+" + cd)} điểm, mỗi câu sai bị ${M("-" + tr)} điểm, câu bỏ trống được 0 điểm. Bạn Minh làm đúng ${x} câu, sai ${y} câu${z ? `, bỏ trống ${z} câu` : ""}. Bạn Minh được bao nhiêu điểm?`, a: v,
      gy: `Tổng điểm = (số câu đúng) · ${cd} + (số câu sai) · ${M(`(-${tr})`)}.`, c: { n, cd, tr, x, y },
      lg: LG(`Mỗi loại câu cho số điểm như nhau, nên dùng phép nhân rồi cộng.`, [
        S(`Điểm câu đúng: ${M(`${x} \\cdot ${cd} = ${x * cd}`)}.`, `Nhân số tự nhiên.`, `${x} câu, mỗi câu ${cd} điểm.`, [`${M(`${x} \\cdot ${cd} = ${x * cd}`)}.`]),
        S(`Điểm câu sai: ${M(`${y} \\cdot (-${tr}) = ${N(-y * tr)}`)}.`, QT.nhankd, `${y} câu, mỗi câu ${M("-" + tr)} điểm.`, lamNhan(y, -tr)),
        S(`Tổng: ${M(`${x * cd} + (${N(-y * tr)}) = ${N(v)}`)}.`, ctCong(x * cd, -y * tr), `Cộng (câu bỏ trống 0 điểm).`, lamCong(x * cd, -y * tr))],
        `Bạn Minh được ${M(N(v))} điểm.`) };
  });
  // 070 lãi lỗ theo sản phẩm
  add(7, "lai-lo-sp", B16, "Bài toán lãi – lỗ (nhân số nguyên)", SGK(B16), r => {
    const x = R(r, 5, 60), p = R(r, 3, 40), y = R(r, 5, 60), q = R(r, 3, 40), v = x * p - y * q; if (v === 0 || v < -999 || v > 9999) return null;
    const hang = P(r, [["áo", "quần"], ["bút", "vở"], ["cốc trà sữa", "bánh"], ["bông hoa", "chậu cây"]]);
    return { t: "num", q: `Một cửa hàng bán được ${x} chiếc ${hang[0]}, mỗi chiếc lãi ${p} nghìn đồng, và ${y} chiếc ${hang[1]}, mỗi chiếc lỗ ${q} nghìn đồng. Viết tổng số tiền lãi (nghìn đồng) của cửa hàng dưới dạng một số nguyên (lỗ thì ghi số âm).`, a: v,
      gy: `Lãi ${p} nghìn là ${M("+" + p)}, lỗ ${q} nghìn là ${M("-" + q)}.`, c: { x, p, y, q },
      lg: LG(`Lãi là số dương, lỗ là số âm; nhân với số sản phẩm rồi cộng.`, [
        S(`${M(`${x} \\cdot ${p} = ${x * p}`)}.`, `Nhân số tự nhiên.`, `Tiền lãi từ ${hang[0]}.`, [`${M(`${x} \\cdot ${p} = ${x * p}`)} (nghìn đồng).`]),
        S(`${M(`${y} \\cdot (-${q}) = ${N(-y * q)}`)}.`, QT.nhankd, `Tiền “lãi” từ ${hang[1]} là số âm.`, lamNhan(y, -q)),
        S(`${M(`${x * p} + (${N(-y * q)}) = ${N(v)}`)}.`, ctCong(x * p, -y * q), `Cộng hai phần.`, lamCong(x * p, -y * q))],
        `Tổng tiền lãi là ${M(N(v))} nghìn đồng (${v > 0 ? "lãi" : "lỗ"} ${NT(Math.abs(v))} nghìn đồng).`) };
  });
  // 071 số hạng thứ n của dãy cách đều
  add(7, "day-cach-deu", B14, "Số hạng thứ n của dãy số nguyên cách đều", SGK(B14), r => {
    const a = R(r, -30, 40), d = R(r, 2, 9) * P(r, [-1, 1]), n = R(r, 10, 60), v = a + (n - 1) * d; if (v < -999 || v > 9999 || (d > 0 && a >= 0) || (d < 0 && v >= 0)) return null;
    return { t: "num", q: `Cho dãy số ${M([a, a + d, a + 2 * d, a + 3 * d].map(x => N(x)).join("; ") + "; \\dots")} (mỗi số hạng ${d > 0 ? "hơn" : "kém"} số hạng liền trước ${Math.abs(d)} đơn vị). Số hạng thứ ${n} của dãy là bao nhiêu?`, a: v,
      gy: `Từ số hạng thứ nhất đến số hạng thứ ${n} phải ${d > 0 ? "cộng" : "trừ"} ${n - 1} lần ${Math.abs(d)}.`, c: { a, d, n },
      lg: LG(`Số hạng thứ n = số hạng đầu + (n − 1) · khoảng cách (có dấu).`, [
        S(`Thay đổi sau ${n - 1} bước: ${M(`${n - 1} \\cdot ${Z(d)} = ${N((n - 1) * d)}`)}.`, ctNhan(n - 1, d), `Mỗi bước ${d > 0 ? "cộng" : "trừ"} ${Math.abs(d)}, tức cộng ${M(N(d))}.`, lamNhan(n - 1, d)),
        S(`${M(`${Z(a)} + ${Z((n - 1) * d)} = ${N(v)}`)}.`, ctCong(a, (n - 1) * d), `Cộng với số hạng đầu.`, lamCong(a, (n - 1) * d), `Kiểm tra lại với số hạng thứ 4: ${M(`${Z(a)} + 3 \\cdot ${Z(d)} = ${N(a + 3 * d)}`)}, đúng như đề.`)],
        `Số hạng thứ ${n} là ${M(N(v))}.`) };
  });
  // 072 múi giờ
  add(7, "mui-gio", B14, "Chênh lệch múi giờ", SGK(B14), r => {
    const tp = P(r, [["Niu Oóc", -5], ["Lốt An-giơ-lét", -8], ["Luân Đôn", 0], ["Pa-ri", 1], ["Tô-ky-ô", 9], ["Đu-bai", 4], ["Mát-xcơ-va", 3], ["Ri-ô đơ Gia-nê-rô", -3]]);
    const h = R(r, 0, 23), dd = R(r, 2, 27), t = h + tp[1] - 7, hh = ((t % 24) + 24) % 24, day = dd + Math.floor(t / 24);
    const fm = (g, dy) => `${g} giờ ngày ${dy}`, wrong = [h + 7 - tp[1], h - tp[1], h + tp[1]].map(w => fm(((w % 24) + 24) % 24, dd + Math.floor(w / 24)));
    const A = fm(hh, day), d = D3(A, wrong.concat([fm(hh, day === dd ? dd + 1 : dd), fm((hh + 12) % 24, day)]));
    return { t: "mc", q: `Hà Nội dùng giờ ${M("\\text{UTC}+7")}, còn ${tp[0]} dùng giờ ${M("\\text{UTC}" + (tp[1] < 0 ? "-" + (-tp[1]) : "+" + tp[1]))} (giờ chuẩn, không tính giờ mùa hè). Khi ở Hà Nội là ${h} giờ ngày ${dd} thì ở ${tp[0]} là`, a: A, d,
      gy: `${tp[0]} lệch với Hà Nội ${M(`${N(tp[1])} - 7 = ${N(tp[1] - 7)}`)} giờ.`, c: { o: tp[1], h, dd },
      lg: LG(`Giờ ở ${tp[0]} = giờ Hà Nội + (múi giờ ${tp[0]} − múi giờ Hà Nội).`, [
        S(`Độ lệch: ${M(`${Z(tp[1])} - 7 = ${N(tp[1] - 7)}`)} giờ.`, QT.tru, `Lấy múi giờ nơi cần tìm trừ múi giờ Hà Nội.`, lamTru(tp[1], 7)),
        S(`${M(`${h} + ${Z(tp[1] - 7)} = ${N(t)}`)}.`, ctCong(h, tp[1] - 7), `Cộng độ lệch vào giờ Hà Nội.`, lamCong(h, tp[1] - 7)),
        S(`${t < 0 ? `${M(`${N(t)} + 24 = ${hh}`)}: lùi về ngày ${day}` : t >= 24 ? `${M(`${t} - 24 = ${hh}`)}: sang ngày ${day}` : `Vẫn là ngày ${dd}`}.`, `Một ngày có 24 giờ, giờ trong ngày từ 0 đến 23.`, `Kết quả âm thì cộng 24 và lùi một ngày; từ 24 trở lên thì trừ 24 và sang ngày sau.`, [`Giờ ở ${tp[0]}: ${hh} giờ ngày ${day}.`])],
        `Chọn ${A}.`) };
  });
  // 073 quỹ lớp
  add(7, "quy-lop", B14, "Bài toán thu – chi (cộng, trừ số nguyên)", SGK(B14), r => {
    const a = R(r, 5, 40) * 10, b = R(r, 5, 50) * 10, c = R(r, 5, 40) * 10, d = R(r, 5, 50) * 10, v = a - b + c - d; if (v === 0 || v > -10) return null;
    const A = M(N(v)), dd = D3(A, [-v, a + b + c + d, a - b - c - d, a + b - c - d].map(x => M(N(x))));
    return { t: "mc", q: `Quỹ lớp 6A đầu tháng có ${a} nghìn đồng. Trong tháng, lớp chi ${b} nghìn đồng, thu thêm ${c} nghìn đồng, rồi chi ${d} nghìn đồng. Số tiền quỹ cuối tháng (nghìn đồng, số âm nghĩa là lớp còn nợ) là`, a: A, d: dd,
      gy: `Thu: cộng; chi: trừ.`, c: { a, b, c, d },
      lg: LG(`Mỗi khoản thu là số dương, mỗi khoản chi là số âm.`, [
        S(`${M(`${a} - ${b} + ${c} - ${d}`)}.`, `Thu thêm là cộng, chi ra là trừ.`, `Lập biểu thức theo thứ tự thời gian.`, [`Đầu tháng ${a}; chi ${b} → trừ; thu ${c} → cộng; chi ${d} → trừ.`]),
        S(`${M(`= (${a} + ${c}) - (${b} + ${d}) = ${a + c} - ${b + d} = ${N(v)}`)}.`, `${QT.ngoac} ${QT.tru}`, `Gom các khoản thu, gom các khoản chi.`, lamTru(a + c, b + d), `Kết quả âm: lớp còn nợ ${-v} nghìn đồng.`)],
        `Chọn ${M(N(v))}.`) };
  });
  // 074 đúng/sai so sánh hai tích
  add(7, "tf-ss-tich", B16, "So sánh hai tích không cần tính hết", SGK(B16), r => {
    const a = R(r, 2, 30), b = R(r, 2, 30), c = R(r, 2, 30), d = R(r, 2, 30), sx = P(r, [[-1, 1], [-1, -1], [1, -1]]), sy = P(r, [[-1, 1], [-1, -1], [1, -1]]);
    const x1 = sx[0] * a, y1 = sx[1] * b, x2 = sy[0] * c, y2 = sy[1] * d, L1 = x1 * y1, L2 = x2 * y2; if (L1 === L2) return null; const op = P(r, [">", "<"]), ok = op === ">" ? L1 > L2 : L1 < L2;
    return { t: "tf", q: `Đúng hay sai: “${M(`${Z(x1)} \\cdot ${Z(y1)} ${op} ${Z(x2)} \\cdot ${Z(y2)}`)}”?`, a: ok, gy: `Xét dấu từng tích trước; nếu cùng dấu thì mới tính.`, c: { x1, y1, x2, y2, op },
      lg: LG(`Tích dương luôn lớn hơn tích âm; cùng dấu thì tính cụ thể.`, [
        S(`${M(`${Z(x1)} \\cdot ${Z(y1)} = ${N(L1)}`)}; ${M(`${Z(x2)} \\cdot ${Z(y2)} = ${N(L2)}`)}.`, `${QT.nhankd} ${QT.nhancd}`, `Tính hai tích.`, [...lamNhan(x1, y1), ...lamNhan(x2, y2)]),
        S(`${M(`${N(L1)} ${L1 > L2 ? ">" : "<"} ${N(L2)}`)}: khẳng định ${ok ? "ĐÚNG" : "SAI"}.`, QT.sosanh, `So sánh hai số nguyên.`, [(L1 < 0) !== (L2 < 0) ? `Một tích âm, một tích dương: tích dương lớn hơn.` : L1 < 0 ? `Hai tích cùng âm: phần số tự nhiên lớn hơn thì nhỏ hơn.` : `Hai tích cùng dương: so như số tự nhiên.`])],
        `Khẳng định ${ok ? "đúng" : "sai"}.`) };
  });
  // 075 tìm x biết x ± a bằng một số đặc biệt
  add(7, "x-so-dac-biet", B14, "Tìm x khi vế phải là số nguyên đặc biệt", SGK(B13), r => {
    const T = P(r, [["số nguyên âm lớn nhất", -1], ["số nguyên dương nhỏ nhất", 1], ["số nguyên âm nhỏ nhất có hai chữ số", -99], ["số nguyên âm lớn nhất có hai chữ số", -10], ["số nguyên âm nhỏ nhất có một chữ số", -9], ["số nguyên lớn nhất có hai chữ số", 99]]);
    const a = R(r, 2, 150) * P(r, [-1, 1]), cong = r() < 0.5, x = cong ? T[1] - a : T[1] + a; if (Math.abs(x) > 999) return null;
    return { t: "num", q: `Tìm số nguyên x, biết ${M(cong ? `x + ${Z(a)}` : `x - ${Z(a)}`)} bằng ${T[0]}.`, a: x, gy: `Xác định ${T[0]} trước.`, c: { a, cong, T: T[1] },
      lg: LG(`Viết ${T[0]} thành số cụ thể rồi tìm x.`, [
        S(`${T[0][0].toUpperCase() + T[0].slice(1)} là ${M(N(T[1]))}.`, `Trên trục số: ${M("-1")} là số nguyên âm lớn nhất, 1 là số nguyên dương nhỏ nhất; các số âm có hai chữ số từ ${M("-99")} đến ${M("-10")}; có một chữ số từ ${M("-9")} đến ${M("-1")}.`, `Đọc kĩ từ “lớn nhất”, “nhỏ nhất”.`, [`Với số âm: phần số tự nhiên càng lớn thì số càng nhỏ.`, `Nên ${T[0]} là ${M(N(T[1]))}.`]),
        S(`${M(cong ? `x = ${N(T[1])} - ${Z(a)} = ${N(x)}` : `x = ${N(T[1])} + ${Z(a)} = ${N(x)}`)}.`, cong ? `Số hạng chưa biết = tổng − số hạng đã biết. ${QT.tru}` : `Số bị trừ = hiệu + số trừ.`, `Tìm x.`, cong ? lamTru(T[1], a) : lamCong(T[1], a))],
        `${M(`x = ${N(x)}`)}.`) };
  });
  // 076 bội âm có hai chữ số
  add(7, "boi-am-2cs", B17, "Bội âm lớn nhất / nhỏ nhất có hai chữ số", SGK(B17), r => {
    const k = R(r, 3, 45), lon = r() < 0.5, sk = P(r, [-1, 1]); const L = []; for (let x = -99; x <= -10; x++) if (x % k === 0) L.push(x); const v = lon ? Math.max(...L) : Math.min(...L);
    return { t: "num", q: `Tìm số nguyên âm ${lon ? "lớn nhất" : "nhỏ nhất"} có hai chữ số là bội của ${M(N(sk * k))}.`, a: v, gy: `Số nguyên âm có hai chữ số từ ${M("-99")} đến ${M("-10")}; số âm ${lon ? "lớn nhất là số gần 0 nhất" : "nhỏ nhất là số xa 0 nhất"}.`, c: { k: sk * k, lon },
      lg: LG(`Bội của ${M(N(sk * k))} cũng là bội của ${k}; xét các số từ ${M("-99")} đến ${M("-10")}.`, [
        S(`Cần phần số tự nhiên ${lon ? "nhỏ nhất" : "lớn nhất"} có hai chữ số chia hết cho ${k}: ${-v}.`, `${QT.uoc} ${QT.sosanh}`, `Số âm ${lon ? "lớn nhất ứng với phần số tự nhiên nhỏ nhất" : "nhỏ nhất ứng với phần số tự nhiên lớn nhất"}.`, lon ? [`Bội của ${k} có hai chữ số nhỏ nhất: ${-v} (vì ${-v - k} có ít hơn hai chữ số).`] : [`Bội của ${k} có hai chữ số lớn nhất: ${-v} (vì ${-v + k} > 99).`]),
        S(`Số cần tìm: ${M(N(v))}.`, `Thêm dấu “−”.`, `Đổi dấu.`, [`${M(N(v))}.`], `Lỗi hay gặp: chọn ${M(N(lon ? Math.min(...L) : Math.max(...L)))} vì quen so sánh như số tự nhiên.`)],
        `Số cần tìm là ${M(N(v))}.`) };
  });
  // 077 biểu thức với các số mô tả bằng lời
  const MT = r => { const ty = R(r, 0, 4), p = R(r, 2, 60) * P(r, [-1, 1]); if (ty === 0) return { t: `số đối của ${M(N(p))}`, v: -p }; if (ty === 1) return { t: `số liền trước của ${M(N(p))}`, v: p - 1 }; if (ty === 2) return { t: `số liền sau của ${M(N(p))}`, v: p + 1 }; if (ty === 3) return P(r, [{ t: "số nguyên âm lớn nhất", v: -1 }, { t: "số nguyên dương nhỏ nhất", v: 1 }, { t: "số nguyên âm nhỏ nhất có hai chữ số", v: -99 }]); return { t: `số đối của số liền sau của ${M(N(p))}`, v: -(p + 1) }; };
  add(7, "bt-mo-ta", B14, "Tính giá trị biểu thức từ các số mô tả bằng lời", SGK(B13), r => {
    const A = MT(r), B = MT(r), C0 = MT(r); if (new Set([A.t, B.t, C0.t]).size < 3) return null; const v = A.v - B.v - C0.v;
    const d = D3(M(N(v)), [A.v + B.v - C0.v, A.v - B.v + C0.v, -A.v - B.v - C0.v, -v].map(x => M(N(x))));
    return { t: "mc", q: `Cho a là ${A.t}, b là ${B.t}, c là ${C0.t}. Giá trị của ${M("a - b - c")} là`, a: M(N(v)), d, gy: `Viết a, b, c thành số cụ thể trước.`, c: { a: A.v, b: B.v, c: C0.v },
      lg: LG(`Đổi từng mô tả thành số rồi tính.`, [
        S(`${M(`a = ${N(A.v)},\\ b = ${N(B.v)},\\ c = ${N(C0.v)}`)}.`, `Số đối của m là ${M("-m")}; số liền trước của m là ${M("m - 1")}; số liền sau của m là ${M("m + 1")}.`, `Xét từng số.`, [`a: ${A.t} → ${M(N(A.v))}.`, `b: ${B.t} → ${M(N(B.v))}.`, `c: ${C0.t} → ${M(N(C0.v))}.`]),
        S(`${M(`a - b - c = ${N(A.v)} - ${Z(B.v)} - ${Z(C0.v)} = ${N(v)}`)}.`, QT.tru, `Trừ lần lượt từ trái sang phải.`, [...lamTru(A.v, B.v), ...lamTru(A.v - B.v, C0.v)])],
        `Chọn ${M(N(v))}.`) };
  });
  // 078 sắp xếp các số mô tả bằng lời
  add(7, "order-mo-ta", B13, "Sắp xếp các số nguyên cho bằng lời", SGK(B13), r => {
    const L0 = []; let g = 0; while (L0.length < 4 && g++ < 200) { const e = MT(r); if (!L0.some(z => z.v === e.v || z.t === e.t)) L0.push(e); } if (L0.length < 4) return null;
    const tang = r() < 0.5, o = L0.slice().sort((p, q) => tang ? p.v - q.v : q.v - p.v), cap = s => s[0].toUpperCase() + s.slice(1);
    return { t: "order", q: `Sắp xếp các số sau theo thứ tự ${tang ? "tăng dần" : "giảm dần"}.`, items: o.map(e => cap(e.t)), gy: `Đổi mỗi mô tả thành một số nguyên cụ thể.`, c: { vs: o.map(e => e.v), tang },
      lg: LG(`Viết từng số ra rồi so sánh.`, [
        S(o.map(e => `${cap(e.t)}: ${M(N(e.v))}`).join("; ") + ".", `Số đối của m là ${M("-m")}; liền trước: ${M("m - 1")}; liền sau: ${M("m + 1")}; số nguyên âm lớn nhất là ${M("-1")}.`, `Tính từng số.`, o.map(e => `${cap(e.t)} là ${M(N(e.v))}.`)),
        S(`${o.map(e => N(e.v)).join(tang ? " < " : " > ")}.`, QT.sosanh, `So sánh.`, [`Số âm nhỏ hơn số dương; hai số âm: phần số tự nhiên lớn hơn thì nhỏ hơn.`])],
        `${o.map(e => cap(e.t)).join(" → ")}.`) };
  });
  // 079 phép tính nào có kết quả âm
  add(7, "pt-am", B16, "Nhận ra phép tính có kết quả âm", SGK(B16), r => {
    const mk = () => { const ty = R(r, 0, 4), a = R(r, 2, 20), b = R(r, 2, 20), c = R(r, 2, 9); const s = () => P(r, [-1, 1]);
      if (ty === 0) { const x = s() * a, y = s() * b; return { tx: `${Z(x)} \\cdot ${Z(y)}`, v: x * y }; }
      if (ty === 1) { const x = s() * a, y = s() * b, z = s() * c; return { tx: `${Z(x)} \\cdot ${Z(y)} \\cdot ${Z(z)}`, v: x * y * z }; }
      if (ty === 2) { const x = s() * a, y = s() * b; return { tx: `${Z(x)} + ${Z(y)}`, v: x + y }; }
      if (ty === 3) { const x = s() * a, y = s() * b; return { tx: `${Z(x)} - ${Z(y)}`, v: x - y }; }
      const y = s() * c, x = s() * a * c; return { tx: `${Z(x)} : ${Z(y)}`, v: x / y }; };
    const L0 = []; let g = 0; while (g++ < 400 && L0.length < 4) { const e = mk(); if (e.v === 0 || L0.some(z => z.tx === e.tx)) continue; const neg = L0.filter(z => z.v < 0).length; if (e.v < 0 && neg >= 1) continue; if (e.v > 0 && L0.length - neg >= 3) continue; L0.push(e); } if (L0.length < 4) return null;
    const A = L0.find(e => e.v < 0);
    return { t: "mc", q: `Phép tính nào sau đây có kết quả là số nguyên âm?`, a: M(A.tx), d: L0.filter(e => e !== A).map(e => M(e.tx)), gy: `Xét dấu từng kết quả; với tích, đếm số thừa số âm.`, c: { ex: L0.map(e => e.tx) },
      lg: LG(`Chỉ cần xác định dấu của mỗi kết quả.`, [
        S(L0.map(e => `${M(`${e.tx} = ${N(e.v)}`)}`).join("; ") + ".", `${QT.daunhieu} ${QT.congkd}`, `Tính (hoặc xét dấu) từng phép tính.`, L0.map(e => `${M(`${e.tx} = ${N(e.v)}`)} (${e.v < 0 ? "âm" : "dương"}).`))],
        `Chọn ${M(A.tx)}.`) };
  });
  // 080 khoảng cách hai nhà trên con đường (trục số)
  add(7, "kc-hai-nha", B14, "Khoảng cách giữa hai điểm trên trục số (thực tế)", AP(5, "Bài 5a"), r => {
    const a = R(r, 1, 12), b = R(r, 1, 12), u = P(r, [50, 100, 200]), cung = r() < 0.3; const xa = -a, xb = cung ? -b : b; if (xa === xb) return null; const kc = Math.abs(xa - xb) * u;
    const [p1, p2] = SH(r, ["An", "Bình", "Chi", "Dũng", "Hà", "Lan"]).slice(0, 2);
    return { t: "num", q: `Coi một con đường thẳng là trục số, gốc 0 là cổng trường, mỗi đơn vị dài ${u} m. Nhà ${p1} ở điểm ${M(N(xa))}, nhà ${p2} ở điểm ${M(N(xb))} (hình bên). Hai nhà cách nhau bao nhiêu mét?`, a: kc,
      gy: `Khoảng cách (theo đơn vị) = số lớn − số nhỏ; rồi nhân với ${u}.`, c: { xa, xb, u },
      fig: figTruc(Math.min(xa, xb, 0) - 1, Math.max(xa, xb, 0) + 1, [{ v: xa, ten: p1[0] }, { v: xb, ten: p2[0] }, { v: 0, ten: "", mau: "#fff" }], [], { buoc: 1 }),
      lg: LG(`Khoảng cách giữa hai điểm a < b trên trục số là ${M("b - a")} đơn vị.`, [
        S(`${M(`${N(Math.max(xa, xb))} - (${N(Math.min(xa, xb))}) = ${Math.abs(xa - xb)}`)} (đơn vị).`, QT.tru, `Lấy số lớn trừ số nhỏ.`, lamTru(Math.max(xa, xb), Math.min(xa, xb))),
        S(`${M(`${Math.abs(xa - xb)} \\cdot ${u} = ${kc}`)} (m).`, `Đổi đơn vị: mỗi đơn vị ${u} m.`, `Nhân với ${u}.`, [`${M(`${Math.abs(xa - xb)} \\cdot ${u} = ${kc}`)}.`], cung ? `Lỗi hay gặp: hai nhà cùng phía cổng trường nhưng lại cộng ${a} + ${b}.` : `Lỗi hay gặp: lấy ${Math.max(a, b)} − ${Math.min(a, b)} khi hai nhà ở hai phía cổng trường.`)],
        `Hai nhà cách nhau ${NT(kc)} m.`) };
  });
  /* ======================= CẢNH GIỚI 8 – VẬN DỤNG ======================= */
  // 081 tổng các bội trong đoạn
  add(8, "tong-boi", B17, "Tổng các bội của một số trong một đoạn", AP(2, "Bài 2b"), r => {
    const k = R(r, 2, 9), m = R(r, 10, 60), n = R(r, 10, 60); if (m === n) return null; const xs = []; for (let x = -m; x <= n; x++) if (x % k === 0) xs.push(x); const s = xs.reduce((a, b) => a + b, 0); if (s < -999 || s > 9999) return null;
    const t = Math.min(Math.floor(m / k), Math.floor(n / k)), rest = xs.filter(x => Math.abs(x) > t * k);
    return { t: "num", q: `Tính tổng tất cả các số nguyên x là bội của ${k} và thoả mãn ${M(`${N(-m)} \\le x \\le ${n}`)}.`, a: s, gy: `Các bội đối nhau (như ${M(`-${k}`)} và ${k}) có tổng bằng 0.`, c: { k, m, n },
      lg: LG(`Liệt kê các bội của ${k} trong đoạn, ghép cặp số đối nhau.`, [
        S(`Các bội: ${M(`${N(xs[0])}; ${N(xs[1])}; \\dots; ${N(xs[xs.length - 1])}`)}.`, QT.uoc, `Bội nhỏ nhất ${M(`\\ge ${N(-m)}`)}, lớn nhất ${M(`\\le ${n}`)}.`, [`Bội nhỏ nhất: ${M(N(xs[0]))}; bội lớn nhất: ${xs[xs.length - 1]}.`]),
        S(`Từ ${M(N(-t * k))} đến ${t * k} có tổng bằng 0.`, `Hai số đối nhau có tổng bằng 0.`, `Ghép ${M(`(-${k}) + ${k}`)}, …, ${M(`(-${t * k}) + ${t * k}`)} và số 0.`, [`${t} cặp, mỗi cặp bằng 0.`]),
        S(`Còn lại ${rest.length ? M(rest.map(Z).join(" + ")) : "không còn số nào"} ${M("= " + N(s))}.`, `Cộng các số nguyên cùng dấu.`, `Cộng các bội chưa ghép cặp.`, [rest.length ? `${M(rest.map(Z).join(" + ") + " = " + N(s))}.` : `Tổng bằng 0.`])],
        `Tổng bằng ${M(N(s))}.`) };
  });
  // 082 đếm x nguyên dương để x + a là ước của n
  add(8, "x-uoc-duong", B17, "Tìm x để biểu thức là ước của một số", AP(3, "Câu 7"), r => {
    const n = P(r, [6, 8, 10, 12, 14, 15, 18, 20, 21, 24, 28, 30, 36]), a = R(r, -9, 9); if (!a) return null; const dv = divs(n), all = dv.concat(dv.map(d => -d));
    const xs = all.map(d => d - a).filter(x => x > 0).sort((p, q) => p - q); if (!xs.length) return null;
    return { t: "num", q: `Có bao nhiêu số nguyên dương x sao cho ${M(`x ${a < 0 ? "-" : "+"} ${Math.abs(a)}`)} là ước của ${n}?`, a: xs.length, gy: `Đặt ${M(`x ${a < 0 ? "-" : "+"} ${Math.abs(a)} = d`)} với d là ước nguyên (cả âm) của ${n}.`, c: { n, a },
      lg: LG(`Liệt kê mọi ước nguyên của ${n}, suy ra x, rồi giữ x dương.`, [
        S(`Ư(${n}) = {${all.sort((p, q) => p - q).map(d => M(N(d))).join("; ")}}.`, QT.uoc, `Ước dương: ${dv.join("; ")}; thêm các số đối.`, [`${n} có ${dv.length} ước dương nên có ${2 * dv.length} ước nguyên.`]),
        S(`${M(`x = d ${a < 0 ? "+" : "-"} ${Math.abs(a)}`)}; các x dương: ${xs.join("; ")}.`, `Số hạng chưa biết = tổng − số hạng đã biết.`, `Tính x với mỗi d, loại x ≤ 0.`, all.map(d => `${M(`d = ${N(d)}`)}: ${M(`x = ${N(d - a)}`)}${d - a > 0 ? " (nhận)" : " (loại)"}.`), `Lỗi hay gặp: quên các ước âm của ${n}.`)],
        `Có ${xs.length} số nguyên dương x.`) };
  });
  // 083 các số nguyên liên tiếp biết tổng
  add(8, "lien-tiep-tong", B14, "Các số nguyên liên tiếp biết tổng", SGK(B14), r => {
    const k = P(r, [3, 5]), m = R(r, -60, 40); if (Math.abs(m) < 2) return null; const S0 = k * m, h = (k - 1) / 2, lon = r() < 0.5, v = lon ? m + h : m - h;
    const d = D3(M(N(v)), [m, lon ? m - h : m + h, -v, v + (lon ? 1 : -1)].map(x => M(N(x))));
    return { t: "mc", q: `Tổng của ${k} số nguyên liên tiếp bằng ${M(N(S0))}. Số ${lon ? "lớn nhất" : "nhỏ nhất"} trong ${k} số đó là`, a: M(N(v)), d, gy: `${k} số liên tiếp thì số ở giữa bằng tổng chia ${k}.`, c: { k, S0, lon },
      lg: LG(`Gọi số ở giữa là m: ${k} số là ${k === 3 ? M("m - 1; m; m + 1") : M("m - 2; m - 1; m; m + 1; m + 2")}, tổng bằng ${M(k + "m")}.`, [
        S(`${M(`${k} m = ${N(S0)}`)} nên ${M(`m = ${N(S0)} : ${k} = ${N(m)}`)}.`, `Các số ở hai bên số giữa đối xứng: ${M("(m - 1) + (m + 1) = 2m")}. ${QT.chia}`, `Chia tổng cho ${k}.`, lamChia(S0, k)),
        S(`Số ${lon ? "lớn nhất" : "nhỏ nhất"}: ${M(`${N(m)} ${lon ? "+" : "-"} ${h} = ${N(v)}`)}.`, lon ? ctCong(m, h) : QT.tru, `Số ${lon ? "lớn nhất ở bên phải" : "nhỏ nhất ở bên trái"} số giữa ${h} đơn vị.`, lon ? lamCong(m, h) : lamTru(m, h), `Kiểm tra lại: ${M(Array.from({ length: k }, (_, i) => Z(m - h + i)).join(" + ") + " = " + N(S0))}.`)],
        `Chọn ${M(N(v))}.`) };
  });
  // 084 tích bằng 0
  add(8, "tich-bang-0", B16, "Tìm x từ tích bằng 0", SGK(B16), r => {
    const a = R(r, -20, 20), b = R(r, -20, 20); if (!a || !b || a === -b) return null; const hoi = P(r, ["tong", "tich"]), x1 = a, x2 = -b, v = hoi === "tong" ? x1 + x2 : x1 * x2; if (v < -999) return null;
    const f = (u, s) => `(x ${u < 0 ? "+" : "-"} ${Math.abs(u)})`;
    return { t: "num", q: `Tính ${hoi === "tong" ? "tổng" : "tích"} tất cả các số nguyên x thoả mãn ${M(`${f(a)} \\cdot (x ${b < 0 ? "-" : "+"} ${Math.abs(b)}) = 0`)}.`, a: v, gy: `Tích bằng 0 khi một trong hai thừa số bằng 0.`, c: { a, b, hoi },
      lg: LG(`Tích hai số nguyên bằng 0 thì ít nhất một thừa số bằng 0.`, [
        S(`${M(`x ${a < 0 ? "+" : "-"} ${Math.abs(a)} = 0`)} hoặc ${M(`x ${b < 0 ? "-" : "+"} ${Math.abs(b)} = 0`)}.`, `Nếu ${M("A \\cdot B = 0")} thì ${M("A = 0")} hoặc ${M("B = 0")}.`, `Cho từng thừa số bằng 0.`, [`Thừa số thứ nhất bằng 0, hoặc thừa số thứ hai bằng 0.`]),
        S(`${M(`x = ${N(x1)}`)} hoặc ${M(`x = ${N(x2)}`)}.`, `Tìm số hạng (số bị trừ) chưa biết.`, `Giải từng trường hợp.`, [`${M(`x ${a < 0 ? "+" : "-"} ${Math.abs(a)} = 0`)} nên ${M(`x = ${N(x1)}`)}.`, `${M(`x ${b < 0 ? "-" : "+"} ${Math.abs(b)} = 0`)} nên ${M(`x = ${N(x2)}`)}.`]),
        S(`${hoi === "tong" ? "Tổng" : "Tích"}: ${M(`${Z(x1)} ${hoi === "tong" ? "+" : "\\cdot"} ${Z(x2)} = ${N(v)}`)}.`, hoi === "tong" ? ctCong(x1, x2) : ctNhan(x1, x2), `Tính.`, hoi === "tong" ? lamCong(x1, x2) : lamNhan(x1, x2), `Lỗi hay gặp: chỉ tìm một giá trị của x.`)],
        `${hoi === "tong" ? "Tổng" : "Tích"} bằng ${M(N(v))}.`) };
  });
  // 085 tìm x có dấu ngoặc
  add(8, "tim-x-ngoac-tru", B15, "Tìm x: quy tắc dấu ngoặc", SGK(B15), r => {
    const a = R(r, 10, 99) * P(r, [-1, 1]), b = R(r, 2, 60) * P(r, [-1, 1]), c = R(r, 10, 99), d = R(r, 10, 99); const x = a - b - (c - d); if (!x || Math.abs(x) > 999) return null;
    return { t: "num", q: `Tìm số nguyên x, biết ${M(`${N(a)} - (x ${b < 0 ? "-" : "+"} ${Math.abs(b)}) = ${c} - ${d}`)}.`, a: x, gy: `Tính vế phải, rồi tìm ${M(`x ${b < 0 ? "-" : "+"} ${Math.abs(b)}`)} như tìm số trừ.`, c: { a, b, c, d },
      lg: LG(`Coi ${M(`x ${b < 0 ? "-" : "+"} ${Math.abs(b)}`)} là số trừ.`, [
        S(`${M(`${c} - ${d} = ${N(c - d)}`)}.`, QT.tru, `Tính vế phải.`, lamTru(c, d)),
        S(`${M(`x ${b < 0 ? "-" : "+"} ${Math.abs(b)} = ${N(a)} - ${Z(c - d)} = ${N(a - c + d)}`)}.`, `Số trừ = số bị trừ − hiệu.`, `Số bị trừ ${M(N(a))}, hiệu ${M(N(c - d))}.`, lamTru(a, c - d)),
        S(`${M(`x = ${N(a - c + d)} ${b < 0 ? "+" : "-"} ${Math.abs(b)} = ${N(x)}`)}.`, b < 0 ? `Số bị trừ = hiệu + số trừ.` : `Số hạng chưa biết = tổng − số hạng đã biết.`, `Tìm x.`, b < 0 ? lamCong(a - c + d, -b) : lamTru(a - c + d, b), `Kiểm tra lại: ${M(`${N(a)} - (${N(x)} ${b < 0 ? "-" : "+"} ${Math.abs(b)}) = ${N(c - d)}`)}.`)],
        `${M(`x = ${N(x)}`)}.`) };
  });
  // 086 kéo thả: dùng a + b đã biết
  add(8, "fill-a+b", B16, "Tính giá trị biểu thức khi biết a + b", SGK(B16), r => {
    const p = R(r, 2, 40) * P(r, [-1, 1]), m = R(r, 2, 9), k = R(r, 2, 30); const v1 = m * p, v2 = -p - k; if (v1 === v2) return null;
    const ex = uniq("", [-m * p, p - k, -p + k, m + p, p + k].map(x => M(N(x)))).filter(z => z !== M(N(v1)) && z !== M(N(v2))).slice(0, 3);
    return { t: "fill", q: `Cho hai số nguyên a, b thoả mãn ${M(`a + b = ${N(p)}`)}. Khi đó ${M(`${m}a + ${m}b =`)} [[1]] và ${M(`-a - b - ${k} =`)} [[2]].`, slots: [M(N(v1)), M(N(v2))], extra: ex,
      gy: `${M(`${m}a + ${m}b = ${m}(a + b)`)}; ${M("-a - b = -(a + b)")}.`, c: { p, m, k },
      lg: LG(`Biến đổi để xuất hiện ${M("a + b")} rồi thay giá trị.`, [
        S(`${M(`${m}a + ${m}b = ${m} \\cdot (a + b) = ${m} \\cdot ${Z(p)} = ${N(v1)}`)}.`, QT.pp, `Đặt ${m} ra ngoài.`, lamNhan(m, p)),
        S(`${M(`-a - b - ${k} = -(a + b) - ${k} = ${N(-p)} - ${k} = ${N(v2)}`)}.`, QT.ngoac, `Viết ${M("-a - b = -(a + b)")} (ngược với bỏ ngoặc).`, lamTru(-p, k))],
        `Ô 1: ${M(N(v1))}; ô 2: ${M(N(v2))}.`) };
  });
  // 087 số ước chung nguyên
  add(8, "uc-nguyen", B17, "Ước chung của hai số nguyên", SGK(B17), r => {
    const g = P(r, [4, 6, 8, 9, 10, 12, 14, 15, 16, 18, 20]), p = R(r, 1, 9), q = R(r, 1, 9); if (gcd(p, q) !== 1 || p === q) return null; const a = -g * p, b = g * q; if (g * p > 150 || b > 150) return null; const n = divs(g).length;
    return { t: "num", q: `Có bao nhiêu số nguyên vừa là ước của ${M(N(a))}, vừa là ước của ${b}?`, a: 2 * n, gy: `Ước chung của hai số là ước của ƯCLN của chúng (kể cả ước âm).`, c: { a, b },
      lg: LG(`Ước của ${M(N(a))} cũng là ước của ${-a}. Ước chung của ${-a} và ${b} là ước của ƯCLN(${-a}, ${b}).`, [
        S(`${M(`\\text{ƯCLN}(${-a}, ${b}) = ${g}`)}.`, `ƯCLN: lấy các thừa số nguyên tố chung với số mũ nhỏ nhất.`, `Phân tích hoặc dùng ${M(`${-a} = ${g} \\cdot ${p}`)}, ${M(`${b} = ${g} \\cdot ${q}`)} với ${p}, ${q} nguyên tố cùng nhau.`, [`${M(`${-a} = ${g} \\cdot ${p}`)}; ${M(`${b} = ${g} \\cdot ${q}`)}.`, `ƯCLN(${p}, ${q}) = 1 nên ƯCLN là ${g}.`]),
        S(`Ước dương của ${g}: ${divs(g).join("; ")}; số ước chung nguyên: ${M(`2 \\cdot ${n} = ${2 * n}`)}.`, QT.uoc, `Mỗi ước dương d cho thêm ${M("-d")}.`, [`${g} có ${n} ước dương.`, `Kể cả ước âm: ${2 * n} ước.`], `Lỗi hay gặp: chỉ đếm ước dương.`)],
        `Có ${2 * n} số.`) };
  });
  // 088 nhiệt độ trung bình (bảng)
  add(8, "nhiet-tb", B17, "Nhiệt độ trung bình (phép chia hết)", SGK(B17), r => {
    const n = P(r, [5, 6, 7]), t = Array.from({ length: n - 1 }, () => R(r, -15, 8)); let last = R(r, -15, 8); const s0 = t.reduce((a, b) => a + b, 0); last -= ((s0 + last) % n + n) % n; t.push(last); const s = s0 + last, v = s / n; if (last < -18 || v >= 0) return null;
    const ngay = ["T2", "T3", "T4", "T5", "T6", "T7", "CN"].slice(0, n), noi = P(r, ["Mát-xcơ-va", "Hen-xin-ki", "Ôt-ta-oa", "Cáp Nhĩ Tân", "Ô-xlô"]);
    return { t: "num", q: `Bảng bên ghi nhiệt độ lúc 6 giờ sáng của ${n} ngày liên tiếp ở ${noi} (đơn vị °C). Tính nhiệt độ trung bình của ${n} ngày đó (bằng tổng các nhiệt độ chia cho ${n}).`, a: v,
      gy: `Cộng ${n} nhiệt độ, rồi chia cho ${n}.`, c: { t }, fig: figBang([["Ngày", ...ngay], ["Nhiệt độ", ...t.map(String)]], { cot0: true }),
      lg: LG(`Trung bình = tổng : số ngày.`, [
        S(`Tổng: ${M(t.map(Z).join(" + ") + " = " + N(s))}.`, `Gom các số dương, các số âm rồi cộng (tính chất giao hoán, kết hợp).`, `Cộng ${n} số nguyên.`, [`Tổng các số không âm: ${t.filter(x => x >= 0).reduce((a, b) => a + b, 0)}.`, `Tổng các số âm: ${M(N(t.filter(x => x < 0).reduce((a, b) => a + b, 0)))}.`, ...lamCong(t.filter(x => x >= 0).reduce((a, b) => a + b, 0), t.filter(x => x < 0).reduce((a, b) => a + b, 0))]),
        S(`${M(`${N(s)} : ${n} = ${N(v)}`)}.`, QT.chia, `Chia tổng cho ${n}.`, lamChia(s, n))],
        `Nhiệt độ trung bình là ${M(N(v) + DC)}.`) };
  });
  // 089 biết hai hiệu, tính hiệu thứ ba
  add(8, "hai-hieu", B15, "Tính hiệu từ hai hiệu đã biết", SGK(B15), r => {
    const p = R(r, -40, 40), q = R(r, -40, 40); if (!p || !q || p === q || p === -q) return null; const v = p - q;
    const d = D3(M(N(v)), [p + q, q - p, -p - q].map(x => M(N(x))));
    return { t: "mc", q: `Cho ba số nguyên a, b, c thoả mãn ${M(`a - b = ${N(p)}`)} và ${M(`c - b = ${N(q)}`)}. Giá trị của ${M("a - c")} là`, a: M(N(v)), d, gy: `${M("a - c = (a - b) - (c - b)")}.`, c: { p, q },
      lg: LG(`Viết ${M("a - c")} qua hai hiệu đã biết.`, [
        S(`${M("(a - b) - (c - b) = a - b - c + b = a - c")}.`, QT.ngoac, `Bỏ ngoặc thứ hai (có dấu “−” đằng trước) rồi rút gọn.`, [`${M("-(c - b) = -c + b")}.`, `${M("-b + b = 0")}.`]),
        S(`${M(`a - c = ${Z(p)} - ${Z(q)} = ${N(v)}`)}.`, QT.tru, `Thay số.`, lamTru(p, q))],
        `Chọn ${M(N(v))}.`) };
  });
  // 090 thang máy – quãng đường theo mét
  add(8, "thang-met", B14, "Thang máy: độ dài quãng đường theo mét", AP(3, "Bài 3"), r => {
    const ham = R(r, 2, 4), cao = R(r, 8, 12), f1 = R(r, -ham, -1), f2 = R(r, 3, cao), h = P(r, [3, 4]), len = (f2 - f1) * h, xuong = r() < 0.5;
    return { t: "num", q: `Một toà nhà có ${ham} tầng hầm (tầng ${M(N(-1))} đến tầng ${M(N(-ham))}), tầng trệt là tầng 0, các tầng ${M(`1; \\dots; ${cao}`)}; mỗi tầng cao ${h} m (hình bên). Thang máy đi ${xuong ? `từ tầng ${f2} xuống tầng ${M(N(f1))}` : `từ tầng ${M(N(f1))} lên tầng ${f2}`}. Thang máy đã đi được bao nhiêu mét?`, a: len,
      gy: `Số tầng đi qua = số tầng lớn − số tầng nhỏ.`, c: { f1, f2, h }, fig: figTang(-ham, cao, [{ v: xuong ? f2 : f1, ten: "xuất phát" }, { v: xuong ? f1 : f2, ten: "đích" }]),
      lg: LG(`Quãng đường = số tầng đi qua × chiều cao mỗi tầng.`, [
        S(`Số tầng đi qua: ${M(`${f2} - (${N(f1)}) = ${f2 - f1}`)}.`, QT.tru, `Lấy số tầng lớn trừ số tầng nhỏ.`, lamTru(f2, f1), `Lỗi hay gặp: tính ${f2} − ${-f1} = ${f2 + f1} (quên tầng hầm là số âm).`),
        S(`${M(`${f2 - f1} \\cdot ${h} = ${len}`)} (m).`, `Nhân số tự nhiên.`, `Mỗi tầng cao ${h} m.`, [`${M(`${f2 - f1} \\cdot ${h} = ${len}`)}.`])],
        `Thang máy đi được ${len} m.`) };
  });
  // 091 các giá trị có thể của độ dài AB
  add(8, "ab-co-the", B13, "Khoảng cách hai điểm khi biết khoảng cách đến gốc", SGK(B13), r => {
    const a = R(r, 1, 20), b = R(r, 1, 20); if (a === b) return null; const d1 = Math.abs(a - b), d2 = a + b;
    const A = `AB bằng ${M(N(d1))} hoặc ${M(N(d2))}`, d = [`AB chỉ có thể bằng ${M(N(d2))}`, `AB chỉ có thể bằng ${M(N(d1))}`, `AB bằng ${M(N(d1))} hoặc ${M(N(a * b))}`];
    if (a * b === d2 || a * b === d1) d[2] = `AB bằng ${M(N(d2))} hoặc ${M(N(2 * d2))}`;
    return { t: "mc", q: `Trên trục số, điểm A cách gốc O ${a} đơn vị, điểm B cách gốc O ${b} đơn vị. Khẳng định nào đúng?`, a: A, d, gy: `Mỗi điểm có thể ở bên trái hoặc bên phải O; xét hai trường hợp: cùng phía, khác phía.`, c: { a, b },
      lg: LG(`A biểu diễn ${M(`${a}`)} hoặc ${M(N(-a))}; B biểu diễn ${b} hoặc ${M(N(-b))}.`, [
        S(`Cùng phía O: ${M(`AB = ${Math.max(a, b)} - ${Math.min(a, b)} = ${d1}`)}.`, `Khoảng cách giữa hai điểm a < b trên trục số là ${M("b - a")}.`, `Ví dụ A là ${a}, B là ${b}.`, [`${M(`${Math.max(a, b)} - ${Math.min(a, b)} = ${d1}`)}.`]),
        S(`Khác phía O: ${M(`AB = ${a} + ${b} = ${d2}`)}.`, QT.tru, `Ví dụ A là ${a}, B là ${M(N(-b))}.`, [`${M(`${a} - (${N(-b)}) = ${a} + ${b} = ${d2}`)}.`], `Lỗi hay gặp: chỉ xét một trường hợp.`)],
        `Chọn “${A}”.`) };
  });
  // 092 sắp xếp biểu thức có nhân, chia
  add(8, "order-nc", B17, "So sánh giá trị các biểu thức có nhân, chia", SGK(B17), r => {
    const mk = () => { const ty = R(r, 0, 2), a = R(r, 2, 12) * P(r, [-1, 1]), b = R(r, 2, 9) * P(r, [-1, 1]), c = R(r, 2, 20) * P(r, [-1, 1]);
      if (ty === 0) return { tx: `${Z(a)} \\cdot ${Z(b)} + ${Z(c)}`, v: a * b + c }; if (ty === 1) return { tx: `${Z(a * b)} : ${Z(b)} - ${Z(c)}`, v: a - c }; return { tx: `${Z(c)} - ${Z(a)} \\cdot ${Z(b)}`, v: c - a * b }; };
    const L0 = []; let g = 0; while (L0.length < 4 && g++ < 300) { const e = mk(); if (!L0.some(z => z.v === e.v)) L0.push(e); } if (L0.length < 4) return null;
    const tang = r() < 0.5, o = L0.slice().sort((p, q) => tang ? p.v - q.v : q.v - p.v);
    return { t: "order", q: `Sắp xếp các biểu thức sau theo thứ tự giá trị ${tang ? "tăng dần" : "giảm dần"}.`, items: o.map(e => M(e.tx)), gy: `Nhân, chia trước; cộng, trừ sau.`, c: { tang },
      lg: LG(`Tính từng biểu thức theo thứ tự thực hiện phép tính rồi so sánh.`, [
        S(o.map(e => M(`${e.tx} = ${N(e.v)}`)).join("; ") + ".", `Thứ tự: nhân, chia trước; cộng, trừ sau. ${QT.nhankd} ${QT.chia}`, `Tính lần lượt.`, o.map(e => `${M(`${e.tx} = ${N(e.v)}`)}.`)),
        S(`${o.map(e => N(e.v)).join(tang ? " < " : " > ")}.`, QT.sosanh, `So sánh.`, [`Sắp theo giá trị.`])],
        `${o.map(e => M(e.tx)).join(" ; ")}.`) };
  });
  // 093 thành phố lạnh nhất qua chuỗi so sánh
  add(8, "chuoi-nhiet", B14, "So sánh nhiệt độ qua các quan hệ hơn – kém", SGK(B14), r => {
    const tp = SH(r, ["Hà Giang", "Mát-xcơ-va", "Bắc Kinh", "Xơ-un", "Ôt-ta-oa", "Hen-xin-ki"]).slice(0, 4), x = -R(r, 1, 15), b = R(r, 2, 12), c = R(r, 2, 15), d = R(r, 2, 12);
    const v = [x, x + b, x + b - c, x - d]; const mn = Math.min(...v); if (v.filter(t => t === mn).length > 1 || new Set(v).size < 4) return null; const k = v.indexOf(mn);
    return { t: "mc", q: `Cùng một thời điểm: nhiệt độ ở ${tp[0]} là ${M(N(x) + DC)}; ở ${tp[1]} cao hơn ${tp[0]} ${M(b + DC)}; ở ${tp[2]} thấp hơn ${tp[1]} ${M(c + DC)}; ở ${tp[3]} thấp hơn ${tp[0]} ${M(d + DC)}. Nơi nào lạnh nhất?`, a: tp[k], d: tp.filter((_, i) => i !== k),
      gy: `Tính nhiệt độ từng nơi (cao hơn: cộng; thấp hơn: trừ).`, c: { x, b, c, d, tp },
      lg: LG(`Tính nhiệt độ từng nơi rồi so sánh.`, [
        S(`${tp[1]}: ${M(`${Z(x)} + ${b} = ${N(v[1])}`)}; ${tp[2]}: ${M(`${Z(v[1])} - ${c} = ${N(v[2])}`)}; ${tp[3]}: ${M(`${Z(x)} - ${d} = ${N(v[3])}`)}.`, `${QT.congkd} ${QT.tru}`, `Tính lần lượt.`, [...lamCong(x, b), ...lamTru(v[1], c), ...lamTru(x, d)]),
        S(`Nhỏ nhất là ${M(N(mn))} (${tp[k]}).`, QT.sosanh, `So sánh ${v.map(t => M(N(t))).join(", ")}.`, [`${v.slice().sort((p, q) => p - q).map(t => N(t)).join(" < ")}.`])],
        `Chọn ${tp[k]}.`) };
  });
  // 094 giá cổ phiếu (bảng thay đổi)
  add(8, "co-phieu", B14, "Giá thay đổi qua nhiều ngày (bảng)", SGK(B14), r => {
    const p0 = R(r, 20, 80), ch = Array.from({ length: 5 }, () => R(r, -6, 6)); if (ch.some(x => !x) || ch.filter(x => x < 0).length < 2) return null; let p = p0; for (const x of ch) { p += x; if (p <= 0) return null; }
    const hoi = r() < 0.5, mx = (() => { let c = p0, best = -1e9, bi = 0; ch.forEach((x, i) => { c += x; if (c > best) { best = c; bi = i; } }); return [best, bi]; })(); if (!hoi) { let c = p0, L = []; ch.forEach(x => { c += x; L.push(c); }); if (L.filter(z => z === mx[0]).length > 1) return null; }
    const ans = hoi ? p : mx[1] + 1;
    return { t: "num", q: `Giá một cổ phiếu đầu tuần là ${p0} nghìn đồng. Bảng bên ghi mức thay đổi giá sau mỗi ngày (nghìn đồng; số dương là tăng, số âm là giảm). ${hoi ? "Cuối ngày thứ 5 giá cổ phiếu là bao nhiêu nghìn đồng?" : "Giá cổ phiếu cao nhất vào cuối ngày thứ mấy? (Ghi số thứ tự của ngày.)"}`, a: ans,
      gy: `Cộng dồn các mức thay đổi vào giá ban đầu.`, c: { p0, ch, hoi }, fig: figBang([["Ngày", "1", "2", "3", "4", "5"], ["Thay đổi", ...ch.map(x => (x > 0 ? "+" : "") + x)]], { cot0: true }),
      lg: LG(`Giá cuối mỗi ngày = giá hôm trước + mức thay đổi.`, [
        S(`Giá cuối các ngày: ${(() => { let c = p0; return ch.map(x => { c += x; return c; }).join("; "); })()}.`, ctCong(p0, ch[0]), `Cộng dồn từng ngày.`, (() => { let c = p0; return ch.map((x, i) => { const o = `Ngày ${i + 1}: ${M(`${c} + ${Z(x)} = ${c + x}`)}.`; c += x; return o; }); })()),
        S(hoi ? `Cuối ngày thứ 5: ${p} nghìn đồng.` : `Cao nhất: ${mx[0]} nghìn đồng vào ngày thứ ${mx[1] + 1}.`, hoi ? `Cách khác: tổng thay đổi ${M(TC(ch) + " = " + N(p - p0))}.` : QT.sosanh, `Đọc kết quả.`, [hoi ? `${M(`${p0} + ${Z(p - p0)} = ${p}`)}.` : `So sánh các giá cuối ngày.`])],
        hoi ? `Giá là ${p} nghìn đồng.` : `Ngày thứ ${mx[1] + 1}.`) };
  });
  // 095 xe buýt lên – xuống
  add(8, "xe-buyt", B14, "Số người trên xe buýt qua các trạm (bảng)", SGK(B14), r => {
    const s0 = R(r, 5, 30), ch = Array.from({ length: 4 }, () => R(r, -12, 12)); if (ch.some(x => !x) || ch.filter(x => x < 0).length < 2) return null; let c = s0; for (const x of ch) { c += x; if (c < 0) return null; }
    return { t: "num", q: `Một xe buýt rời bến với ${s0} hành khách. Bảng bên ghi sự thay đổi số khách ở 4 trạm (số dương: số khách lên nhiều hơn số khách xuống; số âm: số khách xuống nhiều hơn số khách lên). Sau trạm thứ 4, trên xe có bao nhiêu hành khách?`, a: c,
      gy: `Cộng số khách ban đầu với tổng các thay đổi.`, c: { s0, ch }, fig: figBang([["Trạm", "1", "2", "3", "4"], ["Thay đổi", ...ch.map(x => (x > 0 ? "+" : "") + x)]], { cot0: true }),
      lg: LG(`Tổng thay đổi là tổng các số nguyên trong bảng.`, [
        S(`Tổng thay đổi: ${M(TC(ch) + " = " + N(c - s0))}.`, `Gom số dương, gom số âm rồi cộng.`, `Cộng 4 số nguyên.`, [`Số dương: ${ch.filter(x => x > 0).join(" + ") || 0} = ${ch.filter(x => x > 0).reduce((a, b) => a + b, 0)}.`, `Số âm: ${M(N(ch.filter(x => x < 0).reduce((a, b) => a + b, 0)))}.`, ...lamCong(ch.filter(x => x > 0).reduce((a, b) => a + b, 0), ch.filter(x => x < 0).reduce((a, b) => a + b, 0))]),
        S(`${M(`${s0} + ${Z(c - s0)} = ${c}`)}.`, ctCong(s0, c - s0), `Cộng vào số khách ban đầu.`, lamCong(s0, c - s0))],
        `Trên xe có ${c} hành khách.`) };
  });
  // 096 đi ngược các phép tính
  add(8, "nghi-so", B17, "Đi ngược các phép tính để tìm số", SGK(B17), r => {
    const k = R(r, 2, 9), m = R(r, 3, 60) * P(r, [-1, 1]), x = R(r, 2, 30) * P(r, [-1, 1]), T = x * -k + m;
    const d = D3(M(N(x)), [-x, (T + m) / -k, (T - m) / k].filter(Number.isInteger).map(z => M(N(z))));
    return { t: "mc", q: `Lan nghĩ một số nguyên, đem nhân với ${M(N(-k))} rồi ${m > 0 ? "cộng thêm" : "trừ đi"} ${Math.abs(m)} thì được ${M(N(T))}. Số Lan đã nghĩ là`, a: M(N(x)), d, gy: `Đi ngược: ${m > 0 ? "trừ" : "cộng"} ${Math.abs(m)} trước, rồi chia cho ${M(N(-k))}.`, c: { k, m, T },
      lg: LG(`Gọi số đã nghĩ là x: ${M(`x \\cdot (-${k}) ${m > 0 ? "+" : "-"} ${Math.abs(m)} = ${N(T)}`)}.`, [
        S(`${M(`x \\cdot (-${k}) = ${N(T)} ${m > 0 ? "-" : "+"} ${Math.abs(m)} = ${N(T - m)}`)}.`, m > 0 ? `Số hạng chưa biết = tổng − số hạng đã biết.` : `Số bị trừ = hiệu + số trừ.`, `Bỏ phép ${m > 0 ? "cộng" : "trừ"} sau cùng.`, m > 0 ? lamTru(T, m) : lamCong(T, -m)),
        S(`${M(`x = ${N(T - m)} : (-${k}) = ${N(x)}`)}.`, `Thừa số chưa biết = tích : thừa số đã biết. ${QT.chia}`, `Chia cho ${M(N(-k))}.`, lamChia(T - m, -k), `Kiểm tra lại: ${M(`${Z(x)} \\cdot (-${k}) ${m > 0 ? "+" : "-"} ${Math.abs(m)} = ${N(T)}`)}.`)],
        `Chọn ${M(N(x))}.`) };
  });
  // 097 ax − bx = c
  add(8, "ax-bx", B16, "Tìm x: đặt x làm thừa số chung", SGK(B16), r => {
    const a = R(r, -15, 15), b = R(r, -15, 15), x = R(r, -20, 20); if (!a || !b || a === b || !x || Math.abs(a - b) < 2) return null; const c = (a - b) * x; if (Math.abs(c) > 999) return null;
    return { t: "num", q: `Tìm số nguyên x, biết ${M(`${N(a)}x - ${Z(b)} x = ${N(c)}`)}.`, a: x, gy: `${M(`${N(a)}x - ${Z(b)}x = [${N(a)} - ${Z(b)}] \\cdot x`)}.`, c: { a, b, c },
      lg: LG(`Hai số hạng có chung thừa số x.`, [
        S(`${M(`[${N(a)} - ${Z(b)}] \\cdot x = ${N(c)}`)}, tức ${M(`${N(a - b)} x = ${N(c)}`)}.`, QT.pp, `Đặt x ra ngoài rồi tính trong ngoặc.`, lamTru(a, b)),
        S(`${M(`x = ${N(c)} : ${Z(a - b)} = ${N(x)}`)}.`, `Thừa số chưa biết = tích : thừa số đã biết. ${QT.chia}`, `Chia cho ${M(N(a - b))}.`, lamChia(c, a - b), `Kiểm tra lại: ${M(`${N(a)} \\cdot ${Z(x)} - ${Z(b)} \\cdot ${Z(x)} = ${N(a * x)} - ${Z(b * x)} = ${N(c)}`)}.`)],
        `${M(`x = ${N(x)}`)}.`) };
  });
  // 098 (x − a)(x − a) = b·b
  add(8, "binh-phuong", B16, "Tìm x từ tích hai thừa số bằng nhau", SGK(B16), r => {
    const a = R(r, -15, 15), b = R(r, 1, 12); if (!a) return null; const x1 = a + b, x2 = a - b, hoi = P(r, ["tổng", "tích"]), v = hoi === "tổng" ? x1 + x2 : x1 * x2;
    const d = D3(M(N(v)), (hoi === "tổng" ? [x1, 2 * b, -v, 2 * a + 1] : [x1 * x1, -v, a * a + b * b, x2]).map(z => M(N(z))));
    return { t: "mc", q: `${hoi === "tổng" ? "Tổng" : "Tích"} các số nguyên x thoả mãn ${M(`(x ${a < 0 ? "+" : "-"} ${Math.abs(a)}) \\cdot (x ${a < 0 ? "+" : "-"} ${Math.abs(a)}) = ${b * b}`)} là`, a: M(N(v)), d, gy: `Tìm số nguyên m với ${M(`m \\cdot m = ${b * b}`)}: có hai số đối nhau.`, c: { a, b, hoi },
      lg: LG(`Đặt ${M(`m = x ${a < 0 ? "+" : "-"} ${Math.abs(a)}`)}: ${M(`m \\cdot m = ${b * b}`)}.`, [
        S(`${M(`m = ${b}`)} hoặc ${M(`m = ${N(-b)}`)}.`, `${QT.nhancd} Vì ${M(`${b} \\cdot ${b} = ${b * b}`)} và ${M(`(-${b}) \\cdot (-${b}) = ${b * b}`)}.`, `Tìm hai số đối nhau có “bình phương” bằng ${b * b}.`, [`${M(`${b} \\cdot ${b} = ${b * b}`)}.`, `${M(`(-${b}) \\cdot (-${b}) = ${b * b}`)}.`], `Lỗi hay gặp: quên nghiệm âm.`),
        S(`${M(`x = ${N(x1)}`)} hoặc ${M(`x = ${N(x2)}`)}.`, `Số bị trừ = hiệu + số trừ.`, `Từ m suy ra x.`, [`${M(`x = ${b} + ${Z(a)} = ${N(x1)}`)}.`, `${M(`x = ${N(-b)} + ${Z(a)} = ${N(x2)}`)}.`]),
        S(`${hoi === "tổng" ? "Tổng" : "Tích"}: ${M(`${Z(x1)} ${hoi === "tổng" ? "+" : "\\cdot"} ${Z(x2)} = ${N(v)}`)}.`, hoi === "tổng" ? ctCong(x1, x2) : ctNhan(x1, x2), `Tính.`, hoi === "tổng" ? lamCong(x1, x2) : lamNhan(x1, x2))],
        `Chọn ${M(N(v))}.`) };
  });
  // 099 thợ lặn theo thời gian
  add(8, "lan-thoi-gian", B16, "Độ cao thay đổi đều theo thời gian", SGK(B16), r => {
    const a = R(r, 2, 8), t1 = R(r, 3, 12), b = R(r, 1, 6), t2 = R(r, 1, 10), v = -a * t1 + b * t2; if (v >= 0 || b === a) return null;
    return { t: "num", q: `Một thợ lặn bắt đầu từ mặt nước biển (độ cao 0 m), lặn xuống đều mỗi phút ${a} m trong ${t1} phút, rồi nổi lên đều mỗi phút ${b} m trong ${t2} phút (hình bên). Lúc đó thợ lặn ở độ cao bao nhiêu mét so với mực nước biển?`, a: v,
      gy: `Lặn xuống mỗi phút: ${M(N(-a))} m; nổi lên mỗi phút: ${M("+" + b)} m.`, c: { a, t1, b, t2 }, fig: figBien([{ v: -a * t1, ten: `sau ${t1} phút: ?` }]),
      lg: LG(`Độ cao = tổng các thay đổi: ${M(`${t1} \\cdot (-${a}) + ${t2} \\cdot ${b}`)}.`, [
        S(`Sau ${t1} phút lặn: ${M(`${t1} \\cdot (-${a}) = ${N(-a * t1)}`)} (m).`, QT.nhankd, `Mỗi phút thay đổi ${M(N(-a))} m.`, lamNhan(t1, -a)),
        S(`Nổi lên: ${M(`${t2} \\cdot ${b} = ${b * t2}`)} (m).`, `Nhân số tự nhiên.`, `Mỗi phút tăng ${b} m.`, [`${M(`${t2} \\cdot ${b} = ${b * t2}`)}.`]),
        S(`${M(`${N(-a * t1)} + ${b * t2} = ${N(v)}`)} (m).`, ctCong(-a * t1, b * t2), `Cộng hai phần.`, lamCong(-a * t1, b * t2))],
        `Thợ lặn ở độ cao ${M(N(v))} m.`) };
  });
  // 100 kéo thả: dãy nhân với số âm
  add(8, "fill-day-nhan", B16, "Dãy số nhân với một số nguyên âm", SGK(B16), r => {
    const a = R(r, 1, 9) * P(r, [-1, 1]), q = P(r, [-2, -3, -4, -5]), t = [0, 1, 2, 3, 4, 5].map(i => a * Math.pow(q, i)); if (Math.abs(t[5]) > 99999) return null;
    const [i1, i2] = P(r, [[2, 4], [3, 5], [2, 5], [3, 4], [4, 5], [2, 3]]);
    const ex = uniq("", [-t[i1], -t[i2], t[i1] - q, t[i2] + q].map(x => M(N(x)))).filter(z => z !== M(N(t[i1])) && z !== M(N(t[i2]))).slice(0, 3);
    const seq = t.map((x, i) => i === i1 ? "[[1]]" : i === i2 ? "[[2]]" : M(N(x))).join("; ");
    return { t: "fill", q: `Dãy số sau được tạo bằng cách nhân số liền trước với cùng một số nguyên: ${seq}. Kéo số thích hợp vào ô trống.`, slots: [M(N(t[i1])), M(N(t[i2]))], extra: ex,
      gy: `Tìm số nhân: ${M(`${N(t[1])} : ${Z(t[0])}`)}.`, c: { t, i1, i2 },
      lg: LG(`Mỗi số bằng số liền trước nhân với ${M(N(q))}; dấu đổi luân phiên.`, [
        S(`Số nhân: ${M(`${N(t[1])} : ${Z(t[0])} = ${q}`)}.`, QT.chia, `Chia số thứ hai cho số thứ nhất.`, lamChia(t[1], t[0])),
        S(`Số thứ ${i1 + 1}: ${M(`${Z(t[i1 - 1])} \\cdot ${Z(q)} = ${N(t[i1])}`)}.`, ctNhan(t[i1 - 1], q), `Nhân số thứ ${i1} với ${q}.`, lamNhan(t[i1 - 1], q)),
        S(`Số thứ ${i2 + 1}: ${M(`${Z(t[i2 - 1])} \\cdot ${Z(q)} = ${N(t[i2])}`)}.`, ctNhan(t[i2 - 1], q), `Nhân số thứ ${i2} với ${q}.`, lamNhan(t[i2 - 1], q), `Dấu luân phiên: số thứ lẻ cùng dấu với số đầu, số thứ chẵn trái dấu.`)],
        `Ô 1: ${M(N(t[i1]))}; ô 2: ${M(N(t[i2]))}.`) };
  });
  /* ======================= CẢNH GIỚI 9 – VẬN DỤNG ======================= */
  // 101 sắp xếp các bước giải bài tìm x
  add(9, "order-buoc", B17, "Sắp xếp các bước giải bài toán tìm x", AP(8, "Bài 2b"), r => {
    const k = R(r, 2, 9), b = R(r, 1, 20) * P(r, [-1, 1]), x = R(r, -20, 20), a = R(r, 5, 99) * P(r, [-1, 1]); if (!x || x + b === 0) return null; const c = a - k * (x + b); if (Math.abs(c) > 999) return null;
    const xb = `x ${b < 0 ? "-" : "+"} ${Math.abs(b)}`;
    const it = [M(`${k} \\cdot (${xb}) = ${N(a)} - ${Z(c)}`), M(`${k} \\cdot (${xb}) = ${N(a - c)}`), M(`${xb} = ${N(x + b)}`), M(`x = ${N(x)}`)];
    if (new Set(it).size < 4) return null;
    return { t: "order", q: `Bạn Hoa giải bài: “Tìm số nguyên x, biết ${M(`${N(a)} - ${k} \\cdot (${xb}) = ${N(c)}`)}”. Hãy sắp xếp các dòng biến đổi của bạn Hoa theo đúng thứ tự.`, items: it,
      gy: `Đi từ ngoài vào trong: tìm tích ${M(`${k} \\cdot (${xb})`)} trước.`, c: { a, k, b, c },
      lg: LG(`${M(`${k} \\cdot (${xb})`)} là số trừ; tìm số trừ, rồi tìm thừa số, rồi tìm x.`, [
        S(`${it[0]}.`, `Số trừ = số bị trừ − hiệu.`, `Số bị trừ ${M(N(a))}, hiệu ${M(N(c))}.`, [`Viết ${it[0]}.`]),
        S(`${it[1]}.`, QT.tru, `Tính vế phải.`, lamTru(a, c)),
        S(`${it[2]}.`, `Thừa số = tích : thừa số đã biết. ${QT.chia}`, `Chia cho ${k}.`, lamChia(a - c, k)),
        S(`${it[3]}.`, b < 0 ? `Số bị trừ = hiệu + số trừ.` : `Số hạng chưa biết = tổng − số hạng đã biết.`, `Tìm x.`, b < 0 ? lamCong(x + b, -b) : lamTru(x + b, b))],
        `Thứ tự đúng: ${it.join(" → ")}.`) };
  });
  // 102 tổng các ước nguyên lớn hơn −k
  add(9, "tong-uoc", B17, "Tổng các ước nguyên thoả mãn điều kiện", SGK(B17), r => {
    const n = P(r, [12, 18, 20, 24, 28, 30, 36, 40, 42, 45, 48, 50, 54, 60, 72, 84, 90, 96]), k = R(r, 2, 20), dv = divs(n); const ok = dv.concat(dv.map(d => -d)).filter(d => d > -k).sort((p, q) => p - q); const s = ok.reduce((a, b) => a + b, 0);
    if (!dv.some(d => d >= k)) return null;
    return { t: "num", q: `Tính tổng tất cả các ước nguyên của ${n} mà lớn hơn ${M(N(-k))}.`, a: s, gy: `Các ước đối nhau có tổng 0; chỉ còn các ước dương không có “bạn” âm.`, c: { n, k },
      lg: LG(`Liệt kê các ước nguyên lớn hơn ${M(N(-k))}, ghép cặp số đối nhau.`, [
        S(`Các ước thoả mãn: ${ok.map(d => M(N(d))).join("; ")}.`, QT.uoc, `Ước dương của ${n}: ${dv.join("; ")}; ước âm lớn hơn ${M(N(-k))}: ${dv.filter(d => d < k).map(d => M(N(-d))).join("; ")}.`, [`Ước âm ${M("-d")} lớn hơn ${M(N(-k))} khi ${M(`d < ${k}`)}.`]),
        S(`Còn lại các ước dương ${M(`\\ge ${k}`)}: ${dv.filter(d => d >= k).join(" + ")} ${M("= " + s)}.`, `Hai số đối nhau có tổng bằng 0.`, `Ghép ${M("-d")} với d (với ${M(`d < ${k}`)}).`, [`Các cặp triệt tiêu: ${dv.filter(d => d < k).map(d => M(`(-${d}) + ${d}`)).join("; ")}.`, `Tổng các ước dương còn lại: ${s}.`])],
        `Tổng bằng ${s}.`) };
  });
  // 103 dấu của tích dài
  add(9, "dau-tich-dai", B16, "Xác định dấu của tích nhiều thừa số", AP(5, "Câu 6"), r => {
    const ty = R(r, 0, 2); let ex, val, c;
    if (ty === 0) { const n = R(r, 10, 2030); ex = `P = (-1) \\cdot (-2) \\cdot (-3) \\cdot \\ldots \\cdot (-${n})`; val = n % 2 ? -1 : 1; c = { ty, n }; }
    else if (ty === 1) { const n = R(r, 10, 2030); ex = `P = (1 - 2) \\cdot (2 - 3) \\cdot (3 - 4) \\cdot \\ldots \\cdot (${n} - ${n + 1})`; val = n % 2 ? -1 : 1; c = { ty, n }; }
    else { const k = R(r, 5, 60), m = R(r, k, k + 40); ex = `P = (${k} - 1) \\cdot (${k} - 2) \\cdot (${k} - 3) \\cdot \\ldots \\cdot (${k} - ${m})`; val = 0; c = { ty, k, m }; }
    const opts = ["$P > 0$", "$P < 0$", "$P = 0$", "Không xác định được dấu của P"], A = val > 0 ? opts[0] : val < 0 ? opts[1] : opts[2];
    return { t: "mc", q: `Cho ${M(ex)}. Khẳng định nào đúng?`, a: A, d: opts.filter(o => o !== A), gy: ty === 2 ? `Trong các thừa số có số nào đặc biệt không?` : `Đếm số thừa số âm.`, c,
      lg: LG(ty === 2 ? `Thừa số thứ ${c.k} là ${M(`${c.k} - ${c.k} = 0`)}.` : `Mỗi thừa số đều âm; đếm số thừa số.`, [
        ty === 2 ? S(`Thừa số ${M(`(${c.k} - ${c.k}) = 0`)} có mặt (vì ${M(`${c.k} \\le ${c.m}`)}).`, QT.daunhieu, `Các thừa số là ${M(`${c.k} - 1, ${c.k} - 2, \\dots, ${c.k} - ${c.m}`)}.`, [`Số trừ chạy từ 1 đến ${c.m}, có lúc bằng ${c.k}.`, `Khi đó thừa số bằng 0 nên ${M("P = 0")}.`], `Lỗi hay gặp: đếm thừa số âm mà quên thừa số 0.`)
          : S(`Có ${c.n} thừa số âm (${c.n % 2 ? "lẻ" : "chẵn"}).`, QT.daunhieu, ty === 1 ? `Mỗi thừa số ${M("k - (k + 1) = -1")} là số âm.` : `Các thừa số ${M("-1, -2, \\dots")} đều âm.`, [`Số thừa số: ${c.n}.`, `${c.n} là số ${c.n % 2 ? "lẻ" : "chẵn"} nên tích mang dấu “${c.n % 2 ? "−" : "+"}”.`]),
        S(`Vậy ${M(val > 0 ? "P > 0" : val < 0 ? "P < 0" : "P = 0")}.`, `Kết luận dấu.`, `Đối chiếu các phương án.`, [`Chỉ một phương án đúng.`])],
        `Chọn “${A.replace(/\$/g, "") === A ? A : M(A.replace(/\$/g, ""))}”.`) };
  });
  // 104 đếm x với x·x < N
  add(9, "xx-nho-hon", B16, "Đếm số nguyên x có x · x nhỏ hơn một số", SGK(B16), r => {
    const N0 = R(r, 10, 600), le = r() < 0.5; let k = 0; while ((k + 1) * (k + 1) < N0 || (le && (k + 1) * (k + 1) === N0)) k++; const cnt = 2 * k + 1;
    return { t: "num", q: `Có bao nhiêu số nguyên x thoả mãn ${M(`x \\cdot x ${le ? "\\le" : "<"} ${N0}`)}?`, a: cnt, gy: `${M("x \\cdot x")} và ${M("(-x) \\cdot (-x)")} bằng nhau nên các nghiệm đối xứng qua 0.`, c: { N0, le },
      lg: LG(`${M("x \\cdot x \\ge 0")} với mọi số nguyên x và ${M("(-x) \\cdot (-x) = x \\cdot x")}.`, [
        S(`Số tự nhiên lớn nhất có ${M(`x \\cdot x ${le ? "\\le" : "<"} ${N0}`)} là ${k}.`, `${QT.nhancd} Với số tự nhiên, x càng lớn thì ${M("x \\cdot x")} càng lớn.`, `Thử các bình phương gần ${N0}.`, [`${M(`${k} \\cdot ${k} = ${k * k}`)} ${le ? "≤" : "<"} ${N0}.`, `${M(`${k + 1} \\cdot ${k + 1} = ${(k + 1) * (k + 1)}`)} ${le ? ">" : "≥"} ${N0}.`]),
        S(`x ∈ {${M(`-${k}; \\dots; -1; 0; 1; \\dots; ${k}`)}}: có ${M(`2 \\cdot ${k} + 1 = ${cnt}`)} số.`, QT.nhancd, `Thêm các số đối và số 0.`, [`${k} số dương, ${k} số âm, số 0.`], `Lỗi hay gặp: quên các số âm hoặc số 0.`)],
        `Có ${cnt} số nguyên x.`) };
  });
  // 105 hai xe đi ngược chiều trên trục số
  add(9, "hai-xe", B14, "Chuyển động trên trục số: hai xe gặp nhau", SGK(B14), r => {
    const A = R(r, 2, 9), B = R(r, 2, 9), p = R(r, 3, 6), q = R(r, 2, 6), t = (A + B) / (p + q); if (!Number.isInteger(t) || t < 1 || p === q) return null; const g = 10 * (-A + p * t);
    return { t: "num", q: `Coi một con đường thẳng là trục số (đơn vị km), gốc 0 là một trạm xăng. Lúc 7 giờ, xe máy ở điểm ${M(N(-10 * A))} đi theo chiều dương với vận tốc ${10 * p} km/h; ô tô ở điểm ${10 * B} đi ngược chiều với vận tốc ${10 * q} km/h (hình bên: M là xe máy, T là ô tô). Hai xe gặp nhau tại điểm nào trên trục số?`, a: g,
      gy: `Mỗi giờ hai xe lại gần nhau ${10 * (p + q)} km.`, c: { A, B, p, q }, fig: figTruc(-A - 1, B + 1, [{ v: -A, ten: "M" }, { v: B, ten: "T" }], [], { k: 10, buoc: 1 }),
      lg: LG(`Tính thời gian gặp nhau, rồi tính vị trí xe máy sau thời gian đó.`, [
        S(`Khoảng cách ban đầu: ${M(`${10 * B} - (${N(-10 * A)}) = ${10 * (A + B)}`)} (km).`, QT.tru, `Lấy toạ độ lớn trừ toạ độ nhỏ.`, lamTru(10 * B, -10 * A)),
        S(`Thời gian gặp: ${M(`${10 * (A + B)} : (${10 * p} + ${10 * q}) = ${t}`)} (giờ).`, `Hai xe đi ngược chiều: mỗi giờ khoảng cách giảm bằng tổng hai vận tốc.`, `Chia khoảng cách cho tổng vận tốc.`, [`${M(`${10 * p} + ${10 * q} = ${10 * (p + q)}`)}.`, `${M(`${10 * (A + B)} : ${10 * (p + q)} = ${t}`)}.`]),
        S(`Vị trí gặp: ${M(`${N(-10 * A)} + ${10 * p} \\cdot ${t} = ${N(g)}`)}.`, `Đi theo chiều dương thì toạ độ tăng (cộng).`, `Xe máy đi được ${M(`${10 * p} \\cdot ${t} = ${10 * p * t}`)} km.`, lamCong(-10 * A, 10 * p * t), `Kiểm tra lại: ô tô đến ${M(`${10 * B} - ${10 * q} \\cdot ${t} = ${N(10 * B - 10 * q * t)}`)}, trùng vị trí.`)],
        `Hai xe gặp nhau tại điểm ${M(N(g))}.`) };
  });
  // 106 đếm cặp (x; y) có tích cho trước
  add(9, "cap-tich", B17, "Đếm cặp số nguyên có tích cho trước", SGK(B17), r => {
    const n = P(r, [6, 8, 10, 12, 14, 15, 18, 20, 21, 22, 24, 26, 28, 30, 32, 33, 34, 35, 36, 38, 39, 40, 42, 44, 45, 46, 48, 50, 51, 52, 54, 55, 56, 57, 58, 60, 63, 64, 66, 68, 70, 72, 75, 76, 78, 80, 84, 88, 90, 96, 98, 99, 100]), am = r() < 0.6, xy = r() < 0.5; const dv = divs(n);
    let cnt = 0; const pairs = []; for (let x = -n; x <= n; x++) if (x && (am ? -n : n) % x === 0) { const y = (am ? -n : n) / x; if (!xy || x < y) { cnt++; pairs.push([x, y]); } }
    return { t: "num", q: `Có bao nhiêu cặp số nguyên ${M("(x; y)")}${xy ? ` với ${M("x < y")}` : ""} thoả mãn ${M(`x \\cdot y = ${N(am ? -n : n)}`)}?`, a: cnt, gy: `x phải là ước (dương hoặc âm) của ${n}; mỗi x cho đúng một y.`, c: { n: am ? -n : n, xy },
      lg: LG(`Mỗi ước x của ${M(N(am ? -n : n))} cho đúng một giá trị ${M(`y = ${N(am ? -n : n)} : x`)}.`, [
        S(`${n} có ${dv.length} ước dương nên có ${2 * dv.length} ước nguyên.`, QT.uoc, `Liệt kê ước dương: ${dv.join("; ")}.`, [`Thêm các số đối: ${2 * dv.length} ước.`]),
        S(xy ? `Giữ các cặp có ${M("x < y")}: ${cnt} cặp.` : `Mỗi ước cho một cặp: ${cnt} cặp.`, `Thương hai số nguyên (quy tắc dấu như phép nhân).`, xy ? `Loại các cặp có ${M("x \\ge y")}.` : `Đếm.`, pairs.slice(0, 8).map(([x, y]) => `${M(`(${N(x)}; ${N(y)})`)}`).concat(pairs.length > 8 ? ["…"] : []), xy ? (am ? `Vì tích âm nên x, y trái dấu; ${M("x < y")} nghĩa là x âm, y dương.` : `Hai số cùng dấu; mỗi cặp {d; n/d} khác nhau cho đúng một cặp có ${M("x < y")}.`) : `Lỗi hay gặp: chỉ xét ước dương.`)],
        `Có ${cnt} cặp.`) };
  });
  // 107 nhiệt độ giảm đều – mỗi giờ thay đổi bao nhiêu
  add(9, "giam-deu", B17, "Mức thay đổi trung bình mỗi giờ (phép chia)", SGK(B17), r => {
    const h = R(r, 2, 8), d = R(r, 2, 6), t1 = R(r, -6, 10), t2 = t1 - h * d; const noi = P(r, ["một thị trấn vùng núi", "trạm khí tượng Mẫu Sơn", "một kho lạnh", "đỉnh Fansipan"]);
    return { t: "num", q: `Nhiệt độ ở ${noi} lúc 18 giờ là ${M(N(t1) + DC)}, lúc ${18 + h} giờ là ${M(N(t2) + DC)} (hình bên). Biết nhiệt độ giảm đều theo từng giờ. Mỗi giờ nhiệt độ thay đổi bao nhiêu độ C? (Giảm thì ghi số âm.)`, a: -d,
      gy: `Mức thay đổi tổng cộng = nhiệt độ sau − nhiệt độ trước; chia cho số giờ.`, c: { t1, t2, h }, fig: figNhiet([{ v: t1, ten: `18 giờ: ${TM(t1)} °C` }, { v: t2, ten: `${18 + h} giờ: ${TM(t2)} °C` }]),
      lg: LG(`Thay đổi mỗi giờ = (nhiệt độ sau − nhiệt độ trước) : số giờ.`, [
        S(`Thay đổi trong ${h} giờ: ${M(`${Z(t2)} - ${Z(t1)} = ${N(t2 - t1)}`)}.`, QT.tru, `Lấy sau trừ trước.`, lamTru(t2, t1)),
        S(`Mỗi giờ: ${M(`${N(t2 - t1)} : ${h} = ${N(-d)}`)}.`, QT.chia, `Chia đều cho ${h} giờ.`, lamChia(t2 - t1, h), `Kiểm tra lại: ${M(`${Z(t1)} + ${h} \\cdot (-${d}) = ${N(t2)}`)}.`)],
        `Mỗi giờ nhiệt độ thay đổi ${M(N(-d) + DC)} (giảm ${d} °C).`) };
  });
  // 108 ném phi tiêu (bảng)
  add(9, "phi-tieu", B16, "Tính tổng điểm (nhân rồi cộng) từ bảng", SGK(B16), r => {
    const diem = [P(r, [10, 8]), P(r, [5, 4]), P(r, [2, 1]), P(r, [-2, -3, -5])], so = diem.map(() => R(r, 0, 8)); so[3] = R(r, 2, 9); const v = diem.reduce((s, d, i) => s + d * so[i], 0); if (v === 0 || so.reduce((a, b) => a + b, 0) < 6) return null;
    const ten = P(r, ["Nam", "Mai", "Tuấn", "Linh", "Khoa"]);
    return { t: "num", q: `Trong trò chơi ném phi tiêu, mỗi lần trúng vùng nào được số điểm ghi ở vùng đó, ném trượt ra ngoài bị trừ điểm. Bảng bên ghi điểm mỗi vùng và số lần bạn ${ten} ném vào vùng đó. Tổng số điểm của bạn ${ten} là bao nhiêu?`, a: v,
      gy: `Tổng điểm = Σ (điểm mỗi vùng × số lần).`, c: { diem, so }, fig: figBang([["Vùng", "Tâm", "Vòng 2", "Vòng 3", "Ngoài"], ["Điểm", ...diem.map(x => (x > 0 ? "+" : "") + x)], ["Số lần", ...so.map(String)]], { cot0: true }),
      lg: LG(`Mỗi vùng: điểm × số lần; rồi cộng tất cả.`, [
        S(`${diem.map((d, i) => M(`${Z(d)} \\cdot ${so[i]} = ${N(d * so[i])}`)).join("; ")}.`, `${QT.nhankd} Nhân số tự nhiên với số nguyên dương như bình thường.`, `Tính từng vùng.`, diem.map((d, i) => `${M(`${Z(d)} \\cdot ${so[i]} = ${N(d * so[i])}`)}.`)),
        S(`Tổng: ${M(diem.map((d, i) => Z(d * so[i])).join(" + ") + " = " + N(v))}.`, `Cộng các số nguyên.`, `Cộng các điểm dương rồi cộng với điểm âm.`, lamCong(v - diem[3] * so[3], diem[3] * so[3]))],
        `Bạn ${ten} được ${M(N(v))} điểm.`) };
  });
  // 109 x − a = b − x
  add(9, "x-tru-a", B14, "Tìm x xuất hiện ở hai vế", SGK(B14), r => {
    const a = R(r, -40, 40), b = R(r, -40, 40); if ((a + b) % 2 || a === b || !a || !b) return null; const x = (a + b) / 2;
    const d = D3(M(N(x)), [a + b, (b - a) / 2, -x, (a - b) / 2].map(z => M(N(z))));
    return { t: "mc", q: `Số nguyên x thoả mãn ${M(`x - ${Z(a)} = ${N(b)} - x`)} là`, a: M(N(x)), d, gy: `Cộng x vào hai vế: ${M(`2x - ${Z(a)} = ${N(b)}`)}.`, c: { a, b },
      lg: LG(`Đưa các số hạng chứa x về một vế.`, [
        S(`${M(`x + x = ${N(b)} + ${Z(a)}`)}, tức ${M(`2x = ${N(a + b)}`)}.`, `Nếu ${M("A = B")} thì ${M("A + C = B + C")} (cộng cùng một số vào hai vế).`, `Cộng ${M("x + " + Z(a))} vào hai vế.`, [`Vế trái: ${M(`x - ${Z(a)} + x + ${Z(a)} = 2x`)}.`, `Vế phải: ${M(`${N(b)} - x + x + ${Z(a)} = ${N(a + b)}`)}.`]),
        S(`${M(`x = ${N(a + b)} : 2 = ${N(x)}`)}.`, QT.chia, `Chia hai vế cho 2.`, lamChia(a + b, 2), `Kiểm tra lại: ${M(`${N(x)} - ${Z(a)} = ${N(x - a)}`)} và ${M(`${N(b)} - ${Z(x)} = ${N(b - x)}`)}.`)],
        `Chọn ${M(N(x))}.`) };
  });
  // 110 tổng xen kẽ các số lẻ
  add(9, "xen-ke-le", B14, "Tổng xen kẽ dấu các số lẻ", AP(3, "Câu 9"), r => {
    const n = R(r, 11, 400), last = 2 * n - 1, v = n % 2 ? n : -n;
    return { t: "num", q: `Tính ${M(`S = 1 - 3 + 5 - 7 + \\dots ${n % 2 ? `- ${last - 2} + ${last}` : `+ ${last - 2} - ${last}`}`)}.`, a: v,
      gy: `Đếm số số hạng, rồi ghép từng cặp ${M("(1 - 3), (5 - 7), \\dots")}.`, c: { n },
      lg: LG(`Mỗi cặp hai số lẻ liên tiếp (dấu +, −) có giá trị ${M("-2")}.`, [
        S(`Số số hạng: ${M(`(${last} - 1) : 2 + 1 = ${n}`)}.`, `Số số hạng = (số cuối − số đầu) : khoảng cách + 1.`, `Dãy số lẻ, khoảng cách 2.`, [`${M(`(${last} - 1) : 2 + 1 = ${n}`)}.`]),
        S(n % 2 ? `${M(`S = 1 + (-3 + 5) + (-7 + 9) + \\dots + (-${last - 2} + ${last})`)}: ${(n - 1) / 2} cặp, mỗi cặp bằng 2.` : `${M(`S = (1 - 3) + (5 - 7) + \\dots + (${last - 2} - ${last})`)}: ${n / 2} cặp, mỗi cặp ${M("-2")}.`, `Tính chất kết hợp của phép cộng.`, n % 2 ? `Số hạng lẻ: để riêng số 1, ghép phần còn lại.` : `Số hạng chẵn: ghép từ đầu.`, [n % 2 ? `${(n - 1) / 2} cặp.` : `${n / 2} cặp.`]),
        S(`${M(n % 2 ? `S = 1 + ${(n - 1) / 2} \\cdot 2 = ${v}` : `S = ${n / 2} \\cdot (-2) = ${v}`)}.`, n % 2 ? `Nhân rồi cộng.` : QT.nhankd, `Tính.`, [`${M(`S = ${v}`)}.`], `Kiểm tra lại với dãy ngắn: ${M("1 - 3 + 5 = 3")}; ${M("1 - 3 + 5 - 7 = -4")}.`)],
        `${M(`S = ${v}`)}.`) };
  });
  // 111 n + a chia hết cho n + b
  add(9, "chia-het-n", B17, "Tìm n để biểu thức chia hết cho biểu thức", SGK(B17), r => {
    const b = R(r, -9, 9), a = b + P(r, [-1, 1]) * P(r, [2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 15, 16, 18, 20]); if (a === 0 || b === 0) return null; const d = a - b, dv = divs(d), cnt = 2 * dv.length;
    const fx = (u) => `n ${u < 0 ? "-" : "+"} ${Math.abs(u)}`;
    return { t: "num", q: `Có bao nhiêu số nguyên n để ${M(fx(a))} chia hết cho ${M(fx(b))}?`, a: cnt, gy: `${M(`${fx(a)} = (${fx(b)}) ${d < 0 ? "-" : "+"} ${Math.abs(d)}`)}.`, c: { a, b },
      lg: LG(`Tách ${M(fx(a))} thành ${M(`(${fx(b)})`)} cộng một số.`, [
        S(`${M(`${fx(a)} = (${fx(b)}) + ${Z(d)}`)}.`, `Tính chất chia hết của tổng: nếu ${M("A \\vdots m")} thì ${M("A + B \\vdots m")} khi và chỉ khi ${M("B \\vdots m")}.`, `Vì ${M(`(${fx(b)}) \\vdots (${fx(b)})`)} nên cần ${M(`${Z(d)} \\vdots (${fx(b)})`)}.`, [`Kiểm tra: ${M(`(${fx(b)}) + ${Z(d)} = ${fx(a)}`)}.`]),
        S(`${M(fx(b))} là ước của ${M(N(d))}: có ${cnt} giá trị.`, QT.uoc, `Ước nguyên của ${M(N(d))}: ${M(`\\pm ${dv.join(", \\pm ")}`)}.`, [`${Math.abs(d)} có ${dv.length} ước dương, nên có ${cnt} ước nguyên.`, `Mỗi ước cho đúng một n.`], `Lỗi hay gặp: chỉ lấy ước dương.`)],
        `Có ${cnt} số nguyên n.`) };
  });
  // 112 robot chu kì
  add(9, "robot-chu-ki", B14, "Di chuyển lặp lại theo chu kì trên trục số", AP(1, "Bài 5a"), r => {
    const p = R(r, 2, 9), q = R(r, 2, 12), c = R(r, 1, 9), Nn = R(r, 20, 200); if (p - q + c === 0) return null; const k = Math.floor(Nn / 3), du = Nn % 3, chu = p - q + c; const v = k * chu + (du >= 1 ? p : 0) + (du >= 2 ? -q : 0); if (Math.abs(v) > 999) return null;
    return { t: "num", q: `Một robot đứng ở điểm 0 trên trục số và thực hiện lần lượt các lệnh: sang phải ${p} đơn vị, sang trái ${q} đơn vị, sang phải ${c} đơn vị, rồi lặp lại đúng ba lệnh đó theo thứ tự ấy. Sau ${Nn} lệnh, robot đứng ở điểm nào?`, a: v,
      gy: `Mỗi nhóm 3 lệnh làm robot dịch ${M(`${p} - ${q} + ${c} = ${N(chu)}`)} đơn vị.`, c: { p, q, c, Nn },
      lg: LG(`Chia ${Nn} lệnh thành các nhóm 3 lệnh.`, [
        S(`Mỗi nhóm: ${M(`${p} - ${q} + ${c} = ${N(chu)}`)}.`, `Sang phải: cộng; sang trái: trừ.`, `Tính dịch chuyển của một nhóm.`, [...lamTru(p, q), ...lamCong(p - q, c)]),
        S(`${M(`${Nn} = 3 \\cdot ${k} + ${du}`)}: ${k} nhóm, dư ${du} lệnh.`, `Phép chia có dư.`, `Chia ${Nn} cho 3.`, [`${M(`${Nn} : 3`)} được ${k} dư ${du}.`]),
        S(`Vị trí: ${M(`${k} \\cdot ${Z(chu)}${du >= 1 ? ` + ${p}` : ""}${du >= 2 ? ` - ${q}` : ""} = ${N(v)}`)}.`, ctNhan(k, chu), `${k} nhóm${du ? `, rồi ${du} lệnh đầu của nhóm mới` : ""}.`, [`${M(`${k} \\cdot ${Z(chu)} = ${N(k * chu)}`)}.`, du ? `Thêm ${du === 1 ? `${M("+" + p)}` : `${M(`+${p} - ${q}`)}`}: ${M(N(v))}.` : `Không dư lệnh nào.`], `Lỗi hay gặp: quên các lệnh dư ở cuối.`)],
        `Robot đứng ở điểm ${M(N(v))}.`) };
  });
  // 113 x + 2x + … + nx = S
  add(9, "tong-kx", B16, "Tìm x từ tổng có thừa số chung", SGK(B16), r => {
    const n = R(r, 4, 20), x = R(r, 2, 15) * -1, T = n * (n + 1) / 2, S0 = x * T; if (S0 < -9999) return null;
    const d = D3(M(N(x)), [-x, S0 / n, x * 2].filter(Number.isInteger).map(z => M(N(z))).concat([M(N(x - 1))]));
    return { t: "mc", q: `Số nguyên x thoả mãn ${M(`x + 2x + 3x + \\dots + ${n}x = ${N(S0)}`)} là`, a: M(N(x)), d, gy: `Đặt x làm thừa số chung: ${M(`x \\cdot (1 + 2 + \\dots + ${n})`)}.`, c: { n, S0 },
      lg: LG(`Vế trái có thừa số chung x.`, [
        S(`${M(`x \\cdot (1 + 2 + \\dots + ${n}) = ${N(S0)}`)}.`, QT.pp, `Đặt x ra ngoài.`, [`Mỗi số hạng ${M("kx = k \\cdot x")}.`]),
        S(`${M(`1 + 2 + \\dots + ${n} = (1 + ${n}) \\cdot ${n} : 2 = ${T}`)}.`, `Tổng dãy cách đều = (số đầu + số cuối) · số số hạng : 2.`, `Áp dụng với ${n} số hạng.`, [`${M(`${n + 1} \\cdot ${n} = ${n * (n + 1)}`)}; ${M(`${n * (n + 1)} : 2 = ${T}`)}.`]),
        S(`${M(`x = ${N(S0)} : ${T} = ${N(x)}`)}.`, QT.chia, `Chia cho ${T}.`, lamChia(S0, T))],
        `Chọn ${M(N(x))}.`) };
  });
  // 114 suy luận dấu
  add(9, "suy-dau", B16, "Suy luận dấu từ dấu của các tích", SGK(B16), r => {
    const sg = [P(r, [-1, 1]), P(r, [-1, 1]), P(r, [-1, 1])], V = P(r, [["a", "b", "c"], ["x", "y", "z"], ["m", "n", "p"], ["p", "q", "r"], ["u", "v", "t"]]), kn = R(r, 0, 2);
    const rel = (i, j) => `${M(`${V[i]} \\cdot ${V[j]} ${sg[i] * sg[j] > 0 ? ">" : "<"} 0`)}`;
    const pairs = SH(r, kn === 0 ? [[0, 1], [1, 2]] : kn === 1 ? [[0, 1], [0, 2]] : [[1, 2], [0, 1]]);
    const oth = [0, 1, 2].filter(i => i !== kn), opt = (s1, s2) => `${M(`${V[oth[0]]} ${s1 > 0 ? ">" : "<"} 0`)} và ${M(`${V[oth[1]]} ${s2 > 0 ? ">" : "<"} 0`)}`;
    const A = opt(sg[oth[0]], sg[oth[1]]), all = [[1, 1], [1, -1], [-1, 1], [-1, -1]].map(([x, y]) => opt(x, y));
    return { t: "mc", q: `Cho ba số nguyên ${V.join(", ")} khác 0 thoả mãn ${rel(...pairs[0])}, ${rel(...pairs[1])} và ${M(`${V[kn]} ${sg[kn] > 0 ? ">" : "<"} 0`)}. Khẳng định nào đúng?`, a: A, d: all.filter(o => o !== A),
      gy: `Bắt đầu từ số đã biết dấu là ${V[kn]}.`, c: { sg, kn },
      lg: LG(`Tích hai số dương khi chúng cùng dấu, âm khi chúng khác dấu.`, [
        S(`Từ dấu của ${V[kn]} và tích có chứa ${V[kn]}, suy ra dấu số thứ hai.`, `${QT.nhancd} ${QT.nhankd}`, `Dùng tích chứa ${V[kn]} trước.`, (() => { const kd = new Set([kn]); const o = []; for (let g = 0; g < 2; g++) for (const [i, j] of pairs) { if (kd.has(i) !== kd.has(j)) { const u = kd.has(i) ? i : j, w = kd.has(i) ? j : i; o.push(`${rel(i, j)} và ${M(`${V[u]} ${sg[u] > 0 ? ">" : "<"} 0`)} nên ${M(`${V[w]} ${sg[w] > 0 ? ">" : "<"} 0`)} (${sg[i] * sg[j] > 0 ? "cùng dấu" : "khác dấu"}).`); kd.add(w); } } return o; })()),
        S(`Vậy ${A}.`, `Kết luận.`, `Đối chiếu phương án.`, [`${A}.`])],
        `Chọn “${A}”.`) };
  });
  // 115 hai số biết tích và tổng
  add(9, "tich-tong", B16, "Tìm hai số nguyên biết tích và tổng", SGK(B16), r => {
    const x = R(r, -20, 20), y = R(r, -20, 20); if (!x || !y || x >= y || (x > 0 && y > 0) || x + y === 0) return null; const P0 = x * y, S0 = x + y, lon = r() < 0.5;
    return { t: "num", q: `Hai số nguyên có tích bằng ${M(N(P0))} và tổng bằng ${M(N(S0))}. Tìm số ${lon ? "lớn hơn" : "nhỏ hơn"}.`, a: lon ? y : x, gy: `Liệt kê các cặp ước có tích ${M(N(P0))}, chọn cặp có tổng ${M(N(S0))}.`, c: { P0, S0, lon },
      lg: LG(`Hai số phải là một cặp ước của ${M(N(P0))}.`, [
        S(`${P0 < 0 ? "Tích âm nên hai số trái dấu" : "Tích dương, tổng âm nên hai số cùng âm"}.`, `${QT.nhankd} ${QT.nhancd}`, `Xét dấu tích và tổng.`, [P0 < 0 ? `Một số âm, một số dương; tổng ${M(N(S0))} ${S0 > 0 ? "dương nên số dương có phần số tự nhiên lớn hơn" : "âm nên số âm có phần số tự nhiên lớn hơn"}.` : `Hai số cùng dấu và tổng âm nên cả hai đều âm.`]),
        S(`Cặp thoả mãn: ${M(`${N(x)}`)} và ${M(N(y))}.`, `Thử các cặp ước của ${Math.abs(P0)}.`, `Tìm cặp có tổng ${M(N(S0))}.`, divs(Math.abs(P0)).filter(d => d * d <= Math.abs(P0)).map(d => { const e = Math.abs(P0) / d; const c1 = P0 < 0 ? [[-d, e], [d, -e]] : [[-d, -e]]; return c1.map(([u, w]) => `${M(`${Z(u)} + ${Z(w)} = ${N(u + w)}`)}`).join("; "); }), `Kiểm tra lại: ${M(`${Z(x)} \\cdot ${Z(y)} = ${N(P0)}`)}, ${M(`${Z(x)} + ${Z(y)} = ${N(S0)}`)}.`)],
        `Số ${lon ? "lớn hơn" : "nhỏ hơn"} là ${M(N(lon ? y : x))}.`) };
  });
  // 116 (x − a)(x − b) < 0
  add(9, "tich-am-2", B16, "Đếm x để tích hai thừa số âm", SGK(B16), r => {
    const a = R(r, -20, 10), b = R(r, a + 2, 25); const cnt = b - a - 1;
    const f = u => `(x ${u < 0 ? "+" : "-"} ${Math.abs(u)})`, d = D3(M(N(cnt)), [cnt + 1, cnt + 2, 2 * cnt, b - a + 3].map(z => M(N(z))));
    return { t: "mc", q: `Số các số nguyên x thoả mãn ${M(`${a === 0 ? "x" : f(a)} \\cdot ${f(b)} < 0`)} là`, a: M(N(cnt)), d, gy: `Tích âm khi hai thừa số trái dấu.`, c: { a, b },
      lg: LG(`Tích hai số âm khi và chỉ khi hai số trái dấu.`, [
        S(`${M(`x - ${Z(a)}`)} và ${M(`x - ${Z(b)}`)} trái dấu; vì ${M(`x - ${Z(a)} > x - ${Z(b)}`)} nên ${M(`x - ${Z(a)} > 0`)} và ${M(`x - ${Z(b)} < 0`)}.`, QT.nhankd, `Thừa số lớn hơn phải dương, thừa số nhỏ hơn phải âm.`, [`${M(`x - ${Z(a)} > 0`)} cho ${M(`x > ${N(a)}`)}.`, `${M(`x - ${Z(b)} < 0`)} cho ${M(`x < ${N(b)}`)}.`]),
        S(`${M(`${N(a)} < x < ${N(b)}`)}: có ${M(`${N(b)} - (${N(a)}) - 1 = ${cnt}`)} số.`, `Số các số nguyên x với ${M("p < x < q")} là ${M("q - p - 1")}.`, `Đếm.`, [`x từ ${M(N(a + 1))} đến ${M(N(b - 1))}.`], `Lỗi hay gặp: lấy cả ${M(N(a))} hoặc ${M(N(b))} (khi đó tích bằng 0).`)],
        `Chọn ${M(N(cnt))}.`) };
  });
  // 117 trò chơi: số lượt thắng
  add(9, "luot-thang", B16, "Giả thiết tạm với điểm cộng – trừ", SGK(B16), r => {
    const a = R(r, 2, 10), b = R(r, 1, 6), n = R(r, 10, 40), w = R(r, 0, n); if (w === 0 || w === n) return null; const T = a * w - b * (n - w);
    return { t: "num", q: `Trong một trò chơi có ${n} lượt, mỗi lượt thắng được ${M("+" + a)} điểm, mỗi lượt thua bị ${M("-" + b)} điểm (không có hoà). Sau ${n} lượt, bạn Phong được ${M(N(T))} điểm. Bạn Phong thắng bao nhiêu lượt?`, a: w,
      gy: `Giả sử Phong thua cả ${n} lượt, rồi xem mỗi lượt đổi từ thua sang thắng tăng bao nhiêu điểm.`, c: { a, b, n, T },
      lg: LG(`Dùng giả thiết tạm: giả sử thua hết.`, [
        S(`Nếu thua cả ${n} lượt: ${M(`${n} \\cdot (-${b}) = ${N(-b * n)}`)} điểm.`, QT.nhankd, `Giả sử tạm.`, lamNhan(n, -b)),
        S(`Chênh lệch: ${M(`${N(T)} - (${N(-b * n)}) = ${T + b * n}`)}; mỗi lượt đổi thua thành thắng tăng ${M(`${a} - (-${b}) = ${a + b}`)}.`, QT.tru, `So với thực tế.`, [...lamTru(T, -b * n), ...lamTru(a, -b)]),
        S(`Số lượt thắng: ${M(`${T + b * n} : ${a + b} = ${w}`)}.`, `Phép chia hết.`, `Chia.`, [`${M(`${T + b * n} : ${a + b} = ${w}`)}.`], `Kiểm tra lại: ${M(`${w} \\cdot ${a} + ${n - w} \\cdot (-${b}) = ${N(T)}`)}.`)],
        `Bạn Phong thắng ${w} lượt.`) };
  });
  // 118 bội chung trong đoạn đối xứng
  add(9, "boi-chung-khoang", B17, "Đếm bội chung của hai số trong một khoảng", SGK(B17), r => {
    const p = R(r, 2, 12), q = R(r, 2, 12); if (p === q || p % q === 0 || q % p === 0) return null; const L = p / gcd(p, q) * q, m = R(r, L + 1, 6 * L); if (m > 400) return null; const k = Math.floor((m - 1) / L), cnt = 2 * k + 1;
    return { t: "num", q: `Có bao nhiêu số nguyên x vừa chia hết cho ${M(N(-p))}, vừa chia hết cho ${q} và thoả mãn ${M(`${N(-m)} < x < ${m}`)}?`, a: cnt, gy: `x là bội chung của ${p} và ${q}, tức là bội của BCNN(${p}, ${q}).`, c: { p, q, m },
      lg: LG(`Bội chung của ${p} và ${q} chính là bội của ${M(`\\text{BCNN}(${p}, ${q}) = ${L}`)}.`, [
        S(`${M(`\\text{BCNN}(${p}, ${q}) = ${L}`)}.`, `BCNN: lấy các thừa số nguyên tố chung và riêng với số mũ lớn nhất.`, `Chia hết cho ${M(N(-p))} cũng là chia hết cho ${p}.`, [`BCNN(${p}, ${q}) = ${L}.`]),
        S(`x ∈ {${M(`0; \\pm ${L}${k >= 2 ? `; \\dots; \\pm ${k * L}` : ""}`)}}: ${M(`2 \\cdot ${k} + 1 = ${cnt}`)} số.`, `0 là bội của mọi số nguyên khác 0; b là bội thì ${M("-b")} cũng là bội.`, `Bội dương nhỏ hơn ${m}: ${Array.from({ length: k }, (_, i) => (i + 1) * L).join("; ")}.`, [`${k} bội dương, ${k} bội âm và số 0.`], `Lỗi hay gặp: quên số 0 hoặc các bội âm.`)],
        `Có ${cnt} số nguyên x.`) };
  });
  // 119 tổng các số có hai chữ số lớn hơn −a
  add(9, "tong-2cs", B14, "Tổng các số nguyên có hai chữ số thoả mãn điều kiện", SGK(B14), r => {
    const a = R(r, 11, 99), le = r() < 0.5; const lo = le ? -a : -a + 1; let s = 0; for (let x = lo; x <= 99; x++) if (Math.abs(x) >= 10) s += x; if (s > 9999) return null;
    return { t: "num", q: `Tính tổng tất cả các số nguyên có hai chữ số và ${le ? "lớn hơn hoặc bằng" : "lớn hơn"} ${M(N(-a))}.`, a: s, gy: `Các số nguyên có hai chữ số gồm từ ${M("-99")} đến ${M("-10")} và từ 10 đến 99; ghép số đối.`, c: { a, le },
      lg: LG(`Các số thoả mãn: từ ${M(N(lo))} đến ${M("-10")} và từ 10 đến 99.`, [
        S(`Ghép ${M(`(${N(lo)}) + ${-lo}`)}, …, ${M("(-10) + 10")}: tổng bằng 0.`, `Hai số đối nhau có tổng bằng 0.`, `Mỗi số âm có hai chữ số ghép với số đối của nó.`, [`Các số từ 10 đến ${-lo} đều có “bạn” âm.`]),
        S(`Còn lại: ${M(`${-lo + 1} + ${-lo + 2} + \\dots + 99 = ${N(s)}`)}.`, `Tổng dãy cách đều = (số đầu + số cuối) · số số hạng : 2.`, `Số số hạng: ${M(`99 - ${-lo + 1} + 1 = ${99 + lo}`)}.`, [`${M(`(${-lo + 1} + 99) \\cdot ${99 + lo} : 2 = ${N(s)}`)}.`], `Lỗi hay gặp: tính cả các số có một chữ số.`)],
        `Tổng bằng ${NT(s)}.`) };
  });
  // 120 a(b − c) − b(a − c)
  add(9, "bt-rut-gon", B15, "Rút gọn biểu thức trước khi thay số", SGK(B15), r => {
    const a = R(r, -60, 60), b = R(r, -60, 60), c = R(r, -30, 30); if (!a || !b || !c || a === b) return null; const v = c * (b - a); if (v < -999 || v > 9999) return null;
    const d = D3(M(N(v)), [c * (a - b), c * (a + b), -c * (a + b), 2 * a * b - c * (a + b)].map(z => M(N(z))));
    return { t: "mc", q: `Giá trị của biểu thức ${M("A = a(b - c) - b(a - c)")} với ${M(`a = ${N(a)},\\ b = ${N(b)},\\ c = ${N(c)}`)} là`, a: M(N(v)), d, gy: `Bỏ ngoặc, rút gọn A trước rồi mới thay số.`, c: { a, b, c },
      lg: LG(`Rút gọn A bằng tính chất phân phối và quy tắc dấu ngoặc.`, [
        S(`${M("A = ab - ac - ab + bc = bc - ac = c(b - a)")}.`, `${QT.pp} ${QT.ngoac}`, `Nhân phân phối rồi bỏ ngoặc.`, [`${M("a(b - c) = ab - ac")}.`, `${M("b(a - c) = ab - bc")}.`, `${M("A = ab - ac - (ab - bc) = ab - ac - ab + bc")}.`, `${M("ab - ab = 0")} nên ${M("A = bc - ac = c(b - a)")}.`]),
        S(`${M(`A = ${Z(c)} \\cdot [${N(b)} - ${Z(a)}] = ${Z(c)} \\cdot ${Z(b - a)} = ${N(v)}`)}.`, ctNhan(c, b - a), `Thay số.`, [...lamTru(b, a), ...lamNhan(c, b - a)])],
        `Chọn ${M(N(v))}.`) };
  });
  /* ======================= CẢNH GIỚI 10 – VẬN DỤNG CAO (1) ======================= */
  // 121 ếch nhảy: vị trí sau lần nhảy thứ n
  const figEch = phai => figTruc(-3, 4, [{ v: 0, ten: "O" }], [1, 2, 3, 4, 5].map(k => { const pos = j => { let p = 0; for (let i = 1; i <= j; i++) p += (i % 2 ? 1 : -1) * i * (phai ? 1 : -1); return p; }; return { a: pos(k - 1), b: pos(k), nhan: String(k) }; }), { buoc: 1 });
  add(10, "ech-vi-tri", B14, "Quy luật trên trục số: vị trí sau n lần nhảy", AP(1, "Bài 5a"), r => {
    const n = R(r, 20, 1998), phai = r() < 0.6, base = n % 2 ? (n + 1) / 2 : -n / 2, v = phai ? base : -base;
    return { t: "num", q: `Một chú ếch máy đặt ở điểm 0 trên trục số. Lần nhảy thứ k dài k đơn vị; các lần nhảy thứ lẻ sang ${phai ? "phải" : "trái"}, các lần nhảy thứ chẵn sang ${phai ? "trái" : "phải"} (hình bên vẽ 5 lần nhảy đầu, số trên mũi tên là thứ tự lần nhảy). Sau lần nhảy thứ ${n}, ếch đứng ở điểm nào?`, a: v,
      gy: `Ghép hai lần nhảy liên tiếp (lần lẻ và lần chẵn ngay sau) thành một cặp.`, c: { n, phai },
      fig: phai ? figEch(true) : figTruc(-4, 3, [{ v: 0, ten: "O" }], [1, 2, 3, 4, 5].map(k => { const pos = j => { let p = 0; for (let i = 1; i <= j; i++) p -= (i % 2 ? 1 : -1) * i; return p; }; return { a: pos(k - 1), b: pos(k), nhan: String(k) }; }), { buoc: 1 }),
      lg: LG(`Vị trí sau n lần nhảy là ${M(phai ? "1 - 2 + 3 - 4 + \\dots" : "-1 + 2 - 3 + 4 - \\dots")} (n số hạng).`, [
        S(`Vị trí ${M(`= ${phai ? `1 - 2 + 3 - \\dots ${n % 2 ? `+ ${n}` : `- ${n}`}` : `-1 + 2 - 3 + \\dots ${n % 2 ? `- ${n}` : `+ ${n}`}`}`)}.`, `Sang phải: cộng; sang trái: trừ.`, `Lần nhảy thứ k ứng với số hạng ${M(phai ? "\\pm k" : "\\mp k")}.`, [`Lần lẻ: ${phai ? "cộng" : "trừ"}; lần chẵn: ${phai ? "trừ" : "cộng"}.`]),
        S(n % 2 ? `${(n - 1) / 2} cặp, mỗi cặp ${M(phai ? "-1" : "+1")}, rồi lần cuối ${M((phai ? "+" : "-") + n)}.` : `${n / 2} cặp, mỗi cặp ${M(phai ? "-1" : "+1")}.`, `Tính chất kết hợp: ${M(phai ? "(2k - 1) - 2k = -1" : "-(2k - 1) + 2k = 1")}.`, `Ghép (lần 1, lần 2), (lần 3, lần 4), …`, [n % 2 ? `Từ lần 1 đến lần ${n - 1}: ${(n - 1) / 2} cặp.` : `Từ lần 1 đến lần ${n}: ${n / 2} cặp.`]),
        S(`Vị trí: ${M(n % 2 ? `${(n - 1) / 2} \\cdot (${phai ? -1 : 1}) ${phai ? "+" : "-"} ${n} = ${N(v)}` : `${n / 2} \\cdot (${phai ? -1 : 1}) = ${N(v)}`)}.`, `Nhân rồi cộng số nguyên.`, `Tính.`, [`Kết quả ${M(N(v))}.`], `Kiểm tra lại với hình: sau 5 lần ếch ở ${M(phai ? "3" : "-3")}; công thức cho ${M(`2 \\cdot (${phai ? -1 : 1}) ${phai ? "+" : "-"} 5 = ${phai ? 3 : -3}`)}.`)],
        `Ếch đứng ở điểm ${M(N(v))}.`) };
  });
  // 122 ếch: lần đầu đứng ở điểm m
  add(10, "ech-lan-dau", B14, "Quy luật trên trục số: lần đầu đến một điểm", AP(1, "Bài 5a"), r => {
    const m = R(r, 5, 999) * P(r, [-1, 1]), n = m > 0 ? 2 * m - 1 : -2 * m;
    return { t: "num", q: `Một chú ếch máy đặt ở điểm 0 trên trục số. Lần nhảy thứ k dài k đơn vị; các lần nhảy thứ lẻ sang phải, các lần nhảy thứ chẵn sang trái (hình bên). Sau lần nhảy thứ mấy thì ếch lần đầu tiên đứng ở điểm ${M(N(m))}?`, a: n,
      gy: `Sau lần nhảy thứ lẻ ${M("2k - 1")} ếch ở điểm k; sau lần nhảy thứ chẵn ${M("2k")} ếch ở điểm ${M("-k")}.`, c: { m }, fig: figEch(true),
      lg: LG(`Tìm công thức vị trí sau mỗi lần nhảy, rồi giải ngược.`, [
        S(`Sau lần ${M("2k")}: ${M("(1 - 2) + \\dots + (2k - 1 - 2k) = -k")}; sau lần ${M("2k + 1")}: ${M("-k + (2k + 1) = k + 1")}.`, `Ghép cặp hai số hạng liên tiếp; mỗi cặp ${M("(2j - 1) - 2j = -1")}.`, `Viết vị trí thành tổng xen kẽ dấu.`, [`Sau các lần chẵn ếch ở các điểm âm ${M("-1; -2; -3; \\dots")}.`, `Sau các lần lẻ ếch ở các điểm dương ${M("1; 2; 3; \\dots")}.`, `Mỗi điểm chỉ được đứng đúng một lần (các vị trí đều khác nhau).`]),
        S(m > 0 ? `${M(`m = ${m} > 0`)}: lần lẻ ${M("2k + 1")} với ${M(`k + 1 = ${m}`)}, tức lần ${M(`2 \\cdot ${m} - 1 = ${n}`)}.` : `${M(`m = ${N(m)} < 0`)}: lần chẵn ${M("2k")} với ${M(`k = ${-m}`)}, tức lần ${M(`2 \\cdot ${-m} = ${n}`)}.`, `Giải ngược công thức vị trí.`, `Chọn trường hợp theo dấu của ${M(N(m))}.`, [m > 0 ? `Điểm dương ${m} đạt được sau lần thứ ${M(`2 \\cdot ${m} - 1`)}.` : `Điểm âm ${M(N(m))} đạt được sau lần thứ ${M(`2 \\cdot ${-m}`)}.`], `Kiểm tra lại: ${m > 0 ? `sau lần 3 ếch ở 2 = ${M("(3+1):2")}` : `sau lần 4 ếch ở ${M("-2 = -4 : 2")}`}.`)],
        `Sau lần nhảy thứ ${n}.`) };
  });
  // 123 điểm hẹn – tổng quãng đường nhỏ nhất
  add(10, "diem-hen", B14, "Điểm hẹn có tổng quãng đường nhỏ nhất", AP(5, "Bài 5a"), r => {
    const s = new Set(); while (s.size < 5) s.add(R(r, -12, 12)); const x = [...s].sort((p, q) => p - q); const u = P(r, [100, 50]); const tot = (x[4] - x[0]) + (x[3] - x[1]); if (tot * u > 9999 || x[0] >= 0 || x[4] <= 0) return null;
    const nm = ["An", "Bình", "Chi", "Dũng", "Hà"], sh = SH(r, [0, 1, 2, 3, 4]);
    return { t: "num", q: `Năm bạn ${nm.join(", ")} ở dọc một con đường thẳng. Coi con đường là trục số, gốc 0 là cổng trường, mỗi đơn vị dài ${u} m; nhà năm bạn lần lượt ở các điểm ${sh.map(i => M(N(x[i]))).join("; ")} (hình bên). Năm bạn chọn một điểm hẹn trên đường sao cho tổng quãng đường cả năm bạn đi từ nhà đến điểm hẹn là nhỏ nhất. Tổng quãng đường nhỏ nhất đó là bao nhiêu mét?`, a: tot * u,
      gy: `Ghép nhà xa nhất bên trái với nhà xa nhất bên phải thành một cặp.`, c: { x, u },
      fig: figTruc(x[0] - 1, x[4] + 1, sh.map(i => ({ v: x[i], ten: nm[sh.indexOf(i)][0] })).concat([{ v: 0, ten: "", mau: "#fff" }]), [], { buoc: 1 }),
      lg: LG(`Với hai nhà ở hai điểm p < q, mọi điểm hẹn M nằm giữa p và q cho tổng hai quãng đường bằng ${M("q - p")} (nhỏ nhất); M nằm ngoài thì lớn hơn.`, [
        S(`Sắp xếp: ${x.map(v => M(N(v))).join(" < ")}.`, QT.sosanh, `Xếp các nhà từ trái sang phải.`, [`Nhà ngoài cùng: ${M(N(x[0]))} và ${M(N(x[4]))}; tiếp theo: ${M(N(x[1]))} và ${M(N(x[3]))}; ở giữa: ${M(N(x[2]))}.`]),
        S(`Cặp ngoài: ít nhất ${M(`${N(x[4])} - (${N(x[0])}) = ${x[4] - x[0]}`)}; cặp trong: ít nhất ${M(`${N(x[3])} - (${N(x[1])}) = ${x[3] - x[1]}`)}; nhà giữa: ít nhất 0.`, `Khoảng cách giữa hai điểm a < b trên trục số là ${M("b - a")}; điểm M nằm giữa a và b thì ${M("Ma + Mb = b - a")}.`, `Đánh giá từng cặp.`, [...lamTru(x[4], x[0]), ...lamTru(x[3], x[1])]),
        S(`Chọn điểm hẹn tại ${M(N(x[2]))} thì đạt cả ba mức nhỏ nhất: tổng ${M(`${x[4] - x[0]} + ${x[3] - x[1]} = ${tot}`)} đơn vị ${M(`= ${tot} \\cdot ${u} = ${tot * u}`)} m.`, `Điểm ${M(N(x[2]))} nằm giữa cả hai cặp và trùng nhà giữa.`, `Cộng và đổi đơn vị.`, [`${M(`${tot} \\cdot ${u} = ${tot * u}`)}.`], `Lỗi hay gặp: chọn điểm hẹn ở cổng trường (điểm 0) hoặc ở trung bình cộng.`)],
        `Tổng quãng đường nhỏ nhất là ${NT(tot * u)} m (điểm hẹn ở ${M(N(x[2]))}).`) };
  });
  // 124 tổng theo nhóm bốn
  add(10, "nhom-bon", B14, "Tính tổng dãy có quy luật dấu theo nhóm bốn", SGK(B14), r => {
    const Nn = R(r, 40, 900), sgn = k => (k % 4 === 1 || k % 4 === 2) ? 1 : -1; let s = 0; for (let k = 1; k <= Nn; k++) s += sgn(k) * k; if (Math.abs(s) > 999) return null;
    const m = Math.floor(Nn / 4), du = Nn % 4, tail = Array.from({ length: du }, (_, i) => 4 * m + 1 + i), ts = tail.reduce((a, k) => a + sgn(k) * k, 0);
    return { t: "num", q: `Tính ${M(`S = 1 + 2 - 3 - 4 + 5 + 6 - 7 - 8 + \\dots ${sgn(Nn) > 0 ? "+" : "-"} ${Nn}`)} (dấu lặp lại theo chu kì “+, +, −, −”).`, a: s,
      gy: `Ghép bốn số hạng liên tiếp: ${M("(1 + 2 - 3 - 4) = -4")}.`, c: { Nn },
      lg: LG(`Mỗi nhóm bốn số ${M("(4k + 1) + (4k + 2) - (4k + 3) - (4k + 4) = -4")}.`, [
        S(`${M(`${Nn} = 4 \\cdot ${m} + ${du}`)}: ${m} nhóm đủ bốn số${du ? `, còn ${du} số hạng cuối` : ""}.`, `Phép chia có dư.`, `Chia ${Nn} cho 4.`, [`${M(`${Nn} : 4`)} được ${m} dư ${du}.`]),
        S(`${m} nhóm: ${M(`${m} \\cdot (-4) = ${N(-4 * m)}`)}.`, `Tính chất kết hợp; ${QT.nhankd}`, `Mỗi nhóm bằng ${M("-4")}.`, [`Nhóm đầu: ${M("1 + 2 - 3 - 4 = -4")}; nhóm thứ hai: ${M("5 + 6 - 7 - 8 = -4")}.`]),
        S(`${du ? `Phần dư: ${M(tail.map(k => (sgn(k) > 0 ? "+" : "-") + k).join(" ").replace(/^\+/, "") + " = " + N(ts))}; ` : ""}${M(`S = ${N(-4 * m)}${du ? ` + ${Z(ts)}` : ""} = ${N(s)}`)}.`, `Cộng số nguyên.`, `Cộng các phần.`, du ? lamCong(-4 * m, ts) : [`Không có phần dư.`], `Lỗi hay gặp: quên các số hạng dư ở cuối dãy.`)],
        `${M(`S = ${N(s)}`)}.`) };
  });
  // 125 x + (x + 1) + … + b = c
  add(10, "tong-tu-x", B14, "Tìm số hạng đầu của dãy số nguyên liên tiếp biết tổng", SGK(B14), r => {
    const b = R(r, 10, 60), x = -R(r, 1, b + 3); const c = sumR(x, b); if (x >= 0 || c < 0) return null;
    return { t: "num", q: `Tìm số nguyên âm x, biết ${M(`x + (x + 1) + (x + 2) + \\dots + ${b - 1} + ${b} = ${c}`)}.`, a: x, gy: `Các số từ x đến ${M(N(-x))} triệt tiêu từng cặp; còn lại các số dương “thừa ra”.`, c: { b, c },
      lg: LG(`Vì x âm, dãy chứa các cặp số đối nhau ${M("x")} và ${M("-x")}, …, có tổng 0.`, [
        S(`Tổng = ${c === 0 ? "0, nên không còn số dương nào thừa ra" : `${M(`(-x + 1) + (-x + 2) + \\dots + ${b}`)}`}.`, `Hai số đối nhau có tổng bằng 0; tổng các số từ x đến ${M("-x")} bằng 0.`, `Ghép x với ${M("-x")}, ${M("x + 1")} với ${M("-x - 1")}, …`, [`Các số ${M("x; \\dots; -x")} có tổng 0.`, c === 0 ? `Tổng bằng 0 nghĩa là ${M(`-x = ${b}`)}.` : `Còn lại các số từ ${M("-x + 1")} đến ${b}.`]),
        c === 0 ? S(`${M(`x = ${N(-b)}`)}.`, `Số đối.`, `Suy ra x.`, [`${M(`-x = ${b}`)} nên ${M(`x = ${N(-b)}`)}.`])
          : S(`${M(`${-x + 1} + \\dots + ${b} = ${c}`)} nên ${M(`-x + 1 = ${-x + 1}`)}, ${M(`x = ${N(x)}`)}.`, `Tổng các số tự nhiên liên tiếp kết thúc ở ${b}: thử từ ${b} lùi dần.`, `Cộng lùi từ ${b}: ${b}, ${b} + ${b - 1}, … cho tới khi được ${c}.`, [`Cộng dần ${b} + ${b - 1} + … + ${-x + 1} = ${c}.`, `Số đầu là ${-x + 1} nên ${M(`-x = ${-x}`)}.`], `Kiểm tra lại: dùng công thức ${M(`(${-x + 1} + ${b}) \\cdot ${b + x} : 2 = ${c}`)}.`)],
        `${M(`x = ${N(x)}`)}.`) };
  });
  // 126 3n + a chia hết cho 2n + b
  add(10, "chia-het-3n2n", B17, "Tìm n để 3n + a chia hết cho 2n + b", SGK(B17), r => {
    const b = P(r, [-9, -7, -5, -3, -1, 1, 3, 5, 7, 9]), a = R(r, -12, 12), D = 2 * a - 3 * b; if (!D || divs(D).length < 2) return null; const cnt = 2 * divs(D).length;
    const f = (k, u) => `${k}n ${u < 0 ? "-" : "+"} ${Math.abs(u)}`;
    return { t: "num", q: `Có bao nhiêu số nguyên n để ${M(a === 0 ? "3n" : f(3, a))} chia hết cho ${M(f(2, b))}?`, a: cnt, gy: `Nhân ${M(a === 0 ? "3n" : f(3, a))} với 2 rồi trừ đi ${M("3 \\cdot (" + f(2, b) + ")")}.`, c: { a, b },
      lg: LG(`Khử n: ${M(`2(3n ${a < 0 ? "-" : "+"} ${Math.abs(a)}) - 3(${f(2, b)}) = ${N(D)}`)}.`, [
        S(`Nếu ${M(`(3n ${a < 0 ? "-" : "+"} ${Math.abs(a)}) \\vdots (${f(2, b)})`)} thì ${M(`${N(D)} \\vdots (${f(2, b)})`)}.`, `Tính chất chia hết: nếu ${M("A \\vdots m")} và ${M("B \\vdots m")} thì ${M("(kA - hB) \\vdots m")}.`, `${M(`2(3n ${a < 0 ? "-" : "+"} ${Math.abs(a)}) = 6n ${2 * a < 0 ? "-" : "+"} ${Math.abs(2 * a)}`)}, ${M(`3(${f(2, b)}) = 6n ${3 * b < 0 ? "-" : "+"} ${Math.abs(3 * b)}`)}.`, [`Hiệu: ${M(`${N(2 * a)} - ${Z(3 * b)} = ${N(D)}`)}.`]),
        S(`Ngược lại, vì ${M(f(2, b))} là số lẻ nên nếu nó là ước của ${M(N(D))} thì ${M(`3n ${a < 0 ? "-" : "+"} ${Math.abs(a)}`)} chia hết cho nó.`, `Số lẻ m: nếu ${M("2A \\vdots m")} thì ${M("A \\vdots m")} (vì 2 và m nguyên tố cùng nhau).`, `${M(`2(3n ${a < 0 ? "-" : "+"} ${Math.abs(a)}) = 3(${f(2, b)}) + ${Z(D)}`)} chia hết cho ${M(f(2, b))}.`, [`b = ${b} lẻ nên ${M(f(2, b))} luôn lẻ.`]),
        S(`${M(f(2, b))} nhận ${cnt} giá trị (mọi ước của ${M(N(D))}), mỗi giá trị cho một n nguyên.`, QT.uoc, `Ước của ${M(N(D))}: ${M(`\\pm ${divs(D).join(", \\pm ")}`)} (đều lẻ).`, [`Với ước d: ${M(`n = (d ${b < 0 ? "+" : "-"} ${Math.abs(b)}) : 2`)} là số nguyên vì d lẻ.`, `Có ${cnt} giá trị của n.`], `Lỗi hay gặp: quên các ước âm.`)],
        `Có ${cnt} số nguyên n.`) };
  });
  // 127 xy + qx + py = r
  add(10, "phan-tich-xy", B17, "Tìm cặp số nguyên bằng cách đưa về tích", SGK(B17), r => {
    const p = R(r, -5, 5), q = R(r, -5, 5); if (!p || !q) return null; const Mv = P(r, [6, 8, 10, 12, 14, 15, 18, 20, -6, -8, -10, -12, -15, -18, -20, 7, -7, 9, -9]), rr = Mv - p * q; const cnt = 2 * divs(Mv).length;
    const tx = `xy ${q < 0 ? "-" : "+"} ${Math.abs(q) === 1 ? "" : Math.abs(q)}x ${p < 0 ? "-" : "+"} ${Math.abs(p) === 1 ? "" : Math.abs(p)}y = ${N(rr)}`;
    return { t: "num", q: `Có bao nhiêu cặp số nguyên ${M("(x; y)")} thoả mãn ${M(tx)}?`, a: cnt, gy: `Thêm ${M(N(p * q))} vào hai vế để vế trái thành ${M(`(x ${p < 0 ? "-" : "+"} ${Math.abs(p)})(y ${q < 0 ? "-" : "+"} ${Math.abs(q)})`)}.`, c: { p, q, rr },
      lg: LG(`Đưa vế trái về tích hai thừa số.`, [
        S(`${M(`(x ${p < 0 ? "-" : "+"} ${Math.abs(p)}) \\cdot (y ${q < 0 ? "-" : "+"} ${Math.abs(q)}) = xy ${q < 0 ? "-" : "+"} ${Math.abs(q)}x ${p < 0 ? "-" : "+"} ${Math.abs(p)}y ${p * q < 0 ? "-" : "+"} ${Math.abs(p * q)}`)}.`, QT.pp, `Nhân phân phối để kiểm tra.`, [`Vậy phương trình thành ${M(`(x ${p < 0 ? "-" : "+"} ${Math.abs(p)})(y ${q < 0 ? "-" : "+"} ${Math.abs(q)}) = ${N(rr)} + ${Z(p * q)} = ${N(Mv)}`)}.`]),
        S(`Mỗi ước d của ${M(N(Mv))} cho đúng một cặp: ${M(`x ${p < 0 ? "-" : "+"} ${Math.abs(p)} = d`)}, ${M(`y ${q < 0 ? "-" : "+"} ${Math.abs(q)} = ${N(Mv)} : d`)}.`, QT.uoc, `Đếm ước nguyên của ${M(N(Mv))}.`, [`Ước dương: ${divs(Mv).join("; ")} (${divs(Mv).length} ước).`, `Kể cả ước âm: ${cnt} ước, nên có ${cnt} cặp.`], `Lỗi hay gặp: chỉ xét ước dương.`)],
        `Có ${cnt} cặp.`) };
  });
  // 128 tích ba thừa số âm
  add(10, "tich-am-3", B16, "Đếm x để tích ba thừa số âm", SGK(B16), r => {
    const a = R(r, 2, 15), b = R(r, a + 2, 25), c = R(r, b + 2, 40); const cnt = (a - 1) + (c - b - 1);
    return { t: "num", q: `Có bao nhiêu số nguyên dương x thoả mãn ${M(`(x - ${a}) \\cdot (x - ${b}) \\cdot (x - ${c}) < 0`)}?`, a: cnt, gy: `Xét dấu từng thừa số khi x nằm trong từng khoảng ${M(`x < ${a}`)}, ${M(`${a} < x < ${b}`)}, …`, c: { a, b, c },
      lg: LG(`Tích âm khi có một hoặc ba thừa số âm (không có thừa số 0).`, [
        S(`${M(`x < ${a}`)}: cả ba thừa số âm, tích âm.`, QT.daunhieu, `Đếm số thừa số âm.`, [`${M(`x - ${a} < 0`)}, ${M(`x - ${b} < 0`)}, ${M(`x - ${c} < 0`)}: 3 thừa số âm.`, `x dương: ${M(`x = 1; \\dots; ${a - 1}`)}: ${a - 1} số.`]),
        S(`${M(`${a} < x < ${b}`)}: hai thừa số âm, tích dương (loại). ${M(`${b} < x < ${c}`)}: một thừa số âm, tích âm.`, QT.daunhieu, `Xét các khoảng còn lại.`, [`Với ${M(`${b} < x < ${c}`)}: ${c - b - 1} số.`, `${M(`x > ${c}`)}: không thừa số nào âm, tích dương (loại).`, `${M(`x = ${a}, ${b}, ${c}`)}: tích bằng 0 (loại).`]),
        S(`Tổng: ${M(`${a - 1} + ${c - b - 1} = ${cnt}`)}.`, `Cộng số tự nhiên.`, `Cộng hai nhóm.`, [`${cnt} số.`])],
        `Có ${cnt} số nguyên dương x.`) };
  });
  // 129 biết ba tổng đôi một
  add(10, "ba-tong", B14, "Tìm ba số biết tổng từng cặp", SGK(B14), r => {
    const a = R(r, -20, 20), b = R(r, -20, 20), c = R(r, -20, 20); if (!a || !b || !c || new Set([a, b, c]).size < 3) return null; const p = a + b, q = b + c, s = c + a, v = a * b * c; if (Math.abs(v) > 9999) return null;
    const d = D3(M(N(v)), [-v, (a + b + c) * 2, a * b + c, (p * q * s)].filter(z => Math.abs(z) < 1e6).map(z => M(N(z))));
    return { t: "mc", q: `Ba số nguyên a, b, c thoả mãn ${M(`a + b = ${N(p)}`)}, ${M(`b + c = ${N(q)}`)}, ${M(`c + a = ${N(s)}`)}. Giá trị của ${M("a \\cdot b \\cdot c")} là`, a: M(N(v)), d, gy: `Cộng ba đẳng thức để được ${M("2(a + b + c)")}.`, c: { p, q, s },
      lg: LG(`Tìm ${M("a + b + c")} trước, rồi trừ đi từng tổng cặp.`, [
        S(`${M(`2(a + b + c) = ${N(p)} + ${Z(q)} + ${Z(s)} = ${N(p + q + s)}`)}, nên ${M(`a + b + c = ${N((p + q + s) / 2)}`)}.`, `Cộng vế với vế; mỗi số a, b, c xuất hiện hai lần. ${QT.chia}`, `Cộng ba đẳng thức rồi chia 2.`, [`${M(`${N(p)} + ${Z(q)} + ${Z(s)} = ${N(p + q + s)}`)}.`, `${M(`${N(p + q + s)} : 2 = ${N((p + q + s) / 2)}`)}.`]),
        S(`${M(`c = ${N((p + q + s) / 2)} - ${Z(p)} = ${N(c)}`)}; ${M(`a = ${N((p + q + s) / 2)} - ${Z(q)} = ${N(a)}`)}; ${M(`b = ${N((p + q + s) / 2)} - ${Z(s)} = ${N(b)}`)}.`, QT.tru, `Lấy tổng ba số trừ tổng hai số.`, [...lamTru((p + q + s) / 2, p), ...lamTru((p + q + s) / 2, q), ...lamTru((p + q + s) / 2, s)]),
        S(`${M(`a \\cdot b \\cdot c = ${Z(a)} \\cdot ${Z(b)} \\cdot ${Z(c)} = ${N(v)}`)}.`, QT.daunhieu, `Nhân.`, [...lamNhan(a, b), ...lamNhan(a * b, c)])],
        `Chọn ${M(N(v))}.`) };
  });
  // 130 ma phương 3×3
  add(10, "ma-phuong", B14, "Hoàn thành ma phương với số nguyên", SGK(B14), r => {
    const k = R(r, -6, 6), base = [[2, 7, 6], [9, 5, 1], [4, 3, 8]].map(row => row.map(x => x - 5 + k)); let g = base;
    const rot = m => m[0].map((_, j) => m.map(row => row[j]).reverse()); for (let i = R(r, 0, 3); i > 0; i--) g = rot(g); if (r() < 0.5) g = g.map(row => row.slice().reverse());
    const show = new Set(["0,0", "0,1", "0,2", "1,1"]), hidden = []; for (let i = 0; i < 3; i++) for (let j = 0; j < 3; j++) if (!show.has(i + "," + j)) hidden.push([i, j]);
    const [h1, h2] = SH(r, hidden).slice(0, 2), lab = (i, j) => i === h1[0] && j === h1[1] ? "(1)" : i === h2[0] && j === h2[1] ? "(2)" : show.has(i + "," + j) ? String(g[i][j]) : "";
    const cell = 46; let body = ""; for (let i = 0; i < 3; i++) for (let j = 0; j < 3; j++) { const t = lab(i, j); body += `<rect x="${4 + j * cell}" y="${4 + i * cell}" width="${cell}" height="${cell}" fill="${t.startsWith("(") ? CY : "#fff"}" fill-opacity="${t.startsWith("(") ? 0.35 : 1}" stroke="${NV}" stroke-width="1.6"/><text x="${4 + j * cell + cell / 2}" y="${4 + i * cell + cell / 2 + 5}" text-anchor="middle" fill="${NV}" font-size="15">${t.replace(/-(\d)/, "−$1")}</text>`; }
    const v1 = g[h1[0]][h1[1]], v2 = g[h2[0]][h2[1]], Ssum = 3 * k;
    const ex = uniq("", [-v1, -v2, v1 + 1, v2 - 1, Ssum].map(x => M(N(x)))).filter(z => z !== M(N(v1)) && z !== M(N(v2))).slice(0, 3);
    const top = g[0];
    return { t: "fill", q: `Điền các số nguyên vào bảng 3 × 3 ở hình bên sao cho tổng các số trên mỗi hàng, mỗi cột và mỗi đường chéo đều bằng nhau. Khi đó ô (1) là [[1]] và ô (2) là [[2]].`, slots: [M(N(v1)), M(N(v2))], extra: ex,
      gy: `Tổng chung chính là tổng hàng trên cùng; dùng hai đường chéo đi qua ô giữa trước.`, c: { top, mid: g[1][1], h1, h2 }, fig: SV(3 * cell + 8, 3 * cell + 8, body),
      lg: LG(`Hàng trên cùng đã đủ ba số nên biết tổng chung; ô giữa cùng hai đầu hàng trên cho hai ô góc dưới qua hai đường chéo, rồi suy ra các ô còn lại.`, [
        S(`Tổng chung: ${M(`${TC(top)} = ${N(Ssum)}`)}.`, `Cộng các số nguyên.`, `Cộng hàng trên.`, [`${M(`${TC(top)} = ${N(Ssum)}`)}.`]),
        S(`Hai góc dưới: ${M(`${N(Ssum)} - ${Z(top[0])} - ${Z(g[1][1])} = ${N(g[2][2])}`)} và ${M(`${N(Ssum)} - ${Z(top[2])} - ${Z(g[1][1])} = ${N(g[2][0])}`)}.`, QT.tru, `Dùng hai đường chéo qua ô giữa ${M(N(g[1][1]))}.`, [`Đường chéo chứa ${M(N(top[0]))}: ô góc đối diện là ${M(N(g[2][2]))}.`, `Đường chéo chứa ${M(N(top[2]))}: ô góc đối diện là ${M(N(g[2][0]))}.`]),
        S(`Các ô còn lại: giữa trái ${M(N(g[1][0]))}, giữa phải ${M(N(g[1][2]))}, giữa dưới ${M(N(g[2][1]))}.`, QT.tru, `Dùng cột trái, cột phải và cột giữa.`, [`Cột trái: ${M(`${N(Ssum)} - ${Z(top[0])} - ${Z(g[2][0])} = ${N(g[1][0])}`)}.`, `Cột phải: ${M(`${N(Ssum)} - ${Z(top[2])} - ${Z(g[2][2])} = ${N(g[1][2])}`)}.`, `Cột giữa: ${M(`${N(Ssum)} - ${Z(top[1])} - ${Z(g[1][1])} = ${N(g[2][1])}`)}.`], `Kiểm tra lại: hàng dưới ${M(`${TC(g[2])} = ${N(Ssum)}`)}.`)],
        `Ô (1): ${M(N(v1))}; ô (2): ${M(N(v2))}.`) };
  });
  // 131 suy luận từ “ba số bất kì”
  add(10, "ba-so-bat-ki", B16, "Suy luận về dấu từ tính chất của ba số bất kì", SGK(B16), r => {
    const n = R(r, 5, 2030), ty = R(r, 0, 2);
    const st = ty === 0 ? `tích của ba số bất kì trong chúng là một số âm` : ty === 1 ? `tích của ba số bất kì trong chúng là một số dương` : `tổng của ba số bất kì trong chúng là một số âm`;
    const hoi = ty === 2 ? `tổng của ${n} số đó` : `tích của ${n} số đó`, kq = ty === 0 ? (n % 2 ? "âm" : "dương") : ty === 1 ? "dương" : "âm";
    const opts = [`${hoi[0].toUpperCase() + hoi.slice(1)} là số dương`, `${hoi[0].toUpperCase() + hoi.slice(1)} là số âm`, `${hoi[0].toUpperCase() + hoi.slice(1)} bằng 0`, `Không xác định được dấu của ${hoi}`], A = kq === "dương" ? opts[0] : opts[1];
    return { t: "mc", q: `Cho ${NT(n)} số nguyên, trong đó ${st}. Khẳng định nào đúng?`, a: A, d: opts.filter(o => o !== A), gy: ty === 2 ? `Mỗi số có mặt trong bao nhiêu bộ ba? Cộng tất cả các tổng bộ ba.` : `Thử giả sử có một số ${ty === 0 ? "không âm" : "âm"} rồi tìm mâu thuẫn.`, c: { n, ty },
      lg: LG(ty === 2 ? `Cộng tất cả các tổng của các bộ ba: mỗi số được cộng cùng một số lần.` : `Chứng minh mọi số đều ${ty === 0 ? "âm" : "dương"}, rồi xét dấu của tích.`, ty === 2 ? [
        S(`Mỗi số có mặt trong cùng một số bộ ba (gọi là m bộ, ${M("m > 0")}).`, `Mỗi bộ ba gồm số đó và hai số khác bất kì.`, `Đếm theo từng số.`, [`Cộng tổng của tất cả các bộ ba được ${M("m \\cdot (\\text{tổng } " + n + " \\text{ số})")}.`]),
        S(`Tổng của các bộ ba đều âm nên ${M("m \\cdot T < 0")}, mà ${M("m > 0")} nên ${M("T < 0")}.`, `Tổng các số âm là số âm; tích của một số dương với T âm khi và chỉ khi T âm.`, `Kết luận dấu của T.`, [`Tổng của ${NT(n)} số là số âm.`], `Lỗi hay gặp: nghĩ rằng mọi số đều phải âm (không cần như vậy).`)] : [
        S(ty === 0 ? `Không có số 0. Nếu có ít nhất hai số dương thì lấy hai số dương với một số bất kì khác: tích âm buộc mọi số còn lại âm; khi đó lấy một số dương với hai số âm được tích dương (vô lí).` : `Không có số 0. Nếu có số âm: lấy nó với hai số dương (nếu có) thì tích âm – vô lí; nếu có ít nhất ba số âm thì tích ba số âm là số âm – vô lí; nếu có đúng một hoặc hai số âm thì vẫn còn ít nhất ba số dương, lấy một số âm và hai số dương – vô lí.`,
          QT.daunhieu, `Giả sử ngược lại rồi tìm mâu thuẫn.`, ty === 0 ? [`Nếu có đúng một số dương: lấy nó cùng hai số âm, tích dương – vô lí.`, `Vậy cả ${NT(n)} số đều âm.`] : [`Vậy cả ${NT(n)} số đều dương.`]),
        S(ty === 0 ? `Tích của ${NT(n)} số âm mang dấu “${n % 2 ? "−" : "+"}” (vì ${NT(n)} là số ${n % 2 ? "lẻ" : "chẵn"}).` : `Tích của các số dương là số dương.`, QT.daunhieu, `Đếm số thừa số âm.`, [`Tích là số ${kq}.`])],
        `Chọn “${A}”.`) };
  });
  // 132 bài thi có câu bỏ trống
  add(10, "thi-3-loai", B16, "Bài toán điểm thi có ba loại câu", SGK(B16), r => {
    const n = P(r, [20, 25, 30, 40, 50]), a = P(r, [4, 5, 10]), b = P(r, [1, 2]), k = R(r, 2, 4), z = R(r, 1, 6), y = k * z, x = n - y - z; if (x < 1) return null; const T = a * x - b * y;
    let sols = 0; for (let zz = 0; zz <= n; zz++) { const yy = k * zz, xx = n - yy - zz; if (xx >= 0 && a * xx - b * yy === T) sols++; } if (sols !== 1) return null;
    return { t: "num", q: `Bài thi có ${n} câu: mỗi câu đúng được ${M("+" + a)} điểm, mỗi câu sai bị ${M("-" + b)} điểm, câu bỏ trống được 0 điểm. Bạn Khánh làm được ${M(N(T))} điểm và số câu sai gấp ${k} lần số câu bỏ trống. Bạn Khánh làm đúng bao nhiêu câu?`, a: x,
      gy: `Gọi số câu bỏ trống là z: sai ${M(k + "z")}, đúng ${M(`${n} - ${k + 1}z`)}.`, c: { n, a, b, k, T },
      lg: LG(`Biểu diễn mọi loại câu qua số câu bỏ trống z.`, [
        S(`Đúng: ${M(`${n} - ${k + 1}z`)}; sai: ${M(k + "z")}; điểm: ${M(`${a}(${n} - ${k + 1}z) - ${b} \\cdot ${k}z = ${N(T)}`)}.`, `Tổng số câu = đúng + sai + bỏ trống; điểm = ${a} · đúng + ${M(`(-${b})`)} · sai.`, `Lập đẳng thức.`, [`Số câu sai ${M(k + "z")} nên đúng là ${M(`${n} - ${k}z - z`)}.`]),
        S(`${M(`${a * n} - ${a * (k + 1) + b * k}z = ${N(T)}`)}, nên ${M(`${a * (k + 1) + b * k}z = ${a * n - T}`)}, ${M(`z = ${z}`)}.`, `${QT.pp} Số trừ = số bị trừ − hiệu.`, `Nhân phân phối, gom các số hạng chứa z.`, [`${M(`${a}(${n} - ${k + 1}z) = ${a * n} - ${a * (k + 1)}z`)}.`, `${M(`${a * (k + 1)}z + ${b * k}z = ${a * (k + 1) + b * k}z`)}.`, `${M(`${a * n} - ${Z(T)} = ${a * n - T}`)}; ${M(`${a * n - T} : ${a * (k + 1) + b * k} = ${z}`)}.`]),
        S(`Số câu đúng: ${M(`${n} - ${k + 1} \\cdot ${z} = ${x}`)}.`, `Thay z.`, `Tính.`, [`Sai ${y} câu, bỏ trống ${z} câu.`], `Kiểm tra lại: ${M(`${x} \\cdot ${a} + ${y} \\cdot (-${b}) = ${N(T)}`)}.`)],
        `Bạn Khánh làm đúng ${x} câu.`) };
  });
  // 133 nhiệt độ giảm rồi tăng
  add(10, "nhiet-lich", B16, "Nhiệt độ giảm rồi tăng đều – tìm thời điểm", SGK(B16), r => {
    const t0 = R(r, -3, 8), a = R(r, 2, 5), h1 = R(r, 3, 6), b = R(r, 2, 6); if ((a * h1) % b || b === a) return null; const t2 = a * h1 / b, H = h1 + t2; if (H > 20) return null;
    return { t: "num", q: `Lúc 0 giờ, nhiệt độ ở một trạm trên núi là ${M(N(t0) + DC)}. Từ 0 giờ đến ${h1} giờ, mỗi giờ nhiệt độ giảm ${M(a + DC)}; sau đó mỗi giờ nhiệt độ tăng ${M(b + DC)}. Đến mấy giờ thì nhiệt độ lại bằng ${M(N(t0) + DC)}?`, a: H,
      gy: `Tính nhiệt độ lúc ${h1} giờ, rồi xem cần bao nhiêu giờ tăng để bù lại.`, c: { t0, a, h1, b },
      lg: LG(`Tổng mức giảm phải bằng tổng mức tăng.`, [
        S(`Lúc ${h1} giờ: ${M(`${Z(t0)} + ${h1} \\cdot (-${a}) = ${N(t0 - a * h1)}`)} (°C).`, `${QT.nhankd} ${QT.congkd}`, `Giảm ${h1} giờ.`, [...lamNhan(h1, -a), ...lamCong(t0, -a * h1)]),
        S(`Cần tăng ${M(`${N(t0)} - (${N(t0 - a * h1)}) = ${a * h1}`)} độ: ${M(`${a * h1} : ${b} = ${t2}`)} giờ.`, `${QT.tru} Phép chia hết.`, `Mỗi giờ tăng ${b} độ.`, [...lamTru(t0, t0 - a * h1), `${M(`${a * h1} : ${b} = ${t2}`)}.`]),
        S(`Thời điểm: ${M(`${h1} + ${t2} = ${H}`)} giờ.`, `Cộng số giờ.`, `Cộng.`, [`Lúc ${H} giờ.`], `Kiểm tra lại: ${M(`${N(t0 - a * h1)} + ${t2} \\cdot ${b} = ${N(t0)}`)}.`)],
        `Lúc ${H} giờ.`) };
  });
  // 134 tổng các x để x + a là ước của b
  add(10, "tong-x-uoc", B17, "Tổng các giá trị x để biểu thức là ước", SGK(B17), r => {
    const b = P(r, [6, 8, 10, 12, 14, 15, 18, 20, 21, 24, 28, 30, 36, 40, 42]), a = R(r, -15, 15); if (!a) return null; const dv = divs(b), s = -a * 2 * dv.length; if (Math.abs(s) > 999) return null;
    return { t: "num", q: `Tính tổng tất cả các số nguyên x sao cho ${M(`x ${a < 0 ? "-" : "+"} ${Math.abs(a)}`)} là ước của ${b}.`, a: s, gy: `Tổng tất cả các ước nguyên của một số bằng 0.`, c: { a, b },
      lg: LG(`Mỗi ước d của ${b} cho ${M(`x = d ${a < 0 ? "+" : "-"} ${Math.abs(a)}`)}; tổng các ước d bằng 0.`, [
        S(`${b} có ${2 * dv.length} ước nguyên: ${M(`\\pm ${dv.join(", \\pm ")}`)}; tổng của chúng bằng 0.`, `${QT.uoc} Hai số đối nhau có tổng bằng 0.`, `Ghép d với ${M("-d")}.`, [`Có ${2 * dv.length} giá trị của x.`]),
        S(`Tổng các x: ${M(`0 ${a < 0 ? "+" : "-"} ${2 * dv.length} \\cdot ${Math.abs(a)} = ${N(s)}`)}.`, `Tổng các ${M(`(d ${a < 0 ? "+" : "-"} ${Math.abs(a)})`)} = tổng các d ${a < 0 ? "+" : "−"} ${2 * dv.length} lần ${Math.abs(a)}.`, `Tính.`, [`${M(`${2 * dv.length} \\cdot ${Math.abs(a)} = ${2 * dv.length * Math.abs(a)}`)}.`, `Tổng: ${M(N(s))}.`], `Lỗi hay gặp: liệt kê từng x rồi cộng, dễ sót; hoặc quên ước âm.`)],
        `Tổng bằng ${M(N(s))}.`) };
  });
  // 135 x·x + a chia hết cho x + b
  add(10, "xx-chia-het", B17, "Tìm x để x · x + a chia hết cho x + b", SGK(B17), r => {
    const b = R(r, -5, 5), a = R(r, -15, 20); if (!b) return null; const K = b * b + a; if (K === 0 || divs(K).length < 2 || Math.abs(K) > 60) return null; const cnt = 2 * divs(K).length;
    return { t: "num", q: `Có bao nhiêu số nguyên x để ${M(`x \\cdot x ${a < 0 ? "-" : "+"} ${Math.abs(a)}`)} chia hết cho ${M(`x ${b < 0 ? "-" : "+"} ${Math.abs(b)}`)}?`, a: cnt, gy: `${M(`x \\cdot x ${a < 0 ? "-" : "+"} ${Math.abs(a)} = (x ${b < 0 ? "-" : "+"} ${Math.abs(b)})(x ${b < 0 ? "+" : "-"} ${Math.abs(b)}) + ${Z(K)}`)}.`, c: { a, b },
      lg: LG(`Tách ${M("x \\cdot x")} thành bội của ${M(`x ${b < 0 ? "-" : "+"} ${Math.abs(b)}`)} cộng một số.`, [
        S(`${M(`(x ${b < 0 ? "-" : "+"} ${Math.abs(b)})(x ${b < 0 ? "+" : "-"} ${Math.abs(b)}) = x \\cdot x - ${b * b}`)}, nên ${M(`x \\cdot x ${a < 0 ? "-" : "+"} ${Math.abs(a)} = (x ${b < 0 ? "-" : "+"} ${Math.abs(b)})(x ${b < 0 ? "+" : "-"} ${Math.abs(b)}) + ${Z(K)}`)}.`, QT.pp, `Nhân phân phối để kiểm tra.`, [`${M(`x \\cdot x ${b < 0 ? "+" : "-"} ${Math.abs(b)}x ${b < 0 ? "-" : "+"} ${Math.abs(b)}x - ${b * b} = x \\cdot x - ${b * b}`)}.`, `${M(`-${b * b} + ${Z(K)} = ${N(a)}`)}.`]),
        S(`Cần ${M(`${Z(K)} \\vdots (x ${b < 0 ? "-" : "+"} ${Math.abs(b)})`)}: ${M(`x ${b < 0 ? "-" : "+"} ${Math.abs(b)}`)} là ước của ${M(N(K))}.`, `Tính chất chia hết của tổng.`, `Số hạng thứ nhất đã chia hết.`, [`Ước của ${M(N(K))}: ${M(`\\pm ${divs(K).join(", \\pm ")}`)}.`]),
        S(`Có ${cnt} giá trị của x.`, QT.uoc, `Mỗi ước cho một x.`, [`${Math.abs(K)} có ${divs(K).length} ước dương nên có ${cnt} ước nguyên.`], `Lỗi hay gặp: quên ước âm.`)],
        `Có ${cnt} số nguyên x.`) };
  });
  // 136 dãy có tổng ba số liền nhau không đổi
  add(10, "chu-ki-3", B14, "Dãy số nguyên có tổng ba số liền nhau không đổi", SGK(B14), r => {
    const s = R(r, -20, 20), u = R(r, -15, 15), v = R(r, -15, 15), w = s - u - v; if (Math.abs(w) > 40) return null; const vals = [u, v, w];
    const i1 = 3 * R(r, 1, 300) + 1, i2 = 3 * R(r, 1, 300) + 2, n = R(r, 500, 2026); const res = n % 3; const ans = res === 1 ? u : res === 2 ? v : w;
    return { t: "num", q: `Viết 2026 số nguyên thành một hàng sao cho tổng ba số liền nhau bất kì đều bằng ${M(N(s))}. Biết số thứ ${i1} là ${M(N(u))} và số thứ ${i2} là ${M(N(v))}. Số thứ ${n} là bao nhiêu?`, a: ans,
      gy: `So sánh ${M("a_k + a_{k+1} + a_{k+2}")} với ${M("a_{k+1} + a_{k+2} + a_{k+3}")}.`, c: { s, u, v, i1, i2, n },
      lg: LG(`Dãy lặp lại theo chu kì 3: ${M("a_{k+3} = a_k")}.`, [
        S(`${M("a_k + a_{k+1} + a_{k+2} = a_{k+1} + a_{k+2} + a_{k+3}")} nên ${M("a_{k+3} = a_k")}.`, `Hai tổng bằng nhau, bớt đi phần chung.`, `Hai bộ ba liền nhau có chung hai số.`, [`Các số ở vị trí cùng số dư khi chia cho 3 thì bằng nhau.`]),
        S(`Vị trí chia 3 dư 1: ${M(N(u))}; dư 2: ${M(N(v))}; chia hết: ${M(`${N(s)} - ${Z(u)} - ${Z(v)} = ${N(w)}`)}.`, QT.tru, `${i1} chia 3 dư 1; ${i2} chia 3 dư 2.`, [`${M(`${i1} = 3 \\cdot ${(i1 - 1) / 3} + 1`)}; ${M(`${i2} = 3 \\cdot ${(i2 - 2) / 3} + 2`)}.`, ...lamTru(s, u), ...lamTru(s - u, v)]),
        S(`${M(`${n} = 3 \\cdot ${Math.floor(n / 3)} + ${res}`)} nên số thứ ${n} là ${M(N(ans))}.`, `Phép chia có dư.`, `Chia ${n} cho 3.`, [`Dư ${res}.`])],
        `Số thứ ${n} là ${M(N(ans))}.`) };
  });
  // 137 châu chấu – ít lần nhảy nhất
  add(10, "chau-chau", B14, "Số lần nhảy ít nhất trên trục số", SGK(B14), r => {
    const a = P(r, [3, 4, 5, 7]), b = P(r, [2, 3, 4, 5]); if (gcd(a, b) !== 1 || a === b) return null; const m = R(r, -30, 40); if (m === 0) return null;
    let best = null; for (let t = 1; t <= 80 && best === null; t++) for (let x = 0; x <= t; x++) if (a * x - b * (t - x) === m) { best = [t, x, t - x]; break; } if (!best) return null; const [t, x, y] = best;
    return { t: "num", q: `Một chú châu chấu ở điểm 0 trên trục số, mỗi lần nhảy hoặc sang phải đúng ${a} đơn vị, hoặc sang trái đúng ${b} đơn vị. Cần ít nhất bao nhiêu lần nhảy để châu chấu đến điểm ${M(N(m))}?`, a: t,
      gy: `Gọi x là số lần sang phải, y là số lần sang trái: ${M(`${a}x - ${b}y = ${N(m)}`)}; cần ${M("x + y")} nhỏ nhất.`, c: { a, b, m },
      lg: LG(`Thứ tự các lần nhảy không ảnh hưởng vị trí cuối, chỉ cần số lần mỗi loại.`, [
        S(`${M(`${a}x - ${b}y = ${N(m)}`)} với x, y là số tự nhiên.`, `Sang phải: cộng; sang trái: trừ.`, `Đặt ẩn.`, [`Vị trí cuối ${M(`= x \\cdot ${a} + y \\cdot (-${b})`)}.`]),
        S(`Thử số lần nhảy t = 1, 2, …: lần đầu tiên có nghiệm là ${M(`t = ${t}`)} với ${M(`x = ${x},\\ y = ${y}`)}.`, `Với t lần nhảy, x lần phải thì vị trí là ${M(`${a}x - ${b}(t - x) = ${a + b}x - ${b}t`)}.`, `Với mỗi t, cần ${M(`${a + b}x = ${N(m)} + ${b}t`)} có x tự nhiên, ${M("x \\le t")}.`, Array.from({ length: Math.min(t, 6) }, (_, i) => { const tt = t - Math.min(t, 6) + 1 + i; const num_ = m + b * tt; return `t = ${tt}: ${M(`${N(m)} + ${b * tt} = ${N(num_)}`)}${num_ % (a + b) === 0 && num_ / (a + b) >= 0 && num_ / (a + b) <= tt ? ` chia hết cho ${a + b}, x = ${num_ / (a + b)} (nhận)` : ` – không được`}.`; })),
        S(`Ít nhất ${t} lần (${x} lần sang phải, ${y} lần sang trái).`, `Kiểm tra.`, `Thay lại.`, [`${M(`${x} \\cdot ${a} - ${y} \\cdot ${b} = ${N(m)}`)}.`], `Lỗi hay gặp: chỉ nhảy một chiều rồi “quá đà”.`)],
        `Cần ít nhất ${t} lần nhảy.`) };
  });
  // 138 (x − 1) + (x − 2) + … + (x − n) = S
  add(10, "tong-x-tru", B15, "Tìm x trong tổng có quy luật", SGK(B15), r => {
    const n = R(r, 5, 30), x = R(r, -30, 30); if (!x) return null; const T = n * (n + 1) / 2, S0 = n * x - T; if (Math.abs(S0) > 999) return null;
    return { t: "num", q: `Tìm số nguyên x, biết ${M(`(x - 1) + (x - 2) + (x - 3) + \\dots + (x - ${n}) = ${N(S0)}`)}.`, a: x, gy: `Có ${n} số hạng x; bỏ ngoặc rồi gom.`, c: { n, S0 },
      lg: LG(`Bỏ ngoặc, gom ${n} số x và tổng ${M(`1 + 2 + \\dots + ${n}`)}.`, [
        S(`${M(`${n}x - (1 + 2 + \\dots + ${n}) = ${N(S0)}`)}.`, `${QT.ngoac} Tính chất giao hoán, kết hợp.`, `Gom các x và các số.`, [`Có ${n} chữ x: ${M(`x + x + \\dots + x = ${n}x`)}.`]),
        S(`${M(`1 + 2 + \\dots + ${n} = ${T}`)}, nên ${M(`${n}x = ${N(S0)} + ${T} = ${N(S0 + T)}`)}.`, `Tổng dãy cách đều = (đầu + cuối) · số số hạng : 2. Số bị trừ = hiệu + số trừ.`, `Tính.`, [`${M(`(1 + ${n}) \\cdot ${n} : 2 = ${T}`)}.`, ...lamCong(S0, T)]),
        S(`${M(`x = ${N(S0 + T)} : ${n} = ${N(x)}`)}.`, QT.chia, `Chia cho ${n}.`, lamChia(S0 + T, n))],
        `${M(`x = ${N(x)}`)}.`) };
  });
  // 139 điểm M với MA = k·MB
  add(10, "ma-k-mb", B13, "Điểm trên trục số có khoảng cách gấp k lần", SGK(B13), r => {
    const k = P(r, [2, 3]), a = R(r, -15, 4), step = k === 2 ? 3 : 4, b = a + step * R(r, 1, 4); if (b > 16) return null; const [TA, TB, TM0] = P(r, [["A", "B", "M"], ["C", "D", "N"], ["E", "F", "P"], ["H", "K", "Q"], ["P", "Q", "I"]]);
    const m1 = a + k * (b - a) / (k + 1), m2 = b + (b - a) / (k - 1), s = m1 + m2;
    const mp = { A: TA, B: TB, M: TM0 }, ren = t => t.replace(/(?<![\p{L}\\])(MA|MB|AB|M|A|B)(?![\p{L}])/gu, w => w.split("").map(ch => mp[ch]).join(""));
    const res = { t: "num", q: `Trên trục số (hình bên), điểm ${TA} biểu diễn số ${M(N(a))}, điểm ${TB} biểu diễn số ${M(N(b))}. Điểm ${TM0} trên trục số thoả mãn ${TM0}${TA} = ${k} · ${TM0}${TB}. Tính tổng các số được biểu diễn bởi tất cả các điểm ${TM0} như vậy.`, a: s,
      gy: `${TM0} không thể nằm bên trái ${TA} (khi đó ${TM0}${TA} < ${TM0}${TB}). Xét ${TM0} nằm giữa ${TA} và ${TB}, và ${TM0} nằm bên phải ${TB}.`, c: { a, b, k },
      fig: figTruc(Math.min(a, 0) - 1, Math.max(m2, 0) + 1, [{ v: a, ten: TA }, { v: b, ten: TB }], [], { buoc: 1 }),
      lg: LG(`AB = ${b - a}. Xét vị trí của M so với A và B.`, [
        S(`M giữa A và B: ${M(`MA + MB = ${b - a}`)}, ${M(`MA = ${k}MB`)} nên ${M(`MB = ${b - a} : ${k + 1} = ${(b - a) / (k + 1)}`)}, M biểu diễn ${M(`${N(b)} - ${(b - a) / (k + 1)} = ${N(m1)}`)}.`, `Điểm M nằm giữa A và B thì ${M("MA + MB = AB")}; khoảng cách hai điểm a < b là ${M("b - a")}.`, `Chia AB thành ${k + 1} phần bằng nhau.`, [`${M(`${k}MB + MB = ${k + 1}MB = ${b - a}`)}.`, `M cách B ${(b - a) / (k + 1)} đơn vị về bên trái.`]),
        S(`M bên phải B: ${M(`MA - MB = ${b - a}`)} nên ${M(`MB = ${b - a} : ${k - 1} = ${(b - a) / (k - 1)}`)}, M biểu diễn ${M(`${N(b)} + ${(b - a) / (k - 1)} = ${N(m2)}`)}.`, `B nằm giữa A và M thì ${M("MA = MB + AB")}.`, `${M(`${k}MB - MB = ${k - 1 === 1 ? "" : k - 1}MB = ${b - a}`)}.`, [`M cách B ${(b - a) / (k - 1)} đơn vị về bên phải.`, `M bên trái A thì MA < MB, không thoả mãn.`]),
        S(`Tổng: ${M(`${Z(m1)} + ${Z(m2)} = ${N(s)}`)}.`, ctCong(m1, m2), `Cộng.`, lamCong(m1, m2), `Lỗi hay gặp: chỉ tìm điểm M nằm giữa A và B.`)],
        `Tổng bằng ${M(N(s))}.`) };
    res.lg = ren(res.lg); return res;
  });
  // 140 giá trị lớn nhất của x để tổng âm
  add(10, "tong-am-max", B14, "Tìm x để tổng các số nguyên liên tiếp âm, bằng 0 hoặc dương", SGK(B14), r => {
    const a = R(r, 5, 300), ty = R(r, 0, 2); const ans = ty === 0 ? a - 1 : ty === 1 ? a : a + 1;
    const hoi = ty === 0 ? `số nguyên x lớn nhất sao cho S < 0` : ty === 1 ? `số nguyên x sao cho S = 0` : `số nguyên x nhỏ nhất sao cho S > 0`;
    return { t: "num", q: `Cho ${M(`S = ${N(-a)} + (${N(-a + 1)}) + (${N(-a + 2)}) + \\dots + x`)} (tổng các số nguyên liên tiếp từ ${M(N(-a))} đến x, với ${M(`x > ${N(-a)}`)}). Tìm ${hoi}.`, a: ans,
      gy: `Tổng các số từ ${M(N(-a))} đến ${a} bằng bao nhiêu?`, c: { a, ty },
      lg: LG(`Các số từ ${M(N(-a))} đến ${a} triệt tiêu thành từng cặp nên tổng bằng 0.`, [
        S(`Khi ${M(`x = ${a}`)}: ${M("S = 0")}.`, `Hai số đối nhau có tổng bằng 0.`, `Ghép ${M(`(-${a}) + ${a}`)}, …, ${M("(-1) + 1")} và số 0.`, [`Tổng từ ${M(N(-a))} đến ${a} bằng 0.`]),
        S(`${M(`x < ${a}`)}: S thiếu các số dương ${M(`x + 1; \\dots; ${a}`)} nên ${M("S < 0")}; ${M(`x > ${a}`)}: S có thêm các số dương nên ${M("S > 0")}.`, `${M(`S(x) = 0 - [(x + 1) + \\dots + ${a}]`)} khi ${M(`x < ${a}`)}.`, `So sánh với tổng bằng 0.`, [`Với ${M(`x = ${a - 1}`)}: ${M(`S = -${a} < 0`)}.`, `Với ${M(`x = ${a + 1}`)}: ${M(`S = ${a + 1} > 0`)}.`]),
        S(`Đáp số: ${M(`x = ${ans}`)}.`, `Kết luận.`, `Chọn theo yêu cầu.`, [hoi + `: ${M(`x = ${ans}`)}.`], `Lỗi hay gặp: nghĩ S luôn âm vì bắt đầu bằng số âm.`)],
        `${M(`x = ${ans}`)}.`) };
  });
  /* ======================= CẢNH GIỚI 10 – VẬN DỤNG CAO (2) ======================= */
  // 141 điểm cách hai điểm không quá …
  add(10, "giao-khoang", B13, "Số nguyên thoả mãn đồng thời hai điều kiện khoảng cách", SGK(B13), r => {
    const a = R(r, -12, 4), b = R(r, a + 2, 14), d1 = R(r, 2, 9), d2 = R(r, 2, 9); const lo = Math.max(a - d1, b - d2), hi = Math.min(a + d1, b + d2); if (lo > hi) return null; const cnt = hi - lo + 1;
    return { t: "num", q: `Trên trục số (hình bên), điểm A biểu diễn số ${M(N(a))}, điểm B biểu diễn số ${M(N(b))}. Có bao nhiêu số nguyên x mà điểm biểu diễn x cách A không quá ${d1} đơn vị và cách B không quá ${d2} đơn vị?`, a: cnt,
      gy: `Tìm các số cách A không quá ${d1} đơn vị (một đoạn), tương tự với B, rồi lấy phần chung.`, c: { a, b, d1, d2 },
      fig: figTruc(Math.min(a - d1, 0) - 1, Math.max(b + d2, 0) + 1, [{ v: a, ten: "A" }, { v: b, ten: "B" }], [], { buoc: (b + d2) - (a - d1) > 20 ? 5 : 1 }),
      lg: LG(`Các điểm cách A không quá ${d1} đơn vị nằm từ ${M(`${N(a)} - ${d1}`)} đến ${M(`${N(a)} + ${d1}`)}.`, [
        S(`Cách A không quá ${d1}: ${M(`${N(a - d1)} \\le x \\le ${N(a + d1)}`)}.`, `Đi sang trái d đơn vị: trừ d; sang phải: cộng d.`, `Hai đầu của đoạn.`, [...lamTru(a, d1), ...lamCong(a, d1)]),
        S(`Cách B không quá ${d2}: ${M(`${N(b - d2)} \\le x \\le ${N(b + d2)}`)}.`, `Như trên.`, `Hai đầu của đoạn.`, [...lamTru(b, d2), ...lamCong(b, d2)]),
        S(`Phần chung: ${M(`${N(lo)} \\le x \\le ${N(hi)}`)}: có ${M(`${N(hi)} - (${N(lo)}) + 1 = ${cnt}`)} số.`, `Phần chung của hai đoạn: đầu trái là số lớn hơn trong hai đầu trái, đầu phải là số nhỏ hơn trong hai đầu phải. Số các số nguyên từ p đến q là ${M("q - p + 1")}.`, `So sánh các đầu mút.`, [`Đầu trái: số lớn hơn trong ${M(N(a - d1))} và ${M(N(b - d2))} là ${M(N(lo))}.`, `Đầu phải: số nhỏ hơn trong ${M(N(a + d1))} và ${M(N(b + d2))} là ${M(N(hi))}.`])],
        `Có ${cnt} số nguyên x.`) };
  });
  // 142 x(x + 1) = P
  add(10, "x-x1", B16, "Tích hai số nguyên liên tiếp", SGK(B16), r => {
    const k = R(r, 4, 99), P0 = k * (k + 1), hoi = P(r, ["nhỏ nhất", "tích"]), ty = r() < 0.5;   // ty: x(x + 1); ngược lại x(x − 1)
    const xs = ty ? [k, -(k + 1)] : [k + 1, -k]; const v = hoi === "nhỏ nhất" ? Math.min(...xs) : xs[0] * xs[1]; if (v < -999) return null;
    const other = x => ty ? x + 1 : x - 1, lhs = ty ? "x \\cdot (x + 1)" : "x \\cdot (x - 1)";
    return { t: "num", q: `Tìm ${hoi === "nhỏ nhất" ? "giá trị nhỏ nhất của số nguyên x" : "tích của tất cả các số nguyên x"} thoả mãn ${M(`${lhs} = ${N(P0)}`)}.`, a: v, gy: `Hai thừa số là hai số nguyên liên tiếp có tích ${NT(P0)}; đừng quên trường hợp cả hai đều âm.`, c: { P0, hoi, ty },
      lg: LG(`Tích dương nên hai thừa số cùng dấu: cùng dương hoặc cùng âm.`, [
        S(`Cùng dương: ${M(`${k} \\cdot ${k + 1} = ${N(P0)}`)} nên ${M(`x = ${xs[0]}`)}.`, `Hai số tự nhiên liên tiếp có tích ${NT(P0)}: thử các số gần nhau.`, `${M(`${k} \\cdot ${k} = ${k * k} < ${N(P0)} < ${(k + 1) * (k + 1)}`)}.`, [`${M(`${k} \\cdot ${k + 1} = ${N(P0)}`)}; thừa số ${M("x")} là ${xs[0]}.`]),
        S(`Cùng âm: ${M(`x = ${N(xs[1])}`)} (khi đó thừa số kia là ${M(N(other(xs[1])))}).`, QT.nhancd, `Hai số âm liên tiếp có tích ${NT(P0)} là ${M(N(-(k + 1)))} và ${M(N(-k))}.`, [`${M(`${Z(xs[1])} \\cdot ${Z(other(xs[1]))} = ${N(P0)}`)}.`], `Lỗi hay gặp: chỉ lấy nghiệm dương, hoặc đổi dấu sai thừa số.`),
        S(hoi === "nhỏ nhất" ? `Giá trị nhỏ nhất: ${M(N(Math.min(...xs)))}.` : `Tích: ${M(`${xs[0]} \\cdot ${Z(xs[1])} = ${N(v)}`)}.`, hoi === "nhỏ nhất" ? QT.sosanh : QT.nhankd, `Chọn theo yêu cầu.`, [`Hai giá trị: ${xs[0]} và ${M(N(xs[1]))}.`])],
        `Đáp số: ${M(N(v))}.`) };
  });
  // 143 chọn hai số có tích âm
  add(10, "chon-tich-am", B16, "Đếm cách chọn hai số có tích âm", SGK(B16), r => {
    const m = R(r, 3, 40), n = R(r, 3, 40), co0 = r() < 0.5, ty = R(r, 0, 1); const cnt = ty === 0 ? m * n : m * (m - 1) / 2 + n * (n - 1) / 2; if (cnt > 9999) return null;
    return { t: "num", q: `Cho tập hợp ${M(`A = \\{x \\in \\mathbb{Z} \\mid ${N(-m)} \\le x \\le ${n}${co0 ? "" : ",\\ x \\ne 0"}\\}`)}. Có bao nhiêu cách chọn hai số khác nhau trong A (không kể thứ tự) để tích của chúng là số ${ty === 0 ? "âm" : "dương"}?`, a: cnt,
      gy: ty === 0 ? `Tích âm: một số âm và một số dương.` : `Tích dương: hai số cùng âm hoặc hai số cùng dương.`, c: { m, n, co0, ty },
      lg: LG(`A có ${m} số âm, ${n} số dương${co0 ? " và số 0 (số 0 cho tích bằng 0, không dùng được)" : ""}.`, [
        S(`Số âm: ${M(`${N(-m)}; \\dots; -1`)} (${m} số); số dương: ${M(`1; \\dots; ${n}`)} (${n} số).`, `Đếm số nguyên trong đoạn.`, `Tách theo dấu.`, [`${m} số âm, ${n} số dương.`]),
        ty === 0 ? S(`Chọn 1 số âm (${m} cách) và 1 số dương (${n} cách): ${M(`${m} \\cdot ${n} = ${cnt}`)}.`, `${QT.nhankd} Mỗi số âm ghép được với mỗi số dương.`, `Nhân số cách.`, [`${M(`${m} \\cdot ${n} = ${cnt}`)}.`], `Lỗi hay gặp: đếm thêm các cặp có số 0.`)
          : S(`Hai số âm: ${M(`${m} \\cdot ${m - 1} : 2 = ${m * (m - 1) / 2}`)}; hai số dương: ${M(`${n} \\cdot ${n - 1} : 2 = ${n * (n - 1) / 2}`)}; tổng ${cnt}.`, `${QT.nhancd} Chọn 2 trong k số (không kể thứ tự) có ${M("k(k - 1) : 2")} cách.`, `Đếm hai trường hợp rồi cộng.`, [`Mỗi số ghép với ${M("k - 1")} số còn lại, mỗi cặp bị đếm hai lần.`, `${M(`${m * (m - 1) / 2} + ${n * (n - 1) / 2} = ${cnt}`)}.`])],
        `Có ${cnt} cách.`) };
  });
  // 144 tổng các tích chéo
  add(10, "tong-tich-cheo", B16, "Tổng của mọi tích lấy từ hai tập hợp", SGK(B16), r => {
    const A = [], B = []; while (A.length < 3) { const x = R(r, -9, 9); if (x && !A.includes(x)) A.push(x); } while (B.length < P(r, [2, 3])) { const x = R(r, -9, 9); if (x && !B.includes(x)) B.push(x); }
    const sa = A.reduce((p, q) => p + q, 0), sb = B.reduce((p, q) => p + q, 0), v = sa * sb; if (!sa || !sb || v < -999) return null;
    return { t: "num", q: `Cho ${M(`A = \\{${A.map(N).join("; ")}\\}`)} và ${M(`B = \\{${B.map(N).join("; ")}\\}`)}. Lấy mỗi số của A nhân với mỗi số của B, được ${A.length * B.length} tích. Tính tổng của ${A.length * B.length} tích đó.`, a: v,
      gy: `Nhóm các tích có chung thừa số thuộc A, rồi dùng tính chất phân phối hai lần.`, c: { A, B },
      lg: LG(`Tổng các tích = (tổng các số của A) · (tổng các số của B).`, [
        S(`Tổng ${M(`= ${A.map(a => `${Z(a)} \\cdot (${B.map(N).join(" + ").replace(/\+ -/g, "- ")})`).join(" + ")}`)}.`, QT.pp, `Nhóm các tích có chung thừa số a thuộc A.`, A.map(a => `${M(`${B.map(b => `${Z(a)} \\cdot ${Z(b)}`).join(" + ")} = ${Z(a)} \\cdot ${Z(sb)}`)}.`)),
        S(`${M(`= (${A.map(N).join(" + ").replace(/\+ -/g, "- ")}) \\cdot ${Z(sb)} = ${Z(sa)} \\cdot ${Z(sb)} = ${N(v)}`)}.`, QT.pp, `Đặt ${M(N(sb))} làm thừa số chung.`, [`Tổng A: ${M(N(sa))}; tổng B: ${M(N(sb))}.`, ...lamNhan(sa, sb)], `Lỗi hay gặp: tính từng tích rồi cộng, dễ sai dấu.`)],
        `Tổng bằng ${M(N(v))}.`) };
  });
  // 145 tích là số nguyên tố
  add(10, "tich-nguyen-to", B17, "Tìm n để tích hai số nguyên là số nguyên tố", SGK(B17), r => {
    const a = R(r, -12, 16), b = R(r, -12, 16); if (a + b <= 0) return null; const sols = []; for (let n = -80; n <= 80; n++) if (isP((n - a) * (n + b))) sols.push(n); if (!sols.length) return null;
    const f = (u, s) => `(n ${u < 0 ? "+" : "-"} ${Math.abs(u)})`, g = u => `(n ${u < 0 ? "-" : "+"} ${Math.abs(u)})`;
    const e1 = a === 0 ? "n" : f(a), e2 = b === 0 ? "n" : g(b);
    return { t: "num", q: `Có bao nhiêu số nguyên n để ${M(`${e1} \\cdot ${e2}`)} là số nguyên tố?`, a: sols.length, gy: `Số nguyên tố p chỉ có thể viết thành tích hai số nguyên dạng ${M("1 \\cdot p")} hoặc ${M("(-1) \\cdot (-p)")}.`, c: { a, b },
      lg: LG(`Hai thừa số hơn kém nhau ${a + b} đơn vị; một trong hai phải bằng 1 hoặc ${M("-1")}.`, [
        S(`Một thừa số bằng ${M("\\pm 1")}, thừa số kia là ${M("\\pm p")} cùng dấu.`, `Số nguyên tố là số tự nhiên lớn hơn 1 chỉ có hai ước dương là 1 và chính nó. ${QT.nhancd}`, `Tích dương nên hai thừa số cùng dấu.`, [`Nếu thừa số nhỏ ${M(e1)} bằng 1 thì thừa số lớn bằng ${M(`1 + ${a + b} = ${a + b + 1}`)}.`, `Nếu thừa số lớn ${M(e2)} bằng ${M("-1")} thì thừa số nhỏ bằng ${M(`-1 - ${a + b} = ${-(a + b + 1)}`)}.`, `Thừa số nhỏ bằng ${M("-1")} hoặc thừa số lớn bằng 1 thì tích là ${M(`-(${a + b} - 1)`)} hoặc tương tự – xét cụ thể.`]),
        S(`Thử bốn trường hợp: các n thoả mãn là ${sols.map(x => M(N(x))).join("; ")}.`, `Kiểm tra tính nguyên tố.`, `Tính tích với từng n.`, [`${M(e1 + " = 1")}: ${M(`n = ${a + 1}`)}, tích ${M(N((a + 1 - a) * (a + 1 + b)))} ${isP(a + b + 1) ? "là số nguyên tố" : "không là số nguyên tố"}.`, `${M(e1 + " = -1")}: ${M(`n = ${a - 1}`)}, tích ${M(N((-1) * (a - 1 + b)))} ${isP(-(a - 1 + b)) ? "là số nguyên tố" : "không là số nguyên tố"}.`, `${M(e2 + " = 1")}: ${M(`n = ${1 - b}`)}, tích ${M(N((1 - b - a)))} ${isP(1 - b - a) ? "là số nguyên tố" : "không là số nguyên tố"}.`, `${M(e2 + " = -1")}: ${M(`n = ${-1 - b}`)}, tích ${M(N(-(-1 - b - a)))} ${isP(1 + b + a) ? "là số nguyên tố" : "không là số nguyên tố"}.`], `Lỗi hay gặp: quên hai trường hợp thừa số âm.`)],
        `Có ${sols.length} số nguyên n.`) };
  });
  // 146 tổng xen kẽ dấu – tìm số hạng cuối
  add(10, "xen-ke-nguoc", B14, "Tìm số số hạng của tổng xen kẽ dấu khi biết tổng", AP(3, "Câu 9"), r => {
    const s = R(r, 10, 499) * P(r, [-1, 1]), n = s > 0 ? 2 * s - 1 : -2 * s;
    return { t: "num", q: `Cho ${M("S = 1 - 2 + 3 - 4 + 5 - 6 + \\dots")} gồm n số hạng (dấu “+”, “−” xen kẽ: số lẻ mang dấu “+”, số chẵn mang dấu “−”; số hạng cuối là n nếu n lẻ, là ${M("-n")} nếu n chẵn). Biết ${M(`S = ${N(s)}`)}. Tìm n.`, a: n,
      gy: `Tính S khi n chẵn và khi n lẻ.`, c: { s },
      lg: LG(`Ghép cặp hai số hạng liên tiếp, mỗi cặp bằng ${M("-1")}.`, [
        S(`n chẵn: ${M("S = -n : 2")} (âm); n lẻ: ${M("S = -(n - 1) : 2 + n = (n + 1) : 2")} (dương).`, `Tính chất kết hợp; mỗi cặp ${M("(2k - 1) - 2k = -1")}.`, `Xét hai trường hợp.`, [`n chẵn: ${M("n : 2")} cặp.`, `n lẻ: ${M("(n - 1) : 2")} cặp rồi cộng n.`, `Số hạng cuối mang dấu “+” khi n lẻ, dấu “−” khi n chẵn.`]),
        S(s > 0 ? `${M(`S = ${s} > 0`)} nên n lẻ: ${M(`(n + 1) : 2 = ${s}`)}, ${M(`n = ${n}`)}.` : `${M(`S = ${N(s)} < 0`)} nên n chẵn: ${M(`-n : 2 = ${N(s)}`)}, ${M(`n = ${n}`)}.`, `Tìm số bị chia, số hạng chưa biết.`, `Giải ngược.`, [s > 0 ? `${M(`n + 1 = ${2 * s}`)} nên ${M(`n = ${n}`)}.` : `${M(`n = ${-s} \\cdot 2 = ${n}`)}.`], `Kiểm tra lại với n nhỏ: ${M("1 - 2 + 3 = 2 = (3 + 1) : 2")}.`)],
        `${M(`n = ${n}`)}.`) };
  });
  // 147 phép toán mới
  add(10, "phep-moi", B16, "Phép toán được định nghĩa mới", SGK(B16), r => {
    const ty = R(r, 0, 1), k = R(r, -6, 8), x = R(r, -12, 12); if (k === 1 || k === -1 || !x || !k) return null;
    const op = ty ? (p, q) => p * q - p - q : (p, q) => p * q + p + q, def = ty ? "a \\ast b = a \\cdot b - a - b" : "a \\ast b = a \\cdot b + a + b", m = op(x, k);
    const d = D3(M(N(x)), [-x, x + 1, x - 1, m].map(z => M(N(z))));
    return { t: "mc", q: `Với hai số nguyên a, b, kí hiệu ${M(def)}. Số nguyên x thoả mãn ${M(`x \\ast ${Z(k)} = ${N(m)}`)} là`, a: M(N(x)), d, gy: `Viết ${M(`x \\ast ${Z(k)}`)} theo định nghĩa rồi đặt x làm thừa số chung.`, c: { ty, k, m },
      lg: LG(`Thay ${M("a = x")}, ${M(`b = ${N(k)}`)} vào định nghĩa.`, [
        S(`${M(`x \\cdot ${Z(k)} ${ty ? "-" : "+"} x ${ty ? "-" : "+"} ${Z(k)} = ${N(m)}`)}.`, `Định nghĩa phép ${M("\\ast")}.`, `Thay chữ.`, [`a là x, b là ${M(N(k))}.`]),
        S(`${M(`x \\cdot (${N(k)} ${ty ? "-" : "+"} 1) = ${N(m)} ${ty ? "+" : "-"} ${Z(k)} = ${N(ty ? m + k : m - k)}`)}, tức ${M(`${N(ty ? k - 1 : k + 1)} x = ${N(ty ? m + k : m - k)}`)}.`, QT.pp, `Đặt x ra ngoài, chuyển số sang vế phải.`, [ty ? `${M(`x \\cdot ${Z(k)} - x = x \\cdot (${N(k)} - 1)`)}.` : `${M(`x \\cdot ${Z(k)} + x = x \\cdot (${N(k)} + 1)`)}.`, ty ? `Số bị trừ = hiệu + số trừ: ${M(`${N(m)} + ${Z(k)} = ${N(m + k)}`)}.` : `Số hạng = tổng − số hạng: ${M(`${N(m)} - ${Z(k)} = ${N(m - k)}`)}.`]),
        S(`${M(`x = ${N(ty ? m + k : m - k)} : ${Z(ty ? k - 1 : k + 1)} = ${N(x)}`)}.`, QT.chia, `Chia.`, lamChia(ty ? m + k : m - k, ty ? k - 1 : k + 1), `Kiểm tra lại: ${M(`${Z(x)} \\cdot ${Z(k)} ${ty ? "-" : "+"} ${Z(x)} ${ty ? "-" : "+"} ${Z(k)} = ${N(m)}`)}.`)],
        `Chọn ${M(N(x))}.`) };
  });
  // 148 biểu thức theo tổng và tích
  add(10, "theo-tong-tich", B16, "Tính giá trị biểu thức qua tổng và tích", SGK(B16), r => {
    const x = R(r, -15, 15), y = R(r, -15, 15); if (!x || !y) return null; const s = x + y, p = x * y, k = R(r, 1, 4), c = R(r, -20, 20), ty = R(r, 0, 1);
    const ex = ty ? `A = x \\cdot y - ${k}x - ${k}y ${c < 0 ? "-" : "+"} ${Math.abs(c)}` : `A = x \\cdot (y + ${k}) + ${k}y ${c < 0 ? "-" : "+"} ${Math.abs(c)}`, v = ty ? p - k * s + c : p + k * s + c;
    const d = D3(M(N(v)), [ty ? p + k * s + c : p - k * s + c, p + s + c, -v, p * k + s + c].map(z => M(N(z))));
    return { t: "mc", q: `Cho hai số nguyên x, y thoả mãn ${M(`x + y = ${N(s)}`)} và ${M(`x \\cdot y = ${N(p)}`)}. Giá trị của ${M(ex)} là`, a: M(N(v)), d, gy: `Biến đổi A để xuất hiện ${M("x \\cdot y")} và ${M("x + y")}.`, c: { s, p, k, c, ty },
      lg: LG(`Đưa A về dạng chứa ${M("xy")} và ${M("x + y")}.`, [
        S(ty ? `${M(`A = xy - ${k}(x + y) ${c < 0 ? "-" : "+"} ${Math.abs(c)}`)}.` : `${M(`A = xy + ${k}x + ${k}y ${c < 0 ? "-" : "+"} ${Math.abs(c)} = xy + ${k}(x + y) ${c < 0 ? "-" : "+"} ${Math.abs(c)}`)}.`, QT.pp, ty ? `Đặt ${M("-" + k)} chung cho hai số hạng.` : `Nhân phân phối ${M(`x(y + ${k}) = xy + ${k}x`)}, rồi gom.`, [ty ? `${M(`-${k}x - ${k}y = -${k}(x + y)`)}.` : `${M(`${k}x + ${k}y = ${k}(x + y)`)}.`]),
        S(`${M(`A = ${Z(p)} ${ty ? "-" : "+"} ${k} \\cdot ${Z(s)} ${c < 0 ? "-" : "+"} ${Math.abs(c)} = ${N(v)}`)}.`, `Thứ tự thực hiện: nhân trước, cộng trừ sau.`, `Thay số.`, [`${M(`${k} \\cdot ${Z(s)} = ${N(k * s)}`)}.`, `${M(`${N(p)} ${ty ? "-" : "+"} ${Z(k * s)} = ${N(ty ? p - k * s : p + k * s)}`)}.`, `${M(`${N(ty ? p - k * s : p + k * s)} ${c < 0 ? "-" : "+"} ${Math.abs(c)} = ${N(v)}`)}.`])],
        `Chọn ${M(N(v))}.`) };
  });
  // 149 (x − a)(x − b) = (x − a)(x − c)
  add(10, "khong-gian-uoc", B16, "Tránh sai lầm khi “giản ước” thừa số chung", SGK(B16), r => {
    const a = R(r, -20, 20), b = R(r, -20, 20), c = R(r, -20, 20); if (b === c || a === b || a === c) return null; const f = u => u === 0 ? "x" : `(x ${u < 0 ? "+" : "-"} ${Math.abs(u)})`;
    const d = [M(N(b)), M(N(c)), "Không có giá trị nào của x"];
    return { t: "mc", q: `Số nguyên x thoả mãn ${M(`${f(a)} \\cdot ${f(b)} = ${f(a)} \\cdot ${f(c)}`)} là`, a: M(N(a)), d, gy: `Chuyển vế, đặt ${M(f(a))} làm thừa số chung; không được chia hai vế cho ${M(f(a))}.`, c: { a, b, c },
      lg: LG(`Đưa về dạng tích bằng 0.`, [
        S(`${M(`${f(a)} \\cdot ${f(b)} - ${f(a)} \\cdot ${f(c)} = 0`)}, tức ${M(`${f(a)} \\cdot [${f(b)} - ${f(c)}] = 0`)}.`, `Hai số bằng nhau thì hiệu bằng 0. ${QT.pp}`, `Trừ hai vế cho vế phải rồi đặt thừa số chung.`, [`Thừa số chung là ${M(f(a))}.`]),
        S(`${M(`${f(b)} - ${f(c)} = ${N(c - b)} \\ne 0`)}.`, QT.ngoac, `Bỏ ngoặc: ${M(`x - ${Z(b)} - x + ${Z(c)}`)}.`, [`${M("x - x = 0")}; ${M(`${Z(c)} - ${Z(b)} = ${N(c - b)}`)}.`]),
        S(`${M(`${f(a)} \\cdot ${Z(c - b)} = 0`)} nên ${M(`${f(a)} = 0`)}, ${M(`x = ${N(a)}`)}.`, `Tích bằng 0 khi có thừa số bằng 0; ${M(N(c - b))} khác 0.`, `Suy ra x.`, [`${M(`x = ${N(a)}`)}.`], `Lỗi hay gặp: “giản ước” ${M(f(a))} ở hai vế, được ${M(`${f(b)} = ${f(c)}`)} vô lí rồi kết luận không có x.`)],
        `Chọn ${M(N(a))}.`) };
  });
  // 150 hai xe cùng chiều – lần thứ hai cách nhau d
  add(10, "cung-chieu", B14, "Chuyển động cùng chiều trên trục số", SGK(B14), r => {
    const A = R(r, 2, 8), B = R(r, 1, 8), p = R(r, 4, 9), q = R(r, 1, p - 1), d = R(r, 1, 6); const t2 = (A + B + d) / (p - q), t1 = (A + B - d) / (p - q); if (!Number.isInteger(t2) || A + B - d <= 0 || t2 > 12) return null;
    return { t: "num", q: `Coi một con đường thẳng là trục số (đơn vị km). Lúc 6 giờ, xe A ở điểm ${M(N(-10 * A))}, xe B ở điểm ${10 * B}; cả hai cùng đi theo chiều dương, xe A với vận tốc ${10 * p} km/h, xe B với vận tốc ${10 * q} km/h (hình bên). Sau bao nhiêu giờ thì hai xe cách nhau ${10 * d} km lần thứ hai?`, a: t2,
      gy: `Mỗi giờ xe A rút ngắn khoảng cách thêm ${10 * (p - q)} km; lần thứ nhất A còn ở sau B, lần thứ hai A đã vượt B.`, c: { A, B, p, q, d },
      fig: figTruc(-A - 1, B + 1, [{ v: -A, ten: "A" }, { v: B, ten: "B" }], [], { k: 10, buoc: 1 }),
      lg: LG(`Khoảng cách ban đầu ${10 * (A + B)} km; A nhanh hơn B ${10 * (p - q)} km mỗi giờ.`, [
        S(`Khoảng cách ban đầu: ${M(`${10 * B} - (${N(-10 * A)}) = ${10 * (A + B)}`)} (km).`, QT.tru, `Lấy toạ độ lớn trừ toạ độ nhỏ.`, lamTru(10 * B, -10 * A)),
        S(`Lần thứ nhất (A còn sau B): A phải rút ngắn ${M(`${10 * (A + B)} - ${10 * d} = ${10 * (A + B - d)}`)} km${Number.isInteger(t1) ? `, mất ${t1} giờ` : ""}.`, `Cùng chiều: mỗi giờ khoảng cách thay đổi bằng hiệu hai vận tốc.`, `${M(`${10 * p} - ${10 * q} = ${10 * (p - q)}`)} km mỗi giờ.`, [`Lần này chưa phải đáp số.`]),
        S(`Lần thứ hai (A đã vượt B ${10 * d} km): A phải hơn B thêm ${M(`${10 * (A + B)} + ${10 * d} = ${10 * (A + B + d)}`)} km, mất ${M(`${10 * (A + B + d)} : ${10 * (p - q)} = ${t2}`)} giờ.`, `Phép chia hết.`, `Chia quãng đường cần “đuổi” cho hiệu vận tốc.`, [`${M(`${10 * (A + B + d)} : ${10 * (p - q)} = ${t2}`)}.`], `Kiểm tra lại: sau ${t2} giờ A ở ${M(`${N(-10 * A)} + ${10 * p * t2} = ${N(-10 * A + 10 * p * t2)}`)}, B ở ${M(`${10 * B} + ${10 * q * t2} = ${10 * B + 10 * q * t2}`)}, cách nhau ${10 * d} km.`)],
        `Sau ${t2} giờ.`) };
  });
  // 151 giá trị nhỏ nhất / lớn nhất
  add(10, "gtnn-gtln", B16, "Giá trị nhỏ nhất, lớn nhất của biểu thức chứa tích hai thừa số bằng nhau", SGK(B16), r => {
    const a = R(r, -12, 12), b = R(r, -30, 30), ln = r() < 0.5; if (!a || !b) return null; const f = `(x ${a < 0 ? "+" : "-"} ${Math.abs(a)})`;
    const ex = ln ? `B = ${N(b)} - ${f} \\cdot ${f}` : `A = ${f} \\cdot ${f} ${b < 0 ? "-" : "+"} ${Math.abs(b)}`, L = ln ? "B" : "A", kq = ln ? "lớn nhất" : "nhỏ nhất";
    const opt = (v, x) => `${L} ${kq} bằng ${M(N(v))}, khi ${M(`x = ${N(x)}`)}`; const A0 = opt(b, a);
    const d = uniq(A0, [opt(b, -a), opt(ln ? b - a * a : b + a * a, 0), opt(-b, a), opt(b + 1, a)]).slice(0, 3);
    return { t: "mc", q: `Với x là số nguyên, xét biểu thức ${M(ex)}. Khẳng định nào đúng?`, a: A0, d, gy: `Tích hai số nguyên bằng nhau ${M("m \\cdot m")} luôn lớn hơn hoặc bằng 0.`, c: { a, b, ln },
      lg: LG(`${M(`${f} \\cdot ${f} \\ge 0`)} với mọi x, dấu “=” khi ${M(`x = ${N(a)}`)}.`, [
        S(`${M(`${f} \\cdot ${f} \\ge 0`)}.`, `${QT.nhancd} Tích hai số dương là số dương; ${M("0 \\cdot 0 = 0")}.`, `m dương, âm hay bằng 0 thì ${M("m \\cdot m \\ge 0")}.`, [`Bằng 0 khi ${M(`x ${a < 0 ? "+" : "-"} ${Math.abs(a)} = 0`)}, tức ${M(`x = ${N(a)}`)}.`]),
        S(ln ? `${M(`B = ${N(b)} - (\\text{số} \\ge 0) \\le ${N(b)}`)}.` : `${M(`A = (\\text{số} \\ge 0) ${b < 0 ? "-" : "+"} ${Math.abs(b)} \\ge ${N(b)}`)}.`, ln ? `Trừ đi một số không âm thì kết quả không lớn hơn số bị trừ.` : `Cộng thêm vào một số không âm.`, `Đánh giá.`, [`${L} ${kq} bằng ${M(N(b))} khi ${M(`x = ${N(a)}`)}.`], `Lỗi hay gặp: cho x = 0 rồi kết luận.`)],
        `Chọn “${A0}”.`) };
  });
  // 152 tích ba số lớn nhất / nhỏ nhất
  add(10, "tich-3-max", B16, "Chọn ba số có tích lớn nhất hoặc nhỏ nhất", SGK(B16), r => {
    const s = new Set(); while (s.size < 6) { const x = R(r, -9, 9); if (x) s.add(x); } const L = [...s].sort((p, q) => p - q); if (L.filter(x => x < 0).length < 2 || L.filter(x => x > 0).length < 2) return null;
    const ln = r() < 0.5; let best = null, bt = null; for (let i = 0; i < 6; i++) for (let j = i + 1; j < 6; j++) for (let k = j + 1; k < 6; k++) { const p = L[i] * L[j] * L[k]; if (best === null || (ln ? p > best : p < best)) { best = p; bt = [L[i], L[j], L[k]]; } }
    const cand = [L[3] * L[4] * L[5], L[0] * L[1] * L[2], L[0] * L[1] * L[5], L[0] * L[4] * L[5], -best];
    const d = D3(M(N(best)), cand.map(z => M(N(z))));
    return { t: "mc", q: `Chọn ba số khác nhau trong các số ${L.map(x => M(N(x))).join("; ")} rồi nhân lại. Tích ${ln ? "lớn nhất" : "nhỏ nhất"} có thể nhận được là`, a: M(N(best)), d, gy: ln ? `Tích lớn nhất phải dương: ba số dương, hoặc hai số âm và một số dương.` : `Tích nhỏ nhất phải âm: một số âm và hai số dương, hoặc ba số âm.`, c: { L, ln },
      lg: LG(`Xác định dấu của tích cần tìm trước, rồi chọn các số có phần số tự nhiên lớn.`, [
        S(ln ? `Ứng viên: ba số dương lớn nhất, hoặc hai số âm “lớn nhất về phần số tự nhiên” với số dương lớn nhất.` : `Ứng viên: số âm có phần số tự nhiên lớn nhất với hai số dương lớn nhất, hoặc ba số âm (nếu có).`, QT.daunhieu, `Chỉ cần so sánh vài trường hợp.`,
          ln ? [`${M(`${Z(L[3])} \\cdot ${Z(L[4])} \\cdot ${Z(L[5])} = ${N(L[3] * L[4] * L[5])}`)}.`, `${M(`${Z(L[0])} \\cdot ${Z(L[1])} \\cdot ${Z(L[5])} = ${N(L[0] * L[1] * L[5])}`)}.`] : [`${M(`${Z(L[0])} \\cdot ${Z(L[4])} \\cdot ${Z(L[5])} = ${N(L[0] * L[4] * L[5])}`)}.`, `${M(`${Z(L[0])} \\cdot ${Z(L[1])} \\cdot ${Z(L[2])} = ${N(L[0] * L[1] * L[2])}`)}.`]),
        S(`${ln ? "Lớn nhất" : "Nhỏ nhất"}: ${M(`${bt.map(Z).join(" \\cdot ")} = ${N(best)}`)}.`, QT.sosanh, `So sánh các ứng viên.`, [`Chọn ${bt.map(x => M(N(x))).join(", ")}.`], ln ? `Lỗi hay gặp: chỉ chọn ba số dương lớn nhất.` : `Lỗi hay gặp: chọn ba số nhỏ nhất.`)],
        `Chọn ${M(N(best))}.`) };
  });
  // 153 ít dấu trừ nhất
  add(10, "it-dau-tru", B15, "Đặt dấu cộng, trừ: số dấu trừ ít nhất", SGK(B15), r => {
    const n = R(r, 6, 15), T = n * (n + 1) / 2, s = R(r, -T + 2, T - 2); if ((T - s) % 2 || s === T) return null; const need = (T - s) / 2;
    // quy hoạch động: số phần tử ít nhất của tập con của {2; …; n} có tổng đúng bằng need (không có thì sinh lại)
    const best = Array(need + 1).fill(Infinity); best[0] = 0; for (let x = 2; x <= n; x++) for (let t = need; t >= x; t--) best[t] = Math.min(best[t], best[t - x] + 1); if (!isFinite(best[need]) || need === 0) return null;
    const k = best[need]; let acc = 0; for (let x = n; x > n - k; x--) acc += x;
    return { t: "num", q: `Đặt dấu “+” hoặc “−” vào trước mỗi số trong dãy ${M(`1;\\ 2;\\ 3;\\ \\dots;\\ ${n}`)} (số 1 mang dấu “+”) rồi tính tổng, được kết quả ${M(N(s))}. Hỏi phải dùng ít nhất bao nhiêu dấu “−”?`, a: k,
      gy: `Nếu đổi dấu một nhóm số có tổng m thì tổng giảm ${M("2m")}.`, c: { n, s },
      lg: LG(`Toàn dấu “+” thì tổng là ${T}; đổi dấu nhóm số có tổng m làm tổng còn ${M(`${T} - 2m`)}.`, [
        S(`${M(`1 + 2 + \\dots + ${n} = ${T}`)}; cần ${M(`${T} - 2m = ${N(s)}`)} nên ${M(`m = ${need}`)}.`, `Tổng dãy cách đều; ${QT.ngoac}`, `Tìm tổng m của các số mang dấu “−”.`, [`${M(`(1 + ${n}) \\cdot ${n} : 2 = ${T}`)}.`, `${M(`2m = ${T} - (${N(s)}) = ${T - s}`)}, ${M(`m = ${need}`)}.`]),
        S(`Muốn ít số nhất, chọn các số lớn nhất: ${k - 1 > 0 ? M(Array.from({ length: k - 1 }, (_, i) => n - i).join(" + ") + " = " + Array.from({ length: k - 1 }, (_, i) => n - i).reduce((p, q) => p + q, 0)) + " < " + need : `một số ${n} chưa đủ`}, còn ${k} số thì đủ.`, `k số lớn nhất có tổng lớn nhất trong mọi nhóm k số.`, `So sánh tổng của k số lớn nhất với ${need}.`, [`${k} số lớn nhất có tổng ${acc} ≥ ${need}; thay dần số lớn bằng số nhỏ hơn (các số liên tiếp, không dùng số 1) để tổng đúng bằng ${need}.`, `${k - 1} số bất kì có tổng không quá ${Array.from({ length: k - 1 }, (_, i) => n - i).reduce((p, q) => p + q, 0)} < ${need}.`]),
        S(`Ít nhất ${k} dấu “−”.`, `Kết luận.`, `Đối chiếu.`, [`Cần đúng ${k} số mang dấu “−”.`], `Lỗi hay gặp: đổi dấu các số nhỏ trước.`)],
        `Ít nhất ${k} dấu “−”.`) };
  });
  // 154 đúng/sai: có thể đặt dấu để được tổng
  add(10, "tf-dat-dau", B15, "Tính chẵn lẻ của tổng khi đổi dấu", SGK(B15), r => {
    const n = R(r, 5, 80), T = n * (n + 1) / 2, s = r() < 0.5 ? 0 : R(r, -30, 30), ok = (T - s) % 2 === 0 && Math.abs(s) <= T;
    return { t: "tf", q: `Đúng hay sai: “Có thể đặt dấu “+” hoặc “−” vào trước mỗi số ${M(`1;\\ 2;\\ \\dots;\\ ${n}`)} để tổng nhận được bằng ${M(N(s))}”?`, a: ok, gy: `Đổi dấu một số m làm tổng thay đổi ${M("2m")} – một số chẵn.`, c: { n, s },
      lg: LG(`Tổng ban đầu ${T}; mỗi lần đổi dấu tổng thay đổi một số chẵn nên tính chẵn lẻ của tổng không đổi.`, [
        S(`${M(`1 + 2 + \\dots + ${n} = ${T}`)} là số ${T % 2 ? "lẻ" : "chẵn"}.`, `Tổng dãy cách đều.`, `Tính tổng khi toàn dấu “+”.`, [`${M(`(1 + ${n}) \\cdot ${n} : 2 = ${T}`)}.`]),
        S(ok ? `${M(N(s))} cùng tính chẵn lẻ với ${T} và ${M(`m = (${T} - ${Z(s)}) : 2 = ${(T - s) / 2}`)} viết được thành tổng một số số trong dãy: ĐÚNG.` : `${M(N(s))} khác tính chẵn lẻ với ${T}: SAI.`, `Đổi dấu nhóm số có tổng m thì tổng mới là ${M(`${T} - 2m`)}; với dãy ${M(`1; 2; \\dots; ${n}`)}, mọi số m từ 0 đến ${T} đều là tổng của một nhóm số trong dãy.`, `So sánh tính chẵn lẻ.`, ok ? [`Chọn nhóm số có tổng ${(T - s) / 2} (lấy dần các số lớn nhất) rồi đổi dấu.`] : [`${M(`${T} - 2m`)} luôn ${T % 2 ? "lẻ" : "chẵn"} nên không thể bằng ${M(N(s))}.`])],
        `Khẳng định ${ok ? "đúng" : "sai"}.`) };
  });
  // 155 biết ab, bc, ca
  add(10, "ab-bc-ca", B16, "Tìm ba số biết tích từng cặp", SGK(B16), r => {
    const a = R(r, 1, 9), b = R(r, -9, 9), c = R(r, -9, 9); if (!b || !c || Math.abs(b) === Math.abs(c) || a === Math.abs(b) || a === Math.abs(c)) return null; const p = a * b, q = b * c, s = c * a, v = a + b + c;
    const d = D3(M(N(v)), [-v, a - b - c, a - b + c, a + b - c].map(z => M(N(z))));
    return { t: "mc", q: `Ba số nguyên a, b, c thoả mãn ${M(`a \\cdot b = ${N(p)}`)}, ${M(`b \\cdot c = ${N(q)}`)}, ${M(`c \\cdot a = ${N(s)}`)} và ${M("a > 0")}. Giá trị của ${M("a + b + c")} là`, a: M(N(v)), d, gy: `Nhân ba đẳng thức: ${M("(abc) \\cdot (abc)")}; hoặc lấy ${M("(ab) \\cdot (ca) : (bc) = a \\cdot a")}.`, c: { p, q, s },
      lg: LG(`Tìm a trước nhờ ${M("(ab)(ca) = a \\cdot a \\cdot (bc)")}.`, [
        S(`${M(`a \\cdot a = (ab) \\cdot (ca) : (bc) = ${Z(p)} \\cdot ${Z(s)} : ${Z(q)} = ${a * a}`)}, mà ${M("a > 0")} nên ${M(`a = ${a}`)}.`, `${QT.nhancd} ${QT.chia}`, `Nhân hai tích có chứa a, chia cho tích không chứa a.`, [`${M(`${Z(p)} \\cdot ${Z(s)} = ${N(p * s)}`)}.`, `${M(`${N(p * s)} : ${Z(q)} = ${a * a}`)}.`, `${M(`${a} \\cdot ${a} = ${a * a}`)}; a dương nên ${M(`a = ${a}`)}.`]),
        S(`${M(`b = ${N(p)} : ${a} = ${N(b)}`)}; ${M(`c = ${N(s)} : ${a} = ${N(c)}`)}.`, QT.chia, `Chia cho a.`, [...lamChia(p, a), ...lamChia(s, a), `Kiểm tra: ${M(`${Z(b)} \\cdot ${Z(c)} = ${N(q)}`)}.`]),
        S(`${M(`a + b + c = ${a} + ${Z(b)} + ${Z(c)} = ${N(v)}`)}.`, `Cộng số nguyên.`, `Cộng.`, [...lamCong(a, b), ...lamCong(a + b, c)], `Lỗi hay gặp: lấy ${M(`a = -${a}`)} (bỏ qua điều kiện ${M("a > 0")}).`)],
        `Chọn ${M(N(v))}.`) };
  });
  // 156 hiệu số bàn thắng thua của đội còn lại
  add(10, "tong-hieu-so", B14, "Tổng hiệu số bàn thắng – thua của cả giải bằng 0", SGK(B14), r => {
    const n = P(r, [4, 5, 6, 7]), h = Array.from({ length: n - 1 }, () => R(r, -9, 9)); const last = -h.reduce((a, b) => a + b, 0); if (Math.abs(last) > 15 || h.every(x => x >= 0)) return null;
    const ten = SH(r, ["Sao Mai", "Hoa Phượng", "Bình Minh", "Rồng Xanh", "Đại Bàng", "Hải Âu", "Phượng Hoàng", "Sơn Ca"]).slice(0, n);
    return { t: "num", q: `Một giải bóng đá có ${n} đội; mỗi trận, bàn thắng của đội này là bàn thua của đội kia. Bảng bên ghi hiệu số bàn thắng – bàn thua của ${n - 1} đội sau khi giải kết thúc. Hiệu số của đội ${ten[n - 1]} là bao nhiêu?`, a: last,
      gy: `Cộng hiệu số của tất cả các đội trong giải thì được bao nhiêu?`, c: { h }, fig: figBang([["Đội", ...ten.slice(0, n - 1), ten[n - 1]], ["Hiệu số", ...h.map(x => (x > 0 ? "+" : "") + x), "?"]], { cot0: true }),
      lg: LG(`Tổng hiệu số của cả giải = tổng bàn thắng − tổng bàn thua = 0.`, [
        S(`Tổng hiệu số mọi đội bằng 0.`, `Mỗi bàn thắng của đội này đồng thời là một bàn thua của đội kia nên tổng bàn thắng của cả giải bằng tổng bàn thua; ${M("(t_1 - u_1) + \\dots + (t_n - u_n) = (t_1 + \\dots + t_n) - (u_1 + \\dots + u_n) = 0")}.`, `Áp dụng quy tắc dấu ngoặc và tính chất giao hoán, kết hợp.`, [`Tổng bàn thắng = tổng bàn thua.`]),
        S(`${n - 1} đội: ${M(TC(h) + " = " + N(-last))}; đội ${ten[n - 1]}: ${M(`0 - (${N(-last)}) = ${N(last)}`)}.`, QT.tru, `Cộng ${n - 1} hiệu số rồi lấy số đối.`, [`${M(TC(h) + " = " + N(-last))}.`, `Hiệu số còn lại là số đối của ${M(N(-last))}: ${M(N(last))}.`], `Lỗi hay gặp: nghĩ thiếu dữ kiện vì không biết các trận đấu cụ thể.`)],
        `Hiệu số của đội ${ten[n - 1]} là ${M(N(last))}.`) };
  });
  // 157 tháp số
  add(10, "thap-so", B14, "Tháp số: mỗi ô bằng tổng hai ô bên dưới", SGK(B14), r => {
    const v = Array.from({ length: 4 }, () => R(r, -12, 12)), mi = R(r, 0, 3); const T = v[0] + 3 * v[1] + 3 * v[2] + v[3]; if (v.some(x => x === 0) || Math.abs(T) > 120 || v.filter(x => x < 0).length < 1) return null;
    const w = 50, h = 30; let body = ""; const rows = [v, [v[0] + v[1], v[1] + v[2], v[2] + v[3]], [v[0] + 2 * v[1] + v[2], v[1] + 2 * v[2] + v[3]], [T]];
    rows.forEach((row, i) => row.forEach((val, j) => { const x = 4 + (i * w) / 2 + j * w, y = 4 + (3 - i) * h; const t = i === 0 ? (j === mi ? "?" : TM(val)) : i === 3 ? TM(val) : ""; body += `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${i === 0 && j === mi ? CY : i === 3 ? "#d7f0fb" : "#fff"}" fill-opacity="${i === 0 && j === mi ? 0.35 : 1}" stroke="${NV}" stroke-width="1.5"/><text x="${x + w / 2}" y="${y + h / 2 + 5}" text-anchor="middle" fill="${NV}" font-size="14">${t}</text>`; }));
    const hs = [1, 3, 3, 1], others = v.map((x, j) => j === mi ? null : hs[j] * x).filter(x => x !== null), so = others.reduce((a, b) => a + b, 0);
    return { t: "num", q: `Trong tháp số ở hình bên, mỗi ô (từ hàng thứ hai trở lên) bằng tổng hai ô liền kề ngay bên dưới nó. Ô trên cùng là ${M(N(T))}; hàng dưới cùng có ba ô là ${v.map((x, j) => j === mi ? null : M(N(x))).filter(Boolean).join(", ")} (theo thứ tự từ trái sang phải, bỏ qua ô “?”). Tìm số ở ô “?”.`, a: v[mi],
      gy: `Ô trên cùng bằng (ô 1) + 3 · (ô 2) + 3 · (ô 3) + (ô 4) của hàng dưới cùng.`, c: { v, mi, T }, fig: SV(4 * w + 8, 4 * h + 8, body),
      lg: LG(`Biểu diễn ô trên cùng theo bốn ô dưới cùng a, b, c, d.`, [
        S(`Hàng 2: ${M("a + b,\\ b + c,\\ c + d")}; hàng 3: ${M("a + 2b + c,\\ b + 2c + d")}; đỉnh: ${M("a + 3b + 3c + d")}.`, `Cộng các biểu thức; tính chất giao hoán, kết hợp.`, `Cộng từng cặp ô liền kề.`, [`${M("(a + 2b + c) + (b + 2c + d) = a + 3b + 3c + d")}.`]),
        S(`${M(`${hs[mi] === 1 ? "" : hs[mi] + " \\cdot "}? = ${N(T)} - (${others.map(Z).join(" + ")}) = ${N(T)} - ${Z(so)} = ${N(T - so)}`)}.`, `${QT.nhankd} ${QT.tru}`, `Thay ba ô đã biết (nhân với hệ số 1, 3, 3, 1 tương ứng).`, [`Phần đã biết: ${M(others.map(Z).join(" + ") + " = " + N(so))}.`, ...lamTru(T, so)]),
        S(`Ô “?” ${M(`= ${hs[mi] === 1 ? N(T - so) : `${N(T - so)} : ${hs[mi]}`} = ${N(v[mi])}`)}.`, QT.chia, hs[mi] === 1 ? `Hệ số 1.` : `Chia cho 3.`, hs[mi] === 1 ? [`${M(N(v[mi]))}.`] : lamChia(T - so, 3), `Kiểm tra lại: tính lần lượt các hàng được đỉnh ${M(N(T))}.`)],
        `Ô “?” là ${M(N(v[mi]))}.`) };
  });
  // 158 x + y lớn nhất / nhỏ nhất khi biết xy
  add(10, "max-tong-xy", B17, "Giá trị lớn nhất, nhỏ nhất của tổng khi biết tích", SGK(B17), r => {
    const n = P(r, [12, 16, 18, 20, 24, 27, 28, 30, 32, 36, 40, 42, 44, 45, 48, 50, 52, 54, 56, 60, 63, 64, 66, 70, 72, 75, 78, 80, 84, 88, 90, 96, 98, 100, 108, 112, 120]), sg = P(r, [-1, 1]), Pv = sg * n, ln = r() < 0.5;
    let best = null; const pairs = []; for (let x = -n; x <= n; x++) if (x && Pv % x === 0) { const y = Pv / x; pairs.push([x, y]); if (best === null || (ln ? x + y > best : x + y < best)) best = x + y; }
    return { t: "num", q: `Hai số nguyên x, y thoả mãn ${M(`x \\cdot y = ${N(Pv)}`)}. Tìm giá trị ${ln ? "lớn nhất" : "nhỏ nhất"} của ${M("x + y")}.`, a: best, gy: `x là một ước (dương hoặc âm) của ${n}; so sánh các tổng.`, c: { Pv, ln },
      lg: LG(`Liệt kê các cặp ước có tích ${M(N(Pv))} rồi so sánh tổng.`, [
        S(`Các cặp (bỏ thứ tự): ${pairs.filter(([x, y]) => x <= y).map(([x, y]) => M(`(${N(x)}; ${N(y)})`)).join(", ")}.`, QT.uoc, `Lấy ước dương d của ${n}, ghép với ${M(`${N(Pv)} : d`)}; thêm các cặp đổi dấu.`, [`${n} có ${divs(n).length} ước dương.`]),
        S(`Tổng ${ln ? "lớn nhất" : "nhỏ nhất"}: ${M(N(best))}.`, QT.sosanh, `Tổng ${ln ? "lớn" : "nhỏ"} nhất khi hai số ${Pv > 0 ? (ln ? "cùng dương và chênh nhau nhiều nhất" : "cùng âm và chênh nhau nhiều nhất") : ln ? "là −1 và " + n : "là " + (-n) + " và 1"}.`, pairs.filter(([x, y]) => x <= y).slice(0, 6).map(([x, y]) => `${M(`${Z(x)} + ${Z(y)} = ${N(x + y)}`)}`), `Lỗi hay gặp: chỉ xét các cặp số dương.`)],
        `Giá trị ${ln ? "lớn nhất" : "nhỏ nhất"} là ${M(N(best))}.`) };
  });
  // 159 đếm bộ ba có tổng bằng 0
  add(10, "bo-ba-0", B14, "Đếm bộ ba số nguyên có tổng cho trước", SGK(B14), r => {
    const k = R(r, 1, 25), s = R(r, -k, k), lab = P(r, [["a", "b", "c"], ["x", "y", "z"], ["m", "n", "p"]]); let cnt = 0; for (let a = -k; a <= k; a++) for (let b = -k; b <= k; b++) { const c = s - a - b; if (c >= -k && c <= k) cnt++; } if (cnt > 9999) return null;
    const per = a => { let t = 0; for (let b = -k; b <= k; b++) { const c = s - a - b; if (c >= -k && c <= k) t++; } return t; };
    return { t: "num", q: `Có bao nhiêu bộ ba số nguyên ${M(`(${lab.join("; ")})`)} (có kể thứ tự) thoả mãn ${M(`${lab[0]} + ${lab[1]} + ${lab[2]} = ${N(s)}`)} và mỗi số đều thuộc đoạn từ ${M(N(-k))} đến ${k}?`, a: cnt,
      gy: `Cố định ${lab[0]}, đếm số cách chọn ${lab[1]} để ${lab[2]} cũng thuộc đoạn đã cho.`, c: { k, s },
      lg: LG(`Với mỗi ${lab[0]}, đếm số giá trị ${lab[1]} sao cho ${M(`${lab[2]} = ${N(s)} - ${lab[0]} - ${lab[1]}`)} nằm trong đoạn.`, [
        S(`Cố định ${lab[0]}: cần ${M(`${N(-k)} \\le ${N(s)} - ${lab[0]} - ${lab[1]} \\le ${k}`)}.`, `Số các số nguyên từ p đến q là ${M("q - p + 1")}.`, `${lab[1]} phải nằm trong đoạn ${M(`[${N(-k)}; ${k}]`)} và trong đoạn ${M(`[${N(s)} - ${lab[0]} - ${k}; ${N(s)} - ${lab[0]} + ${k}]`)}.`, [`Ví dụ ${M(`${lab[0]} = ${N(-k)}`)}: có ${per(-k)} cách; ${M(`${lab[0]} = 0`)}: có ${per(0)} cách; ${M(`${lab[0]} = ${k}`)}: có ${per(k)} cách.`]),
        S(`Cộng theo mọi ${lab[0]} từ ${M(N(-k))} đến ${k}: ${cnt} bộ.`, `Quy tắc cộng: cộng số cách của các trường hợp rời nhau.`, `Số cách tăng dần 1 đơn vị rồi giảm dần 1 đơn vị (dãy cách đều).`, [`Tổng số bộ: ${cnt}.`], `Kiểm tra lại với k = 1, tổng 0: có 7 bộ (6 hoán vị của (−1; 0; 1) và (0; 0; 0)).`)],
        `Có ${cnt} bộ ba.`) };
  });
  // 160 chuyến bay qua múi giờ
  add(10, "chuyen-bay", B14, "Giờ đến nơi khi bay qua các múi giờ", SGK(B14), r => {
    const tp = P(r, [["Niu Oóc", -5], ["Luân Đôn", 0], ["Pa-ri", 1], ["Tô-ky-ô", 9], ["Đu-bai", 4], ["Mát-xcơ-va", 3], ["Xít-ni", 10]]), h = R(r, 0, 23), t = R(r, 3, 20), dd = R(r, 2, 26);
    const tot = h + t + tp[1] - 7, hh = ((tot % 24) + 24) % 24, day = dd + Math.floor(tot / 24), fm = (g, dy) => `${g} giờ ngày ${dy}`, A = fm(hh, day);
    const w = [h + t, h + t + 7 - tp[1], h + t - tp[1], h - t + tp[1] - 7].map(z => fm(((z % 24) + 24) % 24, dd + Math.floor(z / 24)));
    const d = D3(A, w.concat([fm((hh + 1) % 24, day), fm(hh, day + 1)]));
    return { t: "mc", q: `Một máy bay cất cánh từ Hà Nội (giờ ${M("\\text{UTC}+7")}) lúc ${h} giờ ngày ${dd}, bay liên tục ${t} giờ thì hạ cánh ở ${tp[0]} (giờ ${M("\\text{UTC}" + (tp[1] < 0 ? "-" + (-tp[1]) : "+" + tp[1]))}, giờ chuẩn). Khi hạ cánh, giờ địa phương ở ${tp[0]} là`, a: A, d,
      gy: `Tính giờ hạ cánh theo giờ Hà Nội, rồi cộng độ lệch múi giờ ${M(`${N(tp[1])} - 7`)}.`, c: { h, t, o: tp[1], dd },
      lg: LG(`Giờ địa phương = giờ cất cánh + thời gian bay + (múi giờ nơi đến − múi giờ Hà Nội).`, [
        S(`Theo giờ Hà Nội, máy bay hạ cánh lúc ${M(`${h} + ${t} = ${h + t}`)} (giờ, tính từ 0 giờ ngày ${dd}).`, `Cộng số tự nhiên.`, `Cộng thời gian bay.`, [`${M(`${h} + ${t} = ${h + t}`)}.`]),
        S(`Độ lệch: ${M(`${Z(tp[1])} - 7 = ${N(tp[1] - 7)}`)}; ${M(`${h + t} + ${Z(tp[1] - 7)} = ${N(tot)}`)}.`, `${QT.tru} ${QT.congkd}`, `Cộng độ lệch múi giờ.`, [...lamTru(tp[1], 7), ...lamCong(h + t, tp[1] - 7)]),
        S(`${tot < 0 ? `${M(`${N(tot)} + 24 = ${hh}`)}, lùi về ngày ${day}` : tot >= 24 ? `${M(`${tot} - ${24 * Math.floor(tot / 24)} = ${hh}`)}, sang ngày ${day}` : `Vẫn ngày ${dd}`}: ${A}.`, `Một ngày có 24 giờ.`, `Đổi về giờ trong ngày.`, [`${A}.`], `Lỗi hay gặp: trừ độ lệch thay vì cộng, hoặc quên đổi ngày.`)],
        `Chọn ${A}.`) };
  });
  /* ======================= ĐĂNG KÝ VÀO GAME ======================= */
  const LOP = "6", CH = 2, TEN_CH = "Chương III. Số nguyên", TEN_NGAN = "Số nguyên";
  MAU.forEach((m, i) => {
    m.id = LOP + "." + (CH + 1) + "." + String(i + 1).padStart(3, "0");
    m.g = r => { const q = m.f(r); delete q.c; q.tag = { lop: LOP, chuong: TEN_CH, bai: m.bai, dang: m.dang, muc: m.lv <= 3 ? "NB" : m.lv <= 6 ? "TH" : m.lv <= 9 ? "VD" : "VDC", canh_gioi: m.lv, nguon: m.nguon, mau: m.id }; return q; };
  });
  window.VGTT_VDC = window.VGTT_VDC || {}; window.VGTT_VDC[LOP + "-" + CH] = MAU;
  const L = Array.from({ length: 10 }, () => []); MAU.forEach(m => L[m.lv - 1].push(m.g));
  const BAO = ["$(-m) + (-n) = -(m + n)$; khác dấu: lấy hiệu hai phần số tự nhiên, dấu của số có phần số tự nhiên lớn hơn",
    "$a - b = a + (-b)$: trừ đi một số là cộng với số đối của nó",
    "Bỏ ngoặc có dấu “$-$” đằng trước: đổi dấu **mọi** số hạng trong ngoặc; dấu “$+$” thì giữ nguyên",
    "$(-m) \\cdot (-n) = m \\cdot n$; $\\ m \\cdot (-n) = -(m \\cdot n)$; số thừa số âm chẵn thì tích dương, lẻ thì tích âm",
    "$a = b \\cdot q$ thì $b$ là ước của $a$; $b$ là ước thì $-b$ cũng là ước; $a \\cdot (b + c) = a \\cdot b + a \\cdot c$"];
  const G = window.GAME_DE = window.GAME_DE || {};
  if (!(G[LOP] && G[LOP][CH])) G[LOP] = Object.assign(G[LOP] || {}, { [CH]: { ten: TEN_NGAN, lv: L, bao: BAO } });
})();
