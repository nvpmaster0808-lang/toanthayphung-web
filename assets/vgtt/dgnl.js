/* Vạn Giới Toán Tiên – HỖN ĐỘN GIỚI (luyện thi đánh giá năng lực)
   Bí cảnh 0: HSA – Tư duy định lượng;  Bí cảnh 1: TSA – Tư duy toán học */
(function () {
  "use strict";
  const { R, RN, P, SH, gcd, F, Fv, M, PL, par, uniq } = window.VGH;
  const C = (n, k) => { if (k < 0 || k > n) return 0; let r = 1; for (let i = 1; i <= k; i++) r = r * (n - k + i) / i; return Math.round(r); };
  const fm = x => String(x).replace(".", ",");
  /* ================= HSA – TƯ DUY ĐỊNH LƯỢNG ================= */
  const L0 = [
    [ // 1. phần trăm
      r => { const g = R(r, 2, 20) * 100, a = P(r, [10, 20, 25, 50]), b = P(r, [10, 20, 25]); const v = g * (100 - a) / 100 * (100 + b) / 100;
        return { t: "num", q: `Một món hàng giá ${M(g)} nghìn đồng, được giảm ${M(a + "\\%")}, sau đó lại tăng ${M(b + "\\%")} so với giá đã giảm. Giá cuối cùng là bao nhiêu nghìn đồng?`, a: v,
          lg: `Bước 1: Sau khi giảm: ${M(g + " \\cdot " + fm((100 - a) / 100) + " = " + g * (100 - a) / 100)}.\nBước 2: Sau khi tăng: ${M(g * (100 - a) / 100 + " \\cdot " + fm((100 + b) / 100) + " = " + fm(v))}.\nKết luận: ${fm(v)} nghìn đồng.` }; },
      r => { const old = R(r, 4, 40) * 5, p = P(r, [10, 20, 30, 40, 60]); const nw = old * (100 + p) / 100;
        return { t: "num", q: `Số học sinh đăng kí CLB Toán năm nay là ${M(nw)}, năm ngoái là ${M(old)}. Số học sinh đã tăng bao nhiêu phần trăm?`, a: p,
          lg: `Bước 1: Mức tăng: ${M(nw + " - " + old + " = " + (nw - old))}.\nBước 2: ${M("\\dfrac{" + (nw - old) + "}{" + old + "} \\cdot 100\\% = " + p + "\\%")}.\nKết luận: ${p}%.` }; }
    ],
    [ // 2. lãi kép
      r => { const A = P(r, [100, 200, 500]), rr = P(r, [10, 20]), n = P(r, [2, 3]); const v = A * (1 + rr / 100) ** n;
        return { t: "num", q: `Gửi ${M(A)} triệu đồng với lãi suất ${M(rr + "\\%")}/năm theo hình thức lãi kép. Sau ${M(n)} năm nhận được bao nhiêu triệu đồng (cả gốc và lãi)?`, a: Math.round(v * 1000) / 1000,
          lg: `Bước 1: ${M("T = A(1 + r)^n")}.\nBước 2: ${M("T = " + A + " \\cdot " + fm(1 + rr / 100) + "^" + n + " = " + fm(Math.round(v * 1000) / 1000))}.\nKết luận: ${fm(Math.round(v * 1000) / 1000)} triệu đồng.` }; },
      r => { const A = P(r, [50, 100, 200]), rr = P(r, [5, 6, 8]), n = R(r, 2, 5); const v = A * rr / 100 * n;
        return { t: "num", q: `Gửi ${M(A)} triệu đồng với lãi suất ${M(rr + "\\%")}/năm theo hình thức **lãi đơn**. Sau ${M(n)} năm, tiền lãi là bao nhiêu triệu đồng?`, a: v,
          lg: `Bước 1: Lãi đơn mỗi năm: ${M(A + " \\cdot " + rr + "\\% = " + fm(A * rr / 100))}.\nBước 2: ${M(n)} năm: ${M(fm(A * rr / 100) + " \\cdot " + n + " = " + fm(v))}.\nKết luận: ${fm(v)} triệu đồng.` }; }
    ],
    [ // 3. chuyển động
      r => { const v1 = R(r, 3, 8) * 10, v2 = R(r, 3, 8) * 10, t = P(r, [1, 2, 3]); const S = (v1 + v2) * t;
        return { t: "num", q: `Hai ô tô xuất phát cùng lúc từ hai thành phố cách nhau ${M(S)} km, đi ngược chiều với vận tốc ${M(v1)} km/h và ${M(v2)} km/h. Sau bao nhiêu giờ hai xe gặp nhau?`, a: t,
          lg: `Bước 1: Mỗi giờ hai xe gần nhau thêm ${M(v1 + " + " + v2 + " = " + (v1 + v2))} km.\nBước 2: ${M("t = \\dfrac{" + S + "}{" + (v1 + v2) + "} = " + t)}.\nKết luận: ${t} giờ.` }; },
      r => { const v = R(r, 10, 30), w = R(r, 2, 5), t1 = R(r, 2, 6); const S = (v + w) * t1; const t2 = Fv(S, v - w);
        return { t: "num", q: `Một ca nô xuôi dòng hết ${M(t1)} giờ trên quãng sông dài ${M(S)} km. Biết vận tốc dòng nước là ${M(w)} km/h. Hỏi ca nô ngược dòng quãng sông đó hết bao nhiêu giờ (ghi phân số dạng a/b nếu cần)?`, a: t2,
          lg: `Bước 1: Vận tốc xuôi dòng: ${M(S + " : " + t1 + " = " + (v + w))} km/h; vận tốc thực: ${M((v + w) + " - " + w + " = " + v)}.\nBước 2: Vận tốc ngược dòng: ${M(v + " - " + w + " = " + (v - w))}.\nBước 3: ${M("t = \\dfrac{" + S + "}{" + (v - w) + "} = " + F(S, v - w))}.\nKết luận: ${M(F(S, v - w))} giờ.` }; }
    ],
    [ // 4. năng suất
      r => { const a = R(r, 2, 12), b = R(r, 2, 12); return { t: "num", q: `Vòi thứ nhất chảy đầy bể trong ${M(a)} giờ, vòi thứ hai trong ${M(b)} giờ. Mở cả hai vòi thì bao lâu đầy bể (giờ, ghi phân số dạng a/b nếu cần)?`, a: Fv(a * b, a + b),
        lg: `Bước 1: Mỗi giờ hai vòi chảy được ${M("\\dfrac1" + a + " + \\dfrac1" + b + " = " + F(a + b, a * b))} bể.\nBước 2: Thời gian: ${M(F(a * b, a + b))} giờ.\nKết luận: ${M(F(a * b, a + b))}.` }; },
      r => { const n = R(r, 4, 12), d = R(r, 6, 20); const m = R(r, 2, n - 1); const v = Fv(n * d, n - m);
        return { t: "num", q: `${M(n)} công nhân làm xong một công việc trong ${M(d)} ngày. Nếu bớt đi ${M(m)} công nhân (năng suất như nhau) thì làm xong trong bao nhiêu ngày (ghi phân số dạng a/b nếu cần)?`, a: v,
          lg: `Bước 1: Khối lượng công việc: ${M(n + " \\cdot " + d + " = " + n * d)} ngày công.\nBước 2: Còn ${n - m} công nhân: ${M("\\dfrac{" + n * d + "}{" + (n - m) + "} = " + F(n * d, n - m))} ngày.\nKết luận: ${M(F(n * d, n - m))}.` }; }
    ],
    [ // 5. trung bình cộng
      r => { const n = R(r, 4, 9), avg = R(r, 5, 8), x = R(r, 0, 10); const nw = Fv(n * avg + x, n + 1);
        return { t: "num", q: `Điểm trung bình ${M(n)} bài kiểm tra của An là ${M(avg)}. Bài thứ ${M(n + 1)} An được ${M(x)} điểm. Điểm trung bình mới là bao nhiêu (ghi phân số dạng a/b nếu cần)?`, a: nw,
          lg: `Bước 1: Tổng điểm ${n} bài: ${M(n + " \\cdot " + avg + " = " + n * avg)}.\nBước 2: ${M("\\dfrac{" + n * avg + " + " + x + "}{" + (n + 1) + "} = " + F(n * avg + x, n + 1))}.\nKết luận: ${M(F(n * avg + x, n + 1))}.` }; },
      r => { const n = P(r, [3, 5, 7]), avg = R(r, 4, 6), tg = avg + 0.5; const need = tg * (n + 1) - n * avg;
        return { t: "num", q: `Điểm trung bình ${M(n)} bài của Bình là ${M(avg)}. Bài tiếp theo Bình cần bao nhiêu điểm để điểm trung bình tăng lên ${M(fm(tg))}?`, a: need,
          lg: `Bước 1: Tổng cần đạt: ${M(fm(tg) + " \\cdot " + (n + 1) + " = " + tg * (n + 1))}.\nBước 2: Tổng hiện có: ${M(n * avg)}.\nBước 3: ${M(tg * (n + 1) + " - " + n * avg + " = " + need)}.\nKết luận: ${need} điểm.` }; }
    ],
    [ // 6. trung vị, mốt
      r => { const n = P(r, [5, 7, 9]); const xs = Array.from({ length: n }, () => R(r, 1, 30)); const s = xs.slice().sort((a, b) => a - b);
        return { t: "num", q: `Tìm trung vị của mẫu số liệu: ${M(xs.join(";\\ "))}.`, a: s[(n - 1) / 2],
          lg: `Bước 1: Sắp xếp tăng dần: ${M(s.join(";\\ "))}.\nBước 2: Có ${n} giá trị (lẻ), trung vị là số đứng thứ ${(n + 1) / 2}.\nKết luận: ${s[(n - 1) / 2]}.` }; },
      r => { const n = P(r, [6, 8]); const xs = Array.from({ length: n }, () => R(r, 1, 20)); const s = xs.slice().sort((a, b) => a - b); const me = Fv(s[n / 2 - 1] + s[n / 2], 2);
        return { t: "num", q: `Tìm trung vị của mẫu số liệu: ${M(xs.join(";\\ "))} (ghi phân số dạng a/b nếu cần).`, a: me,
          lg: `Bước 1: Sắp xếp: ${M(s.join(";\\ "))}.\nBước 2: Số giá trị chẵn: trung vị là trung bình hai số ở giữa: ${M("\\dfrac{" + s[n / 2 - 1] + " + " + s[n / 2] + "}{2} = " + F(s[n / 2 - 1] + s[n / 2], 2))}.\nKết luận: ${M(F(s[n / 2 - 1] + s[n / 2], 2))}.` }; }
    ],
    [ // 7. xác suất
      r => { const a = R(r, 2, 7), b = R(r, 2, 7); const tot = C(a + b, 2); return { t: "num", q: `Hộp có ${M(a)} bi đỏ và ${M(b)} bi xanh. Lấy ngẫu nhiên 2 bi. Tính xác suất được 2 bi **cùng màu** (ghi phân số dạng a/b).`, a: Fv(C(a, 2) + C(b, 2), tot),
        lg: `Bước 1: ${M("n(\\Omega) = C_{" + (a + b) + "}^2 = " + tot)}.\nBước 2: Cùng màu: ${M("C_{" + a + "}^2 + C_{" + b + "}^2 = " + (C(a, 2) + C(b, 2)))}.\nBước 3: ${M("P = \\dfrac{" + (C(a, 2) + C(b, 2)) + "}{" + tot + "} = " + F(C(a, 2) + C(b, 2), tot))}.\nKết luận: ${M(F(C(a, 2) + C(b, 2), tot))}.` }; },
      r => { const s = R(r, 3, 11); let c = 0; for (let i = 1; i <= 6; i++) for (let j = 1; j <= 6; j++) if (i + j === s) c++;
        return { t: "num", q: `Gieo hai con xúc xắc cân đối. Tính xác suất tổng số chấm bằng ${M(s)} (ghi phân số dạng a/b).`, a: Fv(c, 36),
          lg: `Bước 1: ${M("n(\\Omega) = 36")}.\nBước 2: Các cặp có tổng ${s}: ${(() => { const o = []; for (let i = 1; i <= 6; i++) for (let j = 1; j <= 6; j++) if (i + j === s) o.push("(" + i + "; " + j + ")"); return o.join(", "); })()} – có ${c} cặp.\nKết luận: ${M("P = \\dfrac{" + c + "}{36} = " + F(c, 36))}.` }; }
    ],
    [ // 8. dãy quy luật
      r => { const a = RN(r, -5, 10), d = R(r, 1, 5), e = R(r, 1, 3); const t = [0, 1, 2, 3, 4, 5].map(k => a + d * k + e * k * (k - 1) / 2);
        return { t: "num", q: `Tìm số tiếp theo của dãy: ${M(t.slice(0, 5).join(";\\ ") + ";\\ \\ldots")}`, a: t[5],
          lg: `Bước 1: Hiệu liên tiếp: ${[1, 2, 3, 4].map(k => t[k] - t[k - 1]).join("; ")} – tăng đều ${e}.\nBước 2: Hiệu tiếp theo: ${t[5] - t[4]}.\nBước 3: ${M(t[4] + " + " + (t[5] - t[4]) + " = " + t[5])}.\nKết luận: ${t[5]}.` }; },
      r => { const a = R(r, 1, 5), q = P(r, [2, 3]), b = R(r, 0, 3); const t = [a]; for (let i = 1; i < 6; i++) t.push(t[i - 1] * q + b);
        return { t: "num", q: `Tìm số tiếp theo của dãy: ${M(t.slice(0, 5).join(";\\ ") + ";\\ \\ldots")}`, a: t[5],
          lg: `Bước 1: Quy luật: mỗi số bằng số trước nhân ${q}${b ? " rồi cộng " + b : ""}.\nBước 2: ${M(t[4] + " \\cdot " + q + (b ? " + " + b : "") + " = " + t[5])}.\nKết luận: ${t[5]}.` }; }
    ],
    [ // 9. hỗn hợp, nồng độ
      r => { const m1 = R(r, 1, 6) * 100, c1 = P(r, [10, 20, 30]), m2 = R(r, 1, 6) * 100, c2 = P(r, [40, 50, 60]); const v = Fv(m1 * c1 + m2 * c2, m1 + m2);
        return { t: "num", q: `Trộn ${M(m1)} g dung dịch muối nồng độ ${M(c1 + "\\%")} với ${M(m2)} g dung dịch muối nồng độ ${M(c2 + "\\%")}. Nồng độ dung dịch mới là bao nhiêu phần trăm (ghi phân số dạng a/b nếu cần)?`, a: v,
          lg: `Bước 1: Lượng muối: ${M(m1 + " \\cdot " + c1 + "\\% + " + m2 + " \\cdot " + c2 + "\\% = " + fm((m1 * c1 + m2 * c2) / 100))} g.\nBước 2: Nồng độ: ${M("\\dfrac{" + fm((m1 * c1 + m2 * c2) / 100) + "}{" + (m1 + m2) + "} \\cdot 100\\% = " + F(m1 * c1 + m2 * c2, m1 + m2) + "\\%")}.\nKết luận: ${M(F(m1 * c1 + m2 * c2, m1 + m2))}%.` }; },
      r => { const m = R(r, 2, 10) * 100, c = P(r, [20, 25, 40, 50]), c2 = P(r, [5, 10]); const w = m * c / c2 - m;
        return { t: "num", q: `Cần thêm bao nhiêu gam nước vào ${M(m)} g dung dịch đường ${M(c + "\\%")} để được dung dịch ${M(c2 + "\\%")}?`, a: w,
          lg: `Bước 1: Lượng đường không đổi: ${M(m + " \\cdot " + c + "\\% = " + m * c / 100)} g.\nBước 2: Khối lượng dung dịch mới: ${M(m * c / 100 + " : " + c2 + "\\% = " + m * c / c2)} g.\nBước 3: Nước thêm: ${M(m * c / c2 + " - " + m + " = " + w)} g.\nKết luận: ${w} g.` }; }
    ],
    [ // 10. tối ưu thực tế (điểm 10)
      r => { const L = R(r, 2, 30) * 4; return { t: "num", q: `Với ${M(L)} m lưới, rào một mảnh vườn hình chữ nhật. Diện tích lớn nhất rào được là bao nhiêu ${M("m^2")}?`, a: (L / 4) ** 2,
        lg: `Bước 1: Nửa chu vi ${M(L / 2)} m; gọi hai cạnh là ${M("x")} và ${M(L / 2 + " - x")}.\nBước 2: ${M("S = x(" + L / 2 + " - x) \\le \\left(\\dfrac{" + L / 2 + "}{2}\\right)^2 = " + (L / 4) ** 2)}, dấu bằng khi hình vuông cạnh ${L / 4} m.\nKết luận: ${(L / 4) ** 2} ${M("m^2")}.` }; },
      r => { const L = R(r, 5, 40) * 4; return { t: "num", q: `Rào một mảnh đất hình chữ nhật sát bờ sông (cạnh giáp sông không cần rào) bằng ${M(L)} m lưới. Diện tích lớn nhất là bao nhiêu ${M("m^2")}?`, a: L * L / 8,
        lg: `Bước 1: Gọi cạnh vuông góc bờ sông là ${M("x")}, cạnh song song là ${M(L + " - 2x")}.\nBước 2: ${M("S = x(" + L + " - 2x) = \\dfrac12 \\cdot 2x(" + L + " - 2x) \\le \\dfrac12 \\left(\\dfrac{" + L + "}{2}\\right)^2 = " + L * L / 8)}.\nBước 3: Dấu bằng khi ${M("x = " + L / 4)}.\nKết luận: ${L * L / 8} ${M("m^2")}.` }; }
    ]
  ];
  const BAO0 = ["Tăng $a\\%$ rồi giảm $b\\%$: nhân $(1 + a\\%)(1 - b\\%)$ – không phải cộng trừ phần trăm",
    "Lãi kép $T = A(1 + r)^n$; lãi đơn: tiền lãi $= A \\cdot r \\cdot n$",
    "Hai đối tượng ngược chiều: $t = \\dfrac{S}{v_1 + v_2}$; xuôi dòng $= v + v_n$, ngược dòng $= v - v_n$",
    "Công việc chung: cộng năng suất $\\dfrac1a + \\dfrac1b$",
    "Chu vi cố định, diện tích lớn nhất khi là hình vuông"];

  /* ================= TSA – TƯ DUY TOÁN HỌC ================= */
  const L1 = [
    [ // 1. logarit
      r => { const a = P(r, [2, 3, 5]), m = R(r, 2, 6), n = R(r, 1, 4); return { t: "num", q: `Tính ${M("\\log_{" + a ** n + "} " + a ** m)} (ghi phân số dạng a/b nếu cần).`, a: Fv(m, n),
        lg: `Bước 1: ${M(a ** m + " = " + a + "^{" + m + "},\\ " + a ** n + " = " + a + "^{" + n + "}")}.\nBước 2: ${M("\\log_{a^n} a^m = \\dfrac mn = " + F(m, n))}.\nKết luận: ${M(F(m, n))}.` }; },
      r => { const a = P(r, [2, 3]), x = R(r, 1, 5), y = R(r, 1, 5); return { t: "num", q: `Tính ${M("\\log_{" + a + "} " + a ** x * 3 + " - \\log_{" + a + "} 3 + \\log_{" + a + "} " + a ** y)}.`, a: x + y,
        lg: `Bước 1: ${M("\\log_a b - \\log_a c = \\log_a \\dfrac bc")}: ${M("\\log_{" + a + "} \\dfrac{" + a ** x * 3 + "}{3} = \\log_{" + a + "} " + a ** x + " = " + x)}.\nBước 2: ${M("\\log_{" + a + "} " + a ** y + " = " + y)}.\nKết luận: ${M(x + " + " + y + " = " + (x + y))}.` }; }
    ],
    [ // 2. phương trình mũ
      r => { const a = P(r, [2, 3, 5]), p = R(r, 1, 4), q = RN(r, -5, 5), c = R(r, 1, 6); return { t: "num", q: `Giải phương trình ${M(a + "^{" + PL([[p, "x"], [q, ""]]) + "} = " + a ** c)} (ghi phân số dạng a/b nếu cần).`, a: Fv(c - q, p),
        lg: `Bước 1: ${M(a ** c + " = " + a + "^{" + c + "}")}, đưa về cùng cơ số: ${M(PL([[p, "x"], [q, ""]]) + " = " + c)}.\nBước 2: ${M("x = " + F(c - q, p))}.\nKết luận: ${M("x = " + F(c - q, p))}.` }; },
      r => { const a = P(r, [2, 3]), x1 = R(r, 0, 3), x2 = R(r, x1 + 1, 4); const S = a ** x1 + a ** x2, Pp = a ** (x1 + x2);
        return { t: "num", q: `Tính tổng các nghiệm của phương trình ${M(a + "^{2x} - " + S + " \\cdot " + a + "^x + " + Pp + " = 0")}.`, a: x1 + x2,
          lg: `Bước 1: Đặt ${M("t = " + a + "^x > 0")}: ${M("t^2 - " + S + "t + " + Pp + " = 0 \\Leftrightarrow t = " + a ** x1 + " \\lor t = " + a ** x2)}.\nBước 2: ${M("x = " + x1)} hoặc ${M("x = " + x2)}.\nKết luận: ${x1 + x2}.` }; }
    ],
    [ // 3. đạo hàm
      r => { const a = RN(r, -3, 3) || 1, b = RN(r, -5, 5), c = RN(r, -5, 5), x0 = RN(r, -3, 3); return { t: "num", q: `Cho ${M("f(x) = " + PL([[a, "x^3"], [b, "x^2"], [c, "x"], [RN(r, -9, 9), ""]]))}. Tính ${M("f'(" + x0 + ")")}.`, a: 3 * a * x0 * x0 + 2 * b * x0 + c,
        lg: `Bước 1: ${M("f'(x) = " + PL([[3 * a, "x^2"], [2 * b, "x"], [c, ""]]))}.\nBước 2: ${M("f'(" + x0 + ") = " + (3 * a * x0 * x0 + 2 * b * x0 + c))}.\nKết luận: ${3 * a * x0 * x0 + 2 * b * x0 + c}.` }; },
      r => { const a = R(r, 1, 3), b = RN(r, -6, 6), t = R(r, 1, 6); return { t: "num", q: `Một vật chuyển động theo phương trình ${M("s(t) = " + PL([[a, "t^3"], [b, "t^2"]]) + "")} (m, t tính bằng giây). Tính vận tốc tại ${M("t = " + t)} s (m/s).`, a: 3 * a * t * t + 2 * b * t,
        lg: `Bước 1: ${M("v(t) = s'(t) = " + PL([[3 * a, "t^2"], [2 * b, "t"]]))}.\nBước 2: ${M("v(" + t + ") = " + (3 * a * t * t + 2 * b * t))}.\nKết luận: ${3 * a * t * t + 2 * b * t} m/s.` }; }
    ],
    [ // 4. cực trị
      r => { const a = R(r, 1, 4); return { t: "num", q: `Tìm giá trị cực đại của hàm số ${M("y = x^3 - " + 3 * a * a + "x")}.`, a: 2 * a ** 3,
        lg: `Bước 1: ${M("y' = 3x^2 - " + 3 * a * a + " = 0 \\Leftrightarrow x = \\pm " + a)}.\nBước 2: ${M("y'")} đổi dấu từ dương sang âm tại ${M("x = -" + a)}, nên đạt cực đại tại đó.\nBước 3: ${M("y(-" + a + ") = " + -(a ** 3) + " + " + 3 * a ** 3 + " = " + 2 * a ** 3)}.\nKết luận: ${2 * a ** 3}.` }; },
      r => { const p = RN(r, -5, 5), q = RN(r, -9, 9); return { t: "num", q: `Hàm số ${M("y = x^2 " + (t => t === "0" ? "" : t[0] === "-" ? "- " + t.slice(1) : "+ " + t)(PL([[-2 * p, "x"], [q, ""]])))} đạt giá trị nhỏ nhất bằng bao nhiêu?`, a: q - p * p,
        lg: `Bước 1: Đỉnh parabol tại ${M("x = " + p)}.\nBước 2: ${M("y_{\\min} = y(" + p + ") = " + (q - p * p))}.\nKết luận: ${q - p * p}.` }; }
    ],
    [ // 5. GTLN – GTNN trên đoạn
      r => { const a = R(r, 1, 3); const lo = -a - R(r, 1, 2), hi = a + R(r, 0, 2); const f = x => x ** 3 - 3 * a * a * x; const vals = [lo, -a, a, hi].map(f); const mx = Math.max(...vals);
        return { t: "num", q: `Tìm giá trị lớn nhất của ${M("f(x) = x^3 - " + 3 * a * a + "x")} trên đoạn ${M("[" + lo + "; " + hi + "]")}.`, a: mx,
          lg: `Bước 1: ${M("f'(x) = 0 \\Leftrightarrow x = \\pm " + a)} (đều thuộc đoạn).\nBước 2: ${M("f(" + lo + ") = " + vals[0] + ",\\ f(-" + a + ") = " + vals[1] + ",\\ f(" + a + ") = " + vals[2] + ",\\ f(" + hi + ") = " + vals[3])}.\nKết luận: ${M("\\max = " + mx)}.` }; },
      r => { const p = RN(r, -4, 4), q = RN(r, -9, 9); const lo = p - R(r, 1, 3), hi = p + R(r, 1, 4); const f = x => (x - p) ** 2 + q; const mx = Math.max(f(lo), f(hi));
        return { t: "num", q: `Tìm giá trị lớn nhất của ${M("f(x) = (x " + (p < 0 ? "+ " + -p : "- " + p) + ")^2 " + (q < 0 ? "- " + -q : "+ " + q))} trên đoạn ${M("[" + lo + "; " + hi + "]")}.`.replace("(x - 0)", "x"), a: mx,
          lg: `Bước 1: Đỉnh ${M("x = " + p)} nằm trong đoạn; GTLN đạt tại một đầu mút.\nBước 2: ${M("f(" + lo + ") = " + f(lo) + ",\\ f(" + hi + ") = " + f(hi))}.\nKết luận: ${M("\\max = " + mx)}.` }; }
    ],
    [ // 6. tích phân
      r => { const a = RN(r, -4, 4) || 2, b = RN(r, -6, 6), k = R(r, 1, 4); return { t: "num", q: `Tính ${M("\\displaystyle\\int_0^{" + k + "} (" + PL([[a, "x"], [b, ""]]) + ")\\,dx")} (ghi phân số dạng a/b nếu cần).`, a: Fv(a * k * k + 2 * b * k, 2),
        lg: `Bước 1: Nguyên hàm: ${M(F(a, 2) + "x^2 " + (b < 0 ? "- " + -b : "+ " + b) + "x")}.\nBước 2: ${M("\\left.\\left(" + F(a, 2) + "x^2 " + (b < 0 ? "- " + -b : "+ " + b) + "x\\right)\\right|_0^{" + k + "} = " + F(a * k * k + 2 * b * k, 2))}.\nKết luận: ${M(F(a * k * k + 2 * b * k, 2))}.` }; },
      r => { const k = R(r, 1, 3), a = R(r, 1, 3); return { t: "num", q: `Tính diện tích hình phẳng giới hạn bởi ${M("y = " + (a === 1 ? "" : a) + "x^2")}, trục hoành và hai đường ${M("x = 0, x = " + k)} (ghi phân số dạng a/b nếu cần).`, a: Fv(a * k ** 3, 3),
        lg: `Bước 1: ${M("S = \\displaystyle\\int_0^{" + k + "} " + (a === 1 ? "" : a) + "x^2\\,dx = \\left." + F(a, 3) + "x^3\\right|_0^{" + k + "}")}.\nKết luận: ${M("S = " + F(a * k ** 3, 3))}.` }; }
    ],
    [ // 7. xác suất độc lập
      r => { const p = P(r, [[1, 2], [2, 3], [3, 4], [3, 5], [4, 5]]), q = P(r, [[1, 2], [1, 3], [2, 5], [3, 4]]); const n = (p[1] - p[0]) * (q[1] - q[0]), d = p[1] * q[1]; const v = Fv(d - n, d);
        return { t: "num", q: `Hai xạ thủ bắn độc lập vào một bia, xác suất trúng lần lượt là ${M("\\dfrac{" + p[0] + "}{" + p[1] + "}")} và ${M("\\dfrac{" + q[0] + "}{" + q[1] + "}")}. Tính xác suất bia bị trúng ít nhất một viên (ghi phân số dạng a/b).`, a: v,
          lg: `Bước 1: Xác suất cả hai trượt: ${M("\\dfrac{" + (p[1] - p[0]) + "}{" + p[1] + "} \\cdot \\dfrac{" + (q[1] - q[0]) + "}{" + q[1] + "} = " + F(n, d))}.\nBước 2: ${M("P = 1 - " + F(n, d) + " = " + F(d - n, d))}.\nKết luận: ${M(F(d - n, d))}.` }; },
      r => { const nA = R(r, 20, 60), nB = R(r, 10, nA - 5), nAB = R(r, 3, nB - 2); return { t: "num", q: `Trong ${M(100)} học sinh có ${M(nA)} bạn thích bóng đá (A), ${M(nB)} bạn thích bóng rổ (B), ${M(nAB)} bạn thích cả hai. Chọn ngẫu nhiên một bạn **thích bóng đá**. Tính xác suất bạn đó cũng thích bóng rổ (ghi phân số dạng a/b).`, a: Fv(nAB, nA),
        lg: `Bước 1: Xác suất có điều kiện: ${M("P(B \\mid A) = \\dfrac{n(A \\cap B)}{n(A)}")}.\nBước 2: ${M("\\dfrac{" + nAB + "}{" + nA + "} = " + F(nAB, nA))}.\nKết luận: ${M(F(nAB, nA))}.` }; }
    ],
    [ // 8. thể tích
      r => { const a = R(r, 2, 9), h = R(r, 2, 12) * 3; return { t: "num", q: `Tính thể tích khối chóp có đáy là hình vuông cạnh ${M(a)} và chiều cao ${M(h)}.`, a: a * a * h / 3,
        lg: `Bước 1: ${M("V = \\dfrac13 S_{\\text{đáy}} \\cdot h = \\dfrac13 \\cdot " + a * a + " \\cdot " + h)}.\nKết luận: ${M("V = " + a * a * h / 3)}.` }; },
      r => { const a = R(r, 1, 6) * 2; return { t: "num", q: `Một khối lập phương có đường chéo bằng ${M(a + "\\sqrt3")}. Tính thể tích khối lập phương.`, a: a ** 3,
        lg: `Bước 1: Đường chéo lập phương cạnh ${M("x")} là ${M("x\\sqrt3")}, nên ${M("x = " + a)}.\nBước 2: ${M("V = " + a + "^3 = " + a ** 3)}.\nKết luận: ${a ** 3}.` }; }
    ],
    [ // 9. tăng trưởng
      r => { const N0 = P(r, [100, 200, 500, 1000]), T = P(r, [2, 3, 4, 5]), k = R(r, 2, 5); return { t: "num", q: `Một quần thể vi khuẩn ban đầu có ${M(N0)} con, cứ ${M(T)} giờ số lượng tăng gấp đôi. Sau ${M(k * T)} giờ có bao nhiêu con?`, a: N0 * 2 ** k,
        lg: `Bước 1: Số lần nhân đôi: ${M(k * T + " : " + T + " = " + k)}.\nBước 2: ${M(N0 + " \\cdot 2^{" + k + "} = " + N0 * 2 ** k)}.\nKết luận: ${N0 * 2 ** k} con.` }; },
      r => { const m0 = P(r, [64, 128, 256, 512]), T = P(r, [5, 8, 10, 30]), k = R(r, 2, 5); return { t: "num", q: `Một chất phóng xạ có chu kì bán rã ${M(T)} năm. Từ ${M(m0)} g ban đầu, sau ${M(k * T)} năm còn lại bao nhiêu gam?`, a: m0 / 2 ** k,
        lg: `Bước 1: Số chu kì: ${k}.\nBước 2: ${M("m = " + m0 + " \\cdot \\left(\\dfrac12\\right)^{" + k + "} = " + m0 / 2 ** k)}.\nKết luận: ${m0 / 2 ** k} g.` }; }
    ],
    [ // 10. tối ưu (điểm 10)
      r => { const k = R(r, 1, 5); const a = 6 * k; return { t: "num", q: `Từ một tấm tôn hình vuông cạnh ${M(a)} dm, cắt bỏ ở bốn góc bốn hình vuông bằng nhau cạnh ${M("x")} rồi gập thành hộp không nắp. Thể tích lớn nhất của hộp là bao nhiêu ${M("\\text{dm}^3")}?`, a: 16 * k ** 3,
        lg: `Bước 1: ${M("V(x) = x(" + a + " - 2x)^2")} với ${M("0 < x < " + a / 2)}.\nBước 2: ${M("V'(x) = (" + a + " - 2x)(" + a + " - 6x) = 0 \\Rightarrow x = " + k)} (loại ${M("x = " + a / 2)}).\nBước 3: ${M("V(" + k + ") = " + k + " \\cdot " + 4 * k + "^2 = " + 16 * k ** 3)}.\nKết luận: ${16 * k ** 3} ${M("\\text{dm}^3")}.` }; },
      r => { const c = P(r, [100, 200, 300]), p = R(r, 2, 6) * 10; // doanh thu: giá x, bán (c - x) sản phẩm → max tại x = c/2
        return { t: "num", q: `Một cửa hàng nhận thấy nếu bán với giá ${M("x")} nghìn đồng/sản phẩm thì bán được ${M(c + " - x")} sản phẩm mỗi ngày. Doanh thu lớn nhất mỗi ngày là bao nhiêu nghìn đồng?`, a: c * c / 4,
          lg: `Bước 1: Doanh thu ${M("D(x) = x(" + c + " - x)")}.\nBước 2: ${M("D'(x) = " + c + " - 2x = 0 \\Rightarrow x = " + c / 2)}.\nBước 3: ${M("D(" + c / 2 + ") = " + c / 2 + " \\cdot " + c / 2 + " = " + c * c / 4)}.\nKết luận: ${c * c / 4} nghìn đồng.` }; }
    ]
  ];
  const BAO1 = ["$\\log_{a^n} a^m = \\dfrac mn$; $\\log_a b - \\log_a c = \\log_a \\dfrac bc$",
    "$a^{f(x)} = a^c \\Leftrightarrow f(x) = c$; đặt $t = a^x > 0$ cho phương trình bậc hai theo $a^x$",
    "Vận tốc $v(t) = s'(t)$; GTLN trên đoạn: so sánh giá trị tại điểm tới hạn và đầu mút",
    "Ít nhất một lần: $P = 1 - P(\\text{không lần nào})$; $P(B \\mid A) = \\dfrac{n(A \\cap B)}{n(A)}$",
    "Hộp không nắp từ tấm cạnh $a$: thể tích lớn nhất khi $x = \\dfrac a6$"];
  const G = window.GAME_DE = window.GAME_DE || {};
  G.dgnl = Object.assign(G.dgnl || {}, { 0: { ten: "HSA – Tư duy định lượng", lv: L0, bao: BAO0 }, 1: { ten: "TSA – Tư duy toán học", lv: L1, bao: BAO1 } });
})();
/* =====================================================================
   Vạn Giới Toán Tiên – HỖN ĐỘN GIỚI · bí cảnh 2: V-ACT (ĐGNL ĐHQG TP.HCM) · bí cảnh 3: SPT (ĐGNL ĐHSP Hà Nội)
   Web bản 95 (26/11/2026). Mỗi cảnh giới 2 mẫu, mỗi mẫu tự đổi số; lời giải 2 tầng (bấm 📖 Xem chi tiết).
   SPT cảnh giới 7–10 là PHẦN TỰ LUẬN: trong game em điền đáp số; em nên làm lại lời giải tự luận đầy đủ ra vở.
   ===================================================================== */
