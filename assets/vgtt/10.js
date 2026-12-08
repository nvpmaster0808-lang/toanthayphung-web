/* Vạn Giới Toán Tiên – gói câu hỏi mở rộng LỚP 10 (Linh Tiêu Giới)
   Chương I. Mệnh đề và tập hợp; Chương III. Hệ thức lượng trong tam giác (SGK Kết nối tri thức 10) */
(function () {
  "use strict";
  const { R, RN, P, SH, F, Fv, M, PL, par, uniq } = window.VGH;
  const RR = "\\mathbb R", ZZ = "\\mathbb Z", NN = "\\mathbb N";
  const iv = (l, a, b, r) => (l ? "[" : "(") + a + "; " + b + (r ? "]" : ")");
  /* ======================= CHƯƠNG I ======================= */
  const L0 = [
    [ // 1. mệnh đề
      r => { const it = P(r, [["“" + P(r, [2, 3, 5, 7, 11, 13]) + " là số nguyên tố.”", true], ["“Hôm nay trời đẹp quá!”", false], ["“" + R(r, 2, 9) + " + x = " + R(r, 10, 20) + ".”", false], ["“Bạn đã làm bài tập chưa?”", false], ["“" + R(r, 10, 30) + " là số chẵn.”", true], ["“Hà Nội là thủ đô của Việt Nam.”", true]]);
        return { t: "tf", q: `Câu ${it[0]} là một **mệnh đề**.`, a: it[1],
          lg: `Bước 1: Mệnh đề là câu khẳng định có tính đúng hoặc sai xác định; câu hỏi, câu cảm thán, câu chứa biến chưa xác định không phải mệnh đề.\nKết luận: Khẳng định ${it[1] ? "ĐÚNG" : "SAI"}.` }; },
      r => { const n = R(r, 10, 99), k = P(r, [2, 3, 5, 9]); const tr = n % k === 0;
        return { t: "tf", q: `Mệnh đề “${M(n)} chia hết cho ${M(k)}” là mệnh đề đúng.`, a: tr,
          lg: `Bước 1: ${M(n + " = " + k + " \\cdot " + Math.floor(n / k) + " + " + (n % k))}.\nKết luận: Khẳng định ${tr ? "ĐÚNG" : "SAI"}.` }; }
    ],
    [ // 2. lượng từ
      r => { const a = R(r, 1, 9), k = P(r, [0, 1, 2, 3]);
        const st = [[`\\forall x \\in ${RR},\\ x^2 + ${a} > 0`, true], [`\\exists x \\in ${RR},\\ x^2 = -${a}`, false], [`\\forall x \\in ${RR},\\ x^2 > ${a}`, false], [`\\exists n \\in ${NN},\\ n^2 = ${a * a}`, true]][k];
        return { t: "tf", q: `Mệnh đề ${M(st[0])} đúng hay sai?`, a: st[1],
          lg: `Bước 1: ${[`Với mọi ${M("x")}: ${M("x^2 \\ge 0")} nên ${M("x^2 + " + a + " \\ge " + a + " > 0")}.`, `${M("x^2 \\ge 0 > -" + a)} nên không có ${M("x")} nào thỏa.`, `Phản ví dụ ${M("x = 0")}: ${M("0 > " + a)} sai.`, `Chọn ${M("n = " + a)}: ${M(a + "^2 = " + a * a)}.`][k]}\nKết luận: Mệnh đề ${st[1] ? "ĐÚNG" : "SAI"}.` }; },
      r => { const n = R(r, 2, 6); return { t: "tf", q: `Mệnh đề “${M("\\exists x \\in " + ZZ + ",\\ " + n + "x = 1")}” đúng hay sai?`, a: false,
        lg: `Bước 1: ${M(n + "x = 1")} khi ${M("x = \\dfrac 1" + n)} không phải số nguyên.\nKết luận: Mệnh đề SAI.` }; }
    ],
    [ // 3. phủ định
      r => { const a = R(r, 1, 9); const good = M(`\\exists x \\in ${RR},\\ x^2 + ${a} \\le 0`);
        return { t: "mc", q: `Mệnh đề phủ định của ${M(`\\forall x \\in ${RR},\\ x^2 + ${a} > 0`)} là`, a: good, d: [M(`\\exists x \\in ${RR},\\ x^2 + ${a} > 0`), M(`\\forall x \\in ${RR},\\ x^2 + ${a} \\le 0`), M(`\\exists x \\in ${RR},\\ x^2 + ${a} < 0`)],
          lg: `Bước 1: Phủ định của “${M("\\forall x, P(x)")}” là “${M("\\exists x, \\overline{P(x)}")}”.\nBước 2: Phủ định của “${M(">")}” là “${M("\\le")}”.\nKết luận: ${good}.` }; },
      r => { const a = R(r, 2, 9); const good = M(`\\forall n \\in ${NN},\\ n^2 \\ne ${a}n`);
        return { t: "mc", q: `Mệnh đề phủ định của ${M(`\\exists n \\in ${NN},\\ n^2 = ${a}n`)} là`, a: good, d: [M(`\\exists n \\in ${NN},\\ n^2 \\ne ${a}n`), M(`\\forall n \\in ${NN},\\ n^2 = ${a}n`), M(`\\forall n \\notin ${NN},\\ n^2 \\ne ${a}n`)],
          lg: `Bước 1: Phủ định của “${M("\\exists")}” là “${M("\\forall")}”, của “${M("=")}” là “${M("\\ne")}”.\nKết luận: ${good}.` }; }
    ],
    [ // 4. liệt kê, số phần tử
      r => { const a = RN(r, -6, 3), b = a + R(r, 3, 9), lc = r() < 0.5, rc = r() < 0.5; const n = (b - a + 1) - (lc ? 0 : 1) - (rc ? 0 : 1);
        return { t: "num", q: `Tập hợp ${M(`A = \\{x \\in ${ZZ} \\mid ${a} ${lc ? "\\le" : "<"} x ${rc ? "\\le" : "<"} ${b}\\}`)} có bao nhiêu phần tử?`, a: n,
          lg: `Bước 1: Liệt kê: ${M("A = \\{" + Array.from({ length: n }, (_, i) => a + (lc ? 0 : 1) + i).join("; ") + "\\}")}.\nKết luận: ${n} phần tử.` }; },
      r => { const p = R(r, 1, 4), q = p + R(r, 1, 3); const roots = [-q, -p, p, q]; // (x²-p²)(x²-q²)=0
        return { t: "num", q: `Tập hợp ${M(`B = \\{x \\in ${ZZ} \\mid (x^2 - ${p * p})(x^2 - ${q * q}) = 0\\}`)} có bao nhiêu phần tử?`, a: 4,
          lg: `Bước 1: ${M("x^2 = " + p * p)} hoặc ${M("x^2 = " + q * q)}.\nBước 2: ${M("B = \\{" + roots.join("; ") + "\\}")}.\nKết luận: 4 phần tử.` }; }
    ],
    [ // 5. tập con
      r => { const n = R(r, 2, 6); return { t: "num", q: `Một tập hợp có ${M(n)} phần tử thì có bao nhiêu tập con?`, a: 2 ** n,
        lg: `Bước 1: Tập có ${M("n")} phần tử có ${M("2^n")} tập con (kể cả ${M("\\varnothing")} và chính nó).\nKết luận: ${M("2^{" + n + "} = " + 2 ** n)}.` }; },
      r => { const n = R(r, 3, 6), k = R(r, 1, n - 1); return { t: "num", q: `Cho ${M("A = \\{" + Array.from({ length: n }, (_, i) => i + 1).join("; ") + "\\}")}. Có bao nhiêu tập ${M("X")} thỏa ${M("\\{" + Array.from({ length: k }, (_, i) => i + 1).join("; ") + "\\} \\subset X \\subset A")}?`, a: 2 ** (n - k),
        lg: `Bước 1: ${M("X")} bắt buộc chứa ${k} phần tử đầu; mỗi phần tử còn lại (${n - k} phần tử) có thể có hoặc không.\nKết luận: ${M("2^{" + (n - k) + "} = " + 2 ** (n - k))} tập.` }; }
    ],
    [ // 6. giao, hợp khoảng
      r => { const a = RN(r, -8, 0), b = a + R(r, 3, 8), c = RN(r, a + 1, b - 1), d = b + R(r, 1, 6); const good = M("A \\cap B = " + iv(false, c, b, false));
        return { t: "mc", q: `Cho ${M("A = " + iv(true, a, b, false))} và ${M("B = " + iv(false, c, d, true))}. Tìm ${M("A \\cap B")}.`, a: good, d: [M("A \\cap B = " + iv(true, c, b, true)), M("A \\cap B = " + iv(true, a, d, true)), M("A \\cap B = " + iv(false, c, b, true)), M("A \\cap B = " + iv(true, a, c, false))],
          lg: `Bước 1: Biểu diễn trên trục số: ${M("A = " + iv(true, a, b, false))}, ${M("B = " + iv(false, c, d, true))}.\nBước 2: Phần chung: lớn hơn ${c} (không lấy ${c}) và nhỏ hơn ${b} (không lấy ${b}).\nKết luận: ${good}.` }; },
      r => { const a = RN(r, -8, 0), b = a + R(r, 3, 8), c = RN(r, a + 1, b - 1), d = b + R(r, 1, 6); const good = M("A \\cup B = " + iv(true, a, d, true));
        return { t: "mc", q: `Cho ${M("A = " + iv(true, a, b, false))} và ${M("B = " + iv(false, c, d, true))}. Tìm ${M("A \\cup B")}.`, a: good, d: [M("A \\cup B = " + iv(false, c, b, false)), M("A \\cup B = " + iv(false, a, d, false)), M("A \\cup B = " + iv(true, a, d, false)), M("A \\cup B = " + iv(false, a, d, true))],
          lg: `Bước 1: Hợp gồm mọi phần tử thuộc ${M("A")} hoặc ${M("B")}: từ ${a} (lấy ${a}) đến ${d} (lấy ${d}).\nKết luận: ${good}.` }; }
    ],
    [ // 7. hiệu, phần bù
      r => { const a = RN(r, -9, 9), cl = r() < 0.5; const good = M(`C_{${RR}}A = (-\\infty; ${a}${cl ? ")" : "]"}`);
        return { t: "mc", q: `Cho ${M("A = " + (cl ? "[" : "(") + a + "; +\\infty)")}. Tìm ${M(`C_{${RR}}A`)}.`, a: good, d: [M(`C_{${RR}}A = (-\\infty; ${a}${cl ? "]" : ")"}`), M(`C_{${RR}}A = (${a}; +\\infty)`), M(`C_{${RR}}A = [${a}; +\\infty)`), M(`C_{${RR}}A = (-\\infty; ${-a}${cl ? ")" : "]"}`)].filter(x => x !== good).slice(0, 4),
          lg: `Bước 1: ${M(`C_{${RR}}A = ${RR} \\setminus A`)} gồm các số thực không thuộc ${M("A")}.\nBước 2: ${cl ? M("x < " + a) : M("x \\le " + a)}.\nKết luận: ${good}.` }; },
      r => { const a = RN(r, -6, 2), b = a + R(r, 4, 9), c = RN(r, a + 1, b - 1); const good = M("A \\setminus B = " + iv(true, a, c, false));
        return { t: "mc", q: `Cho ${M("A = " + iv(true, a, b, true))} và ${M("B = [" + c + "; +\\infty)")}. Tìm ${M("A \\setminus B")}.`, a: good, d: [M("A \\setminus B = " + iv(true, a, c, true)), M("A \\setminus B = " + iv(true, c, b, true)), M("A \\setminus B = " + iv(false, a, c, false))],
          lg: `Bước 1: ${M("A \\setminus B")} gồm các phần tử thuộc ${M("A")} nhưng không thuộc ${M("B")}, tức ${M(a + " \\le x < " + c)}.\nKết luận: ${good}.` }; }
    ],
    [ // 8. biểu đồ Ven
      r => { const ab = R(r, 3, 12), a = ab + R(r, 5, 20), b = ab + R(r, 5, 20), none = R(r, 0, 8); const tot = a + b - ab + none;
        return { t: "num", q: `Lớp 10A có ${M(tot)} học sinh, trong đó ${M(a)} bạn thích Toán, ${M(b)} bạn thích Văn và ${M(none)} bạn không thích môn nào trong hai môn. Hỏi có bao nhiêu bạn thích **cả hai** môn?`, a: ab,
          lg: `Bước 1: Số bạn thích ít nhất một môn: ${M(tot + " - " + none + " = " + (tot - none))}.\nBước 2: ${M("n(T \\cup V) = n(T) + n(V) - n(T \\cap V)")}, nên ${M("n(T \\cap V) = " + a + " + " + b + " - " + (tot - none) + " = " + ab)}.\nKết luận: ${ab} bạn.` }; },
      r => { const ab = R(r, 2, 10), a = ab + R(r, 3, 15), b = ab + R(r, 3, 15);
        return { t: "num", q: `Trong một nhóm, ${M(a)} người biết tiếng Anh, ${M(b)} người biết tiếng Pháp, ${M(ab)} người biết cả hai thứ tiếng; ai cũng biết ít nhất một thứ tiếng. Nhóm có bao nhiêu người?`, a: a + b - ab,
          lg: `Bước 1: ${M("n(A \\cup P) = n(A) + n(P) - n(A \\cap P)")}.\nBước 2: ${M(a + " + " + b + " - " + ab + " = " + (a + b - ab))}.\nKết luận: ${a + b - ab} người.` }; }
    ],
    [ // 9. đếm số nguyên trong phép toán tập hợp
      r => { const a = RN(r, -9, 0), b = a + R(r, 4, 10), c = RN(r, a + 1, b - 1), d = b + R(r, 1, 6); 
        return { t: "num", q: `Cho ${M("A = " + iv(true, a, b, true))} và ${M("B = " + iv(false, c, d, false))}. Tập ${M("A \\cap B")} có bao nhiêu số nguyên?`, a: b - c,
          lg: `Bước 1: ${M("A \\cap B = " + iv(false, c, b, true))}.\nBước 2: Các số nguyên ${M("x")} với ${M(c + " < x \\le " + b)}: từ ${c + 1} đến ${b}, có ${M(b + " - " + par(c) + " = " + (b - c))} số.\nKết luận: ${b - c}.` }; },
      r => { const a = RN(r, -9, 0), b = a + R(r, 2, 6), c = b + R(r, 0, 3), d = c + R(r, 2, 6); const cnt = (b - a + 1) + (d - c + 1) - (c === b ? 1 : 0);
        return { t: "num", q: `Cho ${M("A = [" + a + "; " + b + "]")} và ${M("B = [" + c + "; " + d + "]")}. Tập ${M("A \\cup B")} có bao nhiêu số nguyên?`, a: cnt,
          lg: `Bước 1: ${M("A")} có ${b - a + 1} số nguyên, ${M("B")} có ${d - c + 1} số nguyên${c === b ? "; hai tập chung số " + b : "; hai tập không có số nguyên chung"}.\nKết luận: ${cnt}.` }; }
    ],
    [ // 10. tham số (điểm 10)
      r => { const a = RN(r, -10, 0), k = R(r, 1, 5), b = a + k + R(r, 2, 8); const cnt = b - k - a + 1;
        return { t: "num", q: `Có bao nhiêu số nguyên ${M("m")} để ${M("[m; m + " + k + "] \\subset [" + a + "; " + b + "]")}?`, a: cnt,
          lg: `Bước 1: ${M("[m; m + " + k + "] \\subset [" + a + "; " + b + "] \\Leftrightarrow \\begin{cases} m \\ge " + a + " \\\\ m + " + k + " \\le " + b + " \\end{cases} \\Leftrightarrow " + a + " \\le m \\le " + (b - k))}.\nBước 2: Số giá trị nguyên: ${M((b - k) + " - " + par(a) + " + 1 = " + cnt)}.\nKết luận: ${cnt}.` }; },
      r => { const a = RN(r, -5, 5), k = R(r, 2, 5);
        return { t: "num", q: `Cho ${M("A = (m; m + " + k + ")")} và ${M("B = [" + a + "; +\\infty)")}. Tìm số nguyên ${M("m")} **lớn nhất** để ${M("A \\cap B = \\varnothing")}.`, a: a - k,
          lg: `Bước 1: ${M("A \\cap B = \\varnothing \\Leftrightarrow m + " + k + " \\le " + a + " \\Leftrightarrow m \\le " + (a - k))}.\nKết luận: ${M("m = " + (a - k))}.` }; }
    ]
  ];
  const BAO0 = ["Phủ định của $\\forall x, P(x)$ là $\\exists x, \\overline{P(x)}$ và ngược lại",
    "Tập có $n$ phần tử có $2^n$ tập con",
    "$n(A \\cup B) = n(A) + n(B) - n(A \\cap B)$",
    "Giao, hợp, hiệu các khoảng: biểu diễn lên trục số rồi đọc kết quả, chú ý đầu mút ngoặc vuông/tròn",
    "$[m; m + k] \\subset [a; b] \\Leftrightarrow a \\le m$ và $m + k \\le b$"];

  /* ======================= CHƯƠNG III ======================= */
  const S3 = "\\dfrac{\\sqrt3}{2}", S2 = "\\dfrac{\\sqrt2}{2}", H = "\\dfrac12";
  const TB = { // góc: [sin, cos, tan]
    0: ["0", "1", "0"], 30: [H, S3, "\\dfrac{\\sqrt3}{3}"], 45: [S2, S2, "1"], 60: [S3, H, "\\sqrt3"], 90: ["1", "0", null],
    120: [S3, "-" + H, "-\\sqrt3"], 135: [S2, "-" + S2, "-1"], 150: [H, "-" + S3, "-\\dfrac{\\sqrt3}{3}"], 180: ["0", "-1", "0"] };
  const VALS = ["0", "1", "-1", H, "-" + H, S2, "-" + S2, S3, "-" + S3, "\\sqrt3", "-\\sqrt3", "\\dfrac{\\sqrt3}{3}"];
  const TRI = [[3, 4, 5, 6], [5, 12, 13, 30], [6, 8, 10, 24], [13, 14, 15, 84], [5, 5, 6, 12], [5, 5, 8, 12], [10, 13, 13, 60], [9, 10, 17, 36], [7, 15, 20, 42]];
  const T60 = [[3, 8, 7], [5, 8, 7], [8, 15, 13], [7, 15, 13], [5, 21, 19], [16, 21, 19]];   // c² = a² + b² − ab
  const T120 = [[3, 5, 7], [7, 8, 13], [5, 16, 19], [11, 24, 31], [9, 56, 61]];            // c² = a² + b² + ab
  const L2 = [
    [ // 1. GTLG góc đặc biệt
      r => { const g = P(r, [30, 45, 60, 120, 135, 150, 180]), f = R(r, 0, 2); const fn = ["\\sin", "\\cos", "\\tan"][f]; const v = TB[g][f]; const good = M(v);
        return { t: "mc", q: `Giá trị của ${M(fn + " " + g + "^\\circ")} bằng`, a: good, d: SH(r, uniq(good, VALS.map(M))).slice(0, 3),
          lg: `Bước 1: ${g > 90 ? M(fn + " " + g + "^\\circ = " + (f === 0 ? "" : "-") + fn + " " + (180 - g) + "^\\circ") + " (hai góc bù nhau)." : "Tra bảng giá trị lượng giác của góc đặc biệt."}\nKết luận: ${M(fn + " " + g + "^\\circ = " + v)}.` }; },
      r => { const g = P(r, [30, 45, 60]); const tr = r() < 0.5; const st = tr ? `\\sin ${180 - g}^\\circ = \\sin ${g}^\\circ` : `\\cos ${180 - g}^\\circ = \\cos ${g}^\\circ`;
        return { t: "tf", q: `${M(st)}.`, a: tr,
          lg: `Bước 1: Với hai góc bù nhau: ${M("\\sin(180^\\circ - \\alpha) = \\sin\\alpha")}, ${M("\\cos(180^\\circ - \\alpha) = -\\cos\\alpha")}.\nKết luận: Khẳng định ${tr ? "ĐÚNG" : "SAI"}.` }; }
    ],
    [ // 2. hệ thức cơ bản
      r => { const [p, q, h] = P(r, [[3, 5, 4], [4, 5, 3], [5, 13, 12], [12, 13, 5], [8, 17, 15], [15, 17, 8]]); // sinα = p/q, α tù
        return { t: "num", q: `Cho ${M("90^\\circ < \\alpha < 180^\\circ")} và ${M("\\sin\\alpha = \\dfrac{" + p + "}{" + q + "}")}. Tính ${M("\\cos\\alpha")} (ghi phân số dạng a/b).`, a: Fv(-h, q),
          lg: `Bước 1: ${M("\\cos^2\\alpha = 1 - \\sin^2\\alpha = 1 - \\dfrac{" + p * p + "}{" + q * q + "} = \\dfrac{" + h * h + "}{" + q * q + "}")}.\nBước 2: Góc tù nên ${M("\\cos\\alpha < 0")}.\nKết luận: ${M("\\cos\\alpha = -\\dfrac{" + h + "}{" + q + "}")}.` }; },
      r => { const [p, q] = P(r, [[1, 2], [1, 3], [2, 3], [3, 4], [2, 5], [3, 5]]);
        return { t: "num", q: `Cho ${M("\\cos\\alpha = \\dfrac{" + p + "}{" + q + "}")}. Tính ${M("\\cos(180^\\circ - \\alpha)")} (ghi phân số dạng a/b).`, a: Fv(-p, q),
          lg: `Bước 1: ${M("\\cos(180^\\circ - \\alpha) = -\\cos\\alpha")}.\nKết luận: ${M("-\\dfrac{" + p + "}{" + q + "}")}.` }; }
    ],
    [ // 3. định lí côsin – tính cạnh
      r => { const b = R(r, 2, 9), c = R(r, 2, 9), g = P(r, [60, 120]); const a2 = b * b + c * c + (g === 60 ? -1 : 1) * b * c;
        return { t: "num", q: `Tam giác ${M("ABC")} có ${M("AB = " + c)}, ${M("AC = " + b)}, ${M("\\widehat{A} = " + g + "^\\circ")}. Tính ${M("BC^2")}.`, a: a2,
          lg: `Bước 1: Định lí côsin: ${M("BC^2 = AB^2 + AC^2 - 2 \\cdot AB \\cdot AC \\cdot \\cos A")}.\nBước 2: ${M("BC^2 = " + c * c + " + " + b * b + " - 2 \\cdot " + c + " \\cdot " + b + " \\cdot " + (g === 60 ? "\\dfrac12" : "\\left(-\\dfrac12\\right)") + " = " + a2)}.\nKết luận: ${M("BC^2 = " + a2)}.` }; },
      r => { const [a, b, c] = P(r, T60), k = R(r, 1, 3);
        return { t: "num", q: `Tam giác ${M("ABC")} có ${M("CA = " + a * k)}, ${M("CB = " + b * k)}, ${M("\\widehat{C} = 60^\\circ")}. Tính độ dài ${M("AB")}.`, a: c * k,
          lg: `Bước 1: ${M("AB^2 = CA^2 + CB^2 - 2 \\cdot CA \\cdot CB \\cdot \\cos 60^\\circ = " + (a * k) ** 2 + " + " + (b * k) ** 2 + " - " + a * b * k * k + " = " + (c * k) ** 2)}.\nKết luận: ${M("AB = " + c * k)}.` }; }
    ],
    [ // 4. định lí côsin – tính góc
      r => { const g = P(r, [60, 120]); const [a, b, c] = P(r, g === 60 ? T60 : T120), k = R(r, 1, 2); const good = M(g + "^\\circ");
        return { t: "mc", q: `Tam giác có ba cạnh ${M(a * k)}, ${M(b * k)}, ${M(c * k)}. Góc đối diện cạnh ${M(c * k)} bằng`, a: good, d: uniq(good, ["30^\\circ", "45^\\circ", "60^\\circ", "120^\\circ", "150^\\circ"].map(M)).slice(0, 4),
          lg: `Bước 1: ${M("\\cos C = \\dfrac{a^2 + b^2 - c^2}{2ab} = \\dfrac{" + (a * k) ** 2 + " + " + (b * k) ** 2 + " - " + (c * k) ** 2 + "}{2 \\cdot " + a * k + " \\cdot " + b * k + "} = " + (g === 60 ? "\\dfrac12" : "-\\dfrac12"))}.\nKết luận: ${M("C = " + g + "^\\circ")}.` }; },
      r => { const a = R(r, 3, 12), b = R(r, 3, 12); const c = R(r, Math.abs(a - b) + 1, a + b - 1); const s = a * a + b * b - c * c; const kind = s > 0 ? "nhọn" : s === 0 ? "vuông" : "tù";
        const ask = P(r, ["nhọn", "vuông", "tù"]);
        return { t: "tf", q: `Xét tam giác có các cạnh ${M(a)}, ${M(b)}, ${M(c)}: góc đối diện cạnh ${M(c)} là góc **${ask}**.`, a: kind === ask,
          lg: `Bước 1: Dấu của ${M("\\cos C")} cùng dấu với ${M("a^2 + b^2 - c^2 = " + a * a + " + " + b * b + " - " + c * c + " = " + s)}.\nBước 2: ${s > 0 ? "Dương nên góc nhọn" : s === 0 ? "Bằng 0 nên góc vuông" : "Âm nên góc tù"}.\nKết luận: Khẳng định ${kind === ask ? "ĐÚNG" : "SAI"}.` }; }
    ],
    [ // 5. định lí sin – bán kính ngoại tiếp
      r => { const a = R(r, 2, 20), g = P(r, [30, 150, 90]); const Rv = g === 90 ? Fv(a, 2) : String(a);
        return { t: "num", q: `Tam giác ${M("ABC")} có ${M("BC = " + a)}, ${M("\\widehat{A} = " + g + "^\\circ")}. Tính bán kính ${M("R")} của đường tròn ngoại tiếp (ghi phân số dạng a/b nếu cần).`, a: Rv,
          lg: `Bước 1: Định lí sin: ${M("\\dfrac{BC}{\\sin A} = 2R")}.\nBước 2: ${M("R = \\dfrac{" + a + "}{2\\sin " + g + "^\\circ} = \\dfrac{" + a + "}{2 \\cdot " + (g === 90 ? "1" : "\\tfrac12") + "}")}.\nKết luận: ${M("R = " + F(...(g === 90 ? [a, 2] : [a, 1])))}.` }; },
      r => { const k = R(r, 2, 9); return { t: "num", q: `Tam giác ${M("ABC")} có ${M("BC = " + k + "\\sqrt3")}, ${M("\\widehat{A} = 60^\\circ")}. Tính bán kính ${M("R")} đường tròn ngoại tiếp.`, a: k,
        lg: `Bước 1: ${M("2R = \\dfrac{BC}{\\sin 60^\\circ} = \\dfrac{" + k + "\\sqrt3}{\\tfrac{\\sqrt3}{2}} = " + 2 * k)}.\nKết luận: ${M("R = " + k)}.` }; }
    ],
    [ // 6. diện tích ½bc sinA
      r => { const b = R(r, 2, 12), c = R(r, 2, 12), g = P(r, [30, 150, 90]); const S = g === 90 ? Fv(b * c, 2) : Fv(b * c, 4);
        return { t: "num", q: `Tam giác ${M("ABC")} có ${M("AB = " + c)}, ${M("AC = " + b)}, ${M("\\widehat{A} = " + g + "^\\circ")}. Tính diện tích tam giác (ghi phân số dạng a/b nếu cần).`, a: S,
          lg: `Bước 1: ${M("S = \\dfrac12 \\cdot AB \\cdot AC \\cdot \\sin A = \\dfrac12 \\cdot " + c + " \\cdot " + b + " \\cdot " + (g === 90 ? "1" : "\\dfrac12"))}.\nKết luận: ${M("S = " + (g === 90 ? F(b * c, 2) : F(b * c, 4)))}.` }; },
      r => { const b = R(r, 2, 10), c = R(r, 2, 10); const k = 2 * R(r, 1, 6);
        return { t: "num", q: `Tam giác ${M("ABC")} có ${M("AB = " + c)}, ${M("AC = " + k * b)}, ${M("\\widehat{A} = 60^\\circ")}. Biết diện tích bằng ${M("m\\sqrt3")}. Tìm ${M("m")}.`, a: c * k * b / 4,
          lg: `Bước 1: ${M("S = \\dfrac12 \\cdot " + c + " \\cdot " + k * b + " \\cdot \\dfrac{\\sqrt3}{2} = \\dfrac{" + c * k * b + "\\sqrt3}{4}")}.\nKết luận: ${M("m = " + F(c * k * b, 4))}.` }; }
    ],
    [ // 7. Heron
      r => { const [a, b, c, S] = P(r, TRI), k = R(r, 1, 3); const p = (a + b + c) * k / 2;
        return { t: "num", q: `Tính diện tích tam giác có ba cạnh ${M(a * k)}, ${M(b * k)}, ${M(c * k)}.`, a: S * k * k,
          lg: `Bước 1: Nửa chu vi ${M("p = \\dfrac{" + a * k + " + " + b * k + " + " + c * k + "}{2} = " + p)}.\nBước 2: Công thức Heron: ${M("S = \\sqrt{p(p - a)(p - b)(p - c)} = \\sqrt{" + p + " \\cdot " + (p - a * k) + " \\cdot " + (p - b * k) + " \\cdot " + (p - c * k) + "} = " + S * k * k)}.\nKết luận: ${M("S = " + S * k * k)}.` }; },
      r => { const [a, b, c, S] = P(r, TRI); const h = Fv(2 * S, a);
        return { t: "num", q: `Tam giác có ba cạnh ${M("a = " + a)}, ${M("b = " + b)}, ${M("c = " + c)}. Tính đường cao ${M("h_a")} (ghi phân số dạng a/b nếu cần).`, a: h,
          lg: `Bước 1: Heron: ${M("S = " + S)}.\nBước 2: ${M("h_a = \\dfrac{2S}{a} = \\dfrac{" + 2 * S + "}{" + a + "} = " + F(2 * S, a))}.\nKết luận: ${M("h_a = " + F(2 * S, a))}.` }; }
    ],
    [ // 8. bán kính nội tiếp, ngoại tiếp
      r => { const [a, b, c, S] = P(r, TRI), k = R(r, 1, 2); const p2 = (a + b + c) * k; // p = p2/2 ; r = S k² / p = 2Sk²/p2
        return { t: "num", q: `Tính bán kính đường tròn **nội tiếp** tam giác có ba cạnh ${M(a * k)}, ${M(b * k)}, ${M(c * k)} (ghi phân số dạng a/b nếu cần).`, a: Fv(2 * S * k * k, p2),
          lg: `Bước 1: ${M("p = " + F(p2, 2))}, ${M("S = " + S * k * k)} (Heron).\nBước 2: ${M("r = \\dfrac Sp = " + F(2 * S * k * k, p2))}.\nKết luận: ${M("r = " + F(2 * S * k * k, p2))}.` }; },
      r => { const [a, b, c, S] = P(r, TRI); return { t: "num", q: `Tính bán kính đường tròn **ngoại tiếp** tam giác có ba cạnh ${M(a)}, ${M(b)}, ${M(c)} (ghi phân số dạng a/b nếu cần).`, a: Fv(a * b * c, 4 * S),
        lg: `Bước 1: ${M("S = " + S)} (Heron).\nBước 2: ${M("R = \\dfrac{abc}{4S} = \\dfrac{" + a * b * c + "}{" + 4 * S + "} = " + F(a * b * c, 4 * S))}.\nKết luận: ${M("R = " + F(a * b * c, 4 * S))}.` }; }
    ],
    [ // 9. đường trung tuyến
      r => { const a = R(r, 2, 12), b = R(r, 2, 12); let c = R(r, Math.abs(a - b) + 1, a + b - 1); const m2 = Fv(2 * b * b + 2 * c * c - a * a, 4);
        return { t: "num", q: `Tam giác ${M("ABC")} có ${M("BC = " + a)}, ${M("CA = " + b)}, ${M("AB = " + c)}. Tính ${M("m_a^2")} (bình phương độ dài trung tuyến kẻ từ ${M("A")}, ghi phân số dạng a/b nếu cần).`, a: m2,
          lg: `Bước 1: ${M("m_a^2 = \\dfrac{2b^2 + 2c^2 - a^2}{4} = \\dfrac{" + 2 * b * b + " + " + 2 * c * c + " - " + a * a + "}{4}")}.\nKết luận: ${M("m_a^2 = " + F(2 * b * b + 2 * c * c - a * a, 4))}.` }; },
      r => { const m = R(r, 2, 9), a = 2 * R(r, 1, 6); const s = 2 * m * m + a * a / 2; // b² + c² = 2m² + a²/2
        return { t: "num", q: `Tam giác ${M("ABC")} có ${M("BC = " + a)} và trung tuyến ${M("AM = " + m)}. Tính ${M("AB^2 + AC^2")}.`, a: s,
          lg: `Bước 1: ${M("AM^2 = \\dfrac{2(AB^2 + AC^2) - BC^2}{4}")}.\nBước 2: ${M("AB^2 + AC^2 = \\dfrac{4AM^2 + BC^2}{2} = \\dfrac{" + 4 * m * m + " + " + a * a + "}{2} = " + s)}.\nKết luận: ${s}.` }; }
    ],
    [ // 10. thực tế (điểm 10)
      r => { const [a, b, c] = P(r, T120), k = P(r, [10, 20, 50]);
        return { t: "num", q: `Để đo khoảng cách giữa hai điểm ${M("A")}, ${M("B")} ở hai bờ hồ, người ta chọn điểm ${M("C")} sao cho ${M("CA = " + a * k)} m, ${M("CB = " + b * k)} m, ${M("\\widehat{ACB} = 120^\\circ")}. Tính ${M("AB")} (m).`, a: c * k,
          lg: `Bước 1: ${M("AB^2 = CA^2 + CB^2 - 2 \\cdot CA \\cdot CB \\cdot \\cos 120^\\circ = " + (a * k) ** 2 + " + " + (b * k) ** 2 + " + " + a * b * k * k)}.\nBước 2: ${M("AB^2 = " + (c * k) ** 2)}.\nKết luận: ${M("AB = " + c * k)} m.` }; },
      r => { const h = R(r, 2, 9) * 10; const k = P(r, [1, 2, 3]); // tháp: từ A nhìn đỉnh góc 30°, tiến lại d đến B nhìn góc 60° → d = 2h/√3 … dùng dạng nguyên: AB = d, chiều cao h = d·√3/2
        const d = 2 * k * 10; return { t: "num", q: `Từ điểm ${M("A")} trên mặt đất nhìn đỉnh tháp với góc nâng ${M("30^\\circ")}; tiến thêm ${M(d)} m về phía tháp đến ${M("B")} thì góc nâng là ${M("60^\\circ")}. Chiều cao tháp là ${M("m\\sqrt3")} (m). Tìm ${M("m")}.`, a: d / 2,
          lg: `Bước 1: Gọi ${M("D")} là đỉnh tháp. Tam giác ${M("ABD")} có ${M("\\widehat{DAB} = 30^\\circ")}, ${M("\\widehat{ABD} = 120^\\circ")}, nên ${M("\\widehat{ADB} = 30^\\circ")}: tam giác cân tại ${M("B")}, ${M("BD = AB = " + d)}.\nBước 2: Chiều cao ${M("h = BD \\cdot \\sin 60^\\circ = " + d + " \\cdot \\dfrac{\\sqrt3}{2} = " + d / 2 + "\\sqrt3")}.\nKết luận: ${M("m = " + d / 2)}.` }; }
    ]
  ];
  const BAO2 = ["$\\sin(180^\\circ - \\alpha) = \\sin\\alpha$, $\\cos(180^\\circ - \\alpha) = -\\cos\\alpha$",
    "Định lí côsin: $a^2 = b^2 + c^2 - 2bc\\cos A$",
    "Định lí sin: $\\dfrac{a}{\\sin A} = \\dfrac{b}{\\sin B} = \\dfrac{c}{\\sin C} = 2R$",
    "$S = \\dfrac12 bc\\sin A = \\sqrt{p(p - a)(p - b)(p - c)} = pr = \\dfrac{abc}{4R}$",
    "Trung tuyến: $m_a^2 = \\dfrac{2b^2 + 2c^2 - a^2}{4}$"];
  const G = window.GAME_DE = window.GAME_DE || {};
  G["10"] = Object.assign(G["10"] || {}, { 0: { ten: "Mệnh đề và tập hợp", lv: L0, bao: BAO0 }, 2: { ten: "Hệ thức lượng trong tam giác", lv: L2, bao: BAO2 } });
})();
/* Vạn Giới Toán Tiên – LỚP 10 · Chương II. Bất phương trình và hệ bất phương trình bậc nhất hai ẩn (SGK Kết nối tri thức 10)
   Cảnh giới 1–3: nhận biết · 4–6: thông hiểu · 7–9: vận dụng · 10: vận dụng cao (điểm 9–10). Mỗi cảnh giới 4 mẫu, mỗi mẫu sinh nhiều câu tương tự. */
(function () {
  "use strict";
  const { R, RN, P, SH, F, Fv, M, PL, par, uniq, SV, lab } = window.VGH;
  const OPS = { "<": "<", "<=": "\\le", ">": ">", ">=": "\\ge" }, NEG = { "<": ">=", "<=": ">", ">": "<=", ">=": "<" };
  const lhs = (a, b) => PL([[a, "x"], [b, "y"]]);
  const bpt = (a, b, op, c) => lhs(a, b) + " " + OPS[op] + " " + c;
  const ok = (a, b, op, c, x, y) => { const v = a * x + b * y; return op === "<" ? v < c : op === "<=" ? v <= c : op === ">" ? v > c : v >= c; };
  const pt = (x, y) => "(" + x + "; " + y + ")";
  const he = arr => "\\begin{cases} " + arr.join(" \\\\ ") + " \\end{cases}";
  const nz = (r, lo, hi) => { let v = 0; while (!v) v = RN(r, lo, hi); return v; };
  /* đỉnh của miền nghiệm (cons: [a,b,c,op] với op "<=" hoặc ">="), toạ độ hữu tỉ {nx, ny, d} */
  function verts(cons) {
    const out = [];
    for (let i = 0; i < cons.length; i++) for (let j = i + 1; j < cons.length; j++) {
      const [a1, b1, c1] = cons[i], [a2, b2, c2] = cons[j], d = a1 * b2 - a2 * b1; if (!d) continue;
      const nx = c1 * b2 - c2 * b1, ny = a1 * c2 - a2 * c1, x = nx / d, y = ny / d;
      if (cons.every(([a, b, c, op]) => { const v = a * x + b * y; return op === "<=" ? v <= c + 1e-9 : v >= c - 1e-9; }) && !out.some(p => Math.abs(p.x - x) < 1e-9 && Math.abs(p.y - y) < 1e-9))
        out.push({ nx: d < 0 ? -nx : nx, ny: d < 0 ? -ny : ny, d: Math.abs(d), x, y });
    }
    return out;
  }
  const vT = p => "(" + F(p.nx, p.d) + "; " + F(p.ny, p.d) + ")";
  const fAt = (A, B, p) => [A * p.nx + B * p.ny, p.d];             // giá trị A x + B y tại đỉnh (tử, mẫu)
  const area2 = ps => { // hai lần diện tích (đa giác lồi) – sắp theo góc
    const cx = ps.reduce((s, p) => s + p.x, 0) / ps.length, cy = ps.reduce((s, p) => s + p.y, 0) / ps.length;
    const q = ps.slice().sort((u, v) => Math.atan2(u.y - cy, u.x - cx) - Math.atan2(v.y - cy, v.x - cx));
    let s = 0; for (let i = 0; i < q.length; i++) { const u = q[i], v = q[(i + 1) % q.length]; s += u.x * v.y - v.x * u.y; } return Math.abs(s);
  };
  /* hình miền nghiệm: tô màu phần thoả mãn mọi bất phương trình; bờ nét đứt nếu bất đẳng thức chặt */
  function figMien(cons, lo, hi, marks) {
    const S = 260 / (hi - lo), X = x => 20 + (x - lo) * S, Y = y => 280 - (y - lo) * S;
    let poly = [[lo, lo], [hi, lo], [hi, hi], [lo, hi]];
    cons.forEach(([a, b, c, op]) => { const s = (op === "<" || op === "<=") ? 1 : -1, f = p => s * (c - a * p[0] - b * p[1]); const o = [];
      for (let i = 0; i < poly.length; i++) { const P0 = poly[i], P1 = poly[(i + 1) % poly.length], f0 = f(P0), f1 = f(P1);
        if (f0 >= 0) o.push(P0); if ((f0 >= 0) !== (f1 >= 0)) { const t = f0 / (f0 - f1); o.push([P0[0] + t * (P1[0] - P0[0]), P0[1] + t * (P1[1] - P0[1])]); } }
      poly = o; });
    let t = "";
    for (let k = lo; k <= hi; k++) t += `<line x1="${X(k)}" y1="${Y(lo)}" x2="${X(k)}" y2="${Y(hi)}" stroke="#e3e9f2"/><line x1="${X(lo)}" y1="${Y(k)}" x2="${X(hi)}" y2="${Y(k)}" stroke="#e3e9f2"/>`;
    if (poly.length > 2) t += `<polygon points="${poly.map(p => X(p[0]).toFixed(1) + "," + Y(p[1]).toFixed(1)).join(" ")}" fill="#22D1FD" fill-opacity=".35"/>`;
    t += `<line x1="${X(lo)}" y1="${Y(0)}" x2="${X(hi) + 6}" y2="${Y(0)}" stroke="#0b1f5c" stroke-width="1.6"/><line x1="${X(0)}" y1="${Y(lo)}" x2="${X(0)}" y2="${Y(hi) - 6}" stroke="#0b1f5c" stroke-width="1.6"/>`;
    t += lab(X(hi) + 4, Y(0) + 16, "x") + lab(X(0) + 12, Y(hi) - 2, "y") + lab(X(0) - 9, Y(0) + 15, "O");
    for (let k = lo; k <= hi; k++) if (k && k % (hi - lo > 10 ? 2 : 1) === 0) t += `<text x="${X(k)}" y="${Y(0) + 14}" font-size="11" text-anchor="middle" fill="#465065">${k}</text><text x="${X(0) - 5}" y="${Y(k) + 4}" font-size="11" text-anchor="end" fill="#465065">${k}</text>`;
    cons.forEach(([a, b, c, op]) => { const pts = [];
      if (b) [lo, hi].forEach(x => { const y = (c - a * x) / b; if (y >= lo - 1e-9 && y <= hi + 1e-9) pts.push([x, y]); });
      if (a) [lo, hi].forEach(y => { const x = (c - b * y) / a; if (x >= lo - 1e-9 && x <= hi + 1e-9) pts.push([x, y]); });
      if (pts.length >= 2) { pts.sort((u, v) => u[0] - v[0] || u[1] - v[1]); const u = pts[0], v = pts[pts.length - 1];
        t += `<line x1="${X(u[0])}" y1="${Y(u[1])}" x2="${X(v[0])}" y2="${Y(v[1])}" stroke="#0b1f5c" stroke-width="2" ${op === "<" || op === ">" ? 'stroke-dasharray="7 5"' : ""}/>`; } });
    (marks || []).forEach(([x, y, n]) => { t += `<circle cx="${X(x)}" cy="${Y(y)}" r="4" fill="#d62828"/>` + lab(X(x) + 10, Y(y) - 6, n, "start"); });
    return SV(300, 300, t);
  }
  const L = [
    [ // 1. NB – khái niệm, nghiệm của BPT
      r => { const a = nz(r, -6, 6), b = nz(r, -6, 6), c = RN(r, -9, 9), op = P(r, ["<", "<=", ">", ">="]); const good = M(bpt(a, b, op, c));
        return { t: "mc", q: "Bất phương trình nào sau đây là bất phương trình **bậc nhất hai ẩn**?", a: good,
          d: [M(PL([[a, "x^2"], [b, "y"]]) + " " + OPS[op] + " " + c), M(PL([[a, "xy"], [b, "y"]]) + " " + OPS[op] + " " + c), M(PL([[a, "x"], [b, "y^2"]]) + " " + OPS[op] + " " + c)],
          lg: `Bước 1: Bất phương trình bậc nhất hai ẩn có dạng ${M("ax + by < c")} (hoặc ${M(">, \\le, \\ge")}), với ${M("a, b")} không đồng thời bằng 0.\nBước 2: Các phương án còn lại chứa ${M("x^2")}, ${M("y^2")} hoặc ${M("xy")}.\nKết luận: ${good}.` }; },
      r => { const a = nz(r, -5, 5), b = nz(r, -5, 5), x = RN(r, -4, 4), y = RN(r, -4, 4), op = P(r, ["<", "<=", ">", ">="]), c = a * x + b * y + P(r, [-2, -1, 0, 1, 2]); const v = a * x + b * y, t = ok(a, b, op, c, x, y);
        return { t: "tf", q: `Cặp số ${M(pt(x, y))} là một nghiệm của bất phương trình ${M(bpt(a, b, op, c))}.`, a: t,
          lg: `Bước 1: Thay ${M("x = " + x + ", y = " + y)} vào vế trái: ${M(a + " \\cdot " + par(x) + " + " + par(b) + " \\cdot " + par(y) + " = " + v)}.\nBước 2: So sánh: ${M(v + " " + OPS[op] + " " + c)} là ${t ? "đúng" : "sai"}.\nKết luận: Khẳng định ${t ? "ĐÚNG" : "SAI"}.` }; },
      r => { const a = nz(r, -5, 5), b = nz(r, -5, 5), op = P(r, ["<", "<=", ">", ">="]), c = RN(r, -8, 8); const ps = SH(r, [[0, 0], [1, 1], [-1, 2], [2, -1], [3, 1], [-2, -3], [1, -2], [0, 3]]).slice(0, 4); const n = ps.filter(p => ok(a, b, op, c, p[0], p[1])).length;
        return { t: "num", q: `Trong các cặp số ${ps.map(p => M(pt(p[0], p[1]))).join(", ")}, có bao nhiêu cặp là nghiệm của ${M(bpt(a, b, op, c))}?`, a: n,
          lg: `Bước 1: Thay từng cặp vào ${M(lhs(a, b))}: ${ps.map(p => M(pt(p[0], p[1]) + " \\to " + (a * p[0] + b * p[1]))).join("; ")}.\nBước 2: So sánh với ${c}: thỏa mãn ${n} cặp.\nKết luận: ${n}.` }; },
      r => { const a = nz(r, -6, 6), b = nz(r, -6, 6), x = RN(r, -5, 5), y = RN(r, -5, 5); const v = a * x + b * y;
        return { t: "fill", q: `Kéo thả số thích hợp vào ô trống. Thay cặp ${M(pt(x, y))} vào biểu thức ${M(lhs(a, b))} ta được giá trị [[1]].`, slots: [String(v)], extra: uniq(String(v), [String(-v), String(a * y + b * x), String(v + 1), String(a * x - b * y)]).slice(0, 3),
          lg: `Bước 1: ${M(a + " \\cdot " + par(x) + " + " + par(b) + " \\cdot " + par(y) + " = " + (a * x) + " + " + par(b * y))}.\nKết luận: ${M(v)}.` }; }
    ],
    [ // 2. NB – điểm thuộc miền nghiệm
      r => { const a = nz(r, -5, 5), b = nz(r, -5, 5), op = P(r, ["<", "<=", ">", ">="]), c = RN(r, -6, 6); const C = SH(r, [[0, 0], [1, 0], [0, 1], [-1, 0], [0, -1], [2, 1], [1, 2], [-2, 1], [1, -2], [-1, -1], [2, -2], [3, 0], [0, -3]]);
        const g = C.find(p => ok(a, b, op, c, p[0], p[1])), bads = C.filter(p => !ok(a, b, op, c, p[0], p[1])).slice(0, 3);
        if (!g || bads.length < 3) return { t: "tf", q: `Điểm ${M("O(0; 0)")} thuộc miền nghiệm của ${M(bpt(2, 3, "<", 6))}.`, a: true, lg: `Bước 1: Thay ${M("O(0;0)")}: ${M("0 < 6")} đúng.\nKết luận: ĐÚNG.` };
        const good = M(pt(g[0], g[1]));
        return { t: "mc", q: `Điểm nào sau đây thuộc miền nghiệm của bất phương trình ${M(bpt(a, b, op, c))}?`, a: good, d: bads.map(p => M(pt(p[0], p[1]))),
          lg: `Bước 1: Thay toạ độ từng điểm vào ${M(lhs(a, b))} rồi so sánh với ${c}.\nBước 2: Tại ${good}: ${M(lhs(a, b) + " = " + (a * g[0] + b * g[1]) + " " + OPS[op] + " " + c)} đúng; các điểm còn lại không thỏa mãn.\nKết luận: ${good}.` }; },
      r => { const a = nz(r, -6, 6), b = nz(r, -6, 6), c = nz(r, -9, 9), op = P(r, ["<", ">"]); const t = op === "<" ? 0 < c : 0 > c;
        return { t: "tf", q: `Miền nghiệm của bất phương trình ${M(bpt(a, b, op, c))} chứa gốc toạ độ ${M("O")}.`, a: t,
          lg: `Bước 1: Thay ${M("O(0; 0)")}: vế trái bằng 0, được ${M("0 " + OPS[op] + " " + c)}.\nBước 2: Bất đẳng thức này ${t ? "đúng" : "sai"}.\nKết luận: Khẳng định ${t ? "ĐÚNG" : "SAI"}.` }; },
      r => { const a = R(r, 1, 6), b = nz(r, -5, 5), y0 = RN(r, -4, 4), c = RN(r, -12, 12); const m = Math.ceil((c - b * y0) / a) - 1; // a m + b y0 < c
        return { t: "num", q: `Tìm số nguyên ${M("m")} **lớn nhất** để cặp ${M(pt("m", y0))} là nghiệm của ${M(bpt(a, b, "<", c))}.`, a: m,
          lg: `Bước 1: Thay vào: ${M(a + "m " + (b * y0 < 0 ? "- " + -b * y0 : "+ " + b * y0) + " < " + c)}\n${M(a + "m < " + (c - b * y0))}\n${M("m < " + F(c - b * y0, a))}.\nBước 2: Số nguyên lớn nhất thỏa mãn là ${m}.\nKết luận: ${M("m = " + m)}.` }; },
      r => { const a = nz(r, -5, 5), b = nz(r, -5, 5), c = nz(r, -12, 12), op = P(r, ["<", "<=", ">", ">="]); const p0 = c > 0 ? "O(0; 0)" : "O(0; 0)"; const inO = ok(a, b, op, c, 0, 0);
        return { t: "order", q: `Kéo thả để sắp xếp đúng thứ tự các bước biểu diễn miền nghiệm của ${M(bpt(a, b, op, c))}:`,
          items: [`Vẽ đường thẳng ${M("d: " + lhs(a, b) + " = " + c)}`, `Lấy điểm ${M(p0)} không nằm trên ${M("d")}, thay vào: ${M("0 " + OPS[op] + " " + c)} ${inO ? "đúng" : "sai"}`, `Miền nghiệm là nửa mặt phẳng bờ ${M("d")} ${inO ? "chứa" : "không chứa"} ${M("O")}${op === "<" || op === ">" ? " (bỏ bờ d)" : " (kể cả bờ d)"}`],
          lg: `Bước 1: Vẽ bờ ${M("d")}.\nBước 2: Thử một điểm không thuộc ${M("d")} (thường là ${M("O")}).\nBước 3: Chọn nửa mặt phẳng theo kết quả thử.\nKết luận: Vẽ bờ → thử điểm → kết luận miền nghiệm.` }; }
    ],
    [ // 3. NB – hệ BPT, đọc hình
      r => { const a = nz(r, -5, 5), b = nz(r, -5, 5), c = RN(r, -9, 9), d = nz(r, -5, 5), e = nz(r, -5, 5), f = RN(r, -9, 9); const good = M(he([bpt(a, b, "<=", c), bpt(d, e, ">", f)]));
        return { t: "mc", q: "Hệ nào sau đây là hệ bất phương trình **bậc nhất hai ẩn**?", a: good,
          d: [M(he([PL([[a, "x^2"], [b, "y"]]) + " \\le " + c, bpt(d, e, ">", f)])), M(he([bpt(a, b, "<=", c), PL([[d, "x"], [e, "y^3"]]) + " > " + f])), M(he([PL([[a, "xy"]]) + " \\le " + c, bpt(d, e, ">", f)]))],
          lg: `Bước 1: Hệ bất phương trình bậc nhất hai ẩn gồm các bất phương trình bậc nhất hai ẩn.\nBước 2: Các hệ còn lại có số hạng ${M("x^2, y^3")} hoặc ${M("xy")}.\nKết luận: ${good}.` }; },
      r => { const x = RN(r, -3, 4), y = RN(r, -3, 4), a = nz(r, -4, 4), b = nz(r, -4, 4), d = nz(r, -4, 4), e = nz(r, -4, 4); const c = a * x + b * y + P(r, [-1, 0, 2]), f = d * x + e * y + P(r, [-2, 0, 1]);
        const t = ok(a, b, "<=", c, x, y) && ok(d, e, ">=", f, x, y);
        return { t: "tf", q: `Điểm ${M("M" + pt(x, y))} thuộc miền nghiệm của hệ ${M(he([bpt(a, b, "<=", c), bpt(d, e, ">=", f)]))}.`, a: t,
          lg: `Bước 1: BPT thứ nhất: ${M((a * x + b * y) + " \\le " + c)} ${ok(a, b, "<=", c, x, y) ? "đúng" : "sai"}.\nBước 2: BPT thứ hai: ${M((d * x + e * y) + " \\ge " + f)} ${ok(d, e, ">=", f, x, y) ? "đúng" : "sai"}.\nBước 3: ${M("M")} thuộc miền nghiệm khi thỏa mãn **cả hai**.\nKết luận: Khẳng định ${t ? "ĐÚNG" : "SAI"}.` }; },
      r => { const [p, q] = P(r, [[2, 3], [3, 2], [4, 2], [2, 4], [4, 3], [3, 4], [5, 2], [2, 5], [6, 3], [3, 6], [5, 4], [4, 5]]); const op = P(r, ["<=", ">=", "<", ">"]); const a = q, b = p, c = p * q; // qx + py = pq qua (p;0), (0;q)
        const good = M(bpt(a, b, op, c));
        return { t: "mc", q: `Phần tô màu trong hình (${op === "<" || op === ">" ? "không kể bờ nét đứt" : "kể cả bờ nét liền"}) là miền nghiệm của bất phương trình nào?`, fig: figMien([[a, b, c, op]], -2, 7), a: good,
          d: [M(bpt(a, b, NEG[op], c)), M(bpt(b, a, op, c)), M(bpt(a, b, op === "<=" ? "<" : op === ">=" ? ">" : op === "<" ? "<=" : ">=", c))],
          lg: `Bước 1: Bờ đi qua ${M(pt(p, 0))} và ${M(pt(0, q))}: ${M("\\dfrac x" + p + " + \\dfrac y" + q + " = 1")}, tức ${M(lhs(a, b) + " = " + c)}.\nBước 2: Bờ ${op === "<" || op === ">" ? "nét đứt nên dấu bất đẳng thức chặt" : "nét liền nên có dấu bằng"}; gốc ${M("O")} ${ok(a, b, op, c, 0, 0) ? "thuộc" : "không thuộc"} phần tô màu.\nKết luận: ${good}.` }; },
      r => { const a = nz(r, -6, 6), k = RN(r, -6, 6) || 2, b = nz(r, -6, 6), c = a * k, op = P(r, ["<", "<=", ">", ">="]);
        return { t: "num", q: `Đường thẳng bờ của miền nghiệm bất phương trình ${M(bpt(a, b, op, c))} cắt trục ${M("Ox")} tại điểm có hoành độ bằng bao nhiêu?`, a: k,
          lg: `Bước 1: Bờ là ${M(lhs(a, b) + " = " + c)}.\nBước 2: Cho ${M("y = 0")}: ${M(a + "x = " + c)}\n${M("x = " + k)}.\nKết luận: ${k}.` }; }
    ],
    [ // 4. TH – hệ có hình, đếm điểm nguyên, lập BPT
      r => { const [p, q] = P(r, [[2, 3], [3, 2], [4, 2], [2, 4], [4, 3], [3, 4], [5, 2], [2, 5], [5, 3], [3, 5], [6, 4]]); const cons = [[1, 0, 0, ">="], [0, 1, 0, ">="], [q, p, p * q, "<="]];
        const good = M(he(["x \\ge 0", "y \\ge 0", bpt(q, p, "<=", p * q)]));
        return { t: "mc", q: "Miền tô màu trong hình (kể cả các cạnh) là miền nghiệm của hệ nào?", fig: figMien(cons, -2, 7), a: good,
          d: [M(he(["x \\ge 0", "y \\ge 0", bpt(q, p, ">=", p * q)])), M(he(["x \\ge 0", "y \\ge 0", bpt(p, q, "<=", p * q)])), M(he(["x \\le 0", "y \\ge 0", bpt(q, p, "<=", p * q)]))],
          lg: `Bước 1: Miền nằm trong góc phần tư thứ nhất: ${M("x \\ge 0, y \\ge 0")}.\nBước 2: Cạnh xiên đi qua ${M(pt(p, 0))}, ${M(pt(0, q))}: ${M(lhs(q, p) + " = " + p * q)}; điểm ${M("O")} thuộc miền nên lấy dấu ${M("\\le")}.\nKết luận: ${good}.` }; },
      r => { const a = nz(r, -5, 5), b = nz(r, -5, 5), c = nz(r, -10, 10), op = P(r, ["<", "<=", ">", ">="]), [x, y] = P(r, [[1, 1], [2, -1], [-1, 3], [3, 2], [-2, -2], [0, 4], [4, 0]]);
        const st = P(r, [0, 1]); const v = a * x + b * y; const t = st === 0 ? ok(a, b, op, c, x, y) === ok(a, b, op, c, 0, 0) : (op === "<=" || op === ">=");
        const q = st === 0 ? `Hai điểm ${M("O(0; 0)")} và ${M("A" + pt(x, y))} cùng thuộc một nửa mặt phẳng (cùng ở trong hoặc cùng ở ngoài miền nghiệm) của ${M(bpt(a, b, op, c))}.` : `Mọi điểm nằm trên đường thẳng ${M(lhs(a, b) + " = " + c)} đều thuộc miền nghiệm của ${M(bpt(a, b, op, c))}.`;
        return { t: "tf", q, a: t,
          lg: st === 0 ? `Bước 1: Tại ${M("O")}: ${M("0 " + OPS[op] + " " + c)} ${ok(a, b, op, c, 0, 0) ? "đúng" : "sai"}.\nBước 2: Tại ${M("A")}: ${M(v + " " + OPS[op] + " " + c)} ${ok(a, b, op, c, x, y) ? "đúng" : "sai"}.\nKết luận: Khẳng định ${t ? "ĐÚNG" : "SAI"}.` : `Bước 1: Điểm trên bờ có ${M(lhs(a, b) + " = " + c)}.\nBước 2: Bất phương trình ${op === "<=" || op === ">=" ? "có dấu bằng nên bờ thuộc miền nghiệm" : "chặt nên bờ không thuộc miền nghiệm"}.\nKết luận: Khẳng định ${t ? "ĐÚNG" : "SAI"}.` }; },
      r => { const a = R(r, 1, 4), b = R(r, 1, 4), c = R(r, 4, 14); let n = 0; for (let x = 0; x <= c; x++) for (let y = 0; y <= c; y++) if (a * x + b * y <= c) n++;
        return { t: "num", q: `Có bao nhiêu cặp số tự nhiên ${M("(x; y)")} thỏa mãn ${M(bpt(a, b, "<=", c))}?`, a: n,
          lg: `Bước 1: ${M("x \\in \\mathbb N")}, ${M(a + "x \\le " + c)} nên ${M("x \\le " + Math.floor(c / a))}.\nBước 2: Với mỗi ${M("x")}, số giá trị ${M("y")} là ${M("\\left[\\dfrac{" + c + " - " + a + "x}{" + b + "}\\right] + 1")}: ${Array.from({ length: Math.floor(c / a) + 1 }, (_, x) => Math.floor((c - a * x) / b) + 1).join(" + ")} ${M("= " + n)}.\nKết luận: ${n} cặp.` }; },
      r => { const a = P(r, [5, 6, 8, 10, 12, 15]), b = P(r, [3, 4, 7, 9, 11]), c = R(r, 10, 30) * 10;
        return { t: "fill", q: `Bạn An mua ${M("x")} quyển vở giá ${M(a)} nghìn đồng/quyển và ${M("y")} chiếc bút giá ${M(b)} nghìn đồng/chiếc, tổng tiền không quá ${M(c)} nghìn đồng. Kéo thả để hoàn thành bất phương trình:\n[[1]]${M("x +")} [[2]]${M("y")} [[3]] [[4]]`, slots: [String(a), String(b), M("\\le"), String(c)], extra: [M("\\ge"), M("<"), String(a + b)],
          lg: `Bước 1: Tiền vở ${M(a + "x")}, tiền bút ${M(b + "y")} (nghìn đồng).\nBước 2: "Không quá" nghĩa là ${M("\\le")}.\nKết luận: ${M(a + "x + " + b + "y \\le " + c)}.` }; }
    ],
    [ // 5. TH – miền tam giác, điểm nguyên của hệ, sắp xếp giá trị F
      r => { const n = R(r, 3, 8), k = R(r, 0, 3); let cnt = 0; for (let x = 0; x <= n; x++) for (let y = 0; y <= n; y++) if (x + y <= n && x - y >= -k) cnt++;
        return { t: "num", q: `Có bao nhiêu điểm có toạ độ nguyên thuộc miền nghiệm của hệ ${M(he(["x \\ge 0", "y \\ge 0", "x + y \\le " + n, "x - y \\ge " + (-k)]))}?`, a: cnt,
          lg: `Bước 1: Với mỗi ${M("x")} từ 0 đến ${n}: ${M("y")} chạy từ 0 đến ${M("\\min(" + n + " - x;\\ x + " + k + ")")}.\nBước 2: Số điểm: ${Array.from({ length: n + 1 }, (_, x) => Math.min(n - x, x + k) >= 0 ? Math.min(n - x, x + k) + 1 : 0).join(" + ")} ${M("= " + cnt)}.\nKết luận: ${cnt}.` }; },
      r => { const p = R(r, 2, 7); let q = R(r, 2, 7); if (q === p) q = p + 1; const good = M(he(["x \\ge 0", "y \\ge 0", lhs(q, p) + " \\le " + p * q]));
        return { t: "mc", q: `Miền tam giác ${M("OAB")} (kể cả cạnh) với ${M("A" + pt(p, 0) + ", B" + pt(0, q))} là miền nghiệm của hệ nào?`, a: good,
          d: uniq(good, [M(he(["x \\ge 0", "y \\ge 0", lhs(p, q) + " \\le " + p * q])), M(he(["x \\ge 0", "y \\ge 0", lhs(q, p) + " \\ge " + p * q])), M(he(["x \\ge 0", "y \\le 0", lhs(q, p) + " \\le " + p * q])), M(he(["x \\ge 0", "y \\ge 0", lhs(q, p) + " \\le " + (p + q)]))]).slice(0, 3),
          lg: `Bước 1: Đường thẳng ${M("AB")}: ${M("\\dfrac x" + p + " + \\dfrac y" + q + " = 1")}, tức ${M(lhs(q, p) + " = " + p * q)}.\nBước 2: ${M("O")} thuộc miền nên lấy ${M("\\le")}; thêm ${M("x \\ge 0, y \\ge 0")}.\nKết luận: ${good}.` }; },
      r => { const x = RN(r, -2, 5), y = RN(r, -2, 5); const cons = [[1, 0, 0, ">="], [0, 1, 0, ">="], [1, 1, R(r, 3, 7), "<="]]; const t = cons.every(([a, b, c, op]) => ok(a, b, op, c, x, y));
        return { t: "tf", q: `Điểm ${M("N" + pt(x, y))} thuộc miền nghiệm của hệ ${M(he(["x \\ge 0", "y \\ge 0", "x + y \\le " + cons[2][2]]))}.`, a: t,
          lg: `Bước 1: Kiểm tra lần lượt: ${M("x = " + x + (x >= 0 ? " \\ge 0" : " < 0"))}; ${M("y = " + y + (y >= 0 ? " \\ge 0" : " < 0"))}; ${M("x + y = " + (x + y) + (x + y <= cons[2][2] ? " \\le " : " > ") + cons[2][2])}.\nKết luận: Khẳng định ${t ? "ĐÚNG" : "SAI"}.` }; },
      r => { const A = R(r, 1, 5), B = R(r, 1, 5); let ps; do { ps = SH(r, [[0, 0], [4, 0], [0, 3], [3, 2], [1, 4], [2, 1], [5, 1]]).slice(0, 3); } while (new Set(ps.map(p => A * p[0] + B * p[1])).size < 3);
        ps.sort((u, v) => (A * u[0] + B * u[1]) - (A * v[0] + B * v[1])); const nm = ["M", "N", "P"];
        return { t: "order", q: `Cho ${M("F = " + lhs(A, B))}. Kéo thả để sắp xếp các điểm theo giá trị của ${M("F")} **tăng dần** (nhỏ ở trên):`, items: ps.map(p => M(pt(p[0], p[1]))),
          lg: `Bước 1: Tính ${M("F")} tại từng điểm: ${ps.map(p => M("F" + pt(p[0], p[1]) + " = " + (A * p[0] + B * p[1]))).join("; ")}.\nKết luận: Thứ tự tăng dần: ${ps.map(p => M(pt(p[0], p[1]))).join(", ")}.` }; }
    ],
    [ // 6. TH – GTLN, GTNN trên đa giác, đỉnh
      r => { const p = R(r, 2, 8), q = R(r, 2, 8), A = R(r, 1, 6), B = R(r, 1, 6); const mx = Math.max(A * p, B * q);
        return { t: "num", q: `Tìm giá trị lớn nhất của ${M("F = " + lhs(A, B))} trên miền nghiệm của hệ ${M(he(["x \\ge 0", "y \\ge 0", lhs(q, p) + " \\le " + p * q]))}.`, a: mx,
          lg: `Bước 1: Miền nghiệm là tam giác ${M("O(0;0), A" + pt(p, 0) + ", B" + pt(0, q))}.\nBước 2: ${M("F(O) = 0,\\ F(A) = " + A * p + ",\\ F(B) = " + B * q)}.\nBước 3: GTLN đạt tại một đỉnh của đa giác miền nghiệm.\nKết luận: ${M("\\max F = " + mx)}.` }; },
      r => { const ps = SH(r, [[1, 1], [5, 1], [4, 4], [1, 3], [2, 5], [6, 3], [3, 0], [0, 2]]).slice(0, 4), A = nz(r, -4, 4), B = nz(r, -4, 4); const v = ps.map(p => A * p[0] + B * p[1]), mn = Math.min(...v);
        return { t: "num", q: `Miền nghiệm của một hệ là tứ giác có các đỉnh ${ps.map(p => M(pt(p[0], p[1]))).join(", ")}. Tìm giá trị nhỏ nhất của ${M("F = " + lhs(A, B))} trên miền đó.`, a: mn,
          lg: `Bước 1: GTNN của ${M("F")} đạt tại một đỉnh.\nBước 2: ${ps.map((p, i) => M("F" + pt(p[0], p[1]) + " = " + v[i])).join("; ")}.\nKết luận: ${M("\\min F = " + mn)}.` }; },
      r => { const x = RN(r, -3, 6), y = RN(r, -3, 6), a = nz(r, -4, 4), b = nz(r, -4, 4); let d = nz(r, -4, 4), e = nz(r, -4, 4); if (a * e - b * d === 0) e = e + 1 || 2; const c = a * x + b * y, f = d * x + e * y;
        if (a * e - b * d === 0) return { t: "num", q: `Tìm hoành độ giao điểm của hai đường thẳng ${M("x + y = " + (x + y))} và ${M("x - y = " + (x - y))}.`, a: x, lg: `Bước 1: Cộng hai phương trình: ${M("2x = " + 2 * x)}.\nKết luận: ${x}.` };
        const good = M(pt(x, y));
        return { t: "mc", q: `Miền nghiệm của hệ ${M(he([bpt(a, b, "<=", c), bpt(d, e, ">=", f)]))} có một đỉnh là giao điểm hai bờ. Toạ độ đỉnh đó là`, a: good, d: uniq(good, [M(pt(y, x)), M(pt(-x, -y)), M(pt(x + 1, y)), M(pt(x, y - 1))]).slice(0, 3),
          lg: `Bước 1: Giải hệ ${M(he([lhs(a, b) + " = " + c, lhs(d, e) + " = " + f]))}.\nBước 2: Được ${M("x = " + x + ", y = " + y)}.\nKết luận: ${good}.` }; },
      r => { const p = R(r, 2, 8), q = R(r, 2, 8), A = R(r, 1, 6), B = R(r, 1, 6); if (A * p === B * q) return { t: "tf", q: `Trên tam giác ${M("O(0;0), A(2;0), B(0;3)")}, ${M("F = 3x + y")} đạt giá trị lớn nhất tại ${M("A")}.`, a: true, lg: `Bước 1: ${M("F(A) = 6, F(B) = 3, F(O) = 0")}.\nKết luận: ĐÚNG.` };
        const atA = r() < 0.5, t = atA ? A * p > B * q : B * q > A * p;
        return { t: "tf", q: `Trên tam giác ${M("O(0; 0), A" + pt(p, 0) + ", B" + pt(0, q))}, biểu thức ${M("F = " + lhs(A, B))} đạt giá trị lớn nhất tại ${M(atA ? "A" : "B")}.`, a: t,
          lg: `Bước 1: ${M("F(O) = 0,\\ F(A) = " + A * p + ",\\ F(B) = " + B * q)}.\nBước 2: GTLN là ${Math.max(A * p, B * q)}, đạt tại ${M(A * p > B * q ? "A" : "B")}.\nKết luận: Khẳng định ${t ? "ĐÚNG" : "SAI"}.` }; }
    ],
    [ // 7. VD – bài toán thực tế: lập hệ, tối ưu
      r => { const S = R(r, 8, 20), a = P(r, [2, 3, 4]), b = P(r, [1, 2]), T = R(r, 20, 60);
        return { t: "fill", q: `Một xưởng làm ${M("x")} bàn và ${M("y")} ghế mỗi ngày, tổng số sản phẩm không quá ${M(S)}. Mỗi bàn cần ${M(a)} giờ công, mỗi ghế cần ${M(b)} giờ công, tổng giờ công không quá ${M(T)}. Kéo thả để hoàn thành hệ ràng buộc (cùng với ${M("x \\ge 0, y \\ge 0")}):\n${M("x + y \\le")} [[1]];   [[2]]${M("x +")} [[3]]${M("y \\le")} [[4]]`, slots: [String(S), String(a), String(b), String(T)], extra: [String(a + b), String(S + T)].filter(x => ![String(S), String(a), String(b), String(T)].includes(x)).concat([String(T - S + 100)]),
          lg: `Bước 1: Tổng sản phẩm: ${M("x + y \\le " + S)}.\nBước 2: Giờ công: ${M(a + "x + " + b + "y \\le " + T)}.\nKết luận: ${M(he(["x + y \\le " + S, a + "x + " + b + "y \\le " + T, "x \\ge 0, y \\ge 0"]))}.` }; },
      r => { const a1 = P(r, [2, 3]), ys = a1 * R(r, 1, 5), xs = R(r, 1, 6); const S = xs + ys, T = a1 * xs + ys, c1 = R(r, 2, 9), c2 = R(r, 2, 9);
        const V = [[0, 0], [T / a1, 0], [xs, ys], [0, S]], val = V.map(p => c1 * p[0] + c2 * p[1]), mx = Math.max(...val);
        return { t: "num", q: `Một hộ làm ${M("x")} tấn sản phẩm I và ${M("y")} tấn sản phẩm II, với ${M(he(["x \\ge 0,\\ y \\ge 0", "x + y \\le " + S, a1 + "x + y \\le " + T]))} Lãi mỗi tấn sản phẩm I là ${M(c1)} triệu đồng, sản phẩm II là ${M(c2)} triệu đồng. Tiền lãi lớn nhất là bao nhiêu triệu đồng?`, a: mx,
          lg: `Bước 1: Lãi ${M("F = " + c1 + "x + " + c2 + "y")}.\nBước 2: Miền nghiệm là tứ giác có đỉnh ${V.map(p => M(pt(p[0], p[1]))).join(", ")} (đỉnh ${M(pt(xs, ys))} là giao của ${M("x + y = " + S)} và ${M(a1 + "x + y = " + T)}).\nBước 3: ${V.map((p, i) => M("F" + pt(p[0], p[1]) + " = " + val[i])).join("; ")}.\nKết luận: Lãi lớn nhất ${mx} triệu đồng.` }; },
      r => { const a1 = P(r, [2, 3]), xs = R(r, 1, 6), ys = R(r, 1, 6); const S = xs + ys, T = a1 * xs + ys, c1 = R(r, 2, 9), c2 = R(r, 2, 9);
        const V = [[0, T], [xs, ys], [S, 0]], val = V.map(p => c1 * p[0] + c2 * p[1]), mn = Math.min(...val);
        return { t: "num", q: `Cần mua ${M("x")} kg thức ăn loại A và ${M("y")} kg loại B, thỏa mãn ${M(he(["x \\ge 0,\\ y \\ge 0", "x + y \\ge " + S, a1 + "x + y \\ge " + T]))} Giá loại A là ${M(c1)} nghìn đồng/kg, loại B là ${M(c2)} nghìn đồng/kg. Chi phí nhỏ nhất là bao nhiêu nghìn đồng?`, a: mn,
          lg: `Bước 1: Chi phí ${M("F = " + c1 + "x + " + c2 + "y")}.\nBước 2: Miền nghiệm (không bị chặn) có các đỉnh ${V.map(p => M(pt(p[0], p[1]))).join(", ")}; vì ${M("F")} có hệ số dương nên GTNN đạt tại một đỉnh.\nBước 3: ${V.map((p, i) => M("F" + pt(p[0], p[1]) + " = " + val[i])).join("; ")}.\nKết luận: Chi phí nhỏ nhất ${mn} nghìn đồng.` }; },
      r => { const S = R(r, 8, 20), a = P(r, [2, 3, 4]), T = R(r, 2 * S, 4 * S), x = R(r, 0, S), y = R(r, 0, S); const t = x + y <= S && a * x + y <= T;
        return { t: "tf", q: `Ràng buộc sản xuất là ${M(he(["x \\ge 0,\\ y \\ge 0", "x + y \\le " + S, a + "x + y \\le " + T]))} Phương án sản xuất ${M("x = " + x + ", y = " + y)} thỏa mãn mọi ràng buộc.`, a: t,
          lg: `Bước 1: ${M("x + y = " + (x + y) + (x + y <= S ? " \\le " : " > ") + S)}.\nBước 2: ${M(a + "x + y = " + (a * x + y) + (a * x + y <= T ? " \\le " : " > ") + T)}.\nKết luận: Khẳng định ${t ? "ĐÚNG" : "SAI"}.` }; }
    ],
    [ // 8. VD – diện tích miền nghiệm, tham số
      r => { const S = R(r, 3, 12), u = R(r, 1, S - 1); const A2 = u * (2 * S - u);
        return { t: "num", q: `Tính diện tích miền nghiệm của hệ ${M(he(["x \\ge 0", "y \\ge 0", "x \\le " + u, "x + y \\le " + S]))} (ghi phân số dạng a/b nếu cần).`, a: Fv(A2, 2),
          lg: `Bước 1: Miền nghiệm là hình thang vuông có đỉnh ${M("O(0;0), " + pt(u, 0) + ", " + pt(u, S - u) + ", " + pt(0, S))}.\nBước 2: Hai đáy ${M(S)} và ${M(S - u)}, chiều cao ${M(u)}: ${M("S = \\dfrac{(" + S + " + " + (S - u) + ") \\cdot " + u + "}{2} = " + F(A2, 2))}.\nKết luận: ${M(F(A2, 2))}.` }; },
      r => { const a = R(r, 1, 5), b = R(r, 1, 5), c = RN(r, 2, 15), x0 = RN(r, -3, 3); const k = c - a * x0; // a x0 + b m <= c  ⇔ m <= k/b
        const good = M("m \\le " + F(k, b));
        return { t: "mc", q: `Tìm tất cả giá trị của ${M("m")} để điểm ${M("M" + pt(x0, "m"))} thuộc miền nghiệm của ${M(bpt(a, b, "<=", c))}.`, a: good, d: uniq(good, [M("m \\ge " + F(k, b)), M("m < " + F(k, b)), M("m \\le " + F(c + a * x0, b)), M("m \\ge " + F(-k, b))]).slice(0, 3),
          lg: `Bước 1: Thay ${M("x = " + x0 + ", y = m")}: ${M(a * x0 + " + " + b + "m \\le " + c)}.\nBước 2: ${M(b + "m \\le " + k + " \\Leftrightarrow m \\le " + F(k, b))}.\nKết luận: ${good}.` }; },
      r => { const n = R(r, 4, 10), k = R(r, 1, 3); let cnt = 0, ms = []; for (let m = -20; m <= 20; m++) { const x = m, y = m + k; if (x >= 0 && y >= 0 && x + y <= n) { cnt++; ms.push(m); } }
        return { t: "num", q: `Có bao nhiêu số nguyên ${M("m")} để điểm ${M("M(m; m + " + k + ")")} thuộc miền nghiệm của hệ ${M(he(["x \\ge 0", "y \\ge 0", "x + y \\le " + n]))}?`, a: cnt,
          lg: `Bước 1: ${M("m \\ge 0")}, ${M("m + " + k + " \\ge 0")} và ${M("2m + " + k + " \\le " + n)}.\nBước 2: ${M("0 \\le m \\le " + F(n - k, 2))}; các số nguyên: ${ms.join(", ") || "không có"}.\nKết luận: ${cnt}.` }; },
      r => { const c1 = R(r, 2, 9), c2 = R(r, 2, 9), S = R(r, 6, 15);
        return { t: "order", q: `Kéo thả để sắp xếp đúng các bước giải bài toán: tìm giá trị lớn nhất của lợi nhuận ${M("F = " + c1 + "x + " + c2 + "y")} với ràng buộc ${M("x \\ge 0, y \\ge 0, x + y \\le " + S + ", \\ldots")}`,
          items: ["Gọi ẩn, nêu điều kiện của ẩn", "Lập hệ bất phương trình ràng buộc", "Biểu diễn miền nghiệm, tìm các đỉnh", `Tính ${M("F")} tại từng đỉnh và so sánh`, "Kết luận phương án tối ưu"],
          lg: `Bước 1: Chọn ẩn, điều kiện.\nBước 2: Lập hệ ràng buộc.\nBước 3: Xác định miền nghiệm và các đỉnh.\nBước 4: Tính ${M("F")} tại các đỉnh.\nKết luận: Chọn đỉnh cho giá trị lớn nhất.` }; }
    ],
    [ // 9. VD – GTLN, GTNN trên tứ giác (đỉnh tính bằng giao điểm)
      r => { const D = R(r, 1, 6), S = D + 2 * R(r, 1, 5), A = R(r, 1, 6), B = R(r, 1, 6); const V = [[0, 0], [D, 0], [(S + D) / 2, (S - D) / 2], [0, S]], val = V.map(p => A * p[0] + B * p[1]), mx = Math.max(...val);
        return { t: "num", q: `Tìm giá trị lớn nhất của ${M("F = " + lhs(A, B))} trên miền nghiệm của hệ ${M(he(["x \\ge 0", "y \\ge 0", "x + y \\le " + S, "x - y \\le " + D]))}.`, a: mx,
          lg: `Bước 1: Các đỉnh: ${M("O(0;0)")}, ${M(pt(D, 0))}, giao của ${M("x + y = " + S)} và ${M("x - y = " + D)} là ${M(pt(V[2][0], V[2][1]))}, và ${M(pt(0, S))}.\nBước 2: ${V.map((p, i) => M("F" + pt(p[0], p[1]) + " = " + val[i])).join("; ")}.\nKết luận: ${M("\\max F = " + mx)}.` }; },
      r => { const D = R(r, 1, 6), S = D + 2 * R(r, 1, 5), A = R(r, 1, 6), B = R(r, 1, 6); const V = [[0, 0], [D, 0], [(S + D) / 2, (S - D) / 2], [0, S]], val = V.map(p => A * p[0] - B * p[1]), mn = Math.min(...val);
        return { t: "num", q: `Tìm giá trị nhỏ nhất của ${M("F = " + lhs(A, -B))} trên miền nghiệm của hệ ${M(he(["x \\ge 0", "y \\ge 0", "x + y \\le " + S, "x - y \\le " + D]))}.`, a: mn,
          lg: `Bước 1: Các đỉnh: ${V.map(p => M(pt(p[0], p[1]))).join(", ")}.\nBước 2: ${V.map((p, i) => M("F" + pt(p[0], p[1]) + " = " + val[i])).join("; ")}.\nKết luận: ${M("\\min F = " + mn)}.` }; },
      r => { const D = R(r, 1, 6), S = D + 2 * R(r, 1, 5), A = R(r, 1, 6), B = R(r, 1, 6); const V = [[0, 0], [D, 0], [(S + D) / 2, (S - D) / 2], [0, S]], val = V.map(p => A * p[0] + B * p[1]); const mx = Math.max(...val);
        const i = R(r, 1, 3), t = val[i] === mx;
        return { t: "tf", q: `Trên miền nghiệm của hệ ${M(he(["x \\ge 0", "y \\ge 0", "x + y \\le " + S, "x - y \\le " + D]))}, biểu thức ${M("F = " + lhs(A, B))} đạt giá trị lớn nhất tại điểm ${M(pt(V[i][0], V[i][1]))}.`, a: t,
          lg: `Bước 1: Giá trị tại các đỉnh: ${V.map((p, j) => M("F" + pt(p[0], p[1]) + " = " + val[j])).join("; ")}.\nBước 2: GTLN bằng ${mx}.\nKết luận: Khẳng định ${t ? "ĐÚNG" : "SAI"}.` }; },
      r => { const p = R(r, 2, 5), q = R(r, 2, 5), u = R(r, 1, p - 1 || 1); const cons = [[1, 0, 0, ">="], [0, 1, 0, ">="], [q, p, p * q, "<="], [1, 0, u, "<="]]; const A = R(r, 1, 5), B = R(r, 1, 5);
        const V = verts(cons), val = V.map(v => fAt(A, B, v)), mxv = Math.max(...val.map(([n, d]) => n / d)), best = val.find(([n, d]) => Math.abs(n / d - mxv) < 1e-9); const good = M(F(best[0], best[1]));
        return { t: "mc", q: `Miền tô màu trong hình (kể cả cạnh) là miền nghiệm của hệ ${M(he(["x \\ge 0,\\ y \\ge 0", lhs(q, p) + " \\le " + p * q, "x \\le " + u]))} Giá trị lớn nhất của ${M("F = " + lhs(A, B))} trên miền đó là`, fig: figMien(cons, -1, 6), a: good,
          d: uniq(good, val.map(([n, d]) => M(F(n, d))).concat([M(F(best[0] + best[1], best[1])), M(String(A * p + B * q)), M(F(best[0] - best[1], best[1])), M(F(best[0] + 2 * best[1], best[1]))])).slice(0, 3),
          lg: `Bước 1: Các đỉnh của miền: ${V.map(vT).map(M).join(", ")}.\nBước 2: ${V.map((v, i) => M("F" + vT(v) + " = " + F(val[i][0], val[i][1]))).join("; ")}.\nKết luận: ${M("\\max F = " + F(best[0], best[1]))}.` }; }
    ],
    [ // 10. VDC (điểm 9–10) – tối ưu thực tế nhiều ràng buộc, nghiệm nguyên, diện tích
      r => { let a1, b1, a2, b2; do { a1 = R(r, 1, 3); b1 = R(r, 1, 3); a2 = R(r, 1, 3); b2 = R(r, 1, 3); } while (a1 * b2 === a2 * b1);
        const T1 = R(r, 10, 24), T2 = R(r, 10, 24), c1 = R(r, 2, 8), c2 = R(r, 2, 8); const cons = [[1, 0, 0, ">="], [0, 1, 0, ">="], [a1, b1, T1, "<="], [a2, b2, T2, "<="]];
        const V = verts(cons), val = V.map(v => fAt(c1, c2, v)), mxv = Math.max(...val.map(([n, d]) => n / d)), best = val.find(([n, d]) => Math.abs(n / d - mxv) < 1e-9);
        return { t: "num", q: `Một xưởng sản xuất hai loại sản phẩm. Mỗi đơn vị loại I cần ${M(a1)} giờ máy A và ${M(a2)} giờ máy B; mỗi đơn vị loại II cần ${M(b1)} giờ máy A và ${M(b2)} giờ máy B. Máy A chạy không quá ${M(T1)} giờ, máy B không quá ${M(T2)} giờ. Lãi mỗi đơn vị loại I là ${M(c1)} triệu đồng, loại II là ${M(c2)} triệu đồng. Tìm tiền lãi lớn nhất (triệu đồng, ghi phân số dạng a/b nếu cần).`, a: Fv(best[0], best[1]),
          lg: `Bước 1: Gọi ${M("x, y")} là số đơn vị loại I, II: ${M(he(["x \\ge 0,\\ y \\ge 0", lhs(a1, b1) + " \\le " + T1, lhs(a2, b2) + " \\le " + T2]))}\nBước 2: Lãi ${M("F = " + lhs(c1, c2))}; các đỉnh của miền nghiệm: ${V.map(vT).map(M).join(", ")}.\nBước 3: ${V.map((v, i) => M("F" + vT(v) + " = " + F(val[i][0], val[i][1]))).join("; ")}.\nKết luận: Lãi lớn nhất ${M(F(best[0], best[1]))} triệu đồng.` }; },
      r => { const a = R(r, 2, 4), b = R(r, 2, 4), T1 = R(r, 11, 23), T2 = R(r, 11, 23), c1 = R(r, 3, 9), c2 = R(r, 3, 9); let best = -1, bx = 0, by = 0;
        for (let x = 0; x <= 30; x++) for (let y = 0; y <= 30; y++) if (a * x + y <= T1 && x + b * y <= T2) { const v = c1 * x + c2 * y; if (v > best) { best = v; bx = x; by = y; } }
        return { t: "num", q: `Số sản phẩm ${M("x, y")} phải là **số nguyên không âm** và thỏa mãn ${M(he([a + "x + y \\le " + T1, "x + " + b + "y \\le " + T2]))} Tìm giá trị lớn nhất của ${M("F = " + c1 + "x + " + c2 + "y")}.`, a: best,
          lg: `Bước 1: Đỉnh của miền nghiệm (không xét nguyên): ${verts([[1, 0, 0, ">="], [0, 1, 0, ">="], [a, 1, T1, "<="], [1, b, T2, "<="]]).map(vT).map(M).join(", ")}; đỉnh có thể không nguyên.\nBước 2: Xét các điểm nguyên gần đỉnh tối ưu trong miền nghiệm, so sánh giá trị ${M("F")}.\nBước 3: Lớn nhất tại ${M(pt(bx, by))}: ${M("F = " + c1 + " \\cdot " + bx + " + " + c2 + " \\cdot " + by + " = " + best)}.\nKết luận: ${best}.` }; },
      r => { const p = R(r, 3, 8); let q = R(r, 3, 8); if (q === p) q = p === 8 ? 7 : p + 1; const k = R(r, 1, Math.min(p, q) - 1); const cons = [[1, 0, 0, ">="], [0, 1, 0, ">="], [q, p, p * q, "<="], [1, 1, k, ">="]]; // tam giác OAB bỏ tam giác nhỏ
        const A2 = p * q - k * k;
        return { t: "num", q: `Tính diện tích miền nghiệm của hệ ${M(he(["x \\ge 0,\\ y \\ge 0", lhs(q, p) + " \\le " + p * q, "x + y \\ge " + k]))} (ghi phân số dạng a/b nếu cần).`, a: Fv(A2, 2), fig: figMien(cons, -1, 9),
          lg: `Bước 1: Miền nghiệm là tam giác ${M("O(0;0), A" + pt(p, 0) + ", B" + pt(0, q))} bỏ đi tam giác ${M("O" + pt(k, 0) + pt(0, k))} (vì ${M(k + " < " + Math.min(p, q))}).\nBước 2: ${M("S = \\dfrac{" + p + " \\cdot " + q + "}{2} - \\dfrac{" + k + "^2}{2} = " + F(A2, 2))}.\nKết luận: ${M(F(A2, 2))}.` }; },
      r => { const xs = R(r, 1, 5), ys = R(r, 1, 5), zs = R(r, 1, 4); const P1 = xs + ys, P2 = 2 * xs + ys + zs, c1 = R(r, 3, 9), c2 = R(r, 3, 9); // x + y ≥ P1, 2x + y ≥ P2, x ≥ 0, y ≥ 0
        const cons = [[1, 0, 0, ">="], [0, 1, 0, ">="], [1, 1, P1, ">="], [2, 1, P2, ">="]]; const V = verts(cons), val = V.map(v => fAt(c1, c2, v)), mnv = Math.min(...val.map(([n, d]) => n / d)), best = val.find(([n, d]) => Math.abs(n / d - mnv) < 1e-9);
        const good = M(F(best[0], best[1]));
        return { t: "mc", q: `Một trang trại pha hai loại thức ăn: mỗi kg loại X chứa 1 đơn vị đạm và 2 đơn vị chất xơ, mỗi kg loại Y chứa 1 đơn vị đạm và 1 đơn vị chất xơ. Mỗi ngày cần ít nhất ${M(P1)} đơn vị đạm và ${M(P2)} đơn vị chất xơ. Giá loại X là ${M(c1)}, loại Y là ${M(c2)} (nghìn đồng/kg). Chi phí nhỏ nhất mỗi ngày (nghìn đồng) là`, a: good,
          d: uniq(good, val.map(([n, d]) => M(F(n, d))).concat([M(String(c1 * P1)), M(String(c2 * P2)), M(String(c1 * P2)), M(F(best[0] + best[1], best[1])), M(F(best[0] - best[1], best[1])), M(F(best[0] + 3 * best[1], best[1]))])).slice(0, 3),
          lg: `Bước 1: Gọi ${M("x, y")} (kg) lượng loại X, Y: ${M(he(["x \\ge 0,\\ y \\ge 0", "x + y \\ge " + P1, "2x + y \\ge " + P2]))}\nBước 2: Chi phí ${M("F = " + lhs(c1, c2))}; miền nghiệm không bị chặn, các đỉnh: ${V.map(vT).map(M).join(", ")}.\nBước 3: ${V.map((v, i) => M("F" + vT(v) + " = " + F(val[i][0], val[i][1]))).join("; ")}; hệ số của ${M("F")} dương nên GTNN đạt tại đỉnh.\nKết luận: ${good} nghìn đồng.` }; }
    ]
  ];
  const BAO = ["Bất phương trình bậc nhất hai ẩn: $ax + by < c$ $(\\le, >, \\ge)$, $a, b$ không đồng thời bằng 0",
    "Biểu diễn miền nghiệm: vẽ bờ $ax + by = c$ → thử điểm (thường là $O$) → chọn nửa mặt phẳng; dấu chặt thì bỏ bờ",
    "Miền nghiệm của hệ là phần chung các miền nghiệm của từng bất phương trình",
    "GTLN, GTNN của $F = ax + by$ trên đa giác miền nghiệm đạt tại một **đỉnh** của đa giác",
    "Bài toán thực tế: gọi ẩn → lập hệ ràng buộc → tìm đỉnh → tính $F$ tại các đỉnh → kết luận"];
  const G = window.GAME_DE = window.GAME_DE || {};
  G["10"] = Object.assign(G["10"] || {}, { 1: { ten: "Bất phương trình bậc nhất hai ẩn", lv: L, bao: BAO } });
})();
/* Nâng cấp – LỚP 10 · Chương I. Mệnh đề và tập hợp: thêm 2 mẫu mỗi cảnh giới (đủ 4 mẫu) */
(function () {
  "use strict";
  const { R, RN, P, SH, F, Fv, M, par, uniq } = window.VGH;
  const RR = "\\mathbb R", ZZ = "\\mathbb Z", NN = "\\mathbb N";
  const iv = (l, a, b, r) => (l ? "[" : "(") + a + "; " + b + (r ? "]" : ")");
  const C = (n, k) => { let r = 1; for (let i = 1; i <= k; i++) r = r * (n - k + i) / i; return Math.round(r); };
  const set = a => "\\{" + a.join("; ") + "\\}";
  const isP = n => { if (n < 2) return false; for (let i = 2; i * i <= n; i++) if (n % i === 0) return false; return true; };
  const ADD = [
    [ // 1. mệnh đề
      r => { const n = R(r, 2, 40), k = R(r, 2, 9); const good = `“${M(n)} là số nguyên tố.”`;
        return { t: "mc", q: "Câu nào sau đây là một **mệnh đề**?", a: good, d: [`“${M("x + " + k + " > 0")}.”`, "“Bạn có thích học Toán không?”", `“Ôi, số ${M(n)} đẹp quá!”`],
          lg: `Bước 1: Mệnh đề là câu khẳng định có tính đúng hoặc sai xác định.\nBước 2: Câu chứa biến ${M("x")} chưa xác định, câu hỏi và câu cảm thán không phải mệnh đề.\nKết luận: ${good} là mệnh đề (${isP(n) ? "đúng" : "sai"}).` }; },
      r => { const a = R(r, 2, 60), b = R(r, 2, 60), p = P(r, [2, 3, 5, 7]); const t1 = isP(a), t2 = b % p === 0;
        return { t: "fill", q: `Kéo thả Đúng hoặc Sai: mệnh đề “${M(a)} là số nguyên tố” là [[1]]; mệnh đề “${M(b)} chia hết cho ${M(p)}” là [[2]]`, slots: [t1 ? "Đúng" : "Sai", t2 ? "Đúng" : "Sai"], extra: ["Không phải mệnh đề"],
          lg: `Bước 1: ${a} ${t1 ? "chỉ có hai ước là 1 và chính nó" : "có ước khác 1 và chính nó"}.\nBước 2: ${M(b + " = " + p + " \\cdot " + Math.floor(b / p) + " + " + (b % p))}.\nKết luận: ${t1 ? "Đúng" : "Sai"}; ${t2 ? "Đúng" : "Sai"}.` }; }
    ],
    [ // 2. lượng từ
      r => { const a = R(r, 1, 9); const good = M(`\\forall x \\in ${RR},\\ x^2 + ${a} \\ge ${a}`);
        return { t: "mc", q: "Mệnh đề nào sau đây **đúng**?", a: good, d: [M(`\\forall x \\in ${RR},\\ x^2 > ${a}`), M(`\\exists x \\in ${RR},\\ x^2 + ${a} < 0`), M(`\\forall x \\in ${RR},\\ x > -${a}`)],
          lg: `Bước 1: ${M("x^2 \\ge 0")} với mọi ${M("x")} nên ${M("x^2 + " + a + " \\ge " + a)}: đúng.\nBước 2: Các mệnh đề còn lại có phản ví dụ hoặc vô lí (${M("x = 0")}; ${M("x^2 + " + a + " > 0")}; ${M("x = -" + (a + 1))}).\nKết luận: ${good}.` }; },
      r => { const sq = r() < 0.5, a = sq ? R(r, 1, 12) ** 2 : P(r, [2, 3, 5, 6, 7, 8, 10, 11, 12, 13, 15]);
        return { t: "tf", q: `Mệnh đề ${M(`\\exists x \\in ${ZZ},\\ x^2 = ${a}`)} là mệnh đề đúng.`, a: sq,
          lg: `Bước 1: ${sq ? M("x = " + Math.sqrt(a)) + " là số nguyên có " + M("x^2 = " + a) : a + " không là bình phương của số nguyên nào"}.\nKết luận: Khẳng định ${sq ? "ĐÚNG" : "SAI"}.` }; }
    ],
    [ // 3. phủ định
      r => { const a = RN(r, -9, 9), b = a + R(r, 1, 9), k = R(r, 0, 2); const cl = [">", "\\ge", "<"][k]; // phủ định của a < b là a ≥ b
        const t = k === 1; return { t: "tf", q: `Mệnh đề phủ định của “${M(a + " < " + b)}” là “${M(a + " " + cl + " " + b)}”.`, a: t,
          lg: `Bước 1: Phủ định của “${M("<")}” là “${M("\\ge")}” (không phải “${M(">")}”).\nKết luận: Khẳng định ${t ? "ĐÚNG" : "SAI"}.` }; },
      r => { const a = R(r, 1, 9); return { t: "fill", q: `Phủ định của mệnh đề ${M(`\\forall x \\in ${RR},\\ x^2 - ${a} \\ge 0`)} là: [[1]]${M(`x \\in ${RR},\\ x^2 - ${a}`)} [[2]] ${M("0")}`, slots: [M("\\exists"), M("<")], extra: [M("\\forall"), M("\\le"), M(">")],
        lg: `Bước 1: Phủ định của “${M("\\forall")}” là “${M("\\exists")}”.\nBước 2: Phủ định của “${M("\\ge")}” là “${M("<")}”.\nKết luận: ${M(`\\exists x \\in ${RR},\\ x^2 - ${a} < 0`)}.` }; }
    ],
    [ // 4. liệt kê, số phần tử
      r => { const k = R(r, 2, 40); const xs = []; for (let x = -10; x <= 10; x++) if (x * x < k) xs.push(x);
        return { t: "num", q: `Tập hợp ${M(`A = \\{x \\in ${ZZ} \\mid x^2 < ${k}\\}`)} có bao nhiêu phần tử?`, a: xs.length,
          lg: `Bước 1: ${M("x^2 < " + k)} khi ${M("-\\sqrt{" + k + "} < x < \\sqrt{" + k + "}")}.\nBước 2: ${M("A = " + set(xs))}.\nKết luận: ${xs.length} phần tử.` }; },
      r => { const k = R(r, 2, 6), m = P(r, [2, 3]); const xs = Array.from({ length: k + 1 }, (_, i) => m * i); const good = M("A = " + set(xs));
        return { t: "mc", q: `Viết tập hợp ${M(`A = \\{${m}n \\mid n \\in ${NN},\\ n \\le ${k}\\}`)} bằng cách liệt kê phần tử:`, a: good, d: [M("A = " + set(xs.slice(1))), M("A = " + set(Array.from({ length: k }, (_, i) => m * i))), M("A = " + set(Array.from({ length: k + 1 }, (_, i) => i)))],
          lg: `Bước 1: Cho ${M("n = 0, 1, \\ldots, " + k)}, tính ${M(m + "n")}.\nKết luận: ${good}.` }; }
    ],
    [ // 5. tập con
      r => { const xs = SH(r, [1, 2, 3, 4, 5, 6, 7, 8, 9]).slice(0, 4).sort((a, b) => a - b), k = R(r, 0, 3); const v = xs[0];
        const st = [[`\\{${v}\\} \\subset A`, true], [`${v} \\subset A`, false], [`${v} \\in A`, true], [`\\varnothing \\in A`, false]][k];
        return { t: "tf", q: `Cho ${M("A = " + set(xs))}. Khẳng định ${M(st[0])} là đúng.`, a: st[1],
          lg: `Bước 1: Phần tử dùng kí hiệu ${M("\\in")}, tập hợp con dùng kí hiệu ${M("\\subset")}.\nBước 2: ${k === 3 ? M("\\varnothing \\subset A") + " chứ không phải " + M("\\varnothing \\in A") : k === 1 ? M(v) + " là phần tử, phải viết " + M(v + " \\in A") : "Kí hiệu được dùng đúng"}.\nKết luận: Khẳng định ${st[1] ? "ĐÚNG" : "SAI"}.` }; },
      r => { const n = R(r, 3, 7), k = R(r, 1, n - 1); return { t: "num", q: `Tập hợp có ${M(n)} phần tử có bao nhiêu tập con gồm đúng ${M(k)} phần tử?`, a: C(n, k),
        lg: `Bước 1: Mỗi tập con ${k} phần tử là một cách chọn ${k} phần tử từ ${n} phần tử.\nBước 2: Số cách: ${M("C_{" + n + "}^{" + k + "} = " + C(n, k))}.\nKết luận: ${C(n, k)}.` }; }
    ],
    [ // 6. giao, hợp khoảng
      r => { const a = RN(r, -8, 0), b = a + R(r, 4, 9), c = RN(r, a + 1, b - 2), d = b + R(r, 1, 5);
        return { t: "fill", q: `Cho ${M("A = [" + a + "; " + b + "]")}, ${M("B = (" + c + "; " + d + ")")}. Kéo thả: ${M("A \\cap B = (")}[[1]]${M(";")} [[2]]${M("]")}`, slots: [String(c), String(b)], extra: [String(a), String(d), String(c + 1)].filter(x => x !== String(c) && x !== String(b)),
          lg: `Bước 1: Phần chung của hai khoảng: lớn hơn ${c} (không lấy ${c}) và không vượt quá ${b}.\nKết luận: ${M("A \\cap B = (" + c + "; " + b + "]")}.` }; },
      r => { const a = RN(r, -6, 6), cov = r() < 0.5, b = cov ? a - R(r, 0, 3) : a + R(r, 1, 3); const t = b <= a;
        return { t: "tf", q: `Cho ${M("A = (-\\infty; " + a + "]")}, ${M("B = [" + b + "; +\\infty)")}. Khi đó ${M("A \\cup B = " + RR)}.`, a: t,
          lg: `Bước 1: ${M("A \\cup B = " + RR)} khi mọi số thực đều thuộc ${M("A")} hoặc ${M("B")}, tức ${M(b + " \\le " + a)}.\nBước 2: ${t ? "Điều kiện thỏa mãn" : "Các số trong " + M("(" + a + "; " + b + ")") + " không thuộc tập nào"}.\nKết luận: Khẳng định ${t ? "ĐÚNG" : "SAI"}.` }; }
    ],
    [ // 7. hiệu, phần bù
      r => { const a = RN(r, -6, 3), b = a + R(r, 2, 8), n = R(r, 6, 12); let cnt = 0; for (let x = -n; x <= n; x++) if (!(x >= a && x < b)) cnt++;
        return { t: "num", q: `Cho ${M("A = [" + a + "; " + b + ")")}. Tập ${M(`C_{${RR}}A \\cap [-${n}; ${n}]`)} có bao nhiêu số nguyên?`, a: cnt,
          lg: `Bước 1: ${M(`C_{${RR}}A = (-\\infty; ${a}) \\cup [${b}; +\\infty)`)}.\nBước 2: Trong ${M("[-" + n + "; " + n + "]")} có ${2 * n + 1} số nguyên, bỏ ${b - a} số nguyên thuộc ${M("A")}.\nKết luận: ${cnt}.` }; },
      r => { const A = SH(r, [1, 2, 3, 4, 5, 6, 7, 8, 9]).slice(0, 5).sort((a, b) => a - b), B = SH(r, [1, 2, 3, 4, 5, 6, 7, 8, 9]).slice(0, 4).sort((a, b) => a - b); const D = A.filter(x => !B.includes(x)); const good = M("A \\setminus B = " + (D.length ? set(D) : "\\varnothing"));
        return { t: "mc", q: `Cho ${M("A = " + set(A))}, ${M("B = " + set(B))}. Tìm ${M("A \\setminus B")}.`, a: good, d: uniq(good, [M("A \\setminus B = " + set(B.filter(x => !A.includes(x)).length ? B.filter(x => !A.includes(x)) : [0])), M("A \\setminus B = " + set(A.filter(x => B.includes(x)).length ? A.filter(x => B.includes(x)) : [0])), M("A \\setminus B = " + set(A)), M("A \\setminus B = " + set([...new Set([...A, ...B])].sort((a, b) => a - b)))]).slice(0, 3),
          lg: `Bước 1: ${M("A \\setminus B")} gồm các phần tử thuộc ${M("A")} nhưng không thuộc ${M("B")}.\nKết luận: ${good}.` }; }
    ],
    [ // 8. Venn
      r => { const T = R(r, 15, 30), L = R(r, 12, 25), H = R(r, 10, 22), TL = R(r, 3, 8), TH = R(r, 2, 7), LH = R(r, 2, 6), ALL = R(r, 1, 2); const U = T + L + H - TL - TH - LH + ALL;
        return { t: "num", q: `Trong lớp, ${M(T)} bạn giỏi Toán, ${M(L)} bạn giỏi Lí, ${M(H)} bạn giỏi Hoá; ${M(TL)} bạn giỏi Toán và Lí, ${M(TH)} bạn giỏi Toán và Hoá, ${M(LH)} bạn giỏi Lí và Hoá, ${M(ALL)} bạn giỏi cả ba môn. Có bao nhiêu bạn giỏi ít nhất một môn?`, a: U,
          lg: `Bước 1: ${M("n(T \\cup L \\cup H) = n(T) + n(L) + n(H) - n(T \\cap L) - n(T \\cap H) - n(L \\cap H) + n(T \\cap L \\cap H)")}.\nBước 2: ${M(T + " + " + L + " + " + H + " - " + TL + " - " + TH + " - " + LH + " + " + ALL + " = " + U)}.\nKết luận: ${U} bạn.` }; },
      r => { const ab = R(r, 3, 12), a = ab + R(r, 3, 15), b = ab + R(r, 3, 15), only = a - ab, ok = r() < 0.5, cl = ok ? only : a;
        return { t: "tf", q: `Có ${M(a)} bạn thích bóng đá, ${M(b)} bạn thích cầu lông, ${M(ab)} bạn thích cả hai. Số bạn **chỉ** thích bóng đá là ${M(cl)}.`, a: cl === only,
          lg: `Bước 1: Chỉ thích bóng đá ${M("= " + a + " - " + ab + " = " + only)}.\nKết luận: Khẳng định ${cl === only ? "ĐÚNG" : "SAI"}.` }; }
    ],
    [ // 9. phép toán tập hợp hữu hạn
      r => { const A = SH(r, [1, 2, 3, 4, 5, 6, 7, 8, 9, 10]).slice(0, 5).sort((a, b) => a - b), B = SH(r, [1, 2, 3, 4, 5, 6, 7, 8, 9, 10]).slice(0, 5).sort((a, b) => a - b); const I = A.filter(x => B.includes(x)); const good = M("A \\cap B = " + (I.length ? set(I) : "\\varnothing"));
        return { t: "mc", q: `Cho ${M("A = " + set(A))}, ${M("B = " + set(B))}. Tìm ${M("A \\cap B")}.`, a: good, d: uniq(good, [M("A \\cap B = " + set([...new Set([...A, ...B])].sort((a, b) => a - b))), M("A \\cap B = " + set(A.filter(x => !B.includes(x)).length ? A.filter(x => !B.includes(x)) : [0])), M("A \\cap B = " + set(B)), M("A \\cap B = " + set(A)), M("A \\cap B = \\varnothing"), M("A \\cap B = " + set(I.concat([11])))]).slice(0, 3),
          lg: `Bước 1: ${M("A \\cap B")} gồm các phần tử thuộc cả ${M("A")} và ${M("B")}.\nKết luận: ${good}.` }; },
      r => { const k = R(r, 3, 12); const A = [], B = []; for (let x = 1; x <= 30; x++) { if (x % 2 === 0 && x <= 2 * k) A.push(x); if (x % 3 === 0 && x <= 3 * k) B.push(x); } const U = new Set([...A, ...B]).size;
        return { t: "num", q: `Cho ${M("A")} là tập các số chẵn dương không vượt quá ${M(2 * k)}, ${M("B")} là tập các bội dương của 3 không vượt quá ${M(3 * k)}. Tập ${M("A \\cup B")} có bao nhiêu phần tử?`, a: U,
          lg: `Bước 1: ${M("n(A) = " + A.length)}, ${M("n(B) = " + B.length)}, ${M("A \\cap B")} là các bội của 6 không vượt quá ${Math.min(2 * k, 3 * k)}: ${M("n(A \\cap B) = " + (A.length + B.length - U))}.\nBước 2: ${M("n(A \\cup B) = " + A.length + " + " + B.length + " - " + (A.length + B.length - U) + " = " + U)}.\nKết luận: ${U}.` }; }
    ],
    [ // 10. tham số (điểm 9–10)
      r => { const a = RN(r, -10, 0), b = a + R(r, 5, 12), k = R(r, 1, 4); const lo = a, hi = b - k; let cnt = 0; for (let m = lo; m <= hi; m++) cnt++;
        return { t: "num", q: `Cho ${M("A = (m; m + " + k + ")")}, ${M("B = [" + a + "; " + b + "]")}. Có bao nhiêu số nguyên ${M("m")} để ${M("A \\subset B")}?`, a: cnt,
          lg: `Bước 1: ${M("A \\subset B \\Leftrightarrow \\begin{cases} m \\ge " + a + " \\\\ m + " + k + " \\le " + b + " \\end{cases} \\Leftrightarrow " + a + " \\le m \\le " + (b - k))}.\nBước 2: Số giá trị nguyên: ${M((b - k) + " - " + par(a) + " + 1 = " + cnt)}.\nKết luận: ${cnt}.` }; },
      r => { const a = RN(r, -6, 4), b = a + R(r, 2, 6), k = R(r, 1, 4), n = 15; let cnt = 0; for (let m = -n; m <= n; m++) if (m < b && m + k > a) cnt++;
        return { t: "num", q: `Cho ${M("A = (m; m + " + k + ")")}, ${M("B = (" + a + "; " + b + ")")}. Có bao nhiêu số nguyên ${M("m \\in [-" + n + "; " + n + "]")} để ${M("A \\cap B \\ne \\varnothing")}?`, a: cnt,
          lg: `Bước 1: ${M("A \\cap B \\ne \\varnothing \\Leftrightarrow m < " + b + " \\text{ và } m + " + k + " > " + a)}, tức ${M(F(a - k, 1) + " < m < " + b)}.\nBước 2: Các số nguyên ${M("m")} từ ${Math.max(a - k + 1, -n)} đến ${Math.min(b - 1, n)}.\nKết luận: ${cnt}.` }; }
    ]
  ];
  const L = window.GAME_DE["10"][0].lv;
  ADD.forEach((gs, i) => L[i].push(...gs));
})();
/* =====================================================================
   VẠN GIỚI TOÁN TIÊN – BÍ CẢNH LỚP 10 · CHƯƠNG V. CÁC SỐ ĐẶC TRƯNG CỦA MẪU SỐ LIỆU KHÔNG GHÉP NHÓM
   (SGK Toán 10 Kết nối tri thức, tập một – Bài 12, 13, 14 và Bài tập cuối chương V) – mã chương GAME_DE["10"][4]
   160 mẫu: cảnh giới 1–6 mỗi cảnh giới 10 mẫu (NB, TH); cảnh giới 7–9 mỗi cảnh giới 20 mẫu (VD); cảnh giới 10: 40 mẫu (VDC).
   Mỗi mẫu là hàm g(rng) sinh câu đổi số (≥ 100 bản khác nhau / mẫu).
   Lời giải 2 tầng: "Bước n: <bản ngắn> ⟦<bản siêu chi tiết>⟧" – web chỉ hiện bản ngắn, nút "Xem chi tiết" mở mọi khối ⟦…⟧.
   Tứ phân vị theo đúng quy ước SGK KNTT 10: Q2 = trung vị; Q1 (Q3) là trung vị của nửa số liệu bên trái (bên phải) Q2,
   khi n lẻ KHÔNG tính Q2 vào hai nửa. Phương sai s² = (1/n)·Σ(xᵢ − x̄)².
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
  // một bước lời giải 2 tầng
  const S = (ngan, ct, dt, lam, them) => ngan + " ⟦Công thức dùng: " + ct + "\nDùng thế nào: " + dt + "\nLàm chi tiết:\n" + lam.map(x => "• " + x).join("\n") + (them ? "\n" + them : "") + "⟧";
  const LG = (pt, steps, kl) => "Phân tích: " + pt + "\n" + steps.map((s, i) => "Bước " + (i + 1) + ": " + s).join("\n") + "\nKết luận: " + kl;
  const bump = (a, k) => String(a).replace(/(\d+)(?!.*\d)/, t => String(+t + k));
  const D3 = (a, arr, more) => { let d = uniq(a, arr.filter(x => !/NaN|undefined|Infinity/.test(String(x)))); let k = 1; while (d.length < 3) { d = uniq(a, d.concat(more ? more(k) : [bump(a, k)])); k++; } return d.slice(0, 3); };
  const SV = (w, h, body) => `<svg viewBox="0 0 ${w} ${h}" class="tc-fig" xmlns="http://www.w3.org/2000/svg" font-family="Times New Roman,serif" font-size="12">${body}</svg>`;
  const MAU = [];
  // mỗi hàm sinh có thể trả null (bộ số không đẹp) → tự sinh lại với cùng dòng ngẫu nhiên
    // tham số kiểm định c: làm sạch sai số dấu phẩy động (1.9599999999 → 1.96) để khớp số in trong đề
  const cln = v => typeof v === "number" ? Math.round(v * 1e9) / 1e9 : Array.isArray(v) ? v.map(cln) : v && typeof v === "object" ? Object.fromEntries(Object.entries(v).map(([k, w]) => [k, cln(w)])) : v;
  const add = (lv, bai, dang, nguon, f0) => MAU.push({ lv, bai, dang, nguon, f: r => { for (let t = 0; t < 600; t++) { const q = f0(r); if (q) { if (q.c) q.c = cln(q.c); return q; } } throw new Error("không sinh được bộ số đẹp"); } });

  /* ---------- số: làm tròn, định dạng ---------- */
  const rd = (x, k) => { const p = 10 ** k; return Math.round(x * p + (x >= 0 ? 1e-9 : -1e-9)) / p; };
  const tie = (x, k) => { const y = Math.abs(x) * 10 ** k, f = y - Math.floor(y); return Math.abs(f - 0.5) < 1e-6; }; // sát nửa đơn vị → tránh
  const ex = (x, k) => Math.abs(x * 10 ** k - Math.round(x * 10 ** k)) < 1e-7; // x có tối đa k chữ số thập phân
  const fs = x => { const v = Math.round(x * 1e6) / 1e6; return String(Object.is(v, -0) ? 0 : v); };
  const grp = (s, sep) => s.replace(/^(-?)(\d+)/, (_, g, d) => g + (d.length > 4 ? d.replace(/\B(?=(\d{3})+(?!\d))/g, sep) : d));
  const F = x => grp(fs(x), "\\,").replace(".", "{,}");   // trong công thức
  const T = x => grp(fs(x), " ").replace(".", ",");      // trong lời văn, trong hình
  const A = x => fs(x);                                   // đáp số trả lời ngắn
  const len4 = x => fs(x).length <= 4;
  const LM = a => a.map(F).join("$; $");                   // liệt kê mẫu số liệu: mỗi số một công thức riêng để xuống dòng được (dùng trong M(...))
  const HANG = { "-4": "hàng chục nghìn", "-3": "hàng nghìn", "-2": "hàng trăm", "-1": "hàng chục", "0": "hàng đơn vị", "1": "hàng phần mười", "2": "hàng phần trăm", "3": "hàng phần nghìn", "4": "hàng phần chục nghìn" };
  const DV = { "-4": 10000, "-3": 1000, "-2": 100, "-1": 10, "0": 1, "1": 0.1, "2": 0.01, "3": 0.001, "4": 0.0001 };

  /* ---------- thống kê (quy ước SGK KNTT 10) ---------- */
  const sum = a => a.reduce((s, x) => s + x, 0);
  const mean = a => sum(a) / a.length;
  const srt = a => a.slice().sort((p, q) => p - q);
  const med = a => { const s = srt(a), n = s.length; return n % 2 ? s[(n - 1) / 2] : (s[n / 2 - 1] + s[n / 2]) / 2; };
  const halves = a => { const s = srt(a), n = s.length, h = Math.floor(n / 2); return [s.slice(0, h), s.slice(n % 2 ? h + 1 : h)]; };
  const qs = a => { const [lo, hi] = halves(a); return [med(lo), med(a), med(hi)]; };
  const vr = a => { const m = mean(a); return sum(a.map(x => (x - m) ** 2)) / a.length; };
  const sd = a => Math.sqrt(vr(a));
  const cntMap = a => { const c = new Map(); a.forEach(x => c.set(x, (c.get(x) || 0) + 1)); return c; };
  const modes = a => { const c = cntMap(a), mx = Math.max(...c.values()); return srt([...c.keys()].filter(k => c.get(k) === mx)); };
  const EXP = (v, m) => v.flatMap((x, i) => Array(m[i]).fill(x));
  const rng0 = a => Math.max(...a) - Math.min(...a);
  const outl = a => { const [q1, , q3] = qs(a), d = q3 - q1; return a.filter(x => x > q3 + 1.5 * d + 1e-9 || x < q1 - 1.5 * d - 1e-9); };
  const distinct = a => new Set(a.map(fs)).size === a.length;
  const nonDec = a => a.every((x, i) => !i || a[i - 1] <= x);

  /* ---------- bảng số liệu và biểu đồ (SVG) ---------- */
  const tw = s => String(s).replace(/<[^>]+>/g, "").length * 6.4;
  const figT = rows => { // rows: [[nhãn, ô1, ô2, …], …] – hàng đầu nền xanh nhạt, viền navy
    const k = rows[0].length - 1, h = 26;
    const lw = Math.round(Math.max(...rows.map(r => tw(r[0]))) + 18);
    const cw = Math.round(Math.max(32, ...rows.flatMap(r => r.slice(1).map(c => tw(c) + 14))));
    const W = lw + k * cw + 2, HH = rows.length * h + 2; let b = "";
    b += `<rect x="1" y="1" width="${W - 2}" height="${h}" fill="#dff3ff"/>`;
    rows.forEach((row, i) => row.forEach((c, j) => {
      const x = j === 0 ? 1 + lw / 2 : 1 + lw + (j - 0.5) * cw;
      b += `<text x="${x}" y="${1 + i * h + 17}" text-anchor="middle"${j === 0 || i === 0 ? ' font-weight="bold"' : ""} fill="#0b1f5c">${c}</text>`;
    }));
    for (let i = 0; i <= rows.length; i++) b += `<line x1="1" y1="${1 + i * h}" x2="${W - 1}" y2="${1 + i * h}" stroke="#0b1f5c" stroke-width="${i === 0 || i === rows.length ? 1.8 : 1.2}"/>`;
    for (let j = 0; j <= k + 1; j++) { const x = j === 0 ? 1 : j === 1 ? 1 + lw : 1 + lw + (j - 1) * cw; b += `<line x1="${x}" y1="1" x2="${x}" y2="${HH - 1}" stroke="#0b1f5c" stroke-width="${j === 0 || j === k + 1 ? 1.8 : 1.2}"/>`; }
    return SV(W, HH, b);
  };
  const figTF = (h1, v, h2, m) => figT([[h1, ...v.map(T)], [h2, ...m.map(T)]]); // bảng tần số 2 hàng
  const figB = (v, m, xl, yl) => { // biểu đồ cột: nhãn trục hoành = giá trị, số trên đầu cột = tần số
    const k = v.length, bw = 30, gap = 18, x0 = 46, top = 26, Hc = 150, mx = Math.max(...m);
    const W = x0 + k * (bw + gap) + 40, HH = top + Hc + 44; let b = "";
    const step = mx <= 6 ? 1 : mx <= 12 ? 2 : mx <= 30 ? 5 : 10, ym = Math.ceil(mx / step) * step, sc = Hc / ym;
    for (let y = step; y <= ym; y += step) b += `<line x1="${x0}" y1="${top + Hc - y * sc}" x2="${W - 24}" y2="${top + Hc - y * sc}" stroke="#0b1f5c" stroke-width="0.6" stroke-dasharray="3 3" opacity="0.55"/>`;
    v.forEach((x, i) => { const X = x0 + gap / 2 + i * (bw + gap), hh = m[i] * sc;
      b += `<rect x="${X}" y="${top + Hc - hh}" width="${bw}" height="${hh}" fill="#22D1FD" fill-opacity="0.35" stroke="#0b1f5c" stroke-width="1.6"/>`;
      b += `<text x="${X + bw / 2}" y="${top + Hc + 16}" text-anchor="middle" fill="#0b1f5c">${T(x)}</text>`;
      b += `<text x="${X + bw / 2}" y="${top + Hc - hh - 5}" text-anchor="middle" font-weight="bold" fill="#0b1f5c">${T(m[i])}</text>`; });
    b += `<line x1="${x0}" y1="${top + Hc}" x2="${W - 14}" y2="${top + Hc}" stroke="#0b1f5c" stroke-width="1.8"/><path d="M${W - 14} ${top + Hc - 4} L${W - 6} ${top + Hc} L${W - 14} ${top + Hc + 4}Z" fill="#0b1f5c"/>`;
    b += `<line x1="${x0}" y1="${top + Hc}" x2="${x0}" y2="${top - 14}" stroke="#0b1f5c" stroke-width="1.8"/><path d="M${x0 - 4} ${top - 14} L${x0} ${top - 22} L${x0 + 4} ${top - 14}Z" fill="#0b1f5c"/>`;
    b += `<text x="${x0 + 8}" y="${top - 12}" font-style="italic" fill="#0b1f5c">${yl}</text><text x="${W - 8}" y="${top + Hc + 34}" text-anchor="end" font-style="italic" fill="#0b1f5c">${xl}</text>`;
    return SV(W, HH, b);
  };

  /* ---------- bối cảnh số liệu ---------- */
  // t: tên đại lượng, ai: đối tượng, dv: đơn vị, h1/h2: nhãn bảng, [lo, hi]: miền giá trị nguyên, d: số chữ số thập phân
  const CX = [
    { t: "điểm kiểm tra môn Toán", ai: "học sinh", dv: "điểm", h1: "Điểm", h2: "Số học sinh", lo: 3, hi: 10 },
    { t: "số giờ tự học mỗi ngày", ai: "học sinh", dv: "giờ", h1: "Số giờ", h2: "Số học sinh", lo: 1, hi: 8 },
    { t: "số cuốn sách đọc trong tháng", ai: "bạn", dv: "cuốn", h1: "Số sách", h2: "Số bạn", lo: 0, hi: 9 },
    { t: "số lần đi học muộn trong học kì", ai: "học sinh", dv: "lần", h1: "Số lần", h2: "Số học sinh", lo: 0, hi: 7 },
    { t: "số con trong mỗi hộ gia đình", ai: "hộ gia đình", dv: "con", h1: "Số con", h2: "Số hộ", lo: 0, hi: 6 },
    { t: "số bàn thắng mỗi trận", ai: "trận đấu", dv: "bàn", h1: "Số bàn thắng", h2: "Số trận", lo: 0, hi: 7 },
    { t: "cỡ giày bán được trong tuần", ai: "đôi giày", dv: "", h1: "Cỡ giày", h2: "Số đôi", lo: 36, hi: 44 },
    { t: "số điểm của một xạ thủ mỗi lần bắn", ai: "lần bắn", dv: "điểm", h1: "Số điểm", h2: "Số lần", lo: 3, hi: 10 },
    { t: "tuổi của các em tham gia câu lạc bộ", ai: "em", dv: "tuổi", h1: "Tuổi", h2: "Số em", lo: 6, hi: 15 },
    { t: "số tin nhắn gửi trong một giờ", ai: "bạn", dv: "tin", h1: "Số tin nhắn", h2: "Số bạn", lo: 2, hi: 12 }
  ];
  const CL = [ // bối cảnh cho mẫu dạng liệt kê (giá trị nguyên lớn hơn)
    { t: "chiều cao", dv: "cm", ai: "học sinh", lo: 148, hi: 178 },
    { t: "cân nặng", dv: "kg", ai: "học sinh", lo: 38, hi: 70 },
    { t: "thời gian chạy 100 m", dv: "giây", ai: "học sinh", lo: 12, hi: 19 },
    { t: "nhiệt độ cao nhất trong ngày", dv: "°C", ai: "ngày", lo: 18, hi: 38 },
    { t: "điểm thi môn Ngữ văn", dv: "điểm", ai: "học sinh", lo: 3, hi: 10 },
    { t: "số sản phẩm làm được trong một ca", dv: "sản phẩm", ai: "công nhân", lo: 20, hi: 60 },
    { t: "lượng mưa trong ngày", dv: "mm", ai: "ngày", lo: 5, hi: 60 },
    { t: "giá một cuốn sách", dv: "nghìn đồng", ai: "cuốn sách", lo: 25, hi: 95 },
    { t: "số khách đến cửa hàng trong ngày", dv: "khách", ai: "ngày", lo: 30, hi: 99 },
    { t: "thời gian sạc đầy pin điện thoại", dv: "phút", ai: "lần sạc", lo: 50, hi: 99 }
  ];
  const DVt = c => c.dv ? " (đơn vị: " + c.dv + ")" : "";
  const dvs = c => c.dv ? " " + c.dv : "";
  const rint = (r, n, lo, hi) => Array.from({ length: n }, () => R(r, lo, hi));
  const SRC1 = "Phát triển từ 10 đề ôn tập cuối học kì 1 Toán 10 năm 2026–2027 theo cấu trúc mới (toanmath.com)";
  const SRC2 = "Phát triển từ bộ đề ôn tập cuối kì 1 Toán 10 năm 2026–2027 chương trình mới thống nhất SGK (toanmath.com)";
  const DE = s => "Phát triển từ đề cuối kì 1 Toán 10 năm 2025–2026 trường " + s + " (toanmath.com)";
  const KA = DE("THPT Kiến An – Hải Phòng"), NTR = DE("THPT Nguyễn Trãi (Hội An) – Đà Nẵng"), HV = DE("THPT Hòa Vang – Đà Nẵng"), PL = DE("THPT Phú Lộc – Huế");
  const SGK = b => "Phát triển từ dạng toán SGK Toán 10 KNTT – " + b;
  const B12 = "Bài 12. Số gần đúng và sai số", B13 = "Bài 13. Các số đặc trưng đo xu thế trung tâm", B14 = "Bài 14. Các số đặc trưng đo độ phân tán", BCC = "Bài tập cuối chương V";

  /* ---------- các bước lời giải dùng chung ---------- */
  const stSort = (a, ten) => { const s = srt(a), n = s.length;
    return S(`Sắp xếp theo thứ tự không giảm: ${M(LM(s))} (cỡ mẫu ${M("n = " + n)}).`,
      `Muốn tìm trung vị và tứ phân vị, phải sắp xếp mẫu số liệu theo thứ tự không giảm (từ nhỏ đến lớn).`,
      `Viết lại ${ten || "các giá trị"} từ nhỏ đến lớn; giá trị nào lặp lại thì viết đủ số lần lặp.`,
      [`Giá trị nhỏ nhất là ${M(F(s[0]))}, giá trị lớn nhất là ${M(F(s[n - 1]))}.`, `Đếm lại: có đủ ${M(n)} giá trị, khớp với cỡ mẫu.`],
      `Lỗi hay gặp: tìm trung vị ngay trên dãy chưa sắp xếp, hoặc bỏ sót giá trị lặp lại.`); };
  const posMed = n => n % 2 ? `${M(n)} lẻ nên trung vị là số ở vị trí thứ ${M("\\dfrac{" + n + " + 1}{2} = " + (n + 1) / 2)}` : `${M(n)} chẵn nên trung vị là trung bình cộng hai số ở vị trí thứ ${M(n / 2)} và ${M(n / 2 + 1)}`;
  const medTxt = s => { const n = s.length; return n % 2 ? F(s[(n - 1) / 2]) : `\\dfrac{${F(s[n / 2 - 1])} + ${F(s[n / 2])}}{2} = ${F((s[n / 2 - 1] + s[n / 2]) / 2)}`; };
  const stMed = (a, lab) => { const s = srt(a), n = s.length, me = med(s); lab = lab || "M_e";
    return S(`${M(lab + " = " + medTxt(s))}.`,
      `Trung vị ${M("M_e")} của mẫu đã sắp xếp không giảm ${M("x_1 \\le x_2 \\le \\dots \\le x_n")}: nếu ${M("n")} lẻ thì ${M("M_e = x_{\\frac{n+1}{2}}")}; nếu ${M("n")} chẵn thì ${M("M_e = \\dfrac{1}{2}\\left(x_{\\frac{n}{2}} + x_{\\frac{n}{2}+1}\\right)")}.`,
      `Xét tính chẵn lẻ của cỡ mẫu ${M("n = " + n)} để biết lấy một số ở giữa hay trung bình hai số ở giữa.`,
      [`Cỡ mẫu ${posMed(n)}.`, n % 2 ? `Số ở vị trí đó là ${M(F(me))}.` : `Hai số đó là ${M(F(s[n / 2 - 1]))} và ${M(F(s[n / 2]))}; trung bình cộng bằng ${M(F(me))}.`],
      `Kiểm tra lại: số giá trị đứng trước và đứng sau trung vị phải bằng nhau.`); };
  const stQ = (a, which) => { // which: "13" (cả Q1, Q3) | "1" | "3"
    const s = srt(a), n = s.length, [lo, hi] = halves(s), q1 = med(lo), q3 = med(hi), out = [];
    const why = n % 2 ? `Vì ${M("n = " + n)} lẻ nên **không** tính ${M("Q_2 = " + F(med(s)))} (số ở vị trí thứ ${M((n + 1) / 2)}) vào hai nửa.` : `Vì ${M("n = " + n)} chẵn nên chia đôi: ${M(n / 2)} số đầu và ${M(n / 2)} số cuối.`;
    const one = (lab, part, val, ben) => S(`${M(lab + " = " + medTxt(part))} (trung vị của nửa ${ben}: ${M(LM(part))}).`,
      `Theo SGK: ${M("Q_1")} là trung vị của nửa số liệu bên trái ${M("Q_2")}, ${M("Q_3")} là trung vị của nửa số liệu bên phải ${M("Q_2")} (khi ${M("n")} lẻ, không tính ${M("Q_2")} vào hai nửa).`,
      `Lấy nửa ${ben} của mẫu đã sắp xếp (có ${M(part.length)} số) rồi tìm trung vị của nửa đó.`,
      [why, `Nửa ${ben}: ${M(LM(part))}.`, `Nửa này có ${part.length} số, ${part.length % 2 ? `số chính giữa là số thứ ${M((part.length + 1) / 2)}` : `trung bình hai số thứ ${M(part.length / 2)} và ${M(part.length / 2 + 1)}`}: ${M(lab + " = " + F(val))}.`],
      lab === "Q_1" ? `Lỗi hay gặp: khi ${M("n")} lẻ lại tính cả ${M("Q_2")} vào nửa dưới – sai quy ước SGK Kết nối tri thức.` : `Kiểm tra lại: ${M("Q_1 \\le Q_2 \\le Q_3")}.`);
    if (which !== "3") out.push(one("Q_1", lo, q1, "dưới (bên trái)"));
    if (which !== "1") out.push(one("Q_3", hi, q3, "trên (bên phải)"));
    return out; };
  const sumTxt = a => a.map(F).join(" + ");
  const stMean = (a, lab) => { const n = a.length, m = mean(a), ex2 = ex(m, 4); lab = lab || "\\overline{x}";
    return S(`${M(lab + " = \\dfrac{" + (n <= 6 ? sumTxt(a) : F(sum(a))) + "}{" + n + "} " + (ex2 ? "= " : "\\approx ") + F(ex2 ? m : rd(m, 4)))}.`,
      `Số trung bình ${M("\\overline{x} = \\dfrac{x_1 + x_2 + \\dots + x_n}{n}")} (tổng các giá trị chia cho cỡ mẫu).`,
      `Cộng tất cả ${n} giá trị rồi chia cho ${M("n = " + n)}.`,
      [`Tổng các giá trị: ${M(sumTxt(a) + " = " + F(sum(a)))}.`, `Chia cho cỡ mẫu: ${M(F(sum(a)) + " : " + n + (ex2 ? " = " : " \\approx ") + F(ex2 ? m : rd(m, 4)))}.`],
      `Kiểm tra lại: số trung bình luôn nằm giữa giá trị nhỏ nhất và lớn nhất.`); };
  const prodTxt = (v, m) => v.map((x, i) => m[i] + " \\cdot " + F(x)).join(" + ");
  const stMeanT = (v, m, lab) => { const n = sum(m), s = sum(v.map((x, i) => x * m[i])), mu = s / n, e = ex(mu, 4); lab = lab || "\\overline{x}";
    return S(`${M(lab + " = \\dfrac{" + (v.length <= 3 ? prodTxt(v, m) : F(s)) + "}{" + n + "} " + (e ? "= " : "\\approx ") + F(e ? mu : rd(mu, 4)))}.`,
      `Mẫu cho dưới dạng bảng tần số (giá trị ${M("x_i")} có tần số ${M("m_i")}): ${M("\\overline{x} = \\dfrac{m_1x_1 + m_2x_2 + \\dots + m_kx_k}{n}")}, với ${M("n = m_1 + m_2 + \\dots + m_k")}.`,
      `Nhân mỗi giá trị với tần số của nó, cộng lại rồi chia cho cỡ mẫu.`,
      [`Cỡ mẫu: ${M("n = " + m.join(" + ") + " = " + n)}.`, `Tổng: ${M(prodTxt(v, m) + " = " + F(s))}.`, `Số trung bình: ${M(F(s) + " : " + n + (e ? " = " : " \\approx ") + F(e ? mu : rd(mu, 4)))}.`],
      `Lỗi hay gặp: chia cho số cột ${M("k = " + v.length)} thay vì chia cho cỡ mẫu ${M("n = " + n)}.`); };
  const dev2 = (a, m) => a.map(x => "(" + F(x) + " - " + F(m) + ")^2").join(" + ");
  const stVar = (a, lab) => { const n = a.length, m = mean(a), s2 = vr(a), e = ex(s2, 4), mm = ex(m, 4) ? m : null; lab = lab || "s^2";
    const body = mm !== null && n <= 10 ? dev2(a, m) : null, sx2 = sum(a.map(x => x * x));
    return S(`${M(lab + " = " + (body ? "\\dfrac{1}{" + n + "}[" + body + "] " : "\\dfrac{" + F(sx2) + "}{" + n + "} - " + (mm !== null ? F(m) : "\\overline{x}") + "^2 ") + (e ? "= " : "\\approx ") + F(e ? s2 : rd(s2, 4)))}.`,
      `Phương sai ${M("s^2 = \\dfrac{1}{n}\\left[(x_1 - \\overline{x})^2 + \\dots + (x_n - \\overline{x})^2\\right]")}, hay ${M("s^2 = \\dfrac{1}{n}\\left(x_1^2 + \\dots + x_n^2\\right) - \\overline{x}^2")}.`,
      body ? `Lấy từng giá trị trừ ${M("\\overline{x} = " + F(m))}, bình phương, cộng lại rồi chia cho ${M("n = " + n)}.` : `Dùng công thức thứ hai: trung bình các bình phương trừ bình phương số trung bình.`,
      body ? [`Các bình phương độ lệch: ${M(a.map(x => F(rd((x - m) ** 2, 6))).join("$; $"))}.`, `Tổng: ${M(F(rd(n * s2, 6)))}; chia cho ${M(n)}: ${M("s^2 " + (e ? "= " : "\\approx ") + F(e ? s2 : rd(s2, 4)))}.`]
        : [`Tổng bình phương: ${M("x_1^2 + \\dots + x_n^2 = " + F(rd(sx2, 6)))}.`, `${M("\\overline{x} " + (mm !== null ? "= " + F(m) : "\\approx " + F(rd(m, 4))))}.`, `${M("s^2 = " + F(rd(sx2, 6)) + " : " + n + " - " + (mm !== null ? F(m) : F(rd(m, 4))) + "^2 " + (e ? "= " : "\\approx ") + F(e ? s2 : rd(s2, 4)))}.`],
      `Lỗi hay gặp: chia cho ${M("n - 1")} – SGK Toán 10 KNTT chia cho ${M("n")}.`); };
  const stVarT = (v, m, lab) => { const n = sum(m), mu = sum(v.map((x, i) => x * m[i])) / n, s2 = sum(v.map((x, i) => m[i] * (x - mu) ** 2)) / n, e = ex(s2, 4), em = ex(mu, 4); lab = lab || "s^2";
    const sx2 = sum(v.map((x, i) => m[i] * x * x));
    const body = em ? v.map((x, i) => m[i] + "(" + F(x) + " - " + F(mu) + ")^2").join(" + ") : null;
    return S(`${M(lab + " = " + (body ? "\\dfrac{1}{" + n + "}[" + body + "] " : "\\dfrac{" + F(sx2) + "}{" + n + "} - \\overline{x}^2 ") + (e ? "= " : "\\approx ") + F(e ? s2 : rd(s2, 4)))}.`,
      `Với bảng tần số: ${M("s^2 = \\dfrac{1}{n}\\left[m_1(x_1 - \\overline{x})^2 + \\dots + m_k(x_k - \\overline{x})^2\\right]")}, hay ${M("s^2 = \\dfrac{1}{n}\\left(m_1x_1^2 + \\dots + m_kx_k^2\\right) - \\overline{x}^2")}.`,
      body ? `Mỗi độ lệch bình phương nhân với tần số tương ứng, cộng lại, chia cho ${M("n = " + n)}.` : `Dùng công thức thứ hai cho gọn: tính ${M("\\sum m_ix_i^2")} rồi trừ ${M("\\overline{x}^2")}.`,
      body ? [`${M("\\overline{x} = " + F(mu))}.`, `Tổng ${M("\\sum m_i(x_i - \\overline{x})^2 = " + F(rd(n * s2, 6)))}.`, `Chia cho ${M(n)}: ${M("s^2 " + (e ? "= " : "\\approx ") + F(e ? s2 : rd(s2, 4)))}.`]
        : [`${M("\\sum m_ix_i^2 = " + v.map((x, i) => m[i] + " \\cdot " + F(x) + "^2").join(" + ") + " = " + F(rd(sx2, 6)))}.`, `${M("\\overline{x} \\approx " + F(rd(mu, 4)))}.`, `${M("s^2 = \\dfrac{" + F(rd(sx2, 6)) + "}{" + n + "} - \\overline{x}^2 \\approx " + F(rd(s2, 4)))}.`],
      `Lỗi hay gặp: quên nhân tần số ${M("m_i")} vào bình phương độ lệch.`); };
  const stSD = (s2, k) => { const s = Math.sqrt(s2), e = ex(s, 6);
    return S(`${M("s = \\sqrt{s^2} " + (e ? "= " : "\\approx ") + F(e ? s : rd(s, 4)) + (e || k == null ? "" : " \\approx " + F(rd(s, k))))}.`,
      `Độ lệch chuẩn là căn bậc hai số học của phương sai: ${M("s = \\sqrt{s^2}")}.`,
      `Lấy căn bậc hai của phương sai vừa tính${k == null ? "" : ", rồi làm tròn đến " + HANG[k]}.`,
      [`${M("s = \\sqrt{" + F(rd(s2, 6)) + "} " + (e ? "= " : "\\approx ") + F(e ? s : rd(s, 6)))}.`].concat(e || k == null ? [] : [`Làm tròn đến ${HANG[k]}: ${M("s \\approx " + F(rd(s, k)))}.`]),
      `Lỗi hay gặp: nhầm độ lệch chuẩn với phương sai (quên lấy căn).`); };
  const stRange = a => { const mx = Math.max(...a), mn = Math.min(...a);
    return S(`${M("R = " + F(mx) + " - " + F(mn) + " = " + F(mx - mn))}.`, `Khoảng biến thiên ${M("R = x_{\\max} - x_{\\min}")} (giá trị lớn nhất trừ giá trị nhỏ nhất).`,
      `Tìm giá trị lớn nhất, nhỏ nhất của mẫu rồi lấy hiệu.`, [`Giá trị lớn nhất: ${M(F(mx))}; giá trị nhỏ nhất: ${M(F(mn))}.`, `${M("R = " + F(mx) + " - " + F(mn) + " = " + F(mx - mn))}.`],
      `Lỗi hay gặp: lấy hiệu của tần số lớn nhất và nhỏ nhất – khoảng biến thiên tính trên **giá trị**.`); };
  const stIQR = (q1, q3) => S(`${M("\\Delta_Q = Q_3 - Q_1 = " + F(q3) + " - " + F(q1) + " = " + F(q3 - q1))}.`, `Khoảng tứ phân vị ${M("\\Delta_Q = Q_3 - Q_1")}.`,
    `Lấy tứ phân vị thứ ba trừ tứ phân vị thứ nhất.`, [`${M("Q_3 = " + F(q3))}, ${M("Q_1 = " + F(q1))}.`, `${M("\\Delta_Q = " + F(q3 - q1))}.`], `Mẹo nhớ: ${M("\\Delta_Q")} là độ dài khoảng chứa khoảng 50% số liệu ở giữa.`);
  const stFence = (q1, q3) => { const d = q3 - q1, up = q3 + 1.5 * d, lo = q1 - 1.5 * d;
    return S(`${M("Q_3 + 1{,}5\\Delta_Q = " + F(up))}, ${M("Q_1 - 1{,}5\\Delta_Q = " + F(lo))}.`,
      `Giá trị ${M("x")} của mẫu là **giá trị bất thường** nếu ${M("x > Q_3 + 1{,}5\\Delta_Q")} hoặc ${M("x < Q_1 - 1{,}5\\Delta_Q")}.`,
      `Tính ${M("\\Delta_Q = Q_3 - Q_1")} rồi tính hai ngưỡng.`,
      [`${M("\\Delta_Q = " + F(q3) + " - " + F(q1) + " = " + F(d))}.`, `Ngưỡng trên: ${M(F(q3) + " + 1{,}5 \\cdot " + F(d) + " = " + F(up))}.`, `Ngưỡng dưới: ${M(F(q1) + " - 1{,}5 \\cdot " + F(d) + " = " + F(lo))}.`],
      `Lỗi hay gặp: dùng ${M("1{,}5 \\cdot Q_3")} thay cho ${M("Q_3 + 1{,}5\\Delta_Q")}.`); };
  const stFreqTab = (v, m, ten) => S(`Đọc bảng: ${v.map((x, i) => M(F(x)) + " có tần số " + M(m[i])).join("; ")}.`,
    `Trong bảng tần số, tần số ${M("m_i")} là số lần giá trị ${M("x_i")} xuất hiện; cỡ mẫu ${M("n = m_1 + \\dots + m_k")}.`,
    `Đọc từng cột của bảng: hàng trên là giá trị, hàng dưới là tần số.`,
    [`Cỡ mẫu ${M("n = " + m.join(" + ") + " = " + sum(m))}.`, `${ten ? ten + ": " : ""}${M(v.length)} giá trị khác nhau, xếp tăng dần từ ${M(F(v[0]))} đến ${M(F(v[v.length - 1]))}.`]);
  const posTxt = (v, m) => { let c = 0; return v.map((x, i) => { const a = c + 1; c += m[i]; return `giá trị ${M(F(x))} chiếm vị trí ${a === c ? "thứ " + M(a) : "từ " + M(a) + " đến " + M(c)}`; }).join("; "); };
  const stPosT = (v, m) => S(`Vị trí các giá trị trong mẫu đã xếp: ${posTxt(v, m)}.`,
    `Bảng tần số có giá trị tăng dần thì mẫu đã được sắp xếp không giảm; giá trị ${M("x_i")} chiếm ${M("m_i")} vị trí liên tiếp.`,
    `Cộng dồn tần số để biết mỗi giá trị chiếm từ vị trí nào đến vị trí nào.`,
    [`Tần số cộng dồn: ${m.map((_, i) => M(sum(m.slice(0, i + 1)))).join("; ")}.`, `Cỡ mẫu ${M("n = " + sum(m))}.`],
    `Mẹo nhớ: số ở vị trí thứ ${M("p")} là giá trị đầu tiên có tần số cộng dồn ${M("\\ge p")}.`);
  /* ======================= CẢNH GIỚI 1 – NHẬN BIẾT ======================= */
  const intro = (c, n) => `Cho mẫu số liệu về ${c.t}${DVt(c)} của ${n} ${c.ai}:`;
  const meanInt = (r, n, lo, hi) => { const a = rint(r, n - 1, lo, hi); let s = sum(a), last = null; for (let t = 0; t < 40; t++) { const v = R(r, lo, hi); if ((s + v) % n === 0) { last = v; break; } } if (last === null) return null; a.push(last); return a; };
  // 001 số trung bình của mẫu liệt kê
  add(1, B13, "Tính số trung bình của mẫu số liệu", SGK(B13), r => {
    const c = P(r, CL), n = R(r, 5, 8), x = meanInt(r, n, c.lo, c.hi); if (!x) return null; const m = mean(x);
    return { t: "num", q: `${intro(c, n)} ${M(LM(x))}. Số trung bình của mẫu số liệu là bao nhiêu?`, a: A(m), gy: `Cộng tất cả các giá trị rồi chia cho số giá trị.`, c: { k: "t001", x },
      lg: LG(`Dùng định nghĩa số trung bình: tổng các giá trị chia cho cỡ mẫu ${M("n = " + n)}.`, [stMean(x)], `Số trung bình ${M("\\overline{x} = " + F(m))}${dvs(c)}.`) };
  });
  // 002 mốt của mẫu liệt kê
  add(1, B13, "Tìm mốt của mẫu số liệu", SGK(B13), r => {
    const c = P(r, CX), n = R(r, 9, 11), x = rint(r, n, c.lo, Math.min(c.hi, c.lo + 6)), mo = modes(x); if (mo.length !== 1) return null;
    const cm = cntMap(x), f = cm.get(mo[0]); if (f < 3) return null; const xs = x;
    const d = D3(M(F(mo[0])), [f, Math.max(...x), med(x), Math.min(...x)].filter(v => v !== mo[0]).map(v => M(F(v))), k => [M(F(mo[0] + k))]);
    return { t: "mc", q: `Thống kê ${c.t} của ${n} ${c.ai} được kết quả: ${M(LM(xs))}. Mốt của mẫu số liệu là`, a: M(F(mo[0])), d, gy: `Mốt là giá trị xuất hiện nhiều lần nhất.`, c: { k: "t002", x },
      lg: LG(`Đếm số lần xuất hiện của từng giá trị; giá trị có tần số lớn nhất là mốt.`, [
        S(`Tần số: ${srt([...cm.keys()]).map(v => M(F(v)) + " xuất hiện " + cm.get(v) + " lần").join("; ")}.`, `Mốt ${M("M_o")} của mẫu số liệu là giá trị có tần số lớn nhất (xuất hiện nhiều lần nhất).`,
          `Đếm từng giá trị trong dãy, ghi lại số lần xuất hiện.`, [`Giá trị xuất hiện nhiều nhất là ${M(F(mo[0]))} với ${f} lần.`, `Các giá trị khác đều xuất hiện ít hơn ${f} lần.`],
          `Lỗi hay gặp: trả lời số lần xuất hiện (${f}) thay vì giá trị ${M(F(mo[0]))}.`)], `Chọn ${M("M_o = " + F(mo[0]))}.`) };
  });
  // 003 khoảng biến thiên của mẫu liệt kê
  add(1, B14, "Tính khoảng biến thiên của mẫu số liệu", SRC1, r => {
    const c = P(r, CL), n = R(r, 8, 12), x = rint(r, n, c.lo, c.hi); if (rng0(x) < 4) return null;
    return { t: "num", q: `${intro(c, n)} ${M(LM(x))}. Tính khoảng biến thiên của mẫu số liệu.`, a: A(rng0(x)), gy: `Lấy giá trị lớn nhất trừ giá trị nhỏ nhất.`, c: { k: "t003", x },
      lg: LG(`Khoảng biến thiên đo độ chênh lệch giữa giá trị lớn nhất và nhỏ nhất.`, [stRange(x)], `${M("R = " + F(rng0(x)))}${dvs(c)}.`) };
  });
  // 004 độ chính xác d của phép đo
  const DO = [["Chiều cao của một ngọn đồi", "h", "m"], ["Chiều dài một cây cầu", "\\ell", "m"], ["Khối lượng một bao gạo", "m", "kg"], ["Chiều rộng một sân bóng", "b", "m"], ["Quãng đường từ nhà đến trường", "s", "km"], ["Thể tích một bình nước", "V", "lít"]];
  add(1, B12, "Xác định độ chính xác của số gần đúng", SRC1, r => {
    const [ten, kh, dv] = P(r, DO), ab = R(r, 1000, 99999) / 100, d = P(r, [0.1, 0.2, 0.3, 0.5, 0.05, 0.02, 0.04, 0.01]);
    if (!ex(ab * 100 % 10 ? ab : ab + 0.01, 2)) return null;
    const a = M("d = " + F(d)) + " " + dv, ds = [ab, rd(ab + d, 2), rd(ab - d, 2)].map(v => M("d = " + F(v)) + " " + dv);
    return { t: "mc", q: `${ten} được ghi là ${M(kh + " = " + F(ab) + " \\pm " + F(d))} (${dv}). Độ chính xác ${M("d")} của phép đo trên là`, a, d: ds, gy: `Trong cách viết ${M("a = \\overline{a} \\pm d")}, số ${M("d")} đứng sau dấu ${M("\\pm")}.`, c: { k: "t004", ab, d },
      lg: LG(`Cách viết ${M("a = \\overline{a} \\pm d")} cho biết số gần đúng ${M("\\overline{a}")} và độ chính xác ${M("d")}.`, [
        S(`Số gần đúng ${M("\\overline{" + kh + "} = " + F(ab))}, độ chính xác ${M("d = " + F(d))}.`, `Nếu ${M("\\Delta_a = |\\overline{a} - a| \\le d")} thì ta viết ${M("a = \\overline{a} \\pm d")}; ${M("d")} gọi là độ chính xác của số gần đúng ${M("\\overline{a}")}.`,
          `So sánh cách viết đề bài với dạng ${M("\\overline{a} \\pm d")}.`, [`Số đứng trước dấu ${M("\\pm")} là số gần đúng: ${M(F(ab))}.`, `Số đứng sau dấu ${M("\\pm")} là độ chính xác: ${M("d = " + F(d))}.`, `Nghĩa là giá trị đúng nằm trong đoạn ${M("[" + F(rd(ab - d, 2)) + ";\\ " + F(rd(ab + d, 2)) + "]")}.`],
          `Lỗi hay gặp: lấy ${M(F(rd(ab + d, 2)))} hay ${M(F(rd(ab - d, 2)))} (hai đầu mút) làm độ chính xác.`)], `Chọn ${M("d = " + F(d))} ${dv}.`) };
  });
  // 005 sai số tuyệt đối khi biết số đúng
  add(1, B12, "Tính sai số tuyệt đối của số gần đúng", PL, r => {
    const N = R(r, 1001, 9999); if (N % 10 === 0) return null; const a = N / 100, cut = P(r, [0, 1]);
    const ab = cut ? Math.floor(N / 10) / 10 : Math.round(N / 10) / 10, D = rd(Math.abs(a - ab), 2); if (D === 0) return null;
    const [ten, , dv] = P(r, DO);
    return { t: "num", q: `${ten} có giá trị đúng là ${M("a = " + F(a))} (${dv}). Một bạn ghi số gần đúng ${M("\\overline{a} = " + F(ab))}. Tính sai số tuyệt đối ${M("\\Delta_a")}.`, a: A(D), gy: `Sai số tuyệt đối là trị tuyệt đối của hiệu số gần đúng và số đúng.`, c: { k: "t005", a, ab },
      lg: LG(`Dùng định nghĩa sai số tuyệt đối ${M("\\Delta_a = |\\overline{a} - a|")}.`, [
        S(`${M("\\Delta_a = |" + F(ab) + " - " + F(a) + "| = " + F(D))}.`, `Sai số tuyệt đối của số gần đúng ${M("\\overline{a}")} là ${M("\\Delta_a = |\\overline{a} - a|")}.`, `Thay ${M("\\overline{a} = " + F(ab))} và ${M("a = " + F(a))}.`,
          [`Hiệu: ${M(F(ab) + " - " + F(a) + " = " + F(rd(ab - a, 2)))}.`, `Lấy trị tuyệt đối: ${M("\\Delta_a = " + F(D))}.`], `Lỗi hay gặp: để kết quả âm – sai số tuyệt đối luôn không âm.`)], `${M("\\Delta_a = " + F(D))} ${dv}.`) };
  });
  // 006 độ lệch chuẩn từ phương sai
  add(1, B14, "Tính độ lệch chuẩn khi biết phương sai", SRC1, r => {
    const k = R(r, 11, 79); if (k % 20 === 0) return null; const s = k / 20, v = rd(s * s, 4), c = P(r, CL);
    const d = D3(M(F(s)), [M(F(rd(v / 2, 5))), M(F(rd(2 * v, 4))), M(F(rd(2 * s, 2)))], j => [M(F(rd(s + j / 10, 1)))]);
    return { t: "mc", q: `Mẫu số liệu về ${c.t} của một nhóm ${c.ai} có phương sai ${M("s^2 = " + F(v))}. Độ lệch chuẩn của mẫu số liệu đó là`, a: M(F(s)), d, gy: `Độ lệch chuẩn là căn bậc hai của phương sai.`, c: { k: "t006", v },
      lg: LG(`Độ lệch chuẩn ${M("s = \\sqrt{s^2}")}.`, [S(`${M("s = \\sqrt{" + F(v) + "} = " + F(s))}.`, `Độ lệch chuẩn là căn bậc hai số học của phương sai: ${M("s = \\sqrt{s^2}")}.`, `Lấy căn bậc hai của ${M(F(v))}.`,
        [`${M(F(s) + "^2 = " + F(v))}.`, `Nên ${M("\\sqrt{" + F(v) + "} = " + F(s))}.`], `Lỗi hay gặp: chia đôi phương sai hoặc bình phương phương sai.`)], `Chọn ${M("s = " + F(s))}.`) };
  });
  // 007 trung vị của mẫu đã sắp xếp, n lẻ
  add(1, B13, "Tìm trung vị của mẫu đã sắp xếp (n lẻ)", SGK(B13), r => {
    const c = P(r, CL), n = P(r, [7, 9, 11]), x = srt(rint(r, n, c.lo, c.hi)); if (!len4(med(x))) return null;
    return { t: "num", q: `${c.t[0].toUpperCase() + c.t.slice(1)}${DVt(c)} của ${n} ${c.ai} được sắp xếp theo thứ tự không giảm: ${M(LM(x))}. Tìm trung vị của mẫu số liệu.`, a: A(med(x)), gy: `n lẻ: trung vị là số đứng chính giữa.`, c: { k: "t007", x },
      lg: LG(`Mẫu đã sắp xếp, cỡ mẫu lẻ nên trung vị là số ở vị trí chính giữa.`, [stMed(x)], `${M("M_e = " + F(med(x)))}${dvs(c)}.`) };
  });
  // 008 mốt từ bảng tần số
  add(1, B13, "Tìm mốt từ bảng tần số", SRC2, r => {
    const c = P(r, CX), k = R(r, 5, 7), v0 = R(r, c.lo, Math.max(c.lo, c.hi - k + 1)), v = Array.from({ length: k }, (_, i) => v0 + i), m = rint(r, k, 1, 15);
    const mx = Math.max(...m); if (m.filter(x => x === mx).length > 1) return null; const mo = v[m.indexOf(mx)];
    const m2 = Math.max(...m.filter(x => x !== mx)), v2 = v[m.indexOf(m2)];
    const d = D3(M(F(mo)), [mx, v2, v[k - 1], v[0]].map(x => M(F(x))));
    return { t: "mc", q: `Bảng sau thống kê ${c.t} của ${sum(m)} ${c.ai}. Mốt của mẫu số liệu là`, a: M(F(mo)), d, fig: figTF(c.h1, v, c.h2, m), gy: `Tìm cột có tần số lớn nhất rồi đọc giá trị ở hàng trên.`, c: { k: "t008", v, m },
      lg: LG(`Trong bảng tần số, mốt là giá trị ứng với tần số lớn nhất.`, [S(`Tần số lớn nhất là ${M(mx)}, ứng với giá trị ${M(F(mo))}.`, `Mốt ${M("M_o")} là giá trị có tần số lớn nhất.`, `Dò hàng tần số tìm số lớn nhất, rồi đọc giá trị cùng cột.`,
        [`Hàng tần số: ${M(m.join(";\\ "))}; lớn nhất là ${M(mx)}.`, `Cột đó có giá trị ${M(F(mo))}.`], `Lỗi hay gặp: chọn ${M(mx)} (là tần số) – mốt phải là **giá trị**.`)], `Chọn ${M("M_o = " + F(mo))}.`) };
  });
  // 009 giá trị đúng thuộc đoạn nào
  add(1, B12, "Đoạn chứa giá trị đúng của số gần đúng", SRC1, r => {
    const [ten, kh, dv] = P(r, DO), ab = R(r, 1001, 9999) / 100, d = P(r, [0.01, 0.02, 0.05, 0.1, 0.2, 0.5]), kind = R(r, 0, 5);
    const I = [[ab - d, ab + d], [ab - 2 * d, ab + 2 * d], [ab - d, ab], [ab, ab + d], [ab - d / 2, ab + d / 2], [ab - d, ab + d / 2]][kind].map(x => rd(x, 3));
    const tr = I[0] <= rd(ab - d, 3) + 1e-9 && I[1] >= rd(ab + d, 3) - 1e-9;
    return { t: "tf", q: `${ten} được viết là ${M(kh + " = " + F(ab) + " \\pm " + F(d))} (${dv}). Khẳng định: "Ta luôn chắc chắn giá trị đúng ${M(kh)} thuộc đoạn ${M("[" + F(I[0]) + ";\\ " + F(I[1]) + "]")}". Khẳng định trên đúng hay sai?`, a: tr,
      gy: `${M("a = \\overline{a} \\pm d")} nghĩa là ${M("\\overline{a} - d \\le a \\le \\overline{a} + d")}.`, c: { k: "t009", ab, d, I },
      lg: LG(`Từ ${M("\\overline{a} \\pm d")} suy ra đoạn chắc chắn chứa giá trị đúng là ${M("[\\overline{a} - d;\\ \\overline{a} + d]")}; so sánh với đoạn trong khẳng định.`, [
        S(`Giá trị đúng thuộc ${M("[" + F(rd(ab - d, 3)) + ";\\ " + F(rd(ab + d, 3)) + "]")}.`, `${M("a = \\overline{a} \\pm d")} có nghĩa ${M("|a - \\overline{a}| \\le d")}, tức ${M("\\overline{a} - d \\le a \\le \\overline{a} + d")}.`,
          `Thay ${M("\\overline{a} = " + F(ab))}, ${M("d = " + F(d))}.`, [`${M(F(ab) + " - " + F(d) + " = " + F(rd(ab - d, 3)))}.`, `${M(F(ab) + " + " + F(d) + " = " + F(rd(ab + d, 3)))}.`]),
        S(tr ? `Đoạn ${M("[" + F(I[0]) + ";\\ " + F(I[1]) + "]")} chứa trọn đoạn trên nên khẳng định đúng.` : `Đoạn ${M("[" + F(I[0]) + ";\\ " + F(I[1]) + "]")} không chứa trọn đoạn trên nên không chắc chắn.`,
          `Chỉ khẳng định chắc chắn được khi đoạn đã cho chứa toàn bộ đoạn ${M("[\\overline{a} - d;\\ \\overline{a} + d]")}.`, `So sánh hai đầu mút.`,
          [`Đầu mút trái ${M(F(I[0]))} ${I[0] <= rd(ab - d, 3) + 1e-9 ? "\\le" : ">"} ${M(F(rd(ab - d, 3)))}: ${I[0] <= rd(ab - d, 3) + 1e-9 ? "thoả" : "không thoả"}.`.replace(" \\le ", " ≤ ").replace(" > ", " > "),
           `Đầu mút phải ${M(F(I[1]))} ${I[1] >= rd(ab + d, 3) - 1e-9 ? "≥" : "<"} ${M(F(rd(ab + d, 3)))}: ${I[1] >= rd(ab + d, 3) - 1e-9 ? "thoả" : "không thoả"}.`],
          `Lỗi hay gặp: chỉ lấy nửa đoạn ${M("[\\overline{a};\\ \\overline{a} + d]")} – giá trị đúng có thể nhỏ hơn ${M("\\overline{a}")}.`)], tr ? `Khẳng định ĐÚNG.` : `Khẳng định SAI.`) };
  });
  // 010 cỡ mẫu từ bảng tần số
  add(1, B13, "Đọc cỡ mẫu từ bảng tần số", SGK(B13), r => {
    const c = P(r, CX), k = R(r, 5, 7), v0 = R(r, c.lo, Math.max(c.lo, c.hi - k + 1)), v = Array.from({ length: k }, (_, i) => v0 + i), m = rint(r, k, 1, 14), n = sum(m);
    const d = D3(M(n), [M(k), M(Math.max(...m)), M(n - m[0]), M(sum(v))]);
    return { t: "mc", q: `Bảng tần số sau cho biết ${c.t} của một nhóm ${c.ai}. Cỡ mẫu (số ${c.ai} được thống kê) là`, a: M(n), d, fig: figTF(c.h1, v, c.h2, m), gy: `Cỡ mẫu bằng tổng các tần số.`, c: { k: "t010", v, m },
      lg: LG(`Cỡ mẫu là tổng các tần số trong bảng.`, [S(`${M("n = " + m.join(" + ") + " = " + n)}.`, `Cỡ mẫu ${M("n = m_1 + m_2 + \\dots + m_k")}.`, `Cộng tất cả các số ở hàng tần số.`, [`Hàng tần số: ${M(m.join(";\\ "))}.`, `Tổng: ${M(n)}.`], `Lỗi hay gặp: đếm số cột (${k}) hoặc cộng các giá trị ở hàng trên.`)], `Chọn ${M("n = " + n)}.`) };
  });

  /* ======================= CẢNH GIỚI 2 – NHẬN BIẾT ======================= */
  // 011 quy tròn số đến hàng cho trước
  add(2, B12, "Quy tròn số đến một hàng cho trước", SRC1, r => {
    const k = P(r, [2, 1, -1, -2]); let N, e;
    if (k === 2) { e = 5; N = R(r, 100000, 999999); } else if (k === 1) { e = 4; N = R(r, 100000, 999999); } else { e = 0; N = R(r, 1000, 9999); }
    const x = N / 10 ** e, u = 10 ** (e - k), y = Math.floor(N / u + 0.5) * u / 10 ** e, z = Math.floor(N / u) * u / 10 ** e;
    if (!len4(y) || y === 0 || Math.floor(N / u) * u === N) return null;
    const ys = fs(rd(y, Math.max(k, 0))), xs = F(x);
    return { t: "num", q: `Quy tròn số ${M(xs)} đến ${HANG[k]}.`, a: ys, gy: `Nhìn chữ số ngay sau ${HANG[k]}: từ 5 trở lên thì cộng thêm 1 vào chữ số hàng quy tròn.`, c: { k: "t011", N, e, h: k },
      lg: LG(`Quy tắc quy tròn: xét chữ số ngay bên phải hàng quy tròn.`, [
        S(`Chữ số ngay sau ${HANG[k]} là ${M(String(Math.floor(N / (u / 10)) % 10))} ${Math.floor(N / (u / 10)) % 10 >= 5 ? "\\ge 5" : "< 5"}.`.replace("\\ge 5", "(≥ 5)").replace("< 5.", "(< 5)."),
          `Quy tròn đến một hàng: nếu chữ số ngay sau hàng đó nhỏ hơn 5 thì giữ nguyên chữ số hàng đó; nếu lớn hơn hoặc bằng 5 thì cộng thêm 1. Các chữ số sau hàng quy tròn bỏ đi (phần thập phân) hoặc thay bằng 0 (phần nguyên).`,
          `Xác định chữ số ở ${HANG[k]} và chữ số đứng ngay sau nó trong ${M(xs)}.`, [`Chữ số đứng sau ${HANG[k]}: ${Math.floor(N / (u / 10)) % 10}.`, Math.floor(N / (u / 10)) % 10 >= 5 ? `Lớn hơn hoặc bằng 5 nên cộng 1 vào ${HANG[k]}.` : `Nhỏ hơn 5 nên giữ nguyên ${HANG[k]}.`, `Kết quả: ${M(F(y))}.`],
          `Lỗi hay gặp: chỉ cắt bỏ (được ${M(F(z))}) mà không xét chữ số sau.`)], `Số quy tròn là ${M(F(y))}.`) };
  });
  // 012 trung vị mẫu đã sắp xếp, n chẵn
  add(2, B13, "Tìm trung vị của mẫu đã sắp xếp (n chẵn)", SGK(B13), r => {
    const c = P(r, CL), n = P(r, [6, 8, 10]), x = srt(rint(r, n, c.lo, c.hi)); if (x[n / 2 - 1] === x[n / 2]) return null;
    const me = med(x), d = D3(M(F(me)), [x[n / 2 - 1], x[n / 2], rd(mean(x), 1), x[n / 2 + 1]].map(v => M(F(v))), j => [M(F(me + j))]);
    return { t: "mc", q: `${c.t[0].toUpperCase() + c.t.slice(1)}${DVt(c)} của ${n} ${c.ai}, sắp xếp không giảm: ${M(LM(x))}. Trung vị của mẫu số liệu là`, a: M(F(me)), d, gy: `n chẵn: trung bình cộng hai số đứng giữa.`, c: { k: "t012", x },
      lg: LG(`Cỡ mẫu chẵn nên trung vị là trung bình cộng của hai số ở giữa.`, [stMed(x)], `Chọn ${M("M_e = " + F(me))}.`) };
  });
  // 013 số trung bình từ bảng tần số
  add(2, B13, "Số trung bình từ bảng tần số", NTR, r => {
    const c = P(r, CX), k = R(r, 5, 6), v0 = R(r, c.lo, Math.max(c.lo, c.hi - k + 1)), v = Array.from({ length: k }, (_, i) => v0 + i), m = rint(r, k, 1, 12), n = sum(m), mu = sum(v.map((x, i) => x * m[i])) / n;
    if (!ex(mu, 2) || !len4(mu)) return null;
    return { t: "num", q: `Kết quả thống kê ${c.t} của ${n} ${c.ai} cho trong bảng sau. Tính số trung bình của mẫu số liệu.`, a: A(mu), fig: figTF(c.h1, v, c.h2, m), gy: `Nhân mỗi giá trị với tần số, cộng lại rồi chia cho cỡ mẫu.`, c: { k: "t013", v, m },
      lg: LG(`Dùng công thức số trung bình cho bảng tần số.`, [stMeanT(v, m)], `${M("\\overline{x} = " + F(mu))}${dvs(c)}.`) };
  });
  // 014 sắp xếp mẫu số liệu theo thứ tự không giảm
  add(2, B13, "Sắp xếp mẫu số liệu theo thứ tự không giảm", SGK(B13), r => {
    const c = P(r, CL), x = rint(r, 6, c.lo * 10, c.hi * 10).map(v => v / 10); if (!distinct(x) || nonDec(x)) return null;
    return { t: "order", q: `Đo ${c.t}${DVt(c)} của 6 ${c.ai}, được ${M(LM(x))}. Kéo thả để sắp xếp mẫu số liệu theo thứ tự không giảm (bước đầu tiên khi tìm trung vị).`, items: srt(x).map(v => M(F(v))), gy: `So sánh phần nguyên trước, phần nguyên bằng nhau thì so sánh phần thập phân.`, c: { k: "t014", x },
      lg: LG(`Sắp xếp từ nhỏ đến lớn bằng cách so sánh từng cặp số thập phân.`, [stSort(x)], `Thứ tự đúng: ${M(srt(x).map(F).join(" \\le "))}.`) };
  });
  // 015 khoảng biến thiên từ bảng tần số
  add(2, B14, "Khoảng biến thiên từ bảng tần số", SGK(B14), r => {
    const c = P(r, CX), k0 = R(r, 5, 7), v = srt(SH(r, Array.from({ length: c.hi - c.lo + 1 }, (_, i) => c.lo + i)).slice(0, k0)), k = v.length, m = rint(r, k, 1, 15); if (k < 5) return null;
    const Rr = v[k - 1] - v[0], d = D3(M(Rr), [M(Math.max(...m) - Math.min(...m)), M(v[k - 1]), M(v[k - 1] - v[1]), M(sum(m))], j => [M(Rr + j)]);
    return { t: "mc", q: `Cho bảng tần số về ${c.t} của ${sum(m)} ${c.ai}. Khoảng biến thiên của mẫu số liệu là`, a: M(Rr), d, fig: figTF(c.h1, v, c.h2, m), gy: `R = giá trị lớn nhất − giá trị nhỏ nhất (đọc ở hàng giá trị).`, c: { k: "t015", v, m },
      lg: LG(`Khoảng biến thiên tính trên các giá trị, không tính trên tần số.`, [stRange(v)], `Chọn ${M("R = " + Rr)}.`) };
  });
  // 016 tứ phân vị thứ nhất của mẫu đã sắp xếp, n chẵn
  add(2, B13, "Tìm tứ phân vị thứ nhất (mẫu đã sắp xếp, n chẵn)", SGK(B13), r => {
    const c = P(r, CL), n = P(r, [8, 10, 12]), x = srt(rint(r, n, c.lo, c.hi)); const q1 = qs(x)[0]; if (!len4(q1)) return null;
    return { t: "num", q: `${c.t[0].toUpperCase() + c.t.slice(1)}${DVt(c)} của ${n} ${c.ai}, sắp xếp không giảm: ${M(LM(x))}. Tìm tứ phân vị thứ nhất ${M("Q_1")}.`, a: A(q1), gy: `Q1 là trung vị của ${n / 2} số đầu.`, c: { k: "t016", x },
      lg: LG(`n chẵn: chia mẫu thành hai nửa bằng nhau, ${M("Q_1")} là trung vị nửa dưới.`, stQ(x, "1"), `${M("Q_1 = " + F(q1))}.`) };
  });
  // 017 điền đoạn chứa giá trị đúng
  add(2, B12, "Viết đoạn chứa giá trị đúng từ a = ā ± d", SRC1, r => {
    const [ten, kh, dv] = P(r, DO), ab = R(r, 1001, 9999) / 100, d = P(r, [0.01, 0.02, 0.03, 0.05, 0.1, 0.2]);
    const lo = rd(ab - d, 2), hi = rd(ab + d, 2), ex1 = [rd(ab - 2 * d, 2), rd(ab + 2 * d, 2), ab].map(v => M(F(v)));
    return { t: "fill", q: `${ten} được viết ${M(kh + " = " + F(ab) + " \\pm " + F(d))} (${dv}). Giá trị đúng ${M(kh)} thuộc đoạn có đầu mút trái là [[1]] và đầu mút phải là [[2]].`, slots: [M(F(lo)), M(F(hi))], extra: ex1, gy: `Đoạn là ${M("[\\overline{a} - d;\\ \\overline{a} + d]")}.`, c: { k: "t017", ab, d },
      lg: LG(`${M("a = \\overline{a} \\pm d")} nghĩa là ${M("\\overline{a} - d \\le a \\le \\overline{a} + d")}.`, [S(`${M("[" + F(ab) + " - " + F(d) + ";\\ " + F(ab) + " + " + F(d) + "] = [" + F(lo) + ";\\ " + F(hi) + "]")}.`,
        `Từ ${M("|a - \\overline{a}| \\le d")} suy ra ${M("\\overline{a} - d \\le a \\le \\overline{a} + d")}.`, `Trừ và cộng độ chính xác ${M("d = " + F(d))} vào số gần đúng.`, [`Đầu mút trái: ${M(F(ab) + " - " + F(d) + " = " + F(lo))}.`, `Đầu mút phải: ${M(F(ab) + " + " + F(d) + " = " + F(hi))}.`],
        `Lỗi hay gặp: dùng ${M("2d")} thay cho ${M("d")}.`)], `Đoạn ${M("[" + F(lo) + ";\\ " + F(hi) + "]")}.`) };
  });
  // 018 sai số tương đối từ sai số tuyệt đối
  add(2, B12, "Tính sai số tương đối", SRC1, r => {
    const ab = P(r, [200, 250, 400, 500, 800, 1000, 1250, 1600, 2000, 2500, 4000, 5000]) * P(r, [1, 2, 3]), D = R(r, 1, 40), pct = 100 * D / ab;
    if (!ex(pct, 2) || pct >= 10) return null;
    const a = M(F(pct) + "\\%"), d = D3(a, [M(F(rd(pct / 100, 4)) + "\\%"), M(F(rd(pct * 10, 2)) + "\\%"), M("\\approx " + F(rd(100 * D / (ab + D), 2)) + "\\%")], j => [M(F(rd(pct + j / 10, 2)) + "\\%")]);
    if (rd(100 * D / (ab + D), 2) === pct) return null;
    return { t: "mc", q: `Cho số gần đúng ${M("\\overline{a} = " + F(ab))} với sai số tuyệt đối ${M("\\Delta_a = " + F(D))}. Sai số tương đối của ${M("\\overline{a}")} là`, a, d, gy: `${M("\\delta_a = \\dfrac{\\Delta_a}{|\\overline{a}|}")}, đổi ra phần trăm.`, c: { k: "t018", ab, D },
      lg: LG(`Sai số tương đối là tỉ số giữa sai số tuyệt đối và độ lớn của số gần đúng.`, [S(`${M("\\delta_a = \\dfrac{" + F(D) + "}{" + F(ab) + "} = " + F(pct) + "\\%")}.`,
        `${M("\\delta_a = \\dfrac{\\Delta_a}{|\\overline{a}|}")}, thường viết dưới dạng phần trăm.`, `Chia ${M("\\Delta_a")} cho ${M("\\overline{a}")} rồi nhân 100%.`, [`${M(F(D) + " : " + F(ab) + " = " + F(rd(D / ab, 6)))}.`, `Đổi ra phần trăm: ${M(F(rd(D / ab, 6)) + " = " + F(pct) + "\\%")}.`],
        `Lỗi hay gặp: viết ${M(F(rd(D / ab, 6)))} rồi thêm dấu % (quên nhân 100).`)], `Chọn ${M("\\delta_a = " + F(pct) + "\\%")}.`) };
  });
  // 019 phương sai của mẫu nhỏ
  add(2, B14, "Tính phương sai của mẫu số liệu nhỏ", SGK(B14), r => {
    const c = P(r, CX), n = R(r, 4, 6), x = meanInt(r, n, c.lo, c.hi); if (!x) return null; const v = vr(x); if (!ex(v, 2) || !len4(v) || v === 0) return null;
    return { t: "num", q: `Cho mẫu số liệu về ${c.t} của ${n} ${c.ai}: ${M(LM(x))}. Tính phương sai của mẫu số liệu.`, a: A(v), gy: `Tính số trung bình, rồi trung bình cộng các bình phương độ lệch.`, c: { k: "t019", x },
      lg: LG(`Tính ${M("\\overline{x}")} trước, sau đó dùng công thức phương sai (chia cho n).`, [stMean(x), stVar(x)], `${M("s^2 = " + F(v))}.`) };
  });
  // 020 tứ phân vị thứ ba của mẫu đã sắp xếp, n lẻ
  add(2, B13, "Tìm tứ phân vị thứ ba (mẫu đã sắp xếp, n lẻ)", SRC1, r => {
    const c = P(r, CL), n = P(r, [9, 11, 13]), x = srt(rint(r, n, c.lo, c.hi)); const [q1, q2, q3] = qs(x), h = (n - 1) / 2;
    const wrong = med(x.slice(h)); // sai: tính cả Q2
    if (wrong === q3) return null;
    const d = D3(M(F(q3)), [M(F(wrong)), M(F(q1)), M(F(q2)), M(F(x[n - 2]))], j => [M(F(q3 + j))]);
    return { t: "mc", q: `${c.t[0].toUpperCase() + c.t.slice(1)}${DVt(c)} của ${n} ${c.ai}, sắp xếp không giảm: ${M(LM(x))}. Tứ phân vị thứ ba ${M("Q_3")} của mẫu số liệu là`, a: M(F(q3)), d, gy: `n lẻ: bỏ số chính giữa, Q3 là trung vị của ${h} số sau.`, c: { k: "t020", x },
      lg: LG(`Theo SGK KNTT, khi n lẻ ta không tính ${M("Q_2")} vào hai nửa.`, stQ(x, "3"), `Chọn ${M("Q_3 = " + F(q3))}.`) };
  });

  /* ======================= CẢNH GIỚI 3 – NHẬN BIẾT ======================= */
  // 021 mốt từ biểu đồ cột
  add(3, B13, "Tìm mốt từ biểu đồ cột", SGK(BCC), r => {
    const c = P(r, CX), k = R(r, 5, 6), v0 = R(r, c.lo, Math.max(c.lo, c.hi - k + 1)), v = Array.from({ length: k }, (_, i) => v0 + i), m = rint(r, k, 1, 12), mx = Math.max(...m);
    if (m.filter(x => x === mx).length > 1) return null; const mo = v[m.indexOf(mx)];
    return { t: "num", q: `Biểu đồ cột dưới đây biểu diễn ${c.t} của ${sum(m)} ${c.ai}. Tìm mốt của mẫu số liệu.`, a: A(mo), fig: figB(v, m, c.h1, c.h2), gy: `Cột cao nhất ứng với mốt.`, c: { k: "t021", v, m },
      lg: LG(`Mốt là giá trị ứng với cột cao nhất (tần số lớn nhất).`, [S(`Cột cao nhất có tần số ${M(mx)}, ứng với giá trị ${M(F(mo))}.`, `Mốt là giá trị có tần số lớn nhất.`, `Đọc chiều cao (số ghi trên đầu) của từng cột.`,
        [`Tần số các cột: ${M(m.join(";\\ "))}.`, `Lớn nhất là ${M(mx)} tại cột ${M(F(mo))}.`], `Lỗi hay gặp: trả lời chiều cao cột ${M(mx)} thay vì giá trị.`)], `${M("M_o = " + F(mo))}.`) };
  });
  // 022 số trung bình của mẫu số thập phân
  add(3, B13, "Số trung bình của mẫu số liệu thập phân", SGK(B13), r => {
    const c = P(r, CL), n = P(r, [4, 5]), x = rint(r, n, c.lo * 10, c.hi * 10).map(v => v / 10), mu = mean(x); if (!ex(mu, 2) || ex(mu, 1) && P(r, [0, 1])) return null;
    const dd = [rd(sum(x) / (n - 1), 2), med(x), rd(mu + 0.1, 2), rd(mu - 0.1, 2)].map(v => M(F(v)));
    return { t: "mc", q: `${c.t[0].toUpperCase() + c.t.slice(1)}${DVt(c)} của ${n} ${c.ai} lần lượt là ${M(LM(x))}. Số trung bình của mẫu số liệu là`, a: M(F(mu)), d: D3(M(F(mu)), dd), gy: `Cộng ${n} số rồi chia cho ${n}.`, c: { k: "t022", x },
      lg: LG(`Áp dụng công thức số trung bình.`, [stMean(x)], `Chọn ${M("\\overline{x} = " + F(mu))}.`) };
  });
  // 023 trung vị của mẫu chưa sắp xếp (n lẻ)
  add(3, B13, "Tìm trung vị của mẫu chưa sắp xếp", KA, r => {
    const c = P(r, CL), n = P(r, [7, 9, 11]), x = rint(r, n, c.lo, c.hi); if (nonDec(x) || x[(n - 1) / 2] === med(x)) return null;
    return { t: "num", q: `${intro(c, n)} ${M(LM(x))}. Tìm số trung vị của mẫu số liệu trên.`, a: A(med(x)), gy: `Phải sắp xếp lại trước khi lấy số đứng giữa.`, c: { k: "t023", x },
      lg: LG(`Sắp xếp mẫu theo thứ tự không giảm rồi lấy số ở vị trí chính giữa.`, [stSort(x), stMed(x)], `${M("M_e = " + F(med(x)))}${dvs(c)}.`) };
  });
  // 024 so sánh số trung bình và trung vị (đúng/sai)
  add(3, B13, "So sánh số trung bình và trung vị", SRC1, r => {
    const c = P(r, CL), n = P(r, [7, 9, 11]); let x;
    if (P(r, [0, 1])) { const a = R(r, c.lo, c.lo + 8), d = R(r, 1, 3); x = Array.from({ length: n }, (_, i) => a + i * d); if (P(r, [0, 1])) x[n - 1] += R(r, 1, 4); }
    else x = srt(rint(r, n, c.lo, c.hi));
    const eq = Math.abs(mean(x) - med(x)) < 1e-9, mu = mean(x);
    return { t: "tf", q: `${c.t[0].toUpperCase() + c.t.slice(1)}${DVt(c)} của ${n} ${c.ai}, sắp xếp không giảm: ${M(LM(x))}. Khẳng định: "Số trung bình và số trung vị của mẫu số liệu bằng nhau." Đúng hay sai?`, a: eq,
      gy: `Tính riêng ${M("\\overline{x}")} và ${M("M_e")} rồi so sánh.`, c: { k: "t024", x },
      lg: LG(`Tính hai số đặc trưng rồi so sánh.`, [stMean(x), stMed(x)], eq ? `${M("\\overline{x} = M_e = " + F(mu))}: khẳng định ĐÚNG.` : `${M("\\overline{x} " + (ex(mu, 4) ? "= " + F(mu) : "\\approx " + F(rd(mu, 2))) + " \\ne M_e = " + F(med(x)))}: khẳng định SAI.`) };
  });
  // 025 số gần đúng của căn bậc hai chính xác đến hàng …
  add(3, B12, "Viết số gần đúng của một số vô tỉ theo yêu cầu", SRC2, r => {
    const k = R(r, 2, 199), sq = Math.sqrt(k); if (Number.isInteger(sq)) return null; const h = P(r, [2, 3]);
    const cs = (Math.floor(sq * 1e9) / 1e9).toFixed(9).replace(/0+$/, "").replace(".", "{,}"); // máy tính hiển thị 9 chữ số thập phân
    const a = rd(sq, h), tr = Math.floor(sq * 10 ** h) / 10 ** h, up = rd(tr + 10 ** -h, h);
    const ds = [a === tr ? up : tr, rd(sq, h - 1), rd(sq, h + 1)].map(v => M(F(v)));
    return { t: "mc", q: `Dùng máy tính được ${M("\\sqrt{" + k + "} \\approx " + cs)}. Giá trị gần đúng của ${M("\\sqrt{" + k + "}")} chính xác đến ${HANG[h]} là`, a: M(F(a)), d: D3(M(F(a)), ds), gy: `Quy tròn đến ${HANG[h]}: nhìn chữ số ngay sau hàng đó.`, c: { k: "t025", k2: k, h },
      lg: LG(`"Chính xác đến ${HANG[h]}" nghĩa là quy tròn đến ${HANG[h]}.`, [S(`Chữ số ngay sau ${HANG[h]} của ${M(cs)} là ${Math.floor(sq * 10 ** (h + 1)) % 10}, nên được ${M(F(a))}.`,
        `Quy tròn đến một hàng: chữ số sau hàng đó ${M("\\ge 5")} thì cộng 1 vào hàng quy tròn, ${M("< 5")} thì giữ nguyên; bỏ các chữ số sau.`, `Xác định chữ số ở ${HANG[h]} và chữ số đứng sau nó.`,
        [`Cắt đến ${HANG[h]}: ${M(F(tr))}.`, `Chữ số kế tiếp là ${Math.floor(sq * 10 ** (h + 1)) % 10} ${Math.floor(sq * 10 ** (h + 1)) % 10 >= 5 ? "(≥ 5) nên cộng 1" : "(< 5) nên giữ nguyên"}.`, `Kết quả ${M(F(a))}.`], `Lỗi hay gặp: chỉ cắt bỏ chữ số mà không quy tròn.`)], `Chọn ${M(F(a))}.`) };
  });
  // 026 khoảng tứ phân vị mẫu đã sắp xếp, n chẵn
  add(3, B14, "Khoảng tứ phân vị của mẫu đã sắp xếp", SGK(B14), r => {
    const c = P(r, CL), n = P(r, [8, 10, 12]), x = srt(rint(r, n, c.lo, c.hi)), [q1, , q3] = qs(x); if (q3 === q1 || !len4(q3 - q1)) return null;
    return { t: "num", q: `${c.t[0].toUpperCase() + c.t.slice(1)}${DVt(c)} của ${n} ${c.ai}, sắp xếp không giảm: ${M(LM(x))}. Tính khoảng tứ phân vị ${M("\\Delta_Q")}.`, a: A(q3 - q1), gy: `Tìm Q1, Q3 rồi lấy hiệu.`, c: { k: "t026", x },
      lg: LG(`${M("\\Delta_Q = Q_3 - Q_1")}; tìm ${M("Q_1")}, ${M("Q_3")} theo hai nửa của mẫu.`, [...stQ(x, "13"), stIQR(q1, q3)], `${M("\\Delta_Q = " + F(q3 - q1))}.`) };
  });
  // 027 độ lệch chuẩn của mẫu nhỏ (làm tròn)
  add(3, B14, "Tính độ lệch chuẩn của mẫu nhỏ", SGK(B14), r => {
    const c = P(r, CX), n = R(r, 5, 6), x = meanInt(r, n, c.lo, c.hi); if (!x) return null; const v = vr(x), s = Math.sqrt(v), m = mean(x);
    const s1 = Math.sqrt(v * n / (n - 1)), mad = sum(x.map(t => Math.abs(t - m))) / n;
    if ([s, s1, mad, v].some(t => tie(t, 2)) || ex(s, 2) || v === 0) return null;
    const a = M(F(rd(s, 2))), d = D3(a, [M(F(rd(v, 2))), M(F(rd(s1, 2))), M(F(rd(mad, 2)))]); if (d.length < 3) return null;
    return { t: "mc", q: `Cho mẫu số liệu: ${M(LM(x))}. Độ lệch chuẩn của mẫu số liệu (làm tròn đến hàng phần trăm) là`, a, d, gy: `Tính phương sai (chia cho n) rồi lấy căn bậc hai.`, c: { k: "t027", x },
      lg: LG(`Tính ${M("\\overline{x}")}, phương sai ${M("s^2")}, rồi ${M("s = \\sqrt{s^2}")}.`, [stMean(x), stVar(x), stSD(v, 2)], `Chọn ${M("s \\approx " + F(rd(s, 2)))}.`) };
  });
  // 028 tổng các mốt (mẫu có hai mốt)
  add(3, B13, "Mẫu số liệu có hai mốt", SRC1, r => {
    const c = P(r, CX), k = R(r, 5, 6), v0 = R(r, c.lo, Math.max(c.lo, c.hi - k + 1)), v = Array.from({ length: k }, (_, i) => v0 + i), m = rint(r, k, 1, 10);
    const i1 = R(r, 0, k - 1), i2 = R(r, 0, k - 1); if (i1 === i2) return null; const mx = Math.max(...m) + R(r, 1, 3); m[i1] = m[i2] = mx; const mo = modes(EXP(v, m)); if (mo.length !== 2) return null;
    return { t: "num", q: `Bảng tần số sau cho biết ${c.t} của ${sum(m)} ${c.ai}. Mẫu số liệu có hai mốt; tính tổng hai mốt đó.`, a: A(mo[0] + mo[1]), fig: figTF(c.h1, v, c.h2, m), gy: `Hai giá trị cùng có tần số lớn nhất đều là mốt.`, c: { k: "t028", v, m },
      lg: LG(`Một mẫu có thể có nhiều mốt: mọi giá trị có tần số lớn nhất đều là mốt.`, [S(`Tần số lớn nhất là ${M(mx)}, đạt tại ${M(F(mo[0]))} và ${M(F(mo[1]))}.`, `Mốt là giá trị có tần số lớn nhất; nếu nhiều giá trị cùng có tần số lớn nhất thì mẫu có nhiều mốt.`, `Dò hàng tần số tìm các số lớn nhất bằng nhau.`,
        [`Hàng tần số: ${M(m.join(";\\ "))}.`, `Hai mốt: ${M(F(mo[0]))} và ${M(F(mo[1]))}.`, `Tổng: ${M(F(mo[0]) + " + " + F(mo[1]) + " = " + F(mo[0] + mo[1]))}.`])], `Tổng hai mốt bằng ${M(F(mo[0] + mo[1]))}.`) };
  });
  // 029 ngưỡng trên của giá trị bất thường
  add(3, B14, "Ngưỡng xác định giá trị bất thường", SRC1, r => {
    const q1 = R(r, 10, 80), d = 2 * R(r, 1, 12), q3 = q1 + d, up = q3 + 1.5 * d;
    const a = M(F(up)), ds = [q3 + d, 1.5 * q3, q3 + 3 * d, q1 + 1.5 * d].map(v => M(F(v)));
    return { t: "mc", q: `Một mẫu số liệu có ${M("Q_1 = " + q1)} và ${M("Q_3 = " + q3)}. Theo SGK, giá trị ${M("x")} của mẫu được coi là bất thường nếu ${M("x")} nhỏ hơn ${M("Q_1 - 1{,}5\\Delta_Q")} hoặc lớn hơn số nào sau đây?`, a, d: D3(a, ds), gy: `Ngưỡng trên là ${M("Q_3 + 1{,}5\\Delta_Q")}.`, c: { k: "t029", q1, q3 },
      lg: LG(`Tính khoảng tứ phân vị rồi cộng ${M("1{,}5\\Delta_Q")} vào ${M("Q_3")}.`, [stFence(q1, q3)], `Chọn ${M(F(up))}.`) };
  });
  // 030 sai số tương đối từ độ chính xác (làm tròn)
  add(3, B12, "Ước lượng sai số tương đối từ độ chính xác", SRC1, r => {
    const [ten, kh, dv] = P(r, DO), ab = R(r, 120, 9900), d = R(r, 1, 30), p = 100 * d / ab; if (p >= 10 || tie(p, 2) || ex(p, 2)) return null;
    return { t: "num", q: `${ten} được ghi là ${M(kh + " = " + F(ab) + " \\pm " + d)} (${dv}). Sai số tương đối của phép đo không vượt quá bao nhiêu phần trăm? (làm tròn đến hàng phần trăm)`, a: A(rd(p, 2)), gy: `${M("\\delta \\le \\dfrac{d}{|\\overline{a}|}")}, đổi ra %.`, c: { k: "t030", ab, d },
      lg: LG(`Từ ${M("\\Delta \\le d")} suy ra ${M("\\delta = \\dfrac{\\Delta}{|\\overline{a}|} \\le \\dfrac{d}{|\\overline{a}|}")}.`, [S(`${M("\\delta \\le \\dfrac{" + d + "}{" + F(ab) + "} \\approx " + F(rd(p, 2)) + "\\%")}.`,
        `Sai số tương đối ${M("\\delta_a = \\dfrac{\\Delta_a}{|\\overline{a}|} \\le \\dfrac{d}{|\\overline{a}|}")}.`, `Chia độ chính xác cho số gần đúng, nhân 100%, làm tròn đến hàng phần trăm.`,
        [`${M(d + " : " + F(ab) + " \\approx " + F(rd(d / ab, 6)))}.`, `${M("= " + F(rd(p, 4)) + "\\% \\approx " + F(rd(p, 2)) + "\\%")}.`])], `Sai số tương đối không vượt quá khoảng ${M(F(rd(p, 2)) + "\\%")}.`) };
  });
  /* ======================= CẢNH GIỚI 4 – THÔNG HIỂU ======================= */
  const consec = (r, c, k) => { const v0 = R(r, c.lo, Math.max(c.lo, c.hi - k + 1)); return Array.from({ length: k }, (_, i) => v0 + i); };
  const UP = s => s[0].toUpperCase() + s.slice(1);
  const T1 = x => fs(x).includes(".") ? T(x) : T(x) + ",0"; // điểm có 1 chữ số thập phân
  // 031 số trung bình từ biểu đồ cột
  add(4, B13, "Số trung bình từ biểu đồ cột", SGK(BCC), r => {
    const c = P(r, CX), k = R(r, 5, 6), v = consec(r, c, k), m = rint(r, k, 1, 12), n = sum(m), mu = sum(v.map((x, i) => x * m[i])) / n; if (!ex(mu, 2)) return null;
    const d = D3(M(F(mu)), [rd(sum(v.map((x, i) => x * m[i])) / k, 2), mean(v), med(EXP(v, m))].map(x => M(F(ex(x, 2) ? x : rd(x, 2)))));
    return { t: "mc", q: `Biểu đồ cột biểu diễn ${c.t} của ${n} ${c.ai}. Số trung bình của mẫu số liệu là`, a: M(F(mu)), d, fig: figB(v, m, c.h1, c.h2), gy: `Chiều cao mỗi cột là tần số của giá trị ở chân cột.`, c: { k: "t031", v, m },
      lg: LG(`Đọc bảng tần số từ biểu đồ rồi dùng công thức số trung bình.`, [stFreqTab(v, m), stMeanT(v, m)], `Chọn ${M("\\overline{x} = " + F(mu))}.`) };
  });
  // 032 trung vị từ bảng tần số
  add(4, B13, "Trung vị từ bảng tần số", HV, r => {
    const c = P(r, CX), k = R(r, 5, 6), v = consec(r, c, k), m = rint(r, k, 1, 10), x = EXP(v, m), me = med(x), mo = modes(x);
    const d = D3(M(F(me)), [mo[0], v[Math.floor(k / 2)], rd(mean(x), 1), v[Math.floor(k / 2) - 1]].map(t => M(F(t))), j => [M(F(me + j))]);
    return { t: "mc", q: `Bảng sau cho biết ${c.t} của ${sum(m)} ${c.ai}. Trung vị của mẫu số liệu là`, a: M(F(me)), d, fig: figTF(c.h1, v, c.h2, m), gy: `Cộng dồn tần số để tìm số ở vị trí chính giữa.`, c: { k: "t032", v, m },
      lg: LG(`Bảng có giá trị tăng dần nên mẫu đã được sắp xếp; xác định vị trí trung vị bằng tần số cộng dồn.`, [stPosT(v, m), stMed(x)], `Chọn ${M("M_e = " + F(me))}.`) };
  });
  // 033 tứ phân vị thứ nhất của mẫu chưa sắp xếp, n = 11
  add(4, B13, "Tứ phân vị thứ nhất của mẫu chưa sắp xếp", NTR, r => {
    const c = P(r, CX), n = P(r, [11, 13, 15]), x = rint(r, n, c.lo, c.hi); if (nonDec(x)) return null; const q1 = qs(x)[0];
    return { t: "num", q: `Thống kê ${c.t} của ${n} ${c.ai} thu được: ${M(LM(x))}. Tìm tứ phân vị thứ nhất của mẫu số liệu.`, a: A(q1), gy: `Sắp xếp, bỏ số chính giữa, Q1 là trung vị của nửa dưới.`, c: { k: "t033", x },
      lg: LG(`Sắp xếp mẫu; vì n lẻ nên nửa dưới gồm ${(n - 1) / 2} số đầu (không tính ${M("Q_2")}).`, [stSort(x), ...stQ(x, "1")], `${M("Q_1 = " + F(q1))}.`) };
  });
  // 034 điền ba tứ phân vị
  add(4, B13, "Xác định ba tứ phân vị", SGK(B13), r => {
    const c = P(r, CL), n = P(r, [7, 9]), x = srt(rint(r, n, c.lo, c.hi)), [q1, q2, q3] = qs(x); if (!(q1 < q2 && q2 < q3)) return null;
    const w1 = med(x.slice(0, (n + 1) / 2)), w3 = med(x.slice((n - 1) / 2)), ex1 = uniq("", [w1, w3, x[1], x[n - 2]].map(t => M(F(t)))).filter(t => ![q1, q2, q3].map(z => M(F(z))).includes(t)).slice(0, 2);
    if (ex1.length < 2) return null;
    return { t: "fill", q: `${UP(c.t)}${DVt(c)} của ${n} ${c.ai}, sắp xếp không giảm: ${M(LM(x))}. Kéo số thích hợp vào ô: ${M("Q_1 =")} [[1]], ${M("Q_2 =")} [[2]], ${M("Q_3 =")} [[3]].`, slots: [q1, q2, q3].map(t => M(F(t))), extra: ex1, gy: `Q2 là trung vị; n lẻ thì bỏ Q2 rồi tìm trung vị mỗi nửa.`, c: { k: "t034", x },
      lg: LG(`Tìm ${M("Q_2 = M_e")} trước, sau đó ${M("Q_1")}, ${M("Q_3")} là trung vị của hai nửa (không chứa ${M("Q_2")}).`, [stMed(x, "Q_2"), ...stQ(x, "13")], `${M("Q_1 = " + F(q1) + ",\\ Q_2 = " + F(q2) + ",\\ Q_3 = " + F(q3))}.`) };
  });
  // 035 phương sai từ bảng tần số (làm tròn)
  add(4, B14, "Phương sai từ bảng tần số", NTR, r => {
    const c = P(r, CX), k = R(r, 5, 6), v = consec(r, c, k), m = rint(r, k, 1, 12), x = EXP(v, m), n = x.length, s2 = vr(x);
    const wr = [Math.sqrt(s2), s2 * n / (n - 1), sum(v.map((t, i) => m[i] * (t - mean(x)) ** 2)) / k];
    if ([s2, ...wr].some(t => tie(t, 2)) || ex(s2, 2)) return null;
    const a = M(F(rd(s2, 2))), d = D3(a, wr.map(t => M(F(rd(t, 2))))); if (d.length < 3) return null;
    return { t: "mc", q: `Bảng tần số về ${c.t} của ${n} ${c.ai} như sau. Phương sai của mẫu số liệu (làm tròn đến hàng phần trăm) là`, a, d, fig: figTF(c.h1, v, c.h2, m), gy: `Tính số trung bình, rồi phương sai theo công thức có tần số (chia cho n).`, c: { k: "t035", v, m },
      lg: LG(`Dùng công thức phương sai cho bảng tần số.`, [stMeanT(v, m), stVarT(v, m)], `Chọn ${M("s^2 \\approx " + F(rd(s2, 2)))}.`) };
  });
  // 036 quy tròn số gần đúng căn cứ độ chính xác
  add(4, B12, "Quy tròn số gần đúng theo độ chính xác", SRC1, r => {
    const [ten, kh, dv] = P(r, DO), e = R(r, 2, 4), N = R(r, 10 ** (e), 10 ** (e + 2) - 1), ab = N / 10 ** e;
    const d = P(r, [0.2, 0.3, 0.5, 0.02, 0.04, 0.05, 0.002, 0.005, 0.03, 0.4]); if (d >= ab / 10) return null;
    let h = 3; while (h > -3 && !(d < DV[h])) h--; if (!(d < DV[h]) || h >= e) return null; // hàng thấp nhất mà d nhỏ hơn 1 đơn vị của hàng đó
    const y = rd(ab, h); if (!len4(y) || rd(ab, h) === ab) return null;
    return { t: "num", q: `${ten} được ghi ${M(kh + " = " + F(ab) + " \\pm " + F(d))} (${dv}). Hãy viết số quy tròn của ${M("\\overline{" + kh + "} = " + F(ab))}.`, a: A(y), gy: `Quy tròn đến hàng thấp nhất mà độ chính xác d nhỏ hơn 1 đơn vị của hàng đó.`, c: { k: "t036", ab, d },
      lg: LG(`Khi không nói rõ hàng, ta quy tròn căn cứ vào độ chính xác ${M("d = " + F(d))}.`, [
        S(`${M("d = " + F(d) + " < " + F(DV[h]))} nên quy tròn đến ${HANG[h]}.`, `SGK: Cho số gần đúng ${M("\\overline{a}")} với độ chính xác ${M("d")}; khi quy tròn mà không nói rõ hàng thì quy tròn đến **hàng thấp nhất mà ${M("d")} nhỏ hơn 1 đơn vị của hàng đó**.`,
          `So sánh ${M("d")} lần lượt với ${M("0{,}001;\\ 0{,}01;\\ 0{,}1;\\ 1")} để tìm hàng.`, [h < 3 ? `${M("d = " + F(d) + " \\ge " + F(DV[h + 1]))} nên không quy tròn được đến ${HANG[h + 1]}.` : `${M("d < 0{,}001")}.`, `${M("d = " + F(d) + " < " + F(DV[h]))}: quy tròn đến ${HANG[h]}.`]),
        S(`${M(F(ab) + " \\approx " + F(y))}.`, `Quy tắc quy tròn: chữ số ngay sau hàng quy tròn ${M("\\ge 5")} thì cộng 1, ${M("< 5")} thì giữ nguyên.`, `Quy tròn ${M(F(ab))} đến ${HANG[h]}.`, [`Chữ số ngay sau ${HANG[h]} quyết định làm tròn lên hay xuống.`, `Được ${M(F(y))}.`],
          `Lỗi hay gặp: quy tròn đến đúng hàng của ${M("d")} (giữ quá nhiều chữ số).`)], `Số quy tròn là ${M(F(y))}.`) };
  });
  // 037 sắp xếp số trung bình, trung vị, mốt
  add(4, B13, "So sánh số trung bình, trung vị và mốt", SGK(B13), r => {
    const c = P(r, CX), n = R(r, 7, 10), x = rint(r, n, c.lo, c.hi), mo = modes(x); if (mo.length !== 1) return null; const mu = mean(x), me = med(x);
    const st = [["\\overline{x}", mu], ["M_e", me], ["M_o", mo[0]]]; if (Math.min(Math.abs(mu - me), Math.abs(mu - mo[0]), Math.abs(me - mo[0])) < 0.05) return null;
    const o = st.slice().sort((p, q) => p[1] - q[1]);
    return { t: "order", q: `Cho mẫu số liệu về ${c.t}: ${M(LM(x))}. Kéo thả để sắp xếp số trung bình ${M("\\overline{x}")}, trung vị ${M("M_e")}, mốt ${M("M_o")} theo thứ tự giá trị tăng dần.`, items: o.map(t => M(t[0])), gy: `Tính lần lượt ba số đặc trưng rồi so sánh.`, c: { k: "t037", x, it: o.map(t => t[0]) },
      lg: LG(`Tính từng số đặc trưng.`, [stMean(x), stSort(x), stMed(x), S(`${M("M_o = " + F(mo[0]))}.`, `Mốt là giá trị có tần số lớn nhất.`, `Đếm số lần xuất hiện trên dãy đã sắp xếp.`, [`${M(F(mo[0]))} xuất hiện ${cntMap(x).get(mo[0])} lần, nhiều nhất.`])],
        `${M(o.map(t => t[0] + (ex(t[1], 4) ? " = " + F(t[1]) : " \\approx " + F(rd(t[1], 2)))).join(" < "))}.`) };
  });
  // 038 số trung bình sau khi thêm một giá trị (đúng/sai)
  add(4, B13, "Số trung bình thay đổi khi thêm số liệu", SGK(B13), r => {
    const c = P(r, CL), n = R(r, 5, 8), x = meanInt(r, n, c.lo, c.hi); if (!x) return null; const v = R(r, c.lo, c.hi), m0 = mean(x), m1 = (sum(x) + v) / (n + 1); if (!ex(m1, 2) || v === m0) return null;
    const cl = P(r, [m1, m1, m0, rd((sum(x) + v) / n, 2), rd(m1 + 1, 2)]), tr = Math.abs(cl - m1) < 1e-9;
    return { t: "tf", q: `Mẫu số liệu về ${c.t}${DVt(c)}: ${M(LM(x))}. Thêm vào mẫu giá trị ${M(F(v))}. Khẳng định: "Số trung bình của mẫu mới là ${M(F(cl))}". Đúng hay sai?`, a: tr, gy: `Mẫu mới có ${n + 1} giá trị; tổng mới = tổng cũ + ${T(v)}.`, c: { k: "t038", x, v, cl },
      lg: LG(`Tổng mới chia cho cỡ mẫu mới ${M(n + 1)}.`, [stMean(x), S(`${M("\\overline{x}' = \\dfrac{" + F(sum(x)) + " + " + F(v) + "}{" + (n + 1) + "} = " + F(m1))}.`, `Số trung bình = tổng các giá trị : cỡ mẫu.`, `Cộng ${M(F(v))} vào tổng cũ và chia cho ${M(n + 1)}.`,
        [`Tổng mới: ${M(F(sum(x)) + " + " + F(v) + " = " + F(sum(x) + v))}.`, `${M(F(sum(x) + v) + " : " + (n + 1) + " = " + F(m1))}.`], `Lỗi hay gặp: vẫn chia cho ${M(n)}.`)], `${M("\\overline{x}' = " + F(m1))}: khẳng định ${tr ? "ĐÚNG" : "SAI"}.`) };
  });
  // 039 khoảng tứ phân vị từ bảng tần số
  add(4, B14, "Khoảng tứ phân vị từ bảng tần số", SGK(B14), r => {
    const c = P(r, CX), k = R(r, 5, 6), v = consec(r, c, k), m = rint(r, k, 1, 9), x = EXP(v, m), [q1, , q3] = qs(x); if (q3 === q1) return null;
    return { t: "num", q: `Bảng tần số sau thống kê ${c.t} của ${x.length} ${c.ai}. Tìm khoảng tứ phân vị của mẫu số liệu.`, a: A(q3 - q1), fig: figTF(c.h1, v, c.h2, m), gy: `Viết mẫu thành dãy không giảm, tìm Q1, Q3.`, c: { k: "t039", v, m },
      lg: LG(`Từ bảng tần số viết dãy số liệu đã sắp xếp, tìm hai tứ phân vị rồi lấy hiệu.`, [stPosT(v, m), ...stQ(x, "13"), stIQR(q1, q3)], `${M("\\Delta_Q = " + F(q3 - q1))}.`) };
  });
  // 040 so sánh khoảng biến thiên hai thành phố
  const TP = [["Hà Nội", "Điện Biên"], ["Đà Lạt", "Huế"], ["Sa Pa", "Hải Phòng"], ["Lạng Sơn", "Vinh"], ["Cao Bằng", "Đà Nẵng"]];
  add(4, B14, "So sánh khoảng biến thiên của hai mẫu", SRC1, r => {
    const [A1, B1] = P(r, TP), x = rint(r, 7, 18, 38), y = rint(r, 7, 14, 32), RA = rng0(x), RB = rng0(y); if (RA <= RB) return null;
    const d = D3(M(RA - RB), [M(RA), M(RB), M(Math.abs(Math.max(...x) - Math.max(...y)) === RA - RB ? RA + RB : Math.abs(Math.max(...x) - Math.max(...y)))], j => [M(RA - RB + j)]);
    return { t: "mc", q: `Nhiệt độ cao nhất (°C) trong 7 ngày của hai thành phố: ${A1}: ${M(LM(x))}; ${B1}: ${M(LM(y))}. Khoảng biến thiên nhiệt độ của ${A1} lớn hơn của ${B1} bao nhiêu °C?`, a: M(RA - RB), d, gy: `Tính khoảng biến thiên từng thành phố rồi trừ.`, c: { k: "t040", x, y },
      lg: LG(`${M("R = x_{\\max} - x_{\\min}")} cho từng mẫu.`, [stRange(x), stRange(y), S(`${M(RA + " - " + RB + " = " + (RA - RB))}.`, `So sánh hai đại lượng cùng đơn vị bằng hiệu.`, `Lấy khoảng biến thiên của ${A1} trừ khoảng biến thiên của ${B1}.`, [`${M(RA + " - " + RB + " = " + (RA - RB))} °C.`])], `Chọn ${M(RA - RB)} °C.`) };
  });

  /* ======================= CẢNH GIỚI 5 – THÔNG HIỂU ======================= */
  // 041 độ lệch chuẩn của mẫu số thập phân
  add(5, B14, "Độ lệch chuẩn của mẫu số liệu thập phân", SGK(B14), r => {
    const n = R(r, 6, 8), x = rint(r, n, 120, 170).map(t => t / 10), s = sd(x); if (tie(s, 2) || ex(s, 2)) return null;
    return { t: "num", q: `Thời gian chạy 100 m (giây) của ${n} học sinh: ${M(LM(x))}. Tính độ lệch chuẩn của mẫu số liệu (làm tròn đến hàng phần trăm).`, a: A(rd(s, 2)), gy: `Phương sai = trung bình bình phương − bình phương trung bình; rồi lấy căn.`, c: { k: "t041", x },
      lg: LG(`Tính ${M("\\overline{x}")}, ${M("s^2")} rồi ${M("s")}.`, [stMean(x), stVar(x), stSD(vr(x), 2)], `${M("s \\approx " + F(rd(s, 2)))} giây.`) };
  });
  // 042 đánh giá sai số tuyệt đối của số gần đúng của một phân số
  add(5, B12, "Đánh giá sai số tuyệt đối", SRC1, r => {
    const q = P(r, [3, 6, 7, 9, 11, 13, 17]), p = R(r, 1, 3 * q); if (p % q === 0) return null; const h = P(r, [1, 2, 3]), ab = rd(p / q, h), Dt = Math.abs(p / q - ab); if (Dt < 1e-12) return null;
    const cand = []; for (let j = 1; j <= 7; j++) for (const t of [1, 2, 3, 5]) cand.push(t * 10 ** -j); cand.sort((u, w) => u - w);
    const above = cand.filter(t => t > Dt * (1 + 1e-9)), below = cand.filter(t => t < Dt * (1 - 1e-9)); if (!above.length || below.length < 3) return null;
    const b = above[0], ds = below.slice(-3), fmtB = t => M("\\Delta < " + F(rd(t, 8)));
    return { t: "mc", q: `Lấy ${M("\\overline{a} = " + F(ab))} làm giá trị gần đúng của ${M("a = \\dfrac{" + p + "}{" + q + "}")}. Đánh giá nào sau đây về sai số tuyệt đối ${M("\\Delta = |a - \\overline{a}|")} là đúng?`, a: fmtB(b), d: ds.map(fmtB), gy: `Tính hiệu ${M("\\dfrac{" + p + "}{" + q + "} - " + F(ab))} dưới dạng phân số.`, c: { k: "t042", p, q, ab },
      lg: LG(`Tính chính xác ${M("\\Delta")} bằng phân số rồi so sánh với các số đã cho.`, [S(`${M("\\Delta = \\left|\\dfrac{" + p + "}{" + q + "} - " + F(ab) + "\\right| \\approx " + F(rd(Dt, 8)))}.`, `Sai số tuyệt đối ${M("\\Delta_a = |\\overline{a} - a|")}.`, `Đổi ${M(F(ab))} thành phân số rồi trừ.`,
        [`${M("\\dfrac{" + p + "}{" + q + "} \\approx " + F(rd(p / q, 8)))}.`, `${M("\\Delta \\approx " + F(rd(Dt, 8)))}.`]),
        S(`${M(F(rd(Dt, 8)) + " < " + F(rd(b, 8)))}; còn ${ds.map(t => M(F(rd(t, 8)))).join(", ")} đều nhỏ hơn ${M("\\Delta")}.`, `${M("\\Delta < b")} đúng khi số ${M("b")} lớn hơn sai số thực.`, `So sánh ${M("\\Delta")} với từng số.`, [`Chỉ có ${M(F(rd(b, 8)))} lớn hơn ${M("\\Delta")}.`], `Lỗi hay gặp: nghĩ quy tròn đến ${HANG[h]} thì ${M("\\Delta")} luôn rất nhỏ; thực tế ${M("\\Delta \\le 0{,}5")} đơn vị của hàng quy tròn.`)],
        `Chọn ${fmtB(b)}.`) };
  });
  // 043 số trung bình khi gộp hai nhóm
  add(5, B13, "Số trung bình của mẫu gộp hai nhóm", SGK(B13), r => {
    const n1 = R(r, 12, 30), n2 = R(r, 12, 30), m1 = R(r, 50, 95) / 10, m2 = R(r, 50, 95) / 10, mu = (n1 * m1 + n2 * m2) / (n1 + n2); if (tie(mu, 1) || ex(mu, 1) || m1 === m2) return null;
    return { t: "num", q: `Lớp 10A có ${n1} học sinh với điểm trung bình môn Toán là ${M(F(m1))}; lớp 10B có ${n2} học sinh với điểm trung bình ${M(F(m2))}. Tính điểm trung bình môn Toán của cả hai lớp (làm tròn đến hàng phần mười).`, a: A(rd(mu, 1)), gy: `Tổng điểm mỗi lớp = số học sinh × điểm trung bình.`, c: { k: "t043", n1, n2, m1, m2 },
      lg: LG(`Không lấy trung bình cộng hai điểm trung bình; phải tính tổng điểm của cả hai lớp.`, [S(`Tổng điểm: ${M(n1 + " \\cdot " + F(m1) + " + " + n2 + " \\cdot " + F(m2) + " = " + F(n1 * m1 + n2 * m2))}.`, `Số trung bình bằng tổng các giá trị chia cho cỡ mẫu, nên tổng các giá trị ${M("= n \\cdot \\overline{x}")}.`, `Tính tổng điểm từng lớp rồi cộng.`,
        [`Lớp 10A: ${M(n1 + " \\cdot " + F(m1) + " = " + F(n1 * m1))}.`, `Lớp 10B: ${M(n2 + " \\cdot " + F(m2) + " = " + F(n2 * m2))}.`]),
        S(`${M("\\overline{x} = \\dfrac{" + F(n1 * m1 + n2 * m2) + "}{" + (n1 + n2) + "} \\approx " + F(rd(mu, 1)))}.`, `Số trung bình của mẫu gộp = tổng chung : cỡ mẫu chung.`, `Chia cho ${M(n1 + " + " + n2 + " = " + (n1 + n2))}.`, [`${M(F(n1 * m1 + n2 * m2) + " : " + (n1 + n2) + " \\approx " + F(rd(mu, 4)))}.`, `Làm tròn: ${M(F(rd(mu, 1)))}.`],
          `Lỗi hay gặp: lấy ${M("(" + F(m1) + " + " + F(m2) + ") : 2")} – chỉ đúng khi hai lớp đông như nhau.`)], `Điểm trung bình hai lớp ${M("\\approx " + F(rd(mu, 1)))}.`) };
  });
  // 044 điền số trung bình và mốt từ bảng
  add(5, B13, "Số trung bình và mốt từ bảng tần số", SRC2, r => {
    const c = P(r, CX), k = R(r, 5, 6), v = consec(r, c, k), m = rint(r, k, 2, 15), x = EXP(v, m), mu = mean(x), mo = modes(x); if (mo.length !== 1 || !ex(mu, 2) || Math.abs(mu - mo[0]) < 1e-9) return null;
    const sl = [M(F(mu)), M(F(mo[0]))], extra = uniq("", [M(F(rd(sum(v.map((t, i) => t * m[i])) / k, 2))), M(F(Math.max(...m))), M(F(med(x)))]).filter(t => !sl.includes(t)).slice(0, 2); if (extra.length < 2) return null;
    return { t: "fill", q: `Bảng sau thống kê ${c.t} của ${x.length} ${c.ai}. Số trung bình của mẫu là [[1]] và mốt của mẫu là [[2]].`, slots: sl, extra, fig: figTF(c.h1, v, c.h2, m), gy: `Số trung bình chia cho cỡ mẫu; mốt là giá trị có tần số lớn nhất.`, c: { k: "t044", v, m },
      lg: LG(`Tính số trung bình theo bảng tần số, đọc mốt ở cột có tần số lớn nhất.`, [stMeanT(v, m), S(`${M("M_o = " + F(mo[0]))}.`, `Mốt là giá trị có tần số lớn nhất.`, `Tìm tần số lớn nhất ở hàng dưới.`, [`Tần số lớn nhất: ${M(Math.max(...m))}, ứng với ${M(F(mo[0]))}.`])], `${M("\\overline{x} = " + F(mu) + ",\\ M_o = " + F(mo[0]))}.`) };
  });
  // 045 chọn giá trị bất thường
  add(5, B14, "Nhận ra giá trị bất thường", SRC1, r => {
    const c = P(r, CL), n = R(r, 10, 12); let x = rint(r, n - 1, c.lo, c.lo + Math.floor((c.hi - c.lo) / 2)); const [q1, , q3] = qs(x), d = q3 - q1; if (d < 2) return null;
    x.push(Math.round(q3 + 1.5 * d + R(r, 3, 15))); x = srt(x); const o = outl(x); if (o.length !== 1) return null;
    const pool = uniq(String(o[0]), x.filter(t => t !== o[0]).map(String)).map(Number); if (pool.length < 3) return null; const ds = SH(r, pool).slice(0, 2).concat([Math.max(...pool)]);
    const d3 = D3(M(F(o[0])), ds.map(t => M(F(t))), j => [M(F(pool[j % pool.length]))]); if (d3.some(t => !x.map(z => M(F(z))).includes(t))) return null;
    return { t: "mc", q: `${UP(c.t)}${DVt(c)} của ${n} ${c.ai}, sắp xếp không giảm: ${M(LM(x))}. Giá trị nào sau đây là giá trị bất thường của mẫu?`, a: M(F(o[0])), d: d3, gy: `Tính Q1, Q3, ΔQ rồi so sánh với ngưỡng Q3 + 1,5ΔQ.`, c: { k: "t045", x },
      lg: LG(`Dùng quy tắc giá trị bất thường theo khoảng tứ phân vị.`, [...stQ(x, "13"), stFence(qs(x)[0], qs(x)[2]), S(`Chỉ ${M(F(o[0]) + " > " + F(qs(x)[2] + 1.5 * (qs(x)[2] - qs(x)[0])))}.`, `Giá trị lớn hơn ngưỡng trên hoặc nhỏ hơn ngưỡng dưới là bất thường.`, `So sánh các giá trị với hai ngưỡng.`, [`Mọi giá trị khác đều nằm giữa hai ngưỡng.`])], `Chọn ${M(F(o[0]))}.`) };
  });
  // 046 trung vị từ biểu đồ cột
  add(5, B13, "Trung vị từ biểu đồ cột", SGK(BCC), r => {
    const c = P(r, CX), k = R(r, 5, 6), v = consec(r, c, k), m = rint(r, k, 1, 10), x = EXP(v, m), me = med(x);
    const d = D3(M(F(me)), [modes(x)[0], v[Math.floor(k / 2)], rd(mean(x), 1), v[Math.ceil(k / 2)]].map(t => M(F(t))), j => [M(F(me + j))]);
    return { t: "mc", q: `Biểu đồ cột biểu diễn ${c.t} của ${x.length} ${c.ai}. Trung vị của mẫu số liệu là`, a: M(F(me)), d, fig: figB(v, m, c.h1, c.h2), gy: `Đọc tần số từng cột, cộng dồn để tìm vị trí giữa.`, c: { k: "t046", v, m },
      lg: LG(`Đổi biểu đồ thành bảng tần số rồi tìm trung vị theo vị trí.`, [stFreqTab(v, m), stPosT(v, m), stMed(x)], `Chọn ${M("M_e = " + F(me))}.`) };
  });
  // 047 tính chất của các số đặc trưng khi biến đổi số liệu (đúng/sai)
  add(5, B14, "Số đặc trưng khi cộng thêm hoặc nhân mỗi giá trị", PL, r => {
    const n = 6, x = rint(r, n, 30, 70).map(t => t / 10), op = P(r, ["+", "*"]), k = op === "+" ? R(r, 1, 3) : R(r, 2, 3), st = P(r, ["mean", "var", "R", "IQR"]);
    const y = x.map(t => op === "+" ? t + k : t * k), f = { mean, var: vr, R: rng0, IQR: a => qs(a)[2] - qs(a)[0] }[st], v0 = f(x), v1 = f(y); if (!ex(v0, 4) || !ex(v1, 4)) return null;
    const wrong = { mean: op === "+" ? v0 : v0 + k, var: op === "+" ? v0 + k : v0 * k, R: op === "+" ? v0 + k : v0 + k, IQR: op === "+" ? v0 + k : v0 }[st];
    const cl = rd(P(r, [v1, wrong]), 4), tr = Math.abs(cl - v1) < 1e-9, ten = { mean: "số trung bình", var: "phương sai", R: "khoảng biến thiên", IQR: "khoảng tứ phân vị" }[st];
    return { t: "tf", q: `Thu nhập bình quân (triệu đồng/tháng) của 6 vùng: ${M(LM(x))}; mẫu này có ${ten} bằng ${M(F(v0))}. Nếu thu nhập mỗi vùng đều ${op === "+" ? "tăng thêm " + k + " triệu đồng" : "tăng gấp " + k + " lần"} thì ${ten} của mẫu mới bằng ${M(F(cl))}. Đúng hay sai?`, a: tr,
      gy: op === "+" ? `Cộng cùng một số vào mọi giá trị: các số đo độ phân tán không đổi, số trung bình tăng đúng số đó.` : `Nhân mọi giá trị với k: R, ΔQ, s nhân k; phương sai nhân k².`, c: { k: "t047", x, op, kk: k, st, cl },
      lg: LG(`Dùng tính chất của số đặc trưng khi biến đổi ${M("y_i = " + (op === "+" ? "x_i + " + k : k + "x_i"))}.`, [S(`${ten[0].toUpperCase() + ten.slice(1)} mới: ${M(F(v1))}.`, op === "+" ? `Nếu ${M("y_i = x_i + c")} thì ${M("\\overline{y} = \\overline{x} + c")}; còn ${M("R, \\Delta_Q, s^2, s")} không đổi.` : `Nếu ${M("y_i = k x_i\\ (k > 0)")} thì ${M("\\overline{y} = k\\overline{x}")}; ${M("R, \\Delta_Q, s")} nhân ${M("k")}; ${M("s^2")} nhân ${M("k^2")}.`,
        `Áp dụng cho ${ten} với ${op === "+" ? "c = " + k : "k = " + k}.`, [`${ten[0].toUpperCase() + ten.slice(1)} ban đầu: ${M(F(v0))}.`, `${ten[0].toUpperCase() + ten.slice(1)} mới: ${M(F(v1))}.`, `So với ${M(F(cl))}: ${tr ? "bằng nhau" : "khác nhau"}.`], `Kiểm tra lại: có thể tính trực tiếp trên mẫu mới ${M(LM(y.map(t => rd(t, 4))))}.`)], tr ? `Khẳng định ĐÚNG.` : `Khẳng định SAI.`) };
  });
  // 048 phép đo nào chính xác hơn (sai số tương đối)
  const DO2 = [["chiều dài cây cầu", "m", 200, 2000], ["chiều cao ngọn tháp", "m", 40, 400], ["khối lượng con voi", "kg", 2000, 6000], ["độ dài sân bóng", "m", 90, 120], ["quãng đường", "km", 50, 500], ["chiều dài cuốn sách", "cm", 15, 35]];
  add(5, B12, "So sánh độ chính xác của các phép đo", SGK(B12), r => {
    const ch = SH(r, DO2).slice(0, 4), it = ch.map(([t, dv, lo, hi]) => { const a = R(r, lo, hi), d = P(r, [0.1, 0.2, 0.5, 1, 2, 5]) * (hi > 1000 ? 10 : 1); return { t, dv, a, d, e: d / a }; });
    const s = it.slice().sort((p, q) => p.e - q.e); if (s[1].e < s[0].e * 1.3) return null; const op = o => `Phép đo ${o.t}: ${M(F(o.a) + " \\pm " + F(o.d))} ${o.dv}`;
    return { t: "mc", q: `Phép đo nào sau đây có độ chính xác cao nhất (sai số tương đối nhỏ nhất)?`, a: op(s[0]), d: s.slice(1).map(op), gy: `So sánh các tỉ số ${M("\\dfrac{d}{\\overline{a}}")}, không so sánh ${M("d")}.`, c: { k: "t048", o: it.map(o => [o.a, o.d]), b: [s[0].a, s[0].d] },
      lg: LG(`Các phép đo khác đơn vị, khác độ lớn nên phải so sánh sai số tương đối.`, [S(`${it.map(o => M("\\dfrac{" + F(o.d) + "}{" + F(o.a) + "} \\approx " + F(rd(100 * o.e, 3)) + "\\%")).join("; ")}.`, `Sai số tương đối ${M("\\delta \\le \\dfrac{d}{|\\overline{a}|}")}; ${M("\\delta")} càng nhỏ thì phép đo càng chính xác.`, `Tính ${M("d : \\overline{a}")} cho từng phép đo.`,
        it.map(o => `${UP(o.t)}: ${M(F(o.d) + " : " + F(o.a) + " \\approx " + F(rd(100 * o.e, 3)) + "\\%")}.`), `Lỗi hay gặp: chọn phép đo có ${M("d")} nhỏ nhất – sai vì phải xét so với độ lớn của đại lượng.`)], `Chọn phép đo ${s[0].t} (${M("\\delta \\approx " + F(rd(100 * s[0].e, 3)) + "\\%")}).`) };
  });
  // 049 điền khoảng biến thiên và khoảng tứ phân vị
  add(5, B14, "Khoảng biến thiên và khoảng tứ phân vị", SGK(B14), r => {
    const c = P(r, CL), n = P(r, [10, 12]), x = rint(r, n, c.lo, c.hi); if (nonDec(x)) return null; const [q1, , q3] = qs(x), Rr = rng0(x); if (q3 - q1 === Rr || q3 === q1) return null;
    const sl = [M(F(Rr)), M(F(q3 - q1))], extra = uniq("", [M(F(q3)), M(F(Math.max(...x))), M(F(rd(q3 - q1 + 1, 1)))]).filter(t => !sl.includes(t)).slice(0, 2);
    return { t: "fill", q: `${intro(c, n)} ${M(LM(x))}. Khoảng biến thiên là [[1]] và khoảng tứ phân vị là [[2]].`, slots: sl, extra, gy: `R = max − min; ΔQ = Q3 − Q1 (sắp xếp trước).`, c: { k: "t049", x },
      lg: LG(`Hai số đo độ phân tán: R dùng hai giá trị đầu mút; ${M("\\Delta_Q")} dùng hai tứ phân vị.`, [stSort(x), stRange(x), ...stQ(x, "13"), stIQR(q1, q3)], `${M("R = " + F(Rr) + ",\\ \\Delta_Q = " + F(q3 - q1))}.`) };
  });
  // 050 phương sai từ tổng và tổng bình phương
  add(5, B14, "Phương sai từ tổng và tổng bình phương", SGK(B14), r => {
    const n = P(r, [10, 12, 15, 16, 20, 25]), x = rint(r, n, 2, 12), S1 = sum(x), S2 = sum(x.map(t => t * t)), v = S2 / n - (S1 / n) ** 2; if (tie(v, 2) || !len4(rd(v, 2))) return null;
    return { t: "num", q: `Một mẫu số liệu gồm ${n} giá trị ${M("x_1, x_2, \\dots, x_{" + n + "}")} có ${M("\\sum x_i = " + S1)} và ${M("\\sum x_i^2 = " + S2)}. Tính phương sai của mẫu (làm tròn đến hàng phần trăm).`, a: A(rd(v, 2)), gy: `${M("s^2 = \\dfrac{\\sum x_i^2}{n} - \\overline{x}^2")}.`, c: { k: "t050", n, S1, S2 },
      lg: LG(`Dùng công thức thứ hai của phương sai.`, [S(`${M("\\overline{x} = \\dfrac{" + S1 + "}{" + n + "} " + (ex(S1 / n, 4) ? "= " + F(S1 / n) : "\\approx " + F(rd(S1 / n, 4))))}.`, `${M("\\overline{x} = \\dfrac{\\sum x_i}{n}")}.`, `Chia tổng cho cỡ mẫu.`, [`${M(S1 + " : " + n)}.`]),
        S(`${M("s^2 = \\dfrac{" + S2 + "}{" + n + "} - \\left(\\dfrac{" + S1 + "}{" + n + "}\\right)^2 \\approx " + F(rd(v, 2)))}.`, `${M("s^2 = \\dfrac{1}{n}\\sum x_i^2 - \\overline{x}^2")}.`, `Thay số, giữ phân số đến cuối rồi mới làm tròn.`, [`${M("\\dfrac{" + S2 + "}{" + n + "} = " + F(rd(S2 / n, 4)))}.`, `${M("\\overline{x}^2 \\approx " + F(rd((S1 / n) ** 2, 4)))}.`, `${M("s^2 \\approx " + F(rd(v, 4)) + " \\approx " + F(rd(v, 2)))}.`],
          `Lỗi hay gặp: làm tròn ${M("\\overline{x}")} quá sớm làm lệch kết quả.`)], `${M("s^2 \\approx " + F(rd(v, 2)))}.`) };
  });

  /* ======================= CẢNH GIỚI 6 – THÔNG HIỂU ======================= */
  // 051 tìm giá trị còn thiếu khi biết số trung bình
  add(6, B13, "Tìm số liệu còn thiếu khi biết số trung bình", SGK(B13), r => {
    const c = P(r, CL), n = R(r, 5, 8), x = rint(r, n, c.lo, c.hi), pos = R(r, 0, n - 1), mu = mean(x); if (!ex(mu, 1)) return null;
    const show = x.map((t, i) => i === pos ? "x" : F(t)).join(";\\ ");
    return { t: "num", q: `Mẫu số liệu về ${c.t}${DVt(c)} của ${n} ${c.ai}: ${M(show)} có số trung bình bằng ${M(F(mu))}. Tìm ${M("x")}.`, a: A(x[pos]), gy: `Tổng các giá trị = cỡ mẫu × số trung bình.`, c: { k: "t051", x: x.map((t, i) => i === pos ? null : t), mu },
      lg: LG(`Từ ${M("\\overline{x}")} tính được tổng tất cả giá trị, trừ đi tổng các giá trị đã biết.`, [S(`Tổng các giá trị: ${M(n + " \\cdot " + F(mu) + " = " + F(n * mu))}.`, `${M("\\overline{x} = \\dfrac{x_1 + \\dots + x_n}{n}")} nên ${M("x_1 + \\dots + x_n = n\\overline{x}")}.`, `Nhân cỡ mẫu với số trung bình.`, [`${M(n + " \\cdot " + F(mu) + " = " + F(rd(n * mu, 4)))}.`]),
        S(`${M("x = " + F(rd(n * mu, 4)) + " - " + F(sum(x) - x[pos]) + " = " + F(x[pos]))}.`, `Giá trị chưa biết = tổng chung − tổng các giá trị đã biết.`, `Cộng các giá trị đã biết rồi trừ.`, [`Tổng các giá trị đã biết: ${M(F(sum(x) - x[pos]))}.`, `${M("x = " + F(x[pos]))}.`], `Kiểm tra lại: thay ${M("x")} vào, tổng chia ${M(n)} được ${M(F(mu))}.`)], `${M("x = " + F(x[pos]))}.`) };
  });
  // 052 tứ phân vị thứ ba từ bảng tần số (n lẻ)
  add(6, B13, "Tứ phân vị thứ ba từ bảng tần số", SGK(B13), r => {
    const c = P(r, CX), k = R(r, 5, 6), v = consec(r, c, k), m = rint(r, k, 1, 9), x = EXP(v, m); if (x.length % 2 === 0) return null; const [q1, q2, q3] = qs(x), n = x.length;
    const w = med(x.slice((n - 1) / 2)); const d = D3(M(F(q3)), [w, q1, q2, v[k - 2]].map(t => M(F(t))), j => [M(F(q3 + j))]);
    return { t: "mc", q: `Bảng tần số về ${c.t} của ${n} ${c.ai}. Tứ phân vị thứ ba ${M("Q_3")} của mẫu số liệu là`, a: M(F(q3)), d, fig: figTF(c.h1, v, c.h2, m), gy: `n lẻ: nửa trên gồm ${(n - 1) / 2} số sau trung vị.`, c: { k: "t052", v, m },
      lg: LG(`Xác định vị trí trên dãy đã sắp xếp (từ bảng), lấy trung vị của nửa trên.`, [stPosT(v, m), ...stQ(x, "3")], `Chọn ${M("Q_3 = " + F(q3))}.`) };
  });
  // 053 độ lệch chuẩn từ bảng tần số
  add(6, B14, "Độ lệch chuẩn từ bảng tần số", KA, r => {
    const k = R(r, 6, 9), v = Array.from({ length: k }, (_, i) => 6 + i), m = rint(r, k, 1, 6), x = EXP(v, m), s = sd(x); if (tie(s, 2) || ex(s, 2)) return null;
    return { t: "num", q: `Tuổi của ${x.length} trẻ em tham gia một câu lạc bộ cho ở bảng sau. Tính độ lệch chuẩn của mẫu số liệu (làm tròn đến hàng phần trăm).`, a: A(rd(s, 2)), fig: figTF("Tuổi", v, "Số trẻ em", m), gy: `Tính x̄, s² theo bảng tần số rồi lấy căn.`, c: { k: "t053", v, m },
      lg: LG(`Độ lệch chuẩn là căn bậc hai của phương sai tính theo bảng tần số.`, [stMeanT(v, m), stVarT(v, m), stSD(vr(x), 2)], `${M("s \\approx " + F(rd(s, 2)))}.`) };
  });
  // 054 mẫu có giá trị bất thường hay không (đúng/sai)
  add(6, B14, "Kiểm tra mẫu có giá trị bất thường", SRC2, r => {
    const c = P(r, CL), n = R(r, 9, 12); let x = rint(r, n, c.lo, c.lo + Math.floor((c.hi - c.lo) * 0.6)); if (P(r, [0, 1])) x[R(r, 0, n - 1)] = P(r, [c.lo - R(r, 5, 15), c.hi + R(r, 5, 25)]); x = srt(x);
    const o = outl(x), [q1, , q3] = qs(x), d = q3 - q1; if (x.some(t => Math.abs(t - q3 - 1.5 * d) < 1e-9 || Math.abs(t - q1 + 1.5 * d) < 1e-9)) return null;
    return { t: "tf", q: `${UP(c.t)}${DVt(c)} của ${n} ${c.ai}, sắp xếp không giảm: ${M(LM(x))}. Khẳng định: "Mẫu số liệu này có giá trị bất thường." Đúng hay sai?`, a: o.length > 0, gy: `So sánh max, min với hai ngưỡng ${M("Q_3 + 1{,}5\\Delta_Q")}, ${M("Q_1 - 1{,}5\\Delta_Q")}.`, c: { k: "t054", x },
      lg: LG(`Tìm hai ngưỡng theo khoảng tứ phân vị rồi xét giá trị lớn nhất và nhỏ nhất.`, [...stQ(x, "13"), stFence(q1, q3), S(o.length ? `Có giá trị bất thường: ${M(o.map(F).join(";\\ "))}.` : `Mọi giá trị đều nằm trong ${M("[" + F(q1 - 1.5 * d) + ";\\ " + F(q3 + 1.5 * d) + "]")}.`, `Chỉ cần xét ${M("x_{\\min}")} và ${M("x_{\\max}")}.`, `So sánh với hai ngưỡng.`,
        [`${M("x_{\\min} = " + F(x[0]))}, ${M("x_{\\max} = " + F(x[n - 1]))}.`, o.length ? `Có giá trị vượt ra ngoài hai ngưỡng.` : `Cả hai đều nằm giữa hai ngưỡng.`])], o.length ? `Khẳng định ĐÚNG.` : `Khẳng định SAI.`) };
  });
  // 055 sắp xếp ba nhóm theo độ lệch chuẩn
  add(6, B14, "So sánh độ phân tán của các nhóm", SGK(B14), r => {
    const m0 = R(r, 5, 8), gs = ["A", "B", "C"].map(g => { const dv = rint(r, 2, 0, 3); return { g, x: srt([m0 - dv[0], m0 - dv[1], m0, m0 + dv[0], m0 + dv[1]]) }; });
    const vs = gs.map(o => vr(o.x)); if (new Set(vs.map(t => rd(t, 6))).size < 3) return null; const o = gs.map((g, i) => [g.g, vs[i]]).sort((p, q) => p[1] - q[1]);
    return { t: "order", q: `Điểm 5 bài kiểm tra của ba bạn: An (A): ${M(LM(gs[0].x))}; Bình (B): ${M(LM(gs[1].x))}; Chi (C): ${M(LM(gs[2].x))}. Kéo thả để xếp các bạn theo độ lệch chuẩn tăng dần (học đều nhất đứng đầu).`, items: o.map(t => "Bạn " + t[0]), gy: `Ba mẫu cùng số trung bình ${T(m0)}; so sánh tổng bình phương độ lệch.`, c: { k: "t055", g: gs.map(t => t.x), it: o.map(t => t[0]) },
      lg: LG(`Cùng số trung bình ${M(m0)} nên chỉ cần so sánh phương sai.`, gs.map(t => stVar(t.x, "s_" + t.g + "^2")), `Thứ tự: ${o.map(t => "bạn " + t[0]).join(", ")}.`) };
  });
  // 056 chu vi hình chữ nhật với sai số
  add(6, B12, "Sai số của chu vi hình chữ nhật", SRC1, r => {
    const x = R(r, 200, 900) / 10, y = R(r, 100, Math.floor(x * 10) - 10) / 10, d1 = P(r, [0.1, 0.2, 0.3]), d2 = P(r, [0.1, 0.2, 0.3]), Pb = rd(2 * (x + y), 2), dd = rd(2 * (d1 + d2), 2);
    const op = (p, d) => M("P = " + F(p) + " \\pm " + F(d)) + " (m)";
    const ds = [[Pb, rd(d1 + d2, 2)], [rd(x + y, 2), dd], [Pb, rd(4 * (d1 + d2), 2)]]; if (ds.some(t => t[0] === Pb && t[1] === dd)) return null;
    return { t: "mc", q: `Một mảnh vườn hình chữ nhật có chiều dài ${M("a = " + F(x) + " \\pm " + F(d1))} (m) và chiều rộng ${M("b = " + F(y) + " \\pm " + F(d2))} (m). Chu vi ${M("P")} của mảnh vườn được viết là`, a: op(Pb, dd), d: ds.map(t => op(...t)), gy: `${M("P = 2(a + b)")}; độ chính xác của tổng bằng tổng các độ chính xác.`, c: { k: "t056", x, y, d1, d2 },
      lg: LG(`Chặn chu vi giữa giá trị nhỏ nhất và lớn nhất có thể.`, [S(`${M("\\overline{P} = 2(" + F(x) + " + " + F(y) + ") = " + F(Pb))}.`, `Chu vi hình chữ nhật ${M("P = 2(a + b)")}.`, `Thay các số gần đúng.`, [`${M(F(x) + " + " + F(y) + " = " + F(rd(x + y, 2)))}.`, `${M("2 \\cdot " + F(rd(x + y, 2)) + " = " + F(Pb))}.`]),
        S(`Độ chính xác ${M("d = 2(" + F(d1) + " + " + F(d2) + ") = " + F(dd))}.`, `Nếu ${M("a \\in [\\overline{a} - d_1;\\ \\overline{a} + d_1]")}, ${M("b \\in [\\overline{b} - d_2;\\ \\overline{b} + d_2]")} thì ${M("2(a + b)")} lệch khỏi ${M("2(\\overline{a} + \\overline{b})")} không quá ${M("2(d_1 + d_2)")}.`, `Xét chu vi lớn nhất và nhỏ nhất.`,
          [`Lớn nhất: ${M("2(" + F(rd(x + d1, 2)) + " + " + F(rd(y + d2, 2)) + ") = " + F(rd(Pb + dd, 2)))}.`, `Nhỏ nhất: ${M("2(" + F(rd(x - d1, 2)) + " + " + F(rd(y - d2, 2)) + ") = " + F(rd(Pb - dd, 2)))}.`], `Lỗi hay gặp: quên nhân 2 cho độ chính xác.`)], `Chọn ${op(Pb, dd)}.`) };
  });
  // 057 trung vị của mẫu chưa sắp xếp, n chẵn, số thập phân
  add(6, B13, "Trung vị của mẫu số thập phân chưa sắp xếp", KA, r => {
    const n = P(r, [8, 10, 12]), x = rint(r, n, 4, 20).map(t => t / 2); if (nonDec(x)) return null; const s = srt(x), me = med(x); if (s[n / 2 - 1] === s[n / 2]) return null;
    const d = D3(M(F(me)), [x[n / 2 - 1], x[n / 2], s[n / 2], rd((x[n / 2 - 1] + x[n / 2]) / 2, 2)].map(t => M(F(t))), j => [M(F(me + j / 2))]);
    return { t: "mc", q: `Điểm kiểm tra môn Tiếng Anh của ${n} học sinh: ${M(LM(x))}. Số trung vị của mẫu số liệu là`, a: M(F(me)), d, gy: `Sắp xếp lại trước; n chẵn lấy trung bình hai số giữa.`, c: { k: "t057", x },
      lg: LG(`Phải sắp xếp trước, không lấy hai số ở giữa dãy ban đầu.`, [stSort(x), stMed(x)], `Chọn ${M("M_e = " + F(me))}.`) };
  });
  // 058 so sánh khoảng tứ phân vị điểm hai bạn (đúng/sai)
  const MON = ["Toán", "Văn", "Anh", "Lí", "Hoá", "Sinh", "Sử", "Địa", "Tin"];
  add(6, B14, "So sánh khoảng tứ phân vị của hai mẫu", HV, r => {
    const a = rint(r, 9, 70, 99).map(t => t / 10), b = rint(r, 9, 70, 99).map(t => t / 10), [a1, , a3] = qs(a), [b1, , b3] = qs(b), da = rd(a3 - a1, 4), db = rd(b3 - b1, 4); if (da === db) return null;
    const [N1, N2] = P(r, [["Nga", "Mai"], ["An", "Bình"], ["Hà", "Linh"], ["Minh", "Quân"]]), hi = da > db ? [N1, N2, da, db] : [N2, N1, db, da], t0 = rd(hi[2] - hi[3], 4);
    const t = P(r, [t0, t0, rd(t0 + 0.1, 4), rd(Math.abs(rd(Math.max(...a) - Math.min(...a), 4) - rd(Math.max(...b) - Math.min(...b), 4)), 4)]), tr = Math.abs(t - t0) < 1e-9;
    return { t: "tf", q: `Điểm trung bình 9 môn học của hai bạn ${N1} và ${N2} cho ở bảng. Khẳng định: "Khoảng tứ phân vị điểm của ${hi[0]} lớn hơn khoảng tứ phân vị điểm của ${hi[1]} đúng ${M(F(t))} điểm". Đúng hay sai?`, a: tr, fig: figT([["Môn", ...MON], [N1, ...a.map(T1)], [N2, ...b.map(T1)]]), gy: `Sắp xếp điểm từng bạn, tìm Q1, Q3 (n = 9 lẻ, bỏ số giữa).`, c: { k: "t058", a, b, hiA: hi[0] === N1, t },
      lg: LG(`Tính ${M("\\Delta_Q")} cho từng bạn rồi so sánh.`, [stSort(a, "điểm của " + N1), ...stQ(a, "13"), stSort(b, "điểm của " + N2), ...stQ(b, "13"),
        S(`${N1}: ${M("\\Delta_Q = " + F(da))}; ${N2}: ${M("\\Delta_Q = " + F(db))}; hiệu ${M(F(t0))}.`, `${M("\\Delta_Q = Q_3 - Q_1")}; ${M("\\Delta_Q")} lớn hơn thì nửa giữa của mẫu phân tán hơn.`, `Lấy hiệu cho từng bạn rồi so sánh.`, [`${N1}: ${M(F(a3) + " - " + F(a1) + " = " + F(da))}.`, `${N2}: ${M(F(b3) + " - " + F(b1) + " = " + F(db))}.`, `${M(F(hi[2]) + " - " + F(hi[3]) + " = " + F(t0))}.`])],
        `${tr ? "Khẳng định ĐÚNG." : "Khẳng định SAI (hiệu đúng là " + T(t0) + " điểm)."}`) };
  });
  // 059 phương sai đúng từ bảng tần số
  add(6, B14, "Phương sai từ bảng tần số (kết quả đúng)", SGK(B14), r => {
    const c = P(r, CX), k = R(r, 4, 5), v = consec(r, c, k), m = rint(r, k, 1, 8), x = EXP(v, m), s2 = vr(x); if (!ex(s2, 2) || !len4(s2) || !ex(mean(x), 2)) return null;
    return { t: "num", q: `Cho bảng tần số về ${c.t} của ${x.length} ${c.ai}. Tính phương sai của mẫu số liệu.`, a: A(s2), fig: figTF(c.h1, v, c.h2, m), gy: `${M("s^2 = \\dfrac{1}{n}\\sum m_i(x_i - \\overline{x})^2")}.`, c: { k: "t059", v, m },
      lg: LG(`Tính số trung bình rồi phương sai theo bảng tần số.`, [stMeanT(v, m), stVarT(v, m)], `${M("s^2 = " + F(s2))}.`) };
  });
  // 060 độ lệch chuẩn khi đổi đơn vị / biến đổi tuyến tính
  add(6, B14, "Độ lệch chuẩn của mẫu sau khi biến đổi tuyến tính", SGK(B14), r => {
    const s = R(r, 12, 60) / 10, a = P(r, [2, 3, 5, 10, 0.5, -2, -3]), b = P(r, [-5, -3, 1, 2, 4, 7]), ns = rd(Math.abs(a) * s, 2);
    const ds = [rd(Math.abs(a) * s + b, 2), rd(a * a * s, 2), rd(s + b, 2), rd(a * s, 2)].filter(t => t !== ns).map(t => M("s' = " + F(t)));
    return { t: "mc", q: `Mẫu số liệu ${M("x_1, \\dots, x_n")} có độ lệch chuẩn ${M("s = " + F(s))}. Lập mẫu mới ${M("y_i = " + (a === 1 ? "" : F(a)) + "x_i " + (b < 0 ? "- " + (-b) : "+ " + b))}. Độ lệch chuẩn ${M("s'")} của mẫu mới là`, a: M("s' = " + F(ns)), d: D3(M("s' = " + F(ns)), ds), gy: `Cộng thêm hằng số không làm thay đổi độ phân tán; nhân với a thì s nhân |a|.`, c: { k: "t060", s, a, b },
      lg: LG(`Dùng tính chất: ${M("y_i = ax_i + b")} thì ${M("s_y = |a| s_x")}.`, [S(`${M("s' = |" + F(a) + "| \\cdot " + F(s) + " = " + F(ns))}.`, `Nếu ${M("y_i = ax_i + b")} thì ${M("\\overline{y} = a\\overline{x} + b")}, ${M("y_i - \\overline{y} = a(x_i - \\overline{x})")} nên ${M("s_y^2 = a^2s_x^2")} và ${M("s_y = |a|s_x")}.`, `Hằng số ${M("b")} bị triệt tiêu khi lấy độ lệch; chỉ còn hệ số ${M("a")}.`,
        [`${M("|" + F(a) + "| = " + F(Math.abs(a)))}.`, `${M("s' = " + F(Math.abs(a)) + " \\cdot " + F(s) + " = " + F(ns))}.`], `Lỗi hay gặp: cộng thêm ${M(b)} vào độ lệch chuẩn, hoặc nhân với ${M("a^2")} (đó là phương sai).`)], `Chọn ${M("s' = " + F(ns))}.`) };
  });
  /* ======================= CẢNH GIỚI 7 – VẬN DỤNG ======================= */

  // 061 tìm tần số chưa biết khi biết số trung bình
  add(7, B13, "Tìm tần số chưa biết khi biết số trung bình", SRC1, r => {
    const c = P(r, CX), k = R(r, 5, 6), v = consec(r, c, k), m = rint(r, k, 1, 12), pos = R(r, 0, k - 1), x = EXP(v, m), mu = mean(x); if (!ex(mu, 2) || Math.abs(mu - v[pos]) < 1e-9) return null;
    const cells = m.map((t, i) => i === pos ? "m" : T(t)), kn = sum(m) - m[pos], ks = sum(v.map((t, i) => i === pos ? 0 : t * m[i]));
    return { t: "num", q: `Bảng sau thống kê ${c.t} của một nhóm ${c.ai}, trong đó tần số ${M("m")} bị nhoè. Biết số trung bình của mẫu là ${M(F(mu))}. Tìm ${M("m")}.`, a: A(m[pos]), fig: figT([[c.h1, ...v.map(T)], [c.h2, ...cells]]), gy: `Lập phương trình ẩn m từ công thức số trung bình.`, c: { k: "t061", v, m: m.map((t, i) => i === pos ? null : t), mu },
      lg: LG(`Số trung bình bằng tổng (giá trị × tần số) chia cho cỡ mẫu; cả tử và mẫu đều chứa ${M("m")}.`, [
        S(`${M("\\dfrac{" + F(ks) + " + " + F(v[pos]) + "m}{" + kn + " + m} = " + F(mu))}.`, `${M("\\overline{x} = \\dfrac{m_1x_1 + \\dots + m_kx_k}{m_1 + \\dots + m_k}")}.`, `Tính phần đã biết của tổng và của cỡ mẫu, phần chứa ${M("m")} để riêng.`,
          [`Tổng các tích đã biết: ${M(F(ks))}; phần chứa ẩn: ${M(F(v[pos]) + "m")}.`, `Cỡ mẫu: ${M(kn + " + m")}.`]),
        S(`${M(F(ks) + " + " + F(v[pos]) + "m = " + F(mu) + "(" + kn + " + m)")} nên ${M("m = " + m[pos])}.`, `Nhân chéo rồi chuyển vế để giải phương trình bậc nhất.`, `Đưa các số hạng chứa ${M("m")} về một vế.`,
          [`${M(F(ks) + " + " + F(v[pos]) + "m = " + F(rd(mu * kn, 4)) + " + " + F(mu) + "m")}.`, `${M(F(rd(v[pos] - mu, 4)) + "m = " + F(rd(mu * kn - ks, 4)))}.`, `${M("m = " + m[pos])}.`], `Kiểm tra lại: thay ${M("m = " + m[pos])} vào, số trung bình đúng bằng ${M(F(mu))}.`)], `${M("m = " + m[pos])}.`) };
  });
  // 062 hai tần số chưa biết khi biết cỡ mẫu và số trung bình
  add(7, B13, "Tìm hai tần số chưa biết", SRC1, r => {
    const v = [50, 60, 62, 64, 66, 68, 70], m = rint(r, 7, 1, 10), i = R(r, 1, 3), j = R(r, 4, 6), x = EXP(v, m), mu = mean(x), n = x.length; if (!ex(mu, 2) || m[i] * m[j] > 99) return null;
    let cnt = 0; for (let a = 0; a <= n; a++) { const b = n - sum(m) + m[i] + m[j] - a; if (b >= 0 && Math.abs(v[i] * a + v[j] * b - (n * mu - sum(v.map((t, l) => l === i || l === j ? 0 : t * m[l])))) < 1e-6) cnt++; } if (cnt !== 1) return null;
    const cells = m.map((t, l) => l === i ? "a" : l === j ? "b" : T(t)), kn = n - m[i] - m[j], ks = sum(v.map((t, l) => l === i || l === j ? 0 : t * m[l]));
    return { t: "num", q: `Theo dõi thời gian sạc đầy pin điện thoại trong ${n} ngày, mỗi ngày sạc một lần, bạn Bình được bảng sau. Biết thời gian sạc trung bình là ${M(F(mu))} phút. Tính ${M("a \\cdot b")}.`, a: A(m[i] * m[j]), fig: figT([["Thời gian (phút)", ...v.map(T)], ["Số ngày", ...cells]]), gy: `Lập hệ hai phương trình: một từ cỡ mẫu, một từ số trung bình.`, c: { k: "t062", v, m: cells.map(t => /^\d+$/.test(t) ? +t : null), n, mu },
      lg: LG(`Hai ẩn ${M("a, b")} nên cần hai phương trình: tổng tần số bằng ${n}, và công thức số trung bình.`, [
        S(`${M("a + b = " + n + " - " + kn + " = " + (n - kn))}.`, `Cỡ mẫu bằng tổng các tần số.`, `Cộng các tần số đã biết rồi lấy ${n} trừ đi.`, [`Tổng tần số đã biết: ${M(kn)}.`, `${M("a + b = " + (n - kn))}.`]),
        S(`${M(v[i] + "a + " + v[j] + "b = " + n + " \\cdot " + F(mu) + " - " + ks + " = " + F(rd(n * mu - ks, 4)))}.`, `${M("\\overline{x} = \\dfrac{\\sum m_ix_i}{n}")} nên ${M("\\sum m_ix_i = n\\overline{x}")}.`, `Tổng các tích đã biết là ${M(ks)}.`, [`${M(n + " \\cdot " + F(mu) + " = " + F(rd(n * mu, 4)))}.`, `${M(v[i] + "a + " + v[j] + "b = " + F(rd(n * mu - ks, 4)))}.`]),
        S(`Giải hệ: ${M("a = " + m[i] + ",\\ b = " + m[j])}; ${M("a \\cdot b = " + m[i] * m[j])}.`, `Giải hệ hai phương trình bậc nhất hai ẩn bằng phương pháp thế.`, `Thế ${M("b = " + (n - kn) + " - a")} vào phương trình thứ hai.`,
          [`${M(v[i] + "a + " + v[j] + "(" + (n - kn) + " - a) = " + F(rd(n * mu - ks, 4)))}.`, `${M((v[i] - v[j]) + "a = " + F(rd(n * mu - ks - v[j] * (n - kn), 4)))} nên ${M("a = " + m[i])}, ${M("b = " + m[j])}.`], `Kiểm tra lại: ${M("a, b")} là số tự nhiên và thoả cả hai phương trình.`)], `${M("a \\cdot b = " + m[i] * m[j])}.`) };
  });
  // 063 số giá trị bất thường trong bảng tần số
  add(7, B14, "Đếm giá trị bất thường của mẫu cho bằng bảng", SRC2, r => {
    const k = R(r, 5, 6), v0 = R(r, 15, 20), base = Array.from({ length: k }, (_, i) => v0 + i), m = rint(r, k, 1, 4), ext = [];
    if (P(r, [0, 1])) ext.push([v0 - R(r, 3, 9), 1]); if (P(r, [0, 1, 1])) ext.push([v0 + k - 1 + R(r, 3, 10), 1]);
    const vv = base.map((t, i) => [t, m[i]]).concat(ext).sort((p, q) => p[0] - q[0]), v = vv.map(t => t[0]), mm = vv.map(t => t[1]), x = EXP(v, mm), [q1, , q3] = qs(x), d = q3 - q1;
    if (x.some(t => Math.abs(t - q3 - 1.5 * d) < 1e-9 || Math.abs(t - q1 + 1.5 * d) < 1e-9)) return null; const o = outl(x);
    return { t: "num", q: `Nhiệt độ cao nhất (°C) trong ${x.length} ngày cuối năm ở ${P(r, ["Lào Cai", "Hà Giang", "Sơn La", "Lai Châu", "Cao Bằng", "Bắc Kạn", "Yên Bái", "Điện Biên", "Lạng Sơn", "Tuyên Quang"])} cho trong bảng. Mẫu số liệu có bao nhiêu giá trị bất thường?`, a: A(o.length), fig: figTF("Nhiệt độ (°C)", v, "Số ngày", mm), gy: `Tìm Q1, Q3 rồi hai ngưỡng; đếm các giá trị nằm ngoài.`, c: { k: "t063", v, m: mm },
      lg: LG(`Dùng hai ngưỡng ${M("Q_1 - 1{,}5\\Delta_Q")} và ${M("Q_3 + 1{,}5\\Delta_Q")}.`, [stPosT(v, mm), ...stQ(x, "13"), stFence(q1, q3), S(`Số giá trị bất thường: ${M(o.length)}${o.length ? " (" + M(o.map(F).join(";\\ ")) + ")" : ""}.`, `Giá trị nằm ngoài đoạn ${M("[Q_1 - 1{,}5\\Delta_Q;\\ Q_3 + 1{,}5\\Delta_Q]")} là giá trị bất thường.`, `So sánh từng giá trị với hai ngưỡng.`,
        [`Đoạn bình thường: ${M("[" + F(q1 - 1.5 * d) + ";\\ " + F(q3 + 1.5 * d) + "]")}.`, o.length ? `Các giá trị nằm ngoài: ${M(o.map(F).join(";\\ "))}.` : `Không có giá trị nào nằm ngoài.`])], `Có ${o.length} giá trị bất thường.`) };
  });
  // 064 tìm x khi biết trung vị
  add(7, B13, "Tìm số liệu chưa biết khi biết trung vị", SGK(B13), r => {
    const c = P(r, CL), n = P(r, [6, 8, 10]), x = srt(rint(r, n, c.lo, c.hi)), pos = P(r, [n / 2 - 1, n / 2]); if (!(x[pos - 1] < x[pos] && x[pos] < x[pos + 1])) return null;
    const me = med(x), show = x.map((t, i) => i === pos ? "x" : F(t)).join(";\\ "), oth = pos === n / 2 - 1 ? x[n / 2] : x[n / 2 - 1];
    return { t: "num", q: `Mẫu số liệu về ${c.t}${DVt(c)} đã sắp xếp không giảm: ${M(show)}. Biết trung vị của mẫu bằng ${M(F(me))}. Tìm ${M("x")}.`, a: A(x[pos]), gy: `n chẵn: trung vị là trung bình cộng của hai số đứng giữa, một trong hai số là x.`, c: { k: "t064", x: x.map((t, i) => i === pos ? null : t), me },
      lg: LG(`Cỡ mẫu ${M(n)} chẵn, ${M("x")} đứng ở vị trí ${pos + 1} – là một trong hai số giữa.`, [S(`${M("\\dfrac{x + " + F(oth) + "}{2} = " + F(me))}.`, `${M("n")} chẵn: ${M("M_e = \\dfrac{1}{2}\\left(x_{\\frac{n}{2}} + x_{\\frac{n}{2}+1}\\right)")}.`, `Hai số ở vị trí ${n / 2} và ${n / 2 + 1} là ${pos === n / 2 - 1 ? M("x") + " và " + M(F(oth)) : M(F(oth)) + " và " + M("x")}.`, [`Lập phương trình ${M("\\dfrac{x + " + F(oth) + "}{2} = " + F(me))}.`]),
        S(`${M("x = 2 \\cdot " + F(me) + " - " + F(oth) + " = " + F(x[pos]))}.`, `Giải phương trình bậc nhất.`, `Nhân hai vế với 2 rồi chuyển vế.`, [`${M("x + " + F(oth) + " = " + F(2 * me))}.`, `${M("x = " + F(x[pos]))}.`], `Kiểm tra lại: ${M(F(x[pos - 1]) + " \\le " + F(x[pos]) + " \\le " + F(x[pos + 1]))} nên dãy vẫn không giảm.`)], `${M("x = " + F(x[pos]))}.`) };
  });
  // 065 điền Q1, Q3, ΔQ từ bảng tần số
  add(7, B14, "Tứ phân vị và khoảng tứ phân vị từ bảng", SGK(B14), r => {
    const c = P(r, CX), k = R(r, 5, 6), v = consec(r, c, k), m = rint(r, k, 1, 8), x = EXP(v, m), [q1, q2, q3] = qs(x); if (!(q1 < q3) || q3 - q1 === q1 || q3 - q1 === q3) return null;
    const sl = [q1, q3, q3 - q1].map(t => M(F(t))); if (new Set(sl).size < 3) return null; const extra = uniq("", [q2, v[k - 1] - v[0], q3 + 1].map(t => M(F(t)))).filter(t => !sl.includes(t)).slice(0, 2); if (extra.length < 2) return null;
    return { t: "fill", q: `Bảng tần số về ${c.t} của ${x.length} ${c.ai}. Kéo số vào ô: ${M("Q_1 =")} [[1]], ${M("Q_3 =")} [[2]], ${M("\\Delta_Q =")} [[3]].`, slots: sl, extra, fig: figTF(c.h1, v, c.h2, m), gy: `Cộng dồn tần số để biết vị trí; n ${x.length % 2 ? "lẻ: bỏ số giữa" : "chẵn: chia đôi"}.`, c: { k: "t065", v, m },
      lg: LG(`Xem bảng như dãy đã sắp xếp; tìm hai tứ phân vị theo vị trí rồi lấy hiệu.`, [stPosT(v, m), ...stQ(x, "13"), stIQR(q1, q3)], `${M("Q_1 = " + F(q1) + ",\\ Q_3 = " + F(q3) + ",\\ \\Delta_Q = " + F(q3 - q1))}.`) };
  });
  // 066 tổng bình phương khi biết số trung bình và độ lệch chuẩn
  add(7, B14, "Tính tổng bình phương từ số trung bình và độ lệch chuẩn", SGK(B14), r => {
    const n = R(r, 5, 12), mu = R(r, 3, 12), s = P(r, [0.5, 1, 1.5, 2, 2.5, 3, 1.2, 0.8, 1.6]), S2 = n * (s * s + mu * mu); if (!ex(S2, 2) || !len4(rd(S2, 2))) return null;
    return { t: "num", q: `Một mẫu số liệu gồm ${n} giá trị ${M("x_1, \\dots, x_{" + n + "}")} có số trung bình ${M("\\overline{x} = " + mu)} và độ lệch chuẩn ${M("s = " + F(s))}. Tính ${M("x_1^2 + x_2^2 + \\dots + x_{" + n + "}^2")}.`, a: A(rd(S2, 2)), gy: `${M("s^2 = \\dfrac{1}{n}\\sum x_i^2 - \\overline{x}^2")} nên ${M("\\sum x_i^2 = n(s^2 + \\overline{x}^2)")}.`, c: { k: "t066", n, mu, s },
      lg: LG(`Đảo công thức thứ hai của phương sai.`, [S(`${M("s^2 = " + F(s) + "^2 = " + F(rd(s * s, 4)))}.`, `Phương sai bằng bình phương độ lệch chuẩn.`, `Bình phương ${M("s")}.`, [`${M(F(s) + " \\cdot " + F(s) + " = " + F(rd(s * s, 4)))}.`]),
        S(`${M("\\sum x_i^2 = " + n + "(" + F(rd(s * s, 4)) + " + " + mu + "^2) = " + F(rd(S2, 2)))}.`, `${M("s^2 = \\dfrac{1}{n}\\sum x_i^2 - \\overline{x}^2")} suy ra ${M("\\sum x_i^2 = n\\left(s^2 + \\overline{x}^2\\right)")}.`, `Thay ${M("n = " + n)}, ${M("s^2")}, ${M("\\overline{x}")}.`, [`${M(mu + "^2 = " + mu * mu)}.`, `${M(F(rd(s * s, 4)) + " + " + mu * mu + " = " + F(rd(s * s + mu * mu, 4)))}.`, `Nhân ${M(n)}: ${M(F(rd(S2, 2)))}.`],
          `Lỗi hay gặp: quên bình phương ${M("s")} hoặc quên cộng ${M("\\overline{x}^2")}.`)], `${M("\\sum x_i^2 = " + F(rd(S2, 2)))}.`) };
  });
  // 067 số trung bình mới khi thêm một giá trị (trắc nghiệm, chỉ biết n và x̄)
  add(7, B13, "Số trung bình mới khi bổ sung số liệu", SGK(B13), r => {
    const n = R(r, 9, 29), mu = R(r, 50, 95) / 10, v = R(r, 2, 10), m1 = (n * mu + v) / (n + 1); if (!ex(m1, 2) || Math.abs(v - mu) < 0.05) return null;
    const a = M(F(m1)), d = D3(a, [rd((mu + v) / 2, 2), rd((n * mu + v) / n, 2), rd(mu + v / (n + 1) + 0.1, 2)].map(t => M(F(t))));
    return { t: "mc", q: `Điểm trung bình môn Toán của ${n} học sinh tổ 1 là ${M(F(mu))}. Có thêm một bạn chuyển đến với điểm ${M(v)}. Điểm trung bình của tổ sau khi thêm bạn đó là`, a, d, gy: `Tổng mới = ${n} × ${T(mu)} + ${v}; cỡ mẫu mới ${n + 1}.`, c: { k: "t067", n, mu, v },
      lg: LG(`Không lấy trung bình của ${T(mu)} và ${v}; phải tính lại tổng.`, [S(`Tổng cũ ${M(n + " \\cdot " + F(mu) + " = " + F(rd(n * mu, 2)))}; tổng mới ${M(F(rd(n * mu + v, 2)))}.`, `Tổng các giá trị ${M("= n\\overline{x}")}.`, `Tính tổng điểm cũ rồi cộng điểm bạn mới.`, [`${M(n + " \\cdot " + F(mu) + " = " + F(rd(n * mu, 2)))}.`, `${M(F(rd(n * mu, 2)) + " + " + v + " = " + F(rd(n * mu + v, 2)))}.`]),
        S(`${M("\\overline{x}' = \\dfrac{" + F(rd(n * mu + v, 2)) + "}{" + (n + 1) + "} = " + F(m1))}.`, `Số trung bình mới = tổng mới : cỡ mẫu mới.`, `Chia cho ${M(n + 1)}.`, [`${M(F(rd(n * mu + v, 2)) + " : " + (n + 1) + " = " + F(m1))}.`], `Lỗi hay gặp: chia cho ${M(n)} hoặc lấy ${M("(" + F(mu) + " + " + v + ") : 2")}.`)], `Chọn ${M(F(m1))}.`) };
  });
  // 068 số trung bình khi bớt một giá trị
  add(7, B13, "Số trung bình khi loại bỏ một số liệu", SGK(B13), r => {
    const n = R(r, 8, 20), mu = R(r, 120, 180), v = R(r, mu - 40, mu + 40), m1 = (n * mu - v) / (n - 1); if (!ex(m1, 1) || !len4(m1) || v === mu) return null;
    return { t: "num", q: `Chiều cao trung bình của ${n} cây giống là ${M(mu)} cm. Người ta loại bỏ một cây cao ${M(v)} cm. Tính chiều cao trung bình (cm) của các cây còn lại.`, a: A(m1), gy: `Tổng còn lại = ${n} × ${mu} − ${v}; chia cho ${n - 1}.`, c: { k: "t068", n, mu, v },
      lg: LG(`Dựa vào tổng các giá trị.`, [S(`Tổng chiều cao còn lại: ${M(n + " \\cdot " + mu + " - " + v + " = " + (n * mu - v))}.`, `Tổng các giá trị ${M("= n\\overline{x}")}.`, `Tính tổng ban đầu rồi trừ chiều cao cây bị loại.`, [`Tổng ban đầu: ${M(n * mu)}.`, `Trừ ${M(v)}: ${M(n * mu - v)}.`]),
        S(`${M("\\overline{x}' = \\dfrac{" + (n * mu - v) + "}{" + (n - 1) + "} = " + F(m1))}.`, `Số trung bình = tổng : cỡ mẫu.`, `Cỡ mẫu còn ${M(n - 1)}.`, [`${M((n * mu - v) + " : " + (n - 1) + " = " + F(m1))}.`], `Kiểm tra lại: bỏ một cây ${v > mu ? "cao hơn" : "thấp hơn"} trung bình thì trung bình mới ${v > mu ? "giảm" : "tăng"} – khớp.`)], `${M(F(m1))} cm.`) };
  });
  // 069 khoảng biến thiên sau khi bỏ giá trị nhỏ nhất (đúng/sai)
  add(7, B14, "Khoảng biến thiên khi bỏ giá trị đầu mút", SRC1, r => {
    const [A1] = P(r, TP), x = rint(r, 7, 14, 32); const s = srt(x); if (s[0] === s[1]) return null; x[x.indexOf(s[0])] = s[0] - R(r, 4, 9); const s2 = srt(x), R2 = s2[6] - s2[1];
    const cl = P(r, [R2, R2, rng0(x) - 1, s2[6] - s2[0] - (s2[2] - s2[1])]), tr = cl === R2; if (cl < 0) return null;
    return { t: "tf", q: `Nhiệt độ cao nhất (°C) trong một tuần ở ${A1}: ${M(LM(x))}. Khẳng định: "Nếu bỏ đi giá trị nhỏ nhất ${M(F(s2[0]))} thì khoảng biến thiên của mẫu chỉ còn ${M(F(cl))}". Đúng hay sai?`, a: tr, gy: `Bỏ giá trị nhỏ nhất, giá trị nhỏ nhất mới là số bé thứ hai.`, c: { k: "t069", x, cl },
      lg: LG(`Khoảng biến thiên rất nhạy với giá trị đầu mút: bỏ ${M(F(s2[0]))} thì ${M("x_{\\min}")} thay đổi.`, [stRange(x), S(`Bỏ ${M(F(s2[0]))}: ${M("R' = " + F(s2[6]) + " - " + F(s2[1]) + " = " + F(R2))}.`, `${M("R = x_{\\max} - x_{\\min}")} tính trên mẫu mới.`, `Mẫu mới còn 6 giá trị; giá trị nhỏ nhất mới là ${M(F(s2[1]))}.`, [`${M("x_{\\max} = " + F(s2[6]))}, ${M("x_{\\min}' = " + F(s2[1]))}.`, `${M("R' = " + F(R2))}.`])], tr ? `Khẳng định ĐÚNG.` : `Khẳng định SAI (khoảng biến thiên mới là ${T(R2)}).`) };
  });
  // 070 sắp xếp ba tổ theo điểm trung bình
  add(7, B13, "So sánh số trung bình của các nhóm", SGK(B13), r => {
    const gs = [1, 2, 3].map(g => ({ g, x: rint(r, R(r, 4, 6), 5, 10) })), mus = gs.map(o => mean(o.x)); if (new Set(mus.map(t => rd(t, 6))).size < 3 || Math.min(...mus.map((t, i) => Math.min(...mus.filter((_, j) => j !== i).map(u => Math.abs(u - t))))) < 0.05) return null;
    const o = gs.map((g, i) => [g.g, mus[i]]).sort((p, q) => p[1] - q[1]);
    return { t: "order", q: `Điểm kiểm tra của ba tổ: Tổ 1: ${M(LM(gs[0].x))}; Tổ 2: ${M(LM(gs[1].x))}; Tổ 3: ${M(LM(gs[2].x))}. Kéo thả để xếp các tổ theo điểm trung bình tăng dần.`, items: o.map(t => "Tổ " + t[0]), gy: `Số học sinh mỗi tổ khác nhau: phải tính trung bình từng tổ, không so tổng.`, c: { k: "t070", g: gs.map(t => t.x), it: o.map(t => t[0]) },
      lg: LG(`Tính số trung bình của từng tổ rồi so sánh.`, gs.map(t => stMean(t.x, "\\overline{x}_" + t.g)), `Thứ tự: ${o.map(t => "Tổ " + t[0]).join(", ")}.`) };
  });
  // 071 số trung bình sau khi tăng lương theo phần trăm và thưởng
  add(7, B13, "Số trung bình sau biến đổi tuyến tính", SGK(B13), r => {
    const mu = R(r, 60, 150) / 10, p = P(r, [5, 10, 20, 15, 8, 12]), b = P(r, [0.5, 1, 1.5, 2]), m1 = mu * (1 + p / 100) + b; if (!ex(m1, 2) || !len4(rd(m1, 2))) return null;
    return { t: "num", q: `Lương tháng trung bình của nhân viên một công ty là ${M(F(mu))} triệu đồng. Công ty tăng lương mỗi người thêm ${M(p + "\\%")} rồi thưởng thêm mỗi người ${M(F(b))} triệu đồng. Lương trung bình mới (triệu đồng) là bao nhiêu?`, a: A(rd(m1, 2)), gy: `Mỗi giá trị y = ${T(1 + p / 100)}x + ${T(b)} thì trung bình cũng biến đổi như vậy.`, c: { k: "t071", mu, p, b },
      lg: LG(`Lương mới ${M("y_i = " + F(1 + p / 100) + "x_i + " + F(b))}.`, [S(`${M("\\overline{y} = " + F(1 + p / 100) + " \\cdot " + F(mu) + " + " + F(b) + " = " + F(rd(m1, 2)))}.`, `Nếu ${M("y_i = ax_i + b")} thì ${M("\\overline{y} = a\\overline{x} + b")} (vì ${M("\\sum y_i = a\\sum x_i + nb")}).`, `Tăng ${p}% nghĩa là nhân với ${M(F(1 + p / 100))}, thưởng thêm là cộng ${M(F(b))}.`,
        [`${M(F(1 + p / 100) + " \\cdot " + F(mu) + " = " + F(rd(mu * (1 + p / 100), 4)))}.`, `Cộng ${M(F(b))}: ${M(F(rd(m1, 2)))}.`], `Lỗi hay gặp: cộng thưởng trước rồi mới tăng ${p}%.`)], `${M(F(rd(m1, 2)))} triệu đồng.`) };
  });
  // 072 so sánh độ ổn định của hai vận động viên
  add(7, B14, "So sánh độ ổn định bằng độ lệch chuẩn", SGK(B14), r => {
    const a = rint(r, 5, 120, 140).map(t => t / 10), b = rint(r, 5, 120, 140).map(t => t / 10), sa = sd(a), sb = sd(b); if ([sa, sb, vr(a), vr(b)].some(t => tie(t, 2)) || Math.abs(sa - sb) < 0.05 || rd(vr(a), 2) === rd(sa, 2) || rd(vr(b), 2) === rd(sb, 2)) return null;
    const A2 = rd(sa, 2), B2 = rd(sb, 2), w = sa < sb ? "A" : "B", l = w === "A" ? "B" : "A", sw = w === "A" ? A2 : B2, sl = w === "A" ? B2 : A2, vw = rd(w === "A" ? vr(a) : vr(b), 2), vl = rd(w === "A" ? vr(b) : vr(a), 2);
    const op = (x, s1, s2, y) => `Vận động viên ${x} ổn định hơn vì ${M("s_" + x + " \\approx " + F(s1) + " < s_" + y + " \\approx " + F(s2))}`;
    return { t: "mc", q: `Thời gian (giây) 5 lần chạy 100 m của hai vận động viên — A: ${M(LM(a))}; B: ${M(LM(b))}. Khẳng định nào đúng?`, a: op(w, sw, sl, l), d: [`Vận động viên ${l} ổn định hơn vì ${M("s_" + l + " \\approx " + F(sl) + " > s_" + w + " \\approx " + F(sw))}`, op(w, vw, vl, l).replace("s_" + w + " \\approx", "s_" + w + " \\approx"), `Hai vận động viên ổn định như nhau vì cùng chạy 5 lần`],
      gy: `Độ lệch chuẩn nhỏ hơn thì thành tích ổn định hơn.`, c: { k: "t072", a, b, w, ok: [sw, sl], bad: [vw, vl] },
      lg: LG(`Tính độ lệch chuẩn của từng vận động viên rồi so sánh.`, [stVar(a, "s_A^2"), stSD(vr(a), 2), stVar(b, "s_B^2"), stSD(vr(b), 2)], `Chọn: vận động viên ${w} ổn định hơn (${M("s_" + w + " \\approx " + F(sw))}).`) };
  });
  // 073 tổng ba tứ phân vị của mẫu nhiều số liệu
  add(7, B13, "Tứ phân vị của mẫu nhiều số liệu", SRC1, r => {
    const n = R(r, 19, 25), x = rint(r, n, 30, 90), [q1, q2, q3] = qs(x), s = q1 + q2 + q3; if (!len4(s)) return null;
    return { t: "num", q: `Điểm đánh giá chất lượng một sản phẩm mới (thang điểm 100) của ${n} khách hàng: ${M(LM(x))}. Tính tổng số trung vị, tứ phân vị thứ nhất và tứ phân vị thứ ba.`, a: A(s), gy: `Sắp xếp ${n} số; ${n % 2 ? "n lẻ: bỏ số giữa khi chia hai nửa" : "n chẵn: chia đôi"}.`, c: { k: "t073", x },
      lg: LG(`Sắp xếp rồi tìm ${M("Q_2")}, ${M("Q_1")}, ${M("Q_3")} theo quy ước SGK.`, [stSort(x), stMed(x, "Q_2"), ...stQ(x, "13"), S(`${M(F(q2) + " + " + F(q1) + " + " + F(q3) + " = " + F(s))}.`, `Cộng ba số vừa tìm.`, `Cộng lần lượt.`, [`Tổng: ${M(F(s))}.`])], `Tổng bằng ${M(F(s))}.`) };
  });
  // 074 độ lệch chuẩn từ biểu đồ cột (trắc nghiệm)
  add(7, B14, "Độ lệch chuẩn từ biểu đồ cột", SGK(BCC), r => {
    const c = P(r, CX), k = R(r, 4, 6), v = consec(r, c, k), m = rint(r, k, 1, 10), x = EXP(v, m), s = sd(x), s1 = Math.sqrt(vr(x) * x.length / (x.length - 1)); if ([s, s1, vr(x)].some(t => tie(t, 2)) || ex(s, 2)) return null;
    const a = M(F(rd(s, 2))), d = D3(a, [rd(vr(x), 2), rd(s1, 2), rd(sd(v), 2)].map(t => M(F(t)))); if (d.length < 3) return null;
    return { t: "mc", q: `Biểu đồ cột biểu diễn ${c.t} của ${x.length} ${c.ai}. Độ lệch chuẩn của mẫu số liệu (làm tròn đến hàng phần trăm) là`, a, d, fig: figB(v, m, c.h1, c.h2), gy: `Lập bảng tần số từ biểu đồ, tính x̄, s² rồi s.`, c: { k: "t074", v, m },
      lg: LG(`Đổi biểu đồ thành bảng tần số rồi áp dụng công thức.`, [stFreqTab(v, m), stMeanT(v, m), stVarT(v, m), stSD(vr(x), 2)], `Chọn ${M("s \\approx " + F(rd(s, 2)))}.`) };
  });
  // 075 diện tích hình chữ nhật với số đo gần đúng
  add(7, B12, "Đoạn chứa diện tích khi cạnh là số gần đúng", SGK(B12), r => {
    const x = R(r, 50, 150) / 10, y = R(r, 30, Math.floor(x * 10) - 5) / 10, d = P(r, [0.1, 0.2]), lo = rd((x - d) * (y - d), 4), hi = rd((x + d) * (y + d), 4), S0 = rd(x * y, 4);
    const I = (a, b) => M("[" + F(a) + ";\\ " + F(b) + "]");
    const ds = [[rd(S0 - d * d, 4), rd(S0 + d * d, 4)], [rd(S0 - d, 4), rd(S0 + d, 4)], [rd((x + d) * (y - d), 4), rd((x - d) * (y + d), 4)]]; if (ds.some(t => t[0] === lo && t[1] === hi) || ds[2][0] >= ds[2][1]) return null;
    return { t: "mc", q: `Một tấm bìa hình chữ nhật có hai cạnh đo được ${M("a = " + F(x) + " \\pm " + F(d))} (cm) và ${M("b = " + F(y) + " \\pm " + F(d))} (cm). Diện tích thật ${M("S")} (cm²) chắc chắn thuộc đoạn nào?`, a: I(lo, hi), d: ds.map(t => I(...t)), gy: `Diện tích nhỏ nhất khi cả hai cạnh nhỏ nhất; lớn nhất khi cả hai cạnh lớn nhất.`, c: { k: "t075", x, y, d },
      lg: LG(`Chặn từng cạnh rồi nhân các bất đẳng thức cùng chiều (các số đều dương).`, [S(`${M(F(rd(x - d, 2)) + " \\le a \\le " + F(rd(x + d, 2)))}, ${M(F(rd(y - d, 2)) + " \\le b \\le " + F(rd(y + d, 2)))}.`, `${M("a = \\overline{a} \\pm d")} nghĩa là ${M("\\overline{a} - d \\le a \\le \\overline{a} + d")}.`, `Viết đoạn chứa mỗi cạnh.`, [`Cạnh ${M("a")}: ${I(rd(x - d, 2), rd(x + d, 2))}.`, `Cạnh ${M("b")}: ${I(rd(y - d, 2), rd(y + d, 2))}.`]),
        S(`${M(F(rd(x - d, 2)) + " \\cdot " + F(rd(y - d, 2)) + " \\le S \\le " + F(rd(x + d, 2)) + " \\cdot " + F(rd(y + d, 2)))}, tức ${I(lo, hi)}.`, `Với các số dương: ${M("0 < a_1 \\le a \\le a_2,\\ 0 < b_1 \\le b \\le b_2")} thì ${M("a_1b_1 \\le ab \\le a_2b_2")}.`, `Nhân hai cận dưới, hai cận trên.`, [`Cận dưới: ${M(F(lo))}.`, `Cận trên: ${M(F(hi))}.`], `Lỗi hay gặp: chỉ cộng trừ ${M("d")} hoặc ${M("d^2")} vào ${M("\\overline{S} = " + F(S0))}.`)], `Chọn ${I(lo, hi)}.`) };
  });
  // 076 độ chính xác khi nhân số gần đúng với số đúng
  add(7, B12, "Độ chính xác của tích số gần đúng với số đúng", SGK(B12), r => {
    const st = R(r, 55, 75) / 100, d = P(r, [0.01, 0.005, 0.02]), N = P(r, [200, 500, 1000, 1500, 2000, 3000]), D2 = rd(N * d, 4);
    return { t: "num", q: `Chiều dài mỗi bước chân của An là ${M(F(st) + " \\pm " + F(d))} (m). An đi đúng ${M(N)} bước từ nhà đến trường. Quãng đường từ nhà đến trường được viết ${M("s = \\overline{s} \\pm d")}. Tìm độ chính xác ${M("d")} (m).`, a: A(D2), gy: `Quãng đường = số bước × chiều dài một bước; sai số cũng nhân lên ${N} lần.`, c: { k: "t076", st, d, N },
      lg: LG(`Mỗi bước có thể lệch tối đa ${T(d)} m, ${N} bước lệch tối đa ${N} lần như thế.`, [S(`${M(N + "(" + F(st) + " - " + F(d) + ") \\le s \\le " + N + "(" + F(st) + " + " + F(d) + ")")}.`, `Nhân hai vế bất đẳng thức với số dương ${M(N)}.`, `Từ ${M(F(rd(st - d, 4)) + " \\le \\ell \\le " + F(rd(st + d, 4)))} suy ra đoạn chứa ${M("s = " + N + "\\ell")}.`, [`${M(N + " \\cdot " + F(rd(st - d, 4)) + " = " + F(rd(N * (st - d), 4)))}.`, `${M(N + " \\cdot " + F(rd(st + d, 4)) + " = " + F(rd(N * (st + d), 4)))}.`]),
        S(`${M("\\overline{s} = " + F(rd(N * st, 4)))}, ${M("d = " + N + " \\cdot " + F(d) + " = " + F(D2))}.`, `Viết đoạn ${M("[\\overline{s} - d;\\ \\overline{s} + d]")}: tâm là ${M("\\overline{s}")}, bán kính là ${M("d")}.`, `Lấy nửa độ dài đoạn.`, [`${M("(" + F(rd(N * (st + d), 4)) + " - " + F(rd(N * (st - d), 4)) + ") : 2 = " + F(D2))}.`], `Lỗi hay gặp: giữ nguyên ${M("d = " + F(d))} như của một bước.`)], `${M("d = " + F(D2))} m.`) };
  });
  // 077 điền số trung bình và phương sai từ bảng
  add(7, B14, "Số trung bình và phương sai từ bảng tần số", NTR, r => {
    const c = P(r, CX), k = R(r, 4, 6), v = consec(r, c, k), m = rint(r, k, 1, 10), x = EXP(v, m), mu = mean(x), s2 = vr(x); if (!ex(mu, 2) || !ex(s2, 2) || !len4(s2) || mu === s2) return null;
    const sl = [M(F(mu)), M(F(s2))], extra = uniq("", [mean(v), rd(sum(x.map(t => t * t)) / x.length, 2), rd(s2 * x.length / (x.length - 1), 2)].map(t => M(F(t)))).filter(t => !sl.includes(t)).slice(0, 2); if (extra.length < 2) return null;
    return { t: "fill", q: `Bảng tần số về ${c.t} của ${x.length} ${c.ai}. Số trung bình là [[1]], phương sai là [[2]].`, slots: sl, extra, fig: figTF(c.h1, v, c.h2, m), gy: `Phương sai chia cho n (không chia n − 1).`, c: { k: "t077", v, m },
      lg: LG(`Tính ${M("\\overline{x}")} rồi ${M("s^2")} theo bảng tần số.`, [stMeanT(v, m), stVarT(v, m)], `${M("\\overline{x} = " + F(mu) + ",\\ s^2 = " + F(s2))}.`) };
  });
  // 078 đếm giá trị nằm trong khoảng một độ lệch chuẩn quanh số trung bình
  add(7, B14, "Số giá trị nằm trong [x̄ − s; x̄ + s]", SGK(B14), r => {
    const n = R(r, 10, 14), x = rint(r, n, 3, 10), mu = mean(x), s = sd(x); if (x.some(t => Math.abs(Math.abs(t - mu) - s) < 1e-3) || !ex(mu, 2)) return null;
    const cnt = x.filter(t => Math.abs(t - mu) < s).length;
    return { t: "num", q: `Điểm kiểm tra của ${n} học sinh: ${M(LM(x))}. Có bao nhiêu học sinh có điểm thuộc đoạn ${M("[\\overline{x} - s;\\ \\overline{x} + s]")} (${M("\\overline{x}")} là số trung bình, ${M("s")} là độ lệch chuẩn)?`, a: A(cnt), gy: `Tính x̄ và s (giữ 2 chữ số thập phân), rồi đếm.`, c: { k: "t078", x },
      lg: LG(`Tìm hai đầu mút ${M("\\overline{x} \\pm s")} rồi đếm các giá trị nằm giữa.`, [stMean(x), stVar(x), stSD(vr(x)), S(`Đoạn ${M("\\approx [" + F(rd(mu - s, 2)) + ";\\ " + F(rd(mu + s, 2)) + "]")} chứa ${cnt} giá trị.`, `Giá trị ${M("x_i")} thuộc đoạn khi ${M("\\overline{x} - s \\le x_i \\le \\overline{x} + s")}.`, `Đếm trên dãy số liệu.`,
        [`Các giá trị thuộc đoạn: ${M(LM(srt(x.filter(t => Math.abs(t - mu) < s))))}.`, `Có ${cnt} giá trị.`])], `Có ${cnt} học sinh.`) };
  });
  // 079 mẫu có hai mốt (đúng/sai)
  add(7, B13, "Nhận biết mẫu có nhiều mốt", SRC1, r => {
    const c = P(r, CX), n = R(r, 10, 13), x = rint(r, n, c.lo, Math.min(c.hi, c.lo + 6)), mo = modes(x); if (mo.length > 2) return null;
    let p, q; if (mo.length === 2 && P(r, [0, 1, 1])) [p, q] = mo; else { const cm = cntMap(x), ks = srt([...cm.keys()]).sort((u, w) => cm.get(w) - cm.get(u)); if (ks.length < 2) return null; [p, q] = srt([ks[0], ks[1]]); }
    const tr = mo.length === 2 && mo[0] === p && mo[1] === q;
    return { t: "tf", q: `${UP(c.t)} của ${n} ${c.ai}: ${M(LM(x))}. Khẳng định: "Mẫu số liệu có đúng hai mốt là ${M(F(p))} và ${M(F(q))}". Đúng hay sai?`, a: tr, gy: `Lập bảng đếm số lần xuất hiện từng giá trị.`, c: { k: "t079", x, p, q },
      lg: LG(`Mốt là mọi giá trị có tần số lớn nhất.`, [S(`Tần số: ${srt([...cntMap(x).keys()]).map(t => M(F(t)) + ": " + cntMap(x).get(t)).join("; ")}.`, `Mốt là giá trị có tần số lớn nhất; có thể có nhiều mốt.`, `Đếm từng giá trị.`, [`Tần số lớn nhất là ${Math.max(...cntMap(x).values())}.`, `Mốt: ${M(mo.map(F).join(";\\ "))}.`])], tr ? `Khẳng định ĐÚNG.` : `Khẳng định SAI (mốt là ${mo.map(T).join("; ")}).`) };
  });
  // 080 tứ phân vị thứ nhất từ bảng tần số (n chẵn)
  add(7, B13, "Tứ phân vị thứ nhất từ bảng tần số", SGK(B13), r => {
    const c = P(r, CX), k = R(r, 5, 6), v = consec(r, c, k), m = rint(r, k, 1, 9), x = EXP(v, m); if (x.length % 2) return null; const [q1, q2] = qs(x), n = x.length;
    const s = srt(x), w = s[Math.floor(n / 4)]; const d = D3(M(F(q1)), [w, q2, v[1], rd(mean(x.slice(0, n / 2)), 1)].map(t => M(F(t))), j => [M(F(q1 + j))]);
    return { t: "mc", q: `Bảng tần số về ${c.t} của ${n} ${c.ai}. Tứ phân vị thứ nhất ${M("Q_1")} là`, a: M(F(q1)), d, fig: figTF(c.h1, v, c.h2, m), gy: `n chẵn: Q1 là trung vị của ${n / 2} số đầu.`, c: { k: "t080", v, m },
      lg: LG(`Dùng tần số cộng dồn để xác định nửa dưới gồm ${n / 2} số đầu.`, [stPosT(v, m), ...stQ(x, "1")], `Chọn ${M("Q_1 = " + F(q1))}.`) };
  });
  /* ======================= CẢNH GIỚI 8 – VẬN DỤNG ======================= */
  // 081 mẫu {a; p; b; q} biết số trung bình và phương sai
  add(8, B14, "Tìm số liệu khi biết số trung bình và phương sai", SRC1, r => {
    const a = R(r, 1, 8), b = R(r, a + 1, 14), p = R(r, 1, 14), q = R(r, 1, 14), x = [a, p, b, q], mu = mean(x), s2 = vr(x); if (!ex(mu, 1) || !ex(s2, 2) || !len4(s2)) return null;
    const S1 = 4 * mu - p - q, S2 = rd(4 * (s2 + mu * mu) - p * p - q * q, 4);
    return { t: "num", q: `Cho mẫu số liệu ${M("\\{a;\\ " + p + ";\\ b;\\ " + q + "\\}")} với ${M("a < b")}. Biết số trung bình ${M("\\overline{x} = " + F(mu))} và phương sai ${M("s^2 = " + F(s2))}. Tính ${M("a + 2b")}.`, a: A(a + 2 * b), gy: `Từ x̄ tìm a + b; từ s² = (Σx²)/n − x̄² tìm a² + b².`, c: { k: "t081", p, q, mu, s2 },
      lg: LG(`Lập hệ cho ${M("a + b")} và ${M("a^2 + b^2")}, rồi giải.`, [
        S(`${M("a + b = 4 \\cdot " + F(mu) + " - " + p + " - " + q + " = " + F(S1))}.`, `${M("\\overline{x} = \\dfrac{a + " + p + " + b + " + q + "}{4}")}.`, `Nhân 4 rồi chuyển vế.`, [`${M("a + " + p + " + b + " + q + " = " + F(4 * mu))}.`, `${M("a + b = " + F(S1))}.`]),
        S(`${M("a^2 + b^2 = 4(" + F(s2) + " + " + F(mu) + "^2) - " + p + "^2 - " + q + "^2 = " + F(S2))}.`, `${M("s^2 = \\dfrac{1}{n}\\sum x_i^2 - \\overline{x}^2")} nên ${M("\\sum x_i^2 = n(s^2 + \\overline{x}^2)")}.`, `Thay ${M("n = 4")}.`, [`${M("\\sum x_i^2 = 4(" + F(s2) + " + " + F(rd(mu * mu, 4)) + ") = " + F(rd(4 * (s2 + mu * mu), 4)))}.`, `Trừ ${M(p * p + " + " + q * q)}: ${M("a^2 + b^2 = " + F(S2))}.`]),
        S(`${M("ab = \\dfrac{(a + b)^2 - (a^2 + b^2)}{2} = " + a * b)} nên ${M("a = " + a + ",\\ b = " + b)}.`, `${M("a, b")} là nghiệm của ${M("t^2 - St + P = 0")} với ${M("S = a + b,\\ P = ab")}.`, `Tính ${M("ab")} rồi giải phương trình bậc hai, chọn ${M("a < b")}.`, [`${M("ab = \\dfrac{" + F(S1 * S1) + " - " + F(S2) + "}{2} = " + a * b)}.`, `${M("t^2 - " + F(S1) + "t + " + a * b + " = 0")} có nghiệm ${M(a)} và ${M(b)}.`, `${M("a + 2b = " + a + " + " + 2 * b + " = " + (a + 2 * b))}.`])], `${M("a + 2b = " + (a + 2 * b))}.`) };
  });
  // 082 bảy số liệu biết số trung bình và phương sai, tìm tích hai số còn lại
  add(8, B14, "Tìm hai số liệu khi biết số trung bình và phương sai", SRC1, r => {
    const kn = rint(r, 5, 1, 16), x = R(r, 1, 16), y = R(r, 1, 16), all = kn.concat([x, y]), mu = mean(all), s2 = vr(all); if (!ex(mu, 0) || !ex(s2, 2) || !len4(x * y) || x === y) return null;
    const S1 = 7 * mu - sum(kn), dev = sum(kn.map(t => (t - mu) ** 2)), S2 = rd(7 * s2 - dev, 4); // (x−m)²+(y−m)²
    return { t: "num", q: `Bảy số liệu có số trung bình là ${M(F(mu))} và phương sai là ${M(F(s2))}. Biết năm trong bảy số liệu đó là ${M(LM(kn))}. Tích của hai số liệu còn lại bằng bao nhiêu?`, a: A(x * y), gy: `Gọi hai số là x, y: lập phương trình cho x + y và (x − x̄)² + (y − x̄)².`, c: { k: "t082", kn, mu, s2 },
      lg: LG(`Gọi hai số còn lại là ${M("x, y")}.`, [S(`${M("x + y = 7 \\cdot " + F(mu) + " - " + sum(kn) + " = " + F(S1))}.`, `Tổng các giá trị ${M("= n\\overline{x}")}.`, `Lấy ${M("7\\overline{x}")} trừ tổng năm số đã biết.`, [`${M("7 \\cdot " + F(mu) + " = " + F(7 * mu))}.`, `Tổng năm số: ${M(sum(kn))}.`]),
        S(`${M("(x - " + F(mu) + ")^2 + (y - " + F(mu) + ")^2 = 7 \\cdot " + F(s2) + " - " + F(rd(dev, 4)) + " = " + F(S2))}.`, `${M("s^2 = \\dfrac{1}{n}\\sum (x_i - \\overline{x})^2")} nên ${M("\\sum (x_i - \\overline{x})^2 = ns^2")}.`, `Tính phần của năm số đã biết rồi trừ.`, [`${M("7s^2 = " + F(rd(7 * s2, 4)))}.`, `Năm số đã biết đóng góp ${M(F(rd(dev, 4)))}.`]),
        S(`Đặt ${M("u = x - " + F(mu) + ",\\ v = y - " + F(mu))}: ${M("u + v = " + F(S1 - 2 * mu) + ",\\ u^2 + v^2 = " + F(S2))}, suy ra ${M("xy = " + x * y)}.`, `${M("uv = \\dfrac{(u + v)^2 - (u^2 + v^2)}{2}")}; ${M("xy = (u + " + F(mu) + ")(v + " + F(mu) + ") = uv + " + F(mu) + "(u + v) + " + F(mu * mu))}.`, `Thay số.`,
          [`${M("uv = \\dfrac{" + F((S1 - 2 * mu) ** 2) + " - " + F(S2) + "}{2} = " + F(rd(((S1 - 2 * mu) ** 2 - S2) / 2, 4)))}.`, `${M("xy = " + x * y)} (hai số là ${M(Math.min(x, y))} và ${M(Math.max(x, y))}).`], `Kiểm tra lại: thêm ${M(x)} và ${M(y)} vào năm số, tính lại được ${M("\\overline{x} = " + F(mu))} và ${M("s^2 = " + F(s2))}.`)], `Tích bằng ${M(x * y)}.`) };
  });
  // 083 tìm x để số trung bình bằng trung vị
  add(8, B13, "Tìm số liệu để số trung bình bằng trung vị", SGK(B13), r => {
    const k = srt(rint(r, 4, 2, 30)), me = k[2], x = 5 * me - sum(k); if (x < k[3] || x === k[3] || x > 60) return null;
    return { t: "num", q: `Mẫu số liệu gồm năm số ${M(LM(k) + ";\\ x")}, trong đó ${M("x")} là số lớn nhất. Tìm ${M("x")} để số trung bình của mẫu bằng trung vị của mẫu.`, a: A(x), gy: `x lớn nhất nên trung vị là số đứng thứ 3 khi sắp xếp.`, c: { k: "t083", k4: k },
      lg: LG(`Xác định trung vị (không phụ thuộc ${M("x")}), rồi giải phương trình ${M("\\overline{x} = M_e")}.`, [S(`Sắp xếp: ${M(LM(k) + ";\\ x")}, ${M("M_e = " + me)}.`, `n = 5 lẻ: trung vị là số thứ 3.`, `Vì ${M("x")} lớn nhất nên đứng cuối.`, [`Số thứ ba là ${M(me)}.`]),
        S(`${M("\\dfrac{" + sum(k) + " + x}{5} = " + me)} nên ${M("x = " + x)}.`, `Số trung bình = tổng : 5.`, `Lập và giải phương trình bậc nhất.`, [`${M(sum(k) + " + x = " + 5 * me)}.`, `${M("x = " + x)}.`], `Kiểm tra lại: ${M(x + " \\ge " + k[3])} nên ${M("x")} đúng là số lớn nhất.`)], `${M("x = " + x)}.`) };
  });
  // 084 phương sai mới khi thêm giá trị bằng số trung bình
  add(8, B14, "Phương sai khi thêm một giá trị bằng số trung bình", SGK(B14), r => {
    const n = R(r, 4, 19), mu = R(r, 5, 30), s2 = R(r, 10, 99) / 10, v1 = n * s2 / (n + 1); if (!ex(v1, 2)) return null;
    const a = M("s'^2 = " + F(v1)), d = D3(a, [s2, rd((n + 1) * s2 / n, 4), rd(s2 / (n + 1), 4)].map(t => M("s'^2 = " + F(t))));
    return { t: "mc", q: `Một mẫu gồm ${n} số liệu có số trung bình ${M(mu)} và phương sai ${M(F(s2))}. Thêm vào mẫu số liệu ${M(mu)}. Phương sai ${M("s'^2")} của mẫu mới là`, a, d, gy: `Số trung bình không đổi; tổng bình phương độ lệch không đổi nhưng chia cho n + 1.`, c: { k: "t084", n, mu, s2 },
      lg: LG(`Thêm đúng số trung bình thì ${M("\\overline{x}")} giữ nguyên, độ lệch của số mới bằng 0.`, [S(`${M("\\overline{x}' = \\dfrac{" + n + " \\cdot " + mu + " + " + mu + "}{" + (n + 1) + "} = " + mu)}.`, `Số trung bình = tổng : cỡ mẫu.`, `Tổng mới ${M("= " + n + " \\cdot " + mu + " + " + mu + " = " + (n + 1) * mu)}.`, [`Chia ${M(n + 1)} được ${M(mu)}.`]),
        S(`${M("s'^2 = \\dfrac{" + n + " \\cdot " + F(s2) + " + 0^2}{" + (n + 1) + "} = " + F(v1))}.`, `${M("\\sum (x_i - \\overline{x})^2 = ns^2")}.`, `Tổng bình phương độ lệch cũ là ${M(n + " \\cdot " + F(s2) + " = " + F(rd(n * s2, 4)))}; số mới góp thêm ${M("0")}.`, [`Chia cho ${M(n + 1)}: ${M(F(v1))}.`], `Lỗi hay gặp: nghĩ phương sai không đổi vì trung bình không đổi.`)], `Chọn ${a}.`) };
  });
  // 085 điểm cuối kì tối thiểu để đạt điểm trung bình môn mong muốn
  add(8, B13, "Điểm cần đạt để có số trung bình mong muốn", SGK(B13), r => {
    const k = P(r, [3, 4]), tx = rint(r, k, 10, 40).map(t => t / 4), gk = R(r, 20, 40) / 4, t0 = P(r, [6.5, 7, 7.5, 8, 8.5]); let ck = null;
    for (let s = 0; s <= 40; s++) if (sum(tx) + 2 * gk + 3 * s / 4 >= t0 * (k + 5) - 1e-9) { ck = s / 4; break; } if (ck === null || ck < 1) return null;
    const need = rd((t0 * (k + 5) - sum(tx) - 2 * gk) / 3, 6);
    return { t: "num", q: `Điểm trung bình môn học kì ${M("= \\dfrac{\\text{TX} + 2\\cdot\\text{GK} + 3\\cdot\\text{CK}}{" + (k + 5) + "}")} (TX là tổng ${k} điểm thường xuyên). Bạn Lan có điểm thường xuyên ${M(LM(tx))}, điểm giữa kì ${M(F(gk))}. Điểm cuối kì (là bội của ${M("0{,}25")}) tối thiểu bao nhiêu để điểm trung bình môn không dưới ${M(F(t0))}?`, a: A(ck), gy: `Lập bất phương trình ẩn CK rồi chọn bội của 0,25 nhỏ nhất thoả mãn.`, c: { k: "t085", tx, gk, t0 },
      lg: LG(`Đây là số trung bình có trọng số (điểm GK tính 2 lần, CK tính 3 lần).`, [S(`${M("\\dfrac{" + F(sum(tx)) + " + 2 \\cdot " + F(gk) + " + 3x}{" + (k + 5) + "} \\ge " + F(t0))}.`, `Điểm trung bình môn = tổng điểm (có hệ số) : tổng hệ số ${M(k + 5)}.`, `Gọi ${M("x")} là điểm cuối kì.`, [`Tổng điểm thường xuyên: ${M(F(sum(tx)))}.`, `${M("2 \\cdot " + F(gk) + " = " + F(2 * gk))}.`]),
        S(`${M("3x \\ge " + F(rd(t0 * (k + 5), 4)) + " - " + F(rd(sum(tx) + 2 * gk, 4)))} nên ${M("x \\ge " + (ex(need, 4) ? F(need) : "\\approx " + F(rd(need, 4))))}; chọn ${M("x = " + F(ck))}.`, `Giải bất phương trình bậc nhất; điểm là bội của ${M("0{,}25")} nên lấy bội nhỏ nhất không nhỏ hơn nghiệm.`, `Nhân hai vế với ${M(k + 5)} rồi chuyển vế.`,
          [`${M(F(rd(sum(tx) + 2 * gk, 4)) + " + 3x \\ge " + F(rd(t0 * (k + 5), 4)))}.`, `${M("x \\ge " + F(rd(need, 4)))}.`, `Bội của 0,25 nhỏ nhất thoả mãn: ${M(F(ck))}.`], `Kiểm tra lại: với ${M(F(ck))} điểm trung bình đạt ${M(F(rd((sum(tx) + 2 * gk + 3 * ck) / (k + 5), 3)))} ${M("\\ge " + F(t0))}${ck >= 0.25 ? "; với " + M(F(ck - 0.25)) + " thì chưa đạt" : ""}.`)], `Tối thiểu ${M(F(ck))} điểm.`) };
  });
  // 086 điền hai số liệu chưa biết khi biết trung vị và số trung bình
  add(8, B13, "Tìm hai số liệu khi biết trung vị và số trung bình", SGK(B13), r => {
    const x = srt(rint(r, 6, 2, 30)); if (!(x[0] < x[1] && x[1] < x[2] && x[2] < x[3])) return null; const me = (x[2] + x[3]) / 2, mu = mean(x); if (!ex(mu, 1)) return null;
    const show = [F(x[0]), "a", "b", F(x[3]), F(x[4]), F(x[5])].join(";\\ "), sl = [M(x[1]), M(x[2])], extra = uniq("", [x[1] + 1, x[2] - 1, x[3], 2 * me - x[3] + 1].map(t => M(t))).filter(t => !sl.includes(t)).slice(0, 2);
    return { t: "fill", q: `Mẫu số liệu đã sắp xếp không giảm ${M(show)} có trung vị ${M(F(me))} và số trung bình ${M(F(mu))}. Khi đó ${M("a =")} [[1]] và ${M("b =")} [[2]].`, slots: sl, extra, gy: `Trung vị = (b + ${T(x[3])}) : 2; số trung bình cho a + b.`, c: { k: "t086", kn: [x[0], x[3], x[4], x[5]], me, mu },
      lg: LG(`n = 6: trung vị là trung bình cộng số thứ 3 (là ${M("b")}) và số thứ 4.`, [S(`${M("\\dfrac{b + " + x[3] + "}{2} = " + F(me))} nên ${M("b = " + x[2])}.`, `${M("n")} chẵn: ${M("M_e = \\dfrac{x_3 + x_4}{2}")}.`, `Giải phương trình bậc nhất ẩn ${M("b")}.`, [`${M("b + " + x[3] + " = " + F(2 * me))}.`, `${M("b = " + x[2])}.`]),
        S(`${M("\\dfrac{" + x[0] + " + a + " + x[2] + " + " + x[3] + " + " + x[4] + " + " + x[5] + "}{6} = " + F(mu))} nên ${M("a = " + x[1])}.`, `Số trung bình = tổng : 6.`, `Tổng ${M("= 6 \\cdot " + F(mu) + " = " + F(6 * mu))}.`, [`${M("a = " + F(6 * mu) + " - " + (sum(x) - x[1]) + " = " + x[1])}.`], `Kiểm tra lại: ${M(x[0] + " \\le " + x[1] + " \\le " + x[2] + " \\le " + x[3])}, dãy vẫn không giảm.`)], `${M("a = " + x[1] + ",\\ b = " + x[2])}.`) };
  });
  // 087 ngưỡng trên của giá trị bất thường từ bảng
  add(8, B14, "Ngưỡng giá trị bất thường từ bảng tần số", SRC2, r => {
    const c = P(r, CX), k = R(r, 5, 6), v = consec(r, c, k), m = rint(r, k, 1, 9), x = EXP(v, m), [q1, , q3] = qs(x), d = q3 - q1; if (d === 0) return null; const up = q3 + 1.5 * d;
    const a = M(F(up)), dd = D3(a, [q3 + d, 1.5 * q3, q3 + 1.5 * (v[k - 1] - v[0]), q1 + 1.5 * d].map(t => M(F(t))));
    return { t: "mc", q: `Bảng tần số về ${c.t} của ${x.length} ${c.ai}. Một giá trị của mẫu là bất thường nếu lớn hơn số ${M("a")} hoặc nhỏ hơn ${M("Q_1 - 1{,}5\\Delta_Q")}. Số ${M("a")} bằng`, a, d: dd, fig: figTF(c.h1, v, c.h2, m), gy: `a = Q3 + 1,5ΔQ.`, c: { k: "t087", v, m },
      lg: LG(`Tìm ${M("Q_1, Q_3")} từ bảng rồi tính ngưỡng trên.`, [stPosT(v, m), ...stQ(x, "13"), stFence(q1, q3)], `Chọn ${M("a = " + F(up))}.`) };
  });
  // 088 một giá trị cụ thể có là giá trị bất thường không (đúng/sai)
  add(8, B14, "Xét một giá trị có bất thường không", SRC2, r => {
    const k = R(r, 5, 6), v0 = R(r, 14, 18), base = Array.from({ length: k }, (_, i) => v0 + i), m = rint(r, k, 1, 3), hi = P(r, [0, 1]), e = hi ? v0 + k - 1 + R(r, 2, 8) : v0 - R(r, 2, 8);
    const vv = base.map((t, i) => [t, m[i]]).concat([[e, 1]]).sort((p, q) => p[0] - q[0]), v = vv.map(t => t[0]), mm = vv.map(t => t[1]), x = EXP(v, mm), [q1, , q3] = qs(x), d = q3 - q1;
    if (Math.abs(e - q3 - 1.5 * d) < 1e-9 || Math.abs(e - q1 + 1.5 * d) < 1e-9) return null; const tr = e > q3 + 1.5 * d || e < q1 - 1.5 * d;
    return { t: "tf", q: `Kết quả dự báo nhiệt độ cao nhất (°C) trong ${x.length} ngày ở một tỉnh cho trong bảng. Khẳng định: "${M(F(e))} °C là giá trị bất thường của mẫu số liệu". Đúng hay sai?`, a: tr, fig: figTF("Nhiệt độ (°C)", v, "Tần số", mm), gy: `So sánh ${T(e)} với ngưỡng ${hi ? "Q3 + 1,5ΔQ" : "Q1 − 1,5ΔQ"}.`, c: { k: "t088", v, m: mm, e },
      lg: LG(`Tính hai ngưỡng theo khoảng tứ phân vị rồi so sánh.`, [stPosT(v, mm), ...stQ(x, "13"), stFence(q1, q3), S(`${M(F(e)) + (hi ? (tr ? " > " : " ≤ ") + M(F(q3 + 1.5 * d)) : (tr ? " < " : " ≥ ") + M(F(q1 - 1.5 * d)))}.`, `Bất thường khi vượt ra ngoài đoạn ${M("[Q_1 - 1{,}5\\Delta_Q;\\ Q_3 + 1{,}5\\Delta_Q]")}.`, `So sánh với ngưỡng ${hi ? "trên" : "dưới"}.`, [tr ? `${M(F(e))} nằm ngoài đoạn nên là giá trị bất thường.` : `${M(F(e))} vẫn nằm trong đoạn nên không bất thường.`])], tr ? `Khẳng định ĐÚNG.` : `Khẳng định SAI.`) };
  });
  // 089 đổi độ C sang độ F
  add(8, B14, "Số trung bình và độ lệch chuẩn khi đổi đơn vị", SGK(B14), r => {
    const m = R(r, 150, 350) / 10, s = R(r, 8, 40) / 10, mF = rd(1.8 * m + 32, 4), sF = rd(1.8 * s, 4); if (!len4(sF) && sF > 99) return null;
    const op = (u, v) => M("\\overline{F} = " + F(u) + ";\\ s_F = " + F(v));
    const ds = [[mF, rd(sF + 32, 4)], [rd(1.8 * m, 4), sF], [mF, rd(3.24 * s, 4)]];
    return { t: "mc", q: `Nhiệt độ (°C) trong 30 ngày của một thành phố có số trung bình ${M(F(m))} và độ lệch chuẩn ${M(F(s))}. Đổi sang độ F theo công thức ${M("F = 1{,}8C + 32")}. Số trung bình ${M("\\overline{F}")} và độ lệch chuẩn ${M("s_F")} của mẫu mới là`, a: op(mF, sF), d: ds.map(t => op(...t)), gy: `Trung bình biến đổi giống từng giá trị; độ lệch chuẩn chỉ nhân với 1,8.`, c: { k: "t089", m, s },
      lg: LG(`Dùng tính chất với ${M("y_i = ax_i + b")}: ${M("\\overline{y} = a\\overline{x} + b")}, ${M("s_y = |a|s_x")}.`, [S(`${M("\\overline{F} = 1{,}8 \\cdot " + F(m) + " + 32 = " + F(mF))}.`, `${M("\\overline{y} = a\\overline{x} + b")}.`, `Thay ${M("a = 1{,}8,\\ b = 32")}.`, [`${M("1{,}8 \\cdot " + F(m) + " = " + F(rd(1.8 * m, 4)))}.`, `Cộng 32: ${M(F(mF))}.`]),
        S(`${M("s_F = 1{,}8 \\cdot " + F(s) + " = " + F(sF))}.`, `${M("s_y = |a| s_x")} – hằng số ${M("b")} không ảnh hưởng độ phân tán.`, `Nhân ${M(F(s))} với ${M("1{,}8")}.`, [`${M("s_F = " + F(sF))}.`], `Lỗi hay gặp: cộng 32 vào độ lệch chuẩn, hoặc nhân với ${M("1{,}8^2 = 3{,}24")} (đó là của phương sai).`)], `Chọn ${op(mF, sF)}.`) };
  });
  // 090 sắp xếp các phép đo theo độ chính xác
  add(8, B12, "Sắp xếp các phép đo theo sai số tương đối", SGK(B12), r => {
    const it = [1, 2, 3, 4].map(i => { const a = R(r, 20, 990) * P(r, [1, 10]), d = P(r, [0.1, 0.2, 0.5, 1, 2, 5]); return { i, a, d, e: d / a }; }), s = it.slice().sort((p, q) => p.e - q.e);
    if (s.some((t, j) => j && t.e < s[j - 1].e * 1.25)) return null; const lab = o => M("a_" + o.i + " = " + F(o.a) + " \\pm " + F(o.d));
    return { t: "order", q: `Bốn kết quả đo: ${it.map(lab).join("; ")}. Kéo thả để sắp xếp các phép đo theo thứ tự độ chính xác giảm dần (sai số tương đối tăng dần).`, items: s.map(lab), gy: `Tính ${M("\\dfrac{d}{\\overline{a}}")} cho từng kết quả.`, c: { k: "t090", o: it.map(o => [o.a, o.d]) },
      lg: LG(`Độ chính xác cao hơn khi sai số tương đối ${M("\\dfrac{d}{|\\overline{a}|}")} nhỏ hơn.`, [S(`${it.map(o => M("\\delta_" + o.i + " \\le " + F(rd(100 * o.e, 4)) + "\\%")).join("; ")}.`, `${M("\\delta_a \\le \\dfrac{d}{|\\overline{a}|}")}.`, `Chia độ chính xác cho số gần đúng của từng kết quả.`, it.map(o => `${M(F(o.d) + " : " + F(o.a) + " \\approx " + F(rd(100 * o.e, 4)) + "\\%")}.`), `Lỗi hay gặp: so sánh ${M("d")} mà không xét độ lớn của đại lượng.`)], `Thứ tự: ${s.map(o => M("a_" + o.i)).join(", ")}.`) };
  });
  // 091 đếm x để trung vị bằng giá trị cho trước
  add(8, B13, "Đếm giá trị nguyên của x theo điều kiện trung vị", SGK(B13), r => {
    const k = srt(rint(r, 6, 1, 20)), mT = P(r, [k[2], k[3], R(r, k[2], k[3])]); let cnt = 0, ok = [];
    for (let x = 1; x <= 20; x++) if (med(k.concat([x])) === mT) { cnt++; ok.push(x); } if (cnt === 0 || cnt === 20) return null;
    return { t: "num", q: `Cho sáu số ${M(LM(k))} và số nguyên ${M("x \\in [1;\\ 20]")}. Có bao nhiêu giá trị của ${M("x")} để mẫu gồm bảy số trên có trung vị bằng ${M(mT)}?`, a: A(cnt), gy: `Mẫu 7 số có trung vị là số thứ 4 sau khi sắp xếp; xét x nằm ở đâu.`, c: { k: "t091", k6: k, mT },
      lg: LG(`Sau khi thêm ${M("x")}, trung vị là số thứ tư của dãy 7 số đã sắp xếp.`, [S(`Nếu ${M("x \\le " + k[2])}: ${M("M_e = " + k[2])}; nếu ${M(k[2] + " \\le x \\le " + k[3])}: ${M("M_e = x")}; nếu ${M("x \\ge " + k[3])}: ${M("M_e = " + k[3])}.`, `Trung vị của 7 số là số ở vị trí thứ 4.`, `So sánh ${M("x")} với số thứ 3 (${M(k[2])}) và thứ 4 (${M(k[3])}) của dãy sáu số.`, [`Ba số nhỏ nhất của dãy cũ: ${M(LM(k.slice(0, 3)))}; ba số lớn nhất: ${M(LM(k.slice(3)))}.`, `Số thứ 4 của dãy mới luôn nằm giữa ${M(k[2])} và ${M(k[3])}.`]),
        S(`Các giá trị thoả mãn: ${M(ok.join("$; $"))} – có ${cnt} giá trị.`, `Đối chiếu điều kiện ${M("M_e = " + mT)} với từng trường hợp.`, `Đếm số nguyên ${M("x")} trong ${M("[1;\\ 20]")}.`, [mT === k[2] && mT === k[3] ? `Mọi ${M("x")} đều cho trung vị ${M(mT)}... chỉ khi hai số giữa bằng nhau.` : mT === k[2] ? `${M("M_e = " + mT)} khi ${M("x \\le " + k[2])}.` : mT === k[3] ? `${M("M_e = " + mT)} khi ${M("x \\ge " + k[3])}.` : `${M("M_e = " + mT)} chỉ khi ${M("x = " + mT)}.`, `Có ${cnt} giá trị.`])], `Có ${cnt} giá trị của ${M("x")}.`) };
  });
  // 092 thêm một người để số trung bình tăng thêm t
  add(8, B13, "Tìm giá trị bổ sung để số trung bình tăng", SGK(B13), r => {
    const n = R(r, 4, 15), mu = R(r, 40, 70), t = P(r, [0.5, 1, 1.5, 2, 2.5]), x = mu + (n + 1) * t; if (!ex(x, 1) || !len4(x)) return null;
    return { t: "num", q: `Một nhóm ${n} người có cân nặng trung bình ${M(mu)} kg. Thêm một người vào nhóm thì cân nặng trung bình của cả nhóm tăng thêm ${M(F(t))} kg. Người đó nặng bao nhiêu kg?`, a: A(x), gy: `Tổng mới = (n + 1) × (trung bình mới).`, c: { k: "t092", n, mu, t },
      lg: LG(`So sánh tổng cân nặng trước và sau khi thêm người.`, [S(`Tổng cũ: ${M(n + " \\cdot " + mu + " = " + n * mu)}; tổng mới: ${M((n + 1) + " \\cdot " + F(mu + t) + " = " + F(rd((n + 1) * (mu + t), 4)))}.`, `Tổng các giá trị ${M("= n\\overline{x}")}.`, `Trung bình mới là ${M(mu + " + " + F(t) + " = " + F(mu + t))}.`, [`${M(n * mu)} và ${M(F(rd((n + 1) * (mu + t), 4)))}.`]),
        S(`${M("x = " + F(rd((n + 1) * (mu + t), 4)) + " - " + n * mu + " = " + F(x))}.`, `Người mới nặng đúng bằng phần tổng tăng thêm.`, `Lấy hiệu hai tổng.`, [`${M("x = " + F(x))} kg.`], `Mẹo nhớ: ${M("x = \\overline{x} + (n + 1)t = " + mu + " + " + (n + 1) + " \\cdot " + F(t))}.`)], `${M(F(x))} kg.`) };
  });
  // 093 khẳng định đúng về các số đặc trưng
  add(8, BCC, "Chọn khẳng định đúng về các số đặc trưng", SGK(BCC), r => {
    const c = P(r, CX), n = R(r, 8, 10), x = rint(r, n, c.lo, c.hi), mo = modes(x); if (mo.length !== 1) return null; const mu = mean(x), me = med(x), Rr = rng0(x); if (!ex(mu, 2)) return null;
    const cl = [["mean", mu], ["med", me], ["mo", mo[0]], ["R", Rr]], ti = R(r, 0, 3), wr = { mean: [me, rd(mu + 0.5, 2)], med: [mu === me + 0.5 ? me + 1 : me + 0.5, x[Math.floor(n / 2)]], mo: [Math.max(...cntMap(x).values()), mo[0] + 1], R: [Rr + 1, Math.max(...x)] };
    const lab = { mean: "\\overline{x}", med: "M_e", mo: "M_o", R: "R" }, fv = { mean: mean, med: med, mo: a => modes(a)[0], R: rng0 };
    const opts = cl.map(([k2, v], i) => { let val = v; if (i !== ti) { val = wr[k2].find(w => Math.abs(w - fv[k2](x)) > 1e-9); if (val === undefined) return null; } return [k2, val]; }); if (opts.some(o => !o)) return null;
    const txt = o => M(lab[o[0]] + " = " + F(o[1])), a = txt(opts[ti]), d = opts.filter((_, i) => i !== ti).map(txt); if (new Set([a, ...d]).size < 4) return null;
    return { t: "mc", q: `Cho mẫu số liệu về ${c.t}: ${M(LM(x))}. Gọi ${M("\\overline{x}, M_e, M_o, R")} lần lượt là số trung bình, trung vị, mốt và khoảng biến thiên. Khẳng định nào đúng?`, a, d, gy: `Tính cả bốn số đặc trưng rồi đối chiếu.`, c: { k: "t093", x, cl: [opts[ti], ...opts.filter((_, i) => i !== ti)] },
      lg: LG(`Tính lần lượt bốn số đặc trưng.`, [stMean(x), stSort(x), stMed(x), S(`${M("M_o = " + F(mo[0]) + ",\\ R = " + F(Rr))}.`, `Mốt: giá trị có tần số lớn nhất; ${M("R = x_{\\max} - x_{\\min}")}.`, `Đọc trên dãy đã sắp xếp.`, [`${M(F(mo[0]))} xuất hiện nhiều nhất.`, `${M("R = " + F(Math.max(...x)) + " - " + F(Math.min(...x)) + " = " + F(Rr))}.`])], `Chọn ${a}.`) };
  });
  // 094 số quy tròn của chu vi theo độ chính xác
  add(8, B12, "Quy tròn chu vi theo độ chính xác", SRC1, r => {
    const a = R(r, 100, 450), b = R(r, 100, 450), d1 = P(r, [0.5, 1, 1.5, 2, 3]), d2 = P(r, [0.5, 1, 1.5, 2, 3]), Pb = 2 * (a + b), dd = 2 * (d1 + d2); let h = 3; while (!(dd < DV[h])) h--; const y = rd(Pb, h); if (y === Pb || !len4(y)) return null;
    return { t: "num", q: `Một mảnh vườn hình chữ nhật có chiều dài ${M(a + " \\pm " + F(d1))} (m) và chiều rộng ${M(b + " \\pm " + F(d2))} (m). Viết số quy tròn của chu vi mảnh vườn (theo độ chính xác của chu vi).`, a: A(y), gy: `Tìm P̄ và độ chính xác d của chu vi rồi quy tròn theo d.`, c: { k: "t094", a, b, d1, d2 },
      lg: LG(`Tính ${M("\\overline{P}")}, độ chính xác của chu vi, rồi quy tròn theo quy tắc SGK.`, [S(`${M("\\overline{P} = 2(" + a + " + " + b + ") = " + Pb)}, ${M("d = 2(" + F(d1) + " + " + F(d2) + ") = " + F(dd))}.`, `Chu vi ${M("P = 2(a + b)")}; độ chính xác của tổng bằng tổng các độ chính xác.`, `Chặn chu vi giữa ${M(Pb - dd)} và ${M(Pb + dd)}.`, [`${M("P = " + Pb + " \\pm " + F(dd))}.`]),
        S(`${M("d = " + F(dd) + " < " + F(DV[h]))} nên quy tròn đến ${HANG[h]}: ${M(Pb + " \\approx " + F(y))}.`, `Quy tròn đến hàng thấp nhất mà ${M("d")} nhỏ hơn 1 đơn vị của hàng đó.`, `So sánh ${M("d")} với ${M("1;\\ 10;\\ 100")}.`, [`${M(F(dd) + " \\ge " + F(DV[h + 1]))} nên không giữ được ${HANG[h + 1]}.`, `Quy tròn ${M(Pb)} đến ${HANG[h]}: ${M(F(y))}.`])], `Số quy tròn của chu vi là ${M(F(y))} m.`) };
  });
  // 095 phương sai sau biến đổi tuyến tính
  add(8, B14, "Phương sai của mẫu sau biến đổi tuyến tính", SGK(B14), r => {
    const s2 = R(r, 5, 60) / 10, a = P(r, [2, 3, -2, -3, 0.5, 4]), b = P(r, [-7, -4, -1, 3, 5, 9]), v = rd(a * a * s2, 4); if (!len4(v)) return null;
    return { t: "num", q: `Mẫu số liệu ${M("x_1, \\dots, x_n")} có phương sai ${M(F(s2))}. Tính phương sai của mẫu ${M("y_i = " + F(a) + "x_i " + (b < 0 ? "- " + (-b) : "+ " + b))}, ${M("i = 1, \\dots, n")}.`, a: A(v), gy: `Phương sai nhân với a²; hằng số cộng thêm không ảnh hưởng.`, c: { k: "t095", s2, a, b },
      lg: LG(`${M("y_i - \\overline{y} = a(x_i - \\overline{x})")} nên ${M("s_y^2 = a^2s_x^2")}.`, [S(`${M("s_y^2 = (" + F(a) + ")^2 \\cdot " + F(s2) + " = " + F(v))}.`, `Nếu ${M("y_i = ax_i + b")} thì ${M("s_y^2 = a^2 s_x^2")}.`, `Bình phương hệ số ${M("a = " + F(a))} rồi nhân với ${M(F(s2))}.`, [`${M("a^2 = " + F(a * a))}.`, `${M(F(a * a) + " \\cdot " + F(s2) + " = " + F(v))}.`], `Lỗi hay gặp: nhân với ${M("a")} (không bình phương) hoặc cộng thêm ${M(b)}.`)], `${M("s_y^2 = " + F(v))}.`) };
  });
  // 096 điền hai ngưỡng giá trị bất thường
  add(8, B14, "Hai ngưỡng xác định giá trị bất thường", SRC1, r => {
    const c = P(r, CL), n = P(r, [10, 11, 12]), x = rint(r, n, c.lo, c.hi), [q1, , q3] = qs(x), d = q3 - q1; if (d === 0 || nonDec(x)) return null; const lo = q1 - 1.5 * d, up = q3 + 1.5 * d;
    const sl = [M(F(lo)), M(F(up))], extra = uniq("", [q1 - d, q3 + d, 1.5 * q3].map(t => M(F(t)))).filter(t => !sl.includes(t)).slice(0, 2);
    return { t: "fill", q: `${intro(c, n)} ${M(LM(x))}. Giá trị bất thường là giá trị nhỏ hơn [[1]] hoặc lớn hơn [[2]].`, slots: sl, extra, gy: `Hai ngưỡng: Q1 − 1,5ΔQ và Q3 + 1,5ΔQ.`, c: { k: "t096", x },
      lg: LG(`Sắp xếp, tìm ${M("Q_1, Q_3")}, rồi hai ngưỡng.`, [stSort(x), ...stQ(x, "13"), stFence(q1, q3)], `Hai ngưỡng ${M(F(lo))} và ${M(F(up))}.`) };
  });
  // 097 trung vị của mẫu gộp hai nhóm (bảng ba hàng)
  add(8, B13, "Trung vị của mẫu gộp từ hai bảng", SGK(B13), r => {
    const v = consec(r, CX[0], 6), a = rint(r, 6, 0, 6), b = rint(r, 6, 0, 6), m = a.map((t, i) => t + b[i]); if (sum(a) < 5 || sum(b) < 5) return null; const x = EXP(v, m), me = med(x);
    return { t: "num", q: `Điểm kiểm tra môn Toán của ${x.length} học sinh lớp 10${P(r, ["A1", "A2", "A3", "A4", "A5", "A6", "B", "C", "D", "E"])} (nam và nữ) cho ở bảng. Tìm trung vị điểm của cả lớp.`, a: A(me), fig: figT([["Điểm", ...v.map(T)], ["Số bạn nam", ...a.map(T)], ["Số bạn nữ", ...b.map(T)]]), gy: `Cộng tần số nam và nữ ở từng cột rồi tìm trung vị.`, c: { k: "t097", v, a, b },
      lg: LG(`Gộp hai nhóm: tần số của mỗi điểm = số nam + số nữ.`, [S(`Tần số cả lớp: ${M(m.join(";\\ "))} (cỡ mẫu ${M(x.length)}).`, `Mẫu gộp có tần số bằng tổng tần số của hai nhóm tại từng giá trị.`, `Cộng theo cột.`, v.map((t, i) => `Điểm ${M(t)}: ${M(a[i] + " + " + b[i] + " = " + m[i])}.`)), stPosT(v, m), stMed(x)], `${M("M_e = " + F(me))}.`) };
  });
  // 098 tần số nhỏ nhất để trung vị đạt ngưỡng
  add(8, B13, "Tìm tần số nhỏ nhất theo điều kiện trung vị", SGK(B13), r => {
    const c = P(r, CX), v = consec(r, c, 5), m = rint(r, 4, 2, 8), j = R(r, 2, 4); let f = null;
    for (let t = 1; t <= 99; t++) if (med(EXP(v, m.concat([t]))) >= v[j] - 1e-9) { f = t; break; } if (f === null || f === 1 || med(EXP(v, m.concat([1]))) >= v[j]) return null;
    return { t: "num", q: `Bảng tần số về ${c.t}, trong đó tần số ${M("f")} của giá trị ${M(F(v[4]))} chưa biết. Tìm số nguyên dương ${M("f")} nhỏ nhất để trung vị của mẫu không nhỏ hơn ${M(F(v[j]))}.`, a: A(f), fig: figT([[c.h1, ...v.map(T)], [c.h2, ...m.map(T), "f"]]), gy: `Trung vị ≥ ${T(v[j])} khi số giá trị nhỏ hơn ${T(v[j])} chiếm chưa tới một nửa.`, c: { k: "t098", v, m, j },
      lg: LG(`Gọi ${M("n = " + sum(m) + " + f")}. Đếm số giá trị nhỏ hơn ${M(F(v[j]))}: ${M(sum(m.slice(0, j)))} giá trị.`, [S(`Cần số giá trị nhỏ hơn ${M(F(v[j]))} không vượt quá nửa mẫu.`, `Trung vị là số ở giữa dãy đã sắp xếp; ${M("M_e \\ge a")} khi các số ở vị trí giữa đều ${M("\\ge a")}.`, `${M("n")} lẻ: cần ${M(sum(m.slice(0, j)) + " < \\dfrac{n + 1}{2}")}; ${M("n")} chẵn: cần ${M(sum(m.slice(0, j)) + " < \\dfrac{n}{2}")}.`, [`Số giá trị nhỏ hơn ${M(F(v[j]))}: ${M(m.slice(0, j).join(" + ") + " = " + sum(m.slice(0, j)))}.`]),
        S(`Thử ${M("f = " + (f - 1))}: ${M("M_e = " + F(med(EXP(v, m.concat([f - 1])))) + " < " + F(v[j]))}; ${M("f = " + f)}: ${M("M_e = " + F(med(EXP(v, m.concat([f])))))}.`, `Tăng dần ${M("f")} và tính trung vị.`, `Với ${M("f = " + f)}, cỡ mẫu ${M(sum(m) + f)}.`, [posMed(sum(m) + f) + ".", `Trung vị ${M(F(med(EXP(v, m.concat([f])))) + " \\ge " + F(v[j]))}.`], `Kiểm tra lại: ${M("f")} càng lớn thì trung vị càng dịch về phía ${M(F(v[4]))}.`)], `${M("f = " + f)}.`) };
  });
  // 099 số trung bình khi một số bạn được cộng điểm
  add(8, B13, "Số trung bình khi điều chỉnh một số giá trị", SGK(B13), r => {
    const n = R(r, 20, 45), mu = R(r, 50, 85) / 10, k = R(r, 2, 9), d = P(r, [0.25, 0.5, 0.75, 1, 1.5]), m1 = mu + k * d / n; if (!ex(m1, 2) || !len4(m1)) return null;
    return { t: "num", q: `Lớp có ${n} học sinh, điểm trung bình bài kiểm tra là ${M(F(mu))}. Sau phúc khảo, ${k} bạn mỗi bạn được cộng thêm ${M(F(d))} điểm. Điểm trung bình mới của lớp là bao nhiêu?`, a: A(m1), gy: `Tổng điểm tăng thêm ${k} × ${T(d)}.`, c: { k: "t099", n, mu, kk: k, d },
      lg: LG(`Cỡ mẫu không đổi, chỉ tổng thay đổi.`, [S(`Tổng tăng thêm ${M(k + " \\cdot " + F(d) + " = " + F(k * d))}.`, `Tổng các giá trị ${M("= n\\overline{x}")}.`, `Mỗi bạn tăng ${M(F(d))}, có ${k} bạn.`, [`Tổng cũ: ${M(n + " \\cdot " + F(mu) + " = " + F(rd(n * mu, 4)))}.`, `Tổng mới: ${M(F(rd(n * mu + k * d, 4)))}.`]),
        S(`${M("\\overline{x}' = \\dfrac{" + F(rd(n * mu + k * d, 4)) + "}{" + n + "} = " + F(m1))}.`, `Số trung bình = tổng : cỡ mẫu.`, `Chia cho ${M(n)}.`, [`${M(F(m1))}.`], `Mẹo nhớ: ${M("\\overline{x}' = \\overline{x} + \\dfrac{k \\cdot d}{n}")}.`)], `${M(F(m1))}.`) };
  });
  // 100 so sánh mức độ đồng đều qua độ lệch chuẩn (đúng/sai)
  add(8, B14, "Đánh giá mức độ đồng đều qua độ lệch chuẩn", SRC1, r => {
    const a = rint(r, 6, 75, 99).map(t => t / 10), b = rint(r, 6, 75, 99).map(t => t / 10), sa = sd(a), sb = sd(b); if (tie(sa, 2) || Math.abs(sa - sb) < 0.02) return null;
    const [N1, N2] = P(r, [["An", "Bình"], ["Hà", "Linh"], ["Minh", "Quân"], ["Nga", "Mai"]]), s1 = P(r, [rd(sa, 2), rd(sa, 2), rd(vr(a), 2)]), tr = s1 === rd(sa, 2) && sa < sb; if (rd(vr(a), 2) === rd(sa, 2)) return null;
    return { t: "tf", q: `Điểm 6 môn của ${N1} và ${N2} cho ở bảng. Khẳng định: "Độ lệch chuẩn điểm của ${N1} xấp xỉ ${M(F(s1))} (làm tròn đến hàng phần trăm) và ${N1} học đồng đều hơn ${N2}". Đúng hay sai?`, a: tr, fig: figT([["Môn", ...MON.slice(0, 6)], [N1, ...a.map(T1)], [N2, ...b.map(T1)]]), gy: `Tính độ lệch chuẩn từng bạn; độ lệch chuẩn nhỏ hơn thì đồng đều hơn.`, c: { k: "t100", a, b, s1 },
      lg: LG(`Khẳng định gồm hai ý, phải đúng cả hai mới là khẳng định đúng.`, [stVar(a, "s_1^2"), stSD(vr(a), 2), stVar(b, "s_2^2"), stSD(vr(b), 2)], `${N1}: ${M("s \\approx " + F(rd(sa, 2)))}, ${N2}: ${M("s \\approx " + F(rd(sb, 2)))}. Khẳng định ${tr ? "ĐÚNG" : "SAI"}.`) };
  });
  /* ======================= CẢNH GIỚI 9 – VẬN DỤNG ======================= */
  // 101 hiệu độ lệch chuẩn điểm của hai bạn
  add(9, B14, "Hiệu độ lệch chuẩn của hai mẫu", SRC1, r => {
    const k = R(r, 6, 9), a = rint(r, k, 75, 99).map(t => t / 10), b = rint(r, k, 75, 99).map(t => t / 10), dlt = sd(b) - sd(a); if (dlt <= 0.005 || tie(dlt, 2)) return null;
    const [N1, N2] = P(r, [["An", "Bình"], ["Hà", "Linh"], ["Minh", "Quân"], ["Nga", "Mai"], ["Lan", "Huệ"]]);
    return { t: "num", q: `Điểm trung bình ${k} môn học của hai bạn ${N1} và ${N2} cho ở bảng. Gọi ${M("s_1, s_2")} lần lượt là độ lệch chuẩn điểm của ${N1} và ${N2}. Tính ${M("s_2 - s_1")} (làm tròn đến hàng phần trăm).`, a: A(rd(dlt, 2)), fig: figT([["Môn", ...MON.slice(0, k)], [N1, ...a.map(T1)], [N2, ...b.map(T1)]]), gy: `Tính chính xác từng độ lệch chuẩn (giữ nhiều chữ số), trừ rồi mới làm tròn.`, c: { k: "t101", a, b },
      lg: LG(`Tính ${M("s_1, s_2")} riêng rồi lấy hiệu, chỉ làm tròn ở bước cuối.`, [stVar(a, "s_1^2"), stSD(vr(a)), stVar(b, "s_2^2"), stSD(vr(b)), S(`${M("s_2 - s_1 \\approx " + F(rd(sd(b), 4)) + " - " + F(rd(sd(a), 4)) + " \\approx " + F(rd(dlt, 2)))}.`, `Lấy hiệu hai độ lệch chuẩn.`, `Giữ 4 chữ số thập phân rồi mới làm tròn.`, [`Hiệu ${M("\\approx " + F(rd(dlt, 4)))}.`], `Lỗi hay gặp: làm tròn ${M("s_1, s_2")} trước rồi mới trừ có thể lệch 0,01.`)], `${M("s_2 - s_1 \\approx " + F(rd(dlt, 2)))}.`) };
  });
  // 102 phương sai của mẫu gộp hai nhóm
  add(9, B14, "Phương sai của mẫu gộp hai nhóm", SGK(B14), r => {
    const n1 = R(r, 10, 30), n2 = R(r, 10, 30), m1 = R(r, 50, 90) / 10, m2 = R(r, 50, 90) / 10, v1 = R(r, 5, 40) / 10, v2 = R(r, 5, 40) / 10, n = n1 + n2;
    const mu = (n1 * m1 + n2 * m2) / n, V = (n1 * (v1 + m1 * m1) + n2 * (v2 + m2 * m2)) / n - mu * mu, Vw = (n1 * v1 + n2 * v2) / n; if (tie(V, 1) || tie(Vw, 1) || Math.abs(m1 - m2) < 0.6 || rd(V, 1) === rd(Vw, 1)) return null;
    const a = M(F(rd(V, 1))), d = D3(a, [rd(Vw, 1), rd((v1 + v2) / 2, 1), rd(V + 0.3, 1)].map(t => M(F(t))));
    return { t: "mc", q: `Lớp 10A có ${n1} học sinh, điểm trung bình ${M(F(m1))}, phương sai ${M(F(v1))}; lớp 10B có ${n2} học sinh, điểm trung bình ${M(F(m2))}, phương sai ${M(F(v2))}. Phương sai điểm của cả hai lớp (làm tròn đến hàng phần mười) là`, a, d, gy: `Tìm tổng điểm và tổng bình phương điểm của mỗi lớp: Σx² = n(s² + x̄²).`, c: { k: "t102", n1, n2, m1, m2, v1, v2 },
      lg: LG(`Gộp theo tổng và tổng bình phương, không lấy trung bình hai phương sai.`, [S(`${M("\\sum x^2_{(A)} = " + n1 + "(" + F(v1) + " + " + F(m1) + "^2) = " + F(rd(n1 * (v1 + m1 * m1), 4)))}, ${M("\\sum x^2_{(B)} = " + F(rd(n2 * (v2 + m2 * m2), 4)))}.`, `${M("s^2 = \\dfrac{1}{n}\\sum x_i^2 - \\overline{x}^2")} nên ${M("\\sum x_i^2 = n(s^2 + \\overline{x}^2)")}.`, `Áp dụng cho từng lớp.`, [`Lớp 10A: ${M(F(rd(n1 * (v1 + m1 * m1), 4)))}.`, `Lớp 10B: ${M(F(rd(n2 * (v2 + m2 * m2), 4)))}.`]),
        S(`${M("\\overline{x} = \\dfrac{" + n1 + " \\cdot " + F(m1) + " + " + n2 + " \\cdot " + F(m2) + "}{" + n + "} " + (ex(mu, 4) ? "= " + F(mu) : "\\approx " + F(rd(mu, 4))))}.`, `Số trung bình mẫu gộp = tổng chung : cỡ mẫu chung.`, `Tổng điểm hai lớp chia cho ${M(n)}.`, [`Tổng điểm: ${M(F(rd(n1 * m1 + n2 * m2, 4)))}.`]),
        S(`${M("s^2 = \\dfrac{" + F(rd(n1 * (v1 + m1 * m1) + n2 * (v2 + m2 * m2), 4)) + "}{" + n + "} - \\overline{x}^2 \\approx " + F(rd(V, 1)))}.`, `Áp dụng công thức phương sai cho mẫu gộp.`, `Giữ nhiều chữ số rồi làm tròn ở cuối.`, [`${M("s^2 \\approx " + F(rd(V, 4)))}.`], `Lỗi hay gặp: lấy ${M("\\dfrac{n_1s_1^2 + n_2s_2^2}{n} \\approx " + F(rd(Vw, 2)))} – bỏ quên phần chênh lệch giữa hai số trung bình.`)], `Chọn ${a}.`) };
  });
  // 103 số trung bình sau khi loại bỏ giá trị bất thường
  add(9, B14, "Số trung bình sau khi loại giá trị bất thường", SGK(B14), r => {
    const c = P(r, CL), n = R(r, 10, 12); let x = rint(r, n - 1, c.lo, Math.floor((c.lo + c.hi) / 2)); const [q1, , q3] = qs(x), d = q3 - q1; if (d < 2) return null;
    x.push(Math.round(q3 + 1.5 * d + R(r, 4, 20))); x = srt(x); const o = outl(x); if (o.length !== 1) return null; const y = x.filter(t => t !== o[0]), m1 = mean(y); if (!ex(m1, 2) || !ex(mean(x), 2)) return null;
    const a = M(F(m1)), dd = D3(a, [mean(x), rd(sum(y) / n, 2), med(y)].map(t => M(F(t))));
    return { t: "mc", q: `${UP(c.t)}${DVt(c)} của ${n} ${c.ai}, sắp xếp không giảm: ${M(LM(x))}. Sau khi loại bỏ các giá trị bất thường, số trung bình của mẫu còn lại là`, a, d: dd, gy: `Tìm giá trị bất thường bằng ngưỡng Q3 + 1,5ΔQ rồi tính lại trung bình.`, c: { k: "t103", x },
      lg: LG(`Hai bước: xác định giá trị bất thường, rồi tính số trung bình của phần còn lại.`, [...stQ(x, "13"), stFence(q1 === qs(x)[0] ? qs(x)[0] : qs(x)[0], qs(x)[2]), stMean(y, "\\overline{x}'")], `Chọn ${a}.`) };
  });
  // 104 số nguyên nhỏ nhất được coi là bất thường so với mẫu
  add(9, B14, "Giá trị nhỏ nhất được coi là bất thường", SRC1, r => {
    const c = P(r, CL), n = R(r, 9, 14), x = rint(r, n, c.lo, c.hi), [q1, , q3] = qs(x), up = q3 + 1.5 * (q3 - q1), v = Math.floor(up + 1e-9) + 1; if (!len4(v) || q3 === q1) return null;
    return { t: "num", q: `${intro(c, n)} ${M(LM(x))}. Một giá trị mới được coi là bất thường so với mẫu này nếu nó lớn hơn ${M("Q_3 + 1{,}5\\Delta_Q")} của mẫu đã cho. Tìm số nguyên nhỏ nhất thoả mãn điều đó.`, a: A(v), gy: `Tính Q1, Q3 của mẫu đã cho; số nguyên nhỏ nhất lớn hơn ngưỡng trên.`, c: { k: "t104", x },
      lg: LG(`Sắp xếp, tìm tứ phân vị, tính ngưỡng trên rồi chọn số nguyên ngay sau nó.`, [stSort(x), ...stQ(x, "13"), stFence(q1, q3), S(`Số nguyên nhỏ nhất lớn hơn ${M(F(up))} là ${M(v)}.`, `"Lớn hơn" là bất đẳng thức chặt.`, `Lấy phần nguyên của ngưỡng rồi cộng 1.`, [Number.isInteger(up) ? `Ngưỡng ${M(F(up))} là số nguyên nên phải lấy ${M(v)}.` : `${M(Math.floor(up) + " < " + F(up) + " < " + v)}.`])], `${M(v)}.`) };
  });
  // 105 điền hai số liệu chưa biết khi biết Q1 và Q3
  add(9, B13, "Tìm số liệu khi biết các tứ phân vị", SGK(B13), r => {
    const x = srt(rint(r, 8, 5, 60)); if (!(x[0] < x[1] && x[1] < x[2] && x[5] < x[6] && x[6] < x[7])) return null; const [q1, , q3] = qs(x);
    const show = [F(x[0]), "a", F(x[2]), F(x[3]), F(x[4]), F(x[5]), "b", F(x[7])].join(";\\ "), sl = [M(x[1]), M(x[6])], extra = uniq("", [x[1] + 1, x[6] - 1, 2 * q1 - x[0], 2 * q3 - x[7]].map(t => M(F(t)))).filter(t => !sl.includes(t)).slice(0, 2);
    if (extra.length < 2) return null;
    return { t: "fill", q: `Mẫu số liệu đã sắp xếp không giảm ${M(show)} có ${M("Q_1 = " + F(q1))} và ${M("Q_3 = " + F(q3))}. Khi đó ${M("a =")} [[1]] và ${M("b =")} [[2]].`, slots: sl, extra, gy: `n = 8: Q1 là trung bình số thứ 2 và 3; Q3 là trung bình số thứ 6 và 7.`, c: { k: "t105", kn: [x[0], x[2], x[3], x[4], x[5], x[7]], q1, q3 },
      lg: LG(`Với ${M("n = 8")}: nửa dưới là 4 số đầu, nửa trên là 4 số cuối.`, [S(`${M("Q_1 = \\dfrac{a + " + x[2] + "}{2} = " + F(q1))} nên ${M("a = " + x[1])}.`, `${M("Q_1")} là trung vị của nửa dưới ${M("x_1;\\ a;\\ x_3;\\ x_4")} – trung bình cộng số thứ 2 và thứ 3.`, `Lập phương trình bậc nhất ẩn ${M("a")}.`, [`${M("a + " + x[2] + " = " + F(2 * q1))}.`, `${M("a = " + x[1])}.`]),
        S(`${M("Q_3 = \\dfrac{" + x[5] + " + b}{2} = " + F(q3))} nên ${M("b = " + x[6])}.`, `${M("Q_3")} là trung vị của nửa trên ${M("x_5;\\ x_6;\\ b;\\ x_8")}.`, `Lập phương trình bậc nhất ẩn ${M("b")}.`, [`${M(x[5] + " + b = " + F(2 * q3))}.`, `${M("b = " + x[6])}.`], `Kiểm tra lại: ${M(x[0] + " \\le " + x[1] + " \\le " + x[2])} và ${M(x[5] + " \\le " + x[6] + " \\le " + x[7])}.`)], `${M("a = " + x[1] + ",\\ b = " + x[6])}.`) };
  });
  // 106 sắp xếp các mẫu theo khoảng tứ phân vị
  add(9, B14, "So sánh khoảng tứ phân vị của nhiều mẫu", SGK(B14), r => {
    const gs = ["A", "B", "C", "D"].map(g => ({ g, x: srt(rint(r, 7, 10, 40)) })), ds = gs.map(o => qs(o.x)[2] - qs(o.x)[0]); if (new Set(ds).size < 4) return null; const o = gs.map((g, i) => [g.g, ds[i]]).sort((p, q) => p[1] - q[1]);
    return { t: "order", q: `Bốn mẫu số liệu đã sắp xếp: A: ${M(LM(gs[0].x))}; B: ${M(LM(gs[1].x))}; C: ${M(LM(gs[2].x))}; D: ${M(LM(gs[3].x))}. Kéo thả để xếp các mẫu theo khoảng tứ phân vị tăng dần.`, items: o.map(t => "Mẫu " + t[0]), gy: `n = 7: Q1 là số thứ 2, Q3 là số thứ 6.`, c: { k: "t106", g: gs.map(t => t.x) },
      lg: LG(`Với ${M("n = 7")} (lẻ): bỏ số thứ 4, nửa dưới là 3 số đầu (${M("Q_1")} = số thứ 2), nửa trên là 3 số cuối (${M("Q_3")} = số thứ 6).`, [S(`${gs.map((t, i) => "Mẫu " + t.g + ": " + M("\\Delta_Q = " + F(qs(t.x)[2]) + " - " + F(qs(t.x)[0]) + " = " + F(ds[i]))).join("; ")}.`, `${M("\\Delta_Q = Q_3 - Q_1")}.`, `Đọc số thứ 2 và số thứ 6 của từng mẫu.`, gs.map((t, i) => `Mẫu ${t.g}: ${M("Q_1 = " + F(qs(t.x)[0]) + ",\\ Q_3 = " + F(qs(t.x)[2]))}, ${M("\\Delta_Q = " + F(ds[i]))}.`), `Lỗi hay gặp: so sánh khoảng biến thiên thay cho khoảng tứ phân vị.`)], `Thứ tự: ${o.map(t => "Mẫu " + t[0]).join(", ")}.`) };
  });
  // 107 độ lệch chuẩn sau khi bỏ một giá trị bằng số trung bình
  add(9, B14, "Độ lệch chuẩn khi bỏ một giá trị bằng số trung bình", SGK(B14), r => {
    const n = R(r, 5, 20), mu = R(r, 10, 60), s = R(r, 10, 50) / 10, s1 = s * Math.sqrt(n / (n - 1)); if (tie(s1, 2) || ex(s1, 2)) return null;
    return { t: "num", q: `Mẫu gồm ${n} số liệu có số trung bình ${M(mu)} và độ lệch chuẩn ${M(F(s))}; trong mẫu có một số liệu bằng ${M(mu)}. Bỏ số liệu đó đi, độ lệch chuẩn của mẫu còn lại là bao nhiêu (làm tròn đến hàng phần trăm)?`, a: A(rd(s1, 2)), gy: `Tổng bình phương độ lệch không đổi, chỉ còn chia cho n − 1.`, c: { k: "t107", n, mu, s },
      lg: LG(`Bỏ đúng số trung bình thì trung bình không đổi, tổng bình phương độ lệch không đổi.`, [S(`${M("\\sum (x_i - \\overline{x})^2 = " + n + " \\cdot " + F(s) + "^2 = " + F(rd(n * s * s, 4)))}.`, `${M("\\sum (x_i - \\overline{x})^2 = ns^2")}.`, `Số bị bỏ có độ lệch 0 nên tổng không đổi; trung bình mới vẫn là ${M(mu)}.`, [`${M(n + " \\cdot " + F(rd(s * s, 4)) + " = " + F(rd(n * s * s, 4)))}.`]),
        S(`${M("s' = \\sqrt{\\dfrac{" + F(rd(n * s * s, 4)) + "}{" + (n - 1) + "}} \\approx " + F(rd(s1, 2)))}.`, `${M("s'^2 = \\dfrac{\\sum (x_i - \\overline{x})^2}{n - 1}")} (mẫu còn ${n - 1} số).`, `Chia rồi khai căn.`, [`${M("s'^2 \\approx " + F(rd(s1 * s1, 4)))}.`, `${M("s' \\approx " + F(rd(s1, 4)) + " \\approx " + F(rd(s1, 2)))}.`], `Kiểm tra lại: bỏ một giá trị nằm đúng tâm thì độ phân tán phải tăng – khớp.`)], `${M("s' \\approx " + F(rd(s1, 2)))}.`) };
  });
  // 108 thêm hai giá trị mà trung vị không đổi
  add(9, B13, "Bổ sung số liệu giữ nguyên trung vị", SGK(B13), r => {
    const x = srt(rint(r, 7, 10, 40)); if (!(x[2] < x[3] && x[3] < x[4])) return null; const me = x[3];
    const lo = R(r, 1, x[2]), hi = R(r, x[4], 50), cand = [[lo, hi], [R(r, me + 1, 50), R(r, me + 1, 50)], [R(r, 1, me - 1), R(r, 1, me - 1)], [me + R(r, 1, 5), R(r, x[4], 55)]];
    const keep = cand.map(([p, q]) => med(x.concat([p, q])) === me); if (!keep[0] || keep.slice(1).some(t => t)) return null;
    const op = ([p, q]) => M(p + " \\text{ và } " + q); const opts = cand.map(op); if (new Set(opts).size < 4) return null;
    return { t: "mc", q: `Mẫu số liệu ${M(LM(x))} có trung vị ${M(me)}. Thêm vào mẫu hai số liệu nào sau đây thì trung vị của mẫu mới vẫn bằng ${M(me)}?`, a: opts[0], d: opts.slice(1), gy: `Muốn trung vị không đổi thì một số phải không lớn hơn ${me}, số kia không nhỏ hơn ${me}.`, c: { k: "t108", x, op: cand },
      lg: LG(`Mẫu mới có 9 số, trung vị là số thứ 5.`, [S(`Hai số thêm vào phải nằm về hai phía của ${M(me)}.`, `Trung vị của 9 số là số ở vị trí thứ 5.`, `Nếu cả hai số đều lớn hơn (hoặc đều nhỏ hơn) ${M(me)} thì số thứ 5 dịch sang số kế bên.`, cand.map(([p, q]) => `Thêm ${M(p)} và ${M(q)}: trung vị mới ${M(F(med(x.concat([p, q]))))}.`))], `Chọn ${opts[0]}.`) };
  });
  // 109 mẫu các số nguyên liên tiếp biết phương sai
  add(9, B14, "Phương sai của dãy số nguyên liên tiếp", SGK(B14), r => {
    const n = P(r, [4, 5, 7, 8, 10, 11, 13, 14, 16, 17, 19, 20]), a = R(r, 1, 50), x = Array.from({ length: n }, (_, i) => a + i), V = vr(x); if (!ex(V, 4)) return null;
    return { t: "num", q: `Một mẫu số liệu gồm các số nguyên liên tiếp ${M(a + ";\\ " + (a + 1) + ";\\ " + (a + 2) + ";\\ \\dots")} có phương sai bằng ${M(F(V))}. Mẫu đó có bao nhiêu số liệu?`, a: A(n), gy: `Phương sai không đổi khi tịnh tiến: xét mẫu 1, 2, …, n có phương sai (n² − 1) : 12.`, c: { k: "t109", a, V },
      lg: LG(`Tịnh tiến mẫu (trừ mỗi số đi ${a - 1}) không làm thay đổi phương sai, đưa về mẫu ${M("1;\\ 2;\\ \\dots;\\ n")}.`, [S(`Mẫu ${M("1;\\ 2;\\ \\dots;\\ n")} có ${M("\\overline{x} = \\dfrac{n + 1}{2}")}, ${M("s^2 = \\dfrac{n^2 - 1}{12}")}.`, `${M("s^2 = \\dfrac{1}{n}\\sum x_i^2 - \\overline{x}^2")} với ${M("\\sum_{i=1}^{n} i^2 = \\dfrac{n(n+1)(2n+1)}{6}")}.`, `Thay vào công thức phương sai.`,
        [`${M("s^2 = \\dfrac{(n+1)(2n+1)}{6} - \\dfrac{(n+1)^2}{4} = \\dfrac{n^2 - 1}{12}")}.`]),
        S(`${M("\\dfrac{n^2 - 1}{12} = " + F(V))} nên ${M("n^2 = " + (n * n))}, ${M("n = " + n)}.`, `Giải phương trình, chọn ${M("n")} nguyên dương.`, `Nhân 12 rồi cộng 1.`, [`${M("n^2 - 1 = " + F(12 * V))}.`, `${M("n^2 = " + n * n)}, ${M("n = " + n)}.`], `Kiểm tra lại: ${M("(" + n + "^2 - 1) : 12 = " + F(V))}.`)], `Mẫu có ${n} số liệu.`) };
  });
  // 110 ảnh hưởng của giá trị bất thường lên trung vị (đúng/sai)
  add(9, B13, "Ảnh hưởng của giá trị bất thường lên số trung bình và trung vị", SGK(B14), r => {
    const n = R(r, 9, 11); let x = rint(r, n - 1, 20, 40); x.push(R(r, 90, 150)); x = srt(x); const o = outl(x); if (o.length !== 1) return null; const y = x.filter(t => t !== o[0]);
    const dm = mean(x) - mean(y), dme = med(x) - med(y); if (!ex(dm, 2) || dme < 0) return null; const kind = P(r, ["mean", "med"]), tv = rd(kind === "mean" ? dm : dme, 6);
    const cl = rd(P(r, [tv, tv, kind === "mean" ? dme : dm, rd(tv + 0.5, 2)]), 6), tr = Math.abs(cl - tv) < 1e-9, ten = kind === "mean" ? "số trung bình" : "trung vị";
    return { t: "tf", q: `Lương tháng (triệu đồng) của ${n} nhân viên: ${M(LM(x))}. Khẳng định: "Nếu bỏ đi giá trị bất thường ${M(o[0])} thì ${ten} của mẫu giảm đúng ${M(F(cl))} triệu đồng". Đúng hay sai?`, a: tr, gy: `Tính ${ten} trước và sau khi bỏ ${o[0]}.`, c: { k: "t110", x, kind, cl },
      lg: LG(`So sánh ${ten} của mẫu trước và sau khi bỏ ${M(o[0])}.`, kind === "mean" ? [stMean(x), stMean(y, "\\overline{x}'"), S(`Giảm ${M(F(dm))}.`, `Lấy hiệu.`, `Trung bình cũ trừ trung bình mới.`, [`${M(F(mean(x)) + " - " + F(rd(mean(y), 4)) + " = " + F(dm))}.`], `Nhận xét: số trung bình bị giá trị bất thường kéo mạnh, còn trung vị gần như không đổi.`)]
        : [stMed(x), stMed(y, "M_e'"), S(`Giảm ${M(F(dme))}.`, `Lấy hiệu.`, `Trung vị cũ trừ trung vị mới.`, [`${M(F(med(x)) + " - " + F(med(y)) + " = " + F(dme))}.`], `Nhận xét: trung vị ít bị ảnh hưởng bởi giá trị bất thường.`)], tr ? `Khẳng định ĐÚNG.` : `Khẳng định SAI (giảm ${T(tv)}).`) };
  });
  // 111 tìm tần số từ số trung bình rồi tính phương sai
  add(9, B14, "Tìm tần số rồi tính phương sai", SGK(B14), r => {
    const c = P(r, CX), k = R(r, 4, 5), v = consec(r, c, k), m = rint(r, k, 1, 9), pos = R(r, 0, k - 1), x = EXP(v, m), mu = mean(x), s2 = vr(x); if (!ex(mu, 2) || Math.abs(mu - v[pos]) < 1e-9 || tie(s2, 2) || !len4(rd(s2, 2))) return null;
    const cells = m.map((t, i) => i === pos ? "m" : T(t));
    return { t: "num", q: `Bảng tần số về ${c.t} có tần số ${M("m")} chưa biết; số trung bình của mẫu là ${M(F(mu))}. Tính phương sai của mẫu số liệu (làm tròn đến hàng phần trăm).`, a: A(rd(s2, 2)), fig: figT([[c.h1, ...v.map(T)], [c.h2, ...cells]]), gy: `Tìm m từ số trung bình trước, rồi mới tính phương sai.`, c: { k: "t111", v, m: m.map((t, i) => i === pos ? null : t), mu },
      lg: LG(`Hai giai đoạn: giải ${M("m")} từ công thức số trung bình, sau đó tính phương sai.`, [S(`${M("\\dfrac{" + F(sum(v.map((t, i) => i === pos ? 0 : t * m[i]))) + " + " + v[pos] + "m}{" + (sum(m) - m[pos]) + " + m} = " + F(mu))} nên ${M("m = " + m[pos])}.`, `${M("\\overline{x} = \\dfrac{\\sum m_ix_i}{\\sum m_i}")}.`, `Nhân chéo, chuyển vế, giải phương trình bậc nhất.`, [`${M(F(rd(v[pos] - mu, 4)) + "m = " + F(rd(mu * (sum(m) - m[pos]) - sum(v.map((t, i) => i === pos ? 0 : t * m[i])), 4)))}.`, `${M("m = " + m[pos])}.`]), stVarT(v, m)], `${M("s^2 \\approx " + F(rd(s2, 2)))}.`) };
  });
  // 112 số quy tròn của số nguyên lớn theo độ chính xác
  add(9, B12, "Quy tròn số lớn theo độ chính xác", SGK(B12), r => {
    const ab = R(r, 1000000, 9999999), d = P(r, [30, 50, 80, 200, 300, 500, 800, 2000, 3000, 5000]); let h = 0; while (!(d < DV[h])) h--; const y = rd(ab / 10 ** -h, 0) * 10 ** -h; if (y === ab) return null;
    const y1 = Math.round(ab / 10 ** (-h - 1)) * 10 ** (-h - 1), y2 = Math.round(ab / 10 ** (-h + 1)) * 10 ** (-h + 1), y3 = Math.floor(ab / 10 ** -h) * 10 ** -h;
    const a = M(F(y)), dd = D3(a, [y1, y2, y3 === y ? y + 10 ** -h : y3].map(t => M(F(t))));
    return { t: "mc", q: `Trong một cuộc điều tra, dân số của một tỉnh được ghi là ${M(F(ab) + " \\pm " + F(d))} (người). Số quy tròn của ${M(F(ab))} là`, a, d: dd, gy: `Quy tròn đến hàng thấp nhất mà ${T(d)} nhỏ hơn 1 đơn vị của hàng đó.`, c: { k: "t112", ab, d },
      lg: LG(`Dùng quy tắc quy tròn căn cứ độ chính xác (SGK).`, [S(`${M(F(d) + " < " + F(DV[h]))} nên quy tròn đến ${HANG[h]}.`, `Quy tròn đến hàng thấp nhất mà ${M("d")} nhỏ hơn 1 đơn vị của hàng đó.`, `So sánh ${M("d")} với ${M("10;\\ 100;\\ 1\\,000;\\ 10\\,000")}.`, [`${M(F(d) + " \\ge " + F(DV[h + 1]))}: không quy tròn đến ${HANG[h + 1]} được.`, `${M(F(d) + " < " + F(DV[h]))}: quy tròn đến ${HANG[h]}.`]),
        S(`${M(F(ab) + " \\approx " + F(y))}.`, `Chữ số sau hàng quy tròn ${M("\\ge 5")} thì cộng 1; các chữ số sau thay bằng 0.`, `Quy tròn ${M(F(ab))} đến ${HANG[h]}.`, [`Kết quả ${M(F(y))}.`], `Lỗi hay gặp: quy tròn đến hàng của chữ số đầu tiên của ${M("d")}.`)], `Chọn ${a}.`) };
  });
  // 113 tìm số liệu từ số trung bình rồi tính khoảng biến thiên
  add(9, B14, "Tìm số liệu rồi tính khoảng biến thiên", SGK(B14), r => {
    const c = P(r, CL), n = R(r, 6, 9), x = rint(r, n, c.lo, c.hi), pos = R(r, 0, n - 1), mu = mean(x); if (!ex(mu, 1)) return null; const others = x.filter((_, i) => i !== pos);
    if (x[pos] <= Math.max(...others) && x[pos] >= Math.min(...others)) return null; // x là giá trị đầu mút thì bài mới có ý nghĩa
    const show = x.map((t, i) => i === pos ? "x" : F(t)).join(";\\ ");
    return { t: "num", q: `Mẫu số liệu về ${c.t}${DVt(c)}: ${M(show)} có số trung bình ${M(F(mu))}. Tính khoảng biến thiên của mẫu.`, a: A(rng0(x)), gy: `Tìm x từ số trung bình trước; x có thể là giá trị lớn nhất hoặc nhỏ nhất.`, c: { k: "t113", x: x.map((t, i) => i === pos ? null : t), mu },
      lg: LG(`Tìm ${M("x")} rồi mới xác định giá trị lớn nhất, nhỏ nhất.`, [S(`${M("x = " + n + " \\cdot " + F(mu) + " - " + F(sum(others)) + " = " + F(x[pos]))}.`, `Tổng các giá trị ${M("= n\\overline{x}")}.`, `Lấy tổng chung trừ tổng các giá trị đã biết.`, [`${M(n + " \\cdot " + F(mu) + " = " + F(rd(n * mu, 4)))}.`, `${M("x = " + F(x[pos]))}.`]), stRange(x)], `${M("R = " + F(rng0(x)))}.`) };
  });
  // 114 kiểm tra độ chính xác của số gần đúng của căn bậc hai (đúng/sai)
  add(9, B12, "Kiểm tra độ chính xác của số gần đúng", SRC1, r => {
    const k = R(r, 2, 99); if (Number.isInteger(Math.sqrt(k))) return null; const sq = Math.sqrt(k), h = P(r, [2, 3]), ab = P(r, [rd(sq, h), Math.floor(sq * 10 ** h) / 10 ** h, rd(sq, h) + 10 ** -h]), d = P(r, [10 ** -h, 5 * 10 ** -(h + 1), 2 * 10 ** -(h + 1), 10 ** -(h + 1)]);
    const De = Math.abs(sq - ab); if (Math.abs(De - d) < 1e-7) return null; const tr = De <= d;
    return { t: "tf", q: `Khẳng định: "${M(F(rd(ab, h)))} là một giá trị gần đúng của ${M("\\sqrt{" + k + "}")} với độ chính xác ${M(F(rd(d, 6)))}". Đúng hay sai?`, a: tr, gy: `Kiểm tra ${M("|\\sqrt{" + k + "} - " + F(rd(ab, h)) + "| \\le " + F(rd(d, 6)))}.`, c: { k: "t114", k2: k, ab: rd(ab, h), d: rd(d, 6) },
      lg: LG(`${M("\\overline{a}")} là số gần đúng của ${M("a")} với độ chính xác ${M("d")} khi ${M("|\\overline{a} - a| \\le d")}.`, [S(`${M("\\sqrt{" + k + "} \\approx " + F(rd(sq, 7)))}, ${M("\\Delta = |" + F(rd(sq, 7)) + " - " + F(rd(ab, h)) + "| \\approx " + F(rd(De, 7)))}.`, `Sai số tuyệt đối ${M("\\Delta_a = |\\overline{a} - a|")}.`, `Dùng máy tính lấy ${M("\\sqrt{" + k + "}")} với nhiều chữ số.`, [`${M("\\Delta \\approx " + F(rd(De, 7)))}.`, `So với ${M("d = " + F(rd(d, 6)))}: ${tr ? "không vượt quá" : "lớn hơn"}.`], `Lỗi hay gặp: nghĩ cứ viết đến ${HANG[h]} là có độ chính xác ${M(F(rd(10 ** -h, 6)))} hay nhỏ hơn.`)], tr ? `Khẳng định ĐÚNG.` : `Khẳng định SAI.`) };
  });
  // 115 tìm cỡ mẫu khi biết số trung bình thay đổi
  add(9, B13, "Tìm cỡ mẫu từ sự thay đổi của số trung bình", SGK(B13), r => {
    const n = R(r, 5, 40), m1 = R(r, 50, 85) / 10, v = R(r, 0, 10), m2 = rd((n * m1 + v) / (n + 1), 6); if (!ex(m2, 2) || Math.abs(v - m1) < 0.5) return null;
    return { t: "num", q: `Một nhóm học sinh có điểm trung bình là ${M(F(m1))}. Thêm một bạn có điểm ${M(v)} thì điểm trung bình của nhóm là ${M(F(m2))}. Hỏi lúc đầu nhóm có bao nhiêu học sinh?`, a: A(n), gy: `Gọi n là số học sinh: (n·${T(m1)} + ${v}) : (n + 1) = ${T(m2)}.`, c: { k: "t115", m1, v, m2 },
      lg: LG(`Lập phương trình ẩn ${M("n")} từ công thức số trung bình.`, [S(`${M("\\dfrac{" + F(m1) + "n + " + v + "}{n + 1} = " + F(m2))}.`, `Tổng các giá trị ${M("= n\\overline{x}")}; mẫu mới có ${M("n + 1")} số.`, `Tổng cũ ${M(F(m1) + "n")}, tổng mới ${M(F(m1) + "n + " + v)}.`, [`Lập phương trình như trên.`]),
        S(`${M(F(rd(m1 - m2, 4)) + "n = " + F(rd(m2 - v, 4)))} nên ${M("n = " + n)}.`, `Nhân chéo rồi chuyển vế.`, `${M(F(m1) + "n + " + v + " = " + F(m2) + "n + " + F(m2))}.`, [`${M("n = \\dfrac{" + F(rd(m2 - v, 4)) + "}{" + F(rd(m1 - m2, 4)) + "} = " + n)}.`], `Kiểm tra lại: ${M("(" + n + " \\cdot " + F(m1) + " + " + v + ") : " + (n + 1) + " = " + F(m2))}.`)], `Lúc đầu có ${n} học sinh.`) };
  });
  // 116 mốt của mẫu gộp từ hai cửa hàng
  add(9, B13, "Mốt của mẫu gộp từ hai bảng", SRC2, r => {
    const v = [37, 38, 39, 40, 41, 42], a = rint(r, 6, 5, 40), b = rint(r, 6, 5, 40), m = a.map((t, i) => t + b[i]), mo = modes(EXP(v, m)), ma = modes(EXP(v, a)), mb = modes(EXP(v, b)); if (mo.length !== 1 || ma.length !== 1 || mb.length !== 1 || mo[0] === ma[0] && mo[0] === mb[0]) return null;
    const ds = D3(M(mo[0]), [ma[0], mb[0], v[m.indexOf(Math.min(...m))], Math.max(...m)].map(t => M(t)));
    return { t: "mc", q: `Số áo sơ mi bán được theo cỡ ở hai cửa hàng trong một quý cho ở bảng. Nếu gộp số liệu của hai cửa hàng (tổng ${sum(m)} chiếc) thì mốt của mẫu số liệu là`, a: M(mo[0]), d: ds, fig: figT([["Cỡ áo", ...v.map(T)], ["Cửa hàng 1", ...a.map(T)], ["Cửa hàng 2", ...b.map(T)]]), gy: `Cộng số áo hai cửa hàng theo từng cỡ rồi tìm cỡ bán nhiều nhất.`, c: { k: "t116", v, a, b },
      lg: LG(`Mốt của mẫu gộp phải tính trên tần số gộp, không suy ra từ mốt của từng cửa hàng.`, [S(`Tần số gộp: ${v.map((t, i) => "cỡ " + t + ": " + M(a[i] + " + " + b[i] + " = " + m[i])).join("; ")}.`, `Tần số của mẫu gộp bằng tổng tần số hai nhóm tại từng giá trị.`, `Cộng theo cột.`, [`Lớn nhất là ${M(Math.max(...m))} tại cỡ ${M(mo[0])}.`, `Mốt riêng: cửa hàng 1 là ${M(ma[0])}, cửa hàng 2 là ${M(mb[0])}.`], `Lỗi hay gặp: lấy mốt của một cửa hàng làm mốt chung.`)], `Chọn ${M(mo[0])}.`) };
  });
  // 117 khoảng tứ phân vị của mẫu gộp hai lớp
  add(9, B14, "Khoảng tứ phân vị của mẫu gộp", SGK(B14), r => {
    const a = rint(r, 6, 3, 10), b = rint(r, 6, 3, 10), x = a.concat(b), [q1, , q3] = qs(x), d = q3 - q1, da = qs(a)[2] - qs(a)[0], db = qs(b)[2] - qs(b)[0]; if (d === 0) return null;
    const A2 = M(F(d)), dd = D3(A2, [(da + db) / 2, Math.max(da, db), rng0(x), d + 1].map(t => M(F(t))));
    return { t: "mc", q: `Điểm kiểm tra của 6 bạn tổ 1: ${M(LM(a))}; của 6 bạn tổ 2: ${M(LM(b))}. Khoảng tứ phân vị của mẫu gồm điểm của cả 12 bạn là`, a: A2, d: dd, gy: `Gộp 12 số thành một mẫu, sắp xếp lại rồi tìm Q1, Q3.`, c: { k: "t117", a, b },
      lg: LG(`Không lấy trung bình hai khoảng tứ phân vị; phải gộp mẫu.`, [stSort(x, "12 điểm"), ...stQ(x, "13"), stIQR(q1, q3)], `Chọn ${A2}.`) };
  });
  // 118 điền số trung bình và phương sai của mẫu chỉ có hai giá trị
  add(9, B14, "Mẫu chỉ gồm hai giá trị", SGK(B14), r => {
    const n = P(r, [4, 5, 8, 10, 20, 25]), k = R(r, 1, n - 1), a = R(r, 1, 12), b = R(r, 1, 15); if (a === b) return null; const x = EXP([a, b], [k, n - k]), mu = mean(x), s2 = vr(x); if (!ex(mu, 2) || !ex(s2, 2) || !len4(s2) || mu === s2) return null;
    const sl = [M(F(mu)), M(F(s2))], extra = uniq("", [(a + b) / 2, rd(Math.abs(a - b) * Math.sqrt(k * (n - k)) / n, 2), (a - b) ** 2 / 4].map(t => M(F(t)))).filter(t => !sl.includes(t)).slice(0, 2); if (extra.length < 2) return null;
    return { t: "fill", q: `Một mẫu gồm ${n} số liệu, trong đó có ${k} số bằng ${M(a)} và ${n - k} số bằng ${M(b)}. Số trung bình của mẫu là [[1]] và phương sai là [[2]].`, slots: sl, extra, gy: `Viết thành bảng tần số hai cột rồi áp dụng công thức.`, c: { k: "t118", n, kk: k, a, b },
      lg: LG(`Coi như bảng tần số: giá trị ${M(a)} có tần số ${k}, giá trị ${M(b)} có tần số ${n - k}.`, [stMeanT([a, b], [k, n - k]), stVarT([a, b], [k, n - k])], `${M("\\overline{x} = " + F(mu) + ",\\ s^2 = " + F(s2))}.`) };
  });
  // 119 sửa số trung bình khi ghi nhầm một số liệu
  add(9, B13, "Số trung bình khi phát hiện ghi nhầm số liệu", SGK(B13), r => {
    const n = R(r, 10, 40), mu = R(r, 140, 175), p = R(r, 140, 185), q = p + P(r, [-1, 1]) * R(r, 9, 30) * P(r, [1, 10]) / P(r, [1, 10]), m1 = mu + (p - q) / n; if (!Number.isInteger(q) || !ex(m1, 2) || !len4(m1) || q < 100 || q > 260) return null;
    return { t: "num", q: `Chiều cao trung bình của ${n} học sinh được tính là ${M(mu)} cm. Sau đó phát hiện chiều cao của một bạn là ${M(p)} cm nhưng bị ghi nhầm thành ${M(q)} cm. Chiều cao trung bình đúng (cm) là bao nhiêu?`, a: A(m1), gy: `Tổng đúng = tổng đã tính − ${q} + ${p}.`, c: { k: "t119", n, mu, p, q },
      lg: LG(`Sửa tổng rồi chia lại cho ${n}.`, [S(`Tổng đúng: ${M(n + " \\cdot " + mu + " - " + q + " + " + p + " = " + (n * mu - q + p))}.`, `Tổng các giá trị ${M("= n\\overline{x}")}.`, `Bỏ số ghi nhầm, thay số đúng.`, [`Tổng đã tính: ${M(n * mu)}.`, `Sửa: ${M(n * mu + " - " + q + " + " + p + " = " + (n * mu - q + p))}.`]),
        S(`${M("\\overline{x} = \\dfrac{" + (n * mu - q + p) + "}{" + n + "} = " + F(m1))}.`, `Cỡ mẫu không đổi.`, `Chia cho ${M(n)}.`, [`${M(F(m1))}.`], `Mẹo nhớ: ${M("\\overline{x}_{\\text{đúng}} = \\overline{x} + \\dfrac{p - q}{n}")}.`.replace("\\text{đúng}", "\\text{d}"))], `${M(F(m1))} cm.`) };
  });
  // 120 sắp xếp R, ΔQ, s, s²
  add(9, B14, "So sánh các số đo độ phân tán", SGK(B14), r => {
    const x = rint(r, 8, 1, 12), [q1, , q3] = qs(x), st = [["R", rng0(x)], ["\\Delta_Q", q3 - q1], ["s", sd(x)], ["s^2", vr(x)]], vs = st.map(t => t[1]).sort((p, q) => p - q); if (vs.some((t, i) => i && t - vs[i - 1] < 0.1)) return null;
    const o = st.slice().sort((p, q) => p[1] - q[1]);
    return { t: "order", q: `Cho mẫu số liệu ${M(LM(x))}. Kéo thả để sắp xếp khoảng biến thiên ${M("R")}, khoảng tứ phân vị ${M("\\Delta_Q")}, độ lệch chuẩn ${M("s")} và phương sai ${M("s^2")} theo thứ tự giá trị tăng dần.`, items: o.map(t => M(t[0])), gy: `Tính cả bốn số đo rồi so sánh.`, c: { k: "t120", x },
      lg: LG(`Tính lần lượt bốn số đo độ phân tán.`, [stSort(x), stRange(x), ...stQ(x, "13"), stIQR(q1, q3), stMean(x), stVar(x), stSD(vr(x), 2)], `${M(o.map(t => t[0] + (ex(t[1], 4) ? " = " + F(t[1]) : " \\approx " + F(rd(t[1], 2)))).join(" < "))}.`) };
  });
  /* ======================= CẢNH GIỚI 10 – VẬN DỤNG CAO (1) ======================= */
  // 121 bảng có ba tần số chưa biết, biết n, x̄, s² → tổng các mốt
  add(10, B14, "Tìm ba tần số từ cỡ mẫu, số trung bình, phương sai", SRC1, r => {
    const v0 = R(r, 3, 5), v = Array.from({ length: 6 }, (_, i) => v0 + i), m = [R(r, 1, 4), R(r, 1, 6), R(r, 1, 8), R(r, 1, 8), R(r, 1, 8), R(r, 1, 4)], x = EXP(v, m), n = x.length, mu = mean(x), s2 = vr(x);
    if (!ex(mu, 2) || !ex(s2, 2)) return null; let sols = 0;
    const K = m[0] + m[1] + m[5], KS = v[0] * m[0] + v[1] * m[1] + v[5] * m[5], KQ = v[0] ** 2 * m[0] + v[1] ** 2 * m[1] + v[5] ** 2 * m[5];
    for (let a = 0; a <= n - K; a++) for (let b = 0; a + b <= n - K; b++) { const cc = n - K - a - b, S1 = KS + v[2] * a + v[3] * b + v[4] * cc, S2 = KQ + v[2] ** 2 * a + v[3] ** 2 * b + v[4] ** 2 * cc; if (Math.abs(S1 - n * mu) < 1e-6 && Math.abs(S2 - n * (s2 + mu * mu)) < 1e-6) sols++; }
    if (sols !== 1) return null; const mo = modes(x), ans = sum(mo); if (!len4(ans)) return null;
    const cells = m.map((t, i) => i === 2 ? "a" : i === 3 ? "b" : i === 4 ? "c" : T(t));
    return { t: "num", q: `Điểm kiểm tra của ${n} học sinh cho ở bảng, trong đó ${M("a, b, c")} là các số tự nhiên chưa biết. Biết số trung bình ${M("\\overline{x} = " + F(mu))} và phương sai ${M("s^2 = " + F(s2))}. Tính tổng các mốt của mẫu số liệu.`, a: A(ans), fig: figT([["Điểm", ...v.map(T)], ["Số học sinh", ...cells]]), gy: `Lập hệ ba phương trình: tổng tần số, tổng các tích, tổng bình phương.`, c: { k: "t121", v, m: cells.map(t => /^\d+$/.test(t) ? +t : null), mu, s2 },
      lg: LG(`Ba ẩn ${M("a, b, c")} cần ba phương trình từ ${M("n")}, ${M("\\overline{x}")} và ${M("s^2")}.`, [
        S(`${M("a + b + c = " + (n - K))}; ${M(v[2] + "a + " + v[3] + "b + " + v[4] + "c = " + F(rd(n * mu - KS, 4)))}.`, `${M("n = \\sum m_i")}, ${M("\\sum m_ix_i = n\\overline{x}")}.`, `Trừ đi phần của các cột đã biết.`, [`Tần số đã biết: ${M(K)}; ${M("n\\overline{x} = " + F(rd(n * mu, 4)))}, phần đã biết ${M(KS)}.`]),
        S(`${M(v[2] ** 2 + "a + " + v[3] ** 2 + "b + " + v[4] ** 2 + "c = " + F(rd(n * (s2 + mu * mu) - KQ, 4)))}.`, `${M("\\sum m_ix_i^2 = n\\left(s^2 + \\overline{x}^2\\right)")}.`, `Tính ${M("n(s^2 + \\overline{x}^2)")} rồi trừ phần đã biết.`, [`${M(n + "(" + F(s2) + " + " + F(mu) + "^2) = " + F(rd(n * (s2 + mu * mu), 4)))}.`, `Phần đã biết: ${M(KQ)}.`]),
        S(`Giải hệ: ${M("a = " + m[2] + ",\\ b = " + m[3] + ",\\ c = " + m[4])}.`, `Khử dần ẩn (trừ các phương trình sau khi nhân hệ số thích hợp).`, `Lấy PT(2) − ${v[2]}·PT(1) và PT(3) − ${v[2] ** 2}·PT(1) để khử ${M("a")}, rồi giải hệ hai ẩn ${M("b, c")}.`, [`Nghiệm tự nhiên duy nhất: ${M("a = " + m[2] + ",\\ b = " + m[3] + ",\\ c = " + m[4])}.`], `Kiểm tra lại: thay vào cả ba phương trình đều đúng.`),
        S(`Tần số: ${M(m.join(";\\ "))}; mốt: ${M(mo.join(";\\ "))}; tổng ${M(ans)}.`, `Mốt là (các) giá trị có tần số lớn nhất.`, `Tìm tần số lớn nhất.`, [`Tần số lớn nhất ${M(Math.max(...m))}.`, `Tổng các mốt: ${M(ans)}.`])], `Tổng các mốt bằng ${M(ans)}.`) };
  });
  // 122 năm số nguyên dương biết trung bình, trung vị, mốt duy nhất → giá trị lớn nhất có thể
  add(10, B13, "Giá trị lớn nhất có thể khi biết các số đặc trưng", SGK(B13), r => {
    const m = R(r, 6, 20), me = R(r, 3, m + 4), mo = R(r, 2, me + 6); let best = null;
    for (let a = 1; a <= me; a++) for (let b = a; b <= me; b++) for (let d = me; d <= 5 * m; d++) { const e = 5 * m - a - b - me - d; if (e < d) break; const t = [a, b, me, d, e], md = modes(t); if (md.length === 1 && md[0] === mo && (best === null || e > best[4])) best = t; }
    if (!best || best[4] > 99) return null; const [a, b, c, d, e] = best;
    return { t: "num", q: `Một mẫu số liệu gồm 5 số nguyên dương có số trung bình ${M(m)}, trung vị ${M(me)} và có một mốt duy nhất là ${M(mo)}. Giá trị lớn nhất có thể của số lớn nhất trong mẫu là bao nhiêu?`, a: A(e), gy: `Muốn số lớn nhất to nhất thì các số còn lại phải nhỏ nhất có thể nhưng vẫn giữ trung vị và mốt.`, c: { k: "t122", m, me, mo },
      lg: LG(`Gọi các số đã sắp xếp ${M("x_1 \\le x_2 \\le x_3 \\le x_4 \\le x_5")}. Tổng bằng ${M(5 * m)}, ${M("x_3 = " + me)}; tối đa hoá ${M("x_5")} bằng cách làm nhỏ các số còn lại.`, [
        S(`${M("x_1 + x_2 + x_4 + x_5 = " + 5 * m + " - " + me + " = " + (5 * m - me))}.`, `Tổng = ${M("5\\overline{x}")}; ${M("n = 5")} lẻ nên ${M("M_e = x_3")}.`, `Thay ${M("\\overline{x} = " + m)}, ${M("x_3 = " + me)}.`, [`Tổng năm số: ${M(5 * m)}.`]),
        S(`Mốt duy nhất ${M(mo)} buộc ${mo < me ? M("x_1 = x_2 = " + mo) + " và " + M("x_4 > " + me) : mo === me ? M(me) + " xuất hiện ít nhất 2 lần, các số khác xuất hiện 1 lần" : M("x_4 = x_5 = " + mo)}.`, `Mốt duy nhất là giá trị xuất hiện nhiều lần nhất và không giá trị nào khác xuất hiện nhiều như vậy.`, `Xét vị trí của ${M(mo)} so với trung vị ${M(me)}.`,
          [mo < me ? `${M(mo)} phải xuất hiện ít nhất 2 lần, đứng trước ${M(me)}: ${M("x_1 = x_2 = " + mo)}; khi đó ${M(me)} chỉ được xuất hiện 1 lần nên ${M("x_4 \\ge " + (me + 1))}.` : mo === me ? `Để ${M("x_5")} lớn nhất, chọn ${M("x_1, x_2")} là hai số nguyên dương khác nhau nhỏ nhất có thể và ${M("x_4 = " + me)}.` : `${M(mo)} lớn hơn trung vị nên phải là ${M("x_4 = x_5")}; khi đó ${M("x_5 = " + mo)} bị cố định.`]),
        S(`Bộ tối ưu: ${M(LM(best))}; ${M("x_5")} lớn nhất bằng ${M(e)}.`, `Nguyên lí cực hạn: cố định tổng, muốn một số lớn nhất thì các số khác nhỏ nhất.`, `Chọn các số còn lại nhỏ nhất thoả điều kiện rồi tính ${M("x_5")}.`, [`${M("x_5 = " + 5 * m + " - " + [a, b, c, d].join(" - ") + " = " + e)}.`], `Kiểm tra lại: ${M(LM(best))} có trung bình ${M(m)}, trung vị ${M(me)}, mốt duy nhất ${M(mo)}.`)], `Số lớn nhất có thể là ${M(e)}.`) };
  });
  // 123 đếm cặp (a; b) theo điều kiện trung bình và phương sai
  add(10, B14, "Đếm bộ số theo điều kiện số trung bình và phương sai", SGK(B14), r => {
    const p = R(r, 1, 15), q = R(r, 1, 15), m = R(r, 4, 12), S0 = 4 * m - p - q, V = R(r, 4, 40); if (S0 < 2) return null; const T0 = 4 * (V + m * m) - p * p - q * q; let cnt = 0;
    for (let a = 1; 2 * a <= S0; a++) if (a * a + (S0 - a) ** 2 <= T0) cnt++; if (cnt === 0 || cnt === Math.floor(S0 / 2)) return null;
    return { t: "num", q: `Có bao nhiêu cặp số nguyên dương ${M("(a;\\ b)")} với ${M("a \\le b")} sao cho mẫu số liệu ${M("a;\\ b;\\ " + p + ";\\ " + q)} có số trung bình bằng ${M(m)} và phương sai không vượt quá ${M(V)}?`, a: A(cnt), gy: `Từ số trung bình được a + b; phương sai ≤ ${V} cho a² + b² ≤ …`, c: { k: "t123", p, q, m, V },
      lg: LG(`Chuyển hai điều kiện thành điều kiện cho ${M("a + b")} và ${M("a^2 + b^2")}.`, [
        S(`${M("a + b = 4 \\cdot " + m + " - " + p + " - " + q + " = " + S0)}.`, `Tổng các giá trị ${M("= n\\overline{x}")}.`, `${M("n = 4")}.`, [`${M("a + b + " + (p + q) + " = " + 4 * m)}.`]),
        S(`${M("s^2 \\le " + V)} tương đương ${M("a^2 + b^2 \\le 4(" + V + " + " + m * m + ") - " + p * p + " - " + q * q + " = " + T0)}.`, `${M("s^2 = \\dfrac{\\sum x_i^2}{n} - \\overline{x}^2")}.`, `Nhân 4, chuyển vế.`, [`${M("\\dfrac{a^2 + b^2 + " + (p * p + q * q) + "}{4} - " + m * m + " \\le " + V)}.`]),
        S(`Thay ${M("b = " + S0 + " - a")}: ${M("a^2 + (" + S0 + " - a)^2 \\le " + T0)} với ${M("1 \\le a \\le " + Math.floor(S0 / 2))}: có ${cnt} giá trị.`, `Giải bất phương trình bậc hai theo ${M("a")} (hoặc thử lần lượt), kết hợp ${M("a \\le b")}.`, `Vì ${M("a \\le b")} nên ${M("a \\le " + Math.floor(S0 / 2))}; ${M("a")} càng gần ${M(S0 / 2)} thì ${M("a^2 + b^2")} càng nhỏ.`,
          [`Các giá trị thoả mãn: ${M("a")} là ${M(Array.from({ length: Math.floor(S0 / 2) }, (_, i) => i + 1).filter(a => a * a + (S0 - a) ** 2 <= T0).join("$; $"))}.`, `Có ${cnt} cặp.`])], `Có ${cnt} cặp ${M("(a;\\ b)")}.`) };
  });
  // 124 phương sai đúng khi phát hiện ghi nhầm
  add(10, B14, "Phương sai khi sửa số liệu ghi nhầm", SGK(B14), r => {
    const n = P(r, [10, 20, 25, 40, 50]), mu = R(r, 50, 90) / 10, s2 = R(r, 5, 40) / 10, p = R(r, 2, 10), q = R(r, 0, 10); if (p === q) return null;
    const S1 = n * mu - q + p, S2 = n * (s2 + mu * mu) - q * q + p * p, V = S2 / n - (S1 / n) ** 2, Vw = n * (s2 + mu * mu) / n - (S1 / n) ** 2; if (tie(V, 2) || tie(Vw, 2) || rd(V, 2) === rd(Vw, 2) || rd(V, 2) === s2) return null;
    const a = M(F(rd(V, 2))), d = D3(a, [rd(Vw, 2), s2, rd(V + (p - q) ** 2 / n, 2)].map(t => M(F(t))));
    return { t: "mc", q: `Điểm kiểm tra của ${n} học sinh có số trung bình ${M(F(mu))} và phương sai ${M(F(s2))}. Sau đó phát hiện điểm của một bạn là ${M(p)} nhưng bị ghi nhầm thành ${M(q)}. Phương sai đúng (làm tròn đến hàng phần trăm) là`, a, d, gy: `Sửa cả tổng Σx và tổng bình phương Σx² rồi tính lại.`, c: { k: "t124", n, mu, s2, p, q },
      lg: LG(`Phương sai phụ thuộc ${M("\\sum x_i")} và ${M("\\sum x_i^2")}; sửa cả hai.`, [
        S(`${M("\\sum x_i = " + n + " \\cdot " + F(mu) + " - " + q + " + " + p + " = " + F(rd(S1, 4)))}.`, `${M("\\sum x_i = n\\overline{x}")}.`, `Bỏ ${M(q)}, thêm ${M(p)}.`, [`Tổng cũ ${M(F(rd(n * mu, 4)))}; tổng đúng ${M(F(rd(S1, 4)))}.`]),
        S(`${M("\\sum x_i^2 = " + n + "(" + F(s2) + " + " + F(mu) + "^2) - " + q * q + " + " + p * p + " = " + F(rd(S2, 4)))}.`, `${M("\\sum x_i^2 = n(s^2 + \\overline{x}^2)")}.`, `Bỏ ${M(q + "^2")}, thêm ${M(p + "^2")}.`, [`Tổng bình phương cũ ${M(F(rd(n * (s2 + mu * mu), 4)))}.`]),
        S(`${M("s^2 = \\dfrac{" + F(rd(S2, 4)) + "}{" + n + "} - \\left(\\dfrac{" + F(rd(S1, 4)) + "}{" + n + "}\\right)^2 \\approx " + F(rd(V, 2)))}.`, `${M("s^2 = \\dfrac{1}{n}\\sum x_i^2 - \\overline{x}^2")}.`, `Thay số, làm tròn ở bước cuối.`, [`${M("\\overline{x}_{\\text{mới}}").replace("\\text{mới}", "1")} ${M("= " + F(rd(S1 / n, 4)))}.`, `${M("s^2 \\approx " + F(rd(V, 4)))}.`], `Lỗi hay gặp: chỉ sửa số trung bình mà quên sửa tổng bình phương.`)], `Chọn ${a}.`) };
  });
  // 125 biết mẫu gộp và một nhóm, tìm phương sai nhóm còn lại
  add(10, B14, "Tìm phương sai một nhóm từ mẫu gộp", SGK(B14), r => {
    const n1 = R(r, 10, 25), n2 = R(r, 10, 25), m1 = R(r, 50, 90) / 10, m2 = R(r, 50, 90) / 10, v1 = R(r, 5, 30) / 10, v2 = R(r, 5, 30) / 10, N = n1 + n2;
    const Mu = (n1 * m1 + n2 * m2) / N, V = (n1 * (v1 + m1 * m1) + n2 * (v2 + m2 * m2)) / N - Mu * Mu; if (!ex(Mu, 2) || !ex(V, 2) || m1 === m2) return null;
    return { t: "num", q: `Gộp hai lớp được ${N} học sinh có điểm trung bình ${M(F(Mu))} và phương sai ${M(F(V))}. Lớp thứ nhất có ${n1} học sinh, điểm trung bình ${M(F(m1))}, phương sai ${M(F(v1))}. Tính phương sai điểm của lớp thứ hai.`, a: A(rd(v2, 2)), gy: `Tính Σx, Σx² của cả hai lớp và lớp 1, trừ đi để được của lớp 2.`, c: { k: "t125", n1, N, m1, v1, Mu, V },
      lg: LG(`Làm việc với tổng ${M("\\sum x")} và tổng bình phương ${M("\\sum x^2")}.`, [
        S(`${M("\\sum x_{(2)} = " + N + " \\cdot " + F(Mu) + " - " + n1 + " \\cdot " + F(m1) + " = " + F(rd(n2 * m2, 4)))}, ${M("\\overline{x}_2 = " + F(m2))}.`, `${M("\\sum x = n\\overline{x}")}.`, `Tổng cả hai lớp trừ tổng lớp 1, chia cho ${M(n2)}.`, [`Lớp 2 có ${M(N + " - " + n1 + " = " + n2)} học sinh.`, `${M("\\overline{x}_2 = " + F(rd(n2 * m2, 4)) + " : " + n2 + " = " + F(m2))}.`]),
        S(`${M("\\sum x^2_{(2)} = " + N + "(" + F(V) + " + " + F(Mu) + "^2) - " + n1 + "(" + F(v1) + " + " + F(m1) + "^2) = " + F(rd(n2 * (v2 + m2 * m2), 4)))}.`, `${M("\\sum x^2 = n(s^2 + \\overline{x}^2)")}.`, `Áp dụng cho mẫu gộp và lớp 1.`, [`Mẫu gộp: ${M(F(rd(N * (V + Mu * Mu), 4)))}; lớp 1: ${M(F(rd(n1 * (v1 + m1 * m1), 4)))}.`]),
        S(`${M("s_2^2 = \\dfrac{" + F(rd(n2 * (v2 + m2 * m2), 4)) + "}{" + n2 + "} - " + F(m2) + "^2 = " + F(rd(v2, 2)))}.`, `${M("s^2 = \\dfrac{1}{n}\\sum x^2 - \\overline{x}^2")}.`, `Thay số cho lớp 2.`, [`${M(F(rd(v2 + m2 * m2, 4)) + " - " + F(rd(m2 * m2, 4)) + " = " + F(rd(v2, 2)))}.`], `Kiểm tra lại: gộp lại hai lớp với ${M("s_2^2 = " + F(rd(v2, 2)))} cho đúng ${M(F(V))}.`)], `${M("s_2^2 = " + F(rd(v2, 2)))}.`) };
  });
  // 126 phương sai khi bỏ đi một số liệu
  add(10, B14, "Phương sai khi loại bỏ một số liệu", SGK(B14), r => {
    const n = R(r, 8, 30), mu = R(r, 5, 20), s2 = R(r, 10, 90) / 10, p = R(r, 1, 30), S1 = n * mu - p, S2 = n * (s2 + mu * mu) - p * p, V = S2 / (n - 1) - (S1 / (n - 1)) ** 2; if (V <= 0 || tie(V, 2) || !len4(rd(V, 2)) || p === mu) return null;
    return { t: "num", q: `Một mẫu gồm ${n} số liệu có số trung bình ${M(mu)} và phương sai ${M(F(s2))}. Bỏ đi số liệu ${M(p)} khỏi mẫu. Tính phương sai của mẫu còn lại (làm tròn đến hàng phần trăm).`, a: A(rd(V, 2)), gy: `Tính lại Σx và Σx² sau khi bỏ ${p}, cỡ mẫu còn ${n - 1}.`, c: { k: "t126", n, mu, s2, p },
      lg: LG(`Dùng tổng và tổng bình phương.`, [S(`${M("\\sum x = " + n + " \\cdot " + mu + " - " + p + " = " + S1)}; ${M("\\sum x^2 = " + n + "(" + F(s2) + " + " + mu * mu + ") - " + p * p + " = " + F(rd(S2, 4)))}.`, `${M("\\sum x = n\\overline{x}")}, ${M("\\sum x^2 = n(s^2 + \\overline{x}^2)")}.`, `Tính cho mẫu cũ rồi bỏ phần của số ${M(p)}.`, [`${M("\\sum x")} cũ: ${M(n * mu)}; ${M("\\sum x^2")} cũ: ${M(F(rd(n * (s2 + mu * mu), 4)))}.`]),
        S(`${M("s'^2 = \\dfrac{" + F(rd(S2, 4)) + "}{" + (n - 1) + "} - \\left(\\dfrac{" + S1 + "}{" + (n - 1) + "}\\right)^2 \\approx " + F(rd(V, 2)))}.`, `${M("s^2 = \\dfrac{1}{n}\\sum x^2 - \\overline{x}^2")} với ${M("n = " + (n - 1))}.`, `Thay số.`, [`${M("\\overline{x}' \\approx " + F(rd(S1 / (n - 1), 4)))}.`, `${M("s'^2 \\approx " + F(rd(V, 4)))}.`], `Lỗi hay gặp: giữ nguyên số trung bình ${M(mu)} sau khi bỏ số liệu.`)], `${M("s'^2 \\approx " + F(rd(V, 2)))}.`) };
  });
  // 127 phương sai lớn nhất của n số nguyên trong [lo; hi] có trung bình cho trước
  add(10, B14, "Phương sai lớn nhất có thể", SGK(B14), r => {
    const n = P(r, [4, 5, 6]), lo = R(r, 0, 3), hi = R(r, 8, 12), m = R(r, lo + 1, hi - 1); let best = null, bs = -1;
    const rec = (arr, start, left) => { if (arr.length === n - 1) { if (left >= arr[arr.length - 1] && left <= hi) { const t = arr.concat([left]), q = sum(t.map(z => z * z)); if (q > bs) { bs = q; best = t; } } return; }
      for (let v = start; v <= hi; v++) { if (v * (n - arr.length) > left) break; rec(arr.concat([v]), v, left - v); } };
    rec([], lo, n * m); if (!best) return null; const V = bs / n - m * m; if (!ex(V, 4) || !len4(V)) return null;
    return { t: "num", q: `Một mẫu gồm ${n} số nguyên thuộc đoạn ${M("[" + lo + ";\\ " + hi + "]")} có số trung bình bằng ${M(m)}. Phương sai của mẫu lớn nhất có thể bằng bao nhiêu?`, a: A(V), gy: `Tổng cố định, muốn Σx² lớn nhất thì các số phải dồn về hai đầu mút ${lo} và ${hi}.`, c: { k: "t127", n, m, lo, hi },
      lg: LG(`${M("s^2 = \\dfrac{\\sum x_i^2}{" + n + "} - " + m + "^2")}, nên cần làm ${M("\\sum x_i^2")} lớn nhất khi ${M("\\sum x_i = " + n * m)}.`, [
        S(`Tổng ${M("= " + n * m)}; ${M("s^2")} lớn nhất khi ${M("\\sum x_i^2")} lớn nhất.`, `${M("s^2 = \\dfrac{1}{n}\\sum x_i^2 - \\overline{x}^2")} với ${M("\\overline{x}")} cố định.`, `${M("\\overline{x} = " + m)} cố định nên chỉ cần xét ${M("\\sum x_i^2")}.`, [`${M("\\sum x_i = " + n + " \\cdot " + m + " = " + n * m)}.`]),
        S(`Dồn về hai đầu: bộ tối ưu ${M(LM(best))}.`, `Nếu ${M(lo + " < x \\le y < " + hi)} thì thay ${M("(x;\\ y)")} bằng ${M("(x - 1;\\ y + 1)")}: tổng giữ nguyên nhưng tổng bình phương tăng ${M("2(y - x) + 2 > 0")}.`, `Lặp lại cho đến khi nhiều nhất một số nằm giữa ${M(lo)} và ${M(hi)}.`,
          [`Lấy nhiều số bằng ${M(hi)} nhất có thể, còn lại bằng ${M(lo)}, thêm một số ở giữa (nếu cần) cho đủ tổng.`, `${M("\\sum x_i^2 = " + best.map(t => t + "^2").join(" + ") + " = " + bs)}.`]),
        S(`${M("s^2_{\\max} = \\dfrac{" + bs + "}{" + n + "} - " + m * m + " = " + F(V))}.`, `Thay vào công thức phương sai.`, `Tính.`, [`${M(F(rd(bs / n, 4)) + " - " + m * m + " = " + F(V))}.`])], `Phương sai lớn nhất là ${M(F(V))}.`) };
  });
  // 128 đếm x để số trung bình bằng trung vị
  add(10, B13, "Đếm giá trị của x để số trung bình bằng trung vị", SGK(B13), r => {
    const k = srt(rint(r, 4, 1, 30)), ok = []; for (let x = 1; x <= 40; x++) { const t = k.concat([x]); if (Math.abs(mean(t) - med(t)) < 1e-9) ok.push(x); } if (ok.length < 1) return null; const S0 = sum(k);
    return { t: "num", q: `Cho mẫu số liệu ${M(LM(k) + ";\\ x")} với ${M("x")} là số nguyên thuộc ${M("[1;\\ 40]")}. Có bao nhiêu giá trị của ${M("x")} để số trung bình của mẫu bằng trung vị của mẫu?`, a: A(ok.length), gy: `Chia trường hợp theo vị trí của x so với ${k[1]} và ${k[2]}.`, c: { k: "t128", k4: k },
      lg: LG(`Mẫu 5 số, trung vị là số thứ 3; ${M("\\overline{x} = \\dfrac{" + S0 + " + x}{5}")}.`, [
        S(`${M("x \\le " + k[1])}: ${M("M_e = " + k[1])}, cần ${M("x = " + (5 * k[1] - S0))}.`, `n = 5 lẻ, ${M("M_e")} là số thứ 3 sau khi sắp xếp.`, `Nếu ${M("x \\le " + k[1])} thì dãy là ${M("x, " + k[0] + ", " + k[1] + ", \\dots")} (hoặc tương tự), số thứ 3 là ${M(k[1])}.`, [`Giải ${M("\\dfrac{" + S0 + " + x}{5} = " + k[1])}: ${M("x = " + (5 * k[1] - S0))}; ${5 * k[1] - S0 >= 1 && 5 * k[1] - S0 <= k[1] ? "thoả" : "loại"}.`]),
        S(`${M(k[1] + " \\le x \\le " + k[2])}: ${M("M_e = x")}, cần ${M("x = \\dfrac{" + S0 + "}{4} = " + F(S0 / 4))}.`, `Khi ${M("x")} đứng giữa thì trung vị chính là ${M("x")}.`, `Giải ${M("\\dfrac{" + S0 + " + x}{5} = x")}.`, [`${M("x = " + F(S0 / 4))}: ${Number.isInteger(S0 / 4) && S0 / 4 >= k[1] && S0 / 4 <= k[2] ? "thoả" : "loại"}.`]),
        S(`${M("x \\ge " + k[2])}: ${M("M_e = " + k[2])}, cần ${M("x = " + (5 * k[2] - S0))}.`, `Khi ${M("x")} lớn thì số thứ 3 là ${M(k[2])}.`, `Giải ${M("\\dfrac{" + S0 + " + x}{5} = " + k[2])}.`, [`${M("x = " + (5 * k[2] - S0))}: ${5 * k[2] - S0 >= k[2] && 5 * k[2] - S0 <= 40 ? "thoả" : "loại"}.`, `Tổng hợp (bỏ trùng): ${M("x")} là ${M(ok.join("$; $"))}.`])], `Có ${ok.length} giá trị của ${M("x")}.`) };
  });
  // 129 phương sai nhỏ nhất của mẫu {a; b; c; x}
  add(10, B14, "Phương sai nhỏ nhất khi một số liệu thay đổi", SGK(B14), r => {
    const t = rint(r, 3, 1, 20), mu3 = mean(t), v3 = vr(t), Vm = 3 * v3 / 4; if (tie(Vm, 2) || v3 === 0 || !len4(rd(Vm, 2))) return null;
    return { t: "num", q: `Cho mẫu số liệu ${M(LM(t) + ";\\ x")} với ${M("x")} là số thực tuỳ ý. Phương sai nhỏ nhất của mẫu bằng bao nhiêu (làm tròn đến hàng phần trăm)?`, a: A(rd(Vm, 2)), gy: `Viết s² thành tam thức bậc hai theo x rồi tìm giá trị nhỏ nhất.`, c: { k: "t129", t },
      lg: LG(`${M("s^2")} là tam thức bậc hai theo ${M("x")} với hệ số ${M("x^2")} dương.`, [
        S(`${M("s^2 = \\dfrac{" + sum(t.map(z => z * z)) + " + x^2}{4} - \\left(\\dfrac{" + sum(t) + " + x}{4}\\right)^2 = \\dfrac{3x^2 - " + 2 * sum(t) + "x + " + (4 * sum(t.map(z => z * z)) - sum(t) ** 2) + "}{16}")}.`, `${M("s^2 = \\dfrac{1}{n}\\sum x_i^2 - \\overline{x}^2")}.`, `Khai triển và quy đồng.`, [`${M("4(" + sum(t.map(z => z * z)) + " + x^2) - (" + sum(t) + " + x)^2 = 3x^2 - " + 2 * sum(t) + "x + " + (4 * sum(t.map(z => z * z)) - sum(t) ** 2))}.`]),
        S(`Nhỏ nhất khi ${M("x = \\dfrac{" + sum(t) + "}{3}" + (Number.isInteger(mu3) ? " = " + mu3 : ""))} (bằng trung bình ba số còn lại).`, `Tam thức ${M("ax^2 + bx + c")} với ${M("a > 0")} đạt nhỏ nhất tại ${M("x = -\\dfrac{b}{2a}")}.`, `${M("a = 3,\\ b = -" + 2 * sum(t))}.`, [`${M("x = \\dfrac{" + 2 * sum(t) + "}{6} = " + (Number.isInteger(mu3) ? mu3 : "\\dfrac{" + sum(t) + "}{3}"))}.`]),
        S(`${M("s^2_{\\min} = \\dfrac{3}{4} \\cdot " + (ex(v3, 4) ? F(v3) : "\\dfrac{" + F(rd(3 * v3, 4)) + "}{3}") + " \\approx " + F(rd(Vm, 2)))}.`, `Khi ${M("x")} bằng trung bình ba số kia, tổng bình phương độ lệch không đổi so với của ba số, nhưng chia cho 4.`, `${M("s^2_{\\min} = \\dfrac{3s_3^2}{4}")} với ${M("s_3^2")} là phương sai của ${M(LM(t))}.`, [`${M("s_3^2 " + (ex(v3, 4) ? "= " + F(v3) : "\\approx " + F(rd(v3, 4))))}.`, `${M("s^2_{\\min} \\approx " + F(rd(Vm, 4)))}.`])], `${M("s^2_{\\min} \\approx " + F(rd(Vm, 2)))}.`) };
  });
  // 130 tìm x lớn nhất khi biết phương sai
  add(10, B14, "Tìm số liệu khi biết phương sai", SGK(B14), r => {
    const t = rint(r, 3, 1, 15), x = R(r, Math.max(...t) + 1, 30), all = t.concat([x]), V = vr(all); if (!ex(V, 4) || !len4(V)) return null;
    return { t: "num", q: `Mẫu số liệu ${M(LM(t) + ";\\ x")}, trong đó ${M("x")} là số nguyên lớn hơn mọi số còn lại, có phương sai bằng ${M(F(V))}. Tìm ${M("x")}.`, a: A(x), gy: `Lập phương trình bậc hai ẩn x từ công thức phương sai.`, c: { k: "t130", t, V },
      lg: LG(`Viết ${M("s^2")} theo ${M("x")} rồi giải phương trình bậc hai.`, [S(`${M("\\dfrac{3x^2 - " + 2 * sum(t) + "x + " + (4 * sum(t.map(z => z * z)) - sum(t) ** 2) + "}{16} = " + F(V))}.`, `${M("s^2 = \\dfrac{1}{4}\\sum x_i^2 - \\overline{x}^2")}; quy đồng như bài toán tam thức.`, `Thay ${M("\\sum x_i = " + sum(t) + " + x")}, ${M("\\sum x_i^2 = " + sum(t.map(z => z * z)) + " + x^2")}.`, [`${M("3x^2 - " + 2 * sum(t) + "x + " + (4 * sum(t.map(z => z * z)) - sum(t) ** 2 - 16 * V) + " = 0")}.`]),
        S(`Nghiệm nguyên lớn hơn ${M(Math.max(...t))}: ${M("x = " + x)}.`, `Giải phương trình bậc hai, chọn nghiệm thoả điều kiện.`, `Tính ${M("\\Delta")} rồi hai nghiệm.`, [`Một nghiệm là ${M(x)}; nghiệm còn lại ${M("x = " + F(rd((2 * sum(t)) / 3 - x, 4)))} không thoả.`], `Kiểm tra lại: phương sai của ${M(LM(all))} bằng ${M(F(V))}.`)], `${M("x = " + x)}.`) };
  });
  // 131 trung vị / tứ phân vị của mẫu "số k xuất hiện k lần"
  add(10, B13, "Trung vị, tứ phân vị của mẫu có quy luật", SGK(B13), r => {
    const n = R(r, 5, 60), st = P(r, ["me", "q1", "q3"]), x = []; for (let k = 1; k <= n; k++) for (let j = 0; j < k; j++) x.push(k); const N = x.length, [q1, me, q3] = qs(x), val = { me, q1, q3 }[st];
    const lab = { me: "M_e", q1: "Q_1", q3: "Q_3" }[st], ten = { me: "trung vị", q1: "tứ phân vị thứ nhất", q3: "tứ phân vị thứ ba" }[st];
    const pos = st === "me" ? (N % 2 ? [(N + 1) / 2] : [N / 2, N / 2 + 1]) : (() => { const h = Math.floor(N / 2), off = st === "q1" ? 0 : N - h; return h % 2 ? [off + (h + 1) / 2] : [off + h / 2, off + h / 2 + 1]; })();
    const blk = p => { let k = 1; while (k * (k + 1) / 2 < p) k++; return k; };
    return { t: "num", q: `Một mẫu số liệu gồm: số 1 xuất hiện 1 lần, số 2 xuất hiện 2 lần, …, số ${M(n)} xuất hiện ${M(n)} lần. Tìm ${ten} ${M(lab)} của mẫu số liệu.`, a: A(val), gy: `Cỡ mẫu là 1 + 2 + … + ${n}; giá trị k chiếm các vị trí từ k(k − 1)/2 + 1 đến k(k + 1)/2.`, c: { k: "t131", n, st },
      lg: LG(`Mẫu đã sắp xếp không giảm; dùng tần số cộng dồn ${M("1 + 2 + \\dots + k = \\dfrac{k(k+1)}{2}")} để xác định số ở vị trí cần tìm.`, [
        S(`${M("N = \\dfrac{" + n + " \\cdot " + (n + 1) + "}{2} = " + N)}.`, `Tổng ${M("1 + 2 + \\dots + n = \\dfrac{n(n+1)}{2}")}.`, `Cỡ mẫu bằng tổng các tần số.`, [st === "me" ? posMed(N) + "." : `Nửa ${st === "q1" ? "dưới" : "trên"} gồm ${M(Math.floor(N / 2))} số${N % 2 ? " (không tính số ở giữa)" : ""}; ${M(lab)} là ${pos.length === 1 ? "số ở vị trí thứ " + M(pos[0]) : "trung bình hai số ở vị trí " + M(pos[0]) + " và " + M(pos[1])} của cả mẫu.`]),
        S(`${pos.map(p => "Vị trí " + M(p) + " thuộc khối số " + M(blk(p))).join("; ")}, nên ${M(lab + " = " + F(val))}.`, `Giá trị ${M("k")} chiếm các vị trí từ ${M("\\dfrac{(k-1)k}{2} + 1")} đến ${M("\\dfrac{k(k+1)}{2}")}.`, `Tìm ${M("k")} nhỏ nhất có ${M("\\dfrac{k(k+1)}{2}")} không nhỏ hơn vị trí cần tìm.`, pos.map(p => `${M("\\dfrac{" + (blk(p) - 1) + " \\cdot " + blk(p) + "}{2} = " + (blk(p) - 1) * blk(p) / 2 + " < " + p + " \\le \\dfrac{" + blk(p) + " \\cdot " + (blk(p) + 1) + "}{2} = " + blk(p) * (blk(p) + 1) / 2)}.`))], `${M(lab + " = " + F(val))}.`) };
  });
  // 132 tần số nhỏ nhất để Q1 bằng giá trị nhỏ nhất
  add(10, B13, "Tần số nhỏ nhất theo điều kiện tứ phân vị", SGK(B13), r => {
    const c = P(r, CX), v = consec(r, c, 5), m = rint(r, 4, 2, 9); let f = null; for (let t = 1; t <= 200; t++) if (qs(EXP(v, [t].concat(m)))[0] === v[0]) { f = t; break; } if (f === null || f < 2) return null;
    return { t: "num", q: `Bảng tần số về ${c.t}, trong đó tần số ${M("f")} của giá trị ${M(F(v[0]))} chưa biết. Tìm số nguyên dương ${M("f")} nhỏ nhất để tứ phân vị thứ nhất của mẫu bằng ${M(F(v[0]))}.`, a: A(f), fig: figT([[c.h1, ...v.map(T)], [c.h2, "f", ...m.map(T)]]), gy: `Q1 là trung vị nửa dưới; cần các số ở giữa nửa dưới đều bằng ${T(v[0])}.`, c: { k: "t132", v, m },
      lg: LG(`Gọi ${M("n = f + " + sum(m))}; nửa dưới gồm ${M("\\left[\\dfrac{n}{2}\\right]")} số đầu, ${M("Q_1 = " + F(v[0]))} khi (các) số ở vị trí giữa của nửa dưới đều bằng ${M(F(v[0]))}.`, [
        S(`Thử ${M("f = " + (f - 1))}: ${M("Q_1 = " + F(qs(EXP(v, [f - 1].concat(m)))[0]))}; ${M("f = " + f)}: ${M("Q_1 = " + F(v[0]))}.`, `${M("Q_1")} là trung vị của nửa số liệu bên trái ${M("Q_2")} (n lẻ không tính ${M("Q_2")}).`, `Tăng dần ${M("f")}, tính ${M("Q_1")}.`, [`Với ${M("f = " + f)}: ${M("n = " + (f + sum(m)))}, nửa dưới có ${M(Math.floor((f + sum(m)) / 2))} số.`, `Vị trí giữa của nửa dưới không vượt quá ${M(f)} nên đều là ${M(F(v[0]))}.`],
          `Kiểm tra lại: với ${M("f = " + (f - 1))} thì vị trí giữa của nửa dưới đã vượt sang giá trị ${M(F(v[1]))}.`)], `${M("f = " + f)}.`) };
  });
  // 133 số nguyên nhỏ nhất là giá trị bất thường trong mẫu mới (có cả x)
  add(10, B14, "Giá trị bất thường trong mẫu sau khi bổ sung", SGK(B14), r => {
    const n = R(r, 8, 12), x = rint(r, n, 10, 40); let v = null; for (let t = Math.max(...x); t <= 400; t++) { const y = x.concat([t]); if (outl(y).includes(t)) { v = t; break; } } if (v === null || !len4(v)) return null;
    const y = x.concat([v]), [q1, , q3] = qs(y);
    return { t: "num", q: `Cho mẫu số liệu ${M(LM(x))}. Thêm vào mẫu số nguyên ${M("x")}. Tìm giá trị nhỏ nhất của ${M("x")} để trong mẫu mới (gồm cả ${M("x")}), ${M("x")} là giá trị bất thường.`, a: A(v), gy: `Khi x lớn hơn mọi số, Q1 và Q3 của mẫu mới không còn phụ thuộc x.`, c: { k: "t133", x },
      lg: LG(`Với ${M("x")} lớn hơn mọi số liệu, mẫu mới có ${n + 1} số và ${M("x")} đứng cuối; tứ phân vị không phụ thuộc giá trị cụ thể của ${M("x")}.`, [stSort(y.slice(0, n), "mẫu ban đầu"), S(`Mẫu mới (x ở cuối, ${M("n = " + (n + 1))}): ${M("Q_1 = " + F(q1) + ",\\ Q_3 = " + F(q3))}.`, `Tính tứ phân vị theo SGK cho mẫu ${n + 1} số.`, `${(n + 1) % 2 ? "n lẻ: bỏ số giữa." : "n chẵn: chia đôi."}`, [`${M("\\Delta_Q = " + F(q3 - q1))}.`]),
        S(`Cần ${M("x > " + F(q3) + " + 1{,}5 \\cdot " + F(q3 - q1) + " = " + F(q3 + 1.5 * (q3 - q1)))}, nên ${M("x_{\\min} = " + v)}.`, `Giá trị bất thường: ${M("x > Q_3 + 1{,}5\\Delta_Q")}.`, `Số nguyên nhỏ nhất lớn hơn ngưỡng.`, [`Ngưỡng ${M(F(q3 + 1.5 * (q3 - q1)))}.`, `${M("x = " + v)}.`], `Lỗi hay gặp: dùng tứ phân vị của mẫu ban đầu (chưa có ${M("x")}).`)], `${M("x = " + v)}.`) };
  });
  // 134 chuẩn hoá thang điểm: tìm a, b
  add(10, B14, "Biến đổi tuyến tính để đạt số trung bình và độ lệch chuẩn mong muốn", SGK(B14), r => {
    const m = R(r, 40, 80), s = P(r, [4, 5, 8, 10, 12, 16, 20]), Mt = P(r, [60, 65, 70, 75, 50]), St = P(r, [5, 8, 10, 12, 15]), a = St / s, b = Mt - a * m; if (!ex(a, 2) || !ex(a + b, 2) || !len4(rd(a + b, 2)) || a === 1) return null;
    return { t: "num", q: `Điểm thi của một kì thi có số trung bình ${M(m)} và độ lệch chuẩn ${M(s)}. Người ta quy đổi mỗi điểm ${M("x")} thành ${M("y = ax + b\\ (a > 0)")} để điểm mới có số trung bình ${M(Mt)} và độ lệch chuẩn ${M(St)}. Tính ${M("a + b")}.`, a: A(rd(a + b, 2)), gy: `s_y = a·s_x cho a; ȳ = a x̄ + b cho b.`, c: { k: "t134", m, s, Mt, St },
      lg: LG(`Dùng ${M("\\overline{y} = a\\overline{x} + b")} và ${M("s_y = |a|s_x")}.`, [S(`${M("a = \\dfrac{" + St + "}{" + s + "} = " + F(a))}.`, `${M("s_y = |a| s_x")}, ${M("a > 0")}.`, `Chia độ lệch chuẩn mới cho cũ.`, [`${M(St + " = a \\cdot " + s)}.`, `${M("a = " + F(a))}.`]),
        S(`${M("b = " + Mt + " - " + F(a) + " \\cdot " + m + " = " + F(b))}; ${M("a + b = " + F(rd(a + b, 2)))}.`, `${M("\\overline{y} = a\\overline{x} + b")}.`, `Thay ${M("a")} vừa tìm.`, [`${M(F(a) + " \\cdot " + m + " = " + F(a * m))}.`, `${M("b = " + F(b))}.`], `Kiểm tra lại: điểm trung bình ${M(m)} đổi thành ${M(F(a) + " \\cdot " + m + " + (" + F(b) + ") = " + Mt)}.`)], `${M("a + b = " + F(rd(a + b, 2)))}.`) };
  });
  // 135 sai số tương đối của diện tích hình vuông
  add(10, B12, "Sai số tương đối của diện tích", SGK(B12), r => {
    const a = R(r, 20, 250) / 10, d = P(r, [0.1, 0.05, 0.2, 0.02]), p = 100 * ((a + d) ** 2 - a * a) / (a * a); if (tie(p, 2) || ex(p, 2) || !len4(rd(p, 2))) return null;
    return { t: "num", q: `Cạnh của một hình vuông đo được ${M("a = " + F(a) + " \\pm " + F(d))} (cm). Gọi ${M("\\overline{S} = " + F(a) + "^2")} là diện tích gần đúng. Sai số tương đối của ${M("\\overline{S}")} không vượt quá bao nhiêu phần trăm? (làm tròn đến hàng phần trăm)`, a: A(rd(p, 2)), gy: `Sai số tuyệt đối của S không vượt quá (ā + d)² − ā².`, c: { k: "t135", a, d },
      lg: LG(`Chặn sai số tuyệt đối của diện tích rồi chia cho ${M("\\overline{S}")}.`, [
        S(`${M("|S - \\overline{S}| \\le (" + F(a) + " + " + F(d) + ")^2 - " + F(a) + "^2 = " + F(rd((a + d) ** 2 - a * a, 6)))}.`, `${M(F(rd(a - d, 4)) + " \\le a \\le " + F(rd(a + d, 4)))} nên ${M("S = a^2")} nằm giữa ${M(F(rd((a - d) ** 2, 6)))} và ${M(F(rd((a + d) ** 2, 6)))}.`, `Độ lệch lớn nhất của ${M("S")} so với ${M("\\overline{S} = " + F(rd(a * a, 4)))} đạt ở đầu trên.`,
          [`${M("(\\overline{a} + d)^2 - \\overline{a}^2 = 2\\overline{a}d + d^2 = " + F(rd(2 * a * d + d * d, 6)))}.`, `${M("\\overline{a}^2 - (\\overline{a} - d)^2 = 2\\overline{a}d - d^2")} nhỏ hơn.`]),
        S(`${M("\\delta_S \\le \\dfrac{" + F(rd(2 * a * d + d * d, 6)) + "}{" + F(rd(a * a, 4)) + "} \\approx " + F(rd(p, 2)) + "\\%")}.`, `${M("\\delta = \\dfrac{\\Delta}{|\\overline{S}|}")}.`, `Chia rồi đổi ra phần trăm.`, [`${M("\\approx " + F(rd(p, 4)) + "\\%")}.`], `Mẹo nhớ: sai số tương đối của bình phương xấp xỉ gấp đôi sai số tương đối của cạnh (${M("2 \\cdot \\dfrac{" + F(d) + "}{" + F(a) + "} \\approx " + F(rd(200 * d / a, 2)) + "\\%")}).`)], `Khoảng ${M(F(rd(p, 2)) + "\\%")}.`) };
  });
  // 136 độ chính xác cần thiết khi đo cạnh
  add(10, B12, "Độ chính xác cần thiết của phép đo", SGK(B12), r => {
    const a = R(r, 10, 60), D0 = P(r, [1, 2, 3, 5, 0.5, 4]), dmax = Math.sqrt(a * a + D0) - a, ans = Math.floor(dmax * 100 + 1e-9) / 100; if (ans <= 0 || Math.abs(dmax * 100 - Math.round(dmax * 100)) < 1e-6) return null;
    return { t: "num", q: `Cần đo cạnh một tấm kính hình vuông dài khoảng ${M(a)} cm sao cho sai số tuyệt đối của diện tích không vượt quá ${M(F(D0))} cm². Nếu cạnh đo được là ${M(a + " \\pm d")} (cm) thì ${M("d")} lớn nhất bằng bao nhiêu (làm tròn xuống đến hàng phần trăm)?`, a: A(ans), gy: `Cần (a + d)² − a² ≤ ${T(D0)}.`, c: { k: "t136", a, D0 },
      lg: LG(`Sai số lớn nhất của diện tích đạt khi cạnh bằng ${M(a + " + d")}.`, [S(`${M("(" + a + " + d)^2 - " + a + "^2 \\le " + F(D0))}, tức ${M("d^2 + " + 2 * a + "d - " + F(D0) + " \\le 0")}.`, `Từ ${M(a + " - d \\le x \\le " + a + " + d")} suy ra ${M("|x^2 - " + a + "^2| \\le (" + a + " + d)^2 - " + a + "^2")}.`, `Lập bất phương trình bậc hai ẩn ${M("d > 0")}.`, [`${M("2 \\cdot " + a + "d + d^2 \\le " + F(D0))}.`]),
        S(`${M("0 < d \\le \\sqrt{" + a * a + " + " + F(D0) + "} - " + a + " \\approx " + F(rd(dmax, 5)))}; làm tròn xuống: ${M(F(ans))}.`, `Giải bất phương trình bậc hai: ${M("d")} nằm giữa hai nghiệm.`, `Nghiệm dương ${M("d_0 = -" + a + " + \\sqrt{" + a * a + " + " + F(D0) + "}")}.`, [`${M("d_0 \\approx " + F(rd(dmax, 5)))}.`, `Phải làm tròn **xuống** để vẫn đảm bảo điều kiện: ${M(F(ans))}.`], `Lỗi hay gặp: làm tròn lên thành ${M(F(rd(ans + 0.01, 2)))} thì sai số diện tích có thể vượt ${M(F(D0))}.`)], `${M("d = " + F(ans))} cm.`) };
  });
  // 137 khoảng tứ phân vị của dãy số nguyên liên tiếp a; a + 1; …; b
  add(10, B14, "Khoảng tứ phân vị của dãy số tự nhiên liên tiếp", SGK(B14), r => {
    const n = R(r, 9, 99), a0 = R(r, 1, 30), x = Array.from({ length: n }, (_, i) => a0 + i), [q1, , q3] = qs(x), d = q3 - q1, h = Math.floor(n / 2), b0 = a0 + n - 1;
    return { t: "num", q: `Tính khoảng tứ phân vị của mẫu số liệu gồm các số tự nhiên liên tiếp ${M(a0 + ";\\ " + (a0 + 1) + ";\\ " + (a0 + 2) + ";\\ \\dots;\\ " + b0)}.`, a: A(d), gy: `Mẫu có ${n} số; ${n % 2 ? "n lẻ: bỏ số giữa" : "n chẵn: chia đôi"}, mỗi nửa có ${h} số liên tiếp.`, c: { k: "t137", a0, b0 },
      lg: LG(`Mẫu đã sắp xếp, có ${M("n = " + b0 + " - " + a0 + " + 1 = " + n)} số; mỗi nửa là ${h} số liên tiếp nên trung vị mỗi nửa tính được ngay.`, [
        S(`Nửa dưới: ${M(a0 + ";\\ \\dots;\\ " + (a0 + h - 1))}; nửa trên: ${M((b0 - h + 1) + ";\\ \\dots;\\ " + b0)}.`, `${M("Q_1, Q_3")} là trung vị của nửa trái, nửa phải (n lẻ không tính ${M("Q_2")}).`, `${n % 2 ? `n lẻ: ${M("Q_2 = " + (a0 + h))} bị bỏ ra.` : "n chẵn: chia đôi."}`, [`Mỗi nửa có ${M(h)} số.`]),
        S(`${M("Q_1 = " + F(q1) + ",\\ Q_3 = " + F(q3))}, ${M("\\Delta_Q = " + F(d))}.`, `Trung vị của ${M("k")} số liên tiếp ${M("a;\\ a + 1;\\ \\dots;\\ a + k - 1")} là ${M("a + \\dfrac{k - 1}{2}")}.`, `Áp dụng cho từng nửa.`, [`${M("Q_1 = " + a0 + " + \\dfrac{" + (h - 1) + "}{2} = " + F(q1))}.`, `${M("Q_3 = " + (b0 - h + 1) + " + \\dfrac{" + (h - 1) + "}{2} = " + F(q3))}.`, `${M("\\Delta_Q = " + F(q3) + " - " + F(q1) + " = " + F(d))}.`], `Nhận xét: ${M("\\Delta_Q")} không phụ thuộc số bắt đầu ${M(a0)}, chỉ phụ thuộc số lượng ${M(n)}.`)], `${M("\\Delta_Q = " + F(d))}.`) };
  });
  // 138 khoảng tứ phân vị khi sửa số liệu ghi nhầm
  add(10, B14, "Khoảng tứ phân vị khi sửa số liệu ghi nhầm", SGK(B14), r => {
    const x = rint(r, 10, 20, 60), i = R(r, 0, 9), p = R(r, 20, 60), wrong = x.slice(); if (p === x[i]) return null; wrong[i] = p; const [a1, , a3] = qs(x), [b1, , b3] = qs(wrong); if (a3 - a1 === b3 - b1) return null;
    return { t: "num", q: `Một bạn ghi lại số khách đến cửa hàng trong 10 ngày: ${M(LM(wrong))}. Sau đó phát hiện số liệu ${M(p)} (ngày thứ ${i + 1}) bị ghi nhầm, đúng ra là ${M(x[i])}. Tính khoảng tứ phân vị của mẫu số liệu đúng.`, a: A(a3 - a1), gy: `Sửa số liệu rồi sắp xếp lại từ đầu.`, c: { k: "t138", x, i, p },
      lg: LG(`Sửa số liệu (thay ${M(p)} bằng ${M(x[i])}), sắp xếp lại rồi tìm tứ phân vị.`, [stSort(x, "mẫu đúng"), ...stQ(x, "13"), stIQR(a1, a3)], `${M("\\Delta_Q = " + F(a3 - a1))} (mẫu ghi nhầm cho ${M(F(b3 - b1))}).`) };
  });
  // 139 thêm hai số để trung bình giữ nguyên, khoảng biến thiên gấp đôi
  add(10, BCC, "Bổ sung số liệu theo điều kiện số trung bình và khoảng biến thiên", SGK(BCC), r => {
    const n = R(r, 5, 8), x = rint(r, n - 1, 10, 40); const s0 = sum(x); let last = null; for (let t = 0; t < 30; t++) { const v = R(r, 10, 40); if ((s0 + v) % n === 0) { last = v; break; } } if (last === null) return null; x.push(last);
    const m = mean(x), Rr = rng0(x), mn = Math.min(...x), mx = Math.max(...x), sol = [];
    for (let a = m - 3 * Rr; a <= m + 3 * Rr; a++) { const b = 2 * m - a; if (b < a) continue; const y = x.concat([a, b]); if (rng0(y) === 2 * Rr) sol.push([a, b]); } if (sol.length !== 1) return null; const [a, b] = sol[0];
    return { t: "num", q: `Cho mẫu số liệu ${M(LM(x))}. Thêm vào mẫu hai số nguyên ${M("a \\le b")} sao cho số trung bình không đổi và khoảng biến thiên tăng gấp đôi. Tìm ${M("b")}.`, a: A(b), gy: `Trung bình không đổi khi a + b = 2x̄; khoảng biến thiên mới = 2R.`, c: { k: "t139", x },
      lg: LG(`Hai điều kiện cho ${M("a + b")} và ${M("\\max - \\min")} của mẫu mới.`, [stMean(x), stRange(x), S(`${M("a + b = 2 \\cdot " + F(m) + " = " + 2 * m)}.`, `Thêm hai số mà trung bình không đổi khi tổng hai số bằng ${M("2\\overline{x}")}.`, `${M("\\dfrac{" + s0 + " + " + last + " + a + b}{" + (n + 2) + "} = " + F(m))}.`, [`${M("a + b = " + 2 * m)}.`]),
        S(`Khoảng biến thiên mới ${M("= " + 2 * Rr)}: chỉ có ${M("a = " + a + ",\\ b = " + b)} thoả mãn.`, `${M("R' = \\max - \\min")} của mẫu mới.`, `Xét các trường hợp: cả hai số nằm ngoài ${M("[" + mn + ";\\ " + mx + "]")}, hoặc chỉ một số nằm ngoài.`,
          [`Nếu ${M("a < " + mn + ",\\ b > " + mx)}: ${M("b - a = " + 2 * Rr)} và ${M("a + b = " + 2 * m)} nên ${M("b = " + (m + Rr))}, ${M("a = " + (m - Rr))}.`, `Các trường hợp chỉ một số nằm ngoài đều cho số còn lại không thoả điều kiện.`, `${M("b = " + b)}.`], `Kiểm tra lại: mẫu mới có trung bình ${M(F(m))} và khoảng biến thiên ${M(2 * Rr)}.`)], `${M("b = " + b)}.`) };
  });
  // 140 sai số tương đối của hiệu hai số gần đúng
  add(10, B12, "Sai số tương đối của hiệu hai số gần đúng", SGK(B12), r => {
    const a1 = R(r, 800, 2000) / 10, a2 = R(r, 500, 1800) / 10, d1 = P(r, [0.1, 0.2, 0.5]), d2 = P(r, [0.1, 0.2, 0.5]), D0 = rd(a1 - a2, 2); if (D0 < 3) return null; const p = 100 * (d1 + d2) / D0; if (tie(p, 1) || !len4(rd(p, 1)) || ex(p, 1)) return null;
    return { t: "num", q: `Chiều cao hai toà nhà đo được ${M("h_1 = " + F(a1) + " \\pm " + F(d1))} (m) và ${M("h_2 = " + F(a2) + " \\pm " + F(d2))} (m). Sai số tương đối của hiệu ${M("h_1 - h_2")} (lấy giá trị gần đúng ${M(F(a1) + " - " + F(a2))}) không vượt quá bao nhiêu phần trăm? (làm tròn đến hàng phần mười)`, a: A(rd(p, 1)), gy: `Độ chính xác của hiệu bằng tổng hai độ chính xác.`, c: { k: "t140", a1, a2, d1, d2 },
      lg: LG(`Tìm độ chính xác của hiệu rồi chia cho giá trị gần đúng của hiệu.`, [S(`${M("h_1 - h_2 = " + F(D0) + " \\pm " + F(rd(d1 + d2, 2)))}.`, `Hiệu lớn nhất ${M("(\\overline{h}_1 + d_1) - (\\overline{h}_2 - d_2)")}, nhỏ nhất ${M("(\\overline{h}_1 - d_1) - (\\overline{h}_2 + d_2)")}.`, `Độ chính xác của hiệu là ${M("d_1 + d_2")} (không phải ${M("d_1 - d_2")}).`, [`${M(F(a1) + " - " + F(a2) + " = " + F(D0))}.`, `${M(F(d1) + " + " + F(d2) + " = " + F(rd(d1 + d2, 2)))}.`]),
        S(`${M("\\delta \\le \\dfrac{" + F(rd(d1 + d2, 2)) + "}{" + F(D0) + "} \\approx " + F(rd(p, 1)) + "\\%")}.`, `${M("\\delta \\le \\dfrac{d}{|\\overline{a}|}")}.`, `Chia rồi đổi ra phần trăm.`, [`${M("\\approx " + F(rd(p, 3)) + "\\%")}.`], `Nhận xét: hai số gần nhau thì hiệu có sai số tương đối lớn hơn nhiều so với từng số.`)], `Khoảng ${M(F(rd(p, 1)) + "\\%")}.`) };
  });
  /* ======================= CẢNH GIỚI 10 – VẬN DỤNG CAO (2) ======================= */
  // 141 quy tròn hai lần khác quy tròn một lần
  add(10, B12, "Quy tròn hai lần và quy tròn trực tiếp", SGK(B12), r => {
    const L0 = R(r, 1000, 8000), len = R(r, 150, 1500), U0 = L0 + len; let cnt = 0;
    for (let k = L0; k <= U0; k++) { const dir = Math.floor((k + 50) / 100), h = Math.floor((k + 5) / 10), two = Math.floor((h + 5) / 10); if (dir !== two) cnt++; } if (cnt === 0 || !len4(cnt)) return null;
    return { t: "num", q: `Xét các số thập phân ${M("x")} có dạng ${M("\\dfrac{k}{1000}")} (${M("k")} nguyên) thuộc đoạn ${M("[" + F(L0 / 1000) + ";\\ " + F(U0 / 1000) + "]")}. Bạn Nam quy tròn ${M("x")} đến hàng phần trăm rồi quy tròn kết quả đến hàng phần mười; bạn Việt quy tròn ${M("x")} thẳng đến hàng phần mười. Có bao nhiêu số ${M("x")} mà hai bạn được kết quả khác nhau?`, a: A(cnt), gy: `Thử với x = 2,346: Nam được 2,35 rồi 2,4; Việt được 2,3. Xét hai chữ số cuối của x.`, c: { k: "t141", L0, U0 },
      lg: LG(`Hai cách chỉ khác nhau khi lần quy tròn thứ nhất "đẩy" chữ số hàng phần trăm lên 5.`, [
        S(`Khác nhau khi và chỉ khi hai chữ số cuối (phần trăm, phần nghìn) của ${M("x")} là ${M("45;\\ 46;\\ 47;\\ 48;\\ 49")}.`, `Quy tắc quy tròn: chữ số ngay sau hàng quy tròn ${M("\\ge 5")} thì cộng 1, ${M("< 5")} thì giữ nguyên.`, `Gọi hai chữ số cuối là ${M("\\overline{pq}")}. Việt nhìn ${M("p")}; Nam nhìn ${M("q")} trước rồi mới nhìn chữ số phần trăm mới.`,
          [`Nếu ${M("p \\le 3")}: cả hai đều giữ nguyên hàng phần mười.`, `Nếu ${M("p = 4")} và ${M("q \\ge 5")}: Nam được phần trăm là 5 nên làm tròn lên, còn Việt thấy ${M("p = 4 < 5")} nên giữ nguyên – khác nhau.`, `Nếu ${M("p = 4, q \\le 4")} hoặc ${M("p \\ge 5")}: hai bạn giống nhau.`]),
        S(`Đếm các ${M("k")} trong ${M("[" + L0 + ";\\ " + U0 + "]")} có hai chữ số tận cùng từ ${M("45")} đến ${M("49")}: có ${cnt} số.`, `Mỗi khoảng 100 số nguyên liên tiếp có đúng 5 số có hai chữ số tận cùng thuộc ${M("\\{45;\\dots;49\\}")}.`, `Đếm theo từng trăm, chú ý hai đầu đoạn.`, [`Từ ${M(L0)} đến ${M(U0)} có ${M(U0 - L0 + 1)} số nguyên.`, `Đếm được ${cnt} số thoả mãn.`], `Lỗi hay gặp: nghĩ quy tròn nhiều lần cũng giống quy tròn một lần.`)], `Có ${cnt} số.`) };
  });
  // 142 đếm số tự nhiên n để n/k quy tròn bằng r
  add(10, B12, "Đếm số theo điều kiện quy tròn", SGK(B12), r => {
    const k = R(r, 11, 60), Rr = R(r, 10, 99), ok = []; for (let n = 0; n <= 10 * k; n++) if (k * (2 * Rr - 1) <= 20 * n && 20 * n < k * (2 * Rr + 1)) ok.push(n); if (!ok.length) return null;
    return { t: "num", q: `Có bao nhiêu số tự nhiên ${M("n")} sao cho khi quy tròn ${M("\\dfrac{n}{" + k + "}")} đến hàng phần mười ta được ${M(F(Rr / 10))}?`, a: A(ok.length), gy: `Quy tròn đến hàng phần mười bằng ${T(Rr / 10)} nghĩa là ${T(rd(Rr / 10 - 0.05, 2))} ≤ n/${k} < ${T(rd(Rr / 10 + 0.05, 2))}.`, c: { k: "t142", kk: k, Rr },
      lg: LG(`Chuyển điều kiện quy tròn thành bất đẳng thức kép.`, [S(`${M(F(rd(Rr / 10 - 0.05, 2)) + " \\le \\dfrac{n}{" + k + "} < " + F(rd(Rr / 10 + 0.05, 2)))}.`, `Số ${M("x")} quy tròn đến hàng phần mười bằng ${M("r")} khi ${M("r - 0{,}05 \\le x < r + 0{,}05")}.`, `Áp dụng với ${M("r = " + F(Rr / 10))}.`, [`Hai đầu mút: ${M(F(rd(Rr / 10 - 0.05, 2)))} và ${M(F(rd(Rr / 10 + 0.05, 2)))}.`]),
        S(`${M(F(rd(k * (Rr / 10 - 0.05), 4)) + " \\le n < " + F(rd(k * (Rr / 10 + 0.05), 4)))}: các số ${M(ok.join("$; $"))}.`, `Nhân ba vế với ${M(k)} > 0.`, `Đếm số tự nhiên trong nửa khoảng.`, [`Có ${ok.length} số.`], `Lỗi hay gặp: lấy cả đầu mút bên phải (số đó quy tròn thành ${M(F(rd(Rr / 10 + 0.1, 1)))}).`)], `Có ${ok.length} số.`) };
  });
  // 143 tổng bình phương độ lệch so với một số a bất kì
  add(10, B14, "Tổng bình phương độ lệch so với một số bất kì", SGK(B14), r => {
    const n = R(r, 5, 20), mu = R(r, 30, 90) / 10, s = P(r, [0.5, 1, 1.2, 1.5, 2, 2.5, 0.8]), a = R(r, 2, 10), Sv = n * (s * s + (mu - a) ** 2); if (!ex(Sv, 2) || !len4(rd(Sv, 2)) || Math.abs(mu - a) < 0.05) return null;
    return { t: "num", q: `Mẫu số liệu ${M("x_1, \\dots, x_{" + n + "}")} có số trung bình ${M(F(mu))} và độ lệch chuẩn ${M(F(s))}. Tính ${M("(x_1 - " + a + ")^2 + (x_2 - " + a + ")^2 + \\dots + (x_{" + n + "} - " + a + ")^2")}.`, a: A(rd(Sv, 2)), gy: `Viết x_i − ${a} = (x_i − x̄) + (x̄ − ${a}) rồi khai triển.`, c: { k: "t143", n, mu, s, a },
      lg: LG(`Tách độ lệch so với ${M(a)} thành độ lệch so với ${M("\\overline{x}")} cộng một hằng số.`, [
        S(`${M("\\sum (x_i - " + a + ")^2 = \\sum (x_i - \\overline{x})^2 + 2(\\overline{x} - " + a + ")\\sum (x_i - \\overline{x}) + " + n + "(\\overline{x} - " + a + ")^2")}.`, `${M("(u + v)^2 = u^2 + 2uv + v^2")} với ${M("u = x_i - \\overline{x},\\ v = \\overline{x} - " + a)}.`, `Cộng theo ${M("i")} từ 1 đến ${n}.`, [`Tổng có ba phần như trên.`]),
        S(`${M("\\sum (x_i - \\overline{x}) = 0")} nên tổng ${M("= n\\left[s^2 + (\\overline{x} - " + a + ")^2\\right]")}.`, `Tổng các độ lệch so với số trung bình luôn bằng 0; ${M("\\sum (x_i - \\overline{x})^2 = ns^2")}.`, `Bỏ phần giữa.`, [`${M("\\sum (x_i - " + a + ")^2 = ns^2 + n(\\overline{x} - " + a + ")^2")}.`]),
        S(`${M("= " + n + "\\left[" + F(rd(s * s, 4)) + " + " + F(rd((mu - a) ** 2, 4)) + "\\right] = " + F(rd(Sv, 2)))}.`, `Thay số.`, `${M("s^2 = " + F(rd(s * s, 4)))}, ${M("(\\overline{x} - " + a + ")^2 = (" + F(rd(mu - a, 2)) + ")^2 = " + F(rd((mu - a) ** 2, 4)))}.`, [`Kết quả ${M(F(rd(Sv, 2)))}.`], `Nhận xét: tổng nhỏ nhất khi ${M("a = \\overline{x}")}.`)], `Bằng ${M(F(rd(Sv, 2)))}.`) };
  });
  // 144 mẫu có n − 1 số bằng nhau và một số khác, biết độ lệch chuẩn
  add(10, B14, "Mẫu có một số liệu khác biệt, biết độ lệch chuẩn", SGK(B14), r => {
    const n = P(r, [2, 5, 10, 50]), a = R(r, 1, 40), b = R(r, a + 1, a + 60), s = (b - a) * Math.sqrt(n - 1) / n; if (!ex(s, 2) || !len4(b)) return null; const x = EXP([a, b], [n - 1, 1]); if (Math.abs(sd(x) - s) > 1e-9) return null;
    return { t: "num", q: `Một mẫu gồm ${n} số liệu, trong đó có ${n - 1} số bằng ${M(a)} và một số bằng ${M("b > " + a)}. Biết độ lệch chuẩn của mẫu bằng ${M(F(s))}. Tìm ${M("b")}.`, a: A(b), gy: `Tính x̄ và s theo b: s = (b − ${a})·√${n - 1} : ${n}.`, c: { k: "t144", n, a, s },
      lg: LG(`Đặt ${M("d = b - " + a + " > 0")} rồi tính phương sai theo ${M("d")}.`, [
        S(`${M("\\overline{x} = " + a + " + \\dfrac{d}{" + n + "}")}.`, `${M("\\overline{x} = \\dfrac{\\sum x_i}{n}")}.`, `${M("\\sum x_i = " + (n - 1) + " \\cdot " + a + " + b = " + n + " \\cdot " + a + " + d")}.`, [`Chia cho ${M(n)}.`]),
        S(`${M("s^2 = \\dfrac{" + (n - 1) + "d^2}{" + n * n + "}")}, nên ${M("s = \\dfrac{d\\sqrt{" + (n - 1) + "}}{" + n + "}")}.`, `${M("s^2 = \\dfrac{1}{n}\\sum (x_i - \\overline{x})^2")}.`, `${n - 1} số lệch ${M("-\\dfrac{d}{" + n + "}")}, một số lệch ${M("\\dfrac{" + (n - 1) + "d}{" + n + "}")}.`, [`${M("s^2 = \\dfrac{1}{" + n + "}\\left[" + (n - 1) + "\\cdot\\dfrac{d^2}{" + n * n + "} + \\dfrac{" + (n - 1) ** 2 + "d^2}{" + n * n + "}\\right] = \\dfrac{" + (n - 1) + "d^2}{" + n * n + "}")}.`]),
        S(`${M("d = \\dfrac{" + n + " \\cdot " + F(s) + "}{" + Math.sqrt(n - 1) + "} = " + (b - a))}, ${M("b = " + b)}.`, `Giải phương trình bậc nhất theo ${M("d")}.`, `${M("\\sqrt{" + (n - 1) + "} = " + Math.sqrt(n - 1))}.`, [`${M("d = " + (b - a))}.`, `${M("b = " + a + " + " + (b - a) + " = " + b)}.`], `Kiểm tra lại: với ${M("b = " + b)} độ lệch chuẩn bằng ${M(F(s))}.`)], `${M("b = " + b)}.`) };
  });
  // 145 đếm x để khoảng tứ phân vị bằng giá trị cho trước
  add(10, B14, "Đếm giá trị của x theo điều kiện khoảng tứ phân vị", SGK(B14), r => {
    const k = srt(rint(r, 7, 1, 30)), ds = new Map(); for (let x = 1; x <= 30; x++) { const y = k.concat([x]), d = qs(y)[2] - qs(y)[0]; ds.set(d, (ds.get(d) || 0) + 1); } const keys = [...ds.keys()]; if (keys.length < 2) return null;
    const t = P(r, keys), cnt = ds.get(t); if (cnt === 30) return null;
    return { t: "num", q: `Cho mẫu số liệu ${M(LM(k) + ";\\ x")}, với ${M("x")} là số nguyên thuộc ${M("[1;\\ 30]")}. Có bao nhiêu giá trị của ${M("x")} để khoảng tứ phân vị của mẫu bằng ${M(F(t))}?`, a: A(cnt), gy: `Mẫu 8 số: Q1 = trung bình số thứ 2 và 3, Q3 = trung bình số thứ 6 và 7; xét x nằm ở khoảng nào.`, c: { k: "t145", k7: k, t },
      lg: LG(`Mẫu mới có 8 số; vị trí của ${M("x")} làm thay đổi số thứ 2, 3, 6, 7.`, [
        S(`${M("Q_1 = \\dfrac{x_{(2)} + x_{(3)}}{2},\\ Q_3 = \\dfrac{x_{(6)} + x_{(7)}}{2}")}.`, `${M("n = 8")} chẵn: nửa dưới là 4 số đầu, nửa trên là 4 số cuối.`, `Ở đây ${M("x_{(i)}")} là số thứ ${M("i")} của mẫu đã sắp xếp.`, [`Mẫu cố định: ${M(LM(k))}.`]),
        S(`Xét ${M("x")} theo các khoảng chia bởi ${M(k[1] + ";\\ " + k[2] + ";\\ " + k[4] + ";\\ " + k[5])}: có ${cnt} giá trị cho ${M("\\Delta_Q = " + F(t))}.`, `Khi ${M("x")} chạy trong một khoảng giữa hai số liệu liên tiếp, công thức của ${M("Q_1, Q_3")} theo ${M("x")} không đổi.`, `Lập bảng các trường hợp rồi đếm.`,
          [`${M("x \\le " + k[1])}: ${M("Q_1 = " + F((k[0] + k[1]) / 2) + "\\ldots")} (số thứ 2, 3 là ${M(k[0])} hoặc ${M("x")}, …).`.replace("\\ldots", ""), `Đếm trực tiếp từng trường hợp được các giá trị: ${M([...Array(30).keys()].map(i => i + 1).filter(x => { const y = k.concat([x]); return qs(y)[2] - qs(y)[0] === t; }).join("$; $"))}.`, `Có ${cnt} giá trị.`])], `Có ${cnt} giá trị của ${M("x")}.`) };
  });
  // 146 gộp mẫu với mẫu tịnh tiến của chính nó
  add(10, B14, "Phương sai khi gộp mẫu với mẫu tịnh tiến", SGK(B14), r => {
    const n = R(r, 10, 40), mu = R(r, 40, 80) / 10, v = R(r, 5, 40) / 10, k = P(r, [0.5, 1, 1.5, 2, 3, 0.4, 0.6]), V = v + k * k / 4; if (!ex(V, 4) || !len4(V)) return null;
    return { t: "num", q: `Điểm lần 1 của ${n} học sinh có số trung bình ${M(F(mu))} và phương sai ${M(F(v))}. Ở lần 2, điểm của mỗi bạn đều cao hơn lần 1 đúng ${M(F(k))} điểm. Tính phương sai của mẫu gồm cả ${2 * n} điểm (hai lần).`, a: A(V), gy: `Mẫu gộp có trung bình x̄ + k/2; dùng Σx² = n(s² + x̄²) cho từng lần.`, c: { k: "t146", n, mu, v, kk: k },
      lg: LG(`Lần 2 có số trung bình ${M(F(mu) + " + " + F(k))} và cùng phương sai ${M(F(v))}.`, [
        S(`Mẫu gộp: ${M("\\overline{x} = " + F(mu) + " + \\dfrac{" + F(k) + "}{2} = " + F(rd(mu + k / 2, 4)))}.`, `Hai nhóm cùng cỡ: trung bình gộp là trung bình cộng hai số trung bình.`, `${M("\\dfrac{" + F(mu) + " + " + F(rd(mu + k, 4)) + "}{2}")}.`, [`${M(F(rd(mu + k / 2, 4)))}.`]),
        S(`${M("s^2 = \\dfrac{n(s^2 + \\overline{x}_1^2) + n(s^2 + \\overline{x}_2^2)}{2n} - \\overline{x}^2 = s^2 + \\dfrac{k^2}{4}")}.`, `${M("\\sum x^2 = n(s^2 + \\overline{x}^2)")} cho từng lần; ${M("\\dfrac{a^2 + b^2}{2} - \\left(\\dfrac{a + b}{2}\\right)^2 = \\left(\\dfrac{a - b}{2}\\right)^2")}.`, `Thay ${M("\\overline{x}_1 = " + F(mu) + ",\\ \\overline{x}_2 = " + F(rd(mu + k, 4)))}.`, [`Phần chênh: ${M("\\left(\\dfrac{" + F(k) + "}{2}\\right)^2 = " + F(rd(k * k / 4, 4)))}.`]),
        S(`${M("s^2 = " + F(v) + " + " + F(rd(k * k / 4, 4)) + " = " + F(V))}.`, `Cộng lại.`, `Không phụ thuộc ${M("n")} và ${M("\\overline{x}")}.`, [`${M(F(V))}.`], `Lỗi hay gặp: nghĩ phương sai không đổi vì "tịnh tiến không đổi phương sai" – điều đó chỉ đúng cho riêng lần 2, còn mẫu gộp có hai cụm lệch nhau.`)], `${M("s^2 = " + F(V))}.`) };
  });
  // 147 độ lệch chuẩn sau khi loại giá trị bất thường
  add(10, B14, "Độ lệch chuẩn sau khi loại giá trị bất thường", SGK(B14), r => {
    const n = R(r, 10, 12); let x = rint(r, n - 1, 10, 25); const [q1, , q3] = qs(x), d = q3 - q1; if (d < 2) return null; x.push(Math.round(q3 + 1.5 * d + R(r, 3, 15))); if (P(r, [0, 1])) { x[0] = Math.max(1, Math.round(q1 - 1.5 * d - R(r, 3, 6))); }
    x = srt(x); const o = outl(x); if (!o.length) return null; const y = x.filter(t => !o.includes(t)), s = sd(y); if (tie(s, 2) || ex(s, 2)) return null; const [Q1, , Q3] = qs(x);
    return { t: "num", q: `Số sản phẩm lỗi mỗi ngày của một dây chuyền trong ${n} ngày: ${M(LM(x))}. Loại bỏ các giá trị bất thường rồi tính độ lệch chuẩn của mẫu còn lại (làm tròn đến hàng phần trăm).`, a: A(rd(s, 2)), gy: `Tìm hai ngưỡng Q1 − 1,5ΔQ và Q3 + 1,5ΔQ trên mẫu ban đầu.`, c: { k: "t147", x },
      lg: LG(`Xác định giá trị bất thường trên mẫu ban đầu, loại bỏ, rồi tính độ lệch chuẩn.`, [...stQ(x, "13"), stFence(Q1, Q3), S(`Loại ${M(o.map(F).join(";\\ "))}; còn ${y.length} số.`, `Giá trị nằm ngoài đoạn ${M("[" + F(Q1 - 1.5 * (Q3 - Q1)) + ";\\ " + F(Q3 + 1.5 * (Q3 - Q1)) + "]")} là bất thường.`, `So sánh từng giá trị với hai ngưỡng.`, [`Mẫu còn lại: ${M(LM(y))}.`]), stMean(y), stVar(y), stSD(vr(y), 2)], `${M("s \\approx " + F(rd(s, 2)))}.`) };
  });
  // 148 mẫu nào có phương sai lớn nhất
  add(10, B14, "So sánh phương sai của nhiều mẫu", SGK(B14), r => {
    const m = R(r, 8, 15), mk = () => { const a = R(r, 0, 6), b = R(r, 0, 6), c2 = R(r, 0, 6); const x = [m - a, m + a, m - b, m + b, m, m - c2, m + c2].slice(0, 5); x[4] = 5 * m - sum(x.slice(0, 4)); return x; };
    const L4 = [0, 1, 2, 3].map(() => mk()), vs = L4.map(vr), s = vs.slice().sort((p, q) => q - p); if (s[0] - s[1] < 0.4 || L4.some(x => Math.min(...x) < 0) || new Set(L4.map(x => LM(srt(x)))).size < 4) return null;
    const ord = L4.map((x, i) => [x, vs[i]]).sort((p, q) => q[1] - p[1]);
    return { t: "mc", q: `Bốn mẫu số liệu dưới đây có cùng số trung bình ${M(m)}. Mẫu nào có phương sai lớn nhất?`, a: M(LM(ord[0][0])), d: ord.slice(1).map(t => M(LM(t[0]))), gy: `Cùng số trung bình và cùng cỡ mẫu: so sánh tổng bình phương độ lệch.`, c: { k: "t148", m },
      lg: LG(`Cùng ${M("n = 5")} và cùng ${M("\\overline{x} = " + m)} nên chỉ cần so sánh ${M("\\sum (x_i - " + m + ")^2")}.`, [S(`${ord.map(t => M("\\sum = " + F(rd(5 * t[1], 4)))).join("; ")}.`, `${M("s^2 = \\dfrac{1}{n}\\sum (x_i - \\overline{x})^2")}.`, `Tính độ lệch của từng số so với ${M(m)}, bình phương, cộng.`, ord.map(t => `${M(LM(t[0]))}: ${M("\\sum (x_i - " + m + ")^2 = " + F(rd(5 * t[1], 4)) + ",\\ s^2 = " + F(rd(t[1], 4)))}.`), `Mẹo nhớ: số liệu càng xa số trung bình thì phương sai càng lớn.`)], `Chọn mẫu ${M(LM(ord[0][0]))}.`) };
  });
  // 149 khẳng định sai về các số đặc trưng của mẫu biến đổi
  add(10, B14, "Số đặc trưng của mẫu biến đổi tuyến tính", SGK(B14), r => {
    const n = P(r, [6, 8]), x = rint(r, n, 1, 12), a = P(r, [2, 3, 4, 0.5]), b = P(r, [-3, -2, 1, 2, 5]); const [q1, me, q3] = qs(x), mu = mean(x), v = vr(x); if (!ex(mu, 2) || !ex(v, 2) || q3 === q1 || v === 0) return null;
    const tr = [["\\overline{y}", a * mu + b, a * mu], ["M_e(y)", a * me + b, me + b], ["s_y^2", a * a * v, a * v], ["\\Delta_Q(y)", a * (q3 - q1), a * (q3 - q1) + b]];
    const fi = R(r, 0, 3); const cl = tr.map((t, i) => [t[0], rd(i === fi ? t[2] : t[1], 6)]); if (Math.abs(tr[fi][2] - tr[fi][1]) < 1e-9) return null; const txt = t => M(t[0] + " = " + F(t[1]));
    return { t: "mc", q: `Cho mẫu số liệu ${M("x")}: ${M(LM(x))}. Lập mẫu ${M("y")} với ${M("y_i = " + F(a) + "x_i " + (b < 0 ? "- " + (-b) : "+ " + b))}. Khẳng định nào sau đây **sai**?`, a: txt(cl[fi]), d: cl.filter((_, i) => i !== fi).map(txt), gy: `Tính các số đặc trưng của x rồi dùng: ȳ = a x̄ + b, Me(y) = a·Me + b, s_y² = a²s², ΔQ(y) = a·ΔQ (a > 0).`, c: { k: "t149", x, a, b, cl: [cl[fi], ...cl.filter((_, i) => i !== fi)] },
      lg: LG(`Tính số đặc trưng của mẫu ${M("x")}, rồi suy ra của ${M("y")} bằng tính chất biến đổi tuyến tính (${M("a > 0")}).`, [stMean(x), stSort(x), stMed(x), ...stQ(x, "13"), stVar(x),
        S(`Đúng: ${M("\\overline{y} = " + F(rd(a * mu + b, 4)) + ",\\ M_e(y) = " + F(rd(a * me + b, 4)) + ",\\ s_y^2 = " + F(rd(a * a * v, 4)) + ",\\ \\Delta_Q(y) = " + F(rd(a * (q3 - q1), 4)))}.`, `${M("y = ax + b,\\ a > 0")}: số đo xu thế trung tâm biến đổi như ${M("ax + b")}; khoảng tứ phân vị và độ lệch chuẩn nhân ${M("a")}; phương sai nhân ${M("a^2")}.`, `Đối chiếu bốn khẳng định.`, [`Khẳng định ${txt(cl[fi])} sai; giá trị đúng là ${M(F(rd(tr[fi][1], 4)))}.`])], `Chọn ${txt(cl[fi])}.`) };
  });
  // 150 sắp xếp các giá trị gần đúng theo sai số tuyệt đối
  add(10, B12, "So sánh sai số tuyệt đối của các giá trị gần đúng", SGK(B12), r => {
    const k = R(r, 2, 99), sq = Math.sqrt(k); if (Number.isInteger(sq)) return null; const c3 = rd(sq, 3), cs = [c3, rd(sq, 2), Math.floor(sq * 10) / 10, rd(c3 + P(r, [0.002, -0.002, 0.003]), 3)];
    if (new Set(cs).size < 4) return null; const e = cs.map(t => Math.abs(sq - t)), o = cs.map((t, i) => [t, e[i]]).sort((p, q) => p[1] - q[1]); if (o.some((t, i) => i && t[1] - o[i - 1][1] < 1e-5)) return null;
    return { t: "order", q: `Cho ${M("\\sqrt{" + k + "} \\approx " + F(rd(sq, 6)) + "\\ldots")}. Kéo thả để sắp xếp các giá trị gần đúng sau của ${M("\\sqrt{" + k + "}")} theo sai số tuyệt đối tăng dần: ${cs.map(t => M(F(t))).join("; ")}.`, items: o.map(t => M(F(t[0]))), gy: `Tính |√${k} − ā| cho từng số (lấy √${k} với nhiều chữ số).`, c: { k: "t150", k2: k, cs },
      lg: LG(`Sai số tuyệt đối ${M("\\Delta = |\\sqrt{" + k + "} - \\overline{a}|")}; so sánh bốn sai số.`, [S(`${o.map(t => M("|\\sqrt{" + k + "} - " + F(t[0]) + "| \\approx " + F(rd(t[1], 6)))).join("; ")}.`, `${M("\\Delta_a = |\\overline{a} - a|")}.`, `Dùng ${M("\\sqrt{" + k + "} \\approx " + F(rd(sq, 7)))}.`, o.map(t => `${M(F(t[0]))}: ${M("\\Delta \\approx " + F(rd(t[1], 6)))}.`), `Lỗi hay gặp: nghĩ số càng nhiều chữ số thập phân thì càng chính xác.`)], `Thứ tự: ${o.map(t => M(F(t[0]))).join(", ")}.`) };
  });
  // 151 thêm một số liệu giữ nguyên cả số trung bình và trung vị (đúng/sai)
  add(10, B13, "Bổ sung số liệu giữ nguyên số trung bình và trung vị", SGK(B13), r => {
    const n = P(r, [7, 9]); let x = rint(r, n, 2, 20); if (P(r, [0, 1])) { const s = srt(x), me = s[(n - 1) / 2], d = n * me - sum(x); const j = x.indexOf(Math.max(...x)); x[j] += d; if (x[j] < 1) return null; }
    x = srt(x); const mu = mean(x), tr = Math.abs(med(x.concat([mu])) - med(x)) < 1e-9;
    return { t: "tf", q: `Cho mẫu số liệu ${M(LM(x))}. Khẳng định: "Có thể thêm vào mẫu đúng một số liệu sao cho cả số trung bình và trung vị của mẫu đều không thay đổi". Đúng hay sai?`, a: tr, gy: `Muốn số trung bình không đổi thì số thêm vào phải bằng đúng x̄; xét xem trung vị có đổi không.`, c: { k: "t151", x },
      lg: LG(`Điều kiện số trung bình không đổi xác định duy nhất số thêm vào.`, [stMean(x), S(`Số thêm vào phải là ${M("\\overline{x} " + (ex(mu, 4) ? "= " + F(mu) : "\\approx " + F(rd(mu, 3))))}.`, `${M("\\dfrac{n\\overline{x} + t}{n + 1} = \\overline{x}")} khi và chỉ khi ${M("t = \\overline{x}")}.`, `Giải phương trình theo ${M("t")}.`, [`${M("t = \\overline{x}")}.`]),
        stMed(x), S(`Thêm ${M("\\overline{x}")}: trung vị mới ${M((ex(med(x.concat([mu])), 4) ? "= " : "\\approx ") + F(rd(med(x.concat([mu])), 3)))} ${tr ? "bằng" : "khác"} ${M(F(med(x)))}.`, `Mẫu mới có ${n + 1} số (chẵn): trung vị là trung bình hai số giữa.`, `Chèn ${M("\\overline{x}")} vào dãy đã sắp xếp.`, [tr ? `Trung vị giữ nguyên.` : `Trung vị thay đổi nên không thể giữ nguyên cả hai.`])], tr ? `Khẳng định ĐÚNG.` : `Khẳng định SAI.`) };
  });
  // 152 mẫu chỉ gồm hai giá trị 0 và c, biết phương sai
  add(10, B14, "Mẫu gồm các số 0 và một số c", SGK(B14), r => {
    const N = P(r, [10, 20, 25, 40, 50, 16, 8]), cc = P(r, [1, 2, 3, 5, 10]), m = R(r, Math.floor(N / 2) + 1, N - 1), V = cc * cc * m * (N - m) / (N * N); if (!ex(V, 4) || !len4(rd(V, 4)) && V > 99) return null;
    return { t: "num", q: `Một mẫu gồm ${N} số liệu, mỗi số liệu bằng ${M(0)} hoặc ${M(cc)}, trong đó số giá trị ${M(cc)} nhiều hơn số giá trị ${M(0)}. Biết phương sai của mẫu bằng ${M(F(V))}. Mẫu có bao nhiêu giá trị bằng ${M(cc)}?`, a: A(m), gy: `Gọi số giá trị ${cc} là m: x̄ = ${cc}m/N, Σx² = ${cc * cc}m.`, c: { k: "t152", N, cc, V },
      lg: LG(`Gọi ${M("m")} là số giá trị bằng ${M(cc)}; tính ${M("s^2")} theo ${M("m")}.`, [S(`${M("\\overline{x} = \\dfrac{" + cc + "m}{" + N + "}")}, ${M("s^2 = \\dfrac{" + cc * cc + "m}{" + N + "} - \\dfrac{" + cc * cc + "m^2}{" + N * N + "} = \\dfrac{" + cc * cc + "m(" + N + " - m)}{" + N * N + "}")}.`, `${M("s^2 = \\dfrac{1}{n}\\sum x_i^2 - \\overline{x}^2")}; ở đây ${M("\\sum x_i = " + cc + "m")}, ${M("\\sum x_i^2 = " + cc * cc + "m")}.`, `Thay vào công thức.`, [`Quy đồng mẫu ${M(N * N)}.`]),
        S(`${M("m(" + N + " - m) = \\dfrac{" + F(V) + " \\cdot " + N * N + "}{" + cc * cc + "} = " + m * (N - m))} nên ${M("m = " + m)} (chọn ${M("m > " + F(N / 2))}).`, `Giải phương trình bậc hai ${M("m^2 - " + N + "m + " + m * (N - m) + " = 0")}.`, `Hai nghiệm ${M(m)} và ${M(N - m)}; số giá trị ${M(cc)} nhiều hơn nên chọn nghiệm lớn.`, [`${M("m = " + m)}.`])], `Có ${m} giá trị bằng ${M(cc)}.`) };
  });
  // 153 tìm số học sinh nhóm thứ hai từ các số trung bình
  add(10, B13, "Tìm cỡ nhóm từ các số trung bình", SGK(B13), r => {
    const n1 = R(r, 10, 30), n2 = R(r, 10, 30), m1 = R(r, 60, 95) / 10, m2 = R(r, 40, 80) / 10, Mm = (n1 * m1 + n2 * m2) / (n1 + n2); if (!ex(Mm, 2) || m1 === m2) return null;
    return { t: "num", q: `Lớp 10A có ${n1} học sinh nữ với điểm trung bình ${M(F(m1))}; các bạn nam có điểm trung bình ${M(F(m2))}. Điểm trung bình của cả lớp là ${M(F(Mm))}. Lớp có bao nhiêu học sinh nam?`, a: A(n2), gy: `Gọi số nam là x: (${n1}·${T(m1)} + ${T(m2)}x) : (${n1} + x) = ${T(Mm)}.`, c: { k: "t153", n1, m1, m2, Mm },
      lg: LG(`Lập phương trình theo số học sinh nam ${M("x")}.`, [S(`${M("\\dfrac{" + n1 + " \\cdot " + F(m1) + " + " + F(m2) + "x}{" + n1 + " + x} = " + F(Mm))}.`, `Số trung bình mẫu gộp = tổng chung : cỡ mẫu chung.`, `Tổng điểm nữ ${M(F(rd(n1 * m1, 4)))}, tổng điểm nam ${M(F(m2) + "x")}.`, [`Lập phương trình như trên.`]),
        S(`${M("x = \\dfrac{" + n1 + "(" + F(m1) + " - " + F(Mm) + ")}{" + F(Mm) + " - " + F(m2) + "} = " + n2)}.`, `Nhân chéo, chuyển vế.`, `${M(F(rd(n1 * m1, 4)) + " + " + F(m2) + "x = " + F(rd(n1 * Mm, 4)) + " + " + F(Mm) + "x")}.`, [`${M(F(rd(Mm - m2, 4)) + "x = " + F(rd(n1 * (m1 - Mm), 4)))}.`, `${M("x = " + n2)}.`], `Mẹo nhớ: ${M("\\dfrac{n_1}{n_2} = \\dfrac{\\overline{x} - \\overline{x}_2}{\\overline{x}_1 - \\overline{x}}")} (quy tắc "đòn bẩy").`)], `Có ${n2} học sinh nam.`) };
  });
  // 154 thêm hai số x̄ ± ks
  add(10, B14, "Phương sai khi thêm hai số đối xứng quanh số trung bình", SGK(B14), r => {
    const n = R(r, 5, 30), mu = R(r, 10, 50), s = P(r, [1, 1.5, 2, 2.5, 3, 4, 0.5, 1.2]), k = P(r, [0.5, 1, 1.5, 2, 3]), V = s * s * (n + 2 * k * k) / (n + 2); if (tie(V, 2) || !len4(rd(V, 2)) || k === 1) return null;
    return { t: "num", q: `Một mẫu gồm ${n} số liệu có số trung bình ${M(mu)} và độ lệch chuẩn ${M(F(s))}. Thêm vào mẫu hai số ${M(F(rd(mu - k * s, 4)))} và ${M(F(rd(mu + k * s, 4)))}. Tính phương sai của mẫu mới (làm tròn đến hàng phần trăm).`, a: A(rd(V, 2)), gy: `Hai số đối xứng qua x̄ nên trung bình không đổi; mỗi số lệch ${T(rd(k * s, 4))}.`, c: { k: "t154", n, mu, s, kk: k },
      lg: LG(`Trung bình không đổi; cộng thêm bình phương độ lệch của hai số mới.`, [S(`Trung bình mới vẫn là ${M(mu)}.`, `Tổng tăng ${M("(" + mu + " - d) + (" + mu + " + d) = 2 \\cdot " + mu)}, cỡ mẫu tăng 2.`, `${M("\\dfrac{" + n + " \\cdot " + mu + " + 2 \\cdot " + mu + "}{" + (n + 2) + "} = " + mu)}.`, [`Không đổi.`]),
        S(`${M("s'^2 = \\dfrac{" + n + " \\cdot " + F(rd(s * s, 4)) + " + 2 \\cdot " + F(rd(k * s, 4)) + "^2}{" + (n + 2) + "} \\approx " + F(rd(V, 2)))}.`, `${M("\\sum (x_i - \\overline{x})^2 = ns^2")}; mỗi số mới có độ lệch ${M("\\pm " + F(rd(k * s, 4)))}.`, `Cộng ${M("2 \\cdot " + F(rd((k * s) ** 2, 4)))} vào tổng rồi chia cho ${M(n + 2)}.`, [`Tổng mới: ${M(F(rd(n * s * s + 2 * (k * s) ** 2, 4)))}.`, `${M("s'^2 \\approx " + F(rd(V, 4)))}.`], `Nhận xét: nếu thêm ${M("\\overline{x} \\pm s")} (k = 1) thì phương sai không đổi.`)], `${M("s'^2 \\approx " + F(rd(V, 2)))}.`) };
  });
  // 155 nửa khoảng chứa số đúng khi biết số quy tròn
  add(10, B12, "Tìm khoảng chứa số đúng từ số quy tròn", SGK(B12), r => {
    const h = P(r, [1, 2, 0, -1]), u = DV[h], N = R(r, 11, 999), ab = rd(N * u, Math.max(h, 0)); const lo = rd(ab - u / 2, 4), hi = rd(ab + u / 2, 4);
    const I = (l, a, b, rr) => M(l + F(a) + ";\\ " + F(b) + rr), A2 = I("[", lo, hi, ")");
    return { t: "mc", q: `Số ${M(F(ab))} là kết quả quy tròn số ${M("a")} đến ${HANG[h]}. Khi đó ${M("a")} thuộc tập nào?`, a: A2, d: [I("(", lo, hi, "]"), I("[", rd(ab - u, 4), rd(ab + u, 4), "]"), I("[", ab, rd(ab + u, 4), ")")], gy: `Quy tròn đến ${HANG[h]} được ${T(ab)} khi a cách ${T(ab)} không quá nửa đơn vị của hàng đó (lấy biên dưới, bỏ biên trên).`, c: { k: "t155", ab, h },
      lg: LG(`Dùng quy tắc quy tròn để tìm mọi số ${M("a")} cho kết quả ${M(F(ab))}.`, [S(`${M(F(lo) + " \\le a < " + F(hi))}.`, `Quy tròn đến một hàng: chữ số sau hàng đó ${M("\\ge 5")} thì làm tròn lên. Vì vậy ${M("a")} quy tròn thành ${M("\\overline{a}")} khi ${M("\\overline{a} - \\dfrac{u}{2} \\le a < \\overline{a} + \\dfrac{u}{2}")} (${M("u")} là đơn vị của hàng).`, `Đơn vị của ${HANG[h]} là ${M("u = " + F(u))}, nửa đơn vị là ${M(F(u / 2))}.`,
        [`Biên dưới ${M(F(lo))}: quy tròn lên thành ${M(F(ab))} – được lấy.`, `Biên trên ${M(F(hi))}: quy tròn thành ${M(F(rd(ab + u, 4)))} – không lấy.`], `Lỗi hay gặp: lấy cả hai đầu mút, hoặc dùng cả đơn vị ${M("u")} thay cho nửa đơn vị.`)], `Chọn ${A2}.`) };
  });
  // 156 đếm x để mẫu có mốt duy nhất là x
  add(10, B13, "Đếm giá trị của x theo điều kiện mốt", SGK(B13), r => {
    const n = R(r, 8, 12), x = rint(r, n, 1, 9), ok = []; for (let t = 1; t <= 12; t++) { const md = modes(x.concat([t])); if (md.length === 1 && md[0] === t) ok.push(t); } if (!ok.length) return null;
    const cm = cntMap(x), mx = Math.max(...cm.values());
    return { t: "num", q: `Cho mẫu số liệu ${M(LM(x))}. Có bao nhiêu số nguyên ${M("x \\in [1;\\ 12]")} để khi thêm ${M("x")} vào mẫu thì mẫu mới có đúng một mốt và mốt đó bằng ${M("x")}?`, a: A(ok.length), gy: `Đếm tần số từng giá trị; thêm x làm tần số của x tăng 1.`, c: { k: "t156", x },
      lg: LG(`Sau khi thêm, tần số của ${M("x")} tăng thêm 1; cần tần số đó lớn hơn hẳn mọi tần số khác.`, [S(`Tần số hiện tại: ${srt([...cm.keys()]).map(t => M(t) + ": " + cm.get(t)).join("; ")}; lớn nhất là ${mx}.`, `Mốt là giá trị có tần số lớn nhất; "đúng một mốt" nghĩa là không giá trị nào khác có cùng tần số lớn nhất.`, `Đếm số lần xuất hiện của từng số.`, [`Có ${[...cm.values()].filter(t => t === mx).length} giá trị đạt tần số ${mx}.`]),
        S(`Cần ${M("m_x + 1 > " + mx)} và là lớn nhất duy nhất: ${M("x")} là một trong các số ${M(ok.join("$; $"))}.`, `So sánh tần số mới của ${M("x")} với các tần số còn lại.`, `Xét ${M("x")} có tần số ${mx}, ${mx - 1}, … trong mẫu cũ.`, [`Nếu ${M("x")} đang có tần số ${mx}: sau khi thêm thành ${mx + 1} – mốt duy nhất là ${M("x")}.`, mx === 1 ? `Nếu ${M("x")} chưa có trong mẫu: tần số mới là 1, bằng các giá trị khác – không thoả.` : `Nếu ${M("x")} có tần số nhỏ hơn ${mx}: sau khi thêm vẫn không vượt ${mx} – không thoả.`, `Có ${ok.length} giá trị.`])], `Có ${ok.length} giá trị.`) };
  });
  // 157 thay một số liệu: số trung bình tăng, trung vị không đổi
  add(10, B13, "Thay số liệu để số trung bình tăng mà trung vị không đổi", SGK(B13), r => {
    const n = P(r, [7, 9]), t = P(r, [0.5, 1, 1.5, 2]), x = srt(rint(r, n, 5, 40)), mid = (n - 1) / 2, dlt = n * t; if (!Number.isInteger(dlt)) return null;
    const pi = R(r, mid + 1, n - 1), lo = R(r, 0, mid - 1), cand = [[x[pi], x[pi] + dlt], [x[lo], x[lo] + dlt], [x[mid], x[mid] + dlt], [x[R(r, mid + 1, n - 1)], x[R(r, mid + 1, n - 1)] + dlt - 1]];
    const test = ([p, q]) => { const i = x.indexOf(p), y = x.slice(); y[i] = q; return Math.abs(mean(y) - mean(x) - t) < 1e-9 && med(y) === med(x); }; const k2 = cand.map(test); if (!k2[0] || k2.slice(1).some(z => z)) return null;
    const op = ([p, q]) => `Thay một số ${M(p)} bởi ${M(q)}`, opts = cand.map(op); if (new Set(opts).size < 4) return null;
    return { t: "mc", q: `Cho mẫu số liệu ${M(LM(x))}. Cách thay nào sau đây làm số trung bình tăng đúng ${M(F(t))} nhưng trung vị không đổi?`, a: opts[0], d: opts.slice(1), gy: `Số trung bình tăng ${T(t)} khi tổng tăng ${n} × ${T(t)}; trung vị không đổi khi số được thay vẫn ở cùng phía so với trung vị.`, c: { k: "t157", x, t, op: cand },
      lg: LG(`Hai yêu cầu: tổng tăng ${M(n + " \\cdot " + F(t) + " = " + dlt)} và số ở giữa không đổi.`, [S(`Số mới hơn số cũ đúng ${M(dlt)}.`, `${M("\\overline{x}' - \\overline{x} = \\dfrac{q - p}{n}")}.`, `Cần ${M("q - p = " + n + " \\cdot " + F(t))}.`, [`Loại phương án có ${M("q - p = " + (dlt - 1))}.`]),
        S(`Chỉ thay một số lớn hơn trung vị ${M(x[mid])} (ở nửa trên) thì trung vị giữ nguyên.`, `Trung vị là số thứ ${M(mid + 1)} của dãy ${n} số.`, `Xét từng phương án.`, cand.map(([p, q]) => { const i = x.indexOf(p), y = x.slice(); y[i] = q; return `Thay ${M(p)} bởi ${M(q)}: trung bình tăng ${M(F(rd(mean(y) - mean(x), 4)))}, trung vị ${M(F(med(y)))}.`; }))], `Chọn: ${opts[0].toLowerCase()}.`) };
  });
  // 158 chênh lệch số trung bình và trung vị khi có giá trị bất thường (bảng)
  add(10, B13, "Chênh lệch giữa số trung bình và trung vị", SGK(B14), r => {
    const v = [5, 6, 7, 8, 9].map(t => t + R(r, 0, 2) * 0), m = rint(r, 5, 2, 9), big = R(r, 30, 80), fb = R(r, 1, 2), vv = v.concat([big]), mm = m.concat([fb]), x = EXP(vv, mm), dl = mean(x) - med(x); if (tie(dl, 1) || !len4(rd(dl, 1)) || dl <= 0) return null;
    return { t: "num", q: `Thu nhập tháng (triệu đồng) của ${x.length} nhân viên công ty ${P(r, ["An Phát", "Bình Minh", "Hoà Bình", "Sao Mai", "Thành Công", "Hưng Thịnh", "Ánh Dương", "Tân Tiến"])} cho ở bảng. Số trung bình lớn hơn trung vị bao nhiêu triệu đồng? (làm tròn đến hàng phần mười)`, a: A(rd(dl, 1)), fig: figTF("Thu nhập", vv, "Số người", mm), gy: `Tính x̄ và Me riêng; giá trị ${big} kéo số trung bình lên.`, c: { k: "t158", v: vv, m: mm },
      lg: LG(`Giá trị ${M(big)} rất lớn nên số trung bình bị kéo lên, còn trung vị gần như không bị ảnh hưởng.`, [stMeanT(vv, mm), stPosT(vv, mm), stMed(x), S(`${M("\\overline{x} - M_e \\approx " + F(rd(mean(x), 4)) + " - " + F(med(x)) + " \\approx " + F(rd(dl, 1)))}.`, `Lấy hiệu.`, `Làm tròn ở bước cuối.`, [`${M("\\approx " + F(rd(dl, 4)))}.`], `Nhận xét: khi có giá trị bất thường, nên dùng trung vị để đại diện cho mức thu nhập phổ biến.`)], `Khoảng ${M(F(rd(dl, 1)))} triệu đồng.`) };
  });
  // 159 điền hai số liệu lớn nhất từ trung vị, mốt, trung bình, khoảng biến thiên
  add(10, B13, "Xác định mẫu từ các số đặc trưng", SGK(BCC), r => {
    const mo = R(r, 1, 10), me = R(r, mo + 1, mo + 10), Rr = R(r, me - mo + 2, me - mo + 25), e = mo + Rr, m = R(r, 3, 30), d = 5 * m - 2 * mo - me - e; if (!(d > me && d < e)) return null;
    const sl = [M(d), M(e)], extra = uniq("", [d + 1, e - 1, me + Rr, 5 * m - me].map(t => M(t))).filter(t => !sl.includes(t)).slice(0, 2); if (extra.length < 2) return null;
    return { t: "fill", q: `Mẫu gồm 5 số nguyên dương ${M("x_1 \\le x_2 \\le x_3 \\le x_4 \\le x_5")} có số trung bình ${M(m)}, trung vị ${M(me)}, mốt duy nhất là ${M(mo)} và khoảng biến thiên ${M(Rr)}. Khi đó ${M("x_4 =")} [[1]] và ${M("x_5 =")} [[2]].`, slots: sl, extra, gy: `Mốt duy nhất ${mo} nhỏ hơn trung vị nên x₁ = x₂ = ${mo}.`, c: { k: "t159", m, me, mo, Rr },
      lg: LG(`Lần lượt dùng trung vị, mốt, khoảng biến thiên, số trung bình.`, [S(`${M("x_3 = " + me)}; mốt duy nhất ${M(mo + " < " + me)} nên ${M("x_1 = x_2 = " + mo)}.`, `${M("n = 5")}: trung vị là ${M("x_3")}; mốt phải xuất hiện ít nhất 2 lần.`, `${M(mo)} đứng trước ${M(me)} nên chỉ có thể là ${M("x_1, x_2")}.`, [`Nếu ${M(mo)} chỉ xuất hiện 1 lần thì không thể là mốt duy nhất.`]),
        S(`${M("x_5 = " + mo + " + " + Rr + " = " + e)}.`, `${M("R = x_5 - x_1")}.`, `Cộng ${M(Rr)} vào ${M("x_1 = " + mo)}.`, [`${M("x_5 = " + e)}.`]),
        S(`${M("x_4 = 5 \\cdot " + m + " - " + mo + " - " + mo + " - " + me + " - " + e + " = " + d)}.`, `Tổng các giá trị ${M("= 5\\overline{x}")}.`, `Trừ các số đã biết.`, [`${M("x_4 = " + d)}.`], `Kiểm tra lại: ${M(me + " < " + d + " < " + e)} nên mỗi giá trị khác ${M(mo)} chỉ xuất hiện một lần – mốt duy nhất đúng là ${M(mo)}.`)], `${M("x_4 = " + d + ",\\ x_5 = " + e)}.`) };
  });
  // 160 số trung bình của cả lớp từ số trung bình của từng cặp tổ
  add(10, B13, "Số trung bình từ các số trung bình gộp từng cặp", SGK(B13), r => {
    const n = [R(r, 6, 12), R(r, 6, 12), R(r, 6, 12)], mu = [R(r, 50, 95) / 10, R(r, 50, 95) / 10, R(r, 50, 95) / 10], S0 = n.map((t, i) => t * mu[i]);
    const A12 = (S0[0] + S0[1]) / (n[0] + n[1]), A23 = (S0[1] + S0[2]) / (n[1] + n[2]), A13 = (S0[0] + S0[2]) / (n[0] + n[2]); if (![A12, A23, A13].every(t => ex(t, 2))) return null; const N = sum(n), Mm = sum(S0) / N; if (tie(Mm, 2) || ex(Mm, 2) && P(r, [0, 1])) return null;
    return { t: "num", q: `Lớp 10A có ba tổ với số học sinh lần lượt là ${n.join(", ")}. Điểm trung bình của tổ 1 và tổ 2 gộp lại là ${M(F(A12))}; của tổ 2 và tổ 3 là ${M(F(A23))}; của tổ 1 và tổ 3 là ${M(F(A13))}. Tính điểm trung bình của cả lớp (làm tròn đến hàng phần trăm).`, a: A(rd(Mm, 2)), gy: `Gọi tổng điểm từng tổ là S₁, S₂, S₃; cộng ba phương trình.`, c: { k: "t160", n, A12, A23, A13 },
      lg: LG(`Mỗi số trung bình gộp cho tổng điểm của hai tổ; cộng lại được hai lần tổng của cả lớp.`, [
        S(`${M("S_1 + S_2 = " + F(A12) + " \\cdot " + (n[0] + n[1]) + " = " + F(rd(A12 * (n[0] + n[1]), 4)))}; ${M("S_2 + S_3 = " + F(rd(A23 * (n[1] + n[2]), 4)))}; ${M("S_1 + S_3 = " + F(rd(A13 * (n[0] + n[2]), 4)))}.`, `Tổng điểm = số trung bình × số học sinh.`, `Áp dụng cho từng cặp tổ.`, [`Cặp (1, 2): ${M(n[0] + n[1])} học sinh; cặp (2, 3): ${M(n[1] + n[2])}; cặp (1, 3): ${M(n[0] + n[2])}.`]),
        S(`${M("2(S_1 + S_2 + S_3) = " + F(rd(2 * sum(S0), 4)))} nên ${M("S_1 + S_2 + S_3 = " + F(rd(sum(S0), 4)))}.`, `Cộng vế theo vế ba đẳng thức.`, `Mỗi ${M("S_i")} xuất hiện đúng hai lần.`, [`Tổng điểm cả lớp: ${M(F(rd(sum(S0), 4)))}.`]),
        S(`${M("\\overline{x} = \\dfrac{" + F(rd(sum(S0), 4)) + "}{" + N + "} \\approx " + F(rd(Mm, 2)))}.`, `Số trung bình = tổng : cỡ mẫu.`, `Cả lớp có ${M(N)} học sinh.`, [`${M("\\approx " + F(rd(Mm, 4)))}.`], `Lỗi hay gặp: lấy trung bình cộng ba số ${M(F(A12) + ";\\ " + F(A23) + ";\\ " + F(A13))}.`)], `${M("\\overline{x} \\approx " + F(rd(Mm, 2)))}.`) };
  });
  /* ======================= ĐĂNG KÝ VÀO GAME ======================= */
  const LOP = "10", CH = 4, TEN_CH = "Chương V. Các số đặc trưng của mẫu số liệu không ghép nhóm", TEN_NGAN = "Số đặc trưng của mẫu số liệu";
  MAU.forEach((m, i) => {
    m.id = LOP + "." + (CH + 1) + "." + String(i + 1).padStart(3, "0");
    m.g = r => { const q = m.f(r); delete q.c; q.tag = { lop: LOP, chuong: TEN_CH, bai: m.bai, dang: m.dang, muc: m.lv <= 3 ? "NB" : m.lv <= 6 ? "TH" : m.lv <= 9 ? "VD" : "VDC", canh_gioi: m.lv, nguon: m.nguon, mau: m.id }; return q; };
  });
  window.VGTT_VDC = window.VGTT_VDC || {}; window.VGTT_VDC[LOP + "-" + CH] = MAU;
  const L = Array.from({ length: 10 }, () => []); MAU.forEach(m => L[m.lv - 1].push(m.g));
  const BAO = [
    "Sai số tuyệt đối $\\Delta_a = |\\overline{a} - a| \\le d$; viết $a = \\overline{a} \\pm d$; sai số tương đối $\\delta_a = \\dfrac{\\Delta_a}{|\\overline{a}|} \\le \\dfrac{d}{|\\overline{a}|}$",
    "Số trung bình $\\overline{x} = \\dfrac{m_1x_1 + m_2x_2 + \\dots + m_kx_k}{n}$; mốt là giá trị có tần số lớn nhất",
    "Trung vị: $n$ lẻ lấy $x_{\\frac{n+1}{2}}$, $n$ chẵn lấy $\\dfrac{1}{2}\\left(x_{\\frac{n}{2}} + x_{\\frac{n}{2}+1}\\right)$; $Q_1, Q_3$ là trung vị nửa trái, nửa phải (n lẻ bỏ $Q_2$)",
    "$R = x_{\\max} - x_{\\min}$; $\\Delta_Q = Q_3 - Q_1$; giá trị bất thường: $x > Q_3 + 1{,}5\\Delta_Q$ hoặc $x < Q_1 - 1{,}5\\Delta_Q$",
    "$s^2 = \\dfrac{1}{n}\\sum m_i(x_i - \\overline{x})^2 = \\dfrac{1}{n}\\sum m_ix_i^2 - \\overline{x}^2$; độ lệch chuẩn $s = \\sqrt{s^2}$"
  ];
  const G = window.GAME_DE = window.GAME_DE || {};
  if (!(G[LOP] && G[LOP][CH])) G[LOP] = Object.assign(G[LOP] || {}, { [CH]: { ten: TEN_NGAN, lv: L, bao: BAO } });
})();

/* =====================================================================
   VẠN GIỚI TOÁN TIÊN – CÂU TỪ CÁC ĐỀ THẦY GIAO GIẢI (nạp 05/12/2026, web bản 219) – LỚP 10
   8 mẫu, mỗi mẫu là hàm sinh đổi số (cùng hàm sinh với bản nhân trong kho chung).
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
__def("hinh_chung.js",function(module,exports,require){
// Hình dùng chung: bảng biến thiên, hình lập phương, chóp tứ giác
const { Fig, pr3, NAVY } = require('./lib.js');
// BBT: xs = nhãn x (chuỗi), dau = dấu f' giữa các mốc ('+','-'), coK: chỉ số mốc có hai gạch, ze: chỉ số mốc f'=0,
// vals: mảng các mốc [{v:'1', y:'top'|'bot'}] hoặc với mốc có 2 gạch: {tr:{v,y}, ph:{v,y}}
function bbt(xs, dau, ze, vals) {
  const W = 1.6 + 2.2 * (xs.length - 1) + 1.15, H1 = 0.8, H2 = 0.8, H3 = 2.0, x0 = 1.6, f = new Fig();
  const X = i => x0 + 0.5 + 2.2 * i;
  f.line([[0, 0], [W, 0], [W, -(H1 + H2 + H3)], [0, -(H1 + H2 + H3)], [0, 0]], 'mong');
  f.seg([0, -H1], [W, -H1], 'mong').seg([0, -H1 - H2], [W, -H1 - H2], 'mong').seg([x0, 0], [x0, -(H1 + H2 + H3)], 'mong');
  f.lab('x', [0.8, -H1 / 2], { at: [0.8, -H1 / 2] }); f.lab("f'(x)", [0.8, -H1 - H2 / 2], { at: [0.8, -H1 - H2 / 2] }); f.lab('f(x)', [0.8, -H1 - H2 - H3 / 2], { at: [0.8, -H1 - H2 - H3 / 2] });
  xs.forEach((t, i) => f.lab(t, [X(i), -H1 / 2], { at: [X(i), -H1 / 2], up: 1 }));
  dau.forEach((d, i) => f.lab(d === '+' ? '+' : '−', [(X(i) + X(i + 1)) / 2, -H1 - H2 / 2], { at: [(X(i) + X(i + 1)) / 2, -H1 - H2 / 2], up: 1 }));
  (ze || []).forEach(i => f.lab('0', [X(i), -H1 - H2 / 2], { at: [X(i), -H1 - H2 / 2], up: 1 }));
  const yT = -H1 - H2 - 0.32, yB = -H1 - H2 - H3 + 0.32, pts = [];
  vals.forEach((v, i) => { const xx = X(i);
    if (v.tr) { f.seg([xx - 0.05, -H1], [xx - 0.05, -(H1 + H2 + H3)], 'mong'); f.seg([xx + 0.05, -H1], [xx + 0.05, -(H1 + H2 + H3)], 'mong');
      const a = [xx - 0.42, v.tr.y === 'top' ? yT : yB], b = [xx + 0.42, v.ph.y === 'top' ? yT : yB]; f.lab(v.tr.v, a, { at: a, up: 1 }); f.lab(v.ph.v, b, { at: b, up: 1 }); pts.push([a, b]); }
    else { const xx2 = i === 0 ? xx + 0.05 : i === vals.length - 1 ? xx - 0.05 : xx; const a = [xx2, v.y === 'top' ? yT : yB]; f.lab(v.v, a, { at: a, up: 1 }); pts.push([a, a]); } });
  for (let i = 0; i + 1 < pts.length; i++) { const a = pts[i][1], b = pts[i + 1][0]; const dx = b[0] - a[0], dy = b[1] - a[1], L = Math.hypot(dx, dy), u = [dx / L, dy / L];
    f.arrow([a[0] + u[0] * 0.7, a[1] + u[1] * 0.5], [b[0] - u[0] * 0.7, b[1] - u[1] * 0.5], 'truc'); }
  return f.svg(); }
// Lập phương ABCD.A'B'C'D' (A sau trái, B sau phải, C trước phải, D trước trái)
function lapPhuong() { const f = new Fig(), s = 2.6; const P = { A: [0, 1, 0], B: [1, 1, 0], C: [1, 0, 0], D: [0, 0, 0] };
  const p = (q, z) => pr3([q[0] * s, q[1] * s, z * s]); const V = {}; Object.keys(P).forEach(k => { V[k] = p(P[k], 0); V[k + "'"] = p(P[k], 1); });
  [['A', 'B'], ['A', 'D'], ['A', "A'"]].forEach(([u, v]) => f.seg(V[u], V[v], 'khuat'));
  [['B', 'C'], ['C', 'D'], ['B', "B'"], ['C', "C'"], ['D', "D'"], ["A'", "B'"], ["B'", "C'"], ["C'", "D'"], ["D'", "A'"]].forEach(([u, v]) => f.seg(V[u], V[v], 'thay'));
  Object.keys(V).forEach(k => f.lab(k, V[k])); return f.svg(); }
module.exports = { bbt, lapPhuong };

});
__def("mau_A.js",function(module,exports,require){
// ĐỀ A: Bộ đề thi thử TN THPT 2027 – GV Phan Nhật Linh (trang 3–6, gồm Phần II và III)
const { L, fmt, fr, frt, poly, lgKho, D, Fig, pr3 } = require('./lib.js');
const NG = 'Bộ đề thi thử TN THPT 2027 – GV Phan Nhật Linh';
const M = [];

// ---------- A-II1: f(x) = sin2x − x (+ biến thể) ----------
M.push({ id: 'A-II1', lop: 12, dang: '12.1.1', muc: 'TH', loai: 'DS', gen(R, goc) {
  const T = goc ? 0 : R.pick([0, 1, 2]), b = goc ? 0 : R.pick([0, 0, 1, -1]);
  const V = [
    { f: L`\sin 2x-x`, fp: L`2\cos 2x-1`, fpS: L`2\cos 2x+1`, al: Math.PI / 6, alS: L`\dfrac{\pi}{6}`, T: Math.PI / 2, TS: L`\dfrac{\pi}{2}`, F: x => Math.sin(2 * x) - x, eq: L`\cos 2x=\dfrac12`, fal: L`\dfrac{\sqrt3}{2}-\dfrac{\pi}{6}`, ends: [L`\dfrac{\pi}{2}`, L`-\dfrac{\pi}{2}`], endV: [Math.PI / 2, -Math.PI / 2] },
    { f: L`2\sin x-x`, fp: L`2\cos x-1`, fpS: L`2\cos x+1`, al: Math.PI / 3, alS: L`\dfrac{\pi}{3}`, T: Math.PI, TS: L`\pi`, F: x => 2 * Math.sin(x) - x, eq: L`\cos x=\dfrac12`, fal: L`\sqrt3-\dfrac{\pi}{3}`, ends: [L`\pi`, L`-\pi`], endV: [Math.PI, -Math.PI] },
    { f: L`\sin 2x+x`, fp: L`2\cos 2x+1`, fpS: L`2\cos 2x-1`, al: Math.PI / 3, alS: L`\dfrac{\pi}{3}`, T: Math.PI / 2, TS: L`\dfrac{\pi}{2}`, F: x => Math.sin(2 * x) + x, eq: L`\cos 2x=-\dfrac12`, fal: L`\dfrac{\sqrt3}{2}+\dfrac{\pi}{3}`, ends: [L`-\dfrac{\pi}{2}`, L`\dfrac{\pi}{2}`], endV: [-Math.PI / 2, Math.PI / 2] }][T];
  const F = x => V.F(x) + b, bs = b ? (b > 0 ? '+' + b : '' + b) : '';
  const fS = V.f + bs;
  // a) đạo hàm
  const aDung = goc ? true : R.pick([true, false]);
  // b) đơn điệu trên (−α;α): thực tế đồng biến
  const bClaim = goc ? 'nghịch' : R.pick(['nghịch', 'đồng']); const bDung = bClaim === 'đồng';
  // c) GTLN trên [−T;T]
  const cand = [-V.T, -V.al, V.al, V.T].map(F), mx = Math.max(...cand), falV = F(V.al), cDung = Math.abs(mx - falV) < 1e-9;
  // d) số nghiệm f(x)=0 trên [−T;T]
  let n = 0; const N = 200000; let prev = F(-V.T); if (Math.abs(prev) < 1e-12) n++;
  for (let i = 1; i <= N; i++) { const x = -V.T + 2 * V.T * i / N, v = F(x); if (Math.abs(v) < 1e-12) { n++; prev = v; continue; } if (prev * v < 0 && Math.abs(prev) > 1e-12) n++; prev = v; }
  const kClaim = goc ? 3 : (R.pick([true, false]) ? n : n + R.pick([1, -1 + (n > 1 ? 0 : 2)]));
  const dDung = kClaim === n;
  const maxS = cDung ? V.fal + bs : (T === 0 ? L`\dfrac{\pi}{2}` : L`\pi`) + bs;
  const y = [L`Đạo hàm của hàm số đã cho là $f'(x)=${aDung ? V.fp : V.fpS}$ với mọi $x\in\mathbb{R}$.`,
    L`Hàm số $y=f(x)$ ${bClaim} biến trên khoảng $\left(-${V.alS};${V.alS}\right)$.`,
    L`Giá trị lớn nhất của hàm số $y=f(x)$ trên đoạn $\left[-${V.TS};${V.TS}\right]$ bằng $${V.fal}${bs}$.`,
    L`Phương trình $f(x)=0$ có đúng ${kClaim} nghiệm thực phân biệt thuộc đoạn $\left[-${V.TS};${V.TS}\right]$.`];
  const dap = [aDung, bDung, cDung, dDung].map(v => v ? 'Đ' : 'S').join('');
  const pt = L`Tính $f'(x)$, giải $f'(x)=0$ trên đoạn đang xét, lập bảng biến thiên rồi đọc đơn điệu, GTLN và số nghiệm.`;
  const steps = [
    { lab: 'a) ', s: L`$f'(x)=${V.fp}$. Vậy ý a) ${aDung ? 'Đúng' : 'Sai'}.`, d: D(L`$(\sin u)'=u'\cos u$, $(x)'=1$.`, 'Đạo hàm từng hạng tử rồi cộng lại.', [L`$f'(x)=${V.fp}$`, aDung ? 'Trùng với biểu thức trong ý a).' : L`Ý a) ghi $${V.fpS}$ là sai dấu.`]) },
    { lab: 'b) ', s: L`$f'(x)=0\iff ${V.eq}$; trên $\left(-${V.alS};${V.alS}\right)$ có $f'(x)>0$ nên hàm số đồng biến. Ý b) ${bDung ? 'Đúng' : 'Sai'}.`, d: D(L`$f'(x)>0$ trên khoảng $K$ thì $f$ đồng biến trên $K$.`, L`Xét dấu $f'$ tại một điểm trong khoảng, ví dụ $x=0$.`, [L`$f'(0)=${T === 1 ? '2-1=1' : T === 0 ? '2-1=1' : '2+1=3'}>0$ và $f'$ chỉ đổi dấu tại $x=\pm${V.alS}$.`, L`Vậy $f$ đồng biến trên $\left(-${V.alS};${V.alS}\right)$.`]) },
    { lab: 'c) ', s: L`Trên $\left[-${V.TS};${V.TS}\right]$: $f'(x)=0\iff x=\pm${V.alS}$. So sánh $f(\pm${V.TS})$, $f(\pm${V.alS})$ được GTLN là $${maxS}$. Ý c) ${cDung ? 'Đúng' : 'Sai'}.`, d: D('GTLN trên đoạn là số lớn nhất trong các giá trị tại hai đầu mút và tại các điểm tới hạn.', 'Tính 4 giá trị rồi so sánh (dùng máy tính).', [L`$f(${V.alS})=${V.fal}${bs}\approx ${fmt(F(V.al), 3)}$; $f(-${V.alS})\approx ${fmt(F(-V.al), 3)}$`, L`$f(${V.TS})\approx ${fmt(F(V.T), 3)}$; $f(-${V.TS})\approx ${fmt(F(-V.T), 3)}$`, L`Lớn nhất: $\approx ${fmt(mx, 3)}$.`]) },
    { lab: 'd) ', s: L`Từ bảng biến thiên, đồ thị cắt trục hoành tại ${n} điểm thuộc đoạn. Ý d) ${dDung ? 'Đúng' : 'Sai'}.`, d: D('Hàm liên tục, đơn điệu trên một đoạn và đổi dấu ở hai đầu thì có đúng 1 nghiệm trên đoạn đó.', 'Xét từng khoảng đơn điệu và dấu của $f$ ở hai đầu.', [L`Trên mỗi khoảng đơn điệu đếm số lần $f$ đổi dấu.`, L`Tổng cộng có ${n} nghiệm.`]) }];
  return { q: L`Cho hàm số $y=f(x)=${fS}$.`, y, dap, steps, pt, kl: dap.split('').map((c, i) => 'abcd'[i] + ') ' + (c === 'Đ' ? 'Đúng' : 'Sai')).join('; ') + '.', gy: L`Tính $f'(x)$ rồi lập bảng biến thiên trên đoạn đã cho.`, kt: L`$(\sin u)'=u'\cos u$; GTLN trên đoạn: so sánh giá trị tại đầu mút và điểm tới hạn.` };
} });

// ---------- A-II2: Bayes – giao hàng trễ ----------
M.push({ id: 'A-II2', lop: 12, dang: '12.19.2', muc: 'TH', loai: 'DS', gen(R, goc) {
  let p1, r1, r2; if (goc) { p1 = 60; r1 = 4; r2 = 9; } else { do { p1 = R.pick([50, 55, 60, 65, 70, 75]); r1 = R.i(2, 8); r2 = R.i(3, 12); } while (r1 === r2); }
  const p2 = 100 - p1, a = p1 * r1 / 1e4, b = p2 * r2 / 1e4, T = a + b, cTrue = a / T, dTrue = p2 * (100 - r2) / 1e4 / (1 - T);
  const thr = Math.floor(dTrue * 100) / 100, dDung = dTrue > thr; // luôn đúng
  const y = [L`Xác suất để đơn hàng được chọn do đối tác I giao và bị giao trễ bằng $${fmt(a)}$.`, L`Xác suất để đơn hàng được chọn bị giao trễ bằng $${fmt(T)}$.`,
    L`Biết rằng đơn hàng được chọn bị giao trễ, xác suất để đơn hàng đó do đối tác I giao bằng $${fmt(p1 / 100)}$.`, L`Biết rằng đơn hàng được chọn được giao đúng hẹn, xác suất để đơn hàng đó do đối tác II giao lớn hơn $${fmt(thr)}$.`];
  const cD = Math.abs(cTrue - p1 / 100) < 1e-12, dap = ['Đ', 'Đ', cD ? 'Đ' : 'S', dDung ? 'Đ' : 'S'].join('');
  const steps = [
    { lab: 'a) ', s: L`$P(I\cap T)=P(I)\cdot P(T\mid I)=${fmt(p1 / 100)}\cdot ${fmt(r1 / 100)}=${fmt(a)}$. Đúng.`, d: D(L`$P(A\cap B)=P(A)\cdot P(B\mid A)$.`, L`$A$: do đối tác I giao; $B$: giao trễ.`, [L`$${fmt(p1 / 100)}\cdot ${fmt(r1 / 100)}=${fmt(a)}$`]) },
    { lab: 'b) ', s: L`$P(T)=${fmt(p1 / 100)}\cdot ${fmt(r1 / 100)}+${fmt(p2 / 100)}\cdot ${fmt(r2 / 100)}=${fmt(T)}$. Đúng.`, d: D(L`Xác suất toàn phần: $P(B)=P(A)P(B\mid A)+P(\overline A)P(B\mid\overline A)$.`, 'Hai đối tác là hệ đầy đủ.', [L`$${fmt(a)}+${fmt(b)}=${fmt(T)}$`]) },
    { lab: 'c) ', s: L`$P(I\mid T)=\dfrac{${fmt(a)}}{${fmt(T)}}=${fr(Math.round(a * 1e4), Math.round(T * 1e4))}\ne ${fmt(p1 / 100)}$. Sai.`, d: D(L`Bayes: $P(A\mid B)=\dfrac{P(A\cap B)}{P(B)}$.`, 'Lấy kết quả ý a chia kết quả ý b.', [L`$\dfrac{${fmt(a)}}{${fmt(T)}}\approx ${fmt(cTrue, 4)}$`]) },
    { lab: 'd) ', s: L`$P(II\mid\overline T)=\dfrac{${fmt(p2 / 100)}\cdot ${fmt(1 - r2 / 100)}}{1-${fmt(T)}}\approx ${fmt(dTrue, 4)}>${fmt(thr)}$. Đúng.`, d: D(L`$P(A\mid\overline B)=\dfrac{P(A)P(\overline B\mid A)}{P(\overline B)}$, $P(\overline B)=1-P(B)$.`, 'Đơn đúng hẹn của đối tác II chiếm tỉ lệ $1-$ tỉ lệ trễ.', [L`Tử: $${fmt(p2 / 100)}\cdot ${fmt(1 - r2 / 100)}=${fmt(p2 * (100 - r2) / 1e4)}$`, L`Mẫu: $1-${fmt(T)}=${fmt(1 - T)}$`, L`Thương $\approx ${fmt(dTrue, 4)}$`]) }];
  return { q: L`Một công ty thương mại điện tử sử dụng hai đơn vị vận chuyển là đối tác I và đối tác II để giao các đơn hàng trong nội thành. Thống kê cho thấy đối tác I đảm nhận $${p1}\%$ tổng số đơn hàng, đối tác II đảm nhận $${p2}\%$ tổng số đơn hàng. Tỉ lệ đơn hàng bị giao trễ của đối tác I là $${r1}\%$ và của đối tác II là $${r2}\%$. Chọn ngẫu nhiên một đơn hàng của công ty trong ngày.`, y, dap, steps, pt: 'Gọi $I$, $II$ là biến cố đơn do đối tác I, II giao; $T$ là biến cố đơn bị giao trễ. Dùng công thức nhân, xác suất toàn phần và Bayes.', kl: 'a) Đúng; b) Đúng; c) ' + (cD ? 'Đúng' : 'Sai') + '; d) Đúng.', gy: 'Vẽ sơ đồ cây: nhánh đối tác rồi nhánh trễ / đúng hẹn.', kt: L`$P(B)=\sum P(A_i)P(B\mid A_i)$; $P(A_i\mid B)=\dfrac{P(A_i)P(B\mid A_i)}{P(B)}$.` };
} });

// ---------- A-II3: V'(t) = 3(t−a)(t−b) ----------
M.push({ id: 'A-II3', lop: 12, dang: '12.12.6', muc: 'VD', loai: 'DS', gen(R, goc) {
  let a, b, T, V0, s; for (;;) { if (goc) { a = 2; b = 6; T = 9; V0 = 50; s = 4; } else { a = R.i(1, 4); b = a + 2 * R.i(2, 3); T = b + R.i(1, 3); V0 = R.pick([40, 50, 60, 80, 100]); s = R.i(a + 1, b - 1); }
    const V = t => t ** 3 - 1.5 * (a + b) * t * t + 3 * a * b * t + V0, vals = [0, a, b, T].map(V); if (Math.min(...vals) > 5 || goc) break; }
  const c2 = 1.5 * (a + b), c1 = 3 * a * b, V = t => t ** 3 - c2 * t * t + c1 * t + V0, vals = [0, a, b, T].map(V), vmax = Math.max(...vals), vmin = Math.min(...vals);
  const tong = (V(a) - V(0)) + (V(a) - V(b)) + (V(T) - V(b)), net = V(T) - V(0);
  const vp = poly([3, -3 * (a + b), 3 * a * b], 't'), vS = poly([1, -c2, c1, V0], 't');
  const y = [L`Hàm số $V(t)$ là một nguyên hàm của hàm số $V'(t)$ trên đoạn $[0;${T}]$ và được xác định bởi công thức $V(t)=${vS}$.`,
    L`Thể tích nhiên liệu có trong bồn tại thời điểm $t=${s}$ giờ bằng $\displaystyle\int_0^{${s}}V'(t)\,\mathrm dt=${fmt(V(s) - V0)}\ \text{m}^3$.`,
    L`Trong suốt ca vận hành ${T} giờ, thể tích nhiên liệu lớn nhất có trong bồn bằng $${fmt(vmax)}\ \text{m}^3$ và thể tích nhiên liệu nhỏ nhất có trong bồn bằng $${fmt(vmin)}\ \text{m}^3$.`,
    L`Tổng thể tích nhiên liệu đã đi qua hệ thống van bơm (gồm cả lượng nạp vào bồn và lượng cấp ra khỏi bồn) trong suốt ca vận hành ${T} giờ bằng $${fmt(net)}\ \text{m}^3$.`];
  const steps = [
    { lab: 'a) ', s: L`$V(t)=\displaystyle\int(${vp})\,\mathrm dt=${poly([1, -c2, c1], 't')}+C$, $V(0)=${V0}\Rightarrow C=${V0}$. Đúng.`, d: D(L`$\int t^n\,\mathrm dt=\dfrac{t^{n+1}}{n+1}+C$.`, L`Nguyên hàm từng hạng tử rồi dùng $V(0)=${V0}$ để tìm $C$.`, [L`$V(t)=${vS}$`]) },
    { lab: 'b) ', s: L`$V(${s})=V(0)+\displaystyle\int_0^{${s}}V'(t)\,\mathrm dt=${V0}+${fmt(V(s) - V0)}=${fmt(V(s))}\ne ${fmt(V(s) - V0)}$. Sai.`, d: D(L`$\int_0^{s}V'(t)\,\mathrm dt=V(s)-V(0)$ là lượng THAY ĐỔI, chưa phải thể tích.`, 'Phải cộng thêm thể tích ban đầu.', [L`$V(${s})=${fmt(V(s))}\ \text{m}^3$`]) },
    { lab: 'c) ', s: L`$V'(t)=0\iff t=${a}$ hoặc $t=${b}$. $V(0)=${V0}$, $V(${a})=${fmt(V(a))}$, $V(${b})=${fmt(V(b))}$, $V(${T})=${fmt(V(T))}$. Lớn nhất $${fmt(vmax)}$, nhỏ nhất $${fmt(vmin)}$. Đúng.`, d: D('GTLN, GTNN trên đoạn: so sánh giá trị tại hai đầu mút và các điểm tới hạn.', L`Giải $3(t-${a})(t-${b})=0$.`, [L`Bốn giá trị: $${V0};\ ${fmt(V(a))};\ ${fmt(V(b))};\ ${fmt(V(T))}$`]) },
    { lab: 'd) ', s: L`Tổng lượng qua van $=\displaystyle\int_0^{${T}}|V'(t)|\,\mathrm dt=${fmt(V(a) - V(0))}+${fmt(V(a) - V(b))}+${fmt(V(T) - V(b))}=${fmt(tong)}\ne ${fmt(net)}$. Sai.`, d: D(L`Lượng chảy qua van (cả nạp và cấp) là $\int|V'(t)|\,\mathrm dt$, khác lượng thay đổi $\int V'(t)\,\mathrm dt$.`, 'Tách đoạn theo dấu của $V\'(t)$.', [L`$[0;${a}]$: nạp $${fmt(V(a) - V(0))}$; $[${a};${b}]$: cấp $${fmt(V(a) - V(b))}$; $[${b};${T}]$: nạp $${fmt(V(T) - V(b))}$`]) }];
  return { q: L`Một bồn chứa nhiên liệu tại một kho trung chuyển ban đầu (tại thời điểm $t=0$ giờ) có sẵn $${V0}\ \text{m}^3$ nhiên liệu. Trong một ca vận hành kéo dài ${T} giờ liên tiếp ($0\le t\le ${T}$), hệ thống van bơm tự động hoạt động để điều tiết lượng nhiên liệu trong bồn. Gọi $V(t)$ (đơn vị: $\text{m}^3$) là thể tích nhiên liệu có trong bồn tại thời điểm $t$ (giờ). Biết tốc độ biến thiên thể tích nhiên liệu trong bồn tại thời điểm $t$ được cho bởi công thức: $V'(t)=${vp}$ ($\text{m}^3$/giờ), $t\in[0;${T}]$, trong đó khi $V'(t)>0$ hệ thống nạp thêm nhiên liệu vào bồn với lưu lượng $V'(t)$ và khi $V'(t)<0$ hệ thống cấp nhiên liệu ra khỏi bồn với lưu lượng $-V'(t)$.`, y, dap: 'ĐSĐS', steps, pt: L`$V$ là nguyên hàm của $V'$ với $V(0)=${V0}$; phân biệt lượng thay đổi $\int V'$ với tổng lượng qua van $\int|V'|$.`, kl: 'a) Đúng; b) Sai; c) Đúng; d) Sai.', gy: L`Tìm $V(t)$ trước, sau đó xét dấu $V'(t)$.`, kt: L`$\int_a^b V'(t)\,\mathrm dt=V(b)-V(a)$; tổng lượng qua van $=\int|V'(t)|\,\mathrm dt$.` };
} });

// ---------- A-II4: tua-bin gió ----------
function figTurbin() { const f = new Fig(); const O = [0, 0], I = [0, 3.2];
  f.fill([[-1.6, -0.6], [2.6, -0.6], [3.6, 0.9], [-0.6, 0.9]], '#eef3f8', 1); f.line([[-1.6, -0.6], [2.6, -0.6], [3.6, 0.9], [-0.6, 0.9], [-1.6, -0.6]], 'mong');
  f.arrow([0, 0], [0, 4.9]); f.arrow([0, 0], [3.4, -0.5]); f.arrow([0, 0], [1.2, 1.4]);
  f.line([[0.05, 0], [0.05, 3.2]], 'thay'); f.line([[-0.05, 0], [-0.05, 3.2]], 'thay');
  f.curve(t => [0.8 * Math.cos(t), 3.2 + 1.5 * Math.sin(t)], 0, 2 * Math.PI, 'khuat');
  const M1 = [0, 4.7], M2 = [0.8 * Math.cos(7 * Math.PI / 6), 3.2 + 1.5 * Math.sin(7 * Math.PI / 6)], M3 = [0.8 * Math.cos(-Math.PI / 6), 3.2 + 1.5 * Math.sin(-Math.PI / 6)];
  [M1, M2, M3].forEach(m => f.seg(I, m, 'thay')); [I, M1, M2, M3, O].forEach(p => f.dot(p));
  const K = [2.4, 0.3]; f.seg([2.4, -0.1], K, 'thay'); f.dot(K);
  f.lab('O', O).lab('I', I, { pref: 180 }).lab('M_1', M1, { pref: 0 }).lab('M_2', M2).lab('M_3', M3).lab('K', K).lab('z', [0, 4.9], { pref: 160 }).lab('x', [3.4, -0.5]).lab('y', [1.2, 1.4]).lab('(C)', [0.8 * Math.cos(0.6), 3.2 + 1.5 * Math.sin(0.6)], { up: 1 });
  return f.svg(); }
M.push({ id: 'A-II4', lop: 12, dang: '12.14.8', muc: 'VDC', loai: 'DS', gen(R, goc) {
  const C = goc ? 0 : R.pick([1, 2]);
  const P = [{ n: [3, -4, 0], u: [4, 3, 0], s: 8, h: 50, zK: 20, m: 3, R: 30 }, { n: [3, -4, 0], u: [4, 3, 0], s: 6, h: 60, zK: 20, m: 3, R: 30 }, { n: [4, 3, 0], u: [3, -4, 0], s: 8, h: 55, zK: 25, m: -3, R: 30 }][C];
  const H = [P.u[0] * P.s, P.u[1] * P.s, P.zK], K = [H[0] + P.m * P.n[0], H[1] + P.m * P.n[1], P.zK], d = Math.abs(P.m) * 5;
  const IH = [H[0], H[1], P.zK - P.h], L1 = Math.hypot(...IH), IK = [K[0], K[1], P.zK - P.h], LK = Math.hypot(...IK), goc1 = Math.asin(d / LK) * 180 / Math.PI;
  const thr = Math.ceil(goc1) + 1, kmin = Math.hypot(d, L1 - P.R), hM = P.h + P.R / L1 * (P.zK - P.h);
  const nS = `${P.n[0]};${P.n[1]};0`, pS = (P.n[0] + 'x' + (P.n[1] < 0 ? '' : '+') + P.n[1] + 'y').replace('+-', '-');
  const y = [L`Phương trình mặt phẳng $(P)$ chứa quỹ đạo quay của ba đầu cánh quạt là $${pS}=0$ và khoảng cách từ trạm ra-đa $K$ đến mặt phẳng $(P)$ bằng $${d}$ m.`,
    L`Tại mọi thời điểm khi tua-bin đang quay, khoảng cách giữa hai đầu cánh quạt bất kì luôn bằng $${P.R}\sqrt3$ m, đồng thời tổng các vectơ $\overrightarrow{OM_1}+\overrightarrow{OM_2}+\overrightarrow{OM_3}=(0;0;${3 * P.h})$.`,
    L`Hình chiếu vuông góc của trạm ra-đa $K$ lên mặt phẳng $(P)$ là điểm $H(${H.join(';')})$ và góc giữa đường thẳng $IK$ với mặt phẳng $(P)$ lớn hơn $${thr}^\circ$.`,
    L`Trong quá trình tua-bin quay, khoảng cách ngắn nhất từ một đầu cánh quạt đến trạm ra-đa $K$ bằng $${fmt(kmin)}$ m, đạt được khi đầu cánh quạt đó ở độ cao $${fmt(hM)}$ m so với mặt đất.`];
  const steps = [
    { lab: 'a) ', s: L`$(P)$ qua $O$, $I$ và nhận $\vec n=(${nS})$ làm vectơ pháp tuyến: $${pS}=0$. $d(K,(P))=\dfrac{|${P.n[0]}\cdot${K[0]}${P.n[1] < 0 ? '' : '+'}${P.n[1]}\cdot${K[1]}|}{5}=${d}$. Đúng.`, d: D(L`Mặt phẳng qua $M_0$ có VTPT $(a;b;c)$: $a(x-x_0)+b(y-y_0)+c(z-z_0)=0$; $d(M,(P))=\dfrac{|ax_M+by_M+cz_M+d|}{\sqrt{a^2+b^2+c^2}}$.`, 'Mặt phẳng quay vuông góc hướng gió nên VTPT là vectơ hướng gió; qua $I(0;0;' + P.h + ')$.', [L`$${pS}=0$`, L`Khoảng cách $=${d}$ m`]) },
    { lab: 'b) ', s: L`Ba đầu cánh tạo tam giác đều nội tiếp đường tròn bán kính $${P.R}$ nên cạnh $=${P.R}\sqrt3$; $\overrightarrow{IM_1}+\overrightarrow{IM_2}+\overrightarrow{IM_3}=\vec0$ nên tổng $=3\overrightarrow{OI}=(0;0;${3 * P.h})$. Đúng.`, d: D(L`Tam giác đều cạnh $a$ có bán kính ngoại tiếp $R=\dfrac{a}{\sqrt3}$; $I$ là trọng tâm.`, 'Chèn điểm $I$ vào từng vectơ.', [L`$\overrightarrow{OM_k}=\overrightarrow{OI}+\overrightarrow{IM_k}$`, L`Tổng $=3\overrightarrow{OI}$`]) },
    { lab: 'c) ', s: L`$H=K-t\vec n$ với $t=\dfrac{${P.m * 25}}{25}=${P.m}$ được $H(${H.join(';')})$. $\sin\varphi=\dfrac{d(K,(P))}{IK}=\dfrac{${d}}{\sqrt{${IK.map(v => v * v).reduce((p, q) => p + q)}}}$ nên $\varphi\approx${fmt(goc1, 2)}^\circ<${thr}^\circ$. Sai.`, d: D(L`Góc giữa đường thẳng và mặt phẳng: $\sin\varphi=\dfrac{d(K,(P))}{IK}$ với $I\in(P)$.`, 'Tính $IK$ từ toạ độ.', [L`$IK\approx ${fmt(LK, 3)}$`, L`$\varphi\approx ${fmt(goc1, 2)}^\circ$`]) },
    { lab: 'd) ', s: L`$IH=${fmt(L1)}$. Đầu cánh gần $K$ nhất là $M$ trên tia $IH$, $IM=${P.R}$, $MH=${fmt(L1 - P.R)}$: $KM=\sqrt{${d}^2+${fmt(L1 - P.R)}^2}=${fmt(kmin)}$; độ cao $z_M=${fmt(hM)}$. Đúng.`, d: D(L`$KM^2=KH^2+HM^2$ (vì $KH\perp(P)$); $HM$ nhỏ nhất khi $M$ thuộc tia $IH$.`, 'Mọi đầu cánh nằm trên đường tròn tâm $I$ bán kính ' + P.R + ' trong $(P)$.', [L`$HM_{\min}=IH-${P.R}=${fmt(L1 - P.R)}$`, L`$z_M=${P.h}+\dfrac{${P.R}}{${fmt(L1)}}\cdot(${P.zK}-${P.h})=${fmt(hM)}$`]) }];
  return { q: L`Trong không gian với hệ trục tọa độ $Oxyz$ (đơn vị trên mỗi trục là mét, mặt phẳng $(Oxy)$ trùng với mặt đất và trục $Oz$ hướng thẳng đứng lên trên), một trụ tua-bin điện gió được dựng thẳng đứng với chân trụ đặt tại gốc tọa độ $O(0;0;0)$ và tâm trục quay cánh quạt đặt tại đỉnh trụ $I(0;0;${P.h})$. Tua-bin gồm ba cánh quạt giống hệt nhau $IM_1$, $IM_2$, $IM_3$ (mỗi cánh dài $${P.R}$ m, đôi một tạo với nhau một góc $120^\circ$) quay đều trong mặt phẳng thẳng đứng $(P)$ đi qua $I$ và vuông góc với hướng gió có vectơ chỉ phương $\vec n=(${nS})$. Để bảo vệ động vật hoang dã, ban quản lý lắp đặt một trạm ra-đa cảnh báo chim di cư tại đỉnh cột quan sát ở vị trí $K(${K.join(';')})$ (tham khảo hình vẽ).`, y, dap: 'ĐĐSĐ', steps, pt: L`$(P)$ có VTPT là vectơ hướng gió; đầu cánh chạy trên đường tròn tâm $I$ bán kính ${P.R}$ nằm trong $(P)$; dùng hình chiếu $H$ của $K$ lên $(P)$.`, kl: 'a) Đúng; b) Đúng; c) Sai; d) Đúng.', gy: 'Tìm hình chiếu $H$ của $K$ lên $(P)$ rồi xét tam giác vuông $KHM$.', kt: L`$d(M,(P))=\dfrac{|ax+by+cz+d|}{\sqrt{a^2+b^2+c^2}}$; $\sin(d,(P))=\dfrac{d(K,(P))}{IK}$.`, figDe: figTurbin() };
} });

// ---------- A-III1: lợi nhuận lớn nhất ----------
M.push({ id: 'A-III1', lop: 12, dang: '12.5.2', muc: 'VD', loai: 'TLN', gen(R, goc) {
  let x0, r, c, g, A, be, de, Lx; for (;;) { if (goc) { x0 = 20; r = -4; c = 3; g = 360; de = 500; } else { x0 = R.pick([10, 12, 14, 16, 18, 20, 22, 24]); r = -R.pick([2, 4, 6, 8]); c = R.pick([2, 3, 4, 5]); g = R.pick([200, 240, 280, 300, 320, 360]); de = R.pick([300, 400, 500, 600, 800]); }
    if ((x0 + r) % 2) { if (goc) break; continue; } be = c + 1.5 * (x0 + r); A = g - 3 * x0 * r; Lx = -(x0 ** 3) + (be - c) * x0 * x0 + (A - g) * x0 - de;
    if (goc) break; if (Lx > 0 && Lx % 100 === 0 && A - 30 * c > 0 && Number.isInteger(be) && Lx < 1e5) break; de += (Lx % 100 + 100) % 100; Lx = -(x0 ** 3) + (be - c) * x0 * x0 + (A - g) * x0 - de; if (Lx > 0 && Lx % 100 === 0 && A - 30 * c > 0 && Number.isInteger(be) && Lx < 1e5) break; }
  const ans = fmt(Lx / 1000), Cs = poly([1, -be, g, de]), Ls = poly([-1, be - c, A - g, -de]);
  const steps = [
    { s: L`Lợi nhuận: $L(x)=x\,p(x)-C(x)=x(${A}-${c}x)-(${Cs})=${Ls}$ (nghìn đồng).`, d: D('Lợi nhuận = doanh thu − chi phí; doanh thu = số sản phẩm × giá bán.', 'Nhân rồi gộp các hạng tử cùng bậc.', [L`$x(${A}-${c}x)=${poly([-c, A, 0])}$`, L`$L(x)=${Ls}$`]) },
    { s: L`$L'(x)=${poly([-3, 2 * (be - c), A - g])}=0\iff x=${x0}$ (nhận) hoặc $x=${r}$ (loại).`, d: D(L`$(x^n)'=nx^{n-1}$.`, 'Giải phương trình bậc hai $L\'(x)=0$.', [L`$-3(x-${x0})(x+${-r})=0$`]) },
    { s: L`$L'(x)>0$ trên $[1;${x0})$, $L'(x)<0$ trên $(${x0};30]$ nên $L$ lớn nhất tại $x=${x0}$: $L(${x0})=${Lx}$ nghìn đồng $=${ans}$ triệu đồng.`, d: D('Hàm đổi dấu đạo hàm từ + sang − tại $x_0$ thì đạt cực đại (và GTLN trên đoạn nếu là cực trị duy nhất).', 'Thay $x=' + x0 + '$ vào $L(x)$.', [L`$L(${x0})=${Lx}$`]) }];
  return { q: L`Một cơ sở sản xuất và tiêu thụ hết $x$ sản phẩm mỗi ngày ($x\in\mathbb N^*$, $1\le x\le 30$). Biết rằng giá bán mỗi sản phẩm được xác định bởi công thức $p(x)=${A}-${c}x$ (nghìn đồng) và tổng chi phí sản xuất $x$ sản phẩm là $C(x)=${Cs}$ (nghìn đồng). Hỏi lợi nhuận lớn nhất mà cơ sở có thể thu được trong một ngày là bao nhiêu triệu đồng?`, a: ans, steps, kl: L`Lợi nhuận lớn nhất là $${ans}$ triệu đồng.`, gy: 'Lập hàm lợi nhuận rồi khảo sát trên $[1;30]$.', kt: 'Lợi nhuận = doanh thu − chi phí; GTLN trên đoạn dùng đạo hàm.' };
} });

// ---------- A-III2: khoảng cách SD và BC (hình thang vuông) ----------
function figThangVuong() { const P = { A: [0, 0, 0], B: [5, 0, 0], C: [2.5, 2.6, 0], D: [0, 2.6, 0], S: [0, 0, 3.8], E: [2.5, 0, 0] };
  const p = k => pr3(P[k], 0.5); const f = new Fig(); const Kq = pr3([1.25, 1.3, 0], 0.5); const Hq = [p('S')[0] + (Kq[0] - p('S')[0]) * 0.8, p('S')[1] + (Kq[1] - p('S')[1]) * 0.8];
  f.fill([p('S'), p('D'), p('E')], '#22D1FD', 0.25);
  f.seg(p('A'), p('B'), 'thay').seg(p('B'), p('C'), 'thay').seg(p('S'), p('B'), 'thay').seg(p('S'), p('C'), 'thay').seg(p('S'), p('A'), 'thay').seg(p('S'), p('E'), 'thay');
  f.seg(p('A'), p('D'), 'khuat').seg(p('D'), p('C'), 'khuat').seg(p('S'), p('D'), 'khuat').seg(p('D'), p('E'), 'khuat').seg(p('A'), Kq, 'khuat').seg(p('S'), Kq, 'khuat').seg(p('A'), Hq, 'khuat');
  ['A', 'B', 'C', 'D', 'S'].forEach(k => f.lab(k, p(k))); f.dot(p('E')).lab('E', p('E')); f.dot(Kq).lab('K', Kq); f.dot(Hq).lab('H', Hq);
  return f.svg(); }
M.push({ id: 'A-III2', lop: 11, dang: '11.26.3', muc: 'VD', loai: 'TLN', gen(R, goc) {
  const a = goc ? 3 : R.pick([2, 3, 4, 5, 6]), g = goc ? 45 : R.pick([30, 45, 60]);
  const SA = g === 45 ? 2 * a : g === 60 ? 2 * a * Math.sqrt(3) : 2 * a / Math.sqrt(3);
  const h = 1 / Math.sqrt(1 / SA ** 2 + 2 / a ** 2), ex = Math.abs(h - Math.round(h)) < 1e-9, ans = ex ? '' + Math.round(h) : fmt(Math.round(h * 100) / 100);
  const SAs = g === 45 ? `${2 * a}` : g === 60 ? `${2 * a}\\sqrt3` : `\\dfrac{${2 * a}}{\\sqrt3}`, tg = g === 45 ? '1' : g === 60 ? '\\sqrt3' : '\\dfrac{1}{\\sqrt3}';
  const steps = [
    { s: L`Gọi $E$ là trung điểm $AB$: $EB=DC=${a}$, $EB\parallel DC$ nên $BCDE$ là hình bình hành, $BC\parallel DE$, suy ra $BC\parallel(SDE)$ và $d(BC,SD)=d(B,(SDE))=d(A,(SDE))$ (vì $E$ là trung điểm $AB$).`, d: D('Hai đường thẳng chéo nhau: khoảng cách bằng khoảng cách từ một điểm trên đường này đến mặt phẳng chứa đường kia và song song với nó.', 'Chọn mặt phẳng $(SDE)$ chứa $SD$, song song $BC$; đổi điểm $B$ sang $A$ qua trung điểm $E$.', [L`$AE=EB$ nên $d(B,(SDE))=d(A,(SDE))$`]) },
    { s: L`$(SB,(ABCD))=\widehat{SBA}=${g}^\circ$ nên $SA=AB\tan ${g}^\circ=${SAs}$.`, d: D('Góc giữa $SB$ và đáy là góc giữa $SB$ và hình chiếu $AB$ của nó.', 'Tam giác $SAB$ vuông tại $A$.', [L`$SA=${2 * a}\cdot ${tg}$`]) },
    { s: L`Tam giác $ADE$ vuông cân tại $A$ ($AD=AE=${a}$) nên $AK=\dfrac{${a}}{\sqrt2}$ với $K$ là trung điểm $DE$; kẻ $AH\perp SK$ thì $AH=d(A,(SDE))$.`, d: D(L`$DE\perp AK$, $DE\perp SA$ nên $DE\perp(SAK)$, suy ra $AH\perp(SDE)$.`, 'Đường cao của tam giác vuông cân bằng cạnh góc vuông chia $\\sqrt2$.', [L`$AK=\dfrac{${a}\sqrt2}{2}$`]) },
    { s: L`$\dfrac1{AH^2}=\dfrac1{SA^2}+\dfrac1{AK^2}$ nên $AH\approx ${fmt(h, 4)}$.`, d: D(L`Tam giác vuông: $\dfrac1{h^2}=\dfrac1{b^2}+\dfrac1{c^2}$.`, 'Áp dụng cho tam giác $SAK$ vuông tại $A$.', [L`$\dfrac1{AH^2}=${fmt(1 / SA ** 2, 5)}+${fmt(2 / a ** 2, 5)}$`, L`$AH\approx ${fmt(h, 4)}$`]) }];
  return { q: L`Cho hình chóp $S.ABCD$ có đáy $ABCD$ là hình thang vuông tại $A$ và $D$ với $AB=${2 * a}$, $AD=CD=${a}$. Cạnh bên $SA$ vuông góc với mặt phẳng đáy và góc giữa đường thẳng $SB$ với mặt phẳng đáy bằng $${g}^\circ$. Tính khoảng cách giữa hai đường thẳng $SD$ và $BC$${ex ? '' : ' (làm tròn kết quả đến hàng phần trăm)'}.`, a: ans, steps, kl: L`$d(SD,BC)${ex ? '=' : '\\approx'}${ans}$.`, gy: 'Lấy trung điểm $E$ của $AB$ để có $DE\\parallel BC$.', kt: 'Khoảng cách hai đường chéo nhau → khoảng cách đường–mặt song song → điểm–mặt.', figLg: figThangVuong() };
} });

// ---------- A-III3: lãi kép ----------
M.push({ id: 'A-III3', lop: 11, dang: '11.21.6.4', muc: 'TH', loai: 'TLN', gen(R, goc) {
  let P0, r, M0, n, x; for (;;) { if (goc) { P0 = 200; r = 6; M0 = 350; } else { P0 = R.pick([100, 150, 200, 300, 500]); r = R.pick([5, 6, 7, 8]); M0 = Math.round(P0 * (1.4 + R.i(0, 8) / 10) / 10) * 10; }
    x = Math.log(M0 / P0) / Math.log(1 + r / 100); n = Math.ceil(x); if (goc || (x - Math.floor(x) > 0.08 && Math.ceil(x) - x > 0.08)) break; }
  const steps = [
    { s: L`Sau $n$ năm số tiền là $${P0}(1+${fmt(r / 100)})^n=${P0}\cdot${fmt(1 + r / 100)}^n$ (triệu đồng).`, d: D(L`Lãi kép: $T_n=A(1+r)^n$.`, 'Thay $A=' + P0 + '$, $r=' + r + '\\%$.', [L`$T_n=${P0}\cdot${fmt(1 + r / 100)}^n$`]) },
    { s: L`$${P0}\cdot${fmt(1 + r / 100)}^n\ge ${M0}\iff n\ge\log_{${fmt(1 + r / 100)}}${fr(M0, P0)}\approx ${fmt(x, 3)}$.`, d: D(L`$a^n\ge b\ (a>1)\iff n\ge\log_a b$.`, 'Chia hai vế cho ' + P0 + ' rồi lấy lôgarit.', [L`$${fmt(1 + r / 100)}^n\ge ${fr(M0, P0)}$`]) },
    { s: L`$n$ nguyên dương nhỏ nhất là $n=${n}$.`, d: D('Lấy số nguyên nhỏ nhất không nhỏ hơn giá trị vừa tính.', 'Làm tròn lên.', [L`$n=${n}$`]) }];
  return { q: L`Chị Lan gửi tiết kiệm $${P0}$ triệu đồng vào ngân hàng theo hình thức lãi kép kỳ hạn 1 năm với lãi suất $${r}\%$/năm (tiền lãi sau mỗi năm được nhập vào vốn để tính lãi cho năm tiếp theo và lãi suất không đổi trong suốt quá trình gửi). Hỏi sau ít nhất bao nhiêu năm thì tổng số tiền (cả gốc và lãi) trong tài khoản của chị Lan đạt ít nhất $${M0}$ triệu đồng?`, a: '' + n, steps, kl: L`Sau ít nhất ${n} năm.`, gy: 'Dùng công thức lãi kép rồi giải bất phương trình mũ.', kt: L`$T_n=A(1+r)^n$; $a^n\ge b\iff n\ge\log_a b$ $(a>1)$.` };
} });

// ---------- A-III4: đèn lồng ----------
M.push({ id: 'A-III4', lop: 10, dang: '10.24.1', muc: 'VDC', loai: 'TLN', gen(R, goc) {
  const f = n => n <= 1 ? 1 : n * f(n - 1); let r, y, g, N;
  for (;;) { [r, y, g] = goc ? [4, 3, 2] : R.pick([[4, 3, 2], [3, 3, 2], [4, 2, 2], [5, 3, 2], [3, 2, 2], [4, 4, 2], [5, 2, 2], [3, 3, 3]]); if (goc || !(r === 4 && y === 3 && g === 2)) break; }
  const n = r + y + g, T = f(n) / (f(r) * f(y) * f(g)), aR = f(1 + y + g) / (f(y) * f(g)), aY = f(1 + r + g) / (f(r) * f(g)), aG = f(1 + r + y) / (f(r) * f(y)),
    aRY = f(2 + g) / f(g), aRG = f(2 + y) / f(y), aYG = f(2 + r) / f(r), all = 6, U = aR + aY + aG - aRY - aRG - aYG + all, ans = T - U;
  const steps = [
    { s: L`Tổng số cách treo: $\dfrac{${n}!}{${r}!\,${y}!\,${g}!}=${T}$.`, d: D('Hoán vị lặp: $n$ vật gồm các nhóm giống nhau có $\\dfrac{n!}{n_1!n_2!\\dots}$ cách xếp.', 'Đèn cùng màu giống hệt nhau.', [L`$${T}$ cách`]) },
    { s: L`Gọi $A_Đ,A_V,A_X$ là tập cách xếp mà cả ${r} đèn đỏ / ${y} đèn vàng / ${g} đèn xanh liền nhau. Coi cả khối là 1 vật: $|A_Đ|=${aR}$, $|A_V|=${aY}$, $|A_X|=${aG}$; $|A_Đ\cap A_V|=${aRY}$, $|A_Đ\cap A_X|=${aRG}$, $|A_V\cap A_X|=${aYG}$, $|A_Đ\cap A_V\cap A_X|=3!=6$.`, d: D('Buộc các vật cùng màu thành một khối rồi hoán vị lặp các vật còn lại.', 'Ví dụ $|A_Đ|=\\dfrac{(1+' + y + '+' + g + ')!}{' + y + '!\\,' + g + '!}$.', [L`Các số trên tính theo cùng quy tắc.`]) },
    { s: L`Theo nguyên lí bù trừ: $|A_Đ\cup A_V\cup A_X|=${aR + aY + aG}-${aRY + aRG + aYG}+6=${U}$.`, d: D(L`$|A\cup B\cup C|=|A|+|B|+|C|-|A\cap B|-|A\cap C|-|B\cap C|+|A\cap B\cap C|$.`, 'Cộng ba tập, trừ các giao đôi, cộng giao ba.', [L`$=${U}$`]) },
    { s: L`Số cách thoả mãn: $${T}-${U}=${ans}$.`, d: D('Lấy phần bù.', 'Tổng trừ số cách xấu.', [L`$${ans}$`]) }];
  return { q: L`Để trang trí mặt tiền chuẩn bị cho dịp lễ hội, một quán cà phê treo ${n} chiếc đèn lồng thành một hàng ngang gồm ${r} chiếc màu đỏ, ${y} chiếc màu vàng và ${g} chiếc màu xanh (các chiếc đèn lồng cùng màu được xem là giống hệt nhau). Nhằm tạo bố cục hài hòa và tránh sự đơn điệu, chủ quán yêu cầu không có màu nào mà tất cả các đèn lồng cùng màu đó được treo liền kề nhau thành một cụm liên tiếp (tức là cả ${r} đèn đỏ không treo liền nhau, cả ${y} đèn vàng không treo liền nhau và ${g} đèn xanh không treo ${g === 2 ? 'cạnh nhau' : 'liền nhau'}). Hỏi chủ quán có tất cả bao nhiêu cách treo hàng đèn lồng thỏa mãn yêu cầu trên?`, a: '' + ans, steps, kl: L`Có $${ans}$ cách treo.`, gy: 'Đếm phần bù bằng nguyên lí bù trừ, coi mỗi khối cùng màu là 1 vật.', kt: 'Hoán vị lặp $\\dfrac{n!}{n_1!n_2!n_3!}$; nguyên lí bù trừ cho 3 tập.' };
} });

// ---------- A-III5: con kiến trên hình lập phương ----------
function figKien(a, m) { const f = new Fig(), k = 0.38, s = 3.6 / a; const P = ([x, y, z]) => [(y - k * x) * s, (z - k * x) * s];
  const V = { O: [0, 0, 0], D: [a, 0, 0], B: [0, a, 0], C: [a, a, 0], "O'": [0, 0, a], "D'": [a, 0, a], "B'": [0, a, a], "C'": [a, a, a] };
  const c = a + m, Mp = [[0, m, a], [0, a, c - a], [c - a, a, 0], [a, c - a, 0], [a, 0, c - a], [c - a, 0, a]];
  f.fill(Mp.map(P), '#22D1FD', 0.28);
  [['O', 'D'], ['O', 'B'], ['O', "O'"]].forEach(([u, v]) => f.seg(P(V[u]), P(V[v]), 'khuat'));
  [['D', 'C'], ['C', 'B'], ['D', "D'"], ['C', "C'"], ['B', "B'"], ["O'", "D'"], ["D'", "C'"], ["C'", "B'"], ["B'", "O'"]].forEach(([u, v]) => f.seg(P(V[u]), P(V[v]), 'thay'));
  const hid = [true, false, true, false, true, false]; // mặt x=0, y=a, z=0, x=a, y=0, z=a
  for (let i = 0; i < 6; i++) f.seg(P(Mp[i]), P(Mp[(i + 1) % 6]), hid[i] ? 'dodut' : 'do');
  Object.keys(V).forEach(n => f.lab(n, P(V[n]))); const nm = ['M', 'M_1', 'M_2', 'M_3', 'M_4', 'M_5']; Mp.forEach((q, i) => { f.dot(P(q)); f.lab(nm[i], P(q), { dmin: 9 }); });
  return f.svg(); }
M.push({ id: 'A-III5', lop: 12, dang: '12.21.1', muc: 'VDC', loai: 'TLN', gen(R, goc) {
  let a, kk; for (;;) { if (goc) { a = 9; kk = 3; break; } a = R.pick([6, 8, 9, 10, 12]); kk = R.pick([2, 3, 4, 5, 6]); if (a % kk === 0 && a / kk >= 2 && a / kk < a && !(a === 9 && kk === 3)) break; }
  const m = a / kk, c = a + m, ans = 3 * (m - 1);
  const steps = [
    { s: L`Toạ độ: $O(0;0;0)$, $D(${a};0;0)$, $B(0;${a};0)$, $O'(0;0;${a})$; $M\in O'B'$ với $O'M=\dfrac{O'B'}{${kk}}=${m}$ nên $M(0;${m};${a})$.`, d: D('Đỉnh hình lập phương cạnh $a$ có toạ độ 0 hoặc $a$.', 'Đặt điểm theo tia trục.', [L`$M(0;${m};${a})$`]) },
    { s: L`Trải 6 mặt ra phẳng, đường đi khép kín ngắn nhất qua cả 6 mặt là đoạn thẳng trên hình trải, ứng với lục giác nằm trong mặt phẳng $x+y+z=${c}$ (đi qua $M$, vuông góc đường chéo $OC'$) như hình vẽ, độ dài $3\sqrt2\cdot${a}$.`, d: D('Đường ngắn nhất trên mặt đa diện: trải các mặt ra một mặt phẳng, đường ngắn nhất là đoạn thẳng.', 'Lục giác cắt 6 cạnh không chứa $O$ và $C\'$; các cạnh của lục giác song song đôi một.', [L`Các đỉnh: $M(0;${m};${a})$, $M_1(0;${a};${m})$, $M_2(${m};${a};0)$, $M_3(${a};${m};0)$, $M_4(${a};0;${m})$, $M_5(${m};0;${a})$`]) },
    { s: L`Điểm có ba toạ độ nguyên dương chỉ nằm trên 3 mặt $y=${a}$, $x=${a}$, $z=${a}$ (ba mặt còn lại có một toạ độ bằng 0). Trên mỗi đoạn, hai toạ độ còn lại có tổng $${m}$ và đều dương: có $${m - 1}$ điểm.`, d: D('Đếm nghiệm nguyên dương của $u+v=m$: có $m-1$ nghiệm.', 'Ví dụ trên mặt $y=' + a + '$: $x+z=' + m + '$, $x,z\\ge1$.', [L`Mỗi mặt $${m - 1}$ điểm`]) },
    { s: L`Tổng cộng $3\cdot${m - 1}=${ans}$ điểm.`, d: D('Cộng số điểm trên 3 đoạn (không có điểm chung vì các đầu mút có toạ độ 0).', 'Nhân 3.', [L`$${ans}$`]) }];
  return { q: L`Trong không gian với hệ tọa độ $Oxyz$, cho hình lập phương $OBCD.O'B'C'D'$ có cạnh bằng ${a} sao cho điểm $D$ thuộc tia $Ox$, điểm $B$ thuộc tia $Oy$, và điểm $O'$ thuộc tia $Oz$. Điểm $M$ thuộc cạnh $O'B'$ sao cho $O'B'=${kk}O'M$. Một con kiến bò từ vị trí $M$ qua sáu mặt của hình lập phương đã cho rồi quay lại vị trí điểm $M$ sao cho quãng đường đi được của con kiến là ngắn nhất (theo đường như hình vẽ). Hỏi với cách bò như vậy, con kiến đã bò qua bao nhiêu điểm mà điểm đó có hoành độ, tung độ và cao độ là các số nguyên dương?`, a: '' + ans, steps, kl: L`Có $${ans}$ điểm.`, gy: 'Đường đi là lục giác nằm trong mặt phẳng $x+y+z=$ hằng số.', kt: 'Đường ngắn nhất trên mặt khối đa diện: trải phẳng; nghiệm nguyên dương của $u+v=m$ có $m-1$ nghiệm.', figDe: figKien(a, m) };
} });

// ---------- A-III6: elip + parabol ----------
function figElip(A, B) { const f = new Fig(), s = 2.4 / A, a = A * s, b = B * s, x0 = a * Math.sqrt(3) / 2, k = 1.5 * b / (x0 * x0);
  const reg = []; for (let i = 0; i <= 60; i++) { const t = Math.PI / 6 + (2 * Math.PI / 3) * i / 60; reg.push([a * Math.cos(t), b * Math.sin(t)]); } for (let i = 0; i <= 60; i++) { const x = -x0 + 2 * x0 * i / 60; reg.push([x, k * x * x - b]); }
  f.fill(reg, '#22D1FD', 0.3); f.curve(t => [a * Math.cos(t), b * Math.sin(t)], 0, 2 * Math.PI, 'thay'); f.curve(x => [x, k * x * x - b], -x0, x0, 'thay');
  f.seg([-a, 0], [a, 0], 'khuat').seg([0, -b], [0, b], 'khuat').seg([-x0, b / 2], [x0, b / 2], 'khuat');
  [[0, b], [0, -b], [-a, 0], [a, 0], [0, 0], [-x0, b / 2], [x0, b / 2], [0, b / 2]].forEach(p => f.dot(p));
  f.lab('C', [0, b]).lab('D', [0, -b]).lab('M', [-a, 0]).lab('N', [a, 0]).lab('O', [0, 0], { pref: -40 }).lab('A', [-x0, b / 2]).lab('B', [x0, b / 2]).lab('H', [0, b / 2], { pref: -40 });
  f.seg([-a, -b - 0.45], [a, -b - 0.45], 'giong'); f.lab(fmt(A * 2) + ' m', [0, -b - 0.45], { up: 1, pref: -90 });
  f.seg([a + 0.9, -b], [a + 0.9, b], 'giong'); f.lab(fmt(B * 2) + ' m', [a + 0.9, 0], { up: 1, pref: 0 });
  return f.svg(); }
M.push({ id: 'A-III6', lop: 12, dang: '12.13.4', muc: 'VD', loai: 'TLN', gen(R, goc) {
  let A, B, c1, c2, S1, cost; for (;;) { if (goc) { A = 6; B = 4; c1 = 600; c2 = 200; } else { A = R.pick([5, 6, 7, 8]); B = R.pick([3, 4, 5]); c1 = R.pick([500, 600, 700, 800]); c2 = R.pick([150, 200, 250, 300]); }
    S1 = A * B * (3 * Math.sqrt(3) / 4 + Math.PI / 3); cost = (c1 * S1 + c2 * (Math.PI * A * B - S1)) / 1000; if (goc || (B < A && B / A >= 0.5 && cost < 99.9 && !(A === 6 && B === 4 && c1 === 600 && c2 === 200))) break; }
  const ans = fmt(Math.round(cost * 10) / 10), x0s = `${A}\\cdot\\dfrac{\\sqrt3}{2}`;
  const k = 1.5 * B / (A * A * 3 / 4);
  const steps = [
    { s: L`Gắn hệ trục $Oxy$ với $O$ là tâm, $Ox\equiv MN$: elip $\dfrac{x^2}{${A * A}}+\dfrac{y^2}{${B * B}}=1$, $C(0;${B})$, $D(0;-${B})$, $H\left(0;${fmt(B / 2)}\right)$.`, d: D(L`Elip trục lớn $2a$, trục nhỏ $2b$: $\dfrac{x^2}{a^2}+\dfrac{y^2}{b^2}=1$.`, L`$a=${A}$, $b=${B}$; $H$ là trung điểm $OC$.`, [L`$OH=${fmt(B / 2)}$`]) },
    { s: L`Dây $AB$: $y=${fmt(B / 2)}$ cắt elip tại $x=\pm ${x0s}$. Parabol đỉnh $D$: $y=kx^2-${B}$ qua $B$ nên $k=${fmt(k, 6)}$ (tức $k=\dfrac{${fmt(1.5 * B)}}{${fmt(A * A * 0.75)}}$).`, d: D('Parabol đỉnh trên trục tung: $y=kx^2+c$.', 'Thay toạ độ $B$ vào.', [L`$x_B^2=${fmt(A * A * 0.75)}$`]) },
    { s: L`Diện tích phần xanh: $S_1=\displaystyle\int_{-x_B}^{x_B}\left(${B}\sqrt{1-\tfrac{x^2}{${A * A}}}-kx^2+${B}\right)\mathrm dx=${A * B}\left(\dfrac{3\sqrt3}{4}+\dfrac{\pi}{3}\right)\approx ${fmt(S1, 4)}$ (m²).`, d: D(L`Diện tích giữa hai đồ thị: $S=\int_a^b|f(x)-g(x)|\,\mathrm dx$.`, 'Tích phân phần elip bằng máy tính hoặc công thức diện tích hình quạt.', [L`Phần elip: $${A * B}\left(\dfrac{\sqrt3}{4}+\dfrac{\pi}{3}\right)$; phần dưới parabol: $${A * B}\cdot\dfrac{\sqrt3}{2}$`]) },
    { s: L`Diện tích elip $\pi\cdot${A}\cdot${B}=${A * B}\pi$; phần còn lại $S_2=${A * B}\pi-S_1$. Chi phí: $${fmt(c1 / 1000)}S_1+${fmt(c2 / 1000)}S_2\approx ${fmt(cost, 4)}$ (triệu đồng).`, d: D('Diện tích elip $S=\\pi ab$.', 'Đổi nghìn đồng sang triệu đồng.', [L`$\approx ${ans}$ triệu đồng`]) }];
  return { q: L`Một khu vực tiểu cảnh tại sảnh một khu nghỉ dưỡng có dạng hình elip tâm $O$ với độ dài trục lớn $MN=${2 * A}$ m và độ dài trục nhỏ $CD=${2 * B}$ m. Kiến trúc sư thiết kế một đường viền cong có dạng một cung parabol nằm bên trong hình elip, nhận trục nhỏ $CD$ làm trục đối xứng, có đỉnh trùng với điểm $D$ và cắt đường elip tại hai điểm $A$, $B$ sao cho dây cung $AB$ đi qua trung điểm $H$ của đoạn $OC$ (tham khảo hình vẽ). Đường viền parabol chia khu vực tiểu cảnh thành hai phần: phần tô màu xanh (giới hạn bởi cung parabol $ADB$ và cung elip $ACB$) được lát đá tự nhiên với chi phí $${c1}$ nghìn đồng/m²; phần diện tích còn lại của hình elip được trồng cỏ trang trí với chi phí $${c2}$ nghìn đồng/m². Tính tổng chi phí hoàn thiện khu vực tiểu cảnh đó theo đơn vị triệu đồng (không làm tròn kết quả các phép tính trung gian, chỉ làm tròn kết quả cuối cùng đến hàng phần mười).`, a: ans, steps, kl: L`Tổng chi phí $\approx ${ans}$ triệu đồng.`, gy: 'Gắn hệ trục tại tâm elip, lập phương trình parabol rồi tính diện tích bằng tích phân.', kt: 'Diện tích elip $\\pi ab$; diện tích hình phẳng giữa hai đường bằng tích phân hiệu.', figDe: figElip(A, B) };
} });

module.exports = { M, NG, DE: 'A' };

});
__def("mau_B.js",function(module,exports,require){
// ĐỀ B: Đề thực chiến số 03 (THPT-2027-03) – Bộ đề thi thử TN THPT 2027 – GV Phan Nhật Linh
const { L, fmt, fr, frt, poly, D, Fig, pr3, gcd } = require('./lib.js');
const { bbt, lapPhuong } = require('./hinh_chung.js');
const NG = 'Đề thực chiến số 03 (THPT-2027-03) – Bộ đề thi thử TN THPT 2027 – GV Phan Nhật Linh';
const M = [];
const TN = (o) => o; // tiện đọc
const uniq = a => new Set(a).size === a.length;
const st = (s, d) => ({ s, d });

// I.1 cấp số cộng
M.push({ id: 'B-I1', lop: 11, dang: '11.6.2', muc: 'NB', loai: 'TN', gen(R, goc) {
  let i, j, S; for (;;) { if (goc) { i = 3; j = 7; S = 18; break; } i = R.i(1, 6); j = i + 2 * R.i(1, 4); S = 2 * R.i(4, 20); const a = S / 2, o3 = S % 3 === 0 ? S / 3 : a - 3; if (uniq([a, S, o3, a + 3])) break; }
  const k = (i + j) / 2, a = S / 2, o3 = S % 3 === 0 ? S / 3 : a - 3, opts = [a, S, o3, a + 3].map(v => fmt(v) + '.');
  return { q: L`Cho cấp số cộng $(u_n)$ thỏa mãn $u_{${i}}+u_{${j}}=${S}$. Giá trị của $u_{${k}}$ bằng`, opts, steps: [st(L`Vì $${i}+${j}=2\cdot${k}$ nên $u_{${i}}+u_{${j}}=2u_{${k}}$.`, D(L`Cấp số cộng: $u_m+u_n=u_p+u_q$ khi $m+n=p+q$; nói riêng $u_{k-d}+u_{k+d}=2u_k$.`, L`Số hạng thứ ${k} cách đều hai số hạng thứ ${i} và ${j}.`, [L`$u_{${i}}=u_1+${i - 1}d$, $u_{${j}}=u_1+${j - 1}d$, cộng lại $=2(u_1+${k - 1}d)=2u_{${k}}$`])), st(L`$u_{${k}}=\dfrac{${S}}{2}=${fmt(a)}$.`, D('Chia đôi.', '', [L`$${fmt(a)}$`]))], kl: L`Chọn $${fmt(a)}$.`, gy: 'Số hạng ở giữa bằng trung bình cộng hai số hạng cách đều nó.', kt: L`$u_n=u_1+(n-1)d$; $u_{k-d}+u_{k+d}=2u_k$.` };
} });
// I.2 số điểm cực trị từ f'
M.push({ id: 'B-I2', lop: 12, dang: '12.1.4.1', muc: 'NB', loai: 'TN', gen(R, goc) {
  let F; if (goc) F = [[0, 1], [1, 2], [-2, 1]]; else { const r = R.shuffle([-3, -2, -1, 0, 1, 2, 3]).slice(0, 3); F = r.map(v => [v, R.pick([1, 2, 3])]); }
  const term = ([r, e]) => (r === 0 ? 'x' : `(x${r > 0 ? '-' : '+'}${Math.abs(r)})`) + (e > 1 ? `^${e}` : '');
  const fp = F.slice().sort((a, b) => (a[0] === 0 ? -1 : 0) - (b[0] === 0 ? -1 : 0)).map(term).join('');
  const n = F.filter(([, e]) => e % 2).length; const pool = [n, F.length, n + 1, n - 1, n + 2, F.length + 1, n + 3].filter((v, i, a) => a.indexOf(v) === i && v >= 0);
  const opts = [n, ...pool.filter(v => v !== n).slice(0, 3)].map(v => v + '.');
  return { q: L`Cho hàm số $y=f(x)$ có đạo hàm $f'(x)=${fp}$ với mọi $x\in\mathbb R$. Số điểm cực trị của hàm số đã cho là`, opts, steps: [st(L`$f'(x)=0$ tại ${F.map(([r]) => '$x=' + r + '$').join(', ')}.`, D('Nghiệm của $f\'(x)$ là các điểm tới hạn.', 'Cho từng thừa số bằng 0.', [F.map(([r, e]) => L`$x=${r}$ (bội ${e})`).join('; ')])), st(L`$f'$ chỉ đổi dấu qua nghiệm bội lẻ nên có ${n} điểm cực trị.`, D('Qua nghiệm bội chẵn $f\'$ không đổi dấu nên không phải cực trị; bội lẻ thì đổi dấu.', 'Đếm nghiệm bội lẻ.', [L`Có ${n} nghiệm bội lẻ`]))], kl: L`Chọn ${n}.`, gy: 'Chỉ nghiệm bội lẻ của $f\'(x)$ mới là điểm cực trị.', kt: 'Điểm cực trị là nghiệm làm $f\'(x)$ đổi dấu (nghiệm bội lẻ).' };
} });
// I.3 tích phân qua nguyên hàm
M.push({ id: 'B-I3', lop: 12, dang: '12.12.1.1', muc: 'NB', loai: 'TN', gen(R, goc) {
  let a, b, Fa, Fb, m, n; for (;;) { if (goc) { a = 1; b = 3; Fa = 2; Fb = 7; m = 2; n = -1; } else { a = R.i(0, 2); b = a + R.i(1, 3); Fa = R.i(-3, 5); Fb = Fa + R.pick([-4, -3, 2, 3, 4, 5, 6]); m = R.pick([2, 3, -2]); n = R.pick([-1, 1, 2, -2]); }
    const v = m * (Fb - Fa) + n * (b - a), o = [v, m * (Fb - Fa) + n, m * (Fb - Fa), m * (Fb - Fa) - n * (b - a)]; if (uniq(o) || goc) break; }
  const v = m * (Fb - Fa) + n * (b - a), opts = [v, m * (Fb - Fa) + n, m * (Fb - Fa), m * (Fb - Fa) - n * (b - a)].map(x => x + '.');
  const ig = `${m}f(x)${n < 0 ? '-' : '+'}${Math.abs(n) === 1 ? '1' : Math.abs(n)}`;
  return { q: L`Cho hàm số $f(x)$ liên tục trên $\mathbb R$ và có một nguyên hàm là $F(x)$ thỏa mãn $F(${a})=${Fa}$, $F(${b})=${Fb}$. Giá trị của tích phân $\displaystyle\int_{${a}}^{${b}}\left[${ig}\right]\mathrm dx$ bằng`, opts, steps: [st(L`$\displaystyle\int_{${a}}^{${b}}f(x)\,\mathrm dx=F(${b})-F(${a})=${Fb - Fa}$.`, D(L`Newton – Leibniz: $\int_a^b f(x)\,\mathrm dx=F(b)-F(a)$.`, 'Thay giá trị đã cho.', [L`$${Fb}-(${Fa})=${Fb - Fa}$`])), st(L`$\displaystyle\int_{${a}}^{${b}}\left[${ig}\right]\mathrm dx=${m}\cdot${Fb - Fa}${n < 0 ? '-' : '+'}${Math.abs(n)}\cdot(${b}-${a})=${v}$.`, D(L`$\int(kf+c)=k\int f+c(b-a)$.`, 'Tách tích phân.', [L`$${v}$`]))], kl: L`Chọn $${v}$.`, gy: 'Tách thành $k\\int f$ cộng tích phân của hằng số.', kt: L`$\int_a^b f=F(b)-F(a)$; $\int_a^b c\,\mathrm dx=c(b-a)$.` };
} });
// I.4 BPT log cơ số <1
M.push({ id: 'B-I4', lop: 11, dang: '11.21.4.1', muc: 'TH', loai: 'TN', gen(R, goc) {
  let a, c, k; if (goc) { a = 2; c = 2; k = 2; } else { a = R.pick([2, 3]); c = R.i(1, 5); k = R.pick([1, 2, 3].filter(z => a ** z <= 30)); }
  const u = c + a ** k, opts = [`(${c};${u})`, `(-\\infty;${u})`, `(${u};+\\infty)`, `(${c};${c + k === u ? c + k + 1 : c + k})`].map(s => '$' + s + '$.');
  return { q: L`Tập nghiệm của bất phương trình $\log_{\frac1{${a}}}(x-${c})>-${k}$ là`, opts, steps: [st(L`Điều kiện $x>${c}$.`, D('Biểu thức dưới lôgarit phải dương.', '', [L`$x-${c}>0$`])), st(L`Cơ số $\dfrac1{${a}}<1$ nên đổi chiều: $x-${c}<\left(\dfrac1{${a}}\right)^{-${k}}=${a ** k}$, tức $x<${u}$.`, D(L`$\log_a f>b$ với $0<a<1$ $\iff 0<f<a^b$.`, 'Cơ số nhỏ hơn 1 thì đổi chiều bất đẳng thức.', [L`$\left(\tfrac1{${a}}\right)^{-${k}}=${a ** k}$`])), st(L`Kết hợp: $${c}<x<${u}$.`, D('Giao với điều kiện.', '', [L`$(${c};${u})$`]))], kl: L`Chọn $(${c};${u})$.`, gy: 'Nhớ điều kiện và đổi chiều khi cơ số nhỏ hơn 1.', kt: L`$0<a<1$: $\log_a f>b\iff 0<f<a^b$.` };
} });
// I.5 mặt phẳng đoạn chắn
M.push({ id: 'B-I5', lop: 12, dang: '12.14.3', muc: 'NB', loai: 'TN', gen(R, goc) {
  let a, b, c; for (;;) { if (goc) { a = 2; b = -1; c = 3; } else { a = R.pick([1, 2, 3, 4, -2]); b = R.pick([-1, -2, -3, 2, 5]); c = R.pick([3, 4, -1, 5, 6]); } if (goc || uniq([Math.abs(a), Math.abs(b), Math.abs(c)])) break; }
  const tm = (v, n, f) => { const s = v < 0 ? '-' : (f ? '' : '+'); return `${s}\\dfrac{${n}}{${Math.abs(v)}}`; };
  const pl = tm(a, 'x', 1) + tm(b, 'y') + tm(c, 'z'), ab = (v, n, f) => (f ? '' : '+') + `\\dfrac{${n}}{${Math.abs(v)}}`;
  const opts = [`$${pl}=1$.`, `$${pl}=0$.`, `$${ab(a, 'x', 1)}${ab(b, 'y')}${ab(c, 'z')}=1$.`, `$${poly([a], 'x').replace(/^1$/, '') }x${b < 0 ? '-' : '+'}${Math.abs(b) === 1 ? '' : Math.abs(b)}y${c < 0 ? '-' : '+'}${Math.abs(c) === 1 ? '' : Math.abs(c)}z=1$.`.replace('$1x', '$x').replace('$-1x', '$-x')];
  return { q: L`Trong không gian với hệ tọa độ $Oxyz$, gọi $A$, $B$, $C$ lần lượt là hình chiếu vuông góc của điểm $M(${a};${b};${c})$ lên các trục tọa độ $Ox$, $Oy$, $Oz$. Phương trình mặt phẳng $(ABC)$ là`, opts, steps: [st(L`$A(${a};0;0)$, $B(0;${b};0)$, $C(0;0;${c})$.`, D('Hình chiếu của $M(x;y;z)$ lên $Ox$ là $(x;0;0)$, tương tự với $Oy$, $Oz$.', 'Giữ toạ độ ứng với trục, các toạ độ khác bằng 0.', [L`$A(${a};0;0)$, $B(0;${b};0)$, $C(0;0;${c})$`])), st(L`$(ABC):\ \dfrac{x}{${a}}+\dfrac{y}{${b}}+\dfrac{z}{${c}}=1$, tức $${pl}=1$.`, D(L`Mặt phẳng theo đoạn chắn qua $(a;0;0)$, $(0;b;0)$, $(0;0;c)$: $\dfrac xa+\dfrac yb+\dfrac zc=1$.`, 'Thay $a,b,c$ (giữ dấu).', [L`$${pl}=1$`]))], kl: L`Chọn $${pl}=1$.`, gy: 'Dùng phương trình mặt phẳng theo đoạn chắn.', kt: L`$\dfrac xa+\dfrac yb+\dfrac zc=1$.` };
} });
// I.6 xác suất có điều kiện P(Ā|B)
M.push({ id: 'B-I6', lop: 12, dang: '12.18.1', muc: 'NB', loai: 'TN', gen(R, goc) {
  let pB, pAB; for (;;) { if (goc) { pB = 5; pAB = 3; } else { pB = R.pick([4, 5, 8]); pAB = R.i(1, pB - 1); } const v = (pB - pAB) / pB, o = [v, pAB / pB, (pB - pAB) / 10, (pB + pAB) / 10]; if (goc || (uniq(o.map(x => fmt(x, 4))) && Number.isInteger(v * 100))) break; }
  const v = (pB - pAB) / pB, opts = [v, pAB / pB, (pB - pAB) / 10, Math.min(0.95, (pB + pAB) / 10)].map(x => fmt(x, 4) + '.');
  return { q: L`Cho hai biến cố $A$ và $B$ thỏa mãn $P(B)=${fmt(pB / 10)}$ và $P(AB)=${fmt(pAB / 10)}$. Giá trị của $P(\overline A\mid B)$ bằng`, opts, steps: [st(L`$P(\overline AB)=P(B)-P(AB)=${fmt((pB - pAB) / 10)}$.`, D(L`$P(B)=P(AB)+P(\overline AB)$.`, '', [L`$${fmt(pB / 10)}-${fmt(pAB / 10)}=${fmt((pB - pAB) / 10)}$`])), st(L`$P(\overline A\mid B)=\dfrac{P(\overline AB)}{P(B)}=${fmt(v, 4)}$.`, D(L`$P(X\mid B)=\dfrac{P(XB)}{P(B)}$.`, '', [L`$\dfrac{${fmt((pB - pAB) / 10)}}{${fmt(pB / 10)}}=${fmt(v, 4)}$`]))], kl: L`Chọn $${fmt(v, 4)}$.`, gy: 'Tính $P(\\overline AB)$ trước.', kt: L`$P(\overline A\mid B)=1-P(A\mid B)$.` };
} });
// I.7 góc giữa hai vectơ trong lập phương
M.push({ id: 'B-I7', lop: 12, dang: '12.6.5', muc: 'TH', loai: 'TN', gen(R, goc) {
  const V = { A: [0, 1, 0], B: [1, 1, 0], C: [1, 0, 0], D: [0, 0, 0] }; ['A', 'B', 'C', 'D'].forEach(k => V[k + "'"] = [V[k][0], V[k][1], 1]);
  const ks = Object.keys(V), vec = (p, q) => V[q].map((v, i) => v - V[p][i]), ang = (u, v) => Math.round(Math.acos(u.reduce((s, x, i) => s + x * v[i], 0) / Math.hypot(...u) / Math.hypot(...v)) * 180 / Math.PI);
  let P; if (goc) P = ['A', "B'", 'B', "C'"]; else { for (;;) { P = R.shuffle(ks).slice(0, 4); const u = vec(P[0], P[1]), v = vec(P[2], P[3]), g = ang(u, v); const fd = w => w.filter(x => x).length === 2; if (fd(u) && fd(v) && [60, 90, 120].includes(g) && !(P.join() === ['A', "B'", 'B', "C'"].join())) break; } }
  const u = vec(P[0], P[1]), v = vec(P[2], P[3]), g = ang(u, v), pool = [30, 45, 60, 90, 120, 135, 150], opts = [g, ...R.shuffle(pool.filter(x => x !== g)).slice(0, 3)].map(x => x + '^\\circ').map(s => '$' + s + '$.');
  if (goc) { opts[1] = '$30^\\circ$.'; opts[2] = '$45^\\circ$.'; opts[3] = '$90^\\circ$.'; }
  const ve = (p, q) => `\\overrightarrow{${p}${q}}`;
  return { q: L`Cho hình lập phương $ABCD.A'B'C'D'$ (xem hình dưới). Góc giữa hai vectơ $${ve(P[0], P[1])}$ và $${ve(P[2], P[3])}$ bằng`, opts, steps: [st(L`Đặt cạnh bằng 1 và gắn hệ trục với $D(0;0;0)$, $C(1;0;0)$, $A(0;1;0)$, $D'(0;0;1)$: $${ve(P[0], P[1])}=(${u.join(';')})$, $${ve(P[2], P[3])}=(${v.join(';')})$.`, D('Toạ độ vectơ = toạ độ điểm cuối − toạ độ điểm đầu.', 'Gắn hệ trục vào ba cạnh xuất phát từ $D$.', [L`$${ve(P[0], P[1])}=(${u.join(';')})$; $${ve(P[2], P[3])}=(${v.join(';')})$`])), st(L`$\cos=\dfrac{${u.reduce((s, x, i) => s + x * v[i], 0)}}{\sqrt2\cdot\sqrt2}$ nên góc bằng $${g}^\circ$.`, D(L`$\cos(\vec u,\vec v)=\dfrac{\vec u\cdot\vec v}{|\vec u||\vec v|}$.`, 'Hai đường chéo mặt có độ dài $\\sqrt2$.', [L`Góc $=${g}^\circ$`]))], kl: L`Chọn $${g}^\circ$.`, gy: 'Toạ độ hoá hình lập phương cạnh 1.', kt: L`$\cos(\vec u,\vec v)=\dfrac{\vec u\cdot\vec v}{|\vec u||\vec v|}$.`, figDe: lapPhuong() };
} });
// I.8 miền nghiệm
function figMien(a, b, duoi) { const f = new Fig(), s = 0.9; const A = [a * s, 0], B = [0, b * s]; const X0 = -1.2, X1 = Math.max(a * s + 1, 2.6), Y0 = -1.2, Y1 = b * s + 1.1;
  const yAt = x => b * s * (1 - x / (a * s)); const poly = []; // miền chứa O (duoi) hay không
  if (duoi) { poly.push([X0 + 0.2, Y0 + 0.2], [X0 + 0.2, Math.min(Y1, yAt(X0 + 0.2))]); const xs = (yAt(Y1) , 0); poly.push([Math.max(X0 + 0.2, a * s * (1 - (Y1 - 0.1) / (b * s))), Y1 - 0.1].slice(0)); poly.length = 0;
    poly.push([X0 + 0.2, Y1 - 0.1]); const xt = a * s * (1 - (Y1 - 0.1) / (b * s)); poly.push([xt, Y1 - 0.1]); const xb = a * s * (1 - (Y0 + 0.2) / (b * s)); poly.push([xb, Y0 + 0.2]); poly.push([X0 + 0.2, Y0 + 0.2]); }
  else { const xt = a * s * (1 - (Y1 - 0.1) / (b * s)), xb = a * s * (1 - (Y0 + 0.2) / (b * s)); poly.push([xt, Y1 - 0.1], [X1, Y1 - 0.1], [X1, Y0 + 0.2], [xb, Y0 + 0.2]); }
  f.fill(poly, '#22D1FD', 0.3); f.arrow([X0, 0], [X1 + 0.3, 0]); f.arrow([0, Y0], [0, Y1 + 0.3]);
  const xt = a * s * (1 - (Y1 - 0.1) / (b * s)), xb = a * s * (1 - (Y0 + 0.2) / (b * s)); f.seg([xt, Y1 - 0.1], [xb, Y0 + 0.2], 'thay');
  f.dot(A).dot(B).dot([0, 0]); f.lab('' + a, A, { up: 1, pref: -60 }).lab('' + b, B, { up: 1, pref: 20 }).lab('O', [0, 0], { pref: -135 }).lab('x', [X1 + 0.3, 0]).lab('y', [0, Y1 + 0.3]).lab('d', [xt, Y1 - 0.1]);
  return f.svg(); }
M.push({ id: 'B-I8', lop: 10, dang: '10.3.3', muc: 'NB', loai: 'TN', gen(R, goc) {
  let a, b, duoi; for (;;) { if (goc) { a = 2; b = 3; duoi = true; } else { a = R.i(1, 4); b = R.i(1, 4); duoi = R.pick([true, false]); } if (goc || a !== b) break; }
  const c = a * b, e1 = `${b === 1 ? '' : b}x+${a === 1 ? '' : a}y`, e2 = `${a === 1 ? '' : a}x+${b === 1 ? '' : b}y`, sg = duoi ? '\\le' : '\\ge', sg2 = duoi ? '\\ge' : '\\le';
  const opts = [`$${e1}${sg}${c}$.`, `$${e1}${sg2}${c}$.`, `$${e2}${sg}${c}$.`, `$${e2}${sg2}${c}$.`];
  return { q: L`Phần tô màu (kể cả bờ $d$) trong hình vẽ dưới đây là miền nghiệm của bất phương trình nào?`, opts, steps: [st(L`Đường thẳng $d$ đi qua $(${a};0)$ và $(0;${b})$: $\dfrac x{${a}}+\dfrac y{${b}}=1$, tức $${e1}=${c}$.`, D('Đường thẳng cắt hai trục tại $(a;0)$, $(0;b)$: $\\dfrac xa+\\dfrac yb=1$.', `Nhân hai vế với ${c}.`, [L`$${e1}=${c}$`])), st(L`Điểm $O(0;0)$ ${duoi ? 'thuộc' : 'không thuộc'} miền tô và $0${duoi ? '\\le' : '<'}${c}$ nên miền tô là $${e1}${sg}${c}$.`, D('Thay một điểm không nằm trên bờ (thường là $O$) để chọn dấu bất đẳng thức.', '', [L`$${b}\cdot0+${a}\cdot0=0$`]))], kl: L`Chọn $${e1}${sg}${c}$.`, gy: 'Viết phương trình bờ $d$ rồi thử điểm $O$.', kt: 'Miền nghiệm của $ax+by\\le c$: nửa mặt phẳng bờ $ax+by=c$ chứa các điểm thoả bất đẳng thức.', figDe: figMien(a, b, duoi) };
} });
// I.9 tích phân và diện tích
function figS12() { const f = new Fig(), g = x => 0.45 * (x + 1) * (x - 1) * (x - 3); const s = 0.9;
  const p1 = [], p2 = []; for (let i = 0; i <= 50; i++) { const x = -1 + 2 * i / 50; p1.push([x * s, g(x) * s]); } p1.push([s, 0], [-s, 0]); for (let i = 0; i <= 50; i++) { const x = 1 + 2 * i / 50; p2.push([x * s, g(x) * s]); } p2.push([3 * s, 0]);
  f.fill(p1, '#22D1FD', 0.3).fill(p2, '#FFE08A', 0.6); f.arrow([-1.8, 0], [4.2, 0]); f.arrow([0, -1.5], [0, 2.6]); f.curve(x => [x * s, g(x) * s], -1.35, 3.55, 'thay');
  [-1, 1, 3].forEach(v => f.dot([v * s, 0])); f.lab('−1', [-s, 0], { up: 1, pref: 135 }).lab('1', [s, 0], { up: 1, pref: 60 }).lab('3', [3 * s, 0], { up: 1, pref: 60 }).lab('O', [0, 0], { pref: -135 }).lab('x', [4.2, 0]).lab('y', [0, 2.6]);
  f.lab('S_1', [0.35, 0.55], { at: [0.35, 0.5] }).lab('S_2', [1.85, -0.55], { at: [1.85, -0.5] }); return f.svg(); }
M.push({ id: 'B-I9', lop: 12, dang: '12.13.1', muc: 'TH', loai: 'TN', gen(R, goc) {
  let S1, S2; for (;;) { if (goc) { S1 = 5; S2 = 3; } else { S1 = R.i(3, 9); S2 = R.i(2, 8); } if (goc || (S1 !== S2 && S1 - S2 !== S2 - S1 && Math.abs(S1 - S2) !== S1 + S2)) break; }
  const v = S1 - S2, opts = [v, S1 + S2, S2 - S1, -(S1 + S2)].map(x => x + '.');
  return { q: L`Cho hàm số $y=f(x)$ liên tục trên đoạn $[-1;3]$ có đồ thị như hình vẽ dưới đây. Biết diện tích hai phần hình phẳng tô màu lần lượt là $S_1=${S1}$ và $S_2=${S2}$. Giá trị của tích phân $\displaystyle\int_{-1}^{3}f(x)\,\mathrm dx$ bằng`, opts, steps: [st(L`Trên $[-1;1]$ đồ thị nằm trên trục hoành: $\displaystyle\int_{-1}^1f=S_1=${S1}$; trên $[1;3]$ nằm dưới: $\displaystyle\int_1^3f=-S_2=-${S2}$.`, D(L`$f\ge0$ thì $\int f=S$; $f\le0$ thì $\int f=-S$.`, 'Đọc vị trí đồ thị so với trục hoành.', [L`$\int_{-1}^1 f=${S1}$, $\int_1^3 f=-${S2}$`])), st(L`$\displaystyle\int_{-1}^3f=${S1}-${S2}=${v}$.`, D('Cộng hai tích phân.', '', [L`$${v}$`]))], kl: L`Chọn $${v}$.`, gy: 'Phần dưới trục hoành mang dấu âm.', kt: L`$\int_a^b f$ = diện tích phía trên − diện tích phía dưới trục hoành.`, figDe: figS12() };
} });
// I.10 tiệm cận từ BBT
M.push({ id: 'B-I10', lop: 12, dang: '12.3.5', muc: 'NB', loai: 'TN', gen(R, goc) {
  let x0, L1, L2, kieu; if (goc) { x0 = 1; L1 = -2; L2 = 3; kieu = 0; } else { x0 = R.i(-2, 3); L1 = R.i(-3, 3); L2 = R.i(-3, 4); kieu = R.pick([0, 1, 2]); if (kieu === 0 && L1 === L2) L2 = L1 + 2; }
  // kieu 0: L1≠L2 (3 TC); 1: L1=L2 (2 TC); 2: trái -∞ (L1 không có)
  if (kieu === 1) L2 = L1; const n = kieu === 0 ? 3 : 2;
  const lv = kieu === 2 ? '−∞' : (L1 < 0 ? '−' + -L1 : '' + L1), rv = L2 < 0 ? '−' + -L2 : '' + L2;
  const fig = bbt(['−∞', '' + (x0 < 0 ? '−' + -x0 : x0), '+∞'], ['+', '-'], [], [{ v: lv, y: 'bot' }, { tr: { v: '+∞', y: 'top' }, ph: { v: '+∞', y: 'top' } }, { v: rv, y: 'bot' }]);
  const opts = [n, ...[1, 2, 3, 4].filter(v => v !== n).slice(0, 3)].map(v => v + '.');
  const ngang = kieu === 0 ? L`$y=${L1}$ và $y=${L2}$` : kieu === 1 ? L`$y=${L1}$ (hai phía cùng giới hạn)` : L`$y=${L2}$ (phía $-\infty$ không có giới hạn hữu hạn)`;
  return { q: L`Cho hàm số $y=f(x)$ có bảng biến thiên như hình dưới đây. Tổng số đường tiệm cận đứng và tiệm cận ngang của đồ thị hàm số đã cho là`, opts, steps: [st(L`$\lim_{x\to${x0}^\pm}f(x)=+\infty$ nên $x=${x0}$ là tiệm cận đứng.`, D('Có giới hạn một phía vô cực tại $x_0$ thì $x=x_0$ là tiệm cận đứng.', 'Đọc ở cột có hai gạch.', [L`$x=${x0}$`])), st(L`Tiệm cận ngang: ${ngang}.`, D('Giới hạn hữu hạn khi $x\\to\\pm\\infty$ cho tiệm cận ngang; hai giới hạn bằng nhau chỉ tính 1 đường.', 'Đọc hai đầu bảng.', [L`Có ${n - 1} tiệm cận ngang`])), st(L`Tổng cộng ${n} đường.`, D('Cộng lại.', '', [L`${n}`]))], kl: L`Chọn ${n}.`, gy: 'Đọc giới hạn ở hai đầu bảng và ở cột có hai gạch.', kt: 'Tiệm cận ngang: giới hạn hữu hạn tại vô cực; tiệm cận đứng: giới hạn vô cực tại điểm.', figDe: fig };
} });
// I.11 cấp số nhân
M.push({ id: 'B-I11', lop: 11, dang: '11.7.2', muc: 'NB', loai: 'TN', gen(R, goc) {
  let u1, q; for (;;) { if (goc) { u1 = 2; q = 2; } else { u1 = R.pick([1, 2, 3, 5]); q = R.pick([2, 3, -2, -3]); } const u3 = u1 * q * q, u5 = u3 * q * q, o = [u5, -u5, 2 * u3 - u1, u3 * Math.abs(q)]; if (goc || uniq(o)) break; }
  const u3 = u1 * q * q, u5 = u3 * q * q, opts = [u5, u3 * Math.abs(q), 2 * u3 - u1, -u5].map(v => v + '.');
  return { q: L`Cho cấp số nhân $(u_n)$ có $u_1=${u1}$ và $u_3=${u3}$. Giá trị của $u_5$ bằng`, opts, steps: [st(L`$u_3=u_1q^2$ nên $q^2=${q * q}$.`, D(L`$u_n=u_1q^{n-1}$.`, '', [L`$q^2=\dfrac{${u3}}{${u1}}=${q * q}$`])), st(L`$u_5=u_3\cdot q^2=${u3}\cdot${q * q}=${u5}$.`, D(L`$u_5=u_1q^4=u_3q^2$.`, 'Không cần tìm dấu của $q$.', [L`$${u5}$`]))], kl: L`Chọn $${u5}$.`, gy: '$u_5=u_3\\cdot q^2$.', kt: L`$u_n=u_1q^{n-1}$; $u_{k}^2=u_{k-m}u_{k+m}$.` };
} });
// I.12 số trung bình mẫu ghép nhóm
M.push({ id: 'B-I12', lop: 11, dang: '11.9.1', muc: 'NB', loai: 'TN', gen(R, goc) {
  let f; for (;;) { f = goc ? [5, 10, 15, 10] : [R.i(2, 8), R.i(5, 12), R.i(6, 15), R.i(3, 12)]; const n = f.reduce((a, b) => a + b), s = f.reduce((a, v, i) => a + v * (15 + 10 * i), 0), x = s / n; if (goc || (Number.isInteger(x * 10) && uniq([x, 30, x - 5, x + 5]))) break; }
  const n = f.reduce((a, b) => a + b), s = f.reduce((a, v, i) => a + v * (15 + 10 * i), 0), x = s / n, opts = [x, 30, x - 1, x + 2.5].map(v => fmt(v) + '.');
  if (goc) { opts[1] = '30.'; opts[2] = '31,5.'; opts[3] = '35.'; }
  return { q: L`Cho mẫu số liệu ghép nhóm có bảng tần số như sau:\n| Nhóm | $[10;20)$ | $[20;30)$ | $[30;40)$ | $[40;50)$ |\n|---|---|---|---|---|\n| Tần số | ${f.join(' | ')} |\nSố trung bình của mẫu số liệu ghép nhóm trên bằng`, opts, steps: [st(L`Giá trị đại diện: $15;\ 25;\ 35;\ 45$; cỡ mẫu $n=${n}$.`, D('Giá trị đại diện là trung điểm mỗi nhóm.', '', [L`$n=${f.join('+')}=${n}$`])), st(L`$\bar x=\dfrac{${f.map((v, i) => v + '\\cdot' + (15 + 10 * i)).join('+')}}{${n}}=${fmt(x)}$.`, D(L`$\bar x=\dfrac{\sum n_ic_i}{n}$.`, '', [L`$\dfrac{${s}}{${n}}=${fmt(x)}$`]))], kl: L`Chọn $${fmt(x)}$.`, gy: 'Dùng giá trị đại diện là trung điểm nhóm.', kt: L`$\bar x=\dfrac{n_1c_1+\dots+n_kc_k}{n}$.` };
} });
// II.1 hàm phân thức (x−h)+k²/(x−h)+v
M.push({ id: 'B-II1', lop: 12, dang: '12.1.4', muc: 'TH', loai: 'DS', gen(R, goc) {
  let h, k, v, s; if (goc) { h = -1; k = 1; v = 0; s = 3; } else { h = R.i(-2, 2); k = R.pick([1, 2]); v = R.i(-2, 2); s = R.pick([2, 3]); }
  const num = poly([1, v - 2 * h, h * h - v * h + k * k]), den = poly([1, -h]), fpn = poly([1, -2 * h, h * h - k * k]);
  const u = k + s, fend = [u * u + k * k + v * u, u]; const g = gcd(fend[0], fend[1]);
  const lineTrue = poly([2, -2 * h + v]), lineClaim = poly([2, -2 * h + v - 1]);
  const y = [L`Đạo hàm của hàm số đã cho là $f'(x)=\dfrac{${fpn}}{(${den})^2}$ với mọi $x\ne${h}$.`, L`Hàm số đã cho đạt cực đại tại $x=${h + k}$ và đạt cực tiểu tại $x=${h - k}$.`, L`Giá trị lớn nhất của hàm số $y=f(x)$ trên đoạn $[${h + k};${h + k + s}]$ bằng $${fr(fend[0], fend[1])}$.`, L`Đường thẳng đi qua hai điểm cực trị của đồ thị hàm số $y=f(x)$ có phương trình là $y=${lineClaim}$.`];
  const steps = [st(L`$f'(x)=\dfrac{(2x${sgn(v - 2 * h)})(${den})-(${num})}{(${den})^2}=\dfrac{${fpn}}{(${den})^2}$. a) Đúng.`, D(L`$\left(\dfrac uv\right)'=\dfrac{u'v-uv'}{v^2}$.`, 'Khai triển tử rồi rút gọn.', [L`Tử $=${fpn}$`])), Object.assign(st(L`$f'(x)=0\iff x=${h - k}$ hoặc $x=${h + k}$; $f'$ đổi dấu $+\to-$ tại $x=${h - k}$ nên đó là điểm cực đại, $x=${h + k}$ là cực tiểu. b) Sai.`, D('$f\'$ đổi dấu từ + sang − là cực đại, từ − sang + là cực tiểu.', 'Tử là tam thức bậc hai, dương ngoài hai nghiệm.', [L`CĐ: $x=${h - k}$; CT: $x=${h + k}$`])), {}), st(L`Trên $[${h + k};${h + k + s}]$ có $f'(x)\ge0$ nên $f$ đồng biến, GTLN $=f(${h + k + s})=${fr(fend[0], fend[1])}$. c) Đúng.`, D('Hàm đồng biến trên đoạn thì GTLN tại đầu mút phải.', '', [L`$f(${h + k + s})=${fr(fend[0], fend[1])}$`])), st(L`Hai điểm cực trị $(${h - k};${v - 2 * k})$ và $(${h + k};${v + 2 * k})$ thuộc đường thẳng $y=${lineTrue}$, khác $y=${lineClaim}$. d) Sai.`, D(L`Với $y=\dfrac{u}{v}$, tại điểm cực trị $y=\dfrac{u'}{v'}$.`, 'Lấy đạo hàm tử chia đạo hàm mẫu.', [L`$y=\dfrac{2x${sgn(v - 2 * h)}}{1}$`]))];
  steps.forEach((s2, i) => s2.lab = 'abcd'[i] + ') ');
  return { q: L`Cho hàm số $y=f(x)=\dfrac{${num}}{${den}}$.`, y, dap: 'ĐSĐS', steps, pt: 'Tính $f\'(x)$, xét dấu để tìm cực trị và đơn điệu.', kl: 'a) Đúng; b) Sai; c) Đúng; d) Sai.', gy: 'Dùng quy tắc đạo hàm của thương.', kt: L`$\left(\dfrac uv\right)'=\dfrac{u'v-uv'}{v^2}$; đường thẳng qua 2 cực trị của $\dfrac{ax^2+bx+c}{dx+e}$ là $y=\dfrac{2ax+b}{d}$.` };
} });
function sgn(v) { return v < 0 ? '-' + Math.abs(v) : v === 0 ? '' : '+' + v; }
// II.2 thi sát hạch
M.push({ id: 'B-II2', lop: 12, dang: '12.19.2', muc: 'TH', loai: 'DS', gen(R, goc) {
  let p, q1, q2; if (goc) { p = 80; q1 = 75; q2 = 30; } else { p = R.pick([60, 70, 80, 90]); q1 = R.pick([60, 70, 75, 80, 85]); q2 = R.pick([20, 25, 30, 40]); }
  const a = p * q1, b = (100 - p) * q2, T = a + b, U = p * 100 + T - a; // đơn vị 1/10000
  const g1 = gcd(a, T), g2 = gcd(a, U), cN = a / g1, cD = T / g1;
  const y = [L`Xác suất để thí sinh đó vượt qua cả hai phần thi bằng $${fmt(a / 1e4)}$.`, L`Xác suất để thí sinh đó vượt qua phần thực hành bằng $${fmt(T / 1e4)}$.`, L`Biết rằng thí sinh đó vượt qua phần thực hành, xác suất để thí sinh đó cũng vượt qua phần lý thuyết bằng $\dfrac{${cN - 1}}{${cD}}$.`, L`Biết rằng thí sinh đó vượt qua ít nhất một trong hai phần thi, xác suất để thí sinh đó vượt qua cả hai phần thi bằng $${fr(a / g2, U / g2)}$.`];
  const steps = [st(L`$P(L\cap T)=${fmt(p / 100)}\cdot${fmt(q1 / 100)}=${fmt(a / 1e4)}$. Đúng.`, D(L`$P(A\cap B)=P(A)P(B\mid A)$.`, '', [L`$${fmt(a / 1e4)}$`])), st(L`$P(T)=${fmt(a / 1e4)}+${fmt((100 - p) / 100)}\cdot${fmt(q2 / 100)}=${fmt(T / 1e4)}$. Đúng.`, D('Xác suất toàn phần.', '', [L`$${fmt(T / 1e4)}$`])), st(L`$P(L\mid T)=\dfrac{${fmt(a / 1e4)}}{${fmt(T / 1e4)}}=${fr(cN, cD)}\ne\dfrac{${cN - 1}}{${cD}}$. Sai.`, D('Bayes.', '', [L`$${fr(cN, cD)}$`])), st(L`$P(L\cup T)=${fmt(p / 100)}+${fmt(T / 1e4)}-${fmt(a / 1e4)}=${fmt(U / 1e4)}$; $P(L\cap T\mid L\cup T)=\dfrac{${fmt(a / 1e4)}}{${fmt(U / 1e4)}}=${fr(a / g2, U / g2)}$. Đúng.`, D(L`$P(A\cup B)=P(A)+P(B)-P(AB)$; vì $L\cap T\subset L\cup T$ nên $P(L\cap T\mid L\cup T)=\dfrac{P(L\cap T)}{P(L\cup T)}$.`, '', [L`$${fr(a / g2, U / g2)}$`]))];
  steps.forEach((s2, i) => s2.lab = 'abcd'[i] + ') ');
  return { q: L`Trong một kỳ thi sát hạch lái xe gồm hai phần lý thuyết và thực hành. Thống kê cho thấy $${p}\%$ thí sinh vượt qua phần lý thuyết. Trong số những thí sinh vượt qua phần lý thuyết, có $${q1}\%$ vượt qua phần thực hành. Trong số những thí sinh không vượt qua phần lý thuyết, chỉ có $${q2}\%$ vượt qua phần thực hành. Chọn ngẫu nhiên một thí sinh tham gia kỳ thi.`, y, dap: 'ĐĐSĐ', steps, pt: 'Gọi $L$: vượt lý thuyết, $T$: vượt thực hành; dùng công thức nhân, toàn phần, Bayes.', kl: 'a) Đúng; b) Đúng; c) Sai; d) Đúng.', gy: 'Vẽ sơ đồ cây hai tầng.', kt: L`$P(A\mid B)=\dfrac{P(AB)}{P(B)}$; $P(A\cup B)=P(A)+P(B)-P(AB)$.` };
} });
// II.3 chi phí biên
M.push({ id: 'B-II3', lop: 12, dang: '12.12.6', muc: 'VD', loai: 'DS', gen(R, goc) {
  let al, be, ga, C0, x1, x2; for (;;) { if (goc) { al = 0.06; be = 2.4; ga = 30; C0 = 20; x1 = 10; x2 = 30; } else { al = R.pick([0.03, 0.06, 0.09]); be = R.pick([1.2, 1.8, 2.4]); ga = R.pick([20, 25, 30, 40]); C0 = R.pick([10, 15, 20, 30]); x1 = 10; x2 = R.pick([20, 30, 40]); } if (be * be - 4 * al * ga < 0) break; }
  const C = x => al / 3 * x ** 3 - be / 2 * x * x + ga * x + C0, r = v => Math.round(v * 1e6) / 1e6;
  const y = [L`Trên đoạn $[0;50]$, hàm số tổng chi phí $C(x)$ là một nguyên hàm của hàm số chi phí biên $c(x)$ thỏa mãn $C(0)=${C0}$.`, L`Tổng chi phí để xưởng sản xuất ${x1} sản phẩm bằng $${fmt(r(C(x1) - C0))}$ triệu đồng.`, L`Chi phí tăng thêm khi xưởng tăng sản lượng từ $a$ sản phẩm lên $b$ sản phẩm ($0\le a<b\le 50$) được tính bởi công thức $\Delta C=\displaystyle\int_a^bc(x)\,\mathrm dx$.`, L`Khi xưởng tăng mức sản lượng từ ${x1} sản phẩm lên ${x2} sản phẩm thì chi phí tăng thêm bằng $${fmt(r(C(x2) - C(x1)))}$ triệu đồng.`];
  const Cs = `${fmt(r(al / 3))}x^3-${fmt(be / 2)}x^2+${ga}x+${C0}`;
  const steps = [st(L`$C'(x)=c(x)$ nên $C$ là một nguyên hàm của $c$, và $C(0)=${C0}$. Đúng.`, D('Hàm số có đạo hàm bằng $c(x)$ là một nguyên hàm của $c(x)$.', '', [L`Đúng theo định nghĩa`])), st(L`$C(x)=${Cs}$; $C(${x1})=${fmt(r(C(x1)))}\ne${fmt(r(C(x1) - C0))}$. Sai.`, D(L`$\int x^n\,\mathrm dx=\dfrac{x^{n+1}}{n+1}+C$.`, 'Dùng $C(0)=' + C0 + '$ để tìm hằng số.', [L`$C(${x1})=${fmt(r(C(x1)))}$`])), st(L`$\Delta C=C(b)-C(a)=\displaystyle\int_a^bc(x)\,\mathrm dx$. Đúng.`, D('Newton – Leibniz.', '', [L`Đúng`])), st(L`$C(${x2})-C(${x1})=${fmt(r(C(x2)))}-${fmt(r(C(x1)))}=${fmt(r(C(x2) - C(x1)))}$. Đúng.`, D('Tính hiệu hai giá trị.', '', [L`$${fmt(r(C(x2) - C(x1)))}$`]))];
  steps.forEach((s2, i) => s2.lab = 'abcd'[i] + ') ');
  return { q: L`Một xưởng sản xuất đồ gỗ thủ công có chi phí cố định ban đầu (chi phí khi chưa sản xuất sản phẩm nào) là $C(0)=${C0}$ triệu đồng. Khi xưởng sản xuất $x$ sản phẩm ($0\le x\le 50$), chi phí biên (tốc độ thay đổi của tổng chi phí theo số lượng sản phẩm) được mô tả bởi hàm số $c(x)=C'(x)=${fmt(al)}x^2-${fmt(be)}x+${ga}$ (triệu đồng/sản phẩm), trong đó $C(x)$ (triệu đồng) là tổng chi phí sản xuất $x$ sản phẩm.`, y, dap: 'ĐSĐĐ', steps, pt: L`Tìm $C(x)$ bằng nguyên hàm với $C(0)=${C0}$.`, kl: 'a) Đúng; b) Sai; c) Đúng; d) Đúng.', gy: 'Nhớ cộng chi phí cố định khi tính tổng chi phí.', kt: L`$C(b)-C(a)=\int_a^b C'(x)\,\mathrm dx$.` };
} });
// II.4 thiết bị bay
function figDrone() { const f = new Fig(); f.seg([-0.5, 0], [5.2, 0], 'thay'); f.arrow([0, 0], [0, 4.1]); const K = [0, 1.2], A = [1.6, 3.2], I = [0, 3.2], M = [4.3, 0];
  f.seg(I, A, 'khuat').seg(K, A, 'khuat').seg(A, M, 'thay').seg([A[0], 0], A, 'giong'); [K, A, I, M].forEach(p => f.dot(p)); f.rightAngle([A[0], 0], [1, 0], [0, 1]);
  f.lab('K', K).lab('A', A).lab('I', I).lab('M', M).lab('z', [0, 4.1]).lab('O', [0, 0], { pref: -135 }); return f.svg(); }
M.push({ id: 'B-II4', lop: 12, dang: '12.15.7', muc: 'VDC', loai: 'DS', gen(R, goc) {
  const C = goc ? 0 : R.pick([1, 2]);
  const P = [{ H: 12, zK: 4, Rr: 10, v: [4, -3], F: [9, 12], t: 3 }, { H: 16, zK: 4, Rr: 13, v: [5, 0], F: [0, 17], t: 2 }, { H: 8, zK: 2, Rr: 10, v: [0, -5], F: [14, 0], t: 4 }][C];
  const r = Math.sqrt(P.Rr ** 2 - (P.H - P.zK) ** 2), rho = Math.hypot(...P.F), M0 = [P.F[0] - P.t * P.v[0], P.F[1] - P.t * P.v[1]], amin = Math.hypot(rho - r, P.H), amax = 2 * P.H;
  const pr = (c, d) => d === 0 ? `${c}` : `${c}${d < 0 ? '-' : '+'}${Math.abs(d)}t`;
  const y = [L`Quỹ đạo chuyển động của thiết bị bay $A$ là một đường tròn nằm trong mặt phẳng $(P)$ có tâm $I(0;0;${P.H})$ và bán kính $r=${fmt(r)}$ m.`, L`Đường ray $d$ có phương trình tham số là $\begin{cases}x=${pr(M0[0], P.v[0])}\\y=${pr(M0[1], P.v[1])}\\z=0\end{cases}$ $(t\in\mathbb R)$ và tốc độ chuyển động của xe tự hành $M$ bằng $5$ m/s.`, L`Trong quá trình di chuyển của thiết bị bay $A$ và xe tự hành $M$ $(t\ge0)$, khoảng cách giữa $A$ và $M$ đạt giá trị nhỏ nhất bằng $${fmt(amin)}$ m tại thời điểm $t=${P.t + 1}$ giây.`, L`Để duy trì kết nối tín hiệu quang học ổn định giữa thiết bị bay $A$ và xe tự hành $M$, góc giữa đoạn thẳng $AM$ và phương thẳng đứng không được vượt quá $60^\circ$. Khi điều kiện kết nối này được thỏa mãn, gọi $M_{\max}$ và $m_{\min}$ lần lượt là khoảng cách lớn nhất và nhỏ nhất giữa $A$ và $M$ (đơn vị: mét) thì $M_{\max}+m_{\min}=${fmt(amax + amin)}$.`];
  const steps = [st(L`$A$ ở độ cao $${P.H}$, $AK=${P.Rr}$: hình chiếu của $K$ lên mặt $z=${P.H}$ là $I(0;0;${P.H})$, $IA=\sqrt{${P.Rr}^2-${P.H - P.zK}^2}=${fmt(r)}$. Đúng.`, D('Định lí Pythagore trong tam giác vuông $KIA$.', '', [L`$r=${fmt(r)}$`])), st(L`$d$ qua $M_0(${M0[0]};${M0[1]};0)$, VTCP $\vec v$; tốc độ $|\vec v|=5$. Đúng.`, D('Chuyển động thẳng đều: $M(t)=M_0+t\\vec v$; tốc độ là độ dài vectơ vận tốc.', '', [L`$|\vec v|=5$`])), st(L`Khoảng cách từ $O$ đến $d$ nhỏ nhất bằng $${fmt(rho)}$ tại $t=${P.t}$; $AM_{\min}=\sqrt{(${fmt(rho)}-${fmt(r)})^2+${P.H}^2}=${fmt(amin)}$ tại $t=${P.t}$, không phải $t=${P.t + 1}$. Sai.`, D(L`$AM^2=h^2+(\text{khoảng cách ngang})^2$; khoảng cách ngang nhỏ nhất $=OM-r$.`, 'Tìm $t$ để $\\overrightarrow{OM}\\perp\\vec v$.', [L`$t=${P.t}$`])), st(L`Góc với phương thẳng đứng $\le60^\circ\iff AM\le\dfrac{${P.H}}{\cos60^\circ}=${amax}$; nhỏ nhất $${fmt(amin)}$. Tổng $=${fmt(amax + amin)}$. Đúng.`, D(L`$\cos\theta=\dfrac{h}{AM}$.`, '', [L`$M_{\max}=${amax}$, $m_{\min}=${fmt(amin)}$`]))];
  steps.forEach((s2, i) => s2.lab = 'abcd'[i] + ') ');
  return { q: L`Trong không gian với hệ trục tọa độ $Oxyz$ (đơn vị trên mỗi trục là 1 m, mặt phẳng $(Oxy)$ trùng với mặt đất và trục $Oz$ hướng thẳng đứng lên trên), một trạm điều khiển trung tâm đặt cố định tại điểm $K(0;0;${P.zK})$. Một thiết bị bay không người lái $A$ bay tuần tra ở độ cao không đổi $${P.H}$ m so với mặt đất sao cho luôn cách trạm điều khiển $K$ một khoảng không đổi bằng $${P.Rr}$ mét. Trên mặt đất $(Oxy)$, một xe tự hành $M$ xuất phát lúc $t=0$ (giây) từ vị trí $M_0(${M0[0]};${M0[1]};0)$ và chuyển động thẳng đều dọc theo đường ray $d$ với vectơ vận tốc $\vec v=(${P.v[0]};${P.v[1]};0)$ (m/s).`, y, dap: 'ĐĐSĐ', steps, pt: 'Tách khoảng cách $AM$ thành phần đứng (hiệu độ cao) và phần ngang trên mặt đất.', kl: 'a) Đúng; b) Đúng; c) Sai; d) Đúng.', gy: 'Vẽ mặt cắt đứng qua trục $Oz$ và điểm $M$.', kt: L`$AM^2=(z_A-z_M)^2+d_{ngang}^2$; $\cos\theta=\dfrac{h}{AM}$.`, figLg: figDrone() };
} });
// III.1 khoảng cách với góc nhị diện
function figChopVuong(lg) { const P = { A: [0, 4, 0], B: [0, 0, 0], C: [4, 0, 0], D: [4, 4, 0], S: [0, 4, 4.4] }; const f = new Fig(); const p = k => pr3(P[k] || k, 0.42);
  const Mv = [0, 2, 0], H = [0.8, 3.2, 0], K = [0.8 * 0.62, 4 - 0.8 * 0.62, 4.4 * 0.38];
  f.seg(p('S'), p('B'), 'thay').seg(p('B'), p('C'), 'thay').seg(p('C'), p('D'), 'thay').seg(p('S'), p('C'), 'thay').seg(p('S'), p('D'), 'thay');
  f.seg(p('S'), p('A'), 'khuat').seg(p('A'), p('B'), 'khuat').seg(p('A'), p('D'), 'khuat').seg(pr3(Mv, 0.42), p('D'), 'khuat').seg(p('S'), pr3(Mv, 0.42), 'khuat');
  if (lg) { f.seg(p('A'), pr3(H, 0.42), 'khuat').seg(p('S'), pr3(H, 0.42), 'khuat').seg(p('A'), pr3(K, 0.42), 'khuat'); f.dot(pr3(H, 0.42)).lab('H', pr3(H, 0.42)); f.dot(pr3(K, 0.42)).lab('K', pr3(K, 0.42)); }
  ['A', 'B', 'C', 'D', 'S'].forEach(k => f.lab(k, p(k))); f.dot(pr3(Mv, 0.42)).lab('M', pr3(Mv, 0.42)); return f.svg(); }
M.push({ id: 'B-III1', lop: 11, dang: '11.26.1.4', muc: 'VD', loai: 'TLN', gen(R, goc) {
  const a = goc ? 4 : R.pick([2, 3, 4, 6]), th = goc ? 120 : R.pick([120, 135, 150]), ph = 180 - th;
  const SA = a * Math.SQRT2 / 2 * Math.tan(ph * Math.PI / 180), hA = 1 / Math.sqrt(1 / SA ** 2 + 5 / a ** 2), d = 2 * hA, ans = fmt(Math.round(d * 100) / 100);
  const SAs = ph === 60 ? `\\dfrac{${a}\\sqrt6}{2}` : ph === 45 ? `\\dfrac{${a}\\sqrt2}{2}` : `\\dfrac{${a}\\sqrt6}{6}`;
  const steps = [st(L`Gọi $O=AC\cap BD$. Vì $BD\perp AC$, $BD\perp SA$ nên $[S,BD,A]=\widehat{SOA}$ và $[S,BD,C]=180^\circ-\widehat{SOA}$, suy ra $\widehat{SOA}=${ph}^\circ$, $SA=AO\tan${ph}^\circ=${SAs}$.`, D('Góc nhị diện có số đo bằng góc phẳng nhị diện; hai nhị diện $[S,BD,A]$ và $[S,BD,C]$ bù nhau.', '', [L`$AO=\dfrac{${a}\sqrt2}{2}$`])), st(L`$AC$ cắt $MD$ tại $I$ với $\dfrac{IC}{IA}=\dfrac{CD}{AM}=2$ nên $d(C,(SMD))=2d(A,(SMD))$.`, D('$AM\\parallel CD$ nên tam giác $IAM\\backsim ICD$ (tỉ số $AM:CD=1:2$).', 'Đổi khoảng cách từ $C$ sang $A$.', [L`$d(C)=2d(A)$`])), st(L`Kẻ $AH\perp MD$, $AK\perp SH$ thì $AK=d(A,(SMD))$; $AH=\dfrac{AM\cdot AD}{MD}=\dfrac{${a}}{\sqrt5}$.`, D('Đường cao tam giác vuông $AMD$: $AH=\\dfrac{AM\\cdot AD}{MD}$.', '', [L`$MD=\dfrac{${a}\sqrt5}{2}$`])), st(L`$\dfrac1{AK^2}=\dfrac1{SA^2}+\dfrac1{AH^2}$, $AK\approx${fmt(hA, 4)}$; $d(C,(SMD))=2AK\approx${fmt(d, 4)}$.`, D(L`$\dfrac1{h^2}=\dfrac1{b^2}+\dfrac1{c^2}$.`, '', [L`$\approx${ans}$`]))];
  return { q: L`Cho hình chóp $S.ABCD$ có đáy $ABCD$ là hình vuông cạnh bằng ${a}, cạnh bên $SA$ vuông góc với mặt phẳng đáy. Biết số đo của góc nhị diện $[S,BD,C]$ bằng $${th}^\circ$. Gọi $M$ là trung điểm của cạnh $AB$. Tính khoảng cách từ điểm $C$ đến mặt phẳng $(SMD)$ (không làm tròn kết quả các phép tính trung gian, chỉ làm tròn kết quả cuối cùng đến hàng phần trăm).`, a: ans, steps, kl: L`$d(C,(SMD))\approx${ans}$.`, gy: 'Đổi khoảng cách từ $C$ sang $A$ nhờ giao điểm của $AC$ và $MD$.', kt: 'Hai nhị diện kề bù có số đo bù nhau; $\\dfrac1{h^2}=\\dfrac1{b^2}+\\dfrac1{c^2}$.', figDe: figChopVuong(false), figLg: figChopVuong(true) };
} });
// III.2 hệ 3 ẩn
M.push({ id: 'B-III2', lop: 10, dang: '10.103.5', muc: 'TH', loai: 'TLN', gen(R, goc) {
  let A, B, C; if (goc) { A = 12; B = 15; C = 18; } else { A = R.i(5, 20); B = R.i(5, 20); C = R.i(5, 20); }
  const e1 = 2 * A + B, e2 = A + 2 * C, e3 = B + 3 * C, s = A + B + C;
  const steps = [st(L`Gọi $a$, $b$, $c$ (triệu đồng) là giá của $A$, $B$, $C$: $\begin{cases}2a+b=${e1}\\a+2c=${e2}\\b+3c=${e3}\end{cases}$`, D('Mỗi dữ kiện mua hàng cho một phương trình bậc nhất.', '', [L`Hệ ba phương trình ba ẩn`])), st(L`Từ phương trình 2: $a=${e2}-2c$; thay vào phương trình 1: $b=${e1}-2a=${e1 - 2 * e2}+4c$; thay vào phương trình 3: $7c=${e3 - e1 + 2 * e2}$, $c=${C}$.`, D('Phương pháp thế.', '', [L`$c=${C}$`])), st(L`$a=${A}$, $b=${B}$, $a+b+c=${s}$.`, D('Thay ngược lại.', '', [L`$${s}$`]))];
  return { q: L`Tại một cửa hàng điện máy có bán ba mặt hàng là $A$, $B$ và $C$ (đơn giá của mỗi mặt hàng là không đổi). Biết rằng tổng số tiền mua 2 mặt hàng $A$ và 1 mặt hàng $B$ hết ${e1} triệu đồng; mua 1 mặt hàng $A$ và 2 mặt hàng $C$ hết ${e2} triệu đồng; mua 1 mặt hàng $B$ và 3 mặt hàng $C$ hết ${e3} triệu đồng. Hỏi tổng giá tiền khi mua 1 mặt hàng $A$, 1 mặt hàng $B$ và 1 mặt hàng $C$ hết bao nhiêu triệu đồng?`, a: '' + s, steps, kl: L`Tổng giá là $${s}$ triệu đồng.`, gy: 'Đặt ẩn là đơn giá từng mặt hàng rồi giải hệ bằng phương pháp thế.', kt: 'Giải hệ bậc nhất ba ẩn bằng phương pháp thế.' };
} });
// III.3 lợi nhuận sau thuế
M.push({ id: 'B-III3', lop: 12, dang: '12.5.2', muc: 'VD', loai: 'TLN', gen(R, goc) {
  let x0, r, c, p0, be, ga, de, P; for (let it = 0; it < 500; it++) { if (goc) { x0 = 10; r = -4; c = 10; p0 = 400; de = 100; } else { x0 = R.pick([8, 10, 12]); r = R.pick([-2, -4, -6]); c = R.pick([10, 20]); p0 = R.pick([400, 500, 600]); de = R.pick([100, 200]); }
    if ((x0 + r) % 2) continue; be = 0.9 * c + 1.5 * (x0 + r); ga = 0.9 * p0 + 3 * x0 * r; P = x => 0.9 * x * (p0 - c * x) - (x ** 3 - be * x * x + ga * x + de); if (goc || (Number.isInteger(be) && ga > 0 && p0 - 30 * c > 0 && P(x0) > 0 && P(x0) < 1e4)) break; }
  const steps = [st(L`Lợi nhuận sau thuế: $P(x)=90\%\cdot x(${p0}-${c}x)-(x^3-${be}x^2+${ga}x+${de})=${poly([-1, be - 0.9 * c, 0.9 * p0 - ga, -de])}$.`, D('Lợi nhuận sau thuế = doanh thu − thuế − chi phí = 90% doanh thu − chi phí.', '', [L`$P(x)=${poly([-1, be - 0.9 * c, 0.9 * p0 - ga, -de])}$`])), st(L`$P'(x)=${poly([-3, 2 * (be - 0.9 * c), 0.9 * p0 - ga])}=0\iff x=${x0}$ (nhận) hoặc $x=${r}$ (loại).`, D(L`$(x^n)'=nx^{n-1}$.`, '', [L`$x=${x0}$`])), st(L`$P$ đạt lớn nhất tại $x=${x0}$: $P(${x0})=${fmt(P(x0))}$ nghìn đồng.`, D('$P\'$ đổi dấu + sang − tại $x_0$.', '', [L`$${fmt(P(x0))}$`]))];
  return { q: L`Một cơ sở sản xuất và tiêu thụ hết $x$ sản phẩm mỗi ngày ($x\in\mathbb N^*$, $1\le x\le 30$). Biết tổng chi phí sản xuất $x$ sản phẩm là $C(x)=${poly([1, -be, ga, de])}$ (nghìn đồng) và giá bán mỗi sản phẩm được xác định bởi công thức $p(x)=${p0}-${c}x$ (nghìn đồng). Ngoài chi phí sản xuất, cơ sở phải nộp khoản thuế tiêu thụ bằng $10\%$ tổng doanh thu. Lợi nhuận sau thuế lớn nhất mà cơ sở có thể đạt được trong một ngày là bao nhiêu nghìn đồng?`, a: fmt(P(x0)), steps, kl: L`$${fmt(P(x0))}$ nghìn đồng.`, gy: 'Lợi nhuận sau thuế = 90% doanh thu − chi phí.', kt: 'Khảo sát hàm bậc ba trên đoạn bằng đạo hàm.' };
} });
// III.4 xếp sách
M.push({ id: 'B-III4', lop: 10, dang: '10.27.4', muc: 'VD', loai: 'TLN', gen(R, goc) {
  const f = n => n <= 1 ? 1 : n * f(n - 1), A = (n, k) => k > n ? 0 : f(n) / f(n - k); let t, l; for (;;) { [t, l] = goc ? [3, 3] : R.pick([[3, 3], [2, 3], [3, 4], [2, 4], [4, 4], [3, 2]]); if (goc || !(t === 3 && l === 3)) break; }
  const h = 2, n = t + l + h, N1 = f(l + h) * A(l + h + 1, t), N2 = f(l + 1) * 2 * A(l + 2, t), good = N1 - N2, p = good / f(n), ans = fmt(Math.round(p * 100) / 100);
  const steps = [st(L`$n(\Omega)=${n}!=${f(n)}$.`, D('Hoán vị $n$ vật khác nhau.', '', [L`$${f(n)}$`])), st(L`Số cách để Toán không cạnh nhau: xếp ${l + h} quyển còn lại ($${l + h}!$ cách) rồi đặt ${t} quyển Toán vào ${l + h + 1} khe ($A_{${l + h + 1}}^{${t}}$): $${N1}$ cách.`, D('Phương pháp vách ngăn: xếp các vật không bị ràng buộc trước, chèn các vật cần tách rời vào các khe.', '', [L`$${f(l + h)}\cdot${A(l + h + 1, t)}=${N1}$`])), st(L`Trong đó Toán không cạnh nhau nhưng 2 quyển Hoá cạnh nhau: buộc 2 quyển Hoá thành 1 khối (2 cách), xếp ${l + 1} vật, chèn Toán vào ${l + 2} khe: $${N2}$ cách.`, D('Coi 2 quyển Hoá là 1 khối.', '', [L`$${f(l + 1)}\cdot2\cdot${A(l + 2, t)}=${N2}$`])), st(L`Thuận lợi: $${N1}-${N2}=${good}$; $P=\dfrac{${good}}{${f(n)}}\approx${fmt(p, 4)}$.`, D('Lấy phần bù trong tập "Toán không cạnh nhau".', '', [L`$\approx${ans}$`]))];
  return { q: L`Trên một giá sách có ${n} quyển sách đôi một khác nhau gồm ${t} quyển sách Toán, ${l} quyển sách Vật lí và 2 quyển sách Hóa học. Xếp ngẫu nhiên tất cả ${n} quyển sách này thành một hàng ngang. Tính xác suất để không có hai quyển sách Toán nào đứng cạnh nhau và hai quyển sách Hóa học cũng không đứng cạnh nhau (kết quả làm tròn đến hàng phần trăm).`, a: ans, steps, kl: L`$P\approx${ans}$.`, gy: 'Đếm "Toán không cạnh nhau" rồi trừ trường hợp Hoá cạnh nhau.', kt: 'Phương pháp vách ngăn; buộc khối.' };
} });
// III.5 cúp pha lê
function figCup(a, b, h1, h2, r, Rs) { const f = new Fig(), s = 3.2 / a, A = a * s, B = b * s, H1 = h1 * s, H2 = h2 * s, rr = r * s, RR = Rs * s, R0 = B / 2;
  const k = (R0 - rr) / ((H2 / 2) ** 2), prof = y => rr + k * (y - H1 - H2 / 2) ** 2;
  const pts = [[-A / 2, 0], [A / 2, 0], [B / 2, H1]]; for (let i = 0; i <= 40; i++) { const y = H1 + H2 * i / 40; pts.push([prof(y), y]); } for (let i = 40; i >= 0; i--) { const y = H1 + H2 * i / 40; pts.push([-prof(y), y]); } pts.push([-B / 2, H1]);
  f.fill(pts, '#22D1FD', 0.25); f.line([[-A / 2, 0], [A / 2, 0], [B / 2, H1], [-B / 2, H1], [-A / 2, 0]], 'thay');
  f.curve(y => [prof(y), y], H1, H1 + H2, 'thay'); f.curve(y => [-prof(y), y], H1, H1 + H2, 'thay'); f.seg([-B / 2, H1 + H2], [B / 2, H1 + H2], 'thay');
  f.fill(Array.from({ length: 61 }, (_, i) => [RR * Math.cos(i / 60 * 2 * Math.PI), H1 + H2 + RR + RR * Math.sin(i / 60 * 2 * Math.PI)]), '#22D1FD', 0.25); f.curve(t => [RR * Math.cos(t), H1 + H2 + RR + RR * Math.sin(t)], 0, 2 * Math.PI, 'thay');
  f.seg([0, 0], [0, H1 + H2 + 2 * RR], 'khuat'); f.seg([0, H1 + H2 + RR], [RR * 0.8, H1 + H2 + RR + RR * 0.6], 'phu'); f.dot([0, H1 + H2 + RR]); f.seg([0, H1 + H2 / 2], [rr, H1 + H2 / 2], 'phu');
  f.lab(a + ' cm', [0, 0], { up: 1, pref: -90 }).lab(b + ' cm', [B / 2, H1], { up: 1, pref: -25, dmin: 8 }).lab(r + ' cm', [rr, H1 + H2 / 2], { up: 1, pref: 0 }).lab(Rs + ' cm', [RR * Math.cos(0.35), H1 + H2 + RR + RR * Math.sin(0.35)], { up: 1, pref: 10, dmin: 8 });
  const xl = -A / 2 - 0.4; f.seg([xl, 0], [xl, H1], 'giong').seg([xl, H1], [xl, H1 + H2], 'giong'); f.lab(h1 + ' cm', [xl, H1 / 2], { up: 1, pref: 180 }).lab(h2 + ' cm', [xl, H1 + H2 / 2], { up: 1, pref: 180 });
  return f.svg(); }
M.push({ id: 'B-III5', lop: 12, dang: '12.13.4', muc: 'VD', loai: 'TLN', gen(R, goc) {
  let a, b, h1, h2, r, Rs; for (;;) { if (goc) { a = 12; b = 8; h1 = 3; h2 = 10; r = 2; Rs = 4; } else { a = R.pick([10, 12, 14]); b = R.pick([6, 8, 10]); h1 = R.pick([2, 3, 4]); h2 = R.pick([8, 10, 12]); r = R.pick([1, 2, 3]); Rs = R.pick([3, 4, 5]); } if (goc || (b < a && 2 * r < b)) break; }
  const R0 = b / 2, H = h2 / 2, dd = R0 - r, V1 = h1 / 3 * (a * a + b * b + a * b), V2 = Math.PI * 2 * H * (r * r + 2 * r * dd / 3 + dd * dd / 5), V3 = 4 / 3 * Math.PI * Rs ** 3, V = V1 + V2 + V3, ans = '' + Math.round(V);
  const steps = [st(L`Phần đế: $V_1=\dfrac{h}{3}(S+S'+\sqrt{SS'})=\dfrac{${h1}}{3}(${a * a}+${b * b}+${a * b})=${fmt(V1)}$ (cm³).`, D(L`Thể tích khối chóp cụt đều: $V=\dfrac h3(S+S'+\sqrt{SS'})$.`, '', [L`$${fmt(V1)}$`])), st(L`Phần thân: chọn trục $Oy$ là trục đối xứng, gốc tại vị trí thắt eo; bán kính thiết diện $r(y)=${r}+\dfrac{${dd}}{${H * H}}y^2$, $y\in[-${H};${H}]$ ($r(\pm${H})=${R0}$ vì đáy tròn nội tiếp mặt vuông cạnh ${b}).`, D('Biên là parabol có đỉnh tại chỗ thắt eo.', 'Dùng điều kiện tại hai đáy.', [L`$r(y)=${r}+${fmt(dd / (H * H), 4)}y^2$`])), st(L`$V_2=\pi\displaystyle\int_{-${H}}^{${H}}r(y)^2\,\mathrm dy\approx${fmt(V2, 3)}$; phần đỉnh $V_3=\dfrac43\pi\cdot${Rs}^3\approx${fmt(V3, 3)}$.`, D(L`Thể tích khối tròn xoay: $V=\pi\int_a^b r(y)^2\,\mathrm dy$; khối cầu $V=\dfrac43\pi R^3$.`, '', [L`$V_2\approx${fmt(V2, 3)}$`])), st(L`$V=V_1+V_2+V_3\approx${fmt(V, 3)}\approx${ans}$ (cm³).`, D('Cộng ba phần.', '', [L`$${ans}$`]))];
  return { q: L`Một chiếc cúp pha lê lưu niệm đặc ruột gồm ba phần ghép nối dọc theo trục đối xứng thẳng đứng (tham khảo hình vẽ):\n– Phần đế dưới của cúp là một khối chóp cụt tứ giác đều có chiều cao bằng $${h1}$ cm, cạnh đáy lớn bằng $${a}$ cm và cạnh đáy nhỏ bằng $${b}$ cm.\n– Phần thân giữa có chiều cao bằng $${h2}$ cm là một khối tròn xoay nhận trục đối xứng thẳng đứng, được đặt vừa khít trên mặt đáy nhỏ của phần đế. Biết thiết diện qua trục của phần thân giữa có hai đường biên hai bên là hai nhánh parabol đối xứng nhau qua trục; hai mặt đáy tròn trên và dưới đều có bán kính bằng $${R0}$ cm, còn vị trí thắt eo nhỏ nhất nằm chính giữa phần thân có bán kính bằng $${r}$ cm.\n– Phần đỉnh trên là một khối cầu đặc có bán kính bằng $${Rs}$ cm được gắn tiếp xúc tại tâm mặt trên của phần thân giữa.\nTính tổng thể tích của chiếc cúp pha lê đó (đơn vị: cm³, làm tròn kết quả đến hàng đơn vị).`, a: ans, steps, kl: L`$V\approx${ans}$ cm³.`, gy: 'Tính riêng ba phần rồi cộng.', kt: L`$V_{\text{chóp cụt}}=\dfrac h3(S+S'+\sqrt{SS'})$; $V=\pi\int r^2\,\mathrm dy$; $V_{cầu}=\dfrac43\pi R^3$.`, figDe: figCup(a, b, h1, h2, r, Rs) };
} });
// III.6 Rubik
M.push({ id: 'B-III6', lop: 10, dang: '10.27.1', muc: 'VDC', loai: 'TLN', gen(R, goc) {
  let k, mul; for (;;) { if (goc) { k = 4; mul = 2027; } else { k = R.pick([3, 4, 5]); mul = R.pick([2026, 2027, 1000]); } if (goc || !(k === 4 && mul === 2027)) break; }
  const cnt = { 3: [['góc + cạnh (cạnh trùng 2 màu của góc)', 24], ['góc + tâm (tâm trùng 1 màu của góc)', 24], ['cạnh + cạnh (chung đúng 1 màu)', 36], ['cạnh + tâm (tâm khác cả 2 màu của cạnh)', 48]], 4: [['góc + góc (khác nhau đúng 1 màu)', 12], ['góc + cạnh (cạnh chung đúng 1 màu với góc)', 48], ['góc + tâm (tâm khác 3 màu của góc)', 24], ['cạnh + cạnh (không chung màu)', 30]], 5: [['góc + góc (khác nhau đúng 2 màu)', 12], ['góc + cạnh (cạnh không chung màu với góc)', 24]] }[k];
  const tot = cnt.reduce((s, x) => s + x[1], 0), T = tot / 325, ans = '' + Math.round(mul * T);
  const steps = [st(L`$n(\Omega)=C_{26}^2=325$.`, D('Chọn 2 trong 26 viên.', '', [L`$325$`])), st(L`Mỗi viên góc chọn 1 màu trong mỗi cặp mặt đối (trắng–vàng, đỏ–cam, xanh dương–xanh lá); viên cạnh có 2 màu thuộc 2 cặp khác nhau; viên tâm 1 màu. Đếm các cặp viên có đúng ${k} màu: ${cnt.map(x => x[0] + ': $' + x[1] + '$').join('; ')}.`, D('Phân loại theo loại viên rồi đếm số màu khác nhau xuất hiện.', 'Ví dụ: 2 viên góc khác nhau đúng $m$ cặp màu thì hợp có $3+m$ màu.', cnt.map(x => L`${x[0]}: $${x[1]}$`))), st(L`Số cách thuận lợi $=${tot}$; $T=\dfrac{${tot}}{325}$; $${mul}T\approx${fmt(mul * T, 3)}\approx${ans}$.`, D('Cộng các trường hợp.', '', [L`$${ans}$`]))];
  return { q: L`Một khối Rubik $3\times3\times3$ tiêu chuẩn có 6 mặt ngoài mang 6 màu đôi một khác nhau (trắng, vàng, đỏ, cam, xanh dương, xanh lá). Khi tháo rời khối Rubik (không tính phần trục xoay ở tâm), ta thu được 26 viên lập phương nhỏ gồm: 8 viên góc (mỗi viên có 3 mặt màu), 12 viên cạnh (mỗi viên có 2 mặt màu) và 6 viên tâm (mỗi viên có 1 mặt màu). Chọn ngẫu nhiên đồng thời 2 viên từ 26 viên đó. Gọi $T$ là xác suất để trên 2 viên được chọn xuất hiện đúng ${k} màu khác nhau. Giá trị của $${mul}T$ bằng bao nhiêu (kết quả làm tròn đến hàng đơn vị)?`, a: ans, steps, kl: L`$${mul}T\approx${ans}$.`, gy: 'Chia trường hợp theo loại 2 viên (góc, cạnh, tâm).', kt: 'Đếm theo trường hợp; xác suất cổ điển.' };
} });
module.exports = { M, NG, DE: 'B' };

});
__def("mau_C.js",function(module,exports,require){
// ĐỀ C: Đề thực chiến số 01 (THPT-2027-01) – Bộ đề thi thử TN THPT 2027 – GV Phan Nhật Linh
const { L, fmt, fr, poly, D, Fig, pr3, gcd } = require('./lib.js');
const { bbt } = require('./hinh_chung.js');
const NG = 'Đề thực chiến số 01 (THPT-2027-01) – Bộ đề thi thử TN THPT 2027 – GV Phan Nhật Linh';
const M = [], uniq = a => new Set(a).size === a.length, st = (s, d) => ({ s, d });
const m = v => v < 0 ? '−' + -v : '' + v;
// I.1 BBT – khoảng đồng biến
M.push({ id: 'C-I1', lop: 12, dang: '12.1.2', muc: 'NB', loai: 'TN', gen(R, goc) {
  let c, W, y1, y2; if (goc) { c = 2; W = true; y1 = -3; y2 = 1; } else { c = R.pick([1, 2, 3]); W = R.pick([true, false]); y1 = R.i(-4, -1); y2 = R.i(0, 3); }
  const xs = ['−∞', m(-c), '0', m(c), '+∞'], dau = W ? ['-', '+', '-', '+'] : ['+', '-', '+', '-'], inf = W ? '+∞' : '−∞', lo = W ? y1 : y2, hi = W ? y2 : y1;
  const vals = [{ v: inf, y: W ? 'top' : 'bot' }, { v: m(W ? y1 : y2), y: W ? 'bot' : 'top' }, { v: m(W ? y2 : y1), y: W ? 'top' : 'bot' }, { v: m(W ? y1 : y2), y: W ? 'bot' : 'top' }, { v: inf, y: W ? 'top' : 'bot' }];
  const dong = W ? [`(-${c};0)`, `(${c};+\\infty)`] : [`(-\\infty;-${c})`, `(0;${c})`], nb = W ? [`(-\\infty;-${c})`, `(0;${c})`] : [`(-${c};0)`, `(${c};+\\infty)`];
  const dung = goc ? dong[0] : R.pick(dong), opts = [dung, `(-${c};${c})`, nb[1], nb[0]].map(s => '$' + s + '$.');
  return { q: L`Cho hàm số $y=f(x)$ có bảng biến thiên như sau:\nHàm số đã cho đồng biến trên khoảng nào dưới đây?`, opts, steps: [st(L`Hàm số đồng biến trên khoảng mà $f'(x)>0$ (mũi tên đi lên): $${dong[0]}$ và $${dong[1]}$.`, D('$f\'(x)>0$ trên khoảng thì hàm số đồng biến trên khoảng đó.', 'Đọc hàng dấu $f\'(x)$.', [L`Các khoảng dấu “+”: $${dong.join('$, $')}$`])), st(L`Trong các phương án chỉ có $${dung}$ thoả mãn; $(-${c};${c})$ chứa điểm $x=0$ nơi $f'$ đổi dấu nên không đồng biến trên cả khoảng.`, D('Khoảng được chọn phải nằm trọn trong một khoảng đồng biến.', '', [L`$${dung}$`]))], kl: L`Chọn $${dung}$.`, gy: 'Tìm các khoảng có dấu “+” ở hàng $f\'(x)$.', kt: '$f\'(x)>0$ trên $K$ thì $f$ đồng biến trên $K$.', figDe: bbt(xs, dau, [1, 2, 3], vals) };
} });
// I.2 BPT log cơ số >1
M.push({ id: 'C-I2', lop: 11, dang: '11.21.4', muc: 'NB', loai: 'TN', gen(R, goc) {
  let a, c, k; if (goc) { a = 2; c = 3; k = 2; } else { a = R.pick([2, 3, 5]); c = R.i(1, 6); k = R.pick([1, 2, 3].filter(z => a ** z <= 30 && (a !== 2 || z > 1))); }
  const u = c + a ** k, w = c + 2 * k === u ? c + 2 * k + 1 : c + 2 * k, opts = [`(${c};${u}]`, `(-\\infty;${u}]`, `[${c};${u}]`, `(${c};${w}]`].map(s => '$' + s + '$.');
  return { q: L`Tập nghiệm của bất phương trình $\log_{${a}}(x-${c})\le ${k}$ là`, opts, steps: [st(L`Điều kiện $x>${c}$.`, D('Biểu thức dưới lôgarit dương.', '', [L`$x-${c}>0$`])), st(L`Cơ số $${a}>1$: $x-${c}\le${a}^{${k}}=${a ** k}$, $x\le${u}$.`, D(L`$\log_a f\le b\ (a>1)\iff 0<f\le a^b$.`, '', [L`$x\le ${u}$`])), st(L`Tập nghiệm $(${c};${u}]$.`, D('Kết hợp điều kiện.', '', [L`$(${c};${u}]$`]))], kl: L`Chọn $(${c};${u}]$.`, gy: 'Nhớ điều kiện $x-' + c + '>0$.', kt: L`$a>1$: $\log_a f\le b\iff 0<f\le a^b$.` };
} });
// I.3 PT lượng giác cơ bản
M.push({ id: 'C-I3', lop: 11, dang: '11.4.1', muc: 'NB', loai: 'TN', gen(R, goc) {
  const T = [['\\cos', '\\dfrac12', '\\dfrac{\\pi}{3}', '\\dfrac{\\pi}{6}'], ['\\cos', '\\dfrac{\\sqrt2}{2}', '\\dfrac{\\pi}{4}', '\\dfrac{\\pi}{3}'], ['\\cos', '\\dfrac{\\sqrt3}{2}', '\\dfrac{\\pi}{6}', '\\dfrac{\\pi}{3}']];
  const [fn, v, al, sai] = goc ? T[0] : R.pick(T.slice(1));
  const opts = [`$x=\\pm${al}+k2\\pi\\ (k\\in\\mathbb Z)$.`, `$x=\\pm${sai}+k2\\pi\\ (k\\in\\mathbb Z)$.`, `$x=\\pm${al}+k\\pi\\ (k\\in\\mathbb Z)$.`, `$x=${al}+k2\\pi\\ (k\\in\\mathbb Z)$.`];
  const o = goc ? [opts[0], opts[1], opts[2], opts[3]] : opts;
  return { q: L`Nghiệm của phương trình $${fn} x=${v}$ là`, opts: o, steps: [st(L`$${v}=\cos${al}$.`, D('Giá trị lượng giác của góc đặc biệt.', '', [L`$\cos${al}=${v}$`])), st(L`$\cos x=\cos${al}\iff x=\pm${al}+k2\pi\ (k\in\mathbb Z)$.`, D(L`$\cos x=\cos\alpha\iff x=\pm\alpha+k2\pi$.`, '', [L`$x=\pm${al}+k2\pi$`]))], kl: L`Chọn $x=\pm${al}+k2\pi\ (k\in\mathbb Z)$.`, gy: 'Đưa về $\\cos x=\\cos\\alpha$.', kt: L`$\cos x=\cos\alpha\iff x=\pm\alpha+k2\pi$.` };
} });
// I.4 cấp số nhân u_n
M.push({ id: 'C-I4', lop: 11, dang: '11.7.2', muc: 'NB', loai: 'TN', gen(R, goc) {
  let u1, q, n; for (;;) { if (goc) { u1 = 3; q = -2; n = 4; } else { u1 = R.pick([2, 3, 5, -2]); q = R.pick([-2, 2, 3, -3]); n = R.pick([4, 5]); } const v = u1 * q ** (n - 1), o = [v, -v, u1 * q ** n, u1 + (n - 1) * q]; if (goc || uniq(o)) break; }
  const v = u1 * q ** (n - 1), opts = [v, -v, u1 * q ** n, u1 + (n - 1) * q].map(x => x + '.');
  return { q: L`Cho cấp số nhân $(u_n)$ có số hạng đầu $u_1=${u1}$ và công bội $q=${q}$. Giá trị của $u_{${n}}$ bằng`, opts, steps: [st(L`$u_{${n}}=u_1q^{${n - 1}}=${u1}\cdot(${q})^{${n - 1}}=${v}$.`, D(L`$u_n=u_1q^{n-1}$.`, 'Chú ý dấu khi công bội âm.', [L`$(${q})^{${n - 1}}=${q ** (n - 1)}$`]))], kl: L`Chọn $${v}$.`, gy: '$u_n=u_1q^{n-1}$.', kt: L`$u_n=u_1q^{n-1}$.` };
} });
// I.5 nguyên hàm
M.push({ id: 'C-I5', lop: 12, dang: '12.11.1', muc: 'NB', loai: 'TN', gen(R, goc) {
  let a, n, tr; if (goc) { a = 3; n = 2; tr = 'cos'; } else { n = R.pick([2, 3]); a = (n + 1) * R.pick([1, 2]); tr = R.pick(['cos', 'sin']); }
  const k = a / (n + 1), pw = k === 1 ? `x^${n + 1}` : `${k}x^${n + 1}`, F = tr === 'cos' ? `${pw}-\\sin x+C` : `${pw}+\\cos x+C`, Fs = tr === 'cos' ? `${pw}+\\sin x+C` : `${pw}-\\cos x+C`;
  const der = `${a * n}x${n - 1 > 1 ? '^' + (n - 1) : ''}`, opts = [`$${F}$.`, `$${Fs}$.`, `$${der}${tr === 'cos' ? '+\\sin x' : '-\\cos x'}+C$.`, `$${a}x^${n + 1}${tr === 'cos' ? '-\\sin x' : '+\\cos x'}+C$.`];
  return { q: L`Họ nguyên hàm của hàm số $f(x)=${a}x^${n}${tr === 'cos' ? '-\\cos x' : '-\\sin x'}$ là`, opts, steps: [st(L`$\displaystyle\int ${a}x^${n}\,\mathrm dx=${pw}$; $\displaystyle\int ${tr === 'cos' ? '\\cos x' : '\\sin x'}\,\mathrm dx=${tr === 'cos' ? '\\sin x' : '-\\cos x'}$.`, D(L`$\int x^n\,\mathrm dx=\dfrac{x^{n+1}}{n+1}$; $\int\cos x=\sin x$; $\int\sin x=-\cos x$.`, '', [L`$${pw}$`])), st(L`Vậy $\displaystyle\int f(x)\,\mathrm dx=${F}$.`, D('Lấy hiệu hai nguyên hàm.', '', [L`$${F}$`]))], kl: L`Chọn $${F}$.`, gy: 'Nguyên hàm từng hạng tử.', kt: L`$\int x^n\,\mathrm dx=\dfrac{x^{n+1}}{n+1}+C$; $\int\cos x\,\mathrm dx=\sin x+C$.` };
} });
// I.6 tính chất tích phân
M.push({ id: 'C-I6', lop: 12, dang: '12.12.1', muc: 'NB', loai: 'TN', gen(R, goc) {
  let I1, I2, p, q; for (;;) { if (goc) { I1 = 4; I2 = -2; p = 2; q = 3; } else { I1 = R.i(-3, 6); I2 = R.i(-4, 5); p = R.pick([2, 3]); q = R.pick([2, 3, 4]); } const v = p * I1 - q * I2, o = [v, p * I1 + q * I2, p * I1 - q, I1 - I2]; if ((goc || uniq(o)) && I1 && I2) break; }
  const v = p * I1 - q * I2, opts = [v, p * I1 + q * I2, p * I1 - q, I1 - I2].map(x => x + '.'); if (goc) { opts[1] = '2.'; opts[2] = '10.'; opts[3] = '−2.'.replace('−', '-'); }
  return { q: L`Biết $\displaystyle\int_1^3f(x)\,\mathrm dx=${I1}$ và $\displaystyle\int_1^3g(x)\,\mathrm dx=${I2}$. Giá trị của $\displaystyle\int_1^3\left[${p}f(x)-${q}g(x)\right]\mathrm dx$ bằng`, opts, steps: [st(L`$\displaystyle\int_1^3[${p}f-${q}g]=${p}\cdot(${I1})-${q}\cdot(${I2})=${v}$.`, D(L`$\int(\alpha f+\beta g)=\alpha\int f+\beta\int g$.`, '', [L`$${v}$`]))], kl: L`Chọn $${v}$.`, gy: 'Tính chất tuyến tính của tích phân.', kt: L`$\int_a^b(\alpha f+\beta g)=\alpha\int_a^bf+\beta\int_a^bg$.` };
} });
// I.7 PT mặt phẳng qua điểm có VTPT
M.push({ id: 'C-I7', lop: 12, dang: '12.14.2', muc: 'NB', loai: 'TN', gen(R, goc) {
  let P, n; if (goc) { P = [1, -2, 3]; n = [2, -1, 4]; } else { P = [R.i(-3, 3), R.i(-3, 3), R.i(-3, 3)]; n = [R.pick([1, 2, 3]), R.pick([-1, 2, -3]), R.pick([1, 4, -2])]; }
  const d = -(n[0] * P[0] + n[1] * P[1] + n[2] * P[2]); const lhs = poly([n[0]], 'x') ; const pl = (A, dd) => `${A[0] === 1 ? '' : A[0] === -1 ? '-' : A[0]}x${A[1] < 0 ? '-' : '+'}${Math.abs(A[1]) === 1 ? '' : Math.abs(A[1])}y${A[2] < 0 ? '-' : '+'}${Math.abs(A[2]) === 1 ? '' : Math.abs(A[2])}z${dd < 0 ? '-' : '+'}${Math.abs(dd)}=0`;
  const d2 = -(P[0] * P[0] + P[1] * n[1] + P[2] * n[2]);
  let o = [pl(n, d), pl(n, -d), pl(P, -(P[0] * P[0] + P[1] * P[1] + P[2] * P[2]) || 1), pl(n, d + 4)]; if (!uniq(o)) o[3] = pl(n, d - 4);
  return { q: L`Trong không gian $Oxyz$, mặt phẳng $(P)$ đi qua điểm $M(${P.join(';')})$ và có một vectơ pháp tuyến $\vec n=(${n.join(';')})$ có phương trình là`, opts: o.map(s => '$' + s + '$.'), steps: [st(L`$(P):\ ${n[0]}(x-${P[0]})${n[1] < 0 ? '' : '+'}${n[1]}(y-${P[1]})${n[2] < 0 ? '' : '+'}${n[2]}(z-${P[2]})=0$.`.replace(/-\-/g, '+'), D(L`Mặt phẳng qua $M_0(x_0;y_0;z_0)$, VTPT $(a;b;c)$: $a(x-x_0)+b(y-y_0)+c(z-z_0)=0$.`, '', [L`Khai triển`])), st(L`$${pl(n, d)}$.`, D('Rút gọn hằng số.', '', [L`Hằng số $=${d}$`]))], kl: L`Chọn $${pl(n, d)}$.`, gy: 'Dùng công thức mặt phẳng qua 1 điểm có VTPT.', kt: L`$a(x-x_0)+b(y-y_0)+c(z-z_0)=0$.` };
} });
// I.8 vectơ trong hình chóp đáy hình bình hành
function figChopBH() { const P = { A: [0, 2.2, 0], B: [2.8, 2.2, 0], C: [2.2, 0, 0], D: [-0.6, 0, 0], S: [0, 2.2, 3.6] }, f = new Fig(), p = k => pr3(P[k], 0.5);
  f.seg(p('S'), p('D'), 'thay').seg(p('D'), p('C'), 'thay').seg(p('C'), p('B'), 'thay').seg(p('S'), p('B'), 'thay').seg(p('S'), p('C'), 'thay');
  f.seg(p('S'), p('A'), 'khuat').seg(p('A'), p('B'), 'khuat').seg(p('A'), p('D'), 'khuat'); ['A', 'B', 'C', 'D', 'S'].forEach(k => f.lab(k, p(k))); return f.svg(); }
M.push({ id: 'C-I8', lop: 12, dang: '12.6.3', muc: 'TH', loai: 'TN', gen(R, goc) {
  const V = [['A', 'C', 'B', 'D'], ['B', 'D', 'C', 'A'], ['B', 'D', 'A', 'C'], ['A', 'C', 'D', 'B']], [p, q, r, k] = goc ? V[0] : R.pick(V.slice(1));
  const vv = s => `\\overrightarrow{${s}}`, opts = [vv('S' + k), vv(k + 'S'), vv((r === 'B' || r === 'D') ? 'BD' : 'AC'), vv((r === 'B' || r === 'D') ? 'AC' : 'BD')].map(s => '$' + s + '$.');
  return { q: L`Cho hình chóp $S.ABCD$ có đáy $ABCD$ là hình bình hành (tham khảo hình vẽ). Vectơ $\vec u=${vv('S' + p)}+${vv('S' + q)}-${vv('S' + r)}$ bằng vectơ nào dưới đây?`, opts, steps: [st(L`$${vv('S' + q)}-${vv('S' + r)}=${vv(r + q)}$.`, D(L`Quy tắc hiệu: $\overrightarrow{OB}-\overrightarrow{OA}=\overrightarrow{AB}$.`, '', [L`$${vv(r + q)}$`])), st(L`$ABCD$ là hình bình hành nên $${vv(r + q)}=${vv(p + k)}$; do đó $\vec u=${vv('S' + p)}+${vv(p + k)}=${vv('S' + k)}$.`, D('Hình bình hành có các cặp vectơ cạnh đối bằng nhau; quy tắc ba điểm.', '', [L`$${vv('S' + k)}$`]))], kl: L`Chọn $${vv('S' + k)}$.`, gy: 'Gộp hiệu hai vectơ chung gốc $S$ trước.', kt: 'Quy tắc ba điểm, quy tắc hiệu; vectơ bằng nhau trong hình bình hành.', figDe: figChopBH() };
} });
// I.9 khoảng cách điểm – đường thẳng
M.push({ id: 'C-I9', lop: 10, dang: '10.20.3', muc: 'NB', loai: 'TN', gen(R, goc) {
  let a, b, c, x, y, v; for (;;) { if (goc) { a = 3; b = -4; c = -1; x = 1; y = -2; } else { [a, b] = R.pick([[3, -4], [4, 3], [5, -12], [6, 8], [3, 4]]); c = R.i(-6, 6); x = R.i(-3, 3); y = R.i(-3, 3); } const t = a * x + b * y + c, n = Math.hypot(a, b); v = Math.abs(t) / n; const o = [fmt(v), fr(Math.abs(t - 2 * c), n), fmt(Math.abs(t)), fr(Math.abs(t) - 2, n)]; if (goc || (t !== 0 && uniq(o) && Math.abs(t) > 2)) break; }
  const t = a * x + b * y + c, n = Math.hypot(a, b), ln = `${a}x${b < 0 ? '-' : '+'}${Math.abs(b)}y${c < 0 ? '-' : '+'}${Math.abs(c)}=0`;
  const opts = [fr(Math.abs(t), n), fr(Math.abs(t - 2 * c), n), '' + Math.abs(t), fr(Math.abs(t) - 2, n)].map(s => '$' + s + '$.');
  return { q: L`Trong mặt phẳng tọa độ $Oxy$, khoảng cách từ điểm $A(${x};${y})$ đến đường thẳng $\Delta$ có phương trình $${ln}$ bằng`, opts, steps: [st(L`$d(A,\Delta)=\dfrac{|${a}\cdot${x}${b < 0 ? '-' : '+'}${Math.abs(b)}\cdot(${y})${c < 0 ? '-' : '+'}${Math.abs(c)}|}{\sqrt{${a * a}+${b * b}}}=\dfrac{${Math.abs(t)}}{${n}}=${fr(Math.abs(t), n)}$.`, D(L`$d(M,\Delta)=\dfrac{|ax_0+by_0+c|}{\sqrt{a^2+b^2}}$.`, '', [L`$${fr(Math.abs(t), n)}$`]))], kl: L`Chọn $${fr(Math.abs(t), n)}$.`, gy: 'Công thức khoảng cách từ điểm đến đường thẳng.', kt: L`$d=\dfrac{|ax_0+by_0+c|}{\sqrt{a^2+b^2}}$.` };
} });
// I.10 mốt mẫu ghép nhóm
M.push({ id: 'C-I10', lop: 11, dang: '11.9.4', muc: 'TH', loai: 'TN', gen(R, goc) {
  let f, k, Mo; for (;;) { f = goc ? [4, 8, 14, 10, 4] : [R.i(2, 6), R.i(5, 10), R.i(11, 16), R.i(5, 11), R.i(2, 6)]; k = f.indexOf(Math.max(...f)); if (f.filter(v => v === f[k]).length > 1 || k === 0 || k === 4) { if (goc) break; continue; }
    const d1 = f[k] - f[k - 1], d2 = f[k] - f[k + 1]; Mo = 10 + 10 * k + d1 / (d1 + d2) * 10; if (goc || Number.isInteger(Mo * 10)) break; }
  const d1 = f[k] - f[k - 1], d2 = f[k] - f[k + 1]; Mo = 10 + 10 * k + d1 / (d1 + d2) * 10; const mid = 15 + 10 * k;
  let o = [fmt(Mo), fmt(mid), fmt(Mo - 2), fmt(Mo + 2)]; if (!uniq(o)) o = [fmt(Mo), fmt(mid === Mo ? mid + 1 : mid), fmt(Mo - 3), fmt(Mo + 3)]; if (goc) o = ['36', '35', '34', '38'];
  const nh = i => `[${10 + 10 * i};${20 + 10 * i})`;
  return { q: L`Cho mẫu số liệu ghép nhóm có bảng tần số như sau:\n| Nhóm | ${[0, 1, 2, 3, 4].map(i => '$' + nh(i) + '$').join(' | ')} |\n|---|---|---|---|---|---|\n| Tần số | ${f.join(' | ')} |\nMốt của mẫu số liệu ghép nhóm đã cho bằng`, opts: o.map(s => s + '.'), steps: [st(L`Nhóm chứa mốt là $${nh(k)}$ (tần số lớn nhất $${f[k]}$).`, D('Nhóm chứa mốt là nhóm có tần số lớn nhất.', '', [L`$${nh(k)}$`])), st(L`$M_o=u_m+\dfrac{n_m-n_{m-1}}{(n_m-n_{m-1})+(n_m-n_{m+1})}\cdot h=${10 + 10 * k}+\dfrac{${d1}}{${d1}+${d2}}\cdot10=${fmt(Mo)}$.`, D(L`$M_o=u_m+\dfrac{n_m-n_{m-1}}{(n_m-n_{m-1})+(n_m-n_{m+1})}\cdot(u_{m+1}-u_m)$.`, '', [L`$${fmt(Mo)}$`]))], kl: L`Chọn $${fmt(Mo)}$.`, gy: 'Xác định nhóm chứa mốt rồi dùng công thức.', kt: L`$M_o=u_m+\dfrac{n_m-n_{m-1}}{(n_m-n_{m-1})+(n_m-n_{m+1})}h$.` };
} });
// I.11 biến cố độc lập
M.push({ id: 'C-I11', lop: 11, dang: '11.30.2', muc: 'NB', loai: 'TN', gen(R, goc) {
  let a, b; for (;;) { if (goc) { a = 4; b = 5; } else { a = R.i(2, 7); b = R.i(2, 8); } const v = (10 * (a + b) - a * b) / 100, o = [v, (a + b) / 10, a * b / 100, Math.abs(a - b) / 10]; if (goc || (uniq(o.map(x => fmt(x))) && (a + b) <= 10)) break; }
  const v = (10 * (a + b) - a * b) / 100, opts = [v, (a + b) / 10, a * b / 100, Math.abs(a - b) / 10].map(x => fmt(x) + '.');
  return { q: L`Cho hai biến cố độc lập $A$ và $B$ thỏa mãn $P(A)=${fmt(a / 10)}$ và $P(B)=${fmt(b / 10)}$. Giá trị của $P(A\cup B)$ bằng`, opts, steps: [st(L`$A$, $B$ độc lập nên $P(AB)=${fmt(a / 10)}\cdot${fmt(b / 10)}=${fmt(a * b / 100)}$.`, D(L`Độc lập: $P(AB)=P(A)P(B)$.`, '', [L`$${fmt(a * b / 100)}$`])), st(L`$P(A\cup B)=${fmt(a / 10)}+${fmt(b / 10)}-${fmt(a * b / 100)}=${fmt(v)}$.`, D(L`$P(A\cup B)=P(A)+P(B)-P(AB)$.`, '', [L`$${fmt(v)}$`]))], kl: L`Chọn $${fmt(v)}$.`, gy: 'Công thức cộng xác suất.', kt: L`$P(A\cup B)=P(A)+P(B)-P(A)P(B)$ khi $A$, $B$ độc lập.` };
} });
// I.12 Bayes
M.push({ id: 'C-I12', lop: 12, dang: '12.19.2', muc: 'TH', loai: 'TN', gen(R, goc) {
  let pB, a, b, v; for (;;) { if (goc) { pB = 60; a = 50; b = 25; } else { pB = R.pick([40, 50, 60, 70]); a = R.pick([20, 30, 40, 50, 60]); b = R.pick([10, 20, 25, 30]); } const x = pB * a, y = (100 - pB) * b; v = x / (x + y); if (goc || ((Number.isInteger(v * 100) || Number.isInteger(v * 1000)) && !(pB === 60 && a === 50 && b === 25))) break; }
  const x = pB * a, y = (100 - pB) * b, o = [v, x / 1e4, (x + y) / 1e4, 1 - v].map(t => fmt(t, 4)); let opts = o; if (!uniq(o)) opts = [o[0], o[1], o[2], fmt(Math.min(0.99, v + 0.1), 4)];
  if (goc) opts = ['0,75', '0,4', '0,3', '0,5'];
  return { q: L`Cho hai biến cố $A$ và $B$ với $P(B)=${fmt(pB / 100)}$; $P(A\mid B)=${fmt(a / 100)}$ và $P(A\mid\overline B)=${fmt(b / 100)}$. Giá trị của $P(B\mid A)$ bằng`, opts: opts.map(s => s + '.'), steps: [st(L`$P(A)=${fmt(pB / 100)}\cdot${fmt(a / 100)}+${fmt(1 - pB / 100)}\cdot${fmt(b / 100)}=${fmt((x + y) / 1e4)}$.`, D('Công thức xác suất toàn phần.', '', [L`$${fmt((x + y) / 1e4)}$`])), st(L`$P(B\mid A)=\dfrac{P(B)P(A\mid B)}{P(A)}=\dfrac{${fmt(x / 1e4)}}{${fmt((x + y) / 1e4)}}=${fmt(v, 4)}$.`, D('Công thức Bayes.', '', [L`$${fmt(v, 4)}$`]))], kl: L`Chọn $${fmt(v, 4)}$.`, gy: 'Tính $P(A)$ bằng công thức toàn phần trước.', kt: L`$P(B\mid A)=\dfrac{P(B)P(A\mid B)}{P(A)}$.` };
} });
// II.1 hàm (x−h)+k²/(x−h)+v
M.push({ id: 'C-II1', lop: 12, dang: '12.1.4', muc: 'TH', loai: 'DS', gen(R, goc) {
  let h, k, v; if (goc) { h = 1; k = 2; v = 0; } else { h = R.i(-2, 3); k = R.pick([1, 2, 3]); v = R.i(-2, 2); if (h === 1 && k === 2 && v === 0) v = 1; }
  const num = poly([1, v - 2 * h, h * h - v * h + k * k]), den = poly([1, -h]), fpn = poly([1, -2 * h, h * h - k * k]), dAB = 2 * k;
  const y = [L`Đạo hàm của hàm số đã cho là $f'(x)=\dfrac{${fpn}}{(${den})^2}$ với mọi $x\ne${h}$.`, L`Hàm số đã cho nghịch biến trên khoảng $(${h - k};${h + k})$.`, L`Đồ thị hàm số đã cho có hai điểm cực trị là $A(${h - k};${v - 2 * k})$ và $B(${h + k};${v + 2 * k})$.`, L`Khoảng cách giữa hai điểm cực trị của đồ thị hàm số đã cho bằng $${dAB}\sqrt5$.`];
  const steps = [st(L`$f'(x)=\dfrac{${fpn}}{(${den})^2}$. Đúng.`, D(L`$\left(\dfrac uv\right)'=\dfrac{u'v-uv'}{v^2}$.`, '', [L`Tử $=${fpn}$`])), st(L`$f'(x)<0$ trên $(${h - k};${h})$ và $(${h};${h + k})$ nhưng hàm số không xác định tại $x=${h}$ nên không nghịch biến trên cả khoảng $(${h - k};${h + k})$. Sai.`, D('Đơn điệu chỉ xét trên khoảng hàm số xác định.', '', [L`$x=${h}\in(${h - k};${h + k})$`])), st(L`$f(${h - k})=${v - 2 * k}$, $f(${h + k})=${v + 2 * k}$. Đúng.`, D('Thay hoành độ cực trị vào $f$.', '', [L`$A(${h - k};${v - 2 * k})$, $B(${h + k};${v + 2 * k})$`])), st(L`$AB=\sqrt{${2 * k}^2+${4 * k}^2}=${2 * k}\sqrt5$. Đúng.`, D(L`$AB=\sqrt{(x_B-x_A)^2+(y_B-y_A)^2}$.`, '', [L`$${2 * k}\sqrt5$`]))];
  steps.forEach((s2, i) => s2.lab = 'abcd'[i] + ') ');
  return { q: L`Cho hàm số $y=f(x)=\dfrac{${num}}{${den}}$.`, y, dap: 'ĐSĐĐ', steps, pt: 'Tính $f\'$, tìm cực trị, chú ý tập xác định.', kl: 'a) Đúng; b) Sai; c) Đúng; d) Đúng.', gy: 'Hàm số không xác định tại nghiệm của mẫu.', kt: L`$\left(\dfrac uv\right)'=\dfrac{u'v-uv'}{v^2}$; độ dài đoạn thẳng theo toạ độ.` };
} });
// II.2 nguyên hàm e^x − mx và thể tích
M.push({ id: 'C-II2', lop: 12, dang: '12.13.2', muc: 'TH', loai: 'DS', gen(R, goc) {
  let mm, c; if (goc) { mm = 2; c = 2; } else { mm = R.pick([2, 4, 6]); c = R.pick([2, 3, 4]); if (c <= mm / 2) c = mm / 2 + 1; }
  const F = `e^x-${mm / 2 === 1 ? '' : mm / 2}x^2+${c - 1}`, Fsai = `e^x-${mm / 2 === 1 ? '' : mm / 2}x^2+${c}`, num = 6 * (c - 2) - mm, kq = num === 0 ? 'e' : `e${num < 0 ? '-' : '+'}${fr(Math.abs(num), 6)}`, sai = `e${num + 6 < 0 ? '-' : '+'}${fr(Math.abs(num + 6), 6)}`;
  const y = [L`Họ tất cả các nguyên hàm của hàm số $f(x)$ trên $\mathbb R$ là $\displaystyle\int f(x)\,\mathrm dx=F(x)+C$ với $C\in\mathbb R$.`, L`Công thức xác định hàm số $F(x)$ là $F(x)=${Fsai}$.`, L`Thể tích khối tròn xoay tạo thành khi quay hình phẳng giới hạn bởi đồ thị hàm số $y=\sqrt{F(x)}$, trục hoành và hai đường thẳng $x=0$, $x=1$ quanh trục $Ox$ được tính bởi công thức $V=\pi\displaystyle\int_0^1F(x)\,\mathrm dx$.`, L`Thể tích khối tròn xoay tạo thành khi quay hình phẳng giới hạn bởi đồ thị hàm số $y=\sqrt{F(x)}$, trục hoành và hai đường thẳng $x=0$, $x=1$ quanh trục $Ox$ bằng $\pi\left(${sai}\right)$.`];
  const steps = [st(L`$F$ là một nguyên hàm nên mọi nguyên hàm có dạng $F(x)+C$. Đúng.`, D('Định nghĩa họ nguyên hàm.', '', [L`Đúng`])), st(L`$F(x)=e^x-${mm / 2 === 1 ? '' : mm / 2}x^2+C$, $F(0)=1+C=${c}$ nên $C=${c - 1}$: $F(x)=${F}$. Sai.`, D(L`$\int e^x\,\mathrm dx=e^x$, $\int x\,\mathrm dx=\dfrac{x^2}{2}$.`, 'Nhớ $e^0=1$.', [L`$C=${c - 1}$`])), st(L`$V=\pi\displaystyle\int_0^1\left(\sqrt{F(x)}\right)^2\mathrm dx=\pi\int_0^1F(x)\,\mathrm dx$ (vì $F(x)>0$ trên $[0;1]$). Đúng.`, D(L`$V=\pi\int_a^b f^2(x)\,\mathrm dx$.`, '', [L`Đúng`])), st(L`$\displaystyle\int_0^1F=e-1-${fr(mm, 6)}+${c - 1}=${kq}$, $V=\pi\left(${kq}\right)$. Sai.`, D('Tính tích phân từng hạng tử.', '', [L`$V=\pi\left(${kq}\right)$`]))];
  steps.forEach((s2, i) => s2.lab = 'abcd'[i] + ') ');
  return { q: L`Cho hàm số $f(x)=e^x-${mm === 2 ? '2' : mm}x$ liên tục trên $\mathbb R$ và $F(x)$ là một nguyên hàm của hàm số $f(x)$ trên $\mathbb R$ thỏa mãn $F(0)=${c}$.`, y, dap: 'ĐSĐS', steps, pt: L`Tìm $F(x)$ từ $F(0)=${c}$ rồi tính thể tích bằng tích phân.`, kl: 'a) Đúng; b) Sai; c) Đúng; d) Sai.', gy: L`Nhớ $e^0=1$ khi dùng $F(0)$.`, kt: L`$V=\pi\int_a^b f^2(x)\,\mathrm dx$.` };
} });
// II.3 chọn hộp theo số chẵn/lẻ
M.push({ id: 'C-II3', lop: 12, dang: '12.19.2', muc: 'VD', loai: 'DS', gen(R, goc) {
  let n, w1, b1, w2, b2; if (goc) { n = 5; w1 = 4; b1 = 6; w2 = 7; b2 = 3; } else { n = R.pick([5, 7, 9]); w1 = R.i(2, 6); b1 = R.i(2, 6); w2 = R.i(3, 7); b2 = R.i(2, 5); }
  const ev = Math.floor(n / 2), pA = ev / n, N1 = w1 + b1, N2 = w2 + b2, pB = pA * w1 / N1 + (1 - pA) * w2 / N2, pAB = pA * w1 / N1, cTrue = pAB / pB, dTrue = (pA * w1 * (w1 - 1) / (N1 * (N1 - 1)) + (1 - pA) * w2 * (w2 - 1) / (N2 * (N2 - 1))) / pB;
  const F = x => { for (let d = 1; d < 10000; d++) { const nn = Math.round(x * d); if (Math.abs(nn / d - x) < 1e-12) return fr(nn, d); } return fmt(x, 4); };
  const y = [L`Xác suất chọn được hộp I là $P(A)=${fr(n - ev, n)}$.`, L`Xác suất lấy được viên bi trắng là $P(B)=${F(pB)}$.`, L`Biết rằng viên bi lấy ra là viên bi trắng, xác suất để viên bi đó thuộc hộp I bằng $${F(1 - cTrue)}$.`, L`Giả sử viên bi lấy ra lần thứ nhất là viên bi trắng; không bỏ lại viên bi này vào hộp, ta tiếp tục lấy ngẫu nhiên thêm một viên bi nữa từ chính hộp đã chọn. Xác suất để viên bi lấy ra lần thứ hai cũng là viên bi trắng bằng $${F(dTrue)}$.`];
  const steps = [st(L`$X$ có ${ev} số chẵn nên $P(A)=${F(pA)}\ne${fr(n - ev, n)}$. Sai.`, D('Xác suất cổ điển.', '', [L`$${F(pA)}$`])), st(L`$P(B)=${F(pA)}\cdot${fr(w1, N1)}+${F(1 - pA)}\cdot${fr(w2, N2)}=${F(pB)}$. Đúng.`, D('Xác suất toàn phần.', '', [L`$${F(pB)}$`])), st(L`$P(A\mid B)=\dfrac{${F(pAB)}}{${F(pB)}}=${F(cTrue)}\ne${F(1 - cTrue)}$. Sai.`, D('Bayes.', '', [L`$${F(cTrue)}$`])), st(L`$P(B_2\mid B_1)=\dfrac{P(B_1B_2)}{P(B_1)}$ với $P(B_1B_2)=${F(pA)}\cdot\dfrac{${w1}\cdot${w1 - 1}}{${N1}\cdot${N1 - 1}}+${F(1 - pA)}\cdot\dfrac{${w2}\cdot${w2 - 1}}{${N2}\cdot${N2 - 1}}$, được $${F(dTrue)}$. Đúng.`, D('Xác suất có điều kiện; hai lần lấy cùng một hộp, không hoàn lại.', '', [L`$${F(dTrue)}$`]))];
  steps.forEach((s2, i) => s2.lab = 'abcd'[i] + ') ');
  const c2 = Math.abs(1 - cTrue - cTrue) < 1e-12 ? 'Đ' : 'S';
  return { q: L`Cho tập hợp $X=\{${Array.from({ length: n }, (_, i) => i + 1).join(';')}\}$ và hai hộp đựng bi: Hộp I có ${w1} viên bi trắng và ${b1} viên bi đen; Hộp II có ${w2} viên bi trắng và ${b2} viên bi đen (các viên bi có cùng kích thước và khối lượng). Chọn ngẫu nhiên một số từ tập $X$; nếu số được chọn là số chẵn thì chọn hộp I, nếu số được chọn là số lẻ thì chọn hộp II, sau đó lấy ngẫu nhiên một viên bi từ hộp đã chọn. Gọi $A$ là biến cố "Chọn được hộp I" và $B$ là biến cố "Lấy được viên bi trắng".`, y, dap: 'SĐ' + c2 + 'Đ', steps, pt: 'Sơ đồ cây: chọn hộp → chọn bi.', kl: 'a) Sai; b) Đúng; c) ' + (c2 === 'Đ' ? 'Đúng' : 'Sai') + '; d) Đúng.', gy: 'Đếm số chẵn trong $X$ trước.', kt: 'Xác suất toàn phần, Bayes, xác suất có điều kiện.' };
} });
// II.4 mặt cầu – mặt phẳng
M.push({ id: 'C-II4', lop: 12, dang: '12.17.4', muc: 'VDC', loai: 'DS', gen(R, goc) {
  for (let it = 0; it < 4000; it++) { let I, Rr, n, dd, A; if (goc) { I = [1, 2, -1]; Rr = 3; n = [1, 2, -2]; dd = 11; A = [3, 6, 3]; } else { I = [R.i(-2, 3), R.i(-2, 3), R.i(-2, 3)]; Rr = R.pick([2, 3, 4]); n = R.pick([[1, 2, -2], [2, -1, 2], [2, 2, 1]]); const k = R.i(Rr + 1, Rr + 4); dd = 3 * k * 3 / 3 * 1 - (n[0] * I[0] + n[1] * I[1] + n[2] * I[2]); dd = 9 * Math.ceil(k / 3) - (n[0] * I[0] + n[1] * I[1] + n[2] * I[2]); A = [R.i(-2, 6), R.i(-2, 6), R.i(-2, 6)]; }
    const sI = n[0] * I[0] + n[1] * I[1] + n[2] * I[2] + dd, sA = n[0] * A[0] + n[1] * A[1] + n[2] * A[2] + dd; const D0 = sI / 3; if (!goc && (sI % 9 !== 0 || D0 <= Rr || sA <= 0 || sA * sI <= 0)) continue;
    const N = I.map((v, i) => v - sI / 9 * n[i]), Ar = A.map((v, i) => v - 2 * sA / 9 * n[i]), AI = Math.hypot(...Ar.map((v, i) => v - I[i])); if (!goc && Math.abs(AI - Math.round(AI)) > 1e-9) continue;
    const Tm = Math.round(AI) - Rr, pS = `x^2+y^2+z^2${I.map((v, i) => v ? ((v > 0 ? '-' : '+') + Math.abs(2 * v) + 'xyz'[i]) : '').join('')}${(I[0] ** 2 + I[1] ** 2 + I[2] ** 2 - Rr * Rr) < 0 ? '-' : '+'}${Math.abs(I[0] ** 2 + I[1] ** 2 + I[2] ** 2 - Rr * Rr)}=0`.replace('+0=0', '=0');
    const pP = `${n[0] === 1 ? '' : n[0]}x${n[1] < 0 ? '-' : '+'}${Math.abs(n[1]) === 1 ? '' : Math.abs(n[1])}y${n[2] < 0 ? '-' : '+'}${Math.abs(n[2]) === 1 ? '' : Math.abs(n[2])}z${dd < 0 ? '-' : '+'}${Math.abs(dd)}=0`;
    const y = [L`Mặt cầu $(S)$ có tâm $I(${I.join(';')})$ và bán kính $R=${Rr}$.`, L`Khoảng cách từ tâm $I$ đến mặt phẳng $(P)$ bằng $${D0 - 2}$.`, L`Xét hai điểm $M\in(S)$ và $N\in(P)$. Giá trị nhỏ nhất của độ dài đoạn thẳng $MN$ bằng $${D0 - Rr}$ và đạt được khi điểm $N$ có tọa độ là $(${N.join(';')})$.`, L`Cho điểm $A(${A.join(';')})$. Khi hai điểm $M\in(S)$ và $N\in(P)$ thay đổi, giá trị nhỏ nhất của biểu thức $T=NA+NM$ bằng $${Tm - 1}$.`];
    const steps = [st(L`$(S)$ có tâm $I(${I.join(';')})$, $R=\sqrt{${I.map(v => v * v).join('+')}-(${I[0] ** 2 + I[1] ** 2 + I[2] ** 2 - Rr * Rr})}=${Rr}$. Đúng.`, D(L`$x^2+y^2+z^2-2ax-2by-2cz+d=0$ có tâm $(a;b;c)$, $R=\sqrt{a^2+b^2+c^2-d}$.`, '', [L`$R=${Rr}$`])), st(L`$d(I,(P))=\dfrac{|${sI}|}{3}=${D0}\ne${D0 - 2}$. Sai.`, D('Công thức khoảng cách điểm – mặt phẳng.', '', [L`$${D0}$`])), st(L`$d>R$ nên $(P)$ không cắt $(S)$; $MN_{\min}=d-R=${D0 - Rr}$ khi $N$ là hình chiếu của $I$ lên $(P)$: $N(${N.join(';')})$. Đúng.`, D(L`$N=I-\dfrac{ax_I+by_I+cz_I+d}{a^2+b^2+c^2}\vec n$.`, '', [L`$N(${N.join(';')})$`])), st(L`$NM\ge NI-${Rr}$ nên $T\ge NA+NI-${Rr}$. $A$, $I$ cùng phía với $(P)$; lấy $A'$ đối xứng $A$ qua $(P)$: $NA+NI=NA'+NI\ge A'I=${Math.round(AI)}$. Vậy $T_{\min}=${Tm}\ne${Tm - 1}$. Sai.`, D('Hai điểm cùng phía mặt phẳng: lấy đối xứng một điểm để đưa về bất đẳng thức tam giác.', '', [L`$A'=(${Ar.map(v => fmt(v, 4)).join(';')})$, $A'I=${Math.round(AI)}$`]))];
    steps.forEach((s2, i) => s2.lab = 'abcd'[i] + ') ');
    return { q: L`Trong không gian $Oxyz$, cho mặt cầu $(S):\ ${pS}$ và mặt phẳng $(P):\ ${pP}$.`, y, dap: 'ĐSĐS', steps, pt: 'Tìm tâm, bán kính, khoảng cách từ tâm đến $(P)$; dùng đối xứng cho bài tổng khoảng cách.', kl: 'a) Đúng; b) Sai; c) Đúng; d) Sai.', gy: 'So sánh $d(I,(P))$ với $R$.', kt: L`$d(I,(P))>R$: $MN_{\min}=d-R$; tổng $NA+NI$ nhỏ nhất bằng đối xứng.` }; }
  throw new Error('C-II4 không sinh được');
} });
// III.1 lợi nhuận
M.push({ id: 'C-III1', lop: 12, dang: '12.5.2', muc: 'VD', loai: 'TLN', gen(R, goc) {
  for (let it = 0; it < 2000; it++) { let x0, r, c, g, de; if (goc) { x0 = 40; r = -10; c = 0.3; g = 68; de = 120; } else { x0 = R.pick([30, 40, 50, 60]); r = R.pick([-10, -20]); c = R.pick([0.2, 0.3, 0.5]); g = R.pick([50, 60, 68, 70]); de = R.pick([100, 120, 150, 200]); }
    const be = +(c + 0.015 * (x0 + r)).toFixed(4), A = +(g + 0.03 * x0 * -r).toFixed(4), L0 = -0.01 * x0 ** 3 + (be - c) * x0 * x0 + (A - g) * x0 - de, Lr = Math.round(L0 * 1e6) / 1e6;
    if (!goc && (!Number.isInteger(Lr) || Lr <= 0 || Lr > 9999 || A - 0.01 * 100 * c * 0 - c * 100 <= 0)) continue;
    const Ls = `-0{,}01x^3+${fmt(be - c, 4)}x^2+${fmt(A - g, 4)}x-${de}`;
    return { q: L`Một cơ sở sản xuất và tiêu thụ hết $x$ sản phẩm mỗi ngày ($x\in\mathbb N^*$, $1\le x\le 100$). Biết tổng chi phí sản xuất $x$ sản phẩm là $C(x)=0{,}01x^3-${fmt(be, 4).replace(',', '{,}')}x^2+${g}x+${de}$ (triệu đồng) và giá bán mỗi sản phẩm được xác định theo công thức $p(x)=${A}-${fmt(c).replace(',', '{,}')}x$ (triệu đồng). Lợi nhuận lớn nhất mà cơ sở có thể đạt được trong một ngày là bao nhiêu triệu đồng?`, a: '' + Lr, steps: [st(L`$L(x)=x(${A}-${fmt(c)}x)-C(x)=${Ls}$.`, D('Lợi nhuận = doanh thu − chi phí.', '', [L`$L(x)=${Ls}$`])), st(L`$L'(x)=-0{,}03x^2+${fmt(2 * (be - c), 4)}x+${fmt(A - g, 4)}=0\iff x=${x0}$ (nhận) hoặc $x=${r}$ (loại).`, D(L`$(x^n)'=nx^{n-1}$.`, '', [L`$x=${x0}$`])), st(L`$L$ đạt lớn nhất tại $x=${x0}$: $L(${x0})=${Lr}$ (triệu đồng).`, D('$L\'$ đổi dấu + sang − tại $x=' + x0 + '$.', '', [L`$${Lr}$`]))], kl: L`Lợi nhuận lớn nhất là $${Lr}$ triệu đồng.`, gy: 'Lập hàm lợi nhuận rồi khảo sát.', kt: 'Lợi nhuận = doanh thu − chi phí; GTLN trên đoạn bằng đạo hàm.' }; }
  throw new Error('C-III1');
} });
// III.2 khoảng cách BM, SD
function figChopM(lg) { const P = { A: [0, 3, 0], B: [3, 3, 0], C: [3, 0, 0], D: [0, 0, 0], S: [0, 3, 3] }, f = new Fig(), p = k => pr3(typeof k === 'string' ? P[k] : k, 0.45);
  const Mv = [1.5, 1.5, 1.5], Nv = [1.5, 0, 0], Ov = [1.5, 1.5, 0];
  f.seg(p('S'), p('D'), 'thay').seg(p('D'), p('C'), 'thay').seg(p('C'), p('B'), 'thay').seg(p('S'), p('B'), 'thay').seg(p('S'), p('C'), 'thay');
  f.seg(p('S'), p('A'), 'khuat').seg(p('A'), p('B'), 'khuat').seg(p('A'), p('D'), 'khuat').seg(p('B'), p(Mv), 'khuat');
  if (lg) { f.seg(p(Mv), p(Nv), 'khuat').seg(p('B'), p(Nv), 'khuat').seg(p(Mv), p(Ov), 'khuat').seg(p('A'), p('C'), 'khuat'); f.dot(p(Nv)).lab('N', p(Nv)); f.dot(p(Ov)).lab('O', p(Ov)); }
  ['A', 'B', 'C', 'D', 'S'].forEach(k => f.lab(k, p(k))); f.dot(p(Mv)).lab('M', p(Mv)); return f.svg(); }
M.push({ id: 'C-III2', lop: 11, dang: '11.26.3', muc: 'VD', loai: 'TLN', gen(R, goc) {
  let a, h; if (goc) { a = 2; h = 2; } else { a = R.pick([2, 3, 4]); h = R.pick([1, 2, 3, 4]); if (a === h) h = a + 1; }
  const d = a * h / Math.sqrt(a * a + 5 * h * h), ans = fmt(Math.round(d * 100) / 100);
  const steps = [st(L`Gọi $N$ là trung điểm $CD$: $MN\parallel SD$ nên $SD\parallel(BMN)$, $d(BM,SD)=d(D,(BMN))=d(C,(BMN))$ (vì $N$ là trung điểm $CD$).`, D('Đường trung bình $MN$ của tam giác $SCD$.', '', [L`$MN\parallel SD$`])), st(L`$AC$ cắt $BN$ tại $J$ với $CJ=2OJ$ ($O$ là tâm đáy) nên $d(C,(BMN))=2d(O,(BMN))$.`, D('$J$ là trọng tâm tam giác $BCD$ (giao của hai trung tuyến $CO$, $BN$).', '', [L`$CJ=\dfrac23CO$, $OJ=\dfrac13CO$`])), st(L`$MO\perp(ABCD)$, $MO=\dfrac{${h}}{2}$; $d(O,BN)=\dfrac{${a}}{2\sqrt5}$. Kẻ $OE\perp BN$, $OK\perp ME$: $\dfrac1{OK^2}=\dfrac4{${h * h}}+\dfrac{20}{${a * a}}$.`, D(L`$\dfrac1{h^2}=\dfrac1{b^2}+\dfrac1{c^2}$ trong tam giác $MOE$ vuông tại $O$.`, '', [L`$OK=\dfrac{${a}\cdot${h}}{2\sqrt{${a * a}+5\cdot${h * h}}}$`])), st(L`$d(BM,SD)=2OK=\dfrac{${a * h}}{\sqrt{${a * a + 5 * h * h}}}\approx${fmt(d, 4)}$.`, D('Nhân đôi.', '', [L`$\approx${ans}$`]))];
  return { q: L`Cho hình chóp $S.ABCD$ có đáy $ABCD$ là hình vuông cạnh bằng ${a}, cạnh bên $SA$ vuông góc với mặt phẳng đáy và $SA=${h}$. Gọi $M$ là trung điểm của cạnh $SC$. Tính khoảng cách giữa hai đường thẳng $BM$ và $SD$ (làm tròn kết quả đến hàng phần trăm).`, a: ans, steps, kl: L`$d(BM,SD)\approx${ans}$.`, gy: 'Lấy trung điểm $N$ của $CD$ để có $MN\\parallel SD$.', kt: 'Khoảng cách hai đường chéo nhau qua mặt phẳng song song; đổi điểm bằng tỉ số.', figLg: figChopM(true) };
} });
// III.3 quy hoạch tuyến tính
M.push({ id: 'C-III3', lop: 10, dang: '10.103.4', muc: 'VD', loai: 'TLN', gen(R, goc) {
  for (let it = 0; it < 5000; it++) { let a1, b1, a2, b2, X, Y, p, q; if (goc) { a1 = 2; b1 = 3; a2 = 4; b2 = 1; X = 27; Y = 32; p = 45; q = 30; } else { a1 = R.i(1, 4); b1 = R.i(2, 5); a2 = R.i(3, 6); b2 = R.i(1, 3); X = R.i(10, 40); Y = R.i(10, 40); p = 5 * R.i(5, 12); q = 5 * R.i(3, 10); }
    const c1 = a1 * X + b1 * Y, c2 = a2 * X + b2 * Y; if (a1 * b2 - a2 * b1 === 0) continue; const V = [[0, 0], [Math.min(c1 / a1, c2 / a2), 0], [0, Math.min(c1 / b1, c2 / b2)], [X, Y]].filter(([x, y]) => a1 * x + b1 * y <= c1 + 1e-9 && a2 * x + b2 * y <= c2 + 1e-9);
    const vals = V.map(([x, y]) => p * x + q * y), best = Math.max(...vals), at = V[vals.indexOf(best)];
    if (!goc && (at[0] !== X || at[1] !== Y || vals.filter(v => Math.abs(v - best) < 1e-9).length > 1 || best > 9999)) continue;
    return { q: L`Một nhà máy sản xuất hai loại hóa chất $A$ và $B$. Mỗi loại hóa chất này đều cần đến cùng hai loại nguyên liệu thô là $P$ và $Q$. Bảng dưới đây cho biết số đơn vị của $P$ và $Q$ cần thiết để sản xuất một đơn vị của $A$ và một đơn vị của $B$, cùng với số lượng tối đa cho sẵn của $P$ và $Q$:\n| Nguyên liệu thô | Hóa chất $A$ | Hóa chất $B$ | Số lượng tối đa |\n|---|---|---|---|\n| $P$ | ${a1} | ${b1} | ${c1} |\n| $Q$ | ${a2} | ${b2} | ${c2} |\nNhà máy thu được lợi nhuận lần lượt là ${p} nghìn đồng và ${q} nghìn đồng khi bán một đơn vị hóa chất $A$ và một đơn vị hóa chất $B$. Nếu toàn bộ sản phẩm $A$ và $B$ sản xuất ra đều được bán hết, tính lợi nhuận tối đa nhà máy có thể thu được (đơn vị: nghìn đồng).`, a: '' + best, steps: [st(L`Gọi $x$, $y$ là số đơn vị $A$, $B$: $\begin{cases}${a1}x+${b1}y\le${c1}\\${a2}x+${b2}y\le${c2}\\x\ge0,\ y\ge0\end{cases}$; lợi nhuận $F=${p}x+${q}y$.`, D('Lập hệ bất phương trình bậc nhất hai ẩn từ giới hạn nguyên liệu.', '', [L`Hệ 4 bất phương trình`])), st(L`Miền nghiệm là tứ giác có các đỉnh $${V.map(([x, y]) => `(${fmt(x, 3)};${fmt(y, 3)})`).join(';\\ ')}$.`, D('Giao các đường biên để tìm đỉnh.', '', [L`Giao hai đường: $(${X};${Y})$`])), st(L`Giá trị $F$ tại các đỉnh: $${vals.map(v => fmt(v, 3)).join(';\\ ')}$; lớn nhất bằng $${best}$ tại $(${X};${Y})$.`, D('GTLN của biểu thức bậc nhất trên miền đa giác đạt tại một đỉnh.', '', [L`$${best}$`]))], kl: L`Lợi nhuận tối đa $${best}$ nghìn đồng.`, gy: 'Lập hệ bất phương trình rồi xét các đỉnh của miền nghiệm.', kt: 'Bài toán quy hoạch tuyến tính: giá trị lớn nhất đạt tại đỉnh miền nghiệm.' }; }
  throw new Error('C-III3');
} });
// III.4 lục giác 7 ô
function figLuc() { const f = new Fig(), r = 1.6, rc = 0.27, P = [[0, 0]]; for (let i = 0; i < 6; i++) P.push([r * Math.cos(i * Math.PI / 3), r * Math.sin(i * Math.PI / 3)]);
  for (let i = 1; i <= 6; i++) { const a = P[i], b = P[i % 6 + 1], d = [b[0] - a[0], b[1] - a[1]], L0 = Math.hypot(...d); f.seg([a[0] + d[0] / L0 * rc, a[1] + d[1] / L0 * rc], [b[0] - d[0] / L0 * rc, b[1] - d[1] / L0 * rc], 'thay'); }
  for (let i = 1; i <= 3; i++) { const a = P[i], b = P[i + 3], d = [b[0] - a[0], b[1] - a[1]], L0 = Math.hypot(...d); f.seg([a[0] + d[0] / L0 * rc, a[1] + d[1] / L0 * rc], [-d[0] / L0 * rc, -d[1] / L0 * rc], 'khuat').seg([d[0] / L0 * rc, d[1] / L0 * rc], [b[0] - d[0] / L0 * rc, b[1] - d[1] / L0 * rc], 'khuat'); }
  P.forEach(p => f.curve(t => [p[0] + rc * Math.cos(t), p[1] + rc * Math.sin(t)], 0, 2 * Math.PI, 'thay')); return f.svg(); }
M.push({ id: 'C-III4', lop: 10, dang: '10.27.1', muc: 'VDC', loai: 'TLN', gen(R, goc) {
  for (let it = 0; it < 80; it++) {
  const md = goc ? 3 : R.pick([2, 3]), du = goc ? 0 : R.i(0, md - 1); let X = [1, 2, 3, 4, 5, 6, 7]; if (!goc) { for (;;) { X = R.shuffle(Array.from({ length: 12 }, (_, i) => i + 1)).slice(0, 7).sort((a, b) => a - b); const r = [0, 1, 2].map(t => X.filter(x => x % 3 === t).length); if (Math.min(...r) >= 1 && X.join() !== '1,2,3,4,5,6,7') break; } }
  let ok = 0; const perm = (a, k = 0) => { if (k === a.length) { const c = a[0], v = a.slice(1); if ([0, 1, 2].every(i => (c + v[i] + v[i + 3]) % md === du)) ok++; return; } for (let i = k; i < a.length; i++) { [a[k], a[i]] = [a[i], a[k]]; perm(a, k + 1); [a[k], a[i]] = [a[i], a[k]]; } }; perm(X.slice());
  if (!goc && (ok === 0 || (ok * 35 === 2 * 5040 && it < 60))) continue;
  const tc = md === 2 ? (du ? 'là số lẻ' : 'là số chẵn') : (du ? 'chia cho 3 dư ' + du : 'chia hết cho 3');
  const g = gcd(ok, 5040), A = ok / g, B = 5040 / g, cls = Array.from({ length: md }, (_, r) => X.filter(x => x % md === r));
  const cases = [0, 1, 2].map(r => { const rest = X.filter(x => x % 3 !== r || false); return r; });
  const steps = [st(L`$n(\Omega)=7!=5040$.`, D('Điền 7 số khác nhau vào 7 ô.', '', [L`$5040$`])), st(L`Chia $X$ theo số dư khi chia cho ${md}: ${cls.map((c, r) => 'dư ' + r + ': $\\{' + c.join(';') + '\\}$').join('; ')}. Ô tâm thuộc cả 3 đường chéo; hai ô ở hai đầu mỗi đường chéo phải có tổng số dư $\equiv ${du}-(\text{dư của tâm})\pmod{${md}}$.`, D('Số dư của tổng bằng số dư của tổng các số dư.', 'Xét từng khả năng số ở tâm, ghép 6 số còn lại thành 3 cặp thoả mãn.', [L`Mỗi cách ghép 3 cặp cho $3!\cdot2^3=48$ cách điền`])), st(L`Đếm (theo từng trường hợp số ở tâm) được $${ok}$ cách thuận lợi.`, D('Cộng các trường hợp.', '', [L`$${ok}$`])), st(L`$P=\dfrac{${ok}}{5040}=\dfrac{${A}}{${B}}$, $a+b=${A + B}$.`, D('Rút gọn phân số.', '', [L`$${A + B}$`]))];
  return { q: L`Cho hình gồm 7 ô tròn được đặt tại tâm và 6 đỉnh của một hình lục giác đều, tạo thành 3 đường chéo chính đi qua tâm như hình vẽ (mỗi đường chéo chính gồm 3 ô tròn). Điền ngẫu nhiên tất cả 7 số của tập hợp $X=\{${X.join(';')}\}$ vào 7 ô tròn đó (mỗi ô điền đúng một số và mỗi số chỉ được dùng một lần). Biết xác suất để tổng 3 số trên mỗi đường chéo chính đều ${tc} là phân số tối giản $\dfrac ab$ (với $a,b\in\mathbb N^*$). Tính giá trị của $a+b$.`, a: '' + (A + B), steps, kl: L`$a+b=${A + B}$.`, gy: 'Làm việc với số dư khi chia cho 3.', kt: 'Đồng dư theo môđun 3; quy tắc nhân.', figDe: figLuc(), _ok: ok };
  }
  throw new Error('C-III4');
} });
// III.5 chóp cụt + vật thể có thiết diện vuông
function figVat(A, b, h1, H) { const f = new Fig(), s = 3 / A, a1 = A * s, b1 = b * s, H1 = h1 * s, HH = H * s;
  f.fill([[-a1 / 2, 0], [a1 / 2, 0], [b1 / 2, H1], [-b1 / 2, H1]], '#22D1FD', 0.2); f.line([[-a1 / 2, 0], [a1 / 2, 0], [b1 / 2, H1], [-b1 / 2, H1], [-a1 / 2, 0]], 'thay');
  const w = t => b1 / 2 * (1 - (t / HH) ** 2); const pts = []; for (let i = 0; i <= 40; i++) { const t = HH * i / 40; pts.push([w(t), H1 + t]); } for (let i = 40; i >= 0; i--) { const t = HH * i / 40; pts.push([-w(t), H1 + t]); }
  f.fill(pts, '#22D1FD', 0.2); f.curve(t => [w(t), H1 + t], 0, HH, 'thay'); f.curve(t => [-w(t), H1 + t], 0, HH, 'thay');
  const tx = HH * 0.45; f.seg([-w(tx), H1 + tx], [w(tx), H1 + tx], 'do'); f.seg([0, 0], [0, H1 + HH], 'khuat');
  f.lab(A + '', [0, 0], { up: 1, pref: -90 }).lab(b + '', [0, H1], { up: 1, pref: -60, dmin: 9 }); const xl = a1 / 2 + 0.5; f.seg([xl, 0], [xl, H1 + HH], 'giong');
  f.lab(h1 + '', [xl, H1 / 2], { up: 1, pref: 0 }).lab(H + '', [xl, H1 + HH / 2], { up: 1, pref: 0 }); const xx = -a1 / 2 - 0.3; f.seg([xx, H1], [xx, H1 + tx], 'giong'); f.lab('x', [xx, H1 + tx / 2], { pref: 180 }); return f.svg(); }
M.push({ id: 'C-III5', lop: 12, dang: '12.13.3', muc: 'VD', loai: 'TLN', gen(R, goc) {
  for (let it = 0; it < 500; it++) { let A, b, h1, H; if (goc) { A = 6; b = 3; h1 = 3; H = 3; } else { A = R.pick([6, 8, 9]); b = R.pick([3, 4, 5]); h1 = R.pick([3, 4]); H = R.pick([3, 5, 6]); }
    const V1 = h1 / 3 * (A * A + b * b + A * b), V2 = 8 / 15 * b * b * H, V = V1 + V2; if (!goc && (b >= A || Math.abs(V * 10 - Math.round(V * 10)) > 1e-9 || fmt(V).length > 4)) continue;
    const kk = fr(b, H * H), ax = `${b}-${H * H === b ? '' : ''}\\dfrac{${b === 1 ? '' : b}x^2}{${H * H}}`.replace(`${b}-\\dfrac{${b}x^2}{${b}}`, `${b}-x^2`);
    return { q: L`Cho một vật thể $(T)$ gồm hai phần ghép khít lên nhau (tham khảo hình vẽ). Phần dưới là một khối chóp cụt tứ giác đều có chiều cao bằng ${h1}, cạnh đáy lớn bằng ${A} và cạnh đáy nhỏ bằng ${b}. Phần trên là một vật thể có chiều cao bằng ${H} đặt vừa khít trên mặt đáy nhỏ của khối chóp cụt; biết rằng khi cắt phần trên này bởi mặt phẳng song song với đáy và cách mặt đáy nhỏ một khoảng $x$ $(0\le x\le ${H})$ thì thiết diện thu được là một hình vuông có độ dài cạnh bằng $a(x)=${ax}$. Tính tổng thể tích của vật thể $(T)$.`, a: fmt(V), steps: [st(L`$V_1=\dfrac{${h1}}{3}(${A * A}+${b * b}+${A * b})=${fmt(V1)}$.`, D(L`$V=\dfrac h3(S+S'+\sqrt{SS'})$.`, '', [L`$${fmt(V1)}$`])), st(L`$V_2=\displaystyle\int_0^{${H}}a^2(x)\,\mathrm dx=\int_0^{${H}}\left(${ax}\right)^2\mathrm dx=${fmt(V2)}$.`, D(L`Thể tích vật thể có diện tích thiết diện $S(x)$: $V=\int_a^b S(x)\,\mathrm dx$.`, 'Khai triển bình phương rồi tích phân từng hạng tử.', [L`$=${b * b}\cdot${H}\cdot\left(1-\dfrac23+\dfrac15\right)=${fmt(V2)}$`])), st(L`$V=${fmt(V1)}+${fmt(V2)}=${fmt(V)}$.`, D('Cộng hai phần.', '', [L`$${fmt(V)}$`]))], kl: L`$V=${fmt(V)}$.`, gy: 'Phần trên dùng công thức thể tích theo diện tích thiết diện.', kt: L`$V=\int_a^b S(x)\,\mathrm dx$; $V_{\text{chóp cụt}}=\dfrac h3(S+S'+\sqrt{SS'})$.`, figDe: figVat(A, b, h1, H) }; }
  throw new Error('C-III5');
} });
// III.6 thẻ đỏ – thẻ xanh
M.push({ id: 'C-III6', lop: 10, dang: '10.27.4', muc: 'VDC', loai: 'TLN', gen(R, goc) {
  for (let it = 0; it < 500; it++) { let s, g, dv; if (goc) { s = 11; g = 3; dv = 4; } else { s = R.i(10, 20); g = R.pick([2, 3]); dv = R.pick([4, 5]); }
    const B = Array.from({ length: 9 }, (_, i) => s + i), pos = B.map((v, i) => v % dv === 0 ? i + 1 : 0).filter(Boolean); let good = 0; const tup = [];
    for (let x0 = 0; x0 <= 9; x0++) for (let x1 = g; x0 + x1 <= 9; x1++) for (let x2 = g; x0 + x1 + x2 <= 9; x2++) { const c1 = pos.some(p => p > x0 && p <= x0 + x1), c2 = pos.some(p => p > x0 + x1 && p <= x0 + x1 + x2); if (c1 && c2) { good++; tup.push(`(${x0};${x1};${x2})`); } }
    const p = good / 220, ans = fmt(Math.round(p * 100) / 100); if (!goc && (good === 0 || p > 0.6)) continue;
    return { q: L`Có 3 thẻ màu đỏ giống hệt nhau và 9 thẻ màu xanh lần lượt ghi các số tự nhiên liên tiếp từ ${s} đến ${s + 8}. Xếp ngẫu nhiên tất cả 12 thẻ này thành một hàng ngang từ trái sang phải sao cho các thẻ màu xanh luôn xếp theo thứ tự tăng dần từ trái sang phải. Tính xác suất để cách xếp thu được thỏa mãn đồng thời hai điều kiện sau:\n1. Giữa hai thẻ màu đỏ liên tiếp bất kỳ có ít nhất ${g} thẻ màu xanh.\n2. Giữa hai thẻ màu đỏ liên tiếp bất kỳ có ít nhất 1 thẻ màu xanh mang số chia hết cho ${dv}.\n(Kết quả làm tròn đến hàng phần trăm).`, a: ans, steps: [st(L`Thẻ xanh cố định thứ tự, thẻ đỏ giống nhau nên mỗi cách xếp ứng với một cách chọn 3 vị trí đỏ: $n(\Omega)=C_{12}^3=220$.`, D('Chọn vị trí cho 3 thẻ đỏ.', '', [L`$220$`])), st(L`Gọi $x_0$ là số thẻ xanh trước thẻ đỏ thứ nhất, $x_1$, $x_2$ là số thẻ xanh giữa các thẻ đỏ liên tiếp: $x_0+x_1+x_2\le9$, $x_1,x_2\ge${g}$; thẻ chia hết cho ${dv} nằm ở vị trí thứ $${pos.join(';\\ ')}$ trong dãy xanh.`, D('Mã hoá cách xếp bằng số thẻ xanh trong từng khoảng.', '', [L`Mỗi khoảng giữa phải chứa ít nhất một vị trí $${pos.join(',')}$`])), st(L`Liệt kê các bộ thoả mãn: $${tup.join(';\\ ')}$ – có $${good}$ bộ.`, D('Liệt kê có hệ thống theo $x_0$.', '', [L`$${good}$`])), st(L`$P=\dfrac{${good}}{220}\approx${ans}$.`, D('Xác suất cổ điển.', '', [L`$${ans}$`]))], kl: L`$P\approx${ans}$.`, gy: 'Mã hoá bằng số thẻ xanh nằm giữa các thẻ đỏ.', kt: 'Xác suất cổ điển; đếm bằng liệt kê có hệ thống.' }; }
  throw new Error('C-III6');
} });
module.exports = { M, NG, DE: 'C' };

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
  const MAU={};require("mau_A.js").M.forEach(m=>MAU[m.id]=m);require("mau_B.js").M.forEach(m=>MAU[m.id]=m);require("mau_C.js").M.forEach(m=>MAU[m.id]=m);
  const DS=[{"id":"A-III4","c":7,"lv":9,"tag":"10|Chương VIII. Đại số tổ hợp|Bài 24. Hoán vị, chỉnh hợp và tổ hợp|10.24.1 Hoán vị|VDC|cảnh giới 10|Trích Bộ đề thi thử TN THPT 2027 – GV Phan Nhật Linh"},{"id":"B-I8","c":1,"lv":1,"tag":"10|Chương II. Bất phương trình và hệ bất phương trình bậc nhất hai ẩn|Bài 3. Bất phương trình bậc nhất hai ẩn|10.3.3 Biểu diễn miền nghiệm, đọc miền nghiệm từ hình|NB|cảnh giới 2|Trích Đề thực chiến số 03 (THPT-2027-03) – Bộ đề thi thử TN THPT 2027 – GV Phan Nhật Linh"},{"id":"B-III4","c":8,"lv":7,"tag":"10|Chương IX. Tính xác suất theo định nghĩa cổ điển|Bài 27. Thực hành tính xác suất theo định nghĩa cổ điển|10.27.4 Xác suất xếp chỗ, xếp hàng|VD|cảnh giới 8|Trích Đề thực chiến số 03 (THPT-2027-03) – Bộ đề thi thử TN THPT 2027 – GV Phan Nhật Linh"},{"id":"B-III6","c":8,"lv":9,"tag":"10|Chương IX. Tính xác suất theo định nghĩa cổ điển|Bài 27. Thực hành tính xác suất theo định nghĩa cổ điển|10.27.1 Xác suất dùng tổ hợp (chọn bi, thẻ, người)|VDC|cảnh giới 10|Trích Đề thực chiến số 03 (THPT-2027-03) – Bộ đề thi thử TN THPT 2027 – GV Phan Nhật Linh"},{"id":"C-I9","c":6,"lv":1,"tag":"10|Chương VII. Phương pháp tọa độ trong mặt phẳng|Bài 20. Vị trí tương đối giữa hai đường thẳng. Góc và khoảng cách|10.20.3 Khoảng cách từ một điểm đến một đường thẳng|NB|cảnh giới 2|Trích Đề thực chiến số 01 (THPT-2027-01) – Bộ đề thi thử TN THPT 2027 – GV Phan Nhật Linh"},{"id":"C-III3","c":1,"lv":9,"tag":"10|Chương X. Chuyên đề: Luyện thi học sinh giỏi|Bài 103. Chuyên đề 3. Phương trình, bất phương trình, hệ|10.103.4 Hệ bất phương trình bậc nhất hai ẩn, bài toán quy hoạch tuyến tính|VD|cảnh giới 7|Trích Đề thực chiến số 01 (THPT-2027-01) – Bộ đề thi thử TN THPT 2027 – GV Phan Nhật Linh"},{"id":"C-III4","c":8,"lv":9,"tag":"10|Chương IX. Tính xác suất theo định nghĩa cổ điển|Bài 27. Thực hành tính xác suất theo định nghĩa cổ điển|10.27.1 Xác suất dùng tổ hợp (chọn bi, thẻ, người)|VDC|cảnh giới 10|Trích Đề thực chiến số 01 (THPT-2027-01) – Bộ đề thi thử TN THPT 2027 – GV Phan Nhật Linh"},{"id":"C-III6","c":8,"lv":9,"tag":"10|Chương IX. Tính xác suất theo định nghĩa cổ điển|Bài 27. Thực hành tính xác suất theo định nghĩa cổ điển|10.27.4 Xác suất xếp chỗ, xếp hàng|VDC|cảnh giới 10|Trích Đề thực chiến số 01 (THPT-2027-01) – Bộ đề thi thử TN THPT 2027 – GV Phan Nhật Linh"}];
  const G = window.GAME_DE = window.GAME_DE || {}; const CHO = window.VGTT_CHO = window.VGTT_CHO || {};
  DS.forEach(x => { const m = MAU[x.id]; if (!m) return; const g = r => adapt(m, r, x); g.tag = x.tag;
    if (G["10"] && G["10"][x.c]) G["10"][x.c].lv[x.lv].push(g); else (CHO["10|" + x.c] = CHO["10|" + x.c] || []).push({ lv: x.lv, g }); });
})();

/* ==== HSG 11 (06/12/2026): 34 mẫu câu đề HSG Toán 11 + bản nhân – mỗi mẫu bốc ngẫu nhiên 1 trong các bản đã kiểm ==== */
(function(){"use strict";
  const DSL=['a','b','c','d'];
  const lg2=(st,kl,pt)=>(pt?'Phân tích: '+pt+'\n':'')+st.map((s,i)=>'Bước '+(i+1)+': '+s.s+(s.d?' ⟦'+s.d+'⟧':'')).join('\n')+'\nKết luận: '+kl;
  function mk(x,r){const v=x.V[Math.floor(r()*x.V.length)%x.V.length];const b={gy:v.gy||'',fig:'',tag:x.tag};
    if(v.t==='mc')return Object.assign(b,{t:'mc',q:v.q,a:v.a,d:v.d.slice(),lg:lg2(v.st,v.kl,v.pt)});
    if(v.t==='num')return Object.assign(b,{t:'num',q:v.q,a:v.a,lg:lg2(v.st,v.kl,v.pt)});
    const i=Math.floor(r()*4),ok=v.dap[i]==='Đ';
    return Object.assign(b,{t:'tf',q:v.q+'\nKhẳng định: '+DSL[i]+') '+v.y[i],a:ok,lg:lg2(v.st,'Khẳng định '+DSL[i]+') '+(ok?'ĐÚNG':'SAI')+'. ('+v.kl+')',v.pt)});}
  const DS=[{"id":"L10-002192","c":7,"lv":4,"tag":"10|Chương VIII. Đại số tổ hợp|Bài 25. Nhị thức Newton|10.25.2 Hệ số, số hạng trong khai triển|TH|cảnh giới 5|Luyện thi HSG Toán 10","V":[{"q":"Gọi $n$ là số nguyên dương thỏa mãn $A_{n}^{3}+2A_{n}^{2}=48$. Hệ số của $x^{3}$ trong khai triển của $\\left( 1-3x \\right) ^{n}$ là","pt":null,"st":[{"s":"$A_n^3+2A_n^2=n(n-1)(n-2)+2n(n-1)=n^2(n-1)=48\\Rightarrow n=4$ (vế trái tăng theo $n$).","d":""},{"s":"Số hạng tổng quát của $\\left(1-3x\\right)^{4}$: $C_{4}^{k}(-3)^k x^k$; hệ số của $x^3$ ứng với $k=3$: $C_{4}^{3}(-3)^3=-108$.","d":""}],"kl":"Chọn $-108$.","gy":"Rút gọn vế trái thành $n^2(n-1)$.","t":"mc","a":"$-108$","d":["$108$","$-12$","$54$"]},{"q":"Gọi $n$ là số nguyên dương thỏa mãn $A_{n}^{3}+2A_{n}^{2}=100$. Hệ số của $x^{3}$ trong khai triển của $\\left( 1-2x \\right) ^{n}$ là","pt":null,"st":[{"s":"$A_n^3+2A_n^2=n(n-1)(n-2)+2n(n-1)=n^2(n-1)=100\\Rightarrow n=5$ (vế trái tăng theo $n$).","d":""},{"s":"Số hạng tổng quát của $\\left(1-2x\\right)^{5}$: $C_{5}^{k}(-2)^k x^k$; hệ số của $x^3$ ứng với $k=3$: $C_{5}^{3}(-2)^3=-80$.","d":""}],"kl":"Chọn $-80$.","gy":"Rút gọn vế trái thành $n^2(n-1)$.","t":"mc","a":"$-80$","d":["$80$","$-20$","$40$"]},{"q":"Gọi $n$ là số nguyên dương thỏa mãn $A_{n}^{3}+2A_{n}^{2}=294$. Hệ số của $x^{3}$ trong khai triển của $\\left( 1+2x \\right) ^{n}$ là","pt":null,"st":[{"s":"$A_n^3+2A_n^2=n(n-1)(n-2)+2n(n-1)=n^2(n-1)=294\\Rightarrow n=7$ (vế trái tăng theo $n$).","d":""},{"s":"Số hạng tổng quát của $\\left(1+2x\\right)^{7}$: $C_{7}^{k}(2)^k x^k$; hệ số của $x^3$ ứng với $k=3$: $C_{7}^{3}(2)^3=280$.","d":""}],"kl":"Chọn $280$.","gy":"Rút gọn vế trái thành $n^2(n-1)$.","t":"mc","a":"$280$","d":["$-280$","$70$","$840$"]}]},{"id":"L10-002193","c":2,"lv":8,"tag":"10|Chương III. Hệ thức lượng trong tam giác|Bài 6. Hệ thức lượng trong tam giác|10.6.10 Định lí sin – bài toán thực tế|VD|cảnh giới 9|Luyện thi HSG Toán 10","V":[{"q":"Hai người quan sát khinh khí cầu tại hai địa điểm $P$ và $Q$ nằm trên sườn đồi nghiêng $32^{\\circ}$ so với phương ngang ($Q$ ở cao hơn $P$), cách nhau $60\\ \\text{m}$. Người quan sát tại $P$ xác định góc nâng của khinh khí cầu là $62^{\\circ}$; cùng lúc đó người quan sát tại $Q$ xác định góc nâng của khinh khí cầu là $70^{\\circ}$ (khinh khí cầu và hai điểm $P$, $Q$ cùng nằm trong một mặt phẳng thẳng đứng). Tính khoảng cách từ $Q$ đến khinh khí cầu (làm tròn đến hàng phần trăm của mét).","pt":null,"st":[{"s":"Gọi $A$ là vị trí khinh khí cầu, $Pt$ là tia theo sườn đồi đi lên. Góc $\\widehat{APQ}=62^{\\circ}-32^{\\circ}=30^{\\circ}$.","d":""},{"s":"Tại $Q$: $\\widehat{AQt}=70^{\\circ}-32^{\\circ}=38^{\\circ}$ nên $\\widehat{AQP}=180^{\\circ}-38^{\\circ}=142^{\\circ}$, suy ra $\\widehat{PAQ}=180^{\\circ}-30^{\\circ}-142^{\\circ}=8^{\\circ}$.","d":""},{"s":"Định lí sin trong tam giác $APQ$: $QA=\\dfrac{PQ\\sin\\widehat{APQ}}{\\sin\\widehat{PAQ}}=\\dfrac{60\\sin 30^{\\circ}}{\\sin 8^{\\circ}}\\approx 215,56\\ (\\text{m})$.","d":""}],"kl":"Khoảng cách từ $Q$ đến khinh khí cầu khoảng $215,56\\ \\text{m}$.","gy":"Tính các góc của tam giác APQ rồi dùng định lí sin.","t":"num","a":"215,56"},{"q":"Hai người quan sát khinh khí cầu tại hai địa điểm $P$ và $Q$ nằm trên sườn đồi nghiêng $30^{\\circ}$ so với phương ngang ($Q$ ở cao hơn $P$), cách nhau $50\\ \\text{m}$. Người quan sát tại $P$ xác định góc nâng của khinh khí cầu là $60^{\\circ}$; cùng lúc đó người quan sát tại $Q$ xác định góc nâng của khinh khí cầu là $75^{\\circ}$ (khinh khí cầu và hai điểm $P$, $Q$ cùng nằm trong một mặt phẳng thẳng đứng). Tính khoảng cách từ $Q$ đến khinh khí cầu (làm tròn đến hàng phần trăm của mét).","pt":null,"st":[{"s":"Gọi $A$ là vị trí khinh khí cầu, $Pt$ là tia theo sườn đồi đi lên. Góc $\\widehat{APQ}=60^{\\circ}-30^{\\circ}=30^{\\circ}$.","d":""},{"s":"Tại $Q$: $\\widehat{AQt}=75^{\\circ}-30^{\\circ}=45^{\\circ}$ nên $\\widehat{AQP}=180^{\\circ}-45^{\\circ}=135^{\\circ}$, suy ra $\\widehat{PAQ}=180^{\\circ}-30^{\\circ}-135^{\\circ}=15^{\\circ}$.","d":""},{"s":"Định lí sin trong tam giác $APQ$: $QA=\\dfrac{PQ\\sin\\widehat{APQ}}{\\sin\\widehat{PAQ}}=\\dfrac{50\\sin 30^{\\circ}}{\\sin 15^{\\circ}}\\approx 96,59\\ (\\text{m})$.","d":""}],"kl":"Khoảng cách từ $Q$ đến khinh khí cầu khoảng $96,59\\ \\text{m}$.","gy":"Tính các góc của tam giác APQ rồi dùng định lí sin.","t":"num","a":"96,59"},{"q":"Hai người quan sát khinh khí cầu tại hai địa điểm $P$ và $Q$ nằm trên sườn đồi nghiêng $25^{\\circ}$ so với phương ngang ($Q$ ở cao hơn $P$), cách nhau $80\\ \\text{m}$. Người quan sát tại $P$ xác định góc nâng của khinh khí cầu là $55^{\\circ}$; cùng lúc đó người quan sát tại $Q$ xác định góc nâng của khinh khí cầu là $68^{\\circ}$ (khinh khí cầu và hai điểm $P$, $Q$ cùng nằm trong một mặt phẳng thẳng đứng). Tính khoảng cách từ $Q$ đến khinh khí cầu (làm tròn đến hàng phần trăm của mét).","pt":null,"st":[{"s":"Gọi $A$ là vị trí khinh khí cầu, $Pt$ là tia theo sườn đồi đi lên. Góc $\\widehat{APQ}=55^{\\circ}-25^{\\circ}=30^{\\circ}$.","d":""},{"s":"Tại $Q$: $\\widehat{AQt}=68^{\\circ}-25^{\\circ}=43^{\\circ}$ nên $\\widehat{AQP}=180^{\\circ}-43^{\\circ}=137^{\\circ}$, suy ra $\\widehat{PAQ}=180^{\\circ}-30^{\\circ}-137^{\\circ}=13^{\\circ}$.","d":""},{"s":"Định lí sin trong tam giác $APQ$: $QA=\\dfrac{PQ\\sin\\widehat{APQ}}{\\sin\\widehat{PAQ}}=\\dfrac{80\\sin 30^{\\circ}}{\\sin 13^{\\circ}}\\approx 177,82\\ (\\text{m})$.","d":""}],"kl":"Khoảng cách từ $Q$ đến khinh khí cầu khoảng $177,82\\ \\text{m}$.","gy":"Tính các góc của tam giác APQ rồi dùng định lí sin.","t":"num","a":"177,82"}]},{"id":"L10-002195","c":7,"lv":6,"tag":"10|Chương VIII. Đại số tổ hợp|Bài 25. Nhị thức Newton|10.25.2 Hệ số, số hạng trong khai triển|VD|cảnh giới 7|Luyện thi HSG Toán 10","V":[{"q":"Cho $5^{n}C_{n}^{0}-2\\cdot 5^{n-1}C_{n}^{1}+4\\cdot 5^{n-2}C_{n}^{2}-\\ldots+\\left( -1 \\right) ^{n}2^{n}C_{n}^{n}=243$. Hệ số của $x^{4}$ trong khai triển $\\left( 2x^{2}-\\dfrac{3}{x} \\right) ^{n}$ là","pt":null,"st":[{"s":"Vế trái là khai triển $\\left(5-2\\right)^n=3^n$, nên $3^n=243\\Rightarrow n=5$.","d":""},{"s":"Số hạng tổng quát của $\\left(2x^{2}-\\dfrac{3}{x}\\right)^{5}$: $C_{5}^{k}\\left(2x^{2}\\right)^{5-k}\\left(\\dfrac{-3}{x^{1}}\\right)^{k}$; tìm $k$ để số mũ của $x$ bằng $4$, được hệ số $720$.","d":""}],"kl":"Chọn $720$.","gy":"Nhận ra vế trái là khai triển nhị thức $(a-b)^n$.","t":"mc","a":"$720$","d":["$-720$","$720x^{4}$","$-720x^{4}$"]},{"q":"Cho $7^{n}C_{n}^{0}-3\\cdot 7^{n-1}C_{n}^{1}+9\\cdot 7^{n-2}C_{n}^{2}-\\ldots+\\left( -1 \\right) ^{n}3^{n}C_{n}^{n}=256$. Hệ số của $x^{2}$ trong khai triển $\\left( x^{2}+\\dfrac{2}{x} \\right) ^{n}$ là","pt":null,"st":[{"s":"Vế trái là khai triển $\\left(7-3\\right)^n=4^n$, nên $4^n=256\\Rightarrow n=4$.","d":""},{"s":"Số hạng tổng quát của $\\left(x^{2}+\\dfrac{2}{x}\\right)^{4}$: $C_{4}^{k}\\left(x^{2}\\right)^{4-k}\\left(\\dfrac{2}{x^{1}}\\right)^{k}$; tìm $k$ để số mũ của $x$ bằng $2$, được hệ số $24$.","d":""}],"kl":"Chọn $24$.","gy":"Nhận ra vế trái là khai triển nhị thức $(a-b)^n$.","t":"mc","a":"$24$","d":["$-24$","$24x^{2}$","$-24x^{2}$"]},{"q":"Cho $4^{n}C_{n}^{0}-1\\cdot 4^{n-1}C_{n}^{1}+1\\cdot 4^{n-2}C_{n}^{2}-\\ldots+\\left( -1 \\right) ^{n}1^{n}C_{n}^{n}=27$. Số hạng không chứa $x$ trong khai triển $\\left( 3x-\\dfrac{1}{x^{2}} \\right) ^{n}$ là","pt":null,"st":[{"s":"Vế trái là khai triển $\\left(4-1\\right)^n=3^n$, nên $3^n=27\\Rightarrow n=3$.","d":""},{"s":"Số hạng tổng quát của $\\left(3x-\\dfrac{1}{x^{2}}\\right)^{3}$: $C_{3}^{k}\\left(3x^{1}\\right)^{3-k}\\left(\\dfrac{-1}{x^{2}}\\right)^{k}$; tìm $k$ để số mũ của $x$ bằng $0$, được hệ số $-27$.","d":""}],"kl":"Chọn $-27$.","gy":"Nhận ra vế trái là khai triển nhị thức $(a-b)^n$.","t":"mc","a":"$-27$","d":["$27$","$-54$","$-26$"]}]},{"id":"L10-002196","c":2,"lv":7,"tag":"10|Chương III. Hệ thức lượng trong tam giác|Bài 6. Hệ thức lượng trong tam giác|10.6.10 Định lí sin – bài toán thực tế|VD|cảnh giới 8|Luyện thi HSG Toán 10","V":[{"q":"Một đội khảo sát muốn xác định bề rộng của một con sông có hai bờ gần như song song. Họ chọn điểm $C$ trên bờ đối diện làm mốc và hai điểm $A$, $B$ trên bờ bên này, đo được $AB=120\\ \\text{m}$, $AC=180\\ \\text{m}$, $\\widehat{BAC}=60^{\\circ}$. Tính bề rộng con sông (làm tròn đến hàng phần trăm của mét).","pt":null,"st":[{"s":"Gọi $H$ là hình chiếu của $C$ lên $AB$; vì hai bờ song song nên $CH$ là bề rộng sông.","d":""},{"s":"$S_{ABC}=\\dfrac12 AB\\cdot AC\\sin 60^{\\circ}=\\dfrac12 AB\\cdot CH\\Rightarrow CH=AC\\sin 60^{\\circ}=90 \\sqrt{3}\\approx 155,88\\ (\\text{m})$.","d":""}],"kl":"Bề rộng con sông khoảng $155,88\\ \\text{m}$.","gy":"Bề rộng sông là đường cao hạ từ C.","t":"num","a":"155,88"},{"q":"Một đội khảo sát muốn xác định bề rộng của một con sông có hai bờ gần như song song. Họ chọn điểm $C$ trên bờ đối diện làm mốc và hai điểm $A$, $B$ trên bờ bên này, đo được $AB=100\\ \\text{m}$, $AC=150\\ \\text{m}$, $\\widehat{BAC}=45^{\\circ}$. Tính bề rộng con sông (làm tròn đến hàng phần trăm của mét).","pt":null,"st":[{"s":"Gọi $H$ là hình chiếu của $C$ lên $AB$; vì hai bờ song song nên $CH$ là bề rộng sông.","d":""},{"s":"$S_{ABC}=\\dfrac12 AB\\cdot AC\\sin 45^{\\circ}=\\dfrac12 AB\\cdot CH\\Rightarrow CH=AC\\sin 45^{\\circ}=75 \\sqrt{2}\\approx 106,07\\ (\\text{m})$.","d":""}],"kl":"Bề rộng con sông khoảng $106,07\\ \\text{m}$.","gy":"Bề rộng sông là đường cao hạ từ C.","t":"num","a":"106,07"},{"q":"Một đội khảo sát muốn xác định bề rộng của một con sông có hai bờ gần như song song. Họ chọn điểm $C$ trên bờ đối diện làm mốc và hai điểm $A$, $B$ trên bờ bên này, đo được $AB=80\\ \\text{m}$, $AC=200\\ \\text{m}$, $\\widehat{BAC}=30^{\\circ}$. Tính bề rộng con sông (làm tròn đến hàng phần trăm của mét).","pt":null,"st":[{"s":"Gọi $H$ là hình chiếu của $C$ lên $AB$; vì hai bờ song song nên $CH$ là bề rộng sông.","d":""},{"s":"$S_{ABC}=\\dfrac12 AB\\cdot AC\\sin 30^{\\circ}=\\dfrac12 AB\\cdot CH\\Rightarrow CH=AC\\sin 30^{\\circ}=100\\approx 100\\ (\\text{m})$.","d":""}],"kl":"Bề rộng con sông khoảng $100\\ \\text{m}$.","gy":"Bề rộng sông là đường cao hạ từ C.","t":"num","a":"100"}]},{"id":"L10-002197","c":5,"lv":9,"tag":"10|Chương VI. Hàm số, đồ thị và ứng dụng|Bài 16. Hàm số bậc hai|10.16.5 GTLN, GTNN của hàm số bậc hai|VDC|cảnh giới 10|Luyện thi HSG Toán 10","V":[{"q":"Một công viên có dạng hình thang $ABCD$ vuông tại $A$ và $D$, $AB=45\\ \\text{m}$, $AD=30\\ \\text{m}$, $DC=30\\ \\text{m}$. Bên trong có một hồ nước giới hạn bởi cạnh $BC$ và cung parabol $BIC$ có đỉnh $I$, trục đối xứng song song với $AB$. Khoảng cách từ $I$ đến $AB$ và $AD$ lần lượt là $20\\ \\text{m}$ và $25\\ \\text{m}$. Cần lắp một tuyến cáp đi từ một điểm $M$ trên cạnh $AD$ đến một điểm $E$ trên mép cung parabol, rồi từ $E$ đến một điểm $N$ trên cạnh $AB$. Tổng chiều dài tuyến cáp ngắn nhất là bao nhiêu mét?","pt":null,"st":[{"s":"Chọn hệ trục $Oxy$ (đơn vị mét) với $A\\equiv O$, tia $AD$ là $Ox$, tia $AB$ là $Oy$: $B(0;45)$, $I(20;25)$.","d":""},{"s":"Parabol đỉnh $I$ qua $B$: $y=\\dfrac{\\left( x - 20\\right)^{2}}{20} + 25$, với $E(x;y)$, $0\\le x\\le 30$.","d":""},{"s":"Với $E$ cố định, $ME+EN$ nhỏ nhất khi $M$, $N$ là hình chiếu của $E$ lên $AD$, $AB$: $ME+EN=y+x=\\dfrac{x^{2}}{20} - x + 45$.","d":""},{"s":"Hàm bậc hai này nhỏ nhất tại $x=10$, giá trị nhỏ nhất $40$.","d":""}],"kl":"Tổng chiều dài ngắn nhất là $40\\ \\text{m}$.","gy":"Gắn hệ trục, ME+EN nhỏ nhất bằng hoành độ cộng tung độ của E.","t":"num","a":"40"},{"q":"Một công viên có dạng hình thang $ABCD$ vuông tại $A$ và $D$, $AB=50\\ \\text{m}$, $AD=30\\ \\text{m}$, $DC=35\\ \\text{m}$. Bên trong có một hồ nước giới hạn bởi cạnh $BC$ và cung parabol $BIC$ có đỉnh $I$, trục đối xứng song song với $AB$. Khoảng cách từ $I$ đến $AB$ và $AD$ lần lượt là $20\\ \\text{m}$ và $30\\ \\text{m}$. Cần lắp một tuyến cáp đi từ một điểm $M$ trên cạnh $AD$ đến một điểm $E$ trên mép cung parabol, rồi từ $E$ đến một điểm $N$ trên cạnh $AB$. Tổng chiều dài tuyến cáp ngắn nhất là bao nhiêu mét?","pt":null,"st":[{"s":"Chọn hệ trục $Oxy$ (đơn vị mét) với $A\\equiv O$, tia $AD$ là $Ox$, tia $AB$ là $Oy$: $B(0;50)$, $I(20;30)$.","d":""},{"s":"Parabol đỉnh $I$ qua $B$: $y=\\dfrac{\\left( x - 20\\right)^{2}}{20} + 30$, với $E(x;y)$, $0\\le x\\le 30$.","d":""},{"s":"Với $E$ cố định, $ME+EN$ nhỏ nhất khi $M$, $N$ là hình chiếu của $E$ lên $AD$, $AB$: $ME+EN=y+x=\\dfrac{x^{2}}{20} - x + 50$.","d":""},{"s":"Hàm bậc hai này nhỏ nhất tại $x=10$, giá trị nhỏ nhất $45$.","d":""}],"kl":"Tổng chiều dài ngắn nhất là $45\\ \\text{m}$.","gy":"Gắn hệ trục, ME+EN nhỏ nhất bằng hoành độ cộng tung độ của E.","t":"num","a":"45"},{"q":"Một công viên có dạng hình thang $ABCD$ vuông tại $A$ và $D$, $AB=40\\ \\text{m}$, $AD=30\\ \\text{m}$, $DC=25\\ \\text{m}$. Bên trong có một hồ nước giới hạn bởi cạnh $BC$ và cung parabol $BIC$ có đỉnh $I$, trục đối xứng song song với $AB$. Khoảng cách từ $I$ đến $AB$ và $AD$ lần lượt là $20\\ \\text{m}$ và $20\\ \\text{m}$. Cần lắp một tuyến cáp đi từ một điểm $M$ trên cạnh $AD$ đến một điểm $E$ trên mép cung parabol, rồi từ $E$ đến một điểm $N$ trên cạnh $AB$. Tổng chiều dài tuyến cáp ngắn nhất là bao nhiêu mét?","pt":null,"st":[{"s":"Chọn hệ trục $Oxy$ (đơn vị mét) với $A\\equiv O$, tia $AD$ là $Ox$, tia $AB$ là $Oy$: $B(0;40)$, $I(20;20)$.","d":""},{"s":"Parabol đỉnh $I$ qua $B$: $y=\\dfrac{\\left( x - 20\\right)^{2}}{20} + 20$, với $E(x;y)$, $0\\le x\\le 30$.","d":""},{"s":"Với $E$ cố định, $ME+EN$ nhỏ nhất khi $M$, $N$ là hình chiếu của $E$ lên $AD$, $AB$: $ME+EN=y+x=\\dfrac{x^{2}}{20} - x + 40$.","d":""},{"s":"Hàm bậc hai này nhỏ nhất tại $x=10$, giá trị nhỏ nhất $35$.","d":""}],"kl":"Tổng chiều dài ngắn nhất là $35\\ \\text{m}$.","gy":"Gắn hệ trục, ME+EN nhỏ nhất bằng hoành độ cộng tung độ của E.","t":"num","a":"35"}]},{"id":"L10-002198","c":0,"lv":2,"tag":"10|Chương I. Mệnh đề và tập hợp|Bài 2. Tập hợp và các phép toán trên tập hợp|10.2.7 Số phần tử, biểu đồ Ven, bài toán thực tế|NB|cảnh giới 3|Luyện thi HSG Toán 10","V":[{"q":"Mỗi học sinh lớp 10B đều chơi bóng đá hoặc bóng chuyền. Có $25$ bạn chơi bóng đá, $20$ bạn chơi bóng chuyền và $10$ bạn chơi cả hai môn. Lớp 10B có bao nhiêu học sinh?","pt":null,"st":[{"s":"Gọi $A$, $B$ là tập học sinh chơi bóng đá, bóng chuyền: $|A\\cup B|=|A|+|B|-|A\\cap B|$.","d":""},{"s":"$=25+20-10=35$.","d":""}],"kl":"Chọn $35$.","gy":"Dùng công thức số phần tử của hợp hai tập.","t":"mc","a":"$35$","d":["$45$","$34$","$36$"]},{"q":"Mỗi học sinh lớp 10B đều chơi bóng đá hoặc bóng chuyền. Có $30$ bạn chơi bóng đá, $18$ bạn chơi bóng chuyền và $8$ bạn chơi cả hai môn. Lớp 10B có bao nhiêu học sinh?","pt":null,"st":[{"s":"Gọi $A$, $B$ là tập học sinh chơi bóng đá, bóng chuyền: $|A\\cup B|=|A|+|B|-|A\\cap B|$.","d":""},{"s":"$=30+18-8=40$.","d":""}],"kl":"Chọn $40$.","gy":"Dùng công thức số phần tử của hợp hai tập.","t":"mc","a":"$40$","d":["$48$","$39$","$41$"]},{"q":"Mỗi học sinh lớp 10B đều chơi bóng đá hoặc bóng chuyền. Có $22$ bạn chơi bóng đá, $17$ bạn chơi bóng chuyền và $5$ bạn chơi cả hai môn. Lớp 10B có bao nhiêu học sinh?","pt":null,"st":[{"s":"Gọi $A$, $B$ là tập học sinh chơi bóng đá, bóng chuyền: $|A\\cup B|=|A|+|B|-|A\\cap B|$.","d":""},{"s":"$=22+17-5=34$.","d":""}],"kl":"Chọn $34$.","gy":"Dùng công thức số phần tử của hợp hai tập.","t":"mc","a":"$34$","d":["$39$","$33$","$35$"]}]},{"id":"L10-002199","c":5,"lv":2,"tag":"10|Chương VI. Hàm số, đồ thị và ứng dụng|Bài 16. Hàm số bậc hai|10.16.6 Bài toán thực tế (ném vật, cổng parabol, doanh thu)|NB|cảnh giới 3|Luyện thi HSG Toán 10","V":[{"q":"Một hòn đá được ném lên theo phương thẳng đứng; độ cao (mét) của nó tại thời điểm $t$ (giây) là $y=-6t^{2}+12t+18$. Hòn đá đạt độ cao lớn nhất tại thời điểm","pt":null,"st":[{"s":"Hàm bậc hai có hệ số $a=-6<0$ nên đạt lớn nhất tại đỉnh $t=-\\dfrac{b}{2a}=1$.","d":""}],"kl":"Chọn $t=1$.","gy":"Hoành độ đỉnh parabol.","t":"mc","a":"$t=1$","d":["$t=2$","$t=3$","$t=4$"]},{"q":"Một hòn đá được ném lên theo phương thẳng đứng; độ cao (mét) của nó tại thời điểm $t$ (giây) là $y=-5t^{2}+20t+2$. Hòn đá đạt độ cao lớn nhất tại thời điểm","pt":null,"st":[{"s":"Hàm bậc hai có hệ số $a=-5<0$ nên đạt lớn nhất tại đỉnh $t=-\\dfrac{b}{2a}=2$.","d":""}],"kl":"Chọn $t=2$.","gy":"Hoành độ đỉnh parabol.","t":"mc","a":"$t=2$","d":["$t=3$","$t=4$","$t=5$"]},{"q":"Một hòn đá được ném lên theo phương thẳng đứng; độ cao (mét) của nó tại thời điểm $t$ (giây) là $y=-4t^{2}+24t+1$. Hòn đá đạt độ cao lớn nhất tại thời điểm","pt":null,"st":[{"s":"Hàm bậc hai có hệ số $a=-4<0$ nên đạt lớn nhất tại đỉnh $t=-\\dfrac{b}{2a}=3$.","d":""}],"kl":"Chọn $t=3$.","gy":"Hoành độ đỉnh parabol.","t":"mc","a":"$t=3$","d":["$t=4$","$t=5$","$t=6$"]}]},{"id":"L10-002200","c":3,"lv":4,"tag":"10|Chương IV. Vectơ|Bài 9. Tích của một vectơ với một số|10.9.7 Tập hợp điểm, cực trị độ dài vectơ|TH|cảnh giới 5|Luyện thi HSG Toán 10","V":[{"q":"Cho hai điểm $A$, $B$ cố định. Tập hợp các điểm $M$ thoả mãn $\\left| \\overrightarrow{MA}+\\overrightarrow{MB} \\right| =2$ là","pt":null,"st":[{"s":"Gọi $I$ là trung điểm $AB$: $\\overrightarrow{MA}+\\overrightarrow{MB}=2\\overrightarrow{MI}$.","d":""},{"s":"$2MI=2\\Leftrightarrow MI=1$.","d":""}],"kl":"Tập hợp là đường tròn tâm $I$, bán kính $1$. Chọn một đường tròn.","gy":"Dùng quy tắc trung điểm.","t":"mc","a":"một đường tròn","d":["một đường thẳng","một parabol","một elip"]},{"q":"Cho hai điểm $A$, $B$ cố định. Tập hợp các điểm $M$ thoả mãn $\\left| \\overrightarrow{MA}+\\overrightarrow{MB} \\right| =4$ là","pt":null,"st":[{"s":"Gọi $I$ là trung điểm $AB$: $\\overrightarrow{MA}+\\overrightarrow{MB}=2\\overrightarrow{MI}$.","d":""},{"s":"$2MI=4\\Leftrightarrow MI=2$.","d":""}],"kl":"Tập hợp là đường tròn tâm $I$, bán kính $2$. Chọn một đường tròn.","gy":"Dùng quy tắc trung điểm.","t":"mc","a":"một đường tròn","d":["một đường thẳng","một parabol","một elip"]},{"q":"Cho hai điểm $A$, $B$ cố định. Tập hợp các điểm $M$ thoả mãn $\\left| \\overrightarrow{MA}+\\overrightarrow{MB} \\right| =6$ là","pt":null,"st":[{"s":"Gọi $I$ là trung điểm $AB$: $\\overrightarrow{MA}+\\overrightarrow{MB}=2\\overrightarrow{MI}$.","d":""},{"s":"$2MI=6\\Leftrightarrow MI=3$.","d":""}],"kl":"Tập hợp là đường tròn tâm $I$, bán kính $3$. Chọn một đường tròn.","gy":"Dùng quy tắc trung điểm.","t":"mc","a":"một đường tròn","d":["một đường thẳng","một parabol","một elip"]}]},{"id":"L10-002201","c":6,"lv":4,"tag":"10|Chương VII. Phương pháp tọa độ trong mặt phẳng|Bài 21. Đường tròn trong mặt phẳng tọa độ|10.21.2 Lập phương trình đường tròn|TH|cảnh giới 5|Luyện thi HSG Toán 10","V":[{"q":"Cho đường tròn $(C)\\colon x^2+y^2-2x-4y-4=0$ có tâm $I$ và điểm $M(5;5)$ nằm ngoài $(C)$. Kẻ hai tiếp tuyến $MA$, $MB$ tới $(C)$ ($A$, $B$ là tiếp điểm). Phương trình đường tròn đi qua ba điểm $M$, $A$, $B$ là","pt":null,"st":[{"s":"$(C)$ có tâm $I(1;2)$, bán kính $3$. Vì $\\widehat{MAI}=\\widehat{MBI}=90^{\\circ}$ nên $A$, $B$ nằm trên đường tròn đường kính $MI$.","d":""},{"s":"Đường tròn đường kính $MI$: $(x-1)(x-5)+(y-2)(y-5)=0\\Leftrightarrow x^2+y^2-6x-7y+15=0$.","d":""}],"kl":"Chọn $x^2+y^2-6x-7y+15=0$.","gy":"Hai góc vuông nhìn đoạn MI.","t":"mc","a":"$x^2+y^2-6x-7y+15=0$","d":["$x^2+y^2+6x+7y+15=0$","$x^2+y^2-6x-7y-15=0$","$x^2+y^2-7x-7y+15=0$"]},{"q":"Cho đường tròn $(C)\\colon x^2+y^2-2x-4y-4=0$ có tâm $I$ và điểm $M(7;6)$ nằm ngoài $(C)$. Kẻ hai tiếp tuyến $MA$, $MB$ tới $(C)$ ($A$, $B$ là tiếp điểm). Phương trình đường tròn đi qua ba điểm $M$, $A$, $B$ là","pt":null,"st":[{"s":"$(C)$ có tâm $I(1;2)$, bán kính $3$. Vì $\\widehat{MAI}=\\widehat{MBI}=90^{\\circ}$ nên $A$, $B$ nằm trên đường tròn đường kính $MI$.","d":""},{"s":"Đường tròn đường kính $MI$: $(x-1)(x-7)+(y-2)(y-6)=0\\Leftrightarrow x^2+y^2-8x-8y+19=0$.","d":""}],"kl":"Chọn $x^2+y^2-8x-8y+19=0$.","gy":"Hai góc vuông nhìn đoạn MI.","t":"mc","a":"$x^2+y^2-8x-8y+19=0$","d":["$x^2+y^2+8x+8y+19=0$","$x^2+y^2-8x-8y-19=0$","$x^2+y^2-4x-4y+19=0$"]},{"q":"Cho đường tròn $(C)\\colon x^2+y^2-2x-4y-4=0$ có tâm $I$ và điểm $M(-3;5)$ nằm ngoài $(C)$. Kẻ hai tiếp tuyến $MA$, $MB$ tới $(C)$ ($A$, $B$ là tiếp điểm). Phương trình đường tròn đi qua ba điểm $M$, $A$, $B$ là","pt":null,"st":[{"s":"$(C)$ có tâm $I(1;2)$, bán kính $3$. Vì $\\widehat{MAI}=\\widehat{MBI}=90^{\\circ}$ nên $A$, $B$ nằm trên đường tròn đường kính $MI$.","d":""},{"s":"Đường tròn đường kính $MI$: $(x-1)(x+3)+(y-2)(y-5)=0\\Leftrightarrow x^2+y^2+2x-7y+7=0$.","d":""}],"kl":"Chọn $x^2+y^2+2x-7y+7=0$.","gy":"Hai góc vuông nhìn đoạn MI.","t":"mc","a":"$x^2+y^2+2x-7y+7=0$","d":["$x^2+y^2-2x+7y+7=0$","$x^2+y^2+2x-7y-7=0$","$x^2+y^2+x-7y+7=0$"]}]},{"id":"L10-002202","c":6,"lv":7,"tag":"10|Chương VII. Phương pháp tọa độ trong mặt phẳng|Bài 22. Ba đường conic|10.22.1 Elip|VD|cảnh giới 8|Luyện thi HSG Toán 10","V":[{"q":"Cho elip $(E)\\colon \\dfrac{x^2}{25}+\\dfrac{y^2}{9}=1$ có hai tiêu điểm $F_1$, $F_2$. Điểm $M$ di động trên $(E)$. Diện tích tam giác $MF_1F_2$ lớn nhất bằng","pt":null,"st":[{"s":"$a^2=25$, $b^2=9$, $c=\\sqrt{a^2-b^2}=4$, $F_1F_2=2c$.","d":""},{"s":"$S=\\dfrac12\\cdot 2c\\cdot |y_M|=c|y_M|\\le c\\cdot b=12$, dấu bằng khi $M$ là đỉnh trên trục nhỏ.","d":""}],"kl":"Chọn $12$.","gy":"Diện tích lớn nhất khi M ở đỉnh trục nhỏ.","t":"mc","a":"$12$","d":["$24$","$15$","$20$"]},{"q":"Cho elip $(E)\\colon \\dfrac{x^2}{16}+\\dfrac{y^2}{7}=1$ có hai tiêu điểm $F_1$, $F_2$. Điểm $M$ di động trên $(E)$. Diện tích tam giác $MF_1F_2$ lớn nhất bằng","pt":null,"st":[{"s":"$a^2=16$, $b^2=7$, $c=\\sqrt{a^2-b^2}=3$, $F_1F_2=2c$.","d":""},{"s":"$S=\\dfrac12\\cdot 2c\\cdot |y_M|=c|y_M|\\le c\\cdot b=3 \\sqrt{7}$, dấu bằng khi $M$ là đỉnh trên trục nhỏ.","d":""}],"kl":"Chọn $3 \\sqrt{7}$.","gy":"Diện tích lớn nhất khi M ở đỉnh trục nhỏ.","t":"mc","a":"$3 \\sqrt{7}$","d":["$6 \\sqrt{7}$","$4 \\sqrt{7}$","$12$"]},{"q":"Cho elip $(E)\\colon \\dfrac{x^2}{169}+\\dfrac{y^2}{25}=1$ có hai tiêu điểm $F_1$, $F_2$. Điểm $M$ di động trên $(E)$. Diện tích tam giác $MF_1F_2$ lớn nhất bằng","pt":null,"st":[{"s":"$a^2=169$, $b^2=25$, $c=\\sqrt{a^2-b^2}=12$, $F_1F_2=2c$.","d":""},{"s":"$S=\\dfrac12\\cdot 2c\\cdot |y_M|=c|y_M|\\le c\\cdot b=60$, dấu bằng khi $M$ là đỉnh trên trục nhỏ.","d":""}],"kl":"Chọn $60$.","gy":"Diện tích lớn nhất khi M ở đỉnh trục nhỏ.","t":"mc","a":"$60$","d":["$120$","$65$","$156$"]}]},{"id":"L10-002203","c":6,"lv":8,"tag":"10|Chương VII. Phương pháp tọa độ trong mặt phẳng|Bài 21. Đường tròn trong mặt phẳng tọa độ|10.21.4 Tiếp tuyến của đường tròn|VD|cảnh giới 9|Luyện thi HSG Toán 10","V":[{"q":"Trong mặt phẳng $Oxy$, cho đường tròn $(C)\\colon 2x^{2}+2y^{2}-8x+4y-40=0$ và đường thẳng $\\Delta\\colon x+y-26=0$.","pt":"Đưa $(C)$ về dạng chuẩn để có tâm, bán kính; dây cung dùng khoảng cách từ tâm; đường thẳng $AB$ là đường đối cực của $N$.","st":[{"s":"a) $(C)\\colon x^2+y^2-4x+2y-20=0$, tâm $I(2;-1)$, $R=5$; $IO=\\sqrt{5}<5$ nên mệnh đề đúng.","d":""},{"s":"b) $d(I,d)=2$, dây cung dài $2\\sqrt{25-4}=9.16515138991168$ nên mệnh đề sai.","d":""},{"s":"c) $\\overrightarrow{IM}=(3;4)$ là vectơ pháp tuyến của tiếp tuyến tại $M$: $3(x-5)+4(y-3)=0\\Leftrightarrow 3x+4y-27=0$. Đúng.","d":""},{"s":"d) $N(n;26-n)$. Đường thẳng $AB$: $(n-2)(x-2)+(26-n-(-1))(y-(-1))=25$, luôn qua $K(3;0)$ nên $a+2b=3$. Đúng.","d":""}],"kl":"a) Đ, b) S, c) Đ, d) Đ.","gy":"Viết phương trình AB theo n rồi tìm điểm cố định.","t":"tf","y":["Đường tròn $(C)$ có tâm $I(2;-1)$, bán kính $R=5$ và gốc toạ độ $O$ nằm bên trong $(C)$.","Đường thẳng $d\\colon 3x+4y+8=0$ cắt $(C)$ theo một dây cung có độ dài bằng $8$.","Tiếp tuyến của $(C)$ tại điểm $M(5;3)$ có phương trình $3x+4y-27=0$.","Từ điểm $N$ thay đổi trên $\\Delta$ kẻ hai tiếp tuyến $NA$, $NB$ tới $(C)$ ($A$, $B$ là tiếp điểm). Đường thẳng $AB$ luôn đi qua điểm cố định $K(a;b)$ thoả mãn $a+2b=3$."],"dap":"ĐSĐĐ"},{"q":"Trong mặt phẳng $Oxy$, cho đường tròn $(C)\\colon 2x^{2}+2y^{2}-4x-8y-40=0$ và đường thẳng $\\Delta\\colon x+y-18=0$.","pt":"Đưa $(C)$ về dạng chuẩn để có tâm, bán kính; dây cung dùng khoảng cách từ tâm; đường thẳng $AB$ là đường đối cực của $N$.","st":[{"s":"a) $(C)\\colon x^2+y^2-2x-4y-20=0$, tâm $I(1;2)$, $R=5$; $IO=\\sqrt{5}<5$ nên mệnh đề đúng.","d":""},{"s":"b) $d(I,d)=3,8$, dây cung dài $2\\sqrt{25-14,44}=6.49923072370877$ nên mệnh đề sai.","d":""},{"s":"c) $\\overrightarrow{IM}=(3;4)$ là vectơ pháp tuyến của tiếp tuyến tại $M$: $3(x-4)+4(y-6)=0\\Leftrightarrow 3x+4y-36=0$. Đúng.","d":""},{"s":"d) $N(n;18-n)$. Đường thẳng $AB$: $(n-1)(x-1)+(18-n-(2))(y-(2))=25$, luôn qua $K(\\dfrac{8}{3};\\dfrac{11}{3})$ nên $a+2b=10$. Đúng.","d":""}],"kl":"a) Đ, b) S, c) Đ, d) Đ.","gy":"Viết phương trình AB theo n rồi tìm điểm cố định.","t":"tf","y":["Đường tròn $(C)$ có tâm $I(1;2)$, bán kính $R=5$ và gốc toạ độ $O$ nằm bên trong $(C)$.","Đường thẳng $d\\colon 3x+4y+8=0$ cắt $(C)$ theo một dây cung có độ dài bằng $8$.","Tiếp tuyến của $(C)$ tại điểm $M(4;6)$ có phương trình $3x+4y-36=0$.","Từ điểm $N$ thay đổi trên $\\Delta$ kẻ hai tiếp tuyến $NA$, $NB$ tới $(C)$ ($A$, $B$ là tiếp điểm). Đường thẳng $AB$ luôn đi qua điểm cố định $K(a;b)$ thoả mãn $a+2b=10$."],"dap":"ĐSĐĐ"},{"q":"Trong mặt phẳng $Oxy$, cho đường tròn $(C)\\colon 2x^{2}+2y^{2}+4x-4y-46=0$ và đường thẳng $\\Delta\\colon x+y-15=0$.","pt":"Đưa $(C)$ về dạng chuẩn để có tâm, bán kính; dây cung dùng khoảng cách từ tâm; đường thẳng $AB$ là đường đối cực của $N$.","st":[{"s":"a) $(C)\\colon x^2+y^2+2x-2y-23=0$, tâm $I(-1;1)$, $R=5$; $IO=\\sqrt{2}<5$ nên mệnh đề đúng.","d":""},{"s":"b) $d(I,d)=1,8$, dây cung dài $2\\sqrt{25-3,24}=9.32952303175248$ nên mệnh đề sai.","d":""},{"s":"c) $\\overrightarrow{IM}=(3;4)$ là vectơ pháp tuyến của tiếp tuyến tại $M$: $3(x-2)+4(y-5)=0\\Leftrightarrow 3x+4y-26=0$. Đúng.","d":""},{"s":"d) $N(n;15-n)$. Đường thẳng $AB$: $(n--1)(x--1)+(15-n-(1))(y-(1))=25$, luôn qua $K(\\dfrac{2}{3};\\dfrac{8}{3})$ nên $a+2b=6$. Đúng.","d":""}],"kl":"a) Đ, b) S, c) Đ, d) Đ.","gy":"Viết phương trình AB theo n rồi tìm điểm cố định.","t":"tf","y":["Đường tròn $(C)$ có tâm $I(-1;1)$, bán kính $R=5$ và gốc toạ độ $O$ nằm bên trong $(C)$.","Đường thẳng $d\\colon 3x+4y+8=0$ cắt $(C)$ theo một dây cung có độ dài bằng $8$.","Tiếp tuyến của $(C)$ tại điểm $M(2;5)$ có phương trình $3x+4y-26=0$.","Từ điểm $N$ thay đổi trên $\\Delta$ kẻ hai tiếp tuyến $NA$, $NB$ tới $(C)$ ($A$, $B$ là tiếp điểm). Đường thẳng $AB$ luôn đi qua điểm cố định $K(a;b)$ thoả mãn $a+2b=6$."],"dap":"ĐSĐĐ"}]},{"id":"L10-002204","c":5,"lv":7,"tag":"10|Chương VI. Hàm số, đồ thị và ứng dụng|Bài 16. Hàm số bậc hai|10.16.7 Tương giao của parabol và đường thẳng|VD|cảnh giới 8|Luyện thi HSG Toán 10","V":[{"q":"Cho parabol $(P)\\colon y=x^{2}-mx$ và đường thẳng $(d)\\colon y=(m+2)x+1$ ($m$ là tham số). Khi $(P)$ và $(d)$ cắt nhau tại hai điểm phân biệt $M$, $N$, trung điểm $I$ của $MN$ luôn nằm trên một parabol cố định. Tung độ đỉnh của parabol đó bằng bao nhiêu?","pt":null,"st":[{"s":"Phương trình hoành độ: $x^2-(2m+2)x-1=0$ luôn có hai nghiệm phân biệt; $x_I=\\dfrac{x_M+x_N}{2}=m + 1$.","d":""},{"s":"$y_I=(m+2)x_I+1$. Khử $m$: $y_I=X^{2} + X + 1$ với $X=x_I$.","d":""},{"s":"Tung độ đỉnh parabol này là $0,75$.","d":""}],"kl":"$0,75$.","gy":"Biểu diễn x_I theo m rồi khử m.","t":"num","a":"0,75"},{"q":"Cho parabol $(P)\\colon y=x^{2}-mx$ và đường thẳng $(d)\\colon y=(m+4)x+2$ ($m$ là tham số). Khi $(P)$ và $(d)$ cắt nhau tại hai điểm phân biệt $M$, $N$, trung điểm $I$ của $MN$ luôn nằm trên một parabol cố định. Tung độ đỉnh của parabol đó bằng bao nhiêu?","pt":null,"st":[{"s":"Phương trình hoành độ: $x^2-(2m+4)x-2=0$ luôn có hai nghiệm phân biệt; $x_I=\\dfrac{x_M+x_N}{2}=m + 2$.","d":""},{"s":"$y_I=(m+4)x_I+2$. Khử $m$: $y_I=X^{2} + 2 X + 2$ với $X=x_I$.","d":""},{"s":"Tung độ đỉnh parabol này là $1$.","d":""}],"kl":"$1$.","gy":"Biểu diễn x_I theo m rồi khử m.","t":"num","a":"1"},{"q":"Cho parabol $(P)\\colon y=x^{2}-mx$ và đường thẳng $(d)\\colon y=(m+0)x+3$ ($m$ là tham số). Khi $(P)$ và $(d)$ cắt nhau tại hai điểm phân biệt $M$, $N$, trung điểm $I$ của $MN$ luôn nằm trên một parabol cố định. Tung độ đỉnh của parabol đó bằng bao nhiêu?","pt":null,"st":[{"s":"Phương trình hoành độ: $x^2-(2m+0)x-3=0$ luôn có hai nghiệm phân biệt; $x_I=\\dfrac{x_M+x_N}{2}=m$.","d":""},{"s":"$y_I=(m+0)x_I+3$. Khử $m$: $y_I=X^{2} + 3$ với $X=x_I$.","d":""},{"s":"Tung độ đỉnh parabol này là $3$.","d":""}],"kl":"$3$.","gy":"Biểu diễn x_I theo m rồi khử m.","t":"num","a":"3"}]},{"id":"L10-002205","c":6,"lv":9,"tag":"10|Chương VII. Phương pháp tọa độ trong mặt phẳng|Bài 19. Phương trình đường thẳng|10.19.4 Đường thẳng qua hai điểm, theo đoạn chắn|VDC|cảnh giới 10|Luyện thi HSG Toán 10","V":[{"q":"Trong mặt phẳng $Oxy$, cho hình thang cân $ABCD$ với $AB\\parallel CD$ và $AB<CD$. Biết $A(0;2)$, $D(-2;-2)$, giao điểm $I$ của hai đường chéo $AC$, $BD$ nằm trên đường thẳng $d\\colon x+y-4=0$ và $\\widehat{AID}=45^{\\circ}$. Biết hoành độ của $B$ nhỏ hơn $8$. Tính tổng hoành độ của $B$ và $C$ (làm tròn đến hàng đơn vị).","pt":null,"st":[{"s":"$I(t;4-t)$. $\\widehat{AID}=45^{\\circ}$ cho $\\cos 45^{\\circ}=\\dfrac{\\overrightarrow{IA}\\cdot\\overrightarrow{ID}}{IA\\cdot ID}$, giải được $t=2$ hoặc $t=4$.","d":""},{"s":"Hình thang cân nên $IA=IB$, $IC=ID$ ($B$ thuộc tia đối của $ID$, $C$ thuộc tia đối của $IA$), kèm $AB<CD$.","d":""},{"s":"$t=2$: $I(2;2)$, $B(2+\\sqrt2;2+\\sqrt2)$, $C(2+4\\sqrt2;2)$ (thoả $x_B<8$); $t=4$ cho $x_B>8$ (loại).","d":""},{"s":"$x_B+x_C=4+5\\sqrt2\\approx 11,07$.","d":""}],"kl":"$11$.","gy":"Đặt I theo tham số trên d, dùng góc giữa hai vectơ.","t":"num","a":"11"}]},{"id":"L10-002209","c":8,"lv":9,"tag":"10|Chương IX. Tính xác suất theo định nghĩa cổ điển|Bài 26. Biến cố và định nghĩa cổ điển của xác suất|10.26.3 Xác suất theo định nghĩa cổ điển|VDC|cảnh giới 10|Luyện thi HSG Toán 10","V":[{"q":"Trò chơi gỡ mìn: bảng $9\\times9$ ô vuông có $27$ quả mìn ẩn dưới $27$ ô. Mở ô có mìn thì thua; mở ô không có mìn thì ô đó hiện số $n$ ($1\\le n\\le 8$) là số ô chứa mìn trong $8$ ô kề nó (chung cạnh hoặc chung đỉnh). An mở hai ô ngay phía trên và ngay phía dưới ô trung tâm, hai ô này hiện lần lượt $4$ và $2$. Nếu An mở tiếp ô trung tâm thì xác suất An thua ngay là bao nhiêu? (Mọi cách xếp mìn phù hợp với thông tin là đồng khả năng.)\n✍ Điền kết quả dạng phân số tối giản a/b (ví dụ 3/4).","pt":null,"st":[{"s":"Ô trên $U$ và ô dưới $D$ có chung $3$ ô kề (hàng giữa, gồm ô trung tâm $O$); $U$ còn $5$ ô kề riêng, $D$ còn $5$ ô kề riêng; còn lại $81-2-3-5-5=66$ ô.","d":""},{"s":"Gọi $s$ là số mìn trong $3$ ô chung: số cách xếp là $C_3^s\\cdot C_5^{4-s}\\cdot C_5^{2-s}\\cdot C_{66}^{27-4-2+s}$ với $s\\in\\{0;1;2\\}$.","d":""},{"s":"Trong mỗi trường hợp, ô trung tâm có mìn với tỉ lệ $\\dfrac s3$. Xác suất thua $=\\dfrac{\\sum s\\cdot W_s}{3\\sum W_s}=\\dfrac{1827}{4799}\\approx 0,3807$.","d":""}],"kl":"Xác suất An thua là $\\dfrac{1827}{4799}\\approx 0,3807$.","gy":"Chia trường hợp theo số mìn ở 3 ô chung.","t":"num","a":"1827/4799"},{"q":"Trò chơi gỡ mìn: bảng $9\\times9$ ô vuông có $27$ quả mìn ẩn dưới $27$ ô. Mở ô có mìn thì thua; mở ô không có mìn thì ô đó hiện số $n$ ($1\\le n\\le 8$) là số ô chứa mìn trong $8$ ô kề nó (chung cạnh hoặc chung đỉnh). An mở hai ô ngay phía trên và ngay phía dưới ô trung tâm, hai ô này hiện lần lượt $3$ và $1$. Nếu An mở tiếp ô trung tâm thì xác suất An thua ngay là bao nhiêu? (Mọi cách xếp mìn phù hợp với thông tin là đồng khả năng.)\n✍ Điền kết quả dạng phân số tối giản a/b (ví dụ 3/4).","pt":null,"st":[{"s":"Ô trên $U$ và ô dưới $D$ có chung $3$ ô kề (hàng giữa, gồm ô trung tâm $O$); $U$ còn $5$ ô kề riêng, $D$ còn $5$ ô kề riêng; còn lại $81-2-3-5-5=66$ ô.","d":""},{"s":"Gọi $s$ là số mìn trong $3$ ô chung: số cách xếp là $C_3^s\\cdot C_5^{3-s}\\cdot C_5^{1-s}\\cdot C_{66}^{27-3-1+s}$ với $s\\in\\{0;1\\}$.","d":""},{"s":"Trong mỗi trường hợp, ô trung tâm có mìn với tỉ lệ $\\dfrac s3$. Xác suất thua $=\\dfrac{\\sum s\\cdot W_s}{3\\sum W_s}=\\dfrac{43}{249}\\approx 0,1727$.","d":""}],"kl":"Xác suất An thua là $\\dfrac{43}{249}\\approx 0,1727$.","gy":"Chia trường hợp theo số mìn ở 3 ô chung.","t":"num","a":"43/249"},{"q":"Trò chơi gỡ mìn: bảng $9\\times9$ ô vuông có $30$ quả mìn ẩn dưới $30$ ô. Mở ô có mìn thì thua; mở ô không có mìn thì ô đó hiện số $n$ ($1\\le n\\le 8$) là số ô chứa mìn trong $8$ ô kề nó (chung cạnh hoặc chung đỉnh). An mở hai ô ngay phía trên và ngay phía dưới ô trung tâm, hai ô này hiện lần lượt $5$ và $3$. Nếu An mở tiếp ô trung tâm thì xác suất An thua ngay là bao nhiêu? (Mọi cách xếp mìn phù hợp với thông tin là đồng khả năng.)\n✍ Điền kết quả dạng phân số tối giản a/b (ví dụ 3/4).","pt":null,"st":[{"s":"Ô trên $U$ và ô dưới $D$ có chung $3$ ô kề (hàng giữa, gồm ô trung tâm $O$); $U$ còn $5$ ô kề riêng, $D$ còn $5$ ô kề riêng; còn lại $81-2-3-5-5=66$ ô.","d":""},{"s":"Gọi $s$ là số mìn trong $3$ ô chung: số cách xếp là $C_3^s\\cdot C_5^{5-s}\\cdot C_5^{3-s}\\cdot C_{66}^{30-5-3+s}$ với $s\\in\\{0;1;2;3\\}$.","d":""},{"s":"Trong mỗi trường hợp, ô trung tâm có mìn với tỉ lệ $\\dfrac s3$. Xác suất thua $=\\dfrac{\\sum s\\cdot W_s}{3\\sum W_s}=\\dfrac{171116}{299691}\\approx 0,571$.","d":""}],"kl":"Xác suất An thua là $\\dfrac{171116}{299691}\\approx 0,571$.","gy":"Chia trường hợp theo số mìn ở 3 ô chung.","t":"num","a":"171116/299691"}]},{"id":"L10-002212","c":6,"lv":7,"tag":"10|Chương VII. Phương pháp tọa độ trong mặt phẳng|Bài 19. Phương trình đường thẳng|10.19.7 Bài toán thực tế|VD|cảnh giới 8|Luyện thi HSG Toán 10","V":[{"q":"Trong mặt phẳng $Oxy$, cho đường thẳng $d\\colon 2x-y-2=0$ và hai điểm $A(3;4)$, $B(-1;2)$. Điểm $M$ thuộc $d$ sao cho $MA^2-2MB^2$ lớn nhất. Tìm giá trị lớn nhất đó.\n✍ Điền kết quả dạng phân số tối giản a/b (ví dụ 3/4).","pt":null,"st":[{"s":"Lấy $I$ thoả $\\overrightarrow{IA}-2\\overrightarrow{IB}=\\vec0\\Rightarrow I=2B-A=(-5;0)$.","d":""},{"s":"$MA^2-2MB^2=-MI^2+IA^2-2IB^2=-MI^2+80-40$ (khai triển bình phương vô hướng).","d":""},{"s":"Lớn nhất khi $MI$ nhỏ nhất $=d(I,d)$, $d(I,d)^2=\\dfrac{144}{5}$; giá trị lớn nhất $=40-\\dfrac{144}{5}=\\dfrac{56}{5}$.","d":""}],"kl":"$\\dfrac{56}{5}$.","gy":"Dùng điểm I thoả mãn đẳng thức vectơ có trọng số.","t":"num","a":"56/5"},{"q":"Trong mặt phẳng $Oxy$, cho đường thẳng $d\\colon x+y-5=0$ và hai điểm $A(1;2)$, $B(2;-1)$. Điểm $M$ thuộc $d$ sao cho $MA^2-2MB^2$ lớn nhất. Tìm giá trị lớn nhất đó.","pt":null,"st":[{"s":"Lấy $I$ thoả $\\overrightarrow{IA}-2\\overrightarrow{IB}=\\vec0\\Rightarrow I=2B-A=(3;-4)$.","d":""},{"s":"$MA^2-2MB^2=-MI^2+IA^2-2IB^2=-MI^2+40-20$ (khai triển bình phương vô hướng).","d":""},{"s":"Lớn nhất khi $MI$ nhỏ nhất $=d(I,d)$, $d(I,d)^2=18$; giá trị lớn nhất $=20-18=2$.","d":""}],"kl":"$2$.","gy":"Dùng điểm I thoả mãn đẳng thức vectơ có trọng số.","t":"num","a":"2"},{"q":"Trong mặt phẳng $Oxy$, cho đường thẳng $d\\colon x-2y+3=0$ và hai điểm $A(0;4)$, $B(1;1)$. Điểm $M$ thuộc $d$ sao cho $MA^2-2MB^2$ lớn nhất. Tìm giá trị lớn nhất đó.\n✍ Điền kết quả dạng phân số tối giản a/b (ví dụ 3/4).","pt":null,"st":[{"s":"Lấy $I$ thoả $\\overrightarrow{IA}-2\\overrightarrow{IB}=\\vec0\\Rightarrow I=2B-A=(2;-2)$.","d":""},{"s":"$MA^2-2MB^2=-MI^2+IA^2-2IB^2=-MI^2+40-20$ (khai triển bình phương vô hướng).","d":""},{"s":"Lớn nhất khi $MI$ nhỏ nhất $=d(I,d)$, $d(I,d)^2=\\dfrac{81}{5}$; giá trị lớn nhất $=20-\\dfrac{81}{5}=\\dfrac{19}{5}$.","d":""}],"kl":"$\\dfrac{19}{5}$.","gy":"Dùng điểm I thoả mãn đẳng thức vectơ có trọng số.","t":"num","a":"19/5"}]},{"id":"L10-002213","c":7,"lv":6,"tag":"10|Chương VIII. Đại số tổ hợp|Bài 24. Hoán vị, chỉnh hợp và tổ hợp|10.24.2 Chỉnh hợp|VD|cảnh giới 7|Luyện thi HSG Toán 10","V":[{"q":"Có $3$ ngăn sách đánh số $1$, $2$, $3$ và $8$ quyển sách đôi một khác nhau. Bạn A xếp hết $8$ quyển vào $3$ ngăn (xếp thành hàng trong mỗi ngăn, thứ tự các quyển trong một ngăn được tính) sao cho mỗi ngăn có ít nhất một quyển, số sách ở ngăn 1 nhiều hơn ngăn 2 và ngăn 2 nhiều hơn ngăn 3. Có bao nhiêu cách xếp?","pt":null,"st":[{"s":"Bộ số lượng $(a;b;c)$ với $a>b>c\\ge1$, $a+b+c=8$: $(4;3;1)$; $(5;2;1)$.","d":""},{"s":"Với mỗi bộ: chọn và xếp sách vào ngăn 1, ngăn 2, ngăn 3 có $A_{8}^{a}\\cdot A_{8-a}^{b}\\cdot c!=8!$ cách.","d":""},{"s":"Tổng: $2\\cdot 8!=80640$ cách.","d":""}],"kl":"$80640$ cách.","gy":"Liệt kê các bộ số lượng sách trước.","t":"num","a":"80640"},{"q":"Có $3$ ngăn sách đánh số $1$, $2$, $3$ và $9$ quyển sách đôi một khác nhau. Bạn A xếp hết $9$ quyển vào $3$ ngăn (xếp thành hàng trong mỗi ngăn, thứ tự các quyển trong một ngăn được tính) sao cho mỗi ngăn có ít nhất một quyển, số sách ở ngăn 1 nhiều hơn ngăn 2 và ngăn 2 nhiều hơn ngăn 3. Có bao nhiêu cách xếp?","pt":null,"st":[{"s":"Bộ số lượng $(a;b;c)$ với $a>b>c\\ge1$, $a+b+c=9$: $(4;3;2)$; $(5;3;1)$; $(6;2;1)$.","d":""},{"s":"Với mỗi bộ: chọn và xếp sách vào ngăn 1, ngăn 2, ngăn 3 có $A_{9}^{a}\\cdot A_{9-a}^{b}\\cdot c!=9!$ cách.","d":""},{"s":"Tổng: $3\\cdot 9!=1088640$ cách.","d":""}],"kl":"$1088640$ cách.","gy":"Liệt kê các bộ số lượng sách trước.","t":"num","a":"1088640"},{"q":"Có $3$ ngăn sách đánh số $1$, $2$, $3$ và $7$ quyển sách đôi một khác nhau. Bạn A xếp hết $7$ quyển vào $3$ ngăn (xếp thành hàng trong mỗi ngăn, thứ tự các quyển trong một ngăn được tính) sao cho mỗi ngăn có ít nhất một quyển, số sách ở ngăn 1 nhiều hơn ngăn 2 và ngăn 2 nhiều hơn ngăn 3. Có bao nhiêu cách xếp?","pt":null,"st":[{"s":"Bộ số lượng $(a;b;c)$ với $a>b>c\\ge1$, $a+b+c=7$: $(4;2;1)$.","d":""},{"s":"Với mỗi bộ: chọn và xếp sách vào ngăn 1, ngăn 2, ngăn 3 có $A_{7}^{a}\\cdot A_{7-a}^{b}\\cdot c!=7!$ cách.","d":""},{"s":"Tổng: $1\\cdot 7!=5040$ cách.","d":""}],"kl":"$5040$ cách.","gy":"Liệt kê các bộ số lượng sách trước.","t":"num","a":"5040"}]},{"id":"L10-002214","c":0,"lv":4,"tag":"10|Chương I. Mệnh đề và tập hợp|Bài 2. Tập hợp và các phép toán trên tập hợp|10.2.5 Tìm tham số thoả mãn quan hệ tập hợp|TH|cảnh giới 5|Luyện thi HSG Toán 10","V":[{"q":"Cho $A=\\left( -1;m+2 \\right)$ và $B=\\left[ 3m-4;14 \\right)$ ($m$ là tham số). Gọi $S$ là tập các số nguyên $m$ sao cho $A\\cup B=\\left( -1;14 \\right)$. Tổng các phần tử của $S$ là","pt":null,"st":[{"s":"Cần $3m-4>-1$ (để không lấy thêm điểm $\\le -1$) và $m+2\\ge 3m-4$ (hai khoảng nối liền), $m+2\\le 14$.","d":""},{"s":"$\\Leftrightarrow 1<m\\le 3$; các số nguyên: $2;3$.","d":""}],"kl":"Chọn $5$.","gy":"Hai khoảng phải nối liền và không vượt ra ngoài.","t":"mc","a":"$5$","d":["$6$","$8$","$4$"]},{"q":"Cho $A=\\left( -2;m+1 \\right)$ và $B=\\left[ 2m-3;10 \\right)$ ($m$ là tham số). Gọi $S$ là tập các số nguyên $m$ sao cho $A\\cup B=\\left( -2;10 \\right)$. Tổng các phần tử của $S$ là","pt":null,"st":[{"s":"Cần $2m-3>-2$ (để không lấy thêm điểm $\\le -2$) và $m+1\\ge 2m-3$ (hai khoảng nối liền), $m+1\\le 10$.","d":""},{"s":"$\\Leftrightarrow \\dfrac{1}{2}<m\\le 4$; các số nguyên: $1;2;3;4$.","d":""}],"kl":"Chọn $10$.","gy":"Hai khoảng phải nối liền và không vượt ra ngoài.","t":"mc","a":"$10$","d":["$11$","$13$","$9$"]},{"q":"Cho $A=\\left( 0;m+3 \\right)$ và $B=\\left[ 4m-5;20 \\right)$ ($m$ là tham số). Gọi $S$ là tập các số nguyên $m$ sao cho $A\\cup B=\\left( 0;20 \\right)$. Tổng các phần tử của $S$ là","pt":null,"st":[{"s":"Cần $4m-5>0$ (để không lấy thêm điểm $\\le 0$) và $m+3\\ge 4m-5$ (hai khoảng nối liền), $m+3\\le 20$.","d":""},{"s":"$\\Leftrightarrow \\dfrac{5}{4}<m\\le \\dfrac{8}{3}$; các số nguyên: $2$.","d":""}],"kl":"Chọn $2$.","gy":"Hai khoảng phải nối liền và không vượt ra ngoài.","t":"mc","a":"$2$","d":["$3$","$5$","$1$"]}]},{"id":"L10-002215","c":1,"lv":4,"tag":"10|Chương II. Bất phương trình và hệ bất phương trình bậc nhất hai ẩn|Bài 4. Hệ bất phương trình bậc nhất hai ẩn|10.4.3 Miền nghiệm của hệ: đỉnh, diện tích|TH|cảnh giới 5|Luyện thi HSG Toán 10","V":[{"q":"Cho $x$, $y$ thoả mãn hệ $\\begin{cases} -x+3y\\le 3 \\\\ x\\le 3 \\\\ 2x+3y\\ge 3 \\end{cases}$. Giá trị lớn nhất của $F(x;y)=2x-y$ là","pt":null,"st":[{"s":"Miền nghiệm là tam giác có các đỉnh $(3;2)$, $(3;-1)$, $(0;1)$.","d":""},{"s":"$F$ tại các đỉnh: $4$, $7$, $-1$.","d":""}],"kl":"Chọn $7$.","gy":"GTLN đạt tại một đỉnh của miền nghiệm.","t":"mc","a":"$7$","d":["$4$","$-1$","$8$"]},{"q":"Cho $x$, $y$ thoả mãn hệ $\\begin{cases} -x+3y\\le 3 \\\\ x\\le 3 \\\\ 2x+3y\\ge 3 \\end{cases}$. Giá trị lớn nhất của $F(x;y)=x+y$ là","pt":null,"st":[{"s":"Miền nghiệm là tam giác có các đỉnh $(3;2)$, $(3;-1)$, $(0;1)$.","d":""},{"s":"$F$ tại các đỉnh: $5$, $2$, $1$.","d":""}],"kl":"Chọn $5$.","gy":"GTLN đạt tại một đỉnh của miền nghiệm.","t":"mc","a":"$5$","d":["$2$","$1$","$6$"]},{"q":"Cho $x$, $y$ thoả mãn hệ $\\begin{cases} -x+3y\\le 3 \\\\ x\\le 3 \\\\ 2x+3y\\ge 3 \\end{cases}$. Giá trị lớn nhất của $F(x;y)=x-3y$ là","pt":null,"st":[{"s":"Miền nghiệm là tam giác có các đỉnh $(3;2)$, $(3;-1)$, $(0;1)$.","d":""},{"s":"$F$ tại các đỉnh: $-3$, $6$, $-3$.","d":""}],"kl":"Chọn $6$.","gy":"GTLN đạt tại một đỉnh của miền nghiệm.","t":"mc","a":"$6$","d":["$-3$","$7$","$8$"]}]},{"id":"L10-002216","c":2,"lv":4,"tag":"10|Chương III. Hệ thức lượng trong tam giác|Bài 6. Hệ thức lượng trong tam giác|10.6.1 Định lí côsin: tính cạnh, tính góc|TH|cảnh giới 5|Luyện thi HSG Toán 10","V":[{"q":"Tam giác có ba cạnh lần lượt là $5$, $12$, $13$. Độ dài đường cao ứng với cạnh lớn nhất là","pt":null,"st":[{"s":"$5^2+12^2=13^2$ nên tam giác vuông, $S=\\dfrac12\\cdot5\\cdot12=30$.","d":""},{"s":"$h=\\dfrac{2S}{13}=\\dfrac{60}{13}$.","d":""}],"kl":"Chọn $\\dfrac{60}{13}$.","gy":"Tam giác vuông.","t":"mc","a":"$\\dfrac{60}{13}$","d":["$\\dfrac{120}{13}$","$\\dfrac{30}{13}$","$30$"]},{"q":"Tam giác có ba cạnh lần lượt là $6$, $8$, $10$. Độ dài đường cao ứng với cạnh lớn nhất là","pt":null,"st":[{"s":"$6^2+8^2=10^2$ nên tam giác vuông, $S=\\dfrac12\\cdot6\\cdot8=24$.","d":""},{"s":"$h=\\dfrac{2S}{10}=\\dfrac{24}{5}$.","d":""}],"kl":"Chọn $\\dfrac{24}{5}$.","gy":"Tam giác vuông.","t":"mc","a":"$\\dfrac{24}{5}$","d":["$\\dfrac{48}{5}$","$\\dfrac{12}{5}$","$24$"]},{"q":"Tam giác có ba cạnh lần lượt là $8$, $15$, $17$. Độ dài đường cao ứng với cạnh lớn nhất là","pt":null,"st":[{"s":"$8^2+15^2=17^2$ nên tam giác vuông, $S=\\dfrac12\\cdot8\\cdot15=60$.","d":""},{"s":"$h=\\dfrac{2S}{17}=\\dfrac{120}{17}$.","d":""}],"kl":"Chọn $\\dfrac{120}{17}$.","gy":"Tam giác vuông.","t":"mc","a":"$\\dfrac{120}{17}$","d":["$\\dfrac{240}{17}$","$\\dfrac{60}{17}$","$60$"]}]},{"id":"L10-002217","c":3,"lv":4,"tag":"10|Chương IV. Vectơ|Bài 10. Vectơ trong mặt phẳng tọa độ|10.10.3 Độ dài vectơ, khoảng cách hai điểm|TH|cảnh giới 5|Luyện thi HSG Toán 10","V":[{"q":"Trong mặt phẳng $Oxy$, cho $A(2;3)$, $B(-1;4)$. Điểm $N$ thuộc trục $Oy$ sao cho $A$, $B$, $N$ thẳng hàng là","pt":null,"st":[{"s":"$N(0;y)$, $\\overrightarrow{AB}=(-3;1)$, $\\overrightarrow{AN}=(-2;y-3)$ cùng phương: $\\dfrac{-2}{-3}=\\dfrac{y-3}{1}$.","d":""},{"s":"$\\Rightarrow y=\\dfrac{11}{3}$.","d":""}],"kl":"Chọn $N\\left(0;\\dfrac{11}{3}\\right)$.","gy":"Hai vectơ cùng phương.","t":"mc","a":"$N\\left(0;\\dfrac{11}{3}\\right)$","d":["$N\\left(\\dfrac{11}{3};0\\right)$","$N\\left(0;11\\right)$","$N\\left(11;0\\right)$"]},{"q":"Trong mặt phẳng $Oxy$, cho $A(1;2)$, $B(3;5)$. Điểm $N$ thuộc trục $Oy$ sao cho $A$, $B$, $N$ thẳng hàng là","pt":null,"st":[{"s":"$N(0;y)$, $\\overrightarrow{AB}=(2;3)$, $\\overrightarrow{AN}=(-1;y-2)$ cùng phương: $\\dfrac{-1}{2}=\\dfrac{y-2}{3}$.","d":""},{"s":"$\\Rightarrow y=\\dfrac{1}{2}$.","d":""}],"kl":"Chọn $N\\left(0;\\dfrac{1}{2}\\right)$.","gy":"Hai vectơ cùng phương.","t":"mc","a":"$N\\left(0;\\dfrac{1}{2}\\right)$","d":["$N\\left(\\dfrac{1}{2};0\\right)$","$N\\left(0;- \\dfrac{1}{3}\\right)$","$N\\left(- \\dfrac{1}{3};0\\right)$"]},{"q":"Trong mặt phẳng $Oxy$, cho $A(-2;1)$, $B(4;-8)$. Điểm $N$ thuộc trục $Oy$ sao cho $A$, $B$, $N$ thẳng hàng là","pt":null,"st":[{"s":"$N(0;y)$, $\\overrightarrow{AB}=(6;-9)$, $\\overrightarrow{AN}=(2;y-1)$ cùng phương: $\\dfrac{--2}{6}=\\dfrac{y-1}{-9}$.","d":""},{"s":"$\\Rightarrow y=-2$.","d":""}],"kl":"Chọn $N\\left(0;-2\\right)$.","gy":"Hai vectơ cùng phương.","t":"mc","a":"$N\\left(0;-2\\right)$","d":["$N\\left(-2;0\\right)$","$N\\left(0;- \\dfrac{4}{3}\\right)$","$N\\left(- \\dfrac{4}{3};0\\right)$"]}]},{"id":"L10-002218","c":7,"lv":8,"tag":"10|Chương VIII. Đại số tổ hợp|Bài 24. Hoán vị, chỉnh hợp và tổ hợp|10.24.3 Tổ hợp|VD|cảnh giới 9|Luyện thi HSG Toán 10","V":[{"q":"Chọn ngẫu nhiên 3 số tự nhiên từ tập $M=\\{1;2;\\ldots;2026\\}$. Có bao nhiêu cách chọn mà không có hai số nào là hai số tự nhiên liên tiếp?","pt":null,"st":[{"s":"Với $a_1<a_2<\\ldots<a_{3}$ không liên tiếp, đặt $b_i=a_i-(i-1)$ thì $1\\le b_1<b_2<\\ldots<b_{3}\\le 2024$ và tương ứng là song ánh.","d":""}],"kl":"Có $C_{2024}^{3}$ cách. Chọn $C_{2024}^{3}$.","gy":"Dịch các số để khử điều kiện không liên tiếp.","t":"mc","a":"$C_{2024}^{3}$","d":["$C_{2025}^{3}$","$C_{2026}^{3}$","$A_{2024}^{3}$"]},{"q":"Chọn ngẫu nhiên 3 số tự nhiên từ tập $M=\\{1;2;\\ldots;2025\\}$. Có bao nhiêu cách chọn mà không có hai số nào là hai số tự nhiên liên tiếp?","pt":null,"st":[{"s":"Với $a_1<a_2<\\ldots<a_{3}$ không liên tiếp, đặt $b_i=a_i-(i-1)$ thì $1\\le b_1<b_2<\\ldots<b_{3}\\le 2023$ và tương ứng là song ánh.","d":""}],"kl":"Có $C_{2023}^{3}$ cách. Chọn $C_{2023}^{3}$.","gy":"Dịch các số để khử điều kiện không liên tiếp.","t":"mc","a":"$C_{2023}^{3}$","d":["$C_{2024}^{3}$","$C_{2025}^{3}$","$A_{2023}^{3}$"]},{"q":"Chọn ngẫu nhiên 4 số tự nhiên từ tập $M=\\{1;2;\\ldots;100\\}$. Có bao nhiêu cách chọn mà không có hai số nào là hai số tự nhiên liên tiếp?","pt":null,"st":[{"s":"Với $a_1<a_2<\\ldots<a_{4}$ không liên tiếp, đặt $b_i=a_i-(i-1)$ thì $1\\le b_1<b_2<\\ldots<b_{4}\\le 97$ và tương ứng là song ánh.","d":""}],"kl":"Có $C_{97}^{4}$ cách. Chọn $C_{97}^{4}$.","gy":"Dịch các số để khử điều kiện không liên tiếp.","t":"mc","a":"$C_{97}^{4}$","d":["$C_{98}^{4}$","$C_{100}^{4}$","$A_{97}^{4}$"]}]},{"id":"L10-002219","c":8,"lv":7,"tag":"10|Chương IX. Tính xác suất theo định nghĩa cổ điển|Bài 26. Biến cố và định nghĩa cổ điển của xác suất|10.26.3 Xác suất theo định nghĩa cổ điển|VD|cảnh giới 8|Luyện thi HSG Toán 10","V":[{"q":"Một hộp có $5$ bi đỏ, $3$ bi xanh và $n$ bi vàng ($n\\in\\mathbb N^*$). Lấy ngẫu nhiên $3$ viên. Biết xác suất lấy được đủ $3$ màu là $\\dfrac{45}{182}$. Xác suất để $3$ viên lấy được có nhiều nhất hai viên đỏ là","pt":null,"st":[{"s":"$\\dfrac{5\\cdot3\\cdot n}{C_{n+8}^{3}}=\\dfrac{45}{182}$, thử các giá trị (vế trái giảm khi $n$ đủ lớn) được $n=6$.","d":""},{"s":"$P=1-\\dfrac{C_{5}^3}{C_{14}^3}=\\dfrac{177}{182}$.","d":""}],"kl":"Chọn $P=\\dfrac{177}{182}$.","gy":"Tìm n trước, rồi dùng biến cố đối.","t":"mc","a":"$P=\\dfrac{177}{182}$","d":["$P=\\dfrac{45}{182}$","$P=\\dfrac{5}{182}$","$P=\\dfrac{67}{91}$"]},{"q":"Một hộp có $4$ bi đỏ, $3$ bi xanh và $n$ bi vàng ($n\\in\\mathbb N^*$). Lấy ngẫu nhiên $3$ viên. Biết xác suất lấy được đủ $3$ màu là $\\dfrac{3}{11}$. Xác suất để $3$ viên lấy được có nhiều nhất hai viên đỏ là","pt":null,"st":[{"s":"$\\dfrac{4\\cdot3\\cdot n}{C_{n+7}^{3}}=\\dfrac{3}{11}$, thử các giá trị (vế trái giảm khi $n$ đủ lớn) được $n=5$.","d":""},{"s":"$P=1-\\dfrac{C_{4}^3}{C_{12}^3}=\\dfrac{54}{55}$.","d":""}],"kl":"Chọn $P=\\dfrac{54}{55}$.","gy":"Tìm n trước, rồi dùng biến cố đối.","t":"mc","a":"$P=\\dfrac{54}{55}$","d":["$P=\\dfrac{3}{11}$","$P=\\dfrac{1}{55}$","$P=\\dfrac{163}{220}$"]},{"q":"Một hộp có $6$ bi đỏ, $2$ bi xanh và $n$ bi vàng ($n\\in\\mathbb N^*$). Lấy ngẫu nhiên $3$ viên. Biết xác suất lấy được đủ $3$ màu là $\\dfrac{12}{55}$. Xác suất để $3$ viên lấy được có nhiều nhất hai viên đỏ là","pt":null,"st":[{"s":"$\\dfrac{6\\cdot2\\cdot n}{C_{n+8}^{3}}=\\dfrac{12}{55}$, thử các giá trị (vế trái giảm khi $n$ đủ lớn) được $n=4$.","d":""},{"s":"$P=1-\\dfrac{C_{6}^3}{C_{12}^3}=\\dfrac{10}{11}$.","d":""}],"kl":"Chọn $P=\\dfrac{10}{11}$.","gy":"Tìm n trước, rồi dùng biến cố đối.","t":"mc","a":"$P=\\dfrac{10}{11}$","d":["$P=\\dfrac{12}{55}$","$P=\\dfrac{1}{11}$","$P=\\dfrac{31}{44}$"]}]},{"id":"L10-002220","c":6,"lv":8,"tag":"10|Chương VII. Phương pháp tọa độ trong mặt phẳng|Bài 21. Đường tròn trong mặt phẳng tọa độ|10.21.2 Lập phương trình đường tròn|VD|cảnh giới 9|Luyện thi HSG Toán 10","V":[{"q":"Trong mặt phẳng $Oxy$, cho tam giác $ABC$ có $A(1;0)$, $B(3;2)$, $C(-2;-1)$.","pt":"dùng khoảng cách, phương trình đường tròn qua ba điểm, tính chất đường phân giác và dây cung ngắn nhất.","st":[{"s":"a) $BC\\colon 3x-5y+1=0$, $AH=\\dfrac{|3+1|}{\\sqrt{34}}=\\dfrac{4}{\\sqrt{34}}\\ne\\dfrac{\\sqrt{34}}{34}$. Sai.","d":""},{"s":"b) Thay ba điểm vào $x^2+y^2+Dx+Ey+F=0$: $D=5$, $E=-11$, $F=-6$. Đúng.","d":""},{"s":"c) $S_{ABC}=2$, $\\dfrac{DC}{AC}=\\dfrac{BC}{BA+BC}=\\dfrac{\\sqrt{34}}{2\\sqrt2+\\sqrt{34}}$, $S_{BCD}=\\dfrac{2\\sqrt{34}}{2\\sqrt2+\\sqrt{34}}=\\dfrac{2\\sqrt{17}}{2+\\sqrt{17}}$. Đúng.","d":""},{"s":"d) Tâm $I\\left(-\\dfrac52;\\dfrac{11}2\\right)$, $R^2=\\dfrac{85}{2}$, $IM^2=25<R^2$; $EF$ nhỏ nhất khi $\\Delta\\perp IM$: $EF=2\\sqrt{R^2-IM^2}=\\sqrt{70}$. Sai.","d":""}],"kl":"a) S, b) Đ, c) Đ, d) S.","gy":"","t":"tf","y":["Độ dài đường cao $AH$ của tam giác bằng $\\dfrac{\\sqrt{34}}{34}$.","Phương trình đường tròn ngoại tiếp tam giác $ABC$ là $x^2+y^2+5x-11y-6=0$.","Gọi $D$ là chân đường phân giác trong góc $B$ của tam giác $ABC$. Diện tích tam giác $BCD$ bằng $\\dfrac{2\\sqrt{17}}{2+\\sqrt{17}}$.","Đường thẳng $\\Delta$ qua $M\\left(\\dfrac12;\\dfrac32\\right)$ cắt đường tròn ngoại tiếp tam giác $ABC$ tại hai điểm $E$, $F$. Độ dài $EF$ nhỏ nhất bằng $\\dfrac{\\sqrt{70}}{2}$."],"dap":"SĐĐS"}]},{"id":"L10-002221","c":6,"lv":7,"tag":"10|Chương VII. Phương pháp tọa độ trong mặt phẳng|Bài 19. Phương trình đường thẳng|10.19.7 Bài toán thực tế|VD|cảnh giới 8|Luyện thi HSG Toán 10","V":[{"q":"Trong mặt phẳng $Oxy$, đường thẳng $\\Delta$ đi qua $M(2;5)$ cắt các tia $Ox$, $Oy$ lần lượt tại $A$, $B$ sao cho tam giác $OAB$ có diện tích nhỏ nhất. Biết $\\Delta\\colon mx+ny-20=0$. Tính $m^2-4n$.","pt":null,"st":[{"s":"$\\Delta\\colon \\dfrac xa+\\dfrac yb=1$ ($a,b>0$) qua $M$: $\\dfrac{2}{a}+\\dfrac{5}{b}=1\\ge 2\\sqrt{\\dfrac{10}{ab}}\\Rightarrow ab\\ge 40$.","d":""},{"s":"$S=\\dfrac{ab}{2}$ nhỏ nhất khi $\\dfrac{2}a=\\dfrac{5}b=\\dfrac12$: $a=4$, $b=10$, $\\Delta\\colon \\dfrac x{4}+\\dfrac y{10}=1\\Leftrightarrow 5x+2y-20=0$.","d":""},{"s":"$m^2-4n=17$.","d":""}],"kl":"$17$.","gy":"Dùng Cô-si cho điều kiện đi qua M.","t":"num","a":"17"},{"q":"Trong mặt phẳng $Oxy$, đường thẳng $\\Delta$ đi qua $M(3;1)$ cắt các tia $Ox$, $Oy$ lần lượt tại $A$, $B$ sao cho tam giác $OAB$ có diện tích nhỏ nhất. Biết $\\Delta\\colon mx+ny-6=0$. Tính $m^2-4n$.","pt":null,"st":[{"s":"$\\Delta\\colon \\dfrac xa+\\dfrac yb=1$ ($a,b>0$) qua $M$: $\\dfrac{3}{a}+\\dfrac{1}{b}=1\\ge 2\\sqrt{\\dfrac{3}{ab}}\\Rightarrow ab\\ge 12$.","d":""},{"s":"$S=\\dfrac{ab}{2}$ nhỏ nhất khi $\\dfrac{3}a=\\dfrac{1}b=\\dfrac12$: $a=6$, $b=2$, $\\Delta\\colon \\dfrac x{6}+\\dfrac y{2}=1\\Leftrightarrow 1x+3y-6=0$.","d":""},{"s":"$m^2-4n=-11$.","d":""}],"kl":"$-11$.","gy":"Dùng Cô-si cho điều kiện đi qua M.","t":"num","a":"-11"},{"q":"Trong mặt phẳng $Oxy$, đường thẳng $\\Delta$ đi qua $M(1;4)$ cắt các tia $Ox$, $Oy$ lần lượt tại $A$, $B$ sao cho tam giác $OAB$ có diện tích nhỏ nhất. Biết $\\Delta\\colon mx+ny-8=0$. Tính $m^2-4n$.","pt":null,"st":[{"s":"$\\Delta\\colon \\dfrac xa+\\dfrac yb=1$ ($a,b>0$) qua $M$: $\\dfrac{1}{a}+\\dfrac{4}{b}=1\\ge 2\\sqrt{\\dfrac{4}{ab}}\\Rightarrow ab\\ge 16$.","d":""},{"s":"$S=\\dfrac{ab}{2}$ nhỏ nhất khi $\\dfrac{1}a=\\dfrac{4}b=\\dfrac12$: $a=2$, $b=8$, $\\Delta\\colon \\dfrac x{2}+\\dfrac y{8}=1\\Leftrightarrow 4x+1y-8=0$.","d":""},{"s":"$m^2-4n=12$.","d":""}],"kl":"$12$.","gy":"Dùng Cô-si cho điều kiện đi qua M.","t":"num","a":"12"}]},{"id":"L10-002222","c":8,"lv":8,"tag":"10|Chương IX. Tính xác suất theo định nghĩa cổ điển|Bài 26. Biến cố và định nghĩa cổ điển của xác suất|10.26.3 Xác suất theo định nghĩa cổ điển|VD|cảnh giới 9|Luyện thi HSG Toán 10","V":[{"q":"Gọi $A$ là tập các số tự nhiên có 4 chữ số. Chọn ngẫu nhiên một số từ $A$, tính xác suất để số được chọn có tổng các chữ số bằng $9$ (làm tròn đến hàng phần trăm).","pt":null,"st":[{"s":"$n(\\Omega)=9000$.","d":""},{"s":"Số $\\overline{a_1\\ldots a_{4}}$ với $a_1\\ge1$, tổng bằng $9$: đặt $a_1^{\\prime}=a_1-1$, số nghiệm tự nhiên của $a_1^{\\prime}+\\ldots+a_{4}=8$ là $C_{11}^{3}=165$ (các chữ số đều $\\le 9$ tự động).","d":""},{"s":"$P=\\dfrac{165}{9000}\\approx 0,02$.","d":""}],"kl":"$0,02$.","gy":"Đếm nghiệm nguyên không âm bằng chia kẹo Euler.","t":"num","a":"0,02"},{"q":"Gọi $A$ là tập các số tự nhiên có 2 chữ số. Chọn ngẫu nhiên một số từ $A$, tính xác suất để số được chọn có tổng các chữ số bằng $9$ (làm tròn đến hàng phần trăm).","pt":null,"st":[{"s":"$n(\\Omega)=90$.","d":""},{"s":"Số $\\overline{a_1\\ldots a_{2}}$ với $a_1\\ge1$, tổng bằng $9$: đặt $a_1^{\\prime}=a_1-1$, số nghiệm tự nhiên của $a_1^{\\prime}+\\ldots+a_{2}=8$ là $C_{9}^{1}=9$ (các chữ số đều $\\le 9$ tự động).","d":""},{"s":"$P=\\dfrac{9}{90}\\approx 0,1$.","d":""}],"kl":"$0,1$.","gy":"Đếm nghiệm nguyên không âm bằng chia kẹo Euler.","t":"num","a":"0,1"},{"q":"Gọi $A$ là tập các số tự nhiên có 3 chữ số. Chọn ngẫu nhiên một số từ $A$, tính xác suất để số được chọn có tổng các chữ số bằng $6$ (làm tròn đến hàng phần trăm).","pt":null,"st":[{"s":"$n(\\Omega)=900$.","d":""},{"s":"Số $\\overline{a_1\\ldots a_{3}}$ với $a_1\\ge1$, tổng bằng $6$: đặt $a_1^{\\prime}=a_1-1$, số nghiệm tự nhiên của $a_1^{\\prime}+\\ldots+a_{3}=5$ là $C_{7}^{2}=21$ (các chữ số đều $\\le 9$ tự động).","d":""},{"s":"$P=\\dfrac{21}{900}\\approx 0,02$.","d":""}],"kl":"$0,02$.","gy":"Đếm nghiệm nguyên không âm bằng chia kẹo Euler.","t":"num","a":"0,02"}]},{"id":"L10-002224","c":5,"lv":9,"tag":"10|Chương VI. Hàm số, đồ thị và ứng dụng|Bài 16. Hàm số bậc hai|10.16.6 Bài toán thực tế (ném vật, cổng parabol, doanh thu)|VDC|cảnh giới 10|Luyện thi HSG Toán 10","V":[{"q":"Một khuôn viên hình tam giác $ABC$ vuông tại $A$, $AB=40$ m, $AC=20$ m; cạnh huyền $BC$ giáp đường đi dạo. Hồ bơi được bao bởi hai cạnh $AB$, $AC$ và một cung parabol có đỉnh tại trung điểm của $AB$, trục đối xứng là đường thẳng $AB$ và đi qua trung điểm của $AC$. Cần làm một đường ống thẳng nối từ $BC$ đến mép hồ (cung parabol), chi phí $0,5$ triệu đồng/m. Chi phí thấp nhất là bao nhiêu triệu đồng (làm tròn đến hàng phần trăm)?","pt":null,"st":[{"s":"Hệ trục $A(0;0)$, $C(20;0)$, $B(0;40)$; $BC\\colon \\dfrac x{20}+\\dfrac y{40}=1$ có hệ số góc $-2$. Parabol: $y=20 - \\frac{X^{2}}{5}$, $0\\le x\\le 10$.","d":""},{"s":"Ống ngắn nhất là đoạn vuông góc chung giữa $BC$ và cung, đạt tại điểm $M$ có tiếp tuyến song song $BC$: $y^{\\prime}=-\\dfrac{160}{400}x=-2\\Rightarrow x=5$, $M\\left(5;15\\right)$.","d":""},{"s":"$d(M,BC)=3 \\sqrt{5}\\approx 6,71$ m; chi phí $\\approx 3,35$ triệu đồng.","d":""}],"kl":"$3,35$ triệu đồng.","gy":"Điểm gần BC nhất có tiếp tuyến song song với BC.","t":"num","a":"3,35"},{"q":"Một khuôn viên hình tam giác $ABC$ vuông tại $A$, $AB=60$ m, $AC=30$ m; cạnh huyền $BC$ giáp đường đi dạo. Hồ bơi được bao bởi hai cạnh $AB$, $AC$ và một cung parabol có đỉnh tại trung điểm của $AB$, trục đối xứng là đường thẳng $AB$ và đi qua trung điểm của $AC$. Cần làm một đường ống thẳng nối từ $BC$ đến mép hồ (cung parabol), chi phí $0,4$ triệu đồng/m. Chi phí thấp nhất là bao nhiêu triệu đồng (làm tròn đến hàng phần trăm)?","pt":null,"st":[{"s":"Hệ trục $A(0;0)$, $C(30;0)$, $B(0;60)$; $BC\\colon \\dfrac x{30}+\\dfrac y{60}=1$ có hệ số góc $-2$. Parabol: $y=30 - \\frac{2 X^{2}}{15}$, $0\\le x\\le 15$.","d":""},{"s":"Ống ngắn nhất là đoạn vuông góc chung giữa $BC$ và cung, đạt tại điểm $M$ có tiếp tuyến song song $BC$: $y^{\\prime}=-\\dfrac{240}{900}x=-2\\Rightarrow x=\\dfrac{15}{2}$, $M\\left(\\dfrac{15}{2};\\dfrac{45}{2}\\right)$.","d":""},{"s":"$d(M,BC)=\\dfrac{9 \\sqrt{5}}{2}\\approx 10,06$ m; chi phí $\\approx 4,02$ triệu đồng.","d":""}],"kl":"$4,02$ triệu đồng.","gy":"Điểm gần BC nhất có tiếp tuyến song song với BC.","t":"num","a":"4,02"},{"q":"Một khuôn viên hình tam giác $ABC$ vuông tại $A$, $AB=40$ m, $AC=40$ m; cạnh huyền $BC$ giáp đường đi dạo. Hồ bơi được bao bởi hai cạnh $AB$, $AC$ và một cung parabol có đỉnh tại trung điểm của $AB$, trục đối xứng là đường thẳng $AB$ và đi qua trung điểm của $AC$. Cần làm một đường ống thẳng nối từ $BC$ đến mép hồ (cung parabol), chi phí $0,5$ triệu đồng/m. Chi phí thấp nhất là bao nhiêu triệu đồng (làm tròn đến hàng phần trăm)?","pt":null,"st":[{"s":"Hệ trục $A(0;0)$, $C(40;0)$, $B(0;40)$; $BC\\colon \\dfrac x{40}+\\dfrac y{40}=1$ có hệ số góc $-1$. Parabol: $y=20 - \\frac{X^{2}}{20}$, $0\\le x\\le 20$.","d":""},{"s":"Ống ngắn nhất là đoạn vuông góc chung giữa $BC$ và cung, đạt tại điểm $M$ có tiếp tuyến song song $BC$: $y^{\\prime}=-\\dfrac{160}{1600}x=-1\\Rightarrow x=10$, $M\\left(10;15\\right)$.","d":""},{"s":"$d(M,BC)=\\dfrac{15 \\sqrt{2}}{2}\\approx 10,61$ m; chi phí $\\approx 5,3$ triệu đồng.","d":""}],"kl":"$5,3$ triệu đồng.","gy":"Điểm gần BC nhất có tiếp tuyến song song với BC.","t":"num","a":"5,3"}]},{"id":"L10-002227","c":0,"lv":6,"tag":"10|Chương I. Mệnh đề và tập hợp|Bài 2. Tập hợp và các phép toán trên tập hợp|10.2.7 Số phần tử, biểu đồ Ven, bài toán thực tế|VD|cảnh giới 7|Luyện thi HSG Toán 10","V":[{"q":"Lớp 10A có $16$ học sinh giỏi Toán, $15$ học sinh giỏi Lý, $11$ học sinh giỏi Hoá; có $9$ em giỏi Toán và Lý, $6$ em giỏi Lý và Hoá, $8$ em giỏi Hoá và Toán, và chỉ có $11$ em giỏi đúng hai môn. Có bao nhiêu học sinh chỉ giỏi đúng một môn?","pt":null,"st":[{"s":"Gọi $t$ là số em giỏi cả ba môn. Số em giỏi đúng hai môn: $(9+6+8)-3t=11\\Rightarrow t=4$.","d":""},{"s":"Số em giỏi đúng một môn: $(16+15+11)-2(9+6+8)+3t=8$.","d":""}],"kl":"$8$ học sinh.","gy":"Dùng biểu đồ Ven ba tập hợp.","t":"num","a":"8"},{"q":"Lớp 10A có $20$ học sinh giỏi Toán, $18$ học sinh giỏi Lý, $15$ học sinh giỏi Hoá; có $10$ em giỏi Toán và Lý, $8$ em giỏi Lý và Hoá, $7$ em giỏi Hoá và Toán, và chỉ có $13$ em giỏi đúng hai môn. Có bao nhiêu học sinh chỉ giỏi đúng một môn?","pt":null,"st":[{"s":"Gọi $t$ là số em giỏi cả ba môn. Số em giỏi đúng hai môn: $(10+8+7)-3t=13\\Rightarrow t=4$.","d":""},{"s":"Số em giỏi đúng một môn: $(20+18+15)-2(10+8+7)+3t=15$.","d":""}],"kl":"$15$ học sinh.","gy":"Dùng biểu đồ Ven ba tập hợp.","t":"num","a":"15"},{"q":"Lớp 10A có $12$ học sinh giỏi Toán, $14$ học sinh giỏi Lý, $10$ học sinh giỏi Hoá; có $6$ em giỏi Toán và Lý, $5$ em giỏi Lý và Hoá, $4$ em giỏi Hoá và Toán, và chỉ có $9$ em giỏi đúng hai môn. Có bao nhiêu học sinh chỉ giỏi đúng một môn?","pt":null,"st":[{"s":"Gọi $t$ là số em giỏi cả ba môn. Số em giỏi đúng hai môn: $(6+5+4)-3t=9\\Rightarrow t=2$.","d":""},{"s":"Số em giỏi đúng một môn: $(12+14+10)-2(6+5+4)+3t=12$.","d":""}],"kl":"$12$ học sinh.","gy":"Dùng biểu đồ Ven ba tập hợp.","t":"num","a":"12"}]},{"id":"L10-002229","c":2,"lv":8,"tag":"10|Chương III. Hệ thức lượng trong tam giác|Bài 6. Hệ thức lượng trong tam giác|10.6.10 Định lí sin – bài toán thực tế|VD|cảnh giới 9|Luyện thi HSG Toán 10","V":[{"q":"Hai thanh dẫn $Ox$, $Oy$ cố định tạo với nhau góc $30^{\\circ}$. Thanh kim loại $AB$ dài $2$ m có hai đầu $A$, $B$ trượt trên $Ox$, $Oy$. Tìm khoảng cách lớn nhất $OB$.","pt":null,"st":[{"s":"Định lí sin trong tam giác $OAB$: $\\dfrac{OB}{\\sin\\widehat{OAB}}=\\dfrac{AB}{\\sin 30^{\\circ}}=4$.","d":""},{"s":"$OB=4\\sin\\widehat{OAB}\\le 4$, dấu bằng khi $\\widehat{OAB}=90^{\\circ}$.","d":""}],"kl":"$OB_{\\max}=4$ m.","gy":"Dùng định lí sin.","t":"num","a":"4"}]},{"id":"L10-002230","c":7,"lv":9,"tag":"10|Chương VIII. Đại số tổ hợp|Bài 24. Hoán vị, chỉnh hợp và tổ hợp|10.24.6 Bài toán hình học (đếm tam giác, đường chéo)|VDC|cảnh giới 10|Luyện thi HSG Toán 10","V":[{"q":"Cho đa giác đều $20$ đỉnh. Chọn ngẫu nhiên một tam giác có ba đỉnh là ba đỉnh của đa giác. Tính xác suất để tam giác chọn được là tam giác vuông và không cân.\n✍ Điền kết quả dạng phân số tối giản a/b (ví dụ 3/4).","pt":null,"st":[{"s":"$n(\\Omega)=C_{20}^3=1140$.","d":""},{"s":"Tam giác vuông có cạnh huyền là đường chéo qua tâm: $10\\cdot 18=180$ tam giác; trong đó vuông cân: mỗi đường kính cho $2$ tam giác, có $20$ tam giác.","d":""},{"s":"$P=\\dfrac{180-20}{1140}=\\dfrac{8}{57}$.","d":""}],"kl":"$\\dfrac{8}{57}$.","gy":"Tam giác vuông nội tiếp có cạnh huyền là đường kính.","t":"num","a":"8/57"},{"q":"Cho đa giác đều $24$ đỉnh. Chọn ngẫu nhiên một tam giác có ba đỉnh là ba đỉnh của đa giác. Tính xác suất để tam giác chọn được là tam giác vuông và không cân.\n✍ Điền kết quả dạng phân số tối giản a/b (ví dụ 3/4).","pt":null,"st":[{"s":"$n(\\Omega)=C_{24}^3=2024$.","d":""},{"s":"Tam giác vuông có cạnh huyền là đường chéo qua tâm: $12\\cdot 22=264$ tam giác; trong đó vuông cân: mỗi đường kính cho $2$ tam giác, có $24$ tam giác.","d":""},{"s":"$P=\\dfrac{264-24}{2024}=\\dfrac{30}{253}$.","d":""}],"kl":"$\\dfrac{30}{253}$.","gy":"Tam giác vuông nội tiếp có cạnh huyền là đường kính.","t":"num","a":"30/253"},{"q":"Cho đa giác đều $16$ đỉnh. Chọn ngẫu nhiên một tam giác có ba đỉnh là ba đỉnh của đa giác. Tính xác suất để tam giác chọn được là tam giác vuông và không cân.\n✍ Điền kết quả dạng phân số tối giản a/b (ví dụ 3/4).","pt":null,"st":[{"s":"$n(\\Omega)=C_{16}^3=560$.","d":""},{"s":"Tam giác vuông có cạnh huyền là đường chéo qua tâm: $8\\cdot 14=112$ tam giác; trong đó vuông cân: mỗi đường kính cho $2$ tam giác, có $16$ tam giác.","d":""},{"s":"$P=\\dfrac{112-16}{560}=\\dfrac{6}{35}$.","d":""}],"kl":"$\\dfrac{6}{35}$.","gy":"Tam giác vuông nội tiếp có cạnh huyền là đường kính.","t":"num","a":"6/35"}]},{"id":"L10-002231","c":7,"lv":6,"tag":"10|Chương VIII. Đại số tổ hợp|Bài 24. Hoán vị, chỉnh hợp và tổ hợp|10.24.3 Tổ hợp|VD|cảnh giới 7|Luyện thi HSG Toán 10","V":[{"q":"Cho $10$ thẻ, mỗi thẻ ghi một số khác nhau của tập $E=\\{1;2;3;4;6;7;8;9;12;13\\}$. Có bao nhiêu cách rút ngẫu nhiên $3$ thẻ sao cho ba số trên thẻ là độ dài ba cạnh của một tam giác có góc tù?","pt":null,"st":[{"s":"Với $a<b<c$: ba số là ba cạnh tam giác tù $\\Leftrightarrow a+b>c$ và $a^2+b^2<c^2$.","d":""},{"s":"Xét lần lượt từng giá trị $c$ lớn nhất, đếm các cặp $(a;b)$ thoả mãn, cộng lại được $28$ bộ.","d":""}],"kl":"$28$ cách.","gy":"Cố định cạnh lớn nhất.","t":"num","a":"28"},{"q":"Cho $10$ thẻ, mỗi thẻ ghi một số khác nhau của tập $E=\\{1;2;3;4;5;6;7;8;9;10\\}$. Có bao nhiêu cách rút ngẫu nhiên $3$ thẻ sao cho ba số trên thẻ là độ dài ba cạnh của một tam giác có góc tù?","pt":null,"st":[{"s":"Với $a<b<c$: ba số là ba cạnh tam giác tù $\\Leftrightarrow a+b>c$ và $a^2+b^2<c^2$.","d":""},{"s":"Xét lần lượt từng giá trị $c$ lớn nhất, đếm các cặp $(a;b)$ thoả mãn, cộng lại được $33$ bộ.","d":""}],"kl":"$33$ cách.","gy":"Cố định cạnh lớn nhất.","t":"num","a":"33"},{"q":"Cho $10$ thẻ, mỗi thẻ ghi một số khác nhau của tập $E=\\{2;3;4;5;7;8;10;11;12;14\\}$. Có bao nhiêu cách rút ngẫu nhiên $3$ thẻ sao cho ba số trên thẻ là độ dài ba cạnh của một tam giác có góc tù?","pt":null,"st":[{"s":"Với $a<b<c$: ba số là ba cạnh tam giác tù $\\Leftrightarrow a+b>c$ và $a^2+b^2<c^2$.","d":""},{"s":"Xét lần lượt từng giá trị $c$ lớn nhất, đếm các cặp $(a;b)$ thoả mãn, cộng lại được $39$ bộ.","d":""}],"kl":"$39$ cách.","gy":"Cố định cạnh lớn nhất.","t":"num","a":"39"}]},{"id":"L10-002232","c":7,"lv":7,"tag":"10|Chương VIII. Đại số tổ hợp|Bài 24. Hoán vị, chỉnh hợp và tổ hợp|10.24.5 Chọn người, nhóm có điều kiện|VD|cảnh giới 8|Luyện thi HSG Toán 10","V":[{"q":"Từ nhóm $12$ học sinh, trong đó có Nam, An và Chi, có bao nhiêu cách chọn một đội $5$ người gồm một đội trưởng, một đội phó và ba đội viên sao cho An và Chi không cùng thuộc đội, đồng thời Nam nếu được chọn thì phải làm đội trưởng?","pt":null,"st":[{"s":"TH1: có Nam (làm đội trưởng): chọn 4 người còn lại không đồng thời có An, Chi, rồi chọn đội phó trong 4 người đó.","d":""},{"s":"TH2: không có Nam: chọn 5 người từ $11$ người (trừ Nam), không đồng thời có An, Chi, rồi chọn đội trưởng, đội phó: $5\\cdot4$ cách.","d":""},{"s":"Cộng hai trường hợp được $8736$ cách.","d":""}],"kl":"$8736$ cách.","gy":"Chia theo việc có Nam hay không.","t":"num","a":"8736"},{"q":"Từ nhóm $10$ học sinh, trong đó có Nam, An và Chi, có bao nhiêu cách chọn một đội $5$ người gồm một đội trưởng, một đội phó và ba đội viên sao cho An và Chi không cùng thuộc đội, đồng thời Nam nếu được chọn thì phải làm đội trưởng?","pt":null,"st":[{"s":"TH1: có Nam (làm đội trưởng): chọn 4 người còn lại không đồng thời có An, Chi, rồi chọn đội phó trong 4 người đó.","d":""},{"s":"TH2: không có Nam: chọn 5 người từ $9$ người (trừ Nam), không đồng thời có An, Chi, rồi chọn đội trưởng, đội phó: $5\\cdot4$ cách.","d":""},{"s":"Cộng hai trường hợp được $2240$ cách.","d":""}],"kl":"$2240$ cách.","gy":"Chia theo việc có Nam hay không.","t":"num","a":"2240"},{"q":"Từ nhóm $15$ học sinh, trong đó có Nam, An và Chi, có bao nhiêu cách chọn một đội $5$ người gồm một đội trưởng, một đội phó và ba đội viên sao cho An và Chi không cùng thuộc đội, đồng thời Nam nếu được chọn thì phải làm đội trưởng?","pt":null,"st":[{"s":"TH1: có Nam (làm đội trưởng): chọn 4 người còn lại không đồng thời có An, Chi, rồi chọn đội phó trong 4 người đó.","d":""},{"s":"TH2: không có Nam: chọn 5 người từ $14$ người (trừ Nam), không đồng thời có An, Chi, rồi chọn đội trưởng, đội phó: $5\\cdot4$ cách.","d":""},{"s":"Cộng hai trường hợp được $39380$ cách.","d":""}],"kl":"$39380$ cách.","gy":"Chia theo việc có Nam hay không.","t":"num","a":"39380"}]},{"id":"L10-002233","c":8,"lv":9,"tag":"10|Chương IX. Tính xác suất theo định nghĩa cổ điển|Bài 26. Biến cố và định nghĩa cổ điển của xác suất|10.26.3 Xác suất theo định nghĩa cổ điển|VDC|cảnh giới 10|Luyện thi HSG Toán 10","V":[{"q":"Cho đa giác đều $n$ đỉnh ($n$ lẻ, $n>3$). Chọn ngẫu nhiên $3$ đỉnh. Biết xác suất để ba đỉnh tạo thành tam giác tù là $\\dfrac{19}{26}$. Tìm $n$.","pt":null,"st":[{"s":"$n=2m+1$: số tam giác nhọn (chứa tâm) là $\\dfrac{n(n^2-1)}{24}$; $C_n^3=\\dfrac{n(n-1)(n-2)}6$.","d":""},{"s":"$P(\\text{tù})=1-\\dfrac{n+1}{4(n-2)}=\\dfrac{3n-9}{4(n-2)}=\\dfrac{19}{26}\\Rightarrow n=41$.","d":""}],"kl":"$n=41$.","gy":"Đếm tam giác nhọn (chứa tâm) trước.","t":"num","a":"41"},{"q":"Cho đa giác đều $n$ đỉnh ($n$ lẻ, $n>3$). Chọn ngẫu nhiên $3$ đỉnh. Biết xác suất để ba đỉnh tạo thành tam giác tù là $\\dfrac{7}{10}$. Tìm $n$.","pt":null,"st":[{"s":"$n=2m+1$: số tam giác nhọn (chứa tâm) là $\\dfrac{n(n^2-1)}{24}$; $C_n^3=\\dfrac{n(n-1)(n-2)}6$.","d":""},{"s":"$P(\\text{tù})=1-\\dfrac{n+1}{4(n-2)}=\\dfrac{3n-9}{4(n-2)}=\\dfrac{7}{10}\\Rightarrow n=17$.","d":""}],"kl":"$n=17$.","gy":"Đếm tam giác nhọn (chứa tâm) trước.","t":"num","a":"17"},{"q":"Cho đa giác đều $n$ đỉnh ($n$ lẻ, $n>3$). Chọn ngẫu nhiên $3$ đỉnh. Biết xác suất để ba đỉnh tạo thành tam giác tù là $\\dfrac{13}{18}$. Tìm $n$.","pt":null,"st":[{"s":"$n=2m+1$: số tam giác nhọn (chứa tâm) là $\\dfrac{n(n^2-1)}{24}$; $C_n^3=\\dfrac{n(n-1)(n-2)}6$.","d":""},{"s":"$P(\\text{tù})=1-\\dfrac{n+1}{4(n-2)}=\\dfrac{3n-9}{4(n-2)}=\\dfrac{13}{18}\\Rightarrow n=29$.","d":""}],"kl":"$n=29$.","gy":"Đếm tam giác nhọn (chứa tâm) trước.","t":"num","a":"29"}]},{"id":"L10-002235","c":8,"lv":9,"tag":"10|Chương IX. Tính xác suất theo định nghĩa cổ điển|Bài 26. Biến cố và định nghĩa cổ điển của xác suất|10.26.3 Xác suất theo định nghĩa cổ điển|VDC|cảnh giới 10|Luyện thi HSG Toán 10","V":[{"q":"Gọi $A$ là tập các số tự nhiên có $8$ chữ số đôi một khác nhau lập từ $\\{1;2;3;4;5;6;7;8\\}$. Một số thuộc $A$ gọi là \"số thú vị\" nếu chia hết cho $1111$. Chọn ngẫu nhiên một số thuộc $A$. Tính xác suất chọn được số thú vị.\n✍ Điền kết quả dạng phân số tối giản a/b (ví dụ 3/4).","pt":null,"st":[{"s":"Số $\\overline{abcdefgh}=10^4\\cdot\\overline{abcd}+\\overline{efgh}$ và $10^4\\equiv1\\pmod{1111}$ nên số chia hết cho $1111\\Leftrightarrow \\overline{abcd}+\\overline{efgh}\\,\\vdots\\,1111$.","d":""},{"s":"$\\overline{abcd}+\\overline{efgh}\\le 8765+4321<2\\cdot 9999$ và lớn hơn $1111$, xét tổng bằng $1111k$; vì tổng các chữ số là $36$ và không có phép nhớ hợp lệ, buộc $a+e=b+f=c+g=d+h=9$.","d":""},{"s":"Chia $\\{1;\\ldots;8\\}$ thành 4 cặp có tổng 9: xếp 4 cặp vào 4 cột: $4!$, mỗi cột chọn chữ trên dưới: $2^4$. Có $4!\\cdot2^4=384$ số.","d":""},{"s":"$P=\\dfrac{384}{8!}=\\dfrac{1}{105}$.","d":""}],"kl":"$\\dfrac{1}{105}$.","gy":"Dùng 10⁴ ≡ 1 (mod 1111).","t":"num","a":"1/105"}]},{"id":"L10-002237","c":8,"lv":6,"tag":"10|Chương IX. Tính xác suất theo định nghĩa cổ điển|Bài 26. Biến cố và định nghĩa cổ điển của xác suất|10.26.3 Xác suất theo định nghĩa cổ điển|VD|cảnh giới 7|Luyện thi HSG Toán 10","V":[{"q":"Chọn ngẫu nhiên ba số khác nhau $a$, $b$, $c$ trong tập $S=\\{1;2;\\ldots;20\\}$. Xác suất để $a^2+b^2+c^2$ chia hết cho $3$ là $\\dfrac mn$ (tối giản). Tính $m+n$.","pt":null,"st":[{"s":"Bình phương một số chia cho $3$ dư $0$ (nếu số chia hết cho $3$) hoặc dư $1$. $S$ có $6$ số chia hết cho $3$, $14$ số không chia hết.","d":""},{"s":"Tổng chia hết cho $3$ khi cả ba số cùng chia hết cho $3$ hoặc cả ba cùng không chia hết: $C_{6}^3+C_{14}^3=384$ cách; $n(\\Omega)=C_{20}^3=1140$.","d":""},{"s":"$P=\\dfrac{32}{95}$, $m+n=127$.","d":""}],"kl":"$127$.","gy":"Xét số dư của bình phương khi chia cho 3.","t":"num","a":"127"},{"q":"Chọn ngẫu nhiên ba số khác nhau $a$, $b$, $c$ trong tập $S=\\{1;2;\\ldots;30\\}$. Xác suất để $a^2+b^2+c^2$ chia hết cho $3$ là $\\dfrac mn$ (tối giản). Tính $m+n$.","pt":null,"st":[{"s":"Bình phương một số chia cho $3$ dư $0$ (nếu số chia hết cho $3$) hoặc dư $1$. $S$ có $10$ số chia hết cho $3$, $20$ số không chia hết.","d":""},{"s":"Tổng chia hết cho $3$ khi cả ba số cùng chia hết cho $3$ hoặc cả ba cùng không chia hết: $C_{10}^3+C_{20}^3=1260$ cách; $n(\\Omega)=C_{30}^3=4060$.","d":""},{"s":"$P=\\dfrac{9}{29}$, $m+n=38$.","d":""}],"kl":"$38$.","gy":"Xét số dư của bình phương khi chia cho 3.","t":"num","a":"38"},{"q":"Chọn ngẫu nhiên ba số khác nhau $a$, $b$, $c$ trong tập $S=\\{1;2;\\ldots;15\\}$. Xác suất để $a^2+b^2+c^2$ chia hết cho $3$ là $\\dfrac mn$ (tối giản). Tính $m+n$.","pt":null,"st":[{"s":"Bình phương một số chia cho $3$ dư $0$ (nếu số chia hết cho $3$) hoặc dư $1$. $S$ có $5$ số chia hết cho $3$, $10$ số không chia hết.","d":""},{"s":"Tổng chia hết cho $3$ khi cả ba số cùng chia hết cho $3$ hoặc cả ba cùng không chia hết: $C_{5}^3+C_{10}^3=130$ cách; $n(\\Omega)=C_{15}^3=455$.","d":""},{"s":"$P=\\dfrac{2}{7}$, $m+n=9$.","d":""}],"kl":"$9$.","gy":"Xét số dư của bình phương khi chia cho 3.","t":"num","a":"9"}]}];
  const G=window.GAME_DE=window.GAME_DE||{};const CHO=window.VGTT_CHO=window.VGTT_CHO||{};
  DS.forEach(x=>{const g=r=>mk(x,r);g.tag=x.tag;const K="10", c=x.c;
    if(G[K]&&G[K][c])G[K][c].lv[x.lv].push(g);else(CHO[K+"|"+c]=CHO[K+"|"+c]||[]).push({lv:x.lv,g});});
})();

/* ==== Bản 252 (07/12/2026): TƯ DUY ĐẶT TRỤC – 10.24.7.1 (xếp số vào các hàng đi qua ô tâm, tổng các hàng bằng nhau) ====
   1 mẫu VD (cảnh giới 8), hàm sinh dùng chung với kho chung / App Giáo viên: bốc 1 trong 21 bộ số (gốc 7 ô + 20 bộ 7 ô / 9 ô), mỗi bộ đã vét cạn bằng máy. */
// Mẫu hàm sinh dùng chung (kho + App Giáo viên + game): Tư duy đặt trục – 10.24.7.1
// sinh(r, opt): r() trả số ngẫu nhiên [0,1); opt.goc=true → đúng câu gốc (n=10, c=10, m=3)
(function (G) {
  const NAVY = '#1F3864', CY = '#22D1FD';
  const C = (n, k) => { if (k < 0 || k > n) return 0; let v = 1; for (let i = 1; i <= k; i++) v = v * (n - k + i) / i; return Math.round(v); };
  const fact = k => k <= 1 ? 1 : k * fact(k - 1);
  const vn = x => String(x).replace('.', ',');
  const BO = [];
  for (const m of [3, 4]) for (let n = 7; n <= 15; n++) for (const cl of ['max', 'min']) {
    const c = cl === 'max' ? n : 1, a0 = c === 1 ? 2 : 1, b0 = c === 1 ? n : n - 1;
    let P = 0; for (let S = 2 * a0 + 1; S <= 2 * b0 - 1; S++) { const t = S / 2, k = Math.floor(Math.min(t - a0, b0 - t) + 0.5); P += C(k, m); }
    const T = P * fact(m) * 2 ** m;
    if (P >= 3 && T <= 9999 && !(m === 3 && n === 10)) BO.push({ m, n, c, a0, b0 });
  }
  function hinhDe(m, nhan) { // nhan: null (đề) hoặc mảng nhãn [tâm, ô1, ô2, ...]
    const R = 17, L = 78, cx = 100, cy = 100; let s = '';
    const pts = [];
    for (let i = 0; i < m; i++) {
      const g = Math.PI / 2 + i * Math.PI / m;
      pts.push([cx + L * Math.cos(g), cy - L * Math.sin(g)], [cx - L * Math.cos(g), cy + L * Math.sin(g)]);
    }
    for (const [x1, y1] of pts) {
      const d = Math.hypot(cx - x1, cy - y1), ux = (cx - x1) / d, uy = (cy - y1) / d;
      s += `<line x1="${(x1 + ux * R).toFixed(1)}" y1="${(y1 + uy * R).toFixed(1)}" x2="${(cx - ux * R).toFixed(1)}" y2="${(cy - uy * R).toFixed(1)}" stroke="${NAVY}" stroke-width="1.2" stroke-dasharray="5 4"/>`;
    }
    const tron = (x, y, t, tam) => `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${R}" fill="${tam ? '#FFE9A8' : CY}" fill-opacity="${tam ? 0.7 : 0.35}" stroke="${NAVY}" stroke-width="1.4"/>` +
      (t ? `<text x="${x.toFixed(1)}" y="${(y + 5.5).toFixed(1)}" text-anchor="middle" font-family="Times New Roman,Times,serif" font-size="16" font-style="${/^\d+$/.test(t) ? 'normal' : 'italic'}" fill="${NAVY}">${t}</text>` : '');
    pts.forEach((p, i) => s += tron(p[0], p[1], nhan ? nhan[i + 1] : '', false));
    s += tron(cx, cy, nhan ? nhan[0] : '', true);
    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 200" width="200" height="200">${s}</svg>`;
  }
  function hinhTruc(a0, b0, t) { // trục số a0..b0, trục đối xứng tại t, các cung nối cặp đối xứng
    const dx = 34, x0 = 24, W = x0 * 2 + dx * (b0 - a0), yL = 120, X = v => x0 + (v - a0) * dx;
    let s = `<line x1="${x0 - 14}" y1="${yL}" x2="${W - x0 + 14}" y2="${yL}" stroke="${NAVY}" stroke-width="1.3"/>`;
    for (let v = a0; v <= b0; v++) s += `<line x1="${X(v)}" y1="${yL - 4}" x2="${X(v)}" y2="${yL + 4}" stroke="${NAVY}" stroke-width="1.3"/><text x="${X(v)}" y="${yL + 22}" text-anchor="middle" font-family="Times New Roman,Times,serif" font-size="16" fill="${NAVY}">${v}</text>`;
    let hmax = 0;
    for (let d = (t % 1 ? 0.5 : 1); t - d >= a0 && t + d <= b0; d++) {
      const xa = X(t - d), xb = X(t + d), h = 12 + 9 * d; hmax = Math.max(hmax, h);
      s += `<path d="M${xa} ${yL - 6} C${xa} ${yL - 6 - h},${xb} ${yL - 6 - h},${xb} ${yL - 6}" fill="none" stroke="#0B5394" stroke-width="1.2"/>`;
    }
    const top = yL - 6 - hmax * 0.75 - 18;
    s += `<line x1="${X(t)}" y1="${top}" x2="${X(t)}" y2="${yL + 6}" stroke="#C00000" stroke-width="1.3" stroke-dasharray="5 4"/>`;
    s += `<text x="${X(t)}" y="${top - 8}" text-anchor="middle" font-family="Times New Roman,Times,serif" font-size="16" fill="#C00000">trục ${vn(t)}</text>`;
    const H = yL + 34, y0 = Math.min(0, top - 28);
    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 ${y0} ${W} ${H - y0}" width="${W}" height="${H - y0}">${s}</svg>`;
  }
  function sinh(r, opt) {
    opt = opt || {};
    const p = opt.goc ? { m: 3, n: 10, c: 10, a0: 1, b0: 9 } : (opt.bo || BO[Math.floor(r() * BO.length)]);
    const { m, n, c, a0, b0 } = p, N = 2 * m + 1;
    const ds = []; for (let S = 2 * a0 + 1; S <= 2 * b0 - 1; S++) { const t = S / 2, k = Math.floor(Math.min(t - a0, b0 - t) + 0.5); ds.push({ S, t, k }); }
    const tot = ds.filter(o => o.k >= m), P = tot.reduce((u, o) => u + C(o.k, m), 0), T = P * fact(m) * 2 ** m;
    const X = n <= 12 ? `\\{${Array.from({ length: n }, (_, i) => i + 1).join(';')}\\}` : `\\{1;2;3;\\dots;${n}\\}`;
    const q = `Cho tập $X=${X}$ và $${N}$ ô hình tròn được bố trí như hình vẽ bên dưới. Mỗi ô hình tròn chỉ xếp được tối đa một số từ $X$. Hỏi có tất cả bao nhiêu cách xếp $${N}$ số được chọn từ tập $X$ để xếp vào $${N}$ ô hình tròn, sao cho cứ ba ô hình tròn thẳng hàng đều chứa số $${c}$, tổng của ba ô hình tròn thẳng hàng là bằng nhau?`;
    const L = 'abcdefgh'.slice(0, 2 * m).split(''), cap = [], tong = [];
    for (let i = 0; i < m; i++) { cap.push(`(${L[2 * i]};${L[2 * i + 1]})`); tong.push(`${L[2 * i]}+${L[2 * i + 1]}`); }
    const Rset = `\\{${a0};${a0 + 1};\\dots;${b0}\\}`;
    const nhom = {}; tot.forEach(o => (nhom[o.k] = nhom[o.k] || []).push(o));
    const ks = Object.keys(nhom).map(Number).sort((x, y) => y - x);
    const dongTruc = ks.map(k => `trục $${nhom[k].map(o => vn(o.t)).join('\\,;\\ ')}$ mỗi trục có $${k}$ cặp`).join('; ');
    const mid = (a0 + b0) / 2, vd = tot.filter(o => o.k === ks[0]).sort((x, y) => Math.abs(x.t - mid) - Math.abs(y.t - mid))[0], vdPairs = []; for (let d = (vd.t % 1 ? 0.5 : 1); vd.t - d >= a0 && vd.t + d <= b0; d++) vdPairs.push(`${vd.t - d}+${vd.t + d}`);
    const tongC = ks.map(k => `${nhom[k].length}\\cdot C_{${k}}^{${m}}`).join('+'), tongV = ks.map(k => nhom[k].length * C(k, m)).join('+');
    const tMin = vn(tot[0].t), tMax = vn(tot[tot.length - 1].t);
    const bac = [
      [`Số $${c}$ phải nằm ở ô giữa.`,
       `Công thức dùng: Không có (lập luận vị trí).\\nDùng thế nào: Có $${m}$ bộ ba ô thẳng hàng; bộ nào cũng phải chứa số $${c}$, mà mỗi số chỉ được xếp một lần.\\nLàm chi tiết:\\n• Các bộ ba thẳng hàng chỉ có chung đúng một ô là ô ở giữa.\\n• Nếu $${c}$ ở một ô bên ngoài thì chỉ có $1$ hàng chứa $${c}$, các hàng còn lại không chứa – vô lí.\\n• Vậy ô giữa là số $${c}$.`],
      [`Gọi các cặp ô đối nhau qua tâm là $${cap.join(',\\ ')}$ thì $${tong.join('=')}=S$, các số lấy từ $${Rset}$.`,
       `Công thức dùng: Tổng một hàng $=${c}+(\\text{tổng hai ô hai đầu})$.\\nDùng thế nào: Ba hàng có cùng số hạng $${c}$ ở giữa nên tổng các hàng bằng nhau khi và chỉ khi tổng hai số ở hai đầu mỗi hàng bằng nhau.\\nLàm chi tiết:\\n• Bỏ số $${c}$ đi, $${2 * m}$ ô ngoài lấy $${2 * m}$ số khác nhau từ $${Rset}$ (gồm $${b0 - a0 + 1}$ số liên tiếp).\\n• Bài toán trở thành: chọn $${m}$ cặp số rời nhau có cùng tổng $S$ rồi xếp vào $${m}$ hàng.`],
      [`Đặt trục: hai số có tổng $S$ đối xứng nhau qua điểm $t=\\dfrac{S}{2}$ trên trục số. Đếm số cặp trên mỗi trục, giữ các trục có từ $${m}$ cặp trở lên: ${dongTruc}.`,
       `Công thức dùng: $u+v=S \\Leftrightarrow \\dfrac{u+v}{2}=t$, tức $u=t-d$, $v=t+d$ với $d>0$.\\nDùng thế nào: Mỗi cặp cùng tổng $S$ là hai điểm cách đều trục $t$; các cặp trên cùng một trục có khoảng cách $d$ khác nhau nên không bao giờ dùng chung số.\\nLàm chi tiết:\\n• Trên đoạn $${Rset}$, số cặp đối xứng qua trục $t$ bằng số giá trị $d$ thoả mãn $t-d\\ge ${a0}$ và $t+d\\le ${b0}$.\\n• Trục càng gần chính giữa $${vn((a0 + b0) / 2)}$ thì càng nhiều cặp; ví dụ trục $${vn(vd.t)}$: $${vdPairs.join(';\\ ')}$ (${vdPairs.length} cặp).\\n• Các trục nhỏ hơn $${tMin}$ hoặc lớn hơn $${tMax}$ có ít hơn $${m}$ cặp nên loại.`],
      [`Số cách chọn $${m}$ cặp cùng trục: $${tongC}=${tongV}=${P}$.`,
       `Công thức dùng: Số tổ hợp chập $k$ của $n$: $C_n^k=\\dfrac{n!}{k!(n-k)!}$; quy tắc cộng cho các trục khác nhau.\\nDùng thế nào: Trên trục có $k$ cặp, chọn $${m}$ cặp (không tính thứ tự) có $C_k^{${m}}$ cách; cộng theo từng trục.\\nLàm chi tiết:\\n` + ks.map(k => `• $${nhom[k].length}$ trục có $${k}$ cặp: $${nhom[k].length}\\cdot C_{${k}}^{${m}}=${nhom[k].length}\\cdot ${C(k, m)}=${nhom[k].length * C(k, m)}$.`).join('\\n') + `\\n• Cộng lại: $${P}$ cách.`],
      [`Xếp $${m}$ cặp vào $${m}$ hàng có $${m}!$ cách, mỗi cặp đổi chỗ hai đầu có $2$ cách: $${P}\\cdot ${m}!\\cdot 2^{${m}}=${T}$.`,
       `Công thức dùng: Hoán vị $P_${m}=${m}!=${fact(m)}$; quy tắc nhân.\\nDùng thế nào: Mỗi bộ $${m}$ cặp đã chọn được gán vào $${m}$ hàng (thứ tự quan trọng), rồi trong mỗi hàng chọn số nào ở đầu nào.\\nLàm chi tiết:\\n• Gán cặp vào hàng: $${m}!=${fact(m)}$ cách.\\n• Mỗi cặp $2$ cách đặt, $${m}$ cặp: $2^{${m}}=${2 ** m}$ cách.\\n• Tổng: $${P}\\cdot ${fact(m)}\\cdot ${2 ** m}=${T}$.\\nKiểm tra lại: Số $${c}$ cố định ở tâm nên không nhân thêm.`]
    ];
    const lgGame = `Phân tích: Ô giữa thuộc mọi hàng nên chứa số $${c}$; các cặp ô đối nhau có cùng tổng $S$ – đặt trục $t=\\dfrac{S}{2}$ để đếm các cặp đối xứng.\\n` +
      bac.map((b, i) => `Bước ${i + 1}: ${b[0]} ⟦${b[1]}⟧`).join('\\n') + `\\nKết luận: Có $${T}$ cách xếp.`;
    const lgKho = bac.map((b, i) => `Bước ${i + 1}: ${b[0]}\\n${b[1]}`).join('\\n') + `\\nKết luận: Có $${T}$ cách xếp.`;
    const nhan = [String(c)].concat(L);
    return {
      t: 'num', q, a: String(T), lg: lgGame.replace(/\\n/g, '\n'), lgKho: lgKho.replace(/\\n/g, '\n'),
      goiy: `Số $${c}$ phải ở ô giữa; các cặp đối nhau có cùng tổng – đặt trục để đếm cặp.`,
      fig: hinhDe(m, null), figLg: hinhDe(m, nhan), figTruc: hinhTruc(a0, b0, vd.t), bo: p, P
    };
  }
  G.DAT_TRUC = { sinh, BO };
})(typeof window !== 'undefined' ? window : globalThis);

(function(){"use strict";
  const TAG="10|Chương VIII. Đại số tổ hợp|Bài 24. Hoán vị, chỉnh hợp và tổ hợp|10.24.7.1 Tư duy đặt trục: xếp số vào các hàng qua ô tâm có tổng bằng nhau|VD|cảnh giới 8|Phát triển từ bài xếp 7 số vào 7 ô tròn";
  const g=r=>{const o=window.DAT_TRUC.sinh(r,{goc:r()<0.2});return{t:'num',q:o.q,a:o.a,lg:o.lg,gy:o.goiy,fig:o.fig,tag:TAG};};g.tag=TAG;
  const G=window.GAME_DE=window.GAME_DE||{};const CHO=window.VGTT_CHO=window.VGTT_CHO||{};
  if(G["10"]&&G["10"][7])G["10"][7].lv[7].push(g);else(CHO["10|7"]=CHO["10|7"]||[]).push({lv:7,g});
})();

/* ==== Bản 255 (08/12/2026): BÀI THẦY GỬI ẢNH (livestream "Ngày 09") – mỗi mẫu bốc ngẫu nhiên 1 trong 3 bản đã kiểm (gốc + 2 bản nhân), lời giải 2 tầng, nút Xem chi tiết ==== */
(function(){"use strict";
  function mk(x,r){const v=x.V[Math.floor(r()*x.V.length)%x.V.length];return{t:'num',q:v.q,a:v.a,lg:v.lg,gy:v.gy||'',fig:v.fig||'',tag:x.tag};}
  const DS=[{"c": 7, "lv": 9, "tag": "10|Chương VIII. Đại số tổ hợp|Bài 23. Quy tắc đếm|10.23.5.7 Con kiến đi trên cạnh hình lập phương: phân lớp đỉnh theo khoảng cách, đếm đường đi khép kín tránh đỉnh cấm|VDC|cảnh giới 10|Trích đề HSG Phú Thọ", "V": [{"t": "num", "q": "Một con kiến xuất phát từ đỉnh $A$ của hình lập phương $ABCD.A'B'C'D'$. Mỗi bước, kiến bò dọc theo một cạnh sang một đỉnh kề với đỉnh nó đang đứng. Gọi $T$ là số cách để kiến đi đúng $8$ bước, kết thúc tại $A$ và trong suốt quá trình không lần nào đi qua đỉnh $C'$. Tính $T$.", "a": "1029", "lg": "Phân tích: Chia các đỉnh thành lớp theo khoảng cách tới $A$; mỗi bước đổi lớp, đỉnh $C'$ bị cấm nên chỉ còn đếm số cách chuyển giữa các lớp.\nBước 1: Chia đỉnh theo số cạnh ít nhất phải đi từ $A$: lớp 0 là $A$; lớp 1 là $B, D, A'$; lớp 2 là $C, B', D'$; lớp 3 là $C'$ (bị cấm). ⟦Công thức dùng: Hai đỉnh kề nhau (nối bởi một cạnh) luôn thuộc hai lớp liền nhau.\nDùng thế nào: Mỗi bước kiến chỉ đổi đúng một toạ độ nên lớp tăng hoặc giảm đúng $1$.\nLàm chi tiết:\n• $A$ kề $B, D, A'$ nên ba đỉnh này ở lớp 1.\n• Ba đỉnh $C, B', D'$ phải đi qua $2$ cạnh mới tới, nên ở lớp 2.\n• $C'$ là đỉnh đối diện $A$ (đi qua $3$ cạnh), ở lớp 3 và bị cấm.⟧\nBước 2: Đếm số cách chuyển lớp: từ lớp 0 sang lớp 1 có $3$ cách; từ một đỉnh lớp 1 về lớp 0 có $1$ cách, lên lớp 2 có $2$ cách; từ một đỉnh lớp 2 về lớp 1 có $2$ cách (cạnh còn lại dẫn tới $C'$ bị cấm). ⟦Công thức dùng: Mỗi đỉnh hình lập phương có đúng $3$ cạnh xuất phát.\nDùng thế nào: Với mỗi đỉnh, đếm xem trong $3$ đỉnh kề có bao nhiêu đỉnh ở lớp trên, bao nhiêu đỉnh ở lớp dưới.\nLàm chi tiết:\n• Đỉnh lớp 1 (ví dụ $B$): $1$ đỉnh kề ở lớp 0 (là $A$), $2$ đỉnh kề ở lớp 2.\n• Đỉnh lớp 2 (ví dụ $C$): $2$ đỉnh kề ở lớp 1, $1$ đỉnh kề là $C'$ – không được đi.\n• Lỗi hay gặp: quên loại cạnh đi lên $C'$.⟧\nBước 3: Lớp đổi chẵn – lẻ sau mỗi bước, nên sau các bước lẻ $1, 3, 5, 7$ kiến luôn ở lớp 1. Hành trình: lớp $0\\to 1\\to\\cdots\\to 1\\to 0$, ở giữa có $3$ chặng, mỗi chặng $2$ bước đi từ lớp 1 về lớp 1. ⟦Công thức dùng: Quy tắc nhân cho các công đoạn liên tiếp.\nDùng thế nào: Sau bước lẻ, kiến ở lớp lẻ (1 hoặc 3), mà lớp 3 bị cấm nên chỉ có thể ở lớp 1.\nLàm chi tiết:\n• Bước 1: lớp 0 → lớp 1.\n• Bước 8: lớp 1 → lớp 0 (vì kết thúc tại $A$).\n• 6 bước ở giữa chia thành 3 chặng, mỗi chặng 2 bước, đi từ lớp 1 về lớp 1.⟧\nBước 4: Mỗi chặng lớp $1\\to 1$: đi qua lớp 2 có $2\\cdot 2=4$ cách, đi qua lớp 0 có $1\\cdot 3=3$ cách, cộng lại $7$ cách. ⟦Công thức dùng: Quy tắc cộng (hai phương án đi lên hoặc đi xuống), quy tắc nhân (hai bước liên tiếp).\nDùng thế nào: Từ một đỉnh lớp 1, sau 2 bước quay về một đỉnh lớp 1 bằng hai đường: lên lớp 2 rồi xuống, hoặc xuống lớp 0 rồi lên.\nLàm chi tiết:\n• Lên lớp 2: $2$ cách, rồi xuống lớp 1: $2$ cách, được $4$ cách.\n• Xuống lớp 0: $1$ cách, rồi lên lớp 1: $3$ cách, được $3$ cách.\n• Tổng: $4+3=7$ cách.⟧\nBước 5: Theo quy tắc nhân: $T=3\\cdot 7^{3}\\cdot 1=1029$. ⟦Công thức dùng: Quy tắc nhân.\nDùng thế nào: Nhân số cách của bước đầu, của 3 chặng giữa và của bước cuối.\nLàm chi tiết:\n• Bước đầu: $3$ cách.\n• 3 chặng giữa: $7^{3}=343$ cách.\n• Bước cuối: $1$ cách.\n• $T=3\\cdot 343\\cdot 1=1029$.\nKiểm tra lại: đếm bằng máy (vét cạn mọi đường đi) cũng được $1029$.⟧\nKết luận: $T=1029$.", "gy": "Chia đỉnh thành các lớp theo số cạnh ít nhất phải đi từ $A$; sau mỗi bước, lớp đổi chẵn – lẻ.", "fig": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"10 -6 240 206\" width=\"240\" height=\"206\" style=\"background:#fff\"><line x1=\"46\" y1=\"172\" x2=\"156\" y2=\"172\" stroke=\"#1F3864\" stroke-width=\"1.5\"/><line x1=\"46\" y1=\"172\" x2=\"96\" y2=\"126\" stroke=\"#1F3864\" stroke-dasharray=\"5 4\" stroke-width=\"1.1\"/><line x1=\"46\" y1=\"172\" x2=\"46\" y2=\"62\" stroke=\"#1F3864\" stroke-width=\"1.5\"/><line x1=\"156\" y1=\"172\" x2=\"206\" y2=\"126\" stroke=\"#1F3864\" stroke-width=\"1.5\"/><line x1=\"156\" y1=\"172\" x2=\"156\" y2=\"62\" stroke=\"#1F3864\" stroke-width=\"1.5\"/><line x1=\"206\" y1=\"126\" x2=\"206\" y2=\"16\" stroke=\"#1F3864\" stroke-width=\"1.5\"/><line x1=\"96\" y1=\"126\" x2=\"206\" y2=\"126\" stroke=\"#1F3864\" stroke-dasharray=\"5 4\" stroke-width=\"1.1\"/><line x1=\"96\" y1=\"126\" x2=\"96\" y2=\"16\" stroke=\"#1F3864\" stroke-dasharray=\"5 4\" stroke-width=\"1.1\"/><line x1=\"46\" y1=\"62\" x2=\"156\" y2=\"62\" stroke=\"#1F3864\" stroke-width=\"1.5\"/><line x1=\"46\" y1=\"62\" x2=\"96\" y2=\"16\" stroke=\"#1F3864\" stroke-width=\"1.5\"/><line x1=\"156\" y1=\"62\" x2=\"206\" y2=\"16\" stroke=\"#1F3864\" stroke-width=\"1.5\"/><line x1=\"96\" y1=\"16\" x2=\"206\" y2=\"16\" stroke=\"#1F3864\" stroke-width=\"1.5\"/><circle cx=\"46\" cy=\"172\" r=\"5\" fill=\"#22D1FD\" stroke=\"#1F3864\" stroke-width=\"1.3\"/><text x=\"36\" y=\"188\" text-anchor=\"end\" font-family=\"Times New Roman,Times,serif\" font-size=\"15\" font-style=\"italic\" fill=\"#1F3864\">A</text><text x=\"164\" y=\"190\" text-anchor=\"start\" font-family=\"Times New Roman,Times,serif\" font-size=\"15\" font-style=\"italic\" fill=\"#1F3864\">B</text><text x=\"216\" y=\"132\" text-anchor=\"start\" font-family=\"Times New Roman,Times,serif\" font-size=\"15\" font-style=\"italic\" fill=\"#1F3864\">C</text><text x=\"88\" y=\"119\" text-anchor=\"end\" font-family=\"Times New Roman,Times,serif\" font-size=\"15\" font-style=\"italic\" fill=\"#1F3864\">D</text><text x=\"36\" y=\"66\" text-anchor=\"end\" font-family=\"Times New Roman,Times,serif\" font-size=\"15\" font-style=\"italic\" fill=\"#1F3864\">A′</text><text x=\"164\" y=\"80\" text-anchor=\"start\" font-family=\"Times New Roman,Times,serif\" font-size=\"15\" font-style=\"italic\" fill=\"#1F3864\">B′</text><circle cx=\"206\" cy=\"16\" r=\"5.5\" fill=\"#fff\" stroke=\"#C00000\" stroke-width=\"1.6\"/><line x1=\"202.5\" y1=\"12.5\" x2=\"209.5\" y2=\"19.5\" stroke=\"#C00000\" stroke-width=\"1.4\"/><line x1=\"202.5\" y1=\"19.5\" x2=\"209.5\" y2=\"12.5\" stroke=\"#C00000\" stroke-width=\"1.4\"/><text x=\"216\" y=\"14\" text-anchor=\"start\" font-family=\"Times New Roman,Times,serif\" font-size=\"15\" font-style=\"italic\" fill=\"#1F3864\">C′</text><text x=\"88\" y=\"12\" text-anchor=\"end\" font-family=\"Times New Roman,Times,serif\" font-size=\"15\" font-style=\"italic\" fill=\"#1F3864\">D′</text></svg>"}, {"t": "num", "q": "Một con kiến xuất phát từ đỉnh $B$ của hình lập phương $ABCD.A'B'C'D'$. Mỗi bước, kiến bò dọc theo một cạnh sang một đỉnh kề với đỉnh nó đang đứng. Gọi $T$ là số cách để kiến đi đúng $6$ bước, kết thúc tại $B$ và trong suốt quá trình không lần nào đi qua đỉnh $D'$. Tính $T$.", "a": "147", "lg": "Phân tích: Chia các đỉnh thành lớp theo khoảng cách tới $B$; mỗi bước đổi lớp, đỉnh $D'$ bị cấm nên chỉ còn đếm số cách chuyển giữa các lớp.\nBước 1: Chia đỉnh theo số cạnh ít nhất phải đi từ $B$: lớp 0 là $B$; lớp 1 là $A, C, B'$; lớp 2 là $D, A', C'$; lớp 3 là $D'$ (bị cấm). ⟦Công thức dùng: Hai đỉnh kề nhau (nối bởi một cạnh) luôn thuộc hai lớp liền nhau.\nDùng thế nào: Mỗi bước kiến chỉ đổi đúng một toạ độ nên lớp tăng hoặc giảm đúng $1$.\nLàm chi tiết:\n• $B$ kề $A, C, B'$ nên ba đỉnh này ở lớp 1.\n• Ba đỉnh $D, A', C'$ phải đi qua $2$ cạnh mới tới, nên ở lớp 2.\n• $D'$ là đỉnh đối diện $B$ (đi qua $3$ cạnh), ở lớp 3 và bị cấm.⟧\nBước 2: Đếm số cách chuyển lớp: từ lớp 0 sang lớp 1 có $3$ cách; từ một đỉnh lớp 1 về lớp 0 có $1$ cách, lên lớp 2 có $2$ cách; từ một đỉnh lớp 2 về lớp 1 có $2$ cách (cạnh còn lại dẫn tới $D'$ bị cấm). ⟦Công thức dùng: Mỗi đỉnh hình lập phương có đúng $3$ cạnh xuất phát.\nDùng thế nào: Với mỗi đỉnh, đếm xem trong $3$ đỉnh kề có bao nhiêu đỉnh ở lớp trên, bao nhiêu đỉnh ở lớp dưới.\nLàm chi tiết:\n• Đỉnh lớp 1 (ví dụ $A$): $1$ đỉnh kề ở lớp 0 (là $B$), $2$ đỉnh kề ở lớp 2.\n• Đỉnh lớp 2 (ví dụ $D$): $2$ đỉnh kề ở lớp 1, $1$ đỉnh kề là $D'$ – không được đi.\n• Lỗi hay gặp: quên loại cạnh đi lên $D'$.⟧\nBước 3: Lớp đổi chẵn – lẻ sau mỗi bước, nên sau các bước lẻ $1, 3, 5$ kiến luôn ở lớp 1. Hành trình: lớp $0\\to 1\\to\\cdots\\to 1\\to 0$, ở giữa có $2$ chặng, mỗi chặng $2$ bước đi từ lớp 1 về lớp 1. ⟦Công thức dùng: Quy tắc nhân cho các công đoạn liên tiếp.\nDùng thế nào: Sau bước lẻ, kiến ở lớp lẻ (1 hoặc 3), mà lớp 3 bị cấm nên chỉ có thể ở lớp 1.\nLàm chi tiết:\n• Bước 1: lớp 0 → lớp 1.\n• Bước 6: lớp 1 → lớp 0 (vì kết thúc tại $B$).\n• 4 bước ở giữa chia thành 2 chặng, mỗi chặng 2 bước, đi từ lớp 1 về lớp 1.⟧\nBước 4: Mỗi chặng lớp $1\\to 1$: đi qua lớp 2 có $2\\cdot 2=4$ cách, đi qua lớp 0 có $1\\cdot 3=3$ cách, cộng lại $7$ cách. ⟦Công thức dùng: Quy tắc cộng (hai phương án đi lên hoặc đi xuống), quy tắc nhân (hai bước liên tiếp).\nDùng thế nào: Từ một đỉnh lớp 1, sau 2 bước quay về một đỉnh lớp 1 bằng hai đường: lên lớp 2 rồi xuống, hoặc xuống lớp 0 rồi lên.\nLàm chi tiết:\n• Lên lớp 2: $2$ cách, rồi xuống lớp 1: $2$ cách, được $4$ cách.\n• Xuống lớp 0: $1$ cách, rồi lên lớp 1: $3$ cách, được $3$ cách.\n• Tổng: $4+3=7$ cách.⟧\nBước 5: Theo quy tắc nhân: $T=3\\cdot 7^{2}\\cdot 1=147$. ⟦Công thức dùng: Quy tắc nhân.\nDùng thế nào: Nhân số cách của bước đầu, của 2 chặng giữa và của bước cuối.\nLàm chi tiết:\n• Bước đầu: $3$ cách.\n• 2 chặng giữa: $7^{2}=49$ cách.\n• Bước cuối: $1$ cách.\n• $T=3\\cdot 49\\cdot 1=147$.\nKiểm tra lại: đếm bằng máy (vét cạn mọi đường đi) cũng được $147$.⟧\nKết luận: $T=147$.", "gy": "Chia đỉnh thành các lớp theo số cạnh ít nhất phải đi từ $B$; sau mỗi bước, lớp đổi chẵn – lẻ.", "fig": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"10 -6 240 206\" width=\"240\" height=\"206\" style=\"background:#fff\"><line x1=\"46\" y1=\"172\" x2=\"156\" y2=\"172\" stroke=\"#1F3864\" stroke-width=\"1.5\"/><line x1=\"46\" y1=\"172\" x2=\"96\" y2=\"126\" stroke=\"#1F3864\" stroke-dasharray=\"5 4\" stroke-width=\"1.1\"/><line x1=\"46\" y1=\"172\" x2=\"46\" y2=\"62\" stroke=\"#1F3864\" stroke-width=\"1.5\"/><line x1=\"156\" y1=\"172\" x2=\"206\" y2=\"126\" stroke=\"#1F3864\" stroke-width=\"1.5\"/><line x1=\"156\" y1=\"172\" x2=\"156\" y2=\"62\" stroke=\"#1F3864\" stroke-width=\"1.5\"/><line x1=\"206\" y1=\"126\" x2=\"206\" y2=\"16\" stroke=\"#1F3864\" stroke-width=\"1.5\"/><line x1=\"96\" y1=\"126\" x2=\"206\" y2=\"126\" stroke=\"#1F3864\" stroke-dasharray=\"5 4\" stroke-width=\"1.1\"/><line x1=\"96\" y1=\"126\" x2=\"96\" y2=\"16\" stroke=\"#1F3864\" stroke-dasharray=\"5 4\" stroke-width=\"1.1\"/><line x1=\"46\" y1=\"62\" x2=\"156\" y2=\"62\" stroke=\"#1F3864\" stroke-width=\"1.5\"/><line x1=\"46\" y1=\"62\" x2=\"96\" y2=\"16\" stroke=\"#1F3864\" stroke-width=\"1.5\"/><line x1=\"156\" y1=\"62\" x2=\"206\" y2=\"16\" stroke=\"#1F3864\" stroke-width=\"1.5\"/><line x1=\"96\" y1=\"16\" x2=\"206\" y2=\"16\" stroke=\"#1F3864\" stroke-width=\"1.5\"/><text x=\"36\" y=\"188\" text-anchor=\"end\" font-family=\"Times New Roman,Times,serif\" font-size=\"15\" font-style=\"italic\" fill=\"#1F3864\">A</text><circle cx=\"156\" cy=\"172\" r=\"5\" fill=\"#22D1FD\" stroke=\"#1F3864\" stroke-width=\"1.3\"/><text x=\"164\" y=\"190\" text-anchor=\"start\" font-family=\"Times New Roman,Times,serif\" font-size=\"15\" font-style=\"italic\" fill=\"#1F3864\">B</text><text x=\"216\" y=\"132\" text-anchor=\"start\" font-family=\"Times New Roman,Times,serif\" font-size=\"15\" font-style=\"italic\" fill=\"#1F3864\">C</text><text x=\"88\" y=\"119\" text-anchor=\"end\" font-family=\"Times New Roman,Times,serif\" font-size=\"15\" font-style=\"italic\" fill=\"#1F3864\">D</text><text x=\"36\" y=\"66\" text-anchor=\"end\" font-family=\"Times New Roman,Times,serif\" font-size=\"15\" font-style=\"italic\" fill=\"#1F3864\">A′</text><text x=\"164\" y=\"80\" text-anchor=\"start\" font-family=\"Times New Roman,Times,serif\" font-size=\"15\" font-style=\"italic\" fill=\"#1F3864\">B′</text><text x=\"216\" y=\"14\" text-anchor=\"start\" font-family=\"Times New Roman,Times,serif\" font-size=\"15\" font-style=\"italic\" fill=\"#1F3864\">C′</text><circle cx=\"96\" cy=\"16\" r=\"5.5\" fill=\"#fff\" stroke=\"#C00000\" stroke-width=\"1.6\"/><line x1=\"92.5\" y1=\"12.5\" x2=\"99.5\" y2=\"19.5\" stroke=\"#C00000\" stroke-width=\"1.4\"/><line x1=\"92.5\" y1=\"19.5\" x2=\"99.5\" y2=\"12.5\" stroke=\"#C00000\" stroke-width=\"1.4\"/><text x=\"88\" y=\"12\" text-anchor=\"end\" font-family=\"Times New Roman,Times,serif\" font-size=\"15\" font-style=\"italic\" fill=\"#1F3864\">D′</text></svg>"}, {"t": "num", "q": "Một con kiến xuất phát từ đỉnh $C$ của hình lập phương $ABCD.A'B'C'D'$. Mỗi bước, kiến bò dọc theo một cạnh sang một đỉnh kề với đỉnh nó đang đứng. Gọi $T$ là số cách để kiến đi đúng $10$ bước, kết thúc tại $C$ và trong suốt quá trình không lần nào đi qua đỉnh $A'$. Tính $T$.", "a": "7203", "lg": "Phân tích: Chia các đỉnh thành lớp theo khoảng cách tới $C$; mỗi bước đổi lớp, đỉnh $A'$ bị cấm nên chỉ còn đếm số cách chuyển giữa các lớp.\nBước 1: Chia đỉnh theo số cạnh ít nhất phải đi từ $C$: lớp 0 là $C$; lớp 1 là $B, D, C'$; lớp 2 là $A, B', D'$; lớp 3 là $A'$ (bị cấm). ⟦Công thức dùng: Hai đỉnh kề nhau (nối bởi một cạnh) luôn thuộc hai lớp liền nhau.\nDùng thế nào: Mỗi bước kiến chỉ đổi đúng một toạ độ nên lớp tăng hoặc giảm đúng $1$.\nLàm chi tiết:\n• $C$ kề $B, D, C'$ nên ba đỉnh này ở lớp 1.\n• Ba đỉnh $A, B', D'$ phải đi qua $2$ cạnh mới tới, nên ở lớp 2.\n• $A'$ là đỉnh đối diện $C$ (đi qua $3$ cạnh), ở lớp 3 và bị cấm.⟧\nBước 2: Đếm số cách chuyển lớp: từ lớp 0 sang lớp 1 có $3$ cách; từ một đỉnh lớp 1 về lớp 0 có $1$ cách, lên lớp 2 có $2$ cách; từ một đỉnh lớp 2 về lớp 1 có $2$ cách (cạnh còn lại dẫn tới $A'$ bị cấm). ⟦Công thức dùng: Mỗi đỉnh hình lập phương có đúng $3$ cạnh xuất phát.\nDùng thế nào: Với mỗi đỉnh, đếm xem trong $3$ đỉnh kề có bao nhiêu đỉnh ở lớp trên, bao nhiêu đỉnh ở lớp dưới.\nLàm chi tiết:\n• Đỉnh lớp 1 (ví dụ $B$): $1$ đỉnh kề ở lớp 0 (là $C$), $2$ đỉnh kề ở lớp 2.\n• Đỉnh lớp 2 (ví dụ $A$): $2$ đỉnh kề ở lớp 1, $1$ đỉnh kề là $A'$ – không được đi.\n• Lỗi hay gặp: quên loại cạnh đi lên $A'$.⟧\nBước 3: Lớp đổi chẵn – lẻ sau mỗi bước, nên sau các bước lẻ $1, 3, 5, 7, 9$ kiến luôn ở lớp 1. Hành trình: lớp $0\\to 1\\to\\cdots\\to 1\\to 0$, ở giữa có $4$ chặng, mỗi chặng $2$ bước đi từ lớp 1 về lớp 1. ⟦Công thức dùng: Quy tắc nhân cho các công đoạn liên tiếp.\nDùng thế nào: Sau bước lẻ, kiến ở lớp lẻ (1 hoặc 3), mà lớp 3 bị cấm nên chỉ có thể ở lớp 1.\nLàm chi tiết:\n• Bước 1: lớp 0 → lớp 1.\n• Bước 10: lớp 1 → lớp 0 (vì kết thúc tại $C$).\n• 8 bước ở giữa chia thành 4 chặng, mỗi chặng 2 bước, đi từ lớp 1 về lớp 1.⟧\nBước 4: Mỗi chặng lớp $1\\to 1$: đi qua lớp 2 có $2\\cdot 2=4$ cách, đi qua lớp 0 có $1\\cdot 3=3$ cách, cộng lại $7$ cách. ⟦Công thức dùng: Quy tắc cộng (hai phương án đi lên hoặc đi xuống), quy tắc nhân (hai bước liên tiếp).\nDùng thế nào: Từ một đỉnh lớp 1, sau 2 bước quay về một đỉnh lớp 1 bằng hai đường: lên lớp 2 rồi xuống, hoặc xuống lớp 0 rồi lên.\nLàm chi tiết:\n• Lên lớp 2: $2$ cách, rồi xuống lớp 1: $2$ cách, được $4$ cách.\n• Xuống lớp 0: $1$ cách, rồi lên lớp 1: $3$ cách, được $3$ cách.\n• Tổng: $4+3=7$ cách.⟧\nBước 5: Theo quy tắc nhân: $T=3\\cdot 7^{4}\\cdot 1=7203$. ⟦Công thức dùng: Quy tắc nhân.\nDùng thế nào: Nhân số cách của bước đầu, của 4 chặng giữa và của bước cuối.\nLàm chi tiết:\n• Bước đầu: $3$ cách.\n• 4 chặng giữa: $7^{4}=2401$ cách.\n• Bước cuối: $1$ cách.\n• $T=3\\cdot 2401\\cdot 1=7203$.\nKiểm tra lại: đếm bằng máy (vét cạn mọi đường đi) cũng được $7203$.⟧\nKết luận: $T=7203$.", "gy": "Chia đỉnh thành các lớp theo số cạnh ít nhất phải đi từ $C$; sau mỗi bước, lớp đổi chẵn – lẻ.", "fig": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"10 -6 240 206\" width=\"240\" height=\"206\" style=\"background:#fff\"><line x1=\"46\" y1=\"172\" x2=\"156\" y2=\"172\" stroke=\"#1F3864\" stroke-width=\"1.5\"/><line x1=\"46\" y1=\"172\" x2=\"96\" y2=\"126\" stroke=\"#1F3864\" stroke-dasharray=\"5 4\" stroke-width=\"1.1\"/><line x1=\"46\" y1=\"172\" x2=\"46\" y2=\"62\" stroke=\"#1F3864\" stroke-width=\"1.5\"/><line x1=\"156\" y1=\"172\" x2=\"206\" y2=\"126\" stroke=\"#1F3864\" stroke-width=\"1.5\"/><line x1=\"156\" y1=\"172\" x2=\"156\" y2=\"62\" stroke=\"#1F3864\" stroke-width=\"1.5\"/><line x1=\"206\" y1=\"126\" x2=\"206\" y2=\"16\" stroke=\"#1F3864\" stroke-width=\"1.5\"/><line x1=\"96\" y1=\"126\" x2=\"206\" y2=\"126\" stroke=\"#1F3864\" stroke-dasharray=\"5 4\" stroke-width=\"1.1\"/><line x1=\"96\" y1=\"126\" x2=\"96\" y2=\"16\" stroke=\"#1F3864\" stroke-dasharray=\"5 4\" stroke-width=\"1.1\"/><line x1=\"46\" y1=\"62\" x2=\"156\" y2=\"62\" stroke=\"#1F3864\" stroke-width=\"1.5\"/><line x1=\"46\" y1=\"62\" x2=\"96\" y2=\"16\" stroke=\"#1F3864\" stroke-width=\"1.5\"/><line x1=\"156\" y1=\"62\" x2=\"206\" y2=\"16\" stroke=\"#1F3864\" stroke-width=\"1.5\"/><line x1=\"96\" y1=\"16\" x2=\"206\" y2=\"16\" stroke=\"#1F3864\" stroke-width=\"1.5\"/><text x=\"36\" y=\"188\" text-anchor=\"end\" font-family=\"Times New Roman,Times,serif\" font-size=\"15\" font-style=\"italic\" fill=\"#1F3864\">A</text><text x=\"164\" y=\"190\" text-anchor=\"start\" font-family=\"Times New Roman,Times,serif\" font-size=\"15\" font-style=\"italic\" fill=\"#1F3864\">B</text><circle cx=\"206\" cy=\"126\" r=\"5\" fill=\"#22D1FD\" stroke=\"#1F3864\" stroke-width=\"1.3\"/><text x=\"216\" y=\"132\" text-anchor=\"start\" font-family=\"Times New Roman,Times,serif\" font-size=\"15\" font-style=\"italic\" fill=\"#1F3864\">C</text><text x=\"88\" y=\"119\" text-anchor=\"end\" font-family=\"Times New Roman,Times,serif\" font-size=\"15\" font-style=\"italic\" fill=\"#1F3864\">D</text><circle cx=\"46\" cy=\"62\" r=\"5.5\" fill=\"#fff\" stroke=\"#C00000\" stroke-width=\"1.6\"/><line x1=\"42.5\" y1=\"58.5\" x2=\"49.5\" y2=\"65.5\" stroke=\"#C00000\" stroke-width=\"1.4\"/><line x1=\"42.5\" y1=\"65.5\" x2=\"49.5\" y2=\"58.5\" stroke=\"#C00000\" stroke-width=\"1.4\"/><text x=\"36\" y=\"66\" text-anchor=\"end\" font-family=\"Times New Roman,Times,serif\" font-size=\"15\" font-style=\"italic\" fill=\"#1F3864\">A′</text><text x=\"164\" y=\"80\" text-anchor=\"start\" font-family=\"Times New Roman,Times,serif\" font-size=\"15\" font-style=\"italic\" fill=\"#1F3864\">B′</text><text x=\"216\" y=\"14\" text-anchor=\"start\" font-family=\"Times New Roman,Times,serif\" font-size=\"15\" font-style=\"italic\" fill=\"#1F3864\">C′</text><text x=\"88\" y=\"12\" text-anchor=\"end\" font-family=\"Times New Roman,Times,serif\" font-size=\"15\" font-style=\"italic\" fill=\"#1F3864\">D′</text></svg>"}]}];
  const G=window.GAME_DE=window.GAME_DE||{};const CHO=window.VGTT_CHO=window.VGTT_CHO||{};const K="10";
  DS.forEach(x=>{const g=r=>mk(x,r);g.tag=x.tag;const c=x.c;
    if(G[K]&&G[K][c])G[K][c].lv[x.lv].push(g);else(CHO[K+"|"+c]=CHO[K+"|"+c]||[]).push({lv:x.lv,g});});
})();
