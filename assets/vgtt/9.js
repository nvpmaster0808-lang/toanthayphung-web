/* Vạn Giới Toán Tiên – gói câu hỏi mở rộng LỚP 9 (Long Môn Giới)
   Chương II. Phương trình và bất phương trình bậc nhất một ẩn; Chương III. Căn bậc hai và căn bậc ba (SGK Kết nối tri thức 9)
   Lớp 9: không dùng dấu ⇔, ⇒ – mỗi bước xuống dòng. */
(function () {
  "use strict";
  const { R, RN, P, SH, gcd, F, Fv, M, PL, sg, par, uniq } = window.VGH;
  const lin = (a, b) => PL([[a, "x"], [b, ""]]);
  const sgn = x => (x < 0 ? "- " + -x : "+ " + x);
  /* ======================= CHƯƠNG II ======================= */
  const L2 = [
    [ // 1. phương trình bậc nhất
      r => { const a = RN(r, -9, 9), x = RN(r, -12, 12), b = RN(r, -30, 30), c = a * x + b;
        return { t: "num", q: `Giải phương trình ${M(lin(a, b) + " = " + c)}.`, a: x,
          lg: `Bước 1: Chuyển vế: ${M(PL([[a, "x"]]) + " = " + c + " " + sgn(-b) + " = " + (c - b))}.\nBước 2: ${M("x = " + (c - b) + " : " + par(a) + " = " + x)}.\nKết luận: ${M("x = " + x)}.` }; },
      r => { const a = R(r, 2, 9), b = RN(r, -20, 20); let c = RN(r, -20, 20); const v = Fv(c - b, a);
        return { t: "num", q: `Giải phương trình ${M(lin(a, b) + " = " + c)} (ghi phân số dạng a/b nếu cần).`, a: v,
          lg: `Bước 1: ${M(a + "x = " + c + " " + sgn(-b) + " = " + (c - b))}.\nBước 2: ${M("x = " + F(c - b, a))}.\nKết luận: ${M("x = " + F(c - b, a))}.` }; }
    ],
    [ // 2. phương trình tích
      r => { const p = RN(r, -9, 9), a = R(r, 1, 5); let q = RN(r, -12, 12); const x2 = F(-q, a);
        return { t: "num", q: `Tính **tổng** các nghiệm của phương trình ${M("(x " + sgn(-p) + ")(" + lin(a, q) + ") = 0")} (ghi phân số dạng a/b nếu cần).`, a: Fv(p * a - q, a),
          lg: `Bước 1: Phương trình tích: ${M("x " + sgn(-p) + " = 0")} hoặc ${M(lin(a, q) + " = 0")}.\nBước 2: ${M("x = " + p)} hoặc ${M("x = " + x2)}.\nBước 3: Tổng các nghiệm: ${M(p + " + " + (x2.startsWith("-") ? "(" + x2 + ")" : x2) + " = " + F(p * a - q, a))}.\nKết luận: ${M(F(p * a - q, a))}.` }; },
      r => { const a = RN(r, -8, 8); let b = RN(r, -8, 8); while (b === a) b = RN(r, -8, 8); const good = M("S = \\{" + Math.min(a, b) + "; " + Math.max(a, b) + "\\}");
        return { t: "mc", q: `Tập nghiệm của phương trình ${M("x^2 " + sgn(-(a + b)) + "x " + sgn(a * b) + " = 0")} là`, a: good, d: uniq(good, [M("S = \\{" + Math.min(-a, -b) + "; " + Math.max(-a, -b) + "\\}"), M("S = \\{" + a + "\\}"), M("S = \\{" + (a + b) + "; " + (a * b) + "\\}"), M("S = \\{" + b + "\\}")]),
          lg: `Bước 1: Phân tích: ${M("x^2 " + sgn(-(a + b)) + "x " + sgn(a * b) + " = (x " + sgn(-a) + ")(x " + sgn(-b) + ")")}.\nBước 2: ${M("x = " + a)} hoặc ${M("x = " + b)}.\nKết luận: ${good}.` }; }
    ],
    [ // 3. điều kiện xác định
      r => { const a = RN(r, -9, 9); let b = RN(r, -9, 9); while (b === a) b = RN(r, -9, 9); const good = M("x \\ne " + a + " \\text{ và } x \\ne " + b);
        return { t: "mc", q: `Điều kiện xác định của phương trình ${M("\\dfrac{3}{x " + sgn(-a) + "} + \\dfrac{x}{x " + sgn(-b) + "} = 2")} là`, a: good, d: [M("x \\ne " + -a + " \\text{ và } x \\ne " + -b), M("x \\ne " + a), M("x \\ne 0")],
          lg: `Bước 1: Các mẫu phải khác 0: ${M("x " + sgn(-a) + " \\ne 0")} và ${M("x " + sgn(-b) + " \\ne 0")}.\nKết luận: ${good}.` }; },
      r => { const a = RN(r, -6, 6), ok = r() < 0.5, x = ok ? a + RN(r, -5, 5) : a;
        return { t: "tf", q: `${M("x = " + x)} có thể là nghiệm của phương trình ${M("\\dfrac{x + 1}{x " + sgn(-a) + "} = 5")}.`, a: x !== a && (x + 1) === 5 * (x - a),
          lg: `Bước 1: Điều kiện xác định: ${M("x \\ne " + a)}.\nBước 2: Thay ${M("x = " + x)}: ${x === a ? "mẫu bằng 0, không thỏa điều kiện xác định" : "vế trái bằng " + M(F(x + 1, x - a)) + (x + 1 === 5 * (x - a) ? " = 5" : " \\ne 5")}.\nKết luận: Khẳng định ${x !== a && (x + 1) === 5 * (x - a) ? "ĐÚNG" : "SAI"}.` }; }
    ],
    [ // 4. phương trình chứa ẩn ở mẫu
      r => { const a = R(r, 1, 6); let x = RN(r, -10, 10); if (x === -a) x += 1; const m = R(r, 2, 5), rhs = m * (x + a) - x;
        return { t: "num", q: `Giải phương trình ${M("\\dfrac{x " + sgn(rhs) + "}{x + " + a + "} = " + m)}.`, a: x,
          lg: `Bước 1: ĐKXĐ: ${M("x \\ne -" + a)}.\nBước 2: Khử mẫu: ${M("x " + sgn(rhs) + " = " + m + "(x + " + a + ")")}\n${M("x " + sgn(rhs) + " = " + m + "x + " + m * a)}\n${M((m - 1) + "x = " + (rhs - m * a))}\n${M("x = " + x)} (thỏa mãn ĐKXĐ).\nKết luận: ${M("x = " + x)}.` }; },
      r => { const a = R(r, 2, 9), c = R(r, 1, 6);
        return { t: "num", q: `Giải phương trình ${M("\\dfrac{" + c + "}{x} = \\dfrac{" + (c + a) + "}{x + " + a + "}")}.`, a: c,
          lg: `Bước 1: ĐKXĐ: ${M("x \\ne 0")} và ${M("x \\ne -" + a)}.\nBước 2: Nhân chéo: ${M(c + "(x + " + a + ") = " + (c + a) + "x")}\n${M(c + "x + " + c * a + " = " + (c + a) + "x")}\n${M(a + "x = " + c * a)}\n${M("x = " + c)} (thỏa mãn ĐKXĐ).\nKết luận: ${M("x = " + c)}.` }; }
    ],
    [ // 5. bất đẳng thức – tính chất
      r => { const a = RN(r, -9, 9), b = a + R(r, 1, 9), c = RN(r, -6, 6), kind = P(r, [0, 1, 2]);
        const st = [[`${a} + ${par(c)} < ${b} + ${par(c)}`, true], [`${a} \\cdot ${par(c)} < ${b} \\cdot ${par(c)}`, c > 0], [`-${par(a)} > -${par(b)}`, true]][kind];
        return { t: "tf", q: `Biết ${M(a + " < " + b)}. Bất đẳng thức ${M(st[0])} đúng hay sai?`, a: st[1],
          lg: `Bước 1: Cộng cùng một số vào hai vế: giữ nguyên chiều; nhân với số dương: giữ nguyên chiều; nhân với số âm: **đổi chiều**.\nBước 2: ${kind === 0 ? "Cộng " + c + " vào hai vế" : kind === 1 ? "Nhân hai vế với " + c + (c > 0 ? " > 0" : " < 0") : "Nhân hai vế với −1 < 0, đổi chiều"}.\nKết luận: Khẳng định ${st[1] ? "ĐÚNG" : "SAI"}.` }; },
      r => { const a = RN(r, -20, 20), b = RN(r, -20, 20), k = RN(r, -5, 5); const good = M((k * a) + (k > 0 ? " < " : " > ") + (k * b));
        const lo = Math.min(a, b), hi = Math.max(a, b); if (lo === hi) return { t: "tf", q: `Với mọi số thực ${M("a")}, ta có ${M("a^2 \\ge 0")}.`, a: true, lg: "Bước 1: Bình phương của một số luôn không âm.\nKết luận: ĐÚNG." };
        return { t: "mc", q: `Cho ${M("a < b")}. Với ${M("a = " + lo + ", b = " + hi)} và ${M("k = " + k)}, khẳng định nào đúng?`, a: M((k * lo) + (k > 0 ? " < " : " > ") + (k * hi)), d: [M((k * lo) + (k > 0 ? " > " : " < ") + (k * hi)), M((k * lo) + " = " + (k * hi)), M((lo + k) + " > " + (hi + k))],
          lg: `Bước 1: Nhân hai vế của ${M(lo + " < " + hi)} với ${k} ${k > 0 ? "(dương) giữ nguyên chiều" : "(âm) đổi chiều"}.\nKết luận: ${M((k * lo) + (k > 0 ? " < " : " > ") + (k * hi))}.` }; }
    ],
    [ // 6. bất phương trình bậc nhất
      r => { const a = RN(r, -7, 7), b = RN(r, -20, 20), c = RN(r, -20, 20), sym = P(r, [">", "<", "\\ge", "\\le"]); const rev = a < 0; const op = rev ? { ">": "<", "<": ">", "\\ge": "\\le", "\\le": "\\ge" }[sym] : sym; const v = F(c - b, a); const good = M("x " + op + " " + v);
        const flip = { ">": "<", "<": ">", "\\ge": "\\le", "\\le": "\\ge" };
        return { t: "mc", q: `Nghiệm của bất phương trình ${M(lin(a, b) + " " + sym + " " + c)} là`, a: good, d: uniq(good, [M("x " + flip[op] + " " + v), M("x " + op + " " + F(c + b, a)), M("x " + flip[op] + " " + F(c + b, a)), M("x " + op + " " + F(b - c, a))]),
          lg: `Bước 1: ${M(PL([[a, "x"]]) + " " + sym + " " + (c - b))}.\nBước 2: Chia hai vế cho ${a}${rev ? " (số âm nên **đổi chiều**)" : " (số dương, giữ nguyên chiều)"}: ${good}.\nKết luận: ${good}.` }; },
      r => { const a = R(r, 2, 6), b = RN(r, -15, 15), c = RN(r, -15, 15); const t = (c - b) / a; const x = Math.floor(t) + 1;
        return { t: "num", q: `Tìm **nghiệm nguyên nhỏ nhất** của bất phương trình ${M(lin(a, b) + " > " + c)}.`, a: x,
          lg: `Bước 1: ${M(a + "x > " + (c - b))}\n${M("x > " + F(c - b, a))}.\nBước 2: Số nguyên nhỏ nhất lớn hơn ${M(F(c - b, a))} là ${x}.\nKết luận: ${x}.` }; }
    ],
    [ // 7. giải bài toán bằng cách lập phương trình
      r => { const v1 = R(r, 30, 50), d = R(r, 5, 15), v2 = v1 + d, t = P(r, [2, 3, 4]); const S = v1 * t; // ô tô đi và về
        return { t: "num", q: `Một ô tô đi từ A đến B với vận tốc ${M(v1)} km/h và quay về với vận tốc ${M(v2)} km/h, thời gian về ít hơn thời gian đi ${M(F(S * d, v1 * v2))} giờ. Tính quãng đường AB (km).`, a: S,
          lg: `Bước 1: Gọi quãng đường AB là ${M("x")} (km, ${M("x > 0")}): ${M("\\dfrac{x}{" + v1 + "} - \\dfrac{x}{" + v2 + "} = " + F(S * d, v1 * v2))}.\nBước 2: ${M("\\dfrac{" + d + "x}{" + v1 * v2 + "} = " + F(S * d, v1 * v2))}\n${M("x = " + S)} (thỏa mãn).\nKết luận: AB = ${S} km.` }; },
      r => { const x = R(r, 10, 40), k = R(r, 2, 4), d = R(r, 5, 20); const tot = x + k * x + d;
        return { t: "num", q: `Hai lớp quyên góp được tổng cộng ${M(tot)} quyển sách. Số sách lớp 9B gấp ${M(k)} lần lớp 9A rồi cộng thêm ${M(d)} quyển. Lớp 9A quyên góp được bao nhiêu quyển?`, a: x,
          lg: `Bước 1: Gọi số sách lớp 9A là ${M("x")} (quyển, ${M("x \\in \\mathbb N^*")}); lớp 9B: ${M(k + "x + " + d)}.\nBước 2: ${M("x + " + k + "x + " + d + " = " + tot)}\n${M((k + 1) + "x = " + (tot - d))}\n${M("x = " + x)}.\nKết luận: Lớp 9A quyên góp ${x} quyển.` }; }
    ],
    [ // 8. bất phương trình thực tế
      r => { const fee = R(r, 2, 6) * 10, per = R(r, 5, 15), money = R(r, 15, 40) * 10; const n = Math.floor((money - fee) / per);
        return { t: "num", q: `Một bạn có ${M(money)} nghìn đồng, gửi xe hết ${M(fee)} nghìn đồng, số tiền còn lại mua vở giá ${M(per)} nghìn đồng/quyển. Bạn mua được **nhiều nhất** bao nhiêu quyển vở?`, a: n,
          lg: `Bước 1: Gọi số vở là ${M("x \\in \\mathbb N")}: ${M(fee + " + " + per + "x \\le " + money)}.\nBước 2: ${M(per + "x \\le " + (money - fee))}\n${M("x \\le " + F(money - fee, per))}.\nKết luận: Nhiều nhất ${n} quyển.` }; },
      r => { const base = R(r, 50, 120), per = R(r, 2, 6) * 5, need = base + R(r, 3, 15) * per + R(r, 1, per - 1); const n = Math.ceil((need - base) / per);
        return { t: "num", q: `Một cửa hàng có lãi ${M(base)} nghìn đồng mỗi ngày từ khách quen; mỗi sản phẩm bán thêm lãi ${M(per)} nghìn đồng. Cần bán thêm **ít nhất** bao nhiêu sản phẩm để lãi trong ngày không dưới ${M(need)} nghìn đồng?`, a: n,
          lg: `Bước 1: Gọi số sản phẩm bán thêm là ${M("x \\in \\mathbb N")}: ${M(base + " + " + per + "x \\ge " + need)}.\nBước 2: ${M("x \\ge " + F(need - base, per))}.\nKết luận: Ít nhất ${n} sản phẩm.` }; }
    ],
    [ // 9. phương trình đưa về phương trình tích
      r => { const a = RN(r, -7, 7); let b = RN(r, -7, 7); while (b === a) b = RN(r, -7, 7); const k = R(r, 2, 5);
        return { t: "num", q: `Tính tổng các nghiệm của phương trình ${M(k + "(x " + sgn(-a) + ")^2 = (x " + sgn(-a) + ")(" + k + "x " + sgn(-k * b) + ")")}.`, a,
          lg: `Bước 1: Chuyển vế, đặt nhân tử chung ${M("(x " + sgn(-a) + ")")}: ${M("(x " + sgn(-a) + ")\\left[" + k + "(x " + sgn(-a) + ") - (" + k + "x " + sgn(-k * b) + ")\\right] = 0")}\n${M("(x " + sgn(-a) + ") \\cdot " + par(k * (b - a)) + " = 0")}.\nBước 2: Vì ${M(k * (b - a) + " \\ne 0")} nên ${M("x = " + a)}.\nKết luận: Phương trình có một nghiệm ${M("x = " + a)}, tổng bằng ${a}.` }; },
      r => { const a = RN(r, -6, 6), b = RN(r, -6, 6), c = RN(r, -6, 6); const roots = [...new Set([a, b, c])];
        return { t: "num", q: `Phương trình ${M("(x " + sgn(-a) + ")(x " + sgn(-b) + ")(x " + sgn(-c) + ") = 0")} có bao nhiêu nghiệm phân biệt?`, a: roots.length,
          lg: `Bước 1: Tích bằng 0 khi một trong các thừa số bằng 0: ${M("x = " + a)}; ${M("x = " + b)}; ${M("x = " + c)}.\nBước 2: Các giá trị khác nhau: ${roots.join("; ")}.\nKết luận: ${roots.length} nghiệm phân biệt.` }; }
    ],
    [ // 10. điểm 10 – bất phương trình chứa tham số / hệ bất phương trình
      r => { const a = RN(r, -10, 10), w = R(r, 3, 9), b = a + w; const cnt = b - a - 1;
        return { t: "num", q: `Có bao nhiêu số nguyên ${M("x")} thỏa mãn đồng thời ${M("2x " + sgn(-2 * a) + " > 0")} và ${M("x " + sgn(-b) + " < 0")}?`, a: cnt,
          lg: `Bước 1: ${M("2x " + sgn(-2 * a) + " > 0")}\n${M("x > " + a)}.\nBước 2: ${M("x " + sgn(-b) + " < 0")}\n${M("x < " + b)}.\nBước 3: ${M(a + " < x < " + b)}: các số nguyên ${Array.from({ length: cnt }, (_, i) => a + 1 + i).join("; ")}.\nKết luận: ${cnt} số nguyên.` }; },
      r => { const k = R(r, 2, 6), x0 = RN(r, -6, 6), c = RN(r, -10, 10); const m = k * x0 + c;
        return { t: "num", q: `Tìm ${M("m")} để phương trình ${M(k + "x " + sgn(c) + " = m")} có nghiệm ${M("x = " + x0)}.`, a: m,
          lg: `Bước 1: Thay ${M("x = " + x0)} vào phương trình: ${M(k + " \\cdot " + par(x0) + " " + sgn(c) + " = m")}.\nKết luận: ${M("m = " + m)}.` }; }
    ]
  ];
  const BAO2 = ["$ax + b = 0$ $(a \\ne 0)$ có nghiệm duy nhất $x = -\\dfrac ba$",
    "$A \\cdot B = 0$ khi $A = 0$ hoặc $B = 0$",
    "Phương trình chứa ẩn ở mẫu: tìm ĐKXĐ → quy đồng, khử mẫu → giải → **đối chiếu ĐKXĐ**",
    "Nhân (chia) hai vế bất phương trình với số âm thì **đổi chiều**",
    "Lập phương trình: chọn ẩn + điều kiện → biểu diễn các đại lượng → lập, giải → đối chiếu, trả lời"];

  /* ======================= CHƯƠNG III ======================= */
  const NSQ = [2, 3, 5, 6, 7, 10, 11, 13, 14, 15];
  const L3 = [
    [ // 1. √(A²) = |A|
      r => { const a = RN(r, -25, 25); return { t: "num", q: `Tính ${M("\\sqrt{" + par(a) + "^2}")}.`, a: Math.abs(a),
        lg: `Bước 1: ${M("\\sqrt{A^2} = |A|")}.\nKết luận: ${M("\\sqrt{" + par(a) + "^2} = |" + a + "| = " + Math.abs(a))}.` }; },
      r => { const a = P(r, NSQ), k = R(r, 2, 5); return { t: "mc", q: `Rút gọn ${M("\\sqrt{(" + k + " - \\sqrt{" + a + "})^2}")}.`, a: M(k * k > a ? k + " - \\sqrt{" + a + "}" : "\\sqrt{" + a + "} - " + k), d: [M(k * k > a ? "\\sqrt{" + a + "} - " + k : k + " - \\sqrt{" + a + "}"), M(k + " + \\sqrt{" + a + "}"), M("-" + k + " - \\sqrt{" + a + "}")],
        lg: `Bước 1: ${M("\\sqrt{A^2} = |A|")}.\nBước 2: So sánh: ${M(k + " = \\sqrt{" + k * k + "}")} ${k * k > a ? ">" : "<"} ${M("\\sqrt{" + a + "}")}, nên ${M(k + " - \\sqrt{" + a + "}")} ${k * k > a ? "> 0" : "< 0"}.\nKết luận: ${M(k * k > a ? k + " - \\sqrt{" + a + "}" : "\\sqrt{" + a + "} - " + k)}.` }; }
    ],
    [ // 2. điều kiện xác định của căn
      r => { const a = RN(r, -6, 6), b = RN(r, -12, 12); const good = M("x " + (a > 0 ? "\\ge" : "\\le") + " " + F(-b, a));
        return { t: "mc", q: `Biểu thức ${M("\\sqrt{" + lin(a, b) + "}")} xác định khi`, a: good, d: uniq(good, [M("x " + (a > 0 ? "\\le" : "\\ge") + " " + F(-b, a)), M("x " + (a > 0 ? ">" : "<") + " " + F(-b, a)), M("x " + (a > 0 ? "\\ge" : "\\le") + " " + F(b, a)), M("x \\ne " + F(-b, a))]),
          lg: `Bước 1: ${M("\\sqrt A")} xác định khi ${M("A \\ge 0")}: ${M(lin(a, b) + " \\ge 0")}.\nBước 2: ${M(PL([[a, "x"]]) + " \\ge " + -b)}${a < 0 ? " (chia cho số âm, đổi chiều)" : ""}.\nKết luận: ${good}.` }; },
      r => { const a = R(r, 1, 9); const good = M("x > " + a);
        return { t: "mc", q: `Biểu thức ${M("\\dfrac{1}{\\sqrt{x - " + a + "}}")} xác định khi`, a: good, d: [M("x \\ge " + a), M("x < " + a), M("x \\ne " + a)],
          lg: `Bước 1: Cần ${M("x - " + a + " \\ge 0")} (căn xác định) và ${M("\\sqrt{x - " + a + "} \\ne 0")} (mẫu khác 0).\nKết luận: ${good}.` }; }
    ],
    [ // 3. khai phương tích, thương
      r => { const a = P(r, [2, 3, 5, 6, 7]), k = R(r, 2, 9), b = a * k * k; return { t: "num", q: `Tính ${M("\\sqrt{" + a + "} \\cdot \\sqrt{" + b + "}")}.`, a: a * k,
        lg: `Bước 1: ${M("\\sqrt{A} \\cdot \\sqrt{B} = \\sqrt{AB}")}: ${M("\\sqrt{" + a * b + "}")}.\nBước 2: ${M(a * b + " = " + a * k + "^2")}.\nKết luận: ${a * k}.` }; },
      r => { const k = R(r, 2, 12), a = P(r, [2, 3, 5, 6, 7]); return { t: "num", q: `Tính ${M("\\dfrac{\\sqrt{" + a * k * k + "}}{\\sqrt{" + a + "}}")}.`, a: k,
        lg: `Bước 1: ${M("\\dfrac{\\sqrt A}{\\sqrt B} = \\sqrt{\\dfrac AB}")} = ${M("\\sqrt{" + k * k + "}")}.\nKết luận: ${k}.` }; }
    ],
    [ // 4. đưa thừa số ra ngoài dấu căn
      r => { const a = P(r, [2, 3, 5, 6, 7]), k = R(r, 2, 9); const good = M(k + "\\sqrt{" + a + "}");
        return { t: "mc", q: `Đưa thừa số ra ngoài dấu căn: ${M("\\sqrt{" + a * k * k + "}")}.`, a: good, d: uniq(good, [M(a + "\\sqrt{" + k + "}"), M(k * k + "\\sqrt{" + a + "}"), M(k + "\\sqrt{" + a * k + "}"), M((k + 1) + "\\sqrt{" + a + "}")]),
          lg: `Bước 1: ${M(a * k * k + " = " + k + "^2 \\cdot " + a)}.\nBước 2: ${M("\\sqrt{A^2B} = |A|\\sqrt B")}.\nKết luận: ${good}.` }; },
      r => { const a = P(r, [2, 3, 5]), p = R(r, 2, 4), q = R(r, 2, 5), s = R(r, 1, 3); const c = p + q - s;
        return { t: "num", q: `Biết ${M("\\sqrt{" + a * p * p + "} + \\sqrt{" + a * q * q + "} - \\sqrt{" + a * s * s + "} = k\\sqrt{" + a + "}")}. Tìm ${M("k")}.`, a: c,
          lg: `Bước 1: ${M("\\sqrt{" + a * p * p + "} = " + p + "\\sqrt{" + a + "}")}, ${M("\\sqrt{" + a * q * q + "} = " + q + "\\sqrt{" + a + "}")}, ${M("\\sqrt{" + a * s * s + "} = " + s + "\\sqrt{" + a + "}")}.\nBước 2: Cộng các căn đồng dạng: ${M("(" + p + " + " + q + " - " + s + ")\\sqrt{" + a + "} = " + c + "\\sqrt{" + a + "}")}.\nKết luận: ${M("k = " + c)}.` }; }
    ],
    [ // 5. trục căn thức ở mẫu
      r => { const a = P(r, NSQ), k = R(r, 1, 9); const g = gcd(k, a), p = k / g, q = a / g; const num = (p === 1 ? "" : p) + "\\sqrt{" + a + "}";
        const ans = M(q === 1 ? num : "\\dfrac{" + num + "}{" + q + "}");
        return { t: "mc", q: `Trục căn thức ở mẫu: ${M("\\dfrac{" + k + "}{\\sqrt{" + a + "}}")}.`, a: ans, d: uniq(ans, [M("\\dfrac{" + k + "}{" + a + "}"), M("\\dfrac{\\sqrt{" + a + "}}{" + k + "}"), M(k * a + "\\sqrt{" + a + "}"), M("\\dfrac{" + k + "\\sqrt{" + a + "}}{" + a * a + "}")]),
          lg: `Bước 1: Nhân cả tử và mẫu với ${M("\\sqrt{" + a + "}")}: ${M("\\dfrac{" + k + "\\sqrt{" + a + "}}{" + a + "}")}.\nBước 2: Rút gọn (nếu được).\nKết luận: ${ans}.` }; },
      r => { const a = P(r, [2, 3, 5, 6, 7]), m = R(r, 3, 5), d = m * m - a; const ans = M(d === 1 ? m + " + \\sqrt{" + a + "}" : "\\dfrac{" + m + " + \\sqrt{" + a + "}}{" + d + "}");
        return { t: "mc", q: `Trục căn thức ở mẫu: ${M("\\dfrac{1}{" + m + " - \\sqrt{" + a + "}}")}.`, a: ans, d: uniq(ans, [M("\\dfrac{" + m + " - \\sqrt{" + a + "}}{" + d + "}"), M("\\dfrac{" + m + " + \\sqrt{" + a + "}}{" + (m * m + a) + "}"), M(m + " - \\sqrt{" + a + "}"), M("\\dfrac{" + m + " + \\sqrt{" + a + "}}{" + (d + 2) + "}")]),
          lg: `Bước 1: Nhân tử và mẫu với biểu thức liên hợp ${M(m + " + \\sqrt{" + a + "}")}.\nBước 2: Mẫu: ${M("(" + m + " - \\sqrt{" + a + "})(" + m + " + \\sqrt{" + a + "}) = " + m * m + " - " + a + " = " + d)}.\nKết luận: ${ans}.` }; }
    ],
    [ // 6. rút gọn
      r => { const a = P(r, [2, 3, 5]), p = R(r, 1, 4), q = R(r, 1, 4), u = R(r, 2, 5); const k = p * 2 + q * 3 - u; // p√(4a) + q√(9a) - u√a
        return { t: "num", q: `Rút gọn ${M(p + "\\sqrt{" + 4 * a + "} + " + q + "\\sqrt{" + 9 * a + "} - " + u + "\\sqrt{" + a + "} = k\\sqrt{" + a + "}")}. Tìm ${M("k")}.`, a: k,
          lg: `Bước 1: ${M("\\sqrt{" + 4 * a + "} = 2\\sqrt{" + a + "}")}, ${M("\\sqrt{" + 9 * a + "} = 3\\sqrt{" + a + "}")}.\nBước 2: ${M("(" + p + " \\cdot 2 + " + q + " \\cdot 3 - " + u + ")\\sqrt{" + a + "} = " + k + "\\sqrt{" + a + "}")}.\nKết luận: ${M("k = " + k)}.` }; },
      r => { const a = P(r, [2, 3, 5, 6, 7]), m = R(r, 1, 4); return { t: "num", q: `Tính ${M("(\\sqrt{" + a + "} + " + m + ")(\\sqrt{" + a + "} - " + m + ")")}.`, a: a - m * m,
        lg: `Bước 1: ${M("(A + B)(A - B) = A^2 - B^2")}.\nKết luận: ${M(a + " - " + m * m + " = " + (a - m * m))}.` }; }
    ],
    [ // 7. căn bậc ba
      r => { const a = RN(r, -10, 10); return { t: "num", q: `Tính ${M("\\sqrt[3]{" + a ** 3 + "}")}.`, a,
        lg: `Bước 1: ${M(par(a) + "^3 = " + a ** 3)}.\nKết luận: ${M("\\sqrt[3]{" + a ** 3 + "} = " + a)}.` }; },
      r => { const a = R(r, 2, 6), b = R(r, 2, 6); return { t: "num", q: `Tính ${M("\\sqrt[3]{" + a ** 3 + "} - \\sqrt[3]{" + b ** 3 + "} + \\sqrt[3]{-" + 8 + "}")}.`, a: a - b - 2,
        lg: `Bước 1: ${M("\\sqrt[3]{" + a ** 3 + "} = " + a)}, ${M("\\sqrt[3]{" + b ** 3 + "} = " + b)}, ${M("\\sqrt[3]{-8} = -2")}.\nKết luận: ${M(a + " - " + b + " - 2 = " + (a - b - 2))}.` }; }
    ],
    [ // 8. phương trình chứa căn đơn giản
      r => { const a = RN(r, -9, 9), b = R(r, 1, 9); const x = b * b - a; return { t: "num", q: `Giải phương trình ${M("\\sqrt{x " + sgn(a) + "} = " + b)}.`, a: x,
        lg: `Bước 1: ĐKXĐ: ${M("x " + sgn(a) + " \\ge 0")}.\nBước 2: Bình phương hai vế (hai vế không âm): ${M("x " + sgn(a) + " = " + b * b)}\n${M("x = " + x)} (thỏa mãn).\nKết luận: ${M("x = " + x)}.` }; },
      r => { const b = R(r, 2, 5), c = R(r, 1, 9); const x = b ** 3 - c; return { t: "num", q: `Giải phương trình ${M("\\sqrt[3]{x + " + c + "} = " + b)}.`, a: x,
        lg: `Bước 1: Lập phương hai vế: ${M("x + " + c + " = " + b ** 3)}.\nBước 2: ${M("x = " + x)}.\nKết luận: ${M("x = " + x)}.` }; }
    ],
    [ // 9. so sánh, ước lượng căn
      r => { const a = R(r, 2, 9), b = R(r, 2, 9), c = R(r, 2, 9), d = R(r, 2, 9); const L1 = a * a * b, L2 = c * c * d; if (L1 === L2) return { t: "tf", q: `${M("2\\sqrt3 = \\sqrt{12}")}.`, a: true, lg: "Bước 1: 2√3 = √(4·3) = √12.\nKết luận: ĐÚNG." };
        const good = M(a + "\\sqrt{" + b + "} " + (L1 > L2 ? ">" : "<") + " " + c + "\\sqrt{" + d + "}");
        return { t: "mc", q: `So sánh ${M(a + "\\sqrt{" + b + "}")} và ${M(c + "\\sqrt{" + d + "}")}.`, a: good, d: [M(a + "\\sqrt{" + b + "} " + (L1 > L2 ? "<" : ">") + " " + c + "\\sqrt{" + d + "}"), M(a + "\\sqrt{" + b + "} = " + c + "\\sqrt{" + d + "}"), "Không so sánh được"],
          lg: `Bước 1: Đưa thừa số vào trong dấu căn: ${M(a + "\\sqrt{" + b + "} = \\sqrt{" + L1 + "}")}, ${M(c + "\\sqrt{" + d + "} = \\sqrt{" + L2 + "}")}.\nBước 2: ${L1} ${L1 > L2 ? ">" : "<"} ${L2}.\nKết luận: ${good}.` }; },
      r => { const n = R(r, 5, 99); let k = Math.floor(Math.sqrt(n)); if (k * k === n) return { t: "num", q: `Tính ${M("\\sqrt{" + n + "}")}.`, a: k, lg: `Bước 1: ${M(k + "^2 = " + n)}.\nKết luận: ${k}.` };
        return { t: "num", q: `Số nguyên ${M("m")} thỏa mãn ${M("m < \\sqrt{" + n + "} < m + 1")} là bao nhiêu?`, a: k,
          lg: `Bước 1: ${M(k + "^2 = " + k * k + " < " + n + " < " + (k + 1) ** 2 + " = (" + (k + 1) + ")^2")}.\nBước 2: Do đó ${M(k + " < \\sqrt{" + n + "} < " + (k + 1))}.\nKết luận: ${M("m = " + k)}.` }; }
    ],
    [ // 10. căn lồng – biến đổi về hằng đẳng thức (điểm 10)
      r => { const [m, nn] = P(r, [[2, 3], [3, 2], [5, 3], [2, 5], [3, 7], [6, 5], [2, 7], [5, 7]]); // √(m+n+2√(mn)) = √m + √n
        const lo = Math.min(m, nn), hi = Math.max(m, nn);
        return { t: "num", q: `Tính ${M("\\left(\\sqrt{" + (m + nn) + " + 2\\sqrt{" + m * nn + "}} - \\sqrt{" + hi + "}\\right) \\cdot \\sqrt{" + lo + "}")}.`, a: lo,
          lg: `Bước 1: ${M((m + nn) + " + 2\\sqrt{" + m * nn + "} = (\\sqrt{" + lo + "})^2 + 2\\sqrt{" + lo + "}\\sqrt{" + hi + "} + (\\sqrt{" + hi + "})^2 = (\\sqrt{" + lo + "} + \\sqrt{" + hi + "})^2")}.\nBước 2: ${M("\\sqrt{" + (m + nn) + " + 2\\sqrt{" + m * nn + "}} = \\sqrt{" + lo + "} + \\sqrt{" + hi + "}")}.\nBước 3: Biểu thức ${M("= (\\sqrt{" + lo + "} + \\sqrt{" + hi + "} - \\sqrt{" + hi + "}) \\cdot \\sqrt{" + lo + "} = \\sqrt{" + lo + "} \\cdot \\sqrt{" + lo + "} = " + lo)}.\nKết luận: ${lo}.` }; },
      r => { const k = R(r, 2, 4), a = P(r, k === 2 ? [2, 3] : [2, 3, 5, 6, 7]);
        // √(k² + a - 2k√a) + √a = |k - √a| + √a = k  (vì k > √a)
        return { t: "num", q: `Tính ${M("\\sqrt{" + (k * k + a) + " - " + 2 * k + "\\sqrt{" + a + "}} + \\sqrt{" + a + "}")}.`, a: k,
          lg: `Bước 1: ${M((k * k + a) + " - " + 2 * k + "\\sqrt{" + a + "} = " + k + "^2 - 2 \\cdot " + k + " \\cdot \\sqrt{" + a + "} + (\\sqrt{" + a + "})^2 = (" + k + " - \\sqrt{" + a + "})^2")}.\nBước 2: ${M("\\sqrt{(" + k + " - \\sqrt{" + a + "})^2} = |" + k + " - \\sqrt{" + a + "}| = " + k + " - \\sqrt{" + a + "}")} (vì ${M(k + " > \\sqrt{" + a + "}")}).\nBước 3: Cộng ${M("\\sqrt{" + a + "}")}: được ${k}.\nKết luận: ${k}.` }; }
    ]
  ];
  const BAO3 = ["$\\sqrt{A^2} = |A|$; $\\sqrt A$ xác định khi $A \\ge 0$",
    "$\\sqrt{AB} = \\sqrt A \\cdot \\sqrt B$ $(A, B \\ge 0)$; $\\sqrt{\\dfrac AB} = \\dfrac{\\sqrt A}{\\sqrt B}$ $(A \\ge 0, B > 0)$",
    "$\\sqrt{A^2B} = |A|\\sqrt B$ (đưa thừa số ra ngoài dấu căn)",
    "Trục căn: $\\dfrac{1}{\\sqrt a - b} = \\dfrac{\\sqrt a + b}{a - b^2}$ (nhân liên hợp)",
    "$m + n \\pm 2\\sqrt{mn} = (\\sqrt m \\pm \\sqrt n)^2$; $\\sqrt[3]{a^3} = a$"];
  const G = window.GAME_DE = window.GAME_DE || {};
  G["9"] = Object.assign(G["9"] || {}, { 1: { ten: "Phương trình và bất phương trình bậc nhất một ẩn", lv: L2, bao: BAO2 }, 2: { ten: "Căn bậc hai, căn bậc ba", lv: L3, bao: BAO3 } });
})();
/* Lượt 2 – LỚP 9 · Chương II. Phương trình và bất phương trình bậc nhất một ẩn: thêm 2 mẫu mỗi cảnh giới (đủ 4 mẫu) – không dùng ⇔, ⇒ */
(function () {
  "use strict";
  const { R, RN, P, SH, F, Fv, M, PL, par, uniq } = window.VGH;
  const sg = v => (v < 0 ? "- " + -v : "+ " + v);
  const lin = (a, b) => PL([[a, "x"], [b, ""]]);
  const ex = (arr, bad) => [...new Set(arr.map(String))].filter(x => !bad.map(String).includes(x)).slice(0, 3);
  const ADD = [
    [ // 1. phương trình bậc nhất
      r => { const a = P(r, [2, 3, 4, 5, 6, -2, -3, -4]), x = RN(r, -9, 9), b = RN(r, -15, 15); const c = a * x + b;
        return { t: "fill", q: `Giải phương trình ${M(lin(a, b) + " = " + c)}. Kéo thả số thích hợp:\n${M(a + "x =")} [[1]]\n${M("x =")} [[2]]`, slots: [String(c - b), String(x)], extra: ex([c + b, -x, x + 1, (c + b) / a], [c - b, x]),
          lg: `Bước 1: Chuyển ${M(b)} sang vế phải, đổi dấu: ${M(a + "x = " + c + " " + sg(-b) + " = " + (c - b))}.\nBước 2: Chia hai vế cho ${a}: ${M("x = " + x)}.\nKết luận: ${M("x = " + x)}.` }; },
      r => { const a = P(r, [2, 3, 4, 5, -2, -3]), x = RN(r, -8, 8), b = RN(r, -12, 12), c = a * x + b, x0 = r() < 0.5 ? x : x + P(r, [-2, -1, 1, 2]); const t = x0 === x;
        return { t: "tf", q: `${M("x = " + x0)} là nghiệm của phương trình ${M(lin(a, b) + " = " + c)}.`, a: t,
          lg: `Bước 1: Thay ${M("x = " + x0)}: vế trái ${M("= " + a + " \\cdot " + par(x0) + " " + sg(b) + " = " + (a * x0 + b))}.\nBước 2: So với vế phải ${c}: ${t ? "bằng nhau" : "khác nhau"}.\nKết luận: Khẳng định ${t ? "ĐÚNG" : "SAI"}.` }; }
    ],
    [ // 2. phương trình tích
      r => { let rs; do { rs = [RN(r, -9, 9), RN(r, -9, 9), RN(r, -9, 9)]; } while (new Set(rs).size < 3); const s = rs.slice().sort((u, v) => u - v);
        return { t: "order", q: `Kéo thả để sắp xếp các nghiệm của phương trình ${M(rs.map(v => "(x " + sg(-v) + ")").join("") + " = 0")} theo thứ tự **tăng dần** (nhỏ ở trên):`, items: s.map(M),
          lg: `Bước 1: Tích bằng 0 khi một thừa số bằng 0: ${rs.map(v => M("x = " + v)).join("; ")}.\nKết luận: Thứ tự tăng dần: ${s.join("; ")}.` }; },
      r => { const a = RN(r, -9, 9), b = RN(r, -9, 9) || 3; return { t: "num", q: `Tính tích các nghiệm của phương trình ${M("(x " + sg(-a) + ")(2x " + sg(b) + ") = 0")} (ghi phân số dạng a/b nếu cần).`, a: Fv(-a * b, 2),
        lg: `Bước 1: ${M("x " + sg(-a) + " = 0")} hoặc ${M("2x " + sg(b) + " = 0")}.\nBước 2: ${M("x = " + a)} hoặc ${M("x = " + F(-b, 2))}.\nBước 3: Tích: ${M(par(a) + " \\cdot " + (b > 0 ? "\\left(" + F(-b, 2) + "\\right)" : F(-b, 2)) + " = " + F(-a * b, 2))}.\nKết luận: ${M(F(-a * b, 2))}.` }; }
    ],
    [ // 3. điều kiện xác định
      r => { const p = RN(r, -9, 9); let q = RN(r, -9, 9); if (q === p) q = p + 1; return { t: "fill", q: `Kéo thả số thích hợp. Điều kiện xác định của ${M("\\dfrac{2}{x " + sg(-p) + "} + \\dfrac{5}{x " + sg(-q) + "} = 1")} là ${M("x \\ne")} [[1]] và ${M("x \\ne")} [[2]]`, slots: [String(p), String(q)], extra: ex([-p, -q, 0, 2], [p, q]),
        lg: `Bước 1: Mẫu thứ nhất khác 0: ${M("x " + sg(-p) + " \\ne 0")}, tức ${M("x \\ne " + p)}.\nBước 2: Mẫu thứ hai khác 0: ${M("x \\ne " + q)}.\nKết luận: ${M("x \\ne " + p)} và ${M("x \\ne " + q)}.` }; },
      r => { const a = R(r, 1, 9), k = R(r, 0, 2); const st = [[`x \\ne ${a}`, false], [`x \\ne ${a} \\text{ và } x \\ne -${a}`, true], [`x \\ne ${a * a}`, false]][k];
        return { t: "tf", q: `Điều kiện xác định của phương trình ${M("\\dfrac{x + 1}{x^2 - " + a * a + "} = 3")} là ${M(st[0])}.`, a: st[1],
          lg: `Bước 1: Cần ${M("x^2 - " + a * a + " \\ne 0")}, tức ${M("(x - " + a + ")(x + " + a + ") \\ne 0")}.\nBước 2: ${M("x \\ne " + a)} và ${M("x \\ne -" + a)}.\nKết luận: Khẳng định ${st[1] ? "ĐÚNG" : "SAI"}.` }; }
    ],
    [ // 4. phương trình chứa ẩn ở mẫu
      r => { const a = RN(r, -6, 6), m = R(r, 2, 5), x = a + P(r, [-3, -2, -1, 1, 2, 3]); const c = m * (x - a) - x; // (x + c)/(x - a) = m
        return { t: "order", q: `Kéo thả để sắp xếp đúng các bước giải phương trình ${M("\\dfrac{x " + sg(c) + "}{x " + sg(-a) + "} = " + m)}:`,
          items: [`Điều kiện xác định: ${M("x \\ne " + a)}`, `Khử mẫu: ${M("x " + sg(c) + " = " + m + "(x " + sg(-a) + ")")}`, `Giải được ${M("x = " + x)}`, `Đối chiếu điều kiện: ${M("x = " + x)} thỏa mãn`],
          lg: `Bước 1: Tìm điều kiện xác định.\nBước 2: Quy đồng, khử mẫu.\nBước 3: Giải phương trình nhận được: ${M((m - 1) + "x = " + (m * a + c))}, ${M("x = " + x)}.\nBước 4: Đối chiếu điều kiện.\nKết luận: ${M("x = " + x)}.` }; },
      r => { let p, q, a, b, x; do { p = R(r, 2, 7); q = R(r, 1, 7); a = RN(r, -6, 6); b = RN(r, -6, 6); x = (p * b - q * a) / (p - q); } while (p === q || a === b || !Number.isInteger(x) || x === a || x === b);
        return { t: "num", q: `Giải phương trình ${M("\\dfrac{" + p + "}{x " + sg(-a) + "} = \\dfrac{" + q + "}{x " + sg(-b) + "}")}.`, a: x,
          lg: `Bước 1: ĐKXĐ: ${M("x \\ne " + a)}, ${M("x \\ne " + b)}.\nBước 2: Nhân chéo: ${M(p + "(x " + sg(-b) + ") = " + q + "(x " + sg(-a) + ")")}\n${M((p - q) + "x = " + (p * b - q * a))}\n${M("x = " + x)} (thỏa mãn ĐKXĐ).\nKết luận: ${M("x = " + x)}.` }; }
    ],
    [ // 5. bất đẳng thức
      r => { const c = RN(r, -9, 9) || 4, k = P(r, [-2, -3, -5, 2, 3, 5]); return { t: "fill", q: `Cho ${M("a < b")}. Kéo thả dấu thích hợp:\n${M("a " + sg(c))} [[1]] ${M("b " + sg(c))};   ${M(k + "a")} [[2]] ${M(k + "b")}`, slots: [M("<"), M(k > 0 ? "<" : ">")], extra: [M("="), M("\\ge")],
        lg: `Bước 1: Cộng cùng một số vào hai vế: giữ nguyên chiều, nên ${M("a " + sg(c) + " < b " + sg(c))}.\nBước 2: Nhân hai vế với ${k} ${k > 0 ? "(dương): giữ nguyên chiều" : "(âm): đổi chiều"}, nên ${M(k + "a " + (k > 0 ? "<" : ">") + " " + k + "b")}.\nKết luận: ${M("<")} và ${M(k > 0 ? "<" : ">")}.` }; },
      r => { const k = R(r, 2, 9), c = RN(r, -9, 9) || 1; const good = M("-" + k + "x " + sg(c) + " < -" + k + "y " + sg(c));
        return { t: "mc", q: `Cho ${M("x > y")}. Khẳng định nào sau đây **đúng**?`, a: good, d: [M("-" + k + "x " + sg(c) + " > -" + k + "y " + sg(c)), M(k + "x " + sg(c) + " < " + k + "y " + sg(c)), M("x " + sg(c) + " < y " + sg(c))],
          lg: `Bước 1: Nhân hai vế của ${M("x > y")} với ${M("-" + k + " < 0")}: đổi chiều, ${M("-" + k + "x < -" + k + "y")}.\nBước 2: Cộng ${c} vào hai vế: giữ nguyên chiều.\nKết luận: ${good}.` }; }
    ],
    [ // 6. bất phương trình bậc nhất
      r => { const a = -R(r, 2, 6), b = RN(r, -10, 10), c = RN(r, -10, 10); return { t: "order", q: `Kéo thả để sắp xếp đúng các bước giải bất phương trình ${M(lin(a, b) + " > " + c)}:`,
        items: [`Chuyển vế: ${M(a + "x > " + (c - b))}`, `Chia hai vế cho ${M(a)} (số âm) và **đổi chiều**`, `Được nghiệm ${M("x < " + F(c - b, a))}`],
        lg: `Bước 1: Chuyển ${M(b)} sang vế phải.\nBước 2: Chia cho số âm thì đổi chiều bất phương trình.\nKết luận: ${M("x < " + F(c - b, a))}.` }; },
      r => { const a = R(r, 2, 7), b = RN(r, -10, 10), c = R(r, 10, 60); const n = Math.max(0, Math.floor((c - b) / a));
        return { t: "num", q: `Bất phương trình ${M(lin(a, b) + " \\le " + c)} có bao nhiêu nghiệm nguyên dương?`, a: n,
          lg: `Bước 1: ${M(a + "x \\le " + (c - b))}\n${M("x \\le " + F(c - b, a))}.\nBước 2: Các số nguyên dương thỏa mãn: từ 1 đến ${Math.floor((c - b) / a)}.\nKết luận: ${n} nghiệm.` }; }
    ],
    [ // 7. giải bài toán bằng cách lập phương trình
      r => { let c, k, m, n; do { c = R(r, 4, 14); k = R(r, 3, 6); m = R(r, 2, k - 1); n = (k * c - m * c) / (m - 1); } while (!Number.isInteger(n) || n < 1 || n > 30);
        return { t: "num", q: `Hiện nay tuổi bố gấp ${M(k)} lần tuổi con. Sau ${M(n)} năm nữa, tuổi bố gấp ${M(m)} lần tuổi con. Tính tuổi con hiện nay.`, a: c,
          lg: `Bước 1: Gọi tuổi con hiện nay là ${M("x")} (tuổi, ${M("x \\in \\mathbb N^*")}); tuổi bố là ${M(k + "x")}.\nBước 2: Sau ${n} năm: ${M(k + "x + " + n + " = " + m + "(x + " + n + ")")}\n${M((k - m) + "x = " + (m * n - n))}\n${M("x = " + c)}.\nKết luận: Con ${c} tuổi.` }; },
      r => { const v = R(r, 30, 60), t = R(r, 2, 5), u = v + R(r, 5, 20); const S = v * t; const tt = Fv(S, u), ok = r() < 0.5; const claim = ok ? F(S, u) : F(S + u, u);
        return { t: "tf", q: `Một xe đi quãng đường dài ${M(S)} km hết ${M(t)} giờ. Nếu tăng vận tốc thêm ${M(u - v)} km/h thì đi hết ${M(claim)} giờ.`, a: ok,
          lg: `Bước 1: Vận tốc ban đầu: ${M(S + " : " + t + " = " + v)} km/h; vận tốc mới ${M(u)} km/h.\nBước 2: Thời gian mới: ${M(S + " : " + u + " = " + F(S, u))} giờ.\nKết luận: Khẳng định ${ok ? "ĐÚNG" : "SAI"}.` }; }
    ],
    [ // 8. bất phương trình thực tế
      r => { const a = P(r, [10, 12, 15, 20]), b = P(r, [12, 14, 15, 16, 18]), M0 = R(r, 10, 40) * 10; const n = 1 + Math.floor((M0 - a) / b);
        return { t: "num", q: `Giá taxi: ${M(a)} nghìn đồng cho km đầu tiên, mỗi km tiếp theo ${M(b)} nghìn đồng. Với ${M(M0)} nghìn đồng, đi được **tối đa** bao nhiêu km (số nguyên)?`, a: n,
          lg: `Bước 1: Gọi số km là ${M("x \\in \\mathbb N^*")}: ${M(a + " + " + b + "(x - 1) \\le " + M0)}.\nBước 2: ${M(b + "(x - 1) \\le " + (M0 - a))}\n${M("x - 1 \\le " + F(M0 - a, b))}\n${M("x \\le " + F(M0 - a + b, b))}.\nKết luận: Tối đa ${n} km.` }; },
      r => { const k = R(r, 2, 5), A = R(r, 5, 8), need = A + 1, g = R(r, 6, 10); const tot = A * k + g, ok = tot >= need * (k + 1);
        return { t: "tf", q: `Điểm trung bình ${M(k)} bài kiểm tra của Lan là ${M(A)}. Nếu bài tiếp theo Lan được ${M(g)} điểm thì điểm trung bình ${M(k + 1)} bài **không dưới** ${M(need)}.`, a: ok,
          lg: `Bước 1: Tổng điểm ${k} bài: ${M(A + " \\cdot " + k + " = " + A * k)}.\nBước 2: Cần ${M("\\dfrac{" + A * k + " + " + g + "}{" + (k + 1) + "} \\ge " + need)}, tức tổng ${M("\\ge " + need * (k + 1))}.\nBước 3: Tổng thực tế ${M(A * k + " + " + g + " = " + tot)} ${ok ? "đạt" : "chưa đạt"}.\nKết luận: Khẳng định ${ok ? "ĐÚNG" : "SAI"}.` }; }
    ],
    [ // 9. đưa về phương trình tích
      r => { const a = RN(r, -8, 8); let b = R(r, 1, 9); if (b === Math.abs(a)) b = b + 1; const rs = [a, b, -b], s = rs.slice().sort((u, v) => u - v);
        return { t: "order", q: `Kéo thả để sắp xếp các nghiệm của phương trình ${M("(x " + sg(-a) + ")(x^2 - " + b * b + ") = 0")} theo thứ tự **tăng dần**:`, items: s.map(M),
          lg: `Bước 1: ${M("x " + sg(-a) + " = 0")} hoặc ${M("x^2 = " + b * b)}.\nBước 2: ${M("x = " + a)}, ${M("x = " + b)}, ${M("x = -" + b)}.\nKết luận: ${s.join("; ")}.` }; },
      r => { const a = RN(r, -9, 9), b = RN(r, -9, 9); const x1 = a + b, x2n = a - b;
        return { t: "num", q: `Tính tổng các nghiệm của phương trình ${M("(2x " + sg(-a) + ")^2 = (x " + sg(b) + ")^2")} (ghi phân số dạng a/b nếu cần).`, a: Fv(3 * x1 + x2n, 3),
          lg: `Bước 1: ${M("(2x " + sg(-a) + ")^2 - (x " + sg(b) + ")^2 = 0")}\n${M("(x " + sg(-a - b) + ")(3x " + sg(-a + b) + ") = 0")}.\nBước 2: ${M("x = " + (a + b))} hoặc ${M("x = " + F(a - b, 3))}.\nBước 3: Tổng: ${M(F(3 * x1 + x2n, 3))}.\nKết luận: ${M(F(3 * x1 + x2n, 3))}.` }; }
    ],
    [ // 10. tham số, hệ bất phương trình (điểm 9–10)
      r => { const a = RN(r, -9, 9), k = R(r, 2, 5); return { t: "num", q: `Tìm số nguyên ${M("m")} **lớn nhất** để nghiệm của phương trình ${M(k + "x - m = " + (k - 1) + "x " + sg(a))} là số âm.`, a: -a - 1,
        lg: `Bước 1: ${M(k + "x - " + (k - 1) + "x = m " + sg(a))}\n${M("x = m " + sg(a))}.\nBước 2: Nghiệm âm: ${M("m " + sg(a) + " < 0")}\n${M("m < " + -a)}.\nBước 3: Số nguyên lớn nhất: ${M("m = " + (-a - 1))}.\nKết luận: ${-a - 1}.` }; },
      r => { const a = R(r, 2, 5), b = RN(r, -10, 10), c = RN(r, -10, 10), d = R(r, 2, 5), e = RN(r, -10, 10), f = RN(r, 10, 40); const lo = (c - b) / a, hi = (f - e) / d; let cnt = 0, xs = []; for (let x = -100; x <= 100; x++) if (a * x + b > c && d * x + e <= f) { cnt++; xs.push(x); }
        return { t: "num", q: `Có bao nhiêu số nguyên ${M("x")} thỏa mãn đồng thời ${M(lin(a, b) + " > " + c)} và ${M(lin(d, e) + " \\le " + f)}?`, a: cnt,
          lg: `Bước 1: ${M(lin(a, b) + " > " + c)} cho ${M("x > " + F(c - b, a))}.\nBước 2: ${M(lin(d, e) + " \\le " + f)} cho ${M("x \\le " + F(f - e, d))}.\nBước 3: ${M(F(c - b, a) + " < x \\le " + F(f - e, d))}: ${cnt ? "các số nguyên " + (xs.length > 8 ? xs[0] + ", " + xs[1] + ", …, " + xs[xs.length - 1] : xs.join(", ")) : "không có số nguyên nào"}.\nKết luận: ${cnt}.` }; }
    ]
  ];
  const G = window.GAME_DE;
  ADD.forEach((gs, i) => G["9"][1].lv[i].push(...gs));
})();
/* =====================================================================
   VẠN GIỚI TOÁN TIÊN – GÓI CÂU HỎI BÍ CẢNH MỚI
   LỚP 9 – CHƯƠNG IV. HỆ THỨC LƯỢNG TRONG TAM GIÁC VUÔNG (SGK Kết nối tri thức, tập một) – mã GAME_DE["9"][3]
   160 mẫu: cảnh giới 1–3 (nhận biết) và 4–6 (thông hiểu) mỗi cảnh giới 10 mẫu; 7–9 (vận dụng) mỗi cảnh giới 20 mẫu;
   cảnh giới 10 (vận dụng cao) 40 mẫu. Mỗi mẫu là hàm sinh câu đổi số (≥ 100 bản khác nhau / mẫu), có hình SVG theo số liệu.
   Lời giải 2 tầng: "Bước n: <bản ngắn> ⟦<bản siêu chi tiết>⟧". Lớp 9: không dùng dấu suy ra / tương đương.
   Th.S Nguyễn Văn Phùng – toanthayphung.vn – soạn 26/11/2026
   ===================================================================== */
(function () {
  "use strict";
  const H = window.VGH || {};
  const R = (r, a, b) => a + Math.floor(r() * (b - a + 1));
  const P = (r, arr) => arr[Math.floor(r() * arr.length)];
  const SH = (r, arr) => { const a = arr.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const M = s => "$" + s + "$";
  const uniq = (a, arr) => [...new Set(arr.map(String))].filter(x => x !== String(a));
  const S = (ngan, ct, dt, lam, them) => ngan + " ⟦Công thức dùng: " + ct + "\nDùng thế nào: " + dt + "\nLàm chi tiết:\n" + lam.map(x => "• " + x).join("\n") + (them ? "\n" + them : "") + "⟧";
  const LG = (pt, steps, kl) => "Phân tích: " + pt + "\n" + steps.map((s, i) => "Bước " + (i + 1) + ": " + s).join("\n") + "\nKết luận: " + kl;
  const D3 = (a, arr, more) => { let d = uniq(a, arr); let k = 1; while (d.length < 3) { d = uniq(a, d.concat(more ? more(k) : [String(a) + k])); k++; } return d.slice(0, 3); };
  const gcd = (a, b) => { a = Math.abs(a); b = Math.abs(b); while (b) [a, b] = [b, a % b]; return a || 1; };
  const SV = (w, h, body) => `<svg viewBox="0 0 ${w} ${h}" class="tc-fig" xmlns="http://www.w3.org/2000/svg" font-family="Times New Roman,serif" font-size="12">${body}</svg>`;
  /* ---------- số, góc, làm tròn ---------- */
  const rad = d => d * Math.PI / 180, deg = x => x * 180 / Math.PI;
  const sn = d => Math.sin(rad(d)), cs = d => Math.cos(rad(d)), tn = d => Math.tan(rad(d)), ct = d => 1 / Math.tan(rad(d));
  const asn = x => deg(Math.asin(x)), acs = x => deg(Math.acos(x)), atn = x => deg(Math.atan(x));
  const fx = (x, k) => { const p = 10 ** k; return (Math.round(x * p + (x >= 0 ? 1e-9 : -1e-9)) / p).toFixed(k); }; // chuỗi "12.4"
  const VN = s => String(s).replace("-", "-").replace(".", "{,}"); // trong công thức: 12{,}4
  const VT = s => String(s).replace(".", ","); // trong lời văn: 12,4
  const XR = (x, k) => VN(fx(x, k)); // giá trị làm tròn, dạng công thức
  const C4 = x => VN(fx(x, 4)); // giá trị máy tính 4 chữ số thập phân
  const safe = (x, k) => { const t = Math.abs(x) * 10 ** k; const f = t - Math.floor(t); return Math.abs(f - 0.5) > 0.1; }; // xa ngưỡng làm tròn
  const ok4 = s => String(s).replace(".", ",").length <= 4;
  const GEN = (r, f) => { for (let i = 0; i < 4000; i++) { const v = f(); if (v) return v; } throw new Error("không sinh được"); };
  const DG = x => x + "^\\circ"; // số đo độ trong công thức
  const HAT = s => "\\widehat{" + s + "}";
  const TR = { 0: "hàng đơn vị", 1: "hàng phần mười", 2: "hàng phần trăm", 3: "hàng phần nghìn" };
  const LT = k => "làm tròn kết quả đến " + TR[k];
  const LTD = "làm tròn kết quả đến độ";
  const FR = (p, q) => { if (q < 0) { p = -p; q = -q; } const g = gcd(p, q); p /= g; q /= g; return q === 1 ? String(p) : p + "/" + q; }; // đáp số phân số
  const FT = (p, q) => { if (q < 0) { p = -p; q = -q; } const g = gcd(p, q); p /= g; q /= g; return q === 1 ? String(p) : (p < 0 ? "-" : "") + "\\dfrac{" + Math.abs(p) + "}{" + q + "}"; }; // phân số LaTeX
  const TRIP = [[3, 4, 5], [5, 12, 13], [8, 15, 17], [7, 24, 25], [20, 21, 29], [9, 40, 41], [12, 35, 37]];
  const NS = [["A", "B", "C"], ["D", "E", "F"], ["M", "N", "P"], ["P", "Q", "R"], ["E", "F", "G"], ["I", "K", "L"], ["A", "M", "N"], ["O", "M", "N"], ["H", "I", "K"], ["D", "M", "N"]];
  const NA = [["A", "B", "C"], ["D", "E", "F"], ["M", "N", "P"], ["P", "Q", "R"], ["E", "F", "G"], ["I", "K", "L"], ["A", "M", "N"], ["D", "M", "N"]]; // có đường cao chân H
  /* ---------- hình vẽ SVG theo toạ độ thật ---------- */
  const f1 = n => +n.toFixed(1);
  const NAVY = "#0b1f5c";
  const FG = o => {
    const Pt = o.P, W = o.W || 250, Hh = o.H || 165, pad = o.pad || 30;
    const all = Object.values(Pt).concat(o.xp || []);
    const x0 = Math.min(...all.map(p => p[0])), x1 = Math.max(...all.map(p => p[0])), y0 = Math.min(...all.map(p => p[1])), y1 = Math.max(...all.map(p => p[1]));
    const w = Math.max(x1 - x0, 1e-6), h = Math.max(y1 - y0, 1e-6);
    const k = Math.min((W - 2 * pad) / w, (Hh - 2 * pad) / h);
    const T = p => [pad + (p[0] - x0) * k, pad + (y1 - p[1]) * k];
    const sw = Math.round(w * k + 2 * pad), sh = Math.round(h * k + 2 * pad);
    const pt = n => T(Pt[n]);
    const ln = (A, B, d, wd) => `<line x1="${f1(A[0])}" y1="${f1(A[1])}" x2="${f1(B[0])}" y2="${f1(B[1])}" stroke="${NAVY}" stroke-width="${wd || (d ? 1.3 : 1.8)}"${d ? ' stroke-dasharray="5 4"' : ""} stroke-linecap="round"/>`;
    const bb = [0, 0, sw, sh];
    const grow = (x, y, s, anc) => { const w2 = String(s).replace(/<[^>]+>/g, "").length * 6.3; const xa = anc === "start" ? x : anc === "end" ? x - w2 : x - w2 / 2; bb[0] = Math.min(bb[0], xa - 3); bb[2] = Math.max(bb[2], xa + w2 + 3); bb[1] = Math.min(bb[1], y - 9); bb[3] = Math.max(bb[3], y + 9); };
    const tx = (p, s, it, anc) => { grow(p[0], p[1], s, anc); return tx0(p, s, it, anc); };
    const tx0 = (p, s, it, anc) => `<text x="${f1(p[0])}" y="${f1(p[1])}" dy=".35em" text-anchor="${anc || "middle"}" fill="${NAVY}"${it ? ' font-style="italic"' : ""}>${s}</text>`;
    let cps = (o.poly || []).flat().map(pt); if (!cps.length) cps = Object.keys(Pt).map(pt);
    const cen = o.cen ? T(o.cen) : [cps.reduce((s, p) => s + p[0], 0) / cps.length, cps.reduce((s, p) => s + p[1], 0) / cps.length];
    const U = (A, B) => { const dx = B[0] - A[0], dy = B[1] - A[1], l = Math.hypot(dx, dy) || 1; return [dx / l, dy / l]; };
    let b = "";
    if (o.gr) { const [ga, gb, gy] = o.gr; const A = T([ga, gy]), B = T([gb, gy]); b += ln(A, B, 0, 1.4); for (let x = A[0] + 4; x < B[0]; x += 9) b += `<line x1="${f1(x)}" y1="${f1(A[1])}" x2="${f1(x - 5)}" y2="${f1(A[1] + 5)}" stroke="${NAVY}" stroke-width=".8"/>`; }
    if (o.pre) b += o.pre(T, k);
    (o.poly || []).forEach(pl => b += `<polygon points="${pl.map(n => pt(n).map(f1).join(",")).join(" ")}" fill="#22D1FD" fill-opacity="${o.op || .32}" stroke="${NAVY}" stroke-width="1.8" stroke-linejoin="round"/>`);
    (o.seg || []).forEach(([a, c, d, wd]) => b += ln(pt(a), pt(c), d, wd));
    (o.ra || []).forEach(([v, p, q]) => { const V = pt(v), u = U(V, pt(p)), z = U(V, pt(q)), s = 8; b += `<polyline points="${f1(V[0] + u[0] * s)},${f1(V[1] + u[1] * s)} ${f1(V[0] + u[0] * s + z[0] * s)},${f1(V[1] + u[1] * s + z[1] * s)} ${f1(V[0] + z[0] * s)},${f1(V[1] + z[1] * s)}" fill="none" stroke="${NAVY}" stroke-width="1.2"/>`; });
    (o.an || []).forEach(([v, p, q, lab, rr, two]) => { const V = pt(v), u = U(V, pt(p)), z = U(V, pt(q)), r0 = rr || 17; const cr = u[0] * z[1] - u[1] * z[0], sw2 = cr > 0 ? 1 : 0;
      [r0].concat(two ? [r0 + 4] : []).forEach(r1 => b += `<path d="M${f1(V[0] + u[0] * r1)},${f1(V[1] + u[1] * r1)} A${r1},${r1} 0 0 ${sw2} ${f1(V[0] + z[0] * r1)},${f1(V[1] + z[1] * r1)}" fill="none" stroke="#c0392b" stroke-width="1.3"/>`);
      if (lab) { let bx = u[0] + z[0], by = u[1] + z[1]; const bl = Math.hypot(bx, by) || 1; bx /= bl; by /= bl; const ag = deg(Math.acos(Math.max(-1, Math.min(1, u[0] * z[0] + u[1] * z[1])))); const d0 = r0 + 12 + (lab.length > 3 ? 6 : 0) + (ag < 35 ? (35 - ag) * 0.8 : 0); grow(V[0] + bx * d0, V[1] + by * d0, lab); b += `<text x="${f1(V[0] + bx * d0)}" y="${f1(V[1] + by * d0)}" dy=".35em" text-anchor="middle" fill="#c0392b">${lab}</text>`; } });
    (o.lb || []).forEach(([p, q, s, fl]) => { const A = pt(p), B = pt(q), m = [(A[0] + B[0]) / 2, (A[1] + B[1]) / 2]; const u = U(A, B); let n = [-u[1], u[0]]; if ((m[0] - cen[0]) * n[0] + (m[1] - cen[1]) * n[1] < 0) n = [-n[0], -n[1]]; if (fl) n = [-n[0], -n[1]]; if (Math.abs(n[0]) > 0.75) { b += tx([m[0] + n[0] * 7, m[1] + n[1] * 7], s, 0, n[0] < 0 ? "end" : "start"); } else { const dd = 9 + Math.abs(n[0]) * s.length * 2.6; b += tx([m[0] + n[0] * dd, m[1] + n[1] * dd], s); } });
    if (o.ex) b += o.ex(T, k);
    (o.dot || []).forEach(n => { const A = pt(n); b += `<circle cx="${f1(A[0])}" cy="${f1(A[1])}" r="2" fill="${NAVY}"/>`; });
    Object.keys(Pt).forEach(n => { if ((o.hide || []).includes(n)) return; const A = pt(n); let d = o.lp && o.lp[n] ? o.lp[n] : U(cen, A); const l = Math.hypot(d[0], d[1]) || 1; b += tx([A[0] + d[0] / l * 11, A[1] + d[1] / l * 11], n, 1); });
    const vx = Math.floor(bb[0]), vy = Math.floor(bb[1]), vw = Math.ceil(bb[2] - vx), vh = Math.ceil(bb[3] - vy);
    return `<svg viewBox="${vx} ${vy} ${vw} ${vh}" class="tc-fig" xmlns="http://www.w3.org/2000/svg" font-family="Times New Roman,serif" font-size="12">${b}</svg>`;
  };
  // các vật trang trí cho bài toán thực tế (toạ độ thật)
  const sun = (T, p) => { const A = T(p); let s = `<circle cx="${f1(A[0])}" cy="${f1(A[1])}" r="6" fill="#ffd23f" stroke="#e08e0b" stroke-width="1"/>`; for (let i = 0; i < 8; i++) { const a = i * Math.PI / 4; s += `<line x1="${f1(A[0] + 8 * Math.cos(a))}" y1="${f1(A[1] + 8 * Math.sin(a))}" x2="${f1(A[0] + 11 * Math.cos(a))}" y2="${f1(A[1] + 11 * Math.sin(a))}" stroke="#e08e0b" stroke-width="1"/>`; } return s; };
  const man = (T, p, hh) => { const A = T(p), B = T([p[0], p[1] + hh]); const L = A[1] - B[1]; return `<line x1="${f1(A[0])}" y1="${f1(A[1])}" x2="${f1(B[0])}" y2="${f1(B[1] + L * .25)}" stroke="#7a4a12" stroke-width="2"/><circle cx="${f1(B[0])}" cy="${f1(B[1] + L * .13)}" r="${f1(Math.max(2.5, L * .12))}" fill="#7a4a12"/>`; };
  const pole = (T, p, q, wd, col) => { const A = T(p), B = T(q); return `<line x1="${f1(A[0])}" y1="${f1(A[1])}" x2="${f1(B[0])}" y2="${f1(B[1])}" stroke="${col || "#7a4a12"}" stroke-width="${wd || 4}" stroke-linecap="round"/>`; };
  const flag = (T, q) => { const B = T(q); return `<polygon points="${f1(B[0])},${f1(B[1])} ${f1(B[0] + 14)},${f1(B[1] + 4)} ${f1(B[0])},${f1(B[1] + 9)}" fill="#e74c3c"/>`; };
  const note = (T, p, s, anc) => { const A = T(p); return `<text x="${f1(A[0])}" y="${f1(A[1])}" dy=".35em" text-anchor="${anc || "middle"}" fill="#555" font-size="11">${s}</text>`; };
  const MAU = [];
  const add = (lv, bai, dang, nguon, f) => MAU.push({ lv, bai, dang, nguon, f });
  const B11 = "Bài 11. Tỉ số lượng giác của góc nhọn", B12 = "Bài 12. Một số hệ thức giữa cạnh, góc trong tam giác vuông và ứng dụng", LTC = "Luyện tập chung", BTC = "Bài tập cuối chương IV";
  const GK = "Phát triển từ đề giữa HK1 Toán 9 năm 2026–2027 ";
  const SGK = "Phát triển từ dạng toán SGK Toán 9 KNTT – ";
  /* ---------- khung hình dùng chung ---------- */
  const sd = (p, q, n) => n.indexOf(p) < n.indexOf(q) ? p + q : q + p; // tên đoạn theo thứ tự trong tên tam giác
  // tam giác vuông tại X: XY = c (nằm ngang), XZ = b (thẳng đứng); o.m: lật ngang
  const RT = (X, Y, Z, c, b, o = {}) => { const m = o.m ? -1 : 1; const Pt = { [X]: [0, 0], [Y]: [m * c, 0], [Z]: [0, b] }; return FG(Object.assign({ poly: [[X, Y, Z]], ra: [[X, Y, Z]] }, o, { P: Object.assign(Pt, o.P2 || {}) })); };
  const RTP = (X, Y, Z, c, b, m) => ({ [X]: [0, 0], [Y]: [(m ? -1 : 1) * c, 0], [Z]: [0, b] });
  // tam giác vuông tại A, cạnh huyền BC = a nằm ngang, góc B = Bd, đường cao AH
  const ALTP = (A, B, C, a, Bd, Hn) => { const c = a * cs(Bd); const Pa = [c * cs(Bd), c * sn(Bd)]; return { [A]: Pa, [B]: [0, 0], [C]: [a, 0], [Hn || "H"]: [Pa[0], 0] }; };
  const ALT = (A, B, C, a, Bd, o = {}) => { const Hn = o.Hn || "H"; const Pt = ALTP(A, B, C, a, Bd, Hn); return FG(Object.assign({ poly: [[A, B, C]], seg: [[A, Hn, 0, 1.5]], ra: [[A, B, C], [Hn, C, A]] }, o, { P: Object.assign(Pt, o.P2 || {}) })); };
  const NAx = ex => NA.filter(n => !n.some(x => ex.includes(x))); // bỏ bộ tên trùng với điểm phụ
  const rot = (r, n) => { const k = R(r, 0, 2); return [n[k], n[(k + 1) % 3], n[(k + 2) % 3]]; };
  const FN = { sin: "\\sin", cos: "\\cos", tan: "\\tan", cot: "\\cot" };
  const fv = (f, d) => f === "sin" ? sn(d) : f === "cos" ? cs(d) : f === "tan" ? tn(d) : ct(d);
  const TEN_TS = { sin: "sin", cos: "côsin", tan: "tang", cot: "côtang" };
  const DN_TS = { sin: "cạnh đối chia cạnh huyền", cos: "cạnh kề chia cạnh huyền", tan: "cạnh đối chia cạnh kề", cot: "cạnh kề chia cạnh đối" };
  const DEF_TS = `Với góc nhọn ${M("\\alpha")} của tam giác vuông: ${M("\\sin\\alpha = \\dfrac{\\text{đối}}{\\text{huyền}}")}, ${M("\\cos\\alpha = \\dfrac{\\text{kề}}{\\text{huyền}}")}, ${M("\\tan\\alpha = \\dfrac{\\text{đối}}{\\text{kề}}")}, ${M("\\cot\\alpha = \\dfrac{\\text{kề}}{\\text{đối}}")}.`;
  const MEO_TS = `Mẹo nhớ: "Sin đi học (đối/huyền), Cos không hư (kề/huyền), Tan đoàn kết (đối/kề), Cot kết đoàn (kề/đối)".`;
  const HT_TS = `Trong tam giác vuông, mỗi cạnh góc vuông bằng: cạnh huyền nhân sin góc đối hoặc nhân côsin góc kề; cạnh góc vuông kia nhân tang góc đối hoặc nhân côtang góc kề.`;

  /* ======================= CẢNH GIỚI 1 – NHẬN BIẾT ======================= */
  // 001 định nghĩa tỉ số lượng giác bằng tỉ số hai cạnh
  add(1, B11, "Định nghĩa tỉ số lượng giác của góc nhọn", GK + "trường THCS Đồi Ngô – Bắc Ninh (Câu 16)", r => {
    const n = P(r, NS), [X, Y, Z] = rot(r, n), V = P(r, [Y, Z]), W = V === Y ? Z : Y, f = P(r, ["sin", "cos", "tan", "cot"]);
    const c0 = R(r, 3, 9), b0 = GEN(r, () => { const v = R(r, 3, 9); return v !== c0 ? v : 0; }), m = R(r, 0, 1);
    const doi = sd(X, W, n), ke = sd(X, V, n), hy = sd(V, W, n);
    const fr = (u, v) => `\\dfrac{${u}}{${v}}`;
    const RA = { sin: fr(doi, hy), cos: fr(ke, hy), tan: fr(doi, ke), cot: fr(ke, doi) };
    const a = M(RA[f]), d = ["sin", "cos", "tan", "cot"].filter(g => g !== f).map(g => M(RA[g]));
    const fig = RT(X, Y, Z, c0, b0, { m, an: [[V, X, W, ""]] });
    return { t: "mc", q: `Cho tam giác ${n.join("")} vuông tại ${X} (như hình). Khi đó ${M(FN[f] + " " + HAT(V))} bằng`, a, d, fig,
      gy: `Với góc ${V}: cạnh đối là ${doi}, cạnh kề là ${ke}, cạnh huyền là ${hy}.`, c: { k: "m001", f, V, pts: RTP(X, Y, Z, c0, b0, m) },
      lg: LG(`Xác định cạnh đối, cạnh kề của góc ${V} và cạnh huyền, rồi dùng định nghĩa ${TEN_TS[f]}.`, [
        S(`Góc ${V}: đối ${doi}, kề ${ke}, huyền ${hy}.`, `Trong tam giác vuông, cạnh huyền là cạnh đối diện góc vuông; với một góc nhọn, cạnh góc vuông nằm trên cạnh của góc là cạnh kề, cạnh góc vuông còn lại là cạnh đối.`,
          `Góc vuông ở ${X} nên cạnh huyền là ${hy}; góc ${V} được tạo bởi hai cạnh ${ke} và ${hy}.`, [`Cạnh huyền: ${hy} (đối diện góc vuông ${X}).`, `Cạnh kề góc ${V}: ${ke} (cạnh góc vuông đi qua đỉnh ${V}).`, `Cạnh đối góc ${V}: ${doi} (cạnh góc vuông không đi qua ${V}).`]),
        S(`${M(FN[f] + " " + HAT(V) + " = " + RA[f])}.`, DEF_TS, `${TEN_TS[f]} = ${DN_TS[f]}.`, [`${M(FN[f] + " " + HAT(V) + " = " + RA[f])}.`], MEO_TS)],
        `Chọn ${M(FN[f] + " " + HAT(V) + " = " + RA[f])}.`) };
  });
  // 002 tính sin, côsin khi biết ba cạnh
  add(1, B11, "Tính tỉ số lượng giác khi biết độ dài các cạnh", GK + "trường THCS Đồi Ngô – Bắc Ninh (Câu 18)", r => {
    const n = P(r, NS), [X, Y, Z] = rot(r, n), t = P(r, TRIP.slice(0, 5)), k = R(r, 1, 6), sw = R(r, 0, 1), m = R(r, 0, 1);
    const c0 = (sw ? t[1] : t[0]) * k, b0 = (sw ? t[0] : t[1]) * k, h0 = t[2] * k; // XY = c0, XZ = b0
    const V = P(r, [Y, Z]), f = P(r, ["sin", "cos"]);
    const op = V === Y ? b0 : c0, ad = V === Y ? c0 : b0;
    const num0 = f === "sin" ? op : ad, other = f === "sin" ? ad : op;
    const a = M(FT(num0, h0)), d = D3(a, [M(FT(other, h0)), M(FT(num0, other)), M(FT(h0, num0)), M(FT(other, num0))]);
    const W = V === Y ? Z : Y, doi = sd(X, W, n), ke = sd(X, V, n), hy = sd(V, W, n);
    const fig = RT(X, Y, Z, c0, b0, { m, an: [[V, X, W, ""]], lb: [[X, Y, String(c0)], [X, Z, String(b0)], [Y, Z, String(h0)]] });
    return { t: "mc", q: `Cho tam giác ${n.join("")} vuông tại ${X} có ${M(sd(X, Y, n) + " = " + c0)}, ${M(sd(X, Z, n) + " = " + b0)}, ${M(sd(Y, Z, n) + " = " + h0)} (như hình). Giá trị của ${M(FN[f] + " " + HAT(V))} là`, a, d, fig,
      gy: `${f === "sin" ? "sin = cạnh đối : cạnh huyền" : "côsin = cạnh kề : cạnh huyền"}.`, c: { k: "m002", f, V, pts: RTP(X, Y, Z, c0, b0, m) },
      lg: LG(`Tìm cạnh ${f === "sin" ? "đối" : "kề"} của góc ${V} và cạnh huyền rồi lập tỉ số, rút gọn.`, [
        S(`${f === "sin" ? `Cạnh đối góc ${V} là ${doi} = ${op}` : `Cạnh kề góc ${V} là ${ke} = ${ad}`}; cạnh huyền ${hy} = ${h0}.`, `Cạnh huyền đối diện góc vuông; cạnh kề nằm trên cạnh của góc, cạnh đối nằm đối diện góc.`,
          `Góc vuông tại ${X} nên ${hy} là cạnh huyền.`, [`Cạnh huyền: ${M(hy + " = " + h0)}.`, `Cạnh đối góc ${V}: ${M(doi + " = " + op)}; cạnh kề góc ${V}: ${M(ke + " = " + ad)}.`]),
        S(`${M(FN[f] + " " + HAT(V) + " = \\dfrac{" + num0 + "}{" + h0 + "} = " + FT(num0, h0))}.`, DEF_TS, `Thay độ dài vào công thức rồi rút gọn phân số.`,
          [`${M(FN[f] + " " + HAT(V) + " = \\dfrac{" + (f === "sin" ? doi : ke) + "}{" + hy + "} = \\dfrac{" + num0 + "}{" + h0 + "}")}.`, `Chia cả tử và mẫu cho ${gcd(num0, h0)}: được ${M(FT(num0, h0))}.`],
          `Kiểm tra lại: sin và côsin của góc nhọn luôn nhỏ hơn 1 (tử nhỏ hơn mẫu).`)],
        `Chọn ${M(FN[f] + " " + HAT(V) + " = " + FT(num0, h0))}.`) };
  });
  // 003 tang, côtang từ hai cạnh góc vuông
  add(1, B11, "Tính tang, côtang khi biết hai cạnh góc vuông", GK + "trường THCS Đinh Tiên Hoàng – Ninh Bình (Câu 7)", r => {
    const n = P(r, NS), [X, Y, Z] = rot(r, n), m = R(r, 0, 1), f = P(r, ["tan", "cot"]), V = P(r, [Y, Z]);
    const [c0, b0] = GEN(r, () => { const c = R(r, 2, 24), b = R(r, 2, 24); if (c === b) return 0; const op = V === Y ? b : c, ad = V === Y ? c : b; const s = f === "tan" ? FR(op, ad) : FR(ad, op); return s.includes("/") && ok4(s) ? [c, b] : 0; });
    const op = V === Y ? b0 : c0, ad = V === Y ? c0 : b0, W = V === Y ? Z : Y, doi = sd(X, W, n), ke = sd(X, V, n);
    const p = f === "tan" ? op : ad, q = f === "tan" ? ad : op;
    const fig = RT(X, Y, Z, c0, b0, { m, an: [[V, X, W, ""]], lb: [[X, Y, String(c0)], [X, Z, String(b0)]] });
    return { t: "num", q: `Cho tam giác ${n.join("")} vuông tại ${X} có ${M(sd(X, Y, n) + " = " + c0)} cm, ${M(sd(X, Z, n) + " = " + b0)} cm. Tính ${M(FN[f] + " " + HAT(V))} (viết dạng phân số tối giản a/b).`, a: FR(p, q), fig,
      gy: `${f === "tan" ? "tang = cạnh đối : cạnh kề" : "côtang = cạnh kề : cạnh đối"}; không cần tính cạnh huyền.`, c: { k: "m003", f, V, pts: RTP(X, Y, Z, c0, b0, m) },
      lg: LG(`Tang và côtang chỉ dùng hai cạnh góc vuông.`, [
        S(`Góc ${V}: cạnh đối ${doi} = ${op}, cạnh kề ${ke} = ${ad}.`, `Cạnh kề của góc nhọn là cạnh góc vuông đi qua đỉnh góc đó; cạnh đối là cạnh góc vuông còn lại.`, `Góc vuông tại ${X}; góc ${V} có đỉnh ${V}.`,
          [`${ke} đi qua ${V} nên là cạnh kề: ${M(ke + " = " + ad)}.`, `${doi} không đi qua ${V} nên là cạnh đối: ${M(doi + " = " + op)}.`]),
        S(`${M(FN[f] + " " + HAT(V) + " = \\dfrac{" + p + "}{" + q + "} = " + FT(p, q))}.`, DEF_TS, `Lập tỉ số rồi rút gọn.`, [`${M(FN[f] + " " + HAT(V) + " = \\dfrac{" + (f === "tan" ? doi : ke) + "}{" + (f === "tan" ? ke : doi) + "} = \\dfrac{" + p + "}{" + q + "}")}.`, `Rút gọn: ${M(FT(p, q))}.`], `Lỗi hay gặp: đảo ngược tử và mẫu (nhầm tang với côtang).`)],
        `${M(FN[f] + " " + HAT(V) + " = " + FT(p, q))}.`) };
  });
  // 004 tỉ số lượng giác của hai góc phụ nhau
  add(1, B11, "Tỉ số lượng giác của hai góc phụ nhau", GK + "trường THCS Chu Văn An – Huế (Câu 3)", r => {
    const a0 = GEN(r, () => { const v = R(r, 10, 80); return v !== 45 ? v : 0; }), f = P(r, ["sin", "cos", "tan", "cot"]);
    const g = { sin: "cos", cos: "sin", tan: "cot", cot: "tan" }[f], b0 = 90 - a0;
    const T = (h, x) => M(FN[h] + " " + DG(x));
    const a = T(g, b0), d = [T(g, a0), T(f, b0), T(f === "sin" || f === "cos" ? (f === "sin" ? "tan" : "cot") : (f === "tan" ? "sin" : "cos"), b0)];
    const fig = RT("A", "B", "C", 4, 4 * tn(a0), { an: [["B", "A", "C", DG(a0).replace("^\\circ", "°")], ["C", "A", "B", (b0) + "°"]] });
    return { t: "mc", q: `Biểu thức nào sau đây bằng ${T(f, a0)}?`, a, d, fig,
      gy: `${a0}° và ${b0}° là hai góc phụ nhau (tổng bằng 90°).`, c: { k: "m004", f, a0, opts: [a, ...d] },
      lg: LG(`Hai góc phụ nhau thì sin góc này bằng côsin góc kia, tang góc này bằng côtang góc kia.`, [
        S(`${M(DG(a0) + " + " + DG(b0) + " = " + DG(90))}: hai góc phụ nhau.`, `Hai góc có tổng bằng ${M(DG(90))} gọi là hai góc phụ nhau (như hai góc nhọn ${M("B, C")} của tam giác ${M("ABC")} vuông tại ${M("A")}).`, `Tính tổng hai góc.`, [`${M(a0 + " + " + b0 + " = 90")}.`, `Trong tam giác vuông ở hình, ${M(HAT("B") + " = " + DG(a0))} thì ${M(HAT("C") + " = " + DG(b0))}.`]),
        S(`${M(FN[f] + " " + DG(a0) + " = " + FN[g] + " " + DG(b0))}.`, `Nếu ${M("\\alpha + \\beta = 90^\\circ")} thì ${M("\\sin\\alpha = \\cos\\beta,\\ \\cos\\alpha = \\sin\\beta,\\ \\tan\\alpha = \\cot\\beta,\\ \\cot\\alpha = \\tan\\beta")}.`, `Áp dụng với ${M("\\alpha = " + DG(a0))}, ${M("\\beta = " + DG(b0))}.`,
          [`Cạnh đối của góc B chính là cạnh kề của góc C, nên ${M(FN[f] + " B = " + FN[g] + " C")}.`, `Vậy ${M(FN[f] + " " + DG(a0) + " = " + FN[g] + " " + DG(b0))}.`], `Lỗi hay gặp: giữ nguyên tên tỉ số (${M(FN[f] + " " + DG(b0))}) – phải đổi sin↔côsin, tang↔côtang.`)],
        `Chọn ${M(FN[g] + " " + DG(b0))}.`) };
  });
  // 005 tỉ số lượng giác của góc đặc biệt
  const SPV = { sin: { 30: [1, 1, 2], 45: [1, 2, 2], 60: [1, 3, 2] }, cos: { 30: [1, 3, 2], 45: [1, 2, 2], 60: [1, 1, 2] }, tan: { 30: [1, 3, 3], 45: [1, 1, 1], 60: [1, 3, 1] }, cot: { 30: [1, 3, 1], 45: [1, 1, 1], 60: [1, 3, 3] } };
  const SQ = (p, rr, q) => { const g = gcd(p, q); p /= g; q /= g; const core = rr === 1 ? String(p) : (p === 1 ? "" : p) + "\\sqrt{" + rr + "}"; return q === 1 ? core : "\\dfrac{" + core + "}{" + q + "}"; };
  add(1, B11, "Tỉ số lượng giác của góc đặc biệt", GK + "Trung tâm GDTX tỉnh Cà Mau (Câu 10)", r => {
    const f = P(r, ["sin", "cos", "tan", "cot"]), g0 = P(r, [30, 45, 60]), kk = R(r, 2, 24);
    const [p, rr, q] = SPV[f][g0]; const A = SQ(kk * p, rr, q);
    const alt = [];
    [30, 45, 60].forEach(x => { if (x !== g0) { const [p2, r2, q2] = SPV[f][x]; alt.push(M(SQ(kk * p2, r2, q2))); } });
    ["sin", "cos", "tan", "cot"].forEach(h => { const [p2, r2, q2] = SPV[h][g0]; alt.push(M(SQ(kk * p2, r2, q2))); });
    const a = M(A), d = D3(a, SH(r, alt), j => [M(SQ(kk * j + kk, 3, 2))]);
    const fig = RT("A", "B", "C", 4, 4 * tn(g0), { an: [["B", "A", "C", g0 + "°"]] });
    return { t: "mc", q: `Giá trị của biểu thức ${M(kk + FN[f] + " " + DG(g0))} là`, a, d, fig,
      gy: `Nhớ bảng giá trị lượng giác của các góc ${M("30^\\circ, 45^\\circ, 60^\\circ")}.`, c: { k: "m005", f, g0, kk, opts: [a, ...d] },
      lg: LG(`Thay giá trị đặc biệt của ${M(FN[f] + " " + DG(g0))} rồi nhân với ${kk}.`, [
        S(`${M(FN[f] + " " + DG(g0) + " = " + SQ(p, rr, q))}.`, `Bảng giá trị: ${M("\\sin 30^\\circ = \\cos 60^\\circ = \\tfrac12")}; ${M("\\sin 45^\\circ = \\cos 45^\\circ = \\tfrac{\\sqrt2}{2}")}; ${M("\\sin 60^\\circ = \\cos 30^\\circ = \\tfrac{\\sqrt3}{2}")}; ${M("\\tan 30^\\circ = \\cot 60^\\circ = \\tfrac{\\sqrt3}{3}")}; ${M("\\tan 45^\\circ = \\cot 45^\\circ = 1")}; ${M("\\tan 60^\\circ = \\cot 30^\\circ = \\sqrt3")}.`,
          `Tra đúng dòng ${TEN_TS[f]}, đúng cột ${g0}°.`, [`${M(FN[f] + " " + DG(g0) + " = " + SQ(p, rr, q))}.`], `Mẹo nhớ: sin của 30°, 45°, 60° lần lượt là ${M("\\tfrac{\\sqrt1}{2}, \\tfrac{\\sqrt2}{2}, \\tfrac{\\sqrt3}{2}")}; côsin thì đọc ngược lại.`),
        S(`${M(kk + " \\cdot " + SQ(p, rr, q) + " = " + A)}.`, `Nhân một số với một phân số: nhân số đó với tử rồi rút gọn.`, `Nhân ${kk} với giá trị vừa tra.`, [`${M(kk + " \\cdot " + SQ(p, rr, q) + " = " + A)}.`])],
        `Chọn ${M(A)}.`) };
  });
  // 006 dùng máy tính cầm tay tính tỉ số lượng giác
  add(1, B11, "Dùng máy tính cầm tay tính tỉ số lượng giác", GK + "trường THCS Lâm Sơn – Lâm Đồng (Câu 11)", r => {
    const [f, g0] = GEN(r, () => { const f = P(r, ["sin", "cos", "tan", "cot"]), g = R(r, 11, 79); if ([30, 45, 60].includes(g)) return 0; const v = fv(f, g); return safe(v, 2) && ok4(fx(v, 2)) ? [f, g] : 0; });
    const v = fv(f, g0), A = fx(v, 2);
    const fig = RT("A", "B", "C", 4, 4 * tn(g0), { an: [["B", "A", "C", g0 + "°"]] });
    return { t: "num", q: `Dùng máy tính cầm tay, tính ${M(FN[f] + " " + DG(g0))} (${LT(2)}).`, a: A, fig,
      gy: `Để máy ở chế độ độ (D)${f === "cot" ? "; côtang = 1 : tang" : ""}.`, c: { k: "m006", f, g0 },
      lg: LG(`Máy tính có sẵn phím sin, cos, tan; ${f === "cot" ? "côtang tính qua " + M("\\cot\\alpha = \\dfrac{1}{\\tan\\alpha}") : "bấm trực tiếp"}.`, [
        S(`${M(FN[f] + " " + DG(g0) + " \\approx " + C4(v))}.`, f === "cot" ? `${M("\\cot\\alpha = \\dfrac{1}{\\tan\\alpha}")} (vì côtang là nghịch đảo của tang: kề/đối = 1 : (đối/kề)).` : `Phím ${f} của máy tính cho giá trị ${TEN_TS[f]} của góc (đơn vị độ).`,
          `Chọn chế độ độ (SHIFT MODE → Deg), rồi bấm ${f === "cot" ? `1 ÷ tan ${g0} =` : `${f} ${g0} =`}.`, [`Màn hình hiện ${M(C4(v) + "\\ldots")}.`]),
        S(`Làm tròn: ${M(FN[f] + " " + DG(g0) + " \\approx " + VN(A))}.`, `Làm tròn đến hàng phần trăm: xét chữ số hàng phần nghìn, nếu ≥ 5 thì tăng chữ số hàng phần trăm thêm 1.`, `Nhìn chữ số thứ ba sau dấu phẩy.`, [`Chữ số hàng phần nghìn của ${M(C4(v))} là ${fx(v, 4).split(".")[1][2]}.`, `Kết quả: ${M(VN(A))}.`], `Lỗi hay gặp: máy để chế độ radian (R) sẽ cho kết quả sai hoàn toàn.`)],
        `${M(FN[f] + " " + DG(g0) + " \\approx " + VN(A))}.`) };
  });
  // 007 dùng máy tính tìm góc khi biết tỉ số lượng giác
  add(1, B11, "Tìm góc khi biết tỉ số lượng giác", GK + "trường THCS Tân Bình – Hải Phòng (Câu 2)", r => {
    const [f, v] = GEN(r, () => { const f = P(r, ["sin", "cos", "tan"]); const v = f === "tan" ? R(r, 20, 400) / 100 : R(r, 12, 95) / 100; const g = f === "sin" ? asn(v) : f === "cos" ? acs(v) : atn(v); return safe(g, 0) && g > 5 && g < 85 ? [f, v] : 0; });
    const g = f === "sin" ? asn(v) : f === "cos" ? acs(v) : atn(v), A = fx(g, 0), vs = VN(v.toFixed(2));
    const fig = RT("A", "B", "C", 4, 4 * tn(g), { an: [["B", "A", "C", "α"]] });
    return { t: "num", q: `Cho góc nhọn ${M("\\alpha")} thoả mãn ${M(FN[f] + "\\alpha = " + vs)}. Dùng máy tính cầm tay, tìm số đo góc ${M("\\alpha")} (${LTD}).`, a: A, fig,
      gy: `Bấm SHIFT ${f} (tức ${f}⁻¹) rồi nhập ${VT(v.toFixed(2))}.`, c: { k: "m007", f, v },
      lg: LG(`Biết tỉ số lượng giác, dùng phím ngược ${f}⁻¹ để tìm góc.`, [
        S(`${M("\\alpha \\approx " + VN(g.toFixed(2)) + "^\\circ")}.`, `Phím ${f}⁻¹ (SHIFT ${f}) cho góc nhọn ${M("\\alpha")} khi biết ${M(FN[f] + "\\alpha")}.`, `Để máy ở chế độ độ, bấm SHIFT ${f} ${VT(v.toFixed(2))} =.`, [`Màn hình: ${M(VN(g.toFixed(4)) + "\\ldots")}.`]),
        S(`Làm tròn đến độ: ${M("\\alpha \\approx " + DG(A))}.`, `Làm tròn đến hàng đơn vị: xét chữ số hàng phần mười.`, `Chữ số hàng phần mười là ${g.toFixed(4).split(".")[1][0]}.`, [`${Number(g.toFixed(4).split(".")[1][0]) >= 5 ? "≥ 5 nên tăng hàng đơn vị thêm 1." : "< 5 nên giữ nguyên hàng đơn vị."}`, `${M("\\alpha \\approx " + DG(A))}.`], `Kiểm tra lại: bấm ${f} ${A} = được khoảng ${VT(fx(fv(f, +A), 2))}, gần ${VT(v.toFixed(2))}.`)],
        `${M("\\alpha \\approx " + DG(A))}.`) };
  });
  // 008 kéo thả: hệ thức giữa cạnh và góc
  add(1, B12, "Hệ thức giữa cạnh và góc trong tam giác vuông", SGK + "Bài 12 (Định lí về hệ thức giữa cạnh và góc)", r => {
    const n = P(r, NS), [X, Y, Z] = rot(r, n), leg = P(r, [Y, Z]), kind = P(r, ["huyen", "canh"]), m = R(r, 0, 1);
    const o = leg === Y ? Z : Y; // leg = đỉnh mút của cạnh góc vuông cần tính: cạnh X-leg; góc đối là o, góc kề là leg
    const cg = sd(X, leg, n), hy = sd(Y, Z, n), kia = sd(X, o, n);
    const q = kind === "huyen" ? `Kéo thả vào chỗ trống: trong tam giác ${n.join("")} vuông tại ${X} (như hình), ${M(cg + " = " + hy + " \\cdot")} [[1]] ${M(HAT(o))} ${M("= " + hy + " \\cdot")} [[2]] ${M(HAT(leg))}.`
      : `Kéo thả vào chỗ trống: trong tam giác ${n.join("")} vuông tại ${X} (như hình), ${M(cg + " = " + kia + " \\cdot")} [[1]] ${M(HAT(o))} ${M("= " + kia + " \\cdot")} [[2]] ${M(HAT(leg))}.`;
    const slots = kind === "huyen" ? [M("\\sin"), M("\\cos")] : [M("\\tan"), M("\\cot")], extra = kind === "huyen" ? [M("\\tan"), M("\\cot")] : [M("\\sin"), M("\\cos")];
    const fig = RT(X, Y, Z, R(r, 4, 7), R(r, 3, 6), { m, an: [[o, X, leg, ""]] });
    return { t: "fill", q, slots, extra, fig, gy: `Cạnh ${cg} đối diện góc ${o} và kề góc ${leg}.`, c: { k: "m008", kind, X, leg, o, n },
      lg: LG(`Cạnh góc vuông ${cg} đối diện góc ${o}, nằm kề góc ${leg}.`, [
        S(`${cg} là cạnh đối của góc ${o}, cạnh kề của góc ${leg}.`, `Với một góc nhọn: cạnh góc vuông đi qua đỉnh góc là cạnh kề, cạnh góc vuông còn lại là cạnh đối.`, `Xét lần lượt góc ${o} và góc ${leg}.`, [`${cg} không đi qua ${o} nên là cạnh đối của góc ${o}.`, `${cg} đi qua ${leg} nên là cạnh kề của góc ${leg}.`]),
        S(kind === "huyen" ? `${M(cg + " = " + hy + " \\cdot \\sin " + HAT(o) + " = " + hy + " \\cdot \\cos " + HAT(leg))}.` : `${M(cg + " = " + kia + " \\cdot \\tan " + HAT(o) + " = " + kia + " \\cdot \\cot " + HAT(leg))}.`, HT_TS,
          kind === "huyen" ? `Nhân cạnh huyền ${hy} với sin góc đối hoặc côsin góc kề.` : `Nhân cạnh góc vuông kia ${kia} với tang góc đối hoặc côtang góc kề.`,
          kind === "huyen" ? [`Từ ${M("\\sin " + HAT(o) + " = \\dfrac{" + cg + "}{" + hy + "}")} có ${M(cg + " = " + hy + " \\cdot \\sin " + HAT(o))}.`, `Từ ${M("\\cos " + HAT(leg) + " = \\dfrac{" + cg + "}{" + hy + "}")} có ${M(cg + " = " + hy + " \\cdot \\cos " + HAT(leg))}.`]
            : [`Từ ${M("\\tan " + HAT(o) + " = \\dfrac{" + cg + "}{" + kia + "}")} có ${M(cg + " = " + kia + " \\cdot \\tan " + HAT(o))}.`, `Từ ${M("\\cot " + HAT(leg) + " = \\dfrac{" + cg + "}{" + kia + "}")} có ${M(cg + " = " + kia + " \\cdot \\cot " + HAT(leg))}.`])],
        kind === "huyen" ? `Ô 1 là ${M("\\sin")}, ô 2 là ${M("\\cos")}.` : `Ô 1 là ${M("\\tan")}, ô 2 là ${M("\\cot")}.`) };
  });
  // 009 chọn biểu thức tính cạnh góc vuông
  add(1, B12, "Tính cạnh góc vuông theo cạnh huyền và góc", GK + "trường THCS Lê Quý Đôn – Bắc Ninh (Câu 6)", r => {
    const n = P(r, NS), [X, Y, Z] = rot(r, n), hv = R(r, 5, 40), be = GEN(r, () => { const v = R(r, 20, 70); return v !== 45 ? v : 0; }), side = P(r, ["doi", "ke"]), m = R(r, 0, 1);
    const hy = sd(Y, Z, n), cg = side === "doi" ? sd(X, Z, n) : sd(X, Y, n);
    const E = (h) => M(h === "/sin" ? `\\dfrac{${hv}}{\\sin ${DG(be)}}` : h === "/cos" ? `\\dfrac{${hv}}{\\cos ${DG(be)}}` : `${hv}\\${h} ${DG(be)}`);
    const right = side === "doi" ? "sin" : "cos";
    const a = E(right), d = (side === "doi" ? ["cos", "tan", "/sin"] : ["sin", "cot", "/cos"]).map(E);
    const c0 = hv * cs(be), b0 = hv * sn(be);
    const fig = RT(X, Y, Z, c0, b0, { m, an: [[Y, X, Z, be + "°"]], lb: [[Y, Z, String(hv)]] });
    return { t: "mc", q: `Cho tam giác ${n.join("")} vuông tại ${X} có ${M(hy + " = " + hv)} cm, ${M(HAT(Y) + " = " + DG(be))} (như hình). Độ dài cạnh ${M(cg)} bằng`, a, d, fig,
      gy: `${cg} là cạnh ${side === "doi" ? "đối" : "kề"} của góc ${Y}.`, c: { k: "m009", side, hv, be, opts: [a, ...d] },
      lg: LG(`Biết cạnh huyền và một góc nhọn: cạnh góc vuông = cạnh huyền × sin góc đối = cạnh huyền × côsin góc kề.`, [
        S(`${cg} là cạnh ${side === "doi" ? "đối" : "kề"} của góc ${Y}.`, `Cạnh kề đi qua đỉnh góc, cạnh đối không đi qua đỉnh góc.`, `Xét góc ${Y}.`, [`${cg} ${side === "doi" ? "không đi qua" : "đi qua"} đỉnh ${Y}.`]),
        S(`${M(cg + " = " + hy + " \\cdot \\" + right + " " + HAT(Y) + " = " + hv + "\\" + right + " " + DG(be))}.`, HT_TS, `Thay ${M(hy + " = " + hv)}, ${M(HAT(Y) + " = " + DG(be))}.`, [`${M(cg + " = " + hy + "\\cdot\\" + right + " " + HAT(Y))}.`, `${M("= " + hv + "\\" + right + " " + DG(be))} (cm).`], `Lỗi hay gặp: chia cho sin (đó là cách tính cạnh huyền).`)],
        `Chọn ${M(cg + " = " + hv + "\\" + right + " " + DG(be))}.`) };
  });
  // 010 đúng/sai: tỉ số lượng giác của hai góc phụ nhau
  add(1, B11, "Xét đúng sai về tỉ số lượng giác của hai góc phụ nhau", GK + "trường THCS Hoài Nhơn Bắc – Gia Lai (Câu 14)", r => {
    const a0 = GEN(r, () => { const v = R(r, 12, 78); return v !== 45 ? v : 0; }), pr = P(r, [["sin", "cos"], ["cos", "sin"], ["tan", "cot"], ["cot", "tan"]]), kind = R(r, 0, 2);
    const b0 = kind === 0 ? 90 - a0 : kind === 1 ? a0 : 90 - a0 + P(r, [-10, 10]);
    const ok = kind === 0;
    const fig = RT("A", "B", "C", 4, 4 * tn(a0), { an: [["B", "A", "C", a0 + "°"]] });
    return { t: "tf", q: `Khẳng định: ${M(FN[pr[0]] + " " + DG(a0) + " = " + FN[pr[1]] + " " + DG(b0))}.`, a: ok, fig,
      gy: `${FN[pr[0]].slice(1)} góc này bằng ${FN[pr[1]].slice(1)} góc kia khi hai góc phụ nhau (tổng 90°).`, c: { k: "m010", pr, a0, b0 },
      lg: LG(`Đẳng thức ${M(FN[pr[0]] + "\\alpha = " + FN[pr[1]] + "\\beta")} (với góc nhọn) đúng khi ${M("\\alpha + \\beta = 90^\\circ")}.`, [
        S(`${M(a0 + "^\\circ + " + b0 + "^\\circ = " + (a0 + b0) + "^\\circ")}.`, `Hai góc phụ nhau: tổng bằng ${M("90^\\circ")}.`, `Cộng hai số đo.`, [`${M(a0 + " + " + b0 + " = " + (a0 + b0))}.`, `${a0 + b0 === 90 ? "Tổng bằng 90° nên hai góc phụ nhau." : "Tổng khác 90° nên hai góc không phụ nhau."}`]),
        S(ok ? `Đúng theo tính chất hai góc phụ nhau.` : `${M(FN[pr[0]] + " " + DG(a0) + " \\approx " + C4(fv(pr[0], a0)))} còn ${M(FN[pr[1]] + " " + DG(b0) + " \\approx " + C4(fv(pr[1], b0)))}.`, `Nếu ${M("\\alpha + \\beta = 90^\\circ")} thì ${M("\\sin\\alpha = \\cos\\beta")}, ${M("\\tan\\alpha = \\cot\\beta")} (và ngược lại).`,
          ok ? `Áp dụng với ${M("\\alpha = " + DG(a0) + ",\\ \\beta = " + DG(b0))}.` : `Hai góc không phụ nhau nên dùng máy tính so sánh hai vế.`, ok ? [`${M(FN[pr[0]] + " " + DG(a0) + " = " + FN[pr[1]] + " " + DG(90 - a0))}.`] : [`Hai giá trị khác nhau nên đẳng thức sai.`, `Đúng phải là ${M(FN[pr[0]] + " " + DG(a0) + " = " + FN[pr[1]] + " " + DG(90 - a0))}.`])],
        `Khẳng định ${ok ? "ĐÚNG" : "SAI"}.`) };
  });
  /* ======================= CẢNH GIỚI 2 – NHẬN BIẾT ======================= */
  // 011 cạnh góc vuông = cạnh huyền × sin góc đối (× cos góc kề)
  add(2, B12, "Tính cạnh góc vuông khi biết cạnh huyền và góc nhọn", GK + "trường THCS Đồi Ngô – Bắc Ninh (Câu 13)", r => {
    const n = P(r, NS), [X, Y, Z] = rot(r, n), m = R(r, 0, 1);
    const [hv, be, side] = GEN(r, () => { const hv = R(r, 6, 60), be = R(r, 20, 70), side = P(r, ["doi", "ke"]); const v = side === "doi" ? hv * sn(be) : hv * cs(be); return safe(v, 1) && be !== 45 && ok4(fx(v, 1)) ? [hv, be, side] : 0; });
    const v = side === "doi" ? hv * sn(be) : hv * cs(be), A = fx(v, 1), hy = sd(Y, Z, n), cg = side === "doi" ? sd(X, Z, n) : sd(X, Y, n), f = side === "doi" ? "sin" : "cos";
    const fig = RT(X, Y, Z, hv * cs(be), hv * sn(be), { m, an: [[Y, X, Z, be + "°"]], lb: [[Y, Z, hv + " cm"], [side === "doi" ? X : X, side === "doi" ? Z : Y, "?"]] });
    return { t: "num", q: `Cho tam giác ${n.join("")} vuông tại ${X} có ${M(hy + " = " + hv)} cm, ${M(HAT(Y) + " = " + DG(be))}. Tính độ dài ${M(cg)} theo đơn vị cm (${LT(1)}).`, a: A, fig,
      gy: `${cg} là cạnh ${side === "doi" ? "đối" : "kề"} của góc ${Y}: nhân cạnh huyền với ${side === "doi" ? "sin" : "côsin"} góc ${Y}.`, c: { k: "m011", hv, be, side },
      lg: LG(`Biết cạnh huyền và góc nhọn, cạnh góc vuông = cạnh huyền × ${side === "doi" ? "sin góc đối" : "côsin góc kề"}.`, [
        S(`${M(cg + " = " + hy + " \\cdot \\" + f + " " + HAT(Y))}.`, HT_TS, `${cg} ${side === "doi" ? "đối diện" : "kề với"} góc ${Y}, cạnh huyền là ${hy}.`, [`Góc vuông tại ${X} nên ${hy} là cạnh huyền.`, `${cg} ${side === "doi" ? "không đi qua" : "đi qua"} ${Y} nên là cạnh ${side === "doi" ? "đối" : "kề"} của góc ${Y}.`]),
        S(`${M(cg + " = " + hv + "\\" + f + " " + DG(be) + " \\approx " + VN(A))} (cm).`, `Thay số rồi bấm máy tính (chế độ độ).`, `Bấm ${hv} × ${f} ${be} =.`, [`${M("\\" + f + " " + DG(be) + " \\approx " + C4(fv(f, be)))}.`, `${M(hv + " \\cdot " + C4(fv(f, be)) + " \\approx " + VN(v.toFixed(3)))}.`, `Làm tròn đến hàng phần mười: ${M(VN(A))}.`], `Kiểm tra lại: cạnh góc vuông phải nhỏ hơn cạnh huyền ${hv}.`)],
        `${M(cg + " \\approx " + VN(A))} cm.`) };
  });
  // 012 cạnh góc vuông = cạnh góc vuông kia × tan góc đối (trắc nghiệm)
  add(2, B12, "Tính cạnh góc vuông khi biết cạnh góc vuông kia và góc nhọn", GK + "Trung tâm GDTX tỉnh Cà Mau (Phần 3, Câu 4)", r => {
    const n = P(r, NS), [X, Y, Z] = rot(r, n), m = R(r, 0, 1);
    const [c0, be] = GEN(r, () => { const c0 = R(r, 4, 30), be = R(r, 20, 65); const v = c0 * tn(be); const all = [v, c0 * sn(be), c0 * cs(be), c0 / tn(be)].map(x => fx(x, 1)); return be !== 45 && safe(v, 1) && new Set(all).size === 4 ? [c0, be] : 0; });
    const v = c0 * tn(be), A = fx(v, 1), ke = sd(X, Y, n), doi = sd(X, Z, n);
    const o = x => M(VN(fx(x, 1))) + " cm", a = o(v), d = [o(c0 * sn(be)), o(c0 * cs(be)), o(c0 / tn(be))];
    const fig = RT(X, Y, Z, c0, v, { m, an: [[Y, X, Z, be + "°"]], lb: [[X, Y, c0 + " cm"], [X, Z, "?"]] });
    return { t: "mc", q: `Cho tam giác ${n.join("")} vuông tại ${X} có ${M(ke + " = " + c0)} cm, ${M(HAT(Y) + " = " + DG(be))}. Độ dài ${M(doi)} (${LT(1)}) là`, a, d, fig,
      gy: `${doi} đối diện góc ${Y}, ${ke} kề góc ${Y}: dùng tang.`, c: { k: "m012", c0, be, opts: [a, ...d] },
      lg: LG(`Biết một cạnh góc vuông và góc nhọn kề nó: cạnh góc vuông kia = cạnh đã biết × tang góc đối diện với cạnh cần tìm.`, [
        S(`${M(doi + " = " + ke + " \\cdot \\tan " + HAT(Y))}.`, HT_TS, `Với góc ${Y}: ${doi} là cạnh đối, ${ke} là cạnh kề.`, [`${M("\\tan " + HAT(Y) + " = \\dfrac{" + doi + "}{" + ke + "}")}.`, `Nhân hai vế với ${ke}: ${M(doi + " = " + ke + "\\cdot\\tan " + HAT(Y))}.`]),
        S(`${M(doi + " = " + c0 + "\\tan " + DG(be) + " \\approx " + VN(A))} (cm).`, `Thay số, bấm máy tính.`, `${M("\\tan " + DG(be) + " \\approx " + C4(tn(be)))}.`, [`${M(c0 + " \\cdot " + C4(tn(be)) + " \\approx " + VN(v.toFixed(3)))}.`, `Làm tròn: ${M(VN(A))} cm.`], `Lỗi hay gặp: dùng sin hoặc côsin – chỉ dùng khi biết cạnh huyền.`)],
        `Chọn ${M(VN(A))} cm.`) };
  });
  // 013 tìm góc khi biết hai cạnh góc vuông
  add(2, B12, "Tìm góc nhọn khi biết hai cạnh góc vuông", GK + "trường THCS Lê Quý Đôn – Bắc Ninh (Câu 14)", r => {
    const n = P(r, NS), [X, Y, Z] = rot(r, n), m = R(r, 0, 1), V = P(r, [Y, Z]);
    const [c0, b0] = GEN(r, () => { const c0 = R(r, 3, 30), b0 = R(r, 3, 30); if (c0 === b0) return 0; const g = V === Y ? atn(b0 / c0) : atn(c0 / b0); return safe(g, 0) ? [c0, b0] : 0; });
    const op = V === Y ? b0 : c0, ad = V === Y ? c0 : b0, g = atn(op / ad), A = fx(g, 0), W = V === Y ? Z : Y;
    const fig = RT(X, Y, Z, c0, b0, { m, an: [[V, X, W, "?"]], lb: [[X, Y, c0 + " cm"], [X, Z, b0 + " cm"]] });
    return { t: "num", q: `Cho tam giác ${n.join("")} vuông tại ${X} có ${M(sd(X, Y, n) + " = " + c0)} cm, ${M(sd(X, Z, n) + " = " + b0)} cm. Tính số đo góc ${M(V)} (${LTD}).`, a: A, fig,
      gy: `Biết cạnh đối và cạnh kề của góc ${V}: tính tang rồi bấm SHIFT tan.`, c: { k: "m013", V, pts: RTP(X, Y, Z, c0, b0, m) },
      lg: LG(`Hai cạnh góc vuông là cạnh đối và cạnh kề của góc ${V}, nên dùng tang.`, [
        S(`${M("\\tan " + HAT(V) + " = \\dfrac{" + sd(X, W, n) + "}{" + sd(X, V, n) + "} = \\dfrac{" + op + "}{" + ad + "}")}.`, `${M("\\tan\\alpha = \\dfrac{\\text{cạnh đối}}{\\text{cạnh kề}}")}.`, `Với góc ${V}: cạnh đối ${sd(X, W, n)} = ${op}, cạnh kề ${sd(X, V, n)} = ${ad}.`, [`${M("\\tan " + HAT(V) + " = \\dfrac{" + op + "}{" + ad + "} \\approx " + C4(op / ad))}.`]),
        S(`${M(HAT(V) + " \\approx " + DG(A))}.`, `Phím SHIFT tan (tan⁻¹) cho góc khi biết tang.`, `Bấm SHIFT tan ( ${op} ÷ ${ad} ) =.`, [`Được ${M(VN(g.toFixed(4)) + "^\\circ")}.`, `Làm tròn đến độ: ${M(DG(A))}.`], `Kiểm tra lại: góc đối diện cạnh dài hơn thì lớn hơn; ${op > ad ? `${op} > ${ad} nên góc ${V} > 45°` : `${op} < ${ad} nên góc ${V} < 45°`}.`)],
        `${M(HAT(V) + " \\approx " + DG(A))}.`) };
  });
  // 014 nhận ra góc đặc biệt từ tỉ lệ cạnh
  add(2, B11, "Nhận ra góc đặc biệt từ độ dài cạnh", SGK + "Bài 11 (Tỉ số lượng giác của các góc đặc biệt)", r => {
    const n = P(r, NS), [X, Y, Z] = rot(r, n), kind = P(r, ["huyen2", "can", "can3"]), a0 = R(r, 2, 30), ask = P(r, [Y, Z]), m = R(r, 0, 1);
    let q, gY, info, lb;
    if (kind === "huyen2") { q = `${M(sd(X, Y, n) + " = " + a0)} cm, ${M(sd(Y, Z, n) + " = " + 2 * a0)} cm`; gY = 60; info = [`${M("\\cos " + HAT(Y) + " = \\dfrac{" + sd(X, Y, n) + "}{" + sd(Y, Z, n) + "} = \\dfrac{" + a0 + "}{" + 2 * a0 + "} = \\dfrac12")}`, `${M("\\cos 60^\\circ = \\dfrac12")} nên ${M(HAT(Y) + " = 60^\\circ")}`]; lb = [[X, Y, String(a0)], [Y, Z, String(2 * a0)]]; }
    else if (kind === "can") { q = `${M(sd(X, Y, n) + " = " + sd(X, Z, n) + " = " + a0)} cm`; gY = 45; info = [`${M("\\tan " + HAT(Y) + " = \\dfrac{" + sd(X, Z, n) + "}{" + sd(X, Y, n) + "} = \\dfrac{" + a0 + "}{" + a0 + "} = 1")}`, `${M("\\tan 45^\\circ = 1")} nên ${M(HAT(Y) + " = 45^\\circ")}`]; lb = [[X, Y, String(a0)], [X, Z, String(a0)]]; }
    else { q = `${M(sd(X, Y, n) + " = " + a0)} cm, ${M(sd(X, Z, n) + " = " + a0 + "\\sqrt3")} cm`; gY = 60; info = [`${M("\\tan " + HAT(Y) + " = \\dfrac{" + sd(X, Z, n) + "}{" + sd(X, Y, n) + "} = \\dfrac{" + a0 + "\\sqrt3}{" + a0 + "} = \\sqrt3")}`, `${M("\\tan 60^\\circ = \\sqrt3")} nên ${M(HAT(Y) + " = 60^\\circ")}`]; lb = [[X, Y, String(a0)], [X, Z, a0 + "√3"]]; }
    const ans = ask === Y ? gY : 90 - gY;
    const a = M(DG(ans)), d = D3(a, [M(DG(90 - ans)), M(DG(ans === 45 ? 30 : 45)), M(DG(kind === "huyen2" ? 27 : 35)), M(DG(ans === 45 ? 60 : 90 - ans))]);
    const fig = RT(X, Y, Z, 1, tn(gY), { m, an: [[ask, X, ask === Y ? Z : Y, "?"]], lb });
    return { t: "mc", q: `Cho tam giác ${n.join("")} vuông tại ${X} có ${q}. Số đo góc ${M(ask)} là`, a, d, fig,
      gy: `Lập một tỉ số lượng giác của góc ${Y} rồi so với bảng giá trị góc đặc biệt.`, c: { k: "m014", kind, ask, X, Y, Z, gY },
      lg: LG(`Tỉ số hai cạnh cho ra một giá trị đặc biệt (${kind === "can" ? "1" : kind === "huyen2" ? "1/2" : "√3"}), từ đó nhận ra góc.`, [
        S(info[0] + ".", DEF_TS, `Chọn tỉ số dùng đúng hai cạnh đã biết.`, [info[0] + ".", info[1] + "."]),
        S(`${M(HAT(ask) + " = " + DG(ans))}.`, `Hai góc nhọn của tam giác vuông phụ nhau: ${M(HAT(Y) + " + " + HAT(Z) + " = 90^\\circ")}.`, ask === Y ? `Góc cần tìm chính là góc ${Y}.` : `Lấy 90° trừ góc ${Y}.`, ask === Y ? [`${M(HAT(Y) + " = " + DG(gY))}.`] : [`${M(HAT(Z) + " = 90^\\circ - " + DG(gY) + " = " + DG(90 - gY))}.`])],
        `Chọn ${M(DG(ans))}.`) };
  });
  // 015 côtang từ tang (tang và côtang là nghịch đảo)
  add(2, B11, "Quan hệ giữa tang và côtang", GK + "trường THCS Đinh Tiên Hoàng – Ninh Bình (Câu 6)", r => {
    const [p, q] = GEN(r, () => { const p = R(r, 1, 15), q = R(r, 1, 15); return p !== q && gcd(p, q) === 1 && ok4(q + "/" + p) && p !== 1 ? [p, q] : 0; });
    const kind = P(r, ["tc", "ct", "phu"]);
    const given = kind === "ct" ? `\\cot\\alpha = ${FT(p, q)}` : `\\tan\\alpha = ${FT(p, q)}`, ask = kind === "tc" ? "\\cot\\alpha" : kind === "ct" ? "\\tan\\alpha" : "\\tan(90^\\circ - \\alpha)";
    const fig = RT("A", "B", "C", q, p, { an: [["B", "A", "C", "α"]], lb: [["A", "C", String(p)], ["A", "B", String(q)]] });
    return { t: "num", q: `Cho góc nhọn ${M("\\alpha")} có ${M(given)}. Tính ${M(ask)} (viết dạng phân số a/b nếu cần).`, a: FR(q, p), fig,
      gy: kind === "phu" ? `${M("\\tan(90^\\circ-\\alpha) = \\cot\\alpha")}, mà côtang là nghịch đảo của tang.` : `${M("\\tan\\alpha \\cdot \\cot\\alpha = 1")}.`, c: { k: "m015", kind, p, q },
      lg: LG(`Tang và côtang của cùng một góc là hai số nghịch đảo${kind === "phu" ? "; tang của góc phụ bằng côtang của góc ban đầu" : ""}.`, [
        ...(kind === "phu" ? [S(`${M("\\tan(90^\\circ - \\alpha) = \\cot\\alpha")}.`, `Hai góc phụ nhau thì tang góc này bằng côtang góc kia.`, `${M("\\alpha")} và ${M("90^\\circ - \\alpha")} phụ nhau.`, [`${M("\\alpha + (90^\\circ - \\alpha) = 90^\\circ")}.`, `Nên ${M("\\tan(90^\\circ-\\alpha) = \\cot\\alpha")}.`])] : []),
        S(`${M("\\tan\\alpha\\cdot\\cot\\alpha = 1")}.`, `${M("\\tan\\alpha = \\dfrac{\\text{đối}}{\\text{kề}}")}, ${M("\\cot\\alpha = \\dfrac{\\text{kề}}{\\text{đối}}")} nên tích bằng 1.`, `Trong tam giác ở hình: cạnh đối ${p}, cạnh kề ${q}.`, [`${M("\\tan\\alpha = \\dfrac{" + p + "}{" + q + "}")}, ${M("\\cot\\alpha = \\dfrac{" + q + "}{" + p + "}")}.`, `${M("\\dfrac{" + p + "}{" + q + "} \\cdot \\dfrac{" + q + "}{" + p + "} = 1")}.`]),
        S(`${M(ask + " = " + FT(q, p))}.`, `Số nghịch đảo của ${M("\\dfrac ab")} là ${M("\\dfrac ba")}.`, `Đảo ngược phân số.`, [`${M(FT(p, q))} đảo ngược thành ${M(FT(q, p))}.`])],
        `${M(ask + " = " + FT(q, p))}.`) };
  });
  // 016 tỉ số lượng giác trong tam giác vuông có đường cao
  add(2, B11, "Tỉ số lượng giác trong tam giác vuông có đường cao", GK + "trường THCS Lê Quý Đôn – Bắc Ninh (Câu 2)", r => {
    const n = P(r, NA), [A, B, C] = n, Bd = GEN(r, () => { const v = R(r, 28, 62); return Math.abs(v - 45) > 4 ? v : 0; }), V = P(r, [B, C]), f = P(r, ["sin", "cos", "tan", "cot"]), via = P(r, ["sub", "goc"]);
    const W = V === B ? C : B;
    // tam giác con vuông tại H chứa góc V: (V, A, H): đối AH, kề VH, huyền AV ; tam giác con chứa góc HAW = góc V: đối WH, kề AH, huyền AW
    const T1 = { sin: [`${A}H`, `${A}${V}`], cos: [`${V}H`, `${A}${V}`], tan: [`${A}H`, `${V}H`], cot: [`${V}H`, `${A}H`] }; // trong tam giác A H V
    const T2 = { sin: [`${W}H`, `${A}${W}`], cos: [`${A}H`, `${A}${W}`], tan: [`${W}H`, `${A}H`], cot: [`${A}H`, `${W}H`] }; // góc HAW = góc V
    const src = via === "sub" ? T1 : T2;
    const fr = ([u, v]) => M(`\\dfrac{${u}}{${v}}`);
    const a = fr(src[f]), others = ["sin", "cos", "tan", "cot"].filter(g => g !== f && g !== { sin: "cos", cos: "sin", tan: "cot", cot: "tan" }[f]).concat([{ sin: "cos", cos: "sin", tan: "cot", cot: "tan" }[f]]);
    const d = D3(a, [fr(src[others[0]]), fr(src[others[1]]), fr([src[f][1], src[f][0]]), fr((via === "sub" ? T2 : T1)[others[0]])]);
    const pts = ALTP(A, B, C, 6, Bd);
    const fig = ALT(A, B, C, 6, Bd, { an: [[V, A, W, ""]] });
    return { t: "mc", q: `Cho tam giác ${n.join("")} vuông tại ${A}, đường cao ${A}H (như hình). Khẳng định nào sau đây đúng?`, a: M(`${FN[f]} ${HAT(V)} = ${a.slice(1, -1)}`), d: d.map(x => M(`${FN[f]} ${HAT(V)} = ${x.slice(1, -1)}`)), fig,
      gy: `Góc ${V} nằm trong tam giác vuông ${via === "sub" ? A + "H" + V : "(xét góc " + "H" + A + W + " bằng góc " + V + ")"}; xác định cạnh đối, kề, huyền.`, c: { k: "m016", f, V, pts },
      lg: LG(`Một góc nhọn có thể xét trong nhiều tam giác vuông khác nhau; ở đây ${via === "sub" ? `xét tam giác ${A}H${V} vuông tại H` : `dùng ${M(HAT("H" + A + W) + " = " + HAT(V))} (cùng phụ với góc ${W}) trong tam giác ${A}H${W} vuông tại H`}.`, [
        S(via === "sub" ? `Tam giác ${A}H${V} vuông tại H chứa góc ${V}.` : `${M(HAT("H" + A + W) + " = " + HAT(V))}.`, via === "sub" ? `Đường cao ${A}H vuông góc ${B}${C} tạo ra hai tam giác vuông tại H.` : `Hai góc cùng phụ với một góc thì bằng nhau.`,
          via === "sub" ? `Trong tam giác ${A}H${V}: cạnh huyền ${A}${V}, cạnh đối của góc ${V} là ${A}H, cạnh kề là ${V}H.` : `${M(HAT("H" + A + W) + " + " + HAT(W) + " = 90^\\circ")} (tam giác ${A}H${W} vuông tại H) và ${M(HAT(V) + " + " + HAT(W) + " = 90^\\circ")} (tam giác ${n.join("")} vuông tại ${A}).`,
          via === "sub" ? [`${M(A + "H \\perp " + B + C)} nên ${M(HAT(A + "H" + V) + " = 90^\\circ")}.`] : [`Suy ra ${M(HAT("H" + A + W) + " = " + HAT(V))}.`, `Trong tam giác ${A}H${W}: góc H${A}${W} có cạnh đối ${W}H, cạnh kề ${A}H, cạnh huyền ${A}${W}.`]),
        S(`${M(FN[f] + " " + HAT(V) + " = " + a.slice(1, -1))}.`, DEF_TS, `Lập tỉ số ${TEN_TS[f]} = ${DN_TS[f]}.`, [`${M(FN[f] + " " + HAT(V) + " = " + a.slice(1, -1))}.`], MEO_TS)],
        `Chọn ${M(FN[f] + " " + HAT(V) + " = " + a.slice(1, -1))}.`) };
  });
  // 017 cạnh huyền = cạnh góc vuông : sin góc đối
  add(2, B12, "Tính cạnh huyền khi biết cạnh góc vuông và góc nhọn", GK + "trường THCS Đồi Ngô – Bắc Ninh (Phần II, Câu 1a)", r => {
    const n = P(r, NS), [X, Y, Z] = rot(r, n), m = R(r, 0, 1);
    const [b0, be, kind] = GEN(r, () => { const b0 = R(r, 3, 30), be = R(r, 20, 70), kind = P(r, ["doi", "ke"]); const v = kind === "doi" ? b0 / sn(be) : b0 / cs(be); return be !== 45 && safe(v, 1) && ok4(fx(v, 1)) ? [b0, be, kind] : 0; });
    const f = kind === "doi" ? "sin" : "cos", v = b0 / fv(f, be), A = fx(v, 1), cg = kind === "doi" ? sd(X, Z, n) : sd(X, Y, n), hy = sd(Y, Z, n);
    const fig = RT(X, Y, Z, v * cs(be), v * sn(be), { m, an: [[Y, X, Z, be + "°"]], lb: [[X, kind === "doi" ? Z : Y, b0 + " cm"], [Y, Z, "?"]] });
    return { t: "num", q: `Cho tam giác ${n.join("")} vuông tại ${X} có ${M(cg + " = " + b0)} cm, ${M(HAT(Y) + " = " + DG(be))}. Tính độ dài cạnh huyền ${M(hy)} theo đơn vị cm (${LT(1)}).`, a: A, fig,
      gy: `${cg} là cạnh ${kind === "doi" ? "đối" : "kề"} của góc ${Y}: ${M(cg + " = " + hy + "\\cdot\\" + f + " " + HAT(Y))}, nên cạnh huyền = ${cg} : ${f} ${Y}.`, c: { k: "m017", b0, be, kind },
      lg: LG(`Từ hệ thức cạnh góc vuông = cạnh huyền × ${f} góc ${kind === "doi" ? "đối" : "kề"}, chia ngược để tìm cạnh huyền.`, [
        S(`${M(cg + " = " + hy + " \\cdot \\" + f + " " + HAT(Y))}.`, HT_TS, `${cg} ${kind === "doi" ? "đối diện" : "kề"} góc ${Y}.`, [`${M("\\" + f + " " + HAT(Y) + " = \\dfrac{" + cg + "}{" + hy + "}")}.`, `Nên ${M(cg + " = " + hy + "\\cdot\\" + f + " " + HAT(Y))}.`]),
        S(`${M(hy + " = \\dfrac{" + b0 + "}{\\" + f + " " + DG(be) + "} \\approx " + VN(A))} (cm).`, `Tìm thừa số chưa biết: lấy tích chia cho thừa số đã biết.`, `Chia ${b0} cho ${M("\\" + f + " " + DG(be))}.`, [`${M("\\" + f + " " + DG(be) + " \\approx " + C4(fv(f, be)))}.`, `${M(b0 + " : " + C4(fv(f, be)) + " \\approx " + VN(v.toFixed(3)))}.`, `Làm tròn: ${M(VN(A))}.`], `Kiểm tra lại: cạnh huyền phải lớn hơn ${b0}.`)],
        `${M(hy + " \\approx " + VN(A))} cm.`) };
  });
  // 018 góc tạo bởi đường cao và cạnh góc vuông
  add(2, B11, "Góc nhọn trong tam giác vuông có đường cao", GK + "Trung tâm GDTX tỉnh Cà Mau (Phần 3, Câu 3)", r => {
    const n = P(r, NA), [A, B, C] = n, Bd = GEN(r, () => { const v = R(r, 21, 69); return v !== 45 ? v : 0; }), ask = P(r, ["HAC", "BAH", "C"]);
    const ans = ask === "HAC" ? Bd : ask === "BAH" ? 90 - Bd : 90 - Bd;
    const nm = ask === "HAC" ? "H" + A + C : ask === "BAH" ? B + A + "H" : C;
    const fig = ALT(A, B, C, 6, Bd, { an: [[B, A, C, Bd + "°"]].concat(ask === "C" ? [[C, A, B, "?"]] : ask === "HAC" ? [[A, "H", C, "?", 22]] : [[A, B, "H", "?", 22]]) });
    return { t: "num", q: `Cho tam giác ${n.join("")} vuông tại ${A} có ${M(HAT(B) + " = " + DG(Bd))}, đường cao ${A}H. Tính số đo góc ${M(HAT(nm))} (đơn vị độ).`, a: ans, fig,
      gy: `Trong mỗi tam giác vuông, hai góc nhọn có tổng 90°.`, c: { k: "m018", Bd, ask, pts: ALTP(A, B, C, 6, Bd) },
      lg: LG(`Dùng tính chất: hai góc nhọn của tam giác vuông phụ nhau (áp dụng cho tam giác ${n.join("")} hoặc tam giác vuông tại H).`, [
        S(ask === "C" ? `${M(HAT(C) + " = 90^\\circ - " + DG(Bd))}.` : ask === "BAH" ? `Tam giác ${A}H${B} vuông tại H: ${M(HAT(B + A + "H") + " = 90^\\circ - " + HAT(B))}.` : `${M(HAT(C) + " = 90^\\circ - " + DG(Bd) + " = " + DG(90 - Bd))}.`,
          `Tổng ba góc của tam giác bằng ${M("180^\\circ")}, nên trong tam giác vuông hai góc nhọn có tổng ${M("90^\\circ")}.`, ask === "BAH" ? `Xét tam giác ${A}H${B} vuông tại H.` : `Xét tam giác ${n.join("")} vuông tại ${A}.`,
          ask === "BAH" ? [`${M(HAT(B + A + "H") + " = 90^\\circ - " + DG(Bd) + " = " + DG(90 - Bd))}.`] : [`${M(HAT(C) + " = 90^\\circ - " + DG(Bd) + " = " + DG(90 - Bd))}.`]),
        ...(ask === "HAC" ? [S(`Tam giác ${A}H${C} vuông tại H: ${M(HAT("H" + A + C) + " = 90^\\circ - " + DG(90 - Bd) + " = " + DG(Bd))}.`, `Hai góc nhọn của tam giác vuông phụ nhau.`, `Xét tam giác ${A}H${C} vuông tại H.`, [`${M(HAT("H" + A + C) + " = 90^\\circ - " + HAT(C))}.`, `${M("= 90^\\circ - " + DG(90 - Bd) + " = " + DG(Bd))}.`], `Nhận xét: ${M(HAT("H" + A + C) + " = " + HAT(B))} (cùng phụ với góc ${C}).`)] : [])],
        `${M(HAT(nm) + " = " + DG(ans))}.`) };
  });
  // 019 kéo thả: lập tỉ số lượng giác trong tam giác có đường cao
  add(2, B11, "Lập tỉ số lượng giác trong tam giác vuông có đường cao", SGK + "Bài 11 (Định nghĩa tỉ số lượng giác)", r => {
    const n = P(r, NA), [A, B, C] = n, Bd = GEN(r, () => { const v = R(r, 28, 62); return Math.abs(v - 45) > 4 ? v : 0; }), V = P(r, [B, C]), f = P(r, ["sin", "cos", "tan", "cot"]);
    const md = P(r, ["V", "A"]), Wn = V === B ? C : B;
    // md "V": góc V trong tam giác A H V; md "A": góc H A V (đỉnh A) trong tam giác A H V
    const T1 = md === "V" ? { sin: [`${A}H`, `${A}${V}`], cos: [`${V}H`, `${A}${V}`], tan: [`${A}H`, `${V}H`], cot: [`${V}H`, `${A}H`] } : { sin: [`${V}H`, `${A}${V}`], cos: [`${A}H`, `${A}${V}`], tan: [`${V}H`, `${A}H`], cot: [`${A}H`, `${V}H`] };
    const GN = md === "V" ? V : "H" + A + V;
    const slots = T1[f].map(M);
    const pool = [`${A}H`, `${V}H`, `${A}${V}`];
    const pts0 = ALTP(A, B, C, 6, Bd), Ln = sg => Math.hypot(pts0[sg[0]][0] - pts0[sg[1]][0], pts0[sg[0]][1] - pts0[sg[1]][1]);
    const tv = Ln(T1[f][0]) / Ln(T1[f][1]), third = pool.filter(x => !T1[f].includes(x));
    const cand = SH(r, [`${B}${C}`, `${Wn}H`, `${A}${Wn}`]).filter(e => { const pl = third.concat(T1[f], [e]); for (const u of pl) for (const v of pl) if (u !== v && !(u === T1[f][0] && v === T1[f][1]) && Math.abs(Ln(u) / Ln(v) - tv) < 1e-9) return false; return true; });
    const extra = third.map(M).concat([M(cand[0])]);
    const fig = ALT(A, B, C, 6, Bd, { an: [md === "V" ? [V, A, Wn, ""] : [A, "H", V, "", 22]] });
    return { t: "fill", q: `Cho tam giác ${n.join("")} vuông tại ${A}, đường cao ${A}H (như hình). Xét tam giác ${A}H${V}, kéo thả để được đẳng thức đúng: ${M(FN[f] + " " + HAT(GN) + " = ")} [[1]] : [[2]].`, slots, extra, fig,
      gy: `Tam giác ${A}H${V} vuông tại H, cạnh huyền ${A}${V}.`, c: { k: "m019", f, V, md, pts: ALTP(A, B, C, 6, Bd) },
      lg: LG(`Trong tam giác ${A}H${V} vuông tại H, xác định cạnh đối, cạnh kề của góc ${md === "V" ? V : "H" + A + V}.`, [
        S(md === "V" ? `Đối: ${A}H; kề: ${V}H; huyền: ${A}${V}.` : `Đối: ${V}H; kề: ${A}H; huyền: ${A}${V}.`, `Cạnh huyền đối diện góc vuông; cạnh kề đi qua đỉnh góc; cạnh đối không đi qua đỉnh góc.`, `Góc vuông tại H; đỉnh của góc đang xét là ${md === "V" ? V : A}.`, md === "V" ? [`Đối diện góc H là ${A}${V}: cạnh huyền.`, `${V}H đi qua ${V}: cạnh kề.`, `${A}H: cạnh đối.`] : [`Đối diện góc H là ${A}${V}: cạnh huyền.`, `${A}H đi qua ${A}: cạnh kề.`, `${V}H: cạnh đối.`]),
        S(`${M(FN[f] + " " + HAT(GN) + " = \\dfrac{" + T1[f][0] + "}{" + T1[f][1] + "}")}.`, DEF_TS, `${TEN_TS[f]} = ${DN_TS[f]}.`, [`Ô 1: ${T1[f][0]}; ô 2: ${T1[f][1]}.`], MEO_TS)],
        `Ô 1 là ${M(T1[f][0])}, ô 2 là ${M(T1[f][1])}.`) };
  });
  // 020 cạnh theo góc đặc biệt (giá trị đúng)
  add(2, B12, "Tính cạnh với góc đặc biệt (giá trị đúng)", SGK + "Bài 12 (Ví dụ giải tam giác vuông)", r => {
    const n = P(r, NS), [X, Y, Z] = rot(r, n), g = P(r, [30, 45, 60]), hv = 2 * R(r, 2, 30), side = P(r, ["doi", "ke"]), m = R(r, 0, 1);
    const f = side === "doi" ? "sin" : "cos", [p, rr, q] = SPV[f][g], A = SQ(hv * p, rr, q);
    const cand = [[1, 1, 2], [1, 3, 2], [1, 2, 2], [1, 3, 1], [2, 1, 1], [1, 3, 3]].map(([a1, b1, c1]) => M(SQ(hv * a1, b1, c1)));
    const a = M(A), d = D3(a, SH(r, cand));
    const cg = side === "doi" ? sd(X, Z, n) : sd(X, Y, n), hy = sd(Y, Z, n);
    const fig = RT(X, Y, Z, cs(g) * 4, sn(g) * 4, { m, an: [[Y, X, Z, g + "°"]], lb: [[Y, Z, String(hv)]] });
    return { t: "mc", q: `Cho tam giác ${n.join("")} vuông tại ${X} có ${M(hy + " = " + hv)} cm, ${M(HAT(Y) + " = " + DG(g))}. Độ dài ${M(cg)} bằng`, a: a + " cm", d: d.map(x => x + " cm"), fig,
      gy: `${cg} = ${hy} · ${f} ${g}°.`, c: { k: "m020", hv, g, side, opts: [a, ...d] },
      lg: LG(`Cạnh góc vuông = cạnh huyền × ${f} góc ${side === "doi" ? "đối" : "kề"}; ${M("\\" + f + " " + DG(g))} là giá trị đặc biệt.`, [
        S(`${M(cg + " = " + hy + "\\cdot\\" + f + " " + HAT(Y))}.`, HT_TS, `${cg} là cạnh ${side === "doi" ? "đối" : "kề"} của góc ${Y}.`, [`${M(cg + " = " + hv + "\\cdot\\" + f + " " + DG(g))}.`]),
        S(`${M(cg + " = " + hv + "\\cdot " + SQ(p, rr, q) + " = " + A)} (cm).`, `${M("\\" + f + " " + DG(g) + " = " + SQ(p, rr, q))}.`, `Thay giá trị đặc biệt rồi rút gọn.`, [`${M(hv + "\\cdot " + SQ(p, rr, q) + " = " + A)}.`], `Lỗi hay gặp: nhầm ${M("\\sin 30^\\circ")} với ${M("\\sin 60^\\circ")}.`)],
        `Chọn ${M(A)} cm.`) };
  });
  /* ---------- cảnh thực tế ---------- */
  // thang dựa tường: A chân tường (0,0), B chân thang (d,0), C đầu thang (0,h)
  const ladder = (d, h, lab, o = {}) => FG(Object.assign({ P: { A: [0, 0], B: [d, 0], C: [0, h] }, poly: [["A", "B", "C"]], ra: [["A", "B", "C"]], gr: [-0.15 * d, d * 1.25, 0], op: .18, xp: [[0, h * 1.12]],
    pre: T => pole(T, [0, 0], [0, h * 1.12], 6, "#9aa7b8"), ex: T => pole(T, [d, 0], [0, h], 3.5), an: [["B", "A", "C", lab || ""]], lp: { A: [-1, 1], C: [-1, 0], B: [1, 1] } }, o));
  // cột và bóng nắng: A chân cột (0,0), B đỉnh cột (0,h), C đầu bóng (d,0)
  const shadow = (d, h, lab, o = {}) => FG(Object.assign({ P: { A: [0, 0], B: [0, h], C: [d, 0] }, poly: [["A", "B", "C"]], ra: [["A", "B", "C"]], gr: [-0.2 * d, d * 1.15, 0], op: .2, xp: [[-0.25 * d, h + 0.25 * d * h / d]],
    pre: T => pole(T, [0, 0], [0, h], 5) + flag(T, [0, h]), ex: T => { const k2 = 0.3; const S2 = [-k2 * d, h + k2 * h]; return `<line x1="${f1(T(S2)[0])}" y1="${f1(T(S2)[1])}" x2="${f1(T([0, h])[0])}" y2="${f1(T([0, h])[1])}" stroke="#e08e0b" stroke-width="1.2" stroke-dasharray="4 3"/>` + sun(T, [-k2 * d * 1.1, h + k2 * h * 1.1]); },
    an: [["C", "A", "B", lab || ""]], lp: { A: [-1, 1], B: [-1, -0.3], C: [1, 1] } }, o));
  // tháp và người quan sát (mắt cao e): A chân tháp, B đỉnh, C mắt người (d, e), K hình chiếu của C lên tháp
  const tower = (d, h, e, lab, o = {}) => { const Pt = e > 0 ? { A: [0, 0], B: [0, h], C: [d, e], K: [0, e], D: [d, 0] } : { A: [0, 0], B: [0, h], C: [d, 0] };
    return FG(Object.assign({ P: Pt, poly: [e > 0 ? ["K", "C", "B"] : ["A", "C", "B"]], ra: [e > 0 ? ["K", "C", "B"] : ["A", "C", "B"]], gr: [-0.15 * d, d * 1.15, 0], op: .22, seg: e > 0 ? [["K", "A", 1], ["C", "D", 1]] : [],
      pre: T => { const A = T([0, 0]), B = T([0, h]); const w = 8; return `<rect x="${f1(A[0] - w)}" y="${f1(B[1])}" width="${2 * w}" height="${f1(A[1] - B[1])}" fill="#c9d3e0" stroke="${NAVY}" stroke-width="1"/>`; }, ex: T => e > 0 ? man(T, [d, 0], e) : man(T, [d, 0], h * 0.06),
      an: [["C", e > 0 ? "K" : "A", "B", lab || ""]], lp: { A: [-1, 1], B: [-1, -0.5], K: [-1, 0], D: [1, 1], C: [1, -0.6] } }, o)); };
  // dốc nghiêng: A chân dốc (0,0), B đỉnh dốc (L cos, L sin), H hình chiếu của B
  const slope = (Lx, Ly, lab, o = {}) => FG(Object.assign({ P: { A: [0, 0], H: [Lx, 0], B: [Lx, Ly] }, poly: [["A", "H", "B"]], ra: [["H", "A", "B"]], gr: [-0.08 * Lx, Lx * 1.1, 0], an: [["A", "H", "B", lab || "", 26]], lp: { A: [-1, 1], H: [1, 1], B: [1, -1] }, W: 260, H: 150 }, o));

  /* ======================= CẢNH GIỚI 3 – NHẬN BIẾT ======================= */
  // 021 thang dựa tường
  add(3, B12, "Bài toán thực tế: thang dựa vào tường", GK + "trường THCS Hoài Nhơn Bắc – Gia Lai (Phần III)", r => {
    const [L, al, ask] = GEN(r, () => { const L = R(r, 25, 90) / 10, al = R(r, 55, 80), ask = P(r, ["chan", "cao"]); const v = ask === "chan" ? L * cs(al) : L * sn(al); return safe(v, 1) ? [L, al, ask] : 0; });
    const v = ask === "chan" ? L * cs(al) : L * sn(al), A = fx(v, 1), f = ask === "chan" ? "cos" : "sin";
    const fig = ladder(L * cs(al), L * sn(al), al + "°", { lb: [["B", "C", VT(L) + " m"]] });
    return { t: "num", q: `Một chiếc thang dài ${VT(L)} m dựa vào bức tường thẳng đứng, thang tạo với mặt đất một góc ${M(DG(al))} (như hình). ${ask === "chan" ? "Chân thang cách chân tường bao nhiêu mét" : "Đầu thang chạm tường ở độ cao bao nhiêu mét"} (${LT(1)})?`, a: A, fig,
      gy: `Thang là cạnh huyền BC; ${ask === "chan" ? "AB kề góc B: dùng côsin" : "AC đối góc B: dùng sin"}.`, c: { k: "m021", L, al, ask },
      lg: LG(`Tường, mặt đất và thang tạo thành tam giác ABC vuông tại A; thang là cạnh huyền BC = ${VT(L)} m, góc B = ${al}°.`, [
        S(`${M((ask === "chan" ? "AB" : "AC") + " = BC \\cdot \\" + f + " B")}.`, HT_TS, ask === "chan" ? `AB (chân thang – chân tường) kề góc B.` : `AC (độ cao đầu thang) đối diện góc B.`, [`Tam giác ABC vuông tại A (tường vuông góc mặt đất).`, `${ask === "chan" ? "AB là cạnh kề góc B" : "AC là cạnh đối góc B"}, BC là cạnh huyền.`]),
        S(`${M((ask === "chan" ? "AB" : "AC") + " = " + VN(L) + "\\" + f + " " + DG(al) + " \\approx " + VN(A))} (m).`, `Thay số và bấm máy.`, `${M("\\" + f + " " + DG(al) + " \\approx " + C4(fv(f, al)))}.`, [`${M(VN(L) + "\\cdot " + C4(fv(f, al)) + " \\approx " + VN(v.toFixed(3)))}.`, `Làm tròn đến hàng phần mười: ${M(VN(A))}.`])],
        `${ask === "chan" ? "Chân thang cách chân tường" : "Đầu thang ở độ cao"} khoảng ${VT(A)} m.`) };
  });
  // 022 chiều cao cột cờ từ bóng nắng
  add(3, B12, "Bài toán thực tế: chiều cao cột theo bóng nắng", GK + "trường THCS Đồng Hỷ – Thái Nguyên (Tự luận)", r => {
    const vat = P(r, ["cột cờ", "cột điện", "cây cau", "tháp nước", "cột đèn"]);
    const [d, al] = GEN(r, () => { const d = R(r, 4, 30), al = R(r, 28, 65); const v = d * tn(al); return safe(v, 1) && ok4(fx(v, 1)) && al !== 45 ? [d, al] : 0; });
    const v = d * tn(al), A = fx(v, 1);
    const fig = shadow(d, v, al + "°", { lb: [["A", "C", d + " m"]] });
    return { t: "num", q: `Bóng của một ${vat} trên mặt đất dài ${d} m, tia nắng mặt trời tạo với mặt đất một góc ${M(DG(al))} (như hình). Tính chiều cao của ${vat} (${LT(1)}, đơn vị mét).`, a: A, fig,
      gy: `AB (chiều cao) đối diện góc C, AC (bóng) kề góc C: dùng tang.`, c: { k: "m022", d, al },
      lg: LG(`${vat[0].toUpperCase() + vat.slice(1)} AB, bóng AC và tia nắng BC tạo thành tam giác ABC vuông tại A, góc C = ${al}°.`, [
        S(`${M("AB = AC \\cdot \\tan C")}.`, HT_TS, `AB đối diện góc C, AC kề góc C.`, [`${M("\\tan C = \\dfrac{AB}{AC}")}.`, `Nên ${M("AB = AC\\cdot\\tan C")}.`]),
        S(`${M("AB = " + d + "\\tan " + DG(al) + " \\approx " + VN(A))} (m).`, `Thay số, bấm máy.`, `${M("\\tan " + DG(al) + " \\approx " + C4(tn(al)))}.`, [`${M(d + "\\cdot " + C4(tn(al)) + " \\approx " + VN(v.toFixed(3)))}.`, `Làm tròn: ${M(VN(A))} m.`], `Lỗi hay gặp: dùng sin (sin cần cạnh huyền – ở đây là tia nắng, chưa biết).`)],
        `${vat[0].toUpperCase() + vat.slice(1)} cao khoảng ${VT(A)} m.`) };
  });
  // 023 chiều cao tháp từ góc nâng (trắc nghiệm)
  add(3, B12, "Bài toán thực tế: góc nâng", GK + "trường THCS Lê Quý Đôn – Bắc Ninh (Câu 7)", r => {
    const vat = P(r, ["toà nhà", "tháp truyền hình", "ngọn hải đăng", "cây cổ thụ"]);
    const [d, al] = GEN(r, () => { const d = R(r, 15, 150), al = R(r, 25, 65); const vs = [d * tn(al), d * sn(al), d * cs(al), d / tn(al)]; return al !== 45 && safe(vs[0], 0) && new Set(vs.map(x => fx(x, 0))).size === 4 && vs[0] < 9999 ? [d, al] : 0; });
    const v = d * tn(al), o = x => M(fx(x, 0)) + " m";
    const fig = tower(d, v, 0, al + "°", { lb: [["A", "C", d + " m"]] });
    return { t: "mc", q: `Từ một điểm C trên mặt đất cách chân ${vat} ${d} m, người ta nhìn thấy đỉnh ${vat} với góc nâng ${M(DG(al))} (như hình). Chiều cao của ${vat} (${LT(0)}) là`, a: o(v), d: [o(d * sn(al)), o(d * cs(al)), o(d / tn(al))], fig,
      gy: `Góc nâng là góc giữa tia nhìn CB và mặt đất; AB đối, AC kề góc C.`, c: { k: "m023", d, al, opts: [o(v), o(d * sn(al)), o(d * cs(al)), o(d / tn(al))] },
      lg: LG(`Tam giác ABC vuông tại A (A là chân ${vat}, B là đỉnh), góc nâng ${M("\\widehat{ACB} = " + DG(al))}, AC = ${d} m.`, [
        S(`${M("AB = AC\\cdot\\tan C")}.`, HT_TS, `AB đối diện góc C, AC kề góc C.`, [`${M("\\tan C = \\dfrac{AB}{AC}")} nên ${M("AB = AC\\cdot\\tan C")}.`]),
        S(`${M("AB = " + d + "\\tan " + DG(al) + " \\approx " + fx(v, 0))} (m).`, `Thay số, bấm máy.`, `${M("\\tan " + DG(al) + " \\approx " + C4(tn(al)))}.`, [`${M(d + "\\cdot " + C4(tn(al)) + " \\approx " + VN(v.toFixed(2)))}.`, `Làm tròn đến hàng đơn vị: ${fx(v, 0)} m.`])],
        `Chọn ${fx(v, 0)} m.`) };
  });
  // 024 độ cao con dốc
  add(3, B12, "Bài toán thực tế: con dốc", GK + "trường THCS Tân Bình – Hải Phòng (Tự luận)", r => {
    const [L, al] = GEN(r, () => { const L = R(r, 3, 40) * 10, al = R(r, 4, 16); const v = L * sn(al); return safe(v, 1) && ok4(fx(v, 1)) ? [L, al] : 0; });
    const v = L * sn(al), A = fx(v, 1);
    const fig = slope(L * cs(al), v, al + "°", { lb: [["A", "B", L + " m"]] });
    return { t: "num", q: `Một con dốc dài ${L} m (tính từ chân dốc A đến đỉnh dốc B), mặt dốc nghiêng với phương nằm ngang một góc ${M(DG(al))} (như hình). Đỉnh dốc cao bao nhiêu mét so với chân dốc (${LT(1)})?`, a: A, fig,
      gy: `Độ cao BH đối diện góc A, mặt dốc AB là cạnh huyền: dùng sin.`, c: { k: "m024", L, al },
      lg: LG(`Hạ BH vuông góc với mặt nằm ngang: tam giác ABH vuông tại H, cạnh huyền AB = ${L} m, góc A = ${al}°.`, [
        S(`${M("BH = AB\\cdot\\sin A")}.`, HT_TS, `BH đối diện góc A, AB là cạnh huyền.`, [`${M("\\sin A = \\dfrac{BH}{AB}")}.`, `Nên ${M("BH = AB\\cdot\\sin A")}.`]),
        S(`${M("BH = " + L + "\\sin " + DG(al) + " \\approx " + VN(A))} (m).`, `Thay số, bấm máy.`, `${M("\\sin " + DG(al) + " \\approx " + C4(sn(al)))}.`, [`${M(L + "\\cdot " + C4(sn(al)) + " \\approx " + VN(v.toFixed(3)))}.`, `Làm tròn: ${M(VN(A))} m.`], `Lỗi hay gặp: dùng tan – tan cần cạnh nằm ngang AH chứ không phải mặt dốc AB.`)],
        `Đỉnh dốc cao khoảng ${VT(A)} m so với chân dốc.`) };
  });
  // 025 máy bay cất cánh: chọn biểu thức
  add(3, B12, "Bài toán thực tế: máy bay cất cánh", GK + "trường THCS Nghĩa Tân – Hà Nội (Bài II)", r => {
    const s = P(r, [500, 600, 800, 1000, 1200, 1500, 1800, 2000, 2400, 2500, 3000, 3200, 3600, 4000, 4500, 5000]), al = R(r, 8, 30), ask = P(r, ["cao", "ngang"]);
    const E = h => M(h === "/sin" ? `\\dfrac{${s}}{\\sin ${DG(al)}}` : h === "/cos" ? `\\dfrac{${s}}{\\cos ${DG(al)}}` : `${s}\\${h} ${DG(al)}`);
    const right = ask === "cao" ? "sin" : "cos";
    const a = E(right) + " (m)", d = (ask === "cao" ? ["cos", "tan", "/sin"] : ["sin", "tan", "/cos"]).map(x => E(x) + " (m)");
    const fig = FG({ P: { A: [0, 0], H: [s * cs(al), 0], B: [s * cs(al), s * sn(al)] }, poly: [["A", "H", "B"]], ra: [["H", "A", "B"]], gr: [-0.05 * s, s * cs(al) * 1.1, 0], seg: [["B", "H", 1]], an: [["A", "H", "B", al + "°", 30]], lb: [["A", "B", s + " m"]], W: 270, H: 140, op: .15,
      ex: T => { const B = T([s * cs(al), s * sn(al)]); return `<polygon points="${f1(B[0] - 9)},${f1(B[1] + 3)} ${f1(B[0] + 9)},${f1(B[1] - 3)} ${f1(B[0] - 6)},${f1(B[1] - 4)}" fill="#34495e"/>`; } });
    return { t: "mc", q: `Một máy bay cất cánh từ điểm A, bay theo đường thẳng tạo với mặt đất góc ${M(DG(al))}. Khi máy bay đã bay được quãng đường AB = ${s} m thì ${ask === "cao" ? "độ cao BH của máy bay so với mặt đất" : "khoảng cách AH từ A đến điểm H trên mặt đất ngay dưới máy bay"} là`, a, d, fig,
      gy: `AB là cạnh huyền của tam giác ABH vuông tại H; ${ask === "cao" ? "BH đối góc A" : "AH kề góc A"}.`, c: { k: "m025", s, al, ask, opts: [a, ...d] },
      lg: LG(`Tam giác ABH vuông tại H có cạnh huyền AB = ${s} m và ${M("\\widehat{A} = " + DG(al))}.`, [
        S(`${M((ask === "cao" ? "BH" : "AH") + " = AB\\cdot\\" + right + " A")}.`, HT_TS, ask === "cao" ? `BH đối diện góc A.` : `AH kề góc A.`, [`${M("\\" + right + " A = \\dfrac{" + (ask === "cao" ? "BH" : "AH") + "}{AB}")}.`]),
        S(`${M((ask === "cao" ? "BH" : "AH") + " = " + s + "\\" + right + " " + DG(al))} (m).`, `Thay số.`, `AB = ${s}, góc A = ${al}°.`, [`${M((ask === "cao" ? "BH" : "AH") + " = " + s + "\\" + right + " " + DG(al) + " \\approx " + fx(s * fv(right, al), 1).replace(".", "{,}"))} m.`])],
        `Chọn ${M(s + "\\" + right + " " + DG(al))} (m).`) };
  });
  // 026 đúng/sai: giá trị sin, côsin trong tam giác có số đo cạnh
  add(3, B11, "Xét đúng sai giá trị tỉ số lượng giác", GK + "trường THCS Đinh Tiên Hoàng – Ninh Bình (Câu 8)", r => {
    const n = P(r, NS), [X, Y, Z] = rot(r, n), t = P(r, TRIP.slice(0, 4)), k = R(r, 1, 5), sw = R(r, 0, 1), m = R(r, 0, 1);
    const c0 = (sw ? t[1] : t[0]) * k, b0 = (sw ? t[0] : t[1]) * k, h0 = t[2] * k, V = P(r, [Y, Z]), f = P(r, ["sin", "cos", "tan"]);
    const op = V === Y ? b0 : c0, ad = V === Y ? c0 : b0;
    const tru = f === "sin" ? [op, h0] : f === "cos" ? [ad, h0] : [op, ad];
    const wr = f === "sin" ? [ad, h0] : f === "cos" ? [op, h0] : [ad, op];
    const ok = R(r, 0, 1) === 1, cl = ok ? tru : wr;
    const fig = RT(X, Y, Z, c0, b0, { m, an: [[V, X, V === Y ? Z : Y, ""]], lb: [[X, Y, String(c0)], [X, Z, String(b0)], [Y, Z, String(h0)]] });
    return { t: "tf", q: `Tam giác ${n.join("")} vuông tại ${X} có ${M(sd(X, Y, n) + " = " + c0)}, ${M(sd(X, Z, n) + " = " + b0)}, ${M(sd(Y, Z, n) + " = " + h0)}. Khẳng định: ${M(FN[f] + " " + HAT(V) + " = " + FT(cl[0], cl[1]))}.`, a: ok, fig,
      gy: `${TEN_TS[f]} = ${DN_TS[f]}; xác định đúng cạnh đối, kề của góc ${V}.`, c: { k: "m026", f, V, cl, pts: RTP(X, Y, Z, c0, b0, m) },
      lg: LG(`Tính đúng ${M(FN[f] + " " + HAT(V))} từ định nghĩa rồi so sánh.`, [
        S(`Góc ${V}: đối ${op}, kề ${ad}, huyền ${h0}.`, `Cạnh kề đi qua đỉnh góc, cạnh đối không đi qua đỉnh góc, cạnh huyền đối diện góc vuông.`, `Góc vuông tại ${X}.`, [`Cạnh huyền ${sd(Y, Z, n)} = ${h0}.`, `Cạnh đối góc ${V}: ${op}; cạnh kề: ${ad}.`]),
        S(`${M(FN[f] + " " + HAT(V) + " = " + FT(tru[0], tru[1]))}.`, DEF_TS, `Lập tỉ số rồi rút gọn.`, [`${M(FN[f] + " " + HAT(V) + " = \\dfrac{" + tru[0] + "}{" + tru[1] + "} = " + FT(tru[0], tru[1]))}.`, `So với khẳng định ${M(FT(cl[0], cl[1]))}: ${ok ? "trùng nhau" : "khác nhau"}.`], ok ? "" : `Khẳng định sai vì đã lấy nhầm cạnh ${f === "tan" ? "kề chia cạnh đối" : "kề và cạnh đối"}.`)],
        `Khẳng định ${ok ? "ĐÚNG" : "SAI"}.`) };
  });
  // 027 tang góc nhọn khi biết cạnh huyền và một cạnh góc vuông (cần Pythagore)
  add(3, B11, "Tính tỉ số lượng giác khi biết cạnh huyền và một cạnh góc vuông", SGK + "Bài 11 (Luyện tập 1)", r => {
    const n = P(r, NS), [X, Y, Z] = rot(r, n), t = P(r, TRIP.slice(0, 5)), k = R(r, 1, 4), sw = R(r, 0, 1), m = R(r, 0, 1);
    const c0 = (sw ? t[1] : t[0]) * k, b0 = (sw ? t[0] : t[1]) * k, h0 = t[2] * k, V = P(r, [Y, Z]), f = P(r, ["tan", "cot"]);
    const op = V === Y ? b0 : c0, ad = V === Y ? c0 : b0;
    const p = f === "tan" ? op : ad, q = f === "tan" ? ad : op;
    const a = M(FT(p, q)), d = D3(a, [M(FT(q, p)), M(FT(op, h0)), M(FT(ad, h0)), M(FT(h0, op))]);
    const fig = RT(X, Y, Z, c0, b0, { m, an: [[V, X, V === Y ? Z : Y, ""]], lb: [[X, Y, String(c0)], [Y, Z, String(h0)]] });
    return { t: "mc", q: `Cho tam giác ${n.join("")} vuông tại ${X} có ${M(sd(X, Y, n) + " = " + c0)}, ${M(sd(Y, Z, n) + " = " + h0)}. Giá trị ${M(FN[f] + " " + HAT(V))} là`, a, d, fig,
      gy: `Tính ${sd(X, Z, n)} bằng định lí Pythagore trước.`, c: { k: "m027", f, V, pts: RTP(X, Y, Z, c0, b0, m) },
      lg: LG(`Thiếu cạnh ${sd(X, Z, n)} nên tính bằng định lí Pythagore, rồi lập tỉ số.`, [
        S(`${M(sd(X, Z, n) + " = \\sqrt{" + h0 + "^2 - " + c0 + "^2} = " + b0)}.`, `Định lí Pythagore: bình phương cạnh huyền bằng tổng bình phương hai cạnh góc vuông.`, `${M(sd(Y, Z, n) + "^2 = " + sd(X, Y, n) + "^2 + " + sd(X, Z, n) + "^2")}.`, [`${M(sd(X, Z, n) + "^2 = " + h0 * h0 + " - " + c0 * c0 + " = " + b0 * b0)}.`, `${M(sd(X, Z, n) + " = " + b0)}.`]),
        S(`${M(FN[f] + " " + HAT(V) + " = \\dfrac{" + p + "}{" + q + "} = " + FT(p, q))}.`, DEF_TS, `Góc ${V}: cạnh đối ${op}, cạnh kề ${ad}.`, [`${M(FN[f] + " " + HAT(V) + " = " + FT(p, q))}.`])],
        `Chọn ${M(FT(p, q))}.`) };
  });
  // 028 kéo thả: sắp xếp các bước giải bài toán chiều cao
  add(3, B12, "Các bước giải bài toán thực tế bằng tỉ số lượng giác", SGK + "Bài 12 (Vận dụng – đo chiều cao)", r => {
    const vat = P(r, ["cột cờ", "cột điện", "cây"]), [d, al] = GEN(r, () => { const d = R(r, 5, 40), al = R(r, 25, 65); return safe(d * tn(al), 1) && al !== 45 ? [d, al] : 0; }), v = d * tn(al);
    const items = [`Vẽ tam giác ABC vuông tại A: AB là ${vat}, AC là bóng dài ${d} m`, `Xác định ${M("\\widehat{ACB} = " + DG(al))} là góc tạo bởi tia nắng và mặt đất`, `Viết hệ thức ${M("AB = AC\\cdot\\tan C")}`, `Tính ${M("AB = " + d + "\\tan " + DG(al) + " \\approx " + XR(v, 1))} m`];
    const fig = shadow(d, v, al + "°", { lb: [["A", "C", d + " m"]] });
    return { t: "order", q: `Bóng của một ${vat} dài ${d} m, tia nắng tạo với mặt đất góc ${M(DG(al))}. Kéo thả để sắp xếp các bước tính chiều cao ${vat} theo đúng thứ tự.`, items, fig,
      gy: `Vẽ hình – xác định góc – chọn hệ thức – thay số.`, c: { k: "m028", d, al },
      lg: LG(`Giải bài toán thực tế theo 4 bước: mô hình hoá bằng tam giác vuông, xác định góc, chọn hệ thức, tính.`, [
        S(`Mô hình hoá: tam giác ABC vuông tại A.`, `${vat[0].toUpperCase() + vat.slice(1)} đứng thẳng vuông góc mặt đất.`, `Đặt tên: A chân ${vat}, B ngọn, C đầu bóng.`, [`AB vuông góc với AC nên tam giác ABC vuông tại A.`]),
        S(`Góc C = ${al}°.`, `Góc tạo bởi tia nắng BC và mặt đất AC là góc ACB.`, `Đánh dấu góc trên hình.`, [`${M("\\widehat{ACB} = " + DG(al))}.`]),
        S(`${M("AB = AC\\cdot\\tan C")}.`, HT_TS, `AB đối, AC kề góc C.`, [`Dùng tang vì biết cạnh kề, cần cạnh đối.`]),
        S(`${M("AB \\approx " + XR(v, 1))} m.`, `Thay số, bấm máy.`, `${M(d + "\\cdot\\tan " + DG(al))}.`, [`${M(d + "\\cdot " + C4(tn(al)) + " \\approx " + XR(v, 1))}.`])],
        `Thứ tự: vẽ hình → xác định góc → viết hệ thức → tính (${VT(fx(v, 1))} m).`) };
  });
  // 029 giá trị biểu thức chứa góc đặc biệt
  add(3, B11, "Tính giá trị biểu thức chứa tỉ số lượng giác của góc đặc biệt", SGK + "Bài 11 (Bảng giá trị lượng giác góc đặc biệt)", r => {
    const TM = [["\\sin 30^\\circ", 1, 2], ["\\cos 60^\\circ", 1, 2], ["\\tan 45^\\circ", 1, 1], ["\\cot 45^\\circ", 1, 1], ["\\sin^2 45^\\circ", 1, 2], ["\\cos^2 30^\\circ", 3, 4], ["\\tan^2 60^\\circ", 3, 1], ["\\cot^2 30^\\circ", 3, 1], ["\\sin^2 60^\\circ", 3, 4], ["\\tan^2 30^\\circ", 1, 3], ["\\cos^2 45^\\circ", 1, 2], ["\\cot^2 60^\\circ", 1, 3]];
    const [t1, t2, t3, k1, k2, k3, sg] = GEN(r, () => { const ix = SH(r, [...TM.keys()]).slice(0, 3); const k1 = R(r, 1, 6), k2 = R(r, 1, 6), k3 = R(r, 1, 6), sg = R(r, 0, 1); const [a1, a2, a3] = ix.map(i => TM[i]);
      const num0 = k1 * a1[1] * a2[2] * a3[2] + k2 * a2[1] * a1[2] * a3[2] + (sg ? -1 : 1) * k3 * a3[1] * a1[2] * a2[2], den = a1[2] * a2[2] * a3[2]; const s = FR(num0, den); return ok4(s) ? [a1, a2, a3, k1, k2, k3, sg] : 0; });
    const num0 = k1 * t1[1] * t2[2] * t3[2] + k2 * t2[1] * t1[2] * t3[2] + (sg ? -1 : 1) * k3 * t3[1] * t1[2] * t2[2], den = t1[2] * t2[2] * t3[2];
    const co = k => k === 1 ? "" : k;
    const ex = `${co(k1)}${t1[0]} + ${co(k2)}${t2[0]} ${sg ? "-" : "+"} ${co(k3)}${t3[0]}`;
    const fig = RT("A", "B", "C", Math.sqrt(3), 1, { an: [["B", "A", "C", "30°"], ["C", "A", "B", "60°"]], lb: [["A", "C", "1"], ["A", "B", "√3"], ["B", "C", "2"]] });
    return { t: "num", q: `Tính giá trị biểu thức ${M("E = " + ex)} (viết dạng phân số a/b nếu cần).`, a: FR(num0, den), fig,
      gy: `Thay giá trị đặc biệt (xem tam giác nửa đều trong hình), nhớ bình phương khi có mũ 2.`, c: { k: "m029", ex },
      lg: LG(`Thay từng giá trị đặc biệt rồi tính như phân số.`, [
        S(`${M(t1[0] + " = " + FT(t1[1], t1[2]))}, ${M(t2[0] + " = " + FT(t2[1], t2[2]))}, ${M(t3[0] + " = " + FT(t3[1], t3[2]))}.`, `Bảng giá trị góc đặc biệt; ${M("\\sin^2\\alpha")} nghĩa là ${M("(\\sin\\alpha)^2")}.`, `Ví dụ ${M("\\cos^2 30^\\circ = \\left(\\tfrac{\\sqrt3}{2}\\right)^2 = \\tfrac34")}; ${M("\\tan^2 60^\\circ = (\\sqrt3)^2 = 3")}.`,
          [`${M(t1[0] + " = " + FT(t1[1], t1[2]))}.`, `${M(t2[0] + " = " + FT(t2[1], t2[2]))}.`, `${M(t3[0] + " = " + FT(t3[1], t3[2]))}.`], `Mẹo nhớ: dùng tam giác nửa đều có cạnh 1, √3, 2 (hình) để tự suy ra giá trị.`),
        S(`${M("E = " + FT(num0, den))}.`, `Cộng trừ phân số: quy đồng mẫu rồi cộng trừ tử.`, `Nhân hệ số rồi quy đồng.`, [`${M("E = " + co(k1) + (co(k1) ? "\\cdot" : "") + FT(t1[1], t1[2]) + " + " + co(k2) + (co(k2) ? "\\cdot" : "") + FT(t2[1], t2[2]) + (sg ? " - " : " + ") + co(k3) + (co(k3) ? "\\cdot" : "") + FT(t3[1], t3[2]))}.`, `${M("= " + FT(num0, den))}.`])],
        `${M("E = " + FT(num0, den))}.`) };
  });
  // 030 tàu ngầm lặn
  add(3, B12, "Bài toán thực tế: tàu ngầm lặn xuống", GK + "trường THCS Phú Diễn – Hà Nội (Bài 3)", r => {
    const [s, al] = GEN(r, () => { const s = R(r, 6, 60) * 10, al = R(r, 5, 30); const v = s * sn(al); const k = v >= 100 ? 0 : 1; return safe(v, k) && ok4(fx(v, k)) ? [s, al] : 0; });
    const v = s * sn(al), kk = v >= 100 ? 0 : 1, A = fx(v, kk);
    const fig = FG({ P: { A: [0, 0], H: [s * cs(al), 0], B: [s * cs(al), -v] }, poly: [["A", "H", "B"]], ra: [["H", "A", "B"]], seg: [["B", "H", 1]], an: [["A", "H", "B", al + "°", 28]], lb: [["A", "B", s + " m", 0]], W: 270, H: 140, op: .2, xp: [[-0.06 * s, 0], [s * cs(al) * 1.1, 0], [0, 0.1 * s]],
      pre: T => { const L = T([-0.06 * s, 0]), Rr = T([s * cs(al) * 1.1, 0]); return `<line x1="${f1(L[0])}" y1="${f1(L[1])}" x2="${f1(Rr[0])}" y2="${f1(Rr[1])}" stroke="#2e86c1" stroke-width="1.6"/>` + note(T, [s * cs(al) * 0.5, 0.07 * s], "mặt nước"); }, lp: { A: [-1, -1], H: [1, -1], B: [1, 1] } });
    return { t: "num", q: `Một tàu ngầm đang ở trên mặt nước tại A thì bắt đầu lặn xuống theo đường thẳng tạo với mặt nước một góc ${M(DG(al))}. Khi tàu đi được ${s} m theo đường lặn thì tàu ở độ sâu bao nhiêu mét so với mặt nước (${LT(kk)})?`, a: A, fig,
      gy: `Đường lặn AB là cạnh huyền, độ sâu BH đối diện góc A.`, c: { k: "m030", s, al },
      lg: LG(`Tam giác ABH vuông tại H (H trên mặt nước, ngay trên tàu), AB = ${s} m, góc A = ${al}°.`, [
        S(`${M("BH = AB\\cdot\\sin A")}.`, HT_TS, `BH đối diện góc A.`, [`${M("\\sin A = \\dfrac{BH}{AB}")}.`]),
        S(`${M("BH = " + s + "\\sin " + DG(al) + " \\approx " + VN(A))} (m).`, `Thay số, bấm máy.`, `${M("\\sin " + DG(al) + " \\approx " + C4(sn(al)))}.`, [`${M(s + "\\cdot " + C4(sn(al)) + " \\approx " + VN(v.toFixed(3)))}.`, `Làm tròn: ${M(VN(A))}.`])],
        `Tàu ở độ sâu khoảng ${VT(A)} m.`) };
  });
  const PYT = `${M("\\sin^2\\alpha + \\cos^2\\alpha = 1")} (vì ${M("\\dfrac{\\text{đối}^2 + \\text{kề}^2}{\\text{huyền}^2} = 1")} theo định lí Pythagore)`;
  /* ======================= CẢNH GIỚI 4 – THÔNG HIỂU ======================= */
  // 031 kéo thả: sắp xếp các tỉ số sin, côsin
  add(4, B11, "So sánh các tỉ số lượng giác", SGK + "Bài 11 (Tỉ số lượng giác của hai góc phụ nhau)", r => {
    const tang = R(r, 0, 1);
    const it = GEN(r, () => { const a = SH(r, [...Array(70).keys()].map(x => x + 10)).slice(0, 4); const e = a.slice().sort((x, y) => x - y); for (let i = 1; i < 4; i++) if (e[i] - e[i - 1] < 4) return 0; return a; });
    const fs2 = it.map(() => P(r, ["sin", "cos"]));
    const arr = it.map((e, i) => ({ f: fs2[i], g: fs2[i] === "sin" ? e : 90 - e, e })); // e = góc quy về sin
    if (arr.every(x => x.f === "sin")) { arr[0].f = "cos"; arr[0].g = 90 - arr[0].e; }
    const so = arr.slice().sort((x, y) => tang ? x.e - y.e : y.e - x.e);
    const items = so.map(x => M(FN[x.f] + " " + DG(x.g)));
    const fig = RT("A", "B", "C", 4, 3, { an: [["B", "A", "C", "α"], ["C", "A", "B", "90°−α"]] });
    return { t: "order", q: `Kéo thả để sắp xếp các số sau theo thứ tự ${tang ? "tăng dần" : "giảm dần"}: ${arr.map(x => M(FN[x.f] + " " + DG(x.g))).join(", ")}.`, items, fig,
      gy: `Đổi côsin thành sin của góc phụ: ${M("\\cos\\alpha = \\sin(90^\\circ - \\alpha)")}; góc nhọn càng lớn thì sin càng lớn.`, c: { k: "m031", tang, arr: so.map(x => [x.f, x.g]) },
      lg: LG(`Đưa tất cả về sin bằng tính chất hai góc phụ nhau, rồi so sánh góc.`, [
        S(arr.filter(x => x.f === "cos").map(x => M("\\cos " + DG(x.g) + " = \\sin " + DG(x.e))).join("; ") + ".", `${M("\\cos\\alpha = \\sin(90^\\circ - \\alpha)")} (hai góc phụ nhau).`, `Lấy 90° trừ góc trong côsin.`, arr.filter(x => x.f === "cos").map(x => `${M("\\cos " + DG(x.g) + " = \\sin(90^\\circ - " + DG(x.g) + ") = \\sin " + DG(x.e))}.`)),
        S(`So sánh: ${so.map(x => M("\\sin " + DG(x.e))).join(tang ? " < " : " > ")}.`, `Với góc nhọn, góc càng lớn thì sin càng lớn (cạnh đối càng lớn so với cạnh huyền).`, `Sắp xếp các góc ${so.map(x => x.e + "°").join(", ")}.`, so.map(x => `${M(FN[x.f] + " " + DG(x.g) + " = \\sin " + DG(x.e) + " \\approx " + C4(sn(x.e)))}.`), `Kiểm tra lại: các giá trị máy tính ở trên đúng thứ tự ${tang ? "tăng" : "giảm"}.`)],
        `Thứ tự: ${items.join(tang ? " < " : " > ")}.`) };
  });
  // 032 giá trị biểu thức dùng hai góc phụ nhau
  add(4, B11, "Tính giá trị biểu thức nhờ hai góc phụ nhau", GK + "trường THCS Chu Văn An – Huế (Câu 8)", r => {
    const TT = [["s2", g => `\\sin^2 ${DG(g)} + \\sin^2 ${DG(90 - g)}`], ["c2", g => `\\cos^2 ${DG(g)} + \\cos^2 ${DG(90 - g)}`], ["tt", g => `\\tan ${DG(g)}\\cdot\\tan ${DG(90 - g)}`], ["cc", g => `\\cot ${DG(g)}\\cdot\\cot ${DG(90 - g)}`], ["sc", g => `\\dfrac{\\sin ${DG(g)}}{\\cos ${DG(90 - g)}}`]];
    const ix = SH(r, [0, 1, 2, 3, 4]).slice(0, 3), gs = GEN(r, () => { const a = [R(r, 10, 80), R(r, 10, 80), R(r, 10, 80)]; return a.every(x => x !== 45) && new Set(a).size === 3 ? a : 0; });
    const ks = [R(r, 1, 9), R(r, 1, 9), R(r, 1, 9)], sg = R(r, 0, 1);
    const co = k => k === 1 ? "" : String(k);
    const terms = ix.map((t, i) => TT[t][1](gs[i]));
    const ex = `${co(ks[0])}\\left(${terms[0]}\\right) + ${co(ks[1])}\\left(${terms[1]}\\right) ${sg ? "-" : "+"} ${co(ks[2])}\\left(${terms[2]}\\right)`;
    const A = ks[0] + ks[1] + (sg ? -ks[2] : ks[2]);
    const fig = RT("A", "B", "C", 4, 3, { an: [["B", "A", "C", "α"], ["C", "A", "B", "90°−α"]] });
    const why = { s2: `${M("\\sin(90^\\circ-\\alpha) = \\cos\\alpha")} nên ${M("\\sin^2\\alpha + \\sin^2(90^\\circ-\\alpha) = \\sin^2\\alpha + \\cos^2\\alpha = 1")}`, c2: `${M("\\cos(90^\\circ-\\alpha) = \\sin\\alpha")} nên tổng bằng ${M("\\cos^2\\alpha + \\sin^2\\alpha = 1")}`, tt: `${M("\\tan(90^\\circ-\\alpha) = \\cot\\alpha")} và ${M("\\tan\\alpha\\cdot\\cot\\alpha = 1")}`, cc: `${M("\\cot(90^\\circ-\\alpha) = \\tan\\alpha")} và ${M("\\cot\\alpha\\cdot\\tan\\alpha = 1")}`, sc: `${M("\\cos(90^\\circ-\\alpha) = \\sin\\alpha")} nên thương bằng 1` };
    return { t: "num", q: `Tính giá trị biểu thức ${M("E = " + ex)}.`, a: A, fig,
      gy: `Mỗi ngoặc gồm hai góc phụ nhau và có giá trị bằng 1.`, c: { k: "m032", ix: ix.map(t => TT[t][0]), gs, ks, sg },
      lg: LG(`Mỗi ngoặc chứa hai góc phụ nhau; đổi về cùng một góc rồi dùng ${M("\\sin^2\\alpha + \\cos^2\\alpha = 1")} hoặc ${M("\\tan\\alpha\\cdot\\cot\\alpha = 1")}.`, [
        S(`Mỗi ngoặc bằng 1.`, `Hai góc phụ nhau: ${M("\\sin(90^\\circ - \\alpha) = \\cos\\alpha")}, ${M("\\tan(90^\\circ - \\alpha) = \\cot\\alpha")}; ${PYT}; ${M("\\tan\\alpha\\cdot\\cot\\alpha = 1")}.`, `Xét lần lượt từng ngoặc.`, ix.map((t, i) => `${M(terms[i] + " = 1")}: ${why[TT[t][0]].replace(/\\alpha/g, DG(gs[i]).replace("^\\circ", "^\\circ"))}.`)),
        S(`${M("E = " + ks[0] + " + " + ks[1] + (sg ? " - " : " + ") + ks[2] + " = " + A)}.`, `Thay mỗi ngoặc bằng 1.`, `Cộng trừ các hệ số.`, [`${M("E = " + ks[0] + "\\cdot 1 + " + ks[1] + "\\cdot 1 " + (sg ? "-" : "+") + " " + ks[2] + "\\cdot 1 = " + A)}.`], `Lỗi hay gặp: bấm máy từng số rồi làm tròn sẽ lệch; dùng tính chất thì ra đúng số nguyên.`)],
        `${M("E = " + A)}.`) };
  });
  // 033 biết sin (côsin) tìm tỉ số còn lại (trắc nghiệm)
  add(4, B11, "Biết một tỉ số lượng giác, tìm các tỉ số còn lại", SGK + "Bài 11 (Luyện tập)", r => {
    const t = P(r, TRIP), sw = R(r, 0, 1), p = sw ? t[1] : t[0], q0 = sw ? t[0] : t[1], h = t[2]; // đối p, kề q0, huyền h
    const gv = P(r, ["sin", "cos", "tan", "cot"]), ask = P(r, ["sin", "cos", "tan", "cot"].filter(x => x !== gv));
    const VAL = { sin: [p, h], cos: [q0, h], tan: [p, q0], cot: [q0, p] };
    const a = M(FT(...VAL[ask])), d = D3(a, ["sin", "cos", "tan", "cot"].filter(x => x !== ask && x !== gv).map(x => M(FT(...VAL[x]))).concat([M(FT(VAL[ask][1], VAL[ask][0])), M(FT(h - VAL[gv][0], h))]));
    const fig = RT("A", "B", "C", q0, p, { an: [["B", "A", "C", "α"]], lb: gv === "sin" ? [["A", "C", String(p)], ["B", "C", String(h)]] : gv === "cos" ? [["A", "B", String(q0)], ["B", "C", String(h)]] : [["A", "C", String(p)], ["A", "B", String(q0)]] });
    return { t: "mc", q: `Cho góc nhọn ${M("\\alpha")} có ${M("\\" + gv + "\\alpha = " + FT(...VAL[gv]))}. Giá trị của ${M("\\" + ask + "\\alpha")} là`, a, d, fig,
      gy: gv === "sin" || gv === "cos" ? `Dựng tam giác vuông có ${gv === "sin" ? "cạnh đối" : "cạnh kề"} ${VAL[gv][0]}, cạnh huyền ${h}; tính cạnh còn lại bằng Pythagore.` : `Dựng tam giác vuông có cạnh đối ${p}, cạnh kề ${q0}; tính cạnh huyền bằng Pythagore.`, c: { k: "m033", gv, ask, p, q0, h },
      lg: LG(`Vẽ tam giác vuông minh hoạ cho góc ${M("\\alpha")} (như hình), tìm cạnh thứ ba rồi lập tỉ số.`, [
        ...(gv === "sin" || gv === "cos" ? [S(`Tam giác vuông có ${gv === "sin" ? `cạnh đối ${p}` : `cạnh kề ${q0}`}, cạnh huyền ${h}.`, DEF_TS, `${M("\\" + gv + "\\alpha = " + FT(...VAL[gv]))} nên chọn ${gv === "sin" ? "cạnh đối" : "cạnh kề"} ${VAL[gv][0]}, cạnh huyền ${h}.`, [`Tam giác ABC vuông tại A, ${M("\\widehat B = \\alpha")}.`]),
        S(`Cạnh còn lại: ${M("\\sqrt{" + h + "^2 - " + VAL[gv][0] + "^2} = " + (gv === "sin" ? q0 : p))}.`, `Định lí Pythagore.`, `Lấy bình phương cạnh huyền trừ bình phương cạnh đã biết.`, [`${M(h * h + " - " + VAL[gv][0] ** 2 + " = " + (gv === "sin" ? q0 * q0 : p * p))}.`, `Căn bậc hai: ${gv === "sin" ? q0 : p}.`], `Cách khác: ${PYT}.`)]
          : [S(`Tam giác vuông có cạnh đối ${p}, cạnh kề ${q0}.`, DEF_TS, `${M("\\" + gv + "\\alpha = " + FT(...VAL[gv]))} nên chọn ${gv === "tan" ? `cạnh đối ${p}, cạnh kề ${q0}` : `cạnh kề ${q0}, cạnh đối ${p}`}.`, [`Tam giác ABC vuông tại A, ${M("\\widehat B = \\alpha")}.`]),
        S(`Cạnh huyền: ${M("\\sqrt{" + p + "^2 + " + q0 + "^2} = " + h)}.`, `Định lí Pythagore.`, `Cộng bình phương hai cạnh góc vuông.`, [`${M(p * p + " + " + q0 * q0 + " = " + h * h)}.`, `Căn bậc hai: ${h}.`])]),
        S(`${M("\\" + ask + "\\alpha = " + FT(...VAL[ask]))}.`, DEF_TS, `Cạnh đối ${p}, cạnh kề ${q0}, cạnh huyền ${h}.`, [`${M("\\" + ask + "\\alpha = \\dfrac{" + VAL[ask][0] + "}{" + VAL[ask][1] + "} = " + FT(...VAL[ask]))}.`])],
        `Chọn ${M(FT(...VAL[ask]))}.`) };
  });
  // 034 biết cạnh huyền và côsin (sin) của góc, tính cạnh
  add(4, B12, "Tính cạnh khi biết cạnh huyền và tỉ số lượng giác", GK + "Trung tâm GDTX tỉnh Cà Mau (Câu 12)", r => {
    const n = P(r, NS), [X, Y, Z] = rot(r, n), t = P(r, TRIP.slice(0, 6)), sw = R(r, 0, 1), k = R(r, 1, 8), m = R(r, 0, 1), gv = P(r, ["sin", "cos"]), ask = P(r, ["doi", "ke"]);
    const op = (sw ? t[1] : t[0]) * k, ad = (sw ? t[0] : t[1]) * k, hy = t[2] * k; // đối, kề góc Y
    const val = gv === "sin" ? FT(op, hy) : FT(ad, hy), A = ask === "doi" ? op : ad;
    const sOp = sd(X, Z, n), sAd = sd(X, Y, n), sHy = sd(Y, Z, n);
    const direct = (gv === "sin") === (ask === "doi");
    const fig = RT(X, Y, Z, ad, op, { m, an: [[Y, X, Z, ""]], lb: [[Y, Z, String(hy)]] });
    return { t: "num", q: `Cho tam giác ${n.join("")} vuông tại ${X} có ${M(sHy + " = " + hy)} cm và ${M("\\" + gv + " " + HAT(Y) + " = " + val)}. Tính độ dài ${M(ask === "doi" ? sOp : sAd)} (cm).`, a: A, fig,
      gy: direct ? `${ask === "doi" ? sOp : sAd} = ${sHy} · ${gv} ${Y}.` : `Tính cạnh ${gv === "sin" ? sOp : sAd} trước, rồi dùng định lí Pythagore.`, c: { k: "m034", gv, ask, op, ad, hy },
      lg: LG(direct ? `Cạnh cần tìm là cạnh ${ask === "doi" ? "đối" : "kề"} của góc ${Y}: nhân cạnh huyền với ${gv}.` : `Từ ${gv} tính được cạnh ${gv === "sin" ? "đối" : "kề"}, sau đó dùng định lí Pythagore.`, [
        S(`${M((gv === "sin" ? sOp : sAd) + " = " + sHy + "\\cdot\\" + gv + " " + HAT(Y) + " = " + hy + "\\cdot " + val + " = " + (gv === "sin" ? op : ad))}.`, HT_TS, `${gv === "sin" ? sOp + " đối diện" : sAd + " kề"} góc ${Y}.`, [`${M(hy + "\\cdot " + val + " = " + (gv === "sin" ? op : ad))} (cm).`]),
        ...(direct ? [] : [S(`${M((ask === "doi" ? sOp : sAd) + " = \\sqrt{" + hy + "^2 - " + (gv === "sin" ? op : ad) + "^2} = " + A)}.`, `Định lí Pythagore: ${M(sHy + "^2 = " + sAd + "^2 + " + sOp + "^2")}.`, `Lấy bình phương cạnh huyền trừ bình phương cạnh vừa tính.`, [`${M(hy * hy + " - " + (gv === "sin" ? op * op : ad * ad) + " = " + A * A)}.`, `${M("\\sqrt{" + A * A + "} = " + A)}.`])])],
        `${M((ask === "doi" ? sOp : sAd) + " = " + A)} cm.`) };
  });
  // 035 tìm góc khi biết cạnh huyền và một cạnh góc vuông
  add(4, B12, "Giải tam giác vuông: tìm góc từ cạnh huyền và cạnh góc vuông", GK + "trường THCS Tân Bình – Hải Phòng (Câu 8)", r => {
    const n = P(r, NS), [X, Y, Z] = rot(r, n), m = R(r, 0, 1), V = P(r, [Y, Z]);
    const [hv, lg0, kind] = GEN(r, () => { const hv = R(r, 6, 40), lg0 = R(r, 2, hv - 2), kind = P(r, ["doi", "ke"]); const g = kind === "doi" ? asn(lg0 / hv) : acs(lg0 / hv); return safe(g, 0) && g > 8 && g < 82 ? [hv, lg0, kind] : 0; });
    const g = kind === "doi" ? asn(lg0 / hv) : acs(lg0 / hv), A = fx(g, 0), W = V === Y ? Z : Y, cg = kind === "doi" ? sd(X, W, n) : sd(X, V, n), f = kind === "doi" ? "sin" : "cos";
    const pts = (() => { const op = hv * sn(g), ad = hv * cs(g); return V === Y ? RTP(X, Y, Z, ad, op, m) : RTP(X, Y, Z, op, ad, m); })();
    const fig = FG({ P: pts, poly: [[X, Y, Z]], ra: [[X, Y, Z]], an: [[V, X, W, "?"]], lb: [[Y, Z, hv + " cm"], [X, kind === "doi" ? W : V, lg0 + " cm"]] });
    return { t: "num", q: `Cho tam giác ${n.join("")} vuông tại ${X} có ${M(sd(Y, Z, n) + " = " + hv)} cm, ${M(cg + " = " + lg0)} cm. Tính số đo góc ${M(V)} (${LTD}).`, a: A, fig,
      gy: `${cg} là cạnh ${kind === "doi" ? "đối" : "kề"} của góc ${V}: dùng ${f === "sin" ? "sin" : "côsin"}.`, c: { k: "m035", V, pts },
      lg: LG(`Biết cạnh huyền và cạnh ${kind === "doi" ? "đối" : "kề"} của góc ${V} nên tính ${f} rồi bấm SHIFT ${f}.`, [
        S(`${M("\\" + f + " " + HAT(V) + " = \\dfrac{" + cg + "}{" + sd(Y, Z, n) + "} = \\dfrac{" + lg0 + "}{" + hv + "}")}.`, DEF_TS, `${cg} ${kind === "doi" ? "không đi qua" : "đi qua"} ${V}; ${sd(Y, Z, n)} là cạnh huyền.`, [`${M("\\" + f + " " + HAT(V) + " = \\dfrac{" + lg0 + "}{" + hv + "} \\approx " + C4(lg0 / hv))}.`]),
        S(`${M(HAT(V) + " \\approx " + DG(A))}.`, `Phím SHIFT ${f} cho góc khi biết ${f}.`, `Bấm SHIFT ${f} ( ${lg0} ÷ ${hv} ) =.`, [`Được ${M(VN(g.toFixed(4)) + "^\\circ")}.`, `Làm tròn đến độ: ${M(DG(A))}.`], `Lỗi hay gặp: dùng tan với cạnh huyền.`)],
        `${M(HAT(V) + " \\approx " + DG(A))}.`) };
  });
  // 036 đường cao AH theo cạnh góc vuông và góc
  add(4, B12, "Tính đường cao của tam giác vuông", GK + "trường THCS Chu Văn An – Huế (Câu 4)", r => {
    const n = P(r, NA), [A, B, C] = n;
    const [c0, Bd, side] = GEN(r, () => { const c0 = R(r, 4, 40), Bd = R(r, 20, 70), side = P(r, ["AB", "AC"]); const v = side === "AB" ? c0 * sn(Bd) : c0 * cs(Bd); return Bd !== 45 && safe(v, 1) && ok4(fx(v, 1)) ? [c0, Bd, side] : 0; });
    const f = side === "AB" ? "sin" : "cos", v = c0 * fv(f, Bd), Av = fx(v, 1), cn = side === "AB" ? A + B : A + C;
    const a0 = side === "AB" ? c0 / cs(Bd) : c0 / sn(Bd);
    const fig = ALT(A, B, C, a0, Bd, { an: [[B, A, C, Bd + "°"]], lb: [[side === "AB" ? A : A, side === "AB" ? B : C, c0 + " cm"]] });
    return { t: "num", q: `Cho tam giác ${n.join("")} vuông tại ${A}, đường cao ${A}H. Biết ${M(cn + " = " + c0)} cm và ${M(HAT(B) + " = " + DG(Bd))}. Tính ${M(A + "H")} (${LT(1)}, đơn vị cm).`, a: Av, fig,
      gy: side === "AB" ? `Trong tam giác ${A}H${B} vuông tại H: ${A}H = ${A}${B} · sin ${B}.` : `${M(HAT("H" + A + C) + " = " + HAT(B))}; trong tam giác ${A}H${C}: ${A}H = ${A}${C} · cos(H${A}${C}).`, c: { k: "m036", c0, Bd, side },
      lg: LG(side === "AB" ? `${A}H là cạnh góc vuông của tam giác ${A}H${B} vuông tại H, đối diện góc ${B}.` : `${A}H là cạnh kề của góc H${A}${C} trong tam giác ${A}H${C} vuông tại H, mà ${M(HAT("H" + A + C) + " = " + HAT(B))}.`, [
        ...(side === "AC" ? [S(`${M(HAT("H" + A + C) + " = " + HAT(B) + " = " + DG(Bd))}.`, `Hai góc cùng phụ với góc ${C} thì bằng nhau.`, `Tam giác ${A}H${C} vuông tại H và tam giác ${n.join("")} vuông tại ${A}.`, [`${M(HAT("H" + A + C) + " = 90^\\circ - " + HAT(C))}, ${M(HAT(B) + " = 90^\\circ - " + HAT(C))}.`])] : []),
        S(`${M(A + "H = " + cn + "\\cdot\\" + f + " " + DG(Bd))}.`, HT_TS, side === "AB" ? `Cạnh huyền ${A}${B} của tam giác ${A}H${B}, ${A}H đối góc ${B}.` : `Cạnh huyền ${A}${C} của tam giác ${A}H${C}, ${A}H kề góc H${A}${C}.`, [`${M(A + "H = " + c0 + "\\" + f + " " + DG(Bd))}.`]),
        S(`${M(A + "H \\approx " + VN(Av))} (cm).`, `Bấm máy tính.`, `${M("\\" + f + " " + DG(Bd) + " \\approx " + C4(fv(f, Bd)))}.`, [`${M(c0 + "\\cdot " + C4(fv(f, Bd)) + " \\approx " + VN(v.toFixed(3)))}.`, `Làm tròn: ${M(VN(Av))}.`])],
        `${M(A + "H \\approx " + VN(Av))} cm.`) };
  });
  // 037 cạnh góc vuông từ đường cao (trắc nghiệm)
  add(4, B12, "Tính cạnh góc vuông từ đường cao và góc", GK + "trường THCS Lê Quý Đôn – Bắc Ninh (Tự luận 1a)", r => {
    const n = P(r, NA), [A, B, C] = n;
    const [h, Cd] = GEN(r, () => { const h = R(r, 3, 30), Cd = R(r, 20, 70); const vs = [h / sn(Cd), h * sn(Cd), h / cs(Cd), h * tn(Cd)]; return Cd !== 45 && safe(vs[0], 1) && new Set(vs.map(x => fx(x, 1))).size === 4 ? [h, Cd] : 0; });
    const v = h / sn(Cd), o = x => M(XR(x, 1)) + " cm";
    const Bd = 90 - Cd, a0 = (h / sn(Cd)) / sn(Bd) * 1; // AC = h/sinC; BC = AC / sin B
    const fig = ALT(A, B, C, a0, Bd, { an: [[C, A, B, Cd + "°"]], lb: [[A, "H", h + " cm"]] });
    return { t: "mc", q: `Cho tam giác ${n.join("")} vuông tại ${A} có đường cao ${M(A + "H = " + h)} cm và ${M(HAT(C) + " = " + DG(Cd))}. Độ dài ${M(A + C)} (${LT(1)}) là`, a: o(v), d: [o(h * sn(Cd)), o(h / cs(Cd)), o(h * tn(Cd))], fig,
      gy: `Trong tam giác ${A}H${C} vuông tại H, ${A}${C} là cạnh huyền, ${A}H đối góc ${C}.`, c: { k: "m037", h, Cd, opts: [o(v), o(h * sn(Cd)), o(h / cs(Cd)), o(h * tn(Cd))] },
      lg: LG(`Xét tam giác ${A}H${C} vuông tại H: biết cạnh đối ${A}H của góc ${C}, cần cạnh huyền ${A}${C}.`, [
        S(`${M(A + "H = " + A + C + "\\cdot\\sin C")}.`, HT_TS, `${A}H đối diện góc ${C}, ${A}${C} là cạnh huyền của tam giác ${A}H${C}.`, [`${M("\\sin C = \\dfrac{" + A + "H}{" + A + C + "}")}.`]),
        S(`${M(A + C + " = \\dfrac{" + h + "}{\\sin " + DG(Cd) + "} \\approx " + XR(v, 1))} (cm).`, `Thừa số chưa biết = tích : thừa số đã biết.`, `${M("\\sin " + DG(Cd) + " \\approx " + C4(sn(Cd)))}.`, [`${M(h + " : " + C4(sn(Cd)) + " \\approx " + VN(v.toFixed(3)))}.`, `Làm tròn: ${M(XR(v, 1))}.`], `Kiểm tra lại: ${A}${C} là cạnh huyền nên phải lớn hơn ${A}H = ${h}.`)],
        `Chọn ${M(XR(v, 1))} cm.`) };
  });
  // 038 kéo thả: giải tam giác vuông biết một cạnh góc vuông và một góc
  add(4, B12, "Giải tam giác vuông biết một cạnh góc vuông và một góc nhọn", GK + "trường THCS Phú Diễn – Hà Nội (Bài 4a)", r => {
    const n = P(r, NS), [X, Y, Z] = rot(r, n), m = R(r, 0, 1);
    const [c0, be] = GEN(r, () => { const c0 = R(r, 4, 30), be = R(r, 22, 68); const b = c0 * tn(be), h = c0 / cs(be); const all = [b, h, c0 * sn(be), c0 * cs(be), c0 / tn(be)].map(x => fx(x, 1)); return be !== 45 && safe(b, 1) && safe(h, 1) && new Set(all).size === 5 && ok4(fx(h, 1)) ? [c0, be] : 0; });
    const b = c0 * tn(be), h = c0 / cs(be);
    const slots = [M(XR(b, 1)), M(XR(h, 1)), M(DG(90 - be))], extra = [M(XR(c0 * sn(be), 1)), M(XR(c0 / tn(be), 1)), M(DG(180 - be))];
    const fig = RT(X, Y, Z, c0, b, { m, an: [[Y, X, Z, be + "°"]], lb: [[X, Y, c0 + " cm"]] });
    return { t: "fill", q: `Giải tam giác ${n.join("")} vuông tại ${X}, biết ${M(sd(X, Y, n) + " = " + c0)} cm, ${M(HAT(Y) + " = " + DG(be))} (độ dài ${LT(1)}). Kéo thả: ${M(sd(X, Z, n) + " \\approx")} [[1]] cm; ${M(sd(Y, Z, n) + " \\approx")} [[2]] cm; ${M(HAT(Z) + " =")} [[3]].`, slots, extra, fig,
      gy: `${sd(X, Z, n)} = ${sd(X, Y, n)} · tan ${Y}; ${sd(Y, Z, n)} = ${sd(X, Y, n)} : cos ${Y}; góc ${Z} = 90° − góc ${Y}.`, c: { k: "m038", c0, be },
      lg: LG(`Giải tam giác vuông là tìm các cạnh và góc còn lại: góc dùng tính chất phụ nhau, cạnh dùng hệ thức cạnh – góc.`, [
        S(`${M(HAT(Z) + " = 90^\\circ - " + DG(be) + " = " + DG(90 - be))}.`, `Hai góc nhọn của tam giác vuông phụ nhau.`, `Lấy 90° trừ góc ${Y}.`, [`${M(90 + " - " + be + " = " + (90 - be))}.`]),
        S(`${M(sd(X, Z, n) + " = " + c0 + "\\tan " + DG(be) + " \\approx " + XR(b, 1))}.`, HT_TS, `${sd(X, Z, n)} đối, ${sd(X, Y, n)} kề góc ${Y}.`, [`${M("\\tan " + DG(be) + " \\approx " + C4(tn(be)))}.`, `${M(c0 + "\\cdot " + C4(tn(be)) + " \\approx " + XR(b, 1))}.`]),
        S(`${M(sd(Y, Z, n) + " = \\dfrac{" + c0 + "}{\\cos " + DG(be) + "} \\approx " + XR(h, 1))}.`, `${M(sd(X, Y, n) + " = " + sd(Y, Z, n) + "\\cdot\\cos " + HAT(Y))}, nên ${M(sd(Y, Z, n) + " = " + sd(X, Y, n) + " : \\cos " + HAT(Y))}.`, `Chia cho ${M("\\cos " + DG(be) + " \\approx " + C4(cs(be)))}.`, [`${M(c0 + " : " + C4(cs(be)) + " \\approx " + XR(h, 1))}.`], `Kiểm tra lại bằng Pythagore: ${M(XR(h, 1) + "^2 \\approx " + c0 + "^2 + " + XR(b, 1) + "^2")}.`)],
        `${M(sd(X, Z, n) + " \\approx " + XR(b, 1))} cm, ${M(sd(Y, Z, n) + " \\approx " + XR(h, 1))} cm, ${M(HAT(Z) + " = " + DG(90 - be))}.`) };
  });
  // 039 đúng/sai: thang có đặt an toàn
  add(4, B12, "Bài toán thực tế: kiểm tra góc đặt thang an toàn", GK + "trường THCS Chu Văn An – Huế (Câu 5)", r => {
    const [L, d] = GEN(r, () => { const L = R(r, 30, 80) / 10, d = R(r, 5, Math.round(L * 7)) / 10; if (d >= L) return 0; const g = acs(d / L); return Math.abs(g - 60) > 0.6 && Math.abs(g - 70) > 0.6 && g > 45 && g < 82 ? [L, d] : 0; });
    const g = acs(d / L), ok = g >= 60 && g <= 70;
    const fig = ladder(d, Math.sqrt(L * L - d * d), "?", { lb: [["B", "C", VT(L) + " m"], ["A", "B", VT(d) + " m"]] });
    return { t: "tf", q: `Theo khuyến cáo, thang dựa tường an toàn khi góc giữa thang và mặt đất từ ${M("60^\\circ")} đến ${M("70^\\circ")}. Một chiếc thang dài ${VT(L)} m dựa vào tường, chân thang cách chân tường ${VT(d)} m (như hình). Khẳng định: chiếc thang được đặt an toàn.`, a: ok, fig,
      gy: `Tính góc B bằng côsin: ${M("\\cos B = \\dfrac{AB}{BC}")}.`, c: { k: "m039", L, d },
      lg: LG(`Tam giác ABC vuông tại A, BC = ${VT(L)} m (thang), AB = ${VT(d)} m; tính góc B rồi so với khoảng 60°–70°.`, [
        S(`${M("\\cos B = \\dfrac{" + VN(d) + "}{" + VN(L) + "} \\approx " + C4(d / L))}.`, `${M("\\cos\\alpha = \\dfrac{\\text{kề}}{\\text{huyền}}")}.`, `AB kề góc B, BC là cạnh huyền.`, [`${M("\\cos B = \\dfrac{AB}{BC} = \\dfrac{" + VN(d) + "}{" + VN(L) + "}")}.`]),
        S(`${M("\\widehat B \\approx " + VN(g.toFixed(1)) + "^\\circ")}.`, `SHIFT cos cho góc khi biết côsin.`, `Bấm SHIFT cos ( ${VT(d)} ÷ ${VT(L)} ) =.`, [`${M("\\widehat B \\approx " + VN(g.toFixed(2)) + "^\\circ")}.`, `${ok ? "Nằm trong" : "Không nằm trong"} khoảng từ 60° đến 70°.`])],
        `Khẳng định ${ok ? "ĐÚNG" : "SAI"} (góc khoảng ${VT(g.toFixed(1))}°).`) };
  });
  // 040 chiều cao tháp có tính tầm mắt người quan sát
  add(4, B12, "Bài toán thực tế: góc nâng có tính chiều cao tầm mắt", GK + "trường THCS Đồi Ngô – Bắc Ninh (Tự luận)", r => {
    const vat = P(r, ["tháp truyền hình", "toà nhà", "cây cổ thụ", "cột ăng-ten"]);
    const [d, al, e] = GEN(r, () => { const d = R(r, 10, 60), al = R(r, 25, 60), e = R(r, 14, 17) / 10; const v = d * tn(al) + e; return al !== 45 && safe(v, 1) && ok4(fx(v, 1)) ? [d, al, e] : 0; });
    const v = d * tn(al) + e, A = fx(v, 1);
    const fig = tower(d, v, e, al + "°", { lb: [["K", "C", d + " m"]] });
    return { t: "num", q: `Một bạn đứng cách chân ${vat} ${d} m, nhìn thấy đỉnh ${vat} với góc nâng ${M(DG(al))}. Biết mắt bạn cách mặt đất ${VT(e)} m (như hình). Tính chiều cao của ${vat} (${LT(1)}, đơn vị mét).`, a: A, fig,
      gy: `Tính đoạn BK (từ ngang tầm mắt lên đỉnh) rồi cộng thêm chiều cao tầm mắt.`, c: { k: "m040", d, al, e },
      lg: LG(`Từ mắt C kẻ đường nằm ngang CK vuông góc với ${vat} tại K: tam giác BKC vuông tại K, CK = ${d} m; chiều cao = BK + KA với KA = ${VT(e)} m.`, [
        S(`${M("BK = CK\\cdot\\tan C = " + d + "\\tan " + DG(al) + " \\approx " + VN((d * tn(al)).toFixed(3)))} (m).`, HT_TS, `BK đối, CK kề góc C trong tam giác BKC.`, [`${M("\\tan " + DG(al) + " \\approx " + C4(tn(al)))}.`, `${M(d + "\\cdot " + C4(tn(al)) + " \\approx " + VN((d * tn(al)).toFixed(3)))}.`]),
        S(`${M("AB = BK + KA \\approx " + VN((d * tn(al)).toFixed(3)) + " + " + VN(e) + " \\approx " + VN(A))} (m).`, `Chiều cao = phần trên tầm mắt + chiều cao tầm mắt.`, `AKCD là hình chữ nhật nên KA = CD = ${VT(e)} m.`, [`${M(VN((d * tn(al)).toFixed(3)) + " + " + VN(e) + " = " + VN(v.toFixed(3)))}.`, `Làm tròn: ${M(VN(A))}.`], `Lỗi hay gặp: quên cộng chiều cao tầm mắt.`)],
        `${vat[0].toUpperCase() + vat.slice(1)} cao khoảng ${VT(A)} m.`) };
  });
  // cây gãy: A gốc (0,0), B chỗ gãy (0, x), C ngọn chạm đất (d, 0)
  const tree = (d, x, lab, o = {}) => FG(Object.assign({ P: { A: [0, 0], B: [0, x], C: [d, 0] }, poly: [["A", "B", "C"]], ra: [["A", "B", "C"]], gr: [-0.25 * d, d * 1.2, 0], op: .18,
    pre: T => pole(T, [0, 0], [0, x], 7, "#8e5a2b"), ex: T => { const B = T([0, x]), C = T([d, 0]); let s = `<line x1="${f1(B[0])}" y1="${f1(B[1])}" x2="${f1(C[0])}" y2="${f1(C[1])}" stroke="#8e5a2b" stroke-width="4" stroke-linecap="round"/>`; s += `<circle cx="${f1(C[0])}" cy="${f1(C[1] - 7)}" r="7" fill="#27ae60" fill-opacity=".7"/>`; return s; },
    an: [["C", "A", "B", lab || ""]], lp: { A: [-1, 1], B: [-1, -0.2], C: [1, 1] } }, o));
  /* ======================= CẢNH GIỚI 5 – THÔNG HIỂU ======================= */
  // 041 máy bay: quãng đường bay để đạt độ cao (trắc nghiệm)
  add(5, B12, "Bài toán thực tế: quãng đường bay để đạt độ cao", GK + "trường THCS Nghĩa Tân – Hà Nội (Bài II.1b)", r => {
    const [h, al] = GEN(r, () => { const h = R(r, 5, 30) / 10, al = R(r, 8, 25); const vs = [h / sn(al), h * sn(al), h / cs(al), h / tn(al)]; return safe(vs[0], 1) && ok4(fx(vs[0], 1)) && new Set(vs.map(x => fx(x, 1))).size === 4 ? [h, al] : 0; });
    const v = h / sn(al), o = x => M(XR(x, 1)) + " km";
    const fig = FG({ P: { A: [0, 0], H: [v * cs(al), 0], B: [v * cs(al), h] }, poly: [["A", "H", "B"]], ra: [["H", "A", "B"]], seg: [["B", "H", 1]], gr: [-0.05 * v, v * cs(al) * 1.1, 0], an: [["A", "H", "B", al + "°", 30]], lb: [["B", "H", VT(h) + " km"]], W: 270, H: 140, op: .15,
      ex: T => { const B = T([v * cs(al), h]); return `<polygon points="${f1(B[0] - 9)},${f1(B[1] + 3)} ${f1(B[0] + 9)},${f1(B[1] - 3)} ${f1(B[0] - 6)},${f1(B[1] - 4)}" fill="#34495e"/>`; } });
    return { t: "mc", q: `Một máy bay cất cánh theo đường thẳng tạo với mặt đất góc ${M(DG(al))}. Để đạt độ cao ${VT(h)} km thì máy bay phải bay một quãng đường AB dài khoảng (${LT(1)})`, a: o(v), d: [o(h * sn(al)), o(h / cs(al)), o(h / tn(al))], fig,
      gy: `Độ cao BH đối góc A, quãng đường bay AB là cạnh huyền.`, c: { k: "m041", h, al, opts: [o(v), o(h * sn(al)), o(h / cs(al)), o(h / tn(al))] },
      lg: LG(`Tam giác ABH vuông tại H: BH = ${VT(h)} km đối diện góc A; cần cạnh huyền AB.`, [
        S(`${M("BH = AB\\cdot\\sin A")}.`, HT_TS, `BH đối diện góc A.`, [`${M("\\sin A = \\dfrac{BH}{AB}")}.`]),
        S(`${M("AB = \\dfrac{" + VN(h) + "}{\\sin " + DG(al) + "} \\approx " + XR(v, 1))} (km).`, `Thừa số chưa biết = tích : thừa số đã biết.`, `${M("\\sin " + DG(al) + " \\approx " + C4(sn(al)))}.`, [`${M(VN(h) + " : " + C4(sn(al)) + " \\approx " + VN(v.toFixed(3)))}.`, `Làm tròn: ${M(XR(v, 1))} km.`], `Lỗi hay gặp: nhân với sin thay vì chia.`)],
        `Chọn ${M(XR(v, 1))} km.`) };
  });
  // 042 góc bay của drone/trực thăng
  add(5, B12, "Bài toán thực tế: tính góc nghiêng đường bay", GK + "trường TH-THCS Tây Hồ – Hà Nội (Bài 3b)", r => {
    const vat = P(r, ["drone", "trực thăng", "khinh khí cầu", "diều"]), kind = P(r, ["sin", "tan"]);
    const [s, h] = GEN(r, () => { const s = R(r, 20, 300), h = R(r, 5, s - 5); const g = kind === "sin" ? asn(h / s) : atn(h / s); return safe(g, 0) && g > 8 && g < 80 ? [s, h] : 0; });
    const g = kind === "sin" ? asn(h / s) : atn(h / s), A = fx(g, 0);
    const Hx = kind === "sin" ? Math.sqrt(s * s - h * h) : s;
    const fig = FG({ P: { A: [0, 0], H: [Hx, 0], B: [Hx, h] }, poly: [["A", "H", "B"]], ra: [["H", "A", "B"]], seg: [["B", "H", 1]], gr: [-0.05 * Hx, Hx * 1.1, 0], an: [["A", "H", "B", "?", 28]], lb: kind === "sin" ? [["A", "B", s + " m"], ["B", "H", h + " m"]] : [["A", "H", s + " m"], ["B", "H", h + " m"]], op: .15, W: 260, H: 170 });
    return { t: "num", q: `Một ${vat} bay lên từ điểm A trên mặt đất theo đường thẳng. Khi ${kind === "sin" ? `đã bay được ${s} m` : `ở ngay trên điểm H cách A ${s} m`} thì nó ở độ cao ${h} m. Tính góc tạo bởi đường bay và mặt đất (${LTD}).`, a: A, fig,
      gy: kind === "sin" ? `Biết cạnh đối BH và cạnh huyền AB: dùng sin.` : `Biết cạnh đối BH và cạnh kề AH: dùng tang.`, c: { k: "m042", kind, s, h },
      lg: LG(`Tam giác ABH vuông tại H; góc cần tìm là góc A.`, [
        S(`${M("\\" + kind + " A = \\dfrac{BH}{" + (kind === "sin" ? "AB" : "AH") + "} = \\dfrac{" + h + "}{" + s + "}")}.`, DEF_TS, `BH đối góc A; ${kind === "sin" ? "AB là cạnh huyền" : "AH kề góc A"}.`, [`${M("\\" + kind + " A = \\dfrac{" + h + "}{" + s + "} \\approx " + C4(h / s))}.`]),
        S(`${M("\\widehat A \\approx " + DG(A))}.`, `SHIFT ${kind} cho góc khi biết ${kind}.`, `Bấm SHIFT ${kind} ( ${h} ÷ ${s} ) =.`, [`${M(VN(g.toFixed(4)) + "^\\circ")}.`, `Làm tròn đến độ: ${M(DG(A))}.`])],
        `Góc tạo bởi đường bay và mặt đất khoảng ${M(DG(A))}.`) };
  });
  // 043 cây gãy: chiều cao ban đầu
  add(5, B12, "Bài toán thực tế: cây bị gãy", GK + "trường THCS Trường Chinh – TP. Hồ Chí Minh (Tự luận)", r => {
    const [d, al] = GEN(r, () => { const d = R(r, 20, 90) / 10, al = R(r, 25, 60); const v = d * tn(al) + d / cs(al); return safe(v, 1) && ok4(fx(v, 1)) ? [d, al] : 0; });
    const x = d * tn(al), y = d / cs(al), v = x + y, A = fx(v, 1);
    const fig = tree(d, x, al + "°", { lb: [["A", "C", VT(d) + " m"]] });
    return { t: "num", q: `Một cây bị gió bão làm gãy ngang thân, ngọn cây chạm đất tại điểm cách gốc ${VT(d)} m, phần ngọn bị gãy tạo với mặt đất góc ${M(DG(al))} (như hình). Trước khi gãy cây cao bao nhiêu mét (${LT(1)})?`, a: A, fig,
      gy: `Chiều cao ban đầu = phần thân còn lại AB + phần ngọn gãy BC.`, c: { k: "m043", d, al },
      lg: LG(`Tam giác ABC vuông tại A (A gốc, B chỗ gãy, C ngọn chạm đất); cây cao ban đầu = AB + BC.`, [
        S(`${M("AB = AC\\cdot\\tan C = " + VN(d) + "\\tan " + DG(al) + " \\approx " + VN(x.toFixed(3)))} (m).`, HT_TS, `AB đối, AC kề góc C.`, [`${M("\\tan " + DG(al) + " \\approx " + C4(tn(al)))}.`, `${M(VN(d) + "\\cdot " + C4(tn(al)) + " \\approx " + VN(x.toFixed(3)))}.`]),
        S(`${M("BC = \\dfrac{AC}{\\cos C} = \\dfrac{" + VN(d) + "}{\\cos " + DG(al) + "} \\approx " + VN(y.toFixed(3)))} (m).`, `${M("AC = BC\\cdot\\cos C")} nên ${M("BC = AC : \\cos C")}.`, `${M("\\cos " + DG(al) + " \\approx " + C4(cs(al)))}.`, [`${M(VN(d) + " : " + C4(cs(al)) + " \\approx " + VN(y.toFixed(3)))}.`]),
        S(`${M("AB + BC \\approx " + VN(v.toFixed(3)) + " \\approx " + VN(A))} (m).`, `Cộng hai đoạn.`, `Cộng rồi làm tròn.`, [`${M(VN(x.toFixed(3)) + " + " + VN(y.toFixed(3)) + " = " + VN(v.toFixed(3)))}.`, `Làm tròn: ${M(VN(A))}.`], `Lỗi hay gặp: chỉ tính AB (phần còn đứng) mà quên phần ngọn BC.`)],
        `Cây cao khoảng ${VT(A)} m trước khi gãy.`) };
  });
  // 044 chọn hệ thức đúng trong tam giác vuông có đường cao
  add(5, B12, "Hệ thức giữa cạnh và góc trong tam giác vuông có đường cao", GK + "trường THCS Chu Văn An – Hà Nội (Bài 2)", r => {
    const n = P(r, NA), [A, B, C] = n, Bd = GEN(r, () => { const v = R(r, 28, 62); return Math.abs(v - 45) > 4 ? v : 0; }), seg = P(r, ["AH", "BH", "CH"]);
    const SG = { AH: A + "H", BH: B + "H", CH: C + "H" };
    const TRU = { AH: [[A + B, "sin", B], [A + C, "sin", C], [A + C, "cos", B], [A + B, "cos", C]], BH: [[A + B, "cos", B], [A + "H", "cot", B], [A + "H", "tan", C]], CH: [[A + C, "cos", C], [A + "H", "cot", C], [A + "H", "tan", B]] };
    const FLIP = { sin: "cos", cos: "sin", tan: "cot", cot: "tan" };
    const E = ([s, f, g]) => M(SG[seg] + " = " + s + "\\cdot\\" + f + " " + g);
    const tr = TRU[seg], cor = P(r, tr);
    const fl = SH(r, tr.map(([s, f, g]) => [s, FLIP[f], g]).concat(tr.map(([s, f, g]) => [s, f, g === B ? C : B]))).map(E);
    const a = E(cor), d = D3(a, fl.filter(x => !tr.map(E).includes(x)));
    const fig = ALT(A, B, C, 6, Bd);
    return { t: "mc", q: `Cho tam giác ${n.join("")} vuông tại ${A}, đường cao ${A}H (như hình). Hệ thức nào sau đây đúng?`, a, d, fig,
      gy: `Chọn tam giác vuông chứa đoạn ${SG[seg]} và chứa góc trong hệ thức.`, c: { k: "m044", seg, opts: [a, ...d], pts: ALTP(A, B, C, 6, Bd) },
      lg: LG(`Xét tam giác vuông chứa cả ${SG[seg]}, cạnh ${cor[0]} và góc ${cor[2]} (hoặc góc bằng nó).`, [
        S(`Tam giác chứa ${SG[seg]} và ${cor[0]}: ${cor[0] === A + "H" ? A + "H" + (seg === "BH" ? B : C) : A + "H" + cor[0][1]} vuông tại H.`, `Đường cao chia tam giác vuông thành hai tam giác vuông tại H; ${M(HAT(B + A + "H") + " = " + HAT(C))}, ${M(HAT("H" + A + C) + " = " + HAT(B))}.`, `Nhận ra cạnh huyền, cạnh đối, cạnh kề trong tam giác đó.`,
          [`${M(HAT(B + A + "H") + " = " + HAT(C))}, ${M(HAT("H" + A + C) + " = " + HAT(B))} (cùng phụ với một góc).`, `Kiểm tra hệ thức ${a} trong tam giác vuông tại H.`]),
        S(`${a} đúng.`, HT_TS, `Các hệ thức còn lại đổi nhầm sin↔côsin, tang↔côtang hoặc nhầm góc.`, [`${a}.`], `Mẹo nhớ: đối – sin, kề – côsin (với cạnh huyền); đối – tang, kề – côtang (với cạnh góc vuông kia).`)],
        `Chọn ${a}.`) };
  });
  // 045 diện tích tam giác vuông biết cạnh huyền và góc nhọn (trắc nghiệm)
  add(5, LTC, "Diện tích tam giác vuông biết cạnh huyền và góc nhọn", SGK + "Luyện tập chung chương IV", r => {
    const n = P(r, NS), [X, Y, Z] = rot(r, n), m = R(r, 0, 1);
    const [a0, be] = GEN(r, () => { const a0 = R(r, 5, 24), be = R(r, 20, 70); const S0 = a0 * a0 * sn(be) * cs(be) / 2; const vs = [S0, 2 * S0, a0 * a0 * sn(be) / 2, a0 * a0 * tn(be) / 2]; return be !== 45 && safe(S0, 1) && new Set(vs.map(x => fx(x, 1))).size === 4 ? [a0, be] : 0; });
    const S0 = a0 * a0 * sn(be) * cs(be) / 2, o = x => M(XR(x, 1)) + " cm²";
    const fig = RT(X, Y, Z, a0 * cs(be), a0 * sn(be), { m, an: [[Y, X, Z, be + "°"]], lb: [[Y, Z, a0 + " cm"]] });
    return { t: "mc", q: `Cho tam giác ${n.join("")} vuông tại ${X} có cạnh huyền ${M(sd(Y, Z, n) + " = " + a0)} cm và ${M(HAT(Y) + " = " + DG(be))}. Diện tích tam giác ${n.join("")} (${LT(1)}) là`, a: o(S0), d: [o(2 * S0), o(a0 * a0 * sn(be) / 2), o(a0 * a0 * tn(be) / 2)], fig,
      gy: `Tính hai cạnh góc vuông, rồi S = nửa tích hai cạnh góc vuông.`, c: { k: "m045", a0, be, opts: [o(S0), o(2 * S0), o(a0 * a0 * sn(be) / 2), o(a0 * a0 * tn(be) / 2)] },
      lg: LG(`Diện tích tam giác vuông bằng nửa tích hai cạnh góc vuông; tính hai cạnh góc vuông từ cạnh huyền và góc.`, [
        S(`${M(sd(X, Z, n) + " = " + a0 + "\\sin " + DG(be) + "\\approx " + C4(a0 * sn(be)))}; ${M(sd(X, Y, n) + " = " + a0 + "\\cos " + DG(be) + "\\approx " + C4(a0 * cs(be)))}.`, HT_TS, `${sd(X, Z, n)} đối, ${sd(X, Y, n)} kề góc ${Y}.`, [`${M(sd(X, Z, n) + " = " + sd(Y, Z, n) + "\\sin " + HAT(Y))}.`, `${M(sd(X, Y, n) + " = " + sd(Y, Z, n) + "\\cos " + HAT(Y))}.`]),
        S(`${M("S = \\dfrac12\\cdot " + sd(X, Y, n) + "\\cdot " + sd(X, Z, n) + " \\approx " + XR(S0, 1))} (cm²).`, `Diện tích tam giác vuông: ${M("S = \\dfrac12 \\cdot")} tích hai cạnh góc vuông.`, `Nhân hai cạnh rồi chia 2 (dùng giá trị chưa làm tròn).`, [`${M("S = \\dfrac12\\cdot " + a0 + "^2\\sin " + DG(be) + "\\cos " + DG(be))}.`, `${M("\\approx " + VN(S0.toFixed(3)))}, làm tròn ${M(XR(S0, 1))}.`], `Lỗi hay gặp: quên nhân ${M("\\dfrac12")}.`)],
        `Chọn ${M(XR(S0, 1))} cm².`) };
  });
  // 046 diện tích tam giác biết hai cạnh và góc xen giữa (góc nhọn)
  add(5, B12, "Diện tích tam giác biết hai cạnh và góc nhọn xen giữa", GK + "trường THCS Tân Bình – Hải Phòng (Phần II, Câu 4)", r => {
    const n = P(r, NA), [A, B, C] = n;
    const [c0, a0, Bd] = GEN(r, () => { const c0 = R(r, 4, 20), a0 = R(r, 5, 25), Bd = R(r, 25, 80); const S0 = a0 * c0 * sn(Bd) / 2; const Hx = c0 * cs(Bd); return Bd !== 30 && Bd !== 45 && Bd !== 60 && Hx < a0 - 0.5 && safe(S0, 1) && ok4(fx(S0, 1)) ? [c0, a0, Bd] : 0; });
    const S0 = a0 * c0 * sn(Bd) / 2, h = c0 * sn(Bd);
    const Pt = { [B]: [0, 0], [C]: [a0, 0], [A]: [c0 * cs(Bd), h], H: [c0 * cs(Bd), 0] };
    const fig = FG({ P: Pt, poly: [[A, B, C]], seg: [[A, "H", 1]], ra: [["H", C, A]], an: [[B, C, A, Bd + "°"]], lb: [[A, B, c0 + " cm"], [B, C, a0 + " cm"]] });
    return { t: "num", q: `Cho tam giác ${n.join("")} có ${M(A + B + " = " + c0)} cm, ${M(B + C + " = " + a0)} cm, ${M(HAT(B) + " = " + DG(Bd))}. Tính diện tích tam giác ${n.join("")} theo cm² (${LT(1)}).`, a: fx(S0, 1), fig,
      gy: `Kẻ đường cao ${A}H: ${A}H = ${A}${B} · sin ${B}.`, c: { k: "m046", c0, a0, Bd },
      lg: LG(`Kẻ đường cao ${A}H xuống ${B}${C}; tam giác ${A}H${B} vuông tại H cho ${A}H, rồi tính diện tích.`, [
        S(`${M(A + "H = " + A + B + "\\cdot\\sin " + HAT(B) + " = " + c0 + "\\sin " + DG(Bd) + " \\approx " + C4(h))}.`, HT_TS, `Trong tam giác ${A}H${B} vuông tại H: ${A}H đối góc ${B}, ${A}${B} là cạnh huyền.`, [`${M("\\sin " + DG(Bd) + " \\approx " + C4(sn(Bd)))}.`, `${M(A + "H \\approx " + C4(h))} cm.`]),
        S(`${M("S = \\dfrac12\\cdot " + B + C + "\\cdot " + A + "H \\approx " + XR(S0, 1))} (cm²).`, `Diện tích tam giác = ${M("\\dfrac12")} · đáy · chiều cao.`, `Đáy ${B}${C} = ${a0}, chiều cao ${A}H.`, [`${M("S = \\dfrac12\\cdot " + a0 + "\\cdot " + c0 + "\\sin " + DG(Bd))}.`, `${M("\\approx " + VN(S0.toFixed(3)))}; làm tròn ${M(XR(S0, 1))}.`], `Nhận xét: ${M("S = \\dfrac12 \\cdot " + A + B + "\\cdot " + B + C + "\\cdot\\sin B")} (với góc B nhọn).`)],
        `Diện tích khoảng ${VT(fx(S0, 1))} cm².`) };
  });
  // 047 kéo thả: sắp xếp độ dài các đoạn trong tam giác vuông có đường cao
  add(5, B12, "So sánh độ dài các đoạn trong tam giác vuông có đường cao", SGK + "Bài 12 (Hệ thức giữa cạnh và góc)", r => {
    const n = P(r, NA), [A, B, C] = n, tang = R(r, 0, 1);
    const [a0, Bd] = GEN(r, () => { const a0 = R(r, 10, 30), Bd = R(r, 20, 70); const c = a0 * cs(Bd), b = a0 * sn(Bd), h = c * sn(Bd), bh = c * cs(Bd); const v = [h, bh, c, b, a0].sort((x, y) => x - y); for (let i = 1; i < 5; i++) if (v[i] - v[i - 1] < 0.6) return 0; return [a0, Bd]; });
    const c = a0 * cs(Bd), b = a0 * sn(Bd), h = c * sn(Bd), bh = c * cs(Bd);
    const L0 = [[A + "H", h], [B + "H", bh], [A + B, c], [A + C, b], [B + C, a0]];
    const so = L0.slice().sort((x, y) => tang ? x[1] - y[1] : y[1] - x[1]);
    const fig = ALT(A, B, C, a0, Bd, { an: [[B, A, C, Bd + "°"]], lb: [[B, C, a0 + " cm"]] });
    return { t: "order", q: `Cho tam giác ${n.join("")} vuông tại ${A} có ${M(B + C + " = " + a0)} cm, ${M(HAT(B) + " = " + DG(Bd))}, đường cao ${A}H. Kéo thả để sắp xếp độ dài các đoạn ${L0.map(x => M(x[0])).join(", ")} theo thứ tự ${tang ? "tăng dần" : "giảm dần"}.`, items: so.map(x => M(x[0])), fig,
      gy: `Tính từng đoạn: ${A}${B} = ${B}${C}·cos ${B}, ${A}${C} = ${B}${C}·sin ${B}, ${A}H = ${A}${B}·sin ${B}, ${B}H = ${A}${B}·cos ${B}.`, c: { k: "m047", a0, Bd, tang, items: so.map(x => x[0]), N: [A, B, C] },
      lg: LG(`Tính độ dài từng đoạn bằng hệ thức giữa cạnh và góc rồi so sánh.`, [
        S(`${M(A + B + " \\approx " + XR(c, 2))}, ${M(A + C + " \\approx " + XR(b, 2))}.`, HT_TS, `Tam giác ${n.join("")} vuông tại ${A}: ${A}${B} kề, ${A}${C} đối góc ${B}.`, [`${M(A + B + " = " + a0 + "\\cos " + DG(Bd) + " \\approx " + XR(c, 2))}.`, `${M(A + C + " = " + a0 + "\\sin " + DG(Bd) + " \\approx " + XR(b, 2))}.`]),
        S(`${M(A + "H \\approx " + XR(h, 2))}, ${M(B + "H \\approx " + XR(bh, 2))}.`, HT_TS, `Tam giác ${A}H${B} vuông tại H, cạnh huyền ${A}${B}.`, [`${M(A + "H = " + A + B + "\\sin " + DG(Bd) + " \\approx " + XR(h, 2))}.`, `${M(B + "H = " + A + B + "\\cos " + DG(Bd) + " \\approx " + XR(bh, 2))}.`]),
        S(`Sắp xếp: ${so.map(x => M(x[0])).join(tang ? " < " : " > ")}.`, `So sánh các số thập phân.`, `Cạnh huyền ${B}${C} luôn dài nhất; đường cao ${A}H ngắn hơn hai cạnh góc vuông.`, so.map(x => `${M(x[0] + " \\approx " + XR(x[1], 2))}.`))],
        `Thứ tự: ${so.map(x => M(x[0])).join(tang ? " < " : " > ")}.`) };
  });
  // 048 góc nghiêng mặt bàn (trắc nghiệm)
  add(5, B12, "Bài toán thực tế: góc nghiêng của mặt phẳng", GK + "trường TH&THCS Tiên Dương – Hà Nội (Bài thực tế)", r => {
    const vat = P(r, ["mặt bàn học", "tấm ván", "bảng vẽ", "giá đọc sách"]);
    const [L, h] = GEN(r, () => { const L = R(r, 30, 120), h = R(r, 3, Math.floor(L * 0.6)); const g = [asn(h / L), atn(h / L), 90 - asn(h / L), acs(h / L) / 2]; return safe(g[0], 0) && new Set(g.map(x => fx(x, 0))).size === 4 ? [L, h] : 0; });
    const g = asn(h / L), o = x => M(DG(fx(x, 0)));
    const fig = slope(Math.sqrt(L * L - h * h), h, "?", { lb: [["A", "B", L + " cm"], ["B", "H", h + " cm", 0]], W: 250, H: 150 });
    return { t: "mc", q: `Một ${vat} dài AB = ${L} cm được nâng một đầu B lên cao ${h} cm so với đầu A đặt trên mặt nằm ngang (như hình). Góc nghiêng của ${vat} so với phương nằm ngang khoảng (${LTD})`, a: o(g), d: [o(atn(h / L)), o(90 - g), o(acs(h / L) / 2)], fig,
      gy: `BH = ${h} cm đối góc A, AB = ${L} cm là cạnh huyền.`, c: { k: "m048", L, h, opts: [o(g), o(atn(h / L)), o(90 - g), o(acs(h / L) / 2)] },
      lg: LG(`Tam giác ABH vuông tại H: biết cạnh đối và cạnh huyền của góc A nên dùng sin.`, [
        S(`${M("\\sin A = \\dfrac{BH}{AB} = \\dfrac{" + h + "}{" + L + "}")}.`, `${M("\\sin\\alpha = \\dfrac{\\text{đối}}{\\text{huyền}}")}.`, `AB chính là chiều dài ${vat} (cạnh huyền).`, [`${M("\\sin A \\approx " + C4(h / L))}.`]),
        S(`${M("\\widehat A \\approx " + DG(fx(g, 0)))}.`, `SHIFT sin cho góc khi biết sin.`, `Bấm SHIFT sin ( ${h} ÷ ${L} ) =.`, [`${M(VN(g.toFixed(3)) + "^\\circ")}, làm tròn ${M(DG(fx(g, 0)))}.`], `Lỗi hay gặp: dùng tan (${M("\\tfrac{" + h + "}{" + L + "}")} không phải tỉ số đối/kề vì ${L} cm là cạnh huyền).`)],
        `Chọn ${M(DG(fx(g, 0)))}.`) };
  });
  // 049 đo khoảng cách qua sông
  add(5, B12, "Bài toán thực tế: đo khoảng cách không đến được", GK + "trường THCS Đinh Tiên Hoàng – Ninh Bình (Tự luận)", r => {
    const [d, al] = GEN(r, () => { const d = R(r, 20, 150), al = R(r, 30, 75); const v = d * tn(al); const k = v >= 100 ? 0 : 1; return safe(v, k) && ok4(fx(v, k)) && al !== 45 && al !== 60 ? [d, al] : 0; });
    const v = d * tn(al), kk = v >= 100 ? 0 : 1, A = fx(v, kk);
    const fig = FG({ P: { A: [0, 0], B: [d, 0], C: [0, v] }, poly: [["A", "B", "C"]], ra: [["A", "B", "C"]], an: [["B", "A", "C", al + "°"]], lb: [["A", "B", d + " m"]], op: .2, xp: [[-0.3 * d, v * 1.15], [d * 1.2, -0.12 * v]],
      pre: T => { const y1 = T([0, v * 0.82])[1], y2 = T([0, v * 0.18])[1], x0 = T([-0.3 * d, 0])[0], x1 = T([d * 1.2, 0])[0]; return `<rect x="${f1(x0)}" y="${f1(y1)}" width="${f1(x1 - x0)}" height="${f1(y2 - y1)}" fill="#aed6f1" fill-opacity=".55"/>` + note(T, [d * 1.15, v * 0.5], "sông", "end"); }, ex: T => `<circle cx="${f1(T([0, v])[0])}" cy="${f1(T([0, v])[1] - 6)}" r="6" fill="#27ae60" fill-opacity=".8"/>` });
    return { t: "num", q: `Để đo khoảng cách từ điểm A trên bờ sông đến cây C ở bờ bên kia, người ta lấy điểm B trên bờ sao cho ${M("AB \\perp AC")}, đo được AB = ${d} m và ${M("\\widehat{ABC} = " + DG(al))} (như hình). Tính khoảng cách AC (${LT(kk)}, đơn vị mét).`, a: A, fig,
      gy: `AC đối góc B, AB kề góc B: dùng tang.`, c: { k: "m049", d, al },
      lg: LG(`Tam giác ABC vuông tại A, biết cạnh kề AB và góc B, cần cạnh đối AC.`, [
        S(`${M("AC = AB\\cdot\\tan B")}.`, HT_TS, `AC đối, AB kề góc B.`, [`${M("\\tan B = \\dfrac{AC}{AB}")}.`]),
        S(`${M("AC = " + d + "\\tan " + DG(al) + " \\approx " + VN(A))} (m).`, `Bấm máy tính.`, `${M("\\tan " + DG(al) + " \\approx " + C4(tn(al)))}.`, [`${M(d + "\\cdot " + C4(tn(al)) + " \\approx " + VN(v.toFixed(3)))}.`, `Làm tròn: ${M(VN(A))}.`])],
        `${M("AC \\approx " + VN(A))} m.`) };
  });
  // 050 kéo thả: điền số đo góc phụ
  add(5, B11, "Tỉ số lượng giác của hai góc phụ nhau", SGK + "Bài 11 (Tỉ số lượng giác của hai góc phụ nhau)", r => {
    const [a0, b0, p1, p2] = GEN(r, () => { const a0 = R(r, 11, 79), b0 = R(r, 11, 79), p1 = P(r, [["sin", "cos"], ["cos", "sin"]]), p2 = P(r, [["tan", "cot"], ["cot", "tan"]]); return a0 !== b0 && a0 !== 45 && b0 !== 45 && a0 + b0 !== 90 ? [a0, b0, p1, p2] : 0; });
    const slots = [String(90 - a0), String(90 - b0)];
    const extra = [...new Set([String(a0), String(b0), String(180 - a0), String(90 + b0)])].filter(x => !slots.includes(x)).slice(0, 3);
    const fig = RT("A", "B", "C", 4, 3, { an: [["B", "A", "C", "α"], ["C", "A", "B", "90°−α"]] });
    return { t: "fill", q: `Kéo thả số thích hợp vào chỗ trống: ${M("\\" + p1[0] + " " + DG(a0) + " = \\" + p1[1])} [[1]]° và ${M("\\" + p2[0] + " " + DG(b0) + " = \\" + p2[1])} [[2]]°.`, slots, extra, fig,
      gy: `Đổi sin↔côsin, tang↔côtang thì góc đổi thành góc phụ (90° trừ góc đó).`, c: { k: "m050", a0, b0, p1, p2 },
      lg: LG(`Dùng tỉ số lượng giác của hai góc phụ nhau.`, [
        S(`${M("\\" + p1[0] + " " + DG(a0) + " = \\" + p1[1] + " " + DG(90 - a0))}.`, `Nếu ${M("\\alpha + \\beta = 90^\\circ")} thì ${M("\\sin\\alpha = \\cos\\beta,\\ \\cos\\alpha = \\sin\\beta")}.`, `Góc phụ của ${a0}° là ${M("90^\\circ - " + DG(a0) + " = " + DG(90 - a0))}.`, [`Ô 1: ${90 - a0}.`]),
        S(`${M("\\" + p2[0] + " " + DG(b0) + " = \\" + p2[1] + " " + DG(90 - b0))}.`, `Nếu ${M("\\alpha + \\beta = 90^\\circ")} thì ${M("\\tan\\alpha = \\cot\\beta,\\ \\cot\\alpha = \\tan\\beta")}.`, `Góc phụ của ${b0}° là ${M("90^\\circ - " + DG(b0) + " = " + DG(90 - b0))}.`, [`Ô 2: ${90 - b0}.`])],
        `Ô 1 là ${90 - a0}, ô 2 là ${90 - b0}.`) };
  });
  /* ======================= CẢNH GIỚI 6 – THÔNG HIỂU ======================= */
  // 051 đường cao khi biết hai cạnh góc vuông
  add(6, B12, "Tính đường cao khi biết hai cạnh góc vuông", GK + "trường THCS Đồng Hỷ – Thái Nguyên (Câu 17b)", r => {
    const n = P(r, NA), [A, B, C] = n;
    const [c0, b0] = GEN(r, () => { const c0 = R(r, 3, 30), b0 = R(r, 3, 30); if (c0 === b0) return 0; const a0 = Math.hypot(c0, b0); if (Number.isInteger(a0)) return 0; const h = c0 * b0 / a0; return safe(h, 1) ? [c0, b0] : 0; });
    const a0 = Math.hypot(c0, b0), h = c0 * b0 / a0, Bd = atn(b0 / c0);
    const fig = ALT(A, B, C, a0, Bd, { lb: [[A, B, c0 + " cm"], [A, C, b0 + " cm"]] });
    return { t: "num", q: `Cho tam giác ${n.join("")} vuông tại ${A} có ${M(A + B + " = " + c0)} cm, ${M(A + C + " = " + b0)} cm, đường cao ${A}H. Tính ${M(A + "H")} (${LT(1)}, đơn vị cm).`, a: fx(h, 1), fig,
      gy: `Tính ${B}${C} (Pythagore), ${M("\\sin B = \\dfrac{" + A + C + "}{" + B + C + "}")}, rồi ${A}H = ${A}${B} · sin ${B}.`, c: { k: "m051", c0, b0 },
      lg: LG(`${A}H là cạnh đối của góc ${B} trong tam giác ${A}H${B} vuông tại H, nên ${M(A + "H = " + A + B + "\\sin B")}; tính ${M("\\sin B")} từ tam giác ${n.join("")}.`, [
        S(`${M(B + C + " = \\sqrt{" + c0 + "^2 + " + b0 + "^2} = \\sqrt{" + (c0 * c0 + b0 * b0) + "}")}.`, `Định lí Pythagore.`, `Cộng bình phương hai cạnh góc vuông.`, [`${M(c0 * c0 + " + " + b0 * b0 + " = " + (c0 * c0 + b0 * b0))}.`, `${M(B + C + " = \\sqrt{" + (c0 * c0 + b0 * b0) + "} \\approx " + C4(a0))}.`]),
        S(`${M("\\sin B = \\dfrac{" + b0 + "}{\\sqrt{" + (c0 * c0 + b0 * b0) + "}}")}.`, `${M("\\sin\\alpha = \\dfrac{\\text{đối}}{\\text{huyền}}")}.`, `Trong tam giác ${n.join("")}: ${A}${C} đối góc ${B}, ${B}${C} là cạnh huyền.`, [`${M("\\sin B = \\dfrac{" + A + C + "}{" + B + C + "} \\approx " + C4(b0 / a0))}.`]),
        S(`${M(A + "H = " + c0 + "\\cdot\\dfrac{" + b0 + "}{\\sqrt{" + (c0 * c0 + b0 * b0) + "}} \\approx " + XR(h, 1))} (cm).`, HT_TS, `Trong tam giác ${A}H${B} vuông tại H, ${A}${B} là cạnh huyền.`, [`${M(A + "H = " + A + B + "\\cdot\\sin B = \\dfrac{" + c0 * b0 + "}{\\sqrt{" + (c0 * c0 + b0 * b0) + "}}")}.`, `${M("\\approx " + VN(h.toFixed(3)))}, làm tròn ${M(XR(h, 1))}.`], `Kiểm tra lại: ${M(A + "H\\cdot " + B + C + " = " + A + B + "\\cdot " + A + C)} (cùng bằng 2 lần diện tích).`)],
        `${M(A + "H \\approx " + XR(h, 1))} cm.`) };
  });
  // 052 góc tạo bởi đường trung tuyến và cạnh góc vuông
  add(6, LTC, "Góc tạo bởi đường trung tuyến và cạnh góc vuông", GK + "trường THCS Đồng Hỷ – Thái Nguyên (Câu 17c)", r => {
    const n = P(r, NS), [X, Y, Z] = rot(r, n), m = R(r, 0, 1), Nm = ["N", "J", "E", "K", "T"].find(x => !n.includes(x));
    const [c0, b0] = GEN(r, () => { const c0 = R(r, 3, 24), b0 = 2 * R(r, 2, 15); const g = atn(b0 / 2 / c0); return safe(g, 0) && Math.abs(c0 - b0 / 2) > 0 ? [c0, b0] : 0; });
    const g = atn(b0 / 2 / c0), A = fx(g, 0);
    const pts = RTP(X, Y, Z, c0, b0, m); pts[Nm] = [0, b0 / 2];
    const fig = FG({ P: pts, poly: [[X, Y, Z]], ra: [[X, Y, Z]], seg: [[Y, Nm, 0, 1.5]], an: [[Y, X, Nm, "?", 20]], lb: [[X, Y, c0 + " cm"], [X, Z, b0 + " cm"]], dot: [Nm], lp: { [Nm]: [-1, -0.8] } });
    return { t: "num", q: `Cho tam giác ${n.join("")} vuông tại ${X} có ${M(sd(X, Y, n) + " = " + c0)} cm, ${M(sd(X, Z, n) + " = " + b0)} cm. Gọi ${Nm} là trung điểm của ${sd(X, Z, n)}. Tính số đo góc ${M(HAT(X + Y + Nm))} (${LTD}).`, a: A, fig,
      gy: `Tam giác ${X}${Y}${Nm} vuông tại ${X} có ${X}${Nm} = ${b0 / 2} cm.`, c: { k: "m052", pts, X, Y, Nm },
      lg: LG(`Xét tam giác ${X}${Y}${Nm} vuông tại ${X}: biết cạnh đối ${X}${Nm} và cạnh kề ${X}${Y} của góc ${X}${Y}${Nm}.`, [
        S(`${M(X + "N = " + b0 + " : 2 = " + b0 / 2)} (cm).`, `Trung điểm chia đoạn thẳng thành hai đoạn bằng nhau.`, `${Nm} là trung điểm ${sd(X, Z, n)}.`, [`${M(X + "N = \\dfrac{" + sd(X, Z, n) + "}{2} = " + b0 / 2)}.`]),
        S(`${M("\\tan " + HAT(X + Y + Nm) + " = \\dfrac{" + b0 / 2 + "}{" + c0 + "}")}.`, `${M("\\tan\\alpha = \\dfrac{\\text{đối}}{\\text{kề}}")}.`, `Trong tam giác ${X}${Y}${Nm} vuông tại ${X}: ${X}${Nm} đối, ${X}${Y} kề góc ${X}${Y}${Nm}.`, [`${M("\\tan " + HAT(X + Y + Nm) + " \\approx " + C4(b0 / 2 / c0))}.`]),
        S(`${M(HAT(X + Y + Nm) + " \\approx " + DG(A))}.`, `SHIFT tan.`, `Bấm SHIFT tan ( ${b0 / 2} ÷ ${c0} ) =.`, [`${M(VN(g.toFixed(4)) + "^\\circ")}, làm tròn ${M(DG(A))}.`], `Lỗi hay gặp: dùng cả cạnh ${sd(X, Z, n)} = ${b0} (đó là góc ${X}${Y}${Z}).`)],
        `${M(HAT(X + Y + Nm) + " \\approx " + DG(A))}.`) };
  });
  // 053 giá trị biểu thức khi biết tang
  add(6, LTC, "Tính giá trị biểu thức lượng giác khi biết tang", SGK + "Luyện tập chung chương IV", r => {
    const [p, q, a1, b1, c1, d1] = GEN(r, () => { const p = R(r, 1, 9), q = R(r, 1, 9); if (p === q || gcd(p, q) !== 1) return 0; const a1 = R(r, 1, 5), b1 = R(r, -5, 5), c1 = R(r, 1, 5), d1 = R(r, -5, 5); if (b1 === 0 || d1 === 0) return 0; const den = c1 * p + d1 * q, nu = a1 * p + b1 * q; if (den === 0 || nu === 0) return 0; if (a1 * d1 === b1 * c1) return 0; const s = FR(nu, den); return ok4(s) && s.includes("/") ? [p, q, a1, b1, c1, d1] : 0; });
    const tm = (u, v) => `${u === 1 ? "" : u}\\sin\\alpha ${v < 0 ? "-" : "+"} ${Math.abs(v) === 1 ? "" : Math.abs(v)}\\cos\\alpha`;
    const nu = a1 * p + b1 * q, den = c1 * p + d1 * q, t = FT(p, q);
    const fig = RT("A", "B", "C", q, p, { an: [["B", "A", "C", "α"]], lb: [["A", "C", String(p)], ["A", "B", String(q)]] });
    return { t: "num", q: `Cho góc nhọn ${M("\\alpha")} có ${M("\\tan\\alpha = " + t)}. Tính ${M("E = \\dfrac{" + tm(a1, b1) + "}{" + tm(c1, d1) + "}")} (viết dạng phân số a/b).`, a: FR(nu, den), fig,
      gy: `Chia cả tử và mẫu cho ${M("\\cos\\alpha")} để xuất hiện ${M("\\tan\\alpha")}.`, c: { k: "m053", p, q, a1, b1, c1, d1 },
      lg: LG(`Tử và mẫu đều có dạng ${M("m\\sin\\alpha + n\\cos\\alpha")}; chia cho ${M("\\cos\\alpha \\ne 0")} để đưa về ${M("\\tan\\alpha")}.`, [
        S(`${M("E = \\dfrac{" + (a1 === 1 ? "" : a1) + "\\tan\\alpha " + (b1 < 0 ? "-" : "+") + " " + Math.abs(b1) + "}{" + (c1 === 1 ? "" : c1) + "\\tan\\alpha " + (d1 < 0 ? "-" : "+") + " " + Math.abs(d1) + "}")}.`, `${M("\\tan\\alpha = \\dfrac{\\sin\\alpha}{\\cos\\alpha}")} (vì ${M("\\dfrac{\\text{đối}/\\text{huyền}}{\\text{kề}/\\text{huyền}} = \\dfrac{\\text{đối}}{\\text{kề}}")}).`, `Chia từng hạng tử của tử và mẫu cho ${M("\\cos\\alpha")}.`, [`${M("\\dfrac{\\sin\\alpha}{\\cos\\alpha} = \\tan\\alpha")}, ${M("\\dfrac{\\cos\\alpha}{\\cos\\alpha} = 1")}.`]),
        S(`${M("E = \\dfrac{" + a1 + "\\cdot" + t + (b1 < 0 ? " - " : " + ") + Math.abs(b1) + "}{" + c1 + "\\cdot" + t + (d1 < 0 ? " - " : " + ") + Math.abs(d1) + "} = " + FT(nu, den))}.`, `Thay ${M("\\tan\\alpha = " + t)} rồi nhân cả tử và mẫu với ${q}.`, `Nhân tử và mẫu với ${q} để khử mẫu.`, [`Tử: ${M(a1 + "\\cdot " + p + (b1 < 0 ? " - " : " + ") + Math.abs(b1) + "\\cdot " + q + " = " + nu)}.`, `Mẫu: ${M(c1 + "\\cdot " + p + (d1 < 0 ? " - " : " + ") + Math.abs(d1) + "\\cdot " + q + " = " + den)}.`, `${M("E = " + FT(nu, den))}.`], `Cách khác: dựng tam giác vuông có cạnh đối ${p}, kề ${q} (hình) rồi tính sin, côsin.`)],
        `${M("E = " + FT(nu, den))}.`) };
  });
  // 054 đúng/sai: hình chiếu của cạnh góc vuông trên cạnh huyền
  add(6, B12, "Hình chiếu của cạnh góc vuông trên cạnh huyền", GK + "trường TH&THCS Tiên Dương – Hà Nội (Bài hình 2b)", r => {
    const n = P(r, NA), [A, B, C] = n, t = P(r, TRIP.slice(0, 4)), sw = R(r, 0, 1), j = R(r, 1, 3);
    const u = sw ? t[1] : t[0], v = sw ? t[0] : t[1], hh = t[2];
    const AB = u * hh * j, BC = hh * hh * j, BH = u * u * j, CH = v * v * j, AH = u * v * j;
    const kind = R(r, 0, 2), cl = kind === 0 ? BH : kind === 1 ? CH : AH, ok = kind === 0;
    const fig = ALT(A, B, C, BC, acs(u / hh), { lb: [[A, B, String(AB)], [B, C, String(BC)]] });
    return { t: "tf", q: `Cho tam giác ${n.join("")} vuông tại ${A}, đường cao ${A}H, ${M(A + B + " = " + AB)} cm, ${M(B + C + " = " + BC)} cm. Khẳng định: ${M(B + "H = " + cl)} cm.`, a: ok, fig,
      gy: `${M("\\cos B")} tính được trong cả hai tam giác ${n.join("")} và ${A}H${B}.`, c: { k: "m054", AB, BC, cl },
      lg: LG(`Viết ${M("\\cos B")} theo hai cách rồi suy ra ${B}H.`, [
        S(`${M("\\cos B = \\dfrac{" + A + B + "}{" + B + C + "} = \\dfrac{" + B + "H}{" + A + B + "}")}.`, `${M("\\cos\\alpha = \\dfrac{\\text{kề}}{\\text{huyền}}")}.`, `Tam giác ${n.join("")} (huyền ${B}${C}) và tam giác ${A}H${B} (huyền ${A}${B}) cùng chứa góc ${B}.`, [`Trong tam giác ${n.join("")}: ${M("\\cos B = \\dfrac{" + A + B + "}{" + B + C + "}")}.`, `Trong tam giác ${A}H${B}: ${M("\\cos B = \\dfrac{" + B + "H}{" + A + B + "}")}.`]),
        S(`${M(B + "H = \\dfrac{" + A + B + "^2}{" + B + C + "} = \\dfrac{" + AB + "^2}{" + BC + "} = " + BH)}.`, `Từ hai tỉ số bằng nhau: ${M(B + "H\\cdot " + B + C + " = " + A + B + "^2")}.`, `Thay số.`, [`${M(AB + "^2 = " + AB * AB)}.`, `${M(AB * AB + " : " + BC + " = " + BH)}.`, `So với ${cl}: ${ok ? "trùng" : "khác"}.`], ok ? "" : `Lưu ý: ${cl === CH ? `${CH} là độ dài ${C}H` : `${AH} là độ dài ${A}H`}, không phải ${B}H.`)],
        `Khẳng định ${ok ? "ĐÚNG" : "SAI"} (${M(B + "H = " + BH)} cm).`) };
  });
  // 055 góc hạ (trắc nghiệm)
  add(6, B12, "Bài toán thực tế: góc hạ", GK + "trường THCS Lâm Sơn – Lâm Đồng (Câu 3)", r => {
    const vat = P(r, [["toà nhà", "ô tô"], ["ngọn hải đăng", "con thuyền"], ["tháp canh", "chiếc xe"], ["vách núi", "lều trại"]]);
    const [h, al] = GEN(r, () => { const h = R(r, 15, 120), al = R(r, 15, 60); const vs = [h / tn(al), h * tn(al), h / sn(al), h * cs(al)]; return al !== 45 && safe(vs[0], 0) && vs[0] < 9999 && new Set(vs.map(x => fx(x, 0))).size === 4 ? [h, al] : 0; });
    const v = h / tn(al), o = x => M(fx(x, 0)) + " m";
    const fig = FG({ P: { A: [0, 0], B: [0, h], C: [v, 0], Kx: [v * 0.6, h] }, poly: [["A", "B", "C"]], ra: [["A", "B", "C"]], gr: [-0.1 * v, v * 1.1, 0], op: .2, seg: [["B", "Kx", 1]], an: [["B", "Kx", "C", al + "°", 26], ["C", "A", "B", "", 16]],
      pre: T => { const A = T([0, 0]), B = T([0, h]); return `<rect x="${f1(A[0] - 9)}" y="${f1(B[1])}" width="18" height="${f1(A[1] - B[1])}" fill="#c9d3e0" stroke="${NAVY}" stroke-width="1"/>`; }, lb: [["A", "B", h + " m"]], hide: ["Kx"] });
    return { t: "mc", q: `Từ đỉnh B của một ${vat[0]} cao ${h} m, người ta nhìn thấy ${vat[1]} ở vị trí C trên mặt đất với góc hạ ${M(DG(al))} (góc giữa tia nhìn BC và phương nằm ngang). Khoảng cách từ ${vat[1]} đến chân ${vat[0]} (${LT(0)}) là`, a: o(v), d: [o(h * tn(al)), o(h / sn(al)), o(h * cs(al))], fig,
      gy: `Góc hạ bằng góc ${M("\\widehat{ACB}")} (so le trong).`, c: { k: "m055", h, al, opts: [o(v), o(h * tn(al)), o(h / sn(al)), o(h * cs(al))] },
      lg: LG(`Tia nằm ngang qua B song song với mặt đất AC, nên góc hạ bằng góc ACB (so le trong); trong tam giác ABC vuông tại A, AB = ${h} m.`, [
        S(`${M("\\widehat{ACB} = " + DG(al))}.`, `Hai đường thẳng song song tạo với một cát tuyến các góc so le trong bằng nhau.`, `Tia nằm ngang tại B song song với AC, cát tuyến BC.`, [`Góc hạ ${al}° và góc ACB là hai góc so le trong.`]),
        S(`${M("AC = \\dfrac{AB}{\\tan C} = \\dfrac{" + h + "}{\\tan " + DG(al) + "} \\approx " + fx(v, 0))} (m).`, HT_TS + ` Từ ${M("AB = AC\\cdot\\tan C")} suy ra ${M("AC = AB : \\tan C")}.`, `AB đối, AC kề góc C.`, [`${M("\\tan " + DG(al) + " \\approx " + C4(tn(al)))}.`, `${M(h + " : " + C4(tn(al)) + " \\approx " + VN(v.toFixed(2)))}; làm tròn ${fx(v, 0)}.`], `Lỗi hay gặp: dùng góc hạ như góc ở đỉnh B của tam giác (góc ABC = ${90 - al}° mới là góc tại B).`)],
        `Chọn ${fx(v, 0)} m.`) };
  });
  // 056 rút gọn biểu thức lượng giác (trắc nghiệm)
  add(6, LTC, "Rút gọn biểu thức lượng giác", SGK + "Luyện tập chung chương IV", r => {
    const x = GEN(r, () => { const v = R(r, 10, 80); return v !== 45 ? v : 0; }), g = DG(x);
    const ID = [[`\\sin ${g}\\cdot\\cot ${g}`, "cos"], [`\\cos ${g}\\cdot\\tan ${g}`, "sin"], [`\\dfrac{\\sin ${g}}{\\tan ${g}}`, "cos"], [`\\dfrac{\\cos ${g}}{\\cot ${g}}`, "sin"], [`1 - \\sin^2 ${g}`, "cos2"], [`1 - \\cos^2 ${g}`, "sin2"], [`\\dfrac{1 - \\cos^2 ${g}}{\\sin ${g}}`, "sin"], [`(1 - \\sin ${g})(1 + \\sin ${g})`, "cos2"]];
    const [ex, res] = P(r, ID);
    const RS = { sin: `\\sin ${g}`, cos: `\\cos ${g}`, sin2: `\\sin^2 ${g}`, cos2: `\\cos^2 ${g}`, tan: `\\tan ${g}`, one: "1" };
    const a = M(RS[res]), d = D3(a, SH(r, Object.keys(RS).filter(k => k !== res).map(k => M(RS[k]))));
    const WHY = { "\\sin": `${M("\\cot\\alpha = \\dfrac{\\cos\\alpha}{\\sin\\alpha}")}` };
    const fig = RT("A", "B", "C", 4 * cs(x), 4 * sn(x), { an: [["B", "A", "C", x + "°"]] });
    const steps = res === "cos" || res === "sin" ? (ex.includes("cot") || ex.includes("tan") ? [S(`${ex.includes("cot") ? M(`\\cot ${g} = \\dfrac{\\cos ${g}}{\\sin ${g}}`) : M(`\\tan ${g} = \\dfrac{\\sin ${g}}{\\cos ${g}}`)}.`, `${M("\\tan\\alpha = \\dfrac{\\sin\\alpha}{\\cos\\alpha}")}, ${M("\\cot\\alpha = \\dfrac{\\cos\\alpha}{\\sin\\alpha}")} (chia tử mẫu của đối/kề cho cạnh huyền).`, `Thay tang/côtang bằng thương sin, côsin.`, [`${M(ex + " = " + (ex.startsWith("\\sin " + g + "\\cdot") ? `\\sin ${g}\\cdot\\dfrac{\\cos ${g}}{\\sin ${g}}` : ex.startsWith("\\cos " + g + "\\cdot") ? `\\cos ${g}\\cdot\\dfrac{\\sin ${g}}{\\cos ${g}}` : ex.includes("\\tan") ? `\\sin ${g} : \\dfrac{\\sin ${g}}{\\cos ${g}}` : `\\cos ${g} : \\dfrac{\\cos ${g}}{\\sin ${g}}`))}.`]),
      S(`${M(ex + " = " + RS[res])}.`, `Rút gọn phân số (thừa số chung khác 0).`, `Triệt tiêu thừa số chung.`, [`Kết quả ${M(RS[res])}.`])] : [S(`${M(`1 - \\cos^2 ${g} = \\sin^2 ${g}`)}.`, PYT, `Chuyển vế từ ${M("\\sin^2\\alpha + \\cos^2\\alpha = 1")}.`, [`${M(`1 - \\cos^2 ${g} = \\sin^2 ${g}`)}.`]), S(`${M(`\\dfrac{\\sin^2 ${g}}{\\sin ${g}} = \\sin ${g}`)}.`, `Rút gọn phân số.`, `Chia tử và mẫu cho ${M(`\\sin ${g}`)}.`, [`Kết quả ${M(`\\sin ${g}`)}.`])])
      : [S(`${M(ex + " = " + RS[res])}.`, PYT + (ex.startsWith("(") ? `; hằng đẳng thức ${M("(1-a)(1+a) = 1 - a^2")}` : ""), ex.startsWith("(") ? `Nhân ra được ${M(`1 - \\sin^2 ${g}`)} rồi dùng ${M("\\sin^2\\alpha + \\cos^2\\alpha = 1")}.` : `Chuyển vế trong ${M("\\sin^2\\alpha + \\cos^2\\alpha = 1")}.`, ex.startsWith("(") ? [`${M(ex + ` = 1 - \\sin^2 ${g}`)}.`, `${M(`1 - \\sin^2 ${g} = \\cos^2 ${g}`)}.`] : [`${M(ex + " = " + RS[res])}.`])];
    return { t: "mc", q: `Rút gọn biểu thức ${M("E = " + ex)} ta được`, a, d, fig,
      gy: `Dùng ${M("\\tan = \\dfrac{\\sin}{\\cos}")}, ${M("\\cot = \\dfrac{\\cos}{\\sin}")} hoặc ${M("\\sin^2 + \\cos^2 = 1")}.`, c: { k: "m056", x, ex },
      lg: LG(`Đưa tang, côtang về sin, côsin hoặc dùng ${M("\\sin^2\\alpha + \\cos^2\\alpha = 1")}.`, steps, `Chọn ${M(RS[res])}.`) };
  });
  // 057 tam giác cân: đáy, đường cao theo cạnh bên và góc đáy
  add(6, LTC, "Tam giác cân: tính đáy, đường cao theo cạnh bên và góc", SGK + "Luyện tập chung chương IV", r => {
    const ask = P(r, ["BC", "AH"]);
    const [b0, be] = GEN(r, () => { const b0 = R(r, 4, 30), be = R(r, 25, 75); const v = ask === "BC" ? 2 * b0 * cs(be) : b0 * sn(be); return ![30, 45, 60].includes(be) && safe(v, 1) && ok4(fx(v, 1)) ? [b0, be] : 0; });
    const v = ask === "BC" ? 2 * b0 * cs(be) : b0 * sn(be), half = b0 * cs(be), hh = b0 * sn(be);
    const fig = FG({ P: { A: [half, hh], B: [0, 0], C: [2 * half, 0], H: [half, 0] }, poly: [["A", "B", "C"]], seg: [["A", "H", 1]], ra: [["H", "C", "A"]], an: [["B", "C", "A", be + "°"]], lb: [["A", "B", b0 + " cm"], ["A", "C", b0 + " cm"]] });
    return { t: "num", q: `Cho tam giác ABC cân tại A có ${M("AB = AC = " + b0)} cm và ${M("\\widehat B = " + DG(be))}. Tính ${ask === "BC" ? "độ dài cạnh đáy BC" : "độ dài đường cao AH"} (${LT(1)}, đơn vị cm).`, a: fx(v, 1), fig,
      gy: `Kẻ đường cao AH: tam giác cân nên H là trung điểm BC; xét tam giác ABH vuông tại H.`, c: { k: "m057", b0, be, ask },
      lg: LG(`Trong tam giác cân, đường cao AH đồng thời là đường trung tuyến; tam giác ABH vuông tại H có cạnh huyền AB = ${b0} cm, góc B = ${be}°.`, [
        S(ask === "BC" ? `${M("BH = AB\\cos B = " + b0 + "\\cos " + DG(be) + " \\approx " + C4(half))}.` : `${M("AH = AB\\sin B = " + b0 + "\\sin " + DG(be) + " \\approx " + C4(hh))}.`, HT_TS, ask === "BC" ? `BH kề góc B.` : `AH đối góc B.`, [ask === "BC" ? `${M("\\cos " + DG(be) + " \\approx " + C4(cs(be)))}.` : `${M("\\sin " + DG(be) + " \\approx " + C4(sn(be)))}.`]),
        ...(ask === "BC" ? [S(`${M("BC = 2BH \\approx " + XR(v, 1))} (cm).`, `Trong tam giác cân, đường cao ứng với đáy cũng là đường trung tuyến.`, `H là trung điểm BC.`, [`${M("BC = 2\\cdot" + C4(half) + " \\approx " + VN(v.toFixed(3)))}.`, `Làm tròn ${M(XR(v, 1))}.`], `Lỗi hay gặp: quên nhân 2.`)] : [S(`${M("AH \\approx " + XR(v, 1))} (cm).`, `Làm tròn đến hàng phần mười.`, `Xét chữ số hàng phần trăm.`, [`${M(VN(v.toFixed(3)) + " \\approx " + XR(v, 1))}.`])])],
        `${ask === "BC" ? "BC" : "AH"} ≈ ${VT(fx(v, 1))} cm.`) };
  });
  // 058 góc giữa hai đường chéo hình chữ nhật
  add(6, LTC, "Góc tạo bởi hai đường chéo hình chữ nhật", GK + "trường THCS Chu Văn An – Huế (Câu 6)", r => {
    const [a0, b0] = GEN(r, () => { const a0 = R(r, 4, 30), b0 = R(r, 2, a0 - 1); const g = 2 * atn(b0 / a0); return safe(g, 0) && g > 10 && g < 85 ? [a0, b0] : 0; });
    const t = atn(b0 / a0), g = 2 * t, A = fx(g, 0);
    const fig = FG({ P: { A: [0, b0], B: [a0, b0], C: [a0, 0], D: [0, 0], O: [a0 / 2, b0 / 2] }, poly: [["A", "B", "C", "D"]], seg: [["A", "C", 0, 1.5], ["B", "D", 0, 1.5]], an: [["O", "A", "D", "?", 16], ["A", "B", "O", "", 22]], lb: [["A", "B", a0 + " cm"], ["B", "C", b0 + " cm"]], lp: { O: [0, -1] }, op: .25 });
    return { t: "num", q: `Hình chữ nhật ABCD có ${M("AB = " + a0)} cm, ${M("BC = " + b0)} cm, hai đường chéo cắt nhau tại O. Tính số đo góc nhọn tạo bởi hai đường chéo, tức góc ${M("\\widehat{AOD}")} (${LTD}).`, a: A, fig,
      gy: `Tính góc OAB = góc CAB qua tang, rồi dùng tam giác OAB cân tại O.`, c: { k: "m058", a0, b0 },
      lg: LG(`Hai đường chéo hình chữ nhật bằng nhau và cắt nhau tại trung điểm, nên tam giác OAB cân tại O; góc AOD là góc ngoài tại O của tam giác OAB.`, [
        S(`${M("\\tan\\widehat{CAB} = \\dfrac{BC}{AB} = \\dfrac{" + b0 + "}{" + a0 + "}")}, ${M("\\widehat{CAB} \\approx " + VN(t.toFixed(2)) + "^\\circ")}.`, `${M("\\tan\\alpha = \\dfrac{\\text{đối}}{\\text{kề}}")}.`, `Tam giác ABC vuông tại B.`, [`${M("\\tan\\widehat{CAB} \\approx " + C4(b0 / a0))}.`, `SHIFT tan: ${M(VN(t.toFixed(4)) + "^\\circ")}.`]),
        S(`${M("\\widehat{OBA} = \\widehat{OAB}")}.`, `Hình chữ nhật có hai đường chéo bằng nhau và cắt nhau tại trung điểm mỗi đường.`, `OA = OB nên tam giác OAB cân tại O.`, [`${M("OA = OB = \\dfrac{AC}{2}")}.`]),
        S(`${M("\\widehat{AOD} = 2\\widehat{OAB} \\approx " + DG(A))}.`, `Góc ngoài của tam giác bằng tổng hai góc trong không kề với nó.`, `Góc AOD là góc ngoài tại O của tam giác OAB.`, [`${M("\\widehat{AOD} = \\widehat{OAB} + \\widehat{OBA} = 2\\widehat{OAB}")}.`, `${M("\\approx 2\\cdot " + VN(t.toFixed(4)) + " = " + VN(g.toFixed(4)))}; làm tròn ${M(DG(A))}.`], `Lỗi hay gặp: làm tròn góc OAB trước rồi mới nhân 2 có thể lệch 1°.`)],
        `${M("\\widehat{AOD} \\approx " + DG(A))}.`) };
  });
  // 059 kéo thả: sin, côsin, tang của góc
  add(6, B11, "Lập các tỉ số lượng giác của một góc nhọn", SGK + "Bài 11 (Luyện tập)", r => {
    const n = P(r, NS), [X, Y, Z] = rot(r, n), t = P(r, TRIP.slice(0, 5)), sw = R(r, 0, 1), k = R(r, 1, 5), m = R(r, 0, 1), V = P(r, [Y, Z]);
    const c0 = (sw ? t[1] : t[0]) * k, b0 = (sw ? t[0] : t[1]) * k, h0 = t[2] * k, op = V === Y ? b0 : c0, ad = V === Y ? c0 : b0;
    const slots = [M(FT(op, h0)), M(FT(ad, h0)), M(FT(op, ad))];
    const extra = [M(FT(ad, op)), M(FT(h0, op)), M(FT(h0, ad))].filter(x => !slots.includes(x));
    const fig = RT(X, Y, Z, c0, b0, { m, an: [[V, X, V === Y ? Z : Y, ""]], lb: [[X, Y, String(c0)], [X, Z, String(b0)], [Y, Z, String(h0)]] });
    return { t: "fill", q: `Cho tam giác ${n.join("")} vuông tại ${X} có ${M(sd(X, Y, n) + " = " + c0)}, ${M(sd(X, Z, n) + " = " + b0)}, ${M(sd(Y, Z, n) + " = " + h0)}. Kéo thả: ${M("\\sin " + HAT(V) + " =")} [[1]]; ${M("\\cos " + HAT(V) + " =")} [[2]]; ${M("\\tan " + HAT(V) + " =")} [[3]].`, slots, extra, fig,
      gy: `Góc ${V}: cạnh đối ${op}, cạnh kề ${ad}, cạnh huyền ${h0}; nhớ rút gọn.`, c: { k: "m059", V, pts: RTP(X, Y, Z, c0, b0, m) },
      lg: LG(`Xác định cạnh đối, kề của góc ${V} rồi lập ba tỉ số, rút gọn.`, [
        S(`Đối ${op}, kề ${ad}, huyền ${h0}.`, `Cạnh kề đi qua đỉnh góc; cạnh đối không đi qua đỉnh góc.`, `Góc vuông tại ${X}.`, [`Cạnh đối góc ${V}: ${op}; cạnh kề: ${ad}; cạnh huyền: ${h0}.`]),
        S(`${M("\\sin " + HAT(V) + " = " + FT(op, h0) + ",\\ \\cos " + HAT(V) + " = " + FT(ad, h0) + ",\\ \\tan " + HAT(V) + " = " + FT(op, ad))}.`, DEF_TS, `Lập tỉ số, rút gọn.`, [`${M("\\dfrac{" + op + "}{" + h0 + "} = " + FT(op, h0))}.`, `${M("\\dfrac{" + ad + "}{" + h0 + "} = " + FT(ad, h0))}.`, `${M("\\dfrac{" + op + "}{" + ad + "} = " + FT(op, ad))}.`], MEO_TS)],
        `Ô 1: ${M(FT(op, h0))}; ô 2: ${M(FT(ad, h0))}; ô 3: ${M(FT(op, ad))}.`) };
  });
  // 060 diện tích tứ giác biết hai đường chéo và góc tạo bởi chúng
  add(6, BTC, "Diện tích tứ giác biết hai đường chéo và góc giữa chúng", GK + "trường THCS Tân Bình – Hải Phòng (Phần III, Câu 4)", r => {
    const [d1, d2, ph] = GEN(r, () => { const d1 = R(r, 4, 20), d2 = R(r, 4, 20), ph = R(r, 30, 80); const S0 = d1 * d2 * sn(ph) / 2; return ph !== 45 && ph !== 60 && ph !== 30 && safe(S0, 1) && ok4(fx(S0, 1)) ? [d1, d2, ph] : 0; });
    const S0 = d1 * d2 * sn(ph) / 2, p1 = R(r, 35, 65) / 100, p2 = R(r, 35, 65) / 100;
    const u = [cs(ph), sn(ph)];
    const Pt = { A: [-p1 * d1, 0], C: [(1 - p1) * d1, 0], B: [-p2 * d2 * u[0], -p2 * d2 * u[1]], D: [(1 - p2) * d2 * u[0], (1 - p2) * d2 * u[1]], O: [0, 0] };
    const fig = FG({ P: Pt, poly: [["A", "B", "C", "D"]], seg: [["A", "C", 0, 1.5], ["B", "D", 0, 1.5]], an: [["O", "C", "D", ph + "°", 15]], lb: [], lp: { O: [0.3, 1] }, op: .25 });
    return { t: "num", q: `Tứ giác ABCD có hai đường chéo ${M("AC = " + d1)} cm, ${M("BD = " + d2)} cm cắt nhau tại O và ${M("\\widehat{COD} = " + DG(ph))} (như hình). Tính diện tích tứ giác ABCD theo cm² (${LT(1)}).`, a: fx(S0, 1), fig,
      gy: `Chia tứ giác thành hai tam giác ABD và CBD có chung đáy BD; chiều cao từ A, C xuống BD tính bằng sin.`, c: { k: "m060", d1, d2, ph, Pt },
      lg: LG(`Hạ AK, CL vuông góc với BD: ${M("S_{ABCD} = S_{ABD} + S_{CBD} = \\dfrac12 BD\\,(AK + CL)")}; AK, CL tính qua sin của góc giữa hai đường chéo.`, [
        S(`${M("AK = OA\\sin " + DG(ph) + ",\\ CL = OC\\sin " + DG(ph))}.`, HT_TS + ` Góc AOB đối đỉnh với góc COD nên cũng bằng ${ph}°.`, `Tam giác AKO vuông tại K có cạnh huyền OA, góc AOK = ${ph}°; tương tự tam giác CLO.`, [`${M("\\widehat{AOB} = \\widehat{COD} = " + DG(ph))} (đối đỉnh).`, `${M("AK = OA\\sin " + DG(ph))}; ${M("CL = OC\\sin " + DG(ph))}.`, `${M("AK + CL = (OA + OC)\\sin " + DG(ph) + " = AC\\sin " + DG(ph))}.`]),
        S(`${M("S = \\dfrac12\\cdot AC\\cdot BD\\cdot\\sin " + DG(ph) + " = \\dfrac12\\cdot " + d1 + "\\cdot " + d2 + "\\cdot\\sin " + DG(ph) + " \\approx " + XR(S0, 1))} (cm²).`, `Diện tích tam giác = ${M("\\dfrac12")} · đáy · chiều cao.`, `Cộng diện tích hai tam giác ABD, CBD chung đáy BD.`, [`${M("\\sin " + DG(ph) + " \\approx " + C4(sn(ph)))}.`, `${M("\\dfrac12\\cdot " + d1 * d2 + "\\cdot " + C4(sn(ph)) + " \\approx " + VN(S0.toFixed(3)))}; làm tròn ${M(XR(S0, 1))}.`], `Nhận xét: kết quả không phụ thuộc vị trí điểm O trên hai đường chéo.`)],
        `Diện tích khoảng ${VT(fx(S0, 1))} cm².`) };
  });
  /* ======================= CẢNH GIỚI 7 – VẬN DỤNG ======================= */
  // 061 dốc cho xe lăn
  add(7, B12, "Bài toán thực tế: thiết kế dốc cho xe lăn", SGK + "Bài 12 (Vận dụng)", r => {
    const [h, al] = GEN(r, () => { const h = R(r, 20, 90), al = P(r, [4, 5, 6, 7, 8, 9, 10]); const v = h / 100 / sn(al); return safe(v, 1) && ok4(fx(v, 1)) ? [h, al] : 0; });
    const v = h / 100 / sn(al);
    const fig = slope(v * cs(al), h / 100, al + "°", { lb: [["B", "H", h + " cm", 0], ["A", "B", "?"]], W: 270, H: 130 });
    return { t: "num", q: `Lối vào một thư viện cao hơn mặt đường ${h} cm. Người ta làm một dốc thẳng cho xe lăn từ mặt đường lên lối vào; theo quy chuẩn, góc nghiêng của dốc không vượt quá ${M(DG(al))}. Mặt dốc phải dài ít nhất bao nhiêu mét (${LT(1)})?`, a: fx(v, 1), fig,
      gy: `Độ cao ${h} cm = ${VT(h / 100)} m là cạnh đối của góc nghiêng, mặt dốc là cạnh huyền; góc lớn nhất ứng với dốc ngắn nhất.`, c: { k: "m061", h, al },
      lg: LG(`Với cùng độ cao, dốc càng ngắn thì góc nghiêng càng lớn; dốc ngắn nhất ứng với góc nghiêng đúng bằng ${al}°.`, [
        S(`${M("BH = AB\\cdot\\sin A")}, với ${M("BH = " + h + "\\text{ cm} = " + VN(h / 100) + "\\text{ m}")}.`, HT_TS, `Tam giác ABH vuông tại H, BH đối góc A, AB là mặt dốc.`, [`Đổi đơn vị: ${M(h + "\\text{ cm} = " + VN(h / 100) + "\\text{ m}")}.`, `${M("\\sin A = \\dfrac{BH}{AB}")}.`]),
        S(`${M("AB = \\dfrac{" + VN(h / 100) + "}{\\sin A} \\ge \\dfrac{" + VN(h / 100) + "}{\\sin " + DG(al) + "}")}.`, `Với góc nhọn, góc càng nhỏ thì sin càng nhỏ.`, `${M("\\widehat A \\le " + DG(al))} nên ${M("\\sin A \\le \\sin " + DG(al))}, do đó AB nhỏ nhất khi ${M("\\widehat A = " + DG(al))}.`, [`${M("\\sin " + DG(al) + " \\approx " + C4(sn(al)))}.`]),
        S(`${M("AB_{\\min} \\approx " + XR(v, 1))} m.`, `Thừa số chưa biết = tích : thừa số đã biết.`, `Chia ${VT(h / 100)} cho ${C4(sn(al)).replace("{,}", ",")}.`, [`${M(VN(h / 100) + " : " + C4(sn(al)) + " \\approx " + VN(v.toFixed(3)))}.`, `Làm tròn ${M(XR(v, 1))}.`], `Lỗi hay gặp: quên đổi cm sang m.`)],
        `Mặt dốc dài ít nhất khoảng ${VT(fx(v, 1))} m.`) };
  });
  // 062 góc nghiêng cầu thang
  add(7, B12, "Bài toán thực tế: góc nghiêng cầu thang", SGK + "Bài 12 (Vận dụng)", r => {
    const [a0, b0, nb] = GEN(r, () => { const a0 = R(r, 14, 20), b0 = R(r, 22, 34), nb = R(r, 8, 20); const g = atn(a0 / b0); return safe(g, 0) ? [a0, b0, nb] : 0; });
    const g = atn(a0 / b0), A = fx(g, 0);
    const pre = T => { let s = ""; for (let i = 0; i < 4; i++) { const p = T([i * b0, i * a0]), q = T([i * b0, (i + 1) * a0]), u = T([(i + 1) * b0, (i + 1) * a0]); s += `<polyline points="${f1(p[0])},${f1(p[1])} ${f1(q[0])},${f1(q[1])} ${f1(u[0])},${f1(u[1])}" fill="none" stroke="${NAVY}" stroke-width="1.8"/>`; } return s; };
    const fig = FG({ P: { A: [0, 0], B: [4 * b0, 4 * a0], H: [4 * b0, 0] }, poly: [["A", "H", "B"]], op: .12, seg: [["A", "B", 1]], pre, an: [["A", "H", "B", "?", 26]], ra: [["H", "A", "B"]], hide: ["H"], ex: T => note(T, [0.5 * b0, a0 * 1.25], a0 + " cm", "end") + note(T, [1.5 * b0, a0 * 1.75], b0 + " cm") });
    return { t: "num", q: `Một cầu thang gồm ${nb} bậc giống nhau, mỗi bậc cao ${a0} cm và rộng (mặt bậc) ${b0} cm. Tính góc tạo bởi đường dốc của cầu thang (đường nối các mép bậc) và mặt sàn nằm ngang (${LTD}).`, a: A, fig,
      gy: `Góc nghiêng không phụ thuộc số bậc: tan = chiều cao bậc : chiều rộng bậc.`, c: { k: "m062", a0, b0 },
      lg: LG(`Đường dốc đi qua các mép bậc; cả cầu thang có chiều cao ${nb}·${a0} cm và chiều dài ngang ${nb}·${b0} cm, tạo tam giác vuông với góc nghiêng cần tìm.`, [
        S(`${M("\\tan\\alpha = \\dfrac{" + nb + "\\cdot " + a0 + "}{" + nb + "\\cdot " + b0 + "} = \\dfrac{" + a0 + "}{" + b0 + "}")}.`, `${M("\\tan\\alpha = \\dfrac{\\text{đối}}{\\text{kề}}")}.`, `Cạnh đối là tổng chiều cao, cạnh kề là tổng chiều rộng các bậc.`, [`Tổng chiều cao: ${M(nb * a0)} cm; tổng chiều rộng: ${M(nb * b0)} cm.`, `${M("\\tan\\alpha = \\dfrac{" + nb * a0 + "}{" + nb * b0 + "} = \\dfrac{" + a0 + "}{" + b0 + "} \\approx " + C4(a0 / b0))}.`]),
        S(`${M("\\alpha \\approx " + DG(A))}.`, `SHIFT tan.`, `Bấm SHIFT tan ( ${a0} ÷ ${b0} ) =.`, [`${M(VN(g.toFixed(4)) + "^\\circ")}, làm tròn ${M(DG(A))}.`], `Mẹo nhớ: góc nghiêng chỉ phụ thuộc tỉ số cao : rộng của một bậc.`)],
        `Góc nghiêng khoảng ${M(DG(A))}.`) };
  });
  // 063 góc nghiêng dây trượt giữa hai cột (trắc nghiệm)
  add(7, B12, "Bài toán thực tế: góc nghiêng dây nối hai cột", SGK + "Bài 12 (Vận dụng)", r => {
    const [h1, h2, d] = GEN(r, () => { const h1 = R(r, 8, 30), h2 = R(r, 2, h1 - 3), d = R(r, 10, 80); const g = atn((h1 - h2) / d); const vs = [g, atn(h1 / d), asn(Math.min(0.99, (h1 - h2) / d)), 90 - g]; return (h1 - h2) < d && safe(g, 0) && new Set(vs.map(x => fx(x, 0))).size === 4 ? [h1, h2, d] : 0; });
    const g = atn((h1 - h2) / d), o = x => M(DG(fx(x, 0)));
    const Pt = { A: [0, h1], B: [d, h2], K: [d, h1], C: [0, 0], D: [d, 0] };
    const fig = FG({ P: Pt, poly: [["A", "K", "B"]], op: .25, seg: [["A", "B", 0, 1.8], ["A", "K", 1]], ra: [["K", "A", "B"]], gr: [-0.08 * d, d * 1.08, 0], pre: T => pole(T, [0, 0], [0, h1], 5) + pole(T, [d, 0], [d, h2], 5), an: [["A", "K", "B", "?", 24]], lb: [["C", "A", h1 + " m"], ["D", "B", h2 + " m", 1], ["C", "D", d + " m"]] });
    return { t: "mc", q: `Hai cột thẳng đứng cao ${h1} m và ${h2} m, chân cột cách nhau ${d} m trên mặt đất phẳng. Một sợi dây căng thẳng nối hai đỉnh cột. Góc tạo bởi sợi dây và phương nằm ngang khoảng (${LTD})`, a: o(g), d: [o(atn(h1 / d)), o(asn(Math.min(0.99, (h1 - h2) / d))), o(90 - g)], fig,
      gy: `Kẻ AK nằm ngang từ đỉnh A của cột cao tới đường thẳng chứa cột thấp: AK = ${d} m, KB = ${h1} − ${h2} = ${h1 - h2} m.`, c: { k: "m063", h1, h2, d, opts: [o(g), o(atn(h1 / d)), o(asn(Math.min(0.99, (h1 - h2) / d))), o(90 - g)] },
      lg: LG(`Kẻ đường nằm ngang AK (K thuộc cột thấp kéo dài lên): tam giác AKB vuông tại K có AK = ${d} m, KB = ${h1 - h2} m.`, [
        S(`${M("KB = " + h1 + " - " + h2 + " = " + (h1 - h2))} (m), ${M("AK = " + d)} m.`, `Hình chữ nhật ACDK có các cạnh đối bằng nhau.`, `K nằm trên đường thẳng chứa cột thấp, ngang tầm đỉnh cột cao.`, [`${M("DK = AC = " + h1)} nên ${M("KB = DK - DB = " + h1 + " - " + h2 + " = " + (h1 - h2))}.`, `${M("AK = CD = " + d)}.`]),
        S(`${M("\\tan\\widehat{KAB} = \\dfrac{" + (h1 - h2) + "}{" + d + "}")}, ${M("\\widehat{KAB} \\approx " + DG(fx(g, 0)))}.`, `${M("\\tan\\alpha = \\dfrac{\\text{đối}}{\\text{kề}}")}.`, `KB đối, AK kề góc KAB.`, [`${M("\\tan\\widehat{KAB} \\approx " + C4((h1 - h2) / d))}.`, `SHIFT tan: ${M(VN(g.toFixed(3)) + "^\\circ")}, làm tròn ${M(DG(fx(g, 0)))}.`], `Lỗi hay gặp: dùng cả chiều cao ${h1} m thay vì hiệu hai chiều cao.`)],
        `Chọn ${M(DG(fx(g, 0)))}.`) };
  });
  // 064 chiều dài mái nhà (trắc nghiệm)
  add(7, B12, "Bài toán thực tế: chiều dài mái nhà", SGK + "Bài 12 (Vận dụng)", r => {
    const [w, al] = GEN(r, () => { const w = R(r, 5, 16), al = R(r, 18, 45); const vs = [w / 2 / cs(al), w / 2 / sn(al), w / cs(al), w / 2 * cs(al)]; return al !== 30 && al !== 45 && safe(vs[0], 1) && new Set(vs.map(x => fx(x, 1))).size === 4 ? [w, al] : 0; });
    const v = w / 2 / cs(al), hh = w / 2 * tn(al), o = x => M(XR(x, 1)) + " m", H0 = w * 0.45;
    const fig = FG({ P: { A: [w / 2, H0 + hh], B: [0, H0], C: [w, H0], H: [w / 2, H0] }, poly: [["A", "B", "C"]], seg: [["A", "H", 1]], ra: [["H", "C", "A"]], an: [["B", "C", "A", al + "°"]], gr: [-0.1 * w, w * 1.1, 0], xp: [[0, 0]],
      pre: T => { const p = T([0.05 * w, H0]), q = T([0.95 * w, 0]); return `<rect x="${f1(p[0])}" y="${f1(p[1])}" width="${f1(q[0] - p[0])}" height="${f1(q[1] - p[1])}" fill="#f5e6c8" stroke="${NAVY}" stroke-width="1.2"/>`; }, lb: [["B", "C", w + " m"]], lp: { H: [0.5, -1] } });
    return { t: "mc", q: `Mặt cắt mái một ngôi nhà là tam giác ABC cân tại A, chiều rộng BC = ${w} m, mỗi mái nghiêng với phương nằm ngang góc ${M(DG(al))} (như hình). Chiều dài mỗi mái AB (${LT(1)}) là`, a: o(v), d: [o(w / 2 / sn(al)), o(w / cs(al)), o(w / 2 * cs(al))], fig,
      gy: `Đường cao AH chia đôi BC; tam giác ABH vuông tại H có BH = ${VT(w / 2)} m kề góc B.`, c: { k: "m064", w, al, opts: [o(v), o(w / 2 / sn(al)), o(w / cs(al)), o(w / 2 * cs(al))] },
      lg: LG(`Tam giác cân có đường cao AH đồng thời là trung tuyến; xét tam giác ABH vuông tại H.`, [
        S(`${M("BH = \\dfrac{BC}{2} = " + VN(w / 2))} (m).`, `Trong tam giác cân, đường cao ứng với đáy là đường trung tuyến.`, `H là trung điểm BC.`, [`${M("BH = " + w + " : 2 = " + VN(w / 2))}.`]),
        S(`${M("AB = \\dfrac{BH}{\\cos B} = \\dfrac{" + VN(w / 2) + "}{\\cos " + DG(al) + "} \\approx " + XR(v, 1))} (m).`, `${M("BH = AB\\cdot\\cos B")} (cạnh kề = huyền × côsin).`, `Chia BH cho ${M("\\cos " + DG(al) + " \\approx " + C4(cs(al)))}.`, [`${M(VN(w / 2) + " : " + C4(cs(al)) + " \\approx " + VN(v.toFixed(3)))}.`, `Làm tròn ${M(XR(v, 1))}.`], `Lỗi hay gặp: dùng cả BC = ${w} m (quên chia đôi).`)],
        `Chọn ${M(XR(v, 1))} m.`) };
  });
  // 065 độ cao của diều
  add(7, B12, "Bài toán thực tế: độ cao của con diều", SGK + "Bài 12 (Vận dụng)", r => {
    const [Ld, al, e] = GEN(r, () => { const Ld = R(r, 15, 90), al = R(r, 25, 70), e = R(r, 8, 15) / 10; const v = Ld * sn(al) + e; return al !== 30 && al !== 45 && al !== 60 && safe(v, 1) && ok4(fx(v, 1)) ? [Ld, al, e] : 0; });
    const v = Ld * sn(al) + e, hk = Ld * sn(al), dx = Ld * cs(al);
    const fig = FG({ P: { C: [0, e], K: [dx, e], B: [dx, v], D: [0, 0], E: [dx, 0] }, poly: [["C", "K", "B"]], ra: [["K", "C", "B"]], seg: [["K", "E", 1], ["C", "D", 1]], gr: [-0.1 * dx, dx * 1.1, 0], op: .2, an: [["C", "K", "B", al + "°"]], lb: [["C", "B", Ld + " m"]], hide: ["D", "E"],
      ex: T => { const B = T([dx, v]); return man(T, [0, 0], e * 1.15) + `<polygon points="${f1(B[0])},${f1(B[1] - 10)} ${f1(B[0] + 8)},${f1(B[1])} ${f1(B[0])},${f1(B[1] + 10)} ${f1(B[0] - 8)},${f1(B[1])}" fill="#e74c3c" fill-opacity=".85"/>`; }, lp: { C: [-1, 0], K: [1, 0], B: [1, -1] } });
    return { t: "num", q: `Một bạn thả diều, sợi dây diều căng thẳng dài ${Ld} m và tạo với phương nằm ngang góc ${M(DG(al))}. Tay bạn cầm dây ở độ cao ${VT(e)} m so với mặt đất (như hình). Con diều đang bay ở độ cao bao nhiêu mét (${LT(1)})?`, a: fx(v, 1), fig,
      gy: `Phần cao hơn tay: dây × sin góc; rồi cộng thêm độ cao tay.`, c: { k: "m065", Ld, al, e },
      lg: LG(`Tam giác CKB vuông tại K (C là tay, B là diều, CK nằm ngang), BK = CB · sin C; độ cao diều = BK + ${VT(e)}.`, [
        S(`${M("BK = " + Ld + "\\sin " + DG(al) + " \\approx " + VN(hk.toFixed(3)))} (m).`, HT_TS, `BK đối góc C, dây CB là cạnh huyền.`, [`${M("\\sin " + DG(al) + " \\approx " + C4(sn(al)))}.`, `${M(Ld + "\\cdot " + C4(sn(al)) + " \\approx " + VN(hk.toFixed(3)))}.`]),
        S(`Độ cao diều: ${M(VN(hk.toFixed(3)) + " + " + VN(e) + " \\approx " + XR(v, 1))} (m).`, `Độ cao so với mặt đất = phần trên tầm tay + độ cao tay.`, `Cộng ${VT(e)} m.`, [`${M(VN(hk.toFixed(3)) + " + " + VN(e) + " = " + VN(v.toFixed(3)))}.`, `Làm tròn ${M(XR(v, 1))}.`], `Lỗi hay gặp: dùng tan (dây là cạnh huyền chứ không phải cạnh góc vuông).`)],
        `Diều bay ở độ cao khoảng ${VT(fx(v, 1))} m.`) };
  });
  // 066 hai điểm ở hai phía nhìn từ khinh khí cầu
  add(7, B12, "Bài toán thực tế: góc hạ tới hai điểm ở hai phía", GK + "trường THCS Lê Quý Đôn – Bắc Ninh (Tự luận 2)", r => {
    const [h, al, be] = GEN(r, () => { const h = R(r, 50, 400), al = R(r, 20, 70), be = R(r, 20, 70); const v = h * (ct(al) + ct(be)); return al !== be && safe(v, 0) && v < 9999 ? [h, al, be] : 0; });
    const x1 = h * ct(al), x2 = h * ct(be), v = x1 + x2;
    const fig = FG({ P: { A: [-x1, 0], B: [x2, 0], C: [0, h], H: [0, 0] }, poly: [["A", "B", "C"]], seg: [["C", "H", 1]], ra: [["H", "B", "C"]], gr: [-x1 * 1.15, x2 * 1.15, 0], an: [["A", "H", "C", al + "°"], ["B", "C", "H", be + "°"]], op: .2, lb: [["C", "H", h + " m", 1]],
      ex: T => { const C = T([0, h]); return `<ellipse cx="${f1(C[0])}" cy="${f1(C[1] - 14)}" rx="10" ry="12" fill="#e67e22" fill-opacity=".8"/>`; }, lp: { C: [1, 0] } });
    return { t: "num", q: `Một khinh khí cầu C đang ở độ cao ${h} m, ngay phía trên điểm H trên mặt đất. Từ khinh khí cầu, người ta nhìn hai điểm A và B ở hai phía của H (A, H, B thẳng hàng) với các góc hạ lần lượt là ${M(DG(al))} và ${M(DG(be))}. Tính khoảng cách AB (${LT(0)}, đơn vị mét).`, a: fx(v, 0), fig,
      gy: `Góc hạ tới A bằng góc CAH; AH = CH · cot A, BH = CH · cot B.`, c: { k: "m066", h, al, be },
      lg: LG(`Góc hạ bằng góc tạo bởi tia nhìn và mặt đất (so le trong), nên ${M("\\widehat{CAH} = " + DG(al))}, ${M("\\widehat{CBH} = " + DG(be))}; AB = AH + HB.`, [
        S(`${M("AH = \\dfrac{CH}{\\tan " + DG(al) + "} \\approx " + VN(x1.toFixed(2)))} (m).`, HT_TS, `Tam giác CHA vuông tại H, CH đối góc A, AH kề góc A.`, [`${M("CH = AH\\cdot\\tan A")} nên ${M("AH = " + h + " : \\tan " + DG(al))}.`, `${M("\\tan " + DG(al) + " \\approx " + C4(tn(al)))}; ${M("AH \\approx " + VN(x1.toFixed(2)))}.`]),
        S(`${M("BH = \\dfrac{CH}{\\tan " + DG(be) + "} \\approx " + VN(x2.toFixed(2)))} (m).`, HT_TS, `Tương tự trong tam giác CHB vuông tại H.`, [`${M("\\tan " + DG(be) + " \\approx " + C4(tn(be)))}; ${M("BH \\approx " + VN(x2.toFixed(2)))}.`]),
        S(`${M("AB = AH + HB \\approx " + fx(v, 0))} (m).`, `H nằm giữa A và B.`, `Cộng hai đoạn.`, [`${M(VN(x1.toFixed(2)) + " + " + VN(x2.toFixed(2)) + " = " + VN(v.toFixed(2)))}; làm tròn ${fx(v, 0)}.`])],
        `${M("AB \\approx " + fx(v, 0))} m.`) };
  });
  // 067 thuyền đi lệch hướng Bắc
  add(7, B12, "Bài toán thực tế: đi theo hướng lệch một góc", GK + "trường TH&THCS Sóc Sơn – Hà Nội (Bài thực tế)", r => {
    const ask = P(r, ["dong", "bac"]);
    const [s0, al] = GEN(r, () => { const s0 = R(r, 5, 60), al = R(r, 15, 75); const v = ask === "dong" ? s0 * sn(al) : s0 * cs(al); return ![30, 45, 60].includes(al) && safe(v, 1) && ok4(fx(v, 1)) ? [s0, al] : 0; });
    const v = ask === "dong" ? s0 * sn(al) : s0 * cs(al), ex = s0 * sn(al), ny = s0 * cs(al);
    const fig = FG({ P: { A: [0, 0], B: [ex, ny], H: [0, ny], K: [ex, 0] }, poly: [["A", "H", "B"]], ra: [["H", "A", "B"]], seg: [["B", "K", 1], ["A", "K", 1]], an: [["A", "H", "B", al + "°", 22]], op: .22, lb: [["A", "B", s0 + " km"]], xp: [[0, ny * 1.2]],
      ex: T => { const p = T([0, ny * 1.02]), q = T([0, ny * 1.2]); return `<line x1="${f1(p[0])}" y1="${f1(p[1])}" x2="${f1(q[0])}" y2="${f1(q[1])}" stroke="${NAVY}" stroke-width="1.4"/><polygon points="${f1(q[0])},${f1(q[1] - 6)} ${f1(q[0] - 4)},${f1(q[1] + 2)} ${f1(q[0] + 4)},${f1(q[1] + 2)}" fill="${NAVY}"/>` + note(T, [0.06 * ex, ny * 1.17], "Bắc", "start"); } });
    return { t: "num", q: `Một con thuyền xuất phát từ bến A, đi thẳng theo hướng lệch về phía Đông so với hướng Bắc một góc ${M(DG(al))} và đi được ${s0} km thì đến B. Khi đó B cách A bao nhiêu kilômét ${ask === "dong" ? "về phía Đông" : "về phía Bắc"} (${LT(1)})?`, a: fx(v, 1), fig,
      gy: `Tam giác AHB vuông tại H (AH theo hướng Bắc, HB theo hướng Đông), góc A = ${al}°.`, c: { k: "m067", s0, al, ask },
      lg: LG(`Chiếu B lên hướng Bắc qua A được H: tam giác AHB vuông tại H, cạnh huyền AB = ${s0} km, ${M("\\widehat{HAB} = " + DG(al))}. ${ask === "dong" ? "Khoảng cách về phía Đông là HB" : "Khoảng cách về phía Bắc là AH"}.`, [
        S(ask === "dong" ? `${M("HB = AB\\sin " + DG(al))}.` : `${M("AH = AB\\cos " + DG(al))}.`, HT_TS, ask === "dong" ? `HB đối góc A.` : `AH kề góc A.`, [ask === "dong" ? `${M("\\sin " + DG(al) + " \\approx " + C4(sn(al)))}.` : `${M("\\cos " + DG(al) + " \\approx " + C4(cs(al)))}.`]),
        S(`${M("\\approx " + s0 + "\\cdot " + C4(ask === "dong" ? sn(al) : cs(al)) + " \\approx " + XR(v, 1))} (km).`, `Thay số.`, `Nhân rồi làm tròn.`, [`${M(VN(v.toFixed(3)))}; làm tròn ${M(XR(v, 1))}.`], `Lỗi hay gặp: góc ${al}° tính từ hướng Bắc, nên phía Đông ứng với sin, phía Bắc ứng với côsin.`)],
        `B cách A khoảng ${VT(fx(v, 1))} km về phía ${ask === "dong" ? "Đông" : "Bắc"}.`) };
  });
  // 068 diện tích hình bình hành (trắc nghiệm)
  add(7, LTC, "Diện tích hình bình hành biết hai cạnh và góc", SGK + "Luyện tập chung chương IV", r => {
    const [a0, b0, al] = GEN(r, () => { const a0 = R(r, 5, 20), b0 = R(r, 3, 15), al = R(r, 25, 80); const S0 = a0 * b0 * sn(al); const vs = [S0, a0 * b0 * cs(al), S0 / 2, a0 * b0 * tn(al)]; return ![30, 45, 60].includes(al) && safe(S0, 1) && new Set(vs.map(x => fx(x, 1))).size === 4 ? [a0, b0, al] : 0; });
    const S0 = a0 * b0 * sn(al), o = x => M(XR(x, 1)) + " cm²";
    const Pt = { A: [0, 0], B: [a0, 0], D: [b0 * cs(al), b0 * sn(al)], C: [a0 + b0 * cs(al), b0 * sn(al)], H: [b0 * cs(al), 0] };
    const fig = FG({ P: Pt, poly: [["A", "B", "C", "D"]], seg: [["D", "H", 1]], ra: [["H", "B", "D"]], an: [["A", "B", "D", al + "°"]], lb: [["A", "B", a0 + " cm"], ["A", "D", b0 + " cm"]], lp: { H: [0.6, -1] } });
    return { t: "mc", q: `Hình bình hành ABCD có ${M("AB = " + a0)} cm, ${M("AD = " + b0)} cm, ${M("\\widehat{DAB} = " + DG(al))}. Diện tích hình bình hành (${LT(1)}) là`, a: o(S0), d: [o(a0 * b0 * cs(al)), o(S0 / 2), o(a0 * b0 * tn(al))], fig,
      gy: `Kẻ đường cao DH xuống AB: DH = AD · sin A; S = AB · DH.`, c: { k: "m068", a0, b0, al, opts: [o(S0), o(a0 * b0 * cs(al)), o(S0 / 2), o(a0 * b0 * tn(al))] },
      lg: LG(`Diện tích hình bình hành = cạnh đáy × chiều cao; chiều cao DH tính trong tam giác ADH vuông tại H.`, [
        S(`${M("DH = AD\\sin A = " + b0 + "\\sin " + DG(al) + " \\approx " + C4(b0 * sn(al)))} (cm).`, HT_TS, `DH đối góc A, AD là cạnh huyền của tam giác ADH.`, [`${M("\\sin " + DG(al) + " \\approx " + C4(sn(al)))}.`]),
        S(`${M("S = AB\\cdot DH = " + a0 + "\\cdot " + b0 + "\\sin " + DG(al) + " \\approx " + XR(S0, 1))} (cm²).`, `Diện tích hình bình hành = đáy × chiều cao tương ứng.`, `Đáy AB = ${a0}.`, [`${M(a0 * b0 + "\\cdot " + C4(sn(al)) + " \\approx " + VN(S0.toFixed(3)))}; làm tròn ${M(XR(S0, 1))}.`], `Lỗi hay gặp: nhân thêm ${M("\\dfrac12")} như diện tích tam giác.`)],
        `Chọn ${M(XR(S0, 1))} cm².`) };
  });
  // 069 đáy lớn hình thang cân (trắc nghiệm)
  add(7, LTC, "Hình thang cân: tính đáy lớn", SGK + "Luyện tập chung chương IV", r => {
    const [b0, c0, al] = GEN(r, () => { const b0 = R(r, 3, 20), c0 = R(r, 3, 15), al = R(r, 35, 75); const v = b0 + 2 * c0 * cs(al); const vs = [v, b0 + c0 * cs(al), b0 + 2 * c0 * sn(al), b0 + 2 * c0 / cs(al)]; return ![45, 60].includes(al) && safe(v, 1) && new Set(vs.map(x => fx(x, 1))).size === 4 ? [b0, c0, al] : 0; });
    const v = b0 + 2 * c0 * cs(al), x = c0 * cs(al), hh = c0 * sn(al), o = x2 => M(XR(x2, 1)) + " cm";
    const fig = FG({ P: { D: [0, 0], C: [v, 0], A: [x, hh], B: [x + b0, hh], H: [x, 0] }, poly: [["A", "B", "C", "D"]], seg: [["A", "H", 1]], ra: [["H", "C", "A"]], an: [["D", "C", "A", al + "°"]], lb: [["A", "B", b0 + " cm"], ["A", "D", c0 + " cm"]] });
    return { t: "mc", q: `Hình thang cân ABCD (AB // CD) có đáy nhỏ ${M("AB = " + b0)} cm, cạnh bên ${M("AD = BC = " + c0)} cm và ${M("\\widehat{ADC} = " + DG(al))}. Độ dài đáy lớn CD (${LT(1)}) là`, a: o(v), d: [o(b0 + c0 * cs(al)), o(b0 + 2 * c0 * sn(al)), o(b0 + 2 * c0 / cs(al))], fig,
      gy: `Hạ hai đường cao từ A và B: CD = AB + 2·DH, với DH = AD · cos D.`, c: { k: "m069", b0, c0, al, opts: [o(v), o(b0 + c0 * cs(al)), o(b0 + 2 * c0 * sn(al)), o(b0 + 2 * c0 / cs(al))] },
      lg: LG(`Hạ AH, BK vuông góc CD: ABKH là hình chữ nhật nên HK = AB; hai tam giác vuông ADH, BCK bằng nhau nên DH = CK.`, [
        S(`${M("DH = AD\\cos D = " + c0 + "\\cos " + DG(al) + " \\approx " + C4(x))} (cm).`, HT_TS, `DH kề góc D, AD là cạnh huyền.`, [`${M("\\cos " + DG(al) + " \\approx " + C4(cs(al)))}.`]),
        S(`${M("CD = DH + HK + KC = " + b0 + " + 2DH \\approx " + XR(v, 1))} (cm).`, `Hình thang cân có hai cạnh bên bằng nhau, hai góc kề đáy bằng nhau.`, `Tam giác ADH và BCK vuông, có cạnh huyền và góc nhọn bằng nhau nên DH = CK.`, [`${M(b0 + " + 2\\cdot " + C4(x) + " \\approx " + VN(v.toFixed(3)))}; làm tròn ${M(XR(v, 1))}.`], `Lỗi hay gặp: chỉ cộng một đoạn DH.`)],
        `Chọn ${M(XR(v, 1))} cm.`) };
  });
  // 070 chu vi tam giác vuông biết sin góc và cạnh huyền
  add(7, B12, "Tính chu vi tam giác vuông biết tỉ số lượng giác và một cạnh", SGK + "Bài 12 (Giải tam giác vuông)", r => {
    const n = P(r, NS), [X, Y, Z] = rot(r, n), t = P(r, TRIP.slice(0, 6)), sw = R(r, 0, 1), k = R(r, 1, 9), m = R(r, 0, 1), gv = P(r, ["sin", "cos", "tan"]), giv = P(r, gv === "tan" ? ["ke"] : ["huyen"]);
    const op = (sw ? t[1] : t[0]) * k, ad = (sw ? t[0] : t[1]) * k, hy = t[2] * k, Pm = op + ad + hy;
    const val = gv === "sin" ? FT(op, hy) : gv === "cos" ? FT(ad, hy) : FT(op, ad);
    const known = giv === "ke" ? `${M(sd(X, Y, n) + " = " + ad)} cm` : `${M(sd(Y, Z, n) + " = " + hy)} cm`;
    const fig = RT(X, Y, Z, ad, op, { m, an: [[Y, X, Z, ""]], lb: giv === "ke" ? [[X, Y, ad + " cm"]] : [[Y, Z, hy + " cm"]] });
    const s1 = gv === "sin" ? [sd(X, Z, n), op, `${hy}\\cdot ${val}`] : gv === "cos" ? [sd(X, Y, n), ad, `${hy}\\cdot ${val}`] : [sd(X, Z, n), op, `${ad}\\cdot ${val}`];
    const s2 = gv === "sin" ? [sd(X, Y, n), ad, `\\sqrt{${hy}^2 - ${op}^2}`] : gv === "cos" ? [sd(X, Z, n), op, `\\sqrt{${hy}^2 - ${ad}^2}`] : [sd(Y, Z, n), hy, `\\sqrt{${ad}^2 + ${op}^2}`];
    return { t: "num", q: `Cho tam giác ${n.join("")} vuông tại ${X} có ${known} và ${M("\\" + gv + " " + HAT(Y) + " = " + val)}. Tính chu vi tam giác ${n.join("")} (cm).`, a: Pm, fig,
      gy: `Tính cạnh thứ hai bằng tỉ số lượng giác, cạnh thứ ba bằng Pythagore.`, c: { k: "m070", gv, giv, op, ad, hy },
      lg: LG(`Từ tỉ số lượng giác và cạnh đã biết suy ra một cạnh nữa, cạnh còn lại dùng định lí Pythagore.`, [
        S(`${M(s1[0] + " = " + s1[2] + " = " + s1[1])} (cm).`, HT_TS, `${gv === "tan" ? `Cạnh đối = cạnh kề × tang` : gv === "sin" ? `Cạnh đối = cạnh huyền × sin` : `Cạnh kề = cạnh huyền × côsin`}.`, [`${M(s1[2] + " = " + s1[1])}.`]),
        S(`${M(s2[0] + " = " + s2[2] + " = " + s2[1])} (cm).`, `Định lí Pythagore.`, `Thay số.`, [`${M(s2[2].replace("\\sqrt{", "").replace("}", "") + " = " + s2[1] * s2[1])}.`, `Căn bậc hai: ${s2[1]}.`]),
        S(`Chu vi: ${M(op + " + " + ad + " + " + hy + " = " + Pm)} (cm).`, `Chu vi tam giác = tổng ba cạnh.`, `Cộng ba cạnh.`, [`${M(Pm)} cm.`])],
        `Chu vi bằng ${Pm} cm.`) };
  });
  // 071 đúng/sai: so sánh các tỉ số lượng giác
  add(7, B11, "So sánh các tỉ số lượng giác (đúng/sai)", SGK + "Bài 11 (Luyện tập)", r => {
    const PR = [["sin", "tan"], ["cos", "cot"], ["sin", "cos"], ["tan", "cot"], ["tan", "sin"], ["cot", "cos"]];
    const [f, g] = P(r, PR), a0 = GEN(r, () => { const v = R(r, 10, 80); return v !== 45 ? v : 0; }), same = (f === "sin" && g === "tan") || (f === "cos" && g === "cot") || (f === "tan" && g === "sin") || (f === "cot" && g === "cos");
    const b0 = same ? a0 : GEN(r, () => { const v = R(r, 10, 80); return v !== 45 && v !== a0 && v + a0 !== 90 ? v : 0; });
    const rel = P(r, ["<", ">"]), v1 = fv(f, a0), v2 = fv(g, b0), ok = rel === "<" ? v1 < v2 : v1 > v2;
    const fig = RT("A", "B", "C", 4 * cs(a0), 4 * sn(a0), { an: [["B", "A", "C", a0 + "°"]] });
    return { t: "tf", q: `Khẳng định: ${M("\\" + f + " " + DG(a0) + " " + rel + " \\" + g + " " + DG(b0))}.`, a: ok, fig,
      gy: same ? `So sánh trong cùng một tam giác vuông: cạnh huyền lớn hơn cạnh góc vuông.` : `Đưa về cùng loại tỉ số bằng góc phụ, hoặc bấm máy tính.`, c: { k: "m071", f, g, a0, b0, rel },
      lg: LG(same ? `Hai tỉ số cùng góc có cùng tử số (cạnh ${f === "sin" || f === "tan" ? "đối" : "kề"}), khác mẫu (cạnh huyền và cạnh góc vuông).` : `Đổi về cùng một loại tỉ số nhờ tính chất hai góc phụ nhau rồi so sánh góc.`, [
        same ? S(`${M("\\" + (f === "sin" || f === "tan" ? "sin" : "cos") + "\\alpha < \\" + (f === "sin" || f === "tan" ? "tan" : "cot") + "\\alpha")} với mọi góc nhọn.`, DEF_TS, `${f === "sin" || f === "tan" ? "sin = đối/huyền, tang = đối/kề" : "côsin = kề/huyền, côtang = kề/đối"}; cùng tử, mẫu ${f === "sin" || f === "tan" ? "huyền > kề" : "huyền > đối"}.`, [`Phân số cùng tử dương, mẫu lớn hơn thì nhỏ hơn.`, `Nên ${M("\\" + (f === "sin" || f === "tan" ? "sin" : "cos") + " " + DG(a0) + " < \\" + (f === "sin" || f === "tan" ? "tan" : "cot") + " " + DG(a0))}.`])
          : S(`${M("\\" + g + " " + DG(b0) + " = \\" + f + " " + DG(90 - b0))}.`, `Hai góc phụ nhau: ${M("\\cos\\beta = \\sin(90^\\circ-\\beta)")}, ${M("\\cot\\beta = \\tan(90^\\circ - \\beta)")}.`, `Đổi ${g} sang ${f}.`, [`${M("\\" + g + " " + DG(b0) + " = \\" + f + " " + DG(90 - b0))}.`, `Với góc nhọn, góc càng lớn thì sin, tang càng lớn; côsin, côtang càng nhỏ.`]),
        S(`${M("\\" + f + " " + DG(a0) + " \\approx " + C4(v1) + ";\\ \\ \\" + g + " " + DG(b0) + " \\approx " + C4(v2))}.`, `Kiểm tra bằng máy tính cầm tay.`, `Bấm máy hai giá trị.`, [`${M(C4(v1) + (v1 < v2 ? " < " : " > ") + C4(v2))}.`, `Khẳng định "${rel}" ${ok ? "đúng" : "sai"}.`])],
        `Khẳng định ${ok ? "ĐÚNG" : "SAI"}.`) };
  });
  // 072 tàu ngầm: độ sâu sau một thời gian
  add(7, B12, "Bài toán thực tế: tàu ngầm lặn theo thời gian", GK + "trường THCS Phú Diễn – Hà Nội (Bài 3)", r => {
    const [v0, al, t] = GEN(r, () => { const v0 = R(r, 6, 30), al = R(r, 5, 25), t = R(r, 2, 15); const d = v0 * t / 60 * 1000 * sn(al); return safe(d, 0) && d < 9999 ? [v0, al, t] : 0; });
    const s0 = v0 * t / 60 * 1000, d = s0 * sn(al);
    const fig = FG({ P: { A: [0, 0], H: [s0 * cs(al), 0], B: [s0 * cs(al), -d] }, poly: [["A", "H", "B"]], ra: [["H", "A", "B"]], seg: [["B", "H", 1]], an: [["A", "H", "B", al + "°", 28]], W: 270, H: 140, op: .2, xp: [[0, 0.12 * s0 * cs(al) * 0.3]],
      pre: T => { const L0 = T([-0.05 * s0, 0]), R0 = T([s0 * cs(al) * 1.08, 0]); return `<line x1="${f1(L0[0])}" y1="${f1(L0[1])}" x2="${f1(R0[0])}" y2="${f1(R0[1])}" stroke="#2e86c1" stroke-width="1.6"/>`; }, lp: { A: [-1, -1], H: [1, -1], B: [1, 1] } });
    return { t: "num", q: `Một tàu ngầm bắt đầu lặn từ mặt nước theo đường thẳng tạo với mặt nước góc ${M(DG(al))}, với vận tốc ${v0} km/h. Sau ${t} phút, tàu ở độ sâu bao nhiêu mét so với mặt nước (${LT(0)})?`, a: fx(d, 0), fig,
      gy: `Quãng đường lặn = vận tốc × thời gian (đổi phút ra giờ, km ra m); độ sâu = quãng đường × sin góc.`, c: { k: "m072", v0, al, t },
      lg: LG(`Tính quãng đường AB tàu đã đi, rồi độ sâu BH là cạnh đối của góc ${al}° trong tam giác ABH vuông tại H.`, [
        S(`${M("AB = " + v0 + "\\cdot\\dfrac{" + t + "}{60} = " + VN(+(v0 * t / 60).toFixed(4)) + "\\text{ km} = " + VN(+s0.toFixed(2)) + "\\text{ m}")}.`, `Quãng đường = vận tốc × thời gian; ${M("1\\text{ giờ} = 60\\text{ phút}")}, ${M("1\\text{ km} = 1000\\text{ m}")}.`, `Đổi ${t} phút ra giờ.`, [`${M(t + "\\text{ phút} = \\dfrac{" + t + "}{60}\\text{ giờ}")}.`, `${M("AB = " + v0 + "\\cdot\\dfrac{" + t + "}{60}")} km ${M("= " + VN(+s0.toFixed(2)))} m.`]),
        S(`${M("BH = AB\\sin " + DG(al) + " \\approx " + fx(d, 0))} (m).`, HT_TS, `BH đối góc A.`, [`${M("\\sin " + DG(al) + " \\approx " + C4(sn(al)))}.`, `${M(VN(+s0.toFixed(2)) + "\\cdot " + C4(sn(al)) + " \\approx " + VN(d.toFixed(2)))}; làm tròn ${fx(d, 0)}.`], `Lỗi hay gặp: không đổi phút sang giờ.`)],
        `Tàu ở độ sâu khoảng ${fx(d, 0)} m.`) };
  });
  // 073 kéo thả: sắp xếp chiều cao bốn cột theo bóng nắng
  add(7, B12, "So sánh chiều cao các vật qua bóng nắng", GK + "trường THCS Đa Phước – TP. Hồ Chí Minh (Tự luận)", r => {
    const tang = R(r, 0, 1), nm = ["P", "Q", "R", "S"];
    const data = GEN(r, () => { const a = nm.map(() => [R(r, 4, 30), R(r, 20, 70)]); const h = a.map(([d, g]) => d * tn(g)).sort((x, y) => x - y); for (let i = 1; i < 4; i++) if (h[i] - h[i - 1] < 0.5) return 0; return a; });
    const hs = data.map(([d, g]) => d * tn(g)), ord = [0, 1, 2, 3].sort((i, j) => tang ? hs[i] - hs[j] : hs[j] - hs[i]);
    const lab = i => `Cột ${nm[i]} (bóng ${data[i][0]} m, góc ${data[i][1]}°)`;
    const g0 = data[0][1], d0 = data[0][0];
    const fig = shadow(d0, d0 * tn(g0), g0 + "°", { lb: [["A", "C", d0 + " m"]] });
    return { t: "order", q: `Cùng một thời điểm ở bốn địa phương khác nhau, người ta đo bóng nắng và góc tạo bởi tia nắng với mặt đất của bốn cột: ${[0, 1, 2, 3].map(lab).join("; ")}. Kéo thả để sắp xếp các cột theo chiều cao ${tang ? "tăng dần" : "giảm dần"} (hình minh hoạ cột P).`, items: ord.map(lab), fig,
      gy: `Chiều cao = bóng × tan góc nắng.`, c: { k: "m073", data, tang },
      lg: LG(`Mỗi cột cùng bóng và tia nắng tạo thành tam giác vuông, chiều cao = bóng × tang góc.`, [
        S(`${M("h = d\\cdot\\tan\\alpha")}.`, HT_TS, `Chiều cao đối diện góc nắng, bóng kề góc nắng.`, [`Áp dụng cho từng cột.`]),
        S(`Tính bốn chiều cao.`, `Bấm máy tính.`, `Thay d và góc.`, [0, 1, 2, 3].map(i => `Cột ${nm[i]}: ${M(data[i][0] + "\\tan " + DG(data[i][1]) + " \\approx " + XR(hs[i], 2))} m.`)),
        S(`Sắp xếp: ${ord.map(i => nm[i]).join(tang ? " < " : " > ")}.`, `So sánh số thập phân.`, `Xếp theo giá trị vừa tính.`, [ord.map(i => XR(hs[i], 2)).map(M).join(tang ? " < " : " > ")], `Lỗi hay gặp: nghĩ bóng dài hơn thì cột cao hơn – còn phụ thuộc góc nắng.`)],
        `Thứ tự: ${ord.map(i => "cột " + nm[i]).join(", ")}.`) };
  });
  // 074 đường cao khi biết tỉ số hai cạnh góc vuông và cạnh huyền
  add(7, B12, "Tính đường cao khi biết tỉ số hai cạnh góc vuông", SGK + "Bài tập cuối chương IV", r => {
    const n = P(r, NA), [A, B, C] = n, t = P(r, TRIP.slice(0, 4)), sw = R(r, 0, 1), j = R(r, 1, 4);
    const p = sw ? t[1] : t[0], q = sw ? t[0] : t[1], rr = t[2], k = rr * j, BC = rr * k, AH = p * q * k / rr;
    const fig = ALT(A, B, C, BC, acs(p / rr), { lb: [[B, C, BC + " cm"]] });
    return { t: "num", q: `Cho tam giác ${n.join("")} vuông tại ${A} có ${M(A + B + " : " + A + C + " = " + p + " : " + q)} và ${M(B + C + " = " + BC)} cm. Tính độ dài đường cao ${A}H (cm).`, a: AH, fig,
      gy: `Đặt ${A}${B} = ${p}x, ${A}${C} = ${q}x, dùng Pythagore tìm x; rồi ${A}H = ${A}${B} · sin ${B}.`, c: { k: "m074", p, q, BC },
      lg: LG(`Từ tỉ số và cạnh huyền tính được hai cạnh góc vuông; ${A}H là cạnh đối của góc ${B} trong tam giác ${A}H${B}.`, [
        S(`${M(A + B + " = " + p + "x,\\ " + A + C + " = " + q + "x")}, ${M("(" + p + "x)^2 + (" + q + "x)^2 = " + BC + "^2")}, ${M("x = " + k)}.`, `Định lí Pythagore.`, `Đặt ẩn theo tỉ số.`, [`${M((p * p + q * q) + "x^2 = " + BC * BC)}.`, `${M("x^2 = " + k * k)}, ${M("x = " + k)} (x > 0).`, `${M(A + B + " = " + p * k + ",\\ " + A + C + " = " + q * k)}.`]),
        S(`${M("\\sin B = \\dfrac{" + A + C + "}{" + B + C + "} = " + FT(q * k, BC))}.`, DEF_TS, `${A}${C} đối góc ${B}.`, [`${M("\\sin B = \\dfrac{" + q * k + "}{" + BC + "} = " + FT(q, rr))}.`]),
        S(`${M(A + "H = " + A + B + "\\sin B = " + p * k + "\\cdot " + FT(q, rr) + " = " + AH)} (cm).`, HT_TS, `Trong tam giác ${A}H${B} vuông tại H, ${A}${B} là cạnh huyền.`, [`${M(p * k + "\\cdot " + q + " : " + rr + " = " + AH)}.`], `Kiểm tra lại: ${M(A + "H\\cdot " + B + C + " = " + AH * BC + " = " + A + B + "\\cdot " + A + C)}.`)],
        `${M(A + "H = " + AH)} cm.`) };
  });
  // 075 tìm góc khi biết cạnh góc vuông và hình chiếu
  add(7, B12, "Tìm góc khi biết cạnh góc vuông và hình chiếu của nó", SGK + "Bài 12 (Luyện tập)", r => {
    const n = P(r, NA), [A, B, C] = n;
    const [c0, bh] = GEN(r, () => { const c0 = R(r, 5, 30), bh = R(r, 2, c0 - 2); const g = acs(bh / c0); return safe(g, 0) && g > 15 && g < 75 ? [c0, bh] : 0; });
    const g = acs(bh / c0), A0 = fx(g, 0), a0 = c0 / cs(g);
    const fig = ALT(A, B, C, a0, g, { an: [[C, A, B, "?"]], lb: [[A, B, c0 + " cm"], [B, "H", bh + " cm"]] });
    return { t: "num", q: `Cho tam giác ${n.join("")} vuông tại ${A}, đường cao ${A}H. Biết ${M(A + B + " = " + c0)} cm, ${M(B + "H = " + bh)} cm. Tính số đo góc ${M(C)} (${LTD}).`, a: fx(90 - g, 0), fig,
      gy: `Tính góc ${B} trong tam giác ${A}H${B} (côsin), rồi góc ${C} = 90° − góc ${B}.`, c: { k: "m075", c0, bh },
      lg: LG(`Tam giác ${A}H${B} vuông tại H biết cạnh huyền ${A}${B} và cạnh kề ${B}H của góc ${B}.`, [
        S(`${M("\\cos B = \\dfrac{" + B + "H}{" + A + B + "} = \\dfrac{" + bh + "}{" + c0 + "}")}, ${M("\\widehat B \\approx " + VN(g.toFixed(2)) + "^\\circ")}.`, `${M("\\cos\\alpha = \\dfrac{\\text{kề}}{\\text{huyền}}")}.`, `SHIFT cos.`, [`${M("\\cos B \\approx " + C4(bh / c0))}.`, `${M("\\widehat B \\approx " + VN(g.toFixed(4)) + "^\\circ")}.`]),
        S(`${M("\\widehat C = 90^\\circ - \\widehat B \\approx " + DG(fx(90 - g, 0)))}.`, `Hai góc nhọn của tam giác vuông phụ nhau.`, `Tam giác ${n.join("")} vuông tại ${A}.`, [`${M("90 - " + VN(g.toFixed(4)) + " = " + VN((90 - g).toFixed(4)))}; làm tròn ${M(DG(fx(90 - g, 0)))}.`], `Cách khác: ${M("\\widehat{BAH} = \\widehat C")} và ${M("\\sin\\widehat{BAH} = \\dfrac{" + B + "H}{" + A + B + "}")}.`)],
        `${M("\\widehat C \\approx " + DG(fx(90 - g, 0)))}.`) };
  });
  // 076 tam giác vuông có góc 30°/60° với đường cao (trắc nghiệm, giá trị đúng)
  add(7, B12, "Tam giác vuông có góc 30° – 60° và đường cao", SGK + "Bài 12 (Ví dụ)", r => {
    const n = P(r, NA), [A, B, C] = n, g = P(r, [30, 60]), a0 = 4 * R(r, 1, 20), ask = P(r, ["BH", "CH", "AH"]);
    const VALS = g === 60 ? { BH: [a0, 1, 4], CH: [3 * a0, 1, 4], AH: [a0, 3, 4] } : { BH: [3 * a0, 1, 4], CH: [a0, 1, 4], AH: [a0, 3, 4] };
    const SG = { BH: B + "H", CH: C + "H", AH: A + "H" };
    const a = M(SQ(...VALS[ask])), d = D3(a, SH(r, [M(SQ(a0, 1, 4)), M(SQ(3 * a0, 1, 4)), M(SQ(a0, 3, 4)), M(SQ(a0, 1, 2)), M(SQ(a0, 3, 2)), M(SQ(a0, 3, 8))]));
    const fig = ALT(A, B, C, a0, g, { an: [[B, A, C, g + "°"]], lb: [[B, C, String(a0)]] });
    const AB = g === 60 ? [a0, 1, 2] : [a0, 3, 2];
    return { t: "mc", q: `Cho tam giác ${n.join("")} vuông tại ${A} có ${M(HAT(B) + " = " + DG(g))}, ${M(B + C + " = " + a0)} cm, đường cao ${A}H. Độ dài ${M(SG[ask])} bằng`, a: a + " cm", d: d.map(x => x + " cm"), fig,
      gy: `${A}${B} = ${B}${C} · cos ${g}°; rồi trong tam giác ${A}H${B}: ${B}H = ${A}${B} · cos ${g}°, ${A}H = ${A}${B} · sin ${g}°.`, c: { k: "m076", a0, g, ask, opts: [a, ...d] },
      lg: LG(`Dùng giá trị đặc biệt của góc ${g}° hai lần: trong tam giác ${n.join("")} rồi trong tam giác ${A}H${B}.`, [
        S(`${M(A + B + " = " + a0 + "\\cos " + DG(g) + " = " + SQ(...AB))}.`, HT_TS, `${A}${B} kề góc ${B}.`, [`${M("\\cos " + DG(g) + " = " + (g === 60 ? "\\dfrac12" : "\\dfrac{\\sqrt3}{2}"))}.`]),
        S(ask === "AH" ? `${M(A + "H = " + A + B + "\\sin " + DG(g) + " = " + SQ(a0, 3, 4))}.` : `${M(B + "H = " + A + B + "\\cos " + DG(g) + " = " + SQ(...(g === 60 ? [a0, 1, 4] : [3 * a0, 1, 4])))}.`, HT_TS, `Trong tam giác ${A}H${B} vuông tại H, cạnh huyền ${A}${B}.`, ask === "AH" ? [`${M(SQ(...AB) + "\\cdot " + (g === 60 ? "\\dfrac{\\sqrt3}{2}" : "\\dfrac12") + " = " + SQ(a0, 3, 4))}.`] : [`${M(SQ(...AB) + "\\cdot " + (g === 60 ? "\\dfrac12" : "\\dfrac{\\sqrt3}{2}") + " = " + SQ(...(g === 60 ? [a0, 1, 4] : [3 * a0, 1, 4])))}.`]),
        ...(ask === "CH" ? [S(`${M(C + "H = " + B + C + " - " + B + "H = " + SQ(...VALS.CH))}.`, `H nằm giữa ${B} và ${C}.`, `Lấy ${B}${C} trừ ${B}H.`, [`${M(a0 + " - " + SQ(...VALS.BH) + " = " + SQ(...VALS.CH))}.`])] : [])],
        `Chọn ${M(SQ(...VALS[ask]))} cm.`) };
  });
  // 077 bơi qua sông theo hướng xiên
  add(7, B12, "Bài toán thực tế: bơi qua sông theo hướng xiên", SGK + "Bài 12 (Vận dụng)", r => {
    const ask = P(r, ["lech", "boi"]);
    const [w, al] = GEN(r, () => { const w = R(r, 20, 150), al = R(r, 35, 80); const v = ask === "lech" ? w * ct(al) : w / sn(al); const k = v >= 100 ? 0 : 1; return ![45, 60].includes(al) && safe(v, k) && ok4(fx(v, k)) ? [w, al] : 0; });
    const v = ask === "lech" ? w * ct(al) : w / sn(al), kk = v >= 100 ? 0 : 1, x = w * ct(al);
    const fig = FG({ P: { A: [0, 0], H: [0, w], B: [x, w], Kx: [x * 0.9 + 0.5 * w, 0] }, hide: ["Kx"], poly: [["A", "H", "B"]], ra: [["H", "A", "B"]], an: [["A", "Kx", "B", al + "°", 18]], op: .2, xp: [[-0.3 * w, 0], [x + 0.3 * w, w]],
      pre: T => { const p = T([-0.3 * w, w]), q = T([x + 0.3 * w, 0]); return `<rect x="${f1(p[0])}" y="${f1(p[1])}" width="${f1(q[0] - p[0])}" height="${f1(q[1] - p[1])}" fill="#aed6f1" fill-opacity=".5"/>`; }, lb: [["A", "H", w + " m"]],
      ex: T => { const A = T([0, 0]), K = T([x * 0.9 + 0.5 * w, 0]); return `<line x1="${f1(A[0])}" y1="${f1(A[1])}" x2="${f1(K[0])}" y2="${f1(K[1])}" stroke="${NAVY}" stroke-width="1.2"/>`; } });
    return { t: "num", q: `Một con sông rộng ${w} m (hai bờ song song). Một người bơi từ điểm A ở bờ này theo đường thẳng tạo với bờ sông góc ${M(DG(al))} và sang tới điểm B ở bờ bên kia. Gọi H là điểm ở bờ bên kia đối diện A (AH vuông góc với hai bờ). ${ask === "lech" ? "Tính khoảng cách HB" : "Tính quãng đường AB người đó đã bơi"} (${LT(kk)}, đơn vị mét).`, a: fx(v, kk), fig,
      gy: `Góc giữa AB và AH bằng ${90 - al}°; hoặc góc ABH bằng ${al}° (so le trong).`, c: { k: "m077", w, al, ask },
      lg: LG(`Hai bờ song song nên ${M("\\widehat{ABH} = " + DG(al))} (so le trong với góc tạo bởi AB và bờ tại A); tam giác AHB vuông tại H có AH = ${w} m.`, [
        S(`${M("\\widehat{ABH} = " + DG(al))}.`, `Hai đường thẳng song song bị cắt bởi cát tuyến thì các góc so le trong bằng nhau.`, `Bờ tại A song song bờ chứa H, B; cát tuyến AB.`, [`Góc tạo bởi AB và bờ tại A bằng ${al}°.`, `${M("\\widehat{ABH} = " + DG(al))}.`]),
        S(ask === "lech" ? `${M("HB = \\dfrac{AH}{\\tan " + DG(al) + "} \\approx " + XR(v, kk))} (m).` : `${M("AB = \\dfrac{AH}{\\sin " + DG(al) + "} \\approx " + XR(v, kk))} (m).`, HT_TS, ask === "lech" ? `AH đối, HB kề góc B: ${M("AH = HB\\tan B")}.` : `AH đối góc B, AB là cạnh huyền: ${M("AH = AB\\sin B")}.`, [`${M("\\" + (ask === "lech" ? "tan" : "sin") + " " + DG(al) + " \\approx " + C4(ask === "lech" ? tn(al) : sn(al)))}.`, `${M(w + " : " + C4(ask === "lech" ? tn(al) : sn(al)) + " \\approx " + VN(v.toFixed(3)))}; làm tròn ${M(XR(v, kk))}.`])],
        `${ask === "lech" ? "HB" : "AB"} ≈ ${VT(fx(v, kk))} m.`) };
  });
  // 078 giá trị biểu thức dùng hằng đẳng thức và sin² + cos² = 1
  add(7, LTC, "Tính giá trị biểu thức nhờ sin² + cos² = 1", SGK + "Luyện tập chung chương IV", r => {
    const x = GEN(r, () => { const v = R(r, 10, 80); return v !== 45 ? v : 0; }), k0 = R(r, 2, 9), m0 = R(r, -9, 9), kind = P(r, ["pm", "s4"]);
    const g = DG(x);
    const ex = kind === "pm" ? `${k0}\\left[(\\sin ${g} + \\cos ${g})^2 + (\\sin ${g} - \\cos ${g})^2\\right] ${m0 < 0 ? "-" : "+"} ${Math.abs(m0)}` : `${k0}\\left(\\sin^4 ${g} - \\cos^4 ${g} + 2\\cos^2 ${g}\\right) ${m0 < 0 ? "-" : "+"} ${Math.abs(m0)}`;
    const A0 = kind === "pm" ? 2 * k0 + m0 : k0 + m0;
    const fig = RT("A", "B", "C", 4 * cs(x), 4 * sn(x), { an: [["B", "A", "C", x + "°"]] });
    return { t: "num", q: `Tính giá trị biểu thức ${M("E = " + ex)}.`, a: A0, fig,
      gy: kind === "pm" ? `Khai triển hai bình phương, các tích 2sin·cos triệt tiêu.` : `${M("\\sin^4 - \\cos^4 = (\\sin^2 - \\cos^2)(\\sin^2 + \\cos^2)")}.`, c: { k: "m078", x, k0, m0, kind },
      lg: LG(`Biến đổi biểu thức trong ngoặc về hằng số nhờ hằng đẳng thức và ${M("\\sin^2\\alpha + \\cos^2\\alpha = 1")}.`, kind === "pm" ? [
        S(`${M("(\\sin\\alpha + \\cos\\alpha)^2 + (\\sin\\alpha - \\cos\\alpha)^2 = 2(\\sin^2\\alpha + \\cos^2\\alpha)")}.`, `Hằng đẳng thức ${M("(a \\pm b)^2 = a^2 \\pm 2ab + b^2")}.`, `Khai triển rồi cộng, ${M("2\\sin\\alpha\\cos\\alpha")} và ${M("-2\\sin\\alpha\\cos\\alpha")} triệt tiêu.`, [`${M("(\\sin\\alpha+\\cos\\alpha)^2 = \\sin^2\\alpha + 2\\sin\\alpha\\cos\\alpha + \\cos^2\\alpha")}.`, `${M("(\\sin\\alpha-\\cos\\alpha)^2 = \\sin^2\\alpha - 2\\sin\\alpha\\cos\\alpha + \\cos^2\\alpha")}.`, `Cộng lại: ${M("2\\sin^2\\alpha + 2\\cos^2\\alpha")}.`]),
        S(`Ngoặc vuông bằng ${M("2\\cdot 1 = 2")}.`, PYT, `Thay ${M("\\alpha = " + g)}.`, [`${M("2(\\sin^2 " + g + " + \\cos^2 " + g + ") = 2")}.`]),
        S(`${M("E = " + k0 + "\\cdot 2 " + (m0 < 0 ? "- " : "+ ") + Math.abs(m0) + " = " + A0)}.`, `Thay vào biểu thức.`, `Tính.`, [`${M("E = " + A0)}.`])] : [
        S(`${M("\\sin^4\\alpha - \\cos^4\\alpha = \\sin^2\\alpha - \\cos^2\\alpha")}.`, `Hằng đẳng thức ${M("a^2 - b^2 = (a-b)(a+b)")} và ${M("\\sin^2\\alpha + \\cos^2\\alpha = 1")}.`, `Đặt ${M("a = \\sin^2\\alpha,\\ b = \\cos^2\\alpha")}.`, [`${M("\\sin^4\\alpha - \\cos^4\\alpha = (\\sin^2\\alpha - \\cos^2\\alpha)(\\sin^2\\alpha + \\cos^2\\alpha)")}.`, `${M("= \\sin^2\\alpha - \\cos^2\\alpha")}.`]),
        S(`Ngoặc ${M("= \\sin^2\\alpha - \\cos^2\\alpha + 2\\cos^2\\alpha = \\sin^2\\alpha + \\cos^2\\alpha = 1")}.`, PYT, `Cộng thêm ${M("2\\cos^2\\alpha")}.`, [`Ngoặc bằng 1 với ${M("\\alpha = " + g)}.`]),
        S(`${M("E = " + k0 + "\\cdot 1 " + (m0 < 0 ? "- " : "+ ") + Math.abs(m0) + " = " + A0)}.`, `Thay vào biểu thức.`, `Tính.`, [`${M("E = " + A0)}.`])],
        `${M("E = " + A0)}.`) };
  });
  // 079 kéo thả: chiều cao biển quảng cáo
  add(7, B12, "Bài toán thực tế: chiều cao biển quảng cáo trên toà nhà", SGK + "Bài 12 (Vận dụng)", r => {
    const [d, al, be] = GEN(r, () => { const d = R(r, 15, 80), al = R(r, 20, 55), be = al + R(r, 5, 15); const x1 = d * tn(al), x2 = d * tn(be); return be < 75 && safe(x1, 1) && safe(x2, 1) && safe(x2 - x1, 1) && ok4(fx(x2, 1)) && fx(x2 - x1, 1) !== fx(x1, 1) ? [d, al, be] : 0; });
    const x1 = d * tn(al), x2 = d * tn(be), hb = x2 - x1;
    const slots = [M(XR(x1, 1)), M(XR(x2, 1)), M(XR(hb, 1))];
    const extra = [...new Set([M(XR(d * sn(al), 1)), M(XR(d * sn(be), 1)), M(XR(d * (tn(be - al)), 1))])].filter(z => !slots.includes(z)).slice(0, 2);
    const fig = FG({ P: { A: [0, 0], M: [0, x1], N: [0, x2], C: [d, 0] }, poly: [["A", "C", "N"]], op: .15, seg: [["C", "M", 0, 1.4]], ra: [["A", "C", "N"]], gr: [-0.15 * d, d * 1.1, 0], an: [["C", "A", "M", al + "°", 22], ["C", "A", "N", be + "°", 46]], lb: [["A", "C", d + " m"]],
      pre: T => { const A = T([0, 0]), N = T([0, x2 * 1.05]), M0 = T([0, x1]), N0 = T([0, x2]); return `<rect x="${f1(A[0] - 14)}" y="${f1(N[1])}" width="14" height="${f1(A[1] - N[1])}" fill="#c9d3e0" stroke="${NAVY}" stroke-width="1"/><rect x="${f1(A[0] - 3)}" y="${f1(N0[1])}" width="6" height="${f1(M0[1] - N0[1])}" fill="#e74c3c"/>`; }, lp: { M: [-1, 0], N: [-1, 0] } });
    return { t: "fill", q: `Một biển quảng cáo MN gắn thẳng đứng trên tường toà nhà (M là mép dưới, N là mép trên). Từ điểm C trên mặt đất cách chân toà nhà A ${d} m, người ta nhìn M với góc nâng ${M(DG(al))} và nhìn N với góc nâng ${M(DG(be))}. Kéo thả (mỗi số ${LT(1).replace("làm tròn kết quả", "làm tròn")}, tính từ giá trị chính xác): ${M("AM \\approx")} [[1]] m; ${M("AN \\approx")} [[2]] m; chiều cao biển ${M("MN \\approx")} [[3]] m.`, slots, extra, fig,
      gy: `AM = AC · tan(góc nâng tới M); AN = AC · tan(góc nâng tới N); MN = AN − AM.`, c: { k: "m079", d, al, be },
      lg: LG(`Hai tam giác vuông ACM và ACN có chung cạnh kề AC = ${d} m.`, [
        S(`${M("AM = " + d + "\\tan " + DG(al) + " \\approx " + XR(x1, 1))} (m).`, HT_TS, `Tam giác ACM vuông tại A, AM đối góc C.`, [`${M("\\tan " + DG(al) + " \\approx " + C4(tn(al)))}; ${M(d + "\\cdot " + C4(tn(al)) + " \\approx " + VN(x1.toFixed(3)))}.`]),
        S(`${M("AN = " + d + "\\tan " + DG(be) + " \\approx " + XR(x2, 1))} (m).`, HT_TS, `Tam giác ACN vuông tại A.`, [`${M("\\tan " + DG(be) + " \\approx " + C4(tn(be)))}; ${M(d + "\\cdot " + C4(tn(be)) + " \\approx " + VN(x2.toFixed(3)))}.`]),
        S(`${M("MN = AN - AM = " + d + "(\\tan " + DG(be) + " - \\tan " + DG(al) + ") \\approx " + XR(hb, 1))} (m).`, `M nằm giữa A và N.`, `Trừ hai giá trị chính xác rồi mới làm tròn.`, [`${M(VN(x2.toFixed(3)) + " - " + VN(x1.toFixed(3)) + " = " + VN(hb.toFixed(3)))}; làm tròn ${M(XR(hb, 1))}.`], `Lỗi hay gặp: lấy ${M("\\tan(" + DG(be) + " - " + DG(al) + ")")} – sai, tang của hiệu không bằng hiệu các tang.`)],
        `Ô 1: ${M(XR(x1, 1))}; ô 2: ${M(XR(x2, 1))}; ô 3: ${M(XR(hb, 1))}.`) };
  });
  // 080 cạnh huyền khi biết đường cao và tang góc
  add(7, B12, "Tính cạnh huyền khi biết đường cao và tang của góc nhọn", SGK + "Bài tập cuối chương IV", r => {
    const n = P(r, NA), [A, B, C] = n;
    const [p, q, j] = GEN(r, () => { const p = R(r, 1, 6), q = R(r, 1, 6); if (p === q || gcd(p, q) !== 1) return 0; const j = R(r, 1, 6); const BC = p * q * j * (p * p + q * q) / (p * q); return BC <= 9999 && ok4(String(BC)) ? [p, q, j] : 0; });
    const h = p * q * j, BH = h * q / p, CH = h * p / q, BC = BH + CH, Bd = atn(p / q);
    const fig = ALT(A, B, C, BC, Bd, { lb: [[A, "H", h + " cm"]], an: [[B, A, C, ""]] });
    return { t: "num", q: `Cho tam giác ${n.join("")} vuông tại ${A}, đường cao ${M(A + "H = " + h)} cm và ${M("\\tan B = " + FT(p, q))}. Tính độ dài cạnh huyền ${M(B + C)} (cm).`, a: BC, fig,
      gy: `${B}H = ${A}H · cot B; ${C}H = ${A}H · tan B (vì góc H${A}${C} = góc ${B}).`, c: { k: "m080", p, q, h },
      lg: LG(`${B}${C} = ${B}H + H${C}; tính mỗi đoạn trong một tam giác vuông tại H.`, [
        S(`${M(B + "H = \\dfrac{" + A + "H}{\\tan B} = " + h + " : " + FT(p, q) + " = " + VN(BH))} (cm).`, HT_TS, `Tam giác ${A}H${B} vuông tại H: ${A}H đối, ${B}H kề góc ${B}.`, [`${M(A + "H = " + B + "H\\cdot\\tan B")}.`, `${M(B + "H = " + h + "\\cdot " + FT(q, p) + " = " + VN(BH))}.`]),
        S(`${M(C + "H = " + A + "H\\cdot\\tan\\widehat{H" + A + C + "} = " + h + "\\cdot " + FT(p, q) + " = " + VN(CH))} (cm).`, `${M(HAT("H" + A + C) + " = " + HAT(B))} (cùng phụ với góc ${C}); ${HT_TS}`, `Tam giác ${A}H${C} vuông tại H: ${C}H đối, ${A}H kề góc H${A}${C}.`, [`${M(C + "H = " + h + "\\cdot " + FT(p, q) + " = " + VN(CH))}.`]),
        S(`${M(B + C + " = " + VN(BH) + " + " + VN(CH) + " = " + BC)} (cm).`, `H nằm giữa ${B} và ${C}.`, `Cộng hai đoạn.`, [`${M(B + C + " = " + BC)}.`], `Nhận xét: ${M(B + C + " = " + A + "H\\,(\\cot B + \\tan B)")}.`)],
        `${M(B + C + " = " + BC)} cm.`) };
  });
  /* ======================= CẢNH GIỚI 8 – VẬN DỤNG ======================= */
  // 081 chiều cao tháp từ hai góc nâng tại hai vị trí
  add(8, B12, "Bài toán thực tế: hai góc nâng tại hai vị trí", GK + "trường THCS Hoài Nhơn Bắc – Gia Lai (Tự luận)", r => {
    const vat = P(r, ["tháp truyền hình", "ngọn núi", "toà nhà", "cột ăng-ten"]);
    const [d, al, be] = GEN(r, () => { const d = R(r, 10, 120), al = R(r, 15, 50), be = al + R(r, 8, 25); if (be > 75) return 0; const h = d / (ct(al) - ct(be)); const k = h >= 100 ? 0 : 1; return safe(h, k) && ok4(fx(h, k)) ? [d, al, be] : 0; });
    const h = d / (ct(al) - ct(be)), kk = h >= 100 ? 0 : 1, xb = h * ct(be), xa = h * ct(al);
    const fig = FG({ P: { H: [0, 0], C: [0, h], B: [xb, 0], A: [xa, 0] }, poly: [["H", "A", "C"]], op: .15, seg: [["B", "C", 0, 1.5]], ra: [["H", "A", "C"]], gr: [-0.08 * xa, xa * 1.08, 0], an: [["A", "H", "C", al + "°", 24], ["B", "H", "C", be + "°", 16]], lb: [["B", "A", d + " m"]],
      pre: T => { const A = T([0, 0]), B = T([0, h]); return `<rect x="${f1(A[0] - 7)}" y="${f1(B[1])}" width="7" height="${f1(A[1] - B[1])}" fill="#c9d3e0" stroke="${NAVY}" stroke-width="1"/>`; }, lp: { H: [-1, 1] } });
    return { t: "num", q: `Để đo chiều cao CH của một ${vat}, người ta đứng tại điểm A nhìn đỉnh C với góc nâng ${M(DG(al))}; tiến lại gần thêm ${d} m đến điểm B (A, B, H thẳng hàng) thì nhìn đỉnh C với góc nâng ${M(DG(be))} (như hình). Tính chiều cao CH (bỏ qua chiều cao người đo, ${LT(kk)}, đơn vị mét).`, a: fx(h, kk), fig,
      gy: `Đặt CH = h: AH = h·cot ${al}°, BH = h·cot ${be}°, AH − BH = ${d}.`, c: { k: "m081", d, al, be },
      lg: LG(`Biểu diễn AH và BH theo h nhờ hai tam giác vuông CHA, CHB; hiệu của chúng bằng AB = ${d} m, giải phương trình bậc nhất ẩn h.`, [
        S(`${M("AH = h\\cot " + DG(al) + ",\\ BH = h\\cot " + DG(be))}.`, HT_TS, `Trong tam giác CHA vuông tại H: AH kề góc A, CH đối góc A nên ${M("AH = CH\\cot A")}; tương tự với tam giác CHB.`, [`${M("\\cot " + DG(al) + " = \\dfrac{1}{\\tan " + DG(al) + "} \\approx " + C4(ct(al)))}.`, `${M("\\cot " + DG(be) + " \\approx " + C4(ct(be)))}.`]),
        S(`${M("h(\\cot " + DG(al) + " - \\cot " + DG(be) + ") = " + d)}.`, `B nằm giữa A và H nên AB = AH − BH.`, `Thay hai biểu thức vào.`, [`${M("h\\cot " + DG(al) + " - h\\cot " + DG(be) + " = " + d)}.`, `Đặt h làm thừa số chung.`]),
        S(`${M("h = \\dfrac{" + d + "}{\\cot " + DG(al) + " - \\cot " + DG(be) + "} \\approx " + XR(h, kk))} (m).`, `Giải phương trình bậc nhất ${M("ah = b")}: ${M("h = \\dfrac ba")}.`, `Tính mẫu rồi chia.`, [`Mẫu ${M("\\approx " + C4(ct(al)) + " - " + C4(ct(be)) + " = " + C4(ct(al) - ct(be)))}.`, `${M("h \\approx " + d + " : " + C4(ct(al) - ct(be)) + " \\approx " + VN(h.toFixed(3)))}; làm tròn ${M(XR(h, kk))}.`], `Lỗi hay gặp: làm tròn côtang quá sớm (2 chữ số) dễ lệch kết quả.`)],
        `${M("CH \\approx " + XR(h, kk))} m.`) };
  });
  // 082 hải đăng nhìn hai thuyền cùng phía
  add(8, B12, "Bài toán thực tế: khoảng cách giữa hai con thuyền", GK + "trường THCS Lê Quý Đôn – Bắc Ninh (Tự luận 2)", r => {
    const [h, al, be] = GEN(r, () => { const h = R(r, 20, 150), al = R(r, 10, 40), be = al + R(r, 6, 25); if (be > 70) return 0; const v = h * (ct(al) - ct(be)); return safe(v, 0) && v < 9999 ? [h, al, be] : 0; });
    const v = h * (ct(al) - ct(be)), xa = h * ct(al), xb = h * ct(be);
    const fig = FG({ P: { H: [0, 0], C: [0, h], B: [xb, 0], A: [xa, 0], K: [xa * 0.6, h] }, hide: ["K"], poly: [["H", "A", "C"]], op: .15, seg: [["B", "C", 0, 1.5], ["C", "K", 1]], ra: [["H", "A", "C"]], an: [["C", "K", "A", al + "°", 40], ["C", "K", "B", be + "°", 22]], lb: [["H", "C", h + " m"]], xp: [[-0.06 * xa, 0], [xa * 1.06, 0]],
      pre: T => { const p = T([-0.06 * xa, 0]), q = T([xa * 1.06, 0]); return `<line x1="${f1(p[0])}" y1="${f1(p[1])}" x2="${f1(q[0])}" y2="${f1(q[1])}" stroke="#2e86c1" stroke-width="1.6"/>`; }, lp: { H: [-1, 1] } });
    return { t: "num", q: `Từ đỉnh C của một ngọn hải đăng cao ${h} m so với mực nước biển, người ta nhìn hai con thuyền A và B (nằm cùng một phía, thẳng hàng với chân H của hải đăng) với các góc hạ lần lượt là ${M(DG(al))} và ${M(DG(be))}. Tính khoảng cách giữa hai con thuyền (${LT(0)}, đơn vị mét).`, a: fx(v, 0), fig,
      gy: `Góc hạ tới thuyền bằng góc tạo bởi tia nhìn và mặt nước (so le trong). AB = HA − HB.`, c: { k: "m082", h, al, be },
      lg: LG(`Góc hạ ${al}° (thuyền xa A) và ${be}° (thuyền gần B) bằng các góc CAH, CBH; tính HA, HB trong hai tam giác vuông tại H rồi trừ.`, [
        S(`${M("\\widehat{CAH} = " + DG(al) + ",\\ \\widehat{CBH} = " + DG(be))}.`, `Hai góc so le trong (tia nằm ngang qua C song song mặt nước).`, `Góc hạ càng nhỏ thì thuyền càng xa.`, [`A là thuyền xa (góc hạ ${al}°), B là thuyền gần (góc hạ ${be}°).`]),
        S(`${M("HA = " + h + "\\cot " + DG(al) + " \\approx " + VN(xa.toFixed(2)) + ";\\ HB = " + h + "\\cot " + DG(be) + " \\approx " + VN(xb.toFixed(2)))}.`, HT_TS, `CH đối, HA (HB) kề góc A (B).`, [`${M("\\cot " + DG(al) + " \\approx " + C4(ct(al)))}, ${M("\\cot " + DG(be) + " \\approx " + C4(ct(be)))}.`]),
        S(`${M("AB = HA - HB \\approx " + fx(v, 0))} (m).`, `B nằm giữa H và A.`, `Trừ hai đoạn.`, [`${M(VN(xa.toFixed(2)) + " - " + VN(xb.toFixed(2)) + " = " + VN(v.toFixed(2)))}; làm tròn ${fx(v, 0)}.`])],
        `Hai thuyền cách nhau khoảng ${fx(v, 0)} m.`) };
  });
  // 083 hai toà nhà
  add(8, B12, "Bài toán thực tế: chiều cao toà nhà đối diện", GK + "trường THCS Lâm Sơn – Lâm Đồng (Phần trả lời ngắn)", r => {
    const [h1, al, be] = GEN(r, () => { const h1 = R(r, 8, 40), al = R(r, 15, 60), be = R(r, 15, 60); const d = h1 * ct(be), H2 = h1 + d * tn(al); const k = H2 >= 100 ? 0 : 1; return al !== be && safe(H2, k) && ok4(fx(H2, k)) ? [h1, al, be] : 0; });
    const d = h1 * ct(be), H2 = h1 + d * tn(al), kk = H2 >= 100 ? 0 : 1;
    const fig = FG({ P: { A: [0, h1], D: [0, 0], C: [d, 0], B: [d, H2], K: [d, h1] }, poly: [["A", "K", "B"], ["A", "K", "C"]], op: .18, ra: [["K", "A", "B"]], gr: [-0.2 * d, d * 1.2, 0], an: [["A", "K", "B", al + "°", 22], ["A", "K", "C", be + "°", 34]], lb: [["D", "A", h1 + " m"]],
      pre: T => { const p = T([-0.18 * d, h1]), q = T([0, 0]), u = T([d, H2]), w = T([d + 0.18 * d, 0]); return `<rect x="${f1(p[0])}" y="${f1(p[1])}" width="${f1(q[0] - p[0])}" height="${f1(q[1] - p[1])}" fill="#c9d3e0" stroke="${NAVY}" stroke-width="1"/><rect x="${f1(u[0])}" y="${f1(u[1])}" width="${f1(w[0] - u[0])}" height="${f1(w[1] - u[1])}" fill="#c9d3e0" stroke="${NAVY}" stroke-width="1"/>`; }, lp: { D: [-1, 1], A: [-1, -0.5] } });
    return { t: "num", q: `Hai toà nhà đứng đối diện nhau trên mặt đất phẳng. Từ nóc A của toà nhà thấp cao ${h1} m, một người nhìn thấy nóc B của toà nhà cao với góc nâng ${M(DG(al))} và nhìn chân C của toà nhà cao với góc hạ ${M(DG(be))} (như hình). Tính chiều cao toà nhà BC (${LT(kk)}, đơn vị mét).`, a: fx(H2, kk), fig,
      gy: `Khoảng cách hai toà nhà AK = ${h1}·cot ${be}°; phần BK = AK·tan ${al}°; BC = BK + KC.`, c: { k: "m083", h1, al, be },
      lg: LG(`Kẻ AK vuông góc với BC (K trên BC): KC = ${h1} m. Tam giác AKC cho khoảng cách AK, tam giác AKB cho BK.`, [
        S(`${M("AK = \\dfrac{KC}{\\tan " + DG(be) + "} \\approx " + VN(d.toFixed(3)))} (m).`, HT_TS + ` Góc hạ bằng góc KAC.`, `Tam giác AKC vuông tại K: KC đối, AK kề góc KAC.`, [`${M("KC = AD = " + h1)} (ADCK là hình chữ nhật).`, `${M(h1 + " : \\tan " + DG(be) + " \\approx " + h1 + " : " + C4(tn(be)) + " \\approx " + VN(d.toFixed(3)))}.`]),
        S(`${M("BK = AK\\tan " + DG(al) + " \\approx " + VN((d * tn(al)).toFixed(3)))} (m).`, HT_TS, `Tam giác AKB vuông tại K: BK đối góc KAB.`, [`${M("\\tan " + DG(al) + " \\approx " + C4(tn(al)))}.`]),
        S(`${M("BC = BK + KC \\approx " + XR(H2, kk))} (m).`, `K nằm giữa B và C.`, `Cộng.`, [`${M(VN((d * tn(al)).toFixed(3)) + " + " + h1 + " = " + VN(H2.toFixed(3)))}; làm tròn ${M(XR(H2, kk))}.`], `Gộp lại: ${M("BC = h_1\\left(1 + \\dfrac{\\tan " + DG(al) + "}{\\tan " + DG(be) + "}\\right)")}.`)],
        `Toà nhà cao khoảng ${VT(fx(H2, kk))} m.`) };
  });
  // 084 cây gãy: tìm vị trí gãy (trắc nghiệm)
  add(8, B12, "Bài toán thực tế: tìm vị trí cây bị gãy", GK + "Trung tâm GDTX tỉnh Cà Mau (Tự luận)", r => {
    const [H0, al] = GEN(r, () => { const H0 = R(r, 6, 25), al = R(r, 25, 65); const x = H0 * sn(al) / (1 + sn(al)); const vs = [x, H0 * sn(al) / 2, H0 / (1 + sn(al)), H0 * (1 - sn(al))]; return al !== 30 && safe(x, 1) && new Set(vs.map(z => fx(z, 1))).size === 4 ? [H0, al] : 0; });
    const x = H0 * sn(al) / (1 + sn(al)), o = z => M(XR(z, 1)) + " m";
    const fig = tree(x / tn(al), x, al + "°");
    return { t: "mc", q: `Một cây thẳng đứng cao ${H0} m bị gió làm gãy ngang thân, phần ngọn đổ xuống chạm đất và tạo với mặt đất góc ${M(DG(al))}, phần thân còn lại vẫn thẳng đứng (như hình). Chỗ gãy cách gốc cây khoảng (${LT(1)})`, a: o(x), d: [o(H0 * sn(al) / 2), o(H0 / (1 + sn(al))), o(H0 * (1 - sn(al)))], fig,
      gy: `Đặt AB = x (chỗ gãy): BC = ${H0} − x và AB = BC·sin C.`, c: { k: "m084", H0, al, opts: [o(x), o(H0 * sn(al) / 2), o(H0 / (1 + sn(al))), o(H0 * (1 - sn(al)))] },
      lg: LG(`Gọi AB = x là phần thân còn lại, phần ngọn BC = ${H0} − x; trong tam giác ABC vuông tại A, AB đối góc C và BC là cạnh huyền.`, [
        S(`${M("x = (" + H0 + " - x)\\sin " + DG(al))}.`, HT_TS, `AB đối diện góc C, BC là cạnh huyền.`, [`${M("AB = BC\\cdot\\sin C")}.`, `Thay AB = x, BC = ${H0} − x.`]),
        S(`${M("x(1 + \\sin " + DG(al) + ") = " + H0 + "\\sin " + DG(al))}.`, `Chuyển vế, đặt thừa số chung.`, `Phá ngoặc rồi gom các hạng tử chứa x.`, [`${M("x = " + H0 + "\\sin " + DG(al) + " - x\\sin " + DG(al))}.`, `${M("x + x\\sin " + DG(al) + " = " + H0 + "\\sin " + DG(al))}.`]),
        S(`${M("x = \\dfrac{" + H0 + "\\sin " + DG(al) + "}{1 + \\sin " + DG(al) + "} \\approx " + XR(x, 1))} (m).`, `Giải phương trình bậc nhất.`, `${M("\\sin " + DG(al) + " \\approx " + C4(sn(al)))}.`, [`${M("\\dfrac{" + VN((H0 * sn(al)).toFixed(4)) + "}{" + VN((1 + sn(al)).toFixed(4)) + "} \\approx " + VN(x.toFixed(3)))}; làm tròn ${M(XR(x, 1))}.`], `Kiểm tra lại: phần ngọn ${M("\\approx " + XR(H0 - x, 2))} m, nhân ${M("\\sin " + DG(al))} được ${M("\\approx " + XR((H0 - x) * sn(al), 2))} m bằng x.`)],
        `Chọn ${M(XR(x, 1))} m.`) };
  });
  // 085 thang bị trượt chân
  add(8, B12, "Bài toán thực tế: thang bị trượt", GK + "trường THCS Hoài Nhơn Bắc – Gia Lai (Phần III)", r => {
    const [L, al, dd] = GEN(r, () => { const L = R(r, 30, 70) / 10, al = R(r, 60, 80), dd = R(r, 2, 8) / 10; const x0 = L * cs(al) + dd; if (x0 >= L * 0.95) return 0; const drop = (L * sn(al) - Math.sqrt(L * L - x0 * x0)) * 100; return safe(drop, 0) && drop >= 2 ? [L, al, dd] : 0; });
    const y0 = L * sn(al), x0 = L * cs(al), x1 = x0 + dd, y1 = Math.sqrt(L * L - x1 * x1), drop = (y0 - y1) * 100;
    const fig = FG({ P: { A: [0, 0], B: [x0, 0], C: [0, y0], D: [x1, 0], E: [0, y1] }, poly: [["A", "D", "E"]], op: .15, ra: [["A", "D", "E"]], gr: [-0.3 * x1, x1 * 1.3, 0], xp: [[0, y0 * 1.08]],
      pre: T => pole(T, [0, 0], [0, y0 * 1.08], 6, "#9aa7b8"), ex: T => pole(T, [x0, 0], [0, y0], 3, "#c8a27a") + pole(T, [x1, 0], [0, y1], 3.5), an: [["B", "A", "C", al + "°", 14]], lp: { A: [-1, 1], C: [-1, 0], E: [-1, 0], B: [0, 1], D: [1, 1] } });
    return { t: "num", q: `Một chiếc thang dài ${VT(L)} m dựa vào tường thẳng đứng, ban đầu tạo với mặt đất góc ${M(DG(al))} (vị trí BC). Chân thang bị trượt ra xa tường thêm ${VT(dd)} m (vị trí DE, như hình). Hỏi đầu thang tụt xuống bao nhiêu xentimét (${LT(0)})?`, a: fx(drop, 0), fig,
      gy: `Tính AC = L·sin ${al}°, AB = L·cos ${al}°; AD = AB + ${VT(dd)}; AE = √(L² − AD²); độ tụt = AC − AE.`, c: { k: "m085", L, al, dd },
      lg: LG(`Chiều dài thang không đổi (cạnh huyền ${VT(L)} m). Tính độ cao đầu thang trước (tam giác ABC) và sau khi trượt (tam giác ADE).`, [
        S(`${M("AC = " + VN(L) + "\\sin " + DG(al) + " \\approx " + C4(y0) + ",\\ AB = " + VN(L) + "\\cos " + DG(al) + " \\approx " + C4(x0))} (m).`, HT_TS, `Tam giác ABC vuông tại A, BC = ${VT(L)} m.`, [`${M("\\sin " + DG(al) + " \\approx " + C4(sn(al)) + ",\\ \\cos " + DG(al) + " \\approx " + C4(cs(al)))}.`]),
        S(`${M("AD = AB + " + VN(dd) + " \\approx " + C4(x1) + ",\\ AE = \\sqrt{" + VN(L) + "^2 - AD^2} \\approx " + C4(y1))} (m).`, `Định lí Pythagore trong tam giác ADE vuông tại A (DE = ${VT(L)} m).`, `Thay số.`, [`${M("AE^2 = " + VN(+(L * L).toFixed(2)) + " - " + C4(x1) + "^2 \\approx " + C4(y1 * y1))}.`, `${M("AE \\approx " + C4(y1))}.`]),
        S(`${M("CE = AC - AE \\approx " + C4(y0 - y1) + "\\text{ m} \\approx " + fx(drop, 0) + "\\text{ cm}")}.`, `Đổi ${M("1\\text{ m} = 100\\text{ cm}")}.`, `Trừ rồi đổi đơn vị.`, [`${M(C4(y0) + " - " + C4(y1) + " = " + C4(y0 - y1))} m.`, `${M("\\approx " + VN(drop.toFixed(2)))} cm, làm tròn ${fx(drop, 0)} cm.`], `Nhận xét: chân trượt ${VT(dd)} m nhưng đầu thang tụt ít hơn nhiều – không phải tụt bằng đúng ${VT(dd)} m.`)],
        `Đầu thang tụt xuống khoảng ${fx(drop, 0)} cm.`) };
  });
  // 086 lên dốc, xuống dốc (trắc nghiệm)
  add(8, B12, "Bài toán thực tế: quãng đường lên dốc và xuống dốc", GK + "trường THCS Đa Phước – TP. Hồ Chí Minh (Tự luận)", r => {
    const [h, al, be] = GEN(r, () => { const h = R(r, 10, 80), al = R(r, 4, 20), be = R(r, 4, 20); const vs = [h / sn(al) + h / sn(be), h * (ct(al) + ct(be)), h / cs(al) + h / cs(be), 2 * h / sn(Math.min(al, be))]; return al !== be && safe(vs[0], 0) && vs[0] < 9999 && new Set(vs.map(z => fx(z, 0))).size === 4 ? [h, al, be] : 0; });
    const v = h / sn(al) + h / sn(be), xa = h * ct(al), xb = h * ct(be), o = z => M(fx(z, 0)) + " m";
    const fig = FG({ P: { A: [0, 0], C: [xa, h], B: [xa + xb, 0], H: [xa, 0] }, poly: [["A", "B", "C"]], seg: [["C", "H", 1]], ra: [["H", "B", "C"]], gr: [-0.03 * (xa + xb), (xa + xb) * 1.03, 0], an: [["A", "H", "C", al + "°", 30], ["B", "C", "H", be + "°", 30]], lb: [["C", "H", h + " m", 1]], W: 280, H: 120, op: .25 });
    return { t: "mc", q: `Một con dốc có mặt cắt là tam giác ABC: đỉnh dốc C cao ${h} m so với mặt đất, mặt dốc lên AC nghiêng góc ${M(DG(al))} và mặt dốc xuống CB nghiêng góc ${M(DG(be))} so với phương nằm ngang. Một bạn đi xe đạp từ A lên C rồi xuống B. Tổng quãng đường bạn đi được (${LT(0)}) là`, a: o(v), d: [o(h * (ct(al) + ct(be))), o(h / cs(al) + h / cs(be)), o(2 * h / sn(Math.min(al, be)))], fig,
      gy: `AC = CH : sin A; CB = CH : sin B.`, c: { k: "m086", h, al, be, opts: [o(v), o(h * (ct(al) + ct(be))), o(h / cs(al) + h / cs(be)), o(2 * h / sn(Math.min(al, be)))] },
      lg: LG(`Kẻ đường cao CH: hai tam giác vuông CHA, CHB có chung cạnh CH = ${h} m; mỗi mặt dốc là cạnh huyền.`, [
        S(`${M("AC = \\dfrac{" + h + "}{\\sin " + DG(al) + "} \\approx " + VN((h / sn(al)).toFixed(2)))} (m).`, HT_TS + ` Từ ${M("CH = AC\\sin A")} có ${M("AC = CH : \\sin A")}.`, `CH đối góc A.`, [`${M("\\sin " + DG(al) + " \\approx " + C4(sn(al)))}.`]),
        S(`${M("CB = \\dfrac{" + h + "}{\\sin " + DG(be) + "} \\approx " + VN((h / sn(be)).toFixed(2)))} (m).`, HT_TS, `CH đối góc B.`, [`${M("\\sin " + DG(be) + " \\approx " + C4(sn(be)))}.`]),
        S(`${M("AC + CB \\approx " + fx(v, 0))} (m).`, `Cộng hai quãng đường.`, `Cộng giá trị chưa làm tròn.`, [`${M(VN((h / sn(al)).toFixed(2)) + " + " + VN((h / sn(be)).toFixed(2)) + " \\approx " + VN(v.toFixed(2)))}; làm tròn ${fx(v, 0)}.`], `Lỗi hay gặp: tính AH + HB (khoảng cách nằm ngang) thay vì độ dài mặt dốc.`)],
        `Chọn ${fx(v, 0)} m.`) };
  });
  // 087 đường cao tam giác biết một cạnh và hai góc kề (trắc nghiệm)
  add(8, B12, "Tính đường cao tam giác biết một cạnh và hai góc kề", GK + "trường THCS Tân Bình – Hải Phòng (Phần II, Câu 4)", r => {
    const n = P(r, NA), [A, B, C] = n;
    const [a0, Bd, Cd] = GEN(r, () => { const a0 = R(r, 6, 40), Bd = R(r, 25, 75), Cd = R(r, 25, 75); if (Bd + Cd >= 150 || Bd === Cd) return 0; const h = a0 / (ct(Bd) + ct(Cd)); const vs = [h, a0 / (tn(Bd) + tn(Cd)), a0 * sn(Bd) * sn(Cd), a0 / 2 * tn(Math.min(Bd, Cd))]; return safe(h, 1) && new Set(vs.map(z => fx(z, 1))).size === 4 ? [a0, Bd, Cd] : 0; });
    const h = a0 / (ct(Bd) + ct(Cd)), o = z => M(XR(z, 1)) + " cm", hx = h * ct(Bd);
    const fig = FG({ P: { [B]: [0, 0], [C]: [a0, 0], [A]: [hx, h], H: [hx, 0] }, poly: [[A, B, C]], seg: [[A, "H", 1]], ra: [["H", C, A]], an: [[B, C, A, Bd + "°"], [C, A, B, Cd + "°"]], lb: [[B, C, a0 + " cm"]] });
    return { t: "mc", q: `Cho tam giác ${n.join("")} có ${M(B + C + " = " + a0)} cm, ${M(HAT(B) + " = " + DG(Bd))}, ${M(HAT(C) + " = " + DG(Cd))}. Độ dài đường cao ${A}H (${LT(1)}) là`, a: o(h), d: [o(a0 / (tn(Bd) + tn(Cd))), o(a0 * sn(Bd) * sn(Cd)), o(a0 / 2 * tn(Math.min(Bd, Cd)))], fig,
      gy: `Đặt ${A}H = h: ${B}H = h·cot ${B}, ${C}H = h·cot ${C}, ${B}H + ${C}H = ${a0}.`, c: { k: "m087", a0, Bd, Cd, opts: [o(h), o(a0 / (tn(Bd) + tn(Cd))), o(a0 * sn(Bd) * sn(Cd)), o(a0 / 2 * tn(Math.min(Bd, Cd)))] },
      lg: LG(`Hai góc ${B}, ${C} đều nhọn nên H nằm giữa ${B} và ${C}; biểu diễn ${B}H, ${C}H theo h rồi lập phương trình.`, [
        S(`${M(B + "H = h\\cot " + DG(Bd) + ",\\ " + C + "H = h\\cot " + DG(Cd))}.`, HT_TS, `Tam giác ${A}H${B}, ${A}H${C} vuông tại H; ${A}H đối, ${B}H (${C}H) kề.`, [`${M("\\cot " + DG(Bd) + " \\approx " + C4(ct(Bd)) + ",\\ \\cot " + DG(Cd) + " \\approx " + C4(ct(Cd)))}.`]),
        S(`${M("h(\\cot " + DG(Bd) + " + \\cot " + DG(Cd) + ") = " + a0)}.`, `H nằm giữa ${B} và ${C}: ${B}H + H${C} = ${B}${C}.`, `Cộng hai biểu thức.`, [`${M("h \\approx " + a0 + " : " + C4(ct(Bd) + ct(Cd)) + " \\approx " + VN(h.toFixed(3)))}.`, `Làm tròn ${M(XR(h, 1))}.`])],
        `Chọn ${M(XR(h, 1))} cm.`) };
  });
  // 088 tìm góc khi biết hai hình chiếu trên cạnh huyền
  add(8, B12, "Tìm góc khi biết hai đoạn do đường cao chia cạnh huyền", SGK + "Bài tập cuối chương IV", r => {
    const n = P(r, NA), [A, B, C] = n;
    const [m0, n0] = GEN(r, () => { const m0 = R(r, 2, 30), n0 = R(r, 2, 30); if (m0 === n0) return 0; const g = atn(Math.sqrt(n0 / m0)); return safe(g, 0) ? [m0, n0] : 0; });
    const h = Math.sqrt(m0 * n0), g = atn(h / m0);
    const fig = ALT(A, B, C, m0 + n0, g, { an: [[B, A, C, "?"]], lb: [[B, "H", m0 + " cm"], ["H", C, n0 + " cm"]] });
    return { t: "num", q: `Cho tam giác ${n.join("")} vuông tại ${A}, đường cao ${A}H. Biết ${M(B + "H = " + m0)} cm, ${M("H" + C + " = " + n0)} cm. Tính số đo góc ${M(B)} (${LTD}).`, a: fx(g, 0), fig,
      gy: `${M("\\tan B = \\dfrac{" + A + "H}{" + B + "H}")} và ${M("\\tan\\widehat{H" + A + C + "} = \\dfrac{H" + C + "}{" + A + "H}")}, mà hai góc này bằng nhau.`, c: { k: "m088", m0, n0 },
      lg: LG(`${M(HAT("H" + A + C) + " = " + HAT(B))}; viết tang của hai góc bằng nhau để tìm ${A}H, rồi tính góc ${B}.`, [
        S(`${M("\\dfrac{" + A + "H}{" + B + "H} = \\dfrac{H" + C + "}{" + A + "H}")}, nên ${M(A + "H^2 = " + B + "H\\cdot H" + C + " = " + m0 * n0)}.`, `${M("\\tan\\alpha = \\dfrac{\\text{đối}}{\\text{kề}}")}; ${M(HAT("H" + A + C) + " = " + HAT(B))} (cùng phụ góc ${C}).`, `Tam giác ${A}H${B}: ${A}H đối, ${B}H kề góc ${B}. Tam giác ${A}H${C}: H${C} đối, ${A}H kề góc H${A}${C}.`, [`${M(A + "H^2 = " + m0 + "\\cdot " + n0 + " = " + m0 * n0)}.`, `${M(A + "H = \\sqrt{" + m0 * n0 + "} \\approx " + C4(h))}.`]),
        S(`${M("\\tan B = \\dfrac{\\sqrt{" + m0 * n0 + "}}{" + m0 + "} \\approx " + C4(h / m0))}, ${M("\\widehat B \\approx " + DG(fx(g, 0)))}.`, `SHIFT tan.`, `Lập tỉ số rồi bấm máy.`, [`${M("\\widehat B \\approx " + VN(g.toFixed(4)) + "^\\circ")}; làm tròn ${M(DG(fx(g, 0)))}.`], `Kiểm tra lại: ${M("\\tan^2 B = \\dfrac{H" + C + "}{" + B + "H} = \\dfrac{" + n0 + "}{" + m0 + "}")}.`)],
        `${M("\\widehat B \\approx " + DG(fx(g, 0)))}.`) };
  });
  // 089 đường phân giác trong tam giác vuông
  add(8, B12, "Đường phân giác của góc nhọn trong tam giác vuông", SGK + "Bài tập cuối chương IV", r => {
    const n = P(r, NAx("D")), [A, B, C] = n, ask = P(r, ["AD", "CD"]);
    const [c0, be] = GEN(r, () => { const c0 = R(r, 4, 30), be = 2 * R(r, 12, 34); const v = ask === "AD" ? c0 * tn(be / 2) : c0 * (tn(be) - tn(be / 2)); return be !== 60 && safe(v, 1) && ok4(fx(v, 1)) ? [c0, be] : 0; });
    const ad = c0 * tn(be / 2), ac = c0 * tn(be), v = ask === "AD" ? ad : ac - ad;
    const fig = FG({ P: { [A]: [0, 0], [B]: [c0, 0], [C]: [0, ac], D: [0, ad] }, poly: [[A, B, C]], ra: [[A, B, C]], seg: [[B, "D", 0, 1.5]], an: [[B, A, "D", "", 20], [B, "D", C, "", 24]], lb: [[A, B, c0 + " cm"]] });
    return { t: "num", q: `Cho tam giác ${n.join("")} vuông tại ${A} có ${M(A + B + " = " + c0)} cm, ${M(HAT(B) + " = " + DG(be))}. Tia phân giác của góc ${B} cắt ${A}${C} tại D. Tính độ dài ${M(ask === "AD" ? A + "D" : C + "D")} (${LT(1)}, đơn vị cm).`, a: fx(v, 1), fig,
      gy: `${M(HAT(A + B + "D") + " = " + DG(be / 2))}; ${A}D = ${A}${B} · tan ${be / 2}°${ask === "CD" ? `; ${C}D = ${A}${C} − ${A}D` : ""}.`, c: { k: "m089", c0, be, ask },
      lg: LG(`Tia phân giác chia đôi góc ${B}; tam giác ${A}${B}D vuông tại ${A} cho ${A}D${ask === "CD" ? `, tam giác ${n.join("")} cho ${A}${C}` : ""}.`, [
        S(`${M(HAT(A + B + "D") + " = " + DG(be) + " : 2 = " + DG(be / 2))}.`, `Tia phân giác chia góc thành hai góc bằng nhau.`, `BD là phân giác góc ${B}.`, [`${M(HAT(A + B + "D") + " = " + DG(be / 2))}.`]),
        S(`${M(A + "D = " + c0 + "\\tan " + DG(be / 2) + " \\approx " + VN(ad.toFixed(3)))} (cm).`, HT_TS, `Tam giác ${A}${B}D vuông tại ${A}: ${A}D đối, ${A}${B} kề góc ${A}${B}D.`, [`${M("\\tan " + DG(be / 2) + " \\approx " + C4(tn(be / 2)))}.`]),
        ...(ask === "CD" ? [S(`${M(A + C + " = " + c0 + "\\tan " + DG(be) + " \\approx " + VN(ac.toFixed(3)) + ",\\ " + C + "D = " + A + C + " - " + A + "D \\approx " + XR(v, 1))} (cm).`, HT_TS, `Tam giác ${n.join("")} vuông tại ${A}; D nằm giữa ${A} và ${C}.`, [`${M(VN(ac.toFixed(3)) + " - " + VN(ad.toFixed(3)) + " = " + VN(v.toFixed(3)))}; làm tròn ${M(XR(v, 1))}.`])] : [S(`${M(A + "D \\approx " + XR(v, 1))} cm.`, `Làm tròn đến hàng phần mười.`, `Xét chữ số hàng phần trăm.`, [`${M(VN(v.toFixed(3)) + " \\approx " + XR(v, 1))}.`])])],
        `${ask === "AD" ? A + "D" : C + "D"} ≈ ${VT(fx(v, 1))} cm.`) };
  });
  // 090 đường chéo hình thoi (trắc nghiệm)
  add(8, LTC, "Hình thoi: tính đường chéo theo cạnh và góc", SGK + "Luyện tập chung chương IV", r => {
    const ask = P(r, ["ngan", "dai"]);
    const [a0, al] = GEN(r, () => { const a0 = R(r, 4, 25), al = 2 * R(r, 15, 40); const vs = [2 * a0 * sn(al / 2), 2 * a0 * cs(al / 2), a0 * sn(al), 2 * a0 * sn(al)]; const v = ask === "ngan" ? vs[0] : vs[1]; return al !== 60 && safe(v, 1) && new Set(vs.map(z => fx(z, 1))).size === 4 ? [a0, al] : 0; });
    const s2 = 2 * a0 * sn(al / 2), l2 = 2 * a0 * cs(al / 2), v = ask === "ngan" ? s2 : l2, o = z => M(XR(z, 1)) + " cm";
    const d = ask === "ngan" ? [l2, a0 * sn(al), 2 * a0 * sn(al)] : [s2, a0 * sn(al), 2 * a0 * sn(al)];
    const fig = FG({ P: { A: [0, 0], B: [l2 / 2, s2 / 2], C: [l2, 0], D: [l2 / 2, -s2 / 2], O: [l2 / 2, 0] }, poly: [["A", "B", "C", "D"]], seg: [["A", "C", 0, 1.3], ["B", "D", 0, 1.3]], ra: [["O", "C", "B"]], an: [["A", "D", "B", al + "°", 26]], lb: [["A", "B", a0 + " cm"]], lp: { O: [0.6, 1] } });
    return { t: "mc", q: `Hình thoi ABCD có cạnh ${a0} cm và ${M("\\widehat{BAD} = " + DG(al))}. Độ dài đường chéo ${ask === "ngan" ? "BD" : "AC"} (${LT(1)}) là`, a: o(v), d: d.map(o), fig,
      gy: `Hai đường chéo vuông góc tại trung điểm O và AC là phân giác góc A: xét tam giác AOB vuông tại O, góc OAB = ${al / 2}°.`, c: { k: "m090", a0, al, ask, opts: [o(v), ...d.map(o)] },
      lg: LG(`Trong hình thoi, hai đường chéo vuông góc với nhau tại trung điểm O của mỗi đường và là phân giác các góc.`, [
        S(`${M("\\widehat{OAB} = " + DG(al / 2))}, tam giác AOB vuông tại O.`, `Tính chất hình thoi: đường chéo là phân giác góc; hai đường chéo vuông góc.`, `AC là phân giác góc BAD.`, [`${M("\\widehat{OAB} = " + al + "^\\circ : 2 = " + DG(al / 2))}.`]),
        S(ask === "ngan" ? `${M("OB = " + a0 + "\\sin " + DG(al / 2) + " \\approx " + C4(s2 / 2))}.` : `${M("OA = " + a0 + "\\cos " + DG(al / 2) + " \\approx " + C4(l2 / 2))}.`, HT_TS, ask === "ngan" ? `OB đối góc OAB, AB là cạnh huyền.` : `OA kề góc OAB.`, [ask === "ngan" ? `${M("\\sin " + DG(al / 2) + " \\approx " + C4(sn(al / 2)))}.` : `${M("\\cos " + DG(al / 2) + " \\approx " + C4(cs(al / 2)))}.`]),
        S(`${M((ask === "ngan" ? "BD = 2OB" : "AC = 2OA") + " \\approx " + XR(v, 1))} (cm).`, `O là trung điểm mỗi đường chéo.`, `Nhân đôi.`, [`${M("2\\cdot " + C4(v / 2) + " = " + VN(v.toFixed(4)))}; làm tròn ${M(XR(v, 1))}.`], `Lỗi hay gặp: quên chia đôi góc hoặc quên nhân đôi đoạn.`)],
        `Chọn ${M(XR(v, 1))} cm.`) };
  });
  // 091 kéo thả: sắp xếp sin, côsin, tang, côtang của cùng một góc
  add(8, B11, "So sánh sin, côsin, tang, côtang của cùng một góc", SGK + "Bài 11 (Luyện tập)", r => {
    const tang = R(r, 0, 1);
    const al = GEN(r, () => { const v = R(r, 20, 160) / 2; if (Math.abs(v - 45) < 4) return 0; const a = ["sin", "cos", "tan", "cot"].map(f => fv(f, v)).sort((x, y) => x - y); for (let i = 1; i < 4; i++) if (a[i] - a[i - 1] < 0.03) return 0; return v; });
    const ar = ["sin", "cos", "tan", "cot"].map(f => [f, fv(f, al)]).sort((x, y) => tang ? x[1] - y[1] : y[1] - x[1]);
    const fig = RT("A", "B", "C", 4 * cs(al), 4 * sn(al), { an: [["B", "A", "C", VT(al) + "°"]] });
    return { t: "order", q: `Kéo thả để sắp xếp ${M("\\sin " + DG(VN(al)) + ",\\ \\cos " + DG(VN(al)) + ",\\ \\tan " + DG(VN(al)) + ",\\ \\cot " + DG(VN(al)))} theo thứ tự ${tang ? "tăng dần" : "giảm dần"}.`, items: ar.map(([f]) => M("\\" + f + " " + DG(VN(al)))), fig,
      gy: `${M("\\sin\\alpha < \\tan\\alpha")} và ${M("\\cos\\alpha < \\cot\\alpha")}; góc ${al < 45 ? "nhỏ hơn" : "lớn hơn"} 45° thì ${al < 45 ? "sin < cos" : "sin > cos"}.`, c: { k: "m091", al, tang },
      lg: LG(`So sánh từng cặp nhờ định nghĩa (cùng tử, khác mẫu) và nhờ góc ${al < 45 ? "nhỏ hơn" : "lớn hơn"} ${M("45^\\circ")}.`, [
        S(`${M("\\sin\\alpha < \\tan\\alpha,\\ \\cos\\alpha < \\cot\\alpha")}.`, DEF_TS, `sin và tang cùng tử (cạnh đối), mẫu huyền > kề; côsin và côtang cùng tử (cạnh kề), mẫu huyền > đối.`, [`Phân số cùng tử dương, mẫu lớn hơn thì nhỏ hơn.`]),
        S(al < 45 ? `${M("\\sin\\alpha < \\cos\\alpha < 1 < \\cot\\alpha")}, ${M("\\tan\\alpha < 1")}.` : `${M("\\cos\\alpha < \\sin\\alpha < 1 < \\tan\\alpha")}, ${M("\\cot\\alpha < 1")}.`, `Góc nhọn nhỏ hơn 45° thì cạnh đối nhỏ hơn cạnh kề (và ngược lại).`, `So sánh cạnh đối và cạnh kề.`, [`Bấm máy để chốt thứ tự giữa ${al < 45 ? "tan và cos" : "cot và sin"}:`, ...ar.map(([f, v]) => `${M("\\" + f + " " + DG(VN(al)) + " \\approx " + C4(v))}.`)])],
        `Thứ tự: ${ar.map(([f]) => M("\\" + f + " " + DG(VN(al)))).join(tang ? " < " : " > ")}.`) };
  });
  // 092 tìm x từ đẳng thức tỉ số lượng giác của hai góc phụ nhau
  add(8, B11, "Tìm góc từ đẳng thức tỉ số lượng giác của hai góc phụ nhau", SGK + "Bài 11 (Tỉ số lượng giác của hai góc phụ nhau)", r => {
    const [pr, p, q, a1, b1, x] = GEN(r, () => { const pr = P(r, [["sin", "cos"], ["cos", "sin"], ["tan", "cot"], ["cot", "tan"]]), p = R(r, 1, 4), q = R(r, 1, 4), x = R(r, 3, 25), a1 = R(r, -15, 30), b1 = 90 - a1 - (p + q) * x; const g1 = p * x + a1, g2 = q * x + b1; return g1 > 5 && g1 < 85 && g2 > 5 && g2 < 85 && Math.abs(b1) <= 60 && g1 !== 45 ? [pr, p, q, a1, b1, x] : 0; });
    const ag = (k, c) => `${k === 1 ? "" : k}x ${c < 0 ? "-" : "+"} ${Math.abs(c)}^\\circ`;
    const fig = RT("A", "B", "C", 4, 3, { an: [["B", "A", "C", "α"], ["C", "A", "B", "β"]] });
    return { t: "num", q: `Tìm x (đơn vị độ) biết ${M("\\" + pr[0] + "(" + ag(p, a1) + ") = \\" + pr[1] + "(" + ag(q, b1) + ")")}, trong đó hai góc trong ngoặc đều là góc nhọn.`, a: x, fig,
      gy: `Với góc nhọn, ${pr[0]} góc này bằng ${pr[1]} góc kia khi hai góc phụ nhau.`, c: { k: "m092", pr, p, q, a1, b1 },
      lg: LG(`Hai góc nhọn có ${M("\\" + pr[0] + "\\alpha = \\" + pr[1] + "\\beta")} thì ${M("\\alpha + \\beta = 90^\\circ")}; lập phương trình bậc nhất ẩn x.`, [
        S(`${M("(" + ag(p, a1) + ") + (" + ag(q, b1) + ") = 90^\\circ")}.`, `${M("\\" + pr[0] + "\\alpha = \\" + pr[1] + "(90^\\circ - \\alpha)")}; mỗi giá trị ${pr[0]} ứng với đúng một góc nhọn, nên ${M("\\beta = 90^\\circ - \\alpha")}.`, `Cộng hai góc trong ngoặc bằng 90°.`, [`Hai góc nhọn ${M("\\alpha, \\beta")} với ${M("\\" + pr[0] + "\\alpha = \\" + pr[1] + "\\beta = \\" + pr[0] + "(90^\\circ - \\beta)")}.`, `Suy ra ${M("\\alpha = 90^\\circ - \\beta")}.`]),
        S(`${M((p + q) + "x " + ((a1 + b1) < 0 ? "-" : "+") + " " + Math.abs(a1 + b1) + " = 90")}, ${M("x = " + x)}.`, `Giải phương trình bậc nhất một ẩn.`, `Thu gọn rồi chuyển vế.`, [`${M((p + q) + "x = 90 " + ((a1 + b1) < 0 ? "+" : "-") + " " + Math.abs(a1 + b1) + " = " + (90 - a1 - b1))}.`, `${M("x = " + (90 - a1 - b1) + " : " + (p + q) + " = " + x)}.`], `Kiểm tra lại: hai góc là ${M(DG(p * x + a1))} và ${M(DG(q * x + b1))}, đều nhọn và tổng bằng 90°.`)],
        `${M("x = " + x)}.`) };
  });
  // 093 con lắc
  add(8, B12, "Bài toán thực tế: độ cao con lắc khi lệch góc", SGK + "Bài 12 (Vận dụng)", r => {
    const [L, al] = GEN(r, () => { const L = R(r, 20, 150), al = R(r, 10, 60); const v = L * (1 - cs(al)); return al !== 60 && safe(v, 1) && ok4(fx(v, 1)) ? [L, al] : 0; });
    const v = L * (1 - cs(al)), x = L * sn(al), y = L * cs(al);
    const fig = FG({ P: { O: [0, 0], A: [0, -L], B: [x, -y], H: [0, -y] }, poly: [["O", "H", "B"]], op: .2, seg: [["O", "A", 1], ["O", "B", 0, 1.6]], ra: [["H", "O", "B"]], an: [["O", "A", "B", al + "°", 22]], lb: [["O", "B", L + " cm"]], dot: ["A", "B"],
      ex: T => { const A = T([0, -L]), B = T([x, -y]), O = T([0, 0]); return `<line x1="${f1(O[0] - 20)}" y1="${f1(O[1])}" x2="${f1(O[0] + 20)}" y2="${f1(O[1])}" stroke="${NAVY}" stroke-width="2.5"/><circle cx="${f1(B[0])}" cy="${f1(B[1])}" r="5" fill="#e67e22"/><circle cx="${f1(A[0])}" cy="${f1(A[1])}" r="4" fill="none" stroke="#e67e22" stroke-dasharray="2 2"/>`; } });
    return { t: "num", q: `Một con lắc gồm quả nặng treo vào sợi dây dài ${L} cm, đầu dây cố định tại O. Khi kéo quả nặng lệch khỏi vị trí cân bằng A sao cho dây tạo với phương thẳng đứng góc ${M(DG(al))} (vị trí B, dây vẫn căng), quả nặng được nâng lên cao thêm bao nhiêu xentimét so với vị trí A (${LT(1)})?`, a: fx(v, 1), fig,
      gy: `Kẻ BH vuông góc với OA: OH = OB·cos ${al}°; độ nâng = OA − OH.`, c: { k: "m093", L, al },
      lg: LG(`Gọi H là hình chiếu của B trên OA: độ cao tăng thêm là HA = OA − OH, với OA = OB = ${L} cm.`, [
        S(`${M("OH = OB\\cos " + DG(al) + " = " + L + "\\cos " + DG(al) + " \\approx " + VN(y.toFixed(3)))} (cm).`, HT_TS, `Tam giác OHB vuông tại H, OH kề góc O.`, [`${M("\\cos " + DG(al) + " \\approx " + C4(cs(al)))}.`]),
        S(`${M("HA = OA - OH = " + L + "(1 - \\cos " + DG(al) + ") \\approx " + XR(v, 1))} (cm).`, `Dây không giãn: OA = OB = ${L} cm.`, `Trừ hai đoạn.`, [`${M(L + " - " + VN(y.toFixed(3)) + " = " + VN(v.toFixed(3)))}; làm tròn ${M(XR(v, 1))}.`], `Lỗi hay gặp: lấy ${M("L\\sin\\alpha")} (đó là độ lệch ngang HB).`)],
        `Quả nặng được nâng lên khoảng ${VT(fx(v, 1))} cm.`) };
  });
  // 094 rút gọn biểu thức lượng giác bậc hai (trắc nghiệm)
  add(8, LTC, "Rút gọn biểu thức lượng giác (bậc hai)", SGK + "Luyện tập chung chương IV", r => {
    const x = GEN(r, () => { const v = R(r, 10, 80); return v !== 45 ? v : 0; }), g = DG(x);
    const ID = [[`(\\sin ${g} + \\cos ${g})^2 - 2\\sin ${g}\\cos ${g}`, "one", `Khai triển: ${M("\\sin^2 + 2\\sin\\cos + \\cos^2 - 2\\sin\\cos = \\sin^2 + \\cos^2 = 1")}`],
      [`(1 + \\tan^2 ${g})\\cos^2 ${g}`, "one", `${M("\\tan^2\\alpha\\cos^2\\alpha = \\sin^2\\alpha")} nên biểu thức ${M("= \\cos^2\\alpha + \\sin^2\\alpha = 1")}`],
      [`(1 + \\cot^2 ${g})\\sin^2 ${g}`, "one", `${M("\\cot^2\\alpha\\sin^2\\alpha = \\cos^2\\alpha")} nên biểu thức ${M("= \\sin^2\\alpha + \\cos^2\\alpha = 1")}`],
      [`\\tan^2 ${g} - \\sin^2 ${g}\\tan^2 ${g}`, "sin2", `${M("\\tan^2\\alpha(1 - \\sin^2\\alpha) = \\tan^2\\alpha\\cos^2\\alpha = \\sin^2\\alpha")}`],
      [`\\sin^2 ${g} + \\sin^2 ${g}\\tan^2 ${g}`, "tan2", `${M("\\sin^2\\alpha(1 + \\tan^2\\alpha) = \\sin^2\\alpha\\cdot\\dfrac{\\cos^2\\alpha + \\sin^2\\alpha}{\\cos^2\\alpha} = \\dfrac{\\sin^2\\alpha}{\\cos^2\\alpha} = \\tan^2\\alpha")}`],
      [`\\cos^2 ${g} + \\cos^2 ${g}\\cot^2 ${g}`, "cot2", `${M("\\cos^2\\alpha(1 + \\cot^2\\alpha) = \\cos^2\\alpha\\cdot\\dfrac{1}{\\sin^2\\alpha} = \\cot^2\\alpha")}`],
      [`\\dfrac{\\sin^2 ${g}}{1 - \\cos ${g}} - \\cos ${g}`, "one", `${M("\\dfrac{\\sin^2\\alpha}{1 - \\cos\\alpha} = \\dfrac{(1-\\cos\\alpha)(1+\\cos\\alpha)}{1-\\cos\\alpha} = 1 + \\cos\\alpha")}, trừ ${M("\\cos\\alpha")} còn 1`]];
    const [ex, res, why] = P(r, ID);
    const RS = { one: "1", sin2: `\\sin^2 ${g}`, cos2: `\\cos^2 ${g}`, tan2: `\\tan^2 ${g}`, cot2: `\\cot^2 ${g}`, two: "2" };
    const a = M(RS[res]), d = D3(a, SH(r, Object.keys(RS).filter(k => k !== res).map(k => M(RS[k]))));
    const fig = RT("A", "B", "C", 4 * cs(x), 4 * sn(x), { an: [["B", "A", "C", x + "°"]] });
    return { t: "mc", q: `Rút gọn biểu thức ${M("E = " + ex)} ta được`, a, d, fig,
      gy: `Dùng ${M("\\sin^2\\alpha + \\cos^2\\alpha = 1")}, ${M("\\tan\\alpha = \\dfrac{\\sin\\alpha}{\\cos\\alpha}")}, ${M("\\cot\\alpha = \\dfrac{\\cos\\alpha}{\\sin\\alpha}")}.`, c: { k: "m094", x, ex },
      lg: LG(`Đặt ${M("\\alpha = " + g)}; biến đổi đưa về ${M("\\sin^2\\alpha + \\cos^2\\alpha = 1")}.`, [
        S(`Biến đổi biểu thức.`, `${PYT}; ${M("\\tan\\alpha = \\dfrac{\\sin\\alpha}{\\cos\\alpha}")}, ${M("\\cot\\alpha = \\dfrac{\\cos\\alpha}{\\sin\\alpha}")}.`, `Đặt nhân tử chung / khai triển hằng đẳng thức.`, [why + "."]),
        S(`${M("E = " + RS[res])}.`, `Thay lại ${M("\\alpha = " + g)}.`, `Đọc kết quả.`, [`${M("E = " + RS[res])}.`], `Kiểm tra lại bằng máy tính: cả hai vế ${M("\\approx " + C4(res === "one" ? 1 : res === "sin2" ? sn(x) ** 2 : res === "tan2" ? tn(x) ** 2 : ct(x) ** 2))}.`)],
        `Chọn ${M(RS[res])}.`) };
  });
  // 095 hình thang vuông: đáy lớn
  add(8, LTC, "Hình thang vuông: tính đáy lớn theo góc", SGK + "Luyện tập chung chương IV", r => {
    const [a0, h, ga] = GEN(r, () => { const a0 = R(r, 3, 20), h = R(r, 3, 15), ga = R(r, 30, 75); const v = a0 + h * ct(ga); return ![45, 60].includes(ga) && safe(v, 1) && ok4(fx(v, 1)) ? [a0, h, ga] : 0; });
    const x = h * ct(ga), v = a0 + x;
    const fig = FG({ P: { A: [0, h], B: [a0, h], C: [v, 0], D: [0, 0], H: [a0, 0] }, poly: [["A", "B", "C", "D"]], seg: [["B", "H", 1]], ra: [["A", "B", "D"], ["D", "A", "C"], ["H", "C", "B"]], an: [["C", "D", "B", ga + "°"]], lb: [["A", "B", a0 + " cm"], ["A", "D", h + " cm"]] });
    return { t: "num", q: `Hình thang ABCD vuông tại A và D (AB // CD) có đáy nhỏ ${M("AB = " + a0)} cm, chiều cao ${M("AD = " + h)} cm và ${M("\\widehat{BCD} = " + DG(ga))}. Tính đáy lớn CD (${LT(1)}, đơn vị cm).`, a: fx(v, 1), fig,
      gy: `Hạ BH vuông góc với CD: ABHD là hình chữ nhật; HC = BH · cot C.`, c: { k: "m095", a0, h, ga },
      lg: LG(`Hạ BH vuông góc với CD tại H: ABHD là hình chữ nhật nên DH = AB = ${a0}, BH = AD = ${h}; tam giác BHC vuông tại H.`, [
        S(`${M("HC = \\dfrac{BH}{\\tan C} = \\dfrac{" + h + "}{\\tan " + DG(ga) + "} \\approx " + VN(x.toFixed(3)))} (cm).`, HT_TS, `BH đối, HC kề góc C.`, [`${M("\\tan " + DG(ga) + " \\approx " + C4(tn(ga)))}.`]),
        S(`${M("CD = DH + HC \\approx " + a0 + " + " + VN(x.toFixed(3)) + " \\approx " + XR(v, 1))} (cm).`, `Hình chữ nhật có các cạnh đối bằng nhau.`, `DH = AB.`, [`${M(a0 + " + " + VN(x.toFixed(3)) + " = " + VN(v.toFixed(3)))}; làm tròn ${M(XR(v, 1))}.`])],
        `${M("CD \\approx " + XR(v, 1))} cm.`) };
  });
  // 096 biết tổng hai cạnh góc vuông và một góc
  add(8, B12, "Giải tam giác vuông biết tổng hai cạnh góc vuông và một góc", SGK + "Bài tập cuối chương IV", r => {
    const n = P(r, NS), [X, Y, Z] = rot(r, n), m = R(r, 0, 1), ask = P(r, ["ke", "doi"]);
    const [s0, be] = GEN(r, () => { const s0 = R(r, 6, 40), be = R(r, 20, 70); const c0 = s0 / (1 + tn(be)); const v = ask === "ke" ? c0 : s0 - c0; return be !== 45 && safe(v, 1) && ok4(fx(v, 1)) ? [s0, be] : 0; });
    const c0 = s0 / (1 + tn(be)), b0 = s0 - c0, v = ask === "ke" ? c0 : b0;
    const fig = RT(X, Y, Z, c0, b0, { m, an: [[Y, X, Z, be + "°"]] });
    return { t: "num", q: `Cho tam giác ${n.join("")} vuông tại ${X} có ${M(HAT(Y) + " = " + DG(be))} và ${M(sd(X, Y, n) + " + " + sd(X, Z, n) + " = " + s0)} cm. Tính độ dài ${M(ask === "ke" ? sd(X, Y, n) : sd(X, Z, n))} (${LT(1)}, đơn vị cm).`, a: fx(v, 1), fig,
      gy: `Đặt ${sd(X, Y, n)} = x thì ${sd(X, Z, n)} = x·tan ${be}°; cộng lại bằng ${s0}.`, c: { k: "m096", s0, be, ask },
      lg: LG(`Biểu diễn cạnh ${sd(X, Z, n)} theo ${sd(X, Y, n)} nhờ tang góc ${Y}, rồi giải phương trình bậc nhất.`, [
        S(`Đặt ${M(sd(X, Y, n) + " = x")}: ${M(sd(X, Z, n) + " = x\\tan " + DG(be))}.`, HT_TS, `${sd(X, Z, n)} đối, ${sd(X, Y, n)} kề góc ${Y}.`, [`${M("\\tan " + DG(be) + " \\approx " + C4(tn(be)))}.`]),
        S(`${M("x(1 + \\tan " + DG(be) + ") = " + s0)}, ${M("x \\approx " + VN(c0.toFixed(3)))}.`, `Giải phương trình bậc nhất.`, `Cộng hai cạnh, đặt x làm thừa số chung.`, [`${M("x = \\dfrac{" + s0 + "}{1 + \\tan " + DG(be) + "} \\approx \\dfrac{" + s0 + "}{" + C4(1 + tn(be)) + "} \\approx " + VN(c0.toFixed(3)))}.`]),
        S(ask === "ke" ? `${M(sd(X, Y, n) + " \\approx " + XR(v, 1))} cm.` : `${M(sd(X, Z, n) + " = " + s0 + " - x \\approx " + XR(v, 1))} cm.`, ask === "ke" ? `Làm tròn.` : `Lấy tổng trừ cạnh vừa tìm.`, ask === "ke" ? `Xét chữ số hàng phần trăm.` : `Trừ.`, [ask === "ke" ? `${M(VN(c0.toFixed(3)) + " \\approx " + XR(v, 1))}.` : `${M(s0 + " - " + VN(c0.toFixed(3)) + " = " + VN(b0.toFixed(3)))}; làm tròn ${M(XR(v, 1))}.`])],
        `${M((ask === "ke" ? sd(X, Y, n) : sd(X, Z, n)) + " \\approx " + XR(v, 1))} cm.`) };
  });
  // 097 đúng/sai: bóng dài thêm khi góc nắng giảm
  add(8, B12, "Bài toán thực tế: bóng nắng thay đổi theo thời gian", GK + "trường THCS Đa Phước – TP. Hồ Chí Minh (Tự luận)", r => {
    const [h, al, be, cl, op] = GEN(r, () => { const h = R(r, 3, 30), al = R(r, 40, 75), be = al - R(r, 8, 25); if (be < 15) return 0; const v = h * (ct(be) - ct(al)); const cl = R(r, 1, 10) * (v < 5 ? 0.5 : 1); const op = P(r, ["hon", "kem"]); return Math.abs(v - cl) > 0.2 ? [h, al, be, cl, op] : 0; });
    const v = h * (ct(be) - ct(al)), ok = op === "hon" ? v > cl : v < cl;
    const xa = h * ct(al), xb = h * ct(be);
    const fig = FG({ P: { A: [0, 0], B: [0, h], C: [xa, 0], D: [xb, 0] }, poly: [["A", "D", "B"]], op: .15, seg: [["B", "C", 0, 1.4]], ra: [["A", "D", "B"]], gr: [-0.1 * xb, xb * 1.1, 0], pre: T => pole(T, [0, 0], [0, h], 5), an: [["C", "A", "B", al + "°", 16], ["D", "A", "B", be + "°", 26]], lb: [["A", "B", h + " m"]], lp: { A: [-1, 1] } });
    return { t: "tf", q: `Một cột cao ${h} m dựng thẳng đứng. Buổi sáng tia nắng tạo với mặt đất góc ${M(DG(al))}, buổi chiều góc này giảm còn ${M(DG(be))} (cùng phía, như hình). Khẳng định: bóng của cột buổi chiều dài hơn buổi sáng ${op === "hon" ? "hơn" : "chưa tới"} ${VT(cl)} m.`, a: ok, fig,
      gy: `Bóng = chiều cao × cot (góc nắng); tính hiệu hai bóng.`, c: { k: "m097", h, al, be, cl, op },
      lg: LG(`Mỗi lúc, cột, bóng và tia nắng tạo thành tam giác vuông tại chân cột A; tính hai bóng AC, AD rồi so sánh hiệu với ${VT(cl)} m.`, [
        S(`${M("AC = " + h + "\\cot " + DG(al) + " \\approx " + VN(xa.toFixed(3)) + ",\\ AD = " + h + "\\cot " + DG(be) + " \\approx " + VN(xb.toFixed(3)))} (m).`, HT_TS + ` Bóng kề góc nắng: ${M("\\text{bóng} = \\text{cao}\\cdot\\cot\\alpha")}.`, `Thay hai góc.`, [`${M("\\cot " + DG(al) + " \\approx " + C4(ct(al)))}, ${M("\\cot " + DG(be) + " \\approx " + C4(ct(be)))}.`]),
        S(`${M("CD = AD - AC \\approx " + VN(v.toFixed(3)))} m.`, `C nằm giữa A và D.`, `Trừ rồi so sánh với ${VT(cl)}.`, [`${M(VN(v.toFixed(3)) + (v > cl ? " > " : " < ") + VN(cl))}.`, `Khẳng định "${op === "hon" ? "hơn" : "chưa tới"} ${VT(cl)} m" ${ok ? "đúng" : "sai"}.`])],
        `Khẳng định ${ok ? "ĐÚNG" : "SAI"} (bóng dài thêm khoảng ${VT(v.toFixed(2))} m).`) };
  });
  // 098 tam giác nhọn: tìm góc khi biết hai cạnh và một góc
  add(8, B12, "Tam giác nhọn có đường cao: tìm góc", GK + "trường THCS Lê Quý Đôn – Bắc Ninh (Tự luận 1)", r => {
    const n = P(r, NA), [A, B, C] = n;
    const [c0, b0, Bd] = GEN(r, () => { const c0 = R(r, 5, 30), b0 = R(r, 5, 30), Bd = R(r, 35, 80); const h = c0 * sn(Bd); if (h >= b0 * 0.98) return 0; const Cd = asn(h / b0); const Ad = 180 - Bd - Cd; return Cd < 85 && Ad < 88 && Ad > 5 && safe(Cd, 0) ? [c0, b0, Bd] : 0; });
    const h = c0 * sn(Bd), Cd = asn(h / b0), bh = c0 * cs(Bd), hc = Math.sqrt(b0 * b0 - h * h);
    const fig = FG({ P: { [B]: [0, 0], [C]: [bh + hc, 0], [A]: [bh, h], H: [bh, 0] }, poly: [[A, B, C]], seg: [[A, "H", 1]], ra: [["H", C, A]], an: [[B, C, A, Bd + "°"], [C, A, B, "?"]], lb: [[A, B, c0 + " cm"], [A, C, b0 + " cm"]] });
    return { t: "num", q: `Cho tam giác nhọn ${n.join("")} có ${M(A + B + " = " + c0)} cm, ${M(A + C + " = " + b0)} cm, ${M(HAT(B) + " = " + DG(Bd))}. Tính số đo góc ${M(C)} (${LTD}).`, a: fx(Cd, 0), fig,
      gy: `Kẻ đường cao ${A}H: ${A}H = ${A}${B}·sin ${B}; rồi ${M("\\sin C = \\dfrac{" + A + "H}{" + A + C + "}")}.`, c: { k: "m098", c0, b0, Bd },
      lg: LG(`Đường cao ${A}H là cạnh chung của hai tam giác vuông ${A}H${B} và ${A}H${C}: tính ${A}H từ tam giác thứ nhất, dùng cho tam giác thứ hai.`, [
        S(`${M(A + "H = " + c0 + "\\sin " + DG(Bd) + " \\approx " + C4(h))} (cm).`, HT_TS, `Tam giác ${A}H${B} vuông tại H: ${A}H đối góc ${B}, ${A}${B} là cạnh huyền.`, [`${M("\\sin " + DG(Bd) + " \\approx " + C4(sn(Bd)))}.`]),
        S(`${M("\\sin C = \\dfrac{" + A + "H}{" + A + C + "} \\approx \\dfrac{" + C4(h) + "}{" + b0 + "} \\approx " + C4(h / b0))}.`, `${M("\\sin\\alpha = \\dfrac{\\text{đối}}{\\text{huyền}}")}.`, `Tam giác ${A}H${C} vuông tại H, ${A}${C} là cạnh huyền.`, [`${M("\\sin C \\approx " + C4(h / b0))}.`]),
        S(`${M("\\widehat C \\approx " + DG(fx(Cd, 0)))}.`, `SHIFT sin; tam giác nhọn nên góc ${C} nhọn.`, `Bấm máy.`, [`${M(VN(Cd.toFixed(4)) + "^\\circ")}; làm tròn ${M(DG(fx(Cd, 0)))}.`])],
        `${M("\\widehat C \\approx " + DG(fx(Cd, 0)))}.`) };
  });
  // 099 góc tạo bởi trung tuyến và cạnh huyền
  add(8, LTC, "Góc giữa đường trung tuyến và cạnh huyền", SGK + "Luyện tập chung chương IV", r => {
    const n = P(r, NS), [X, Y, Z] = rot(r, n), m = R(r, 0, 1), Mn = ["M", "J", "E", "K", "T"].find(x => !n.includes(x));
    const [c0, b0] = GEN(r, () => { const c0 = R(r, 3, 24), b0 = 2 * R(r, 2, 15); const g = atn(b0 / c0) - atn(b0 / 2 / c0); return safe(g, 0) && g > 4 ? [c0, b0] : 0; });
    const g = atn(b0 / c0) - atn(b0 / 2 / c0), g1 = atn(b0 / c0), g2 = atn(b0 / 2 / c0);
    const pts = RTP(X, Y, Z, c0, b0, m); pts[Mn] = [0, b0 / 2];
    const fig = FG({ P: pts, poly: [[X, Y, Z]], ra: [[X, Y, Z]], seg: [[Y, Mn, 0, 1.5]], an: [[Y, Mn, Z, "?", 26]], lb: [[X, Y, c0 + " cm"], [X, Z, b0 + " cm"]], dot: [Mn], lp: { [Mn]: [-1, -0.8] } });
    return { t: "num", q: `Cho tam giác ${n.join("")} vuông tại ${X} có ${M(sd(X, Y, n) + " = " + c0)} cm, ${M(sd(X, Z, n) + " = " + b0)} cm, ${Mn} là trung điểm của ${sd(X, Z, n)}. Tính số đo góc ${M(HAT(Mn + Y + Z))} (${LTD}).`, a: fx(g, 0), fig,
      gy: `${M(HAT(Mn + Y + Z) + " = " + HAT(X + Y + Z) + " - " + HAT(X + Y + Mn))}; tính hai góc bằng tang.`, c: { k: "m099", pts, Y, Z, Mn },
      lg: LG(`Tia ${Y}${Mn} nằm giữa ${Y}${X} và ${Y}${Z}, nên góc cần tìm là hiệu của góc ${X}${Y}${Z} và góc ${X}${Y}${Mn}.`, [
        S(`${M("\\tan " + HAT(X + Y + Z) + " = \\dfrac{" + b0 + "}{" + c0 + "}")}, ${M(HAT(X + Y + Z) + " \\approx " + VN(g1.toFixed(3)) + "^\\circ")}.`, `${M("\\tan\\alpha = \\dfrac{\\text{đối}}{\\text{kề}}")}.`, `Tam giác ${n.join("")} vuông tại ${X}.`, [`SHIFT tan(${b0} ÷ ${c0}) ≈ ${VT(g1.toFixed(4))}°.`]),
        S(`${M("\\tan " + HAT(X + Y + Mn) + " = \\dfrac{" + b0 / 2 + "}{" + c0 + "}")}, ${M(HAT(X + Y + Mn) + " \\approx " + VN(g2.toFixed(3)) + "^\\circ")}.`, `${M("\\tan\\alpha = \\dfrac{\\text{đối}}{\\text{kề}}")}.`, `Tam giác ${X}${Y}${Mn} vuông tại ${X}, ${X}${Mn} = ${b0 / 2}.`, [`SHIFT tan(${b0 / 2} ÷ ${c0}) ≈ ${VT(g2.toFixed(4))}°.`]),
        S(`${M(HAT(Mn + Y + Z) + " \\approx " + DG(fx(g, 0)))}.`, `Cộng góc: tia nằm giữa hai tia.`, `Trừ hai góc (dùng giá trị chưa làm tròn).`, [`${M(VN(g1.toFixed(4)) + " - " + VN(g2.toFixed(4)) + " = " + VN(g.toFixed(4)))}; làm tròn ${M(DG(fx(g, 0)))}.`], `Lỗi hay gặp: nghĩ trung tuyến chia đôi góc – sai (trung tuyến chia đôi cạnh đối diện, không chia đôi góc).`)],
        `${M(HAT(Mn + Y + Z) + " \\approx " + DG(fx(g, 0)))}.`) };
  });
  // 100 máy bay hạ cánh: thời gian (trắc nghiệm)
  add(8, B12, "Bài toán thực tế: thời gian máy bay hạ cánh", GK + "trường THCS Nghĩa Tân – Hà Nội (Bài II)", r => {
    const [h, al, v0] = GEN(r, () => { const h = R(r, 3, 30) * 100, al = R(r, 3, 12), v0 = R(r, 18, 36) * 10; const t = h / sn(al) / 1000 / v0 * 60; const vs = [t, h / tn(al) / 1000 / v0 * 60, h / 1000 / v0 * 60, h * sn(al) / 1000 / v0 * 60]; return safe(t, 1) && new Set(vs.map(z => fx(z, 1))).size === 4 ? [h, al, v0] : 0; });
    const s0 = h / sn(al), t = s0 / 1000 / v0 * 60, o = z => M(XR(z, 1)) + " phút";
    const d = [h / tn(al) / 1000 / v0 * 60, h / 1000 / v0 * 60, h * sn(al) / 1000 / v0 * 60];
    const fig = FG({ P: { B: [0, h], H: [0, 0], A: [h / tn(al), 0] }, poly: [["B", "H", "A"]], ra: [["H", "A", "B"]], seg: [["B", "H", 1]], gr: [-0.05 * h / tn(al), h / tn(al) * 1.08, 0], an: [["A", "H", "B", al + "°", 30]], lb: [["B", "H", h + " m"]], W: 280, H: 120, op: .15,
      ex: T => { const B = T([0, h]); return `<polygon points="${f1(B[0] - 9)},${f1(B[1] - 3)} ${f1(B[0] + 9)},${f1(B[1] + 3)} ${f1(B[0] + 6)},${f1(B[1] - 4)}" fill="#34495e"/>`; } });
    return { t: "mc", q: `Một máy bay đang ở độ cao ${h} m thì bắt đầu hạ cánh theo đường thẳng tạo với mặt đất góc ${M(DG(al))}, với vận tốc trung bình ${v0} km/h. Thời gian từ lúc bắt đầu hạ cánh đến khi chạm đất khoảng (${LT(1)})`, a: o(t), d: d.map(o), fig,
      gy: `Quãng đường hạ cánh AB = độ cao : sin ${al}°; thời gian = quãng đường : vận tốc (đổi đơn vị).`, c: { k: "m100", h, al, v0, opts: [o(t), ...d.map(o)] },
      lg: LG(`Đường hạ cánh BA là cạnh huyền của tam giác vuông BHA (BH = ${h} m là độ cao).`, [
        S(`${M("AB = \\dfrac{" + h + "}{\\sin " + DG(al) + "} \\approx " + VN(s0.toFixed(1)) + "\\text{ m} \\approx " + VN((s0 / 1000).toFixed(4)) + "\\text{ km}")}.`, HT_TS, `BH đối góc A.`, [`${M("\\sin " + DG(al) + " \\approx " + C4(sn(al)))}.`]),
        S(`${M("t = \\dfrac{" + VN((s0 / 1000).toFixed(4)) + "}{" + v0 + "}\\text{ giờ} \\approx " + XR(t, 1) + "\\text{ phút}")}.`, `Thời gian = quãng đường : vận tốc; 1 giờ = 60 phút.`, `Chia rồi nhân 60.`, [`${M(VN((s0 / 1000).toFixed(4)) + " : " + v0 + " \\approx " + VN((s0 / 1000 / v0).toFixed(5)))} giờ.`, `${M("\\times 60 \\approx " + VN(t.toFixed(3)))} phút; làm tròn ${M(XR(t, 1))}.`], `Lỗi hay gặp: dùng khoảng cách nằm ngang (h·cot) hoặc quên đổi m sang km.`)],
        `Chọn ${M(XR(t, 1))} phút.`) };
  });
  /* ======================= CẢNH GIỚI 9 – VẬN DỤNG ======================= */
  // 101 tổng các bình phương sin (côsin) của các góc đối xứng
  add(9, LTC, "Tính tổng nhờ tỉ số lượng giác của hai góc phụ nhau", SGK + "Luyện tập chung chương IV", r => {
    const [a0, d0, f] = GEN(r, () => { const d0 = P(r, [1, 2, 3, 5, 6, 9, 10, 15]), a0 = R(r, 1, 40), f = P(r, ["sin", "cos"]); return (90 - 2 * a0) % d0 === 0 && (90 - 2 * a0) / d0 >= 3 ? [a0, d0, f] : 0; });
    const nT = (90 - 2 * a0) / d0 + 1, A = FR(nT, 2).includes("/") ? VT(String(nT / 2)) : String(nT / 2);
    const ans = String(nT / 2);
    const t = k => `\\${f}^2 ${DG(k)}`;
    const ex = `${t(a0)} + ${t(a0 + d0)} + ${t(a0 + 2 * d0)} + \\ldots + ${t(90 - a0 - d0)} + ${t(90 - a0)}`;
    const fig = RT("A", "B", "C", 4, 3, { an: [["B", "A", "C", "α"], ["C", "A", "B", "90°−α"]] });
    return { t: "num", q: `Tính ${M("S = " + ex)} (các góc cách đều nhau ${d0}°; ghi số thập phân nếu cần).`, a: ans, fig,
      gy: `Ghép số hạng đầu với cuối, thứ hai với kế cuối…: hai góc phụ nhau, tổng mỗi cặp bằng 1.`, c: { k: "m101", a0, d0, f },
      lg: LG(`Các góc ${a0}°, ${a0 + d0}°, …, ${90 - a0}° đối xứng qua 45°: góc thứ k từ đầu và từ cuối phụ nhau.`, [
        S(`Có ${M("(" + (90 - a0) + " - " + a0 + ") : " + d0 + " + 1 = " + nT)} số hạng.`, `Số số hạng của dãy cách đều = (cuối − đầu) : khoảng cách + 1.`, `Đầu ${a0}, cuối ${90 - a0}, khoảng cách ${d0}.`, [`${M((90 - 2 * a0) + " : " + d0 + " + 1 = " + nT)}.`]),
        S(`${M("\\" + f + "^2\\alpha + \\" + f + "^2(90^\\circ - \\alpha) = 1")}.`, `${M("\\" + f + "(90^\\circ-\\alpha) = \\" + (f === "sin" ? "cos" : "sin") + "\\alpha")} và ${PYT}.`, `Ghép cặp đầu – cuối.`, [`${M(t(a0) + " + " + t(90 - a0) + " = \\" + f + "^2 " + DG(a0) + " + \\" + (f === "sin" ? "cos" : "sin") + "^2 " + DG(a0) + " = 1")}.`, nT % 2 ? `Số số hạng lẻ nên còn số hạng giữa ${M(t(45) + " = \\left(\\tfrac{\\sqrt2}{2}\\right)^2 = \\tfrac12")}.` : `Số số hạng chẵn nên ghép đủ ${nT / 2} cặp.`]),
        S(`${M("S = " + (nT % 2 ? (nT - 1) / 2 + " + \\tfrac12" : nT / 2 + "\\cdot 1") + " = " + VN(ans))}.`, `Cộng các cặp.`, `${nT % 2 ? (nT - 1) / 2 + " cặp và số hạng giữa" : nT / 2 + " cặp"}.`, [`${M("S = " + VN(ans))}.`], `Lỗi hay gặp: đếm sai số số hạng (quên cộng 1).`)],
        `${M("S = " + VN(ans))}.`) };
  });
  // 102 biết sin + cos, tính các biểu thức khác
  add(9, LTC, "Biết sin α + cos α, tính biểu thức khác", SGK + "Luyện tập chung chương IV", r => {
    const ask = P(r, ["sc", "hieu2", "tc", "s4"]);
    const [s0] = GEN(r, () => { const s0 = R(r, 105, 141) / 100; if (s0 * s0 > 2) return 0; const sc = (s0 * s0 - 1) / 2; const v = ask === "sc" ? sc : ask === "hieu2" ? 2 - s0 * s0 : ask === "s4" ? 1 - 2 * sc * sc : 1 / sc; return safe(v, 2) && ok4(fx(v, 2)) ? [s0] : 0; });
    const sc = (s0 * s0 - 1) / 2, v = ask === "sc" ? sc : ask === "hieu2" ? 2 - s0 * s0 : ask === "s4" ? 1 - 2 * sc * sc : 1 / sc;
    const AS = { sc: "\\sin\\alpha\\cos\\alpha", hieu2: "(\\sin\\alpha - \\cos\\alpha)^2", tc: "\\tan\\alpha + \\cot\\alpha", s4: "\\sin^4\\alpha + \\cos^4\\alpha" };
    const fig = RT("A", "B", "C", 4, 2.6, { an: [["B", "A", "C", "α"]] });
    return { t: "num", q: `Cho góc nhọn ${M("\\alpha")} thoả mãn ${M("\\sin\\alpha + \\cos\\alpha = " + VN(s0.toFixed(2)))}. Tính ${M(AS[ask])} (${LT(2)}).`, a: fx(v, 2), fig,
      gy: `Bình phương hai vế và dùng ${M("\\sin^2\\alpha + \\cos^2\\alpha = 1")}.`, c: { k: "m102", s0, ask },
      lg: LG(`Bình phương tổng để tìm tích ${M("\\sin\\alpha\\cos\\alpha")}, rồi biểu diễn biểu thức cần tính qua tích đó.`, [
        S(`${M("1 + 2\\sin\\alpha\\cos\\alpha = " + VN(s0.toFixed(2)) + "^2 = " + VN(+(s0 * s0).toFixed(4)))}.`, `${M("(a+b)^2 = a^2 + 2ab + b^2")}; ${PYT}.`, `Bình phương hai vế.`, [`${M("\\sin^2\\alpha + 2\\sin\\alpha\\cos\\alpha + \\cos^2\\alpha = " + VN(+(s0 * s0).toFixed(4)))}.`, `Thay ${M("\\sin^2\\alpha + \\cos^2\\alpha = 1")}.`]),
        S(`${M("\\sin\\alpha\\cos\\alpha = \\dfrac{" + VN(+(s0 * s0).toFixed(4)) + " - 1}{2} = " + VN(+sc.toFixed(5)))}.`, `Giải phương trình bậc nhất.`, `Chuyển 1 sang phải rồi chia 2.`, [`${M("2\\sin\\alpha\\cos\\alpha = " + VN(+(s0 * s0 - 1).toFixed(4)))}.`]),
        ...(ask === "sc" ? [] : [ask === "s4" ? S(`${M("\\sin^4\\alpha + \\cos^4\\alpha = 1 - 2(\\sin\\alpha\\cos\\alpha)^2 \\approx " + VN(v.toFixed(5)))}.`, `${M("\\sin^4\\alpha + \\cos^4\\alpha = (\\sin^2\\alpha + \\cos^2\\alpha)^2 - 2\\sin^2\\alpha\\cos^2\\alpha")}.`, `Thay tích vừa tìm.`, [`${M("1 - 2\\cdot " + VN(+sc.toFixed(5)) + "^2 \\approx " + VN(v.toFixed(5)))}.`]) : S(ask === "hieu2" ? `${M("(\\sin\\alpha - \\cos\\alpha)^2 = 1 - 2\\sin\\alpha\\cos\\alpha = " + VN(+(2 - s0 * s0).toFixed(4)))}.` : `${M("\\tan\\alpha + \\cot\\alpha = \\dfrac{1}{\\sin\\alpha\\cos\\alpha} \\approx " + VN(v.toFixed(4)))}.`,
          ask === "hieu2" ? `${M("(a-b)^2 = a^2 - 2ab + b^2")} và ${M("\\sin^2\\alpha + \\cos^2\\alpha = 1")}.` : `${M("\\tan\\alpha + \\cot\\alpha = \\dfrac{\\sin\\alpha}{\\cos\\alpha} + \\dfrac{\\cos\\alpha}{\\sin\\alpha} = \\dfrac{\\sin^2\\alpha + \\cos^2\\alpha}{\\sin\\alpha\\cos\\alpha}")}.`, `Thay tích vừa tìm.`, [ask === "hieu2" ? `${M("1 - " + VN(+(s0 * s0 - 1).toFixed(4)) + " = " + VN(+(2 - s0 * s0).toFixed(4)))}.` : `${M("1 : " + VN(+sc.toFixed(5)) + " \\approx " + VN(v.toFixed(4)))}.`])]),
        S(`${M(AS[ask] + " \\approx " + XR(v, 2))}.`, `Làm tròn đến hàng phần trăm.`, `Xét chữ số hàng phần nghìn.`, [`${M(VN(+v.toFixed(5)) + " \\approx " + XR(v, 2))}.`])],
        `${M(AS[ask] + " \\approx " + XR(v, 2))}.`) };
  });
  // 103 biểu thức đồng bậc hai khi biết tang (trắc nghiệm)
  add(9, LTC, "Tính biểu thức đồng bậc hai khi biết tang", SGK + "Luyện tập chung chương IV", r => {
    const [p, q, a1, b1, c1, d1, e1] = GEN(r, () => { const p = R(r, 1, 6), q = R(r, 1, 6); if (p === q || gcd(p, q) !== 1) return 0; const a1 = R(r, 1, 4), b1 = R(r, -4, 4), c1 = R(r, 1, 5), d1 = R(r, 1, 4), e1 = R(r, -4, 5); if (e1 === 0) return 0; const nu = a1 * p * p + b1 * p * q + c1 * q * q, de = d1 * p * p + e1 * q * q; if (de === 0 || nu === 0) return 0; return [p, q, a1, b1, c1, d1, e1]; });
    const nu = a1 * p * p + b1 * p * q + c1 * q * q, de = d1 * p * p + e1 * q * q, t = FT(p, q);
    const co = (k, s0, first) => (k < 0 ? "- " : first ? "" : "+ ") + (Math.abs(k) === 1 ? "" : Math.abs(k)) + s0;
    const tu = `${co(a1, "\\sin^2\\alpha", 1)} ${b1 ? co(b1, "\\sin\\alpha\\cos\\alpha") : ""} ${co(c1, "\\cos^2\\alpha")}`, mau = `${co(d1, "\\sin^2\\alpha", 1)} ${co(e1, "\\cos^2\\alpha")}`;
    const wr1 = [a1 * p * q + b1 * p * q + c1 * q * q, d1 * p * q + e1 * q * q], wr2 = [a1 * p * p + b1 * p * q + c1 * q * q, d1 * p * p + e1 * q * q + 0 * 1].map((x, i) => i === 1 ? d1 * p * p + e1 : x), wr3 = [a1 * p * p + b1 * p + c1, d1 * p * p + e1];
    const a = M(FT(nu, de)), d = D3(a, [wr1, wr2, wr3].filter(w => w[1] !== 0).map(w => M(FT(w[0], w[1]))), k => [M(FT(nu + k, de))]);
    const fig = RT("A", "B", "C", q, p, { an: [["B", "A", "C", "α"]], lb: [["A", "C", String(p)], ["A", "B", String(q)]] });
    return { t: "mc", q: `Cho góc nhọn ${M("\\alpha")} có ${M("\\tan\\alpha = " + t)}. Giá trị của ${M("E = \\dfrac{" + tu + "}{" + mau + "}")} là`, a, d, fig,
      gy: `Chia cả tử và mẫu cho ${M("\\cos^2\\alpha")}.`, c: { k: "m103", p, q, a1, b1, c1, d1, e1 },
      lg: LG(`Tử và mẫu là các biểu thức "đồng bậc hai" theo ${M("\\sin\\alpha, \\cos\\alpha")}; chia cho ${M("\\cos^2\\alpha \\ne 0")} để chỉ còn ${M("\\tan\\alpha")}.`, [
        S(`${M("E = \\dfrac{" + co(a1, "\\tan^2\\alpha", 1) + " " + (b1 ? co(b1, "\\tan\\alpha") : "") + " " + co(c1, "") + (Math.abs(c1) === 1 ? "1" : "") + "}{" + co(d1, "\\tan^2\\alpha", 1) + " " + co(e1, "") + (Math.abs(e1) === 1 ? "1" : "") + "}")}.`, `${M("\\dfrac{\\sin^2\\alpha}{\\cos^2\\alpha} = \\tan^2\\alpha")}, ${M("\\dfrac{\\sin\\alpha\\cos\\alpha}{\\cos^2\\alpha} = \\tan\\alpha")}, ${M("\\dfrac{\\cos^2\\alpha}{\\cos^2\\alpha} = 1")}.`, `Chia từng hạng tử cho ${M("\\cos^2\\alpha")}.`, [`Áp dụng ${M("\\tan\\alpha = \\dfrac{\\sin\\alpha}{\\cos\\alpha}")}.`]),
        S(`${M("E = " + FT(nu, de))}.`, `Thay ${M("\\tan\\alpha = " + t)}, nhân tử và mẫu với ${M(q + "^2 = " + q * q)}.`, `Tính tử, mẫu.`, [`Tử: ${M(a1 + "\\cdot " + p * p + (b1 < 0 ? " - " : " + ") + Math.abs(b1) + "\\cdot " + p * q + " + " + c1 + "\\cdot " + q * q + " = " + nu)}.`, `Mẫu: ${M(d1 + "\\cdot " + p * p + (e1 < 0 ? " - " : " + ") + Math.abs(e1) + "\\cdot " + q * q + " = " + de)}.`, `${M("E = " + FT(nu, de))}.`], `Lỗi hay gặp: chia cho ${M("\\cos\\alpha")} (chỉ bậc một) làm sót hạng tử.`)],
        `Chọn ${M(FT(nu, de))}.`) };
  });
  // 104 bề rộng sông đo từ hai điểm cùng bờ
  add(9, B12, "Bài toán thực tế: đo bề rộng sông từ hai vị trí", SGK + "Bài 12 (Vận dụng – đo khoảng cách)", r => {
    const [d, al, be] = GEN(r, () => { const d = R(r, 30, 300), al = R(r, 25, 75), be = R(r, 25, 75); const w = d / (ct(al) + ct(be)); const k = w >= 100 ? 0 : 1; return al !== be && safe(w, k) && ok4(fx(w, k)) ? [d, al, be] : 0; });
    const w = d / (ct(al) + ct(be)), xa = w * ct(al), kk = w >= 100 ? 0 : 1;
    const fig = FG({ P: { A: [0, 0], B: [d, 0], C: [xa, w], H: [xa, 0] }, poly: [["A", "B", "C"]], seg: [["C", "H", 1]], ra: [["H", "B", "C"]], an: [["A", "B", "C", al + "°"], ["B", "C", "A", be + "°"]], lb: [["A", "B", d + " m"]], op: .25, xp: [[-0.12 * d, w * 1.15], [d * 1.12, -0.05 * w]],
      pre: T => { const p = T([-0.12 * d, w]), q = T([d * 1.12, 0]); return `<rect x="${f1(p[0])}" y="${f1(p[1])}" width="${f1(q[0] - p[0])}" height="${f1(q[1] - p[1])}" fill="#aed6f1" fill-opacity=".45"/>`; } });
    return { t: "num", q: `Hai bạn đứng ở hai điểm A, B trên cùng một bờ sông thẳng, cách nhau ${d} m, cùng nhìn một cây C ở bờ bên kia. Biết ${M("\\widehat{CAB} = " + DG(al))}, ${M("\\widehat{CBA} = " + DG(be))} (như hình). Tính bề rộng của sông, tức khoảng cách CH từ C đến bờ AB (${LT(kk)}, đơn vị mét).`, a: fx(w, kk), fig,
      gy: `Đặt CH = h: AH = h·cot A, BH = h·cot B, AH + BH = ${d}.`, c: { k: "m104", d, al, be },
      lg: LG(`Hai góc A, B nhọn nên H nằm giữa A và B; biểu diễn AH, BH theo h trong hai tam giác vuông tại H.`, [
        S(`${M("AH = h\\cot " + DG(al) + ",\\ BH = h\\cot " + DG(be))}.`, HT_TS, `CH đối, AH (BH) kề góc A (B).`, [`${M("\\cot " + DG(al) + " \\approx " + C4(ct(al)) + ",\\ \\cot " + DG(be) + " \\approx " + C4(ct(be)))}.`]),
        S(`${M("h = \\dfrac{" + d + "}{\\cot " + DG(al) + " + \\cot " + DG(be) + "} \\approx " + XR(w, kk))} (m).`, `AH + HB = AB; giải phương trình bậc nhất.`, `Cộng hai biểu thức.`, [`${M("h(\\cot " + DG(al) + " + \\cot " + DG(be) + ") = " + d)}.`, `${M("h \\approx " + d + " : " + C4(ct(al) + ct(be)) + " \\approx " + VN(w.toFixed(3)))}; làm tròn ${M(XR(w, kk))}.`])],
        `Sông rộng khoảng ${VT(fx(w, kk))} m.`) };
  });
  // 105 thang xoay giữa hai bức tường (trắc nghiệm)
  add(9, B12, "Bài toán thực tế: thang dựa vào hai bức tường", SGK + "Bài 12 (Vận dụng)", r => {
    const [L, al, be] = GEN(r, () => { const L = R(r, 25, 70) / 10, al = R(r, 45, 80), be = R(r, 45, 80); const vs = [L * (cs(al) + cs(be)), L * (sn(al) + sn(be)), L * Math.abs(cs(al) - cs(be)), L * (cs(al) + sn(be))]; return al !== be && safe(vs[0], 1) && new Set(vs.map(z => fx(z, 1))).size === 4 ? [L, al, be] : 0; });
    const x1 = L * cs(al), x2 = L * cs(be), v = x1 + x2, o = z => M(XR(z, 1)) + " m";
    const fig = FG({ P: { A: [0, 0], C: [-x1, L * sn(al)], D: [x2, L * sn(be)], M: [-x1, 0], N: [x2, 0] }, poly: [["A", "M", "C"], ["A", "N", "D"]], op: .15, ra: [["M", "A", "C"], ["N", "A", "D"]], gr: [-x1 * 1.1, x2 * 1.1, 0], xp: [[0, L * 1.02]],
      pre: T => pole(T, [-x1, 0], [-x1, L * 1.02], 6, "#9aa7b8") + pole(T, [x2, 0], [x2, L * 1.02], 6, "#9aa7b8"), ex: T => pole(T, [0, 0], [-x1, L * sn(al)], 3) + pole(T, [0, 0], [x2, L * sn(be)], 3, "#c8a27a"), an: [["A", "C", "M", al + "°", 20], ["A", "N", "D", be + "°", 28]], lp: { A: [0, 1], M: [-1, 1], N: [1, 1] } });
    return { t: "mc", q: `Một con hẻm có hai bức tường thẳng đứng song song. Đặt chân thang dài ${VT(L)} m tại điểm A trên mặt đất giữa hai tường: dựa vào tường bên trái thì thang tạo với mặt đất góc ${M(DG(al))}; giữ nguyên chân thang, xoay sang dựa vào tường bên phải thì tạo với mặt đất góc ${M(DG(be))} (như hình). Khoảng cách giữa hai bức tường (${LT(1)}) là`, a: o(v), d: [o(L * (sn(al) + sn(be))), o(L * Math.abs(cs(al) - cs(be))), o(L * (cs(al) + sn(be)))], fig,
      gy: `Khoảng cách = AM + AN, với AM = L·cos ${al}°, AN = L·cos ${be}°.`, c: { k: "m105", L, al, be, opts: [o(v), o(L * (sn(al) + sn(be))), o(L * Math.abs(cs(al) - cs(be))), o(L * (cs(al) + sn(be)))] },
      lg: LG(`Mỗi lần dựa, thang (cạnh huyền ${VT(L)} m), tường và mặt đất tạo thành tam giác vuông; khoảng cách từ chân thang tới mỗi tường là cạnh kề của góc tạo với mặt đất.`, [
        S(`${M("AM = " + VN(L) + "\\cos " + DG(al) + " \\approx " + C4(x1) + ",\\ AN = " + VN(L) + "\\cos " + DG(be) + " \\approx " + C4(x2))} (m).`, HT_TS, `AM kề góc A trong tam giác AMC; AN kề góc A trong tam giác AND.`, [`${M("\\cos " + DG(al) + " \\approx " + C4(cs(al)) + ",\\ \\cos " + DG(be) + " \\approx " + C4(cs(be)))}.`]),
        S(`${M("MN = AM + AN \\approx " + XR(v, 1))} (m).`, `A nằm giữa M và N.`, `Cộng.`, [`${M(C4(x1) + " + " + C4(x2) + " = " + C4(v))}; làm tròn ${M(XR(v, 1))}.`], `Lỗi hay gặp: dùng sin (sin cho độ cao đầu thang trên tường).`)],
        `Chọn ${M(XR(v, 1))} m.`) };
  });
  // 106 vòng quay mặt trời (đu quay)
  add(9, B12, "Bài toán thực tế: độ cao cabin vòng quay", SGK + "Bài 12 (Vận dụng)", r => {
    const [Rr, H0, ph] = GEN(r, () => { const Rr = R(r, 10, 60), H0 = Rr + R(r, 2, 8), ph = R(r, 20, 160); if (ph === 90) return 0; const v = H0 - Rr * cs(ph); return safe(v, 1) && ok4(fx(v, 1)) && Math.abs(ph - 90) > 5 ? [Rr, H0, ph] : 0; });
    const v = H0 - Rr * cs(ph), big = ph > 90, P0 = [0, H0 - Rr], Q = [Rr * sn(ph), H0 - Rr * cs(ph)], Hh = [0, Q[1]];
    const fig = FG({ P: { O: [0, H0], A: P0, M: Q, H: Hh, G: [0, 0] }, poly: [["O", "H", "M"]], op: .2, seg: [["O", "A", 1], ["O", "M", 0, 1.5], ["A", "G", 1], ["M", "H", 1], ...(big ? [["O", "H", 1]] : [])], ra: [["H", "O", "M"]], an: [["O", "A", "M", ph + "°", 14]], gr: [-Rr * 1.2, Rr * 1.2, 0], dot: ["A", "M"], hide: ["G"],
      pre: T => { const O = T([0, H0]); const rr = Math.abs(T([Rr, 0])[0] - T([0, 0])[0]); return `<circle cx="${f1(O[0])}" cy="${f1(O[1])}" r="${f1(rr)}" fill="none" stroke="${NAVY}" stroke-width="1.4"/>`; }, xp: [[0, H0 + Rr], [-Rr, H0], [Rr, H0]] });
    return { t: "num", q: `Một vòng quay có bán kính ${Rr} m, tâm O cao ${H0} m so với mặt đất. Một cabin xuất phát từ vị trí thấp nhất A rồi quay quanh O một góc ${M(DG(ph))} đến vị trí M (${M("\\widehat{AOM} = " + DG(ph))}). Khi đó cabin ở độ cao bao nhiêu mét so với mặt đất (${LT(1)})?`, a: fx(v, 1), fig,
      gy: big ? `Góc AOM > 90°: M cao hơn tâm O; góc tạo bởi OM và phương ngang là ${ph - 90}°.` : `Hạ MH vuông góc với OA: OH = OM·cos ${ph}°; độ cao = ${H0} − OH.`, c: { k: "m106", Rr, H0, ph },
      lg: LG(`Hạ MH vuông góc với đường thẳng đứng qua O; tính OH trong tam giác OHM vuông tại H rồi suy ra độ cao của M.`, big ? [
        S(`${M("\\widehat{MOH} = 180^\\circ - " + DG(ph) + " = " + DG(180 - ph))} (H nằm trên tia đối của tia OA).`, `Hai góc kề bù có tổng ${M("180^\\circ")}.`, `Góc AOM tù nên M ở phía trên tâm O.`, [`${M("\\widehat{MOH} = " + DG(180 - ph))}.`]),
        S(`${M("OH = " + Rr + "\\cos " + DG(180 - ph) + " \\approx " + C4(-Rr * cs(ph)))} (m).`, HT_TS, `OH kề góc MOH, OM = ${Rr} m là cạnh huyền.`, [`${M("\\cos " + DG(180 - ph) + " \\approx " + C4(cs(180 - ph)))}.`]),
        S(`Độ cao ${M("= " + H0 + " + OH \\approx " + XR(v, 1))} (m).`, `M cao hơn O một đoạn OH.`, `Cộng.`, [`${M(H0 + " + " + C4(-Rr * cs(ph)) + " = " + VN(v.toFixed(4)))}; làm tròn ${M(XR(v, 1))}.`])] : [
        S(`${M("OH = " + Rr + "\\cos " + DG(ph) + " \\approx " + C4(Rr * cs(ph)))} (m).`, HT_TS, `Tam giác OHM vuông tại H: OH kề góc O, OM = ${Rr} m.`, [`${M("\\cos " + DG(ph) + " \\approx " + C4(cs(ph)))}.`]),
        S(`Độ cao ${M("= " + H0 + " - OH \\approx " + XR(v, 1))} (m).`, `M thấp hơn O một đoạn OH.`, `Trừ.`, [`${M(H0 + " - " + C4(Rr * cs(ph)) + " = " + VN(v.toFixed(4)))}; làm tròn ${M(XR(v, 1))}.`], `Kiểm tra lại: điểm thấp nhất cao ${H0 - Rr} m, cao nhất ${H0 + Rr} m.`)],
        `Cabin ở độ cao khoảng ${VT(fx(v, 1))} m.`) };
  });
  // 107 cạnh thứ ba khi biết hai cạnh và góc xen giữa (góc nhọn)
  add(9, LTC, "Tính cạnh thứ ba của tam giác biết hai cạnh và góc xen giữa", SGK + "Luyện tập chung chương IV", r => {
    const n = P(r, NAx("K")), [A, B, C] = n;
    const [c0, b0, Ad] = GEN(r, () => { const c0 = R(r, 4, 30), b0 = R(r, 4, 30), Ad = R(r, 25, 85); if (c0 === b0 || [30, 45, 60].includes(Ad)) return 0; const v = Math.sqrt(c0 * c0 + b0 * b0 - 2 * b0 * c0 * cs(Ad)); return safe(v, 1) && ok4(fx(v, 1)) ? [c0, b0, Ad] : 0; });
    const bk = c0 * sn(Ad), ak = c0 * cs(Ad), kc = b0 - ak, v = Math.hypot(bk, kc);
    const fig = FG({ P: { [A]: [0, 0], [C]: [b0, 0], [B]: [ak, bk], K: [ak, 0] }, poly: [[A, B, C]], seg: [[B, "K", 1]].concat(ak > b0 ? [[C, "K", 1]] : []), ra: [["K", A, B]], an: [[A, C, B, Ad + "°"]], lb: [[A, B, c0 + " cm"], [A, C, b0 + " cm"]] });
    return { t: "num", q: `Cho tam giác ${n.join("")} có ${M(A + B + " = " + c0)} cm, ${M(A + C + " = " + b0)} cm và ${M(HAT(A) + " = " + DG(Ad))}. Tính độ dài ${M(B + C)} (${LT(1)}, đơn vị cm).`, a: fx(v, 1), fig,
      gy: `Kẻ ${B}K vuông góc với ${A}${C}: ${B}K = ${A}${B}·sin ${A}, ${A}K = ${A}${B}·cos ${A}; rồi dùng Pythagore trong tam giác ${B}K${C}.`, c: { k: "m107", c0, b0, Ad },
      lg: LG(`Kẻ đường cao ${B}K xuống đường thẳng ${A}${C} để tạo hai tam giác vuông.`, [
        S(`${M(B + "K = " + c0 + "\\sin " + DG(Ad) + " \\approx " + C4(bk) + ",\\ " + A + "K = " + c0 + "\\cos " + DG(Ad) + " \\approx " + C4(ak))}.`, HT_TS, `Tam giác ${A}K${B} vuông tại K, cạnh huyền ${A}${B}.`, [`${M("\\sin " + DG(Ad) + " \\approx " + C4(sn(Ad)) + ",\\ \\cos " + DG(Ad) + " \\approx " + C4(cs(Ad)))}.`]),
        S(`${M("K" + C + " = |" + b0 + " - " + A + "K| \\approx " + C4(Math.abs(kc)))}.`, ak < b0 ? `K nằm giữa ${A} và ${C}.` : `K nằm ngoài đoạn ${A}${C} (vì ${A}K > ${A}${C}).`, `Trừ độ dài.`, [`${M("K" + C + " \\approx " + C4(Math.abs(kc)))}.`]),
        S(`${M(B + C + " = \\sqrt{" + B + "K^2 + K" + C + "^2} \\approx " + XR(v, 1))} (cm).`, `Định lí Pythagore trong tam giác ${B}K${C} vuông tại K.`, `Bình phương, cộng, khai căn.`, [`${M(C4(bk) + "^2 + " + C4(Math.abs(kc)) + "^2 \\approx " + C4(v * v))}.`, `${M("\\sqrt{" + C4(v * v) + "} \\approx " + VN(v.toFixed(3)))}; làm tròn ${M(XR(v, 1))}.`])],
        `${M(B + C + " \\approx " + XR(v, 1))} cm.`) };
  });
  // 108 tam giác có góc 45° và 30° (giá trị đúng, trắc nghiệm)
  add(9, LTC, "Tam giác có góc 45° và 30°: tính cạnh (giá trị đúng)", SGK + "Luyện tập chung chương IV", r => {
    const n = P(r, NA), [A, B, C] = n, c0 = 2 * R(r, 1, 20), sw = R(r, 0, 1), ask = P(r, ["AC", "BC"]);
    const gB = sw ? 30 : 45, gC = sw ? 45 : 30;
    // AH = c0 sin B ; BH = c0 cos B ; HC = AH cot C ; AC = AH / sin C
    const h = gB === 45 ? `${SQ(c0, 2, 2)}` : `${SQ(c0, 1, 2)}`;
    const ACx = gB === 45 ? sp2(c0, 2, 1, 1) : sp2(c0, 2, 1, 2); // AC = c0 sinB / sinC
    function sp2(a1, r1, b1, d1) { return SQ(a1 * b1, r1, d1); }
    const ACs = gB === 45 ? SQ(c0, 2, 1) : SQ(c0, 2, 2); // B=45,C=30: AC = c0·(√2/2)/(1/2) = c0√2 ; B=30,C=45: AC = (c0/2)/(√2/2) = c0√2/2
    const kk2 = c0 / 2, cf = x => (x === 1 ? "" : x);
    const BCs = gB === 45 ? `${cf(kk2)}(\\sqrt2 + \\sqrt6)` : `${cf(kk2)}(\\sqrt3 + 1)`;
    const BCn = gB === 45 ? c0 * (Math.SQRT2 + Math.sqrt(6)) / 2 : c0 * (Math.sqrt(3) + 1) / 2;
    const ACn = gB === 45 ? c0 * Math.SQRT2 : c0 * Math.SQRT2 / 2;
    const wrongAC = [SQ(c0, 3, 2), SQ(c0, 2, 2), SQ(c0, 3, 1), SQ(2 * c0, 1, 1), SQ(c0, 2, 1)];
    const wrongBC = gB === 45 ? [`${cf(kk2)}(\\sqrt3 + 1)`, `${cf(c0)}(\\sqrt2 + \\sqrt6)`, `${cf(kk2)}(\\sqrt6 - \\sqrt2)`] : [`${cf(kk2)}(\\sqrt2 + \\sqrt6)`, `${cf(c0)}(\\sqrt3 + 1)`, `${cf(kk2)}(\\sqrt3 - 1)`];
    const a = M(ask === "AC" ? ACs : BCs), d = D3(a, SH(r, (ask === "AC" ? wrongAC : wrongBC).map(M)));
    const hn = c0 * sn(gB), bhn = c0 * cs(gB), hcn = hn * ct(gC);
    const fig = FG({ P: { [B]: [0, 0], [C]: [bhn + hcn, 0], [A]: [bhn, hn], H: [bhn, 0] }, poly: [[A, B, C]], seg: [[A, "H", 1]], ra: [["H", C, A]], an: [[B, C, A, gB + "°"], [C, A, B, gC + "°"]], lb: [[A, B, String(c0)]] });
    return { t: "mc", q: `Cho tam giác ${n.join("")} có ${M(A + B + " = " + c0)} cm, ${M(HAT(B) + " = " + DG(gB))}, ${M(HAT(C) + " = " + DG(gC))}. Độ dài cạnh ${M(ask === "AC" ? A + C : B + C)} bằng`, a: a + " cm", d: d.map(x => x + " cm"), fig,
      gy: `Kẻ đường cao ${A}H, dùng giá trị đặc biệt của 30°, 45° trong hai tam giác vuông.`, c: { k: "m108", c0, gB, gC, ask, opts: [a, ...d] },
      lg: LG(`Đường cao ${A}H chia tam giác thành hai tam giác vuông có góc đặc biệt ${gB}° và ${gC}°.`, [
        S(`${M(A + "H = " + c0 + "\\sin " + DG(gB) + " = " + h + ",\\ " + B + "H = " + c0 + "\\cos " + DG(gB) + " = " + (gB === 45 ? SQ(c0, 2, 2) : SQ(c0, 3, 2)))}.`, HT_TS, `Tam giác ${A}H${B} vuông tại H, cạnh huyền ${A}${B} = ${c0}.`, [`${M("\\sin " + DG(gB) + " = " + (gB === 45 ? "\\tfrac{\\sqrt2}{2}" : "\\tfrac12") + ",\\ \\cos " + DG(gB) + " = " + (gB === 45 ? "\\tfrac{\\sqrt2}{2}" : "\\tfrac{\\sqrt3}{2}"))}.`]),
        ask === "AC" ? S(`${M(A + C + " = \\dfrac{" + A + "H}{\\sin " + DG(gC) + "} = " + ACs)} (cm).`, HT_TS + ` (${M(A + "H = " + A + C + "\\sin C")}).`, `Tam giác ${A}H${C} vuông tại H.`, [`${M("\\sin " + DG(gC) + " = " + (gC === 30 ? "\\tfrac12" : "\\tfrac{\\sqrt2}{2}"))}.`, `${M(h + " : " + (gC === 30 ? "\\tfrac12" : "\\tfrac{\\sqrt2}{2}") + " = " + ACs)}.`])
          : S(`${M("H" + C + " = " + A + "H\\cot " + DG(gC) + " = " + (gC === 30 ? SQ(c0, 6, 2) : SQ(c0, 1, 2)) + ",\\ " + B + C + " = " + B + "H + H" + C + " = " + BCs)} (cm).`, HT_TS + ` H nằm giữa ${B} và ${C}.`, `Tam giác ${A}H${C} vuông tại H: ${M("H" + C + " = " + A + "H\\cot C")}.`, [`${M("\\cot " + DG(gC) + " = " + (gC === 30 ? "\\sqrt3" : "1"))}.`, `Cộng ${M(B + "H")} và ${M("H" + C)}.`])],
        `Chọn ${M(ask === "AC" ? ACs : BCs)} cm.`) };
  });
  // 109 đường phân giác của góc vuông
  add(9, BTC, "Độ dài đường phân giác của góc vuông", SGK + "Bài tập cuối chương IV", r => {
    const n = P(r, NAx("D")), [A, B, C] = n;
    const [c0, b0] = GEN(r, () => { const c0 = R(r, 3, 30), b0 = R(r, 3, 30); if (c0 === b0) return 0; const v = b0 * c0 * Math.SQRT2 / (b0 + c0); return safe(v, 1) ? [c0, b0] : 0; });
    const v = b0 * c0 * Math.SQRT2 / (b0 + c0), t = b0 * c0 / (b0 + c0);
    const fig = FG({ P: { [A]: [0, 0], [B]: [c0, 0], [C]: [0, b0], D: [t, t] }, poly: [[A, B, C]], ra: [[A, B, C]], seg: [[A, "D", 0, 1.5]], an: [[A, B, "D", "45°", 20], [A, "D", C, "", 24]], lb: [[A, B, c0 + " cm"], [A, C, b0 + " cm"]] });
    return { t: "num", q: `Cho tam giác ${n.join("")} vuông tại ${A} có ${M(A + B + " = " + c0)} cm, ${M(A + C + " = " + b0)} cm. Tia phân giác của góc ${A} cắt ${B}${C} tại D. Tính độ dài ${M(A + "D")} (${LT(1)}, đơn vị cm).`, a: fx(v, 1), fig,
      gy: `${M("S_{" + A + B + "D} + S_{" + A + "D" + C + "} = S_{" + A + B + C + "}")}, mỗi tam giác nhỏ có góc 45° tại ${A}.`, c: { k: "m109", c0, b0 },
      lg: LG(`Tia phân giác chia góc vuông thành hai góc ${M("45^\\circ")}; tính diện tích hai tam giác ${A}${B}D, ${A}D${C} theo ${A}D (chiều cao từ D tính bằng sin 45°).`, [
        S(`Khoảng cách từ D đến ${A}${B} và đến ${A}${C} đều bằng ${M(A + "D\\sin 45^\\circ = " + A + "D\\cdot\\tfrac{\\sqrt2}{2}")}.`, HT_TS, `Hạ đường vuông góc từ D xuống ${A}${B}: tam giác vuông có cạnh huyền ${A}D, góc 45°.`, [`${M(HAT(B + A + "D") + " = " + HAT("D" + A + C) + " = 45^\\circ")}.`]),
        S(`${M("\\tfrac12\\cdot " + c0 + "\\cdot " + A + "D\\tfrac{\\sqrt2}{2} + \\tfrac12\\cdot " + b0 + "\\cdot " + A + "D\\tfrac{\\sqrt2}{2} = \\tfrac12\\cdot " + c0 + "\\cdot " + b0)}.`, `Diện tích tam giác = ${M("\\tfrac12")} đáy × chiều cao; ${M("S_{" + A + B + C + "} = S_{" + A + B + "D} + S_{" + A + "D" + C + "}")}.`, `Lấy đáy ${A}${B} và ${A}${C}.`, [`${M(A + "D\\cdot\\tfrac{\\sqrt2}{2}(" + c0 + " + " + b0 + ") = " + c0 * b0)}.`]),
        S(`${M(A + "D = \\dfrac{" + c0 * b0 + "\\sqrt2}{" + (c0 + b0) + "} \\approx " + XR(v, 1))} (cm).`, `Giải phương trình bậc nhất.`, `Chia hai vế.`, [`${M(A + "D = \\dfrac{2\\cdot " + c0 * b0 + "}{" + (c0 + b0) + "\\sqrt2} = \\dfrac{" + c0 * b0 + "\\sqrt2}{" + (c0 + b0) + "}")}.`, `${M("\\approx " + VN(v.toFixed(3)))}; làm tròn ${M(XR(v, 1))}.`], `Lỗi hay gặp: nghĩ D là trung điểm ${B}${C} – chỉ đúng khi ${A}${B} = ${A}${C}.`)],
        `${M(A + "D \\approx " + XR(v, 1))} cm.`) };
  });
  // 110 tháp trên đỉnh đồi (trắc nghiệm)
  add(9, B12, "Bài toán thực tế: tháp trên đỉnh đồi", SGK + "Bài 12 (Vận dụng)", r => {
    const [t0, al, be] = GEN(r, () => { const t0 = R(r, 10, 60), al = R(r, 15, 50), be = al + R(r, 5, 18); if (be > 75) return 0; const h = t0 * tn(al) / (tn(be) - tn(al)); const vs = [h, h + t0, t0 * tn(al) / tn(be), t0 / (tn(be) - tn(al))]; return safe(h, 0) && h < 9999 && new Set(vs.map(z => fx(z, 0))).size === 4 ? [t0, al, be] : 0; });
    const h = t0 * tn(al) / (tn(be) - tn(al)), dd = h / tn(al), o = z => M(fx(z, 0)) + " m";
    const fig = FG({ P: { P: [dd, 0], H: [0, 0], B: [0, h], T: [0, h + t0] }, poly: [["H", "P", "B"]], op: .2, seg: [["P", "T", 0, 1.4], ["B", "T", 0, 3]], ra: [["H", "P", "T"]], gr: [-0.3 * dd, dd * 1.1, 0], an: [["P", "H", "B", al + "°", 22], ["P", "H", "T", be + "°", 36]], lb: [["B", "T", t0 + " m"]],
      pre: T => { const pts = [[-0.3 * dd, 0], [-0.1 * dd, h * 0.7], [0, h], [0.15 * dd, h * 0.75], [0.45 * dd, 0]].map(T); return `<polygon points="${pts.map(p => p.map(f1).join(",")).join(" ")}" fill="#a9dfbf" fill-opacity=".6" stroke="#27ae60" stroke-width="1"/>`; }, lp: { H: [-1, 1], B: [-1, 0], T: [-1, 0] } });
    return { t: "mc", q: `Trên đỉnh B của một quả đồi có một tháp BT cao ${t0} m. Từ điểm P trên mặt đất, người ta nhìn chân tháp B với góc nâng ${M(DG(al))} và nhìn đỉnh tháp T với góc nâng ${M(DG(be))} (H là hình chiếu của B trên mặt đất, như hình). Chiều cao BH của quả đồi (${LT(0)}) là`, a: o(h), d: [o(h + t0), o(t0 * tn(al) / tn(be)), o(t0 / (tn(be) - tn(al)))], fig,
      gy: `Đặt PH = x: BH = x·tan ${al}°, TH = x·tan ${be}°, TH − BH = ${t0}.`, c: { k: "m110", t0, al, be, opts: [o(h), o(h + t0), o(t0 * tn(al) / tn(be)), o(t0 / (tn(be) - tn(al)))] },
      lg: LG(`Hai tam giác vuông PHB, PHT có chung cạnh PH = x; lập phương trình theo x, rồi tính BH.`, [
        S(`${M("BH = x\\tan " + DG(al) + ",\\ TH = x\\tan " + DG(be))}.`, HT_TS, `BH, TH đối góc nhìn, PH kề.`, [`${M("\\tan " + DG(al) + " \\approx " + C4(tn(al)) + ",\\ \\tan " + DG(be) + " \\approx " + C4(tn(be)))}.`]),
        S(`${M("x(\\tan " + DG(be) + " - \\tan " + DG(al) + ") = " + t0)}, ${M("x \\approx " + VN(dd.toFixed(3)))}.`, `TH − BH = BT; giải phương trình bậc nhất.`, `Trừ hai biểu thức.`, [`${M("x \\approx " + t0 + " : " + C4(tn(be) - tn(al)) + " \\approx " + VN(dd.toFixed(3)))}.`]),
        S(`${M("BH = x\\tan " + DG(al) + " \\approx " + fx(h, 0))} (m).`, `Thay x.`, `Nhân.`, [`${M(VN(dd.toFixed(3)) + "\\cdot " + C4(tn(al)) + " \\approx " + VN(h.toFixed(2)))}; làm tròn ${fx(h, 0)}.`], `Lỗi hay gặp: trả lời TH (gồm cả tháp).`)],
        `Chọn ${fx(h, 0)} m.`) };
  });
  // 111 drone bay lên rồi bay ngang
  add(9, B12, "Bài toán thực tế: đường bay gấp khúc của drone", GK + "trường TH-THCS Tây Hồ – Hà Nội (Bài 3)", r => {
    const [s1, al, s2] = GEN(r, () => { const s1 = R(r, 20, 200), al = R(r, 15, 70), s2 = R(r, 20, 300); const v = Math.hypot(s1 * cs(al) + s2, s1 * sn(al)); return safe(v, 0) && v < 9999 ? [s1, al, s2] : 0; });
    const x1 = s1 * cs(al), y1 = s1 * sn(al), v = Math.hypot(x1 + s2, y1);
    const fig = FG({ P: { A: [0, 0], B: [x1, y1], C: [x1 + s2, y1], H: [x1 + s2, 0] }, poly: [["A", "H", "C"]], op: .12, seg: [["A", "B", 0, 1.8], ["B", "C", 0, 1.8], ["A", "C", 1], ["C", "H", 1]], ra: [["H", "A", "C"]], gr: [-0.05 * (x1 + s2), (x1 + s2) * 1.08, 0], an: [["A", "H", "B", al + "°", 24]], lb: [["A", "B", s1 + " m"], ["B", "C", s2 + " m"]] });
    return { t: "num", q: `Một drone cất cánh từ điểm A trên mặt đất, bay thẳng lên theo hướng tạo với mặt đất góc ${M(DG(al))} được ${s1} m đến B, sau đó bay theo phương nằm ngang (ra xa A) thêm ${s2} m đến C (như hình). Tính khoảng cách AC (${LT(0)}, đơn vị mét).`, a: fx(v, 0), fig,
      gy: `Tính độ cao và khoảng cách ngang của B; C có cùng độ cao, xa thêm ${s2} m; rồi dùng Pythagore.`, c: { k: "m111", s1, al, s2 },
      lg: LG(`Gọi H là hình chiếu của C trên mặt đất: tam giác AHC vuông tại H; CH bằng độ cao của B, AH = khoảng cách ngang của B + ${s2}.`, [
        S(`Độ cao ${M("= " + s1 + "\\sin " + DG(al) + " \\approx " + C4(y1))}; ngang ${M("= " + s1 + "\\cos " + DG(al) + " \\approx " + C4(x1))} (m).`, HT_TS, `Đoạn AB là cạnh huyền của tam giác vuông có góc ${al}°.`, [`${M("\\sin " + DG(al) + " \\approx " + C4(sn(al)) + ",\\ \\cos " + DG(al) + " \\approx " + C4(cs(al)))}.`]),
        S(`${M("AH \\approx " + C4(x1) + " + " + s2 + " = " + C4(x1 + s2) + ",\\ CH \\approx " + C4(y1))}.`, `BC nằm ngang nên C cao bằng B.`, `Cộng khoảng cách ngang.`, [`${M("AH \\approx " + C4(x1 + s2))} m.`]),
        S(`${M("AC = \\sqrt{AH^2 + CH^2} \\approx " + fx(v, 0))} (m).`, `Định lí Pythagore.`, `Bình phương, cộng, khai căn.`, [`${M("\\sqrt{" + C4((x1 + s2) ** 2) + " + " + C4(y1 * y1) + "} \\approx " + VN(v.toFixed(2)))}; làm tròn ${fx(v, 0)}.`], `Lỗi hay gặp: lấy ${s1} + ${s2} (đường gấp khúc dài hơn đoạn thẳng AC).`)],
        `${M("AC \\approx " + fx(v, 0))} m.`) };
  });
  // 112 tam giác vuông biết chu vi và tang một góc
  add(9, BTC, "Tính cạnh tam giác vuông biết chu vi và tang một góc", SGK + "Bài tập cuối chương IV", r => {
    const n = P(r, NS), [X, Y, Z] = rot(r, n), m = R(r, 0, 1), t = P(r, TRIP.slice(0, 6)), sw = R(r, 0, 1), j = R(r, 1, 6), ask = P(r, ["huyen", "doi", "ke"]);
    const p = sw ? t[1] : t[0], q = sw ? t[0] : t[1], rr = t[2], Pm = (p + q + rr) * j;
    const A0 = ask === "huyen" ? rr * j : ask === "doi" ? p * j : q * j, nm = ask === "huyen" ? sd(Y, Z, n) : ask === "doi" ? sd(X, Z, n) : sd(X, Y, n);
    const fig = RT(X, Y, Z, q, p, { m, an: [[Y, X, Z, ""]] });
    return { t: "num", q: `Cho tam giác ${n.join("")} vuông tại ${X} có ${M("\\tan " + HAT(Y) + " = " + FT(p, q))} và chu vi bằng ${Pm} cm. Tính độ dài ${M(nm)} (cm).`, a: A0, fig,
      gy: `Đặt ${sd(X, Y, n)} = ${q}k, ${sd(X, Z, n)} = ${p}k; cạnh huyền ${rr}k; chu vi ${p + q + rr}k.`, c: { k: "m112", p, q, Pm, ask },
      lg: LG(`Tỉ số tang cho tỉ lệ hai cạnh góc vuông; Pythagore cho cạnh huyền theo cùng tỉ lệ; chu vi xác định k.`, [
        S(`${M(sd(X, Z, n) + " = " + p + "k,\\ " + sd(X, Y, n) + " = " + q + "k\\ (k > 0)")}.`, `${M("\\tan " + HAT(Y) + " = \\dfrac{" + sd(X, Z, n) + "}{" + sd(X, Y, n) + "}")}.`, `Tỉ số ${p} : ${q}.`, [`${M("\\dfrac{" + sd(X, Z, n) + "}{" + sd(X, Y, n) + "} = " + FT(p, q))}.`]),
        S(`${M(sd(Y, Z, n) + " = \\sqrt{(" + p + "k)^2 + (" + q + "k)^2} = " + rr + "k")}.`, `Định lí Pythagore.`, `Thay.`, [`${M((p * p + q * q) + "k^2 = (" + rr + "k)^2")}.`]),
        S(`${M((p + q + rr) + "k = " + Pm)}, ${M("k = " + j)}, ${M(nm + " = " + A0)}.`, `Chu vi = tổng ba cạnh.`, `Giải phương trình bậc nhất.`, [`${M("k = " + Pm + " : " + (p + q + rr) + " = " + j)}.`, `${M(nm + " = " + (ask === "huyen" ? rr : ask === "doi" ? p : q) + "\\cdot " + j + " = " + A0)}.`])],
        `${M(nm + " = " + A0)} cm.`) };
  });
  // 113 hệ thức về đường cao và hình chiếu (trắc nghiệm)
  add(9, BTC, "Hệ thức giữa đường cao, hình chiếu và tỉ số lượng giác", GK + "trường THCS Phú Diễn – Hà Nội (Bài 4c)", r => {
    const n = P(r, NA), [A, B, C] = n, Bd = GEN(r, () => { const v = R(r, 28, 62); return Math.abs(v - 45) > 4 ? v : 0; });
    const TR2 = [[`${A}H`, `${B}${C}\\cdot\\sin ${B}\\cdot\\cos ${B}`], [`${B}H`, `${B}${C}\\cdot\\cos^2 ${B}`], [`${C}H`, `${B}${C}\\cdot\\sin^2 ${B}`], [`${A}H`, `${B}H\\cdot\\tan ${B}`], [`${B}H`, `${A}${B}\\cdot\\cos ${B}`], [`${C}H`, `${A}${C}\\cdot\\sin ${B}`]];
    const FA = [[`${A}H`, `${B}${C}\\cdot\\sin^2 ${B}`], [`${B}H`, `${B}${C}\\cdot\\sin^2 ${B}`], [`${C}H`, `${B}${C}\\cdot\\cos^2 ${B}`], [`${A}H`, `${B}H\\cdot\\cot ${B}`], [`${B}H`, `${A}${B}\\cdot\\sin ${B}`], [`${C}H`, `${A}${C}\\cdot\\cos ${B}`], [`${A}H`, `${B}${C}\\cdot\\tan ${B}`], [`${B}H`, `${A}${C}\\cdot\\cos ${B}`]];
    const cor = P(r, TR2.slice(0, 3)), E = ([l, rr2]) => M(l + " = " + rr2);
    const a = E(cor), d = SH(r, FA).slice(0, 3).map(E);
    const fig = ALT(A, B, C, 6, Bd, { an: [[B, A, C, ""]] });
    const w = cor[0] === A + "H" ? [`${M(A + "H = " + A + B + "\\sin " + B)} (tam giác ${A}H${B}).`, `${M(A + B + " = " + B + C + "\\cos " + B)} (tam giác ${n.join("")}).`, `Nhân lại: ${M(A + "H = " + B + C + "\\sin " + B + "\\cos " + B)}.`] : cor[0] === B + "H" ? [`${M(B + "H = " + A + B + "\\cos " + B)} (tam giác ${A}H${B}).`, `${M(A + B + " = " + B + C + "\\cos " + B)} (tam giác ${n.join("")}).`, `Nhân lại: ${M(B + "H = " + B + C + "\\cos^2 " + B)}.`] : [`${M(C + "H = " + A + C + "\\sin\\widehat{H" + A + C + "} = " + A + C + "\\sin " + B)} (vì ${M(HAT("H" + A + C) + " = " + HAT(B))}).`, `${M(A + C + " = " + B + C + "\\sin " + B)} (tam giác ${n.join("")}).`, `Nhân lại: ${M(C + "H = " + B + C + "\\sin^2 " + B)}.`];
    return { t: "mc", q: `Cho tam giác ${n.join("")} vuông tại ${A}, đường cao ${A}H (như hình). Hệ thức nào sau đây đúng?`, a, d, fig,
      gy: `Viết đoạn cần tính theo một cạnh góc vuông (trong tam giác nhỏ), rồi viết cạnh góc vuông đó theo ${B}${C}.`, c: { k: "m113", opts: [a, ...d], pts: ALTP(A, B, C, 6, Bd), N: [A, B, C] },
      lg: LG(`Dùng hệ thức cạnh – góc hai lần: trong tam giác vuông nhỏ (vuông tại H) và trong tam giác ${n.join("")}.`, [
        S(`Phân tích ${M(cor[0])}.`, HT_TS, `Chọn tam giác vuông tại H chứa ${cor[0]}.`, w),
        S(`${a} đúng.`, `So sánh với các phương án.`, `Các phương án khác đổi nhầm sin↔côsin, tang↔côtang hoặc nhầm cạnh.`, [`Ví dụ ${d[0]} sai.`], `Kiểm tra lại với tam giác cụ thể (bấm máy) nếu cần.`)],
        `Chọn ${a}.`) };
  });
  // 114 hình chiếu của chân đường cao lên cạnh góc vuông
  add(9, BTC, "Hình chiếu của chân đường cao lên cạnh góc vuông", GK + "trường THCS Từ Liêm 2 – Hà Nội (Bài 4b)", r => {
    const n = P(r, NAx("E")), [A, B, C] = n, ask = P(r, ["AE", "HE"]);
    const [c0, b0] = GEN(r, () => { const c0 = R(r, 3, 24), b0 = R(r, 3, 24); if (c0 === b0) return 0; const a2 = c0 * c0 + b0 * b0; const ah = c0 * b0 / Math.sqrt(a2); const v = ask === "AE" ? ah * b0 / Math.sqrt(a2) : ah * c0 / Math.sqrt(a2); return safe(v, 1) && ok4(fx(v, 1)) ? [c0, b0] : 0; });
    const a0 = Math.hypot(c0, b0), Bd = atn(b0 / c0), ah = c0 * b0 / a0, Cd = 90 - Bd, ae = ah * cs(Cd), he = ah * sn(Cd), v = ask === "AE" ? ae : he;
    const pts = ALTP(A, B, C, a0, Bd); const Ap = pts[A], Bp = pts[B]; const u = [(Bp[0] - Ap[0]) / c0, (Bp[1] - Ap[1]) / c0]; pts.E = [Ap[0] + u[0] * ae, Ap[1] + u[1] * ae];
    const fig = FG({ P: pts, poly: [[A, B, C]], seg: [[A, "H", 0, 1.4], ["H", "E", 1]], ra: [[A, B, C], ["H", C, A], ["E", B, "H"]], lb: [[A, B, c0 + " cm"], [A, C, b0 + " cm"]] });
    return { t: "num", q: `Cho tam giác ${n.join("")} vuông tại ${A} có ${M(A + B + " = " + c0)} cm, ${M(A + C + " = " + b0)} cm, đường cao ${A}H. Gọi E là hình chiếu của H trên ${A}${B}. Tính ${M(ask === "AE" ? A + "E" : "HE")} (${LT(1)}, đơn vị cm).`, a: fx(v, 1), fig,
      gy: `${M(HAT("H" + A + B) + " = " + HAT(C))}; trong tam giác ${A}EH vuông tại E: ${ask === "AE" ? `${A}E = ${A}H · cos C` : `HE = ${A}H · sin C`}.`, c: { k: "m114", c0, b0, ask },
      lg: LG(`Tính ${A}H (đường cao), rồi xét tam giác ${A}EH vuông tại E có góc E${A}H bằng góc ${C}.`, [
        S(`${M(B + C + " = \\sqrt{" + (c0 * c0 + b0 * b0) + "},\\ " + A + "H = \\dfrac{" + A + B + "\\cdot " + A + C + "}{" + B + C + "} = \\dfrac{" + c0 * b0 + "}{\\sqrt{" + (c0 * c0 + b0 * b0) + "}} \\approx " + C4(ah))}.`, `Pythagore; ${M(A + "H = " + A + B + "\\sin B")} với ${M("\\sin B = \\dfrac{" + A + C + "}{" + B + C + "}")}.`, `Thay số.`, [`${M(A + "H \\approx " + C4(ah))} cm.`]),
        S(`${M(HAT("E" + A + "H") + " = " + HAT(C))}, ${M("\\cos C = \\dfrac{" + b0 + "}{\\sqrt{" + (c0 * c0 + b0 * b0) + "}},\\ \\sin C = \\dfrac{" + c0 + "}{\\sqrt{" + (c0 * c0 + b0 * b0) + "}}")}.`, `Hai góc cùng phụ với góc ${B}.`, `Trong tam giác ${n.join("")}: cạnh kề góc ${C} là ${A}${C}, cạnh đối là ${A}${B}.`, [`${M(HAT("H" + A + B) + " + " + HAT(B) + " = 90^\\circ = " + HAT(C) + " + " + HAT(B))}.`]),
        S(`${M((ask === "AE" ? A + "E = " + A + "H\\cos C" : "HE = " + A + "H\\sin C") + " \\approx " + XR(v, 1))} (cm).`, HT_TS, `Tam giác ${A}EH vuông tại E, cạnh huyền ${A}H.`, [`${M(C4(ah) + "\\cdot " + C4(ask === "AE" ? cs(Cd) : sn(Cd)) + " \\approx " + VN(v.toFixed(3)))}; làm tròn ${M(XR(v, 1))}.`], ask === "AE" ? `Nhận xét: ${M(A + "E\\cdot " + A + B + " = " + A + "H^2")}.` : "")],
        `${M((ask === "AE" ? A + "E" : "HE") + " \\approx " + XR(v, 1))} cm.`) };
  });
  // 115 chu vi tam giác vuông biết đường cao và một góc
  add(9, B12, "Tính chu vi tam giác vuông biết đường cao và một góc nhọn", GK + "trường TH&THCS Sóc Sơn – Hà Nội (Bài 2a)", r => {
    const n = P(r, NA), [A, B, C] = n;
    const [h, Cd] = GEN(r, () => { const h = R(r, 3, 20), Cd = R(r, 20, 70); if (Cd === 45) return 0; const ac = h / sn(Cd), ab = h / cs(Cd), bc = Math.hypot(ac, ab); const v = ac + ab + bc; return safe(v, 1) && ok4(fx(v, 1)) ? [h, Cd] : 0; });
    const ac = h / sn(Cd), ab = h / cs(Cd), bc = ac / cs(Cd), v = ac + ab + bc;
    const fig = ALT(A, B, C, bc, 90 - Cd, { an: [[C, A, B, Cd + "°"]], lb: [[A, "H", h + " cm"]] });
    return { t: "num", q: `Cho tam giác ${n.join("")} vuông tại ${A} có đường cao ${M(A + "H = " + h)} cm và ${M(HAT(C) + " = " + DG(Cd))}. Tính chu vi tam giác ${n.join("")} (${LT(1)}, đơn vị cm).`, a: fx(v, 1), fig,
      gy: `${A}${C} = ${A}H : sin ${C}; ${A}${B} = ${A}H : sin ${B} (với góc ${B} = ${90 - Cd}°); ${B}${C} = ${A}${C} : cos ${C}.`, c: { k: "m115", h, Cd },
      lg: LG(`${A}H là cạnh góc vuông chung của hai tam giác vuông tại H; tính hai cạnh góc vuông ${A}${B}, ${A}${C} rồi cạnh huyền.`, [
        S(`${M(A + C + " = \\dfrac{" + h + "}{\\sin " + DG(Cd) + "} \\approx " + C4(ac))}.`, HT_TS, `Tam giác ${A}H${C} vuông tại H: ${A}H đối góc ${C}.`, [`${M("\\sin " + DG(Cd) + " \\approx " + C4(sn(Cd)))}.`]),
        S(`${M(A + B + " = \\dfrac{" + h + "}{\\sin " + DG(90 - Cd) + "} \\approx " + C4(ab))}.`, `${M(HAT(B) + " = 90^\\circ - " + DG(Cd) + " = " + DG(90 - Cd))}; ${HT_TS}`, `Tam giác ${A}H${B} vuông tại H: ${A}H đối góc ${B}.`, [`${M("\\sin " + DG(90 - Cd) + " \\approx " + C4(sn(90 - Cd)))}.`]),
        S(`${M(B + C + " = \\dfrac{" + A + C + "}{\\cos " + DG(Cd) + "} \\approx " + C4(bc))}; chu vi ${M("\\approx " + XR(v, 1))} cm.`, HT_TS, `Tam giác ${n.join("")}: ${A}${C} kề góc ${C}.`, [`${M(C4(ac) + " + " + C4(ab) + " + " + C4(bc) + " = " + VN(v.toFixed(4)))}; làm tròn ${M(XR(v, 1))}.`])],
        `Chu vi khoảng ${VT(fx(v, 1))} cm.`) };
  });
  // 116 kéo thả: sắp xếp các góc cho bởi tỉ số lượng giác
  add(9, B11, "So sánh các góc nhọn cho bởi tỉ số lượng giác", SGK + "Bài 11 (Dùng máy tính cầm tay)", r => {
    const tang = R(r, 0, 1), nm = ["x", "y", "z", "t"], fs3 = SH(r, ["sin", "cos", "tan", "cot"]);
    const vals = GEN(r, () => { const v = fs3.map(f => f === "sin" || f === "cos" ? R(r, 10, 95) / 100 : R(r, 20, 400) / 100); const g = v.map((x, i) => fs3[i] === "sin" ? asn(x) : fs3[i] === "cos" ? acs(x) : fs3[i] === "tan" ? atn(x) : atn(1 / x)); const s = g.slice().sort((a1, b1) => a1 - b1); for (let i = 1; i < 4; i++) if (s[i] - s[i - 1] < 3) return 0; return v; });
    const gs = vals.map((x, i) => fs3[i] === "sin" ? asn(x) : fs3[i] === "cos" ? acs(x) : fs3[i] === "tan" ? atn(x) : atn(1 / x));
    const ord = [0, 1, 2, 3].sort((i, j) => tang ? gs[i] - gs[j] : gs[j] - gs[i]);
    const fig = RT("A", "B", "C", 4, 3, { an: [["B", "A", "C", "?"]] });
    return { t: "order", q: `Cho các góc nhọn ${nm.map(M).join(", ")} thoả mãn ${[0, 1, 2, 3].map(i => M("\\" + fs3[i] + " " + nm[i] + " = " + VN(vals[i].toFixed(2)))).join("; ")}. Kéo thả để sắp xếp các góc theo thứ tự ${tang ? "tăng dần" : "giảm dần"}.`, items: ord.map(i => M(nm[i])), fig,
      gy: `Dùng SHIFT sin/cos/tan tìm từng góc (côtang: tan góc = 1 : côtang).`, c: { k: "m116", fs3, vals, tang },
      lg: LG(`Tìm số đo từng góc bằng máy tính rồi so sánh (không so sánh trực tiếp các số ${M(VN(vals[0].toFixed(2)))}, … vì là các tỉ số khác loại).`, [
        S(`Tính các góc.`, `Phím SHIFT sin, SHIFT cos, SHIFT tan cho góc khi biết tỉ số; ${M("\\tan t = \\dfrac{1}{\\cot t}")}.`, `Bấm máy từng góc.`, [0, 1, 2, 3].map(i => `${M(nm[i] + " \\approx " + VN(gs[i].toFixed(2)) + "^\\circ")}.`)),
        S(`${ord.map(i => M(nm[i])).join(tang ? " < " : " > ")}.`, `So sánh số đo góc.`, `Sắp xếp.`, [ord.map(i => VT(gs[i].toFixed(1)) + "°").join(tang ? " < " : " > ")], `Lỗi hay gặp: nghĩ côsin hay côtang lớn thì góc lớn – ngược lại, côsin và côtang lớn thì góc nhỏ.`)],
        `Thứ tự: ${ord.map(i => M(nm[i])).join(tang ? " < " : " > ")}.`) };
  });
  // 117 kéo thả: tam giác vuông có góc 30° với đường cao (giá trị đúng)
  add(9, B12, "Tam giác vuông có góc 30° và đường cao (giá trị đúng)", SGK + "Bài 12 (Ví dụ)", r => {
    const n = P(r, NA), [A, B, C] = n, k = R(r, 1, 12);
    const V = { [A + C]: SQ(2 * k, 1, 1), [A + B]: SQ(2 * k, 3, 1), [A + "H"]: SQ(k, 3, 1), [C + "H"]: SQ(k, 1, 1), [B + "H"]: SQ(3 * k, 1, 1) };
    const keys = SH(r, Object.keys(V)).slice(0, 3);
    const slots = keys.map(x => M(V[x]));
    const extra = [SQ(4 * k, 3, 1), SQ(k, 3, 2), SQ(2 * k, 2, 1), SQ(k, 1, 2), SQ(3 * k, 3, 1)].map(M).filter(x => !slots.includes(x) && !Object.values(V).map(M).includes(x)).slice(0, 3);
    const fig = ALT(A, B, C, 4 * k, 30, { an: [[B, A, C, "30°"]], lb: [[B, C, 4 * k + " cm"]] });
    return { t: "fill", q: `Cho tam giác ${n.join("")} vuông tại ${A} có ${M(HAT(B) + " = 30^\\circ")}, ${M(B + C + " = " + 4 * k)} cm, đường cao ${A}H. Kéo thả (đơn vị cm): ${keys.map((x, i) => M(x + " =") + ` [[${i + 1}]]`).join("; ")}.`, slots, extra, fig,
      gy: `${A}${C} = ${B}${C}·sin 30°, ${A}${B} = ${B}${C}·cos 30°; trong tam giác ${A}H${C} (góc ${C} = 60°): ${C}H = ${A}${C}·cos 60°, ${A}H = ${A}${C}·sin 60°.`, c: { k: "m117", k0: k, keys, N: [A, B, C] },
      lg: LG(`Dùng giá trị đặc biệt: ${M("\\sin 30^\\circ = \\cos 60^\\circ = \\tfrac12")}, ${M("\\cos 30^\\circ = \\sin 60^\\circ = \\tfrac{\\sqrt3}{2}")}.`, [
        S(`${M(A + C + " = " + 4 * k + "\\cdot\\tfrac12 = " + V[A + C] + ",\\ " + A + B + " = " + 4 * k + "\\cdot\\tfrac{\\sqrt3}{2} = " + V[A + B])}.`, HT_TS, `Tam giác ${n.join("")}: ${A}${C} đối, ${A}${B} kề góc ${B}.`, [`${M(A + C + " = " + V[A + C])}, ${M(A + B + " = " + V[A + B])}.`]),
        S(`${M(HAT(C) + " = 60^\\circ")}; ${M(C + "H = " + V[A + C] + "\\cdot\\tfrac12 = " + V[C + "H"] + ",\\ " + A + "H = " + V[A + C] + "\\cdot\\tfrac{\\sqrt3}{2} = " + V[A + "H"])}.`, HT_TS, `Tam giác ${A}H${C} vuông tại H, cạnh huyền ${A}${C}.`, [`${M(C + "H = " + V[C + "H"])}, ${M(A + "H = " + V[A + "H"])}.`]),
        S(`${M(B + "H = " + B + C + " - " + C + "H = " + V[B + "H"])}.`, `H nằm giữa ${B}, ${C}.`, `Trừ.`, [`${M(4 * k + " - " + V[C + "H"] + " = " + V[B + "H"])}.`])],
        keys.map((x, i) => `Ô ${i + 1}: ${M(V[x])}`).join("; ") + ".") };
  });
  // 118 vận tốc máy bay từ hai góc nâng
  add(9, B12, "Bài toán thực tế: vận tốc máy bay từ hai góc nâng", SGK + "Bài 12 (Vận dụng)", r => {
    const [h, al, be, t] = GEN(r, () => { const h = R(r, 5, 30) * 100, al = R(r, 15, 45), be = al + R(r, 8, 30), t = R(r, 5, 30); if (be > 80) return 0; const v = h * (ct(al) - ct(be)) / t * 3.6; return safe(v, 0) && v < 2000 && v > 100 ? [h, al, be, t] : 0; });
    const xa = h * ct(al), xb = h * ct(be), v = (xa - xb) / t * 3.6;
    const fig = FG({ P: { O: [0, 0], A: [xa, h], B: [xb, h], K: [xa, 0], L: [xb, 0] }, hide: ["K", "L"], poly: [["O", "B", "A"]], op: .15, seg: [["O", "A", 0, 1.3], ["O", "B", 0, 1.3], ["A", "K", 1], ["B", "L", 1]], an: [["O", "K", "A", al + "°", 34], ["O", "L", "B", be + "°", 20]], gr: [-0.08 * xa, xa * 1.1, 0], xp: [[xa * 1.08, h]],
      ex: T => [[xa, h], [xb, h]].map(p => { const B = T(p); return `<polygon points="${f1(B[0] - 9)},${f1(B[1] + 2)} ${f1(B[0] + 9)},${f1(B[1] - 2)} ${f1(B[0] - 6)},${f1(B[1] - 4)}" fill="#34495e"/>`; }).join("") + man(T, [0, 0], h * 0.08) });
    return { t: "num", q: `Một máy bay bay theo phương nằm ngang ở độ cao ${h} m, hướng về phía người quan sát O đứng trên mặt đất. Lúc đầu O nhìn máy bay (vị trí A) với góc nâng ${M(DG(al))}; sau ${t} giây, góc nâng là ${M(DG(be))} (vị trí B). Tính vận tốc máy bay theo km/h (${LT(0)}; bỏ qua chiều cao người quan sát).`, a: fx(v, 0), fig,
      gy: `Khoảng cách ngang từ O tới hình chiếu của A, B: h·cot ${al}°, h·cot ${be}°; AB là hiệu; vận tốc = AB : ${t} (m/s), nhân 3,6 ra km/h.`, c: { k: "m118", h, al, be, t },
      lg: LG(`Gọi K, L là hình chiếu của A, B trên mặt đất: AB = KL = OK − OL; mỗi đoạn tính trong một tam giác vuông có cạnh đối bằng độ cao ${h} m.`, [
        S(`${M("OK = " + h + "\\cot " + DG(al) + " \\approx " + VN(xa.toFixed(2)) + ",\\ OL = " + h + "\\cot " + DG(be) + " \\approx " + VN(xb.toFixed(2)))} (m).`, HT_TS, `AK = BL = ${h} m đối góc nâng; OK, OL kề.`, [`${M("\\cot " + DG(al) + " \\approx " + C4(ct(al)) + ",\\ \\cot " + DG(be) + " \\approx " + C4(ct(be)))}.`]),
        S(`${M("AB = OK - OL \\approx " + VN((xa - xb).toFixed(2)))} m; ${M("v \\approx \\dfrac{" + VN((xa - xb).toFixed(2)) + "}{" + t + "} \\approx " + VN(((xa - xb) / t).toFixed(3)))} m/s.`, `Vận tốc = quãng đường : thời gian.`, `ABLK là hình chữ nhật nên AB = KL.`, [`${M(VN((xa - xb).toFixed(2)) + " : " + t + " \\approx " + VN(((xa - xb) / t).toFixed(3)))} m/s.`]),
        S(`${M("v \\approx " + VN(((xa - xb) / t).toFixed(3)) + "\\cdot 3{,}6 \\approx " + fx(v, 0))} km/h.`, `${M("1\\text{ m/s} = 3{,}6\\text{ km/h}")}.`, `Nhân 3,6.`, [`${M("\\approx " + VN(v.toFixed(2)))}; làm tròn ${fx(v, 0)}.`])],
        `Vận tốc khoảng ${fx(v, 0)} km/h.`) };
  });
  // 119 đúng/sai: biết tan + cot, suy ra sin·cos
  add(9, LTC, "Biết tan α + cot α, xét giá trị sin α · cos α", SGK + "Luyện tập chung chương IV", r => {
    const [m0, kind] = GEN(r, () => { const m0 = R(r, 21, 80) / 10; const kind = R(r, 0, 2); return [m0, kind]; });
    const tru = 1 / m0, cl = kind === 0 ? tru : kind === 1 ? m0 / 2 : 2 / m0, ok = Math.abs(cl - tru) < 1e-12;
    const clS = kind === 0 ? `\\dfrac{1}{${VN(m0.toFixed(1))}}` : kind === 1 ? `\\dfrac{${VN(m0.toFixed(1))}}{2}` : `\\dfrac{2}{${VN(m0.toFixed(1))}}`;
    const fig = RT("A", "B", "C", 4, 2, { an: [["B", "A", "C", "α"]] });
    return { t: "tf", q: `Cho góc nhọn ${M("\\alpha")} thoả mãn ${M("\\tan\\alpha + \\cot\\alpha = " + VN(m0.toFixed(1)))}. Khẳng định: ${M("\\sin\\alpha\\cdot\\cos\\alpha = " + clS)}.`, a: ok, fig,
      gy: `Quy đồng ${M("\\dfrac{\\sin\\alpha}{\\cos\\alpha} + \\dfrac{\\cos\\alpha}{\\sin\\alpha}")}.`, c: { k: "m119", m0, kind },
      lg: LG(`Viết tang, côtang theo sin, côsin rồi quy đồng, dùng ${M("\\sin^2\\alpha + \\cos^2\\alpha = 1")}.`, [
        S(`${M("\\tan\\alpha + \\cot\\alpha = \\dfrac{\\sin^2\\alpha + \\cos^2\\alpha}{\\sin\\alpha\\cos\\alpha} = \\dfrac{1}{\\sin\\alpha\\cos\\alpha}")}.`, `${M("\\tan\\alpha = \\dfrac{\\sin\\alpha}{\\cos\\alpha},\\ \\cot\\alpha = \\dfrac{\\cos\\alpha}{\\sin\\alpha}")}; ${PYT}.`, `Quy đồng mẫu ${M("\\sin\\alpha\\cos\\alpha")}.`, [`Tử: ${M("\\sin^2\\alpha + \\cos^2\\alpha = 1")}.`]),
        S(`${M("\\sin\\alpha\\cos\\alpha = \\dfrac{1}{" + VN(m0.toFixed(1)) + "}")}.`, `Nghịch đảo hai vế.`, `So sánh với khẳng định.`, [`Khẳng định ${M(clS)} ${ok ? "trùng" : "khác"} với ${M("\\dfrac{1}{" + VN(m0.toFixed(1)) + "}")}.`], `Lưu ý: luôn có ${M("\\tan\\alpha + \\cot\\alpha \\ge 2")} nên dữ kiện hợp lệ.`)],
        `Khẳng định ${ok ? "ĐÚNG" : "SAI"}.`) };
  });
  // 120 tam giác cân: đường cao kẻ từ đỉnh đáy
  add(9, LTC, "Tam giác cân: đường cao kẻ từ một đỉnh ở đáy", SGK + "Luyện tập chung chương IV", r => {
    const [a0, al] = GEN(r, () => { const a0 = R(r, 4, 30), al = 2 * R(r, 10, 40); const v = a0 * cs(al / 2); return al !== 60 && al !== 90 && safe(v, 1) && ok4(fx(v, 1)) ? [a0, al] : 0; });
    const v = a0 * cs(al / 2), hh = a0 / 2 / tn(al / 2), Bp = [0, 0], Cp = [a0, 0], Ap = [a0 / 2, hh];
    const u = [(Ap[0] - Cp[0]), (Ap[1] - Cp[1])], ul = Math.hypot(...u), t = ((Bp[0] - Cp[0]) * u[0] + (Bp[1] - Cp[1]) * u[1]) / ul, K = [Cp[0] + u[0] / ul * t, Cp[1] + u[1] / ul * t];
    const fig = FG({ P: { A: Ap, B: Bp, C: Cp, K }, poly: [["A", "B", "C"]], seg: [["B", "K", 1]], ra: [["K", "C", "B"]], an: [["A", "B", "C", al + "°"]], lb: [["B", "C", a0 + " cm"]] });
    return { t: "num", q: `Cho tam giác ABC cân tại A có ${M("\\widehat{BAC} = " + DG(al))} và ${M("BC = " + a0)} cm. Kẻ đường cao BK (K thuộc AC). Tính BK (${LT(1)}, đơn vị cm).`, a: fx(v, 1), fig,
      gy: `Tính góc C = (180° − ${al}°) : 2; trong tam giác BKC vuông tại K: BK = BC·sin C.`, c: { k: "m120", a0, al },
      lg: LG(`Tìm góc ở đáy của tam giác cân, rồi xét tam giác BKC vuông tại K có cạnh huyền BC.`, [
        S(`${M("\\widehat C = \\dfrac{180^\\circ - " + DG(al) + "}{2} = " + DG(90 - al / 2))}.`, `Tam giác cân có hai góc ở đáy bằng nhau; tổng ba góc bằng ${M("180^\\circ")}.`, `Lấy 180° trừ góc ở đỉnh rồi chia 2.`, [`${M("(180 - " + al + ") : 2 = " + (90 - al / 2))}.`]),
        S(`${M("BK = BC\\sin C = " + a0 + "\\sin " + DG(90 - al / 2) + " \\approx " + XR(v, 1))} (cm).`, HT_TS, `Tam giác BKC vuông tại K: BK đối góc C, BC là cạnh huyền.`, [`${M("\\sin " + DG(90 - al / 2) + " \\approx " + C4(sn(90 - al / 2)))}.`, `${M(a0 + "\\cdot " + C4(sn(90 - al / 2)) + " \\approx " + VN(v.toFixed(3)))}; làm tròn ${M(XR(v, 1))}.`], `Nhận xét: ${M("BK = BC\\cos\\dfrac{\\widehat A}{2}")}.`)],
        `${M("BK \\approx " + XR(v, 1))} cm.`) };
  });
  /* ======================= CẢNH GIỚI 10 – VẬN DỤNG CAO (1) ======================= */
  const NX = [["A", "B", "C"], ["M", "N", "P"], ["P", "Q", "R"], ["I", "K", "L"], ["A", "M", "N"], ["D", "M", "N"], ["A", "P", "Q"], ["O", "P", "Q"]]; // không chứa E, F, H
  const cf = x => (x === 1 ? "" : String(x));
  // 121 tang của góc 15°, 22,5° bằng phép dựng hình (giá trị đúng)
  add(10, BTC, "Tính tỉ số lượng giác của góc 15°, 22,5° bằng phép dựng hình", SGK + "Bài tập cuối chương IV (bài toán mở rộng)", r => {
    const g = P(r, [15, 75, 22.5, 67.5]), f = P(r, ["tan", "cot"]), k = R(r, 1, 30);
    const base = g === 15 || g === 75 ? 15 : 22.5, small = (g === 15 || g === 22.5) === (f === "tan");
    const V = base === 15 ? (small ? "2 - \\sqrt3" : "2 + \\sqrt3") : (small ? "\\sqrt2 - 1" : "\\sqrt2 + 1");
    const W = base === 15 ? ["2 - \\sqrt3", "2 + \\sqrt3", "\\sqrt3 - 1", "2\\sqrt3 - 3", "\\sqrt3 + 1"] : ["\\sqrt2 - 1", "\\sqrt2 + 1", "2 - \\sqrt2", "\\dfrac{\\sqrt2}{2}", "2\\sqrt2 - 1"];
    const fm = e => k === 1 ? e : (e.startsWith("\\dfrac") ? `${k}\\cdot${e}` : `${k}(${e})`);
    const a = M(fm(V)), d = D3(a, SH(r, W.map(fm).map(M)));
    const gs = VT(g), Bg = base === 15 ? 30 : 45, ab = base === 15 ? Math.sqrt(3) : 1, bc = base === 15 ? 2 : Math.SQRT2;
    const fig = FG({ P: { A: [0, 0], B: [ab, 0], C: [0, 1], D: [ab + bc, 0] }, poly: [["A", "B", "C"]], op: .3, seg: [["C", "D", 0, 1.6], ["B", "D", 0, 1.6]], ra: [["A", "B", "C"]], an: [["B", "D", "C", Bg + "°", 16], ["D", "B", "C", base === 15 ? "15°" : "22,5°", 30]], lb: [["A", "C", "1"], ["A", "B", base === 15 ? "√3" : "1"], ["B", "C", base === 15 ? "2" : "√2"]] });
    const sm = base === 15 ? "2 - \\sqrt3" : "\\sqrt2 - 1", bg = base === 15 ? "2 + \\sqrt3" : "\\sqrt2 + 1";
    return { t: "mc", q: `Không dùng máy tính, giá trị của ${M((k === 1 ? "" : k) + "\\" + f + " " + DG(VN(g)))} bằng`, a, d, fig,
      gy: `Dựng tam giác vuông có góc ${Bg}°, kéo dài cạnh góc vuông để được tam giác cân có góc ở đáy bằng ${base === 15 ? "15°" : "22,5°"} (như hình).`, c: { k: "m121", g, f, k0: k, opts: [a, ...d] },
      lg: LG(`Góc ${base === 15 ? "15°" : "22,5°"} bằng nửa góc ${Bg}°: dựng tam giác cân để "chia đôi" góc ${Bg}°.`, [
        S(`Tam giác ABC vuông tại A có ${M("AC = 1,\\ " + HAT("ABC") + " = " + DG(Bg))}: ${M("AB = " + (base === 15 ? "\\sqrt3" : "1") + ",\\ BC = " + (base === 15 ? "2" : "\\sqrt2"))}.`, `Giá trị đặc biệt ${M("\\tan " + DG(Bg) + " = " + (base === 15 ? "\\tfrac{\\sqrt3}{3}" : "1"))} và định lí Pythagore.`, `Chọn AC = 1 cho gọn.`, [`${M("AB = \\dfrac{AC}{\\tan " + DG(Bg) + "} = " + (base === 15 ? "\\sqrt3" : "1"))}.`, `${M("BC = \\sqrt{AB^2 + AC^2} = " + (base === 15 ? "2" : "\\sqrt2"))}.`]),
        S(`Lấy D trên tia đối của tia BA với ${M("BD = BC")}: ${M(HAT("BDC") + " = " + DG(VN(base)))}.`, `Tam giác cân có hai góc ở đáy bằng nhau; góc ngoài bằng tổng hai góc trong không kề.`, `Tam giác BCD cân tại B, góc ngoài tại B là ${M(HAT("ABC") + " = " + DG(Bg))}.`, [`${M(HAT("BDC") + " = " + HAT("BCD") + " = " + DG(Bg) + " : 2 = " + DG(VN(base)))}.`]),
        S(`${M("\\tan " + DG(VN(base)) + " = \\dfrac{AC}{AD} = \\dfrac{1}{" + (base === 15 ? "\\sqrt3 + 2" : "1 + \\sqrt2") + "} = " + sm)}.`, `${M("\\tan\\alpha = \\dfrac{\\text{đối}}{\\text{kề}}")} trong tam giác ACD vuông tại A; trục căn thức ở mẫu.`, `AD = AB + BD.`, [`${M("AD = " + (base === 15 ? "\\sqrt3 + 2" : "1 + \\sqrt2"))}.`, `${M("\\dfrac{1}{" + bg + "} = \\dfrac{" + sm + "}{(" + bg + ")(" + sm + ")} = " + sm)} (mẫu bằng 1).`]),
        S(`${M("\\" + f + " " + DG(VN(g)) + " = " + V)}${k === 1 ? "" : `, nhân ${k}`}.`, `${M("\\cot\\alpha = \\dfrac{1}{\\tan\\alpha}")}; hai góc phụ nhau: ${M("\\tan(90^\\circ - \\alpha) = \\cot\\alpha")}.`, `${g === base ? (f === "tan" ? "Dùng trực tiếp." : "Lấy nghịch đảo.") : `${gs}° = 90° − ${VT(base)}°.`}`, [`${M("\\" + f + " " + DG(VN(g)) + " = " + V)}.`, ...(k === 1 ? [] : [`${M(k + "\\" + f + " " + DG(VN(g)) + " = " + fm(V))}.`])], `Kiểm tra lại: ${M("\\" + f + " " + DG(VN(g)) + " \\approx " + C4(fv(f, g)))}.`)],
        `Chọn ${M(fm(V))}.`) };
  });
  // 122 tam giác vuông có góc 15°: đường cao bằng 1/4 cạnh huyền
  add(10, BTC, "Tam giác vuông có góc 15°: đường cao bằng một phần tư cạnh huyền", SGK + "Bài tập cuối chương IV (bài toán mở rộng)", r => {
    const n = P(r, NAx("M")), [A, B, C] = n, k = R(r, 1, 40), g = P(r, [15, 75]), ask = P(r, ["AH", "S"]);
    const BC = 4 * k, A0 = ask === "AH" ? k : 2 * k * k;
    const fig = ALT(A, B, C, BC, 90 - g, { an: [[C, A, B, g + "°"]], lb: [[B, C, BC + " cm"]], P2: { M: [BC / 2, 0] }, seg: [[A, "H", 0, 1.5], [A, "M", 1]], dot: ["M"] });
    return { t: "num", q: `Cho tam giác ${n.join("")} vuông tại ${A} có ${M(HAT(C) + " = " + DG(g))}, cạnh huyền ${M(B + C + " = " + BC)} cm, đường cao ${A}H. Tính ${ask === "AH" ? `độ dài ${A}H (cm)` : `diện tích tam giác ${n.join("")} (cm²)`} mà không dùng máy tính.`, a: A0, fig,
      gy: `Kẻ trung tuyến ${A}M: ${A}M = M${C} = ${B}${C} : 2, góc ${A}M${B} = 2·${g}° hoặc góc ngoài phù hợp.`, c: { k: "m122", k0: k, g, ask },
      lg: LG(`Trung tuyến ứng với cạnh huyền bằng nửa cạnh huyền nên tam giác ${A}M${C} cân tại M, tạo ra góc ${M("30^\\circ")} để dùng giá trị đặc biệt.`, [
        S(`${M(A + "M = M" + C + " = M" + B + " = " + 2 * k)} (cm).`, `Trong tam giác vuông, trung tuyến ứng với cạnh huyền bằng nửa cạnh huyền.`, `M là trung điểm ${B}${C}.`, [`${M(A + "M = " + BC + " : 2 = " + 2 * k)}.`]),
        S(g === 15 ? `${M(HAT(A + "M" + B) + " = 2\\cdot 15^\\circ = 30^\\circ")}.` : `${M(HAT(A + "M" + C) + " = 2\\cdot " + DG(90 - g) + " = 30^\\circ")} (vì ${M(HAT(B) + " = 15^\\circ")}).`, `Tam giác cân có hai góc đáy bằng nhau; góc ngoài bằng tổng hai góc trong không kề.`, g === 15 ? `Tam giác ${A}M${C} cân tại M, góc ${A}M${B} là góc ngoài tại M.` : `Tam giác ${A}M${B} cân tại M, góc ${A}M${C} là góc ngoài tại M.`, [g === 15 ? `${M(HAT("M" + A + C) + " = " + HAT(C) + " = 15^\\circ")}.` : `${M(HAT("M" + A + B) + " = " + HAT(B) + " = 15^\\circ")}.`, `Góc ngoài ${M("= 15^\\circ + 15^\\circ = 30^\\circ")}.`]),
        S(`${M(A + "H = " + A + "M\\sin 30^\\circ = " + 2 * k + "\\cdot\\tfrac12 = " + k)} (cm).`, HT_TS, `Tam giác ${A}HM vuông tại H, cạnh huyền ${A}M.`, [`${M(A + "H = " + k)}.`]),
        ...(ask === "S" ? [S(`${M("S = \\tfrac12\\cdot " + B + C + "\\cdot " + A + "H = \\tfrac12\\cdot " + BC + "\\cdot " + k + " = " + A0)} (cm²).`, `Diện tích tam giác = ${M("\\tfrac12")} đáy × chiều cao.`, `Đáy ${B}${C}, chiều cao ${A}H.`, [`${M("S = " + A0)}.`])] : [])],
        `${ask === "AH" ? M(A + "H = " + k) + " cm" : "Diện tích bằng " + A0 + " cm²"}.`) };
  });
  // 123 tam giác cân có góc ở đỉnh 36° (giá trị đúng)
  add(10, BTC, "Tam giác cân có góc ở đỉnh 36°", SGK + "Bài tập cuối chương IV (bài toán mở rộng)", r => {
    const k = R(r, 1, 25), ask = P(r, ["BC", "AB"]);
    const a = M(ask === "BC" ? `${cf(k)}(\\sqrt5 - 1)` : `${cf(k)}(\\sqrt5 + 1)`);
    const W = ask === "BC" ? [`${cf(k)}(\\sqrt5 + 1)`, `\\dfrac{${cf(k)}(\\sqrt5 - 1)}{2}`, `${cf(k)}(3 - \\sqrt5)`, `${cf(2 * k)}(\\sqrt5 - 1)`] : [`${cf(k)}(\\sqrt5 - 1)`, `\\dfrac{${cf(k)}(\\sqrt5 + 1)}{2}`, `${cf(k)}(3 + \\sqrt5)`, `${cf(2 * k)}(\\sqrt5 + 1)`];
    const d = D3(a, SH(r, W.map(M)));
    const ab = 1, bc = (Math.sqrt(5) - 1) / 2, hh = Math.sqrt(1 - bc * bc / 4), x = bc;
    const D = [bc / 2 + (0 - bc / 2) * 0 + (bc / 2) * (1 - x) * 0, 0];
    const Ap = [bc / 2, hh], Bp = [0, 0], Cp = [bc, 0], Dp = [Ap[0] + (Cp[0] - Ap[0]) * (x / ab), Ap[1] + (Cp[1] - Ap[1]) * (x / ab)];
    const fig = FG({ P: { A: Ap, B: Bp, C: Cp, D: Dp }, poly: [["A", "B", "C"]], seg: [["B", "D", 0, 1.5]], an: [["A", "B", "C", "36°", 26], ["B", "C", "D", "", 16], ["B", "D", "A", "", 20]], lb: ask === "BC" ? [["A", "B", 2 * k + " cm"]] : [["B", "C", "?"]], H: 190 });
    const given = ask === "BC" ? `${M("AB = AC = " + 2 * k)} cm` : `${M("BC = " + 2 * k)} cm`;
    return { t: "mc", q: `Cho tam giác ABC cân tại A có ${M("\\widehat A = 36^\\circ")} và ${given}. Độ dài ${ask === "BC" ? "cạnh đáy BC" : "cạnh bên AB"} bằng`, a: a + " cm", d: d.map(z => z + " cm"), fig,
      gy: `Kẻ phân giác BD của góc B: các tam giác ABD, BCD đều cân; tam giác BCD đồng dạng với tam giác ABC.`, c: { k: "m123", k0: k, ask, opts: [a, ...d] },
      lg: LG(`Góc ở đáy bằng 72°; phân giác BD tạo ra hai tam giác cân và một cặp tam giác đồng dạng, dẫn tới một phương trình đưa về dạng bình phương.`, [
        S(`${M("\\widehat B = \\widehat C = 72^\\circ")}; BD là phân giác: ${M(HAT("ABD") + " = " + HAT("DBC") + " = 36^\\circ")}, ${M(HAT("BDC") + " = 72^\\circ")}.`, `Tổng ba góc tam giác bằng 180°; tính chất tia phân giác.`, `Tính lần lượt các góc.`, [`${M("\\widehat B = (180^\\circ - 36^\\circ) : 2 = 72^\\circ")}.`, `${M(HAT("BDC") + " = 180^\\circ - 36^\\circ - 72^\\circ = 72^\\circ")}.`]),
        S(`Đặt ${ask === "BC" ? `${M("BC = x")}, ${M("AB = " + 2 * k)}` : `${M("AB = x")}, ${M("BC = " + 2 * k)}`}: ${M("AD = BD = BC")}, ${M("DC = AB - BC")}.`, `Tam giác ABD cân tại D (hai góc 36°), tam giác BCD cân tại B (hai góc 72°).`, `Suy ra các đoạn bằng nhau.`, [`${M("AD = BD")} và ${M("BD = BC")}.`]),
        S(ask === "BC" ? `${M("\\dfrac{BC}{AB} = \\dfrac{DC}{BC}")}: ${M("x^2 = " + 2 * k + "(" + 2 * k + " - x)")}.` : `${M("\\dfrac{BC}{AB} = \\dfrac{DC}{BC}")}: ${M(4 * k * k + " = x(x - " + 2 * k + ")")}.`, `Tam giác BCD đồng dạng với tam giác ABC (g.g: chung góc C, ${M(HAT("CBD") + " = " + HAT("A") + " = 36^\\circ")}).`, `Lập tỉ số cạnh tương ứng.`, [ask === "BC" ? `${M("x^2 + " + 2 * k + "x = " + 4 * k * k)}.` : `${M("x^2 - " + 2 * k + "x = " + 4 * k * k)}.`]),
        S(ask === "BC" ? `${M("(x + " + k + ")^2 = " + 5 * k * k)}, ${M("x = " + k + "\\sqrt5 - " + k + " = " + a.slice(1, -1))}.` : `${M("(x - " + k + ")^2 = " + 5 * k * k)}, ${M("x = " + k + " + " + k + "\\sqrt5 = " + a.slice(1, -1))}.`, `Thêm ${M(k * k)} vào hai vế để được bình phương; ${M("X^2 = m\\ (m > 0)")} có nghiệm dương ${M("X = \\sqrt m")}.`, `Chọn nghiệm dương phù hợp.`, [ask === "BC" ? `${M("x^2 + " + 2 * k + "x + " + k * k + " = " + 5 * k * k)}.` : `${M("x^2 - " + 2 * k + "x + " + k * k + " = " + 5 * k * k)}.`, `${M((ask === "BC" ? "x + " : "x - ") + k + " = " + k + "\\sqrt5")} (vì vế trái dương).`], `Kiểm tra lại: đường cao từ A chia đôi BC và góc A thành hai góc 18°, nên ${ask === "BC" ? M("BC = 2\\cdot " + 2 * k + "\\sin 18^\\circ \\approx " + C4(4 * k * sn(18))) + ", khớp với " + M("x \\approx " + C4(k * (Math.sqrt(5) - 1))) : M("AB = \\dfrac{" + k + "}{\\sin 18^\\circ} \\approx " + C4(k / sn(18))) + ", khớp với " + M("x \\approx " + C4(k * (Math.sqrt(5) + 1)))}.`)],
        `Chọn ${a} cm.`) };
  });
  // 124 cạnh thứ ba khi góc xen giữa bằng 60° hoặc 120° (giá trị đúng)
  add(10, BTC, "Tính cạnh thứ ba khi góc xen giữa bằng 60° hoặc 120°", SGK + "Bài tập cuối chương IV (bài toán mở rộng)", r => {
    const n = P(r, NAx("K")), [A, B, C] = n, g = P(r, [60, 120]);
    const [b0, c0, v] = GEN(r, () => { const b0 = R(r, 2, 40), c0 = R(r, 2, 40); if (b0 === c0) return 0; const s2 = b0 * b0 + c0 * c0 + (g === 120 ? 1 : -1) * b0 * c0; const v = Math.round(Math.sqrt(s2)); return v * v === s2 ? [b0, c0, v] : 0; });
    const ak = g === 60 ? c0 / 2 : -c0 / 2, bk = c0 * Math.sqrt(3) / 2;
    const fig = FG({ P: { [A]: [0, 0], [C]: [b0, 0], [B]: [ak, bk], K: [ak, 0] }, poly: [[A, B, C]], seg: [[B, "K", 1]].concat(g === 120 ? [[A, "K", 1]] : []), ra: [["K", C, B]], an: [[A, C, B, g + "°", 14]].concat(g === 120 ? [[A, "K", B, "60°", 26]] : []), lb: [[A, B, String(c0)], [A, C, String(b0)]] });
    return { t: "num", q: `Cho tam giác ${n.join("")} có ${M(A + B + " = " + c0)} cm, ${M(A + C + " = " + b0)} cm và ${M(HAT("B" + A + "C").replace("B", B).replace("C", C) + " = " + DG(g))}. Tính độ dài ${M(B + C)} (cm).`, a: v, fig,
      gy: `Kẻ ${B}K vuông góc với đường thẳng ${A}${C}${g === 120 ? " (K nằm trên tia đối của tia " + A + C + ", góc " + B + A + "K = 60°)" : ""}; dùng giá trị đặc biệt của 60°.`, c: { k: "m124", b0, c0, g },
      lg: LG(`Hạ đường vuông góc ${B}K xuống đường thẳng ${A}${C} để có tam giác vuông với góc ${M("60^\\circ")}, rồi dùng định lí Pythagore.`, [
        S(`${g === 120 ? M(HAT(B + A + "K") + " = 180^\\circ - 120^\\circ = 60^\\circ") + "; " : ""}${M(A + "K = " + c0 + "\\cos 60^\\circ = " + VN(c0 / 2) + ",\\ " + B + "K = " + c0 + "\\sin 60^\\circ = " + SQ(c0, 3, 2))}.`, HT_TS + ` ${M("\\cos 60^\\circ = \\tfrac12,\\ \\sin 60^\\circ = \\tfrac{\\sqrt3}{2}")}.`, g === 120 ? `Góc ${A} tù nên K nằm ngoài đoạn ${A}${C}, phía ${A}; góc kề bù với góc ${A} bằng 60°.` : `Góc ${A} = 60° nhọn.`, [`Tam giác ${A}K${B} vuông tại K, cạnh huyền ${A}${B} = ${c0}.`]),
        S(`${M("K" + C + " = " + (g === 120 ? b0 + " + " + VN(c0 / 2) + " = " + VN(b0 + c0 / 2) : "|" + b0 + " - " + VN(c0 / 2) + "| = " + VN(Math.abs(b0 - c0 / 2))))}.`, g === 120 ? `${A} nằm giữa K và ${C}.` : `K nằm trên đường thẳng ${A}${C}.`, `Cộng (trừ) độ dài.`, [`${M("K" + C + " = " + VN(Math.abs(b0 - ak)))}.`]),
        S(`${M(B + C + "^2 = " + B + "K^2 + K" + C + "^2 = " + VN(3 * c0 * c0 / 4) + " + " + VN((b0 - ak) ** 2) + " = " + v * v)}, ${M(B + C + " = " + v)}.`, `Định lí Pythagore trong tam giác ${B}K${C} vuông tại K.`, `Tính rồi khai căn.`, [`${M("\\left(" + SQ(c0, 3, 2) + "\\right)^2 = " + VN(3 * c0 * c0 / 4))}.`, `${M("\\sqrt{" + v * v + "} = " + v)}.`], `Nhận xét: ${M(B + C + "^2 = " + b0 + "^2 + " + c0 + "^2 " + (g === 120 ? "+" : "-") + " " + b0 + "\\cdot " + c0)}.`)],
        `${M(B + C + " = " + v)} cm.`) };
  });
  // 125 tỉ số diện tích khi kẻ hai đường cao
  add(10, BTC, "Diện tích tam giác tạo bởi hai chân đường cao", SGK + "Bài tập cuối chương IV (bài toán mở rộng)", r => {
    const [S0, al] = GEN(r, () => { const S0 = R(r, 10, 300), al = R(r, 25, 80); const v = S0 * cs(al) ** 2; return ![30, 45, 60].includes(al) && safe(v, 1) && ok4(fx(v, 1)) ? [S0, al] : 0; });
    const v = S0 * cs(al) ** 2, Bd = R(r, 52, 75) <= 180 - al - 15 ? Math.min(R(r, 52, 75), 170 - al - 52) : 55, Bx = Math.max(Bd, 90 - al / 2 - 10 > 20 ? 90 - al / 2 : 60);
    const Bg = Math.min(85, Math.max(95 - al, (180 - al) / 2 - 10)), Cg = 180 - al - Bg;
    const Ap = [0, 0], AC = 1, Cp = [AC, 0], AB = sn(Cg) / sn(Bg), Bp = [AB * cs(al), AB * sn(al)];
    const Dp = [AB * cs(al), 0].map((x, i) => i ? 0 : AB * cs(al)), Ep = [AC * cs(al) * cs(al), AC * cs(al) * sn(al)];
    const fig = FG({ P: { A: Ap, B: Bp, C: Cp, D: [Bp[0], 0], E: Ep }, poly: [["A", "B", "C"], ["A", "D", "E"]], seg: [["B", "D", 1], ["C", "E", 1], ["D", "E", 0, 1.4]], ra: [["D", "C", "B"], ["E", "B", "C"]], an: [["A", "C", "B", al + "°", 22]] });
    return { t: "num", q: `Cho tam giác nhọn ABC có ${M("\\widehat{BAC} = " + DG(al))} và diện tích bằng ${S0} cm². Kẻ các đường cao BD (D thuộc AC) và CE (E thuộc AB). Tính diện tích tam giác ADE (${LT(1)}, đơn vị cm²).`, a: fx(v, 1), fig,
      gy: `AD = AB·cos A, AE = AC·cos A nên tam giác ADE đồng dạng tam giác ABC với tỉ số cos A.`, c: { k: "m125", S0, al },
      lg: LG(`Chứng minh tam giác ADE đồng dạng với tam giác ABC theo tỉ số ${M("\\cos A")}; tỉ số diện tích bằng bình phương tỉ số đồng dạng.`, [
        S(`${M("AD = AB\\cos A,\\ AE = AC\\cos A")}.`, HT_TS, `Tam giác ABD vuông tại D, tam giác ACE vuông tại E, cùng có góc A.`, [`${M("\\dfrac{AD}{AB} = \\dfrac{AE}{AC} = \\cos A")}.`]),
        S(`Tam giác ADE đồng dạng tam giác ABC (c.g.c), tỉ số ${M("k = \\cos " + DG(al))}.`, `Hai tam giác có một góc chung và hai cạnh kề tỉ lệ thì đồng dạng (Toán 8).`, `Chung góc A, ${M("\\dfrac{AD}{AB} = \\dfrac{AE}{AC}")}.`, [`Đỉnh D ứng với B, E ứng với C.`]),
        S(`${M("S_{ADE} = S_{ABC}\\cos^2 " + DG(al) + " = " + S0 + "\\cdot " + C4(cs(al) ** 2) + " \\approx " + XR(v, 1))} (cm²).`, `Tỉ số diện tích hai tam giác đồng dạng bằng bình phương tỉ số đồng dạng.`, `${M("\\cos " + DG(al) + " \\approx " + C4(cs(al)))}.`, [`${M("\\cos^2 " + DG(al) + " \\approx " + C4(cs(al) ** 2))}.`, `${M(S0 + "\\cdot " + C4(cs(al) ** 2) + " \\approx " + VN(v.toFixed(3)))}; làm tròn ${M(XR(v, 1))}.`], `Lỗi hay gặp: nhân với ${M("\\cos A")} (quên bình phương).`)],
        `${M("S_{ADE} \\approx " + XR(v, 1))} cm².`) };
  });
  // 126 diện tích lớn nhất của tam giác vuông có cạnh huyền cố định (trắc nghiệm)
  add(10, BTC, "Giá trị lớn nhất của diện tích tam giác vuông có cạnh huyền cho trước", SGK + "Bài tập cuối chương IV (bài toán mở rộng)", r => {
    const a0 = R(r, 4, 150), S0 = a0 * a0 / 4, o = z => M(VN(+z.toFixed(4))) + " cm²";
    const d = [a0 * a0 / 2, a0 * a0 / 8, 3 * a0 * a0 / 16].map(o);
    const fig = FG({ P: { B: [-a0 / 2, 0], C: [a0 / 2, 0], A: [a0 / 2 * cs(130), a0 / 2 * sn(130)], A2: [0, a0 / 2], O: [0, 0] }, poly: [["A", "B", "C"]], seg: [["A2", "B", 1], ["A2", "C", 1], ["A2", "O", 1]], ra: [["A", "B", "C"]], dot: ["O"], lb: [["B", "C", a0 + " cm"]], hide: ["A2"],
      pre: T => { const O = T([0, 0]), rr = Math.abs(T([a0 / 2, 0])[0] - O[0]); return `<path d="M${f1(O[0] - rr)},${f1(O[1])} A${f1(rr)},${f1(rr)} 0 0 1 ${f1(O[0] + rr)},${f1(O[1])}" fill="none" stroke="${NAVY}" stroke-width="1" stroke-dasharray="4 3"/>`; } });
    return { t: "mc", q: `Trong các tam giác ABC vuông tại A có cạnh huyền ${M("BC = " + a0)} cm, tam giác có diện tích lớn nhất có diện tích bằng`, a: o(S0), d, fig,
      gy: `${M("S = \\tfrac12 BC^2\\sin B\\cos B")} và ${M("(\\sin B - \\cos B)^2 \\ge 0")}.`, c: { k: "m126", a0, opts: [o(S0), ...d] },
      lg: LG(`Biểu diễn diện tích theo góc B rồi đánh giá ${M("\\sin B\\cos B \\le \\tfrac12")}.`, [
        S(`${M("S = \\tfrac12 AB\\cdot AC = \\tfrac12\\cdot " + a0 + "\\cos B\\cdot " + a0 + "\\sin B = " + VN(a0 * a0 / 2) + "\\sin B\\cos B")}.`, HT_TS, `AB kề, AC đối góc B.`, [`${M("AB = " + a0 + "\\cos B,\\ AC = " + a0 + "\\sin B")}.`]),
        S(`${M("\\sin B\\cos B \\le \\tfrac12")}, dấu bằng khi ${M("\\sin B = \\cos B")}, tức ${M("\\widehat B = 45^\\circ")}.`, `${M("(\\sin B - \\cos B)^2 \\ge 0")} và ${PYT}.`, `Khai triển.`, [`${M("\\sin^2 B - 2\\sin B\\cos B + \\cos^2 B \\ge 0")}.`, `${M("1 - 2\\sin B\\cos B \\ge 0")}.`]),
        S(`${M("S \\le " + VN(a0 * a0 / 2) + "\\cdot\\tfrac12 = " + VN(S0))}; đạt khi tam giác vuông cân.`, `Kết hợp hai bước.`, `Thay vào.`, [`${M("S_{\\max} = " + VN(S0))} cm².`], `Nhận xét: ${M("S_{\\max} = \\dfrac{BC^2}{4}")} (A là điểm chính giữa nửa đường tròn đường kính BC).`)],
        `Chọn ${M(VN(S0))} cm².`) };
  });
  // 127 giá trị nhỏ nhất của a·tan α + b·cot α
  add(10, BTC, "Giá trị nhỏ nhất của biểu thức chứa tang và côtang", SGK + "Bài tập cuối chương IV (bài toán mở rộng)", r => {
    const [a1, b1] = GEN(r, () => { const a1 = R(r, 1, 80), b1 = R(r, 1, 80); const s = Math.round(Math.sqrt(a1 * b1)); return a1 !== b1 && s * s === a1 * b1 ? [a1, b1] : 0; });
    const s0 = Math.sqrt(a1 * b1), mn = 2 * s0, tv = Math.sqrt(b1 / a1);
    const fig = RT("A", "B", "C", 4, 4 * tv > 12 ? 12 : 4 * tv, { an: [["B", "A", "C", "α"]] });
    return { t: "num", q: `Tìm giá trị nhỏ nhất của biểu thức ${M("P = " + cf(a1) + "\\tan\\alpha + " + cf(b1) + "\\cot\\alpha")} với ${M("\\alpha")} là góc nhọn.`, a: mn, fig,
      gy: `${M("\\tan\\alpha\\cdot\\cot\\alpha = 1")}; dùng ${M("(\\sqrt{x} - \\sqrt{y})^2 \\ge 0")}, tức ${M("x + y \\ge 2\\sqrt{xy}")}.`, c: { k: "m127", a1, b1 },
      lg: LG(`Hai số dương ${M(cf(a1) + "\\tan\\alpha")} và ${M(cf(b1) + "\\cot\\alpha")} có tích không đổi bằng ${a1 * b1}, nên tổng nhỏ nhất khi chúng bằng nhau.`, [
        S(`${M(cf(a1) + "\\tan\\alpha\\cdot " + cf(b1) + "\\cot\\alpha = " + a1 * b1)}.`, `${M("\\tan\\alpha\\cdot\\cot\\alpha = 1")} (vì ${M("\\tfrac{\\text{đối}}{\\text{kề}}\\cdot\\tfrac{\\text{kề}}{\\text{đối}} = 1")}).`, `Nhân hai hạng tử.`, [`Tích ${M("= " + a1 + "\\cdot " + b1 + " = " + a1 * b1)}.`]),
        S(`${M("P \\ge 2\\sqrt{" + a1 * b1 + "} = " + mn)}.`, `Với ${M("x, y > 0")}: ${M("x + y - 2\\sqrt{xy} = (\\sqrt x - \\sqrt y)^2 \\ge 0")}.`, `Áp dụng với ${M("x = " + cf(a1) + "\\tan\\alpha,\\ y = " + cf(b1) + "\\cot\\alpha")}.`, [`${M("P \\ge 2\\sqrt{" + a1 * b1 + "} = 2\\cdot " + s0 + " = " + mn)}.`]),
        S(`Dấu bằng khi ${M(cf(a1) + "\\tan\\alpha = " + cf(b1) + "\\cot\\alpha")}, tức ${M("\\tan\\alpha = " + (Number.isInteger(tv) ? tv : FT(b1 / gcd(b1, s0), s0 / gcd(b1, s0))))}.`, `${M("\\tan^2\\alpha = \\dfrac{" + b1 + "}{" + a1 + "}")}.`, `Kiểm tra có góc nhọn thoả mãn.`, [`${M("\\tan\\alpha = \\sqrt{\\tfrac{" + b1 + "}{" + a1 + "}} \\approx " + C4(tv))}, ${M("\\alpha \\approx " + VN(atn(tv).toFixed(1)) + "^\\circ")} – tồn tại.`], `Lỗi hay gặp: kết luận giá trị nhỏ nhất mà không chỉ ra góc đạt dấu bằng.`)],
        `Giá trị nhỏ nhất của P là ${mn}.`) };
  });
  // 128 bóng của cây trên sườn dốc
  add(10, B12, "Bài toán thực tế: bóng của cây trên sườn dốc", SGK + "Bài 12 (Vận dụng – bài toán mở rộng)", r => {
    const dir = P(r, ["xuong", "len"]);
    const [h, al, be] = GEN(r, () => { const h = R(r, 3, 20), al = R(r, 5, 20), be = R(r, 25, 70); if (be <= al + 10) return 0; const L0 = dir === "xuong" ? h / (cs(al) * tn(be) - sn(al)) : h / (cs(al) * tn(be) + sn(al)); return safe(L0, 1) && ok4(fx(L0, 1)) ? [h, al, be] : 0; });
    const sg = dir === "xuong" ? -1 : 1, L0 = h / (cs(al) * tn(be) + sg * sn(al)), Px = [L0 * cs(al), sg * L0 * sn(al)];
    const fig = FG({ P: { O: [0, 0], T: [0, h], S: Px, K: [Px[0], 0], Sh: [0, Px[1]] }, hide: ["Sh"], poly: [["T", "Sh", "S"]], op: .2, seg: [["O", "K", 1], ["S", "K", 1], ["S", "Sh", 1], ["T", "S", 0, 1.3]].concat(sg < 0 ? [["O", "Sh", 1]] : []), ra: [["K", "O", "S"]], an: [["O", "K", "S", al + "°", 22], ["S", "Sh", "T", be + "°", 26]],
      pre: T => { const a1 = T([-0.2 * L0 * cs(al), -sg * 0.2 * L0 * sn(al)]), b1 = T([L0 * cs(al) * 1.2, sg * L0 * 1.2 * sn(al)]); return `<line x1="${f1(a1[0])}" y1="${f1(a1[1])}" x2="${f1(b1[0])}" y2="${f1(b1[1])}" stroke="${NAVY}" stroke-width="2"/>` + pole(T, [0, 0], [0, h], 5, "#8e5a2b"); },
      xp: [[-0.2 * L0 * cs(al), -sg * 0.2 * L0 * sn(al)], [L0 * cs(al) * 1.2, sg * L0 * 1.2 * sn(al)]], lp: { O: [-1, sg > 0 ? 1 : -1] } });
    return { t: "num", q: `Một cây cao ${h} m mọc thẳng đứng tại O trên một sườn dốc nghiêng ${M(DG(al))} so với phương nằm ngang. Tia nắng tạo với phương nằm ngang góc ${M(DG(be))} và bóng cây đổ ${dir === "xuong" ? "xuống" : "lên"} phía ${dir === "xuong" ? "dưới" : "trên"} dốc (theo mặt dốc). Tính chiều dài bóng cây OS trên mặt dốc (${LT(1)}, đơn vị mét).`, a: fx(L0, 1), fig,
      gy: `Gọi OS = L: S cách O theo phương ngang L·cos ${al}°, ${dir === "xuong" ? "thấp hơn" : "cao hơn"} O một đoạn L·sin ${al}°; từ đỉnh cây xuống S, tia nắng "đi xuống" (độ chênh cao) = (khoảng cách ngang)·tan ${be}°.`, c: { k: "m128", h, al, be, dir },
      lg: LG(`Chia thành các tam giác vuông với phương nằm ngang: tam giác do mặt dốc tạo ra và tam giác do tia nắng tạo ra có chung cạnh nằm ngang.`, [
        S(`Khoảng cách ngang từ O đến S: ${M("L\\cos " + DG(al))}; độ chênh cao: ${M("L\\sin " + DG(al))}.`, HT_TS, `Mặt dốc OS là cạnh huyền của tam giác vuông có góc ${al}°.`, [`${M("\\cos " + DG(al) + " \\approx " + C4(cs(al)) + ",\\ \\sin " + DG(al) + " \\approx " + C4(sn(al)))}.`]),
        S(`Đỉnh cây T cao hơn S: ${M(h + (dir === "xuong" ? " + " : " - ") + "L\\sin " + DG(al) + " = L\\cos " + DG(al) + "\\cdot\\tan " + DG(be))}.`, HT_TS + ` (cạnh đối = cạnh kề × tang).`, `Tam giác vuông do tia nắng TS, phương thẳng đứng qua T và phương ngang qua S.`, [`Cạnh kề (ngang) ${M("L\\cos " + DG(al))}, cạnh đối (chênh cao) bằng ${M(h + (dir === "xuong" ? " + " : " - ") + "L\\sin " + DG(al))}.`]),
        S(`${M("L = \\dfrac{" + h + "}{\\cos " + DG(al) + "\\tan " + DG(be) + (dir === "xuong" ? " - " : " + ") + "\\sin " + DG(al) + "} \\approx " + XR(L0, 1))} (m).`, `Giải phương trình bậc nhất ẩn L.`, `Gom các hạng tử chứa L.`, [`Mẫu ${M("\\approx " + C4(cs(al) * tn(be) + sg * sn(al)))}.`, `${M("L \\approx " + h + " : " + C4(cs(al) * tn(be) + sg * sn(al)) + " \\approx " + VN(L0.toFixed(3)))}; làm tròn ${M(XR(L0, 1))}.`], `Kiểm tra lại: nếu dốc nằm ngang (0°) thì ${M("L = h\\cot\\beta")} như bài toán quen thuộc.`)],
        `Bóng cây dài khoảng ${VT(fx(L0, 1))} m.`) };
  });
  // 129 diện tích hình chữ nhật tạo bởi các hình chiếu của chân đường cao
  add(10, BTC, "Diện tích tứ giác tạo bởi hình chiếu của chân đường cao", GK + "trường THCS Từ Liêm 2 – Hà Nội (Bài 4)", r => {
    const n = P(r, NX), [A, B, C] = n;
    const [c0, b0] = GEN(r, () => { const c0 = R(r, 3, 30), b0 = R(r, 3, 30); if (c0 === b0) return 0; const a2 = c0 * c0 + b0 * b0; const v = Math.pow(b0 * c0, 3) / (a2 * a2); return safe(v, 1) && ok4(fx(v, 1)) ? [c0, b0] : 0; });
    const a2 = c0 * c0 + b0 * b0, a0 = Math.sqrt(a2), ah = b0 * c0 / a0, ae = ah * b0 / a0, af = ah * c0 / a0, v = ae * af, Bd = atn(b0 / c0);
    const pts = ALTP(A, B, C, a0, Bd); const Ap = pts[A], Bp = pts[B], Cp = pts[C];
    pts.E = [Ap[0] + (Bp[0] - Ap[0]) * ae / c0, Ap[1] + (Bp[1] - Ap[1]) * ae / c0]; pts.F = [Ap[0] + (Cp[0] - Ap[0]) * af / b0, Ap[1] + (Cp[1] - Ap[1]) * af / b0];
    const fig = FG({ P: pts, poly: [[A, B, C], [A, "E", "H", "F"]], seg: [[A, "H", 0, 1.4]], ra: [[A, B, C], ["E", B, "H"], ["F", C, "H"], ["H", C, A]], lb: [[A, B, c0 + " cm"], [A, C, b0 + " cm"]] });
    return { t: "num", q: `Cho tam giác ${n.join("")} vuông tại ${A} có ${M(A + B + " = " + c0)} cm, ${M(A + C + " = " + b0)} cm, đường cao ${A}H. Gọi E, F lần lượt là hình chiếu của H trên ${A}${B}, ${A}${C}. Tính diện tích tứ giác ${A}EHF (${LT(1)}, đơn vị cm²).`, a: fx(v, 1), fig,
      gy: `${A}EHF là hình chữ nhật; ${A}E = ${A}H·cos C, ${A}F = ${A}H·cos B.`, c: { k: "m129", c0, b0 },
      lg: LG(`Tứ giác có ba góc vuông là hình chữ nhật; tính hai cạnh ${A}E, ${A}F qua ${A}H và tỉ số lượng giác của các góc ${B}, ${C}.`, [
        S(`${M(A + "H = \\dfrac{" + c0 * b0 + "}{\\sqrt{" + a2 + "}} \\approx " + C4(ah))}.`, `${M(A + "H = " + A + B + "\\sin B")} với ${M("\\sin B = \\dfrac{" + A + C + "}{" + B + C + "}")}; ${M(B + C + " = \\sqrt{" + a2 + "}")} (Pythagore).`, `Thay số.`, [`${M("\\sin B = \\dfrac{" + b0 + "}{\\sqrt{" + a2 + "}}")}.`]),
        S(`${M(A + "E = " + A + "H\\cos C \\approx " + C4(ae) + ",\\ " + A + "F = " + A + "H\\cos B \\approx " + C4(af))}.`, HT_TS + ` ${M(HAT("H" + A + B) + " = " + HAT(C) + ",\\ " + HAT("H" + A + C) + " = " + HAT(B))}.`, `Tam giác ${A}EH vuông tại E, tam giác ${A}FH vuông tại F, cạnh huyền ${A}H.`, [`${M("\\cos C = \\dfrac{" + b0 + "}{\\sqrt{" + a2 + "}},\\ \\cos B = \\dfrac{" + c0 + "}{\\sqrt{" + a2 + "}}")}.`]),
        S(`${M("S_{" + A + "EHF} = " + A + "E\\cdot " + A + "F = \\dfrac{(" + b0 * c0 + ")^3}{" + a2 + "^2} \\approx " + XR(v, 1))} (cm²).`, `Diện tích hình chữ nhật = dài × rộng.`, `Nhân, rút gọn.`, [`${M(C4(ae) + "\\cdot " + C4(af) + " \\approx " + VN(v.toFixed(3)))}; làm tròn ${M(XR(v, 1))}.`], `Nhận xét: ${M("S_{" + A + "EHF} = \\dfrac{" + A + "H^4}{" + A + B + "\\cdot " + A + C + "}")}.`)],
        `Diện tích khoảng ${VT(fx(v, 1))} cm².`) };
  });
  // 130 hệ thức với hình chiếu của chân đường cao (trắc nghiệm)
  add(10, BTC, "Hệ thức về các hình chiếu của chân đường cao", GK + "trường THCS Từ Liêm 2 – Hà Nội (Bài 4b)", r => {
    const n = P(r, NX), [A, B, C] = n, Bd = GEN(r, () => { const v = R(r, 25, 65); return Math.abs(v - 45) > 4 ? v : 0; });
    const TR = [`${A}H^3 = ${B}${C}\\cdot ${B}E\\cdot ${C}F`, `${A}E\\cdot ${A}${B} = ${A}F\\cdot ${A}${C}`, `${A}E\\cdot ${A}${B} = ${A}H^2`, `${B}E\\cdot ${B}${C}\\cdot ${A}${C}^2 = ${A}${B}^4`.replace(/.*/, `${A}F\\cdot ${A}${C} = ${A}H^2`)];
    const FA = [`${A}H^2 = ${B}E\\cdot ${C}F`, `${A}E\\cdot ${A}${C} = ${A}F\\cdot ${A}${B}`, `${A}H^3 = ${A}${B}\\cdot ${B}E\\cdot ${C}F`, `${A}H^2 = ${A}E\\cdot ${A}F`, `${A}H^3 = ${A}${C}\\cdot ${B}E\\cdot ${C}F`];
    const cor = P(r, TR), a = M(cor), d = SH(r, FA).slice(0, 3).map(M);
    const a0 = 6, pts = ALTP(A, B, C, a0, Bd), c0 = a0 * cs(Bd), b0 = a0 * sn(Bd), ah = c0 * sn(Bd), ae = ah * cs(90 - Bd), af = ah * cs(Bd);
    const Ap = pts[A], Bp = pts[B], Cp = pts[C]; pts.E = [Ap[0] + (Bp[0] - Ap[0]) * ae / c0, Ap[1] + (Bp[1] - Ap[1]) * ae / c0]; pts.F = [Ap[0] + (Cp[0] - Ap[0]) * af / b0, Ap[1] + (Cp[1] - Ap[1]) * af / b0];
    const fig = FG({ P: pts, poly: [[A, B, C]], seg: [[A, "H", 0, 1.4], ["H", "E", 1], ["H", "F", 1]], ra: [[A, B, C], ["E", B, "H"], ["F", C, "H"], ["H", C, A]] });
    const idx = TR.indexOf(cor);
    const why = idx === 0 ? [`${M(B + "E = " + B + "H\\cos B,\\ " + B + "H = " + A + B + "\\cos B")} nên ${M(B + "E = " + A + B + "\\cos^2 B")}; tương tự ${M(C + "F = " + A + C + "\\cos^2 C")}.`, `${M(B + "E\\cdot " + C + "F\\cdot " + B + C + " = " + A + B + "\\cdot " + A + C + "\\cdot " + B + C + "\\cdot\\cos^2 B\\cos^2 C")}.`, `Mà ${M("\\cos B = \\dfrac{" + A + B + "}{" + B + C + "},\\ \\cos C = \\dfrac{" + A + C + "}{" + B + C + "}")}, nên tích bằng ${M("\\dfrac{(" + A + B + "\\cdot " + A + C + ")^3}{" + B + C + "^3} = " + A + "H^3")} (vì ${M(A + "H = \\dfrac{" + A + B + "\\cdot " + A + C + "}{" + B + C + "}")}).`]
      : idx === 1 ? [`Trong hai tam giác vuông ${A}EH (vuông tại E) và ${A}H${B} (vuông tại H) chung góc tại ${A}: ${M("\\cos\\widehat{H" + A + B + "} = \\dfrac{" + A + "E}{" + A + "H} = \\dfrac{" + A + "H}{" + A + B + "}")}, nên ${M(A + "E\\cdot " + A + B + " = " + A + "H^2")}.`, `Tương tự với tam giác ${A}FH và ${A}H${C}: ${M(A + "F\\cdot " + A + C + " = " + A + "H^2")}.`, `Suy ra ${M(A + "E\\cdot " + A + B + " = " + A + "F\\cdot " + A + C)}.`]
      : [`Viết ${M("\\cos\\widehat{H" + A + (idx === 2 ? B : C) + "}")} trong hai tam giác vuông: ${M("\\dfrac{" + A + (idx === 2 ? "E" : "F") + "}{" + A + "H} = \\dfrac{" + A + "H}{" + A + (idx === 2 ? B : C) + "}")}.`, `Tam giác ${A}${idx === 2 ? "E" : "F"}H vuông tại ${idx === 2 ? "E" : "F"} và tam giác ${A}H${idx === 2 ? B : C} vuông tại H có chung góc tại ${A}.`, `Suy ra ${M(cor)}.`];
    return { t: "mc", q: `Cho tam giác ${n.join("")} vuông tại ${A}, đường cao ${A}H; E, F lần lượt là hình chiếu của H trên ${A}${B}, ${A}${C} (như hình). Hệ thức nào sau đây đúng?`, a, d, fig,
      gy: `Viết côsin của cùng một góc trong hai tam giác vuông khác nhau rồi nhân chéo.`, c: { k: "m130", opts: [a, ...d], pts, N: [A, B, C] },
      lg: LG(`Mỗi đoạn hình chiếu đều biểu diễn được qua cạnh huyền nhân côsin; nhân/chia các hệ thức này.`, [
        S(`Chứng minh ${a}.`, HT_TS + ` ${M("\\cos\\alpha = \\dfrac{\\text{kề}}{\\text{huyền}}")}.`, `Chọn các tam giác vuông chứa các đoạn trong hệ thức.`, why),
        S(`${a} đúng; các phương án khác sai.`, `Kiểm tra bằng số: đặt ${M(B + C + " = " + a0)}, ${M(HAT(B) + " = " + DG(Bd))}.`, `Tính hai vế bằng máy cho từng phương án.`, [`Với ${d[0]}: hai vế khác nhau.`])],
        `Chọn ${a}.`) };
  });
  // 131 tia sáng phản xạ trên gương phẳng
  add(10, B12, "Bài toán thực tế: tia sáng phản xạ trên gương phẳng", SGK + "Bài 12 (Vận dụng – bài toán mở rộng)", r => {
    const ask = P(r, ["goc", "vitri"]);
    const [h1, h2, d] = GEN(r, () => { const h1 = R(r, 5, 40) / 10, h2 = R(r, 5, 40) / 10, d = R(r, 20, 80) / 10; if (h1 === h2) return 0; const v = ask === "goc" ? atn((h1 + h2) / d) : d * h1 / (h1 + h2); const k = ask === "goc" ? 0 : 2; return safe(v, k) && ok4(fx(v, k)) ? [h1, h2, d] : 0; });
    const x = d * h1 / (h1 + h2), th = atn((h1 + h2) / d), v = ask === "goc" ? th : x, kk = ask === "goc" ? 0 : 2;
    const fig = FG({ P: { A: [0, h1], B: [d, h2], M: [x, 0], P: [0, 0], Q: [d, 0] }, poly: [["A", "P", "M"], ["B", "Q", "M"]], op: .2, seg: [["A", "M", 0, 1.6], ["M", "B", 0, 1.6], ["A", "P", 1], ["B", "Q", 1]], ra: [["P", "A", "M"], ["Q", "B", "M"]], an: [["M", "P", "A", "", 18], ["M", "Q", "B", "", 18]], lb: [["P", "A", VT(h1) + " m"], ["Q", "B", VT(h2) + " m", 1], ["P", "Q", VT(d) + " m"]], gr: [-0.1 * d, d * 1.1, 0] });
    return { t: "num", q: `Một đèn laser đặt tại A cao ${VT(h1)} m so với mặt sàn, chiếu tia sáng tới một gương phẳng đặt nằm trên sàn tại M, tia phản xạ đi tới điểm B cao ${VT(h2)} m trên tường. Chân đường vuông góc hạ từ A và B xuống sàn là P và Q, ${M("PQ = " + VN(d))} m (như hình). Biết góc tới bằng góc phản xạ (tia tới và tia phản xạ tạo với mặt gương hai góc bằng nhau). ${ask === "goc" ? `Tính góc tạo bởi tia sáng và mặt gương (${LTD}).` : `Tính khoảng cách PM (${LT(2)}, đơn vị mét).`}`, a: fx(v, kk), fig,
      gy: `Hai tam giác vuông APM và BQM có góc tại M bằng nhau: ${M("\\tan\\theta = \\dfrac{" + VN(h1) + "}{PM} = \\dfrac{" + VN(h2) + "}{QM}")}.`, c: { k: "m131", h1, h2, d, ask },
      lg: LG(`Gọi ${M("\\theta")} là góc giữa tia sáng và mặt gương: hai tam giác vuông APM, BQM có cùng góc ${M("\\theta")} tại M; dùng tang trong cả hai tam giác.`, [
        S(`${M("PM = \\dfrac{" + VN(h1) + "}{\\tan\\theta},\\ QM = \\dfrac{" + VN(h2) + "}{\\tan\\theta}")}.`, HT_TS, `AP, BQ là cạnh đối; PM, QM là cạnh kề của góc ${M("\\theta")}.`, [`${M("AP = PM\\tan\\theta")} nên ${M("PM = AP : \\tan\\theta")}.`]),
        S(`${M("\\dfrac{" + VN(h1) + " + " + VN(h2) + "}{\\tan\\theta} = " + VN(d))}, ${M("\\tan\\theta = \\dfrac{" + VN(+(h1 + h2).toFixed(1)) + "}{" + VN(d) + "}")}.`, `PM + MQ = PQ.`, `Cộng hai đẳng thức.`, [`${M("\\tan\\theta \\approx " + C4((h1 + h2) / d))}, ${M("\\theta \\approx " + VN(th.toFixed(3)) + "^\\circ")}.`]),
        S(ask === "goc" ? `${M("\\theta \\approx " + DG(fx(th, 0)))}.` : `${M("PM = \\dfrac{" + VN(h1) + "}{\\tan\\theta} = \\dfrac{" + VN(h1) + "\\cdot " + VN(d) + "}{" + VN(+(h1 + h2).toFixed(1)) + "} \\approx " + XR(x, 2))} (m).`, ask === "goc" ? `SHIFT tan rồi làm tròn.` : `Thay ${M("\\tan\\theta")}.`, `Tính.`, [ask === "goc" ? `${M(VN(th.toFixed(4)) + "^\\circ \\approx " + DG(fx(th, 0)))}.` : `${M(VN(x.toFixed(4)) + " \\approx " + XR(x, 2))}.`], `Mẹo nhớ: lấy đối xứng B qua mặt gương thành B'; tia AB' cắt sàn đúng tại M (đường đi ngắn nhất).`)],
        ask === "goc" ? `Góc khoảng ${M(DG(fx(th, 0)))}.` : `${M("PM \\approx " + XR(x, 2))} m.`) };
  });
  // 132 phương trình lượng giác đưa về phương trình tích
  add(10, BTC, "Tìm góc nhọn từ phương trình chứa tỉ số lượng giác", SGK + "Bài tập cuối chương IV (bài toán mở rộng)", r => {
    const f = P(r, ["sin", "cos", "tan", "cot"]), k = R(r, 1, 5);
    const [p, q, m0] = f === "sin" || f === "cos" ? [2, 1, P(r, [1, 2, 3, 4, 5, -1, -2, -3])] : [1, 1, P(r, [0, -1, -2, -3, -4, -5])];
    // k(p s - q)(s - m0) = 0 -> k p s^2 - k(p m0 + q) s + k q m0
    const A2 = k * p, A1 = -k * (p * m0 + q), A0 = k * q * m0;
    const x = f === "sin" ? 30 : f === "cos" ? 60 : 45;
    const tm = (cof, s0, first) => cof === 0 ? "" : (cof < 0 ? "- " : first ? "" : "+ ") + (Math.abs(cof) === 1 && s0 ? "" : Math.abs(cof)) + s0;
    const eq = `${tm(A2, "\\" + f + "^2 x", 1)} ${tm(A1, "\\" + f + " x")} ${tm(A0, "")} = 0`.replace(/\s+/g, " ");
    const fig = RT("A", "B", "C", 4 * cs(x), 4 * sn(x), { an: [["B", "A", "C", "x"]] });
    const root2 = m0, why2 = f === "sin" || f === "cos" ? (m0 >= 1 ? `${M("\\" + f + " x = " + m0)} loại vì với góc nhọn ${M("0 < \\" + f + " x < 1")}` : `${M("\\" + f + " x = " + m0)} loại vì với góc nhọn ${M("\\" + f + " x > 0")}`) : `${M("\\" + f + " x = " + m0)} loại vì với góc nhọn ${M("\\" + f + " x > 0")}`;
    return { t: "num", q: `Tìm góc nhọn x (đơn vị độ) thoả mãn ${M(eq)}.`, a: x, fig,
      gy: `Đặt ${M("t = \\" + f + " x")}, phân tích vế trái thành nhân tử.`, c: { k: "m132", f, A2, A1, A0 },
      lg: LG(`Coi ${M("t = \\" + f + " x")} là ẩn: vế trái là đa thức bậc hai theo t, phân tích thành nhân tử; chú ý điều kiện của tỉ số lượng giác của góc nhọn.`, [
        S(`${M(eq.replace(new RegExp("\\\\" + f + " x", "g"), "t").replace("^2 x", "^2"))}, tức ${M(cf(k) + "(" + (p === 1 ? "" : p) + "t - " + q + ")(t " + (m0 < 0 ? "+ " + -m0 : m0 === 0 ? "" : "- " + m0) + ") = 0")}.`, `Phân tích đa thức thành nhân tử (nhóm hạng tử, Toán 8).`, `Kiểm tra bằng cách nhân lại.`, [`${M(cf(k) + "(" + (p === 1 ? "" : p) + "t - " + q + ")(t " + (m0 < 0 ? "+ " + -m0 : m0 === 0 ? "" : "- " + m0) + ")")} khai triển được đúng vế trái.`]),
        S(`${M("t = " + FT(q, p))} hoặc ${M("t = " + m0)}.`, `Phương trình tích ${M("A\\cdot B = 0")} khi ${M("A = 0")} hoặc ${M("B = 0")}.`, `Giải từng nhân tử.`, [`${M((p === 1 ? "" : p) + "t - " + q + " = 0")} cho ${M("t = " + FT(q, p))}.`, `${M("t " + (m0 < 0 ? "+ " + -m0 : m0 === 0 ? "" : "- " + m0) + " = 0")} cho ${M("t = " + m0)}.`]),
        S(`${why2}; ${M("\\" + f + " x = " + FT(q, p))} cho ${M("x = " + DG(x))}.`, `Giá trị đặc biệt: ${f === "sin" ? M("\\sin 30^\\circ = \\tfrac12") : f === "cos" ? M("\\cos 60^\\circ = \\tfrac12") : M("\\" + f + " 45^\\circ = 1")}.`, `Đối chiếu điều kiện.`, [`${M("x = " + DG(x))}.`], `Lỗi hay gặp: nhận cả nghiệm ${M("t = " + m0)}.`)],
        `${M("x = " + DG(x))}.`) };
  });
  // 133 hình thang cân có đường chéo vuông góc với cạnh bên
  add(10, BTC, "Hình thang cân có đường chéo vuông góc với cạnh bên", SGK + "Bài tập cuối chương IV (bài toán mở rộng)", r => {
    const [a0, al] = GEN(r, () => { const a0 = R(r, 6, 30), al = R(r, 50, 78); if (al === 60) return 0; const ad = a0 * cs(al), h = ad * sn(al), ab = a0 - 2 * ad * cs(al); const v = (a0 + ab) / 2 * h; return ab > 0.5 && safe(v, 1) && ok4(fx(v, 1)) ? [a0, al] : 0; });
    const ad = a0 * cs(al), h = ad * sn(al), x = ad * cs(al), ab = a0 - 2 * x, v = (a0 + ab) / 2 * h;
    const fig = FG({ P: { D: [0, 0], C: [a0, 0], A: [x, h], B: [a0 - x, h], H: [x, 0] }, poly: [["A", "B", "C", "D"]], seg: [["A", "C", 0, 1.4], ["A", "H", 1]], ra: [["A", "D", "C"], ["H", "C", "A"]], an: [["D", "C", "A", al + "°"]], lb: [["D", "C", a0 + " cm"]] });
    return { t: "num", q: `Hình thang cân ABCD (AB // CD) có đáy lớn ${M("CD = " + a0)} cm, ${M("\\widehat{ADC} = " + DG(al))} và đường chéo AC vuông góc với cạnh bên AD. Tính diện tích hình thang (${LT(1)}, đơn vị cm²).`, a: fx(v, 1), fig,
      gy: `Tam giác ACD vuông tại A: AD = CD·cos D; chiều cao AH = AD·sin D; DH = AD·cos D; AB = CD − 2DH.`, c: { k: "m133", a0, al },
      lg: LG(`Khai thác tam giác ACD vuông tại A rồi tam giác AHD vuông tại H (AH là đường cao hình thang).`, [
        S(`${M("AD = " + a0 + "\\cos " + DG(al) + " \\approx " + C4(ad))}.`, HT_TS, `Tam giác ACD vuông tại A, cạnh huyền CD; AD kề góc D.`, [`${M("\\cos " + DG(al) + " \\approx " + C4(cs(al)))}.`]),
        S(`${M("AH = AD\\sin D \\approx " + C4(h) + ",\\ DH = AD\\cos D \\approx " + C4(x))}.`, HT_TS, `Tam giác AHD vuông tại H, cạnh huyền AD.`, [`${M("\\sin " + DG(al) + " \\approx " + C4(sn(al)))}.`]),
        S(`${M("AB = CD - 2DH \\approx " + C4(ab))}; ${M("S = \\dfrac{(AB + CD)\\cdot AH}{2} \\approx " + XR(v, 1))} (cm²).`, `Hình thang cân: hai đoạn ở hai đầu đáy lớn bằng nhau; ${M("S = \\dfrac{(a+b)h}{2}")}.`, `Thay số.`, [`${M("\\dfrac{(" + C4(ab) + " + " + a0 + ")\\cdot " + C4(h) + "}{2} \\approx " + VN(v.toFixed(3)))}; làm tròn ${M(XR(v, 1))}.`], `Lỗi hay gặp: lấy AD làm chiều cao.`)],
        `Diện tích khoảng ${VT(fx(v, 1))} cm².`) };
  });
  // 134 chiều cao tháp đo từ hai tầng của một toà nhà (trắc nghiệm)
  add(10, B12, "Bài toán thực tế: đo chiều cao từ hai tầng của toà nhà", SGK + "Bài 12 (Vận dụng – bài toán mở rộng)", r => {
    const [h1, h2, al, be] = GEN(r, () => { const h1 = R(r, 2, 15), h2 = h1 + R(r, 6, 30), al = R(r, 25, 60), be = R(r, 8, al - 8); const d = (h2 - h1) / (tn(al) - tn(be)), H = h1 + d * tn(al); const vs = [H, d, h2 + d * tn(al), h1 + d * tn(be)]; return safe(H, 0) && H < 9999 && H > h2 && new Set(vs.map(z => fx(z, 0))).size === 4 ? [h1, h2, al, be] : 0; });
    const d = (h2 - h1) / (tn(al) - tn(be)), H = h1 + d * tn(al), o = z => M(fx(z, 0)) + " m";
    const fig = FG({ P: { A: [0, h1], B: [0, h2], T: [d, H], K: [d, h1], L: [d, h2], G: [d, 0] }, hide: ["G"], poly: [["A", "K", "T"]], op: .12, seg: [["B", "T", 0, 1.4], ["B", "L", 1], ["T", "G", 0, 3]], ra: [["K", "A", "T"]], gr: [-0.15 * d, d * 1.1, 0], an: [["A", "K", "T", al + "°", 24], ["B", "L", "T", be + "°", 30]],
      pre: T => { const p = T([-0.12 * d, h2 * 1.1]), q = T([0, 0]); return `<rect x="${f1(p[0])}" y="${f1(p[1])}" width="${f1(q[0] - p[0])}" height="${f1(q[1] - p[1])}" fill="#c9d3e0" stroke="${NAVY}" stroke-width="1"/>`; }, lp: { A: [-1, 0], B: [-1, 0] }, xp: [[-0.12 * d, h2 * 1.1]] });
    return { t: "mc", q: `Từ cửa sổ A ở độ cao ${h1} m của một toà nhà, một người nhìn đỉnh T của tháp phía đối diện với góc nâng ${M(DG(al))}; lên cửa sổ B ở độ cao ${h2} m (cùng phương thẳng đứng với A) thì nhìn đỉnh tháp với góc nâng ${M(DG(be))}. Chiều cao của tháp (${LT(0)}) là`, a: o(H), d: [o(d), o(h2 + d * tn(al)), o(h1 + d * tn(be))], fig,
      gy: `Gọi d là khoảng cách từ toà nhà tới tháp: TK = d·tan ${al}°, TL = d·tan ${be}°, TK − TL = ${h2 - h1}.`, c: { k: "m134", h1, h2, al, be, opts: [o(H), o(d), o(h2 + d * tn(al)), o(h1 + d * tn(be))] },
      lg: LG(`Hai tam giác vuông AKT, BLT có chung khoảng cách ngang d; phần chênh lệch TK − TL chính là khoảng cách AB = ${h2 - h1} m.`, [
        S(`${M("TK = d\\tan " + DG(al) + ",\\ TL = d\\tan " + DG(be))}.`, HT_TS, `TK, TL đối; AK = BL = d kề.`, [`${M("\\tan " + DG(al) + " \\approx " + C4(tn(al)) + ",\\ \\tan " + DG(be) + " \\approx " + C4(tn(be)))}.`]),
        S(`${M("d(\\tan " + DG(al) + " - \\tan " + DG(be) + ") = " + (h2 - h1))}, ${M("d \\approx " + VN(d.toFixed(3)))} m.`, `KL = AB (hình chữ nhật ABLK).`, `Giải phương trình bậc nhất.`, [`${M("d \\approx " + (h2 - h1) + " : " + C4(tn(al) - tn(be)) + " \\approx " + VN(d.toFixed(3)))}.`]),
        S(`Chiều cao tháp ${M("= " + h1 + " + d\\tan " + DG(al) + " \\approx " + fx(H, 0))} (m).`, `Chiều cao = KG + TK, với KG = ${h1} m.`, `Cộng.`, [`${M(h1 + " + " + VN((d * tn(al)).toFixed(3)) + " = " + VN(H.toFixed(3)))}; làm tròn ${fx(H, 0)}.`], `Lỗi hay gặp: trả lời d (khoảng cách) hoặc quên cộng ${h1} m.`)],
        `Chọn ${fx(H, 0)} m.`) };
  });
  // 135 góc giữa đường cao và đường trung tuyến
  add(10, BTC, "Góc giữa đường cao và đường trung tuyến của tam giác vuông", SGK + "Bài tập cuối chương IV (bài toán mở rộng)", r => {
    const n = P(r, NAx("M")), [A, B, C] = n;
    const [c0, b0] = GEN(r, () => { const c0 = R(r, 3, 30), b0 = R(r, 3, 30); if (c0 === b0) return 0; const g = Math.abs(90 - 2 * atn(b0 / c0)); return safe(g, 0) && g > 3 ? [c0, b0] : 0; });
    const Bd = atn(b0 / c0), g = Math.abs(90 - 2 * Bd), a0 = Math.hypot(c0, b0);
    const fig = ALT(A, B, C, a0, Bd, { P2: { M: [a0 / 2, 0] }, seg: [[A, "H", 0, 1.4], [A, "M", 0, 1.4]], an: [[A, "H", "M", "?", 26]], lb: [[A, B, c0 + " cm"], [A, C, b0 + " cm"]], dot: ["M"] });
    return { t: "num", q: `Cho tam giác ${n.join("")} vuông tại ${A} có ${M(A + B + " = " + c0)} cm, ${M(A + C + " = " + b0)} cm, đường cao ${A}H và đường trung tuyến ${A}M. Tính số đo góc ${M(HAT("H" + A + "M"))} (${LTD}).`, a: fx(g, 0), fig,
      gy: `${M(HAT("H" + A + "M") + " = |" + HAT(B) + " - " + HAT(C) + "|")}: dùng tam giác ${A}M cân và góc H${A}${B} = góc ${C}.`, c: { k: "m135", c0, b0 },
      lg: LG(`Trung tuyến ứng với cạnh huyền tạo tam giác cân; góc giữa đường cao và trung tuyến bằng hiệu hai góc nhọn.`, [
        S(`${M("\\tan B = \\dfrac{" + b0 + "}{" + c0 + "}")}, ${M(HAT(B) + " \\approx " + VN(Bd.toFixed(3)) + "^\\circ,\\ " + HAT(C) + " \\approx " + VN((90 - Bd).toFixed(3)) + "^\\circ")}.`, `${M("\\tan\\alpha = \\dfrac{\\text{đối}}{\\text{kề}}")}; hai góc nhọn phụ nhau.`, `SHIFT tan.`, [`${M(HAT(B) + " \\approx " + VN(Bd.toFixed(4)) + "^\\circ")}.`]),
        S(`${M(HAT("M" + A + (Bd > 45 ? C : B)) + " = " + HAT(Bd > 45 ? C : B) + ",\\ " + HAT("H" + A + (Bd > 45 ? C : B)) + " = " + HAT(Bd > 45 ? B : C))}.`, `Trung tuyến ứng với cạnh huyền bằng nửa cạnh huyền nên ${A}M = M${B} = M${C}; hai góc cùng phụ một góc thì bằng nhau.`, `Tam giác ${A}M${Bd > 45 ? C : B} cân tại M; tam giác ${A}H${Bd > 45 ? C : B} vuông tại H.`, [`${M(HAT("H" + A + (Bd > 45 ? C : B)) + " = 90^\\circ - " + HAT(Bd > 45 ? C : B) + " = " + HAT(Bd > 45 ? B : C))}.`]),
        S(`${M(HAT("H" + A + "M") + " = |" + HAT(B) + " - " + HAT(C) + "| \\approx " + DG(fx(g, 0)))}.`, `Tia ${A}H nằm giữa hai tia ${A}M và ${A}${Bd > 45 ? C : B}... cộng góc.`, `Lấy hiệu hai góc.`, [`${M("|" + VN(Bd.toFixed(4)) + " - " + VN((90 - Bd).toFixed(4)) + "| = " + VN(g.toFixed(4)))}; làm tròn ${M(DG(fx(g, 0)))}.`], `Nhận xét: ${M(HAT("H" + A + "M") + " = |90^\\circ - 2" + HAT(B) + "|")}.`)],
        `${M(HAT("H" + A + "M") + " \\approx " + DG(fx(g, 0)))}.`) };
  });
  // 136 đoạn thẳng từ đỉnh góc vuông tạo với cạnh góc vuông một góc cho trước
  add(10, BTC, "Độ dài đoạn thẳng từ đỉnh góc vuông đến cạnh huyền (phương pháp diện tích)", SGK + "Bài tập cuối chương IV (bài toán mở rộng)", r => {
    const n = P(r, NAx("D")), [A, B, C] = n;
    const [c0, b0, al] = GEN(r, () => { const c0 = R(r, 3, 25), b0 = R(r, 3, 25), al = R(r, 15, 75); if (c0 === b0 || al === 45) return 0; const v = b0 * c0 / (c0 * sn(al) + b0 * cs(al)); return safe(v, 1) ? [c0, b0, al] : 0; });
    const v = b0 * c0 / (c0 * sn(al) + b0 * cs(al)), Dp = [v * cs(al), v * sn(al)];
    const fig = FG({ P: { [A]: [0, 0], [B]: [c0, 0], [C]: [0, b0], D: Dp }, poly: [[A, B, C]], ra: [[A, B, C]], seg: [[A, "D", 0, 1.5]], an: [[A, B, "D", al + "°", 20]], lb: [[A, B, c0 + " cm"], [A, C, b0 + " cm"]] });
    return { t: "num", q: `Cho tam giác ${n.join("")} vuông tại ${A} có ${M(A + B + " = " + c0)} cm, ${M(A + C + " = " + b0)} cm. Điểm D thuộc cạnh ${B}${C} sao cho ${M(HAT(B + A + "D") + " = " + DG(al))}. Tính độ dài ${M(A + "D")} (${LT(1)}, đơn vị cm).`, a: fx(v, 1), fig,
      gy: `${M("S_{" + A + B + "D} + S_{" + A + "D" + C + "} = S_{" + A + B + C + "}")}; khoảng cách từ D tới ${A}${B} là ${A}D·sin ${al}°, tới ${A}${C} là ${A}D·cos ${al}°.`, c: { k: "m136", c0, b0, al },
      lg: LG(`Chia tam giác ${n.join("")} thành hai tam giác ${A}${B}D, ${A}D${C}; chiều cao của chúng từ D tính được theo ${A}D nhờ tỉ số lượng giác của góc ${al}° và ${90 - al}°.`, [
        S(`d(D, ${A}${B}) ${M("= " + A + "D\\sin " + DG(al))}, d(D, ${A}${C}) ${M("= " + A + "D\\sin " + DG(90 - al) + " = " + A + "D\\cos " + DG(al))}.`, HT_TS + ` ${M("\\sin(90^\\circ - \\alpha) = \\cos\\alpha")}.`, `Hạ đường vuông góc từ D xuống hai cạnh góc vuông; ${M(HAT("D" + A + C) + " = " + DG(90 - al))}.`, [`Hai tam giác vuông có cạnh huyền ${A}D.`]),
        S(`${M("\\tfrac12\\cdot " + c0 + "\\cdot " + A + "D\\sin " + DG(al) + " + \\tfrac12\\cdot " + b0 + "\\cdot " + A + "D\\cos " + DG(al) + " = \\tfrac12\\cdot " + c0 + "\\cdot " + b0)}.`, `Diện tích tam giác = ${M("\\tfrac12")} đáy × chiều cao.`, `Đáy ${A}${B} và ${A}${C}.`, [`${M(A + "D(" + c0 + "\\sin " + DG(al) + " + " + b0 + "\\cos " + DG(al) + ") = " + c0 * b0)}.`]),
        S(`${M(A + "D = \\dfrac{" + c0 * b0 + "}{" + c0 + "\\sin " + DG(al) + " + " + b0 + "\\cos " + DG(al) + "} \\approx " + XR(v, 1))} (cm).`, `Giải phương trình bậc nhất.`, `Tính mẫu bằng máy.`, [`Mẫu ${M("\\approx " + C4(c0 * sn(al) + b0 * cs(al)))}.`, `${M(A + "D \\approx " + VN(v.toFixed(3)))}; làm tròn ${M(XR(v, 1))}.`], `Kiểm tra lại: với ${M("\\alpha = 45^\\circ")} được công thức đường phân giác ${M("\\dfrac{bc\\sqrt2}{b + c}")}.`)],
        `${M(A + "D \\approx " + XR(v, 1))} cm.`) };
  });
  // 137 diện tích lớn nhất của hình bình hành có chu vi và góc cho trước
  add(10, BTC, "Giá trị lớn nhất của diện tích hình bình hành có chu vi cho trước", SGK + "Bài tập cuối chương IV (bài toán mở rộng)", r => {
    const [Pm, al] = GEN(r, () => { const Pm = 4 * R(r, 3, 30), al = R(r, 25, 85); const v = (Pm / 4) ** 2 * sn(al); return ![30, 45, 60].includes(al) && safe(v, 1) && ok4(fx(v, 1)) ? [Pm, al] : 0; });
    const s0 = Pm / 4, v = s0 * s0 * sn(al);
    const fig = FG({ P: { A: [0, 0], B: [s0 * 1.3, 0], D: [s0 * 0.7 * cs(al), s0 * 0.7 * sn(al)], C: [s0 * 1.3 + s0 * 0.7 * cs(al), s0 * 0.7 * sn(al)], H: [s0 * 0.7 * cs(al), 0] }, poly: [["A", "B", "C", "D"]], seg: [["D", "H", 1]], ra: [["H", "B", "D"]], an: [["A", "B", "D", al + "°"]], lb: [["A", "B", "x"], ["A", "D", "y"]], lp: { H: [0.6, -1] } });
    return { t: "num", q: `Trong các hình bình hành ABCD có chu vi ${Pm} cm và ${M("\\widehat{DAB} = " + DG(al))}, hình có diện tích lớn nhất có diện tích bằng bao nhiêu cm² (${LT(1)})?`, a: fx(v, 1), fig,
      gy: `${M("S = xy\\sin " + DG(al))} với ${M("x + y = " + Pm / 2)}; tích ${M("xy")} lớn nhất khi ${M("x = y")}.`, c: { k: "m137", Pm, al },
      lg: LG(`Biểu diễn diện tích theo hai cạnh kề x, y; tổng ${M("x + y")} không đổi nên tích lớn nhất khi hai số bằng nhau (hình thoi).`, [
        S(`${M("S = AB\\cdot DH = x\\cdot y\\sin " + DG(al))}.`, HT_TS + ` Diện tích hình bình hành = đáy × chiều cao.`, `DH = AD·sin A.`, [`${M("DH = y\\sin " + DG(al))}.`]),
        S(`${M("xy \\le \\left(\\dfrac{x + y}{2}\\right)^2 = " + s0 * s0)}.`, `${M("(x - y)^2 \\ge 0")}, tương đương ${M("4xy \\le (x+y)^2")}.`, `${M("x + y = " + Pm + " : 2 = " + Pm / 2)}.`, [`${M("xy \\le \\dfrac{" + Pm / 2 + "^2}{4} = " + s0 * s0)}.`, `Dấu bằng khi ${M("x = y = " + s0)} (hình thoi).`]),
        S(`${M("S_{\\max} = " + s0 * s0 + "\\sin " + DG(al) + " \\approx " + XR(v, 1))} (cm²).`, `Thay vào.`, `${M("\\sin " + DG(al) + " \\approx " + C4(sn(al)))}.`, [`${M(s0 * s0 + "\\cdot " + C4(sn(al)) + " \\approx " + VN(v.toFixed(3)))}; làm tròn ${M(XR(v, 1))}.`])],
        `Diện tích lớn nhất khoảng ${VT(fx(v, 1))} cm² (khi ABCD là hình thoi).`) };
  });
  // 138 chu vi lớn nhất của tam giác vuông có cạnh huyền cho trước
  add(10, BTC, "Giá trị lớn nhất của chu vi tam giác vuông có cạnh huyền cho trước", SGK + "Bài tập cuối chương IV (bài toán mở rộng)", r => {
    const a0 = GEN(r, () => { const a0 = R(r, 3, 400); const v = a0 * (1 + Math.SQRT2), k = v >= 100 ? 0 : 1; return safe(v, k) && ok4(fx(v, k)) ? a0 : 0; }), v = a0 * (1 + Math.SQRT2), kk = v >= 100 ? 0 : 1;
    const fig = FG({ P: { B: [-a0 / 2, 0], C: [a0 / 2, 0], A: [a0 / 2 * cs(120), a0 / 2 * sn(120)] }, poly: [["A", "B", "C"]], ra: [["A", "B", "C"]], an: [["B", "C", "A", "α"]], lb: [["B", "C", a0 + " cm"]] });
    return { t: "num", q: `Trong các tam giác ABC vuông tại A có cạnh huyền ${M("BC = " + a0)} cm, tam giác có chu vi lớn nhất có chu vi bằng bao nhiêu cm (${LT(kk)})?`, a: fx(v, kk), fig,
      gy: `${M("AB + AC = " + a0 + "(\\sin B + \\cos B)")} và ${M("(\\sin B + \\cos B)^2 = 1 + 2\\sin B\\cos B \\le 2")}.`, c: { k: "m138", a0 },
      lg: LG(`Chu vi = ${a0} + AB + AC; biểu diễn AB + AC theo góc B rồi đánh giá ${M("\\sin B + \\cos B \\le \\sqrt2")}.`, [
        S(`${M("AB + AC = " + a0 + "(\\cos B + \\sin B)")}.`, HT_TS, `AB kề, AC đối góc B, BC là cạnh huyền.`, [`${M("AB = " + a0 + "\\cos B,\\ AC = " + a0 + "\\sin B")}.`]),
        S(`${M("(\\sin B + \\cos B)^2 = 1 + 2\\sin B\\cos B \\le 2")}, nên ${M("\\sin B + \\cos B \\le \\sqrt2")}.`, `${PYT}; ${M("2\\sin B\\cos B \\le \\sin^2 B + \\cos^2 B = 1")} (từ ${M("(\\sin B - \\cos B)^2 \\ge 0")}).`, `Khai triển bình phương.`, [`Dấu bằng khi ${M("\\sin B = \\cos B")}, tức ${M("\\widehat B = 45^\\circ")}.`]),
        S(`Chu vi lớn nhất ${M("= " + a0 + " + " + a0 + "\\sqrt2 \\approx " + XR(v, kk))} (cm).`, `Cộng cạnh huyền.`, `Bấm máy.`, [`${M(a0 + "(1 + \\sqrt2) \\approx " + VN(v.toFixed(3)))}; làm tròn ${M(XR(v, kk))}.`], `Nhận xét: tam giác vuông cân có chu vi lớn nhất (và diện tích lớn nhất).`)],
        `Chu vi lớn nhất khoảng ${VT(fx(v, kk))} cm.`) };
  });
  // 139 dây néo cột điện dựng trên sườn dốc
  add(10, B12, "Bài toán thực tế: dây néo cột trên sườn dốc", SGK + "Bài 12 (Vận dụng – bài toán mở rộng)", r => {
    const dir = P(r, ["len", "xuong"]);
    const [h, al, d] = GEN(r, () => { const h = R(r, 5, 20), al = R(r, 5, 25), d = R(r, 3, 15); const sg = dir === "len" ? 1 : -1; const v = Math.hypot(d * cs(al), h - sg * d * sn(al)); return (h - sg * d * sn(al)) > 1 && safe(v, 1) && ok4(fx(v, 1)) ? [h, al, d] : 0; });
    const sg = dir === "len" ? 1 : -1, Pp = [d * cs(al), sg * d * sn(al)], v = Math.hypot(Pp[0], h - Pp[1]);
    const fig = FG({ P: { O: [0, 0], T: [0, h], N: Pp, K: [0, Pp[1]], Kh: [d * cs(al), 0] }, poly: [["T", "K", "N"]], op: .2, seg: [["T", "N", 0, 1.4], ["N", "K", 1]].concat(sg > 0 ? [] : [["O", "K", 1]]), ra: [["K", "T", "N"]], an: [["O", "Kh", "N", al + "°", 20]], hide: ["Kh"], pre: T => { const a1 = T([-0.3 * d * cs(al), -sg * 0.3 * d * sn(al)]), b1 = T([d * cs(al) * 1.3, sg * d * 1.3 * sn(al)]), k1 = T([d * cs(al) * 1.1, 0]), o1 = T([0, 0]); return `<line x1="${f1(a1[0])}" y1="${f1(a1[1])}" x2="${f1(b1[0])}" y2="${f1(b1[1])}" stroke="${NAVY}" stroke-width="2"/><line x1="${f1(o1[0])}" y1="${f1(o1[1])}" x2="${f1(k1[0])}" y2="${f1(k1[1])}" stroke="${NAVY}" stroke-width="1" stroke-dasharray="4 3"/>` + pole(T, [0, 0], [0, h], 5); }, lb: [["O", "N", d + " m"]], lp: { O: [-1, 0.3], K: [-1, 0] } });
    return { t: "num", q: `Một cột điện cao ${h} m dựng thẳng đứng tại O trên sườn dốc nghiêng ${M(DG(al))} so với phương nằm ngang. Một dây néo căng thẳng nối đỉnh T của cột với điểm N trên mặt dốc, ${dir === "len" ? "phía trên" : "phía dưới"} chân cột, ${M("ON = " + d)} m (theo mặt dốc). Tính chiều dài dây néo TN (${LT(1)}, đơn vị mét).`, a: fx(v, 1), fig,
      gy: `N cách cột theo phương ngang ${d}·cos ${al}°, ${dir === "len" ? "cao hơn" : "thấp hơn"} chân cột ${d}·sin ${al}°; rồi dùng Pythagore.`, c: { k: "m139", h, al, d, dir },
      lg: LG(`Hạ NK vuông góc với đường thẳng chứa cột (K trên đường thẳng TO): tam giác TKN vuông tại K.`, [
        S(`${M("NK = " + d + "\\cos " + DG(al) + " \\approx " + C4(Pp[0]) + ",\\ OK = " + d + "\\sin " + DG(al) + " \\approx " + C4(Math.abs(Pp[1])))}.`, HT_TS, `ON là cạnh huyền của tam giác vuông có góc ${al}° tạo bởi mặt dốc và phương ngang.`, [`${M("\\cos " + DG(al) + " \\approx " + C4(cs(al)) + ",\\ \\sin " + DG(al) + " \\approx " + C4(sn(al)))}.`]),
        S(`${M("TK = " + h + (sg > 0 ? " - " : " + ") + "OK \\approx " + C4(h - Pp[1]))}.`, dir === "len" ? `K nằm giữa O và T.` : `O nằm giữa K và T.`, `${dir === "len" ? "Trừ" : "Cộng"}.`, [`${M("TK \\approx " + C4(h - Pp[1]))}.`]),
        S(`${M("TN = \\sqrt{TK^2 + NK^2} \\approx " + XR(v, 1))} (m).`, `Định lí Pythagore.`, `Bình phương, cộng, khai căn.`, [`${M("\\sqrt{" + C4((h - Pp[1]) ** 2) + " + " + C4(Pp[0] ** 2) + "} \\approx " + VN(v.toFixed(3)))}; làm tròn ${M(XR(v, 1))}.`], `Lỗi hay gặp: coi mặt dốc như mặt phẳng nằm ngang (ON là khoảng cách ngang).`)],
        `Dây néo dài khoảng ${VT(fx(v, 1))} m.`) };
  });
  // 140 góc của tam giác tạo bởi hai đường thẳng và trục hoành
  add(10, BTC, "Góc tạo bởi hai đường thẳng (liên hệ hàm số bậc nhất)", SGK + "Bài tập cuối chương IV (liên hệ đồ thị hàm số bậc nhất)", r => {
    const [a1, b1, a2, b2] = GEN(r, () => { const a1 = R(r, 2, 30) / 10, a2 = -R(r, 2, 30) / 10, b1 = R(r, -4, 4), b2 = R(r, 2, 9); const x1 = -b1 / a1, x2 = -b2 / a2; if (x1 >= x2 - 0.5) return 0; const xi = (b2 - b1) / (a1 - a2), yi = a1 * xi + b1; if (yi <= 0.5) return 0; const g = 180 - atn(a1) - atn(-a2); return safe(g, 0) && Math.abs(a1 + a2) > 0.05 ? [a1, b1, a2, b2] : 0; });
    const g1 = atn(a1), g2 = atn(-a2), g = 180 - g1 - g2, x1 = -b1 / a1, x2 = -b2 / a2, xi = (b2 - b1) / (a1 - a2), yi = a1 * xi + b1;
    const ln = (a, b) => `y = ${VN(a)}x ${b < 0 ? "- " + -b : b === 0 ? "" : "+ " + b}`;
    const fig = FG({ P: { A: [x1, 0], B: [x2, 0], C: [xi, yi], O: [0, 0] }, poly: [["A", "B", "C"]], an: [["C", "A", "B", "?", 16], ["A", "B", "C", "", 16], ["B", "C", "A", "", 16]], op: .25, xp: [[Math.min(x1, 0) - 1, -1], [Math.max(x2, 0) + 1, yi + 1]],
      pre: T => { const X0 = T([Math.min(x1, 0) - 1, 0]), X1 = T([Math.max(x2, 0) + 1, 0]), Y0 = T([0, -1]), Y1 = T([0, yi + 1]); return `<line x1="${f1(X0[0])}" y1="${f1(X0[1])}" x2="${f1(X1[0])}" y2="${f1(X1[1])}" stroke="#555" stroke-width="1"/><line x1="${f1(Y0[0])}" y1="${f1(Y0[1])}" x2="${f1(Y1[0])}" y2="${f1(Y1[1])}" stroke="#555" stroke-width="1"/>` + note(T, [Math.max(x2, 0) + 0.9, -0.4], "x") + note(T, [0.3, yi + 0.9], "y"); } });
    return { t: "num", q: `Đường thẳng ${M("d_1: " + ln(a1, b1))} cắt trục Ox tại A, đường thẳng ${M("d_2: " + ln(a2, b2))} cắt trục Ox tại B; ${M("d_1")} cắt ${M("d_2")} tại C (như hình). Tính số đo góc ${M("\\widehat{ACB}")} (${LTD}).`, a: fx(g, 0), fig,
      gy: `Góc tạo bởi đường thẳng y = ax + b với trục Ox có tang bằng |a| (xét tam giác vuông tạo với hai trục toạ độ).`, c: { k: "m140", a1, b1, a2, b2 },
      lg: LG(`Tính hai góc CAB, CBA của tam giác ABC qua tang (bằng giá trị tuyệt đối hệ số góc), rồi dùng tổng ba góc.`, [
        S(`${M("\\tan\\widehat{CAB} = " + VN(a1))}, ${M(HAT("CAB") + " \\approx " + VN(g1.toFixed(3)) + "^\\circ")}.`, `Đường thẳng ${M("y = ax + b\\ (a \\ne 0)")} đi qua điểm ${M("(x_0; 0)")} và tạo với Ox góc ${M("\\alpha")}: lấy một điểm trên đường thẳng, hạ vuông góc xuống Ox, tỉ số đối/kề bằng ${M("|a|")}.`, `Lấy điểm C, hạ CK vuông góc với Ox: ${M("\\dfrac{CK}{AK} = " + VN(a1))}.`, [`${M("CK = " + VN(+yi.toFixed(4)) + ",\\ AK = " + VN(+(xi - x1).toFixed(4)))}, tỉ số ${M("= " + VN(a1))}.`]),
        S(`${M("\\tan\\widehat{CBA} = |" + VN(a2) + "| = " + VN(-a2))}, ${M(HAT("CBA") + " \\approx " + VN(g2.toFixed(3)) + "^\\circ")}.`, `Tương tự với ${M("d_2")} (hệ số góc âm nên góc nhọn ở phía bên kia).`, `${M("\\dfrac{CK}{BK} = " + VN(-a2))}.`, [`SHIFT tan ${VT(-a2)} ≈ ${VT(g2.toFixed(4))}°.`]),
        S(`${M(HAT("ACB") + " = 180^\\circ - " + HAT("CAB") + " - " + HAT("CBA") + " \\approx " + DG(fx(g, 0)))}.`, `Tổng ba góc tam giác bằng ${M("180^\\circ")}.`, `Trừ.`, [`${M("180 - " + VN(g1.toFixed(4)) + " - " + VN(g2.toFixed(4)) + " = " + VN(g.toFixed(4)))}; làm tròn ${M(DG(fx(g, 0)))}.`])],
        `${M(HAT("ACB") + " \\approx " + DG(fx(g, 0)))}.`) };
  });
  /* ======================= CẢNH GIỚI 10 – VẬN DỤNG CAO (2) ======================= */
  // 141 sin, côsin, tang của góc 2α khi biết tang α (dựng hình)
  add(10, BTC, "Tỉ số lượng giác của góc gấp đôi bằng phép dựng hình", SGK + "Bài tập cuối chương IV (bài toán mở rộng)", r => {
    const f = P(r, ["sin", "cos", "tan"]);
    const [p, q] = GEN(r, () => { const p = R(r, 1, 18), q = R(r, 2, 20); if (p >= q || gcd(p, q) !== 1) return 0; const v = f === "sin" ? 2 * p * q / (p * p + q * q) : f === "cos" ? (q * q - p * p) / (p * p + q * q) : 2 * p * q / (q * q - p * p); return safe(v, 2) && ok4(fx(v, 2)) ? [p, q] : 0; });
    const s2 = p * p + q * q, v = f === "sin" ? 2 * p * q / s2 : f === "cos" ? (q * q - p * p) / s2 : 2 * p * q / (q * q - p * p);
    const fig = FG({ P: { A: [0, 0], B: [q, 0], C: [0, p], D: [0, -p] }, poly: [["B", "C", "D"]], seg: [["A", "B", 1]], ra: [["A", "B", "C"]], an: [["B", "A", "C", "α", 22], ["B", "D", "A", "α", 28]], lb: [["A", "C", String(p)], ["A", "B", String(q)]], op: .28 });
    return { t: "num", q: `Cho góc nhọn ${M("\\alpha")} có ${M("\\tan\\alpha = " + FT(p, q))}. Tính ${M("\\" + f + " 2\\alpha")} (${LT(2)}).`, a: fx(v, 2), fig,
      gy: `Dựng tam giác ABC vuông tại A với AC = ${p}, AB = ${q}; lấy D đối xứng với C qua A: tam giác BCD cân, góc CBD = 2α.`, c: { k: "m141", f, p, q },
      lg: LG(`Chưa có công thức góc nhân đôi ở lớp 9, nên dựng góc ${M("2\\alpha")} trong một tam giác cân rồi dùng diện tích và Pythagore.`, [
        S(`Tam giác ABC vuông tại A, ${M("AC = " + p + ",\\ AB = " + q + ",\\ BC = \\sqrt{" + s2 + "}")}, ${M("\\widehat{ABC} = \\alpha")}; D đối xứng C qua A thì ${M("\\widehat{CBD} = 2\\alpha")}.`, `${M("\\tan\\alpha = \\dfrac{\\text{đối}}{\\text{kề}}")}; tính chất đối xứng trục; Pythagore.`, `BA vừa là đường cao vừa là trung tuyến của tam giác BCD nên BCD cân tại B, BA là phân giác.`, [`${M("BD = BC = \\sqrt{" + s2 + "},\\ CD = " + 2 * p)}.`]),
        S(`${M("\\sin 2\\alpha = \\dfrac{CD\\cdot AB}{BC\\cdot BD} = \\dfrac{" + 2 * p * q + "}{" + s2 + "}")}.`, `Diện tích tam giác BCD tính hai cách: ${M("\\tfrac12 CD\\cdot AB")} và ${M("\\tfrac12 BC\\cdot DK")} với ${M("DK = BD\\sin 2\\alpha")} (K là chân đường cao từ D).`, `Cân bằng hai cách tính diện tích.`, [`${M("\\tfrac12\\cdot " + 2 * p + "\\cdot " + q + " = \\tfrac12\\cdot " + s2 + "\\sin 2\\alpha")}.`, `${M("\\sin 2\\alpha = " + FT(2 * p * q, s2))}.`]),
        ...(f === "sin" ? [] : [S(`${M("\\cos 2\\alpha = \\dfrac{BK}{BD} = " + FT(q * q - p * p, s2))}${f === "tan" ? `, ${M("\\tan 2\\alpha = \\dfrac{DK}{BK} = " + FT(2 * p * q, q * q - p * p))}` : ""}.`, `Định lí Pythagore trong tam giác DKB: ${M("BK^2 = BD^2 - DK^2")}; ${M("\\cos\\varphi = \\dfrac{\\text{kề}}{\\text{huyền}}")}.`, `Góc 2α nhọn vì ${p} < ${q} (α < 45°).`, [`${M("DK = \\sqrt{" + s2 + "}\\cdot " + FT(2 * p * q, s2) + ",\\ BK = \\sqrt{BD^2 - DK^2}")}.`, `${M("\\cos 2\\alpha = \\sqrt{1 - \\sin^2 2\\alpha} = \\dfrac{" + (q * q - p * p) + "}{" + s2 + "}")}.`])]),
        S(`${M("\\" + f + " 2\\alpha \\approx " + XR(v, 2))}.`, `Làm tròn đến hàng phần trăm.`, `Chia rồi làm tròn.`, [`${M(VN(v.toFixed(4)) + " \\approx " + XR(v, 2))}.`], `Kiểm tra lại bằng máy: ${M("\\alpha \\approx " + VN(atn(p / q).toFixed(3)) + "^\\circ")}, ${M("\\" + f + "(2\\alpha) \\approx " + C4(fv(f, 2 * atn(p / q))))}.`)],
        `${M("\\" + f + " 2\\alpha \\approx " + XR(v, 2))}.`) };
  });
  // 142 góc nâng nhìn đỉnh tháp nghiêng
  add(10, B12, "Bài toán thực tế: góc nâng nhìn đỉnh một tháp nghiêng", SGK + "Bài 12 (Vận dụng – bài toán mở rộng)", r => {
    const [L, de, d] = GEN(r, () => { const L = R(r, 20, 60), de = R(r, 2, 12), d = R(r, 30, 150); if (d <= L * sn(de) + 5) return 0; const g = atn(L * cs(de) / (d - L * sn(de))); return safe(g, 0) ? [L, de, d] : 0; });
    const tx = L * sn(de), ty = L * cs(de), g = atn(ty / (d - tx));
    const fig = FG({ P: { O: [0, 0], T: [tx, ty], P: [d, 0], K: [tx, 0], Z: [0, ty * 1.05] }, hide: ["Z"], poly: [["K", "P", "T"]], op: .2, seg: [["T", "K", 1], ["O", "Z", 1], ["T", "P", 0, 1.4]], ra: [["K", "O", "T"]], an: [["O", "Z", "T", de + "°", 22], ["P", "K", "T", "?", 20]], gr: [-0.08 * d, d * 1.08, 0], lb: [["O", "P", d + " m"]],
      pre: T => pole(T, [0, 0], [tx, ty], 7, "#b9a26a"), lp: { O: [-1, 1] } });
    return { t: "num", q: `Một tháp nghiêng dài OT = ${L} m, thân tháp nghiêng ${M(DG(de))} so với phương thẳng đứng. Một người đứng tại P trên mặt đất, cách chân tháp O ${d} m, về phía tháp nghiêng tới (O, P và hình chiếu K của T thẳng hàng, K nằm giữa O và P). Tính góc nâng từ P nhìn đỉnh tháp (${LTD}).`, a: fx(g, 0), fig,
      gy: `TK = ${L}·cos ${de}°, OK = ${L}·sin ${de}°, KP = ${d} − OK; ${M("\\tan P = \\dfrac{TK}{KP}")}.`, c: { k: "m142", L, de, d },
      lg: LG(`Hạ TK vuông góc mặt đất: tam giác OKT cho độ cao và độ lệch của đỉnh; tam giác TKP cho góc nâng.`, [
        S(`${M("TK = " + L + "\\cos " + DG(de) + " \\approx " + C4(ty) + ",\\ OK = " + L + "\\sin " + DG(de) + " \\approx " + C4(tx))}.`, HT_TS + ` Góc ${de}° nằm giữa OT và phương thẳng đứng nên TK kề, OK đối.`, `Tam giác OKT vuông tại K.`, [`${M("\\cos " + DG(de) + " \\approx " + C4(cs(de)) + ",\\ \\sin " + DG(de) + " \\approx " + C4(sn(de)))}.`]),
        S(`${M("KP = " + d + " - OK \\approx " + C4(d - tx))}.`, `K nằm giữa O và P.`, `Trừ.`, [`${M("KP \\approx " + C4(d - tx))} m.`]),
        S(`${M("\\tan P = \\dfrac{TK}{KP} \\approx " + C4(ty / (d - tx)))}, ${M("\\widehat P \\approx " + DG(fx(g, 0)))}.`, `${M("\\tan\\alpha = \\dfrac{\\text{đối}}{\\text{kề}}")}, SHIFT tan.`, `Tam giác TKP vuông tại K.`, [`${M(VN(g.toFixed(4)) + "^\\circ \\approx " + DG(fx(g, 0)))}.`], `Lỗi hay gặp: coi tháp thẳng đứng cao ${L} m.`)],
        `Góc nâng khoảng ${M(DG(fx(g, 0)))}.`) };
  });
  // 143 ba tam giác vuông xếp nối tiếp
  add(10, BTC, "Chuỗi tam giác vuông ghép nối tiếp", SGK + "Bài tập cuối chương IV (bài toán mở rộng)", r => {
    const [c0, a1, a2, a3] = GEN(r, () => { const c0 = R(r, 2, 20), a1 = R(r, 10, 35), a2 = R(r, 10, 35), a3 = R(r, 10, 35); const v = c0 / (cs(a1) * cs(a2) * cs(a3)); return a1 + a2 + a3 < 100 && safe(v, 1) && ok4(fx(v, 1)) ? [c0, a1, a2, a3] : 0; });
    const AC = c0 / cs(a1), AD = AC / cs(a2), AE = AD / cs(a3);
    const u = t => [cs(t), sn(t)];
    const Pt = { A: [0, 0], B: [c0, 0], C: [AC * u(a1)[0], AC * u(a1)[1]], D: [AD * u(a1 + a2)[0], AD * u(a1 + a2)[1]], E: [AE * u(a1 + a2 + a3)[0], AE * u(a1 + a2 + a3)[1]] };
    const fig = FG({ P: Pt, poly: [["A", "B", "C"], ["A", "C", "D"], ["A", "D", "E"]], ra: [["B", "A", "C"], ["C", "A", "D"], ["D", "A", "E"]], an: [["A", "B", "C", "", 30], ["A", "C", "D", "", 38], ["A", "D", "E", "", 46]], lb: [["A", "B", c0 + " cm"]], op: .22 });
    return { t: "num", q: `Cho các tam giác ABC vuông tại B, ACD vuông tại C, ADE vuông tại D ghép nối tiếp như hình, với ${M("AB = " + c0)} cm, ${M("\\widehat{BAC} = " + DG(a1) + ",\\ \\widehat{CAD} = " + DG(a2) + ",\\ \\widehat{DAE} = " + DG(a3))}. Tính độ dài AE (${LT(1)}, đơn vị cm).`, a: fx(AE, 1), fig,
      gy: `Mỗi bước: cạnh huyền = cạnh kề : côsin góc ở A.`, c: { k: "m143", c0, a1, a2, a3 },
      lg: LG(`Trong mỗi tam giác vuông, cạnh huyền của tam giác trước là cạnh kề của tam giác sau; áp dụng ba lần ${M("\\text{huyền} = \\text{kề} : \\cos")}.`, [
        S(`${M("AC = \\dfrac{" + c0 + "}{\\cos " + DG(a1) + "} \\approx " + C4(AC))}.`, `${M("\\text{kề} = \\text{huyền}\\cdot\\cos\\alpha")}.`, `Tam giác ABC vuông tại B.`, [`${M("\\cos " + DG(a1) + " \\approx " + C4(cs(a1)))}.`]),
        S(`${M("AD = \\dfrac{AC}{\\cos " + DG(a2) + "} \\approx " + C4(AD))}.`, `Như trên.`, `Tam giác ACD vuông tại C, AC là cạnh kề góc CAD.`, [`${M("\\cos " + DG(a2) + " \\approx " + C4(cs(a2)))}.`]),
        S(`${M("AE = \\dfrac{AD}{\\cos " + DG(a3) + "} = \\dfrac{" + c0 + "}{\\cos " + DG(a1) + "\\cos " + DG(a2) + "\\cos " + DG(a3) + "} \\approx " + XR(AE, 1))} (cm).`, `Như trên.`, `Tam giác ADE vuông tại D.`, [`${M("\\approx " + VN(AE.toFixed(3)))}; làm tròn ${M(XR(AE, 1))}.`], `Lỗi hay gặp: cộng ba góc rồi tính ${M("\\dfrac{" + c0 + "}{\\cos(" + (a1 + a2 + a3) + "^\\circ)}")} – sai.`)],
        `${M("AE \\approx " + XR(AE, 1))} cm.`) };
  });
  // 144 khoảng cách giữa các hàng tấm pin mặt trời
  add(10, B12, "Bài toán thực tế: khoảng cách giữa các hàng pin mặt trời", SGK + "Bài 12 (Vận dụng – bài toán mở rộng)", r => {
    const [L, al, be] = GEN(r, () => { const L = R(r, 10, 30) / 10, al = R(r, 15, 40), be = R(r, 15, 45); const v = L * cs(al) + L * sn(al) / tn(be); return safe(v, 2) && ok4(fx(v, 2)) ? [L, al, be] : 0; });
    const x = L * cs(al), h = L * sn(al), s0 = h / tn(be), v = x + s0;
    const fig = FG({ P: { A: [0, 0], B: [x, h], K: [x, 0], C: [v, 0], D: [v + x, h] }, poly: [["A", "K", "B"]], op: .15, seg: [["B", "C", 1], ["B", "K", 1], ["C", "D", 0, 3]], ra: [["K", "A", "B"]], an: [["A", "K", "B", al + "°", 22], ["C", "K", "B", be + "°", 22]], gr: [-0.1 * v, (v + x) * 1.08, 0],
      pre: T => pole(T, [0, 0], [x, h], 3.5, "#1f618d"), lb: [["A", "B", VT(L) + " m"]] });
    return { t: "num", q: `Các tấm pin mặt trời dài ${VT(L)} m được lắp nghiêng ${M(DG(al))} so với mặt đất, xếp thành các hàng song song. Để hàng trước không che nắng hàng sau khi tia nắng thấp nhất tạo với mặt đất góc ${M(DG(be))}, chân hàng sau (C) phải cách chân hàng trước (A) ít nhất bao nhiêu mét (${LT(2)})?`, a: fx(v, 2), fig,
      gy: `AC = AK + KC: AK = L·cos ${al}°, BK = L·sin ${al}°, KC = BK : tan ${be}° (bóng của mép trên B).`, c: { k: "m144", L, al, be },
      lg: LG(`Bóng của mép trên B (theo tia nắng thấp nhất) rơi tại C; chân hàng sau không được gần hơn C.`, [
        S(`${M("AK = " + VN(L) + "\\cos " + DG(al) + " \\approx " + C4(x) + ",\\ BK = " + VN(L) + "\\sin " + DG(al) + " \\approx " + C4(h))}.`, HT_TS, `Tấm pin AB là cạnh huyền.`, [`${M("\\cos " + DG(al) + " \\approx " + C4(cs(al)) + ",\\ \\sin " + DG(al) + " \\approx " + C4(sn(al)))}.`]),
        S(`${M("KC = \\dfrac{BK}{\\tan " + DG(be) + "} \\approx " + C4(s0))}.`, HT_TS, `Tam giác BKC vuông tại K, BK đối, KC kề góc C.`, [`${M("\\tan " + DG(be) + " \\approx " + C4(tn(be)))}.`]),
        S(`${M("AC = AK + KC \\approx " + XR(v, 2))} (m).`, `K nằm giữa A và C.`, `Cộng.`, [`${M(C4(x) + " + " + C4(s0) + " = " + C4(v))}; làm tròn ${M(XR(v, 2))}.`], `Lỗi hay gặp: chỉ tính bóng KC mà quên phần AK do tấm pin chiếm chỗ.`)],
        `Khoảng cách tối thiểu khoảng ${VT(fx(v, 2))} m.`) };
  });
  // 145 biểu thức bậc sáu không phụ thuộc góc
  add(10, LTC, "Biểu thức lượng giác bậc cao có giá trị không đổi", SGK + "Luyện tập chung chương IV (bài toán mở rộng)", r => {
    const x = GEN(r, () => { const v = R(r, 10, 80); return v !== 45 ? v : 0; }), k0 = R(r, 2, 15), m0 = R(r, -20, 20), g = DG(x), kind = P(r, ["6", "4"]);
    const inner = kind === "6" ? `\\sin^6 ${g} + \\cos^6 ${g} + 3\\sin^2 ${g}\\cos^2 ${g}` : `\\sin^4 ${g} + \\cos^4 ${g} + 2\\sin^2 ${g}\\cos^2 ${g}`;
    const A0 = k0 + m0;
    const fig = RT("A", "B", "C", 4 * cs(x), 4 * sn(x), { an: [["B", "A", "C", x + "°"]] });
    return { t: "num", q: `Tính giá trị biểu thức ${M("E = " + k0 + "\\left(" + inner + "\\right) " + (m0 < 0 ? "- " + -m0 : "+ " + m0))}.`, a: A0, fig,
      gy: kind === "6" ? `${M("a^3 + b^3 = (a+b)^3 - 3ab(a+b)")} với ${M("a = \\sin^2, b = \\cos^2")}.` : `${M("a^2 + 2ab + b^2 = (a+b)^2")}.`, c: { k: "m145", x, k0, m0, kind },
      lg: LG(`Đặt ${M("a = \\sin^2 " + g + ",\\ b = \\cos^2 " + g)} thì ${M("a + b = 1")}; biến đổi ngoặc về ${M("(a + b)^" + (kind === "6" ? "3" : "2"))}.`, [
        S(`${M("a + b = 1")}.`, PYT, `Thay ${M("\\alpha = " + g)}.`, [`${M("\\sin^2 " + g + " + \\cos^2 " + g + " = 1")}.`]),
        S(kind === "6" ? `${M("a^3 + b^3 + 3ab = (a+b)^3 - 3ab(a+b) + 3ab = 1")}.` : `${M("a^2 + b^2 + 2ab = (a+b)^2 = 1")}.`, kind === "6" ? `Hằng đẳng thức ${M("(a+b)^3 = a^3 + b^3 + 3ab(a+b)")}.` : `Hằng đẳng thức ${M("(a+b)^2 = a^2 + 2ab + b^2")}.`, `Thay ${M("a + b = 1")}.`, kind === "6" ? [`${M("a^3 + b^3 = 1 - 3ab")}.`, `Cộng ${M("3ab")}: được 1.`] : [`Ngoặc bằng ${M("1^2 = 1")}.`]),
        S(`${M("E = " + k0 + "\\cdot 1 " + (m0 < 0 ? "- " + -m0 : "+ " + m0) + " = " + A0)}.`, `Thay vào.`, `Tính.`, [`${M("E = " + A0)}.`], `Kiểm tra lại bằng máy: ngoặc ${M("\\approx 1{,}0000")}.`)],
        `${M("E = " + A0)}.`) };
  });
  // 146 sin⁴ + cos⁴ khi biết tang
  add(10, LTC, "Tính biểu thức bậc bốn khi biết tang", SGK + "Luyện tập chung chương IV (bài toán mở rộng)", r => {
    const [p, q] = GEN(r, () => { const p = R(r, 1, 15), q = R(r, 1, 15); if (p === q || gcd(p, q) !== 1) return 0; const v = (p ** 4 + q ** 4) / (p * p + q * q) ** 2; return safe(v, 2) ? [p, q] : 0; });
    const s2 = p * p + q * q, v = (p ** 4 + q ** 4) / s2 ** 2;
    const fig = RT("A", "B", "C", q, p, { an: [["B", "A", "C", "α"]], lb: [["A", "C", String(p)], ["A", "B", String(q)]] });
    return { t: "num", q: `Cho góc nhọn ${M("\\alpha")} có ${M("\\tan\\alpha = " + FT(p, q))}. Tính ${M("E = \\sin^4\\alpha + \\cos^4\\alpha")} (${LT(2)}).`, a: fx(v, 2), fig,
      gy: `${M("\\sin^2\\alpha = \\dfrac{" + p * p + "}{" + s2 + "},\\ \\cos^2\\alpha = \\dfrac{" + q * q + "}{" + s2 + "}")} (dựng tam giác vuông có hai cạnh góc vuông ${p}, ${q}).`, c: { k: "m146", p, q },
      lg: LG(`Dựng tam giác vuông có cạnh đối ${p}, cạnh kề ${q} để tính ${M("\\sin^2\\alpha, \\cos^2\\alpha")} chính xác.`, [
        S(`Cạnh huyền ${M("\\sqrt{" + s2 + "}")}; ${M("\\sin^2\\alpha = \\dfrac{" + p * p + "}{" + s2 + "},\\ \\cos^2\\alpha = \\dfrac{" + q * q + "}{" + s2 + "}")}.`, `Pythagore và định nghĩa sin, côsin.`, `Bình phương các tỉ số.`, [`${M("\\sin\\alpha = \\dfrac{" + p + "}{\\sqrt{" + s2 + "}},\\ \\cos\\alpha = \\dfrac{" + q + "}{\\sqrt{" + s2 + "}}")}.`]),
        S(`${M("E = \\dfrac{" + p ** 4 + " + " + q ** 4 + "}{" + s2 * s2 + "} = " + FT(p ** 4 + q ** 4, s2 * s2) + " \\approx " + XR(v, 2))}.`, `${M("\\sin^4\\alpha = (\\sin^2\\alpha)^2")}.`, `Bình phương rồi cộng.`, [`${M("\\left(\\dfrac{" + p * p + "}{" + s2 + "}\\right)^2 + \\left(\\dfrac{" + q * q + "}{" + s2 + "}\\right)^2")}.`, `${M("\\approx " + VN(v.toFixed(4)))}; làm tròn ${M(XR(v, 2))}.`], `Cách khác: ${M("E = 1 - 2\\sin^2\\alpha\\cos^2\\alpha")}.`)],
        `${M("E \\approx " + XR(v, 2))}.`) };
  });
  // 147 biết sin α − cos α, tính tang
  add(10, LTC, "Biết sin α − cos α, tính tang α", SGK + "Luyện tập chung chương IV (bài toán mở rộng)", r => {
    const d0 = GEN(r, () => { const d0 = R(r, 50, 850) / 1000; const sp0 = Math.sqrt(2 - d0 * d0), s1 = (sp0 + d0) / 2, c1 = (sp0 - d0) / 2, v = s1 / c1; return safe(v, 2) && ok4(fx(v, 2)) ? d0 : 0; });
    const sp0 = Math.sqrt(2 - d0 * d0), s1 = (sp0 + d0) / 2, c1 = (sp0 - d0) / 2, v = s1 / c1;
    const fig = RT("A", "B", "C", c1 * 4, s1 * 4, { an: [["B", "A", "C", "α"]] });
    return { t: "num", q: `Cho góc nhọn ${M("\\alpha")} thoả mãn ${M("\\sin\\alpha - \\cos\\alpha = " + VN(d0.toFixed(3)))}. Tính ${M("\\tan\\alpha")} (${LT(2)}).`, a: fx(v, 2), fig,
      gy: `Tính ${M("(\\sin\\alpha + \\cos\\alpha)^2 = 2 - (\\sin\\alpha - \\cos\\alpha)^2")}, rồi giải hệ tìm sin, côsin.`, c: { k: "m147", d0 },
      lg: LG(`Từ hiệu tìm tổng (nhờ ${M("\\sin^2 + \\cos^2 = 1")}), có tổng và hiệu thì tìm được từng số.`, [
        S(`${M("(\\sin\\alpha + \\cos\\alpha)^2 = 2 - " + VN(d0.toFixed(3)) + "^2 = " + VN(+(2 - d0 * d0).toFixed(4)))}.`, `${M("(a+b)^2 + (a-b)^2 = 2(a^2 + b^2)")} và ${PYT}.`, `Thay hiệu đã cho.`, [`${M("(\\sin\\alpha + \\cos\\alpha)^2 + (\\sin\\alpha - \\cos\\alpha)^2 = 2")}.`]),
        S(`${M("\\sin\\alpha + \\cos\\alpha = \\sqrt{" + VN(+(2 - d0 * d0).toFixed(4)) + "} \\approx " + C4(sp0))}.`, `Căn bậc hai số học; ${M("\\sin\\alpha + \\cos\\alpha > 0")}.`, `Lấy căn dương.`, [`${M("\\approx " + C4(sp0))}.`]),
        S(`${M("\\sin\\alpha \\approx " + C4(s1) + ",\\ \\cos\\alpha \\approx " + C4(c1) + ",\\ \\tan\\alpha = \\dfrac{\\sin\\alpha}{\\cos\\alpha} \\approx " + XR(v, 2))}.`, `Biết tổng S và hiệu D: số lớn ${M("= \\tfrac{S + D}{2}")}, số nhỏ ${M("= \\tfrac{S - D}{2}")}; ${M("\\tan\\alpha = \\dfrac{\\sin\\alpha}{\\cos\\alpha}")}.`, `Tính rồi chia.`, [`${M(C4(s1) + " : " + C4(c1) + " \\approx " + VN(v.toFixed(4)))}; làm tròn ${M(XR(v, 2))}.`], `Lỗi hay gặp: làm tròn sin, côsin quá sớm.`)],
        `${M("\\tan\\alpha \\approx " + XR(v, 2))}.`) };
  });
  // 148 đúng/sai: tồn tại hay không góc nhọn thoả mãn điều kiện
  add(10, LTC, "Xét sự tồn tại góc nhọn thoả mãn điều kiện (đúng/sai)", SGK + "Luyện tập chung chương IV (bài toán mở rộng)", r => {
    const ty = P(r, ["tong", "tich", "tc", "hieu"]);
    const v = GEN(r, () => { const v = ty === "tong" ? R(r, 80, 160) / 100 : ty === "tich" ? R(r, 10, 80) / 100 : ty === "tc" ? R(r, 120, 400) / 100 : R(r, -130, 130) / 100; const bd = ty === "tong" ? [1, Math.SQRT2] : ty === "tich" ? [0.5] : ty === "tc" ? [2] : [-1, 1]; return bd.every(b => Math.abs(v - b) > 0.02) ? v : 0; });
    const ok = ty === "tong" ? v > 1 && v <= Math.SQRT2 : ty === "tich" ? v > 0 && v <= 0.5 : ty === "tc" ? v >= 2 : v > -1 && v < 1;
    const EX = { tong: "\\sin\\alpha + \\cos\\alpha", tich: "\\sin\\alpha\\cdot\\cos\\alpha", tc: "\\tan\\alpha + \\cot\\alpha", hieu: "\\sin\\alpha - \\cos\\alpha" };
    const RG = { tong: `${M("1 < \\sin\\alpha + \\cos\\alpha \\le \\sqrt2 \\approx 1{,}414")}`, tich: `${M("0 < \\sin\\alpha\\cos\\alpha \\le \\tfrac12")}`, tc: `${M("\\tan\\alpha + \\cot\\alpha \\ge 2")}`, hieu: `${M("-1 < \\sin\\alpha - \\cos\\alpha < 1")}` };
    const WHY = { tong: [`Tổng hai cạnh góc vuông lớn hơn cạnh huyền nên ${M("\\sin\\alpha + \\cos\\alpha > 1")}.`, `${M("(\\sin\\alpha + \\cos\\alpha)^2 = 1 + 2\\sin\\alpha\\cos\\alpha \\le 2")} (vì ${M("2\\sin\\alpha\\cos\\alpha \\le \\sin^2\\alpha + \\cos^2\\alpha")}).`, `Mọi giá trị trong khoảng đó đều đạt được khi α thay đổi từ 0° đến 45°.`], tich: [`${M("\\sin\\alpha\\cos\\alpha > 0")}.`, `${M("(\\sin\\alpha - \\cos\\alpha)^2 \\ge 0")} cho ${M("2\\sin\\alpha\\cos\\alpha \\le 1")}.`, `Đạt mọi giá trị trong ${M("(0; \\tfrac12]")}.`], tc: [`${M("\\tan\\alpha\\cdot\\cot\\alpha = 1")} và ${M("x + \\tfrac1x \\ge 2")} với ${M("x > 0")}.`, `Mọi giá trị ${M("\\ge 2")} đều đạt được.`], hieu: [`${M("|\\sin\\alpha - \\cos\\alpha| < 1")} vì hiệu hai cạnh góc vuông nhỏ hơn cạnh huyền.`, `Khi α chạy từ 0° đến 90°, hiệu chạy từ gần −1 đến gần 1.`] };
    const fig = RT("A", "B", "C", 4, 3, { an: [["B", "A", "C", "α"]] });
    return { t: "tf", q: `Khẳng định: Có góc nhọn ${M("\\alpha")} thoả mãn ${M(EX[ty] + " = " + VN(v.toFixed(2)))}.`, a: ok, fig,
      gy: `Tìm khoảng giá trị mà ${M(EX[ty])} có thể nhận khi ${M("\\alpha")} nhọn.`, c: { k: "m148", ty, v },
      lg: LG(`Xác định tập giá trị của biểu thức khi α là góc nhọn, rồi xem ${VT(v.toFixed(2))} có thuộc tập đó không.`, [
        S(`${RG[ty]}.`, `${PYT}; bất đẳng thức tam giác; ${M("(a-b)^2 \\ge 0")}.`, `Đánh giá hai phía.`, WHY[ty]),
        S(`${M(VN(v.toFixed(2)))} ${ok ? "thuộc" : "không thuộc"} khoảng trên.`, `So sánh số.`, `Đối chiếu.`, [`Khẳng định ${ok ? "đúng" : "sai"}.`])],
        `Khẳng định ${ok ? "ĐÚNG" : "SAI"}.`) };
  });
  // 149 kéo thả: so sánh đường cao, phân giác, trung tuyến và hai cạnh góc vuông
  add(10, BTC, "So sánh đường cao, đường phân giác, đường trung tuyến", SGK + "Bài tập cuối chương IV (bài toán mở rộng)", r => {
    const n = P(r, [["A", "B", "C"], ["P", "Q", "R"], ["I", "K", "L"], ["A", "P", "Q"], ["O", "P", "Q"], ["A", "B", "E"], ["N", "P", "Q"]]), [A, B, C] = n, tang = R(r, 0, 1);
    const [c0, b0] = GEN(r, () => { const c0 = R(r, 3, 30), b0 = R(r, 3, 30); if (c0 === b0) return 0; const a0 = Math.hypot(c0, b0); const v = [b0 * c0 / a0, b0 * c0 * Math.SQRT2 / (b0 + c0), a0 / 2, c0, b0].sort((x, y) => x - y); for (let i = 1; i < 5; i++) if (v[i] - v[i - 1] < 0.15) return 0; return [c0, b0]; });
    const a0 = Math.hypot(c0, b0), ah = b0 * c0 / a0, ad = b0 * c0 * Math.SQRT2 / (b0 + c0), am = a0 / 2;
    const L0 = [[A + "H", ah], [A + "D", ad], [A + "M", am], [A + B, c0], [A + C, b0]], so = L0.slice().sort((x, y) => tang ? x[1] - y[1] : y[1] - x[1]);
    const pts = { [A]: [0, 0], [B]: [c0, 0], [C]: [0, b0] }; const t = b0 * c0 / (b0 + c0); pts.D = [t, t]; pts.M = [c0 / 2, b0 / 2]; const u = [-c0 / a0, b0 / a0]; const pr = (-c0) * u[0]; pts.H = [c0 + u[0] * (c0 * c0 / a0), u[1] * (c0 * c0 / a0)];
    const fig = FG({ P: pts, poly: [[A, B, C]], ra: [[A, B, C]], seg: [[A, "H", 0, 1.3], [A, "D", 1], [A, "M", 0, 1.3]], dot: ["H", "D", "M"], lb: [[A, B, c0 + " cm"], [A, C, b0 + " cm"]] });
    return { t: "order", q: `Cho tam giác ${n.join("")} vuông tại ${A} có ${M(A + B + " = " + c0)} cm, ${M(A + C + " = " + b0)} cm; ${A}H, ${A}D, ${A}M lần lượt là đường cao, đường phân giác, đường trung tuyến. Kéo thả để sắp xếp ${L0.map(x => M(x[0])).join(", ")} theo thứ tự ${tang ? "tăng dần" : "giảm dần"}.`, items: so.map(x => M(x[0])), fig,
      gy: `${A}H = ${A}${B}·${A}${C} : ${B}${C}; ${A}M = ${B}${C} : 2; ${A}D = ${A}${B}·${A}${C}·√2 : (${A}${B} + ${A}${C}).`, c: { k: "m149", c0, b0, tang, items: so.map(x => x[0]), N: [A, B, C] },
      lg: LG(`Tính từng đoạn: đường cao qua sin, trung tuyến bằng nửa cạnh huyền, phân giác bằng phương pháp diện tích (góc 45°).`, [
        S(`${M(B + C + " = \\sqrt{" + (c0 * c0 + b0 * b0) + "} \\approx " + C4(a0) + ",\\ " + A + "M \\approx " + C4(am))}.`, `Pythagore; trung tuyến ứng với cạnh huyền bằng nửa cạnh huyền.`, `Tính.`, [`${M(A + "M = \\dfrac{" + B + C + "}{2}")}.`]),
        S(`${M(A + "H = \\dfrac{" + c0 * b0 + "}{" + C4(a0) + "} \\approx " + C4(ah))}, ${M(A + "D = \\dfrac{" + c0 * b0 + "\\sqrt2}{" + (c0 + b0) + "} \\approx " + C4(ad))}.`, `${M(A + "H = " + A + B + "\\sin B")}; phân giác: ${M("S_{" + A + B + "D} + S_{" + A + "D" + C + "} = S_{" + A + B + C + "}")} với góc 45°.`, `Thay số.`, [`${M(A + "H \\approx " + C4(ah))}.`, `${M(A + "D \\approx " + C4(ad))}.`]),
        S(`${so.map(x => M(x[0])).join(tang ? " < " : " > ")}.`, `So sánh các số.`, `Luôn có ${M(A + "H \\le " + A + "D \\le " + A + "M")}.`, so.map(x => `${M(x[0] + " \\approx " + XR(x[1], 2))}.`))],
        `Thứ tự: ${so.map(x => M(x[0])).join(tang ? " < " : " > ")}.`) };
  });
  // 150 kéo thả: hệ phương trình với hai góc phụ nhau
  add(10, B11, "Hệ phương trình với hai góc phụ nhau", SGK + "Bài 11 (kết hợp hệ phương trình bậc nhất hai ẩn)", r => {
    const kind = P(r, ["sc", "tt"]);
    const [x, p, q] = GEN(r, () => { const x = R(r, 10, 80), p = R(r, 1, 4), q = R(r, 1, 4); if (x === 45) return 0; const d = p * x - q * (90 - x); return Math.abs(d) <= 150 && d !== 0 ? [x, p, q] : 0; });
    const y = 90 - x, d = p * x - q * y;
    const c1 = kind === "sc" ? `\\sin x = \\cos y` : `\\tan x\\cdot\\tan y = 1`;
    const c2 = `${cf(p)}x - ${cf(q)}y = ${d}^\\circ`;
    const slots = [String(x), String(y)];
    const extra = [...new Set([String(y + 10), String(Math.abs(x - 10)), String(x + y === 90 ? Math.round((90 + d) / 2) : 0), String(90 + x)])].filter(z => !slots.includes(z) && z !== "0").slice(0, 3);
    const fig = RT("A", "B", "C", 4 * cs(x), 4 * sn(x), { an: [["B", "A", "C", "x"], ["C", "A", "B", "y"]] });
    return { t: "fill", q: `Hai góc nhọn x, y (đo bằng độ) thoả mãn ${M(c1)} và ${M(c2)}. Kéo thả: ${M("x =")} [[1]]°, ${M("y =")} [[2]]°.`, slots, extra, fig,
      gy: `${kind === "sc" ? "sin x = cos y" : "tan x · tan y = 1"} cho x + y = 90°; ghép với phương trình còn lại thành hệ.`, c: { k: "m150", kind, p, q, d },
      lg: LG(`Điều kiện lượng giác cho ${M("x + y = 90^\\circ")}; cùng với phương trình bậc nhất còn lại lập thành hệ hai phương trình bậc nhất hai ẩn.`, [
        S(`${M("x + y = 90")}.`, kind === "sc" ? `Với góc nhọn: ${M("\\sin x = \\cos y")} khi và chỉ khi ${M("x + y = 90^\\circ")} (${M("\\cos y = \\sin(90^\\circ - y)")}, mỗi giá trị sin ứng với đúng một góc nhọn).` : `${M("\\tan x\\cdot\\tan y = 1")} nên ${M("\\tan x = \\cot y = \\tan(90^\\circ - y)")}, do đó ${M("x = 90^\\circ - y")}.`, `Đổi về cùng loại tỉ số.`, [`${M("x = 90^\\circ - y")}.`]),
        S(`${M("\\begin{cases} x + y = 90 \\\\ " + cf(p) + "x - " + cf(q) + "y = " + d + " \\end{cases}")}, ${M("x = " + x + ",\\ y = " + y)}.`, `Giải hệ bằng phương pháp thế hoặc cộng đại số (Chương I).`, `Thế ${M("y = 90 - x")}.`, [`${M(cf(p) + "x - " + cf(q) + "(90 - x) = " + d)}.`, `${M((p + q) + "x = " + (d + 90 * q))}, ${M("x = " + x)}.`, `${M("y = 90 - " + x + " = " + y)}.`], `Kiểm tra lại: ${M(p + "\\cdot " + x + " - " + q + "\\cdot " + y + " = " + d)}.`)],
        `${M("x = " + DG(x) + ",\\ y = " + DG(y))}.`) };
  });
  // 151 bát giác đều cắt từ hình vuông (trắc nghiệm)
  add(10, BTC, "Cắt hình vuông thành bát giác đều", SGK + "Bài tập cuối chương IV (bài toán mở rộng)", r => {
    const s0 = R(r, 2, 60), ask = P(r, ["canh", "goc"]);
    const v = ask === "canh" ? `${cf(s0)}(\\sqrt2 - 1)` : `\\dfrac{${cf(s0)}(2 - \\sqrt2)}{2}`;
    const W = ask === "canh" ? [`${cf(s0)}(2 - \\sqrt2)`, `\\dfrac{${s0}\\sqrt2}{2}`, `\\dfrac{${cf(s0)}(2 - \\sqrt2)}{2}`, `\\dfrac{${s0}}{3}`] : [`${cf(s0)}(\\sqrt2 - 1)`, `\\dfrac{${s0}}{3}`, `${cf(s0)}(2 - \\sqrt2)`, `\\dfrac{${s0}\\sqrt2}{4}`];
    const a = M(v), d = D3(a, SH(r, W.map(M)));
    const t = s0 * (2 - Math.SQRT2) / 2;
    const Pt = { A: [0, 0], B: [s0, 0], C: [s0, s0], D: [0, s0], E: [t, 0], F: [0, t] };
    const fig = FG({ P: Pt, seg: [["A", "B", 1], ["B", "C", 1], ["C", "D", 1], ["D", "A", 1], ["E", "F", 0, 1.6]], ra: [["A", "B", "D"]], lb: [["A", "E", "x"], ["A", "F", "x"]],
      pre: T => { const oc = [[t, 0], [s0 - t, 0], [s0, t], [s0, s0 - t], [s0 - t, s0], [t, s0], [0, s0 - t], [0, t]].map(T); return `<polygon points="${oc.map(p => p.map(f1).join(",")).join(" ")}" fill="#22D1FD" fill-opacity=".32" stroke="${NAVY}" stroke-width="1.8"/>`; }, hide: ["B", "C", "D"], cen: [s0 / 2, s0 / 2] });
    return { t: "mc", q: `Từ một tấm gỗ hình vuông cạnh ${s0} cm, người ta cắt bỏ bốn tam giác vuông cân ở bốn góc để được một bát giác đều (như hình). ${ask === "canh" ? "Độ dài cạnh của bát giác đều" : "Độ dài cạnh góc vuông x của mỗi tam giác bị cắt"} bằng`, a: a + " cm", d: d.map(z => z + " cm"), fig,
      gy: `Gọi x là cạnh góc vuông của tam giác cắt bỏ: cạnh bát giác = x√2 (cạnh huyền) = ${s0} − 2x.`, c: { k: "m151", s0, ask, opts: [a, ...d] },
      lg: LG(`Mỗi cạnh bát giác hoặc là cạnh huyền của tam giác vuông cân bị cắt, hoặc là phần còn lại trên cạnh hình vuông; hai loại cạnh này bằng nhau.`, [
        S(`Cạnh huyền ${M("EF = x\\sqrt2")}.`, `Tam giác vuông cân cạnh góc vuông x: ${M("EF = \\dfrac{x}{\\cos 45^\\circ} = x\\sqrt2")}.`, HT_TS, [`${M("\\cos 45^\\circ = \\tfrac{\\sqrt2}{2}")}.`]),
        S(`${M("x\\sqrt2 = " + s0 + " - 2x")}, ${M("x = \\dfrac{" + s0 + "}{2 + \\sqrt2} = \\dfrac{" + cf(s0) + "(2 - \\sqrt2)}{2}")}.`, `Bát giác đều có các cạnh bằng nhau; trục căn thức ở mẫu.`, `Phần còn lại trên một cạnh hình vuông là ${M(s0 + " - 2x")}.`, [`${M("x(2 + \\sqrt2) = " + s0)}.`, `${M("\\dfrac{" + s0 + "}{2+\\sqrt2} = \\dfrac{" + s0 + "(2-\\sqrt2)}{(2+\\sqrt2)(2-\\sqrt2)} = \\dfrac{" + s0 + "(2-\\sqrt2)}{2}")}.`]),
        ...(ask === "canh" ? [S(`Cạnh bát giác ${M("= x\\sqrt2 = " + v)}.`, `Thay x.`, `Nhân ${M("\\sqrt2")}.`, [`${M("\\dfrac{" + s0 + "(2-\\sqrt2)\\sqrt2}{2} = \\dfrac{" + s0 + "(2\\sqrt2 - 2)}{2} = " + v)}.`])] : [])],
        `Chọn ${a} cm.`) };
  });
  // 152 góc nhìn từ đỉnh tam giác đều tới một điểm trên cạnh đối diện
  add(10, BTC, "Tam giác đều: góc tạo bởi đoạn nối đỉnh với một điểm trên cạnh đối diện", SGK + "Bài tập cuối chương IV (bài toán mở rộng)", r => {
    const [a0, m0] = GEN(r, () => { const a0 = R(r, 4, 40), m0 = R(r, 1, a0 - 1); if (2 * m0 === a0) return 0; const hx = a0 / 2 - m0, g = 30 - atn(hx / (a0 * Math.sqrt(3) / 2)); return safe(g, 0) ? [a0, m0] : 0; });
    const h = a0 * Math.sqrt(3) / 2, hm = Math.abs(a0 / 2 - m0), t = atn(hm / h), g = m0 < a0 / 2 ? 30 - t : 30 + t;
    const fig = FG({ P: { A: [a0 / 2, h], B: [0, 0], C: [a0, 0], M: [m0, 0], H: [a0 / 2, 0] }, poly: [["A", "B", "C"]], seg: [["A", "M", 0, 1.5], ["A", "H", 1]], ra: [["H", "C", "A"]], an: [["A", "B", "M", "?", 26]], lb: [["B", "M", m0 + " cm"]], dot: ["M"] });
    return { t: "num", q: `Cho tam giác đều ABC cạnh ${a0} cm. Điểm M thuộc cạnh BC với ${M("BM = " + m0)} cm. Tính số đo góc ${M("\\widehat{BAM}")} (${LTD}).`, a: fx(g, 0), fig,
      gy: `Kẻ đường cao AH (H là trung điểm BC): ${M("\\widehat{BAH} = 30^\\circ")}, ${M("\\tan\\widehat{HAM} = \\dfrac{HM}{AH}")}.`, c: { k: "m152", a0, m0 },
      lg: LG(`Đường cao AH chia góc A thành hai góc 30°; góc BAM bằng 30° ${m0 < a0 / 2 ? "trừ" : "cộng"} góc HAM.`, [
        S(`${M("AH = " + a0 + "\\sin 60^\\circ = " + SQ(a0, 3, 2) + ",\\ HM = |" + VN(a0 / 2) + " - " + m0 + "| = " + VN(hm))}.`, HT_TS + ` Đường cao tam giác đều cũng là trung tuyến, phân giác.`, `BH = ${VT(a0 / 2)} cm.`, [`${M("AH \\approx " + C4(h))}.`]),
        S(`${M("\\tan\\widehat{HAM} = \\dfrac{" + VN(hm) + "}{" + C4(h) + "}")}, ${M("\\widehat{HAM} \\approx " + VN(t.toFixed(3)) + "^\\circ")}.`, `${M("\\tan\\alpha = \\dfrac{\\text{đối}}{\\text{kề}}")}.`, `Tam giác AHM vuông tại H.`, [`SHIFT tan: ${M(VN(t.toFixed(4)) + "^\\circ")}.`]),
        S(`${M("\\widehat{BAM} = 30^\\circ " + (m0 < a0 / 2 ? "-" : "+") + " \\widehat{HAM} \\approx " + DG(fx(g, 0)))}.`, `M nằm ${m0 < a0 / 2 ? "giữa B và H" : "giữa H và C"}; cộng góc.`, `Tính.`, [`${M("30 " + (m0 < a0 / 2 ? "-" : "+") + " " + VN(t.toFixed(4)) + " = " + VN(g.toFixed(4)))}; làm tròn ${M(DG(fx(g, 0)))}.`])],
        `${M("\\widehat{BAM} \\approx " + DG(fx(g, 0)))}.`) };
  });
  // 153 hình vuông: góc tạo bởi hai đoạn nối đỉnh tới hai điểm trên cạnh
  add(10, BTC, "Hình vuông: góc tạo bởi hai đoạn thẳng xuất phát từ một đỉnh", SGK + "Bài tập cuối chương IV (bài toán mở rộng)", r => {
    const [a0, m0, n0] = GEN(r, () => { const a0 = R(r, 4, 30), m0 = R(r, 1, a0), n0 = R(r, 1, a0); const g = 90 - atn(m0 / a0) - atn(n0 / a0); return g > 5 && safe(g, 0) ? [a0, m0, n0] : 0; });
    const g1 = atn(m0 / a0), g2 = atn(n0 / a0), g = 90 - g1 - g2;
    const fig = FG({ P: { A: [0, a0], B: [a0, a0], C: [a0, 0], D: [0, 0], M: [a0, a0 - m0], N: [n0, 0] }, poly: [["A", "B", "C", "D"]], op: .15, seg: [["A", "M", 0, 1.5], ["A", "N", 0, 1.5]], an: [["A", "M", "N", "?", 22]], lb: [["B", "M", m0 + " cm"], ["D", "N", n0 + " cm"]], dot: ["M", "N"] });
    return { t: "num", q: `Cho hình vuông ABCD cạnh ${a0} cm. Lấy M trên cạnh BC, N trên cạnh CD sao cho ${M("BM = " + m0)} cm, ${M("DN = " + n0)} cm. Tính số đo góc ${M("\\widehat{MAN}")} (${LTD}).`, a: fx(g, 0), fig,
      gy: `${M("\\widehat{MAN} = 90^\\circ - \\widehat{BAM} - \\widehat{DAN}")}, mỗi góc tính bằng tang.`, c: { k: "m153", a0, m0, n0 },
      lg: LG(`Góc vuông BAD được chia thành ba góc: BAM, MAN, NAD; hai góc ngoài tính được trong các tam giác vuông ABM, ADN.`, [
        S(`${M("\\tan\\widehat{BAM} = \\dfrac{" + m0 + "}{" + a0 + "}")}, ${M("\\widehat{BAM} \\approx " + VN(g1.toFixed(3)) + "^\\circ")}.`, `${M("\\tan\\alpha = \\dfrac{\\text{đối}}{\\text{kề}}")}.`, `Tam giác ABM vuông tại B.`, [`SHIFT tan(${m0} ÷ ${a0}).`]),
        S(`${M("\\tan\\widehat{DAN} = \\dfrac{" + n0 + "}{" + a0 + "}")}, ${M("\\widehat{DAN} \\approx " + VN(g2.toFixed(3)) + "^\\circ")}.`, `Như trên.`, `Tam giác ADN vuông tại D.`, [`SHIFT tan(${n0} ÷ ${a0}).`]),
        S(`${M("\\widehat{MAN} = 90^\\circ - " + VN(g1.toFixed(3)) + "^\\circ - " + VN(g2.toFixed(3)) + "^\\circ \\approx " + DG(fx(g, 0)))}.`, `Các tia AM, AN nằm trong góc BAD; cộng góc.`, `Trừ.`, [`${M(VN(g.toFixed(4)) + "^\\circ")}; làm tròn ${M(DG(fx(g, 0)))}.`], `Nhận xét: khi ${M("BM + DN = MN")} thì góc MAN = 45° (bài toán HSG quen thuộc).`)],
        `${M("\\widehat{MAN} \\approx " + DG(fx(g, 0)))}.`) };
  });
  // 154 giải tam giác biết hai cạnh và góc xen giữa: tìm góc
  add(10, BTC, "Tìm góc của tam giác biết hai cạnh và góc xen giữa", SGK + "Bài tập cuối chương IV (bài toán mở rộng)", r => {
    const n = P(r, NA), [A, B, C] = n;
    const [c0, a0, Bd] = GEN(r, () => { const c0 = R(r, 3, 30), a0 = R(r, 3, 30), Bd = R(r, 25, 80); if ([30, 45, 60].includes(Bd)) return 0; const bh = c0 * cs(Bd); if (bh >= a0 - 0.5) return 0; const g = atn(c0 * sn(Bd) / (a0 - bh)); return safe(g, 0) ? [c0, a0, Bd] : 0; });
    const ah = c0 * sn(Bd), bh = c0 * cs(Bd), hc = a0 - bh, g = atn(ah / hc);
    const fig = FG({ P: { [B]: [0, 0], [C]: [a0, 0], [A]: [bh, ah], H: [bh, 0] }, poly: [[A, B, C]], seg: [[A, "H", 1]], ra: [["H", C, A]], an: [[B, C, A, Bd + "°"], [C, A, B, "?"]], lb: [[A, B, c0 + " cm"], [B, C, a0 + " cm"]] });
    return { t: "num", q: `Cho tam giác ${n.join("")} có ${M(A + B + " = " + c0)} cm, ${M(B + C + " = " + a0)} cm và ${M(HAT(B) + " = " + DG(Bd))}. Tính số đo góc ${M(C)} (${LTD}).`, a: fx(g, 0), fig,
      gy: `Kẻ ${A}H vuông góc với ${B}${C}: ${A}H = ${A}${B}·sin ${B}, ${B}H = ${A}${B}·cos ${B}, H${C} = ${B}${C} − ${B}H; ${M("\\tan C = \\dfrac{" + A + "H}{H" + C + "}")}.`, c: { k: "m154", c0, a0, Bd },
      lg: LG(`Đường cao ${A}H tạo hai tam giác vuông; tam giác ${A}H${B} cho ${A}H, ${B}H; tam giác ${A}H${C} cho góc ${C}.`, [
        S(`${M(A + "H = " + c0 + "\\sin " + DG(Bd) + " \\approx " + C4(ah) + ",\\ " + B + "H = " + c0 + "\\cos " + DG(Bd) + " \\approx " + C4(bh))}.`, HT_TS, `Tam giác ${A}H${B} vuông tại H.`, [`${M("\\sin " + DG(Bd) + " \\approx " + C4(sn(Bd)) + ",\\ \\cos " + DG(Bd) + " \\approx " + C4(cs(Bd)))}.`]),
        S(`${M("H" + C + " = " + a0 + " - " + B + "H \\approx " + C4(hc))}.`, `H nằm giữa ${B} và ${C} (vì ${B}H < ${B}${C}).`, `Trừ.`, [`${M("H" + C + " \\approx " + C4(hc))}.`]),
        S(`${M("\\tan C = \\dfrac{" + A + "H}{H" + C + "} \\approx " + C4(ah / hc))}, ${M("\\widehat C \\approx " + DG(fx(g, 0)))}.`, `${M("\\tan\\alpha = \\dfrac{\\text{đối}}{\\text{kề}}")}, SHIFT tan.`, `Tam giác ${A}H${C} vuông tại H.`, [`${M(VN(g.toFixed(4)) + "^\\circ")}; làm tròn ${M(DG(fx(g, 0)))}.`])],
        `${M("\\widehat C \\approx " + DG(fx(g, 0)))}.`) };
  });
  // 155 chiều cao ngọn núi nhờ ảnh phản chiếu trên mặt hồ (trắc nghiệm)
  add(10, B12, "Bài toán thực tế: đo chiều cao núi nhờ ảnh phản chiếu trên mặt hồ", SGK + "Bài 12 (Vận dụng – bài toán mở rộng)", r => {
    const [e, al, be] = GEN(r, () => { const e = R(r, 5, 40), al = R(r, 5, 30), be = al + R(r, 2, 15); const H = e * (tn(be) + tn(al)) / (tn(be) - tn(al)); const x0 = 2 * e / (tn(be) - tn(al)); const vs = [H, H - e, (H + e) / 2, x0]; return safe(H, 0) && H < 9999 && new Set(vs.map(z => fx(z, 0))).size === 4 ? [e, al, be] : 0; });
    const x = 2 * e / (tn(be) - tn(al)), H = e + x * tn(al), o = z => M(fx(z, 0)) + " m";
    const d = [H - e, (H + e) / 2, x].map(o);
    const fig = FG({ P: { O: [0, e], W: [0, 0], T: [x, H], K: [x, e], R: [x, -H] }, poly: [["O", "K", "T"]], op: .15, seg: [["O", "R", 0, 1.3], ["T", "R", 1], ["O", "W", 1]], ra: [["K", "O", "T"]], an: [["O", "K", "T", al + "°", 30], ["O", "K", "R", be + "°", 22]], hide: ["W"],
      pre: T => { const p = T([-0.05 * x, 0]), q = T([x * 1.08, 0]); return `<line x1="${f1(p[0])}" y1="${f1(p[1])}" x2="${f1(q[0])}" y2="${f1(q[1])}" stroke="#2e86c1" stroke-width="1.8"/>`; }, xp: [[-0.05 * x, 0], [x * 1.08, 0]], lp: { O: [-1, 0] } });
    return { t: "mc", q: `Một người đứng tại điểm O cao ${e} m so với mặt hồ phẳng lặng, nhìn đỉnh núi T với góc nâng ${M(DG(al))} và nhìn ảnh phản chiếu R của đỉnh núi trong hồ với góc hạ ${M(DG(be))} (ảnh R đối xứng với T qua mặt hồ, như hình). Độ cao đỉnh núi so với mặt hồ (${LT(0)}) là`, a: o(H), d, fig,
      gy: `Gọi x là khoảng cách ngang: TK = x·tan ${al}°, KR = x·tan ${be}°; mà KR − TK = 2·${e} (vì T, R đối xứng qua mặt hồ).`, c: { k: "m155", e, al, be, opts: [o(H), ...d] },
      lg: LG(`Gọi H là độ cao đỉnh núi, K là điểm trên đường thẳng TR ngang tầm mắt: TK = H − ${e}, KR = H + ${e}.`, [
        S(`${M("H - " + e + " = x\\tan " + DG(al) + ",\\ H + " + e + " = x\\tan " + DG(be))}.`, HT_TS + ` Ảnh đối xứng nên R ở độ sâu H dưới mặt hồ.`, `Hai tam giác vuông OKT, OKR có chung cạnh OK = x.`, [`${M("\\tan " + DG(al) + " \\approx " + C4(tn(al)) + ",\\ \\tan " + DG(be) + " \\approx " + C4(tn(be)))}.`]),
        S(`Trừ vế: ${M(2 * e + " = x(\\tan " + DG(be) + " - \\tan " + DG(al) + ")")}, ${M("x \\approx " + VN(x.toFixed(3)))} m.`, `Giải hệ phương trình bậc nhất.`, `Trừ hai phương trình để khử H.`, [`${M("x = " + 2 * e + " : " + C4(tn(be) - tn(al)) + " \\approx " + VN(x.toFixed(3)))}.`]),
        S(`${M("H = " + e + " + x\\tan " + DG(al) + " \\approx " + fx(H, 0))} (m).`, `Thay x.`, `Tính.`, [`${M(e + " + " + VN((x * tn(al)).toFixed(3)) + " = " + VN(H.toFixed(3)))}; làm tròn ${fx(H, 0)}.`], `Gọn: ${M("H = " + e + "\\cdot\\dfrac{\\tan " + DG(be) + " + \\tan " + DG(al) + "}{\\tan " + DG(be) + " - \\tan " + DG(al) + "}")}.`)],
        `Chọn ${fx(H, 0)} m.`) };
  });
  // 156 góc dốc trung bình của con đường gồm hai đoạn dốc
  add(10, B12, "Bài toán thực tế: góc dốc trung bình của đường gấp khúc", SGK + "Bài 12 (Vận dụng – bài toán mở rộng)", r => {
    const [L1, a1, L2, a2] = GEN(r, () => { const L1 = R(r, 20, 300), a1 = R(r, 3, 25), L2 = R(r, 20, 300), a2 = R(r, 3, 25); if (a1 === a2) return 0; const X0 = L1 * cs(a1) + L2 * cs(a2), Y0 = L1 * sn(a1) + L2 * sn(a2); const g = atn(Y0 / X0); return safe(g, 1) && ok4(fx(g, 1)) ? [L1, a1, L2, a2] : 0; });
    const x1 = L1 * cs(a1), y1 = L1 * sn(a1), x2 = L2 * cs(a2), y2 = L2 * sn(a2), X0 = x1 + x2, Y0 = y1 + y2, g = atn(Y0 / X0);
    const fig = FG({ P: { A: [0, 0], B: [x1, y1], C: [X0, Y0], K: [X0, 0] }, poly: [["A", "K", "C"]], op: .12, seg: [["A", "B", 0, 2], ["B", "C", 0, 2], ["A", "C", 1], ["C", "K", 1]], ra: [["K", "A", "C"]], an: [["A", "K", "C", "?", 40]], lb: [["A", "B", L1 + " m"], ["B", "C", L2 + " m"]], W: 280, H: 150 });
    return { t: "num", q: `Một con đường lên dốc gồm hai đoạn thẳng: đoạn AB dài ${L1} m nghiêng ${M(DG(a1))}, tiếp theo đoạn BC dài ${L2} m nghiêng ${M(DG(a2))} so với phương nằm ngang. Tính góc tạo bởi đoạn thẳng AC với phương nằm ngang (${LT(1)}, đơn vị độ).`, a: fx(g, 1), fig,
      gy: `Cộng các độ cao và các khoảng cách ngang của hai đoạn, rồi tính tang góc.`, c: { k: "m156", L1, a1, L2, a2 },
      lg: LG(`Chiếu từng đoạn lên phương ngang và phương thẳng đứng; tổng các hình chiếu cho cạnh kề và cạnh đối của tam giác vuông AKC.`, [
        S(`Ngang: ${M(L1 + "\\cos " + DG(a1) + " + " + L2 + "\\cos " + DG(a2) + " \\approx " + C4(X0))}; cao: ${M(L1 + "\\sin " + DG(a1) + " + " + L2 + "\\sin " + DG(a2) + " \\approx " + C4(Y0))} (m).`, HT_TS, `Mỗi đoạn là cạnh huyền của một tam giác vuông.`, [`${M("AK \\approx " + C4(X0) + ",\\ KC \\approx " + C4(Y0))}.`]),
        S(`${M("\\tan\\widehat{CAK} = \\dfrac{KC}{AK} \\approx " + C4(Y0 / X0))}, ${M("\\widehat{CAK} \\approx " + VN(fx(g, 1)) + "^\\circ")}.`, `${M("\\tan\\alpha = \\dfrac{\\text{đối}}{\\text{kề}}")}, SHIFT tan.`, `Tam giác AKC vuông tại K.`, [`${M(VN(g.toFixed(4)) + "^\\circ \\approx " + VN(fx(g, 1)) + "^\\circ")}.`], `Lỗi hay gặp: lấy trung bình cộng hai góc (${VT(((a1 + a2) / 2).toFixed(1))}°) – sai khi hai đoạn dài khác nhau.`)],
        `Góc khoảng ${VT(fx(g, 1))}°.`) };
  });
  // 157 bóng của mái hiên trên tường
  add(10, B12, "Bài toán thực tế: bóng của mái hiên in trên tường", SGK + "Bài 12 (Vận dụng – bài toán mở rộng)", r => {
    const [w, al, be] = GEN(r, () => { const w = R(r, 5, 25) / 10, al = R(r, 5, 30), be = R(r, 30, 70); const v = w * sn(al) + w * cs(al) * tn(be); return safe(v, 2) && ok4(fx(v, 2)) ? [w, al, be] : 0; });
    const tx = w * cs(al), H0 = 3.2, ty = H0 - w * sn(al), v = w * sn(al) + tx * tn(be), S0 = H0 - v;
    const fig = FG({ P: { A: [0, H0], B: [tx, ty], S: [0, S0], K: [0, ty], G: [0, 0] }, hide: ["G"], poly: [["K", "B", "S"]], op: .2, seg: [["A", "B", 0, 3], ["B", "S", 1], ["B", "K", 1]], ra: [["K", "B", "S"]], an: [["B", "K", "S", be + "°", 20]], gr: [-0.3, tx * 1.6, 0], xp: [[tx * 1.6, 0]],
      pre: T => pole(T, [0, 0], [0, H0 * 1.08], 7, "#9aa7b8"), lp: { A: [-1, 0], K: [-1, 0], S: [-1, 0] } });
    return { t: "num", q: `Một mái hiên phẳng AB rộng ${VT(w)} m gắn vào tường thẳng đứng tại A, nghiêng xuống ${M(DG(al))} so với phương nằm ngang. Tia nắng chiếu tới tường tạo với phương nằm ngang góc ${M(DG(be))} (chiếu xuống, hướng vào tường). Bóng của mái hiên in trên tường từ A xuống tới điểm S. Tính độ dài AS (${LT(2)}, đơn vị mét).`, a: fx(v, 2), fig,
      gy: `Mép B thấp hơn A một đoạn AK = ${VT(w)}·sin ${al}° và cách tường BK = ${VT(w)}·cos ${al}°; tia nắng qua B xuống thêm KS = BK·tan ${be}°.`, c: { k: "m157", w, al, be },
      lg: LG(`Gọi K là hình chiếu của B trên tường: AS = AK + KS; mỗi đoạn tính trong một tam giác vuông.`, [
        S(`${M("AK = " + VN(w) + "\\sin " + DG(al) + " \\approx " + C4(w * sn(al)) + ",\\ BK = " + VN(w) + "\\cos " + DG(al) + " \\approx " + C4(tx))}.`, HT_TS, `Tam giác AKB vuông tại K, cạnh huyền AB = ${VT(w)} m.`, [`${M("\\sin " + DG(al) + " \\approx " + C4(sn(al)) + ",\\ \\cos " + DG(al) + " \\approx " + C4(cs(al)))}.`]),
        S(`${M("KS = BK\\tan " + DG(be) + " \\approx " + C4(tx * tn(be)))}.`, HT_TS, `Tam giác BKS vuông tại K: KS đối, BK kề góc KBS = ${be}°.`, [`${M("\\tan " + DG(be) + " \\approx " + C4(tn(be)))}.`]),
        S(`${M("AS = AK + KS \\approx " + XR(v, 2))} (m).`, `K nằm giữa A và S.`, `Cộng.`, [`${M(C4(w * sn(al)) + " + " + C4(tx * tn(be)) + " = " + C4(v))}; làm tròn ${M(XR(v, 2))}.`], `Lỗi hay gặp: bỏ qua độ nghiêng của mái (chỉ tính ${M("w\\tan\\beta")}).`)],
        `${M("AS \\approx " + XR(v, 2))} m.`) };
  });
  // 158 khoảng cách từ đỉnh đến trực tâm của tam giác cân
  add(10, BTC, "Tam giác cân: khoảng cách từ đỉnh tới trực tâm", SGK + "Bài tập cuối chương IV (bài toán mở rộng)", r => {
    const [a0, al] = GEN(r, () => { const a0 = R(r, 4, 40), al = 2 * R(r, 15, 42); if (al === 60) return 0; const v = a0 / 2 * (ct(al / 2) - tn(al / 2)); return safe(v, 1) && ok4(fx(v, 1)) ? [a0, al] : 0; });
    const am = a0 / 2 * ct(al / 2), hm = a0 / 2 * tn(al / 2), v = am - hm;
    const Ap = [a0 / 2, am], Bp = [0, 0], Cp = [a0, 0], Hp = [a0 / 2, hm];
    const u = [Ap[0] - Cp[0], Ap[1] - Cp[1]], ul = Math.hypot(...u), t = ((Bp[0] - Cp[0]) * u[0] + (Bp[1] - Cp[1]) * u[1]) / ul, K = [Cp[0] + u[0] / ul * t, Cp[1] + u[1] / ul * t];
    const fig = FG({ P: { A: Ap, B: Bp, C: Cp, M: [a0 / 2, 0], H: Hp, K }, poly: [["A", "B", "C"]], seg: [["A", "M", 1], ["B", "K", 1]], ra: [["M", "C", "A"], ["K", "C", "B"]], an: [["A", "B", "C", al + "°", 20], ["B", "M", "H", "", 26]], dot: ["H"], lb: [["B", "C", a0 + " cm"]], lp: { H: [1, 0.3] } });
    return { t: "num", q: `Cho tam giác ABC cân tại A có ${M("BC = " + a0)} cm, ${M("\\widehat{BAC} = " + DG(al))}. Gọi H là trực tâm của tam giác (giao điểm các đường cao). Tính AH (${LT(1)}, đơn vị cm).`, a: fx(v, 1), fig,
      gy: `H nằm trên đường cao AM (M trung điểm BC); ${M("\\widehat{HBM} = 90^\\circ - \\widehat C = " + DG(al / 2))}; AM = BM·cot ${al / 2}°, HM = BM·tan ${al / 2}°.`, c: { k: "m158", a0, al },
      lg: LG(`Trực tâm nằm trên đường cao AM; tính AM và HM rồi trừ.`, [
        S(`${M("AM = BM\\cot " + DG(al / 2) + " \\approx " + C4(am))}.`, HT_TS + ` Đường cao AM của tam giác cân là phân giác góc A, nên ${M("\\widehat{BAM} = " + DG(al / 2))}.`, `Tam giác ABM vuông tại M, BM = ${VT(a0 / 2)}.`, [`${M("AM = \\dfrac{BM}{\\tan " + DG(al / 2) + "}")}.`]),
        S(`${M("\\widehat{HBM} = " + DG(al / 2) + ",\\ HM = BM\\tan " + DG(al / 2) + " \\approx " + C4(hm))}.`, `Hai góc cùng phụ với góc C: ${M("\\widehat{HBM} = 90^\\circ - \\widehat C = \\widehat{MAC}")}.`, `BK vuông góc với AC nên tam giác BKC vuông tại K; tam giác HMB vuông tại M.`, [`${M("\\widehat C = 90^\\circ - " + DG(al / 2))}.`, `${M("\\widehat{HBM} = 90^\\circ - \\widehat C = " + DG(al / 2))}.`]),
        S(`${M("AH = AM - HM \\approx " + XR(v, 1))} (cm).`, `H nằm giữa A và M (tam giác nhọn).`, `Trừ.`, [`${M(C4(am) + " - " + C4(hm) + " = " + C4(v))}; làm tròn ${M(XR(v, 1))}.`])],
        `${M("AH \\approx " + XR(v, 1))} cm.`) };
  });
  // 159 chiều cao của tủ khi nghiêng
  add(10, B12, "Bài toán thực tế: chiều cao của vật hình chữ nhật khi nghiêng", SGK + "Bài 12 (Vận dụng – bài toán mở rộng)", r => {
    const [a0, b0, al] = GEN(r, () => { const a0 = R(r, 5, 25) / 10, b0 = R(r, 3, 12) / 10, al = R(r, 50, 85); const v = a0 * sn(al) + b0 * cs(al); return safe(v, 2) && ok4(fx(v, 2)) ? [a0, b0, al] : 0; });
    const v = a0 * sn(al) + b0 * cs(al);
    const PA = [0, b0 * cs(al)], PB = [b0 * sn(al), 0], PD = [PA[0] + a0 * cs(al), PA[1] + a0 * sn(al)], PC = [PB[0] + a0 * cs(al), PB[1] + a0 * sn(al)];
    const fig = FG({ P: { A: PA, B: PB, C: PC, D: PD, K: [PD[0], 0], G: [PC[0] + 0.3, 0] }, hide: ["G"], poly: [["A", "B", "C", "D"]], seg: [["D", "K", 1]], ra: [["K", "B", "D"], ["B", "A", "C"]], gr: [-0.2, PC[0] + 0.35, 0], an: [["B", "G", "C", al + "°", 20]], lb: [["B", "C", VT(a0) + " m"], ["A", "B", VT(b0) + " m"]], lp: { K: [0, 1] } });
    return { t: "num", q: `Một chiếc tủ có mặt bên là hình chữ nhật ABCD với ${M("BC = " + VN(a0))} m (chiều cao tủ) và ${M("AB = " + VN(b0))} m (chiều sâu). Khi kéo tủ, người ta nghiêng tủ để chỉ cạnh B chạm sàn và BC tạo với mặt sàn góc ${M(DG(al))} (như hình). Khi đó đỉnh cao nhất D cách mặt sàn bao nhiêu mét (${LT(2)})?`, a: fx(v, 2), fig,
      gy: `Độ cao của D = độ cao của A (do cạnh AB) + phần tăng thêm từ A đến D (song song BC).`, c: { k: "m159", a0, b0, al },
      lg: LG(`Chiếu đường gấp khúc B → A → D lên phương thẳng đứng: AD song song BC nên tạo với sàn góc ${al}°; AB vuông góc BC nên tạo với phương thẳng đứng góc ${al}°.`, [
        S(`Độ cao của A: ${M(VN(b0) + "\\cos " + DG(al) + " \\approx " + C4(b0 * cs(al)))} m.`, HT_TS + ` Vì ${M("AB \\perp BC")} nên góc giữa AB và phương thẳng đứng bằng ${al}°.`, `Tam giác vuông có cạnh huyền AB.`, [`${M("\\cos " + DG(al) + " \\approx " + C4(cs(al)))}.`]),
        S(`Từ A lên D cao thêm ${M(VN(a0) + "\\sin " + DG(al) + " \\approx " + C4(a0 * sn(al)))} m.`, HT_TS, `AD = BC = ${VT(a0)} m, song song BC.`, [`${M("\\sin " + DG(al) + " \\approx " + C4(sn(al)))}.`]),
        S(`Độ cao của D ${M("\\approx " + C4(b0 * cs(al)) + " + " + C4(a0 * sn(al)) + " \\approx " + XR(v, 2))} m.`, `Cộng hai phần.`, `Tính.`, [`${M(VN(v.toFixed(4)))}; làm tròn ${M(XR(v, 2))}.`], `Ứng dụng: biết khi nào tủ vướng trần nhà lúc dựng lên.`)],
        `D cách sàn khoảng ${VT(fx(v, 2))} m.`) };
  });
  // 160 giải tam giác biết ba cạnh: tìm góc
  add(10, BTC, "Tìm góc của tam giác khi biết ba cạnh", SGK + "Bài tập cuối chương IV (bài toán mở rộng)", r => {
    const n = P(r, NA), [A, B, C] = n;
    const [a0, b0, c0] = GEN(r, () => { const a0 = R(r, 4, 30), b0 = R(r, 4, 30), c0 = R(r, 4, 30); const s = [a0, b0, c0].sort((x, y) => x - y); if (s[0] + s[1] <= s[2] || s[2] * s[2] >= s[0] * s[0] + s[1] * s[1] - 1) return 0; const x = (b0 * b0 + c0 * c0 - a0 * a0) / (2 * c0); const g = acs(x / b0); return safe(g, 0) && ![30, 45, 60].includes(Math.round(g)) ? [a0, b0, c0] : 0; });
    const x = (b0 * b0 + c0 * c0 - a0 * a0) / (2 * c0), g = acs(x / b0), hh = Math.sqrt(b0 * b0 - x * x);
    const fig = FG({ P: { [A]: [0, 0], [B]: [c0, 0], [C]: [x, hh], H: [x, 0] }, poly: [[A, B, C]], seg: [[C, "H", 1]], ra: [["H", B, C]], an: [[A, B, C, "?"]], lb: [[A, B, c0 + " cm"], [A, C, b0 + " cm"], [B, C, a0 + " cm"]] });
    return { t: "num", q: `Cho tam giác nhọn ${n.join("")} có ${M(B + C + " = " + a0)} cm, ${M(C + A + " = " + b0)} cm, ${M(A + B + " = " + c0)} cm. Tính số đo góc ${M(A)} (${LTD}).`, a: fx(g, 0), fig,
      gy: `Kẻ ${C}H vuông góc với ${A}${B}, đặt ${A}H = x: ${M(C + "H^2 = " + b0 + "^2 - x^2 = " + a0 + "^2 - (" + c0 + " - x)^2")}.`, c: { k: "m160", a0, b0, c0 },
      lg: LG(`Đường cao ${C}H là cạnh chung của hai tam giác vuông; viết ${C}H² theo hai cách để tìm ${A}H, rồi ${M("\\cos A = \\dfrac{" + A + "H}{" + A + C + "}")}.`, [
        S(`${M(b0 * b0 + " - x^2 = " + a0 * a0 + " - (" + c0 + " - x)^2")}.`, `Định lí Pythagore trong tam giác ${A}H${C} và ${B}H${C}.`, `H nằm giữa ${A} và ${B} (tam giác nhọn), ${B}H = ${c0} − x.`, [`${M(C + "H^2 = " + A + C + "^2 - " + A + "H^2 = " + B + C + "^2 - " + B + "H^2")}.`]),
        S(`${M(2 * c0 + "x = " + (b0 * b0 + c0 * c0 - a0 * a0))}, ${M("x = " + VN(+x.toFixed(4)))}.`, `Khai triển ${M("(" + c0 + " - x)^2 = " + c0 * c0 + " - " + 2 * c0 + "x + x^2")}, các hạng tử ${M("x^2")} triệt tiêu.`, `Giải phương trình bậc nhất.`, [`${M(b0 * b0 + " - x^2 = " + a0 * a0 + " - " + c0 * c0 + " + " + 2 * c0 + "x - x^2")}.`, `${M(2 * c0 + "x = " + b0 * b0 + " + " + c0 * c0 + " - " + a0 * a0 + " = " + (b0 * b0 + c0 * c0 - a0 * a0))}.`]),
        S(`${M("\\cos A = \\dfrac{x}{" + b0 + "} \\approx " + C4(x / b0))}, ${M("\\widehat A \\approx " + DG(fx(g, 0)))}.`, `${M("\\cos\\alpha = \\dfrac{\\text{kề}}{\\text{huyền}}")}, SHIFT cos.`, `Tam giác ${A}H${C} vuông tại H.`, [`${M(VN(g.toFixed(4)) + "^\\circ")}; làm tròn ${M(DG(fx(g, 0)))}.`], `Nhận xét: ${M("\\cos A = \\dfrac{b^2 + c^2 - a^2}{2bc}")} (định lí côsin – sẽ học ở lớp 10).`)],
        `${M("\\widehat A \\approx " + DG(fx(g, 0)))}.`) };
  });
  /* ======================= ĐĂNG KÝ VÀO GAME ======================= */
  const LOP = "9", CH = 3, TEN_CH = "Chương IV. Hệ thức lượng trong tam giác vuông", TEN_NGAN = "Hệ thức lượng trong tam giác vuông";
  MAU.forEach((m, i) => {
    m.id = LOP + "." + (CH + 1) + "." + String(i + 1).padStart(3, "0");
    m.g = r => { const q = m.f(r); delete q.c; q.tag = { lop: LOP, chuong: TEN_CH, bai: m.bai, dang: m.dang, muc: m.lv <= 3 ? "NB" : m.lv <= 6 ? "TH" : m.lv <= 9 ? "VD" : "VDC", canh_gioi: m.lv, nguon: m.nguon, mau: m.id }; return q; };
  });
  window.VGTT_VDC = window.VGTT_VDC || {}; window.VGTT_VDC[LOP + "-" + CH] = MAU;
  const L = Array.from({ length: 10 }, () => []); MAU.forEach(m => L[m.lv - 1].push(m.g));
  const BAO = [
    "$\\sin\\alpha = \\dfrac{\\text{đối}}{\\text{huyền}},\\ \\cos\\alpha = \\dfrac{\\text{kề}}{\\text{huyền}},\\ \\tan\\alpha = \\dfrac{\\text{đối}}{\\text{kề}},\\ \\cot\\alpha = \\dfrac{\\text{kề}}{\\text{đối}}$",
    "$\\alpha + \\beta = 90^\\circ$ thì $\\sin\\alpha = \\cos\\beta,\\ \\tan\\alpha = \\cot\\beta$",
    "$b = a\\sin B = a\\cos C,\\quad b = c\\tan B = c\\cot C$",
    "$\\sin^2\\alpha + \\cos^2\\alpha = 1,\\quad \\tan\\alpha = \\dfrac{\\sin\\alpha}{\\cos\\alpha},\\quad \\tan\\alpha\\cdot\\cot\\alpha = 1$",
    "$\\sin 30^\\circ = \\tfrac12,\\ \\sin 45^\\circ = \\tfrac{\\sqrt2}{2},\\ \\sin 60^\\circ = \\tfrac{\\sqrt3}{2},\\ \\tan 60^\\circ = \\sqrt3$"
  ];
  const G = window.GAME_DE = window.GAME_DE || {};
  if (!(G[LOP] && G[LOP][CH])) G[LOP] = Object.assign(G[LOP] || {}, { [CH]: { ten: TEN_NGAN, lv: L, bao: BAO } });
})();

/* =====================================================================
   VẠN GIỚI TOÁN TIÊN – CÂU TỪ CÁC ĐỀ THẦY GIAO GIẢI (nạp 05/12/2026, web bản 219) – LỚP 9
   6 mẫu, mỗi mẫu là hàm sinh đổi số (cùng hàm sinh với bản nhân trong kho chung).
   Mẫu thuộc chương game đã mở → thêm vào cảnh giới của chương đó (NB/TH: 2/5, VD: 7–9, VDC: 10).
   Mẫu thuộc chương chưa mở → chờ trong window.VGTT_CHO, tự vào chương khi gói chương đó nằm TRÊN khối này.
   ⚠ KHỐI NÀY LUÔN ĐỂ Ở CUỐI FILE (thêm chương mới thì chèn lên trên khối này).
   ===================================================================== */
(function () {
  "use strict";
  const __m = {}; function __def(n, f) { __m[n] = { f }; }
  function require(n) { n = n.replace('./', ''); const x = __m[n]; if (!x.e) { const module = { exports: {} }; x.f(module, module.exports, require); x.e = module.exports; } return x.e; }
__def("lib.js",function(module,exports,require){
// Thư viện chung cho hàm sinh câu hỏi (kho chung + game) – 05/12/2026
const L = String.raw;
function RNG(seed){let s=(seed*2654435761+12345)>>>0||1;const f=()=>{s^=s<<13;s>>>=0;s^=s>>17;s^=s<<5;s>>>=0;return s/4294967296};
  f.i=(a,b)=>a+Math.floor(f()*(b-a+1)); f.pick=a=>a[Math.floor(f()*a.length)];
  f.shuffle=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(f()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a}; return f;}
function gcd(a,b){a=Math.abs(a);b=Math.abs(b);while(b){[a,b]=[b,a%b]}return a||1}
function fmt(x,d=6){ if(typeof x==='string')return x; let s=(+x.toFixed(d)).toString(); if(s==='-0')s='0'; return s.replace('.',',');}
function fr(p,q){ if(q<0){p=-p;q=-q} const g=gcd(p,q);p/=g;q/=g; if(q===1)return ''+p; return (p<0?'-':'')+L`\dfrac{`+Math.abs(p)+'}{'+q+'}';}
function frt(p,q){ if(q<0){p=-p;q=-q} const g=gcd(p,q);p/=g;q/=g; if(q===1)return ''+p; return (p<0?'-':'')+L`\tfrac{`+Math.abs(p)+'}{'+q+'}';}
// đa thức: hệ số từ bậc cao -> thấp, biến v
function poly(c,v='x'){let n=c.length-1,s='';c.forEach((a,i)=>{const k=n-i;if(!a)return;const sg=a<0?'-':'+';let m=Math.abs(a);let ms=(m===1&&k>0)?'':fmt(m);let t=k===0?fmt(m):k===1?ms+v:ms+v+'^{'+k+'}';s+=(s===''?(a<0?'-':''):sg)+t});return s||'0';}
function sg(a){return a<0?'- '+fmt(-a):'+ '+fmt(a)}
function lg2(steps,kl,pt){ // lời giải 2 tầng cho game
  return (pt?'Phân tích: '+pt+'\n':'')+steps.map((s,i)=>(s.lab||('Bước '+(i+1)+': '))+s.s+(s.d?' ⟦'+s.d+'⟧':'')).join('\n')+'\nKết luận: '+kl;}
function lgKho(steps,kl,pt){ // lời giải đầy đủ cho kho
  return (pt?'Phân tích chung: '+pt+'\n':'')+steps.map((s,i)=>(s.lab||('Bước '+(i+1)+': '))+s.s+(s.d?'\n'+s.d:'')).join('\n')+'\nKết luận: '+kl;}
function D(ct,dt,lam){ // khối siêu chi tiết
  return 'Công thức dùng: '+ct+'\nDùng thế nào: '+dt+'\nLàm chi tiết:\n'+lam.map(x=>'• '+x).join('\n');}
// ===== SVG =====
const NAVY='#0b1f5c',CY='#22D1FD',PX=37.8;
class Fig{constructor(){this.items=[];this.polys=[];this.labels=[];this.dots=[];this.fills=[];this.bb=[1e9,1e9,-1e9,-1e9]}
  _b(x,y){const b=this.bb;b[0]=Math.min(b[0],x);b[1]=Math.min(b[1],y);b[2]=Math.max(b[2],x);b[3]=Math.max(b[3],y)}
  P(p){return [p[0]*PX,-p[1]*PX]}
  line(pts,st='thay'){const q=pts.map(p=>this.P(p));q.forEach(p=>this._b(...p));this.polys.push(q);this.items.push({k:'pl',q,st});return this}
  seg(a,b,st){return this.line([a,b],st)}
  curve(f,t0,t1,st='thay',n=160){const pts=[];for(let i=0;i<=n;i++)pts.push(f(t0+(t1-t0)*i/n));return this.line(pts,st)}
  fill(pts,col=CY,op=0.3){const q=pts.map(p=>this.P(p));q.forEach(p=>this._b(...p));this.fills.push({q,col,op});return this}
  dot(p){const q=this.P(p);this._b(...q);this.dots.push(q);return this}
  arrow(a,b,st='truc'){const q=[this.P(a),this.P(b)];q.forEach(p=>this._b(...p));this.polys.push(q);this.items.push({k:'ar',q,st});return this}
  rightAngle(o,u,v,s=0.22){const n=x=>{const l=Math.hypot(x[0],x[1]);return[x[0]/l*s,x[1]/l*s]};const a=n(u),b=n(v);return this.line([[o[0]+a[0],o[1]+a[1]],[o[0]+a[0]+b[0],o[1]+a[1]+b[1]],[o[0]+b[0],o[1]+b[1]]],'mong')}
  // nhãn: txt dạng 'A', "A'", 'M_1', số đo...; it=true: nghiêng
  lab(txt,p,opt={}){this.labels.push({txt,q:this.P(p),it:opt.it!==false&&/^[A-Za-z]/.test(txt)&&!opt.up,fixed:opt.at?this.P(opt.at):null,pref:opt.pref,dmin:opt.dmin||7});return this}
  _w(t){const s=t.replace(/_\{?([^}]*)\}?/,'$1').replace(/\\/g,'');let w=0;for(const c of s)w+=(/[0-9,.]/.test(c)?8.2:/[a-z]/.test(c)?7.6:/[′']/.test(c)?4.5:/ /.test(c)?4:10.5);return w}
  _dist(cx,cy,w,h){ // khoảng cách từ hộp nhãn tới mọi nét/điểm/nhãn
    let m=1e9;const x0=cx-w/2,x1=cx+w/2,y0=cy-h/2,y1=cy+h/2;
    const dp=(px,py)=>{const dx=Math.max(x0-px,0,px-x1),dy=Math.max(y0-py,0,py-y1);return Math.hypot(dx,dy)};
    for(const q of this.polys)for(let i=0;i+1<q.length;i++){const [a,b]=[q[i],q[i+1]];const L2=Math.hypot(b[0]-a[0],b[1]-a[1]);const n=Math.max(2,Math.ceil(L2/2));for(let k=0;k<=n;k++){const px=a[0]+(b[0]-a[0])*k/n,py=a[1]+(b[1]-a[1])*k/n;const d=dp(px,py);if(d<m)m=d}}
    for(const d of this.dots){const v=dp(d[0],d[1])-1.5;if(v<m)m=v}
    for(const l of this.labels)if(l.box){const [bx,by,bw,bh]=l.box;const dx=Math.max(bx-bw/2-x1,0,x0-bx-bw/2),dy=Math.max(by-bh/2-y1,0,y0-by-bh/2);const v=Math.hypot(dx,dy)-3;if(v<m)m=v}
    return m;}
  place(){const cx=(this.bb[0]+this.bb[2])/2,cy=(this.bb[1]+this.bb[3])/2;
    for(const l of this.labels){const w=this._w(l.txt)+2,h=15;
      if(l.fixed){l.box=[l.fixed[0],l.fixed[1],w,h];continue}
      let best=null;const out=Math.atan2(l.q[1]-cy,l.q[0]-cx);
      for(let r=l.dmin;r<=30;r+=2){for(let k=0;k<24;k++){const th=k*Math.PI/12;const X=l.q[0]+Math.cos(th)*(r+w/2*Math.abs(Math.cos(th))*0.9),Y=l.q[1]+Math.sin(th)*(r+h/2*Math.abs(Math.sin(th))*0.9);
        let d=this._dist(X,Y,w,h);let pen=0;let dd=Math.abs(((th-(l.pref!==undefined?-l.pref*Math.PI/180:out))+3*Math.PI)%(2*Math.PI)-Math.PI);pen=dd*1.2+(r-l.dmin)*0.25;
        const sc=Math.min(d,9)-pen; if(d>=4.5&&(!best||sc>best.sc))best={sc,X,Y}}if(best&&r>l.dmin+6)break}
      if(!best){best={X:l.q[0]+14,Y:l.q[1]-14}}
      l.box=[best.X,best.Y,w,h];}
  }
  svg(){this.place();let b=this.bb.slice();for(const l of this.labels){const [x,y,w,h]=l.box;b[0]=Math.min(b[0],x-w/2);b[1]=Math.min(b[1],y-h/2);b[2]=Math.max(b[2],x+w/2);b[3]=Math.max(b[3],y+h/2)}
    const pad=6,W=b[2]-b[0]+2*pad,H=b[3]-b[1]+2*pad,ox=-b[0]+pad,oy=-b[1]+pad;const T=p=>(p[0]+ox).toFixed(1)+','+(p[1]+oy).toFixed(1);
    let s=`<svg xmlns="http://www.w3.org/2000/svg" width="${W.toFixed(0)}" height="${H.toFixed(0)}" viewBox="0 0 ${W.toFixed(1)} ${H.toFixed(1)}" font-family="TeX Gyre Termes,Times New Roman,serif" font-size="16"><defs><marker id="mt" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0,1 L10,5 L0,9 z" fill="#000"/></marker></defs><rect width="100%" height="100%" fill="#fff"/>`;
    for(const f of this.fills)s+=`<polygon points="${f.q.map(T).join(' ')}" fill="${f.col}" fill-opacity="${f.op}" stroke="none"/>`;
    const ST={thay:`stroke="${NAVY}" stroke-width="1.1"`,khuat:`stroke="${NAVY}" stroke-width="0.6" stroke-dasharray="4,2.7"`,giong:`stroke="${NAVY}" stroke-opacity="0.7" stroke-width="0.6" stroke-dasharray="1,2"`,mong:`stroke="${NAVY}" stroke-width="0.7"`,truc:`stroke="#000" stroke-width="0.8"`,do:`stroke="#C00000" stroke-width="1.4"`,dodut:`stroke="#C00000" stroke-width="1.2" stroke-dasharray="4,2.7"`};
    for(const it of this.items){if(it.k==='pl')s+=`<polyline points="${it.q.map(T).join(' ')}" fill="none" ${ST[it.st]||ST.thay} stroke-linecap="round" stroke-linejoin="round"/>`;
      else s+=`<line x1="${(it.q[0][0]+ox).toFixed(1)}" y1="${(it.q[0][1]+oy).toFixed(1)}" x2="${(it.q[1][0]+ox).toFixed(1)}" y2="${(it.q[1][1]+oy).toFixed(1)}" ${ST[it.st]||ST.truc} marker-end="url(#mt)"/>`}
    for(const d of this.dots)s+=`<circle cx="${(d[0]+ox).toFixed(1)}" cy="${(d[1]+oy).toFixed(1)}" r="1.6" fill="${NAVY}"/>`;
    for(const l of this.labels){const [x,y]=l.box;let t=l.txt.replace(/'/g,'′');let m=t.match(/^([^_]*)_\{?([^}]*)\}?(.*)$/);let body=m?`${esc(m[1])}<tspan font-size="11" dy="4">${esc(m[2])}</tspan>${m[3]?`<tspan dy="-4">${esc(m[3])}</tspan>`:''}`:esc(t);
      s+=`<text x="${(x+ox).toFixed(1)}" y="${(y+oy+5.5-(m?2:0)).toFixed(1)}" text-anchor="middle" fill="${NAVY}"${l.it?' font-style="italic"':''}>${body}</text>`}
    return s+'</svg>';}
}
function esc(s){return s.replace(/&/g,'&amp;').replace(/</g,'&lt;')}
const pr3=(p,k=0.38)=>[p[0]+k*p[1],p[2]+k*p[1]]; // chiếu song song kiểu SGK
module.exports={L,RNG,gcd,fmt,fr,frt,poly,sg,lg2,lgKho,D,Fig,pr3};

});
__def("mau_D.js",function(module,exports,require){
// ĐỀ D: Đề KSCL học kì I Toán 9 – Hệ thống Giáo dục Newton – Pascal 2026-2027 (tự luận)
const { L, fmt, fr, poly, D, Fig, gcd } = require('./lib.js');
const NG = 'Đề KSCL học kì I Toán 9 – Hệ thống Giáo dục Newton – Pascal 2026-2027';
const M = [], st = (s, d) => ({ s, d });
// I: biểu thức chứa căn
M.push({ id: 'D-I', lop: 9, dang: '9.9.5', muc: 'VD', loai: 'TL', gen(R, goc) {
  let a, b, x0; if (goc) { a = 3; b = 15; x0 = 25; } else { a = R.pick([2, 3, 4, 5]); b = a * a + R.pick([2, 4, 6, 8, 10, 12]); x0 = R.pick([16, 25, 36, 49].filter(v => v !== a * a)); }
  // P = 1/(√x−a) + (√x+b)/(x−a²) = (2√x + a + b)/((√x−a)(√x+a)); Q = (√x−a)/2 ; M = (√x + (a+b)/2)/(√x+a)
  if ((a + b) % 2) b += 1; const c = (a + b) / 2, s0 = Math.sqrt(x0), Qv = (s0 - a) / 2, Mmax = c / a;
  const Mx = `\\dfrac{\\sqrt x+${c}}{\\sqrt x+${a}}`;
  const steps = [st(L`a) $x=${x0}$ thoả mãn điều kiện, $\sqrt{${x0}}=${s0}$, $Q=\dfrac{${s0}-${a}}{2}=${fmt(Qv)}$.`, D('Thay giá trị của $x$ vào biểu thức.', 'Kiểm tra điều kiện trước khi thay.', [L`$Q=${fmt(Qv)}$`])), st(L`b) $x-${a * a}=(\sqrt x-${a})(\sqrt x+${a})$; $P=\dfrac{\sqrt x+${a}+\sqrt x+${b}}{(\sqrt x-${a})(\sqrt x+${a})}=\dfrac{2(\sqrt x+${c})}{(\sqrt x-${a})(\sqrt x+${a})}$.`, D('Hằng đẳng thức $A^2-B^2=(A-B)(A+B)$; quy đồng mẫu.', '', [L`Mẫu chung $(\sqrt x-${a})(\sqrt x+${a})$`])), st(L`$M=P\cdot Q=\dfrac{2(\sqrt x+${c})}{(\sqrt x-${a})(\sqrt x+${a})}\cdot\dfrac{\sqrt x-${a}}{2}=${Mx}$.`, D('Rút gọn thừa số chung ở tử và mẫu.', '', [L`$M=${Mx}$`])), st(L`c) $M=1+\dfrac{${c - a}}{\sqrt x+${a}}$. Vì $\sqrt x+${a}\ge${a}$ nên $M\le1+\dfrac{${c - a}}{${a}}=${fr(c, a)}$. Dấu "=" xảy ra khi $x=0$.`, D('Tách phần nguyên; phân số có tử dương lớn nhất khi mẫu nhỏ nhất.', '', [L`$\max M=${fr(c, a)}$ khi $x=0$`]))];
  return { q: L`Cho hai biểu thức $P=\dfrac{1}{\sqrt x-${a}}+\dfrac{\sqrt x+${b}}{x-${a * a}}$ và $Q=\dfrac{\sqrt x-${a}}{2}$ với $x\ge0$, $x\ne${a * a}$.\na) Tính giá trị của biểu thức $Q$ khi $x=${x0}$.\nb) Rút gọn biểu thức $M=P\cdot Q$.\nc) Tìm giá trị lớn nhất của biểu thức $M$.`, a: '', steps, kl: L`a) $Q=${fmt(Qv)}$; b) $M=${Mx}$; c) $\max M=${fr(c, a)}$ khi $x=0$.`, gy: 'Phân tích mẫu $x-' + a * a + '$ thành nhân tử.', kt: 'Quy đồng, rút gọn biểu thức chứa căn; tách phần nguyên để tìm GTLN.' };
} });
// II: PT bậc hai
M.push({ id: 'D-II', lop: 9, dang: '9.19.4', muc: 'TH', loai: 'TL', gen(R, goc) {
  // x² + 2(m−p)x − 2m + q = 0; Δ' = (m−p)² + 2m − q = m² −2(p−1)m + p² − q ; nghiệm kép: chọn q = 2p − 1 → Δ'=(m−(p−1))²
  let p, m0; if (goc) { p = 3; m0 = 5; } else { p = R.pick([2, 4, 5]); m0 = R.pick([p + 1, p + 2, p + 3]); }
  const q = 2 * p - 1, b2 = m0 - p, c0 = -2 * m0 + q, x1 = -b2 + Math.sqrt(b2 * b2 - c0), x2 = -b2 - Math.sqrt(b2 * b2 - c0), mk = p - 1;
  const steps = [st(L`a) Với $m=${m0}$: $x^2${b2 >= 0 ? '+' : '-'}${Math.abs(2 * b2)}x${c0 >= 0 ? '+' : '-'}${Math.abs(c0)}=0$, $\Delta'=${b2 * b2 - c0}$, $x_1=${fmt(x1)}$; $x_2=${fmt(x2)}$.`, D(L`Công thức nghiệm thu gọn: $\Delta'=b'^2-ac$, $x_{1,2}=\dfrac{-b'\pm\sqrt{\Delta'}}{a}$.`, '', [L`$S=\{${fmt(x1)};\ ${fmt(x2)}\}$`])), st(L`b) $\Delta'=(m-${p})^2-(-2m+${q})=m^2-${2 * mk}m+${mk * mk}=(m-${mk})^2$.`, D('Khai triển và thu gọn.', '', [L`$\Delta'=(m-${mk})^2$`])), st(L`Phương trình có nghiệm kép khi $\Delta'=0$, tức là $m=${mk}$.`, D('Nghiệm kép khi $\\Delta\'=0$.', '', [L`$m=${mk}$`]))];
  return { q: L`Cho phương trình: $x^2+2(m-${p})x-2m+${q}=0$.\na) Giải phương trình với $m=${m0}$.\nb) Tìm $m$ để phương trình có nghiệm kép.`, a: '', steps, kl: L`a) $S=\{${fmt(x1)};\ ${fmt(x2)}\}$; b) $m=${mk}$.`, gy: 'Tính $\\Delta\'$ theo $m$.', kt: L`$\Delta'=b'^2-ac$; nghiệm kép khi $\Delta'=0$.` };
} });
// III.1 hệ PT
M.push({ id: 'D-III1', lop: 9, dang: '9.3.2', muc: 'VD', loai: 'TL', gen(R, goc) {
  let ta, tb, gio, x, y; if (goc) { ta = 6; tb = 9; gio = 8; x = 50; y = 20; } else { ta = R.pick([5, 6, 8]); tb = R.pick([10, 12, 15]); for (;;) { x = R.i(20, 60); y = R.i(10, 40); if ((ta * x + tb * y) % 60 === 0) break; } gio = (ta * x + tb * y) / 60; }
  const N = x + y, T = gio * 60;
  const steps = [st(L`Gọi $x$, $y$ là số đơn từ ứng dụng A, B ($x,y\in\mathbb N^*$). Ta có hệ $\begin{cases}x+y=${N}\\${ta}x+${tb}y=${T}\end{cases}$ (đổi ${gio} giờ $=${T}$ phút).`, D('Lập hệ từ tổng số đơn và tổng thời gian.', '', [L`Hệ hai phương trình`])), st(L`Thế $x=${N}-y$: $${ta * N}+${tb - ta}y=${T}$, $y=${y}$; $x=${x}$.`, D('Phương pháp thế.', '', [L`$y=${y}$, $x=${x}$`])), st(L`Thoả mãn điều kiện.`, D('Kiểm tra điều kiện.', '', [L`A: ${x} đơn; B: ${y} đơn`]))];
  return { q: L`Giải bài toán sau bằng cách lập phương trình hoặc hệ phương trình. Anh Hải là nhân viên giao hàng công nghệ. Mỗi ngày, anh nhận đơn hàng từ hai ứng dụng khác nhau. Với ứng dụng A, anh Hải cần trung bình ${ta} phút để hoàn thành một đơn hàng. Với ứng dụng B, anh Hải cần trung bình ${tb} phút để hoàn thành một đơn hàng. Trong một ca làm việc ${gio} giờ, anh Hải đã hoàn thành tổng cộng ${N} đơn hàng từ cả hai ứng dụng trên. Hỏi anh Hải đã nhận bao nhiêu đơn hàng từ mỗi ứng dụng trong ca làm việc đó?`, a: '', steps, kl: L`Ứng dụng A: ${x} đơn; ứng dụng B: ${y} đơn.`, gy: 'Đổi giờ ra phút rồi lập hệ.', kt: 'Giải bài toán bằng cách lập hệ phương trình.' };
} });
// III.2 BPT
M.push({ id: 'D-III2', lop: 9, dang: '9.6.5', muc: 'VD', loai: 'TL', gen(R, goc) {
  let g, pc, ns; if (goc) { g = 35000; pc = 20; ns = 500000; } else { g = R.pick([30000, 40000, 45000, 50000]); pc = R.pick([10, 15, 25]); ns = R.pick([400000, 600000, 800000]); }
  const gg = g * (100 - pc) / 100, x = Math.floor(ns / gg + 1e-9), F = n => n.toLocaleString('de-DE').replace(/\./g, '\\,');
  const steps = [st(L`Gọi $x$ là số hộp mua được ($x\in\mathbb N^*$). Sau khi giảm $${pc}\%$, số tiền phải trả là $${F(g)}x\cdot${100 - pc}\%=${F(gg)}x$ (đồng).`, D('Giảm $p\\%$ tổng hoá đơn thì trả $(100-p)\\%$.', '', [L`$${F(gg)}x$`])), st(L`$${F(gg)}x\le${F(ns)}$ nên $x\le${fmt(ns / gg, 3)}$.`, D('Chia hai vế cho số dương, giữ chiều.', '', [L`$x\le${fmt(ns / gg, 3)}$`])), st(L`$x$ là số tự nhiên lớn nhất thoả mãn: $x=${x}$.`, D('Lấy phần nguyên.', '', [L`$${x}$`]))];
  return { q: L`Giải bài toán sau bằng cách lập bất phương trình. Chị An mua hộp quả châu để trang trí Noel cho công ty. Giá một hộp quả châu ban đầu là $${F(g)}$ đồng. Nhân dịp Giáng sinh cửa hàng có chương trình giảm giá thêm $${pc}\%$ tổng hóa đơn. Hỏi với ngân sách $${F(ns)}$ đồng, chị An mua được nhiều nhất bao nhiêu hộp quả châu? (Biết rằng cửa hàng chỉ bán theo hộp và không bán lẻ)`, a: '' + x, steps, kl: L`Mua được nhiều nhất ${x} hộp.`, gy: 'Lập bất phương trình theo ngân sách.', kt: 'Giải bất phương trình bậc nhất một ẩn; lấy nghiệm nguyên lớn nhất.' };
} });
// IV.1 khăn trải bàn
function figBan(dk, cm) { const f = new Fig(), rx = 2.2, ry = 0.55, h = 0.85;
  const top = t => [rx * Math.cos(t), ry * Math.sin(t)]; const pts = []; for (let i = 0; i <= 40; i++) pts.push(top(Math.PI + Math.PI * i / 40)); for (let i = 40; i >= 0; i--) { const p = top(Math.PI + Math.PI * i / 40); pts.push([p[0], p[1] - h]); }
  f.fill(pts, '#22D1FD', 0.3); f.curve(top, 0, 2 * Math.PI, 'thay'); f.seg([-rx, 0], [-rx, -h], 'thay').seg([rx, 0], [rx, -h], 'thay'); f.curve(t => [rx * Math.cos(t), ry * Math.sin(t) - h], Math.PI, 2 * Math.PI, 'thay');
  f.seg([-1.3, -h - 0.47], [-1.3, -h - 1.2], 'thay').seg([1.3, -h - 0.47], [1.3, -h - 1.2], 'thay').seg([0, -h - 0.55], [0, -h - 1.4], 'thay');
  f.seg([-rx, 0], [-rx, 1.05], 'giong').seg([rx, 0], [rx, 1.05], 'giong').seg([-rx, 0.85], [rx, 0.85], 'mong'); f.lab(fmt(dk) + ' m', [0, 0.85], { up: 1, pref: 90 });
  f.seg([rx, 0], [rx + 0.85, 0], 'giong').seg([rx, -h], [rx + 0.85, -h], 'giong').seg([rx + 0.65, 0], [rx + 0.65, -h], 'mong'); f.lab(cm + ' cm', [rx + 0.65, -h / 2], { up: 1, pref: 0 });
  return f.svg(); }
M.push({ id: 'D-IV1', lop: 9, dang: '9.15.2', muc: 'TH', loai: 'TL', gen(R, goc) {
  let dk, cm, gia; if (goc) { dk = 1.4; cm = 15; gia = 45000; } else { dk = R.pick([1.2, 1.6, 1.8]); cm = R.pick([10, 20, 25]); gia = R.pick([40000, 50000, 60000]); }
  const Rr = dk / 2 + cm / 100, S = Math.PI * Rr * Rr, T = Math.round(gia * S), F = n => n.toLocaleString('de-DE').replace(/\./g, '\\,');
  const steps = [st(L`a) Bán kính mặt bàn $${fmt(dk / 2)}$ m; khăn rủ thêm $${fmt(cm / 100)}$ m nên bán kính khăn $R=${fmt(Rr)}$ m.`, D('Trải phẳng khăn được hình tròn có bán kính bằng bán kính mặt bàn cộng phần rủ xuống.', '', [L`$R=${fmt(Rr)}$`])), st(L`$S=\pi R^2=\pi\cdot${fmt(Rr)}^2\approx${fmt(Math.round(S * 100) / 100)}$ (m²).`, D('Diện tích hình tròn $S=\\pi R^2$.', '', [L`$\approx${fmt(Math.round(S * 100) / 100)}$`])), st(L`b) Số tiền $=${F(gia)}\cdot\pi\cdot${fmt(Rr)}^2\approx${F(T)}$ (đồng).`, D('Nhân diện tích (chưa làm tròn) với đơn giá.', '', [L`$\approx${F(T)}$ đồng`]))];
  return { q: L`Một chiếc bàn ăn mặt tròn có đường kính là $${fmt(dk)}$ m. Người ta đặt may một chiếc khăn trải bàn hình tròn để phủ lên mặt bàn, sao cho mép khăn rủ xuống xung quanh mép bàn một đoạn đều bằng $${cm}$ cm.\na) Hỏi diện tích của chiếc khăn trải bàn đó là bao nhiêu m²? (làm tròn kết quả đến chữ số thập phân thứ hai).\nb) Tính số tiền cần trả để mua chiếc khăn trải bàn đó, biết giá vải may khăn là $${F(gia)}$ đồng/m² (làm tròn kết quả đến hàng đơn vị).`, a: '', steps, kl: L`a) $S\approx${fmt(Math.round(S * 100) / 100)}$ m²; b) khoảng $${F(T)}$ đồng.`, gy: 'Bán kính khăn = bán kính bàn + phần rủ xuống.', kt: 'Diện tích hình tròn $S=\\pi R^2$.', figDe: figBan(dk, cm) };
} });
// IV.2 hình học chứng minh (không nhân bản)
M.push({ id: 'D-IV2', lop: 9, dang: '9.29.3', muc: 'VDC', loai: 'TL', khongNhan: true, gen(R, goc) {
  const steps = [st(L`a) $\widehat{OAC}=90^\circ$ ($AC$ là tiếp tuyến), $\widehat{OMC}=90^\circ$ ($CM$ là tiếp tuyến). $A$, $M$ cùng nhìn $OC$ dưới góc vuông nên $ACMO$ nội tiếp đường tròn đường kính $OC$.`, D('Tiếp tuyến vuông góc với bán kính tại tiếp điểm; hai điểm cùng nhìn một đoạn dưới góc vuông thì thuộc đường tròn đường kính đó.', '', [L`$ACMO$ nội tiếp`])), st(L`b) $\triangle PAC\backsim\triangle PMO$ (g.g: $\widehat P$ chung, $\widehat{PAC}=\widehat{PMO}=90^\circ$) nên $PA\cdot PO=PC\cdot PM$. $AC\parallel BD$ (cùng vuông góc $AB$), theo hệ quả Thalès $\dfrac{CP}{DP}=\dfrac{AC}{BD}=\dfrac{CM}{DM}$ (vì $CA=CM$, $DB=DM$), nên $CM\cdot DP=CP\cdot DM$.`, D('Tam giác đồng dạng; hệ quả định lí Thalès; tính chất hai tiếp tuyến cắt nhau.', '', [L`Hai đẳng thức được chứng minh`])), st(L`c) $\widehat{AMB}=90^\circ$. Trong $\triangle AMF$ vuông tại $M$ có $CA=CM$ nên $C$ là trung điểm $AF$; tương tự $D$ là trung điểm $BE$. Gọi $E'=PF\cap BD$: $\dfrac{BE'}{AF}=\dfrac{PB}{PA}=\dfrac{BD}{AC}$ nên $BE'=2BD=BE$, do đó $E'$ trùng $E$. Vậy $E$, $F$, $P$ thẳng hàng.`, D('Góc nội tiếp chắn nửa đường tròn; tam giác vuông có điểm trên cạnh huyền cách đều đỉnh góc vuông và một đầu thì là trung điểm; Thalès.', '', [L`$E$, $F$, $P$ thẳng hàng`]))];
  return { q: L`Cho nửa đường tròn $(O)$ đường kính $AB$. Điểm $M$ ($M$ khác $A$, $B$) nằm trên nửa đường tròn. Tiếp tuyến tại $M$ cắt tiếp tuyến tại $A$ và $B$ của đường tròn $(O)$ lần lượt tại $C$ và $D$.\na) Chứng minh rằng: tứ giác $ACMO$ nội tiếp.\nb) Gọi $P$ là giao điểm $CD$ và $AB$. Chứng minh: $PA\cdot PO=PC\cdot PM$ và $CM\cdot DP=CP\cdot DM$.\nc) Gọi $E$ là giao điểm của $AM$ và $BD$; $F$ là giao điểm của $AC$ và $BM$. Chứng minh ba điểm $E$, $F$, $P$ thẳng hàng.`, a: '', steps, kl: 'Đã chứng minh a), b), c).', gy: 'Dùng tính chất hai tiếp tuyến cắt nhau và Thalès với $AC\\parallel BD$.', kt: 'Tứ giác nội tiếp; tam giác đồng dạng; hệ quả Thalès; góc nội tiếp chắn nửa đường tròn.', figLgFile: 'l9_hinh.png' };
} });
// V tối ưu thuê xe
M.push({ id: 'D-V', lop: 9, dang: '9.5.7', muc: 'VDC', loai: 'TL', gen(R, goc) {
  for (let it = 0; it < 3000; it++) { let ng, hg, nA, nB, gA, gB, pA, hA, pB, hB; if (goc) { ng = 28; hg = 9; nA = 10; nB = 9; gA = 4; gB = 3; pA = 4; hA = 0.6; pB = 2; hB = 1.5; } else { pA = R.pick([4, 5]); pB = R.pick([2, 3]); hA = R.pick([0.5, 0.6, 0.8]); hB = R.pick([1.5, 2]); gA = R.pick([4, 5]); gB = R.pick([3, 4]); const x = R.i(3, 7), y = R.i(3, 6); ng = pA * x + pB * y; hg = +(hA * x + hB * y).toFixed(2); nA = 10; nB = 9; }
    let best = null; for (let x = 0; x <= nA; x++) for (let y = 0; y <= nB; y++) if (pA * x + pB * y >= ng && hA * x + hB * y >= hg - 1e-9) { const c = gA * x + gB * y; if (!best || c < best.c) best = { c, x, y, n: 1 }; else if (c === best.c) best.n++; }
    if (!best || best.n > 1) continue; // nghiệm duy nhất
    // tách T = gA x + gB y = u(pA x + pB y) + v(hA x + hB y)
    const det = pA * hB - pB * hA, u = (gA * hB - gB * hA) / det, v = (pA * gB - pB * gA) / det; if (!goc && (u < 0 || v < 0 || Math.abs(u * ng + v * hg - best.c) > 1e-6 || Math.abs(pA * best.x + pB * best.y - ng) > 1e-9 || Math.abs(hA * best.x + hB * best.y - hg) > 1e-9)) continue;
    const steps = [st(L`Gọi $x$, $y$ là số xe A, B cần thuê ($x,y\in\mathbb N$; $x\le${nA}$; $y\le${nB}$). Điều kiện: $${pA}x+${pB}y\ge${ng}$ (người) và $${fmt(hA)}x+${fmt(hB)}y\ge${fmt(hg)}$ (tấn hàng). Chi phí $T=${gA}x+${gB}y$ (triệu đồng).`, D('Lập các bất đẳng thức từ yêu cầu chở người và chở hàng.', '', [L`$T=${gA}x+${gB}y$`])), st(L`Ta có $T=${fmt(u, 4)}(${pA}x+${pB}y)+${fmt(v, 4)}(${fmt(hA)}x+${fmt(hB)}y)\ge${fmt(u, 4)}\cdot${ng}+${fmt(v, 4)}\cdot${fmt(hg)}=${fmt(best.c)}$. Dấu "=" xảy ra khi $x=${best.x}$, $y=${best.y}$ (thoả mãn điều kiện).`, D('Biểu diễn chi phí theo hai biểu thức đã bị chặn dưới rồi cộng hai bất đẳng thức cùng chiều.', '', [L`$T_{\min}=${fmt(best.c)}$`]))];
    const mo = goc ? 'Hưởng ứng chương trình "Tình nguyện mùa hè 2026", một đoàn tình nguyện cần thuê xe để chở 28 người và 9 tấn hàng để giúp đỡ đồng bào hai tỉnh miền núi Hà Giang và Sơn La.' : L`Một đoàn tình nguyện cần thuê xe để chở ${ng} người và $${fmt(hg)}$ tấn hàng.`;
    return { q: mo + L` Nơi thuê xe và $${fmt(hg)}$ tấn hàng. Nơi thuê xe có hai loại xe A và B, trong đó loại xe A có ${nA} chiếc và loại xe B có ${nB} chiếc. Một chiếc xe loại A cho thuê với giá ${gA} triệu đồng, một chiếc xe loại B cho thuê với giá ${gB} triệu đồng. Biết rằng mỗi chiếc xe loại A có thể chở được tối đa ${pA} người và $${fmt(hA)}$ tấn hàng, mỗi xe loại B chở được tối đa ${pB} người và $${fmt(hB)}$ tấn hàng. Hỏi đoàn tình nguyện phải thuê bao nhiêu xe mỗi loại để chi phí bỏ ra là ít nhất?`, a: '', steps, kl: L`Thuê ${best.x} xe A và ${best.y} xe B, chi phí ít nhất $${fmt(best.c)}$ triệu đồng.`, gy: 'Tách chi phí thành tổ hợp của hai điều kiện.', kt: 'Cộng các bất đẳng thức cùng chiều; bài toán tối ưu thực tế.', _best: best }; }
  throw new Error('D-V');
} });
module.exports = { M, NG, DE: 'D' };

});

  const {RNG,lg2}=require('lib.js');
  const DSL=['a','b','c','d'];
  const TLR={ // lớp 9 tự luận → một câu điền số
    'D-I':o=>{const k=o.kl.match(/\\max M=(?:\\dfrac\{(\d+)\}\{(\d+)\}|(-?[\d,]+))/)||[];return {q:o.q.split('\na)')[0]+'\nTìm giá trị lớn nhất của biểu thức $M=P\\cdot Q$ (ghi phân số dạng a/b nếu cần).',a:k[3]||(k[1]&&k[1]+'/'+k[2])};},
    'D-II':o=>({q:o.q.split('\na)')[0]+'\nTìm $m$ để phương trình có nghiệm kép.',a:(o.kl.match(/b\) \$m=(-?[\d,]+)\$/)||[])[1]}),
    'D-III1':o=>({q:o.q+'\n✍ Điền số đơn hàng anh Hải nhận từ ứng dụng A.',a:(o.kl.match(/dụng A: (\d+)/)||[])[1]}),
    'D-III2':o=>({q:o.q,a:o.a}),
    'D-IV1':o=>({q:o.q.split('\nb)')[0].replace('\na)','\n'),a:(o.kl.match(/S\\approx\s*([\d,]+)/)||[])[1]}),
    'D-V':o=>({q:o.q+'\n✍ Điền chi phí thuê xe ít nhất (đơn vị: triệu đồng).',a:(o.kl.match(/\$(\d+)\$ triệu/)||[])[1]})
  };
  const fixFig=s=>s?s.replace('<svg ','<svg class="tc-fig" '):'';
  const num=s=>{s=String(s).trim().replace(',','.');const q=s.match(/^(-?\d+(?:\.\d+)?)\/(\d+)$/);return q?+q[1]/+q[2]:/^-?\d+(\.\d+)?$/.test(s)?+s:NaN};
  function hop(q){if(q.t==='mc')return q.d.length===3&&new Set([q.a,...q.d]).size===4;if(q.t==='num')return !isNaN(num(q.a));return typeof q.a==='boolean';}
  function adapt(m,r,x){const sd=1+Math.floor(r()*2e9);
    for(let k=0;k<40;k++){let q=null;try{q=adapt1(m,m.gen(RNG(sd+k*7919),false),r,x)}catch(e){q=null}if(q&&hop(q))return q;}
    return adapt1(m,m.gen(RNG(1),true),r,x);}
  function adapt1(m,o,r,x){
    const base={gy:o.gy||'',fig:fixFig(o.figDe),tag:x.tag};
    if(m.loai==='TN'){const op=o.opts.map(x=>String(x).replace(/\.\s*$/,''));return Object.assign(base,{t:'mc',q:o.q,a:op[0],d:op.slice(1,4),lg:lg2(o.steps,o.kl,o.pt)});}
    if(m.loai==='TLN')return Object.assign(base,{t:'num',q:o.q,a:String(o.a),lg:lg2(o.steps,o.kl,o.pt)});
    if(m.loai==='DS'){const i=Math.floor(r()*4),ok=o.dap[i]==='Đ';
      let st=o.steps.filter(s=>s.lab&&s.lab.trim().startsWith(DSL[i]+')'));if(!st.length)st=o.steps;
      st=st.map(s=>Object.assign({},s,{lab:null}));
      return Object.assign(base,{t:'tf',q:o.q+'\nKhẳng định: '+o.y[i],a:ok,lg:lg2(st,'Khẳng định trên '+(ok?'ĐÚNG':'SAI')+'.',o.pt)});}
    const t=TLR[m.id](o);return Object.assign(base,{t:'num',q:t.q,a:String(t.a),lg:lg2(o.steps,o.kl,o.pt)});
  }
  const MAU={};require("mau_D.js").M.forEach(m=>MAU[m.id]=m);
  const DS=[{"id":"D-I","c":2,"lv":6,"tag":"9|Chương III. Căn bậc hai và căn bậc ba|Bài 9. Biến đổi đơn giản và rút gọn biểu thức chứa căn thức bậc hai|9.9.5 Rút gọn biểu thức tổng hợp|VD|cảnh giới 7|Trích Đề KSCL học kì I Toán 9 – Hệ thống Giáo dục Newton – Pascal 2026-2027"},{"id":"D-II","c":5,"lv":4,"tag":"9|Chương VI. Hàm số y = ax² (a ≠ 0). Phương trình bậc hai một ẩn|Bài 19. Phương trình bậc hai một ẩn|9.19.4 Tìm m để phương trình có nghiệm, có hai nghiệm phân biệt|TH|cảnh giới 5|Trích Đề KSCL học kì I Toán 9 – Hệ thống Giáo dục Newton – Pascal 2026-2027"},{"id":"D-III1","c":0,"lv":8,"tag":"9|Chương I. Phương trình và hệ hai phương trình bậc nhất hai ẩn|Bài 3. Giải bài toán bằng cách lập hệ phương trình|9.3.2 Bài toán thực tế: tổng số lượng, giá tiền|VD|cảnh giới 9|Trích Đề KSCL học kì I Toán 9 – Hệ thống Giáo dục Newton – Pascal 2026-2027"},{"id":"D-III2","c":1,"lv":6,"tag":"9|Chương II. Phương trình và bất phương trình bậc nhất một ẩn|Bài 6. Bất phương trình bậc nhất một ẩn|9.6.5 Bài toán thực tế|VD|cảnh giới 7|Trích Đề KSCL học kì I Toán 9 – Hệ thống Giáo dục Newton – Pascal 2026-2027"},{"id":"D-IV1","c":4,"lv":4,"tag":"9|Chương V. Đường tròn|Bài 15. Độ dài của cung tròn. Diện tích hình quạt tròn và hình vành khuyên|9.15.2 Bài toán thực tế|TH|cảnh giới 5|Trích Đề KSCL học kì I Toán 9 – Hệ thống Giáo dục Newton – Pascal 2026-2027"},{"id":"D-V","c":1,"lv":9,"tag":"9|Chương II. Phương trình và bất phương trình bậc nhất một ẩn|Bài 5. Bất đẳng thức và tính chất|9.5.7 Bài toán quy hoạch tuyến tính|VDC|cảnh giới 10|Trích Đề KSCL học kì I Toán 9 – Hệ thống Giáo dục Newton – Pascal 2026-2027"}];
  const G = window.GAME_DE = window.GAME_DE || {}; const CHO = window.VGTT_CHO = window.VGTT_CHO || {};
  DS.forEach(x => { const m = MAU[x.id]; if (!m) return; const g = r => adapt(m, r, x); g.tag = x.tag;
    if (G["9"] && G["9"][x.c]) G["9"][x.c].lv[x.lv].push(g); else (CHO["9|" + x.c] = CHO["9|" + x.c] || []).push({ lv: x.lv, g }); });
})();

/* ==== Bản 280 (09/12/2026): ĐỀ KHẢO SÁT THÁNG 12 TOÁN 9 THCS TRƯNG VƯƠNG (HÀ NỘI) 2026-2027 – 11 mẫu hàm sinh (lời giải 2 tầng ⟦…⟧, không ⇔ ⇒), hình SVG theo số liệu ==== */
(function(){"use strict";
  const R=String.raw;
  const NAVY="#1F3864";
  const ri=(r,a,b)=>a+Math.floor(r()*(b-a+1));
  const pick=(r,arr)=>arr[Math.floor(r()*arr.length)%arr.length];
  const vn=x=>String(x).replace('.','{,}');
  const r2=x=>Math.round(x*100)/100;
  const fmt2=x=>vn(r2(x).toFixed(2));
  function gcd(a,b){a=Math.abs(a);b=Math.abs(b);while(b){[a,b]=[b,a%b]}return a}
  function frac(p,q){if(q<0){p=-p;q=-q}const g=gcd(p,q)||1;p/=g;q/=g;return q===1?String(p):R`\dfrac{${p}}{${q}}`}
  function sq(k){return R`\sqrt{${k}}`}
  const NL=x=>String(x).replace(/\\n(?=[^a-z])/g,'\n');
  function lg2(pt,steps,kl){return NL('Phân tích: '+pt+'\n'+steps.map((s,i)=>'Bước '+(i+1)+': '+s[0]+' ⟦'+s[1]+'⟧').join('\n')+'\nKết luận: '+kl)}
  const T=(x,y,s,it,anc)=>`<text x="${x}" y="${y}" dy=".35em" text-anchor="${anc||'middle'}" fill="${NAVY}"${it?' font-style="italic"':''}>${s}</text>`;
  const SVG=(w,h,body)=>`<svg viewBox="0 0 ${w} ${h}" class="tc-fig" xmlns="http://www.w3.org/2000/svg" font-family="Times New Roman,serif" font-size="13">${body}</svg>`;
  /* hình chuồng chia k ngăn */
  function figChuong(k){const W=240,H=80,x0=30,y0=12;let b=`<rect x="${x0}" y="${y0}" width="${W}" height="${H}" fill="#22D1FD" fill-opacity="0.15" stroke="${NAVY}" stroke-width="1.6"/>`;
    for(let i=1;i<k;i++){const x=x0+W*i/k;b+=`<line x1="${x}" y1="${y0}" x2="${x}" y2="${y0+H}" stroke="${NAVY}" stroke-width="1.6"/>`}
    b+=`<line x1="${x0}" y1="${y0+H+16}" x2="${x0+W}" y2="${y0+H+16}" stroke="${NAVY}" stroke-width="0.8"/>`;
    b+=`<line x1="${x0}" y1="${y0+H+10}" x2="${x0}" y2="${y0+H+22}" stroke="${NAVY}" stroke-width="0.8"/><line x1="${x0+W}" y1="${y0+H+10}" x2="${x0+W}" y2="${y0+H+22}" stroke="${NAVY}" stroke-width="0.8"/>`;
    b+=T(x0+W/2,y0+H+31,'y',1)+T(x0-13,y0+H/2,'x',1);return SVG(W+50,H+50,b)}
  /* hoạ tiết 2n hình quạt đen trắng, có thể cắt tâm */
  function figQuat(n,cut){const cx=80,cy=80,Rr=66,rr=cut?Math.round(66*cut):0;let b='';const N=2*n;
    for(let i=0;i<N;i+=2){const a1=2*Math.PI*(i+1)/N,a2=2*Math.PI*(i+2)/N;
      const p=(a,rad)=>[ (cx+rad*Math.cos(a)).toFixed(1),(cy-rad*Math.sin(a)).toFixed(1)];
      const A=p(a1,Rr),B=p(a2,Rr);
      if(rr){const C=p(a2,rr),D=p(a1,rr);b+=`<path d="M${D} L${A} A${Rr} ${Rr} 0 0 0 ${B} L${C} A${rr} ${rr} 0 0 1 ${D} Z" fill="#222"/>`}
      else b+=`<path d="M${cx},${cy} L${A} A${Rr} ${Rr} 0 0 0 ${B} Z" fill="#222"/>`;}
    b+=`<circle cx="${cx}" cy="${cy}" r="${Rr}" fill="none" stroke="${NAVY}" stroke-width="1.6"/>`;
    if(rr)b+=`<circle cx="${cx}" cy="${cy}" r="${rr}" fill="none" stroke="${NAVY}" stroke-width="1.6"/>`;
    b+=`<circle cx="${cx}" cy="${cy}" r="2" fill="${NAVY}"/>`+((rr&&rr<26)?'':T(cx-9,cy-10,'O',1));return SVG(160,160,b)}
  /* hình tam giác ABC, đường cao BE, CF, trực tâm H, I trung điểm AH, O trung điểm BC */
  function figTG(){const P={A:[103,14],B:[20,214],C:[270,214]};
    const ft=(p,a,b)=>{const dx=b[0]-a[0],dy=b[1]-a[1],t=((p[0]-a[0])*dx+(p[1]-a[1])*dy)/(dx*dx+dy*dy);return[a[0]+t*dx,a[1]+t*dy]};
    const E=ft(P.B,P.A,P.C),F=ft(P.C,P.A,P.B),D=ft(P.A,P.B,P.C);
    const H=[D[0],P.B[1]-(P.B[1]-E[1])*(D[0]-P.B[0])/(E[0]-P.B[0])];const I=[(P.A[0]+H[0])/2,(P.A[1]+H[1])/2],O=[(P.B[0]+P.C[0])/2,P.B[1]];
    const f=p=>p[0].toFixed(1)+','+p[1].toFixed(1);const L=(p,q,w)=>`<line x1="${p[0].toFixed(1)}" y1="${p[1].toFixed(1)}" x2="${q[0].toFixed(1)}" y2="${q[1].toFixed(1)}" stroke="${NAVY}" stroke-width="${w||1}"/>`;
    const rI=Math.hypot(P.A[0]-I[0],P.A[1]-I[1]);
    let b=`<polygon points="${f(P.A)} ${f(P.B)} ${f(P.C)}" fill="none" stroke="${NAVY}" stroke-width="1.6"/>`+L(P.B,E)+L(P.C,F)+L(P.A,D)+L(I,E)+L(O,E)+`<circle cx="${I[0].toFixed(1)}" cy="${I[1].toFixed(1)}" r="${rI.toFixed(1)}" fill="none" stroke="${NAVY}" stroke-width="1"/>`;
    b+=`<path d="M${P.B[0]},${P.B[1]} A125 125 0 0 1 ${P.C[0]},${P.C[1]}" fill="none" stroke="${NAVY}" stroke-width="0.8" stroke-dasharray="4 3"/>`;
    for(const p of [H,I,O,E,F])b+=`<circle cx="${p[0].toFixed(1)}" cy="${p[1].toFixed(1)}" r="2" fill="${NAVY}"/>`;
    b+=T(P.A[0],P.A[1]-9,'A',1)+T(P.B[0]-9,P.B[1]+8,'B',1)+T(P.C[0]+9,P.C[1]+8,'C',1)+T(E[0]+11,E[1]-6,'E',1)+T(F[0]-11,F[1],'F',1)+T(H[0]+12,H[1]+19,'H',1)+T(I[0]-11,I[1]+2,'I',1)+T(O[0],O[1]+12,'O',1);
    return SVG(290,232,b)}

  const MAU={};
  /* M1 – Bài I.1: rút gọn biểu thức số chứa căn (NB) */
  MAU.TV1=r=>{const k=pick(r,[2,3,5,6,7]);let m,n;do{m=ri(r,1,6);n=ri(r,1,6)}while(m===n||(m+n)%2);const p=(m+n)/2,A=p*(k+1);
    return{t:'num',md:'NB',q:R`Rút gọn biểu thức $A=\sqrt{${m*m*k}}+\sqrt{${n*n*k}}+${p===1?'':p}\left(\sqrt{${k}}-1\right)^2$.`+'\n✍ Điền giá trị của $A$.',
      a:String(A),gy:R`Đưa thừa số ra ngoài dấu căn rồi khai triển bình phương.`,
      lg:lg2('Đưa thừa số ra ngoài dấu căn, khai triển hằng đẳng thức, các số hạng chứa căn triệt tiêu.',[
        [R`$\sqrt{${m*m*k}}=${m}\sqrt{${k}}$; $\sqrt{${n*n*k}}=${n}\sqrt{${k}}$.`,R`Công thức dùng: $\sqrt{a^2b}=a\sqrt{b}$ với $a\ge 0$, $b\ge 0$.\nDùng thế nào: tách số dưới dấu căn thành (số chính phương) nhân $${k}$.\nLàm chi tiết:\n• $${m*m*k}=${m*m}\cdot ${k}$ nên $\sqrt{${m*m*k}}=${m}\sqrt{${k}}$\n• $${n*n*k}=${n*n}\cdot ${k}$ nên $\sqrt{${n*n*k}}=${n}\sqrt{${k}}$`],
        [R`$\left(\sqrt{${k}}-1\right)^2=${k+1}-2\sqrt{${k}}$.`,R`Công thức dùng: $(a-b)^2=a^2-2ab+b^2$.\nDùng thế nào: $a=\sqrt{${k}}$, $b=1$.\nLàm chi tiết:\n• $\left(\sqrt{${k}}\right)^2=${k}$; $2\cdot\sqrt{${k}}\cdot 1=2\sqrt{${k}}$\n• Kết quả $${k}-2\sqrt{${k}}+1=${k+1}-2\sqrt{${k}}$`],
        [R`$A=${m+n}\sqrt{${k}}+${p}\left(${k+1}-2\sqrt{${k}}\right)=${A}$.`,R`Công thức dùng: cộng các căn đồng dạng $a\sqrt{k}+b\sqrt{k}=(a+b)\sqrt{k}$.\nDùng thế nào: nhân phân phối rồi gom các số hạng chứa $\sqrt{${k}}$.\nLàm chi tiết:\n• $${p}\left(${k+1}-2\sqrt{${k}}\right)=${p*(k+1)}-${2*p}\sqrt{${k}}$\n• $${m+n}\sqrt{${k}}-${2*p}\sqrt{${k}}=0$\n• Còn lại $A=${A}$`]],
        R`$A=${A}$.`),_p:{m,n,p,k,A}}};
  /* M2 – Bài I.2a: c − k√(x²−2hx+h²) = e (TH) */
  MAU.TV2=r=>{const h=ri(r,2,7),d=ri(r,1,5),k=pick(r,[2,3]),e=ri(r,1,9),c=e+k*d,hoi=pick(r,['lon','tich']);
    const ans=hoi==='lon'?h+d:h*h-d*d;
    return{t:'num',md:'TH',q:R`Tìm $x$, biết $${c}-${k}\sqrt{x^2-${2*h}x+${h*h}}=${e}$.`+'\n✍ Điền '+(hoi==='lon'?'nghiệm lớn hơn.':'tích các nghiệm.'),a:String(ans),
      gy:R`$x^2-${2*h}x+${h*h}=(x-${h})^2$ và $\sqrt{A^2}=|A|$.`,
      lg:lg2('Nhận ra hằng đẳng thức dưới dấu căn, đưa về phương trình chứa giá trị tuyệt đối.',[
        [R`$\sqrt{x^2-${2*h}x+${h*h}}=|x-${h}|$.`,R`Công thức dùng: $a^2-2ab+b^2=(a-b)^2$ và $\sqrt{A^2}=|A|$.\nDùng thế nào: $a=x$, $b=${h}$.\nLàm chi tiết:\n• $x^2-${2*h}x+${h*h}=(x-${h})^2$\n• $\sqrt{(x-${h})^2}=|x-${h}|$`],
        [R`$${c}-${k}|x-${h}|=${e}$, suy ra $|x-${h}|=${d}$.`,R`Công thức dùng: chuyển vế, chia hai vế cho số khác $0$.\nDùng thế nào: chuyển $${e}$ sang trái, chia cho $${k}$.\nLàm chi tiết:\n• $${k}|x-${h}|=${c}-${e}=${c-e}$\n• $|x-${h}|=${c-e}:${k}=${d}$`],
        [R`$x-${h}=${d}$ hoặc $x-${h}=-${d}$, nên $x=${h+d}$ hoặc $x=${h-d}$.`,R`Công thức dùng: $|X|=a$ (với $a>0$) khi $X=a$ hoặc $X=-a$.\nDùng thế nào: $X=x-${h}$, $a=${d}$.\nLàm chi tiết:\n• $x=${h}+${d}=${h+d}$\n• $x=${h}-${d}=${h-d}$`+(hoi==='tich'?R`\n• Tích: $${h+d}\cdot ${h-d<0?'('+(h-d)+')':h-d}=${ans}$`:'')]],
        hoi==='lon'?R`Nghiệm lớn hơn là $x=${h+d}$.`:R`Hai nghiệm $${h+d}$ và $${h-d}$, tích bằng $${ans}$.`),_p:{h,d,k,e,c,hoi,ans}}};
  /* M3 – Bài I.2b: √(ax+b) = x − c (VD) */
  MAU.TV3=r=>{let a,b,c,x0,x1;do{c=ri(r,1,4);x0=c+ri(r,1,8);x1=ri(r,-3,c-1);a=x0+x1-2*c;b=c*c-x0*x1}while(a<1||a>9||Math.abs(b)>30||b===0);
    const bb=b>0?'+'+b:String(b);
    return{t:'num',md:'VD',q:R`Giải phương trình $\sqrt{${a===1?'':a}x${bb}}=x-${c}$.`+'\n✍ Điền nghiệm của phương trình.',a:String(x0),
      gy:R`Đặt điều kiện vế phải không âm, bình phương hai vế rồi thử lại.`,
      lg:lg2('Phương trình dạng $\\sqrt{f(x)}=g(x)$: cần $g(x)\\ge 0$, bình phương hai vế đưa về phương trình bậc hai, đối chiếu điều kiện.',[
        [R`Điều kiện $x-${c}\ge 0$, tức là $x\ge ${c}$. Bình phương: $${a===1?'':a}x${bb}=(x-${c})^2$.`,R`Công thức dùng: với $g(x)\ge 0$ thì $\sqrt{f(x)}=g(x)$ khi và chỉ khi $f(x)=g(x)^2$.\nDùng thế nào: $f(x)=${a===1?'':a}x${bb}$, $g(x)=x-${c}$.\nLàm chi tiết:\n• Vế trái là căn bậc hai nên không âm, vế phải cũng phải không âm: $x\ge ${c}$\n• Khi đó $f(x)=g(x)^2\ge 0$ nên căn luôn có nghĩa`],
        [R`$x^2-${2*c+a}x+${c*c-b}=0$ có nghiệm $x=${x0}$, $x=${x1}$.`.replace('+-','-'),R`Công thức dùng: $(x-c)^2=x^2-2cx+c^2$; phương trình bậc hai giải bằng phân tích hoặc công thức nghiệm.\nDùng thế nào: khai triển rồi chuyển vế.\nLàm chi tiết:\n• $(x-${c})^2=x^2-${2*c}x+${c*c}$\n• $x^2-${2*c}x+${c*c}-${a===1?'':a}x-(${b})=0$\n• $x^2-${2*c+a}x+${c*c-b}=0$\n• $(x-${x0})(x-(${x1}))=0$`.replace(/\+-/g,'-')],
        [R`Đối chiếu $x\ge ${c}$: loại $x=${x1}$, nhận $x=${x0}$.`,R`Công thức dùng: nghiệm phải thoả điều kiện đã đặt.\nDùng thế nào: so từng nghiệm với $${c}$.\nLàm chi tiết:\n• $${x1}<${c}$ nên loại\n• $${x0}\ge ${c}$ nên nhận\nKiểm tra lại: $\sqrt{${a*x0+b}}=${x0-c}=${x0}-${c}$`]],
        R`Phương trình có nghiệm $x=${x0}$.`),_p:{a,b,c,x0,x1}}};
  /* M4 – Bài II.1: tính A tại x = s² (NB) */
  MAU.TV4=r=>{let p,q,s;do{p=ri(r,1,5);q=ri(r,1,5);s=ri(r,2,9)}while(s===p);const v=frac(s-p,s+q);
    const d=[frac(s*s-p,s*s+q),frac(s+p,s-q===0?s+q+1:s-q),frac(s-p,s-q===0?s+q+2:s-q)];
    const ds=[...new Set(d.filter(x=>x!==v))];while(ds.length<3)ds.push(frac(s-p+ds.length+1,s+q));
    return{t:'mc',md:'NB',q:R`Cho $A=\dfrac{\sqrt{x}-${p}}{\sqrt{x}+${q}}$ với $x\ge 0$. Tính giá trị của $A$ khi $x=${s*s}$.`,a:'$'+v+'$',d:ds.slice(0,3).map(x=>'$'+x+'$'),
      gy:R`$\sqrt{${s*s}}=${s}$ rồi thay vào.`,
      lg:lg2('Kiểm tra điều kiện, tính căn rồi thay vào biểu thức.',[
        [R`$x=${s*s}$ thoả mãn, $\sqrt{${s*s}}=${s}$.`,R`Công thức dùng: $\sqrt{a^2}=a$ với $a\ge 0$.\nDùng thế nào: $${s*s}=${s}^2$.\nLàm chi tiết:\n• $${s*s}\ge 0$ nên thoả điều kiện\n• $\sqrt{${s*s}}=${s}$`],
        [R`$A=\dfrac{${s}-${p}}{${s}+${q}}=${v}$.`,R`Công thức dùng: thay giá trị vào biểu thức, rút gọn phân số.\nDùng thế nào: thay $\sqrt{x}=${s}$.\nLàm chi tiết:\n• Tử: $${s}-${p}=${s-p}$\n• Mẫu: $${s}+${q}=${s+q}$\n• $A=${v}$\nLỗi hay gặp: thay $x=${s*s}$ trực tiếp thay cho $\sqrt{x}$.`]],
        R`Chọn $${v}$.`),_p:{p,q,s}}};
  /* M5 – Bài II.2: rút gọn B (TH) */
  MAU.TV5=r=>{let m,k,n,Tt,u,v;do{m=ri(r,1,4);k=ri(r,1,4);n=ri(r,2,5);Tt=ri(r,3,9);u=Tt-m-k;v=Tt*n-m*n+k*n}while(u<1||v<1);
    const kq=R`\dfrac{${Tt}}{\sqrt{x}-${n}}`;
    return{t:'mc',md:'TH',q:R`Rút gọn $B=\dfrac{${m}}{\sqrt{x}-${n}}+\dfrac{${k}}{\sqrt{x}+${n}}-\dfrac{${u===1?'':u}\sqrt{x}+${v}}{${n*n}-x}$ với $x\ge 0$, $x\ne ${n*n}$.`,
      a:'$'+kq+'$',d:[R`$\dfrac{${Tt}}{\sqrt{x}+${n}}$`,R`$\dfrac{${m+k}}{\sqrt{x}-${n}}$`,R`$\dfrac{${Tt}\sqrt{x}}{x-${n*n}}$`],
      gy:R`Đổi dấu $${n*n}-x=-(x-${n*n})$, mẫu chung $x-${n*n}$.`,
      lg:lg2('Đổi dấu phân thức cuối, quy đồng với mẫu chung $(\\sqrt{x}-'+n+')(\\sqrt{x}+'+n+')$, rút gọn.',[
        [R`$-\dfrac{${u===1?'':u}\sqrt{x}+${v}}{${n*n}-x}=\dfrac{${u===1?'':u}\sqrt{x}+${v}}{x-${n*n}}$.`,R`Công thức dùng: $-\dfrac{A}{B}=\dfrac{A}{-B}$.\nDùng thế nào: $-(${n*n}-x)=x-${n*n}$.\nLàm chi tiết:\n• $x-${n*n}=\left(\sqrt{x}-${n}\right)\left(\sqrt{x}+${n}\right)$ với $x\ge 0$`],
        [R`Tử chung: $${m}(\sqrt{x}+${n})+${k}(\sqrt{x}-${n})+${u===1?'':u}\sqrt{x}+${v}=${Tt}\sqrt{x}+${Tt*n}$.`,R`Công thức dùng: quy đồng mẫu số rồi cộng tử.\nDùng thế nào: nhân tử và mẫu phân thức thứ nhất với $\sqrt{x}+${n}$, phân thức thứ hai với $\sqrt{x}-${n}$.\nLàm chi tiết:\n• $${m}(\sqrt{x}+${n})=${m}\sqrt{x}+${m*n}$\n• $${k}(\sqrt{x}-${n})=${k}\sqrt{x}-${k*n}$\n• Cộng: $(${m}+${k}+${u})\sqrt{x}+(${m*n}-${k*n}+${v})=${Tt}\sqrt{x}+${Tt*n}$`],
        [R`$B=\dfrac{${Tt}\left(\sqrt{x}+${n}\right)}{\left(\sqrt{x}-${n}\right)\left(\sqrt{x}+${n}\right)}=${kq}$.`,R`Công thức dùng: rút gọn nhân tử chung khác $0$.\nDùng thế nào: $\sqrt{x}+${n}>0$.\nLàm chi tiết:\n• Đặt $${Tt}$ làm nhân tử chung ở tử\n• Chia cả tử và mẫu cho $\sqrt{x}+${n}$`]],
        R`Chọn $${kq}$.`),_p:{m,k,n,Tt,u,v}}};
  /* M6 – Bài II.3: tìm x để P ≤ q − √x (VDC) */
  MAU.TV6=r=>{let n,p,s,q,Tt;do{n=ri(r,2,6);p=ri(r,1,4);s=ri(r,1,5);q=p+2*s;Tt=s*s+q*p}while(s===n||Tt>60);
    return{t:'num',md:'VDC',q:R`Cho $A=\dfrac{\sqrt{x}-${n}}{\sqrt{x}+${p}}$ và $B=\dfrac{${Tt}}{\sqrt{x}-${n}}$ với $x\ge 0$, $x\ne ${n*n}$. Xét $P=AB$. Tìm $x$ để $P\le ${q}-\sqrt{x}$.`+'\n✍ Điền giá trị $x$.',a:String(s*s),
      gy:R`Xét hiệu $P-(${q}-\sqrt{x})$, tử số là một bình phương.`,
      lg:lg2('Rút gọn $P$, xét hiệu đưa về dạng $\\dfrac{(\\sqrt{x}-'+s+')^2}{\\sqrt{x}+'+p+'}\\le 0$.',[
        [R`$P=\dfrac{${Tt}}{\sqrt{x}+${p}}$.`,R`Công thức dùng: nhân hai phân thức, rút gọn nhân tử chung.\nDùng thế nào: $\sqrt{x}-${n}\ne 0$ vì $x\ne ${n*n}$.\nLàm chi tiết:\n• $P=\dfrac{\sqrt{x}-${n}}{\sqrt{x}+${p}}\cdot\dfrac{${Tt}}{\sqrt{x}-${n}}=\dfrac{${Tt}}{\sqrt{x}+${p}}$`],
        [R`$P-\left(${q}-\sqrt{x}\right)=\dfrac{\left(\sqrt{x}-${s}\right)^2}{\sqrt{x}+${p}}$.`,R`Công thức dùng: quy đồng; $(a-b)^2=a^2-2ab+b^2$.\nDùng thế nào: mẫu chung $\sqrt{x}+${p}$.\nLàm chi tiết:\n• Tử: $${Tt}-\left(${q}-\sqrt{x}\right)\left(\sqrt{x}+${p}\right)$\n• $=${Tt}-\left(${q}\sqrt{x}+${q*p}-x-${p===1?'':p}\sqrt{x}\right)$\n• $=x-${2*s}\sqrt{x}+${s*s}=\left(\sqrt{x}-${s}\right)^2$`],
        [R`Hiệu $\le 0$ chỉ khi $\sqrt{x}=${s}$, tức là $x=${s*s}$.`,R`Công thức dùng: $\left(\sqrt{x}-${s}\right)^2\ge 0$, $\sqrt{x}+${p}>0$.\nDùng thế nào: phân thức không âm, muốn $\le 0$ thì phải bằng $0$.\nLàm chi tiết:\n• $\left(\sqrt{x}-${s}\right)^2=0$\n• $\sqrt{x}=${s}$, $x=${s*s}$ (thoả $x\ne ${n*n}$)`]],
        R`$x=${s*s}$.`),_p:{n,p,s,q,Tt}}};
  /* M7 – Bài III: lập hệ (tích không đổi) (VD) */
  const BC=[['Một hội trường có số ghế cố định được xếp thành các dãy, mỗi dãy có số ghế như nhau','dãy','ghế','dãy ghế','Hỏi hội trường có tất cả bao nhiêu ghế?'],
            ['Một vườn cây được trồng thành các hàng, mỗi hàng có số cây như nhau','hàng','cây','hàng cây','Hỏi vườn có tất cả bao nhiêu cây?'],
            ['Một đội đồng diễn xếp thành các hàng, mỗi hàng có số người như nhau','hàng','người','hàng','Hỏi đội đồng diễn có bao nhiêu người?']];
  MAU.TV7=r=>{let a,b,c,d,x0,y0,ok=false;for(let t=0;t<500&&!ok;t++){x0=ri(r,8,30);y0=ri(r,8,40);a=ri(r,2,6);c=ri(r,2,6);
      if(x0<=a||(a*y0)%(x0-a)||(c*y0)%(x0+c))continue;b=a*y0/(x0-a);d=c*y0/(x0+c);ok=b>0&&d>0&&d<y0&&b<=30&&x0*y0<=9999&&!(a===5&&b===12&&c===5&&d===4)}
    if(!ok){a=5;b=12;c=5;d=4;x0=10;y0=12}
    const s=pick(r,BC),N=x0*y0;
    return{t:'num',md:'VD',q:`${s[0]}. Nếu bớt ${a} ${s[1]} thì mỗi ${s[1]} phải thêm ${b} ${s[2]}; nếu thêm ${c} ${s[1]} thì mỗi ${s[1]} bớt đi ${d} ${s[2]} (tổng số ${s[2]} không đổi). ${s[4]}\n✍ Điền tổng số ${s[2]}.`,a:String(N),
      gy:`Gọi số ${s[1]} là $x$, số ${s[2]} mỗi ${s[1]} là $y$; tích $xy$ không đổi.`,
      lg:lg2(`Tổng số ${s[2]} = (số ${s[1]}) × (số ${s[2]} mỗi ${s[1]}) không đổi, lập hệ hai phương trình bậc nhất.`,[
        [R`Gọi số ${s[1]} là $x$, số ${s[2]} mỗi ${s[1]} là $y$ ($x,y$ nguyên dương, $x>${a}$, $y>${d}$).`,R`Công thức dùng: chọn ẩn, đặt điều kiện.\nDùng thế nào: tổng số ${s[2]} là $xy$.\nLàm chi tiết:\n• Bớt ${a} ${s[1]} thì còn $x-${a}$ ${s[1]} nên $x>${a}$\n• Mỗi ${s[1]} bớt ${d} ${s[2]} nên $y>${d}$`],
        [R`$(x-${a})(y+${b})=xy$ và $(x+${c})(y-${d})=xy$, tức là $${b}x-${a}y=${a*b}$ và $-${d}x+${c}y=${c*d}$.`,R`Công thức dùng: tích không đổi; nhân đa thức rồi rút gọn.\nDùng thế nào: khai triển, triệt tiêu $xy$ hai vế.\nLàm chi tiết:\n• $xy+${b}x-${a}y-${a*b}=xy$ nên $${b}x-${a}y=${a*b}$\n• $xy-${d}x+${c}y-${c*d}=xy$ nên $-${d}x+${c}y=${c*d}$`],
        [R`Giải hệ được $x=${x0}$, $y=${y0}$.`,R`Công thức dùng: phương pháp cộng đại số (hoặc thế).\nDùng thế nào: khử $y$.\nLàm chi tiết:\n• Nhân phương trình đầu với $${c}$, phương trình sau với $${a}$ rồi cộng: $(${b*c}-${a*d})x=${a*b*c}+${a*c*d}$\n• $x=${(a*b*c+a*c*d)}:${b*c-a*d}=${x0}$\n• Thay vào: $${c}y=${c*d}+${d}\cdot ${x0}$, $y=${y0}$`],
        [R`Tổng: $${x0}\cdot ${y0}=${N}$.`,R`Công thức dùng: tổng $=xy$.\nDùng thế nào: nhân hai giá trị vừa tìm.\nLàm chi tiết:\n• $${x0}\cdot ${y0}=${N}$\nKiểm tra lại: $${x0-a}\cdot ${y0+b}=${(x0-a)*(y0+b)}$; $${x0+c}\cdot ${y0-d}=${(x0+c)*(y0-d)}$`]],
        `Có tất cả $${N}$ ${s[2]}.`),_p:{a,b,c,d,x0,y0,N}}};
  /* M8 – Bài IV.1a: độ dài cung (NB) */
  MAU.TV8=r=>{const R0=ri(r,2,9),n=pick(r,[30,36,40,45,60,72,90]),l=3.14*R0*n/180;const v=fmt2(l);
    const ds=[fmt2(3.14*R0*R0*n/360),fmt2(3.14*R0*n/360),fmt2(2*3.14*R0*n/180),fmt2(R0*n/180),fmt2(3.14*R0*R0*n/180)].filter(x=>x!==v);
    return{t:'mc',md:'NB',q:R`Một hình quạt tròn bán kính $${R0}$ dm, góc ở tâm $${n}^\circ$. Tính độ dài cung của hình quạt (lấy $\pi\approx 3{,}14$, làm tròn đến hàng phần trăm).`,a:'$'+v+'$ dm',d:[...new Set(ds)].slice(0,3).map(x=>'$'+x+'$ dm'),
      gy:R`$l=\dfrac{\pi R n}{180}$.`,
      lg:lg2('Dùng công thức độ dài cung tròn $n^\\circ$.',[
        [R`$l=\dfrac{\pi R n}{180}$ với $R=${R0}$, $n=${n}$.`,R`Công thức dùng: độ dài cung tròn $n^\circ$ của đường tròn bán kính $R$ là $l=\dfrac{\pi R n}{180}$.\nDùng thế nào: $R$ là bán kính hình quạt, $n$ là số đo góc ở tâm.\nLàm chi tiết:\n• $R=${R0}$ dm, $n=${n}$`],
        [R`$l\approx\dfrac{3{,}14\cdot ${R0}\cdot ${n}}{180}\approx ${v}$ (dm).`,R`Công thức dùng: thay số, làm tròn.\nDùng thế nào: $\pi\approx 3{,}14$.\nLàm chi tiết:\n• $3{,}14\cdot ${R0}\cdot ${n}=${vn(r2(3.14*R0*n))}$\n• Chia $180$ được $\approx ${v}$\nLỗi hay gặp: nhầm với công thức diện tích $\dfrac{\pi R^2 n}{360}$.`]],
        R`Chọn $${v}$ dm.`),_p:{R0,n}}};
  /* M9 – Bài IV.1b: phần đen của vành khuyên (TH) */
  MAU.TV9=r=>{let R0,r0;do{R0=ri(r,3,9);r0=ri(r,1,R0-1)+pick(r,[0,0.5])}while(r0>=R0);const S=3.14*(R0*R0-r0*r0)/2,v=fmt2(S);
    const ds=[fmt2(3.14*(R0*R0-r0*r0)),fmt2(3.14*(R0-r0)*(R0-r0)/2),fmt2(3.14*R0*R0/2),fmt2(3.14*(R0*R0-r0*r0)/4),fmt2(3.14*r0*r0/2)].filter(x=>x!==v);
    return{t:'mc',md:'TH',q:R`Một hoạ tiết hình tròn bán kính $${R0}$ dm chia thành $8$ hình quạt bằng nhau tô đen, trắng xen kẽ. Người ta cắt bỏ phần hình tròn đồng tâm bán kính $${vn(r0)}$ dm ở giữa. Diện tích phần màu đen còn lại là (lấy $\pi\approx 3{,}14$, làm tròn đến hàng phần trăm)`,
      a:'$'+v+'$ dm²',d:[...new Set(ds)].slice(0,3).map(x=>'$'+x+'$ dm²'),gy:R`Phần đen bằng một nửa hình vành khuyên.`,
      lg:lg2('Tính diện tích hình vành khuyên rồi lấy một nửa (đen, trắng xen kẽ, bằng nhau).',[
        [R`$S_v=\pi\left(${R0}^2-${vn(r0)}^2\right)=${vn(R0*R0-r0*r0)}\pi$.`,R`Công thức dùng: diện tích hình vành khuyên $S=\pi\left(R^2-r^2\right)$.\nDùng thế nào: $R=${R0}$, $r=${vn(r0)}$.\nLàm chi tiết:\n• $${R0}^2=${R0*R0}$; $${vn(r0)}^2=${vn(r0*r0)}$\n• Hiệu $${vn(R0*R0-r0*r0)}$`],
        [R`Phần đen $=\dfrac{S_v}{2}\approx ${v}$ (dm²).`,R`Công thức dùng: $8$ phần bằng nhau, $4$ phần đen.\nDùng thế nào: lấy một nửa.\nLàm chi tiết:\n• $\dfrac{${vn(R0*R0-r0*r0)}\cdot 3{,}14}{2}=${vn(+(S).toFixed(4))}\approx ${v}$`]],
        R`Chọn $${v}$ dm².`),fig:figQuat(4,r0/R0),_p:{R0,r0}}};
  /* M10 – Bài IV.2: khẳng định đúng/sai về hình (VD) */
  const KD=[['Bốn điểm $A, E, H, F$ cùng thuộc đường tròn tâm $I$ đường kính $AH$.',true,R`$\widehat{AEH}=\widehat{AFH}=90^\circ$ nên $E$, $F$ thuộc đường tròn đường kính $AH$, tâm là trung điểm $I$ của $AH$.`],
    ['$BF\\cdot BA=BH\\cdot BE$.',true,R`$\triangle BFH\backsim\triangle BEA$ (g.g) nên $\dfrac{BF}{BE}=\dfrac{BH}{BA}$, suy ra $BF\cdot BA=BH\cdot BE$.`],
    ['$BF\\cdot BE=BH\\cdot BA$.',false,R`Từ $\triangle BFH\backsim\triangle BEA$ ta có $BF\cdot BA=BH\cdot BE$; đẳng thức đã cho đổi chỗ sai cặp cạnh.`],
    ['$IE$ là tiếp tuyến của đường tròn $(O)$ đường kính $BC$.',true,R`$\widehat{IEH}=\widehat{IHE}=\widehat{BHD}$, $\widehat{OEB}=\widehat{OBE}$ nên $\widehat{IEO}=\widehat{BHD}+\widehat{HBD}=90^\circ$.`],
    ['$OE$ là tiếp tuyến của đường tròn tâm $I$ đường kính $AH$.',true,R`$IE\perp OE$ tại $E$ thuộc đường tròn $(I)$ nên $OE$ là tiếp tuyến của $(I)$.`],
    ['Tâm của đường tròn đi qua $A, E, H, F$ là trung điểm của $AE$.',false,R`Đường tròn qua $A,E,H,F$ có đường kính $AH$ (vì $\widehat{AEH}=\widehat{AFH}=90^\circ$), tâm là trung điểm $AH$.`],
    ['$\\widehat{IEO}=\\widehat{BAC}$.',false,R`Thực ra $\widehat{IEO}=90^\circ$ trong khi $\widehat{BAC}<90^\circ$ (tam giác nhọn).`]];
  MAU.TV10=r=>{const k=pick(r,KD);
    return{t:'tf',md:'VD',q:R`Cho tam giác $ABC$ nhọn ($AB<AC$), hai đường cao $BE$, $CF$ cắt nhau tại $H$; $I$ là trung điểm $AH$, $O$ là trung điểm $BC$, $AH$ cắt $BC$ tại $D$.`+'\nKhẳng định: '+k[0],a:k[1],
      gy:'Nhớ các góc vuông $\\widehat{AEH}$, $\\widehat{AFH}$ và tam giác cân $IEH$, $OEB$.',
      lg:lg2('Dùng góc vuông chắn đường kính, tam giác đồng dạng và tam giác cân.',[
        [k[2],R`Công thức dùng: tam giác vuông nội tiếp đường tròn có đường kính là cạnh huyền; tam giác đồng dạng g.g; tiếp tuyến vuông góc với bán kính tại tiếp điểm.\nDùng thế nào: xét đúng các góc vuông $\widehat{BEA}$, $\widehat{CFA}$, $\widehat{ADB}$.\nLàm chi tiết:\n• $H$ là trực tâm nên $AD\perp BC$\n• $IE=IH=IA=IF$; $OE=OB=OC$`]],
        'Khẳng định trên '+(k[1]?'ĐÚNG':'SAI')+'.'),fig:figTG()}};
  /* M11 – Bài V: rào chuồng có vách ngăn, cực trị tại biên (VDC) */
  MAU.TV11=r=>{let k,L,w,y,S,ok=false;for(let t=0;t<400&&!ok;t++){k=pick(r,[2,3,4]);L=2*ri(r,15,60);w=ri(r,3,20);y=k*w;
      if(!(y>L/4&&y<L/2)||((L-2*y)*y)%(k+1))continue;S=y*(L-2*y)/(k+1);ok=S>0&&S<=9999&&(L-2*y)%(k+1)===0&&!(k===3&&L===60&&w===6)}
    if(!ok){k=3;L=60;w=6;y=18;S=108}
    const x=(L-2*y)/(k+1);
    return{t:'num',md:'VDC',q:R`Bác An dùng $${L}$ m lưới rào một chuồng hình chữ nhật chiều rộng $x$ (m), chiều dài $y$ (m), có ${k-1} vách ngăn song song với chiều rộng chia chuồng thành ${k} ngăn bằng nhau (lưới dùng cho cả xung quanh và vách ngăn). Bề ngang mỗi ngăn (theo chiều dài $y$) ít nhất $${w}$ m. Tìm diện tích lớn nhất của chuồng.`+'\n✍ Điền số mét vuông.',a:String(S),
      gy:R`Lập $S$ theo $y$ với điều kiện $y\ge ${y}$; đỉnh parabol nằm ngoài miền cho phép.`,
      lg:lg2('Biểu diễn $S$ theo $y$, xét điều kiện $y\\ge '+y+'$; giá trị lớn nhất đạt tại biên $y='+y+'$.',[
        [R`$2y+${k+1}x=${L}$ nên $x=\dfrac{${L}-2y}{${k+1}}$; $\dfrac{y}{${k}}\ge ${w}$ nên $${y}\le y<${L/2}$.`,R`Công thức dùng: tổng chiều dài lưới = 2 chiều dài + (số cạnh rộng và vách) chiều rộng.\nDùng thế nào: có $2$ cạnh rộng và ${k-1} vách, tổng $${k+1}$ đoạn dài $x$.\nLàm chi tiết:\n• $2y+${k+1}x=${L}$\n• $x>0$ nên $y<${L/2}$\n• $\dfrac{y}{${k}}\ge ${w}$ nên $y\ge ${y}$`],
        [R`$S=xy=\dfrac{y(${L}-2y)}{${k+1}}=${S}-${frac(2,k+1)}(y-${y})\left(y-${L/2-y}\right)$.`,R`Công thức dùng: biến đổi biểu thức bậc hai, đưa về tích hai thừa số.\nDùng thế nào: $y=${y}$ là nghiệm của $S(y)=${S}$.\nLàm chi tiết:\n• $\dfrac{y(${L}-2y)}{${k+1}}-${S}=-${frac(2,k+1)}\left(y^2-${L/2}y+${y*(L/2-y)}\right)$\n• $y^2-${L/2}y+${y*(L/2-y)}=(y-${y})(y-${L/2-y})$`],
        [R`Với $y\ge ${y}$: $(y-${y})\left(y-${L/2-y}\right)\ge 0$ nên $S\le ${S}$, dấu "=" khi $y=${y}$, $x=${x}$.`,R`Công thức dùng: tích hai số không âm thì không âm.\nDùng thế nào: $y-${y}\ge 0$ và $y-${L/2-y}>0$ (vì $${L/2-y}<${y}$).\nLàm chi tiết:\n• $S\le ${S}$\n• $y=${y}$ thì $x=\dfrac{${L}-${2*y}}{${k+1}}=${x}$\nLỗi hay gặp: lấy đỉnh $y=${vn(L/4)}$ không thoả $y\ge ${y}$.`]],
        R`Diện tích lớn nhất là $${S}$ m² khi $y=${y}$, $x=${x}$.`),fig:figChuong(k),_p:{k,L,w,y,S,x}}};

  const DS=[
    {id:'TV1',c:2,lv:2,tag:'9|Chương III. Căn bậc hai và căn bậc ba|Bài 9. Biến đổi đơn giản và rút gọn biểu thức chứa căn thức bậc hai|9.9.3 Rút gọn biểu thức chứa căn thức bậc hai|NB|cảnh giới 3|Đề KS tháng 12 Toán 9 THCS Trưng Vương (Hà Nội) 2026-2027'},
    {id:'TV2',c:2,lv:4,tag:'9|Chương III. Căn bậc hai và căn bậc ba|Bài 7. Căn bậc hai và căn thức bậc hai|9.7.5 Giải phương trình dạng √(A) = B, √(A²) = B|TH|cảnh giới 5|Đề KS tháng 12 Toán 9 THCS Trưng Vương (Hà Nội) 2026-2027'},
    {id:'TV3',c:2,lv:7,tag:'9|Chương III. Căn bậc hai và căn bậc ba|Bài 7. Căn bậc hai và căn thức bậc hai|9.7.5 Giải phương trình dạng √(A) = B, √(A²) = B|VD|cảnh giới 8|Đề KS tháng 12 Toán 9 THCS Trưng Vương (Hà Nội) 2026-2027'},
    {id:'TV4',c:2,lv:1,tag:'9|Chương III. Căn bậc hai và căn bậc ba|Bài 9. Biến đổi đơn giản và rút gọn biểu thức chứa căn thức bậc hai|9.9.6 Câu hỏi phụ: tính giá trị, tìm x để P > a, P nguyên|NB|cảnh giới 2|Đề KS tháng 12 Toán 9 THCS Trưng Vương (Hà Nội) 2026-2027'},
    {id:'TV5',c:2,lv:3,tag:'9|Chương III. Căn bậc hai và căn bậc ba|Bài 9. Biến đổi đơn giản và rút gọn biểu thức chứa căn thức bậc hai|9.9.5 Rút gọn biểu thức tổng hợp|TH|cảnh giới 4|Đề KS tháng 12 Toán 9 THCS Trưng Vương (Hà Nội) 2026-2027'},
    {id:'TV6',c:2,lv:9,tag:'9|Chương III. Căn bậc hai và căn bậc ba|Bài 9. Biến đổi đơn giản và rút gọn biểu thức chứa căn thức bậc hai|9.9.6 Câu hỏi phụ: tính giá trị, tìm x để P > a, P nguyên|VDC|cảnh giới 10|Đề KS tháng 12 Toán 9 THCS Trưng Vương (Hà Nội) 2026-2027'},
    {id:'TV7',c:0,lv:7,tag:'9|Chương I. Phương trình và hệ hai phương trình bậc nhất hai ẩn|Bài 3. Giải bài toán bằng cách lập hệ phương trình|9.3.10 Bài toán sắp xếp dãy, hàng (tích không đổi)|VD|cảnh giới 8|Đề KS tháng 12 Toán 9 THCS Trưng Vương (Hà Nội) 2026-2027'},
    {id:'TV8',c:4,lv:1,tag:'9|Chương V. Đường tròn|Bài 15. Độ dài của cung tròn. Diện tích hình quạt tròn và hình vành khuyên|9.15.1 Tính độ dài cung, diện tích hình quạt, hình vành khuyên|NB|cảnh giới 2|Đề KS tháng 12 Toán 9 THCS Trưng Vương (Hà Nội) 2026-2027'},
    {id:'TV9',c:4,lv:4,tag:'9|Chương V. Đường tròn|Bài 15. Độ dài của cung tròn. Diện tích hình quạt tròn và hình vành khuyên|9.15.7 Hình quạt tròn, vành khuyên (thực tế)|TH|cảnh giới 5|Đề KS tháng 12 Toán 9 THCS Trưng Vương (Hà Nội) 2026-2027'},
    {id:'TV10',c:4,lv:8,tag:'9|Chương V. Đường tròn|Bài 16. Vị trí tương đối của đường thẳng và đường tròn|9.16.4 Chứng minh tiếp tuyến|VD|cảnh giới 9|Đề KS tháng 12 Toán 9 THCS Trưng Vương (Hà Nội) 2026-2027'},
    {id:'TV11',c:1,lv:9,tag:'9|Chương II. Phương trình và bất phương trình bậc nhất một ẩn|Bài 5. Bất đẳng thức và tính chất|9.5.8 Bài toán tối ưu liên quan hình học phẳng|VDC|cảnh giới 10|Đề KS tháng 12 Toán 9 THCS Trưng Vương (Hà Nội) 2026-2027'}];
  if(typeof window==='undefined'){module.exports={MAU,DS};return;}
  const G=window.GAME_DE=window.GAME_DE||{};const CHO=window.VGTT_CHO=window.VGTT_CHO||{};
  DS.forEach(x=>{const g=r=>{const o=MAU[x.id](r);const q={t:o.t,q:o.q,a:o.a,lg:o.lg,gy:o.gy||'',fig:o.fig||'',tag:x.tag};if(o.d)q.d=o.d;return q};g.tag=x.tag;
    if(G["9"]&&G["9"][x.c])G["9"][x.c].lv[x.lv].push(g);else(CHO["9|"+x.c]=CHO["9|"+x.c]||[]).push({lv:x.lv,g});});
})();

/* ==== Bản 287 (10/12/2026): ĐỀ KHẢO SÁT LẦN 1 TOÁN 9 THCS HOÀI ĐỨC (HÀ NỘI) 2026-2027 – 13 mẫu hàm sinh (lời giải 2 tầng ⟦…⟧, không ⇔ ⇒), hình SVG theo số liệu ==== */
(function(){"use strict";
  const R=String.raw;
  const NAVY="#1F3864";
  const ri=(r,a,b)=>a+Math.floor(r()*(b-a+1));
  const pick=(r,arr)=>arr[Math.floor(r()*arr.length)%arr.length];
  const vn=x=>String(x).replace('.','{,}');
  function gcd(a,b){a=Math.abs(a);b=Math.abs(b);while(b){[a,b]=[b,a%b]}return a}
  function frac(p,q){if(q<0){p=-p;q=-q}const g=gcd(p,q)||1;p/=g;q/=g;return q===1?String(p):R`\dfrac{${p}}{${q}}`}
  function fa(p,q){const g=gcd(p,q)||1;p/=g;q/=g;return q===1?String(p):p+'/'+q}
  const NL=x=>String(x).replace(/\\n(?=[^a-z])/g,'\n');
  function lg2(pt,steps,kl){return NL('Phân tích: '+pt+'\n'+steps.map((s,i)=>'Bước '+(i+1)+': '+s[0]+' ⟦'+s[1]+'⟧').join('\n')+'\nKết luận: '+kl)}
  const T=(x,y,s,it,anc)=>`<text x="${x}" y="${y}" dy=".35em" text-anchor="${anc||'middle'}" fill="${NAVY}"${it?' font-style="italic"':''}>${s}</text>`;
  const SVG=(w,h,body)=>`<svg viewBox="0 0 ${w} ${h}" class="tc-fig" xmlns="http://www.w3.org/2000/svg" font-family="Times New Roman,serif" font-size="13">${body}</svg>`;
  const Ln=(p,q,w,da)=>`<line x1="${p[0].toFixed(1)}" y1="${p[1].toFixed(1)}" x2="${q[0].toFixed(1)}" y2="${q[1].toFixed(1)}" stroke="${NAVY}" stroke-width="${w||1}"${da?' stroke-dasharray="4 3"':''}/>`;
  const Dot=p=>`<circle cx="${p[0].toFixed(1)}" cy="${p[1].toFixed(1)}" r="2" fill="${NAVY}"/>`;
  /* hình đo độ cao: góc a, số liệu d, h */
  function figCao(a,d,h){const x0=40,y0=150,L=190,t=Math.min(115,L*Math.tan(a*Math.PI/180));const C=[x0,y0],A=[x0+L,y0],B=[x0+L,y0-t],D=[x0,y0+22],E=[x0+L,y0+22],X=[x0+20,y0-t];
    let b=Ln(D,E,0.8,1)+Ln(X,B,0.8,1)+Ln(C,D,1)+Ln(A,E,1)+`<polygon points="${C} ${A} ${B}" fill="none" stroke="${NAVY}" stroke-width="1.6"/>`;
    b+=`<path d="M${A[0]-8},${A[1]} L${A[0]-8},${A[1]-8} L${A[0]},${A[1]-8}" fill="none" stroke="${NAVY}" stroke-width="0.8"/>`;
    const r1=30,ang=a*Math.PI/180;b+=`<path d="M${C[0]+r1},${C[1]} A${r1} ${r1} 0 0 0 ${(C[0]+r1*Math.cos(ang)).toFixed(1)},${(C[1]-r1*Math.sin(ang)).toFixed(1)}" fill="none" stroke="${NAVY}" stroke-width="0.8"/>`;
    b+=T(C[0]+r1+20,C[1]-12,a+'°')+T(x0+L*0.62,y0-10,d+' m')+T(x0-6,y0+11,vn(h).replace('{,}',',')+' m',0,'end');
    b+=T(C[0]-8,C[1]-9,'C',1)+T(A[0]+10,A[1],'A',1)+T(B[0]+9,B[1]-6,'B',1)+T(D[0]-6,D[1]+11,'D',1)+T(E[0]+8,E[1]+11,'E',1)+T(X[0]-9,X[1],'x',1);
    return SVG(270,y0+42,b)}
  /* tam giác nhọn ABC (AB>AC) với ba đường cao, H; tuỳ chọn đường tròn (O) đường kính AH, hoặc M, I */
  function figBaCao(kieu){const A=[180,30],B=[20,200],C=[260,200];
    const ft=(p,a,b)=>{const dx=b[0]-a[0],dy=b[1]-a[1],t=((p[0]-a[0])*dx+(p[1]-a[1])*dy)/(dx*dx+dy*dy);return[a[0]+t*dx,a[1]+t*dy]};
    const D=ft(A,B,C),E=ft(B,A,C),F=ft(C,A,B);const H=[D[0],B[1]-(B[1]-E[1])*(D[0]-B[0])/(E[0]-B[0])];
    const lab=(P,deg,r,s)=>{const t=deg*Math.PI/180;return T((P[0]+r*Math.cos(t)).toFixed(1),(P[1]-r*Math.sin(t)).toFixed(1),s,1)};
    let b=`<polygon points="${A} ${B} ${C}" fill="none" stroke="${NAVY}" stroke-width="1.6"/>`+Ln(A,D)+Ln(B,E)+Ln(C,F)+Ln(F,E)+Ln(E,D);
    for(const p of [D,E,F,H])b+=Dot(p);
    let W=290,Hh=222,hd=170;
    if(kieu==='tron'){const O=[(A[0]+H[0])/2,(A[1]+H[1])/2],rr=Math.hypot(A[0]-O[0],A[1]-O[1]);b+=`<circle cx="${O[0].toFixed(1)}" cy="${O[1].toFixed(1)}" r="${rr.toFixed(1)}" fill="none" stroke="${NAVY}" stroke-width="0.8" stroke-dasharray="4 3"/>`+Ln(O,E,0.8,1)+Ln(O,F,0.8,1)+Dot(O)+lab(O,135,15,'O');hd=245}
    if(kieu==='tdm'){const u=[E[0]-F[0],E[1]-F[1]],v=[C[0]-A[0],C[1]-A[1]];const den=u[0]*v[1]-u[1]*v[0];const s=((A[0]-B[0])*v[1]-(A[1]-B[1])*v[0])/den;const M=[B[0]+s*u[0],B[1]+s*u[1]];const I=[(B[0]+M[0])/2,(B[1]+M[1])/2];
      b+=Ln(B,M)+Ln(C,M)+Ln(D,I)+Dot(M)+Dot(I)+lab(M,318,14,'M')+lab(I,252,14,'I');Hh=Math.ceil(M[1]+24);W=Math.ceil(M[0]+26)}
    b+=lab(A,90,12,'A')+lab(B,194,13,'B')+lab(C,25,13,'C')+lab(D,305,14,'D')+lab(E,20,13,'E')+lab(F,136,13,'F')+lab(H,hd,hd===245?20:17,'H');
    return SVG(W,Hh,b)}
  function ba(v,ds,more){const o=[];for(const x of ds.concat(more))if(x!==v&&!o.includes(x))o.push(x);return o.slice(0,3)}
  const LOP=['9A1','9A2','9A3','9A4','9A5'];
  const MAU={};
  /* HD1 – Bài I.1a: tỉ số từ bảng số liệu (NB) */
  MAU.HD1=r=>{let s,i,j,k,ok=false;for(let t=0;t<200&&!ok;t++){s=LOP.map(()=>5*ri(r,5,12));i=ri(r,0,4);do{j=ri(r,0,4);k=ri(r,0,4)}while(j===i||k===i||j>=k);ok=gcd(s[i],s[j]+s[k])>1&&s[i]!==s[j]+s[k]}
    const p=s[i],q=s[j]+s[k],v=frac(p,q);const ds=[frac(q,p),frac(p,q+p),frac(s[j],s[k])].filter(x=>x!==v);
    return{t:'mc',md:'NB',q:`Số sách khối 9 thu được: `+LOP.map((l,n)=>`lớp ${l}: $${s[n]}$ quyển`).join('; ')+`. Số sách lớp ${LOP[i]} bằng bao nhiêu phần tổng số sách của lớp ${LOP[j]} và ${LOP[k]}?`,
      a:'$'+v+'$',d:ba(v,ds,[frac(p+5,q),frac(p,q+5),frac(2*p,q)]).map(x=>'$'+x+'$'),gy:'Lấy số sách lớp cần so sánh chia cho tổng số sách hai lớp kia.',
      lg:lg2('Tỉ số của $a$ và $b$ là $\\dfrac ab$.',[
        [R`Tổng số sách của ${LOP[j]} và ${LOP[k]}: $${s[j]}+${s[k]}=${q}$ (quyển).`,R`Công thức dùng: cộng hai số liệu trong bảng.\nDùng thế nào: lấy đúng hai cột ${LOP[j]}, ${LOP[k]}.\nLàm chi tiết:\n• $${s[j]}+${s[k]}=${q}$`],
        [R`Tỉ số: $\dfrac{${p}}{${q}}=${v}$.`,R`Công thức dùng: tỉ số $\dfrac{a}{b}$, rút gọn phân số.\nDùng thế nào: tử là số sách lớp ${LOP[i]}, mẫu là tổng vừa tính.\nLàm chi tiết:\n• ƯCLN$(${p},${q})=${gcd(p,q)}$\n• $\dfrac{${p}}{${q}}=${v}$`]],
        R`Số sách lớp ${LOP[i]} bằng $${v}$ tổng số sách của lớp ${LOP[j]} và ${LOP[k]}.`)}};
  /* HD2 – Bài I.1b: tỉ số phần trăm (NB) */
  MAU.HD2=r=>{let s,i,tong;do{s=LOP.map(()=>5*ri(r,4,14));tong=s.reduce((x,y)=>x+y,0);i=ri(r,0,4)}while((100*s[i])%tong);const P=100*s[i]/tong;
    return{t:'num',md:'NB',q:`Số sách khối 9 thu được: `+LOP.map((l,n)=>`lớp ${l}: $${s[n]}$ quyển`).join('; ')+`. Số sách lớp ${LOP[i]} chiếm bao nhiêu phần trăm tổng số sách cả khối?`+'\n✍ Điền số phần trăm, không ghi dấu %.',a:String(P),
      gy:'Tính tổng cả khối, rồi lấy số sách lớp đó chia tổng, nhân $100\\%$.',
      lg:lg2('Tần số tương đối (tỉ số phần trăm) $=\\dfrac{n}{N}\\cdot100\\%$.',[
        [R`Tổng cả khối: $N=${s.join('+')}=${tong}$.`,R`Công thức dùng: cộng tất cả các số liệu.\nDùng thế nào: cộng đủ 5 lớp.\nLàm chi tiết:\n• $${s.join('+')}=${tong}$`],
        [R`Tỉ số phần trăm: $\dfrac{${s[i]}}{${tong}}\cdot100\%=${P}\%$.`,R`Công thức dùng: $\dfrac{n}{N}\cdot 100\%$.\nDùng thế nào: $n=${s[i]}$, $N=${tong}$.\nLàm chi tiết:\n• $\dfrac{${s[i]}\cdot100}{${tong}}=${P}$`]],
        R`Lớp ${LOP[i]} chiếm $${P}\%$.`)}};
  /* HD3 – Bài I.2: xác suất bi đánh số chia cho k dư m (TH) */
  MAU.HD3=r=>{const n=ri(r,12,40),k=pick(r,[3,4,5,6]),m=ri(r,0,k-1);const L=[];for(let x=1;x<=n;x++)if(x%k===m)L.push(x);const v=frac(L.length,n);
    const ds=[frac(L.length+1,n),frac(Math.floor(n/k),n),frac(1,k)].filter(x=>x!==v);
    return{t:'mc',md:'TH',q:R`Một hộp có $${n}$ viên bi giống nhau, được ghi các số $1;\ 2;\ \ldots;\ ${n}$ (mỗi viên một số khác nhau). Lấy ngẫu nhiên một viên bi. Xác suất của biến cố "Số trên viên bi chia cho $${k}$ ${m===0?'hết':'dư $'+m+'$'}" là`,
      a:'$'+v+'$',d:ba(v,ds,[frac(L.length,n+1),frac(L.length-1,n),frac(2,k+1)]).map(x=>'$'+x+'$'),gy:'Đếm số kết quả thuận lợi rồi chia cho số kết quả có thể.',
      lg:lg2('Xác suất cổ điển: $P=\\dfrac{\\text{số kết quả thuận lợi}}{\\text{số kết quả có thể}}$.',[
        [R`Không gian mẫu có $${n}$ kết quả đồng khả năng.`,R`Công thức dùng: mỗi viên bi là một kết quả.\nDùng thế nào: các viên bi giống nhau nên đồng khả năng.\nLàm chi tiết:\n• $n(\Omega)=${n}$`],
        [R`Kết quả thuận lợi: $${L.join(';\\ ')}$, gồm $${L.length}$ kết quả.`,R`Công thức dùng: số chia cho $${k}$ dư $${m}$ có dạng $${k}t+${m}$.\nDùng thế nào: liệt kê từ $1$ đến $${n}$.\nLàm chi tiết:\n• Các số: $${L.join(';\\ ')}$\n• Đếm được $${L.length}$ số`],
        [R`$P=\dfrac{${L.length}}{${n}}=${v}$.`,R`Công thức dùng: định nghĩa cổ điển.\nDùng thế nào: chia số thuận lợi cho $${n}$.\nLàm chi tiết:\n• $\dfrac{${L.length}}{${n}}=${v}$`]],
        R`Xác suất cần tìm là $${v}$.`)}};
  /* HD4 – Bài II.1a: đưa thừa số ra ngoài dấu căn (TH) */
  MAU.HD4=r=>{const k=pick(r,[2,3,5,6,7]);const p=ri(r,2,4),q=pick(r,[2,3,4]),t=ri(r,2,4),c=pick(r,[[3,4],[1,2],[5,4],[2,3]]);const [cn,cd]=c;const s=ri(r,1,3)*cd;
    const m=p+t-cn*s/cd;
    return{t:'num',md:'TH',q:R`Rút gọn $A=\sqrt{${p*p*k}}+\dfrac{1}{${q}}\sqrt{${q*q*t*t*k}}-\dfrac{${cn}}{${cd}}\sqrt{${s*s*k}}$ về dạng $A=m\sqrt{${k}}$.`+'\n✍ Điền giá trị của $m$.',a:String(m),
      gy:R`Tách mỗi số dưới dấu căn thành (số chính phương)$\cdot ${k}$.`,
      lg:lg2('Đưa thừa số ra ngoài dấu căn để được các căn đồng dạng.',[
        [R`$\sqrt{${p*p*k}}=${p}\sqrt{${k}}$; $\sqrt{${q*q*t*t*k}}=${q*t}\sqrt{${k}}$; $\sqrt{${s*s*k}}=${s}\sqrt{${k}}$.`,R`Công thức dùng: $\sqrt{a^2b}=a\sqrt b$ ($a\ge0$, $b\ge0$).\nDùng thế nào: $${p*p*k}=${p*p}\cdot${k}$, $${q*q*t*t*k}=${q*q*t*t}\cdot${k}$, $${s*s*k}=${s*s}\cdot${k}$.\nLàm chi tiết:\n• khai căn các số chính phương $${p*p}$, $${q*q*t*t}$, $${s*s}$`],
        [R`$A=${p}\sqrt{${k}}+${t}\sqrt{${k}}-${cn*s/cd}\sqrt{${k}}=${m}\sqrt{${k}}$.`,R`Công thức dùng: $a\sqrt k+b\sqrt k=(a+b)\sqrt k$.\nDùng thế nào: nhân hệ số $\dfrac1{${q}}\cdot${q*t}=${t}$; $\dfrac{${cn}}{${cd}}\cdot${s}=${cn*s/cd}$.\nLàm chi tiết:\n• $${p}+${t}-${cn*s/cd}=${m}$`]],
        R`$m=${m}$.`)}};
  /* HD5 – Bài II.1b: trục căn thức ở mẫu (TH) */
  MAU.HD5=r=>{let k,a,u;do{k=pick(r,[2,3]);a=pick(r,[3,5,7]);u=ri(r,k+1,30)}while(a===k||Math.sqrt(u)%1===0||u===4*k||Math.sqrt(a*k)%1===0);const n=u-k,ans=u-4*k;
    return{t:'num',md:'TH',q:R`Rút gọn $B=\left(\dfrac{\sqrt{${a*k}}+\sqrt{${k}}}{1+\sqrt{${a}}}+\dfrac{${n}}{\sqrt{${u}}-\sqrt{${k}}}\right)\cdot\left(\sqrt{${u}}-\sqrt{${4*k}}\right)$.`+'\n✍ Điền giá trị của $B$.',a:String(ans),
      gy:'Đặt nhân tử chung ở phân thức thứ nhất, trục căn thức ở mẫu phân thức thứ hai.',
      lg:lg2('Rút gọn từng phân thức rồi dùng hằng đẳng thức hiệu hai bình phương.',[
        [R`$\dfrac{\sqrt{${a*k}}+\sqrt{${k}}}{1+\sqrt{${a}}}=\sqrt{${k}}$.`,R`Công thức dùng: $\sqrt{ab}=\sqrt a\cdot\sqrt b$.\nDùng thế nào: tử $=\sqrt{${k}}\left(\sqrt{${a}}+1\right)$.\nLàm chi tiết:\n• rút gọn $\sqrt{${a}}+1$ ở tử và mẫu`],
        [R`$\dfrac{${n}}{\sqrt{${u}}-\sqrt{${k}}}=\sqrt{${u}}+\sqrt{${k}}$.`,R`Công thức dùng: $\dfrac{c}{\sqrt a-\sqrt b}=\dfrac{c\left(\sqrt a+\sqrt b\right)}{a-b}$.\nDùng thế nào: $a=${u}$, $b=${k}$, $a-b=${n}$.\nLàm chi tiết:\n• $\dfrac{${n}\left(\sqrt{${u}}+\sqrt{${k}}\right)}{${n}}=\sqrt{${u}}+\sqrt{${k}}$`],
        [R`$B=\left(\sqrt{${u}}+2\sqrt{${k}}\right)\left(\sqrt{${u}}-2\sqrt{${k}}\right)=${u}-${4*k}=${ans}$.`,R`Công thức dùng: $(a+b)(a-b)=a^2-b^2$; $\sqrt{${4*k}}=2\sqrt{${k}}$.\nDùng thế nào: $a=\sqrt{${u}}$, $b=2\sqrt{${k}}$.\nLàm chi tiết:\n• $a^2=${u}$, $b^2=${4*k}$`]],
        R`$B=${ans}$.`)}};
  /* HD6 – Bài II.2a: phương trình chứa căn đưa về √(x−c)=w (TH) */
  MAU.HD6=r=>{const c=ri(r,1,6),m=pick(r,[4,5,6]),g=ri(r,1,2),s=m-1-g,w=ri(r,1,4),t=g*w,x=c+w*w;
    return{t:'num',md:'TH',q:R`Tìm $x$, biết: $\sqrt{${m*m}x-${m*m*c}}-\dfrac12\sqrt{4x-${4*c}}=${s===1?'':s}\sqrt{x-${c}}+${t}$.`+'\n✍ Điền giá trị của $x$.',a:String(x),
      gy:R`Đưa mọi căn về $\sqrt{x-${c}}$.`,
      lg:lg2(R`Điều kiện $x\ge ${c}$; đưa thừa số ra ngoài dấu căn.`,[
        [R`$\sqrt{${m*m}x-${m*m*c}}=${m}\sqrt{x-${c}}$; $\sqrt{4x-${4*c}}=2\sqrt{x-${c}}$.`,R`Công thức dùng: $\sqrt{a^2B}=a\sqrt B$.\nDùng thế nào: đặt nhân tử chung $${m*m}$ và $4$.\nLàm chi tiết:\n• $${m*m}x-${m*m*c}=${m*m}(x-${c})$\n• $4x-${4*c}=4(x-${c})$`],
        [R`$${m}\sqrt{x-${c}}-\sqrt{x-${c}}-${s===1?'':s}\sqrt{x-${c}}=${t}$, hay $${g===1?'':g}\sqrt{x-${c}}=${t}$, $\sqrt{x-${c}}=${w}$.`,R`Công thức dùng: chuyển vế, cộng các căn đồng dạng.\nDùng thế nào: hệ số $${m}-1-${s}=${g}$.\nLàm chi tiết:\n• $\sqrt{x-${c}}=\dfrac{${t}}{${g}}=${w}$`],
        [R`$x-${c}=${w*w}$, suy ra $x=${x}$ (thỏa mãn).`,R`Công thức dùng: $\sqrt A=w$ ($w\ge0$) khi $A=w^2$.\nDùng thế nào: bình phương hai vế.\nLàm chi tiết:\n• $x=${c}+${w*w}=${x}\ge${c}$`]],
        R`$x=${x}$.`)}};
  /* HD7 – Bài II.2b: √(x²−2hx+h²) = d (TH) */
  MAU.HD7=r=>{const h=ri(r,1,7),d=ri(r,2,9),hoi=pick(r,['lon','nho','tong']);const ans=hoi==='lon'?h+d:hoi==='nho'?h-d:2*h;
    return{t:'num',md:'TH',q:R`Tìm $x$, biết: $\sqrt{x^2-${2*h}x+${h*h}}-${d}=0$.`+'\n✍ Điền '+(hoi==='lon'?'nghiệm lớn hơn.':hoi==='nho'?'nghiệm nhỏ hơn.':'tổng các nghiệm.'),a:String(ans),
      gy:R`$x^2-${2*h}x+${h*h}=(x-${h})^2$ và $\sqrt{A^2}=|A|$.`,
      lg:lg2('Nhận ra bình phương của một hiệu dưới dấu căn.',[
        [R`$\sqrt{x^2-${2*h}x+${h*h}}=|x-${h}|$.`,R`Công thức dùng: $(a-b)^2=a^2-2ab+b^2$; $\sqrt{A^2}=|A|$.\nDùng thế nào: $a=x$, $b=${h}$.\nLàm chi tiết:\n• $x^2-${2*h}x+${h*h}=(x-${h})^2$`],
        [R`$|x-${h}|=${d}$, suy ra $x=${h+d}$ hoặc $x=${h-d}$.`,R`Công thức dùng: $|A|=m$ ($m>0$) khi $A=m$ hoặc $A=-m$.\nDùng thế nào: $m=${d}$.\nLàm chi tiết:\n• $x-${h}=${d}$ cho $x=${h+d}$\n• $x-${h}=-${d}$ cho $x=${h-d}$`]],
        R`Đáp số: $${ans}$.`)}};
  /* HD8 – Bài III: lập hệ – bán vé (VD) */
  MAU.HD8=r=>{let p1,p2,x,y,N,Rv;do{p1=pick(r,[200,220,250,300,350]);p2=pick(r,[100,120,150,180]);x=50*ri(r,6,30);y=50*ri(r,6,30);N=x+y;Rv=p1*x+p2*y}while(Rv%1000||p2>=p1);
    const hoi=pick(r,['I','II']);
    return{t:'num',md:'VD',q:R`Một chương trình ca nhạc bán được tổng cộng $${N}$ vé gồm vé loại I giá $${p1}$ nghìn đồng và vé loại II giá $${p2}$ nghìn đồng. Tổng doanh thu là $${Rv/1000}$ triệu đồng. Hỏi bán được bao nhiêu vé loại ${hoi}?`+'\n✍ Điền số vé.',a:String(hoi==='I'?x:y),
      gy:'Gọi số vé hai loại là $x$, $y$; lập hệ từ tổng số vé và tổng doanh thu.',
      lg:lg2('Giải bài toán bằng cách lập hệ phương trình.',[
        [R`Gọi số vé loại I, II là $x$, $y$: $x+y=${N}$ và $${p1}x+${p2}y=${Rv}$.`,R`Công thức dùng: doanh thu $=$ giá $\times$ số vé.\nDùng thế nào: đổi $${Rv/1000}$ triệu đồng $=${Rv}$ nghìn đồng.\nLàm chi tiết:\n• $x,\ y$ là số tự nhiên\n• hai phương trình như trên`],
        [R`Thế $y=${N}-x$: $${p1-p2}x=${Rv-p2*N}$, suy ra $x=${x}$, $y=${y}$.`,R`Công thức dùng: phương pháp thế.\nDùng thế nào: $${p1}x+${p2}(${N}-x)=${Rv}$.\nLàm chi tiết:\n• $${p1-p2}x=${Rv}-${p2*N}=${Rv-p2*N}$\n• $x=${x}$, $y=${N}-${x}=${y}$`]],
        R`Bán được $${hoi==='I'?x:y}$ vé loại ${hoi}.`)}};
  /* HD9 – Bài IV.1: độ cao vật bay (VD) */
  MAU.HD9=r=>{let d,a,h,H;do{d=50*ri(r,8,20);a=ri(r,30,50);h=pick(r,[1.5,1.6,1.7]);H=d*Math.tan(a*Math.PI/180)+h}while(Math.abs((H*10)%1-0.5)<0.06);
    const v=(Math.round(H*10)/10).toFixed(1),AB=(d*Math.tan(a*Math.PI/180)).toFixed(2);
    const ds=[(Math.round((d*Math.sin(a*Math.PI/180)+h)*10)/10).toFixed(1),(Math.round((d*Math.tan(a*Math.PI/180))*10)/10).toFixed(1),(Math.round((d/Math.tan(a*Math.PI/180)+h)*10)/10).toFixed(1)].filter(x=>x!==v);
    return{t:'mc',md:'VD',q:R`Một người đứng cách nơi thả khinh khí cầu $${d}$ m nhìn thấy nó ở góc nghiêng $${a}^\circ$. Khoảng cách từ mặt đất đến mắt người đó là $${vn(h)}$ m. Độ cao của khinh khí cầu so với mặt đất (làm tròn đến hàng phần mười) là`,
      a:'$'+vn(v)+'$ m',d:ba(v,ds,[(+v+1.5).toFixed(1),(+v-h).toFixed(1),(+v+10).toFixed(1)]).map(x=>'$'+vn(x)+'$ m'),gy:'Cạnh đối $=$ cạnh kề $\\cdot\\tan$ góc, nhớ cộng chiều cao mắt.',
      lg:lg2('Tam giác $ABC$ vuông tại $A$ ($C$ là mắt người, $B$ là khinh khí cầu).',[
        [R`$AB=AC\cdot\tan\widehat{ACB}=${d}\cdot\tan${a}^\circ\approx${vn(AB)}$ (m).`,R`Công thức dùng: trong tam giác vuông, cạnh góc vuông đối $=$ cạnh góc vuông kề $\cdot\tan$ góc.\nDùng thế nào: góc $${a}^\circ$ tại $C$, cạnh kề $AC=${d}$ m.\nLàm chi tiết:\n• $\tan${a}^\circ\approx${vn(Math.tan(a*Math.PI/180).toFixed(4))}$\n• $AB\approx${vn(AB)}$`],
        [R`$BE=AB+AE\approx${vn(AB)}+${vn(h)}\approx${vn(v)}$ (m).`,R`Công thức dùng: $ACDE$ là hình chữ nhật nên $AE=CD$.\nDùng thế nào: $CD=${vn(h)}$ m là chiều cao mắt.\nLàm chi tiết:\n• cộng rồi làm tròn đến hàng phần mười`]],
        R`Chọn $${vn(v)}$ m.`),fig:figCao(a,d,h)}};
  /* HD10–HD12 – Bài IV.2: khẳng định đúng/sai về tam giác có ba đường cao */
  const KA=[['Bốn điểm $A, E, H, F$ cùng thuộc đường tròn tâm $O$ là trung điểm của $AH$.',true,R`$\widehat{AEH}=\widehat{AFH}=90^\circ$ nên $OE=OF=\dfrac{AH}2=OA=OH$.`],
    ['Bán kính đường tròn đi qua $A, E, H, F$ bằng $AH$.',false,R`Bán kính bằng $\dfrac{AH}{2}$ (trung tuyến ứng với cạnh huyền bằng nửa cạnh huyền), không phải $AH$.`],
    ['Bốn điểm $B, F, E, C$ cùng thuộc đường tròn có đường kính $BC$.',true,R`$\widehat{BFC}=\widehat{BEC}=90^\circ$ nên $F$, $E$ cách trung điểm $BC$ một khoảng $\dfrac{BC}2$.`],
    ['Tâm đường tròn đi qua $A, E, H, F$ là trung điểm của $EF$.',false,R`Tâm là trung điểm $AH$ vì $AH$ là cạnh huyền chung của hai tam giác vuông $AEH$, $AFH$.`]];
  const KB=[['$AF\\cdot AB=AE\\cdot AC$.',true,R`$\triangle AFC\backsim\triangle AEB$ (g.g) nên $\dfrac{AF}{AE}=\dfrac{AC}{AB}$.`],
    ['$AF\\cdot AC=AE\\cdot AB$.',false,R`Từ $\triangle AFC\backsim\triangle AEB$ ta có $AF\cdot AB=AE\cdot AC$; đẳng thức đã cho đổi sai cặp cạnh.`],
    ['$\\widehat{AEF}=\\widehat{ABC}$.',true,R`$\dfrac{AE}{AB}=\dfrac{AF}{AC}$, góc $A$ chung nên $\triangle AEF\backsim\triangle ABC$ (c.g.c).`],
    ['Tia $EH$ là tia phân giác của $\\widehat{FED}$.',true,R`$\widehat{AEF}=\widehat{ABC}=\widehat{CED}$ nên $\widehat{FEH}=90^\circ-\widehat{AEF}=90^\circ-\widehat{CED}=\widehat{DEH}$.`],
    ['$\\widehat{AEF}=\\widehat{ACB}$.',false,R`$\triangle AEF\backsim\triangle ABC$ với $E\leftrightarrow B$ nên $\widehat{AEF}=\widehat{ABC}$, không bằng $\widehat{ACB}$ (vì $AB\ne AC$).`]];
  const KC=[['$ED$ đi qua trung điểm của đoạn thẳng $BM$.',true,R`Gọi $I=ED\cap BM$: $\widehat{IBE}=\widehat{FEB}=\widehat{IEB}$ nên $IB=IE$; tam giác $BEM$ vuông tại $E$ nên $IE=IM$.`],
    ['Tam giác $IBE$ cân tại $I$ ($I$ là giao điểm của $ED$ và $BM$).',true,R`$\widehat{IBE}=\widehat{FEB}$ (so le trong, $BM\parallel EF$) và $\widehat{FEB}=\widehat{IEB}$ ($EB$ là phân giác $\widehat{FED}$).`],
    ['$IB=2IE$ ($I$ là giao điểm của $ED$ và $BM$).',false,R`Thực ra $IB=IE=IM$ nên $IB=IE$.`],
    ['Tam giác $BEM$ vuông tại $E$.',true,R`$M$ thuộc đường thẳng $AC$ và $BE\perp AC$ nên $\widehat{BEM}=90^\circ$.`]];
  const DE='Cho tam giác $ABC$ nhọn ($AB>AC$), các đường cao $AD$, $BE$, $CF$ cắt nhau tại $H$.';
  function tfMau(K,md,them,kieu){return r=>{const k=pick(r,K);return{t:'tf',md,q:DE+them+'\nKhẳng định: '+k[0],a:k[1],gy:'Dùng các góc vuông và các cặp tam giác đồng dạng có chung góc nhọn.',
    lg:lg2('Xét các tam giác vuông tạo bởi ba đường cao.',[[k[2],R`Công thức dùng: trung tuyến ứng với cạnh huyền bằng nửa cạnh huyền; hai tam giác vuông có chung góc nhọn thì đồng dạng.\nDùng thế nào: chú ý $\widehat{AEB}=\widehat{AFC}=\widehat{ADC}=90^\circ$.\nLàm chi tiết:\n• xác định đúng cặp góc, cặp cạnh tương ứng\n• suy ra kết luận về khẳng định`]],
      'Khẳng định trên '+(k[1]?'ĐÚNG':'SAI')+'.'),fig:figBaCao(kieu)}}}
  MAU.HD10=tfMau(KA,'TH','','tron');
  MAU.HD11=tfMau(KB,'VD','','');
  MAU.HD12=tfMau(KC,'VDC',' Đường thẳng qua $B$ song song với $EF$ cắt đường thẳng $AC$ tại $M$.','tdm');
  /* HD13 – Bài V: trung bình có trọng số (VDC) */
  const NG=[['bác sĩ','bệnh nhân','nhiệt độ'],['học sinh nam','học sinh nữ','chiều cao'],['công nhân tổ A','công nhân tổ B','năng suất'],['vận động viên nam','vận động viên nữ','cân nặng']];
  MAU.HD13=r=>{const [A,B,dl]=pick(r,NG);const [p,q]=pick(r,[[1,1],[2,1],[1,2],[3,1],[3,2],[2,3]]);const C=k=>k===1?'':String(k);
    const tb=p===q?R`\dfrac{x+y}{2}`:R`\dfrac{${C(p)}x+${C(q)}y}{${p+q}}`;const v=frac(p,q);const ds=[frac(q,p),frac(p,p+q),frac(p+q,q)].filter(x=>x!==v);
    return{t:'mc',md:'VDC',q:R`Một nhóm chỉ gồm ${A} và ${B}. Gọi $x$, $y$ lần lượt là ${dl} trung bình của các ${A} và của các ${B} ($x\ne y$). Biết ${dl} trung bình của cả nhóm bằng $${tb}$. Tỉ số giữa số ${A} và số ${B} là`,
      a:'$'+v+'$',d:ba(v,ds,[frac(p+1,q),frac(p,q+1),frac(2*p+1,q)]).map(x=>'$'+x+'$'),gy:'Đặt số người mỗi nhóm là $a$, $b$; lập đẳng thức trung bình chung rồi đưa về tích bằng $0$.',
      lg:lg2('Trung bình chung $=\\dfrac{ax+by}{a+b}$.',[
        [R`$\dfrac{ax+by}{a+b}=${tb}$, suy ra $${p+q}(ax+by)=(${C(p)}x+${C(q)}y)(a+b)$.`,R`Công thức dùng: trung bình $=\dfrac{\text{tổng}}{\text{số phần tử}}$.\nDùng thế nào: tổng của nhóm ${A} là $ax$, của nhóm ${B} là $by$.\nLàm chi tiết:\n• nhân chéo hai vế`],
        [R`Biến đổi được $(${C(q)}a-${C(p)}b)(x-y)=0$.`,R`Công thức dùng: chuyển vế, đặt nhân tử chung.\nDùng thế nào: gom các số hạng chứa $x$ và chứa $y$.\nLàm chi tiết:\n• $${C(q)}ax-${C(p)}bx-${C(q)}ay+${C(p)}by=0$\n• $=(${C(q)}a-${C(p)}b)(x-y)$`],
        [R`Vì $x\ne y$ nên $${C(q)}a=${C(p)}b$, $\dfrac ab=${v}$.`,R`Công thức dùng: tích bằng $0$ khi một thừa số bằng $0$.\nDùng thế nào: $x-y\ne0$.\nLàm chi tiết:\n• $\dfrac ab=\dfrac{${p}}{${q}}=${v}$`]],
        R`Chọn $${v}$.`)}};

  const SRC='Đề KS lần 1 Toán 9 THCS Hoài Đức (Hà Nội) 2026-2027';
  const DS=[
    {id:'HD1',c:6,lv:1,tag:'9|Chương VII. Tần số và tần số tương đối|Bài 23. Bảng tần số tương đối và biểu đồ tần số tương đối|9.23.2 Tính tỉ số, tỉ số phần trăm từ bảng số liệu|NB|cảnh giới 2|'+SRC},
    {id:'HD2',c:6,lv:1,tag:'9|Chương VII. Tần số và tần số tương đối|Bài 23. Bảng tần số tương đối và biểu đồ tần số tương đối|9.23.2 Tính tỉ số, tỉ số phần trăm từ bảng số liệu|NB|cảnh giới 2|'+SRC},
    {id:'HD3',c:7,lv:3,tag:'9|Chương VIII. Xác suất của biến cố trong một số mô hình xác suất đơn giản|Bài 26. Xác suất của biến cố liên quan tới phép thử|9.26.1 Tính xác suất bằng định nghĩa cổ điển|TH|cảnh giới 4|'+SRC},
    {id:'HD4',c:2,lv:3,tag:'9|Chương III. Căn bậc hai và căn bậc ba|Bài 9. Biến đổi đơn giản và rút gọn biểu thức chứa căn thức bậc hai|9.9.1 Đưa thừa số ra ngoài, vào trong dấu căn|TH|cảnh giới 4|'+SRC},
    {id:'HD5',c:2,lv:4,tag:'9|Chương III. Căn bậc hai và căn bậc ba|Bài 9. Biến đổi đơn giản và rút gọn biểu thức chứa căn thức bậc hai|9.9.2 Trục căn thức ở mẫu|TH|cảnh giới 5|'+SRC},
    {id:'HD6',c:2,lv:4,tag:'9|Chương III. Căn bậc hai và căn bậc ba|Bài 7. Căn bậc hai và căn thức bậc hai|9.7.3 Giải phương trình chứa căn thức đơn giản|TH|cảnh giới 5|'+SRC},
    {id:'HD7',c:2,lv:3,tag:'9|Chương III. Căn bậc hai và căn bậc ba|Bài 7. Căn bậc hai và căn thức bậc hai|9.7.5 Giải phương trình dạng √(A) = B, √(A²) = B|TH|cảnh giới 4|'+SRC},
    {id:'HD8',c:0,lv:7,tag:'9|Chương I. Phương trình và hệ hai phương trình bậc nhất hai ẩn|Bài 3. Giải bài toán bằng cách lập hệ phương trình|9.3.2 Bài toán thực tế: tổng số lượng, giá tiền|VD|cảnh giới 8|'+SRC},
    {id:'HD9',c:3,lv:7,tag:'9|Chương IV. Hệ thức lượng trong tam giác vuông|Bài 12. Một số hệ thức giữa cạnh, góc trong tam giác vuông và ứng dụng|9.12.21 Bài toán thực tế (chiều cao, khoảng cách, góc nâng)|VD|cảnh giới 8|'+SRC},
    {id:'HD10',c:4,lv:4,tag:'9|Chương V. Đường tròn|Bài 13. Mở đầu về đường tròn|9.13.4 Chứng minh bốn điểm cùng thuộc một đường tròn (hai tam giác vuông chung cạnh huyền)|TH|cảnh giới 5|'+SRC},
    {id:'HD11',c:4,lv:7,tag:'9|Chương V. Đường tròn|Bài 16. Vị trí tương đối của đường thẳng và đường tròn|9.16.16 Phân giác|VD|cảnh giới 8|'+SRC},
    {id:'HD12',c:4,lv:9,tag:'9|Chương V. Đường tròn|Bài 17. Vị trí tương đối của hai đường tròn|9.17.2 Trung điểm (tổng hợp)|VDC|cảnh giới 10|'+SRC},
    {id:'HD13',c:6,lv:9,tag:'9|Chương VII. Tần số và tần số tương đối|Bài 108. Chuyên đề 8. Toán thực tế|9.108.2 Xác suất, thống kê thực tế|VDC|cảnh giới 10|'+SRC}];
  if(typeof window==='undefined'){module.exports.HD={MAU,DS};return;}
  const G=window.GAME_DE=window.GAME_DE||{};const CHO=window.VGTT_CHO=window.VGTT_CHO||{};
  DS.forEach(x=>{const g=r=>{const o=MAU[x.id](r);const q={t:o.t,q:o.q,a:o.a,lg:o.lg,gy:o.gy||'',fig:o.fig||'',tag:x.tag};if(o.d)q.d=o.d;return q};g.tag=x.tag;
    if(G["9"]&&G["9"][x.c])G["9"][x.c].lv[x.lv].push(g);else(CHO["9|"+x.c]=CHO["9|"+x.c]||[]).push({lv:x.lv,g});});
})();

/* ==== Bản 288 (10/12/2026): ĐỀ KHẢO SÁT HSG TOÁN 9 LẦN 2 THCS NGUYỄN ĐẠI NĂNG (HẢI PHÒNG) 2026-2027 – 8 mẫu hàm sinh ND1–ND8 (lời giải 2 tầng ⟦…⟧, không ⇔ ⇒), hình SVG; ND9–ND10 (số học, tổ hợp) ở assets/vgtt/hsg.js ==== */
(function(){"use strict";
  const R=String.raw;
  const NAVY="#1F3864";
  const ri=(r,a,b)=>a+Math.floor(r()*(b-a+1));
  const pick=(r,arr)=>arr[Math.floor(r()*arr.length)%arr.length];
  function gcd(a,b){a=Math.abs(a);b=Math.abs(b);while(b){[a,b]=[b,a%b]}return a}
  function frac(p,q){if(q<0){p=-p;q=-q}const g=gcd(p,q)||1;p/=g;q/=g;return q===1?String(p):R`\dfrac{${p}}{${q}}`}
  const Cn=(n,k)=>{if(k<0||k>n)return 0;let v=1;for(let i=1;i<=k;i++)v=v*(n-k+i)/i;return Math.round(v)};
  const NL=x=>String(x).replace(/\\n(?=[^a-z])/g,'\n');
  function lg2(pt,steps,kl){return NL('Phân tích: '+pt+'\n'+steps.map((s,i)=>'Bước '+(i+1)+': '+s[0]+' ⟦'+s[1]+'⟧').join('\n')+'\nKết luận: '+kl)}
  function ba(v,ds,more){const o=[];for(const x of ds.concat(more))if(x!==v&&!o.includes(x))o.push(x);return o.slice(0,3)}
  /* đa thức ax^2+bx+c, biểu thức ax+b */
  const sg=(c,first)=>c<0?'-':(first?'':'+');
  function lin(a,b,x){x=x||'x';const A=a===1?x:(a===-1?'-'+x:a+x);return b===0?A:A+(b<0?'-':'+')+Math.abs(b)}
  function poly2(a,b,c){let s=(a===1?'':a===-1?'-':a)+'x^2';if(b)s+=sg(b)+(Math.abs(b)===1?'':Math.abs(b))+'x';if(c)s+=sg(c)+Math.abs(c);return s}
  /* ---------- hình: đường tròn (O), tam giác nhọn ABC, ba đường cao, H, K (tuỳ chọn B') ---------- */
  const T=(x,y,s)=>`<text x="${x.toFixed(1)}" y="${y.toFixed(1)}" dy=".35em" text-anchor="middle" fill="${NAVY}" font-style="italic">${s}</text>`;
  const SVG=(w,h,body)=>`<svg viewBox="0 0 ${w} ${h}" class="tc-fig" xmlns="http://www.w3.org/2000/svg" font-family="Times New Roman,serif" font-size="13">${body}</svg>`;
  const Ln=(p,q,w,da)=>`<line x1="${p[0].toFixed(1)}" y1="${p[1].toFixed(1)}" x2="${q[0].toFixed(1)}" y2="${q[1].toFixed(1)}" stroke="${NAVY}" stroke-width="${w||1}"${da?' stroke-dasharray="4 3"':''}/>`;
  const Dot=p=>`<circle cx="${p[0].toFixed(1)}" cy="${p[1].toFixed(1)}" r="2" fill="${NAVY}"/>`;
  function figTron(coBp){const Rr=95,cx=120,cy=116;const P=d=>[cx+Rr*Math.cos(d*Math.PI/180),cy-Rr*Math.sin(d*Math.PI/180)];
    const A=P(115),B=P(205),C=P(335),O=[cx,cy],Bp=[2*cx-B[0],2*cy-B[1]];
    const ft=(p,a,b)=>{const dx=b[0]-a[0],dy=b[1]-a[1],t=((p[0]-a[0])*dx+(p[1]-a[1])*dy)/(dx*dx+dy*dy);return[a[0]+t*dx,a[1]+t*dy]};
    const D=ft(A,B,C),E=ft(B,A,C),F=ft(C,A,B),H=[A[0]+B[0]+C[0]-2*cx,A[1]+B[1]+C[1]-2*cy],K=[(B[0]+C[0])/2,(B[1]+C[1])/2];
    const lab=(Q,deg,r,s)=>T(Q[0]+r*Math.cos(deg*Math.PI/180),Q[1]-r*Math.sin(deg*Math.PI/180),s);
    const sq=(V,p1,p2)=>{const u=[p1[0]-V[0],p1[1]-V[1]],w=[p2[0]-V[0],p2[1]-V[1]],lu=Math.hypot(...u),lw=Math.hypot(...w),s=7;const a=[V[0]+u[0]/lu*s,V[1]+u[1]/lu*s],c=[V[0]+w[0]/lw*s,V[1]+w[1]/lw*s],b=[a[0]+w[0]/lw*s,a[1]+w[1]/lw*s];
      return `<path d="M${a[0].toFixed(1)},${a[1].toFixed(1)} L${b[0].toFixed(1)},${b[1].toFixed(1)} L${c[0].toFixed(1)},${c[1].toFixed(1)}" fill="none" stroke="${NAVY}" stroke-width="0.7"/>`};
    let b=`<circle cx="${cx}" cy="${cy}" r="${Rr}" fill="none" stroke="${NAVY}" stroke-width="1.3"/>`+`<polygon points="${A} ${B} ${C}" fill="none" stroke="${NAVY}" stroke-width="1.6"/>`;
    b+=Ln(A,D)+Ln(B,E)+Ln(C,F)+Ln(O,K)+sq(D,C,A)+sq(E,A,B)+sq(F,B,C);
    if(coBp)b+=Ln(B,Bp,0.8,1)+Ln(Bp,C,0.8,1)+Ln(Bp,A,0.8,1)+Dot(Bp)+lab(Bp,25,13,"B'");
    for(const p of [D,E,F,H,K,O])b+=Dot(p);
    b+=lab(A,115,13,'A')+lab(B,205,13,'B')+lab(C,335,13,'C')+lab(O,coBp?115:60,13,'O')+lab(H,127,20,'H')+lab(F,160,13,'F')+lab(E,15,13,'E')+lab(D,270,12,'D')+lab(K,270,12,'K');
    return SVG(240,232,b)}
  const DEH=R`Cho đường tròn $(O;R)$ và dây cung $BC$ cố định không đi qua $O$. Điểm $A$ di động trên cung lớn $BC$ sao cho tam giác $ABC$ có ba góc nhọn. Các đường cao $AD$, $BE$, $CF$ của tam giác $ABC$ cắt nhau tại $H$; $K$ là trung điểm của $BC$.`;
  const BA=[[5,4,3],[5,3,4],[10,8,6],[10,6,8],[13,12,5],[13,5,12],[17,15,8],[17,8,15],[25,24,7],[25,7,24],[15,12,9],[15,9,12],[20,16,12],[20,12,16]];

  /* ---------- lõi tính (dùng chung cho game và bản nhân kho) ---------- */
  const CORE={};
  /* 1a: hộp R0 đỏ, X xanh, V vàng, lấy đồng thời 3 viên */
  CORE.bi=(r)=>{let R0,X,V;do{R0=ri(r,3,7);X=ri(r,2,5);V=ri(r,2,4)}while(R0===4&&X===3&&V===2);
    const N=R0+X+V,tot=Cn(N,3),A=R0*X*V,cs=[];let B=0;
    for(let d=0;d<=3;d++)for(let x=0;x<=3-d;x++){const v=3-d-x;if(d>x&&d<=R0&&x<=X&&v<=V){const c=Cn(R0,d)*Cn(X,x)*Cn(V,v);cs.push([d,x,v,c]);B+=c}}
    return{R0,X,V,N,tot,A,B,cs}};
  CORE.biSteps=(o,ev)=>{const {R0,X,V,N,tot,A,B,cs}=o;const S=[[R`Số kết quả có thể: $\dfrac{${N}\cdot ${N-1}\cdot ${N-2}}{6}=${tot}$, đồng khả năng.`,R`Công thức dùng: lấy đồng thời 3 viên là chọn một bộ 3 viên không kể thứ tự.\nDùng thế nào: lấy lần lượt có $${N}\cdot ${N-1}\cdot ${N-2}=${N*(N-1)*(N-2)}$ cách, mỗi bộ 3 viên bị đếm $3\cdot 2\cdot 1=6$ lần.\nLàm chi tiết:\n• $${N*(N-1)*(N-2)}:6=${tot}$`]];
    if(ev==='A')S.push([R`Chọn 1 đỏ, 1 xanh, 1 vàng có $${R0}\cdot ${X}\cdot ${V}=${A}$ kết quả thuận lợi.`,R`Công thức dùng: quy tắc nhân.\nDùng thế nào: mỗi màu chọn đúng một viên.\nLàm chi tiết:\n• đỏ: $${R0}$ cách; xanh: $${X}$ cách; vàng: $${V}$ cách\n• $${R0}\cdot ${X}\cdot ${V}=${A}$`],[R`$P(A)=\dfrac{${A}}{${tot}}=${frac(A,tot)}$.`,R`Công thức dùng: $P=\dfrac{\text{số kết quả thuận lợi}}{\text{số kết quả có thể}}$.\nDùng thế nào: tử là $${A}$, mẫu là $${tot}$.\nLàm chi tiết:\n• rút gọn được $${frac(A,tot)}$`]);
    else{const li=cs.map(c=>R`$(${c[0]};${c[1]};${c[2]})$: $${c[3]}$ cách`).join('; ');
      S.push([R`Gọi (đỏ; xanh; vàng) là số bi mỗi màu lấy ra, số đỏ lớn hơn số xanh: ${li}.`,R`Công thức dùng: chia trường hợp rồi dùng quy tắc nhân trong mỗi trường hợp.\nDùng thế nào: tổng ba số bằng $3$, số đỏ lớn hơn số xanh, không vượt số bi có trong hộp.\nLàm chi tiết:\n• chọn $k$ viên trong $n$ viên cùng màu: $1$ viên có $n$ cách, $2$ viên có $\dfrac{n(n-1)}{2}$ cách, $3$ viên có $\dfrac{n(n-1)(n-2)}{6}$ cách`],
        [R`Số kết quả thuận lợi cho $B$: $${cs.map(c=>c[3]).join('+')}=${B}$, nên $P(B)=\dfrac{${B}}{${tot}}=${frac(B,tot)}$.`,R`Công thức dùng: quy tắc cộng cho các trường hợp rời nhau.\nDùng thế nào: cộng số cách của mọi trường hợp rồi chia cho $${tot}$.\nLàm chi tiết:\n• $\dfrac{${B}}{${tot}}=${frac(B,tot)}$`]);}
    return S};
  CORE.biDe=o=>`Một hộp có $${o.R0}$ viên bi đỏ, $${o.X}$ viên bi xanh và $${o.V}$ viên bi vàng, các viên bi có cùng kích thước và khối lượng. Lấy ngẫu nhiên đồng thời $3$ viên bi từ hộp.`;
  /* 2a: xy+yz+zx=k */
  CORE.can=(r)=>{const k=ri(r,2,9),v=pick(r,[['x','y','z'],['a','b','c'],['m','n','p']]);return{k,v}};
  CORE.canDe=o=>{const [x,y,z]=o.v,k=o.k,s=(u,w,t)=>R`${u}\sqrt{\dfrac{(${k}+${w}^2)(${k}+${t}^2)}{${k}+${u}^2}}`;
    return R`Cho các số thực dương $${x},\,${y},\,${z}$ thỏa mãn $${x}${y}+${y}${z}+${z}${x}=${k}$. Tính giá trị của biểu thức $P=${s(x,y,z)}+${s(y,z,x)}+${s(z,x,y)}$.`};
  CORE.canSteps=o=>{const [x,y,z]=o.v,k=o.k;return[
    [R`Vì $${x}${y}+${y}${z}+${z}${x}=${k}$ nên $${k}+${x}^2=${x}^2+${x}${y}+${y}${z}+${z}${x}=(${x}+${y})(${x}+${z})$; tương tự $${k}+${y}^2=(${y}+${x})(${y}+${z})$, $${k}+${z}^2=(${z}+${x})(${z}+${y})$.`,R`Công thức dùng: thay số $${k}$ bằng $${x}${y}+${y}${z}+${z}${x}$ rồi phân tích thành nhân tử.\nDùng thế nào: nhóm $${x}^2+${x}${y}$ và $${x}${z}+${y}${z}$.\nLàm chi tiết:\n• $${x}(${x}+${y})+${z}(${x}+${y})=(${x}+${y})(${x}+${z})$`],
    [R`$\dfrac{(${k}+${y}^2)(${k}+${z}^2)}{${k}+${x}^2}=\dfrac{(${x}+${y})(${y}+${z})(${z}+${x})(${y}+${z})}{(${x}+${y})(${x}+${z})}=(${y}+${z})^2$.`,R`Công thức dùng: rút gọn phân thức.\nDùng thế nào: tử và mẫu cùng có $(${x}+${y})(${x}+${z})$.\nLàm chi tiết:\n• còn lại $(${y}+${z})^2$`],
    [R`Vì $${y}+${z}>0$ nên $${x}\sqrt{\dfrac{(${k}+${y}^2)(${k}+${z}^2)}{${k}+${x}^2}}=${x}(${y}+${z})$; tương tự với hai số hạng còn lại.`,R`Công thức dùng: $\sqrt{A^2}=A$ khi $A\ge 0$.\nDùng thế nào: $A=${y}+${z}$ dương.\nLàm chi tiết:\n• hai số hạng sau bằng $${y}(${z}+${x})$ và $${z}(${x}+${y})$`],
    [R`$P=${x}(${y}+${z})+${y}(${z}+${x})+${z}(${x}+${y})=2(${x}${y}+${y}${z}+${z}${x})=${2*k}$.`,R`Công thức dùng: nhân đơn thức với đa thức rồi cộng.\nDùng thế nào: mỗi tích $${x}${y}$, $${y}${z}$, $${z}${x}$ xuất hiện hai lần.\nLàm chi tiết:\n• $2\cdot ${k}=${2*k}$`]]};
  /* 2b: √(ax+b) − √(c−x) + (x−x0)(ax+b) − s + t = 0 */
  CORE.vt=(r)=>{let a,x0,s,b,t,c;do{a=ri(r,2,5);x0=ri(r,1,6);s=ri(r,2,7);b=s*s-a*x0;t=ri(r,1,4);c=x0+t*t}while(b<-6||b>12||b===0||t===s||(a===3&&x0===5&&s===4&&t===1));
    const B1=b-a*x0,C0=-b*x0-s+t;return{a,x0,s,b,t,c,B1,C0}};
  CORE.vtDe=o=>R`Giải phương trình $\sqrt{${lin(o.a,o.b)}}-\sqrt{${o.c}-x}+${poly2(o.a,o.B1,o.C0)}=0$.`;
  CORE.vtSteps=o=>{const {a,x0,s,b,t,c}=o;const lo=frac(-b,a);return[
    [R`Điều kiện xác định: $${lin(a,b)}\ge 0$ và $${c}-x\ge 0$, tức là $${lo}\le x\le ${c}$.`,R`Công thức dùng: $\sqrt{A}$ xác định khi $A\ge 0$.\nDùng thế nào: giải hai bất phương trình bậc nhất.\nLàm chi tiết:\n• $x\ge ${lo}$ và $x\le ${c}$`],
    [R`Nhẩm thấy $x=${x0}$ làm $\sqrt{${lin(a,b)}}=${s}$, $\sqrt{${c}-x}=${t}$. Viết lại: $\left(\sqrt{${lin(a,b)}}-${s}\right)+\left(${t}-\sqrt{${c}-x}\right)+(x-${x0})(${lin(a,b)})=0$.`,R`Công thức dùng: tách hằng số để mỗi nhóm bằng $0$ tại $x=${x0}$.\nDùng thế nào: khai triển $(x-${x0})(${lin(a,b)})-${s}+${t}=${poly2(a,o.B1,o.C0)}$.\nLàm chi tiết:\n• kiểm tra: hai vế bằng nhau`],
    [R`Nhân liên hợp: $\dfrac{${a===1?'':a}(x-${x0})}{\sqrt{${lin(a,b)}}+${s}}+\dfrac{x-${x0}}{${t}+\sqrt{${c}-x}}+(x-${x0})(${lin(a,b)})=0$, tức là $(x-${x0})\left(\dfrac{${a}}{\sqrt{${lin(a,b)}}+${s}}+\dfrac{1}{${t}+\sqrt{${c}-x}}+${lin(a,b)}\right)=0$.`,R`Công thức dùng: $\sqrt{A}-m=\dfrac{A-m^2}{\sqrt{A}+m}$ ($m>0$).\nDùng thế nào: $${lin(a,b)}-${s*s}=${a===1?'':a}(x-${x0})$; $${t*t}-(${c}-x)=x-${x0}$.\nLàm chi tiết:\n• đặt nhân tử chung $x-${x0}$`],
    [R`Trên tập xác định $${lin(a,b)}\ge 0$ và hai phân thức dương nên biểu thức trong ngoặc dương. Do đó $x-${x0}=0$, $x=${x0}$ (thỏa mãn).`,R`Công thức dùng: tích bằng $0$ khi một thừa số bằng $0$.\nDùng thế nào: thừa số trong ngoặc luôn dương nên không bằng $0$.\nLàm chi tiết:\n• $${lo}\le ${x0}\le ${c}$`]]};
  /* 3b, 3c: R, BC = 2h, OK */
  CORE.tron=(r)=>{const [Rr,h,ok]=pick(r,BA);return{Rr,h,ok,BC:2*h}};

  const MAU={};
  /* ND1 – Câu 1a: xác suất lấy đồng thời 3 bi (VD) */
  MAU.ND1=r=>{const o=CORE.bi(r);const ev=pick(r,['A','B']);const cnt=ev==='A'?o.A:o.B,v=frac(cnt,o.tot);
    const dsA=[frac(o.A,o.N*(o.N-1)*(o.N-2)),frac(o.A,Cn(o.N,2)*3),frac(3*o.A,o.tot*2)],dsB=[frac(o.B-o.cs[0][3],o.tot),frac(o.B+o.cs[o.cs.length-1][3],o.tot),frac(o.tot-o.B,o.tot)];
    const d=ba(v,ev==='A'?dsA:dsB,[frac(cnt+1,o.tot),frac(cnt,o.tot+o.N),frac(cnt+2,o.tot+1),frac(1,3),frac(1,2)]);
    return{t:'mc',md:'VD',q:CORE.biDe(o)+(ev==='A'?' Xác suất của biến cố $A$: "Ba viên bi lấy ra có đủ ba màu" là':' Xác suất của biến cố $B$: "Số viên bi đỏ lấy ra nhiều hơn số viên bi xanh lấy ra" là'),
      a:'$'+v+'$',d:d.map(x=>'$'+x+'$'),gy:'Đếm số bộ 3 viên có thể, rồi đếm theo từng trường hợp số bi mỗi màu.',
      lg:lg2('Xác suất cổ điển $P=\\dfrac{\\text{số kết quả thuận lợi}}{\\text{số kết quả có thể}}$.',CORE.biSteps(o,ev),ev==='A'?R`$P(A)=${v}$.`:R`$P(B)=${v}$.`)}};
  /* ND2 – Câu 1b: góp tiền khi bớt người (TH) */
  MAU.ND2=r=>{let k,x,e,T;do{k=ri(r,2,5);x=ri(r,k+6,30);e=pick(r,[5,10,15,20,25,30,40,50]);T=e*x*(x-k)/k}while(T%1||T%10||(k===3&&x===18&&e===20)||T<300);
    const Tq=(T*1000).toLocaleString('de-DE').replace(/\./g,'\\,');
    return{t:'num',md:'TH',q:R`Một nhóm học sinh dự định góp tiền như nhau để mua một món quà giá $${Tq}$ đồng. Khi góp tiền có $${k}$ bạn không tham gia được nên mỗi bạn còn lại phải góp thêm $${e}\,000$ đồng so với dự định. Hỏi lúc đầu nhóm có bao nhiêu bạn?`+'\n✍ Điền số bạn lúc đầu.',a:String(x),
      gy:R`Gọi số bạn lúc đầu là $x$; số tiền mỗi bạn góp lúc sau nhiều hơn dự định $${e}$ nghìn đồng.`,
      lg:lg2('Giải bài toán bằng cách lập phương trình.',[
        [R`Gọi số bạn lúc đầu là $x$ ($x\in\mathbb N$, $x>${k}$). Ta có $\dfrac{${T}}{x-${k}}-\dfrac{${T}}{x}=${e}$ (đơn vị nghìn đồng).`,R`Công thức dùng: số tiền mỗi bạn góp $=$ tổng tiền $:$ số bạn.\nDùng thế nào: lúc đầu $x$ bạn, lúc sau $x-${k}$ bạn.\nLàm chi tiết:\n• đổi $${Tq}$ đồng $=${T}$ nghìn đồng`],
        [R`Nhân hai vế với $x(x-${k})$: $${T*k}=${e}x(x-${k})$, tức là $x^2-${k}x-${T*k/e}=0$.`,R`Công thức dùng: quy đồng, khử mẫu.\nDùng thế nào: $${T}x-${T}(x-${k})=${T*k}$.\nLàm chi tiết:\n• chia hai vế cho $${e}$`],
        [R`Giải được $x=${x}$ hoặc $x=${k-x}$; đối chiếu điều kiện nhận $x=${x}$.`,R`Công thức dùng: phân tích $(x-${x})(x+${x-k})=0$.\nDùng thế nào: $${x}\cdot(${k-x})=-${T*k/e}$, $${x}+(${k-x})=${k}$.\nLàm chi tiết:\n• loại nghiệm âm`]],
        R`Lúc đầu nhóm có $${x}$ bạn.`)}};
  /* ND3 – Câu 2a: biểu thức chứa căn có điều kiện xy+yz+zx=k (VD) */
  MAU.ND3=r=>{const o=CORE.can(r);return{t:'num',md:'VD',q:CORE.canDe(o)+'\n✍ Điền giá trị của $P$.',a:String(2*o.k),gy:R`Thay $${o.k}=${o.v[0]}${o.v[1]}+${o.v[1]}${o.v[2]}+${o.v[2]}${o.v[0]}$ để phân tích $${o.k}+${o.v[0]}^2$ thành nhân tử.`,
    lg:lg2('Biến đổi mỗi biểu thức dưới căn thành một bình phương.',CORE.canSteps(o),R`$P=${2*o.k}$.`)}};
  /* ND4 – Câu 2b: phương trình vô tỉ nhân liên hợp (VDC) */
  MAU.ND4=r=>{const o=CORE.vt(r);return{t:'num',md:'VDC',q:CORE.vtDe(o)+'\n✍ Điền nghiệm của phương trình.',a:String(o.x0),gy:'Nhẩm nghiệm rồi tách nhóm để nhân liên hợp, chứng minh phần còn lại dương.',
    lg:lg2('Nhân liên hợp làm xuất hiện nhân tử chung.',CORE.vtSteps(o),R`$S=\{${o.x0}\}$.`)}};
  /* ND5 – Câu 3a: khẳng định đúng/sai về tứ giác nội tiếp, tam giác đồng dạng (TH) */
  const K3a=[[R`Tứ giác $BCEF$ nội tiếp đường tròn đường kính $BC$.`,true,R`$\widehat{BEC}=\widehat{BFC}=90^\circ$ nên $E$, $F$ thuộc đường tròn đường kính $BC$.`],
    [R`Tứ giác $BCEF$ nội tiếp đường tròn đường kính $EF$.`,false,R`Hai góc vuông $\widehat{BEC}$, $\widehat{BFC}$ cùng nhìn cạnh $BC$, nên đường kính là $BC$ chứ không phải $EF$.`],
    [R`$\widehat{AEF}=\widehat{ABC}$.`,true,R`Tứ giác $BCEF$ nội tiếp nên $\widehat{FEC}+\widehat{FBC}=180^\circ$, mà $\widehat{FEC}+\widehat{AEF}=180^\circ$.`],
    [R`$\triangle AEF\backsim\triangle ABC$.`,true,R`Hai tam giác có góc $A$ chung và $\widehat{AEF}=\widehat{ABC}$ (g.g).`],
    [R`$\widehat{AEF}=\widehat{ACB}$.`,false,R`Đúng phải là $\widehat{AEF}=\widehat{ABC}$ (góc ngoài của tứ giác nội tiếp $BCEF$ tại $E$ bằng góc trong đối diện tại $B$).`],
    [R`$\triangle AEF\backsim\triangle ACB$.`,false,R`Thứ tự đỉnh đúng là $\triangle AEF\backsim\triangle ABC$ ($E$ ứng với $B$, $F$ ứng với $C$).`]];
  MAU.ND5=r=>{const k=pick(r,K3a);return{t:'tf',md:'TH',q:DEH+'\nKhẳng định: '+k[0],a:k[1],gy:'Tìm hai góc vuông cùng nhìn một cạnh.',
    lg:lg2('Dùng hai góc vuông cùng nhìn một đoạn thẳng và tính chất tứ giác nội tiếp.',[[k[2],R`Công thức dùng: hai điểm cùng nhìn đoạn $BC$ dưới góc vuông thì thuộc đường tròn đường kính $BC$; tứ giác nội tiếp có tổng hai góc đối bằng $180^\circ$.\nDùng thế nào: $BE\perp AC$, $CF\perp AB$.\nLàm chi tiết:\n• so sánh đúng cặp góc, đúng thứ tự đỉnh`]],'Khẳng định trên '+(k[1]?'ĐÚNG':'SAI')+'.'),fig:figTron(false)}};
  /* ND6 – Câu 3b: AH = 2OK, tính AH (VD) */
  MAU.ND6=r=>{const o=CORE.tron(r);return{t:'num',md:'VD',q:DEH.replace('$(O;R)$',R`$(O;\,${o.Rr}\text{ cm})$`).replace('dây cung $BC$',R`dây cung $BC=${o.BC}$ cm`)+' Tính độ dài $AH$ (cm).'+'\n✍ Điền độ dài $AH$.',a:String(2*o.ok),
    gy:R`Kẻ đường kính $BB'$: tứ giác $AHCB'$ là hình bình hành và $OK$ là đường trung bình của tam giác $BB'C$.`,
    lg:lg2(R`Chứng minh $AH=2OK$ rồi tính $OK$.`,[
      [R`Kẻ đường kính $BB'$: $B'C\perp BC$, $B'A\perp AB$ nên $AH\parallel B'C$, $CH\parallel B'A$; $AHCB'$ là hình bình hành, $AH=B'C$.`,R`Công thức dùng: góc nội tiếp chắn nửa đường tròn là góc vuông; hai đường thẳng cùng vuông góc với một đường thẳng thì song song.\nDùng thế nào: $AH\perp BC$, $CH\perp AB$.\nLàm chi tiết:\n• tứ giác có các cặp cạnh đối song song là hình bình hành`],
      [R`$OK$ là đường trung bình của $\triangle BB'C$ nên $B'C=2OK$, suy ra $AH=2OK$.`,R`Công thức dùng: đường trung bình của tam giác bằng nửa cạnh đáy.\nDùng thế nào: $O$, $K$ là trung điểm của $BB'$, $BC$.\nLàm chi tiết:\n• $AH=B'C=2OK$`],
      [R`$OK\perp BC$, $BK=${o.h}$ cm nên $OK=\sqrt{${o.Rr}^2-${o.h}^2}=${o.ok}$ cm, $AH=${2*o.ok}$ cm.`,R`Công thức dùng: đường kính đi qua trung điểm dây thì vuông góc với dây; định lí Pythagore.\nDùng thế nào: tam giác $OKB$ vuông tại $K$, $OB=${o.Rr}$ cm.\nLàm chi tiết:\n• $${o.Rr*o.Rr}-${o.h*o.h}=${o.ok*o.ok}$, $OK=${o.ok}$`]],R`$AH=${2*o.ok}$ cm.`),fig:figTron(true)}};
  /* ND7 – Câu 3c: bán kính đường tròn ngoại tiếp AEF, AD lớn nhất (VDC) */
  MAU.ND7=r=>{const o=CORE.tron(r);const hoi=pick(r,['r','ad']);const ans=hoi==='r'?o.ok:o.Rr+o.ok;
    return{t:'num',md:'VDC',q:DEH.replace('$(O;R)$',R`$(O;\,${o.Rr}\text{ cm})$`).replace('dây cung $BC$',R`dây cung $BC=${o.BC}$ cm`)+(hoi==='r'?' Tính bán kính đường tròn ngoại tiếp tam giác $AEF$ (cm).\n✍ Điền bán kính.':' Khi diện tích tam giác $AEF$ lớn nhất, tính độ dài đường cao $AD$ (cm).\n✍ Điền độ dài $AD$.'),a:String(ans),
      gy:hoi==='r'?'Đường tròn ngoại tiếp tam giác $AEF$ có đường kính $AH$, và $AH=2OK$.':'$S_{AEF}=\\cos^2\\widehat{BAC}\\cdot S_{ABC}$, góc $BAC$ không đổi; $AD\\le AK\\le AO+OK$.',
      lg:lg2(hoi==='r'?R`Đường tròn đi qua $A$, $E$, $F$ là đường tròn đường kính $AH$.`:R`Quy về tìm $AD$ lớn nhất.`,hoi==='r'?[
        [R`$\widehat{AEH}=\widehat{AFH}=90^\circ$ nên đường tròn ngoại tiếp $\triangle AEF$ có đường kính $AH$, bán kính $\dfrac{AH}{2}=OK$.`,R`Công thức dùng: hai điểm nhìn đoạn $AH$ dưới góc vuông; $AH=2OK$ (kẻ đường kính $BB'$, $AHCB'$ là hình bình hành).\nDùng thế nào: bán kính bằng nửa đường kính.\nLàm chi tiết:\n• $\dfrac{AH}{2}=\dfrac{2OK}{2}=OK$`],
        [R`$OK=\sqrt{${o.Rr}^2-${o.h}^2}=${o.ok}$ (cm).`,R`Công thức dùng: định lí Pythagore trong tam giác $OKB$ vuông tại $K$.\nDùng thế nào: $OB=${o.Rr}$, $BK=${o.h}$.\nLàm chi tiết:\n• $${o.Rr*o.Rr}-${o.h*o.h}=${o.ok*o.ok}$`]]:[
        [R`$\triangle AEF\backsim\triangle ABC$ tỉ số $\cos\widehat{BAC}$ không đổi, nên $S_{AEF}=\cos^2\widehat{BAC}\cdot S_{ABC}$ lớn nhất khi $AD$ lớn nhất.`,R`Công thức dùng: tỉ số diện tích hai tam giác đồng dạng bằng bình phương tỉ số đồng dạng.\nDùng thế nào: $\dfrac{AE}{AB}=\cos\widehat{BAC}$; góc nội tiếp chắn cung $BC$ cố định.\nLàm chi tiết:\n• $S_{ABC}=\dfrac12 BC\cdot AD$`],
        [R`$AD\le AK\le AO+OK=${o.Rr}+${o.ok}=${o.Rr+o.ok}$ (cm), dấu bằng khi $A$ là điểm chính giữa cung lớn $BC$.`,R`Công thức dùng: đường vuông góc ngắn hơn đường xiên; bất đẳng thức tam giác.\nDùng thế nào: $OK=\sqrt{${o.Rr}^2-${o.h}^2}=${o.ok}$.\nLàm chi tiết:\n• $D$ trùng $K$, $O$ thuộc đoạn $AK$`]],
        hoi==='r'?R`Bán kính bằng $${o.ok}$ cm.`:R`$AD=${o.Rr+o.ok}$ cm.`),fig:figTron(false)}};
  /* ND8 – Câu 4: khẳng định đúng/sai về bất đẳng thức abc = 1 (VDC) */
  const K4=[[R`Đặt $x=\dfrac1a$, $y=\dfrac1b$, $z=\dfrac1c$ thì $\dfrac{1}{a^3(b+c)}=\dfrac{x^2}{y+z}$.`,true,R`$\dfrac{1}{a^3(b+c)}=\dfrac{x^3}{\frac1y+\frac1z}=\dfrac{x^3yz}{y+z}=\dfrac{x^2}{y+z}$ vì $xyz=1$.`],
    [R`Đặt $x=\dfrac1a$, $y=\dfrac1b$, $z=\dfrac1c$ thì $\dfrac{1}{a^3(b+c)}=\dfrac{x^3}{y+z}$.`,false,R`Đúng phải là $\dfrac{x^3yz}{y+z}=\dfrac{x^2}{y+z}$ (dùng $xyz=1$).`],
    [R`Giá trị nhỏ nhất của $P$ bằng $3$.`,false,R`$P\ge\dfrac{x+y+z}{2}\ge\dfrac32$, dấu bằng khi $a=b=c=1$, nên giá trị nhỏ nhất là $\dfrac32$.`],
    [R`$\dfrac{x^2}{y+z}+\dfrac{y+z}{4}\ge x$ với mọi $x,y,z>0$.`,true,R`Theo Cô-si: $\dfrac{x^2}{y+z}+\dfrac{y+z}{4}\ge 2\sqrt{\dfrac{x^2}{4}}=x$.`],
    [R`Dấu bằng của bất đẳng thức $P\ge\dfrac32$ xảy ra khi $a=b=c=1$.`,true,R`Khi $a=b=c=1$: mỗi số hạng bằng $\dfrac12$, tổng bằng $\dfrac32$.`]];
  MAU.ND8=r=>{const k=pick(r,K4);return{t:'tf',md:'VDC',q:R`Cho các số thực dương $a,b,c$ thỏa mãn $abc=1$ và $P=\dfrac{1}{a^3(b+c)}+\dfrac{1}{b^3(c+a)}+\dfrac{1}{c^3(a+b)}$.`+'\nKhẳng định: '+k[0],a:k[1],gy:'Đổi biến nghịch đảo rồi dùng Cô-si "thêm bớt".',
    lg:lg2('Đổi biến $x=\\dfrac1a$, $y=\\dfrac1b$, $z=\\dfrac1c$ ($xyz=1$).',[[k[2],R`Công thức dùng: Cô-si $u+v\ge 2\sqrt{uv}$; $x+y+z\ge 3\sqrt[3]{xyz}$.\nDùng thế nào: cộng ba bất đẳng thức $\dfrac{x^2}{y+z}+\dfrac{y+z}{4}\ge x$.\nLàm chi tiết:\n• $P\ge\dfrac{x+y+z}{2}\ge\dfrac32$`]],'Khẳng định trên '+(k[1]?'ĐÚNG':'SAI')+'.')}};

  const SRC='Đề KS HSG lần 2 Toán 9 THCS Nguyễn Đại Năng (Hải Phòng) 2026-2027';
  const DS=[
    {id:'ND1',c:7,lv:7,tag:'9|Chương VIII. Xác suất của biến cố trong một số mô hình xác suất đơn giản|Bài 26. Xác suất của biến cố liên quan tới phép thử|9.26.1 Tính xác suất bằng định nghĩa cổ điển|VD|cảnh giới 8|'+SRC},
    {id:'ND2',c:5,lv:4,tag:'9|Chương VI. Hàm số y = ax² (a ≠ 0). Phương trình bậc hai một ẩn|Bài 21. Giải bài toán bằng cách lập phương trình|9.21.5 Bài toán chia đều khi số người thay đổi (góp tiền, chia hàng)|TH|cảnh giới 5|'+SRC},
    {id:'ND3',c:2,lv:7,tag:'9|Chương XI. Chuyên đề: Luyện thi học sinh giỏi|Bài 101. Chuyên đề 1. Biểu thức chứa căn|9.101.4 Tính giá trị biểu thức chứa căn có điều kiện ràng buộc|VD|cảnh giới 8|'+SRC},
    {id:'ND4',c:2,lv:9,tag:'9|Chương XI. Chuyên đề: Luyện thi học sinh giỏi|Bài 102. Chuyên đề 2. Phương trình và hệ phương trình|9.102.1 Phương trình vô tỉ|VDC|cảnh giới 10|'+SRC},
    {id:'ND5',c:8,lv:4,tag:'9|Chương IX. Đường tròn ngoại tiếp và đường tròn nội tiếp|Bài 29. Tứ giác nội tiếp|9.29.2 Chứng minh tứ giác nội tiếp|TH|cảnh giới 5|'+SRC},
    {id:'ND6',c:8,lv:7,tag:'9|Chương XI. Chuyên đề: Luyện thi học sinh giỏi|Bài 106. Chuyên đề 6. Hình học phẳng|9.106.6 Hệ thức trực tâm – tâm đường tròn ngoại tiếp (AH = 2OK)|VD|cảnh giới 8|'+SRC},
    {id:'ND7',c:8,lv:9,tag:'9|Chương XI. Chuyên đề: Luyện thi học sinh giỏi|Bài 106. Chuyên đề 6. Hình học phẳng|9.106.4 Cực trị hình học|VDC|cảnh giới 10|'+SRC},
    {id:'ND8',c:1,lv:9,tag:'9|Chương XI. Chuyên đề: Luyện thi học sinh giỏi|Bài 104. Chuyên đề 4. Bất đẳng thức và cực trị|9.104.1 AM-GM, điểm rơi|VDC|cảnh giới 10|'+SRC}];
  if(typeof window==='undefined'){if(typeof module!=='undefined')module.exports.ND={MAU,DS,CORE,figTron,frac,lg2};return;}
  const G=window.GAME_DE=window.GAME_DE||{};const CHO=window.VGTT_CHO=window.VGTT_CHO||{};
  DS.forEach(x=>{const g=r=>{const o=MAU[x.id](r);const q={t:o.t,q:o.q,a:o.a,lg:o.lg,gy:o.gy||'',fig:o.fig||'',tag:x.tag};if(o.d)q.d=o.d;return q};g.tag=x.tag;
    if(G["9"]&&G["9"][x.c])G["9"][x.c].lv[x.lv].push(g);else(CHO["9|"+x.c]=CHO["9|"+x.c]||[]).push({lv:x.lv,g});});
})();

/* ==== Bản 289 (10/12/2026): ĐỀ CHỌN HSG TỈNH TOÁN THCS SỞ GD&ĐT HƯNG YÊN 2026-2027 – 9 mẫu hàm sinh HY1–HY3, HY6–HY11 (lời giải 2 tầng ⟦…⟧, không ⇔ ⇒), hình SVG theo số liệu; HY4, HY12 ở assets/vgtt/hsg.js, HY5 ở assets/vgtt/8.js ==== */
(function(){"use strict";
  const R=String.raw;
  const NAVY="#1F3864";
  const ri=(r,a,b)=>a+Math.floor(r()*(b-a+1));
  const pick=(r,arr)=>arr[Math.floor(r()*arr.length)%arr.length];
  function gcd(a,b){a=Math.abs(a);b=Math.abs(b);while(b){[a,b]=[b,a%b]}return a}
  function frac(p,q){if(q<0){p=-p;q=-q}const g=gcd(p,q)||1;p/=g;q/=g;return q===1?String(p):(p<0?'-':'')+R`\dfrac{${Math.abs(p)}}{${q}}`}
  function fs(p,q){if(q<0){p=-p;q=-q}const g=gcd(p,q)||1;p/=g;q/=g;return q===1?String(p):p+'/'+q}
  const NL=x=>String(x).replace(/\\n(?=[^a-z])/g,'\n');
  function lg2(pt,steps,kl){return NL('Phân tích: '+pt+'\n'+steps.map((s,i)=>'Bước '+(i+1)+': '+s[0]+' ⟦'+s[1]+'⟧').join('\n')+'\nKết luận: '+kl)}
  function ba(v,ds,more){const o=[];for(const x of ds.concat(more))if(x!==v&&!o.includes(x))o.push(x);return o.slice(0,3)}
  /* hạng tử có dấu: c·v (first: không ghi dấu + ở đầu) */
  function tm(c,v,first){if(c===0)return '';const s=c<0?'-':(first?'':'+');const a=Math.abs(c);return s+(v?(a===1?'':a)+v:String(a))}
  function lin(a,b,v){const s=tm(a,v,true)+tm(b,'',a===0);return s||'0'}
  const rt=(c,n)=>c===1?R`\sqrt{${n}}`:c+R`\sqrt{${n}}`;
  /* ---------- SVG ---------- */
  const T=(x,y,s,it)=>`<text x="${x.toFixed(1)}" y="${y.toFixed(1)}" dy=".35em" text-anchor="middle" fill="${NAVY}"${it===false?'':' font-style="italic"'}>${s}</text>`;
  const SVG=(w,h,body)=>`<svg viewBox="0 0 ${w} ${h}" class="tc-fig" xmlns="http://www.w3.org/2000/svg" font-family="Times New Roman,serif" font-size="13">${body}</svg>`;
  const Ln=(p,q,w,da)=>`<line x1="${p[0].toFixed(1)}" y1="${p[1].toFixed(1)}" x2="${q[0].toFixed(1)}" y2="${q[1].toFixed(1)}" stroke="${NAVY}" stroke-width="${w||1}"${da?' stroke-dasharray="4 3"':''}/>`;
  const Dot=p=>`<circle cx="${p[0].toFixed(1)}" cy="${p[1].toFixed(1)}" r="2" fill="${NAVY}"/>`;
  const lab=(Q,deg,r,s)=>T(Q[0]+r*Math.cos(deg*Math.PI/180),Q[1]-r*Math.sin(deg*Math.PI/180),s);
  const sq=(V,p1,p2,s)=>{s=s||7;const u=[p1[0]-V[0],p1[1]-V[1]],w=[p2[0]-V[0],p2[1]-V[1]],lu=Math.hypot(...u),lw=Math.hypot(...w);const a=[V[0]+u[0]/lu*s,V[1]+u[1]/lu*s],c=[V[0]+w[0]/lw*s,V[1]+w[1]/lw*s],b=[a[0]+w[0]/lw*s,a[1]+w[1]/lw*s];
    return `<path d="M${a[0].toFixed(1)},${a[1].toFixed(1)} L${b[0].toFixed(1)},${b[1].toFixed(1)} L${c[0].toFixed(1)},${c[1].toFixed(1)}" fill="none" stroke="${NAVY}" stroke-width="0.7"/>`};
  /* hình tàu: A gốc, AB nằm ngang, góc 60°, chân đường cao K */
  function figTau(d1,d2,coK){const L=190,sc=L/Math.max(d1,d2*0.9),A=[22,150],B=[A[0]+d1*sc,150],C=[A[0]+d2*sc*0.5,150-d2*sc*Math.sqrt(3)/2],K=[C[0],150];
    let b=`<polygon points="${A} ${B} ${C}" fill="none" stroke="${NAVY}" stroke-width="1.5"/>`;
    b+=`<path d="M${(A[0]+16).toFixed(1)},${A[1]} A16,16 0 0,0 ${(A[0]+8).toFixed(1)},${(A[1]-13.86).toFixed(1)}" fill="none" stroke="${NAVY}" stroke-width="0.8"/>`;
    b+=T(A[0]+30,A[1]-11,'60°',false);
    if(coK){b+=Ln(C,K,0.9)+sq(K,B,C)+lab(K,270,12,'K')}
    b+=lab(A,200,12,'A')+lab(B,340,12,'B')+lab(C,90,11,'C')+T((A[0]+C[0])/2-14,(A[1]+C[1])/2-6,String(d2),false)+T((A[0]+B[0])/2+(coK?30:0),A[1]+13,String(d1),false);
    return SVG(L+50,175,b)}
  /* hình câu 4.2: tam giác nhọn, đường cao AH, D, E hình chiếu của H */
  function figADE(){const A=[95,18],B=[20,150],C=[205,150],H=[95,150];
    const ft=(p,a,b)=>{const dx=b[0]-a[0],dy=b[1]-a[1],t=((p[0]-a[0])*dx+(p[1]-a[1])*dy)/(dx*dx+dy*dy);return[a[0]+t*dx,a[1]+t*dy]};const D=ft(H,A,B),E=ft(H,A,C);
    let b=`<polygon points="${A} ${D} ${E}" fill="#22D1FD" fill-opacity="0.3" stroke="none"/>`+`<polygon points="${A} ${B} ${C}" fill="none" stroke="${NAVY}" stroke-width="1.5"/>`;
    b+=Ln(A,H)+Ln(H,D)+Ln(H,E)+Ln(D,E)+sq(H,C,A)+sq(D,A,H,6)+sq(E,H,A,6);
    b+=lab(A,90,11,'A')+lab(B,210,12,'B')+lab(C,330,12,'C')+lab(H,270,12,'H')+lab(D,160,13,'D')+lab(E,20,13,'E');
    return SVG(225,175,b)}
  /* ---------- lõi tính (dùng chung cho game và bản nhân kho) ---------- */
  const CORE={};
  /* 1.1: rút gọn rồi tính giá trị */
  CORE.rg=(r)=>{let m,n,rr,e,k,f,s,t,p,q,al,be,c;
    do{m=ri(r,1,5);n=ri(r,1,4);rr=ri(r,1,6);e=ri(r,1,7);k=ri(r,2,4);f=ri(r,1,9);s=k-1;t=k*m-f;p=e+n-1+rr+m;q=-n*e+n+rr*m;
      al=ri(r,1,5);be=ri(r,1,4);c=pick(r,[1,4,9,16]);}
    while(t<=0||f===e||e===m||f===m||q===0||c===n*n||(m===3&&n===2&&rr===5&&e===4&&k===3&&f===5&&c===1));
    return{m,n,rr,e,k,f,s,t,p,q,al,be,c,g:Math.round(Math.sqrt(c))}};
  CORE.rgX=o=>{const P=2*o.al*o.al+6*o.be*o.be,Q=4*o.al*o.be;let num;
    if((o.al-o.be)%2===0){const ab=o.al*o.be;num=(2*o.c)+R`\sqrt{${P/4}+${ab===1?'':ab}\sqrt{3}}`}else num=(o.c===1?'':o.c)+R`\sqrt{${P}+${Q}\sqrt{3}}`;
    return{P,Q,num,den:rt(o.be,6)+'+'+rt(o.al,2)}};
  CORE.rgDe=o=>{const X=CORE.rgX(o),sx=R`\sqrt{x}`,den1='x'+tm(o.m-o.n,sx)+tm(-o.m*o.n,'');
    return R`Cho biểu thức $A=\left(\dfrac{${lin(o.p,o.q,sx)}}{${den1}}+\dfrac{2\sqrt{x}+1}{\sqrt{x}+${o.m}}-\dfrac{\sqrt{x}+${o.rr}}{\sqrt{x}-${o.n}}\right):\left(${o.k}-\dfrac{${lin(o.s,o.t,sx)}}{\sqrt{x}+${o.m}}\right)$ với $x\ge 0,\ x\ne ${o.n*o.n}$. Rút gọn $A$, sau đó tính giá trị của $A$ với $x=\dfrac{${X.num}}{${X.den}}$.`};
  CORE.rgSteps=o=>{const X=CORE.rgX(o),sx=R`\sqrt{x}`,den1='x'+tm(o.m-o.n,sx)+tm(-o.m*o.n,''),ex='x'+tm(o.e-o.n,sx)+tm(-o.n*o.e,''),v=frac(o.g+o.e,o.g+o.f);
    const a2=rt(o.al,2),b6=rt(o.be,6);
    return[
    [R`Với $x\ge 0,\ x\ne ${o.n*o.n}$ ta có $${den1}=(\sqrt{x}+${o.m})(\sqrt{x}-${o.n})$.`,R`Công thức dùng: phân tích tam thức theo $\sqrt{x}$.\nDùng thế nào: tìm hai số có tích $${-o.m*o.n}$ và tổng $${o.m-o.n}$.\nLàm chi tiết:\n• hai số đó là $${o.m}$ và $${-o.n}$`],
    [R`Quy đồng ngoặc thứ nhất, tử số bằng $${lin(o.p,o.q,sx)}+(2\sqrt{x}+1)(\sqrt{x}-${o.n})-(\sqrt{x}+${o.rr})(\sqrt{x}+${o.m})=${ex}=(\sqrt{x}-${o.n})(\sqrt{x}+${o.e})$, nên ngoặc thứ nhất bằng $\dfrac{\sqrt{x}+${o.e}}{\sqrt{x}+${o.m}}$.`,R`Công thức dùng: quy đồng mẫu chung $(\sqrt{x}+${o.m})(\sqrt{x}-${o.n})$, khai triển rồi thu gọn.\nDùng thế nào: $(2\sqrt{x}+1)(\sqrt{x}-${o.n})=2x${tm(1-2*o.n,sx)}${tm(-o.n,'')}$; $(\sqrt{x}+${o.rr})(\sqrt{x}+${o.m})=x+${o.rr+o.m}\sqrt{x}+${o.rr*o.m}$.\nLàm chi tiết:\n• rút gọn nhân tử chung $\sqrt{x}-${o.n}$`],
    [R`$${o.k}-\dfrac{${lin(o.s,o.t,sx)}}{\sqrt{x}+${o.m}}=\dfrac{${o.k}\sqrt{x}+${o.k*o.m}-${o.s===1?'':o.s}\sqrt{x}-${o.t}}{\sqrt{x}+${o.m}}=\dfrac{\sqrt{x}+${o.f}}{\sqrt{x}+${o.m}}$.`,R`Công thức dùng: quy đồng $${o.k}=\dfrac{${o.k}(\sqrt{x}+${o.m})}{\sqrt{x}+${o.m}}$.\nDùng thế nào: trừ tử số.\nLàm chi tiết:\n• $${o.k*o.m}-${o.t}=${o.f}$`],
    [R`Do đó $A=\dfrac{\sqrt{x}+${o.e}}{\sqrt{x}+${o.m}}:\dfrac{\sqrt{x}+${o.f}}{\sqrt{x}+${o.m}}=\dfrac{\sqrt{x}+${o.e}}{\sqrt{x}+${o.f}}$.`,R`Công thức dùng: chia hai phân thức là nhân với phân thức nghịch đảo.\nDùng thế nào: rút gọn $\sqrt{x}+${o.m}$.\nLàm chi tiết:\n• $A=\dfrac{\sqrt{x}+${o.e}}{\sqrt{x}+${o.f}}$`],
    [R`$\sqrt{${X.P}+${X.Q}\sqrt{3}}=\sqrt{\left(${a2}+${b6}\right)^2}=${a2}+${b6}$, nên $x=\dfrac{${o.c===1?'':o.c}\left(${a2}+${b6}\right)}{${X.den}}=${o.c}$ (thỏa mãn điều kiện).`,R`Công thức dùng: $\left(${a2}+${b6}\right)^2=${2*o.al*o.al}+${X.Q}\sqrt{3}+${6*o.be*o.be}$.\nDùng thế nào: ${(o.al-o.be)%2===0?R`$2\sqrt{u}=\sqrt{4u}$ nên tử số là $${o.c===1?'':o.c}\sqrt{${X.P}+${X.Q}\sqrt{3}}$`:'nhận ra bình phương của một tổng'}.\nLàm chi tiết:\n• $\sqrt{a^2}=a$ với $a\ge 0$`],
    [R`Với $x=${o.c}$ thì $\sqrt{x}=${o.g}$, $A=\dfrac{${o.g}+${o.e}}{${o.g}+${o.f}}=${v}$.`,R`Công thức dùng: thay $\sqrt{x}=${o.g}$ vào biểu thức rút gọn.\nDùng thế nào: tính tử, mẫu rồi rút gọn.\nLàm chi tiết:\n• $\dfrac{${o.g+o.e}}{${o.g+o.f}}=${v}$`]]};
  CORE.rgDa=o=>R`$A=\dfrac{\sqrt{x}+${o.e}}{\sqrt{x}+${o.f}}$; $A=${frac(o.g+o.e,o.g+o.f)}$`;
  /* 1.2: phương trình vô tỉ – tổng bình phương */
  CORE.vt=(r)=>{let a,x0;do{a=ri(r,2,5);x0=ri(r,1,5)}while(a===2&&x0===2);const b=a*x0-1;return{a,x0,b,A2:a+1,B:b-1+2*x0,C:x0*x0}};
  CORE.vtDe=o=>R`Giải phương trình $${o.A2}x^2-${o.B}x+${o.C}=2x\sqrt{${o.a}x-${o.b}}$.`;
  CORE.vtSteps=o=>[
    [R`Điều kiện: $${o.a}x-${o.b}\ge 0$, tức là $x\ge ${frac(o.b,o.a)}$.`,R`Công thức dùng: $\sqrt{A}$ xác định khi $A\ge 0$.\nDùng thế nào: giải bất phương trình bậc nhất.\nLàm chi tiết:\n• $x\ge ${frac(o.b,o.a)}$`],
    [R`Tách $${o.A2}x^2-${o.B}x+${o.C}=\left[x(${o.a}x-${o.b})+x\right]+\left(x^2-${2*o.x0}x+${o.C}\right)$, phương trình trở thành $x\left(\sqrt{${o.a}x-${o.b}}-1\right)^2+(x-${o.x0})^2=0$.`,R`Công thức dùng: $(u-1)^2=u^2-2u+1$ với $u=\sqrt{${o.a}x-${o.b}}$.\nDùng thế nào: $x\left[(${o.a}x-${o.b})-2\sqrt{${o.a}x-${o.b}}+1\right]=x(${o.a}x-${o.b})-2x\sqrt{${o.a}x-${o.b}}+x$.\nLàm chi tiết:\n• kiểm tra: $x(${o.a}x-${o.b})+x+x^2-${2*o.x0}x+${o.C}=${o.A2}x^2-${o.B}x+${o.C}$`],
    [R`Vì $x\ge ${frac(o.b,o.a)}>0$ nên hai số hạng đều không âm; tổng bằng $0$ nên $\sqrt{${o.a}x-${o.b}}=1$ và $x-${o.x0}=0$.`,R`Công thức dùng: $A\ge 0$, $B\ge 0$ và $A+B=0$ thì $A=B=0$.\nDùng thế nào: $x>0$ và bình phương luôn không âm.\nLàm chi tiết:\n• $x=${o.x0}$`],
    [R`Thử lại: $\sqrt{${o.a}\cdot ${o.x0}-${o.b}}=1$ (đúng), $x=${o.x0}$ thỏa mãn điều kiện.`,R`Công thức dùng: thay nghiệm vào điều kiện.\nDùng thế nào: $${o.a*o.x0}-${o.b}=1$.\nLàm chi tiết:\n• $x=${o.x0}\ge ${frac(o.b,o.a)}$`]];
  /* 3.2: hệ phương trình */
  const PQ=[[-1,3],[1,5],[3,5],[2,4],[-2,4],[-1,5],[-3,5],[1,7],[2,6],[-1,7]];
  CORE.he=(r)=>{const [p,q]=pick(r,PQ);const mu=(p+q)/2;const yv=v=>[-1,v*v*v-2*v];const S=[[1,1,1],[-1,-1,1]];
    for(const v of [p,q]){if(v===1||v===-1)continue;const [a,b]=yv(v);S.push([v,a,b])}
    return{p,q,mu,S}};
  CORE.heDe=o=>{const {p,q,mu}=o;return R`Giải hệ phương trình $\begin{cases} x^3y-xy+1=\sqrt[3]{2xy^3-y^2}\\ x^3${tm(mu,'x^3y')}-x^2y=${tm(p+q,'x^2',true)}${tm(-p*q,'x')}${tm(p*q,'y')}${tm(-mu,'')}\end{cases}$.`};
  CORE.heNg=o=>o.S.map(s=>R`(${s[0]};${frac(s[1],s[2])})`);
  CORE.heSteps=o=>{const {p,q,mu}=o;const ng=CORE.heNg(o);const cs=[p,q].map(v=>v===1?R`Với $x=1$: $y=2y-1$, nên $y=1$.`:v===-1?R`Với $x=-1$: $-y=-2y-1$, nên $y=-1$.`:R`Với $x=${v}$: $${v*v*v}y=${2*v}y-1$, nên $y=${frac(-1,v*v*v-2*v)}$.`).join(' ');
    return[
    [R`Đặt $a=x^3y-xy+1$, $b=xy$. Phương trình thứ nhất cho $a^3=2xy^3-y^2$; lại có $a-b=x^3y-2xy+1$ nên $y^2(a-b)=b^3-a^3$, suy ra $(a-b)\left(a^2+ab+b^2+y^2\right)=0$.`,R`Công thức dùng: $b^3-a^3=-(a-b)(a^2+ab+b^2)$.\nDùng thế nào: $y^2(a-b)=x^3y^3-2xy^3+y^2=b^3-(2xy^3-y^2)$.\nLàm chi tiết:\n• chuyển vế, đặt nhân tử chung $a-b$`],
    [R`Nếu $y=0$ thì phương trình thứ nhất thành $1=0$, vô lí; do đó $a^2+ab+b^2+y^2=\left(a+\dfrac{b}{2}\right)^2+\dfrac{3b^2}{4}+y^2>0$, nên $a=b$, tức là $x^3y=2xy-1$ $(3)$.`,R`Công thức dùng: tổng các bình phương, có một số dương thì dương.\nDùng thế nào: $y^2>0$.\nLàm chi tiết:\n• $x^3y-xy+1=xy$`],
    [R`Thế $(3)$ vào phương trình thứ hai: $x^3${tm(mu,'(2xy-1)')}-x^2y=${tm(p+q,'x^2',true)}${tm(-p*q,'x')}${tm(p*q,'y')}${tm(-mu,'')}$, hay $x\left(x^2${tm(-(p+q),'x')}${tm(p*q,'')}\right)-y\left(x^2${tm(-(p+q),'x')}${tm(p*q,'')}\right)=0$, tức là $(x${tm(-p,'')})(x${tm(-q,'')})(x-y)=0$.`,R`Công thức dùng: nhóm hạng tử, đặt nhân tử chung.\nDùng thế nào: $${2*mu}xy=${p+q}xy$ và $${-mu}$ ở hai vế triệt tiêu.\nLàm chi tiết:\n• $x^2${tm(-(p+q),'x')}${tm(p*q,'')}=(x${tm(-p,'')})(x${tm(-q,'')})$`],
    [cs+R` Với $y=x$: $x^4=2x^2-1$, hay $\left(x^2-1\right)^2=0$, nên $x=\pm 1$. Thử lại đều thỏa mãn.`,R`Công thức dùng: thay từng trường hợp vào $(3)$.\nDùng thế nào: $(3)$ là phương trình bậc nhất ẩn $y$ khi biết $x$.\nLàm chi tiết:\n• các nghiệm: ${ng.map(s=>'$'+s+'$').join(', ')}`]]};
  /* 4.1: hai tàu */
  const TRI=[[8,3,7],[8,5,7],[15,7,13],[15,8,13],[21,5,19],[21,16,19],[35,11,31],[35,24,31],[40,7,37],[40,33,37],[48,13,43],[48,35,43]];
  CORE.tau=(r)=>{let A,B,C,f,t,v1,v2,k=0;do{[A,B,C]=pick(r,TRI);f=pick(r,[2,4,6]);t=pick(r,[2,3,4,5]);v1=A*f/t;v2=B*f/t;k++}while(!Number.isInteger(v1)||!Number.isInteger(v2)||(A===8&&B===5&&f===6&&t===3)||v1>60||v2>60);
    const d1=A*f,d2=B*f;return{d1,d2,d:C*f,t,v1,v2}};
  const dc=x=>Number.isInteger(x)?String(x):String(x).replace('.','{,}');
  CORE.tauDe=o=>R`Từ vị trí $A$, hai chiếc tàu biển $B$ và $C$ xuất phát cùng thời điểm, đi thẳng theo hai hướng tạo với nhau một góc $60^\circ$. Tàu $B$ chạy với tốc độ $${o.v1}$ hải lý một giờ. Tàu $C$ chạy với tốc độ $${o.v2}$ hải lý một giờ. Sau đúng $${o.t}$ giờ, hai tàu cách nhau bao nhiêu hải lý? (biết tốc độ dòng chảy không đáng kể).`;
  CORE.tauSteps=o=>{const h=o.d2/2,kb=o.d1-h,ck2=3*o.d2*o.d2/4;return[
    [R`Sau $${o.t}$ giờ: $AB=${o.v1}\cdot ${o.t}=${o.d1}$ (hải lý), $AC=${o.v2}\cdot ${o.t}=${o.d2}$ (hải lý), $\widehat{BAC}=60^\circ$.`,R`Công thức dùng: quãng đường $=$ vận tốc $\times$ thời gian.\nDùng thế nào: nhân tốc độ với $${o.t}$.\nLàm chi tiết:\n• $${o.d1}$ và $${o.d2}$`],
    [R`Kẻ $CK\perp AB$: $AK=AC\cdot\cos 60^\circ=${dc(h)}$, $CK=AC\cdot\sin 60^\circ=${dc(h)}\sqrt{3}$ (hải lý).`,R`Công thức dùng: tam giác $ACK$ vuông tại $K$: cạnh kề $=$ cạnh huyền $\times\cos$, cạnh đối $=$ cạnh huyền $\times\sin$.\nDùng thế nào: $\cos 60^\circ=\dfrac12$, $\sin 60^\circ=\dfrac{\sqrt3}{2}$.\nLàm chi tiết:\n• $CK^2=${dc(ck2)}$`],
    [R`$K$ nằm giữa $A$ và $B$ nên $KB=${o.d1}-${dc(h)}=${dc(kb)}$; $BC=\sqrt{CK^2+KB^2}=\sqrt{${dc(ck2)}+${dc(kb*kb)}}=${o.d}$ (hải lý).`,R`Công thức dùng: định lí Pythagore trong tam giác $BCK$ vuông tại $K$.\nDùng thế nào: $AK<AB$.\nLàm chi tiết:\n• $${dc(ck2)}+${dc(kb*kb)}=${o.d*o.d}$`]]};
  /* 4.2b: AH = BC = a, max S_ADE */
  CORE.ade=(r)=>{const a=pick(r,[5,10,15,20,25,30]);return{a,S:8*a*a/25}};
  CORE.adeDe=o=>R`Cho $\Delta ABC$ nhọn có đường cao $AH$ ($H\in BC$). Gọi $D$, $E$ lần lượt là hình chiếu vuông góc của $H$ trên các cạnh $AB$ và $AC$. Giả sử $AH=BC=${o.a}$ cm. Tìm giá trị lớn nhất của diện tích tam giác $ADE$.`;
  CORE.adeSteps=o=>{const a=o.a;return[
    [R`$\Delta ADH\backsim\Delta AHB$ nên $AD\cdot AB=AH^2=${a*a}$; tương tự $AE\cdot AC=${a*a}$, nên $\Delta ADE\backsim\Delta ACB$ với tỉ số $k=\dfrac{${a*a}}{AB\cdot AC}$.`,R`Công thức dùng: hệ thức $AH^2=AD\cdot AB$ trong tam giác vuông $AHB$ có đường cao $HD$.\nDùng thế nào: $\dfrac{AD}{AC}=\dfrac{AE}{AB}$, góc $A$ chung (c.g.c).\nLàm chi tiết:\n• $k=\dfrac{AD}{AC}$`],
    [R`$S_{ABC}=\dfrac12\cdot ${a}\cdot ${a}=${dc(a*a/2)}$ nên $S_{ADE}=k^2\cdot S_{ABC}=\dfrac{${a**6}}{2AB^2\cdot AC^2}$.`,R`Công thức dùng: tỉ số diện tích bằng bình phương tỉ số đồng dạng.\nDùng thế nào: $k^2=\dfrac{${a**4}}{AB^2\cdot AC^2}$.\nLàm chi tiết:\n• nhân với $\dfrac{${a*a}}{2}$`],
    [R`Đặt $t=BH\cdot CH\le\dfrac{(BH+CH)^2}{4}=${dc(a*a/4)}$: $AB^2\cdot AC^2=(${a*a}+BH^2)(${a*a}+CH^2)=${a**4}+(${a*a}-t)^2\ge ${a**4}+${dc((3*a*a/4)**2)}=${dc(25*a**4/16)}$.`,R`Công thức dùng: $BH^2+CH^2=(BH+CH)^2-2t=${a*a}-2t$.\nDùng thế nào: $${a*a}-t\ge ${dc(3*a*a/4)}>0$.\nLàm chi tiết:\n• $(${dc(3*a*a/4)})^2=${dc((3*a*a/4)**2)}$`],
    [R`$S_{ADE}\le\dfrac{${a**6}}{2\cdot ${dc(25*a**4/16)}}=${dc(o.S)}$ (cm²), dấu "=" khi $BH=CH$, tức là $\Delta ABC$ cân tại $A$.`,R`Công thức dùng: mẫu nhỏ nhất thì phân số lớn nhất.\nDùng thế nào: $\dfrac{8a^2}{25}$ với $a=${a}$.\nLàm chi tiết:\n• $\dfrac{8\cdot ${a*a}}{25}=${dc(o.S)}$`]]};
  /* 6.1: GTNN – kĩ thuật tiếp tuyến */
  CORE.bdt=(r)=>{let t,x0,y0,z0;do{t=pick(r,[2,3,4]);x0=ri(r,0,t-1);y0=ri(r,0,t-1);z0=ri(r,1,2*t-1)}while(t===3&&x0===2&&y0===1&&z0===3);
    const u=t-x0,v=t-y0,w=2*t-z0,s=x0+y0+z0,S0=x0*x0+y0*y0+z0*z0,C=2*s-S0;return{t,x0,y0,z0,u,v,w,s,S0,C}};
  CORE.bdtDe=o=>{const rhs=(tm(2*(o.x0-1),'x',true)+tm(2*(o.y0-1),'y',o.x0===1)+tm(2*(o.z0-1),'z',o.x0===1&&o.y0===1)+tm(o.C,'',o.x0===1&&o.y0===1&&o.z0===1))||'0';
    return R`Cho các số thực không âm $x$, $y$, $z$ thỏa mãn $x^2+y^2+z^2\le ${rhs}$. Tìm giá trị nhỏ nhất của biểu thức $P=\dfrac{1}{(x+${o.u})^3}+\dfrac{1}{(y+${o.v})^3}+\dfrac{16}{(z+${o.w})^3}$.`};
  CORE.bdtSteps=o=>{const t=o.t,m=frac(4,t**3),n=frac(3,t**4);return[
    [R`$(x-${o.x0})^2+(y-${o.y0})^2+(z-${o.z0})^2\ge 0$ cho $x^2+y^2+z^2\ge ${tm(2*o.x0,'x',true)}${tm(2*o.y0,'y',o.x0===0)}${tm(2*o.z0,'z',false)}-${o.S0}$; kết hợp giả thiết suy ra $x+y+z\le ${o.s}$.`,R`Công thức dùng: bình phương không âm, điểm rơi $(${o.x0};${o.y0};${o.z0})$.\nDùng thế nào: so sánh với vế phải của giả thiết.\nLàm chi tiết:\n• hai vế còn lại $2(x+y+z)\le ${2*o.s}$`],
    [R`Đặt $a=x+${o.u}$, $b=y+${o.v}$, $c=\dfrac{z+${o.w}}{2}$: $a+b+2c\le ${o.s+o.u+o.v+o.w}$ và $P=\dfrac1{a^3}+\dfrac1{b^3}+\dfrac2{c^3}$.`,R`Công thức dùng: $\dfrac{16}{(z+${o.w})^3}=\dfrac{16}{8c^3}=\dfrac{2}{c^3}$.\nDùng thế nào: tại điểm rơi $a=b=c=${t}$.\nLàm chi tiết:\n• $${o.s}+${o.u}+${o.v}+${o.w}=${4*t}$`],
    [R`Với $k>0$: $\dfrac1{k^3}-${m}+${n}k=\dfrac{(k-${t})^2\left(3k^2+${2*t}k+${t*t}\right)}{${t**4}k^3}\ge 0$, nên $P\ge 4\cdot ${m}-${n}(a+b+2c)\ge ${frac(16,t**3)}-${frac(12,t**3)}=${frac(4,t**3)}$.`,R`Công thức dùng: đánh giá tiếp tuyến $\dfrac1{k^3}\ge ${m}-${n}k$.\nDùng thế nào: áp dụng cho $a$, $b$ và hai lần cho $c$.\nLàm chi tiết:\n• $${n}\cdot ${4*t}=${frac(12,t**3)}$`],
    [R`Dấu "=" khi $a=b=c=${t}$, tức $x=${o.x0}$, $y=${o.y0}$, $z=${o.z0}$ (thỏa mãn giả thiết).`,R`Công thức dùng: kiểm tra điểm rơi.\nDùng thế nào: thay vào giả thiết, xảy ra dấu bằng.\nLàm chi tiết:\n• $\min P=${frac(4,t**3)}$`]]};

  const MAU={};
  const SRC='Đề chọn HSG tỉnh Toán THCS Sở GD&ĐT Hưng Yên 2026-2027';
  MAU.HY1=r=>{const o=CORE.rg(r);const v=frac(o.g+o.e,o.g+o.f);const d=ba(v,[frac(o.g+o.e,o.g+o.m),frac(o.g+o.f,o.g+o.e),frac(1+o.e+o.g,1+o.f+o.g)],[frac(o.e,o.f),frac(o.g+o.e+1,o.g+o.f),frac(o.g+o.e,o.g+o.f+1)]);
    return{t:'mc',md:'VD',q:CORE.rgDe(o)+' Giá trị của $A$ là',a:'$'+v+'$',d:d.map(x=>'$'+x+'$'),gy:'Phân tích mẫu thành nhân tử, quy đồng; nhận ra căn lồng là bình phương của một tổng.',
      lg:lg2('Rút gọn trước, tính $x$ sau.',CORE.rgSteps(o),R`$A=${v}$.`)}};
  MAU.HY2=r=>{const o=CORE.vt(r);return{t:'num',md:'VD',q:CORE.vtDe(o)+'\n✍ Điền nghiệm của phương trình.',a:String(o.x0),gy:'Tách vế trái thành $x(\\dots)^2+(\\dots)^2$.',
    lg:lg2('Đưa về tổng hai số không âm bằng $0$.',CORE.vtSteps(o),R`Phương trình có nghiệm $x=${o.x0}$.`)}};
  MAU.HY3=r=>{let n1,s1,n2,s2,d,fav,tot;do{n1=ri(r,3,5);s1=ri(r,0,3);n2=ri(r,3,4);s2=ri(r,4,7);d=pick(r,[3,4,5]);tot=n1*n2;fav=0;for(let i=0;i<n1;i++)for(let j=0;j<n2;j++)if((s1+i+s2+j)%d===0)fav++}while(fav===0||(n1===4&&s1===0&&n2===3&&s2===4&&d===3));
    const L1=[...Array(n1)].map((_,i)=>s1+i).join(';'),L2=[...Array(n2)].map((_,i)=>s2+i).join(';'),v=frac(fav,tot);const d3=ba(v,[frac(fav+1,tot),frac(fav,tot+n1),frac(1,d)],[frac(fav-1,tot),frac(fav,n1+n2),frac(2,d)]);
    return{t:'mc',md:'TH',q:R`Bạn Bình có một hộp chứa $${n1}$ tấm thẻ ghi các số $${L1}$; bạn An có một hộp chứa $${n2}$ tấm thẻ ghi các số $${L2}$. Mỗi bạn rút ngẫu nhiên một thẻ trong hộp của mình. Xác suất để tổng hai số ghi trên thẻ chia hết cho $${d}$ là`,a:'$'+v+'$',d:d3.map(x=>'$'+x+'$'),gy:'Mỗi kết quả là một cặp (thẻ của Bình; thẻ của An).',
      lg:lg2('Liệt kê theo cặp, đếm kết quả thuận lợi.',[[R`Có $${n1}\cdot ${n2}=${tot}$ kết quả đồng khả năng.`,R`Công thức dùng: quy tắc nhân.\nDùng thế nào: Bình có $${n1}$ cách, An có $${n2}$ cách.\nLàm chi tiết:\n• $${tot}$ cặp`],[R`Có $${fav}$ cặp có tổng chia hết cho $${d}$, nên $P=\dfrac{${fav}}{${tot}}=${v}$.`,R`Công thức dùng: $P=\dfrac{\text{số kết quả thuận lợi}}{\text{số kết quả có thể}}$.\nDùng thế nào: với mỗi thẻ của Bình, đếm thẻ của An làm tổng chia hết cho $${d}$.\nLàm chi tiết:\n• tổng các số đếm được là $${fav}$`]],R`$P=${v}$.`)}};
  MAU.HY6=r=>{const o=CORE.he(r);const sx=o.S.reduce((a,s)=>a+s[0],0);return{t:'num',md:'VDC',q:CORE.heDe(o)+'\n✍ Điền tổng các giá trị $x$ của tất cả các nghiệm $(x;y)$.',a:String(sx),gy:'Đặt $a=x^3y-xy+1$, $b=xy$ rồi dùng hằng đẳng thức $a^3-b^3$.',
    lg:lg2('Biến đổi phương trình thứ nhất về $a=b$.',CORE.heSteps(o),R`Hệ có các nghiệm ${CORE.heNg(o).map(s=>'$'+s+'$').join(', ')}; tổng các giá trị $x$ bằng $${sx}$.`)}};
  MAU.HY7=r=>{const o=CORE.tau(r);return{t:'num',md:'VD',q:CORE.tauDe(o)+'\n✍ Điền số hải lý.',a:String(o.d),gy:'Kẻ đường cao $CK$ để có hai tam giác vuông.',
    lg:lg2('Kẻ đường cao tạo tam giác vuông có góc $60^\\circ$.',CORE.tauSteps(o),R`Hai tàu cách nhau $${o.d}$ hải lý.`),fig:figTau(o.d1,o.d2,false)}};
  const TB=[[2,1],[3,1],[4,1],[5,1],[3,2],[4,3],[5,3],[5,4],[6,5],[7,4]];
  MAU.HY8=r=>{const [u,w]=pick(r,TB);const tc=frac(u,u-w),v=tc;const d=ba(v,[frac(u-w,u),frac(u,w),frac(u+w,w)],[frac(2*u,u-w),frac(u,u+w),frac(u-w,w)]);
    return{t:'mc',md:'VD',q:R`Cho $\Delta ABC$ nhọn có đường cao $AH$ và $AH=BC$. Biết $\tan B=${frac(u,w)}$. Giá trị của $\tan C$ là`,a:'$'+v+'$',d:d.map(x=>'$'+x+'$'),gy:'Chứng minh $\\tan B+\\tan C=\\tan B\\cdot\\tan C$.',
      lg:lg2('Dùng $\\tan B=\\dfrac{AH}{BH}$, $\\tan C=\\dfrac{AH}{CH}$ và $BH+CH=BC=AH$.',[
        [R`$\tan B+\tan C=\dfrac{AH(BH+CH)}{BH\cdot CH}=\dfrac{AH^2}{BH\cdot CH}=\tan B\cdot\tan C$.`,R`Công thức dùng: tỉ số lượng giác trong tam giác vuông $ABH$, $ACH$.\nDùng thế nào: $BH+CH=BC=AH$.\nLàm chi tiết:\n• quy đồng hai phân số`],
        [R`Với $\tan B=${frac(u,w)}$: $\tan C=\dfrac{\tan B}{\tan B-1}=${tc}$.`,R`Công thức dùng: từ $\tan B+\tan C=\tan B\cdot\tan C$ suy ra $\tan C(\tan B-1)=\tan B$.\nDùng thế nào: chia cho $\tan B-1\ne 0$.\nLàm chi tiết:\n• $\dfrac{${frac(u,w)}}{${frac(u-w,w)}}=${tc}$`]],R`$\tan C=${tc}$.`),fig:figADE()}};
  MAU.HY9=r=>{const o=CORE.ade(r);return{t:'num',md:'VDC',q:CORE.adeDe(o)+' (đơn vị cm²)\n✍ Điền giá trị lớn nhất.',a:String(o.S),gy:'$S_{ADE}=\\dfrac{a^6}{2AB^2\\cdot AC^2}$, đánh giá $AB^2\\cdot AC^2$ theo $BH\\cdot CH$.',
    lg:lg2('Tính $S_{ADE}$ qua tỉ số đồng dạng rồi dùng $BH\\cdot CH\\le\\dfrac{BC^2}{4}$.',CORE.adeSteps(o),R`Giá trị lớn nhất là $${o.S}$ cm².`),fig:figADE()}};
  const K5=[[R`$BM\cdot CH=CN\cdot BH$.`,true,R`$\Delta BMH\backsim\Delta CNH$ (g.g) vì $\widehat{MBH}=\widehat{NCH}$ (cùng phụ góc $A$) và $\widehat{BHM}=\widehat{CHN}$ (phân giác góc ngoài, đối đỉnh).`],
    [R`$\Delta AMN$ cân tại $A$.`,true,R`$\widehat{BMH}=\widehat{CNH}$ nên hai góc kề bù với chúng là $\widehat{AMN}=\widehat{ANM}$.`],
    [R`$PM\perp AB$ và $PN\perp AC$.`,true,R`$AP$ là phân giác đồng thời trung trực của $MN$ nên là đường kính; góc nội tiếp chắn nửa đường tròn bằng $90^\circ$.`],
    [R`$PM\parallel BH$.`,false,R`$PM\perp AB$ và $CH\perp AB$ nên $PM\parallel CH$, không song song với $BH$.`],
    [R`Ba điểm $H$, $P$, $F$ thẳng hàng ($F$ là trung điểm $BC$).`,true,R`Gọi $Q=PM\cap BH$, $R=PN\cap CH$: $HQPR$ là hình bình hành và $QR\parallel BC$ nên $HP$ và trung tuyến $HF$ cùng đi qua trung điểm của $QR$.`],
    [R`$\Delta BMH\backsim\Delta CHN$.`,false,R`Thứ tự đúng là $\Delta BMH\backsim\Delta CNH$ ($M$ ứng với $N$, $H$ ứng với $H$).`]];
  MAU.HY10=r=>{const k=pick(r,K5);return{t:'tf',md:'VD',q:R`Cho $\Delta ABC$ nhọn, trực tâm $H$. Đường phân giác góc ngoài tại đỉnh $H$ của $\Delta BHC$ cắt các cạnh $AB$, $AC$ lần lượt tại $M$ và $N$. Đường phân giác của $\widehat{BAC}$ cắt đường tròn qua $A$, $M$, $N$ ở $P$ (khác $A$); $F$ là trung điểm $BC$.`+'\nKhẳng định: '+k[0],a:k[1],gy:'Tìm cặp tam giác đồng dạng $BMH$ và $CNH$.',
    lg:lg2('Dùng góc cùng phụ, phân giác góc ngoài, góc nội tiếp chắn nửa đường tròn.',[[k[2],R`Công thức dùng: tam giác đồng dạng (g.g), góc nội tiếp chắn nửa đường tròn, định lí Thales đảo.\nDùng thế nào: $BH\perp AC$, $CH\perp AB$.\nLàm chi tiết:\n• xét đúng cặp đỉnh tương ứng`]],'Khẳng định trên '+(k[1]?'ĐÚNG':'SAI')+'.')}};
  MAU.HY11=r=>{const o=CORE.bdt(r);const v=frac(4,o.t**3);const d=ba(v,[frac(16,o.t**3),frac(4,o.t**4),frac(3,o.t**3)],[frac(1,o.t**3),frac(4,(o.t+1)**3),frac(2,o.t**3)]);
    return{t:'mc',md:'VDC',q:CORE.bdtDe(o)+' Giá trị nhỏ nhất của $P$ là',a:'$'+v+'$',d:d.map(x=>'$'+x+'$'),gy:'Tìm điểm rơi rồi dùng đánh giá tiếp tuyến $\\dfrac1{k^3}\\ge\\alpha-\\beta k$.',
      lg:lg2('Đưa điều kiện về $x+y+z\\le$ hằng số, rồi đánh giá từng phân thức.',CORE.bdtSteps(o),R`$\min P=${v}$.`)}};

  const CH="Chương XI. Chuyên đề: Luyện thi học sinh giỏi";
  const DS=[
    {id:'HY1',c:2,lv:7,tag:'9|'+CH+'|Bài 101. Chuyên đề 1. Biểu thức chứa căn|9.101.3 Tính giá trị biểu thức tại x đặc biệt|VD|cảnh giới 8|'+SRC},
    {id:'HY2',c:2,lv:7,tag:'9|'+CH+'|Bài 102. Chuyên đề 2. Phương trình và hệ phương trình|9.102.1 Phương trình vô tỉ|VD|cảnh giới 8|'+SRC},
    {id:'HY3',c:7,lv:4,tag:'9|Chương VIII. Xác suất của biến cố trong một số mô hình xác suất đơn giản|Bài 26. Xác suất của biến cố liên quan tới phép thử|9.26.1 Tính xác suất bằng định nghĩa cổ điển|TH|cảnh giới 5|'+SRC},
    {id:'HY6',c:0,lv:9,tag:'9|'+CH+'|Bài 102. Chuyên đề 2. Phương trình và hệ phương trình|9.102.4 Hệ phương trình không mẫu mực|VDC|cảnh giới 10|'+SRC},
    {id:'HY7',c:3,lv:7,tag:'9|Chương IV. Hệ thức lượng trong tam giác vuông|Bài 12. Một số hệ thức giữa cạnh, góc trong tam giác vuông và ứng dụng|9.12.21 Bài toán thực tế (chiều cao, khoảng cách, góc nâng)|VD|cảnh giới 8|'+SRC},
    {id:'HY8',c:3,lv:7,tag:'9|Chương IV. Hệ thức lượng trong tam giác vuông|Bài 11. Tỉ số lượng giác của góc nhọn|9.11.9 Chứng minh hệ thức|VD|cảnh giới 8|'+SRC},
    {id:'HY9',c:3,lv:9,tag:'9|'+CH+'|Bài 106. Chuyên đề 6. Hình học phẳng|9.106.4 Cực trị hình học|VDC|cảnh giới 10|'+SRC},
    {id:'HY10',c:8,lv:7,tag:'9|'+CH+'|Bài 106. Chuyên đề 6. Hình học phẳng|9.106.5 Thẳng hàng, đồng quy|VD|cảnh giới 8|'+SRC},
    {id:'HY11',c:1,lv:9,tag:'9|'+CH+'|Bài 104. Chuyên đề 4. Bất đẳng thức và cực trị|9.104.3 Cực trị có điều kiện|VDC|cảnh giới 10|'+SRC}];
  if(typeof window==='undefined'){if(typeof module!=='undefined')module.exports.HY={MAU,DS,CORE,frac,fs,figTau,figADE};return;}
  const G=window.GAME_DE=window.GAME_DE||{};const CHO=window.VGTT_CHO=window.VGTT_CHO||{};
  DS.forEach(x=>{const g=r=>{const o=MAU[x.id](r);const q={t:o.t,q:o.q,a:o.a,lg:o.lg,gy:o.gy||'',fig:o.fig||'',tag:x.tag};if(o.d)q.d=o.d;return q};g.tag=x.tag;
    if(G["9"]&&G["9"][x.c])G["9"][x.c].lv[x.lv].push(g);else(CHO["9|"+x.c]=CHO["9|"+x.c]||[]).push({lv:x.lv,g});});
})();

/* MG 12/12/2026 09:10 – máy giải API (tài liệu giáo viên gửi): 6 mẫu, mỗi mẫu bốc 1 trong các bản đã kiểm độc lập; NB → cảnh giới 2, TH → 4, VD → 7, VDC → 10 */
(function(){"use strict";
  const lg2=(st,kl,pt)=>(pt?'Phân tích: '+pt+'\n':'')+st.map((s,i)=>'Bước '+(i+1)+': '+s.s+(s.d?' ⟦'+s.d+'⟧':'')).join('\n')+'\nKết luận: '+kl;
  function mk(x,r){const v=x.V[Math.floor(r()*x.V.length)%x.V.length];const b={gy:v.gy||'',fig:v.fig||'',tag:x.tag};
    if(v.t==='mc')return Object.assign(b,{t:'mc',q:v.q,a:v.a,d:v.d.slice(),lg:lg2(v.st,v.kl,v.pt)});
    if(v.t==='ds'){const i=Math.floor(r()*4)%4,k='abcd'[i],ok=v.a[i]==='Đ';
      return Object.assign(b,{t:'tf',q:v.q+'\nKhẳng định: '+v.y[i],a:ok,lg:lg2(v.P[k],'Khẳng định trên '+(ok?'ĐÚNG':'SAI')+'.',v.pt)});}
    return Object.assign(b,{t:'num',q:v.q,a:v.a,lg:lg2(v.st,v.kl,v.pt)});}
  const DS=[{"id": "L9-001075", "c": 10, "lv": 6, "tag": "9|Chương XI. Chuyên đề: Luyện thi học sinh giỏi|Bài 102. Chuyên đề 2. Phương trình và hệ phương trình|9.102.1 Phương trình vô tỉ|VD|cảnh giới 7|tài liệu giáo viên gửi – máy giải API", "V": [{"gy": "Chuyển vế để được bình phương bên trái, so sánh dấu hai vế.", "pt": "", "q": "Giải phương trình $x^2+4=2x\\left(2-\\sqrt{x-2}\\right)$. (Điền nghiệm $x$.)", "fig": "", "t": "num", "a": "2", "st": [{"s": "Điều kiện xác định: $x\\ge 2$.", "d": ""}, {"s": "Biến đổi phương trình: $x^2-4x+4=-2x\\sqrt{x-2}$, tức là $(x-2)^2=-2x\\sqrt{x-2}$.", "d": ""}, {"s": "Với $x\\ge2$ thì $(x-2)^2\\ge0$, còn $-2x\\sqrt{x-2}\\le 0$. Hai vế bằng nhau nên cả hai vế cùng bằng $0$, suy ra $x-2=0$, tức là $x=2$.", "d": ""}, {"s": "Thử lại $x=2$: vế trái $4+4=8$, vế phải $2\\cdot2\\cdot(2-0)=8$, thoả mãn.", "d": ""}], "kl": "Phương trình có nghiệm duy nhất $x=2$."}, {"gy": "Chuyển vế để được bình phương bên trái, so sánh dấu hai vế.", "pt": "", "q": "Giải phương trình $x^2+9=2x\\left(3-\\sqrt{x-3}\\right)$. (Điền nghiệm $x$.)", "fig": "", "t": "num", "a": "3", "st": [{"s": "Điều kiện xác định: $x\\ge 3$.", "d": ""}, {"s": "Biến đổi phương trình: $x^2-6x+9=-2x\\sqrt{x-3}$, tức là $(x-3)^2=-2x\\sqrt{x-3}$.", "d": ""}, {"s": "Với $x\\ge3$ thì $(x-3)^2\\ge0$, còn $-2x\\sqrt{x-3}\\le 0$. Hai vế bằng nhau nên cả hai vế cùng bằng $0$, suy ra $x=3$.", "d": ""}, {"s": "Thử lại $x=3$: vế trái $18$, vế phải $2\\cdot3\\cdot3=18$, thoả mãn.", "d": ""}], "kl": "Phương trình có nghiệm duy nhất $x=3$."}, {"gy": "Chuyển vế để được bình phương bên trái, so sánh dấu hai vế.", "pt": "", "q": "Giải phương trình $x^2+25=2x\\left(5-\\sqrt{x-5}\\right)$. (Điền nghiệm $x$.)", "fig": "", "t": "num", "a": "5", "st": [{"s": "Điều kiện xác định: $x\\ge 5$.", "d": ""}, {"s": "Biến đổi phương trình: $x^2-10x+25=-2x\\sqrt{x-5}$, tức là $(x-5)^2=-2x\\sqrt{x-5}$.", "d": ""}, {"s": "Với $x\\ge5$ thì $(x-5)^2\\ge0$, còn $-2x\\sqrt{x-5}\\le 0$. Hai vế bằng nhau nên cả hai vế cùng bằng $0$, suy ra $x=5$.", "d": ""}, {"s": "Thử lại $x=5$: vế trái $50$, vế phải $2\\cdot5\\cdot5=50$, thoả mãn.", "d": ""}], "kl": "Phương trình có nghiệm duy nhất $x=5$."}, {"gy": "Chuyển vế để được bình phương bên trái, so sánh dấu hai vế.", "pt": "", "q": "Giải phương trình $x^2+36=2x\\left(6-\\sqrt{x-6}\\right)$. (Điền nghiệm $x$.)", "fig": "", "t": "num", "a": "6", "st": [{"s": "Điều kiện xác định: $x\\ge 6$.", "d": ""}, {"s": "Biến đổi phương trình: $x^2-12x+36=-2x\\sqrt{x-6}$, tức là $(x-6)^2=-2x\\sqrt{x-6}$.", "d": ""}, {"s": "Với $x\\ge6$ thì $(x-6)^2\\ge0$, còn $-2x\\sqrt{x-6}\\le 0$. Hai vế bằng nhau nên cả hai vế cùng bằng $0$, suy ra $x=6$.", "d": ""}, {"s": "Thử lại $x=6$: vế trái $72$, vế phải $2\\cdot6\\cdot6=72$, thoả mãn.", "d": ""}], "kl": "Phương trình có nghiệm duy nhất $x=6$."}, {"gy": "Chuyển vế để được bình phương bên trái, so sánh dấu hai vế.", "pt": "", "q": "Giải phương trình $x^2+49=2x\\left(7-\\sqrt{x-7}\\right)$. (Điền nghiệm $x$.)", "fig": "", "t": "num", "a": "7", "st": [{"s": "Điều kiện xác định: $x\\ge 7$.", "d": ""}, {"s": "Biến đổi phương trình: $x^2-14x+49=-2x\\sqrt{x-7}$, tức là $(x-7)^2=-2x\\sqrt{x-7}$.", "d": ""}, {"s": "Với $x\\ge7$ thì $(x-7)^2\\ge0$, còn $-2x\\sqrt{x-7}\\le 0$. Hai vế bằng nhau nên cả hai vế cùng bằng $0$, suy ra $x=7$.", "d": ""}, {"s": "Thử lại $x=7$: vế trái $98$, vế phải $2\\cdot7\\cdot7=98$, thoả mãn.", "d": ""}], "kl": "Phương trình có nghiệm duy nhất $x=7$."}, {"gy": "Chuyển vế để được bình phương bên trái, so sánh dấu hai vế.", "pt": "", "q": "Giải phương trình $x^2+81=2x\\left(9-\\sqrt{x-9}\\right)$. (Điền nghiệm $x$.)", "fig": "", "t": "num", "a": "9", "st": [{"s": "Điều kiện xác định: $x\\ge 9$.", "d": ""}, {"s": "Biến đổi phương trình: $x^2-18x+81=-2x\\sqrt{x-9}$, tức là $(x-9)^2=-2x\\sqrt{x-9}$.", "d": ""}, {"s": "Với $x\\ge9$ thì $(x-9)^2\\ge0$, còn $-2x\\sqrt{x-9}\\le 0$. Hai vế bằng nhau nên cả hai vế cùng bằng $0$, suy ra $x=9$.", "d": ""}, {"s": "Thử lại $x=9$: vế trái $162$, vế phải $2\\cdot9\\cdot9=162$, thoả mãn.", "d": ""}], "kl": "Phương trình có nghiệm duy nhất $x=9$."}]}, {"id": "L9-001076", "c": 10, "lv": 6, "tag": "9|Chương XI. Chuyên đề: Luyện thi học sinh giỏi|Bài 101. Chuyên đề 1. Biểu thức chứa căn|9.101.4 Tính giá trị biểu thức chứa căn có điều kiện ràng buộc|VD|cảnh giới 7|tài liệu giáo viên gửi – máy giải API", "V": [{"gy": "Thay $11=ab+bc+ca$ để phân tích $a^2+11$ thành tích.", "pt": "", "q": "Cho $a,b,c$ là các số thực dương thoả mãn $ab+bc+ca=11$ và $a^2+b^2+c^2=14$. Tính $P=\\sqrt{\\dfrac{(a^2+11)(b^2+11)}{c^2+11}}+\\sqrt{\\dfrac{(b^2+11)(c^2+11)}{a^2+11}}+\\sqrt{\\dfrac{(c^2+11)(a^2+11)}{b^2+11}}$.", "fig": "", "t": "num", "a": "12", "st": [{"s": "Thay $11=ab+bc+ca$: $a^2+11=a^2+ab+bc+ca=(a+b)(a+c)$. Tương tự $b^2+11=(b+a)(b+c)$, $c^2+11=(c+a)(c+b)$.", "d": ""}, {"s": "$\\dfrac{(a^2+11)(b^2+11)}{c^2+11}$ $=\\dfrac{(a+b)^2(a+c)(b+c)}{(c+a)(c+b)}$ $=(a+b)^2$, nên căn thứ nhất bằng $a+b$ (vì $a+b>0$). Tương tự căn thứ hai bằng $b+c$, căn thứ ba bằng $c+a$.", "d": ""}, {"s": "Suy ra $P=2(a+b+c)$. Mà $(a+b+c)^2=a^2+b^2+c^2+2(ab+bc+ca)=14+22=36$ và $a+b+c>0$ nên $a+b+c=6$.", "d": ""}], "kl": "$P=12$."}, {"gy": "Thay $11=ab+bc+ca$ để phân tích $a^2+11$ thành tích.", "pt": "", "q": "Cho $a,b,c$ là các số thực dương thoả mãn $ab+bc+ca=8$ và $a^2+b^2+c^2=9$. Tính $P=\\sqrt{\\dfrac{(a^2+8)(b^2+8)}{c^2+8}}+\\sqrt{\\dfrac{(b^2+8)(c^2+8)}{a^2+8}}+\\sqrt{\\dfrac{(c^2+8)(a^2+8)}{b^2+8}}$.", "fig": "", "t": "num", "a": "10", "st": [{"s": "Thay $8=ab+bc+ca$: $a^2+8=(a+b)(a+c)$, $b^2+8=(b+a)(b+c)$, $c^2+8=(c+a)(c+b)$.", "d": ""}, {"s": "$\\dfrac{(a^2+8)(b^2+8)}{c^2+8}=(a+b)^2$ nên căn thứ nhất bằng $a+b$; tương tự hai căn còn lại bằng $b+c$, $c+a$.", "d": ""}, {"s": "$P=2(a+b+c)$, mà $(a+b+c)^2=9+2\\cdot8=25$ nên $a+b+c=5$.", "d": ""}], "kl": "$P=10$."}, {"gy": "Thay $11=ab+bc+ca$ để phân tích $a^2+11$ thành tích.", "pt": "", "q": "Cho $a,b,c$ là các số thực dương thoả mãn $ab+bc+ca=12$ và $a^2+b^2+c^2=25$. Tính $P=\\sqrt{\\dfrac{(a^2+12)(b^2+12)}{c^2+12}}+\\sqrt{\\dfrac{(b^2+12)(c^2+12)}{a^2+12}}+\\sqrt{\\dfrac{(c^2+12)(a^2+12)}{b^2+12}}$.", "fig": "", "t": "num", "a": "14", "st": [{"s": "Thay $12=ab+bc+ca$: $a^2+12=(a+b)(a+c)$, $b^2+12=(b+a)(b+c)$, $c^2+12=(c+a)(c+b)$.", "d": ""}, {"s": "$\\dfrac{(a^2+12)(b^2+12)}{c^2+12}=(a+b)^2$ nên căn thứ nhất bằng $a+b$; tương tự hai căn còn lại bằng $b+c$, $c+a$.", "d": ""}, {"s": "$P=2(a+b+c)$, mà $(a+b+c)^2=25+2\\cdot12=49$ nên $a+b+c=7$.", "d": ""}], "kl": "$P=14$."}, {"gy": "Thay $11=ab+bc+ca$ để phân tích $a^2+11$ thành tích.", "pt": "", "q": "Cho $a,b,c$ là các số thực dương thoả mãn $ab+bc+ca=7$ và $a^2+b^2+c^2=11$. Tính $P=\\sqrt{\\dfrac{(a^2+7)(b^2+7)}{c^2+7}}+\\sqrt{\\dfrac{(b^2+7)(c^2+7)}{a^2+7}}+\\sqrt{\\dfrac{(c^2+7)(a^2+7)}{b^2+7}}$.", "fig": "", "t": "num", "a": "10", "st": [{"s": "Thay $7=ab+bc+ca$: $a^2+7=(a+b)(a+c)$, $b^2+7=(b+a)(b+c)$, $c^2+7=(c+a)(c+b)$.", "d": ""}, {"s": "$\\dfrac{(a^2+7)(b^2+7)}{c^2+7}=(a+b)^2$ nên căn thứ nhất bằng $a+b$; tương tự hai căn còn lại bằng $b+c$, $c+a$.", "d": ""}, {"s": "$P=2(a+b+c)$, mà $(a+b+c)^2=11+2\\cdot7=25$ nên $a+b+c=5$.", "d": ""}], "kl": "$P=10$."}, {"gy": "Thay $11=ab+bc+ca$ để phân tích $a^2+11$ thành tích.", "pt": "", "q": "Cho $a,b,c$ là các số thực dương thoả mãn $ab+bc+ca=20$ và $a^2+b^2+c^2=24$. Tính $P=\\sqrt{\\dfrac{(a^2+20)(b^2+20)}{c^2+20}}+\\sqrt{\\dfrac{(b^2+20)(c^2+20)}{a^2+20}}+\\sqrt{\\dfrac{(c^2+20)(a^2+20)}{b^2+20}}$.", "fig": "", "t": "num", "a": "16", "st": [{"s": "Thay $20=ab+bc+ca$: $a^2+20=(a+b)(a+c)$, $b^2+20=(b+a)(b+c)$, $c^2+20=(c+a)(c+b)$.", "d": ""}, {"s": "$\\dfrac{(a^2+20)(b^2+20)}{c^2+20}=(a+b)^2$ nên căn thứ nhất bằng $a+b$; tương tự hai căn còn lại bằng $b+c$, $c+a$.", "d": ""}, {"s": "$P=2(a+b+c)$, mà $(a+b+c)^2=24+2\\cdot20=64$ nên $a+b+c=8$.", "d": ""}], "kl": "$P=16$."}, {"gy": "Thay $11=ab+bc+ca$ để phân tích $a^2+11$ thành tích.", "pt": "", "q": "Cho $a,b,c$ là các số thực dương thoả mãn $ab+bc+ca=6$ và $a^2+b^2+c^2=13$. Tính $P=\\sqrt{\\dfrac{(a^2+6)(b^2+6)}{c^2+6}}+\\sqrt{\\dfrac{(b^2+6)(c^2+6)}{a^2+6}}+\\sqrt{\\dfrac{(c^2+6)(a^2+6)}{b^2+6}}$.", "fig": "", "t": "num", "a": "10", "st": [{"s": "Thay $6=ab+bc+ca$: $a^2+6=(a+b)(a+c)$, $b^2+6=(b+a)(b+c)$, $c^2+6=(c+a)(c+b)$.", "d": ""}, {"s": "$\\dfrac{(a^2+6)(b^2+6)}{c^2+6}=(a+b)^2$ nên căn thứ nhất bằng $a+b$; tương tự hai căn còn lại bằng $b+c$, $c+a$.", "d": ""}, {"s": "$P=2(a+b+c)$, mà $(a+b+c)^2=13+2\\cdot6=25$ nên $a+b+c=5$.", "d": ""}], "kl": "$P=10$."}]}, {"id": "L9-001077", "c": 10, "lv": 6, "tag": "9|Chương XI. Chuyên đề: Luyện thi học sinh giỏi|Bài 105. Chuyên đề 5. Số học|9.105.3 Phương trình nghiệm nguyên|VD|cảnh giới 7|tài liệu giáo viên gửi – máy giải API", "V": [{"gy": "Rút $y$ theo $x$ rồi xét ước.", "pt": "", "q": "Tìm $x,y$ là các số nguyên thoả mãn $x^3y-1=2x^2+2x+y$. Phương trình có đúng một nghiệm nguyên $(x;y)$; tính $x-2y$.", "fig": "", "t": "num", "a": "2", "st": [{"s": "Phương trình viết lại thành $y\\left(x^3-1\\right)=2x^2+2x+1$. Với $x=1$: $0=5$, vô lí. Vậy $x\\ne1$ và $y=\\dfrac{2x^2+2x+1}{(x-1)(x^2+x+1)}$.", "d": ""}, {"s": "Vì $y$ nguyên nên $x^2+x+1$ là ước của $2x^2+2x+1=2\\left(x^2+x+1\\right)-1$, suy ra $x^2+x+1$ là ước của $1$.", "d": ""}, {"s": "Mà $x^2+x+1=\\left(x+\\frac12\\right)^2+\\frac34>0$ nên $x^2+x+1=1$, tức là $x(x+1)=0$, suy ra $x=0$ hoặc $x=-1$.", "d": ""}, {"s": "$x=0$ cho $y=\\dfrac{1}{-1}=-1$ (nhận); $x=-1$ cho $y=\\dfrac{1}{-2}$ (loại).", "d": ""}], "kl": "$(x;y)=(0;-1)$, nên $x-2y=2$."}, {"gy": "Rút $y$ theo $x$ rồi xét ước.", "pt": "", "q": "Tìm $x,y$ là các số nguyên thoả mãn $x^3y-3=4x^2+4x+y$. Phương trình có đúng một nghiệm nguyên $(x;y)$; tính $x-2y$.", "fig": "", "t": "num", "a": "6", "st": [{"s": "Phương trình viết lại thành $y\\left(x^3-1\\right)=4x^2+4x+3$. Với $x=1$: $0=11$, vô lí. Vậy $x\\ne1$.", "d": ""}, {"s": "$y=\\dfrac{4\\left(x^2+x+1\\right)-1}{(x-1)(x^2+x+1)}$; vì $y$ nguyên nên $x^2+x+1$ là ước của $1$.", "d": ""}, {"s": "$x^2+x+1>0$ nên $x^2+x+1=1$, suy ra $x=0$ hoặc $x=-1$.", "d": ""}, {"s": "$x=0$ cho $y=-3$ (nhận); $x=-1$ cho $y=\\dfrac{3}{-2}$ không nguyên (loại).", "d": ""}], "kl": "$(x;y)=(0;-3)$, nên $x-2y=6$."}, {"gy": "Rút $y$ theo $x$ rồi xét ước.", "pt": "", "q": "Tìm $x,y$ là các số nguyên thoả mãn $x^3y-5=6x^2+6x+y$. Phương trình có đúng một nghiệm nguyên $(x;y)$; tính $x-2y$.", "fig": "", "t": "num", "a": "10", "st": [{"s": "Phương trình viết lại thành $y\\left(x^3-1\\right)=6x^2+6x+5$. Với $x=1$: $0=17$, vô lí. Vậy $x\\ne1$.", "d": ""}, {"s": "$y=\\dfrac{6\\left(x^2+x+1\\right)-1}{(x-1)(x^2+x+1)}$; vì $y$ nguyên nên $x^2+x+1$ là ước của $1$.", "d": ""}, {"s": "$x^2+x+1>0$ nên $x^2+x+1=1$, suy ra $x=0$ hoặc $x=-1$.", "d": ""}, {"s": "$x=0$ cho $y=-5$ (nhận); $x=-1$ cho $y=\\dfrac{5}{-2}$ không nguyên (loại).", "d": ""}], "kl": "$(x;y)=(0;-5)$, nên $x-2y=10$."}, {"gy": "Rút $y$ theo $x$ rồi xét ước.", "pt": "", "q": "Tìm $x,y$ là các số nguyên thoả mãn $x^3y-7=8x^2+8x+y$. Phương trình có đúng một nghiệm nguyên $(x;y)$; tính $x-2y$.", "fig": "", "t": "num", "a": "14", "st": [{"s": "Phương trình viết lại thành $y\\left(x^3-1\\right)=8x^2+8x+7$. Với $x=1$: $0=23$, vô lí. Vậy $x\\ne1$.", "d": ""}, {"s": "$y=\\dfrac{8\\left(x^2+x+1\\right)-1}{(x-1)(x^2+x+1)}$; vì $y$ nguyên nên $x^2+x+1$ là ước của $1$.", "d": ""}, {"s": "$x^2+x+1>0$ nên $x^2+x+1=1$, suy ra $x=0$ hoặc $x=-1$.", "d": ""}, {"s": "$x=0$ cho $y=-7$ (nhận); $x=-1$ cho $y=\\dfrac{7}{-2}$ không nguyên (loại).", "d": ""}], "kl": "$(x;y)=(0;-7)$, nên $x-2y=14$."}, {"gy": "Rút $y$ theo $x$ rồi xét ước.", "pt": "", "q": "Tìm $x,y$ là các số nguyên thoả mãn $x^3y-9=10x^2+10x+y$. Phương trình có đúng một nghiệm nguyên $(x;y)$; tính $x-2y$.", "fig": "", "t": "num", "a": "18", "st": [{"s": "Phương trình viết lại thành $y\\left(x^3-1\\right)=10x^2+10x+9$. Với $x=1$: $0=29$, vô lí. Vậy $x\\ne1$.", "d": ""}, {"s": "$y=\\dfrac{10\\left(x^2+x+1\\right)-1}{(x-1)(x^2+x+1)}$; vì $y$ nguyên nên $x^2+x+1$ là ước của $1$.", "d": ""}, {"s": "$x^2+x+1>0$ nên $x^2+x+1=1$, suy ra $x=0$ hoặc $x=-1$.", "d": ""}, {"s": "$x=0$ cho $y=-9$ (nhận); $x=-1$ cho $y=\\dfrac{9}{-2}$ không nguyên (loại).", "d": ""}], "kl": "$(x;y)=(0;-9)$, nên $x-2y=18$."}, {"gy": "Rút $y$ theo $x$ rồi xét ước.", "pt": "", "q": "Tìm $x,y$ là các số nguyên thoả mãn $x^3y-11=12x^2+12x+y$. Phương trình có đúng một nghiệm nguyên $(x;y)$; tính $x-2y$.", "fig": "", "t": "num", "a": "22", "st": [{"s": "Phương trình viết lại thành $y\\left(x^3-1\\right)=12x^2+12x+11$. Với $x=1$: $0=35$, vô lí. Vậy $x\\ne1$.", "d": ""}, {"s": "$y=\\dfrac{12\\left(x^2+x+1\\right)-1}{(x-1)(x^2+x+1)}$; vì $y$ nguyên nên $x^2+x+1$ là ước của $1$.", "d": ""}, {"s": "$x^2+x+1>0$ nên $x^2+x+1=1$, suy ra $x=0$ hoặc $x=-1$.", "d": ""}, {"s": "$x=0$ cho $y=-11$ (nhận); $x=-1$ cho $y=\\dfrac{11}{-2}$ không nguyên (loại).", "d": ""}], "kl": "$(x;y)=(0;-11)$, nên $x-2y=22$."}]}, {"id": "L9-001079", "c": 10, "lv": 6, "tag": "9|Chương XI. Chuyên đề: Luyện thi học sinh giỏi|Bài 104. Chuyên đề 4. Bất đẳng thức và cực trị|9.104.3 Cực trị có điều kiện|VD|cảnh giới 7|tài liệu giáo viên gửi – máy giải API", "V": [{"gy": "Đặt $t=x+y$, đưa giả thiết về dạng $f(t)=-y^2\\le0$.", "pt": "", "q": "Cho $x,y$ là hai số thực thoả mãn $x^2+2y^2+2xy+7x+7y+10=0$. Tìm giá trị nhỏ nhất của biểu thức $A=x+y+1$.", "fig": "", "t": "num", "a": "-4", "st": [{"s": "Viết lại giả thiết: $(x+y)^2+7(x+y)+10=-y^2$. Đặt $t=x+y$, ta có $t^2+7t+10=-y^2\\le0$.", "d": ""}, {"s": "$t^2+7t+10=(t+5)(t+2)\\le0$, suy ra $-5\\le t\\le-2$, do đó $-4\\le A=t+1\\le-1$.", "d": ""}, {"s": "$A=-4$ khi $t=-5$ và $y=0$, tức là $x=-5,\\ y=0$ (thử lại thoả mãn).", "d": ""}], "kl": "Giá trị nhỏ nhất của $A$ là $-4$, đạt khi $(x;y)=(-5;0)$."}, {"gy": "Đặt $t=x+y$, đưa giả thiết về dạng $f(t)=-y^2\\le0$.", "pt": "", "q": "Cho $x,y$ là hai số thực thoả mãn $x^2+2y^2+2xy+7x+7y+6=0$. Tìm giá trị nhỏ nhất của biểu thức $A=x+y+1$.", "fig": "", "t": "num", "a": "-5", "st": [{"s": "Viết lại giả thiết: $(x+y)^2+7(x+y)+6=-y^2$. Đặt $t=x+y$, ta có $t^2+7t+6=-y^2\\le0$.", "d": ""}, {"s": "$t^2+7t+6=(t+6)(t+1)\\le0$, suy ra $-6\\le t\\le-1$, do đó $-5\\le A=t+1\\le0$.", "d": ""}, {"s": "$A=-5$ khi $t=-6$ và $y=0$, tức là $x=-6,\\ y=0$ (thử lại thoả mãn).", "d": ""}], "kl": "Giá trị nhỏ nhất của $A$ là $-5$, đạt khi $(x;y)=(-6;0)$."}, {"gy": "Đặt $t=x+y$, đưa giả thiết về dạng $f(t)=-y^2\\le0$.", "pt": "", "q": "Cho $x,y$ là hai số thực thoả mãn $x^2+2y^2+2xy+10x+10y+21=0$. Tìm giá trị nhỏ nhất của biểu thức $A=x+y+1$.", "fig": "", "t": "num", "a": "-6", "st": [{"s": "Viết lại giả thiết: $(x+y)^2+10(x+y)+21=-y^2$. Đặt $t=x+y$, ta có $t^2+10t+21=-y^2\\le0$.", "d": ""}, {"s": "$t^2+10t+21=(t+7)(t+3)\\le0$, suy ra $-7\\le t\\le-3$, do đó $-6\\le A=t+1\\le-2$.", "d": ""}, {"s": "$A=-6$ khi $t=-7$ và $y=0$, tức là $x=-7,\\ y=0$ (thử lại thoả mãn).", "d": ""}], "kl": "Giá trị nhỏ nhất của $A$ là $-6$, đạt khi $(x;y)=(-7;0)$."}, {"gy": "Đặt $t=x+y$, đưa giả thiết về dạng $f(t)=-y^2\\le0$.", "pt": "", "q": "Cho $x,y$ là hai số thực thoả mãn $x^2+2y^2+2xy+5x+5y+4=0$. Tìm giá trị nhỏ nhất của biểu thức $A=x+y+1$.", "fig": "", "t": "num", "a": "-3", "st": [{"s": "Viết lại giả thiết: $(x+y)^2+5(x+y)+4=-y^2$. Đặt $t=x+y$, ta có $t^2+5t+4=-y^2\\le0$.", "d": ""}, {"s": "$t^2+5t+4=(t+4)(t+1)\\le0$, suy ra $-4\\le t\\le-1$, do đó $-3\\le A=t+1\\le0$.", "d": ""}, {"s": "$A=-3$ khi $t=-4$ và $y=0$, tức là $x=-4,\\ y=0$ (thử lại thoả mãn).", "d": ""}], "kl": "Giá trị nhỏ nhất của $A$ là $-3$, đạt khi $(x;y)=(-4;0)$."}, {"gy": "Đặt $t=x+y$, đưa giả thiết về dạng $f(t)=-y^2\\le0$.", "pt": "", "q": "Cho $x,y$ là hai số thực thoả mãn $x^2+2y^2+2xy+10x+10y+16=0$. Tìm giá trị nhỏ nhất của biểu thức $A=x+y+1$.", "fig": "", "t": "num", "a": "-7", "st": [{"s": "Viết lại giả thiết: $(x+y)^2+10(x+y)+16=-y^2$. Đặt $t=x+y$, ta có $t^2+10t+16=-y^2\\le0$.", "d": ""}, {"s": "$t^2+10t+16=(t+8)(t+2)\\le0$, suy ra $-8\\le t\\le-2$, do đó $-7\\le A=t+1\\le-1$.", "d": ""}, {"s": "$A=-7$ khi $t=-8$ và $y=0$, tức là $x=-8,\\ y=0$ (thử lại thoả mãn).", "d": ""}], "kl": "Giá trị nhỏ nhất của $A$ là $-7$, đạt khi $(x;y)=(-8;0)$."}, {"gy": "Đặt $t=x+y$, đưa giả thiết về dạng $f(t)=-y^2\\le0$.", "pt": "", "q": "Cho $x,y$ là hai số thực thoả mãn $x^2+2y^2+2xy+9x+9y+18=0$. Tìm giá trị nhỏ nhất của biểu thức $A=x+y+1$.", "fig": "", "t": "num", "a": "-5", "st": [{"s": "Viết lại giả thiết: $(x+y)^2+9(x+y)+18=-y^2$. Đặt $t=x+y$, ta có $t^2+9t+18=-y^2\\le0$.", "d": ""}, {"s": "$t^2+9t+18=(t+6)(t+3)\\le0$, suy ra $-6\\le t\\le-3$, do đó $-5\\le A=t+1\\le-2$.", "d": ""}, {"s": "$A=-5$ khi $t=-6$ và $y=0$, tức là $x=-6,\\ y=0$ (thử lại thoả mãn).", "d": ""}], "kl": "Giá trị nhỏ nhất của $A$ là $-5$, đạt khi $(x;y)=(-6;0)$."}]}, {"id": "L9-001080", "c": 10, "lv": 6, "tag": "9|Chương XI. Chuyên đề: Luyện thi học sinh giỏi|Bài 104. Chuyên đề 4. Bất đẳng thức và cực trị|9.104.3 Cực trị có điều kiện|VD|cảnh giới 7|tài liệu giáo viên gửi – máy giải API", "V": [{"gy": "Đặt $t=x+y$, đưa giả thiết về dạng $f(t)=-y^2\\le0$.", "pt": "", "q": "Cho $x,y$ là hai số thực thoả mãn $x^2+2y^2+2xy+7x+7y+10=0$. Tìm giá trị lớn nhất của biểu thức $A=x+y+1$.", "fig": "", "t": "num", "a": "-1", "st": [{"s": "Viết lại giả thiết: $(x+y)^2+7(x+y)+10=-y^2$. Đặt $t=x+y$, ta có $t^2+7t+10=-y^2\\le0$.", "d": ""}, {"s": "$t^2+7t+10=(t+5)(t+2)\\le0$, suy ra $-5\\le t\\le-2$, do đó $-4\\le A=t+1\\le-1$.", "d": ""}, {"s": "$A=-1$ khi $t=-2$ và $y=0$, tức là $x=-2,\\ y=0$ (thử lại thoả mãn).", "d": ""}], "kl": "Giá trị lớn nhất của $A$ là $-1$, đạt khi $(x;y)=(-2;0)$."}, {"gy": "Đặt $t=x+y$, đưa giả thiết về dạng $f(t)=-y^2\\le0$.", "pt": "", "q": "Cho $x,y$ là hai số thực thoả mãn $x^2+2y^2+2xy+7x+7y+6=0$. Tìm giá trị lớn nhất của biểu thức $A=x+y+1$.", "fig": "", "t": "num", "a": "0", "st": [{"s": "Viết lại giả thiết: $(x+y)^2+7(x+y)+6=-y^2$. Đặt $t=x+y$, ta có $t^2+7t+6=-y^2\\le0$.", "d": ""}, {"s": "$t^2+7t+6=(t+6)(t+1)\\le0$, suy ra $-6\\le t\\le-1$, do đó $-5\\le A=t+1\\le0$.", "d": ""}, {"s": "$A=0$ khi $t=-1$ và $y=0$, tức là $x=-1,\\ y=0$ (thử lại thoả mãn).", "d": ""}], "kl": "Giá trị lớn nhất của $A$ là $0$, đạt khi $(x;y)=(-1;0)$."}, {"gy": "Đặt $t=x+y$, đưa giả thiết về dạng $f(t)=-y^2\\le0$.", "pt": "", "q": "Cho $x,y$ là hai số thực thoả mãn $x^2+2y^2+2xy+10x+10y+21=0$. Tìm giá trị lớn nhất của biểu thức $A=x+y+1$.", "fig": "", "t": "num", "a": "-2", "st": [{"s": "Viết lại giả thiết: $(x+y)^2+10(x+y)+21=-y^2$. Đặt $t=x+y$, ta có $t^2+10t+21=-y^2\\le0$.", "d": ""}, {"s": "$t^2+10t+21=(t+7)(t+3)\\le0$, suy ra $-7\\le t\\le-3$, do đó $-6\\le A=t+1\\le-2$.", "d": ""}, {"s": "$A=-2$ khi $t=-3$ và $y=0$, tức là $x=-3,\\ y=0$ (thử lại thoả mãn).", "d": ""}], "kl": "Giá trị lớn nhất của $A$ là $-2$, đạt khi $(x;y)=(-3;0)$."}, {"gy": "Đặt $t=x+y$, đưa giả thiết về dạng $f(t)=-y^2\\le0$.", "pt": "", "q": "Cho $x,y$ là hai số thực thoả mãn $x^2+2y^2+2xy+5x+5y+4=0$. Tìm giá trị lớn nhất của biểu thức $A=x+y+1$.", "fig": "", "t": "num", "a": "0", "st": [{"s": "Viết lại giả thiết: $(x+y)^2+5(x+y)+4=-y^2$. Đặt $t=x+y$, ta có $t^2+5t+4=-y^2\\le0$.", "d": ""}, {"s": "$t^2+5t+4=(t+4)(t+1)\\le0$, suy ra $-4\\le t\\le-1$, do đó $-3\\le A=t+1\\le0$.", "d": ""}, {"s": "$A=0$ khi $t=-1$ và $y=0$, tức là $x=-1,\\ y=0$ (thử lại thoả mãn).", "d": ""}], "kl": "Giá trị lớn nhất của $A$ là $0$, đạt khi $(x;y)=(-1;0)$."}, {"gy": "Đặt $t=x+y$, đưa giả thiết về dạng $f(t)=-y^2\\le0$.", "pt": "", "q": "Cho $x,y$ là hai số thực thoả mãn $x^2+2y^2+2xy+10x+10y+16=0$. Tìm giá trị lớn nhất của biểu thức $A=x+y+1$.", "fig": "", "t": "num", "a": "-1", "st": [{"s": "Viết lại giả thiết: $(x+y)^2+10(x+y)+16=-y^2$. Đặt $t=x+y$, ta có $t^2+10t+16=-y^2\\le0$.", "d": ""}, {"s": "$t^2+10t+16=(t+8)(t+2)\\le0$, suy ra $-8\\le t\\le-2$, do đó $-7\\le A=t+1\\le-1$.", "d": ""}, {"s": "$A=-1$ khi $t=-2$ và $y=0$, tức là $x=-2,\\ y=0$ (thử lại thoả mãn).", "d": ""}], "kl": "Giá trị lớn nhất của $A$ là $-1$, đạt khi $(x;y)=(-2;0)$."}, {"gy": "Đặt $t=x+y$, đưa giả thiết về dạng $f(t)=-y^2\\le0$.", "pt": "", "q": "Cho $x,y$ là hai số thực thoả mãn $x^2+2y^2+2xy+9x+9y+18=0$. Tìm giá trị lớn nhất của biểu thức $A=x+y+1$.", "fig": "", "t": "num", "a": "-2", "st": [{"s": "Viết lại giả thiết: $(x+y)^2+9(x+y)+18=-y^2$. Đặt $t=x+y$, ta có $t^2+9t+18=-y^2\\le0$.", "d": ""}, {"s": "$t^2+9t+18=(t+6)(t+3)\\le0$, suy ra $-6\\le t\\le-3$, do đó $-5\\le A=t+1\\le-2$.", "d": ""}, {"s": "$A=-2$ khi $t=-3$ và $y=0$, tức là $x=-3,\\ y=0$ (thử lại thoả mãn).", "d": ""}], "kl": "Giá trị lớn nhất của $A$ là $-2$, đạt khi $(x;y)=(-3;0)$."}]}, {"id": "L9-001081", "c": 10, "lv": 6, "tag": "9|Chương XI. Chuyên đề: Luyện thi học sinh giỏi|Bài 106. Chuyên đề 6. Hình học phẳng|9.106.1 Tứ giác nội tiếp nâng cao|VD|cảnh giới 7|tài liệu giáo viên gửi – máy giải API", "V": [{"gy": "Dùng hai tứ giác nội tiếp $BCEF$ và $ACDF$.", "pt": "", "q": "Cho tam giác $ABC$ ($AB<AC$), các đường cao $AD$, $BE$, $CF$ cắt nhau tại $H$, $M$ là trung điểm $BC$. Tìm số đo (độ) của $\\widehat{ACB}$ để $\\widehat{AFE}=\\widehat{DFE}$.", "fig": "<img class=\"tc-fig\" src=\"/assets/vgtt/img/mg/L9-001081_de.png\" alt=\"Hình vẽ\">", "t": "num", "a": "60", "st": [{"s": "$\\widehat{BEC}=\\widehat{BFC}=90^\\circ$ nên $E,F$ thuộc đường tròn đường kính $BC$; tứ giác $BCEF$ nội tiếp, suy ra $\\widehat{AFE}=\\widehat{ACB}$ (góc ngoài bằng góc trong đối diện).", "d": ""}, {"s": "$\\widehat{ADC}=\\widehat{AFC}=90^\\circ$ nên tứ giác $ACDF$ nội tiếp, suy ra $\\widehat{BFD}=\\widehat{ACB}$.", "d": ""}, {"s": "$\\widehat{DFE}$ $=180^\\circ-\\widehat{AFE}-\\widehat{BFD}$ $=180^\\circ-2\\widehat{ACB}$.", "d": ""}, {"s": "$\\widehat{AFE}=\\widehat{DFE}$ khi và chỉ khi $\\widehat{ACB}=180^\\circ-2\\widehat{ACB}$, tức là $\\widehat{ACB}=60^\\circ$.", "d": ""}], "kl": "$\\widehat{ACB}=60^\\circ$."}]}];
  const G=window.GAME_DE=window.GAME_DE||{};const CHO=window.VGTT_CHO=window.VGTT_CHO||{};const K="9";
  DS.forEach(x=>{const g=r=>mk(x,r);g.tag=x.tag;const c=x.c;
    if(G[K]&&G[K][c])G[K][c].lv[x.lv].push(g);else(CHO[K+"|"+c]=CHO[K+"|"+c]||[]).push({lv:x.lv,g});});
})();

/* MG 12/12/2026 09:34 – máy giải API (tài liệu giáo viên gửi): 8 mẫu, mỗi mẫu bốc 1 trong các bản đã kiểm độc lập; NB → cảnh giới 2, TH → 4, VD → 7, VDC → 10 */
(function(){"use strict";
  const lg2=(st,kl,pt)=>(pt?'Phân tích: '+pt+'\n':'')+st.map((s,i)=>'Bước '+(i+1)+': '+s.s+(s.d?' ⟦'+s.d+'⟧':'')).join('\n')+'\nKết luận: '+kl;
  function mk(x,r){const v=x.V[Math.floor(r()*x.V.length)%x.V.length];const b={gy:v.gy||'',fig:v.fig||'',tag:x.tag};
    if(v.t==='mc')return Object.assign(b,{t:'mc',q:v.q,a:v.a,d:v.d.slice(),lg:lg2(v.st,v.kl,v.pt)});
    if(v.t==='ds'){const i=Math.floor(r()*4)%4,k='abcd'[i],ok=v.a[i]==='Đ';
      return Object.assign(b,{t:'tf',q:v.q+'\nKhẳng định: '+v.y[i],a:ok,lg:lg2(v.P[k],'Khẳng định trên '+(ok?'ĐÚNG':'SAI')+'.',v.pt)});}
    return Object.assign(b,{t:'num',q:v.q,a:v.a,lg:lg2(v.st,v.kl,v.pt)});}
  const DS=[{"id": "L9-001085", "c": 1, "lv": 1, "tag": "9|Chương II. Phương trình và bất phương trình bậc nhất một ẩn|Bài 4. Phương trình quy về phương trình bậc nhất một ẩn|9.4.1 Giải phương trình tích|NB|cảnh giới 2|tài liệu giáo viên gửi – máy giải API", "V": [{"gy": "Viết $x^2-4=(x-2)(x+2)$ rồi đặt nhân tử chung $x-2$.", "pt": "", "q": "Giải phương trình $\\left(x^2-4\\right)+3(x-2)=0$. (Điền nghiệm âm của phương trình.)", "fig": "", "t": "num", "a": "-5", "st": [{"s": "$(x-2)(x+5)=0$", "d": "Phân tích $x^2-4=(x-2)(x+2)$ rồi đặt nhân tử chung $x-2$:\n$(x-2)(x+2)+3(x-2)=0$\n$(x-2)(x+5)=0$."}, {"s": "$x=2$ hoặc $x=-5$", "d": "Giải phương trình tích: $x-2=0$ hoặc $x+5=0$, tức là $x=2$ hoặc $x=-5$."}], "kl": "Phương trình có hai nghiệm $x=2$ và $x=-5$; nghiệm âm là $x=-5$."}]}, {"id": "L9-001086", "c": 0, "lv": 1, "tag": "9|Chương I. Phương trình và hệ hai phương trình bậc nhất hai ẩn|Bài 2. Giải hệ hai phương trình bậc nhất hai ẩn|9.2.4 Giải hệ bằng phương pháp thế|NB|cảnh giới 2|tài liệu giáo viên gửi – máy giải API", "V": [{"gy": "Khai triển, thu gọn rồi rút $y$ từ phương trình thứ nhất.", "pt": "", "q": "Giải hệ phương trình $\\begin{cases}2(x+y)-3y=-5\\\\3(x+y)+y=9\\end{cases}$. (Điền giá trị của $x+y$ với $(x;y)$ là nghiệm của hệ.)", "fig": "", "t": "num", "a": "2", "st": [{"s": "$2x-y=-5$ và $3x+4y=9$", "d": "Thu gọn từng phương trình: $\\begin{cases}2x-y=-5\\quad(1)\\\\3x+4y=9\\quad(2)\\end{cases}$"}, {"s": "$y=2x+5$, $11x+20=9$, $x=-1$", "d": "Từ (1) suy ra $y=2x+5$. Thế vào (2): $3x+4(2x+5)=9$\n$11x+20=9$\n$x=-1$."}, {"s": "$y=3$", "d": "Thay $x=-1$ vào $y=2x+5$ được $y=3$. Thử lại: $2(-1+3)-3\\cdot3=-5$ và $3(-1+3)+3=9$ (đúng)."}], "kl": "Hệ có nghiệm duy nhất $(x;y)=(-1;3)$, nên $x+y=2$."}]}, {"id": "L9-001087", "c": 2, "lv": 1, "tag": "9|Chương III. Căn bậc hai và căn bậc ba|Bài 9. Biến đổi đơn giản và rút gọn biểu thức chứa căn thức bậc hai|9.9.6 Câu hỏi phụ: tính giá trị, tìm x để P > a, P nguyên|NB|cảnh giới 2|tài liệu giáo viên gửi – máy giải API", "V": [{"gy": "Kiểm tra điều kiện rồi thay $\\sqrt{9}=3$ vào $A$.", "pt": "", "q": "Cho biểu thức $A=\\dfrac{\\sqrt{x}-1}{\\sqrt{x}}$ với $x>0$. Tính giá trị của $A$ khi $x=9$. (Điền kết quả dạng phân số $a/b$.)", "fig": "", "t": "num", "a": "2/3", "st": [{"s": "$\\sqrt{9}=3$", "d": "$x=9$ thoả mãn điều kiện $x>0$ và $\\sqrt{9}=3$."}, {"s": "$A=\\dfrac{2}{3}$", "d": "$A=\\dfrac{3-1}{3}=\\dfrac{2}{3}$."}], "kl": "Khi $x=9$ thì $A=\\dfrac{2}{3}$."}]}, {"id": "L9-001089", "c": 2, "lv": 6, "tag": "9|Chương III. Căn bậc hai và căn bậc ba|Bài 9. Biến đổi đơn giản và rút gọn biểu thức chứa căn thức bậc hai|9.9.6 Câu hỏi phụ: tính giá trị, tìm x để P > a, P nguyên|VD|cảnh giới 7|tài liệu giáo viên gửi – máy giải API", "V": [{"gy": "Xét dấu hiệu $P-\\dfrac{1}{2}$, chú ý mẫu luôn dương.", "pt": "", "q": "Cho $A=\\dfrac{\\sqrt{x}-1}{\\sqrt{x}}$ và $B=\\dfrac{\\sqrt{x}}{\\sqrt{x}+2}$ với $x>0;\\ x\\neq4$. Đặt $P=A\\cdot B$. Tìm $x$ để $P<\\dfrac{1}{2}$. (Điền số giá trị nguyên của $x$ thoả mãn.)", "fig": "", "t": "num", "a": "14", "st": [{"s": "$P=\\dfrac{\\sqrt{x}-1}{\\sqrt{x}+2}$", "d": "$P=\\dfrac{\\sqrt{x}-1}{\\sqrt{x}}\\cdot\\dfrac{\\sqrt{x}}{\\sqrt{x}+2}=\\dfrac{\\sqrt{x}-1}{\\sqrt{x}+2}$."}, {"s": "$P-\\dfrac{1}{2}=\\dfrac{\\sqrt{x}-4}{2(\\sqrt{x}+2)}$", "d": "Xét hiệu $P-\\dfrac{1}{2}=\\dfrac{2(\\sqrt{x}-1)-(\\sqrt{x}+2)}{2(\\sqrt{x}+2)}=\\dfrac{\\sqrt{x}-4}{2(\\sqrt{x}+2)}$."}, {"s": "$\\sqrt{x}<4$, $x<16$", "d": "Vì $2(\\sqrt{x}+2)>0$ nên $P<\\dfrac{1}{2}$ khi $\\sqrt{x}-4<0$, tức là $\\sqrt{x}<4$, hay $x<16$."}, {"s": "$0<x<16$, $x\\ne4$: $14$ số nguyên", "d": "Kết hợp điều kiện: $0<x<16$ và $x\\ne4$. Các số nguyên thoả mãn là $1,2,3,5,6,\\ldots,15$, gồm $15-1=14$ số."}], "kl": "$P<\\dfrac{1}{2}$ khi $0<x<16$, $x\\ne4$; có $14$ giá trị nguyên của $x$."}, {"gy": "Xét dấu hiệu $P-\\dfrac{1}{2}$, chú ý mẫu luôn dương.", "pt": "", "q": "Cho $A=\\dfrac{\\sqrt{x}-2}{\\sqrt{x}}$ và $B=\\dfrac{\\sqrt{x}}{\\sqrt{x}+4}$ với $x>0;\\ x\\neq36$. Đặt $P=A\\cdot B$. Tìm $x$ để $P<\\dfrac{1}{3}$. (Điền số giá trị nguyên của $x$ thoả mãn.)", "fig": "", "t": "num", "a": "24", "st": [{"s": "$P=\\dfrac{\\sqrt{x}-2}{\\sqrt{x}+4}$", "d": "$P=\\dfrac{\\sqrt{x}-2}{\\sqrt{x}}\\cdot\\dfrac{\\sqrt{x}}{\\sqrt{x}+4}=\\dfrac{\\sqrt{x}-2}{\\sqrt{x}+4}$."}, {"s": "$P-\\dfrac{1}{3}=\\dfrac{2\\sqrt{x}-10}{3(\\sqrt{x}+4)}$", "d": "Xét hiệu $P-\\dfrac{1}{3}=\\dfrac{3(\\sqrt{x}-2)-(\\sqrt{x}+4)}{3(\\sqrt{x}+4)}=\\dfrac{2\\sqrt{x}-10}{3(\\sqrt{x}+4)}$."}, {"s": "$\\sqrt{x}<5$, $x<25$", "d": "Vì $3(\\sqrt{x}+4)>0$ nên $P<\\dfrac{1}{3}$ khi $2\\sqrt{x}-10<0$, tức là $\\sqrt{x}<5$, hay $x<25$."}, {"s": "Đếm được $24$ số nguyên", "d": "Kết hợp điều kiện: $0<x<25$ ($x=36$ không thuộc khoảng này). Các số nguyên $1,2,\\ldots,24$ gồm $24$ số."}], "kl": "Có $24$ giá trị nguyên của $x$ thoả mãn."}, {"gy": "Xét dấu hiệu $P-\\dfrac{1}{2}$, chú ý mẫu luôn dương.", "pt": "", "q": "Cho $A=\\dfrac{\\sqrt{x}-2}{\\sqrt{x}}$ và $B=\\dfrac{\\sqrt{x}}{\\sqrt{x}+1}$ với $x>0;\\ x\\neq16$. Đặt $P=A\\cdot B$. Tìm $x$ để $P<\\dfrac{1}{2}$. (Điền số giá trị nguyên của $x$ thoả mãn.)", "fig": "", "t": "num", "a": "23", "st": [{"s": "$P=\\dfrac{\\sqrt{x}-2}{\\sqrt{x}+1}$", "d": "$P=\\dfrac{\\sqrt{x}-2}{\\sqrt{x}}\\cdot\\dfrac{\\sqrt{x}}{\\sqrt{x}+1}=\\dfrac{\\sqrt{x}-2}{\\sqrt{x}+1}$."}, {"s": "$P-\\dfrac{1}{2}=\\dfrac{\\sqrt{x}-5}{2(\\sqrt{x}+1)}$", "d": "Xét hiệu $P-\\dfrac{1}{2}=\\dfrac{2(\\sqrt{x}-2)-(\\sqrt{x}+1)}{2(\\sqrt{x}+1)}=\\dfrac{\\sqrt{x}-5}{2(\\sqrt{x}+1)}$."}, {"s": "$\\sqrt{x}<5$, $x<25$", "d": "Vì $2(\\sqrt{x}+1)>0$ nên $P<\\dfrac{1}{2}$ khi $\\sqrt{x}-5<0$, tức là $\\sqrt{x}<5$, hay $x<25$."}, {"s": "Đếm được $23$ số nguyên", "d": "Kết hợp điều kiện: $0<x<25$ và $x\\ne16$. Số nguyên từ $1$ đến $24$ có $24$ số, bỏ $x=16$ còn $23$ số."}], "kl": "Có $23$ giá trị nguyên của $x$ thoả mãn."}, {"gy": "Xét dấu hiệu $P-\\dfrac{1}{2}$, chú ý mẫu luôn dương.", "pt": "", "q": "Cho $A=\\dfrac{\\sqrt{x}-3}{\\sqrt{x}}$ và $B=\\dfrac{\\sqrt{x}}{\\sqrt{x}+2}$ với $x>0;\\ x\\neq16$. Đặt $P=A\\cdot B$. Tìm $x$ để $P<\\dfrac{1}{2}$. (Điền số giá trị nguyên của $x$ thoả mãn.)", "fig": "", "t": "num", "a": "62", "st": [{"s": "$P=\\dfrac{\\sqrt{x}-3}{\\sqrt{x}+2}$", "d": "$P=\\dfrac{\\sqrt{x}-3}{\\sqrt{x}}\\cdot\\dfrac{\\sqrt{x}}{\\sqrt{x}+2}=\\dfrac{\\sqrt{x}-3}{\\sqrt{x}+2}$."}, {"s": "$P-\\dfrac{1}{2}=\\dfrac{\\sqrt{x}-8}{2(\\sqrt{x}+2)}$", "d": "Xét hiệu $P-\\dfrac{1}{2}=\\dfrac{2(\\sqrt{x}-3)-(\\sqrt{x}+2)}{2(\\sqrt{x}+2)}=\\dfrac{\\sqrt{x}-8}{2(\\sqrt{x}+2)}$."}, {"s": "$\\sqrt{x}<8$, $x<64$", "d": "Vì $2(\\sqrt{x}+2)>0$ nên $P<\\dfrac{1}{2}$ khi $\\sqrt{x}-8<0$, tức là $\\sqrt{x}<8$, hay $x<64$."}, {"s": "Đếm được $62$ số nguyên", "d": "Kết hợp điều kiện: $0<x<64$ và $x\\ne16$. Số nguyên từ $1$ đến $63$ có $63$ số, bỏ $x=16$ còn $62$ số."}], "kl": "Có $62$ giá trị nguyên của $x$ thoả mãn."}, {"gy": "Xét dấu hiệu $P-\\dfrac{1}{2}$, chú ý mẫu luôn dương.", "pt": "", "q": "Cho $A=\\dfrac{\\sqrt{x}-4}{\\sqrt{x}}$ và $B=\\dfrac{\\sqrt{x}}{\\sqrt{x}+4}$ với $x>0;\\ x\\neq36$. Đặt $P=A\\cdot B$. Tìm $x$ để $P<\\dfrac{1}{3}$. (Điền số giá trị nguyên của $x$ thoả mãn.)", "fig": "", "t": "num", "a": "62", "st": [{"s": "$P=\\dfrac{\\sqrt{x}-4}{\\sqrt{x}+4}$", "d": "$P=\\dfrac{\\sqrt{x}-4}{\\sqrt{x}}\\cdot\\dfrac{\\sqrt{x}}{\\sqrt{x}+4}=\\dfrac{\\sqrt{x}-4}{\\sqrt{x}+4}$."}, {"s": "$P-\\dfrac{1}{3}=\\dfrac{2\\sqrt{x}-16}{3(\\sqrt{x}+4)}$", "d": "Xét hiệu $P-\\dfrac{1}{3}=\\dfrac{3(\\sqrt{x}-4)-(\\sqrt{x}+4)}{3(\\sqrt{x}+4)}=\\dfrac{2\\sqrt{x}-16}{3(\\sqrt{x}+4)}$."}, {"s": "$\\sqrt{x}<8$, $x<64$", "d": "Vì $3(\\sqrt{x}+4)>0$ nên $P<\\dfrac{1}{3}$ khi $2\\sqrt{x}-16<0$, tức là $\\sqrt{x}<8$, hay $x<64$."}, {"s": "Đếm được $62$ số nguyên", "d": "Kết hợp điều kiện: $0<x<64$ và $x\\ne36$. Số nguyên từ $1$ đến $63$ có $63$ số, bỏ $x=36$ còn $62$ số."}], "kl": "Có $62$ giá trị nguyên của $x$ thoả mãn."}, {"gy": "Xét dấu hiệu $P-\\dfrac{1}{2}$, chú ý mẫu luôn dương.", "pt": "", "q": "Cho $A=\\dfrac{\\sqrt{x}-3}{\\sqrt{x}}$ và $B=\\dfrac{\\sqrt{x}}{\\sqrt{x}+1}$ với $x>0;\\ x\\neq49$. Đặt $P=A\\cdot B$. Tìm $x$ để $P<\\dfrac{1}{2}$. (Điền số giá trị nguyên của $x$ thoả mãn.)", "fig": "", "t": "num", "a": "48", "st": [{"s": "$P=\\dfrac{\\sqrt{x}-3}{\\sqrt{x}+1}$", "d": "$P=\\dfrac{\\sqrt{x}-3}{\\sqrt{x}}\\cdot\\dfrac{\\sqrt{x}}{\\sqrt{x}+1}=\\dfrac{\\sqrt{x}-3}{\\sqrt{x}+1}$."}, {"s": "$P-\\dfrac{1}{2}=\\dfrac{\\sqrt{x}-7}{2(\\sqrt{x}+1)}$", "d": "Xét hiệu $P-\\dfrac{1}{2}=\\dfrac{2(\\sqrt{x}-3)-(\\sqrt{x}+1)}{2(\\sqrt{x}+1)}=\\dfrac{\\sqrt{x}-7}{2(\\sqrt{x}+1)}$."}, {"s": "$\\sqrt{x}<7$, $x<49$", "d": "Vì $2(\\sqrt{x}+1)>0$ nên $P<\\dfrac{1}{2}$ khi $\\sqrt{x}-7<0$, tức là $\\sqrt{x}<7$, hay $x<49$."}, {"s": "Đếm được $48$ số nguyên", "d": "Kết hợp điều kiện: $0<x<49$ ($x=49$ không thuộc khoảng này). Các số nguyên $1,2,\\ldots,48$ gồm $48$ số."}], "kl": "Có $48$ giá trị nguyên của $x$ thoả mãn."}]}, {"id": "L9-001090", "c": 0, "lv": 3, "tag": "9|Chương I. Phương trình và hệ hai phương trình bậc nhất hai ẩn|Bài 3. Giải bài toán bằng cách lập hệ phương trình|9.3.2 Bài toán thực tế: tổng số lượng, giá tiền|TH|cảnh giới 4|tài liệu giáo viên gửi – máy giải API", "V": [{"gy": "Lập hai phương trình: tổng khối lượng và tổng tiền (đổi ra nghìn đồng).", "pt": "", "q": "Bà Phương nhập về tổng cộng $120$ kg cam và táo để bán. Giá bán $1$ kg cam là $25$ nghìn đồng, giá bán $1$ kg táo là $35$ nghìn đồng. Sau khi bán hết số quả trên, bà Phương thu được $3,8$ triệu đồng. Hỏi bà Phương đã nhập bao nhiêu kg quả mỗi loại? (Điền số ki-lô-gam táo.)", "fig": "", "t": "num", "a": "80", "st": [{"s": "Gọi $x$ kg cam, $y$ kg táo", "d": "Gọi số ki-lô-gam cam và táo lần lượt là $x$ và $y$ (kg), điều kiện $0<x<120;\\ 0<y<120$."}, {"s": "$x+y=120$; $25x+35y=3\\,800$", "d": "Tổng khối lượng: $x+y=120$. Đổi $3,8$ triệu đồng $=3\\,800$ nghìn đồng nên $25x+35y=3\\,800$."}, {"s": "$y=80$, $x=40$", "d": "Nhân phương trình thứ nhất với $25$: $25x+25y=3\\,000$. Trừ vế theo vế: $10y=800$, suy ra $y=80$, $x=40$."}, {"s": "Thử lại đúng", "d": "$x=40;\\ y=80$ thoả mãn điều kiện. Thử lại: $25\\cdot40+35\\cdot80=3\\,800$ (đúng)."}], "kl": "Bà Phương nhập $40$ kg cam và $80$ kg táo."}]}, {"id": "L9-001091", "c": 1, "lv": 3, "tag": "9|Chương II. Phương trình và bất phương trình bậc nhất một ẩn|Bài 6. Bất phương trình bậc nhất một ẩn|9.6.2 Bài toán thực tế dẫn đến bất phương trình|TH|cảnh giới 4|tài liệu giáo viên gửi – máy giải API", "V": [{"gy": "Biểu thị số điểm theo số câu đúng rồi lập bất phương trình.", "pt": "", "q": "Ở vòng loại cuộc thi \"Tìm kiếm tài năng tuổi teen\" mỗi thí sinh phải trả lời $15$ câu hỏi. Mỗi câu trả lời đúng được cộng $5$ điểm, trả lời sai bị trừ $2$ điểm. Khi bắt đầu, mỗi thí sinh có sẵn $20$ điểm. Thí sinh nào đạt từ $60$ điểm trở lên sẽ được vào vòng tiếp theo. Hỏi thí sinh phải trả lời đúng ít nhất bao nhiêu câu thì được vào vòng tiếp theo?", "fig": "", "t": "num", "a": "10", "st": [{"s": "Gọi $x$ câu đúng, $15-x$ câu sai", "d": "Gọi số câu trả lời đúng là $x$ (câu), $x\\in\\mathbb{N};\\ x\\le15$. Số câu sai là $15-x$."}, {"s": "Điểm: $7x-10$", "d": "Số điểm sau $15$ câu: $20+5x-2(15-x)=7x-10$ (điểm)."}, {"s": "$7x-10\\ge60$, $x\\ge10$", "d": "Cần $7x-10\\ge60$, tức là $7x\\ge70$, hay $x\\ge10$."}, {"s": "Nhỏ nhất $x=10$", "d": "Kết hợp $x\\in\\mathbb{N};\\ x\\le15$, giá trị nhỏ nhất là $x=10$."}], "kl": "Thí sinh phải trả lời đúng ít nhất $10$ câu."}]}, {"id": "L9-001092", "c": 4, "lv": 1, "tag": "9|Chương V. Đường tròn|Bài 15. Độ dài của cung tròn. Diện tích hình quạt tròn và hình vành khuyên|9.15.7 Hình quạt tròn, vành khuyên (thực tế)|NB|cảnh giới 2|tài liệu giáo viên gửi – máy giải API", "V": [{"gy": "Diện tích vành khuyên bằng hiệu diện tích hai hình tròn.", "pt": "", "q": "Phần trang trí của một chiếc đĩa sứ có dạng hình vành khuyên giới hạn bởi hai đường tròn có bán kính $R=18$ cm và $r=15$ cm. Tính diện tích cần trang trí (lấy $\\pi\\approx3,14$). (Điền kết quả theo cm$^2$, làm tròn đến hàng đơn vị.)", "fig": "<img class=\"tc-fig\" src=\"/assets/vgtt/img/mg/L9-001092_de.png\" alt=\"Hình vẽ\">", "t": "num", "a": "311", "st": [{"s": "$S=\\pi(R^2-r^2)$", "d": "Diện tích hình vành khuyên giới hạn bởi hai đường tròn đồng tâm bán kính $R$ và $r$ $(R>r)$ là $S=\\pi\\left(R^2-r^2\\right)$."}, {"s": "$S=99\\pi\\approx310,86$", "d": "$S=\\pi\\left(18^2-15^2\\right)=99\\pi\\approx99\\cdot3,14=310,86$ (cm$^2$)."}], "kl": "Diện tích cần trang trí khoảng $310,86\\approx311$ cm$^2$."}]}, {"id": "L9-001096", "c": 1, "lv": 9, "tag": "9|Chương II. Phương trình và bất phương trình bậc nhất một ẩn|Bài 5. Bất đẳng thức và tính chất|9.5.7 Bài toán quy hoạch tuyến tính|VDC|cảnh giới 10|tài liệu giáo viên gửi – máy giải API", "V": [{"gy": "Tổ hợp hai bất đẳng thức thời gian để đánh giá $L$.", "pt": "", "q": "Một xưởng may có hai tổ công nhân. Để sản xuất $1$ lô áo sơ mi, tổ I cần làm $2$ giờ, tổ II cần làm $1$ giờ. Để sản xuất $1$ lô quần âu, tổ I cần làm $1$ giờ, tổ II cần làm $3$ giờ. Mỗi lô áo sơ mi lãi $2$ triệu đồng, mỗi lô quần âu lãi $3$ triệu đồng. Mỗi tổ không làm đồng thời hai loại sản phẩm, tổ I làm không quá $8$ giờ mỗi ngày, tổ II làm không quá $9$ giờ mỗi ngày và mọi sản phẩm đều bán hết. Hỏi trong một ngày xưởng nên sản xuất bao nhiêu lô mỗi loại để lãi lớn nhất? (Điền số tiền lãi lớn nhất, đơn vị triệu đồng.)", "fig": "", "t": "num", "a": "12", "st": [{"s": "$2x+y\\le8$, $x+3y\\le9$, $L=2x+3y$", "d": "Gọi số lô áo và quần sản xuất trong ngày là $x$, $y$ ($x,y\\in\\mathbb{N}$). Ta có $2x+y\\le8$, $x+3y\\le9$; tiền lãi $L=2x+3y$ (triệu đồng)."}, {"s": "$5L=3(2x+y)+4(x+3y)\\le60$", "d": "Tìm $a,b\\ge0$ để $a(2x+y)+b(x+3y)=5(2x+3y)$: $2a+b=10$, $a+3b=15$, được $a=3$, $b=4$. Khi đó $5L=3(2x+y)+4(x+3y)\\le3\\cdot8+4\\cdot9=60$, nên $L\\le12$."}, {"s": "$x=3$, $y=2$, $L=12$", "d": "Dấu bằng khi $2x+y=8$ và $x+3y=9$, tức là $x=3$, $y=2$ (thoả mãn). Khi đó $L=12$."}], "kl": "Nên sản xuất $3$ lô áo sơ mi và $2$ lô quần âu; lãi lớn nhất là $12$ triệu đồng."}, {"gy": "Tổ hợp hai bất đẳng thức thời gian để đánh giá $L$.", "pt": "", "q": "Một tiệm bánh có hai máy. Để sản xuất $1$ mẻ bánh quy, máy I cần làm $3$ giờ, máy II cần làm $2$ giờ. Để sản xuất $1$ mẻ bánh bông lan, máy I cần làm $2$ giờ, máy II cần làm $4$ giờ. Mỗi mẻ bánh quy lãi $5$ triệu đồng, mỗi mẻ bánh bông lan lãi $5$ triệu đồng. Mỗi máy không làm đồng thời hai loại sản phẩm, máy I làm không quá $27$ giờ mỗi ngày, máy II làm không quá $34$ giờ mỗi ngày và mọi sản phẩm đều bán hết. Hỏi trong một ngày nên sản xuất bao nhiêu mẻ mỗi loại để lãi lớn nhất? (Điền số tiền lãi lớn nhất, đơn vị triệu đồng.)", "fig": "", "t": "num", "a": "55", "st": [{"s": "$3x+2y\\le27$, $2x+4y\\le34$, $L=5x+5y$", "d": "Gọi số mẻ bánh quy và số mẻ bánh bông lan sản xuất trong ngày là $x$, $y$ ($x,y\\in\\mathbb{N}$). Ta có $3x+2y\\le27$, $2x+4y\\le34$; tiền lãi $L=5x+5y$ (triệu đồng)."}, {"s": "$8L\\le440$", "d": "Tìm $a,b\\ge0$ để $a(3x+2y)+b(2x+4y)=8(5x+5y)$: $3a+2b=40$, $2a+4b=40$, được $a=10$, $b=5$. Khi đó $8L=10(3x+2y)+5(2x+4y)\\le10\\cdot27+5\\cdot34=440$, nên $L\\le55$."}, {"s": "$x=5$, $y=6$, $L=55$", "d": "Dấu bằng khi $3x+2y=27$ và $2x+4y=34$, tức là $x=5$, $y=6$ (là số tự nhiên, thoả mãn). Khi đó $L=55$."}], "kl": "Nên sản xuất $5$ mẻ bánh quy và $6$ mẻ bánh bông lan; lãi lớn nhất là $55$ triệu đồng."}, {"gy": "Tổ hợp hai bất đẳng thức thời gian để đánh giá $L$.", "pt": "", "q": "Một xưởng mộc có hai tổ. Để sản xuất $1$ lô bàn, tổ I cần làm $2$ giờ, tổ II cần làm $1$ giờ. Để sản xuất $1$ lô ghế, tổ I cần làm $1$ giờ, tổ II cần làm $3$ giờ. Mỗi lô bàn lãi $3$ triệu đồng, mỗi lô ghế lãi $5$ triệu đồng. Mỗi tổ không làm đồng thời hai loại sản phẩm, tổ I làm không quá $7$ giờ mỗi ngày, tổ II làm không quá $11$ giờ mỗi ngày và mọi sản phẩm đều bán hết. Hỏi trong một ngày nên sản xuất bao nhiêu lô mỗi loại để lãi lớn nhất? (Điền số tiền lãi lớn nhất, đơn vị triệu đồng.)", "fig": "", "t": "num", "a": "21", "st": [{"s": "$2x+y\\le7$, $x+3y\\le11$, $L=3x+5y$", "d": "Gọi số lô bàn và số lô ghế sản xuất trong ngày là $x$, $y$ ($x,y\\in\\mathbb{N}$). Ta có $2x+y\\le7$, $x+3y\\le11$; tiền lãi $L=3x+5y$ (triệu đồng)."}, {"s": "$5L\\le105$", "d": "Tìm $a,b\\ge0$ để $a(2x+y)+b(x+3y)=5(3x+5y)$: $2a+b=15$, $a+3b=25$, được $a=4$, $b=7$. Khi đó $5L=4(2x+y)+7(x+3y)\\le4\\cdot7+7\\cdot11=105$, nên $L\\le21$."}, {"s": "$x=2$, $y=3$, $L=21$", "d": "Dấu bằng khi $2x+y=7$ và $x+3y=11$, tức là $x=2$, $y=3$ (là số tự nhiên, thoả mãn). Khi đó $L=21$."}], "kl": "Nên sản xuất $2$ lô bàn và $3$ lô ghế; lãi lớn nhất là $21$ triệu đồng."}, {"gy": "Tổ hợp hai bất đẳng thức thời gian để đánh giá $L$.", "pt": "", "q": "Một tiệm bánh có hai máy. Để sản xuất $1$ mẻ bánh quy, máy I cần làm $3$ giờ, máy II cần làm $1$ giờ. Để sản xuất $1$ mẻ bánh bông lan, máy I cần làm $1$ giờ, máy II cần làm $3$ giờ. Mỗi mẻ bánh quy lãi $2$ triệu đồng, mỗi mẻ bánh bông lan lãi $4$ triệu đồng. Mỗi máy không làm đồng thời hai loại sản phẩm, máy I làm không quá $6$ giờ mỗi ngày, máy II làm không quá $10$ giờ mỗi ngày và mọi sản phẩm đều bán hết. Hỏi trong một ngày nên sản xuất bao nhiêu mẻ mỗi loại để lãi lớn nhất? (Điền số tiền lãi lớn nhất, đơn vị triệu đồng.)", "fig": "", "t": "num", "a": "14", "st": [{"s": "$3x+y\\le6$, $x+3y\\le10$, $L=2x+4y$", "d": "Gọi số mẻ bánh quy và số mẻ bánh bông lan sản xuất trong ngày là $x$, $y$ ($x,y\\in\\mathbb{N}$). Ta có $3x+y\\le6$, $x+3y\\le10$; tiền lãi $L=2x+4y$ (triệu đồng)."}, {"s": "$4L\\le56$", "d": "Tìm $a,b\\ge0$ để $a(3x+y)+b(x+3y)=4(2x+4y)$: $3a+b=8$, $a+3b=16$, được $a=1$, $b=5$. Khi đó $4L=(3x+y)+5(x+3y)\\le1\\cdot6+5\\cdot10=56$, nên $L\\le14$."}, {"s": "$x=1$, $y=3$, $L=14$", "d": "Dấu bằng khi $3x+y=6$ và $x+3y=10$, tức là $x=1$, $y=3$ (là số tự nhiên, thoả mãn). Khi đó $L=14$."}], "kl": "Nên sản xuất $1$ mẻ bánh quy và $3$ mẻ bánh bông lan; lãi lớn nhất là $14$ triệu đồng."}, {"gy": "Tổ hợp hai bất đẳng thức thời gian để đánh giá $L$.", "pt": "", "q": "Một xưởng gốm có hai lò. Để sản xuất $1$ lô ấm, lò I cần làm $3$ giờ, lò II cần làm $1$ giờ. Để sản xuất $1$ lô chén, lò I cần làm $3$ giờ, lò II cần làm $4$ giờ. Mỗi lô ấm lãi $4$ triệu đồng, mỗi lô chén lãi $5$ triệu đồng. Mỗi lò không làm đồng thời hai loại sản phẩm, lò I làm không quá $21$ giờ mỗi ngày, lò II làm không quá $13$ giờ mỗi ngày và mọi sản phẩm đều bán hết. Hỏi trong một ngày nên sản xuất bao nhiêu lô mỗi loại để lãi lớn nhất? (Điền số tiền lãi lớn nhất, đơn vị triệu đồng.)", "fig": "", "t": "num", "a": "30", "st": [{"s": "$3x+3y\\le21$, $x+4y\\le13$, $L=4x+5y$", "d": "Gọi số lô ấm và số lô chén sản xuất trong ngày là $x$, $y$ ($x,y\\in\\mathbb{N}$). Ta có $3x+3y\\le21$, $x+4y\\le13$; tiền lãi $L=4x+5y$ (triệu đồng)."}, {"s": "$9L\\le270$", "d": "Tìm $a,b\\ge0$ để $a(3x+3y)+b(x+4y)=9(4x+5y)$: $3a+b=36$, $3a+4b=45$, được $a=11$, $b=3$. Khi đó $9L=11(3x+3y)+3(x+4y)\\le11\\cdot21+3\\cdot13=270$, nên $L\\le30$."}, {"s": "$x=5$, $y=2$, $L=30$", "d": "Dấu bằng khi $3x+3y=21$ và $x+4y=13$, tức là $x=5$, $y=2$ (là số tự nhiên, thoả mãn). Khi đó $L=30$."}], "kl": "Nên sản xuất $5$ lô ấm và $2$ lô chén; lãi lớn nhất là $30$ triệu đồng."}, {"gy": "Tổ hợp hai bất đẳng thức thời gian để đánh giá $L$.", "pt": "", "q": "Một xưởng mộc có hai tổ. Để sản xuất $1$ lô bàn, tổ I cần làm $4$ giờ, tổ II cần làm $1$ giờ. Để sản xuất $1$ lô ghế, tổ I cần làm $4$ giờ, tổ II cần làm $3$ giờ. Mỗi lô bàn lãi $2$ triệu đồng, mỗi lô ghế lãi $5$ triệu đồng. Mỗi tổ không làm đồng thời hai loại sản phẩm, tổ I làm không quá $28$ giờ mỗi ngày, tổ II làm không quá $9$ giờ mỗi ngày và mọi sản phẩm đều bán hết. Hỏi trong một ngày nên sản xuất bao nhiêu lô mỗi loại để lãi lớn nhất? (Điền số tiền lãi lớn nhất, đơn vị triệu đồng.)", "fig": "", "t": "num", "a": "17", "st": [{"s": "$4x+4y\\le28$, $x+3y\\le9$, $L=2x+5y$", "d": "Gọi số lô bàn và số lô ghế sản xuất trong ngày là $x$, $y$ ($x,y\\in\\mathbb{N}$). Ta có $4x+4y\\le28$, $x+3y\\le9$; tiền lãi $L=2x+5y$ (triệu đồng)."}, {"s": "$8L\\le136$", "d": "Tìm $a,b\\ge0$ để $a(4x+4y)+b(x+3y)=8(2x+5y)$: $4a+b=16$, $4a+3b=40$, được $a=1$, $b=12$. Khi đó $8L=(4x+4y)+12(x+3y)\\le1\\cdot28+12\\cdot9=136$, nên $L\\le17$."}, {"s": "$x=6$, $y=1$, $L=17$", "d": "Dấu bằng khi $4x+4y=28$ và $x+3y=9$, tức là $x=6$, $y=1$ (là số tự nhiên, thoả mãn). Khi đó $L=17$."}], "kl": "Nên sản xuất $6$ lô bàn và $1$ lô ghế; lãi lớn nhất là $17$ triệu đồng."}]}];
  const G=window.GAME_DE=window.GAME_DE||{};const CHO=window.VGTT_CHO=window.VGTT_CHO||{};const K="9";
  DS.forEach(x=>{const g=r=>mk(x,r);g.tag=x.tag;const c=x.c;
    if(G[K]&&G[K][c])G[K][c].lv[x.lv].push(g);else(CHO[K+"|"+c]=CHO[K+"|"+c]||[]).push({lv:x.lv,g});});
})();