(function () {
  "use strict";
  const { R, P, SH, gcd, F, Fv, M } = window.VGH;
  const fm = x => String(Math.round(x * 1e6) / 1e6).replace(".", ",");
  const C = (n, k) => { if (k < 0 || k > n) return 0; let r = 1; for (let i = 1; i <= k; i++) r = r * (n - k + i) / i; return Math.round(r); };
  const A = (n, k) => { let r = 1; for (let i = 0; i < k; i++) r *= n - i; return r; };
  const S = (ngan, ct, dt, lam, them) => ngan + " ⟦Công thức dùng: " + ct + "\nDùng thế nào: " + dt + "\nLàm chi tiết:\n" + lam.map(x => "• " + x).join("\n") + (them ? "\n" + them : "") + "⟧";
  const LG = (pt, steps, kl) => "Phân tích: " + pt + "\n" + steps.map((s, i) => "Bước " + (i + 1) + ": " + s).join("\n") + "\nKết luận: " + kl;
  const sg = x => (x < 0 ? "- " + (-x) : "+ " + x);
  const par = x => (x < 0 ? "(" + x + ")" : String(x));
  const TL = "✍️ **Tự luận SPT – điền đáp số.** Em làm lời giải tự luận đầy đủ ra vở, rồi điền đáp số vào đây.\n";

  /* ======================= V-ACT ======================= */
  const V = [
    [ // 1. tập hợp – biểu đồ Ven
      r => { const n = R(r, 35, 48), c = R(r, 4, 12), a = c + R(r, 6, 16), b = c + R(r, 5, 14); if (a + b - c > n) return V[0][0](r); const k = n - (a + b - c);
        return { t: "num", c: { n, a, b, c }, q: `Lớp 12A có ${M(n)} học sinh, trong đó ${M(a)} em thích môn Toán, ${M(b)} em thích môn Văn và ${M(c)} em thích cả hai môn. Có bao nhiêu học sinh không thích môn nào trong hai môn đó?`, a: k,
          lg: LG("Đếm số em thích ít nhất một môn bằng công thức hợp hai tập hợp, rồi lấy cả lớp trừ đi.", [
            S(`Số em thích ít nhất một môn: ${M(`${a} + ${b} - ${c} = ${a + b - c}`)}.`, `$n(A \\cup B) = n(A) + n(B) - n(A \\cap B)$.`, `A là tập em thích Toán, B là tập em thích Văn; ${c} em thích cả hai bị đếm 2 lần nên phải trừ 1 lần.`,
              [`$n(A) = ${a}$, $n(B) = ${b}$, $n(A \\cap B) = ${c}$.`, `$n(A \\cup B) = ${a} + ${b} - ${c} = ${a + b - c}$.`], `Lỗi hay gặp: cộng ${a} + ${b} mà quên trừ phần chung.`),
            S(`Không thích môn nào: ${M(`${n} - ${a + b - c} = ${k}`)}.`, `Số phần tử phần bù: $n(\\overline{A \\cup B}) = n - n(A \\cup B)$.`, `Lấy tổng số học sinh trừ số em thích ít nhất một môn.`, [`$${n} - ${a + b - c} = ${k}$.`])
          ], `${k} học sinh.`) }; },
      r => { const a = R(r, -6, 3), k = R(r, 5, 9), b = a + R(r, 1, k - 2), h = R(r, 4, 9); const lo = Math.max(a, b + 1), hi = Math.min(a + k, b + h - 1); const n = hi - lo + 1;
        return { t: "num", c: { a, k, b, h }, q: `Cho ${M(`A = [${a}; ${a + k}]`)} và ${M(`B = (${b}; ${b + h})`)}. Tập hợp ${M("A \\cap B")} có bao nhiêu số nguyên?`, a: n,
          lg: LG("Giao của hai khoảng là phần chung trên trục số; chú ý đầu mút ngoặc vuông (lấy) và ngoặc tròn (không lấy).", [
            S(`${M(`A \\cap B = (${b}; ${a + k}]`)}${a + k >= b + h ? "" : ""}.`.replace(`(${b}; ${a + k}]`, (a + k < b + h ? `(${b}; ${a + k}]` : `(${b}; ${b + h})`)), `$x \\in A \\cap B$ khi $x \\in A$ và $x \\in B$.`, `Biểu diễn A, B trên trục số rồi lấy phần chung; đầu trái lấy số lớn hơn, đầu phải lấy số nhỏ hơn.`,
              [`Đầu trái: so sánh ${a} (lấy) và ${b} (không lấy); vì ${b} ≥ ${a} nên đầu trái là ${b}, không lấy.`, `Đầu phải: so sánh ${a + k} (lấy) và ${b + h} (không lấy); chọn số nhỏ hơn.`]),
            S(`Các số nguyên từ ${lo} đến ${hi}: có ${M(`${hi} - ${lo} + 1 = ${n}`)} số.`, `Số số nguyên từ $m$ đến $n$ $(m \\le n)$ là $n - m + 1$.`, `Liệt kê đầu và cuối của dãy số nguyên thuộc giao.`, [`Số nguyên nhỏ nhất: ${lo}; lớn nhất: ${hi}.`, `$${hi} - ${par(lo)} + 1 = ${n}$.`])
          ], `${n} số nguyên.`) }; }
    ],
    [ // 2. dãy số
      r => { const u1 = R(r, -5, 12), d = R(r, 2, 7), n = R(r, 12, 30), un = u1 + (n - 1) * d, Sn = n * (u1 + un) / 2;
        return { t: "num", c: { u1, d, n }, q: `Cấp số cộng có ${M("u_1 = " + u1)} và công sai ${M("d = " + d)}. Tính tổng ${M(n)} số hạng đầu ${M("S_{" + n + "}")}.`, a: Sn,
          lg: LG("Tìm số hạng thứ n rồi dùng công thức tổng của cấp số cộng.", [
            S(`${M(`u_{${n}} = ${u1} + ${n - 1} \\cdot ${d} = ${un}`)}.`, `$u_n = u_1 + (n - 1)d$.`, `Thay $u_1 = ${u1}$, $d = ${d}$, $n = ${n}$.`, [`$(n - 1)d = ${n - 1} \\cdot ${d} = ${(n - 1) * d}$.`, `$u_{${n}} = ${u1} + ${(n - 1) * d} = ${un}$.`]),
            S(`${M(`S_{${n}} = \\dfrac{${n}(${u1} + ${un})}{2} = ${Sn}`)}.`, `$S_n = \\dfrac{n(u_1 + u_n)}{2}$.`, `Lấy số số hạng nhân tổng số hạng đầu và cuối, chia 2.`, [`$u_1 + u_n = ${u1 + un}$.`, `$${n} \\cdot ${u1 + un} = ${n * (u1 + un)}$; chia 2 được $${Sn}$.`])
          ], `${M("S_{" + n + "} = " + Sn)}.`) }; },
      r => { const u1 = P(r, [1, 2, 3, 5, -2]), q = P(r, [2, 3, -2]), n = R(r, 5, 8), un = u1 * q ** (n - 1);
        return { t: "num", c: { u1, q, n }, q: `Cấp số nhân có ${M("u_1 = " + u1)} và công bội ${M("q = " + q)}. Tìm ${M("u_{" + n + "}")}.`, a: un,
          lg: LG("Dùng công thức số hạng tổng quát của cấp số nhân.", [
            S(`${M(`u_{${n}} = u_1 q^{${n - 1}} = ${u1} \\cdot ${par(q)}^{${n - 1}}`)}.`, `$u_n = u_1 \\cdot q^{n-1}$.`, `Số mũ là $n - 1 = ${n - 1}$, không phải $n$.`, [`$n - 1 = ${n - 1}$.`], `Lỗi hay gặp: viết $q^n$ thay vì $q^{n-1}$.`),
            S(`${M(`${par(q)}^{${n - 1}} = ${q ** (n - 1)}`)}, nên ${M(`u_{${n}} = ${un}`)}.`, `Luỹ thừa số âm: mũ chẵn ra số dương, mũ lẻ ra số âm.`, `Tính luỹ thừa trước rồi nhân với $u_1$.`, [`$${par(q)}^{${n - 1}} = ${q ** (n - 1)}$.`, `$${u1} \\cdot ${par(q ** (n - 1))} = ${un}$.`])
          ], `${M("u_{" + n + "} = " + un)}.`) }; }
    ],
    [ // 3. mũ – lôgarit
      r => { const k = P(r, [2, 3, 5]), x0 = R(r, -3, 6), p = R(r, 1, 7), q = 2 * x0 - p;
        return { t: "num", c: { k, p, q }, q: `Nghiệm của phương trình ${M(`${k}^{2x - ${p}} = ${k}^{${q}}`)} là`, a: x0,
          lg: LG("Hai luỹ thừa cùng cơ số bằng nhau thì số mũ bằng nhau.", [
            S(`${M(`2x - ${p} = ${q}`)}.`, `$a^{u} = a^{v} \\Leftrightarrow u = v$ $(0 < a \\ne 1)$.`, `Cơ số hai vế đều là ${k} nên cho hai số mũ bằng nhau.`, [`Số mũ vế trái: $2x - ${p}$; vế phải: $${q}$.`]),
            S(`${M(`2x = ${q + p}`)}, ${M(`x = ${x0}`)}.`, `Chuyển vế đổi dấu, chia hai vế cho hệ số của x.`, `Chuyển $-${p}$ sang vế phải thành $+${p}$.`, [`$2x = ${q} + ${p} = ${q + p}$.`, `$x = ${q + p} : 2 = ${x0}$.`])
          ], `${M("x = " + x0)}.`) }; },
      r => { const k = P(r, [2, 3]), d = R(r, 1, 4), x0 = d + R(r, 1, 5), m = x0 * (x0 - d), x1 = d - x0; if (Math.round(Math.log(m) / Math.log(k)) !== Math.log(m) / Math.log(k) && false) return null;
        return { t: "num", c: { k, d, m }, q: `Nghiệm của phương trình ${M(`\\log_${k} x + \\log_${k}(x - ${d}) = \\log_${k} ${m}`)} là`, a: x0,
          lg: LG("Đặt điều kiện, gộp tổng hai lôgarit thành lôgarit của tích, đưa về phương trình bậc hai.", [
            S(`Điều kiện ${M(`x > ${d}`)}.`, `$\\log_a u$ có nghĩa khi $u > 0$.`, `Cần cả $x > 0$ và $x - ${d} > 0$.`, [`$x > 0$ và $x > ${d}$ nên $x > ${d}$.`]),
            S(`${M(`\\log_${k}[x(x - ${d})] = \\log_${k} ${m}`)}, nên ${M(`x^2 - ${d}x - ${m} = 0`)}.`, `$\\log_a b + \\log_a c = \\log_a(bc)$; $\\log_a u = \\log_a v \\Leftrightarrow u = v > 0$.`, `Gộp vế trái thành một lôgarit rồi cho biểu thức trong lôgarit bằng ${m}.`, [`$x(x - ${d}) = ${m}$.`, `$x^2 - ${d}x - ${m} = 0$.`]),
            S(`${M(`x = ${x0}`)} hoặc ${M(`x = ${x1}`)}; chỉ ${M(`x = ${x0}`)} thoả mãn.`, `Giải phương trình bậc hai, đối chiếu điều kiện.`, `Hai nghiệm có tổng ${d}, tích $-${m}$.`, [`$${x0} + (${x1}) = ${d}$, $${x0} \\cdot (${x1}) = -${m}$.`, `$${x1} \\le ${d}$ nên loại; $${x0} > ${d}$ nên nhận.`], `Lỗi hay gặp: quên đối chiếu điều kiện nên nhận cả nghiệm âm.`)
          ], `${M("x = " + x0)}.`) }; }
    ],
    [ // 4. đạo hàm
      r => { const a = R(r, -4, 4), b = R(r, -6, 6), x0 = R(r, -2, 3), kq = 3 * x0 * x0 + 2 * a * x0 + b;
        return { t: "num", c: { a, b, x0 }, q: `Hệ số góc của tiếp tuyến với đồ thị ${M(`y = x^3 ${sg(a)}x^2 ${sg(b)}x + 1`)} tại điểm có hoành độ ${M("x_0 = " + x0)} bằng`, a: kq,
          lg: LG("Hệ số góc tiếp tuyến tại $x_0$ là $y'(x_0)$.", [
            S(`${M(`y' = 3x^2 ${sg(2 * a)}x ${sg(b)}`)}.`, `$(x^n)' = nx^{n-1}$; $(c)' = 0$.`, `Đạo hàm từng hạng tử.`, [`$(x^3)' = 3x^2$; $(${a}x^2)' = ${2 * a}x$; $(${b}x)' = ${b}$; $(1)' = 0$.`]),
            S(`${M(`y'(${x0}) = 3 \\cdot ${par(x0)}^2 ${sg(2 * a)} \\cdot ${par(x0)} ${sg(b)} = ${kq}`)}.`, `Hệ số góc $k = f'(x_0)$.`, `Thay $x = ${x0}$ vào $y'$.`, [`$3 \\cdot ${x0 * x0} = ${3 * x0 * x0}$.`, `$${2 * a} \\cdot ${par(x0)} = ${2 * a * x0}$.`, `Tổng: $${3 * x0 * x0} + ${par(2 * a * x0)} + ${par(b)} = ${kq}$.`])
          ], `Hệ số góc bằng ${kq}.`) }; },
      r => { const a = R(r, 2, 9), b = R(r, 1, 20), t0 = R(r, 1, 6), g = 6 * t0 - 2 * a;
        return { t: "num", c: { a, b, t0 }, q: `Một vật chuyển động có quãng đường ${M(`s(t) = t^3 - ${a}t^2 + ${b}t`)} (mét, ${M("t")} tính bằng giây). Gia tốc của vật tại thời điểm ${M("t = " + t0)} giây là bao nhiêu ${M("\\text{m/s}^2")}?`, a: g,
          lg: LG("Vận tốc là đạo hàm của quãng đường, gia tốc là đạo hàm của vận tốc.", [
            S(`${M(`v(t) = s'(t) = 3t^2 - ${2 * a}t + ${b}`)}.`, `$v(t) = s'(t)$.`, `Đạo hàm từng hạng tử của $s(t)$.`, [`$(t^3)' = 3t^2$, $(-${a}t^2)' = -${2 * a}t$, $(${b}t)' = ${b}$.`]),
            S(`${M(`a(t) = v'(t) = 6t - ${2 * a}`)}, ${M(`a(${t0}) = ${g}`)}.`, `$a(t) = v'(t) = s''(t)$.`, `Đạo hàm tiếp rồi thay $t = ${t0}$.`, [`$(3t^2)' = 6t$, $(-${2 * a}t)' = -${2 * a}$, $(${b})' = 0$.`, `$6 \\cdot ${t0} - ${2 * a} = ${g}$.`], `Lỗi hay gặp: thay $t$ vào $v(t)$ (đó là vận tốc, không phải gia tốc).`)
          ], `${g} ${M("\\text{m/s}^2")}.`) }; }
    ],
    [ // 5. đơn điệu – cực trị
      r => { const k = P(r, [-2, -1, 1, 2]), b = 3 * k, N = R(r, 15, 30), lo = 3 * k * k, n = N - lo + 1;
        return { t: "num", c: { b, N }, q: `Có bao nhiêu số nguyên ${M("m \\in [-" + N + "; " + N + "]")} để hàm số ${M(`y = x^3 ${sg(b)}x^2 + mx + 2`)} đồng biến trên ${M("\\mathbb R")}?`, a: n,
          lg: LG("Hàm bậc ba đồng biến trên R khi $y' \\ge 0$ với mọi x, tức là tam thức $y'$ có $\\Delta' \\le 0$.", [
            S(`${M(`y' = 3x^2 ${sg(2 * b)}x + m`)}.`, `$(x^n)' = nx^{n-1}$.`, `Đạo hàm từng hạng tử.`, [`$(x^3)' = 3x^2$, $(${b}x^2)' = ${2 * b}x$, $(mx)' = m$.`]),
            S(`${M(`\\Delta' = ${b * b} - 3m \\le 0`)}, nên ${M(`m \\ge ${lo}`)}.`, `$ax^2 + bx + c \\ge 0$ với mọi $x$ $(a > 0)$ khi $\\Delta' = b'^2 - ac \\le 0$.`, `Ở đây $a = 3$, $b' = ${b}$, $c = m$.`, [`$\\Delta' = ${par(b)}^2 - 3m = ${b * b} - 3m$.`, `$${b * b} - 3m \\le 0$ khi $m \\ge ${lo}$.`]),
            S(`${M(`m \\in \\{${lo}; ${lo + 1}; \\dots; ${N}\\}`)}: có ${M(`${N} - ${lo} + 1 = ${n}`)} số.`, `Số số nguyên từ $p$ đến $q$ là $q - p + 1$.`, `Kết hợp với $m \\le ${N}$.`, [`$${N} - ${lo} + 1 = ${n}$.`])
          ], `${n} giá trị.`) }; },
      r => { const a = P(r, [1, 2]), c = R(r, 1, 40), ct = c - 4 * a ** 3;
        return { t: "num", c: { a, c }, q: `Giá trị cực tiểu của hàm số ${M(`y = x^3 - ${3 * a}x^2 + ${c}`)} là`, a: ct,
          lg: LG("Tìm nghiệm của $y' = 0$, xét dấu $y'$ để biết điểm cực tiểu, rồi tính giá trị.", [
            S(`${M(`y' = 3x^2 - ${6 * a}x = 3x(x - ${2 * a})`)}; ${M("y' = 0")} khi ${M("x = 0")} hoặc ${M("x = " + 2 * a)}.`, `$(x^n)' = nx^{n-1}$; đặt nhân tử chung.`, `Đạo hàm rồi phân tích thành nhân tử.`, [`$3x^2 - ${6 * a}x = 3x(x - ${2 * a})$.`]),
            S(`${M("y'")} đổi dấu từ ${M("-")} sang ${M("+")} qua ${M("x = " + 2 * a)} nên đó là điểm cực tiểu.`, `$f'$ đổi dấu từ $-$ sang $+$ qua $x_0$ thì $x_0$ là điểm cực tiểu.`, `Tam thức $3x(x - ${2 * a})$ dương ngoài hai nghiệm, âm giữa hai nghiệm.`, [`$x < 0$: $y' > 0$; $0 < x < ${2 * a}$: $y' < 0$; $x > ${2 * a}$: $y' > 0$.`]),
            S(`${M(`y(${2 * a}) = ${8 * a ** 3} - ${12 * a ** 3} + ${c} = ${ct}`)}.`, `Giá trị cực tiểu $y_{\\text{CT}} = y(x_{\\text{CT}})$.`, `Thay $x = ${2 * a}$ vào hàm số.`, [`$${2 * a}^3 = ${8 * a ** 3}$; $${3 * a} \\cdot ${2 * a}^2 = ${12 * a ** 3}$.`, `$${8 * a ** 3} - ${12 * a ** 3} + ${c} = ${ct}$.`], `Lỗi hay gặp: trả lời hoành độ $x = ${2 * a}$ thay vì giá trị cực tiểu.`)
          ], `${M("y_{\\text{CT}} = " + ct)}.`) }; }
    ],
    [ // 6. tích phân
      r => { const k = P(r, [1, 2, 3]), a = P(r, [3, 6]), b = R(r, -5, 8), I = a * k ** 3 / 3 + b * k;
        return { t: "num", c: { k, a, b }, q: `Tính ${M(`\\displaystyle\\int_0^{${k}} (${a}x^2 ${sg(b)})\\,dx`)}.`, a: I,
          lg: LG("Tìm một nguyên hàm rồi áp dụng công thức Newton – Leibniz.", [
            S(`Nguyên hàm ${M(`F(x) = ${a / 3 === 1 ? "" : a / 3}x^3 ${sg(b)}x`)}.`, `$\\int x^n dx = \\dfrac{x^{n+1}}{n + 1} + C$; $\\int c\\,dx = cx + C$.`, `Nguyên hàm từng hạng tử.`, [`$\\int ${a}x^2 dx = ${a} \\cdot \\dfrac{x^3}{3} = ${a / 3 === 1 ? "" : a / 3}x^3$.`, `$\\int ${b}\\,dx = ${b}x$.`]),
            S(`${M(`F(${k}) - F(0) = ${I}`)}.`, `$\\int_a^b f(x)dx = F(b) - F(a)$.`, `Thay cận trên ${k} và cận dưới 0.`, [`$F(${k}) = ${a / 3} \\cdot ${k ** 3} + ${par(b)} \\cdot ${k} = ${I}$.`, `$F(0) = 0$.`])
          ], `${I}.`) }; },
      r => { const a = P(r, [1, 1, 2, 3]), m = R(r, 1, 9), den = 6 * a * a, Sv = m ** 3 / den, xg = F(m, a), ax = a === 1 ? "" : a;
        return { t: "num", c: { m, a }, q: `Diện tích hình phẳng giới hạn bởi parabol ${M(`y = ${ax}x^2`)} và đường thẳng ${M("y = " + (m === 1 ? "" : m) + "x")} bằng (viết dạng ${M("a/b")} nếu cần)`, a: Fv(m ** 3, den),
          lg: LG("Tìm hoành độ giao điểm, rồi tích phân trị tuyệt đối hiệu hai hàm trên đoạn đó.", [
            S(`${M(`${ax}x^2 = ${m === 1 ? "" : m}x`)} khi ${M("x = 0")} hoặc ${M("x = " + xg)}.`, `Hoành độ giao điểm là nghiệm của $f(x) = g(x)$.`, `Chuyển vế, đặt nhân tử chung.`, [`$${ax}x^2 - ${m === 1 ? "" : m}x = x(${ax}x - ${m}) = 0$.`]),
            S(`${M(`S = \\int_0^{${xg}} (${m === 1 ? "" : m}x - ${ax}x^2)dx = ${F(m ** 3, den)}`)}.`, `$S = \\int_a^b |f(x) - g(x)|dx$.`, `Trên khoảng giữa hai giao điểm, đường thẳng nằm trên parabol.`, [`Nguyên hàm: $\\dfrac{${m}x^2}{2} - \\dfrac{${ax}x^3}{3}$.`, `Thay $x = ${xg}$: $\\dfrac{${m}}{2} \\cdot \\left(${xg}\\right)^2 - \\dfrac{${a}}{3} \\cdot \\left(${xg}\\right)^3 = ${F(m ** 3, den)}$.`], `Mẹo nhớ: diện tích giữa $y = ax^2$ và $y = mx$ là $\\dfrac{m^3}{6a^2}$.`)
          ], `${M(F(m ** 3, den))}.`) }; }
    ],
    [ // 7. tổ hợp – xác suất
      r => { const a = R(r, 3, 7), b = R(r, 3, 7), n = a + b, t = C(a, 2) + C(b, 2), m = C(n, 2);
        return { t: "num", c: { a, b }, q: `Một hộp có ${M(a)} bi đỏ và ${M(b)} bi xanh. Lấy ngẫu nhiên đồng thời 2 bi. Xác suất để 2 bi cùng màu là (viết dạng ${M("a/b")})`, a: Fv(t, m),
          lg: LG("Đếm số cách chọn 2 bi bất kì, số cách chọn 2 bi cùng đỏ hoặc cùng xanh, rồi chia.", [
            S(`${M(`n(\\Omega) = C_{${n}}^2 = ${m}`)}.`, `$C_n^k = \\dfrac{n!}{k!(n - k)!}$; $C_n^2 = \\dfrac{n(n - 1)}{2}$.`, `Lấy 2 bi trong ${n} bi, không kể thứ tự.`, [`$C_{${n}}^2 = \\dfrac{${n} \\cdot ${n - 1}}{2} = ${m}$.`]),
            S(`${M(`n(A) = C_{${a}}^2 + C_{${b}}^2 = ${C(a, 2)} + ${C(b, 2)} = ${t}`)}.`, `Quy tắc cộng: hai trường hợp không trùng nhau thì cộng.`, `Cùng màu = cùng đỏ hoặc cùng xanh.`, [`$C_{${a}}^2 = ${C(a, 2)}$, $C_{${b}}^2 = ${C(b, 2)}$.`]),
            S(`${M(`P(A) = \\dfrac{${t}}{${m}} = ${F(t, m)}`)}.`, `$P(A) = \\dfrac{n(A)}{n(\\Omega)}$.`, `Chia rồi rút gọn phân số.`, [`ƯCLN$(${t}, ${m}) = ${gcd(t, m)}$.`])
          ], `${M("P = " + F(t, m))}.`) }; },
      r => { const n = R(r, 5, 9), k = (n - 1) * (n - 2);
        return { t: "num", c: { n }, q: `Từ các chữ số ${M(`1; 2; \\dots; ${n}`)} lập được bao nhiêu số tự nhiên có 3 chữ số **khác nhau** và **chia hết cho 5**?`, a: k,
          lg: LG("Số chia hết cho 5 mà không có chữ số 0 thì chữ số hàng đơn vị phải là 5; xếp hai chữ số còn lại.", [
            S(`Chữ số hàng đơn vị là 5: có 1 cách.`, `Dấu hiệu chia hết cho 5: tận cùng là 0 hoặc 5.`, `Trong các chữ số đã cho không có 0, nên chỉ có tận cùng 5.`, [`Chọn chữ số cuối: 1 cách.`]),
            S(`Hai chữ số đầu chọn có thứ tự từ ${n - 1} chữ số còn lại: ${M(`A_{${n - 1}}^2 = ${k}`)}.`, `$A_n^k = \\dfrac{n!}{(n - k)!}$ (chọn có thứ tự, không lặp).`, `Còn ${n - 1} chữ số, xếp vào hàng trăm và hàng chục.`, [`Hàng trăm: ${n - 1} cách; hàng chục: ${n - 2} cách.`, `$${n - 1} \\cdot ${n - 2} = ${k}$.`])
          ], `${k} số.`) }; }
    ],
    [ // 8. toạ độ
      r => { const nv = P(r, [[1, 2, 2], [2, 1, 2], [2, 2, 1], [1, -2, 2], [2, -1, -2]]), [a, b, c] = nv; const x = R(r, -4, 4), y = R(r, -4, 4), z = R(r, -4, 4), kq = R(r, 1, 6), s = P(r, [1, -1]);
        const d = s * 3 * kq - (a * x + b * y + c * z);
        return { t: "num", c: { a, b, c, d, x, y, z }, q: `Trong không gian ${M("Oxyz")}, khoảng cách từ điểm ${M(`M(${x}; ${y}; ${z})`)} đến mặt phẳng ${M(`(P): ${a === 1 ? "" : a}x ${b < 0 ? "-" : "+"} ${Math.abs(b) === 1 ? "" : Math.abs(b)}y ${c < 0 ? "-" : "+"} ${Math.abs(c) === 1 ? "" : Math.abs(c)}z ${sg(d)} = 0`)} bằng`, a: kq,
          lg: LG("Dùng công thức khoảng cách từ một điểm đến mặt phẳng.", [
            S(`Tử số: ${M(`|${a} \\cdot ${par(x)} ${sg(b)} \\cdot ${par(y)} ${sg(c)} \\cdot ${par(z)} ${sg(d)}| = ${3 * kq}`)}.`, `$d(M, (P)) = \\dfrac{|Ax_0 + By_0 + Cz_0 + D|}{\\sqrt{A^2 + B^2 + C^2}}$.`, `Thay toạ độ M vào vế trái phương trình (P), lấy giá trị tuyệt đối.`, [`$A = ${a}$, $B = ${b}$, $C = ${c}$, $D = ${d}$.`, `$${a * x} + ${par(b * y)} + ${par(c * z)} + ${par(d)} = ${s * 3 * kq}$.`]),
            S(`Mẫu số: ${M(`\\sqrt{${a * a} + ${b * b} + ${c * c}} = 3`)}; ${M(`d = \\dfrac{${3 * kq}}{3} = ${kq}`)}.`, `Độ dài vectơ pháp tuyến $\\sqrt{A^2 + B^2 + C^2}$.`, `Chia tử cho mẫu.`, [`$${a * a} + ${b * b} + ${c * c} = 9$, $\\sqrt 9 = 3$.`])
          ], `${kq}.`) }; },
      r => { const p = () => [R(r, -5, 6), R(r, -5, 6)]; const [A1, B1, C1] = [p(), p(), p()]; const s2 = (B1[0] - A1[0]) * (C1[1] - A1[1]) - (C1[0] - A1[0]) * (B1[1] - A1[1]); if (s2 === 0) return V[7][1](r); const Sv = Math.abs(s2) / 2;
        return { t: "num", c: { A1, B1, C1 }, q: `Trong mặt phẳng ${M("Oxy")}, cho ${M(`A(${A1[0]}; ${A1[1]})`)}, ${M(`B(${B1[0]}; ${B1[1]})`)}, ${M(`C(${C1[0]}; ${C1[1]})`)}. Diện tích tam giác ${M("ABC")} bằng (viết số thập phân nếu cần)`, a: Sv,
          lg: LG("Tính toạ độ hai vectơ chung gốc A rồi dùng công thức diện tích theo toạ độ.", [
            S(`${M(`\\overrightarrow{AB} = (${B1[0] - A1[0]}; ${B1[1] - A1[1]})`)}, ${M(`\\overrightarrow{AC} = (${C1[0] - A1[0]}; ${C1[1] - A1[1]})`)}.`, `$\\overrightarrow{AB} = (x_B - x_A; y_B - y_A)$.`, `Lấy toạ độ điểm cuối trừ toạ độ điểm đầu.`, [`$x_B - x_A = ${B1[0]} - ${par(A1[0])}$, $y_B - y_A = ${B1[1]} - ${par(A1[1])}$.`]),
            S(`${M(`S = \\dfrac12|${B1[0] - A1[0]} \\cdot ${par(C1[1] - A1[1])} - ${par(C1[0] - A1[0])} \\cdot ${par(B1[1] - A1[1])}| = ${fm(Sv)}`)}.`, `$\\overrightarrow{AB} = (a_1; a_2)$, $\\overrightarrow{AC} = (b_1; b_2)$ thì $S = \\dfrac12|a_1b_2 - a_2b_1|$.`, `Nhân chéo, lấy hiệu, lấy trị tuyệt đối rồi chia 2.`, [`$a_1b_2 - a_2b_1 = ${s2}$.`, `$\\dfrac12 \\cdot ${Math.abs(s2)} = ${fm(Sv)}$.`])
          ], `${fm(Sv)}.`) }; }
    ],
    [ // 9. thống kê
      r => { const n = 5, xs = Array.from({ length: n }, () => R(r, 4, 10)); let s = xs.reduce((a, b) => a + b, 0); if (s % 5) { xs[0] += 5 - s % 5; s = xs.reduce((a, b) => a + b, 0); } const mean = s / n;
        return { t: "num", c: { xs }, q: `Điểm kiểm tra của 5 bạn là ${M(xs.join(";\\ "))}. Số trung bình cộng của mẫu số liệu là`, a: mean,
          lg: LG("Cộng tất cả các giá trị rồi chia cho số giá trị.", [
            S(`Tổng ${M(xs.join(" + ") + " = " + s)}.`, `$\\overline x = \\dfrac{x_1 + x_2 + \\dots + x_n}{n}$.`, `Cộng lần lượt 5 số.`, [`Tổng bằng $${s}$.`]),
            S(`${M(`\\overline x = \\dfrac{${s}}{5} = ${mean}`)}.`, `Chia tổng cho số giá trị $n = 5$.`, `Lấy tổng chia 5.`, [`$${s} : 5 = ${mean}$.`])
          ], `${mean}.`) }; },
      r => { const pat = P(r, [[-2, -1, 1, 2], [-3, -1, 1, 3], [-2, 0, 0, 2], [-1, -1, 1, 1], [-4, -2, 2, 4]]), k = P(r, [1, 2]), m = R(r, 5, 20); const xs = SH(r, pat.map(d => m + k * d)); const v = pat.reduce((s, d) => s + (k * d) ** 2, 0) / 4;
        return { t: "num", c: { xs }, q: `Phương sai của mẫu số liệu ${M(xs.join(";\\ "))} bằng (viết số thập phân nếu cần)`, a: v,
          lg: LG("Tính số trung bình, rồi lấy trung bình cộng các bình phương độ lệch.", [
            S(`${M(`\\overline x = \\dfrac{${xs.join(" + ")}}{4} = ${m}`)}.`, `$\\overline x = \\dfrac{x_1 + \\dots + x_n}{n}$.`, `Cộng 4 số rồi chia 4.`, [`Tổng $= ${4 * m}$; $${4 * m} : 4 = ${m}$.`]),
            S(`${M(`s^2 = \\dfrac{${xs.map(x => par(x - m) + "^2").join(" + ")}}{4} = ${fm(v)}`)}.`, `$s^2 = \\dfrac{(x_1 - \\overline x)^2 + \\dots + (x_n - \\overline x)^2}{n}$.`, `Lấy từng giá trị trừ ${m}, bình phương, cộng lại rồi chia 4.`, [`Các độ lệch: $${xs.map(x => x - m).join(";\\ ")}$.`, `Tổng bình phương $= ${4 * v}$; chia 4 được $${fm(v)}$.`], `Lỗi hay gặp: chia cho $n - 1$ (đề V-ACT dùng phương sai mẫu chia cho $n$ như SGK).`)
          ], `${fm(v)}.`) }; }
    ],
    [ // 10. VDC
      r => { const k = R(r, 5, 30), L = 4 * k, Smax = 2 * k * k;
        return { t: "num", c: { L }, q: `Bác An có ${M(L)} m lưới để rào một mảnh vườn hình chữ nhật sát bờ sông (cạnh sát bờ sông không cần rào). Diện tích lớn nhất của mảnh vườn là bao nhiêu ${M("\\text{m}^2")}?`, a: Smax,
          lg: LG("Gọi cạnh vuông góc với bờ sông là x, biểu diễn diện tích theo x rồi tìm giá trị lớn nhất.", [
            S(`Cạnh vuông góc bờ sông ${M("x")}, cạnh song song ${M(`${L} - 2x`)}; ${M(`S(x) = x(${L} - 2x)`)}, ${M(`0 < x < ${L / 2}`)}.`, `Diện tích hình chữ nhật $S = \\text{dài} \\cdot \\text{rộng}$.`, `Lưới dùng cho hai cạnh x và một cạnh còn lại.`, [`$2x + y = ${L}$ nên $y = ${L} - 2x$.`, `$y > 0$ nên $x < ${L / 2}$.`]),
            S(`${M(`S'(x) = ${L} - 4x = 0`)} khi ${M(`x = ${k}`)}; ${M(`S(${k}) = ${k} \\cdot ${2 * k} = ${Smax}`)}.`, `$S$ đạt GTLN tại điểm $S'$ đổi dấu từ $+$ sang $-$.`, `$S(x) = ${L}x - 2x^2$ là parabol quay xuống, đỉnh tại $x = \\dfrac{${L}}{4}$.`, [`$S' = ${L} - 4x$.`, `$x = ${k}$ thì $y = ${L} - ${2 * k} = ${2 * k}$.`, `$S = ${k} \\cdot ${2 * k} = ${Smax}$.`], `Mẹo nhớ: cạnh song song bờ sông gấp đôi cạnh vuông góc.`)
          ], `${Smax} ${M("\\text{m}^2")}.`) }; },
      r => { const a = P(r, [1, 2, 3]), y0 = 2 * a ** 3, n = 2 * y0 - 1, cc = R(r, -6, 6);
        return { t: "num", c: { a, cc }, q: `Có bao nhiêu số nguyên ${M("m")} để phương trình ${M(`x^3 - ${3 * a * a}x = m${cc ? " " + sg(-cc) : ""}`)} có ba nghiệm thực phân biệt?`.replace("= m", cc ? "= m" : "= m"), a: n,
          lg: LG("Số nghiệm bằng số giao điểm của đồ thị $y = x^3 - " + 3 * a * a + "x$ với đường thẳng $y = m$; cần m nằm giữa hai giá trị cực trị.", [
            S(`${M(`y' = 3x^2 - ${3 * a * a} = 0`)} khi ${M(`x = \\pm ${a}`)}.`, `$(x^n)' = nx^{n-1}$.`, `Giải $y' = 0$.`, [`$3x^2 = ${3 * a * a}$, $x^2 = ${a * a}$, $x = \\pm ${a}$.`]),
            S(`${M(`y_{\\text{CĐ}} = y(-${a}) = ${y0}`)}, ${M(`y_{\\text{CT}} = y(${a}) = -${y0}`)}.`, `Giá trị cực trị là giá trị hàm số tại điểm cực trị.`, `Thay $x = \\pm ${a}$ vào hàm số.`, [`$(-${a})^3 - ${3 * a * a} \\cdot (-${a}) = ${-(a ** 3)} + ${3 * a ** 3} = ${y0}$.`]),
            S(`Ba nghiệm phân biệt khi ${M(`-${y0} < m${cc ? " " + sg(-cc) : ""} < ${y0}`)}: có ${M(`2 \\cdot ${y0} - 1 = ${n}`)} số nguyên ${M("m")}.`, `$f(x) = m$ có 3 nghiệm khi $y_{\\text{CT}} < m < y_{\\text{CĐ}}$ (hàm bậc ba có hai cực trị).`, `Đường thẳng $y = m$ phải cắt đồ thị tại 3 điểm.`, [`Các số nguyên từ $-${y0 - 1}$ đến $${y0 - 1}$.`, `Có $2 \\cdot ${y0 - 1} + 1 = ${n}$ số.`], `Lỗi hay gặp: lấy cả $m = \\pm ${y0}$ (khi đó chỉ có 2 nghiệm).`)
          ], `${n} số nguyên.`) }; }
    ]
  ];

  /* ======================= SPT ======================= */
  const T = [
    [ // 1. hàm số bậc nhất, bậc hai
      r => { const x1 = R(r, -4, 3), dx = R(r, 1, 4), k = R(r, -4, 5) || 2, y1 = R(r, -6, 6), x2 = x1 + dx, y2 = y1 + k * dx;
        return { t: "num", c: { x1, y1, x2, y2 }, q: `Đường thẳng đi qua hai điểm ${M(`A(${x1}; ${y1})`)} và ${M(`B(${x2}; ${y2})`)} có hệ số góc bằng`, a: k,
          lg: LG("Hệ số góc bằng độ tăng của y chia độ tăng của x.", [
            S(`${M(`a = \\dfrac{y_B - y_A}{x_B - x_A} = \\dfrac{${y2} - ${par(y1)}}{${x2} - ${par(x1)}}`)}.`, `Đường thẳng $y = ax + b$ qua A, B thì $a = \\dfrac{y_B - y_A}{x_B - x_A}$ $(x_A \\ne x_B)$.`, `Thay toạ độ hai điểm.`, [`$y_B - y_A = ${y2 - y1}$, $x_B - x_A = ${dx}$.`]),
            S(`${M(`a = \\dfrac{${y2 - y1}}{${dx}} = ${k}`)}.`, `Chia tử cho mẫu.`, `Rút gọn phân số.`, [`$${y2 - y1} : ${dx} = ${k}$.`])
          ], `${M("a = " + k)}.`) }; },
      r => { const a = P(r, [-3, -2, -1, 1, 2, 3]), x = R(r, -3, 3), ok = P(r, [true, false]), y = a * x * x + (ok ? 0 : P(r, [-2, -1, 1, 2]));
        return { t: "tf", c: { a, x, y }, q: `Điểm ${M(`M(${x}; ${y})`)} thuộc đồ thị hàm số ${M(`y = ${a === 1 ? "" : a === -1 ? "-" : a}x^2`)}.`, a: a * x * x === y,
          lg: LG("Điểm thuộc đồ thị khi toạ độ của nó thoả mãn công thức hàm số.", [
            S(`Thay ${M("x = " + x)}: ${M(`${a} \\cdot ${par(x)}^2 = ${a * x * x}`)}.`, `$M(x_0; y_0)$ thuộc đồ thị $y = f(x)$ khi $y_0 = f(x_0)$.`, `Tính giá trị hàm số tại hoành độ của M rồi so với tung độ.`, [`$${par(x)}^2 = ${x * x}$; $${a} \\cdot ${x * x} = ${a * x * x}$.`]),
            S(`So với tung độ ${M(y)}: ${a * x * x === y ? "bằng nhau" : "khác nhau"}.`, `So sánh $f(x_0)$ với $y_0$.`, `Bằng nhau thì thuộc, khác nhau thì không thuộc.`, [`$${a * x * x}$ ${a * x * x === y ? "=" : "\\ne"} $${y}$.`])
          ], `Khẳng định ${a * x * x === y ? "ĐÚNG" : "SAI"}.`) }; }
    ],
    [ // 2. bất phương trình bậc hai, hệ phương trình
      r => { const p = R(r, -5, 3), q = p + R(r, 3, 9), strict = P(r, [true, false]), n = strict ? q - p - 1 : q - p + 1;
        return { t: "num", c: { p, q, strict }, q: `Bất phương trình ${M(`x^2 ${sg(-(p + q))}x ${sg(p * q)} ${strict ? "<" : "\\le"} 0`)} có bao nhiêu nghiệm nguyên?`, a: n,
          lg: LG("Tìm hai nghiệm của tam thức, tam thức có hệ số $a > 0$ âm ở giữa hai nghiệm.", [
            S(`Tam thức có hai nghiệm ${M("x = " + p)} và ${M("x = " + q)}.`, `Định lí Viète đảo: hai số có tổng $S$, tích $P$ là nghiệm của $x^2 - Sx + P = 0$.`, `Tìm hai số có tổng ${p + q} và tích ${p * q}.`, [`$${p} + ${par(q)} = ${p + q}$, $${p} \\cdot ${par(q)} = ${p * q}$.`]),
            S(`Nghiệm: ${M(`${p} ${strict ? "<" : "\\le"} x ${strict ? "<" : "\\le"} ${q}`)}.`, `Dấu tam thức bậc hai: $a > 0$ thì $f(x) < 0$ khi $x$ nằm giữa hai nghiệm.`, `Hệ số của $x^2$ là $1 > 0$.`, [`${strict ? "Dấu < nên không lấy hai đầu mút." : "Dấu ≤ nên lấy cả hai đầu mút."}`]),
            S(`Số nghiệm nguyên: ${M(String(n))}.`, `Số số nguyên từ $m$ đến $n$ là $n - m + 1$.`, `Đếm các số nguyên thoả mãn.`, [strict ? `Từ $${p + 1}$ đến $${q - 1}$: $${q - 1} - ${par(p + 1)} + 1 = ${n}$.` : `Từ $${p}$ đến $${q}$: $${q} - ${par(p)} + 1 = ${n}$.`])
          ], `${n} nghiệm nguyên.`) }; },
      r => { const x = R(r, -5, 8), y = R(r, -5, 8), a = R(r, 2, 5), b = P(r, [-3, -2, -1, 1, 2, 3].filter(t => t !== a)), s = x + y, t2 = a * x + b * y;
        return { t: "num", c: { s, a, b, t2 }, q: `Cho hệ phương trình ${M(`\\begin{cases} x + y = ${s} \\\\ ${a}x ${b < 0 ? "-" : "+"} ${Math.abs(b) === 1 ? "" : Math.abs(b)}y = ${t2} \\end{cases}`)}. Giá trị của ${M("x")} là`, a: x,
          lg: LG("Rút y từ phương trình thứ nhất, thế vào phương trình thứ hai.", [
            S(`${M(`y = ${s} - x`)}.`, `Phương pháp thế.`, `Từ $x + y = ${s}$ biểu diễn y theo x.`, [`Chuyển x sang vế phải: $y = ${s} - x$.`]),
            S(`${M(`${a}x ${sg(b)}(${s} - x) = ${t2}`)}, nên ${M(`${a - b}x = ${t2 - b * s}`)}.`, `Thế vào phương trình còn lại, thu gọn.`, `Phá ngoặc rồi nhóm các hạng tử chứa x.`, [`$${par(b)} \\cdot (${s} - x) = ${b * s} ${sg(-b)}x$.`, `$${a}x ${sg(-b)}x = ${a - b}x$; $${t2} - ${par(b * s)} = ${t2 - b * s}$.`]),
            S(`${M(`x = ${x}`)}.`, `Chia hai vế cho hệ số của x.`, `$${t2 - b * s} : ${par(a - b)} = ${x}$.`, [`Kiểm tra: $y = ${s} - ${par(x)} = ${y}$; $${a} \\cdot ${par(x)} ${sg(b)} \\cdot ${par(y)} = ${t2}$ ✓.`])
          ], `${M("x = " + x)}.`) }; }
    ],
    [ // 3. lượng giác
      r => { const k = R(r, 1, 4), loai = P(r, ["sin", "cos"]), n = loai === "sin" ? 2 * k : 2 * k;
        return { t: "num", c: { k, loai }, q: `Số nghiệm của phương trình ${M(loai === "sin" ? "\\sin x = \\dfrac12" : "\\cos x = 0")} trên đoạn ${M(`[0; ${2 * k === 2 ? "" : 2 * k}\\pi]`)} là`, a: n,
          lg: LG("Viết họ nghiệm, rồi đếm số giá trị nguyên của k cho nghiệm nằm trong đoạn.", [
            loai === "sin"
              ? S(`${M("x = \\dfrac\\pi6 + l2\\pi")} hoặc ${M("x = \\dfrac{5\\pi}6 + l2\\pi")}.`, `$\\sin x = \\sin\\alpha \\Leftrightarrow x = \\alpha + l2\\pi$ hoặc $x = \\pi - \\alpha + l2\\pi$.`, `$\\dfrac12 = \\sin\\dfrac\\pi6$.`, [`$\\pi - \\dfrac\\pi6 = \\dfrac{5\\pi}{6}$.`])
              : S(`${M("x = \\dfrac\\pi2 + l\\pi")}.`, `$\\cos x = 0 \\Leftrightarrow x = \\dfrac\\pi2 + l\\pi$.`, `Công thức đặc biệt.`, [`$l \\in \\mathbb Z$.`]),
            S(`Trên ${M(`[0; ${2 * k}\\pi]`)} có ${M(String(n))} nghiệm.`, `Mỗi chu kì $2\\pi$ ${loai === "sin" ? "phương trình $\\sin x = \\dfrac12$ có 2 nghiệm" : "phương trình $\\cos x = 0$ có 2 nghiệm"}.`, `Đoạn dài ${k} chu kì $2\\pi$.`, [loai === "sin" ? `$0 \\le \\dfrac\\pi6 + l2\\pi \\le ${2 * k}\\pi$ cho $l = 0, \\dots, ${k - 1}$ (${k} nghiệm); họ kia cũng ${k} nghiệm.` : `$0 \\le \\dfrac\\pi2 + l\\pi \\le ${2 * k}\\pi$ cho $l = 0, 1, \\dots, ${2 * k - 1}$.`, `Tổng: ${n} nghiệm.`])
          ], `${n} nghiệm.`) }; },
      r => { const [a, b, c] = P(r, [[3, 4, 5], [5, 12, 13], [8, 15, 17], [7, 24, 25]]), useSin = P(r, [true, false]), x = useSin ? a : b; const num = c * c - 2 * x * x, den = c * c;
        return { t: "num", c: { x, c, useSin }, q: `Cho góc nhọn ${M("\\alpha")} có ${M(`\\sin\\alpha = \\dfrac{${x}}{${c}}`)}. Tính ${M("\\cos 2\\alpha")} (viết dạng ${M("a/b")}).`, a: Fv(num, den),
          lg: LG("Dùng công thức nhân đôi theo sin.", [
            S(`${M(`\\cos 2\\alpha = 1 - 2\\sin^2\\alpha`)}.`, `$\\cos 2a = 1 - 2\\sin^2 a$.`, `Đề cho $\\sin\\alpha$ nên chọn dạng chỉ chứa sin, không cần tìm $\\cos\\alpha$.`, [`Ba dạng: $\\cos^2a - \\sin^2a = 2\\cos^2a - 1 = 1 - 2\\sin^2a$.`]),
            S(`${M(`1 - 2 \\cdot \\dfrac{${x * x}}{${c * c}} = ${F(num, den)}`)}.`, `Quy đồng $1 = \\dfrac{${den}}{${den}}$.`, `Bình phương sin, nhân 2 rồi lấy 1 trừ.`, [`$\\sin^2\\alpha = \\dfrac{${x * x}}{${c * c}}$.`, `$1 - \\dfrac{${2 * x * x}}{${den}} = \\dfrac{${num}}{${den}}$.`])
          ], `${M("\\cos 2\\alpha = " + F(num, den))}.`) }; }
    ],
    [ // 4. vectơ – toạ độ
      r => { const u = [R(r, -5, 5), R(r, -5, 5)], v = [R(r, -5, 5), R(r, -5, 5)], d = u[0] * v[0] + u[1] * v[1];
        return { t: "num", c: { u, v }, q: `Cho ${M(`\\vec u = (${u[0]}; ${u[1]})`)} và ${M(`\\vec v = (${v[0]}; ${v[1]})`)}. Tích vô hướng ${M("\\vec u \\cdot \\vec v")} bằng`, a: d,
          lg: LG("Dùng biểu thức toạ độ của tích vô hướng.", [
            S(`${M(`\\vec u \\cdot \\vec v = ${u[0]} \\cdot ${par(v[0])} + ${par(u[1])} \\cdot ${par(v[1])}`)}.`, `$\\vec u = (x; y)$, $\\vec v = (x'; y')$ thì $\\vec u \\cdot \\vec v = xx' + yy'$.`, `Nhân hoành độ với hoành độ, tung độ với tung độ, rồi cộng.`, [`$xx' = ${u[0] * v[0]}$, $yy' = ${u[1] * v[1]}$.`]),
            S(`${M(`= ${d}`)}.`, `Cộng hai tích.`, `Chú ý dấu.`, [`$${u[0] * v[0]} + ${par(u[1] * v[1])} = ${d}$.`])
          ], `${d}.`) }; },
      r => { const [a, b, c] = P(r, [[3, 4, 5], [6, 8, 10], [5, 12, 13], [8, 6, 10], [12, 5, 13]]), x1 = R(r, -5, 5), y1 = R(r, -5, 5), sx = P(r, [1, -1]), sy = P(r, [1, -1]);
        return { t: "num", c: { x1, y1, x2: x1 + sx * a, y2: y1 + sy * b }, q: `Trong mặt phẳng ${M("Oxy")}, độ dài đoạn thẳng ${M("AB")} với ${M(`A(${x1}; ${y1})`)}, ${M(`B(${x1 + sx * a}; ${y1 + sy * b})`)} bằng`, a: c,
          lg: LG("Dùng công thức khoảng cách giữa hai điểm.", [
            S(`${M(`\\overrightarrow{AB} = (${sx * a}; ${sy * b})`)}.`, `$\\overrightarrow{AB} = (x_B - x_A; y_B - y_A)$.`, `Lấy toạ độ B trừ toạ độ A.`, [`$${x1 + sx * a} - ${par(x1)} = ${sx * a}$; $${y1 + sy * b} - ${par(y1)} = ${sy * b}$.`]),
            S(`${M(`AB = \\sqrt{${par(sx * a)}^2 + ${par(sy * b)}^2} = \\sqrt{${c * c}} = ${c}`)}.`, `$AB = \\sqrt{(x_B - x_A)^2 + (y_B - y_A)^2}$.`, `Bình phương từng toạ độ, cộng, khai căn.`, [`$${a * a} + ${b * b} = ${c * c}$; $\\sqrt{${c * c}} = ${c}$.`])
          ], `${M("AB = " + c)}.`) }; }
    ],
    [ // 5. tổ hợp
      r => { const n = R(r, 20, 40), k = A(n, 3);
        return { t: "num", c: { n }, q: `Lớp có ${M(n)} học sinh. Có bao nhiêu cách chọn 1 lớp trưởng, 1 lớp phó và 1 bí thư (mỗi bạn giữ nhiều nhất một chức)?`, a: k,
          lg: LG("Ba chức vụ khác nhau nên thứ tự chọn có ý nghĩa: dùng chỉnh hợp.", [
            S(`Số cách là ${M(`A_{${n}}^3`)}.`, `$A_n^k = n(n - 1)\\cdots(n - k + 1)$: chọn k phần tử có thứ tự từ n phần tử.`, `Đổi chức giữa hai bạn là cách chọn khác nên có thứ tự.`, [`Chức thứ nhất: ${n} cách; thứ hai: ${n - 1} cách; thứ ba: ${n - 2} cách.`], `Lỗi hay gặp: dùng $C_n^3$ (bỏ qua thứ tự chức vụ).`),
            S(`${M(`A_{${n}}^3 = ${n} \\cdot ${n - 1} \\cdot ${n - 2} = ${k}`)}.`, `Quy tắc nhân.`, `Nhân ba số.`, [`$${n} \\cdot ${n - 1} = ${n * (n - 1)}$; $${n * (n - 1)} \\cdot ${n - 2} = ${k}$.`])
          ], `${k} cách.`) }; },
      r => { const n = R(r, 4, 7), kk = R(r, 1, n - 1), c = P(r, [2, -2, 3, -1]), coef = C(n, kk) * c ** (n - kk);
        return { t: "num", c: { n, kk, c }, q: `Hệ số của ${M("x^{" + kk + "}")} trong khai triển ${M(`(x ${sg(c)})^{${n}}`)} là`, a: coef,
          lg: LG("Viết số hạng tổng quát của nhị thức Newton, chọn số hạng có luỹ thừa của x đúng bằng " + kk + ".", [
            S(`Số hạng tổng quát ${M(`C_{${n}}^{k} x^{k} \\cdot ${par(c)}^{${n} - k}`)}.`, `$(a + b)^n = \\sum_{k=0}^{n} C_n^k a^k b^{n-k}$.`, `Ở đây $a = x$, $b = ${c}$.`, [`Luỹ thừa của x là $k$.`]),
            S(`${M(`k = ${kk}`)}: hệ số ${M(`C_{${n}}^{${kk}} \\cdot ${par(c)}^{${n - kk}} = ${C(n, kk)} \\cdot ${c ** (n - kk)} = ${coef}`)}.`, `$C_n^k = \\dfrac{n!}{k!(n-k)!}$.`, `Thay $k = ${kk}$.`, [`$C_{${n}}^{${kk}} = ${C(n, kk)}$.`, `$${par(c)}^{${n - kk}} = ${c ** (n - kk)}$.`], `Lỗi hay gặp: quên luỹ thừa của số $${c}$ (đặc biệt là dấu âm).`)
          ], `${coef}.`) }; }
    ],
    [ // 6. xác suất
      r => { const s = R(r, 3, 11); let cnt = 0; for (let i = 1; i <= 6; i++) for (let j = 1; j <= 6; j++) if (i + j === s) cnt++;
        return { t: "num", c: { s }, q: `Gieo hai con xúc xắc cân đối. Xác suất để tổng số chấm bằng ${M(s)} là (viết dạng ${M("a/b")})`, a: Fv(cnt, 36),
          lg: LG("Đếm các cặp (a; b) có tổng bằng " + s + " trong 36 kết quả.", [
            S(`${M("n(\\Omega) = 6 \\cdot 6 = 36")}.`, `Quy tắc nhân.`, `Mỗi con có 6 kết quả.`, [`$6 \\cdot 6 = 36$.`]),
            S(`Có ${M(cnt)} cặp có tổng ${M(s)}.`, `Liệt kê các cặp $(a; b)$ với $1 \\le a, b \\le 6$.`, `Cho a chạy từ 1 đến 6, tính $b = ${s} - a$.`, [`Các cặp: ${Array.from({ length: 6 }, (_, i) => i + 1).filter(a => s - a >= 1 && s - a <= 6).map(a => "(" + a + "; " + (s - a) + ")").join(", ")}.`]),
            S(`${M(`P = \\dfrac{${cnt}}{36} = ${F(cnt, 36)}`)}.`, `$P(A) = \\dfrac{n(A)}{n(\\Omega)}$.`, `Rút gọn phân số.`, [`$\\dfrac{${cnt}}{36} = ${F(cnt, 36)}$.`])
          ], `${M("P = " + F(cnt, 36))}.`) }; },
      r => { const a = R(r, 3, 7), b = R(r, 2, 6), t = b * C(a, 2), m = C(a + b, 3);
        return { t: "num", c: { a, b }, q: `Nhóm có ${M(a)} bạn nam và ${M(b)} bạn nữ. Chọn ngẫu nhiên 3 bạn. Xác suất để có **đúng 1 bạn nữ** là (viết dạng ${M("a/b")})`, a: Fv(t, m),
          lg: LG("Đúng 1 nữ nghĩa là 1 nữ và 2 nam; đếm rồi chia cho số cách chọn 3 bạn bất kì.", [
            S(`${M(`n(\\Omega) = C_{${a + b}}^3 = ${m}`)}.`, `$C_n^3 = \\dfrac{n(n - 1)(n - 2)}{6}$.`, `Chọn 3 trong ${a + b} bạn.`, [`$\\dfrac{${a + b} \\cdot ${a + b - 1} \\cdot ${a + b - 2}}{6} = ${m}$.`]),
            S(`${M(`n(A) = C_{${b}}^1 \\cdot C_{${a}}^2 = ${b} \\cdot ${C(a, 2)} = ${t}`)}.`, `Quy tắc nhân: chọn nữ rồi chọn nam.`, `1 nữ từ ${b} nữ, 2 nam từ ${a} nam.`, [`$C_{${a}}^2 = ${C(a, 2)}$.`]),
            S(`${M(`P = \\dfrac{${t}}{${m}} = ${F(t, m)}`)}.`, `$P(A) = \\dfrac{n(A)}{n(\\Omega)}$.`, `Rút gọn.`, [`ƯCLN $= ${gcd(t, m)}$.`])
          ], `${M("P = " + F(t, m))}.`) }; }
    ],
    [ // 7. TỰ LUẬN – phương trình chứa căn, GTNN
      r => { const b = R(r, -2, 4), x0 = b + R(r, 2, 6), a = (x0 - b) ** 2 - x0, x1 = 2 * b + 1 - x0;
        return { t: "num", c: { a, b }, q: TL + `Giải phương trình ${M(`\\sqrt{x ${sg(a)}} = x ${sg(-b)}`)}. Điền nghiệm của phương trình.`, a: x0,
          lg: LG("Điều kiện vế phải không âm, bình phương hai vế đưa về phương trình bậc hai, rồi đối chiếu điều kiện.", [
            S(`Điều kiện ${M(`x \\ge ${b}`)}; bình phương: ${M(`x ${sg(a)} = (x ${sg(-b)})^2`)}.`, `$\\sqrt A = B \\Leftrightarrow B \\ge 0$ và $A = B^2$.`, `Vế phải phải không âm; khi đó bình phương hai vế.`, [`$x ${sg(-b)} \\ge 0$ khi $x \\ge ${b}$.`]),
            S(`${M(`x^2 ${sg(-(2 * b + 1))}x ${sg(b * b - a)} = 0`)}, nghiệm ${M(`x = ${x0}`)} hoặc ${M(`x = ${x1}`)}.`, `$(A - B)^2 = A^2 - 2AB + B^2$; giải phương trình bậc hai.`, `Khai triển vế phải, chuyển vế.`, [`$(x ${sg(-b)})^2 = x^2 ${sg(-2 * b)}x + ${b * b}$.`, `Hai nghiệm có tổng $${2 * b + 1}$, tích $${b * b - a}$.`]),
            S(`${M(`x = ${x1} < ${b}`)} loại; ${M(`x = ${x0}`)} nhận.`, `Đối chiếu điều kiện $x \\ge ${b}$.`, `Thử lại vào phương trình ban đầu.`, [`$\\sqrt{${x0} ${sg(a)}} = \\sqrt{${x0 + a}} = ${x0 - b}$ ✓.`], `Lỗi hay gặp: bình phương mà không đặt điều kiện vế phải không âm.`)
          ], `${M("x = " + x0)}.`) }; },
      r => { const s = 2 * R(r, 2, 9), mn = s * s / 2;
        return { t: "num", c: { s }, q: TL + `Cho hai số thực ${M("x, y")} thoả mãn ${M(`x + y = ${s}`)}. Tìm giá trị nhỏ nhất của ${M("P = x^2 + y^2")}.`, a: mn,
          lg: LG("Thế y = " + s + " − x, đưa P về tam thức bậc hai theo x rồi tìm giá trị nhỏ nhất.", [
            S(`${M(`P = x^2 + (${s} - x)^2 = 2x^2 - ${2 * s}x + ${s * s}`)}.`, `$(a - b)^2 = a^2 - 2ab + b^2$.`, `Rút y từ điều kiện rồi thay vào P.`, [`$(${s} - x)^2 = ${s * s} - ${2 * s}x + x^2$.`]),
            S(`${M(`P = 2(x - ${s / 2})^2 + ${mn} \\ge ${mn}`)}.`, `Tách bình phương: $a(x - x_0)^2 + k \\ge k$ khi $a > 0$.`, `Đặt 2 ra ngoài, thêm bớt để được bình phương.`, [`$2x^2 - ${2 * s}x = 2(x^2 - ${s}x) = 2[(x - ${s / 2})^2 - ${s * s / 4}]$.`, `$P = 2(x - ${s / 2})^2 - ${s * s / 2} + ${s * s} = 2(x - ${s / 2})^2 + ${mn}$.`]),
            S(`Dấu bằng khi ${M(`x = y = ${s / 2}`)}.`, `GTNN đạt được khi bình phương bằng 0.`, `Kiểm tra có x, y thoả mãn.`, [`$x = ${s / 2}$, $y = ${s} - ${s / 2} = ${s / 2}$.`], `Cách khác: $x^2 + y^2 \\ge \\dfrac{(x + y)^2}{2} = ${mn}$.`)
          ], `${M("P_{\\min} = " + mn)}.`) }; }
    ],
    [ // 8. TỰ LUẬN – lập phương trình, hình học
      r => { let v, d, t, Sd; for (let i = 0; i < 50; i++) { v = 5 * R(r, 6, 12); d = P(r, [5, 10, 15, 20]); t = P(r, [1, 2]); Sd = t * v * (v + d) / d; if (Number.isInteger(Sd) && Sd <= 600 && Sd % 10 === 0) break; }
        if (!(Number.isInteger(Sd) && Sd <= 600)) { v = 40; d = 10; t = 1; Sd = 200; }
        return { t: "num", c: { Sd, d, t }, q: TL + `Hai xe cùng đi quãng đường ${M(Sd)} km. Xe thứ hai đi nhanh hơn xe thứ nhất ${M(d)} km/h nên đến sớm hơn ${M(t)} giờ. Tính vận tốc xe thứ nhất (km/h).`, a: v,
          lg: LG("Gọi vận tốc xe thứ nhất là x, lập phương trình theo hiệu thời gian.", [
            S(`Gọi ${M("x")} (km/h, ${M("x > 0")}): ${M(`\\dfrac{${Sd}}{x} - \\dfrac{${Sd}}{x + ${d}} = ${t}`)}.`, `Thời gian $= \\dfrac{\\text{quãng đường}}{\\text{vận tốc}}$.`, `Xe thứ nhất đi lâu hơn ${t} giờ.`, [`Thời gian xe 1: $\\dfrac{${Sd}}{x}$; xe 2: $\\dfrac{${Sd}}{x + ${d}}$.`]),
            S(`${M(`x^2 + ${d}x - ${Sd * d / t} = 0`)}.`, `Quy đồng, khử mẫu.`, `Nhân hai vế với $x(x + ${d})$.`, [`$${Sd}(x + ${d}) - ${Sd}x = ${t}x(x + ${d})$.`, `$${Sd * d} = ${t}x^2 + ${t * d}x$, chia ${t}: $x^2 + ${d}x - ${Sd * d / t} = 0$.`]),
            S(`${M(`x = ${v}`)} (nhận), ${M(`x = ${-v - d}`)} (loại).`, `Giải phương trình bậc hai, đối chiếu $x > 0$.`, `Hai nghiệm có tổng $-${d}$, tích $-${Sd * d / t}$.`, [`$${v} + (${-v - d}) = -${d}$; $${v} \\cdot (${-v - d}) = -${Sd * d / t}$.`])
          ], `Vận tốc xe thứ nhất là ${v} km/h.`) }; },
      r => { const [p, q] = P(r, [[1, 4], [1, 9], [4, 9], [2, 8], [3, 12], [1, 16], [4, 16], [9, 16], [2, 18]]), k = P(r, [1, 2]), hb = p * k, hc = q * k, ah = Math.sqrt(hb * hc);
        return { t: "num", c: { hb, hc }, q: TL + `Cho tam giác ${M("ABC")} vuông tại ${M("A")}, đường cao ${M("AH")} với ${M(`HB = ${hb}`)} cm, ${M(`HC = ${hc}`)} cm. Tính độ dài ${M("AH")} (cm).`, a: ah,
          lg: LG("Dùng hệ thức giữa đường cao và hình chiếu trong tam giác vuông.", [
            S(`${M("AH^2 = HB \\cdot HC")}.`, `Trong tam giác vuông, bình phương đường cao bằng tích hai hình chiếu của hai cạnh góc vuông trên cạnh huyền.`, `Chứng minh: $\\triangle HBA \\backsim \\triangle HAC$ (g.g) nên $\\dfrac{HB}{HA} = \\dfrac{HA}{HC}$.`, [`$\\widehat{HBA} = \\widehat{HAC}$ (cùng phụ $\\widehat{C}$).`]),
            S(`${M(`AH^2 = ${hb} \\cdot ${hc} = ${hb * hc}`)}, ${M(`AH = ${ah}`)}.`, `$AH > 0$ nên $AH = \\sqrt{HB \\cdot HC}$.`, `Nhân rồi khai căn.`, [`$\\sqrt{${hb * hc}} = ${ah}$.`])
          ], `${M("AH = " + ah)} cm.`) }; }
    ],
    [ // 9. TỰ LUẬN – tham số, Viète
      r => { const a = P(r, [1, 2, 4]), b = 2 * a * P(r, [-3, -2, -1, 1, 2, 3]), m = -(b * b) / (4 * a);
        return { t: "num", c: { a, b }, q: TL + `Tìm ${M("m")} để đường thẳng ${M(`y = ${b}x + m`)} tiếp xúc với parabol ${M(`y = ${a === 1 ? "" : a}x^2`)}.`, a: m,
          lg: LG("Đường thẳng tiếp xúc parabol khi phương trình hoành độ giao điểm có nghiệm kép.", [
            S(`${M(`${a === 1 ? "" : a}x^2 ${sg(-b)}x - m = 0`)}.`, `Phương trình hoành độ giao điểm: $f(x) = g(x)$.`, `Cho hai vế bằng nhau rồi chuyển vế.`, [`$${a}x^2 = ${b}x + m$.`]),
            S(`${M(`\\Delta = ${b * b} + ${4 * a}m = 0`)}, nên ${M(`m = ${m}`)}.`, `Nghiệm kép khi $\\Delta = b^2 - 4ac = 0$.`, `Ở đây hệ số là $${a}$; $${-b}$; $-m$.`, [`$\\Delta = ${par(-b)}^2 - 4 \\cdot ${a} \\cdot (-m) = ${b * b} + ${4 * a}m$.`, `$m = -\\dfrac{${b * b}}{${4 * a}} = ${m}$.`])
          ], `${M("m = " + m)}.`) }; },
      r => { let m0, c, K, m1; for (let i = 0; i < 60; i++) { m0 = R(r, 0, 6); c = R(r, -4, 6); K = 2 * m0 * m0 + 8 * m0 + 4 - 2 * c; m1 = -4 - m0; if (2 * m0 + 1 - c >= 0 && 2 * m1 + 1 - c < 0) break; }
        if (!(2 * m0 + 1 - c >= 0 && 2 * m1 + 1 - c < 0)) { m0 = 1; c = 1; K = 12; m1 = -5; }
        return { t: "num", c: { c, K }, q: TL + `Tìm ${M("m")} để phương trình ${M(`x^2 - 2(m + 1)x + m^2 ${sg(c)} = 0`)} có hai nghiệm ${M("x_1, x_2")} thoả mãn ${M(`x_1^2 + x_2^2 = ${K}`)}.`, a: m0,
          lg: LG("Điều kiện có nghiệm $\\Delta' \\ge 0$, dùng Viète biến đổi $x_1^2 + x_2^2$ theo m, giải rồi đối chiếu điều kiện.", [
            S(`${M(`\\Delta' = (m + 1)^2 - (m^2 ${sg(c)}) = 2m ${sg(1 - c)} \\ge 0`)}.`, `Phương trình có hai nghiệm khi $\\Delta' = b'^2 - ac \\ge 0$.`, `$b' = -(m + 1)$, $a = 1$, $c = m^2 ${sg(c)}$.`, [`$(m + 1)^2 = m^2 + 2m + 1$.`, `Điều kiện: $m \\ge ${F(c - 1, 2)}$.`]),
            S(`${M(`x_1^2 + x_2^2 = S^2 - 2P = 2m^2 + 8m ${sg(4 - 2 * c)}`)}.`, `Viète: $S = x_1 + x_2 = 2(m + 1)$, $P = x_1x_2 = m^2 ${sg(c)}$; $x_1^2 + x_2^2 = S^2 - 2P$.`, `Thay S, P rồi thu gọn.`, [`$S^2 = 4m^2 + 8m + 4$, $2P = 2m^2 ${sg(2 * c)}$.`]),
            S(`${M(`2m^2 + 8m ${sg(4 - 2 * c - K)} = 0`)}: ${M(`m = ${m0}`)} hoặc ${M(`m = ${m1}`)}; chỉ ${M(`m = ${m0}`)} thoả mãn điều kiện.`, `Giải phương trình bậc hai, đối chiếu $\\Delta' \\ge 0$.`, `Hai nghiệm có tổng $-4$.`, [`$${m0} + (${m1}) = -4$.`, `$m = ${m1}$: $\\Delta' = ${2 * m1 + 1 - c} < 0$ nên loại.`], `Lỗi hay gặp: quên điều kiện $\\Delta' \\ge 0$ nên nhận cả hai giá trị.`)
          ], `${M("m = " + m0)}.`) }; }
    ],
    [ // 10. TỰ LUẬN – VDC: bất đẳng thức, cực trị hình học
      r => { const s = R(r, 1, 6), v = (1 + 2 / s) ** 2;
        return { t: "num", c: { s }, q: TL + `Cho ${M("a, b > 0")} thoả mãn ${M(`a + b = ${s}`)}. Tìm giá trị nhỏ nhất của ${M("P = \\left(1 + \\dfrac1a\\right)\\left(1 + \\dfrac1b\\right)")} (viết dạng ${M("a/b")} nếu cần).`, a: Fv((s + 2) ** 2, s * s),
          lg: LG("Khai triển P, dùng AM-GM để chặn dưới $\\dfrac1a + \\dfrac1b$ và $\\dfrac1{ab}$; dấu bằng khi $a = b$.", [
            S(`${M("P = 1 + \\dfrac1a + \\dfrac1b + \\dfrac1{ab} = 1 + \\dfrac{a + b}{ab} + \\dfrac1{ab} = 1 + \\dfrac{" + (s + 1) + "}{ab}")}.`, `Nhân hai ngoặc; $\\dfrac1a + \\dfrac1b = \\dfrac{a + b}{ab}$.`, `Thay $a + b = ${s}$.`, [`$(1 + \\dfrac1a)(1 + \\dfrac1b) = 1 + \\dfrac1a + \\dfrac1b + \\dfrac{1}{ab}$.`]),
            S(`${M(`ab \\le \\dfrac{(a + b)^2}{4} = ${fm(s * s / 4)}`)}.`, `AM-GM: $a + b \\ge 2\\sqrt{ab}$, nên $ab \\le \\dfrac{(a + b)^2}{4}$.`, `Tích lớn nhất khi hai số bằng nhau.`, [`$\\dfrac{${s * s}}{4} = ${fm(s * s / 4)}$.`]),
            S(`${M(`P \\ge 1 + \\dfrac{${s + 1}}{${fm(s * s / 4)}} = ${F((s + 2) ** 2, s * s)}`)}, dấu bằng khi ${M(`a = b = ${fm(s / 2)}`)}.`, `$ab$ càng nhỏ thì $\\dfrac{${s + 1}}{ab}$ càng lớn; dùng $ab \\le ${fm(s * s / 4)}$.`, `Thay chặn trên của ab.`, [`$\\dfrac{${s + 1}}{${fm(s * s / 4)}} = ${F(4 * (s + 1), s * s)}$.`, `$1 + ${F(4 * (s + 1), s * s)} = ${F((s + 2) ** 2, s * s)}$.`], `Kiểm tra lại: $\\left(1 + \\dfrac{2}{${s}}\\right)^2 = ${F((s + 2) ** 2, s * s)}$.`)
          ], `${M("P_{\\min} = " + F((s + 2) ** 2, s * s))}.`) }; },
      r => { const Rr = R(r, 2, 12), Smax = Rr * Rr;
        return { t: "num", c: { Rr }, q: TL + `Một hình chữ nhật có hai đỉnh nằm trên đường kính và hai đỉnh nằm trên nửa đường tròn bán kính ${M(Rr)} cm. Diện tích lớn nhất của hình chữ nhật là bao nhiêu ${M("\\text{cm}^2")}?`, a: Smax,
          lg: LG("Đặt nửa cạnh nằm trên đường kính là x, biểu diễn chiều cao theo định lí Pythagore, rồi dùng AM-GM.", [
            S(`Đặt nửa cạnh đáy ${M("x")}, chiều cao ${M(`h = \\sqrt{${Rr * Rr} - x^2}`)}; ${M(`S = 2x\\sqrt{${Rr * Rr} - x^2}`)}.`, `Định lí Pythagore: đỉnh trên nửa đường tròn cách tâm $R$ nên $x^2 + h^2 = R^2$.`, `Tâm O là trung điểm cạnh đáy (do đối xứng).`, [`$h^2 = ${Rr * Rr} - x^2$.`, `Đáy dài $2x$, diện tích $2x \\cdot h$.`]),
            S(`${M(`S = 2xh \\le x^2 + h^2 = ${Rr * Rr}`)}.`, `AM-GM: $2xh \\le x^2 + h^2$ (vì $(x - h)^2 \\ge 0$).`, `Áp dụng với $x^2 + h^2 = ${Rr * Rr}$.`, [`$(x - h)^2 \\ge 0$ nên $x^2 + h^2 \\ge 2xh$.`]),
            S(`Dấu bằng khi ${M(`x = h = \\dfrac{${Rr}}{\\sqrt 2}`)}; ${M(`S_{\\max} = ${Smax}`)}.`, `Dấu bằng của AM-GM khi hai số bằng nhau.`, `$x = h$ và $x^2 + h^2 = ${Rr * Rr}$.`, [`$2x^2 = ${Rr * Rr}$, $x = \\dfrac{${Rr}}{\\sqrt 2}$.`], `Mẹo nhớ: hình chữ nhật nội tiếp nửa đường tròn bán kính R có diện tích lớn nhất bằng $R^2$.`)
          ], `${Smax} ${M("\\text{cm}^2")}.`) }; }
    ]
  ];

  /* ---------- bổ sung: mỗi cảnh giới thêm 2 mẫu (đủ 4 mẫu / cảnh giới) ---------- */
  const isq = n => Number.isInteger(Math.sqrt(n));
  const V2 = [
    [ // 1
      r => { const b = R(r, -6, 6), c = R(r, -5, 12), D = b * b - 4 * c, ok = D < 0;
        return { t: "tf", c: { b, c }, q: `Mệnh đề ${M(`\\forall x \\in \\mathbb R,\\ x^2 ${sg(b)}x ${sg(c)} > 0`)} là mệnh đề đúng.`, a: ok,
          lg: LG("Tam thức bậc hai hệ số $a = 1 > 0$ luôn dương khi và chỉ khi $\\Delta < 0$.", [
            S(`${M(`\\Delta = ${par(b)}^2 - 4 \\cdot ${par(c)} = ${D}`)}.`, `$\\Delta = b^2 - 4ac$.`, `Ở đây $a = 1$, $b = ${b}$, $c = ${c}$.`, [`$${par(b)}^2 = ${b * b}$; $4 \\cdot ${par(c)} = ${4 * c}$.`]),
            S(`${D < 0 ? `${M("\\Delta < 0")} nên tam thức luôn dương` : `${M("\\Delta \\ge 0")} nên có ${M("x")} làm tam thức ${M("\\le 0")}`}.`, `$a > 0$, $\\Delta < 0$ thì $f(x) > 0$ với mọi $x$; $\\Delta \\ge 0$ thì $f$ có nghiệm.`, `So sánh $\\Delta$ với 0.`, [D < 0 ? `$${D} < 0$.` : `Tại nghiệm của tam thức, giá trị bằng 0, không lớn hơn 0.`], `Lỗi hay gặp: nhầm điều kiện $\\Delta \\le 0$ (khi $\\Delta = 0$ tam thức bằng 0 tại một điểm).`)
          ], `Mệnh đề ${ok ? "ĐÚNG" : "SAI"}.`) }; },
      r => { const n = R(r, 5, 9), k = R(r, 2, n - 2), v = C(n, k);
        return { t: "num", c: { n, k }, q: `Tập hợp ${M("A")} có ${M(n)} phần tử. Số tập con của ${M("A")} có đúng ${M(k)} phần tử là`, a: v,
          lg: LG("Mỗi tập con k phần tử là một cách chọn k phần tử không kể thứ tự: một tổ hợp.", [
            S(`Số tập con là ${M(`C_{${n}}^{${k}}`)}.`, `Số tập con k phần tử của tập n phần tử là $C_n^k$.`, `Tập con không quan tâm thứ tự phần tử.`, [`$n = ${n}$, $k = ${k}$.`]),
            S(`${M(`C_{${n}}^{${k}} = ${v}`)}.`, `$C_n^k = \\dfrac{n!}{k!(n - k)!}$.`, `Tính giai thừa rồi rút gọn.`, [`$C_{${n}}^{${k}} = \\dfrac{${n}!}{${k}! \\cdot ${n - k}!} = ${v}$.`])
          ], `${v}.`) }; }
    ],
    [ // 2
      r => { const u1 = R(r, -8, 10), d = R(r, -4, 6) || 3, p = R(r, 3, 6), q = p + R(r, 2, 6), up = u1 + (p - 1) * d, uq = u1 + (q - 1) * d;
        return { t: "num", c: { p, q, up, uq }, q: `Cấp số cộng có ${M(`u_{${p}} = ${up}`)} và ${M(`u_{${q}} = ${uq}`)}. Số hạng đầu ${M("u_1")} bằng`, a: u1,
          lg: LG("Hiệu hai số hạng cho công sai, rồi lùi về số hạng đầu.", [
            S(`${M(`d = \\dfrac{u_{${q}} - u_{${p}}}{${q} - ${p}} = \\dfrac{${uq - up}}{${q - p}} = ${d}`)}.`, `$u_q - u_p = (q - p)d$.`, `Từ $u_n = u_1 + (n - 1)d$ trừ vế theo vế.`, [`$u_{${q}} - u_{${p}} = ${uq} - ${par(up)} = ${uq - up}$.`, `$${uq - up} : ${q - p} = ${d}$.`]),
            S(`${M(`u_1 = u_{${p}} - ${p - 1}d = ${up} - ${p - 1} \\cdot ${par(d)} = ${u1}`)}.`, `$u_p = u_1 + (p - 1)d$.`, `Chuyển vế để tìm $u_1$.`, [`$${p - 1} \\cdot ${par(d)} = ${(p - 1) * d}$.`, `$${up} - ${par((p - 1) * d)} = ${u1}$.`])
          ], `${M("u_1 = " + u1)}.`) }; },
      r => { const u1 = R(r, 1, 6), q = P(r, [2, 3]), n = R(r, 4, 7), Sn = u1 * (q ** n - 1) / (q - 1);
        return { t: "num", c: { u1, q, n }, q: `Cấp số nhân có ${M("u_1 = " + u1)}, công bội ${M("q = " + q)}. Tổng ${M(n)} số hạng đầu bằng`, a: Sn,
          lg: LG("Dùng công thức tổng n số hạng đầu của cấp số nhân.", [
            S(`${M(`S_{${n}} = \\dfrac{u_1(q^{${n}} - 1)}{q - 1}`)}.`, `$S_n = \\dfrac{u_1(1 - q^n)}{1 - q} = \\dfrac{u_1(q^n - 1)}{q - 1}$ $(q \\ne 1)$.`, `Chọn dạng có $q^n - 1$ cho dễ tính khi $q > 1$.`, [`$q^{${n}} = ${q ** n}$.`]),
            S(`${M(`S_{${n}} = \\dfrac{${u1} \\cdot ${q ** n - 1}}{${q - 1}} = ${Sn}`)}.`, `Thay số.`, `Nhân rồi chia.`, [`$${u1} \\cdot ${q ** n - 1} = ${u1 * (q ** n - 1)}$; chia ${q - 1} được $${Sn}$.`])
          ], `${Sn}.`) }; }
    ],
    [ // 3
      r => { const k = P(r, [2, 3, 5]), m = R(r, 2, 4), n = R(r, -3, 7) || 5, a = k ** m;
        return { t: "num", c: { k, m, n }, q: `Tính ${M(`\\log_{${a}} ${n >= 0 ? k + "^{" + n + "}" : "\\dfrac{1}{" + k + "^{" + -n + "}}"}`)} (viết dạng ${M("a/b")} nếu cần).`, a: Fv(n, m),
          lg: LG("Đưa cơ số và biểu thức về cùng cơ số " + k + ".", [
            S(`${M(`${a} = ${k}^{${m}}`)}${n < 0 ? `, ${M(`\\dfrac{1}{${k}^{${-n}}} = ${k}^{${n}}`)}` : ""}.`, `$a^{-n} = \\dfrac{1}{a^n}$.`, `Phân tích cơ số ra luỹ thừa của ${k}.`, [`$${k}^{${m}} = ${a}$.`]),
            S(`${M(`\\log_{${k}^{${m}}} ${k}^{${n}} = \\dfrac{${n}}{${m}} = ${F(n, m)}`)}.`, `$\\log_{a^m} a^n = \\dfrac nm$.`, `Số mũ biểu thức chia số mũ cơ số.`, [`$\\dfrac{${n}}{${m}} = ${F(n, m)}$.`])
          ], `${M(F(n, m))}.`) }; },
      r => { const k = P(r, [2, 3, 5]), m = R(r, 1, 4), N = m * m + R(r, 0, 2 * m), c = 2 * m + 1;
        return { t: "num", c: { N }, q: `Bất phương trình ${M(`${k}^{x^2} \\le ${k}^{${N}}`)} có bao nhiêu nghiệm nguyên?`, a: c,
          lg: LG("Cơ số lớn hơn 1 nên so sánh số mũ giữ nguyên chiều.", [
            S(`${M(`x^2 \\le ${N}`)}.`, `$a > 1$: $a^u \\le a^v \\Leftrightarrow u \\le v$.`, `Cơ số ${k} > 1.`, [`Giữ chiều bất đẳng thức.`]),
            S(`${M(`-\\sqrt{${N}} \\le x \\le \\sqrt{${N}}`)}, với ${M(`${m} \\le \\sqrt{${N}} < ${m + 1}`)}.`, `$x^2 \\le c$ $(c \\ge 0) \\Leftrightarrow -\\sqrt c \\le x \\le \\sqrt c$.`, `Ước lượng căn để biết số nguyên lớn nhất.`, [`$${m}^2 = ${m * m} \\le ${N} < ${(m + 1) ** 2} = ${m + 1}^2$.`]),
            S(`${M(`x \\in \\{-${m}; \\dots; ${m}\\}`)}: có ${M(String(c))} số.`, `Từ $-m$ đến $m$ có $2m + 1$ số nguyên.`, `Đếm cả số 0.`, [`$2 \\cdot ${m} + 1 = ${c}$.`])
          ], `${c} nghiệm nguyên.`) }; }
    ],
    [ // 4
      r => { const b = R(r, -5, 5), c = R(r, -6, 8), x0 = R(r, -3, 3) || 2, y0 = c - x0 * x0;
        return { t: "num", c: { b, c, x0 }, q: `Tiếp tuyến của parabol ${M(`y = x^2 ${sg(b)}x ${sg(c)}`)} tại điểm có hoành độ ${M("x_0 = " + x0)} cắt trục tung tại điểm có tung độ bằng`, a: y0,
          lg: LG("Viết phương trình tiếp tuyến $y = f'(x_0)(x - x_0) + f(x_0)$ rồi cho $x = 0$.", [
            S(`${M(`f(${x0}) = ${x0 * x0 + b * x0 + c}`)}, ${M(`f'(${x0}) = ${2 * x0 + b}`)}.`, `$f'(x) = 2x ${sg(b)}$.`, `Tính giá trị hàm và đạo hàm tại $x_0$.`, [`$f(${x0}) = ${x0 * x0} ${sg(b * x0)} ${sg(c)} = ${x0 * x0 + b * x0 + c}$.`, `$f'(${x0}) = ${2 * x0} ${sg(b)} = ${2 * x0 + b}$.`]),
            S(`Tại ${M("x = 0")}: ${M(`y = ${2 * x0 + b} \\cdot (0 - ${par(x0)}) + ${x0 * x0 + b * x0 + c} = ${y0}`)}.`, `Tiếp tuyến tại $x_0$: $y = f'(x_0)(x - x_0) + f(x_0)$.`, `Giao với trục tung thì $x = 0$.`, [`$${2 * x0 + b} \\cdot ${par(-x0)} = ${-(2 * x0 + b) * x0}$.`, `$${-(2 * x0 + b) * x0} + ${par(x0 * x0 + b * x0 + c)} = ${y0}$.`])
          ], `${y0}.`) }; },
      r => { const a = P(r, [2, 3, -2]), b = R(r, -3, 3), n = P(r, [2, 3, 4]), x0 = R(r, -1, 2), v = n * a * (a * x0 + b) ** (n - 1);
        return { t: "num", c: { a, b, n, x0 }, q: `Cho ${M(`f(x) = (${a}x ${sg(b)})^{${n}}`)}. Tính ${M(`f'(${x0})`)}.`, a: v,
          lg: LG("Dùng đạo hàm hàm hợp $(u^n)' = nu^{n-1}u'$.", [
            S(`${M(`f'(x) = ${n} \\cdot ${a}(${a}x ${sg(b)})^{${n - 1}}`)}.`, `$(u^n)' = n u^{n-1} \\cdot u'$ với $u = ${a}x ${sg(b)}$, $u' = ${a}$.`, `Đạo hàm lớp ngoài rồi nhân đạo hàm lớp trong.`, [`$u' = ${a}$.`], `Lỗi hay gặp: quên nhân $u' = ${a}$.`),
            S(`${M(`f'(${x0}) = ${n * a} \\cdot ${par(a * x0 + b)}^{${n - 1}} = ${v}`)}.`, `Thay $x = ${x0}$.`, `Tính $u(${x0}) = ${a * x0 + b}$ trước.`, [`$${par(a * x0 + b)}^{${n - 1}} = ${(a * x0 + b) ** (n - 1)}$.`, `$${n * a} \\cdot ${par((a * x0 + b) ** (n - 1))} = ${v}$.`])
          ], `${v}.`) }; }
    ],
    [ // 5
      r => { const k = R(r, -4, 6), N = R(r, 8, 15), cnt = (k - 1) - (-N) + 1;
        return { t: "num", c: { k, N }, q: `Có bao nhiêu số nguyên ${M(`m \\in [-${N}; ${N}]`)} để hàm số ${M(`y = \\dfrac{x + m}{x ${sg(k)}}`)} đồng biến trên từng khoảng xác định?`, a: cnt,
          lg: LG("Hàm phân thức bậc nhất trên bậc nhất đồng biến trên từng khoảng khi $y' > 0$.", [
            S(`${M(`y' = \\dfrac{${k} - m}{(x ${sg(k)})^2}`)}.`, `$\\left(\\dfrac{ax + b}{cx + d}\\right)' = \\dfrac{ad - bc}{(cx + d)^2}$.`, `Ở đây $a = 1$, $b = m$, $c = 1$, $d = ${k}$.`, [`$ad - bc = 1 \\cdot ${par(k)} - m \\cdot 1 = ${k} - m$.`]),
            S(`${M(`${k} - m > 0`)} khi ${M(`m < ${k}`)}.`, `Mẫu luôn dương nên dấu $y'$ là dấu của tử.`, `Đồng biến cần $y' > 0$ (không lấy bằng vì hàm này $y'$ không đổi dấu).`, [`$m < ${k}$.`], `Lỗi hay gặp: lấy cả $m = ${k}$ (khi đó hàm là hằng số).`),
            S(`${M(`m \\in \\{-${N}; \\dots; ${k - 1}\\}`)}: có ${M(String(cnt))} số.`, `Số số nguyên từ $p$ đến $q$ là $q - p + 1$.`, `Kết hợp $m \\ge -${N}$.`, [`$${k - 1} - (-${N}) + 1 = ${cnt}$.`])
          ], `${cnt}.`) }; },
      r => { const a = P(r, [1, 2]), c = R(r, -10, 10), lay = P(r, ["max", "min"]), v = lay === "max" ? c + 2 * a ** 3 : c - 2 * a ** 3;
        return { t: "num", c: { a, c, lay }, q: `Giá trị ${lay === "max" ? "lớn nhất" : "nhỏ nhất"} của hàm số ${M(`y = x^3 - ${3 * a * a}x ${sg(c)}`)} trên đoạn ${M(`[0; ${2 * a}]`)} là`, a: v,
          lg: LG("Tìm điểm tới hạn trong đoạn, so sánh giá trị tại đó và tại hai đầu mút.", [
            S(`${M(`y' = 3x^2 - ${3 * a * a} = 0`)} khi ${M(`x = ${a}`)} (thuộc đoạn) hoặc ${M(`x = -${a}`)} (loại).`, `$(x^n)' = nx^{n-1}$.`, `Chỉ giữ nghiệm thuộc $[0; ${2 * a}]$.`, [`$x^2 = ${a * a}$, $x = \\pm ${a}$.`]),
            S(`${M(`y(0) = ${c}`)}, ${M(`y(${a}) = ${c - 2 * a ** 3}`)}, ${M(`y(${2 * a}) = ${c + 2 * a ** 3}`)}.`, `GTLN, GTNN trên đoạn: so sánh $f$ tại đầu mút và điểm tới hạn.`, `Thay từng giá trị.`, [`$y(${a}) = ${a ** 3} - ${3 * a ** 3} ${sg(c)} = ${c - 2 * a ** 3}$.`, `$y(${2 * a}) = ${8 * a ** 3} - ${6 * a ** 3} ${sg(c)} = ${c + 2 * a ** 3}$.`]),
            S(`Giá trị ${lay === "max" ? "lớn nhất" : "nhỏ nhất"} là ${M(String(v))}.`, `So sánh ba số.`, `Chọn số ${lay === "max" ? "lớn nhất" : "nhỏ nhất"}.`, [`$${c - 2 * a ** 3} < ${c} < ${c + 2 * a ** 3}$.`])
          ], `${v}.`) }; }
    ],
    [ // 6
      r => { const a = R(r, 1, 6), m = R(r, 2, 9), v = a * (m - 1);
        return { t: "num", c: { a, m }, q: `Tính ${M(`\\displaystyle\\int_0^{\\ln ${m}} ${a === 1 ? "" : a}e^x\\,dx`)}.`, a: v,
          lg: LG("Nguyên hàm của $e^x$ là chính nó; dùng $e^{\\ln m} = m$.", [
            S(`${M(`= ${a === 1 ? "" : a}e^x\\Big|_0^{\\ln ${m}}`)}.`, `$\\int e^x dx = e^x + C$; $\\int_a^b f = F(b) - F(a)$.`, `Hằng số ${a} đưa ra ngoài.`, [`Nguyên hàm $F(x) = ${a}e^x$.`]),
            S(`${M(`${a}(e^{\\ln ${m}} - e^0) = ${a}(${m} - 1) = ${v}`)}.`, `$e^{\\ln m} = m$; $e^0 = 1$.`, `Thay cận.`, [`$${a} \\cdot ${m - 1} = ${v}$.`])
          ], `${v}.`) }; },
      r => { const h = 2 * R(r, 1, 6), k = h * h / 2;
        return { t: "num", c: { h }, q: `Thể tích khối tròn xoay khi quay hình phẳng giới hạn bởi ${M("y = \\sqrt x")}, ${M("y = 0")}, ${M("x = 0")}, ${M("x = " + h)} quanh trục ${M("Ox")} là ${M("V = k\\pi")}. Tìm ${M("k")}.`, a: k,
          lg: LG("Dùng công thức thể tích khối tròn xoay quanh Ox.", [
            S(`${M(`V = \\pi\\int_0^{${h}} (\\sqrt x)^2 dx = \\pi\\int_0^{${h}} x\\,dx`)}.`, `$V = \\pi\\int_a^b f^2(x)\\,dx$.`, `Bình phương hàm số trước khi tích phân.`, [`$(\\sqrt x)^2 = x$.`]),
            S(`${M(`V = \\pi \\cdot \\dfrac{x^2}{2}\\Big|_0^{${h}} = ${k}\\pi`)}.`, `$\\int x\\,dx = \\dfrac{x^2}{2}$.`, `Thay cận.`, [`$\\dfrac{${h}^2}{2} = ${k}$.`])
          ], `${M("k = " + k)}.`) }; }
    ],
    [ // 7
      r => { const n = R(r, 2, 6), t = 2 ** n - 1, m = 2 ** n;
        return { t: "num", c: { n }, q: `Gieo một đồng xu cân đối ${M(n)} lần. Xác suất để có ít nhất một lần xuất hiện mặt ngửa là (viết dạng ${M("a/b")})`, a: Fv(t, m),
          lg: LG("“Ít nhất một” thì tính qua biến cố đối: không lần nào ngửa.", [
            S(`${M(`P(\\overline A) = \\left(\\dfrac12\\right)^{${n}} = \\dfrac{1}{${m}}`)}.`, `Các lần gieo độc lập: $P(A_1A_2\\cdots) = P(A_1)P(A_2)\\cdots$.`, `Không lần nào ngửa = mọi lần đều sấp.`, [`Mỗi lần sấp có xác suất $\\dfrac12$.`]),
            S(`${M(`P(A) = 1 - \\dfrac{1}{${m}} = ${F(t, m)}`)}.`, `$P(A) = 1 - P(\\overline A)$.`, `Lấy 1 trừ.`, [`$\\dfrac{${m} - 1}{${m}} = ${F(t, m)}$.`])
          ], `${M(F(t, m))}.`) }; },
      r => { const n = R(r, 4, 7); let f = 1; for (let i = 2; i < n; i++) f *= i; const v = 2 * f;
        return { t: "num", c: { n }, q: `Có bao nhiêu cách xếp ${M(n)} bạn, trong đó có An và Bình, thành một hàng ngang sao cho An và Bình đứng cạnh nhau?`, a: v,
          lg: LG("Buộc An và Bình thành một “khối”, xếp các khối, rồi đổi chỗ trong khối.", [
            S(`Coi An – Bình là 1 khối: xếp ${M(n - 1)} phần tử, có ${M(`${n - 1}! = ${f}`)} cách.`, `Hoán vị $P_n = n!$.`, `${n} bạn nhưng 2 bạn gộp thành 1 khối nên còn ${n - 1} phần tử.`, [`$${n - 1}! = ${f}$.`]),
            S(`Trong khối có ${M("2! = 2")} cách; tổng ${M(`2 \\cdot ${f} = ${v}`)}.`, `Quy tắc nhân.`, `An đứng trái hoặc Bình đứng trái.`, [`$2 \\cdot ${f} = ${v}$.`], `Lỗi hay gặp: quên nhân 2 cho việc đổi chỗ An và Bình.`)
          ], `${v} cách.`) }; }
    ],
    [ // 8
      r => { const pts = [0, 1, 2].map(() => [R(r, -6, 6), R(r, -6, 6), R(r, -6, 6)]); let s = pts[0][0] + pts[1][0] + pts[2][0]; if (s % 3) { pts[2][0] += 3 - ((s % 3) + 3) % 3; s = pts[0][0] + pts[1][0] + pts[2][0]; } const g = s / 3;
        return { t: "num", c: { pts }, q: `Trong không gian ${M("Oxyz")}, cho ${M(`A(${pts[0].join("; ")})`)}, ${M(`B(${pts[1].join("; ")})`)}, ${M(`C(${pts[2].join("; ")})`)}. Hoành độ trọng tâm ${M("G")} của tam giác ${M("ABC")} là`, a: g,
          lg: LG("Toạ độ trọng tâm là trung bình cộng toạ độ ba đỉnh.", [
            S(`${M(`x_G = \\dfrac{${pts[0][0]} + ${par(pts[1][0])} + ${par(pts[2][0])}}{3}`)}.`, `$x_G = \\dfrac{x_A + x_B + x_C}{3}$.`, `Chỉ cần hoành độ.`, [`Tổng hoành độ $= ${s}$.`]),
            S(`${M(`x_G = \\dfrac{${s}}{3} = ${g}`)}.`, `Chia 3.`, `$${s} : 3 = ${g}$.`, [`$x_G = ${g}$.`])
          ], `${g}.`) }; },
      r => { const a = R(r, -4, 4), b = R(r, -4, 4), c = R(r, -4, 4), Rr = R(r, 1, 6), d = a * a + b * b + c * c - Rr * Rr;
        const t = (v, s) => v === 0 ? "" : ` ${v > 0 ? "-" : "+"} ${Math.abs(2 * v)}${s}`;
        return { t: "num", c: { a, b, c, d }, q: `Mặt cầu ${M(`x^2 + y^2 + z^2${t(a, "x")}${t(b, "y")}${t(c, "z")} ${sg(d)} = 0`)} có bán kính bằng`, a: Rr,
          lg: LG("Đọc tâm từ hệ số bậc nhất, rồi tính bán kính.", [
            S(`Tâm ${M(`I(${a}; ${b}; ${c})`)}.`, `$x^2 + y^2 + z^2 - 2ax - 2by - 2cz + d = 0$ có tâm $I(a; b; c)$.`, `Hệ số của x là $-2a$, nên $a$ bằng hệ số chia $-2$.`, [`$a = ${a}$, $b = ${b}$, $c = ${c}$, $d = ${d}$.`]),
            S(`${M(`R = \\sqrt{${a * a} + ${b * b} + ${c * c} - ${par(d)}} = \\sqrt{${Rr * Rr}} = ${Rr}`)}.`, `$R = \\sqrt{a^2 + b^2 + c^2 - d}$ (cần $a^2 + b^2 + c^2 - d > 0$).`, `Thay số.`, [`$${a * a + b * b + c * c} - ${par(d)} = ${Rr * Rr}$.`])
          ], `${M("R = " + Rr)}.`) }; }
    ],
    [ // 9
      r => { const xs = Array.from({ length: 6 }, () => R(r, 2, 20)).sort((x, y) => x - y), md = (xs[2] + xs[3]) / 2, sh = SH(r, xs);
        return { t: "num", c: { xs: sh }, q: `Trung vị của mẫu số liệu ${M(sh.join(";\\ "))} là (viết số thập phân nếu cần)`, a: md,
          lg: LG("Sắp xếp tăng dần; số giá trị chẵn nên trung vị là trung bình cộng hai số ở giữa.", [
            S(`Sắp xếp: ${M(xs.join(";\\ "))}.`, `Trung vị: sắp xếp mẫu theo thứ tự không giảm.`, `Viết lại từ nhỏ đến lớn.`, [`Có 6 giá trị.`]),
            S(`${M(`M_e = \\dfrac{${xs[2]} + ${xs[3]}}{2} = ${fm(md)}`)}.`, `$n$ chẵn: $M_e$ là trung bình cộng của giá trị thứ $\\dfrac n2$ và $\\dfrac n2 + 1$.`, `Giá trị thứ 3 và thứ 4.`, [`$\\dfrac{${xs[2] + xs[3]}}{2} = ${fm(md)}$.`], `Lỗi hay gặp: lấy số ở giữa khi chưa sắp xếp.`)
          ], `${fm(md)}.`) }; },
      r => { const xs = Array.from({ length: 7 }, () => R(r, 1, 30)), rg = Math.max(...xs) - Math.min(...xs);
        return { t: "num", c: { xs }, q: `Khoảng biến thiên của mẫu số liệu ${M(xs.join(";\\ "))} là`, a: rg,
          lg: LG("Lấy giá trị lớn nhất trừ giá trị nhỏ nhất.", [
            S(`Lớn nhất ${M(Math.max(...xs))}, nhỏ nhất ${M(Math.min(...xs))}.`, `Khoảng biến thiên $R = x_{\\max} - x_{\\min}$.`, `Dò toàn bộ mẫu.`, [`$x_{\\max} = ${Math.max(...xs)}$, $x_{\\min} = ${Math.min(...xs)}$.`]),
            S(`${M(`R = ${Math.max(...xs)} - ${Math.min(...xs)} = ${rg}`)}.`, `Trừ hai số.`, `Hiệu.`, [`$${rg}$.`])
          ], `${rg}.`) }; }
    ],
    [ // 10
      r => { const rr = P(r, [5, 6, 7, 8, 9, 10, 12]); let n = 0, v = 1; while (v < 2) { v *= 1 + rr / 100; n++; }
        return { t: "num", c: { rr }, q: `Gửi tiết kiệm theo hình thức lãi kép, lãi suất ${M(rr + "\\%")}/năm. Sau ít nhất bao nhiêu năm thì số tiền (cả gốc và lãi) gấp đôi số tiền ban đầu?`, a: n,
          lg: LG("Lập bất phương trình $(1 + r)^n \\ge 2$ rồi lấy lôgarit.", [
            S(`${M(`(1 + ${fm(rr / 100)})^n \\ge 2`)}.`, `Lãi kép: $T_n = A(1 + r)^n$.`, `Gấp đôi nghĩa là $T_n \\ge 2A$.`, [`Chia hai vế cho $A > 0$.`]),
            S(`${M(`n \\ge \\log_{${fm(1 + rr / 100)}} 2 \\approx ${fm(Math.round(Math.log(2) / Math.log(1 + rr / 100) * 100) / 100)}`)}.`, `$a > 1$: $a^n \\ge b \\Leftrightarrow n \\ge \\log_a b$; đổi cơ số $\\log_a 2 = \\dfrac{\\ln 2}{\\ln a}$.`, `Dùng máy tính.`, [`$\\dfrac{\\ln 2}{\\ln ${fm(1 + rr / 100)}} \\approx ${fm(Math.round(Math.log(2) / Math.log(1 + rr / 100) * 100) / 100)}$.`]),
            S(`n nguyên nhỏ nhất là ${M(n)}.`, `Làm tròn lên số nguyên.`, `n phải là số năm nguyên.`, [`$n = ${n}$.`], `Lỗi hay gặp: làm tròn xuống (khi đó chưa đủ gấp đôi).`)
          ], `${n} năm.`) }; },
      r => { const x0 = 2 * R(r, 1, 5), V0 = x0 ** 3 / 2, Smin = 3 * x0 * x0;
        return { t: "num", c: { V0 }, q: `Cần làm một thùng hình hộp chữ nhật **không nắp**, đáy hình vuông, thể tích ${M(V0)} ${M("\\text{dm}^3")}. Diện tích vật liệu nhỏ nhất là bao nhiêu ${M("\\text{dm}^2")}?`, a: Smin,
          lg: LG("Gọi cạnh đáy x, biểu diễn chiều cao theo thể tích, lập hàm diện tích rồi tìm GTNN.", [
            S(`${M(`h = \\dfrac{${V0}}{x^2}`)}; ${M(`S(x) = x^2 + 4xh = x^2 + \\dfrac{${4 * V0}}{x}`)}.`, `$V = x^2h$; diện tích = đáy + 4 mặt bên.`, `Không nắp nên chỉ 1 đáy.`, [`$4xh = 4x \\cdot \\dfrac{${V0}}{x^2} = \\dfrac{${4 * V0}}{x}$.`]),
            S(`${M(`S'(x) = 2x - \\dfrac{${4 * V0}}{x^2} = 0`)} khi ${M(`x^3 = ${2 * V0}`)}, ${M(`x = ${x0}`)}.`, `GTNN tại điểm $S'$ đổi dấu từ $-$ sang $+$.`, `Giải $S' = 0$.`, [`$2x^3 = ${4 * V0}$, $x^3 = ${2 * V0}$, $x = ${x0}$.`]),
            S(`${M(`S(${x0}) = ${x0 * x0} + \\dfrac{${4 * V0}}{${x0}} = ${Smin}`)}.`, `Thay vào $S(x)$.`, `Tính.`, [`$\\dfrac{${4 * V0}}{${x0}} = ${4 * V0 / x0}$.`, `$${x0 * x0} + ${4 * V0 / x0} = ${Smin}$.`])
          ], `${Smin} ${M("\\text{dm}^2")}.`) }; }
    ]
  ];
  const T2 = [
    [ // 1
      r => { const k = R(r, -4, 4) || 2, x1 = R(r, -4, 4), y1 = R(r, -6, 6), c = R(r, -6, 6), b = y1 - k * x1; if (b === c) return T2[0][0](r);
        return { t: "num", c: { k, x1, y1 }, q: `Đường thẳng ${M("y = ax + b")} đi qua ${M(`M(${x1}; ${y1})`)} và song song với đường thẳng ${M(`y = ${k}x ${sg(c)}`)}. Giá trị của ${M("b")} là`, a: b,
          lg: LG("Song song thì cùng hệ số góc; thay toạ độ M để tìm b.", [
            S(`${M(`a = ${k}`)}.`, `Hai đường thẳng $y = ax + b$, $y = a'x + b'$ song song khi $a = a'$, $b \\ne b'$.`, `Lấy hệ số góc của đường thẳng đã cho.`, [`$a = ${k}$.`]),
            S(`${M(`${y1} = ${k} \\cdot ${par(x1)} + b`)}, nên ${M(`b = ${b}`)}.`, `Điểm thuộc đường thẳng thì toạ độ thoả mãn phương trình.`, `Thay $x = ${x1}$, $y = ${y1}$.`, [`$${k} \\cdot ${par(x1)} = ${k * x1}$.`, `$b = ${y1} - ${par(k * x1)} = ${b}$ (khác ${c} nên song song, không trùng).`])
          ], `${M("b = " + b)}.`) }; },
      r => { const p = R(r, -5, 5), q = R(r, -8, 10), y = q - p * p;
        return { t: "num", c: { p, q }, q: `Tung độ đỉnh của parabol ${M(`y = x^2 ${sg(-2 * p)}x ${sg(q)}`)} là`, a: y,
          lg: LG("Hoành độ đỉnh $x = -\\dfrac{b}{2a}$, thay vào hàm số.", [
            S(`${M(`x_I = -\\dfrac{${-2 * p}}{2} = ${p}`)}.`, `Đỉnh parabol $y = ax^2 + bx + c$: $x_I = -\\dfrac{b}{2a}$.`, `$a = 1$, $b = ${-2 * p}$.`, [`$-\\dfrac{${-2 * p}}{2 \\cdot 1} = ${p}$.`]),
            S(`${M(`y_I = ${par(p)}^2 ${sg(-2 * p)} \\cdot ${par(p)} ${sg(q)} = ${y}`)}.`, `Thay $x_I$ vào hàm số (hoặc $y_I = -\\dfrac{\\Delta}{4a}$).`, `Tính từng hạng tử.`, [`$${p * p} ${sg(-2 * p * p)} ${sg(q)} = ${y}$.`])
          ], `${y}.`) }; }
    ],
    [ // 2
      r => { const m = R(r, 1, 9), n = R(r, 1, 9), c = m + n + 1;
        return { t: "num", c: { m, n }, q: `Có bao nhiêu số nguyên ${M("x")} để biểu thức ${M(`\\sqrt{${m} - x} + \\sqrt{x + ${n}}`)} xác định?`, a: c,
          lg: LG("Mỗi căn bậc hai xác định khi biểu thức dưới căn không âm.", [
            S(`${M(`${m} - x \\ge 0`)} và ${M(`x + ${n} \\ge 0`)}: ${M(`-${n} \\le x \\le ${m}`)}.`, `$\\sqrt A$ xác định khi $A \\ge 0$.`, `Giải từng bất phương trình rồi lấy giao.`, [`$x \\le ${m}$; $x \\ge -${n}$.`]),
            S(`Có ${M(`${m} - (-${n}) + 1 = ${c}`)} số nguyên.`, `Từ $p$ đến $q$ có $q - p + 1$ số nguyên.`, `Đếm.`, [`$${c}$.`])
          ], `${c}.`) }; },
      r => { const a = R(r, -6, 6), b = R(r, 1, 9), s = 2 * a;
        return { t: "num", c: { a, b }, q: `Tổng các nghiệm của phương trình ${M(`|x ${sg(-a)}| = ${b}`)} là`, a: s,
          lg: LG("Phá dấu giá trị tuyệt đối: hai trường hợp.", [
            S(`${M(`x ${sg(-a)} = ${b}`)} hoặc ${M(`x ${sg(-a)} = -${b}`)}.`, `$|A| = b$ $(b > 0)$ khi $A = b$ hoặc $A = -b$.`, `Viết hai phương trình.`, [`$b = ${b} > 0$.`]),
            S(`${M(`x = ${a + b}`)} hoặc ${M(`x = ${a - b}`)}; tổng ${M(String(s))}.`, `Chuyển vế.`, `Cộng hai nghiệm.`, [`$${a + b} + ${par(a - b)} = ${s}$.`])
          ], `${s}.`) }; }
    ],
    [ // 3
      r => { const t = R(r, 1, 5), num = t * t, den = 1 + t * t;
        return { t: "num", c: { t }, q: `Cho góc nhọn ${M("\\alpha")} có ${M(`\\tan\\alpha = ${t}`)}. Tính ${M("\\sin^2\\alpha")} (viết dạng ${M("a/b")}).`, a: Fv(num, den),
          lg: LG("Tìm $\\cos^2\\alpha$ từ $1 + \\tan^2\\alpha$, rồi suy ra $\\sin^2\\alpha$.", [
            S(`${M(`\\cos^2\\alpha = \\dfrac{1}{1 + ${t * t}} = \\dfrac{1}{${den}}`)}.`, `$1 + \\tan^2\\alpha = \\dfrac{1}{\\cos^2\\alpha}$.`, `Thay $\\tan\\alpha = ${t}$.`, [`$1 + ${t}^2 = ${den}$.`]),
            S(`${M(`\\sin^2\\alpha = 1 - \\dfrac{1}{${den}} = ${F(num, den)}`)}.`, `$\\sin^2\\alpha + \\cos^2\\alpha = 1$.`, `Lấy 1 trừ.`, [`$\\dfrac{${den} - 1}{${den}} = ${F(num, den)}$.`])
          ], `${M(F(num, den))}.`) }; },
      r => { const L = [["\\sin(\\pi - x) = \\sin x", 1, "góc bù: sin bằng nhau"], ["\\cos(\\pi - x) = \\cos x", 0, "góc bù: $\\cos(\\pi - x) = -\\cos x$"], ["\\cos(-x) = \\cos x", 1, "góc đối: cos bằng nhau"], ["\\sin(-x) = \\sin x", 0, "góc đối: $\\sin(-x) = -\\sin x$"], ["\\sin\\left(\\dfrac\\pi2 - x\\right) = \\cos x", 1, "góc phụ: sin góc này bằng cos góc kia"], ["\\tan(\\pi + x) = \\tan x", 1, "hơn kém $\\pi$: tan bằng nhau"], ["\\cos(\\pi + x) = \\cos x", 0, "hơn kém $\\pi$: $\\cos(\\pi + x) = -\\cos x$"], ["\\sin 2x = 2\\sin x", 0, "nhân đôi: $\\sin 2x = 2\\sin x\\cos x$"], ["\\cos 2x = 1 - 2\\sin^2 x", 1, "nhân đôi theo sin"]], it = P(r, L);
        return { t: "tf", c: { i: L.indexOf(it) }, q: `Với mọi ${M("x")}, ta có ${M(it[0])}.`, a: !!it[1],
          lg: LG("Đối chiếu với công thức giá trị lượng giác của các góc có liên quan đặc biệt / công thức nhân đôi.", [
            S(`Công thức đúng: ${it[2]}.`, `Cos đối, sin bù, phụ chéo, hơn kém $\\pi$ tang côtang; $\\sin 2x = 2\\sin x\\cos x$, $\\cos 2x = 1 - 2\\sin^2x$.`, `Xác định cặp góc thuộc loại nào rồi đọc công thức.`, [`So sánh với khẳng định của đề.`], it[1] ? "" : `Kiểm tra lại: thử $x = \\dfrac\\pi6$ hoặc $x = \\dfrac\\pi3$ thấy hai vế khác nhau.`)
          ], `Khẳng định ${it[1] ? "ĐÚNG" : "SAI"}.`) }; }
    ],
    [ // 4
      r => { const [p, q, c] = P(r, [[3, 4, 5], [6, 8, 10], [5, 12, 13], [8, 6, 10]]), u = [R(r, -4, 4), R(r, -4, 4)], v = [p - u[0], q - u[1]];
        return { t: "num", c: { u, v }, q: `Cho ${M(`\\vec u = (${u[0]}; ${u[1]})`)}, ${M(`\\vec v = (${v[0]}; ${v[1]})`)}. Độ dài ${M("|\\vec u + \\vec v|")} bằng`, a: c,
          lg: LG("Cộng toạ độ rồi tính độ dài.", [
            S(`${M(`\\vec u + \\vec v = (${p}; ${q})`)}.`, `$\\vec u + \\vec v = (x + x'; y + y')$.`, `Cộng từng toạ độ.`, [`$${u[0]} + ${par(v[0])} = ${p}$; $${u[1]} + ${par(v[1])} = ${q}$.`]),
            S(`${M(`|\\vec u + \\vec v| = \\sqrt{${p * p} + ${q * q}} = ${c}`)}.`, `$|(x; y)| = \\sqrt{x^2 + y^2}$.`, `Bình phương, cộng, khai căn.`, [`$\\sqrt{${c * c}} = ${c}$.`], `Lỗi hay gặp: cộng độ dài $|\\vec u| + |\\vec v|$.`)
          ], `${c}.`) }; },
      r => { const c = P(r, [-3, -2, -1, 1, 2, 3, 4]), a = R(r, -5, 5) || 2, m = R(r, -6, 6), b = -m * c / a; if (!Number.isInteger(b) || b === 0) return T2[3][1](r);
        return { t: "num", c: { a, b, c }, q: `Cho ${M(`\\vec u = (${a}; m)`)} và ${M(`\\vec v = (${b}; ${c})`)}. Tìm ${M("m")} để ${M("\\vec u \\perp \\vec v")}.`, a: m,
          lg: LG("Hai vectơ vuông góc khi tích vô hướng bằng 0.", [
            S(`${M(`${a} \\cdot ${par(b)} + m \\cdot ${par(c)} = 0`)}.`, `$\\vec u \\perp \\vec v \\Leftrightarrow xx' + yy' = 0$.`, `Thay toạ độ.`, [`$${a} \\cdot ${par(b)} = ${a * b}$.`]),
            S(`${M(`${c}m = ${-a * b}`)}, ${M(`m = ${m}`)}.`, `Giải phương trình bậc nhất.`, `Chia hai vế cho ${c}.`, [`$${-a * b} : ${par(c)} = ${m}$.`])
          ], `${M("m = " + m)}.`) }; }
    ],
    [ // 5
      r => { const n = R(r, 8, 15), k = R(r, 2, 4), v = C(n, k);
        return { t: "num", c: { n, k }, q: `Có bao nhiêu cách chọn ${M(k)} học sinh từ ${M(n)} học sinh để đi trực nhật?`, a: v,
          lg: LG("Nhóm trực nhật không phân biệt vai trò: tổ hợp.", [
            S(`Số cách ${M(`C_{${n}}^{${k}}`)}.`, `Chọn $k$ phần tử không kể thứ tự từ $n$ phần tử: $C_n^k$.`, `Các bạn trong nhóm như nhau, không có chức vụ.`, [`$n = ${n}$, $k = ${k}$.`]),
            S(`${M(`C_{${n}}^{${k}} = ${v}`)}.`, `$C_n^k = \\dfrac{n!}{k!(n - k)!}$.`, `Tính.`, [`$${v}$.`])
          ], `${v} cách.`) }; },
      r => { const n = R(r, 4, 7); const E = []; for (let d = 0; d <= n; d += 2) E.push(d); const c0 = n * (n - 1), c1 = (E.length - 1) * (n - 1) * (n - 1), v = c0 + c1;
        return { t: "num", c: { n }, q: `Từ các chữ số ${M(`0; 1; 2; \\dots; ${n}`)} lập được bao nhiêu số **chẵn** có 3 chữ số khác nhau?`, a: v,
          lg: LG("Chia hai trường hợp theo chữ số hàng đơn vị: bằng 0 hoặc là số chẵn khác 0 (vì chữ số đầu phải khác 0).", [
            S(`Tận cùng 0: ${M(`${n} \\cdot ${n - 1} = ${c0}`)} số.`, `Quy tắc nhân.`, `Hàng trăm chọn từ ${n} chữ số khác 0; hàng chục chọn từ ${n - 1} chữ số còn lại.`, [`Hàng đơn vị: 1 cách (là 0).`]),
            S(`Tận cùng là ${E.slice(1).join("; ")}: ${M(`${E.length - 1} \\cdot ${n - 1} \\cdot ${n - 1} = ${c1}`)} số.`, `Quy tắc nhân; chữ số đầu khác 0 và khác chữ số cuối.`, `Hàng đơn vị: ${E.length - 1} cách; hàng trăm: bỏ 0 và chữ số cuối còn ${n - 1}; hàng chục: còn ${n - 1}.`, [`$${E.length - 1} \\cdot ${n - 1} \\cdot ${n - 1} = ${c1}$.`]),
            S(`Tổng ${M(`${c0} + ${c1} = ${v}`)}.`, `Quy tắc cộng.`, `Hai trường hợp không trùng nhau.`, [`$${v}$.`], `Lỗi hay gặp: không tách trường hợp số 0 nên đếm cả số có chữ số 0 đứng đầu.`)
          ], `${v} số.`) }; }
    ],
    [ // 6
      r => { const N = R(r, 20, 60), a = P(r, [2, 3]), b = P(r, [5, 7]), cnt = Math.floor(N / a) + Math.floor(N / b) - Math.floor(N / (a * b));
        return { t: "num", c: { N, a, b }, q: `Chọn ngẫu nhiên một số từ ${M(`1`)} đến ${M(N)}. Xác suất chọn được số chia hết cho ${M(a)} hoặc cho ${M(b)} là (viết dạng ${M("a/b")})`, a: Fv(cnt, N),
          lg: LG("Đếm bội của " + a + ", của " + b + ", trừ phần chung là bội của " + a * b + ".", [
            S(`Bội của ${a}: ${M(Math.floor(N / a))}; của ${b}: ${M(Math.floor(N / b))}; của ${a * b}: ${M(Math.floor(N / (a * b)))}.`, `Số bội của $k$ từ 1 đến $N$ là $\\left[\\dfrac Nk\\right]$.`, `${a}, ${b} nguyên tố cùng nhau nên bội chung là bội của ${a * b}.`, [`$\\left[\\dfrac{${N}}{${a}}\\right] = ${Math.floor(N / a)}$, …`]),
            S(`${M(`n(A) = ${Math.floor(N / a)} + ${Math.floor(N / b)} - ${Math.floor(N / (a * b))} = ${cnt}`)}; ${M(`P = ${F(cnt, N)}`)}.`, `$n(A \\cup B) = n(A) + n(B) - n(A \\cap B)$; $P = \\dfrac{n(A)}{n(\\Omega)}$.`, `Trừ phần bị đếm hai lần, chia cho ${N}.`, [`$\\dfrac{${cnt}}{${N}} = ${F(cnt, N)}$.`])
          ], `${M(F(cnt, N))}.`) }; },
      r => { const p1 = P(r, [5, 6, 7, 8, 9]), p2 = P(r, [5, 6, 7, 8, 9]), v = p1 * p2 / 100;
        return { t: "num", c: { p1, p2 }, q: `Hai xạ thủ bắn độc lập, xác suất trúng lần lượt là ${M(fm(p1 / 10))} và ${M(fm(p2 / 10))}. Xác suất cả hai cùng trúng là (viết số thập phân)`, a: v,
          lg: LG("Hai biến cố độc lập: nhân xác suất.", [
            S(`${M(`P(AB) = P(A) \\cdot P(B)`)}.`, `A, B độc lập thì $P(AB) = P(A)P(B)$.`, `Hai người bắn không ảnh hưởng nhau.`, [`$P(A) = ${fm(p1 / 10)}$, $P(B) = ${fm(p2 / 10)}$.`]),
            S(`${M(`${fm(p1 / 10)} \\cdot ${fm(p2 / 10)} = ${fm(v)}`)}.`, `Nhân hai số thập phân.`, `Tính.`, [`$${p1} \\cdot ${p2} = ${p1 * p2}$, chia 100.`])
          ], `${fm(v)}.`) }; }
    ],
    [ // 7 – tự luận
      r => { const a = R(r, -6, 4), b = a + R(r, 1, 8), S0 = a + b, P0 = a * b;
        return { t: "num", c: { S0, P0 }, q: TL + `Giải phương trình ${M(`x^2 ${sg(-S0)}x ${sg(P0)} = 0`)}. Điền **nghiệm lớn hơn**.`, a: b,
          lg: LG("Tính $\\Delta$ rồi dùng công thức nghiệm.", [
            S(`${M(`\\Delta = ${S0 * S0} - 4 \\cdot ${par(P0)} = ${(b - a) ** 2}`)}.`, `$\\Delta = b^2 - 4ac$.`, `$a = 1$, $b = ${-S0}$, $c = ${P0}$.`, [`$${par(-S0)}^2 = ${S0 * S0}$.`]),
            S(`${M(`x = \\dfrac{${S0} \\pm ${b - a}}{2}`)}: ${M(`x_1 = ${b}`)}, ${M(`x_2 = ${a}`)}.`, `$x_{1,2} = \\dfrac{-b \\pm \\sqrt\\Delta}{2a}$.`, `$\\sqrt\\Delta = ${b - a}$.`, [`$\\dfrac{${S0} + ${b - a}}{2} = ${b}$; $\\dfrac{${S0} - ${b - a}}{2} = ${a}$.`], `Kiểm tra lại: tổng $${S0}$, tích $${P0}$ đúng Viète.`)
          ], `Nghiệm lớn hơn là ${b}.`) }; },
      r => { let p = R(r, 1, 5), q = R(r, 1, 5); if (p === q) q = p + 1; const s2 = p * p + q * q, pr = p * p * q * q, mx = Math.max(p, q);
        return { t: "num", c: { s2, pr }, q: TL + `Giải phương trình ${M(`x^4 - ${s2}x^2 + ${pr} = 0`)}. Điền **nghiệm dương lớn nhất**.`, a: mx,
          lg: LG("Phương trình trùng phương: đặt $t = x^2 \\ge 0$.", [
            S(`Đặt ${M("t = x^2 \\ge 0")}: ${M(`t^2 - ${s2}t + ${pr} = 0`)}.`, `Phương trình trùng phương $ax^4 + bx^2 + c = 0$: đặt $t = x^2$.`, `Đưa về bậc hai theo t.`, [`Điều kiện $t \\ge 0$.`]),
            S(`${M(`t = ${p * p}`)} hoặc ${M(`t = ${q * q}`)}.`, `Viète: hai số có tổng $${s2}$, tích $${pr}$.`, `Nhẩm nghiệm.`, [`$${p * p} + ${q * q} = ${s2}$; $${p * p} \\cdot ${q * q} = ${pr}$.`]),
            S(`${M(`x = \\pm ${p}`)}, ${M(`x = \\pm ${q}`)}; lớn nhất là ${M(mx)}.`, `$x^2 = t$ $(t > 0) \\Leftrightarrow x = \\pm\\sqrt t$.`, `Khai căn từng giá trị t.`, [`Bốn nghiệm: $\\pm ${p}$; $\\pm ${q}$.`])
          ], `${mx}.`) }; }
    ],
    [ // 8 – tự luận
      r => { const [x, y, t] = P(r, [[3, 6, 2], [4, 12, 3], [6, 12, 4], [10, 15, 6], [12, 24, 8], [20, 30, 12], [6, 30, 5], [12, 36, 9]]);
        return { t: "num", c: { d: y - x, t }, q: TL + `Hai vòi nước cùng chảy vào một bể cạn thì sau ${M(t)} giờ đầy bể. Nếu chảy riêng, vòi thứ nhất làm đầy bể nhanh hơn vòi thứ hai ${M(y - x)} giờ. Hỏi chảy riêng thì vòi thứ nhất làm đầy bể trong bao nhiêu giờ?`, a: x,
          lg: LG("Gọi thời gian vòi 1 chảy riêng là x giờ, lập phương trình theo năng suất.", [
            S(`${M(`\\dfrac1x + \\dfrac{1}{x + ${y - x}} = \\dfrac1{${t}}`)} (${M(`x > 0`)}).`, `Năng suất = $\\dfrac{1}{\\text{thời gian}}$; năng suất chung = tổng năng suất.`, `Vòi 2 cần $x + ${y - x}$ giờ.`, [`1 giờ vòi 1 chảy $\\dfrac1x$ bể, vòi 2 chảy $\\dfrac{1}{x + ${y - x}}$ bể, cả hai $\\dfrac1{${t}}$ bể.`]),
            S(`${M(`x^2 ${sg(y - x - 2 * t)}x - ${t * (y - x)} = 0`)}.`, `Quy đồng, khử mẫu.`, `Nhân hai vế với $${t}x(x + ${y - x})$.`, [`$${t}(x + ${y - x}) + ${t}x = x(x + ${y - x})$.`]),
            S(`${M(`x = ${x}`)} (nhận), nghiệm còn lại âm (loại).`, `Giải bậc hai, đối chiếu $x > 0$.`, `Thử: $\\dfrac1{${x}} + \\dfrac1{${y}} = \\dfrac1{${t}}$ ✓.`, [`Tích hai nghiệm $= -${t * (y - x)} < 0$ nên một nghiệm âm.`])
          ], `${x} giờ.`) }; },
      r => { const [a, b, c] = P(r, [[3, 4, 5], [6, 8, 10], [5, 12, 13], [8, 15, 17], [9, 12, 15], [12, 16, 20], [7, 24, 25]]), rr = (a + b - c) / 2;
        return { t: "num", c: { a, b }, q: TL + `Tam giác ${M("ABC")} vuông tại ${M("A")} có ${M(`AB = ${a}`)} cm, ${M(`AC = ${b}`)} cm. Tính bán kính đường tròn nội tiếp tam giác (cm).`, a: rr,
          lg: LG("Tính cạnh huyền, rồi dùng $S = pr$.", [
            S(`${M(`BC = \\sqrt{${a * a} + ${b * b}} = ${c}`)}.`, `Định lí Pythagore: $BC^2 = AB^2 + AC^2$.`, `Tam giác vuông tại A.`, [`$${a * a} + ${b * b} = ${c * c}$.`]),
            S(`${M(`S = \\dfrac12 \\cdot ${a} \\cdot ${b} = ${a * b / 2}`)}, ${M(`p = \\dfrac{${a} + ${b} + ${c}}{2} = ${(a + b + c) / 2}`)}.`, `Diện tích tam giác vuông $= \\dfrac12$ tích hai cạnh góc vuông.`, `Tính diện tích và nửa chu vi.`, [`$p = ${(a + b + c) / 2}$.`]),
            S(`${M(`r = \\dfrac Sp = \\dfrac{${a * b / 2}}{${(a + b + c) / 2}} = ${rr}`)}.`, `$S = pr$.`, `Chia.`, [`Hoặc dùng $r = \\dfrac{AB + AC - BC}{2} = ${rr}$.`])
          ], `${M("r = " + rr)} cm.`) }; }
    ],
    [ // 9 – tự luận
      r => { const p = R(r, -6, 6), q = R(r, -6, 6), m = p - q, tm = v => v === 0 ? "" : " " + sg(v);
        return { t: "num", c: { p, q }, q: TL + `Tìm ${M("m")} để hai đường thẳng ${M(`y = (m${tm(p)})x + 1`)} và ${M(`y = (2m${tm(q)})x + 3`)} song song với nhau.`, a: m,
          lg: LG("Song song khi hệ số góc bằng nhau và tung độ gốc khác nhau.", [
            S(`${M(`m${tm(p)} = 2m${tm(q)}`)} (và ${M("1 \\ne 3")}).`, `$y = ax + b$ và $y = a'x + b'$ song song khi $a = a'$ và $b \\ne b'$.`, `Cho hai hệ số góc bằng nhau.`, [`Tung độ gốc 1 và 3 khác nhau nên chỉ cần $a = a'$.`]),
            S(`${M(`m = ${p} - ${par(q)} = ${m}`)}.`, `Quy tắc chuyển vế.`, `Chuyển $m$ sang vế phải, chuyển các số sang vế trái.`, [`$${p} - ${par(q)} = 2m - m$.`, `$m = ${m}$.`])
          ], `${M("m = " + m)}.`) }; },
      r => { const rt = R(r, 1, 4) * P(r, [1, -1]), k = P(r, [2, 3, 4]), S0 = rt * (1 + k), m = k * rt * rt;
        return { t: "num", c: { S0, k }, q: TL + `Tìm ${M("m")} để phương trình ${M(`x^2 ${sg(-S0)}x + m = 0`)} có hai nghiệm thoả mãn ${M(`x_1 = ${k}x_2`)}.`, a: m,
          lg: LG("Viète cho tổng, kết hợp $x_1 = " + k + "x_2$ để tìm từng nghiệm, rồi suy ra m bằng tích.", [
            S(`${M(`x_1 + x_2 = ${S0}`)}, ${M("x_1x_2 = m")}.`, `Viète: $S = -\\dfrac ba$, $P = \\dfrac ca$.`, `$a = 1$, $b = ${-S0}$, $c = m$.`, [`$S = ${S0}$.`]),
            S(`${M(`${k + 1}x_2 = ${S0}`)}: ${M(`x_2 = ${rt}`)}, ${M(`x_1 = ${k * rt}`)}.`, `Thế $x_1 = ${k}x_2$ vào tổng.`, `Giải phương trình bậc nhất.`, [`$${S0} : ${k + 1} = ${rt}$.`]),
            S(`${M(`m = x_1x_2 = ${k * rt} \\cdot ${par(rt)} = ${m}`)}.`, `$P = x_1x_2 = m$.`, `Nhân hai nghiệm.`, [`Kiểm tra $\\Delta = ${S0 * S0} - 4 \\cdot ${m} = ${S0 * S0 - 4 * m} \\ge 0$ ✓.`])
          ], `${M("m = " + m)}.`) }; }
    ],
    [ // 10 – tự luận VDC
      r => { const s = 2 * R(r, 1, 8), v = 3 * s * s / 4;
        return { t: "num", c: { s }, q: TL + `Cho ${M("x, y")} thoả mãn ${M(`x + y = ${s}`)}. Tìm giá trị nhỏ nhất của ${M("P = x^2 + y^2 + xy")}.`, a: v,
          lg: LG("Viết P theo tổng và tích, rồi chặn tích bằng AM-GM.", [
            S(`${M(`P = (x + y)^2 - xy = ${s * s} - xy`)}.`, `$x^2 + y^2 = (x + y)^2 - 2xy$.`, `Thay vào P.`, [`$P = (x + y)^2 - 2xy + xy = (x + y)^2 - xy$.`]),
            S(`${M(`xy \\le \\dfrac{(x + y)^2}{4} = ${s * s / 4}`)}.`, `$(x - y)^2 \\ge 0$ nên $4xy \\le (x + y)^2$.`, `Tích lớn nhất khi hai số bằng nhau.`, [`$\\dfrac{${s * s}}{4} = ${s * s / 4}$.`]),
            S(`${M(`P \\ge ${s * s} - ${s * s / 4} = ${v}`)}, dấu bằng khi ${M(`x = y = ${s / 2}`)}.`, `Trừ đi số lớn nhất có thể của xy.`, `Kiểm tra dấu bằng.`, [`$P(${s / 2}; ${s / 2}) = ${(s / 2) ** 2} + ${(s / 2) ** 2} + ${(s / 2) ** 2} = ${v}$ ✓.`])
          ], `${M("P_{\\min} = " + v)}.`) }; },
      r => { const k = R(r, 1, 5), a = 6 * k, x = k, V = 16 * k ** 3;
        return { t: "num", c: { a }, q: TL + `Từ một tấm bìa hình vuông cạnh ${M(a)} cm, cắt bỏ ở bốn góc bốn hình vuông bằng nhau cạnh ${M("x")} cm rồi gấp thành hộp không nắp. Thể tích lớn nhất của hộp là bao nhiêu ${M("\\text{cm}^3")}?`, a: V,
          lg: LG("Lập hàm thể tích theo x, tìm GTLN bằng đạo hàm.", [
            S(`${M(`V(x) = x(${a} - 2x)^2`)}, ${M(`0 < x < ${a / 2}`)}.`, `Thể tích hộp = diện tích đáy × chiều cao.`, `Đáy là hình vuông cạnh $${a} - 2x$, chiều cao x.`, [`Cạnh đáy dương: $x < ${a / 2}$.`]),
            S(`${M(`V'(x) = (${a} - 2x)(${a} - 6x) = 0`)} khi ${M(`x = ${x}`)} (thuộc khoảng).`, `$(uv)' = u'v + uv'$; $V'$ đổi dấu từ $+$ sang $-$ tại cực đại.`, `Đạo hàm rồi đặt nhân tử chung $(${a} - 2x)$.`, [`$V' = (${a} - 2x)^2 - 4x(${a} - 2x) = (${a} - 2x)(${a} - 6x)$.`]),
            S(`${M(`V(${x}) = ${x} \\cdot ${a - 2 * x}^2 = ${V}`)}.`, `Thay vào V.`, `Tính.`, [`$${a - 2 * x}^2 = ${(a - 2 * x) ** 2}$; $${x} \\cdot ${(a - 2 * x) ** 2} = ${V}$.`], `Mẹo nhớ: cắt góc $x = \\dfrac a6$.`)
          ], `${V} ${M("\\text{cm}^3")}.`) }; }
    ]
  ];
  V2.forEach((g, i) => V[i].push(...g)); T2.forEach((g, i) => T[i].push(...g));
  const pack = L => L.map(lv => lv.map(g => r => { const q = g(r); delete q.c; return q; }));
  window.VG_DGNL23_RAW = { V, T };   // để kiểm định bằng máy
  const BAO2 = ["$n(A \\cup B) = n(A) + n(B) - n(A \\cap B)$", "CSC: $S_n = \\dfrac{n(u_1 + u_n)}{2}$; CSN: $u_n = u_1q^{n-1}$", "$\\log_a b + \\log_a c = \\log_a(bc)$; điều kiện biểu thức trong lôgarit dương", "Hệ số góc tiếp tuyến $k = f'(x_0)$; $v = s'$, $a = v'$", "$\\int_a^b f(x)dx = F(b) - F(a)$; $d(M, (P)) = \\dfrac{|Ax_0 + By_0 + Cz_0 + D|}{\\sqrt{A^2 + B^2 + C^2}}$"];
  const BAO3 = ["Hệ số góc $a = \\dfrac{y_B - y_A}{x_B - x_A}$", "$\\cos 2a = 1 - 2\\sin^2 a$; $\\sin x = \\sin\\alpha$: $x = \\alpha + k2\\pi$ hoặc $x = \\pi - \\alpha + k2\\pi$", "$A_n^k$ có thứ tự, $C_n^k$ không thứ tự; $(a + b)^n = \\sum C_n^k a^k b^{n-k}$", "Viète: $x_1^2 + x_2^2 = S^2 - 2P$; nhớ điều kiện $\\Delta' \\ge 0$", "$\\sqrt A = B \\Leftrightarrow B \\ge 0$ và $A = B^2$; AM-GM: $a + b \\ge 2\\sqrt{ab}$"];
  const G = window.GAME_DE = window.GAME_DE || {};
  G.dgnl = Object.assign(G.dgnl || {}, { 2: { ten: "V-ACT – ĐGNL ĐHQG TP.HCM", lv: pack(V), bao: BAO2 }, 3: { ten: "SPT – ĐGNL ĐHSP Hà Nội", lv: pack(T), bao: BAO3 } });
})();

/* =====================================================================
   VẠN GIỚI TOÁN TIÊN – CÂU TỪ CÁC ĐỀ THẦY GIAO GIẢI (nạp 05/12/2026, web bản 219) – LỚP dgnl
   1 mẫu, mỗi mẫu là hàm sinh đổi số (cùng hàm sinh với bản nhân trong kho chung).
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
  const MAU={};require("mau_A.js").M.forEach(m=>MAU[m.id]=m);
  const DS=[{"id":"A-III5","c":0,"lv":8,"tag":"12|Chương VIII. Ôn thi đánh giá năng lực, đánh giá tư duy (HSA – TSA – SPT)|Bài 21. Hình học trực quan và xác suất hình học|12.21.1 Đường đi ngắn nhất trên mặt đa diện (trải hình)|VDC|cảnh giới 10|Trích Bộ đề thi thử TN THPT 2027 – GV Phan Nhật Linh"}];
  const G = window.GAME_DE = window.GAME_DE || {}; const CHO = window.VGTT_CHO = window.VGTT_CHO || {};
  DS.forEach(x => { const m = MAU[x.id]; if (!m) return; const g = r => adapt(m, r, x); g.tag = x.tag;
    if (G["dgnl"] && G["dgnl"][x.c]) G["dgnl"][x.c].lv[x.lv].push(g); else (CHO["dgnl|" + x.c] = CHO["dgnl|" + x.c] || []).push({ lv: x.lv, g }); });
})();
