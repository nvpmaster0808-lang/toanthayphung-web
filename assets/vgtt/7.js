/* Vạn Giới Toán Tiên – gói câu hỏi mở rộng LỚP 7 (Thanh Vân Giới)
   Chương II. Số thực (SGK Kết nối tri thức 7): căn bậc hai số học, số vô tỉ, số thực, giá trị tuyệt đối, làm tròn số */
(function () {
  "use strict";
  const { R, RN, P, SH, M, F, uniq, fmt } = window.VGH;
  const SQ = [4, 9, 16, 25, 36, 49, 64, 81, 100, 121, 144, 169, 196, 225, 256, 289, 324, 361, 400];
  const NSQ = [2, 3, 5, 6, 7, 8, 10, 11, 12, 13, 14, 15, 17, 18, 19, 20, 21, 22, 23];
  const dec = x => String(x).replace(".", "{,}");
  const L = [
    [ // 1. căn bậc hai số học
      r => { const a = P(r, SQ), s = Math.sqrt(a); return { t: "num", q: `Tính ${M("\\sqrt{" + a + "}")}.`, a: s,
        lg: `Bước 1: Tìm số không âm có bình phương bằng ${a}: ${M(s + "^2 = " + a)}.\nKết luận: ${M("\\sqrt{" + a + "} = " + s)}.` }; },
      r => { const a = P(r, [1, 4, 9, 16, 25, 36, 49, 64, 81]), b = P(r, [4, 9, 16, 25, 36, 49, 64, 81, 100]); const v = Math.sqrt(a) * Math.sqrt(b);
        return { t: "num", q: `Tính ${M("\\sqrt{" + a + "} \\cdot \\sqrt{" + b + "}")}.`, a: v,
          lg: `Bước 1: ${M("\\sqrt{" + a + "} = " + Math.sqrt(a))}, ${M("\\sqrt{" + b + "} = " + Math.sqrt(b))}.\nKết luận: Tích bằng ${M(Math.sqrt(a) + " \\cdot " + Math.sqrt(b) + " = " + v)}.` }; }
    ],
    [ // 2. số vô tỉ
      r => { const ir = P(r, NSQ), opts = SH(r, [M("\\sqrt{" + P(r, SQ) + "}"), M("-" + R(r, 2, 9) + "{,}" + R(r, 1, 9)), M("\\dfrac{" + R(r, 1, 9) + "}{" + R(r, 2, 9) + "}"), M("0{,}(" + R(r, 1, 9) + ")")]);
        return { t: "mc", q: "Số nào sau đây là **số vô tỉ**?", a: M("\\sqrt{" + ir + "}"), d: opts.slice(0, 3),
          lg: `Bước 1: Số vô tỉ là số thập phân vô hạn **không tuần hoàn**; căn bậc hai của số tự nhiên không chính phương là số vô tỉ.\nBước 2: ${ir} không phải số chính phương; các số còn lại đều viết được dưới dạng phân số (số hữu tỉ).\nKết luận: ${M("\\sqrt{" + ir + "}")} là số vô tỉ.` }; },
      r => { const k = P(r, [0, 1, 2]); const items = [["\\sqrt{" + P(r, NSQ) + "} \\in \\mathbb{Q}", false], ["\\sqrt{" + P(r, SQ) + "} \\in \\mathbb{Q}", true], ["\\sqrt{" + P(r, NSQ) + "} \\in \\mathbb{R}", true]][k];
        return { t: "tf", q: `Khẳng định ${M(items[0])} đúng hay sai?`, a: items[1],
          lg: `Bước 1: ${M("\\mathbb Q")} là tập số hữu tỉ, ${M("\\mathbb R")} là tập số thực (gồm cả số hữu tỉ và vô tỉ).\nBước 2: Căn bậc hai của số chính phương là số tự nhiên (hữu tỉ); của số không chính phương là số vô tỉ.\nKết luận: Khẳng định ${items[1] ? "ĐÚNG" : "SAI"}.` }; }
    ],
    [ // 3. giá trị tuyệt đối
      r => { const a = RN(r, -40, 40), b = RN(r, -40, 40); const v = Math.abs(a) + Math.abs(b);
        return { t: "num", q: `Tính ${M("|" + a + "| + |" + b + "|")}.`, a: v,
          lg: `Bước 1: ${M("|" + a + "| = " + Math.abs(a))}, ${M("|" + b + "| = " + Math.abs(b))} (giá trị tuyệt đối luôn không âm).\nKết luận: Tổng bằng ${v}.` }; },
      r => { const q = R(r, 2, 9); let p = R(r, 1, 9); while (p % q === 0 || q % p === 0 && p === 1 && false) p = R(r, 1, 9); const neg = r() < 0.6; const x = (neg ? "-" : "") + "\\dfrac{" + p + "}{" + q + "}";
        return { t: "mc", q: `Giá trị tuyệt đối của ${M(x)} là`, a: M(F(p, q)), d: uniq(M(F(p, q)), [M(F(-p, q)), M(F(q, p)), M(F(-q, p)), M(F(p + 1, q)), M(F(p + 2, q))]),
          lg: `Bước 1: ${M("|x| = x")} nếu ${M("x \\ge 0")}; ${M("|x| = -x")} nếu ${M("x < 0")}.\nKết luận: ${M("\\left|" + x + "\\right| = " + F(p, q))}.` }; }
    ],
    [ // 4. |x| = a
      r => { const a = R(r, 1, 20); const good = M("x = " + a + " \\text{ hoặc } x = -" + a);
        return { t: "mc", q: `Tìm ${M("x")}, biết ${M("|x| = " + a)}.`, a: good, d: [M("x = " + a), M("x = -" + a), M("x \\in \\varnothing")],
          lg: `Bước 1: Hai số đối nhau có cùng giá trị tuyệt đối.\nKết luận: ${good}.` }; },
      r => { const a = R(r, 1, 15), neg = -R(r, 1, 15); const ask = r() < 0.5;
        return ask ? { t: "tf", q: `Có giá trị ${M("x")} thỏa mãn ${M("|x| = " + neg)}.`, a: false, lg: `Bước 1: ${M("|x| \\ge 0")} với mọi ${M("x")}, mà ${neg} < 0.\nKết luận: Không có ${M("x")} nào, khẳng định SAI.` }
          : { t: "num", q: `Tìm ${M("x")} **âm** thỏa mãn ${M("|x| - " + a + " = " + a)}.`, a: -2 * a, lg: `Bước 1: ${M("|x| = " + a + " + " + a + " = " + 2 * a)}.\nBước 2: ${M("x = " + 2 * a)} hoặc ${M("x = -" + 2 * a)}; chọn số âm.\nKết luận: ${M("x = -" + 2 * a)}.` }; }
    ],
    [ // 5. so sánh số thực
      r => { const a = P(r, NSQ), b = R(r, 2, 9); const big = a > b * b; const good = M("\\sqrt{" + a + "} " + (big ? ">" : "<") + " " + b);
        return { t: "mc", q: `So sánh ${M("\\sqrt{" + a + "}")} và ${M(b)}.`, a: good, d: [M("\\sqrt{" + a + "} " + (big ? "<" : ">") + " " + b), M("\\sqrt{" + a + "} = " + b), M("\\text{Không so sánh được}")],
          lg: `Bước 1: Viết ${M(b + " = \\sqrt{" + b * b + "}")}.\nBước 2: So sánh ${a} và ${b * b}: ${a} ${big ? ">" : "<"} ${b * b}.\nKết luận: ${good}.` }; },
      r => { const xs = SH(r, [Math.sqrt(P(r, NSQ)), R(r, -5, 5) + R(r, 1, 9) / 10, -Math.sqrt(P(r, NSQ)), R(r, 1, 9) / R(r, 2, 9)]);
        const lab = x => { for (const n of NSQ) { if (Math.abs(Math.sqrt(n) - Math.abs(x)) < 1e-9) return (x < 0 ? "-" : "") + "\\sqrt{" + n + "}"; } return fmt(x).replace(",", "{,}"); };
        const ok = [...new Set(xs.map(x => Math.round(x * 1e6) / 1e6))].length === 4;
        const items = xs.slice().sort((a, b) => a - b).map(x => M(lab(x)));
        return ok ? { t: "order", q: "Kéo thả để sắp xếp các số thực theo thứ tự **tăng dần**:", items, lg: `Bước 1: Ước lượng giá trị: ${xs.map(x => M(lab(x)) + " ≈ " + fmt(x)).join("; ")}.\nKết luận: ${items.join(" < ")}.` }
          : { t: "num", q: `Tính ${M("\\sqrt{49} - \\sqrt{16}")}.`, a: 3, lg: "Bước 1: √49 = 7, √16 = 4.\nKết luận: 7 − 4 = 3." }; }
    ],
    [ // 6. làm tròn số
      r => { const x = R(r, 10000, 99999) / 1000, k = P(r, [1, 2]); const v = Math.round(x * 10 ** k) / 10 ** k;
        return { t: "num", q: `Làm tròn số ${M(dec(x))} đến **${k === 1 ? "hàng phần mười" : "hàng phần trăm"}**.`, a: String(v).replace(".", ","),
          lg: `Bước 1: Xét chữ số ngay sau hàng làm tròn: nếu ≥ 5 thì tăng chữ số hàng làm tròn lên 1, nếu < 5 thì giữ nguyên.\nKết luận: ${M(dec(x) + " \\approx " + dec(v))}.` }; },
      r => { const x = R(r, 12345, 98765), acc = P(r, [10, 100, 1000]); const v = Math.round(x / acc) * acc;
        return { t: "num", q: `Làm tròn số ${M(x)} với độ chính xác ${M(acc / 2)}.`, a: v,
          lg: `Bước 1: Độ chính xác ${acc / 2} thì làm tròn đến hàng ${acc === 10 ? "chục" : acc === 100 ? "trăm" : "nghìn"}.\nKết luận: ${M(x + " \\approx " + v)}.` }; }
    ],
    [ // 7. tính với căn
      r => { const a = P(r, [4, 9, 16, 25, 36, 49]), b = P(r, [64, 81, 100, 121, 144]), k = R(r, 2, 5); const v = k * Math.sqrt(a) - Math.sqrt(b);
        return { t: "num", q: `Tính ${M(k + "\\sqrt{" + a + "} - \\sqrt{" + b + "}")}.`, a: v,
          lg: `Bước 1: ${M("\\sqrt{" + a + "} = " + Math.sqrt(a))}, ${M("\\sqrt{" + b + "} = " + Math.sqrt(b))}.\nBước 2: ${M(k + " \\cdot " + Math.sqrt(a) + " - " + Math.sqrt(b) + " = " + v)}.\nKết luận: ${v}.` }; },
      r => { const q = P(r, [2, 3, 4, 5, 6, 7, 8, 9]); let p = R(r, 1, 9); while (p === q || window.VGH.gcd(p, q) !== 1) p = R(r, 1, 9); const v = F(p, q);
        return { t: "mc", q: `Tính ${M("\\sqrt{\\dfrac{" + p * p + "}{" + q * q + "}}")}.`, a: M(v), d: uniq(M(v), [M(F(p * p, q)), M(F(p, q * q)), M(F(p * p, q * q)), M(F(q, p)), M(F(2 * p, q)), M(F(p, 2 * q))]),
          lg: `Bước 1: ${M("\\left(\\dfrac{" + p + "}{" + q + "}\\right)^2 = \\dfrac{" + p * p + "}{" + q * q + "}")} và ${M("\\dfrac{" + p + "}{" + q + "} \\ge 0")}.\nKết luận: Kết quả là ${M(v)}.` }; }
    ],
    [ // 8. x^2 = a
      r => { const s = R(r, 2, 15), a = s * s; const good = M("x = " + s + " \\text{ hoặc } x = -" + s);
        return { t: "mc", q: `Tìm ${M("x")}, biết ${M("x^2 = " + a)}.`, a: good, d: [M("x = " + s), M("x = \\pm " + a), M("x = -" + s)],
          lg: `Bước 1: ${M(s + "^2 = (-" + s + ")^2 = " + a)}.\nKết luận: ${good}.` }; },
      r => { const s = R(r, 2, 12), k = R(r, 2, 6), c = R(r, 1, 30); const rhs = k * s * s + c;
        return { t: "num", q: `Tìm ${M("x > 0")}, biết ${M(k + "x^2 + " + c + " = " + rhs)}.`, a: s,
          lg: `Bước 1: ${M(k + "x^2 = " + rhs + " - " + c + " = " + k * s * s)}, nên ${M("x^2 = " + s * s)}.\nBước 2: ${M("x > 0")} nên ${M("x = \\sqrt{" + s * s + "} = " + s)}.\nKết luận: ${M("x = " + s)}.` }; }
    ],
    [ // 9. |x - a| = b
      r => { const a = RN(r, -12, 12), b = R(r, 1, 15); const x1 = a + b, x2 = a - b;
        return { t: "num", q: `Tính **tổng** các giá trị của ${M("x")} thỏa mãn ${M("|x " + (a < 0 ? "+ " + -a : "- " + a) + "| = " + b)}.`, a: x1 + x2,
          lg: `Bước 1: ${M("x " + (a < 0 ? "+ " + -a : "- " + a) + " = " + b)} hoặc ${M("x " + (a < 0 ? "+ " + -a : "- " + a) + " = -" + b)}.\nBước 2: ${M("x = " + x1)} hoặc ${M("x = " + x2)}.\nKết luận: Tổng bằng ${x1 + x2}.` }; },
      r => { const a = R(r, 1, 9), b = R(r, 1, 9), c = a + b + R(r, 1, 6);
        return { t: "num", q: `Có bao nhiêu số nguyên ${M("x")} thỏa mãn ${M("|x| < " + c)}?`, a: 2 * c - 1,
          lg: `Bước 1: ${M("|x| < " + c)} nghĩa là ${M("-" + c + " < x < " + c)}.\nBước 2: Các số nguyên từ ${-(c - 1)} đến ${c - 1}: có ${M((c - 1) + " - (" + -(c - 1) + ") + 1 = " + (2 * c - 1))} số.\nKết luận: ${2 * c - 1} số nguyên.` }; }
    ],
    [ // 10. GTNN/GTLN biểu thức chứa giá trị tuyệt đối (điểm 10)
      r => { const a = RN(r, -9, 9), b = RN(r, -20, 20);
        return { t: "num", q: `Tìm giá trị **nhỏ nhất** của biểu thức ${M("A = |x " + (a < 0 ? "+ " + -a : "- " + a) + "| " + (b < 0 ? "- " + -b : "+ " + b))}.`, a: b,
          lg: `Bước 1: ${M("|x " + (a < 0 ? "+ " + -a : "- " + a) + "| \\ge 0")} với mọi ${M("x")}, nên ${M("A \\ge " + b)}.\nBước 2: Dấu bằng xảy ra khi ${M("x = " + a)}.\nKết luận: Giá trị nhỏ nhất của A là ${b}.` }; },
      r => { const a = R(r, 1, 9), b = R(r, 10, 25); const lo = -a, hi = b;
        return { t: "num", q: `Tìm giá trị nhỏ nhất của ${M("B = |x + " + a + "| + |x - " + b + "|")}.`, a: a + b,
          lg: `Bước 1: Áp dụng ${M("|u| + |v| \\ge |u + v|")} với ${M("u = x + " + a)}, ${M("v = " + b + " - x")}: ${M("B = |x + " + a + "| + |" + b + " - x| \\ge |x + " + a + " + " + b + " - x| = " + (a + b))}.\nBước 2: Dấu bằng khi ${M("(x + " + a + ")(" + b + " - x) \\ge 0")}, tức ${M(lo + " \\le x \\le " + hi)}.\nKết luận: Giá trị nhỏ nhất của B là ${a + b}.` }; }
    ]
  ];
  const BAO = ["$\\sqrt a$ (với $a \\ge 0$) là số **không âm** có bình phương bằng $a$",
    "Căn bậc hai của số không chính phương là **số vô tỉ**; $\\mathbb Q \\cup \\mathbb I = \\mathbb R$",
    "$|x| = x$ nếu $x \\ge 0$; $|x| = -x$ nếu $x < 0$; $|x| \\ge 0$ với mọi $x$",
    "$|x| = a$ $(a > 0)$ có hai nghiệm $x = a$ hoặc $x = -a$; $x^2 = a$ cũng vậy với $\\pm\\sqrt a$",
    "$|u| + |v| \\ge |u + v|$, dấu bằng khi $u \\cdot v \\ge 0$"];
  const G = window.GAME_DE = window.GAME_DE || {};
  G["7"] = Object.assign(G["7"] || {}, { 1: { ten: "Số thực", lv: L, bao: BAO } });
})();
/* Lượt 2 – LỚP 7 · Chương II. Số thực: thêm 2 mẫu mỗi cảnh giới (đủ 4 mẫu) – không dùng ⇔, ⇒ */
(function () {
  "use strict";
  const { R, RN, P, SH, F, Fv, M, par, uniq } = window.VGH;
  const NSQ = [2, 3, 5, 6, 7, 8, 10, 11, 12, 13, 14, 15, 17, 19, 20, 21, 22, 23];
  const fm = x => String(x).replace(".", ",");
  const ADD = [
    [ // 1. căn bậc hai số học
      r => { const a = R(r, 2, 15); let b = R(r, 2, 15); if (b === a) b = a === 15 ? 14 : a + 1;
        return { t: "fill", q: `Kéo thả số thích hợp: ${M("\\sqrt{" + a * a + "} =")} [[1]] và ${M("\\sqrt{" + b * b + "} =")} [[2]]`, slots: [String(a), String(b)], extra: uniq("x", [String(-a), String(a * a), String(b * 2), String(a + 1)]).filter(x => x !== String(a) && x !== String(b)).slice(0, 3),
          lg: `Bước 1: ${M("\\sqrt{" + a * a + "} = " + a)} vì ${M(a + " \\ge 0")} và ${M(a + "^2 = " + a * a)}.\nBước 2: ${M("\\sqrt{" + b * b + "} = " + b)} vì ${M(b + "^2 = " + b * b)}.\nKết luận: ${a} và ${b}.` }; },
      r => { const a = R(r, 2, 13), k = R(r, 0, 3); const st = [[`\\sqrt{${a * a}} = \\pm ${a}`, false], [`\\sqrt{${a * a}} = ${a}`, true], [`\\sqrt{${a * a}} = -${a}`, false], [`(\\sqrt{${a}})^2 = ${a}`, true]][k];
        return { t: "tf", q: `Khẳng định: ${M(st[0])}.`, a: st[1],
          lg: `Bước 1: Căn bậc hai số học ${M("\\sqrt a")} (${M("a \\ge 0")}) là số **không âm** có bình phương bằng ${M("a")}.\nBước 2: ${k === 3 ? M("(\\sqrt a)^2 = a") + " với " + M("a \\ge 0") : M("\\sqrt{" + a * a + "} = " + a) + ", không phải số âm"}.\nKết luận: Khẳng định ${st[1] ? "ĐÚNG" : "SAI"}.` }; }
    ],
    [ // 2. số vô tỉ
      r => { const n = P(r, NSQ), k = R(r, 2, 12), p = R(r, 1, 9), q = P(r, [2, 4, 5, 8]); const good = M("\\sqrt{" + n + "}");
        return { t: "mc", q: "Số nào sau đây là **số vô tỉ**?", a: good, d: [M("\\sqrt{" + k * k + "}"), M(F(p, q)), M("-" + fm(p / q))],
          lg: `Bước 1: ${M("\\sqrt{" + k * k + "} = " + k)}, ${M(F(p, q))} và ${M("-" + fm(p / q))} đều là số hữu tỉ.\nBước 2: ${n} không là bình phương của số tự nhiên nào nên ${M("\\sqrt{" + n + "}")} là số thập phân vô hạn không tuần hoàn.\nKết luận: ${good}.` }; },
      r => { const sq = r() < 0.5, n = sq ? R(r, 2, 14) ** 2 : P(r, NSQ); return { t: "tf", q: `${M("\\sqrt{" + n + "}")} là một số hữu tỉ.`, a: sq,
        lg: `Bước 1: ${sq ? M(n + " = " + Math.sqrt(n) + "^2") + " nên " + M("\\sqrt{" + n + "} = " + Math.sqrt(n)) : n + " không là số chính phương"}.\nBước 2: ${sq ? "Đó là số tự nhiên, thuộc " + M("\\mathbb Q") : M("\\sqrt{" + n + "}") + " là số vô tỉ"}.\nKết luận: Khẳng định ${sq ? "ĐÚNG" : "SAI"}.` }; }
    ],
    [ // 3. giá trị tuyệt đối
      r => { let xs; do { xs = [RN(r, -15, 15), RN(r, -15, 15), RN(r, -15, 15), RN(r, -15, 15)]; } while (new Set(xs.map(Math.abs)).size < 4); const s = xs.slice().sort((a, b) => Math.abs(a) - Math.abs(b));
        return { t: "order", q: `Kéo thả để sắp xếp các số sau theo **giá trị tuyệt đối tăng dần** (nhỏ ở trên):`, items: s.map(M),
          lg: `Bước 1: ${s.map(x => M("|" + x + "| = " + Math.abs(x))).join("; ")}.\nKết luận: Thứ tự: ${s.join("; ")}.` }; },
      r => { const a = R(r, 1, 20), b = R(r, 1, 9), c = P(r, [2, 3, 5, 7]);
        return { t: "fill", q: `Kéo thả số thích hợp: ${M("|-" + a + "| =")} [[1]];   ${M("\\left|-" + F(b, c) + "\\right| =")} [[2]]`, slots: [String(a), M(F(b, c))], extra: [String(-a), M("-" + F(b, c)), M(F(c, b))].filter(x => x !== M(F(b, c))),
          lg: `Bước 1: Giá trị tuyệt đối của số âm là số đối của nó.\nBước 2: ${M("|-" + a + "| = " + a)}, ${M("\\left|-" + F(b, c) + "\\right| = " + F(b, c))}.\nKết luận: ${a} và ${M(F(b, c))}.` }; }
    ],
    [ // 4. |x| = a
      r => { const k = R(r, 0, 2), a = R(r, 1, 15); const v = [a, 0, -a][k]; const good = M(["\\{" + -a + "; " + a + "\\}", "\\{0\\}", "\\varnothing"][k]);
        return { t: "mc", q: `Tập nghiệm của phương trình ${M("|x| = " + v)} là`, a: good, d: uniq(good, [M("\\{" + a + "\\}"), M("\\{" + -a + "; " + a + "\\}"), M("\\varnothing"), M("\\{0\\}"), M("\\{" + -a + "\\}")]).slice(0, 3),
          lg: `Bước 1: ${M("|x| \\ge 0")} với mọi ${M("x")}.\nBước 2: ${["Với " + M("a > 0") + ": " + M("|x| = a") + " khi " + M("x = a") + " hoặc " + M("x = -a"), M("|x| = 0") + " khi " + M("x = 0"), M("|x|") + " không thể bằng số âm"][k]}.\nKết luận: ${good}.` }; },
      r => { const p = RN(r, -9, 9), q = R(r, 1, 12); return { t: "num", q: `Tính tổng các nghiệm của phương trình ${M("|x " + (p < 0 ? "- " + -p : "+ " + p) + "| = " + q)}.`, a: -2 * p,
        lg: `Bước 1: ${M("x " + (p < 0 ? "- " + -p : "+ " + p) + " = " + q)} hoặc ${M("x " + (p < 0 ? "- " + -p : "+ " + p) + " = -" + q)}.\nBước 2: ${M("x = " + (q - p))} hoặc ${M("x = " + (-q - p))}.\nBước 3: Tổng: ${M((q - p) + " + " + par(-q - p) + " = " + -2 * p)}.\nKết luận: ${-2 * p}.` }; }
    ],
    [ // 5. so sánh, sắp xếp số thực
      r => { let it; do { const n = P(r, NSQ), p = R(r, 1, 9), q = P(r, [2, 3, 4, 5]), d = RN(r, -40, 40) / 10; it = [[Math.sqrt(n), "\\sqrt{" + n + "}"], [p / q, F(p, q)], [d, fm(d)], [-Math.sqrt(P(r, NSQ)), ""]]; it[3][1] = "-\\sqrt{" + Math.round(it[3][0] ** 2) + "}"; } while (new Set(it.map(x => x[0].toFixed(4))).size < 4);
        const s = it.slice().sort((a, b) => a[0] - b[0]);
        return { t: "order", q: "Kéo thả để sắp xếp các số thực theo thứ tự **tăng dần** (nhỏ ở trên):", items: s.map(x => M(x[1])),
          lg: `Bước 1: Giá trị gần đúng: ${s.map(x => M(x[1] + " \\approx " + fm(Math.round(x[0] * 100) / 100))).join("; ")}.\nKết luận: Thứ tự tăng dần: ${s.map(x => M(x[1])).join(", ")}.` }; },
      r => { const n = P(r, NSQ), b = R(r, 2, 5); const t = n < b * b;
        return { t: "tf", q: `${M("\\sqrt{" + n + "} < " + b)}.`, a: t,
          lg: `Bước 1: ${M(b + " = \\sqrt{" + b * b + "}")}.\nBước 2: ${M(n + (t ? " < " : " > ") + b * b)} nên ${M("\\sqrt{" + n + "}" + (t ? " < " : " > ") + b)}.\nKết luận: Khẳng định ${t ? "ĐÚNG" : "SAI"}.` }; }
    ],
    [ // 6. làm tròn số
      r => { const x = R(r, 10000, 99999) / 1000, k = P(r, [0, 1, 2]); const f = 10 ** k, v = Math.round(x * f) / f; const good = M(fm(v.toFixed(k)));
        const name = ["hàng đơn vị", "hàng phần mười", "hàng phần trăm"][k];
        return { t: "mc", q: `Làm tròn số ${M(fm(x))} đến ${name} ta được`, a: good, d: uniq(good, [M(fm((v - 1 / f).toFixed(k))), M(fm((v + 1 / f).toFixed(k))), M(fm(((Math.round(x * f) === Math.floor(x * f) ? Math.ceil(x * f) : Math.floor(x * f)) / f).toFixed(k))), M(fm((v + 2 / f).toFixed(k)))]).slice(0, 3),
          lg: `Bước 1: Xét chữ số ngay sau ${name}: là ${String(Math.floor(x * f * 10) % 10)}.\nBước 2: ${Math.floor(x * f * 10) % 10 >= 5 ? "Lớn hơn hoặc bằng 5 nên cộng thêm 1 vào chữ số hàng làm tròn" : "Nhỏ hơn 5 nên giữ nguyên chữ số hàng làm tròn"}, bỏ các chữ số phía sau.\nKết luận: ${good}.` }; },
      r => { const n = P(r, NSQ); const v = Math.round(Math.sqrt(n) * 100) / 100;
        return { t: "num", q: `Làm tròn ${M("\\sqrt{" + n + "}")} đến hàng phần trăm (dùng máy tính cầm tay; ghi số thập phân bằng dấu phẩy).`, a: v,
          lg: `Bước 1: Máy tính cho ${M("\\sqrt{" + n + "} = " + fm(Math.sqrt(n).toFixed(5)) + "\\ldots")}.\nBước 2: Chữ số hàng phần nghìn là ${Math.floor(Math.sqrt(n) * 1000) % 10}, ${Math.floor(Math.sqrt(n) * 1000) % 10 >= 5 ? "lớn hơn hoặc bằng 5 nên làm tròn lên" : "nhỏ hơn 5 nên giữ nguyên"}.\nKết luận: ${M(fm(v.toFixed(2)))}.` }; }
    ],
    [ // 7. tính với căn
      r => { const a = R(r, 2, 12), b = R(r, 2, 12), m = R(r, 2, 6); return { t: "num", q: `Tính ${M("(\\sqrt{" + m + "})^2 + \\sqrt{" + a * a + "} - \\sqrt{" + b * b + "}")}.`, a: m + a - b,
        lg: `Bước 1: ${M("(\\sqrt{" + m + "})^2 = " + m)}, ${M("\\sqrt{" + a * a + "} = " + a)}, ${M("\\sqrt{" + b * b + "} = " + b)}.\nBước 2: ${M(m + " + " + a + " - " + b + " = " + (m + a - b))}.\nKết luận: ${m + a - b}.` }; },
      r => { const p = R(r, 2, 5), a = R(r, 2, 10), q = R(r, 2, 5), b = R(r, 2, 10); const v = p * a - q * b;
        return { t: "fill", q: `Kéo thả số thích hợp: ${M(p + "\\sqrt{" + a * a + "} - " + q + "\\sqrt{" + b * b + "} = " + p + " \\cdot")} [[1]] ${M("- " + q + " \\cdot")} [[2]] ${M("=")} [[3]]`, slots: [String(a), String(b), String(v)], extra: uniq("x", [String(a * a), String(-v), String(p * a)]).filter(x => ![String(a), String(b), String(v)].includes(x)).slice(0, 3),
          lg: `Bước 1: ${M("\\sqrt{" + a * a + "} = " + a)}, ${M("\\sqrt{" + b * b + "} = " + b)}.\nBước 2: ${M(p + " \\cdot " + a + " - " + q + " \\cdot " + b + " = " + v)}.\nKết luận: ${v}.` }; }
    ],
    [ // 8. x² = a
      r => { const n = P(r, NSQ); const good = M("x = \\sqrt{" + n + "} \\text{ hoặc } x = -\\sqrt{" + n + "}");
        return { t: "mc", q: `Tìm ${M("x")}, biết ${M("x^2 = " + n)}.`, a: good, d: [M("x = \\sqrt{" + n + "}"), M("x = " + F(n, 2)), M("x = " + n + " \\text{ hoặc } x = -" + n)],
          lg: `Bước 1: Hai số có bình phương bằng ${n} là ${M("\\sqrt{" + n + "}")} và ${M("-\\sqrt{" + n + "}")}.\nKết luận: ${good}.` }; },
      r => { const p = R(r, 1, 12), q = R(r, 1, 12); return { t: "num", q: `Tìm ${M("x > " + (p - q))} biết ${M("(x - " + p + ")^2 = " + q * q)}.`, a: p + q,
        lg: `Bước 1: ${M("x - " + p + " = " + q)} hoặc ${M("x - " + p + " = -" + q)}.\nBước 2: ${M("x = " + (p + q))} hoặc ${M("x = " + (p - q))}.\nBước 3: Điều kiện ${M("x > " + (p - q))} nên chọn ${M("x = " + (p + q))}.\nKết luận: ${p + q}.` }; }
    ],
    [ // 9. |x − a| = b
      r => { const a = RN(r, -9, 9), k = R(r, 0, 2), b = [R(r, 1, 9), 0, -R(r, 1, 9)][k], cnt = [2, 1, 0][k], claim = P(r, [0, 1, 2]); const t = cnt === claim;
        return { t: "tf", q: `Phương trình ${M("|x " + (a < 0 ? "+ " + -a : "- " + a) + "| = " + b)} có đúng ${claim} nghiệm.`, a: t,
          lg: `Bước 1: Vế phải ${M(b)} ${b > 0 ? "dương nên có hai nghiệm" : b === 0 ? "bằng 0 nên có một nghiệm " + M("x = " + a) : "âm nên vô nghiệm"}.\nBước 2: Phương trình có ${cnt} nghiệm.\nKết luận: Khẳng định ${t ? "ĐÚNG" : "SAI"}.` }; },
      r => { const a = RN(r, -9, 9), b = R(r, 1, 9); return { t: "num", q: `Tính tích các nghiệm của phương trình ${M("|x " + (a < 0 ? "+ " + -a : "- " + a) + "| = " + b)}.`, a: a * a - b * b,
        lg: `Bước 1: ${M("x = " + (a + b))} hoặc ${M("x = " + (a - b))}.\nBước 2: Tích: ${M(par(a + b) + " \\cdot " + par(a - b) + " = " + (a * a - b * b))}.\nKết luận: ${a * a - b * b}.` }; }
    ],
    [ // 10. GTLN, GTNN (điểm 9–10)
      r => { const a = RN(r, -9, 9), c = RN(r, -10, 20), k = R(r, 1, 4); return { t: "num", q: `Tìm giá trị lớn nhất của ${M("A = " + c + " - " + (k === 1 ? "" : k) + "|x " + (a < 0 ? "+ " + -a : "- " + a) + "|")}.`, a: c,
        lg: `Bước 1: ${M((k === 1 ? "" : k) + "|x " + (a < 0 ? "+ " + -a : "- " + a) + "| \\ge 0")} với mọi ${M("x")}.\nBước 2: Nên ${M("A \\le " + c)}; dấu bằng khi ${M("x = " + a)}.\nKết luận: GTLN của ${M("A")} là ${c}.` }; },
      r => { const xs = SH(r, [RN(r, -12, -5), RN(r, -4, 2), RN(r, 3, 12)]); const s = xs.slice().sort((u, v) => u - v); const t = v => (v < 0 ? "+ " + -v : "- " + v);
        return { t: "num", q: `Tìm giá trị nhỏ nhất của ${M("B = |x " + t(xs[0]) + "| + |x " + t(xs[1]) + "| + |x " + t(xs[2]) + "|")}.`, a: s[2] - s[0],
          lg: `Bước 1: ${M("|x " + t(s[0]) + "| + |x " + t(s[2]) + "| = |x " + t(s[0]) + "| + |" + s[2] + " - x| \\ge |x " + t(s[0]) + " + " + s[2] + " - x| = " + (s[2] - s[0]))}.\nBước 2: ${M("|x " + t(s[1]) + "| \\ge 0")}.\nBước 3: ${M("B \\ge " + (s[2] - s[0]))}, dấu bằng khi ${M("x = " + s[1])} (khi đó ${M(s[0] + " \\le x \\le " + s[2])}).\nKết luận: GTNN của ${M("B")} là ${s[2] - s[0]}.` }; }
    ]
  ];
  const G = window.GAME_DE;
  ADD.forEach((gs, i) => G["7"][1].lv[i].push(...gs));
})();
/* =====================================================================
   VẠN GIỚI TOÁN TIÊN – GÓI CÂU HỎI BÍ CẢNH "GÓC VÀ ĐƯỜNG THẲNG SONG SONG"
   LỚP 7 – CHƯƠNG III. GÓC VÀ ĐƯỜNG THẲNG SONG SONG (SGK Kết nối tri thức, tập một) – mã GAME_DE["7"][2]
   160 mẫu: cảnh giới 1–3 nhận biết (10/10/10), 4–6 thông hiểu (10/10/10), 7–9 vận dụng (20/20/20),
   10 vận dụng cao (40). Mỗi mẫu là hàm f(rng) sinh câu đổi số, hình SVG vẽ đúng số đo từng bản.
   Lời giải 2 tầng: "Bước n: <bản ngắn> ⟦<bản siêu chi tiết>⟧". q.gy = gợi ý 1 câu; q.tag = tag ẩn.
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
  const S = (ngan, ct, dt, lam, them) => ngan + " ⟦Công thức dùng: " + ct + "\nDùng thế nào: " + dt + "\nLàm chi tiết:\n" + lam.map(x => "• " + x).join("\n") + (them ? "\n" + them : "") + "⟧";
  const LG = (pt, steps, kl) => "Phân tích: " + pt + "\n" + steps.map((s, i) => "Bước " + (i + 1) + ": " + s).join("\n") + "\nKết luận: " + kl;
  const D3 = (a, arr, more) => { let d = uniq(a, arr); let k = 1; while (d.length < 3) { d = uniq(a, d.concat(more ? more(k) : [String(a) + k])); k++; } return d.slice(0, 3); };
  const MAU = [];
  const PH = (r, lo = 6, hi = 30) => { let p; do p = 5 * R(r, lo, hi); while (p > 80 && p < 100); return p; };
  const add = (lv, bai, dang, nguon, f0) => MAU.push({ lv, bai, dang, nguon, f: r => { let q, n = 0; do { q = f0(r); n++; } while (q == null && n < 50); return q; } });

  /* ---------- kí hiệu ---------- */
  const fd = v => Number.isInteger(v) ? String(v) : String(Math.round(v * 100) / 100).replace(".", "{,}");
  const W = s => "\\widehat{" + s + "}";
  const dg = v => fd(v) + "^\\circ";
  const DG = v => M(dg(v));
  const WV = (g, v) => M(W(g) + " = " + dg(v));
  const PAR = (a, b) => a + " \\mathbin{//} " + b;
  const PER = (a, b) => a + " \\perp " + b;
  const MP = (a, b) => M(PAR(a, b));
  const sub = (p, i) => p + "_" + i;            // A_1
  const ODG = v => M(dg(v));                    // phương án trắc nghiệm
  const ds3 = (a, arr) => D3(ODG(a), arr.filter(x => x > 0 && x < 360 && x !== a).map(ODG), k => [ODG(a + 5 * k)]);
  const B8 = "Bài 8. Góc ở vị trí đặc biệt. Tia phân giác của một góc";
  const B9 = "Bài 9. Hai đường thẳng song song và dấu hiệu nhận biết";
  const B10 = "Bài 10. Tiên đề Euclid. Tính chất của hai đường thẳng song song";
  const B11 = "Bài 11. Định lí và chứng minh định lí";
  const GK = "Phát triển từ đề giữa HK1 Toán 7 năm 2026–2027 trường ";
  const SGK = "Phát triển từ dạng toán SGK Toán 7 KNTT – ";
  const NMS = [["A", "B"], ["M", "N"], ["E", "F"], ["H", "K"], ["C", "D"], ["P", "Q"], ["I", "K"], ["E", "G"]];
  const LNS = [["a", "b", "c"], ["m", "n", "d"], ["a", "b", "d"], ["m", "n", "c"], ["p", "q", "d"], ["d", "d'", "c"], ["a", "a'", "t"]];
  const VTX = ["O", "A", "B", "M", "I", "K", "H"];
  const RAYS = [["x", "y", "z", "t"], ["x", "y", "m", "n"], ["a", "b", "c", "d"], ["m", "n", "p", "q"], ["x", "y", "u", "v"]];

  /* ---------- hình học toạ độ (toán học: y hướng lên) ---------- */
  const rad = d => d * Math.PI / 180;
  const r1 = x => Math.round(x * 10) / 10;
  const pol = (p, d, r) => [p[0] + r * Math.cos(rad(d)), p[1] + r * Math.sin(rad(d))];
  const dirOf = (p, q) => (Math.atan2(q[1] - p[1], q[0] - p[0]) * 180 / Math.PI + 360) % 360;
  const inter = (p, d1, q, d2) => { const u = [Math.cos(rad(d1)), Math.sin(rad(d1))], v = [Math.cos(rad(d2)), Math.sin(rad(d2))]; const den = u[0] * v[1] - u[1] * v[0]; const t = ((q[0] - p[0]) * v[1] - (q[1] - p[1]) * v[0]) / den; return [p[0] + t * u[0], p[1] + t * u[1]]; };
  const cd = (a, b) => { const x = Math.abs(((a - b) % 360 + 360) % 360); return Math.min(x, 360 - x); };
  const freeDir = (used, pref) => { let best = pref == null ? 0 : pref, bv = -1; for (let d = 0; d < 360; d += 5) { const v = Math.min(...used.map(u => cd(d, u))) - (pref == null ? 0 : cd(d, pref) * 0.05); if (v > bv) { bv = v; best = d; } } return best; };
  const NV = "#0b1f5c", CY = "#22D1FD";
  const FG = () => {
    const E = [], BB = [1e9, 1e9, -1e9, -1e9], PT = {};
    const ext = (x, y) => { BB[0] = Math.min(BB[0], x); BB[1] = Math.min(BB[1], y); BB[2] = Math.max(BB[2], x); BB[3] = Math.max(BB[3], y); };
    const X = p => r1(p[0]), Y = p => r1(-p[1]);
    const g = {
      PT,
      keep(n, p) { PT[n] = [r1(p[0]), r1(p[1])]; return g; },
      seg(p, q, o = {}) { E.push(`<line x1="${X(p)}" y1="${Y(p)}" x2="${X(q)}" y2="${Y(q)}" stroke="${o.col || NV}" stroke-width="${o.w || 1.7}"${o.dash ? ' stroke-dasharray="5 4"' : ""} stroke-linecap="round"/>`); ext(X(p), Y(p)); ext(X(q), Y(q)); return g; },
      line(p, d, l1, l2, o) { return g.seg(pol(p, d + 180, l1), pol(p, d, l2), o); },
      ray(p, d, l, o) { return g.seg(p, pol(p, d, l), o); },
      dot(p) { E.push(`<circle cx="${X(p)}" cy="${Y(p)}" r="2.2" fill="${NV}"/>`); ext(X(p), Y(p)); return g; },
      txt(p, s, o = {}) { const fs = o.fs || 12, x = X(p), y = r1(Y(p) + fs * 0.36); const n = String(s).replace(/<[^>]+>/g, "").length;
        E.push(`<text x="${x}" y="${y}" text-anchor="middle"${o.it ? ' font-style="italic"' : ""}${fs !== 12 ? ` font-size="${fs}"` : ""} fill="${o.col || NV}">${s}</text>`);
        const w = fs * 0.56 * n; ext(x - w / 2, y - fs * 0.9); ext(x + w / 2, y + fs * 0.25); return g; },
      lab(p, s, d, r = 11, o = {}) { return g.txt(pol(p, d, r), s, Object.assign({ it: true }, o)); },
      pt(n, p, used, r = 12, pref) { g.keep(n, p); g.dot(p); g.lab(p, n, freeDir(used || [], pref), r); return g; },
      vlab(n, V, secs, busy, r = 13) { let bi = 0, bs = -1; secs.forEach(([a1, a2], k) => { let b2 = a2; while (b2 <= a1) b2 += 360; if (b2 - a1 > bs) { bs = b2 - a1; bi = k; } });
        const [a1] = secs[bi], mid = a1 + bs / 2, d = busy && busy[bi] ? mid + bs / 4 : mid; g.keep(n, V); g.dot(V); g.lab(V, n, d, busy && busy[bi] ? r + 5 : r); return g; },
      sector(V, a1, a2, r, o = {}) { while (a2 <= a1) a2 += 360; const p = pol(V, a1, r), q = pol(V, a2, r);
        E.push(`<path d="M${X(V)} ${Y(V)} L${X(p)} ${Y(p)} A${r} ${r} 0 ${a2 - a1 > 180 ? 1 : 0} 0 ${X(q)} ${Y(q)} Z" fill="${o.col || CY}" fill-opacity="${o.op || 0.35}" stroke="none"/>`); return g; },
      arc(V, a1, a2, r = 13, lab, o = {}) { while (a2 <= a1) a2 += 360; if (o.fill !== false) g.sector(V, a1, a2, r, o);
        for (let i = 0; i < (o.k || 1); i++) { const rr = r + i * 3.5, p = pol(V, a1, rr), q = pol(V, a2, rr); E.push(`<path d="M${X(p)} ${Y(p)} A${rr} ${rr} 0 ${a2 - a1 > 180 ? 1 : 0} 0 ${X(q)} ${Y(q)}" fill="none" stroke="${NV}" stroke-width="1.2"/>`); }
        if (lab != null && lab !== "") { const span = a2 - a1, lr = o.lr || (r + (span < 30 ? 34 : span < 50 ? 26 : 22)); g.txt(pol(V, (a1 + a2) / 2, lr), lab, { fs: o.fs || (/^[a-z]$/.test(lab) ? 13 : 11), col: o.lc, it: /^[a-z]$/.test(lab) }); }
        return g; },
      num(V, a1, a2, s, r = 19) { while (a2 <= a1) a2 += 360; const span = a2 - a1; return g.txt(pol(V, (a1 + a2) / 2, span < 35 ? r + 8 : r), s, { fs: 10 }); },
      right(V, a1, s = 8) { const p = pol(V, a1, s), q = pol(V, a1 + 90, s), m = pol(p, a1 + 90, s);
        E.push(`<path d="M${X(V)} ${Y(V)} L${X(p)} ${Y(p)} L${X(m)} ${Y(m)} L${X(q)} ${Y(q)} Z" fill="${CY}" fill-opacity=".35" stroke="${NV}" stroke-width="1.1"/>`); return g; },
      svg(pad = 6) { const w = r1(BB[2] - BB[0] + 2 * pad), h = r1(BB[3] - BB[1] + 2 * pad);
        return `<svg viewBox="${r1(BB[0] - pad)} ${r1(BB[1] - pad)} ${w} ${h}" class="tc-fig" xmlns="http://www.w3.org/2000/svg" font-family="Times New Roman,serif" font-size="12">${E.join("")}</svg>`; }
    };
    return g;
  };
  /* Hình "chùm tia" chung gốc: rays = [[tên, hướng, dài?]], arcs = [[tia1, tia2, nhãn, {k, num}]] (cung đi ngược chiều kim đồng hồ từ tia1 đến tia2) */
  const STAR = (o) => {
    const g = FG(), O = [0, 0], L = o.L || 72, dir = {};
    o.rays.forEach(([n, d, len]) => { dir[n] = d; const l = len || L; g.ray(O, d, l); g.keep(n, pol(O, d, l)); if (n) g.lab(pol(O, d, l), n, d, 9); });
    (o.arcs || []).forEach(([a, b, lab, op]) => { op = op || {}; if (op.num) g.num(O, dir[a], dir[b], op.num); else g.arc(O, dir[a], dir[b], op.r || 13 + (op.dr || 0), lab, op); });
    if (o.right) o.right.forEach(n => g.right(O, dir[n]));
    const ds = Object.values(dir).map(d => ((d % 360) + 360) % 360).sort((p, q) => p - q), secs = ds.map((d, k) => [d, k + 1 < ds.length ? ds[k + 1] : ds[0] + 360]);
    const busy = secs.map(([a1, a2]) => (o.arcs || []).some(([p, q]) => { let x = ((dir[p] % 360) + 360) % 360, y = ((dir[q] % 360) + 360) % 360; while (y <= x) y += 360; const m = (x + y) / 2; return [m, m + 360, m - 360].some(t => t > a1 && t < a2); }));
    g.vlab(o.v || "O", O, secs, busy);
    g.dir = dir; return g;
  };
  /* Hình cát tuyến: đường thẳng c cắt a tại A (a nằm ngang), cắt b tại B (b hướng psi).
     Góc đánh số ngược chiều kim đồng hồ: 1 = giữa tia "phải" của a và tia "lên" của c; 2, 3, 4 tiếp theo.
     beta = số đo góc B_1 (mặc định = phi: a // b). mk = [["A"|"B", i, nhãn, {k}]] ; nums: ghi số 1–4 */
  const TR = (o) => {
    const phi = o.phi, beta = o.beta == null ? phi : o.beta, psi = phi - beta, h = o.h || 80;
    const g = FG(), A = [0, 0], Lc = h / Math.sin(rad(phi)), B = pol(A, phi + 180, Lc);
    const lo = Math.min(A[0], B[0]) - (o.ext || 78), hi = Math.max(A[0], B[0]) + (o.ext || 78);
    g.seg([lo, 0], [hi, 0]); const cb = Math.cos(rad(psi)); const lb1 = (B[0] - lo) / cb, lb2 = (hi - B[0]) / cb; g.line(B, psi, lb1, lb2);
    const cA = pol(A, phi, o.cl || 40), cB = pol(B, phi + 180, o.cl || 40); g.seg(cA, cB);
    const n = o.n; g.txt([hi + 9, 6], n.a, { it: true }); g.txt(pol(pol(B, psi, lb2), psi + 25, 11), n.b, { it: true }); g.txt(pol(cA, phi, 9), n.c, { it: true });
    g.keep("a+", [hi, 0]).keep("a-", [lo, 0]).keep("b+", pol(B, psi, lb2)).keep("b-", pol(B, psi + 180, lb1)).keep("c+", cA).keep("c-", cB);
    const SA = [[0, phi], [phi, 180], [180, phi + 180], [phi + 180, 360]], SB = [[psi, phi], [phi, psi + 180], [psi + 180, phi + 180], [phi + 180, psi + 360]];
    const sec = (V, i) => (V === "A" ? SA : SB)[i - 1];
    (o.mk || []).forEach(([V, i, lab, op]) => { const [a1, a2] = sec(V, i); g.arc(V === "A" ? A : B, a1, a2, 12, lab, op || {}); });
    if (o.nums !== false) ["A", "B"].forEach(V => [1, 2, 3, 4].forEach(i => { if (o.nums && o.nums !== true && !o.nums.includes(V + i)) return; const [a1, a2] = sec(V, i); g.num(V === "A" ? A : B, a1, a2, String(i), 20); }));
    g.vlab(n.A, A, SA, [1, 1, 1, 1]); g.vlab(n.B, B, SB, [1, 1, 1, 1]);
    g.A = A; g.B = B; g.psi = psi; g.sec = sec; g.lo = lo; g.hi = hi;
    return g;
  };
  // góc đánh số theo TR (phi = Â1, beta = B̂1)
  const angA = (phi, i) => i % 2 ? phi : 180 - phi;
  const angB = (beta, i) => i % 2 ? beta : 180 - beta;
  // các cặp vị trí theo TR: đồng vị A_i – B_i; so le trong A_3–B_1, A_4–B_2
  const SLT = { A3: "B1", A4: "B2", B1: "A3", B2: "A4" };

  /* ---------- các bước lập luận dùng chung (2 tầng) ---------- */
  const KB_CT = `Hai góc kề bù có tổng số đo bằng ${M("180^\\circ")}.`;
  const DD_CT = `Hai góc đối đỉnh thì bằng nhau.`;
  const PG_CT = `Tia ${M("Ot")} là tia phân giác của ${M(W("xOy"))} khi ${M("Ot")} nằm giữa ${M("Ox, Oy")} và ${M(W("xOt") + " = " + W("tOy") + " = \\dfrac{1}{2}" + W("xOy"))}.`;
  const DV_CT = `Nếu một đường thẳng cắt hai đường thẳng song song thì hai góc đồng vị bằng nhau.`;
  const SL_CT = `Nếu một đường thẳng cắt hai đường thẳng song song thì hai góc so le trong bằng nhau.`;
  const DH_CT = `Dấu hiệu nhận biết: nếu đường thẳng c cắt hai đường thẳng a, b và trong các góc tạo thành có một cặp góc so le trong bằng nhau (hoặc một cặp góc đồng vị bằng nhau) thì ${MP("a", "b")}.`;
  const sKB = (g1, g2, v1, why) => { const v2 = 180 - v1; return S(`${M(W(g1))} và ${M(W(g2))} là hai góc kề bù nên ${M(W(g2) + " = 180^\\circ - " + dg(v1) + " = " + dg(v2))}.`, KB_CT,
    why || `Hai góc chung một cạnh, hai cạnh còn lại là hai tia đối nhau nên kề bù; biết một góc thì lấy ${M("180^\\circ")} trừ đi góc đó.`,
    [`${M(W(g1) + " + " + W(g2) + " = 180^\\circ")}.`, `Thay số: ${M(dg(v1) + " + " + W(g2) + " = 180^\\circ")}.`, `${M(W(g2) + " = 180^\\circ - " + dg(v1) + " = " + dg(v2))}.`],
    `Lỗi hay gặp: nhầm kề bù (tổng bằng ${M("180^\\circ")}) với đối đỉnh (hai góc bằng nhau).`); };
  const sDD = (g1, g2, v, why) => S(`${M(W(g2) + " = " + W(g1) + " = " + dg(v))} (hai góc đối đỉnh).`, DD_CT,
    why || `Mỗi cạnh của góc này là tia đối của một cạnh của góc kia nên hai góc đối đỉnh, do đó bằng nhau.`,
    [`${M(W(g1))} và ${M(W(g2))} chung đỉnh, các cạnh của góc này là tia đối của các cạnh góc kia.`, `Vậy ${M(W(g2) + " = " + W(g1) + " = " + dg(v))}.`],
    `Mẹo nhớ: hai góc đối đỉnh "nhìn nhau qua đỉnh" như hai cánh của chữ X.`);
  const sDV = (g1, g2, v, l1, l2) => S(`Vì ${MP(l1, l2)} nên ${M(W(g2) + " = " + W(g1) + " = " + dg(v))} (hai góc đồng vị).`, DV_CT,
    `Hai góc ở cùng một "vị trí" tại hai giao điểm (cùng phía với cát tuyến, cùng phía với mỗi đường thẳng) là hai góc đồng vị; vì ${MP(l1, l2)} nên chúng bằng nhau.`,
    [`${M(W(g1))} và ${M(W(g2))} là cặp góc đồng vị.`, `${MP(l1, l2)} nên ${M(W(g2) + " = " + W(g1))}.`, `Thay số: ${M(W(g2) + " = " + dg(v))}.`],
    `Kiểm tra lại: trên hình hai góc này cùng "nhọn" hoặc cùng "tù".`);
  const sDV0 = (g1, g2, l1, l2) => S(`Vì ${MP(l1, l2)} nên ${M(W(g2) + " = " + W(g1))} (hai góc đồng vị).`, DV_CT, `${M(W(g1))} và ${M(W(g2))} cùng vị trí tương ứng ở hai giao điểm.`, [`${M(W(g1))}, ${M(W(g2))} là cặp góc đồng vị.`, `${MP(l1, l2)} nên ${M(W(g2) + " = " + W(g1))}.`]);
  const sSL = (g1, g2, v, l1, l2) => S(`Vì ${MP(l1, l2)} nên ${M(W(g2) + " = " + W(g1) + " = " + dg(v))} (hai góc so le trong).`, SL_CT,
    `Hai góc nằm giữa hai đường thẳng, ở hai phía khác nhau của cát tuyến là hai góc so le trong; vì ${MP(l1, l2)} nên chúng bằng nhau.`,
    [`${M(W(g1))} và ${M(W(g2))} nằm "trong" hai đường thẳng và ở hai bên cát tuyến: cặp góc so le trong.`, `${MP(l1, l2)} nên ${M(W(g2) + " = " + W(g1))}.`, `Thay số: ${M(W(g2) + " = " + dg(v))}.`],
    `Mẹo nhớ: so le trong tạo thành hình chữ "Z".`);
  const sPGh = (t, whole, part, vw) => S(`Vì ${M(t)} là tia phân giác của ${M(W(whole))} nên ${M(W(part) + " = " + dg(vw) + " : 2 = " + dg(vw / 2))}.`, PG_CT,
    `Tia phân giác chia góc thành hai góc bằng nhau, mỗi góc bằng một nửa góc ban đầu.`,
    [`${M(W(part) + " = \\dfrac{1}{2}" + W(whole))}.`, `Thay số: ${M(W(part) + " = \\dfrac{1}{2} \\cdot " + dg(vw) + " = " + dg(vw / 2))}.`],
    `Lỗi hay gặp: nhân đôi thay vì chia đôi.`);
  const sPGd = (t, whole, part, vp) => S(`Vì ${M(t)} là tia phân giác của ${M(W(whole))} nên ${M(W(whole) + " = 2 \\cdot " + dg(vp) + " = " + dg(2 * vp))}.`, PG_CT,
    `Góc ban đầu gấp đôi mỗi góc tạo bởi tia phân giác với một cạnh.`,
    [`${M(W(whole) + " = 2 \\cdot " + W(part))}.`, `Thay số: ${M(W(whole) + " = 2 \\cdot " + dg(vp) + " = " + dg(2 * vp))}.`],
    `Lỗi hay gặp: chia đôi thay vì nhân đôi.`);
  const sPar = (kind, g1, g2, l1, l2, c) => S(`${M(W(g1) + " = " + W(g2))}, mà hai góc này ở vị trí ${kind} nên ${MP(l1, l2)}.`, DH_CT.replace(/\bc\b/, c || "c"),
    `Kiểm tra hai góc có đúng vị trí ${kind} (đối với hai đường thẳng ${M(l1)}, ${M(l2)} và cát tuyến ${M(c || "c")}) và có bằng nhau không.`,
    [`${M(W(g1))} và ${M(W(g2))} là cặp góc ${kind}.`, `Hai góc bằng nhau nên theo dấu hiệu nhận biết, ${MP(l1, l2)}.`]);
  const sSum = (whole, p1, p2, v1, v2, t) => S(`Tia ${M(t)} nằm giữa nên ${M(W(whole) + " = " + W(p1) + " + " + W(p2) + " = " + dg(v1) + " + " + dg(v2) + " = " + dg(v1 + v2))}.`,
    `Nếu tia ${M(t)} nằm trong góc thì số đo góc lớn bằng tổng số đo hai góc nhỏ tạo bởi tia ${M(t)}.`,
    `Cộng số đo hai góc nhỏ chung cạnh ${M(t)}.`, [`${M(W(whole) + " = " + W(p1) + " + " + W(p2))}.`, `Thay số: ${M(dg(v1) + " + " + dg(v2) + " = " + dg(v1 + v2))}.`]);
  const sDiff = (part, whole, other, vw, vo, t) => S(`Tia ${M(t)} nằm giữa nên ${M(W(part) + " = " + W(whole) + " - " + W(other) + " = " + dg(vw) + " - " + dg(vo) + " = " + dg(vw - vo))}.`,
    `Nếu tia ${M(t)} nằm trong góc thì số đo góc lớn bằng tổng số đo hai góc nhỏ tạo bởi tia ${M(t)}.`,
    `Biết góc lớn và một góc nhỏ thì góc nhỏ còn lại bằng hiệu.`, [`${M(W(whole) + " = " + W(other) + " + " + W(part))}.`, `${M(W(part) + " = " + dg(vw) + " - " + dg(vo) + " = " + dg(vw - vo))}.`]);
  /* ---------- hình hai đường thẳng cắt nhau xx', yy' tại O: góc O_1 = từ Ox đến Oy, đánh số 1–4 ngược chiều kim đồng hồ ---------- */
  const XL = (r, o) => { const th = o.th == null ? R(r, -15, 15) : o.th, s1 = o.s1, nm = o.nm || ["x", "y"];
    const rays = [[nm[0], th], [nm[1], th + s1], [nm[0] + "'", th + 180], [nm[1] + "'", th + s1 + 180]];
    const arcs = (o.arcs || []).map(([i, lab, op]) => [rays[i - 1][0], rays[i % 4][0], lab, op]);
    if (o.nums !== false) [1, 2, 3, 4].forEach(i => arcs.push([rays[i - 1][0], rays[i % 4][0], "", { num: String(i) }]));
    return STAR({ v: o.v, rays, arcs, L: 66 }); };
  const xlv = (s1, i) => i % 2 ? s1 : 180 - s1;      // số đo góc O_i

  /* ======================= CẢNH GIỚI 1 – NHẬN BIẾT ======================= */
  // 01 hai góc kề bù (tia chung)
  add(1, B8, "Tính số đo góc kề bù", GK + "THCS Đồng Hỷ – Thái Nguyên (Câu 15)", r => {
    const [x, y, z] = P(r, RAYS), O = P(r, VTX), al = P(r, [25, 30, 35, 40, 45, 50, 55, 60, 65, 70, 75, 80, 100, 105, 110, 115, 120, 125, 130, 135, 140, 145, 150, 155]), sw = P(r, [0, 1]);
    const g1 = sw ? z + O + y : x + O + z, g2 = sw ? x + O + z : z + O + y;
    const g = STAR({ v: O, rays: [[x, 180], [y, 0], [z, sw ? al : 180 - al]], arcs: sw ? [[y, z, al + "°"], [z, x, "?"]] : [[z, x, al + "°"], [y, z, "?"]] });
    return { t: "num", q: `Cho hai tia ${M(O + x)}, ${M(O + y)} đối nhau và tia ${M(O + z)} như hình vẽ. Biết ${WV(g1, al)}. Tính số đo ${M(W(g2))} (đơn vị: độ).`, a: 180 - al, fig: g.svg(),
      gy: `Hai tia ${M(O + x)}, ${M(O + y)} đối nhau nên hai góc tạo với tia ${M(O + z)} là hai góc kề bù.`, c: { P: g.PT, O, x, y, z, g1: [sw ? z : x, sw ? y : z], al },
      lg: LG(`Hai góc chung cạnh ${M(O + z)}, hai cạnh còn lại đối nhau nên kề bù; tổng của chúng bằng ${DG(180)}.`, [
        S(`${M(W(g1))} và ${M(W(g2))} là hai góc kề bù.`, `Hai góc có chung một cạnh, hai cạnh còn lại là hai tia đối nhau thì là hai góc kề bù.`, `Nhìn hình: chung cạnh ${M(O + z)}, còn ${M(O + x)} và ${M(O + y)} là hai tia đối nhau.`,
          [`Cạnh chung: ${M(O + z)}.`, `Hai cạnh còn lại ${M(O + x)}, ${M(O + y)} đối nhau (tạo thành đường thẳng ${M(x + y)}).`, `Vậy ${M(W(g1))} và ${M(W(g2))} kề bù.`]),
        sKB(g1, g2, al)], `${M(W(g2) + " = " + dg(180 - al))}.`) };
  });
  // 02 hai góc đối đỉnh (đánh số)
  add(1, B8, "Nhận biết và tính góc đối đỉnh", GK + "THCS Đồi Ngô – Bắc Ninh (Câu 15)", r => {
    const O = P(r, VTX), nm = P(r, [["x", "y"], ["m", "n"], ["a", "b"], ["u", "v"]]), s1 = 5 * R(r, 6, 30), i = R(r, 1, 4), j = (i + 1) % 4 + 1, v = xlv(s1, i);
    const g = XL(r, { v: O, s1, nm, arcs: [[i, v + "°", {}], [j, "?", {}]] }), Oi = sub(O, i), Oj = sub(O, j);
    return { t: "mc", q: `Hai đường thẳng ${M(nm[0] + nm[0] + "'")} và ${M(nm[1] + nm[1] + "'")} cắt nhau tại ${M(O)} (hình vẽ). Biết ${WV(Oi, v)}. Số đo ${M(W(Oj))} là`, a: ODG(v),
      d: ds3(v, [180 - v, 2 * v, 90 - v, v + 90, Math.round(v / 2)]), fig: g.svg(),
      gy: `${M(W(Oi))} và ${M(W(Oj))} nằm đối diện nhau qua đỉnh ${M(O)}.`, c: { P: g.PT, O, nm, i, j, v },
      lg: LG(`${M(W(Oi))} và ${M(W(Oj))} có cạnh của góc này là tia đối của cạnh góc kia nên là hai góc đối đỉnh.`, [
        S(`${M(W(Oi))} và ${M(W(Oj))} là hai góc đối đỉnh.`, `Hai góc đối đỉnh là hai góc mà mỗi cạnh của góc này là tia đối của một cạnh của góc kia.`, `Đọc hai cạnh của mỗi góc trên hình rồi so sánh.`,
          [`Hai góc nằm "đối diện" nhau qua đỉnh ${M(O)}.`, `Mỗi cạnh của góc này kéo dài qua ${M(O)} thì được một cạnh của góc kia.`]),
        sDD(Oi, Oj, v)], `Chọn ${M(W(Oj) + " = " + dg(v))}.`) };
  });
  // 03 tia phân giác: tính nửa góc
  add(1, B8, "Tia phân giác – tính góc", GK + "THCS Chu Văn An – Hà Nội (Câu 8)", r => {
    const [x, y, t] = P(r, [["x", "y", "t"], ["x", "y", "m"], ["a", "b", "c"], ["m", "n", "t"], ["x", "y", "z"]]), O = P(r, VTX), w = 2 * R(r, 13, 80), th = R(r, -10, 15), ask = P(r, [0, 1]);
    const g = STAR({ v: O, rays: [[x, th], [t, th + w / 2], [y, th + w]], arcs: [[x, t, ask ? "" : "?", {}], [t, y, ask ? "?" : "", { k: 2 }], [x, y, "", { fill: false, r: 52 }]] }); g.txt(pol([0, 0], th + w * 0.78, 64), w + "°", { fs: 11 });
    const part = ask ? t + O + y : x + O + t, whole = x + O + y;
    return { t: "num", q: `Cho ${WV(whole, w)}. Vẽ tia ${M(O + t)} là tia phân giác của ${M(W(whole))}. Tính số đo ${M(W(part))} (đơn vị: độ).`, a: w / 2, fig: g.svg(),
      gy: `Tia phân giác chia góc thành hai góc bằng nhau.`, c: { P: g.PT, O, x, y, t, w, part: ask ? [t, y] : [x, t] },
      lg: LG(`Tia phân giác chia ${M(W(whole))} thành hai góc bằng nhau, mỗi góc bằng một nửa.`, [
        S(`${M(W(x + O + t) + " = " + W(t + O + y))}.`, PG_CT.replace(/Ot/g, O + t).replace(/xOy/g, whole).replace(/xOt/g, x + O + t).replace(/tOy/g, t + O + y).replace(/Ox, Oy/g, O + x + ", " + O + y), `Áp dụng định nghĩa tia phân giác cho tia ${M(O + t)}.`,
          [`${M(O + t)} nằm giữa hai cạnh ${M(O + x)} và ${M(O + y)}.`, `Hai góc ${M(W(x + O + t))} và ${M(W(t + O + y))} bằng nhau.`]),
        sPGh(O + t, whole, part, w)], `${M(W(part) + " = " + dg(w / 2))}.`) };
  });
  // 04 tiên đề Euclid – số đường thẳng song song
  add(1, B10, "Tiên đề Euclid", GK + "THCS Chu Văn An – Hà Nội (Câu 4)", r => {
    const Mn = P(r, ["A", "M", "N", "P", "Q", "K", "H", "E", "O", "I", "B", "C", "D"]), a = P(r, ["a", "b", "d", "m", "n", "d'", "c", "xy"]), ph = P(r, ["kẻ được", "vẽ được", "có"]);
    const g = FG(); g.seg([-90, 0], [90, 0]).txt([99, 6], a === "xy" ? "y" : a, { it: true }); if (a === "xy") g.txt([-99, 6], "x", { it: true });
    const Mp = [R(r, -25, 25), R(r, 34, 46)]; g.seg([-90, Mp[1]], [90, Mp[1]], { dash: true }).pt(Mn, Mp, [0, 180], 12, 90).txt([99, Mp[1] + 6], "?", {});
    const opts = ["Chỉ một đường thẳng", "Vô số đường thẳng", "Hai đường thẳng", "Không có đường thẳng nào"];
    return { t: "mc", q: `Cho điểm ${M(Mn)} nằm ngoài đường thẳng ${M(a)}. Qua ${M(Mn)} ${ph} bao nhiêu đường thẳng song song với ${M(a)}?`, a: opts[0], d: opts.slice(1), fig: g.svg(),
      gy: `Nhớ lại tiên đề Euclid về đường thẳng song song.`, c: { kind: "euclid" },
      lg: LG(`Đây chính là nội dung tiên đề Euclid.`, [
        S(`Theo tiên đề Euclid, qua ${M(Mn)} chỉ có một đường thẳng song song với ${M(a)}.`, `Tiên đề Euclid: Qua một điểm ở ngoài một đường thẳng, chỉ có một đường thẳng song song với đường thẳng đó.`,
          `Điểm ${M(Mn)} nằm ngoài ${M(a)} nên áp dụng trực tiếp tiên đề.`, [`${M(Mn + " \\notin " + (a === "xy" ? "xy" : a))}.`, `Có ít nhất một đường thẳng qua ${M(Mn)} song song với ${M(a)} (vẽ được bằng ê ke).`, `Tiên đề khẳng định không có đường thẳng thứ hai như vậy.`],
          `Lỗi hay gặp: chọn "vô số" vì nhầm với số đường thẳng đi qua một điểm.`)], `Chọn: chỉ một đường thẳng.`) };
  });
  // 05 nhận biết cặp góc so le trong (đánh số)
  add(1, B9, "Nhận biết cặp góc so le trong", GK + "THCS Đồng Hỷ – Thái Nguyên (Câu 11)", r => {
    const [A, B] = P(r, NMS), [a, b, c] = P(r, LNS), phi = PH(r, 8, 28), k = P(r, ["A3", "A4", "B1", "B2"]);
    const V = k[0], i = +k[1], W2 = SLT[k], Vn = V === "A" ? A : B, On = V === "A" ? B : A;
    const g = TR({ phi, n: { a, b, c, A, B }, mk: [[V, i, ""]] });
    const ans = sub(W2[0] === "A" ? A : B, W2[1]), all = [1, 2, 3, 4].map(j => M(W(sub(On, j))));
    return { t: "mc", q: `Đường thẳng ${M(c)} cắt hai đường thẳng ${M(a)}, ${M(b)} lần lượt tại ${M(A)}, ${M(B)} (hình vẽ). Góc so le trong với ${M(W(sub(Vn, i)))} là`, a: M(W(ans)), d: all.filter(x => x !== M(W(ans))), fig: g.svg(),
      gy: `Góc so le trong nằm giữa hai đường thẳng ${M(a)}, ${M(b)} và ở phía bên kia của ${M(c)}.`, c: { P: g.PT, A, B, k, ans: W2 },
      lg: LG(`Hai góc so le trong: cùng nằm "trong" dải giữa ${M(a)} và ${M(b)}, ở hai phía khác nhau của cát tuyến ${M(c)}.`, [
        S(`${M(W(sub(Vn, i)))} nằm trong dải giữa ${M(a)} và ${M(b)}.`, `Cặp góc so le trong: hai góc ở hai giao điểm khác nhau, cùng nằm giữa hai đường thẳng và ở hai phía khác nhau của cát tuyến.`,
          `Xác định vị trí của ${M(W(sub(Vn, i)))} so với ${M(a)}, ${M(b)} và ${M(c)}.`, [`Tại ${M(Vn)} có bốn góc; ${M(W(sub(Vn, i)))} là góc quay vào phía đường thẳng còn lại.`, `Hai góc ở ${M(On)} quay vào trong là ${M(W(sub(On, V === "A" ? 1 : 3)))} và ${M(W(sub(On, V === "A" ? 2 : 4)))}.`]),
        S(`Góc ở ${M(On)} nằm trong và ở phía bên kia của ${M(c)} là ${M(W(ans))}.`, `Mẹo nhận dạng: hai góc so le trong tạo thành hình chữ "Z" (hoặc chữ "Z" ngược).`,
          `Trong hai góc "trong" ở ${M(On)}, chọn góc nằm khác phía với ${M(W(sub(Vn, i)))} đối với ${M(c)}.`, [`Đi theo chữ "Z": từ ${M(W(sub(Vn, i)))} theo cát tuyến sang ${M(On)}, rẽ sang phía còn lại.`, `Góc nhận được là ${M(W(ans))}.`],
          `Lỗi hay gặp: chọn góc đồng vị (cùng phía với cát tuyến).`)], `Chọn ${M(W(ans))}.`) };
  });
  // 06 nhận biết cặp góc đồng vị
  add(1, B9, "Nhận biết cặp góc đồng vị", GK + "THCS Tân Bình – Hải Phòng", r => {
    const [A, B] = P(r, NMS), [a, b, c] = P(r, LNS), phi = PH(r, 8, 28), V = P(r, ["A", "B"]), i = R(r, 1, 4);
    const Vn = V === "A" ? A : B, On = V === "A" ? B : A, g = TR({ phi, beta: phi + P(r, [0, 0, -10, 10]), n: { a, b, c, A, B }, mk: [[V, i, ""]] });
    const ans = M(W(sub(On, i))), all = [1, 2, 3, 4].map(j => M(W(sub(On, j))));
    const pos = ["phía trên – bên phải", "phía trên – bên trái", "phía dưới – bên trái", "phía dưới – bên phải"][i - 1];
    return { t: "mc", q: `Đường thẳng ${M(c)} cắt hai đường thẳng ${M(a)}, ${M(b)} lần lượt tại ${M(A)}, ${M(B)} (hình vẽ). Góc đồng vị với ${M(W(sub(Vn, i)))} là`, a: ans, d: all.filter(x => x !== ans), fig: g.svg(),
      gy: `Góc đồng vị ở cùng "vị trí" tại giao điểm còn lại.`, c: { P: g.PT, A, B, V, i },
      lg: LG(`Hai góc đồng vị có vị trí giống nhau ở hai giao điểm: cùng phía đối với cát tuyến ${M(c)} và cùng phía đối với đường thẳng chứa cạnh.`, [
        S(`${M(W(sub(Vn, i)))} nằm ở vị trí ${pos} tại ${M(Vn)}.`, `Cặp góc đồng vị: hai góc ở hai giao điểm, có vị trí tương ứng giống nhau (cùng phía với cát tuyến, cùng ở trên hoặc cùng ở dưới đường thẳng chứa đỉnh).`,
          `Xác định vị trí của góc đã cho so với cát tuyến và đường thẳng qua ${M(Vn)}.`, [`Tại ${M(Vn)}, các góc được đánh số 1, 2, 3, 4 ngược chiều kim đồng hồ bắt đầu từ góc trên – phải.`, `Góc số ${i} ở vị trí ${pos}.`]),
        S(`Góc ở ${M(On)} có cùng vị trí ${pos} là ${ans}.`, `Mẹo nhận dạng: hai góc đồng vị tạo thành hình chữ "F".`, `Tịnh tiến góc đã cho dọc theo cát tuyến đến ${M(On)}.`,
          [`Tại ${M(On)} góc ở vị trí ${pos} cũng mang số ${i}.`, `Vậy góc đồng vị là ${ans}.`], `Lỗi hay gặp: nhầm với góc so le trong (hai phía khác nhau của cát tuyến).`)], `Chọn ${ans}.`) };
  });
  // 07 tính góc đồng vị khi a // b
  add(1, B10, "Tính chất hai đường thẳng song song – góc đồng vị", SGK + B10, r => {
    const [A, B] = P(r, NMS), [a, b, c] = P(r, LNS), phi = PH(r, 6, 30), V = P(r, ["A", "B"]), i = R(r, 1, 4), v = angA(phi, i);
    const Vn = V === "A" ? A : B, On = V === "A" ? B : A, Oo = V === "A" ? "B" : "A";
    const g = TR({ phi, n: { a, b, c, A, B }, mk: [[V, i, v + "°"], [Oo, i, "?"]] });
    return { t: "num", q: `Cho hình vẽ, biết ${MP(a, b)} và ${WV(sub(Vn, i), v)}. Tính số đo ${M(W(sub(On, i)))} (đơn vị: độ).`, a: v, fig: g.svg(),
      gy: `${M(W(sub(Vn, i)))} và ${M(W(sub(On, i)))} là hai góc đồng vị.`, c: { P: g.PT, A, B, V, i, v, ask: [Oo, i] },
      lg: LG(`Hai góc cùng số ${i} ở hai giao điểm là cặp góc đồng vị; ${MP(a, b)} nên chúng bằng nhau.`, [
        S(`${M(W(sub(Vn, i)))} và ${M(W(sub(On, i)))} là cặp góc đồng vị.`, `Cặp góc đồng vị: ở hai giao điểm, cùng vị trí tương ứng (hình chữ "F").`, `Hai góc cùng nằm ${["trên – phải", "trên – trái", "dưới – trái", "dưới – phải"][i - 1]} tại mỗi giao điểm.`,
          [`Tại ${M(Vn)} và ${M(On)}, góc số ${i} có cùng vị trí.`]),
        sDV(sub(Vn, i), sub(On, i), v, a, b)], `${M(W(sub(On, i)) + " = " + dg(v))}.`) };
  });
  // 08 dấu hiệu nhận biết hai đường thẳng song song
  add(1, B9, "Dấu hiệu nhận biết hai đường thẳng song song", GK + "THCS Phú Diễn – Hà Nội (Câu 5)", r => {
    const [A, B] = P(r, NMS), [a, b, c] = P(r, LNS), phi = PH(r, 7, 29), kind = P(r, ["so le trong", "đồng vị"]);
    const k = kind === "đồng vị" ? (() => { const i = R(r, 1, 4); return ["A" + i, "B" + i]; })() : P(r, [["A3", "B1"], ["A4", "B2"]]);
    const v = angA(phi, +k[0][1]), g = TR({ phi, n: { a, b, c, A, B }, nums: false, mk: [["A", +k[0][1], v + "°"], ["B", +k[1][1], v + "°"]] });
    const opts = [MP(a, b), M(PER(a, b)), MP(c, a), MP(c, b)];
    return { t: "mc", q: `Trên hình vẽ, đường thẳng ${M(c)} cắt hai đường thẳng ${M(a)}, ${M(b)} và tạo thành một cặp góc ${kind} cùng bằng ${DG(v)}. Khẳng định nào sau đây đúng?`, a: opts[0], d: opts.slice(1), fig: g.svg(),
      gy: `Nhớ dấu hiệu nhận biết hai đường thẳng song song qua cặp góc ${kind}.`, c: { P: g.PT, k, v, kind, ln: [a, b, c], A, B },
      lg: LG(`Hình có một cặp góc ${kind} bằng nhau – đúng điều kiện của dấu hiệu nhận biết hai đường thẳng song song.`, [
        S(`Hai góc được đánh dấu là cặp góc ${kind} và cùng bằng ${DG(v)}.`, `${kind === "đồng vị" ? "Cặp góc đồng vị: cùng vị trí tương ứng tại hai giao điểm (chữ F)." : "Cặp góc so le trong: cùng nằm giữa hai đường thẳng, ở hai phía của cát tuyến (chữ Z)."}`,
          `Đọc vị trí hai góc trên hình và số đo ghi trên hình.`, [`Hai góc ở hai giao điểm khác nhau của ${M(c)} với ${M(a)} và ${M(b)}.`, `Hai số đo bằng nhau: ${DG(v)}.`]),
        S(`Theo dấu hiệu nhận biết, ${MP(a, b)}.`, DH_CT, `Có một cặp góc ${kind} bằng nhau nên kết luận được hai đường thẳng ${M(a)}, ${M(b)} song song.`,
          [`Cát tuyến ${M(c)} cắt cả ${M(a)} và ${M(b)} nên ${M(c)} không song song với ${M(a)} hay ${M(b)}.`, `${M(a)} và ${M(b)} song song chứ không vuông góc.`, `Vậy ${MP(a, b)}.`])], `Chọn ${MP(a, b)}.`) };
  });
  // 09 đúng/sai: hai góc đối đỉnh (đánh số)
  add(1, B8, "Nhận biết hai góc đối đỉnh", GK + "THCS Đồng Hỷ – Thái Nguyên (Câu 7)", r => {
    const O = P(r, VTX), nm = P(r, [["x", "y"], ["m", "n"], ["a", "b"], ["u", "v"], ["z", "t"]]), s1 = 5 * R(r, 7, 29), tr = P(r, [0, 1]);
    const [i, j] = tr ? P(r, [[1, 3], [2, 4], [3, 1], [4, 2]]) : P(r, [[1, 2], [2, 3], [3, 4], [1, 4], [2, 1], [4, 3]]);
    const g = XL(r, { v: O, s1, nm, arcs: [[i, "", {}], [j, "", { k: 2 }]] });
    return { t: "tf", q: `Hai đường thẳng ${M(nm[0] + nm[0] + "'")} và ${M(nm[1] + nm[1] + "'")} cắt nhau tại ${M(O)} (hình vẽ). Khẳng định: "${M(W(sub(O, i)))} và ${M(W(sub(O, j)))} là hai góc đối đỉnh". Đúng hay sai?`, a: !!tr, fig: g.svg(),
      gy: `Hai góc đối đỉnh: mỗi cạnh của góc này là tia đối của một cạnh của góc kia.`, c: { P: g.PT, O, nm, i, j },
      lg: LG(`Kiểm tra từng cạnh của hai góc xem có là tia đối nhau không.`, [
        S(tr ? `Hai góc nằm đối diện nhau qua ${M(O)}: cạnh của góc này là tia đối của cạnh góc kia.` : `Hai góc có chung một cạnh (nằm cạnh nhau), không phải đối đỉnh – đây là hai góc kề bù.`,
          `Hai góc đối đỉnh là hai góc mà mỗi cạnh của góc này là tia đối của một cạnh của góc kia.`, `So sánh các cạnh của ${M(W(sub(O, i)))} và ${M(W(sub(O, j)))}.`,
          tr ? [`Hai góc không có cạnh chung.`, `Kéo dài các cạnh của ${M(W(sub(O, i)))} qua ${M(O)} được đúng các cạnh của ${M(W(sub(O, j)))}.`] : [`Hai góc có chung một cạnh.`, `Hai cạnh còn lại là hai tia đối nhau nên hai góc kề bù.`],
          `Mẹo nhớ: góc đối đỉnh của góc số 1 là góc số 3, của góc số 2 là góc số 4.`)], tr ? `Khẳng định ĐÚNG.` : `Khẳng định SAI (hai góc đó kề bù).`) };
  });
  // 10 định lí: giả thiết – kết luận
  add(1, B11, "Giả thiết và kết luận của định lí", GK + "THCS Tiên Du 1 – Bắc Ninh (Câu 16)", r => {
    const [a, b, c] = P(r, LNS), O = P(r, VTX), [x, y, t] = P(r, [["x", "y", "t"], ["m", "n", "z"], ["x", "y", "m"]]);
    const T = [
      [`${M(W(sub(O, 1)))} và ${M(W(sub(O, 3)))} là hai góc đối đỉnh`, `${M(W(sub(O, 1)) + " = " + W(sub(O, 3)))}`],
      [`hai đường thẳng phân biệt ${M(a)}, ${M(b)} cùng vuông góc với ${M(c)}`, `${MP(a, b)}`],
      [`đường thẳng ${M(c)} cắt hai đường thẳng song song ${M(a)}, ${M(b)}`, `hai góc so le trong bằng nhau`],
      [`${M(W(x + O + t))} và ${M(W(t + O + y))} là hai góc kề bù`, `${M(W(x + O + t) + " + " + W(t + O + y) + " = 180^\\circ")}`],
      [`${M(c)} vuông góc với ${M(a)} và ${MP(a, b)}`, `${M(PER(c, b))}`],
      [`tia ${M(O + t)} là tia phân giác của ${M(W(x + O + y))}`, `${M(W(x + O + t) + " = " + W(t + O + y))}`],
      [`hai đường thẳng phân biệt ${M(a)}, ${M(b)} cùng song song với ${M(c)}`, `${MP(a, b)}`],
      [`đường thẳng ${M(c)} cắt ${M(a)}, ${M(b)} và có một cặp góc đồng vị bằng nhau`, `${MP(a, b)}`]];
    const k = R(r, 0, 7), ask = P(r, ["giả thiết", "kết luận"]), ph = P(r, [0, 1]), [gt, kl] = T[k];
    const ans = ask === "giả thiết" ? gt : kl, oth = ask === "giả thiết" ? kl : gt;
    const pool = T.filter((_, j) => j !== k).map(p => ask === "giả thiết" ? p[0] : p[1]).filter(s => s !== ans && s !== oth);
    const d = [oth, ...SH(r, [...new Set(pool)]).slice(0, 2)];
    return { t: "mc", q: ph ? `Phần ${ask} của định lí "Nếu ${gt} thì ${kl}" là` : `Cho định lí: "Nếu ${gt} thì ${kl}". ${ask === "giả thiết" ? "Giả thiết" : "Kết luận"} của định lí là`, a: ans, d,
      gy: `Phần nằm giữa "Nếu" và "thì" là giả thiết, phần sau "thì" là kết luận.`, c: { k, ask, gt, kl },
      lg: LG(`Định lí phát biểu dạng "Nếu … thì …": điều đã cho (giả thiết) đứng sau "Nếu", điều suy ra (kết luận) đứng sau "thì".`, [
        S(`Tách định lí thành hai phần theo từ "Nếu" và "thì".`, `Định lí thường phát biểu dạng "Nếu A thì B": A là giả thiết (GT), B là kết luận (KL).`, `Gạch chân phần sau "Nếu" và phần sau "thì".`,
          [`Sau "Nếu": ${gt}.`, `Sau "thì": ${kl}.`]),
        S(`${ask === "giả thiết" ? "Giả thiết" : "Kết luận"}: ${ans}.`, `GT là điều cho biết; KL là điều cần suy ra.`, `Đề hỏi ${ask} nên lấy phần ${ask === "giả thiết" ? "sau \"Nếu\"" : "sau \"thì\""}.`,
          [`${ask === "giả thiết" ? "GT" : "KL"}: ${ans}.`], `Lỗi hay gặp: đảo ngược giả thiết và kết luận.`)], `Chọn: ${ans}.`) };
  });
  /* ======================= CẢNH GIỚI 2 – NHẬN BIẾT ======================= */
  // 11 hai đường thẳng cắt nhau: góc kề bù
  add(2, B8, "Hai đường thẳng cắt nhau – góc kề bù", GK + "THCS Lê Quý Đôn – Bắc Ninh (Câu 11)", r => {
    const O = P(r, VTX), nm = P(r, [["x", "y"], ["m", "n"], ["a", "b"], ["u", "v"]]), s1 = 5 * R(r, 6, 30), i = R(r, 1, 4), j = P(r, [i % 4 + 1, (i + 2) % 4 + 1]), v = xlv(s1, i);
    if (s1 === 90) return null;
    const g = XL(r, { v: O, s1, nm, arcs: [[i, v + "°", {}], [j, "?", {}]] }), Oi = sub(O, i), Oj = sub(O, j);
    return { t: "num", q: `Hai đường thẳng ${M(nm[0] + nm[0] + "'")}, ${M(nm[1] + nm[1] + "'")} cắt nhau tại ${M(O)} như hình vẽ. Biết ${WV(Oi, v)}. Tính ${M(W(Oj))} (đơn vị: độ).`, a: 180 - v, fig: g.svg(),
      gy: `${M(W(Oi))} và ${M(W(Oj))} có chung một cạnh, hai cạnh còn lại đối nhau.`, c: { P: g.PT, O, nm, i, j, v },
      lg: LG(`Hai góc nằm cạnh nhau tạo bởi hai đường thẳng cắt nhau là hai góc kề bù.`, [
        S(`${M(W(Oi))} và ${M(W(Oj))} là hai góc kề bù.`, `Hai góc có chung một cạnh, hai cạnh còn lại là hai tia đối nhau thì kề bù.`, `Quan sát hai góc trên hình.`, [`Hai góc nằm cạnh nhau, chung một cạnh.`, `Hai cạnh còn lại nằm trên cùng một đường thẳng, ngược hướng nhau.`]),
        sKB(Oi, Oj, v)], `${M(W(Oj) + " = " + dg(180 - v))}.`) };
  });
  // 12 tia phân giác: tính góc lớn
  add(2, B8, "Tia phân giác – tính góc ban đầu", GK + "THCS Tiên Du 1 – Bắc Ninh (Câu 13)", r => {
    const [x, y, t] = P(r, [["x", "y", "z"], ["x", "y", "t"], ["m", "n", "p"], ["a", "b", "c"], ["x", "y", "m"]]), O = P(r, VTX), p = R(r, 14, 80), th = R(r, -10, 15), ask = P(r, [0, 1]);
    const g = STAR({ v: O, rays: [[x, th], [t, th + p], [y, th + 2 * p]], arcs: [[x, t, ask ? p + "°" : "", {}], [t, y, ask ? "" : p + "°", { k: 2 }], [x, y, "", { fill: false, r: 52 }]] });
    g.txt(pol([0, 0], th + p * 1.55, 64), "?", { fs: 12 });
    const part = ask ? x + O + t : t + O + y, whole = x + O + y;
    return { t: "num", q: `Tia ${M(O + t)} là tia phân giác của ${M(W(whole))}. Biết ${WV(part, p)}. Tính số đo ${M(W(whole))} (đơn vị: độ).`, a: 2 * p, fig: g.svg(),
      gy: `Góc ban đầu gấp đôi mỗi góc nhỏ tạo bởi tia phân giác.`, c: { P: g.PT, O, x, y, t, p, part: ask ? [x, t] : [t, y] },
      lg: LG(`Tia phân giác chia ${M(W(whole))} thành hai góc bằng nhau, nên ${M(W(whole))} gấp đôi ${M(W(part))}.`, [
        S(`${M(W(x + O + t) + " = " + W(t + O + y) + " = " + dg(p))}.`, `Tia phân giác của một góc chia góc đó thành hai góc bằng nhau.`, `Áp dụng cho tia ${M(O + t)}.`, [`${M(W(x + O + t) + " = " + W(t + O + y))}.`, `Mà ${WV(part, p)} nên cả hai góc đều bằng ${DG(p)}.`]),
        sPGd(O + t, whole, part, p)], `${M(W(whole) + " = " + dg(2 * p))}.`) };
  });
  // 13 tính góc so le trong khi a // b
  add(2, B10, "Tính chất hai đường thẳng song song – góc so le trong", SGK + B10, r => {
    const [A, B] = P(r, NMS), [a, b, c] = P(r, LNS), phi = PH(r, 6, 30), k = P(r, ["A3", "A4", "B1", "B2"]), k2 = SLT[k];
    const nmV = X => X === "A" ? A : B, g1 = sub(nmV(k[0]), k[1]), g2 = sub(nmV(k2[0]), k2[1]), v = angA(phi, +k[1]);
    const g = TR({ phi, n: { a, b, c, A, B }, mk: [[k[0], +k[1], v + "°"], [k2[0], +k2[1], "?"]] });
    return { t: "num", q: `Cho hình vẽ, biết ${MP(a, b)} và ${WV(g1, v)}. Tính số đo ${M(W(g2))} (đơn vị: độ).`, a: v, fig: g.svg(),
      gy: `${M(W(g1))} và ${M(W(g2))} tạo thành hình chữ Z.`, c: { P: g.PT, A, B, k, k2, v },
      lg: LG(`Hai góc nằm giữa ${M(a)}, ${M(b)} và ở hai phía của ${M(c)} là hai góc so le trong; ${MP(a, b)} nên chúng bằng nhau.`, [
        S(`${M(W(g1))} và ${M(W(g2))} là cặp góc so le trong.`, `Cặp góc so le trong: ở hai giao điểm, cùng nằm giữa hai đường thẳng, ở hai phía khác nhau của cát tuyến.`, `Xác định vị trí hai góc trên hình.`,
          [`Cả hai góc đều nằm giữa ${M(a)} và ${M(b)}.`, `Một góc ở bên trái, một góc ở bên phải cát tuyến ${M(c)}.`]),
        sSL(g1, g2, v, a, b)], `${M(W(g2) + " = " + dg(v))}.`) };
  });
  // 14 nhận biết góc kề bù (tên theo tia)
  add(2, B8, "Nhận biết hai góc kề bù", GK + "THCS Lê Quý Đôn – Bắc Ninh (Câu 11)", r => {
    const O = P(r, VTX), [x, y, z, t] = P(r, RAYS), dt = R(r, 25, 70), dz = dt + R(r, 35, 80);
    const g = STAR({ v: O, rays: [[x, 180], [y, 0], [z, dz], [t, dt]] });
    const A = [[x, z], [x, t], [z, y], [t, y]], kb = { 0: 2, 1: 3, 2: 0, 3: 1 }, k = R(r, 0, 3), nm = p => p[0] + O + p[1];
    const ans = A[kb[k]], pool = [...A.filter((_, j) => j !== k && j !== kb[k]), [z, t]];
    return { t: "mc", q: `Cho hình vẽ, hai tia ${M(O + x)} và ${M(O + y)} đối nhau. Góc kề bù với ${M(W(nm(A[k])))} là`, a: M(W(nm(ans))), d: pool.map(p => M(W(nm(p)))), fig: g.svg(),
      gy: `Tìm góc có chung một cạnh với ${M(W(nm(A[k])))}, cạnh còn lại là tia đối của cạnh kia.`, c: { P: g.PT, O, g1: A[k], opts: [ans, ...pool] },
      lg: LG(`Hai góc kề bù: chung một cạnh, hai cạnh còn lại là hai tia đối nhau (${M(O + x)} và ${M(O + y)}).`, [
        S(`${M(W(nm(A[k])))} có hai cạnh ${M(O + A[k][0])}, ${M(O + A[k][1])}.`, `Hai góc kề bù là hai góc có chung một cạnh, hai cạnh còn lại là hai tia đối nhau.`, `Trong hai cạnh của góc đã cho, một cạnh nằm trên đường thẳng ${M(x + y)}; góc cần tìm giữ cạnh kia và thay cạnh này bằng tia đối của nó.`,
          [`Cạnh nằm trên ${M(x + y)} là ${M(O + (A[k].includes(x) ? x : y))}, tia đối của nó là ${M(O + (A[k].includes(x) ? y : x))}.`, `Cạnh giữ lại (cạnh chung) là ${M(O + (A[k].includes(x) ? A[k][1] : A[k][0]))}.`]),
        S(`Góc kề bù với ${M(W(nm(A[k])))} là ${M(W(nm(ans)))}.`, `Hai góc kề bù có tổng ${DG(180)}.`, `Ghép cạnh chung với tia đối vừa tìm.`, [`Góc tạo bởi ${M(O + ans[0])} và ${M(O + ans[1])} là ${M(W(nm(ans)))}.`, `Các góc còn lại hoặc không chung cạnh, hoặc hai cạnh kia không đối nhau.`],
          `Lỗi hay gặp: chọn góc chỉ "nằm cạnh" mà hai cạnh còn lại không đối nhau.`)], `Chọn ${M(W(nm(ans)))}.`) };
  });
  // 15 hai đường thẳng cùng vuông góc với đường thẳng thứ ba
  add(2, B9, "Hai đường thẳng cùng vuông góc với đường thẳng thứ ba", GK + "THCS Đồi Ngô – Bắc Ninh (tự luận)", r => {
    const [a, b, c] = P(r, LNS), [A, B] = P(r, NMS), th = R(r, -12, 12);
    const g = FG(), Ap = [0, 0], Bp = pol(Ap, th - 90, 78); g.line(Ap, th + 90, 92, 32).line(Ap, th, 85, 85).line(Bp, th, 85, 85);
    g.right(Ap, th).right(Bp, th).txt(pol(pol(Ap, th, 85), th, 9), a, { it: true }).txt(pol(pol(Bp, th, 85), th, 9), b, { it: true }).txt(pol(Ap, th + 90, 40), c, { it: true });
    g.keep("a+", pol(Ap, th, 85)).keep("a-", pol(Ap, th + 180, 85)).keep("b+", pol(Bp, th, 85)).keep("b-", pol(Bp, th + 180, 85)).keep("c+", pol(Ap, th + 90, 32)).keep("c-", pol(Ap, th - 90, 92));
    g.vlab(A, Ap, [[th + 90, th + 180]], null).vlab(B, Bp, [[th + 90, th + 180]], null);
    const o = [MP(a, b), M(PER(a, b)), `${M(a)} cắt ${M(b)}`, `${M(a)} trùng ${M(b)}`];
    return { t: "mc", q: P(r, [`Cho hình vẽ: ${M(PER(a, c))} tại ${M(A)}, ${M(PER(b, c))} tại ${M(B)}. Khẳng định nào sau đây đúng?`, `Hai đường thẳng ${M(a)}, ${M(b)} cùng vuông góc với ${M(c)} lần lượt tại ${M(A)}, ${M(B)} (hình vẽ). Quan hệ giữa ${M(a)} và ${M(b)} là`, `Trên hình, ${M(a)} vuông góc với ${M(c)} tại ${M(A)} và ${M(b)} vuông góc với ${M(c)} tại ${M(B)}. Chọn khẳng định đúng.`]), a: o[0], d: o.slice(1), fig: g.svg(),
      gy: `Hai đường thẳng phân biệt cùng vuông góc với một đường thẳng thứ ba thì có quan hệ gì?`, c: { P: g.PT, ln: [a, b, c] },
      lg: LG(`${M(a)} và ${M(b)} phân biệt, cùng vuông góc với ${M(c)}.`, [
        S(`${M(PER(a, c))}, ${M(PER(b, c))} nên ${MP(a, b)}.`, `Hai đường thẳng phân biệt cùng vuông góc với một đường thẳng thứ ba thì chúng song song với nhau.`, `${M(a)}, ${M(b)} đi qua hai điểm khác nhau ${M(A)}, ${M(B)} của ${M(c)} nên phân biệt.`,
          [`Tại ${M(A)}: góc giữa ${M(a)} và ${M(c)} bằng ${DG(90)}.`, `Tại ${M(B)}: góc giữa ${M(b)} và ${M(c)} bằng ${DG(90)}.`, `Hai góc ${DG(90)} này ở vị trí đồng vị, bằng nhau nên ${MP(a, b)}.`])], `Chọn ${MP(a, b)}.`) };
  });
  // 16 đường thẳng vuông góc với một trong hai đường thẳng song song
  add(2, B10, "Vuông góc với một trong hai đường thẳng song song", GK + "THCS Tiên Du 1 – Bắc Ninh (Câu 15)", r => {
    const [a, b, c] = P(r, LNS), [A, B] = P(r, NMS), th = R(r, -12, 12);
    const g = FG(), Ap = [0, 0], Bp = pol(Ap, th - 90, 78); g.line(Ap, th + 90, 92, 32).line(Ap, th, 85, 85).line(Bp, th, 85, 85);
    g.right(Ap, th).txt(pol(Bp, th + 45, 18), "?", {}).txt(pol(pol(Ap, th, 85), th, 9), a, { it: true }).txt(pol(pol(Bp, th, 85), th, 9), b, { it: true }).txt(pol(Ap, th + 90, 40), c, { it: true });
    g.keep("a+", pol(Ap, th, 85)).keep("a-", pol(Ap, th + 180, 85)).keep("b+", pol(Bp, th, 85)).keep("b-", pol(Bp, th + 180, 85)).keep("c+", pol(Ap, th + 90, 32)).keep("c-", pol(Ap, th - 90, 92));
    g.vlab(A, Ap, [[th + 90, th + 180]], null).vlab(B, Bp, [[th + 90, th + 180]], null);
    const o = [M(PER(c, b)), MP(c, b), `${M(c)} trùng ${M(b)}`, `${M(c)} tạo với ${M(b)} góc ${DG(45)}`];
    return { t: "mc", q: P(r, [`Cho ${MP(a, b)}, đường thẳng ${M(c)} vuông góc với ${M(a)} tại ${M(A)} và cắt ${M(b)} tại ${M(B)} (hình vẽ). Khi đó`, `Trên hình, ${MP(a, b)} và ${M(PER(c, a))} tại ${M(A)}; ${M(c)} cắt ${M(b)} tại ${M(B)}. Khẳng định nào sau đây đúng?`, `Đường thẳng ${M(c)} cắt hai đường thẳng song song ${M(a)}, ${M(b)} lần lượt tại ${M(A)}, ${M(B)}, biết góc giữa ${M(c)} và ${M(a)} bằng ${DG(90)}. Chọn khẳng định đúng.`]), a: o[0], d: o.slice(1), fig: g.svg(),
      gy: `Một đường thẳng vuông góc với một trong hai đường thẳng song song thì nó cũng vuông góc với đường thẳng kia.`, c: { P: g.PT, ln: [a, b, c] },
      lg: LG(`Dùng tính chất: đường thẳng vuông góc với một trong hai đường thẳng song song thì vuông góc với đường thẳng còn lại.`, [
        S(`${MP(a, b)} và ${M(PER(c, a))} nên ${M(PER(c, b))}.`, `Nếu một đường thẳng vuông góc với một trong hai đường thẳng song song thì nó cũng vuông góc với đường thẳng kia.`, `Góc giữa ${M(c)} và ${M(a)} bằng ${DG(90)}; góc giữa ${M(c)} và ${M(b)} tại ${M(B)} là góc đồng vị với nó.`,
          [`Góc giữa ${M(c)} và ${M(a)} tại ${M(A)} bằng ${DG(90)}.`, `${MP(a, b)} nên góc đồng vị tại ${M(B)} cũng bằng ${DG(90)}.`, `Vậy ${M(PER(c, b))}.`])], `Chọn ${M(PER(c, b))}.`) };
  });
  // 17 điền khuyết tiên đề Euclid
  add(2, B10, "Tiên đề Euclid – điền khuyết", GK + "THCS Đa Phước – TP HCM (Câu 6)", r => {
    const Mn = P(r, ["A", "M", "N", "P", "Q", "K", "H", "E", "O", "I", "B", "C", "D"]), a = P(r, ["a", "b", "d", "m", "n", "d'", "c", "xy"]), ph = P(r, [0, 1]);
    const g = FG(); g.seg([-90, 0], [90, 0]).txt([99, 6], a === "xy" ? "y" : a, { it: true }); if (a === "xy") g.txt([-99, 6], "x", { it: true });
    g.seg([-90, 40], [90, 40], { dash: true }).pt(Mn, [R(r, -20, 20), 40], [0, 180], 12, 90);
    return { t: "fill", q: ph ? `Kéo thẻ vào ô trống: Qua điểm ${M(Mn)} nằm ngoài đường thẳng ${M(a)}, [[1]] đường thẳng song song với ${M(a)}. Khẳng định này là nội dung của [[2]].`
      : `Điểm ${M(Mn)} không thuộc đường thẳng ${M(a)}. Điền vào chỗ trống: Qua ${M(Mn)} [[1]] đường thẳng song song với ${M(a)} (theo [[2]]).`,
      slots: ["chỉ có một", "tiên đề Euclid"], extra: ["có vô số", "có hai", "dấu hiệu nhận biết hai đường thẳng song song", "tính chất hai góc đối đỉnh"], fig: g.svg(),
      gy: `Tiên đề Euclid nói về số đường thẳng song song kẻ được qua một điểm.`, c: { kind: "euclid" },
      lg: LG(`Đây là phát biểu của tiên đề Euclid về đường thẳng song song.`, [
        S(`Qua ${M(Mn)} chỉ có một đường thẳng song song với ${M(a)}.`, `Tiên đề Euclid: Qua một điểm ở ngoài một đường thẳng, chỉ có một đường thẳng song song với đường thẳng đó.`, `${M(Mn)} nằm ngoài ${M(a)} nên áp dụng được tiên đề.`, [`Ô thứ nhất: "chỉ có một".`, `Ô thứ hai: "tiên đề Euclid".`],
          `Lỗi hay gặp: nhầm với dấu hiệu nhận biết (dấu hiệu nói về cặp góc so le trong, đồng vị).`)], `Ô 1: chỉ có một; ô 2: tiên đề Euclid.`) };
  });
  // 18 đúng/sai: các tính chất, dấu hiệu
  add(2, B10, "Phát biểu tính chất – đúng hay sai", GK + "THCS Tiên Du 1 – Bắc Ninh (Câu 15)", r => {
    const [a, b, c] = P(r, LNS), Mn = P(r, ["M", "N", "A", "K", "O", "P"]);
    const T = [
      [1, `Nếu ${MP(a, b)} và đường thẳng ${M(c)} cắt ${M(a)} thì ${M(c)} cũng cắt ${M(b)}.`, `hệ quả của tiên đề Euclid`],
      [1, `Nếu hai đường thẳng phân biệt ${M(a)}, ${M(b)} cùng vuông góc với ${M(c)} thì ${MP(a, b)}.`, `hai đường thẳng phân biệt cùng vuông góc với đường thẳng thứ ba thì song song`],
      [1, `Nếu ${MP(a, b)} và ${M(PER(c, a))} thì ${M(PER(c, b))}.`, `đường thẳng vuông góc với một trong hai đường thẳng song song thì vuông góc với đường thẳng kia`],
      [1, `Nếu ${M(c)} cắt hai đường thẳng song song ${M(a)}, ${M(b)} thì hai góc so le trong bằng nhau.`, `tính chất hai đường thẳng song song`],
      [1, `Nếu hai đường thẳng phân biệt ${M(a)}, ${M(b)} cùng song song với ${M(c)} thì ${MP(a, b)}.`, `hai đường thẳng phân biệt cùng song song với đường thẳng thứ ba thì song song với nhau`],
      [0, `Nếu ${M(c)} cắt hai đường thẳng ${M(a)}, ${M(b)} thì hai góc đồng vị luôn bằng nhau.`, `hai góc đồng vị chỉ bằng nhau khi ${MP(a, b)}`],
      [0, `Qua điểm ${M(Mn)} nằm ngoài đường thẳng ${M(a)} có hai đường thẳng song song với ${M(a)}.`, `theo tiên đề Euclid chỉ có một đường thẳng như vậy`],
      [0, `Nếu ${MP(a, b)} và ${M(PER(c, a))} thì ${MP(c, b)}.`, `khi đó ${M(PER(c, b))} chứ không song song`],
      [0, `Nếu ${M(c)} cắt hai đường thẳng song song ${M(a)}, ${M(b)} thì hai góc so le trong bù nhau.`, `hai góc so le trong bằng nhau (chỉ bù nhau khi cùng bằng ${DG(90)})`],
      [0, `Nếu ${M(PER(a, c))} và ${M(PER(b, c))} thì ${M(PER(a, b))}.`, `${M(a)} và ${M(b)} song song (hoặc trùng nhau), không vuông góc`]];
    const [tr, st, ly] = P(r, T);
    return { t: "tf", q: P(r, [`Khẳng định sau đúng hay sai? "${st}"`, `Xét tính đúng – sai của khẳng định: "${st}"`, `Bạn An phát biểu: "${st}" Bạn An nói đúng hay sai?`]), a: !!tr, gy: `Đối chiếu với tiên đề Euclid, dấu hiệu nhận biết và tính chất của hai đường thẳng song song.`, c: { st: T.findIndex(x => x[1] === st) },
      lg: LG(`So sánh khẳng định với các tính chất đã học trong Bài 9, Bài 10.`, [
        S(tr ? `Khẳng định đúng: ${ly}.` : `Khẳng định sai vì ${ly}.`, `Tiên đề Euclid; dấu hiệu nhận biết; tính chất: ${MP("a", "b")} thì hai góc so le trong bằng nhau, hai góc đồng vị bằng nhau; ${M(PER("c", "a"))}, ${MP("a", "b")} thì ${M(PER("c", "b"))}.`,
          `Đọc kĩ giả thiết của khẳng định: có cho hai đường thẳng song song không, kết luận là "bằng nhau", "bù nhau", "song song" hay "vuông góc".`,
          [tr ? `Giả thiết và kết luận khớp với một tính chất đã học.` : `Kết luận không đúng với tính chất đã học: ${ly}.`])], tr ? `ĐÚNG.` : `SAI.`) };
  });
  // 19 nhận biết tia phân giác trên hình
  add(2, B8, "Nhận biết tia phân giác trên hình", GK + "THCS Đa Phước – TP HCM (Câu 7)", r => {
    const O = P(r, VTX), [x, y] = P(r, [["x", "y"], ["a", "b"], ["m", "n"]]), nm = SH(r, ["m", "n", "p", "q", "t", "z"].filter(s => s !== x && s !== y)).slice(0, 3);
    const w = 10 * R(r, 9, 16), h = w / 2, d1 = 5 * R(r, 2, 4), pos = SH(r, [h, h - d1 - 5 * R(r, 1, 2), h + d1]).sort((p, q) => p - q), th = R(r, -10, 10);
    const rays = [[x, th], [y, th + w], ...pos.map((p, k) => [nm[k], th + p])], seq = [x, ...nm, y], vals = [pos[0], pos[1] - pos[0], pos[2] - pos[1], w - pos[2]];
    const g = STAR({ v: O, rays, L: 78, arcs: seq.slice(0, 4).map((s, k) => [s, seq[k + 1], vals[k] + "°", { r: 15 + 3 * (k % 2), fill: false }]) });
    const bi = nm[pos.indexOf(h)], o = [M(O + bi), ...nm.filter(s => s !== bi).map(s => M(O + s)), "Không có tia nào"];
    return { t: "mc", q: `Quan sát hình vẽ. Tia nào là tia phân giác của ${M(W(x + O + y))}?`, a: o[0], d: o.slice(1), fig: g.svg(),
      gy: `Tia phân giác tạo với hai cạnh hai góc bằng nhau (mỗi góc bằng nửa góc ${M(W(x + O + y))}).`, c: { P: g.PT, O, x, y, cand: nm, ans: bi },
      lg: LG(`Tính ${M(W(x + O + y))}, rồi tìm tia tạo với ${M(O + x)} một góc bằng đúng một nửa.`, [
        S(`${M(W(x + O + y) + " = " + vals.join(" + ") + " = " + dg(w))}.`, `Nếu các tia nằm giữa thì góc lớn bằng tổng các góc nhỏ liên tiếp.`, `Cộng các số đo ghi trên hình.`, [`${M(W(x + O + y) + " = " + vals.map(dg).join(" + ") + " = " + dg(w))}.`]),
        S(`${M(W(x + O + bi) + " = " + W(bi + O + y) + " = " + dg(h))} nên ${M(O + bi)} là tia phân giác.`, PG_CT.replace(/Ot/g, "O" + bi).replace(/xOt/g, "xO" + bi).replace(/tOy/g, bi + "Oy"), `Với mỗi tia nằm giữa, tính góc tạo với ${M(O + x)} rồi so với ${DG(h)}.`,
          nm.map((s, k) => `${M(W(x + O + s) + " = " + dg(pos[k]))}${pos[k] === h ? " = nửa góc → nhận" : " → loại"}.`), `Lỗi hay gặp: chọn tia "nằm giữa trên hình" mà không tính số đo.`)], `Chọn tia ${M(O + bi)}.`) };
  });
  // 20 gọi tên vị trí cặp góc (tên theo điểm)
  add(2, B9, "Vị trí của hai góc (so le trong, đồng vị, đối đỉnh, kề bù)", GK + "TH-THCS Tây Hồ – Hà Nội (Phần III)", r => {
    const [A, B] = P(r, NMS), phi = PH(r, 8, 28);
    const g = TR({ phi, n: { a: "y", b: "t", c: "m", A, B }, nums: false, ext: 70 }); [["y", "a+"], ["x", "a-"], ["t", "b+"], ["z", "b-"], ["m", "c+"], ["n", "c-"]].forEach(([u, v]) => g.keep(u, g.PT[v])); g.txt([g.lo - 9, 6], "x", { it: true }); g.txt(pol(g.B, 180 + g.psi, (g.B[0] - g.lo) + 9), "z", { it: true }); g.txt(pol(g.B, phi + 180, 49), "n", { it: true });
    const ray = { A: { 1: ["y", "m"], 2: ["m", "x"], 3: ["x", B], 4: [B, "y"] }, B: { 1: ["t", A], 2: [A, "z"], 3: ["z", "n"], 4: ["n", "t"] } };
    const nmA = (V, i) => { const [p, q] = ray[V][i]; return P(r, [0, 1]) ? p + (V === "A" ? A : B) + q : q + (V === "A" ? A : B) + p; };
    const kind = P(r, ["so le trong", "đồng vị", "đối đỉnh", "kề bù"]);
    const pr = kind === "so le trong" ? P(r, [["A", 3, "B", 1], ["A", 4, "B", 2]]) : kind === "đồng vị" ? (() => { const i = R(r, 1, 4); return ["A", i, "B", i]; })()
      : kind === "đối đỉnh" ? (() => { const V = P(r, ["A", "B"]), i = R(r, 1, 2); return [V, i, V, i + 2]; })() : (() => { const V = P(r, ["A", "B"]), i = R(r, 1, 4); return [V, i, V, i % 4 + 1]; })();
    const sw = P(r, [0, 1]), p1 = sw ? [pr[2], pr[3]] : [pr[0], pr[1]], p2 = sw ? [pr[0], pr[1]] : [pr[2], pr[3]], n1 = nmA(...p1), n2 = nmA(...p2);
    g.arc(p1[0] === "A" ? g.A : g.B, ...g.sec(p1[0], p1[1]), 12, "", {}); g.arc(p2[0] === "A" ? g.A : g.B, ...g.sec(p2[0], p2[1]), 12, "", { k: 2 });
    const o = ["so le trong", "đồng vị", "đối đỉnh", "kề bù"];
    return { t: "mc", q: `Cho hình vẽ, đường thẳng ${M("mn")} cắt hai đường thẳng ${M("xy")}, ${M("zt")} lần lượt tại ${M(A)}, ${M(B)}. Hai góc ${M(W(n1))} và ${M(W(n2))} là hai góc ở vị trí`, a: kind, d: o.filter(s => s !== kind), fig: g.svg(),
      gy: `Xem hai góc có chung đỉnh không; nếu khác đỉnh thì xét vị trí so với hai đường thẳng và cát tuyến.`, c: { P: g.PT, A, B, n1, n2, kind },
      lg: LG(`Hai góc chung đỉnh thì xét đối đỉnh/kề bù; hai góc ở hai giao điểm thì xét so le trong/đồng vị.`, [
        S(`${M(W(n1))} có đỉnh ${M(p1[0] === "A" ? A : B)}, ${M(W(n2))} có đỉnh ${M(p2[0] === "A" ? A : B)}.`, `Chữ cái ở giữa tên góc là đỉnh của góc.`, `Đọc chữ cái ở giữa của mỗi tên góc.`, [`${p1[0] === p2[0] ? "Hai góc chung đỉnh." : "Hai góc ở hai đỉnh khác nhau trên cát tuyến " + M("mn") + "."}`]),
        S(`Hai góc là hai góc ${kind}.`, kind === "so le trong" ? `Hai góc so le trong: nằm giữa hai đường thẳng, ở hai phía của cát tuyến (chữ Z).` : kind === "đồng vị" ? `Hai góc đồng vị: cùng vị trí tương ứng ở hai giao điểm (chữ F).` : kind === "đối đỉnh" ? `Hai góc đối đỉnh: mỗi cạnh của góc này là tia đối của một cạnh góc kia.` : `Hai góc kề bù: chung một cạnh, hai cạnh còn lại là hai tia đối nhau.`,
          `So sánh các cạnh và vị trí của hai góc trên hình.`, [kind === "so le trong" ? `Cả hai góc nằm giữa ${M("xy")} và ${M("zt")}, ở hai phía của ${M("mn")}.` : kind === "đồng vị" ? `Hai góc ở cùng vị trí tại ${M(A)} và ${M(B)} (cùng phía với ${M("mn")}).` : kind === "đối đỉnh" ? `Cạnh của góc này kéo dài qua đỉnh được cạnh của góc kia.` : `Hai góc chung một cạnh, hai cạnh còn lại tạo thành một đường thẳng.`])], `Chọn: ${kind}.`) };
  });

  /* ======================= CẢNH GIỚI 3 – NHẬN BIẾT ======================= */
  // 21 nhận biết góc đối đỉnh (tên theo tia)
  add(3, B8, "Nhận biết hai góc đối đỉnh (gọi tên)", GK + "THCS Đồng Hỷ – Thái Nguyên (Câu 7)", r => {
    const O = P(r, VTX), nm = P(r, [["x", "y"], ["m", "n"], ["a", "b"], ["u", "v"], ["z", "t"]]), s1 = 5 * R(r, 7, 29);
    const g = XL(r, { v: O, s1, nm, nums: false }), X = [nm[0], nm[1], nm[0] + "'", nm[1] + "'"], k = R(r, 0, 3);
    const base = [X[k], X[(k + 1) % 4]], dd = [X[(k + 2) % 4], X[(k + 3) % 4]], kb1 = [X[(k + 1) % 4], X[(k + 2) % 4]], kb2 = [X[(k + 3) % 4], X[k]], st = [X[1], X[3]];
    const nmA = p => p[0] + O + p[1], opts = [dd, kb1, kb2, st];
    g.arc([0, 0], g.dir[base[0]], g.dir[base[1]], 13, "", {});
    return { t: "mc", q: `Hai đường thẳng ${M(nm[0] + nm[0] + "'")} và ${M(nm[1] + nm[1] + "'")} cắt nhau tại ${M(O)}. Góc đối đỉnh với ${M(W(nmA(base)))} là`, a: M(W(nmA(dd))), d: opts.slice(1).map(p => M(W(nmA(p)))), fig: g.svg(),
      gy: `Lấy tia đối của từng cạnh của ${M(W(nmA(base)))}.`, c: { P: g.PT, O, base, opts },
      lg: LG(`Góc đối đỉnh có hai cạnh lần lượt là tia đối của hai cạnh góc đã cho.`, [
        S(`Tia đối của ${M(O + base[0])} là ${M(O + dd[0])}, tia đối của ${M(O + base[1])} là ${M(O + dd[1])}.`, `Hai góc đối đỉnh là hai góc mà mỗi cạnh của góc này là tia đối của một cạnh của góc kia.`, `Mỗi đường thẳng qua ${M(O)} cho hai tia đối nhau.`,
          [`${M(nm[0] + nm[0] + "'")} cho hai tia đối nhau ${M(O + nm[0])}, ${M(O + nm[0] + "'")}.`, `${M(nm[1] + nm[1] + "'")} cho hai tia đối nhau ${M(O + nm[1])}, ${M(O + nm[1] + "'")}.`]),
        S(`Góc đối đỉnh với ${M(W(nmA(base)))} là ${M(W(nmA(dd)))}.`, DD_CT, `Ghép hai tia đối vừa tìm thành một góc.`, [`Góc tạo bởi ${M(O + dd[0])} và ${M(O + dd[1])}: ${M(W(nmA(dd)))}.`, `${M(W(nmA(st)))} là góc bẹt, hai góc còn lại kề bù với góc đã cho.`])], `Chọn ${M(W(nmA(dd)))}.`) };
  });
  // 22 "số đo x" trên hình (a // b)
  add(3, B10, "Đọc hình tìm số đo x (hai đường thẳng song song)", GK + "THCS Phú Diễn – Hà Nội (Câu 6)", r => {
    const [a, b, c] = P(r, LNS), [A, B] = P(r, NMS), phi = PH(r, 6, 30), kind = P(r, ["slt", "dv"]);
    const pr = kind === "slt" ? P(r, [["A3", "B1"], ["A4", "B2"], ["B1", "A3"], ["B2", "A4"]]) : (() => { const i = R(r, 1, 4); return P(r, [["A" + i, "B" + i], ["B" + i, "A" + i]]); })();
    const v = angA(phi, +pr[0][1]), g = TR({ phi, n: { a, b, c, A, B }, nums: false, mk: [[pr[0][0], +pr[0][1], v + "°"], [pr[1][0], +pr[1][1], "x"]] });
    return { t: "mc", q: `Cho hình vẽ, biết ${MP(a, b)}. Số đo ${M("x")} là`, a: ODG(v), d: ds3(v, [180 - v, Math.abs(90 - v), 2 * v, v + 10]), fig: g.svg(),
      gy: `Góc ${M("x")} và góc ${DG(v)} ở vị trí ${kind === "slt" ? "so le trong" : "đồng vị"}.`, c: { P: g.PT, A, B, pr, v },
      lg: LG(`Nhận ra vị trí của góc ${M("x")} so với góc đã biết rồi dùng tính chất hai đường thẳng song song.`, [
        S(`Góc ${M("x")} và góc ${DG(v)} là cặp góc ${kind === "slt" ? "so le trong" : "đồng vị"}.`, kind === "slt" ? `Cặp góc so le trong: nằm giữa hai đường thẳng, ở hai phía của cát tuyến.` : `Cặp góc đồng vị: cùng vị trí tương ứng ở hai giao điểm.`, `Quan sát vị trí hai góc trên hình.`,
          [kind === "slt" ? `Hai góc tạo thành hình chữ Z.` : `Hai góc tạo thành hình chữ F.`]),
        S(`Vì ${MP(a, b)} nên ${M("x = " + dg(v))}.`, kind === "slt" ? SL_CT : DV_CT, `Áp dụng tính chất cho cặp góc vừa nhận ra.`, [`${MP(a, b)} nên hai góc bằng nhau.`, `${M("x = " + dg(v))}.`],
          `Lỗi hay gặp: lấy ${M("180^\\circ - " + dg(v))} (đó là khi hai góc kề bù).`)], `Chọn ${M("x = " + dg(v))}.`) };
  });
  // 23 điền khuyết: dấu hiệu nhận biết trên hình
  add(3, B9, "Dấu hiệu nhận biết – điền khuyết", GK + "TH&THCS Hòa Cường – Đà Nẵng (Câu 12)", r => {
    const [a, b, c] = P(r, LNS), [A, B] = P(r, NMS), phi = PH(r, 7, 29), kind = P(r, ["so le trong", "đồng vị"]);
    const pr = kind === "so le trong" ? P(r, [["A3", "B1"], ["A4", "B2"]]) : (() => { const i = R(r, 1, 4); return ["A" + i, "B" + i]; })();
    const v = angA(phi, +pr[0][1]), g = TR({ phi, n: { a, b, c, A, B }, mk: [["A", +pr[0][1], v + "°"], ["B", +pr[1][1], v + "°"]] });
    const g1 = sub(A, pr[0][1]), g2 = sub(B, pr[1][1]);
    return { t: "fill", q: `Đường thẳng ${M(c)} cắt ${M(a)}, ${M(b)} lần lượt tại ${M(A)}, ${M(B)} (hình vẽ). Vì ${M(W(g1))} và ${M(W(g2))} là hai góc [[1]] và ${M(W(g1) + " = " + W(g2) + " = " + dg(v))} nên [[2]].`,
      slots: [kind, MP(a, b)], extra: [kind === "đồng vị" ? "so le trong" : "đồng vị", "kề bù", M(PER(a, b)), MP(a, c)], fig: g.svg(),
      gy: `Xác định vị trí hai góc, rồi dùng dấu hiệu nhận biết hai đường thẳng song song.`, c: { P: g.PT, A, B, pr, v, ln: [a, b, c] },
      lg: LG(`Một cặp góc ${kind} bằng nhau là dấu hiệu để kết luận ${MP(a, b)}.`, [
        S(`${M(W(g1))}, ${M(W(g2))} là hai góc ${kind}.`, kind === "đồng vị" ? `Cặp góc đồng vị: cùng vị trí tương ứng tại hai giao điểm.` : `Cặp góc so le trong: nằm giữa hai đường thẳng, ở hai phía cát tuyến.`, `Đọc vị trí hai góc trên hình.`, [`Ô thứ nhất điền "${kind}".`]),
        sPar(kind, g1, g2, a, b, c)], `Ô 1: ${kind}; ô 2: ${MP(a, b)}.`) };
  });
  // 24 đúng/sai: hai góc so le trong / đồng vị (đánh số)
  add(3, B9, "Nhận biết cặp góc so le trong, đồng vị – đúng hay sai", GK + "THCS Lê Quý Đôn – Bắc Ninh (Câu 7)", r => {
    const [a, b, c] = P(r, LNS), [A, B] = P(r, NMS), phi = PH(r, 7, 29), kind = P(r, ["so le trong", "đồng vị"]), i = R(r, 1, 4), j = R(r, 1, 4);
    const tr = kind === "đồng vị" ? i === j : SLT["A" + i] === "B" + j;
    const g = TR({ phi, beta: phi + P(r, [0, 0, 10, -10]), n: { a, b, c, A, B }, mk: [["A", i, ""], ["B", j, "", { k: 2 }]] });
    const why = tr ? (kind === "đồng vị" ? `Hai góc cùng mang số ${i}: cùng vị trí tương ứng tại ${M(A)} và ${M(B)}.` : `Hai góc nằm giữa ${M(a)}, ${M(b)} và ở hai phía của ${M(c)}.`)
      : (i === j ? `Hai góc cùng vị trí tương ứng nên là hai góc đồng vị, không phải so le trong.` : SLT["A" + i] === "B" + j ? `Hai góc nằm trong và ở hai phía cát tuyến nên là so le trong, không phải đồng vị.` : `Hai góc không cùng vị trí tương ứng và cũng không cùng nằm giữa hai đường thẳng ở hai phía cát tuyến.`);
    return { t: "tf", q: `Đường thẳng ${M(c)} cắt ${M(a)}, ${M(b)} tại ${M(A)}, ${M(B)} (hình vẽ). Khẳng định: "${M(W(sub(A, i)))} và ${M(W(sub(B, j)))} là hai góc ${kind}". Đúng hay sai?`, a: tr, fig: g.svg(),
      gy: kind === "đồng vị" ? `Hai góc đồng vị có cùng vị trí tương ứng (chữ F).` : `Hai góc so le trong nằm giữa hai đường thẳng, ở hai phía cát tuyến (chữ Z).`, c: { P: g.PT, A, B, i, j, kind },
      lg: LG(`Xác định vị trí từng góc rồi so với định nghĩa cặp góc ${kind}.`, [
        S(why, kind === "đồng vị" ? `Cặp góc đồng vị: ở hai giao điểm, cùng phía với cát tuyến và cùng phía (trên/dưới) với đường thẳng chứa đỉnh.` : `Cặp góc so le trong: ở hai giao điểm, cùng nằm giữa hai đường thẳng và ở hai phía khác nhau của cát tuyến.`,
          `Góc số ${i} tại ${M(A)} và góc số ${j} tại ${M(B)}; các góc đánh số ngược chiều kim đồng hồ từ góc trên – phải.`, [`${M(W(sub(A, i)))} ở vị trí ${["trên – phải", "trên – trái", "dưới – trái", "dưới – phải"][i - 1]}; ${M(W(sub(B, j)))} ở vị trí ${["trên – phải", "trên – trái", "dưới – trái", "dưới – phải"][j - 1]}.`, why],
          `Lưu ý: vị trí của cặp góc không phụ thuộc ${M(a)}, ${M(b)} có song song hay không.`)], tr ? `ĐÚNG.` : `SAI.`) };
  });
  // 25 giả thiết – kết luận viết bằng kí hiệu (kéo thả)
  add(3, B11, "Viết giả thiết, kết luận bằng kí hiệu", SGK + B11, r => {
    const [a, b, c] = P(r, LNS), O = P(r, VTX), [x, y, t] = P(r, [["x", "y", "t"], ["x", "y", "m"], ["m", "n", "z"]]);
    const T = [
      [`Hai đường thẳng phân biệt ${M(a)}, ${M(b)} cùng vuông góc với ${M(c)} thì ${MP(a, b)}`, M(PER(a, c) + ",\\ " + PER(b, c)), MP(a, b)],
      [`Nếu ${MP(a, b)} và ${M(c)} vuông góc với ${M(a)} thì ${M(c)} vuông góc với ${M(b)}`, M(PAR(a, b) + ",\\ " + PER(c, a)), M(PER(c, b))],
      [`Hai đường thẳng phân biệt ${M(a)}, ${M(b)} cùng song song với ${M(c)} thì ${MP(a, b)}`, M(PAR(a, c) + ",\\ " + PAR(b, c)), MP(a, b)],
      [`Nếu ${M(W(sub(O, 1)))} và ${M(W(sub(O, 3)))} đối đỉnh thì chúng bằng nhau`, `${M(W(sub(O, 1)))}, ${M(W(sub(O, 3)))} đối đỉnh`, M(W(sub(O, 1)) + " = " + W(sub(O, 3)))],
      [`Nếu ${M(O + t)} là tia phân giác của ${M(W(x + O + y))} thì ${M(W(x + O + t))} bằng nửa ${M(W(x + O + y))}`, `${M(O + t)} là tia phân giác của ${M(W(x + O + y))}`, M(W(x + O + t) + " = \\dfrac{1}{2}" + W(x + O + y))]];
    const k = R(r, 0, 4), [st, gt, kl] = T[k], rev = P(r, [0, 1]);
    const ex = [...new Set(T.filter((_, j) => j !== k).flatMap(p => [p[1], p[2]]))].filter(s => s !== gt && s !== kl);
    return { t: "fill", q: `${P(r, ["Định lí", "Cho định lí", "Xét định lí"])}: "${st}". ${P(r, ["Kéo thẻ để viết bằng kí hiệu", "Hoàn thành giả thiết, kết luận", "Ghi giả thiết và kết luận"])}: ${rev ? "KL: [[1]]; GT: [[2]]." : "GT: [[1]]; KL: [[2]]."}`, slots: rev ? [kl, gt] : [gt, kl], extra: SH(r, ex).slice(0, 3),
      gy: `GT là điều đã cho (sau "Nếu"), KL là điều suy ra (sau "thì").`, c: { k, rev },
      lg: LG(`Tách định lí thành phần đã cho và phần suy ra, rồi viết bằng kí hiệu.`, [
        S(`GT: ${gt}.`, `Giả thiết (GT) là điều cho biết trong định lí.`, `Phần đứng sau "Nếu" (hoặc phần đầu câu) là giả thiết.`, [`Điều đã cho: ${gt}.`]),
        S(`KL: ${kl}.`, `Kết luận (KL) là điều được suy ra.`, `Phần đứng sau "thì" là kết luận.`, [`Điều suy ra: ${kl}.`], `Lỗi hay gặp: đưa kết luận lên phần giả thiết.`)], `GT: ${gt}; KL: ${kl}.`) };
  });
  // 26 hai đường thẳng cùng song song với đường thẳng thứ ba
  add(3, B10, "Hai đường thẳng cùng song song với đường thẳng thứ ba", SGK + B10, r => {
    const [a, b, c] = SH(r, ["a", "b", "c", "d", "m", "n", "p", "q", "d'", "x"]).slice(0, 3), th = R(r, -8, 8), ord = SH(r, [0, 1, 2]);
    const g = FG(), ys = [40, 0, -40], nm = [a, b, c];
    ord.forEach((k, j) => { const p = [0, ys[j]]; g.line(p, th, 90, 90).txt(pol(pol(p, th, 90), th, 9), nm[k], { it: true }); g.keep(nm[k] + "-", pol(p, th + 180, 90)).keep(nm[k] + "+", pol(p, th, 90)); });
    const o = [MP(a, b), M(PER(a, b)), `${M(a)} cắt ${M(b)}`, `${M(a)} vuông góc với ${M(c)}`];
    return { t: "mc", q: `Cho ba đường thẳng phân biệt ${M(a)}, ${M(b)}, ${M(c)} như hình vẽ, biết ${MP(a, c)} và ${MP(b, c)}. Khẳng định nào sau đây đúng?`, a: o[0], d: o.slice(1), fig: g.svg(),
      gy: `Hai đường thẳng phân biệt cùng song song với đường thẳng thứ ba thì sao?`, c: { P: g.PT, ln: [a, b, c] },
      lg: LG(`Dùng hệ quả của tiên đề Euclid: hai đường thẳng phân biệt cùng song song với đường thẳng thứ ba thì song song với nhau.`, [
        S(`${MP(a, c)}, ${MP(b, c)} nên ${MP(a, b)}.`, `Hai đường thẳng phân biệt cùng song song với một đường thẳng thứ ba thì chúng song song với nhau.`, `${M(a)}, ${M(b)} phân biệt và cùng song song với ${M(c)}.`,
          [`Giả sử ${M(a)} cắt ${M(b)} tại ${M("M")}: qua ${M("M")} có hai đường thẳng cùng song song với ${M(c)}, trái với tiên đề Euclid.`, `Vậy ${M(a)} không cắt ${M(b)}, tức ${MP(a, b)}.`])], `Chọn ${MP(a, b)}.`) };
  });
  // 27 ngã tư – góc đối đỉnh, kề bù trong thực tế
  add(3, B8, "Bài toán thực tế – ngã tư", GK + "THCS Đinh Tiên Hoàng – Ninh Bình (tự luận 1)", r => {
    const [s1, s2] = SH(r, ["Lê Lợi", "Trần Phú", "Nguyễn Trãi", "Hai Bà Trưng", "Quang Trung", "Lý Thường Kiệt", "Hùng Vương", "Điện Biên Phủ"]).slice(0, 2);
    const t1 = R(r, 0, 25), v = 5 * R(r, 10, 26), t2 = t1 + v, Q = ["Đông Bắc", "Tây Bắc", "Tây Nam", "Đông Nam"], gi = R(r, 0, 3), ai = P(r, [(gi + 1) % 4, (gi + 2) % 4, (gi + 3) % 4]);
    if (v === 90) return null;
    const val = k => k % 2 ? 180 - v : v, rays = [["", t1, 80], ["", t2, 80], ["", t1 + 180, 80], ["", t2 + 180, 80]];
    const g = FG(), O = [0, 0]; rays.forEach(([, d]) => g.ray(O, d, 80, { w: 2.4 }));
    g.keep("e", pol(O, t1, 80)).keep("n", pol(O, t2, 80)).keep("w", pol(O, t1 + 180, 80)).keep("s", pol(O, t2 + 180, 80)).keep("O", O).dot(O);
    g.txt(pol(pol(O, t1, 74), t1 - 90, 12), s1, { fs: 10 }); g.txt(pol(pol(O, t2, 74), t2 + 90, 14), s2, { fs: 10 });
    const sec = k => [t1 + 0, t2, t1 + 180, t2 + 180, t1 + 360].slice(k, k + 2);
    g.arc(O, ...sec(gi), 14, val(gi) + "°", {}); g.arc(O, ...sec(ai), 14, "?", { k: 2 });
    g.seg([-120, 64], [-120, 86]).seg([-120, 86], [-124, 79]).seg([-120, 86], [-116, 79]).txt([-120, 96], "B", { fs: 10 });
    return { t: "num", q: `Hai đường ${s1} và ${s2} cắt nhau tạo thành ngã tư (hình vẽ, mũi tên chỉ hướng Bắc). Góc mặt đường phía ${Q[gi]} có số đo ${DG(val(gi))}. Tính số đo góc phía ${Q[ai]} (đơn vị: độ).`, a: val(ai), fig: g.svg(),
      gy: `Hai góc đối diện nhau qua ngã tư là hai góc đối đỉnh; hai góc cạnh nhau là hai góc kề bù.`, c: { P: g.PT, gi, ai, v: val(gi) },
      lg: LG(`Hai con đường là hai đường thẳng cắt nhau; bốn góc gồm các cặp đối đỉnh và kề bù.`, [
        S(`Góc ${Q[gi]} và góc ${Q[ai]} là hai góc ${(ai - gi + 4) % 4 === 2 ? "đối đỉnh" : "kề bù"}.`, (ai - gi + 4) % 4 === 2 ? `Hai góc đối đỉnh là hai góc mà mỗi cạnh của góc này là tia đối của một cạnh của góc kia.` : `Hai góc có chung một cạnh, hai cạnh còn lại là hai tia đối nhau thì kề bù.`, `Nhìn hình: hai góc ${(ai - gi + 4) % 4 === 2 ? "nằm đối diện nhau qua giao điểm" : "nằm cạnh nhau, chung một mép đường"}.`,
          [`Góc ${Q[gi]} nằm giữa hai mép đường, góc ${Q[ai]} ${(ai - gi + 4) % 4 === 2 ? "nằm đối diện" : "nằm cạnh"}.`]),
        (ai - gi + 4) % 4 === 2 ? S(`Góc phía ${Q[ai]} ${M("= " + dg(val(gi)))}.`, DD_CT, `Hai góc đối đỉnh nên bằng nhau.`, [`Góc ${Q[ai]} = góc ${Q[gi]} = ${DG(val(gi))}.`])
          : S(`Góc phía ${Q[ai]} ${M("= 180^\\circ - " + dg(val(gi)) + " = " + dg(val(ai)))}.`, KB_CT, `Hai góc kề bù nên tổng bằng ${DG(180)}.`, [`Góc ${Q[ai]} ${M("= 180^\\circ - " + dg(val(gi)))}.`, `${M("= " + dg(val(ai)))}.`])], `Góc phía ${Q[ai]} bằng ${DG(val(ai))}.`) };
  });
  // 28 đếm số cặp góc (so le trong, đồng vị, đối đỉnh, kề bù)
  add(3, B9, "Đếm số cặp góc ở vị trí đặc biệt", SGK + B9, r => {
    const [a, b, c] = P(r, LNS), [A, B] = P(r, NMS), phi = PH(r, 7, 29), kind = P(r, ["so le trong", "đồng vị", "đối đỉnh", "kề bù"]);
    if (phi === 90) return null;
    const n = { "so le trong": 2, "đồng vị": 4, "đối đỉnh": 4, "kề bù": 8 }[kind], g = TR({ phi, beta: phi + P(r, [0, 10, -10]), n: { a, b, c, A, B } });
    const list = { "so le trong": `${M(W(sub(A, 3)))} và ${M(W(sub(B, 1)))}; ${M(W(sub(A, 4)))} và ${M(W(sub(B, 2)))}`, "đồng vị": [1, 2, 3, 4].map(i => `${M(W(sub(A, i)))} và ${M(W(sub(B, i)))}`).join("; "),
      "đối đỉnh": `tại ${M(A)}: (1; 3), (2; 4); tại ${M(B)}: (1; 3), (2; 4)`, "kề bù": `tại mỗi giao điểm có 4 cặp (1; 2), (2; 3), (3; 4), (4; 1)` }[kind];
    return { t: "mc", q: `Đường thẳng ${M(c)} cắt hai đường thẳng ${M(a)}, ${M(b)} tại ${M(A)}, ${M(B)} tạo thành 8 góc (hình vẽ). Có bao nhiêu cặp góc ${kind}?`, a: String(n), d: ["1", "2", "4", "6", "8"].filter(s => s !== String(n)).slice(0, 3), fig: g.svg(),
      gy: `Liệt kê có hệ thống theo các góc được đánh số 1, 2, 3, 4 ở mỗi giao điểm.`, c: { P: g.PT, A, B, kind },
      lg: LG(`Liệt kê theo số thứ tự các góc ở hai giao điểm để không sót, không trùng.`, [
        S(`Các cặp góc ${kind}: ${list}.`, kind === "so le trong" ? `So le trong: nằm giữa hai đường thẳng, ở hai phía cát tuyến.` : kind === "đồng vị" ? `Đồng vị: cùng vị trí tương ứng ở hai giao điểm.` : kind === "đối đỉnh" ? `Đối đỉnh: cạnh góc này là tia đối của cạnh góc kia (chung đỉnh).` : `Kề bù: chung một cạnh, hai cạnh còn lại đối nhau (chung đỉnh).`,
          `Xét lần lượt từng góc và tìm góc tạo với nó thành cặp ${kind}; mỗi cặp chỉ đếm một lần.`, [list + "."]),
        S(`Có ${n} cặp góc ${kind}.`, `Đếm số cặp đã liệt kê.`, `Mỗi cặp viết một lần.`, [`Tổng cộng: ${n} cặp.`], `Lỗi hay gặp: đếm một cặp hai lần (ví dụ (1; 3) và (3; 1)).`)], `Chọn ${n}.`) };
  });
  // 29 hệ quả tiên đề Euclid: c cắt a thì cắt b
  add(3, B10, "Hệ quả của tiên đề Euclid", SGK + B10, r => {
    const [a, b, c] = P(r, LNS), [A, B] = P(r, NMS), phi = PH(r, 7, 29);
    if (phi === 90) return null;
    const g = TR({ phi, n: { a, b, c, A, B }, nums: false }), o = [`${M(c)} cắt ${M(b)}`, MP(c, b), `${M(c)} trùng ${M(b)}`, M(PER(c, b))];
    return { t: "mc", q: P(r, [`Cho ${MP(a, b)}. Đường thẳng ${M(c)} cắt ${M(a)} tại ${M(A)} và ${M(c)} không vuông góc với ${M(a)} (hình vẽ). Khẳng định nào sau đây đúng?`, `Hai đường thẳng ${M(a)}, ${M(b)} song song; đường thẳng ${M(c)} đi qua điểm ${M(A)} thuộc ${M(a)}, cắt ${M(a)} theo một góc nhọn (hình vẽ). Khi đó`, `Biết ${MP(a, b)}, ${M(c)} cắt ${M(a)} tại ${M(A)} và không vuông góc với ${M(a)}. Vị trí của ${M(c)} và ${M(b)} là`]), a: o[0], d: o.slice(1), fig: g.svg(),
      gy: `Nếu ${M(c)} song song với ${M(b)} thì qua ${M(A)} có mấy đường thẳng song song với ${M(b)}?`, c: { P: g.PT, ln: [a, b, c] },
      lg: LG(`Dùng tiên đề Euclid: nếu một đường thẳng cắt một trong hai đường thẳng song song thì nó cắt đường thẳng còn lại.`, [
        S(`Giả sử ${MP(c, b)}: qua ${M(A)} có hai đường thẳng ${M(a)}, ${M(c)} cùng song song với ${M(b)} – vô lí.`, `Tiên đề Euclid: qua một điểm ở ngoài một đường thẳng chỉ có một đường thẳng song song với đường thẳng đó.`, `${M(A)} nằm ngoài ${M(b)}, đã có ${M(a)} đi qua ${M(A)} và song song với ${M(b)}.`,
          [`Nếu ${MP(c, b)} thì qua ${M(A)} có hai đường thẳng song song với ${M(b)}.`, `Điều này trái với tiên đề Euclid nên ${M(c)} không song song với ${M(b)}.`, `${M(c)} cũng không trùng ${M(b)} vì ${M(A)} thuộc ${M(c)} nhưng không thuộc ${M(b)}.`]),
        S(`Vậy ${M(c)} cắt ${M(b)} (và không vuông góc với ${M(b)}).`, `${M(c)} cắt ${M(a)} theo góc nào thì cắt ${M(b)} theo góc đồng vị bằng góc đó.`, `${M(c)} không vuông góc với ${M(a)} nên cũng không vuông góc với ${M(b)}.`, [`${M(c)} cắt ${M(b)}.`])], `Chọn: ${M(c)} cắt ${M(b)}.`) };
  });
  // 30 sắp xếp các bước vẽ tia phân giác bằng thước đo góc
  add(3, B8, "Các bước vẽ tia phân giác bằng thước đo góc", SGK + B8, r => {
    const O = P(r, VTX), [x, y, t] = P(r, [["x", "y", "t"], ["x", "y", "z"], ["m", "n", "t"], ["a", "b", "c"]]), w = 2 * R(r, 15, 80), Mn = P(r, ["M", "N", "P", "E", "K"].filter(s => s !== O));
    const g = STAR({ v: O, rays: [[x, 0], [t, w / 2, 60], [y, w]], arcs: [[x, y, w + "°", { r: 18, fill: false }]] });
    const it = [`Dùng thước đo góc đo được ${WV(x + O + y, w)}, suy ra mỗi nửa góc bằng ${DG(w / 2)}.`, `Đặt thước đo góc sao cho tâm thước trùng đỉnh ${M(O)}, tia ${M(O + x)} đi qua vạch ${M("0")}.`,
      `Đánh dấu điểm ${M(Mn)} ở mép thước ứng với vạch ${DG(w / 2)} (cùng phía với ${M(O + y)}).`, `Vẽ tia ${M(O + Mn)}; đó là tia phân giác ${M(O + t)} của ${M(W(x + O + y))}.`];
    return { t: "order", q: `Sắp xếp các bước sau theo đúng thứ tự để vẽ tia phân giác của ${M(W(x + O + y))} bằng thước đo góc.`, items: it, fig: g.svg(),
      gy: `Phải biết số đo nửa góc trước, rồi mới đặt thước và đánh dấu.`, c: { kind: "ve_pg" },
      lg: LG(`Tia phân giác tạo với ${M(O + x)} góc bằng nửa ${M(W(x + O + y))}; ta đo góc, chia đôi, rồi đặt thước để vẽ.`, [
        S(`Đo ${M(W(x + O + y))} được ${DG(w)}, nửa góc là ${DG(w / 2)}.`, `Tia phân giác ${M(O + t)}: ${M(W(x + O + t) + " = \\dfrac{1}{2}" + W(x + O + y))}.`, `Cần biết số đo nửa góc để đánh dấu trên thước.`, [`${M(w + " : 2 = " + w / 2)}.`]),
        S(`Đặt tâm thước trùng ${M(O)}, tia ${M(O + x)} qua vạch 0.`, `Cách đặt thước đo góc: tâm trùng đỉnh, một cạnh đi qua vạch 0.`, `Đặt thước đúng mới đọc được vạch ${DG(w / 2)}.`, [`Tâm thước ở ${M(O)}.`, `Vạch 0 nằm trên ${M(O + x)}.`]),
        S(`Đánh dấu điểm ${M(Mn)} ứng với vạch ${DG(w / 2)}.`, `Điểm đánh dấu và đỉnh xác định tia cần vẽ.`, `Đánh dấu cùng phía với ${M(O + y)} để tia nằm trong góc.`, [`Điểm ${M(Mn)} ở vạch ${DG(w / 2)}.`]),
        S(`Vẽ tia ${M(O + Mn)}.`, `Tia đi qua đỉnh ${M(O)} và điểm đã đánh dấu.`, `Nối từ ${M(O)} qua ${M(Mn)}.`, [`Được tia phân giác của ${M(W(x + O + y))}.`])], `Đo góc → đặt thước → đánh dấu vạch ${DG(w / 2)} → vẽ tia.`) };
  });
  /* ---------- tiện ích cho thông hiểu ---------- */
  const ex = (k, c) => (k === 1 ? "x" : k + "x") + (c > 0 ? " + " + c : c < 0 ? " - " + (-c) : "");      // biểu thức kx + c
  const RATIO = [[1, 2], [2, 3], [1, 3], [1, 4], [3, 4], [4, 5], [2, 7], [1, 5], [5, 7], [7, 8], [1, 8], [5, 13], [3, 5], [7, 11], [1, 11]].filter(([m, n]) => 180 % (m + n) === 0);
  // chuỗi lập luận từ B_m (đã biết) sang B_k cùng đỉnh
  const sSame = (Bn, m, k, vm) => { const vk = (m - k) % 2 ? 180 - vm : vm; if (m === k) return null;
    return (m - k) % 2 ? sKB(sub(Bn, m), sub(Bn, k), vm) : sDD(sub(Bn, m), sub(Bn, k), vm); };

  /* ======================= CẢNH GIỚI 4 – THÔNG HIỂU ======================= */
  // 31 hai góc kề bù có tỉ số cho trước
  add(4, B8, "Hai góc kề bù có tỉ số cho trước", SGK + B8, r => {
    const [x, y, z] = P(r, RAYS), O = P(r, VTX), [m0, n0] = P(r, RATIO), sw = P(r, [0, 1]), m = sw ? n0 : m0, n = sw ? m0 : n0, u = 180 / (m + n), A1 = m * u, A2 = n * u, ask = P(r, [0, 1]);
    const g = STAR({ v: O, rays: [[x, 180], [y, 0], [z, 180 - A1]], arcs: [[z, x, ask ? "" : "?", {}], [y, z, ask ? "?" : "", { k: 2 }]] });
    const g1 = x + O + z, g2 = z + O + y, as = ask ? g2 : g1, av = ask ? A2 : A1;
    return { t: "num", q: `Cho hai góc kề bù ${M(W(g1))} và ${M(W(g2))} (hình vẽ) có ${M(W(g1) + " : " + W(g2) + " = " + m + " : " + n)}. Tính ${M(W(as))} (đơn vị: độ).`, a: av, fig: g.svg(),
      gy: `Tổng hai góc là ${DG(180)}; chia ${DG(180)} thành ${m + n} phần bằng nhau.`, c: { P: g.PT, O, x, y, z, m, n, ask: ask ? [z, y] : [x, z] },
      lg: LG(`Hai góc kề bù có tổng ${DG(180)}; tỉ số ${m} : ${n} cho biết ${M(W(g1))} chiếm ${m} phần, ${M(W(g2))} chiếm ${n} phần.`, [
        S(`${M(W(g1) + " + " + W(g2) + " = 180^\\circ")}.`, KB_CT, `Hai góc chung cạnh ${M(O + z)}, hai cạnh ${M(O + x)}, ${M(O + y)} đối nhau.`, [`${M(W(g1))} và ${M(W(g2))} kề bù.`, `${M(W(g1) + " + " + W(g2) + " = 180^\\circ")}.`]),
        S(`Mỗi phần: ${M("180^\\circ : (" + m + " + " + n + ") = " + dg(u))}.`, `Bài toán tổng – tỉ: chia tổng cho tổng số phần.`, `Tổng số phần là ${m} + ${n} = ${m + n}.`, [`${M("180 : " + (m + n) + " = " + u)}.`]),
        S(`${M(W(as) + " = " + (ask ? n : m) + " \\cdot " + dg(u) + " = " + dg(av))}.`, `Giá trị một góc = số phần của góc đó × giá trị một phần.`, `${M(W(as))} chiếm ${ask ? n : m} phần.`, [`${M((ask ? n : m) + " \\cdot " + u + " = " + av)}.`],
          `Kiểm tra lại: ${M(A1 + " + " + A2 + " = 180")} và ${M(A1 + " : " + A2 + " = " + m + " : " + n)}.`)], `${M(W(as) + " = " + dg(av))}.`) };
  });
  // 32 hai đường thẳng cắt nhau: biết tổng hai góc đối đỉnh
  add(4, B8, "Tổng hai góc đối đỉnh", GK + "THCS Đồi Ngô – Bắc Ninh (Câu 15)", r => {
    const O = P(r, VTX), nm = P(r, [["x", "y"], ["m", "n"], ["a", "b"], ["u", "v"]]), s1 = 5 * R(r, 6, 30), i = R(r, 1, 2), j = i + 2, k = R(r, 1, 4);
    if (s1 === 90) return null;
    const v = xlv(s1, i), Sm = 2 * v, ak = xlv(s1, k), inn = k === i || k === j;
    const g = XL(r, { v: O, s1, nm, arcs: [[i, k === i ? "?" : "", {}], [j, k === j ? "?" : "", {}], ...(inn ? [] : [[k, "?", { k: 2 }]])] });
    const Oi = sub(O, i), Oj = sub(O, j), Ok = sub(O, k), steps = [
      S(`${M(W(Oi))} và ${M(W(Oj))} đối đỉnh nên ${M(W(Oi) + " = " + W(Oj))}.`, DD_CT, `Hai góc số ${i} và số ${j} nằm đối diện nhau qua ${M(O)}.`, [`${M(W(Oi) + " = " + W(Oj))}.`]),
      S(`${M(W(Oi) + " = " + W(Oj) + " = " + dg(Sm) + " : 2 = " + dg(v))}.`, `Hai góc bằng nhau có tổng ${M("S")} thì mỗi góc bằng ${M("S : 2")}.`, `Vì ${M(W(Oi) + " = " + W(Oj))} nên thay vào tổng.`, [`${M("2 \\cdot " + W(Oi) + " = " + dg(Sm))}.`, `${M(W(Oi) + " = " + dg(v))}.`])];
    if (!inn) steps.push(sKB(Oi, Ok, v));
    return { t: "num", q: `Hai đường thẳng ${M(nm[0] + nm[0] + "'")}, ${M(nm[1] + nm[1] + "'")} cắt nhau tại ${M(O)} (hình vẽ). Biết ${M(W(Oi) + " + " + W(Oj) + " = " + dg(Sm))}. Tính ${M(W(Ok))} (đơn vị: độ).`, a: ak, fig: g.svg(),
      gy: `${M(W(Oi))} và ${M(W(Oj))} là hai góc đối đỉnh nên bằng nhau.`, c: { P: g.PT, O, nm, i, j, k, S: Sm },
      lg: LG(`Hai góc đối đỉnh bằng nhau nên mỗi góc bằng nửa tổng; ${k !== i && k !== j ? "góc cần tìm kề bù với chúng." : "từ đó có ngay góc cần tìm."}`, steps, `${M(W(Ok) + " = " + dg(ak))}.`) };
  });
  // 33 hai đường thẳng cắt nhau: biết hiệu hai góc kề bù
  add(4, B8, "Hiệu hai góc kề bù", SGK + B8, r => {
    const O = P(r, VTX), nm = P(r, [["x", "y"], ["m", "n"], ["a", "b"], ["u", "v"]]), big = 5 * R(r, 19, 32), i = R(r, 1, 4), j = P(r, [i % 4 + 1, (i + 2) % 4 + 1]), k = R(r, 1, 4);
    const s1 = i % 2 ? big : 180 - big, Dd = 2 * big - 180, ak = xlv(s1, k), Oi = sub(O, i), Oj = sub(O, j), Ok = sub(O, k);
    const g = XL(r, { v: O, s1, nm, arcs: [[i, "", {}], [j, "", { k: 2 }]] });
    const steps = [S(`${M(W(Oi) + " + " + W(Oj) + " = 180^\\circ")} (kề bù).`, KB_CT, `Hai góc nằm cạnh nhau, chung một cạnh.`, [`${M(W(Oi) + " + " + W(Oj) + " = 180^\\circ")}.`]),
      S(`${M(W(Oi) + " = (180^\\circ + " + dg(Dd) + ") : 2 = " + dg(big))}, ${M(W(Oj) + " = " + dg(180 - big))}.`, `Bài toán tổng – hiệu: số lớn = (tổng + hiệu) : 2; số bé = tổng − số lớn.`, `Tổng là ${DG(180)}, hiệu là ${DG(Dd)}.`,
        [`${M(W(Oi) + " = (180 + " + Dd + ") : 2 = " + big)}.`, `${M(W(Oj) + " = 180 - " + big + " = " + (180 - big))}.`], `Kiểm tra lại: ${M(big + " - " + (180 - big) + " = " + Dd)}.`)];
    if (k !== i && k !== j) steps.push(sDD(k % 2 === i % 2 ? Oi : Oj, Ok, ak));
    return { t: "num", q: `Hai đường thẳng ${M(nm[0] + nm[0] + "'")}, ${M(nm[1] + nm[1] + "'")} cắt nhau tại ${M(O)} (hình vẽ). Biết ${M(W(Oi) + " - " + W(Oj) + " = " + dg(Dd))}. Tính ${M(W(Ok))} (đơn vị: độ).`, a: ak, fig: g.svg(),
      gy: `${M(W(Oi))} và ${M(W(Oj))} kề bù: biết tổng và hiệu.`, c: { P: g.PT, O, nm, i, j, k, D: Dd },
      lg: LG(`Hai góc kề bù có tổng ${DG(180)}; kết hợp với hiệu đã cho để tìm từng góc.`, steps, `${M(W(Ok) + " = " + dg(ak))}.`) };
  });
  // 34 a // b: tính góc qua hai bước
  add(4, B10, "Tính góc khi biết hai đường thẳng song song (hai bước)", GK + "THCS Đồi Ngô – Bắc Ninh (Câu 19)", r => {
    const [a, b, c] = P(r, LNS), [A, B] = P(r, NMS), phi = PH(r), i = R(r, 1, 4), j = P(r, [1, 2, 3, 4].filter(t => t !== i && "B" + t !== SLT["A" + i])), v = angA(phi, i), aj = angA(phi, j);
    const g = TR({ phi, n: { a, b, c, A, B }, mk: [["A", i, v + "°"], ["B", j, "?"]] });
    return { t: "num", q: `Cho hình vẽ, ${MP(a, b)} và ${WV(sub(A, i), v)}. Tính ${M(W(sub(B, j)))} (đơn vị: độ).`, a: aj, fig: g.svg(),
      gy: `Chuyển ${M(W(sub(A, i)))} sang góc đồng vị tại ${M(B)}, rồi dùng đối đỉnh hoặc kề bù.`, c: { P: g.PT, A, B, i, j, v },
      lg: LG(`Đi qua góc trung gian ${M(W(sub(B, i)))} (đồng vị với ${M(W(sub(A, i)))}).`, [sDV(sub(A, i), sub(B, i), v, a, b), sSame(B, i, j, v)], `${M(W(sub(B, j)) + " = " + dg(aj))}.`) };
  });
  // 35 đúng/sai: a có song song với b không?
  add(4, B9, "Kiểm tra hai đường thẳng có song song không", GK + "THCS Phước Bửu – TP HCM (Bài 4a)", r => {
    const [a, b, c] = P(r, LNS), [A, B] = P(r, NMS), kind = P(r, ["so le trong", "đồng vị"]), u = 5 * R(r, 8, 28), tr = P(r, [0, 1]);
    if (u > 80 && u < 100) return null;
    const pr = kind === "đồng vị" ? (() => { const i = R(r, 1, 4); return [i, i]; })() : P(r, [[3, 1], [4, 2]]), w = tr ? u : u + P(r, [-10, -5, 5, 10]);
    const phi = pr[0] % 2 ? u : 180 - u, beta = pr[1] % 2 ? w : 180 - w, g = TR({ phi, beta, n: { a, b, c, A, B }, mk: [["A", pr[0], u + "°"], ["B", pr[1], w + "°", { k: 2 }]] });
    const g1 = sub(A, pr[0]), g2 = sub(B, pr[1]);
    return { t: "tf", q: `Cho hình vẽ, ${WV(g1, u)}, ${WV(g2, w)}. Khẳng định: "${MP(a, b)}". Đúng hay sai?`, a: !!tr, fig: g.svg(),
      gy: `${M(W(g1))} và ${M(W(g2))} là cặp góc ${kind}; so sánh số đo của chúng.`, c: { P: g.PT, A, B, pr, u, w },
      lg: LG(`Hai góc ${kind} bằng nhau thì ${MP(a, b)}; nếu ${MP(a, b)} thì hai góc ${kind} phải bằng nhau.`, [
        S(`${M(W(g1))}, ${M(W(g2))} là cặp góc ${kind}.`, kind === "đồng vị" ? `Cặp góc đồng vị: cùng vị trí tương ứng ở hai giao điểm.` : `Cặp góc so le trong: nằm giữa hai đường thẳng, ở hai phía cát tuyến.`, `Quan sát vị trí hai góc trên hình.`, [`Hai góc ở hai giao điểm ${M(A)}, ${M(B)} của cát tuyến ${M(c)}.`]),
        tr ? sPar(kind, g1, g2, a, b, c) : S(`${M(dg(u) + " \\ne " + dg(w))} nên ${M(a)} không song song với ${M(b)}.`, `Tính chất: nếu ${MP(a, b)} thì hai góc ${kind} bằng nhau.`, `Nếu ${MP(a, b)} thì phải có ${M(W(g1) + " = " + W(g2))}; điều này sai.`,
          [`${M(W(g1) + " = " + dg(u))}, ${M(W(g2) + " = " + dg(w))}.`, `Hai góc ${kind} không bằng nhau.`, `Vậy ${M(a)} và ${M(b)} cắt nhau (không song song).`], `Lưu ý: hình vẽ chỉ minh hoạ, phải dựa vào số đo để kết luận.`)], tr ? `ĐÚNG.` : `SAI.`) };
  });
  // 36 hai góc kề bù cho bởi biểu thức chứa x
  add(4, B8, "Tìm x từ hai góc kề bù", SGK + B8, r => {
    const [x0, y0, z0] = P(r, [["x", "y", "z"], ["m", "n", "t"], ["a", "b", "c"]]), O = P(r, VTX), X = R(r, 8, 35), k1 = R(r, 1, 4), k2 = R(r, 1, 4), A1 = 5 * R(r, 6, 30), ask = P(r, ["x", "g1", "g2"]);
    if (A1 === 90) return null;
    const c1 = A1 - k1 * X, c2 = 180 - A1 - k2 * X, g = STAR({ v: O, rays: [[x0, 180], [y0, 0], [z0, 180 - A1]], arcs: [[z0, x0, "(" + ex(k1, c1) + ")°", {}], [y0, z0, "(" + ex(k2, c2) + ")°", { k: 2 }]] });
    const g1 = x0 + O + z0, g2 = z0 + O + y0, av = ask === "x" ? X : ask === "g1" ? A1 : 180 - A1;
    return { t: "num", q: `Cho hai tia ${M(O + x0)}, ${M(O + y0)} đối nhau, ${M(W(g1) + " = (" + ex(k1, c1) + ")^\\circ")} và ${M(W(g2) + " = (" + ex(k2, c2) + ")^\\circ")} (hình vẽ). ${ask === "x" ? `Tìm ${M("x")}.` : `Tính ${M(W(ask === "g1" ? g1 : g2))} (đơn vị: độ).`}`, a: av, fig: g.svg(),
      gy: `Hai góc kề bù nên tổng hai biểu thức bằng ${DG(180)}.`, c: { P: g.PT, O, x: x0, y: y0, z: z0, k1, c1, k2, c2, ask },
      lg: LG(`Lập phương trình từ tổng hai góc kề bù, giải tìm ${M("x")}.`, [
        S(`${M("(" + ex(k1, c1) + ") + (" + ex(k2, c2) + ") = 180")}.`, KB_CT, `${M(W(g1))} và ${M(W(g2))} chung cạnh ${M(O + z0)}, hai cạnh còn lại đối nhau nên kề bù.`, [`${M(W(g1) + " + " + W(g2) + " = 180^\\circ")}.`, `Thay biểu thức: ${M("(" + ex(k1, c1) + ") + (" + ex(k2, c2) + ") = 180")}.`]),
        S(`${M(ex(k1 + k2, c1 + c2) + " = 180")}, nên ${M("x = " + X)}.`, `Thu gọn rồi tìm ${M("x")}: chuyển số hạng tự do sang vế phải, chia cho hệ số của ${M("x")}.`, `Cộng các hệ số của ${M("x")} với nhau, các số tự do với nhau.`,
          [`${M(ex(k1 + k2, c1 + c2) + " = 180")}.`, `${M((k1 + k2 === 1 ? "" : (k1 + k2)) + "x = 180 " + (c1 + c2 >= 0 ? "- " + (c1 + c2) : "+ " + (-(c1 + c2))) + " = " + ((k1 + k2) * X))}.`, `${M("x = " + ((k1 + k2) * X) + " : " + (k1 + k2) + " = " + X)}.`]),
        S(`${M(W(g1) + " = " + dg(A1))}, ${M(W(g2) + " = " + dg(180 - A1))}.`, `Thay ${M("x")} vào biểu thức của mỗi góc.`, `Tính giá trị từng góc.`, [`${M(W(g1) + " = " + k1 + " \\cdot " + X + (c1 >= 0 ? " + " + c1 : " - " + (-c1)) + " = " + A1)}.`, `${M(W(g2) + " = 180 - " + A1 + " = " + (180 - A1))}.`], `Kiểm tra lại: hai góc đều dương và tổng bằng ${DG(180)}.`)],
      `${ask === "x" ? M("x = " + X) : M(W(ask === "g1" ? g1 : g2) + " = " + dg(av))}.`) };
  });
  // 37 kéo thả lí do trong chuỗi tính góc
  add(4, B10, "Điền lí do trong lời giải tính góc", SGK + B10, r => {
    const [a, b, c] = P(r, LNS), [A, B] = P(r, NMS), phi = PH(r), i = R(r, 1, 4), useS = (i >= 3) && P(r, [0, 1]), m = useS ? +SLT["A" + i][1] : i, k = P(r, [1, 2, 3, 4].filter(t => t !== m));
    const v = angA(phi, i), vk = angA(phi, k), r1 = useS ? "so le trong" : "đồng vị", r2 = (m - k) % 2 ? "kề bù" : "đối đỉnh";
    const g = TR({ phi, n: { a, b, c, A, B }, mk: [["A", i, v + "°"], ["B", m, ""], ["B", k, "", { k: 2 }]] });
    const l2 = r2 === "kề bù" ? M(W(sub(B, k)) + " = 180^\\circ - " + W(sub(B, m)) + " = " + dg(vk)) : M(W(sub(B, k)) + " = " + W(sub(B, m)) + " = " + dg(vk));
    return { t: "fill", q: `Cho ${MP(a, b)}, ${WV(sub(A, i), v)} (hình vẽ). Lời giải tính ${M(W(sub(B, k)))}: ${M(W(sub(B, m)) + " = " + W(sub(A, i)) + " = " + dg(v))} (hai góc [[1]]); ${l2} (hai góc [[2]]).`,
      slots: [r1, r2], extra: ["so le trong", "đồng vị", "đối đỉnh", "kề bù"].filter(s => s !== r1 && s !== r2), fig: g.svg(),
      gy: `Xác định vị trí của từng cặp góc trong lời giải.`, c: { P: g.PT, A, B, i, m, k },
      lg: LG(`Mỗi đẳng thức trong lời giải dựa trên một cặp góc ở vị trí đặc biệt.`, [
        S(`${M(W(sub(A, i)))} và ${M(W(sub(B, m)))}: hai góc ${r1}.`, useS ? SL_CT : DV_CT, `Hai góc ở hai giao điểm, ${useS ? "nằm giữa hai đường thẳng, khác phía cát tuyến" : "cùng vị trí tương ứng"}.`, [`Ô 1: ${r1}.`]),
        S(`${M(W(sub(B, m)))} và ${M(W(sub(B, k)))}: hai góc ${r2}.`, r2 === "kề bù" ? KB_CT : DD_CT, `Hai góc chung đỉnh ${M(B)}, ${r2 === "kề bù" ? "chung một cạnh, hai cạnh kia đối nhau" : "các cạnh đôi một là tia đối nhau"}.`, [`Ô 2: ${r2}.`])], `Ô 1: ${r1}; ô 2: ${r2}.`) };
  });
  // 38 sắp xếp chứng minh định lí "hai góc đối đỉnh thì bằng nhau"
  add(4, B11, "Chứng minh định lí hai góc đối đỉnh bằng nhau", GK + "THCS Đồi Ngô – Bắc Ninh (Câu 20)", r => {
    const O = P(r, VTX), nm = P(r, [["x", "y"], ["m", "n"], ["a", "b"], ["u", "v"], ["z", "t"]]), p = R(r, 1, 2), q2 = P(r, p === 1 ? [2, 4] : [1, 3]), s1 = 5 * R(r, 8, 28);
    const g = XL(r, { v: O, s1, nm, arcs: [[p, "", {}], [p + 2, "", {}], [q2, "", { k: 2 }]] }), A = W(sub(O, p)), C = W(sub(O, p + 2)), Bq = W(sub(O, q2));
    const it = [`Vì ${M(A)} và ${M(Bq)} kề bù nên ${M(A + " = 180^\\circ - " + Bq)}.`, `Lại có ${M(C)} và ${M(Bq)} kề bù nên ${M(C + " = 180^\\circ - " + Bq)}.`, `Từ hai đẳng thức trên suy ra ${M(A + " = " + C)}.`, `Vậy hai góc đối đỉnh ${M(A)} và ${M(C)} bằng nhau.`];
    return { t: "order", q: `Hai đường thẳng ${M(nm[0] + nm[0] + "'")}, ${M(nm[1] + nm[1] + "'")} cắt nhau tại ${M(O)} (hình vẽ). Sắp xếp các bước để chứng minh ${M(A + " = " + C)}.`, items: it, fig: g.svg(),
      gy: `Dùng góc ${M(Bq)} kề bù với cả hai góc.`, c: { kind: "dd" },
      lg: LG(`${M(Bq)} kề bù với cả ${M(A)} và ${M(C)}, nên hai góc này cùng bằng ${M("180^\\circ - " + Bq)}.`, [
        S(`${M(A + " = 180^\\circ - " + Bq)}.`, KB_CT, `${M(A)} và ${M(Bq)} chung một cạnh, hai cạnh kia đối nhau.`, [`${M(A + " + " + Bq + " = 180^\\circ")}.`]),
        S(`${M(C + " = 180^\\circ - " + Bq)}.`, KB_CT, `Tương tự với ${M(C)} và ${M(Bq)} (từ "Lại có").`, [`${M(C + " + " + Bq + " = 180^\\circ")}.`]),
        S(`${M(A + " = " + C)}.`, `Hai đại lượng cùng bằng một đại lượng thứ ba thì bằng nhau.`, `Cùng bằng ${M("180^\\circ - " + Bq)}.`, [`So sánh hai đẳng thức ở bước 1 và 2.`]),
        S(`Kết luận định lí.`, DD_CT, `Câu "Vậy …" luôn đứng cuối.`, [`Hai góc đối đỉnh bằng nhau.`])], `Thứ tự: kề bù thứ nhất → "Lại có" kề bù thứ hai → suy ra bằng nhau → kết luận.`) };
  });
  // 39 hai đường thẳng cùng vuông góc, đường thẳng thứ ba cắt
  add(4, B10, "Hai đường thẳng cùng vuông góc với một đường thẳng – tính góc", GK + "THCS Hoài Nhơn Bắc – Gia Lai (Câu 21)", r => {
    const [a, b, c, d] = P(r, [["a", "b", "c", "d"], ["m", "n", "p", "q"], ["a", "b", "d", "t"]]), [A, B, C, D, E] = P(r, [["A", "B", "C", "D", "E"], ["M", "N", "P", "Q", "K"], ["A", "B", "M", "N", "E"]]);
    const v = 5 * R(r, 7, 29), h = 42, ask = P(r, [0, 1]);
    if (v > 80 && v < 100) return null;
    const cot = Math.cos(rad(v)) / Math.sin(rad(v)), cx = (v < 90 ? 2 * h * cot : 0) + R(r, 25, 45), Cp = [cx, h], Dp = pol(Cp, 180 + v, 2 * h / Math.sin(rad(v))), Ep = [Dp[0] + 45, -h];
    const g = FG(); g.seg([-40, h], [Math.max(cx, Dp[0]) + 75, h]).seg([-40, -h], [Math.max(cx, Dp[0]) + 75, -h]).seg([0, h + 32], [0, -h - 30]).line(Cp, v, 2 * h / Math.sin(rad(v)) + 30, 30);
    g.right([0, h], 270).right([0, -h], 0).txt([Math.max(cx, Dp[0]) + 84, h + 5], a, { it: true }).txt([Math.max(cx, Dp[0]) + 84, -h + 5], b, { it: true }).txt([0, h + 42], c, { it: true }).txt(pol(Cp, v, 40), d, { it: true });
    g.arc(Cp, 180, 180 + v, 12, v + "°", {}); g.arc(Dp, ask ? 0 : v, ask ? v : 180, 12, "?", { k: 2 });
    g.pt(A, [0, h], [], 12, 135).pt(B, [0, -h], [], 12, 225).pt(C, Cp, [], 12, 45).pt(D, Dp, [], 12, 250).pt(E, Ep, [], 12, 270);
    const as = ask ? C + D + E : C + D + B, av = ask ? v : 180 - v;
    return { t: "mc", q: `Cho hình vẽ: ${M(PER(a, c))} tại ${M(A)}, ${M(PER(b, c))} tại ${M(B)}; đường thẳng ${M(d)} cắt ${M(a)}, ${M(b)} lần lượt tại ${M(C)}, ${M(D)}; ${M(E)} thuộc ${M(b)} sao cho ${M(D)} nằm giữa ${M(B)} và ${M(E)}. Biết ${WV(A + C + D, v)}. Số đo ${M(W(as))} là`,
      a: ODG(av), d: ds3(av, [180 - av, Math.abs(90 - v), 90 + Math.round(v / 2), 2 * Math.min(v, 180 - v)]), fig: g.svg(),
      gy: `Trước hết chứng tỏ ${MP(a, b)}, rồi dùng góc so le trong.`, c: { P: g.PT, A, B, C, D, E, v, ask: ask ? [C, D, E] : [C, D, B] },
      lg: LG(`${M(a)}, ${M(b)} cùng vuông góc với ${M(c)} nên song song; khi đó ${M(W(A + C + D))} và ${M(W(C + D + E))} là hai góc so le trong.`, [
        S(`${M(PER(a, c))}, ${M(PER(b, c))} nên ${MP(a, b)}.`, `Hai đường thẳng phân biệt cùng vuông góc với một đường thẳng thứ ba thì song song.`, `${M(a)} qua ${M(A)}, ${M(b)} qua ${M(B)} là hai đường thẳng phân biệt.`, [`Hai góc vuông tại ${M(A)}, ${M(B)} là cặp góc đồng vị bằng nhau.`, `Vậy ${MP(a, b)}.`]),
        sSL(A + C + D, C + D + E, v, a, b), ...(ask ? [] : [sKB(C + D + E, C + D + B, v)])], `Chọn ${M(W(as) + " = " + dg(av))}.`) };
  });
  // 40 tia phân giác của một trong hai góc kề bù
  add(4, B8, "Tia phân giác và góc kề bù", GK + "THCS Đồng Hỷ – Thái Nguyên (Câu 15c)", r => {
    const [x, y, z, t] = P(r, [["x", "y", "z", "t"], ["x", "y", "m", "t"], ["a", "b", "c", "d"], ["x", "y", "u", "v"]]), O = P(r, VTX), w = 2 * R(r, 30, 75), var1 = P(r, [0, 1]);
    if (w === 90) return null;
    const dz = 180 - w, dt = var1 ? (180 + dz) / 2 : dz / 2, g = STAR({ v: O, rays: [[x, 180], [y, 0], [z, dz], [t, dt, 58]], arcs: var1 ? [[z, x, w + "°", { r: 26, fill: false }], [z, t, "", {}], [t, x, "", {}], [y, t, "?", { r: 16, k: 2 }]] : [[z, x, w + "°", { r: 30, fill: false }], [t, z, "", {}], [y, t, "", {}], [t, x, "?", { r: 16, k: 2, fill: false }]] });
    const xz = x + O + z, as = var1 ? t + O + y : x + O + t, av = var1 ? 180 - w / 2 : w + (180 - w) / 2, pg = var1 ? xz : z + O + y;
    const steps = var1 ? [sPGh(O + t, xz, x + O + t, w), sKB(x + O + t, t + O + y, w / 2, `Tia ${M(O + t)} cùng với hai tia đối nhau ${M(O + x)}, ${M(O + y)} tạo thành hai góc kề bù.`)]
      : [sKB(xz, z + O + y, w), sPGh(O + t, z + O + y, z + O + t, 180 - w), sSum(x + O + t, xz, z + O + t, w, (180 - w) / 2, O + z)];
    return { t: "num", q: `Cho hai góc kề bù ${M(W(xz))} và ${M(W(z + O + y))}, biết ${WV(xz, w)}. Vẽ tia ${M(O + t)} là tia phân giác của ${M(W(pg))}. Tính ${M(W(as))} (đơn vị: độ).`, a: av, fig: g.svg(),
      gy: var1 ? `Tính ${M(W(x + O + t))} trước, rồi dùng kề bù.` : `Tính ${M(W(z + O + y))} rồi lấy một nửa.`, c: { P: g.PT, O, ask: var1 ? [t, y] : [x, t], w, x, z, y, t, var1 },
      lg: LG(var1 ? `${M(O + t)} chia đôi ${M(W(xz))}; ${M(W(as))} kề bù với ${M(W(x + O + t))}.` : `Tính ${M(W(z + O + y))} (kề bù), lấy một nửa, rồi cộng với ${M(W(xz))}.`, steps, `${M(W(as) + " = " + dg(av))}.`) };
  });

  /* ======================= CẢNH GIỚI 5 – THÔNG HIỂU ======================= */
  // 41 hai góc kề bù, góc này gấp k lần góc kia
  add(5, B8, "Hai góc kề bù gấp nhau k lần", SGK + B8, r => {
    const [x, y, z] = P(r, RAYS), O = P(r, VTX), k = P(r, [2, 3, 4, 5, 8, 9, 11]), sm = 180 / (k + 1), bg = k * sm, sw = P(r, [0, 1]), ask = P(r, [0, 1]);
    const A1 = sw ? bg : sm, g = STAR({ v: O, rays: [[x, 180], [y, 0], [z, 180 - A1]], arcs: [[z, x, ask ? "?" : "", {}], [y, z, ask ? "" : "?", { k: 2 }]] });
    const g1 = x + O + z, g2 = z + O + y, gb = sw ? g1 : g2, gs = sw ? g2 : g1, as = ask ? g1 : g2, av = ask ? A1 : 180 - A1;
    return { t: "num", q: `Cho hai tia ${M(O + x)}, ${M(O + y)} đối nhau và tia ${M(O + z)} sao cho ${M(W(gb) + " = " + k + W(gs))} (hình vẽ). Tính ${M(W(as))} (đơn vị: độ).`, a: av, fig: g.svg(),
      gy: `Hai góc kề bù: góc nhỏ 1 phần, góc lớn ${k} phần, tổng ${DG(180)}.`, c: { P: g.PT, O, x, y, z, k, gb: sw ? [x, z] : [z, y], ask: ask ? [x, z] : [z, y] },
      lg: LG(`Hai góc kề bù có tổng ${DG(180)}; coi góc nhỏ là 1 phần thì góc lớn là ${k} phần.`, [
        S(`${M(W(gb) + " + " + W(gs) + " = 180^\\circ")}.`, KB_CT, `Hai góc chung cạnh ${M(O + z)}, hai cạnh kia đối nhau.`, [`${M(W(g1))} và ${M(W(g2))} kề bù.`]),
        S(`${M((k + 1) + W(gs) + " = 180^\\circ")} nên ${M(W(gs) + " = " + dg(sm))}, ${M(W(gb) + " = " + dg(bg))}.`, `Thay ${M(W(gb) + " = " + k + W(gs))} vào tổng.`, `Tổng có ${k} + 1 = ${k + 1} phần bằng nhau.`,
          [`${M(k + W(gs) + " + " + W(gs) + " = 180^\\circ")}.`, `${M(W(gs) + " = 180^\\circ : " + (k + 1) + " = " + dg(sm))}.`, `${M(W(gb) + " = " + k + " \\cdot " + dg(sm) + " = " + dg(bg))}.`], `Kiểm tra lại: ${M(bg + " + " + sm + " = 180")}.`)], `${M(W(as) + " = " + dg(av))}.`) };
  });
  // 42 hai góc đối đỉnh cho bởi biểu thức
  add(5, B8, "Tìm x từ hai góc đối đỉnh", SGK + B8, r => {
    const O = P(r, VTX), nm = P(r, [["x", "y"], ["m", "n"], ["a", "b"], ["u", "v"]]), X = R(r, 6, 30), k2 = R(r, 1, 3), k1 = k2 + R(r, 1, 3), s1 = 5 * R(r, 7, 29), i = R(r, 1, 2), ask = P(r, ["x", "x", "k"]);
    const v = xlv(s1, i), c1 = v - k1 * X, c2 = v - k2 * X, k = ask === "k" ? P(r, [i % 4 + 1, (i + 2) % 4 + 1]) : 0;
    if (s1 === 90 || c1 === c2) return null;
    const g = XL(r, { v: O, s1, nm, arcs: [[i, "(" + ex(k1, c1) + ")°", {}], [i + 2, "(" + ex(k2, c2) + ")°", {}]] }), Oi = sub(O, i), Oj = sub(O, i + 2);
    const steps = [S(`${M(W(Oi) + " = " + W(Oj))} (đối đỉnh) nên ${M(ex(k1, c1) + " = " + ex(k2, c2))}.`, DD_CT, `Góc số ${i} và số ${i + 2} đối đỉnh.`, [`${M(ex(k1, c1) + " = " + ex(k2, c2))}.`]),
      S(`${M(((k1 - k2) === 1 ? "" : (k1 - k2)) + "x = " + (c2 - c1))}, ${M("x = " + X)}.`, `Chuyển các hạng tử chứa ${M("x")} sang một vế, số sang vế kia.`, `Trừ hai vế cho ${M(k2 === 1 ? "x" : k2 + "x")} và cho ${M(String(c1))}.`, [`${M(k1 + "x - " + k2 + "x = " + c2 + " - (" + c1 + ")")}.`, `${M((k1 - k2) + "x = " + (c2 - c1))}.`, `${M("x = " + X)}.`])];
    if (ask === "k") steps.push(sKB(Oi, sub(O, k), v, `${M(W(Oi))} và ${M(W(sub(O, k)))} chung một cạnh, hai cạnh kia đối nhau. Ở đây ${M(W(Oi) + " = " + ex(k1, c1).replace("x", "\\cdot " + X) + " = " + dg(v))}.`));
    return { t: "num", q: `Hai đường thẳng cắt nhau tại ${M(O)} tạo thành ${M(W(Oi) + " = (" + ex(k1, c1) + ")^\\circ")} và ${M(W(Oj) + " = (" + ex(k2, c2) + ")^\\circ")} (hình vẽ). ${ask === "x" ? `Tìm ${M("x")}.` : `Tính ${M(W(sub(O, k)))} (đơn vị: độ).`}`, a: ask === "x" ? X : 180 - v, fig: g.svg(),
      gy: `Hai góc đối đỉnh bằng nhau: cho hai biểu thức bằng nhau.`, c: { P: g.PT, O, nm, i, k1, c1, k2, c2, k },
      lg: LG(`Lập đẳng thức từ hai góc đối đỉnh, tìm ${M("x")}${ask === "k" ? ", tính góc rồi dùng kề bù" : ""}.`, steps, ask === "x" ? `${M("x = " + X)}.` : `${M(W(sub(O, k)) + " = " + dg(180 - v))}.`) };
  });
  // 43 a // b: tìm x từ cặp góc so le trong / đồng vị
  add(5, B10, "Tìm x từ cặp góc so le trong, đồng vị", SGK + B10, r => {
    const [a, b, c] = P(r, LNS), [A, B] = P(r, NMS), phi = PH(r), kind = P(r, ["so le trong", "đồng vị"]), X = R(r, 6, 30), k2 = R(r, 1, 3), k1 = k2 + R(r, 1, 2), ask = P(r, ["x", "x", "g"]);
    const pr = kind === "đồng vị" ? (() => { const i = R(r, 1, 4); return [i, i]; })() : P(r, [[3, 1], [4, 2]]), v = angA(phi, pr[0]), c1 = v - k1 * X, c2 = v - k2 * X;
    const g = TR({ phi, n: { a, b, c, A, B }, mk: [["A", pr[0], "(" + ex(k1, c1) + ")°"], ["B", pr[1], "(" + ex(k2, c2) + ")°", { k: 2 }]] }), g1 = sub(A, pr[0]), g2 = sub(B, pr[1]);
    return { t: "num", q: `Cho hình vẽ, ${MP(a, b)}, ${M(W(g1) + " = (" + ex(k1, c1) + ")^\\circ")}, ${M(W(g2) + " = (" + ex(k2, c2) + ")^\\circ")}. ${ask === "x" ? `Tìm ${M("x")}.` : `Tính ${M(W(g1))} (đơn vị: độ).`}`, a: ask === "x" ? X : v, fig: g.svg(),
      gy: `${M(W(g1))} và ${M(W(g2))} là hai góc ${kind} nên bằng nhau.`, c: { P: g.PT, A, B, pr, k1, c1, k2, c2, ask },
      lg: LG(`Vì ${MP(a, b)}, cặp góc ${kind} bằng nhau; lập đẳng thức để tìm ${M("x")}.`, [
        S(`${M(W(g1) + " = " + W(g2))} (hai góc ${kind}).`, kind === "đồng vị" ? DV_CT : SL_CT, `${M(W(g1))} và ${M(W(g2))} là cặp góc ${kind}, ${MP(a, b)}.`, [`${M(ex(k1, c1) + " = " + ex(k2, c2))}.`]),
        S(`${M("x = " + X)}${ask === "x" ? "" : ", " + M(W(g1) + " = " + dg(v))}.`, `Giải đẳng thức bậc nhất: chuyển vế, thu gọn.`, `Đưa hạng tử chứa ${M("x")} về một vế.`,
          [`${M((k1 - k2) + "x = " + (c2 - c1))}.`, `${M("x = " + X)}.`, ...(ask === "x" ? [] : [`${M(W(g1) + " = " + k1 + " \\cdot " + X + (c1 >= 0 ? " + " + c1 : " - " + (-c1)) + " = " + v)}.`])], `Kiểm tra lại: thay ${M("x = " + X)} vào hai biểu thức đều được ${DG(v)}.`)],
      ask === "x" ? `${M("x = " + X)}.` : `${M(W(g1) + " = " + dg(v))}.`) };
  });
  // 44 hai tia phân giác của hai góc kề bù
  add(5, B8, "Hai tia phân giác của hai góc kề bù", GK + "THCS Hoài Nhơn Bắc – Gia Lai (Câu 18)", r => {
    const O = P(r, VTX), [x, y, z, m, n] = P(r, [["x", "y", "z", "m", "n"], ["a", "b", "c", "m", "n"], ["x", "y", "t", "u", "v"]]), w = 2 * R(r, 15, 75);
    if (w === 90) return null;
    const dz = 180 - w, g = STAR({ v: O, rays: [[x, 180], [y, 0], [z, dz], [m, (180 + dz) / 2, 58], [n, dz / 2, 58]], arcs: [[z, m, "", {}], [m, x, "", {}], [y, n, "", { k: 2 }], [n, z, "", { k: 2 }], [n, m, "?", { r: 30, fill: false }]] });
    return { t: "mc", q: `Cho hai góc kề bù ${M(W(x + O + z))} và ${M(W(z + O + y))} với ${WV(x + O + z, w)}. Gọi ${M(O + m)}, ${M(O + n)} lần lượt là tia phân giác của ${M(W(x + O + z))} và ${M(W(z + O + y))}. Số đo ${M(W(m + O + n))} là`,
      a: ODG(90), d: ds3(90, [w, 180 - w, w / 2, 90 + w / 2, 45]), fig: g.svg(), gy: `${M(W(m + O + n))} gồm một nửa ${M(W(x + O + z))} và một nửa ${M(W(z + O + y))}.`, c: { P: g.PT, O, m, n, w, x, y, z },
      lg: LG(`Tia ${M(O + z)} nằm giữa ${M(O + m)}, ${M(O + n)}: ${M(W(m + O + n) + " = " + W(m + O + z) + " + " + W(z + O + n))}.`, [
        sKB(x + O + z, z + O + y, w), sPGh(O + m, x + O + z, m + O + z, w), sPGh(O + n, z + O + y, z + O + n, 180 - w), sSum(m + O + n, m + O + z, z + O + n, w / 2, (180 - w) / 2, O + z)],
      `Chọn ${M(W(m + O + n) + " = 90^\\circ")} (hai tia phân giác của hai góc kề bù vuông góc với nhau).`) };
  });
  // 45 hai tia vuông góc cùng phía với một đường thẳng
  add(5, B8, "Góc vuông và góc kề bù", SGK + B8, r => {
    const [x, y, z, t] = P(r, RAYS), O = P(r, VTX), v = 5 * R(r, 5, 16), ask = P(r, [0, 1]);
    const g = STAR({ v: O, rays: [[x, 180], [y, 0], [z, 180 - v], [t, 90 - v]], arcs: [[z, x, v + "°", {}], ...(ask ? [[t, x, "?", { r: 30, fill: false }]] : [[y, t, "?", { k: 2 }]])], right: [t] });
    const as = ask ? x + O + t : t + O + y, av = ask ? v + 90 : 90 - v;
    return { t: "num", q: `Trên đường thẳng ${M(x + y)} lấy điểm ${M(O)}. Vẽ hai tia ${M(O + z)}, ${M(O + t)} cùng nằm trên một nửa mặt phẳng bờ ${M(x + y)} sao cho ${WV(x + O + z, v)} và ${M(PER(O + z, O + t))} (hình vẽ). Tính ${M(W(as))} (đơn vị: độ).`, a: av, fig: g.svg(),
      gy: `${M(W(z + O + t) + " = 90^\\circ")}; ${M(O + z)} nằm giữa ${M(O + x)} và ${M(O + t)}.`, c: { P: g.PT, O, ask: ask ? [x, t] : [t, y], v, x, y, z, t },
      lg: LG(`Dùng ${M(W(z + O + t) + " = 90^\\circ")} và cộng góc (hoặc kề bù).`, ask ? [sSum(x + O + t, x + O + z, z + O + t, v, 90, O + z)] : [sSum(x + O + t, x + O + z, z + O + t, v, 90, O + z), sKB(x + O + t, t + O + y, v + 90)], `${M(W(as) + " = " + dg(av))}.`) };
  });
  // 46 sắp xếp chứng minh: hai đường thẳng cùng vuông góc thì song song
  add(5, B11, "Chứng minh hai đường thẳng cùng vuông góc thì song song", GK + "THCS Đồi Ngô – Bắc Ninh (tự luận b)", r => {
    const [a, b, c] = P(r, LNS), [A, B] = P(r, NMS), kind = P(r, ["đồng vị", "so le trong"]), pr = kind === "đồng vị" ? (() => { const i = R(r, 1, 4); return [i, i]; })() : P(r, [[3, 1], [4, 2]]);
    const g = TR({ phi: 90, n: { a, b, c, A, B } }); g.right(g.A, 270).right(g.B, 0);
    const g1 = W(sub(A, pr[0])), g2 = W(sub(B, pr[1]));
    const it = [`${M(PER(a, c))} tại ${M(A)} và ${M(PER(b, c))} tại ${M(B)} (giả thiết).`, `Suy ra ${M(g1 + " = 90^\\circ")} và ${M(g2 + " = 90^\\circ")}.`, `Do đó ${M(g1 + " = " + g2)}, mà hai góc này ở vị trí ${kind}.`, `Theo dấu hiệu nhận biết, ${MP(a, b)}.`];
    return { t: "order", q: `Cho hình vẽ (${M(a)}, ${M(b)} cùng vuông góc với ${M(c)}). Sắp xếp các bước để chứng minh ${MP(a, b)}.`, items: it, fig: g.svg(),
      gy: `Từ giả thiết vuông góc suy ra hai góc bằng ${DG(90)}, rồi dùng dấu hiệu nhận biết.`, c: { kind: "perp2" },
      lg: LG(`Dùng dấu hiệu nhận biết qua cặp góc ${kind} cùng bằng ${DG(90)}.`, [
        S(`Nêu giả thiết vuông góc.`, `Chứng minh bắt đầu từ giả thiết.`, `Bước "giả thiết" đứng đầu.`, [`${M(PER(a, c))}, ${M(PER(b, c))}.`]),
        S(`${M(g1 + " = " + g2 + " = 90^\\circ")}.`, `Hai đường thẳng vuông góc tạo thành bốn góc vuông.`, `Áp dụng tại ${M(A)} và ${M(B)}.`, [`${M(g1 + " = 90^\\circ")}, ${M(g2 + " = 90^\\circ")}.`]),
        S(`Hai góc ${kind} bằng nhau.`, `Cặp góc ${kind}: ${kind === "đồng vị" ? "cùng vị trí tương ứng" : "nằm trong, khác phía cát tuyến"}.`, `Dùng kết quả bước 2.`, [`${M(g1 + " = " + g2)}.`]),
        sPar(kind, sub(A, pr[0]), sub(B, pr[1]), a, b, c)], `Giả thiết → hai góc vuông → cặp góc ${kind} bằng nhau → ${MP(a, b)}.`) };
  });
  // 47 xy // zt: góc gọi tên theo điểm
  add(5, B10, "Tính góc gọi tên theo điểm khi có hai đường thẳng song song", GK + "TH-THCS Tây Hồ – Hà Nội (Phần III)", r => {
    const [A, B] = P(r, NMS), phi = PH(r);
    const g = TR({ phi, n: { a: "y", b: "t", c: "m", A, B }, nums: false, ext: 70 }); g.txt([g.lo - 9, 6], "x", { it: true }); g.txt(pol(g.B, 180 + g.psi, (g.B[0] - g.lo) + 9), "z", { it: true }); g.txt(pol(g.B, phi + 180, 49), "n", { it: true });
    [["y", "a+"], ["x", "a-"], ["t", "b+"], ["z", "b-"], ["m", "c+"], ["n", "c-"]].forEach(([u, v]) => g.keep(u, g.PT[v]));
    const nmB = { 1: "t" + B + A, 2: A + B + "z", 3: "z" + B + "n", 4: "n" + B + "t" }, gi = P(r, [3, 4]), gn = gi === 3 ? "x" + A + B : B + A + "y", v = angA(phi, gi), sl = +SLT["A" + gi][1], k = P(r, [1, 2, 3, 4].filter(t => t !== sl)), vk = angA(phi, k);
    g.arc(g.A, ...g.sec("A", gi), 12, v + "°", {}); g.arc(g.B, ...g.sec("B", k), 12, "?", { k: 2 });
    const step2 = (sl - k) % 2 ? sKB(nmB[sl], nmB[k], v) : sDD(nmB[sl], nmB[k], v);
    return { t: "num", q: `Cho hình vẽ, ${M(PAR("xy", "zt"))}, đường thẳng ${M("mn")} cắt ${M("xy")}, ${M("zt")} lần lượt tại ${M(A)}, ${M(B)}. Biết ${WV(gn, v)}. Tính ${M(W(nmB[k]))} (đơn vị: độ).`, a: vk, fig: g.svg(),
      gy: `Tìm góc so le trong với ${M(W(gn))} trước.`, c: { P: g.PT, A, B, g1: gn, g2: nmB[k], v },
      lg: LG(`${M(W(gn))} và ${M(W(nmB[sl]))} là hai góc so le trong; từ đó suy ra góc cần tìm.`, [sSL(gn, nmB[sl], v, "xy", "zt"), step2], `${M(W(nmB[k]) + " = " + dg(vk))}.`) };
  });
  // 48 ba đường thẳng cắt bởi một cát tuyến: cặp nào song song?
  add(5, B9, "Chọn cặp đường thẳng song song", SGK + B9, r => {
    const nm = SH(r, ["a", "b", "c", "m", "n", "p"]).slice(0, 3), d = P(r, ["d", "t", "q"]), [A, B, C] = P(r, [["A", "B", "C"], ["M", "N", "P"], ["E", "F", "G"]]), phi = 5 * R(r, 13, 23), i = R(r, 1, 4);
    const u = i % 2 ? phi : 180 - phi, odd = R(r, 0, 2), uv = [u, u, u]; uv[odd] = u + P(r, [-10, -5, 5, 10]);
    const g = FG(), pts = [0, 1, 2].map(k => pol([0, 0], phi + 180, k * 62)); g.line(pts[0], phi, 2 * 62 + 34, 34).txt(pol(pts[0], phi, 44), d, { it: true }).keep("d+", pol(pts[0], phi, 34)).keep("d-", pol(pts[0], phi + 180, 2 * 62 + 34));
    pts.forEach((p, k) => { const val = uv[k], beta = i % 2 ? val : 180 - val, psi = phi - beta; g.line(p, psi, 95, 95).txt(pol(p, psi, 105), nm[k], { it: true }); g.keep(nm[k] + "-", pol(p, psi + 180, 95)).keep(nm[k] + "+", pol(p, psi, 95));
      const S4 = [[psi, phi], [phi, psi + 180], [psi + 180, phi + 180], [phi + 180, psi + 360]][i - 1]; g.arc(p, S4[0], S4[1], 12, val + "°", { k: k === odd ? 2 : 1 }); g.vlab([A, B, C][k], p, [[phi, psi + 180], [psi + 180, phi + 180], [phi + 180, psi + 360], [psi, phi]].filter((_, j) => j !== (i + 2) % 4), [1, 1, 1]); });
    const pq = [0, 1, 2].filter(k => k !== odd), ans = MP(nm[pq[0]], nm[pq[1]]), o = [ans, ...[[0, 1], [0, 2], [1, 2]].filter(([p, q]) => !(p === pq[0] && q === pq[1])).map(([p, q]) => MP(nm[p], nm[q])), "Không có hai đường thẳng nào song song"];
    return { t: "mc", q: `Đường thẳng ${M(d)} cắt ba đường thẳng ${M(nm[0])}, ${M(nm[1])}, ${M(nm[2])} lần lượt tại ${M(A)}, ${M(B)}, ${M(C)} tạo thành các góc như hình vẽ (các góc được đánh dấu ở cùng vị trí). Khẳng định nào đúng?`, a: o[0], d: o.slice(1), fig: g.svg(),
      gy: `Ba góc được đánh dấu là các góc đồng vị; hai góc nào bằng nhau?`, c: { P: g.PT, nm, uv, V: [A, B, C], i },
      lg: LG(`Các góc đánh dấu ở cùng vị trí nên từng cặp là cặp góc đồng vị; cặp nào bằng nhau thì hai đường thẳng tương ứng song song.`, [
        S(`Góc tại ${M([A, B, C][pq[0]])} và tại ${M([A, B, C][pq[1]])} cùng bằng ${DG(u)}.`, `Cặp góc đồng vị: cùng vị trí tương ứng tại hai giao điểm.`, `So sánh ba số đo ${uv.map(dg).map(M).join(", ")}.`, [`Hai góc bằng nhau: ${DG(u)}.`, `Góc tại ${M([A, B, C][odd])} bằng ${DG(uv[odd])}, khác ${DG(u)}.`]),
        S(`${ans}; còn ${M(nm[odd])} không song song với hai đường thẳng kia.`, DH_CT.replace(/\bc\b/, d), `Cặp góc đồng vị bằng nhau thì song song; không bằng nhau thì không song song (theo tính chất).`, [`${ans}.`, `${M(nm[odd])} tạo góc ${DG(uv[odd])} ${M("\\ne")} ${DG(u)} nên cắt hai đường thẳng kia.`])], `Chọn ${ans}.`) };
  });
  // 49 tia song song với một cạnh của góc
  add(5, B10, "Kẻ tia song song với một cạnh của góc", SGK + B10, r => {
    const O = P(r, ["O", "I", "K"]), A = P(r, ["A", "M", "E", "B"]), [x, y, t] = P(r, [["x", "y", "t"], ["x", "y", "z"], ["m", "n", "t"]]), v = 5 * R(r, 7, 29), ask = P(r, [0, 1]);
    if (v > 80 && v < 100) return null;
    const g = FG(), Op = [0, 0], Ap = [80, 0]; g.ray(Op, 0, 150).ray(Op, v, 95).ray(Ap, v, 95).keep(x, [150, 0]).keep(y, pol(Op, v, 95)).keep(t, pol(Ap, v, 95));
    g.txt([158, 5], x, { it: true }).txt(pol(Op, v, 105), y, { it: true }).txt(pol(Ap, v, 105), t, { it: true });
    g.arc(Op, 0, v, 13, v + "°", {}); g.arc(Ap, ask ? v : 0, ask ? 180 : v, 12, "?", { k: 2 }); g.pt(O, Op, [0, v], 12).pt(A, Ap, [0, 180, v], 12, 290);
    const as = ask ? O + A + t : x + A + t, av = ask ? 180 - v : v;
    return { t: "num", q: `Cho ${WV(x + O + y, v)} và điểm ${M(A)} thuộc tia ${M(O + x)}. Vẽ tia ${M(A + t)} song song với ${M(O + y)}, cùng phía với ${M(O + y)} đối với đường thẳng ${M(O + x)} (hình vẽ). Tính ${M(W(as))} (đơn vị: độ).`, a: av, fig: g.svg(),
      gy: `${M(W(x + A + t))} và ${M(W(x + O + y))} là hai góc đồng vị.`, c: { P: g.PT, O, A, x, y, t, v, ask: ask ? [O, A, t] : [x, A, t] },
      lg: LG(`Đường thẳng ${M(O + x)} cắt hai đường thẳng song song ${M(O + y)}, ${M(A + t)}: dùng góc đồng vị${ask ? " rồi kề bù" : ""}.`, [sDV(x + O + y, x + A + t, v, A + t, O + y), ...(ask ? [sKB(x + A + t, O + A + t, v)] : [])], `${M(W(as) + " = " + dg(av))}.`) };
  });
  // 50 chọn khẳng định sai
  add(5, B10, "Chọn khẳng định sai", GK + "THCS Tiên Du 1 – Bắc Ninh (Câu 15)", r => {
    const [a, b, c] = P(r, LNS), Mn = P(r, ["M", "N", "A", "K", "O"]);
    const T = [`Nếu một đường thẳng cắt hai đường thẳng song song thì hai góc so le trong bằng nhau.`, `Nếu một đường thẳng cắt hai đường thẳng song song thì hai góc đồng vị bằng nhau.`,
      `Nếu ${MP(a, b)} và ${M(PER(c, a))} thì ${M(PER(c, b))}.`, `Hai góc đối đỉnh thì bằng nhau.`, `Hai góc kề bù có tổng số đo bằng ${DG(180)}.`, `Qua điểm ${M(Mn)} nằm ngoài đường thẳng ${M(a)} chỉ có một đường thẳng song song với ${M(a)}.`,
      `Nếu ${MP(a, c)} và ${MP(b, c)} (${M(a)}, ${M(b)} phân biệt) thì ${MP(a, b)}.`];
    const F = [`Qua điểm ${M(Mn)} nằm ngoài đường thẳng ${M(a)} có vô số đường thẳng song song với ${M(a)}.`, `Hai góc bằng nhau thì đối đỉnh.`, `Nếu một đường thẳng cắt hai đường thẳng song song thì hai góc so le trong bù nhau.`,
      `Nếu ${MP(a, b)} và ${M(PER(c, a))} thì ${MP(c, b)}.`, `Nếu ${M(c)} cắt hai đường thẳng ${M(a)}, ${M(b)} thì hai góc đồng vị bằng nhau.`, `Hai góc có tổng số đo bằng ${DG(180)} thì kề bù.`, `Nếu ${M(PER(a, c))} và ${M(PER(b, c))} thì ${M(PER(a, b))}.`];
    const fi = R(r, 0, F.length - 1), ti = SH(r, T.map((_, j) => j)).slice(0, 3);
    const why = [`theo tiên đề Euclid chỉ có một đường thẳng như vậy`, `hai góc bằng nhau chưa chắc có cạnh là tia đối của nhau`, `hai góc so le trong bằng nhau`, `khi đó ${M(PER(c, b))}`, `cần thêm điều kiện ${MP(a, b)}`, `hai góc còn phải chung một cạnh (kề nhau)`, `${M(a)}, ${M(b)} song song với nhau`][fi];
    return { t: "mc", q: `Khẳng định nào sau đây là SAI?`, a: F[fi], d: ti.map(j => T[j]), gy: `Ba khẳng định đúng là các tính chất trong SGK; tìm câu bị đổi chữ hoặc thiếu điều kiện.`, c: { fi, ti },
      lg: LG(`So từng khẳng định với tiên đề Euclid, tính chất hai góc đối đỉnh, kề bù, tính chất và dấu hiệu hai đường thẳng song song.`, [
        S(`Các khẳng định còn lại đúng theo SGK.`, `Tiên đề Euclid; tính chất hai đường thẳng song song; hai góc đối đỉnh bằng nhau; hai góc kề bù có tổng ${DG(180)}.`, `Đối chiếu lần lượt từng câu.`, ti.map(j => `"${T[j]}" – đúng.`)),
        S(`Khẳng định "${F[fi]}" sai vì ${why}.`, `Một khẳng định sai khi có ít nhất một trường hợp không đúng.`, `Chỉ ra chỗ sai.`, [`Lí do: ${why}.`], `Lỗi hay gặp: đọc lướt, không thấy chữ bị đổi ("bù nhau" thay cho "bằng nhau", "vô số" thay cho "một").`)], `Chọn: "${F[fi]}".`) };
  });
  /* ---------- tiện ích: 4 góc tại giao điểm của đường thẳng hướng psi với đường thẳng hướng tau (tau "lên") ---------- */
  const SEC4 = (psi, tau) => [[psi, tau], [tau, psi + 180], [psi + 180, tau + 180], [tau + 180, psi + 360]];
  // hình "chữ Z gãy": a // b nằm ngang, A ∈ a, B ∈ b, O nằm giữa, bên phải A, B. al = góc MAO, be = góc NBO (M, N ở bên phải)
  const ZIG = (o) => { const h = 50, al = o.al, A = [0, h], L1 = (h * (o.f || 0.9)) / Math.sin(rad(al)), O = pol(A, -al, L1), dB = o.dB == null ? 180 + o.be : o.dB, s = (O[1] + h) / -Math.sin(rad(dB)), B = pol(O, dB, s);
    const psi = o.psi || 0, lo = Math.min(A[0], B[0]) - 55, hi = Math.max(O[0], A[0], B[0]) + 50, g = FG();
    g.seg([lo, h], [hi, h]); const cb = Math.cos(rad(psi)); g.line(B, psi, (B[0] - lo) / cb, (hi - B[0]) / cb).seg(A, O).seg(O, B);
    g.txt([hi + 9, h + 5], o.n.a, { it: true }).txt(pol(B, psi, (hi - B[0]) / cb + 9), o.n.b, { it: true });
    const Mp = [hi - 22, h], Np = pol(B, psi, (hi - B[0]) / cb - 22); g.pt(o.n.M, Mp, [0, 180], 11, 90).pt(o.n.N, Np, [psi, psi + 180], 11, 270);
    g.keep("a-", [lo, h]).keep("a+", [hi, h]).keep("b-", pol(B, psi + 180, (B[0] - lo) / cb)).keep("b+", pol(B, psi, (hi - B[0]) / cb));
    g.pt(o.n.A, A, [0, 180, -al], 12, 120).pt(o.n.B, B, [psi, psi + 180, dB - 180], 12, 240).pt(o.n.O, O, [180 - al, dB], 12, 0);
    g.A = A; g.B = B; g.O = O; g.dB = dB; return g; };

  /* ======================= CẢNH GIỚI 6 – THÔNG HIỂU ======================= */
  // 51 hai đường thẳng cắt nhau: tổng ba góc
  add(6, B8, "Tổng ba góc tạo bởi hai đường thẳng cắt nhau", SGK + B8, r => {
    const O = P(r, VTX), nm = P(r, [["x", "y"], ["m", "n"], ["a", "b"], ["u", "v"]]), s1 = 5 * R(r, 6, 30), i = R(r, 1, 4), k = R(r, 1, 4);
    if (s1 === 90) return null;
    const i2 = i % 4 + 1, i3 = i2 % 4 + 1, v = xlv(s1, i), Sm = 180 + v, ak = xlv(s1, k), Oi = sub(O, i), O2 = sub(O, i2), O3 = sub(O, i3), Ok = sub(O, k);
    const g = XL(r, { v: O, s1, nm, arcs: [[i, "", {}], [i2, "", {}], [i3, "", {}]] });
    const steps = [S(`${M(W(Oi) + " + " + W(O2) + " = 180^\\circ")} (kề bù) nên ${M(W(O3) + " = " + dg(Sm) + " - 180^\\circ = " + dg(v))}.`, KB_CT, `Trong ba góc, hai góc liên tiếp ${M(W(Oi))}, ${M(W(O2))} kề bù.`,
      [`${M(W(Oi) + " + " + W(O2) + " + " + W(O3) + " = " + dg(Sm))}.`, `Mà ${M(W(Oi) + " + " + W(O2) + " = 180^\\circ")}.`, `Nên ${M(W(O3) + " = " + Sm + "^\\circ - 180^\\circ = " + dg(v))}.`])];
    if (k !== i3) steps.push(k === i ? sDD(O3, Ok, v) : sKB(O3, Ok, v));
    return { t: "num", q: `Hai đường thẳng cắt nhau tại ${M(O)} (hình vẽ). Biết ${M(W(Oi) + " + " + W(O2) + " + " + W(O3) + " = " + dg(Sm))}. Tính ${M(W(Ok))} (đơn vị: độ).`, a: ak, fig: g.svg(),
      gy: `Trong ba góc liên tiếp có hai góc kề bù (tổng ${DG(180)}).`, c: { P: g.PT, O, nm, i, k, S: Sm },
      lg: LG(`Tách tổng thành (hai góc kề bù) + một góc còn lại.`, steps, `${M(W(Ok) + " = " + dg(ak))}.`) };
  });
  // 52 a // b: biết hiệu hai góc ở hai đỉnh
  add(6, B10, "Hiệu hai góc tạo bởi cát tuyến với hai đường thẳng song song", SGK + B10, r => {
    const [a, b, c] = P(r, LNS), [A, B] = P(r, NMS), phi = PH(r, 6, 30), i = phi > 90 ? P(r, [1, 3]) : P(r, [2, 4]), j = P(r, i % 2 ? [2, 4] : [1, 3]), k = R(r, 1, 4);
    const X = angA(phi, i), Y = 180 - X, Dd = X - Y, ak = angA(phi, k), g = TR({ phi, n: { a, b, c, A, B }, mk: [["A", i, ""], ["B", j, "", { k: 2 }], ["B", k, "?", { r: 0 }]].filter(x => !(x[0] === "B" && x[1] === k && k === j)) });
    const steps = [sDV0(sub(A, i), sub(B, i), a, b), S(`${M(W(sub(A, i)) + " + " + W(sub(B, j)) + " = 180^\\circ")}.`, KB_CT, `${M(W(sub(B, i)))} và ${M(W(sub(B, j)))} kề bù, mà ${M(W(sub(B, i)) + " = " + W(sub(A, i)))}.`, [`${M(W(sub(B, i)) + " + " + W(sub(B, j)) + " = 180^\\circ")}.`, `Thay ${M(W(sub(B, i)) + " = " + W(sub(A, i)))}: ${M(W(sub(A, i)) + " + " + W(sub(B, j)) + " = 180^\\circ")}.`]),
      S(`${M(W(sub(A, i)) + " = (180^\\circ + " + dg(Dd) + ") : 2 = " + dg(X))}, ${M(W(sub(B, j)) + " = " + dg(Y))}.`, `Tổng – hiệu: số lớn = (tổng + hiệu) : 2.`, `Tổng ${DG(180)}, hiệu ${DG(Dd)}.`, [`${M("(180 + " + Dd + ") : 2 = " + X)}.`, `${M("180 - " + X + " = " + Y)}.`])];
    if (k !== j) steps.push(sSame(B, j, k, Y));
    return { t: "num", q: `Cho hình vẽ, ${MP(a, b)} và ${M(W(sub(A, i)) + " - " + W(sub(B, j)) + " = " + dg(Dd))}. Tính ${M(W(sub(B, k)))} (đơn vị: độ).`, a: angB(phi, k), fig: g.svg(),
      gy: `Chứng tỏ ${M(W(sub(A, i)) + " + " + W(sub(B, j)) + " = 180^\\circ")} rồi dùng tổng – hiệu.`, c: { P: g.PT, A, B, i, j, k, D: Dd },
      lg: LG(`Chuyển ${M(W(sub(A, i)))} về đỉnh ${M(B)} bằng góc đồng vị để có hai góc kề bù, rồi giải bài toán tổng – hiệu.`, steps, `${M(W(sub(B, k)) + " = " + dg(angB(phi, k)))}.`) };
  });
  // 53 a // b: biết tỉ số hai góc ở hai đỉnh
  add(6, B10, "Tỉ số hai góc tạo bởi cát tuyến với hai đường thẳng song song", SGK + B10, r => {
    const [a, b, c] = P(r, LNS), [A, B] = P(r, NMS), [m, n] = SH(r, P(r, RATIO)), X = 180 * m / (m + n), i = R(r, 1, 4), j = P(r, i % 2 ? [2, 4] : [1, 3]), ask = P(r, [0, 1]);
    if (X > 75 && X < 105 || X < 30 || X > 150) return null;
    const phi = i % 2 ? X : 180 - X, Y = 180 - X, g = TR({ phi, n: { a, b, c, A, B }, mk: [["A", i, ask ? "" : "?"], ["B", j, ask ? "?" : "", { k: 2 }]] });
    const as = ask ? sub(B, j) : sub(A, i), av = ask ? Y : X;
    return { t: "num", q: `Cho hình vẽ, ${MP(a, b)} và ${M(W(sub(A, i)) + " : " + W(sub(B, j)) + " = " + m + " : " + n)}. Tính ${M(W(as))} (đơn vị: độ).`, a: av, fig: g.svg(),
      gy: `Chứng tỏ hai góc này có tổng ${DG(180)}.`, c: { P: g.PT, A, B, i, j, m, n, ask },
      lg: LG(`${M(W(sub(A, i)))} bằng góc đồng vị ${M(W(sub(B, i)))}, mà ${M(W(sub(B, i)))} kề bù với ${M(W(sub(B, j)))} nên tổng hai góc đã cho bằng ${DG(180)}.`, [
        S(`${M(W(sub(A, i)) + " + " + W(sub(B, j)) + " = 180^\\circ")}.`, DV_CT + " " + KB_CT, `${M(W(sub(B, i)) + " = " + W(sub(A, i)))} (đồng vị, ${MP(a, b)}); ${M(W(sub(B, i)))} và ${M(W(sub(B, j)))} kề bù.`, [`${M(W(sub(B, i)) + " + " + W(sub(B, j)) + " = 180^\\circ")}.`, `Thay ${M(W(sub(B, i)))} bởi ${M(W(sub(A, i)))}.`]),
        S(`Mỗi phần ${M("180^\\circ : " + (m + n) + " = " + dg(180 / (m + n)))}; ${M(W(as) + " = " + dg(av))}.`, `Tổng – tỉ: giá trị một phần = tổng : tổng số phần.`, `${M(W(sub(A, i)))} chiếm ${m} phần, ${M(W(sub(B, j)))} chiếm ${n} phần.`,
          [`${M(W(sub(A, i)) + " = " + m + " \\cdot " + 180 / (m + n) + " = " + X)}.`, `${M(W(sub(B, j)) + " = " + n + " \\cdot " + 180 / (m + n) + " = " + Y)}.`])], `${M(W(as) + " = " + dg(av))}.`) };
  });
  // 54 sắp xếp các góc theo số đo
  add(6, B8, "So sánh, sắp xếp các góc", SGK + B8, r => {
    const [x, y, z, t] = P(r, RAYS), O = P(r, VTX), u = 5 * R(r, 5, 18), v = 5 * R(r, 5, 18), tang = P(r, [0, 1]);
    if (u + v > 160) return null;
    const L = [[x + O + z, u, [x, z]], [z + O + t, v, [z, t]], [t + O + y, 180 - u - v, [t, y]], [x + O + t, u + v, [x, t]], [z + O + y, 180 - u, [z, y]]];
    const pick = SH(r, L).slice(0, 4), vals = pick.map(p => p[1]).sort((p, q) => p - q); if (vals.some((w, k) => k && w - vals[k - 1] < 10)) return null;
    const ord = pick.slice().sort((p, q) => tang ? p[1] - q[1] : q[1] - p[1]);
    const g = STAR({ v: O, rays: [[x, 180], [y, 0], [z, 180 - u], [t, 180 - u - v]], arcs: [[z, x, u + "°", {}], [t, z, v + "°", { k: 2 }]] });
    return { t: "order", q: `Trên đường thẳng ${M(x + y)} lấy điểm ${M(O)}; vẽ hai tia ${M(O + z)}, ${M(O + t)} cùng phía với ${M(x + y)} sao cho ${WV(x + O + z, u)}, ${WV(z + O + t, v)} (hình vẽ). Sắp xếp các góc theo thứ tự số đo ${tang ? "tăng dần" : "giảm dần"}.`,
      items: ord.map(p => M(W(p[0]))), fig: g.svg(), gy: `Tính số đo từng góc (cộng góc hoặc kề bù) rồi so sánh.`, c: { P: g.PT, O, rays: ord.map(p => p[2]), tang },
      lg: LG(`Tính số đo cả bốn góc bằng cộng góc và tính chất hai góc kề bù.`, [
        S(`${pick.map(p => M(W(p[0]) + " = " + dg(p[1]))).join("; ")}.`, `${KB_CT} Nếu tia ${M("Oz")} nằm giữa thì góc lớn bằng tổng hai góc nhỏ.`, `Dùng: ${M(W(x + O + t) + " = " + W(x + O + z) + " + " + W(z + O + t))}; các góc có cạnh ${M(O + y)} kề bù với góc có cạnh ${M(O + x)}.`,
          [`${M(W(x + O + t) + " = " + u + " + " + v + " = " + (u + v))}.`, `${M(W(z + O + y) + " = 180 - " + u + " = " + (180 - u))}.`, `${M(W(t + O + y) + " = 180 - " + (u + v) + " = " + (180 - u - v))}.`]),
        S(`Thứ tự ${tang ? "tăng" : "giảm"} dần: ${ord.map(p => M(W(p[0]))).join(", ")}.`, `So sánh các số đo.`, `Xếp từ ${tang ? "nhỏ đến lớn" : "lớn đến nhỏ"}.`, [ord.map(p => p[1] + "°").join(tang ? " < " : " > ") + "."])], `${ord.map(p => M(W(p[0]))).join(" → ")}.`) };
  });
  // 55 đường vuông góc với một trong hai đường thẳng song song (hình có góc nhiễu)
  add(6, B10, "Vuông góc với một trong hai đường thẳng song song – tính góc", GK + "THCS Phước Bửu – TP HCM (Bài 4c)", r => {
    const [A, B, C, D, E] = P(r, [["A", "B", "C", "D", "E"], ["M", "N", "P", "Q", "K"], ["A", "B", "C", "D", "H"]]), v = 5 * R(r, 8, 26), h = 45, ask = P(r, ["AED", "ABC", "BED"]);
    if (v > 80 && v < 100) return null;
    const Cp = [R(r, 40, 70), -h], Bp = pol(Cp, 180 - v, 2 * h / Math.sin(rad(v))), Dp = [Math.min(Bp[0], Cp[0]) - 60, -h], Ap = [Dp[0] - 40, h], Ep = [Dp[0], h], hi = Math.max(Bp[0], Cp[0]) + 40;
    const g = FG(); g.seg([Ap[0] - 15, h], [hi, h]).seg([Ap[0] - 15, -h], [hi, -h]).seg(Bp, Cp).seg(Dp, Ep); g.right(Dp, 0).arc(Cp, 180 - v, 180, 12, v + "°", {});
    const asked = { AED: [Ap, Ep, Dp, 180, 270], ABC: [Ap, Bp, Cp, 180, 360 - v], BED: [Bp, Ep, Dp, 270, 360] }[ask]; g.arc(asked[1], asked[3], asked[4], 12, "?", { k: 2 });
    g.pt(A, Ap, [], 11, 90).pt(B, Bp, [], 11, 70).pt(C, Cp, [], 11, 290).pt(D, Dp, [], 11, 250).pt(E, Ep, [], 11, 110);
    const av = ask === "ABC" ? 180 - v : 90, nmA = { AED: A + E + D, ABC: A + B + C, BED: B + E + D }[ask];
    const steps = ask === "ABC" ? [S(`${M(W(A + B + C) + " + " + W(B + C + D) + " = 180^\\circ")}.`, `Qua ${M(B)} kẻ tia ${M(B + "x")} ngược hướng với ${M(B + A)}: ${M(W(C + B + "x") + " = " + W(B + C + D))} (so le trong, ${M(PAR(A + B, C + D))}) và ${M(W(A + B + C) + " + " + W(C + B + "x") + " = 180^\\circ")} (kề bù).`,
      `${M(A)} và ${M(D)} nằm cùng phía đối với ${M(B + C)}; hai góc này bù nhau.`, [`Gọi ${M(B + "x")} là tia đối của tia ${M(B + A)}.`, `${M(W(C + B + "x") + " = " + W(B + C + D) + " = " + dg(v))} (so le trong).`, `${M(W(A + B + C) + " = 180^\\circ - " + dg(v) + " = " + dg(180 - v))} (kề bù).`])]
      : [S(`${M(PAR(A + B, C + D))} và ${M(PER(D + E, C + D))} nên ${M(PER(D + E, A + B))}.`, `Nếu một đường thẳng vuông góc với một trong hai đường thẳng song song thì nó cũng vuông góc với đường thẳng kia.`, `Đường thẳng ${M(D + E)} vuông góc với ${M(C + D)}, mà ${M(PAR(A + B, C + D))}.`, [`${M(PER(D + E, A + B))} tại ${M(E)}.`, `Góc ${M(W(nmA))} là góc tạo bởi ${M(E + D)} và một tia của đường thẳng ${M(A + B)}.`]),
        S(`${M(W(nmA) + " = 90^\\circ")}.`, `Hai đường thẳng vuông góc tạo thành bốn góc vuông.`, `Không cần dùng số đo ${DG(v)} (dữ kiện gây nhiễu).`, [`${M(W(nmA) + " = 90^\\circ")}.`], `Lỗi hay gặp: dùng góc ${DG(v)} của đường thẳng ${M(B + C)} để tính.`)];
    return { t: "mc", q: `Cho hình vẽ, ${M(PAR(A + B, C + D))}, ${WV(B + C + D, v)}. Qua ${M(D)} vẽ đường thẳng vuông góc với ${M(C + D)}, cắt ${M(A + B)} tại ${M(E)}. Số đo ${M(W(nmA))} là`, a: ODG(av), d: ds3(av, [v, 180 - v, 90 - v, 90 + v, 2 * v].filter(w => w !== av)), fig: g.svg(),
      gy: ask === "ABC" ? `${M(W(A + B + C))} và ${M(W(B + C + D))} là hai góc trong cùng phía.` : `Đường thẳng vuông góc với ${M(C + D)} thì cũng vuông góc với ${M(A + B)}.`, c: { P: g.PT, A, B, C, D, E, v, g: [...nmA] },
      lg: LG(ask === "ABC" ? `Dùng góc so le trong và góc kề bù.` : `Dùng tính chất: vuông góc với một trong hai đường thẳng song song thì vuông góc với đường thẳng kia.`, steps, `Chọn ${M(W(nmA) + " = " + dg(av))}.`) };
  });
  // 56 nhiều đường thẳng song song cắt bởi một cát tuyến: đếm góc
  add(6, B10, "Nhiều đường thẳng song song cùng bị cắt bởi một đường thẳng", SGK + B10, r => {
    const k = R(r, 2, 5), phi = PH(r, 7, 29), ask = P(r, ["eq", "eq", "sup", "tong"]), nm = ["a", "b", "c", "d", "e"].slice(0, k), tn = P(r, ["m", "t", "p"]);
    const g = FG(), hgap = 34, V = nm.map((_, j) => pol([0, 0], phi + 180, j * hgap / Math.sin(rad(phi))));
    const lo = Math.min(...V.map(p => p[0])) - 70, hi = Math.max(...V.map(p => p[0])) + 70;
    V.forEach((p, j) => { g.seg([lo, p[1]], [hi, p[1]]).txt([hi + 9, p[1] + 5], nm[j], { it: true }).keep(nm[j] + "-", [lo, p[1]]).keep(nm[j] + "+", [hi, p[1]]).keep("V" + j, p); });
    g.line(V[0], phi, (k - 1) * hgap / Math.sin(rad(phi)) + 30, 30).txt(pol(V[0], phi, 40), tn, { it: true }).keep("t+", pol(V[0], phi, 30)).keep("t-", pol(V[k - 1], phi + 180, 30));
    g.arc(V[0], 0, phi, 12, phi + "°", {});
    const val = ask === "sup" ? 180 - phi : phi, av = ask === "tong" ? 360 * k : 2 * k;
    return { t: "num", q: ask === "tong" ? `Cho ${k} đường thẳng song song ${nm.map(M).join(", ")} cùng bị đường thẳng ${M(tn)} cắt (hình vẽ). Tính tổng số đo của tất cả các góc (không kể góc bẹt) tạo thành tại các giao điểm (đơn vị: độ).`
      : `Cho ${k} đường thẳng song song ${nm.map(M).join(", ")} cùng bị đường thẳng ${M(tn)} cắt; một góc tạo thành bằng ${DG(phi)} (hình vẽ). Trong tất cả các góc (không kể góc bẹt) tạo thành tại các giao điểm, có bao nhiêu góc bằng ${DG(val)}?`, a: av, fig: g.svg(),
      gy: ask === "tong" ? `Tại mỗi giao điểm, bốn góc có tổng ${DG(360)}.` : `Tại mỗi giao điểm có hai góc bằng ${DG(phi)} và hai góc bằng ${DG(180 - phi)}.`, c: { P: g.PT, k, nm, ask, val, phi },
      lg: LG(ask === "tong" ? `Có ${k} giao điểm; tại mỗi giao điểm bốn góc tạo thành hai cặp kề bù.` : `Mỗi đường thẳng song song tạo với ${M(tn)} các góc bằng nhau (đồng vị); tại mỗi giao điểm bốn góc gồm hai cặp đối đỉnh.`, [
        ask === "tong" ? S(`Tổng bốn góc tại một giao điểm bằng ${M("180^\\circ + 180^\\circ = 360^\\circ")}.`, KB_CT, `Bốn góc tạo thành hai cặp góc kề bù.`, [`Hai cặp kề bù: ${M("2 \\cdot 180^\\circ = 360^\\circ")}.`])
          : S(`Tại mỗi giao điểm có đúng 2 góc bằng ${DG(val)}.`, `${DV_CT} ${DD_CT}`, `Góc ${DG(phi)} có góc đồng vị bằng nó tại mọi giao điểm; góc đối đỉnh với nó cũng bằng nó; hai góc còn lại bằng ${M("180^\\circ - " + dg(phi) + " = " + dg(180 - phi))}.`,
            [`Tại mỗi giao điểm: hai góc ${DG(phi)}, hai góc ${DG(180 - phi)}.`, `Vì ${M(dg(phi) + " \\ne " + dg(180 - phi))} nên mỗi giao điểm có đúng 2 góc bằng ${DG(val)}.`]),
        S(ask === "tong" ? `Tổng: ${M(k + " \\cdot 360^\\circ = " + dg(360 * k))}.` : `Có ${M(k + " \\cdot 2 = " + 2 * k)} góc.`, `Nhân số giao điểm với số góc (tổng) ở mỗi giao điểm.`, `Có ${k} giao điểm.`, [ask === "tong" ? `${M(k + " \\cdot 360 = " + 360 * k)}.` : `${M(k + " \\cdot 2 = " + 2 * k)}.`])], ask === "tong" ? `${DG(360 * k)}.` : `${2 * k} góc.`) };
  });
  // 57 kéo thả lí do: chứng minh a // b từ cặp góc "so le ngoài" bằng nhau
  add(6, B9, "Điền lí do chứng minh hai đường thẳng song song", SGK + B9, r => {
    const [a, b, c] = P(r, LNS), [A, B] = P(r, NMS), phi = PH(r), pr = P(r, [[1, 3], [2, 4]]), v = angA(phi, pr[0]);
    const g = TR({ phi, n: { a, b, c, A, B }, mk: [["A", pr[0], v + "°"], ["B", pr[1], v + "°", { k: 2 }]] }), A1 = W(sub(A, pr[0])), B3 = W(sub(B, pr[1])), B1 = W(sub(B, pr[0]));
    return { t: "fill", q: `Cho hình vẽ, ${M(A1 + " = " + B3 + " = " + dg(v))}. Chứng minh ${MP(a, b)}: Ta có ${M(B1 + " = " + B3)} (hai góc [[1]]), mà ${M(A1 + " = " + B3)} nên ${M(A1 + " = " + B1)}. Hai góc ${M(A1)}, ${M(B1)} bằng nhau và ở vị trí [[2]] nên ${MP(a, b)}.`,
      slots: ["đối đỉnh", "đồng vị"], extra: ["kề bù", "so le trong"], fig: g.svg(), gy: `${M(B1)} và ${M(B3)} chung đỉnh ${M(B)}; ${M(A1)} và ${M(B1)} cùng vị trí ở hai giao điểm.`, c: { P: g.PT, A, B, pr, v },
      lg: LG(`Hai góc đã cho chưa phải cặp so le trong hay đồng vị; dùng góc đối đỉnh để chuyển về cặp đồng vị.`, [
        S(`${M(B1)}, ${M(B3)}: hai góc đối đỉnh.`, DD_CT, `Hai góc chung đỉnh ${M(B)}, các cạnh đôi một là tia đối.`, [`Ô 1: "đối đỉnh".`]),
        S(`${M(A1)}, ${M(B1)}: hai góc đồng vị, bằng nhau nên ${MP(a, b)}.`, DH_CT, `Cùng vị trí tương ứng (cùng mang số ${pr[0]}).`, [`Ô 2: "đồng vị".`])], `Ô 1: đối đỉnh; ô 2: đồng vị.`) };
  });
  // 58 xy // zt, tia phân giác của một góc tại B
  add(6, B10, "Hai đường thẳng song song và tia phân giác", GK + "THCS Lê Quý Đôn – Bắc Ninh (tự luận c)", r => {
    const [A, B] = P(r, NMS), phi = 2 * R(r, 18, 72), wh = P(r, [1, 2]);
    if (phi > 80 && phi < 100) return null;
    const g = TR({ phi, n: { a: "y", b: "t", c: "m", A, B }, nums: false, ext: 70 }); g.txt([g.lo - 9, 6], "x", { it: true }); g.txt(pol(g.B, 180 + g.psi, (g.B[0] - g.lo) + 9), "z", { it: true }); g.txt(pol(g.B, phi + 180, 49), "n", { it: true });
    [["y", "a+"], ["x", "a-"], ["t", "b+"], ["z", "b-"], ["m", "c+"], ["n", "c-"]].forEach(([u, v]) => g.keep(u, g.PT[v]));
    const sec = wh === 1 ? [0, phi] : [phi, 180], bis = (sec[0] + sec[1]) / 2, Bp = g.B; g.ray(Bp, bis, 70).keep("k", pol(Bp, bis, 70)).txt(pol(Bp, bis, 79), "k", { it: true });
    g.arc(g.A, 180, 180 + phi, 12, phi + "°", {}); g.arc(Bp, sec[0], bis, 13, "", { k: 2 }); g.arc(Bp, bis, sec[1], 13, "", { k: 2 });
    const whole = wh === 1 ? A + B + "t" : A + B + "z", part = wh === 1 ? "k" + B + "t" : "k" + B + "z", vw = wh === 1 ? phi : 180 - phi;
    g.txt(pol(Bp, wh === 1 ? bis / 2 : (bis + 180) / 2, 30), "?", {});
    return { t: "num", q: `Cho ${M(PAR("xy", "zt"))}, đường thẳng ${M("mn")} cắt ${M("xy")} tại ${M(A)}, cắt ${M("zt")} tại ${M(B)}, ${WV("x" + A + B, phi)}. Tia ${M(B + "k")} là tia phân giác của ${M(W(whole))} (hình vẽ). Tính ${M(W(part))} (đơn vị: độ).`, a: vw / 2, fig: g.svg(),
      gy: `Tính ${M(W(whole))} trước (so le trong${wh === 2 ? ", rồi kề bù" : ""}).`, c: { P: g.PT, A, B, phi, part: [...part], whole: [...whole] },
      lg: LG(`Tìm ${M(W(whole))} nhờ ${M(PAR("xy", "zt"))}, rồi chia đôi.`, [sSL("x" + A + B, A + B + "t", phi, "xy", "zt"), ...(wh === 2 ? [sKB(A + B + "t", A + B + "z", phi)] : []), sPGh(B + "k", whole, part, vw)], `${M(W(part) + " = " + dg(vw / 2))}.`) };
  });
  // 59 đúng/sai: khẳng định về số đo một góc khi a // b
  add(6, B10, "Khẳng định về số đo góc – đúng hay sai", SGK + B10, r => {
    const [a, b, c] = P(r, LNS), [A, B] = P(r, NMS), phi = PH(r), V = P(r, ["A", "B"]), i = R(r, 1, 4), j = R(r, 1, 4), tr = P(r, [0, 1]);
    const Vn = V === "A" ? A : B, On = V === "A" ? B : A, Oo = V === "A" ? "B" : "A", v = angA(phi, i), cor = angA(phi, j), cl = tr ? cor : 180 - cor;
    const g = TR({ phi, n: { a, b, c, A, B }, mk: [[V, i, v + "°"], [Oo, j, "", { k: 2 }]] });
    return { t: "tf", q: `Cho hình vẽ, ${MP(a, b)} và ${WV(sub(Vn, i), v)}. Khẳng định: "${WV(sub(On, j), cl)}". Đúng hay sai?`, a: !!tr, fig: g.svg(),
      gy: `Chuyển ${M(W(sub(Vn, i)))} sang đỉnh ${M(On)} bằng góc đồng vị, rồi dùng đối đỉnh/kề bù.`, c: { P: g.PT, A, B, V, i, j, v, cl },
      lg: LG(`Tính đúng ${M(W(sub(On, j)))} rồi so với số đo trong khẳng định.`, [sDV(sub(Vn, i), sub(On, i), v, a, b), ...(i === j ? [] : [sSame(On, i, j, v)]),
        S(`So sánh: ${M(W(sub(On, j)) + " = " + dg(cor))} ${tr ? "đúng bằng" : "khác"} ${DG(cl)}.`, `Đối chiếu kết quả tính được với khẳng định.`, `${tr ? "Trùng khớp." : "Khẳng định nhầm giữa góc và góc kề bù với nó."}`, [`${M(dg(cor) + (tr ? " = " : " \\ne ") + dg(cl))}.`])], tr ? `ĐÚNG.` : `SAI.`) };
  });
  // 60 bài toán thực tế: hai đường song song bị cắt
  add(6, B10, "Bài toán thực tế – hai đường song song bị cắt", SGK + B10, r => {
    const ctx = P(r, [["Hai thanh ray tàu hoả", "một con đường"], ["Hai bờ kênh", "một cây cầu"], ["Hai mép của một con đường thẳng", "một vạch kẻ đường cho người đi bộ đi xiên"], ["Hai dòng kẻ ngang trên trang vở", "một chiếc thước kẻ đặt xiên"], ["Hai thanh ngang của chiếc thang", "một sợi dây căng xiên"]]);
    const [a, b, c] = P(r, LNS), [A, B] = P(r, NMS), phi = PH(r), i = R(r, 1, 4), j = R(r, 1, 4), v = angA(phi, i), aj = angA(phi, j);
    const g = TR({ phi, n: { a, b, c, A, B }, mk: [["A", i, v + "°"], ["B", j, "?", { k: 2 }]] });
    return { t: "num", q: `${ctx[0]} được coi là hai đường thẳng song song ${M(a)}, ${M(b)}; ${ctx[1]} được coi là đường thẳng ${M(c)} cắt ${M(a)}, ${M(b)} tại ${M(A)}, ${M(B)} (hình vẽ). Biết ${WV(sub(A, i), v)}. Tính ${M(W(sub(B, j)))} (đơn vị: độ).`, a: aj, fig: g.svg(),
      gy: `Dùng góc đồng vị để chuyển sang điểm ${M(B)}.`, c: { P: g.PT, A, B, i, j, v },
      lg: LG(`Mô hình hoá thành hai đường thẳng song song bị một đường thẳng cắt.`, [sDV(sub(A, i), sub(B, i), v, a, b), ...(i === j ? [] : [sSame(B, i, j, v)])], `${M(W(sub(B, j)) + " = " + dg(aj))}.`) };
  });

  /* ======================= CẢNH GIỚI 7 – VẬN DỤNG ======================= */
  // 61 góc "chữ Z gãy": tính góc AOB
  add(7, B10, "Góc tạo bởi hai đoạn thẳng nối hai đường thẳng song song", GK + "TH-THCS Tây Hồ – Hà Nội (tự luận hình)", r => {
    const n = P(r, [{ a: "a", b: "b", A: "A", B: "B", O: "O", M: "M", N: "N" }, { a: "m", b: "n", A: "E", B: "F", O: "O", M: "P", N: "Q" }, { a: "x", b: "y", A: "A", B: "B", O: "C", M: "M", N: "N" }]), al = 5 * R(r, 5, 15), be = 5 * R(r, 5, 15);
    const g = ZIG({ al, be, n }); g.arc(g.A, -al, 0, 13, al + "°", {}); g.arc(g.B, 0, be, 13, be + "°", { k: 2 }); g.arc(g.O, 180 - al, 180 + be, 13, "?", { fill: false });
    const t = n.O === "O" ? "t" : "z";
    return { t: "num", q: `Cho ${MP(n.a, n.b)}, điểm ${M(n.A)} thuộc ${M(n.a)}, ${M(n.B)} thuộc ${M(n.b)}, điểm ${M(n.O)} nằm giữa hai đường thẳng (hình vẽ). Biết ${WV(n.M + n.A + n.O, al)}, ${WV(n.N + n.B + n.O, be)}. Tính ${M(W(n.A + n.O + n.B))} (đơn vị: độ).`, a: al + be, fig: g.svg(),
      gy: `Qua ${M(n.O)} kẻ tia ${M(n.O + t)} song song với ${M(n.a)}.`, c: { P: g.PT, n, al, be },
      lg: LG(`Kẻ thêm tia ${M(n.O + t)} song song với ${M(n.a)} (nằm trong ${M(W(n.A + n.O + n.B))}) để tách góc cần tính thành hai góc so le trong.`, [
        S(`Kẻ ${M(n.O + t)} ${M("\\mathbin{//}")} ${M(n.a)} thì ${M(n.O + t)} ${M("\\mathbin{//}")} ${M(n.b)}.`, `Hai đường thẳng phân biệt cùng song song với một đường thẳng thứ ba thì song song với nhau.`, `Tia ${M(n.O + t)} hướng sang trái, nằm trong ${M(W(n.A + n.O + n.B))}.`, [`${M(n.O + t)} ${M("\\mathbin{//}")} ${M(n.a)} (cách vẽ).`, `${MP(n.a, n.b)} nên đường thẳng chứa ${M(n.O + t)} cũng song song với ${M(n.b)}.`]),
        sSL(n.M + n.A + n.O, n.A + n.O + t, al, n.O + t, n.a), sSL(n.N + n.B + n.O, t + n.O + n.B, be, n.O + t, n.b), sSum(n.A + n.O + n.B, n.A + n.O + t, t + n.O + n.B, al, be, n.O + t)], `${M(W(n.A + n.O + n.B) + " = " + dg(al + be))}.`) };
  });
  // 62 chữ Z gãy: biết góc AOB, tính một góc
  add(7, B10, "Tìm góc khi biết góc tạo bởi hai đoạn thẳng nối hai đường thẳng song song", SGK + B10, r => {
    const n = P(r, [{ a: "a", b: "b", A: "A", B: "B", O: "O", M: "M", N: "N" }, { a: "m", b: "n", A: "C", B: "D", O: "O", M: "E", N: "F" }, { a: "d", b: "d'", A: "A", B: "B", O: "K", M: "M", N: "N" }]), al = 5 * R(r, 5, 16), be = 5 * R(r, 5, 16), sw = P(r, [0, 1]);
    const g = ZIG({ al, be, n }); g.arc(g.A, -al, 0, 13, sw ? al + "°" : "?", {}); g.arc(g.B, 0, be, 13, sw ? "?" : be + "°", { k: 2 }); g.arc(g.O, 180 - al, 180 + be, 13, (al + be) + "°", { fill: false });
    const t = "t", kn = sw ? n.M + n.A + n.O : n.N + n.B + n.O, kv = sw ? al : be, as = sw ? n.N + n.B + n.O : n.M + n.A + n.O, av = sw ? be : al;
    return { t: "num", q: `Cho ${MP(n.a, n.b)}, ${M(n.A)} thuộc ${M(n.a)}, ${M(n.B)} thuộc ${M(n.b)}, ${M(n.O)} nằm giữa hai đường thẳng (hình vẽ). Biết ${WV(n.A + n.O + n.B, al + be)} và ${WV(kn, kv)}. Tính ${M(W(as))} (đơn vị: độ).`, a: av, fig: g.svg(),
      gy: `Kẻ ${M(n.O + t)} song song với ${M(n.a)} để có ${M(W(n.A + n.O + n.B) + " = " + W(n.M + n.A + n.O) + " + " + W(n.N + n.B + n.O))}.`, c: { P: g.PT, n, al, be, sw },
      lg: LG(`Kẻ tia ${M(n.O + t)} song song với ${M(n.a)}: góc ${M(W(n.A + n.O + n.B))} bằng tổng hai góc ở ${M(n.A)} và ${M(n.B)}.`, [
        S(`Kẻ ${M(n.O + t)} ${M("\\mathbin{//}")} ${M(n.a)} (nằm trong góc ${M(W(n.A + n.O + n.B))}); khi đó ${M(n.O + t)} ${M("\\mathbin{//}")} ${M(n.b)}.`, `Hai đường thẳng phân biệt cùng song song với đường thẳng thứ ba thì song song.`, `Đường phụ giúp xuất hiện các cặp góc so le trong.`, [`${M(n.O + t)} song song với cả ${M(n.a)} và ${M(n.b)}.`]),
        S(`${M(W(n.A + n.O + t) + " = " + W(n.M + n.A + n.O))}, ${M(W(t + n.O + n.B) + " = " + W(n.N + n.B + n.O))} (so le trong).`, SL_CT, `Áp dụng với cát tuyến ${M(n.A + n.O)} và ${M(n.B + n.O)}.`, [`Cộng lại: ${M(W(n.A + n.O + n.B) + " = " + W(n.M + n.A + n.O) + " + " + W(n.N + n.B + n.O))}.`]),
        S(`${M(W(as) + " = " + dg(al + be) + " - " + dg(kv) + " = " + dg(av))}.`, `Biết tổng và một số hạng thì số hạng kia bằng tổng trừ số hạng đã biết.`, `Thay số vào đẳng thức ở bước 2.`, [`${M(dg(al + be) + " = " + dg(kv) + " + " + W(as))}.`, `${M(W(as) + " = " + dg(av))}.`])], `${M(W(as) + " = " + dg(av))}.`) };
  });
  // 63 đúng/sai: tia song song với a có là tia phân giác?
  add(7, B10, "Tia song song có là tia phân giác không", GK + "TH-THCS Tây Hồ – Hà Nội (tự luận hình)", r => {
    const n = P(r, [{ a: "a", b: "b", A: "A", B: "B", O: "O", M: "M", N: "N" }, { a: "m", b: "n", A: "E", B: "F", O: "O", M: "P", N: "Q" }, { a: "d", b: "d'", A: "C", B: "D", O: "I", M: "M", N: "N" }, { a: "x", b: "y", A: "A", B: "B", O: "K", M: "E", N: "F" }]), al = 5 * R(r, 5, 16), tr = P(r, [0, 1]), be = tr ? al : al + P(r, [-15, -10, -5, 5, 10, 15]);
    const g = ZIG({ al, be, n }); g.ray(g.O, 180, 46, { dash: true }).keep("t", pol(g.O, 180, 46)).txt(pol(g.O, 180, 54), "t", { it: true });
    g.arc(g.A, -al, 0, 13, al + "°", {}); g.arc(g.B, 0, be, 13, be + "°", { k: 2 });
    return { t: "tf", q: `Cho ${MP(n.a, n.b)}, ${M(n.A)} thuộc ${M(n.a)}, ${M(n.B)} thuộc ${M(n.b)}, ${M(n.O)} nằm giữa hai đường thẳng; ${WV(n.M + n.A + n.O, al)}, ${WV(n.N + n.B + n.O, be)}. Qua ${M(n.O)} kẻ tia ${M(n.O + "t")} song song với ${M(n.a)}, nằm trong ${M(W(n.A + n.O + n.B))} (hình vẽ). Khẳng định: "Tia ${M(n.O + "t")} là tia phân giác của ${M(W(n.A + n.O + n.B))}". Đúng hay sai?`, a: !!tr, fig: g.svg(),
      gy: `Tính ${M(W(n.A + n.O + "t"))} và ${M(W("t" + n.O + n.B))} bằng góc so le trong rồi so sánh.`, c: { P: g.PT, n, al, be },
      lg: LG(`Tia ${M(n.O + "t")} là tia phân giác khi hai góc nó tạo với ${M(n.O + n.A)}, ${M(n.O + n.B)} bằng nhau.`, [
        sSL(n.M + n.A + n.O, n.A + n.O + "t", al, n.O + "t", n.a),
        S(`${M(n.O + "t \\mathbin{//} " + n.b)} nên ${M(W("t" + n.O + n.B) + " = " + W(n.N + n.B + n.O) + " = " + dg(be))}.`, `Hai đường thẳng cùng song song với đường thẳng thứ ba thì song song; ${SL_CT}`, `${M(n.O + "t \\mathbin{//} " + n.a)} và ${MP(n.a, n.b)}.`, [`${M(n.O + "t \\mathbin{//} " + n.b)}.`, `${M(W("t" + n.O + n.B) + " = " + dg(be))} (so le trong).`]),
        S(tr ? `${M(dg(al) + " = " + dg(be))} và tia ${M(n.O + "t")} nằm giữa nên là tia phân giác.` : `${M(dg(al) + " \\ne " + dg(be))} nên ${M(n.O + "t")} không là tia phân giác.`, PG_CT.replace(/Ot/g, n.O + "t"), `So sánh hai góc vừa tính.`, [`${M(W(n.A + n.O + "t") + " = " + dg(al))}, ${M(W("t" + n.O + n.B) + " = " + dg(be))}.`])], tr ? `ĐÚNG.` : `SAI.`) };
  });
  // 64 tia phân giác của góc tại B cắt đường thẳng a tại E
  add(7, B10, "Tia phân giác cắt đường thẳng song song", GK + "THCS Phú Diễn – Hà Nội (Bài hình b)", r => {
    const [a, b] = P(r, [["a", "b"], ["m", "n"], ["d", "d'"]]), [A, B, N, E] = P(r, [["A", "B", "N", "E"], ["M", "N", "Q", "K"], ["C", "D", "N", "E"]]), w = 2 * R(r, 25, 80), ask = P(r, [0, 1]), h = 40;
    if (w > 170) return null;
    const Bp = [0, -h], Ap = pol(Bp, w, 2 * h / Math.sin(rad(w))), Ep = pol(Bp, w / 2, 2 * h / Math.sin(rad(w / 2))), Np = [Math.max(Ep[0], 0) + 60, -h], lo = Math.min(Ap[0], 0) - 40, hi = Math.max(Ep[0], Np[0]) + 40;
    const g = FG(); g.seg([lo, h], [hi, h]).seg([lo, -h], [hi, -h]).line(Bp, w, 20, 2 * h / Math.sin(rad(w)) + 25).seg(Bp, Ep).txt([hi + 9, h + 5], a, { it: true }).txt([hi + 9, -h + 5], b, { it: true });
    g.arc(Bp, 0, w / 2, 14, "", { k: 2 }).arc(Bp, w / 2, w, 14, "", { k: 2 }).txt(pol(Bp, w / 4, 38), w + "°", { fs: 11 }); g.pt("H", [hi - 14, h], [0, 180], 11, 90);
    if (ask) g.arc(Ep, 180, 180 + w / 2, 12, "?", {}); else g.arc(Ep, 180 + w / 2, 360, 12, "?", {});
    g.pt(A, Ap, [], 12, 110).pt(B, Bp, [], 12, 250).pt(N, Np, [], 11, 270).pt(E, Ep, [], 12, 70);
    const as = ask ? A + E + B : B + E + "H", av = ask ? w / 2 : 180 - w / 2;
    return { t: "num", q: `Cho ${MP(a, b)}; ${M(A)} thuộc ${M(a)}; ${M(B)}, ${M(N)} thuộc ${M(b)} và ${WV(A + B + N, w)}. Tia phân giác của ${M(W(A + B + N))} cắt ${M(a)} tại ${M(E)} (hình vẽ${ask ? "" : `, ${M("H")} là một điểm thuộc ${M(a)} sao cho ${M(E)} nằm giữa ${M(A)} và ${M("H")}`}). Tính ${M(W(as))} (đơn vị: độ).`, a: av, fig: g.svg(),
      gy: `${M(W(A + E + B))} và ${M(W(E + B + N))} là hai góc so le trong.`, c: { P: g.PT, A, B, N, E, w, ask: [...as] },
      lg: LG(`Tia phân giác chia đôi ${M(W(A + B + N))}; sau đó dùng góc so le trong${ask ? "" : " và góc kề bù"}.`, [sPGh(B + E, A + B + N, E + B + N, w), sSL(E + B + N, A + E + B, w / 2, a, b), ...(ask ? [] : [sKB(A + E + B, B + E + "H", w / 2)])], `${M(W(as) + " = " + dg(av))}.`) };
  });
  // 65 tia đối của tia phân giác
  add(7, B8, "Tia đối của tia phân giác", SGK + B8, r => {
    const O = P(r, VTX), [x, y, t] = P(r, [["x", "y", "t"], ["x", "y", "m"], ["a", "b", "c"]]), w = 2 * R(r, 20, 75), th = R(r, -10, 10), sd = P(r, [x, y]);
    const g = STAR({ v: O, rays: [[x, th], [y, th + w], [t, th + w / 2], [t + "'", th + w / 2 + 180]], arcs: [[x, t, "", {}], [t, y, "", {}], [x, y, w + "°", { r: 30, fill: false }], sd === x ? [t + "'", x, "?", { r: 18, k: 2, fill: false }] : [y, t + "'", "?", { r: 18, k: 2, fill: false }]] });
    const as = sd + O + t + "'", av = 180 - w / 2;
    return { t: "num", q: `Cho ${WV(x + O + y, w)}, ${M(O + t)} là tia phân giác của ${M(W(x + O + y))}, ${M(O + t + "'")} là tia đối của tia ${M(O + t)} (hình vẽ). Tính ${M(W(as))} (đơn vị: độ).`, a: av, fig: g.svg(),
      gy: `${M(W(sd + O + t))} và ${M(W(as))} là hai góc kề bù.`, c: { P: g.PT, O, ask: [sd, t + "'"], x, y, t, w },
      lg: LG(`Tính ${M(W(sd + O + t))} (nửa góc) rồi dùng hai góc kề bù.`, [sPGh(O + t, x + O + y, sd === x ? x + O + t : t + O + y, w), sKB(sd === x ? x + O + t : t + O + y, as, w / 2, `Tia ${M(O + t)} và ${M(O + t + "'")} đối nhau, chung cạnh ${M(O + sd)}.`)], `${M(W(as) + " = " + dg(av))}.`) };
  });
  // 66 ba tia cùng phía: tia phân giác của góc yOz
  add(7, B8, "Tia phân giác của góc tạo bởi hai tia cùng phía", SGK + B8, r => {
    const O = P(r, VTX), [x, y, z, t] = P(r, RAYS), al = 5 * R(r, 4, 14), be = al + 10 * R(r, 2, 8), th = R(r, -5, 10);
    if (be > 165) return null;
    const g = STAR({ v: O, rays: [[x, th], [y, th + al], [z, th + be], [t, th + (al + be) / 2, 56]], arcs: [[x, y, al + "°", {}], [y, t, "", { r: 22, k: 2, fill: false }], [t, z, "", { r: 22, k: 2, fill: false }], [x, z, be + "°", { r: 48, fill: false }], [x, t, "?", { r: 34, fill: false }]] });
    const m = (al + be) / 2;
    return { t: "num", q: `Trên cùng một nửa mặt phẳng bờ chứa tia ${M(O + x)}, vẽ hai tia ${M(O + y)}, ${M(O + z)} sao cho ${WV(x + O + y, al)}, ${WV(x + O + z, be)}. Vẽ tia ${M(O + t)} là tia phân giác của ${M(W(y + O + z))} (hình vẽ). Tính ${M(W(x + O + t))} (đơn vị: độ).`, a: m, fig: g.svg(),
      gy: `Tính ${M(W(y + O + z))} trước, rồi ${M(W(x + O + t) + " = " + W(x + O + y) + " + " + W(y + O + t))}.`, c: { P: g.PT, O, x, y, z, t, al, be },
      lg: LG(`Vì ${M(dg(al) + " < " + dg(be))} nên tia ${M(O + y)} nằm giữa ${M(O + x)} và ${M(O + z)}.`, [sDiff(y + O + z, x + O + z, x + O + y, be, al, O + y), sPGh(O + t, y + O + z, y + O + t, be - al), sSum(x + O + t, x + O + y, y + O + t, al, (be - al) / 2, O + y)], `${M(W(x + O + t) + " = " + dg(m))}.`) };
  });
  // 67 tia phân giác và một tia nằm trong góc
  add(7, B8, "Góc tạo bởi tia phân giác với một tia nằm trong góc", SGK + B8, r => {
    const O = P(r, VTX), [x, y, t, z] = P(r, [["x", "y", "t", "z"], ["x", "y", "m", "n"], ["a", "b", "c", "d"]]), w = 10 * R(r, 8, 16), u = 5 * R(r, 2, w / 5 - 2), th = R(r, -10, 10);
    if (Math.abs(u - w / 2) < 10) return null;
    const g = STAR({ v: O, rays: [[x, th], [y, th + w], [t, th + w / 2], [z, th + u, 60]], arcs: [[x, y, w + "°", { r: 50, fill: false }], [x, z, u + "°", { r: 15 }], u < w / 2 ? [z, t, "?", { r: 30, k: 2, fill: false }] : [t, z, "?", { r: 30, k: 2, fill: false }]] });
    const av = Math.abs(u - w / 2);
    return { t: "num", q: `Cho ${WV(x + O + y, w)}, tia ${M(O + t)} là tia phân giác của ${M(W(x + O + y))}. Tia ${M(O + z)} nằm trong ${M(W(x + O + y))} sao cho ${WV(x + O + z, u)} (hình vẽ). Tính ${M(W(z + O + t))} (đơn vị: độ).`, a: av, fig: g.svg(),
      gy: `Tính ${M(W(x + O + t))} rồi so sánh với ${M(W(x + O + z))}.`, c: { P: g.PT, O, x, y, z, t, w, u },
      lg: LG(`${M(W(x + O + t))} bằng nửa ${M(W(x + O + y))}; ${M(W(z + O + t))} là hiệu của ${M(W(x + O + t))} và ${M(W(x + O + z))}.`, [sPGh(O + t, x + O + y, x + O + t, w),
        u < w / 2 ? sDiff(z + O + t, x + O + t, x + O + z, w / 2, u, O + z) : sDiff(t + O + z, x + O + z, x + O + t, u, w / 2, O + t)], `${M(W(z + O + t) + " = " + dg(av))}.`) };
  });
  // 68 ba đường thẳng đồng quy
  add(7, B8, "Ba đường thẳng cùng đi qua một điểm", SGK + B8, r => {
    const O = P(r, VTX), [p, q, s] = P(r, [["a", "b", "c"], ["x", "y", "z"], ["m", "n", "p"]]), b1 = 5 * R(r, 6, 16), b2 = 5 * R(r, 6, 16), th = R(r, -10, 10), tg = R(r, 0, 4);
    if (b1 + b2 > 150) return null;
    const rays = [[p, th], [q, th + b1], [s, th + b1 + b2], [p + "'", th + 180], [q + "'", th + b1 + 180], [s + "'", th + b1 + b2 + 180]];
    const T = [[p + "'", s + "'", b1 + b2], [s, p + "'", 180 - b1 - b2], [q + "'", s + "'", b2], [q, p + "'", 180 - b1], [s, q + "'", 180 - b2]][tg];
    const g = STAR({ v: O, rays, L: 64, arcs: [[p, q, b1 + "°", {}], [q, s, b2 + "°", { k: 2 }], [T[0], T[1], "?", { r: 26, fill: false }]] });
    const nmT = T[0] + O + T[1], st = [
      () => [sSum(p + O + s, p + O + q, q + O + s, b1, b2, O + q), sDD(p + O + s, nmT, b1 + b2)],
      () => [sSum(p + O + s, p + O + q, q + O + s, b1, b2, O + q), sKB(p + O + s, nmT, b1 + b2, `Hai tia ${M(O + p)}, ${M(O + p + "'")} đối nhau, chung cạnh ${M(O + s)}.`)],
      () => [sDD(q + O + s, nmT, b2)], () => [sKB(p + O + q, nmT, b1, `Hai tia ${M(O + p)}, ${M(O + p + "'")} đối nhau, chung cạnh ${M(O + q)}.`)], () => [sKB(q + O + s, nmT, b2, `Hai tia ${M(O + q)}, ${M(O + q + "'")} đối nhau, chung cạnh ${M(O + s)}.`)]][tg]();
    return { t: "num", q: `Ba đường thẳng ${M(p + p + "'")}, ${M(q + q + "'")}, ${M(s + s + "'")} cùng đi qua ${M(O)} (hình vẽ). Biết ${WV(p + O + q, b1)}, ${WV(q + O + s, b2)}. Tính ${M(W(nmT))} (đơn vị: độ).`, a: T[2], fig: g.svg(),
      gy: `Dùng cộng góc, hai góc đối đỉnh, hai góc kề bù.`, c: { P: g.PT, O, T: T.slice(0, 2), b1, b2, g1: [p, q], g2: [q, s] },
      lg: LG(`Nhìn hình để thấy ${M(W(nmT))} liên hệ thế nào với các góc đã biết.`, st, `${M(W(nmT) + " = " + dg(T[2]))}.`) };
  });
  // 69 tia phân giác của hai góc đối đỉnh
  add(7, B8, "Tia phân giác của hai góc đối đỉnh", SGK + B8, r => {
    const O = P(r, VTX), nm = P(r, [["x", "y"], ["a", "b"], ["u", "v"]]), [m, n] = P(r, [["m", "n"], ["t", "z"], ["p", "q"]]), s1 = 2 * R(r, 20, 70), th = R(r, -15, 10);
    if (s1 === 90) return null;
    const [x, y] = nm, rays = [[x, th], [y, th + s1], [x + "'", th + 180], [y + "'", th + s1 + 180], [m, th + s1 / 2, 52], [n, th + s1 / 2 + 180, 52]];
    const g = STAR({ v: O, rays, arcs: [[x, m, "", {}], [m, y, "", {}], [x + "'", n, "", { k: 2 }], [n, y + "'", "", { k: 2 }]] });
    return { t: "mc", q: `Hai đường thẳng ${M(x + x + "'")}, ${M(y + y + "'")} cắt nhau tại ${M(O)}, ${WV(x + O + y, s1)}. Gọi ${M(O + m)}, ${M(O + n)} lần lượt là tia phân giác của ${M(W(x + O + y))} và ${M(W(x + "'" + O + y + "'"))} (hình vẽ). Số đo ${M(W(m + O + n))} là`,
      a: ODG(180), d: ds3(180, [90, s1, 180 - s1, 2 * s1, s1 / 2 + 90]), fig: g.svg(), gy: `Tính ${M(W(m + O + y) + " + " + W(y + O + x + "'") + " + " + W(x + "'" + O + n))}.`, c: { P: g.PT, O, m, n },
      lg: LG(`Chứng tỏ ${M(O + m)}, ${M(O + n)} là hai tia đối nhau bằng cách cộng ba góc liên tiếp.`, [sPGh(O + m, x + O + y, m + O + y, s1), sKB(x + O + y, y + O + x + "'", s1),
        S(`${M(W(x + "'" + O + n) + " = " + dg(s1 / 2))}.`, PG_CT, `${M(W(x + "'" + O + y + "'") + " = " + W(x + O + y) + " = " + dg(s1))} (đối đỉnh), ${M(O + n)} chia đôi góc này.`, [`${M(W(x + "'" + O + n) + " = " + dg(s1) + " : 2 = " + dg(s1 / 2))}.`]),
        S(`${M(W(m + O + n) + " = " + dg(s1 / 2) + " + " + dg(180 - s1) + " + " + dg(s1 / 2) + " = 180^\\circ")}.`, `Các tia ${M(O + y)}, ${M(O + x + "'")} nằm giữa ${M(O + m)} và ${M(O + n)}: cộng ba góc liên tiếp.`, `${M(W(m + O + n) + " = " + W(m + O + y) + " + " + W(y + O + x + "'") + " + " + W(x + "'" + O + n))}.`,
          [`${M(dg(s1 / 2) + " + " + dg(180 - s1) + " + " + dg(s1 / 2) + " = 180^\\circ")}.`, `Vậy ${M(O + m)}, ${M(O + n)} là hai tia đối nhau.`])], `Chọn ${M(W(m + O + n) + " = 180^\\circ")}.`) };
  });
  // 70 a // b: hai góc trong cùng phía cho bởi biểu thức
  add(7, B10, "Tìm x từ hai góc trong cùng phía", SGK + B10, r => {
    const [a, b, c] = P(r, LNS), [A, B] = P(r, NMS), phi = PH(r), pr = P(r, [[4, 1], [3, 2]]), X = R(r, 6, 30), k1 = R(r, 1, 4), k2 = R(r, 1, 4), ask = P(r, ["x", "x", "g"]);
    const v1 = angA(phi, pr[0]), v2 = angB(phi, pr[1]), c1 = v1 - k1 * X, c2 = v2 - k2 * X;
    const g = TR({ phi, n: { a, b, c, A, B }, mk: [["A", pr[0], "(" + ex(k1, c1) + ")°"], ["B", pr[1], "(" + ex(k2, c2) + ")°", { k: 2 }]] }), g1 = sub(A, pr[0]), g2 = sub(B, pr[1]);
    return { t: "num", q: `Cho hình vẽ, ${MP(a, b)}, ${M(W(g1) + " = (" + ex(k1, c1) + ")^\\circ")}, ${M(W(g2) + " = (" + ex(k2, c2) + ")^\\circ")}. ${ask === "x" ? `Tìm ${M("x")}.` : `Tính ${M(W(g2))} (đơn vị: độ).`}`, a: ask === "x" ? X : v2, fig: g.svg(),
      gy: `Chứng tỏ ${M(W(g1) + " + " + W(g2) + " = 180^\\circ")}.`, c: { P: g.PT, A, B, pr, k1, c1, k2, c2, ask },
      lg: LG(`Hai góc nằm giữa hai đường thẳng, cùng phía cát tuyến (trong cùng phía) có tổng ${DG(180)}.`, [
        S(`${M(W(g1) + " + " + W(g2) + " = 180^\\circ")}.`, `${SL_CT} ${KB_CT}`, `${M(W(g1))} bằng góc so le trong ${M(W(sub(B, pr[0] === 4 ? 2 : 1)))}, mà góc này kề bù với ${M(W(g2))}.`,
          [`${M(W(sub(B, pr[0] === 4 ? 2 : 1)) + " = " + W(g1))} (so le trong, ${MP(a, b)}).`, `${M(W(sub(B, pr[0] === 4 ? 2 : 1)) + " + " + W(g2) + " = 180^\\circ")} (kề bù).`, `Suy ra ${M(W(g1) + " + " + W(g2) + " = 180^\\circ")}.`]),
        S(`${M(ex(k1 + k2, c1 + c2) + " = 180")}, ${M("x = " + X)}.`, `Thay biểu thức, thu gọn và tìm ${M("x")}.`, `Cộng hai biểu thức.`, [`${M("(" + ex(k1, c1) + ") + (" + ex(k2, c2) + ") = 180")}.`, `${M((k1 + k2) + "x = " + (180 - c1 - c2))}.`, `${M("x = " + X)}.`, ...(ask === "x" ? [] : [`${M(W(g2) + " = " + k2 + " \\cdot " + X + (c2 >= 0 ? " + " + c2 : " - " + (-c2)) + " = " + v2)}.`])])],
      ask === "x" ? `${M("x = " + X)}.` : `${M(W(g2) + " = " + dg(v2))}.`) };
  });
  // 71 tia phân giác và đường thẳng song song với một cạnh
  add(7, B10, "Tia phân giác và đường thẳng song song với một cạnh", SGK + B10, r => {
    const O = P(r, ["O", "I", "K"]), [x, y, z] = P(r, [["x", "y", "z"], ["x", "y", "t"], ["m", "n", "t"]]), [Mn, Nn] = P(r, [["M", "N"], ["A", "B"], ["E", "F"]]), al = 5 * R(r, 3, 16), ask = R(r, 0, 2);
    if (al === 45) return null;
    const w = 2 * al, Mp = pol([0, 0], al, 70), Np = inter(Mp, 0, [0, 0], w), g = FG(), O0 = [0, 0];
    g.ray(O0, 0, 150).ray(O0, w, Math.hypot(...Np) + 45).ray(O0, al, 100).line(Mp, 0, Math.max(10, Mp[0] - Np[0] + 20), 50);
    g.txt([158, 5], x, { it: true }).txt(pol(O0, w, Math.hypot(...Np) + 54), y, { it: true }).txt(pol(O0, al, 109), z, { it: true });
    g.keep(x, [150, 0]).keep(y, pol(O0, w, Math.hypot(...Np) + 45)).keep(z, pol(O0, al, 100)).keep("y2", pol(Np, w, 30)).keep("m+", [Mp[0] + 50, Mp[1]]);
    g.arc(O0, 0, al, 14, "", {}).arc(O0, al, w, 14, "", {}).txt(pol(O0, al * 1.5, 34), w + "°", { fs: 10 });
    const asks = [[O + Mn + Nn, al, [O, Mn, Nn]], [Mn + Nn + y, w, [Mn, Nn, "y2"]], [O + Nn + Mn, 180 - w, [O, Nn, Mn]]], [as, av, ap] = asks[ask];
    if (ask === 0) g.arc(Mp, 180, 180 + al, 12, "?", { k: 2 }); else if (ask === 1) g.arc(Np, 0, w, 12, "?", { k: 2 }); else g.arc(Np, w + 180, 360, 12, "?", { k: 2 });
    g.pt(Mn, Mp, [], 11, 290).pt(Nn, Np, [], 11, 110).pt(O, O0, [], 12, 225);
    const steps = ask === 0 ? [sPGh(O + z, x + O + y, x + O + z, w), sSL(x + O + Mn, O + Mn + Nn, al, Mn + Nn, O + x)] : ask === 1 ? [sDV(x + O + y, Mn + Nn + y, w, Mn + Nn, O + x)] : [sDV(x + O + y, Mn + Nn + y, w, Mn + Nn, O + x), sKB(Mn + Nn + y, O + Nn + Mn, w)];
    return { t: "num", q: `Cho ${WV(x + O + y, w)}, tia ${M(O + z)} là tia phân giác của ${M(W(x + O + y))}. Lấy điểm ${M(Mn)} trên tia ${M(O + z)}, qua ${M(Mn)} kẻ đường thẳng song song với ${M(O + x)} cắt ${M(O + y)} tại ${M(Nn)} (hình vẽ). Tính ${M(W(as))} (đơn vị: độ).`, a: av, fig: g.svg(),
      gy: ask === 0 ? `${M(W(O + Mn + Nn))} và ${M(W(Mn + O + x))} là hai góc so le trong.` : `${M(W(Mn + Nn + y))} và ${M(W(x + O + y))} là hai góc đồng vị.`, c: { P: g.PT, O, x, y, z, M: Mn, N: Nn, w, ap },
      lg: LG(`Đường thẳng ${M(Mn + Nn)} song song với ${M(O + x)}: dùng góc so le trong / đồng vị với các cát tuyến ${M(O + z)}, ${M(O + y)}.`, steps, `${M(W(as) + " = " + dg(av))}.`) };
  });
  // 72 sắp xếp chứng minh: c ⊥ a, a // b thì c ⊥ b
  add(7, B11, "Chứng minh tính chất vuông góc với một trong hai đường thẳng song song", SGK + B11, r => {
    const [a, b, c] = P(r, LNS), [A, B] = P(r, NMS), i = R(r, 1, 4), useS = i >= 3 && P(r, [0, 1]), j = useS ? +SLT["A" + i][1] : i, kind = useS ? "so le trong" : "đồng vị";
    const g = TR({ phi: 90, n: { a, b, c, A, B } }); g.right(g.A, 270);
    const it = [`Vì ${M(PER(c, a))} tại ${M(A)} nên ${M(W(sub(A, i)) + " = 90^\\circ")}.`, `Vì ${MP(a, b)} nên ${M(W(sub(B, j)) + " = " + W(sub(A, i)))} (hai góc ${kind}).`, `Suy ra ${M(W(sub(B, j)) + " = 90^\\circ")}.`, `Vậy ${M(PER(c, b))}.`];
    return { t: "order", q: `Cho ${MP(a, b)}, đường thẳng ${M(c)} vuông góc với ${M(a)} tại ${M(A)} và cắt ${M(b)} tại ${M(B)} (hình vẽ). Sắp xếp các bước chứng minh ${M(PER(c, b))}.`, items: it, fig: g.svg(),
      gy: `Góc ${DG(90)} tại ${M(A)} được "chuyển" sang ${M(B)} nhờ ${MP(a, b)}.`, c: { kind: "perp" },
      lg: LG(`Dùng góc ${kind} để chuyển góc vuông từ ${M(A)} sang ${M(B)}.`, [
        S(`${M(W(sub(A, i)) + " = 90^\\circ")}.`, `Hai đường thẳng vuông góc tạo thành góc vuông.`, `Bắt đầu từ giả thiết ${M(PER(c, a))}.`, [`${M(W(sub(A, i)) + " = 90^\\circ")}.`]),
        S(`${M(W(sub(B, j)) + " = " + W(sub(A, i)))}.`, useS ? SL_CT : DV_CT, `Dùng giả thiết ${MP(a, b)}.`, [`Hai góc ${kind}.`]),
        S(`${M(W(sub(B, j)) + " = 90^\\circ")}.`, `Thay kết quả bước 1 vào bước 2.`, `Bắc cầu hai đẳng thức.`, [`${M(W(sub(B, j)) + " = 90^\\circ")}.`]),
        S(`${M(PER(c, b))}.`, `Hai đường thẳng cắt nhau tạo thành một góc vuông thì vuông góc.`, `Kết luận đứng cuối.`, [`${M(PER(c, b))}.`])], `Thứ tự: góc vuông tại ${M(A)} → góc ${kind} → góc vuông tại ${M(B)} → kết luận.`) };
  });
  // 73 kéo thả lí do: chứng minh góc AOB bằng tổng hai góc
  add(7, B11, "Điền lí do chứng minh góc bằng tổng hai góc", GK + "TH&THCS Tiên Dương – Hà Nội (tự luận)", r => {
    const n = P(r, [{ a: "a", b: "b", A: "A", B: "B", O: "O", M: "M", N: "N" }, { a: "m", b: "n", A: "E", B: "F", O: "O", M: "P", N: "Q" }, { a: "d", b: "d'", A: "C", B: "D", O: "I", M: "M", N: "N" }]), al = 5 * R(r, 5, 15), be = 5 * R(r, 5, 15);
    const g = ZIG({ al, be, n }); g.ray(g.O, 180, 44, { dash: true }).keep("t", pol(g.O, 180, 44)).txt(pol(g.O, 180, 52), "t", { it: true }); g.arc(g.A, -al, 0, 13, al + "°", {}); g.arc(g.B, 0, be, 13, be + "°", { k: 2 });
    const [A, B, O, Mn, Nn, a, b] = [n.A, n.B, n.O, n.M, n.N, n.a, n.b];
    return { t: "fill", q: `Cho ${MP(a, b)}, ${WV(Mn + A + O, al)}, ${WV(Nn + B + O, be)} (hình vẽ). Kẻ tia ${M(O + "t \\mathbin{//} " + a)} nằm trong ${M(W(A + O + B))}. Ta có ${M(W(A + O + "t") + " = " + W(Mn + A + O))} (hai góc [[1]]). Vì ${M(O + "t \\mathbin{//} " + a)} và ${MP(a, b)} nên ${M(O + "t \\mathbin{//} " + b)} (vì [[2]]). Do đó ${M(W("t" + O + B) + " = " + W(Nn + B + O))} và ${M(W(A + O + B) + " = " + dg(al) + " + " + dg(be) + " = " + dg(al + be))}.`,
      slots: ["so le trong", "hai đường thẳng phân biệt cùng song song với đường thẳng thứ ba"], extra: ["đồng vị", "đối đỉnh", "hai đường thẳng phân biệt cùng vuông góc với đường thẳng thứ ba"], fig: g.svg(),
      gy: `Tia ${M(O + "t")} tạo với ${M(O + A)} và đường thẳng ${M(a)} hình chữ Z.`, c: { P: g.PT, n, al, be },
      lg: LG(`Kẻ đường phụ ${M(O + "t")} song song với hai đường thẳng đã cho.`, [
        S(`${M(W(A + O + "t"))} và ${M(W(Mn + A + O))}: so le trong.`, SL_CT, `Cát tuyến ${M(A + O)} cắt hai đường thẳng song song ${M(O + "t")}, ${M(a)}; hai góc ở hai phía của ${M(A + O)}.`, [`Ô 1: "so le trong".`]),
        S(`${M(O + "t \\mathbin{//} " + b)}: hai đường thẳng phân biệt cùng song song với đường thẳng thứ ba.`, `Hệ quả của tiên đề Euclid.`, `${M(O + "t")} và ${M(b)} cùng song song với ${M(a)}.`, [`Ô 2: "hai đường thẳng phân biệt cùng song song với đường thẳng thứ ba".`])], `Ô 1: so le trong; ô 2: hai đường thẳng phân biệt cùng song song với đường thẳng thứ ba.`) };
  });
  // 74 hai góc có cạnh tương ứng song song (cùng chiều)
  add(7, B10, "Hai góc có các cạnh tương ứng song song cùng chiều", SGK + B10, r => {
    const [O, O2] = P(r, [["O", "O'"], ["A", "B"], ["M", "N"], ["I", "K"], ["E", "F"], ["O", "I"]]), v = 5 * R(r, 7, 29), dx = R(r, 70, 100), dy = R(r, -30, 30);
    if (v > 80 && v < 100) return null;
    const g = FG(), P1 = [0, 0], P2 = [dx, dy]; g.ray(P1, 0, 75).ray(P1, v, 70).ray(P2, 0, 75).ray(P2, v, 70);
    g.txt([83, 5], "x", { it: true }).txt(pol(P1, v, 79), "y", { it: true }).txt([dx + 83, dy + 5], "x'", { it: true }).txt(pol(P2, v, 79), "y'", { it: true });
    g.keep("x", [75, 0]).keep("y", pol(P1, v, 70)).keep("x'", [dx + 75, dy]).keep("y'", pol(P2, v, 70)).arc(P1, 0, v, 13, v + "°", {}).arc(P2, 0, v, 13, "?", { k: 2 }).pt(O, P1, [0, v], 12).pt(O2, P2, [0, v], 12);
    return { t: "mc", q: `${P(r, ["Cho", "Biết"])} ${WV("x" + O + "y", v)}. Vẽ ${M(W("x'" + O2 + "y'"))} sao cho ${M(O2 + "x'")} song song, cùng hướng với ${M(O + "x")} và ${M(O2 + "y'")} song song, cùng hướng với ${M(O + "y")} (hình vẽ). Số đo ${M(W("x'" + O2 + "y'"))} là`, a: ODG(v), d: ds3(v, [180 - v, Math.abs(90 - v), 2 * v, v / 2]), fig: g.svg(),
      gy: `Kéo dài ${M(O2 + "y'")} cắt đường thẳng ${M(O + "x")}, dùng hai lần góc đồng vị.`, c: { P: g.PT, O, O2, v },
      lg: LG(`Gọi ${M("I")} là giao điểm của đường thẳng chứa ${M(O2 + "y'")} với đường thẳng ${M(O + "x")} (hoặc ${M(O2 + "x'")}); góc tại ${M("I")} là góc trung gian.`, [
        S(`Góc tạo bởi đường thẳng ${M(O2 + "y'")} với ${M(O + "x")} bằng ${M(W("x" + O + "y") + " = " + dg(v))} (đồng vị, ${M(PAR(O2 + "y'", O + "y"))}).`, DV_CT, `Đường thẳng ${M(O + "x")} cắt hai đường thẳng song song ${M(O + "y")}, ${M(O2 + "y'")}.`, [`Góc tại giao điểm ${M("I")} (cùng vị trí với ${M(W("x" + O + "y"))}) bằng ${DG(v)}.`]),
        S(`${M(W("x'" + O2 + "y'") + " = " + dg(v))} (đồng vị, ${M(PAR(O2 + "x'", O + "x"))}).`, DV_CT, `Đường thẳng ${M(O2 + "y'")} cắt hai đường thẳng song song ${M(O + "x")}, ${M(O2 + "x'")}.`, [`${M(W("x'" + O2 + "y'"))} và góc tại ${M("I")} là cặp góc đồng vị.`, `Vậy ${M(W("x'" + O2 + "y'") + " = " + dg(v))}.`],
          `Mẹo nhớ: hai góc có cạnh tương ứng song song cùng hướng thì bằng nhau.`)], `Chọn ${DG(v)}.`) };
  });
  // 75 hai cát tuyến: chứng minh song song rồi tính góc
  add(7, B9, "Chứng minh song song rồi tính góc trên cát tuyến thứ hai", GK + "THCS Phước Bửu – TP HCM (Bài 4)", r => {
    const [a, b] = P(r, [["a", "b"], ["m", "n"], ["x", "y"]]), [c, d] = P(r, [["c", "d"], ["p", "q"], ["t", "z"]]), [A, B, C, D] = P(r, [["A", "B", "C", "D"], ["M", "N", "P", "Q"], ["E", "F", "G", "H"]]);
    const phi = PH(r, 9, 17), ph2 = PH(r, 19, 29), kind = P(r, ["so le trong", "đồng vị"]), pr = kind === "đồng vị" ? (() => { const i = R(r, 1, 4); return [i, i]; })() : P(r, [[3, 1], [4, 2]]), k = R(r, 1, 4), l = R(r, 1, 4), h = 80;
    const v = angA(phi, pr[0]), u = angA(ph2, k), al = angA(ph2, l), g = FG(), Ap = [0, 0], Bp = pol(Ap, phi + 180, h / Math.sin(rad(phi))), Cp = [R(r, 80, 110), 0], Dp = pol(Cp, ph2 + 180, h / Math.sin(rad(ph2)));
    const lo = Math.min(Bp[0], Ap[0], Dp[0]) - 50, hi = Math.max(Cp[0], Dp[0]) + 50; g.seg([lo, 0], [hi, 0]).seg([lo, -h], [hi, -h]).line(Ap, phi, h / Math.sin(rad(phi)) + 30, 32).line(Cp, ph2, h / Math.sin(rad(ph2)) + 30, 32);
    g.txt([hi + 9, 5], a, { it: true }).txt([hi + 9, -h + 5], b, { it: true }).txt(pol(Ap, phi, 41), c, { it: true }).txt(pol(Cp, ph2, 41), d, { it: true });
    g.keep("a+", [hi, 0]).keep("a-", [lo, 0]).keep("b+", [hi, -h]).keep("b-", [lo, -h]).keep("c+", pol(Ap, phi, 32)).keep("c-", pol(Bp, phi + 180, 30)).keep("d+", pol(Cp, ph2, 32)).keep("d-", pol(Dp, ph2 + 180, 30));
    const S1 = SEC4(0, phi), S2 = SEC4(0, ph2); g.arc(Ap, ...S1[pr[0] - 1], 12, v + "°", {}); g.arc(Bp, ...S1[pr[1] - 1], 12, v + "°", {}); g.arc(Cp, ...S2[k - 1], 12, u + "°", { k: 2 }); g.arc(Dp, ...S2[l - 1], 12, "?", { k: 2 });
    [[A, Ap, S1], [B, Bp, S1], [C, Cp, S2], [D, Dp, S2]].forEach(([nm, p, Sx]) => g.vlab(nm, p, Sx, [1, 1, 1, 1]));
    [[Ap, S1], [Bp, S1], [Cp, S2], [Dp, S2]].forEach(([p, Sx]) => [1, 2, 3, 4].forEach(i => g.num(p, ...Sx[i - 1], String(i), 21)));
    return { t: "num", q: `Cho hình vẽ: đường thẳng ${M(c)} cắt ${M(a)}, ${M(b)} tại ${M(A)}, ${M(B)}; đường thẳng ${M(d)} cắt ${M(a)}, ${M(b)} tại ${M(C)}, ${M(D)}. Biết ${M(W(sub(A, pr[0])) + " = " + W(sub(B, pr[1])) + " = " + dg(v))} và ${WV(sub(C, k), u)}. Tính ${M(W(sub(D, l)))} (đơn vị: độ).`, a: al, fig: g.svg(),
      gy: `Bước 1 chứng minh ${MP(a, b)}; bước 2 dùng tính chất với cát tuyến ${M(d)}.`, c: { P: g.PT, A, B, C, D, pr, k, l, v, u },
      lg: LG(`Dữ kiện ở cát tuyến ${M(c)} cho biết ${MP(a, b)}; sau đó chuyển góc tại ${M(C)} sang ${M(D)}.`, [sPar(kind, sub(A, pr[0]), sub(B, pr[1]), a, b, c), sDV(sub(C, k), sub(D, k), u, a, b), ...(k === l ? [] : [sSame(D, k, l, u)])], `${M(W(sub(D, l)) + " = " + dg(al))}.`) };
  });
  // 76 tia phân giác, đường thẳng song song thứ hai (dựng thêm CD)
  add(7, B10, "Tia phân giác và hai cặp đường thẳng song song", GK + "THCS Long Xuyên – Hải Phòng (Bài hình c)", r => {
    const [A, B, C, D] = P(r, [["A", "B", "C", "D"], ["M", "N", "P", "Q"], ["E", "F", "G", "H"]]), w = 2 * R(r, 25, 75), h = 42, ask = R(r, 0, 2);
    if (w > 80 && w < 100) return null;
    const Bp = [0, -h], Ap = pol(Bp, 180 - w, 2 * h / Math.sin(rad(w))), Cp = pol(Bp, 180 - w / 2, 2 * h / Math.sin(rad(w / 2))), Dp = pol(Cp, -w, 2 * h / Math.sin(rad(w)));
    const lo = Math.min(Ap[0], Cp[0]) - 45, hi = Math.max(Bp[0], Dp[0]) + 45, g = FG(); g.seg([lo, h], [hi, h]).seg([lo, -h], [hi, -h]).line(Bp, 180 - w, 25, 2 * h / Math.sin(rad(w)) + 25).seg(Bp, Cp).seg(Cp, Dp, { dash: true });
    g.txt([lo - 8, h + 5], "x", { it: true }).txt([hi + 8, h + 5], "y", { it: true }).txt([lo - 8, -h + 5], "z", { it: true }).txt([hi + 8, -h + 5], "t", { it: true }).keep("z", [lo, -h]).keep("y", [hi, h]).keep("t", [hi, -h]).keep("x", [lo, h]);
    g.arc(Bp, 180 - w, 180 - w / 2, 15, "", { k: 2 }).arc(Bp, 180 - w / 2, 180, 15, "", { k: 2 }).txt(pol(Bp, 180 - w / 2, 42), w + "°", { fs: 11 });
    const T = [[B + C + D, w / 2, Cp, 360 - w, 360 - w / 2], [A + C + D, w, Cp, 360 - w, 360], [C + D + "t", w, Dp, 0, 180 - w]][ask]; g.arc(T[2], T[3], T[4], 12, "?", {});
    g.pt(A, Ap, [], 12, 60).pt(B, Bp, [], 12, 300).pt(C, Cp, [], 12, 110).pt(D, Dp, [], 12, 250);
    const steps = [sPGh(B + C, A + B + "z", C + B + "z", w), sSL(C + B + "z", A + C + B, w / 2, "xy", "zt")];
    if (ask === 0) steps.splice(1, 1, S(`${M(W(B + C + D) + " = " + W(C + B + A) + " = " + dg(w / 2))} (so le trong, ${M(PAR(C + D, A + B))}).`, SL_CT, `Cát tuyến ${M(B + C)} cắt hai đường thẳng song song ${M(C + D)} và ${M(A + B)}.`, [`${M(W(C + B + A) + " = " + W(C + B + "z") + " = " + dg(w / 2))} (tia phân giác).`, `${M(W(B + C + D) + " = " + W(C + B + A))} (so le trong).`]));
    if (ask === 1) steps.push(S(`${M(W(B + C + D) + " = " + W(C + B + A) + " = " + dg(w / 2))}, nên ${M(W(A + C + D) + " = " + dg(w / 2) + " + " + dg(w / 2) + " = " + dg(w))}.`, SL_CT + " Tia nằm giữa thì cộng góc.", `${M(PAR(C + D, A + B))}, cát tuyến ${M(B + C)}; tia ${M(C + B)} nằm giữa ${M(C + A)} và ${M(C + D)}.`, [`${M(W(B + C + D) + " = " + W(C + B + A))} (so le trong).`, `${M(W(A + C + D) + " = " + W(A + C + B) + " + " + W(B + C + D) + " = " + dg(w))}.`]));
    if (ask === 2) steps.splice(0, 2, sKB(A + B + "z", A + B + "t", w), sDV(A + B + "t", C + D + "t", 180 - w, C + D, A + B));
    const av = ask === 2 ? 180 - w : T[1];
    return { t: "num", q: `Cho ${M(PAR("xy", "zt"))}; ${M(A)} thuộc ${M("xy")}, ${M(B)} thuộc ${M("zt")}, ${WV(A + B + "z", w)}. Tia phân giác của ${M(W(A + B + "z"))} cắt ${M("xy")} tại ${M(C)}. Qua ${M(C)} kẻ đường thẳng song song với ${M(A + B)}, cắt ${M("zt")} tại ${M(D)} (hình vẽ). Tính ${M(W(T[0]))} (đơn vị: độ).`, a: av, fig: g.svg(),
      gy: `Dùng tia phân giác và góc so le trong với cát tuyến ${M(B + C)}.`, c: { P: g.PT, A, B, C, D, w, ask: [...T[0]] },
      lg: LG(`Có hai cặp đường thẳng song song: ${M(PAR("xy", "zt"))} và ${M(PAR(C + D, A + B))}.`, steps, `${M(W(T[0]) + " = " + dg(av))}.`) };
  });
  // 77 hai cặp đường thẳng song song
  add(7, B10, "Hai cặp đường thẳng song song", SGK + B10, r => {
    const [a, b, c, d] = P(r, [["a", "b", "c", "d"], ["m", "n", "p", "q"]]), [E, F, G, Hn] = P(r, [["A", "B", "C", "D"], ["M", "N", "P", "Q"], ["E", "F", "G", "H"]]), phi = PH(r, 9, 27), i = R(r, 1, 4), j = R(r, 1, 4), h = 40;
    const L = h / Math.sin(rad(phi)), P1 = [0, h], P4 = pol(P1, phi + 180, 2 * L), dxx = R(r, 95, 120), P2 = [dxx, h], P3 = [P4[0] + dxx, -h];
    const g = FG(), lo = Math.min(P4[0], 0) - 45, hi = Math.max(P3[0], dxx) + 45; g.seg([lo, h], [hi, h]).seg([lo, -h], [hi, -h]).line(P1, phi, 2 * L + 25, 25).line(P2, phi, 2 * L + 25, 25);
    g.txt([hi + 9, h + 5], a, { it: true }).txt([hi + 9, -h + 5], b, { it: true }).txt(pol(P1, phi, 34), c, { it: true }).txt(pol(P2, phi, 34), d, { it: true });
    const S1 = SEC4(0, phi); g.arc(P1, ...S1[i - 1], 12, angA(phi, i) + "°", {}); g.arc(P3, ...S1[j - 1], 12, "?", { k: 2 });
    [[E, P1], [F, P2], [G, P3], [Hn, P4]].forEach(([nm, p]) => g.vlab(nm, p, S1, [1, 1, 1, 1]));
    [P1, P3].forEach(p => [1, 2, 3, 4].forEach(k => g.num(p, ...S1[k - 1], String(k), 21)));
    [[E, P1], [G, P3]].forEach(([nm, p]) => g.keep(nm + "r", [p[0] + 30, p[1]]).keep(nm + "l", [p[0] - 30, p[1]]).keep(nm + "u", pol(p, phi, 24)).keep(nm + "d", pol(p, phi + 180, 24)));
    const v = angA(phi, i), av = angA(phi, j);
    return { t: "num", q: `Cho ${MP(a, b)} và ${MP(c, d)}; ${M(c)} cắt ${M(a)}, ${M(b)} tại ${M(E)}, ${M(Hn)}; ${M(d)} cắt ${M(a)}, ${M(b)} tại ${M(F)}, ${M(G)} (hình vẽ). Biết ${WV(sub(E, i), v)}. Tính ${M(W(sub(G, j)))} (đơn vị: độ).`, a: av, fig: g.svg(),
      gy: `Đi từ ${M(E)} sang ${M(Hn)} (cát tuyến ${M(c)}), rồi từ ${M(Hn)} sang ${M(G)} (cát tuyến ${M(b)}).`, c: { P: g.PT, E, G, i, j, v },
      lg: LG(`Dùng hai lần góc đồng vị: lần 1 với ${MP(a, b)} (cát tuyến ${M(c)}), lần 2 với ${MP(c, d)} (cát tuyến ${M(b)}).`, [sDV(sub(E, i), sub(Hn, i), v, a, b),
        S(`${M(W(sub(G, i)) + " = " + W(sub(Hn, i)) + " = " + dg(v))} (đồng vị, ${MP(c, d)}).`, DV_CT, `Đường thẳng ${M(b)} cắt hai đường thẳng song song ${M(c)}, ${M(d)} tại ${M(Hn)}, ${M(G)}; góc số ${i} ở hai điểm cùng vị trí.`, [`${M(W(sub(G, i)) + " = " + W(sub(Hn, i)) + " = " + dg(v))}.`]),
        ...(i === j ? [] : [sSame(G, i, j, v)])], `${M(W(sub(G, j)) + " = " + dg(av))}.`) };
  });
  // 78 hai tia phân giác của hai góc kề bù: góc giữa tia phân giác và cạnh
  add(7, B8, "Hai tia phân giác của hai góc kề bù – tính góc", SGK + B8, r => {
    const O = P(r, VTX), [x, y, z, m, n] = P(r, [["x", "y", "z", "m", "n"], ["a", "b", "c", "m", "n"], ["x", "y", "t", "u", "v"]]), w = 2 * R(r, 25, 75), ask = P(r, [0, 1]);
    if (Math.abs(w - 90) < 10) return null;
    const dz = 180 - w, g = STAR({ v: O, rays: [[x, 180], [y, 0], [z, dz], [m, (180 + dz) / 2, 56], [n, dz / 2, 56]], arcs: [[z, x, w + "°", { r: 18 }], ask ? [n, x, "?", { r: 34, fill: false }] : [y, m, "?", { r: 34, fill: false }]] });
    const as = ask ? x + O + n : m + O + y, av = ask ? 90 + w / 2 : 180 - w / 2;
    const steps = ask ? [sKB(x + O + z, z + O + y, w), sPGh(O + n, z + O + y, z + O + n, 180 - w), sSum(x + O + n, x + O + z, z + O + n, w, (180 - w) / 2, O + z)] : [sPGh(O + m, x + O + z, x + O + m, w), sKB(x + O + m, m + O + y, w / 2, `Hai tia ${M(O + x)}, ${M(O + y)} đối nhau, chung cạnh ${M(O + m)}.`)];
    return { t: "num", q: `Cho hai góc kề bù ${M(W(x + O + z))}, ${M(W(z + O + y))} với ${WV(x + O + z, w)}; ${M(O + m)}, ${M(O + n)} lần lượt là tia phân giác của ${M(W(x + O + z))} và ${M(W(z + O + y))} (hình vẽ). Tính ${M(W(as))} (đơn vị: độ).`, a: av, fig: g.svg(),
      gy: ask ? `${M(W(x + O + n) + " = " + W(x + O + z) + " + " + W(z + O + n))}.` : `${M(W(m + O + y))} kề bù với ${M(W(x + O + m))}.`, c: { P: g.PT, O, ask: ask ? [x, n] : [m, y], x, y, z, m, n, w },
      lg: LG(`Kết hợp tia phân giác với tính chất hai góc kề bù.`, steps, `${M(W(as) + " = " + dg(av))}.`) };
  });
  // 79 a // b: biết tổng hai góc cùng loại
  add(7, B10, "Biết tổng hai góc bằng nhau, tính góc còn lại", SGK + B10, r => {
    const [a, b, c] = P(r, LNS), [A, B] = P(r, NMS), phi = PH(r), i = R(r, 1, 4), j = P(r, [1, 2, 3, 4].filter(t => t % 2 === i % 2)), k = P(r, [1, 2, 3, 4].filter(t => t % 2 !== i % 2)), Vk = P(r, ["A", "B"]);
    const v = angA(phi, i), Sm = 2 * v, ak = angA(phi, k), g = TR({ phi, n: { a, b, c, A, B }, mk: [["A", i, ""], ["B", j, "", { k: 2 }], [Vk, k, "?", { fill: false, r: 16 }]] });
    const BjEq = j === i ? sDV0(sub(A, i), sub(B, j), a, b) : S(`${M(W(sub(B, j)) + " = " + W(sub(A, i)))}.`, `${DV_CT} ${DD_CT}`, `${M(W(sub(B, i)) + " = " + W(sub(A, i)))} (đồng vị), ${M(W(sub(B, j)) + " = " + W(sub(B, i)))} (đối đỉnh).`, [`${M(W(sub(B, j)) + " = " + W(sub(B, i)) + " = " + W(sub(A, i)))}.`]);
    const Kn = Vk === "A" ? A : B;
    return { t: "num", q: `Cho hình vẽ, ${MP(a, b)} và ${M(W(sub(A, i)) + " + " + W(sub(B, j)) + " = " + dg(Sm))}. Tính ${M(W(sub(Kn, k)))} (đơn vị: độ).`, a: ak, fig: g.svg(),
      gy: `Hai góc đã cho bằng nhau; mỗi góc bằng nửa tổng.`, c: { P: g.PT, A, B, i, j, k, Vk, S: Sm },
      lg: LG(`Chứng tỏ hai góc đã cho bằng nhau, suy ra mỗi góc; góc cần tìm kề bù với góc cùng đỉnh.`, [BjEq,
        S(`${M(W(sub(A, i)) + " = " + W(sub(B, j)) + " = " + dg(Sm) + " : 2 = " + dg(v))}.`, `Hai số bằng nhau có tổng ${M("S")} thì mỗi số bằng ${M("S : 2")}.`, `Thay vào tổng đã cho.`, [`${M("2 \\cdot " + W(sub(A, i)) + " = " + dg(Sm))}.`, `${M(W(sub(A, i)) + " = " + dg(v))}.`]),
        Vk === "A" ? sKB(sub(A, i), sub(A, k), v) : sKB(sub(B, j), sub(B, k), v)], `${M(W(sub(Kn, k)) + " = " + dg(ak))}.`) };
  });
  // 80 đúng/sai: chữ Z gãy – a có song song với b?
  add(7, B9, "Chứng minh hai đường thẳng song song qua góc gãy", GK + "THCS Tân Bình – Hải Phòng (Bài hình a)", r => {
    const n = P(r, [{ a: "a", b: "b", A: "A", B: "B", O: "O", M: "M", N: "N" }, { a: "x", b: "y", A: "C", B: "D", O: "O", M: "E", N: "F" }]), al = 5 * R(r, 5, 14), be = 5 * R(r, 5, 14), tr = P(r, [0, 1]), ga = tr ? al + be : al + be + P(r, [-10, 10]);
    const dB = 180 - al + ga, psi = ga - al - be, g = ZIG({ al, be, n, dB, psi });
    g.arc(g.A, -al, 0, 13, al + "°", {}); g.arc(g.B, psi, dB - 180, 13, be + "°", { k: 2 }); g.arc(g.O, 180 - al, dB, 13, ga + "°", { fill: false });
    return { t: "tf", q: `Cho hình vẽ: ${M(n.A)} thuộc ${M(n.a)}, ${M(n.B)} thuộc ${M(n.b)}, ${WV(n.M + n.A + n.O, al)}, ${WV(n.N + n.B + n.O, be)}, ${WV(n.A + n.O + n.B, ga)}. Khẳng định: "${MP(n.a, n.b)}". Đúng hay sai?`, a: !!tr, fig: g.svg(),
      gy: `Kẻ ${M(n.O + "t \\mathbin{//} " + n.a)}; xem ${M(W("t" + n.O + n.B))} có bằng ${M(W(n.N + n.B + n.O))} không.`, c: { P: g.PT, n, al, be, ga },
      lg: LG(`Kẻ tia ${M(n.O + "t")} song song với ${M(n.a)} nằm trong ${M(W(n.A + n.O + n.B))}, rồi so sánh cặp góc so le trong với đường thẳng ${M(n.b)}.`, [sSL(n.M + n.A + n.O, n.A + n.O + "t", al, n.O + "t", n.a), sDiff("t" + n.O + n.B, n.A + n.O + n.B, n.A + n.O + "t", ga, al, n.O + "t"),
        tr ? S(`${M(W("t" + n.O + n.B) + " = " + W(n.N + n.B + n.O) + " = " + dg(be))} (so le trong) nên ${M(n.O + "t \\mathbin{//} " + n.b)}, suy ra ${MP(n.a, n.b)}.`, DH_CT + " Hai đường thẳng phân biệt cùng song song với đường thẳng thứ ba thì song song.", `Cặp góc so le trong của ${M(n.O + "t")} và ${M(n.b)} bằng nhau.`, [`${M(n.O + "t \\mathbin{//} " + n.b)}.`, `${M(n.O + "t \\mathbin{//} " + n.a)} nên ${MP(n.a, n.b)}.`])
          : S(`${M(W("t" + n.O + n.B) + " = " + dg(ga - al) + " \\ne " + dg(be))} nên ${M(n.b)} không song song với ${M(n.O + "t")}, do đó không song song với ${M(n.a)}.`, `Nếu ${MP(n.a, n.b)} thì ${M(n.O + "t \\mathbin{//} " + n.b)} và hai góc so le trong phải bằng nhau.`, `So sánh ${M(W("t" + n.O + n.B))} với ${M(W(n.N + n.B + n.O))}.`, [`${M(dg(ga - al) + " \\ne " + dg(be))}.`, `Vậy ${M(n.a)} và ${M(n.b)} không song song.`])], tr ? `ĐÚNG.` : `SAI.`) };
  });
  /* ======================= CẢNH GIỚI 8 – VẬN DỤNG ======================= */
  const ZN = [{ a: "a", b: "b", A: "A", B: "B", O: "O", M: "M", N: "N" }, { a: "m", b: "n", A: "E", B: "F", O: "O", M: "P", N: "Q" }, { a: "d", b: "d'", A: "C", B: "D", O: "I", M: "M", N: "N" }, { a: "x", b: "y", A: "A", B: "B", O: "K", M: "E", N: "F" }];
  // 81 điểm O nằm ngoài dải hai đường thẳng song song
  add(8, B10, "Góc có đỉnh nằm ngoài hai đường thẳng song song", SGK + B10, r => {
    const n = P(r, ZN), al = 5 * R(r, 13, 26), ga = 5 * R(r, 4, 12), be = al - ga, ask = R(r, 0, 2), h = 40;
    if (be < 25) return null;
    const A = [0, h], O = pol(A, al, 46), s = (O[1] + h) / Math.sin(rad(be)), B = pol(O, be + 180, s), lo = Math.min(A[0], B[0], O[0]) - 55, hi = Math.max(A[0], B[0], O[0]) + 60, g = FG();
    g.seg([lo, h], [hi, h]).seg([lo, -h], [hi, -h]).seg(O, B).seg(A, O).txt([hi + 9, h + 5], n.a, { it: true }).txt([hi + 9, -h + 5], n.b, { it: true });
    g.ray(O, 180, 40, { dash: true }).keep("t", pol(O, 180, 40)).txt(pol(O, 180, 48), "t", { it: true }).keep("a-", [lo, h]).keep("a+", [hi, h]).keep("b-", [lo, -h]).keep("b+", [hi, -h]);
    g.pt(n.M, [hi - 20, h], [0, 180], 11, 270).pt(n.N, [hi - 20, -h], [0, 180], 11, 270).pt(n.A, A, [0, 180, al], 12, 300).pt(n.B, B, [0, 180, be], 12, 260).pt(n.O, O, [al + 180, be + 180, 180], 12, 60);
    g.arc(A, 0, al, 12, ask === 2 ? "?" : al + "°", {}); g.arc(B, 0, be, 14, ask === 1 ? "?" : be + "°", { k: 2 }); g.arc(O, 180 + be, 180 + al, 16, ask === 0 ? "?" : ga + "°", { fill: false });
    const [A_, B_, O_, M_, N_] = [n.A, n.B, n.O, n.M, n.N], gA = M_ + A_ + O_, gB = N_ + B_ + O_, gO = A_ + O_ + B_;
    const known = [[gA, al], [gB, be], [gO, ga]].filter((_, j) => j !== ask), [as, av] = [[gO, ga], [gB, be], [gA, al]][ask];
    return { t: "num", q: `Cho ${MP(n.a, n.b)}; ${M(A_)}, ${M(M_)} thuộc ${M(n.a)}; ${M(B_)}, ${M(N_)} thuộc ${M(n.b)}; điểm ${M(O_)} nằm ngoài phần mặt phẳng giữa hai đường thẳng (hình vẽ). Biết ${known.map(([g_, v_]) => WV(g_, v_)).join(", ")}. Tính ${M(W(as))} (đơn vị: độ).`, a: av, fig: g.svg(),
      gy: `Kẻ tia ${M(O_ + "t")} song song với ${M(n.a)} (như hình), rồi dùng góc so le trong.`, c: { P: g.PT, n, al, be, ga, as: [...as] },
      lg: LG(`Tia ${M(O_ + "t \\mathbin{//} " + n.a)} cũng song song với ${M(n.b)}; khi đó ${M(W(t0(O_, A_)) + " = " + W(gA))}, ${M(W(t0(O_, B_)) + " = " + W(gB))} và ${M(W(gO) + " = " + W(t0(O_, A_)) + " - " + W(t0(O_, B_)))}.`, [
        sSL(gA, "t" + O_ + A_, al, O_ + "t", n.a), sSL(gB, "t" + O_ + B_, be, O_ + "t", n.b),
        S(`${M(W(gO) + " = " + W("t" + O_ + A_) + " - " + W("t" + O_ + B_))}, nên ${M(W(as) + " = " + dg(av))}.`, `Tia ${M(O_ + B_)} nằm giữa hai tia ${M(O_ + "t")}, ${M(O_ + A_)} nên ${M(W("t" + O_ + A_) + " = " + W("t" + O_ + B_) + " + " + W(gO))}.`, `Thay các số đo đã biết vào đẳng thức.`,
          [`${M(dg(al) + " = " + dg(be) + " + " + dg(ga))}.`, `Suy ra ${M(W(as) + " = " + dg(av))}.`], `Lỗi hay gặp: cộng hai góc như trường hợp ${M(O_)} nằm giữa hai đường thẳng.`)], `${M(W(as) + " = " + dg(av))}.`) };
  });
  const t0 = (O, X) => "t" + O + X;
  // 82 chữ Z gãy với biểu thức chứa x
  add(8, B10, "Tìm x trong hình có góc gãy giữa hai đường thẳng song song", SGK + B10, r => {
    const n = P(r, ZN), X = R(r, 5, 25), k1 = R(r, 1, 3), k2 = R(r, 1, 3), al = 5 * R(r, 5, 14), be = 5 * R(r, 5, 14);
    const c1 = al - k1 * X, c2 = be - k2 * X, g = ZIG({ al, be, n }); g.arc(g.A, -al, 0, 13, "(" + ex(k1, c1) + ")°", {}); g.arc(g.B, 0, be, 13, "(" + ex(k2, c2) + ")°", { k: 2 }); g.arc(g.O, 180 - al, 180 + be, 13, (al + be) + "°", { fill: false });
    const [A, B, O, Mn, Nn] = [n.A, n.B, n.O, n.M, n.N];
    return { t: "num", q: `Cho ${MP(n.a, n.b)} (hình vẽ), ${M(W(Mn + A + O) + " = (" + ex(k1, c1) + ")^\\circ")}, ${M(W(Nn + B + O) + " = (" + ex(k2, c2) + ")^\\circ")}, ${WV(A + O + B, al + be)}. Tìm ${M("x")}.`, a: X, fig: g.svg(),
      gy: `Chứng minh ${M(W(A + O + B) + " = " + W(Mn + A + O) + " + " + W(Nn + B + O))} rồi lập đẳng thức.`, c: { P: g.PT, n, al, be, k1, c1, k2, c2 },
      lg: LG(`Kẻ tia ${M(O + "t")} song song với ${M(n.a)} trong ${M(W(A + O + B))} để được ${M(W(A + O + B) + " = " + W(Mn + A + O) + " + " + W(Nn + B + O))}.`, [
        S(`${M(W(A + O + B) + " = " + W(Mn + A + O) + " + " + W(Nn + B + O))}.`, `${SL_CT} Hai đường thẳng phân biệt cùng song song với đường thẳng thứ ba thì song song.`, `Kẻ ${M(O + "t \\mathbin{//} " + n.a)}, khi đó ${M(O + "t \\mathbin{//} " + n.b)}.`,
          [`${M(W(A + O + "t") + " = " + W(Mn + A + O))} (so le trong).`, `${M(W("t" + O + B) + " = " + W(Nn + B + O))} (so le trong).`, `Cộng lại: ${M(W(A + O + B) + " = " + W(Mn + A + O) + " + " + W(Nn + B + O))}.`]),
        S(`${M("(" + ex(k1, c1) + ") + (" + ex(k2, c2) + ") = " + (al + be))}, nên ${M("x = " + X)}.`, `Thu gọn rồi tìm ${M("x")}.`, `Cộng các hạng tử chứa ${M("x")}, các số tự do.`,
          [`${M(ex(k1 + k2, c1 + c2) + " = " + (al + be))}.`, `${M((k1 + k2) + "x = " + (al + be - c1 - c2))}.`, `${M("x = " + X)}.`], `Kiểm tra lại: thay ${M("x = " + X)} được ${M(W(Mn + A + O) + " = " + dg(al))}, ${M(W(Nn + B + O) + " = " + dg(be))}, tổng ${DG(al + be)}.`)], `${M("x = " + X)}.`) };
  });
  // 83 đường gấp khúc hai lần giữa hai đường thẳng song song
  add(8, B10, "Đường gấp khúc giữa hai đường thẳng song song", SGK + B10, r => {
    const [a, b] = P(r, [["a", "b"], ["m", "n"], ["x", "y"]]), [A, O1, O2, B, Mn, Kn] = P(r, [["A", "C", "D", "B", "M", "K"], ["E", "I", "J", "F", "P", "Q"], ["A", "O", "I", "B", "M", "N"]]);
    const a1 = 5 * R(r, 5, 12), a2 = 5 * R(r, 5, 12), a3 = 5 * R(r, 5, 12), h = 60, ask = P(r, [0, 1]);
    const Ap = [0, h], P1 = pol(Ap, -a1, 30 / Math.sin(rad(a1))), P2 = pol(P1, 180 + a2, 40 / Math.sin(rad(a2))), Bp = pol(P2, -a3, (P2[1] + h) / Math.sin(rad(a3)));
    const lo = Math.min(Ap[0], P2[0], Bp[0]) - 50, hi = Math.max(P1[0], Bp[0], Ap[0]) + 50, g = FG();
    g.seg([lo, h], [hi, h]).seg([lo, -h], [hi, -h]).seg(Ap, P1).seg(P1, P2).seg(P2, Bp).txt([hi + 9, h + 5], a, { it: true }).txt([hi + 9, -h + 5], b, { it: true });
    g.keep("a-", [lo, h]).keep("a+", [hi, h]).keep("b-", [lo, -h]).keep("b+", [hi, -h]).pt(Mn, [hi - 18, h], [0, 180], 11, 90).pt(Kn, [lo + 18, -h], [0, 180], 11, 270);
    g.pt(A, Ap, [0, 180, -a1], 12, 120).pt(O1, P1, [180 - a1, 180 + a2], 12, 0).pt(O2, P2, [a2, -a3], 12, 180).pt(B, Bp, [0, 180, 180 - a3], 12, 300);
    const th1 = a1 + a2, th2 = a2 + a3; g.arc(Ap, -a1, 0, 13, a1 + "°", {}); g.arc(P1, 180 - a1, 180 + a2, 13, th1 + "°", { fill: false }); g.arc(P2, -a3, a2, 13, ask ? "?" : th2 + "°", { fill: false, k: 2 }); g.arc(Bp, 180 - a3, 180, 13, ask ? a3 + "°" : "?", {});
    const gA = Mn + A + O1, g1 = A + O1 + O2, g2 = O1 + O2 + B, gB = Kn + B + O2, av = ask ? th2 : a3;
    return { t: "num", q: `Cho ${MP(a, b)}, đường gấp khúc ${M(A + O1 + O2 + B)} như hình vẽ (${M(A)}, ${M(Mn)} thuộc ${M(a)}; ${M(B)}, ${M(Kn)} thuộc ${M(b)}). Biết ${WV(gA, a1)}, ${WV(g1, th1)}, ${ask ? WV(gB, a3) : WV(g2, th2)}. Tính ${M(W(ask ? g2 : gB))} (đơn vị: độ).`, a: av, fig: g.svg(),
      gy: `Qua ${M(O1)} và ${M(O2)} kẻ các đường thẳng song song với ${M(a)}.`, c: { P: g.PT, A, O1, O2, B, Mn, Kn, a1, a2, a3, ask },
      lg: LG(`Kẻ ${M(O1 + "t")} và ${M(O2 + "z")} song song với ${M(a)} (cũng song song với ${M(b)}); mỗi góc tại ${M(O1)}, ${M(O2)} tách thành hai góc so le trong.`, [
        S(`Tại ${M(O1)}: ${M(W(g1) + " = " + W(gA) + " + \\alpha")}, với ${M("\\alpha")} là góc giữa ${M(O1 + O2)} và ${M(O1 + "t")}, nên ${M("\\alpha = " + dg(th1) + " - " + dg(a1) + " = " + dg(a2))}.`, `${SL_CT} Tia nằm giữa thì cộng góc.`,
          `${M(O1 + "t")} (hướng sang trái) nằm trong ${M(W(g1))}; ${M(W(A + O1 + "t") + " = " + W(gA))} (so le trong).`, [`${M(W(A + O1 + "t") + " = " + dg(a1))}.`, `${M("\\alpha = " + W(g1) + " - " + W(A + O1 + "t") + " = " + dg(a2))}.`]),
        S(`Tại ${M(O2)}: góc giữa ${M(O2 + O1)} và ${M(O2 + "z")} (hướng sang phải) bằng ${M("\\alpha = " + dg(a2))}.`, SL_CT, `${M(O1 + "t \\mathbin{//} " + O2 + "z")}, cát tuyến ${M(O1 + O2)}; hai góc ở hai phía của ${M(O1 + O2)}.`, [`Hai góc so le trong nên bằng nhau: ${DG(a2)}.`]),
        ask ? S(`${M(W(g2) + " = " + dg(a2) + " + " + W(gB) + " = " + dg(a2) + " + " + dg(a3) + " = " + dg(th2))}.`, `${SL_CT} Tia ${M(O2 + "z")} nằm giữa nên cộng góc.`, `Góc giữa ${M(O2 + "z")} và ${M(O2 + B)} bằng ${M(W(gB))} (so le trong, ${M(O2 + "z \\mathbin{//} " + b)}).`, [`${M(W("z" + O2 + B) + " = " + W(gB) + " = " + dg(a3))}.`, `${M(W(g2) + " = " + dg(a2) + " + " + dg(a3) + " = " + dg(th2))}.`])
          : S(`${M(W(gB) + " = " + W(g2) + " - " + dg(a2) + " = " + dg(th2) + " - " + dg(a2) + " = " + dg(a3))}.`, `${SL_CT} Tia ${M(O2 + "z")} nằm giữa nên cộng góc.`, `${M(W(g2) + " = " + W(O1 + O2 + "z") + " + " + W("z" + O2 + B))} và ${M(W("z" + O2 + B) + " = " + W(gB))} (so le trong).`, [`${M(W("z" + O2 + B) + " = " + dg(th2) + " - " + dg(a2) + " = " + dg(a3))}.`, `${M(W(gB) + " = " + dg(a3))}.`])],
      `${M(W(ask ? g2 : gB) + " = " + dg(av))}.`) };
  });
  // hình tia phân giác của hai góc trong cùng phía
  const BIS2 = (w, nm) => { const h = 42, Ap = [0, h], Bp = pol(Ap, -w, 2 * h / Math.sin(rad(w))), Ip = inter(Ap, -w / 2, Bp, (180 - w) / 2), g = FG(), lo = Math.min(0, Bp[0]) - 40, hi = Math.max(Ip[0], 0, Bp[0]) + 60;
    g.seg([lo, h], [hi, h]).seg([lo, -h], [hi, -h]).line(Ap, -w, 25, 2 * h / Math.sin(rad(w)) + 25).seg(Ap, Ip).seg(Bp, Ip).txt([hi + 9, h + 5], nm.a, { it: true }).txt([hi + 9, -h + 5], nm.b, { it: true });
    g.pt(nm.x, [hi - 15, h], [0, 180], 11, 90).pt(nm.y, [hi - 15, -h], [0, 180], 11, 270).pt(nm.A, Ap, [0, 180, -w], 12, 120).pt(nm.B, Bp, [0, 180, 180 - w], 12, 240).pt(nm.I, Ip, [180 - w / 2, 180 + (180 - w) / 2], 12, 0);
    g.arc(Ap, -w, -w / 2, 14, "", {}).arc(Ap, -w / 2, 0, 14, "", {}).arc(Bp, 0, (180 - w) / 2, 14, "", { k: 2 }).arc(Bp, (180 - w) / 2, 180 - w, 14, "", { k: 2 }); g.Ip = Ip; g.Ap = Ap; g.Bp = Bp; return g; };
  const BN = [{ a: "a", b: "b", A: "A", B: "B", I: "I", x: "x", y: "y" }, { a: "m", b: "n", A: "M", B: "N", I: "K", x: "P", y: "Q" }, { a: "d", b: "d'", A: "E", B: "F", I: "O", x: "M", y: "N" }];
  // 84 hai tia phân giác của hai góc trong cùng phía: tính góc
  add(8, B10, "Tia phân giác của hai góc trong cùng phía", SGK + B10, r => {
    const nm = P(r, BN), u = R(r, 18, 72), w = 2 * u, g = BIS2(w, nm), [A, B, I, x, y] = [nm.A, nm.B, nm.I, nm.x, nm.y]; g.txt(pol(g.Ap, -w * 0.25, 34), u + "°", { fs: 11 }); g.txt(pol(g.Bp, (180 - w) * 0.25, 34), "?", {});
    return { t: "num", q: `Cho ${MP(nm.a, nm.b)}, ${M(A)}, ${M(x)} thuộc ${M(nm.a)}; ${M(B)}, ${M(y)} thuộc ${M(nm.b)} (hình vẽ). Tia phân giác của ${M(W(x + A + B))} và tia phân giác của ${M(W(A + B + y))} cắt nhau tại ${M(I)}. Biết ${WV(I + A + x, u)}. Tính ${M(W(I + B + y))} (đơn vị: độ).`, a: 90 - u, fig: g.svg(),
      gy: `Tính ${M(W(x + A + B))}, rồi ${M(W(A + B + y))}, rồi chia đôi.`, c: { P: g.PT, nm, u },
      lg: LG(`${M(W(x + A + B))} và ${M(W(A + B + y))} là hai góc trong cùng phía nên bù nhau.`, [sPGd(A + I, x + A + B, I + A + x, u),
        S(`${M(W(A + B + y) + " = 180^\\circ - " + dg(w) + " = " + dg(180 - w))}.`, `${SL_CT} ${KB_CT}`, `Gọi ${M(B + "z")} là tia đối của tia ${M(B + y)}: ${M(W(A + B + "z") + " = " + W(x + A + B))} (so le trong), ${M(W(A + B + "z"))} kề bù với ${M(W(A + B + y))}.`, [`${M(W(A + B + "z") + " = " + dg(w))}.`, `${M(W(A + B + y) + " = 180^\\circ - " + dg(w) + " = " + dg(180 - w))}.`]),
        sPGh(B + I, A + B + y, I + B + y, 180 - w)], `${M(W(I + B + y) + " = " + dg(90 - u))}.`) };
  });
  // 85 góc tạo bởi hai tia phân giác của hai góc trong cùng phía
  add(8, B10, "Góc tạo bởi hai tia phân giác của hai góc trong cùng phía", SGK + B10, r => {
    const nm = P(r, BN), w = 2 * R(r, 16, 72), [A, B, I, x, y] = [nm.A, nm.B, nm.I, nm.x, nm.y];
    if (Math.abs(w - 90) < 6) return null;
    const g = BIS2(w, nm); g.txt(pol(g.Ap, -w - 14, 30), w + "°", { fs: 11 }); g.arc(g.Ip, 180 - w / 2, 180 + (180 - w) / 2, 11, "?", { fill: false });
    return { t: "mc", q: `Cho ${MP(nm.a, nm.b)}, ${M(A)}, ${M(x)} thuộc ${M(nm.a)}; ${M(B)}, ${M(y)} thuộc ${M(nm.b)}, ${WV(x + A + B, w)}. Tia phân giác của ${M(W(x + A + B))} và của ${M(W(A + B + y))} cắt nhau tại ${M(I)} (hình vẽ). Số đo ${M(W(A + I + B))} là`,
      a: ODG(90), d: ds3(90, [w, 180 - w, w / 2, 90 + w / 2, 45]), fig: g.svg(), gy: `Qua ${M(I)} kẻ đường thẳng song song với ${M(nm.a)}.`, c: { P: g.PT, nm, w },
      lg: LG(`Kẻ tia ${M(I + "t")} song song với ${M(nm.a)} (hướng sang trái, nằm trong ${M(W(A + I + B))}): ${M(W(A + I + B) + " = " + W(I + A + x) + " + " + W(I + B + y))}.`, [
        sPGh(A + I, x + A + B, I + A + x, w), S(`${M(W(I + B + y) + " = (180^\\circ - " + dg(w) + ") : 2 = " + dg((180 - w) / 2))}.`, `${PG_CT} Hai góc trong cùng phía bù nhau.`, `${M(W(A + B + y) + " = 180^\\circ - " + W(x + A + B))} (so le trong + kề bù), rồi chia đôi.`, [`${M(W(A + B + y) + " = " + dg(180 - w))}.`, `${M(W(I + B + y) + " = " + dg((180 - w) / 2))}.`]),
        S(`${M(W(A + I + B) + " = " + dg(w / 2) + " + " + dg((180 - w) / 2) + " = 90^\\circ")}.`, `${SL_CT} Tia nằm giữa thì cộng góc.`, `${M(W(A + I + "t") + " = " + W(I + A + x))}, ${M(W("t" + I + B) + " = " + W(I + B + y))} (so le trong).`, [`${M(W(A + I + B) + " = " + W(A + I + "t") + " + " + W("t" + I + B))}.`, `${M("= " + dg(w / 2) + " + " + dg((180 - w) / 2) + " = 90^\\circ")}.`], `Nhận xét: kết quả luôn là ${DG(90)}, không phụ thuộc ${DG(w)}.`)], `Chọn ${DG(90)}.`) };
  });
  // 86 hai góc có cạnh song song, một cặp cùng hướng, một cặp ngược hướng
  add(8, B10, "Hai góc có cạnh tương ứng song song (một cặp ngược hướng)", SGK + B10, r => {
    const [O, O2] = P(r, [["O", "O'"], ["A", "B"], ["M", "N"], ["I", "K"], ["E", "F"], ["O", "I"]]), v = 5 * R(r, 7, 29), dx = R(r, 90, 120), dy = R(r, -15, 15);
    if (v > 80 && v < 100) return null;
    const g = FG(), P1 = [0, 0], P2 = [dx, dy]; g.ray(P1, 0, 80).ray(P1, v, 70).ray(P2, 0, 70).ray(P2, v + 180, 60);
    g.txt([88, 5], "x", { it: true }).txt(pol(P1, v, 79), "y", { it: true }).txt([dx + 78, dy + 5], "x'", { it: true }).txt(pol(P2, v + 180, 69), "y'", { it: true });
    g.keep("x", [80, 0]).keep("y", pol(P1, v, 70)).keep("x'", [dx + 70, dy]).keep("y'", pol(P2, v + 180, 60)).arc(P1, 0, v, 13, v + "°", {}).arc(P2, v + 180, 360, 13, "?", { k: 2 }).pt(O, P1, [0, v], 12).pt(O2, P2, [0, v + 180], 12);
    return { t: "num", q: `${P(r, ["Cho", "Biết"])} ${WV("x" + O + "y", v)}. Vẽ ${M(W("x'" + O2 + "y'"))} sao cho tia ${M(O2 + "x'")} song song, cùng hướng với tia ${M(O + "x")} và tia ${M(O2 + "y'")} song song, ngược hướng với tia ${M(O + "y")} (hình vẽ). Tính ${M(W("x'" + O2 + "y'"))} (đơn vị: độ).`, a: 180 - v, fig: g.svg(),
      gy: `Gọi ${M(O2 + "y''")} là tia đối của ${M(O2 + "y'")}: ${M(O2 + "y''")} cùng hướng với ${M(O + "y")}.`, c: { P: g.PT, O, O2, v },
      lg: LG(`Dùng tia đối ${M(O2 + "y''")} của ${M(O2 + "y'")} để đưa về hai góc có cạnh song song cùng hướng (bằng nhau), rồi dùng kề bù.`, [
        S(`${M(W("x'" + O2 + "y''") + " = " + W("x" + O + "y") + " = " + dg(v))}.`, `Hai góc có cạnh tương ứng song song cùng hướng thì bằng nhau (chứng minh bằng hai lần góc đồng vị).`, `${M(O2 + "x'")} cùng hướng ${M(O + "x")}, ${M(O2 + "y''")} cùng hướng ${M(O + "y")}.`, [`Gọi ${M("I")} là giao điểm của đường thẳng ${M(O2 + "y'")} với đường thẳng ${M(O + "x")}; dùng góc đồng vị tại ${M("I")} hai lần.`, `${M(W("x'" + O2 + "y''") + " = " + dg(v))}.`]),
        sKB("x'" + O2 + "y''", "x'" + O2 + "y'", v, `Tia ${M(O2 + "y'")} và ${M(O2 + "y''")} đối nhau, chung cạnh ${M(O2 + "x'")}.`)], `${M(W("x'" + O2 + "y'") + " = " + dg(180 - v))}.`) };
  });
  // 87 sắp xếp chứng minh a // b từ hai góc trong cùng phía bù nhau
  add(8, B11, "Chứng minh song song từ hai góc trong cùng phía bù nhau", GK + "THCS Hoài Nhơn Bắc – Gia Lai (Câu 10)", r => {
    const [a, b, c] = P(r, LNS), [A, B] = P(r, NMS), pr = P(r, [[3, 2], [4, 1]]), phi = PH(r), j = pr[1] === 2 ? 1 : 2;
    const g = TR({ phi, n: { a, b, c, A, B }, mk: [["A", pr[0], ""], ["B", pr[1], "", { k: 2 }]] }), Ai = W(sub(A, pr[0])), Bk = W(sub(B, pr[1])), Bj = W(sub(B, j));
    const it = [`${M(Bj + " + " + Bk + " = 180^\\circ")} (hai góc kề bù).`, `Mà ${M(Ai + " + " + Bk + " = 180^\\circ")} (giả thiết) nên ${M(Ai + " = " + Bj)}.`, `Hai góc ${M(Ai)}, ${M(Bj)} bằng nhau và ở vị trí so le trong.`, `Vậy ${MP(a, b)} (dấu hiệu nhận biết).`];
    return { t: "order", q: `Cho hình vẽ, biết ${M(Ai + " + " + Bk + " = 180^\\circ")} (chẳng hạn ${M(Ai + " = " + dg(angA(phi, pr[0])))}). Sắp xếp các bước để chứng minh ${MP(a, b)}.`, items: it, fig: g.svg(), gy: `Dùng góc ${M(Bj)} kề bù với ${M(Bk)}.`, c: { kind: "tcp" },
      lg: LG(`Chuyển điều kiện "bù nhau" thành "bằng nhau" nhờ góc kề bù, rồi dùng dấu hiệu so le trong.`, [
        S(`${M(Bj + " + " + Bk + " = 180^\\circ")}.`, KB_CT, `${M(Bj)} và ${M(Bk)} chung đỉnh ${M(B)}, kề bù.`, [`Bước mở đầu.`]),
        S(`${M(Ai + " = " + Bj)}.`, `Hai góc cùng bù với một góc thì bằng nhau.`, `So sánh với giả thiết.`, [`${M(Ai + " = 180^\\circ - " + Bk + " = " + Bj)}.`]),
        S(`${M(Ai)}, ${M(Bj)} so le trong.`, `Cặp góc so le trong: nằm giữa hai đường thẳng, khác phía cát tuyến.`, `Nhận dạng vị trí.`, [`Chữ Z.`]), sPar("so le trong", sub(A, pr[0]), sub(B, j), a, b, c)], `Kề bù → bằng nhau → so le trong → ${MP(a, b)}.`) };
  });
  // 88 kéo thả: chứng minh hai tia phân giác của hai góc kề bù vuông góc
  add(8, B11, "Chứng minh hai tia phân giác của hai góc kề bù vuông góc", SGK + B11, r => {
    const O = P(r, VTX), [x, y, z, m, n] = P(r, [["x", "y", "z", "m", "n"], ["a", "b", "c", "m", "n"], ["x", "y", "t", "u", "v"]]), w = 2 * R(r, 18, 72);
    if (Math.abs(w - 90) < 6) return null;
    const dz = 180 - w, g = STAR({ v: O, rays: [[x, 180], [y, 0], [z, dz], [m, (180 + dz) / 2, 56], [n, dz / 2, 56]], arcs: [[z, m, "", {}], [m, x, "", {}], [y, n, "", { k: 2 }], [n, z, "", { k: 2 }]], right: [n] });
    return { t: "fill", q: `Cho hai góc kề bù ${M(W(x + O + z))}, ${M(W(z + O + y))} (${WV(x + O + z, w)}); ${M(O + m)}, ${M(O + n)} lần lượt là tia phân giác của hai góc đó (hình vẽ). Chứng minh ${M(PER(O + m, O + n))}: ${M(W(m + O + z) + " = \\dfrac{1}{2}" + W(x + O + z))}, ${M(W(z + O + n) + " = \\dfrac{1}{2}" + W(z + O + y))}. Vì tia ${M(O + z)} nằm giữa ${M(O + m)}, ${M(O + n)} nên ${M(W(m + O + n) + " = \\dfrac{1}{2}(" + W(x + O + z) + " + " + W(z + O + y) + ")")}. Mà ${M(W(x + O + z))}, ${M(W(z + O + y))} là [[1]] nên ${M(W(m + O + n))} = [[2]].`,
      slots: ["hai góc kề bù", "$90^\\circ$"], extra: ["hai góc đối đỉnh", "$180^\\circ$", "$45^\\circ$"], fig: g.svg(), gy: `Tổng hai góc kề bù bằng ${DG(180)}.`, c: { P: g.PT, O, m, n },
      lg: LG(`Hai tia phân giác lấy một nửa của mỗi góc; tổng hai góc kề bù là ${DG(180)}.`, [
        S(`Tổng ${M(W(x + O + z) + " + " + W(z + O + y) + " = 180^\\circ")} vì là hai góc kề bù.`, KB_CT, `Ô 1 điền lí do.`, [`Ô 1: "hai góc kề bù".`]),
        S(`${M(W(m + O + n) + " = \\dfrac{1}{2} \\cdot 180^\\circ = 90^\\circ")}.`, `Một nửa của ${DG(180)}.`, `Ô 2 điền số đo.`, [`Ô 2: ${DG(90)}.`])], `Ô 1: hai góc kề bù; ô 2: ${DG(90)}.`) };
  });
  // 89 đường thẳng qua một điểm trên cạnh, song song với tia phân giác
  add(8, B10, "Đường thẳng song song với tia phân giác", SGK + B10, r => {
    const O = P(r, ["O", "I", "K"]), [x, y, t] = P(r, [["x", "y", "t"], ["x", "y", "z"], ["m", "n", "t"]]), [A, B] = P(r, [["A", "B"], ["M", "N"], ["E", "F"]]), w = 2 * R(r, 20, 70), ask = R(r, 0, 2);
    if (Math.abs(w - 90) < 6) return null;
    const g = FG(), O0 = [0, 0], L = 60, Ap = [L, 0], Bp = pol(O0, w + 180, L); g.line(O0, w, 50, 75).ray(O0, 0, 120).ray(O0, w / 2, 75).seg(pol(Ap, w / 2, 25), pol(Bp, w / 2 + 180, 25));
    g.txt([128, 5], x, { it: true }).txt(pol(O0, w, 84), y, { it: true }).txt(pol(O0, w + 180, 59), y + "'", { it: true }).txt(pol(O0, w / 2, 84), t, { it: true });
    g.keep(x, [120, 0]).keep(y, pol(O0, w, 75)).keep(y + "'", pol(O0, w + 180, 50)).keep(t, pol(O0, w / 2, 75)).arc(O0, 0, w / 2, 14, "", {}).arc(O0, w / 2, w, 14, "", {}).txt(pol(O0, w * 0.75, 30), w + "°", { fs: 10 });
    const T = [[O + A + B, w / 2, Ap, 180, 180 + w / 2], [O + B + A, w / 2, Bp, w / 2, w], [x + A + B, 180 - w / 2, Ap, w / 2 + 180, 360]][ask]; g.arc(T[2], T[3], T[4], 12, "?", { k: 2 });
    g.pt(A, Ap, [0, 180, w / 2], 12, 290).pt(B, Bp, [w, w / 2], 12, 200).pt(O, O0, [0, w, w / 2, w + 180], 12);
    const steps = [sPGh(O + t, x + O + y, x + O + t, w), ask === 0 ? sSL(A + O + t, O + A + B, w / 2, A + B, O + t) : ask === 1 ? sDV(t + O + y, O + B + A, w / 2, A + B, O + t) : sSL(A + O + t, O + A + B, w / 2, A + B, O + t)];
    if (ask === 1) steps[0] = sPGh(O + t, x + O + y, t + O + y, w);
    if (ask === 2) steps.push(sKB(O + A + B, x + A + B, w / 2));
    return { t: "num", q: `Cho ${WV(x + O + y, w)}, ${M(O + t)} là tia phân giác của ${M(W(x + O + y))}, ${M(O + y + "'")} là tia đối của tia ${M(O + y)}. Qua điểm ${M(A)} trên tia ${M(O + x)} kẻ đường thẳng song song với ${M(O + t)}, cắt tia ${M(O + y + "'")} tại ${M(B)} (hình vẽ). Tính ${M(W(T[0]))} (đơn vị: độ).`, a: T[1], fig: g.svg(),
      gy: ask === 1 ? `${M(W(O + B + A))} và ${M(W(t + O + y))} là hai góc đồng vị (cát tuyến ${M(y + y + "'")}).` : `${M(W(O + A + B))} và ${M(W(A + O + t))} là hai góc so le trong.`, c: { P: g.PT, O, A, B, x, y, t, w, ask: [...T[0]] },
      lg: LG(`Đường thẳng ${M(A + B)} song song với ${M(O + t)}: dùng góc so le trong (cát tuyến ${M(O + x)}) hoặc đồng vị (cát tuyến ${M(y + y + "'")}).`, steps, `${M(W(T[0]) + " = " + dg(T[1]))}.`) };
  });
  // 90 ba đường thẳng đồng quy, ba góc liên tiếp tỉ lệ
  add(8, B8, "Ba đường thẳng đồng quy – góc tỉ lệ", SGK + B8, r => {
    const O = P(r, VTX), [p, q, s] = P(r, [["a", "b", "c"], ["x", "y", "z"], ["m", "n", "p"]]), T3 = SH(r, P(r, [[1, 2, 3], [2, 3, 4], [1, 3, 5], [3, 4, 5], [1, 2, 6], [2, 3, 7], [1, 4, 7], [2, 5, 8], [3, 4, 8], [4, 5, 6]])), u = 180 / (T3[0] + T3[1] + T3[2]);
    const [b1, b2, b3] = T3.map(k => k * u), th = R(r, -10, 10), k = R(r, 0, 2);
    const g = STAR({ v: O, rays: [[p, th], [q, th + b1], [s, th + b1 + b2], [p + "'", th + 180], [q + "'", th + b1 + 180], [s + "'", th + b1 + b2 + 180]], L: 64,
      arcs: [[p, q, "", {}], [q, s, "", { k: 2 }], [s, p + "'", "", { r: 17 }], [[p + "'", q + "'"], [q + "'", s + "'"], [s + "'", p]][k].concat(["?", { r: 24, fill: false }])] });
    const nmA = [p + O + q, q + O + s, s + O + p + "'"], askN = [p + "'" + O + q + "'", q + "'" + O + s + "'", s + "'" + O + p][k], av = [b1, b2, b3][k];
    return { t: "num", q: `Ba đường thẳng ${M(p + p + "'")}, ${M(q + q + "'")}, ${M(s + s + "'")} cùng đi qua ${M(O)} (hình vẽ), ${M(W(nmA[0]) + " : " + W(nmA[1]) + " : " + W(nmA[2]) + " = " + T3.join(" : "))}. Tính ${M(W(askN))} (đơn vị: độ).`, a: av, fig: g.svg(),
      gy: `Ba góc ${M(W(nmA[0]))}, ${M(W(nmA[1]))}, ${M(W(nmA[2]))} ghép lại thành góc bẹt ${M(W(p + O + p + "'"))}.`, c: { P: g.PT, O, ask: [...askN].join("").match(/[a-z]'?|[A-Z]/g), T3, nmA: [[p, q], [q, s], [s, p + "'"]] },
      lg: LG(`Ba góc liên tiếp tạo thành góc bẹt (tổng ${DG(180)}); chia theo tỉ lệ rồi dùng góc đối đỉnh.`, [
        S(`${M(W(nmA[0]) + " + " + W(nmA[1]) + " + " + W(nmA[2]) + " = 180^\\circ")}.`, `Hai tia đối nhau tạo thành góc bẹt ${DG(180)}; các tia nằm giữa chia góc bẹt thành các góc có tổng ${DG(180)}.`, `${M(O + p)}, ${M(O + p + "'")} đối nhau; ${M(O + q)}, ${M(O + s)} nằm giữa.`, [`${M(W(p + O + p + "'") + " = 180^\\circ")}.`]),
        S(`Mỗi phần ${M("180^\\circ : " + (T3[0] + T3[1] + T3[2]) + " = " + dg(u))}; ${M(W(nmA[k]) + " = " + T3[k] + " \\cdot " + dg(u) + " = " + dg(av))}.`, `Tổng – tỉ.`, `Tổng số phần ${T3.join(" + ")} = ${T3[0] + T3[1] + T3[2]}.`, [`${M(W(nmA[k]) + " = " + dg(av))}.`]),
        sDD(nmA[k], askN, av)], `${M(W(askN) + " = " + dg(av))}.`) };
  });
  // 91 tia phân giác của góc tạo bởi hai tia cùng phía với một đường thẳng
  add(8, B8, "Tia phân giác của góc nằm giữa hai góc", SGK + B8, r => {
    const O = P(r, VTX), [x, y, z, t, m] = P(r, [["x", "y", "z", "t", "m"], ["a", "b", "c", "d", "m"], ["x", "y", "u", "v", "t"]]), al = 5 * R(r, 5, 16), be = 5 * R(r, 5, 16);
    if ((180 - al - be) % 10 || 180 - al - be < 30) return null;
    const mid = 180 - al - be, g = STAR({ v: O, rays: [[x, 180], [y, 0], [z, 180 - al], [t, be], [m, be + mid / 2, 58]], arcs: [[z, x, al + "°", {}], [y, t, be + "°", {}], [t, m, "", { k: 2, r: 20 }], [m, z, "", { k: 2, r: 20 }], [m, x, "?", { r: 36, fill: false }]] });
    const av = al + mid / 2;
    return { t: "num", q: `Trên đường thẳng ${M(x + y)} lấy điểm ${M(O)}; vẽ hai tia ${M(O + z)}, ${M(O + t)} cùng phía với ${M(x + y)} sao cho ${WV(x + O + z, al)}, ${WV(y + O + t, be)}. Tia ${M(O + m)} là tia phân giác của ${M(W(z + O + t))} (hình vẽ). Tính ${M(W(x + O + m))} (đơn vị: độ).`, a: av, fig: g.svg(),
      gy: `Tính ${M(W(z + O + t) + " = 180^\\circ - " + W(x + O + z) + " - " + W(y + O + t))}.`, c: { P: g.PT, O, x, y, z, t, m, al, be },
      lg: LG(`Ba góc ${M(W(x + O + z))}, ${M(W(z + O + t))}, ${M(W(t + O + y))} ghép thành góc bẹt.`, [
        S(`${M(W(z + O + t) + " = 180^\\circ - " + dg(al) + " - " + dg(be) + " = " + dg(mid))}.`, `Các tia nằm giữa chia góc bẹt ${M(W(x + O + y))} thành các góc có tổng ${DG(180)}.`, `${M(W(x + O + z) + " + " + W(z + O + t) + " + " + W(t + O + y) + " = 180^\\circ")}.`, [`${M(W(z + O + t) + " = " + dg(mid))}.`]),
        sPGh(O + m, z + O + t, z + O + m, mid), sSum(x + O + m, x + O + z, z + O + m, al, mid / 2, O + z)], `${M(W(x + O + m) + " = " + dg(av))}.`) };
  });
  // 92 hai tia phân giác của hai góc kề bù: biết một góc, tính góc kia
  add(8, B8, "Hai tia phân giác của hai góc kề bù – biết một góc", SGK + B8, r => {
    const O = P(r, VTX), [x, y, z, m, n] = P(r, [["x", "y", "z", "m", "n"], ["a", "b", "c", "m", "n"], ["x", "y", "t", "u", "v"]]), u = 5 * R(r, 3, 15);
    if (u === 45) return null;
    const dz = 180 - 2 * u, g = STAR({ v: O, rays: [[x, 180], [y, 0], [z, dz], [m, 180 - u, 56], [n, dz / 2, 56]], arcs: [[m, x, u + "°", {}], [n, z, "", { k: 2 }], [y, n, "?", { k: 2 }]] });
    return { t: "num", q: `Cho hai góc kề bù ${M(W(x + O + z))} và ${M(W(z + O + y))}; ${M(O + m)}, ${M(O + n)} lần lượt là tia phân giác của hai góc đó (hình vẽ). Biết ${WV(x + O + m, u)}. Tính ${M(W(n + O + y))} (đơn vị: độ).`, a: 90 - u, fig: g.svg(),
      gy: `Tính ${M(W(x + O + z))}, suy ra ${M(W(z + O + y))}, rồi chia đôi.`, c: { P: g.PT, O, x, y, z, m, n, u },
      lg: LG(`Từ tia phân giác ${M(O + m)} tìm ${M(W(x + O + z))}; dùng kề bù và tia phân giác ${M(O + n)}.`, [sPGd(O + m, x + O + z, x + O + m, u), sKB(x + O + z, z + O + y, 2 * u), sPGh(O + n, z + O + y, n + O + y, 180 - 2 * u)], `${M(W(n + O + y) + " = " + dg(90 - u))}.`) };
  });
  // 93 a // b, tỉ số hai góc kề bù tại A
  add(8, B10, "Tỉ số hai góc kề bù tại một giao điểm", SGK + B10, r => {
    const [a, b, c] = P(r, LNS), [A, B] = P(r, NMS), [m, n] = SH(r, P(r, RATIO)), i = R(r, 1, 4), i2 = i % 4 + 1, X = 180 * m / (m + n), j = R(r, 1, 4);
    if (X > 75 && X < 105 || X < 30 || X > 150) return null;
    const phi = i % 2 ? X : 180 - X, aj = angB(phi, j), g = TR({ phi, n: { a, b, c, A, B }, mk: [["A", i, ""], ["A", i2, "", { k: 2 }], ["B", j, "?", { fill: false }]] });
    const vi = angA(phi, i);
    return { t: "num", q: `Cho hình vẽ, ${MP(a, b)} và ${M(W(sub(A, i)) + " : " + W(sub(A, i2)) + " = " + m + " : " + n)}. Tính ${M(W(sub(B, j)))} (đơn vị: độ).`, a: aj, fig: g.svg(),
      gy: `${M(W(sub(A, i)))}, ${M(W(sub(A, i2)))} kề bù: tính từng góc, rồi chuyển sang ${M(B)}.`, c: { P: g.PT, A, B, i, i2, j, m, n },
      lg: LG(`Hai góc tại ${M(A)} kề bù với tỉ số cho trước; tính ra rồi dùng tính chất hai đường thẳng song song.`, [
        S(`${M(W(sub(A, i)) + " = 180^\\circ \\cdot \\dfrac{" + m + "}{" + (m + n) + "} = " + dg(vi))}.`, `${KB_CT} Tổng – tỉ.`, `${M(W(sub(A, i)) + " + " + W(sub(A, i2)) + " = 180^\\circ")}, chia thành ${m + n} phần.`, [`Mỗi phần ${M(dg(180 / (m + n)))}.`, `${M(W(sub(A, i)) + " = " + m + " \\cdot " + 180 / (m + n) + " = " + vi)}.`]),
        sDV(sub(A, i), sub(B, i), vi, a, b), ...(i === j ? [] : [sSame(B, i, j, vi)])], `${M(W(sub(B, j)) + " = " + dg(aj))}.`) };
  });
  // 94 tia phân giác và đường vuông góc
  add(8, B10, "Tia phân giác và đường vuông góc giữa hai đường thẳng song song", GK + "THCS Phú Diễn – Hà Nội (Bài hình c)", r => {
    const [a, b] = P(r, [["a", "b"], ["m", "n"], ["d", "d'"]]), [A, B, N, E, F] = P(r, [["A", "B", "N", "E", "F"], ["M", "N", "Q", "K", "H"], ["C", "D", "N", "E", "F"]]), w = 2 * R(r, 22, 72), h = 40;
    if (Math.abs(w - 90) < 6) return null;
    const Bp = [0, -h], Ap = pol(Bp, w, 2 * h / Math.sin(rad(w))), Ep = pol(Bp, w / 2, 2 * h / Math.sin(rad(w / 2))), Fp = pol(Ep, w / 2 - 90, 2 * h / Math.sin(rad(90 - w / 2))), Np = [Fp[0] + 35, -h];
    const lo = Math.min(Ap[0], 0) - 35, hi = Np[0] + 30, g = FG(); g.seg([lo, h], [hi, h]).seg([lo, -h], [hi, -h]).line(Bp, w, 18, 2 * h / Math.sin(rad(w)) + 20).seg(Bp, Ep).seg(Ep, Fp).txt([hi + 9, h + 5], a, { it: true }).txt([hi + 9, -h + 5], b, { it: true });
    g.right(Ep, w / 2 - 90).arc(Bp, 0, w / 2, 14, "", { k: 2 }).arc(Bp, w / 2, w, 14, "", { k: 2 }).txt(pol(Bp, w / 4, 38), w + "°", { fs: 11 }).arc(Fp, 90 + w / 2, 180, 12, "?", {});
    g.pt(A, Ap, [], 12, 110).pt(B, Bp, [], 12, 250).pt(N, Np, [], 11, 270).pt(E, Ep, [], 12, 90).pt(F, Fp, [], 12, 300).keep("x", [hi, h]);
    return { t: "num", q: `Cho ${MP(a, b)}; ${M(A)}, ${M(E)} thuộc ${M(a)}; ${M(B)}, ${M(F)}, ${M(N)} thuộc ${M(b)}; ${WV(A + B + N, w)}, ${M(B + E)} là tia phân giác của ${M(W(A + B + N))}. Qua ${M(E)} kẻ đường thẳng vuông góc với ${M(B + E)}, cắt ${M(b)} tại ${M(F)} (hình vẽ). Tính ${M(W(E + F + B))} (đơn vị: độ).`, a: 90 - w / 2, fig: g.svg(),
      gy: `Tính ${M(W(A + E + B))}, dùng góc bẹt tại ${M(E)} rồi góc so le trong.`, c: { P: g.PT, A, B, N, E, F, w },
      lg: LG(`Gọi ${M("x")} là điểm thuộc ${M(a)} sao cho ${M(E)} nằm giữa ${M(A)} và ${M("x")}. Ba góc ${M(W(A + E + B))}, ${M(W(B + E + F))}, ${M(W(F + E + "x"))} ghép thành góc bẹt.`, [
        sPGh(B + E, A + B + N, E + B + N, w), sSL(E + B + N, A + E + B, w / 2, a, b),
        S(`${M(W(F + E + "x") + " = 180^\\circ - " + dg(w / 2) + " - 90^\\circ = " + dg(90 - w / 2))}.`, `Hai tia ${M(E + A)}, ${M(E + "x")} đối nhau; các góc liên tiếp tạo thành góc bẹt có tổng ${DG(180)}.`, `${M(W(B + E + F) + " = 90^\\circ")} vì ${M(PER(E + F, B + E))}.`, [`${M(W(A + E + B) + " + " + W(B + E + F) + " + " + W(F + E + "x") + " = 180^\\circ")}.`, `${M(W(F + E + "x") + " = " + dg(90 - w / 2))}.`]),
        sSL(F + E + "x", E + F + B, 90 - w / 2, a, b)], `${M(W(E + F + B) + " = " + dg(90 - w / 2))}.`) };
  });
  // 95 sắp xếp chứng minh tia song song là tia phân giác
  add(8, B11, "Chứng minh tia song song là tia phân giác", GK + "TH&THCS Tiên Dương – Hà Nội (tự luận)", r => {
    const n = P(r, ZN), al = 5 * R(r, 5, 16), g = ZIG({ al, be: al, n }); g.ray(g.O, 180, 44, { dash: true }).txt(pol(g.O, 180, 52), "t", { it: true }); g.arc(g.A, -al, 0, 13, al + "°", {}); g.arc(g.B, 0, al, 13, al + "°", {});
    const [A, B, O, Mn, Nn, a, b] = [n.A, n.B, n.O, n.M, n.N, n.a, n.b];
    const it = [`Vì ${M(O + "t \\mathbin{//} " + a)} nên ${M(W(A + O + "t") + " = " + W(Mn + A + O))} (so le trong).`, `Mà ${M(W(Mn + A + O) + " = " + W(Nn + B + O))} (giả thiết) nên ${M(W(A + O + "t") + " = " + W(Nn + B + O))}.`,
      `Vì ${M(O + "t \\mathbin{//} " + b)} (cùng song song với ${M(a)}) nên ${M(W("t" + O + B) + " = " + W(Nn + B + O))}, do đó ${M(W(A + O + "t") + " = " + W("t" + O + B))}.`, `Tia ${M(O + "t")} nằm giữa ${M(O + A)}, ${M(O + B)} nên ${M(O + "t")} là tia phân giác của ${M(W(A + O + B))}.`];
    return { t: "order", q: `${P(r, ["Cho", "Biết", "Trên hình,"])} ${MP(a, b)}, ${M(W(Mn + A + O) + " = " + W(Nn + B + O) + " = " + dg(al))}, tia ${M(O + "t \\mathbin{//} " + a)} nằm trong ${M(W(A + O + B))} (hình vẽ). Sắp xếp các bước chứng minh ${M(O + "t")} là tia phân giác của ${M(W(A + O + B))}.`, items: it, fig: g.svg(),
      gy: `Mỗi bước dùng kết quả của bước trước.`, c: { kind: "pg" },
      lg: LG(`Chứng minh hai góc ${M(W(A + O + "t"))}, ${M(W("t" + O + B))} cùng bằng ${M(W(Nn + B + O))}.`, [
        S(`${M(W(A + O + "t") + " = " + W(Mn + A + O))}.`, SL_CT, `Cát tuyến ${M(O + A)}.`, [`Bước 1.`]), S(`${M(W(A + O + "t") + " = " + W(Nn + B + O))}.`, `Bắc cầu với giả thiết.`, `Dùng bước 1.`, [`Bước 2.`]),
        S(`${M(W(A + O + "t") + " = " + W("t" + O + B))}.`, `${SL_CT} Hai đường thẳng cùng song song với đường thẳng thứ ba thì song song.`, `Dùng bước 2.`, [`Bước 3.`]), S(`Kết luận tia phân giác.`, PG_CT, `Tia nằm giữa, tạo hai góc bằng nhau.`, [`Bước 4.`])], `So le trong → bắc cầu → so le trong với ${M(b)} → tia phân giác.`) };
  });
  // 96 hai góc có cạnh song song cho bởi biểu thức
  add(8, B10, "Tìm x từ hai góc có cạnh tương ứng song song", SGK + B10, r => {
    const [O, O2] = P(r, [["O", "O'"], ["A", "B"], ["M", "N"], ["I", "K"]]), v = 5 * R(r, 8, 27), same = P(r, [0, 1]), X = R(r, 5, 25), k2 = R(r, 1, 3), k1 = k2 + (same ? R(r, 1, 2) : R(r, 0, 2));
    if (v > 80 && v < 100) return null;
    const v2 = same ? v : 180 - v, c1 = v - k1 * X, c2 = v2 - k2 * X; if (same && c1 === c2) return null;
    const g = FG(), P1 = [0, 0], P2 = [R(r, 95, 115), R(r, -15, 15)]; g.ray(P1, 0, 80).ray(P1, v, 70).ray(P2, 0, 70).ray(P2, same ? v : v + 180, 62);
    g.txt([88, 5], "x", { it: true }).txt(pol(P1, v, 79), "y", { it: true }).txt([P2[0] + 78, P2[1] + 5], "x'", { it: true }).txt(pol(P2, same ? v : v + 180, 71), "y'", { it: true });
    g.keep("x", [80, 0]).keep("y", pol(P1, v, 70)).keep("x'", [P2[0] + 70, P2[1]]).keep("y'", pol(P2, same ? v : v + 180, 62)).arc(P1, 0, v, 13, "(" + ex(k1, c1) + ")°", {}).arc(P2, same ? 0 : v + 180, same ? v : 360, 13, "(" + ex(k2, c2) + ")°", { k: 2 }).pt(O, P1, [0, v], 12).pt(O2, P2, [0, same ? v : v + 180], 12);
    const eq = same ? ex(k1, c1) + " = " + ex(k2, c2) : "(" + ex(k1, c1) + ") + (" + ex(k2, c2) + ") = 180";
    return { t: "num", q: `Cho ${M(W("x" + O + "y") + " = (" + ex(k1, c1) + ")^\\circ")} và ${M(W("x'" + O2 + "y'") + " = (" + ex(k2, c2) + ")^\\circ")}, trong đó ${M(O2 + "x'")} song song, cùng hướng với ${M(O + "x")}; ${M(O2 + "y'")} song song, ${same ? "cùng" : "ngược"} hướng với ${M(O + "y")} (hình vẽ). Tìm ${M("x")}.`, a: X, fig: g.svg(),
      gy: same ? `Hai góc có cạnh tương ứng song song cùng hướng thì bằng nhau.` : `Một cặp cạnh ngược hướng: hai góc bù nhau.`, c: { P: g.PT, O, O2, same, k1, c1, k2, c2 },
      lg: LG(`Xác định hai góc bằng nhau hay bù nhau, rồi lập đẳng thức.`, [
        S(same ? `${M(W("x'" + O2 + "y'") + " = " + W("x" + O + "y"))}.` : `${M(W("x'" + O2 + "y'") + " + " + W("x" + O + "y") + " = 180^\\circ")}.`, same ? `Hai góc có cạnh tương ứng song song cùng hướng thì bằng nhau (hai lần góc đồng vị).` : `Với tia đối ${M(O2 + "y''")} của ${M(O2 + "y'")}: ${M(W("x'" + O2 + "y''") + " = " + W("x" + O + "y"))} và ${M(W("x'" + O2 + "y''"))} kề bù với ${M(W("x'" + O2 + "y'"))}.`,
          `So sánh hướng của các cạnh.`, [same ? `Cả hai cặp cạnh cùng hướng.` : `Một cặp cạnh ngược hướng nên hai góc bù nhau.`]),
        S(`${M(eq)}, nên ${M("x = " + X)}.`, `Giải đẳng thức bậc nhất.`, `Chuyển vế, thu gọn.`, [`${M(eq)}.`, `${M("x = " + X)}.`], `Kiểm tra lại: ${M(W("x" + O + "y") + " = " + dg(v))}, ${M(W("x'" + O2 + "y'") + " = " + dg(v2))}.`)], `${M("x = " + X)}.`) };
  });
  // 97 tia vuông góc với tia phân giác
  add(8, B8, "Tia vuông góc với tia phân giác", SGK + B8, r => {
    const O = P(r, VTX), [x, y, m, n] = P(r, [["x", "y", "m", "n"], ["a", "b", "t", "z"], ["x", "y", "u", "v"]]), w = 2 * R(r, 18, 70), th = R(r, -10, 10);
    if (Math.abs(w - 90) < 6) return null;
    const g = STAR({ v: O, rays: [[x, th], [y, th + w], [x + "'", th + 180], [m, th + w / 2, 60], [n, th + w / 2 + 90, 60]], arcs: [[x, m, "", {}], [m, y, "", {}], [n, x + "'", "?", { r: 20, k: 2 }]], right: [m] });
    return { t: "num", q: `Cho ${WV(x + O + y, w)}, ${M(O + x + "'")} là tia đối của tia ${M(O + x)}, ${M(O + m)} là tia phân giác của ${M(W(x + O + y))}. Vẽ tia ${M(O + n)} vuông góc với ${M(O + m)}, ${M(O + n)} nằm trong ${M(W(y + O + x + "'"))} (hình vẽ). Tính ${M(W(n + O + x + "'"))} (đơn vị: độ).`, a: 90 - w / 2, fig: g.svg(),
      gy: `${M(W(x + O + n) + " = " + W(x + O + m) + " + 90^\\circ")}, rồi dùng kề bù.`, c: { P: g.PT, O, x, y, m, n, w },
      lg: LG(`Tia ${M(O + m)} nằm giữa ${M(O + x)} và ${M(O + n)}; ${M(W(x + O + n))} kề bù với ${M(W(n + O + x + "'"))}.`, [sPGh(O + m, x + O + y, x + O + m, w), sSum(x + O + n, x + O + m, m + O + n, w / 2, 90, O + m), sKB(x + O + n, n + O + x + "'", w / 2 + 90)],
      `${M(W(n + O + x + "'") + " = " + dg(90 - w / 2))} (thực ra ${M(O + n)} là tia phân giác của ${M(W(y + O + x + "'"))}).`) };
  });
  // 98 kéo thả: chứng minh tia là tia phân giác (hai cặp song song)
  add(8, B11, "Điền căn cứ chứng minh tia phân giác", GK + "THCS Long Xuyên – Hải Phòng (Bài hình c)", r => {
    const [A, B, C, D] = P(r, [["A", "B", "C", "D"], ["M", "N", "P", "Q"], ["E", "F", "G", "H"], ["A", "B", "M", "N"]]), w = 2 * R(r, 25, 75), h = 42;
    if (w > 80 && w < 100) return null;
    const Bp = [0, -h], Ap = pol(Bp, 180 - w, 2 * h / Math.sin(rad(w))), Cp = pol(Bp, 180 - w / 2, 2 * h / Math.sin(rad(w / 2))), Dp = pol(Cp, -w, 2 * h / Math.sin(rad(w)));
    const lo = Math.min(Ap[0], Cp[0]) - 45, hi = Math.max(Bp[0], Dp[0]) + 45, g = FG(); g.seg([lo, h], [hi, h]).seg([lo, -h], [hi, -h]).line(Bp, 180 - w, 25, 2 * h / Math.sin(rad(w)) + 25).seg(Bp, Cp).seg(Cp, Dp);
    g.txt([lo - 8, h + 5], "x", { it: true }).txt([hi + 8, h + 5], "y", { it: true }).txt([lo - 8, -h + 5], "z", { it: true }).txt([hi + 8, -h + 5], "t", { it: true }).keep("z", [lo, -h]);
    g.arc(Bp, 180 - w, 180 - w / 2, 15, "", { k: 2 }).arc(Bp, 180 - w / 2, 180, 15, "", { k: 2 }).arc(Cp, 360 - w, 360 - w / 2, 13, "", {}).arc(Cp, 360 - w / 2, 360, 13, "", {});
    g.pt(A, Ap, [], 12, 60).pt(B, Bp, [], 12, 300).pt(C, Cp, [], 12, 110).pt(D, Dp, [], 12, 250);
    return { t: "fill", q: `${P(r, ["Cho", "Biết"])} ${M(PAR("xy", "zt"))}, ${M(A)} thuộc ${M("xy")}, ${M(B)} thuộc ${M("zt")}, ${WV(A + B + "z", w)}; tia phân giác của ${M(W(A + B + "z"))} cắt ${M("xy")} tại ${M(C)}; qua ${M(C)} kẻ ${M(PAR(C + D, A + B))} (${M(D)} thuộc ${M("zt")}). Chứng minh ${M(C + B)} là tia phân giác của ${M(W(A + C + D))}: ${M(W(A + C + B) + " = " + W(C + B + "z"))} (so le trong, vì [[1]]); ${M(W(B + C + D) + " = " + W(C + B + A))} (so le trong, vì [[2]]); ${M(W(C + B + "z") + " = " + W(C + B + A))} (vì [[3]]). Suy ra ${M(W(A + C + B) + " = " + W(B + C + D))}.`,
      slots: [M(PAR("xy", "zt")), M(PAR(C + D, A + B)), `${M(B + C)} là tia phân giác của ${M(W(A + B + "z"))}`], extra: [M(PAR("xy", A + B)), M(PAR(C + D, "zt")), `${M(PER(B + C, A + B))}`], fig: g.svg(),
      gy: `Mỗi cặp góc so le trong ứng với một cặp đường thẳng song song.`, c: { P: g.PT, A, B, C, D },
      lg: LG(`Hai cặp góc so le trong ứng với hai cặp đường thẳng song song; cặp góc thứ ba bằng nhau do tia phân giác.`, [
        S(`${M(W(A + C + B))}, ${M(W(C + B + "z"))}: cát tuyến ${M(B + C)} cắt ${M("xy")}, ${M("zt")}.`, SL_CT, `Hai góc nằm ở hai đường thẳng ${M("xy")}, ${M("zt")}.`, [`Ô 1: ${M(PAR("xy", "zt"))}.`]),
        S(`${M(W(B + C + D))}, ${M(W(C + B + A))}: cát tuyến ${M(B + C)} cắt ${M(C + D)}, ${M(A + B)}.`, SL_CT, `Hai góc có cạnh ${M(C + D)} và ${M(B + A)}.`, [`Ô 2: ${M(PAR(C + D, A + B))}.`]),
        S(`${M(W(C + B + "z") + " = " + W(C + B + A))} do tia phân giác.`, PG_CT, `Đề cho ${M(B + C)} là tia phân giác của ${M(W(A + B + "z"))}.`, [`Ô 3: ${M(B + C)} là tia phân giác của ${M(W(A + B + "z"))}.`])], `Ô 1: ${M(PAR("xy", "zt"))}; ô 2: ${M(PAR(C + D, A + B))}; ô 3: tia phân giác.`) };
  });
  // 99 hai đoạn thẳng từ một điểm trên a xuống b: tính góc tại đỉnh
  add(8, B10, "Tính góc nhờ đường thẳng song song (góc bẹt và so le trong)", SGK + B10, r => {
    const [a, b] = P(r, [["a", "b"], ["m", "n"], ["d", "d'"]]), [Mn, B, C, X, Y] = P(r, [["M", "B", "C", "x", "y"], ["A", "E", "F", "x", "y"], ["O", "P", "Q", "u", "v"]]), al = 5 * R(r, 7, 18), be = 5 * R(r, 7, 18), h = 45;
    if (al + be > 150) return null;
    const Bp = [0, -h], Mp = pol(Bp, al, 2 * h / Math.sin(rad(al))), Cp = [Mp[0] + 2 * h / Math.tan(rad(be)), -h], lo = -45, hi = Cp[0] + 45, g = FG();
    g.seg([lo, h], [hi, h]).seg([lo, -h], [hi, -h]).seg(Bp, Mp).seg(Mp, Cp).txt([hi + 9, h + 5], a, { it: true }).txt([hi + 9, -h + 5], b, { it: true }).txt([lo + 6, h + 11], X, { it: true }).txt([hi - 6, h + 11], Y, { it: true });
    g.keep(X, [lo, h]).keep(Y, [hi, h]).arc(Bp, 0, al, 13, al + "°", {}).arc(Cp, 180 - be, 180, 13, be + "°", { k: 2 }).arc(Mp, 180 + al, 360 - be, 12, "?", { fill: false });
    g.pt(Mn, Mp, [], 12, 90).pt(B, Bp, [], 12, 250).pt(C, Cp, [], 12, 290);
    const av = 180 - al - be;
    return { t: "mc", q: `Cho ${MP(a, b)}, điểm ${M(Mn)} thuộc ${M(a)}; ${M(B)}, ${M(C)} thuộc ${M(b)}; ${M(X)}, ${M(Y)} là hai điểm thuộc ${M(a)} ở hai phía của ${M(Mn)} (hình vẽ). Biết ${WV(Mn + B + C, al)}, ${WV(Mn + C + B, be)}. Số đo ${M(W(B + Mn + C))} là`, a: ODG(av), d: ds3(av, [al + be, 180 - al, 180 - be, Math.abs(al - be) || 15]), fig: g.svg(),
      gy: `Ba góc ${M(W(X + Mn + B))}, ${M(W(B + Mn + C))}, ${M(W(C + Mn + Y))} ghép thành góc bẹt.`, c: { P: g.PT, M: Mn, B, C, X, Y, al, be },
      lg: LG(`Chuyển hai góc ở ${M(B)}, ${M(C)} lên đỉnh ${M(Mn)} bằng góc so le trong, rồi dùng góc bẹt ${M(W(X + Mn + Y))}.`, [sSL(Mn + B + C, X + Mn + B, al, a, b), sSL(Mn + C + B, C + Mn + Y, be, a, b),
        S(`${M(W(B + Mn + C) + " = 180^\\circ - " + dg(al) + " - " + dg(be) + " = " + dg(av))}.`, `Hai tia đối nhau ${M(Mn + X)}, ${M(Mn + Y)} tạo góc bẹt; các góc liên tiếp có tổng ${DG(180)}.`, `${M(W(X + Mn + B) + " + " + W(B + Mn + C) + " + " + W(C + Mn + Y) + " = 180^\\circ")}.`, [`${M(dg(al) + " + " + W(B + Mn + C) + " + " + dg(be) + " = 180^\\circ")}.`, `${M(W(B + Mn + C) + " = " + dg(av))}.`])], `Chọn ${DG(av)}.`) };
  });
  // 100 hai cặp đường thẳng song song – biểu thức chứa x
  add(8, B10, "Tìm x trong hình có hai cặp đường thẳng song song", SGK + B10, r => {
    const [a, b, c, d] = P(r, [["a", "b", "c", "d"], ["m", "n", "p", "q"]]), [E, F, G, Hn] = P(r, [["A", "B", "C", "D"], ["M", "N", "P", "Q"]]), phi = PH(r, 9, 27), i = R(r, 1, 4), j = R(r, 1, 4), X = R(r, 5, 25), h = 40;
    const v = angA(phi, i), vj = angA(phi, j), k2 = R(r, 1, 3), k1 = k2 + ((i - j) % 2 ? R(r, 0, 2) : R(r, 1, 2)), c1 = v - k1 * X, c2 = vj - k2 * X;
    const L = h / Math.sin(rad(phi)), P1 = [0, h], P4 = pol(P1, phi + 180, 2 * L), dxx = R(r, 95, 120), P2 = [dxx, h], P3 = [P4[0] + dxx, -h], g = FG(), lo = Math.min(P4[0], 0) - 45, hi = Math.max(P3[0], dxx) + 45;
    g.seg([lo, h], [hi, h]).seg([lo, -h], [hi, -h]).line(P1, phi, 2 * L + 25, 25).line(P2, phi, 2 * L + 25, 25).txt([hi + 9, h + 5], a, { it: true }).txt([hi + 9, -h + 5], b, { it: true }).txt(pol(P1, phi, 34), c, { it: true }).txt(pol(P2, phi, 34), d, { it: true });
    const S1 = SEC4(0, phi); g.arc(P1, ...S1[i - 1], 12, "(" + ex(k1, c1) + ")°", {}); g.arc(P3, ...S1[j - 1], 12, "(" + ex(k2, c2) + ")°", { k: 2 });
    [[E, P1], [F, P2], [G, P3], [Hn, P4]].forEach(([nm, p]) => g.vlab(nm, p, S1, [1, 1, 1, 1])); [P1, P3].forEach(p => [1, 2, 3, 4].forEach(k => g.num(p, ...S1[k - 1], String(k), 21)));
    [[E, P1], [G, P3]].forEach(([nm, p]) => g.keep(nm + "r", [p[0] + 30, p[1]]).keep(nm + "l", [p[0] - 30, p[1]]).keep(nm + "u", pol(p, phi, 24)).keep(nm + "d", pol(p, phi + 180, 24)));
    const same = (i - j) % 2 === 0, eq = same ? ex(k1, c1) + " = " + ex(k2, c2) : "(" + ex(k1, c1) + ") + (" + ex(k2, c2) + ") = 180";
    if (same && c1 === c2) return null;
    return { t: "num", q: `Cho ${MP(a, b)}, ${MP(c, d)}; ${M(c)} cắt ${M(a)}, ${M(b)} tại ${M(E)}, ${M(Hn)}; ${M(d)} cắt ${M(a)}, ${M(b)} tại ${M(F)}, ${M(G)} (hình vẽ). Biết ${M(W(sub(E, i)) + " = (" + ex(k1, c1) + ")^\\circ")}, ${M(W(sub(G, j)) + " = (" + ex(k2, c2) + ")^\\circ")}. Tìm ${M("x")}.`, a: X, fig: g.svg(),
      gy: `So sánh ${M(W(sub(E, i)))} với ${M(W(sub(G, i)))} (hai lần đồng vị), rồi xem ${M(W(sub(G, j)))} bằng hay bù với nó.`, c: { P: g.PT, E, G, i, j, k1, c1, k2, c2 },
      lg: LG(`Dùng hai lần góc đồng vị để có ${M(W(sub(G, i)) + " = " + W(sub(E, i)))}, rồi so sánh với ${M(W(sub(G, j)))}.`, [
        S(`${M(W(sub(G, i)) + " = " + W(sub(Hn, i)) + " = " + W(sub(E, i)))}.`, DV_CT, `Lần 1: ${MP(a, b)}, cát tuyến ${M(c)}; lần 2: ${MP(c, d)}, cát tuyến ${M(b)}.`, [`${M(W(sub(Hn, i)) + " = " + W(sub(E, i)))} (đồng vị).`, `${M(W(sub(G, i)) + " = " + W(sub(Hn, i)))} (đồng vị).`]),
        S(same ? `${M(W(sub(G, j)) + " = " + W(sub(G, i)))}${i === j ? "" : " (đối đỉnh)"}, nên ${M(W(sub(G, j)) + " = " + W(sub(E, i)))}.` : `${M(W(sub(G, j)) + " + " + W(sub(G, i)) + " = 180^\\circ")} (kề bù), nên ${M(W(sub(G, j)) + " + " + W(sub(E, i)) + " = 180^\\circ")}.`, same ? DD_CT : KB_CT, `So sánh vị trí góc số ${j} và góc số ${i} tại ${M(G)}.`, [same ? `Hai góc bằng nhau.` : `Hai góc kề bù.`]),
        S(`${M(eq)}, ${M("x = " + X)}.`, `Giải đẳng thức bậc nhất.`, `Chuyển vế, thu gọn.`, [`${M(eq)}.`, `${M("x = " + X)}.`], `Kiểm tra lại: ${M(W(sub(E, i)) + " = " + dg(v))}, ${M(W(sub(G, j)) + " = " + dg(vj))}.`)], `${M("x = " + X)}.`) };
  });
  /* ======================= CẢNH GIỚI 9 – VẬN DỤNG ======================= */
  // đường gấp khúc giữa hai đường thẳng song song nằm ngang (a trên, b dưới); dirs: hướng các đoạn (đi xuống)
  const POLY = (r, segs, nmP, a, b) => { const h = 70, pts = [[0, h]]; let used = 0; segs.forEach((d, k) => { const last = pts[pts.length - 1]; const dy = k === segs.length - 1 ? last[1] + h : 28 / Math.max(0.35, Math.abs(Math.sin(rad(d)))) * Math.abs(Math.sin(rad(d))) ;
      const L = k === segs.length - 1 ? (last[1] + h) / -Math.sin(rad(d)) : 28 / -Math.sin(rad(d)); pts.push(pol(last, d, L)); used += dy; });
    const lo = Math.min(...pts.map(p => p[0])) - 45, hi = Math.max(...pts.map(p => p[0])) + 45, g = FG(); g.seg([lo, h], [hi, h]).seg([lo, -h], [hi, -h]).txt([hi + 9, h + 5], a, { it: true }).txt([hi + 9, -h + 5], b, { it: true });
    g.keep("a-", [lo, h]).keep("a+", [hi, h]).keep("b-", [lo, -h]).keep("b+", [hi, -h]); for (let k = 0; k + 1 < pts.length; k++) g.seg(pts[k], pts[k + 1]);
    pts.forEach((p, k) => g.pt(nmP[k], p, [k ? segs[k - 1] + 180 : 0, k < segs.length ? segs[k] : 0, 0, 180], 12)); g.pts = pts; g.lo = lo; g.hi = hi; return g; };
  // 101 đường gấp khúc ba lần gãy
  add(9, B10, "Đường gấp khúc ba lần gãy giữa hai đường thẳng song song", SGK + B10, r => {
    const [a, b] = P(r, [["a", "b"], ["m", "n"]]), nmP = P(r, [["A", "C", "D", "E", "B"], ["M", "P", "Q", "R", "N"]]), al = [0, 0, 0, 0].map(() => 5 * R(r, 5, 11)), [Mn, Kn] = P(r, [["x", "y"], ["u", "v"]]);
    const segs = [-al[0], 180 + al[1], -al[2], 180 + al[3]], g = POLY(r, segs, nmP, a, b), p = g.pts, th = [al[0] + al[1], al[1] + al[2], al[2] + al[3]];
    g.pt(Mn, [g.hi - 15, 70], [0, 180], 11, 90).pt(Kn, [g.hi - 15, -70], [0, 180], 11, 270);
    g.arc(p[0], -al[0], 0, 13, al[0] + "°", {}); g.arc(p[1], 180 - al[0], 180 + al[1], 12, th[0] + "°", { fill: false }); g.arc(p[2], -al[2], al[1], 12, th[1] + "°", { fill: false }); g.arc(p[3], 180 - al[2], 180 + al[3], 12, th[2] + "°", { fill: false }); g.arc(p[4], 0, al[3], 13, "?", { k: 2 });
    const [A, C, D, E, B] = nmP, g1 = A + C + D, g2 = C + D + E, g3 = D + E + B, gA = Mn + A + C, gB = Kn + B + E;
    return { t: "num", q: `Cho ${MP(a, b)} và đường gấp khúc ${M(A + C + D + E + B)} như hình vẽ (${M(A)}, ${M(Mn)} thuộc ${M(a)}; ${M(B)}, ${M(Kn)} thuộc ${M(b)}). Biết ${WV(gA, al[0])}, ${WV(g1, th[0])}, ${WV(g2, th[1])}, ${WV(g3, th[2])}. Tính ${M(W(gB))} (đơn vị: độ).`, a: al[3], fig: g.svg(),
      gy: `Qua mỗi điểm gãy kẻ đường thẳng song song với ${M(a)}; góc tại mỗi điểm gãy tách thành hai góc so le trong.`, c: { P: g.PT, nmP, Mn, Kn, al },
      lg: LG(`Qua ${M(C)}, ${M(D)}, ${M(E)} kẻ các đường thẳng song song với ${M(a)} (cũng song song với ${M(b)}). Gọi ${M("x_1, x_2, x_3, x_4")} lần lượt là góc giữa các đoạn ${M(A + C)}, ${M(C + D)}, ${M(D + E)}, ${M(E + B)} với các đường thẳng song song đó.`, [
        S(`${M("x_1 = " + dg(al[0]))}, ${M(W(g1) + " = x_1 + x_2")} nên ${M("x_2 = " + dg(th[0] - al[0]))}.`, `${SL_CT} Tia nằm giữa thì cộng góc.`, `Tại ${M(C)}: đường thẳng song song tách ${M(W(g1))} thành hai góc so le trong với các góc ở đoạn ${M(A + C)} và ${M(C + D)}.`, [`${M("x_1 = " + W(gA) + " = " + dg(al[0]))} (so le trong).`, `${M("x_2 = " + dg(th[0]) + " - " + dg(al[0]) + " = " + dg(al[1]))}.`]),
        S(`${M(W(g2) + " = x_2 + x_3")} nên ${M("x_3 = " + dg(th[1]) + " - " + dg(al[1]) + " = " + dg(al[2]))}.`, `Tương tự tại ${M(D)} (so le trong + cộng góc).`, `Đoạn ${M(C + D)} tạo với hai đường thẳng song song qua ${M(C)}, ${M(D)} hai góc so le trong bằng nhau (${M("x_2")}).`, [`${M("x_3 = " + dg(al[2]))}.`]),
        S(`${M(W(g3) + " = x_3 + x_4")} nên ${M("x_4 = " + dg(th[2]) + " - " + dg(al[2]) + " = " + dg(al[3]))}, và ${M(W(gB) + " = x_4")}.`, `Tương tự tại ${M(E)}; ${M(W(gB))} so le trong với ${M("x_4")}.`, `Đoạn ${M(E + B)} cắt đường thẳng qua ${M(E)} và ${M(b)}.`, [`${M("x_4 = " + dg(al[3]))}.`, `${M(W(gB) + " = " + dg(al[3]))}.`], `Mẹo nhớ: tổng các góc "mở sang trái" bằng tổng các góc "mở sang phải".`)], `${M(W(gB) + " = " + dg(al[3]))}.`) };
  });
  // 102 góc gãy và tia phân giác
  add(9, B10, "Tia phân giác của góc gãy giữa hai đường thẳng song song", SGK + B10, r => {
    const n = P(r, ZN), al = 5 * R(r, 4, 15), be = al + 10 * R(r, 1, 6), sw = P(r, [0, 1]);
    if (be > 80) return null;
    const A1 = sw ? be : al, B1 = sw ? al : be, g = ZIG({ al: A1, be: B1, n }), O = g.O, bis = 180 + (B1 - A1) / 2;
    g.ray(O, 180, 46, { dash: true }).keep("t", pol(O, 180, 46)).txt(pol(O, 180, 54), "t", { it: true }); g.ray(O, bis, 58).keep("k", pol(O, bis, 58)).txt(pol(O, bis, 66), "k", { it: true });
    g.arc(g.A, -A1, 0, 13, A1 + "°", {}); g.arc(g.B, 0, B1, 13, B1 + "°", { k: 2 }); g.arc(O, Math.min(180, bis), Math.max(180, bis), 22, "?", { fill: false });
    const [A, B, Oo, Mn, Nn] = [n.A, n.B, n.O, n.M, n.N], m = (A1 + B1) / 2, av = Math.abs(B1 - A1) / 2;
    return { t: "num", q: `Cho ${MP(n.a, n.b)}, ${WV(Mn + A + Oo, A1)}, ${WV(Nn + B + Oo, B1)} (hình vẽ). Tia ${M(Oo + "k")} là tia phân giác của ${M(W(A + Oo + B))}, tia ${M(Oo + "t")} song song với ${M(n.a)} và nằm trong ${M(W(A + Oo + B))}. Tính ${M(W("t" + Oo + "k"))} (đơn vị: độ).`, a: av, fig: g.svg(),
      gy: `Tính ${M(W(A + Oo + B))}, ${M(W(A + Oo + "k"))} và ${M(W(A + Oo + "t"))}.`, c: { P: g.PT, n, A1, B1 },
      lg: LG(`${M(W(A + Oo + "t") + " = " + dg(A1))} (so le trong), ${M(W(A + Oo + B) + " = " + dg(A1 + B1))}; so sánh nửa góc với ${M(W(A + Oo + "t"))}.`, [
        sSL(Mn + A + Oo, A + Oo + "t", A1, Oo + "t", n.a), S(`${M(W(A + Oo + B) + " = " + dg(A1) + " + " + dg(B1) + " = " + dg(A1 + B1))}.`, `${SL_CT} Cộng góc.`, `${M(W("t" + Oo + B) + " = " + W(Nn + B + Oo) + " = " + dg(B1))} (so le trong, ${M(Oo + "t \\mathbin{//} " + n.b)}).`, [`${M(W(A + Oo + B) + " = " + W(A + Oo + "t") + " + " + W("t" + Oo + B))}.`]),
        sPGh(Oo + "k", A + Oo + B, A + Oo + "k", A1 + B1), A1 < m ? sDiff("t" + Oo + "k", A + Oo + "k", A + Oo + "t", m, A1, Oo + "t") : sDiff("k" + Oo + "t", A + Oo + "t", A + Oo + "k", A1, m, Oo + "k")], `${M(W("t" + Oo + "k") + " = " + dg(av))}.`) };
  });
  // 103 tia sáng phản xạ giữa hai gương song song
  add(9, B10, "Tia sáng phản xạ giữa hai gương phẳng song song", SGK + B10, r => {
    const al = R(r, 25, 80), h = 45, ask = P(r, [0, 1]), [S0, A, B, C] = P(r, [["S", "A", "B", "C"], ["S", "I", "K", "J"], ["M", "A", "B", "C"], ["S", "M", "N", "P"]]);
    const Ap = [0, h], Sp = pol(Ap, 180 + al, 2 * h / Math.sin(rad(al)) * 0.55), Bp = pol(Ap, -al, 2 * h / Math.sin(rad(al))), Cp = pol(Bp, al, 2 * h / Math.sin(rad(al)));
    const lo = Math.min(Sp[0], Ap[0]) - 30, hi = Cp[0] + 30, g = FG(); g.seg([lo, h], [hi, h], { w: 2.4 }).seg([lo, -h], [hi, -h], { w: 2.4 }).txt([hi + 12, h + 5], "a", { it: true }).txt([hi + 12, -h + 5], "b", { it: true });
    g.seg(Sp, Ap).seg(Ap, Bp).seg(Bp, Cp).keep("a-", [lo, h]).keep("a+", [hi, h]).keep("b-", [lo, -h]).keep("b+", [hi, -h]);
    g.arc(Ap, 180, 180 + al, 12, al + "°", {}); g.arc(Ap, -al, 0, 12, "", {}); if (ask) g.arc(Bp, al, 180 - al, 12, "?", { fill: false }); else g.arc(Ap, 180 + al, 360 - al, 18, "?", { fill: false });
    g.pt(S0, Sp, [], 11, 270).pt(A, Ap, [], 12, 90).pt(B, Bp, [], 12, 270).pt(C, Cp, [], 12, 90);
    const as = ask ? A + B + C : S0 + A + B;
    return { t: "num", q: `Hai gương phẳng đặt song song, mặt gương là hai đường thẳng ${MP("a", "b")}. Tia sáng ${M(S0 + A)} chiếu tới gương ${M("a")} tại ${M(A)}, phản xạ tới gương ${M("b")} tại ${M(B)} rồi phản xạ theo tia ${M(B + C)} (hình vẽ). Biết tia tới và tia phản xạ tạo với mặt gương hai góc bằng nhau và tia ${M(S0 + A)} tạo với gương ${M("a")} góc ${DG(al)}. Tính ${M(W(as))} (đơn vị: độ).`, a: 180 - 2 * al, fig: g.svg(),
      gy: `Mỗi lần phản xạ, hai tia tạo với gương hai góc bằng nhau; dùng góc so le trong để chuyển từ gương ${M("a")} sang gương ${M("b")}.`, c: { P: g.PT, S: S0, A, B, C, al, as: [...as] },
      lg: LG(`Tại mỗi điểm tới, hai góc tạo với gương bằng nhau; ba góc liên tiếp tại một điểm trên gương tạo thành góc bẹt.`, [
        S(`Tại ${M(A)}: tia ${M(A + B)} tạo với gương ${M("a")} góc ${DG(al)}.`, `Tia tới và tia phản xạ tạo với mặt gương hai góc bằng nhau (giả thiết).`, `Tia tới ${M(S0 + A)} tạo với gương góc ${DG(al)}.`, [`Góc giữa ${M(A + B)} và gương ${M("a")} bằng ${DG(al)}.`]),
        S(`Tại ${M(B)}: góc giữa ${M(B + A)} và gương ${M("b")} bằng ${DG(al)}; góc giữa ${M(B + C)} và gương ${M("b")} cũng bằng ${DG(al)}.`, `${SL_CT} Định luật phản xạ (giả thiết).`, `${MP("a", "b")}, cát tuyến ${M(A + B)}: cặp góc so le trong.`, [`Góc so le trong: ${DG(al)}.`, `Phản xạ tại ${M(B)}: góc giữa ${M(B + C)} và ${M("b")} bằng ${DG(al)}.`]),
        S(`${M(W(as) + " = 180^\\circ - " + dg(al) + " - " + dg(al) + " = " + dg(180 - 2 * al))}.`, `Ba góc liên tiếp có cạnh nằm trên đường thẳng (góc bẹt) có tổng ${DG(180)}.`, `Tại ${M(ask ? B : A)}: hai góc ${DG(al)} hai bên và góc cần tìm ở giữa.`, [`${M(dg(al) + " + " + W(as) + " + " + dg(al) + " = 180^\\circ")}.`, `${M(W(as) + " = " + dg(180 - 2 * al))}.`])], `${M(W(as) + " = " + dg(180 - 2 * al))}.`) };
  });
  // 104 a // b: tổng ba góc, tìm góc
  add(9, B10, "Tổng ba góc tạo bởi cát tuyến với hai đường thẳng song song", SGK + B10, r => {
    const [a, b, c] = P(r, LNS), [A, B] = P(r, NMS), phi = PH(r), tri = SH(r, [["A", 1], ["A", 2], ["A", 3], ["A", 4], ["B", 1], ["B", 2], ["B", 3], ["B", 4]]).slice(0, 3), k = R(r, 1, 4);
    const p = tri.filter(t => t[1] % 2).length, qn = 3 - p; if (p === qn || p === 0 && false) return null;
    const val = t => t[1] % 2 ? phi : 180 - phi, Sm = tri.reduce((s, t) => s + val(t), 0), nm = t => sub(t[0] === "A" ? A : B, t[1]);
    const g = TR({ phi, n: { a, b, c, A, B }, mk: tri.map(t => [t[0], t[1], "", {}]) });
    const expr = tri.map(t => t[1] % 2 ? "x" : "(180^\\circ - x)").join(" + ");
    return { t: "num", q: `Cho hình vẽ, ${MP(a, b)} và ${M(tri.map(t => W(nm(t))).join(" + ") + " = " + dg(Sm))}. Tính ${M(W(sub(B, k)))} (đơn vị: độ).`, a: angB(phi, k), fig: g.svg(),
      gy: `Mỗi góc trong 8 góc hoặc bằng ${M(W(sub(A, 1)))}, hoặc bù với ${M(W(sub(A, 1)))}.`, c: { P: g.PT, A, B, tri, k, S: Sm },
      lg: LG(`Đặt ${M(W(sub(A, 1)) + " = x")}. Nhờ đối đỉnh, kề bù và đồng vị, các góc số lẻ bằng ${M("x")}, các góc số chẵn bằng ${M("180^\\circ - x")}.`, [
        S(`Các góc số lẻ bằng ${M("x")}, số chẵn bằng ${M("180^\\circ - x")}.`, `${DD_CT} ${KB_CT} ${DV_CT}`, `${M(W(sub(A, 3)) + " = " + W(sub(A, 1)))} (đối đỉnh), ${M(W(sub(A, 2)) + " = 180^\\circ - x")} (kề bù); tại ${M(B)} các góc bằng góc đồng vị tại ${M(A)}.`, [`${M(W(sub(A, 1)) + " = " + W(sub(A, 3)) + " = " + W(sub(B, 1)) + " = " + W(sub(B, 3)) + " = x")}.`, `Bốn góc còn lại bằng ${M("180^\\circ - x")}.`]),
        S(`${M(expr + " = " + dg(Sm))}, nên ${M("x = " + dg(phi))}.`, `Giải đẳng thức bậc nhất.`, `Thay vào tổng đã cho.`, [`${M((p - qn === 1 ? "" : p - qn === -1 ? "-" : (p - qn)) + "x + " + (180 * qn) + "^\\circ = " + dg(Sm))}.`, `${M("x = " + dg(phi))}.`]),
        S(`${M(W(sub(B, k)) + " = " + dg(angB(phi, k)))}.`, `Góc số ${k} là góc số ${k % 2 ? "lẻ" : "chẵn"}.`, `Thay ${M("x")}.`, [`${M(W(sub(B, k)) + " = " + (k % 2 ? "x" : "180^\\circ - x") + " = " + dg(angB(phi, k)))}.`])], `${M(W(sub(B, k)) + " = " + dg(angB(phi, k)))}.`) };
  });
  // 105 sắp xếp chứng minh: tia đối của tia phân giác là tia phân giác của góc đối đỉnh
  add(9, B11, "Chứng minh tia đối của tia phân giác là tia phân giác của góc đối đỉnh", SGK + B11, r => {
    const O = P(r, VTX), [x, y, t] = P(r, [["x", "y", "t"], ["a", "b", "m"], ["u", "v", "z"]]), s1 = 2 * R(r, 20, 70), th = R(r, -15, 10);
    const g = STAR({ v: O, rays: [[x, th], [y, th + s1], [x + "'", th + 180], [y + "'", th + s1 + 180], [t, th + s1 / 2, 52], [t + "'", th + s1 / 2 + 180, 52]], arcs: [[x, t, "", {}], [t, y, "", {}], [x + "'", t + "'", "", { k: 2 }], [t + "'", y + "'", "", { k: 2 }]] });
    const X = W(x + O + t), Y = W(t + O + y), X2 = W(x + "'" + O + t + "'"), Y2 = W(t + "'" + O + y + "'");
    const it = [`Vì ${M(O + t)} là tia phân giác của ${M(W(x + O + y))} nên ${M(X + " = " + Y)}.`, `${M(X2 + " = " + X)} và ${M(Y2 + " = " + Y)} (các cặp góc đối đỉnh).`, `Kết hợp hai điều trên suy ra ${M(X2 + " = " + Y2)}.`, `Tia ${M(O + t + "'")} nằm giữa ${M(O + x + "'")}, ${M(O + y + "'")} nên là tia phân giác của ${M(W(x + "'" + O + y + "'"))}.`];
    return { t: "order", q: `Hai đường thẳng ${M(x + x + "'")}, ${M(y + y + "'")} cắt nhau tại ${M(O)}, ${WV(x + O + y, s1)}; ${M(O + t)} là tia phân giác của ${M(W(x + O + y))}, ${M(O + t + "'")} là tia đối của tia ${M(O + t)} (hình vẽ). Sắp xếp các bước chứng minh ${M(O + t + "'")} là tia phân giác của ${M(W(x + "'" + O + y + "'"))}.`, items: it, fig: g.svg(),
      gy: `Dùng hai cặp góc đối đỉnh.`, c: { kind: "pg_dd" },
      lg: LG(`Hai góc tạo bởi ${M(O + t + "'")} lần lượt đối đỉnh với hai góc bằng nhau tạo bởi ${M(O + t)}.`, [S(`${M(X + " = " + Y)}.`, PG_CT, `Giả thiết.`, [`Bước 1.`]), S(`${M(X2 + " = " + X)}, ${M(Y2 + " = " + Y)}.`, DD_CT, `${M(O + x + "'")}, ${M(O + t + "'")} là tia đối của ${M(O + x)}, ${M(O + t)}.`, [`Bước 2.`]),
        S(`${M(X2 + " = " + Y2)}.`, `Bắc cầu.`, `Từ bước 1 và 2.`, [`Bước 3.`]), S(`Kết luận.`, PG_CT, `Tia nằm giữa, tạo hai góc bằng nhau.`, [`Bước 4.`])], `Tia phân giác → đối đỉnh → bắc cầu → kết luận.`) };
  });
  // 106 kéo thả số đo: tính góc gãy
  add(9, B10, "Kéo thả số đo trong lời giải góc gãy", SGK + B10, r => {
    const n = P(r, ZN), al = 5 * R(r, 5, 15), be = 5 * R(r, 5, 15);
    if (al === be) return null;
    const g = ZIG({ al, be, n }); g.ray(g.O, 180, 44, { dash: true }).keep("t", pol(g.O, 180, 44)).txt(pol(g.O, 180, 52), "t", { it: true }); g.arc(g.A, -al, 0, 13, al + "°", {}); g.arc(g.B, 0, be, 13, be + "°", { k: 2 });
    const [A, B, O, Mn, Nn] = [n.A, n.B, n.O, n.M, n.N], sl = [al, be, al + be].map(v => M(dg(v))), ex2 = [...new Set([180 - al, 180 - be, Math.abs(al - be), 360 - al - be].map(v => M(dg(v))))].filter(v => !sl.includes(v)).slice(0, 3);
    return { t: "fill", q: `Cho ${MP(n.a, n.b)}, ${WV(Mn + A + O, al)}, ${WV(Nn + B + O, be)}, tia ${M(O + "t \\mathbin{//} " + n.a)} nằm trong ${M(W(A + O + B))} (hình vẽ). Điền số đo: ${M(W(A + O + "t"))} = [[1]]; ${M(W("t" + O + B))} = [[2]]; ${M(W(A + O + B))} = [[3]].`, slots: sl, extra: ex2, fig: g.svg(),
      gy: `Hai góc so le trong bằng nhau; cộng góc.`, c: { P: g.PT, n, al, be },
      lg: LG(`Tia ${M(O + "t")} song song với cả ${M(n.a)}, ${M(n.b)}.`, [sSL(Mn + A + O, A + O + "t", al, O + "t", n.a), sSL(Nn + B + O, "t" + O + B, be, O + "t", n.b), sSum(A + O + B, A + O + "t", "t" + O + B, al, be, O + "t")], `Ô 1: ${DG(al)}; ô 2: ${DG(be)}; ô 3: ${DG(al + be)}.`) };
  });
  // 107 hai góc kề nhau và hai tia phân giác
  add(9, B8, "Góc tạo bởi tia phân giác của hai góc kề nhau", SGK + B8, r => {
    const O = P(r, VTX), [x, y, z, m, n] = P(r, [["x", "y", "z", "m", "n"], ["a", "b", "c", "m", "n"], ["x", "y", "t", "u", "v"]]), al = 10 * R(r, 4, 9), be = 10 * R(r, 4, 9), th = R(r, -10, 10);
    if (al + be > 160) return null;
    const mn = (al + be) / 2, g = STAR({ v: O, rays: [[x, th], [y, th + al], [z, th + al + be], [m, th + al / 2, 52], [n, th + al + be / 2, 52]], arcs: [[x, m, "", {}], [m, y, "", {}], [y, n, "", { k: 2 }], [n, z, "", { k: 2 }], [x, y, al + "°", { r: 36, fill: false }], [y, z, "?", { r: 44, fill: false }]] });
    return { t: "num", q: `Cho hai góc kề nhau ${M(W(x + O + y))} và ${M(W(y + O + z))} (tổng nhỏ hơn ${DG(180)}), ${WV(x + O + y, al)}. Gọi ${M(O + m)}, ${M(O + n)} lần lượt là tia phân giác của ${M(W(x + O + y))} và ${M(W(y + O + z))}. Biết ${WV(m + O + n, mn)}. Tính ${M(W(y + O + z))} (đơn vị: độ).`, a: be, fig: g.svg(),
      gy: `${M(W(m + O + n) + " = " + W(m + O + y) + " + " + W(y + O + n))}.`, c: { P: g.PT, O, x, y, z, m, n, al, mn },
      lg: LG(`${M(W(m + O + n))} gồm nửa ${M(W(x + O + y))} và nửa ${M(W(y + O + z))}.`, [sPGh(O + m, x + O + y, m + O + y, al), sDiff(y + O + n, m + O + n, m + O + y, mn, al / 2, O + y), sPGd(O + n, y + O + z, y + O + n, mn - al / 2)], `${M(W(y + O + z) + " = " + dg(be))}.`) };
  });
  // 108 tia phân giác và tia nằm giữa: tính góc lớn
  add(9, B8, "Tia nằm giữa cạnh và tia phân giác", SGK + B8, r => {
    const O = P(r, VTX), [x, y, t, z] = P(r, [["x", "y", "t", "z"], ["a", "b", "m", "n"], ["x", "y", "u", "v"]]), p = 5 * R(r, 3, 10), qq = 5 * R(r, 2, 8), th = R(r, -10, 10), w = 2 * (p + qq);
    if (w > 160) return null;
    const g = STAR({ v: O, rays: [[x, th], [y, th + w], [t, th + w / 2], [z, th + p, 62]], arcs: [[x, z, p + "°", {}], [z, t, qq + "°", { k: 2 }], [z, y, "?", { r: 40, fill: false }]] });
    return { t: "num", q: `Tia ${M(O + t)} là tia phân giác của ${M(W(x + O + y))}. Tia ${M(O + z)} nằm giữa hai tia ${M(O + x)}, ${M(O + t)} sao cho ${WV(x + O + z, p)}, ${WV(z + O + t, qq)} (hình vẽ). Tính ${M(W(z + O + y))} (đơn vị: độ).`, a: p + 2 * qq, fig: g.svg(),
      gy: `${M(W(t + O + y) + " = " + W(x + O + t) + " = " + W(x + O + z) + " + " + W(z + O + t))}.`, c: { P: g.PT, O, x, y, z, t, p, qq },
      lg: LG(`Tính ${M(W(x + O + t))}, suy ra ${M(W(t + O + y))}, rồi ${M(W(z + O + y) + " = " + W(z + O + t) + " + " + W(t + O + y))}.`, [sSum(x + O + t, x + O + z, z + O + t, p, qq, O + z),
        S(`${M(W(t + O + y) + " = " + W(x + O + t) + " = " + dg(p + qq))}.`, PG_CT, `${M(O + t)} là tia phân giác của ${M(W(x + O + y))}.`, [`${M(W(t + O + y) + " = " + dg(p + qq))}.`]), sSum(z + O + y, z + O + t, t + O + y, qq, p + qq, O + t)], `${M(W(z + O + y) + " = " + dg(p + 2 * qq))}.`) };
  });
  // 109 hai đoạn vuông góc từ một điểm trên a
  add(9, B10, "Góc vuông có đỉnh trên một trong hai đường thẳng song song", SGK + B10, r => {
    const [a, b] = P(r, [["a", "b"], ["m", "n"], ["d", "d'"]]), [Mn, B, C, X, Y] = P(r, [["M", "B", "C", "x", "y"], ["A", "E", "F", "x", "y"], ["O", "P", "Q", "u", "v"]]), al = R(r, 22, 68), h = 45;
    const be = 90 - al, Bp = [0, -h], Mp = pol(Bp, al, 2 * h / Math.sin(rad(al))), Cp = [Mp[0] + 2 * h / Math.tan(rad(be)), -h], lo = -40, hi = Cp[0] + 40, g = FG();
    g.seg([lo, h], [hi, h]).seg([lo, -h], [hi, -h]).seg(Bp, Mp).seg(Mp, Cp).txt([hi + 9, h + 5], a, { it: true }).txt([hi + 9, -h + 5], b, { it: true }).txt([lo + 6, h + 11], X, { it: true }).txt([hi - 6, h + 11], Y, { it: true });
    g.keep(X, [lo, h]).keep(Y, [hi, h]).arc(Bp, 0, al, 13, al + "°", {}).arc(Cp, 180 - be, 180, 13, "?", { k: 2 }).right(Mp, 180 + al);
    g.pt(Mn, Mp, [], 12, 90).pt(B, Bp, [], 12, 250).pt(C, Cp, [], 12, 290);
    return { t: "mc", q: `Cho ${MP(a, b)}, ${M(Mn)} thuộc ${M(a)}; ${M(B)}, ${M(C)} thuộc ${M(b)} sao cho ${M(PER(Mn + B, Mn + C))} (hình vẽ; ${M(X)}, ${M(Y)} thuộc ${M(a)}). Biết ${WV(Mn + B + C, al)}. Số đo ${M(W(Mn + C + B))} là`, a: ODG(be), d: ds3(be, [al, 180 - al, 90 + al, 2 * al]), fig: g.svg(),
      gy: `Ba góc ${M(W(X + Mn + B))}, ${M(W(B + Mn + C))}, ${M(W(C + Mn + Y))} ghép thành góc bẹt.`, c: { P: g.PT, M: Mn, B, C, X, Y, al },
      lg: LG(`Chuyển các góc ở ${M(B)}, ${M(C)} lên đỉnh ${M(Mn)} bằng góc so le trong; dùng góc bẹt.`, [sSL(Mn + B + C, X + Mn + B, al, a, b),
        S(`${M(W(C + Mn + Y) + " = 180^\\circ - " + dg(al) + " - 90^\\circ = " + dg(be))}.`, `Góc bẹt ${M(W(X + Mn + Y))} có số đo ${DG(180)}.`, `${M(W(B + Mn + C) + " = 90^\\circ")}.`, [`${M(W(X + Mn + B) + " + " + W(B + Mn + C) + " + " + W(C + Mn + Y) + " = 180^\\circ")}.`, `${M(W(C + Mn + Y) + " = " + dg(be))}.`]), sSL(C + Mn + Y, Mn + C + B, be, a, b)], `Chọn ${DG(be)}.`) };
  });
  // 110 hình chữ X giữa hai đường thẳng song song
  add(9, B10, "Hai đoạn thẳng cắt nhau giữa hai đường thẳng song song", SGK + B10, r => {
    const [a, b] = P(r, [["a", "b"], ["m", "n"], ["d", "d'"]]), [A, C, D, B, Pn] = P(r, [["A", "C", "D", "B", "I"], ["M", "N", "Q", "P", "O"], ["E", "F", "H", "G", "K"]]), al = 5 * R(r, 6, 14), be = 5 * R(r, 6, 14), h = 45;
    const Ap = [0, h], Pp = pol(Ap, -al, h * 0.95 / Math.sin(rad(al))), Bp = pol(Ap, -al, 2 * h / Math.sin(rad(al))), Dp = pol(Pp, 180 + be, (Pp[1] + h) / Math.sin(rad(be))), Cp = pol(Dp, be, 2 * h / Math.sin(rad(be)));
    const lo = Math.min(Ap[0], Dp[0]) - 40, hi = Math.max(Bp[0], Cp[0]) + 40, g = FG(); g.seg([lo, h], [hi, h]).seg([lo, -h], [hi, -h]).seg(Ap, Bp).seg(Cp, Dp).txt([hi + 9, h + 5], a, { it: true }).txt([hi + 9, -h + 5], b, { it: true });
    g.arc(Ap, -al, 0, 13, al + "°", {}); g.arc(Dp, 0, be, 13, be + "°", { k: 2 }); g.arc(Pp, 180 - al, 180 + be, 12, "?", { fill: false });
    g.pt(A, Ap, [], 12, 120).pt(C, Cp, [], 12, 60).pt(D, Dp, [], 12, 240).pt(B, Bp, [], 12, 300).pt(Pn, Pp, [], 12, 0).keep("a+", [hi, h]).keep("b+", [hi, -h]).keep("a-", [lo, h]).keep("b-", [lo, -h]);
    return { t: "num", q: `Cho ${MP(a, b)}; ${M(A)}, ${M(C)} thuộc ${M(a)}; ${M(D)}, ${M(B)} thuộc ${M(b)}; hai đoạn thẳng ${M(A + B)} và ${M(C + D)} cắt nhau tại ${M(Pn)} (hình vẽ). Biết ${WV(C + A + B, al)}, ${WV(B + D + C, be)}. Tính ${M(W(A + Pn + D))} (đơn vị: độ).`, a: al + be, fig: g.svg(),
      gy: `Qua ${M(Pn)} kẻ tia song song với ${M(a)} nằm trong ${M(W(A + Pn + D))}.`, c: { P: g.PT, A, C, D, B, Pn, al, be },
      lg: LG(`Kẻ tia ${M(Pn + "t")} song song với ${M(a)} (hướng sang trái) nằm trong ${M(W(A + Pn + D))}.`, [sSL(C + A + Pn, A + Pn + "t", al, Pn + "t", a), sSL(B + D + Pn, "t" + Pn + D, be, Pn + "t", b), sSum(A + Pn + D, A + Pn + "t", "t" + Pn + D, al, be, Pn + "t")], `${M(W(A + Pn + D) + " = " + dg(al + be))}.`) };
  });
  // 111 đúng/sai: hai tia phân giác của một cặp góc có song song?
  add(9, B10, "Tia phân giác của hai góc ở vị trí đặc biệt có song song không", SGK + B10, r => {
    const [a, b, c] = P(r, LNS), [A, B] = P(r, NMS), phi = PH(r, 7, 29), kind = P(r, ["đồng vị", "so le trong", "trong cùng phía"]);
    const pr = kind === "đồng vị" ? (() => { const i = R(r, 1, 4); return [i, i]; })() : kind === "so le trong" ? P(r, [[3, 1], [4, 2]]) : P(r, [[4, 1], [3, 2]]), tr = kind !== "trong cùng phía";
    const g = TR({ phi, n: { a, b, c, A, B }, mk: [["A", pr[0], ""], ["B", pr[1], "", { k: 2 }]] }), sA = g.sec("A", pr[0]), sB = g.sec("B", pr[1]), dA = (sA[0] + sA[1]) / 2, dB = (sB[0] + sB[1]) / 2;
    g.ray(g.A, dA, 55, { col: "#d6336c" }).ray(g.B, dB, 55, { col: "#d6336c" }).txt(pol(g.A, dA, 63), "m", { it: true }).txt(pol(g.B, dB, 63), "n", { it: true }).keep("m", pol(g.A, dA, 55)).keep("n", pol(g.B, dB, 55));
    return { t: "tf", q: `Cho ${MP(a, b)}, đường thẳng ${M(c)} cắt ${M(a)}, ${M(b)} tại ${M(A)}, ${M(B)}. Tia ${M(A + "m")} là tia phân giác của ${M(W(sub(A, pr[0])))}, tia ${M(B + "n")} là tia phân giác của ${M(W(sub(B, pr[1])))} (hình vẽ, hai góc này ở vị trí ${kind}). Khẳng định: "Đường thẳng chứa tia ${M(A + "m")} song song với đường thẳng chứa tia ${M(B + "n")}". Đúng hay sai?`, a: tr, fig: g.svg(),
      gy: `So sánh hai nửa góc và xét vị trí của chúng đối với cát tuyến ${M(c)}.`, c: { P: g.PT, A, B, kind },
      lg: LG(`Hai tia phân giác tạo với cát tuyến ${M(c)} các góc bằng một nửa hai góc đã cho.`, [
        S(tr ? `${M(W(sub(A, pr[0])) + " = " + W(sub(B, pr[1])))} (${kind}), nên hai nửa góc bằng nhau.` : `${M(W(sub(A, pr[0])) + " + " + W(sub(B, pr[1])) + " = 180^\\circ")}, nên hai nửa góc có tổng ${DG(90)}.`, tr ? (kind === "đồng vị" ? DV_CT : SL_CT) : `Hai góc trong cùng phía bù nhau (so le trong + kề bù).`, `Áp dụng tính chất hai đường thẳng song song.`, [tr ? `Mỗi nửa góc bằng ${DG(angA(phi, pr[0]) / 2)}.` : `Hai nửa góc: ${DG(angA(phi, pr[0]) / 2)} và ${DG(angB(phi, pr[1]) / 2)}.`]),
        S(tr ? `Hai góc tạo bởi ${M(A + "m")}, ${M(B + "n")} với ${M(c)} bằng nhau và ở vị trí ${kind} nên hai đường thẳng song song.` : `Nếu hai đường thẳng song song thì góc tạo với ${M(c)} phải bằng nhau hoặc bù nhau theo vị trí; ở đây hai góc là trong cùng phía có tổng ${DG(90)} ${M("\\ne 180^\\circ")} nên không song song (thực ra chúng vuông góc).`, DH_CT, `Xét cặp góc tạo bởi hai tia phân giác với cát tuyến ${M(c)}.`, [tr ? `Dấu hiệu nhận biết cho kết luận song song.` : `Hai tia phân giác cắt nhau (vuông góc).`])], tr ? `ĐÚNG.` : `SAI.`) };
  });
  // 112 bài toán thực tế: con đường gấp khúc giữa hai bờ sông
  add(9, B10, "Bài toán thực tế – đường gấp khúc giữa hai bờ song song", SGK + B10, r => {
    const ctx = P(r, [["Hai bờ sông", "Một con đường từ bến", "rẽ tại"], ["Hai hàng rào thẳng song song", "Một lối đi từ cổng", "rẽ tại"], ["Hai mép bàn", "Một sợi dây căng từ chốt", "vòng qua chốt"]]);
    const n = P(r, ZN), al = 5 * R(r, 6, 15), be = 5 * R(r, 6, 15), ask = P(r, [0, 1]), g = ZIG({ al, be, n });
    g.arc(g.A, -al, 0, 13, al + "°", {}); g.arc(g.B, 0, be, 13, ask ? "?" : be + "°", { k: 2 }); g.arc(g.O, 180 - al, 180 + be, 13, ask ? (al + be) + "°" : "?", { fill: false });
    const [A, B, O, Mn, Nn] = [n.A, n.B, n.O, n.M, n.N];
    return { t: "num", q: `${ctx[0]} được coi là hai đường thẳng song song ${M(n.a)}, ${M(n.b)}. ${ctx[1]} ${M(A)} trên ${M(n.a)} đi tới điểm ${M(O)}, ${ctx[2]} ${M(O)} rồi tới ${M(B)} trên ${M(n.b)} (hình vẽ). Biết ${WV(Mn + A + O, al)}, ${ask ? WV(A + O + B, al + be) : WV(Nn + B + O, be)}. Tính ${M(W(ask ? Nn + B + O : A + O + B))} (đơn vị: độ).`, a: ask ? be : al + be, fig: g.svg(),
      gy: `Qua ${M(O)} kẻ đường thẳng song song với hai bờ.`, c: { P: g.PT, n, al, be, ask },
      lg: LG(`Mô hình hoá: hai đường thẳng song song và góc gãy ${M(W(A + O + B))}; kẻ tia ${M(O + "t")} song song với ${M(n.a)}.`, [sSL(Mn + A + O, A + O + "t", al, O + "t", n.a),
        ask ? S(`${M(W("t" + O + B) + " = " + dg(al + be) + " - " + dg(al) + " = " + dg(be))}, mà ${M(W(Nn + B + O) + " = " + W("t" + O + B))} (so le trong).`, `${SL_CT} Cộng góc.`, `${M(O + "t \\mathbin{//} " + n.b)}.`, [`${M(W(Nn + B + O) + " = " + dg(be))}.`])
          : S(`${M(W("t" + O + B) + " = " + W(Nn + B + O) + " = " + dg(be))}, nên ${M(W(A + O + B) + " = " + dg(al + be))}.`, `${SL_CT} Cộng góc.`, `${M(O + "t \\mathbin{//} " + n.b)}.`, [`${M(W(A + O + B) + " = " + dg(al) + " + " + dg(be) + " = " + dg(al + be))}.`])], `${M(W(ask ? Nn + B + O : A + O + B) + " = " + dg(ask ? be : al + be))}.`) };
  });
  // 113 ba đường thẳng song song
  add(9, B10, "Ba đường thẳng song song cùng bị cắt", SGK + B10, r => {
    const [a, b, c, d] = P(r, [["a", "b", "c", "d"], ["m", "n", "p", "t"], ["x", "y", "z", "d"]]), [A, B, C] = P(r, [["A", "B", "C"], ["M", "N", "P"], ["E", "F", "G"]]), phi = PH(r, 8, 28), i = R(r, 1, 4), j = R(r, 1, 4), hg = 40;
    const g = FG(), V = [0, 1, 2].map(k => pol([0, 0], phi + 180, k * hg / Math.sin(rad(phi)))), lo = Math.min(...V.map(p => p[0])) - 60, hi = Math.max(...V.map(p => p[0])) + 60, S1 = SEC4(0, phi), nm = [a, b, c], P3 = [A, B, C];
    V.forEach((p, k) => { g.seg([lo, p[1]], [hi, p[1]]).txt([hi + 9, p[1] + 5], nm[k], { it: true }).keep(nm[k] + "+", [hi, p[1]]).keep(nm[k] + "-", [lo, p[1]]); g.vlab(P3[k], p, S1, [1, 1, 1, 1]); });
    g.line(V[0], phi, 2 * hg / Math.sin(rad(phi)) + 30, 30).txt(pol(V[0], phi, 40), d, { it: true }).keep("d+", pol(V[0], phi, 30)).keep("d-", pol(V[2], phi + 180, 30));
    [V[0], V[2]].forEach(p => [1, 2, 3, 4].forEach(k => g.num(p, ...S1[k - 1], String(k), 21))); g.arc(V[0], ...S1[i - 1], 12, angA(phi, i) + "°", {}); g.arc(V[2], ...S1[j - 1], 12, "?", { k: 2 });
    const v = angA(phi, i), av = angA(phi, j);
    return { t: "num", q: `Cho ${MP(a, b)} và ${MP(b, c)}; đường thẳng ${M(d)} cắt ${M(a)}, ${M(b)}, ${M(c)} lần lượt tại ${M(A)}, ${M(B)}, ${M(C)} (hình vẽ). Biết ${WV(sub(A, i), v)}. Tính ${M(W(sub(C, j)))} (đơn vị: độ).`, a: av, fig: g.svg(),
      gy: `${M(a)} và ${M(c)} cùng song song với ${M(b)} nên ${MP(a, c)}.`, c: { P: g.PT, nm, V: P3, i, j, v },
      lg: LG(`Từ hai giả thiết suy ra ${MP(a, c)}, rồi dùng góc đồng vị giữa ${M(A)} và ${M(C)}.`, [
        S(`${MP(a, c)}.`, `Hai đường thẳng phân biệt cùng song song với đường thẳng thứ ba thì song song với nhau.`, `${M(a)}, ${M(c)} cùng song song với ${M(b)}.`, [`${MP(a, b)}, ${MP(c, b)} nên ${MP(a, c)}.`]), sDV(sub(A, i), sub(C, i), v, a, c), ...(i === j ? [] : [sSame(C, i, j, v)])], `${M(W(sub(C, j)) + " = " + dg(av))}.`) };
  });
  // 114 ba góc liên tiếp trên một đường thẳng theo tỉ lệ và tia phân giác
  add(9, B8, "Ba góc liên tiếp tạo thành góc bẹt và tia phân giác", SGK + B8, r => {
    const O = P(r, VTX), [x, y, z, t, m] = P(r, [["x", "y", "z", "t", "m"], ["a", "b", "c", "d", "m"], ["x", "y", "u", "v", "k"]]), T3 = SH(r, P(r, [[1, 2, 3], [2, 3, 4], [1, 3, 5], [3, 4, 5], [2, 3, 7], [1, 4, 7], [4, 5, 9], [2, 5, 11], [1, 2, 9]]));
    const u = 180 / (T3[0] + T3[1] + T3[2]), [p1, p2, p3] = T3.map(k => k * u);
    if (p2 % 2 && !Number.isInteger(p2 / 2)) return null;
    const g = STAR({ v: O, rays: [[x, 180], [y, 0], [z, 180 - p1], [t, p3], [m, p3 + p2 / 2, 58]], arcs: [[z, x, "", {}], [t, m, "", { k: 2, r: 18 }], [m, z, "", { k: 2, r: 18 }], [y, t, "", { r: 14 }], [m, x, "?", { r: 36, fill: false }]] });
    const av = p1 + p2 / 2;
    if (!Number.isInteger(av * 2)) return null;
    return { t: "num", q: `Trên đường thẳng ${M(x + y)} lấy ${M(O)}; vẽ hai tia ${M(O + z)}, ${M(O + t)} cùng phía với ${M(x + y)} sao cho ${M(W(x + O + z) + " : " + W(z + O + t) + " : " + W(t + O + y) + " = " + T3.join(" : "))}. Tia ${M(O + m)} là tia phân giác của ${M(W(z + O + t))} (hình vẽ). Tính ${M(W(x + O + m))} (đơn vị: độ).`, a: av, fig: g.svg(),
      gy: `Ba góc liên tiếp có tổng ${DG(180)}.`, c: { P: g.PT, O, x, y, z, t, m, T3 },
      lg: LG(`Chia ${DG(180)} theo tỉ lệ để có từng góc, rồi dùng tia phân giác và cộng góc.`, [
        S(`${M(W(x + O + z) + " = " + dg(p1))}, ${M(W(z + O + t) + " = " + dg(p2))}, ${M(W(t + O + y) + " = " + dg(p3))}.`, `Các tia nằm giữa chia góc bẹt thành các góc có tổng ${DG(180)}; tổng – tỉ.`, `Tổng số phần ${T3.join(" + ")} = ${T3[0] + T3[1] + T3[2]}, mỗi phần ${DG(u)}.`, [`${M(W(x + O + z) + " = " + T3[0] + " \\cdot " + fd(u) + " = " + fd(p1))}.`, `${M(W(z + O + t) + " = " + T3[1] + " \\cdot " + fd(u) + " = " + fd(p2))}.`]),
        sPGh(O + m, z + O + t, z + O + m, p2), sSum(x + O + m, x + O + z, z + O + m, p1, p2 / 2, O + z)], `${M(W(x + O + m) + " = " + dg(av))}.`) };
  });
  // 115 tia phân giác của góc ngoài, đường thẳng chứa nó cắt b
  add(9, B10, "Đường thẳng chứa tia phân giác cắt đường thẳng song song", SGK + B10, r => {
    const [a, b, c] = P(r, LNS), [A, B, D] = P(r, [["A", "B", "D"], ["M", "N", "K"], ["E", "F", "H"]]), phi = 2 * R(r, 18, 72), wh = P(r, [1, 2]);
    if (Math.abs(phi - 90) < 10) return null;
    const g = TR({ phi, n: { a, b, c, A, B }, nums: wh === 1 ? ["A1"] : ["A2"] }), sA = g.sec("A", wh), bis = (sA[0] + sA[1]) / 2, Dp = pol(g.A, bis + 180, 80 / Math.sin(rad(bis)));
    g.seg([Math.min(g.lo, Dp[0] - 25), -80], [Math.max(g.hi, Dp[0] + 25), -80]).keep("b-", [Math.min(g.lo, Dp[0] - 25), -80]).keep("b+", [Math.max(g.hi, Dp[0] + 25), -80]).ray(g.A, bis, 45).seg(g.A, Dp).txt(pol(g.A, bis, 53), "m", { it: true }).keep("m", pol(g.A, bis, 45)).pt(D, Dp, [bis, 0, 180], 12, 270);
    g.arc(g.A, sA[0], bis, 13, "", { k: 2 }).arc(g.A, bis, sA[1], 13, "", { k: 2 }); const vA = angA(phi, wh), half = vA / 2;
    const dX = bis % 180, ang0 = dX < 90 ? dX : 180 - dX, side = dX < 90 ? "b+" : "b-"; g.arc(Dp, dX < 90 ? 0 : 180 - ang0, dX < 90 ? ang0 : 180, 12, "?", {});
    return { t: "num", q: `Cho ${MP(a, b)}, đường thẳng ${M(c)} cắt ${M(a)} tại ${M(A)}, cắt ${M(b)} tại ${M(B)}, ${WV(sub(A, wh), vA)}. Tia ${M(A + "m")} là tia phân giác của ${M(W(sub(A, wh)))}; đường thẳng chứa tia ${M(A + "m")} cắt ${M(b)} tại ${M(D)} (hình vẽ). Tính góc nhọn tạo bởi đường thẳng ${M(A + D)} và đường thẳng ${M(b)} (đơn vị: độ).`, a: Math.min(half, 180 - half), fig: g.svg(),
      gy: `Góc tạo bởi ${M(A + D)} với ${M(b)} bằng góc tạo bởi ${M(A + D)} với ${M(a)}.`, c: { P: g.PT, A, D, half, side },
      lg: LG(`Tia phân giác tạo với ${M(a)} góc ${DG(half)}; đường thẳng ${M(A + D)} cắt hai đường thẳng song song nên tạo với ${M(b)} góc bằng thế.`, [
        S(`Tia ${M(A + "m")} tạo với một tia của ${M(a)} góc ${M(dg(vA) + " : 2 = " + dg(half))}.`, PG_CT, `${M(A + "m")} chia đôi ${M(W(sub(A, wh)))}.`, [`Góc ${DG(half)}.`]),
        S(`Tia ${M(A + D)} (tia đối của ${M(A + "m")}) tạo với tia đối kia của ${M(a)} góc ${DG(half)} (đối đỉnh).`, DD_CT, `Kéo dài ${M(A + "m")} qua ${M(A)}.`, [`Góc ${DG(half)}.`]),
        S(`Góc tại ${M(D)} giữa ${M(D + A)} và ${M(b)} bằng ${DG(half)} (so le trong), góc nhọn là ${DG(Math.min(half, 180 - half))}.`, SL_CT, `${MP(a, b)}, cát tuyến ${M(A + D)}.`, [`Góc nhọn tạo bởi ${M(A + D)} và ${M(b)}: ${DG(Math.min(half, 180 - half))}.`])], `${DG(Math.min(half, 180 - half))}.`) };
  });
  // 116 hai tia phân giác của hai góc kề bù: biết hiệu
  add(9, B8, "Hai tia phân giác của hai góc kề bù – biết hiệu", SGK + B8, r => {
    const O = P(r, VTX), [x, y, z, m, n] = P(r, [["x", "y", "z", "m", "n"], ["a", "b", "c", "m", "n"], ["x", "y", "t", "u", "v"]]), Dd = 5 * R(r, 2, 12), w = 90 + Dd, ask = P(r, [0, 1]);
    const dz = 180 - w, g = STAR({ v: O, rays: [[x, 180], [y, 0], [z, dz], [m, (180 + dz) / 2, 56], [n, dz / 2, 56]], arcs: [[z, m, "", {}], [m, x, "", {}], [y, n, "", { k: 2 }], [n, z, "", { k: 2 }]] });
    const as = ask ? z + O + y : x + O + z, av = ask ? 180 - w : w;
    return { t: "num", q: `Cho hai góc kề bù ${M(W(x + O + z))}, ${M(W(z + O + y))}; ${M(O + m)}, ${M(O + n)} lần lượt là tia phân giác của hai góc đó (hình vẽ). Biết ${M(W(m + O + z) + " - " + W(z + O + n) + " = " + dg(Dd))}. Tính ${M(W(as))} (đơn vị: độ).`, a: av, fig: g.svg(),
      gy: `${M(W(m + O + z) + " + " + W(z + O + n) + " = 90^\\circ")}.`, c: { P: g.PT, O, x, y, z, m, n, D: Dd, ask: ask ? [z, y] : [x, z] },
      lg: LG(`Hai nửa góc có tổng ${DG(90)} và hiệu ${DG(Dd)}.`, [
        S(`${M(W(m + O + z) + " + " + W(z + O + n) + " = 90^\\circ")}.`, `${KB_CT} ${PG_CT}`, `Mỗi tia phân giác lấy một nửa góc.`, [`${M(W(m + O + z) + " + " + W(z + O + n) + " = \\dfrac{1}{2} \\cdot 180^\\circ = 90^\\circ")}.`]),
        S(`${M(W(m + O + z) + " = (90^\\circ + " + dg(Dd) + ") : 2 = " + dg(w / 2))}.`, `Tổng – hiệu.`, `Tổng ${DG(90)}, hiệu ${DG(Dd)}.`, [`${M(W(m + O + z) + " = " + dg(w / 2))}.`, `${M(W(z + O + n) + " = " + dg((180 - w) / 2))}.`]),
        S(`${M(W(as) + " = 2 \\cdot " + dg(av / 2) + " = " + dg(av))}.`, PG_CT, `Nhân đôi nửa góc tương ứng.`, [`${M(W(as) + " = " + dg(av))}.`])], `${M(W(as) + " = " + dg(av))}.`) };
  });
  // 117 chọn khẳng định đúng về các góc
  add(9, B10, "Chọn khẳng định đúng về số đo các góc", SGK + B10, r => {
    const [a, b, c] = P(r, LNS), [A, B] = P(r, NMS), phi = PH(r), V = P(r, ["A", "B"]), i = R(r, 1, 4), g = TR({ phi, n: { a, b, c, A, B }, mk: [[V, i, angA(phi, i) + "°"]] });
    const v = angA(phi, i), Vn = V === "A" ? A : B, cl = [[sub(A, 1), sub(B, 2)], [sub(A, 4), sub(B, 1)], [sub(A, 2), sub(B, 3)], [sub(A, 3), sub(B, 4)]];
    const tSum = P(r, [0, 1]), pr = P(r, cl), trueS = tSum ? M(W(pr[0]) + " + " + W(pr[1]) + " = 180^\\circ") : M(W(sub(B, 3)) + " = " + dg(phi));
    const fl = SH(r, [M(W(sub(B, 2)) + " = " + dg(phi)), M(W(sub(A, 1)) + " + " + W(sub(B, 1)) + " = 180^\\circ"), M(W(sub(A, 4)) + " = " + W(sub(B, 1))), M(W(sub(B, 4)) + " = " + dg(phi)), M(W(sub(A, 3)) + " + " + W(sub(B, 3)) + " = 180^\\circ")]).slice(0, 3);
    return { t: "mc", q: `Cho hình vẽ, ${MP(a, b)} và ${WV(sub(Vn, i), v)}. Khẳng định nào sau đây đúng?`, a: trueS, d: fl, fig: g.svg(),
      gy: `Các góc số lẻ bằng ${DG(phi)}, các góc số chẵn bằng ${DG(180 - phi)}.`, c: { P: g.PT, A, B, phi },
      lg: LG(`Tính cả 8 góc: nhờ đối đỉnh, kề bù, đồng vị, các góc số lẻ bằng ${DG(phi)}, số chẵn bằng ${DG(180 - phi)}.`, [
        S(`${M(W(sub(A, 1)) + " = " + W(sub(A, 3)) + " = " + W(sub(B, 1)) + " = " + W(sub(B, 3)) + " = " + dg(phi))}; bốn góc còn lại bằng ${DG(180 - phi)}.`, `${DD_CT} ${KB_CT} ${DV_CT}`, `Từ góc đã biết suy ra các góc còn lại.`, [`Góc số lẻ: ${DG(phi)}.`, `Góc số chẵn: ${DG(180 - phi)}.`]),
        S(`Kiểm tra từng khẳng định: chỉ có ${trueS} đúng.`, `Thay số đo vào mỗi khẳng định.`, `Vì ${M(dg(phi) + " \\ne " + dg(180 - phi))} nên các khẳng định đặt nhầm "số lẻ" với "số chẵn" là sai.`, [`${trueS}: đúng.`, ...fl.map(f => `${f}: sai.`)])], `Chọn ${trueS}.`) };
  });
  // 118 ba đường thẳng đồng quy và tia phân giác
  add(9, B8, "Ba đường thẳng đồng quy và tia phân giác", SGK + B8, r => {
    const O = P(r, VTX), [p, q, s] = P(r, [["a", "b", "c"], ["x", "y", "z"], ["m", "n", "p"]]), b1 = 10 * R(r, 3, 8), b2 = 10 * R(r, 3, 8), th = R(r, -10, 10), ask = P(r, [0, 1]);
    if (b1 + b2 > 150 || b1 === b2) return null;
    const m = (b1 + b2) / 2, g = STAR({ v: O, rays: [[p, th], [q, th + b1], [s, th + b1 + b2], [p + "'", th + 180], [q + "'", th + b1 + 180], [s + "'", th + b1 + b2 + 180], ["t", th + m, 54]], L: 64,
      arcs: [[p, q, b1 + "°", {}], [q, s, b2 + "°", { k: 2 }], ask ? ["t", p + "'", "?", { r: 30, fill: false }] : (b1 < m ? [q, "t", "?", { r: 30, fill: false }] : ["t", q, "?", { r: 30, fill: false }])] });
    const as = ask ? "t" + O + p + "'" : q + O + "t", av = ask ? 180 - m : Math.abs(m - b1);
    return { t: "num", q: `Ba đường thẳng ${M(p + p + "'")}, ${M(q + q + "'")}, ${M(s + s + "'")} cùng đi qua ${M(O)}, ${WV(p + O + q, b1)}, ${WV(q + O + s, b2)}. Tia ${M(O + "t")} là tia phân giác của ${M(W(p + O + s))} (hình vẽ). Tính ${M(W(as))} (đơn vị: độ).`, a: av, fig: g.svg(),
      gy: `Tính ${M(W(p + O + s))} rồi ${M(W(p + O + "t"))}.`, c: { P: g.PT, O, p, q, s, b1, b2, ask: ask ? ["t", p + "'"] : [q, "t"] },
      lg: LG(`${M(W(p + O + s) + " = " + dg(b1 + b2))}; tia phân giác chia đôi.`, [sSum(p + O + s, p + O + q, q + O + s, b1, b2, O + q), sPGh(O + "t", p + O + s, p + O + "t", b1 + b2),
        ask ? sKB(p + O + "t", "t" + O + p + "'", m, `Hai tia ${M(O + p)}, ${M(O + p + "'")} đối nhau, chung cạnh ${M(O + "t")}.`) : (b1 < m ? sDiff(q + O + "t", p + O + "t", p + O + q, m, b1, O + q) : sDiff("t" + O + q, p + O + q, p + O + "t", b1, m, O + "t"))], `${M(W(as) + " = " + dg(av))}.`) };
  });
  // 119 kéo thả: hai tia phân giác của hai góc đồng vị song song
  add(9, B11, "Điền khuyết chứng minh hai tia phân giác song song", SGK + B11, r => {
    const [a, b, c] = P(r, LNS), [A, B] = P(r, NMS), phi = 2 * R(r, 18, 72), i = R(r, 1, 4);
    if (Math.abs(phi - 90) < 6) return null;
    const g = TR({ phi, n: { a, b, c, A, B }, nums: ["A" + i, "B" + i] }), sA = g.sec("A", i), sB = g.sec("B", i), d0 = (sA[0] + sA[1]) / 2, v = angA(phi, i);
    g.ray(g.A, d0, 55, { col: "#d6336c" }).ray(g.B, d0, 55, { col: "#d6336c" }).txt(pol(g.A, d0, 63), "m", { it: true }).txt(pol(g.B, d0, 63), "n", { it: true }).keep("m", pol(g.A, d0, 55)).keep("n", pol(g.B, d0, 55));
    return { t: "fill", q: `Cho ${MP(a, b)}, ${WV(sub(A, i), v)}; ${M(A + "m")}, ${M(B + "n")} lần lượt là tia phân giác của ${M(W(sub(A, i)))}, ${M(W(sub(B, i)))} (hình vẽ). Vì ${MP(a, b)} nên ${M(W(sub(A, i)) + " = " + W(sub(B, i)))} (hai góc [[1]]). Do đó hai nửa góc bằng nhau: góc giữa ${M(A + "m")} và ${M(c)} bằng góc giữa ${M(B + "n")} và ${M(c)} (cùng bằng ${DG(v / 2)}), hai góc này ở vị trí đồng vị nên [[2]].`,
      slots: ["đồng vị", MP(A + "m", B + "n")], extra: ["so le trong", "đối đỉnh", M(PER(A + "m", B + "n"))], fig: g.svg(), gy: `Hai góc cùng số ${i} tại ${M(A)} và ${M(B)}.`, c: { P: g.PT, A, B, i },
      lg: LG(`Từ cặp góc đồng vị bằng nhau suy ra cặp nửa góc đồng vị bằng nhau.`, [S(`${M(W(sub(A, i)))}, ${M(W(sub(B, i)))}: đồng vị.`, DV_CT, `Cùng vị trí tương ứng.`, [`Ô 1: đồng vị.`]), S(`Đường thẳng ${M(A + "m")} song song với ${M(B + "n")}.`, DH_CT, `Cặp góc đồng vị (của ${M(A + "m")}, ${M(B + "n")} với cát tuyến ${M(c)}) bằng nhau.`, [`Ô 2: ${MP(A + "m", B + "n")}.`])], `Ô 1: đồng vị; ô 2: ${MP(A + "m", B + "n")}.`) };
  });
  // 120 bài toán thực tế: ghế xếp
  add(9, B10, "Bài toán thực tế – ghế xếp", SGK + B10, r => {
    const al = R(r, 48, 78), be = R(r, 48, 78), h = 45, [O, A, B, C, D] = P(r, [["O", "A", "B", "C", "D"], ["I", "M", "N", "P", "Q"]]);
    const Ap = [0, -h], Op = pol(Ap, al, h / Math.sin(rad(al))), Bp = pol(Op, -be, h / Math.sin(rad(be))), Cp = pol(Ap, al, 2 * h / Math.sin(rad(al))), Dp = pol(Bp, 180 - be, 2 * h / Math.sin(rad(be)));
    const lo = Math.min(Ap[0], Dp[0]) - 30, hi = Math.max(Bp[0], Cp[0]) + 30, g = FG(); g.seg([lo, -h], [hi, -h], { w: 2.4 }).seg([Math.min(Cp[0], Dp[0]) - 15, h], [Math.max(Cp[0], Dp[0]) + 15, h], { w: 2.4 }).seg(Ap, Cp, { w: 2.2 }).seg(Bp, Dp, { w: 2.2 });
    g.txt([hi - 10, -h - 13], "mặt sàn", { fs: 10 }).txt([(Cp[0] + Dp[0]) / 2, h + 12], "mặt ghế", { fs: 10 }).arc(Ap, 0, al, 13, al + "°", {}).arc(Bp, 180 - be, 180, 13, be + "°", { k: 2 }).arc(Op, 180 + al, 360 - be, 12, "?", { fill: false });
    g.pt(A, Ap, [], 12, 250).pt(B, Bp, [], 12, 290).pt(C, Cp, [], 12, 70).pt(D, Dp, [], 12, 110).pt(O, Op, [], 12, 90);
    return { t: "num", q: `Một chiếc ghế xếp có hai chân ${M(A + C)} và ${M(B + D)} bắt chéo nhau tại ${M(O)}; mặt ghế song song với mặt sàn (hình vẽ, ${M(A)}, ${M(B)} trên mặt sàn). Chân ${M(A + C)} tạo với mặt sàn góc ${DG(al)}, chân ${M(B + D)} tạo với mặt sàn góc ${DG(be)}. Tính ${M(W(A + O + B))} (đơn vị: độ).`, a: 180 - al - be, fig: g.svg(),
      gy: `Qua ${M(O)} kẻ đường thẳng song song với mặt sàn.`, c: { P: g.PT, A, B, O, al, be },
      lg: LG(`Qua ${M(O)} kẻ đường thẳng ${M("xy")} song song với mặt sàn (${M("x")} phía ${M(A)}, ${M("y")} phía ${M(B)}); ba góc ${M(W("x" + O + A))}, ${M(W(A + O + B))}, ${M(W(B + O + "y"))} ghép thành góc bẹt.`, [
        S(`${M(W("x" + O + A) + " = " + dg(al))}, ${M(W(B + O + "y") + " = " + dg(be))}.`, SL_CT, `${M("xy")} song song với mặt sàn; cát tuyến ${M(O + A)}, ${M(O + B)}.`, [`Góc giữa ${M(O + A)} và ${M(O + "x")} so le trong với góc giữa ${M(A + O)} và mặt sàn: ${DG(al)}.`, `Tương tự: ${DG(be)}.`]),
        S(`${M(W(A + O + B) + " = 180^\\circ - " + dg(al) + " - " + dg(be) + " = " + dg(180 - al - be))}.`, `Góc bẹt ${M(W("x" + O + "y") + " = 180^\\circ")}.`, `Ba góc liên tiếp có tổng ${DG(180)}.`, [`${M(W(A + O + B) + " = " + dg(180 - al - be))}.`])], `${M(W(A + O + B) + " = " + dg(180 - al - be))}.`) };
  });
  /* ======================= CẢNH GIỚI 10 – VẬN DỤNG CAO (1) ======================= */
  // n đường thẳng đồng quy
  const NLINES = (n, O, r) => { const th = R(r, 0, 15), g = FG(), ds = [], step = 180 / n; for (let k = 0; k < n; k++) { const d = th + k * step + R(r, -4, 4); ds.push(d); g.line([0, 0], d, 66, 66); g.keep("r" + k, pol([0, 0], d, 66)).keep("s" + k, pol([0, 0], d + 180, 66)); } g.vlab(O, [0, 0], ds.map((d, k) => [d, k + 1 < n ? ds[k + 1] : ds[0] + 180]), null); return g; };
  // 121 n đường thẳng đồng quy: số cặp góc đối đỉnh
  add(10, B8, "Đếm cặp góc đối đỉnh tạo bởi nhiều đường thẳng đồng quy", SGK + B8, r => {
    const n = R(r, 3, 8), O = P(r, VTX), g = NLINES(n, O, r), N2 = 2 * n * (n - 1), ph = P(r, [0, 1, 2, 3]);
    return { t: "num", q: `${["Vẽ", "Cho", "Trên hình có", "Người ta kẻ"][ph]} ${n} đường thẳng phân biệt cùng đi qua điểm ${M(O)} (hình vẽ). Có bao nhiêu cặp góc đối đỉnh (không kể góc bẹt)?`, a: n * (n - 1), fig: g.svg(),
      gy: `Đếm số góc (không kể góc bẹt) rồi ghép mỗi góc với góc đối đỉnh của nó.`, c: { P: g.PT, n, O },
      lg: LG(`${n} đường thẳng tạo thành ${2 * n} tia chung gốc ${M(O)}; mỗi góc (không bẹt) có đúng một góc đối đỉnh với nó.`, [
        S(`Có ${2 * n} tia gốc ${M(O)}, tạo thành ${M("\\dfrac{" + 2 * n + " \\cdot " + (2 * n - 1) + "}{2} - " + n + " = " + N2)} góc không bẹt.`, `Với ${M("k")} tia chung gốc có ${M("\\dfrac{k(k-1)}{2}")} góc; mỗi đường thẳng cho một góc bẹt.`, `Ở đây ${M("k = " + 2 * n)}, có ${n} góc bẹt.`,
          [`Số góc: ${M("\\dfrac{" + 2 * n + " \\cdot " + (2 * n - 1) + "}{2} = " + n * (2 * n - 1))}.`, `Bỏ ${n} góc bẹt: ${M(n * (2 * n - 1) + " - " + n + " = " + N2)}.`]),
        S(`Số cặp góc đối đỉnh: ${M(N2 + " : 2 = " + n * (n - 1))}.`, `Mỗi góc tạo bởi hai tia ${M("Ox, Oy")} (không đối nhau) có đúng một góc đối đỉnh là góc tạo bởi hai tia đối ${M("Ox', Oy'")}.`, `Mỗi cặp được đếm hai lần nếu đếm theo từng góc.`, [`${M(N2 + " : 2 = " + n * (n - 1))}.`], `Kiểm tra lại: ${n} đường thẳng có ${M("\\dfrac{" + n + "(" + n + "-1)}{2}")} cặp đường thẳng, mỗi cặp cho 2 cặp góc đối đỉnh: ${M(n * (n - 1) / 2 + " \\cdot 2 = " + n * (n - 1))}.`)], `${n * (n - 1)} cặp.`) };
  });
  // 122 n đường thẳng đồng quy: số góc
  add(10, B8, "Đếm số góc tạo bởi nhiều đường thẳng đồng quy", SGK + B8, r => {
    const n = R(r, 3, 8), O = P(r, VTX), g = NLINES(n, O, r), N2 = 2 * n * (n - 1);
    return { t: "num", q: `${P(r, ["Cho", "Vẽ", "Trên hình có", "Người ta kẻ"])} ${n} đường thẳng phân biệt cùng đi qua điểm ${M(O)} (hình vẽ). Hỏi có tất cả bao nhiêu góc đỉnh ${M(O)} (không kể góc bẹt)?`, a: N2, fig: g.svg(),
      gy: `Mỗi cặp hai tia chung gốc tạo thành một góc.`, c: { P: g.PT, n, O },
      lg: LG(`${n} đường thẳng cho ${2 * n} tia gốc ${M(O)}; mỗi cặp tia cho một góc, trong đó có ${n} góc bẹt.`, [
        S(`Số cặp tia: ${M("\\dfrac{" + 2 * n + " \\cdot " + (2 * n - 1) + "}{2} = " + n * (2 * n - 1))}.`, `Chọn tia thứ nhất có ${M("k")} cách, tia thứ hai ${M("k-1")} cách, mỗi cặp đếm hai lần: ${M("\\dfrac{k(k-1)}{2}")}.`, `${M("k = " + 2 * n)}.`, [`${M(2 * n + " \\cdot " + (2 * n - 1) + " : 2 = " + n * (2 * n - 1))}.`]),
        S(`Trừ ${n} góc bẹt: ${M(n * (2 * n - 1) + " - " + n + " = " + N2)}.`, `Hai tia đối nhau tạo thành góc bẹt.`, `Mỗi đường thẳng cho đúng một cặp tia đối nhau.`, [`${M(n * (2 * n - 1) + " - " + n + " = " + N2)}.`], `Lỗi hay gặp: quên trừ góc bẹt, hoặc chỉ đếm các góc "nhỏ" nằm cạnh nhau (${2 * n} góc).`)], `${N2} góc.`) };
  });
  // 123 nhiều đường thẳng song song: đếm cặp góc so le trong / đồng vị
  add(10, B9, "Đếm cặp góc so le trong, đồng vị với nhiều đường thẳng song song", SGK + B9, r => {
    const k = R(r, 2, 5), phi = PH(r, 8, 28), kind = P(r, ["so le trong", "đồng vị"]), nm = ["a", "b", "c", "d", "e"].slice(0, k), tn = P(r, ["m", "t"]);
    const g = FG(), hgap = 32, V = nm.map((_, j) => pol([0, 0], phi + 180, j * hgap / Math.sin(rad(phi)))), lo = Math.min(...V.map(p => p[0])) - 60, hi = Math.max(...V.map(p => p[0])) + 60;
    V.forEach((p, j) => g.seg([lo, p[1]], [hi, p[1]]).txt([hi + 9, p[1] + 5], nm[j], { it: true }).keep(nm[j] + "-", [lo, p[1]]).keep(nm[j] + "+", [hi, p[1]]).keep("V" + j, p));
    g.line(V[0], phi, (k - 1) * hgap / Math.sin(rad(phi)) + 30, 30).txt(pol(V[0], phi, 40), tn, { it: true }).keep("t+", pol(V[0], phi, 30)).keep("t-", pol(V[k - 1], phi + 180, 30));
    const pairs = k * (k - 1) / 2, per = kind === "so le trong" ? 2 : 4, av = pairs * per;
    return { t: "num", q: `Cho ${k} đường thẳng song song ${nm.map(M).join(", ")} cùng bị đường thẳng ${M(tn)} cắt, tạo với ${M(tn)} góc ${DG(phi)} (hình vẽ). Xét các góc tạo thành tại các giao điểm, có bao nhiêu cặp góc ${kind}?`, a: av, fig: g.svg(),
      gy: `Mỗi cặp hai đường thẳng (trong ${k} đường thẳng) cùng với ${M(tn)} cho ${per} cặp góc ${kind}.`, c: { P: g.PT, k, nm, kind },
      lg: LG(`Chọn ra hai trong ${k} đường thẳng: với cát tuyến ${M(tn)} chúng cho ${per} cặp góc ${kind}.`, [
        S(`Số cách chọn hai đường thẳng: ${M("\\dfrac{" + k + " \\cdot " + (k - 1) + "}{2} = " + pairs)}.`, `Số cặp chọn từ ${M("k")} đối tượng: ${M("\\dfrac{k(k-1)}{2}")}.`, `Mỗi cặp đường thẳng tạo một hình "hai đường thẳng bị một cát tuyến cắt".`, [`${M(k + " \\cdot " + (k - 1) + " : 2 = " + pairs)}.`]),
        S(`Mỗi cặp cho ${per} cặp góc ${kind}: ${M(pairs + " \\cdot " + per + " = " + av)}.`, `Hai đường thẳng bị một cát tuyến cắt tạo ra 2 cặp góc so le trong và 4 cặp góc đồng vị.`, `Nhân số cặp đường thẳng với ${per}.`, [`${M(pairs + " \\cdot " + per + " = " + av)}.`], `Lỗi hay gặp: chỉ xét hai đường thẳng liền nhau.`)], `${av} cặp.`) };
  });
  // 124 tia phân giác của góc tạo bởi hai tia phân giác
  add(10, B8, "Tia phân giác của góc tạo bởi hai tia phân giác", SGK + B8, r => {
    const O = P(r, VTX), [x, y, z, m, n, p] = P(r, [["x", "y", "z", "m", "n", "p"], ["a", "b", "c", "m", "n", "t"], ["x", "y", "t", "u", "v", "k"]]), w = 2 * R(r, 20, 75), ask = P(r, [0, 1]);
    if (Math.abs(w - 90) < 10) return null;
    const dz = 180 - w, dm = 180 - w / 2, dn = dz / 2, dp = 135 - w / 2, g = STAR({ v: O, rays: [[x, 180], [y, 0], [z, dz], [m, dm, 56], [n, dn, 56], [p, dp, 64]], arcs: [[z, x, w + "°", { r: 16 }], ask ? [p, x, "?", { r: 34, fill: false }] : (dp < dz ? [p, z, "?", { r: 40, fill: false }] : [z, p, "?", { r: 40, fill: false }])] });
    const as = ask ? x + O + p : p + O + z, av = ask ? 45 + w / 2 : Math.abs(w / 2 - 45);
    return { t: "num", q: `Cho hai góc kề bù ${M(W(x + O + z))}, ${M(W(z + O + y))}, ${WV(x + O + z, w)}. Gọi ${M(O + m)}, ${M(O + n)} lần lượt là tia phân giác của ${M(W(x + O + z))}, ${M(W(z + O + y))}; ${M(O + p)} là tia phân giác của ${M(W(m + O + n))} (hình vẽ). Tính ${M(W(as))} (đơn vị: độ).`, a: av, fig: g.svg(),
      gy: `${M(W(m + O + n) + " = 90^\\circ")}, nên ${M(W(m + O + p) + " = 45^\\circ")}.`, c: { P: g.PT, O, x, y, z, m, n, p, w, ask: ask ? [x, p] : [p, z] },
      lg: LG(`Hai tia phân giác của hai góc kề bù vuông góc; ${M(O + p)} tạo với ${M(O + m)} góc ${DG(45)}.`, [sPGh(O + m, x + O + z, x + O + m, w),
        S(`${M(W(m + O + n) + " = 90^\\circ")} nên ${M(W(m + O + p) + " = 45^\\circ")}.`, `Hai tia phân giác của hai góc kề bù vuông góc với nhau; ${PG_CT}`, `${M(W(m + O + n) + " = \\dfrac{1}{2}" + W(x + O + z) + " + \\dfrac{1}{2}" + W(z + O + y) + " = 90^\\circ")}.`, [`${M(W(m + O + p) + " = 90^\\circ : 2 = 45^\\circ")}.`]),
        ask ? sSum(x + O + p, x + O + m, m + O + p, w / 2, 45, O + m) : S(`${M(W(as) + " = |" + W(m + O + z) + " - " + W(m + O + p) + "| = |" + dg(w / 2) + " - 45^\\circ| = " + dg(av))}.`, `Hai tia ${M(O + z)}, ${M(O + p)} cùng nằm trong ${M(W(m + O + n))} xuất phát từ cạnh ${M(O + m)}: góc giữa chúng bằng hiệu hai góc.`, `${M(W(m + O + z) + " = " + dg(w / 2))}, ${M(W(m + O + p) + " = 45^\\circ")}.`, [`${M(W(as) + " = " + dg(av))}.`])], `${M(W(as) + " = " + dg(av))}.`) };
  });
  // 125 hình chữ X: biết góc tại giao điểm, tính góc ở đáy
  add(10, B10, "Hình chữ X giữa hai đường thẳng song song – tìm góc", SGK + B10, r => {
    const [a, b] = P(r, [["a", "b"], ["m", "n"], ["d", "d'"]]), [A, C, D, B, Pn] = P(r, [["A", "C", "D", "B", "I"], ["M", "N", "Q", "P", "O"], ["E", "F", "H", "G", "K"]]), al = R(r, 30, 70), be = R(r, 30, 70), h = 45;
    const Ap = [0, h], Pp = pol(Ap, -al, h * 0.95 / Math.sin(rad(al))), Bp = pol(Ap, -al, 2 * h / Math.sin(rad(al))), Dp = pol(Pp, 180 + be, (Pp[1] + h) / Math.sin(rad(be))), Cp = pol(Dp, be, 2 * h / Math.sin(rad(be)));
    const lo = Math.min(Ap[0], Dp[0]) - 40, hi = Math.max(Bp[0], Cp[0]) + 40, g = FG(); g.seg([lo, h], [hi, h]).seg([lo, -h], [hi, -h]).seg(Ap, Bp).seg(Cp, Dp).txt([hi + 9, h + 5], a, { it: true }).txt([hi + 9, -h + 5], b, { it: true });
    g.arc(Ap, -al, 0, 13, al + "°", {}); g.arc(Dp, 0, be, 13, "?", { k: 2 }); g.arc(Pp, 180 - al, 180 + be, 12, (al + be) + "°", { fill: false });
    g.pt(A, Ap, [], 12, 120).pt(C, Cp, [], 12, 60).pt(D, Dp, [], 12, 240).pt(B, Bp, [], 12, 300).pt(Pn, Pp, [], 12, 0);
    return { t: "num", q: `Cho ${MP(a, b)}; ${M(A)}, ${M(C)} thuộc ${M(a)}; ${M(D)}, ${M(B)} thuộc ${M(b)}; đoạn ${M(A + B)} cắt đoạn ${M(C + D)} tại ${M(Pn)} (hình vẽ). Biết ${WV(C + A + B, al)} và ${WV(A + Pn + D, al + be)}. Tính ${M(W(B + D + C))} (đơn vị: độ).`, a: be, fig: g.svg(),
      gy: `Chứng minh ${M(W(A + Pn + D) + " = " + W(C + A + B) + " + " + W(B + D + C))}.`, c: { P: g.PT, A, C, D, B, Pn, al, be },
      lg: LG(`Kẻ tia ${M(Pn + "t")} song song với ${M(a)} nằm trong ${M(W(A + Pn + D))}.`, [sSL(C + A + Pn, A + Pn + "t", al, Pn + "t", a), sDiff("t" + Pn + D, A + Pn + D, A + Pn + "t", al + be, al, Pn + "t"), sSL("t" + Pn + D, B + D + Pn, be, Pn + "t", b)], `${M(W(B + D + C) + " = " + dg(be))}.`) };
  });
  // 126 sắp xếp chứng minh tổng ba góc của tam giác (dùng đường thẳng song song)
  add(10, B11, "Chứng minh tổng ba góc bằng 180° nhờ đường thẳng song song", SGK + B11, r => {
    const [A, B, C] = P(r, [["A", "B", "C"], ["M", "N", "P"], ["D", "E", "F"], ["H", "I", "K"]]), be = R(r, 35, 75), ga = R(r, 35, 75), w = 150;
    const Bp = [0, 0], Cp = [w, 0], Ap = inter(Bp, be, Cp, 180 - ga), g = FG(); g.seg(Bp, Cp).seg(Bp, Ap).seg(Cp, Ap).line(Ap, 0, 80, 80, { dash: true }).txt(pol(Ap, 180, 89), "x", { it: true }).txt(pol(Ap, 0, 89), "y", { it: true });
    g.arc(Bp, 0, be, 13, be + "°", {}).arc(Cp, 180 - ga, 180, 13, ga + "°", { k: 2 }).arc(Ap, 180, 180 + be, 12, "", {}).arc(Ap, 360 - ga, 360, 12, "", { k: 2 });
    g.pt(A, Ap, [], 12, 90).pt(B, Bp, [], 12, 225).pt(C, Cp, [], 12, 315);
    const it = [`Qua ${M(A)} kẻ đường thẳng ${M(PAR("xy", B + C))} (${M("x")} cùng phía với ${M(B)}).`, `Vì ${M(PAR("xy", B + C))} nên ${M(W("x" + A + B) + " = " + W(A + B + C))} (so le trong).`,
      `Tương tự ${M(W("y" + A + C) + " = " + W(A + C + B))}, nên ${M(W(A + B + C) + " + " + W(B + A + C) + " + " + W(A + C + B) + " = " + W("x" + A + B) + " + " + W(B + A + C) + " + " + W(C + A + "y"))}.`, `Mà ba góc ${M(W("x" + A + B))}, ${M(W(B + A + C))}, ${M(W(C + A + "y"))} tạo thành góc bẹt ${M(W("x" + A + "y"))} nên tổng ba góc bằng ${DG(180)}.`];
    return { t: "order", q: `Cho ba điểm ${M(A)}, ${M(B)}, ${M(C)} không thẳng hàng (hình vẽ minh hoạ với ${WV(A + B + C, be)}, ${WV(A + C + B, ga)}). Sắp xếp các bước để chứng minh ${M(W(A + B + C) + " + " + W(B + A + C) + " + " + W(A + C + B) + " = 180^\\circ")}.`, items: it, fig: g.svg(),
      gy: `Kẻ đường phụ trước, rồi dùng hai cặp góc so le trong, cuối cùng dùng góc bẹt.`, c: { kind: "tong3" },
      lg: LG(`Đường thẳng qua ${M(A)} song song với ${M(B + C)} "mang" hai góc ở ${M(B)}, ${M(C)} lên đỉnh ${M(A)}.`, [S(`Kẻ ${M(PAR("xy", B + C))}.`, `Tiên đề Euclid: qua ${M(A)} có đúng một đường thẳng song song với ${M(B + C)}.`, `Đường phụ.`, [`Bước 1.`]), S(`${M(W("x" + A + B) + " = " + W(A + B + C))}.`, SL_CT, `Cát tuyến ${M(A + B)}.`, [`Bước 2.`]),
        S(`Thay hai góc.`, SL_CT, `"Tương tự" dùng lại lập luận bước 2 với cát tuyến ${M(A + C)}.`, [`Bước 3.`]), S(`Góc bẹt bằng ${DG(180)}.`, `Hai tia ${M(A + "x")}, ${M(A + "y")} đối nhau.`, `Kết luận.`, [`Bước 4.`])], `Kẻ song song → so le trong → tương tự, thay vào tổng → góc bẹt.`) };
  });
  // 127 đường gấp khúc hai lần gãy với biểu thức chứa x
  add(10, B10, "Tìm x trên đường gấp khúc giữa hai đường thẳng song song", SGK + B10, r => {
    const [a, b] = P(r, [["a", "b"], ["m", "n"], ["x", "y"]]), [A, O1, O2, B, Mn, Kn] = P(r, [["A", "C", "D", "B", "M", "K"], ["E", "I", "J", "F", "P", "Q"]]), a1 = 5 * R(r, 5, 12), a2 = 5 * R(r, 5, 12), X = R(r, 6, 20), k = R(r, 2, 3), h = 60;
    const a3 = k * X + 5 * R(r, -2, 4); if (a3 < 20 || a3 > 65) return null; const cc = a3 - k * X;
    const Ap = [0, h], P1 = pol(Ap, -a1, 30 / Math.sin(rad(a1))), P2 = pol(P1, 180 + a2, 40 / Math.sin(rad(a2))), Bp = pol(P2, -a3, (P2[1] + h) / Math.sin(rad(a3)));
    const lo = Math.min(Ap[0], P2[0], Bp[0]) - 50, hi = Math.max(P1[0], Bp[0], Ap[0]) + 50, g = FG(); g.seg([lo, h], [hi, h]).seg([lo, -h], [hi, -h]).seg(Ap, P1).seg(P1, P2).seg(P2, Bp).txt([hi + 9, h + 5], a, { it: true }).txt([hi + 9, -h + 5], b, { it: true });
    g.keep("a-", [lo, h]).keep("a+", [hi, h]).keep("b-", [lo, -h]).keep("b+", [hi, -h]).pt(Mn, [hi - 18, h], [0, 180], 11, 90).pt(Kn, [lo + 18, -h], [0, 180], 11, 270);
    g.pt(A, Ap, [0, 180, -a1], 12, 120).pt(O1, P1, [180 - a1, 180 + a2], 12, 0).pt(O2, P2, [a2, -a3], 12, 180).pt(B, Bp, [0, 180, 180 - a3], 12, 300);
    const th1 = a1 + a2, th2 = a2 + a3; g.arc(Ap, -a1, 0, 13, a1 + "°", {}); g.arc(P1, 180 - a1, 180 + a2, 13, th1 + "°", { fill: false }); g.arc(P2, -a3, a2, 13, th2 + "°", { fill: false, k: 2 }); g.arc(Bp, 180 - a3, 180, 13, "(" + ex(k, cc) + ")°", {});
    const gA = Mn + A + O1, g1 = A + O1 + O2, g2 = O1 + O2 + B, gB = Kn + B + O2;
    return { t: "num", q: `Cho ${MP(a, b)} và đường gấp khúc ${M(A + O1 + O2 + B)} (hình vẽ; ${M(Mn)} thuộc ${M(a)}, ${M(Kn)} thuộc ${M(b)}). Biết ${WV(gA, a1)}, ${WV(g1, th1)}, ${WV(g2, th2)}, ${M(W(gB) + " = (" + ex(k, cc) + ")^\\circ")}. Tìm ${M("x")}.`, a: X, fig: g.svg(),
      gy: `Chứng minh ${M(W(gA) + " + " + W(g2) + " = " + W(g1) + " + " + W(gB))}.`, c: { P: g.PT, A, O1, O2, B, Mn, Kn, a1, th1, th2, k, cc },
      lg: LG(`Qua ${M(O1)}, ${M(O2)} kẻ các đường thẳng song song với ${M(a)}; góc giữa ${M(O1 + O2)} và các đường thẳng đó bằng nhau (so le trong), gọi là ${M("\\alpha")}.`, [
        S(`${M(W(g1) + " = " + W(gA) + " + \\alpha")} nên ${M("\\alpha = " + dg(th1 - a1))}.`, `${SL_CT} Cộng góc tại ${M(O1)}.`, `Đường thẳng qua ${M(O1)} song song với ${M(a)} tách ${M(W(g1))}.`, [`${M("\\alpha = " + dg(th1) + " - " + dg(a1) + " = " + dg(a2))}.`]),
        S(`${M(W(g2) + " = \\alpha + " + W(gB))} nên ${M(W(gB) + " = " + dg(th2) + " - " + dg(a2) + " = " + dg(a3))}.`, `${SL_CT} Cộng góc tại ${M(O2)}.`, `Đường thẳng qua ${M(O2)} song song với ${M(b)}.`, [`${M(W(gB) + " = " + dg(a3))}.`]),
        S(`${M(ex(k, cc) + " = " + a3)}, nên ${M("x = " + X)}.`, `Giải đẳng thức bậc nhất.`, `Chuyển vế.`, [`${M(k + "x = " + (a3 - cc))}.`, `${M("x = " + X)}.`])], `${M("x = " + X)}.`) };
  });
  // 128 điểm nằm ngoài dải, biểu thức chứa x
  add(10, B10, "Tìm x khi đỉnh góc nằm ngoài hai đường thẳng song song", SGK + B10, r => {
    const n = P(r, ZN), X = R(r, 8, 30), k1 = R(r, 2, 4), k2 = R(r, 1, k1 - 1), al = 5 * R(r, 13, 26), ga = 5 * R(r, 4, 12), be = al - ga, h = 40;
    if (be < 25) return null;
    const c1 = al - k1 * X, c2 = be - k2 * X, A = [0, h], O = pol(A, al, 46), s = (O[1] + h) / Math.sin(rad(be)), B = pol(O, be + 180, s), lo = Math.min(A[0], B[0], O[0]) - 55, hi = Math.max(A[0], B[0], O[0]) + 60, g = FG();
    g.seg([lo, h], [hi, h]).seg([lo, -h], [hi, -h]).seg(O, B).seg(A, O).txt([hi + 9, h + 5], n.a, { it: true }).txt([hi + 9, -h + 5], n.b, { it: true }).keep("a-", [lo, h]).keep("a+", [hi, h]).keep("b-", [lo, -h]).keep("b+", [hi, -h]);
    g.pt(n.M, [hi - 20, h], [0, 180], 11, 270).pt(n.N, [hi - 20, -h], [0, 180], 11, 270).pt(n.A, A, [0, 180, al], 12, 300).pt(n.B, B, [0, 180, be], 12, 260).pt(n.O, O, [al + 180, be + 180, 180], 12, 60);
    g.arc(A, 0, al, 12, "(" + ex(k1, c1) + ")°", {}); g.arc(B, 0, be, 14, "(" + ex(k2, c2) + ")°", { k: 2 }); g.arc(O, 180 + be, 180 + al, 16, ga + "°", { fill: false });
    const [A_, B_, O_, M_, N_] = [n.A, n.B, n.O, n.M, n.N];
    return { t: "num", q: `Cho ${MP(n.a, n.b)}; ${M(A_)}, ${M(M_)} thuộc ${M(n.a)}; ${M(B_)}, ${M(N_)} thuộc ${M(n.b)}; ${M(O_)} nằm ngoài phần mặt phẳng giữa hai đường thẳng (hình vẽ). Biết ${M(W(M_ + A_ + O_) + " = (" + ex(k1, c1) + ")^\\circ")}, ${M(W(N_ + B_ + O_) + " = (" + ex(k2, c2) + ")^\\circ")}, ${WV(A_ + O_ + B_, ga)}. Tìm ${M("x")}.`, a: X, fig: g.svg(),
      gy: `Chứng minh ${M(W(A_ + O_ + B_) + " = " + W(M_ + A_ + O_) + " - " + W(N_ + B_ + O_))}.`, c: { P: g.PT, n, k1, c1, k2, c2, ga },
      lg: LG(`Kẻ tia ${M(O_ + "t")} song song với ${M(n.a)} (hướng sang trái): ${M(W("t" + O_ + A_) + " = " + W(M_ + A_ + O_))}, ${M(W("t" + O_ + B_) + " = " + W(N_ + B_ + O_))} (so le trong).`, [
        S(`${M(W(A_ + O_ + B_) + " = " + W(M_ + A_ + O_) + " - " + W(N_ + B_ + O_))}.`, `${SL_CT} Tia ${M(O_ + B_)} nằm giữa ${M(O_ + "t")} và ${M(O_ + A_)}.`, `${M(W("t" + O_ + A_) + " = " + W("t" + O_ + B_) + " + " + W(A_ + O_ + B_))}.`, [`Hai góc so le trong với ${M(n.a)}, ${M(n.b)}.`, `Lấy hiệu.`]),
        S(`${M("(" + ex(k1, c1) + ") - (" + ex(k2, c2) + ") = " + ga)}, nên ${M("x = " + X)}.`, `Giải đẳng thức bậc nhất.`, `Phá ngoặc, thu gọn.`, [`${M(ex(k1 - k2, c1 - c2) + " = " + ga)}.`, `${M("x = " + X)}.`], `Kiểm tra lại: ${M(W(M_ + A_ + O_) + " = " + dg(al))}, ${M(W(N_ + B_ + O_) + " = " + dg(be))}, hiệu ${DG(ga)}.`)], `${M("x = " + X)}.`) };
  });
  // 129 tia phân giác của góc có đỉnh trên a
  add(10, B10, "Tia phân giác của góc có đỉnh nằm trên một đường thẳng song song", SGK + B10, r => {
    const [a, b] = P(r, [["a", "b"], ["m", "n"], ["d", "d'"]]), [Mn, B, C, X, Y] = P(r, [["M", "B", "C", "x", "y"], ["A", "E", "F", "x", "y"], ["O", "P", "Q", "u", "v"]]), be = 2 * R(r, 25, 65), h = 45;
    const xx = (180 - be) / 2, Mp = [0, h], Bp = pol(Mp, 180 + xx, 2 * h / Math.sin(rad(xx))), Cp = pol(Mp, -be, 2 * h / Math.sin(rad(be))), lo = Math.min(Bp[0], Cp[0]) - 40, hi = Math.max(Bp[0], Cp[0], 0) + 40, g = FG();
    g.seg([lo, h], [hi, h]).seg([lo, -h], [hi, -h]).seg(Mp, Bp).seg(Mp, Cp).txt([hi + 9, h + 5], a, { it: true }).txt([hi + 9, -h + 5], b, { it: true }).txt([lo + 6, h + 11], X, { it: true }).txt([hi - 6, h + 11], Y, { it: true }).keep(X, [lo, h]).keep(Y, [hi, h]);
    g.arc(Mp, 180, 180 + xx, 14, "", { k: 2 }).arc(Mp, 180 + xx, 360 - be, 14, "", { k: 2 }).arc(Cp, 180 - be, 180, 13, be + "°", {}).arc(Bp, 0, xx, 13, "?", {});
    g.pt(Mn, Mp, [], 12, 90).pt(B, Bp, [], 12, 250).pt(C, Cp, [], 12, 290);
    return { t: "num", q: `Cho ${MP(a, b)}; ${M(Mn)} thuộc ${M(a)}; ${M(B)}, ${M(C)} thuộc ${M(b)}; ${M(X)}, ${M(Y)} thuộc ${M(a)} ở hai phía của ${M(Mn)} (hình vẽ). Biết ${M(Mn + B)} là tia phân giác của ${M(W(X + Mn + C))} và ${WV(Mn + C + B, be)}. Tính ${M(W(Mn + B + C))} (đơn vị: độ).`, a: xx, fig: g.svg(),
      gy: `Đặt ${M(W(Mn + B + C) + " = x")}; chứng minh ${M(W(X + Mn + B) + " = " + W(B + Mn + C) + " = x")}.`, c: { P: g.PT, M: Mn, B, C, X, Y, be },
      lg: LG(`Dùng góc so le trong để đưa mọi góc về đỉnh ${M(Mn)}, rồi dùng góc bẹt ${M(W(X + Mn + Y))}.`, [
        S(`Đặt ${M(W(Mn + B + C) + " = x")}; ${M(W(X + Mn + B) + " = x")} (so le trong) và ${M(W(B + Mn + C) + " = x")} (tia phân giác).`, `${SL_CT} ${PG_CT}`, `${MP(a, b)}, cát tuyến ${M(Mn + B)}.`, [`${M(W(X + Mn + B) + " = " + W(Mn + B + C) + " = x")}.`, `${M(W(B + Mn + C) + " = " + W(X + Mn + B) + " = x")}.`]),
        sSL(Mn + C + B, C + Mn + Y, be, a, b),
        S(`${M("x + x + " + dg(be) + " = 180^\\circ")}, nên ${M("x = " + dg(xx))}.`, `Góc bẹt ${M(W(X + Mn + Y) + " = 180^\\circ")}.`, `Ba góc liên tiếp tại ${M(Mn)}.`, [`${M("2x = 180^\\circ - " + dg(be) + " = " + dg(180 - be))}.`, `${M("x = " + dg(xx))}.`])], `${M(W(Mn + B + C) + " = " + dg(xx))}.`) };
  });
  // 130 tia phân giác trong hình có hai cặp cạnh song song
  add(10, B10, "Tia phân giác trong hình có hai cặp cạnh song song", SGK + B10, r => {
    const O = P(r, ["O", "I", "K"]), [A, B, C, D] = P(r, [["A", "B", "C", "D"], ["M", "N", "P", "Q"], ["E", "F", "G", "H"]]), w = 2 * R(r, 20, 70), L2 = R(r, 45, 60), L1 = L2 + R(r, 25, 45), ask = P(r, [0, 1]);
    if (Math.abs(w - 90) < 6) return null;
    const O0 = [0, 0], Ap = [L1, 0], Bp = pol(O0, w, L2), Cp = [Ap[0] + Bp[0], Bp[1]], Dp = [L1 - L2, 0], g = FG(); g.ray(O0, 0, L1 + 50).ray(O0, w, L2 + 45).seg(Ap, Cp).seg(Bp, Cp).seg(Cp, Dp);
    g.txt([L1 + 58, 5], "x", { it: true }).txt(pol(O0, w, L2 + 54), "y", { it: true }).keep("x", [L1 + 50, 0]).arc(O0, 0, w, 13, w + "°", {}).arc(Cp, 180, 180 + w / 2, 14, "", { k: 2 }).arc(Cp, 180 + w / 2, 180 + w, 14, "", { k: 2 });
    if (ask) g.arc(Dp, 0, w / 2, 12, "?", {}); else g.arc(Dp, w / 2, 180, 12, "?", {});
    g.pt(O, O0, [0, w], 12).pt(A, Ap, [], 12, 290).pt(B, Bp, [], 12, w + 90).pt(C, Cp, [], 12, 60).pt(D, Dp, [], 12, 270);
    const as = ask ? C + D + A : O + D + C, av = ask ? w / 2 : 180 - w / 2;
    return { t: "num", q: `Cho ${WV("x" + O + "y", w)}; ${M(A)} thuộc ${M(O + "x")}, ${M(B)} thuộc ${M(O + "y")}. Kẻ ${M(PAR(A + C, O + "y"))}, ${M(PAR(B + C, O + "x"))} (${M(C)} là giao điểm). Tia phân giác của ${M(W(A + C + B))} cắt ${M(O + "x")} tại ${M(D)} (hình vẽ). Tính ${M(W(as))} (đơn vị: độ).`, a: av, fig: g.svg(),
      gy: `Chứng minh ${M(W(A + C + B) + " = " + W("x" + O + "y"))}, rồi dùng góc so le trong với ${M(PAR(B + C, O + "x"))}.`, c: { P: g.PT, O, A, B, C, D, w, ask: [...as] },
      lg: LG(`${M(W(A + C + B))} có hai cạnh lần lượt song song, ngược hướng với hai cạnh của ${M(W("x" + O + "y"))} nên bằng nó; tia phân giác chia đôi; cuối cùng dùng góc so le trong.`, [
        S(`${M(W(A + C + B) + " = " + W("x" + O + "y") + " = " + dg(w))}.`, `${DV_CT} ${SL_CT}`, `Gọi ${M("y'")} là điểm trên tia đối của tia ${M(C + A)}... gọn hơn: ${M(W(C + A + "x") + " = " + W("x" + O + "y"))} (đồng vị, ${M(PAR(A + C, O + "y"))}); ${M(W(A + C + B) + " = " + W(C + A + "x"))} (so le trong, ${M(PAR(B + C, O + "x"))}).`, [`${M(W(C + A + "x") + " = " + dg(w))}.`, `${M(W(A + C + B) + " = " + dg(w))}.`]),
        S(`${M(W(D + C + B) + " = " + dg(w / 2))}.`, PG_CT, `${M(C + D)} là tia phân giác của ${M(W(A + C + B))}.`, [`${M(dg(w) + " : 2 = " + dg(w / 2))}.`]),
        S(`${M(W(C + D + A) + " = " + W(D + C + B) + " = " + dg(w / 2))}${ask ? "" : `, nên ${M(W(O + D + C) + " = 180^\\circ - " + dg(w / 2) + " = " + dg(180 - w / 2))}`}.`, `${SL_CT}${ask ? "" : " " + KB_CT}`, `${M(PAR(B + C, O + "x"))}, cát tuyến ${M(C + D)}.`, [`${M(W(C + D + A) + " = " + dg(w / 2))}.`, ...(ask ? [] : [`${M(W(O + D + C) + " = " + dg(180 - w / 2))}.`])])], `${M(W(as) + " = " + dg(av))}.`) };
  });
  // hình tam giác với tia Cx là tia đối của tia CB
  const TRI = (r, nm, al, be) => { const Bp = [0, 0], w = 120, Cp = [w, 0], Ap = inter(Bp, be, Cp, al + be), g = FG(); g.seg(Bp, Cp).seg(Bp, Ap).seg(Cp, Ap).ray(Cp, 0, 60).txt([w + 68, 5], "x", { it: true }).keep("x", [w + 60, 0]);
    g.ray(Cp, be, 55, { dash: true }).txt(pol(Cp, be, 64), "z", { it: true }).keep("z", pol(Cp, be, 55)); g.pt(nm[0], Ap, [], 12, 90).pt(nm[1], Bp, [], 12, 225).pt(nm[2], Cp, [], 12, 270); g.Ap = Ap; g.Bp = Bp; g.Cp = Cp; return g; };
  // 131 góc ngoài (chứng minh bằng tia song song)
  add(10, B10, "Góc tạo bởi tia đối với hai góc còn lại (dùng tia song song)", SGK + B10, r => {
    const nm = P(r, [["A", "B", "C"], ["M", "N", "P"], ["D", "E", "F"]]), al = R(r, 30, 80), be = R(r, 30, 70);
    if (al + be > 150) return null;
    const g = TRI(r, nm, al, be), [A, B, C] = nm; g.arc(g.Ap, 180 + be, 180 + al + be, 12, al + "°", {}).arc(g.Bp, 0, be, 13, be + "°", { k: 2 }).arc(g.Cp, 0, al + be, 18, "?", { fill: false });
    return { t: "num", q: `Cho ba điểm ${M(A)}, ${M(B)}, ${M(C)} không thẳng hàng, ${M(C + "x")} là tia đối của tia ${M(C + B)}, ${WV(B + A + C, al)}, ${WV(A + B + C, be)} (hình vẽ). Tính ${M(W(A + C + "x"))} (đơn vị: độ).`, a: al + be, fig: g.svg(),
      gy: `Kẻ tia ${M(C + "z")} song song với ${M(B + A)}, nằm trong ${M(W(A + C + "x"))}.`, c: { P: g.PT, A, B, C, al, be },
      lg: LG(`Tia ${M(C + "z \\mathbin{//} " + B + A)} tách ${M(W(A + C + "x"))} thành hai góc bằng ${M(W(A + B + C))} (đồng vị) và ${M(W(B + A + C))} (so le trong).`, [sDV(A + B + C, "z" + C + "x", be, C + "z", B + A), sSL(B + A + C, A + C + "z", al, C + "z", B + A), sSum(A + C + "x", A + C + "z", "z" + C + "x", al, be, C + "z")], `${M(W(A + C + "x") + " = " + dg(al + be))}.`) };
  });
  // 132 góc ngoài – tìm góc trong
  add(10, B10, "Tìm góc khi biết góc tạo bởi tia đối", SGK + B10, r => {
    const nm = P(r, [["A", "B", "C"], ["M", "N", "P"], ["D", "E", "F"]]), al = R(r, 30, 80), be = R(r, 30, 70), sw = P(r, [0, 1]);
    if (al + be > 150) return null;
    const g = TRI(r, nm, al, be), [A, B, C] = nm; g.arc(g.Ap, 180 + be, 180 + al + be, 12, sw ? "?" : al + "°", {}).arc(g.Bp, 0, be, 13, sw ? be + "°" : "?", { k: 2 }).arc(g.Cp, 0, al + be, 18, (al + be) + "°", { fill: false });
    const kn = sw ? A + B + C : B + A + C, kv = sw ? be : al, as = sw ? B + A + C : A + B + C, av = sw ? al : be;
    return { t: "num", q: `Cho ba điểm ${M(A)}, ${M(B)}, ${M(C)} không thẳng hàng, ${M(C + "x")} là tia đối của tia ${M(C + B)} (hình vẽ). Biết ${WV(A + C + "x", al + be)}, ${WV(kn, kv)}. Tính ${M(W(as))} (đơn vị: độ).`, a: av, fig: g.svg(),
      gy: `Kẻ ${M(C + "z \\mathbin{//} " + B + A)} để có ${M(W(A + C + "x") + " = " + W(B + A + C) + " + " + W(A + B + C))}.`, c: { P: g.PT, A, B, C, al, be, as: [...as] },
      lg: LG(`Chứng minh ${M(W(A + C + "x") + " = " + W(B + A + C) + " + " + W(A + B + C))} bằng tia ${M(C + "z")} song song với ${M(B + A)}.`, [
        S(`${M(W(A + C + "x") + " = " + W(B + A + C) + " + " + W(A + B + C))}.`, `${DV_CT} ${SL_CT}`, `${M(W("z" + C + "x") + " = " + W(A + B + C))} (đồng vị), ${M(W(A + C + "z") + " = " + W(B + A + C))} (so le trong); cộng góc.`, [`Cộng hai đẳng thức.`]),
        S(`${M(W(as) + " = " + dg(al + be) + " - " + dg(kv) + " = " + dg(av))}.`, `Số hạng chưa biết = tổng − số hạng đã biết.`, `Thay số.`, [`${M(W(as) + " = " + dg(av))}.`])], `${M(W(as) + " = " + dg(av))}.`) };
  });
  // 133 dãy tia phân giác liên tiếp
  add(10, B8, "Dãy tia phân giác liên tiếp", SGK + B8, r => {
    const O = P(r, VTX), [x, y, m, n, p] = P(r, [["x", "y", "m", "n", "p"], ["a", "b", "c", "d", "e"], ["x", "y", "t", "u", "v"]]), v = R(r, 6, 20), w = 8 * v, th = R(r, -5, 5), ask = P(r, [0, 1]);
    const g = STAR({ v: O, rays: [[x, th], [y, th + w], [m, th + w / 2, 66], [n, th + 3 * w / 4, 60], [p, th + 7 * w / 8, 56]], arcs: [[p, y, v + "°", { r: 16 }], ask ? [x, p, "?", { r: 30, fill: false }] : [x, y, "?", { r: 44, fill: false }]] });
    const as = ask ? x + O + p : x + O + y, av = ask ? 7 * v : w;
    return { t: "num", q: `Cho ${M(W(x + O + y))}. Tia ${M(O + m)} là tia phân giác của ${M(W(x + O + y))}, tia ${M(O + n)} là tia phân giác của ${M(W(m + O + y))}, tia ${M(O + p)} là tia phân giác của ${M(W(n + O + y))} (hình vẽ). Biết ${WV(p + O + y, v)}. Tính ${M(W(as))} (đơn vị: độ).`, a: av, fig: g.svg(),
      gy: `Đi ngược: mỗi lần nhân đôi.`, c: { P: g.PT, O, x, y, m, n, p, v, ask: ask ? [x, p] : [x, y] },
      lg: LG(`Mỗi tia phân giác chia đôi góc trước nên đi ngược lại thì nhân đôi.`, [sPGd(O + p, n + O + y, p + O + y, v), sPGd(O + n, m + O + y, n + O + y, 2 * v), sPGd(O + m, x + O + y, m + O + y, 4 * v), ...(ask ? [sDiff(x + O + p, x + O + y, p + O + y, w, v, O + p)] : [])], `${M(W(as) + " = " + dg(av))}.`) };
  });
  // 134 hai đường thẳng cùng vuông góc, tia phân giác cắt đường vuông góc
  add(10, B10, "Tia phân giác cắt đường vuông góc chung", SGK + B10, r => {
    const [a, b, c, d] = P(r, [["a", "b", "c", "d"], ["m", "n", "p", "q"]]), [A, B, C, D, E] = P(r, [["A", "B", "C", "D", "E"], ["M", "N", "P", "Q", "K"]]), v = 2 * R(r, 30, 75), h = 45, ask = P(r, [0, 1]);
    if (Math.abs(v - 90) < 6) return null;
    const cot = Math.cos(rad(v)) / Math.sin(rad(v)), cx = Math.max(2 * h * cot + 15, 25), Cp = [cx, h], Ep = [0, h - cx * Math.tan(rad(v / 2))];
    if (Ep[1] < -h + 10) return null;
    const Dp = pol(Cp, 180 + v, 2 * h / Math.sin(rad(v))), hi = Math.max(cx, Dp[0]) + 50, g = FG(); g.seg([-30, h], [hi, h]).seg([-30, -h], [hi, -h]).seg([0, h + 28], [0, -h - 25]).line(Cp, v, 2 * h / Math.sin(rad(v)) + 25, 25).seg(Cp, Ep);
    g.right([0, h], 270).right([0, -h], 0).txt([hi + 9, h + 5], a, { it: true }).txt([hi + 9, -h + 5], b, { it: true }).txt([0, h + 37], c, { it: true }).txt(pol(Cp, v, 34), d, { it: true });
    g.arc(Cp, 180, 180 + v / 2, 14, "", { k: 2 }).arc(Cp, 180 + v / 2, 180 + v, 14, "", { k: 2 }).txt(pol(Cp, 180 + v / 2, 34), v + "°", { fs: 11 }); g.arc(Ep, ask ? v / 2 : 270, ask ? 90 : v / 2 + 360, 11, "?", { fill: false });
    g.pt(A, [0, h], [], 12, 135).pt(B, [0, -h], [], 12, 225).pt(C, Cp, [], 12, 60).pt(D, Dp, [], 12, 290).pt(E, Ep, [], 12, 180);
    const as = ask ? A + E + C : C + E + B, av = ask ? 90 - v / 2 : 90 + v / 2;
    return { t: "num", q: `Cho ${M(PER(a, c))} tại ${M(A)}, ${M(PER(b, c))} tại ${M(B)}; đường thẳng ${M(d)} cắt ${M(a)}, ${M(b)} lần lượt tại ${M(C)}, ${M(D)}, ${WV(A + C + D, v)}. Tia phân giác của ${M(W(A + C + D))} cắt ${M(c)} tại ${M(E)} (hình vẽ). Tính ${M(W(as))} (đơn vị: độ).`, a: av, fig: g.svg(),
      gy: `Qua ${M(E)} kẻ tia ${M(E + "t")} song song với ${M(a)} (hướng về phía ${M(C)}).`, c: { P: g.PT, A, B, C, D, E, v, ask: [...as] },
      lg: LG(`Kẻ tia ${M(E + "t \\mathbin{//} " + a)} hướng về phía ${M(C)}; khi đó ${M(PER(E + "t", c))} và ${M(W("t" + E + C) + " = " + W(E + C + A))} (so le trong).`, [sPGh(C + E, A + C + D, A + C + E, v), sSL(A + C + E, "t" + E + C, v / 2, E + "t", a),
        S(ask ? `${M(W(A + E + C) + " = 90^\\circ - " + dg(v / 2) + " = " + dg(av))}.` : `${M(W(C + E + B) + " = " + dg(v / 2) + " + 90^\\circ = " + dg(av))}.`, `${M(PER(c, a))} và ${M(PAR(E + "t", a))} nên ${M(PER(c, E + "t"))}; cộng / trừ góc.`, ask ? `Tia ${M(E + C)} nằm giữa ${M(E + A)} và ${M(E + "t")}: ${M(W(A + E + "t") + " = 90^\\circ")}.` : `Tia ${M(E + "t")} nằm giữa ${M(E + C)} và ${M(E + B)}: ${M(W("t" + E + B) + " = 90^\\circ")}.`,
          [ask ? `${M(W(A + E + C) + " = " + W(A + E + "t") + " - " + W("t" + E + C))}.` : `${M(W(C + E + B) + " = " + W(C + E + "t") + " + " + W("t" + E + B))}.`, `${M("= " + dg(av))}.`])], `${M(W(as) + " = " + dg(av))}.`) };
  });
  // 135 sắp xếp chứng minh: hai tia phân giác của hai góc so le trong song song
  add(10, B11, "Chứng minh hai tia phân giác của hai góc so le trong song song", SGK + B11, r => {
    const [a, b, c] = P(r, LNS), [A, B] = P(r, NMS), phi = 2 * R(r, 18, 72), pr = P(r, [[3, 1], [4, 2]]);
    if (Math.abs(phi - 90) < 6) return null;
    const g = TR({ phi, n: { a, b, c, A, B }, nums: ["A" + pr[0], "B" + pr[1]] }), sA = g.sec("A", pr[0]), sB = g.sec("B", pr[1]), dA = (sA[0] + sA[1]) / 2, dB = (sB[0] + sB[1]) / 2;
    g.ray(g.A, dA, 55, { col: "#d6336c" }).ray(g.B, dB, 55, { col: "#d6336c" }).txt(pol(g.A, dA, 63), "m", { it: true }).txt(pol(g.B, dB, 63), "n", { it: true });
    const GA = W(sub(A, pr[0])), GB = W(sub(B, pr[1])), hA = W(B + A + "m"), hB = W(A + B + "n");
    const it = [`Vì ${MP(a, b)} nên ${M(GA + " = " + GB)} (so le trong).`, `Suy ra ${M("\\dfrac{1}{2}" + GA + " = \\dfrac{1}{2}" + GB)}, tức là ${M(hA + " = " + hB)}.`, `Hai góc bằng nhau ${M(hA)}, ${M(hB)} ở vị trí so le trong (đối với hai đường thẳng ${M(A + "m")}, ${M(B + "n")} và cát tuyến ${M(A + B)}).`, `Vậy ${MP(A + "m", B + "n")}.`];
    return { t: "order", q: `Cho ${MP(a, b)}, ${M(c)} cắt ${M(a)}, ${M(b)} tại ${M(A)}, ${M(B)}; ${M(A + "m")}, ${M(B + "n")} lần lượt là tia phân giác của ${M(GA)}, ${M(GB)}, với ${M(GA + " = " + dg(angA(phi, pr[0])))} (hình vẽ). Sắp xếp các bước chứng minh ${MP(A + "m", B + "n")}.`, items: it, fig: g.svg(),
      gy: `Từ cặp góc so le trong bằng nhau suy ra cặp nửa góc so le trong bằng nhau.`, c: { kind: "slt_pg" },
      lg: LG(`Nửa của hai góc bằng nhau thì bằng nhau; hai nửa góc lại ở vị trí so le trong.`, [S(`${M(GA + " = " + GB)}.`, SL_CT, `Giả thiết ${MP(a, b)}.`, [`Bước 1.`]), S(`${M(hA + " = " + hB)}.`, PG_CT, `Dùng bước 1.`, [`Bước 2.`]), S(`Nhận dạng vị trí so le trong.`, `Hai góc nằm ở hai phía của ${M(A + B)}.`, `Dùng bước 2.`, [`Bước 3.`]), sPar("so le trong", B + A + "m", A + B + "n", A + "m", B + "n", A + B)], `So le trong → nửa góc → vị trí so le trong → song song.`) };
  });
  // 136 hai tia phân giác của hai góc ở hai đầu góc gãy
  add(10, B10, "Hai tia phân giác của hai góc ở hai đầu góc gãy", SGK + B10, r => {
    const n = P(r, ZN), al = 2 * R(r, 13, 38), be = 2 * R(r, 13, 38), I = n.O === "O" ? "I" : "H", g = ZIG({ al, be, n }), Ip = inter(g.A, -al / 2, g.B, be / 2);
    g.seg(g.A, Ip, { dash: true }).seg(g.B, Ip, { dash: true }).pt(I, Ip, [180 - al / 2, 180 + be / 2], 11, 0);
    g.arc(g.A, -al, -al / 2, 14, "", {}).arc(g.A, -al / 2, 0, 14, "", {}).arc(g.B, 0, be / 2, 16, "", { k: 2 }).arc(g.B, be / 2, be, 16, "", { k: 2 }).arc(g.O, 180 - al, 180 + be, 12, (al + be) + "°", { fill: false }).arc(Ip, 180 - al / 2, 180 + be / 2, 10, "?", { fill: false });
    const [A, B, O, Mn, Nn] = [n.A, n.B, n.O, n.M, n.N];
    return { t: "num", q: `Cho ${MP(n.a, n.b)}, ${WV(A + O + B, al + be)} như hình vẽ. Tia phân giác của ${M(W(Mn + A + O))} và tia phân giác của ${M(W(Nn + B + O))} cắt nhau tại ${M(I)} (nằm giữa hai đường thẳng). Tính ${M(W(A + I + B))} (đơn vị: độ).`, a: (al + be) / 2, fig: g.svg(),
      gy: `${M(W(A + O + B) + " = " + W(Mn + A + O) + " + " + W(Nn + B + O))} và ${M(W(A + I + B) + " = " + W(Mn + A + I) + " + " + W(Nn + B + I))}.`, c: { P: g.PT, n, I, al, be },
      lg: LG(`Áp dụng kết quả "góc gãy bằng tổng hai góc ở hai đầu" cho cả hai góc ${M(W(A + O + B))} và ${M(W(A + I + B))}.`, [
        S(`${M(W(Mn + A + O) + " + " + W(Nn + B + O) + " = " + W(A + O + B) + " = " + dg(al + be))}.`, `${SL_CT} (kẻ qua ${M(O)} tia song song với ${M(n.a)}).`, `Góc gãy tại ${M(O)} bằng tổng hai góc ở ${M(A)} và ${M(B)}.`, [`Kẻ ${M(O + "t \\mathbin{//} " + n.a)}: ${M(W(A + O + "t") + " = " + W(Mn + A + O))}, ${M(W("t" + O + B) + " = " + W(Nn + B + O))}.`]),
        S(`${M(W(A + I + B) + " = " + W(Mn + A + I) + " + " + W(Nn + B + I))}.`, `Lập luận tương tự với điểm ${M(I)} (kẻ qua ${M(I)} tia song song với ${M(n.a)}).`, `${M(I)} cũng nằm giữa hai đường thẳng.`, [`${M(W(A + I + B) + " = " + W(Mn + A + I) + " + " + W(Nn + B + I))}.`]),
        S(`${M(W(A + I + B) + " = \\dfrac{1}{2}(" + W(Mn + A + O) + " + " + W(Nn + B + O) + ") = " + dg((al + be) / 2))}.`, PG_CT, `Mỗi góc ở ${M(A)}, ${M(B)} bị chia đôi.`, [`${M(dg(al + be) + " : 2 = " + dg((al + be) / 2))}.`])], `${M(W(A + I + B) + " = " + dg((al + be) / 2))}.`) };
  });
  // 137 hai tia phân giác của hai góc trong cùng phía (dạng đánh số) vuông góc
  add(10, B10, "Góc giữa hai tia phân giác của hai góc trong cùng phía", SGK + B10, r => {
    const [a, b, c] = P(r, LNS), [A, B] = P(r, NMS), phi = 2 * R(r, 18, 72), pr = P(r, [[1, 2], [2, 1], [4, 3], [3, 4]]);
    if (Math.abs(phi - 90) < 6) return null;
    const pa = pr[0] <= 2 ? [pr[0], pr[1]] : [pr[0], pr[1]], g = TR({ phi, n: { a, b, c, A, B }, nums: ["A" + pa[0], "B" + pa[1]] });
    const sA = g.sec("A", pa[0]), sB = g.sec("B", pa[1]), dA = (sA[0] + sA[1]) / 2, dB = (sB[0] + sB[1]) / 2;
    g.line(g.A, dA, 50, 50, { col: "#d6336c" }).line(g.B, dB, 50, 50, { col: "#d6336c" }).txt(pol(g.A, dA, 58), "m", { it: true }).txt(pol(g.B, dB, 58), "n", { it: true }).keep("m", pol(g.A, dA, 50)).keep("n", pol(g.B, dB, 50));
    return { t: "mc", q: `Cho ${MP(a, b)}, ${M(c)} cắt ${M(a)}, ${M(b)} tại ${M(A)}, ${M(B)}, ${WV(sub(A, pa[0]), angA(phi, pa[0]))}. ${M(A + "m")} là tia phân giác của ${M(W(sub(A, pa[0])))}, ${M(B + "n")} là tia phân giác của ${M(W(sub(B, pa[1])))} (hình vẽ). Góc tạo bởi hai đường thẳng ${M(A + "m")} và ${M(B + "n")} bằng`,
      a: ODG(90), d: ds3(90, [phi / 2, 90 - phi / 2 === 0 ? 30 : Math.abs(90 - phi / 2), 180 - phi, phi]), fig: g.svg(), gy: `${M(W(sub(A, pa[0])))} và ${M(W(sub(B, pa[1])))} bù nhau.`, c: { P: g.PT, A, B },
      lg: LG(`Hai góc đã cho (một ở ${M(A)}, một ở ${M(B)}) bù nhau; hai nửa góc có tổng ${DG(90)}.`, [
        S(`${M(W(sub(A, pa[0])) + " + " + W(sub(B, pa[1])) + " = 180^\\circ")}.`, `${DV_CT} ${KB_CT}`, `${M(W(sub(B, pa[0])) + " = " + W(sub(A, pa[0])))} (đồng vị), mà ${M(W(sub(B, pa[0])))} kề bù với ${M(W(sub(B, pa[1])))}.`, [`Tổng bằng ${DG(180)}.`]),
        S(`Gọi ${M("I")} là giao điểm của hai đường thẳng; qua ${M("I")} kẻ đường thẳng song song với ${M(a)}: góc giữa hai đường thẳng bằng tổng hai nửa góc ${M("= 90^\\circ")}.`, `${SL_CT} ${PG_CT}`, `Mỗi tia phân giác tạo với ${M(c)} góc bằng nửa góc tương ứng; dùng hai cặp góc so le trong.`, [`${M(dg(angA(phi, pa[0]) / 2) + " + " + dg(angB(phi, pa[1]) / 2) + " = 90^\\circ")}.`])], `Chọn ${DG(90)} (hai đường thẳng vuông góc).`) };
  });
  // 138 tia phân giác và đường vuông góc – bài toán ngược
  add(10, B10, "Bài toán ngược: tia phân giác và đường vuông góc", GK + "THCS Phú Diễn – Hà Nội (Bài hình c)", r => {
    const [a, b] = P(r, [["a", "b"], ["m", "n"], ["d", "d'"]]), [A, B, N, E, F] = P(r, [["A", "B", "N", "E", "F"], ["M", "N", "Q", "K", "H"], ["C", "D", "N", "E", "F"]]), u = R(r, 20, 64), w = 180 - 2 * u, h = 40;
    if (Math.abs(w - 90) < 6) return null;
    const Bp = [0, -h], Ap = pol(Bp, w, 2 * h / Math.sin(rad(w))), Ep = pol(Bp, w / 2, 2 * h / Math.sin(rad(w / 2))), Fp = pol(Ep, w / 2 - 90, 2 * h / Math.sin(rad(90 - w / 2))), Np = [Fp[0] + 35, -h];
    const lo = Math.min(Ap[0], 0) - 35, hi = Np[0] + 30, g = FG(); g.seg([lo, h], [hi, h]).seg([lo, -h], [hi, -h]).line(Bp, w, 18, 2 * h / Math.sin(rad(w)) + 20).seg(Bp, Ep).seg(Ep, Fp).txt([hi + 9, h + 5], a, { it: true }).txt([hi + 9, -h + 5], b, { it: true });
    g.right(Ep, w / 2 - 90).arc(Bp, 0, w / 2, 14, "", { k: 2 }).arc(Bp, w / 2, w, 14, "", { k: 2 }).txt(pol(Bp, w / 4, 38), "?", {}).arc(Fp, 90 + w / 2, 180, 12, u + "°", {});
    g.pt(A, Ap, [], 12, 110).pt(B, Bp, [], 12, 250).pt(N, Np, [], 11, 270).pt(E, Ep, [], 12, 90).pt(F, Fp, [], 12, 300);
    return { t: "num", q: `Cho ${MP(a, b)}; ${M(A)}, ${M(E)} thuộc ${M(a)}; ${M(B)}, ${M(F)}, ${M(N)} thuộc ${M(b)}; ${M(B + E)} là tia phân giác của ${M(W(A + B + N))}, ${M(PER(E + F, B + E))} (hình vẽ). Biết ${WV(E + F + B, u)}. Tính ${M(W(A + B + N))} (đơn vị: độ).`, a: w, fig: g.svg(),
      gy: `Đặt ${M(W(A + B + N) + " = 2t")}; chứng minh ${M(W(E + F + B) + " = 90^\\circ - t")}.`, c: { P: g.PT, A, B, N, E, F, u },
      lg: LG(`Gọi ${M("x")} là điểm trên ${M(a)} sao cho ${M(E)} nằm giữa ${M(A)}, ${M("x")}. Đặt ${M(W(E + B + N) + " = t")}.`, [
        S(`${M(W(A + E + B) + " = " + W(E + B + N) + " = t")}.`, `${SL_CT} ${PG_CT}`, `${MP(a, b)}, cát tuyến ${M(B + E)}.`, [`${M(W(A + E + B) + " = t")}.`]),
        S(`${M(W(F + E + "x") + " = 180^\\circ - t - 90^\\circ = 90^\\circ - t")}, và ${M(W(E + F + B) + " = " + W(F + E + "x"))} (so le trong).`, `Góc bẹt tại ${M(E)}; ${SL_CT}`, `${M(W(B + E + F) + " = 90^\\circ")}.`, [`${M(W(E + F + B) + " = 90^\\circ - t")}.`]),
        S(`${M("90^\\circ - t = " + dg(u))} nên ${M("t = " + dg(90 - u))}, ${M(W(A + B + N) + " = 2t = " + dg(w))}.`, `Giải đẳng thức.`, `Thay ${M(W(E + F + B) + " = " + dg(u))}.`, [`${M("t = " + dg(90 - u))}.`, `${M(W(A + B + N) + " = " + dg(w))}.`])], `${M(W(A + B + N) + " = " + dg(w))}.`) };
  });
  // 139 tia phân giác của góc kề bù – bài toán ngược
  add(10, B8, "Bài toán ngược: tia phân giác của góc kề bù", SGK + B8, r => {
    const O = P(r, VTX), [x, y, z, n] = P(r, [["x", "y", "z", "n"], ["a", "b", "c", "t"], ["x", "y", "u", "v"]]), u = R(r, 101, 168), w = 2 * u - 180;
    if (Math.abs(w - 90) < 4) return null;
    const dz = 180 - w, g = STAR({ v: O, rays: [[x, 180], [y, 0], [z, dz], [n, dz / 2, 56]], arcs: [[y, n, "", { k: 2 }], [n, z, "", { k: 2 }], [n, x, u + "°", { r: 34, fill: false }], [z, x, "?", { r: 16 }]] });
    return { t: "num", q: `Cho hai góc kề bù ${M(W(x + O + z))}, ${M(W(z + O + y))}. Tia ${M(O + n)} là tia phân giác của ${M(W(z + O + y))} và ${WV(x + O + n, u)} (hình vẽ). Tính ${M(W(x + O + z))} (đơn vị: độ).`, a: w, fig: g.svg(),
      gy: `${M(W(n + O + y) + " = 180^\\circ - " + W(x + O + n))}, rồi nhân đôi.`, c: { P: g.PT, O, x, y, z, n, u },
      lg: LG(`Tính ${M(W(n + O + y))} (kề bù), suy ra ${M(W(z + O + y))}, rồi ${M(W(x + O + z))}.`, [sKB(x + O + n, n + O + y, u, `Hai tia ${M(O + x)}, ${M(O + y)} đối nhau, chung cạnh ${M(O + n)}.`), sPGd(O + n, z + O + y, n + O + y, 180 - u), sKB(z + O + y, x + O + z, 2 * (180 - u))], `${M(W(x + O + z) + " = " + dg(w))}.`) };
  });
  // 140 góc gãy vuông và tia phân giác cắt b
  add(10, B10, "Góc gãy vuông và tia phân giác", SGK + B10, r => {
    const n = P(r, ZN), al = R(r, 10, 38), C = n.O === "O" ? "C" : "H", g = ZIG({ al, be: 90 - al, n }), O = g.O, d = 225 - al, Cp = pol(O, d, (O[1] + 50) / -Math.sin(rad(d)));
    g.seg(O, Cp).pt(C, Cp, [0, 180, d + 180], 12, 270).arc(g.A, -al, 0, 13, al + "°", {}).arc(O, 180 - al, d, 18, "", { fill: false, k: 1 }).arc(O, d, 270 - al, 18, "", { fill: false, k: 1 }).right(O, 180 - al).arc(Cp, 0, 45 - al, 12, "?", {});
    const [A, B, Oo, Mn, Nn] = [n.A, n.B, n.O, n.M, n.N];
    return { t: "num", q: `Cho ${MP(n.a, n.b)}, ${M(A)}, ${M(Mn)} thuộc ${M(n.a)}; ${M(B)}, ${M(Nn)} thuộc ${M(n.b)}; ${M(Oo)} nằm giữa hai đường thẳng sao cho ${M(PER(Oo + A, Oo + B))} và ${WV(Mn + A + Oo, al)}. Tia phân giác của ${M(W(A + Oo + B))} cắt ${M(n.b)} tại ${M(C)} (hình vẽ). Tính ${M(W(Oo + C + Nn))} (đơn vị: độ).`, a: 45 - al, fig: g.svg(),
      gy: `Kẻ ${M(Oo + "t \\mathbin{//} " + n.a)}; tính ${M(W("t" + Oo + C))}.`, c: { P: g.PT, n, C, al },
      lg: LG(`Tia ${M(Oo + "t")} song song với ${M(n.a)} (hướng sang trái) nằm trong ${M(W(A + Oo + B))}; ${M(W(A + Oo + "t") + " = " + dg(al))}, ${M(W(A + Oo + C) + " = 45^\\circ")}.`, [sSL(Mn + A + Oo, A + Oo + "t", al, Oo + "t", n.a), sPGh(Oo + C, A + Oo + B, A + Oo + C, 90),
        S(`${M(W("t" + Oo + C) + " = 45^\\circ - " + dg(al) + " = " + dg(45 - al))}.`, `Tia ${M(Oo + "t")} nằm giữa ${M(Oo + A)} và ${M(Oo + C)} (vì ${M(dg(al) + " < 45^\\circ")}).`, `Hiệu hai góc chung cạnh ${M(Oo + A)}.`, [`${M(W("t" + Oo + C) + " = " + W(A + Oo + C) + " - " + W(A + Oo + "t"))}.`]),
        sSL("t" + Oo + C, Oo + C + Nn, 45 - al, Oo + "t", n.b)], `${M(W(Oo + C + Nn) + " = " + dg(45 - al))}.`) };
  });
  /* ======================= CẢNH GIỚI 10 – VẬN DỤNG CAO (2) ======================= */
  // 141 ba đường thẳng song song, đỉnh góc nằm trên đường thẳng giữa
  add(10, B10, "Đỉnh góc nằm trên đường thẳng song song ở giữa", SGK + B10, r => {
    const [a, b, c] = P(r, [["a", "b", "c"], ["m", "n", "p"]]), [A, B, C, Mn, Nn] = P(r, [["A", "B", "C", "M", "N"], ["E", "F", "G", "P", "Q"]]), al = R(r, 25, 75), ga = R(r, 25, 75), ask = P(r, [0, 1]), h = 42;
    if (al + ga > 160) return null;
    const Bp = [0, 0], Ap = pol(Bp, 180 - al, h / Math.sin(rad(al))), Cp = pol(Bp, 180 + ga, h / Math.sin(rad(ga))), lo = Math.min(Ap[0], Cp[0]) - 40, hi = 70, g = FG();
    [[h, a], [0, b], [-h, c]].forEach(([y, nm]) => g.seg([lo, y], [hi, y]).txt([hi + 9, y + 5], nm, { it: true }).keep(nm + "-", [lo, y]).keep(nm + "+", [hi, y]));
    g.seg(Ap, Bp).seg(Bp, Cp).pt(Mn, [hi - 15, h], [0, 180], 11, 90).pt(Nn, [hi - 15, -h], [0, 180], 11, 270).pt(A, Ap, [], 12, 120).pt(B, Bp, [], 12, 20).pt(C, Cp, [], 12, 240);
    g.arc(Ap, -al, 0, 13, al + "°", {}); g.arc(Cp, 0, ga, 13, ask ? "?" : ga + "°", { k: 2 }); g.arc(Bp, 180 - al, 180 + ga, 14, ask ? (al + ga) + "°" : "?", { fill: false });
    return { t: "num", q: `Cho ba đường thẳng ${M(a)}, ${M(b)}, ${M(c)} song song (hình vẽ); ${M(A)}, ${M(Mn)} thuộc ${M(a)}; ${M(B)} thuộc ${M(b)}; ${M(C)}, ${M(Nn)} thuộc ${M(c)}. Biết ${WV(Mn + A + B, al)}, ${ask ? WV(A + B + C, al + ga) : WV(Nn + C + B, ga)}. Tính ${M(W(ask ? Nn + C + B : A + B + C))} (đơn vị: độ).`, a: ask ? ga : al + ga, fig: g.svg(),
      gy: `Đường thẳng ${M(b)} đi qua ${M(B)} chia ${M(W(A + B + C))} thành hai góc so le trong.`, c: { P: g.PT, A, B, C, Mn, Nn, al, ga, ask, ln: [a, b, c] },
      lg: LG(`Gọi ${M("t")} là một điểm trên ${M(b)} ở bên trái ${M(B)}; tia ${M(B + "t")} nằm trong ${M(W(A + B + C))}.`, [sSL(Mn + A + B, A + B + "t", al, b, a),
        ask ? S(`${M(W("t" + B + C) + " = " + dg(al + ga) + " - " + dg(al) + " = " + dg(ga))}, mà ${M(W(Nn + C + B) + " = " + W("t" + B + C))} (so le trong, ${MP(b, c)}).`, `${SL_CT} Cộng góc.`, `Tia ${M(B + "t")} nằm giữa ${M(B + A)}, ${M(B + C)}.`, [`${M(W(Nn + C + B) + " = " + dg(ga))}.`])
          : S(`${M(W("t" + B + C) + " = " + W(Nn + C + B) + " = " + dg(ga))} (so le trong, ${MP(b, c)}), nên ${M(W(A + B + C) + " = " + dg(al + ga))}.`, `${SL_CT} Cộng góc.`, `Tia ${M(B + "t")} nằm giữa ${M(B + A)}, ${M(B + C)}.`, [`${M(W(A + B + C) + " = " + dg(al) + " + " + dg(ga) + " = " + dg(al + ga))}.`])], `${M(W(ask ? Nn + C + B : A + B + C) + " = " + dg(ask ? ga : al + ga))}.`) };
  });
  // 142 góc này gấp k lần góc kia (ở hai giao điểm)
  add(10, B10, "Góc này gấp k lần góc kia (hai đường thẳng song song)", SGK + B10, r => {
    const [a, b, c] = P(r, LNS), [A, B] = P(r, NMS), k = P(r, [2, 3, 4]), big = 180 * k / (k + 1), i = R(r, 1, 4), j = P(r, i % 2 ? [2, 4] : [1, 3]), kk = R(r, 1, 4);
    const phi = i % 2 ? big : 180 - big, g = TR({ phi, n: { a, b, c, A, B }, mk: [["A", i, ""], ["B", j, "", { k: 2 }], ["B", kk, "?", { fill: false, r: 17 }]] }), ak = angB(phi, kk);
    return { t: "num", q: `Cho hình vẽ, ${MP(a, b)} và ${M(W(sub(A, i)) + " = " + k + W(sub(B, j)))}. Tính ${M(W(sub(B, kk)))} (đơn vị: độ).`, a: ak, fig: g.svg(),
      gy: `Chứng tỏ ${M(W(sub(A, i)) + " + " + W(sub(B, j)) + " = 180^\\circ")}.`, c: { P: g.PT, A, B, i, j, kk, k },
      lg: LG(`${M(W(sub(A, i)))} bằng góc đồng vị ${M(W(sub(B, i)))}, kề bù với ${M(W(sub(B, j)))}: tổng hai góc đã cho là ${DG(180)}.`, [
        S(`${M(W(sub(A, i)) + " + " + W(sub(B, j)) + " = 180^\\circ")}.`, `${DV_CT} ${KB_CT}`, `${M(W(sub(B, i)) + " = " + W(sub(A, i)))}; ${M(W(sub(B, i)))} và ${M(W(sub(B, j)))} kề bù.`, [`Tổng bằng ${DG(180)}.`]),
        S(`${M((k + 1) + W(sub(B, j)) + " = 180^\\circ")}, nên ${M(W(sub(B, j)) + " = " + dg(180 - big))}.`, `Thay ${M(W(sub(A, i)) + " = " + k + W(sub(B, j)))}.`, `Tổng ${k + 1} phần bằng nhau.`, [`${M(W(sub(B, j)) + " = 180^\\circ : " + (k + 1) + " = " + dg(180 - big))}.`]),
        ...(kk === j ? [] : [sSame(B, j, kk, 180 - big)])], `${M(W(sub(B, kk)) + " = " + dg(ak))}.`) };
  });
  // 143 bài toán ngược: góc tại đỉnh trên a đã biết
  add(10, B10, "Bài toán ngược: góc có đỉnh trên một đường thẳng song song", SGK + B10, r => {
    const [a, b] = P(r, [["a", "b"], ["m", "n"], ["d", "d'"]]), [Mn, B, C, X, Y] = P(r, [["M", "B", "C", "x", "y"], ["A", "E", "F", "x", "y"], ["O", "P", "Q", "u", "v"]]), al = R(r, 30, 75), be = R(r, 30, 75), h = 45;
    if (al + be > 150) return null;
    const Bp = [0, -h], Mp = pol(Bp, al, 2 * h / Math.sin(rad(al))), Cp = [Mp[0] + 2 * h / Math.tan(rad(be)), -h], lo = -45, hi = Cp[0] + 45, g = FG(), th = 180 - al - be;
    g.seg([lo, h], [hi, h]).seg([lo, -h], [hi, -h]).seg(Bp, Mp).seg(Mp, Cp).txt([hi + 9, h + 5], a, { it: true }).txt([hi + 9, -h + 5], b, { it: true }).txt([lo + 6, h + 11], X, { it: true }).txt([hi - 6, h + 11], Y, { it: true });
    g.keep(X, [lo, h]).keep(Y, [hi, h]).arc(Bp, 0, al, 13, al + "°", {}).arc(Cp, 180 - be, 180, 13, "?", { k: 2 }).arc(Mp, 180 + al, 360 - be, 12, th + "°", { fill: false }).pt(Mn, Mp, [], 12, 90).pt(B, Bp, [], 12, 250).pt(C, Cp, [], 12, 290);
    return { t: "num", q: `Cho ${MP(a, b)}; ${M(Mn)} thuộc ${M(a)}; ${M(B)}, ${M(C)} thuộc ${M(b)} (hình vẽ; ${M(X)}, ${M(Y)} thuộc ${M(a)}). Biết ${WV(B + Mn + C, th)}, ${WV(Mn + B + C, al)}. Tính ${M(W(Mn + C + B))} (đơn vị: độ).`, a: be, fig: g.svg(),
      gy: `Ba góc ${M(W(X + Mn + B))}, ${M(W(B + Mn + C))}, ${M(W(C + Mn + Y))} ghép thành góc bẹt.`, c: { P: g.PT, M: Mn, B, C, X, Y, al, th },
      lg: LG(`Đưa hai góc ở đáy lên đỉnh ${M(Mn)} bằng góc so le trong.`, [sSL(Mn + B + C, X + Mn + B, al, a, b),
        S(`${M(W(C + Mn + Y) + " = 180^\\circ - " + dg(al) + " - " + dg(th) + " = " + dg(be))}.`, `Góc bẹt ${M(W(X + Mn + Y) + " = 180^\\circ")}.`, `Ba góc liên tiếp tại ${M(Mn)}.`, [`${M(W(C + Mn + Y) + " = " + dg(be))}.`]), sSL(C + Mn + Y, Mn + C + B, be, a, b)], `${M(W(Mn + C + B) + " = " + dg(be))}.`) };
  });
  // 144 hai góc kề bù và một tia nằm trong góc
  add(10, B8, "Hai góc kề bù và tia tạo góc bằng nửa góc kia", SGK + B8, r => {
    const O = P(r, VTX), [x, y, z, t] = P(r, RAYS), w = 2 * R(r, 15, 55), av = 180 - 1.5 * w;
    if (!Number.isInteger(av) || av < 15) return null;
    const g = STAR({ v: O, rays: [[x, 180], [y, 0], [z, 180 - w], [t, 180 - 1.5 * w]], arcs: [[z, x, w + "°", {}], [t, z, "", { k: 2 }], [y, t, "?", { r: 18 }]] });
    return { t: "num", q: `Cho hai góc kề bù ${M(W(x + O + z))}, ${M(W(z + O + y))} với ${WV(x + O + z, w)}. Vẽ tia ${M(O + t)} nằm trong ${M(W(z + O + y))} sao cho ${M(W(z + O + t) + " = \\dfrac{1}{2}" + W(x + O + z))} (hình vẽ). Tính ${M(W(t + O + y))} (đơn vị: độ).`, a: av, fig: g.svg(),
      gy: `Tính ${M(W(z + O + y))} rồi trừ ${M(W(z + O + t))}.`, c: { P: g.PT, O, x, y, z, t, w },
      lg: LG(`${M(W(z + O + y))} kề bù với ${M(W(x + O + z))}; tia ${M(O + t)} nằm giữa ${M(O + z)}, ${M(O + y)}.`, [sKB(x + O + z, z + O + y, w),
        S(`${M(W(z + O + t) + " = " + dg(w / 2))}.`, `Theo giả thiết.`, `Lấy một nửa ${M(W(x + O + z))}.`, [`${M(dg(w) + " : 2 = " + dg(w / 2))}.`]), sDiff(t + O + y, z + O + y, z + O + t, 180 - w, w / 2, O + t)], `${M(W(t + O + y) + " = " + dg(av))}.`) };
  });
  // 145 kéo thả: chứng minh góc tạo bởi tia đối bằng tổng hai góc
  add(10, B11, "Điền lí do chứng minh góc tạo bởi tia đối", SGK + B11, r => {
    const nm = P(r, [["A", "B", "C"], ["M", "N", "P"], ["D", "E", "F"]]), al = R(r, 30, 80), be = R(r, 30, 70);
    if (al + be > 150 || al + be === 90) return null;
    const g = TRI(r, nm, al, be), [A, B, C] = nm; g.arc(g.Ap, 180 + be, 180 + al + be, 12, al + "°", {}).arc(g.Bp, 0, be, 13, be + "°", { k: 2 }).arc(g.Cp, 0, be, 18, "", { k: 2 }).arc(g.Cp, be, al + be, 22, "", {});
    return { t: "fill", q: `Cho ba điểm ${M(A)}, ${M(B)}, ${M(C)} không thẳng hàng, ${M(C + "x")} là tia đối của tia ${M(C + B)}, ${WV(B + A + C, al)}, ${WV(A + B + C, be)} (hình vẽ). Kẻ tia ${M(C + "z \\mathbin{//} " + B + A)} nằm trong ${M(W(A + C + "x"))}. Ta có ${M(W("x" + C + "z") + " = " + W(A + B + C))} (hai góc [[1]]); ${M(W("z" + C + A) + " = " + W(B + A + C))} (hai góc [[2]]). Vì tia ${M(C + "z")} nằm giữa nên ${M(W(A + C + "x"))} = [[3]].`,
      slots: ["đồng vị", "so le trong", M(dg(al + be))], extra: ["đối đỉnh", "kề bù", M(dg(180 - al - be))], fig: g.svg(), gy: `Cát tuyến ${M(B + "x")} và cát tuyến ${M(A + C)} cắt hai đường thẳng song song ${M(C + "z")}, ${M(B + A)}.`, c: { P: g.PT, A, B, C, al, be },
      lg: LG(`Tia ${M(C + "z")} song song với ${M(B + A)} tạo ra một cặp góc đồng vị và một cặp góc so le trong.`, [
        S(`${M(W("x" + C + "z"))}, ${M(W(A + B + C))}: đồng vị (cát tuyến ${M(B + "x")}).`, DV_CT, `Cùng vị trí tương ứng tại ${M(C)} và ${M(B)}.`, [`Ô 1: đồng vị.`]),
        S(`${M(W("z" + C + A))}, ${M(W(B + A + C))}: so le trong (cát tuyến ${M(A + C)}).`, SL_CT, `Hai góc ở hai phía của ${M(A + C)}.`, [`Ô 2: so le trong.`]), sSum(A + C + "x", "x" + C + "z", "z" + C + A, be, al, C + "z")], `Ô 1: đồng vị; ô 2: so le trong; ô 3: ${DG(al + be)}.`) };
  });
  // 146 sắp xếp chứng minh góc tạo bởi tia đối bằng tổng hai góc
  add(10, B11, "Sắp xếp chứng minh góc tạo bởi tia đối bằng tổng hai góc", SGK + B11, r => {
    const nm = P(r, [["A", "B", "C"], ["M", "N", "P"], ["D", "E", "F"], ["H", "I", "K"]]), al = R(r, 30, 80), be = R(r, 30, 70);
    if (al + be > 150) return null;
    const g = TRI(r, nm, al, be), [A, B, C] = nm; g.arc(g.Ap, 180 + be, 180 + al + be, 12, al + "°", {}).arc(g.Bp, 0, be, 13, be + "°", { k: 2 });
    const X = W(A + C + "x"), it = [`Kẻ tia ${M(C + "z")} song song với ${M(B + A)}, nằm trong ${M(X)}.`, `Tia ${M(C + "z")} nằm giữa ${M(C + "x")} và ${M(C + A)} nên ${M(X + " = " + W("x" + C + "z") + " + " + W("z" + C + A))}.`,
      `Mà ${M(W("x" + C + "z") + " = " + W(A + B + C))} (đồng vị) nên ${M(X + " = " + W(A + B + C) + " + " + W("z" + C + A))}.`, `Lại có ${M(W("z" + C + A) + " = " + W(B + A + C))} (so le trong) nên ${M(X + " = " + W(A + B + C) + " + " + W(B + A + C) + " = " + dg(al + be))}.`];
    return { t: "order", q: `Cho ba điểm ${M(A)}, ${M(B)}, ${M(C)} không thẳng hàng, ${M(C + "x")} là tia đối của tia ${M(C + B)}, ${WV(B + A + C, al)}, ${WV(A + B + C, be)} (hình vẽ). Sắp xếp các bước để tính ${M(X)}.`, items: it, fig: g.svg(),
      gy: `Mỗi bước thay một góc trong đẳng thức của bước trước.`, c: { kind: "gn", al, be },
      lg: LG(`Kẻ đường phụ, viết ${M(X)} thành tổng hai góc, rồi thay lần lượt từng góc.`, [S(`Kẻ ${M(C + "z \\mathbin{//} " + B + A)}.`, `Tiên đề Euclid.`, `Đường phụ.`, [`Bước 1.`]), S(`Cộng góc.`, `Tia nằm giữa.`, `Dùng tia ${M(C + "z")}.`, [`Bước 2.`]), S(`Thay góc đồng vị.`, DV_CT, `Dùng bước 2.`, [`Bước 3.`]), S(`Thay góc so le trong.`, SL_CT, `Dùng bước 3.`, [`Bước 4: ${M(X + " = " + dg(al + be))}.`])], `Kẻ song song → cộng góc → đồng vị → so le trong.`) };
  });
  // 147 hình chữ X: góc mở về phía một đường thẳng
  add(10, B10, "Hình chữ X giữa hai đường thẳng song song – góc đối diện", SGK + B10, r => {
    const [a, b] = P(r, [["a", "b"], ["m", "n"], ["d", "d'"]]), [A, C, D, B, Pn] = P(r, [["A", "C", "D", "B", "I"], ["M", "N", "Q", "P", "O"], ["E", "F", "H", "G", "K"]]), al = R(r, 30, 70), be = R(r, 30, 70), h = 45;
    if (al + be > 150) return null;
    const Ap = [0, h], Pp = pol(Ap, -al, h * 0.95 / Math.sin(rad(al))), Bp = pol(Ap, -al, 2 * h / Math.sin(rad(al))), Dp = pol(Pp, 180 + be, (Pp[1] + h) / Math.sin(rad(be))), Cp = pol(Dp, be, 2 * h / Math.sin(rad(be)));
    const lo = Math.min(Ap[0], Dp[0]) - 40, hi = Math.max(Bp[0], Cp[0]) + 40, g = FG(); g.seg([lo, h], [hi, h]).seg([lo, -h], [hi, -h]).seg(Ap, Bp).seg(Cp, Dp).txt([hi + 9, h + 5], a, { it: true }).txt([hi + 9, -h + 5], b, { it: true });
    g.arc(Ap, -al, 0, 13, al + "°", {}); g.arc(Dp, 0, be, 13, be + "°", { k: 2 }); g.arc(Pp, be, 180 - al, 12, "?", { fill: false });
    g.pt(A, Ap, [], 12, 120).pt(C, Cp, [], 12, 60).pt(D, Dp, [], 12, 240).pt(B, Bp, [], 12, 300).pt(Pn, Pp, [], 12, 270);
    const av = 180 - al - be;
    return { t: "mc", q: `Cho ${MP(a, b)}; ${M(A)}, ${M(C)} thuộc ${M(a)}; ${M(D)}, ${M(B)} thuộc ${M(b)}; ${M(A + B)} cắt ${M(C + D)} tại ${M(Pn)} (hình vẽ). Biết ${WV(C + A + B, al)}, ${WV(B + D + C, be)}. Số đo ${M(W(A + Pn + C))} là`, a: ODG(av), d: ds3(av, [al + be, Math.abs(al - be) || 25, 180 - al, 180 - be]), fig: g.svg(),
      gy: `Tính ${M(W(A + Pn + D))} trước, rồi dùng hai góc kề bù.`, c: { P: g.PT, A, C, D, B, Pn, al, be },
      lg: LG(`${M(W(A + Pn + D) + " = " + W(C + A + B) + " + " + W(B + D + C))} (kẻ tia song song với ${M(a)} qua ${M(Pn)}); ${M(W(A + Pn + C))} kề bù với nó.`, [
        S(`${M(W(A + Pn + D) + " = " + dg(al) + " + " + dg(be) + " = " + dg(al + be))}.`, `${SL_CT} Cộng góc.`, `Kẻ tia ${M(Pn + "t \\mathbin{//} " + a)} nằm trong ${M(W(A + Pn + D))}: ${M(W(A + Pn + "t") + " = " + W(C + A + B))}, ${M(W("t" + Pn + D) + " = " + W(B + D + C))}.`, [`Cộng hai góc so le trong.`]),
        sKB(A + Pn + D, A + Pn + C, al + be, `Hai tia ${M(Pn + C)}, ${M(Pn + D)} đối nhau, chung cạnh ${M(Pn + A)}.`)], `Chọn ${DG(av)}.`) };
  });
  // lưới hai họ đường thẳng song song
  const GRID = (k, m, phi) => { const g = FG(), hy = 32, dx = 50, ct = Math.cos(rad(phi)) / Math.sin(rad(phi)), xs = [];
    for (let i = 0; i < k; i++) for (let j = 0; j < m; j++) xs.push(j * dx - i * hy * ct);
    const lo = Math.min(...xs) - 40, hi = Math.max(...xs) + 40, ext = 22 / Math.sin(rad(phi));
    for (let i = 0; i < k; i++) { const y = -i * hy; g.seg([lo, y], [hi, y]).keep("h" + i + "-", [lo, y]).keep("h" + i + "+", [hi, y]); }
    for (let j = 0; j < m; j++) { const p = [j * dx, 0], L = (k - 1) * hy / Math.sin(rad(phi)); g.line(p, phi, L + ext, ext).keep("s" + j + "+", pol(p, phi, ext)).keep("s" + j + "-", pol(p, phi + 180, L + ext)); }
    g.arc([0, 0], 0, phi, 12, phi + "°", {}); return g; };
  // 148 lưới đường thẳng song song: đếm góc bằng nhau
  add(10, B10, "Hai họ đường thẳng song song cắt nhau – đếm góc", SGK + B10, r => {
    const k = R(r, 2, 4), m = R(r, 2, 4), phi = PH(r, 9, 27), ask = P(r, [0, 1]), g = GRID(k, m, phi), val = ask ? 180 - phi : phi;
    return { t: "num", q: `Cho ${k} đường thẳng song song nằm ngang và ${m} đường thẳng song song khác cắt chúng; một góc tạo thành bằng ${DG(phi)} (hình vẽ). Trong tất cả các góc (không kể góc bẹt) tạo thành tại các giao điểm, có bao nhiêu góc bằng ${DG(val)}?`, a: 2 * k * m, fig: g.svg(),
      gy: `Có ${k} · ${m} giao điểm; mỗi giao điểm có đúng 2 góc bằng ${DG(val)}.`, c: { P: g.PT, k, m, phi, val },
      lg: LG(`Mọi giao điểm đều là giao của một đường "ngang" với một đường "xiên"; nhờ hai lần góc đồng vị, bốn góc ở mỗi giao điểm giống hệt nhau.`, [
        S(`Tại mỗi giao điểm có hai góc bằng ${DG(phi)} và hai góc bằng ${DG(180 - phi)}.`, `${DV_CT} ${DD_CT} ${KB_CT}`, `Chuyển góc ${DG(phi)} dọc theo một đường xiên (các đường ngang song song), rồi dọc theo một đường ngang (các đường xiên song song).`, [`Mỗi giao điểm: 2 góc ${DG(phi)}, 2 góc ${DG(180 - phi)}.`]),
        S(`Số giao điểm ${M(k + " \\cdot " + m + " = " + k * m)}, số góc cần đếm ${M("2 \\cdot " + k * m + " = " + 2 * k * m)}.`, `Mỗi đường ngang cắt mỗi đường xiên tại đúng một điểm.`, `Nhân.`, [`${M(2 * k * m)}.`])], `${2 * k * m} góc.`) };
  });
  // 149 tia song song là tia phân giác: tìm góc
  add(10, B10, "Tia song song là tia phân giác – tìm góc", SGK + B10, r => {
    const n = P(r, ZN), al = R(r, 25, 75), sw = P(r, [0, 1]), g = ZIG({ al, be: al, n }); g.ray(g.O, 180, 44, { dash: true }).keep("t", pol(g.O, 180, 44)).txt(pol(g.O, 180, 52), "t", { it: true });
    g.arc(g.O, 180 - al, 180, 15, "", { fill: false, k: 2 }).arc(g.O, 180, 180 + al, 15, "", { fill: false, k: 2 }).arc(sw ? g.A : g.B, sw ? -al : 0, sw ? 0 : al, 13, "?", {});
    const [A, B, O, Mn, Nn] = [n.A, n.B, n.O, n.M, n.N], as = sw ? Mn + A + O : Nn + B + O;
    return { t: "num", q: `Cho ${MP(n.a, n.b)}, ${M(O)} nằm giữa hai đường thẳng, ${WV(A + O + B, 2 * al)}. Tia ${M(O + "t")} song song với ${M(n.a)} và là tia phân giác của ${M(W(A + O + B))} (hình vẽ). Tính ${M(W(as))} (đơn vị: độ).`, a: al, fig: g.svg(),
      gy: `${M(W(A + O + "t") + " = " + W("t" + O + B))} và mỗi góc bằng một góc so le trong.`, c: { P: g.PT, n, al, sw },
      lg: LG(`Tia phân giác chia ${M(W(A + O + B))} thành hai góc bằng nhau; mỗi góc so le trong với góc cần tìm.`, [sPGh(O + "t", A + O + B, sw ? A + O + "t" : "t" + O + B, 2 * al),
        sw ? sSL(A + O + "t", Mn + A + O, al, n.a, O + "t") : S(`${M(O + "t \\mathbin{//} " + n.b)} nên ${M(W(Nn + B + O) + " = " + W("t" + O + B) + " = " + dg(al))}.`, `Hai đường thẳng cùng song song với đường thẳng thứ ba thì song song; ${SL_CT}`, `${M(O + "t \\mathbin{//} " + n.a)}, ${MP(n.a, n.b)}.`, [`${M(W(Nn + B + O) + " = " + dg(al))}.`])], `${M(W(as) + " = " + dg(al))}.`) };
  });
  // 150 lưới: đếm cặp đường thẳng song song
  add(10, B10, "Đếm cặp đường thẳng song song", SGK + B10, r => {
    const k = R(r, 2, 5), m = R(r, 2, 5), phi = PH(r, 9, 27), g = GRID(k, m, phi), av = k * (k - 1) / 2 + m * (m - 1) / 2;
    return { t: "num", q: `Cho ${k} đường thẳng song song với nhau và ${m} đường thẳng khác cũng song song với nhau, cắt ${k} đường thẳng trên theo góc ${DG(phi)} (hình vẽ). Có bao nhiêu cặp đường thẳng song song?`, a: av, fig: g.svg(),
      gy: `Hai đường thẳng thuộc hai họ khác nhau thì cắt nhau.`, c: { P: g.PT, k, m },
      lg: LG(`Chỉ hai đường thẳng cùng một họ mới song song.`, [
        S(`Họ thứ nhất: ${M("\\dfrac{" + k + " \\cdot " + (k - 1) + "}{2} = " + k * (k - 1) / 2)} cặp; họ thứ hai: ${M("\\dfrac{" + m + " \\cdot " + (m - 1) + "}{2} = " + m * (m - 1) / 2)} cặp.`, `Số cặp chọn từ ${M("k")} đường thẳng: ${M("\\dfrac{k(k-1)}{2}")}.`, `Trong mỗi họ, hai đường thẳng bất kì song song.`, [`Đếm riêng từng họ.`]),
        S(`Tổng: ${M(k * (k - 1) / 2 + " + " + m * (m - 1) / 2 + " = " + av)}.`, `Hai đường thẳng khác họ tạo góc ${DG(phi)} nên cắt nhau.`, `Cộng.`, [`${av} cặp.`])], `${av} cặp.`) };
  });
  // 151 ba đường thẳng đồng quy, ba góc liên tiếp cho bởi biểu thức
  add(10, B8, "Ba đường thẳng đồng quy – tìm x", SGK + B8, r => {
    const O = P(r, VTX), [p, q, s] = P(r, [["a", "b", "c"], ["x", "y", "z"], ["m", "n", "p"]]), X = R(r, 8, 25), ks = [R(r, 1, 3), R(r, 1, 3), R(r, 1, 3)], b1 = 5 * R(r, 5, 12), b2 = 5 * R(r, 5, 12), b3 = 180 - b1 - b2, ask = R(r, 0, 2);
    if (b3 < 25) return null;
    const cs = [b1, b2, b3].map((v, j) => v - ks[j] * X), th = R(r, -10, 10);
    const g = STAR({ v: O, rays: [[p, th], [q, th + b1], [s, th + b1 + b2], [p + "'", th + 180], [q + "'", th + b1 + 180], [s + "'", th + b1 + b2 + 180]], L: 66, arcs: [[p, q, "(" + ex(ks[0], cs[0]) + ")°", { r: 14 }], [q, s, "(" + ex(ks[1], cs[1]) + ")°", { r: 18, k: 2 }], [s, p + "'", "(" + ex(ks[2], cs[2]) + ")°", { r: 22 }]] });
    const nmA = [p + O + q, q + O + s, s + O + p + "'"], av = ask === 0 ? X : [b1, b2, b3][ask], askN = ask === 0 ? null : [q + "'" + O + s + "'", s + "'" + O + p][ask - 1];
    return { t: "num", q: `Ba đường thẳng ${M(p + p + "'")}, ${M(q + q + "'")}, ${M(s + s + "'")} cùng đi qua ${M(O)} (hình vẽ), ${nmA.map((nn, j) => M(W(nn) + " = (" + ex(ks[j], cs[j]) + ")^\\circ")).join(", ")}. ${ask === 0 ? `Tìm ${M("x")}.` : `Tính ${M(W(askN))} (đơn vị: độ).`}`, a: av, fig: g.svg(),
      gy: `Ba góc liên tiếp tạo thành góc bẹt ${M(W(p + O + p + "'"))}.`, c: { P: g.PT, O, ks, cs, nmA: [[p, q], [q, s], [s, p + "'"]], ask: askN ? [ask === 1 ? q + "'" : s + "'", ask === 1 ? s + "'" : p] : null },
      lg: LG(`Tổng ba góc liên tiếp bằng ${DG(180)}: lập đẳng thức tìm ${M("x")}${ask ? ", rồi dùng góc đối đỉnh" : ""}.`, [
        S(`${M(nmA.map(nn => W(nn)).join(" + ") + " = 180^\\circ")}.`, `Hai tia đối nhau tạo thành góc bẹt; các tia nằm giữa chia góc bẹt thành các góc có tổng ${DG(180)}.`, `${M(O + p)}, ${M(O + p + "'")} đối nhau.`, [`${M("(" + ex(ks[0], cs[0]) + ") + (" + ex(ks[1], cs[1]) + ") + (" + ex(ks[2], cs[2]) + ") = 180")}.`]),
        S(`${M(ex(ks[0] + ks[1] + ks[2], cs[0] + cs[1] + cs[2]) + " = 180")}, ${M("x = " + X)}.`, `Thu gọn, chuyển vế.`, `Cộng các hệ số.`, [`${M((ks[0] + ks[1] + ks[2]) + "x = " + (180 - cs[0] - cs[1] - cs[2]))}.`, `${M("x = " + X)}.`]),
        ...(ask ? [sDD(nmA[ask], askN, [b1, b2, b3][ask])] : [])], ask ? `${M(W(askN) + " = " + dg(av))}.` : `${M("x = " + X)}.`) };
  });
  // 152 hai đường thẳng cắt nhau: tổng hai góc đối đỉnh gấp k lần góc kề
  add(10, B8, "Quan hệ giữa các góc tạo bởi hai đường thẳng cắt nhau", SGK + B8, r => {
    const O = P(r, VTX), nm = P(r, [["x", "y"], ["m", "n"], ["a", "b"], ["u", "v"]]), k = P(r, [1, 3, 4, 6, 7, 10, 16]), s1 = 180 * k / (k + 2), i = R(r, 1, 2), j = i + 2, q2 = P(r, i === 1 ? [2, 4] : [1, 3]), ask = R(r, 1, 4);
    const v = xlv(i % 2 ? s1 : 180 - s1, i), S1 = i % 2 ? s1 : 180 - s1, g = XL(r, { v: O, s1: S1, nm, arcs: [[i, "", {}], [j, "", {}], [q2, "", { k: 2 }]] }), av = xlv(S1, ask);
    return { t: "num", q: `Hai đường thẳng ${M(nm[0] + nm[0] + "'")}, ${M(nm[1] + nm[1] + "'")} cắt nhau tại ${M(O)} (hình vẽ), biết ${M(W(sub(O, i)) + " + " + W(sub(O, j)) + " = " + (k === 1 ? "" : k) + W(sub(O, q2)))}. Tính ${M(W(sub(O, ask)))} (đơn vị: độ).`, a: av, fig: g.svg(),
      gy: `Đặt ${M(W(sub(O, i)) + " = t")}; khi đó ${M(W(sub(O, j)) + " = t")}, ${M(W(sub(O, q2)) + " = 180^\\circ - t")}.`, c: { P: g.PT, O, nm, i, j, q2, k, ask },
      lg: LG(`Biểu diễn mọi góc qua ${M("t = " + W(sub(O, i)))} nhờ đối đỉnh và kề bù.`, [
        S(`${M(W(sub(O, j)) + " = t")}, ${M(W(sub(O, q2)) + " = 180^\\circ - t")}.`, `${DD_CT} ${KB_CT}`, `Góc số ${j} đối đỉnh với góc số ${i}; góc số ${q2} kề bù với góc số ${i}.`, [`${M("2t = " + k + "(180^\\circ - t)")}.`]),
        S(`${M((k + 2) + "t = " + (180 * k) + "^\\circ")}, ${M("t = " + dg(v))}.`, `Giải đẳng thức bậc nhất.`, `Chuyển vế.`, [`${M("t = " + (180 * k) + " : " + (k + 2) + " = " + fd(v))}.`]),
        S(`${M(W(sub(O, ask)) + " = " + dg(av))}.`, `${DD_CT} ${KB_CT}`, `Góc số ${ask} ${(ask - i) % 2 ? "kề bù với" : "bằng"} ${M(W(sub(O, i)))}.`, [`${M(W(sub(O, ask)) + " = " + dg(av))}.`])], `${M(W(sub(O, ask)) + " = " + dg(av))}.`) };
  });
  // 153 góc gãy: góc này gấp k lần góc kia
  add(10, B10, "Góc gãy với điều kiện tỉ lệ", SGK + B10, r => {
    const n = P(r, ZN), k = R(r, 2, 4), be = R(r, 15, 40), al = k * be;
    if (al > 85 || al + be > 160) return null;
    const sw = P(r, [0, 1]), A1 = sw ? al : be, B1 = sw ? be : al, g = ZIG({ al: A1, be: B1, n }); g.arc(g.A, -A1, 0, 13, "", {}); g.arc(g.B, 0, B1, 13, "?", { k: 2 }); g.arc(g.O, 180 - A1, 180 + B1, 13, (al + be) + "°", { fill: false });
    const [A, B, O, Mn, Nn] = [n.A, n.B, n.O, n.M, n.N], gA = Mn + A + O, gB = Nn + B + O, big = sw ? gA : gB, sm = sw ? gB : gA;
    return { t: "num", q: `Cho ${MP(n.a, n.b)}, ${M(O)} nằm giữa hai đường thẳng (hình vẽ), ${WV(A + O + B, al + be)} và ${M(W(big) + " = " + k + W(sm))}. Tính ${M(W(gB))} (đơn vị: độ).`, a: B1, fig: g.svg(),
      gy: `${M(W(A + O + B) + " = " + W(gA) + " + " + W(gB))}.`, c: { P: g.PT, n, A1, B1, k, sw },
      lg: LG(`Góc gãy bằng tổng hai góc ở hai đầu; kết hợp tỉ số.`, [
        S(`${M(W(gA) + " + " + W(gB) + " = " + dg(al + be))}.`, `${SL_CT} (kẻ ${M(O + "t \\mathbin{//} " + n.a)} nằm trong ${M(W(A + O + B))}).`, `${M(W(A + O + "t") + " = " + W(gA))}, ${M(W("t" + O + B) + " = " + W(gB))}.`, [`Cộng hai góc so le trong.`]),
        S(`${M((k + 1) + W(sm) + " = " + dg(al + be))}, ${M(W(sm) + " = " + dg(be))}, ${M(W(big) + " = " + dg(al))}.`, `Tổng – tỉ.`, `Thay ${M(W(big) + " = " + k + W(sm))}.`, [`${M(W(sm) + " = " + (al + be) + " : " + (k + 1) + " = " + be)}.`])], `${M(W(gB) + " = " + dg(B1))}.`) };
  });
  // 154 hai gương song song – bài toán ngược
  add(10, B10, "Bài toán ngược: tia sáng giữa hai gương song song", SGK + B10, r => {
    const al = R(r, 25, 80), h = 45, [S0, A, B, C] = P(r, [["S", "A", "B", "C"], ["S", "I", "K", "J"], ["M", "A", "B", "C"], ["S", "M", "N", "P"]]), th = 180 - 2 * al;
    const Ap = [0, h], Sp = pol(Ap, 180 + al, 2 * h / Math.sin(rad(al)) * 0.55), Bp = pol(Ap, -al, 2 * h / Math.sin(rad(al))), Cp = pol(Bp, al, 2 * h / Math.sin(rad(al)));
    const lo = Math.min(Sp[0], Ap[0]) - 30, hi = Cp[0] + 30, g = FG(); g.seg([lo, h], [hi, h], { w: 2.4 }).seg([lo, -h], [hi, -h], { w: 2.4 }).txt([hi + 12, h + 5], "a", { it: true }).txt([hi + 12, -h + 5], "b", { it: true });
    g.seg(Sp, Ap).seg(Ap, Bp).seg(Bp, Cp).keep("a-", [lo, h]).keep("a+", [hi, h]).keep("b-", [lo, -h]).keep("b+", [hi, -h]).arc(Ap, 180, 180 + al, 12, "?", {}).arc(Bp, al, 180 - al, 12, th + "°", { fill: false });
    g.pt(S0, Sp, [], 11, 270).pt(A, Ap, [], 12, 90).pt(B, Bp, [], 12, 270).pt(C, Cp, [], 12, 90);
    return { t: "num", q: `Hai gương phẳng song song có mặt gương là ${MP("a", "b")}. Tia sáng ${M(S0 + A)} tới gương ${M("a")} tại ${M(A)}, phản xạ tới gương ${M("b")} tại ${M(B)} rồi phản xạ theo tia ${M(B + C)} (hình vẽ); tia tới và tia phản xạ tạo với mặt gương hai góc bằng nhau. Biết ${WV(A + B + C, th)}. Tính góc tạo bởi tia ${M(S0 + A)} và mặt gương ${M("a")} (đơn vị: độ).`, a: al, fig: g.svg(),
      gy: `Tại ${M(B)}: hai góc bằng nhau hai bên và ${M(W(A + B + C))} ghép thành góc bẹt.`, c: { P: g.PT, S: S0, A, B, C, th },
      lg: LG(`Đặt ${M("t")} là góc giữa ${M(A + B)} và gương ${M("b")}; dùng góc bẹt tại ${M(B)}, góc so le trong và định luật phản xạ.`, [
        S(`${M("2t + " + dg(th) + " = 180^\\circ")} nên ${M("t = " + dg(al))}.`, `Góc bẹt tại ${M(B)}; tia tới, tia phản xạ tạo với gương hai góc bằng nhau.`, `Hai góc ${M("t")} ở hai bên ${M(W(A + B + C))}.`, [`${M("t = (180^\\circ - " + dg(th) + ") : 2 = " + dg(al))}.`]),
        S(`Góc giữa ${M(A + B)} và gương ${M("a")} bằng ${M("t = " + dg(al))} (so le trong), nên góc giữa ${M(S0 + A)} và gương ${M("a")} cũng bằng ${DG(al)}.`, `${SL_CT} Định luật phản xạ (giả thiết).`, `${MP("a", "b")}, cát tuyến ${M(A + B)}.`, [`Đáp số ${DG(al)}.`])], `${DG(al)}.`) };
  });
  // 155 hai đường thẳng cùng vuông góc, tia phân giác từ đáy
  add(10, B10, "Tia phân giác cắt đường vuông góc chung (từ đường thẳng dưới)", SGK + B10, r => {
    const [a, b, c, d] = P(r, [["a", "b", "c", "d"], ["m", "n", "p", "q"]]), [A, B, C, D, E] = P(r, [["A", "B", "C", "D", "E"], ["M", "N", "P", "Q", "K"]]), v = 2 * R(r, 25, 70), h = 45;
    if (Math.abs(v - 90) < 6) return null;
    const lim = 2 * h * Math.tan(rad(v / 2)) - 10, dx = Math.min(R(r, 30, 70) + Math.max(0, -2 * h * Math.cos(rad(v)) / Math.sin(rad(v))), lim); if (dx < 18 || dx + 2 * h * Math.cos(rad(v)) / Math.sin(rad(v)) < 15) return null;
    const Dp = [dx, -h], Cp = pol(Dp, v, 2 * h / Math.sin(rad(v))), Ep = [0, -h + dx * Math.tan(rad(90 - v / 2))], hi = Math.max(dx, Cp[0]) + 45, lo = Math.min(-30, Cp[0] - 30), g = FG();
    g.seg([lo, h], [hi, h]).seg([lo, -h], [hi, -h]).seg([0, h + 28], [0, -h - 25]).line(Dp, v, 25, 2 * h / Math.sin(rad(v)) + 25).seg(Dp, Ep).right([0, h], 270).right([0, -h], 0);
    g.txt([hi + 9, h + 5], a, { it: true }).txt([hi + 9, -h + 5], b, { it: true }).txt([0, h + 37], c, { it: true }).txt(pol(Dp, v, 2 * h / Math.sin(rad(v)) + 33), d, { it: true });
    g.arc(Cp, 180, 180 + v, 12, v + "°", {}).arc(Dp, v, 90 + v / 2, 14, "", { k: 2 }).arc(Dp, 90 + v / 2, 180, 14, "", { k: 2 }).arc(Ep, 270, 270 + v / 2 - 0.0001 + 0, 11, "?", { fill: false });
    g.pt(A, [0, h], [], 12, 135).pt(B, [0, -h], [], 12, 225).pt(C, Cp, [], 12, 60).pt(D, Dp, [], 12, 300).pt(E, Ep, [], 12, 180);
    return { t: "num", q: `Cho ${M(PER(a, c))} tại ${M(A)}, ${M(PER(b, c))} tại ${M(B)}; đường thẳng ${M(d)} cắt ${M(a)}, ${M(b)} lần lượt tại ${M(C)}, ${M(D)}, ${WV(A + C + D, v)}. Tia phân giác của ${M(W(C + D + B))} cắt ${M(c)} tại ${M(E)} (hình vẽ). Tính ${M(W(D + E + B))} (đơn vị: độ).`, a: v / 2, fig: g.svg(),
      gy: `${M(W(A + C + D) + " + " + W(C + D + B) + " = 180^\\circ")}; qua ${M(E)} kẻ tia song song với ${M(b)}.`, c: { P: g.PT, A, B, C, D, E, v },
      lg: LG(`${MP(a, b)} (cùng vuông góc với ${M(c)}); tính ${M(W(C + D + B))}, chia đôi, rồi dùng tia ${M(E + "t \\mathbin{//} " + b)} (hướng về phía ${M(D)}).`, [
        S(`${MP(a, b)} và ${M(W(C + D + B) + " = 180^\\circ - " + dg(v) + " = " + dg(180 - v))}.`, `Hai đường thẳng cùng vuông góc với đường thẳng thứ ba thì song song; ${SL_CT} ${KB_CT}`, `Gọi ${M(D + "y")} là tia đối của tia ${M(D + B)}: ${M(W(C + D + "y") + " = " + W(A + C + D))} (so le trong), kề bù với ${M(W(C + D + B))}.`, [`${M(W(C + D + B) + " = " + dg(180 - v))}.`]),
        sPGh(D + E, C + D + B, E + D + B, 180 - v), sSL(E + D + B, "t" + E + D, 90 - v / 2, E + "t", b),
        S(`${M(W(D + E + B) + " = 90^\\circ - " + dg(90 - v / 2) + " = " + dg(v / 2))}.`, `${M(PER(c, b))}, ${M(PAR(E + "t", b))} nên ${M(W("t" + E + B) + " = 90^\\circ")}; tia ${M(E + D)} nằm giữa ${M(E + "t")}, ${M(E + B)}.`, `Lấy hiệu.`, [`${M(W(D + E + B) + " = " + W("t" + E + B) + " - " + W("t" + E + D) + " = " + dg(v / 2))}.`])], `${M(W(D + E + B) + " = " + dg(v / 2))}.`) };
  });
  // 156 kéo thả: chứng minh hai tia phân giác của hai góc trong cùng phía vuông góc
  add(10, B11, "Điền khuyết chứng minh hai tia phân giác vuông góc", SGK + B11, r => {
    const nm = P(r, BN), w = 2 * R(r, 16, 72), [A, B, I, x, y] = [nm.A, nm.B, nm.I, nm.x, nm.y];
    if (Math.abs(w - 90) < 6) return null;
    const g = BIS2(w, nm); g.ray(g.Ip, 180, 40, { dash: true }).txt(pol(g.Ip, 180, 48), "t", { it: true }).txt(pol(g.Ap, -w - 14, 30), w + "°", { fs: 11 });
    return { t: "fill", q: `Cho ${MP(nm.a, nm.b)}, ${M(A)}, ${M(x)} thuộc ${M(nm.a)}; ${M(B)}, ${M(y)} thuộc ${M(nm.b)}, ${WV(x + A + B, w)}; tia phân giác của ${M(W(x + A + B))} và của ${M(W(A + B + y))} cắt nhau tại ${M(I)} (hình vẽ). Ta có ${M(W(x + A + B) + " + " + W(A + B + y) + " = 180^\\circ")} (hai góc [[1]]) nên ${M(W(I + A + x) + " + " + W(I + B + y) + " = 90^\\circ")}. Kẻ tia ${M(I + "t \\mathbin{//} " + nm.a)} thì ${M(W(A + I + "t") + " = " + W(I + A + x))}, ${M(W("t" + I + B) + " = " + W(I + B + y))} (các cặp góc [[2]]), nên ${M(W(A + I + B))} = [[3]].`,
      slots: ["trong cùng phía", "so le trong", M(dg(90))], extra: ["đối đỉnh", "đồng vị", M(dg(180))], fig: g.svg(), gy: `Hai góc nằm giữa hai đường thẳng, cùng phía cát tuyến ${M(A + B)} thì bù nhau.`, c: { P: g.PT, nm, w },
      lg: LG(`Hai góc trong cùng phía bù nhau; nửa tổng là ${DG(90)}; đường phụ ${M(I + "t")} chuyển hai nửa góc về đỉnh ${M(I)}.`, [
        S(`${M(W(x + A + B))}, ${M(W(A + B + y))}: hai góc trong cùng phía (bù nhau).`, `${SL_CT} ${KB_CT}`, `Hai góc cùng nằm giữa ${M(nm.a)}, ${M(nm.b)} và cùng phía với ${M(A + B)}.`, [`Ô 1: trong cùng phía.`]),
        S(`Các cặp góc so le trong.`, SL_CT, `${M(I + "t")} song song với ${M(nm.a)} và ${M(nm.b)}.`, [`Ô 2: so le trong.`]), S(`${M(W(A + I + B) + " = 90^\\circ")}.`, `Cộng góc.`, `Tia ${M(I + "t")} nằm giữa ${M(I + A)}, ${M(I + B)}.`, [`Ô 3: ${DG(90)}.`])], `Ô 1: trong cùng phía; ô 2: so le trong; ô 3: ${DG(90)}.`) };
  });
  // 157 đúng/sai: đỉnh nằm ngoài dải – a có song song với b?
  add(10, B9, "Chứng minh song song khi đỉnh góc nằm ngoài dải", SGK + B9, r => {
    const n = P(r, ZN), al = R(r, 65, 130), be = R(r, 25, 60), tr = P(r, [0, 1]), ga0 = al - be, ga = tr ? ga0 : ga0 + P(r, [-10, -8, 8, 10]), h = 40;
    if (ga0 < 15 || ga < 10) return null;
    const A = [0, h], O = pol(A, al, 46), dOB = al + 180 - ga, s = (O[1] + h) / -Math.sin(rad(dOB)), B = pol(O, dOB, s), psi = (dOB - 180) - be;
    const lo = Math.min(A[0], B[0], O[0]) - 55, hi = Math.max(A[0], B[0], O[0]) + 60, g = FG(), cb = Math.cos(rad(psi));
    g.seg([lo, h], [hi, h]).line(B, psi, (B[0] - lo) / cb, (hi - B[0]) / cb).seg(O, B).seg(A, O).txt([hi + 9, h + 5], n.a, { it: true }).txt(pol(B, psi, (hi - B[0]) / cb + 9), n.b, { it: true });
    g.keep("a-", [lo, h]).keep("a+", [hi, h]).keep("b-", pol(B, psi + 180, (B[0] - lo) / cb)).keep("b+", pol(B, psi, (hi - B[0]) / cb));
    g.pt(n.M, [hi - 20, h], [0, 180], 11, 270).pt(n.N, pol(B, psi, (hi - B[0]) / cb - 20), [0, 180], 11, 270).pt(n.A, A, [0, 180, al], 12, 300).pt(n.B, B, [0, 180, dOB - 180], 12, 260).pt(n.O, O, [al + 180, dOB, 180], 12, 60);
    g.arc(A, 0, al, 12, al + "°", {}); g.arc(B, psi, dOB - 180, 14, be + "°", { k: 2 }); g.arc(O, dOB, 180 + al, 16, ga + "°", { fill: false });
    const [A_, B_, O_, M_, N_] = [n.A, n.B, n.O, n.M, n.N];
    return { t: "tf", q: `Cho hình vẽ: ${M(A_)}, ${M(M_)} thuộc ${M(n.a)}; ${M(B_)}, ${M(N_)} thuộc ${M(n.b)}; ${M(O_)} nằm ngoài phần mặt phẳng giữa hai đường thẳng; ${WV(M_ + A_ + O_, al)}, ${WV(N_ + B_ + O_, be)}, ${WV(A_ + O_ + B_, ga)}. Khẳng định: "${MP(n.a, n.b)}". Đúng hay sai?`, a: !!tr, fig: g.svg(),
      gy: `Kẻ ${M(O_ + "t \\mathbin{//} " + n.a)} (hướng sang trái) rồi so sánh ${M(W("t" + O_ + B_))} với ${M(W(N_ + B_ + O_))}.`, c: { P: g.PT, n, al, be, ga },
      lg: LG(`Tia ${M(O_ + "t")} song song với ${M(n.a)}: ${M(W("t" + O_ + A_) + " = " + dg(al))} (so le trong), suy ra ${M(W("t" + O_ + B_) + " = " + dg(al) + " - " + dg(ga) + " = " + dg(al - ga))}.`, [sSL(M_ + A_ + O_, "t" + O_ + A_, al, O_ + "t", n.a), sDiff("t" + O_ + B_, "t" + O_ + A_, A_ + O_ + B_, al, ga, O_ + B_),
        tr ? S(`${M(W("t" + O_ + B_) + " = " + W(N_ + B_ + O_) + " = " + dg(be))} (so le trong) nên ${M(O_ + "t \\mathbin{//} " + n.b)}, do đó ${MP(n.a, n.b)}.`, `${DH_CT} Hai đường thẳng cùng song song với đường thẳng thứ ba thì song song.`, `Cặp góc so le trong bằng nhau.`, [`${MP(n.a, n.b)}.`])
          : S(`${M(dg(al - ga) + " \\ne " + dg(be))} nên ${M(n.b)} không song song với ${M(O_ + "t")}, do đó không song song với ${M(n.a)}.`, `Nếu ${MP(n.a, n.b)} thì ${M(O_ + "t \\mathbin{//} " + n.b)} và hai góc so le trong phải bằng nhau.`, `So sánh hai góc.`, [`Khẳng định sai.`])], tr ? `ĐÚNG.` : `SAI.`) };
  });
  // 158 chọn số cặp góc so le trong trong hình có hai cát tuyến song song
  add(10, B9, "Đếm cặp góc so le trong trong lưới đường thẳng", SGK + B9, r => {
    const k = R(r, 2, 3), m = R(r, 2, 3), phi = R(r, 40, 140), g = GRID(k, m, phi), av = 2 * (m * k * (k - 1) / 2 + k * m * (m - 1) / 2);
    if (Math.abs(phi - 90) < 10) return null;
    const o = [av, av / 2, 2 * av, av + 2 * k].map(String), uo = [...new Set(o)]; while (uo.length < 4) uo.push(String(+uo[uo.length - 1] + 2));
    return { t: "mc", q: `Cho ${k} đường thẳng nằm ngang song song với nhau và ${m} đường thẳng xiên song song với nhau (hình vẽ, hai họ cắt nhau theo góc ${DG(phi)}). Chỉ xét các cặp góc so le trong tạo bởi hai đường thẳng song song với một đường thẳng thuộc họ kia. Có bao nhiêu cặp góc so le trong như vậy?`, a: uo[0], d: uo.slice(1, 4), fig: g.svg(),
      gy: `Mỗi cặp hai đường thẳng cùng họ với một cát tuyến thuộc họ kia cho 2 cặp góc so le trong.`, c: { P: g.PT, k, m },
      lg: LG(`Chọn một cặp đường thẳng song song (cùng họ) và một cát tuyến (họ kia): mỗi lựa chọn cho 2 cặp góc so le trong.`, [
        S(`Cặp ngang × cát tuyến xiên: ${M("\\dfrac{" + k + "(" + k + " - 1)}{2} \\cdot " + m + " = " + m * k * (k - 1) / 2)}; cặp xiên × cát tuyến ngang: ${M("\\dfrac{" + m + "(" + m + " - 1)}{2} \\cdot " + k + " = " + k * m * (m - 1) / 2)}.`, `Số cặp chọn từ ${M("k")} đường thẳng: ${M("\\dfrac{k(k-1)}{2}")}.`, `Đếm theo hai trường hợp.`, [`Tổng số hình "hai đường thẳng song song bị một cát tuyến cắt": ${m * k * (k - 1) / 2 + k * m * (m - 1) / 2}.`]),
        S(`Số cặp góc so le trong: ${M("2 \\cdot " + (m * k * (k - 1) / 2 + k * m * (m - 1) / 2) + " = " + av)}.`, `Mỗi hình như vậy có 2 cặp góc so le trong.`, `Nhân 2.`, [`${av}.`])], `Chọn ${av}.`) };
  });
  // 159 hai góc có hai cặp cạnh song song ngược hướng
  add(10, B10, "Hai góc có hai cặp cạnh song song ngược hướng", SGK + B10, r => {
    const [O, O2] = P(r, [["O", "O'"], ["A", "B"], ["M", "N"], ["I", "K"], ["E", "F"]]), v = R(r, 25, 155), dx = R(r, 110, 140), dy = R(r, -10, 30);
    if (Math.abs(v - 90) < 8) return null;
    const g = FG(), P1 = [0, 0], P2 = [dx, dy]; g.ray(P1, 0, 75).ray(P1, v, 65).ray(P2, 180, 70).ray(P2, v + 180, 60);
    g.txt([83, 5], "x", { it: true }).txt(pol(P1, v, 74), "y", { it: true }).txt([dx - 78, dy + 5], "x'", { it: true }).txt(pol(P2, v + 180, 69), "y'", { it: true });
    g.keep("x", [75, 0]).keep("y", pol(P1, v, 65)).keep("x'", [dx - 70, dy]).keep("y'", pol(P2, v + 180, 60)).arc(P1, 0, v, 13, v + "°", {}).arc(P2, 180, 180 + v, 13, "?", { k: 2 }).pt(O, P1, [0, v], 12).pt(O2, P2, [180, v + 180], 12);
    return { t: "num", q: `Cho ${WV("x" + O + "y", v)}. Vẽ ${M(W("x'" + O2 + "y'"))} sao cho tia ${M(O2 + "x'")} song song, ngược hướng với tia ${M(O + "x")} và tia ${M(O2 + "y'")} song song, ngược hướng với tia ${M(O + "y")} (hình vẽ). Tính ${M(W("x'" + O2 + "y'"))} (đơn vị: độ).`, a: v, fig: g.svg(),
      gy: `Lấy tia đối của cả hai cạnh của ${M(W("x'" + O2 + "y'"))}.`, c: { P: g.PT, O, O2, v },
      lg: LG(`Tia đối ${M(O2 + "x''")}, ${M(O2 + "y''")} của hai cạnh cùng hướng với ${M(O + "x")}, ${M(O + "y")}; ${M(W("x''" + O2 + "y''"))} vừa bằng ${M(W("x" + O + "y"))}, vừa đối đỉnh với ${M(W("x'" + O2 + "y'"))}.`, [
        S(`${M(W("x''" + O2 + "y''") + " = " + W("x" + O + "y") + " = " + dg(v))}.`, `Hai góc có cạnh tương ứng song song cùng hướng thì bằng nhau (hai lần góc đồng vị).`, `${M(O2 + "x''")} cùng hướng ${M(O + "x")}, ${M(O2 + "y''")} cùng hướng ${M(O + "y")}.`, [`${M(W("x''" + O2 + "y''") + " = " + dg(v))}.`]),
        sDD("x''" + O2 + "y''", "x'" + O2 + "y'", v)], `${M(W("x'" + O2 + "y'") + " = " + dg(v))}.`) };
  });
  // 160 a // b: quan hệ tổng hai góc gấp k lần góc thứ ba
  add(10, B10, "Quan hệ giữa các góc tạo bởi cát tuyến với hai đường thẳng song song", SGK + B10, r => {
    const [a, b, c] = P(r, LNS), [A, B] = P(r, NMS); let i, j, l, k, x, tries = 0;
    do { i = R(r, 1, 4); j = R(r, 1, 4); l = R(r, 1, 4); k = R(r, 2, 4); const a1 = (i % 2 ? 1 : -1) + (j % 2 ? 1 : -1), b1 = (i % 2 ? 0 : 180) + (j % 2 ? 0 : 180), a2 = l % 2 ? 1 : -1, b2 = l % 2 ? 0 : 180; x = (a1 - k * a2) ? (k * b2 - b1) / (a1 - k * a2) : 0; tries++; }
    while (!(Number.isInteger(x) && x >= 25 && x <= 155 && Math.abs(x - 90) > 9 && x % 5 === 0) && tries < 400);
    if (tries >= 400) return null;
    const phi = x, kk = R(r, 1, 4), g = TR({ phi, n: { a, b, c, A, B }, mk: [["A", i, ""], ["B", j, "", { k: 2 }], ["B", l, "", { fill: false, r: 17 }]] }), ak = angA(phi, kk), e = t => t % 2 ? "t" : "(180^\\circ - t)";
    return { t: "num", q: `Cho hình vẽ, ${MP(a, b)} và ${M(W(sub(A, i)) + " + " + W(sub(B, j)) + " = " + k + W(sub(B, l)))}. Tính ${M(W(sub(A, kk)))} (đơn vị: độ).`, a: ak, fig: g.svg(),
      gy: `Đặt ${M(W(sub(A, 1)) + " = t")}: góc số lẻ bằng ${M("t")}, góc số chẵn bằng ${M("180^\\circ - t")}.`, c: { P: g.PT, A, B, i, j, l, k, kk },
      lg: LG(`Biểu diễn mọi góc qua ${M("t = " + W(sub(A, 1)))} (đối đỉnh, kề bù, đồng vị), rồi giải đẳng thức.`, [
        S(`Góc số lẻ bằng ${M("t")}, góc số chẵn bằng ${M("180^\\circ - t")}.`, `${DD_CT} ${KB_CT} ${DV_CT}`, `Áp dụng tại ${M(A)} rồi chuyển sang ${M(B)}.`, [`${M(W(sub(A, i)) + " = " + e(i))}, ${M(W(sub(B, j)) + " = " + e(j))}, ${M(W(sub(B, l)) + " = " + e(l))}.`]),
        S(`${M(e(i) + " + " + e(j) + " = " + k + " \\cdot " + e(l))}, nên ${M("t = " + dg(phi))}.`, `Giải đẳng thức bậc nhất.`, `Phá ngoặc, chuyển vế.`, [`${M("t = " + dg(phi))}.`, `Kiểm tra lại: ${M(fd(angA(phi, i)) + " + " + fd(angB(phi, j)) + " = " + (angA(phi, i) + angB(phi, j)) + " = " + k + " \\cdot " + fd(angB(phi, l)))}.`]),
        S(`${M(W(sub(A, kk)) + " = " + dg(ak))}.`, `Góc số ${kk} là góc số ${kk % 2 ? "lẻ" : "chẵn"}.`, `Thay ${M("t")}.`, [`${M(W(sub(A, kk)) + " = " + dg(ak))}.`])], `${M(W(sub(A, kk)) + " = " + dg(ak))}.`) };
  });
  /* một số mẫu trả lời ngắn được chuyển sang trắc nghiệm (3 nhiễu là sai lầm điển hình: nhầm bù, nhầm phụ, lệch 10°, nhân đôi) */
  const MCX = new Set([7, 13, 34, 47, 60, 61, 64, 77, 94, 113, 31, 66]);
  MAU.forEach((m, i) => { if (!MCX.has(i + 1)) return; const f0 = m.f; m.f = r => { const q = f0(r); if (q.t !== "num") return q; const v = +q.a;
    q.t = "mc"; q.a = ODG(v); q.d = ds3(v, [180 - v, Math.abs(90 - v), v + 10, v - 10, 2 * v]); q.lg = q.lg.replace(/\nKết luận: ([^\n]*)$/, "\nKết luận: Chọn $1"); return q; }; });
  /* ======================= ĐĂNG KÝ VÀO GAME ======================= */
  const LOP = "7", CH = 2, TEN_CH = "Chương III. Góc và đường thẳng song song", TEN_NGAN = "Góc và đường thẳng song song";
  MAU.forEach((m, i) => {
    m.id = LOP + "." + (CH + 1) + "." + String(i + 1).padStart(3, "0");
    m.g = r => { const q = m.f(r); delete q.c; q.tag = { lop: LOP, chuong: TEN_CH, bai: m.bai, dang: m.dang, muc: m.lv <= 3 ? "NB" : m.lv <= 6 ? "TH" : m.lv <= 9 ? "VD" : "VDC", canh_gioi: m.lv, nguon: m.nguon, mau: m.id }; return q; };
  });
  window.VGTT_VDC = window.VGTT_VDC || {};
  window.VGTT_VDC[LOP + "-" + CH] = MAU;
  const L = Array.from({ length: 10 }, () => []); MAU.forEach(m => L[m.lv - 1].push(m.g));
  const BAO = [
    `Hai góc kề bù: $\\widehat{xOz} + \\widehat{zOy} = 180^\\circ$; hai góc đối đỉnh thì bằng nhau.`,
    `Tia $Ot$ là tia phân giác của $\\widehat{xOy}$: $\\widehat{xOt} = \\widehat{tOy} = \\dfrac{1}{2}\\widehat{xOy}$.`,
    `Dấu hiệu: một cặp góc so le trong (hoặc đồng vị) bằng nhau thì $a \\mathbin{//} b$; $a \\perp c,\\ b \\perp c$ thì $a \\mathbin{//} b$.`,
    `$a \\mathbin{//} b$: hai góc so le trong bằng nhau, hai góc đồng vị bằng nhau; $c \\perp a$ thì $c \\perp b$.`,
    `Tiên đề Euclid: qua điểm $M \\notin a$ chỉ có một đường thẳng song song với $a$; $a \\mathbin{//} c,\\ b \\mathbin{//} c$ thì $a \\mathbin{//} b$.`
  ];
  const G = window.GAME_DE = window.GAME_DE || {};
  if (!(G[LOP] && G[LOP][CH])) G[LOP] = Object.assign(G[LOP] || {}, { [CH]: { ten: TEN_NGAN, lv: L, bao: BAO } });
})();
