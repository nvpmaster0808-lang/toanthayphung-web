/* Vạn Giới Toán Tiên – gói câu hỏi mở rộng LỚP 12 (Thiên Đạo Giới)
   Chương II. Vectơ và hệ trục toạ độ trong không gian; Chương V. Phương pháp toạ độ trong không gian (SGK Kết nối tri thức 12) */
/* =====================================================================
   Vạn Giới Toán Tiên – LỚP 12 (Thiên Đạo Giới) · HAI BÍ CẢNH OXYZ (web bản 102 – rà soát lại toàn bộ)
   Chương II. Vectơ và hệ trục toạ độ trong không gian (khoá "12|1") – 10 cảnh giới × 4 mẫu
   Chương V. Phương pháp toạ độ trong không gian (khoá "12|4")       – 10 cảnh giới × 4 mẫu
   – Mỗi mẫu có ct: đúng kiến thức dùng cho câu đó (tab 🖥 Công thức của Bí kíp đọc trực tiếp ct).
   – Lời giải 2 tầng: "Bước n: <ngắn> ⟦Công thức dùng / Dùng thế nào / Làm chi tiết⟧" – bước nào cũng nhắc lại công thức.
   – Phương án nhiễu được lọc để không có phương án nhiễu nào cũng đúng (vd vectơ nhiễu cùng phương với VTPT).
   ===================================================================== */
(function () {
  "use strict";
  const H = window.VGH;
  const { R, RN, P, SH, F, Fv, V, PL, par, SV, lab } = H;
  const M = s => "$" + s + "$";
  const S = (ngan, ct, dt, lam, them) => ngan + " ⟦Công thức dùng: " + ct + "\nDùng thế nào: " + dt + "\nLàm chi tiết:\n" + lam.map(x => "• " + x).join("\n") + (them ? "\n" + them : "") + "⟧";
  const LG = (ph, steps, kl) => "Phân tích: " + ph + "\n" + steps.map((s, i) => "Bước " + (i + 1) + ": " + s).join("\n") + "\nKết luận: " + kl;
  const uq = (good, arr) => [...new Set(arr.map(String))].filter(x => x !== String(good));
  const pt = a => "(" + a.join("; ") + ")";
  const add = (a, b) => a.map((x, i) => x + b[i]), sub = (a, b) => a.map((x, i) => x - b[i]), mul = (k, a) => a.map(x => k * x);
  const dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
  const cross = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
  const zero = a => a.every(x => x === 0), para = (a, b) => zero(cross(a, b));
  const rp = (r, lo = -6, hi = 6) => [RN(r, lo, hi), RN(r, lo, hi), RN(r, lo, hi)];
  const nz = (r, lo = -5, hi = 5) => { let v; do { v = [R(r, lo, hi), R(r, lo, hi), R(r, lo, hi)]; } while (zero(v)); return v; };
  const QD = [[1, 2, 2, 3], [2, 3, 6, 7], [1, 4, 8, 9], [4, 4, 7, 9], [2, 6, 9, 11], [6, 6, 7, 11], [3, 4, 12, 13], [2, 10, 11, 15]];
  const qd = (r, nmax = 15) => { const [a, b, c, n] = P(r, QD.filter(x => x[3] <= nmax)); return [SH(r, [a, b, c]).map(x => (r() < 0.5 ? -x : x)), n]; };
  const sumE = a => a.map((x, i) => (i ? (x < 0 ? " - " + -x : " + " + x) : String(x))).join("");   // 3 - 2 + 5
  const sum3 = a => a[0] + a[1] + a[2];
  const prodE = (u, v) => u.map((x, i) => par(x) + " \\cdot " + par(v[i])).join(" + ");
  const sqE = v => v.map(x => par(x) + "^2").join(" + ");
  const dif = (b, a) => b + " - " + par(a);
  const plane = (n, d) => PL([[n[0], "x"], [n[1], "y"], [n[2], "z"], [d, ""]]) + " = 0";
  const lin = (c, k, t) => PL([[c, ""], [k, t]]);
  const lineP = (A, u, t = "t") => "\\begin{cases} x = " + lin(A[0], u[0], t) + " \\\\ y = " + lin(A[1], u[1], t) + " \\\\ z = " + lin(A[2], u[2], t) + " \\end{cases}";
  const fx = (c, v) => (c === 0 ? v : v + " " + (c < 0 ? "+ " + -c : "- " + c));       // x - 3, x + 2
  const sqT = (c, v) => (c === 0 ? v + "^2" : "(" + fx(c, v) + ")^2");
  const near = (r, a) => [0, 1, 2].map(i => { const b = a.slice(); b[i] += P(r, [-1, 1]) * R(r, 1, 2); return b; });
  const tail = x => (x === "0" ? "" : x[0] === "-" ? " - " + x.slice(1) : " + " + x);   // nối phần sau của phương trình
  const KL_TF = ok => "Khẳng định " + (ok ? "ĐÚNG" : "SAI") + ".";

  /* ---------- kiến thức dùng cho từng câu (tab 🖥 Công thức) ---------- */
  const B6 = "Bài 6. Vectơ trong không gian", B7 = "Bài 7. Hệ trục toạ độ trong không gian", B8 = "Bài 8. Biểu thức toạ độ của các phép toán vectơ",
    B14 = "Bài 14. Phương trình mặt phẳng", B15 = "Bài 15. Phương trình đường thẳng trong không gian", B16 = "Bài 16. Công thức tính góc trong không gian", B17 = "Bài 17. Phương trình mặt cầu";
  const k = (s, b) => ({ s, b });
  const K = {
    hc: k("**Hình chiếu của $M(x; y; z)$ lên mặt phẳng toạ độ:** lên $(Oxy)$ là $(x; y; 0)$; lên $(Oyz)$ là $(0; y; z)$; lên $(Oxz)$ là $(x; 0; z)$", B7),
    hct: k("**Hình chiếu của $M(x; y; z)$ lên trục:** lên $Ox$ là $(x; 0; 0)$; lên $Oy$ là $(0; y; 0)$; lên $Oz$ là $(0; 0; z)$", B7),
    mtd: k("**Điểm thuộc mặt phẳng toạ độ:** thuộc $(Oxy)$ khi $z = 0$; thuộc $(Oyz)$ khi $x = 0$; thuộc $(Oxz)$ khi $y = 0$", B7),
    ab: k("**Toạ độ vectơ:** $\\overrightarrow{AB} = (x_B - x_A;\\ y_B - y_A;\\ z_B - z_A)$ – lấy toạ độ điểm **cuối** trừ điểm **đầu**", B7),
    diemB: k("**Tìm điểm cuối:** $\\overrightarrow{AB} = (a; b; c)$ thì $B(x_A + a;\\ y_A + b;\\ z_A + c)$", B7),
    ijk: k("**Toạ độ vectơ theo $\\vec i, \\vec j, \\vec k$:** $\\vec u = a\\vec i + b\\vec j + c\\vec k \\Leftrightarrow \\vec u = (a; b; c)$", B7),
    doi: k("**Vectơ đối:** $\\overrightarrow{BA} = -\\overrightarrow{AB}$; nếu $\\vec u = (x; y; z)$ thì $-\\vec u = (-x; -y; -z)$", B6),
    pt: k("**Phép toán vectơ:** $\\vec a \\pm \\vec b = (a_1 \\pm b_1;\\ a_2 \\pm b_2;\\ a_3 \\pm b_3)$; $\\ k\\vec a = (ka_1; ka_2; ka_3)$", B8),
    cp: k("**Hai vectơ cùng phương:** $\\vec b$ cùng phương $\\vec a \\ne \\vec 0$ khi có số $k$ để $\\vec b = k\\vec a$ (các toạ độ tỉ lệ)", B8),
    hop: k("**Quy tắc hình hộp:** hình hộp $ABCD.A'B'C'D'$ có $\\overrightarrow{AB} + \\overrightarrow{AD} + \\overrightarrow{AA'} = \\overrightarrow{AC'}$", B6),
    qt3: k("**Quy tắc ba điểm, hình bình hành, phép trừ:** $\\overrightarrow{AB} + \\overrightarrow{BC} = \\overrightarrow{AC}$; $\\ \\overrightarrow{AB} + \\overrightarrow{AD} = \\overrightarrow{AC}$ ($ABCD$ là hình bình hành); $\\ \\overrightarrow{OB} - \\overrightarrow{OA} = \\overrightarrow{AB}$", B6),
    bang: k("**Hai vectơ bằng nhau:** cùng hướng và cùng độ dài; trong hình hộp các cạnh song song, cùng hướng cho vectơ bằng nhau, vd $\\overrightarrow{A'C'} = \\overrightarrow{AC}$", B6),
    td: k("**Trung điểm $I$ của $AB$:** $I\\left(\\dfrac{x_A + x_B}{2}; \\dfrac{y_A + y_B}{2}; \\dfrac{z_A + z_B}{2}\\right)$", B8),
    tt: k("**Trọng tâm $G$ của tam giác $ABC$:** $G\\left(\\dfrac{x_A + x_B + x_C}{3}; \\dfrac{y_A + y_B + y_C}{3}; \\dfrac{z_A + z_B + z_C}{3}\\right)$", B8),
    tvh: k("**Tích vô hướng:** $\\vec a \\cdot \\vec b = a_1b_1 + a_2b_2 + a_3b_3$", B8),
    vg: k("**Hai vectơ vuông góc:** $\\vec a \\perp \\vec b \\Leftrightarrow \\vec a \\cdot \\vec b = 0 \\Leftrightarrow a_1b_1 + a_2b_2 + a_3b_3 = 0$", B8),
    dd: k("**Độ dài vectơ:** $|\\vec a| = \\sqrt{a_1^2 + a_2^2 + a_3^2}$", B8),
    kc: k("**Khoảng cách hai điểm:** $AB = |\\overrightarrow{AB}| = \\sqrt{(x_B - x_A)^2 + (y_B - y_A)^2 + (z_B - z_A)^2}$", B8),
    goc: k("**Góc giữa hai vectơ:** $\\cos(\\vec a, \\vec b) = \\dfrac{\\vec a \\cdot \\vec b}{|\\vec a| \\cdot |\\vec b|} = \\dfrac{a_1b_1 + a_2b_2 + a_3b_3}{\\sqrt{a_1^2 + a_2^2 + a_3^2} \\cdot \\sqrt{b_1^2 + b_2^2 + b_3^2}}$", B8),
    tch: k("**Tích có hướng:** $[\\vec a, \\vec b] = (a_2b_3 - a_3b_2;\\ a_3b_1 - a_1b_3;\\ a_1b_2 - a_2b_1)$", "⭐ Hay dùng khi làm bài"),
    stg: k("**Diện tích tam giác:** $S_{ABC} = \\dfrac12\\left|[\\overrightarrow{AB}, \\overrightarrow{AC}]\\right|$", "⭐ Hay dùng khi làm bài"),
    hbh: k("**Hình bình hành $ABCD$:** $\\overrightarrow{AD} = \\overrightarrow{BC}$ (hoặc $\\overrightarrow{AB} = \\overrightarrow{DC}$), suy ra $D = A + C - B$ (cộng, trừ từng toạ độ)", "⭐ Hay dùng khi làm bài"),
    chia: k("**Điểm xác định bởi đẳng thức vectơ:** $\\overrightarrow{AM} = k\\overrightarrow{AB}$ thì $x_M = x_A + k(x_B - x_A)$, tương tự với $y, z$", B8),
    th: k("**Ba điểm thẳng hàng:** $A, B, C$ thẳng hàng khi $\\overrightarrow{AC} = t\\overrightarrow{AB}$ (hai vectơ cùng phương)", "⭐ Hay dùng khi làm bài"),
    cong: k("**Công của lực:** lực $\\vec F$ làm vật dịch chuyển theo $\\vec d$ thì công $A = \\vec F \\cdot \\vec d$", B6),
    hl: k("**Hợp lực:** $\\vec F = \\vec F_1 + \\vec F_2$ (cộng từng toạ độ), độ lớn $|\\vec F| = \\sqrt{x^2 + y^2 + z^2}$", B6),
    /* chương V */
    vtpt: k("**Vectơ pháp tuyến:** $(P): Ax + By + Cz + D = 0$ có VTPT $\\vec n = (A; B; C)$; mọi vectơ $k\\vec n$ $(k \\ne 0)$ cũng là VTPT", B14),
    thuoc: k("**Điểm thuộc mặt phẳng:** $M(x_0; y_0; z_0) \\in (P) \\Leftrightarrow Ax_0 + By_0 + Cz_0 + D = 0$ (thay toạ độ vào thấy bằng $0$)", B14),
    mptd: k("**Mặt phẳng toạ độ:** $(Oxy): z = 0$; $(Oyz): x = 0$; $(Oxz): y = 0$. Mặt phẳng qua $M_0$ song song $(Oxy)$ là $z = z_0$", B14),
    ptmp: k("**Mặt phẳng qua $M_0(x_0; y_0; z_0)$, VTPT $\\vec n = (A; B; C)$:** $A(x - x_0) + B(y - y_0) + C(z - z_0) = 0$", B14),
    doan: k("**Phương trình theo đoạn chắn:** mặt phẳng qua $A(a; 0; 0)$, $B(0; b; 0)$, $C(0; 0; c)$ $(abc \\ne 0)$ là $\\dfrac xa + \\dfrac yb + \\dfrac zc = 1$", B14),
    ssmp: k("**Hai mặt phẳng song song:** $(Q) \\parallel (P): Ax + By + Cz + D = 0$ thì $(Q): Ax + By + Cz + D' = 0$ với $D' \\ne D$", B14),
    kcd: k("**Khoảng cách từ điểm đến mặt phẳng:** $d(M_0, (P)) = \\dfrac{|Ax_0 + By_0 + Cz_0 + D|}{\\sqrt{A^2 + B^2 + C^2}}$", B14),
    kc2: k("**Khoảng cách hai mặt phẳng song song** $Ax + By + Cz + D = 0$ và $Ax + By + Cz + D' = 0$: $\\dfrac{|D - D'|}{\\sqrt{A^2 + B^2 + C^2}}$", "⭐ Hay dùng khi làm bài"),
    kctd: k("**Khoảng cách đến mặt phẳng toạ độ:** từ $M(x_0; y_0; z_0)$ đến $(Oxy)$ là $|z_0|$, đến $(Oyz)$ là $|x_0|$, đến $(Oxz)$ là $|y_0|$", B14),
    vgmp: k("**Hai mặt phẳng vuông góc:** $(P) \\perp (Q) \\Leftrightarrow \\vec n_P \\cdot \\vec n_Q = 0$", B14),
    vt2mp: k("**Vị trí hai mặt phẳng:** $\\vec n_P, \\vec n_Q$ không cùng phương thì cắt nhau; $(Q)$ có hệ số $A', B', C', D'$ mà $\\dfrac{A'}{A} = \\dfrac{B'}{B} = \\dfrac{C'}{C} = \\dfrac{D'}{D}$ thì trùng nhau; chỉ $A', B', C'$ tỉ lệ (còn $D'$ không) thì song song", B14),
    vtcp: k("**Vectơ chỉ phương:** đường thẳng $\\begin{cases} x = x_0 + at \\\\ y = y_0 + bt \\\\ z = z_0 + ct \\end{cases}$ có VTCP $\\vec u = (a; b; c)$ (các hệ số của $t$), đi qua $M_0(x_0; y_0; z_0)$", B15),
    ptct: k("**Phương trình chính tắc:** $\\dfrac{x - x_0}{a} = \\dfrac{y - y_0}{b} = \\dfrac{z - z_0}{c}$ $(abc \\ne 0)$ đi qua $M_0(x_0; y_0; z_0)$, VTCP $(a; b; c)$", B15),
    ptts: k("**Phương trình tham số** của đường thẳng qua $M_0(x_0; y_0; z_0)$, VTCP $\\vec u = (a; b; c)$: $x = x_0 + at,\\ y = y_0 + bt,\\ z = z_0 + ct$ $(t \\in \\mathbb R)$", B15),
    qua2: k("**Đường thẳng qua hai điểm $A, B$:** nhận $\\overrightarrow{AB}$ (hoặc $k\\overrightarrow{AB}$, $k \\ne 0$) làm VTCP", B15),
    vt2dt: k("**Vị trí hai đường thẳng** $\\Delta$ (qua $M$, VTCP $\\vec u$), $\\Delta'$ (qua $M'$, VTCP $\\vec u'$): $\\vec u, \\vec u'$ cùng phương thì song song hoặc trùng ($M \\in \\Delta'$ thì trùng); không cùng phương thì cắt nhau khi $[\\vec u, \\vec u'] \\cdot \\overrightarrow{MM'} = 0$, chéo nhau khi $[\\vec u, \\vec u'] \\cdot \\overrightarrow{MM'} \\ne 0$", B15),
    dtvmp: k("**Đường thẳng vuông góc mặt phẳng:** $\\Delta \\perp (P)$ khi VTCP $\\vec u$ cùng phương với VTPT $\\vec n$ ($\\vec u = k\\vec n$)", B15),
    gocmp: k("**Góc giữa hai mặt phẳng:** $\\cos((P), (Q)) = \\dfrac{|\\vec n_P \\cdot \\vec n_Q|}{|\\vec n_P| \\cdot |\\vec n_Q|}$", B16),
    gocdt: k("**Góc giữa hai đường thẳng:** $\\cos(\\Delta, \\Delta') = \\dfrac{|\\vec u \\cdot \\vec u'|}{|\\vec u| \\cdot |\\vec u'|}$ (góc từ $0^\\circ$ đến $90^\\circ$)", B16),
    gocdm: k("**Góc giữa đường thẳng và mặt phẳng:** $\\sin(\\Delta, (P)) = \\dfrac{|\\vec u \\cdot \\vec n|}{|\\vec u| \\cdot |\\vec n|}$ (dùng **sin**)", B16),
    mc: k("**Mặt cầu tâm $I(a; b; c)$, bán kính $R$:** $(x - a)^2 + (y - b)^2 + (z - c)^2 = R^2$", B17),
    mckt: k("**Dạng khai triển:** $x^2 + y^2 + z^2 - 2ax - 2by - 2cz + d = 0$ là mặt cầu khi $a^2 + b^2 + c^2 - d > 0$; tâm $I(a; b; c)$, $R = \\sqrt{a^2 + b^2 + c^2 - d}$", B17),
    mcqua: k("**Mặt cầu tâm $I$ đi qua $A$:** bán kính $R = IA$, nên $R^2 = IA^2 = (x_A - x_I)^2 + (y_A - y_I)^2 + (z_A - z_I)^2$", B17),
    dk: k("**Mặt cầu đường kính $AB$:** tâm là trung điểm của $AB$, bán kính $R = \\dfrac{AB}{2}$", B17),
    diemmc: k("**Điểm và mặt cầu:** $IM < R$ thì $M$ nằm trong; $IM = R$ thì $M$ thuộc mặt cầu; $IM > R$ thì $M$ nằm ngoài", B17),
    tx: k("**Mặt cầu tiếp xúc mặt phẳng:** mặt cầu tâm $I$ tiếp xúc $(P)$ khi $R = d(I, (P))$", "⭐ Hay dùng khi làm bài"),
    cat: k("**Mặt phẳng cắt mặt cầu:** $d = d(I, (P)) < R$ thì giao tuyến là đường tròn bán kính $r = \\sqrt{R^2 - d^2}$", "⭐ Hay dùng khi làm bài"),
    giao: k("**Giao điểm đường thẳng – mặt phẳng:** thay $x, y, z$ (theo $t$) của đường thẳng vào phương trình mặt phẳng, giải ra $t$ rồi thay lại", "⭐ Hay dùng khi làm bài"),
    hcmp: k("**Hình chiếu vuông góc $H$ của $M$ lên $(P)$:** đường thẳng qua $M$ nhận $\\vec n_P$ làm VTCP cắt $(P)$ tại $H$; điểm đối xứng $M' = 2H - M$ ($H$ là trung điểm $MM'$)", "⭐ Hay dùng khi làm bài"),
    daycung: k("**Đường thẳng cắt mặt cầu:** thay $x, y, z$ (theo $t$) vào phương trình mặt cầu được phương trình bậc hai ẩn $t$; hai nghiệm $t_1, t_2$ ứng với hai giao điểm, độ dài dây cung $= |t_1 - t_2| \\cdot |\\vec u|$", "⭐ Hay dùng khi làm bài")
  };

  /* ---------- hình hộp ABCD.A'B'C'D' – nét khuất đứt ---------- */
  const HP = { A: [50, 190], B: [200, 190], C: [250, 140], D: [100, 140], "A'": [50, 70], "B'": [200, 70], "C'": [250, 20], "D'": [100, 20] };
  function figHop() {
    const ln = (p, q, h) => `<line x1="${HP[p][0]}" y1="${HP[p][1]}" x2="${HP[q][0]}" y2="${HP[q][1]}" stroke="#0b1f5c" stroke-width="${h ? 1.3 : 2}" ${h ? 'stroke-dasharray="6 5"' : ""}/>`;
    let t = `<polygon points="${["A", "B", "B'", "A'"].map(x => HP[x].join(",")).join(" ")}" fill="#22D1FD" fill-opacity=".3"/>`;
    t += ["A-B", "B-C", "A-A'", "B-B'", "C-C'", "A'-B'", "B'-C'", "C'-D'", "D'-A'"].map(e => ln(...e.split("-"))).join("") + ["A-D", "D-C", "D-D'"].map(e => ln(...e.split("-"), 1)).join("");
    const off = { A: [-12, 16], B: [6, 16], C: [14, 6], D: [-14, -6], "A'": [-16, 4], "B'": [4, -8], "C'": [14, 4], "D'": [-8, -8] };
    Object.keys(HP).forEach(x => { t += lab(HP[x][0] + off[x][0], HP[x][1] + off[x][1], x); });
    return SV(290, 215, t);
  }
  /* [đề, đáp án, nhiễu, câu giải thích ngắn, kiến thức, chi tiết] */
  const HOPQ = [
    ["AB} + \\overrightarrow{AD} + \\overrightarrow{AA'", "AC'", ["AC", "BD'", "CA'"], "quy tắc hình hộp (ba cạnh chung gốc $A$)", K.hop,
      ["Ba vectơ $\\overrightarrow{AB}, \\overrightarrow{AD}, \\overrightarrow{AA'}$ là ba cạnh của hình hộp **chung gốc $A$**.", "Quy tắc hình hộp: tổng ba vectơ đó bằng vectơ đường chéo xuất phát từ $A$, tức $\\overrightarrow{AC'}$."]],
    ["AB} + \\overrightarrow{AD", "AC", ["BD", "AC'", "CA"], "quy tắc hình bình hành trong mặt đáy $ABCD$", K.qt3,
      ["$ABCD$ là hình bình hành (mặt đáy của hình hộp), hai vectơ chung gốc $A$.", "Quy tắc hình bình hành: $\\overrightarrow{AB} + \\overrightarrow{AD} = \\overrightarrow{AC}$ (đường chéo xuất phát từ $A$)."]],
    ["AB} + \\overrightarrow{BC} + \\overrightarrow{CC'", "AC'", ["AC", "CA'", "BD'"], "quy tắc ba điểm (cộng nối tiếp)", K.qt3,
      ["Ngọn vectơ trước trùng gốc vectơ sau: $A \\to B \\to C \\to C'$.", "$\\overrightarrow{AB} + \\overrightarrow{BC} = \\overrightarrow{AC}$, rồi $\\overrightarrow{AC} + \\overrightarrow{CC'} = \\overrightarrow{AC'}$."]],
    ["AC'} - \\overrightarrow{AA'", "AC", ["CC'", "A'C", "AC'"], "quy tắc trừ rồi dùng hai vectơ bằng nhau", K.bang,
      ["Quy tắc trừ (chung gốc $A$): $\\overrightarrow{AC'} - \\overrightarrow{AA'} = \\overrightarrow{A'C'}$ (từ ngọn vectơ trừ đến ngọn vectơ bị trừ).", "$ACC'A'$ là hình bình hành nên $\\overrightarrow{A'C'} = \\overrightarrow{AC}$."]],
    ["BA} + \\overrightarrow{BC} + \\overrightarrow{BB'", "BD'", ["BD", "DB'", "AC'"], "quy tắc hình hộp với gốc $B$", K.hop,
      ["Ba vectơ là ba cạnh của hình hộp **chung gốc $B$**.", "Đỉnh đối diện với $B$ qua tâm hình hộp là $D'$, nên tổng bằng $\\overrightarrow{BD'}$."]],
    ["DA} + \\overrightarrow{DC} + \\overrightarrow{DD'", "DB'", ["DB", "BD'", "AC'"], "quy tắc hình hộp với gốc $D$", K.hop,
      ["Ba vectơ là ba cạnh của hình hộp **chung gốc $D$**.", "Đỉnh đối diện với $D$ qua tâm hình hộp là $B'$, nên tổng bằng $\\overrightarrow{DB'}$."]],
    ["A'B'} + \\overrightarrow{A'D'", "A'C'", ["AC'", "B'D'", "C'A'"], "quy tắc hình bình hành trong mặt $A'B'C'D'$", K.qt3,
      ["$A'B'C'D'$ là hình bình hành, hai vectơ chung gốc $A'$.", "Quy tắc hình bình hành: tổng bằng đường chéo $\\overrightarrow{A'C'}$."]]
,
    ["AB} - \\overrightarrow{AD", "DB", ["BD", "AC", "CA"], "quy tắc trừ (chung gốc $A$)", K.qt3,
      ["Hiệu hai vectơ chung gốc: $\\overrightarrow{OB} - \\overrightarrow{OA} = \\overrightarrow{AB}$ (từ ngọn vectơ trừ đến ngọn vectơ bị trừ).", "Ở đây $\\overrightarrow{AB} - \\overrightarrow{AD} = \\overrightarrow{DB}$."]],
    ["AB} + \\overrightarrow{AA'", "AB'", ["A'B", "BA'", "AC'"], "quy tắc hình bình hành trong mặt bên $ABB'A'$", K.qt3,
      ["$ABB'A'$ là hình bình hành, hai vectơ chung gốc $A$.", "Quy tắc hình bình hành: tổng bằng đường chéo $\\overrightarrow{AB'}$."]],
    ["AD} + \\overrightarrow{AA'", "AD'", ["A'D", "DA'", "AC'"], "quy tắc hình bình hành trong mặt bên $ADD'A'$", K.qt3,
      ["$ADD'A'$ là hình bình hành, hai vectơ chung gốc $A$.", "Quy tắc hình bình hành: tổng bằng đường chéo $\\overrightarrow{AD'}$."]],
    ["C'B'} + \\overrightarrow{C'D'} + \\overrightarrow{C'C", "C'A", ["AC'", "C'A'", "CA"], "quy tắc hình hộp với gốc $C'$", K.hop,
      ["Ba vectơ là ba cạnh của hình hộp **chung gốc $C'$**.", "Đỉnh đối diện với $C'$ qua tâm hình hộp là $A$, nên tổng bằng $\\overrightarrow{C'A}$."]],
    ["AB} + \\overrightarrow{CC'", "AB'", ["AC'", "BC'", "A'B"], "thay vectơ bằng vectơ bằng nó rồi dùng quy tắc ba điểm", K.bang,
      ["$\\overrightarrow{CC'} = \\overrightarrow{BB'}$ (hai cạnh bên song song, cùng hướng, bằng nhau).", "$\\overrightarrow{AB} + \\overrightarrow{BB'} = \\overrightarrow{AB'}$ (quy tắc ba điểm)."]],
    ["AA'} + \\overrightarrow{A'B'} + \\overrightarrow{B'C'", "AC'", ["AC", "A'C", "CA'"], "quy tắc ba điểm (cộng nối tiếp)", K.qt3,
      ["Ngọn vectơ trước trùng gốc vectơ sau: $A \\to A' \\to B' \\to C'$.", "Nối gốc đầu với ngọn cuối: $\\overrightarrow{AC'}$."]]
  ];
  const hopQ = (r, list) => { const [q, a, ds, why, kt, lam] = P(r, list); const good = M(V(a));
    return { t: "mc", q: `Cho hình hộp ${M("ABCD.A'B'C'D'")} (hình vẽ). Vectơ ${M("\\overrightarrow{" + q + "}")} bằng`, fig: figHop(), a: good, d: ds.map(x => M(V(x))), ct: [kt],
      lg: LG("Dùng các quy tắc cộng, trừ vectơ trong hình hộp; nhìn hình để xác định các vectơ chung gốc hay nối tiếp.",
        [S(`Dùng ${why}: kết quả là ${good}.`, kt.s.replace(/^\*\*[^*]+\*\*\s*/, ""), "Xác định các vectơ chung gốc (dùng quy tắc hình bình hành/hình hộp) hay nối tiếp (dùng quy tắc ba điểm).", lam,
          "Mẹo nhớ: chung gốc thì lấy đường chéo; nối tiếp (ngọn trước = gốc sau) thì nối gốc đầu với ngọn cuối.")], `Chọn ${good}.`) }; };

  /* =========================== CHƯƠNG II =========================== */
  const L1 = [
    [ // 1. Luyện Khí – hình chiếu, điểm thuộc mặt toạ độ, vectơ trong hình hộp
      r => { const A = rp(r, -9, 9), k0 = R(r, 0, 2), nm = ["(Oxy)", "(Oyz)", "(Oxz)"][k0], z = [2, 0, 1][k0], cn = "xyz"[z], Hh = A.slice(); Hh[z] = 0; const good = M("A'" + pt(Hh));
        const ds = uq(good, [0, 1, 2].filter(i => i !== z).map(i => { const h = A.slice(); h[i] = 0; return M("A'" + pt(h)); }).concat([M("A'" + pt(A.map((x, i) => (i === z ? x : 0))))]));
        return { t: "mc", q: `Hình chiếu vuông góc của điểm ${M("A" + pt(A))} lên mặt phẳng ${M(nm)} là điểm`, a: good, d: ds, ct: [K.hc],
          lg: LG(`Chiếu lên mặt phẳng toạ độ ${M(nm)}: toạ độ ứng với trục **vuông góc** với mặt phẳng đó bằng 0, hai toạ độ còn lại giữ nguyên.`,
            [S(`Mặt phẳng ${M(nm)} vuông góc với trục ${M("O" + cn)} nên cho ${M(cn + " = 0")}, giữ nguyên hai toạ độ kia.`,
              `hình chiếu của ${M("M(x; y; z)")} lên ${M("(Oxy)")} là ${M("(x; y; 0)")}, lên ${M("(Oyz)")} là ${M("(0; y; z)")}, lên ${M("(Oxz)")} là ${M("(x; 0; z)")}.`,
              `mặt phẳng ${M(nm)} chứa hai trục còn lại, chỉ có trục ${M("O" + cn)} vuông góc với nó, nên chỉ toạ độ ${M(cn)} bị đưa về 0.`,
              [`Điểm ${M("A")} có ${M("x = " + A[0])}, ${M("y = " + A[1])}, ${M("z = " + A[2])}.`, `Đổi ${M(cn + " = " + A[z])} thành ${M(cn + " = 0")}, giữ nguyên hai toạ độ còn lại.`, `Hình chiếu là ${M("A'" + pt(Hh))}.`],
              "Lỗi hay gặp: nhầm với chiếu lên trục (chỉ giữ một toạ độ), hoặc cho nhầm toạ độ khác bằng 0.")], `Chọn ${good}.`) }; },
      r => { const A = rp(r, -9, 9), k0 = R(r, 0, 2), ax = ["Ox", "Oy", "Oz"][k0], Hh = [0, 0, 0]; Hh[k0] = A[k0]; const good = M("H" + pt(Hh));
        const ds = uq(good, [0, 1, 2].filter(i => i !== k0).map(i => { const h = [0, 0, 0]; h[i] = A[i]; return M("H" + pt(h)); }).concat([M("H" + pt(A.map((x, i) => (i === k0 ? 0 : x))))]));
        return { t: "mc", q: `Hình chiếu vuông góc của điểm ${M("M" + pt(A))} lên trục ${M(ax)} là điểm`, a: good, d: ds, ct: [K.hct],
          lg: LG(`Chiếu lên một trục toạ độ thì **chỉ giữ lại** toạ độ ứng với trục đó, hai toạ độ kia bằng 0.`,
            [S(`Chiếu lên trục ${M(ax)}: giữ ${M("xyz"[k0] + " = " + A[k0])}, hai toạ độ còn lại bằng 0.`,
              `hình chiếu của ${M("M(x; y; z)")} lên ${M("Ox")} là ${M("(x; 0; 0)")}, lên ${M("Oy")} là ${M("(0; y; 0)")}, lên ${M("Oz")} là ${M("(0; 0; z)")}.`,
              `điểm nằm trên trục ${M(ax)} có hai toạ độ ứng với hai trục kia bằng 0, nên chỉ giữ toạ độ ${M("xyz"[k0])} của ${M("M")}.`,
              [`${M("M" + pt(A))}: toạ độ ${M("xyz"[k0])} là ${M(A[k0])}.`, `Hình chiếu: ${M("H" + pt(Hh))}.`],
              "Lỗi hay gặp: nhầm với chiếu lên mặt phẳng (chỉ cho MỘT toạ độ bằng 0).")], `Chọn ${good}.`) }; },
      r => hopQ(r, HOPQ),
      r => { const A = rp(r, -9, 9), k0 = R(r, 0, 2), idx = [2, 0, 1][k0], cn = "xyz"[idx]; if (r() < 0.5) A[idx] = 0; const nm = ["(Oxy)", "(Oyz)", "(Oxz)"][k0], ok = A[idx] === 0;
        return { t: "tf", q: `Điểm ${M("M" + pt(A))} thuộc mặt phẳng ${M(nm)}.`, a: ok, ct: [K.mtd],
          lg: LG(`Mỗi mặt phẳng toạ độ có phương trình rất đơn giản: một toạ độ bằng 0. Chỉ cần nhìn đúng toạ độ đó của ${M("M")}.`,
            [S(`${M(nm)} gồm các điểm có ${M(cn + " = 0")}.`, `${M("(Oxy): z = 0")}; ${M("(Oyz): x = 0")}; ${M("(Oxz): y = 0")}.`, `xác định mặt phẳng ${M(nm)} ứng với toạ độ nào bằng 0.`,
              [`${M(nm)} chứa hai trục ${M(nm.replace(/[()]/g, "").slice(1).split("").map(c => "O" + c).join(", "))}, vuông góc với trục ${M("O" + cn)}.`, `Nên điểm thuộc ${M(nm)} khi và chỉ khi ${M(cn + " = 0")}.`]),
            S(ok ? `${M("M")} có ${M(cn + " = 0")} nên ${M("M \\in " + nm)}.` : `${M("M")} có ${M(cn + " = " + A[idx] + " \\ne 0")} nên ${M("M \\notin " + nm)}.`, `điểm thuộc ${M(nm)} khi ${M(cn + " = 0")}.`, `so sánh toạ độ ${M(cn)} của ${M("M")} với 0.`,
              [`Toạ độ ${M(cn)} của ${M("M" + pt(A))} là ${M(A[idx])}.`, ok ? "Bằng 0, nên điểm nằm trên mặt phẳng." : "Khác 0, nên điểm không nằm trên mặt phẳng."])], KL_TF(ok)) }; }
    ],
    [ // 2. Trúc Cơ – toạ độ vectơ
      r => { const A = rp(r), B = rp(r), u = sub(B, A); const good = M(V("AB") + " = " + pt(u));
        const ds = uq(good, [M(V("AB") + " = " + pt(mul(-1, u))), M(V("AB") + " = " + pt(add(A, B))), ...near(r, u).map(x => M(V("AB") + " = " + pt(x)))]).slice(0, 3);
        return { t: "mc", q: `Cho ${M("A" + pt(A))}, ${M("B" + pt(B))}. Toạ độ ${M(V("AB"))} là`, a: good, d: ds, ct: [K.ab],
          lg: LG(`Toạ độ vectơ bằng toạ độ điểm **cuối** trừ toạ độ điểm **đầu**.`,
            [S(`${M(V("AB") + " = (x_B - x_A; y_B - y_A; z_B - z_A)")}.`, M(V("AB") + " = (x_B - x_A;\\ y_B - y_A;\\ z_B - z_A)") + ".", `vectơ ${M(V("AB"))} có điểm đầu ${M("A")}, điểm cuối ${M("B")}: lấy toạ độ ${M("B")} trừ toạ độ ${M("A")} theo từng thành phần.`,
              [`${M("x_B - x_A = " + dif(B[0], A[0]) + " = " + u[0])}.`, `${M("y_B - y_A = " + dif(B[1], A[1]) + " = " + u[1])}.`, `${M("z_B - z_A = " + dif(B[2], A[2]) + " = " + u[2])}.`],
              "Lỗi hay gặp: lấy đầu trừ cuối (ra vectơ đối) hoặc cộng toạ độ.")], `Chọn ${good}.`) }; },
      r => { const A = rp(r), u = nz(r); const B = add(A, u), s = sum3(B);
        return { t: "num", q: `Cho ${M("A" + pt(A))} và ${M(V("AB") + " = " + pt(u))}. Tính tổng các toạ độ của điểm ${M("B")}.`, a: s, ct: [K.diemB, K.ab],
          lg: LG(`Từ ${M(V("AB") + " = (x_B - x_A; \\ldots)")} suy ra toạ độ ${M("B")} = toạ độ ${M("A")} + toạ độ ${M(V("AB"))}.`,
            [S(`${M("B(x_A + a;\\ y_A + b;\\ z_A + c) = " + pt(B))}.`, `${M(V("AB") + " = (a; b; c)")} thì ${M("x_B = x_A + a,\\ y_B = y_A + b,\\ z_B = z_A + c")}.`, `cộng từng toạ độ của ${M("A")} với toạ độ tương ứng của ${M(V("AB"))}.`,
              [`${M("x_B = " + A[0] + " + " + par(u[0]) + " = " + B[0])}.`, `${M("y_B = " + A[1] + " + " + par(u[1]) + " = " + B[1])}.`, `${M("z_B = " + A[2] + " + " + par(u[2]) + " = " + B[2])}.`]),
            S(`Tổng các toạ độ: ${M(sumE(B) + " = " + s)}.`, `tổng các toạ độ của ${M("B(x; y; z)")} là ${M("x + y + z")}.`, "cộng ba toạ độ vừa tìm.", [`${M(sumE(B) + " = " + s)}.`])], `${M(s)}.`) }; },
      r => { const u = rp(r, -9, 9); return { t: "fill", q: `Cho ${M("\\vec u = " + PL([[u[0], "\\vec i"], [u[1], "\\vec j"], [u[2], "\\vec k"]]))}. Kéo thả: ${M("\\vec u = (")}[[1]]${M(";")} [[2]]${M(";")} [[3]]${M(")")}`, slots: u.map(String), extra: uq("", [-u[0], -u[1], -u[2], 0, 1].map(String)).filter(x => !u.map(String).includes(x)).slice(0, 3), ct: [K.ijk],
        lg: LG(`Toạ độ của vectơ chính là các hệ số đứng trước ${M("\\vec i, \\vec j, \\vec k")}.`,
          [S(`${M("\\vec u = a\\vec i + b\\vec j + c\\vec k \\Leftrightarrow \\vec u = (a; b; c)")}: đọc hệ số ⇒ ${M(pt(u))}.`, M("\\vec u = a\\vec i + b\\vec j + c\\vec k \\Leftrightarrow \\vec u = (a; b; c)") + ".", `hệ số của ${M("\\vec i")} là hoành độ, của ${M("\\vec j")} là tung độ, của ${M("\\vec k")} là cao độ (giữ cả dấu).`,
            [`Hệ số của ${M("\\vec i")}: ${M(u[0])}.`, `Hệ số của ${M("\\vec j")}: ${M(u[1])}.`, `Hệ số của ${M("\\vec k")}: ${M(u[2])}.`], "Lỗi hay gặp: bỏ mất dấu trừ, hoặc viết hệ số 1 thành 0 khi không thấy số đứng trước.")], `${M("\\vec u = " + pt(u))}.`) }; },
      r => { const u = rp(r, -9, 9), ok = r() < 0.5; const claim = ok ? mul(-1, u) : u.map((x, i) => (i === 0 ? -x : x));
        return { t: "tf", q: `Nếu ${M(V("AB") + " = " + pt(u))} thì ${M(V("BA") + " = " + pt(claim))}.`, a: ok, ct: [K.doi],
          lg: LG(`${M(V("BA"))} là vectơ đối của ${M(V("AB"))}: đổi dấu **cả ba** toạ độ.`,
            [S(`${M(V("BA") + " = -" + V("AB") + " = " + pt(mul(-1, u)))}.`, `${M(V("BA") + " = -" + V("AB"))}; nếu ${M("\\vec u = (x; y; z)")} thì ${M("-\\vec u = (-x; -y; -z)")}.`, `đảo điểm đầu – điểm cuối thì vectơ đổi hướng, mọi toạ độ đổi dấu.`,
              u.map((x, i) => `Toạ độ thứ ${i + 1}: ${M(x)} đổi dấu thành ${M(-x)}.`)),
            S(`So sánh với ${M(pt(claim))}: ${ok ? "trùng khớp" : "không khớp"}.`, `hai vectơ bằng nhau khi ba toạ độ tương ứng bằng nhau.`, `so từng toạ độ của ${M(pt(mul(-1, u)))} với ${M(pt(claim))}.`, [ok ? "Cả ba toạ độ đều bằng nhau." : `Toạ độ thứ nhất khác nhau: ${M(-u[0] + " \\ne " + claim[0])}.`])], KL_TF(ok)) }; }
    ],
    [ // 3. Kết Đan – phép toán vectơ
      r => { const u = rp(r, -5, 5), v = rp(r, -5, 5), kk = P(r, [2, 3, -2]); const kv = mul(kk, v), w = add(u, kv); const good = M(pt(w));
        const ds = uq(good, [M(pt(add(u, v))), M(pt(sub(u, kv))), ...near(r, w).map(x => M(pt(x)))]).slice(0, 3);
        const ex = V("u") + (kk > 0 ? " + " + kk : " - " + -kk) + V("v");
        return { t: "mc", q: `Cho ${M(V("u") + " = " + pt(u))}, ${M(V("v") + " = " + pt(v))}. Toạ độ của vectơ ${M(ex)} là`, a: good, d: ds, ct: [K.pt],
          lg: LG("Nhân số với vectơ trước (nhân từng toạ độ), rồi cộng từng toạ độ.",
            [S(`${M(kk + V("v") + " = " + pt(kv))}.`, M("k\\vec a = (ka_1; ka_2; ka_3)") + ".", `nhân số ${M(kk)} với từng toạ độ của ${M(V("v"))}.`, v.map((x, i) => M(kk + " \\cdot " + par(x) + " = " + kv[i]))),
            S(`${M(V("u") + " + " + par(kk) + V("v") + " = " + pt(w))}.`, M("\\vec a + \\vec b = (a_1 + b_1;\\ a_2 + b_2;\\ a_3 + b_3)") + ".", `cộng từng toạ độ của ${M(V("u"))} với toạ độ tương ứng của ${M(kk + V("v"))}.`, u.map((x, i) => M(x + " + " + par(kv[i]) + " = " + w[i])))], `Chọn ${good}.`) }; },
      r => { const u = nz(r, -4, 4), kk = P(r, [2, 3, -2, -3]), tr = r() < 0.5; const v = tr ? mul(kk, u) : add(mul(kk, u), [0, 0, 1]); const ok = para(u, v);
        return { t: "tf", q: `Hai vectơ ${M(V("a") + " = " + pt(u))} và ${M(V("b") + " = " + pt(v))} cùng phương.`, a: ok, ct: [K.cp],
          lg: LG(`Hai vectơ cùng phương khi vectơ này bằng ${M("k")} lần vectơ kia: tìm ${M("k")} từ một toạ độ rồi kiểm tra các toạ độ còn lại.`,
            [S(`Giả sử ${M(V("b") + " = k" + V("a"))}; từ toạ độ khác 0 của ${M(V("a"))} được ${M("k = " + kk)}.`, `${M(V("b"))} cùng phương ${M(V("a") + " \\ne \\vec 0")} khi có ${M("k")} để ${M(V("b") + " = k" + V("a"))}, tức ${M("b_1 = ka_1,\\ b_2 = ka_2,\\ b_3 = ka_3")}.`, `chọn một toạ độ của ${M(V("a"))} khác 0 để tính ${M("k")}, rồi thử với hai toạ độ còn lại.`,
              (() => { const i = u.findIndex(x => x !== 0); return [`Toạ độ thứ ${i + 1}: ${M(v[i] + " = k \\cdot " + par(u[i]))} nên ${M("k = " + kk)}.`]; })()),
            S(`Kiểm tra: ${M(kk + V("a") + " = " + pt(mul(kk, u)))} ${ok ? "trùng với" : "khác"} ${M(V("b"))}.`, `${M(V("b") + " = k" + V("a"))} phải đúng với **cả ba** toạ độ.`, `nhân ${M("k")} với ${M(V("a"))} rồi so với ${M(V("b"))}.`,
              [`${M(kk + V("a") + " = " + pt(mul(kk, u)))}.`, ok ? `Trùng với ${M(V("b"))} nên hai vectơ cùng phương.` : `Toạ độ thứ ba: ${M(kk * u[2] + " \\ne " + v[2])}, nên không có ${M("k")} chung – hai vectơ không cùng phương.`])], KL_TF(ok)) }; },
      r => hopQ(r, HOPQ.slice(1)),
      r => { const a = rp(r, -5, 5), b = rp(r, -5, 5), p = P(r, [2, 3]), q = P(r, [2, 3, -1]); const pa = mul(p, a), qb = mul(q, b), w = sub(pa, qb), s = sum3(w);
        const ex = p + "\\vec a " + (q > 0 ? "- " + (q === 1 ? "" : q) : "+ " + (-q === 1 ? "" : -q)) + "\\vec b";
        return { t: "num", q: `Cho ${M("\\vec a = " + pt(a))}, ${M("\\vec b = " + pt(b))}. Tính tổng các toạ độ của ${M("\\vec w = " + ex)}.`, a: s, ct: [K.pt],
          lg: LG("Nhân số với từng vectơ, rồi trừ từng toạ độ, cuối cùng cộng ba toạ độ của kết quả.",
            [S(`${M(p + "\\vec a = " + pt(pa))}, ${M(q + "\\vec b = " + pt(qb))}.`, M("k\\vec a = (ka_1; ka_2; ka_3)") + ".", "nhân số với từng toạ độ.", [`${M(p + "\\vec a = (" + a.map(x => p + " \\cdot " + par(x)).join("; ") + ") = " + pt(pa))}.`, `${M(q + "\\vec b = (" + b.map(x => q + " \\cdot " + par(x)).join("; ") + ") = " + pt(qb))}.`]),
            S(`${M("\\vec w = " + p + "\\vec a - " + par(q) + "\\vec b = " + pt(w))}.`, M("\\vec a - \\vec b = (a_1 - b_1;\\ a_2 - b_2;\\ a_3 - b_3)") + ".", `lấy từng toạ độ của ${M(p + "\\vec a")} trừ toạ độ tương ứng của ${M(q + "\\vec b")}.`, pa.map((x, i) => M(dif(x, qb[i]) + " = " + w[i]))),
            S(`Tổng: ${M(sumE(w) + " = " + s)}.`, `tổng các toạ độ của ${M("\\vec w = (x; y; z)")} là ${M("x + y + z")}.`, "cộng ba toạ độ.", [M(sumE(w) + " = " + s)])], `${M(s)}.`) }; }
    ],
    [ // 4. Nguyên Anh – trung điểm, trọng tâm
      r => { const A = rp(r), I = rp(r), B = sub(mul(2, I), A); const good = M("I" + pt(I));
        const ds = uq(good, [M("I" + pt(sub(B, A))), M("I" + pt(add(A, B))), ...near(r, I).map(x => M("I" + pt(x)))]).slice(0, 3);
        return { t: "mc", q: `Cho ${M("A" + pt(A))}, ${M("B" + pt(B))}. Trung điểm ${M("I")} của đoạn ${M("AB")} là`, a: good, d: ds, ct: [K.td],
          lg: LG("Toạ độ trung điểm là **trung bình cộng** toạ độ hai đầu mút (cộng lại rồi chia 2).",
            [S(`${M("I = \\left(\\dfrac{x_A + x_B}{2}; \\dfrac{y_A + y_B}{2}; \\dfrac{z_A + z_B}{2}\\right) = " + pt(I))}.`, M("I\\left(\\dfrac{x_A + x_B}{2}; \\dfrac{y_A + y_B}{2}; \\dfrac{z_A + z_B}{2}\\right)") + ".", "cộng hoành độ của hai điểm rồi chia 2; làm tương tự với tung độ, cao độ.",
              [0, 1, 2].map(i => M("\\dfrac{" + A[i] + " + " + par(B[i]) + "}{2} = \\dfrac{" + (A[i] + B[i]) + "}{2} = " + I[i])), "Lỗi hay gặp: lấy hiệu chia 2 (đó là nửa vectơ AB, không phải trung điểm).")], `Chọn ${good}.`) }; },
      r => { const A = rp(r), B = rp(r), Gg = rp(r); const C = sub(mul(3, Gg), add(A, B)), s = sum3(Gg);
        return { t: "num", q: `Cho ${M("A" + pt(A))}, ${M("B" + pt(B))}, ${M("C" + pt(C))}. Tính tổng các toạ độ trọng tâm ${M("G")} của tam giác ${M("ABC")}.`, a: s, ct: [K.tt],
          lg: LG("Toạ độ trọng tâm tam giác là trung bình cộng toạ độ **ba** đỉnh (cộng rồi chia 3).",
            [S(`${M("G = \\left(\\dfrac{x_A + x_B + x_C}{3}; \\ldots\\right) = " + pt(Gg))}.`, M("G\\left(\\dfrac{x_A + x_B + x_C}{3}; \\dfrac{y_A + y_B + y_C}{3}; \\dfrac{z_A + z_B + z_C}{3}\\right)") + ".", "cộng ba hoành độ rồi chia 3; tương tự với tung độ, cao độ.",
              [0, 1, 2].map(i => M("\\dfrac{" + sumE([A[i], B[i], C[i]]) + "}{3} = \\dfrac{" + 3 * Gg[i] + "}{3} = " + Gg[i]))),
            S(`Tổng các toạ độ: ${M(sumE(Gg) + " = " + s)}.`, `tổng các toạ độ của ${M("G(x; y; z)")} là ${M("x + y + z")}.`, "cộng ba toạ độ vừa tìm.", [M(sumE(Gg) + " = " + s)])], `${M(s)}.`) }; },
      r => { const A = rp(r), I = rp(r), B = sub(mul(2, I), A);
        return { t: "fill", q: `Cho ${M("A" + pt(A))}, ${M("B" + pt(B))}. Kéo thả toạ độ trung điểm ${M("I")} của ${M("AB")}: ${M("I(")}[[1]]${M(";")} [[2]]${M(";")} [[3]]${M(")")}`, slots: I.map(String),
          extra: uq("", [B[0] - A[0], A[0] + B[0], I[1] + 1, -I[2], I[0] - 1].map(String)).filter(x => !I.map(String).includes(x)).slice(0, 3), ct: [K.td],
          lg: LG("Trung điểm = trung bình cộng toạ độ hai đầu mút.",
            [S(`${M("x_I = \\dfrac{x_A + x_B}{2}")}, tương tự với ${M("y, z")}: ${M("I" + pt(I))}.`, M("I\\left(\\dfrac{x_A + x_B}{2}; \\dfrac{y_A + y_B}{2}; \\dfrac{z_A + z_B}{2}\\right)") + ".", "cộng từng toạ độ của hai điểm rồi chia 2.",
              [0, 1, 2].map(i => M("xyz"[i] + "_I = \\dfrac{" + A[i] + " + " + par(B[i]) + "}{2} = " + I[i])))], `${M("I" + pt(I))}.`) }; },
      r => { const A = rp(r), B = rp(r), G0 = rp(r); const C = sub(mul(3, G0), add(A, B)); const ok = r() < 0.5, claim = ok ? G0 : add(G0, P(r, [[1, 0, 0], [0, -1, 0], [0, 0, 1]]));
        return { t: "tf", q: `Tam giác ${M("ABC")} với ${M("A" + pt(A) + ", B" + pt(B) + ", C" + pt(C))} có trọng tâm ${M("G" + pt(claim))}.`, a: ok, ct: [K.tt],
          lg: LG("Tính trọng tâm thật bằng công thức trung bình cộng ba đỉnh rồi so với điểm đã cho.",
            [S(`${M("G = \\left(\\dfrac{x_A + x_B + x_C}{3}; \\dfrac{y_A + y_B + y_C}{3}; \\dfrac{z_A + z_B + z_C}{3}\\right) = " + pt(G0))}.`, M("G\\left(\\dfrac{x_A + x_B + x_C}{3}; \\dfrac{y_A + y_B + y_C}{3}; \\dfrac{z_A + z_B + z_C}{3}\\right)") + ".", "cộng ba toạ độ cùng tên rồi chia 3.",
              [0, 1, 2].map(i => M("\\dfrac{" + sumE([A[i], B[i], C[i]]) + "}{3} = " + G0[i]))),
            S(`So với ${M(pt(claim))}: ${ok ? "trùng" : "khác"}.`, "hai điểm trùng nhau khi ba toạ độ tương ứng bằng nhau.", "so từng toạ độ.", [ok ? "Ba toạ độ đều bằng nhau." : "Có toạ độ khác nhau nên điểm đã cho không phải trọng tâm."])], KL_TF(ok)) }; }
    ],
    [ // 5. Hoá Thần – tích vô hướng
      r => { const u = rp(r, -6, 6), v = rp(r, -6, 6), d = dot(u, v);
        return { t: "num", q: `Cho ${M(V("u") + " = " + pt(u))}, ${M(V("v") + " = " + pt(v))}. Tính ${M(V("u") + " \\cdot " + V("v"))}.`, a: d, ct: [K.tvh],
          lg: LG("Tích vô hướng = tổng các tích toạ độ cùng tên (hoành × hoành + tung × tung + cao × cao).",
            [S(`${M(V("u") + " \\cdot " + V("v") + " = x_1x_2 + y_1y_2 + z_1z_2")}.`, M("\\vec a \\cdot \\vec b = a_1b_1 + a_2b_2 + a_3b_3") + ".", "nhân các toạ độ cùng vị trí rồi cộng lại; số âm đặt trong ngoặc.",
              [M(prodE(u, v)), M(u.map((x, i) => par(x * v[i])).join(" + ") + " = " + d)], "Lỗi hay gặp: kết quả tích vô hướng là **một số**, không phải một vectơ.")], `${M(V("u") + " \\cdot " + V("v") + " = " + d)}.`) }; },
      r => { const u = nz(r, -5, 5); let v = nz(r, -5, 5); if (r() < 0.5) { const w = cross(u, nz(r, -3, 3)); if (!zero(w) && w.every(x => Math.abs(x) <= 12)) v = w; } const d = dot(u, v), ok = d === 0;
        return { t: "tf", q: `Hai vectơ ${M(V("a") + " = " + pt(u))} và ${M(V("b") + " = " + pt(v))} vuông góc với nhau.`, a: ok, ct: [K.vg, K.tvh],
          lg: LG("Hai vectơ vuông góc khi và chỉ khi tích vô hướng bằng 0.",
            [S(`${M(V("a") + " \\cdot " + V("b") + " = " + prodE(u, v) + " = " + d)}.`, M("\\vec a \\cdot \\vec b = a_1b_1 + a_2b_2 + a_3b_3") + ".", "nhân các toạ độ cùng tên rồi cộng.", [M(prodE(u, v) + " = " + u.map((x, i) => par(x * v[i])).join(" + ") + " = " + d)]),
            S(`${ok ? "Bằng 0 nên hai vectơ vuông góc." : "Khác 0 nên hai vectơ không vuông góc."}`, M("\\vec a \\perp \\vec b \\Leftrightarrow \\vec a \\cdot \\vec b = 0") + ".", "so sánh tích vô hướng với 0.", [ok ? M("\\vec a \\cdot \\vec b = 0") : M("\\vec a \\cdot \\vec b = " + d + " \\ne 0")])], KL_TF(ok)) }; },
      r => { const a = rp(r, -6, 6), b = rp(r, -6, 6), d = dot(a, b);
        return { t: "fill", q: `Cho ${M("\\vec a = " + pt(a))}, ${M("\\vec b = " + pt(b))}. Kéo thả kết quả đúng: ${M("\\vec a \\cdot \\vec b =")} [[1]]`, slots: [String(d)], extra: uq(String(d), [-d, d + 2, a[0] * b[0], dot(a, a), d - 2].map(String)).slice(0, 3), ct: [K.tvh],
          lg: LG("Nhân các toạ độ cùng tên rồi cộng.",
            [S(`${M("\\vec a \\cdot \\vec b = a_1b_1 + a_2b_2 + a_3b_3 = " + d)}.`, M("\\vec a \\cdot \\vec b = a_1b_1 + a_2b_2 + a_3b_3") + ".", "thay toạ độ vào công thức, số âm đặt trong ngoặc.", [M(prodE(a, b)), M(a.map((x, i) => par(x * b[i])).join(" + ") + " = " + d)])], `${M(d)}.`) }; },
      r => { const u = nz(r, -4, 4); let vs; do { vs = [rp(r, -4, 4), rp(r, -4, 4), rp(r, -4, 4)]; } while (new Set(vs.map(v => dot(u, v))).size < 3); const s = vs.slice().sort((p, q) => dot(u, p) - dot(u, q));
        return { t: "order", q: `Cho ${M("\\vec u = " + pt(u))}. Kéo thả để sắp xếp các vectơ theo giá trị tích vô hướng với ${M("\\vec u")} **tăng dần**:`, items: s.map(v => M(pt(v))), ct: [K.tvh],
          lg: LG(`Tính tích vô hướng của ${M("\\vec u")} với từng vectơ rồi xếp các kết quả từ nhỏ đến lớn.`,
            [S(`Tính ${s.map(v => M("\\vec u \\cdot " + pt(v) + " = " + dot(u, v))).join("; ")}.`, M("\\vec a \\cdot \\vec b = a_1b_1 + a_2b_2 + a_3b_3") + ".", `lần lượt ghép ${M("\\vec u")} với từng vectơ.`, s.map(v => M(prodE(u, v) + " = " + dot(u, v)))),
            S(`Xếp tăng dần: ${s.map(v => M(dot(u, v))).join(" < ")}.`, "số âm nhỏ hơn số dương; số âm có giá trị tuyệt đối lớn hơn thì nhỏ hơn.", "so sánh ba số vừa tính.", [s.map(v => M(dot(u, v))).join(" < ")])], `Thứ tự: ${s.map(v => M(pt(v))).join(", ")}.`) }; }
    ],
    [ // 6. Luyện Hư – độ dài
      r => { const [v, n] = qd(r), kk = R(r, 1, 3), w = mul(kk, v), L = n * kk;
        return { t: "num", q: `Tính độ dài của vectơ ${M(V("u") + " = " + pt(w))}.`, a: L, ct: [K.dd],
          lg: LG("Độ dài vectơ = căn bậc hai của tổng bình phương ba toạ độ.",
            [S(`${M("|" + V("u") + "| = \\sqrt{x^2 + y^2 + z^2} = \\sqrt{" + L * L + "} = " + L)}.`, M("|\\vec a| = \\sqrt{a_1^2 + a_2^2 + a_3^2}") + ".", "bình phương từng toạ độ (số âm bình phương thành số dương), cộng lại rồi lấy căn.",
              [M(sqE(w) + " = " + w.map(x => x * x).join(" + ") + " = " + L * L), M("\\sqrt{" + L * L + "} = " + L)], "Lỗi hay gặp: quên bình phương, hoặc quên lấy căn.")], `${M(L)}.`) }; },
      r => { const A = rp(r), [v, n] = qd(r), B = add(A, v);
        return { t: "num", q: `Tính độ dài đoạn thẳng ${M("AB")} với ${M("A" + pt(A))}, ${M("B" + pt(B))}.`, a: n, ct: [K.kc, K.ab],
          lg: LG(`${M("AB")} bằng độ dài vectơ ${M(V("AB"))}.`,
            [S(`${M(V("AB") + " = " + pt(v))}.`, M(V("AB") + " = (x_B - x_A;\\ y_B - y_A;\\ z_B - z_A)") + ".", "lấy toạ độ B trừ toạ độ A.", [0, 1, 2].map(i => M(dif(B[i], A[i]) + " = " + v[i]))),
            S(`${M("AB = \\sqrt{" + sqE(v) + "} = " + n)}.`, M("AB = |" + V("AB") + "| = \\sqrt{(x_B - x_A)^2 + (y_B - y_A)^2 + (z_B - z_A)^2}") + ".", "bình phương ba toạ độ của vectơ, cộng lại, lấy căn.", [M(sqE(v) + " = " + n * n), M("\\sqrt{" + n * n + "} = " + n)])], `${M("AB = " + n)}.`) }; },
      r => { let it; do { it = SH(r, QD).slice(0, 3); } while (new Set(it.map(x => x[3])).size < 3); const vs = it.map(([a, b, c, n]) => [SH(r, [a, b, c]).map(x => (r() < 0.5 ? -x : x)), n]); const s = vs.slice().sort((p, q) => p[1] - q[1]);
        return { t: "order", q: "Kéo thả để sắp xếp các vectơ theo **độ dài tăng dần**:", items: s.map(v => M(pt(v[0]))), ct: [K.dd],
          lg: LG("Tính độ dài từng vectơ bằng công thức căn của tổng bình phương rồi so sánh.",
            [S(`${s.map(v => M("|" + pt(v[0]) + "| = " + v[1])).join("; ")}.`, M("|\\vec a| = \\sqrt{a_1^2 + a_2^2 + a_3^2}") + ".", "với mỗi vectơ: bình phương ba toạ độ, cộng, lấy căn.", s.map(v => M("\\sqrt{" + sqE(v[0]) + "} = \\sqrt{" + v[1] * v[1] + "} = " + v[1]))),
            S(`Xếp: ${s.map(v => M(v[1])).join(" < ")}.`, "so sánh các số dương.", "xếp từ nhỏ đến lớn.", [s.map(v => M(v[1])).join(" < ")])], `Thứ tự: ${s.map(v => M(pt(v[0]))).join(", ")}.`) }; },
      r => { const [a, b, c, n] = P(r, QD), [x, y, z] = SH(r, [a, b, c]);
        return { t: "num", q: `Tìm ${M("m > 0")} để vectơ ${M("\\vec u = (m; " + y + "; " + z + ")")} có độ dài bằng ${M(n)}.`, a: x, ct: [K.dd],
          lg: LG("Viết công thức độ dài, bình phương hai vế để mất căn, rồi giải phương trình ẩn m.",
            [S(`${M("|\\vec u| = " + n + " \\Leftrightarrow m^2 + " + y * y + " + " + z * z + " = " + n * n)}.`, M("|\\vec a| = \\sqrt{a_1^2 + a_2^2 + a_3^2}") + ".", "thay toạ độ vào, cho bằng độ dài đã biết rồi bình phương hai vế.",
              [M("\\sqrt{m^2 + " + y + "^2 + " + z + "^2} = " + n), M("m^2 + " + y * y + " + " + z * z + " = " + n * n), M("m^2 = " + n * n + " - " + (y * y + z * z) + " = " + x * x)]),
            S(`${M("m^2 = " + x * x)}, ${M("m > 0")} nên ${M("m = " + x)}.`, M("m^2 = a \\ (a > 0) \\Leftrightarrow m = \\pm\\sqrt a") + ".", "lấy căn rồi chọn nghiệm thoả điều kiện m > 0.", [M("m = " + x + " \\text{ hoặc } m = -" + x), `Loại ${M("m = -" + x)} vì ${M("m > 0")}.`])], `${M("m = " + x)}.`) }; }
    ],
    [ // 7. Hợp Thể – góc
      r => { const base = P(r, [[[1, 1, 0], [1, 0, 1], 60], [[1, 0, 0], [1, 1, 0], 45], [[1, 1, 0], [-1, 0, 1], 120], [[1, 0, 0], [-1, 1, 0], 135], [[1, 2, 2], [2, 1, -2], 90]]);
        const pm = SH(r, [0, 1, 2]), kk = R(r, 1, 3), m = R(r, 1, 2); const u = pm.map(i => base[0][i] * kk), v = pm.map(i => base[1][i] * m); const good = M(base[2] + "^\\circ");
        const cs = { 60: "\\dfrac12", 45: "\\dfrac{\\sqrt2}{2}", 120: "-\\dfrac12", 135: "-\\dfrac{\\sqrt2}{2}", 90: "0" }[base[2]];
        return { t: "mc", q: `Góc giữa hai vectơ ${M(V("u") + " = " + pt(u))} và ${M(V("v") + " = " + pt(v))} bằng`, a: good, d: uq(good, ["30^\\circ", "45^\\circ", "60^\\circ", "90^\\circ", "120^\\circ", "135^\\circ", "150^\\circ"].map(M)).sort(() => r() - .5).slice(0, 3), ct: [K.goc],
          lg: LG("Tính côsin góc bằng tích vô hướng chia tích hai độ dài, rồi tra bảng giá trị lượng giác (góc giữa hai vectơ từ 0° đến 180°, côsin âm thì góc tù).",
            [S(`${M(V("u") + " \\cdot " + V("v") + " = " + dot(u, v))}, ${M("|" + V("u") + "| = \\sqrt{" + dot(u, u) + "}")}, ${M("|" + V("v") + "| = \\sqrt{" + dot(v, v) + "}")}.`, `${M("\\vec a \\cdot \\vec b = a_1b_1 + a_2b_2 + a_3b_3")}; ${M("|\\vec a| = \\sqrt{a_1^2 + a_2^2 + a_3^2}")}.`, "tính riêng tử số và hai độ dài.",
              [M(V("u") + " \\cdot " + V("v") + " = " + prodE(u, v) + " = " + dot(u, v)), M("|" + V("u") + "| = \\sqrt{" + sqE(u) + "} = \\sqrt{" + dot(u, u) + "}"), M("|" + V("v") + "| = \\sqrt{" + sqE(v) + "} = \\sqrt{" + dot(v, v) + "}")]),
            S(`${M("\\cos(" + V("u") + ", " + V("v") + ") = " + cs)}.`, M("\\cos(\\vec a, \\vec b) = \\dfrac{\\vec a \\cdot \\vec b}{|\\vec a| \\cdot |\\vec b|}") + ".", "thay ba số vừa tính, rút gọn.",
              [M("\\cos = \\dfrac{" + dot(u, v) + "}{\\sqrt{" + dot(u, u) + "} \\cdot \\sqrt{" + dot(v, v) + "}} = \\dfrac{" + dot(u, v) + "}{\\sqrt{" + dot(u, u) * dot(v, v) + "}} = " + cs)]),
            S(`${M("\\cos = " + cs)} nên góc bằng ${good}.`, `${M("\\cos 45^\\circ = \\dfrac{\\sqrt2}{2},\\ \\cos 60^\\circ = \\dfrac12,\\ \\cos 90^\\circ = 0,\\ \\cos 120^\\circ = -\\dfrac12,\\ \\cos 135^\\circ = -\\dfrac{\\sqrt2}{2}")}.`, "tra giá trị côsin đặc biệt.", [`Góc giữa hai vectơ bằng ${good}.`], "Lỗi hay gặp: côsin âm mà vẫn chọn góc nhọn (góc giữa hai VECTƠ có thể tù).")], `Chọn ${good}.`) }; },
      r => { const a = R(r, 1, 5), b = RN(r, -5, 5), c = R(r, 1, 4); const m = -(a * b + 2 * c);
        return { t: "num", q: `Tìm ${M("m")} để ${M(V("u") + " = (" + a + "; m; 2)")} vuông góc với ${M(V("v") + " = (" + b + "; 1; " + c + ")")}.`, a: m, ct: [K.vg],
          lg: LG("Điều kiện vuông góc: tích vô hướng bằng 0 – được phương trình bậc nhất ẩn m.",
            [S(`${M(V("u") + " \\perp " + V("v") + " \\Leftrightarrow " + a + " \\cdot " + par(b) + " + m \\cdot 1 + 2 \\cdot " + c + " = 0")}.`, M("\\vec a \\perp \\vec b \\Leftrightarrow a_1b_1 + a_2b_2 + a_3b_3 = 0") + ".", "nhân các toạ độ cùng tên (có chứa m) rồi cho tổng bằng 0.", [M(a + " \\cdot " + par(b) + " + m \\cdot 1 + 2 \\cdot " + c + " = 0")]),
            S(`${M(PL([[a * b + 2 * c, ""]]) + " + m = 0 \\Rightarrow m = " + m)}.`, "chuyển vế đổi dấu.", "thu gọn các số rồi chuyển sang vế phải.", [M((a * b) + " + m + " + 2 * c + " = 0"), M("m = " + m)])], `${M("m = " + m)}.`) }; },
      r => { let u, v, n1, n2, d, c; do { [u, n1] = qd(r, 11); [v, n2] = qd(r, 11); d = dot(u, v); c = d / (n1 * n2); } while (Math.abs(c) < 0.05 || Math.abs((Math.abs(c) * 10) % 1 - 0.5) < 0.02);
        const ro = Math.sign(c) * Math.round(Math.abs(c) * 10) / 10, DXc = x => String(x).replace("-", "-").replace(".", "{,}"), c4 = DXc((Math.round(c * 10000) / 10000).toFixed(4)), h = Math.floor(Math.abs(c) * 100) % 10, h1 = Math.floor(Math.abs(c) * 10) % 10;
        return { t: "num", q: `Tính ${M("\\cos(\\vec u, \\vec v)")} với ${M("\\vec u = " + pt(u))}, ${M("\\vec v = " + pt(v))} (làm tròn kết quả đến hàng phần chục).`, a: ro, ct: [K.goc],
          lg: LG("Tính tích vô hướng và hai độ dài, thay vào công thức côsin, rồi làm tròn đến hàng phần chục (1 chữ số sau dấu phẩy).",
            [S(`${M("\\vec u \\cdot \\vec v = " + d)}, ${M("|\\vec u| = " + n1)}, ${M("|\\vec v| = " + n2)}.`, `${M("\\vec a \\cdot \\vec b = a_1b_1 + a_2b_2 + a_3b_3")}; ${M("|\\vec a| = \\sqrt{a_1^2 + a_2^2 + a_3^2}")}.`, "tính từng đại lượng.",
              [M("\\vec u \\cdot \\vec v = " + prodE(u, v) + " = " + d), M("|\\vec u| = \\sqrt{" + sqE(u) + "} = \\sqrt{" + n1 * n1 + "} = " + n1), M("|\\vec v| = \\sqrt{" + sqE(v) + "} = \\sqrt{" + n2 * n2 + "} = " + n2)]),
            S(`${M("\\cos(\\vec u, \\vec v) = \\dfrac{" + d + "}{" + n1 + " \\cdot " + n2 + "} = " + F(d, n1 * n2) + " \\approx " + c4)}.`, M("\\cos(\\vec a, \\vec b) = \\dfrac{\\vec a \\cdot \\vec b}{|\\vec a| \\cdot |\\vec b|}") + ".", "thay số, rút gọn phân số (giữ dấu của tích vô hướng), rồi chia ra số thập phân.", [M("\\dfrac{" + d + "}{" + n1 * n2 + "} = " + F(d, n1 * n2)), M(F(d, n1 * n2) + " \\approx " + c4)]),
            S(`Làm tròn đến hàng phần chục: ${M("\\cos(\\vec u, \\vec v) \\approx " + DXc(ro))}.`, "quy tắc làm tròn: xét chữ số ngay sau hàng làm tròn (hàng phần trăm); nếu chữ số đó $\\ge 5$ thì cộng thêm 1 vào hàng phần chục, nếu $< 5$ thì giữ nguyên, rồi bỏ các chữ số phía sau (số âm: làm tròn phần giá trị tuyệt đối, giữ dấu trừ).", "nhìn chữ số hàng phần trăm của kết quả vừa tính.",
              [`Hàng phần chục là ${M(h1)}, hàng phần trăm là ${M(h)}.`, h >= 5 ? `${M(h + " \\ge 5")} nên tăng hàng phần chục thêm 1.` : `${M(h + " < 5")} nên giữ nguyên hàng phần chục.`, `Kết quả: ${M(DXc(ro))}.`], "Lỗi hay gặp: làm tròn ngay từ tử hoặc mẫu, hoặc quên dấu trừ khi tích vô hướng âm.")], `${M(DXc(ro))}.`) }; },
      r => { const u = nz(r, -4, 4); let v; if (r() < 0.5) { v = cross(u, nz(r, -2, 2)); if (zero(v)) v = cross(u, [1, 2, 3]); if (zero(v)) v = [u[1], -u[0], 0]; } else v = nz(r, -4, 4); const d = dot(u, v), ok = d === 0;
        return { t: "tf", q: `Góc giữa hai vectơ ${M("\\vec u = " + pt(u))} và ${M("\\vec v = " + pt(v))} bằng ${M("90^\\circ")}.`, a: ok, ct: [K.vg, K.goc],
          lg: LG("Góc giữa hai vectơ bằng 90° khi và chỉ khi tích vô hướng bằng 0 (vì côsin bằng 0).",
            [S(`${M("\\vec u \\cdot \\vec v = " + prodE(u, v) + " = " + d)}.`, M("\\vec a \\cdot \\vec b = a_1b_1 + a_2b_2 + a_3b_3") + ".", "nhân các toạ độ cùng tên rồi cộng.", [M(prodE(u, v) + " = " + d)]),
            S(ok ? "Tích vô hướng bằng 0 nên góc bằng 90°." : "Tích vô hướng khác 0 nên góc khác 90°.", `${M("\\cos(\\vec a, \\vec b) = \\dfrac{\\vec a \\cdot \\vec b}{|\\vec a||\\vec b|}")}; ${M("(\\vec a, \\vec b) = 90^\\circ \\Leftrightarrow \\vec a \\cdot \\vec b = 0")}.`, "so sánh tích vô hướng với 0.", [ok ? M("\\cos = 0") : M("\\cos \\ne 0") + (d > 0 ? " (dương: góc nhọn)" : " (âm: góc tù)")])], KL_TF(ok)) }; }
    ],
    [ // 8. Đại Thừa – tích có hướng, ứng dụng vật lí
      r => { const u = nz(r, -4, 4); let v; do { v = nz(r, -4, 4); } while (para(u, v)); const w = cross(u, v); const good = M(pt(w));
        const ds = uq(good, [M(pt(mul(-1, w))), M(pt([w[0], -w[1], w[2]])), M(pt(u.map((x, i) => x * v[i]))), ...near(r, w).map(x => M(pt(x)))]).slice(0, 3);
        const det = (a, b, c, d) => "\\begin{vmatrix} " + a + " & " + b + " \\\\ " + c + " & " + d + " \\end{vmatrix}";
        return { t: "mc", q: `Cho ${M(V("u") + " = " + pt(u))}, ${M(V("v") + " = " + pt(v))}. Toạ độ của ${M("[" + V("u") + ", " + V("v") + "]")} là`, a: good, d: ds, ct: [K.tch],
          lg: LG("Tích có hướng tính bằng ba định thức cấp hai (che lần lượt cột 1, cột 2, cột 3; định thức giữa lấy cột 3 – cột 1).",
            [S(`${M("[" + V("u") + ", " + V("v") + "] = (u_2v_3 - u_3v_2;\\ u_3v_1 - u_1v_3;\\ u_1v_2 - u_2v_1)")}.`, M("[\\vec a, \\vec b] = (a_2b_3 - a_3b_2;\\ a_3b_1 - a_1b_3;\\ a_1b_2 - a_2b_1)") + ".", "thay toạ độ, tính từng thành phần (chú ý dấu).",
              [M("x = " + det(u[1], u[2], v[1], v[2]) + " = " + par(u[1]) + " \\cdot " + par(v[2]) + " - " + par(u[2]) + " \\cdot " + par(v[1]) + " = " + w[0]),
                M("y = " + det(u[2], u[0], v[2], v[0]) + " = " + par(u[2]) + " \\cdot " + par(v[0]) + " - " + par(u[0]) + " \\cdot " + par(v[2]) + " = " + w[1]),
                M("z = " + det(u[0], u[1], v[0], v[1]) + " = " + par(u[0]) + " \\cdot " + par(v[1]) + " - " + par(u[1]) + " \\cdot " + par(v[0]) + " = " + w[2])],
              `Kiểm tra lại: ${M("[" + V("u") + ", " + V("v") + "] \\cdot " + V("u") + " = 0")} và ${M("\\cdot " + V("v") + " = 0")} (vuông góc với cả hai vectơ).`)], `Chọn ${good}.`) }; },
      r => { const A = rp(r, -4, 4); let u, v, w; do { u = nz(r, -3, 3); v = nz(r, -3, 3); w = cross(u, v); } while (zero(w)); const s2 = dot(w, w), B = add(A, u), C = add(A, v);
        return { t: "num", q: `Cho ${M("A" + pt(A))}, ${M("B" + pt(B))}, ${M("C" + pt(C))}. Biết diện tích tam giác ${M("ABC")} bằng ${M("\\dfrac{\\sqrt{k}}{2}")}. Tìm ${M("k")}.`, a: s2, ct: [K.stg, K.tch, K.ab],
          lg: LG("Diện tích tam giác bằng nửa độ dài tích có hướng của hai vectơ cạnh chung đỉnh A.",
            [S(`${M(V("AB") + " = " + pt(u))}, ${M(V("AC") + " = " + pt(v))}.`, M(V("AB") + " = (x_B - x_A;\\ y_B - y_A;\\ z_B - z_A)") + ".", "lấy toạ độ điểm cuối trừ điểm đầu.", [M(V("AB") + " = " + pt(u)), M(V("AC") + " = " + pt(v))]),
            S(`${M("[" + V("AB") + ", " + V("AC") + "] = " + pt(w))}.`, M("[\\vec a, \\vec b] = (a_2b_3 - a_3b_2;\\ a_3b_1 - a_1b_3;\\ a_1b_2 - a_2b_1)") + ".", "tính ba thành phần.",
              [M(par(u[1]) + " \\cdot " + par(v[2]) + " - " + par(u[2]) + " \\cdot " + par(v[1]) + " = " + w[0]), M(par(u[2]) + " \\cdot " + par(v[0]) + " - " + par(u[0]) + " \\cdot " + par(v[2]) + " = " + w[1]), M(par(u[0]) + " \\cdot " + par(v[1]) + " - " + par(u[1]) + " \\cdot " + par(v[0]) + " = " + w[2])]),
            S(`${M("S = \\dfrac12\\sqrt{" + s2 + "}")}, nên ${M("k = " + s2)}.`, M("S_{ABC} = \\dfrac12\\left|[" + V("AB") + ", " + V("AC") + "]\\right|") + ", với " + M("|\\vec w| = \\sqrt{x^2 + y^2 + z^2}") + ".", "tính độ dài tích có hướng rồi chia 2, so với dạng √k/2.", [M("\\left|[" + V("AB") + ", " + V("AC") + "]\\right| = \\sqrt{" + sqE(w) + "} = \\sqrt{" + s2 + "}"), M("S = \\dfrac{\\sqrt{" + s2 + "}}{2}")])], `${M("k = " + s2)}.`) }; },
      r => { const Fv0 = rp(r, -8, 8), d = rp(r, -6, 6), W = dot(Fv0, d);
        return { t: "num", q: `Một lực ${M("\\vec F = " + pt(Fv0))} (đơn vị: N) làm vật dịch chuyển theo vectơ ${M("\\vec d = " + pt(d))} (đơn vị: m). Tính công ${M("A = \\vec F \\cdot \\vec d")} (J).`, a: W, ct: [K.cong, K.tvh],
          lg: LG("Công của lực là tích vô hướng của vectơ lực và vectơ dịch chuyển.",
            [S(`${M("A = \\vec F \\cdot \\vec d = " + prodE(Fv0, d) + " = " + W)}.`, `${M("A = \\vec F \\cdot \\vec d")} với ${M("\\vec a \\cdot \\vec b = a_1b_1 + a_2b_2 + a_3b_3")}.`, "nhân các toạ độ cùng tên của lực và dịch chuyển rồi cộng.", [M(prodE(Fv0, d)), M(Fv0.map((x, i) => par(x * d[i])).join(" + ") + " = " + W)], "Hiểu thêm: công âm nghĩa là lực cản trở chuyển động.")], `${M(W)} J.`) }; },
      r => { const [v, n] = qd(r), kk = R(r, 1, 4), F1 = rp(r, -6, 6), Fs = mul(kk, v), F2 = sub(Fs, F1);
        return { t: "num", q: `Hai lực ${M("\\vec F_1 = " + pt(F1))} và ${M("\\vec F_2 = " + pt(F2))} (đơn vị: N) cùng tác dụng vào một vật. Tính độ lớn của hợp lực (N).`, a: n * kk, ct: [K.hl, K.pt, K.dd],
          lg: LG("Hợp lực là tổng hai vectơ lực; độ lớn là độ dài của vectơ tổng.",
            [S(`${M("\\vec F = \\vec F_1 + \\vec F_2 = " + pt(Fs))}.`, M("\\vec a + \\vec b = (a_1 + b_1;\\ a_2 + b_2;\\ a_3 + b_3)") + ".", "cộng từng toạ độ.", F1.map((x, i) => M(x + " + " + par(F2[i]) + " = " + Fs[i]))),
            S(`${M("|\\vec F| = \\sqrt{" + sqE(Fs) + "} = " + n * kk)}.`, M("|\\vec a| = \\sqrt{a_1^2 + a_2^2 + a_3^2}") + ".", "bình phương, cộng, lấy căn.", [M(sqE(Fs) + " = " + (n * kk) ** 2), M("\\sqrt{" + (n * kk) ** 2 + "} = " + n * kk)])], `${M(n * kk)} N.`) }; }
    ],
    [ // 9. Độ Kiếp – hình bình hành, điểm theo đẳng thức vectơ
      r => { const A = rp(r), B = rp(r); let C; do { C = rp(r); } while (para(sub(B, A), sub(C, A))); const D = sub(add(A, C), B); const good = M("D" + pt(D));
        const ds = uq(good, [M("D" + pt(sub(add(A, B), C))), M("D" + pt(sub(add(B, C), A))), ...near(r, D).map(x => M("D" + pt(x)))]).slice(0, 3);
        return { t: "mc", q: `Cho ${M("A" + pt(A))}, ${M("B" + pt(B))}, ${M("C" + pt(C))}. Toạ độ điểm ${M("D")} để ${M("ABCD")} là hình bình hành là`, a: good, d: ds, ct: [K.hbh],
          lg: LG(`Tứ giác ${M("ABCD")} là hình bình hành khi ${M(V("AD") + " = " + V("BC"))} (hai cạnh đối song song, cùng hướng, bằng nhau).`,
            [S(`${M(V("AD") + " = " + V("BC") + " \\Leftrightarrow D = A + C - B")}.`, M("ABCD \\text{ là hình bình hành} \\Leftrightarrow " + V("AD") + " = " + V("BC")) + ".", "viết toạ độ hai vectơ, cho bằng nhau từng toạ độ.",
              [M("x_D - x_A = x_C - x_B \\Rightarrow x_D = x_A + x_C - x_B"), "Tương tự với y, z."]),
            S(`${M("D = " + pt(D))}.`, M("x_D = x_A + x_C - x_B") + " (tương tự y, z).", "thay số từng toạ độ.", [0, 1, 2].map(i => M(A[i] + " + " + par(C[i]) + " - " + par(B[i]) + " = " + D[i])), "Lỗi hay gặp: nhầm thứ tự đỉnh, lấy D = A + B − C (đó là hình bình hành ABDC... khác).")], `Chọn ${good}.`) }; },
      r => { const A = rp(r), B = rp(r), kk = P(r, [2, 3, -1, -2]), AB = sub(B, A), M2 = add(A, mul(kk, AB)), s = sum3(M2);
        return { t: "num", q: `Cho ${M("A" + pt(A))}, ${M("B" + pt(B))}. Điểm ${M("M")} thoả mãn ${M(V("AM") + " = " + (kk === -1 ? "-" : kk) + V("AB"))}. Tính tổng các toạ độ của ${M("M")}.`, a: s, ct: [K.chia, K.ab],
          lg: LG(`Tính ${M(V("AB"))}, nhân với ${M(kk)}, rồi cộng vào toạ độ ${M("A")}.`,
            [S(`${M(V("AB") + " = " + pt(AB))}.`, M(V("AB") + " = (x_B - x_A;\\ y_B - y_A;\\ z_B - z_A)") + ".", "cuối trừ đầu.", [0, 1, 2].map(i => M(dif(B[i], A[i]) + " = " + AB[i]))),
            S(`${M("M = A + " + par(kk) + V("AB") + " = " + pt(M2))}.`, M(V("AM") + " = k" + V("AB") + " \\Rightarrow x_M = x_A + k(x_B - x_A)") + " (tương tự y, z).", "nhân k với từng toạ độ của AB rồi cộng toạ độ A.", [0, 1, 2].map(i => M(A[i] + " + " + par(kk) + " \\cdot " + par(AB[i]) + " = " + M2[i]))),
            S(`Tổng: ${M(sumE(M2) + " = " + s)}.`, "tổng các toạ độ là x + y + z.", "cộng ba toạ độ.", [M(sumE(M2) + " = " + s)])], `${M(s)}.`) }; },
      r => { const A = rp(r), B = rp(r); let C; do { C = rp(r); } while (para(sub(B, A), sub(C, A))); const D = sub(add(A, C), B);
        return { t: "fill", q: `Cho ${M("A" + pt(A) + ", B" + pt(B) + ", C" + pt(C))}. Kéo thả toạ độ điểm ${M("D")} để ${M("ABCD")} là hình bình hành: ${M("D(")}[[1]]${M(";")} [[2]]${M(";")} [[3]]${M(")")}`, slots: D.map(String),
          extra: uq("", sub(add(A, B), C).concat([add(B, C)[0] - A[0], D[1] + 1]).map(String)).filter(x => !D.map(String).includes(x)).slice(0, 3), ct: [K.hbh],
          lg: LG(`${M("ABCD")} là hình bình hành khi ${M(V("AD") + " = " + V("BC"))}.`,
            [S(`${M("D = A + C - B = " + pt(D))}.`, M(V("AD") + " = " + V("BC") + " \\Rightarrow x_D = x_A + x_C - x_B") + " (tương tự y, z).", "thay số từng toạ độ.", [0, 1, 2].map(i => M("xyz"[i] + "_D = " + A[i] + " + " + par(C[i]) + " - " + par(B[i]) + " = " + D[i])))], `${M("D" + pt(D))}.`) }; },
      r => { const A = rp(r, -4, 4), B = rp(r, -4, 4), Dd = rp(r, -4, 4), A1 = rp(r, -4, 4); const C1 = sub(add(add(B, Dd), A1), mul(2, A)), s = sum3(C1);
        return { t: "num", q: `Cho hình hộp ${M("ABCD.A'B'C'D'")} (hình vẽ) có ${M("A" + pt(A) + ", B" + pt(B) + ", D" + pt(Dd) + ", A'" + pt(A1))}. Tính tổng các toạ độ của điểm ${M("C'")}.`, a: s, fig: figHop(), ct: [K.hop, K.ab],
          lg: LG(`Dùng quy tắc hình hộp tại đỉnh ${M("A")}: ${M(V("AC'") + " = " + V("AB") + " + " + V("AD") + " + " + V("AA'"))}.`,
            [S(`${M(V("AC'") + " = " + V("AB") + " + " + V("AD") + " + " + V("AA'"))}, suy ra ${M("C' = B + D + A' - 2A")}.`, M(V("AB") + " + " + V("AD") + " + " + V("AA'") + " = " + V("AC'")) + ".", "viết mỗi vectơ thành (điểm cuối − A) rồi chuyển vế.",
              [M("C' - A = (B - A) + (D - A) + (A' - A)"), M("C' = B + D + A' - 2A") + " (cộng trừ từng toạ độ)."]),
            S(`${M("C' = " + pt(C1))}.`, M("x_{C'} = x_B + x_D + x_{A'} - 2x_A") + " (tương tự y, z).", "thay số từng toạ độ.", [0, 1, 2].map(i => M(B[i] + " + " + par(Dd[i]) + " + " + par(A1[i]) + " - 2 \\cdot " + par(A[i]) + " = " + C1[i]))),
            S(`Tổng: ${M(sumE(C1) + " = " + s)}.`, "tổng các toạ độ là x + y + z.", "cộng ba toạ độ.", [M(sumE(C1) + " = " + s)])], `${M(s)}.`) }; }
    ],
    [ // 10. Phi Thăng – vận dụng cao: thẳng hàng, chia đoạn, chuyển động, khoảng cách thực tế
      r => { const A = rp(r, -5, 5); let u = nz(r, -3, 3); while (!u[2]) u[2] = RN(r, -3, 3); const t = P(r, [2, 3, -1, -2]); const C = add(A, mul(t, u)), B = add(A, u);
        return { t: "num", q: `Cho ${M("A" + pt(A))}, ${M("B" + pt(B))}. Biết điểm ${M("C(a; b; " + C[2] + ")")} thẳng hàng với ${M("A, B")}. Tính ${M("a + b")}.`, a: C[0] + C[1], ct: [K.th, K.cp, K.ab],
          lg: LG(`${M("A, B, C")} thẳng hàng nên ${M(V("AC") + " = t" + V("AB"))}; dùng toạ độ đã biết (cao độ) để tìm t, rồi suy ra a, b.`,
            [S(`${M(V("AB") + " = " + pt(u))}, ${M(V("AC") + " = (a - " + par(A[0]) + "; b - " + par(A[1]) + "; " + (C[2] - A[2]) + ")")}.`, M(V("AB") + " = (x_B - x_A;\\ y_B - y_A;\\ z_B - z_A)") + ".", "cuối trừ đầu.", [M(V("AB") + " = " + pt(u)), M("z_C - z_A = " + dif(C[2], A[2]) + " = " + (C[2] - A[2]))]),
            S(`Từ cao độ: ${M((C[2] - A[2]) + " = " + par(u[2]) + "t \\Rightarrow t = " + t)}.`, `${M("A, B, C")} thẳng hàng ${M("\\Leftrightarrow " + V("AC") + " = t" + V("AB"))} (cùng phương).`, "viết đẳng thức cho từng toạ độ; toạ độ z đã có số nên tìm được t trước.", [M(C[2] - A[2] + " = t \\cdot " + par(u[2])), M("t = " + t)]),
            S(`${M("a = " + A[0] + " + " + par(t) + " \\cdot " + par(u[0]) + " = " + C[0])}, ${M("b = " + A[1] + " + " + par(t) + " \\cdot " + par(u[1]) + " = " + C[1])}.`, M("x_C - x_A = t(x_B - x_A)") + " (tương tự y).", "thay t vào hai toạ độ còn lại.", [M("a = " + C[0]), M("b = " + C[1]), M("a + b = " + (C[0] + C[1]))])], `${M("a + b = " + (C[0] + C[1]))}.`) }; },
      r => { const [v0, n] = P(r, [[[3, 4, 12], 13], [[2, 3, 6], 7], [[1, 2, 2], 3], [[2, 6, 9], 11], [[1, 4, 8], 9], [[6, 6, 7], 11]]), v = SH(r, v0.slice(0, 2)).concat([v0[2]]).map((x, i) => (i < 2 && r() < 0.5 ? -x : x)), kk = R(r, 1, 6); const A = [0, 0, v[2] * kk], B = [v[0] * kk, v[1] * kk, 0], AB = sub(B, A);
        return { t: "num", q: `Trong hệ toạ độ gắn với sân bay (đơn vị: km), một máy bay ở vị trí ${M("A" + pt(A))} rồi bay thẳng đến ${M("B" + pt(B))}. Tính quãng đường ${M("AB")} (km).`, a: n * kk, ct: [K.kc],
          lg: LG("Quãng đường bay thẳng chính là khoảng cách giữa hai điểm A, B.",
            [S(`${M(V("AB") + " = " + pt(AB))}.`, M(V("AB") + " = (x_B - x_A;\\ y_B - y_A;\\ z_B - z_A)") + ".", "cuối trừ đầu.", [0, 1, 2].map(i => M(dif(B[i], A[i]) + " = " + AB[i]))),
            S(`${M("AB = \\sqrt{" + sqE(AB) + "} = " + n * kk)}.`, M("AB = \\sqrt{(x_B - x_A)^2 + (y_B - y_A)^2 + (z_B - z_A)^2}") + ".", "bình phương, cộng, lấy căn.", [M(sqE(AB) + " = " + (n * kk) ** 2), M("\\sqrt{" + (n * kk) ** 2 + "} = " + n * kk)])], `${M(n * kk)} km.`) }; },
      r => { const M0 = rp(r, -5, 5), kk = P(r, [2, 3]); const w = nz(r, -3, 3); const A = sub(M0, mul(kk, w)), B = add(M0, w), s = sum3(M0);
        return { t: "num", q: `Cho ${M("A" + pt(A) + ", B" + pt(B))}. Điểm ${M("M")} thuộc đoạn ${M("AB")} sao cho ${M("MA = " + kk + "MB")}. Tính tổng các toạ độ của ${M("M")}.`, a: s, ct: [K.chia, K.ab],
          lg: LG(`M thuộc đoạn AB và ${M("MA = " + kk + "MB")} nên M chia AB theo tỉ số: ${M("AM = \\dfrac{" + kk + "}{" + (kk + 1) + "}AB")}.`,
            [S(`${M(V("AM") + " = \\dfrac{" + kk + "}{" + (kk + 1) + "}" + V("AB"))}.`, `M thuộc đoạn AB: ${M("AM + MB = AB")}; ${M("MA = " + kk + "MB")} nên ${M("AB = " + (kk + 1) + "MB")}, ${M("AM = \\dfrac{" + kk + "}{" + (kk + 1) + "}AB")}; hai vectơ ${M(V("AM") + ", " + V("AB"))} cùng hướng.`, "đổi điều kiện độ dài thành đẳng thức vectơ.", [M("AB = MA + MB = " + (kk + 1) + "MB"), M("AM = " + kk + "MB = \\dfrac{" + kk + "}{" + (kk + 1) + "}AB")]),
            S(`${M("M = A + \\dfrac{" + kk + "}{" + (kk + 1) + "}" + V("AB") + " = " + pt(M0))}.`, M(V("AM") + " = k" + V("AB") + " \\Rightarrow x_M = x_A + k(x_B - x_A)") + ".", `với ${M("k = \\dfrac{" + kk + "}{" + (kk + 1) + "}")}, tính từng toạ độ.`, [M(V("AB") + " = " + pt(sub(B, A))), ...[0, 1, 2].map(i => M(A[i] + " + \\dfrac{" + kk + "}{" + (kk + 1) + "} \\cdot " + par(B[i] - A[i]) + " = " + M0[i]))]),
            S(`Tổng: ${M(sumE(M0) + " = " + s)}.`, "tổng các toạ độ là x + y + z.", "cộng ba toạ độ.", [M(sumE(M0) + " = " + s)])], `${M(s)}.`) }; },
      r => { const P0 = rp(r, -5, 5), v = nz(r, -3, 3), t = R(r, 2, 5), [w, n] = qd(r, 11), kk = R(r, 1, 3); const P1 = add(P0, mul(t, v)), Sx = add(P1, mul(kk, w)), PS = mul(kk, w);
        return { t: "num", q: `Trong không gian (đơn vị: km), một flycam xuất phát tại ${M("P_0" + pt(P0))}, bay thẳng với vectơ vận tốc ${M("\\vec v = " + pt(v))} (km/phút) trong ${M(t)} phút rồi dừng tại ${M("P")}. Tính khoảng cách từ ${M("P")} đến trạm ${M("S" + pt(Sx))} (km).`, a: n * kk, ct: [K.chia, K.pt, K.kc],
          lg: LG(`Sau t phút, flycam dịch chuyển theo vectơ ${M("t\\vec v")}: ${M("P = P_0 + t\\vec v")}. Sau đó tính khoảng cách PS.`,
            [S(`${M("P = P_0 + " + t + "\\vec v = " + pt(P1))}.`, M(V("P_0P") + " = t\\vec v \\Rightarrow x_P = x_{P_0} + t \\cdot v_1") + " (tương tự y, z).", "nhân vận tốc với thời gian rồi cộng vào toạ độ điểm xuất phát.", [0, 1, 2].map(i => M(P0[i] + " + " + t + " \\cdot " + par(v[i]) + " = " + P1[i]))),
            S(`${M(V("PS") + " = " + pt(PS))}.`, M(V("PS") + " = (x_S - x_P;\\ y_S - y_P;\\ z_S - z_P)") + ".", "cuối trừ đầu.", [0, 1, 2].map(i => M(dif(Sx[i], P1[i]) + " = " + PS[i]))),
            S(`${M("PS = \\sqrt{" + sqE(PS) + "} = " + n * kk)}.`, M("PS = \\sqrt{x^2 + y^2 + z^2}") + " (độ dài vectơ PS).", "bình phương, cộng, lấy căn.", [M(sqE(PS) + " = " + (n * kk) ** 2), M("\\sqrt{" + (n * kk) ** 2 + "} = " + n * kk)])], `${M(n * kk)} km.`) }; }
    ]
  ];
  const BAO1 = ["$\\overrightarrow{AB} = (x_B - x_A; y_B - y_A; z_B - z_A)$; $|\\vec u| = \\sqrt{x^2 + y^2 + z^2}$",
    "$\\vec u \\cdot \\vec v = x_1x_2 + y_1y_2 + z_1z_2$; $\\vec u \\perp \\vec v \\Leftrightarrow \\vec u \\cdot \\vec v = 0$",
    "Trung điểm: trung bình cộng toạ độ 2 điểm; trọng tâm tam giác: trung bình cộng toạ độ 3 đỉnh",
    "$[\\vec u, \\vec v] = (y_1z_2 - z_1y_2; z_1x_2 - x_1z_2; x_1y_2 - y_1x_2)$; $S_{ABC} = \\dfrac12\\left|[\\overrightarrow{AB}, \\overrightarrow{AC}]\\right|$",
    "$ABCD$ là hình bình hành $\\Leftrightarrow \\overrightarrow{AD} = \\overrightarrow{BC}$; quy tắc hình hộp $\\overrightarrow{AB} + \\overrightarrow{AD} + \\overrightarrow{AA'} = \\overrightarrow{AC'}$"];

  /* =========================== CHƯƠNG V =========================== */
  const nPar = (n, cand) => !zero(cand) && !para(n, cand);   // vectơ nhiễu: khác 0 và KHÔNG cùng phương với vectơ đúng
  const L4 = [
    [ // 1. VTPT, điểm thuộc mặt phẳng
      r => { const n = nz(r, -6, 6), d = RN(r, -9, 9); const good = M(V("n") + " = " + pt(n));
        const cand = [[n[0], n[1], d], [n[1], n[0], n[2]], [n[0], -n[1], n[2]], [-n[0], n[1], n[2]], [n[0], n[1], -n[2]], [n[2], n[1], n[0]], [n[0] + 1, n[1], n[2]], [n[0], n[1] - 1, n[2]]].filter(c => nPar(n, c));
        const ds = uq(good, cand.map(c => M(V("n") + " = " + pt(c)))).slice(0, 3);
        return { t: "mc", q: `Một vectơ pháp tuyến của mặt phẳng ${M("(P): " + plane(n, d))} là`, a: good, d: ds, ct: [K.vtpt],
          lg: LG("Vectơ pháp tuyến đọc ngay từ ba hệ số của x, y, z trong phương trình tổng quát (không lấy hệ số tự do).",
            [S(`${M("(P): Ax + By + Cz + D = 0")} có VTPT ${M(V("n") + " = (A; B; C)")}.`, M("(P): Ax + By + Cz + D = 0 \\Rightarrow \\vec n = (A; B; C)") + ".", "đọc hệ số của x, y, z (kể cả dấu; số hạng vắng mặt thì hệ số là 0).",
              [`Hệ số của x: ${M(n[0])}; của y: ${M(n[1])}; của z: ${M(n[2])}.`, `VTPT: ${M(V("n") + " = " + pt(n))}.`], "Lỗi hay gặp: lấy hệ số tự do D vào vectơ pháp tuyến, hoặc bỏ mất dấu trừ.")], `Chọn ${good}.`) }; },
      r => { const n = nz(r, -5, 5), A = rp(r, -5, 5), d = -dot(n, A); const B = r() < 0.5 ? A : add(A, P(r, [[1, 0, 0], [0, 1, 0], [0, 0, -1]])); const val = dot(n, B) + d, ok = val === 0;
        return { t: "tf", q: `Điểm ${M("M" + pt(B))} thuộc mặt phẳng ${M("(P): " + plane(n, d))}.`, a: ok, ct: [K.thuoc],
          lg: LG("Điểm thuộc mặt phẳng khi toạ độ của nó thoả mãn phương trình mặt phẳng: thay vào vế trái xem có bằng 0 không.",
            [S(`Thay ${M("M")} vào vế trái của ${M("(P)")}: được ${M(val)}.`, M("M(x_0; y_0; z_0) \\in (P) \\Leftrightarrow Ax_0 + By_0 + Cz_0 + D = 0") + ".", "thay x, y, z bằng toạ độ của M (số âm đặt trong ngoặc), tính vế trái.",
              [M(prodE(n, B) + " + " + par(d)), M(n.map((x, i) => par(x * B[i])).join(" + ") + " + " + par(d) + " = " + val)]),
            S(ok ? "Vế trái bằng 0 nên M thuộc (P)." : `Vế trái bằng ${M(val)} khác 0 nên M không thuộc (P).`, "điểm thuộc mặt phẳng khi vế trái bằng đúng 0.", "so sánh kết quả với 0.", [ok ? M("0 = 0") + " (đúng)" : M(val + " \\ne 0")])], KL_TF(ok)) }; },
      r => { const n = nz(r, -4, 4), kk = P(r, [1, 2, -1, -2, 3]), d = RN(r, -9, 9); const good = M(plane(mul(kk, n), d));
        const cand = [[n[1], n[0], n[2]], [n[0], -n[1], n[2]], [-n[0], n[1], n[2]], [n[0], n[1], -n[2]], [n[2], n[1], n[0]], [n[0] + 1, n[1], n[2]], [n[0], n[1], n[2] + 1]].filter(c => nPar(n, c));
        const ds = uq(good, cand.map(c => M(plane(mul(kk, c), d)))).slice(0, 3);
        return { t: "mc", q: `Mặt phẳng nào sau đây nhận ${M(V("n") + " = " + pt(n))} làm một vectơ pháp tuyến?`, a: good, d: ds, ct: [K.vtpt],
          lg: LG("Đọc VTPT của từng mặt phẳng; mặt phẳng cần tìm có VTPT cùng phương với n (toạ độ tỉ lệ).",
            [S(`Mặt phẳng ${good} có VTPT ${M(pt(mul(kk, n)) + " = " + (kk === 1 ? "" : par(kk)) + V("n"))}.`, `${M("Ax + By + Cz + D = 0")} có VTPT ${M("(A; B; C)")}; mọi vectơ ${M("k\\vec n\\ (k \\ne 0)")} cũng là VTPT.`, "đọc hệ số x, y, z của từng phương án, kiểm tra có tỉ lệ với n không.",
              [`${good}: VTPT ${M(pt(mul(kk, n)))} = ${M(kk)} lần ${M(V("n"))} – cùng phương.`, "Các phương án còn lại có VTPT không tỉ lệ với n (đổi chỗ hoặc đổi dấu một hệ số)."])], `Chọn ${good}.`) }; },
      r => { const n = nz(r, -5, 5), d = RN(r, -9, 9), kk = P(r, [2, -1, -2, 3, -3]); let v = mul(kk, n); if (r() < 0.5) { const e = P(r, [[1, 0, 0], [0, 1, 0], [0, 0, 1]]); v = add(v, e); } const ok = !zero(v) && para(v, n);
        return { t: "tf", q: `Vectơ ${M(V("m") + " = " + pt(v))} là một vectơ pháp tuyến của mặt phẳng ${M("(P): " + plane(n, d))}.`, a: ok, ct: [K.vtpt, K.cp],
          lg: LG("Mọi vectơ khác 0 cùng phương với một VTPT đều là VTPT. Kiểm tra vectơ đã cho có bằng k lần VTPT đọc từ phương trình hay không.",
            [S(`VTPT của ${M("(P)")}: ${M(V("n") + " = " + pt(n))}.`, M("Ax + By + Cz + D = 0 \\Rightarrow \\vec n = (A; B; C)") + ".", "đọc hệ số của x, y, z.", [M(V("n") + " = " + pt(n))]),
            S(ok ? `${M(V("m") + " = " + kk + V("n"))} nên cùng phương.` : `Không có k để ${M(V("m") + " = k" + V("n"))}.`, M("\\vec m \\text{ cùng phương } \\vec n \\Leftrightarrow \\vec m = k\\vec n") + " (các toạ độ tỉ lệ).", "tìm k từ một toạ độ rồi kiểm tra các toạ độ còn lại.",
              [ok ? `${M(kk + " \\cdot " + pt(n) + " = " + pt(v))} – đúng với cả ba toạ độ.` : `Nhân ${M(kk)} với ${M(V("n"))} được ${M(pt(mul(kk, n)))}, khác ${M(pt(v))}; các toạ độ không cùng tỉ lệ.`])], KL_TF(ok)) }; }
    ],
    [ // 2. Phương trình mặt phẳng
      r => { const n = nz(r, -5, 5), A = rp(r, -5, 5), d = -dot(n, A);
        return { t: "num", q: `Mặt phẳng đi qua ${M("A" + pt(A))} và có vectơ pháp tuyến ${M(V("n") + " = " + pt(n))} có phương trình ${M(PL([[n[0], "x"], [n[1], "y"], [n[2], "z"]]) + " + d = 0")}. Tìm ${M("d")}.`, a: d, ct: [K.ptmp, K.thuoc],
          lg: LG("Viết phương trình mặt phẳng qua một điểm, biết VTPT rồi khai triển; hoặc thay toạ độ A vào phương trình để tìm d.",
            [S(`${M(PL([[n[0], "(x - " + par(A[0]) + ")"], [n[1], "(y - " + par(A[1]) + ")"], [n[2], "(z - " + par(A[2]) + ")"]]) + " = 0")}.`.replace(/- \(-(\d+)\)/g, "+ $1"), M("A(x - x_0) + B(y - y_0) + C(z - z_0) = 0") + ".", "thay toạ độ A và VTPT vào công thức.", [`Điểm ${M("A" + pt(A))}, VTPT ${M(pt(n))}.`]),
            S(`Hệ số tự do ${M("d = -(" + prodE(n, A) + ") = " + d)}.`, `khai triển: ${M("d = -(Ax_0 + By_0 + Cz_0)")}.`, "nhân phá ngoặc, gom các số hạng không chứa x, y, z.", [M("Ax_0 + By_0 + Cz_0 = " + prodE(n, A) + " = " + dot(n, A)), M("d = -(" + dot(n, A) + ") = " + d)], `Kiểm tra lại: thay A vào ${M(PL([[n[0], "x"], [n[1], "y"], [n[2], "z"], [d, ""]]))} được 0.`)], `${M("d = " + d)}.`) }; },
      r => { const a = RN(r, -9, 9), b = RN(r, -9, 9), c = RN(r, -9, 9); const fr = (v, x) => "\\dfrac{" + x + "}{" + v + "}"; const eq = (p, q, s, rhs) => fr(p, "x") + " + " + fr(q, "y") + " + " + fr(s, "z") + " = " + rhs;
        const good = M(eq(a, b, c, 1)); const ds = uq(good, [M(eq(a, b, c, 0)), M(PL([[a, "x"], [b, "y"], [c, "z"]]) + " = 1"), M(eq(-a, -b, -c, 1)), M(eq(a, b, c, -1))]).slice(0, 3);
        return { t: "mc", q: `Mặt phẳng đi qua ba điểm ${M("A(" + a + "; 0; 0)")}, ${M("B(0; " + b + "; 0)")}, ${M("C(0; 0; " + c + ")")} có phương trình là`, a: good, d: ds, ct: [K.doan],
          lg: LG("Ba điểm nằm trên ba trục toạ độ (khác gốc O): dùng ngay phương trình theo đoạn chắn.",
            [S(`${M("\\dfrac xa + \\dfrac yb + \\dfrac zc = 1")} với ${M("a = " + a + ", b = " + b + ", c = " + c)}.`, M("\\dfrac xa + \\dfrac yb + \\dfrac zc = 1") + ", mặt phẳng qua " + M("A(a; 0; 0), B(0; b; 0), C(0; 0; c)") + ", abc ≠ 0.", "a, b, c là các toạ độ khác 0 của A, B, C (giữ nguyên dấu).",
              [`${M("A")} trên ${M("Ox")}: ${M("a = " + a)}; ${M("B")} trên ${M("Oy")}: ${M("b = " + b)}; ${M("C")} trên ${M("Oz")}: ${M("c = " + c)}.`, `Phương trình: ${good}.`], "Kiểm tra lại: thay A vào được 1 + 0 + 0 = 1 (đúng). Lỗi hay gặp: viết vế phải bằng 0.")], `Chọn ${good}.`) }; },
      r => { const A = rp(r, -9, 9), k0 = R(r, 0, 2), nm = ["(Oxy)", "(Oyz)", "(Oxz)"][k0], idx = [2, 0, 1][k0], cn = "xyz"[idx]; const good = M(cn + " = " + A[idx]);
        const ds = uq(good, [0, 1, 2].filter(i => i !== idx).map(i => M("xyz"[i] + " = " + A[i])).concat([M(cn + " = " + -A[idx]), M(cn + " = 0")])).slice(0, 3);
        return { t: "mc", q: `Mặt phẳng đi qua điểm ${M("M" + pt(A))} và song song với mặt phẳng ${M(nm)} có phương trình là`, a: good, d: ds, ct: [K.mptd, K.ssmp],
          lg: LG(`Mặt phẳng song song với ${M(nm + ": " + cn + " = 0")} có dạng ${M(cn + " = m")} (m ≠ 0); thay toạ độ M để tìm m.`,
            [S(`Mặt phẳng cần tìm có dạng ${M(cn + " + D = 0")}.`, `${M("(Oxy): z = 0")}, ${M("(Oyz): x = 0")}, ${M("(Oxz): y = 0")}; hai mặt phẳng song song có cùng VTPT.`, `${M(nm)} có VTPT là vectơ đơn vị của trục ${M("O" + cn)}, nên mặt phẳng song song với nó cũng nhận vectơ đó làm VTPT.`, [`VTPT: ${M(["\\vec k = (0; 0; 1)", "\\vec i = (1; 0; 0)", "\\vec j = (0; 1; 0)"][k0])}.`, `Phương trình dạng ${M(cn + " + D = 0")}.`]),
            S(`Qua ${M("M")}: ${M(cn + " = " + A[idx])}.`, M("M(x_0; y_0; z_0) \\in (P) \\Leftrightarrow") + " toạ độ M thoả mãn phương trình.", `thay ${M(cn + " = " + A[idx])} để tìm D.`, [M(A[idx] + " + D = 0 \\Rightarrow D = " + -A[idx]), `Phương trình: ${good}.`])], `Chọn ${good}.`) }; },
      r => { const n = nz(r, -5, 5); let A, e, d; do { A = rp(r, -5, 5); e = RN(r, -9, 9); d = -dot(n, A); } while (d === e);
        return { t: "num", q: `Mặt phẳng ${M("(P)")} đi qua ${M("M" + pt(A))} và song song với ${M("(Q): " + plane(n, e))} có phương trình ${M(PL([[n[0], "x"], [n[1], "y"], [n[2], "z"]]) + " + d = 0")}. Tìm ${M("d")}.`, a: d, ct: [K.ssmp, K.thuoc],
          lg: LG("Hai mặt phẳng song song có chung VTPT: (P) giữ nguyên các hệ số của x, y, z như (Q), chỉ khác hệ số tự do; thay toạ độ M để tìm d.",
            [S(`${M("(P) \\parallel (Q)")} nên ${M("(P): " + PL([[n[0], "x"], [n[1], "y"], [n[2], "z"]]) + " + d = 0")} với ${M("d \\ne " + e)}.`, M("(P) \\parallel (Q): Ax + By + Cz + D = 0 \\Rightarrow (P): Ax + By + Cz + D' = 0,\\ D' \\ne D") + ".", "giữ nguyên VTPT của (Q).", [`VTPT chung: ${M(pt(n))}.`]),
            S(`Thay ${M("M")}: ${M(dot(n, A) + " + d = 0 \\Rightarrow d = " + d)}.`, M("M(x_0; y_0; z_0) \\in (P) \\Leftrightarrow Ax_0 + By_0 + Cz_0 + D' = 0") + ".", "thay toạ độ M vào phương trình (P).", [M(prodE(n, A) + " + d = 0"), M(dot(n, A) + " + d = 0"), M("d = " + d + " \\ (\\ne " + e + ")") + " – thoả mãn."])], `${M("d = " + d)}.`) }; }
    ],
    [ // 3. Khoảng cách
      r => { const [n, N] = qd(r), A = rp(r, -5, 5); const t = RN(r, -4, 4), d = t * N - dot(n, A), tu = dot(n, A) + d;
        return { t: "num", q: `Tính khoảng cách từ điểm ${M("A" + pt(A))} đến mặt phẳng ${M("(P): " + plane(n, d))}.`, a: Math.abs(t), ct: [K.kcd],
          lg: LG("Dùng công thức khoảng cách từ điểm đến mặt phẳng: tử là trị tuyệt đối của vế trái khi thay điểm, mẫu là độ dài VTPT.",
            [S(`Tử số: ${M("|" + prodE(n, A) + " + " + par(d) + "| = " + Math.abs(tu))}.`, M("d(M_0, (P)) = \\dfrac{|Ax_0 + By_0 + Cz_0 + D|}{\\sqrt{A^2 + B^2 + C^2}}") + ".", "thay toạ độ A vào vế trái của (P), lấy trị tuyệt đối.", [M(prodE(n, A) + " + " + par(d) + " = " + tu), M("|" + tu + "| = " + Math.abs(tu))]),
            S(`Mẫu số: ${M("\\sqrt{" + sqE(n) + "} = " + N)}.`, M("\\sqrt{A^2 + B^2 + C^2}") + " (độ dài VTPT).", "bình phương ba hệ số của x, y, z, cộng, lấy căn.", [M(sqE(n) + " = " + N * N), M("\\sqrt{" + N * N + "} = " + N)]),
            S(`${M("d(A, (P)) = \\dfrac{" + Math.abs(tu) + "}{" + N + "} = " + Math.abs(t))}.`, M("d = \\dfrac{\\text{tử}}{\\text{mẫu}}") + ".", "chia tử cho mẫu.", [M("\\dfrac{" + Math.abs(tu) + "}{" + N + "} = " + Math.abs(t))], "Lỗi hay gặp: quên trị tuyệt đối ở tử (khoảng cách luôn không âm).")], `${M(Math.abs(t))}.`) }; },
      r => { const [n, N] = qd(r), d1 = RN(r, -20, 20), t = R(r, 1, 4); const d2 = d1 + t * N * P(r, [1, -1]);
        return { t: "num", q: `Tính khoảng cách giữa hai mặt phẳng song song ${M("(P): " + plane(n, d1))} và ${M("(Q): " + plane(n, d2))}.`, a: t, ct: [K.kc2, K.kcd],
          lg: LG("Hai mặt phẳng có cùng hệ số x, y, z (song song): khoảng cách bằng hiệu hai hệ số tự do (trị tuyệt đối) chia độ dài VTPT.",
            [S(`${M("|d_1 - d_2| = |" + d1 + " - " + par(d2) + "| = " + Math.abs(d1 - d2))}; ${M("\\sqrt{" + sqE(n) + "} = " + N)}.`, M("d((P), (Q)) = \\dfrac{|D - D'|}{\\sqrt{A^2 + B^2 + C^2}}") + ` (công thức này có được khi lấy một điểm của (P) rồi tính khoảng cách đến (Q)).`, "kiểm tra hai phương trình có cùng A, B, C rồi lấy hai hệ số tự do.", [M("D = " + d1 + ",\\ D' = " + d2), M("|D - D'| = " + Math.abs(d1 - d2)), M("\\sqrt{A^2 + B^2 + C^2} = \\sqrt{" + N * N + "} = " + N)]),
            S(`${M("d = \\dfrac{" + Math.abs(d1 - d2) + "}{" + N + "} = " + t)}.`, M("d = \\dfrac{|D - D'|}{\\sqrt{A^2 + B^2 + C^2}}") + ".", "chia.", [M("\\dfrac{" + Math.abs(d1 - d2) + "}{" + N + "} = " + t)])], `${M(t)}.`) }; },
      r => { const A = rp(r, -12, 12), k0 = R(r, 0, 2), nm = ["(Oxy)", "(Oyz)", "(Oxz)"][k0], idx = [2, 0, 1][k0], cn = "xyz"[idx];
        return { t: "num", q: `Tính khoảng cách từ điểm ${M("M" + pt(A))} đến mặt phẳng ${M(nm)}.`, a: Math.abs(A[idx]), ct: [K.kctd, K.kcd],
          lg: LG(`${M(nm)} có phương trình ${M(cn + " = 0")}; khoảng cách từ M đến nó bằng trị tuyệt đối toạ độ ${M(cn)} của M.`,
            [S(`${M(nm + ": " + cn + " = 0")} có VTPT là vectơ đơn vị.`, `${M("(Oxy): z = 0")}, ${M("(Oyz): x = 0")}, ${M("(Oxz): y = 0")}.`, "xác định phương trình mặt phẳng toạ độ.", [`${M(nm)}: ${M(cn + " = 0")}, tức ${M("A, B, C")} có một hệ số bằng 1, hai hệ số bằng 0, ${M("D = 0")}.`]),
            S(`${M("d(M, " + nm + ") = \\dfrac{|" + A[idx] + "|}{\\sqrt{1}} = " + Math.abs(A[idx]))}.`, M("d(M_0, (P)) = \\dfrac{|Ax_0 + By_0 + Cz_0 + D|}{\\sqrt{A^2 + B^2 + C^2}}") + "; với mặt toạ độ ra ngay |toạ độ tương ứng|.", `thay toạ độ ${M(cn)} của M vào.`, [M("\\dfrac{|" + A[idx] + "|}{1} = " + Math.abs(A[idx]))], "Lỗi hay gặp: lấy nhầm toạ độ khác, hoặc để kết quả âm.")], `${M(Math.abs(A[idx]))}.`) }; },
      r => { const [n, N] = qd(r, 11), A = rp(r, -4, 4), t = R(r, 1, 3); const c0 = dot(n, A), m1 = -c0 + t * N, m2 = -c0 - t * N;
        return { t: "num", q: `Cho ${M("A" + pt(A))} và mặt phẳng ${M("(P): " + PL([[n[0], "x"], [n[1], "y"], [n[2], "z"]]) + " + m = 0")}. Tính tổng các giá trị của ${M("m")} để khoảng cách từ ${M("A")} đến ${M("(P)")} bằng ${M(t)}.`, a: m1 + m2, ct: [K.kcd],
          lg: LG("Viết công thức khoảng cách có chứa m, được phương trình chứa trị tuyệt đối, giải ra hai giá trị m.",
            [S(`${M("d(A, (P)) = \\dfrac{|" + c0 + " + m|}{" + N + "}")}.`, M("d(M_0, (P)) = \\dfrac{|Ax_0 + By_0 + Cz_0 + D|}{\\sqrt{A^2 + B^2 + C^2}}") + ".", "thay A vào vế trái (D = m), mẫu là độ dài VTPT.", [M(prodE(n, A) + " + m = " + c0 + " + m"), M("\\sqrt{" + sqE(n) + "} = " + N)]),
            S(`${M("|" + c0 + " + m| = " + t * N)}.`, `cho khoảng cách bằng ${t}: ${M("\\dfrac{|" + c0 + " + m|}{" + N + "} = " + t)}.`, "nhân chéo.", [M("|" + c0 + " + m| = " + t + " \\cdot " + N + " = " + t * N)]),
            S(`${M("m = " + m1)} hoặc ${M("m = " + m2)}; tổng ${M("= " + (m1 + m2))}.`, M("|X| = a\\ (a > 0) \\Leftrightarrow X = a \\text{ hoặc } X = -a") + ".", "giải hai trường hợp.", [M(c0 + " + m = " + t * N + " \\Rightarrow m = " + m1), M(c0 + " + m = " + -t * N + " \\Rightarrow m = " + m2), M(m1 + " + " + par(m2) + " = " + (m1 + m2))])], `${M(m1 + m2)}.`) }; }
    ],
    [ // 4. Vị trí hai mặt phẳng
      r => { const n = nz(r, -4, 4), d = RN(r, -9, 9), e = RN(r, -9, 9); let m; if (r() < 0.5) { m = cross(n, nz(r, -2, 2)); if (zero(m) || m.some(x => Math.abs(x) > 9)) m = nz(r, -4, 4); } else m = nz(r, -4, 4); const dd = dot(n, m), ok = dd === 0;
        return { t: "tf", q: `Hai mặt phẳng ${M("(P): " + plane(n, d))} và ${M("(Q): " + plane(m, e))} vuông góc với nhau.`, a: ok, ct: [K.vgmp, K.vtpt],
          lg: LG("Hai mặt phẳng vuông góc khi và chỉ khi hai VTPT vuông góc (tích vô hướng bằng 0).",
            [S(`${M(V("n_P") + " = " + pt(n))}, ${M(V("n_Q") + " = " + pt(m))}.`, M("Ax + By + Cz + D = 0 \\Rightarrow \\vec n = (A; B; C)") + ".", "đọc hệ số x, y, z của mỗi mặt phẳng.", [M(V("n_P") + " = " + pt(n)), M(V("n_Q") + " = " + pt(m))]),
            S(`${M(V("n_P") + " \\cdot " + V("n_Q") + " = " + prodE(n, m) + " = " + dd)}.`, M("(P) \\perp (Q) \\Leftrightarrow \\vec n_P \\cdot \\vec n_Q = 0") + ", với " + M("\\vec a \\cdot \\vec b = a_1b_1 + a_2b_2 + a_3b_3") + ".", "tính tích vô hướng rồi so với 0.", [M(prodE(n, m) + " = " + dd), ok ? "Bằng 0 nên (P) ⊥ (Q)." : "Khác 0 nên (P) không vuông góc (Q)."])], KL_TF(ok)) }; },
      r => { const n = nz(r, -4, 4), d = RN(r, -9, 9), kind = R(r, 0, 2); let m = n, e, good;
        if (kind === 0) { const kk = P(r, [2, 3, -2]); m = mul(kk, n); e = kk * d; good = "Trùng nhau"; }
        else if (kind === 1) { const kk = P(r, [2, 3, -2]); m = mul(kk, n); e = kk * d + RN(r, -5, 5); good = "Song song"; }
        else { do { m = nz(r, -4, 4); } while (para(n, m)); e = RN(r, -9, 9); good = "Cắt nhau"; }
        const kk = kind < 2 ? m.find((x, i) => n[i] !== 0) / n.find(x => x !== 0) : 0;
        return { t: "mc", q: `Vị trí tương đối của hai mặt phẳng ${M("(P): " + plane(n, d))} và ${M("(Q): " + plane(m, e))} là`, a: good, d: ["Song song", "Trùng nhau", "Cắt nhau"].filter(x => x !== good), ct: [K.vt2mp],
          lg: LG("So sánh hai VTPT: không cùng phương thì cắt nhau; cùng phương thì xét thêm hệ số tự do để phân biệt song song hay trùng nhau.",
            [S(`${M(V("n_P") + " = " + pt(n))}, ${M(V("n_Q") + " = " + pt(m))}: ${kind < 2 ? "cùng phương (" + M(V("n_Q") + " = " + kk + V("n_P")) + ")" : "không cùng phương"}.`, "hai VTPT cùng phương khi các toạ độ tỉ lệ (" + M("\\vec n_Q = k\\vec n_P") + ").", "đọc VTPT rồi thử tìm k.", [kind < 2 ? `Các hệ số của (Q) đều gấp ${M(kk)} lần hệ số của (P).` : "Không tìm được một số k chung cho cả ba toạ độ."]),
            kind < 2 ? S(`Hệ số tự do: ${M(e + (kind === 0 ? " = " : " \\ne ") + kk + " \\cdot " + par(d))}.`, "cùng phương: nếu cả D cũng tỉ lệ cùng k thì trùng nhau, nếu D không tỉ lệ thì song song.", "so hệ số tự do của (Q) với k lần hệ số tự do của (P).", [M(kk + " \\cdot " + par(d) + " = " + kk * d), kind === 0 ? `Bằng ${M(e)} nên hai mặt phẳng trùng nhau.` : `Khác ${M(e)} nên hai mặt phẳng song song.`])
              : S("VTPT không cùng phương nên hai mặt phẳng cắt nhau.", "VTPT không cùng phương ⇒ hai mặt phẳng cắt nhau theo một đường thẳng.", "kết luận ngay, không cần xét hệ số tự do.", ["(P) và (Q) cắt nhau."])], `Chọn ${good}.`) }; },
      r => { let n, b2, c2, Sm; do { n = [P(r, [1, -1, 2, -2]), RN(r, -4, 4), RN(r, -4, 4)]; b2 = RN(r, -4, 4); c2 = RN(r, -4, 4); Sm = n[1] * b2 + n[2] * c2; } while (Sm % n[0] !== 0); const m = -Sm / n[0], d = RN(r, -9, 9), e = RN(r, -9, 9);
        return { t: "num", q: `Tìm ${M("m")} để mặt phẳng ${M("(P): " + plane(n, d))} vuông góc với mặt phẳng ${M("(Q): mx" + tail(PL([[b2, "y"], [c2, "z"], [e, ""]])) + " = 0")}.`, a: m, ct: [K.vgmp, K.tvh],
          lg: LG("Hai mặt phẳng vuông góc khi tích vô hướng hai VTPT bằng 0 – được phương trình bậc nhất ẩn m.",
            [S(`${M(V("n_P") + " = " + pt(n))}, ${M(V("n_Q") + " = (m; " + b2 + "; " + c2 + ")")}.`, M("Ax + By + Cz + D = 0 \\Rightarrow \\vec n = (A; B; C)") + ".", "đọc hệ số của x, y, z.", [M(V("n_Q") + " = (m; " + b2 + "; " + c2 + ")")]),
            S(`${M(par(n[0]) + "m + " + par(n[1]) + " \\cdot " + par(b2) + " + " + par(n[2]) + " \\cdot " + par(c2) + " = 0")}.`, M("(P) \\perp (Q) \\Leftrightarrow \\vec n_P \\cdot \\vec n_Q = 0") + ".", "nhân các toạ độ cùng tên, cho tổng bằng 0.", [M(par(n[0]) + "m + " + par(Sm) + " = 0")]),
            S(`${M("m = " + m)}.`, "giải phương trình bậc nhất: chuyển vế, chia hệ số.", "chuyển số sang vế phải rồi chia cho hệ số của m.", [M(par(n[0]) + "m = " + -Sm), M("m = " + m)])], `${M("m = " + m)}.`) }; },
      r => { const n = [RN(r, -4, 4), RN(r, -4, 4), RN(r, -4, 4)], d = RN(r, -9, 9), kk = P(r, [2, 3, -2, -1]); const e = kk * d + RN(r, -4, 4), m = kk * n[1];
        const Q = PL([[kk * n[0], "x"]]) + " + my" + tail(PL([[kk * n[2], "z"], [e, ""]])) + " = 0";
        return { t: "num", q: `Tìm ${M("m")} để hai mặt phẳng ${M("(P): " + plane(n, d))} và ${M("(Q): " + Q)} song song với nhau.`, a: m, ct: [K.vt2mp, K.ssmp],
          lg: LG("Song song: các hệ số x, y, z tỉ lệ cùng một số k; hệ số tự do không theo tỉ lệ đó. Tìm k từ hệ số của x, suy ra m.",
            [S(`Tỉ số hệ số của x: ${M("k = \\dfrac{" + kk * n[0] + "}{" + n[0] + "} = " + kk)}.`, M("(P) \\parallel (Q) \\Leftrightarrow \\dfrac{A'}{A} = \\dfrac{B'}{B} = \\dfrac{C'}{C} \\ne \\dfrac{D'}{D}") + ".", "lấy hệ số đã biết (x hoặc z) để tìm k.", [M("\\dfrac{" + kk * n[0] + "}{" + n[0] + "} = \\dfrac{" + kk * n[2] + "}{" + n[2] + "} = " + kk)]),
            S(`${M("\\dfrac{m}{" + n[1] + "} = " + kk + " \\Rightarrow m = " + m)}.`, M("\\dfrac{B'}{B} = k") + ".", "nhân chéo.", [M("m = " + kk + " \\cdot " + par(n[1]) + " = " + m)]),
            S(`Kiểm tra: ${M("\\dfrac{" + e + "}{" + d + "} \\ne " + kk)} nên không trùng.`, "nếu cả hệ số tự do cũng tỉ lệ k thì hai mặt phẳng trùng nhau (loại).", "so sánh D'/D với k.", [M(kk + " \\cdot " + par(d) + " = " + kk * d + " \\ne " + e) + ", vậy hai mặt phẳng song song."])], `${M("m = " + m)}.`) }; }
    ],
    [ // 5. Đường thẳng – VTCP, phương trình
      r => { const A = rp(r, -6, 6), u = nz(r, -5, 5); const good = M(V("u") + " = " + pt(u));
        const cand = [A, add(A, u), [u[0], -u[1], u[2]], [u[1], u[0], u[2]], [u[0], u[1], -u[2]], [-u[0], u[1], u[2]], [u[0] + 1, u[1], u[2]]].filter(c => nPar(u, c));
        return { t: "mc", q: `Một vectơ chỉ phương của đường thẳng ${M("d: " + lineP(A, u))} là`, a: good, d: uq(good, cand.map(c => M(V("u") + " = " + pt(c)))).slice(0, 3), ct: [K.vtcp],
          lg: LG("Trong phương trình tham số, VTCP là bộ hệ số của t; phần số hạng tự do là toạ độ một điểm thuộc đường thẳng.",
            [S(`Hệ số của t là ${M(pt(u))}.`, M("x = x_0 + at,\\ y = y_0 + bt,\\ z = z_0 + ct \\Rightarrow \\vec u = (a; b; c)") + ".", "đọc hệ số của t ở từng dòng (dòng không có t thì hệ số bằng 0).", [`Dòng x: hệ số của t là ${M(u[0])}; dòng y: ${M(u[1])}; dòng z: ${M(u[2])}.`, `VTCP: ${M(pt(u))}; điểm đi qua: ${M(pt(A))}.`], "Lỗi hay gặp: lấy nhầm toạ độ điểm (số hạng tự do) làm VTCP.")], `Chọn ${good}.`) }; },
      r => { const A = rp(r, -6, 6), u = [R(r, 1, 5), RN(r, -5, 5), R(r, 1, 5) * P(r, [1, -1])], t = RN(r, -3, 3); const B = add(A, mul(t, u));
        const eq = "\\dfrac{" + fx(A[0], "x") + "}{" + u[0] + "} = \\dfrac{" + fx(A[1], "y") + "}{" + u[1] + "} = \\dfrac{" + fx(A[2], "z") + "}{" + u[2] + "}";
        return { t: "num", q: `Điểm ${M("M(" + B[0] + "; " + B[1] + "; m)")} thuộc đường thẳng ${M("d: " + eq)}. Tìm ${M("m")}.`, a: B[2], ct: [K.ptct],
          lg: LG("Điểm thuộc đường thẳng (chính tắc) khi ba tỉ số bằng nhau. Dùng hoành độ để tính giá trị chung t, rồi suy ra m.",
            [S(`${M("\\dfrac{" + B[0] + " - " + par(A[0]) + "}{" + u[0] + "} = " + t)}.`, M("\\dfrac{x - x_0}{a} = \\dfrac{y - y_0}{b} = \\dfrac{z - z_0}{c}") + "; điểm thuộc d khi thay vào ba tỉ số bằng nhau.", "thay hoành độ của M, tính tỉ số thứ nhất.", [M("\\dfrac{" + (B[0] - A[0]) + "}{" + u[0] + "} = " + t), `Kiểm tra tung độ: ${M("\\dfrac{" + B[1] + " - " + par(A[1]) + "}{" + u[1] + "} = " + t)} (khớp).`]),
            S(`${M("\\dfrac{m - " + par(A[2]) + "}{" + u[2] + "} = " + t + " \\Rightarrow m = " + B[2])}.`, "tỉ số thứ ba cũng phải bằng t.", "nhân chéo rồi chuyển vế.", [M("m - " + par(A[2]) + " = " + t + " \\cdot " + par(u[2]) + " = " + t * u[2]), M("m = " + B[2])])], `${M("m = " + B[2])}.`) }; },
      r => { const A = rp(r, -6, 6), u = nz(r, -5, 5); const good = M(lineP(A, u));
        const sameL = (Q, w) => para(w, u) && para(sub(Q, A), u);
        const cand = [[u, A], [mul(-1, A), u], [A, [u[0], -u[1], u[2]]], [A, [u[1], u[0], u[2]]], [A, [u[0], u[1], -u[2]]], [[A[0], A[1], -A[2]], u], [add(A, [1, 0, 0]), u]].filter(([Q, w]) => !zero(w) && !sameL(Q, w));
        return { t: "mc", q: `Phương trình tham số của đường thẳng đi qua ${M("A" + pt(A))} và có vectơ chỉ phương ${M(V("u") + " = " + pt(u))} là`, a: good, d: uq(good, cand.map(([Q, w]) => M(lineP(Q, w)))).slice(0, 3), ct: [K.ptts],
          lg: LG("Phương trình tham số: số hạng tự do là toạ độ điểm đi qua, hệ số của t là toạ độ VTCP.",
            [S(`${M("x = x_0 + at,\\ y = y_0 + bt,\\ z = z_0 + ct")} với ${M("(x_0; y_0; z_0) = " + pt(A))}, ${M("(a; b; c) = " + pt(u))}.`, M("\\begin{cases} x = x_0 + at \\\\ y = y_0 + bt \\\\ z = z_0 + ct \\end{cases}") + " (t ∈ ℝ).", "đặt toạ độ A làm số hạng tự do, toạ độ VTCP làm hệ số của t.", [`${M("x = " + lin(A[0], u[0], "t"))}`, `${M("y = " + lin(A[1], u[1], "t"))}`, `${M("z = " + lin(A[2], u[2], "t"))}`], "Lỗi hay gặp: đổi chỗ điểm và VTCP.")], `Chọn ${good}.`) }; },
      r => { const A = rp(r, -6, 6); let u; do { u = nz(r, -5, 5); } while (u.some(x => Math.abs(x) > 6)); const B = add(A, u); const good = M(V("u") + " = " + pt(u));
        const cand = [add(A, B), A, B, [u[0], -u[1], u[2]], [u[1], u[0], u[2]], [-u[0], u[1], u[2]]].filter(c => nPar(u, c));
        return { t: "mc", q: `Đường thẳng đi qua hai điểm ${M("A" + pt(A))} và ${M("B" + pt(B))} có một vectơ chỉ phương là`, a: good, d: uq(good, cand.map(c => M(V("u") + " = " + pt(c)))).slice(0, 3), ct: [K.qua2, K.ab],
          lg: LG("Đường thẳng đi qua A, B nhận vectơ AB làm vectơ chỉ phương.",
            [S(`${M(V("AB") + " = " + pt(u))}.`, `đường thẳng qua A, B có VTCP ${M(V("AB") + " = (x_B - x_A;\\ y_B - y_A;\\ z_B - z_A)")}.`, "lấy toạ độ B trừ toạ độ A.", [0, 1, 2].map(i => M(dif(B[i], A[i]) + " = " + u[i])), "Lỗi hay gặp: cộng toạ độ hai điểm, hoặc lấy toạ độ một điểm làm VTCP.")], `Chọn ${good}.`) }; }
    ],
    [ // 6. Mặt cầu
      r => { const I = rp(r, -6, 6), Rr = R(r, 1, 9), d = dot(I, I) - Rr * Rr;
        const eq = "x^2 + y^2 + z^2" + tail(PL([[-2 * I[0], "x"], [-2 * I[1], "y"], [-2 * I[2], "z"], [d, ""]])) + " = 0";
        return { t: "num", q: `Tính bán kính của mặt cầu ${M("(S): " + eq)}.`, a: Rr, ct: [K.mckt],
          lg: LG("Dạng khai triển: tâm lấy từ hệ số của x, y, z (chia −2), rồi R = √(a² + b² + c² − d).",
            [S(`Tâm ${M("I" + pt(I))}.`, M("x^2 + y^2 + z^2 - 2ax - 2by - 2cz + d = 0") + " có tâm " + M("I(a; b; c)") + ".", "hệ số của x là −2a nên a = (hệ số của x) : (−2); tương tự b, c.", [0, 1, 2].map(i => M("-2" + "abc"[i] + " = " + -2 * I[i] + " \\Rightarrow " + "abc"[i] + " = " + I[i]))),
            S(`${M("R = \\sqrt{a^2 + b^2 + c^2 - d} = \\sqrt{" + dot(I, I) + " - " + par(d) + "} = " + Rr)}.`, M("R = \\sqrt{a^2 + b^2 + c^2 - d}") + " (với d là hệ số tự do).", "thay a, b, c, d.", [M(sqE(I) + " = " + dot(I, I)), M(dot(I, I) + " - " + par(d) + " = " + Rr * Rr), M("R = \\sqrt{" + Rr * Rr + "} = " + Rr)], "Lỗi hay gặp: quên đổi dấu khi tìm tâm, hoặc quên trừ d.")], `${M("R = " + Rr)}.`) }; },
      r => { const I = nz(r, -6, 6), Rr = R(r, 2, 9); const good = M("I" + pt(I) + ",\\ R = " + Rr);
        return { t: "mc", q: `Mặt cầu ${M("(S): " + sqT(I[0], "x") + " + " + sqT(I[1], "y") + " + " + sqT(I[2], "z") + " = " + Rr * Rr)} có tâm và bán kính là`, a: good,
          d: uq(good, [M("I" + pt(mul(-1, I)) + ",\\ R = " + Rr), M("I" + pt(I) + ",\\ R = " + Rr * Rr), M("I" + pt(mul(-1, I)) + ",\\ R = " + Rr * Rr)]), ct: [K.mc],
          lg: LG("Dạng chính tắc: trong ngoặc là (x − a) nên tâm có toạ độ ĐỔI DẤU số trong ngoặc; vế phải là R².",
            [S(`Tâm ${M("I" + pt(I))}.`, M("(x - a)^2 + (y - b)^2 + (z - c)^2 = R^2") + " có tâm " + M("I(a; b; c)") + ".", "so ngoặc với (x − a): số đi sau dấu trừ là a (đổi dấu số đứng trong ngoặc).", [0, 1, 2].map(i => M(sqT(I[i], "xyz"[i]) + " \\Rightarrow " + "abc"[i] + " = " + I[i]))),
            S(`${M("R^2 = " + Rr * Rr + " \\Rightarrow R = " + Rr)}.`, "vế phải là " + M("R^2") + ".", "lấy căn bậc hai của vế phải.", [M("R = \\sqrt{" + Rr * Rr + "} = " + Rr)], "Lỗi hay gặp: giữ nguyên dấu trong ngoặc, hoặc lấy R bằng vế phải.")], `Chọn ${good}.`) }; },
      r => { const I = nz(r, -6, 6), Rr = R(r, 2, 6); const eq = (C, rr) => sqT(C[0], "x") + " + " + sqT(C[1], "y") + " + " + sqT(C[2], "z") + " = " + rr; const good = M(eq(I, Rr * Rr));
        return { t: "mc", q: `Phương trình mặt cầu tâm ${M("I" + pt(I))}, bán kính ${M("R = " + Rr)} là`, a: good, d: uq(good, [M(eq(I, Rr)), M(eq(mul(-1, I), Rr * Rr)), M(eq(mul(-1, I), Rr))]), ct: [K.mc],
          lg: LG("Viết đúng dạng chính tắc: trong ngoặc trừ toạ độ tâm, vế phải là bình phương bán kính.",
            [S(`${M("(x - a)^2 + (y - b)^2 + (z - c)^2 = R^2")} với ${M("I" + pt(I) + ", R^2 = " + Rr * Rr)}.`, M("(x - a)^2 + (y - b)^2 + (z - c)^2 = R^2") + ".", "thay a, b, c (chú ý trừ số âm thành cộng) và R² .", [M("x - " + par(I[0]) + " = " + fx(I[0], "x")), M("y - " + par(I[1]) + " = " + fx(I[1], "y")), M("z - " + par(I[2]) + " = " + fx(I[2], "z")), M("R^2 = " + Rr + "^2 = " + Rr * Rr)])], `Chọn ${good}.`) }; },
      r => { const I = rp(r, -6, 6), [v, n] = qd(r, 11), kk = R(r, 1, 2), A = add(I, mul(kk, v)), R2 = (n * kk) ** 2;
        return { t: "num", q: `Mặt cầu ${M("(S)")} có tâm ${M("I" + pt(I))} và đi qua điểm ${M("A" + pt(A))} có phương trình ${M(sqT(I[0], "x") + " + " + sqT(I[1], "y") + " + " + sqT(I[2], "z") + " = k")}. Tìm ${M("k")}.`, a: R2, ct: [K.mcqua, K.mc],
          lg: LG("Mặt cầu tâm I đi qua A có bán kính R = IA; trong phương trình chính tắc, vế phải k = R² = IA².",
            [S(`${M(V("IA") + " = " + pt(mul(kk, v)))}.`, M(V("IA") + " = (x_A - x_I;\\ y_A - y_I;\\ z_A - z_I)") + ".", "cuối trừ đầu.", [0, 1, 2].map(i => M(dif(A[i], I[i]) + " = " + kk * v[i]))),
            S(`${M("k = R^2 = IA^2 = " + sqE(mul(kk, v)) + " = " + R2)}.`, M("R = IA \\Rightarrow R^2 = (x_A - x_I)^2 + (y_A - y_I)^2 + (z_A - z_I)^2") + ".", "không cần lấy căn: k chính là R².", [M(sqE(mul(kk, v)) + " = " + R2)])], `${M("k = " + R2)}.`) }; }
    ],
    [ // 7. Mặt cầu – mặt phẳng
      r => { const [n, N] = qd(r), I = rp(r, -5, 5), t = R(r, 1, 4); const d = t * N * P(r, [1, -1]) - dot(n, I), tu = dot(n, I) + d;
        return { t: "num", q: `Mặt cầu tâm ${M("I" + pt(I))} tiếp xúc với mặt phẳng ${M("(P): " + plane(n, d))}. Tính ${M("R^2")}.`, a: t * t, ct: [K.tx, K.kcd],
          lg: LG("Mặt cầu tiếp xúc mặt phẳng khi bán kính bằng khoảng cách từ tâm đến mặt phẳng.",
            [S(`${M("R = d(I, (P))")}.`, "mặt cầu tâm I tiếp xúc (P) " + M("\\Leftrightarrow R = d(I, (P))") + ".", "đổi bài toán tìm R thành tính khoảng cách.", ["Tính khoảng cách từ I đến (P)."]),
            S(`${M("d(I, (P)) = \\dfrac{|" + tu + "|}{" + N + "} = " + t)}.`, M("d(M_0, (P)) = \\dfrac{|Ax_0 + By_0 + Cz_0 + D|}{\\sqrt{A^2 + B^2 + C^2}}") + ".", "thay toạ độ I vào vế trái (P), chia cho độ dài VTPT.", [M(prodE(n, I) + " + " + par(d) + " = " + tu), M("\\sqrt{" + sqE(n) + "} = " + N), M("\\dfrac{" + Math.abs(tu) + "}{" + N + "} = " + t)]),
            S(`${M("R^2 = " + t * t)}.`, M("R^2 = R \\cdot R") + ".", "bình phương R.", [M(t + "^2 = " + t * t)])], `${M("R^2 = " + t * t)}.`) }; },
      r => { const A = rp(r, -5, 5), [v, n] = qd(r), B = add(A, mul(2, v)), Ic = add(A, v);
        return { t: "num", q: `Tính bán kính mặt cầu đường kính ${M("AB")} với ${M("A" + pt(A))}, ${M("B" + pt(B))}.`, a: n, ct: [K.dk, K.kc],
          lg: LG("Bán kính bằng nửa đường kính: R = AB/2.",
            [S(`${M("AB = \\sqrt{" + sqE(mul(2, v)) + "} = " + 2 * n)}.`, M("AB = \\sqrt{(x_B - x_A)^2 + (y_B - y_A)^2 + (z_B - z_A)^2}") + ".", "tính vectơ AB rồi độ dài.", [M(V("AB") + " = " + pt(mul(2, v))), M(sqE(mul(2, v)) + " = " + 4 * n * n), M("AB = \\sqrt{" + 4 * n * n + "} = " + 2 * n)]),
            S(`${M("R = \\dfrac{AB}{2} = " + n)}.`, "mặt cầu đường kính AB có tâm là trung điểm " + M("I" + pt(Ic)) + ", bán kính " + M("R = \\dfrac{AB}{2}") + ".", "chia đôi đường kính.", [M("\\dfrac{" + 2 * n + "}{2} = " + n)], "Kiểm tra lại: " + M("IA = " + n) + ".")], `${M("R = " + n)}.`) }; },
      r => { const [n, N] = qd(r, 11), I = rp(r, -5, 5), t = R(r, 1, 4), rr = P(r, [3, 4, 5, 6, 8, 12].filter(x => x !== t)); const d = t * N * P(r, [1, -1]) - dot(n, I), R2 = t * t + rr * rr, tu = dot(n, I) + d;
        return { t: "num", q: `Mặt phẳng ${M("(P): " + plane(n, d))} cắt mặt cầu ${M("(S): " + sqT(I[0], "x") + " + " + sqT(I[1], "y") + " + " + sqT(I[2], "z") + " = " + R2)} theo một đường tròn. Tính bán kính đường tròn đó.`, a: rr, ct: [K.cat, K.kcd, K.mc],
          lg: LG("Bán kính đường tròn giao tuyến r = √(R² − d²), với d là khoảng cách từ tâm mặt cầu đến mặt phẳng (định lí Pythagore).",
            [S(`Tâm ${M("I" + pt(I))}, ${M("R^2 = " + R2)}.`, M("(x - a)^2 + (y - b)^2 + (z - c)^2 = R^2") + " có tâm " + M("I(a; b; c)") + ".", "đổi dấu số trong ngoặc, vế phải là R².", [M("I" + pt(I) + ",\\ R^2 = " + R2)]),
            S(`${M("d = d(I, (P)) = \\dfrac{|" + tu + "|}{" + N + "} = " + t)}.`, M("d(M_0, (P)) = \\dfrac{|Ax_0 + By_0 + Cz_0 + D|}{\\sqrt{A^2 + B^2 + C^2}}") + ".", "thay toạ độ I vào (P).", [M(prodE(n, I) + " + " + par(d) + " = " + tu), M("\\sqrt{" + sqE(n) + "} = " + N), M("d = " + t)]),
            S(`${M("r = \\sqrt{R^2 - d^2} = \\sqrt{" + R2 + " - " + t * t + "} = " + rr)}.`, M("r = \\sqrt{R^2 - d^2}") + " (tam giác vuông tạo bởi tâm I, hình chiếu H của I và một điểm trên đường tròn).", "thay R² và d.", [M(R2 + " - " + t * t + " = " + rr * rr), M("r = \\sqrt{" + rr * rr + "} = " + rr)])], `${M("r = " + rr)}.`) }; },
      r => { const I = rp(r, -5, 5), Rr = R(r, 1, 6), m = dot(I, I) - Rr * Rr;
        const eq = "x^2 + y^2 + z^2" + tail(PL([[-2 * I[0], "x"], [-2 * I[1], "y"], [-2 * I[2], "z"]])) + " + m = 0";
        return { t: "num", q: `Tìm ${M("m")} để ${M(eq)} là phương trình mặt cầu có bán kính bằng ${M(Rr)}.`, a: m, ct: [K.mckt],
          lg: LG("Xác định tâm từ các hệ số của x, y, z, rồi dùng R² = a² + b² + c² − d với d = m.",
            [S(`Tâm ${M("I" + pt(I))}.`, M("x^2 + y^2 + z^2 - 2ax - 2by - 2cz + d = 0") + " có tâm " + M("I(a; b; c)") + ".", "chia hệ số của x, y, z cho −2.", [0, 1, 2].map(i => M("abc"[i] + " = \\dfrac{" + -2 * I[i] + "}{-2} = " + I[i]))),
            S(`${M("R^2 = " + dot(I, I) + " - m = " + Rr * Rr + " \\Rightarrow m = " + m)}.`, M("R = \\sqrt{a^2 + b^2 + c^2 - d} \\Rightarrow R^2 = a^2 + b^2 + c^2 - d") + ".", "thay a, b, c và d = m, cho bằng R².", [M(sqE(I) + " - m = " + Rr + "^2"), M(dot(I, I) + " - m = " + Rr * Rr), M("m = " + dot(I, I) + " - " + Rr * Rr + " = " + m)], "Kiểm tra lại: " + M("a^2 + b^2 + c^2 - d = " + Rr * Rr + " > 0") + " nên đúng là mặt cầu.")], `${M("m = " + m)}.`) }; }
    ],
    [ // 8. Góc
      r => { const base = P(r, [[[1, 0, 0], [1, 1, 0], 45], [[1, 1, 0], [1, 0, 1], 60], [[1, 0, 0], [0, 1, 0], 90], [[1, 1, 0], [0, 1, 1], 60], [[1, 1, 0], [-1, 0, 1], 60]]);
        const pm = SH(r, [0, 1, 2]), sc = P(r, [1, 2]); const n = pm.map(i => base[0][i] * sc), m = pm.map(i => base[1][i]); const good = M(base[2] + "^\\circ"); const cs = { 45: "\\dfrac{\\sqrt2}{2}", 60: "\\dfrac12", 90: "0" }[base[2]];
        const d1 = RN(r, -5, 5), d2 = RN(r, -5, 5);
        return { t: "mc", q: `Góc giữa hai mặt phẳng ${M("(P): " + plane(n, d1))} và ${M("(Q): " + plane(m, d2))} bằng`, a: good, d: uq(good, ["30^\\circ", "45^\\circ", "60^\\circ", "90^\\circ"].map(M)), ct: [K.gocmp],
          lg: LG("Góc giữa hai mặt phẳng tính qua hai VTPT, có trị tuyệt đối ở tử (góc luôn từ 0° đến 90°).",
            [S(`${M(V("n_P") + " = " + pt(n))}, ${M(V("n_Q") + " = " + pt(m))}.`, M("Ax + By + Cz + D = 0 \\Rightarrow \\vec n = (A; B; C)") + ".", "đọc hệ số x, y, z.", [M(V("n_P") + " = " + pt(n)), M(V("n_Q") + " = " + pt(m))]),
            S(`${M("\\cos((P), (Q)) = \\dfrac{|" + dot(n, m) + "|}{\\sqrt{" + dot(n, n) + "} \\cdot \\sqrt{" + dot(m, m) + "}} = " + cs)}.`, M("\\cos((P), (Q)) = \\dfrac{|\\vec n_P \\cdot \\vec n_Q|}{|\\vec n_P| \\cdot |\\vec n_Q|}") + ".", "tính tích vô hướng (lấy trị tuyệt đối) và hai độ dài.", [M(V("n_P") + " \\cdot " + V("n_Q") + " = " + prodE(n, m) + " = " + dot(n, m)), M("|" + V("n_P") + "| = \\sqrt{" + dot(n, n) + "},\\ |" + V("n_Q") + "| = \\sqrt{" + dot(m, m) + "}"), M("\\cos = " + cs)]),
            S(`Góc bằng ${good}.`, M("\\cos 45^\\circ = \\dfrac{\\sqrt2}{2},\\ \\cos 60^\\circ = \\dfrac12,\\ \\cos 90^\\circ = 0") + ".", "tra giá trị đặc biệt.", [`Góc giữa (P) và (Q) bằng ${good}.`], "Lỗi hay gặp: quên trị tuyệt đối nên ra góc tù (góc giữa hai mặt phẳng không vượt quá 90°).")], `Chọn ${good}.`) }; },
      r => { const u = nz(r, -4, 4), d = RN(r, -9, 9), kk = P(r, [1, 2, -1, -2]); let n = mul(kk, u); if (r() < 0.5) n = add(n, P(r, [[1, 0, 0], [0, 1, 0], [0, 0, 1]])); if (zero(n)) n = [1, 1, 1]; const ok = para(u, n);
        return { t: "tf", q: `Đường thẳng có vectơ chỉ phương ${M(V("u") + " = " + pt(u))} vuông góc với mặt phẳng ${M("(P): " + plane(n, d))}.`, a: ok, ct: [K.dtvmp, K.cp],
          lg: LG("Đường thẳng vuông góc với mặt phẳng khi VTCP của đường thẳng cùng phương với VTPT của mặt phẳng (không phải vuông góc!).",
            [S(`${M(V("n") + " = " + pt(n))}.`, M("Ax + By + Cz + D = 0 \\Rightarrow \\vec n = (A; B; C)") + ".", "đọc hệ số x, y, z.", [M(V("n") + " = " + pt(n))]),
            S(ok ? `${M(V("n") + " = " + (kk === 1 ? "" : kk === -1 ? "-" : kk) + V("u"))}: cùng phương.` : "Toạ độ không tỉ lệ: không cùng phương.", M("\\Delta \\perp (P) \\Leftrightarrow \\vec u = k\\vec n") + " (cùng phương).", "kiểm tra tỉ lệ các toạ độ.", [ok ? `Các toạ độ của ${M(V("n"))} đều bằng ${M(kk)} lần toạ độ tương ứng của ${M(V("u"))}.` : `${M(kk + V("u") + " = " + pt(mul(kk, u)))} khác ${M(V("n"))} nên không có k chung.`], "Lỗi hay gặp: dùng điều kiện tích vô hướng bằng 0 (đó là điều kiện đường thẳng song song hoặc nằm trong mặt phẳng).")], KL_TF(ok)) }; },
      r => { const base = P(r, [[[1, 0, 0], [1, 1, 0], 45], [[1, 1, 0], [1, 0, 1], 60], [[1, 1, 0], [-1, 0, 1], 60], [[1, 0, 0], [0, 1, 1], 90], [[1, 0, 0], [-1, 1, 0], 45]]);
        const pm = SH(r, [0, 1, 2]), sc = P(r, [1, 2, -1]); const u = pm.map(i => base[0][i] * sc), v = pm.map(i => base[1][i]); const A = rp(r, -5, 5), B = rp(r, -5, 5); const good = M(base[2] + "^\\circ"); const cs = { 45: "\\dfrac{\\sqrt2}{2}", 60: "\\dfrac12", 90: "0" }[base[2]];
        return { t: "mc", q: `Góc giữa hai đường thẳng ${M("d_1: " + lineP(A, u, "t"))} và ${M("d_2: " + lineP(B, v, "s"))} bằng`, a: good, d: uq(good, ["30^\\circ", "45^\\circ", "60^\\circ", "90^\\circ", "120^\\circ", "135^\\circ"].map(M)).sort(() => r() - .5).slice(0, 3), ct: [K.gocdt, K.vtcp],
          lg: LG("Góc giữa hai đường thẳng tính qua hai VTCP, có trị tuyệt đối ở tử (góc từ 0° đến 90°, không có góc tù).",
            [S(`${M(V("u_1") + " = " + pt(u))}, ${M(V("u_2") + " = " + pt(v))}.`, "VTCP là bộ hệ số của tham số (" + M("t") + " hoặc " + M("s") + ").", "đọc hệ số của tham số ở từng dòng.", [M(V("u_1") + " = " + pt(u)), M(V("u_2") + " = " + pt(v))]),
            S(`${M("\\cos(d_1, d_2) = \\dfrac{|" + dot(u, v) + "|}{\\sqrt{" + dot(u, u) + "} \\cdot \\sqrt{" + dot(v, v) + "}} = " + cs)}.`, M("\\cos(\\Delta, \\Delta') = \\dfrac{|\\vec u \\cdot \\vec u'|}{|\\vec u| \\cdot |\\vec u'|}") + ".", "tính tích vô hướng, lấy trị tuyệt đối, chia cho tích hai độ dài.", [M(prodE(u, v) + " = " + dot(u, v)), M("|" + dot(u, v) + "| = " + Math.abs(dot(u, v))), M("\\cos = " + cs)]),
            S(`Góc bằng ${good}.`, M("\\cos 45^\\circ = \\dfrac{\\sqrt2}{2},\\ \\cos 60^\\circ = \\dfrac12,\\ \\cos 90^\\circ = 0") + ".", "tra giá trị đặc biệt.", [`Góc giữa hai đường thẳng là ${good}.`], dot(u, v) < 0 ? "Lỗi hay gặp: tích vô hướng âm mà không lấy trị tuyệt đối sẽ ra góc tù – sai, vì góc giữa hai đường thẳng không vượt quá 90°." : "")], `Chọn ${good}.`) }; },
      r => { const base = P(r, [[[1, 0, 0], [1, 1, 0], 45], [[1, 1, 0], [1, 0, 1], 30], [[1, 1, 0], [2, 1, 1], 60], [[1, 2, 2], [2, 4, 4], 90], [[1, 1, 0], [1, -1, 0], 0]]);
        const pm = SH(r, [0, 1, 2]), sg = P(r, [1, -1]); const u = pm.map(i => base[0][i] * sg), n = pm.map(i => base[1][i]); const A = rp(r, -5, 5), d = RN(r, -9, 9); const good = M(base[2] + "^\\circ");
        const sn = { 0: "0", 30: "\\dfrac12", 45: "\\dfrac{\\sqrt2}{2}", 60: "\\dfrac{\\sqrt3}{2}", 90: "1" }[base[2]];
        return { t: "mc", q: `Góc giữa đường thẳng ${M("\\Delta: " + lineP(A, u))} và mặt phẳng ${M("(P): " + plane(n, d))} bằng`, a: good, d: uq(good, ["0^\\circ", "30^\\circ", "45^\\circ", "60^\\circ", "90^\\circ"].map(M)).sort(() => r() - .5).slice(0, 3), ct: [K.gocdm, K.vtcp, K.vtpt],
          lg: LG("Góc giữa đường thẳng và mặt phẳng dùng SIN (vì VTPT vuông góc với mặt phẳng), có trị tuyệt đối ở tử.",
            [S(`${M(V("u") + " = " + pt(u))}, ${M(V("n") + " = " + pt(n))}.`, "VTCP là hệ số của t; VTPT là hệ số của x, y, z.", "đọc hai vectơ.", [M(V("u") + " = " + pt(u)), M(V("n") + " = " + pt(n))]),
            S(`${M("\\sin(\\Delta, (P)) = \\dfrac{|" + dot(u, n) + "|}{\\sqrt{" + dot(u, u) + "} \\cdot \\sqrt{" + dot(n, n) + "}} = " + sn)}.`, M("\\sin(\\Delta, (P)) = \\dfrac{|\\vec u \\cdot \\vec n|}{|\\vec u| \\cdot |\\vec n|}") + ".", "tính tích vô hướng, lấy trị tuyệt đối, chia tích hai độ dài.", [M(prodE(u, n) + " = " + dot(u, n)), M("|\\vec u| = \\sqrt{" + dot(u, u) + "},\\ |\\vec n| = \\sqrt{" + dot(n, n) + "}"), M("\\sin = \\dfrac{" + Math.abs(dot(u, n)) + "}{\\sqrt{" + dot(u, u) * dot(n, n) + "}} = " + sn)]),
            S(`Góc bằng ${good}.`, M("\\sin 0^\\circ = 0,\\ \\sin 30^\\circ = \\dfrac12,\\ \\sin 45^\\circ = \\dfrac{\\sqrt2}{2},\\ \\sin 60^\\circ = \\dfrac{\\sqrt3}{2},\\ \\sin 90^\\circ = 1") + ".", "tra giá trị sin đặc biệt.", [`Góc là ${good}.`], "Lỗi hay gặp: dùng côsin như góc giữa hai đường thẳng – sẽ ra góc phụ (90° trừ góc đúng).")], `Chọn ${good}.`) }; }
    ],
    [ // 9. Giao điểm, hình chiếu, đối xứng, vị trí hai đường thẳng
      r => { const A = rp(r, -5, 5), u = nz(r, -3, 3); let n; do { n = nz(r, -3, 3); } while (dot(n, u) === 0); const t = RN(r, -3, 3), Mp = add(A, mul(t, u)), d = -dot(n, Mp), c0 = dot(n, A) + d, s = sum3(Mp);
        return { t: "num", q: `Đường thẳng ${M("d: " + lineP(A, u))} cắt mặt phẳng ${M("(P): " + plane(n, d))} tại điểm ${M("M(a; b; c)")}. Tính ${M("a + b + c")}.`, a: s, ct: [K.giao, K.vtcp],
          lg: LG("Giao điểm thuộc cả hai: lấy toạ độ theo t của đường thẳng thay vào phương trình mặt phẳng, giải ra t.",
            [S(`Thay vào ${M("(P)")}: ${M(PL([[dot(n, u), "t"], [c0, ""]]) + " = 0 \\Rightarrow t = " + t)}.`, "giao điểm đường thẳng – mặt phẳng: thay " + M("x, y, z") + " theo " + M("t") + " vào phương trình mặt phẳng.", "thay từng biểu thức chứa t, gom hệ số của t và số hạng tự do.",
              [M(par(n[0]) + "(" + lin(A[0], u[0], "t") + ") + " + par(n[1]) + "(" + lin(A[1], u[1], "t") + ") + " + par(n[2]) + "(" + lin(A[2], u[2], "t") + ") + " + par(d) + " = 0"), M(PL([[dot(n, u), "t"], [c0, ""]]) + " = 0"), M("t = " + t)]),
            S(`${M("M" + pt(Mp))}.`, M("x = x_0 + at,\\ y = y_0 + bt,\\ z = z_0 + ct") + ".", "thay t vừa tìm vào phương trình đường thẳng.", [0, 1, 2].map(i => M(A[i] + " + " + par(u[i]) + " \\cdot " + par(t) + " = " + Mp[i]))),
            S(`${M("a + b + c = " + sumE(Mp) + " = " + s)}.`, "cộng ba toạ độ.", "cộng.", [M(sumE(Mp) + " = " + s)], "Kiểm tra lại: thay M vào (P) được 0.")], `${M(s)}.`) }; },
      r => { const Hh = rp(r, -5, 5), [n, N] = qd(r, 11), t = RN(r, -2, 2), P0 = add(Hh, mul(t, n)), d = -dot(n, Hh), s = sum3(Hh), c0 = dot(n, P0) + d;
        return { t: "num", q: `Gọi ${M("H(a; b; c)")} là hình chiếu vuông góc của điểm ${M("M" + pt(P0))} lên mặt phẳng ${M("(P): " + plane(n, d))}. Tính ${M("a + b + c")}.`, a: s, ct: [K.hcmp, K.giao],
          lg: LG("Đường thẳng qua M vuông góc (P) nhận VTPT làm VTCP; H là giao điểm của đường thẳng đó với (P).",
            [S(`Đường thẳng qua ${M("M")}, VTCP ${M(V("n") + " = " + pt(n))}: ${M("x = " + lin(P0[0], n[0], "s") + ",\\ y = " + lin(P0[1], n[1], "s") + ",\\ z = " + lin(P0[2], n[2], "s"))}.`, "đường thẳng vuông góc (P) có VTCP cùng phương VTPT " + M("\\vec n") + "; phương trình tham số " + M("x = x_0 + as, \\ldots") + ".", "dùng M làm điểm đi qua, VTPT của (P) làm VTCP.", [M(V("n") + " = " + pt(n))]),
            S(`Thay vào ${M("(P)")}: ${M(PL([[N * N, "s"], [c0, ""]]) + " = 0 \\Rightarrow s = " + -t)}.`, "giao điểm: thay x, y, z theo s vào phương trình mặt phẳng.", "gom hệ số của s (bằng " + M("A^2 + B^2 + C^2") + ") và số hạng tự do (bằng vế trái của (P) tại M).", [M("(" + sqE(n) + ")s + (" + prodE(n, P0) + " + " + par(d) + ") = 0"), M(N * N + "s + " + par(c0) + " = 0"), M("s = " + -t)]),
            S(`${M("H" + pt(Hh))}, ${M("a + b + c = " + s)}.`, M("x_H = x_M + a \\cdot s") + " (tương tự y, z).", "thay s vào.", [...[0, 1, 2].map(i => M(P0[i] + " + " + par(n[i]) + " \\cdot " + par(-t) + " = " + Hh[i])), M(sumE(Hh) + " = " + s)])], `${M(s)}.`) }; },
      r => { const A = rp(r, -4, 4), u = nz(r, -3, 3), kind = R(r, 0, 3); let B, v, good;
        if (kind === 0) { const kk = P(r, [2, -1, -2]); v = mul(kk, u); B = add(A, mul(R(r, 1, 2), u)); good = "Trùng nhau"; }
        else if (kind === 1) { const kk = P(r, [2, -1, -2]); v = mul(kk, u); let w; do { w = nz(r, -2, 2); } while (para(w, u)); B = add(A, w); good = "Song song"; }
        else if (kind === 2) { do { v = nz(r, -3, 3); } while (para(u, v)); B = add(add(A, mul(RN(r, -2, 2), u)), mul(RN(r, -2, 2), v)); good = "Cắt nhau"; }
        else { do { v = nz(r, -3, 3); } while (para(u, v)); let w; do { w = nz(r, -3, 3); } while (dot(cross(u, v), w) === 0); B = add(A, w); good = "Chéo nhau"; }
        const uv = cross(u, v), AB = sub(B, A), tv = dot(uv, AB);
        return { t: "mc", q: `Vị trí tương đối của hai đường thẳng ${M("d_1: " + lineP(A, u, "t"))} và ${M("d_2: " + lineP(B, v, "s"))} là`, a: good, d: ["Trùng nhau", "Song song", "Cắt nhau", "Chéo nhau"].filter(x => x !== good), ct: [K.vt2dt, K.tch],
          lg: LG("Xét VTCP trước: cùng phương thì song song hoặc trùng (thử một điểm); không cùng phương thì dùng [u₁, u₂]·M₁M₂ để phân biệt cắt nhau hay chéo nhau.",
            [S(`${M(V("u_1") + " = " + pt(u))}, ${M(V("u_2") + " = " + pt(v))}: ${kind < 2 ? "cùng phương" : "không cùng phương"}; ${M("M_1" + pt(A) + " \\in d_1,\\ M_2" + pt(B) + " \\in d_2")}.`, "VTCP là hệ số của tham số; điểm đi qua là số hạng tự do; hai vectơ cùng phương khi toạ độ tỉ lệ.", "đọc VTCP, điểm đi qua rồi so tỉ lệ.", [M(V("u_1") + " = " + pt(u) + ",\\ " + V("u_2") + " = " + pt(v)), kind < 2 ? `${M(V("u_2"))} = ${M(v.find((x, i) => u[i]) / u.find(x => x))} lần ${M(V("u_1"))}.` : "Các toạ độ không tỉ lệ."]),
            kind < 2 ? S(`${M(V("M_1M_2") + " = " + pt(AB))} ${kind === 0 ? "cùng phương" : "không cùng phương"} với ${M(V("u_1"))}.`, "VTCP cùng phương: nếu " + M("M_1 \\in d_2") + " (tức " + M(V("M_1M_2")) + " cùng phương " + M(V("u_1")) + ") thì trùng nhau, ngược lại song song.", "tính " + M(V("M_1M_2")) + " rồi kiểm tra tỉ lệ với " + M(V("u_1")) + ".", [M(V("M_1M_2") + " = " + pt(AB)), kind === 0 ? "Tỉ lệ với u₁ nên M₁ thuộc d₂: hai đường thẳng trùng nhau." : "Không tỉ lệ với u₁ nên M₁ không thuộc d₂: hai đường thẳng song song."])
              : S(`${M("[" + V("u_1") + ", " + V("u_2") + "] = " + pt(uv))}, ${M("[" + V("u_1") + ", " + V("u_2") + "] \\cdot " + V("M_1M_2") + " = " + tv)}.`, M("[\\vec u, \\vec u'] \\cdot \\overrightarrow{MM'} = 0") + " thì cắt nhau; " + M("\\ne 0") + " thì chéo nhau; với " + M("[\\vec a, \\vec b] = (a_2b_3 - a_3b_2;\\ a_3b_1 - a_1b_3;\\ a_1b_2 - a_2b_1)") + ".", "tính tích có hướng, rồi tích vô hướng với " + M(V("M_1M_2") + " = " + pt(AB)) + ".", [M("[" + V("u_1") + ", " + V("u_2") + "] = " + pt(uv)), M(prodE(uv, AB) + " = " + tv), tv === 0 ? "Bằng 0 nên hai đường thẳng cắt nhau." : "Khác 0 nên hai đường thẳng chéo nhau."])], `Chọn ${good}.`) }; },
      r => { const Hh = rp(r, -4, 4), [n, N] = qd(r, 9), t = RN(r, -2, 2), P0 = add(Hh, mul(t, n)), d = -dot(n, Hh), M1 = sub(mul(2, Hh), P0), s = sum3(M1), c0 = dot(n, P0) + d;
        return { t: "num", q: `Điểm ${M("M'(a; b; c)")} đối xứng với ${M("M" + pt(P0))} qua mặt phẳng ${M("(P): " + plane(n, d))}. Tính ${M("a + b + c")}.`, a: s, ct: [K.hcmp, K.giao, K.td],
          lg: LG("Tìm hình chiếu H của M lên (P); H là trung điểm MM' nên M' = 2H − M.",
            [S(`Đường thẳng qua ${M("M")} nhận ${M(V("n") + " = " + pt(n))} làm VTCP: ${M("x = " + lin(P0[0], n[0], "s") + ",\\ y = " + lin(P0[1], n[1], "s") + ",\\ z = " + lin(P0[2], n[2], "s"))}.`, "đường thẳng vuông góc (P) có VTCP là VTPT của (P).", "viết phương trình tham số qua M.", [M(V("n") + " = " + pt(n))]),
            S(`Thay vào ${M("(P)")}: ${M(N * N + "s + " + par(c0) + " = 0 \\Rightarrow s = " + -t)}, ${M("H" + pt(Hh))}.`, "giao điểm: thay x, y, z theo s vào phương trình (P).", "giải s rồi thay vào phương trình tham số.", [M(N * N + "s + " + par(c0) + " = 0"), M("s = " + -t), ...[0, 1, 2].map(i => M(P0[i] + " + " + par(n[i]) + " \\cdot " + par(-t) + " = " + Hh[i]))]),
            S(`${M("M' = 2H - M = " + pt(M1))}, ${M("a + b + c = " + s)}.`, M("H \\text{ là trung điểm } MM' \\Rightarrow x_{M'} = 2x_H - x_M") + " (tương tự y, z).", "nhân đôi toạ độ H rồi trừ toạ độ M.", [...[0, 1, 2].map(i => M("2 \\cdot " + par(Hh[i]) + " - " + par(P0[i]) + " = " + M1[i])), M(sumE(M1) + " = " + s)])], `${M(s)}.`) }; }
    ],
    [ // 10. Phi Thăng – vận dụng cao, thực tế
      r => { const [n, N] = qd(r), kk = R(r, 1, 5), n2 = n.map(Math.abs), d = -kk * N;
        return { t: "num", q: `Một camera đặt tại gốc toạ độ ${M("O")} (đơn vị: m) quan sát một tấm kính phẳng nằm trên mặt phẳng ${M("(P): " + plane(n2, d))}. Tính khoảng cách ngắn nhất từ camera đến tấm kính (m).`, a: kk, ct: [K.kcd],
          lg: LG("Khoảng cách ngắn nhất từ một điểm đến mặt phẳng chính là khoảng cách từ điểm đến mặt phẳng; ở đây điểm là gốc O(0; 0; 0).",
            [S(`${M("d(O, (P)) = \\dfrac{|" + d + "|}{\\sqrt{" + sqE(n2) + "}}")}.`, M("d(M_0, (P)) = \\dfrac{|Ax_0 + By_0 + Cz_0 + D|}{\\sqrt{A^2 + B^2 + C^2}}") + "; với " + M("O(0; 0; 0)") + " tử số chỉ còn " + M("|D|") + ".", "thay x = y = z = 0.", [M("|A \\cdot 0 + B \\cdot 0 + C \\cdot 0 + D| = |" + d + "| = " + -d), M("\\sqrt{" + sqE(n2) + "} = \\sqrt{" + N * N + "} = " + N)]),
            S(`${M("\\dfrac{" + -d + "}{" + N + "} = " + kk)}.`, M("d = \\dfrac{\\text{tử}}{\\text{mẫu}}") + ".", "chia.", [M("\\dfrac{" + -d + "}{" + N + "} = " + kk)])], `${M(kk)} m.`) }; },
      r => { const [v, n] = qd(r), kk = R(r, 1, 4), I = rp(r, -5, 5), A = add(I, mul(kk, v)), s = R(r, 1, 3), ins = r() < 0.5, Rr = ins ? n * kk + s : n * kk - s;
        return { t: "tf", q: `Một trạm phát sóng đặt tại ${M("I" + pt(I))} (đơn vị: km) phủ sóng trong khối cầu bán kính ${M(Rr)} km. Điểm ${M("A" + pt(A))} nằm trong vùng phủ sóng.`, a: ins, ct: [K.diemmc, K.kc],
          lg: LG("Vùng phủ sóng là khối cầu tâm I: điểm A được phủ sóng khi IA ≤ R. Tính IA rồi so sánh.",
            [S(`${M("IA = \\sqrt{" + sqE(mul(kk, v)) + "} = " + n * kk)}.`, M("IA = \\sqrt{(x_A - x_I)^2 + (y_A - y_I)^2 + (z_A - z_I)^2}") + ".", "tính vectơ IA rồi độ dài.", [M(V("IA") + " = " + pt(mul(kk, v))), M(sqE(mul(kk, v)) + " = " + (n * kk) ** 2), M("IA = " + n * kk)]),
            S(`${M(n * kk + (ins ? " < " : " > ") + Rr)} nên A nằm ${ins ? "trong" : "ngoài"} vùng phủ sóng.`, "IA < R: A nằm trong mặt cầu; IA > R: A nằm ngoài.", "so sánh IA với R.", [M("IA = " + n * kk + ",\\ R = " + Rr)])], KL_TF(ins)) }; },
      r => { const [n, N] = qd(r, 11), d = -RN(r, 2, 9) * N; const nn = SH(r, [n[0], n[1], n[2]]).map(Math.abs); const c = nn[2];
        return { t: "num", q: `Mặt đất là mặt phẳng ${M("(Oxy)")}. Một mái nhà nằm trên mặt phẳng ${M("(P): " + plane(nn, d))}. Tính côsin của góc giữa mái nhà và mặt đất (ghi phân số dạng a/b).`, a: Fv(c, N), ct: [K.gocmp, K.mptd],
          lg: LG("Góc giữa mái nhà và mặt đất là góc giữa hai mặt phẳng (P) và (Oxy); dùng công thức côsin qua hai VTPT.",
            [S(`${M(V("n_P") + " = " + pt(nn))}, ${M("(Oxy): z = 0")} có ${M(V("n") + " = \\vec k = (0; 0; 1)")}.`, M("Ax + By + Cz + D = 0 \\Rightarrow \\vec n = (A; B; C)") + "; " + M("(Oxy): z = 0") + ".", "đọc hai VTPT.", [M(V("n_P") + " = " + pt(nn)), M("\\vec k = (0; 0; 1)")]),
            S(`${M("\\cos\\varphi = \\dfrac{|" + c + "|}{\\sqrt{" + sqE(nn) + "} \\cdot 1} = " + F(c, N))}.`, M("\\cos((P), (Q)) = \\dfrac{|\\vec n_P \\cdot \\vec n_Q|}{|\\vec n_P| \\cdot |\\vec n_Q|}") + ".", "tích vô hướng với (0; 0; 1) chỉ còn hệ số của z.", [M(V("n_P") + " \\cdot \\vec k = " + c), M("|" + V("n_P") + "| = \\sqrt{" + N * N + "} = " + N + ",\\ |\\vec k| = 1"), M("\\cos\\varphi = \\dfrac{" + c + "}{" + N + "}" + (F(c, N) !== "\\dfrac{" + c + "}{" + N + "}" ? " = " + F(c, N) : ""))])], `${M(F(c, N))}.`) }; },
      r => { const [u, n] = qd(r, 9), I = rp(r, -4, 4); let w; do { w = cross(u, nz(r, -1, 1)); } while (zero(w) || w.some(x => Math.abs(x) > 12)); const sgn = P(r, [1, -1]), s = R(r, 1, 3), t0 = RN(r, -2, 2);
        const A = sub(add(I, w), mul(t0, u)); const R2 = dot(w, w) + s * s * n * n; const IA = sub(A, I), b = dot(u, IA), c = dot(IA, IA) - R2, L = 2 * s * n;
        return { t: "num", q: `Một radar đặt tại ${M("I" + pt(I))} (đơn vị: km) quét được vùng là khối cầu ${M("(S): " + sqT(I[0], "x") + " + " + sqT(I[1], "y") + " + " + sqT(I[2], "z") + " \\le " + R2)}. Một máy bay bay theo đường thẳng ${M("d: " + lineP(A, u))}. Tính độ dài quãng đường (km) máy bay bay trong vùng radar quét được.`, a: L, ct: [K.daycung, K.mc],
          lg: LG("Quãng đường trong vùng radar là dây cung của mặt cầu trên đường thẳng d: thay phương trình d vào mặt cầu được phương trình bậc hai ẩn t; hai nghiệm cho hai giao điểm.",
            [S(`Thay ${M("x, y, z")} theo ${M("t")} vào ${M("(S)")}: ${M(PL([[n * n, "t^2"], [2 * b, "t"], [c, ""]]) + " = 0")}.`, M("(x - a)^2 + (y - b)^2 + (z - c)^2 = R^2") + " với " + M("x = x_0 + u_1t,\\ \\ldots") + ".", `mỗi ngoặc thành ${M("(x_0 - a) + u_1t")}; khai triển và gom theo bậc của t: hệ số ${M("t^2")} là ${M("|\\vec u|^2")}.`,
              [M("(" + lin(IA[0], u[0], "t") + ")^2 + (" + lin(IA[1], u[1], "t") + ")^2 + (" + lin(IA[2], u[2], "t") + ")^2 = " + R2), M("t^2") + " có hệ số " + M(sqE(u) + " = " + n * n) + "; t có hệ số " + M("2(" + prodE(u, IA) + ") = " + 2 * b) + "; số hạng tự do " + M(dot(IA, IA) + " - " + R2 + " = " + c) + ".", M(PL([[n * n, "t^2"], [2 * b, "t"], [c, ""]]) + " = 0")]),
            S(`${M("t_1 = " + (t0 - s) + ",\\ t_2 = " + (t0 + s))}.`, "giải phương trình bậc hai " + M("at^2 + bt + c = 0") + " (chia hai vế cho " + M(n * n) + " nếu được).", "tính hai nghiệm.", [M(PL([[1, "t^2"], [2 * b / (n * n), "t"], [c / (n * n), ""]]) + " = 0"), M("t = " + (t0 - s) + " \\text{ hoặc } t = " + (t0 + s))]),
            S(`${M("L = |t_2 - t_1| \\cdot |\\vec u| = " + 2 * s + " \\cdot " + n + " = " + L)}.`, "khoảng cách giữa hai điểm ứng với " + M("t_1, t_2") + " trên d là " + M("|t_2 - t_1| \\cdot |\\vec u|") + ", với " + M("|\\vec u| = \\sqrt{u_1^2 + u_2^2 + u_3^2}") + ".", "nhân hiệu hai nghiệm với độ dài VTCP.", [M("|\\vec u| = \\sqrt{" + sqE(u) + "} = " + n), M("|t_2 - t_1| = " + 2 * s), M("L = " + L)])], `${M(L)} km.`) }; }
    ]
  ];
  const BAO4 = ["$(P): ax + by + cz + d = 0$ có VTPT $\\vec n = (a; b; c)$; điểm thuộc $(P)$ khi thay vào được $0$",
    "$d(M, (P)) = \\dfrac{|ax_0 + by_0 + cz_0 + d|}{\\sqrt{a^2 + b^2 + c^2}}$",
    "Mặt cầu $x^2 + y^2 + z^2 - 2ax - 2by - 2cz + d = 0$: tâm $I(a; b; c)$, $R = \\sqrt{a^2 + b^2 + c^2 - d}$",
    "Góc hai mặt phẳng, hai đường thẳng: **côsin**; góc đường thẳng – mặt phẳng: **sin**; luôn có trị tuyệt đối",
    "Mặt cầu tiếp xúc $(P)$ khi $R = d(I, (P))$; cắt theo đường tròn bán kính $r = \\sqrt{R^2 - d^2}$"];
  const G = window.GAME_DE = window.GAME_DE || {};
  G["12"] = Object.assign(G["12"] || {}, { 1: { ten: "Vectơ và toạ độ Oxyz", lv: L1, bao: BAO1 }, 4: { ten: "Phương pháp toạ độ Oxyz", lv: L4, bao: BAO4 } });
})();
/* =====================================================================
   VẠN GIỚI TOÁN TIÊN – GÓI CÂU BÍ CẢNH LỚP 12 – CHƯƠNG III
   CÁC SỐ ĐẶC TRƯNG ĐO MỨC ĐỘ PHÂN TÁN CỦA MẪU SỐ LIỆU GHÉP NHÓM (SGK Toán 12 Kết nối tri thức, tập một)
   mã chương GAME_DE["12"][2] – 160 mẫu: cảnh giới 1–6 mỗi cảnh giới 10 mẫu, 7–9 mỗi cảnh giới 20 mẫu, 10: 40 mẫu.
   Mỗi mẫu là hàm g(rng) sinh câu đổi số (≥ 100 bản khác nhau / mẫu); bảng tần số ghép nhóm, biểu đồ vẽ SVG trong fig.
   Lời giải 2 tầng: "Bước n: <bản ngắn> ⟦<bản siêu chi tiết>⟧" – web chỉ hiện bản ngắn, nút "Xem chi tiết" mở mọi khối ⟦…⟧.
   Th.S Nguyễn Văn Phùng – toanthayphung.vn – soạn 26/11/2026
   ===================================================================== */
(function () {
  "use strict";
  const H = window.VGH || {};
  const R = H.R || ((r, a, b) => a + Math.floor(r() * (b - a + 1)));
  const P = H.P || ((r, arr) => arr[Math.floor(r() * arr.length)]);
  const SH = H.SH || ((r, arr) => { const a = arr.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; });
  const M = s => "$" + s + "$";
  const T = String.raw;
  const S = (ngan, ct, dt, lam, them) => ngan + " ⟦Công thức dùng: " + ct + "\nDùng thế nào: " + dt + "\nLàm chi tiết:\n" + lam.map(x => "• " + x).join("\n") + (them ? "\n" + them : "") + "⟧";
  const LG = (pt, steps, kl) => "Phân tích: " + pt + "\n" + steps.map((s, i) => "Bước " + (i + 1) + ": " + s).join("\n") + "\nKết luận: " + kl;
  const SV = (w, h, body) => `<svg viewBox="0 0 ${w} ${h}" class="tc-fig" xmlns="http://www.w3.org/2000/svg" font-family="Times New Roman,serif" font-size="12">${body}</svg>`;
  /* ---------- số ---------- */
  const cl = v => +(+v).toFixed(9);
  const DX = v => String(cl(v)).replace(".", "{,}");          // số thập phân trong LaTeX
  const DT = v => String(cl(v)).replace(".", ",");            // số thập phân trong lời văn / hình
  const dd = v => Math.abs(v) < 10 ? 2 : Math.abs(v) < 100 ? 1 : 0;
  const tie = (v, d) => { const x = Math.abs(v) * Math.pow(10, d), fr = x - Math.floor(x); return Math.abs(fr - 0.5) < 1e-6; };
  const rnd = (v, d) => { const p = Math.pow(10, d), x = Math.round(cl(Math.abs(v) * p)) / p; return cl(v < 0 ? -x : x); };
  const ex = (v, d) => Math.abs(cl(v * Math.pow(10, d)) - Math.round(cl(v * Math.pow(10, d)))) < 1e-7;
  const AX = (v, d) => (ex(v, d) ? "= " : "\\approx ") + DX(rnd(v, d));
  const LT = d => ["hàng đơn vị", "hàng phần mười", "hàng phần trăm"][d];
  const AS = (v, d) => String(rnd(v, d));
  const okA = s => String(s).replace(".", ",").length <= 4;
  const OPT = s => M(DX(+s));
  // 3 phương án nhiễu số (đã làm tròn d chữ số), khác đáp án và khác nhau
  const DN = (v, cands, d, pos = true) => { const a = AS(v, d), out = []; for (const c of cands) { if (!isFinite(c) || (pos && c < 0)) continue; const s = AS(c, d); if (s !== a && !out.includes(s)) out.push(s); }
    let t = 1; while (out.length < 3) { const c = v * (1 + (t % 2 ? 0.07 : -0.06) * Math.ceil(t / 2)) + (t % 2 ? 1 : -1) * Math.pow(10, -d) * t; const s = AS(c, d); if (s !== a && !out.includes(s) && (!pos || c >= 0)) out.push(s); t++; } return out.slice(0, 3); };
  const uniq = (a, arr) => [...new Set(arr.map(String))].filter(x => x !== String(a));
  const sum = a => cl(a.reduce((s, x) => s + x, 0));
  /* ---------- mẫu số liệu ghép nhóm ---------- */
  const ST = (u, f) => { const k = f.length, n = sum(f), c = f.map((_, i) => cl((u[i] + u[i + 1]) / 2)), cf = []; let s = 0; f.forEach((x, i) => { s += x; cf[i] = s; });
    const S1 = cl(f.reduce((s, x, i) => s + x * c[i], 0)), S2 = cl(f.reduce((s, x, i) => s + x * c[i] * c[i], 0)), mean = S1 / n, v = Math.max(0, (n * S2 - S1 * S1) / (n * n));
    return { u, f, k, n, c, cf, S1, S2, mean, v, sd: Math.sqrt(v), R: cl(u[k] - u[0]) }; };
  const QQ = (d, p) => { const pos = cl(p * d.n / 4); let i = 0; while (d.cf[i] < pos - 1e-9) i++; const C = i ? d.cf[i - 1] : 0, h = cl(d.u[i + 1] - d.u[i]);
    return { i, pos, C, m: d.f[i], h, lo: d.u[i], hi: d.u[i + 1], v: d.u[i] + (pos - C) / d.f[i] * h, ok: Math.abs(d.cf[i] - pos) > 1e-9 && d.f[i] > 0 && pos - C > 1e-9 }; };
  const Qok = d => QQ(d, 1).ok && QQ(d, 3).ok && QQ(d, 2).ok;
  const CTX = [
    { t: "Thời gian (phút)", dv: "phút", doi: "Số học sinh", ds: n => `thời gian tự học mỗi ngày của ${n} học sinh lớp 12`, a0: [0, 10, 20], h: [10, 20] },
    { t: "Chiều cao (cm)", dv: "cm", doi: "Số học sinh", ds: n => `chiều cao của ${n} học sinh nam khối 12`, a0: [150, 155, 160], h: [4, 5] },
    { t: "Cân nặng (kg)", dv: "kg", doi: "Số học sinh", ds: n => `cân nặng của ${n} học sinh lớp 12`, a0: [40, 42, 45], h: [3, 4, 5] },
    { t: "Số bước (nghìn)", dv: "nghìn bước", doi: "Số ngày", ds: n => `số bước chân mỗi ngày của một người trong ${n} ngày`, a0: [2, 3, 4], h: [2] },
    { t: "Thời gian (giây)", dv: "giây", doi: "Số vận động viên", ds: n => `thành tích chạy 100 m của ${n} vận động viên`, a0: [11, 12], h: [0.5] },
    { t: "Khối lượng (g)", dv: "g", doi: "Số quả", ds: n => `khối lượng của ${n} quả xoài`, a0: [200, 250], h: [20, 25] },
    { t: "Lương (triệu đồng)", dv: "triệu đồng", doi: "Số công nhân", ds: n => `lương tháng của ${n} công nhân một xưởng may`, a0: [6, 7, 8], h: [2] },
    { t: "Tốc độ (km/h)", dv: "km/h", doi: "Số xe", ds: n => `tốc độ của ${n} xe máy đi qua một trạm đo`, a0: [30, 35, 40], h: [5, 10] },
    { t: "Nhiệt độ (°C)", dv: "°C", doi: "Số ngày", ds: n => `nhiệt độ cao nhất trong ${n} ngày ở một thành phố`, a0: [24, 26, 28], h: [2, 3] },
    { t: "Quãng đường (km)", dv: "km", doi: "Số người", ds: n => `quãng đường chạy bộ buổi sáng của ${n} người`, a0: [0, 1, 2], h: [1, 2] },
    { t: "Thời gian chờ (phút)", dv: "phút", doi: "Số khách", ds: n => `thời gian chờ xe buýt của ${n} hành khách`, a0: [0, 2], h: [3, 4, 5] },
    { t: "Năng suất (tạ/ha)", dv: "tạ/ha", doi: "Số thửa ruộng", ds: n => `năng suất lúa của ${n} thửa ruộng`, a0: [40, 45, 50], h: [2, 4] },
    { t: "Tiền điện (nghìn đồng)", dv: "nghìn đồng", doi: "Số hộ", ds: n => `tiền điện tháng 10 của ${n} hộ gia đình`, a0: [300, 400], h: [50, 100] },
    { t: "Thời gian (giờ)", dv: "giờ", doi: "Số học sinh", ds: n => `thời gian dùng điện thoại mỗi ngày của ${n} học sinh`, a0: [0, 1, 2], h: [1, 1.5] },
    { t: "Tuổi thọ (giờ)", dv: "giờ", doi: "Số bóng đèn", ds: n => `tuổi thọ của ${n} bóng đèn LED`, a0: [1000, 1200], h: [100, 200] }
  ];
  const gF = (r, k, lo, hi) => { const pk = R(r, 0, k - 1), top = R(r, Math.max(lo + 2, hi - 4), hi), st = R(r, 1, 3); return Array.from({ length: k }, (_, i) => Math.max(lo > 2 ? lo - 1 : 1, top - Math.abs(i - pk) * st + R(r, -2, 2))); };
  const mk = (r, o = {}) => { const cx = o.cx || P(r, o.pool || CTX), k = o.k ? (Array.isArray(o.k) ? R(r, o.k[0], o.k[1]) : o.k) : R(r, 5, 6), h = o.h || P(r, cx.h), a0 = o.a0 != null ? o.a0 : P(r, cx.a0);
    const u = Array.from({ length: k + 1 }, (_, i) => cl(a0 + i * h)); const f = o.f || gF(r, k, o.lo || 2, o.hi || 14); const d = ST(u, f); d.cx = cx; d.h = h; return d; };
  const IV = (a, b) => `[${DX(a)}; ${DX(b)})`;      // nhóm trong LaTeX
  const IT = (a, b) => `[${DT(a)}; ${DT(b)})`;      // nhóm trong hình
  /* ---------- hình: bảng & biểu đồ ---------- */
  const W = s => { let w = 0; for (const ch of String(s)) w += /[A-ZĐ]/.test(ch) ? 8 : /[;,.()\[\] ]/.test(ch) ? 3.6 : 6.5; return w; };
  const esc = s => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
  const GRID = (rows, colBold) => { const nc = rows[0].length, nr = rows.length, rh = 24, x0 = 2, y0 = 2;
    const cw = Array.from({ length: nc }, (_, j) => Math.max(j ? 40 : 54, ...rows.map(r => W(r[j]) + 14)));
    const tw = cw.reduce((a, b) => a + b, 0), th = rh * nr;
    let b = `<rect x="${x0}" y="${y0}" width="${tw}" height="${rh}" fill="#22D1FD" fill-opacity=".3"/>`;
    if (colBold) b += `<rect x="${x0}" y="${y0 + rh}" width="${cw[0]}" height="${th - rh}" fill="#22D1FD" fill-opacity=".12"/>`;
    for (let i = 0; i <= nr; i++) b += `<line x1="${x0}" y1="${y0 + i * rh}" x2="${x0 + tw}" y2="${y0 + i * rh}" stroke="#0b1f5c" stroke-width="${i === 0 || i === nr ? 1.6 : 1}"/>`;
    let x = x0; for (let j = 0; j <= nc; j++) { b += `<line x1="${x}" y1="${y0}" x2="${x}" y2="${y0 + th}" stroke="#0b1f5c" stroke-width="${j === 0 || j === nc ? 1.6 : 1}"/>`; if (j < nc) x += cw[j]; }
    rows.forEach((row, i) => { let x = x0; row.forEach((t, j) => { b += `<text x="${cl(x + cw[j] / 2)}" y="${y0 + i * rh + 16.5}" text-anchor="middle" fill="#0b1f5c"${i === 0 || (colBold && j === 0) ? ' font-weight="bold"' : ""}>${esc(t)}</text>`; x += cw[j]; }); });
    return SV(cl(tw + 4), th + 4, b); };
  // bảng ghép nhóm: head = tên biến; ivs = nhãn nhóm; ser = [{lab, v:[…]}]; ngang nếu ≤ 5 nhóm
  const TBL = (head, ivs, ser, ngang) => { if (ngang == null) { const w0 = Math.max(54, W(head) + 14, ...ser.map(x => W(x.lab) + 14)), wc = ivs.map((iv, i) => Math.max(40, W(iv) + 14, ...ser.map(x => W(String(x.v[i])) + 14))); ngang = ivs.length <= 5 && w0 + wc.reduce((a, b) => a + b, 0) <= 430; }
    if (ngang) return GRID([[head, ...ivs], ...ser.map(s => [s.lab, ...s.v.map(String)])], true);
    return GRID([[head, ...ser.map(s => s.lab)], ...ivs.map((iv, i) => [iv, ...ser.map(s => String(s.v[i]))])]); };
  const TB = (d, o = {}) => TBL(o.head || d.cx.t, d.f.map((_, i) => IT(d.u[i], d.u[i + 1])), o.ser || [{ lab: o.lab || d.cx.doi, v: (o.fv || d.f).map(x => typeof x === "number" ? DT(x) : x) }], o.ngang);
  // biểu đồ tần số dạng cột ghép nhóm (histogram)
  const HIST = (d, o = {}) => { const k = d.k, bw = k <= 5 ? 46 : 38, x0 = 40, y0 = 150, mx = Math.max(...d.f), sc = 110 / mx; let b = "";
    for (let i = 0; i < k; i++) { const hh = cl(d.f[i] * sc), x = x0 + i * bw; b += `<rect x="${x}" y="${cl(y0 - hh)}" width="${bw}" height="${hh}" fill="#22D1FD" fill-opacity=".35" stroke="#0b1f5c" stroke-width="1.6"/><text class="tf" x="${x + bw / 2}" y="${cl(y0 - hh - 4)}" text-anchor="middle" fill="#0b1f5c">${DT(d.f[i])}</text>`; }
    for (let i = 0; i <= k; i++) b += `<text class="tu" x="${x0 + i * bw}" y="${y0 + 15}" text-anchor="middle" fill="#0b1f5c">${DT(d.u[i])}</text>`;
    const xe = x0 + k * bw + 22; b += `<line x1="${x0 - 12}" y1="${y0}" x2="${xe}" y2="${y0}" stroke="#0b1f5c" stroke-width="1.6"/><path d="M${xe} ${y0} l-7 -3.5 v7z" fill="#0b1f5c"/>`;
    b += `<line x1="${x0 - 12}" y1="${y0}" x2="${x0 - 12}" y2="18" stroke="#0b1f5c" stroke-width="1.6"/><path d="M${x0 - 12} 14 l-3.5 7 h7z" fill="#0b1f5c"/>`;
    b += `<text x="${x0 - 8}" y="12" fill="#0b1f5c" font-style="italic">${esc(o.ylab || d.cx.doi)}</text><text x="${xe - 4}" y="${y0 + 32}" text-anchor="end" fill="#0b1f5c" font-style="italic">${esc(o.xlab || d.cx.t)}</text>`;
    return SV(xe + 8, y0 + 40, b); };
  /* ---------- các bước lời giải dùng chung ---------- */
  const cfTxt = d => d.cf.map((x, i) => `$${IV(d.u[i], d.u[i + 1])}$: ${x}`).join("; ");
  const stN = d => S(`Cỡ mẫu $n = ${d.f.join(" + ")} = ${d.n}$.`, `Cỡ mẫu $n = m_1 + m_2 + \\dots + m_k$ (tổng các tần số).`, `Cộng tất cả các số ở hàng (cột) tần số của bảng.`,
    [`Các tần số: ${d.f.join("; ")}.`, `Cộng lần lượt: $n = ${d.f.join(" + ")} = ${d.n}$.`]);
  const stR = d => S(`$R = ${DX(d.u[d.k])} - ${DX(d.u[0])} = ${DX(d.R)}$ (${d.cx.dv}).`,
    `Khoảng biến thiên của mẫu số liệu ghép nhóm $[a_1; a_2), \\dots, [a_k; a_{k+1})$ là $R = a_{k+1} - a_1$.`,
    `Lấy đầu mút phải của nhóm cuối trừ đầu mút trái của nhóm đầu.`,
    [`Nhóm đầu là $${IV(d.u[0], d.u[1])}$, đầu mút trái $a_1 = ${DX(d.u[0])}$.`, `Nhóm cuối là $${IV(d.u[d.k - 1], d.u[d.k])}$, đầu mút phải $a_{${d.k + 1}} = ${DX(d.u[d.k])}$.`, `$R = ${DX(d.u[d.k])} - ${DX(d.u[0])} = ${DX(d.R)}$.`],
    `Lỗi hay gặp: lấy hiệu hai giá trị đại diện hoặc hai đầu mút trái – sai công thức của SGK.`);
  const QN = p => p === 2 ? "Q_2" : "Q_" + p, QV = p => p === 1 ? "\\dfrac{n}{4}" : p === 2 ? "\\dfrac{n}{2}" : "\\dfrac{3n}{4}", QW = p => ["", "thứ nhất", "thứ hai (trung vị)", "thứ ba"][p];
  const stQ = (d, p, dg) => { const q = QQ(d, p); const dgt = dg == null ? dd(q.v) : dg;
    return S(`$${QV(p)} = ${DX(q.pos)}$, nhóm chứa $${QN(p)}$ là $${IV(q.lo, q.hi)}$; $${QN(p)} = ${DX(q.lo)} + \\dfrac{${DX(q.pos)} - ${q.C}}{${q.m}}\\cdot ${DX(q.h)} ${AX(q.v, dgt)}$.`,
      `Tứ phân vị ${QW(p)}: $${QN(p)} = a_p + \\dfrac{${QV(p).replace("\\dfrac", "\\frac")} - C}{m_p}\\cdot(a_{p+1} - a_p)$, trong đó $[a_p; a_{p+1})$ là nhóm chứa $${QN(p)}$ (nhóm đầu tiên có tần số tích luỹ $\\ge ${QV(p).replace("\\dfrac", "\\frac")}$), $m_p$ là tần số của nhóm đó, $C$ là tổng tần số các nhóm đứng trước nó.`,
      `Tính $${QV(p)}$, lập tần số tích luỹ để tìm nhóm chứa $${QN(p)}$, rồi thay số vào công thức.`,
      [`$${QV(p)} = ${p === 1 ? `\\dfrac{${d.n}}{4}` : p === 2 ? `\\dfrac{${d.n}}{2}` : `\\dfrac{3\\cdot ${d.n}}{4}`} = ${DX(q.pos)}$.`, `Tần số tích luỹ: ${cfTxt(d)}.`,
       `Nhóm đầu tiên có tần số tích luỹ $\\ge ${DX(q.pos)}$ là $${IV(q.lo, q.hi)}$ nên $a_p = ${DX(q.lo)}$, $m_p = ${q.m}$, độ dài nhóm $${DX(q.h)}$, $C = ${q.C}$.`,
       `$${QN(p)} = ${DX(q.lo)} + \\dfrac{${DX(q.pos)} - ${q.C}}{${q.m}}\\cdot ${DX(q.h)} = ${DX(q.lo)} + \\dfrac{${DX(cl(q.pos - q.C))}\\cdot ${DX(q.h)}}{${q.m}} ${AX(q.v, Math.max(dgt, 2))}$.`],
      `Lỗi hay gặp: lấy $C$ là tần số tích luỹ của chính nhóm chứa $${QN(p)}$ (phải là tổng các nhóm đứng TRƯỚC nhóm đó).`); };
  const xsTxt = d => d.c.map((x, i) => `$x_{${i + 1}} = ${DX(x)}$`).join("; ");
  const sfx = (d, sq) => d.f.map((m, i) => `${m}\\cdot ${DX(d.c[i])}${sq ? "^2" : ""}`).join(" + ");
  const stMean = (d, dg) => { const g = dg == null ? Math.max(2, dd(d.mean)) : dg;
    return S(`Giá trị đại diện ${xsTxt(d)}; $\\bar x = \\dfrac{${DX(d.S1)}}{${d.n}} ${AX(d.mean, g)}$.`,
      `Số trung bình của mẫu ghép nhóm là $\\bar x = \\dfrac{m_1x_1 + \\dots + m_kx_k}{n}$, với $x_i = \\dfrac{a_i + a_{i+1}}{2}$ là giá trị đại diện (trung điểm) của nhóm thứ $i$.`,
      `Tính trung điểm từng nhóm, nhân với tần số tương ứng, cộng lại rồi chia cho cỡ mẫu $n = ${d.n}$.`,
      [`Giá trị đại diện: ${xsTxt(d)}.`, `$m_1x_1 + \\dots + m_kx_k = ${sfx(d)} = ${DX(d.S1)}$.`, `$\\bar x = \\dfrac{${DX(d.S1)}}{${d.n}} ${AX(d.mean, g)}$.`],
      `Lỗi hay gặp: nhân tần số với đầu mút nhóm thay vì với giá trị đại diện.`); };
  const stVar = (d, dg) => { const g = dg == null ? dd(d.v) : dg;
    return S(`$s^2 = \\dfrac{${DX(d.S2)}}{${d.n}} - \\left(\\dfrac{${DX(d.S1)}}{${d.n}}\\right)^2 ${AX(d.v, g)}$.`,
      `Phương sai của mẫu ghép nhóm là $s^2 = \\dfrac{1}{n}\\sum m_i(x_i - \\bar x)^2$, hay dạng rút gọn $s^2 = \\dfrac{m_1x_1^2 + \\dots + m_kx_k^2}{n} - \\bar x^2$.`,
      `Dùng dạng rút gọn: tính tổng $m_ix_i^2$, chia cho $n$, rồi trừ bình phương số trung bình (để $\\bar x$ ở dạng phân số cho khỏi sai số).`,
      [`$m_1x_1^2 + \\dots + m_kx_k^2 = ${sfx(d, 1)} = ${DX(d.S2)}$.`, `$\\bar x = \\dfrac{${DX(d.S1)}}{${d.n}}$.`,
       `$s^2 = \\dfrac{${DX(d.S2)}}{${d.n}} - \\left(\\dfrac{${DX(d.S1)}}{${d.n}}\\right)^2 ${AX(d.v, Math.max(g, 3))}$.`],
      `Lỗi hay gặp: quên trừ $\\bar x^2$, hoặc chia cho $n - 1$ (SGK chia cho $n$).`); };
  const stSd = (d, dg) => { const g = dg == null ? dd(d.sd) : dg;
    return S(`$s = \\sqrt{s^2} ${AX(d.sd, g)}$.`, `Độ lệch chuẩn là căn bậc hai số học của phương sai: $s = \\sqrt{s^2}$.`, `Lấy căn của phương sai vừa tính (dùng giá trị chưa làm tròn).`,
      [`$s = \\sqrt{${DX(rnd(d.v, 4))}\\ldots} ${AX(d.sd, g)}$.`], `Mẹo nhớ: làm tròn ở bước cuối cùng, không làm tròn phương sai trước khi lấy căn.`); };
  const MAU = [];
  const add = (lv, bai, dang, nguon, f) => MAU.push({ lv, bai, dang, nguon, f: r => { for (let t = 0; t < 400; t++) { const q = f(r); if (q) return q; } throw new Error("không sinh được bản hợp lệ"); } });
  const B9 = "Bài 9. Khoảng biến thiên và khoảng tứ phân vị", B10 = "Bài 10. Phương sai và độ lệch chuẩn", BT = "Bài tập cuối chương III";
  const D10 = k => `Phát triển từ "10 đề ôn tập cuối học kì 1 Toán 12 năm 2026–2027 theo cấu trúc mới" (toanmath.com) – Đề số ${k}`;
  const DC = "Phát triển từ đề cương ôn tập cuối học kì 1 Toán 12 năm học 2026–2027 (toanmath.com)";
  const TN = "Phát triển từ đề thi tốt nghiệp THPT 2026 môn Toán – Câu 12 (mã đề 0101)";
  const SG9 = "Phát triển từ dạng toán SGK Toán 12 KNTT – Bài 9", SG10 = "Phát triển từ dạng toán SGK Toán 12 KNTT – Bài 10", SGT = "Phát triển từ dạng toán SGK Toán 12 KNTT – Bài tập cuối chương III";
  // gói dữ liệu cho kiểm độc lập
  const CD = (d, extra) => Object.assign({ u: d.u, f: d.f }, extra || {});
  const nm = cx => cx.t.split(" (")[0].toLowerCase();
  const cap = s => s.charAt(0).toUpperCase() + s.slice(1);
  const NA = (v, g) => { g = g == null ? dd(v) : g; if (!isFinite(v) || tie(v, g)) return null; const a = AS(v, g); return okA(a) ? { a, g, w: LT(g), tx: AX(v, g) } : null; };
  const MCN = (v, cands, g, pos) => ({ a: OPT(AS(v, g)), d: DN(v, cands, g, pos).map(OPT) });
  const LOPS = ["12A1", "12A2", "12A3", "12A4", "12A5", "12A6", "12B", "12C", "12D", "12E"];
  const two = r => { const s = SH(r, LOPS); return [s[0], s[1]]; };
  const stG = (d, p) => { const q = QQ(d, p);
    return S(`$${QV(p)} = ${DX(q.pos)}$; nhóm đầu tiên có tần số tích luỹ $\\ge ${DX(q.pos)}$ là $${IV(q.lo, q.hi)}$.`, `Nhóm chứa $${QN(p)}$ là nhóm đầu tiên (từ trái sang phải) có tần số tích luỹ lớn hơn hoặc bằng $${QV(p)}$.`,
      `Tính $${QV(p)}$, lập tần số tích luỹ rồi dò từ nhóm đầu.`, [`$${QV(p)} = ${DX(q.pos)}$ (với $n = ${d.n}$).`, `Tần số tích luỹ: ${cfTxt(d)}.`,
        q.i ? `Nhóm liền trước có tần số tích luỹ $${q.C} < ${DX(q.pos)}$, còn nhóm $${IV(q.lo, q.hi)}$ có $${d.cf[q.i]} \\ge ${DX(q.pos)}$ nên nhóm chứa $${QN(p)}$ là $${IV(q.lo, q.hi)}$.` : `Ngay nhóm đầu đã có tần số tích luỹ $${d.cf[0]} \\ge ${DX(q.pos)}$ nên nhóm chứa $${QN(p)}$ là $${IV(q.lo, q.hi)}$.`],
      `Lỗi hay gặp: chọn nhóm có tần số lớn nhất – đó là nhóm chứa mốt, không phải nhóm chứa $${QN(p)}$.`); };
  const obj = cx => cx.doi.replace(/^Số /, "");
  const u2 = dv => /^[a-z]+$/.test(dv) ? dv + "²" : "(" + dv + ")²";

  const stDQ = (d, g) => { const q1 = QQ(d, 1).v, q3 = QQ(d, 3).v, D = q3 - q1;
    return S(`$\\Delta_Q = Q_3 - Q_1 ${AX(D, g)}$.`, `Khoảng tứ phân vị $\\Delta_Q = Q_3 - Q_1$.`, `Trừ hai giá trị vừa tính (dùng giá trị chưa làm tròn, chỉ làm tròn kết quả cuối).`,
      [`$\\Delta_Q = Q_3 - Q_1 \\approx ${DX(rnd(q3, 4))} - ${DX(rnd(q1, 4))} ${AX(D, g)}$.`], `Lỗi hay gặp: làm tròn $Q_1$, $Q_3$ quá sớm làm lệch chữ số cuối.`); };
  const D2 = (r, o = {}) => { const d = mk(r, o), f2 = o.f2 || gF(r, d.k, o.lo || 2, o.hi || 14), e = ST(d.u, f2); e.cx = d.cx; e.h = d.h; return [d, e]; };
  const PCX = { t: "Lợi nhuận (%)", dv: "%", doi: "Số tháng", ds: n => `lợi nhuận hằng tháng của một quỹ đầu tư trong ${n} tháng`, a0: [-6, -4], h: [2, 3] };
  /* ======================= CẢNH GIỚI 1 – NHẬN BIẾT ======================= */
  add(1, B9, "Khoảng biến thiên của mẫu số liệu ghép nhóm", D10(6), r => {
    const d = mk(r, { k: [4, 6] }); const o = MCN(d.R, [d.R - d.h, d.u[d.k], d.R + d.h, d.c[d.k - 1]], 2);
    return { t: "mc", q: `Cho mẫu số liệu ghép nhóm về ${d.cx.ds(d.n)} như bảng sau. Khoảng biến thiên của mẫu số liệu ghép nhóm này là`, ...o, fig: TB(d),
      gy: `Lấy đầu mút phải của nhóm cuối trừ đầu mút trái của nhóm đầu.`, c: CD(d, { k: "R" }),
      lg: LG(`Khoảng biến thiên của mẫu ghép nhóm chỉ phụ thuộc hai đầu mút ngoài cùng của bảng.`, [stR(d)], `Khoảng biến thiên là $R = ${DX(d.R)}$ (${d.cx.dv}). Chọn $${DX(d.R)}$.`) };
  });
  add(1, B9, "Cỡ mẫu của mẫu số liệu ghép nhóm", D10(1) + " (Phần II, Câu 4)", r => {
    const d = mk(r, { k: [4, 6], hi: 16 });
    return { t: "num", q: `Cho mẫu số liệu ghép nhóm về ${nm(d.cx)} như bảng sau. Cỡ mẫu của mẫu số liệu ghép nhóm này bằng bao nhiêu?`, a: String(d.n), fig: TB(d),
      gy: `Cỡ mẫu là tổng tất cả các tần số.`, c: CD(d, { k: "n" }),
      lg: LG(`Cỡ mẫu $n$ là tổng các tần số (không phải số nhóm).`, [stN(d)], `Cỡ mẫu $n = ${d.n}$.`) };
  });
  add(1, B10, "Giá trị đại diện của một nhóm", SG10, r => {
    const cx = P(r, CTX), h = P(r, cx.h), a = cl(P(r, cx.a0) + R(r, 0, 5) * h), b = cl(a + h), x = cl((a + b) / 2), o = MCN(x, [a, b, h, cl(x + h)], 2);
    return { t: "mc", q: `Trong mẫu số liệu ghép nhóm về ${nm(cx)} (đơn vị: ${cx.dv}), giá trị đại diện của nhóm $${IV(a, b)}$ là`, ...o,
      gy: `Giá trị đại diện của nhóm là trung điểm của nhóm.`, c: { k: "mid", lo: a, hi: b },
      lg: LG(`Giá trị đại diện của nhóm $[a_i; a_{i+1})$ là trung điểm $x_i = \\dfrac{a_i + a_{i+1}}{2}$.`, [
        S(`$x = \\dfrac{${DX(a)} + ${DX(b)}}{2} = ${DX(x)}$.`, `Giá trị đại diện $x_i = \\dfrac{a_i + a_{i+1}}{2}$.`, `Cộng hai đầu mút của nhóm rồi chia đôi.`,
          [`Hai đầu mút: $${DX(a)}$ và $${DX(b)}$.`, `Tổng: $${DX(a)} + ${DX(b)} = ${DX(cl(a + b))}$.`, `Chia 2: $${DX(cl(a + b))} : 2 = ${DX(x)}$.`], `Lỗi hay gặp: lấy độ dài nhóm $${DX(h)}$ hoặc lấy một đầu mút làm giá trị đại diện.`)],
        `Giá trị đại diện của nhóm là $${DX(x)}$. Chọn $${DX(x)}$.`) };
  });
  add(1, B9, "Khoảng tứ phân vị khi biết Q1, Q3", D10(9) + " (Câu 11)", r => {
    const q1 = cl(R(r, 150, 700) / 10), D = cl(R(r, 20, 160) / 10), q3 = cl(q1 + D), q2 = cl(q1 + R(r, 5, Math.round(D * 10) - 5) / 10);
    return { t: "num", q: `Xét mẫu số liệu ghép nhóm có tứ phân vị thứ nhất, thứ hai, thứ ba lần lượt là $${DX(q1)}$; $${DX(q2)}$; $${DX(q3)}$. Khoảng tứ phân vị của mẫu số liệu ghép nhóm đó bằng bao nhiêu?`, a: AS(D, 1),
      gy: `Khoảng tứ phân vị là hiệu $Q_3 - Q_1$; không dùng $Q_2$.`, c: { k: "dq_given", q1, q2, q3 },
      lg: LG(`Khoảng tứ phân vị chỉ dùng $Q_1$ và $Q_3$.`, [
        S(`$\\Delta_Q = Q_3 - Q_1 = ${DX(q3)} - ${DX(q1)} = ${DX(D)}$.`, `Khoảng tứ phân vị $\\Delta_Q = Q_3 - Q_1$.`, `Nhận diện $Q_1 = ${DX(q1)}$ (số đầu), $Q_3 = ${DX(q3)}$ (số cuối); $Q_2 = ${DX(q2)}$ là trung vị, không dùng.`,
          [`$Q_3 = ${DX(q3)}$, $Q_1 = ${DX(q1)}$.`, `$\\Delta_Q = ${DX(q3)} - ${DX(q1)} = ${DX(D)}$.`], `Lỗi hay gặp: lấy $Q_3 - Q_2$ hoặc $Q_2 - Q_1$.`)],
        `Khoảng tứ phân vị bằng $${DX(D)}$.`) };
  });
  add(1, B10, "Độ lệch chuẩn khi biết phương sai", DC + " (Câu 98)", r => {
    const s = P(r, [0, 1]) ? cl(R(r, 3, 39) / 10) : R(r, 4, 40), v = cl(s * s), cx = P(r, CTX);
    if (Number.isInteger(s) && s % 10 === 0) return null;
    return { t: "num", q: `Một mẫu số liệu ghép nhóm về ${nm(cx)} (đơn vị: ${cx.dv}) có phương sai bằng $${DX(v)}$. Độ lệch chuẩn của mẫu số liệu đó bằng bao nhiêu?`, a: String(s),
      gy: `Độ lệch chuẩn là căn bậc hai của phương sai.`, c: { k: "sd_from_var", v },
      lg: LG(`Độ lệch chuẩn $s = \\sqrt{s^2}$.`, [
        S(`$s = \\sqrt{${DX(v)}} = ${DX(s)}$.`, `Độ lệch chuẩn là căn bậc hai số học của phương sai: $s = \\sqrt{s^2}$.`, `Thay $s^2 = ${DX(v)}$ rồi khai căn.`,
          [`$s^2 = ${DX(v)}$.`, `Vì $${DX(s)}^2 = ${DX(v)}$ nên $s = \\sqrt{${DX(v)}} = ${DX(s)}$.`], `Lỗi hay gặp: chia đôi phương sai thay vì khai căn.`)],
        `Độ lệch chuẩn bằng $${DX(s)}$ (${cx.dv}).`) };
  });
  add(1, B9, "Nhận biết khoảng biến thiên đúng – sai", D10(9) + " (Phần II)", r => {
    const d = mk(r, { k: [4, 6] }); const cand = [d.R, d.R, cl(d.R - d.h), cl(d.c[d.k - 1] - d.c[0]), d.u[d.k]]; const cv = P(r, cand), ok = Math.abs(cv - d.R) < 1e-9;
    if (!ok && Math.abs(cv - d.R) < 1e-9) return null;
    return { t: "tf", q: `Cho mẫu số liệu ghép nhóm về ${d.cx.ds(d.n)} như bảng sau. Khẳng định: "Khoảng biến thiên của mẫu số liệu ghép nhóm này bằng $${DX(cv)}$ (${d.cx.dv})."`, a: ok, fig: TB(d),
      gy: `Tính $R = a_{k+1} - a_1$ rồi so sánh với số trong khẳng định.`, c: CD(d, { k: "tfR", cv }),
      lg: LG(`Tính đúng khoảng biến thiên rồi so với giá trị khẳng định $${DX(cv)}$.`, [stR(d)], `$R = ${DX(d.R)}$ nên khẳng định ${ok ? "ĐÚNG" : "SAI"}.`) };
  });
  add(1, B9, "Tần số tích luỹ của một nhóm", SG9, r => {
    const d = mk(r, { k: [4, 6] }), j = R(r, 1, d.k - 1);
    return { t: "num", q: `Cho mẫu số liệu ghép nhóm về ${nm(d.cx)} như bảng sau. Tần số tích luỹ của nhóm $${IV(d.u[j], d.u[j + 1])}$ bằng bao nhiêu?`, a: String(d.cf[j]), fig: TB(d),
      gy: `Tần số tích luỹ của một nhóm = tổng tần số của nhóm đó và tất cả các nhóm đứng trước.`, c: CD(d, { k: "cf", j }),
      lg: LG(`Cộng dồn tần số từ nhóm đầu đến hết nhóm $${IV(d.u[j], d.u[j + 1])}$.`, [
        S(`$cf = ${d.f.slice(0, j + 1).join(" + ")} = ${d.cf[j]}$.`, `Tần số tích luỹ của nhóm thứ $i$: $cf_i = m_1 + m_2 + \\dots + m_i$.`, `Nhóm $${IV(d.u[j], d.u[j + 1])}$ là nhóm thứ ${j + 1}; cộng ${j + 1} tần số đầu tiên.`,
          [`Các tần số từ nhóm 1 đến nhóm ${j + 1}: ${d.f.slice(0, j + 1).join("; ")}.`, `Cộng lại: $${d.f.slice(0, j + 1).join(" + ")} = ${d.cf[j]}$.`], `Lỗi hay gặp: chỉ đọc tần số của riêng nhóm đó ($${d.f[j]}$).`)],
        `Tần số tích luỹ của nhóm $${IV(d.u[j], d.u[j + 1])}$ là $${d.cf[j]}$.`) };
  });
  add(1, B9, "Công thức khoảng biến thiên (kéo thả)", SG9, r => {
    const d = mk(r, { k: [4, 6] }); const sl = [DT(d.u[d.k]), DT(d.u[0]), DT(d.R)]; const ex = uniq("", [DT(d.u[d.k - 1]), DT(d.u[1]), DT(d.c[d.k - 1]), DT(cl(d.R - d.h))]).filter(x => !sl.includes(x)).slice(0, 2);
    if (new Set(sl).size < 3 || ex.length < 2) return null;
    return { t: "fill", q: `Cho mẫu số liệu ghép nhóm về ${nm(d.cx)} như bảng sau. Kéo số thích hợp vào ô trống: khoảng biến thiên $R =$ [[1]] $-$ [[2]] $=$ [[3]].`, slots: sl, extra: ex, fig: TB(d),
      gy: `Số bị trừ là đầu mút phải nhóm cuối, số trừ là đầu mút trái nhóm đầu.`, c: CD(d, { k: "fillR" }),
      lg: LG(`Áp dụng $R = a_{k+1} - a_1$.`, [stR(d)], `$R = ${DX(d.u[d.k])} - ${DX(d.u[0])} = ${DX(d.R)}$.`) };
  });
  const PT = ["khoảng biến thiên", "khoảng tứ phân vị", "phương sai", "độ lệch chuẩn"], TT = ["số trung bình", "trung vị", "mốt", "tứ phân vị thứ nhất", "tứ phân vị thứ ba", "cỡ mẫu", "tần số lớn nhất"];
  add(1, B9, "Nhận biết số đặc trưng đo độ phân tán", D10(1) + " (Câu 11)", r => {
    const cx = P(r, CTX), a = P(r, PT), d = SH(r, TT).slice(0, 3), n = R(r, 30, 90);
    return { t: "mc", q: `Để đo mức độ phân tán của mẫu số liệu ghép nhóm về ${cx.ds(n)}, ta có thể dùng số đặc trưng nào sau đây?`, a: cap(a), d: d.map(cap),
      gy: `Các số đo độ phân tán: khoảng biến thiên, khoảng tứ phân vị, phương sai, độ lệch chuẩn.`, c: { k: "concept1", a, d },
      lg: LG(`Phân biệt nhóm số đo xu thế trung tâm (trung bình, trung vị, mốt, tứ phân vị) với nhóm số đo độ phân tán.`, [
        S(`${cap(a)} là số đo độ phân tán; ${d.join(", ")} thì không.`, `SGK Toán 12 KNTT (Chương III): các số đặc trưng đo mức độ phân tán của mẫu ghép nhóm gồm khoảng biến thiên $R$, khoảng tứ phân vị $\\Delta_Q$, phương sai $s^2$, độ lệch chuẩn $s$.`,
          `Dò từng phương án xem có thuộc 4 số đo trên không.`, [`${cap(a)}: thuộc nhóm đo độ phân tán.`, ...d.map(x => `${cap(x)}: ${x === "cỡ mẫu" || x === "tần số lớn nhất" ? "chỉ là số lượng, không đo độ phân tán" : "đo xu thế trung tâm hoặc vị trí, không đo độ phân tán"}.`)],
          `Lỗi hay gặp: nhầm tứ phân vị $Q_1$, $Q_3$ (chỉ vị trí) với khoảng tứ phân vị $\\Delta_Q = Q_3 - Q_1$ (đo độ phân tán).`)],
        `Chọn ${a}.`) };
  });
  add(1, B9, "So sánh khoảng biến thiên (sắp xếp)", SG9, r => {
    const cls = SH(r, LOPS).slice(0, 4), h = P(r, [5, 10]), a1 = cls.map(() => R(r, 0, 2) * h), kk = SH(r, [3, 4, 5, 6, 7, 8]).slice(0, 4), Rv = kk.map(k => k * h);
    const L = cls.map((nm2, i) => ({ nm: nm2, a: a1[i], b: a1[i] + Rv[i] })), tang = P(r, [0, 1]); const srt = L.slice().sort((x, y) => tang ? (x.b - x.a) - (y.b - y.a) : (y.b - y.a) - (x.b - x.a));
    return { t: "order", q: `Điểm thi (thang 100) của 4 lớp được ghép nhóm với độ dài nhóm ${h}. ${L.map(x => `Lớp ${x.nm}: nhóm đầu $${IV(x.a, x.a + h)}$, nhóm cuối $${IV(x.b - h, x.b)}$`).join("; ")}. Sắp xếp các lớp theo khoảng biến thiên ${tang ? "tăng dần" : "giảm dần"}.`,
      items: srt.map(x => "Lớp " + x.nm), gy: `Khoảng biến thiên = đầu mút phải nhóm cuối − đầu mút trái nhóm đầu.`, c: { k: "ordR", L, tang },
      lg: LG(`Tính khoảng biến thiên của từng lớp rồi sắp xếp.`, [
        S(L.map(x => `$R_{${x.nm}} = ${x.b} - ${x.a} = ${x.b - x.a}$`).join("; ") + ".", `$R = a_{k+1} - a_1$.`, `Với mỗi lớp lấy đầu mút phải nhóm cuối trừ đầu mút trái nhóm đầu.`, L.map(x => `Lớp ${x.nm}: $${x.b} - ${x.a} = ${x.b - x.a}$.`)),
        S(`Thứ tự ${tang ? "tăng" : "giảm"} dần: ${srt.map(x => x.nm).join(", ")}.`, `So sánh các số tự nhiên.`, `Xếp các giá trị $R$ vừa tính.`, [srt.map(x => x.b - x.a).join(tang ? " < " : " > ") + "."])],
        `Thứ tự: ${srt.map(x => "Lớp " + x.nm).join(" → ")}.`) };
  });
  /* ======================= CẢNH GIỚI 2 – NHẬN BIẾT ======================= */
  add(2, B10, "Số trung bình của mẫu số liệu ghép nhóm", D10(1) + " (Phần II, Câu 4)", r => {
    const d = mk(r, { k: 4, hi: 12 }), A = NA(d.mean); if (!A) return null;
    return { t: "num", q: `Cho mẫu số liệu ghép nhóm về ${d.cx.ds(d.n)} như bảng sau. Tính số trung bình của mẫu số liệu ghép nhóm này (làm tròn kết quả đến ${A.w}).`, a: A.a, fig: TB(d),
      gy: `Nhân tần số với giá trị đại diện (trung điểm) của nhóm, cộng lại rồi chia cho cỡ mẫu.`, c: CD(d, { k: "mean" }),
      lg: LG(`Số trung bình của mẫu ghép nhóm tính qua giá trị đại diện của từng nhóm.`, [stN(d), stMean(d, A.g)], `Số trung bình $\\bar x ${A.tx}$ (${d.cx.dv}).`) };
  });
  add(2, B9, "Nhóm chứa tứ phân vị thứ nhất (đúng – sai)", D10(3), r => {
    const d = mk(r, { k: [5, 6] }), q = QQ(d, 1); if (!q.ok) return null; const j = Math.min(d.k - 1, Math.max(0, q.i + P(r, [0, 0, -1, 1]))), ok = j === q.i;
    return { t: "tf", q: `Cho mẫu số liệu ghép nhóm về ${d.cx.ds(d.n)} như bảng sau. Khẳng định: "Nhóm chứa tứ phân vị thứ nhất $Q_1$ là nhóm $${IV(d.u[j], d.u[j + 1])}$."`, a: ok, fig: TB(d),
      gy: `Tính $\\frac n4$ rồi tìm nhóm đầu tiên có tần số tích luỹ $\\ge \\frac n4$.`, c: CD(d, { k: "tfG1", j }),
      lg: LG(`Tìm nhóm chứa $Q_1$ bằng tần số tích luỹ rồi so với nhóm trong khẳng định.`, [stN(d), stG(d, 1)], `Nhóm chứa $Q_1$ là $${IV(q.lo, q.hi)}$ nên khẳng định ${ok ? "ĐÚNG" : "SAI"}.`) };
  });
  add(2, B9, "Nhóm chứa tứ phân vị thứ ba", D10(4) + "; " + TN.replace("Phát triển từ ", ""), r => {
    const d = mk(r, { k: [5, 6] }), q = QQ(d, 3); if (!q.ok) return null; const oth = SH(r, d.f.map((_, i) => i).filter(i => i !== q.i)).slice(0, 3);
    return { t: "mc", q: `Cho mẫu số liệu ghép nhóm về ${d.cx.ds(d.n)} như bảng sau. Nhóm chứa tứ phân vị thứ ba của mẫu số liệu là`, a: M(IV(q.lo, q.hi)), d: oth.map(i => M(IV(d.u[i], d.u[i + 1]))), fig: TB(d),
      gy: `Tính $\\frac{3n}{4}$ rồi tìm nhóm đầu tiên có tần số tích luỹ $\\ge \\frac{3n}{4}$.`, c: CD(d, { k: "mcG3" }),
      lg: LG(`Nhóm chứa $Q_3$ xác định bằng tần số tích luỹ, không phải nhóm có tần số lớn nhất.`, [stN(d), stG(d, 3)], `Nhóm chứa $Q_3$ là $${IV(q.lo, q.hi)}$. Chọn $${IV(q.lo, q.hi)}$.`) };
  });
  add(2, B9, "Nhận biết biểu thức tính Q1", SG9, r => {
    const d = mk(r, { k: [5, 6] }), q = QQ(d, 1); if (!q.ok) return null; const fz = (a, b, c2) => `${DX(a)} + \\dfrac{${DX(q.pos)} - ${b}}{${c2}}\\cdot ${DX(q.h)}`;
    const ops = [fz(q.lo, q.C, q.m), fz(q.lo, q.C + q.m, q.m), fz(q.hi, q.C, q.m), fz(q.lo, q.C, d.n)]; if (new Set(ops).size < 4 || q.m === d.n) return null;
    return { t: "mc", q: `Cho mẫu số liệu ghép nhóm về ${nm(d.cx)} như bảng sau. Tứ phân vị thứ nhất $Q_1$ của mẫu số liệu được tính bởi biểu thức nào?`, a: M(ops[0]), d: ops.slice(1).map(M), fig: TB(d),
      gy: `$Q_1 = a_p + \\frac{\\frac n4 - C}{m_p}(a_{p+1} - a_p)$ với $C$ là tổng tần số các nhóm TRƯỚC nhóm chứa $Q_1$.`, c: CD(d, { k: "mcQ1expr" }),
      lg: LG(`Xác định nhóm chứa $Q_1$ rồi nhận diện đúng từng số trong công thức.`, [stN(d), stG(d, 1),
        S(`$a_p = ${DX(q.lo)}$, $C = ${q.C}$, $m_p = ${q.m}$, độ dài nhóm $${DX(q.h)}$.`, `$Q_1 = a_p + \\dfrac{\\frac n4 - C}{m_p}\\cdot(a_{p+1} - a_p)$.`, `Đọc các số của nhóm chứa $Q_1$ trên bảng.`,
          [`$a_p$ là đầu mút TRÁI của nhóm chứa $Q_1$: $${DX(q.lo)}$.`, `$C$ là tổng tần số các nhóm đứng trước: $${q.C}$ (không phải $${q.C + q.m}$).`, `$m_p$ là tần số của chính nhóm đó: $${q.m}$ (không phải cỡ mẫu $${d.n}$).`, `Biểu thức đúng: $${ops[0]}$.`])],
        `Chọn $Q_1 = ${ops[0]}$.`) };
  });
  add(2, B10, "Phương sai theo định nghĩa (tổng bình phương độ lệch)", SG10, r => {
    const n = P(r, [20, 25, 40, 50, 80, 100]), Sm = R(r, 40, 900), v = cl(Sm / n); if (!okA(String(v)) || Number.isInteger(v)) return null; const cx = P(r, CTX);
    return { t: "num", q: `Một mẫu số liệu ghép nhóm về ${nm(cx)} có cỡ mẫu $n = ${n}$, các giá trị đại diện $x_i$, tần số $m_i$ và số trung bình $\\bar x$ thoả mãn $m_1(x_1 - \\bar x)^2 + m_2(x_2 - \\bar x)^2 + \\dots + m_k(x_k - \\bar x)^2 = ${Sm}$. Phương sai của mẫu số liệu bằng bao nhiêu?`, a: String(v),
      gy: `Phương sai là trung bình cộng của các bình phương độ lệch: chia tổng cho $n$.`, c: { k: "var_def", n, Sm },
      lg: LG(`Dùng đúng định nghĩa phương sai của mẫu ghép nhóm.`, [
        S(`$s^2 = \\dfrac{${Sm}}{${n}} = ${DX(v)}$.`, `$s^2 = \\dfrac{m_1(x_1 - \\bar x)^2 + \\dots + m_k(x_k - \\bar x)^2}{n}$.`, `Tử số đề đã cho bằng $${Sm}$, mẫu số là cỡ mẫu $n = ${n}$.`,
          [`Tử số: $${Sm}$.`, `Chia cho $n = ${n}$: $${Sm} : ${n} = ${DX(v)}$.`], `Lỗi hay gặp: chia cho $n - 1 = ${n - 1}$ hoặc khai căn (đó là độ lệch chuẩn).`)],
        `Phương sai $s^2 = ${DX(v)}$.`) };
  });
  add(2, B10, "Giá trị đại diện của các nhóm (kéo thả)", SG10, r => {
    const d = mk(r, { k: [4, 6] }), [i, j] = SH(r, d.f.map((_, t) => t)).slice(0, 2).sort((a, b) => a - b); const sl = [DT(d.c[i]), DT(d.c[j])];
    const ex = uniq("", [DT(d.u[i]), DT(d.u[i + 1]), DT(d.u[j + 1]), DT(d.h)]).filter(x => !sl.includes(x)).slice(0, 3); if (ex.length < 3) return null;
    return { t: "fill", q: `Cho mẫu số liệu ghép nhóm về ${nm(d.cx)} như bảng sau. Giá trị đại diện của nhóm $${IV(d.u[i], d.u[i + 1])}$ là [[1]], của nhóm $${IV(d.u[j], d.u[j + 1])}$ là [[2]].`, slots: sl, extra: ex, fig: TB(d),
      gy: `Giá trị đại diện = (đầu mút trái + đầu mút phải) : 2.`, c: CD(d, { k: "fillMid", i, j }),
      lg: LG(`Giá trị đại diện của nhóm là trung điểm của nhóm.`, [
        S(`$x = \\dfrac{${DX(d.u[i])} + ${DX(d.u[i + 1])}}{2} = ${DX(d.c[i])}$; $\\ x' = \\dfrac{${DX(d.u[j])} + ${DX(d.u[j + 1])}}{2} = ${DX(d.c[j])}$.`, `$x_i = \\dfrac{a_i + a_{i+1}}{2}$.`, `Áp dụng cho từng nhóm được hỏi.`,
          [`Nhóm $${IV(d.u[i], d.u[i + 1])}$: $(${DX(d.u[i])} + ${DX(d.u[i + 1])}) : 2 = ${DX(d.c[i])}$.`, `Nhóm $${IV(d.u[j], d.u[j + 1])}$: $(${DX(d.u[j])} + ${DX(d.u[j + 1])}) : 2 = ${DX(d.c[j])}$.`])],
        `Hai ô lần lượt là $${DX(d.c[i])}$ và $${DX(d.c[j])}$.`) };
  });
  add(2, B10, "Dùng độ lệch chuẩn so sánh độ đồng đều", D10(1) + " (Câu 12)", r => {
    const [A, B] = two(r), sa = cl(R(r, 8, 40) / 10), sb = cl(R(r, 8, 40) / 10); if (sa === sb) return null; const X = sa < sb ? A : B, Y = sa < sb ? B : A, mon = P(r, ["Toán", "Ngữ văn", "Tiếng Anh", "Vật lí", "Hoá học", "Lịch sử"]);
    return { t: "mc", q: `Điểm kiểm tra môn ${mon} của lớp ${A} và lớp ${B} (cùng một đề) được ghép nhóm; độ lệch chuẩn tương ứng là $s_{${A}} = ${DX(sa)}$ và $s_{${B}} = ${DX(sb)}$. Khẳng định nào sau đây đúng?`,
      a: `Điểm của lớp ${X} đồng đều hơn lớp ${Y}`, d: [`Điểm của lớp ${Y} đồng đều hơn lớp ${X}`, `Điểm của lớp ${X} phân tán hơn lớp ${Y}`, `Độ phân tán điểm của hai lớp như nhau`],
      gy: `Độ lệch chuẩn càng nhỏ thì số liệu càng tập trung (càng đồng đều).`, c: { k: "cmpS", A, B, sa, sb },
      lg: LG(`Độ lệch chuẩn đo mức độ phân tán quanh số trung bình: nhỏ hơn thì đồng đều hơn.`, [
        S(`$${DX(Math.min(sa, sb))} < ${DX(Math.max(sa, sb))}$ nên lớp ${X} ít phân tán hơn.`, `Ý nghĩa: độ lệch chuẩn (phương sai) càng lớn thì các giá trị càng phân tán (cách xa số trung bình).`, `So sánh hai độ lệch chuẩn.`,
          [`$s_{${X}} = ${DX(Math.min(sa, sb))}$, $s_{${Y}} = ${DX(Math.max(sa, sb))}$.`, `$s_{${X}} < s_{${Y}}$ nên điểm lớp ${X} tập trung hơn quanh trung bình, tức là đồng đều hơn.`])],
        `Chọn: Điểm của lớp ${X} đồng đều hơn lớp ${Y}.`) };
  });
  add(2, B9, "Tứ phân vị thứ hai (trung vị) của mẫu ghép nhóm", TN, r => {
    const d = mk(r, { k: [5, 6] }), q = QQ(d, 2), A = NA(q.v); if (!q.ok || !A) return null;
    return { t: "num", q: `Cho mẫu số liệu ghép nhóm về ${d.cx.ds(d.n)} như bảng sau. Tính tứ phân vị thứ hai $Q_2$ (trung vị) của mẫu số liệu (làm tròn kết quả đến ${A.w}).`, a: A.a, fig: TB(d),
      gy: `$Q_2$ tính như $Q_1$ nhưng thay $\\frac n4$ bằng $\\frac n2$.`, c: CD(d, { k: "Q2" }),
      lg: LG(`Tìm nhóm chứa $Q_2$ bằng tần số tích luỹ rồi dùng công thức nội suy.`, [stN(d), stQ(d, 2, A.g)], `$Q_2 ${A.tx}$ (${d.cx.dv}).`) };
  });
  add(2, B10, "Sắp xếp theo độ đồng đều (độ lệch chuẩn)", SG10, r => {
    const cls = SH(r, LOPS).slice(0, 4), s = SH(r, Array.from({ length: 30 }, (_, i) => cl((i + 8) / 10))).slice(0, 4), L = cls.map((x, i) => ({ nm: x, s: s[i] })), tang = P(r, [0, 1]);
    const srt = L.slice().sort((x, y) => tang ? y.s - x.s : x.s - y.s);
    return { t: "order", q: `Độ lệch chuẩn của điểm kiểm tra (đã ghép nhóm) của 4 lớp: ${L.map(x => `lớp ${x.nm}: $${DX(x.s)}$`).join("; ")}. Sắp xếp các lớp theo mức độ đồng đều của điểm ${tang ? "tăng dần (kém đồng đều nhất trước)" : "giảm dần (đồng đều nhất trước)"}.`,
      items: srt.map(x => "Lớp " + x.nm), gy: `Đồng đều hơn nghĩa là độ lệch chuẩn nhỏ hơn.`, c: { k: "ordS", L, tang },
      lg: LG(`Mức độ đồng đều ngược chiều với độ lệch chuẩn.`, [
        S(`Đồng đều ${tang ? "tăng" : "giảm"} dần nghĩa là $s$ ${tang ? "giảm" : "tăng"} dần: ${srt.map(x => DX(x.s)).join(tang ? " > " : " < ")}.`, `Độ lệch chuẩn càng nhỏ thì số liệu càng đồng đều.`, `Sắp các độ lệch chuẩn rồi đọc tên lớp.`,
          [`Các độ lệch chuẩn: ${L.map(x => `${x.nm}: ${DT(x.s)}`).join("; ")}.`, `Xếp $s$ ${tang ? "từ lớn đến nhỏ" : "từ nhỏ đến lớn"}: ${srt.map(x => `${x.nm} (${DT(x.s)})`).join(", ")}.`])],
        `Thứ tự: ${srt.map(x => "Lớp " + x.nm).join(" → ")}.`) };
  });
  add(2, B10, "Quan hệ phương sai – độ lệch chuẩn (đúng – sai)", DC + " (Câu 98)", r => {
    const s = P(r, [0, 1]) ? cl(R(r, 3, 39) / 10) : R(r, 4, 30), v = cl(s * s), cx = P(r, CTX), ty = P(r, [0, 1]), tr = P(r, [0, 1]);
    let st, ok; if (ty === 0) { const cv = tr ? s : cl(v / 2); ok = cv === s; st = `Mẫu số liệu ghép nhóm về ${nm(cx)} có phương sai $s^2 = ${DX(v)}$ thì độ lệch chuẩn bằng $${DX(cv)}$.`; }
    else { const cv = tr ? v : cl(2 * s); ok = cv === v; st = `Mẫu số liệu ghép nhóm về ${nm(cx)} có độ lệch chuẩn $s = ${DX(s)}$ thì phương sai bằng $${DX(cv)}$.`; }
    if (cl(v / 2) === s || cl(2 * s) === v) return null;
    return { t: "tf", q: `Khẳng định: "${st}"`, a: ok, gy: `$s^2$ là bình phương của $s$; $s$ là căn bậc hai của $s^2$.`, c: { k: "tfSV", s, ty, st },
      lg: LG(`Dùng quan hệ $s = \\sqrt{s^2}$, tức $s^2 = s \\cdot s$.`, [
        S(ty ? `$s^2 = ${DX(s)}^2 = ${DX(v)}$.` : `$s = \\sqrt{${DX(v)}} = ${DX(s)}$.`, `Độ lệch chuẩn là căn bậc hai số học của phương sai.`, ty ? `Bình phương độ lệch chuẩn.` : `Khai căn phương sai.`,
          [ty ? `$${DX(s)} \\cdot ${DX(s)} = ${DX(v)}$.` : `$${DX(s)}^2 = ${DX(v)}$ nên $\\sqrt{${DX(v)}} = ${DX(s)}$.`, `So với số trong khẳng định: ${ok ? "trùng khớp" : "không khớp"}.`])],
        `Khẳng định ${ok ? "ĐÚNG" : "SAI"}.`) };
  });
  /* ======================= CẢNH GIỚI 3 – NHẬN BIẾT ======================= */
  add(3, B9, "Tính tứ phân vị thứ nhất", D10(3), r => {
    const d = mk(r, { k: [5, 6] }), q = QQ(d, 1), A = NA(q.v); if (!q.ok || !A) return null;
    return { t: "num", q: `Cho mẫu số liệu ghép nhóm về ${d.cx.ds(d.n)} như bảng sau. Tính tứ phân vị thứ nhất $Q_1$ của mẫu số liệu (làm tròn kết quả đến ${A.w}).`, a: A.a, fig: TB(d),
      gy: `Tìm nhóm chứa $Q_1$ (tần số tích luỹ đầu tiên $\\ge \\frac n4$) rồi thay vào công thức.`, c: CD(d, { k: "Q1" }),
      lg: LG(`Dùng công thức nội suy tứ phân vị của mẫu ghép nhóm.`, [stN(d), stQ(d, 1, A.g)], `$Q_1 ${A.tx}$ (${d.cx.dv}).`) };
  });
  add(3, B9, "Tính tứ phân vị thứ ba", D10(4), r => {
    const d = mk(r, { k: [5, 6] }), q = QQ(d, 3), A = NA(q.v); if (!q.ok || !A) return null;
    return { t: "num", q: `Cho mẫu số liệu ghép nhóm về ${d.cx.ds(d.n)} như bảng sau. Tính tứ phân vị thứ ba $Q_3$ của mẫu số liệu (làm tròn kết quả đến ${A.w}).`, a: A.a, fig: TB(d),
      gy: `Tìm nhóm chứa $Q_3$ (tần số tích luỹ đầu tiên $\\ge \\frac{3n}{4}$) rồi thay vào công thức.`, c: CD(d, { k: "Q3" }),
      lg: LG(`Dùng công thức nội suy tứ phân vị của mẫu ghép nhóm.`, [stN(d), stQ(d, 3, A.g)], `$Q_3 ${A.tx}$ (${d.cx.dv}).`) };
  });
  add(3, B9, "Khoảng biến thiên đọc từ biểu đồ cột ghép nhóm", D10(6) + " (Phần II)", r => {
    const d = mk(r, { k: [4, 6] });
    return { t: "num", q: `Biểu đồ dưới đây biểu diễn mẫu số liệu ghép nhóm về ${d.cx.ds(d.n)}. Khoảng biến thiên của mẫu số liệu ghép nhóm bằng bao nhiêu?`, a: AS(d.R, 2), fig: HIST(d),
      gy: `Trên trục ngang: lấy đầu mút phải của cột cuối trừ đầu mút trái của cột đầu.`, c: CD(d, { k: "Rh" }),
      lg: LG(`Mỗi cột là một nhóm; hai mốc ngoài cùng trên trục ngang là $a_1$ và $a_{k+1}$.`, [stR(d)], `Khoảng biến thiên $R = ${DX(d.R)}$ (${d.cx.dv}).`) };
  });
  add(3, B10, "Số trung bình đọc từ biểu đồ cột ghép nhóm", D10(6), r => {
    const d = mk(r, { k: [4, 5], hi: 12 }), g = Math.max(1, dd(d.mean)); if (tie(d.mean, g)) return null; const uw = sum(d.c) / d.k;
    const o = MCN(d.mean, [d.mean - d.h / 2, d.mean + d.h / 2, uw, d.S1 / d.k], g);
    return { t: "mc", q: `Biểu đồ dưới đây biểu diễn mẫu số liệu ghép nhóm về ${d.cx.ds(d.n)}. Số trung bình của mẫu số liệu ghép nhóm (làm tròn đến ${LT(g)}) là`, ...o, fig: HIST(d),
      gy: `Đọc tần số trên đỉnh cột, giá trị đại diện là trung điểm mỗi cột.`, c: CD(d, { k: "meanH" }),
      lg: LG(`Chuyển biểu đồ thành bảng tần số ghép nhóm rồi tính số trung bình.`, [stN(d), stMean(d, g)], `$\\bar x ${AX(d.mean, g)}$. Chọn $${DX(rnd(d.mean, g))}$.`) };
  });
  const TFB = [[1, "Khoảng tứ phân vị ít bị ảnh hưởng bởi các giá trị bất thường hơn khoảng biến thiên."], [1, "Khoảng tứ phân vị đo mức độ phân tán của khoảng 50% số liệu nằm ở giữa mẫu."],
    [1, "Khoảng tứ phân vị không lớn hơn khoảng biến thiên."], [1, "Độ lệch chuẩn càng lớn thì số liệu càng phân tán quanh số trung bình."], [1, "Phương sai của mẫu số liệu luôn là một số không âm."],
    [1, "Độ lệch chuẩn có cùng đơn vị đo với số liệu."], [0, "Khoảng biến thiên luôn nhỏ hơn khoảng tứ phân vị."], [0, "Khoảng biến thiên ít bị ảnh hưởng bởi các giá trị bất thường hơn khoảng tứ phân vị."],
    [0, "Độ lệch chuẩn càng nhỏ thì số liệu càng phân tán."], [0, "Phương sai có cùng đơn vị đo với số liệu."], [0, "Khoảng tứ phân vị bằng tổng của tứ phân vị thứ ba và tứ phân vị thứ nhất."], [0, "Độ lệch chuẩn bằng bình phương của phương sai."]];
  const WHY = ["$\\Delta_Q$ chỉ dùng $Q_1$, $Q_3$ (vùng giữa), không dùng hai đầu mút ngoài cùng nên ít chịu ảnh hưởng của giá trị bất thường.", "$\\Delta_Q = Q_3 - Q_1$ là độ dài khoảng chứa khoảng 50% số liệu ở giữa.",
    "$a_1 \\le Q_1 \\le Q_3 \\le a_{k+1}$ nên $Q_3 - Q_1 \\le a_{k+1} - a_1$.", "Theo ý nghĩa SGK: $s$ lớn thì các giá trị cách xa trung bình nhiều.", "$s^2$ là trung bình của các bình phương nên $s^2 \\ge 0$.",
    "$s = \\sqrt{s^2}$ nên $s$ có cùng đơn vị với số liệu.", "Ngược lại: $\\Delta_Q \\le R$.", "Ngược lại: $R$ dùng hai đầu mút ngoài cùng nên rất nhạy với giá trị bất thường.",
    "Ngược lại: $s$ nhỏ thì số liệu tập trung.", "Phương sai có đơn vị là bình phương đơn vị của số liệu.", "$\\Delta_Q = Q_3 - Q_1$ là HIỆU, không phải tổng.", "Ngược lại: $s = \\sqrt{s^2}$, tức phương sai là bình phương của độ lệch chuẩn."];
  add(3, B9, "Ý nghĩa các số đặc trưng đo độ phân tán (đúng – sai)", D10(5) + " (Câu 11)", r => {
    const i = R(r, 0, TFB.length - 1), cx = P(r, CTX), n = R(r, 30, 120);
    return { t: "tf", q: `Xét mẫu số liệu ghép nhóm về ${cx.ds(n)}. Khẳng định: "${TFB[i][1]}"`, a: !!TFB[i][0], gy: `Nhớ: $\\Delta_Q = Q_3 - Q_1 \\le R$; $s = \\sqrt{s^2}$; $s$ lớn thì phân tán nhiều.`, c: { k: "tfConcept", st: TFB[i][1] },
      lg: LG(`Đối chiếu khẳng định với ý nghĩa các số đặc trưng trong SGK.`, [
        S(WHY[i], `$R = a_{k+1} - a_1$; $\\Delta_Q = Q_3 - Q_1$; $s^2 = \\dfrac{1}{n}\\sum m_i(x_i - \\bar x)^2$; $s = \\sqrt{s^2}$.`, `Xem khẳng định nói về số đặc trưng nào, rồi đối chiếu định nghĩa và ý nghĩa của nó.`, [WHY[i], `Vậy khẳng định ${TFB[i][0] ? "đúng" : "sai"}.`])],
        `Khẳng định ${TFB[i][0] ? "ĐÚNG" : "SAI"}.`) };
  });
  add(3, B9, "Các số trong công thức Q1 (kéo thả)", SG9, r => {
    const d = mk(r, { k: [5, 6] }), q = QQ(d, 1); if (!q.ok || q.i === 0) return null; const sl = [DT(q.lo), String(q.m), String(q.C)];
    const ex = uniq("", [DT(q.hi), String(q.C + q.m), String(d.n), String(d.f[q.i + 1] || d.f[q.i - 1])]).filter(x => !sl.includes(x)).slice(0, 3); if (new Set(sl).size < 3 || ex.length < 3) return null;
    return { t: "fill", q: `Cho mẫu số liệu ghép nhóm về ${nm(d.cx)} như bảng sau. Khi tính $Q_1$ theo công thức $Q_1 = a_p + \\dfrac{\\frac{n}{4} - C}{m_p}(a_{p+1} - a_p)$ thì $a_p =$ [[1]], $m_p =$ [[2]] và $C =$ [[3]].`, slots: sl, extra: ex, fig: TB(d),
      gy: `Tìm nhóm chứa $Q_1$ trước; $C$ là tổng tần số các nhóm đứng trước nhóm đó.`, c: CD(d, { k: "fillQ1" }),
      lg: LG(`Xác định nhóm chứa $Q_1$ rồi đọc các số cần thiết.`, [stN(d), stG(d, 1),
        S(`$a_p = ${DX(q.lo)}$, $m_p = ${q.m}$, $C = ${d.f.slice(0, q.i).join(" + ")} = ${q.C}$.`, `$a_p$: đầu mút trái nhóm chứa $Q_1$; $m_p$: tần số nhóm đó; $C$: tổng tần số các nhóm đứng trước.`, `Đọc trên bảng.`,
          [`Nhóm chứa $Q_1$: $${IV(q.lo, q.hi)}$ nên $a_p = ${DX(q.lo)}$.`, `Tần số của nhóm này: $m_p = ${q.m}$.`, `Các nhóm đứng trước có tần số ${d.f.slice(0, q.i).join("; ")} nên $C = ${q.C}$.`])],
        `Ba ô lần lượt là $${DX(q.lo)}$; $${q.m}$; $${q.C}$.`) };
  });
  add(3, B9, "Đọc số lượng từ bảng tần số ghép nhóm", SG9, r => {
    const d = mk(r, { k: [4, 6] }), j = R(r, 1, d.k - 1), up = P(r, [0, 1]), v = up ? sum(d.f.slice(j)) : sum(d.f.slice(0, j)), ids = up ? d.f.map((_, i) => i).slice(j) : d.f.map((_, i) => i).slice(0, j);
    return { t: "num", q: `Cho mẫu số liệu ghép nhóm về ${d.cx.ds(d.n)} như bảng sau. Có bao nhiêu ${obj(d.cx)} có ${nm(d.cx)} ${up ? `từ ${DT(d.u[j])} ${d.cx.dv} trở lên` : `dưới ${DT(d.u[j])} ${d.cx.dv}`}?`, a: String(v), fig: TB(d),
      gy: `Nhóm $[a; b)$ gồm các giá trị từ $a$ đến dưới $b$.`, c: CD(d, { k: "cnt", j, up }),
      lg: LG(`Chọn đúng các nhóm thoả mãn rồi cộng tần số.`, [
        S(`Các nhóm ${ids.map(i => `$${IV(d.u[i], d.u[i + 1])}$`).join(", ")}; tổng $${ids.map(i => d.f[i]).join(" + ")} = ${v}$.`, `Nhóm $[a_i; a_{i+1})$ chứa các giá trị $x$ với $a_i \\le x < a_{i+1}$.`,
          up ? `"Từ ${DT(d.u[j])} trở lên" là $x \\ge ${DX(d.u[j])}$: lấy các nhóm có đầu mút trái $\\ge ${DX(d.u[j])}$.` : `"Dưới ${DT(d.u[j])}" là $x < ${DX(d.u[j])}$: lấy các nhóm có đầu mút phải $\\le ${DX(d.u[j])}$.`,
          [`Các nhóm thoả mãn: ${ids.map(i => `$${IV(d.u[i], d.u[i + 1])}$ (${d.f[i]})`).join("; ")}.`, `Cộng: $${ids.map(i => d.f[i]).join(" + ")} = ${v}$.`])],
        `Có ${v} ${obj(d.cx)}.`) };
  });
  add(3, B9, "Khoảng biến thiên khi biết số nhóm và độ dài nhóm", SG9, r => {
    const cx = P(r, CTX), h = P(r, cx.h), a = P(r, cx.a0), k = R(r, 4, 9), Rv = cl(k * h);
    return { t: "num", q: `Một mẫu số liệu về ${nm(cx)} (đơn vị: ${cx.dv}) được ghép thành ${k} nhóm có cùng độ dài, nhóm đầu tiên là $${IV(a, cl(a + h))}$. Khoảng biến thiên của mẫu số liệu ghép nhóm bằng bao nhiêu?`, a: AS(Rv, 2),
      gy: `Các nhóm nối tiếp nhau, mỗi nhóm dài ${DT(h)}; tìm đầu mút phải của nhóm cuối.`, c: { k: "Rkh", a, h, kk: k },
      lg: LG(`$R$ = độ dài của cả dải ${k} nhóm liền nhau.`, [
        S(`Nhóm cuối là $${IV(cl(a + (k - 1) * h), cl(a + k * h))}$.`, `Các nhóm $[a_1; a_2), [a_2; a_3), \\dots$ cùng độ dài $h$ thì $a_{i+1} = a_1 + i\\cdot h$.`, `Độ dài nhóm $h = ${DX(h)}$, $a_1 = ${DX(a)}$.`,
          [`$a_{${k + 1}} = ${DX(a)} + ${k}\\cdot ${DX(h)} = ${DX(cl(a + k * h))}$.`]),
        S(`$R = ${DX(cl(a + k * h))} - ${DX(a)} = ${DX(Rv)}$.`, `$R = a_{k+1} - a_1$.`, `Thay hai đầu mút ngoài cùng.`, [`$R = ${DX(cl(a + k * h))} - ${DX(a)} = ${k}\\cdot ${DX(h)} = ${DX(Rv)}$.`], `Mẹo nhớ: nhóm đều thì $R = k\\cdot h$.`)],
        `Khoảng biến thiên $R = ${DX(Rv)}$ (${cx.dv}).`) };
  });
  add(3, B9, "So sánh khoảng tứ phân vị (sắp xếp)", SG9, r => {
    const cls = SH(r, LOPS).slice(0, 4), dq = SH(r, Array.from({ length: 60 }, (_, i) => cl(1.5 + i * 0.3))).slice(0, 4), L = cls.map((x, i) => { const q1 = cl(R(r, 300, 650) / 10); return { nm: x, q1, q3: cl(q1 + dq[i]) }; }), tang = P(r, [0, 1]);
    const srt = L.slice().sort((x, y) => tang ? (x.q3 - x.q1) - (y.q3 - y.q1) : (y.q3 - y.q1) - (x.q3 - x.q1));
    return { t: "order", q: `Tứ phân vị thứ nhất và thứ ba của điểm (thang 100) ở 4 lớp: ${L.map(x => `lớp ${x.nm}: $Q_1 = ${DX(x.q1)}$, $Q_3 = ${DX(x.q3)}$`).join("; ")}. Sắp xếp các lớp theo khoảng tứ phân vị ${tang ? "tăng dần" : "giảm dần"}.`,
      items: srt.map(x => "Lớp " + x.nm), gy: `Tính $\\Delta_Q = Q_3 - Q_1$ cho từng lớp.`, c: { k: "ordDQ", L, tang },
      lg: LG(`Tính khoảng tứ phân vị của từng lớp rồi sắp xếp.`, [
        S(L.map(x => `$\\Delta_{${x.nm}} = ${DX(cl(x.q3 - x.q1))}$`).join("; ") + ".", `$\\Delta_Q = Q_3 - Q_1$.`, `Lấy $Q_3$ trừ $Q_1$ của mỗi lớp.`, L.map(x => `Lớp ${x.nm}: $${DX(x.q3)} - ${DX(x.q1)} = ${DX(cl(x.q3 - x.q1))}$.`)),
        S(`Thứ tự ${tang ? "tăng" : "giảm"} dần: ${srt.map(x => x.nm).join(", ")}.`, `So sánh số thập phân.`, `Xếp các giá trị $\\Delta_Q$.`, [srt.map(x => DX(cl(x.q3 - x.q1))).map(M).join(tang ? " < " : " > ") + "."])],
        `Thứ tự: ${srt.map(x => "Lớp " + x.nm).join(" → ")}.`) };
  });
  add(3, B10, "Đơn vị và giá trị của phương sai", SG10, r => {
    const cx = P(r, CTX), s = cl(R(r, 3, 49) / 10); if (s === 2 || s === 1) return null; const v = cl(s * s), U = u2(cx.dv);
    return { t: "mc", q: `Một mẫu số liệu ghép nhóm về ${nm(cx)} (đơn vị: ${cx.dv}) có độ lệch chuẩn $s = ${DX(s)}$ ${cx.dv}. Phương sai của mẫu số liệu là`,
      a: `$${DX(v)}$ ${U}`, d: [`$${DX(v)}$ ${cx.dv}`, `$${DX(cl(2 * s))}$ ${U}`, `$${DX(s)}$ ${U}`],
      gy: `$s^2 = s \\cdot s$ và đơn vị của phương sai là bình phương đơn vị của số liệu.`, c: { k: "unitV", s, dv: cx.dv },
      lg: LG(`Phương sai là bình phương của độ lệch chuẩn – cả giá trị lẫn đơn vị.`, [
        S(`$s^2 = ${DX(s)}^2 = ${DX(v)}$, đơn vị ${U}.`, `$s = \\sqrt{s^2}$ nên $s^2 = s^2$ (bình phương); số liệu đo bằng ${cx.dv} thì $s$ đo bằng ${cx.dv}, $s^2$ đo bằng ${U}.`, `Bình phương số đo và bình phương đơn vị.`,
          [`$${DX(s)} \\cdot ${DX(s)} = ${DX(v)}$.`, `Đơn vị: ${U}.`], `Lỗi hay gặp: nhân đôi $s$ (được $${DX(cl(2 * s))}$) hoặc giữ nguyên đơn vị ${cx.dv}.`)],
        `Chọn $${DX(v)}$ ${U}.`) };
  });
  /* ======================= CẢNH GIỚI 4 – THÔNG HIỂU ======================= */
  add(4, B9, "Tính khoảng tứ phân vị", D10(2) + " (Phần III)", r => {
    const d = mk(r, { k: [5, 6] }); if (!Qok(d)) return null; const D = QQ(d, 3).v - QQ(d, 1).v, A = NA(D); if (!A) return null;
    return { t: "num", q: `Cho mẫu số liệu ghép nhóm về ${d.cx.ds(d.n)} như bảng sau. Tính khoảng tứ phân vị của mẫu số liệu (làm tròn kết quả đến ${A.w}).`, a: A.a, fig: TB(d),
      gy: `Tính $Q_1$ và $Q_3$ bằng công thức nội suy rồi lấy $Q_3 - Q_1$.`, c: CD(d, { k: "DQ" }),
      lg: LG(`$\\Delta_Q = Q_3 - Q_1$: cần tính lần lượt $Q_1$, $Q_3$.`, [stN(d), stQ(d, 1, 4), stQ(d, 3, 4), stDQ(d, A.g)], `Khoảng tứ phân vị $\\Delta_Q ${A.tx}$ (${d.cx.dv}).`) };
  });
  add(4, B10, "Tính phương sai của mẫu số liệu ghép nhóm", D10(6) + " (Phần I)", r => {
    const d = mk(r, { k: 4, hi: 12 }), A = NA(d.v); if (!A) return null;
    return { t: "num", q: `Cho mẫu số liệu ghép nhóm về ${d.cx.ds(d.n)} như bảng sau. Tính phương sai của mẫu số liệu ghép nhóm (làm tròn kết quả đến ${A.w}).`, a: A.a, fig: TB(d),
      gy: `$s^2 = \\frac{1}{n}\\sum m_ix_i^2 - \\bar x^2$, với $x_i$ là trung điểm các nhóm.`, c: CD(d, { k: "VAR" }),
      lg: LG(`Tính giá trị đại diện, số trung bình, rồi phương sai theo công thức rút gọn.`, [stN(d), stMean(d, 4), stVar(d, A.g)], `Phương sai $s^2 ${A.tx}$.`) };
  });
  add(4, B10, "Tính độ lệch chuẩn của mẫu số liệu ghép nhóm", D10(9) + " (Phần II)", r => {
    const d = mk(r, { k: [4, 5], hi: 12 }), A = NA(d.sd); if (!A) return null;
    return { t: "num", q: `Cho mẫu số liệu ghép nhóm về ${d.cx.ds(d.n)} như bảng sau. Tính độ lệch chuẩn của mẫu số liệu ghép nhóm (làm tròn kết quả đến ${A.w}).`, a: A.a, fig: TB(d),
      gy: `Tính phương sai trước rồi khai căn.`, c: CD(d, { k: "SD" }),
      lg: LG(`Độ lệch chuẩn là căn bậc hai của phương sai.`, [stN(d), stMean(d, 4), stVar(d, 4), stSd(d, A.g)], `Độ lệch chuẩn $s ${A.tx}$ (${d.cx.dv}).`) };
  });
  add(4, B10, "Kiểm tra giá trị phương sai (đúng – sai)", D10(1) + " (Phần II, Câu 4d)", r => {
    const d = mk(r, { k: [4, 5], hi: 12 }), g = Math.max(1, dd(d.v)); if (tie(d.v, g) || d.n < 3) return null; const ty = R(r, 0, 3);
    const cv = rnd([d.v, d.v * d.n / (d.n - 1), d.sd, d.v][ty], g); const ok = cv === rnd(d.v, g); if (!ok && Math.abs(cv - rnd(d.v, g)) < 1e-9) return null; if (!okA(String(cv))) return null;
    return { t: "tf", q: `Cho mẫu số liệu ghép nhóm về ${d.cx.ds(d.n)} như bảng sau. Khẳng định: "Phương sai của mẫu số liệu ghép nhóm (làm tròn đến ${LT(g)}) bằng $${DX(cv)}$."`, a: ok, fig: TB(d),
      gy: `Tự tính $s^2$ (chia cho $n$, có trừ $\\bar x^2$) rồi so sánh.`, c: CD(d, { k: "tfVAR", cv }),
      lg: LG(`Tính phương sai rồi so với số trong khẳng định.`, [stN(d), stMean(d, 4), stVar(d, g)], `$s^2 ${AX(d.v, g)}$ nên khẳng định ${ok ? "ĐÚNG" : "SAI"}.`) };
  });
  add(4, B10, "Phương sai khi cộng cùng một số vào mọi giá trị", DC + " (Câu 97)", r => {
    const V = cl(R(r, 15, 250) / 10), c = R(r, 2, 15), cx = P(r, CTX); const ops = [V, cl(V + c), cl(V + c * c), cl(V * c)]; if (new Set(ops).size < 4) return null;
    return { t: "mc", q: `Mẫu số liệu ghép nhóm về ${nm(cx)} có phương sai $s^2 = ${DX(V)}$. Nếu cộng thêm $${c}$ vào mọi giá trị của mẫu (mọi nhóm cùng dịch sang phải $${c}$ đơn vị) thì phương sai của mẫu mới bằng`, a: M(DX(V)), d: ops.slice(1).map(x => M(DX(x))),
      gy: `Cộng cùng một số thì mọi giá trị và số trung bình cùng tăng, độ lệch $x_i - \\bar x$ không đổi.`, c: { k: "shiftV", V, cc: c },
      lg: LG(`Phương sai chỉ phụ thuộc các độ lệch $x_i - \\bar x$.`, [
        S(`$y_i - \\bar y = (x_i + ${c}) - (\\bar x + ${c}) = x_i - \\bar x$.`, `$s^2 = \\dfrac{1}{n}\\sum m_i(x_i - \\bar x)^2$.`, `Giá trị đại diện mới $y_i = x_i + ${c}$, số trung bình mới $\\bar y = \\bar x + ${c}$.`,
          [`$\\bar y = \\dfrac{1}{n}\\sum m_i(x_i + ${c}) = \\bar x + ${c}$.`, `$y_i - \\bar y = x_i - \\bar x$ với mọi $i$.`]),
        S(`$s_y^2 = s_x^2 = ${DX(V)}$.`, `Thay vào công thức phương sai.`, `Các độ lệch không đổi nên tổng bình phương không đổi.`, [`$s_y^2 = \\dfrac{1}{n}\\sum m_i(y_i - \\bar y)^2 = \\dfrac{1}{n}\\sum m_i(x_i - \\bar x)^2 = ${DX(V)}$.`], `Lỗi hay gặp: cộng $${c}$ hoặc $${c * c}$ vào phương sai.`)],
        `Chọn $${DX(V)}$.`) };
  });
  add(4, B9, "Nhóm chứa Q1 và nhóm chứa Q3 (kéo thả)", D10(3) + "; " + D10(8), r => {
    const d = mk(r, { k: [5, 6] }), a = QQ(d, 1), b = QQ(d, 3); if (!a.ok || !b.ok || a.i === b.i) return null;
    const sl = [IT(a.lo, a.hi), IT(b.lo, b.hi)], ex = d.f.map((_, i) => IT(d.u[i], d.u[i + 1])).filter(x => !sl.includes(x)).slice(0, 3);
    return { t: "fill", q: `Cho mẫu số liệu ghép nhóm về ${d.cx.ds(d.n)} như bảng sau. Nhóm chứa tứ phân vị thứ nhất là [[1]]; nhóm chứa tứ phân vị thứ ba là [[2]].`, slots: sl, extra: ex, fig: TB(d),
      gy: `Dò tần số tích luỹ: nhóm đầu tiên đạt $\\frac n4$ và nhóm đầu tiên đạt $\\frac{3n}{4}$.`, c: CD(d, { k: "fillG13" }),
      lg: LG(`Dùng tần số tích luỹ để tìm hai nhóm.`, [stN(d), stG(d, 1), stG(d, 3)], `Nhóm chứa $Q_1$ là $${IV(a.lo, a.hi)}$, nhóm chứa $Q_3$ là $${IV(b.lo, b.hi)}$.`) };
  });
  add(4, B9, "So sánh R, ΔQ, s, s² của một mẫu (sắp xếp)", SG9 + "; " + SG10, r => {
    const a1 = R(r, 0, 6) * 5, Rv = R(r, 6, 14) * 5, q1 = cl(a1 + R(r, 30, Rv * 3) / 10), dq = cl(R(r, 40, 200) / 10), q3 = cl(q1 + dq), s = cl(R(r, 25, 95) / 10), v = cl(s * s);
    if (q3 >= a1 + Rv - 1) return null; const L = [["$R$", Rv], ["$\\Delta_Q$", dq], ["$s$", s], ["$s^2$", v]]; if (new Set(L.map(x => x[1])).size < 4) return null; const srt = L.slice().sort((x, y) => x[1] - y[1]);
    return { t: "order", q: `Một mẫu số liệu ghép nhóm có nhóm đầu $${IV(a1, a1 + 5)}$, nhóm cuối $${IV(a1 + Rv - 5, a1 + Rv)}$, $Q_1 = ${DX(q1)}$, $Q_3 = ${DX(q3)}$ và phương sai $s^2 = ${DX(v)}$. Sắp xếp các số đặc trưng sau theo thứ tự tăng dần.`,
      items: srt.map(x => x[0]), gy: `Tính $R = a_{k+1} - a_1$, $\\Delta_Q = Q_3 - Q_1$, $s = \\sqrt{s^2}$ rồi so sánh.`, c: { k: "ord4", a1, b: a1 + Rv, q1, q3, v },
      lg: LG(`Tính đủ bốn số rồi sắp xếp.`, [
        S(`$R = ${a1 + Rv} - ${a1} = ${Rv}$; $\\Delta_Q = ${DX(q3)} - ${DX(q1)} = ${DX(dq)}$; $s = \\sqrt{${DX(v)}} = ${DX(s)}$.`, `$R = a_{k+1} - a_1$; $\\Delta_Q = Q_3 - Q_1$; $s = \\sqrt{s^2}$.`, `Thay số từng công thức.`,
          [`$R = ${a1 + Rv} - ${a1} = ${Rv}$.`, `$\\Delta_Q = ${DX(q3)} - ${DX(q1)} = ${DX(dq)}$.`, `$s = \\sqrt{${DX(v)}} = ${DX(s)}$; $s^2 = ${DX(v)}$.`]),
        S(`Tăng dần: ${srt.map(x => DX(x[1])).map(M).join(" < ")}.`, `So sánh số thập phân.`, `Xếp bốn giá trị.`, [srt.map(x => `${x[0]} $= ${DX(x[1])}$`).join("; ") + "."])],
        `Thứ tự: ${srt.map(x => x[0]).join(" → ")}.`) };
  });
  add(4, B9, "So sánh độ đồng đều bằng khoảng tứ phân vị", DC + " (Phần II)", r => {
    const [X, Y] = two(r), [d, e] = D2(r, { k: [5, 6], pool: CTX.filter(c => c.doi === "Số học sinh") }); if (!Qok(d) || !Qok(e)) return null; const DA = QQ(d, 3).v - QQ(d, 1).v, DB = QQ(e, 3).v - QQ(e, 1).v; if (Math.abs(DA - DB) < 0.1) return null;
    const W2 = DA < DB ? X : Y, L2 = DA < DB ? Y : X;
    return { t: "mc", q: `Bảng sau cho mẫu số liệu ghép nhóm về ${nm(d.cx)} của lớp ${X} và lớp ${Y}. Dựa vào khoảng tứ phân vị, khẳng định nào đúng?`, a: `${nm(d.cx) === "điểm" ? "Điểm" : cap(nm(d.cx))} của lớp ${W2} đồng đều hơn`,
      d: [`${cap(nm(d.cx))} của lớp ${L2} đồng đều hơn`, `Hai lớp đồng đều như nhau`, `Không so sánh được vì hai lớp có cỡ mẫu khác nhau`].map(x => x),
      fig: TB(d, { ser: [{ lab: "Lớp " + X, v: d.f }, { lab: "Lớp " + Y, v: e.f }] }), gy: `Tính $\\Delta_Q$ của từng lớp; $\\Delta_Q$ nhỏ hơn thì 50% số liệu ở giữa tập trung hơn.`, c: { k: "cmpDQ", u: d.u, f: d.f, f2: e.f, X, Y },
      lg: LG(`Tính khoảng tứ phân vị của mỗi lớp rồi so sánh.`, [
        S(`Lớp ${X}: $\\Delta_Q \\approx ${DX(rnd(DA, 2))}$.`, `$\\Delta_Q = Q_3 - Q_1$ với $Q_1, Q_3$ tính bằng công thức nội suy.`, `Tính $Q_1$, $Q_3$ của lớp ${X} (cỡ mẫu $${d.n}$).`, [`$Q_1 \\approx ${DX(rnd(QQ(d, 1).v, 3))}$ (nhóm $${IV(QQ(d, 1).lo, QQ(d, 1).hi)}$).`, `$Q_3 \\approx ${DX(rnd(QQ(d, 3).v, 3))}$ (nhóm $${IV(QQ(d, 3).lo, QQ(d, 3).hi)}$).`, `$\\Delta_Q \\approx ${DX(rnd(DA, 2))}$.`]),
        S(`Lớp ${Y}: $\\Delta_Q \\approx ${DX(rnd(DB, 2))}$.`, `Như trên.`, `Tính $Q_1$, $Q_3$ của lớp ${Y} (cỡ mẫu $${e.n}$).`, [`$Q_1 \\approx ${DX(rnd(QQ(e, 1).v, 3))}$ (nhóm $${IV(QQ(e, 1).lo, QQ(e, 1).hi)}$).`, `$Q_3 \\approx ${DX(rnd(QQ(e, 3).v, 3))}$ (nhóm $${IV(QQ(e, 3).lo, QQ(e, 3).hi)}$).`, `$\\Delta_Q \\approx ${DX(rnd(DB, 2))}$.`]),
        S(`Lớp ${W2} có $\\Delta_Q$ nhỏ hơn nên đồng đều hơn.`, `$\\Delta_Q$ càng nhỏ thì nửa giữa của mẫu càng tập trung.`, `So sánh hai giá trị (cỡ mẫu khác nhau vẫn so sánh được).`, [`$${DX(rnd(Math.min(DA, DB), 2))} < ${DX(rnd(Math.max(DA, DB), 2))}$.`])],
        `Chọn: ${cap(nm(d.cx))} của lớp ${W2} đồng đều hơn.`) };
  });
  add(4, B10, "Số trung bình từ bảng tần số tương đối", SG10, r => {
    const cx = P(r, CTX), k = R(r, 4, 5); let p; do { p = Array.from({ length: k }, () => R(r, 1, 8) * 5); } while (sum(p) !== 100);
    const d = mk(r, { cx, k, f: p }), A = NA(d.mean); if (!A) return null;
    return { t: "num", q: `Bảng sau cho tần số tương đối (%) của mẫu số liệu ghép nhóm về ${nm(cx)}. Tính số trung bình của mẫu (làm tròn kết quả đến ${A.w}).`, a: A.a, fig: TB(d, { lab: "Tần số tương đối (%)" }),
      gy: `$\\bar x = \\frac{p_1x_1 + \\dots + p_kx_k}{100}$ với $p_i$ là tỉ lệ phần trăm.`, c: CD(d, { k: "meanP" }),
      lg: LG(`Tần số tương đối $p_i\\%$ thay cho $\\frac{m_i}{n}$ nên coi như cỡ mẫu bằng 100.`, [stMean(d, A.g)], `Số trung bình $\\bar x ${A.tx}$ (${cx.dv}).`) };
  });
  add(4, B9, "Kiểm tra giá trị khoảng tứ phân vị (đúng – sai)", D10(5) + " (Phần II, Câu 4d)", r => {
    const d = mk(r, { k: [5, 6] }); if (!Qok(d)) return null; const D = QQ(d, 3).v - QQ(d, 1).v, g = 2; if (tie(D, g)) return null; const ty = R(r, 0, 3);
    const cv = rnd([D, D, QQ(d, 3).v - QQ(d, 2).v, d.R / 2][ty], g), ok = cv === rnd(D, g); if (!okA(String(cv)) && ok) return null;
    return { t: "tf", q: `Cho mẫu số liệu ghép nhóm về ${d.cx.ds(d.n)} như bảng sau. Khẳng định: "Khoảng tứ phân vị của mẫu số liệu (làm tròn đến hàng phần trăm) bằng $${DX(cv)}$."`, a: ok, fig: TB(d),
      gy: `Tính $Q_1$, $Q_3$ rồi lấy hiệu.`, c: CD(d, { k: "tfDQ", cv }),
      lg: LG(`Tự tính $\\Delta_Q$ rồi so với khẳng định.`, [stN(d), stQ(d, 1, 4), stQ(d, 3, 4), stDQ(d, g)], `$\\Delta_Q ${AX(D, g)}$ nên khẳng định ${ok ? "ĐÚNG" : "SAI"}.`) };
  });
  /* ======================= CẢNH GIỚI 5 – THÔNG HIỂU ======================= */
  const CXD = CTX.filter(c => c.h.some(x => !Number.isInteger(x)));
  add(5, B10, "Độ lệch chuẩn khi đầu mút nhóm là số thập phân", D10(5) + " (Phần III, Câu 6)", r => {
    const cx = P(r, CXD), d = mk(r, { cx, h: cx.h.find(x => !Number.isInteger(x)), k: [4, 5], hi: 12 }), A = NA(d.sd); if (!A) return null;
    return { t: "num", q: `Cho mẫu số liệu ghép nhóm về ${d.cx.ds(d.n)} như bảng sau. Tính độ lệch chuẩn của mẫu số liệu (làm tròn kết quả đến ${A.w}).`, a: A.a, fig: TB(d),
      gy: `Giá trị đại diện có thể là số thập phân; tính cẩn thận $\\sum m_ix_i$ và $\\sum m_ix_i^2$.`, c: CD(d, { k: "SD" }),
      lg: LG(`Tính phương sai bằng công thức rút gọn rồi khai căn.`, [stN(d), stMean(d, 4), stVar(d, 4), stSd(d, A.g)], `Độ lệch chuẩn $s ${A.tx}$ (${d.cx.dv}).`) };
  });
  add(5, B10, "Chọn giá trị phương sai đúng (nhận diện sai lầm)", D10(7) + " (Phần I)", r => {
    const d = mk(r, { k: [4, 5], hi: 12 }), g = Math.max(1, dd(d.v)); if (tie(d.v, g)) return null; const o = MCN(d.v, [d.v * d.n / (d.n - 1), d.sd, d.S2 / d.n - d.mean, d.v * 2], g);
    return { t: "mc", q: `Cho mẫu số liệu ghép nhóm về ${d.cx.ds(d.n)} như bảng sau. Phương sai của mẫu số liệu ghép nhóm (làm tròn đến ${LT(g)}) là`, ...o, fig: TB(d),
      gy: `Chia cho $n$ (không phải $n - 1$) và nhớ trừ $\\bar x^2$.`, c: CD(d, { k: "mcVAR" }),
      lg: LG(`Tính đúng theo SGK để loại các đáp án do sai lầm thường gặp (chia $n - 1$, quên bình phương, lấy độ lệch chuẩn).`, [stN(d), stMean(d, 4), stVar(d, g)], `$s^2 ${AX(d.v, g)}$. Chọn $${DX(rnd(d.v, g))}$.`) };
  });
  add(5, B9, "Tứ phân vị thứ ba đọc từ biểu đồ", D10(8), r => {
    const d = mk(r, { k: [5, 6] }), q = QQ(d, 3), A = NA(q.v); if (!q.ok || !A) return null;
    return { t: "num", q: `Biểu đồ sau biểu diễn mẫu số liệu ghép nhóm về ${d.cx.ds(d.n)}. Tính tứ phân vị thứ ba $Q_3$ của mẫu số liệu (làm tròn kết quả đến ${A.w}).`, a: A.a, fig: HIST(d),
      gy: `Đọc tần số trên đỉnh mỗi cột, lập tần số tích luỹ, tìm nhóm chứa $Q_3$.`, c: CD(d, { k: "Q3h" }),
      lg: LG(`Chuyển biểu đồ thành bảng ghép nhóm rồi dùng công thức $Q_3$.`, [stN(d), stQ(d, 3, A.g)], `$Q_3 ${A.tx}$ (${d.cx.dv}).`) };
  });
  add(5, B10, "So sánh độ đồng đều hai dãy số liệu bằng độ lệch chuẩn (đúng – sai)", D10(9) + " (Phần III, Câu 6)", r => {
    const cx = CTX[3], [d, e] = D2(r, { cx, k: 5, a0: P(r, [2, 3, 4]), h: 2 }); if (Math.abs(d.sd - e.sd) < 0.02) return null; const [A, B] = SH(r, ["An", "Bình", "Chi", "Dũng", "Hà", "Minh"]).slice(0, 2), cl2 = P(r, [0, 1]);
    const ok = cl2 ? d.sd < e.sd : e.sd < d.sd, who = cl2 ? A : B, oth = cl2 ? B : A;
    return { t: "tf", q: `Bạn ${A} và bạn ${B} dùng vòng đeo tay ghi số bước chân mỗi ngày trong một thời gian, kết quả ghép nhóm như bảng. Khẳng định: "Căn cứ vào độ lệch chuẩn, số bước chân mỗi ngày của bạn ${who} đồng đều hơn của bạn ${oth}."`, a: ok,
      fig: TB(d, { head: "Số bước (nghìn)", ser: [{ lab: "Số ngày của " + A, v: d.f }, { lab: "Số ngày của " + B, v: e.f }] }), gy: `Tính độ lệch chuẩn của từng bạn; nhỏ hơn thì đồng đều hơn.`, c: { k: "tfCmpS", u: d.u, f: d.f, f2: e.f, who: cl2 },
      lg: LG(`Tính $s$ của hai mẫu rồi so sánh.`, [
        S(`$s_{\\text{${A}}} \\approx ${DX(rnd(d.sd, 3))}$.`, `$s^2 = \\frac{1}{n}\\sum m_ix_i^2 - \\bar x^2$, $s = \\sqrt{s^2}$.`, `Giá trị đại diện: ${xsTxt(d)}; cỡ mẫu của ${A}: $${d.n}$.`, [`$\\sum m_ix_i = ${DX(d.S1)}$, $\\sum m_ix_i^2 = ${DX(d.S2)}$.`, `$s^2 = \\dfrac{${DX(d.S2)}}{${d.n}} - \\left(\\dfrac{${DX(d.S1)}}{${d.n}}\\right)^2 \\approx ${DX(rnd(d.v, 4))}$, $s \\approx ${DX(rnd(d.sd, 3))}$.`]),
        S(`$s_{\\text{${B}}} \\approx ${DX(rnd(e.sd, 3))}$.`, `Như trên.`, `Cỡ mẫu của ${B}: $${e.n}$.`, [`$\\sum m_ix_i = ${DX(e.S1)}$, $\\sum m_ix_i^2 = ${DX(e.S2)}$.`, `$s^2 = \\dfrac{${DX(e.S2)}}{${e.n}} - \\left(\\dfrac{${DX(e.S1)}}{${e.n}}\\right)^2 \\approx ${DX(rnd(e.v, 4))}$, $s \\approx ${DX(rnd(e.sd, 3))}$.`]),
        S(`Bạn ${d.sd < e.sd ? A : B} có $s$ nhỏ hơn nên đồng đều hơn.`, `Độ lệch chuẩn nhỏ hơn thì số liệu đồng đều hơn.`, `So sánh hai độ lệch chuẩn.`, [`$${DX(rnd(Math.min(d.sd, e.sd), 3))} < ${DX(rnd(Math.max(d.sd, e.sd), 3))}$.`])],
        `Khẳng định ${ok ? "ĐÚNG" : "SAI"}.`) };
  });
  add(5, B10, "Số trung bình và phương sai (kéo thả)", D10(9) + " (Phần II)", r => {
    const d = mk(r, { k: 4, hi: 12 }); if (tie(d.mean, 2) || tie(d.v, 2)) return null; const sl = [DT(rnd(d.mean, 2)), DT(rnd(d.v, 2))];
    const ex = uniq("", [DT(rnd(d.mean - d.h / 2, 2)), DT(rnd(d.v * d.n / (d.n - 1), 2)), DT(rnd(d.sd, 2)), DT(rnd(d.mean + d.h / 2, 2))]).filter(x => !sl.includes(x)).slice(0, 3); if (ex.length < 3 || sl[0] === sl[1]) return null;
    return { t: "fill", q: `Cho mẫu số liệu ghép nhóm về ${d.cx.ds(d.n)} như bảng sau. Làm tròn đến hàng phần trăm: số trung bình $\\bar x \\approx$ [[1]] và phương sai $s^2 \\approx$ [[2]].`, slots: sl, extra: ex, fig: TB(d),
      gy: `Dùng giá trị đại diện (trung điểm); $s^2 = \\frac{1}{n}\\sum m_ix_i^2 - \\bar x^2$.`, c: CD(d, { k: "fillMV" }),
      lg: LG(`Tính lần lượt $\\bar x$ rồi $s^2$.`, [stN(d), stMean(d, 2), stVar(d, 2)], `$\\bar x \\approx ${DX(rnd(d.mean, 2))}$; $s^2 \\approx ${DX(rnd(d.v, 2))}$.`) };
  });
  add(5, B10, "Độ lệch chuẩn khi nhân mọi giá trị với một số", SG10, r => {
    const s = cl(R(r, 12, 60) / 10), k = P(r, [2, 3, 4, 5, 10]), cx = P(r, CTX); const ops = [cl(k * s), cl(k * k * s), s, cl(s + k)]; if (new Set(ops).size < 4) return null;
    return { t: "mc", q: `Mẫu số liệu ghép nhóm về ${nm(cx)} có độ lệch chuẩn $s = ${DX(s)}$. Nếu nhân mọi giá trị của mẫu với $${k}$ (mọi đầu mút nhóm nhân với $${k}$) thì độ lệch chuẩn của mẫu mới bằng`, a: M(DX(ops[0])), d: ops.slice(1).map(x => M(DX(x))),
      gy: `Nhân mọi giá trị với $k$ thì mọi độ lệch cũng nhân với $k$, phương sai nhân $k^2$.`, c: { k: "scaleS", s, kk: k },
      lg: LG(`Theo dõi độ lệch $y_i - \\bar y$ khi $y_i = ${k}x_i$.`, [
        S(`$y_i - \\bar y = ${k}(x_i - \\bar x)$ nên $s_y^2 = ${k}^2 s_x^2$.`, `$s^2 = \\dfrac{1}{n}\\sum m_i(x_i - \\bar x)^2$.`, `Giá trị đại diện mới $y_i = ${k}x_i$, trung bình mới $\\bar y = ${k}\\bar x$.`,
          [`$y_i - \\bar y = ${k}x_i - ${k}\\bar x = ${k}(x_i - \\bar x)$.`, `Bình phương: $(y_i - \\bar y)^2 = ${k * k}(x_i - \\bar x)^2$ nên $s_y^2 = ${k * k}s_x^2$.`]),
        S(`$s_y = ${k}\\cdot ${DX(s)} = ${DX(ops[0])}$.`, `$s = \\sqrt{s^2}$.`, `Khai căn hai vế.`, [`$s_y = \\sqrt{${k * k}s_x^2} = ${k}s_x = ${k}\\cdot ${DX(s)} = ${DX(ops[0])}$.`], `Lỗi hay gặp: nhân với $${k * k}$ (đó là hệ số của phương sai).`)],
        `Chọn $${DX(ops[0])}$.`) };
  });
  add(5, B10, "Trung bình các bình phương từ số trung bình và độ lệch chuẩn", SG10, r => {
    const m = R(r, 5, 60), s = R(r, 2, 15), cx = P(r, CTX), v = m * m + s * s; if (!okA(String(v))) return null;
    return { t: "num", q: `Một mẫu số liệu ghép nhóm về ${nm(cx)} có số trung bình $\\bar x = ${m}$ và độ lệch chuẩn $s = ${s}$. Tính $\\dfrac{m_1x_1^2 + m_2x_2^2 + \\dots + m_kx_k^2}{n}$.`, a: String(v),
      gy: `Từ $s^2 = \\frac{1}{n}\\sum m_ix_i^2 - \\bar x^2$ suy ra $\\frac{1}{n}\\sum m_ix_i^2 = s^2 + \\bar x^2$.`, c: { k: "meanSq", m, s },
      lg: LG(`Biến đổi công thức rút gọn của phương sai.`, [
        S(`$\\dfrac{1}{n}\\sum m_ix_i^2 = s^2 + \\bar x^2 = ${s * s} + ${m * m} = ${v}$.`, `$s^2 = \\dfrac{m_1x_1^2 + \\dots + m_kx_k^2}{n} - \\bar x^2$.`, `Chuyển $\\bar x^2$ sang vế trái.`,
          [`$\\dfrac{1}{n}\\sum m_ix_i^2 = s^2 + \\bar x^2$.`, `$s^2 = ${s}^2 = ${s * s}$; $\\bar x^2 = ${m}^2 = ${m * m}$.`, `Cộng: $${s * s} + ${m * m} = ${v}$.`], `Lỗi hay gặp: cộng $s$ chứ không phải $s^2$.`)],
        `Giá trị cần tìm bằng $${v}$.`) };
  });
  add(5, B10, "Sắp xếp mức độ rủi ro đầu tư (phương sai và độ lệch chuẩn lẫn lộn)", SG10, r => {
    const nmz = ["A", "B", "C", "D"], s = SH(r, Array.from({ length: 36 }, (_, i) => cl((i + 10) / 10))).slice(0, 4), giveV = nmz.map(() => P(r, [0, 1])); if (giveV.every(x => x) || giveV.every(x => !x)) return null;
    const L = nmz.map((x, i) => ({ nm: x, s: s[i], gv: giveV[i] })), srt = L.slice().sort((a, b) => a.s - b.s);
    return { t: "order", q: `Lợi nhuận hằng tháng (%) của 4 phương án đầu tư được ghép nhóm; ${L.map(x => `phương án ${x.nm} có ${x.gv ? `phương sai $${DX(cl(x.s * x.s))}$` : `độ lệch chuẩn $${DX(x.s)}$`}`).join("; ")}. Độ lệch chuẩn càng lớn thì rủi ro càng cao. Sắp xếp các phương án theo rủi ro tăng dần.`,
      items: srt.map(x => "Phương án " + x.nm), gy: `Đưa hết về độ lệch chuẩn ($s = \\sqrt{s^2}$) rồi so sánh.`, c: { k: "ordRisk", L },
      lg: LG(`Phải so sánh cùng một loại số đo: đổi phương sai thành độ lệch chuẩn.`, [
        S(L.map(x => `$s_{${x.nm}} = ${DX(x.s)}$`).join("; ") + ".", `$s = \\sqrt{s^2}$.`, `Phương án nào cho phương sai thì khai căn.`, L.map(x => x.gv ? `Phương án ${x.nm}: $s = \\sqrt{${DX(cl(x.s * x.s))}} = ${DX(x.s)}$.` : `Phương án ${x.nm}: $s = ${DX(x.s)}$ (đề cho sẵn).`), `Lỗi hay gặp: đem phương sai so trực tiếp với độ lệch chuẩn.`),
        S(`Rủi ro tăng dần: ${srt.map(x => x.nm).join(", ")}.`, `Rủi ro tăng theo $s$.`, `Xếp $s$ từ nhỏ đến lớn.`, [srt.map(x => DX(x.s)).map(M).join(" < ") + "."])],
        `Thứ tự: ${srt.map(x => "Phương án " + x.nm).join(" → ")}.`) };
  });
  add(5, B9, "Khoảng tứ phân vị từ bảng tần số tích luỹ", D10(9) + " (Câu 12)", r => {
    const d = mk(r, { k: [5, 6] }); if (!Qok(d)) return null; const D = QQ(d, 3).v - QQ(d, 1).v, A = NA(D); if (!A) return null;
    return { t: "num", q: `Bảng sau cho tần số tích luỹ của mẫu số liệu ghép nhóm về ${d.cx.ds(d.n)}. Tính khoảng tứ phân vị của mẫu (làm tròn kết quả đến ${A.w}).`, a: A.a, fig: TB(d, { lab: "Tần số tích luỹ", fv: d.cf }),
      gy: `Tần số của mỗi nhóm = tần số tích luỹ của nó trừ tần số tích luỹ của nhóm trước; cỡ mẫu là số cuối cùng.`, c: { k: "DQcf", u: d.u, f: d.f, cf: d.cf },
      lg: LG(`Khôi phục tần số từ tần số tích luỹ, rồi tính $Q_1$, $Q_3$.`, [
        S(`Tần số: ${d.f.join("; ")}; $n = ${d.n}$.`, `$m_i = cf_i - cf_{i-1}$; $n = cf_k$.`, `Trừ hai tần số tích luỹ liên tiếp.`, [`$n = ${d.n}$ (tần số tích luỹ của nhóm cuối).`, ...d.f.map((x, i) => i ? `Nhóm $${IV(d.u[i], d.u[i + 1])}$: $${d.cf[i]} - ${d.cf[i - 1]} = ${x}$.` : `Nhóm $${IV(d.u[0], d.u[1])}$: $${x}$.`)]),
        stQ(d, 1, 4), stQ(d, 3, 4), stDQ(d, A.g)], `$\\Delta_Q ${A.tx}$ (${d.cx.dv}).`) };
  });
  add(5, B10, "Kiểm tra số trung bình (đúng – sai)", D10(1) + " (Phần II, Câu 4c)", r => {
    const d = mk(r, { k: [4, 5], hi: 12 }), g = Math.max(1, dd(d.mean)); if (tie(d.mean, g)) return null; const ty = R(r, 0, 3);
    const cv = rnd([d.mean, d.mean, d.mean - d.h / 2, sum(d.c) / d.k][ty], g), ok = cv === rnd(d.mean, g);
    return { t: "tf", q: `Cho mẫu số liệu ghép nhóm về ${d.cx.ds(d.n)} như bảng sau. Khẳng định: "Số trung bình của mẫu số liệu ghép nhóm (làm tròn đến ${LT(g)}) là $${DX(cv)}$."`, a: ok, fig: TB(d),
      gy: `Dùng giá trị đại diện (trung điểm) và có trọng số là tần số.`, c: CD(d, { k: "tfMEAN", cv }),
      lg: LG(`Tính đúng số trung bình rồi so sánh.`, [stN(d), stMean(d, g)], `$\\bar x ${AX(d.mean, g)}$ nên khẳng định ${ok ? "ĐÚNG" : "SAI"}.`) };
  });
  /* ======================= CẢNH GIỚI 6 – THÔNG HIỂU ======================= */
  add(6, B9, "Khoảng tứ phân vị đọc từ biểu đồ", D10(7) + " (Phần III)", r => {
    const d = mk(r, { k: [5, 6] }); if (!Qok(d)) return null; const D = QQ(d, 3).v - QQ(d, 1).v, A = NA(D); if (!A) return null;
    return { t: "num", q: `Biểu đồ sau biểu diễn mẫu số liệu ghép nhóm về ${d.cx.ds(d.n)}. Tính khoảng tứ phân vị của mẫu số liệu (làm tròn kết quả đến ${A.w}).`, a: A.a, fig: HIST(d),
      gy: `Đọc tần số trên các cột, lập tần số tích luỹ rồi tính $Q_1$, $Q_3$.`, c: CD(d, { k: "DQh" }),
      lg: LG(`Chuyển biểu đồ thành bảng ghép nhóm rồi tính $\\Delta_Q = Q_3 - Q_1$.`, [stN(d), stQ(d, 1, 4), stQ(d, 3, 4), stDQ(d, A.g)], `$\\Delta_Q ${A.tx}$ (${d.cx.dv}).`) };
  });
  add(6, B10, "Chọn giá trị độ lệch chuẩn đúng (nhận diện sai lầm)", D10(4) + " (Phần III)", r => {
    const d = mk(r, { k: [4, 5], hi: 12 }), g = 2; if (tie(d.sd, g)) return null; const o = MCN(d.sd, [d.v, Math.sqrt(d.v * d.n / (d.n - 1)), Math.sqrt(d.S2 / d.n), d.sd + d.h / 2], g);
    return { t: "mc", q: `Cho mẫu số liệu ghép nhóm về ${d.cx.ds(d.n)} như bảng sau. Độ lệch chuẩn của mẫu số liệu ghép nhóm (làm tròn đến hàng phần trăm) là`, ...o, fig: TB(d),
      gy: `Tính phương sai (chia $n$, trừ $\\bar x^2$) rồi mới khai căn.`, c: CD(d, { k: "mcSD" }),
      lg: LG(`Tính đúng phương sai, khai căn để được độ lệch chuẩn.`, [stN(d), stMean(d, 4), stVar(d, 4), stSd(d, g)], `$s ${AX(d.sd, g)}$. Chọn $${DX(rnd(d.sd, g))}$.`) };
  });
  add(6, B9, "So sánh khoảng biến thiên và khoảng tứ phân vị (đúng – sai)", SG9, r => {
    const d = mk(r, { k: [5, 6] }); if (!Qok(d)) return null; const D = QQ(d, 3).v - QQ(d, 1).v, t = P(r, [2, 2.5, 3]); if (Math.abs(d.R - t * D) < 0.05) return null; const ok = d.R > t * D;
    return { t: "tf", q: `Cho mẫu số liệu ghép nhóm về ${d.cx.ds(d.n)} như bảng sau. Khẳng định: "Khoảng biến thiên của mẫu lớn hơn $${DX(t)}$ lần khoảng tứ phân vị."`, a: ok, fig: TB(d),
      gy: `Tính $R$ và $\\Delta_Q$, rồi so sánh $R$ với $${DX(t)}\\cdot\\Delta_Q$.`, c: CD(d, { k: "tfRDQ", t }),
      lg: LG(`Tính hai số đo độ phân tán rồi so sánh.`, [stR(d), stN(d), stQ(d, 1, 4), stQ(d, 3, 4), stDQ(d, 3),
        S(`$${DX(t)}\\cdot\\Delta_Q \\approx ${DX(rnd(t * D, 3))}$ ${ok ? "<" : ">"} $R = ${DX(d.R)}$.`, `So sánh hai số thực.`, `Nhân $\\Delta_Q$ với $${DX(t)}$ rồi so với $R$.`, [`$${DX(t)}\\cdot ${DX(rnd(D, 4))} \\approx ${DX(rnd(t * D, 3))}$.`, `$R = ${DX(d.R)}$ ${ok ? ">" : "<"} $${DX(rnd(t * D, 3))}$.`])],
        `Khẳng định ${ok ? "ĐÚNG" : "SAI"}.`) };
  });
  add(6, B9, "Sắp xếp Q1, Q2, số trung bình, Q3", SG9 + "; " + SG10, r => {
    const d = mk(r, { k: [5, 6] }); if (!Qok(d)) return null; const L = [["$Q_1$", QQ(d, 1).v], ["$Q_2$ (trung vị)", QQ(d, 2).v], ["$\\bar x$", d.mean], ["$Q_3$", QQ(d, 3).v]];
    const srt = L.slice().sort((a, b) => a[1] - b[1]); for (let i = 1; i < 4; i++) if (srt[i][1] - srt[i - 1][1] < 0.02) return null;
    return { t: "order", q: `Cho mẫu số liệu ghép nhóm về ${d.cx.ds(d.n)} như bảng sau. Sắp xếp các số đặc trưng sau theo thứ tự tăng dần.`, items: srt.map(x => x[0]), fig: TB(d),
      gy: `Luôn có $Q_1 \\le Q_2 \\le Q_3$; chỉ cần tính $\\bar x$ để biết nó đứng ở đâu.`, c: CD(d, { k: "ordQx" }),
      lg: LG(`$Q_1 \\le Q_2 \\le Q_3$ luôn đúng; tính cả bốn số để đặt $\\bar x$ đúng chỗ.`, [stN(d), stQ(d, 1, 3), stQ(d, 2, 3), stQ(d, 3, 3), stMean(d, 3),
        S(`Tăng dần: ${srt.map(x => `${x[0]} $\\approx ${DX(rnd(x[1], 2))}$`).join(" < ")}.`, `So sánh số thực.`, `Xếp bốn giá trị vừa tính.`, [srt.map(x => x[0]).join(" < ") + "."])],
        `Thứ tự: ${srt.map(x => x[0]).join(" → ")}.`) };
  });
  add(6, B9, "Khoảng biến thiên và khoảng tứ phân vị (kéo thả)", D10(9) + " (Phần II, Câu 4a)", r => {
    const d = mk(r, { k: [5, 6] }); if (!Qok(d)) return null; const D = QQ(d, 3).v - QQ(d, 1).v; if (tie(D, 2)) return null; const sl = [DT(d.R), DT(rnd(D, 2))];
    const ex = uniq("", [DT(cl(d.R - d.h)), DT(rnd(QQ(d, 3).v - QQ(d, 2).v, 2)), DT(d.u[d.k]), DT(rnd(D + d.h / 2, 2))]).filter(x => !sl.includes(x)).slice(0, 3); if (ex.length < 3 || sl[0] === sl[1]) return null;
    return { t: "fill", q: `Cho mẫu số liệu ghép nhóm về ${d.cx.ds(d.n)} như bảng sau. Khoảng biến thiên $R =$ [[1]]; khoảng tứ phân vị (làm tròn đến hàng phần trăm) $\\Delta_Q \\approx$ [[2]].`, slots: sl, extra: ex, fig: TB(d),
      gy: `$R = a_{k+1} - a_1$; $\\Delta_Q = Q_3 - Q_1$.`, c: CD(d, { k: "fillRDQ" }),
      lg: LG(`Tính lần lượt hai số đo độ phân tán.`, [stR(d), stN(d), stQ(d, 1, 4), stQ(d, 3, 4), stDQ(d, 2)], `$R = ${DX(d.R)}$; $\\Delta_Q \\approx ${DX(rnd(D, 2))}$.`) };
  });
  add(6, B10, "Độ lệch chuẩn khi đổi đơn vị đo", SG10, r => {
    const ty = R(r, 0, 2), V = [["thời gian làm bài", "giờ", "phút", 60], ["chiều dài sản phẩm", "m", "cm", 100], ["khối lượng bao gạo", "kg", "g", 1000]][ty];
    const s = ty === 0 ? cl(R(r, 5, 160) / 100) : ty === 1 ? cl(R(r, 2, 95) / 100) : cl(R(r, 5, 95) / 100), a = cl(s * V[3]); if (!okA(String(a)) || !Number.isInteger(a)) return null;
    return { t: "num", q: `Mẫu số liệu ghép nhóm về ${V[0]} (đơn vị: ${V[1]}) có độ lệch chuẩn $s = ${DX(s)}$ ${V[1]}. Nếu đổi toàn bộ số liệu sang đơn vị ${V[2]} thì độ lệch chuẩn bằng bao nhiêu ${V[2]}?`, a: String(a),
      gy: `Đổi đơn vị là nhân mọi giá trị với cùng một số $k = ${V[3]}$; độ lệch chuẩn cũng nhân với $k$.`, c: { k: "unitS", s, kk: V[3] },
      lg: LG(`Đổi đơn vị: $y = ${V[3]}x$ nên $s_y = ${V[3]}s_x$.`, [
        S(`$1$ ${V[1]} $= ${V[3]}$ ${V[2]} nên $y_i = ${V[3]}x_i$.`, `Đổi đơn vị là phép nhân với hằng số.`, `Mọi giá trị (và mọi đầu mút nhóm) đều nhân với $${V[3]}$.`, [`$y_i = ${V[3]}x_i$, $\\bar y = ${V[3]}\\bar x$.`]),
        S(`$s_y = ${V[3]}\\cdot ${DX(s)} = ${a}$.`, `Nếu $y = kx$ ($k > 0$) thì $s_y = k\\,s_x$ (phương sai nhân $k^2$).`, `Thay $k = ${V[3]}$.`, [`$s_y = ${V[3]}\\cdot ${DX(s)} = ${a}$ (${V[2]}).`], `Lỗi hay gặp: nhân với $${V[3]}^2$ – đó là hệ số đổi của phương sai.`)],
        `Độ lệch chuẩn bằng $${a}$ ${V[2]}.`) };
  });
  add(6, B9, "Tứ phân vị thứ nhất nằm ở nhóm đầu tiên", D10(3), r => {
    const k = R(r, 4, 5), d0 = mk(r, { k }), f = d0.f.slice(); f[0] = R(r, Math.ceil(d0.n / 3), d0.n); const d = ST(d0.u, f); d.cx = d0.cx; d.h = d0.h; const q = QQ(d, 1); if (q.i !== 0 || !q.ok) return null;
    const g = dd(q.v); if (tie(q.v, g)) return null; const o = MCN(q.v, [d.u[0] + q.pos / d.n * d.h, d.u[1] + q.pos / q.m * d.h, d.u[0] + d.n / 2 / q.m * d.h], g);
    return { t: "mc", q: `Cho mẫu số liệu ghép nhóm về ${d.cx.ds(d.n)} như bảng sau. Tứ phân vị thứ nhất của mẫu (làm tròn đến ${LT(g)}) là`, ...o, fig: TB(d),
      gy: `Nhóm chứa $Q_1$ là nhóm đầu tiên nên $C = 0$.`, c: CD(d, { k: "mcQ1first" }),
      lg: LG(`Khi $Q_1$ thuộc nhóm đầu thì không có nhóm nào đứng trước: $C = 0$.`, [stN(d), stQ(d, 1, g)], `$Q_1 ${AX(q.v, g)}$. Chọn $${DX(rnd(q.v, g))}$.`) };
  });
  add(6, B10, "Phương sai của lợi nhuận (đầu mút âm)", SG10 + " (Ví dụ đầu tư)", r => {
    const d = mk(r, { cx: PCX, k: [4, 5], hi: 12 }), A = NA(d.v); if (!A) return null;
    return { t: "num", q: `Bảng sau thống kê ${PCX.ds(d.n)}. Tính phương sai của mẫu số liệu ghép nhóm (làm tròn kết quả đến ${A.w}).`, a: A.a, fig: TB(d),
      gy: `Giá trị đại diện có thể âm; bình phương luôn không âm.`, c: CD(d, { k: "VAR" }),
      lg: LG(`Làm như bình thường, chú ý dấu của giá trị đại diện.`, [stN(d), stMean(d, 4), stVar(d, A.g)], `Phương sai $s^2 ${A.tx}$.`) };
  });
  add(6, B9, "Khoảng tứ phân vị qua phép tịnh tiến, phép nhân (đúng – sai)", SG9, r => {
    const D = cl(R(r, 30, 250) / 10), ty = P(r, [0, 1]), c = R(r, 2, 12), k = P(r, [2, 3, 4]), tr = P(r, [0, 1]), cx = P(r, CTX);
    const cv = ty === 0 ? (tr ? D : cl(D + c)) : (tr ? cl(k * D) : cl(k * k * D)), ok = !!tr;
    return { t: "tf", q: `Mẫu số liệu ghép nhóm về ${nm(cx)} có khoảng tứ phân vị $\\Delta_Q = ${DX(D)}$. ${ty === 0 ? `Cộng thêm $${c}$ vào mọi giá trị (mọi đầu mút nhóm cộng $${c}$)` : `Nhân mọi giá trị với $${k}$ (mọi đầu mút nhóm nhân $${k}$)`}. Khẳng định: "Khoảng tứ phân vị của mẫu mới bằng $${DX(cv)}$."`, a: ok,
      gy: `$Q_1$ và $Q_3$ biến đổi giống như các giá trị.`, c: { k: "tfDQtr", D, ty, cc: c, kk: k, cv },
      lg: LG(`Theo dõi $Q_1$, $Q_3$ qua phép biến đổi.`, [
        S(ty === 0 ? `$Q_1' = Q_1 + ${c}$, $Q_3' = Q_3 + ${c}$ nên $\\Delta_Q' = \\Delta_Q = ${DX(D)}$.` : `$Q_1' = ${k}Q_1$, $Q_3' = ${k}Q_3$ nên $\\Delta_Q' = ${k}\\Delta_Q = ${DX(cl(k * D))}$.`,
          `$Q_1 = a_p + \\dfrac{\\frac n4 - C}{m_p}(a_{p+1} - a_p)$: khi mọi đầu mút ${ty === 0 ? `cộng $${c}$` : `nhân $${k}$`}, tần số giữ nguyên.`, `Thay đầu mút mới vào công thức.`,
          ty === 0 ? [`$Q_1' = (a_p + ${c}) + \\dfrac{\\frac n4 - C}{m_p}(a_{p+1} - a_p) = Q_1 + ${c}$; tương tự $Q_3' = Q_3 + ${c}$.`, `$\\Delta_Q' = Q_3' - Q_1' = Q_3 - Q_1 = ${DX(D)}$.`]
            : [`$Q_1' = ${k}a_p + \\dfrac{\\frac n4 - C}{m_p}\\cdot ${k}(a_{p+1} - a_p) = ${k}Q_1$; tương tự $Q_3' = ${k}Q_3$.`, `$\\Delta_Q' = ${k}(Q_3 - Q_1) = ${k}\\cdot ${DX(D)} = ${DX(cl(k * D))}$.`])],
        `So với $${DX(cv)}$: khẳng định ${ok ? "ĐÚNG" : "SAI"}.`) };
  });
  add(6, B10, "Nhận biết biểu thức tính phương sai", SG10, r => {
    const d = mk(r, { k: 4, hi: 10 }); if (!ex(d.mean, 2)) return null; const mx = DX(d.mean), top = d.f.map((m, i) => `${m}\\cdot ${DX(d.c[i])}^2`).join(" + "), top1 = d.f.map((m, i) => `${m}\\cdot ${DX(d.c[i])}`).join(" + ");
    const ops = [`\\dfrac{${top}}{${d.n}} - ${mx}^2`, `\\dfrac{${top}}{${d.n}} - ${mx}`, `\\dfrac{${top}}{${d.n - 1}} - ${mx}^2`, `\\dfrac{${top1}}{${d.n}} - ${mx}^2`];
    return { t: "mc", q: `Cho mẫu số liệu ghép nhóm về ${nm(d.cx)} như bảng sau, có số trung bình $\\bar x = ${mx}$. Phương sai của mẫu được tính bởi biểu thức nào?`, a: M(ops[0]), d: ops.slice(1).map(M), fig: TB(d),
      gy: `$s^2 = \\frac{m_1x_1^2 + \\dots + m_kx_k^2}{n} - \\bar x^2$ với $x_i$ là trung điểm nhóm.`, c: CD(d, { k: "mcVexpr" }),
      lg: LG(`Nhận diện đúng các thành phần của công thức rút gọn.`, [
        S(`Giá trị đại diện ${xsTxt(d)}; $n = ${d.n}$.`, `$s^2 = \\dfrac{m_1x_1^2 + \\dots + m_kx_k^2}{n} - \\bar x^2$.`, `Tử số dùng bình phương giá trị đại diện; mẫu là $n$; trừ $\\bar x^2$.`,
          [`Giá trị đại diện: ${xsTxt(d)}.`, `Cỡ mẫu $n = ${d.f.join(" + ")} = ${d.n}$.`, `Biểu thức đúng: $${ops[0]}$.`, `Các biểu thức còn lại: quên bình phương $\\bar x$, chia cho $n - 1$, hoặc quên bình phương $x_i$.`])],
        `Chọn $s^2 = ${ops[0]}$.`) };
  });
  /* ======================= CẢNH GIỚI 7 – VẬN DỤNG ======================= */
  const HS = CTX.filter(c => c.doi === "Số học sinh");
  add(7, B10, "Tìm tần số chưa biết khi biết số trung bình", D10(3) + " (Phần III, Câu 6)", r => {
    const d = mk(r, { k: [4, 5], hi: 12 }), j = R(r, 0, d.k - 1), x = d.f[j]; if (!ex(d.mean, 2) || Math.abs(d.c[j] - d.mean) < 1e-9) return null; const fv = d.f.map((v, i) => i === j ? "x" : v);
    const n0 = d.n - x, S0 = cl(d.S1 - x * d.c[j]);
    return { t: "num", q: `Cho mẫu số liệu ghép nhóm về ${nm(d.cx)} như bảng sau, trong đó $x$ là số nguyên dương. Biết số trung bình của mẫu là $\\bar x = ${DX(d.mean)}$. Tìm $x$.`, a: String(x), fig: TB(d, { fv }),
      gy: `Viết $\\bar x$ theo $x$: $\\bar x = \\frac{\\sum m_ix_i}{n}$ với cỡ mẫu $n = ${n0} + x$, rồi giải phương trình bậc nhất.`, c: CD(d, { k: "solveXmean", j }),
      lg: LG(`Lập phương trình ẩn $x$ từ công thức số trung bình.`, [
        S(`$\\sum m_ix_i = ${DX(S0)} + ${DX(d.c[j])}x$, $n = ${n0} + x$.`, `$\\bar x = \\dfrac{m_1x_1 + \\dots + m_kx_k}{n}$, $x_i$ là trung điểm nhóm.`, `Giá trị đại diện: ${xsTxt(d)}; nhóm $${IV(d.u[j], d.u[j + 1])}$ có tần số $x$.`,
          [`Tổng các tích đã biết: $${d.f.map((m, i) => i === j ? null : `${m}\\cdot ${DX(d.c[i])}`).filter(Boolean).join(" + ")} = ${DX(S0)}$.`, `Thêm nhóm chứa $x$: $\\sum m_ix_i = ${DX(S0)} + ${DX(d.c[j])}x$.`, `Cỡ mẫu: $n = ${n0} + x$.`]),
        S(`$${DX(S0)} + ${DX(d.c[j])}x = ${DX(d.mean)}(${n0} + x)$ nên $x = ${x}$.`, `Giải phương trình bậc nhất $ax = b$.`, `Thay vào $\\sum m_ix_i = \\bar x\\cdot n$.`,
          [`$${DX(S0)} + ${DX(d.c[j])}x = ${DX(cl(d.mean * n0))} + ${DX(d.mean)}x$.`, `$${DX(cl(d.c[j] - d.mean))}x = ${DX(cl(d.mean * n0 - S0))}$.`, `$x = ${x}$.`], `Kiểm tra lại: thay $x = ${x}$ thì $n = ${d.n}$ và $\\bar x = \\dfrac{${DX(d.S1)}}{${d.n}} = ${DX(d.mean)}$.`)],
        `$x = ${x}$.`) };
  });
  add(7, B10, "Kiểm tra máy đạt chuẩn theo độ lệch chuẩn", SG10 + " (Bài tập vận dụng)", r => {
    const cx = { t: "Khối lượng (g)", dv: "g", doi: "Số gói", a0: [494, 496], h: [2] }, [d, e] = D2(r, { cx, k: 5 }), s0 = cl(R(r, 15, 35) / 10);
    if (Math.abs(d.sd - s0) < 0.03 || Math.abs(e.sd - s0) < 0.03) return null; const A = d.sd <= s0, B = e.sd <= s0, ans = A && B ? "Cả hai máy" : A ? "Chỉ máy I" : B ? "Chỉ máy II" : "Không máy nào";
    const sp = P(r, ["đường", "muối", "gạo", "bột mì", "hạt điều", "cà phê"]); return { t: "mc", q: `Kiểm tra khối lượng của ${d.n} gói ${sp} do máy I và ${e.n} gói ${sp} do máy II đóng gói, kết quả ghép nhóm như bảng. Một máy đạt chuẩn nếu độ lệch chuẩn khối lượng gói không vượt quá $${DX(s0)}$ g. Máy nào đạt chuẩn?`, a: ans,
      d: ["Cả hai máy", "Chỉ máy I", "Chỉ máy II", "Không máy nào"].filter(x => x !== ans), fig: TB(d, { ser: [{ lab: "Máy I", v: d.f }, { lab: "Máy II", v: e.f }] }),
      gy: `Tính độ lệch chuẩn của từng máy rồi so với $${DX(s0)}$.`, c: { k: "machine", u: d.u, f: d.f, f2: e.f, s0 },
      lg: LG(`Tính $s$ cho mỗi máy (cùng giá trị đại diện), so với ngưỡng $${DX(s0)}$.`, [
        S(`Máy I: $s \\approx ${DX(rnd(d.sd, 3))}$.`, `$s = \\sqrt{\\frac{1}{n}\\sum m_ix_i^2 - \\bar x^2}$.`, `Giá trị đại diện ${xsTxt(d)}; $n = ${d.n}$.`, [`$\\sum m_ix_i = ${DX(d.S1)}$; $\\sum m_ix_i^2 = ${DX(d.S2)}$.`, `$s^2 = \\dfrac{${DX(d.S2)}}{${d.n}} - \\left(\\dfrac{${DX(d.S1)}}{${d.n}}\\right)^2 \\approx ${DX(rnd(d.v, 4))}$.`, `$s \\approx ${DX(rnd(d.sd, 3))} ${A ? "\\le" : ">"} ${DX(s0)}$.`], `Mẹo nhớ: số liệu lớn (gần 500) thì nên tính theo dạng $\\frac{1}{n}\\sum m_i(x_i - \\bar x)^2$ hoặc dùng máy tính để đỡ sai số.`),
        S(`Máy II: $s \\approx ${DX(rnd(e.sd, 3))}$.`, `Như trên.`, `$n = ${e.n}$.`, [`$\\sum m_ix_i = ${DX(e.S1)}$; $\\sum m_ix_i^2 = ${DX(e.S2)}$.`, `$s^2 \\approx ${DX(rnd(e.v, 4))}$; $s \\approx ${DX(rnd(e.sd, 3))} ${B ? "\\le" : ">"} ${DX(s0)}$.`])],
        `Chọn: ${ans}.`) };
  });
  add(7, B10, "Tổng độ lệch chuẩn của hai mẫu", D10(9) + " (Phần III, Câu 6)", r => {
    const cx = CTX[3], [d, e] = D2(r, { cx, k: 5, a0: 3, h: 2 }), v = d.sd + e.sd, A = NA(v, 2); if (!A) return null; const [X, Y] = ["A", "B"];
    return { t: "num", q: `Bạn A và bạn B dùng vòng đeo tay ghi số bước chân mỗi ngày trong một tháng, kết quả ghép nhóm như bảng. Tính tổng độ lệch chuẩn của hai mẫu số liệu ghép nhóm của A và B (làm tròn kết quả đến hàng phần trăm).`, a: A.a,
      fig: TB(d, { head: "Số bước (nghìn)", ser: [{ lab: "Số ngày của A", v: d.f }, { lab: "Số ngày của B", v: e.f }] }), gy: `Tính riêng $s_A$, $s_B$ (không làm tròn giữa chừng) rồi cộng.`, c: { k: "sumSD", u: d.u, f: d.f, f2: e.f },
      lg: LG(`Hai mẫu có cùng các nhóm nên cùng giá trị đại diện ${xsTxt(d)}.`, [
        S(`$s_A \\approx ${DX(rnd(d.sd, 4))}$.`, `$s^2 = \\frac{1}{n}\\sum m_ix_i^2 - \\bar x^2$; $s = \\sqrt{s^2}$.`, `Mẫu của A: $n = ${d.n}$.`, [`$\\sum m_ix_i = ${DX(d.S1)}$, $\\sum m_ix_i^2 = ${DX(d.S2)}$.`, `$s_A^2 = \\dfrac{${DX(d.S2)}}{${d.n}} - \\left(\\dfrac{${DX(d.S1)}}{${d.n}}\\right)^2 \\approx ${DX(rnd(d.v, 4))}$; $s_A \\approx ${DX(rnd(d.sd, 4))}$.`]),
        S(`$s_B \\approx ${DX(rnd(e.sd, 4))}$.`, `Như trên.`, `Mẫu của B: $n = ${e.n}$.`, [`$\\sum m_ix_i = ${DX(e.S1)}$, $\\sum m_ix_i^2 = ${DX(e.S2)}$.`, `$s_B^2 \\approx ${DX(rnd(e.v, 4))}$; $s_B \\approx ${DX(rnd(e.sd, 4))}$.`]),
        S(`$s_A + s_B ${AX(v, 2)}$.`, `Cộng hai số rồi làm tròn.`, `Cộng các giá trị chưa làm tròn.`, [`$${DX(rnd(d.sd, 4))} + ${DX(rnd(e.sd, 4))} ${AX(v, 2)}$.`], `Lỗi hay gặp: làm tròn $s_A$, $s_B$ trước rồi mới cộng.`)],
        `Tổng độ lệch chuẩn $\\approx ${DX(rnd(v, 2))}$.`) };
  });
  add(7, B9, "Khoảng tứ phân vị khi thêm số liệu vào hai nhóm ngoài cùng (đúng – sai)", SG9, r => {
    const d = mk(r, { k: [5, 6] }), t = R(r, 1, 4), f = d.f.slice(); f[0] += t; f[d.k - 1] += t; const e = ST(d.u, f); if (!Qok(d) || !Qok(e)) return null;
    const D1 = QQ(d, 3).v - QQ(d, 1).v, D2_ = QQ(e, 3).v - QQ(e, 1).v, real = Math.abs(D1 - D2_) < 1e-9 ? 0 : D2_ > D1 ? 1 : -1, cl2 = P(r, [-1, 0, 1]), ok = cl2 === real; e.cx = d.cx;
    const W = { "-1": "giảm", "0": "không đổi", "1": "tăng" };
    return { t: "tf", q: `Cho mẫu số liệu ghép nhóm về ${d.cx.ds(d.n)} như bảng sau. Người ta bổ sung thêm ${t} số liệu vào nhóm đầu tiên và ${t} số liệu vào nhóm cuối cùng. Khẳng định: "Khoảng tứ phân vị của mẫu mới ${W[cl2]} so với mẫu ban đầu."`, a: ok, fig: TB(d),
      gy: `Cỡ mẫu thay đổi nên $\\frac n4$, $\\frac{3n}{4}$ thay đổi: phải tính lại $Q_1$, $Q_3$.`, c: CD(d, { k: "tfAddEnds", t, cl: cl2 }),
      lg: LG(`Tính $\\Delta_Q$ trước và sau khi bổ sung rồi so sánh.`, [stQ(d, 1, 4), stQ(d, 3, 4), stDQ(d, 4),
        S(`Mẫu mới ($n = ${e.n}$): $Q_1' \\approx ${DX(rnd(QQ(e, 1).v, 4))}$, $Q_3' \\approx ${DX(rnd(QQ(e, 3).v, 4))}$, $\\Delta_Q' \\approx ${DX(rnd(D2_, 4))}$.`, `Công thức $Q_1$, $Q_3$ của mẫu ghép nhóm.`, `Tần số mới: ${f.join("; ")}.`,
          [`$\\frac{n}{4} = ${DX(QQ(e, 1).pos)}$: nhóm $${IV(QQ(e, 1).lo, QQ(e, 1).hi)}$, $Q_1' = ${DX(QQ(e, 1).lo)} + \\dfrac{${DX(QQ(e, 1).pos)} - ${QQ(e, 1).C}}{${QQ(e, 1).m}}\\cdot ${DX(e.u[1] - e.u[0])} \\approx ${DX(rnd(QQ(e, 1).v, 4))}$.`,
           `$\\frac{3n}{4} = ${DX(QQ(e, 3).pos)}$: nhóm $${IV(QQ(e, 3).lo, QQ(e, 3).hi)}$, $Q_3' = ${DX(QQ(e, 3).lo)} + \\dfrac{${DX(QQ(e, 3).pos)} - ${QQ(e, 3).C}}{${QQ(e, 3).m}}\\cdot ${DX(e.u[1] - e.u[0])} \\approx ${DX(rnd(QQ(e, 3).v, 4))}$.`,
           `So sánh: $\\Delta_Q' ${real > 0 ? ">" : real < 0 ? "<" : "="} \\Delta_Q$ – khoảng tứ phân vị ${W[real]}.`])],
        `Khẳng định ${ok ? "ĐÚNG" : "SAI"}.`) };
  });
  add(7, B10, "Số trung bình khi gộp hai lớp", DC + " (Phần II)", r => {
    const [X, Y] = two(r), [d, e] = D2(r, { k: [4, 5], pool: HS }), f = d.f.map((x, i) => x + e.f[i]), g = ST(d.u, f), A = NA(g.mean); if (!A) return null; g.cx = d.cx;
    return { t: "num", q: `Bảng sau cho ${nm(d.cx)} (đã ghép nhóm) của học sinh lớp ${X} và lớp ${Y}. Tính số trung bình của mẫu gồm tất cả học sinh hai lớp (làm tròn kết quả đến ${A.w}).`, a: A.a,
      fig: TB(d, { ser: [{ lab: "Lớp " + X, v: d.f }, { lab: "Lớp " + Y, v: e.f }] }), gy: `Gộp hai lớp: tần số mỗi nhóm bằng tổng tần số hai lớp.`, c: { k: "mergeMean", u: d.u, f: d.f, f2: e.f },
      lg: LG(`Gộp thành một mẫu ghép nhóm rồi tính số trung bình (không lấy trung bình cộng hai số trung bình khi cỡ mẫu khác nhau).`, [
        S(`Tần số gộp: ${f.join("; ")}; $n = ${g.n}$.`, `Mẫu gộp có cùng các nhóm, tần số cộng lại.`, `Cộng tần số từng nhóm của hai lớp.`, f.map((x, i) => `Nhóm $${IV(d.u[i], d.u[i + 1])}$: $${d.f[i]} + ${e.f[i]} = ${x}$.`)),
        stMean(g, A.g)], `Số trung bình của cả hai lớp $${A.tx.replace("= ", "= ").replace("\\approx ", "\\approx ")}$`.replace("$= ", "$\\bar x = ").replace("$\\approx ", "$\\bar x \\approx ") + ` (${d.cx.dv}).`) };
  });
  add(7, B10, "Độ lệch chuẩn khi đổi độ C sang độ F", SG10 + " (Bài tập cuối chương)", r => {
    const s = cl(R(r, 50, 450) / 100), o = MCN(1.8 * s, [1.8 * s + 32, 3.24 * s, s, s + 32], 2);
    return { t: "mc", q: `Nhiệt độ cao nhất (°C) của các ngày trong tháng ${R(r, 1, 12)} ở ${P(r, ["Hà Nội", "Huế", "Đà Nẵng", "Hải Phòng", "Cần Thơ", "Đà Lạt"])} được ghép nhóm, có độ lệch chuẩn $s = ${DX(s)}$ °C. Đổi sang độ F theo công thức $F = 1{,}8C + 32$. Độ lệch chuẩn tính theo độ F (làm tròn đến hàng phần trăm) là`, ...o,
      gy: `$y = ax + b$ thì $s_y = |a|\\,s_x$: số cộng thêm $b$ không ảnh hưởng.`, c: { k: "CtoF", s },
      lg: LG(`Phép đổi $F = 1{,}8C + 32$ gồm nhân $1{,}8$ và cộng $32$.`, [
        S(`Cộng $32$ không đổi độ lệch chuẩn; nhân $1{,}8$ thì độ lệch chuẩn nhân $1{,}8$.`, `Nếu $y_i = ax_i + b$ thì $\\bar y = a\\bar x + b$, $y_i - \\bar y = a(x_i - \\bar x)$, nên $s_y^2 = a^2 s_x^2$, $s_y = |a|\\,s_x$.`, `Áp dụng với $a = 1{,}8$, $b = 32$.`,
          [`$F_i - \\bar F = 1{,}8(C_i - \\bar C)$.`, `$s_F = 1{,}8\\,s_C$.`]),
        S(`$s_F = 1{,}8\\cdot ${DX(s)} ${AX(1.8 * s, 2)}$.`, `Thay số.`, `Nhân.`, [`$1{,}8\\cdot ${DX(s)} = ${DX(cl(1.8 * s))}$.`], `Lỗi hay gặp: cộng thêm $32$ hoặc nhân $1{,}8^2 = 3{,}24$.`)],
        `Chọn $${DX(rnd(1.8 * s, 2))}$.`) };
  });
  add(7, B10, "Sắp xếp độ phân tán từ trung bình và trung bình bình phương", SG10, r => {
    const nmz = SH(r, LOPS).slice(0, 4), v = SH(r, Array.from({ length: 40 }, (_, i) => i + 4)).slice(0, 4), L = nmz.map((x, i) => { const m = R(r, 5, 40); return { nm: x, m, E: m * m + v[i] }; });
    const srt = L.slice().sort((a, b) => (a.E - a.m * a.m) - (b.E - b.m * b.m));
    return { t: "order", q: `Với mẫu số liệu ghép nhóm về điểm của mỗi lớp, kí hiệu $\\bar x$ là số trung bình và $T = \\dfrac{m_1x_1^2 + \\dots + m_kx_k^2}{n}$. ${L.map(x => `Lớp ${x.nm}: $\\bar x = ${x.m}$, $T = ${x.E}$`).join("; ")}. Sắp xếp các lớp theo độ lệch chuẩn tăng dần.`,
      items: srt.map(x => "Lớp " + x.nm), gy: `$s^2 = T - \\bar x^2$.`, c: { k: "ordET", L },
      lg: LG(`Tính phương sai của từng lớp bằng $s^2 = T - \\bar x^2$; $s$ tăng cùng $s^2$.`, [
        S(L.map(x => `$s^2_{${x.nm}} = ${x.E - x.m * x.m}$`).join("; ") + ".", `$s^2 = \\dfrac{1}{n}\\sum m_ix_i^2 - \\bar x^2 = T - \\bar x^2$.`, `Thay số cho từng lớp.`, L.map(x => `Lớp ${x.nm}: $${x.E} - ${x.m}^2 = ${x.E} - ${x.m * x.m} = ${x.E - x.m * x.m}$.`)),
        S(`Tăng dần: ${srt.map(x => x.nm).join(", ")}.`, `$s = \\sqrt{s^2}$ đồng biến theo $s^2$.`, `Xếp các $s^2$.`, [srt.map(x => x.E - x.m * x.m).join(" < ") + "."], `Lỗi hay gặp: so sánh $T$ hoặc $\\bar x$ thay vì $s^2$.`)],
        `Thứ tự: ${srt.map(x => "Lớp " + x.nm).join(" → ")}.`) };
  });
  add(7, B10, "Tìm hai tần số chưa biết từ cỡ mẫu và số trung bình", D10(3) + " (Phần III, Câu 6)", r => {
    const d = mk(r, { k: [4, 5], hi: 12 }), [i, j] = SH(r, d.f.map((_, t) => t)).slice(0, 2).sort((a, b) => a - b), x = d.f[i], y = d.f[j]; if (x === y || !ex(d.mean, 2)) return null;
    const fv = d.f.map((v, t) => t === i ? "x" : t === j ? "y" : v), n0 = d.n - x - y, S0 = cl(d.S1 - x * d.c[i] - y * d.c[j]); const ex2 = uniq("", [x + 1, y + 1, Math.abs(x - y), x + y].map(String)).filter(z => z !== String(x) && z !== String(y)).slice(0, 2);
    return { t: "fill", q: `Cho mẫu số liệu ghép nhóm về ${nm(d.cx)} như bảng sau, có cỡ mẫu $n = ${d.n}$ và số trung bình $\\bar x = ${DX(d.mean)}$. Khi đó $x =$ [[1]] và $y =$ [[2]].`, slots: [String(x), String(y)], extra: ex2, fig: TB(d, { fv }),
      gy: `Lập hệ hai phương trình: một từ cỡ mẫu, một từ số trung bình.`, c: CD(d, { k: "fillXY", i, j }),
      lg: LG(`Hai ẩn cần hai phương trình: tổng tần số và tổng $m_ix_i$.`, [
        S(`$x + y = ${d.n} - ${n0} = ${x + y}$.`, `$n = m_1 + \\dots + m_k$.`, `Cộng các tần số đã biết rồi trừ khỏi $n$.`, [`Tần số đã biết có tổng $${n0}$.`, `$x + y = ${d.n} - ${n0} = ${x + y}$.`]),
        S(`$${DX(d.c[i])}x + ${DX(d.c[j])}y = ${DX(cl(d.S1 - S0))}$.`, `$\\sum m_ix_i = \\bar x\\cdot n$.`, `Tổng các tích đã biết là $${DX(S0)}$; $\\bar x\\cdot n = ${DX(d.mean)}\\cdot ${d.n} = ${DX(d.S1)}$.`, [`$${DX(S0)} + ${DX(d.c[i])}x + ${DX(d.c[j])}y = ${DX(d.S1)}$.`, `$${DX(d.c[i])}x + ${DX(d.c[j])}y = ${DX(cl(d.S1 - S0))}$.`]),
        S(`Giải hệ được $x = ${x}$, $y = ${y}$.`, `Phương pháp thế.`, `Thay $y = ${x + y} - x$ vào phương trình thứ hai.`, [`$${DX(d.c[i])}x + ${DX(d.c[j])}(${x + y} - x) = ${DX(cl(d.S1 - S0))}$.`, `$${DX(cl(d.c[i] - d.c[j]))}x = ${DX(cl(d.S1 - S0 - d.c[j] * (x + y)))}$ nên $x = ${x}$, $y = ${y}$.`])],
        `$x = ${x}$, $y = ${y}$.`) };
  });
  add(7, B9, "Tìm tần số từ cỡ mẫu rồi tính tứ phân vị thứ nhất", SG9, r => {
    const d = mk(r, { k: [5, 6] }), j = R(r, 1, d.k - 1), q = QQ(d, 1), A = NA(q.v); if (!q.ok || !A) return null; const fv = d.f.map((v, t) => t === j ? "x" : v);
    return { t: "num", q: `Cho mẫu số liệu ghép nhóm về ${nm(d.cx)} như bảng sau, có cỡ mẫu $n = ${d.n}$. Tính tứ phân vị thứ nhất của mẫu (làm tròn kết quả đến ${A.w}).`, a: A.a, fig: TB(d, { fv }),
      gy: `Tìm $x$ từ cỡ mẫu trước, rồi mới lập tần số tích luỹ.`, c: CD(d, { k: "Q1x", j }),
      lg: LG(`Hoàn thiện bảng rồi tính $Q_1$.`, [S(`$x = ${d.n} - ${d.n - d.f[j]} = ${d.f[j]}$.`, `$n = m_1 + \\dots + m_k$.`, `Lấy cỡ mẫu trừ tổng các tần số đã biết.`, [`Tổng tần số đã biết: $${d.f.filter((_, t) => t !== j).join(" + ")} = ${d.n - d.f[j]}$.`, `$x = ${d.n} - ${d.n - d.f[j]} = ${d.f[j]}$.`]), stQ(d, 1, A.g)],
        `$Q_1 ${A.tx}$ (${d.cx.dv}).`) };
  });
  add(7, B9, "Ngưỡng trên của giá trị bất thường", D10(1) + " (Câu 11)", r => {
    const d = mk(r, { k: [5, 6] }); if (!Qok(d)) return null; const q1 = QQ(d, 1).v, q3 = QQ(d, 3).v, D = q3 - q1, v = q3 + 1.5 * D, g = dd(v); if (tie(v, g)) return null;
    const o = MCN(v, [q3 + D, q1 + 1.5 * D, q3 + 1.5 * d.R, q3 + 3 * D], g);
    return { t: "mc", q: `Cho mẫu số liệu ghép nhóm về ${d.cx.ds(d.n)} như bảng sau. Một giá trị được xem là bất thường (phía trên) nếu lớn hơn $Q_3 + 1{,}5\\Delta_Q$. Giá trị $Q_3 + 1{,}5\\Delta_Q$ (làm tròn đến ${LT(g)}) bằng`, ...o, fig: TB(d),
      gy: `Tính $Q_1$, $Q_3$, $\\Delta_Q$ rồi thay vào $Q_3 + 1{,}5\\Delta_Q$.`, c: CD(d, { k: "upper" }),
      lg: LG(`Khoảng tứ phân vị giúp nhận ra giá trị bất thường.`, [stQ(d, 1, 4), stQ(d, 3, 4), stDQ(d, 4),
        S(`$Q_3 + 1{,}5\\Delta_Q ${AX(v, g)}$.`, `Ngưỡng trên $Q_3 + 1{,}5\\Delta_Q$.`, `Thay các giá trị chưa làm tròn.`, [`$${DX(rnd(q3, 4))} + 1{,}5\\cdot ${DX(rnd(D, 4))} ${AX(v, g)}$.`])],
        `Chọn $${DX(rnd(v, g))}$.`) };
  });
  add(7, B9, "Khoảng tứ phân vị qua phép biến đổi y = ax + b", SG9, r => {
    const d = mk(r, { k: [5, 6] }); if (!Qok(d)) return null; const a = P(r, [2, 3, -2, -3, 0.5, 1.5]), b = R(r, -20, 20), D = QQ(d, 3).v - QQ(d, 1).v, v = Math.abs(a) * D, A = NA(v); if (!A || b === 0) return null;
    return { t: "num", q: `Cho mẫu số liệu ghép nhóm về ${nm(d.cx)} như bảng sau. Lập mẫu mới bằng cách biến đổi mọi giá trị theo $y = ${DX(a)}x ${b < 0 ? "-" : "+"} ${Math.abs(b)}$. Tính khoảng tứ phân vị của mẫu mới (làm tròn kết quả đến ${A.w}).`, a: A.a, fig: TB(d),
      gy: `$y = ax + b$ thì $\\Delta_{Q,y} = |a|\\,\\Delta_{Q,x}$.`, c: CD(d, { k: "DQlin", a, b }),
      lg: LG(`Tính $\\Delta_Q$ của mẫu ban đầu rồi nhân với $|a|$.`, [stQ(d, 1, 4), stQ(d, 3, 4), stDQ(d, 4),
        S(`$\\Delta_{Q,y} = |${DX(a)}|\\cdot\\Delta_{Q,x} ${AX(v, A.g)}$.`, `Với $y = ax + b$: các đầu mút nhóm biến đổi theo $a$, $b$${a < 0 ? "; khi $a < 0$ thứ tự đảo ngược nên $Q_1$ mới ứng với $Q_3$ cũ" : ""}; $\\Delta_{Q,y} = |a|\\,\\Delta_{Q,x}$.`, `Số cộng $b$ không ảnh hưởng đến khoảng tứ phân vị.`,
          [`$|${DX(a)}| = ${DX(Math.abs(a))}$.`, `$${DX(Math.abs(a))}\\cdot ${DX(rnd(D, 4))} ${AX(v, A.g)}$.`], `Lỗi hay gặp: cộng thêm $b$ hoặc giữ dấu âm của $a$.`)],
        `$\\Delta_{Q,y} ${A.tx}$.`) };
  });
  add(7, B10, "Phương sai thay đổi khi chuyển số liệu giữa hai nhóm (đúng – sai)", SG10, r => {
    const d = mk(r, { k: [4, 5], lo: 3 }), t = R(r, 1, Math.min(3, d.f[0] - 1)), f = d.f.slice(); if (t < 1) return null; f[0] -= t; f[d.k - 1] += t; const e = ST(d.u, f); e.cx = d.cx;
    if (Math.abs(e.v - d.v) < 1e-6) return null; const real = e.v > d.v, cl2 = P(r, [0, 1]), ok = (cl2 === 1) === real;
    return { t: "tf", q: `Cho mẫu số liệu ghép nhóm về ${d.cx.ds(d.n)} như bảng sau. Do nhập nhầm, có ${t} số liệu thuộc nhóm cuối bị ghi vào nhóm đầu; sửa lại cho đúng (chuyển ${t} số liệu từ nhóm đầu sang nhóm cuối). Khẳng định: "Phương sai của mẫu sau khi sửa ${cl2 ? "lớn hơn" : "nhỏ hơn"} phương sai ban đầu."`, a: ok, fig: TB(d),
      gy: `Tính phương sai trước và sau (cỡ mẫu không đổi).`, c: CD(d, { k: "tfMove", t, cl: cl2 }),
      lg: LG(`So sánh hai phương sai.`, [stMean(d, 4), stVar(d, 4), S(`Sau khi sửa: tần số ${f.join("; ")}; $s'^2 \\approx ${DX(rnd(e.v, 4))}$.`, `Công thức rút gọn của phương sai.`, `Tính lại $\\sum m_ix_i$, $\\sum m_ix_i^2$ với tần số mới.`,
        [`$\\sum m_ix_i = ${DX(e.S1)}$, $\\sum m_ix_i^2 = ${DX(e.S2)}$.`, `$s'^2 = \\dfrac{${DX(e.S2)}}{${e.n}} - \\left(\\dfrac{${DX(e.S1)}}{${e.n}}\\right)^2 \\approx ${DX(rnd(e.v, 4))}$.`, `$s'^2 ${real ? ">" : "<"} s^2 \\approx ${DX(rnd(d.v, 4))}$.`])],
        `Khẳng định ${ok ? "ĐÚNG" : "SAI"}.`) };
  });
  add(7, B9, "Hiệu Q3 − Q2 của mẫu ghép nhóm", SG9, r => {
    const d = mk(r, { k: [5, 6] }); if (!Qok(d)) return null; const q1 = QQ(d, 1).v, q2 = QQ(d, 2).v, q3 = QQ(d, 3).v, v = q3 - q2, g = Math.max(1, dd(v)); if (tie(v, g)) return null;
    const o = MCN(v, [q2 - q1, q3 - q1, (q3 - q1) / 2], g);
    return { t: "mc", q: `Cho mẫu số liệu ghép nhóm về ${d.cx.ds(d.n)} như bảng sau. Giá trị $Q_3 - Q_2$ (làm tròn đến ${LT(g)}) bằng`, ...o, fig: TB(d),
      gy: `Tính riêng $Q_2$ (trung vị) và $Q_3$.`, c: CD(d, { k: "q3q2" }),
      lg: LG(`$Q_3 - Q_2$ cho biết độ trải của một phần tư số liệu ngay trên trung vị.`, [stQ(d, 2, 4), stQ(d, 3, 4),
        S(`$Q_3 - Q_2 ${AX(v, g)}$.`, `Trừ hai số.`, `Dùng giá trị chưa làm tròn.`, [`$${DX(rnd(q3, 4))} - ${DX(rnd(q2, 4))} ${AX(v, g)}$.`])],
        `Chọn $${DX(rnd(v, g))}$.`) };
  });
  add(7, B10, "Khoảng một độ lệch chuẩn quanh số trung bình", SG10, r => {
    const d = mk(r, { k: [4, 5], hi: 12 }), g = 1, a = d.mean - d.sd, b = d.mean + d.sd; if (tie(a, g) || tie(b, g)) return null;
    const ivx = (x, y) => `$[${DX(rnd(x, g))}; ${DX(rnd(y, g))}]$`, ops = [ivx(a, b), ivx(d.mean - d.v, d.mean + d.v), ivx(d.mean - d.sd / 2, d.mean + d.sd / 2), ivx(d.mean - 2 * d.sd, d.mean + 2 * d.sd)]; if (new Set(ops).size < 4) return null;
    return { t: "mc", q: `Cho mẫu số liệu ghép nhóm về ${d.cx.ds(d.n)} như bảng sau. Khoảng $[\\bar x - s; \\bar x + s]$ (các đầu mút làm tròn đến hàng phần mười) là`, a: ops[0], d: ops.slice(1), fig: TB(d),
      gy: `Tính $\\bar x$ và $s$ (căn của phương sai) rồi trừ, cộng.`, c: CD(d, { k: "ivS" }),
      lg: LG(`Cần cả số trung bình và độ lệch chuẩn.`, [stN(d), stMean(d, 4), stVar(d, 4), stSd(d, 4),
        S(`$\\bar x - s \\approx ${DX(rnd(a, 1))}$; $\\bar x + s \\approx ${DX(rnd(b, 1))}$.`, `Trừ, cộng rồi làm tròn.`, `Dùng giá trị chưa làm tròn.`, [`$${DX(rnd(d.mean, 4))} - ${DX(rnd(d.sd, 4))} \\approx ${DX(rnd(a, 1))}$.`, `$${DX(rnd(d.mean, 4))} + ${DX(rnd(d.sd, 4))} \\approx ${DX(rnd(b, 1))}$.`], `Lỗi hay gặp: dùng phương sai $s^2$ thay cho $s$.`)],
        `Chọn ${ops[0]}.`) };
  });
  add(7, B10, "Phương sai của mẫu chỉ có hai nhóm", SG10, r => {
    const cx = P(r, CTX), d = mk(r, { cx, k: 2, lo: 3, hi: 30 }), A = NA(d.v); if (!A || d.f[0] === d.f[1]) return null; const p = d.f[0], q = d.f[1], h = d.h;
    return { t: "num", q: `Mẫu số liệu ghép nhóm về ${nm(cx)} chỉ gồm hai nhóm như bảng sau. Tính phương sai của mẫu (làm tròn kết quả đến ${A.w}).`, a: A.a, fig: TB(d),
      gy: `Có thể tính trực tiếp, hoặc dùng $s^2 = \\frac{pq}{(p+q)^2}h^2$ với $h$ là khoảng cách hai giá trị đại diện.`, c: CD(d, { k: "VAR2" }),
      lg: LG(`Mẫu hai nhóm: tính bằng công thức thường, kiểm tra bằng công thức nhanh.`, [stMean(d, 4), stVar(d, A.g),
        S(`Kiểm tra: $\\dfrac{${p}\\cdot ${q}}{${p + q}^2}\\cdot ${DX(h)}^2 ${AX(d.v, A.g)}$.`, `Với hai giá trị $x_1, x_2$ tần số $p, q$: $s^2 = \\dfrac{pq}{(p+q)^2}(x_2 - x_1)^2$.`, `$x_2 - x_1 = ${DX(h)}$.`,
          [`$\\dfrac{${p * q}}{${(p + q) * (p + q)}}\\cdot ${DX(cl(h * h))} ${AX(d.v, A.g)}$.`], `Mẹo nhớ: hai nhóm thì $s = \\dfrac{\\sqrt{pq}}{p+q}\\,|x_2 - x_1|$.`)],
        `Phương sai $s^2 ${A.tx}$.`) };
  });
  add(7, B9, "Giá trị Q1 và Q3 đọc từ biểu đồ (kéo thả)", D10(6), r => {
    const d = mk(r, { k: [5, 6] }); if (!Qok(d)) return null; const a = QQ(d, 1).v, b = QQ(d, 3).v; if (tie(a, 2) || tie(b, 2)) return null; const sl = [DT(rnd(a, 2)), DT(rnd(b, 2))];
    const ex2 = uniq("", [DT(rnd(QQ(d, 2).v, 2)), DT(rnd(a + d.h, 2)), DT(rnd(b - d.h / 2, 2)), DT(rnd(b - a, 2))]).filter(x => !sl.includes(x)).slice(0, 3); if (ex2.length < 3) return null;
    return { t: "fill", q: `Biểu đồ sau biểu diễn mẫu số liệu ghép nhóm về ${d.cx.ds(d.n)}. Làm tròn đến hàng phần trăm: $Q_1 \\approx$ [[1]] và $Q_3 \\approx$ [[2]].`, slots: sl, extra: ex2, fig: HIST(d),
      gy: `Đọc tần số từ đỉnh cột, lập tần số tích luỹ, dùng công thức nội suy.`, c: CD(d, { k: "fillQ13h" }),
      lg: LG(`Chuyển biểu đồ thành bảng rồi tính hai tứ phân vị.`, [stN(d), stQ(d, 1, 2), stQ(d, 3, 2)], `$Q_1 \\approx ${DX(rnd(a, 2))}$; $Q_3 \\approx ${DX(rnd(b, 2))}$.`) };
  });
  add(7, BT, "Tìm khẳng định sai về một mẫu ghép nhóm", D10(1) + " (Phần II, Câu 4)", r => {
    const d = mk(r, { k: [5, 6] }), q = QQ(d, 3); if (!q.ok) return null; const g = dd(d.mean); if (tie(d.mean, g)) return null; const bad = R(r, 0, 3);
    const nb = bad === 0 ? d.n + P(r, [-2, 2, 3]) : d.n, Rb = bad === 1 ? cl(d.R - d.h) : d.R, gi = bad === 2 ? (q.i > 0 ? q.i - 1 : q.i + 1) : q.i, mb = bad === 3 ? rnd(d.mean + P(r, [-1, 1]) * d.h / 2, g) : rnd(d.mean, g);
    const st = [`Cỡ mẫu bằng $${nb}$`, `Khoảng biến thiên bằng $${DX(Rb)}$`, `Nhóm chứa tứ phân vị thứ ba là $${IV(d.u[gi], d.u[gi + 1])}$`, `Số trung bình xấp xỉ $${DX(mb)}$ (làm tròn đến ${LT(g)})`];
    return { t: "mc", q: `Cho mẫu số liệu ghép nhóm về ${d.cx.ds(d.n).replace(/của \d+ /, "của một nhóm ").replace(/trong \d+ ngày/, "trong một số ngày")} như bảng sau. Khẳng định nào sau đây SAI?`, a: st[bad], d: st.filter((_, i) => i !== bad), fig: TB(d),
      gy: `Kiểm tra lần lượt: cỡ mẫu, $R$, nhóm chứa $Q_3$, số trung bình.`, c: CD(d, { k: "falseSt", cl: { n: nb, R: Rb, gi, m: mb, g }, bad }),
      lg: LG(`Tính đúng cả bốn đại lượng rồi đối chiếu.`, [stN(d), stR(d), stG(d, 3), stMean(d, g)], `Khẳng định sai là: ${st[bad]}. Chọn khẳng định đó.`) };
  });
  add(7, B9, "So sánh khoảng tứ phân vị của ba lớp (sắp xếp)", DC + " (Phần II)", r => {
    const cls = SH(r, LOPS).slice(0, 3), d = mk(r, { k: 5, pool: HS }), fs = [d.f, gF(r, 5, 2, 14), gF(r, 5, 2, 14)], ds = fs.map(f => ST(d.u, f)); if (!ds.every(Qok)) return null;
    const Dv = ds.map(e => QQ(e, 3).v - QQ(e, 1).v), L = cls.map((x, i) => ({ nm: x, D: Dv[i], e: ds[i] })), srt = L.slice().sort((a, b) => a.D - b.D); if (srt[1].D - srt[0].D < 0.05 || srt[2].D - srt[1].D < 0.05) return null;
    return { t: "order", q: `Bảng sau cho ${nm(d.cx)} (ghép nhóm) của học sinh ba lớp. Sắp xếp các lớp theo khoảng tứ phân vị tăng dần.`, items: srt.map(x => "Lớp " + x.nm),
      fig: TB(d, { ser: L.map(x => ({ lab: "Lớp " + x.nm, v: x.e.f })) }), gy: `Tính $\\Delta_Q = Q_3 - Q_1$ cho từng lớp.`, c: { k: "ord3DQ", u: d.u, fs: L.map(x => x.e.f), names: cls },
      lg: LG(`Tính khoảng tứ phân vị của từng lớp.`, L.map(x => S(`Lớp ${x.nm}: $\\Delta_Q \\approx ${DX(rnd(x.D, 3))}$.`, `$\\Delta_Q = Q_3 - Q_1$.`, `Cỡ mẫu $n = ${x.e.n}$.`,
        [`$Q_1 = ${DX(QQ(x.e, 1).lo)} + \\dfrac{${DX(QQ(x.e, 1).pos)} - ${QQ(x.e, 1).C}}{${QQ(x.e, 1).m}}\\cdot ${DX(d.h)} \\approx ${DX(rnd(QQ(x.e, 1).v, 3))}$.`, `$Q_3 = ${DX(QQ(x.e, 3).lo)} + \\dfrac{${DX(QQ(x.e, 3).pos)} - ${QQ(x.e, 3).C}}{${QQ(x.e, 3).m}}\\cdot ${DX(d.h)} \\approx ${DX(rnd(QQ(x.e, 3).v, 3))}$.`, `$\\Delta_Q \\approx ${DX(rnd(x.D, 3))}$.`])),
        `Thứ tự: ${srt.map(x => "Lớp " + x.nm).join(" → ")}.`) };
  });
  add(7, B10, "Phương sai qua phép biến đổi y = ax + b", SG10, r => {
    const d = mk(r, { k: [4, 5], hi: 12 }), a = P(r, [2, 3, -2, 0.5, -0.5, 1.5]), b = R(r, -10, 10), v = a * a * d.v, A = NA(v); if (!A || b === 0) return null;
    return { t: "num", q: `Cho mẫu số liệu ghép nhóm về ${nm(d.cx)} như bảng sau. Biến đổi mọi giá trị theo $y = ${DX(a)}x ${b < 0 ? "-" : "+"} ${Math.abs(b)}$. Tính phương sai của mẫu mới (làm tròn kết quả đến ${A.w}).`, a: A.a, fig: TB(d),
      gy: `$y = ax + b$ thì $s_y^2 = a^2 s_x^2$.`, c: CD(d, { k: "Vlin", a, b }),
      lg: LG(`Tính phương sai mẫu ban đầu rồi nhân với $a^2$.`, [stN(d), stMean(d, 4), stVar(d, 4),
        S(`$s_y^2 = (${DX(a)})^2 s_x^2 ${AX(v, A.g)}$.`, `$y_i - \\bar y = a(x_i - \\bar x)$ nên $s_y^2 = a^2 s_x^2$.`, `$a^2 = ${DX(cl(a * a))}$; số cộng $b$ không ảnh hưởng.`, [`$${DX(cl(a * a))}\\cdot ${DX(rnd(d.v, 4))} ${AX(v, A.g)}$.`], `Lỗi hay gặp: nhân với $a$ (không bình phương) hoặc cộng thêm $b$.`)],
        `$s_y^2 ${A.tx}$.`) };
  });
  add(7, B10, "So sánh phương sai hai mẫu theo tỉ số (đúng – sai)", SG10, r => {
    const [X, Y] = two(r), [d, e] = D2(r, { k: [4, 5], pool: HS }), t = P(r, [1.5, 2]); if (Math.abs(d.v - t * e.v) < 0.05) return null; const ok = d.v > t * e.v;
    return { t: "tf", q: `Bảng sau cho ${nm(d.cx)} (ghép nhóm) của học sinh lớp ${X} và lớp ${Y}. Khẳng định: "Phương sai của lớp ${X} lớn hơn $${DX(t)}$ lần phương sai của lớp ${Y}."`, a: ok,
      fig: TB(d, { ser: [{ lab: "Lớp " + X, v: d.f }, { lab: "Lớp " + Y, v: e.f }] }), gy: `Tính hai phương sai rồi so sánh $s_{${X}}^2$ với $${DX(t)}s_{${Y}}^2$.`, c: { k: "tfRatio", u: d.u, f: d.f, f2: e.f, t },
      lg: LG(`Tính phương sai từng lớp.`, [
        S(`$s_{${X}}^2 \\approx ${DX(rnd(d.v, 3))}$.`, `$s^2 = \\frac{1}{n}\\sum m_ix_i^2 - \\bar x^2$.`, `Lớp ${X}: $n = ${d.n}$, $\\sum m_ix_i = ${DX(d.S1)}$, $\\sum m_ix_i^2 = ${DX(d.S2)}$.`, [`$s^2 = \\dfrac{${DX(d.S2)}}{${d.n}} - \\left(\\dfrac{${DX(d.S1)}}{${d.n}}\\right)^2 \\approx ${DX(rnd(d.v, 3))}$.`]),
        S(`$s_{${Y}}^2 \\approx ${DX(rnd(e.v, 3))}$.`, `Như trên.`, `Lớp ${Y}: $n = ${e.n}$, $\\sum m_ix_i = ${DX(e.S1)}$, $\\sum m_ix_i^2 = ${DX(e.S2)}$.`, [`$s^2 = \\dfrac{${DX(e.S2)}}{${e.n}} - \\left(\\dfrac{${DX(e.S1)}}{${e.n}}\\right)^2 \\approx ${DX(rnd(e.v, 3))}$.`]),
        S(`$${DX(t)}\\cdot s_{${Y}}^2 \\approx ${DX(rnd(t * e.v, 3))}$ ${ok ? "<" : ">"} $s_{${X}}^2$.`, `So sánh hai số.`, `Nhân rồi so.`, [`$${DX(t)}\\cdot ${DX(rnd(e.v, 3))} \\approx ${DX(rnd(t * e.v, 3))}$.`])],
        `Khẳng định ${ok ? "ĐÚNG" : "SAI"}.`) };
  });
  /* ======================= CẢNH GIỚI 8 – VẬN DỤNG ======================= */
  const stMerge = (d, e, g) => S(`Tần số gộp: ${g.f.join("; ")}; $n = ${g.n}$.`, `Gộp hai mẫu cùng các nhóm: tần số mỗi nhóm bằng tổng hai tần số.`, `Cộng tần số từng nhóm.`, g.f.map((x, i) => `Nhóm $${IV(d.u[i], d.u[i + 1])}$: $${d.f[i]} + ${e.f[i]} = ${x}$.`));
  add(8, B9, "Tìm tần số từ số trung bình rồi tính khoảng tứ phân vị", D10(3) + " (Phần III, Câu 6)", r => {
    const d = mk(r, { k: [5, 6] }), j = R(r, 0, d.k - 1), x = d.f[j]; if (!ex(d.mean, 2) || Math.abs(d.c[j] - d.mean) < 1e-9 || !Qok(d)) return null; const D = QQ(d, 3).v - QQ(d, 1).v, A = NA(D); if (!A) return null;
    const fv = d.f.map((v, i) => i === j ? "x" : v), n0 = d.n - x, S0 = cl(d.S1 - x * d.c[j]);
    return { t: "num", q: `Cho mẫu số liệu ghép nhóm về ${nm(d.cx)} như bảng sau ($x$ nguyên dương), có số trung bình $\\bar x = ${DX(d.mean)}$. Tính khoảng tứ phân vị của mẫu (làm tròn kết quả đến ${A.w}).`, a: A.a, fig: TB(d, { fv }),
      gy: `Tìm $x$ từ số trung bình trước, sau đó mới tính $Q_1$, $Q_3$.`, c: CD(d, { k: "DQxmean", j }),
      lg: LG(`Hai giai đoạn: giải phương trình tìm $x$, rồi tính $\\Delta_Q$.`, [
        S(`$${DX(S0)} + ${DX(d.c[j])}x = ${DX(d.mean)}(${n0} + x)$ nên $x = ${x}$.`, `$\\bar x = \\dfrac{\\sum m_ix_i}{n}$.`, `Giá trị đại diện ${xsTxt(d)}; $n = ${n0} + x$.`,
          [`$\\sum m_ix_i = ${DX(S0)} + ${DX(d.c[j])}x$.`, `$${DX(S0)} + ${DX(d.c[j])}x = ${DX(cl(d.mean * n0))} + ${DX(d.mean)}x$.`, `$${DX(cl(d.c[j] - d.mean))}x = ${DX(cl(d.mean * n0 - S0))}$ nên $x = ${x}$, $n = ${d.n}$.`]),
        stQ(d, 1, 4), stQ(d, 3, 4), stDQ(d, A.g)], `$\\Delta_Q ${A.tx}$ (${d.cx.dv}).`) };
  });
  add(8, B10, "Độ lệch chuẩn của mẫu gộp hai lớp", DC + " (Phần II)", r => {
    const [X, Y] = two(r), [d, e] = D2(r, { k: [4, 5], pool: HS }), g = ST(d.u, d.f.map((x, i) => x + e.f[i])); g.cx = d.cx; const gg = 2; if (tie(g.sd, gg)) return null;
    const o = MCN(g.sd, [(d.sd + e.sd) / 2, Math.sqrt((d.v + e.v) / 2), d.sd + e.sd, g.v], gg);
    return { t: "mc", q: `Bảng sau cho ${nm(d.cx)} (ghép nhóm) của học sinh lớp ${X} và lớp ${Y}. Độ lệch chuẩn của mẫu gồm tất cả học sinh hai lớp (làm tròn đến hàng phần trăm) là`, ...o,
      fig: TB(d, { ser: [{ lab: "Lớp " + X, v: d.f }, { lab: "Lớp " + Y, v: e.f }] }), gy: `Gộp thành một bảng (cộng tần số) rồi tính $s$; không lấy trung bình hai độ lệch chuẩn.`, c: { k: "mergeSD", u: d.u, f: d.f, f2: e.f },
      lg: LG(`Độ lệch chuẩn của mẫu gộp phải tính lại từ bảng gộp.`, [stMerge(d, e, g), stMean(g, 4), stVar(g, 4), stSd(g, 2)], `$s ${AX(g.sd, 2)}$. Chọn $${DX(rnd(g.sd, 2))}$.`) };
  });
  add(8, B10, "Phương sai của hai nhóm gộp từ các số đặc trưng", SG10 + " (Bài tập cuối chương)", r => {
    const n1 = R(r, 15, 45), n2 = R(r, 15, 45), m1 = R(r, 50, 80), m2 = m1 + P(r, [-1, 1]) * R(r, 1, 8), v1 = R(r, 10, 90), v2 = R(r, 10, 90), N = n1 + n2;
    const m = (n1 * m1 + n2 * m2) / N, v = (n1 * (v1 + m1 * m1) + n2 * (v2 + m2 * m2)) / N - m * m, A = NA(v); if (!A) return null; const [X, Y] = two(r);
    return { t: "num", q: `Điểm thi (ghép nhóm) của lớp ${X}: ${n1} học sinh, số trung bình ${m1}, phương sai ${v1}; lớp ${Y}: ${n2} học sinh, số trung bình ${m2}, phương sai ${v2}. Tính phương sai điểm của cả hai lớp (làm tròn kết quả đến ${A.w}).`, a: A.a,
      gy: `Dùng $\\frac{1}{n}\\sum m_ix_i^2 = s^2 + \\bar x^2$ cho từng lớp để tìm tổng $\\sum m_ix_i^2$ của cả hai lớp.`, c: { k: "poolV", n1, n2, m1, m2, v1, v2 },
      lg: LG(`Phương sai gộp không phải trung bình hai phương sai: phải đi qua tổng $\\sum m_ix_i$ và $\\sum m_ix_i^2$.`, [
        S(`$\\sum m_ix_i = ${n1}\\cdot ${m1} + ${n2}\\cdot ${m2} = ${n1 * m1 + n2 * m2}$; $\\bar x = \\dfrac{${n1 * m1 + n2 * m2}}{${N}}$.`, `$\\sum m_ix_i = n\\bar x$.`, `Áp dụng cho từng lớp rồi cộng.`,
          [`Lớp ${X}: $${n1}\\cdot ${m1} = ${n1 * m1}$; lớp ${Y}: $${n2}\\cdot ${m2} = ${n2 * m2}$.`, `Cả hai lớp: $n = ${N}$, $\\bar x = \\dfrac{${n1 * m1 + n2 * m2}}{${N}} \\approx ${DX(rnd(m, 4))}$.`]),
        S(`$\\sum m_ix_i^2 = ${n1}(${v1} + ${m1}^2) + ${n2}(${v2} + ${m2}^2) = ${n1 * (v1 + m1 * m1) + n2 * (v2 + m2 * m2)}$.`, `$\\sum m_ix_i^2 = n(s^2 + \\bar x^2)$.`, `Áp dụng cho từng lớp.`,
          [`Lớp ${X}: $${n1}(${v1} + ${m1 * m1}) = ${n1 * (v1 + m1 * m1)}$.`, `Lớp ${Y}: $${n2}(${v2} + ${m2 * m2}) = ${n2 * (v2 + m2 * m2)}$.`]),
        S(`$s^2 = \\dfrac{${n1 * (v1 + m1 * m1) + n2 * (v2 + m2 * m2)}}{${N}} - \\left(\\dfrac{${n1 * m1 + n2 * m2}}{${N}}\\right)^2 ${AX(v, A.g)}$.`, `$s^2 = \\frac{1}{n}\\sum m_ix_i^2 - \\bar x^2$.`, `Thay số cho mẫu gộp.`, [`$s^2 ${AX(v, A.g)}$.`], `Lỗi hay gặp: lấy $\\frac{${v1} + ${v2}}{2}$ hoặc trung bình có trọng số của hai phương sai (thiếu phần chênh lệch hai số trung bình).`)],
        `Phương sai của cả hai lớp $${A.tx.replace("\\approx", "\\approx")}$`.replace("$= ", "$s^2 = ").replace("$\\approx ", "$s^2 \\approx ") + `.`) };
  });
  add(8, B10, "Phương sai khi bổ sung các số liệu bằng số trung bình (đúng – sai)", SG10, r => {
    const n = P(r, [20, 30, 40, 50, 60]), t = P(r, [5, 10, 15, 20]), V = cl(R(r, 20, 300) / 10), nv = V * n / (n + t), g = 2; if (tie(nv, g)) return null; const tr = R(r, 0, 2);
    const cv = tr === 0 ? V : tr === 1 ? rnd(nv, g) : rnd(V * (n + t) / n, g), ok = cv === rnd(nv, g) || (ex(nv, g) && cv === nv); const m = R(r, 20, 80);
    return { t: "tf", q: `Một mẫu số liệu ghép nhóm có cỡ mẫu $${n}$, số trung bình $${m}$ và phương sai $${DX(V)}$. Bổ sung thêm $${t}$ số liệu đều bằng $${m}$. Khẳng định: "Phương sai của mẫu mới (làm tròn đến hàng phần trăm) bằng $${DX(cv)}$."`, a: ok,
      gy: `Số trung bình không đổi; tổng bình phương độ lệch không đổi nhưng chia cho cỡ mẫu lớn hơn.`, c: { k: "tfAddMean", n, t, V, m, cv },
      lg: LG(`Các số liệu bổ sung có độ lệch bằng 0 so với số trung bình.`, [
        S(`$\\bar x' = ${m}$ (không đổi).`, `$\\bar x = \\dfrac{\\sum m_ix_i}{n}$.`, `Thêm ${t} số bằng ${m}.`, [`$\\bar x' = \\dfrac{${n}\\cdot ${m} + ${t}\\cdot ${m}}{${n + t}} = ${m}$.`]),
        S(`$s'^2 = \\dfrac{${n}\\cdot ${DX(V)}}{${n + t}} ${AX(nv, g)}$.`, `$s^2 = \\dfrac{\\sum m_i(x_i - \\bar x)^2}{n}$.`, `Tổng bình phương độ lệch cũ bằng $n s^2 = ${n}\\cdot ${DX(V)} = ${DX(cl(n * V))}$; các số thêm vào đóng góp $0$.`,
          [`Tổng bình phương độ lệch mới: $${DX(cl(n * V))} + 0 = ${DX(cl(n * V))}$.`, `Chia cho $n' = ${n + t}$: $${DX(cl(n * V))} : ${n + t} ${AX(nv, g)}$.`], `Mẹo nhớ: thêm số liệu bằng $\\bar x$ thì phương sai luôn giảm.`)],
        `So với $${DX(cv)}$: khẳng định ${ok ? "ĐÚNG" : "SAI"}.`) };
  });
  add(8, B10, "Số trung bình và độ lệch chuẩn qua y = ax + b (kéo thả)", SG10, r => {
    const m = cl(R(r, 40, 90) / 10), s = cl(R(r, 8, 25) / 10), a = P(r, [2, 3, 5, 10, -2]), b = R(r, -5, 20), my = cl(a * m + b), sy = cl(Math.abs(a) * s); if (b === 0) return null;
    const sl = [DT(my), DT(sy)], ex2 = uniq("", [DT(cl(a * s + b)), DT(cl(a * a * s)), DT(cl(a * m)), DT(cl(Math.abs(a) * s + b))]).filter(x => !sl.includes(x)).slice(0, 3); if (ex2.length < 3 || sl[0] === sl[1]) return null;
    return { t: "fill", q: `Điểm thi (thang 10, đã ghép nhóm) của một lớp có số trung bình $${DX(m)}$ và độ lệch chuẩn $${DX(s)}$. Quy đổi điểm theo công thức $y = ${a}x ${b < 0 ? "-" : "+"} ${Math.abs(b)}$. Mẫu điểm mới có số trung bình [[1]] và độ lệch chuẩn [[2]].`, slots: sl, extra: ex2,
      gy: `$\\bar y = a\\bar x + b$; $s_y = |a|\\,s_x$.`, c: { k: "fillLin", m, s, a, b },
      lg: LG(`Phép biến đổi tuyến tính tác động khác nhau lên số trung bình và độ lệch chuẩn.`, [
        S(`$\\bar y = ${a}\\cdot ${DX(m)} ${b < 0 ? "-" : "+"} ${Math.abs(b)} = ${DX(my)}$.`, `$\\bar y = \\dfrac{1}{n}\\sum m_i(ax_i + b) = a\\bar x + b$.`, `Thay $a = ${a}$, $b = ${b}$.`, [`$${a}\\cdot ${DX(m)} = ${DX(cl(a * m))}$.`, `$${DX(cl(a * m))} ${b < 0 ? "-" : "+"} ${Math.abs(b)} = ${DX(my)}$.`]),
        S(`$s_y = |${a}|\\cdot ${DX(s)} = ${DX(sy)}$.`, `$y_i - \\bar y = a(x_i - \\bar x)$ nên $s_y = |a|\\,s_x$.`, `Hằng số $b$ không ảnh hưởng độ lệch chuẩn.`, [`$s_y = ${Math.abs(a)}\\cdot ${DX(s)} = ${DX(sy)}$.`], `Lỗi hay gặp: cộng $b$ vào độ lệch chuẩn${a < 0 ? " hoặc để độ lệch chuẩn âm" : ""}.`)],
        `Số trung bình mới $${DX(my)}$, độ lệch chuẩn mới $${DX(sy)}$.`) };
  });
  add(8, B10, "Độ lệch chuẩn từ bảng tần số tương đối", SG10, r => {
    const cx = P(r, CTX), k = R(r, 4, 5); let p; do { p = Array.from({ length: k }, () => R(r, 1, 8) * 5); } while (sum(p) !== 100);
    const d = mk(r, { cx, k, f: p }), A = NA(d.sd); if (!A) return null;
    return { t: "num", q: `Bảng sau cho tần số tương đối (%) của mẫu số liệu ghép nhóm về ${nm(cx)}. Tính độ lệch chuẩn của mẫu (làm tròn kết quả đến ${A.w}).`, a: A.a, fig: TB(d, { lab: "Tần số tương đối (%)" }),
      gy: `Coi như cỡ mẫu 100, tần số chính là các số phần trăm.`, c: CD(d, { k: "SDP" }),
      lg: LG(`Các công thức chỉ dùng tỉ lệ $\\frac{m_i}{n}$ nên có thể thay bằng tần số tương đối, coi $n = 100$.`, [stMean(d, 4), stVar(d, 4), stSd(d, A.g)], `$s ${A.tx}$ (${cx.dv}).`) };
  });
  add(8, B10, "Chọn cổ phiếu ít rủi ro (lợi nhuận có giá trị âm)", SG10 + " (Ví dụ đầu tư)", r => {
    const [d, e] = D2(r, { cx: PCX, k: 5 }); if (Math.abs(d.sd - e.sd) < 0.05) return null; const g = 2; if (tie(d.sd, g) || tie(e.sd, g)) return null; const Aw = d.sd < e.sd;
    const st = (nmz, x) => `Cổ phiếu ${nmz}, độ lệch chuẩn $\\approx ${DX(rnd(x, g))}$`;
    const ops = [st(Aw ? "A" : "B", Aw ? d.sd : e.sd), st(Aw ? "B" : "A", Aw ? e.sd : d.sd), st(Aw ? "A" : "B", Aw ? d.v : e.v), st(Aw ? "B" : "A", Aw ? e.v : d.v)]; if (new Set(ops).size < 4) return null;
    return { t: "mc", q: `Lợi nhuận hằng tháng (%) của hai cổ phiếu A và B trong cùng thời gian được ghép nhóm như bảng. Độ lệch chuẩn càng nhỏ thì rủi ro càng thấp. Nên chọn cổ phiếu nào (kèm độ lệch chuẩn, làm tròn đến hàng phần trăm)?`, a: ops[0], d: ops.slice(1),
      fig: TB(d, { ser: [{ lab: "Số tháng (A)", v: d.f }, { lab: "Số tháng (B)", v: e.f }] }), gy: `Tính $s$ của từng cổ phiếu; giá trị đại diện có thể âm.`, c: { k: "stock", u: d.u, f: d.f, f2: e.f },
      lg: LG(`So sánh rủi ro bằng độ lệch chuẩn của lợi nhuận.`, [
        S(`$s_A \\approx ${DX(rnd(d.sd, 3))}$.`, `$s^2 = \\frac{1}{n}\\sum m_ix_i^2 - \\bar x^2$.`, `Giá trị đại diện ${xsTxt(d)}; $n_A = ${d.n}$.`, [`$\\sum m_ix_i = ${DX(d.S1)}$, $\\sum m_ix_i^2 = ${DX(d.S2)}$.`, `$s_A^2 \\approx ${DX(rnd(d.v, 4))}$, $s_A \\approx ${DX(rnd(d.sd, 3))}$.`]),
        S(`$s_B \\approx ${DX(rnd(e.sd, 3))}$.`, `Như trên.`, `$n_B = ${e.n}$.`, [`$\\sum m_ix_i = ${DX(e.S1)}$, $\\sum m_ix_i^2 = ${DX(e.S2)}$.`, `$s_B^2 \\approx ${DX(rnd(e.v, 4))}$, $s_B \\approx ${DX(rnd(e.sd, 3))}$.`])],
        `Chọn: ${ops[0]}.`) };
  });
  add(8, B10, "Phương sai từ bảng tần số tích luỹ", D10(9) + " (Câu 12)", r => {
    const d = mk(r, { k: [4, 5], hi: 12 }), A = NA(d.v); if (!A) return null;
    return { t: "num", q: `Bảng sau cho tần số tích luỹ của mẫu số liệu ghép nhóm về ${d.cx.ds(d.n)}. Tính phương sai của mẫu (làm tròn kết quả đến ${A.w}).`, a: A.a, fig: TB(d, { lab: "Tần số tích luỹ", fv: d.cf }),
      gy: `Tần số = hiệu hai tần số tích luỹ liên tiếp.`, c: { k: "VARcf", u: d.u, f: d.f, cf: d.cf },
      lg: LG(`Khôi phục tần số rồi tính phương sai.`, [S(`Tần số: ${d.f.join("; ")}; $n = ${d.n}$.`, `$m_i = cf_i - cf_{i-1}$.`, `Trừ hai tần số tích luỹ liên tiếp.`, d.f.map((x, i) => i ? `$${d.cf[i]} - ${d.cf[i - 1]} = ${x}$.` : `Nhóm đầu: $${x}$.`)),
        stMean(d, 4), stVar(d, A.g)], `Phương sai $s^2 ${A.tx}$.`) };
  });
  add(8, B10, "Sắp xếp phương sai của các mẫu hai nhóm", SG10, r => {
    const nmz = SH(r, LOPS).slice(0, 4), L = nmz.map(x => { const h = P(r, [2, 4, 6]), p = R(r, 2, 12), q = R(r, 2, 12); return { nm: x, h, p, q, v: p * q * h * h / ((p + q) * (p + q)) }; });
    const srt = L.slice().sort((a, b) => a.v - b.v); for (let i = 1; i < 4; i++) if (srt[i].v - srt[i - 1].v < 0.01) return null;
    return { t: "order", q: `Kết quả một bài kiểm tra được ghép thành hai nhóm $[0; h)$ và $[h; 2h)$. ${L.map(x => `Lớp ${x.nm}: $h = ${x.h}$, tần số hai nhóm là ${x.p} và ${x.q}`).join("; ")}. Sắp xếp các lớp theo phương sai tăng dần.`,
      items: srt.map(x => "Lớp " + x.nm), gy: `Mẫu hai nhóm: $s^2 = \\frac{pq}{(p+q)^2}h^2$ ($h$ là khoảng cách hai giá trị đại diện).`, c: { k: "ord2grp", L },
      lg: LG(`Dùng công thức phương sai của mẫu hai nhóm.`, [
        S(L.map(x => `$s^2_{${x.nm}} \\approx ${DX(rnd(x.v, 3))}$`).join("; ") + ".", `Hai giá trị đại diện $\\frac h2$, $\\frac{3h}{2}$ cách nhau $h$, tần số $p, q$: $s^2 = \\dfrac{pq}{(p+q)^2}h^2$.`, `Thay số từng lớp.`,
          L.map(x => `Lớp ${x.nm}: $\\dfrac{${x.p}\\cdot ${x.q}}{${x.p + x.q}^2}\\cdot ${x.h}^2 = \\dfrac{${x.p * x.q * x.h * x.h}}{${(x.p + x.q) * (x.p + x.q)}} \\approx ${DX(rnd(x.v, 3))}$.`)),
        S(`Tăng dần: ${srt.map(x => x.nm).join(", ")}.`, `So sánh số thực.`, `Xếp các phương sai.`, [srt.map(x => DX(rnd(x.v, 3))).map(M).join(" < ") + "."])],
        `Thứ tự: ${srt.map(x => "Lớp " + x.nm).join(" → ")}.`) };
  });
  add(8, B10, "Phương sai khi bổ sung số liệu", SG10, r => {
    const n = R(r, 20, 50), m = R(r, 20, 60), V = R(r, 9, 80), k = R(r, 2, 8), v = m + P(r, [-1, 1]) * R(r, 3, 15), N = n + k, m2 = (n * m + k * v) / N, E2 = (n * (V + m * m) + k * v * v) / N, V2 = E2 - m2 * m2, A = NA(V2); if (!A) return null;
    return { t: "num", q: `Một mẫu số liệu ghép nhóm có cỡ mẫu $${n}$, số trung bình $${m}$ và phương sai $${V}$. Bổ sung thêm $${k}$ số liệu đều bằng $${v}$. Tính phương sai của mẫu mới (làm tròn kết quả đến ${A.w}).`, a: A.a,
      gy: `Tính tổng $\\sum x$ và $\\sum x^2$ của mẫu cũ (từ $\\bar x$, $s^2$), cộng phần bổ sung, rồi tính lại.`, c: { k: "addObs", n, m, V, kk: k, v },
      lg: LG(`Đi qua hai tổng: $\\sum m_ix_i = n\\bar x$ và $\\sum m_ix_i^2 = n(s^2 + \\bar x^2)$.`, [
        S(`Mẫu cũ: $\\sum x = ${n * m}$, $\\sum x^2 = ${n * (V + m * m)}$.`, `$\\sum m_ix_i = n\\bar x$; $\\sum m_ix_i^2 = n(s^2 + \\bar x^2)$.`, `Thay $n = ${n}$, $\\bar x = ${m}$, $s^2 = ${V}$.`, [`$${n}\\cdot ${m} = ${n * m}$.`, `$${n}(${V} + ${m * m}) = ${n * (V + m * m)}$.`]),
        S(`Mẫu mới: $n' = ${N}$, $\\sum x = ${n * m + k * v}$, $\\sum x^2 = ${n * (V + m * m) + k * v * v}$.`, `Cộng phần bổ sung.`, `${k} số bằng ${v}: thêm $${k}\\cdot ${v} = ${k * v}$ vào $\\sum x$ và $${k}\\cdot ${v}^2 = ${k * v * v}$ vào $\\sum x^2$.`, [`$\\sum x = ${n * m} + ${k * v} = ${n * m + k * v}$.`, `$\\sum x^2 = ${n * (V + m * m)} + ${k * v * v} = ${n * (V + m * m) + k * v * v}$.`]),
        S(`$s'^2 = \\dfrac{${n * (V + m * m) + k * v * v}}{${N}} - \\left(\\dfrac{${n * m + k * v}}{${N}}\\right)^2 ${AX(V2, A.g)}$.`, `$s^2 = \\frac{1}{n}\\sum x^2 - \\bar x^2$.`, `Thay số.`, [`$s'^2 ${AX(V2, A.g)}$.`])],
        `Phương sai mới $\\approx ${DX(rnd(V2, A.g))}$.`) };
  });
  add(8, B9, "Tứ phân vị thứ nhất từ bảng tần số tương đối", SG9, r => {
    const cx = P(r, CTX), k = R(r, 5, 6); let p; do { p = Array.from({ length: k }, () => R(r, 1, 8) * 5); } while (sum(p) !== 100);
    const d = mk(r, { cx, k, f: p }), q = QQ(d, 1), g = dd(q.v); if (!q.ok || tie(q.v, g)) return null; const o = MCN(q.v, [q.lo + (25 - q.C - q.m) / q.m * d.h + d.h, q.hi + (25 - q.C) / q.m * d.h, q.lo + (50 - q.C) / q.m * d.h], g);
    return { t: "mc", q: `Bảng sau cho tần số tương đối (%) của mẫu số liệu ghép nhóm về ${nm(cx)}. Tứ phân vị thứ nhất của mẫu (làm tròn đến ${LT(g)}) là`, ...o, fig: TB(d, { lab: "Tần số tương đối (%)" }),
      gy: `Coi cỡ mẫu là 100: $\\frac n4 = 25$.`, c: CD(d, { k: "Q1P" }),
      lg: LG(`Tần số tương đối dùng được như tần số với $n = 100$.`, [stQ(d, 1, g)], `$Q_1 ${AX(q.v, g)}$. Chọn $${DX(rnd(q.v, g))}$.`) };
  });
  add(8, B9, "Khoảng tứ phân vị khi gộp hai nhóm cuối (đúng – sai)", SG9, r => {
    const d = mk(r, { k: [5, 6] }), u = d.u.slice(0, d.k - 1).concat([d.u[d.k]]), f = d.f.slice(0, d.k - 2).concat([d.f[d.k - 2] + d.f[d.k - 1]]), e = ST(u, f); e.cx = d.cx; if (!Qok(d) || !Qok(e)) return null;
    const D1 = QQ(d, 3).v - QQ(d, 1).v, D2_ = QQ(e, 3).v - QQ(e, 1).v, same_ = Math.abs(D1 - D2_) < 1e-9, cl2 = P(r, [0, 1]), ok = (cl2 === 1) === same_;
    return { t: "tf", q: `Cho mẫu số liệu ghép nhóm về ${d.cx.ds(d.n)} như bảng sau. Gộp hai nhóm cuối thành một nhóm $${IV(d.u[d.k - 2], d.u[d.k])}$. Khẳng định: "Khoảng tứ phân vị của mẫu sau khi gộp ${cl2 ? "bằng" : "khác"} khoảng tứ phân vị ban đầu."`, a: ok, fig: TB(d),
      gy: `Gộp nhóm làm thay đổi cách nội suy nếu $Q_1$ hoặc $Q_3$ rơi vào phần bị gộp.`, c: CD(d, { k: "tfMerge2", cl: cl2 }),
      lg: LG(`Tính $\\Delta_Q$ ở cả hai cách ghép nhóm.`, [stQ(d, 1, 4), stQ(d, 3, 4), stDQ(d, 4),
        S(`Sau khi gộp: $Q_1' \\approx ${DX(rnd(QQ(e, 1).v, 4))}$, $Q_3' \\approx ${DX(rnd(QQ(e, 3).v, 4))}$, $\\Delta_Q' \\approx ${DX(rnd(D2_, 4))}$.`, `Công thức tứ phân vị với bảng mới.`, `Bảng mới có nhóm cuối $${IV(d.u[d.k - 2], d.u[d.k])}$ tần số $${f[f.length - 1]}$.`,
          [`Nhóm chứa $Q_3'$: $${IV(QQ(e, 3).lo, QQ(e, 3).hi)}$; $Q_3' = ${DX(QQ(e, 3).lo)} + \\dfrac{${DX(QQ(e, 3).pos)} - ${QQ(e, 3).C}}{${QQ(e, 3).m}}\\cdot ${DX(cl(QQ(e, 3).hi - QQ(e, 3).lo))} \\approx ${DX(rnd(QQ(e, 3).v, 4))}$.`, `$\\Delta_Q' ${same_ ? "=" : "\\ne"} \\Delta_Q$.`])],
        `Khẳng định ${ok ? "ĐÚNG" : "SAI"}.`) };
  });
  const mkU = (r, o = {}) => { const cx = P(r, o.pool || CTX.slice(0, 3)), h = P(r, cx.h), k = o.k || 5, ws = Array.from({ length: k }, () => h * P(r, [1, 1, 2])); if (ws.every(w => w === ws[0])) ws[R(r, 0, k - 1)] = ws[0] === h ? 2 * h : h;
    const u = [P(r, cx.a0)]; ws.forEach(w => u.push(cl(u[u.length - 1] + w))); const d = ST(u, gF(r, k, 2, 14)); d.cx = cx; d.h = h; return d; };
  add(8, B9, "Tứ phân vị khi các nhóm có độ dài khác nhau", SG9, r => {
    const d = mkU(r), q = QQ(d, 1), A = NA(q.v); if (!q.ok || !A) return null;
    return { t: "num", q: `Cho mẫu số liệu ghép nhóm về ${d.cx.ds(d.n)} như bảng sau (các nhóm có độ dài không bằng nhau). Tính tứ phân vị thứ nhất của mẫu (làm tròn kết quả đến ${A.w}).`, a: A.a, fig: TB(d),
      gy: `Trong công thức, $a_{p+1} - a_p$ là độ dài của CHÍNH nhóm chứa $Q_1$.`, c: CD(d, { k: "Q1U" }),
      lg: LG(`Công thức vẫn dùng được; chỉ cần lấy đúng độ dài nhóm chứa $Q_1$.`, [stN(d), stQ(d, 1, A.g)], `$Q_1 ${A.tx}$ (${d.cx.dv}).`) };
  });
  add(8, B10, "Độ lệch chuẩn khi các nhóm có độ dài khác nhau", SG10, r => {
    const d = mkU(r, { k: 4 }), g = 2; if (tie(d.sd, g)) return null; const uc = cl(d.u[1] - d.u[0]), fk = d.f.map((_, i) => cl(d.u[0] + uc * (i + 0.5)));
    const wrong = ST(d.f.map((_, i) => cl(d.u[0] + uc * i)).concat([cl(d.u[0] + uc * d.k)]), d.f), o = MCN(d.sd, [wrong.sd, d.v, d.sd * 1.15], g);
    return { t: "mc", q: `Cho mẫu số liệu ghép nhóm về ${d.cx.ds(d.n)} như bảng sau (các nhóm có độ dài không bằng nhau). Độ lệch chuẩn của mẫu (làm tròn đến hàng phần trăm) là`, ...o, fig: TB(d),
      gy: `Giá trị đại diện vẫn là trung điểm của từng nhóm (tính riêng từng nhóm).`, c: CD(d, { k: "SDU" }),
      lg: LG(`Tính đúng trung điểm từng nhóm rồi làm như bình thường.`, [stMean(d, 4), stVar(d, 4), stSd(d, g)], `$s ${AX(d.sd, g)}$. Chọn $${DX(rnd(d.sd, g))}$.`) };
  });
  add(8, B10, "Tìm tần số tương đối còn thiếu rồi tính số trung bình", SG10, r => {
    const cx = P(r, CTX), k = R(r, 4, 5); let p; do { p = Array.from({ length: k }, () => R(r, 1, 8) * 5); } while (sum(p) !== 100); const j = R(r, 0, k - 1);
    const d = mk(r, { cx, k, f: p }), A = NA(d.mean); if (!A) return null; const fv = p.map((v, i) => i === j ? "p" : v);
    return { t: "num", q: `Bảng sau cho tần số tương đối (%) của mẫu số liệu ghép nhóm về ${nm(cx)}, trong đó $p$ chưa biết. Tính số trung bình của mẫu (làm tròn kết quả đến ${A.w}).`, a: A.a, fig: TB(d, { lab: "Tần số tương đối (%)", fv }),
      gy: `Tổng các tần số tương đối bằng $100\\%$.`, c: CD(d, { k: "meanPmiss", j }),
      lg: LG(`Tìm $p$ từ tổng $100\\%$, rồi tính $\\bar x$ với $n = 100$.`, [S(`$p = 100 - ${100 - p[j]} = ${p[j]}$.`, `$p_1 + p_2 + \\dots + p_k = 100$.`, `Cộng các tỉ lệ đã biết rồi lấy 100 trừ đi.`, [`Tổng đã biết: $${p.filter((_, i) => i !== j).join(" + ")} = ${100 - p[j]}$.`, `$p = ${p[j]}$.`]), stMean(d, A.g)],
      `$\\bar x ${A.tx}$ (${cx.dv}).`) };
  });
  add(8, B10, "Độ lệch chuẩn của hai mẫu (kéo thả)", D10(9) + " (Phần III, Câu 6)", r => {
    const [X, Y] = two(r), [d, e] = D2(r, { k: [4, 5], pool: HS }); if (tie(d.sd, 2) || tie(e.sd, 2)) return null; const sl = [DT(rnd(d.sd, 2)), DT(rnd(e.sd, 2))]; if (sl[0] === sl[1]) return null;
    const ex2 = uniq("", [DT(rnd(d.v, 2)), DT(rnd(e.v, 2)), DT(rnd((d.sd + e.sd) / 2, 2)), DT(rnd(d.sd + 0.3, 2))]).filter(x => !sl.includes(x)).slice(0, 3); if (ex2.length < 3) return null;
    return { t: "fill", q: `Bảng sau cho ${nm(d.cx)} (ghép nhóm) của học sinh lớp ${X} và lớp ${Y}. Làm tròn đến hàng phần trăm: độ lệch chuẩn của lớp ${X} là [[1]], của lớp ${Y} là [[2]].`, slots: sl, extra: ex2,
      fig: TB(d, { ser: [{ lab: "Lớp " + X, v: d.f }, { lab: "Lớp " + Y, v: e.f }] }), gy: `Hai lớp chung giá trị đại diện; tính phương sai từng lớp rồi khai căn.`, c: { k: "fillSD2", u: d.u, f: d.f, f2: e.f },
      lg: LG(`Tính riêng từng lớp.`, [
        S(`Lớp ${X}: $s \\approx ${DX(rnd(d.sd, 2))}$.`, `$s = \\sqrt{\\frac{1}{n}\\sum m_ix_i^2 - \\bar x^2}$.`, `$n = ${d.n}$; giá trị đại diện ${xsTxt(d)}.`, [`$\\sum m_ix_i = ${DX(d.S1)}$, $\\sum m_ix_i^2 = ${DX(d.S2)}$.`, `$s^2 \\approx ${DX(rnd(d.v, 4))}$, $s \\approx ${DX(rnd(d.sd, 2))}$.`]),
        S(`Lớp ${Y}: $s \\approx ${DX(rnd(e.sd, 2))}$.`, `Như trên.`, `$n = ${e.n}$.`, [`$\\sum m_ix_i = ${DX(e.S1)}$, $\\sum m_ix_i^2 = ${DX(e.S2)}$.`, `$s^2 \\approx ${DX(rnd(e.v, 4))}$, $s \\approx ${DX(rnd(e.sd, 2))}$.`])],
        `Hai ô lần lượt là $${DX(rnd(d.sd, 2))}$ và $${DX(rnd(e.sd, 2))}$.`) };
  });
  add(8, B9, "Khoảng tứ phân vị của mẫu gộp hai lớp", DC + " (Phần II)", r => {
    const [X, Y] = two(r), [d, e] = D2(r, { k: [5, 6], pool: HS }), g = ST(d.u, d.f.map((x, i) => x + e.f[i])); g.cx = d.cx; if (!Qok(g)) return null; const D = QQ(g, 3).v - QQ(g, 1).v, A = NA(D); if (!A) return null;
    return { t: "num", q: `Bảng sau cho ${nm(d.cx)} (ghép nhóm) của học sinh lớp ${X} và lớp ${Y}. Tính khoảng tứ phân vị của mẫu gồm tất cả học sinh hai lớp (làm tròn kết quả đến ${A.w}).`, a: A.a,
      fig: TB(d, { ser: [{ lab: "Lớp " + X, v: d.f }, { lab: "Lớp " + Y, v: e.f }] }), gy: `Cộng tần số hai lớp theo từng nhóm, rồi tính $Q_1$, $Q_3$ của bảng gộp.`, c: { k: "mergeDQ", u: d.u, f: d.f, f2: e.f },
      lg: LG(`Lập bảng gộp rồi tính khoảng tứ phân vị.`, [stMerge(d, e, g), stQ(g, 1, 4), stQ(g, 3, 4), stDQ(g, A.g)], `$\\Delta_Q ${A.tx}$ (${d.cx.dv}).`) };
  });
  add(8, BT, "Sắp xếp Q1, Q3, x̄ − s, x̄ + s", SG9 + "; " + SG10, r => {
    const d = mk(r, { k: [5, 6] }); if (!Qok(d)) return null; const L = [["$Q_1$", QQ(d, 1).v], ["$Q_3$", QQ(d, 3).v], ["$\\bar x - s$", d.mean - d.sd], ["$\\bar x + s$", d.mean + d.sd]], srt = L.slice().sort((a, b) => a[1] - b[1]);
    for (let i = 1; i < 4; i++) if (srt[i][1] - srt[i - 1][1] < 0.02) return null;
    return { t: "order", q: `Cho mẫu số liệu ghép nhóm về ${d.cx.ds(d.n)} như bảng sau. Sắp xếp các giá trị sau theo thứ tự tăng dần.`, items: srt.map(x => x[0]), fig: TB(d),
      gy: `Tính $Q_1$, $Q_3$, $\\bar x$, $s$ rồi so sánh.`, c: CD(d, { k: "ordQS" }),
      lg: LG(`Tính đủ bốn giá trị.`, [stN(d), stQ(d, 1, 3), stQ(d, 3, 3), stMean(d, 3), stVar(d, 3), stSd(d, 3),
        S(`Tăng dần: ${srt.map(x => `${x[0]} $\\approx ${DX(rnd(x[1], 2))}$`).join(" < ")}.`, `So sánh số thực.`, `Tính $\\bar x \\pm s$ rồi xếp.`, [`$\\bar x - s \\approx ${DX(rnd(d.mean - d.sd, 3))}$; $\\bar x + s \\approx ${DX(rnd(d.mean + d.sd, 3))}$.`, srt.map(x => x[0]).join(" < ") + "."])],
        `Thứ tự: ${srt.map(x => x[0]).join(" → ")}.`) };
  });
  add(8, B10, "Phương sai khi bổ sung một nhóm mới", SG10, r => {
    const d = mk(r, { k: 4, hi: 12 }), t = R(r, 1, 6), u = d.u.concat([cl(d.u[d.k] + d.h)]), f = d.f.concat([t]), e = ST(u, f), g = Math.max(1, dd(e.v)); e.cx = d.cx; if (tie(e.v, g)) return null;
    const o = MCN(e.v, [d.v, e.v * e.n / (e.n - 1), d.v + t * d.h], g);
    return { t: "mc", q: `Cho mẫu số liệu ghép nhóm về ${d.cx.ds(d.n)} như bảng sau. Bổ sung thêm ${t} số liệu thuộc nhóm mới $${IV(d.u[d.k], u[d.k + 1])}$. Phương sai của mẫu mới (làm tròn đến ${LT(g)}) là`, ...o, fig: TB(d),
      gy: `Thêm một cột vào bảng rồi tính lại $\\bar x$ và $s^2$ với cỡ mẫu mới.`, c: CD(d, { k: "addGroup", t }),
      lg: LG(`Mẫu mới có ${d.k + 1} nhóm, cỡ mẫu $${e.n}$.`, [S(`Nhóm mới $${IV(d.u[d.k], u[d.k + 1])}$ có tần số $${t}$, giá trị đại diện $${DX(e.c[d.k])}$; $n = ${e.n}$.`, `Giá trị đại diện là trung điểm nhóm.`, `Bổ sung vào bảng.`, [`Tần số mới: ${f.join("; ")}.`, `$n = ${d.n} + ${t} = ${e.n}$.`]), stMean(e, 4), stVar(e, g)],
      `$s^2 ${AX(e.v, g)}$. Chọn $${DX(rnd(e.v, g))}$.`) };
  });
  add(8, BT, "Số trung bình có thuộc nhóm chứa trung vị không (đúng – sai)", SG10 + "; " + SG9, r => {
    const d = mk(r, { k: [5, 6] }), q = QQ(d, 2); if (!q.ok) return null; const gi = d.c.findIndex((_, i) => d.mean >= d.u[i] && d.mean < d.u[i + 1]); if (Math.abs(d.mean - d.u[gi]) < 1e-9 || Math.abs(d.mean - d.u[gi + 1]) < 1e-9) return null;
    const ok = gi === q.i;
    return { t: "tf", q: `Cho mẫu số liệu ghép nhóm về ${d.cx.ds(d.n)} như bảng sau. Khẳng định: "Số trung bình của mẫu thuộc nhóm chứa trung vị $Q_2$."`, a: ok, fig: TB(d),
      gy: `Tìm nhóm chứa $Q_2$ (tần số tích luỹ $\\ge \\frac n2$) và tính $\\bar x$.`, c: CD(d, { k: "tfMeanMed" }),
      lg: LG(`Số trung bình và trung vị nói chung khác nhau; cần tính cụ thể.`, [stG(d, 2), stMean(d, 3)], `$\\bar x$ thuộc nhóm $${IV(d.u[gi], d.u[gi + 1])}$, nhóm chứa $Q_2$ là $${IV(q.lo, q.hi)}$ nên khẳng định ${ok ? "ĐÚNG" : "SAI"}.`) };
  });
  /* ======================= CẢNH GIỚI 9 – VẬN DỤNG ======================= */
  add(9, B9, "Tìm tần số nhóm đầu khi biết tứ phân vị thứ nhất", SG9, r => {
    const d = mk(r, { k: [5, 6] }), q = QQ(d, 1); if (q.i !== 0 || !q.ok || !ex(q.v, 2)) return null; const x = d.f[0], n0 = d.n - x, fv = d.f.map((v, i) => i ? v : "x");
    let cnt = 0; for (let t = 1; t < 400; t++) { const n = n0 + t; if (n / 4 < t && Math.abs(d.u[0] + n / 4 / t * d.h - q.v) < 1e-9) cnt++; } if (cnt !== 1) return null;
    return { t: "num", q: `Cho mẫu số liệu ghép nhóm về ${nm(d.cx)} như bảng sau, trong đó $x$ là số nguyên dương. Biết tứ phân vị thứ nhất $Q_1 = ${DX(q.v)}$ thuộc nhóm đầu tiên. Tìm $x$.`, a: String(x), fig: TB(d, { fv }),
      gy: `$Q_1$ ở nhóm đầu nên $C = 0$, $m_p = x$ và $n = ${n0} + x$.`, c: CD(d, { k: "solveQ1", Q1: q.v }),
      lg: LG(`Lập phương trình ẩn $x$ từ công thức $Q_1$.`, [
        S(`$${DX(q.v)} = ${DX(d.u[0])} + \\dfrac{\\frac{${n0} + x}{4}}{x}\\cdot ${DX(d.h)}$.`, `$Q_1 = a_p + \\dfrac{\\frac n4 - C}{m_p}(a_{p+1} - a_p)$.`, `Nhóm chứa $Q_1$ là nhóm đầu: $a_p = ${DX(d.u[0])}$, $C = 0$, $m_p = x$, độ dài $${DX(d.h)}$, $n = ${n0} + x$.`, [`Thay vào công thức như trên.`]),
        S(`$\\dfrac{${n0} + x}{4x} = ${DX(cl((q.v - d.u[0]) / d.h))}$ nên $x = ${x}$.`, `Giải phương trình chứa ẩn ở mẫu ($x > 0$).`, `Chuyển $${DX(d.u[0])}$ sang trái, chia cho $${DX(d.h)}$.`,
          [`$\\dfrac{${n0} + x}{4x} = \\dfrac{${DX(q.v)} - ${DX(d.u[0])}}{${DX(d.h)}} = ${DX(cl((q.v - d.u[0]) / d.h))}$.`, `$${n0} + x = ${DX(cl(4 * (q.v - d.u[0]) / d.h))}x$ nên $${DX(cl(4 * (q.v - d.u[0]) / d.h - 1))}x = ${n0}$, $x = ${x}$.`], `Kiểm tra lại: $n = ${d.n}$, $\\frac n4 = ${DX(d.n / 4)} < ${x}$ nên $Q_1$ đúng là ở nhóm đầu.`)],
        `$x = ${x}$.`) };
  });
  add(9, B9, "Số nguyên nhỏ nhất để Q3 thuộc nhóm cuối", SG9, r => {
    const d = mk(r, { k: [4, 6] }), n0 = d.n - d.f[d.k - 1], xm = Math.floor(n0 / 3) + 1, fv = d.f.map((v, i) => i === d.k - 1 ? "x" : v);
    const o = { a: M(String(xm)), d: uniq(xm, [xm - 1, xm + 1, Math.ceil(n0 / 4) + 1, xm + 2, 3 * n0].map(String)).filter(z => +z > 0).slice(0, 3).map(M) }; if (o.d.length < 3) return null;
    return { t: "mc", q: `Cho mẫu số liệu ghép nhóm về ${nm(d.cx)} như bảng sau, $x$ nguyên dương. Giá trị nhỏ nhất của $x$ để nhóm chứa tứ phân vị thứ ba là nhóm cuối cùng $${IV(d.u[d.k - 1], d.u[d.k])}$ là`, ...o, fig: TB(d, { fv }),
      gy: `Nhóm cuối chứa $Q_3$ khi tần số tích luỹ của nhóm liền trước nhỏ hơn $\\frac{3n}{4}$.`, c: CD(d, { k: "minXQ3" }),
      lg: LG(`Viết điều kiện bằng tần số tích luỹ.`, [
        S(`Tần số tích luỹ đến nhóm kề cuối là $${n0}$; $n = ${n0} + x$.`, `Nhóm chứa $Q_3$: nhóm đầu tiên có tần số tích luỹ $\\ge \\frac{3n}{4}$.`, `Để nhóm cuối là nhóm đầu tiên đạt $\\frac{3n}{4}$, nhóm kề cuối phải chưa đạt.`, [`Cộng các tần số đã biết: $${d.f.slice(0, d.k - 1).join(" + ")} = ${n0}$.`]),
        S(`$${n0} < \\dfrac{3(${n0} + x)}{4}$ nên $x > ${DX(cl(n0 / 3))}$, $x_{\\min} = ${xm}$.`, `Giải bất phương trình bậc nhất.`, `Nhân hai vế với 4.`, [`$${4 * n0} < ${3 * n0} + 3x$.`, `$3x > ${n0}$, tức $x > \\dfrac{${n0}}{3}${n0 % 3 ? ` \\approx ${DX(rnd(n0 / 3, 2))}` : ` = ${n0 / 3}`}$.`, `Số nguyên nhỏ nhất: $x = ${xm}$.`], `Lỗi hay gặp: lấy dấu $\\ge$ – khi $${n0} = \\frac{3n}{4}$ thì nhóm chứa $Q_3$ vẫn là nhóm kề cuối.`)],
        `Chọn $x = ${xm}$.`) };
  });
  add(9, B10, "Tìm phương sai của một nhóm khi biết phương sai chung", SG10 + " (Bài tập cuối chương)", r => {
    const N = P(r, [40, 50, 80, 100]), n1 = R(r, Math.round(N * 0.3), Math.round(N * 0.7)), n2 = N - n1, m1 = R(r, 50, 75), m2 = m1 + P(r, [-1, 1]) * R(r, 1, 6), v1 = R(r, 10, 80), v2 = R(r, 10, 80);
    const M_ = (n1 * m1 + n2 * m2) / N, V = cl((n1 * (v1 + m1 * m1) + n2 * (v2 + m2 * m2)) / N - M_ * M_); if (!ex(V, 2) || !ex(M_, 2)) return null; const [X, Y] = two(r);
    return { t: "num", q: `Điểm thi (ghép nhóm) của lớp ${X}: ${n1} học sinh, số trung bình ${m1}, phương sai ${v1}. Lớp ${Y} có ${n2} học sinh, số trung bình ${m2}. Phương sai điểm của cả hai lớp là $${DX(V)}$. Tìm phương sai điểm của lớp ${Y}.`, a: String(v2),
      gy: `Đi qua tổng $\\sum x^2 = n(s^2 + \\bar x^2)$ của cả hai lớp.`, c: { k: "invPool", n1, n2, m1, m2, v1, V },
      lg: LG(`Tổng bình phương của cả khối bằng tổng của từng lớp.`, [
        S(`$\\bar x = \\dfrac{${n1}\\cdot ${m1} + ${n2}\\cdot ${m2}}{${N}} = ${DX(M_)}$.`, `$\\sum x = n\\bar x$.`, `Cộng tổng điểm hai lớp, chia cho $${N}$.`, [`$${n1 * m1} + ${n2 * m2} = ${n1 * m1 + n2 * m2}$; $\\bar x = ${DX(M_)}$.`]),
        S(`$\\sum x^2 = ${N}(${DX(V)} + ${DX(M_)}^2) = ${DX(cl(N * (V + M_ * M_)))}$.`, `$\\sum x^2 = n(s^2 + \\bar x^2)$.`, `Áp dụng cho cả hai lớp.`, [`$${DX(M_)}^2 = ${DX(cl(M_ * M_))}$.`, `$${N}\\cdot ${DX(cl(V + M_ * M_))} = ${DX(cl(N * (V + M_ * M_)))}$.`]),
        S(`Lớp ${Y}: $\\sum x^2 = ${DX(cl(N * (V + M_ * M_)))} - ${n1 * (v1 + m1 * m1)} = ${n2 * (v2 + m2 * m2)}$; $s^2 = \\dfrac{${n2 * (v2 + m2 * m2)}}{${n2}} - ${m2}^2 = ${v2}$.`, `$s^2 = \\frac{1}{n}\\sum x^2 - \\bar x^2$.`, `Lớp ${X} có $\\sum x^2 = ${n1}(${v1} + ${m1 * m1}) = ${n1 * (v1 + m1 * m1)}$.`,
          [`$\\sum x^2$ lớp ${Y}: $${n2 * (v2 + m2 * m2)}$.`, `Chia cho $${n2}$: $${(v2 + m2 * m2)}$; trừ $${m2}^2 = ${m2 * m2}$ được $${v2}$.`])],
        `Phương sai điểm lớp ${Y} bằng $${v2}$.`) };
  });
  add(9, B9, "Nhận biết giá trị bất thường bằng khoảng tứ phân vị (đúng – sai)", SG9 + " (ý nghĩa khoảng tứ phân vị)", r => {
    const d = mk(r, { k: [5, 6] }); if (!Qok(d)) return null; const q1 = QQ(d, 1).v, q3 = QQ(d, 3).v, D = q3 - q1, lo = q1 - 1.5 * D, hi = q3 + 1.5 * D, up = P(r, [0, 1]);
    const base = up ? hi : lo, v = cl(Math.round(base + P(r, [-1, 1]) * R(r, 1, 3) * Math.max(1, Math.round(D / 6)))); if (Math.abs(v - base) < 0.3) return null; const ok = v > hi || v < lo;
    return { t: "tf", q: `Cho mẫu số liệu ghép nhóm về ${d.cx.ds(d.n)} như bảng sau. Một giá trị $x$ được xem là bất thường nếu $x > Q_3 + 1{,}5\\Delta_Q$ hoặc $x < Q_1 - 1{,}5\\Delta_Q$. Khẳng định: "Giá trị $${DX(v)}$ là giá trị bất thường."`, a: ok, fig: TB(d),
      gy: `Tính hai ngưỡng $Q_1 - 1{,}5\\Delta_Q$ và $Q_3 + 1{,}5\\Delta_Q$.`, c: CD(d, { k: "tfOut", v }),
      lg: LG(`Tính hai ngưỡng rồi xét vị trí của $${DX(v)}$.`, [stQ(d, 1, 4), stQ(d, 3, 4), stDQ(d, 4),
        S(`Ngưỡng dưới $\\approx ${DX(rnd(lo, 3))}$, ngưỡng trên $\\approx ${DX(rnd(hi, 3))}$.`, `$Q_1 - 1{,}5\\Delta_Q$ và $Q_3 + 1{,}5\\Delta_Q$.`, `Thay số chưa làm tròn.`, [`$Q_1 - 1{,}5\\Delta_Q \\approx ${DX(rnd(lo, 3))}$.`, `$Q_3 + 1{,}5\\Delta_Q \\approx ${DX(rnd(hi, 3))}$.`, `$${DX(v)}$ ${ok ? "nằm ngoài" : "nằm trong"} đoạn giữa hai ngưỡng.`])],
        `Khẳng định ${ok ? "ĐÚNG" : "SAI"}.`) };
  });
  add(9, B9, "Tìm hai tần số khi biết cỡ mẫu và trung vị", SG9 + " (trung vị = tứ phân vị thứ hai)", r => {
    const d = mk(r, { k: 5 }), q = QQ(d, 2); if (!q.ok || q.i < 1 || q.i > 3 || !ex(q.v, 2)) return null; const i = q.i - 1, j = q.i + 1, x = d.f[i], y = d.f[j], T = x + y; if (x === y) return null;
    let sol = 0; for (let a = 1; a < T; a++) { const f = d.f.slice(); f[i] = a; f[j] = T - a; const e = ST(d.u, f), w = QQ(e, 2); if (w.ok && Math.abs(w.v - q.v) < 1e-9) sol++; } if (sol !== 1) return null;
    const fv = d.f.map((v, t) => t === i ? "x" : t === j ? "y" : v), ex2 = uniq("", [x + 1, y - 1, y + 1, T].map(String)).filter(z => z !== String(x) && z !== String(y)).slice(0, 2);
    return { t: "fill", q: `Cho mẫu số liệu ghép nhóm về ${nm(d.cx)} như bảng sau, có cỡ mẫu $n = ${d.n}$ và trung vị $Q_2 = ${DX(q.v)}$. Khi đó $x =$ [[1]] và $y =$ [[2]].`, slots: [String(x), String(y)], extra: ex2, fig: TB(d, { fv }),
      gy: `$x + y$ tính từ cỡ mẫu; trung vị nằm ở nhóm giữa, khi đó $C$ chứa $x$.`, c: CD(d, { k: "fillXYmed", i, j, Q2: q.v }),
      lg: LG(`Dùng cỡ mẫu và công thức trung vị.`, [
        S(`$x + y = ${d.n} - ${d.n - T} = ${T}$.`, `$n = \\sum m_i$.`, `Trừ tổng tần số đã biết.`, [`$x + y = ${T}$.`]),
        S(`Nhóm chứa $Q_2$ là $${IV(q.lo, q.hi)}$ (vì $${DX(q.lo)} \\le ${DX(q.v)} < ${DX(q.hi)}$); $${DX(q.v)} = ${DX(q.lo)} + \\dfrac{${DX(q.pos)} - C}{${q.m}}\\cdot ${DX(d.h)}$.`, `$Q_2 = a_p + \\dfrac{\\frac n2 - C}{m_p}(a_{p+1} - a_p)$.`, `$\\frac n2 = ${DX(q.pos)}$; $C = ${d.f.slice(0, q.i).map((v, t) => t === i ? "x" : v).join(" + ")}$.`,
          [`$\\dfrac{${DX(q.pos)} - C}{${q.m}} = \\dfrac{${DX(q.v)} - ${DX(q.lo)}}{${DX(d.h)}} = ${DX(cl((q.v - q.lo) / d.h))}$ nên $C = ${q.C}$.`, `Suy ra $x = ${q.C} - ${q.C - x} = ${x}$, $y = ${T} - ${x} = ${y}$.`], `Kiểm tra lại: tần số tích luỹ trước nhóm chứa $Q_2$ là $${q.C} < ${DX(q.pos)} \\le ${q.C + q.m}$.`)],
        `$x = ${x}$, $y = ${y}$.`) };
  });
  add(9, B10, "Sửa phương sai khi ghi nhầm một số liệu", SG10 + " (Bài tập cuối chương)", r => {
    const n = P(r, [20, 25, 40, 50]), m = R(r, 20, 60), V = R(r, 9, 60), v = m + R(r, -8, 8), w = v + P(r, [-1, 1]) * R(r, 5, 20); if (w <= 0 || w === v) return null;
    const S1 = n * m - w + v, S2 = n * (V + m * m) - w * w + v * v, m2 = S1 / n, V2 = S2 / n - m2 * m2, A = NA(V2); if (!A || V2 <= 0) return null;
    return { t: "num", q: `Tính toán trên một mẫu số liệu cỡ $${n}$ được số trung bình $${m}$ và phương sai $${V}$. Sau đó phát hiện một số liệu đúng là $${v}$ nhưng bị ghi nhầm thành $${w}$. Tính phương sai đúng của mẫu (làm tròn kết quả đến ${A.w}).`, a: A.a,
      gy: `Sửa trên hai tổng $\\sum x = n\\bar x$ và $\\sum x^2 = n(s^2 + \\bar x^2)$: bỏ $${w}$, thêm $${v}$.`, c: { k: "fixVal", n, m, V, v, w },
      lg: LG(`Mọi số đặc trưng tính lại được từ $\\sum x$ và $\\sum x^2$.`, [
        S(`Tổng cũ: $\\sum x = ${n * m}$, $\\sum x^2 = ${n * (V + m * m)}$.`, `$\\sum x = n\\bar x$; $\\sum x^2 = n(s^2 + \\bar x^2)$.`, `Thay $n = ${n}$, $\\bar x = ${m}$, $s^2 = ${V}$.`, [`$${n}\\cdot ${m} = ${n * m}$; $${n}(${V} + ${m * m}) = ${n * (V + m * m)}$.`]),
        S(`Tổng đúng: $\\sum x = ${S1}$, $\\sum x^2 = ${S2}$.`, `Bỏ số sai, thêm số đúng.`, `Trừ $${w}$ (và $${w}^2$), cộng $${v}$ (và $${v}^2$).`, [`$${n * m} - ${w} + ${v} = ${S1}$.`, `$${n * (V + m * m)} - ${w * w} + ${v * v} = ${S2}$.`]),
        S(`$s^2 = \\dfrac{${S2}}{${n}} - \\left(\\dfrac{${S1}}{${n}}\\right)^2 ${AX(V2, A.g)}$.`, `$s^2 = \\frac{1}{n}\\sum x^2 - \\bar x^2$.`, `Cỡ mẫu không đổi.`, [`$\\bar x = ${DX(cl(m2))}$; $s^2 ${AX(V2, A.g)}$.`], `Lỗi hay gặp: chỉ sửa số trung bình mà giữ nguyên tổng bình phương.`)],
        `Phương sai đúng $\\approx ${DX(rnd(V2, A.g))}$.`) };
  });
  add(9, B9, "Tứ phân vị thứ ba từ biểu đồ tần số tích luỹ", D10(9) + " (Câu 12)", r => {
    const d = mk(r, { k: [5, 6] }), q = QQ(d, 3), g = dd(q.v); if (!q.ok || tie(q.v, g)) return null; const cfd = Object.assign({}, d, { f: d.cf });
    const o = MCN(q.v, [q.lo + (q.pos - d.cf[q.i]) / q.m * d.h + d.h, q.lo + (q.pos - q.C) / d.cf[q.i] * d.h, q.lo + (q.pos - q.C) / q.m * d.h + d.h / 2], g);
    return { t: "mc", q: `Biểu đồ sau cho tần số tích luỹ của mẫu số liệu ghép nhóm về ${d.cx.ds(d.n)} (chiều cao mỗi cột là tần số tích luỹ của nhóm). Tứ phân vị thứ ba của mẫu (làm tròn đến ${LT(g)}) là`, ...o, fig: HIST(cfd, { ylab: "Tần số tích luỹ" }),
      gy: `Cột cuối cho cỡ mẫu; tần số mỗi nhóm = hiệu hai cột liên tiếp.`, c: { k: "Q3cfh", u: d.u, f: d.f, cf: d.cf },
      lg: LG(`Đọc tần số tích luỹ, suy ra tần số và cỡ mẫu.`, [S(`$n = ${d.n}$; tần số: ${d.f.join("; ")}.`, `$m_i = cf_i - cf_{i-1}$.`, `Đọc chiều cao các cột.`, [`Các cột: ${d.cf.join("; ")}.`, `Tần số: ${d.f.join("; ")}.`]), stQ(d, 3, g)],
      `$Q_3 ${AX(q.v, g)}$. Chọn $${DX(rnd(q.v, g))}$.`) };
  });
  add(9, B10, "Trung bình bình phương độ lệch so với một số t", SG10, r => {
    const d = mk(r, { k: [4, 5], hi: 12 }), t = cl(d.u[R(r, 1, d.k - 1)]), v = d.v + (d.mean - t) * (d.mean - t), A = NA(v); if (!A) return null;
    return { t: "num", q: `Cho mẫu số liệu ghép nhóm về ${nm(d.cx)} như bảng sau, với giá trị đại diện $x_i$. Tính $T = \\dfrac{m_1(x_1 - ${DX(t)})^2 + m_2(x_2 - ${DX(t)})^2 + \\dots + m_k(x_k - ${DX(t)})^2}{n}$ (làm tròn kết quả đến ${A.w}).`, a: A.a, fig: TB(d),
      gy: `$T = s^2 + (\\bar x - t)^2$ với $t = ${DX(t)}$; hoặc tính trực tiếp.`, c: CD(d, { k: "Ft", t }),
      lg: LG(`Khai triển $(x_i - t)^2 = (x_i - \\bar x)^2 + 2(x_i - \\bar x)(\\bar x - t) + (\\bar x - t)^2$, số hạng giữa có tổng bằng 0.`, [stMean(d, 4), stVar(d, 4),
        S(`$T = s^2 + (\\bar x - ${DX(t)})^2 ${AX(v, A.g)}$.`, `$\\frac{1}{n}\\sum m_i(x_i - t)^2 = s^2 + (\\bar x - t)^2$ (vì $\\sum m_i(x_i - \\bar x) = 0$).`, `Thay $s^2$, $\\bar x$ chưa làm tròn.`, [`$(\\bar x - ${DX(t)})^2 \\approx ${DX(rnd((d.mean - t) * (d.mean - t), 4))}$.`, `$T \\approx ${DX(rnd(d.v, 4))} + ${DX(rnd((d.mean - t) * (d.mean - t), 4))} ${AX(v, A.g)}$.`], `Mẹo nhớ: $T$ nhỏ nhất khi $t = \\bar x$, và giá trị nhỏ nhất chính là phương sai.`)],
        `$T ${A.tx}$.`) };
  });
  add(9, B10, "So sánh độ lệch chuẩn từng lớp và của cả hai lớp (sắp xếp)", DC + " (Phần II)", r => {
    const [X, Y] = two(r), [d, e] = D2(r, { k: [4, 5], pool: HS }), g = ST(d.u, d.f.map((x, i) => x + e.f[i])); g.cx = d.cx;
    const L = [["Lớp " + X, d.sd], ["Lớp " + Y, e.sd], ["Cả hai lớp", g.sd]], srt = L.slice().sort((a, b) => a[1] - b[1]); if (srt[1][1] - srt[0][1] < 0.02 || srt[2][1] - srt[1][1] < 0.02) return null;
    return { t: "order", q: `Bảng sau cho ${nm(d.cx)} (ghép nhóm) của học sinh lớp ${X} và lớp ${Y}. Sắp xếp theo độ lệch chuẩn tăng dần: lớp ${X}, lớp ${Y} và mẫu gồm cả hai lớp.`, items: srt.map(x => x[0]),
      fig: TB(d, { ser: [{ lab: "Lớp " + X, v: d.f }, { lab: "Lớp " + Y, v: e.f }] }), gy: `Tính ba độ lệch chuẩn; mẫu gộp có tần số bằng tổng hai lớp.`, c: { k: "ordMergeS", u: d.u, f: d.f, f2: e.f, X, Y },
      lg: LG(`Độ lệch chuẩn của mẫu gộp không nhất thiết nằm giữa hai độ lệch chuẩn thành phần.`, [
        S(`$s_{${X}} \\approx ${DX(rnd(d.sd, 3))}$; $s_{${Y}} \\approx ${DX(rnd(e.sd, 3))}$.`, `$s = \\sqrt{\\frac{1}{n}\\sum m_ix_i^2 - \\bar x^2}$.`, `Giá trị đại diện ${xsTxt(d)}.`, [`Lớp ${X}: $n = ${d.n}$, $\\sum m_ix_i = ${DX(d.S1)}$, $\\sum m_ix_i^2 = ${DX(d.S2)}$, $s \\approx ${DX(rnd(d.sd, 3))}$.`, `Lớp ${Y}: $n = ${e.n}$, $\\sum m_ix_i = ${DX(e.S1)}$, $\\sum m_ix_i^2 = ${DX(e.S2)}$, $s \\approx ${DX(rnd(e.sd, 3))}$.`]),
        S(`Cả hai lớp: $s \\approx ${DX(rnd(g.sd, 3))}$.`, `Mẫu gộp: cộng tần số; hoặc cộng các tổng $\\sum m_ix_i$, $\\sum m_ix_i^2$.`, `$n = ${g.n}$, $\\sum m_ix_i = ${DX(g.S1)}$, $\\sum m_ix_i^2 = ${DX(g.S2)}$.`, [`$s^2 = \\dfrac{${DX(g.S2)}}{${g.n}} - \\left(\\dfrac{${DX(g.S1)}}{${g.n}}\\right)^2 \\approx ${DX(rnd(g.v, 4))}$.`]),
        S(`Tăng dần: ${srt.map(x => x[0]).join(", ")}.`, `So sánh.`, `Xếp ba giá trị.`, [srt.map(x => DX(rnd(x[1], 3))).map(M).join(" < ") + "."])],
        `Thứ tự: ${srt.map(x => x[0]).join(" → ")}.`) };
  });
  add(9, B10, "Số số liệu tối thiểu cần bổ sung để giảm phương sai", SG10, r => {
    const n = P(r, [20, 30, 40, 50]), SV0 = R(r, 40, 200), Tt = R(r, 20, SV0 - 10), t = Math.floor((n * (SV0 - Tt) + Tt - 1) / Tt), m = R(r, 20, 80); if (t < 2) return null;
    const o = { a: M(String(t)), d: uniq(t, [t - 1, t + 1, Math.floor(n * (SV0 - Tt) / SV0) + 1, t + 2].map(String)).filter(z => +z > 0).slice(0, 3).map(M) }; if (o.d.length < 3) return null;
    return { t: "mc", q: `Một mẫu số liệu có cỡ mẫu $${n}$, số trung bình $${m}$ và phương sai $${DX(SV0 / 10)}$. Cần bổ sung ít nhất bao nhiêu số liệu đều bằng $${m}$ để phương sai của mẫu mới không vượt quá $${DX(Tt / 10)}$?`, ...o,
      gy: `Bổ sung $t$ số bằng $\\bar x$ thì $s'^2 = \\frac{n s^2}{n + t}$.`, c: { k: "minAdd", n, V: SV0 / 10, T: Tt / 10, m },
      lg: LG(`Số trung bình không đổi, tổng bình phương độ lệch không đổi.`, [
        S(`$s'^2 = \\dfrac{${n}\\cdot ${DX(SV0 / 10)}}{${n} + t}$.`, `$s^2 = \\frac{1}{n}\\sum (x - \\bar x)^2$.`, `Các số thêm vào có độ lệch $0$.`, [`Tổng bình phương độ lệch: $${n}\\cdot ${DX(SV0 / 10)} = ${DX(cl(n * SV0 / 10))}$.`, `Mẫu mới: $s'^2 = \\dfrac{${DX(cl(n * SV0 / 10))}}{${n} + t}$.`]),
        S(`$\\dfrac{${DX(cl(n * SV0 / 10))}}{${n} + t} \\le ${DX(Tt / 10)}$ nên $t \\ge ${DX(rnd(n * (SV0 - Tt) / Tt, 3))}$, $t_{\\min} = ${t}$.`, `Giải bất phương trình.`, `Nhân hai vế với $${n} + t > 0$.`, [`$${DX(cl(n * SV0 / 10))} \\le ${DX(Tt / 10)}(${n} + t)$.`, `$t \\ge \\dfrac{${DX(cl(n * SV0 / 10))}}{${DX(Tt / 10)}} - ${n} \\approx ${DX(rnd(n * (SV0 - Tt) / Tt, 3))}$.`, `Số nguyên nhỏ nhất: $${t}$.`])],
        `Chọn $${t}$.`) };
  });
  add(9, B9, "Khoảng tứ phân vị khi nhân mọi tần số lên k lần (đúng – sai)", SG9, r => {
    const d = mk(r, { k: [5, 6] }); if (!Qok(d)) return null; const k = P(r, [2, 3]), D = QQ(d, 3).v - QQ(d, 1).v; if (tie(D, 2)) return null; const tr = P(r, [0, 1]), cv = tr ? rnd(D, 2) : rnd(k * D, 2), ok = !!tr;
    return { t: "tf", q: `Cho mẫu số liệu ghép nhóm về ${nm(d.cx)} như bảng sau. Nếu tần số của mọi nhóm đều tăng gấp ${k} lần (các nhóm giữ nguyên) thì khoảng tứ phân vị của mẫu mới, làm tròn đến hàng phần trăm, bằng $${DX(cv)}$.`, a: ok, fig: TB(d),
      gy: `Khi mọi tần số nhân $k$: $n$, $C$, $m_p$ đều nhân $k$ – tỉ số trong công thức không đổi.`, c: CD(d, { k: "tfFreqK", kk: k, cv }),
      lg: LG(`Tính $\\Delta_Q$ ban đầu, rồi xem công thức thay đổi thế nào.`, [stQ(d, 1, 4), stQ(d, 3, 4), stDQ(d, 4),
        S(`$\\dfrac{\\frac{${k}n}{4} - ${k}C}{${k}m_p} = \\dfrac{\\frac n4 - C}{m_p}$ nên $\\Delta_Q$ không đổi $\\approx ${DX(rnd(D, 2))}$.`, `$Q_1 = a_p + \\dfrac{\\frac n4 - C}{m_p}(a_{p+1} - a_p)$.`, `Nhân mọi tần số với ${k}: nhóm chứa $Q_1$, $Q_3$ giữ nguyên; tử và mẫu cùng nhân ${k}.`,
          [`$Q_1$, $Q_3$ giữ nguyên nên $\\Delta_Q$ giữ nguyên $\\approx ${DX(rnd(D, 2))}$.`, `So với $${DX(cv)}$: ${ok ? "khớp" : "không khớp"}.`])],
        `Khẳng định ${ok ? "ĐÚNG" : "SAI"}.`) };
  });
  add(9, B10, "Chọn khẳng định đúng khi so sánh hai phương án", D10(6) + " (Phần II)", r => {
    const [d, e] = D2(r, { k: 5, pool: [CTX[1], CTX[2], CTX[9], CTX[11]] }); const t = [d.R > e.R, Math.abs(d.mean - e.mean) < 1e-9, d.sd < e.sd, Math.abs(d.v - e.v) < 1e-9];
    const st = [`Khoảng biến thiên của phương án A lớn hơn của phương án B`, `Số trung bình của hai phương án bằng nhau`, `Độ lệch chuẩn của phương án A nhỏ hơn của phương án B`, `Phương sai của hai phương án bằng nhau`];
    if (t.filter(Boolean).length !== 1 || Math.abs(d.sd - e.sd) < 0.02) return null; const ti = t.indexOf(true);
    return { t: "mc", q: `Đo ${nm(d.cx)} của ${d.n} đối tượng áp dụng phương án A và ${e.n} đối tượng áp dụng phương án B, kết quả ghép nhóm như bảng. Khẳng định nào sau đây đúng?`, a: st[ti], d: st.filter((_, i) => i !== ti),
      fig: TB(d, { ser: [{ lab: "Phương án A", v: d.f }, { lab: "Phương án B", v: e.f }] }), gy: `Tính $R$, $\\bar x$, $s$ cho mỗi phương án.`, c: { k: "twoPlan", u: d.u, f: d.f, f2: e.f },
      lg: LG(`Hai phương án dùng cùng các nhóm nên cùng khoảng biến thiên; còn lại phải tính.`, [
        S(`$R_A = R_B = ${DX(d.R)}$.`, `$R = a_{k+1} - a_1$.`, `Hai dãy dùng chung các nhóm, mọi nhóm đều có tần số dương.`, [`$R_A = R_B = ${DX(d.u[d.k])} - ${DX(d.u[0])} = ${DX(d.R)}$.`]),
        S(`$\\bar x_A \\approx ${DX(rnd(d.mean, 3))}$, $\\bar x_B \\approx ${DX(rnd(e.mean, 3))}$.`, `$\\bar x = \\frac{1}{n}\\sum m_ix_i$.`, `Giá trị đại diện ${xsTxt(d)}.`, [`A: $\\dfrac{${DX(d.S1)}}{${d.n}} \\approx ${DX(rnd(d.mean, 3))}$.`, `B: $\\dfrac{${DX(e.S1)}}{${e.n}} \\approx ${DX(rnd(e.mean, 3))}$.`]),
        S(`$s_A \\approx ${DX(rnd(d.sd, 3))}$, $s_B \\approx ${DX(rnd(e.sd, 3))}$.`, `$s^2 = \\frac{1}{n}\\sum m_ix_i^2 - \\bar x^2$.`, `Dùng $\\sum m_ix_i^2$.`, [`A: $\\sum m_ix_i^2 = ${DX(d.S2)}$, $s_A^2 \\approx ${DX(rnd(d.v, 3))}$.`, `B: $\\sum m_ix_i^2 = ${DX(e.S2)}$, $s_B^2 \\approx ${DX(rnd(e.v, 3))}$.`])],
        `Chọn: ${st[ti]}.`) };
  });
  add(9, B10, "Tìm hai tần số tương đối rồi tính độ lệch chuẩn", SG10, r => {
    const cx = P(r, CTX), k = 4; let p; do { p = Array.from({ length: k }, () => R(r, 1, 8) * 5); } while (sum(p) !== 100); const [i, j] = SH(r, [0, 1, 2, 3]).slice(0, 2).sort((a, b) => a - b); if (p[i] === p[j]) return null;
    const d = mk(r, { cx, k, f: p }), A = NA(d.sd); if (!A || !ex(d.mean, 2)) return null; const fv = p.map((v, t) => t === i ? "a" : t === j ? "b" : v);
    return { t: "num", q: `Bảng sau cho tần số tương đối (%) của mẫu số liệu ghép nhóm về ${nm(cx)}, có số trung bình $${DX(d.mean)}$. Tính độ lệch chuẩn của mẫu (làm tròn kết quả đến ${A.w}).`, a: A.a, fig: TB(d, { lab: "Tần số tương đối (%)", fv }),
      gy: `$a + b$ lấy từ tổng $100\\%$; phương trình thứ hai từ số trung bình.`, c: CD(d, { k: "SDab", i, j }),
      lg: LG(`Tìm $a$, $b$ rồi tính độ lệch chuẩn với $n = 100$.`, [
        S(`$a + b = ${p[i] + p[j]}$; $${DX(d.c[i])}a + ${DX(d.c[j])}b = ${DX(cl(d.S1 - sum(p.map((v, t) => t === i || t === j ? 0 : v * d.c[t]))))}$.`, `$\\sum p_i = 100$; $\\bar x = \\frac{1}{100}\\sum p_ix_i$.`, `Giá trị đại diện ${xsTxt(d)}.`,
          [`$a + b = 100 - ${100 - p[i] - p[j]} = ${p[i] + p[j]}$.`, `$\\sum p_ix_i = 100\\cdot ${DX(d.mean)} = ${DX(d.S1)}$.`, `Giải hệ: $a = ${p[i]}$, $b = ${p[j]}$.`]),
        stVar(d, 4), stSd(d, A.g)], `$s ${A.tx}$ (${cx.dv}).`) };
  });
  add(9, B10, "Tổng các giá trị và tổng bình phương từ số đặc trưng (kéo thả)", SG10, r => {
    const n = R(r, 20, 60), m = R(r, 10, 40), V = R(r, 4, 50), sl = [String(n * m), String(n * (V + m * m))];
    const ex2 = uniq("", [n * (V + m), n * m * m, n * V + m * m, n * (m + V)].map(String)).filter(z => !sl.includes(z)).slice(0, 3); if (ex2.length < 3) return null;
    return { t: "fill", q: `Mẫu số liệu (đã ghép nhóm) có cỡ mẫu $n = ${n}$, số trung bình $${m}$, phương sai $${V}$. Khi đó $m_1x_1 + \\dots + m_kx_k =$ [[1]] và $m_1x_1^2 + \\dots + m_kx_k^2 =$ [[2]].`, slots: sl, extra: ex2,
      gy: `$\\sum m_ix_i = n\\bar x$; $\\sum m_ix_i^2 = n(s^2 + \\bar x^2)$.`, c: { k: "fillSums", n, m, V },
      lg: LG(`Đảo ngược hai công thức số trung bình và phương sai.`, [
        S(`$\\sum m_ix_i = ${n}\\cdot ${m} = ${n * m}$.`, `$\\bar x = \\dfrac{\\sum m_ix_i}{n}$.`, `Nhân hai vế với $n$.`, [`$${n}\\cdot ${m} = ${n * m}$.`]),
        S(`$\\sum m_ix_i^2 = ${n}(${V} + ${m}^2) = ${n * (V + m * m)}$.`, `$s^2 = \\dfrac{\\sum m_ix_i^2}{n} - \\bar x^2$.`, `Chuyển vế rồi nhân với $n$.`, [`$\\sum m_ix_i^2 = n(s^2 + \\bar x^2)$.`, `$${n}(${V} + ${m * m}) = ${n}\\cdot ${V + m * m} = ${n * (V + m * m)}$.`])],
        `Hai ô lần lượt là $${n * m}$ và $${n * (V + m * m)}$.`) };
  });
  add(9, B9, "Khoảng biến thiên của mẫu ghép nhóm so với mẫu gốc", D10(5) + " (Phần III, Câu 6)", r => {
    const cx = P(r, CTX.slice(0, 4)), h = P(r, cx.h), a = P(r, cx.a0), mn = cl(a + R(r, 1, Math.round(h * 10) - 1) / 10), K = R(r, 4, 7), mx = cl(a + (K - 1) * h + R(r, 1, Math.round(h * 10) - 1) / 10);
    const Rg = K * h, Ro = cl(mx - mn), v = cl(Rg - Ro); const o = { a: M(DX(v)), d: uniq(DX(v), [DX(cl(v + h)), DX(cl(Rg)), DX(cl(Math.abs(h - v))), DX(cl(v / 2))]).filter(z => z !== "0").slice(0, 3).map(M) }; if (o.d.length < 3) return null;
    return { t: "mc", q: `Mẫu số liệu gốc về ${nm(cx)} có giá trị nhỏ nhất là $${DX(mn)}$ và lớn nhất là $${DX(mx)}$. Ghép mẫu thành các nhóm $${IV(a, cl(a + h))}$, $${IV(cl(a + h), cl(a + 2 * h))}$, … (độ dài $${DX(h)}$), chỉ lấy các nhóm cần thiết. Khoảng biến thiên của mẫu ghép nhóm lớn hơn khoảng biến thiên của mẫu gốc bao nhiêu?`, ...o,
      gy: `Tìm nhóm chứa giá trị lớn nhất để biết nhóm cuối.`, c: { k: "Rraw", a, h, mn, mx },
      lg: LG(`Khoảng biến thiên của mẫu ghép nhóm là giá trị xấp xỉ (thường lớn hơn) của mẫu gốc.`, [
        S(`$R_{\\text{gốc}} = ${DX(mx)} - ${DX(mn)} = ${DX(Ro)}$.`, `$R = x_{\\max} - x_{\\min}$ (mẫu gốc).`, `Thay số.`, [`$${DX(mx)} - ${DX(mn)} = ${DX(Ro)}$.`]),
        S(`Nhóm cuối $${IV(cl(a + (K - 1) * h), cl(a + K * h))}$; $R_{\\text{ghép}} = ${DX(cl(a + K * h))} - ${DX(a)} = ${DX(Rg)}$.`, `$R = a_{k+1} - a_1$.`, `$${DX(mn)}$ thuộc nhóm đầu $${IV(a, cl(a + h))}$; $${DX(mx)}$ thuộc nhóm $${IV(cl(a + (K - 1) * h), cl(a + K * h))}$.`, [`Có ${K} nhóm, $R_{\\text{ghép}} = ${K}\\cdot ${DX(h)} = ${DX(Rg)}$.`]),
        S(`Chênh lệch: $${DX(Rg)} - ${DX(Ro)} = ${DX(v)}$.`, `Trừ.`, `Lấy hiệu.`, [`$${DX(Rg)} - ${DX(Ro)} = ${DX(v)}$.`])],
        `Chọn $${DX(v)}$.`) };
  });
  add(9, B10, "Phương sai từ tổng các giá trị và tổng bình phương", SG10, r => {
    const n = P(r, [20, 25, 40, 50]), m = cl(R(r, 100, 400) / 10), V = cl(R(r, 20, 300) / 10), S1 = cl(n * m), S2 = cl(n * (V + m * m)); if (!ex(S2, 2)) return null; const g = Math.max(1, dd(V));
    const o = MCN(V, [S2 / n - m, S2 / (n - 1) - m * m, (S2 - S1) / n, V * n / (n - 1)], g);
    return { t: "mc", q: `Một mẫu số liệu cỡ $n = ${n}$ có $\\sum x_i = ${DX(S1)}$ và $\\sum x_i^2 = ${DX(S2)}$. Phương sai của mẫu (làm tròn đến ${LT(g)}) là`, ...o,
      gy: `$s^2 = \\frac{1}{n}\\sum x_i^2 - \\left(\\frac{1}{n}\\sum x_i\\right)^2$.`, c: { k: "varSums", n, S1, S2 },
      lg: LG(`Dùng công thức rút gọn.`, [
        S(`$\\bar x = \\dfrac{${DX(S1)}}{${n}} = ${DX(m)}$.`, `$\\bar x = \\frac{1}{n}\\sum x_i$.`, `Chia.`, [`$${DX(S1)} : ${n} = ${DX(m)}$.`]),
        S(`$s^2 = \\dfrac{${DX(S2)}}{${n}} - ${DX(m)}^2 ${AX(V, g)}$.`, `$s^2 = \\frac{1}{n}\\sum x_i^2 - \\bar x^2$.`, `Thay số.`, [`$\\dfrac{${DX(S2)}}{${n}} = ${DX(cl(S2 / n))}$; $${DX(m)}^2 = ${DX(cl(m * m))}$.`, `$s^2 = ${DX(cl(S2 / n))} - ${DX(cl(m * m))} = ${DX(V)}$.`], `Lỗi hay gặp: quên bình phương $\\bar x$ hoặc chia cho $n - 1$.`)],
        `Chọn $${DX(rnd(V, g))}$.`) };
  });
  add(9, BT, "So sánh x̄ − s với Q1 (đúng – sai)", SG9 + "; " + SG10, r => {
    const d = mk(r, { k: [5, 6] }), q = QQ(d, 1); if (!q.ok) return null; const L = d.mean - d.sd; if (Math.abs(L - q.v) < 0.02) return null; const cl2 = P(r, [0, 1]), ok = cl2 ? L > q.v : L < q.v;
    return { t: "tf", q: `Cho mẫu số liệu ghép nhóm về ${d.cx.ds(d.n)} như bảng sau. Khẳng định: "$\\bar x - s ${cl2 ? ">" : "<"} Q_1$."`, a: ok, fig: TB(d),
      gy: `Tính $\\bar x$, $s$, $Q_1$ rồi so sánh.`, c: CD(d, { k: "tfXsQ1", cl: cl2 }),
      lg: LG(`Tính cả hai vế.`, [stN(d), stMean(d, 4), stVar(d, 4), stSd(d, 4), stQ(d, 1, 4),
        S(`$\\bar x - s \\approx ${DX(rnd(L, 3))}$ ${L > q.v ? ">" : "<"} $Q_1 \\approx ${DX(rnd(q.v, 3))}$.`, `So sánh.`, `Trừ rồi so.`, [`$\\bar x - s \\approx ${DX(rnd(d.mean, 4))} - ${DX(rnd(d.sd, 4))} \\approx ${DX(rnd(L, 3))}$.`])],
        `Khẳng định ${ok ? "ĐÚNG" : "SAI"}.`) };
  });
  add(9, B9, "Sắp xếp tứ phân vị của hai lớp", SG9, r => {
    const [X, Y] = two(r), [d, e] = D2(r, { k: [5, 6], pool: HS }); if (!Qok(d) || !Qok(e)) return null;
    const L = [[`$Q_1$ lớp ${X}`, QQ(d, 1).v], [`$Q_3$ lớp ${X}`, QQ(d, 3).v], [`$Q_1$ lớp ${Y}`, QQ(e, 1).v], [`$Q_3$ lớp ${Y}`, QQ(e, 3).v]], srt = L.slice().sort((a, b) => a[1] - b[1]);
    for (let i = 1; i < 4; i++) if (srt[i][1] - srt[i - 1][1] < 0.02) return null; if (srt.map(x => x[0]).join() === L.map(x => x[0]).join()) return null;
    return { t: "order", q: `Bảng sau cho ${nm(d.cx)} (ghép nhóm) của học sinh lớp ${X} và lớp ${Y}. Sắp xếp các giá trị sau theo thứ tự tăng dần.`, items: srt.map(x => x[0]),
      fig: TB(d, { ser: [{ lab: "Lớp " + X, v: d.f }, { lab: "Lớp " + Y, v: e.f }] }), gy: `Tính $Q_1$, $Q_3$ cho từng lớp (mỗi lớp có cỡ mẫu riêng).`, c: { k: "ordQ2c", u: d.u, f: d.f, f2: e.f, X, Y },
      lg: LG(`Tính bốn tứ phân vị.`, [
        S(`Lớp ${X}: $Q_1 \\approx ${DX(rnd(QQ(d, 1).v, 3))}$, $Q_3 \\approx ${DX(rnd(QQ(d, 3).v, 3))}$.`, `Công thức tứ phân vị của mẫu ghép nhóm.`, `$n = ${d.n}$; tần số tích luỹ: ${d.cf.join("; ")}.`, [`$\\frac n4 = ${DX(QQ(d, 1).pos)}$: nhóm $${IV(QQ(d, 1).lo, QQ(d, 1).hi)}$; $\\frac{3n}{4} = ${DX(QQ(d, 3).pos)}$: nhóm $${IV(QQ(d, 3).lo, QQ(d, 3).hi)}$.`]),
        S(`Lớp ${Y}: $Q_1 \\approx ${DX(rnd(QQ(e, 1).v, 3))}$, $Q_3 \\approx ${DX(rnd(QQ(e, 3).v, 3))}$.`, `Như trên.`, `$n = ${e.n}$; tần số tích luỹ: ${e.cf.join("; ")}.`, [`$\\frac n4 = ${DX(QQ(e, 1).pos)}$: nhóm $${IV(QQ(e, 1).lo, QQ(e, 1).hi)}$; $\\frac{3n}{4} = ${DX(QQ(e, 3).pos)}$: nhóm $${IV(QQ(e, 3).lo, QQ(e, 3).hi)}$.`]),
        S(`Tăng dần: ${srt.map(x => x[0]).join(" < ")}.`, `So sánh.`, `Xếp.`, [srt.map(x => DX(rnd(x[1], 3))).map(M).join(" < ") + "."])],
        `Thứ tự: ${srt.map(x => x[0]).join(" → ")}.`) };
  });
  add(9, B9, "Khoảng tứ phân vị từ biểu đồ tần số tương đối", SG9, r => {
    const cx = P(r, CTX), k = R(r, 5, 6); let p; do { p = Array.from({ length: k }, () => R(r, 1, 8) * 5); } while (sum(p) !== 100);
    const d = mk(r, { cx, k, f: p }); if (!Qok(d)) return null; const D = QQ(d, 3).v - QQ(d, 1).v, A = NA(D); if (!A) return null;
    return { t: "num", q: `Biểu đồ sau cho tần số tương đối (%) của mẫu số liệu ghép nhóm về ${nm(cx)}. Tính khoảng tứ phân vị của mẫu (làm tròn kết quả đến ${A.w}).`, a: A.a, fig: HIST(d, { ylab: "Tần số tương đối (%)" }),
      gy: `Coi cỡ mẫu là 100: $\\frac n4 = 25$, $\\frac{3n}{4} = 75$.`, c: CD(d, { k: "DQPh" }),
      lg: LG(`Tần số tương đối dùng như tần số với $n = 100$.`, [stQ(d, 1, 4), stQ(d, 3, 4), stDQ(d, A.g)], `$\\Delta_Q ${A.tx}$ (${cx.dv}).`) };
  });
  add(9, BT, "Hai mẫu có tần số đối xứng nhau (đúng – sai)", SG10 + "; " + SG9, r => {
    const d = mk(r, { k: [5, 6] }), f2 = d.f.slice().reverse(); if (f2.join() === d.f.join()) return null; const e = ST(d.u, f2); e.cx = d.cx; const ty = R(r, 0, 3);
    const st = [`Độ lệch chuẩn của mẫu A bằng độ lệch chuẩn của mẫu B`, `Khoảng tứ phân vị của mẫu A bằng khoảng tứ phân vị của mẫu B`, `Độ lệch chuẩn của mẫu A lớn hơn độ lệch chuẩn của mẫu B`, `Số trung bình của mẫu A bằng số trung bình của mẫu B`][ty];
    const truth = [Math.abs(d.v - e.v) < 1e-9, true, d.v > e.v + 1e-9, Math.abs(d.mean - e.mean) < 1e-9][ty]; if (ty === 1 && !Qok(d)) return null; if (ty === 3 && truth) return null;
    return { t: "tf", q: `Hai mẫu số liệu ghép nhóm A và B về ${nm(d.cx)} có cùng các nhóm và cùng cỡ mẫu $${d.n}$; dãy tần số của B là dãy tần số của A viết theo thứ tự ngược lại (bảng). Khẳng định: "${st}."`, a: truth,
      fig: TB(d, { ser: [{ lab: "Mẫu A", v: d.f }, { lab: "Mẫu B", v: f2 }] }), gy: `B là "ảnh đối xứng" của A qua trung điểm $\\frac{a_1 + a_{k+1}}{2}$: $y = (a_1 + a_{k+1}) - x$.`, c: { k: "tfMirror", u: d.u, f: d.f, f2, ty },
      lg: LG(`Mẫu B nhận được từ A bằng phép biến đổi $y = c - x$ với $c = ${DX(cl(d.u[0] + d.u[d.k]))}$.`, [
        S(`$y = ${DX(cl(d.u[0] + d.u[d.k]))} - x$ biến nhóm thứ $i$ của A thành nhóm thứ $${d.k + 1} - i$ của B.`, `Với $y = ax + b$: $\\bar y = a\\bar x + b$, $s_y = |a|\\,s_x$, $\\Delta_{Q,y} = |a|\\,\\Delta_{Q,x}$.`, `Ở đây $a = -1$, $b = ${DX(cl(d.u[0] + d.u[d.k]))}$.`,
          [`$s_B = |-1|\\,s_A = s_A$ và $\\Delta_{Q,B} = \\Delta_{Q,A}$.`, `$\\bar x_B = ${DX(cl(d.u[0] + d.u[d.k]))} - \\bar x_A$: $\\bar x_A \\approx ${DX(rnd(d.mean, 3))}$, $\\bar x_B \\approx ${DX(rnd(e.mean, 3))}$.`], `Kiểm tra lại: $s_A \\approx ${DX(rnd(d.sd, 3))}$, $s_B \\approx ${DX(rnd(e.sd, 3))}$.`)],
        `Khẳng định ${truth ? "ĐÚNG" : "SAI"}.`) };
  });
  /* ======================= CẢNH GIỚI 10 – VẬN DỤNG CAO (1) ======================= */
  const gcd = (a, b) => { a = Math.abs(a); b = Math.abs(b); while (b) [a, b] = [b, a % b]; return a; };
  const FR = (p, q) => { if (q < 0) { p = -p; q = -q; } const g = gcd(p, q) || 1; return [p / g, q / g]; };
  const QF = (d, p) => { const q = QQ(d, p); return FR(4 * q.m * q.lo + (p * d.n - 4 * q.C) * q.h, 4 * q.m); };
  const FS = (a, b) => FR(a[0] * b[1] - b[0] * a[1], a[1] * b[1]);
  const FX = f => f[1] === 1 ? String(f[0]) : 100 % f[1] === 0 ? DX(f[0] / f[1]) : `\\dfrac{${f[0]}}{${f[1]}}`;
  const INT = CTX.filter(c => c.h.every(Number.isInteger) && c.a0.every(Number.isInteger));
  const DQF = d => FS(QF(d, 3), QF(d, 1));
  add(10, B9, "Tìm hai tần số từ khoảng tứ phân vị rồi tính số trung bình", D10(3) + " (Phần III, Câu 6)", r => {
    const d = mk(r, { k: 5, pool: INT, lo: 3, hi: 30 }), [i, j] = SH(r, [0, 1, 2, 3, 4]).slice(0, 2).sort((a, b) => a - b), T = d.f[i] + d.f[j]; if (!Qok(d) || d.f[i] === d.f[j]) return null;
    const tgt = DQF(d); let sol = 0; for (let x = 1; x < T; x++) { const f = d.f.slice(); f[i] = x; f[j] = T - x; const e = ST(d.u, f); if (!Qok(e)) continue; const g = DQF(e); if (g[0] === tgt[0] && g[1] === tgt[1]) sol++; } if (sol !== 1) return null;
    const A = NA(d.mean); if (!A) return null; const fv = d.f.map((v, t) => t === i ? "x" : t === j ? "y" : v);
    return { t: "num", q: `Cho mẫu số liệu ghép nhóm về ${d.cx.ds(d.n)} như bảng sau, với $x, y$ là các số nguyên dương. Biết khoảng tứ phân vị của mẫu bằng $${FX(tgt)}$. Tính số trung bình của mẫu (làm tròn kết quả đến ${A.w}).`, a: A.a, fig: TB(d, { fv }),
      gy: `$x + y = ${T}$; thử để biết $Q_1$, $Q_3$ rơi vào nhóm nào rồi lập phương trình theo $x$.`, c: CD(d, { k: "xyDQ", i, j }),
      lg: LG(`Dùng cỡ mẫu để còn một ẩn, rồi dùng $\\Delta_Q$ để tìm ẩn đó.`, [
        S(`$x + y = ${d.n} - ${d.n - T} = ${T}$.`, `$n = \\sum m_i$.`, `Trừ tổng các tần số đã biết.`, [`$x + y = ${T}$, $y = ${T} - x$.`]),
        S(`Với $\\frac n4 = ${DX(d.n / 4)}$, $\\frac{3n}{4} = ${DX(3 * d.n / 4)}$: $Q_1$ thuộc $${IV(QQ(d, 1).lo, QQ(d, 1).hi)}$, $Q_3$ thuộc $${IV(QQ(d, 3).lo, QQ(d, 3).hi)}$.`, `Nhóm chứa $Q$: nhóm đầu tiên có tần số tích luỹ $\\ge \\frac n4$ ($\\frac{3n}{4}$).`, `Xét các khả năng của $x$ (nguyên dương, $x < ${T}$), đối chiếu tần số tích luỹ; chỉ một giá trị $x$ cho đúng $\\Delta_Q$ đã cho.`,
          [`Lập $\\Delta_Q(x) = Q_3 - Q_1$ theo công thức nội suy và giải $\\Delta_Q(x) = ${FX(tgt)}$.`, `Nghiệm nguyên dương duy nhất: $x = ${d.f[i]}$, $y = ${d.f[j]}$.`, `Kiểm tra: $Q_1 = ${FX(QF(d, 1))}$, $Q_3 = ${FX(QF(d, 3))}$, $\\Delta_Q = ${FX(tgt)}$.`]),
        stMean(d, A.g)], `$\\bar x ${A.tx}$ (${d.cx.dv}).`) };
  });
  add(10, B10, "Tìm hai tần số từ cỡ mẫu và số trung bình rồi tính phương sai", D10(3) + " (Phần III, Câu 6)", r => {
    const d = mk(r, { k: [4, 5], hi: 14 }), [i, j] = SH(r, d.f.map((_, t) => t)).slice(0, 2).sort((a, b) => a - b); if (d.f[i] === d.f[j] || !ex(d.mean, 2)) return null; const A = NA(d.v); if (!A) return null;
    const fv = d.f.map((v, t) => t === i ? "x" : t === j ? "y" : v), T = d.f[i] + d.f[j], S0 = cl(d.S1 - d.f[i] * d.c[i] - d.f[j] * d.c[j]);
    return { t: "num", q: `Cho mẫu số liệu ghép nhóm về ${nm(d.cx)} như bảng sau, có cỡ mẫu $${d.n}$ và số trung bình $${DX(d.mean)}$. Tính phương sai của mẫu (làm tròn kết quả đến ${A.w}).`, a: A.a, fig: TB(d, { fv }),
      gy: `Giải hệ tìm $x$, $y$ trước, sau đó mới tính phương sai.`, c: CD(d, { k: "xyVar", i, j }),
      lg: LG(`Hoàn thiện bảng bằng hệ hai phương trình, rồi tính $s^2$.`, [
        S(`$x + y = ${T}$ và $${DX(d.c[i])}x + ${DX(d.c[j])}y = ${DX(cl(d.S1 - S0))}$ nên $x = ${d.f[i]}$, $y = ${d.f[j]}$.`, `$n = \\sum m_i$; $\\sum m_ix_i = n\\bar x$.`, `Giá trị đại diện ${xsTxt(d)}; $n\\bar x = ${d.n}\\cdot ${DX(d.mean)} = ${DX(d.S1)}$.`,
          [`$x + y = ${d.n} - ${d.n - T} = ${T}$.`, `$${DX(S0)} + ${DX(d.c[i])}x + ${DX(d.c[j])}y = ${DX(d.S1)}$.`, `Thế $y = ${T} - x$: $x = ${d.f[i]}$, $y = ${d.f[j]}$.`]),
        stVar(d, A.g)], `$s^2 ${A.tx}$.`) };
  });
  add(10, B9, "Số nguyên nhỏ nhất để khoảng tứ phân vị không vượt quá một số", SG9, r => {
    const d = mk(r, { k: [5, 6], pool: INT }), j = R(r, 1, d.k - 2), fv = d.f.map((v, t) => t === j ? "x" : v); const dq = x => { const f = d.f.slice(); f[j] = x; const e = ST(d.u, f); return QQ(e, 3).v - QQ(e, 1).v; };
    const L = Array.from({ length: 80 }, (_, t) => dq(t + 1)), x0 = R(r, 3, 25), D = Math.ceil(L[x0 - 1] * 10 + 1e-9) / 10; const xm = L.findIndex(v => v <= D + 1e-12) + 1; if (xm < 2 || L[xm - 2] - D < 0.005 || D - L[xm - 1] < 0) return null;
    return { t: "num", q: `Cho mẫu số liệu ghép nhóm về ${nm(d.cx)} như bảng sau, $x$ nguyên dương. Tìm giá trị nhỏ nhất của $x$ để khoảng tứ phân vị của mẫu không vượt quá $${DX(D)}$.`, a: String(xm), fig: TB(d, { fv }),
      gy: `Tăng tần số nhóm giữa làm số liệu dồn vào giữa, $\\Delta_Q$ nhỏ dần; tính $\\Delta_Q$ theo từng $x$ quanh chỗ đổi nhóm.`, c: CD(d, { k: "minXDQ", j, D }),
      lg: LG(`$\\Delta_Q$ là hàm của $x$; xét $x$ tăng dần, mỗi lần xác định lại nhóm chứa $Q_1$, $Q_3$.`, [
        S(`$x = ${xm - 1}$: $\\Delta_Q \\approx ${DX(rnd(L[xm - 2], 3))} > ${DX(D)}$.`, `$\\Delta_Q = Q_3 - Q_1$, $Q = a_p + \\frac{pos - C}{m_p}h$.`, `Thay $x = ${xm - 1}$ (cỡ mẫu $${d.n - d.f[j] + xm - 1}$) vào bảng và tính.`, [`$\\Delta_Q(${xm - 1}) \\approx ${DX(rnd(L[xm - 2], 3))}$ – chưa đạt.`]),
        S(`$x = ${xm}$: $\\Delta_Q \\approx ${DX(rnd(L[xm - 1], 3))} \\le ${DX(D)}$.`, `Như trên.`, `Thay $x = ${xm}$ (cỡ mẫu $${d.n - d.f[j] + xm}$).`, [`$\\Delta_Q(${xm}) \\approx ${DX(rnd(L[xm - 1], 3))}$ – đạt.`, `Mọi $x < ${xm}$ đều cho $\\Delta_Q > ${DX(D)}$ (kiểm bằng bảng giá trị: ${L.slice(Math.max(0, xm - 4), xm - 1).map((v, t) => `$\\Delta_Q(${Math.max(1, xm - 3) + t}) \\approx ${DX(rnd(v, 2))}$`).join("; ")}).`], `Mẹo nhớ: dùng chức năng TABLE của máy tính cầm tay cho nhanh.`)],
        `Giá trị nhỏ nhất là $x = ${xm}$.`) };
  });
  add(10, B9, "Tìm tần số của nhóm chứa Q1 khi biết Q1", SG9, r => {
    const d = mk(r, { k: [5, 6], pool: INT }), q = QQ(d, 1); if (!q.ok || q.i === 0) return null; const j = q.i, x = d.f[j], f1 = QF(d, 1);
    const cand = []; for (let t = 1; t < 300; t++) { const f = d.f.slice(); f[j] = t; const e = ST(d.u, f), w = QQ(e, 1); if (w.ok && w.i === j) { const g = QF(e, 1); if (g[0] === f1[0] && g[1] === f1[1]) cand.push(t); } } if (cand.length !== 1) return null;
    const fv = d.f.map((v, t) => t === j ? "x" : v), o = { a: M(String(x)), d: uniq(x, [x + 1, x - 1, x + 2, 2 * x].map(String)).filter(z => +z > 0).slice(0, 3).map(M) };
    return { t: "mc", q: `Cho mẫu số liệu ghép nhóm về ${nm(d.cx)} như bảng sau. Biết tứ phân vị thứ nhất $Q_1 = ${FX(f1)}$ thuộc nhóm $${IV(q.lo, q.hi)}$. Giá trị của $x$ là`, ...o, fig: TB(d, { fv }),
      gy: `Cỡ mẫu $n = ${d.n - x} + x$ thay đổi theo $x$; $m_p = x$, $C = ${q.C}$.`, c: CD(d, { k: "solveQ1mid", j }),
      lg: LG(`Lập phương trình chứa $x$ ở cả tử và mẫu.`, [
        S(`$${FX(f1)} = ${q.lo} + \\dfrac{\\frac{${d.n - x} + x}{4} - ${q.C}}{x}\\cdot ${q.h}$.`, `$Q_1 = a_p + \\dfrac{\\frac n4 - C}{m_p}(a_{p+1} - a_p)$.`, `$a_p = ${q.lo}$, $C = ${q.C}$, $m_p = x$, $n = ${d.n - x} + x$, độ dài nhóm $${q.h}$.`, [`Thay vào công thức như trên.`]),
        S(`Giải được $x = ${x}$.`, `Quy đồng, đưa về phương trình bậc nhất.`, `Nhân hai vế với $4x$.`, [`$4x\\left(${FX(f1)} - ${q.lo}\\right) = (${d.n - x} + x - ${4 * q.C})\\cdot ${q.h}$.`, `Nghiệm: $x = ${x}$.`], `Kiểm tra lại: với $x = ${x}$, $n = ${d.n}$, $\\frac n4 = ${DX(d.n / 4)}$ và nhóm chứa $Q_1$ đúng là $${IV(q.lo, q.hi)}$.`)],
        `Chọn $x = ${x}$.`) };
  });
  add(10, B10, "Chia số liệu vào hai nhóm để phương sai lớn nhất", SG10, r => {
    const d = mk(r, { k: 5, hi: 12 }), [i, j] = SH(r, [0, 1, 2, 3, 4]).slice(0, 2).sort((a, b) => a - b), N = R(r, 8, 24); const vs = []; for (let x = 0; x <= N; x++) { const f = d.f.slice(); f[i] = x; f[j] = N - x; vs.push(ST(d.u, f).v); }
    const mx = Math.max(...vs), xm = vs.indexOf(mx); if (vs.filter(v => mx - v < 1e-3).length > 1 || xm === 0 || xm === N) return null; const fv = d.f.map((v, t) => t === i ? "x" : t === j ? `${N} − x` : v);
    const n = d.n - d.f[i] - d.f[j] + N, C0 = cl(d.S1 - d.f[i] * d.c[i] - d.f[j] * d.c[j] + N * d.c[j]), A0 = cl(d.S2 - d.f[i] * d.c[i] * d.c[i] - d.f[j] * d.c[j] * d.c[j] + N * d.c[j] * d.c[j]), Dd = cl(d.c[i] - d.c[j]), Bb = cl(d.c[i] * d.c[i] - d.c[j] * d.c[j]), x0 = (n * Bb - 2 * Dd * C0) / (2 * Dd * Dd);
    const o = { a: M(String(xm)), d: uniq(xm, [N - xm, Math.round(N / 2), xm + 1, xm - 1, 0, N].map(String)).filter(z => +z >= 0 && +z <= N).slice(0, 3).map(M) }; if (o.d.length < 3) return null;
    return { t: "mc", q: `Cho mẫu số liệu ghép nhóm về ${nm(d.cx)} như bảng sau, với $x$ là số nguyên, $0 \\le x \\le ${N}$. Giá trị của $x$ để phương sai của mẫu lớn nhất là`, ...o, fig: TB(d, { fv }),
      gy: `Cỡ mẫu không đổi; $s^2$ là hàm bậc hai theo $x$ với hệ số của $x^2$ âm.`, c: CD(d, { k: "maxVsplit", i, j, N }),
      lg: LG(`$n = ${n}$ cố định nên $s^2(x) = \\frac{1}{n}\\sum m_ix_i^2 - \\bar x^2$ là hàm bậc hai của $x$.`, [
        S(`$\\sum m_ix_i = ${DX(C0)} + (${DX(Dd)})x$, $\\sum m_ix_i^2 = ${DX(A0)} + (${DX(Bb)})x$.`, `$\\sum m_ix_i$, $\\sum m_ix_i^2$ với giá trị đại diện $${DX(d.c[i])}$ (tần số $x$) và $${DX(d.c[j])}$ (tần số $${N} - x$).`, `Tách phần chứa $x$.`,
          [`Phần chứa $x$ trong $\\sum m_ix_i$: $${DX(d.c[i])}x + ${DX(d.c[j])}(${N} - x)$.`, `Phần chứa $x$ trong $\\sum m_ix_i^2$: $${DX(cl(d.c[i] * d.c[i]))}x + ${DX(cl(d.c[j] * d.c[j]))}(${N} - x)$.`]),
        S(`$s^2(x) = \\dfrac{${DX(A0)} + (${DX(Bb)})x}{${n}} - \\left(\\dfrac{${DX(C0)} + (${DX(Dd)})x}{${n}}\\right)^2$ đạt lớn nhất tại $x_0 \\approx ${DX(rnd(x0, 2))}$.`, `Parabol $y = \\alpha x^2 + \\beta x + \\gamma$ với $\\alpha < 0$ đạt lớn nhất tại đỉnh $x_0 = -\\dfrac{\\beta}{2\\alpha}$.`, `Hệ số của $x^2$ là $-\\dfrac{(${DX(Dd)})^2}{${n}^2} < 0$.`,
          [`$x_0 = \\dfrac{n(${DX(Bb)}) - 2(${DX(Dd)})(${DX(C0)})}{2(${DX(Dd)})^2} \\approx ${DX(rnd(x0, 3))}$.`, `So sánh hai số nguyên gần đỉnh: ${vs.map((v, t) => [t, v]).filter(([t]) => Math.abs(t - x0) < 1.5).map(([t, v]) => `$s^2(${t}) \\approx ${DX(rnd(v, 4))}$`).join("; ")}.`], `Lỗi hay gặp: nghĩ rằng chia đều $x = ${DX(N / 2)}$ là tốt nhất.`)],
        `Chọn $x = ${xm}$.`) };
  });
  add(10, B9, "Đếm số liệu chắc chắn là giá trị bất thường", SG9 + " (ý nghĩa khoảng tứ phân vị)", r => {
    const cx = P(r, INT), h = P(r, cx.h), k = 7, a0 = P(r, cx.a0), u = Array.from({ length: k + 1 }, (_, i) => a0 + i * h), f = [R(r, 3, 8), R(r, 10, 16), R(r, 12, 18), R(r, 4, 9), R(r, 0, 2), R(r, 1, 3), R(r, 1, 3)];
    if (P(r, [0, 1])) { f.reverse(); } const d = ST(u, f); d.cx = cx; d.h = h; if (!Qok(d)) return null; const q1 = QQ(d, 1).v, q3 = QQ(d, 3).v, D = q3 - q1, H = q3 + 1.5 * D, Lw = q1 - 1.5 * D;
    let cnt = 0; const ids = []; for (let i = 0; i < k; i++) { if (Math.abs(u[i] - H) < 1e-9 || Math.abs(u[i + 1] - Lw) < 1e-9) return null; if ((u[i] >= H || u[i + 1] <= Lw) && f[i] > 0) { cnt += f[i]; ids.push(i); } } if (!cnt) return null;
    return { t: "num", q: `Cho mẫu số liệu ghép nhóm về ${cx.ds(d.n)} như bảng sau. Giá trị $x$ là bất thường nếu $x > Q_3 + 1{,}5\\Delta_Q$ hoặc $x < Q_1 - 1{,}5\\Delta_Q$. Có bao nhiêu số liệu CHẮC CHẮN là giá trị bất thường (nằm trong các nhóm hoàn toàn vượt ra ngoài hai ngưỡng)?`, a: String(cnt), fig: TB(d),
      gy: `Tính hai ngưỡng; một nhóm chắc chắn bất thường khi cả nhóm nằm ngoài ngưỡng.`, c: CD(d, { k: "cntOut" }),
      lg: LG(`Mẫu ghép nhóm không biết từng giá trị, chỉ chắc chắn với những nhóm nằm trọn ngoài ngưỡng.`, [stQ(d, 1, 4), stQ(d, 3, 4), stDQ(d, 4),
        S(`Ngưỡng dưới $\\approx ${DX(rnd(Lw, 2))}$, ngưỡng trên $\\approx ${DX(rnd(H, 2))}$.`, `$Q_1 - 1{,}5\\Delta_Q$; $Q_3 + 1{,}5\\Delta_Q$.`, `Thay số.`, [`$Q_1 - 1{,}5\\Delta_Q \\approx ${DX(rnd(Lw, 3))}$.`, `$Q_3 + 1{,}5\\Delta_Q \\approx ${DX(rnd(H, 3))}$.`]),
        S(`Các nhóm nằm trọn ngoài ngưỡng: ${ids.map(i => `$${IV(u[i], u[i + 1])}$`).join(", ")}; tổng $${ids.map(i => f[i]).join(" + ")} = ${cnt}$.`, `Nhóm $[a; b)$ nằm trọn trên ngưỡng trên khi $a \\ge Q_3 + 1{,}5\\Delta_Q$; nằm trọn dưới ngưỡng dưới khi $b \\le Q_1 - 1{,}5\\Delta_Q$.`, `Dò từng nhóm.`, ids.map(i => `$${IV(u[i], u[i + 1])}$: ${f[i]} số liệu.`))],
        `Có $${cnt}$ số liệu chắc chắn bất thường.`) };
  });
  add(10, B10, "Tìm cỡ mẫu một lớp từ số trung bình chung rồi tính phương sai chung", SG10 + " (Bài tập cuối chương)", r => {
    const n1 = R(r, 15, 40), m1 = R(r, 55, 80), d0 = R(r, 2, 8), m2 = m1 - d0 * P(r, [1, 2]), n2 = R(r, 10, 40), N = n1 + n2, M_ = (n1 * m1 + n2 * m2) / N; if (!ex(M_, 2)) return null;
    const v1 = R(r, 10, 60), v2 = R(r, 10, 60), V = (n1 * (v1 + m1 * m1) + n2 * (v2 + m2 * m2)) / N - M_ * M_, A = NA(V); if (!A) return null; const [X, Y] = two(r);
    return { t: "num", q: `Lớp ${X} có ${n1} học sinh, điểm trung bình ${m1}, phương sai ${v1}. Lớp ${Y} có điểm trung bình ${m2}, phương sai ${v2}. Điểm trung bình của cả hai lớp là $${DX(M_)}$. Tính phương sai điểm của cả hai lớp (làm tròn kết quả đến ${A.w}).`, a: A.a,
      gy: `Tìm sĩ số lớp ${Y} từ số trung bình chung trước.`, c: { k: "n2thenV", n1, m1, v1, m2, v2, M: cl(M_) },
      lg: LG(`Hai bước: tìm $n_2$, rồi gộp phương sai qua tổng bình phương.`, [
        S(`$\\dfrac{${n1}\\cdot ${m1} + ${m2}n_2}{${n1} + n_2} = ${DX(M_)}$ nên $n_2 = ${n2}$.`, `$\\bar x = \\dfrac{n_1\\bar x_1 + n_2\\bar x_2}{n_1 + n_2}$.`, `Nhân chéo, giải phương trình bậc nhất.`, [`$${n1 * m1} + ${m2}n_2 = ${DX(M_)}(${n1} + n_2)$.`, `$${DX(cl(M_ - m2))}n_2 = ${DX(cl(n1 * m1 - M_ * n1))}$ nên $n_2 = ${n2}$.`]),
        S(`$\\sum x^2 = ${n1}(${v1} + ${m1 * m1}) + ${n2}(${v2} + ${m2 * m2}) = ${n1 * (v1 + m1 * m1) + n2 * (v2 + m2 * m2)}$.`, `$\\sum x^2 = n(s^2 + \\bar x^2)$.`, `Áp dụng cho từng lớp.`, [`Lớp ${X}: $${n1 * (v1 + m1 * m1)}$; lớp ${Y}: $${n2 * (v2 + m2 * m2)}$.`]),
        S(`$s^2 = \\dfrac{${n1 * (v1 + m1 * m1) + n2 * (v2 + m2 * m2)}}{${N}} - ${DX(M_)}^2 ${AX(V, A.g)}$.`, `$s^2 = \\frac{1}{n}\\sum x^2 - \\bar x^2$.`, `Thay $n = ${N}$.`, [`$s^2 ${AX(V, A.g)}$.`])],
        `Phương sai chung $\\approx ${DX(rnd(V, A.g))}$.`) };
  });
  add(10, B10, "Chọn công thức quy đổi để đạt số trung bình và độ lệch chuẩn mong muốn (kéo thả)", SG10, r => {
    const m = cl(R(r, 40, 80) / 10), s = cl(R(r, 8, 25) / 10), a = P(r, [2, 4, 5, 10]), b = R(r, 5, 30), my = cl(a * m + b), sy = cl(a * s); if (a === b) return null;
    const sl = [String(a), String(b)], ex2 = uniq("", [a * a, b + a, Math.round(my / m), a + 1, b - 1].map(String)).filter(z => !sl.includes(z) && +z > 0).slice(0, 3); if (ex2.length < 3) return null;
    return { t: "fill", q: `Điểm một bài thi (ghép nhóm) có số trung bình $${DX(m)}$, độ lệch chuẩn $${DX(s)}$. Giáo viên quy đổi theo công thức $y = ax + b$ ($a > 0$) để điểm mới có số trung bình $${DX(my)}$ và độ lệch chuẩn $${DX(sy)}$. Khi đó $a =$ [[1]] và $b =$ [[2]].`, slots: sl, extra: ex2,
      gy: `$s_y = a s_x$ cho $a$; $\\bar y = a\\bar x + b$ cho $b$.`, c: { k: "fillAB", m, s, my, sy },
      lg: LG(`Độ lệch chuẩn chỉ phụ thuộc $a$; tìm $a$ trước.`, [
        S(`$a = \\dfrac{${DX(sy)}}{${DX(s)}} = ${a}$.`, `$y = ax + b$ ($a > 0$) thì $s_y = a s_x$.`, `Chia hai độ lệch chuẩn.`, [`$a\\cdot ${DX(s)} = ${DX(sy)}$ nên $a = ${a}$.`]),
        S(`$b = ${DX(my)} - ${a}\\cdot ${DX(m)} = ${b}$.`, `$\\bar y = a\\bar x + b$.`, `Thay $a = ${a}$.`, [`$${a}\\cdot ${DX(m)} = ${DX(cl(a * m))}$.`, `$b = ${DX(my)} - ${DX(cl(a * m))} = ${b}$.`])],
        `$a = ${a}$, $b = ${b}$.`) };
  });
  add(10, B10, "Tìm t để trung bình bình phương độ lệch so với t gấp đôi phương sai", SG10, r => {
    const d = mk(r, { k: [4, 5], hi: 12 }), t = d.mean + d.sd, A = NA(t); if (!A) return null;
    return { t: "num", q: `Cho mẫu số liệu ghép nhóm về ${nm(d.cx)} như bảng sau, với giá trị đại diện $x_i$ và phương sai $s^2$. Tìm số $t > \\bar x$ sao cho $\\dfrac{m_1(x_1 - t)^2 + \\dots + m_k(x_k - t)^2}{n} = 2s^2$ (làm tròn kết quả đến ${A.w}).`, a: A.a, fig: TB(d),
      gy: `$\\frac{1}{n}\\sum m_i(x_i - t)^2 = s^2 + (\\bar x - t)^2$.`, c: CD(d, { k: "t2s" }),
      lg: LG(`Dùng hằng đẳng thức tách phương sai.`, [
        S(`$s^2 + (t - \\bar x)^2 = 2s^2$ nên $t = \\bar x + s$.`, `$\\frac{1}{n}\\sum m_i(x_i - t)^2 = s^2 + (\\bar x - t)^2$ (vì $\\sum m_i(x_i - \\bar x) = 0$).`, `Giải phương trình theo $t$ với điều kiện $t > \\bar x$.`, [`$(t - \\bar x)^2 = s^2$.`, `$t - \\bar x = s$ (lấy nghiệm dương), $t = \\bar x + s$.`]),
        stMean(d, 4), stVar(d, 4), stSd(d, 4),
        S(`$t = \\bar x + s ${AX(t, A.g)}$.`, `Cộng.`, `Dùng giá trị chưa làm tròn.`, [`$${DX(rnd(d.mean, 4))} + ${DX(rnd(d.sd, 4))} ${AX(t, A.g)}$.`])],
        `$t ${A.tx}$.`) };
  });
  add(10, B9, "Tìm tần số bị che khi biết khoảng tứ phân vị", SG9, r => {
    const d = mk(r, { k: [5, 6], pool: INT }), j = R(r, 0, d.k - 1); if (!Qok(d)) return null; const tg = DQF(d); const cand = [];
    for (let t = 1; t < 200; t++) { const f = d.f.slice(); f[j] = t; const e = ST(d.u, f); const g = DQF(e); if (g[0] === tg[0] && g[1] === tg[1]) cand.push(t); } if (cand.length !== 1) return null; const x = d.f[j];
    const o = { a: M(String(x)), d: uniq(x, [x + 1, x - 1, x + 2, x + 3].map(String)).filter(z => +z > 0).slice(0, 3).map(M) }; const fv = d.f.map((v, t) => t === j ? "x" : v);
    return { t: "mc", q: `Cho mẫu số liệu ghép nhóm về ${nm(d.cx)} như bảng sau, tần số $x$ của nhóm $${IV(d.u[j], d.u[j + 1])}$ bị che. Biết khoảng tứ phân vị bằng $${FX(tg)}$. Giá trị của $x$ là`, ...o, fig: TB(d, { fv }),
      gy: `$n$, nhóm chứa $Q_1$, $Q_3$ đều phụ thuộc $x$: thử các phương án hoặc lập bảng giá trị $\\Delta_Q(x)$.`, c: CD(d, { k: "hidDQ", j }),
      lg: LG(`$\\Delta_Q$ là hàm của $x$; chỉ một giá trị nguyên dương cho đúng $${FX(tg)}$.`, [
        S(`Với $x = ${x}$: $n = ${d.n}$, $Q_1 = ${FX(QF(d, 1))}$, $Q_3 = ${FX(QF(d, 3))}$.`, `$Q = a_p + \\frac{pos - C}{m_p}h$.`, `Thay $x$ rồi tính.`, [`Nhóm chứa $Q_1$: $${IV(QQ(d, 1).lo, QQ(d, 1).hi)}$; nhóm chứa $Q_3$: $${IV(QQ(d, 3).lo, QQ(d, 3).hi)}$.`, `$\\Delta_Q = ${FX(QF(d, 3))} - ${FX(QF(d, 1))} = ${FX(tg)}$ – khớp.`]),
        S(`Các giá trị $x$ khác (trong các phương án và lân cận) cho $\\Delta_Q \\ne ${FX(tg)}$.`, `Hàm $\\Delta_Q(x)$.`, `Kiểm tra lại các phương án còn lại.`, uniq(x, [x + 1, x - 1, x + 2].map(String)).filter(z => +z > 0).slice(0, 3).map(z => { const f = d.f.slice(); f[j] = +z; return `$x = ${z}$: $\\Delta_Q \\approx ${DX(rnd((e => QQ(e, 3).v - QQ(e, 1).v)(ST(d.u, f)), 3))}$.`; }))],
        `Chọn $x = ${x}$.`) };
  });
  const VF = d => { const c2 = d.c.map(x => Math.round(2 * x)), S1 = d.f.reduce((s, m, i) => s + m * c2[i], 0), S2 = d.f.reduce((s, m, i) => s + m * c2[i] * c2[i], 0); return FR(d.n * S2 - S1 * S1, 4 * d.n * d.n); };
  add(10, B10, "Tìm tần số khi biết cỡ mẫu và phương sai", SG10, r => {
    const d = mk(r, { k: 4, pool: INT, hi: 12 }), [i, j] = SH(r, [0, 1, 2, 3]).slice(0, 2).sort((a, b) => a - b), T = d.f[i] + d.f[j]; if (d.f[i] === d.f[j]) return null; const tg = VF(d);
    let sols = []; for (let x = 1; x < T; x++) { const f = d.f.slice(); f[i] = x; f[j] = T - x; const g = VF(Object.assign(ST(d.u, f), {})); if (g[0] === tg[0] && g[1] === tg[1]) sols.push(x); } if (sols.length !== 1) return null;
    const fv = d.f.map((v, t) => t === i ? "x" : t === j ? "y" : v), x = d.f[i];
    return { t: "num", q: `Cho mẫu số liệu ghép nhóm về ${nm(d.cx)} như bảng sau, có cỡ mẫu $${d.n}$ và phương sai $s^2 = ${FX(tg)}$ ($x, y$ nguyên dương). Tìm $x$.`, a: String(x), fig: TB(d, { fv }),
      gy: `$y = ${T} - x$; phương sai là hàm bậc hai theo $x$ – giải phương trình (hoặc lập bảng giá trị).`, c: CD(d, { k: "xyVarF", i, j }),
      lg: LG(`Cỡ mẫu cho $y$ theo $x$; phương trình phương sai cho $x$.`, [
        S(`$y = ${T} - x$.`, `$n = \\sum m_i$.`, `Trừ các tần số đã biết.`, [`$x + y = ${d.n} - ${d.n - T} = ${T}$.`]),
        S(`$s^2(x) = \\dfrac{\\sum m_ix_i^2}{${d.n}} - \\left(\\dfrac{\\sum m_ix_i}{${d.n}}\\right)^2 = ${FX(tg)}$ có nghiệm nguyên duy nhất $x = ${x}$ trong khoảng $1 \\le x \\le ${T - 1}$.`, `$s^2 = \\frac{1}{n}\\sum m_ix_i^2 - \\bar x^2$.`, `Giá trị đại diện ${xsTxt(d)}; thay tần số $x$ và $${T} - x$, được phương trình bậc hai theo $x$.`,
          [`$\\sum m_ix_i = ${DX(cl(d.S1 - d.f[i] * d.c[i] - d.f[j] * d.c[j] + T * d.c[j]))} + (${DX(cl(d.c[i] - d.c[j]))})x$.`, `$\\sum m_ix_i^2 = ${DX(cl(d.S2 - d.f[i] * d.c[i] * d.c[i] - d.f[j] * d.c[j] * d.c[j] + T * d.c[j] * d.c[j]))} + (${DX(cl(d.c[i] * d.c[i] - d.c[j] * d.c[j]))})x$.`, `Giải (hoặc dùng bảng giá trị): chỉ $x = ${x}$ thoả mãn, khi đó $y = ${d.f[j]}$.`], `Kiểm tra lại: với $x = ${x}$, $y = ${d.f[j]}$ thì $s^2 = ${FX(tg)}$.`)],
        `$x = ${x}$.`) };
  });
  const QR = a => { const s = a.slice().sort((x, y) => x - y), md = t => t.length % 2 ? t[(t.length - 1) / 2] : (t[t.length / 2 - 1] + t[t.length / 2]) / 2, h = Math.floor(s.length / 2); return { q1: md(s.slice(0, h)), q2: md(s), q3: md(s.slice(s.length - h)), s }; };
  const mkRaw = (r, N) => { const cx = P(r, INT.slice(0, 3)), h = P(r, cx.h), a = P(r, cx.a0), k = R(r, 4, 5), pk = R(r, 1, k - 2), xs = []; for (let t = 0; t < N; t++) { let g = Math.min(k - 1, Math.max(0, pk + R(r, -2, 2) + (r() < 0.3 ? R(r, -1, 1) : 0))); xs.push(a + g * h + R(r, 0, h - 1)); }
    const u = Array.from({ length: k + 1 }, (_, i) => a + i * h), f = u.slice(0, k).map((lo, i) => xs.filter(x => x >= lo && x < lo + h).length); return { cx, h, u, f, xs }; };
  add(10, BT, "Khoảng tứ phân vị: mẫu ghép nhóm so với mẫu gốc", D10(5) + " (Phần III, Câu 6)", r => {
    const N = R(r, 16, 20), w = mkRaw(r, N); if (w.f.some(x => x === 0)) return null; const d = ST(w.u, w.f); d.cx = w.cx; d.h = w.h; if (!Qok(d)) return null; const o = QR(w.xs), Dr = o.q3 - o.q1, Dg = QQ(d, 3).v - QQ(d, 1).v, v = Math.abs(Dg - Dr), A = NA(v, 2); if (!A) return null;
    return { t: "num", q: `Số liệu gốc về ${nm(w.cx)} của ${N} ${obj(w.cx)}: ${w.xs.join("; ")}. Ghép thành các nhóm $${IV(w.u[0], w.u[1])}$, $${IV(w.u[1], w.u[2])}$, …, $${IV(w.u[w.u.length - 2], w.u[w.u.length - 1])}$. Tính độ chênh lệch (giá trị tuyệt đối) giữa khoảng tứ phân vị của mẫu ghép nhóm và của mẫu gốc (làm tròn kết quả đến hàng phần trăm).`, a: A.a,
      gy: `Mẫu gốc: sắp xếp rồi lấy trung vị của nửa dưới, nửa trên. Mẫu ghép nhóm: đếm tần số rồi dùng công thức nội suy.`, c: { k: "rawDQ", u: w.u, xs: w.xs },
      lg: LG(`Tính riêng hai khoảng tứ phân vị rồi so sánh.`, [
        S(`Mẫu gốc: $Q_1 = ${DX(o.q1)}$, $Q_3 = ${DX(o.q3)}$, $\\Delta_Q = ${DX(Dr)}$.`, `Mẫu gốc (lớp 10): sắp xếp tăng dần; $Q_2$ là trung vị; $Q_1$, $Q_3$ là trung vị của nửa dưới, nửa trên (không tính $Q_2$ nếu $n$ lẻ).`, `Sắp xếp ${N} số liệu.`,
          [`Dãy tăng dần: ${o.s.join("; ")}.`, `Nửa dưới gồm ${Math.floor(N / 2)} số đầu: $Q_1 = ${DX(o.q1)}$; nửa trên gồm ${Math.floor(N / 2)} số cuối: $Q_3 = ${DX(o.q3)}$.`]),
        S(`Bảng ghép nhóm có tần số ${w.f.join("; ")}.`, `Đếm số liệu thuộc mỗi nhóm $[a; b)$.`, `Mỗi số $x$ thuộc nhóm có $a \\le x < b$.`, w.f.map((x, i) => `$${IV(w.u[i], w.u[i + 1])}$: ${x} số liệu.`)),
        stQ(d, 1, 4), stQ(d, 3, 4), S(`$|\\Delta_Q^{\\text{ghép}} - \\Delta_Q^{\\text{gốc}}| ${AX(v, 2)}$.`, `Lấy giá trị tuyệt đối của hiệu.`, `$\\Delta_Q^{\\text{ghép}} \\approx ${DX(rnd(Dg, 4))}$.`, [`$|${DX(rnd(Dg, 4))} - ${DX(Dr)}| ${AX(v, 2)}$.`])],
        `Độ chênh lệch $\\approx ${DX(rnd(v, 2))}$.`) };
  });
  add(10, BT, "Độ lệch chuẩn của mẫu ghép nhóm lập từ số liệu gốc", D10(5) + " (Phần III, Câu 6)", r => {
    const N = R(r, 16, 20), w = mkRaw(r, N), d = ST(w.u, w.f); d.cx = w.cx; d.h = w.h; const A = NA(d.sd); if (!A) return null;
    return { t: "num", q: `Số liệu gốc về ${nm(w.cx)} của ${N} ${obj(w.cx)}: ${w.xs.join("; ")}. Ghép thành các nhóm $${IV(w.u[0], w.u[1])}$, $${IV(w.u[1], w.u[2])}$, …, $${IV(w.u[w.u.length - 2], w.u[w.u.length - 1])}$. Tính độ lệch chuẩn của mẫu số liệu ghép nhóm (làm tròn kết quả đến ${A.w}).`, a: A.a,
      gy: `Đếm tần số từng nhóm (chú ý đầu mút phải không thuộc nhóm), rồi tính như bình thường.`, c: { k: "rawSD", u: w.u, xs: w.xs },
      lg: LG(`Lập bảng tần số ghép nhóm từ số liệu gốc.`, [S(`Tần số: ${w.f.join("; ")} ($n = ${N}$).`, `Nhóm $[a; b)$ gồm các giá trị $a \\le x < b$.`, `Đếm lần lượt.`, w.f.map((x, i) => `$${IV(w.u[i], w.u[i + 1])}$: ${x}.`)), stMean(d, 4), stVar(d, 4), stSd(d, A.g)],
      `$s ${A.tx}$ (${w.cx.dv}).`) };
  });
  add(10, B9, "Tìm tần số để hai mẫu có cùng khoảng tứ phân vị", SG9, r => {
    const d = mk(r, { k: 5, pool: INT }), f2 = gF(r, 5, 2, 14), e = ST(d.u, f2), j = R(r, 0, 4); if (!Qok(d) || !Qok(e)) return null; const tg = DQF(e), cand = [];
    for (let t = 1; t < 150; t++) { const f = d.f.slice(); f[j] = t; const g = DQF(ST(d.u, f)); if (g[0] === tg[0] && g[1] === tg[1]) cand.push(t); } if (cand.length !== 1) return null; const x = cand[0]; const [X, Y] = two(r);
    const fA = d.f.slice(); fA[j] = x; const dA = ST(d.u, fA); dA.cx = d.cx; const fv = fA.map((v, t) => t === j ? "x" : v);
    return { t: "num", q: `Bảng sau cho ${nm(d.cx)} (ghép nhóm) của lớp ${X} và lớp ${Y}, $x$ nguyên dương. Tìm $x$ để khoảng tứ phân vị của hai lớp bằng nhau.`, a: String(x),
      fig: TB(d, { ser: [{ lab: "Lớp " + X, v: fv }, { lab: "Lớp " + Y, v: f2 }] }), gy: `Tính $\\Delta_Q$ của lớp ${Y} trước; với lớp ${X}, xét từng khả năng nhóm chứa $Q_1$, $Q_3$ theo $x$.`, c: { k: "eqDQ", u: d.u, fA, f2, j },
      lg: LG(`$\\Delta_Q$ lớp ${Y} là một số cụ thể; $\\Delta_Q$ lớp ${X} là hàm của $x$.`, [
        S(`Lớp ${Y}: $\\Delta_Q = ${FX(QF(e, 3))} - ${FX(QF(e, 1))} = ${FX(tg)}$.`, `$Q = a_p + \\frac{pos - C}{m_p}h$.`, `$n = ${e.n}$; tần số tích luỹ: ${e.cf.join("; ")}.`, [`$Q_1 = ${FX(QF(e, 1))}$ (nhóm $${IV(QQ(e, 1).lo, QQ(e, 1).hi)}$), $Q_3 = ${FX(QF(e, 3))}$ (nhóm $${IV(QQ(e, 3).lo, QQ(e, 3).hi)}$).`]),
        S(`Lớp ${X} với $x = ${x}$: $Q_1 = ${FX(QF(dA, 1))}$, $Q_3 = ${FX(QF(dA, 3))}$, $\\Delta_Q = ${FX(DQF(dA))}$.`, `Như trên.`, `Lập $\\Delta_Q(x)$ theo từng khoảng giá trị của $x$ (mỗi khoảng ứng với một cặp nhóm chứa $Q_1$, $Q_3$) và giải phương trình $\\Delta_Q(x) = ${FX(tg)}$.`,
          [`Chỉ có nghiệm nguyên dương $x = ${x}$ (với $n = ${dA.n}$).`, `Kiểm tra: $\\Delta_Q = ${FX(DQF(dA))}$ – khớp.`])],
        `$x = ${x}$.`) };
  });
  add(10, B10, "Tìm số nhóm khi các nhóm có cùng tần số", SG10, r => {
    const h = P(r, [2, 3, 4, 5, 6, 10]), k = R(r, 3, 10), m = R(r, 2, 9), V = FR(h * h * (k * k - 1), 12), cx = P(r, CTX);
    const o = { a: M(String(k)), d: uniq(k, [k + 1, k - 1, k + 2, k - 2].map(String)).filter(z => +z >= 2).slice(0, 3).map(M) };
    return { t: "mc", q: `Mẫu số liệu ghép nhóm về ${nm(cx)} gồm $k$ nhóm liên tiếp có cùng độ dài $${h}$, mỗi nhóm đều có tần số $${m}$. Biết phương sai của mẫu bằng $${FX(V)}$. Số nhóm $k$ là`, ...o,
      gy: `Các giá trị đại diện cách đều nhau $h$, cùng tần số: $s^2 = \\dfrac{h^2(k^2 - 1)}{12}$.`, c: { k: "uniK", h, m, V: V[0] / V[1] },
      lg: LG(`Tần số bằng nhau thì không phụ thuộc $m$; các giá trị đại diện là cấp số cộng công sai $h$.`, [
        S(`$s^2 = \\dfrac{h^2(k^2 - 1)}{12}$.`, `Với $k$ giá trị cách đều $h$, cùng tần số: $\\bar x$ là trung điểm; $\\frac{1}{k}\\sum (x_i - \\bar x)^2 = \\dfrac{h^2(k^2 - 1)}{12}$ (dùng $1^2 + 2^2 + \\dots$).`, `Tần số $m$ ở tử và mẫu triệt tiêu.`, [`$s^2 = \\dfrac{m\\sum (x_i - \\bar x)^2}{mk} = \\dfrac{h^2(k^2 - 1)}{12}$.`]),
        S(`$\\dfrac{${h * h}(k^2 - 1)}{12} = ${FX(V)}$ nên $k^2 = ${k * k}$, $k = ${k}$.`, `Giải phương trình.`, `Nhân hai vế với $\\frac{12}{${h * h}}$.`, [`$k^2 - 1 = ${FX(V)}\\cdot\\dfrac{12}{${h * h}} = ${k * k - 1}$.`, `$k^2 = ${k * k}$, $k = ${k}$ (vì $k > 0$).`], `Kiểm tra lại: $k = ${k}$ nhóm, giá trị đại diện cách nhau ${h}; tính trực tiếp được đúng $${FX(V)}$.`)],
        `Chọn $k = ${k}$.`) };
  });
  const SYM = (a, k, nmH) => Array.from({ length: k }, (_, i) => `[${a}${i ? "+" + (i > 1 ? i : "") + nmH : ""}; ${a}+${i + 1 > 1 ? i + 1 : ""}${nmH})`);
  add(10, B9, "Tìm độ dài nhóm khi biết khoảng tứ phân vị", SG9, r => {
    const k = 5, f = gF(r, k, 2, 14), h = R(r, 2, 10), a = P(r, [10, 20, 30, 40]), d = ST(Array.from({ length: k + 1 }, (_, i) => a + i * h), f); if (!Qok(d)) return null; const D = DQF(Object.assign(d, { cx: CTX[0] })), cx = P(r, CTX);
    const ivs = SYM(a, k, "h");
    return { t: "num", q: `Mẫu số liệu ghép nhóm về ${nm(cx)} có các nhóm cùng độ dài $h$ (bảng). Biết khoảng tứ phân vị của mẫu bằng $${FX(D)}$. Tìm $h$.`, a: String(h), fig: TBL("Nhóm", ivs, [{ lab: cx.doi, v: f }]),
      gy: `Mọi đầu mút có dạng $${a} + ih$ nên $Q_1$, $Q_3$ đều có dạng $${a} + (\\ldots)h$, còn $\\Delta_Q = (\\ldots)\\cdot h$.`, c: { k: "hDQ", a, f, D: D[0] / D[1] },
      lg: LG(`$\\Delta_Q$ tỉ lệ thuận với $h$; tính hệ số tỉ lệ bằng tần số tích luỹ.`, [
        S(`$Q_1 = ${a} + ${FX(FR(QF(d, 1)[0] - a * QF(d, 1)[1], QF(d, 1)[1] * h))}h$, $Q_3 = ${a} + ${FX(FR(QF(d, 3)[0] - a * QF(d, 3)[1], QF(d, 3)[1] * h))}h$.`, `$Q = a_p + \\dfrac{pos - C}{m_p}\\cdot h$.`, `$n = ${d.n}$; tần số tích luỹ: ${d.cf.join("; ")}.`,
          [`$\\frac n4 = ${DX(d.n / 4)}$: nhóm thứ ${QQ(d, 1).i + 1}, $Q_1 = ${a} + ${QQ(d, 1).i}h + \\dfrac{${DX(QQ(d, 1).pos)} - ${QQ(d, 1).C}}{${QQ(d, 1).m}}h$.`, `$\\frac{3n}{4} = ${DX(3 * d.n / 4)}$: nhóm thứ ${QQ(d, 3).i + 1}, $Q_3 = ${a} + ${QQ(d, 3).i}h + \\dfrac{${DX(QQ(d, 3).pos)} - ${QQ(d, 3).C}}{${QQ(d, 3).m}}h$.`]),
        S(`$\\Delta_Q = ${FX(FR(D[0], D[1] * h))}h = ${FX(D)}$ nên $h = ${h}$.`, `Giải phương trình bậc nhất.`, `Lấy hiệu rồi chia.`, [`$h = ${FX(D)} : ${FX(FR(D[0], D[1] * h))} = ${h}$.`])],
        `$h = ${h}$.`) };
  });
  add(10, B10, "Tìm độ dài nhóm khi biết phương sai", SG10, r => {
    const k = R(r, 4, 5), f = gF(r, k, 2, 12), h = R(r, 2, 10), a = P(r, [10, 20, 50]), d = ST(Array.from({ length: k + 1 }, (_, i) => a + i * h), f), V = VF(d), cx = P(r, CTX), ivs = SYM(a, k, "h"), d1 = ST(Array.from({ length: k + 1 }, (_, i) => i), f), V1 = VF(d1);
    return { t: "num", q: `Mẫu số liệu ghép nhóm về ${nm(cx)} có các nhóm cùng độ dài $h$ (bảng). Biết phương sai của mẫu bằng $${FX(V)}$. Tìm $h$.`, a: String(h), fig: TBL("Nhóm", ivs, [{ lab: cx.doi, v: f }]),
      gy: `Phương sai tỉ lệ với $h^2$: tính phương sai khi $h = 1$ rồi so sánh.`, c: { k: "hVar", a, f, V: V[0] / V[1] },
      lg: LG(`Giá trị đại diện là $${a} + \\frac{h}{2}, ${a} + \\frac{3h}{2}, \\dots$ – tức $y = ${a} + h\\cdot t$ với $t = \\frac12, \\frac32, \\dots$; do đó $s^2 = h^2 s_t^2$.`, [
        S(`Với $t_i = i - \\frac12$: $s_t^2 = ${FX(V1)}$.`, `$s^2 = \\frac{1}{n}\\sum m_it_i^2 - \\bar t^2$.`, `$t_i = 0{,}5;\\ 1{,}5;\\ \\dots$; tần số ${f.join("; ")}; $n = ${d.n}$.`, [`$\\sum m_it_i = ${DX(d1.S1)}$, $\\sum m_it_i^2 = ${DX(d1.S2)}$.`, `$s_t^2 = \\dfrac{${DX(d1.S2)}}{${d.n}} - \\left(\\dfrac{${DX(d1.S1)}}{${d.n}}\\right)^2 = ${FX(V1)}$.`]),
        S(`$h^2\\cdot ${FX(V1)} = ${FX(V)}$ nên $h^2 = ${h * h}$, $h = ${h}$.`, `$y = a + ht$ thì $s_y^2 = h^2 s_t^2$.`, `Chia hai vế.`, [`$h^2 = ${FX(V)} : ${FX(V1)} = ${h * h}$.`, `$h = ${h}$ (vì $h > 0$).`])],
        `$h = ${h}$.`) };
  });
  add(10, B10, "Tìm đầu mút đầu tiên khi biết số trung bình", SG10, r => {
    const k = R(r, 4, 5), f = gF(r, k, 2, 12), h = P(r, [2, 4, 5, 10]), a = R(r, 10, 60), d = ST(Array.from({ length: k + 1 }, (_, i) => a + i * h), f); if (!ex(d.mean, 2)) return null; const cx = P(r, CTX);
    const ivs = Array.from({ length: k }, (_, i) => `[a${i ? "+" + i * h : ""}; a+${(i + 1) * h})`), off = cl(d.mean - a);
    return { t: "num", q: `Mẫu số liệu ghép nhóm về ${nm(cx)} có các nhóm như bảng ($a$ là số thực). Biết số trung bình của mẫu bằng $${DX(d.mean)}$. Tìm $a$.`, a: String(a), fig: TBL("Nhóm", ivs, [{ lab: cx.doi, v: f }]),
      gy: `Giá trị đại diện là $a + ${DX(h / 2)}$, $a + ${DX(1.5 * h)}$, …; số trung bình $= a + (\\ldots)$.`, c: { k: "aMean", h, f, mean: d.mean },
      lg: LG(`Tách $a$ ra khỏi số trung bình.`, [
        S(`$\\bar x = a + \\dfrac{${f.map((m, i) => `${m}\\cdot ${DX(cl(h * (i + 0.5)))}`).join(" + ")}}{${d.n}} = a + ${DX(off)}$.`, `$\\bar x = \\frac{1}{n}\\sum m_ix_i$ với $x_i = a + ${DX(h / 2)} + (i - 1)\\cdot ${h}$.`, `Mỗi $x_i$ có dạng $a + c_i$; tổng các $m_ia$ bằng $na$.`,
          [`$\\sum m_ix_i = ${d.n}a + ${DX(cl(off * d.n))}$.`, `$\\bar x = a + \\dfrac{${DX(cl(off * d.n))}}{${d.n}} = a + ${DX(off)}$.`]),
        S(`$a = ${DX(d.mean)} - ${DX(off)} = ${a}$.`, `Giải phương trình bậc nhất.`, `Chuyển vế.`, [`$a + ${DX(off)} = ${DX(d.mean)}$ nên $a = ${a}$.`])],
        `$a = ${a}$.`) };
  });
  add(10, B10, "Độ lệch chuẩn chung khi một lớp cho bằng bảng, một lớp cho bằng số đặc trưng", SG10 + " (Bài tập cuối chương)", r => {
    const d = mk(r, { k: [4, 5], pool: HS }), n2 = R(r, 15, 40), m2 = cl(Math.round(d.mean) + R(r, -4, 4)), v2 = R(r, 4, 40), N = d.n + n2, S1 = d.S1 + n2 * m2, S2 = d.S2 + n2 * (v2 + m2 * m2), V = S2 / N - (S1 / N) * (S1 / N), A = NA(Math.sqrt(V)); if (!A) return null; const [X, Y] = two(r);
    return { t: "num", q: `Bảng sau cho ${nm(d.cx)} (ghép nhóm) của lớp ${X}. Lớp ${Y} có ${n2} học sinh, với số trung bình $${DX(m2)}$ và phương sai $${v2}$ (cùng cách ghép nhóm). Tính độ lệch chuẩn của mẫu gồm cả hai lớp (làm tròn kết quả đến ${A.w}).`, a: A.a, fig: TB(d),
      gy: `Đưa cả hai lớp về hai tổng $\\sum m_ix_i$ và $\\sum m_ix_i^2$ rồi cộng.`, c: CD(d, { k: "mixPool", n2, m2, v2 }),
      lg: LG(`Gộp qua tổng: lớp ${X} tính từ bảng, lớp ${Y} từ $n\\bar x$ và $n(s^2 + \\bar x^2)$.`, [
        S(`Lớp ${X}: $n = ${d.n}$, $\\sum m_ix_i = ${DX(d.S1)}$, $\\sum m_ix_i^2 = ${DX(d.S2)}$.`, `Tính từ bảng với giá trị đại diện.`, `Giá trị đại diện ${xsTxt(d)}.`, [`$\\sum m_ix_i = ${sfx(d)} = ${DX(d.S1)}$.`, `$\\sum m_ix_i^2 = ${DX(d.S2)}$.`]),
        S(`Lớp ${Y}: $\\sum = ${DX(cl(n2 * m2))}$, $\\sum x^2 = ${DX(cl(n2 * (v2 + m2 * m2)))}$.`, `$\\sum x = n\\bar x$; $\\sum x^2 = n(s^2 + \\bar x^2)$.`, `Thay $n = ${n2}$, $\\bar x = ${DX(m2)}$, $s^2 = ${v2}$.`, [`$${n2}\\cdot ${DX(m2)} = ${DX(cl(n2 * m2))}$.`, `$${n2}(${v2} + ${DX(cl(m2 * m2))}) = ${DX(cl(n2 * (v2 + m2 * m2)))}$.`]),
        S(`$s^2 = \\dfrac{${DX(cl(S2))}}{${N}} - \\left(\\dfrac{${DX(cl(S1))}}{${N}}\\right)^2 \\approx ${DX(rnd(V, 4))}$, $s ${AX(Math.sqrt(V), A.g)}$.`, `$s^2 = \\frac{1}{n}\\sum x^2 - \\bar x^2$; $s = \\sqrt{s^2}$.`, `Cộng hai tổng, $n = ${N}$.`, [`$\\sum x = ${DX(cl(S1))}$, $\\sum x^2 = ${DX(cl(S2))}$.`, `$s ${AX(Math.sqrt(V), A.g)}$.`])],
        `$s ${A.tx}$.`) };
  });
  add(10, B9, "Khoảng tứ phân vị sau khi bổ sung số liệu", SG9, r => {
    const d = mk(r, { k: [5, 6] }), j = R(r, 0, d.k - 1), t = R(r, 2, 8), v = cl(d.c[j]), f = d.f.slice(); f[j] += t; const e = ST(d.u, f); e.cx = d.cx; e.h = d.h; if (!Qok(e)) return null; const D = QQ(e, 3).v - QQ(e, 1).v, A = NA(D); if (!A) return null;
    return { t: "num", q: `Cho mẫu số liệu ghép nhóm về ${d.cx.ds(d.n)} như bảng sau. Bổ sung thêm ${t} số liệu đều bằng $${DX(v)}$ (vẫn ghép theo các nhóm cũ). Tính khoảng tứ phân vị của mẫu mới (làm tròn kết quả đến ${A.w}).`, a: A.a, fig: TB(d),
      gy: `$${DX(v)}$ thuộc nhóm $${IV(d.u[j], d.u[j + 1])}$: tăng tần số nhóm này thêm ${t}, rồi tính lại.`, c: CD(d, { k: "addDQ", j, t, v }),
      lg: LG(`Cập nhật bảng rồi tính $\\Delta_Q$ với cỡ mẫu mới.`, [S(`Nhóm $${IV(d.u[j], d.u[j + 1])}$ có tần số mới $${d.f[j]} + ${t} = ${f[j]}$; $n = ${e.n}$.`, `Số liệu $x$ thuộc nhóm $[a; b)$ khi $a \\le x < b$.`, `$${DX(d.u[j])} \\le ${DX(v)} < ${DX(d.u[j + 1])}$.`, [`Tần số mới: ${f.join("; ")}.`]),
        stQ(e, 1, 4), stQ(e, 3, 4), stDQ(e, A.g)], `$\\Delta_Q ${A.tx}$ (${d.cx.dv}).`) };
  });
  /* ======================= CẢNH GIỚI 10 – VẬN DỤNG CAO (2) ======================= */
  add(10, B10, "Chuyển số liệu giữa hai nhóm để đạt số trung bình mong muốn", SG10, r => {
    const d = mk(r, { k: 5, lo: 4, hi: 14 }), [i, j] = SH(r, [0, 1, 2, 3, 4]).slice(0, 2), t = R(r, 1, Math.min(6, d.f[i] - 1)); if (t < 1) return null; const f = d.f.slice(); f[i] -= t; f[j] += t; const e = ST(d.u, f); if (!ex(e.mean, 2) || !ex(d.mean, 2)) return null;
    const o = { a: M(String(t)), d: uniq(t, [t + 1, t - 1, t + 2, 2 * t, t + 3].map(String)).filter(z => +z > 0 && +z <= d.f[i]).slice(0, 3).map(M) }; if (o.d.length < 3) return null;
    return { t: "mc", q: `Cho mẫu số liệu ghép nhóm về ${d.cx.ds(d.n)} như bảng sau (số trung bình $${DX(d.mean)}$). Phát hiện có $t$ số liệu bị xếp nhầm vào nhóm $${IV(d.u[i], d.u[i + 1])}$, thực ra thuộc nhóm $${IV(d.u[j], d.u[j + 1])}$. Sau khi sửa, số trung bình là $${DX(e.mean)}$. Giá trị của $t$ là`, ...o, fig: TB(d),
      gy: `Cỡ mẫu không đổi; mỗi số liệu chuyển làm tổng $\\sum m_ix_i$ thay đổi $x_j - x_i$.`, c: CD(d, { k: "moveT", i, j, M2: e.mean }),
      lg: LG(`Theo dõi tổng $\\sum m_ix_i = n\\bar x$.`, [
        S(`Tổng thay đổi: $${d.n}(${DX(e.mean)} - ${DX(d.mean)}) = ${DX(cl(d.n * (e.mean - d.mean)))}$.`, `$\\sum m_ix_i = n\\bar x$.`, `$n = ${d.n}$ không đổi.`, [`Trước: $${d.n}\\cdot ${DX(d.mean)} = ${DX(d.S1)}$; sau: $${d.n}\\cdot ${DX(e.mean)} = ${DX(e.S1)}$.`]),
        S(`$t(${DX(d.c[j])} - ${DX(d.c[i])}) = ${DX(cl(e.S1 - d.S1))}$ nên $t = ${t}$.`, `Chuyển một số liệu từ nhóm có giá trị đại diện $x_i$ sang nhóm có $x_j$ thì tổng tăng $x_j - x_i$.`, `$x_i = ${DX(d.c[i])}$, $x_j = ${DX(d.c[j])}$.`, [`$t\\cdot ${DX(cl(d.c[j] - d.c[i]))} = ${DX(cl(e.S1 - d.S1))}$.`, `$t = ${t}$.`])],
        `Chọn $t = ${t}$.`) };
  });
  add(10, B10, "Chênh lệch độ lệch chuẩn lợi nhuận của hai quỹ", SG10 + " (Ví dụ đầu tư)", r => {
    const [d, e] = D2(r, { cx: PCX, k: 5 }), v = Math.abs(d.sd - e.sd), A = NA(v, 2); if (!A || v < 0.05) return null;
    return { t: "num", q: `Lợi nhuận hằng tháng (%) của quỹ A trong ${d.n} tháng và của quỹ B trong ${e.n} tháng được ghép nhóm như bảng. Tính $|s_A - s_B|$, với $s_A$, $s_B$ là độ lệch chuẩn của hai mẫu (làm tròn kết quả đến hàng phần trăm).`, a: A.a,
      fig: TB(d, { ser: [{ lab: "Số tháng (A)", v: d.f }, { lab: "Số tháng (B)", v: e.f }] }), gy: `Tính hai độ lệch chuẩn (giá trị đại diện có thể âm) rồi trừ.`, c: { k: "difSD", u: d.u, f: d.f, f2: e.f },
      lg: LG(`Tính riêng từng quỹ.`, [
        S(`$s_A \\approx ${DX(rnd(d.sd, 4))}$.`, `$s = \\sqrt{\\frac{1}{n}\\sum m_ix_i^2 - \\bar x^2}$.`, `Giá trị đại diện ${xsTxt(d)}.`, [`$n_A = ${d.n}$, $\\sum m_ix_i = ${DX(d.S1)}$, $\\sum m_ix_i^2 = ${DX(d.S2)}$.`, `$s_A^2 \\approx ${DX(rnd(d.v, 4))}$.`]),
        S(`$s_B \\approx ${DX(rnd(e.sd, 4))}$.`, `Như trên.`, `$n_B = ${e.n}$.`, [`$\\sum m_ix_i = ${DX(e.S1)}$, $\\sum m_ix_i^2 = ${DX(e.S2)}$.`, `$s_B^2 \\approx ${DX(rnd(e.v, 4))}$.`]),
        S(`$|s_A - s_B| ${AX(v, 2)}$.`, `Giá trị tuyệt đối của hiệu.`, `Dùng giá trị chưa làm tròn.`, [`$|${DX(rnd(d.sd, 4))} - ${DX(rnd(e.sd, 4))}| ${AX(v, 2)}$.`])],
        `$|s_A - s_B| ${A.tx}$.`) };
  });
  add(10, B9, "Tìm tần số nhóm cuối khi biết tứ phân vị thứ ba", SG9, r => {
    const d = mk(r, { k: [5, 6], pool: INT }), q = QQ(d, 3); if (!q.ok || q.i >= d.k - 1) return null; const j = d.k - 1, x = d.f[j], f3 = QF(d, 3); const cand = [];
    for (let t = 1; t < 300; t++) { const f = d.f.slice(); f[j] = t; const e = ST(d.u, f), w = QQ(e, 3); if (w.ok) { const g = QF(e, 3); if (g[0] === f3[0] && g[1] === f3[1]) cand.push(t); } } if (cand.length !== 1) return null; const fv = d.f.map((v, t) => t === j ? "x" : v);
    return { t: "num", q: `Cho mẫu số liệu ghép nhóm về ${nm(d.cx)} như bảng sau, $x$ nguyên dương. Biết tứ phân vị thứ ba của mẫu là $Q_3 = ${FX(f3)}$. Tìm $x$.`, a: String(x), fig: TB(d, { fv }),
      gy: `$Q_3 = ${FX(f3)}$ cho biết nhóm chứa $Q_3$; $x$ chỉ làm thay đổi $n$ (và $\\frac{3n}{4}$).`, c: CD(d, { k: "solveQ3", Q3: f3[0] / f3[1] }),
      lg: LG(`Nhóm chứa $Q_3$ đọc từ giá trị đã cho; lập phương trình theo $n = ${d.n - x} + x$.`, [
        S(`$${DX(q.lo)} \\le ${FX(f3)} < ${DX(q.hi)}$ nên nhóm chứa $Q_3$ là $${IV(q.lo, q.hi)}$ ($C = ${q.C}$, $m_p = ${q.m}$).`, `$Q_3 = a_p + \\dfrac{\\frac{3n}{4} - C}{m_p}(a_{p+1} - a_p)$.`, `$x$ thuộc nhóm cuối nên không làm đổi $C$ và $m_p$.`, [`$${FX(f3)} = ${q.lo} + \\dfrac{\\frac{3(${d.n - x} + x)}{4} - ${q.C}}{${q.m}}\\cdot ${q.h}$.`]),
        S(`Giải được $n = ${d.n}$, $x = ${x}$.`, `Giải phương trình bậc nhất.`, `Tìm $\\frac{3n}{4}$ trước.`, [`$\\dfrac{3n}{4} = ${q.C} + \\dfrac{(${FX(f3)} - ${q.lo})\\cdot ${q.m}}{${q.h}} = ${DX(q.pos)}$.`, `$n = ${d.n}$, $x = ${d.n} - ${d.n - x} = ${x}$.`], `Kiểm tra lại: tần số tích luỹ trước nhóm chứa $Q_3$ là $${q.C} < ${DX(q.pos)}$.`)],
        `$x = ${x}$.`) };
  });
  add(10, BT, "Biến đổi y = ax + b với a âm: tứ phân vị và độ lệch chuẩn (đúng – sai)", SG9 + "; " + SG10, r => {
    const q1 = cl(R(r, 200, 500) / 10), q3 = cl(q1 + R(r, 30, 150) / 10), s = cl(R(r, 20, 90) / 10), a = P(r, [-2, -3, -0.5, 2, 3]), b = R(r, 10, 100), ty = R(r, 0, 3);
    const st = [`$Q_1$ của mẫu mới bằng $${DX(cl(a * q1 + b))}$`, `$Q_1$ của mẫu mới bằng $${DX(cl(a * q3 + b))}$`, `Độ lệch chuẩn của mẫu mới bằng $${DX(cl(a * s))}$`, `Khoảng tứ phân vị của mẫu mới bằng $${DX(cl(Math.abs(a) * (q3 - q1)))}$`][ty];
    const truth = [a > 0, a < 0, a > 0, true][ty];
    return { t: "tf", q: `Mẫu số liệu ghép nhóm có $Q_1 = ${DX(q1)}$, $Q_3 = ${DX(q3)}$ và độ lệch chuẩn $s = ${DX(s)}$. Biến đổi mọi giá trị theo $y = ${DX(a)}x + ${b}$. Khẳng định: "${st}."`, a: truth,
      gy: `Khi $a < 0$ thứ tự số liệu bị đảo: số nhỏ nhất thành lớn nhất. Độ lệch chuẩn luôn không âm.`, c: { k: "tfNeg", q1, q3, s, a, b, ty, st },
      lg: LG(`Xét riêng trường hợp $a ${a > 0 ? "> 0" : "< 0"}$.`, [
        S(a > 0 ? `$a > 0$: thứ tự giữ nguyên nên $Q_1' = aQ_1 + b$, $Q_3' = aQ_3 + b$; $s' = a s$.` : `$a < 0$: thứ tự đảo ngược nên $Q_1' = aQ_3 + b$, $Q_3' = aQ_1 + b$; $s' = |a|s$.`,
          `$y = ax + b$: các đầu mút nhóm biến thành $aa_i + b$${a < 0 ? " (nhóm đầu thành nhóm cuối)" : ""}; $s_y = |a|s_x$; $\\Delta_{Q,y} = |a|\\Delta_{Q,x}$.`, `Thay số.`,
          [`$aQ_1 + b = ${DX(cl(a * q1 + b))}$; $aQ_3 + b = ${DX(cl(a * q3 + b))}$.`, `$Q_1' = ${DX(cl(Math.min(a * q1 + b, a * q3 + b)))}$, $Q_3' = ${DX(cl(Math.max(a * q1 + b, a * q3 + b)))}$.`, `$s' = ${DX(cl(Math.abs(a) * s))}$; $\\Delta_Q' = ${DX(cl(Math.abs(a) * (q3 - q1)))}$.`], a < 0 ? `Lỗi hay gặp: viết $s' = ${DX(cl(a * s))} < 0$ hoặc $Q_1' = aQ_1 + b$ (thực ra đó là $Q_3'$).` : "")],
        `Khẳng định ${truth ? "ĐÚNG" : "SAI"}.`) };
  });
  add(10, B10, "Tìm sĩ số khi biết phương sai chung", SG10 + " (Bài tập cuối chương)", r => {
    const n1 = R(r, 15, 40), m1 = R(r, 50, 75), m2 = m1 + P(r, [-1, 1]) * R(r, 4, 12), v1 = R(r, 10, 50), v2 = R(r, 10, 50), n2 = R(r, 8, 45);
    const Vf = t => (n1 * (v1 + m1 * m1) + t * (v2 + m2 * m2)) / (n1 + t) - Math.pow((n1 * m1 + t * m2) / (n1 + t), 2), V = Vf(n2); if (!ex(V, 2)) return null; const sols = []; for (let t = 1; t <= 1000; t++) if (Math.abs(Vf(t) - V) < 1e-7) sols.push(t); if (sols.length !== 1) return null; const [X, Y] = two(r);
    const o = { a: M(String(n2)), d: uniq(n2, [n2 + 1, n2 - 1, n2 + 2, n1, n2 + 5].map(String)).filter(z => +z > 0).slice(0, 3).map(M) };
    return { t: "mc", q: `Lớp ${X} có ${n1} học sinh, điểm trung bình ${m1}, phương sai ${v1}; lớp ${Y} có điểm trung bình ${m2}, phương sai ${v2}. Phương sai điểm của cả hai lớp là $${DX(V)}$. Sĩ số lớp ${Y} là`, ...o,
      gy: `Viết phương sai chung theo $n_2$ (qua $\\sum x$, $\\sum x^2$), thử các phương án.`, c: { k: "n2fromV", n1, m1, v1, m2, v2, V: cl(V) },
      lg: LG(`Phương sai chung là hàm của $n_2$; thay từng phương án (hoặc giải phương trình).`, [
        S(`$s^2(n_2) = \\dfrac{${n1 * (v1 + m1 * m1)} + ${v2 + m2 * m2}n_2}{${n1} + n_2} - \\left(\\dfrac{${n1 * m1} + ${m2}n_2}{${n1} + n_2}\\right)^2$.`, `$\\sum x = n\\bar x$; $\\sum x^2 = n(s^2 + \\bar x^2)$; $s^2 = \\frac{1}{n}\\sum x^2 - \\bar x^2$.`, `Lớp ${X}: $\\sum x = ${n1 * m1}$, $\\sum x^2 = ${n1 * (v1 + m1 * m1)}$; lớp ${Y}: $\\sum x = ${m2}n_2$, $\\sum x^2 = ${v2 + m2 * m2}n_2$.`, [`Lập biểu thức như trên.`]),
        S(`$s^2(${n2}) = ${DX(V)}$; các giá trị khác không thoả.`, `Thử nghiệm.`, `Thay $n_2 = ${n2}$.`, [`$\\sum x = ${n1 * m1 + n2 * m2}$, $\\sum x^2 = ${n1 * (v1 + m1 * m1) + n2 * (v2 + m2 * m2)}$, $n = ${n1 + n2}$.`, `$s^2 = ${DX(V)}$ – khớp. Phương trình $s^2(n_2) = ${DX(V)}$ chỉ có một nghiệm nguyên dương.`])],
        `Chọn $${n2}$.`) };
  });
  add(10, B9, "So sánh khoảng tứ phân vị của bốn lớp (sắp xếp)", DC + " (Phần II)", r => {
    const cls = SH(r, LOPS).slice(0, 4), d = mk(r, { k: 5, pool: HS }), fs = [d.f, gF(r, 5, 2, 14), gF(r, 5, 2, 14), gF(r, 5, 2, 14)], ds = fs.map(f => ST(d.u, f)); if (!ds.every(Qok)) return null;
    const L = cls.map((x, i) => ({ nm: x, D: QQ(ds[i], 3).v - QQ(ds[i], 1).v, e: ds[i] })), srt = L.slice().sort((a, b) => a.D - b.D); for (let i = 1; i < 4; i++) if (srt[i].D - srt[i - 1].D < 0.05) return null;
    return { t: "order", q: `Bảng sau cho ${nm(d.cx)} (ghép nhóm) của học sinh bốn lớp. Sắp xếp các lớp theo mức độ đồng đều (dựa vào khoảng tứ phân vị) giảm dần.`, items: srt.map(x => "Lớp " + x.nm),
      fig: TB(d, { ser: L.map(x => ({ lab: x.nm, v: x.e.f })), ngang: false }), gy: `Đồng đều giảm dần nghĩa là $\\Delta_Q$ tăng dần.`, c: { k: "ord4DQ", u: d.u, fs: L.map(x => x.e.f), names: cls },
      lg: LG(`Tính $\\Delta_Q$ của từng lớp; $\\Delta_Q$ nhỏ thì đồng đều hơn.`, [...L.map(x => S(`Lớp ${x.nm}: $\\Delta_Q \\approx ${DX(rnd(x.D, 3))}$.`, `$\\Delta_Q = Q_3 - Q_1$.`, `$n = ${x.e.n}$; tần số tích luỹ ${x.e.cf.join("; ")}.`,
        [`$Q_1 \\approx ${DX(rnd(QQ(x.e, 1).v, 3))}$ (nhóm $${IV(QQ(x.e, 1).lo, QQ(x.e, 1).hi)}$), $Q_3 \\approx ${DX(rnd(QQ(x.e, 3).v, 3))}$ (nhóm $${IV(QQ(x.e, 3).lo, QQ(x.e, 3).hi)}$).`])),
        S(`$\\Delta_Q$ tăng dần: ${srt.map(x => x.nm).join(", ")}.`, `Đồng đều giảm dần tương ứng $\\Delta_Q$ tăng dần.`, `Xếp.`, [srt.map(x => DX(rnd(x.D, 3))).map(M).join(" < ") + "."])],
        `Thứ tự: ${srt.map(x => "Lớp " + x.nm).join(" → ")}.`) };
  });
  add(10, B9, "Tìm hai tần số khi biết cỡ mẫu và tứ phân vị thứ nhất (kéo thả)", SG9, r => {
    const d = mk(r, { k: 5, pool: INT }), q = QQ(d, 1); if (!q.ok || q.i < 1 || q.i > 3) return null; const i = q.i - 1, j = q.i + 1, x = d.f[i], y = d.f[j], T = x + y, f1 = QF(d, 1); if (x === y) return null;
    let sol = 0; for (let a = 1; a < T; a++) { const f = d.f.slice(); f[i] = a; f[j] = T - a; const e = ST(d.u, f), w = QQ(e, 1); if (w.ok) { const g = QF(e, 1); if (g[0] === f1[0] && g[1] === f1[1]) sol++; } } if (sol !== 1) return null;
    const fv = d.f.map((v, t) => t === i ? "x" : t === j ? "y" : v), ex2 = uniq("", [x + 1, y + 1, x - 1, T].map(String)).filter(z => z !== String(x) && z !== String(y) && +z > 0).slice(0, 2);
    return { t: "fill", q: `Cho mẫu số liệu ghép nhóm về ${nm(d.cx)} như bảng sau, có cỡ mẫu $${d.n}$ và $Q_1 = ${FX(f1)}$. Khi đó $x =$ [[1]] và $y =$ [[2]].`, slots: [String(x), String(y)], extra: ex2, fig: TB(d, { fv }),
      gy: `$x + y$ từ cỡ mẫu; $Q_1$ cho biết nhóm chứa $Q_1$, từ đó tính $C$ (chứa $x$).`, c: CD(d, { k: "fillXYq1", i, j }),
      lg: LG(`Cỡ mẫu biết trước nên $\\frac n4 = ${DX(q.pos)}$ cố định.`, [
        S(`$x + y = ${T}$.`, `$n = \\sum m_i$.`, `Trừ các tần số đã biết.`, [`$x + y = ${d.n} - ${d.n - T} = ${T}$.`]),
        S(`Nhóm chứa $Q_1$ là $${IV(q.lo, q.hi)}$; $${FX(f1)} = ${q.lo} + \\dfrac{${DX(q.pos)} - C}{${q.m}}\\cdot ${q.h}$ nên $C = ${q.C}$.`, `$Q_1 = a_p + \\dfrac{\\frac n4 - C}{m_p}h$.`, `$${q.lo} \\le ${FX(f1)} < ${q.hi}$; $C$ là tổng tần số các nhóm trước, có chứa $x$.`, [`$C = ${DX(q.pos)} - \\dfrac{(${FX(f1)} - ${q.lo})\\cdot ${q.m}}{${q.h}} = ${q.C}$.`, `$x = ${q.C} - ${q.C - x} = ${x}$, $y = ${T} - ${x} = ${y}$.`])],
        `$x = ${x}$, $y = ${y}$.`) };
  });
  add(10, BT, "Tìm tần số để số trung bình bằng trung vị", SG10 + "; " + SG9, r => {
    const d = mk(r, { k: 5, pool: INT }), j = R(r, 0, 4), fv = d.f.map((v, t) => t === j ? "x" : v); const sols = [];
    for (let t = 1; t <= 200; t++) { const f = d.f.slice(); f[j] = t; const e = ST(d.u, f), q = QQ(e, 2); const c2 = e.c.map(z => Math.round(2 * z)), S1 = f.reduce((s, m, i) => s + m * c2[i], 0); const mF = FR(S1, 2 * e.n), qF = QF(e, 2); if (mF[0] === qF[0] && mF[1] === qF[1]) sols.push(t); }
    if (sols.length !== 1) return null; const x = sols[0], f = d.f.slice(); f[j] = x; const e = ST(d.u, f); e.cx = d.cx; e.h = d.h;
    return { t: "num", q: `Cho mẫu số liệu ghép nhóm về ${nm(d.cx)} như bảng sau, $x$ nguyên dương. Tìm $x$ để số trung bình của mẫu bằng trung vị $Q_2$.`, a: String(x), fig: TB(d, { fv }),
      gy: `Viết $\\bar x$ và $Q_2$ theo $x$ (nhóm chứa $Q_2$ có thể đổi theo $x$), giải phương trình.`, c: { k: "meanEqMed", u: d.u, f: d.f, j },
      lg: LG(`Cả $\\bar x$ và $Q_2$ đều phụ thuộc $x$.`, [
        S(`Với $x = ${x}$: $n = ${e.n}$, $\\bar x = ${FX(QF(e, 2))}$.`, `$\\bar x = \\frac{1}{n}\\sum m_ix_i$.`, `Giá trị đại diện ${xsTxt(e)}.`, [`$\\sum m_ix_i = ${DX(e.S1)}$, $\\bar x = \\dfrac{${DX(e.S1)}}{${e.n}} = ${FX(QF(e, 2))}$.`]),
        S(`$Q_2 = ${DX(QQ(e, 2).lo)} + \\dfrac{${DX(QQ(e, 2).pos)} - ${QQ(e, 2).C}}{${QQ(e, 2).m}}\\cdot ${DX(e.h)} = ${FX(QF(e, 2))}$ – bằng $\\bar x$.`, `$Q_2 = a_p + \\dfrac{\\frac n2 - C}{m_p}h$.`, `Nhóm chứa $Q_2$: $${IV(QQ(e, 2).lo, QQ(e, 2).hi)}$.`, [`Xét các giá trị $x$ khác (lập bảng $\\bar x(x)$ và $Q_2(x)$), phương trình $\\bar x = Q_2$ chỉ có nghiệm nguyên dương $x = ${x}$.`])],
        `$x = ${x}$.`) };
  });
  add(10, B9, "Tìm hai tần số tương đối rồi tính khoảng tứ phân vị", SG9 + "; " + SG10, r => {
    const cx = P(r, CTX), k = 5; let p; do { p = Array.from({ length: k }, () => R(r, 1, 8) * 5); } while (sum(p) !== 100); const [i, j] = SH(r, [0, 1, 2, 3, 4]).slice(0, 2).sort((a, b) => a - b); if (p[i] === p[j]) return null;
    const d = mk(r, { cx, k, f: p }); if (!ex(d.mean, 2) || !Qok(d)) return null; const D = QQ(d, 3).v - QQ(d, 1).v, A = NA(D); if (!A) return null; const fv = p.map((v, t) => t === i ? "a" : t === j ? "b" : v);
    return { t: "num", q: `Bảng sau cho tần số tương đối (%) của mẫu số liệu ghép nhóm về ${nm(cx)}, có số trung bình $${DX(d.mean)}$. Tính khoảng tứ phân vị của mẫu (làm tròn kết quả đến ${A.w}).`, a: A.a, fig: TB(d, { lab: "Tần số tương đối (%)", fv }),
      gy: `Tìm $a$, $b$ (tổng $100\\%$ và số trung bình), rồi tính $Q_1$, $Q_3$ với $n = 100$.`, c: CD(d, { k: "DQab", i, j }),
      lg: LG(`Giải hệ tìm $a$, $b$, rồi tính $\\Delta_Q$.`, [S(`$a = ${p[i]}$, $b = ${p[j]}$.`, `$\\sum p_i = 100$; $\\sum p_ix_i = 100\\bar x$.`, `Giá trị đại diện ${xsTxt(d)}.`, [`$a + b = ${p[i] + p[j]}$.`, `$${DX(d.c[i])}a + ${DX(d.c[j])}b = ${DX(cl(d.S1 - sum(p.map((v, t) => t === i || t === j ? 0 : v * d.c[t]))))}$.`, `Giải hệ: $a = ${p[i]}$, $b = ${p[j]}$.`]),
        stQ(d, 1, 4), stQ(d, 3, 4), stDQ(d, A.g)], `$\\Delta_Q ${A.tx}$ (${cx.dv}).`) };
  });
  add(10, BT, "Kết luận theo khoảng tứ phân vị và theo độ lệch chuẩn", D10(1) + " (Câu 12); " + DC.replace("Phát triển từ ", ""), r => {
    const [X, Y] = two(r), [d, e] = D2(r, { k: 5, pool: HS }); if (!Qok(d) || !Qok(e)) return null; const DA = QQ(d, 3).v - QQ(d, 1).v, DB = QQ(e, 3).v - QQ(e, 1).v; if (Math.abs(DA - DB) < 0.1 || Math.abs(d.sd - e.sd) < 0.02) return null;
    const w1 = DA < DB ? X : Y, w2 = d.sd < e.sd ? X : Y, op = (a, b) => `Theo $\\Delta_Q$: lớp ${a} đồng đều hơn; theo $s$: lớp ${b} đồng đều hơn`, all = [op(X, X), op(X, Y), op(Y, X), op(Y, Y)], ans = op(w1, w2);
    return { t: "mc", q: `Bảng sau cho ${nm(d.cx)} (ghép nhóm) của lớp ${X} và lớp ${Y}. Khẳng định nào đúng?`, a: ans, d: all.filter(z => z !== ans), fig: TB(d, { ser: [{ lab: "Lớp " + X, v: d.f }, { lab: "Lớp " + Y, v: e.f }] }),
      gy: `Tính cả $\\Delta_Q$ và $s$ cho mỗi lớp; hai số đo có thể cho kết luận khác nhau.`, c: { k: "dqVsS", u: d.u, f: d.f, f2: e.f, X, Y },
      lg: LG(`$\\Delta_Q$ chỉ nhìn 50% số liệu ở giữa, $s$ nhìn toàn bộ mẫu – kết luận có thể không trùng nhau.`, [
        S(`$\\Delta_Q$: lớp ${X} $\\approx ${DX(rnd(DA, 3))}$, lớp ${Y} $\\approx ${DX(rnd(DB, 3))}$.`, `$\\Delta_Q = Q_3 - Q_1$.`, `Tính $Q_1$, $Q_3$ từng lớp.`, [`Lớp ${X}: $Q_1 \\approx ${DX(rnd(QQ(d, 1).v, 3))}$, $Q_3 \\approx ${DX(rnd(QQ(d, 3).v, 3))}$.`, `Lớp ${Y}: $Q_1 \\approx ${DX(rnd(QQ(e, 1).v, 3))}$, $Q_3 \\approx ${DX(rnd(QQ(e, 3).v, 3))}$.`]),
        S(`$s$: lớp ${X} $\\approx ${DX(rnd(d.sd, 3))}$, lớp ${Y} $\\approx ${DX(rnd(e.sd, 3))}$.`, `$s = \\sqrt{\\frac{1}{n}\\sum m_ix_i^2 - \\bar x^2}$.`, `Giá trị đại diện ${xsTxt(d)}.`, [`Lớp ${X}: $s^2 \\approx ${DX(rnd(d.v, 4))}$.`, `Lớp ${Y}: $s^2 \\approx ${DX(rnd(e.v, 4))}$.`])],
        `Chọn: ${ans}.`) };
  });
  add(10, B10, "Độ lệch chuẩn khi ghép lại thành các nhóm dài gấp đôi", SG10 + "; " + SGT, r => {
    const d = mk(r, { k: 6, hi: 12 }), u = [d.u[0], d.u[2], d.u[4], d.u[6]], f = [d.f[0] + d.f[1], d.f[2] + d.f[3], d.f[4] + d.f[5]], e = ST(u, f); e.cx = d.cx; const A = NA(e.sd); if (!A) return null;
    return { t: "num", q: `Cho mẫu số liệu ghép nhóm về ${d.cx.ds(d.n)} như bảng sau. Ghép lại hai nhóm liên tiếp thành một (được 3 nhóm, mỗi nhóm dài $${DX(2 * d.h)}$). Tính độ lệch chuẩn của mẫu ghép nhóm mới (làm tròn kết quả đến ${A.w}).`, a: A.a, fig: TB(d),
      gy: `Bảng mới: $${IV(u[0], u[1])}$, $${IV(u[1], u[2])}$, $${IV(u[2], u[3])}$ với tần số là tổng hai nhóm cũ.`, c: CD(d, { k: "coarseSD" }),
      lg: LG(`Lập bảng mới (giá trị đại diện mới là trung điểm nhóm mới) rồi tính.`, [S(`Tần số mới: ${f.join("; ")}.`, `Gộp hai nhóm liền nhau $[a; b)$, $[b; c)$ thành $[a; c)$.`, `Cộng tần số.`, f.map((x, i) => `$${IV(u[i], u[i + 1])}$: $${d.f[2 * i]} + ${d.f[2 * i + 1]} = ${x}$.`)),
        stMean(e, 4), stVar(e, 4), stSd(e, A.g)], `$s ${A.tx}$. (Ghép thô hơn thường làm độ lệch chuẩn thay đổi: mẫu cũ có $s \\approx ${DX(rnd(d.sd, 2))}$.)`) };
  });
  add(10, B10, "Bổ sung số liệu ở hai nhóm để giữ nguyên số trung bình", SG10, r => {
    const d = mk(r, { k: 5, hi: 12 }); if (!ex(d.mean, 2)) return null; const i = d.c.findIndex(x => x < d.mean), lowI = d.c.map((x, t) => t).filter(t => d.c[t] < d.mean), hiI = d.c.map((x, t) => t).filter(t => d.c[t] > d.mean); if (!lowI.length || !hiI.length) return null;
    const a = P(r, lowI), b = P(r, hiI), t = R(r, 1, 8), t2 = t * (d.mean - d.c[a]) / (d.c[b] - d.mean); if (Math.abs(t2 - Math.round(t2)) > 1e-9 || t2 < 1 || t2 > 30) return null; const T2 = Math.round(t2), f = d.f.slice(); f[a] += t; f[b] += T2; const e = ST(d.u, f), A = NA(e.v); if (!A) return null; e.cx = d.cx;
    return { t: "num", q: `Cho mẫu số liệu ghép nhóm về ${d.cx.ds(d.n)} như bảng sau. Bổ sung ${t} số liệu vào nhóm $${IV(d.u[a], d.u[a + 1])}$ và một số số liệu vào nhóm $${IV(d.u[b], d.u[b + 1])}$ sao cho số trung bình không đổi. Tính phương sai của mẫu mới (làm tròn kết quả đến ${A.w}).`, a: A.a, fig: TB(d),
      gy: `Số trung bình không đổi khi tổng các độ lệch thêm vào bằng 0: $t_1(x_a - \\bar x) + t_2(x_b - \\bar x) = 0$.`, c: CD(d, { k: "keepMean", a, b, t }),
      lg: LG(`Tìm số số liệu bổ sung vào nhóm thứ hai, rồi tính phương sai mới.`, [stMean(d, 4),
        S(`$${t}(${DX(d.c[a])} - ${DX(d.mean)}) + t_2(${DX(d.c[b])} - ${DX(d.mean)}) = 0$ nên $t_2 = ${T2}$.`, `$\\sum m_i(x_i - \\bar x) = 0$; giữ nguyên $\\bar x$ khi phần thêm vào cũng có tổng độ lệch bằng 0.`, `Độ lệch của hai nhóm: $${DX(cl(d.c[a] - d.mean))}$ và $${DX(cl(d.c[b] - d.mean))}$.`, [`$t_2 = \\dfrac{${t}\\cdot ${DX(cl(d.mean - d.c[a]))}}{${DX(cl(d.c[b] - d.mean))}} = ${T2}$.`]),
        S(`Tần số mới: ${f.join("; ")}; $n = ${e.n}$.`, `Cập nhật bảng.`, `Cộng thêm vào hai nhóm.`, [`Kiểm tra: $\\bar x' = \\dfrac{${DX(e.S1)}}{${e.n}} = ${DX(e.mean)}$.`]), stVar(e, A.g)],
        `$s'^2 ${A.tx}$.`) };
  });
  add(10, B9, "Khoảng tứ phân vị khi chưa biết đầu mút đầu tiên", SG9, r => {
    const k = R(r, 5, 6), f = gF(r, k, 2, 14), h = P(r, [2, 4, 5, 10]), d = ST(Array.from({ length: k + 1 }, (_, i) => i * h), f); d.cx = CTX[0]; d.h = h; if (!Qok(d)) return null; const D = QQ(d, 3).v - QQ(d, 1).v, g = Math.max(1, dd(D)); if (tie(D, g)) return null; const cx = P(r, CTX);
    const ivs = Array.from({ length: k }, (_, i) => `[a${i ? "+" + i * h : ""}; a+${(i + 1) * h})`), o = MCN(D, [D + h, D / 2, d.R / 2, QQ(d, 3).v - QQ(d, 2).v], g);
    return { t: "mc", q: `Mẫu số liệu ghép nhóm về ${nm(cx)} có các nhóm như bảng, trong đó $a$ là một số chưa biết. Khoảng tứ phân vị của mẫu (làm tròn đến ${LT(g)}) là`, ...o, fig: TBL("Nhóm", ivs, [{ lab: cx.doi, v: f }]),
      gy: `$Q_1 = a + (\\ldots)$ và $Q_3 = a + (\\ldots)$: hiệu không phụ thuộc $a$.`, c: { k: "DQa", h, f },
      lg: LG(`Dịch chuyển mọi nhóm thêm $a$ không làm đổi $\\Delta_Q$; tính như thể $a = 0$.`, [stQ(d, 1, 4), stQ(d, 3, 4),
        S(`Với $a$ bất kì: $Q_1 = a + ${DX(rnd(QQ(d, 1).v, 4))}\\ldots$, $Q_3 = a + ${DX(rnd(QQ(d, 3).v, 4))}\\ldots$; $\\Delta_Q ${AX(D, g)}$.`, `Tịnh tiến mọi giá trị thêm $a$ thì $Q_1$, $Q_3$ cùng tăng $a$.`, `Trừ hai biểu thức, $a$ triệt tiêu.`, [`$\\Delta_Q = Q_3 - Q_1 ${AX(D, g)}$.`])],
        `Chọn $${DX(rnd(D, g))}$.`) };
  });
  add(10, B10, "Bổ sung số liệu bằng số trung bình làm độ lệch chuẩn giảm bao nhiêu phần trăm (đúng – sai)", SG10, r => {
    const n = R(r, 20, 80), t = R(r, 3, 40), pc = P(r, [5, 10, 15, 20, 25]), red = 100 * (1 - Math.sqrt(n / (n + t))); if (Math.abs(red - pc) < 0.3) return null; const ok = red > pc, m = R(r, 20, 80), s = cl(R(r, 20, 120) / 10);
    return { t: "tf", q: `Một mẫu số liệu có cỡ mẫu $${n}$, số trung bình $${m}$, độ lệch chuẩn $${DX(s)}$. Bổ sung thêm $${t}$ số liệu đều bằng $${m}$. Khẳng định: "Độ lệch chuẩn giảm hơn $${pc}\\%$ so với ban đầu."`, a: ok,
      gy: `$s' = s\\sqrt{\\frac{n}{n + t}}$; tỉ lệ giảm $= 1 - \\sqrt{\\frac{n}{n+t}}$, không phụ thuộc $s$.`, c: { k: "tfSdDrop", n, t, pc },
      lg: LG(`Tổng bình phương độ lệch không đổi, cỡ mẫu tăng.`, [
        S(`$s'^2 = \\dfrac{${n}s^2}{${n + t}}$ nên $\\dfrac{s'}{s} = \\sqrt{\\dfrac{${n}}{${n + t}}} \\approx ${DX(rnd(Math.sqrt(n / (n + t)), 4))}$.`, `$s^2 = \\frac{1}{n}\\sum (x_i - \\bar x)^2$.`, `Số trung bình không đổi; các số thêm có độ lệch $0$.`, [`$s'^2 = \\dfrac{${n}\\cdot s^2 + 0}{${n + t}}$.`, `$\\dfrac{s'}{s} = \\sqrt{\\dfrac{${n}}{${n + t}}} \\approx ${DX(rnd(Math.sqrt(n / (n + t)), 4))}$.`]),
        S(`Độ lệch chuẩn giảm khoảng $${DX(rnd(red, 2))}\\%$ ${ok ? ">" : "<"} $${pc}\\%$.`, `Tỉ lệ giảm $= \\left(1 - \\dfrac{s'}{s}\\right)\\cdot 100\\%$.`, `Thay số.`, [`$(1 - ${DX(rnd(Math.sqrt(n / (n + t)), 4))})\\cdot 100\\% \\approx ${DX(rnd(red, 2))}\\%$.`], `Lỗi hay gặp: tính theo phương sai (giảm $${DX(rnd(100 * t / (n + t), 2))}\\%$) thay vì độ lệch chuẩn.`)],
        `Khẳng định ${ok ? "ĐÚNG" : "SAI"}.`) };
  });
  add(10, B9, "Số nguyên nhỏ nhất để Q1 thuộc nhóm đầu và giá trị Q1 khi đó (kéo thả)", SG9, r => {
    const d = mk(r, { k: [5, 6] }), n0 = d.n - d.f[0]; if (n0 % 3 === 0) return null; const x = Math.ceil(n0 / 3), f = d.f.slice(); f[0] = x; const e = ST(d.u, f); e.cx = d.cx; e.h = d.h; const q = QQ(e, 1); if (!q.ok || q.i !== 0 || tie(q.v, 2)) return null;
    const sl = [String(x), DT(rnd(q.v, 2))], ex2 = uniq("", [String(x + 1), String(x - 1), DT(rnd(q.v + d.h / 4, 2)), DT(d.u[1])]).filter(z => !sl.includes(z)).slice(0, 3); if (ex2.length < 3) return null; const fv = d.f.map((v, t) => t ? v : "x");
    return { t: "fill", q: `Cho mẫu số liệu ghép nhóm về ${nm(d.cx)} như bảng sau, $x$ nguyên dương. Giá trị nhỏ nhất của $x$ để nhóm chứa $Q_1$ là nhóm đầu tiên là [[1]]; khi đó $Q_1 \\approx$ [[2]] (làm tròn đến hàng phần trăm).`, slots: sl, extra: ex2, fig: TB(d, { fv }),
      gy: `Nhóm đầu chứa $Q_1$ khi $x \\ge \\frac n4 = \\frac{${n0} + x}{4}$.`, c: CD(d, { k: "minXQ1", n0 }),
      lg: LG(`Lập bất phương trình, rồi tính $Q_1$ với $x$ tìm được.`, [
        S(`$x \\ge \\dfrac{${n0} + x}{4}$ nên $x \\ge ${DX(rnd(n0 / 3, 3))}$, $x_{\\min} = ${x}$.`, `Nhóm chứa $Q_1$: nhóm đầu tiên có tần số tích luỹ $\\ge \\frac n4$.`, `Tần số tích luỹ của nhóm đầu là $x$; tổng các tần số khác là $${n0}$.`, [`$4x \\ge ${n0} + x$, tức $3x \\ge ${n0}$.`, `$x \\ge \\dfrac{${n0}}{3} \\approx ${DX(rnd(n0 / 3, 3))}$ nên $x_{\\min} = ${x}$.`]),
        stQ(e, 1, 2)], `$x = ${x}$; $Q_1 \\approx ${DX(rnd(q.v, 2))}$.`) };
  });
  add(10, B9, "Khoảng tứ phân vị từ bảng cho bằng giá trị đại diện", SG9, r => {
    const d = mk(r, { k: [5, 6] }); if (!Qok(d)) return null; const D = QQ(d, 3).v - QQ(d, 1).v, A = NA(D); if (!A) return null;
    return { t: "num", q: `Mẫu số liệu ghép nhóm về ${nm(d.cx)} gồm các nhóm cùng độ dài, được cho bằng giá trị đại diện của mỗi nhóm như bảng. Tính khoảng tứ phân vị của mẫu (làm tròn kết quả đến ${A.w}).`, a: A.a,
      fig: TBL("Giá trị đại diện", d.c.map(x => DT(x)), [{ lab: d.cx.doi, v: d.f }]), gy: `Khoảng cách hai giá trị đại diện liên tiếp là độ dài nhóm $h$; nhóm là $[x_i - \\frac h2; x_i + \\frac h2)$.`, c: { k: "DQmid", c: d.c, f: d.f },
      lg: LG(`Khôi phục các nhóm từ giá trị đại diện.`, [S(`$h = ${DX(d.c[1])} - ${DX(d.c[0])} = ${DX(d.h)}$; các nhóm: ${d.f.map((_, i) => `$${IV(d.u[i], d.u[i + 1])}$`).join(", ")}.`, `Giá trị đại diện là trung điểm nhóm: $x_i = \\frac{a_i + a_{i+1}}{2}$.`, `Lùi, tiến nửa độ dài nhóm.`,
        [`$h = ${DX(d.h)}$, $\\frac h2 = ${DX(d.h / 2)}$.`, `Nhóm đầu: $[${DX(d.c[0])} - ${DX(d.h / 2)}; ${DX(d.c[0])} + ${DX(d.h / 2)}) = ${IV(d.u[0], d.u[1])}$.`]), stQ(d, 1, 4), stQ(d, 3, 4), stDQ(d, A.g)],
      `$\\Delta_Q ${A.tx}$ (${d.cx.dv}).`) };
  });
  add(10, B10, "Độ lệch chuẩn sau khi loại các số liệu bất thường", SG9 + "; " + SG10, r => {
    const cx = P(r, INT), h = P(r, cx.h), k = 7, a0 = P(r, cx.a0), u = Array.from({ length: k + 1 }, (_, i) => a0 + i * h), f = [R(r, 3, 8), R(r, 10, 16), R(r, 12, 18), R(r, 4, 9), 0, R(r, 1, 3), R(r, 1, 2)];
    const d = ST(u, f); d.cx = cx; d.h = h; if (!Qok(d)) return null; const q3 = QQ(d, 3).v, H = q3 + 1.5 * (q3 - QQ(d, 1).v); let cut = k; for (let i = 0; i < k; i++) if (u[i] >= H) { cut = i; break; } if (cut === k || Math.abs(u[cut] - H) < 1e-9) return null;
    const e = ST(u.slice(0, cut + 1), f.slice(0, cut)); e.cx = cx; const g = dd(e.sd); if (tie(e.sd, g) || e.n === d.n) return null; const o = MCN(e.sd, [d.sd, e.v, Math.sqrt(e.v * e.n / (e.n - 1))], g);
    return { t: "mc", q: `Cho mẫu số liệu ghép nhóm về ${cx.ds(d.n)} như bảng sau. Loại bỏ toàn bộ các nhóm nằm hoàn toàn phía trên ngưỡng $Q_3 + 1{,}5\\Delta_Q$ (chắc chắn là giá trị bất thường). Độ lệch chuẩn của mẫu còn lại (làm tròn đến ${LT(g)}) là`, ...o, fig: TB(d),
      gy: `Tính ngưỡng trên, bỏ các nhóm có đầu mút trái không nhỏ hơn ngưỡng, rồi tính $s$.`, c: CD(d, { k: "sdNoOut" }),
      lg: LG(`Ba bước: ngưỡng, loại nhóm, tính lại.`, [stQ(d, 1, 4), stQ(d, 3, 4),
        S(`$Q_3 + 1{,}5\\Delta_Q \\approx ${DX(rnd(H, 3))}$; loại các nhóm từ $${IV(u[cut], u[cut + 1])}$ trở đi.`, `Nhóm $[a; b)$ chắc chắn bất thường nếu $a \\ge Q_3 + 1{,}5\\Delta_Q$.`, `So sánh đầu mút trái của các nhóm với ngưỡng.`, [`Ngưỡng $\\approx ${DX(rnd(H, 3))}$.`, `Mẫu còn lại: ${f.slice(0, cut).join("; ")} ($n = ${e.n}$).`]),
        stMean(e, 4), stVar(e, 4), stSd(e, g)], `$s ${AX(e.sd, g)}$. Chọn $${DX(rnd(e.sd, g))}$.`) };
  });
  add(10, B10, "Tần số tích luỹ bị mờ: tìm lại rồi tính độ lệch chuẩn", D10(9) + " (Câu 12)", r => {
    const d = mk(r, { k: [5, 6], hi: 12 }), j = R(r, 1, d.k - 2); if (!ex(d.mean, 2)) return null; const A = NA(d.sd); if (!A) return null; const fv = d.cf.map((v, t) => t === j ? "X" : v);
    return { t: "num", q: `Bảng sau cho tần số tích luỹ của mẫu số liệu ghép nhóm về ${nm(d.cx)}, trong đó một ô bị mờ (kí hiệu $X$). Biết số trung bình của mẫu là $${DX(d.mean)}$. Tính độ lệch chuẩn của mẫu (làm tròn kết quả đến ${A.w}).`, a: A.a, fig: TB(d, { lab: "Tần số tích luỹ", fv }),
      gy: `Ô bị mờ ảnh hưởng tới tần số của hai nhóm liền nhau: $m_{${j + 1}} = X - ${d.cf[j - 1]}$, $m_{${j + 2}} = ${d.cf[j + 1]} - X$.`, c: { k: "cfHidden", u: d.u, f: d.f, j },
      lg: LG(`Viết tần số theo $X$, dùng số trung bình để tìm $X$, rồi tính độ lệch chuẩn.`, [
        S(`$n = ${d.n}$; $m_{${j + 1}} = X - ${d.cf[j - 1]}$, $m_{${j + 2}} = ${d.cf[j + 1]} - X$, các tần số khác: ${d.f.map((v, t) => t === j || t === j + 1 ? null : v).filter(v => v !== null).join("; ")}.`, `$m_i = cf_i - cf_{i-1}$; $n = cf_k$.`, `Trừ hai tần số tích luỹ liên tiếp.`, [`Nhóm $${IV(d.u[j], d.u[j + 1])}$: $X - ${d.cf[j - 1]}$; nhóm $${IV(d.u[j + 1], d.u[j + 2])}$: $${d.cf[j + 1]} - X$.`]),
        S(`$\\sum m_ix_i = ${DX(d.mean)}\\cdot ${d.n} = ${DX(d.S1)}$ cho $X = ${d.cf[j]}$.`, `$\\sum m_ix_i = n\\bar x$.`, `Phần chứa $X$: $${DX(d.c[j])}(X - ${d.cf[j - 1]}) + ${DX(d.c[j + 1])}(${d.cf[j + 1]} - X) = ${DX(cl(d.c[j] - d.c[j + 1]))}X + ${DX(cl(d.c[j + 1] * d.cf[j + 1] - d.c[j] * d.cf[j - 1]))}$.`,
          [`Phương trình bậc nhất theo $X$; giải được $X = ${d.cf[j]}$.`, `Tần số đầy đủ: ${d.f.join("; ")}.`]),
        stVar(d, 4), stSd(d, A.g)], `$s ${A.tx}$ (${d.cx.dv}).`) };
  });
  add(10, B9, "Tìm hai tần số từ cỡ mẫu và số trung bình rồi tính khoảng tứ phân vị", D10(3) + " (Phần III, Câu 6)", r => {
    const d = mk(r, { k: 5, hi: 14 }), [i, j] = SH(r, [0, 1, 2, 3, 4]).slice(0, 2).sort((a, b) => a - b); if (d.f[i] === d.f[j] || !ex(d.mean, 2) || !Qok(d)) return null; const D = QQ(d, 3).v - QQ(d, 1).v, A = NA(D); if (!A) return null;
    const fv = d.f.map((v, t) => t === i ? "x" : t === j ? "y" : v), T = d.f[i] + d.f[j], S0 = cl(d.S1 - d.f[i] * d.c[i] - d.f[j] * d.c[j]);
    return { t: "num", q: `Cho mẫu số liệu ghép nhóm về ${nm(d.cx)} như bảng sau, có cỡ mẫu $${d.n}$ và số trung bình $${DX(d.mean)}$. Tính khoảng tứ phân vị của mẫu (làm tròn kết quả đến ${A.w}).`, a: A.a, fig: TB(d, { fv }),
      gy: `Giải hệ tìm $x$, $y$ trước rồi mới tính $Q_1$, $Q_3$.`, c: CD(d, { k: "xyMeanDQ", i, j }),
      lg: LG(`Hoàn thiện bảng rồi tính $\\Delta_Q$.`, [
        S(`$x + y = ${T}$, $${DX(d.c[i])}x + ${DX(d.c[j])}y = ${DX(cl(d.S1 - S0))}$ nên $x = ${d.f[i]}$, $y = ${d.f[j]}$.`, `$n = \\sum m_i$; $\\sum m_ix_i = n\\bar x$.`, `Giá trị đại diện ${xsTxt(d)}.`, [`$x + y = ${d.n} - ${d.n - T} = ${T}$.`, `$${DX(S0)} + ${DX(d.c[i])}x + ${DX(d.c[j])}y = ${d.n}\\cdot ${DX(d.mean)} = ${DX(d.S1)}$.`, `Giải: $x = ${d.f[i]}$, $y = ${d.f[j]}$.`]),
        stQ(d, 1, 4), stQ(d, 3, 4), stDQ(d, A.g)], `$\\Delta_Q ${A.tx}$ (${d.cx.dv}).`) };
  });
  add(10, BT, "Sắp xếp độ ổn định của bốn máy cho bằng các dạng số liệu khác nhau", SG10, r => {
    const cx = { t: "Khối lượng (g)", dv: "g", doi: "Số gói", a0: [496], h: [2] }, d = mk(r, { cx, k: 4 }), n2 = P(r, [20, 25, 40, 50]), m2 = cl(R(r, 4970, 5030) / 10), v2 = cl(R(r, 10, 60) / 10), S1 = cl(n2 * m2), S2 = cl(n2 * (v2 + m2 * m2)), v3 = cl(R(r, 10, 60) / 10), s4 = cl(R(r, 10, 25) / 10);
    const L = [["Máy I", d.sd], ["Máy II", Math.sqrt(v2)], ["Máy III", Math.sqrt(v3)], ["Máy IV", s4]], srt = L.slice().sort((a, b) => a[1] - b[1]); for (let i = 1; i < 4; i++) if (srt[i][1] - srt[i - 1][1] < 0.03) return null;
    return { t: "order", q: `Khối lượng (g) các gói hàng của bốn máy đóng gói: máy I cho bởi bảng ghép nhóm; máy II đóng $${n2}$ gói với $\\sum x = ${DX(S1)}$, $\\sum x^2 = ${DX(S2)}$; máy III có phương sai $${DX(v3)}$; máy IV có độ lệch chuẩn $${DX(s4)}$. Sắp xếp các máy theo độ lệch chuẩn tăng dần (máy ổn định nhất trước).`, items: srt.map(x => x[0]), fig: TB(d),
      gy: `Đưa tất cả về độ lệch chuẩn: máy I tính từ bảng; máy II dùng $s^2 = \\frac{\\sum x^2}{n} - \\bar x^2$.`, c: { k: "ord4M", u: d.u, f: d.f, n2, S1, S2, v3, s4 },
      lg: LG(`So sánh cùng một số đo: độ lệch chuẩn.`, [
        S(`Máy I: $s \\approx ${DX(rnd(d.sd, 3))}$.`, `Công thức phương sai mẫu ghép nhóm.`, `Giá trị đại diện ${xsTxt(d)}; $n = ${d.n}$.`, [`$\\sum m_ix_i = ${DX(d.S1)}$, $\\sum m_ix_i^2 = ${DX(d.S2)}$.`, `$s^2 \\approx ${DX(rnd(d.v, 4))}$.`]),
        S(`Máy II: $s^2 = \\dfrac{${DX(S2)}}{${n2}} - ${DX(m2)}^2 = ${DX(v2)}$, $s \\approx ${DX(rnd(Math.sqrt(v2), 3))}$.`, `$s^2 = \\frac{1}{n}\\sum x^2 - \\bar x^2$, $\\bar x = \\frac{1}{n}\\sum x$.`, `$\\bar x = ${DX(S1)} : ${n2} = ${DX(m2)}$.`, [`$\\dfrac{${DX(S2)}}{${n2}} = ${DX(cl(S2 / n2))}$; $${DX(m2)}^2 = ${DX(cl(m2 * m2))}$.`]),
        S(`Máy III: $s = \\sqrt{${DX(v3)}} \\approx ${DX(rnd(Math.sqrt(v3), 3))}$; máy IV: $s = ${DX(s4)}$.`, `$s = \\sqrt{s^2}$.`, `Khai căn.`, [`Tăng dần: ${srt.map(x => `${x[0]} (${DX(rnd(x[1], 3))})`).join(", ")}.`])],
        `Thứ tự: ${srt.map(x => x[0]).join(" → ")}.`) };
  });
  /* ======================= ĐĂNG KÝ VÀO GAME ======================= */
  const LOP = "12", CH = 2, TEN_CH = "Chương III. Các số đặc trưng đo mức độ phân tán của mẫu số liệu ghép nhóm", TEN_NGAN = "Độ phân tán của mẫu số liệu ghép nhóm";
  MAU.forEach((m, i) => { m.id = LOP + "." + (CH + 1) + "." + String(i + 1).padStart(3, "0");
    m.g = r => { const q = m.f(r); delete q.c; q.tag = { lop: LOP, chuong: TEN_CH, bai: m.bai, dang: m.dang,
      muc: m.lv <= 3 ? "NB" : m.lv <= 6 ? "TH" : m.lv <= 9 ? "VD" : "VDC", canh_gioi: m.lv, nguon: m.nguon, mau: m.id }; return q; }; });
  window.VGTT_VDC = window.VGTT_VDC || {}; window.VGTT_VDC[LOP + "-" + CH] = MAU;
  const L = Array.from({ length: 10 }, () => []); MAU.forEach(m => L[m.lv - 1].push(m.g));
  const BAO = [
    String.raw`Khoảng biến thiên: $R = a_{k+1} - a_1$ (đầu mút phải nhóm cuối − đầu mút trái nhóm đầu)`,
    String.raw`$Q_1 = a_p + \dfrac{\frac{n}{4} - C}{m_p}(a_{p+1} - a_p)$, $\ Q_3 = a_q + \dfrac{\frac{3n}{4} - C}{m_q}(a_{q+1} - a_q)$`,
    String.raw`Khoảng tứ phân vị: $\Delta_Q = Q_3 - Q_1$ (độ phân tán của 50% số liệu ở giữa)`,
    String.raw`$\bar x = \dfrac{m_1x_1 + \dots + m_kx_k}{n}$, $\ s^2 = \dfrac{m_1x_1^2 + \dots + m_kx_k^2}{n} - \bar x^2$`,
    String.raw`Độ lệch chuẩn $s = \sqrt{s^2}$; $y = ax + b$ thì $s_y = |a|\,s_x$, $\ \Delta_{Q,y} = |a|\,\Delta_{Q,x}$`
  ];
  const G = window.GAME_DE = window.GAME_DE || {};
  if (!(G[LOP] && G[LOP][CH])) G[LOP] = Object.assign(G[LOP] || {}, { [CH]: { ten: TEN_NGAN, lv: L, bao: BAO } });
})();
/* =====================================================================
   VẠN GIỚI TOÁN TIÊN – GÓI CÂU BÍ CẢNH LỚP 12 – CHƯƠNG IV. NGUYÊN HÀM VÀ TÍCH PHÂN
   (SGK Toán 12 Kết nối tri thức với cuộc sống, tập hai: Bài 11 Nguyên hàm; Bài 12 Tích phân;
   Bài 13 Ứng dụng hình học của tích phân). Mã chương GAME_DE["12"][3].
   160 mẫu: cảnh giới 1–6 mỗi cảnh giới 10 mẫu, 7–9 mỗi cảnh giới 20 mẫu, 10: 40 mẫu.
   Mỗi mẫu là hàm g(rng) sinh câu đổi số (≥ 100 bản khác nhau / mẫu); đồ thị, hình phẳng, khối tròn xoay vẽ SVG.
   Lời giải 2 tầng: "Bước n: <bản ngắn> ⟦<bản siêu chi tiết>⟧" – web chỉ hiện bản ngắn, nút "Xem chi tiết" mở mọi khối ⟦…⟧.
   Th.S Nguyễn Văn Phùng – toanthayphung.vn – soạn 26/11/2026
   ===================================================================== */
(function () {
  "use strict";
  const H = window.VGH || {};
  const R = H.R || ((r, a, b) => a + Math.floor(r() * (b - a + 1)));
  const P = H.P || ((r, arr) => arr[Math.floor(r() * arr.length)]);
  const SH = H.SH || ((r, arr) => { const a = arr.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; });
  const M = s => "$" + s + "$";
  const S = (ngan, ct, dt, lam, them) => ngan + " ⟦Công thức dùng: " + ct + "\nDùng thế nào: " + dt + "\nLàm chi tiết:\n" + lam.map(x => "• " + x).join("\n") + (them ? "\n" + them : "") + "⟧";
  const LG = (pt, steps, kl) => "Phân tích: " + pt + "\n" + steps.map((s, i) => "Bước " + (i + 1) + ": " + s).join("\n") + "\nKết luận: " + kl;
  const SV = (w, h, body) => `<svg viewBox="0 0 ${w} ${h}" class="tc-fig" xmlns="http://www.w3.org/2000/svg" font-family="Times New Roman,serif" font-size="12">${body}</svg>`;
  /* ---------- số thập phân, làm tròn ---------- */
  const cl = v => +(+v).toFixed(9);
  const DX = v => String(cl(v)).replace(".", "{,}");
  const DT = v => String(cl(v)).replace(".", ",");
  const tie = (v, d) => { const x = Math.abs(v) * Math.pow(10, d), fr = x - Math.floor(x); return Math.abs(fr - 0.5) < 1e-4; };
  const rnd = (v, d) => { const p = Math.pow(10, d), x = Math.round(cl(Math.abs(v) * p)) / p; return cl(v < 0 ? -x : x); };
  const ex = (v, d) => Math.abs(cl(v * Math.pow(10, d)) - Math.round(cl(v * Math.pow(10, d)))) < 1e-7;
  const AX = (v, d) => (ex(v, d) ? "= " : "\\approx ") + DX(rnd(v, d));
  const LT = d => ["hàng đơn vị", "hàng phần mười", "hàng phần trăm"][d];
  const AS = (v, d) => String(rnd(v, d));
  const okA = s => String(s).replace(".", ",").length <= 4;
  const XM = v => v === 0 ? "x" : v > 0 ? "x - " + v : "x + " + (-v);
  const CO = q => { const s = FX(q); return s === "1" ? "" : s === "-1" ? "-" : s; };          // hệ số đứng trước
  const NN = x => { const s = String(x); return s.length > 4 ? s.replace(/\B(?=(\d{3})+(?!\d))/g, "\\,") : s; };
  const PP = v => (typeof v === "number" && v < 0) ? "(" + v + ")" : String(v);
  const uniq = (a, arr) => [...new Set(arr.map(String))].filter(x => x !== String(a));
  const D3 = (a, arr, more) => { let d = uniq(a, arr); let k = 1; while (d.length < 3 && k < 40) { d = uniq(a, d.concat(more ? more(k) : [String(a) + k])); k++; } return d.slice(0, 3); };
  /* ---------- phân số ---------- */
  const gcd = (a, b) => { a = Math.abs(a); b = Math.abs(b); while (b) [a, b] = [b, a % b]; return a || 1; };
  const Q = (p, q = 1) => { if (typeof p === "object") return p; if (q < 0) { p = -p; q = -q; } const g = gcd(p, q); return { p: p / g, q: q / g }; };
  const qa = (x, y) => (x = Q(x), y = Q(y), Q(x.p * y.q + y.p * x.q, x.q * y.q));
  const qs = (x, y) => (x = Q(x), y = Q(y), Q(x.p * y.q - y.p * x.q, x.q * y.q));
  const qm = (x, y) => (x = Q(x), y = Q(y), Q(x.p * y.p, x.q * y.q));
  const qd = (x, y) => (x = Q(x), y = Q(y), Q(x.p * y.q, x.q * y.p));
  const qn = x => (x = Q(x), x.p / x.q);
  const qeq = (x, y) => (x = Q(x), y = Q(y), x.p === y.p && x.q === y.q);
  const FX = x => (x = Q(x), x.q === 1 ? String(x.p) : (x.p < 0 ? "-" : "") + "\\dfrac{" + Math.abs(x.p) + "}{" + x.q + "}");
  const FXp = x => (x = Q(x), x.p < 0 ? "\\left(" + FX(x) + "\\right)" : FX(x));   // trong ngoặc nếu âm
  const FA = x => (x = Q(x), x.q === 1 ? String(x.p) : x.p + "/" + x.q);             // đáp án trả lời ngắn
  const qsum = arr => arr.reduce((s, x) => qa(s, x), Q(0));
  const qpow = (x, n) => { let r = Q(1); for (let i = 0; i < n; i++) r = qm(r, x); return r; };
  /* ---------- hạng tử của hàm số: {k, c(Q), n(Q) với 'p', a với 'ax'/'axl'} ---------- */
  const tm = (k, c, o = {}) => Object.assign({ k, c: Q(c) }, o);
  const pw = (c, n, d = 1) => tm("p", c, { n: Q(n, d) });
  const BODY = t => {
    switch (t.k) {
      case "p": { const n = t.n; if (n.q === 1) { if (n.p === 0) return null; if (n.p > 0) return { num: n.p === 1 ? "x" : "x^{" + n.p + "}" }; return { den: n.p === -1 ? "x" : "x^{" + (-n.p) + "}" }; }
        if (n.q === 2) { const m = (Math.abs(n.p) - 1) / 2, s = (m === 0 ? "" : m === 1 ? "x" : "x^{" + m + "}") + "\\sqrt{x}"; return n.p > 0 ? { num: s } : { den: s }; }
        return n.p > 0 ? { num: "x^{\\frac{" + n.p + "}{" + n.q + "}}" } : { den: "x^{\\frac{" + (-n.p) + "}{" + n.q + "}}" }; }
      case "inv": return { den: "x" };
      case "ln": return { num: "\\ln|x|" };
      case "exp": return { num: "e^{x}" };
      case "ax": return { num: t.a + "^{x}", dig: 1 };
      case "axl": return { num: t.a + "^{x}", den: "\\ln " + t.a, dig: 1 };
      case "sin": return { num: "\\sin x" };
      case "cos": return { num: "\\cos x" };
      case "tan": return { num: "\\tan x" };
      case "cot": return { num: "\\cot x" };
      case "sec2": return { den: "\\cos^{2}x" };
      case "csc2": return { den: "\\sin^{2}x" };
    }
  };
  const TL = (t, first) => {
    const c = t.c, b = BODY(t), neg = c.p < 0, ap = Math.abs(c.p), q = c.q; let s;
    if (!b) s = q === 1 ? String(ap) : "\\dfrac{" + ap + "}{" + q + "}";
    else if (b.den) { const nu = b.num ? (ap === 1 ? b.num : ap + (b.dig ? "\\cdot " : "") + b.num) : String(ap); s = "\\dfrac{" + nu + "}{" + (q === 1 ? "" : q) + b.den + "}"; }
    else { const co = q === 1 ? (ap === 1 ? "" : String(ap)) : "\\dfrac{" + ap + "}{" + q + "}"; s = co + (co && b.dig ? "\\cdot " : "") + b.num; }
    return first ? (neg ? "-" + s : s) : (neg ? " - " + s : " + " + s);
  };
  const nz = ts => ts.filter(t => t.c.p !== 0);
  const FL = ts => { const a = nz(ts); return a.length ? a.map((t, i) => TL(t, i === 0)).join("") : "0"; };
  const PYb = t => { switch (t.k) {
    case "p": return "x**(Rational(" + t.n.p + "," + t.n.q + "))"; case "inv": return "1/x"; case "ln": return "log(Abs(x))"; case "exp": return "exp(x)";
    case "ax": return t.a + "**x"; case "axl": return t.a + "**x/log(" + t.a + ")"; case "sin": return "sin(x)"; case "cos": return "cos(x)"; case "tan": return "tan(x)";
    case "cot": return "cot(x)"; case "sec2": return "1/cos(x)**2"; case "csc2": return "1/sin(x)**2"; } };
  const PY = ts => nz(ts).map(t => "Rational(" + t.c.p + "," + t.c.q + ")*" + PYb(t)).join(" + ") || "0";
  const EVb = (t, x) => { switch (t.k) {
    case "p": return Math.pow(x, qn(t.n)); case "inv": return 1 / x; case "ln": return Math.log(Math.abs(x)); case "exp": return Math.exp(x); case "ax": return Math.pow(t.a, x);
    case "axl": return Math.pow(t.a, x) / Math.log(t.a); case "sin": return Math.sin(x); case "cos": return Math.cos(x); case "tan": return Math.tan(x); case "cot": return 1 / Math.tan(x);
    case "sec2": return 1 / Math.cos(x) ** 2; case "csc2": return 1 / Math.sin(x) ** 2; } };
  const EV = (ts, x) => ts.reduce((s, t) => s + qn(t.c) * EVb(t, x), 0);
  const ANTI1 = t => { const c = t.c; switch (t.k) {
    case "p": return pw(qd(c, qa(t.n, 1)), qa(t.n, 1)); case "inv": return tm("ln", c); case "exp": return tm("exp", c); case "ax": return tm("axl", c, { a: t.a });
    case "sin": return tm("cos", qm(c, -1)); case "cos": return tm("sin", c); case "sec2": return tm("tan", c); case "csc2": return tm("cot", qm(c, -1)); } };
  const ANTI = ts => nz(ts).map(ANTI1);
  const RULE = t => { switch (t.k) {
    case "p": return t.n.p === 0 ? "$\\int k\\,dx = kx + C$" : "$\\int x^{\\alpha}dx = \\dfrac{x^{\\alpha + 1}}{\\alpha + 1} + C\\ (\\alpha \\ne -1)$";
    case "inv": return "$\\int \\dfrac{1}{x}dx = \\ln|x| + C$"; case "exp": return "$\\int e^{x}dx = e^{x} + C$";
    case "ax": return "$\\int a^{x}dx = \\dfrac{a^{x}}{\\ln a} + C\\ (0 < a \\ne 1)$"; case "sin": return "$\\int \\sin x\\,dx = -\\cos x + C$";
    case "cos": return "$\\int \\cos x\\,dx = \\sin x + C$"; case "sec2": return "$\\int \\dfrac{1}{\\cos^{2}x}dx = \\tan x + C$"; case "csc2": return "$\\int \\dfrac{1}{\\sin^{2}x}dx = -\\cot x + C$"; } };
  const ruleSet = ts => [...new Set(nz(ts).map(RULE))].join("; ");
  const EXPO = n => n.q === 1 ? String(n.p) : "\\frac{" + n.p + "}{" + n.q + "}";
  // một dòng "Làm chi tiết" cho từng hạng tử
  const STEP1 = t => {
    const A = ANTI1(t), lhs = "\\int " + (t.c.p < 0 ? "\\left(" + TL(t, true) + "\\right)" : TL(t, true)) + "\\,dx";
    if (t.k === "p") {
      if (t.n.p === 0) return `$${lhs} = ${TL(A, true)}$ (hằng số $k = ${FX(t.c)}$).`;
      const n1 = qa(t.n, 1), pre = t.n.q === 1 ? "" : `viết $${BODY(t).den ? "\\dfrac{1}{" + BODY(t).den + "}" : BODY(t).num} = x^{${EXPO(t.n)}}$; `;
      return `${pre}$${lhs} = ${qeq(t.c, 1) ? "" : FXp(t.c) + "\\cdot "}\\dfrac{x^{${EXPO(n1)}}}{${EXPO(n1)}} = ${TL(A, true)}$ (dùng $\\alpha = ${EXPO(t.n)}$, $\\alpha + 1 = ${EXPO(n1)}$).`;
    }
    const base = { inv: "\\ln|x|", exp: "e^{x}", ax: "\\dfrac{" + t.a + "^{x}}{\\ln " + t.a + "}", sin: "(-\\cos x)", cos: "\\sin x", sec2: "\\tan x", csc2: "(-\\cot x)" }[t.k];
    return qeq(t.c, 1) && t.k !== "sin" && t.k !== "csc2" ? `$${lhs} = ${TL(A, true)}$.` : `$${lhs} = ${FXp(t.c)}\\cdot ${base} = ${TL(A, true)}$.`;
  };
  const stAnti = (ts, nm = "f(x)") => S(`$\\int ${nm}\\,dx = ${FL(ANTI(ts))} + C$.`,
    `Tính chất $\\int [u(x) \\pm v(x)]dx = \\int u(x)dx \\pm \\int v(x)dx$, $\\int k\\,u(x)dx = k\\int u(x)dx$ và bảng nguyên hàm: ${ruleSet(ts)}.`,
    `Tách ${nm === "f(x)" ? "$f(x)$" : "hàm dưới dấu tích phân"} thành từng hạng tử, đưa hệ số ra ngoài rồi áp công thức tương ứng cho từng hạng tử; cuối cùng cộng một hằng số $C$.`,
    nz(ts).map(STEP1).concat([`Cộng lại: $\\int ${nm}\\,dx = ${FL(ANTI(ts))} + C$.`]),
    `Kiểm tra lại: đạo hàm $\\left(${FL(ANTI(ts))}\\right)' = ${FL(ts)}$ đúng bằng hàm ban đầu.`);
  /* ---------- tích phân xác định: giá trị F(b) - F(a) ---------- */
  const isPolyI = ts => nz(ts).every(t => t.k === "p" && t.n.q === 1 && t.n.p >= 0);
  const PV = (ts, x) => qsum(nz(ts).map(t => qm(t.c, qpow(Q(x), t.n.p))));           // đa thức tại x hữu tỉ
  const subX = (ts, x) => { const X = FX(x), neg = Q(x).p < 0 || Q(x).q > 1; return nz(ts).map((t, i) => { const c = t.c, ap = Q(Math.abs(c.p), c.q), sg = c.p < 0 ? (i ? " - " : "-") : (i ? " + " : "");
    if (t.n.p === 0) return sg + FX(ap); const base = (neg ? "\\left(" + X + "\\right)" : X) + (t.n.p === 1 ? "" : "^{" + t.n.p + "}"); return sg + (qeq(ap, 1) ? "" : FX(ap) + "\\cdot ") + base; }).join(""); };
  const stNL = (Fts, a, b, val, valTex, nm = "F(x)") => S(`$\\left. ${FL(Fts)}\\right|_{${typeof a === "string" ? a : FX(a)}}^{${typeof b === "string" ? b : FX(b)}} = ${valTex || FX(val)}$.`,
    `Công thức Newton – Leibniz: $\\int_a^b f(x)dx = F(b) - F(a)$, với $F$ là một nguyên hàm bất kì của $f$ trên $[a; b]$.`,
    `Lấy ${nm === "F(x)" ? "$F(x) = " + FL(Fts) + "$" : nm} (bỏ hằng số $C$ vì $C$ sẽ triệt tiêu khi trừ), thay cận trên $b$ trừ đi giá trị tại cận dưới $a$.`,
    isPolyI(Fts) && typeof a !== "string" && typeof b !== "string" ? [`$F(${FX(b)}) = ${subX(Fts, b)} = ${FX(PV(Fts, b))}$.`, `$F(${FX(a)}) = ${subX(Fts, a)} = ${FX(PV(Fts, a))}$.`, `$F(${FX(b)}) - F(${FX(a)}) = ${FX(PV(Fts, b))} - ${FXp(PV(Fts, a))} = ${FX(val)}$.`]
      : [`Thay cận trên: $F(${typeof b === "string" ? b : FX(b)})$; thay cận dưới: $F(${typeof a === "string" ? a : FX(a)})$.`, `Lấy hiệu: kết quả $${valTex || FX(val)}$.`],
    `Lỗi hay gặp: lấy $F(a) - F(b)$ (ngược dấu) hoặc quên nhân hệ số khi thay số.`);
  /* ---------- đạo hàm hạng tử, nguyên hàm sai điển hình (nhiễu) ---------- */
  const DER1 = t => { switch (t.k) { case "p": return t.n.p === 0 ? null : pw(qm(t.c, t.n), qs(t.n, 1)); case "sin": return tm("cos", t.c); case "cos": return tm("sin", qm(t.c, -1));
    case "exp": return tm("exp", t.c); case "inv": return pw(qm(t.c, -1), -2); case "ax": return null; default: return null; } };
  const neg1 = t => Object.assign({}, t, { c: qm(t.c, -1) });
  const WRONG = (ts, mode) => { const a = nz(ts); let w;
    if (mode === "der") w = a.map(DER1);
    else if (mode === "nodiv") w = a.map(t => t.k === "p" ? pw(t.c, qa(t.n, 1)) : t.k === "sin" ? tm("cos", t.c) : t.k === "cos" ? tm("sin", qm(t.c, -1)) : t.k === "ax" ? tm("ax", t.c, { a: t.a })
      : t.k === "sec2" ? tm("tan", qm(t.c, -1)) : t.k === "csc2" ? tm("cot", t.c) : t.k === "inv" ? pw(qm(t.c, -1), -2) : ANTI1(t));
    else if (mode === "byn") w = a.map(t => t.k === "p" ? (t.n.p === 0 ? pw(t.c, 1) : pw(qd(t.c, t.n), qa(t.n, 1))) : neg1(ANTI1(t)));
    else if (mode === "sgn") { const A = a.map(ANTI1); let hit = false; w = A.map((x, i) => a[i].k !== "p" ? (hit = true, neg1(x)) : x); if (!hit) w[w.length - 1] = neg1(w[w.length - 1]); }
    else if (mode === "half") w = a.map(t => t.k === "p" && t.n.p !== 0 ? pw(qd(t.c, 2), qa(t.n, 1)) : ANTI1(t));
    if (!w || w.some(x => !x)) return null; return w; };
  const SWK = { sin: "cos", cos: "sin", tan: "cot", cot: "tan" };
  const TRIGV = ts => { const A = ANTI(ts), tr = t => !!SWK[t.k], v = [];
    v.push(A.map(t => tr(t) ? neg1(t) : t)); v.push(A.map(t => tr(t) ? Object.assign({}, t, { k: SWK[t.k] }) : t)); v.push(A.map(t => tr(t) ? neg1(Object.assign({}, t, { k: SWK[t.k] })) : t));
    return v.map(w => M(FL(w) + " + C")).concat([M(FL(ts) + " + C")]); };
  const mcAnti = (ts, o = {}) => { const A = FL(ANTI(ts)) + " + C", fl = FL(ts);
    const cands = (o.modes || ["der", "nodiv", "byn", "sgn", "half"]).map(m => WRONG(ts, m)).filter(Boolean).map(w => M(FL(w) + " + C")).concat(o.more || []);
    const d = uniq(M(A), cands); if (d.length < 3) return null;
    return { t: "mc", q: o.q || `Họ tất cả các nguyên hàm của hàm số $f(x) = ${fl}$ là`, a: M(A), d: d.slice(0, 3), gy: o.gy || `Dùng bảng nguyên hàm cho từng hạng tử, nhớ cộng hằng số $C$.`,
      c: { k: "F", f: PY(ts), fl }, lg: LG(o.pt || `Tách thành từng hạng tử rồi dùng bảng nguyên hàm cơ bản.`, (o.pre || []).concat([stAnti(ts)]), `Chọn $${A}$.`) }; };
  /* ---------- đồ thị SVG ---------- */
  const NV = "#0b1f5c", CY = "#22D1FD";
  const tx = (x, y, s, o = "") => `<text x="${cl(x)}" y="${cl(y)}" ${o}>${s}</text>`;
  const PLOT = o => {
    const W = o.W || 280, Hh = o.H || 210, pl = 26, pr = 18, pt = 16, pb = 22, x0 = o.x0, x1 = o.x1, y0 = o.y0, y1 = o.y1;
    const sx = (W - pl - pr) / (x1 - x0), sy = (Hh - pt - pb) / (y1 - y0), X = x => cl(pl + (x - x0) * sx), Y = y => cl(Hh - pb - (y - y0) * sy);
    let b = "";
    (o.sh || []).forEach(s => { const N = 60, up = [], dn = []; for (let i = 0; i <= N; i++) { const x = s.a + (s.b - s.a) * i / N; up.push(X(x) + "," + Y(Math.min(y1, Math.max(y0, s.f(x))))); dn.push(X(x) + "," + Y(Math.min(y1, Math.max(y0, s.g ? s.g(x) : 0)))); }
      b += `<polygon points="${up.concat(dn.reverse()).join(" ")}" fill="${s.col || CY}" fill-opacity="${s.op || 0.38}" stroke="none"/>`; });
    const ax = Y(Math.max(y0, Math.min(y1, 0))), ay = X(Math.max(x0, Math.min(x1, 0)));
    b += `<line x1="${pl - 8}" y1="${ax}" x2="${W - 6}" y2="${ax}" stroke="${NV}" stroke-width="1.2"/><path d="M${W - 6} ${ax} l-7 -3.5 v7z" fill="${NV}"/>`;
    b += `<line x1="${ay}" y1="${Hh - 6}" x2="${ay}" y2="6" stroke="${NV}" stroke-width="1.2"/><path d="M${ay} 6 l-3.5 7 h7z" fill="${NV}"/>`;
    b += tx(W - 12, ax + 14, o.xl || "x", 'font-style="italic"') + tx(ay + 6, 14, o.yl || "y", 'font-style="italic"') + tx(ay - 12, ax + 14, "O", 'font-style="italic"');
    (o.vl || []).forEach(v => { const yy = v.y == null ? y1 : v.y; b += `<line x1="${X(v.x)}" y1="${ax}" x2="${X(v.x)}" y2="${Y(yy)}" stroke="${NV}" stroke-width="1" stroke-dasharray="4 3"/>`; });
    (o.hl || []).forEach(v => { b += `<line x1="${ay}" y1="${Y(v.y)}" x2="${X(v.x)}" y2="${Y(v.y)}" stroke="${NV}" stroke-width="1" stroke-dasharray="4 3"/>`; });
    (o.fs || []).forEach(F => { const a = F.a == null ? x0 : F.a, e = F.b == null ? x1 : F.b, N = 160; let d = "", pen = false;
      for (let i = 0; i <= N; i++) { const x = a + (e - a) * i / N, y = F.f(x); if (!isFinite(y) || y < y0 - 0.02 * (y1 - y0) || y > y1 + 0.02 * (y1 - y0)) { pen = false; continue; } d += (pen ? " L" : " M") + X(x) + " " + Y(y); pen = true; }
      b += `<path d="${d.trim()}" fill="none" stroke="${F.col || NV}" stroke-width="1.8"${F.dash ? ' stroke-dasharray="5 3"' : ""}/>`;
      if (F.lab) b += tx(X(F.lx) + (F.dx || 4), Y(F.ly != null ? F.ly : F.f(F.lx)) + (F.dy || -4), F.lab, `font-style="italic" fill="${NV}"`); });
    (o.xt || []).forEach(v => { const val = typeof v === "object" ? v.v : v, lab = typeof v === "object" ? v.l : DT(v); b += `<line x1="${X(val)}" y1="${ax - 3}" x2="${X(val)}" y2="${ax + 3}" stroke="${NV}"/>` + tx(X(val) - 3.2 * String(lab).length, ax + 14, lab); });
    (o.yt || []).forEach(v => { const val = typeof v === "object" ? v.v : v, lab = typeof v === "object" ? v.l : DT(v); b += `<line x1="${ay - 3}" y1="${Y(val)}" x2="${ay + 3}" y2="${Y(val)}" stroke="${NV}"/>` + tx(ay - 7 - 6 * String(lab).length, Y(val) + 4, lab); });
    (o.pts || []).forEach(p => { b += `<circle cx="${X(p.x)}" cy="${Y(p.y)}" r="2.4" fill="${NV}"/>` + (p.l ? tx(X(p.x) + (p.dx || 5), Y(p.y) + (p.dy || -5), p.l, 'font-style="italic"') : ""); });
    (o.txt || []).forEach(p => { b += tx(X(p.x), Y(p.y), p.s, p.o || ""); });
    if (o.rot) { const f = o.rot.f, a = o.rot.a, e = o.rot.b, N = 80; let d = "";
      for (let i = 0; i <= N; i++) { const x = a + (e - a) * i / N; d += (i ? " L" : "M") + X(x) + " " + Y(-f(x)); }
      b += `<path d="${d}" fill="none" stroke="${NV}" stroke-width="1.2" stroke-dasharray="5 3"/>`;
      [a, e].forEach(x => { const ry = Math.abs(Y(f(x)) - Y(0)); if (ry > 0.5) b += `<ellipse cx="${X(x)}" cy="${Y(0)}" rx="${cl(Math.max(5, ry * 0.28))}" ry="${cl(ry)}" fill="none" stroke="${NV}" stroke-width="1.1" stroke-dasharray="4 3"/>`; }); }
    return SV(W, Hh, b);
  };
  // đổi biến x -> v trong mọi đoạn công thức $…$ (không đụng tên lệnh \max, \approx…)
  const VX = (s, v) => s.replace(/\$[^$]*\$/g, m => m.replace(/(\\[a-zA-Z]+)|x/g, (w, cmd) => cmd ? cmd : v));
  // LaTeX đơn giản -> chữ thường cho nhãn trong hình
  const SUP = { "0": "⁰", "1": "¹", "2": "²", "3": "³", "4": "⁴", "5": "⁵", "6": "⁶", "7": "⁷", "8": "⁸", "9": "⁹", "-": "⁻" };
  const PLAIN = s => s.replace(/\\dfrac\{([^{}]*)\}\{([^{}]*)\}/g, "$1/$2").replace(/\^\{(-?\d+)\}/g, (m, e) => e.split("").map(ch => SUP[ch]).join(""))
    .replace(/\\sqrt\{x\}/g, "√x").replace(/\\(sin|cos|tan|cot|ln)\s?/g, "$1 ").replace(/\\cdot\s?/g, "·").replace(/\\left|\\right|\\,/g, "").replace(/ - /g, " − ").replace(/^-/, "−");
  // vật thể có mặt cắt vuông góc với Ox (hình phối cảnh)
  const SLICE = o => { const W = 290, Hh = 170, X = x => 40 + (x - o.a) / (o.b - o.a) * 190, yc = 92, dx = 22, dy = -16; let b = "";
    const top = x => yc - 34 - 10 * Math.sin(Math.PI * (x - o.a) / (o.b - o.a)), bot = x => yc + 26 + 6 * Math.sin(Math.PI * (x - o.a) / (o.b - o.a));
    const N = 40, pts = i => o.a + (o.b - o.a) * i / N; let up = "", dn = "";
    for (let i = 0; i <= N; i++) { const x = pts(i); up += (i ? " L" : "M") + cl(X(x) + dx * 0.5) + " " + cl(top(x) + dy * 0.5); dn += " L" + cl(X(pts(N - i)) - dx * 0.2) + " " + cl(bot(pts(N - i))); }
    b += `<path d="${up}${dn}Z" fill="#9AA5B1" fill-opacity="0.22" stroke="${NV}" stroke-width="1.5"/>`;
    [o.a, o.b].forEach(x => { b += `<path d="M${cl(X(x) - 14)} ${yc + 44} l${dx + 12} ${dy - 60} M${cl(X(x) - 14)} ${yc + 44} " stroke="${NV}" stroke-width="1" stroke-dasharray="4 3" fill="none"/>`; });
    const xm = (o.a + o.b) / 2, Xm = X(xm), t1 = top(xm), b1 = bot(xm);
    b += `<path d="M${cl(Xm - dx * 0.2)} ${cl(b1)} L${cl(Xm + dx * 0.5)} ${cl(t1 + dy * 0.5)} L${cl(Xm + dx * 0.5 + 10)} ${cl(t1 + dy * 0.5 + 30)} L${cl(Xm - dx * 0.2 + 10)} ${cl(b1 + 8)} Z" fill="${CY}" fill-opacity="0.55" stroke="${NV}" stroke-width="1.3"/>`;
    b += tx(Xm + 16, t1 + 6, "S(x)", 'font-style="italic"');
    b += `<line x1="16" y1="${yc + 52}" x2="${W - 14}" y2="${yc + 52}" stroke="${NV}" stroke-width="1.2"/><path d="M${W - 14} ${yc + 52} l-7 -3.5 v7z" fill="${NV}"/>` + tx(W - 20, yc + 66, "x", 'font-style="italic"');
    [[o.a, "a"], [xm, "x"], [o.b, "b"]].forEach(([x, l], i) => { b += `<line x1="${cl(X(x))}" y1="${yc + 49}" x2="${cl(X(x))}" y2="${yc + 55}" stroke="${NV}"/>` + tx(X(x) - 4, yc + 68, i === 1 ? "x" : DT(x), i === 1 ? 'font-style="italic"' : ""); });
    b += `<line x1="${cl(Xm)}" y1="${cl(b1 + 4)}" x2="${cl(Xm)}" y2="${yc + 52}" stroke="${NV}" stroke-width="1" stroke-dasharray="3 3"/>`;
    return SV(W, Hh, b); };
  // tích phân số (Simpson) – chỉ để loại phương án nhiễu trùng giá trị
  const NINT = (f, a, b, n = 400) => { const h = (b - a) / n; let s = f(a) + f(b); for (let i = 1; i < n; i++) s += (i % 2 ? 4 : 2) * f(a + i * h); return s * h / 3; };
  const distinct = (vals, tol = 1e-6) => vals.every((v, i) => vals.every((w, j) => i === j || Math.abs(v - w) > tol * (1 + Math.abs(v))));
  // đáp số làm tròn tự chọn số chữ số thập phân để đáp án ≤ 4 kí tự; null nếu rơi đúng mốc ,5 hoặc quá dài
  const AR = (v, d) => { if (d == null) d = Math.abs(v) < 10 ? 2 : Math.abs(v) < 100 ? 1 : 0; if (!isFinite(v) || tie(v, d)) return null; const s0 = AS(v, d); if (!okA(s0)) return null;
    return { a: s0, d, t: LT(d), x: DX(rnd(v, d)), ap: AX(v, d) }; };
  const RT = o => ` (làm tròn kết quả đến ${o.t})`;
  const MAU = [];
  const add = (lv, bai, dang, nguon, f) => MAU.push({ lv, bai, dang, nguon, f: r => { for (let t = 0; t < 500; t++) { const q = f(r); if (q) return q; } throw new Error("không sinh được bản hợp lệ"); } });
  const B11 = "Bài 11. Nguyên hàm", B12 = "Bài 12. Tích phân", B13 = "Bài 13. Ứng dụng hình học của tích phân", BT = "Bài tập cuối chương IV";
  const SG = b => "Phát triển từ dạng toán SGK Toán 12 Kết nối tri thức – " + b;
  const TNN = "Phát triển từ dạng câu trả lời ngắn của đề thi TN THPT môn Toán cấu trúc mới (từ năm 2025)";
  const TND = "Phát triển từ dạng câu đúng/sai của đề thi TN THPT môn Toán cấu trúc mới (từ năm 2025)";
  const AH = "Phát triển từ Câu 1 đề giữa kì 2 Toán 12 năm 2025–2026 THPT An Hải – Hải Phòng (loigiaihay.com)";
  const NAME = ["An", "Bình", "Châu", "Dũng", "Hà", "Khoa", "Lan", "Minh", "Nam", "Phương", "Quân", "Trang"];
  /* ======================= CẢNH GIỚI 1 – NHẬN BIẾT (nguyên hàm) ======================= */
  const DRULE = t => ({ p: "$(x^{\\alpha})' = \\alpha x^{\\alpha - 1}$", ln: "$(\\ln|x|)' = \\dfrac{1}{x}$", exp: "$(e^{x})' = e^{x}$", axl: "$\\left(\\dfrac{a^{x}}{\\ln a}\\right)' = a^{x}$",
    sin: "$(\\sin x)' = \\cos x$", cos: "$(\\cos x)' = -\\sin x$", tan: "$(\\tan x)' = \\dfrac{1}{\\cos^{2}x}$", cot: "$(\\cot x)' = -\\dfrac{1}{\\sin^{2}x}$" })[t.k];
  const DIFF1 = t => { switch (t.k) { case "p": return t.n.p === 0 ? null : pw(qm(t.c, t.n), qs(t.n, 1)); case "ln": return tm("inv", t.c); case "exp": return tm("exp", t.c);
    case "axl": return tm("ax", t.c, { a: t.a }); case "sin": return tm("cos", t.c); case "cos": return tm("sin", qm(t.c, -1)); case "tan": return tm("sec2", t.c); case "cot": return tm("csc2", qm(t.c, -1)); } };
  const DIFF = ts => nz(ts).map(DIFF1).filter(Boolean);
  const stDer = (Fts, k0, nm = "F") => S(`$${nm}'(x) = ${FL(DIFF(Fts))}$.`, [...new Set(nz(Fts).filter(t => !(t.k === "p" && t.n.p === 0)).map(DRULE))].join("; ") + "; đạo hàm của hằng số bằng $0$.",
    `Lấy đạo hàm từng hạng tử của $${nm}(x)$ (hệ số giữ nguyên), hằng số tự do có đạo hàm bằng $0$.`,
    nz(Fts).map(t => t.k === "p" && t.n.p === 0 ? `$(${FX(t.c)})' = 0$.` : `$\\left(${TL(t, true)}\\right)' = ${TL(DIFF1(t), true)}$.`).concat(k0 != null && k0 !== 0 && !nz(Fts).some(t => t.k === "p" && t.n.p === 0) ? [`$(${k0})' = 0$.`] : []));
  const FUNS1 = r => { const k = R(r, 2, 9) * P(r, [1, -1]), k2 = R(r, 2, 9); if (Math.abs(k) === k2) return [tm("sin", k)]; return P(r, [[tm("sin", k)], [tm("cos", k)], [tm("sin", k), tm("cos", k2)], [tm("cos", k), pw(R(r, 1, 9), 0)]]); };

  add(1, B11, "Nguyên hàm của hàm luỹ thừa $kx^n$", SG(B11), r => {
    const n = R(r, 2, 9), k = R(r, 1, 12) * P(r, [1, 1, -1]); if ((k % (n + 1)) && R(r, 0, 1)) return null; const ts = [pw(k, n)];
    return mcAnti(ts, { modes: ["der", "nodiv", "byn", "half"], gy: `Dùng $\\int x^{\\alpha}dx = \\dfrac{x^{\\alpha + 1}}{\\alpha + 1} + C$: tăng số mũ thêm 1 rồi chia cho số mũ mới.`,
      pt: `Hàm luỹ thừa: tăng số mũ thêm $1$ và chia cho số mũ mới, giữ nguyên hệ số.` });
  });
  add(1, B11, "Nguyên hàm của hằng số", SG(B11), r => {
    const k = R(r, 2, 40) * P(r, [1, -1]), A = `${k}x + C`, d = [`${k} + C`, `${FL([pw(Q(k, 2), 2)])} + C`, `C`, `${k}x^{2} + C`, `${-k}x + C`];
    return { t: "mc", q: `Họ tất cả các nguyên hàm của hàm số $f(x) = ${k}$ là`, a: M(A), d: SH(r, uniq(M(A), d.map(M))).slice(0, 3), gy: `Nguyên hàm của hằng số $k$ là $kx + C$.`,
      c: { k: "F", f: String(k), fl: String(k) },
      lg: LG(`Hằng số $k$ có nguyên hàm là $kx$ vì $(kx)' = k$.`, [S(`$\\int ${k}\\,dx = ${k}x + C$.`, `$\\int k\\,dx = kx + C$ ($k$ là hằng số).`, `Ở đây $k = ${k}$.`, [`Thay $k = ${k}$: $\\int ${k}\\,dx = ${k}x + C$.`], `Kiểm tra lại: $(${k}x + C)' = ${k}$. Lỗi hay gặp: viết $${k} + C$ (đạo hàm bằng $0$, sai).`)], `Chọn $${A}$.`) };
  });
  add(1, B11, "Nguyên hàm của $\\sin x$, $\\cos x$", SG(B11), r => {
    const ts = FUNS1(r); return mcAnti(ts, { modes: ["der", "nodiv", "sgn"], more: TRIGV(ts), gy: `Nhớ: $\\int \\sin x\\,dx = -\\cos x + C$, $\\int \\cos x\\,dx = \\sin x + C$.`,
      pt: `Dùng hai công thức lượng giác cơ bản trong bảng nguyên hàm, chú ý dấu trừ khi lấy nguyên hàm của $\\sin x$.` });
  });
  add(1, B11, "Kiểm tra $F$ có là nguyên hàm của $f$ (đa thức)", SG(B11), r => {
    const ts = [pw(R(r, 1, 6) * 3 * P(r, [1, -1]), 2), pw(R(r, 1, 9) * 2 * P(r, [1, -1]), 1), pw(R(r, 1, 9) * P(r, [1, -1]), 0)], k0 = R(r, -9, 9), ok = P(r, [true, false]);
    let Fts = ANTI(ts); if (!ok) { const w = WRONG(ts, P(r, ["nodiv", "byn", "half"])); if (!w || FL(w) === FL(Fts)) return null; Fts = w; }
    const Ft = FL(Fts) + (k0 ? (k0 > 0 ? " + " : " - ") + Math.abs(k0) : ""), fl = FL(ts), Fp = FL(DIFF(Fts));
    return { t: "tf", q: `Khẳng định: "Hàm số $F(x) = ${Ft}$ là một nguyên hàm của hàm số $f(x) = ${fl}$ trên $\\mathbb{R}$."`, a: ok,
      gy: `Tính $F'(x)$ rồi so sánh với $f(x)$.`, c: { k: "TFd", F: PY(Fts) + " + " + k0, f: PY(ts), Fl: Ft, fl },
      lg: LG(`$F$ là nguyên hàm của $f$ khi và chỉ khi $F'(x) = f(x)$ với mọi $x$.`, [stDer(Fts.concat(k0 ? [pw(k0, 0)] : []), k0),
        S(`So sánh: $F'(x) = ${Fp}$ ${ok ? "=" : "\\ne"} $f(x)$.`, `Định nghĩa: $F(x)$ là một nguyên hàm của $f(x)$ trên $K$ nếu $F'(x) = f(x)$ với mọi $x \\in K$.`, `Đối chiếu từng hệ số của $F'(x)$ với $f(x)$.`,
          [`$F'(x) = ${Fp}$.`, `$f(x) = ${fl}$.`, ok ? `Hai biểu thức trùng nhau với mọi $x$.` : `Hai biểu thức khác nhau (khác hệ số), nên $F'(x) \\ne f(x)$.`])], `Khẳng định ${ok ? "Đúng" : "Sai"}.`) };
  });
  add(1, B11, "Nguyên hàm của hàm mũ $a^x$", SG(B11), r => {
    const a = P(r, [2, 3, 5, 6, 7, 10]), k = R(r, 1, 9) * P(r, [1, 1, -1]), ts = [tm("ax", k, { a })], A = FL(ANTI(ts)) + " + C";
    const kk = k === 1 ? "" : k === -1 ? "-" : k + "\\cdot ", d = [`${kk}${a}^{x}\\ln ${a} + C`, `${kk}${a}^{x} + C`, `${k === 1 ? "" : k === -1 ? "-" : k}\\dfrac{${a}^{x + 1}}{x + 1} + C`, `\\dfrac{${kk}${a}^{x - 1}}{\\ln ${a}} + C`];
    return { t: "mc", q: `Họ tất cả các nguyên hàm của hàm số $f(x) = ${FL(ts)}$ là`, a: M(A), d: SH(r, uniq(M(A), d.map(M))).slice(0, 3), gy: `Dùng $\\int a^{x}dx = \\dfrac{a^{x}}{\\ln a} + C$.`,
      c: { k: "F", f: PY(ts), fl: FL(ts) }, lg: LG(`Hàm mũ cơ số $a = ${a}$: chia cho $\\ln ${a}$.`, [stAnti(ts)], `Chọn $${A}$.`) };
  });
  add(1, B11, "Tính $F'(x_0)$ khi $F$ là nguyên hàm của $f$", SG(B11), r => {
    const ts = [pw(R(r, 1, 5) * P(r, [1, -1]), 2), pw(R(r, 1, 9) * P(r, [1, -1]), 1), pw(R(r, -9, 9), 0)], x0 = R(r, -3, 3), v = PV(ts, x0); if (!okA(FA(v)) || x0 === 0) return null;
    return { t: "num", q: `Cho $F(x)$ là một nguyên hàm của hàm số $f(x) = ${FL(ts)}$ trên $\\mathbb{R}$. Tính $F'(${x0})$.`, a: FA(v), gy: `Vì $F$ là nguyên hàm của $f$ nên $F'(x) = f(x)$.`,
      c: { k: "N", e: `(${PY(ts)}).subs(x, ${x0})`, fl: FL(ts) },
      lg: LG(`Không cần tìm $F(x)$: theo định nghĩa nguyên hàm, $F'(x) = f(x)$.`, [S(`$F'(${x0}) = f(${x0})$.`, `$F$ là một nguyên hàm của $f$ trên $K$ nghĩa là $F'(x) = f(x)$ với mọi $x \\in K$.`, `Thay $x = ${x0}$ vào đẳng thức $F'(x) = f(x)$.`, [`$F'(${x0}) = f(${x0})$.`], `Lỗi hay gặp: đi tìm $F(x)$ rồi tính $F(${x0})$ – không phải đạo hàm.`),
        S(`$f(${x0}) = ${subX(ts, x0)} = ${FX(v)}$.`, `Thay số vào biểu thức của hàm số.`, `Thay $x = ${x0}$ vào $f(x) = ${FL(ts)}$; chú ý số âm phải đặt trong ngoặc.`, [`$f(${x0}) = ${subX(ts, x0)}$.`, `$= ${FX(v)}$.`])], `$F'(${x0}) = ${FX(v)}$.`) };
  });
  add(1, B11, "Điền hệ số và số mũ của nguyên hàm (kéo thả)", SG(B11), r => {
    const n = R(r, 2, 8), a = R(r, 1, 9) * P(r, [1, -1]), k = a * (n + 1), ts = [pw(k, n)];
    const sl = [String(a), String(n + 1)], ex = uniq("", [String(k), String(n), String(a * n), String(n + 2), String(-a)]).filter(x => !sl.includes(x)).slice(0, 3);
    if (new Set(sl).size < 2) return null;
    return { t: "fill", q: `Kéo số thích hợp vào ô trống: $\\int ${FL(ts)}\\,dx = a\\,x^{m} + C$, với $a =$ [[1]] và $m =$ [[2]].`, slots: sl, extra: ex, gy: `Số mũ tăng thêm 1; hệ số chia cho số mũ mới.`,
      c: { k: "FILL", es: [`${k}/(${n}+1)`, `${n}+1`] }, lg: LG(`Áp dụng công thức nguyên hàm của $x^{\\alpha}$ với $\\alpha = ${n}$.`, [stAnti(ts, `${FL(ts)}`)], `$a = ${a}$, $m = ${n + 1}$.`) };
  });
  add(1, B11, "Nguyên hàm của $\\dfrac{k}{x}$", SG(B11), r => {
    const k = R(r, 2, 15) * P(r, [1, 1, -1]), ts = [tm("inv", k)], A = `${k === -1 ? "-" : k}\\ln|x| + C`;
    const d = [`-\\dfrac{${k}}{x^{2}} + C`.replace("-\\dfrac{-", "\\dfrac{"), `\\dfrac{${k}}{x^{2}} + C`.replace("\\dfrac{-", "-\\dfrac{"), `\\ln|${k}x| + C`, `\\dfrac{${k}}{\\ln|x|} + C`.replace("\\dfrac{-", "-\\dfrac{")];
    return { t: "mc", q: `Họ tất cả các nguyên hàm của hàm số $f(x) = ${FL(ts)}$ trên mỗi khoảng $(-\\infty; 0)$ và $(0; +\\infty)$ là`, a: M(A), d: SH(r, uniq(M(A), d.map(M))).slice(0, 3),
      gy: `Nhớ: $\\int \\dfrac{1}{x}dx = \\ln|x| + C$.`, c: { k: "F", f: PY(ts), fl: FL(ts) }, lg: LG(`Đưa hệ số $${k}$ ra ngoài dấu nguyên hàm rồi dùng công thức của $\\dfrac{1}{x}$.`, [stAnti(ts)], `Chọn $${A}$.`) };
  });
  const TF11 = [
    [1, k => `Nếu $F(x)$ là một nguyên hàm của $f(x)$ thì $F(x) + ${k}$ cũng là một nguyên hàm của $f(x)$.`, k => `Vì $(F(x) + ${k})' = F'(x) = f(x)$.`],
    [1, k => `$\\int ${k}f(x)\\,dx = ${k}\\int f(x)\\,dx$ với mọi hàm số $f$ liên tục.`, k => `Tính chất: $\\int kf(x)dx = k\\int f(x)dx$ với $k \\ne 0$.`],
    [0, k => `$\\int ${k}x\\cdot f(x)\\,dx = ${k}x\\int f(x)\\,dx$ với mọi hàm số $f$ liên tục.`, k => `Chỉ đưa được HẰNG SỐ ra ngoài dấu nguyên hàm, không đưa được biểu thức chứa $x$.`],
    [0, k => `$\\int f(x)g(x)\\,dx = \\int f(x)\\,dx \\cdot \\int g(x)\\,dx$ với mọi hàm số liên tục $f$, $g$ (ví dụ $f(x) = x$, $g(x) = ${k}x$).`, k => `Không có tính chất "nguyên hàm của tích bằng tích các nguyên hàm"; ví dụ $\\int x\\cdot x\\,dx = \\dfrac{x^{3}}{3} + C$ còn $\\int x\\,dx\\cdot\\int x\\,dx$ là bậc $4$.`],
    [1, k => `$\\int [f(x) + ${k}g(x)]\\,dx = \\int f(x)\\,dx + ${k}\\int g(x)\\,dx$ với mọi hàm số liên tục $f$, $g$.`, k => `Tính chất tổng và tính chất hằng số của nguyên hàm.`],
    [1, k => `$\\int f'(x)\\,dx = f(x) + C$; chẳng hạn $\\int (x^{${k}})'\\,dx = x^{${k}} + C$.`, k => `Vì $f(x)$ là một nguyên hàm của $f'(x)$.`],
    [0, k => `Nếu $F(x)$ và $G(x)$ cùng là nguyên hàm của $f(x)$ trên $\\mathbb{R}$ thì $F(x) = G(x) + ${k}x$.`, k => `Hai nguyên hàm của cùng một hàm số chỉ sai khác nhau một HẰNG SỐ: $F(x) = G(x) + C$, không phải $${k}x$.`],
    [0, k => `$\\int \\dfrac{f(x)}{g(x)}\\,dx = \\dfrac{\\int f(x)\\,dx}{\\int g(x)\\,dx}$ với mọi hàm số liên tục $f$, $g$ ($g \\ne 0$), chẳng hạn $f(x) = ${k}$, $g(x) = x$.`, k => `Không có tính chất này; ví dụ $\\int \\dfrac{${k}}{x}dx = ${k}\\ln|x| + C$ khác $\\dfrac{${k}x}{x^{2}/2}$.`]];
  add(1, B11, "Tính chất của nguyên hàm (đúng/sai)", SG(B11), r => {
    const i = R(r, 0, TF11.length - 1), k = R(r, 2, 30), [ok, st, whyf] = TF11[i], s = st(k), why = whyf(k);
    return { t: "tf", q: `Khẳng định: "${s}"`, a: !!ok, gy: `Nhớ: chỉ hằng số mới đưa ra ngoài dấu nguyên hàm; nguyên hàm của tổng bằng tổng các nguyên hàm.`, c: { k: "TFs", id: "n" + i, kk: k },
      lg: LG(`Đối chiếu với định nghĩa và các tính chất của nguyên hàm (SGK Bài 11).`, [S(`${ok ? "Khẳng định đúng" : "Khẳng định sai"}: ${why}`, `$F$ là nguyên hàm của $f$ trên $K$ nếu $F'(x) = f(x)$; $\\int kf(x)dx = k\\int f(x)dx$ ($k \\ne 0$); $\\int [f(x) \\pm g(x)]dx = \\int f(x)dx \\pm \\int g(x)dx$.`,
        `So khẳng định với đúng từng tính chất trên.`, [why])], `Khẳng định ${ok ? "Đúng" : "Sai"}.`) };
  });
  add(1, B11, "Nguyên hàm của $\\dfrac{k}{x^n}$, $k\\sqrt{x}$, $\\dfrac{k}{\\sqrt{x}}$", SG(B11), r => {
    const kind = R(r, 0, 3), k = R(r, 1, 16) * P(r, [1, 1, -1]); const ts = [kind === 0 ? pw(k, -2) : kind === 1 ? pw(k, -3) : kind === 2 ? pw(k, 1, 2) : pw(k, -1, 2)];
    return mcAnti(ts, { modes: ["der", "nodiv", "byn", "sgn"], gy: `Viết về dạng luỹ thừa $x^{\\alpha}$ ($\\dfrac{1}{x^{n}} = x^{-n}$, $\\sqrt{x} = x^{\\frac{1}{2}}$) rồi dùng công thức.`,
      pt: `Đổi căn thức, phân thức về luỹ thừa với số mũ âm hoặc phân số, rồi dùng công thức $\\int x^{\\alpha}dx$.` });
  });

  /* ======================= CẢNH GIỚI 2 – NHẬN BIẾT (tích phân) ======================= */
  const fN = () => "f";
  add(2, B12, "Tính tích phân khi biết giá trị của nguyên hàm", SG(B12), r => {
    const a = R(r, -3, 2), b = a + R(r, 1, 5), Fa = R(r, -15, 15), Fb = R(r, -15, 20), v = Fb - Fa; if (Fa === Fb) return null;
    return { t: "num", q: `Cho $F(x)$ là một nguyên hàm của hàm số $f(x)$ liên tục trên $\\mathbb{R}$, biết $F(${a}) = ${Fa}$ và $F(${b}) = ${Fb}$. Tính $\\int_{${a}}^{${b}} f(x)\\,dx$.`, a: String(v),
      gy: `$\\int_a^b f(x)dx = F(b) - F(a)$.`, c: { k: "N", e: `(${Fb}) - (${Fa})` },
      lg: LG(`Dùng trực tiếp định nghĩa tích phân (công thức Newton – Leibniz).`, [S(`$\\int_{${a}}^{${b}} f(x)\\,dx = F(${b}) - F(${a}) = ${Fb} - ${Fa < 0 ? "(" + Fa + ")" : Fa} = ${v}$.`, `$\\int_a^b f(x)dx = F(b) - F(a)$.`, `Cận trên $b = ${b}$, cận dưới $a = ${a}$.`,
        [`$F(${b}) = ${Fb}$, $F(${a}) = ${Fa}$.`, `Hiệu: $${Fb} - ${Fa < 0 ? "(" + Fa + ")" : Fa} = ${v}$.`], `Lỗi hay gặp: lấy $F(${a}) - F(${b}) = ${-v}$ (ngược dấu).`)], `$\\int_{${a}}^{${b}} f(x)\\,dx = ${v}$.`) };
  });
  add(2, B12, "Tính chất cộng đoạn (Chasles)", SG(B12), r => {
    const a = R(r, -2, 1), b = a + R(r, 1, 3), c = b + R(r, 1, 3), p = R(r, -12, 12), q = R(r, -12, 12), v = p + q; if (!p || !q) return null;
    return { t: "num", q: `Cho hàm số $f(x)$ liên tục trên $\\mathbb{R}$ thoả mãn $\\int_{${a}}^{${b}} f(x)\\,dx = ${p}$ và $\\int_{${b}}^{${c}} f(x)\\,dx = ${q}$. Tính $\\int_{${a}}^{${c}} f(x)\\,dx$.`, a: String(v),
      gy: `$\\int_a^c f = \\int_a^b f + \\int_b^c f$.`, c: { k: "N", e: `(${p}) + (${q})` },
      lg: LG(`Đoạn $[${a}; ${c}]$ được chia bởi điểm $${b}$ nên dùng tính chất cộng đoạn.`, [S(`$\\int_{${a}}^{${c}} f = \\int_{${a}}^{${b}} f + \\int_{${b}}^{${c}} f = ${p} + ${q < 0 ? "(" + q + ")" : q} = ${v}$.`, `$\\int_a^c f(x)dx = \\int_a^b f(x)dx + \\int_b^c f(x)dx$ (với $a < b < c$).`, `Ghép hai đoạn liền nhau $[${a}; ${b}]$ và $[${b}; ${c}]$ thành $[${a}; ${c}]$.`,
        [`$\\int_{${a}}^{${b}} f(x)dx = ${p}$.`, `$\\int_{${b}}^{${c}} f(x)dx = ${q}$.`, `Cộng: $${p} + ${q < 0 ? "(" + q + ")" : q} = ${v}$.`])], `$\\int_{${a}}^{${c}} f(x)\\,dx = ${v}$.`) };
  });
  add(2, B12, "Tính chất tuyến tính của tích phân", SG(B12), r => {
    const a = R(r, -2, 1), b = a + R(r, 1, 4), p = R(r, -9, 9), q = R(r, -9, 9), m = R(r, 1, 6) * P(r, [1, -1]), n = R(r, 1, 6) * P(r, [1, -1]), v = m * p + n * q; if (!p || !q) return null;
    const e = `${m === 1 ? "" : m === -1 ? "-" : m}f(x) ${n > 0 ? "+" : "-"} ${Math.abs(n) === 1 ? "" : Math.abs(n)}g(x)`;
    return { t: "num", q: `Cho $\\int_{${a}}^{${b}} f(x)\\,dx = ${p}$ và $\\int_{${a}}^{${b}} g(x)\\,dx = ${q}$. Tính $\\int_{${a}}^{${b}} [${e}]\\,dx$.`, a: String(v), gy: `Tách thành tổng, đưa hằng số ra ngoài dấu tích phân.`,
      c: { k: "N", e: `(${m})*(${p}) + (${n})*(${q})` },
      lg: LG(`Dùng tính chất $\\int (mf + ng) = m\\int f + n\\int g$.`, [S(`$= ${m}\\cdot ${p < 0 ? "(" + p + ")" : p} + ${n < 0 ? "(" + n + ")" : n}\\cdot ${q < 0 ? "(" + q + ")" : q} = ${v}$.`, `$\\int_a^b [mf(x) + ng(x)]dx = m\\int_a^b f(x)dx + n\\int_a^b g(x)dx$.`, `Ở đây $m = ${m}$, $n = ${n}$.`,
        [`$${m}\\int_{${a}}^{${b}} f(x)dx = ${m}\\cdot ${p < 0 ? "(" + p + ")" : p} = ${m * p}$.`, `$${n}\\int_{${a}}^{${b}} g(x)dx = ${n}\\cdot ${q < 0 ? "(" + q + ")" : q} = ${n * q}$.`, `Cộng: $${m * p} + ${n * q < 0 ? "(" + n * q + ")" : n * q} = ${v}$.`])], `Kết quả bằng $${v}$.`) };
  });
  add(2, B12, "Đổi cận tích phân", SG(B12), r => {
    const a = R(r, -3, 2), b = a + R(r, 1, 5), p = R(r, -15, 15), k = R(r, 1, 6) * P(r, [1, -1]), v = -k * p; if (!p) return null;
    return { t: "num", q: `Biết $\\int_{${a}}^{${b}} f(x)\\,dx = ${p}$. Tính $\\int_{${b}}^{${a}} ${k === 1 ? "" : k === -1 ? "-" : k}f(x)\\,dx$.`, a: String(v), gy: `Đổi chỗ hai cận thì tích phân đổi dấu.`, c: { k: "N", e: `-(${k})*(${p})` },
      lg: LG(`Đưa hằng số ra ngoài rồi đổi chỗ hai cận.`, [S(`$\\int_{${b}}^{${a}} ${k}f(x)dx = ${k}\\cdot\\left(-\\int_{${a}}^{${b}} f(x)dx\\right) = ${k}\\cdot (${-p}) = ${v}$.`, `$\\int_b^a f(x)dx = -\\int_a^b f(x)dx$ và $\\int_a^b kf(x)dx = k\\int_a^b f(x)dx$.`, `Cận trên $${a}$ nhỏ hơn cận dưới $${b}$ nên đổi cận và thêm dấu trừ.`,
        [`$\\int_{${b}}^{${a}} f(x)dx = -${p < 0 ? "(" + p + ")" : p} = ${-p}$.`, `Nhân với $${k}$: $${k}\\cdot ${-p < 0 ? "(" + -p + ")" : -p} = ${v}$.`], `Lỗi hay gặp: quên đổi dấu khi đổi chỗ hai cận.`)], `Kết quả bằng $${v}$.`) };
  });
  add(2, B12, "Tích phân của hằng số", SG(B12), r => {
    const a = R(r, -5, 3), b = a + R(r, 1, 6), k = R(r, 2, 12) * P(r, [1, -1]), v = k * (b - a), d = [k * (a - b), k * b, k * (b + a), b - a, k].map(String);
    const dd = D3(String(v), d); if (dd.length < 3) return null;
    const kk = k < 0 ? "(" + k + ")" : k;
    return { t: "mc", q: `Giá trị của $\\int_{${a}}^{${b}} ${kk}\\,dx$ bằng`, a: M(String(v)), d: dd.map(M), gy: `$\\int_a^b k\\,dx = k(b - a)$.`, c: { k: "N", e: `integrate(${k}, (x, ${a}, ${b}))` },
      lg: LG(`Nguyên hàm của hằng số $k$ là $kx$.`, [S(`$\\int_{${a}}^{${b}} ${kk}\\,dx = \\left. ${k}x\\right|_{${a}}^{${b}} = ${k}\\cdot ${b < 0 ? "(" + b + ")" : b} - ${kk}\\cdot ${a < 0 ? "(" + a + ")" : a} = ${v}$.`, `$\\int_a^b k\\,dx = kx\\Big|_a^b = k(b - a)$.`, `$k = ${k}$, $a = ${a}$, $b = ${b}$.`,
        [`$b - a = ${b} - ${a < 0 ? "(" + a + ")" : a} = ${b - a}$.`, `$k(b - a) = ${k}\\cdot ${b - a} = ${v}$.`])], `Chọn $${v}$.`) };
  });
  add(2, B12, "Tích phân $\\int_0^b x^n\\,dx$", SG(B12), r => {
    const n = R(r, 1, 4), b = R(r, 1, 6), k = R(r, 1, 6), ts = [pw(k * (n + 1), n)], Fts = ANTI(ts), v = PV(Fts, b); if (!okA(FA(v)) || v.q !== 1) return null;
    return { t: "num", q: `Tính $\\int_{0}^{${b}} ${FL(ts)}\\,dx$.`, a: FA(v), gy: `Tìm một nguyên hàm rồi dùng $F(b) - F(a)$.`, c: { k: "N", e: `integrate(${PY(ts)}, (x, 0, ${b}))` },
      lg: LG(`Tìm nguyên hàm của hàm luỹ thừa rồi thay cận.`, [stAnti(ts, FL(ts)), stNL(Fts, 0, b, v)], `$\\int_{0}^{${b}} ${FL(ts)}\\,dx = ${FX(v)}$.`) };
  });
  const TF12 = [
    [1, k => `$\\int_{${k}}^{${k}} f(x)\\,dx = 0$ với mọi hàm số $f$ liên tục trên $\\mathbb{R}$.`, k => `Hai cận bằng nhau thì $F(${k}) - F(${k}) = 0$.`],
    [1, k => `$\\int_{1}^{${k}} f(x)\\,dx = -\\int_{${k}}^{1} f(x)\\,dx$ với mọi hàm số $f$ liên tục trên $\\mathbb{R}$.`, k => `Đổi chỗ hai cận thì tích phân đổi dấu.`],
    [1, k => `$\\int_{0}^{${k}} f(x)\\,dx = \\int_{0}^{${k}} f(t)\\,dt$ với mọi hàm số $f$ liên tục trên $\\mathbb{R}$.`, k => `Tích phân không phụ thuộc vào kí hiệu biến số.`],
    [0, k => `$\\int_{0}^{${k}} f(x)g(x)\\,dx = \\int_{0}^{${k}} f(x)\\,dx\\cdot\\int_{0}^{${k}} g(x)\\,dx$ với mọi hàm số liên tục $f$, $g$.`, k => `Không có tính chất tích; ví dụ $f = g = 1$: vế trái bằng $${k}$, vế phải bằng $${k}^{2}$.`],
    [0, k => `Nếu $\\int_{0}^{${k}} f(x)\\,dx = 0$ thì $f(x) = 0$ với mọi $x \\in [0; ${k}]$.`, k => `Sai: ví dụ $f(x) = 2x - ${k}$ có tích phân trên $[0; ${k}]$ bằng $0$ nhưng $f$ không đồng nhất bằng $0$.`],
    [1, k => `Nếu $f(x) \\ge 0$ với mọi $x \\in [0; ${k}]$ thì $\\int_{0}^{${k}} f(x)\\,dx \\ge 0$.`, k => `Tích phân của hàm không âm là diện tích hình thang cong, luôn $\\ge 0$.`],
    [0, k => `$\\int_{0}^{${k}} |f(x)|\\,dx = \\left|\\int_{0}^{${k}} f(x)\\,dx\\right|$ với mọi hàm số $f$ liên tục.`, k => `Sai khi $f$ đổi dấu: ví dụ $f(x) = x - 1$ trên $[0; 2]$ thì vế trái bằng $1$, vế phải bằng $0$ (lấy $${k} = 2$).`]];
  add(2, B12, "Tính chất của tích phân (đúng/sai)", SG(B12), r => {
    const i = R(r, 0, TF12.length - 1), k = R(r, 2, 40), [ok, st, whyf] = TF12[i]; if (i === 6 && k !== 2) return null;
    const w = whyf(k);
    return { t: "tf", q: `Khẳng định: "${st(k)}"`, a: !!ok, gy: `Ôn lại: $\\int_a^a f = 0$; $\\int_b^a f = -\\int_a^b f$; tích phân của tổng bằng tổng các tích phân.`, c: { k: "TFs", id: "t" + i, kk: k },
      lg: LG(`Đối chiếu với định nghĩa và tính chất của tích phân (SGK Bài 12).`, [S(`${ok ? "Đúng" : "Sai"}: ${w}`, `$\\int_a^b f(x)dx = F(b) - F(a)$; $\\int_a^a f = 0$; $\\int_b^a f = -\\int_a^b f$; $\\int_a^b [f \\pm g] = \\int_a^b f \\pm \\int_a^b g$; $f \\ge 0$ trên $[a; b]$ thì $\\int_a^b f \\ge 0$.`, `Kiểm tra khẳng định bằng tính chất hoặc một ví dụ cụ thể.`, [w])], `Khẳng định ${ok ? "Đúng" : "Sai"}.`) };
  });
  // hàm dương cho hình phẳng
  const posQuad = r => { const a = R(r, 0, 2), b = a + R(r, 1, 3), p = R(r, 1, 3), k = R(r, 1, 4); return { a, b, ts: [pw(p, 2), pw(k, 0)] }; };
  add(2, B13, "Công thức diện tích hình thang cong", SG(B13), r => {
    const { a, b, ts } = posQuad(r), fl = FL(ts), f = x => EV(ts, x), yM = f(b) * 1.15;
    const A = `\\int_{${a}}^{${b}} (${fl})\\,dx`, d = [`\\pi\\int_{${a}}^{${b}} (${fl})\\,dx`, `\\pi\\int_{${a}}^{${b}} (${fl})^{2}\\,dx`, `\\int_{${a}}^{${b}} (${fl})^{2}\\,dx`];
    const fig = PLOT({ x0: -0.6, x1: b + 0.8, y0: -0.6 * yM / 6, y1: yM, sh: [{ f, a, b }], fs: [{ f, lab: "y = " + PLAIN(fl), lx: b - 0.2, dx: 6 }], xt: [a, b].filter(v => v), vl: [{ x: a, y: f(a) }, { x: b, y: f(b) }] });
    const I1 = NINT(f, a, b), I2 = NINT(x => f(x) ** 2, a, b); if (!distinct([I1, Math.PI * I1, Math.PI * I2, I2])) return null;
    return { t: "mc", q: `Diện tích $S$ của hình phẳng (phần tô màu) giới hạn bởi đồ thị hàm số $y = ${fl}$, trục hoành và hai đường thẳng $x = ${a}$, $x = ${b}$ được tính bởi công thức nào?`, a: M("S = " + A), d: d.map(x => M("S = " + x)), fig,
      gy: `Hình thang cong: $S = \\int_a^b |f(x)|\\,dx$; ở đây $f(x) > 0$.`, c: { k: "N", e: `integrate(${PY(ts)}, (x, ${a}, ${b}))`, opt: "S" },
      lg: LG(`Hàm số dương trên đoạn nên diện tích bằng tích phân của chính hàm số.`, [S(`$f(x) = ${fl} > 0$ nên $S = ${A}$.`, `$S = \\int_a^b |f(x)|\\,dx$ (diện tích hình phẳng giới hạn bởi $y = f(x)$, trục $Ox$, $x = a$, $x = b$).`, `Trên $[${a}; ${b}]$ có $f(x) > 0$ nên $|f(x)| = f(x)$; công thức có $\\pi$ là công thức THỂ TÍCH khối tròn xoay, không phải diện tích.`,
        [`$a = ${a}$, $b = ${b}$, $f(x) = ${fl}$.`, `$S = ${A}$.`])], `Chọn $S = ${A}$.`) };
  });
  add(2, B13, "Công thức thể tích khối tròn xoay", SG(B13), r => {
    const a = R(r, 0, 2), b = a + R(r, 1, 3), k = R(r, 1, 5), ts = P(r, [[pw(1, 1), pw(k, 0)], [pw(1, 1, 2), pw(k, 0)], [pw(1, 2), pw(k, 0)]]), fl = FL(ts), f = x => EV(ts, x), yM = f(b) * 1.25;
    const A = `\\pi\\int_{${a}}^{${b}} (${fl})^{2}\\,dx`, d = [`\\int_{${a}}^{${b}} (${fl})^{2}\\,dx`, `\\pi\\int_{${a}}^{${b}} (${fl})\\,dx`, `\\pi^{2}\\int_{${a}}^{${b}} (${fl})\\,dx`];
    const fig = PLOT({ x0: -0.6, x1: b + 0.8, y0: -yM, y1: yM, H: 230, sh: [{ f, a, b }], fs: [{ f, a: 0 }], rot: { f, a, b }, xt: [a, b].filter(v => v), vl: [{ x: a, y: f(a) }, { x: b, y: f(b) }] });
    const J1 = NINT(f, a, b), J2 = NINT(x => f(x) ** 2, a, b); if (!distinct([Math.PI * J2, J2, Math.PI * J1, Math.PI * Math.PI * J1])) return null;
    return { t: "mc", q: `Cho hình phẳng giới hạn bởi đồ thị $y = ${fl}$, trục hoành và hai đường thẳng $x = ${a}$, $x = ${b}$. Quay hình phẳng đó quanh trục $Ox$ được khối tròn xoay có thể tích $V$ bằng`, a: M("V = " + A), d: d.map(x => M("V = " + x)), fig,
      gy: `$V = \\pi\\int_a^b f^{2}(x)\\,dx$.`, c: { k: "N", e: `pi*integrate((${PY(ts)})**2, (x, ${a}, ${b}))`, opt: "V" },
      lg: LG(`Mỗi mặt cắt vuông góc với $Ox$ là hình tròn bán kính $|f(x)|$, diện tích $\\pi f^{2}(x)$.`, [S(`$V = ${A}$.`, `$V = \\pi\\int_a^b f^{2}(x)\\,dx$.`, `Bán kính mặt cắt tại $x$ là $f(x)$; nhớ có $\\pi$ và bình phương $f(x)$.`, [`$a = ${a}$, $b = ${b}$, $f(x) = ${fl}$.`, `$V = ${A}$.`], `Lỗi hay gặp: quên bình phương hoặc quên $\\pi$.`)], `Chọn $V = ${A}$.`) };
  });
  add(2, B12, "Tích phân của đạo hàm", SG(B12), r => {
    const a = R(r, -3, 2), b = a + R(r, 1, 5), fa = R(r, -12, 12), fb = R(r, -12, 15), k = R(r, 1, 5), v = k * (fb - fa); if (fa === fb || !okA(String(v))) return null;
    return { t: "num", q: `Cho hàm số $f(x)$ có đạo hàm liên tục trên $\\mathbb{R}$, $f(${a}) = ${fa}$ và $f(${b}) = ${fb}$. Tính $\\int_{${a}}^{${b}} ${k === 1 ? "" : k}f'(x)\\,dx$.`, a: String(v), gy: `$f(x)$ là một nguyên hàm của $f'(x)$.`, c: { k: "N", e: `(${k})*((${fb}) - (${fa}))` },
      lg: LG(`$f$ là một nguyên hàm của $f'$, nên dùng Newton – Leibniz với $F = f$.`, [S(`$\\int_{${a}}^{${b}} ${k === 1 ? "" : k}f'(x)dx = ${k === 1 ? "" : k}[f(${b}) - f(${a})] = ${v}$.`, `$\\int_a^b f'(x)dx = f(b) - f(a)$.`, `Đưa hằng số $${k}$ ra ngoài, rồi thay $f(${b}) = ${fb}$, $f(${a}) = ${fa}$.`,
        [`$f(${b}) - f(${a}) = ${fb} - ${fa < 0 ? "(" + fa + ")" : fa} = ${fb - fa}$.`, `Nhân với $${k}$: $${v}$.`])], `Kết quả bằng $${v}$.`) };
  });

  /* ======================= CẢNH GIỚI 3 – NHẬN BIẾT (ý nghĩa, bảng nguyên hàm) ======================= */
  add(3, B12, "Quãng đường khi vận tốc là hàm bậc nhất", SG(B12) + " (ý nghĩa vật lí của tích phân)", r => {
    const a = R(r, 1, 4), b = R(r, 0, 10), T = R(r, 2, 10), v = qa(qm(Q(a), Q(T * T, 2)), b * T); if (!okA(FA(v)) || v.q !== 1) return null; const ts = [pw(a, 1), pw(b, 0)], f = x => EV(ts, x);
    const fig = PLOT({ x0: -0.8, x1: T * 1.2, y0: -f(T) * 0.12, y1: f(T) * 1.2, sh: [{ f, a: 0, b: T }], fs: [{ f, a: 0, lab: "v(t)", lx: T * 0.9, dx: 4, dy: -6 }], xl: "t", yl: "v", xt: [T], yt: b ? [b, f(T)] : [f(T)], vl: [{ x: T, y: f(T) }], hl: [{ x: T, y: f(T) }] });
    return { t: "num", q: `Một vật chuyển động với vận tốc $v(t) = ${FL(ts).replace(/x/g, "t")}$ (m/s), $t$ tính bằng giây. Tính quãng đường (mét) vật đi được trong $${T}$ giây đầu.`, a: FA(v), fig, gy: `Quãng đường $s = \\int_0^{${T}} v(t)\\,dt$ (vì $v(t) \\ge 0$).`,
      c: { k: "N", e: `integrate(${PY(ts)}, (x, 0, ${T}))` },
      lg: LG(`Vận tốc không âm nên quãng đường bằng tích phân của vận tốc theo thời gian (diện tích phần tô dưới đồ thị).`, [VX(stAnti(ts, "v(x)"), "t"), VX(stNL(ANTI(ts), 0, T, v), "t")], `Quãng đường là $${FX(v)}$ m.`) };
  });
  add(3, B11, "Nguyên hàm của $ke^x + m$", SG(B11), r => {
    const k = R(r, 1, 9) * P(r, [1, -1]), m = R(r, -9, 9), ts = [tm("exp", k), pw(m, 0)]; if (!m) return null;
    const A = FL(ANTI(ts)) + " + C", kk = k === 1 ? "" : k === -1 ? "-" : String(k), d = [`${kk}e^{x} + C`, `${kk}e^{x + 1} + ${m}x + C`.replace("+ -", "- "), `\\dfrac{${kk || 1}e^{x + 1}}{x + 1} + ${m}x + C`.replace("+ -", "- "), `${kk}xe^{x - 1} + ${m}x + C`.replace("+ -", "- ")];
    return { t: "mc", q: `Họ tất cả các nguyên hàm của hàm số $f(x) = ${FL(ts)}$ là`, a: M(A), d: SH(r, uniq(M(A), d.map(M))).slice(0, 3), gy: `$\\int e^{x}dx = e^{x} + C$ (giữ nguyên $e^{x}$).`,
      c: { k: "F", f: PY(ts), fl: FL(ts) }, lg: LG(`Hàm $e^{x}$ có nguyên hàm là chính nó; hằng số $m$ có nguyên hàm $mx$.`, [stAnti(ts)], `Chọn $${A}$.`) };
  });
  add(3, B12, "Tích phân của $\\sin x$, $\\cos x$ trên cận đặc biệt", SG(B12), r => {
    const k = R(r, 1, 30) * P(r, [1, -1]), w = R(r, 0, 2), [fn, lo, hi, val, Fl] = [["sin", "0", "\\pi", 2 * k, "-\\cos x"], ["cos", "0", "\\dfrac{\\pi}{2}", k, "\\sin x"], ["sin", "0", "\\dfrac{\\pi}{2}", k, "-\\cos x"]][w];
    const hpy = { "\\pi": "pi", "\\dfrac{\\pi}{2}": "pi/2" }[hi], ts = [tm(fn, k)];
    return { t: "num", q: `Tính $\\int_{${lo}}^{${hi}} ${FL(ts)}\\,dx$.`, a: String(val), gy: `Nguyên hàm của $\\sin x$ là $-\\cos x$, của $\\cos x$ là $\\sin x$.`, c: { k: "N", e: `integrate(${PY(ts)}, (x, 0, ${hpy}))` },
      lg: LG(`Dùng nguyên hàm lượng giác cơ bản rồi thay cận; nhớ $\\cos 0 = 1$, $\\cos\\pi = -1$, $\\cos\\dfrac{\\pi}{2} = 0$, $\\sin\\dfrac{\\pi}{2} = 1$.`, [stAnti(ts, FL(ts)),
        S(`$= ${val}$.`, `Newton – Leibniz: $\\int_a^b f(x)dx = F(b) - F(a)$.`, `Thay $x = ${hi}$ rồi $x = 0$ vào $F(x) = ${FL(ANTI(ts))}$.`,
          w === 0 ? [`$F(\\pi) = ${-k}\\cos\\pi = ${-k}\\cdot(-1) = ${k}$.`, `$F(0) = ${-k}\\cos 0 = ${-k}$.`, `$F(\\pi) - F(0) = ${k} - (${-k}) = ${2 * k}$.`]
            : w === 1 ? [`$F\\left(\\dfrac{\\pi}{2}\\right) = ${k}\\sin\\dfrac{\\pi}{2} = ${k}$.`, `$F(0) = ${k}\\sin 0 = 0$.`, `Hiệu: $${k} - 0 = ${k}$.`]
              : [`$F\\left(\\dfrac{\\pi}{2}\\right) = ${-k}\\cos\\dfrac{\\pi}{2} = 0$.`, `$F(0) = ${-k}\\cos 0 = ${-k}$.`, `Hiệu: $0 - (${-k}) = ${k}$.`])], `Kết quả bằng $${val}$.`) };
  });
  add(3, B12, "Điền cận trong công thức Newton – Leibniz (kéo thả)", SG(B12), r => {
    const a = R(r, -3, 2), b = a + R(r, 1, 4), ts = [pw(R(r, 1, 3) * 3, 2), pw(R(r, -4, 4) * 2, 1)], Fts = ANTI(ts), v = qs(PV(Fts, b), PV(Fts, a)); if (!okA(FA(v)) || v.q !== 1 || a === 0) return null;
    const sl = [String(b), String(a), FA(v)], ex = uniq("", [String(-a), String(-b), FA(qm(v, -1)), String(b - a), String(a + b)]).filter(x => !sl.includes(x)).slice(0, 3); if (new Set(sl).size < 3) return null;
    return { t: "fill", q: `Cho $F(x) = ${FL(Fts)}$ là một nguyên hàm của $f(x) = ${FL(ts)}$. Kéo số thích hợp vào ô trống: $\\int_{${a}}^{${b}} f(x)\\,dx = F($[[1]]$) - F($[[2]]$) =$ [[3]].`, slots: sl, extra: ex,
      gy: `Cận trên đứng trước, cận dưới đứng sau.`, c: { k: "FILL", es: [String(b), String(a), `integrate(${PY(ts)}, (x, ${a}, ${b}))`] },
      lg: LG(`Công thức Newton – Leibniz: lấy giá trị tại cận trên trừ giá trị tại cận dưới.`, [stNL(Fts, a, b, v)], `$F(${b}) - F(${a}) = ${FX(v)}$.`) };
  });
  add(3, B12, "Sắp xếp các tích phân $\\int_0^1 x^n dx$", SG(B12), r => {
    const ns = SH(r, [1, 2, 3, 4, 5, 6, 7, 9]).slice(0, 4), k = R(r, 1, 3), tang = P(r, [0, 1]), L = ns.map((n, i) => ({ lab: "(" + (i + 1) + ")", n, v: k / (n + 1) }));
    const srt = L.slice().sort((x, y) => tang ? x.v - y.v : y.v - x.v);
    return { t: "order", q: `Cho các tích phân ${L.map(x => `${x.lab} $\\int_{0}^{1} ${k === 1 ? "" : k}x${x.n === 1 ? "" : "^{" + x.n + "}"}\\,dx$`).join("; ")}. Sắp xếp các tích phân theo giá trị ${tang ? "tăng dần" : "giảm dần"}.`, items: srt.map(x => x.lab),
      gy: `$\\int_0^1 x^{n}dx = \\dfrac{1}{n + 1}$: số mũ càng lớn thì giá trị càng nhỏ.`, c: { k: "ORD", es: L.map(x => [x.lab, `integrate(${k}*x**${x.n}, (x, 0, 1))`]), inc: !!tang },
      lg: LG(`Tính từng tích phân rồi so sánh.`, [S(`$\\int_0^1 ${k === 1 ? "" : k}x^{n}dx = \\dfrac{${k}}{n + 1}$.`, `$\\int x^{n}dx = \\dfrac{x^{n + 1}}{n + 1} + C$ và Newton – Leibniz.`, `Thay cận $1$ và $0$: $\\dfrac{${k}\\cdot 1^{n + 1}}{n + 1} - 0$.`, L.map(x => `${x.lab}: $\\dfrac{${k}}{${x.n + 1}}$${k > 1 && k % (x.n + 1) === 0 ? " $= " + k / (x.n + 1) + "$" : ""}.`)),
        S(`Thứ tự ${tang ? "tăng" : "giảm"} dần: ${srt.map(x => x.lab).join(", ")}.`, `Cùng tử số dương, mẫu số lớn hơn thì phân số nhỏ hơn.`, `So sánh các mẫu số $n + 1$.`, [srt.map(x => `$\\dfrac{${k}}{${x.n + 1}}$`).join(tang ? " $<$ " : " $>$ ")])], `Thứ tự: ${srt.map(x => x.lab).join(", ")}.`) };
  });
  add(3, B13, "Công thức diện tích hình phẳng giữa hai đồ thị", SG(B13), r => {
    const mm = R(r, 1, 3), kq = R(r, 1, 8), c0 = R(r, -4, 4), K = Q(kq, mm), kr = qn(K), KS = FX(K); if (kr > 3.2 || kr < 0.5) return null;
    const ts1 = [pw(kq, 1), pw(c0, 0)], ts2 = [pw(mm, 2), pw(c0, 0)], f = x => EV(ts1, x), g = x => EV(ts2, x), A = `\\int_{0}^{${KS}} |${FL(ts1)} - (${FL(ts2)})|\\,dx`;
    const d = [`\\int_{0}^{${KS}} (${FL(ts1)} + ${FL(ts2)})\\,dx`, `\\pi\\int_{0}^{${KS}} |${FL(ts1)} - (${FL(ts2)})|\\,dx`, `\\int_{0}^{${KS}} (${FL(ts1)})\\,dx`];
    const top = Math.max(f(kr + 0.6), g(kr + 0.5)), fig = PLOT({ x0: -0.9, x1: kr + 0.9, y0: Math.min(c0, 0) - 1.2, y1: Math.max(top, 1) + 0.6, sh: [{ f, g, a: 0, b: kr }], fs: [{ f }, { f: g }], xt: [{ v: kr, l: PLAIN(KS) }], vl: [{ x: kr, y: f(kr) }] });
    const ar = NINT(x => Math.abs(f(x) - g(x)), 0, kr), e1 = NINT(x => f(x) + g(x), 0, kr), e3 = NINT(f, 0, kr); if (!distinct([ar, e1, Math.PI * ar, e3])) return null;
    return { t: "mc", q: `Diện tích hình phẳng (phần tô màu) giới hạn bởi hai đồ thị $y = ${FL(ts1)}$ và $y = ${FL(ts2)}$ được tính bởi`, a: M(A), d: d.map(M), fig,
      gy: `$S = \\int_a^b |f(x) - g(x)|\\,dx$ với $a$, $b$ là hoành độ giao điểm.`, c: { k: "N", e: `integrate(Abs(${PY(ts1)} - (${PY(ts2)})), (x, 0, ${K.p}/${K.q}))` },
      lg: LG(`Tìm hoành độ giao điểm làm cận, rồi dùng công thức diện tích giữa hai đồ thị.`, [S(`Giao điểm: $x = 0$, $x = ${KS}$.`, `Hoành độ giao điểm là nghiệm của $f(x) = g(x)$.`, `Giải $${FL(ts1)} = ${FL(ts2)}$.`, [`$${mm === 1 ? "" : mm}x^{2} - ${kq === 1 ? "" : kq}x = 0$.`, `$x(${mm === 1 ? "" : mm}x - ${kq}) = 0$ nên $x = 0$ hoặc $x = ${KS}$.`]),
        S(`$S = ${A}$.`, `$S = \\int_a^b |f(x) - g(x)|\\,dx$.`, `Lấy trị tuyệt đối HIỆU hai hàm, không phải tổng; không có $\\pi$.`, [`$a = 0$, $b = ${KS}$.`, `$S = ${A}$.`])], `Chọn $${A}$.`) };
  });
  add(3, B13, "Công thức thể tích vật thể theo diện tích mặt cắt", SG(B13), r => {
    const a = R(r, 0, 3), b = a + R(r, 1, 5), k = R(r, 1, 9), e = P(r, [1, 2]), Sx = e === 1 ? `${k}x` : `${k}x^{2}`, Sp = e === 1 ? `${k}*x` : `${k}*x**2`;
    const A = `\\int_{${a}}^{${b}} ${Sx}\\,dx`, d = [`\\pi\\int_{${a}}^{${b}} ${Sx}\\,dx`, `\\pi\\int_{${a}}^{${b}} (${Sx})^{2}\\,dx`, `\\int_{${a}}^{${b}} (${Sx})^{2}\\,dx`];
    return { t: "mc", q: `Một vật thể nằm giữa hai mặt phẳng $x = ${a}$ và $x = ${b}$. Cắt vật thể bởi mặt phẳng vuông góc với trục $Ox$ tại điểm có hoành độ $x$ ($${a} \\le x \\le ${b}$) được mặt cắt có diện tích $S(x) = ${Sx}$. Thể tích $V$ của vật thể là`, a: M("V = " + A), d: d.map(x => M("V = " + x)),
      fig: SLICE({ a, b, sq: false }), gy: `$V = \\int_a^b S(x)\\,dx$ – lấy tích phân của DIỆN TÍCH mặt cắt.`, c: { k: "N", e: `integrate(${Sp}, (x, ${a}, ${b}))`, opt: "V" },
      lg: LG(`Thể tích vật thể bằng tích phân diện tích mặt cắt.`, [S(`$V = ${A}$.`, `$V = \\int_a^b S(x)\\,dx$ ($S(x)$ là diện tích mặt cắt vuông góc với $Ox$ tại $x$).`, `$S(x)$ đã là diện tích nên KHÔNG nhân $\\pi$, KHÔNG bình phương.`, [`$a = ${a}$, $b = ${b}$, $S(x) = ${Sx}$.`, `$V = ${A}$.`])], `Chọn $V = ${A}$.`) };
  });
  add(3, B12, "Tích phân của $\\dfrac{k}{x}$ trên $[1; e^m]$", SG(B12), r => {
    const k = R(r, 1, 12) * P(r, [1, -1]), m = R(r, 1, 6), v = k * m, ts = [tm("inv", k)];
    return { t: "num", q: `Tính $\\int_{1}^{e^{${m}}} ${FL(ts)}\\,dx$.`, a: String(v), gy: `$\\int \\dfrac{1}{x}dx = \\ln|x| + C$ và $\\ln e^{m} = m$.`, c: { k: "N", e: `integrate(${PY(ts)}, (x, 1, exp(${m})))` },
      lg: LG(`Nguyên hàm của $\\dfrac{${k}}{x}$ là $${k}\\ln|x|$.`, [stAnti(ts, FL(ts)), S(`$${k}(\\ln e^{${m}} - \\ln 1) = ${k}\\cdot ${m} = ${v}$.`, `Newton – Leibniz; $\\ln 1 = 0$, $\\ln e^{m} = m$.`, `Thay cận $e^{${m}}$ và $1$ vào $${k}\\ln|x|$.`, [`$F(e^{${m}}) = ${k}\\ln e^{${m}} = ${k}\\cdot ${m} = ${v}$.`, `$F(1) = ${k}\\ln 1 = 0$.`, `Hiệu: $${v} - 0 = ${v}$.`])], `Kết quả bằng $${v}$.`) };
  });
  add(3, B11, "Nguyên hàm của $\\dfrac{1}{\\cos^2x}$, $\\dfrac{1}{\\sin^2x}$", AH, r => {
    const w = R(r, 0, 3), k = R(r, 1, 9) * P(r, [1, -1]), m = R(r, 1, 9) * P(r, [1, -1]); const ts = [[tm("sec2", k)], [tm("csc2", k)], [pw(m, 0), tm("sec2", k)], [pw(m, 0), tm("csc2", k)]][w];
    return mcAnti(ts, { modes: ["nodiv", "sgn", "byn"], more: TRIGV(ts),
      gy: `$\\int \\dfrac{dx}{\\cos^{2}x} = \\tan x + C$; $\\int \\dfrac{dx}{\\sin^{2}x} = -\\cot x + C$.`, pt: `Dùng hai công thức trong bảng nguyên hàm lượng giác, chú ý dấu trừ của $-\\cot x$.` });
  });
  add(3, B11, "Kiểm tra nguyên hàm (lượng giác, mũ)", SG(B11), r => {
    const k1 = R(r, 1, 9) * P(r, [1, -1]), k2 = R(r, 1, 9) * P(r, [1, -1]), w = R(r, 0, 2), ts = [[tm("sin", k1), tm("cos", k2)], [tm("exp", k1), tm("cos", k2)], [tm("exp", k1), tm("inv", k2)]][w], ok = P(r, [true, false]);
    let Fts = ANTI(ts); if (!ok) { const ww = WRONG(ts, "sgn"); if (!ww) return null; Fts = ww; } const Ft = FL(Fts), fl = FL(ts), dom = w === 2 ? "(0; +\\infty)" : "\\mathbb{R}";
    return { t: "tf", q: `Khẳng định: "Hàm số $F(x) = ${Ft}$ là một nguyên hàm của hàm số $f(x) = ${fl}$ trên $${dom}$."`, a: ok, gy: `Tính $F'(x)$, nhớ $(\\cos x)' = -\\sin x$.`,
      c: { k: "TFd", F: PY(Fts), f: PY(ts), Fl: Ft, fl }, lg: LG(`Kiểm tra $F'(x) = f(x)$.`, [stDer(Fts), S(`$F'(x) ${ok ? "=" : "\\ne"} f(x)$.`, `Định nghĩa nguyên hàm: $F'(x) = f(x)$.`, `So sánh dấu và hệ số từng hạng tử.`, [`$F'(x) = ${FL(DIFF(Fts))}$.`, `$f(x) = ${fl}$.`, ok ? `Trùng nhau.` : `Khác dấu ở hạng tử lượng giác/hàm số nên khác nhau.`])], `Khẳng định ${ok ? "Đúng" : "Sai"}.`) };
  });
  /* ======================= CẢNH GIỚI 4 – THÔNG HIỂU (tính nguyên hàm) ======================= */
  const nzc = r => R(r, 1, 9) * P(r, [1, -1]);
  add(4, B11, "Nguyên hàm của đa thức", SG(B11), r => {
    const ts = [pw(nzc(r) * 4, 3), pw(nzc(r) * 3, 2), pw(nzc(r), 1), pw(R(r, -9, 9), 0)].filter((_, i) => i !== R(r, 0, 3) || R(r, 0, 1));
    return mcAnti(ts, { gy: `Lấy nguyên hàm từng hạng tử: $\\int x^{n}dx = \\dfrac{x^{n + 1}}{n + 1} + C$.`, pt: `Nguyên hàm của tổng bằng tổng các nguyên hàm.` });
  });
  add(4, B11, "Nguyên hàm của tổng luỹ thừa và $\\dfrac{1}{x}$", SG(B11), r => {
    const ts = [pw(nzc(r) * 3, 2), tm("inv", nzc(r)), pw(R(r, -9, 9), 0), pw(nzc(r), -2)].filter((_, i) => i !== R(r, 2, 4));
    return mcAnti(ts, { q: `Họ tất cả các nguyên hàm của hàm số $f(x) = ${FL(ts)}$ trên khoảng $(0; +\\infty)$ là`, gy: `$\\int \\dfrac{dx}{x} = \\ln|x| + C$, $\\int \\dfrac{dx}{x^{2}} = -\\dfrac{1}{x} + C$.`, pt: `Tách từng hạng tử; với $\\dfrac{1}{x}$ dùng $\\ln|x|$, với $\\dfrac{1}{x^{2}} = x^{-2}$ dùng công thức luỹ thừa.` });
  });
  add(4, B11, "Tìm nguyên hàm thoả mãn điều kiện rồi tính giá trị", SG(B11), r => {
    const ts = [pw(nzc(r) * 3, 2), pw(nzc(r) * 2, 1), pw(R(r, -9, 9), 0)], A = ANTI(ts), x0 = R(r, -2, 2), y0 = R(r, -9, 9), x1 = R(r, -3, 3); if (x1 === x0) return null;
    const C = qs(Q(y0), PV(A, x0)), v = qa(PV(A, x1), C); if (!okA(FA(v)) || v.q !== 1) return null; const At = A.concat([pw(C, 0)]);
    return { t: "num", q: `Cho $F(x)$ là một nguyên hàm của hàm số $f(x) = ${FL(ts)}$ thoả mãn $F(${x0}) = ${y0}$. Tính $F(${x1})$.`, a: FA(v), gy: `Tìm $F(x) = \\dots + C$, dùng $F(${x0}) = ${y0}$ để tìm $C$.`,
      c: { k: "N", e: `integrate(${PY(ts)}, (x, ${x0}, ${x1})) + (${y0})`, fl: FL(ts) },
      lg: LG(`Tìm họ nguyên hàm, xác định hằng số $C$ từ điều kiện, rồi thay $x = ${x1}$.`, [stAnti(ts),
        S(`$F(${x0}) = ${y0}$ cho $C = ${FX(C)}$.`, `$F(x) = G(x) + C$ với $G(x) = ${FL(A)}$; điều kiện $F(x_0) = y_0$ cho $C = y_0 - G(x_0)$.`, `Thay $x = ${x0}$ vào $F(x)$ và cho bằng $${y0}$.`,
          [`$G(${x0}) = ${subX(A, x0)} = ${FX(PV(A, x0))}$.`, `$${FX(PV(A, x0))} + C = ${y0}$ nên $C = ${FX(C)}$.`, `Vậy $F(x) = ${FL(At)}$.`]),
        S(`$F(${x1}) = ${FX(v)}$.`, `Thay số vào $F(x)$.`, `Thay $x = ${x1}$ vào $F(x) = ${FL(At)}$.`, [`$F(${x1}) = ${subX(At, x1)}$.`, `$= ${FX(v)}$.`])], `$F(${x1}) = ${FX(v)}$.`) };
  });
  add(4, B11, "Nguyên hàm của tổ hợp lượng giác và mũ", SG(B11), r => {
    const ts = SH(r, [tm("sin", nzc(r)), tm("cos", nzc(r)), tm("exp", nzc(r)), tm("ax", nzc(r), { a: P(r, [2, 3, 5]) })]).slice(0, 3);
    const a = ANTI(ts); if (ts.some(t => t.k === "sin") && ts.some(t => t.k === "cos") && Math.abs(qn(ts.find(t => t.k === "sin").c)) === Math.abs(qn(ts.find(t => t.k === "cos").c))) return null;
    return mcAnti(ts, { modes: ["der", "nodiv", "sgn"], more: TRIGV(ts), gy: `$\\int \\sin x\\,dx = -\\cos x + C$; $\\int \\cos x\\,dx = \\sin x + C$; $\\int e^{x}dx = e^{x} + C$; $\\int a^{x}dx = \\dfrac{a^{x}}{\\ln a} + C$.`, pt: `Tách tổng, dùng đúng công thức cho từng loại hàm.` });
  });
  add(4, B11, "Khai triển tích rồi tìm nguyên hàm", SG(B11), r => {
    const p = R(r, 1, 6) * P(r, [1, -1]), q = R(r, 1, 6) * P(r, [1, -1]), k = P(r, [1, 3, 6]), ts = [pw(k, 2), pw(k * (q - p), 1), pw(-k * p * q, 0)]; if (q === p) return null;
    const ex = `${k === 1 ? "" : k}(x ${p > 0 ? "-" : "+"} ${Math.abs(p)})(x ${q > 0 ? "+" : "-"} ${Math.abs(q)})`;
    const o = mcAnti(ts, { q: `Họ tất cả các nguyên hàm của hàm số $f(x) = ${ex}$ là`, gy: `Nhân phá ngoặc thành đa thức rồi lấy nguyên hàm từng hạng tử.`, pt: `Không có công thức nguyên hàm cho tích, phải khai triển trước.`,
      pre: [S(`$f(x) = ${FL(ts)}$.`, `Nhân đa thức: $(x + m)(x + n) = x^{2} + (m + n)x + mn$.`, `Khai triển tích trong $f(x)$.`, [`$(x ${p > 0 ? "-" : "+"} ${Math.abs(p)})(x ${q > 0 ? "+" : "-"} ${Math.abs(q)}) = x^{2} ${q - p >= 0 ? "+" : "-"} ${Math.abs(q - p)}x ${-p * q >= 0 ? "+" : "-"} ${Math.abs(p * q)}$.`, k === 1 ? `Vậy $f(x) = ${FL(ts)}$.` : `Nhân với $${k}$: $f(x) = ${FL(ts)}$.`])] });
    if (o) { o.c.fl = ex; o.c.f = `${k}*(x - (${p}))*(x + (${q}))`; } return o;
  });
  add(4, B11, "Chia đa thức cho $x$ rồi tìm nguyên hàm", SG(B11), r => {
    const a = nzc(r) * 2, b = nzc(r), c = nzc(r), ts = [pw(a, 1), pw(b, 0), tm("inv", c)], ex = `\\dfrac{${FL([pw(a, 2), pw(b, 1), pw(c, 0)])}}{x}`;
    const o = mcAnti(ts, { q: `Họ tất cả các nguyên hàm của hàm số $f(x) = ${ex}$ trên khoảng $(0; +\\infty)$ là`, gy: `Chia từng hạng tử của tử cho $x$.`, pt: `Tách phân thức thành tổng các hạng tử đơn giản.`,
      pre: [S(`$f(x) = ${FL(ts)}$.`, `$\\dfrac{A + B + C}{x} = \\dfrac{A}{x} + \\dfrac{B}{x} + \\dfrac{C}{x}$; $\\dfrac{x^{2}}{x} = x$.`, `Chia lần lượt $${a}x^{2}$, $${b}x$, $${c}$ cho $x$.`, [`$\\dfrac{${a}x^{2}}{x} = ${a}x$; $\\dfrac{${b}x}{x} = ${b}$; $\\dfrac{${c}}{x}$ giữ nguyên.`, `$f(x) = ${FL(ts)}$.`])] });
    if (o) { o.c.fl = ex; o.c.f = `(${a}*x**2 + (${b})*x + (${c}))/x`; } return o;
  });
  add(4, B11, "Nguyên hàm của $k\\sqrt{x}$ thoả mãn điều kiện", SG(B11), r => {
    const k = R(r, 1, 6) * 3, m = R(r, 2, 4), y0 = R(r, -9, 9), ts = [pw(k, 1, 2)], A = ANTI(ts), Cc = y0 - qn(A[0].c), v = qn(A[0].c) * m * m * m + Cc; if (!okA(String(v))) return null;
    return { t: "num", q: `Cho $F(x)$ là một nguyên hàm của hàm số $f(x) = ${FL(ts)}$ trên $(0; +\\infty)$ thoả mãn $F(1) = ${y0}$. Tính $F(${m * m})$.`, a: String(v), gy: `$\\sqrt{x} = x^{\\frac{1}{2}}$ nên $\\int \\sqrt{x}\\,dx = \\dfrac{2}{3}x\\sqrt{x} + C$.`,
      c: { k: "N", e: `integrate(${PY(ts)}, (x, 1, ${m * m})) + (${y0})`, fl: FL(ts) },
      lg: LG(`Tìm $F(x)$ dạng $${FL(A)} + C$, dùng $F(1)$ tìm $C$.`, [stAnti(ts), S(`$C = ${Cc}$.`, `$F(1) = ${FX(A[0].c)}\\cdot 1\\cdot\\sqrt{1} + C$.`, `Cho $F(1) = ${y0}$.`, [`$${FX(A[0].c)} + C = ${y0}$ nên $C = ${Cc}$.`]),
        S(`$F(${m * m}) = ${FX(A[0].c)}\\cdot ${m * m}\\cdot ${m} + ${Cc < 0 ? "(" + Cc + ")" : Cc} = ${v}$.`, `$\\sqrt{${m * m}} = ${m}$.`, `Thay $x = ${m * m}$.`, [`$x\\sqrt{x} = ${m * m}\\cdot ${m} = ${m * m * m}$.`, `$F(${m * m}) = ${FX(A[0].c)}\\cdot ${m * m * m} + ${Cc < 0 ? "(" + Cc + ")" : Cc} = ${v}$.`])], `$F(${m * m}) = ${v}$.`) };
  });
  add(4, B11, "Chọn nguyên hàm thoả mãn $F(0) = y_0$", SG(B11), r => {
    const ts = SH(r, [tm("cos", nzc(r)), tm("exp", nzc(r)), pw(nzc(r) * 2, 1)]).slice(0, 2), A = ANTI(ts), y0 = R(r, -9, 9), g0 = EV(A, 0), C = Math.round(y0 - g0); if (Math.abs(y0 - g0 - C) > 1e-9) return null;
    const Ft = FL(A.concat([pw(C, 0)])), d = [FL(A.concat([pw(y0, 0)])), FL(WRONG(ts, "sgn").concat([pw(C, 0)])), FL(A.concat([pw(C + (C >= 0 ? 1 : -1) * R(r, 1, 3), 0)])), FL(DIFF(A).concat([pw(C, 0)]))];
    const dd = uniq(M(Ft), d.map(M)); if (dd.length < 3) return null;
    return { t: "mc", q: `Hàm số $F(x)$ là một nguyên hàm của $f(x) = ${FL(ts)}$ và $F(0) = ${y0}$ là`, a: M("F(x) = " + Ft), d: SH(r, dd).slice(0, 3).map(s => s.replace("$", "$F(x) = ")), gy: `Tìm họ nguyên hàm rồi dùng $F(0) = ${y0}$ để tìm $C$.`,
      c: { k: "Fv", f: PY(ts), x0: "0", y0: String(y0), fl: FL(ts) },
      lg: LG(`Tìm họ nguyên hàm, sau đó xác định $C$.`, [stAnti(ts), S(`$F(0) = ${FX(Q(Math.round(g0 * 1e6), 1e6))} + C = ${y0}$ nên $C = ${C}$.`, `Giá trị đặc biệt: $\\sin 0 = 0$, $\\cos 0 = 1$, $e^{0} = 1$.`, `Thay $x = 0$ vào $${FL(A)} + C$.`, [`$${FL(A).replace(/x/g, "0")}$ $= ${FX(Q(Math.round(g0 * 1e6), 1e6))}$.`, `$${FX(Q(Math.round(g0 * 1e6), 1e6))} + C = ${y0}$ nên $C = ${C}$.`])], `Chọn $F(x) = ${Ft}$.`) };
  });
  add(4, B11, "Kiểm tra nguyên hàm (căn, mũ cơ số a)", SG(B11), r => {
    const a = P(r, [2, 3, 5, 7]), ts = [pw(R(r, 1, 4) * 3, 1, 2), tm("ax", nzc(r), { a }), pw(R(r, -9, 9), 0)].filter(t => t.c.p), ok = P(r, [true, false]);
    let Fts = ANTI(ts); if (!ok) { const w = WRONG(ts, P(r, ["nodiv", "byn"])); if (!w || FL(w) === FL(Fts)) return null; Fts = w; }
    const Ft = FL(Fts), fl = FL(ts);
    return { t: "tf", q: `Khẳng định: "$\\int \\left(${fl}\\right)dx = ${Ft} + C$ trên khoảng $(0; +\\infty)$."`, a: ok, gy: `Đạo hàm vế phải rồi so sánh với hàm dưới dấu nguyên hàm.`,
      c: { k: "TFd", F: PY(Fts), f: PY(ts), Fl: Ft, fl },
      lg: LG(`Khẳng định đúng khi đạo hàm của vế phải bằng hàm dưới dấu nguyên hàm.`, [stAnti(ts), S(`So sánh với vế phải: ${ok ? "trùng" : "khác"}.`, `Họ nguyên hàm đúng là $${FL(ANTI(ts))} + C$.`, `Đối chiếu từng hạng tử với vế phải $${Ft} + C$.`, [ok ? `Hai biểu thức trùng nhau.` : `Có hạng tử sai (hệ số hoặc thiếu $\\ln ${a}$), nên khẳng định sai.`])], `Khẳng định ${ok ? "Đúng" : "Sai"}.`) };
  });
  add(4, B11, "Điền hệ số họ nguyên hàm của tam thức (kéo thả)", SG(B11), r => {
    const a = R(r, 1, 6) * 3 * P(r, [1, -1]), b = R(r, 1, 6) * 2 * P(r, [1, -1]), c = R(r, 1, 9) * P(r, [1, -1]), ts = [pw(a, 2), pw(b, 1), pw(c, 0)];
    const sl = [String(a / 3), String(b / 2), String(c)], ex = uniq("", [String(a), String(b), String(a / 2), String(b / 3), String(-c)]).filter(x => !sl.includes(x)).slice(0, 3); if (new Set(sl).size < 3) return null;
    return { t: "fill", q: `Kéo số thích hợp vào ô trống: $\\int (${FL(ts)})\\,dx = mx^{3} + nx^{2} + px + C$ với $m =$ [[1]], $n =$ [[2]], $p =$ [[3]].`, slots: sl, extra: ex, gy: `Hệ số của $x^{3}$ là $\\dfrac{${a}}{3}$, của $x^{2}$ là $\\dfrac{${b}}{2}$.`,
      c: { k: "FILL", es: [`${a}/3`, `${b}/2`, String(c)] }, lg: LG(`Lấy nguyên hàm từng hạng tử rồi đọc hệ số.`, [stAnti(ts)], `$m = ${a / 3}$, $n = ${b / 2}$, $p = ${c}$.`) };
  });

  /* ======================= CẢNH GIỚI 5 – THÔNG HIỂU (tính tích phân) ======================= */
  const intNum = (ts, a, b, o = {}) => { const A = ANTI(ts), v = qs(PV(A, b), PV(A, a)); if (!okA(FA(v))) return null;
    return { t: "num", q: o.q || `Tính $\\int_{${a}}^{${b}} (${FL(ts)})\\,dx$.`, a: FA(v), gy: o.gy || `Tìm một nguyên hàm $F(x)$ rồi tính $F(${b}) - F(${a})$.`, c: { k: "N", e: `integrate(${PY(ts)}, (x, ${a}, ${b}))`, fl: o.fl || FL(ts) },
      lg: LG(o.pt || `Dùng bảng nguyên hàm và công thức Newton – Leibniz.`, (o.pre || []).concat([stAnti(ts, FL(ts)), stNL(A, a, b, v)]), `${o.kl || `$\\int_{${a}}^{${b}} (${FL(ts)})\\,dx = ${FX(v)}$`}.`) }; };
  add(5, B12, "Tích phân của tam thức bậc hai", SG(B12), r => {
    const a = R(r, -2, 1), b = a + R(r, 1, 3); return intNum([pw(nzc(r) * 3, 2), pw(nzc(r) * 2, 1), pw(R(r, -9, 9), 0)], a, b);
  });
  add(5, B12, "Tích phân của $\\dfrac{a}{x^2} + bx$", SG(B12), r => {
    const a = nzc(r) * 2, b = nzc(r) * 2, ts = [pw(a, -2), pw(b, 1)], A = ANTI(ts), lo = 1, hi = 2, v = qs(qa(qd(-a, hi), qm(b / 2, hi * hi)), qa(qd(-a, lo), qm(b / 2, lo * lo))); if (!okA(FA(v))) return null;
    return { t: "num", q: `Tính $\\int_{1}^{2} \\left(${FL(ts)}\\right)dx$ (ghi kết quả dạng số thập phân hoặc phân số tối giản $\\dfrac{p}{q}$).`, a: v.q === 1 ? String(v.p) : (Number.isInteger(v.p / v.q * 10) ? String(v.p / v.q) : FA(v)), gy: `$\\int \\dfrac{dx}{x^{2}} = -\\dfrac{1}{x} + C$.`,
      c: { k: "N", e: `integrate(${PY(ts)}, (x, 1, 2))`, fl: FL(ts) },
      lg: LG(`Viết $\\dfrac{1}{x^{2}} = x^{-2}$ rồi dùng công thức luỹ thừa.`, [stAnti(ts, FL(ts)), S(`$\\left. \\left(${FL(A)}\\right)\\right|_{1}^{2} = ${FX(v)}$.`, `Newton – Leibniz.`, `Thay $x = 2$ và $x = 1$.`,
        [`$F(2) = ${FX(qd(-a, 2))} + ${FXp(qm(b / 2, 4))} = ${FX(qa(qd(-a, 2), qm(b / 2, 4)))}$.`, `$F(1) = ${FX(-a)} + ${FXp(b / 2)} = ${FX(qa(-a, b / 2))}$.`, `$F(2) - F(1) = ${FX(v)}$.`])], `Kết quả bằng $${FX(v)}$${v.q !== 1 && Number.isInteger(v.p / v.q * 10) ? " $= " + DX(v.p / v.q) + "$" : ""}.`) };
  });
  add(5, B12, "Tích phân $\\int_0^{\\pi/2} (a\\sin x + b\\cos x)\\,dx$", SG(B12), r => {
    const a = R(r, 1, 15) * P(r, [1, -1]), b = R(r, 1, 15) * P(r, [1, -1]), ts = [tm("sin", a), tm("cos", b)];
    return { t: "num", q: `Tính $\\int_{0}^{\\frac{\\pi}{2}} (${FL(ts)})\\,dx$.`, a: String(a + b), gy: `$F(x) = -${a < 0 ? "(" + a + ")" : a}\\cos x + ${b}\\sin x$; nhớ $\\cos\\dfrac{\\pi}{2} = 0$, $\\sin\\dfrac{\\pi}{2} = 1$.`, c: { k: "N", e: `integrate(${PY(ts)}, (x, 0, pi/2))`, fl: FL(ts) },
      lg: LG(`Nguyên hàm lượng giác cơ bản rồi thay cận.`, [stAnti(ts, FL(ts)), S(`$= ${a + b}$.`, `Newton – Leibniz; $\\sin 0 = 0$, $\\cos 0 = 1$, $\\sin\\dfrac{\\pi}{2} = 1$, $\\cos\\dfrac{\\pi}{2} = 0$.`, `Thay $x = \\dfrac{\\pi}{2}$ và $x = 0$ vào $F(x) = ${FL(ANTI(ts))}$.`,
        [`$F\\left(\\dfrac{\\pi}{2}\\right) = ${-a}\\cdot 0 + ${PP(b)}\\cdot 1 = ${b}$.`, `$F(0) = ${-a}\\cdot 1 + ${PP(b)}\\cdot 0 = ${-a}$.`, `$F\\left(\\dfrac{\\pi}{2}\\right) - F(0) = ${b} - (${-a}) = ${a + b}$.`])], `Kết quả bằng $${a + b}$.`) };
  });
  const EC = (p, q) => { const e = p === 0 ? "" : p === 1 ? "e" : p === -1 ? "-e" : p + "e"; if (!e) return String(q); return q === 0 ? e : e + (q > 0 ? " + " : " - ") + Math.abs(q); };
  add(5, B12, "Tích phân $\\int_1^e (a + \\dfrac{b}{x})\\,dx$", SG(B12), r => {
    const a = nzc(r), b = nzc(r), ts = [pw(a, 0), tm("inv", b)], ans = EC(a, b - a); if (a + b === 0) return null;
    const dd = uniq(M(ans), [EC(a, b), EC(a, -a - b), EC(a + b, -a), EC(a, b - 1), EC(b, a - b)].map(M)); if (dd.length < 3) return null;
    return { t: "mc", q: `Giá trị của $\\int_{1}^{e} \\left(${FL(ts)}\\right)dx$ bằng`, a: M(ans), d: SH(r, dd).slice(0, 3), gy: `Trên $[1; e]$: $F(x) = ${a}x + ${b}\\ln x$; $\\ln e = 1$, $\\ln 1 = 0$.`, c: { k: "N", e: `integrate(${PY(ts)}, (x, 1, E))`, fl: FL(ts) },
      lg: LG(`Nguyên hàm của hằng số và của $\\dfrac{1}{x}$.`, [stAnti(ts, FL(ts)), S(`$= ${ans}$.`, `Newton – Leibniz; $\\ln e = 1$, $\\ln 1 = 0$.`, `Thay $x = e$ rồi $x = 1$ vào $F(x) = ${FL(ANTI(ts))}$.`, [`$F(e) = ${EC(a, 0)} ${b < 0 ? "-" : "+"} ${Math.abs(b)}\\ln e = ${EC(a, b)}$.`, `$F(1) = ${a}\\cdot 1 ${b < 0 ? "-" : "+"} ${Math.abs(b)}\\ln 1 = ${a}$.`, `$F(e) - F(1) = ${EC(a, b)} - ${a < 0 ? "(" + a + ")" : a} = ${ans}$.`])], `Chọn $${ans}$.`) };
  });
  add(5, B12, "Tích phân của $ke^x$ với cận $\\ln m$", SG(B12), r => {
    const k = nzc(r), m = R(r, 2, 12), c = R(r, 0, 1) ? nzc(r) : 0, ts = [tm("exp", k)], v = k * (m - 1);
    return { t: "num", q: `Tính $\\int_{0}^{\\ln ${m}} ${FL(ts)}\\,dx$.`, a: String(v), gy: `$e^{\\ln ${m}} = ${m}$ và $e^{0} = 1$.`, c: { k: "N", e: `integrate(${PY(ts)}, (x, 0, log(${m})))`, fl: FL(ts) },
      lg: LG(`Nguyên hàm của $e^{x}$ là $e^{x}$; dùng $e^{\\ln m} = m$.`, [stAnti(ts, FL(ts)), S(`$${k}(e^{\\ln ${m}} - e^{0}) = ${k}(${m} - 1) = ${v}$.`, `Newton – Leibniz; $e^{\\ln a} = a$ ($a > 0$), $e^{0} = 1$.`, `Thay hai cận vào $${FL(ANTI(ts))}$.`, [`$F(\\ln ${m}) = ${k}e^{\\ln ${m}} = ${k}\\cdot ${m} = ${k * m}$.`, `$F(0) = ${k}e^{0} = ${k}$.`, `Hiệu: $${k * m} - ${k < 0 ? "(" + k + ")" : k} = ${v}$.`])], `Kết quả bằng $${v}$.`) };
  });
  add(5, B12, "Tích phân trên đoạn đối xứng $[-a; a]$", SG(B12), r => {
    const a = R(r, 1, 3), ts = [pw(nzc(r), 3), pw(nzc(r) * 3, 2), pw(nzc(r), 1), pw(R(r, -6, 6), 0)];
    return intNum(ts, -a, a, { pt: `Tính trực tiếp bằng Newton – Leibniz (để ý: các hạng tử bậc lẻ cho kết quả $0$ trên đoạn đối xứng).` });
  });
  add(5, B12, "Tích phân của hàm số cho bởi nhiều công thức", SG(B12) + " (tính chất cộng đoạn)", r => {
    const c = R(r, 1, 3), b = c + R(r, 1, 3), k = R(r, 1, 3), m = R(r, 0, 3), f1 = [pw(k * 2, 1), pw(m, 0)], y1 = 2 * k * c + m, f2 = [pw(y1, 0)];
    const I1 = qs(PV(ANTI(f1), c), 0), I2 = Q(y1 * (b - c)), v = qa(I1, I2); if (!okA(FA(v))) return null; const f = x => x <= c ? EV(f1, x) : y1;
    const fig = PLOT({ x0: -0.6, x1: b + 0.8, y0: -y1 * 0.12, y1: y1 * 1.3, sh: [{ f, a: 0, b }], fs: [{ f: x => EV(f1, x), a: 0, b: c }, { f: () => y1, a: c, b }], xt: [c, b], yt: [y1].concat(m ? [m] : []), vl: [{ x: c, y: y1 }, { x: b, y: y1 }] });
    return { t: "num", q: `Cho hàm số $f(x) = \\begin{cases} ${FL(f1)} & \\text{khi } x \\le ${c} \\\\ ${y1} & \\text{khi } x > ${c} \\end{cases}$. Tính $\\int_{0}^{${b}} f(x)\\,dx$.`, a: FA(v), fig, gy: `Tách $\\int_0^{${b}} = \\int_0^{${c}} + \\int_{${c}}^{${b}}$, mỗi đoạn dùng đúng công thức.`,
      c: { k: "N", e: `integrate(${PY(f1)}, (x, 0, ${c})) + integrate(${y1}, (x, ${c}, ${b}))` },
      lg: LG(`Hàm số có hai công thức nên chia đoạn tại $x = ${c}$.`, [S(`$\\int_{0}^{${b}} f = \\int_{0}^{${c}} (${FL(f1)})\\,dx + \\int_{${c}}^{${b}} ${y1}\\,dx$.`, `Tính chất cộng đoạn $\\int_a^b f = \\int_a^c f + \\int_c^b f$.`, `Trên $[0; ${c}]$ dùng $f(x) = ${FL(f1)}$; trên $[${c}; ${b}]$ dùng $f(x) = ${y1}$.`, [`Điểm chia $x = ${c}$ nằm trong $[0; ${b}]$.`]),
        stNL(ANTI(f1), 0, c, I1), S(`$\\int_{${c}}^{${b}} ${y1}\\,dx = ${y1}\\cdot(${b} - ${c}) = ${FX(I2)}$.`, `$\\int_a^b k\\,dx = k(b - a)$.`, `Hằng số $k = ${y1}$.`, [`$${y1}\\cdot ${b - c} = ${FX(I2)}$.`]),
        S(`Tổng: $${FX(I1)} + ${FX(I2)} = ${FX(v)}$.`, `Cộng hai tích phân thành phần.`, `Cộng kết quả hai đoạn.`, [`$${FX(I1)} + ${FX(I2)} = ${FX(v)}$.`])], `$\\int_{0}^{${b}} f(x)\\,dx = ${FX(v)}$.`) };
  });
  add(5, B12, "Tích phân chứa dấu giá trị tuyệt đối $|x - a|$", SG(B12), r => {
    const a = R(r, 1, 6), b = a + R(r, 1, 6), k = R(r, 1, 5), v = Q(k * (a * a + (b - a) * (b - a)), 2); if (!okA(FA(v))) return null; const f = x => k * Math.abs(x - a);
    const fig = PLOT({ x0: -0.8, x1: b + 0.8, y0: -0.6, y1: k * Math.max(a, b - a) * 1.25, sh: [{ f, a: 0, b }], fs: [{ f, a: -0.3, b: b + 0.4 }], xt: [a, b], vl: [{ x: b, y: f(b) }] });
    return { t: "num", q: `Tính $\\int_{0}^{${b}} ${k === 1 ? "" : k}|x - ${a}|\\,dx$ (ghi kết quả dạng số thập phân).`, a: String(qn(v)), fig, gy: `Xét dấu $x - ${a}$ để bỏ trị tuyệt đối, chia đoạn tại $x = ${a}$.`, c: { k: "N", e: `integrate(${k}*Abs(x - ${a}), (x, 0, ${b}))` },
      lg: LG(`Bỏ dấu giá trị tuyệt đối bằng cách chia đoạn tại nghiệm $x = ${a}$.`, [S(`$= \\int_{0}^{${a}} ${k}(${a} - x)dx + \\int_{${a}}^{${b}} ${k}(x - ${a})dx$.`, `$|A| = A$ khi $A \\ge 0$, $|A| = -A$ khi $A < 0$; tính chất cộng đoạn.`, `Trên $[0; ${a}]$: $x - ${a} \\le 0$; trên $[${a}; ${b}]$: $x - ${a} \\ge 0$.`, [`$x \\in [0; ${a}]$: $|x - ${a}| = ${a} - x$.`, `$x \\in [${a}; ${b}]$: $|x - ${a}| = x - ${a}$.`]),
        S(`$${k}\\cdot\\dfrac{${a * a}}{2} + ${k}\\cdot\\dfrac{${(b - a) * (b - a)}}{2} = ${DX(qn(v))}$.`, `$\\int (m - x)dx = mx - \\dfrac{x^{2}}{2} + C$, $\\int (x - m)dx = \\dfrac{x^{2}}{2} - mx + C$.`, `Tính từng tích phân rồi cộng.`,
          [`$\\int_{0}^{${a}} (${a} - x)dx = \\left. \\left(${a}x - \\dfrac{x^{2}}{2}\\right)\\right|_{0}^{${a}} = \\dfrac{${a * a}}{2}$.`, `$\\int_{${a}}^{${b}} (x - ${a})dx = \\left. \\left(\\dfrac{x^{2}}{2} - ${a}x\\right)\\right|_{${a}}^{${b}} = \\dfrac{${(b - a) * (b - a)}}{2}$.`, `Nhân $${k}$ và cộng: $${DX(qn(v))}$.`], `Kiểm tra lại: trên hình đây là tổng diện tích hai tam giác vuông.`)], `Kết quả bằng $${DX(qn(v))}$.`) };
  });
  add(5, B12, "Tích phân của tổ hợp hàm chưa biết và hàm đã biết", SG(B12), r => {
    const b = R(r, 1, 4), p = R(r, -9, 9), m = nzc(r), n = R(r, 1, 6) * 2, I = n * b * b / 2, v = m * p + I; if (!p || !okA(String(v))) return null;
    return { t: "num", q: `Cho $\\int_{0}^{${b}} f(x)\\,dx = ${p}$. Tính $\\int_{0}^{${b}} [${m === 1 ? "" : m === -1 ? "-" : m}f(x) + ${n}x]\\,dx$.`, a: String(v), gy: `Tách tích phân; $\\int_0^{${b}} ${n}x\\,dx = ${n / 2}x^{2}\\Big|_0^{${b}}$.`, c: { k: "N", e: `(${m})*(${p}) + integrate(${n}*x, (x, 0, ${b}))` },
      lg: LG(`Dùng tính chất tuyến tính rồi tính phần đã biết.`, [S(`$= ${m}\\int_{0}^{${b}} f(x)dx + \\int_{0}^{${b}} ${n}x\\,dx$.`, `$\\int_a^b [mf(x) + g(x)]dx = m\\int_a^b f(x)dx + \\int_a^b g(x)dx$.`, `Tách thành hai tích phân.`, [`Phần thứ nhất: $${m}\\cdot ${p < 0 ? "(" + p + ")" : p} = ${m * p}$.`]),
        S(`$\\int_{0}^{${b}} ${n}x\\,dx = ${I}$.`, `$\\int x\\,dx = \\dfrac{x^{2}}{2} + C$.`, `Nguyên hàm $${n / 2}x^{2}$, thay cận.`, [`$${n / 2}\\cdot ${b}^{2} - 0 = ${I}$.`]), S(`$${m * p} + ${I} = ${v}$.`, `Cộng hai phần.`, `Cộng.`, [`$${m * p} + ${I} = ${v}$.`])], `Kết quả bằng $${v}$.`) };
  });
  add(5, B12, "Sắp xếp các tích phân theo giá trị", SG(B12), r => {
    const k = R(r, 1, 4), L = SH(r, [
      { l: `\\int_{0}^{${k}} 2x\\,dx`, e: `integrate(2*x, (x, 0, ${k}))`, v: k * k }, { l: `\\int_{0}^{${k}} 3x^{2}\\,dx`, e: `integrate(3*x**2, (x, 0, ${k}))`, v: k ** 3 },
      { l: `\\int_{1}^{${k + 1}} 1\\,dx`, e: `integrate(1, (x, 1, ${k + 1}))`, v: k }, { l: `\\int_{0}^{\\pi} ${k}\\sin x\\,dx`, e: `integrate(${k}*sin(x), (x, 0, pi))`, v: 2 * k },
      { l: `\\int_{0}^{${k}} 4x^{3}\\,dx`, e: `integrate(4*x**3, (x, 0, ${k}))`, v: k ** 4 }, { l: `\\int_{1}^{e} \\dfrac{${k + 1}}{x}\\,dx`, e: `integrate(${k + 1}/x, (x, 1, E))`, v: k + 1 }]).slice(0, 4);
    if (!distinct(L.map(x => x.v), 1e-3)) return null; const tang = P(r, [0, 1]); L.forEach((x, i) => x.lab = "(" + (i + 1) + ")"); const srt = L.slice().sort((x, y) => tang ? x.v - y.v : y.v - x.v);
    return { t: "order", q: `Sắp xếp các tích phân sau theo giá trị ${tang ? "tăng dần" : "giảm dần"}: ${L.map(x => `${x.lab} $${x.l}$`).join("; ")}.`, items: srt.map(x => x.lab), gy: `Tính từng tích phân bằng nguyên hàm cơ bản.`,
      c: { k: "ORD", es: L.map(x => [x.lab, x.e]), inc: !!tang },
      lg: LG(`Tính giá trị từng tích phân rồi so sánh.`, [S(`Giá trị: ${L.map(x => `${x.lab} $= ${x.v}$`).join("; ")}.`, `Newton – Leibniz: $\\int_a^b f = F(b) - F(a)$; $\\int 2x = x^{2}$, $\\int 3x^{2} = x^{3}$, $\\int 4x^{3} = x^{4}$, $\\int \\sin x = -\\cos x$, $\\int \\dfrac{1}{x} = \\ln|x|$.`, `Tính lần lượt bốn tích phân.`, L.map(x => `${x.lab}: $${x.l} = ${x.v}$.`)),
        S(`Thứ tự: ${srt.map(x => x.lab).join(", ")}.`, `So sánh các số.`, `Xếp ${tang ? "từ nhỏ đến lớn" : "từ lớn đến nhỏ"}.`, [srt.map(x => x.v).join(tang ? " < " : " > ")])], `Thứ tự: ${srt.map(x => x.lab).join(", ")}.`) };
  });

  /* ======================= CẢNH GIỚI 6 – THÔNG HIỂU (diện tích, thể tích, quãng đường) ======================= */
  add(6, B13, "Diện tích hình phẳng dưới parabol", SG(B13), r => {
    const a = R(r, 0, 2), b = a + R(r, 1, 3), p = R(r, 1, 3) * 3, k = R(r, 1, 6), ts = [pw(p, 2), pw(k, 0)], A = ANTI(ts), v = qs(PV(A, b), PV(A, a)); if (!okA(FA(v))) return null; const f = x => EV(ts, x);
    const fig = PLOT({ x0: -0.7, x1: b + 0.7, y0: -f(b) * 0.1, y1: f(b) * 1.15, sh: [{ f, a, b }], fs: [{ f, lab: "y = " + PLAIN(FL(ts)), lx: b - 0.6, dx: -70, dy: -8 }], xt: [a, b].filter(Boolean), vl: [{ x: a, y: f(a) }, { x: b, y: f(b) }] });
    return { t: "num", q: `Tính diện tích hình phẳng giới hạn bởi đồ thị hàm số $y = ${FL(ts)}$, trục hoành và hai đường thẳng $x = ${a}$, $x = ${b}$.`, a: FA(v), fig, gy: `$f(x) > 0$ trên đoạn nên $S = \\int_{${a}}^{${b}} f(x)\\,dx$.`, c: { k: "N", e: `integrate(Abs(${PY(ts)}), (x, ${a}, ${b}))`, fl: FL(ts) },
      lg: LG(`Hàm số luôn dương nên diện tích bằng tích phân của hàm số.`, [S(`$S = \\int_{${a}}^{${b}} (${FL(ts)})\\,dx$.`, `$S = \\int_a^b |f(x)|\\,dx$.`, `Vì $${FL(ts)} > 0$ với mọi $x$ nên bỏ được dấu giá trị tuyệt đối.`, [`$|${FL(ts)}| = ${FL(ts)}$.`]), stAnti(ts, FL(ts)), stNL(A, a, b, v)], `$S = ${FX(v)}$.`) };
  });
  add(6, B13, "Diện tích hình phẳng giữa parabol và trục hoành", SG(B13), r => {
    const p = R(r, -4, 3), q = p + R(r, 2, 6), a = P(r, [1, 2, 3, 6]), L = q - p, v = Q(a * L * L * L, 6); if (!okA(FA(v))) return null;
    const ts = [pw(-a, 2), pw(a * (p + q), 1), pw(-a * p * q, 0)], f = x => EV(ts, x), top = a * L * L / 4;
    const fig = PLOT({ x0: Math.min(p, 0) - 0.8, x1: Math.max(q, 0) + 0.8, y0: -top * 0.35, y1: top * 1.3, sh: [{ f, a: p, b: q }], fs: [{ f }], xt: [p, q].filter(Boolean) });
    return { t: "num", q: `Tính diện tích hình phẳng giới hạn bởi parabol $y = ${FL(ts)}$ và trục hoành.`, a: FA(v), fig, gy: `Tìm giao điểm với $Ox$ làm cận; trên đoạn giữa hai nghiệm, parabol nằm trên $Ox$.`,
      c: { k: "N", e: `integrate(Abs(${PY(ts)}), (x, ${p}, ${q}))`, fl: FL(ts) },
      lg: LG(`Cận của tích phân là hoành độ giao điểm của parabol với trục hoành.`, [S(`Giao điểm: $x = ${p}$, $x = ${q}$.`, `Giải phương trình $f(x) = 0$.`, `Phương trình $${FL(ts)} = 0$.`, [`$${FL(ts)} = ${a === 1 ? "-" : -a}(${XM(p)})(${XM(q)})$.`, `Nghiệm $x = ${p}$, $x = ${q}$.`]),
        S(`$S = \\int_{${p}}^{${q}} (${FL(ts)})\\,dx$.`, `$S = \\int_a^b |f(x)|\\,dx$; giữa hai nghiệm, parabol bề lõm xuống có $f(x) \\ge 0$.`, `Bỏ dấu giá trị tuyệt đối vì $f(x) \\ge 0$ trên $[${p}; ${q}]$.`, [`Hệ số $x^{2}$ âm nên $f(x) \\ge 0$ giữa hai nghiệm.`]), stAnti(ts, FL(ts)), stNL(ANTI(ts), p, q, v)], `$S = ${FX(v)}$.`) };
  });
  add(6, B13, "Diện tích hình phẳng giữa parabol và đường thẳng qua gốc", SG(B13), r => {
    const m = R(r, 1, 3), k = R(r, 1, 6) * m, K = k / m, v = Q(k * k * k, 6 * m * m), c0 = R(r, -5, 5); if (!okA(FA(v)) || K > 5) return null;
    const t1 = [pw(m, 2), pw(c0, 0)], t2 = [pw(k, 1), pw(c0, 0)], f = x => m * x * x + c0, g = x => k * x + c0, d = [pw(k, 1), pw(-m, 2)];
    const fig = PLOT({ x0: -0.8, x1: K + 0.9, y0: Math.min(0, c0) - 0.8, y1: Math.max(0, c0) + k * K * 1.25, sh: [{ f: g, g: f, a: 0, b: K }], fs: [{ f, lab: "y = " + PLAIN(FL(t1)), lx: K + 0.3, dx: 4, dy: 18 }, { f: g, lab: "y = " + PLAIN(FL(t2)), lx: K + 0.5, dx: -54, dy: -4 }], xt: [K], vl: [{ x: K, y: g(K) }] });
    return { t: "num", q: `Tính diện tích hình phẳng giới hạn bởi parabol $y = ${FL(t1)}$ và đường thẳng $y = ${FL(t2)}$.`, a: FA(v), fig, gy: `Giao điểm $x = 0$, $x = ${K}$; trên đoạn đó đường thẳng nằm trên parabol.`,
      c: { k: "N", e: `integrate(Abs((${PY(t2)}) - (${PY(t1)})), (x, 0, ${K}))` },
      lg: LG(`Tìm giao điểm, rồi tích phân hiệu "trên trừ dưới".`, [S(`Giao điểm: $x = 0$, $x = ${K}$.`, `Hoành độ giao điểm là nghiệm của $f(x) = g(x)$.`, `$${FL(t1)} = ${FL(t2)}$.`, [`Chuyển vế, $${c0 ? FL([pw(c0, 0)]) : "0"}$ ở hai vế triệt tiêu: $${FL([pw(m, 2), pw(-k, 1)])} = 0$ nên $${m === 1 ? "" : m}x(x - ${K}) = 0$.`, `$x = 0$ hoặc $x = ${K}$.`]),
        S(`$S = \\int_{0}^{${K}} (${FL(d)})\\,dx$.`, `$S = \\int_a^b |f(x) - g(x)|\\,dx$.`, `Trên $(0; ${K})$, đường thẳng nằm trên parabol (thử $x = ${DX(K / 2)}$) nên $|(${FL(t2)}) - (${FL(t1)})| = ${FL(d)}$.`, [`Lấy hàm trên trừ hàm dưới.`]), stAnti(d, FL(d)), stNL(ANTI(d), 0, K, v)], `$S = ${FX(v)}$.`) };
  });
  add(6, B13, "Thể tích khối tròn xoay sinh bởi $y = \\sqrt{kx}$", SG(B13), r => {
    const k = R(r, 1, 15), b = R(r, 1, 8), V = Q(k * b * b, 2), ts = [pw(k, 1)], A = `${FX(V) === "1" ? "" : FX(V)}\\pi`, f = x => Math.sqrt(k * x);
    const d = [`${FX(Q(k * b * b * b, 3))}\\pi`, `${FX(V)}`, `${FX(qm(V, 2))}\\pi`, `${FX(Q(2 * b * Math.sqrt(k * b) * 1e6 | 0, 1e6))}\\pi`].map(s => s.replace(/^1\\pi/, "\\pi"));
    const dd = uniq(M(A), d.map(M)).slice(0, 3); if (dd.length < 3) return null;
    const fig = PLOT({ x0: -0.6, x1: b + 0.8, y0: -f(b) * 1.3, y1: f(b) * 1.3, H: 220, sh: [{ f, a: 0, b }], fs: [{ f, a: 0 }], rot: { f, a: 0, b }, xt: [b], vl: [{ x: b, y: f(b) }] });
    return { t: "mc", q: `Cho hình phẳng giới hạn bởi đồ thị $y = \\sqrt{${k === 1 ? "" : k}x}$, trục hoành và đường thẳng $x = ${b}$. Thể tích khối tròn xoay tạo thành khi quay hình phẳng đó quanh trục $Ox$ bằng`, a: M(A), d: dd, fig,
      gy: `$V = \\pi\\int_0^{${b}} (\\sqrt{${k}x})^{2}dx = \\pi\\int_0^{${b}} ${k}x\\,dx$.`, c: { k: "N", e: `pi*integrate(${k}*x, (x, 0, ${b}))` },
      lg: LG(`Dùng công thức thể tích khối tròn xoay; bình phương căn làm mất căn.`, [S(`$V = \\pi\\int_{0}^{${b}} ${k === 1 ? "" : k}x\\,dx$.`, `$V = \\pi\\int_a^b f^{2}(x)\\,dx$.`, `$f(x) = \\sqrt{${k}x}$ nên $f^{2}(x) = ${k}x$; cận từ giao điểm $x = 0$ (khi $\\sqrt{${k}x} = 0$) đến $x = ${b}$.`, [`$f^{2}(x) = ${k}x$.`, `Cận: $a = 0$, $b = ${b}$.`]),
        S(`$V = \\pi\\cdot ${FX(Q(k, 2))}x^{2}\\Big|_{0}^{${b}} = ${A}$.`, `$\\int x\\,dx = \\dfrac{x^{2}}{2} + C$.`, `Thay cận.`, [`$\\pi\\cdot ${FX(Q(k, 2))}\\cdot ${b * b} = ${A}$.`])], `Chọn $V = ${A}$.`) };
  });
  add(6, B12, "Quãng đường ô tô phanh đến khi dừng", TND + " (ô tô hãm phanh)", r => {
    const a = P(r, [1, 2, 3, 4, 5, 6, 8, 10, 12]), t0 = R(r, 2, 12), v0 = a * t0, s = v0 * t0 / 2, xe = P(r, ["ô tô", "xe khách", "xe tải", "tàu điện", "xe buýt"]); if (!okA(String(s)) || v0 > 40) return null; const ts = [pw(v0, 0), pw(-a, 1)], f = x => v0 - a * x;
    const fig = PLOT({ x0: -0.6, x1: t0 * 1.25, y0: -v0 * 0.1, y1: v0 * 1.2, sh: [{ f, a: 0, b: t0 }], fs: [{ f, a: 0, b: t0 * 1.05, lab: "v(t)", lx: t0 * 0.35, dx: 6, dy: -8 }], xl: "t", yl: "v", xt: [t0], yt: [v0] });
    return { t: "num", q: `Một ${xe} đang chạy thì người lái đạp phanh; từ thời điểm đó ${xe} chuyển động chậm dần đều với vận tốc $v(t) = ${v0} - ${a}t$ (m/s), $t$ tính bằng giây. Hỏi từ lúc đạp phanh đến khi dừng hẳn, ${xe} đi được bao nhiêu mét?`, a: String(s), fig,
      gy: `Ô tô dừng khi $v(t) = 0$; quãng đường $s = \\int_0^{t_0} v(t)\\,dt$.`, c: { k: "N", e: `integrate(${v0} - ${a}*x, (x, 0, ${v0}/${a}))` },
      lg: LG(`Tìm thời điểm dừng, rồi tích phân vận tốc từ $0$ đến thời điểm đó.`, [S(`Dừng khi $${v0} - ${a}t = 0$, tức $t = ${t0}$.`, `Xe dừng hẳn khi vận tốc bằng $0$.`, `Giải $v(t) = 0$.`, [`$${a}t = ${v0}$ nên $t = ${t0}$ (giây).`]),
        S(`$s = \\int_{0}^{${t0}} (${v0} - ${a}t)\\,dt = ${s}$.`, `Quãng đường $s = \\int_a^b v(t)\\,dt$ khi $v(t) \\ge 0$; $\\int (m - kt)dt = mt - \\dfrac{kt^{2}}{2} + C$.`, `Nguyên hàm $${v0}t - ${FX(Q(a, 2))}t^{2}$, thay cận $${t0}$ và $0$.`, [`$F(${t0}) = ${v0}\\cdot ${t0} - ${FX(Q(a, 2))}\\cdot ${t0 * t0} = ${v0 * t0} - ${a * t0 * t0 / 2} = ${s}$.`, `$F(0) = 0$.`], `Kiểm tra lại: đây là diện tích tam giác vuông cạnh $${t0}$ và $${v0}$: $\\dfrac{${t0}\\cdot ${v0}}{2} = ${s}$.`)], `Từ lúc phanh đến khi dừng, ${xe} đi được $${s}$ m.`) };
  });
  add(6, B13, "Diện tích khi hàm số đổi dấu (đúng/sai)", TND, r => {
    const m = R(r, 1, 5), b = m + R(r, 1, 5), k = R(r, 1, 4), ts = [pw(k, 1), pw(-k * m, 0)], sig = Q(k * (b * b - 2 * m * b), 2), area = Q(k * (m * m + (b - m) * (b - m)), 2), useSig = P(r, [true, false]);
    if (qeq(sig, area) || !okA(FA(area))) return null; const cv = useSig ? sig : area, f = x => EV(ts, x);
    const fig = PLOT({ x0: -0.6, x1: b + 0.7, y0: -k * m * 1.25, y1: k * Math.max(b - m, 1) * 1.25, sh: [{ f, a: 0, b }], fs: [{ f, lab: "y = " + PLAIN(FL(ts)), lx: b, dx: -60, dy: -6 }], xt: [m, b] });
    return { t: "tf", q: `Gọi $S$ là diện tích hình phẳng giới hạn bởi đường thẳng $y = ${FL(ts)}$, trục hoành và hai đường thẳng $x = 0$, $x = ${b}$. Khẳng định: "$S = ${FX(cv)}$."`, a: !useSig, fig, gy: `Hàm số đổi dấu tại $x = ${m}$: phải tách đoạn, lấy giá trị tuyệt đối từng phần.`,
      c: { k: "N", e: `integrate(Abs(${PY(ts)}), (x, 0, ${b}))`, v: `${cv.p}/${cv.q}` },
      lg: LG(`$S = \\int_0^{${b}} |f(x)|\\,dx$, không phải $\\int_0^{${b}} f(x)\\,dx$, vì $f$ âm trên $(0; ${m})$.`, [S(`$S = \\int_{0}^{${m}} (${FL(ts.map(neg1))})dx + \\int_{${m}}^{${b}} (${FL(ts)})dx$.`, `$S = \\int_a^b |f(x)|\\,dx$; tách đoạn tại nghiệm của $f$.`, `$f(x) = ${FL(ts)} < 0$ khi $x < ${m}$ và $> 0$ khi $x > ${m}$.`, [`Nghiệm $x = ${m}$.`]),
        S(`$S = ${FX(Q(k * m * m, 2))} + ${FX(Q(k * (b - m) * (b - m), 2))} = ${FX(area)}$.`, `Diện tích tam giác vuông (hoặc Newton – Leibniz cho từng đoạn).`, `Hai phần là hai tam giác vuông.`, [`Phần dưới $Ox$: $\\dfrac{1}{2}\\cdot ${m}\\cdot ${k * m} = ${FX(Q(k * m * m, 2))}$.`, `Phần trên $Ox$: $\\dfrac{1}{2}\\cdot ${b - m}\\cdot ${k * (b - m)} = ${FX(Q(k * (b - m) * (b - m), 2))}$.`, `Còn $\\int_0^{${b}} f(x)dx = ${FX(sig)}$ (đã bị trừ bớt phần âm).`])],
        `Khẳng định ${useSig ? "Sai" : "Đúng"} ($S = ${FX(area)}$).`) };
  });
  add(6, B13, "Thể tích vật thể có mặt cắt là hình vuông / hình chữ nhật", SG(B13), r => {
    const sq = P(r, [true, false]), c = R(r, 1, 5), d0 = R(r, 1, 6), a = R(r, 0, 3), b = a + R(r, 1, 5), kS = sq ? c * c : c * d0, V = Q(kS * (b * b - a * a), 2); if (!okA(String(qn(V)))) return null;
    const shp = sq ? `hình vuông cạnh $${c === 1 ? "" : c}\\sqrt{x}$` : `hình chữ nhật có hai kích thước là $${c === 1 ? "" : c}\\sqrt{x}$ và $${d0 === 1 ? "" : d0}\\sqrt{x}$`;
    return { t: "num", q: `Một vật thể nằm giữa hai mặt phẳng $x = ${a}$ và $x = ${b}$. Mặt cắt của vật thể bởi mặt phẳng vuông góc với $Ox$ tại điểm có hoành độ $x$ ($${a} \\le x \\le ${b}$) là ${shp}. Tính thể tích vật thể.`,
      a: String(qn(V)), fig: SLICE({ a, b }), gy: `Diện tích mặt cắt $S(x) = ${kS}x$; $V = \\int_{${a}}^{${b}} S(x)\\,dx$.`, c: { k: "N", e: sq ? `integrate((${c}*sqrt(x))**2, (x, ${a}, ${b}))` : `integrate(${c}*sqrt(x)*${d0}*sqrt(x), (x, ${a}, ${b}))` },
      lg: LG(`Tính diện tích mặt cắt rồi lấy tích phân theo $x$.`, [S(`$S(x) = ${kS === 1 ? "" : kS}x$.`, sq ? `Diện tích hình vuông cạnh $u$ là $u^{2}$.` : `Diện tích hình chữ nhật bằng tích hai kích thước.`, sq ? `Cạnh $u = ${c}\sqrt{x}$.` : `Hai kích thước $${c}\sqrt{x}$ và $${d0}\sqrt{x}$; $\sqrt{x}\cdot\sqrt{x} = x$.`,
        [sq ? `$S(x) = (${c}\\sqrt{x})^{2} = ${c * c}x$.` : `$S(x) = ${c}\\sqrt{x}\\cdot ${d0}\\sqrt{x} = ${kS}x$.`]),
        S(`$V = \\int_{${a}}^{${b}} ${kS}x\\,dx = ${DX(qn(V))}$.`, `$V = \\int_a^b S(x)\\,dx$; $\\int x\\,dx = \\dfrac{x^{2}}{2} + C$.`, `Nguyên hàm của $${kS}x$ là $${FX(Q(kS, 2))}x^{2}$.`, [`$${FX(Q(kS, 2))}(${b}^{2} - ${a}^{2}) = ${FX(Q(kS, 2))}\\cdot ${b * b - a * a} = ${DX(qn(V))}$.`])], `$V = ${DX(qn(V))}$.`) };
  });
  add(6, B13, "Thể tích khối nón, nón cụt bằng tích phân", SG(B13), r => {
    const k = R(r, 1, 5), m = R(r, 0, 5), h = R(r, 1, 6), ts = [pw(k, 1), pw(m, 0)], V = qa(qa(Q(k * k * h * h * h, 3), Q(k * m * h * h)), Q(m * m * h)); if (!okA(FA(V))) return null; const f = x => k * x + m, fl = FL(ts);
    const fig = PLOT({ x0: -0.6, x1: h + 0.8, y0: -f(h) * 1.3, y1: f(h) * 1.3, H: 220, sh: [{ f, a: 0, b: h }], fs: [{ f, a: 0, b: h }], rot: { f, a: 0, b: h }, xt: [h], vl: [{ x: h, y: f(h) }] });
    const sq = [pw(k * k, 2), pw(2 * k * m, 1), pw(m * m, 0)];
    return { t: "num", q: `Quay hình phẳng giới hạn bởi đường thẳng $y = ${fl}$, trục hoành và hai đường thẳng $x = 0$, $x = ${h}$ quanh trục $Ox$ ta được khối ${m ? "nón cụt" : "nón"} có thể tích $V = a\\pi$. Tìm $a$ (ghi dạng số nguyên hoặc phân số $\\frac{p}{q}$ tối giản).`, a: FA(V), fig, gy: `$V = \\pi\\int_0^{${h}} (${fl})^{2}dx$; khai triển bình phương trước.`,
      c: { k: "N", e: `integrate((${PY(ts)})**2, (x, 0, ${h}))` },
      lg: LG(`Khối ${m ? "nón cụt" : "nón"} là khối tròn xoay sinh bởi một đoạn thẳng.`, [S(`$V = \\pi\\int_{0}^{${h}} (${FL(sq)})\\,dx$.`, `$V = \\pi\\int_a^b f^{2}(x)\\,dx$; $(A + B)^{2} = A^{2} + 2AB + B^{2}$.`, `$f(x) = ${fl}$ nên $f^{2}(x) = ${FL(sq)}$.`, [`$(${fl})^{2} = ${FL(sq)}$.`]),
        stAnti(sq, FL(sq)), S(`$V = ${FX(V)}\\pi$.`, `Newton – Leibniz.`, `Thay cận $${h}$ và $0$ vào $${FL(ANTI(sq))}$.`, [`$F(${h}) = ${subX(ANTI(sq), h)} = ${FX(PV(ANTI(sq), h))}$; $F(0) = 0$.`, `$V = ${FX(V)}\\pi$.`])], `$a = ${FX(V)}$.`) };
  });
  add(6, B13, "Xác định cận tích phân diện tích (kéo thả)", SG(B13), r => {
    const p = R(r, -5, 2), q = p + R(r, 2, 6), al = P(r, [1, 2, -1, 3]), ts = [pw(al, 2), pw(-al * (p + q), 1), pw(al * p * q, 0)], f = x => EV(ts, x); if (p === 0 || q === 0) return null;
    const sl = [String(p), String(q)], ex = uniq("", [String(-p), String(-q), String(p + q), String(p * q), "0"]).filter(x => !sl.includes(x)).slice(0, 3);
    const ext = Math.abs(al) * (q - p) * (q - p) / 4, fig = PLOT({ x0: Math.min(p, 0) - 0.8, x1: Math.max(q, 0) + 0.8, y0: al > 0 ? -ext * 1.3 : -ext * 0.5, y1: al > 0 ? ext * 0.5 : ext * 1.3, sh: [{ f: () => 0, g: f, a: p, b: q }], fs: [{ f }], xt: [p, q] });
    return { t: "fill", q: `Hình phẳng giới hạn bởi parabol $y = ${FL(ts)}$ và trục hoành có diện tích $S = \\int_{a}^{b} |${FL(ts)}|\\,dx$ với $a < b$. Kéo số thích hợp: $a =$ [[1]], $b =$ [[2]].`, slots: sl, extra: ex, fig,
      gy: `Cận là nghiệm của phương trình $${FL(ts)} = 0$.`, c: { k: "ROOTS", f: PY(ts) },
      lg: LG(`Hình phẳng giới hạn bởi một đồ thị và $Ox$: cận là hoành độ giao điểm.`, [S(`$${FL(ts)} = 0$ có nghiệm $x = ${p}$, $x = ${q}$.`, `Phân tích tam thức bậc hai thành nhân tử: $\\alpha x^{2} - \\alpha(p + q)x + \\alpha pq = \\alpha(x - p)(x - q)$.`, `Giải phương trình bậc hai.`, [`$${FL(ts)} = ${al === 1 ? "" : al === -1 ? "-" : al}(x ${p > 0 ? "-" : "+"} ${Math.abs(p)})(x ${q > 0 ? "-" : "+"} ${Math.abs(q)})$.`, `Nghiệm nhỏ $a = ${p}$, nghiệm lớn $b = ${q}$.`])], `$a = ${p}$, $b = ${q}$.`) };
  });
  add(6, B13, "Công thức diện tích khi đồ thị cắt trục hoành", SG(B13), r => {
    const a0 = R(r, -2, 0), p = a0 - R(r, 1, 2), q = R(r, 1, 4), b = q + R(r, 1, 4), FN = P(r, ["f", "g", "h"]), sg = P(r, [1, -1]) * R(r, 1, 3), ts = [pw(1, 2), pw(-(p + q), 1), pw(p * q, 0)].map(t => Object.assign({}, t, { c: qm(t.c, sg) })), f = x => EV(ts, x), s = qn(ts[0].c) > 0 ? 1 : -1;
    const A = s > 0 ? `-\\int_{${a0}}^{${q}} ${FN}(x)\\,dx + \\int_{${q}}^{${b}} ${FN}(x)\\,dx` : `\\int_{${a0}}^{${q}} ${FN}(x)\\,dx - \\int_{${q}}^{${b}} ${FN}(x)\\,dx`;
    const d = [`\\int_{${a0}}^{${b}} ${FN}(x)\\,dx`, s > 0 ? `\\int_{${a0}}^{${q}} ${FN}(x)\\,dx - \\int_{${q}}^{${b}} ${FN}(x)\\,dx` : `-\\int_{${a0}}^{${q}} ${FN}(x)\\,dx + \\int_{${q}}^{${b}} ${FN}(x)\\,dx`, `\\int_{${a0}}^{${q}} ${FN}(x)\\,dx + \\int_{${q}}^{${b}} ${FN}(x)\\,dx\\,\\cdot (-1)^{${R(r, 2, 3)}}`];
    const I1 = NINT(f, a0, q), I2 = NINT(f, q, b), ar = NINT(x => Math.abs(f(x)), a0, b); if (!distinct([ar, I1 + I2, -ar, Math.abs(I1 + I2)])) return null;
    const yl = Math.max(...[0, q / 2, b].map(x => Math.abs(f(x)))) * 1.3;
    const fig = PLOT({ x0: a0 - 0.8, x1: b + 0.7, y0: -yl, y1: yl, sh: [{ f, a: a0, b }], fs: [{ f, lab: "y = " + FN + "(x)", lx: b - 0.1, dx: -58 }], xt: [a0, q, b].filter(Boolean) });
    const dd = uniq(M("S = " + A), [d[0], d[1], `\\left|\\int_{${a0}}^{${b}} ${FN}(x)\\,dx\\right|`].map(x => M("S = " + x)));
    return { t: "mc", q: `Cho đồ thị hàm số $y = ${FN}(x)$ như hình (đồ thị cắt trục hoành tại $x = ${q}$ trên đoạn $[${a0}; ${b}]$). Diện tích $S$ của phần tô màu (giới hạn bởi đồ thị, trục hoành, $x = ${a0}$, $x = ${b}$) là`, a: M("S = " + A), d: dd.slice(0, 3), fig,
      gy: `Trên đoạn nào đồ thị nằm dưới $Ox$ thì $|${FN}(x)| = -${FN}(x)$.`, c: { k: "MCS", f: PY(ts), a0, b, q, fn: FN },
      lg: LG(`Tách đoạn tại giao điểm $x = ${q}$, đọc dấu của $f$ trên từng đoạn từ hình.`, [S(`Trên $[${a0}; ${q}]$: $${FN}(x) ${s > 0 ? "\\le" : "\\ge"} 0$; trên $[${q}; ${b}]$: $${FN}(x) ${s > 0 ? "\\ge" : "\\le"} 0$.`, `$S = \\int_a^b |${FN}(x)|\\,dx$ và $|${FN}(x)| = ${FN}(x)$ khi $${FN}(x) \\ge 0$, $|${FN}(x)| = -${FN}(x)$ khi $${FN}(x) \\le 0$.`, `Đồ thị ${s > 0 ? "nằm dưới" : "nằm trên"} $Ox$ trên $(${a0}; ${q})$ và ${s > 0 ? "nằm trên" : "nằm dưới"} $Ox$ trên $(${q}; ${b})$.`, [`Phần đồ thị dưới trục hoành phải đổi dấu.`]),
        S(`$S = ${A}$.`, `Tính chất cộng đoạn.`, `Ghép hai đoạn với dấu thích hợp.`, [`$S = \\int_{${a0}}^{${q}} |${FN}(x)|dx + \\int_{${q}}^{${b}} |${FN}(x)|dx = ${A}$.`], `Lỗi hay gặp: dùng $\\int_{${a0}}^{${b}} ${FN}(x)\\,dx$ – phần âm bị trừ đi.`)], `Chọn $S = ${A}$.`) };
  });
  /* ======================= CẢNH GIỚI 7 – VẬN DỤNG (1) ======================= */
  add(7, B11, "Nguyên hàm của $ae^x + bx$ thoả điều kiện, tính giá trị gần đúng", SG(B11), r => {
    const a = nzc(r), b = nzc(r) * 2, c = R(r, -9, 9), ts = [tm("exp", a), pw(b, 1)], Cc = c - a, v = a * Math.E + b / 2 + Cc, o = AR(v); if (!o) return null;
    return { t: "num", q: `Cho $F(x)$ là một nguyên hàm của $f(x) = ${FL(ts)}$ thoả mãn $F(0) = ${c}$. Tính $F(1)$${RT(o)}.`, a: o.a, gy: `$F(x) = ${a}e^{x} + ${FX(Q(b, 2))}x^{2} + C$; $F(0) = ${a} + C$.`,
      c: { k: "N", e: `integrate(${PY(ts)}, (x, 0, 1)) + (${c})`, rd: o.d, fl: FL(ts) },
      lg: LG(`Tìm họ nguyên hàm, dùng $F(0)$ tìm $C$, rồi thay $x = 1$ ($e \\approx 2{,}71828$).`, [stAnti(ts),
        S(`$C = ${Cc}$.`, `$e^{0} = 1$.`, `Thay $x = 0$: $F(0) = ${a}e^{0} + 0 + C = ${a} + C$.`, [`$${a} + C = ${c}$ nên $C = ${Cc}$.`]),
        S(`$F(1) = ${a}e + ${FXp(Q(b, 2))} + ${PP(Cc)} ${o.ap}$.`, `Thay số; $e \\approx 2{,}71828$.`, `Thay $x = 1$ vào $F(x) = ${FL(ANTI(ts))} ${Cc < 0 ? "-" : "+"} ${Math.abs(Cc)}$.`, [`$F(1) = ${a}e ${b / 2 >= 0 ? "+" : "-"} ${FX(Q(Math.abs(b), 2))} ${Cc < 0 ? "-" : "+"} ${Math.abs(Cc)} = ${a}e ${b / 2 + Cc >= 0 ? "+" : "-"} ${FX(Q(Math.abs(b + 2 * Cc), 2))}$.`, `$\\approx ${DX(cl(v).toFixed(4))}$, làm tròn: $${o.x}$.`])], `$F(1) \\approx ${o.x}$.`) };
  });
  add(7, B11, "Tìm hàm số khi biết đạo hàm cấp hai", SG(B11), r => {
    const a = R(r, 1, 4) * 6 * P(r, [1, -1]), b = nzc(r) * 2, p = R(r, -9, 9), q = R(r, -9, 9), X = P(r, [1, 2, -1, 3]);
    const f1 = [pw(a / 2, 2), pw(b, 1), pw(p, 0)], f0 = [pw(a / 6, 3), pw(b / 2, 2), pw(p, 1), pw(q, 0)], v = PV(f0, X); if (!okA(FA(v))) return null;
    return { t: "num", q: `Cho hàm số $f(x)$ có $f''(x) = ${FL([pw(a, 1), pw(b, 0)])}$, $f'(0) = ${p}$ và $f(0) = ${q}$. Tính $f(${X})$.`, a: FA(v), gy: `$f'(x)$ là một nguyên hàm của $f''(x)$; $f(x)$ là một nguyên hàm của $f'(x)$.`,
      c: { k: "N", e: `integrate(integrate(${a}*t + ${b}, (t, 0, x)) + ${p}, (x, 0, ${X})) + ${q}` },
      lg: LG(`Lấy nguyên hàm hai lần, mỗi lần dùng một điều kiện để tìm hằng số.`, [S(`$f'(x) = ${FL(f1)}$.`, `$f'(x) = \\int f''(x)dx$.`, `Lấy nguyên hàm $${FL([pw(a, 1), pw(b, 0)])}$ được $${FL(f1.slice(0, 2))} + C_1$; $f'(0) = C_1 = ${p}$.`, [`$\\int (${FL([pw(a, 1), pw(b, 0)])})dx = ${FL(f1.slice(0, 2))} + C_1$.`, `$f'(0) = C_1 = ${p}$.`]),
        S(`$f(x) = ${FL(f0)}$.`, `$f(x) = \\int f'(x)dx$.`, `Lấy nguyên hàm $f'(x)$ được $${FL(f0.slice(0, 3))} + C_2$; $f(0) = C_2 = ${q}$.`, nz(f1).map(STEP1).concat([`$f(0) = C_2 = ${q}$.`])),
        S(`$f(${X}) = ${FX(v)}$.`, `Thay số.`, `Thay $x = ${X}$.`, [`$f(${X}) = ${subX(f0, X)} = ${FX(v)}$.`])], `$f(${X}) = ${FX(v)}$.`) };
  });
  add(7, B11, "Nguyên hàm của $k\\tan^2 x + m$", SG(B11) + " (dùng $\\tan^2x = \\dfrac{1}{\\cos^2x} - 1$)", r => {
    const k = nzc(r), m = R(r, -9, 9), A = FL([tm("tan", k), pw(m - k, 1)]) + " + C", fl = `${k === 1 ? "" : k === -1 ? "-" : k}\\tan^{2}x${m ? (m > 0 ? " + " : " - ") + Math.abs(m) : ""}`;
    const d = [FL([tm("tan", k), pw(m + k, 1)]), CO(Q(k, 3)) + "\\tan^{3}x" + (m ? (m > 0 ? " + " : " - ") + (Math.abs(m) === 1 ? "" : Math.abs(m)) + "x" : ""), FL([tm("tan", k), pw(m, 1)]), FL([tm("cot", -k), pw(m - k, 1)])].map(x => M(x + " + C"));
    const dd = uniq(M(A), d); if (dd.length < 3) return null;
    return { t: "mc", q: `Họ tất cả các nguyên hàm của hàm số $f(x) = ${fl}$ trên khoảng $\\left(-\\dfrac{\\pi}{2}; \\dfrac{\\pi}{2}\\right)$ là`, a: M(A), d: SH(r, dd).slice(0, 3), gy: `Viết $\\tan^{2}x = \\dfrac{1}{\\cos^{2}x} - 1$.`, c: { k: "F", f: `${k}*tan(x)**2 + ${m}` },
      lg: LG(`Không có công thức trực tiếp cho $\\tan^{2}x$; biến đổi về $\\dfrac{1}{\\cos^{2}x}$.`, [S(`$f(x) = ${FL([tm("sec2", k), pw(m - k, 0)])}$.`, `$1 + \\tan^{2}x = \\dfrac{1}{\\cos^{2}x}$.`, `Thay $\\tan^{2}x = \\dfrac{1}{\\cos^{2}x} - 1$ rồi gom hằng số.`, [`$${k}\\tan^{2}x = \\dfrac{${k}}{\\cos^{2}x} - ${PP(k)}$.`, `$f(x) = ${FL([tm("sec2", k), pw(m - k, 0)])}$.`]), stAnti([tm("sec2", k), pw(m - k, 0)])], `Chọn $${A}$.`) };
  });
  add(7, B11, "Nguyên hàm của $k\\sin^2\\dfrac{x}{2}$, $k\\cos^2\\dfrac{x}{2}$", SG(B11) + " (công thức hạ bậc)", r => {
    const k = R(r, 1, 9) * 2 * P(r, [1, -1]), sn = P(r, [true, false]), h = k / 2, ts = [pw(h, 0), tm("cos", sn ? -h : h)], A = FL(ANTI(ts)) + " + C", fl = `${k === 1 ? "" : k === -1 ? "-" : k}\\${sn ? "sin" : "cos"}^{2}\\dfrac{x}{2}`;
    const d = [FL([pw(h, 1), tm("sin", sn ? h : -h)]), FL([pw(k, 1), tm("sin", sn ? -h : h)]), FL([pw(h, 1), tm("cos", sn ? h : -h)]), CO(Q(k, 3)) + "\\" + (sn ? "sin" : "cos") + "^{3}\\dfrac{x}{2}"].map(x => M(x + " + C"));
    const dd = uniq(M(A), d); if (dd.length < 3) return null;
    return { t: "mc", q: `Họ tất cả các nguyên hàm của hàm số $f(x) = ${fl}$ là`, a: M(A), d: SH(r, dd).slice(0, 3), gy: `Hạ bậc: $\\${sn ? "sin" : "cos"}^{2}\\dfrac{x}{2} = \\dfrac{1 ${sn ? "-" : "+"} \\cos x}{2}$.`, c: { k: "F", f: `${k}*${sn ? "sin" : "cos"}(x/2)**2` },
      lg: LG(`Dùng công thức hạ bậc để đưa về $\\cos x$.`, [S(`$f(x) = ${FL(ts)}$.`, `$\\sin^{2}\\dfrac{x}{2} = \\dfrac{1 - \\cos x}{2}$, $\\cos^{2}\\dfrac{x}{2} = \\dfrac{1 + \\cos x}{2}$.`, `Thay công thức hạ bậc rồi nhân $${k}$ vào.`, [`$${fl} = ${k}\\cdot\\dfrac{1 ${sn ? "-" : "+"} \\cos x}{2} = ${FL(ts)}$.`]), stAnti(ts)], `Chọn $${A}$.`) };
  });
  add(7, B11, "Nguyên hàm của tích hai hàm mũ $a^x b^x$", SG(B11) + " ($a^x b^x = (ab)^x$)", r => {
    const [a, b] = SH(r, [2, 3, 5, 7]).slice(0, 2), k = nzc(r), ab = a * b, ts = [tm("ax", k, { a: ab })], A = FL(ANTI(ts)) + " + C", kk = k === 1 ? "" : k === -1 ? "-" : k + "\\cdot ";
    const d = [`\\dfrac{${kk}${a}^{x}${b}^{x}}{\\ln ${a}\\cdot\\ln ${b}} + C`, `${kk}${ab}^{x}\\ln ${ab} + C`, `${kk}\\dfrac{${a}^{x}}{\\ln ${a}}\\cdot\\dfrac{${b}^{x}}{\\ln ${b}} + C`, `\\dfrac{${kk}${ab}^{x + 1}}{x + 1} + C`].map(M);
    const dd = uniq(M(A), d); if (dd.length < 3) return null;
    return { t: "mc", q: `Họ tất cả các nguyên hàm của hàm số $f(x) = ${kk}${a}^{x}\\cdot ${b}^{x}$ là`, a: M(A), d: SH(r, dd).slice(0, 3), gy: `$${a}^{x}\\cdot ${b}^{x} = ${ab}^{x}$.`, c: { k: "F", f: `${k}*${a}**x*${b}**x` },
      lg: LG(`Gộp tích hai luỹ thừa cùng số mũ thành một luỹ thừa rồi dùng công thức $\\int a^{x}dx$.`, [S(`$f(x) = ${FL(ts)}$.`, `$a^{x}b^{x} = (ab)^{x}$.`, `Với $a = ${a}$, $b = ${b}$: $ab = ${ab}$.`, [`$${a}^{x}\\cdot ${b}^{x} = (${a}\\cdot ${b})^{x} = ${ab}^{x}$.`], `Lỗi hay gặp: lấy nguyên hàm từng thừa số rồi nhân lại (không có tính chất đó).`), stAnti(ts)], `Chọn $${A}$.`) };
  });
  add(7, B11, "Khai triển bình phương $(a\\sqrt{x} + \\dfrac{b}{\\sqrt{x}})^2$ rồi tìm nguyên hàm", SG(B11), r => {
    const a = R(r, 1, 8), b = R(r, 1, 8) * P(r, [1, -1]), ts = [pw(a * a, 1), pw(2 * a * b, 0), tm("inv", b * b)], ex = `\\left(${a === 1 ? "" : a}\\sqrt{x} ${b > 0 ? "+" : "-"} \\dfrac{${Math.abs(b)}}{\\sqrt{x}}\\right)^{2}`; if (Math.abs(b) === a && R(r, 0, 1)) return null;
    const o = mcAnti(ts, { q: `Họ tất cả các nguyên hàm của hàm số $f(x) = ${ex}$ trên khoảng $(0; +\\infty)$ là`, modes: ["nodiv", "byn", "half"], gy: `$(A + B)^{2} = A^{2} + 2AB + B^{2}$ với $\\sqrt{x}\\cdot\\dfrac{1}{\\sqrt{x}} = 1$.`, pt: `Khai triển hằng đẳng thức, rút gọn thành tổng các luỹ thừa của $x$.`,
      more: [M(FL([pw(Q(a * a, 2), 2), pw(2 * a * b, 1), pw(-b * b, -1)]) + " + C"), M(FL([pw(Q(a * a, 2), 2), tm("ln", b * b)]) + " + C")],
      pre: [S(`$f(x) = ${FL(ts)}$.`, `$(A + B)^{2} = A^{2} + 2AB + B^{2}$; $(\\sqrt{x})^{2} = x$; $\\left(\\dfrac{1}{\\sqrt{x}}\\right)^{2} = \\dfrac{1}{x}$.`, `$A = ${a}\\sqrt{x}$, $B = ${PP(b)}\\cdot\\dfrac{1}{\\sqrt{x}}$.`, [`$A^{2} = ${a * a}x$; $2AB = 2\\cdot ${a}\\cdot ${PP(b)} = ${2 * a * b}$; $B^{2} = \\dfrac{${b * b}}{x}$.`])] });
    if (o) { o.c.fl = ex; o.c.f = `(${a}*sqrt(x) + (${b})/sqrt(x))**2`; } return o;
  });
  add(7, B12, "Tích phân của $a\\sqrt{x} + \\dfrac{b}{\\sqrt{x}}$ trên $[1; m^2]$", SG(B12), r => {
    const m = R(r, 2, 4), a = R(r, 1, 3) * 3 * P(r, [1, 1, -1]), b = nzc(r), ts = [pw(a, 1, 2), pw(b, -1, 2)], A = ANTI(ts), v = Q(2 * a * (m ** 3 - 1) / 3 + 2 * b * (m - 1)); if (!okA(FA(v))) return null;
    return { t: "num", q: `Tính $\\int_{1}^{${m * m}} \\left(${FL(ts)}\\right)dx$.`, a: FA(v), gy: `$\\int \\sqrt{x}\\,dx = \\dfrac{2}{3}x\\sqrt{x} + C$, $\\int \\dfrac{dx}{\\sqrt{x}} = 2\\sqrt{x} + C$.`, c: { k: "N", e: `integrate(${PY(ts)}, (x, 1, ${m * m}))`, fl: FL(ts) },
      lg: LG(`Đổi căn sang luỹ thừa số mũ phân số rồi dùng công thức.`, [stAnti(ts, FL(ts)), S(`$\\left. \\left(${FL(A)}\\right)\\right|_{1}^{${m * m}} = ${FX(v)}$.`, `Newton – Leibniz; $\\sqrt{${m * m}} = ${m}$.`, `Thay $x = ${m * m}$ và $x = 1$.`,
        [`$F(${m * m}) = ${FX(A[0].c)}\\cdot ${m * m}\\cdot ${m} + ${FXp(A[1].c)}\\cdot ${m} = ${FX(Q(2 * a * m ** 3 / 3 + 2 * b * m))}$.`, `$F(1) = ${FX(A[0].c)} + ${FXp(A[1].c)} = ${FX(Q(2 * a / 3 + 2 * b))}$.`, `Hiệu: $${FX(v)}$.`])], `Kết quả bằng $${FX(v)}$.`) };
  });
  add(7, B12, "Tích phân của $|\\sin x|$, $|\\cos x|$ trên nhiều chu kì", SG(B12), r => {
    const n = R(r, 1, 6), k = R(r, 1, 9), sn = P(r, [true, false]), v = 2 * n * k, fn = sn ? "sin" : "cos";
    return { t: "num", q: `Tính $\\int_{0}^{${n === 1 ? "" : n}\\pi} ${k === 1 ? "" : k}|\\${fn} x|\\,dx$.`, a: String(v), gy: `Trên mỗi đoạn dài $\\pi$, tích phân của $|\\${fn} x|$ bằng $2$.`, c: { k: "N", e: `integrate(${k}*Abs(${fn}(x)), (x, 0, ${n}*pi))` },
      lg: LG(`Hàm $|\\${fn} x|$ tuần hoàn chu kì $\\pi$; chia đoạn $[0; ${n}\\pi]$ thành $${n}$ đoạn dài $\\pi$ (cộng đoạn).`, [S(`${sn ? `$\\int_{0}^{\\pi} |\\sin x|dx = \\int_0^{\\pi} \\sin x\\,dx = 2$.` : `$\\int_{0}^{\\pi} |\\cos x|dx = \\int_0^{\\frac{\\pi}{2}} \\cos x\\,dx - \\int_{\\frac{\\pi}{2}}^{\\pi} \\cos x\\,dx = 2$.`}`,
        `Bỏ trị tuyệt đối theo dấu: ${sn ? "$\\sin x \\ge 0$ trên $[0; \\pi]$" : "$\\cos x \\ge 0$ trên $\\left[0; \\frac{\\pi}{2}\\right]$, $\\le 0$ trên $\\left[\\frac{\\pi}{2}; \\pi\\right]$"}; $\\int \\sin x = -\\cos x$, $\\int \\cos x = \\sin x$.`, `Tính trên một đoạn dài $\\pi$.`,
        sn ? [`$-\\cos x\\Big|_0^{\\pi} = -(-1) - (-1) = 2$.`] : [`$\\sin x\\Big|_0^{\\frac{\\pi}{2}} = 1$; $-\\sin x\\Big|_{\\frac{\\pi}{2}}^{\\pi} = 0 + 1 = 1$.`, `Cộng: $2$.`]),
        S(`$\\int_{0}^{${n}\\pi} ${k}|\\${fn} x|dx = ${k}\\cdot ${n}\\cdot 2 = ${v}$.`, `Tính chất cộng đoạn và tính tuần hoàn: mỗi đoạn $[j\\pi; (j + 1)\\pi]$ cho cùng giá trị $2$.`, `Có $${n}$ đoạn, nhân hệ số $${k}$.`, [`$${n}\\cdot 2 = ${2 * n}$; nhân $${k}$: $${v}$.`])], `Kết quả bằng $${v}$.`) };
  });
  add(7, B12, "Tích phân $|x^2 - (p+q)x + pq|$ (tách đoạn)", SG(B12), r => {
    const p = R(r, 0, 3), q = p + R(r, 1, 4), b = q + R(r, 1, 3), kk = P(r, [1, 2, 3]), ts = [pw(kk, 2), pw(-kk * (p + q), 1), pw(kk * p * q, 0)], A = ANTI(ts);
    const I = [qs(PV(A, p), PV(A, 0)), qs(PV(A, q), PV(A, p)), qs(PV(A, b), PV(A, q))], v = qa(qa(I[0], qm(I[1], -1)), I[2]); if (!okA(FA(v))) return null; const f = x => Math.abs(EV(ts, x));
    const fig = PLOT({ x0: -0.6, x1: b + 0.6, y0: -0.6, y1: Math.max(f(0), f(b)) * 1.1, sh: [{ f, a: 0, b }], fs: [{ f, a: -0.2, b: b + 0.3 }], xt: [p, q, b].filter(Boolean) });
    return { t: "num", q: `Tính $\\int_{0}^{${b}} |${FL(ts)}|\\,dx$ (ghi kết quả dạng phân số tối giản $\\frac{a}{b}$ hoặc số nguyên).`, a: FA(v), fig, gy: `Nghiệm $x = ${p}$, $x = ${q}$ chia đoạn; giữa hai nghiệm biểu thức âm.`, c: { k: "N", e: `integrate(Abs(${PY(ts)}), (x, 0, ${b}))` },
      lg: LG(`Xét dấu tam thức, tách đoạn tại nghiệm, đổi dấu ở đoạn biểu thức âm.`, [S(`$= ${p ? `\\int_{0}^{${p}} f - ` : "-"}\\int_{${p}}^{${q}} f + \\int_{${q}}^{${b}} f$ với $f(x) = ${FL(ts)}$.`, `$|f| = f$ khi $f \\ge 0$, $|f| = -f$ khi $f < 0$; tam thức cùng dấu hệ số $a$ ngoài khoảng hai nghiệm, trái dấu trong khoảng hai nghiệm.`, `$f(x) = ${kk === 1 ? "" : kk}(${XM(p)})(${XM(q)})$; $f < 0$ trên $(${p}; ${q})$.`, [`Nghiệm: $${p}$ và $${q}$.`]),
        S(`Các tích phân: ${p ? `$${FX(I[0])}$; ` : ""}$${FX(I[1])}$; $${FX(I[2])}$.`, `Newton – Leibniz với $F(x) = ${FL(A)}$.`, `Tính $F$ tại $0, ${p}, ${q}, ${b}$.`, [0, p, q, b].filter((x, i, arr) => arr.indexOf(x) === i).map(x => `$F(${x}) = ${FX(PV(A, x))}$.`)),
        S(`Tổng: $${FX(v)}$.`, `Cộng các phần (phần âm đổi dấu).`, `$${p ? FX(I[0]) + " + " : ""}${FXp(qm(I[1], -1))} + ${FXp(I[2])}$.`, [`$= ${FX(v)}$.`])], `Kết quả bằng $${FX(v)}$.`) };
  });
  add(7, B12, "Tính chất cộng đoạn với ba đoạn", SG(B12), r => {
    const a = R(r, -1, 1), b1 = a + R(r, 1, 2), b2 = b1 + R(r, 1, 2), b3 = b2 + R(r, 1, 2), p = R(r, -15, 15), q = R(r, -9, 9), s0 = R(r, -9, 9), v = p - q - s0; if (!p || !q || !s0) return null;
    return { t: "num", q: `Cho $f(x)$ liên tục trên $\\mathbb{R}$ thoả mãn $\\int_{${a}}^{${b3}} f(x)\\,dx = ${p}$, $\\int_{${b2}}^{${b3}} f(x)\\,dx = ${q}$ và $\\int_{${a}}^{${b1}} f(x)\\,dx = ${s0}$. Tính $\\int_{${b1}}^{${b2}} f(x)\\,dx$.`, a: String(v), gy: `$\\int_{${a}}^{${b3}} = \\int_{${a}}^{${b1}} + \\int_{${b1}}^{${b2}} + \\int_{${b2}}^{${b3}}$.`, c: { k: "N", e: `(${p}) - (${q}) - (${s0})` },
      lg: LG(`Chia đoạn lớn thành ba đoạn liền nhau.`, [S(`$${p} = ${s0} + I + ${PP(q)}$ với $I = \\int_{${b1}}^{${b2}} f(x)dx$.`, `$\\int_a^d f = \\int_a^b f + \\int_b^c f + \\int_c^d f$.`, `Các điểm chia $${a} < ${b1} < ${b2} < ${b3}$.`, [`Thay các giá trị đã biết.`]), S(`$I = ${p} - ${PP(s0)} - ${PP(q)} = ${v}$.`, `Giải phương trình bậc nhất.`, `Chuyển vế.`, [`$I = ${v}$.`])], `Kết quả bằng $${v}$.`) };
  });
  add(7, B12, "Tìm cận $m$ để tích phân bằng giá trị cho trước", SG(B12), r => {
    const m = R(r, 1, 12), k = R(r, -5, 8), c = m * m + k * m; if (c <= 0 || (k < 0 && m * m + k * m <= 0)) return null; const roots = [m, -k - m]; if (roots[1] > 0 && roots[1] !== m) return null;
    return { t: "num", q: `Tìm số thực $m > 0$ sao cho $\\int_{0}^{m} (2x ${k >= 0 ? "+" : "-"} ${Math.abs(k)})\\,dx = ${c}$.`, a: String(m), gy: `Tính tích phân theo $m$ được $m^{2} ${k >= 0 ? "+" : "-"} ${Math.abs(k)}m$.`, c: { k: "SOL", eq: `integrate(2*x + (${k}), (x, 0, mm)) - (${c})`, v: "mm", lo: 0.0001, hi: 100 },
      lg: LG(`Tính tích phân theo $m$, lập phương trình rồi chọn nghiệm dương.`, [S(`$\\int_{0}^{m} (2x ${k >= 0 ? "+" : "-"} ${Math.abs(k)})dx = m^{2} ${k >= 0 ? "+" : "-"} ${Math.abs(k)}m$.`, `$\\int (2x + k)dx = x^{2} + kx + C$; Newton – Leibniz.`, `Thay cận $m$ và $0$.`, [`$F(m) - F(0) = m^{2} ${k >= 0 ? "+" : "-"} ${Math.abs(k)}m - 0$.`]),
        S(`$m^{2} ${k >= 0 ? "+" : "-"} ${Math.abs(k)}m - ${c} = 0$ nên $m = ${m}$ (nhận) hoặc $m = ${-k - m}$ (loại).`, `Giải phương trình bậc hai; điều kiện $m > 0$.`, `Phương trình $m^{2} + ${PP(k)}m - ${c} = 0$.`, [`Hai nghiệm $m = ${m}$ và $m = ${-k - m}$.`, `Chỉ $m = ${m} > 0$ thoả mãn.`])], `$m = ${m}$.`) };
  });
  add(7, B12, "Tìm cận $a$ để $\\int_0^a ke^x dx$ bằng giá trị cho trước", SG(B12), r => {
    const k = R(r, 1, 6), c = R(r, 1, 60), v = Math.log(c / k + 1), o = AR(v, 2); if (!o || c % k) return null;
    return { t: "num", q: `Tìm số thực $a$ thoả mãn $\\int_{0}^{a} ${k === 1 ? "" : k}e^{x}\\,dx = ${c}$${RT(o)}.`, a: o.a, gy: `$\\int_0^{a} ${k}e^{x}dx = ${k}(e^{a} - 1)$.`, c: { k: "SOL", eq: `integrate(${k}*exp(x), (x, 0, aa)) - ${c}`, v: "aa", lo: -10, hi: 10, rd: 2 },
      lg: LG(`Tính tích phân theo $a$, đưa về phương trình mũ.`, [S(`$${k}(e^{a} - 1) = ${c}$.`, `$\\int e^{x}dx = e^{x} + C$; $e^{0} = 1$.`, `Thay cận $a$ và $0$.`, [`$${k}e^{a} - ${k} = ${c}$.`]), S(`$a = \\ln ${c / k + 1} ${o.ap}$.`, `$e^{a} = b \\Leftrightarrow a = \\ln b$ ($b > 0$).`, `Giải $e^{a} = ${c / k + 1}$.`, [`$e^{a} = \\dfrac{${c} + ${k}}{${k}} = ${c / k + 1}$.`, `$a = \\ln ${c / k + 1} \\approx ${DX(v.toFixed(4))}$.`])], `$a \\approx ${o.x}$.`) };
  });
  add(7, B12, "Quãng đường trong khoảng thời gian (vận tốc bậc hai)", SG(B12) + " (ý nghĩa vật lí)", r => {
    const a = R(r, 1, 3) * 3, b = R(r, 1, 5) * 2, c = R(r, 0, 9), t1 = R(r, 0, 3), t2 = t1 + R(r, 1, 3), ts = [pw(a, 2), pw(b, 1), pw(c, 0)], A = ANTI(ts), v = qs(PV(A, t2), PV(A, t1)); if (!okA(FA(v)) || v.q !== 1) return null;
    return { t: "num", q: `Một chất điểm chuyển động thẳng với vận tốc $v(t) = ${VX(M(FL(ts)), "t").slice(1, -1)}$ (m/s). Tính quãng đường (mét) chất điểm đi được từ thời điểm $t = ${t1}$ s đến $t = ${t2}$ s.`, a: FA(v), gy: `$s = \\int_{${t1}}^{${t2}} v(t)\\,dt$ (vì $v(t) > 0$).`, c: { k: "N", e: `integrate(${PY(ts)}, (x, ${t1}, ${t2}))` },
      lg: LG(`Vận tốc dương nên quãng đường bằng tích phân vận tốc trên khoảng thời gian.`, [VX(stAnti(ts, "v(x)"), "t"), VX(stNL(A, t1, t2, v), "t")], `Quãng đường là $${FX(v)}$ m.`) };
  });
  add(7, B12, "Khoảng cách giữa hai xe sau một thời gian", SG(B12), r => {
    const a = R(r, 1, 4), b = R(r, 5, 20), T = R(r, 2, 10), sA = a * T * T / 2, sB = b * T, d = Math.abs(sA - sB); if (!Number.isInteger(sA) || d === 0 || !okA(String(d))) return null;
    return { t: "num", q: `Hai xe A và B cùng xuất phát từ một vị trí, đi cùng chiều trên đường thẳng. Xe A xuất phát từ trạng thái đứng yên với vận tốc $v_A(t) = ${a === 1 ? "" : a}t$ (m/s), xe B đi đều với vận tốc $${b}$ m/s. Sau $${T}$ giây, hai xe cách nhau bao nhiêu mét?`, a: String(d), gy: `Quãng đường mỗi xe bằng tích phân vận tốc; khoảng cách là $|s_A - s_B|$.`,
      c: { k: "N", e: `Abs(integrate(${a}*x, (x, 0, ${T})) - integrate(${b}, (x, 0, ${T})))` },
      lg: LG(`Tính quãng đường từng xe trong $${T}$ giây rồi lấy hiệu.`, [S(`$s_A = \\int_{0}^{${T}} ${a}t\\,dt = ${sA}$ (m).`, `$s = \\int_a^b v(t)\\,dt$ ($v \\ge 0$); $\\int t\\,dt = \\dfrac{t^{2}}{2} + C$.`, `Nguyên hàm $${FX(Q(a, 2))}t^{2}$, thay cận $${T}$ và $0$.`, [`$${FX(Q(a, 2))}\\cdot ${T * T} = ${sA}$.`]),
        S(`$s_B = ${b}\\cdot ${T} = ${sB}$ (m).`, `$\\int_0^{T} b\\,dt = bT$.`, `Xe B đi đều.`, [`$${b}\\cdot ${T} = ${sB}$.`]), S(`Khoảng cách $|${sA} - ${sB}| = ${d}$ (m).`, `Cùng điểm xuất phát, cùng chiều: khoảng cách bằng hiệu quãng đường.`, `Lấy trị tuyệt đối hiệu.`, [`$|${sA} - ${sB}| = ${d}$.`])], `Hai xe cách nhau $${d}$ m.`) };
  });
  add(7, B12, "Từ gia tốc tìm vận tốc, rồi tìm quãng đường", SG(B12), r => {
    const p = R(r, 1, 3) * 2, q = R(r, 0, 4), v0 = R(r, 0, 10), T = R(r, 1, 6), vt = [pw(p / 2, 2), pw(q, 1), pw(v0, 0)], A = ANTI(vt), s = PV(A, T); if (!okA(FA(s))) return null;
    return { t: "num", q: `Một vật chuyển động với gia tốc $a(t) = ${p}t${q ? " + " + q : ""}$ (m/s²), vận tốc ban đầu $v(0) = ${v0}$ m/s. Tính quãng đường (mét) vật đi được trong $${T}$ giây đầu${s.q !== 1 ? " (ghi dạng phân số tối giản)" : ""}.`, a: FA(s), gy: `$v(t) = \\int a(t)\\,dt$, dùng $v(0)$ tìm hằng số; $s = \\int_0^{${T}} v(t)\\,dt$.`,
      c: { k: "N", e: `integrate(integrate(${p}*t + ${q}, (t, 0, x)) + ${v0}, (x, 0, ${T}))` },
      lg: LG(`Vận tốc là nguyên hàm của gia tốc; quãng đường là tích phân của vận tốc (vận tốc luôn dương).`, [S(`$v(t) = ${VX(M(FL(vt)), "t").slice(1, -1)}$.`, `$v(t) = \\int a(t)\\,dt$.`, `Nguyên hàm của $${p}t${q ? " + " + q : ""}$ là $${VX(M(FL(vt.slice(0, 2))), "t").slice(1, -1)} + C$; $v(0) = C = ${v0}$.`, [`$C = v(0) = ${v0}$.`]),
        VX(stNL(A, 0, T, s), "t")], `Quãng đường là $${FX(s)}$ m.`) };
  });
  add(7, B12, "Chi phí sản xuất tăng thêm từ chi phí cận biên", SG(B12) + " (ứng dụng trong kinh tế)", r => {
    const a = R(r, 20, 90), b = R(r, 1, 5) * 2, x1 = R(r, 0, 5) * 2, x2 = x1 + R(r, 1, 5) * 2, ts = [pw(a, 0), pw(-b, 1)], v = qs(PV(ANTI(ts), x2), PV(ANTI(ts), x1)); if (a - b * x2 <= 0 || !okA(FA(v))) return null;
    return { t: "num", q: `Chi phí cận biên khi sản xuất $x$ sản phẩm là $C'(x) = ${a} - ${b}x$ (nghìn đồng/sản phẩm), $0 \\le x \\le ${x2 + 4}$. Khi tăng sản lượng từ $${x1}$ lên $${x2}$ sản phẩm thì chi phí tăng thêm bao nhiêu nghìn đồng?`, a: FA(v), gy: `Chi phí tăng thêm $= C(${x2}) - C(${x1}) = \\int_{${x1}}^{${x2}} C'(x)\\,dx$.`, c: { k: "N", e: `integrate(${a} - ${b}*x, (x, ${x1}, ${x2}))` },
      lg: LG(`$C(x)$ là một nguyên hàm của $C'(x)$, nên độ tăng chi phí là tích phân của chi phí cận biên.`, [S(`$\\Delta C = \\int_{${x1}}^{${x2}} (${a} - ${b}x)\\,dx$.`, `$\\int_a^b C'(x)\\,dx = C(b) - C(a)$.`, `Cận dưới $${x1}$, cận trên $${x2}$.`, [`Độ tăng chi phí bằng tích phân.`]), stNL(ANTI(ts), x1, x2, v)], `Chi phí tăng thêm $${FX(v)}$ nghìn đồng.`) };
  });
  add(7, B11, "Từ tốc độ thay đổi nhiệt độ tìm nhiệt độ", SG(B11), r => {
    const k = R(r, 1, 4) * 2, m = R(r, 1, 6), T0 = R(r, 20, 90), t1 = R(r, 1, 6), v = T0 - k * t1 * t1 / 2 + m * t1; if (!okA(String(v)) || !Number.isInteger(v)) return null;
    return { t: "num", q: `Nhiệt độ $T(t)$ (°C) của một vật thay đổi theo thời gian $t$ (phút) với tốc độ $T'(t) = ${m} - ${k}t$. Lúc đầu ($t = 0$) nhiệt độ của vật là $${T0}$ °C. Tính nhiệt độ của vật tại thời điểm $t = ${t1}$ phút.`, a: String(v), gy: `$T(t) = \\int T'(t)\\,dt$, dùng $T(0) = ${T0}$ tìm hằng số.`, c: { k: "N", e: `${T0} + integrate(${m} - ${k}*x, (x, 0, ${t1}))` },
      lg: LG(`Hàm nhiệt độ là một nguyên hàm của tốc độ thay đổi nhiệt độ.`, [S(`$T(t) = ${m}t - ${k / 2}t^{2} + C$, $C = ${T0}$.`, `$\\int (m - kt)dt = mt - \\dfrac{k}{2}t^{2} + C$.`, `Lấy nguyên hàm rồi thay $t = 0$: $T(0) = C$.`, [`$T(0) = C = ${T0}$.`, `$T(t) = ${m}t - ${k / 2}t^{2} + ${T0}$.`]),
        S(`$T(${t1}) = ${m}\\cdot ${t1} - ${k / 2}\\cdot ${t1 * t1} + ${T0} = ${v}$.`, `Thay số.`, `Thay $t = ${t1}$.`, [`$= ${m * t1} - ${k * t1 * t1 / 2} + ${T0} = ${v}$.`])], `Nhiệt độ là $${v}$ °C.`) };
  });
  add(7, B12, "Độ dịch chuyển và quãng đường khi vận tốc đổi dấu (đúng/sai)", TND, r => {
    const p = R(r, 1, 3), q = p + R(r, 1, 4), c = q + R(r, 1, 3), kk = P(r, [1, 3]), ts = [pw(kk, 2), pw(-kk * (p + q), 1), pw(kk * p * q, 0)], A = ANTI(ts);
    const disp = qs(PV(A, c), 0), dist = qa(qa(qs(PV(A, p), 0), qm(qs(PV(A, q), PV(A, p)), -1)), qs(PV(A, c), PV(A, q))), useD = P(r, [true, false]); if (qeq(disp, dist)) return null; const cv = useD ? disp : dist;
    const f = x => EV(ts, x), fig = PLOT({ x0: -0.5, x1: c + 0.6, y0: -kk * (q - p) * (q - p) / 4 - 0.8, y1: Math.max(f(0), f(c)) * 1.15, sh: [{ f, a: 0, b: c }], fs: [{ f, lab: "v(t)", lx: c, dx: -30 }], xl: "t", yl: "v", xt: [p, q, c] });
    return { t: "tf", q: `Một vật chuyển động thẳng với vận tốc $v(t) = ${VX(M(FL(ts)), "t").slice(1, -1)}$ (m/s). Khẳng định: "Quãng đường vật đi được trong khoảng thời gian từ $t = 0$ đến $t = ${c}$ s là $${FX(cv)}$ m."`, a: !useD, fig, gy: `Vận tốc đổi dấu tại $t = ${p}$ và $t = ${q}$: quãng đường $= \\int |v(t)|\\,dt$.`,
      c: { k: "N", e: `integrate(Abs(${PY(ts)}), (x, 0, ${c}))`, v: `${cv.p}/${cv.q}` },
      lg: LG(`Quãng đường là $\\int_0^{${c}} |v(t)|\\,dt$; còn $\\int_0^{${c}} v(t)\\,dt$ chỉ là độ dịch chuyển.`, [S(`$v(t) < 0$ trên $(${p}; ${q})$, $v(t) > 0$ ngoài khoảng đó.`, `Tam thức bậc hai trái dấu hệ số $a$ giữa hai nghiệm.`, `$v(t) = ${kk === 1 ? "" : kk}(t - ${p})(t - ${q})$.`, [`Nghiệm $t = ${p}$, $t = ${q}$.`]),
        S(`$s = \\int_0^{${p}} v - \\int_{${p}}^{${q}} v + \\int_{${q}}^{${c}} v = ${FX(dist)}$ (m).`, `$s = \\int_a^b |v(t)|\\,dt$; tách đoạn tại nghiệm.`, `Dùng $F(t) = ${VX(M(FL(A)), "t").slice(1, -1)}$.`, [`$F(0) = 0$, $F(${p}) = ${FX(PV(A, p))}$, $F(${q}) = ${FX(PV(A, q))}$, $F(${c}) = ${FX(PV(A, c))}$.`, `$s = ${FX(PV(A, p))} - (${FX(PV(A, q))} - ${FXp(PV(A, p))}) + (${FX(PV(A, c))} - ${FXp(PV(A, q))}) = ${FX(dist)}$.`, `Độ dịch chuyển $\\int_0^{${c}} v\\,dt = ${FX(disp)}$.`])], `Khẳng định ${useD ? "Sai" : "Đúng"}.`) };
  });
  add(7, B13, "Sắp xếp diện tích các hình phẳng", SG(B13), r => {
    const L = SH(r, [1, 2, 3, 4, 5, 6]).slice(0, 4).map((k, i) => { const m = R(r, 1, 3); return { lab: "(" + (i + 1) + ")", k, m, v: m * Math.pow(k, 3) / 6 }; });
    if (!distinct(L.map(x => x.v), 1e-4)) return null; const tang = P(r, [0, 1]), srt = L.slice().sort((x, y) => tang ? x.v - y.v : y.v - x.v);
    return { t: "order", q: `Gọi $S_i$ là diện tích hình phẳng giới hạn bởi parabol và đường thẳng cho bởi: ${L.map(x => `${x.lab} $y = ${x.m === 1 ? "" : x.m}x^{2}$ và $y = ${x.k * x.m === 1 ? "" : x.k * x.m}x$`).join("; ")}. Sắp xếp theo diện tích ${tang ? "tăng dần" : "giảm dần"}.`, items: srt.map(x => x.lab),
      gy: `Với $y = mx^{2}$ và $y = kmx$: giao tại $x = 0$, $x = k$, $S = \\dfrac{mk^{3}}{6}$.`, c: { k: "ORD", es: L.map(x => [x.lab, `integrate(Abs(${x.k * x.m}*x - ${x.m}*x**2), (x, 0, ${x.k}))`]), inc: !!tang },
      lg: LG(`Tính từng diện tích bằng tích phân "hàm trên trừ hàm dưới" giữa hai giao điểm.`, [S(`$S = \\int_0^{k} (kmx - mx^{2})dx = \\dfrac{mk^{3}}{6}$.`, `$S = \\int_a^b |f(x) - g(x)|\\,dx$.`, `Giao điểm của $y = mx^{2}$ và $y = kmx$: $x = 0$, $x = k$; trên $(0; k)$ đường thẳng nằm trên.`, [`$\\int_0^{k} (kmx - mx^{2})dx = \\dfrac{mk^{3}}{2} - \\dfrac{mk^{3}}{3} = \\dfrac{mk^{3}}{6}$.`].concat(L.map(x => `${x.lab}: $k = ${x.k}$, $m = ${x.m}$, $S = \\dfrac{${x.m}\\cdot ${x.k ** 3}}{6} = ${FX(Q(x.m * x.k ** 3, 6))}$.`))),
        S(`Thứ tự: ${srt.map(x => x.lab).join(", ")}.`, `So sánh các số.`, `Xếp ${tang ? "từ nhỏ đến lớn" : "từ lớn đến nhỏ"}.`, [srt.map(x => `$${FX(Q(x.m * x.k ** 3, 6))}$`).join(tang ? " < " : " > ")])], `Thứ tự: ${srt.map(x => x.lab).join(", ")}.`) };
  });
  add(7, B12, "Tích phân $\\int_0^{\\pi}(a\\sin x + b)\\,dx$ dạng $m + n\\pi$ (kéo thả)", SG(B12), r => {
    const a = nzc(r), b = nzc(r), sl = [String(2 * a), String(b)], ex = uniq("", [String(a), String(-2 * a), String(2 * b), String(-b), String(a + b)]).filter(x => !sl.includes(x)).slice(0, 3); if (new Set(sl).size < 2) return null;
    const ts = [tm("sin", a), pw(b, 0)];
    return { t: "fill", q: `Biết $\\int_{0}^{\\pi} (${FL(ts)})\\,dx = m + n\\pi$ với $m$, $n$ là các số nguyên. Kéo số thích hợp: $m =$ [[1]], $n =$ [[2]].`, slots: sl, extra: ex, gy: `$\\int_0^{\\pi} \\sin x\\,dx = 2$, $\\int_0^{\\pi} b\\,dx = b\\pi$.`, c: { k: "FILL", es: [`${2 * a}`, `(integrate(${PY(ts)}, (x, 0, pi)) - ${2 * a})/pi`] },
      lg: LG(`Tách thành hai tích phân.`, [stAnti(ts, FL(ts)), S(`$= ${2 * a} ${b < 0 ? "-" : "+"} ${CO(Q(Math.abs(b)))}\\pi$.`, `Newton – Leibniz; $\\cos\\pi = -1$, $\\cos 0 = 1$.`, `Thay cận $\\pi$ và $0$ vào $${FL(ANTI(ts))}$.`, [`$F(\\pi) = ${CO(Q(-a))}\\cos\\pi ${b < 0 ? "-" : "+"} ${CO(Q(Math.abs(b)))}\\pi = ${a} ${b < 0 ? "-" : "+"} ${CO(Q(Math.abs(b)))}\\pi$.`, `$F(0) = ${CO(Q(-a))}\\cos 0 + 0 = ${-a}$.`, `Hiệu: $${a} ${b < 0 ? "-" : "+"} ${CO(Q(Math.abs(b)))}\\pi - (${-a}) = ${2 * a} ${b < 0 ? "-" : "+"} ${CO(Q(Math.abs(b)))}\\pi$.`])], `$m = ${2 * a}$, $n = ${b}$.`) };
  });
  /* ======================= CẢNH GIỚI 8 – VẬN DỤNG (2) ======================= */
  // diện tích giữa hai đồ thị có hiệu là tam thức a(x - p)(x - q): S = |a|(q - p)^3 / 6
  const stArea2 = (top, bot, p, q, v, nmT, nmB) => { const d = top.concat(bot.map(neg1)).reduce((acc, t) => { const j = acc.findIndex(u => u.k === t.k && qeq(u.n, t.n)); if (j >= 0) acc[j] = Object.assign({}, acc[j], { c: qa(acc[j].c, t.c) }); else acc.push(t); return acc; }, []).filter(t => t.c.p).sort((a, b) => qn(b.n) - qn(a.n));
    return [S(`Giao điểm: $x = ${FX(p)}$, $x = ${FX(q)}$.`, `Hoành độ giao điểm là nghiệm của $f(x) = g(x)$.`, `Giải $${nmT} = ${nmB}$, tức $${FL(d)} = 0$.`, [`$${FL(d)} = 0$ có hai nghiệm $x = ${FX(p)}$ và $x = ${FX(q)}$.`]),
      S(`$S = \\int_{${FX(p)}}^{${FX(q)}} (${FL(d)})\\,dx$.`, `$S = \\int_a^b |f(x) - g(x)|\\,dx$; trên khoảng giữa hai giao điểm, đồ thị $y = ${nmT}$ nằm trên.`, `Lấy hàm trên trừ hàm dưới thì biểu thức không âm, bỏ được trị tuyệt đối.`, [`Hiệu: $(${nmT}) - (${nmB}) = ${FL(d)}$.`]),
      stAnti(d, FL(d)), stNL(ANTI(d), p, q, v)]; };
  add(8, B13, "Diện tích hình phẳng giữa parabol và đường thẳng", SG(B13), r => {
    const p = R(r, -3, 1), q = p + R(r, 1, 4), b = R(r, -3, 3), c = R(r, -4, 4), m = b + p + q, n = c - p * q, par = [pw(1, 2), pw(b, 1), pw(c, 0)], lin = [pw(m, 1), pw(n, 0)], v = Q((q - p) ** 3, 6); if (!okA(FA(v))) return null;
    const f = x => EV(par, x), g = x => EV(lin, x), yy = [p - 0.5, q + 0.5, (p + q) / 2].flatMap(x => [f(x), g(x)]);
    const fig = PLOT({ x0: Math.min(p, 0) - 0.8, x1: Math.max(q, 0) + 0.8, y0: Math.min(0, ...yy) - 0.6, y1: Math.max(0, ...yy) + 0.6, sh: [{ f: g, g: f, a: p, b: q }], fs: [{ f }, { f: g }], xt: [p, q].filter(Boolean), vl: [{ x: p, y: f(p) }, { x: q, y: f(q) }] });
    return { t: "num", q: `Tính diện tích hình phẳng giới hạn bởi parabol $y = ${FL(par)}$ và đường thẳng $y = ${FL(lin)}$ (ghi dạng phân số tối giản $\\frac{a}{b}$ hoặc số nguyên).`, a: FA(v), fig, gy: `Tìm hai giao điểm; trên đoạn giữa chúng, đường thẳng nằm trên parabol.`,
      c: { k: "N", e: `integrate(Abs((${PY(lin)}) - (${PY(par)})), (x, ${p}, ${q}))` }, lg: LG(`Diện tích giữa hai đồ thị: cận là hoành độ giao điểm, hàm dưới dấu tích phân là "trên trừ dưới".`, stArea2(lin, par, Q(p), Q(q), v, FL(lin), FL(par)), `$S = ${FX(v)}$.`) };
  });
  add(8, B13, "Diện tích hình phẳng giữa hai parabol", SG(B13), r => {
    const k = R(r, 1, 3), a1 = R(r, 1, 2), a2 = R(r, 1, 2), c1 = R(r, -6, 6), top = [pw(-a2, 2), pw(c1 + (a1 + a2) * k * k, 0)], bot = [pw(a1, 2), pw(c1, 0)], v = Q(4 * (a1 + a2) * k ** 3, 3); if (!okA(FA(v))) return null;
    const f = x => EV(top, x), g = x => EV(bot, x), yy = [-k - 0.5, 0, k + 0.5].flatMap(x => [f(x), g(x)]);
    const fig = PLOT({ x0: -k - 0.9, x1: k + 0.9, y0: Math.min(0, ...yy) - 0.5, y1: Math.max(0, ...yy) + 0.5, sh: [{ f, g, a: -k, b: k }], fs: [{ f }, { f: g }], xt: [-k, k] });
    return { t: "num", q: `Tính diện tích hình phẳng giới hạn bởi hai parabol $y = ${FL(bot)}$ và $y = ${FL(top)}$ (ghi dạng phân số tối giản $\\frac{a}{b}$ hoặc số nguyên).`, a: FA(v), fig, gy: `Hai parabol cắt nhau tại $x = \\pm ${k}$.`,
      c: { k: "N", e: `integrate(Abs((${PY(top)}) - (${PY(bot)})), (x, -${k}, ${k}))` }, lg: LG(`Tìm giao điểm của hai parabol, rồi tích phân "trên trừ dưới".`, stArea2(top, bot, Q(-k), Q(k), v, FL(top), FL(bot)), `$S = ${FX(v)}$.`) };
  });
  add(8, B13, "Diện tích hình phẳng giữa đồ thị hàm bậc ba và trục hoành", SG(B13), r => {
    const k = R(r, 1, 3), a = P(r, [1, 2, 3, 4, 6]) * P(r, [1, -1]), h = R(r, -2, 2), ts = [pw(a, 3), pw(-3 * a * h, 2), pw(3 * a * h * h - a * k * k, 1), pw(-a * h ** 3 + a * k * k * h, 0)], v = Q(Math.abs(a) * k ** 4, 2); if (!okA(FA(v))) return null;
    const f = x => EV(ts, x), M0 = Math.abs(a) * 2 * k ** 3 / (3 * Math.sqrt(3)) * 1.35, A = ANTI(ts), half = qs(PV(A, h), PV(A, h - k)), hk = Q(Math.abs(half.p), half.q), rts = [h - k, h, h + k];
    const fig = PLOT({ x0: Math.min(0, h - k) - 0.8, x1: Math.max(0, h + k) + 0.8, y0: -M0 - 0.3, y1: M0 + 0.3, sh: [{ f, a: h - k, b: h + k }], fs: [{ f, a: h - k - 0.3, b: h + k + 0.3 }], xt: rts.filter(Boolean) });
    return { t: "num", q: `Tính diện tích hình phẳng giới hạn bởi đồ thị hàm số $y = ${FL(ts)}$ và trục hoành (ghi dạng phân số tối giản hoặc số nguyên).`, a: FA(v), fig, gy: `Phân tích $y = ${CO(Q(a))}(${XM(h)})\\left[(${XM(h)})^{2} - ${k * k}\\right]$; nghiệm $x = ${rts.join("$, $")}$.`, c: { k: "N", e: `integrate(Abs(${PY(ts)}), (x, ${h - k}, ${h + k}))` },
      lg: LG(`Tìm các nghiệm, tách đoạn; trên mỗi đoạn hàm số không đổi dấu.`, [S(`Nghiệm: $x = ${rts[0]}$, $x = ${rts[1]}$, $x = ${rts[2]}$.`, `Giải $f(x) = 0$.`, `$f(x) = ${CO(Q(a))}(${XM(h)})(${XM(h - k)})(${XM(h + k)})$.`, [`Ba nghiệm phân biệt $${rts[0]} < ${rts[1]} < ${rts[2]}$.`]),
        S(`$S = \\left|\\int_{${rts[0]}}^{${rts[1]}} f(x)dx\\right| + \\left|\\int_{${rts[1]}}^{${rts[2]}} f(x)dx\\right|$.`, `$S = \\int_a^b |f(x)|\\,dx$, tách đoạn tại nghiệm.`, `Dùng $F(x) = ${FL(A)}$.`, [`$\\int_{${rts[0]}}^{${rts[1]}} f(x)dx = F(${rts[1]}) - F(${rts[0]}) = ${FX(half)}$.`, `$\\int_{${rts[1]}}^{${rts[2]}} f(x)dx = F(${rts[2]}) - F(${rts[1]}) = ${FX(qs(PV(A, h + k), PV(A, h)))}$.`]),
        S(`$S = ${FX(hk)} + ${FX(hk)} = ${FX(v)}$.`, `Cộng diện tích hai phần.`, `Hai phần bằng nhau (đồ thị đối xứng qua điểm $(${h}; 0)$).`, [`$S = 2\\cdot ${FX(hk)} = ${FX(v)}$.`], `Lỗi hay gặp: tính $\\int_{${rts[0]}}^{${rts[2]}} f(x)dx = 0$ rồi kết luận diện tích bằng $0$.`)], `$S = ${FX(v)}$.`) };
  });
  add(8, B13, "Diện tích hình phẳng giữa $y = a\\sqrt{x}$ và $y = bx$", SG(B13), r => {
    const b = R(r, 1, 6), a = b * R(r, 1, 3), X = (a / b) ** 2, v = Q(a ** 4, 6 * b ** 3), c0 = R(r, -4, 4), CS = c0 ? (c0 > 0 ? " + " : " - ") + Math.abs(c0) : ""; if (!okA(FA(v)) || X > 9) return null;
    const f = x => a * Math.sqrt(Math.max(0, x)) + c0, g = x => b * x + c0, t1 = [pw(a, 1, 2)], t2 = [pw(b, 1)], d = [pw(a, 1, 2), pw(-b, 1)], A = ANTI(d);
    const fig = PLOT({ x0: -0.6, x1: X + 0.9, y0: Math.min(0, c0) - 0.6, y1: Math.max(0, g(X)) * 1.3 + 0.5, sh: [{ f, g, a: 0, b: X }], fs: [{ f, a: 0 }, { f: g }], xt: [X] });
    return { t: "num", q: `Tính diện tích hình phẳng giới hạn bởi đồ thị $y = ${a === 1 ? "" : a}\\sqrt{x}${CS}$ và đường thẳng $y = ${b === 1 ? "" : b}x${CS}$ (ghi dạng phân số tối giản hoặc số nguyên).`, a: FA(v), fig, gy: `Giao điểm: $${a}\\sqrt{x} = ${b}x$ cho $x = 0$, $x = ${X}$.`, c: { k: "N", e: `integrate(Abs((${a}*sqrt(x) + (${c0})) - (${b}*x + (${c0}))), (x, 0, ${X}))` },
      lg: LG(`Tìm giao điểm; trên $(0; ${X})$ đồ thị căn nằm trên đường thẳng.`, [S(`Giao điểm $x = 0$, $x = ${X}$.`, `Giải $f(x) = g(x)$ với $x \\ge 0$.`, `${c0 ? "Hằng số $" + c0 + "$ ở hai vế triệt tiêu: " : ""}$${a}\\sqrt{x} = ${b}x$; đặt $\\sqrt{x} = u \\ge 0$: $${b}u^{2} - ${a}u = 0$.`, [`$u = 0$ hoặc $u = ${a / b}$.`, `$x = 0$ hoặc $x = ${X}$.`]),
        S(`$S = \\int_{0}^{${X}} (${FL(d)})\\,dx$.`, `$S = \\int_a^b |f(x) - g(x)|\\,dx$.`, `Thử $x = ${X / 4}$: $${DX(f(X / 4))} > ${DX(g(X / 4))}$ nên căn nằm trên.`, [`Lấy hàm trên trừ hàm dưới.`]), stAnti(d, FL(d)), stNL(A, 0, X, v, null, `$F(x) = ${FL(A)}$`)], `$S = ${FX(v)}$.`) };
  });
  add(8, B13, "Diện tích hình phẳng giữa hypebol $y = \\dfrac{k}{x}$ và đường thẳng", SG(B13), r => {
    const k = R(r, 2, 6), m = R(r, 1, 3), c0 = R(r, -3, 3), v = m * ((k * k - 1) / 2 - k * Math.log(k)), o = AR(v); if (!o) return null;
    const f = x => m * (k + 1 - x) + c0, g = x => m * k / x + c0, ln = [pw(-m, 1), pw(m * (k + 1) + c0, 0)], CS = c0 ? (c0 > 0 ? " + " : " - ") + Math.abs(c0) : "";
    const fig = PLOT({ x0: -0.5, x1: k + 1.2, y0: Math.min(0, c0) - 0.5, y1: Math.max(0, m * k + c0) * 1.15 + 0.5, sh: [{ f, g, a: 1, b: k }], fs: [{ f: g, a: 0.6 }, { f }], xt: [1, k] });
    return { t: "num", q: `Tính diện tích hình phẳng giới hạn bởi đồ thị $y = \\dfrac{${m * k}}{x}${CS}$ và đường thẳng $y = ${FL(ln)}$${RT(o)}.`, a: o.a, fig, gy: `Giao điểm $x = 1$, $x = ${k}$; đường thẳng nằm trên.`, c: { k: "N", e: `integrate(${PY(ln)} - (${m * k}/x + (${c0})), (x, 1, ${k}))`, rd: o.d },
      lg: LG(`Tìm giao điểm, rồi tích phân "trên trừ dưới" (có nguyên hàm $\\ln x$).`, [S(`Giao điểm: $x = 1$, $x = ${k}$.`, `Giải $\\dfrac{${m * k}}{x}${CS} = ${FL(ln)}$ ($x \\ne 0$).`, `${c0 ? "Trừ hai vế cho $" + c0 + "$, n" : "N"}hân hai vế với $x$ rồi chia cho $${m}$.`, [`$${k} = -x^{2} + ${k + 1}x$, tức $x^{2} - ${k + 1}x + ${k} = 0$.`, `$x = 1$ hoặc $x = ${k}$.`]),
        S(`$S = \\int_{1}^{${k}} \\left(${FL([pw(-m, 1), pw(m * (k + 1), 0)])} - \\dfrac{${m * k}}{x}\\right)dx$.`, `$S = \\int_a^b |f(x) - g(x)|\\,dx$; $\\int \\dfrac{dx}{x} = \\ln|x| + C$.`, `Trên $(1; ${k})$ đường thẳng nằm trên hypebol.`, [`Hiệu "trên trừ dưới": $${FL([pw(-m, 1), pw(m * (k + 1), 0)])} - \\dfrac{${m * k}}{x}$.`, `$F(x) = ${FL(ANTI([pw(-m, 1), pw(m * (k + 1), 0)]))} - ${m * k}\\ln x$.`]),
        S(`$S = ${FX(Q(m * (k * k - 1), 2))} - ${m * k}\\ln ${k} ${o.ap}$.`, `Newton – Leibniz, $\\ln 1 = 0$.`, `Thay cận $${k}$ và $1$.`, [`$F(${k}) - F(1) = ${FX(Q(m * (k * k - 1), 2))} - ${m * k}\\ln ${k}$.`, `$\\approx ${DX(v.toFixed(4))}$.`])], `$S \\approx ${o.x}$.`) };
  });
  add(8, B13, "Diện tích hình phẳng giữa $y = e^x$, $y = k$ và trục tung", SG(B13), r => {
    const k = R(r, 2, 12), m = R(r, 1, 3), c0 = R(r, -3, 3), v = m * (k * Math.log(k) - k + 1), o = AR(v); if (!o) return null; const f = x => m * Math.exp(x) + c0, g = () => m * k + c0, L = Math.log(k), CS = c0 ? (c0 > 0 ? " + " : " - ") + Math.abs(c0) : "";
    const fig = PLOT({ x0: -0.8, x1: L + 0.8, y0: Math.min(0, c0) - 0.5, y1: Math.max(1, m * k + c0) * 1.25, sh: [{ f: g, g: f, a: 0, b: L }], fs: [{ f, b: L + 0.25 }, { f: g }], xt: [{ v: L, l: "ln " + k }], yt: [m * k + c0].filter(Boolean) });
    return { t: "num", q: `Tính diện tích hình phẳng giới hạn bởi đồ thị $y = ${m === 1 ? "" : m}e^{x}${CS}$, đường thẳng $y = ${m * k + c0}$ và trục tung${RT(o)}.`, a: o.a, fig, gy: `Giao điểm của $y = ${m}e^{x}$ với $y = ${m * k}$ là $x = \\ln ${k}$.`, c: { k: "N", e: `integrate(${m * k + c0} - (${m}*exp(x) + (${c0})), (x, 0, log(${k})))`, rd: o.d },
      lg: LG(`Cận từ trục tung $x = 0$ đến giao điểm $x = \\ln ${k}$; đường thẳng nằm trên.`, [S(`$x = \\ln ${k}$.`, `$e^{x} = b \\Leftrightarrow x = \\ln b$.`, `Giải $${m}e^{x}${CS} = ${m * k + c0}$.`, [`$${m === 1 ? "" : m}e^{x} = ${m * k}$, $e^{x} = ${k}$ nên $x = \\ln ${k}$.`]),
        S(`$S = \\int_{0}^{\\ln ${k}} (${m * k} - ${m === 1 ? "" : m}e^{x})dx = ${m === 1 ? "" : m}(${k}\\ln ${k} - ${k - 1}) ${o.ap}$.`, `$\\int e^{x}dx = e^{x} + C$; $e^{\\ln k} = k$.`, `$F(x) = ${m * k}x - ${m === 1 ? "" : m}e^{x}$.`, [`$F(\\ln ${k}) = ${m * k}\\ln ${k} - ${m * k}$.`, `$F(0) = -${m}$.`, `$S = ${m * k}\\ln ${k} - ${m * k} + ${m} \\approx ${DX(v.toFixed(4))}$.`])], `$S \\approx ${o.x}$.`) };
  });
  add(8, B13, "Diện tích hình phẳng giữa parabol, tiếp tuyến và trục hoành", SG(B13), r => {
    const k = P(r, [1, 2, 3, 4, 6, 12]), a = R(r, 1, 6), h = R(r, -3, 3), v = Q(k * a ** 3, 12), x0 = h + a, xm = Q(2 * h + a, 2); if (!okA(FA(v))) return null;
    const par = [pw(k, 2), pw(-2 * k * h, 1), pw(k * h * h, 0)], tg = [pw(2 * k * a, 1), pw(-2 * k * a * h - k * a * a, 0)], f = x => EV(par, x), g = x => EV(tg, x);
    const fig = PLOT({ x0: Math.min(0, h) - 0.7, x1: Math.max(0, x0) + 0.8, y0: -k * a * a * 0.25, y1: k * a * a * 1.25, sh: [{ f, g: x => Math.max(0, g(x)), a: h, b: x0 }], fs: [{ f }, { f: g, a: qn(xm) - 0.3 }], xt: [h, qn(xm), x0].filter(Boolean).map(v0 => ({ v: v0, l: DT(v0) })), pts: [{ x: x0, y: f(x0), l: "M" }] });
    return { t: "num", q: `Cho parabol $(P): y = ${FL(par)}$ và tiếp tuyến $d$ của $(P)$ tại điểm $M$ có hoành độ $x = ${x0}$. Tính diện tích hình phẳng giới hạn bởi $(P)$, $d$ và trục hoành (ghi dạng phân số tối giản hoặc số nguyên).`, a: FA(v), fig, gy: `$(P)$ tiếp xúc $Ox$ tại $x = ${h}$; $d$ cắt $Ox$ tại $x = ${FX(xm)}$.`,
      c: { k: "N", e: `integrate(${PY(par)}, (x, ${h}, ${x0})) - integrate(${PY(tg)}, (x, ${xm.p}/${xm.q}, ${x0}))` },
      lg: LG(`Lập tiếp tuyến, tìm giao điểm với $Ox$; diện tích bằng phần dưới parabol trừ phần tam giác dưới tiếp tuyến.`, [S(`$d: y = ${FL(tg)}$.`, `Tiếp tuyến tại $x_0$: $y = f'(x_0)(x - x_0) + f(x_0)$.`, `$f'(x) = ${FL([pw(2 * k, 1), pw(-2 * k * h, 0)])}$, $f'(${x0}) = ${2 * k * a}$, $f(${x0}) = ${k * a * a}$.`, [`$y = ${2 * k * a}(${XM(x0)}) + ${k * a * a} = ${FL(tg)}$.`, `$d$ cắt $Ox$ khi $x = ${FX(xm)}$; $(P)$ chạm $Ox$ tại $x = ${h}$ (vì $y = ${CO(Q(k))}(${XM(h)})^{2}$).`]),
        S(`$S = \\int_{${h}}^{${x0}} (${FL(par)})dx - \\int_{${FX(xm)}}^{${x0}} (${FL(tg)})dx$.`, `Diện tích hình cần tìm = diện tích dưới parabol trên $[${h}; ${x0}]$ trừ diện tích tam giác dưới tiếp tuyến.`, `Trên $[${FX(xm)}; ${x0}]$ phần dưới $(P)$ gồm hình cần tìm và tam giác.`, [`$\\int_{${h}}^{${x0}} ${CO(Q(k))}(${XM(h)})^{2}dx = ${FX(Q(k * a ** 3, 3))}$.`, `Tam giác: $\\dfrac{1}{2}\\cdot ${FX(Q(a, 2))}\\cdot ${k * a * a} = ${FX(Q(k * a ** 3, 4))}$.`]),
        S(`$S = ${FX(Q(k * a ** 3, 3))} - ${FX(Q(k * a ** 3, 4))} = ${FX(v)}$.`, `Trừ hai phần.`, `Quy đồng.`, [`$= ${FX(v)}$.`])], `$S = ${FX(v)}$.`) };
  });
  const WA = r => {
    const mq = Q(R(r, 1, 6), 2), kq = Q(R(r, 1, 12), 2), K = qd(kq, mq), Kn = qn(K), m = qn(mq), k = qn(kq); if (Kn > 3 || K.q > 3) return null;
    const v = Math.PI * (k * k * Kn ** 3 / 3 - m * m * Kn ** 5 / 5), o = AR(v, P(r, [1, 2])) || AR(v); if (!o) return null; const f = x => m * x * x, g = x => k * x, ex = qs(qm(qm(kq, kq), Q(1, 3)), qm(qm(qm(mq, mq), qm(K, K)), Q(1, 5)));
    const exact = qm(ex, qpow(K, 3));
    const fig = PLOT({ x0: -0.6, x1: Kn + 0.8, y0: -k * Kn * 1.25, y1: k * Kn * 1.25, H: 230, sh: [{ f: g, g: f, a: 0, b: Kn }], fs: [{ f, a: 0, b: Kn + 0.2 }, { f: g, a: 0, b: Kn + 0.3 }], rot: { f: g, a: 0, b: Kn }, xt: [{ v: Kn, l: PLAIN(FX(K)) }] });
    const P1 = FL([pw(mq, 2)]), L1 = FL([pw(kq, 1)]);
    return { t: "num", q: `Cho hình phẳng giới hạn bởi parabol $y = ${P1}$ và đường thẳng $y = ${L1}$. Tính thể tích khối tròn xoay tạo thành khi quay hình phẳng đó quanh trục $Ox$${RT(o)}.`, a: o.a, fig, gy: `$V = \\pi\\int_0^{${FX(K)}} [(${L1})^{2} - (${P1})^{2}]dx$ (không phải $\\pi\\int (${L1} - ${P1})^{2}dx$).`,
      c: { k: "N", e: `pi*integrate((${kq.p}*x/${kq.q})**2 - (${mq.p}*x**2/${mq.q})**2, (x, 0, ${K.p}/${K.q}))`, rd: o.d },
      lg: LG(`Hình phẳng nằm giữa hai đồ thị cùng phía trên $Ox$: thể tích bằng hiệu hai khối tròn xoay (khối "vành khăn").`, [S(`Giao điểm $x = 0$, $x = ${FX(K)}$.`, `Giải $f(x) = g(x)$.`, `$${P1} = ${L1}$, tức $x\\left(${FL([pw(mq, 1)])} - ${FX(kq)}\\right) = 0$.`, [`$x = 0$ hoặc $x = ${FX(K)}$.`]),
        S(`$V = \\pi\\int_{0}^{${FX(K)}} \\left(${FL([pw(qm(kq, kq), 2)])} - ${FL([pw(qm(mq, mq), 4)])}\\right)dx$.`, `$V = \\pi\\int_a^b [f^{2}(x) - g^{2}(x)]dx$ khi $f(x) \\ge g(x) \\ge 0$ trên $[a; b]$.`, `Trên $[0; ${FX(K)}]$: $${L1} \\ge ${P1} \\ge 0$.`, [`$(${L1})^{2} = ${FL([pw(qm(kq, kq), 2)])}$, $(${P1})^{2} = ${FL([pw(qm(mq, mq), 4)])}$.`], `Lỗi hay gặp: bình phương hiệu $\\pi\\int (f - g)^{2}dx$.`),
        S(`$V = ${FX(exact)}\\pi ${o.ap}$.`, `$\\int x^{n}dx = \\dfrac{x^{n + 1}}{n + 1} + C$; Newton – Leibniz.`, `Nguyên hàm $${FL([pw(qd(qm(kq, kq), 3), 3), pw(qm(qd(qm(mq, mq), 5), -1), 5)])}$, thay cận $${FX(K)}$ và $0$.`, [`$V = \\pi\\cdot ${FX(exact)} \\approx ${DX(v.toFixed(4))}$.`])], `$V \\approx ${o.x}$.`) };
  };
  const WB = r => {
    const mq = Q(R(r, 1, 12), 2), sq = Q(R(r, 1, 6), 2), hq = qm(mq, qm(sq, sq)), m = qn(mq), sv = qn(sq), h = qn(hq), exact = qm(Q(8, 5), qm(qm(mq, mq), qpow(sq, 5))), v = Math.PI * qn(exact), o = AR(v, P(r, [1, 2])) || AR(v); if (!o || h > 8) return null;
    const f = x => m * x * x, g = () => h, P1 = FL([pw(mq, 2)]);
    const fig = PLOT({ x0: -sv - 0.8, x1: sv + 0.8, y0: -h * 1.3, y1: h * 1.3, H: 230, W: 250, sh: [{ f: g, g: f, a: -sv, b: sv }], fs: [{ f, a: -sv - 0.3, b: sv + 0.3 }, { f: g }], rot: { f: g, a: -sv, b: sv }, xt: [{ v: -sv, l: PLAIN("-" + FX(sq)) }, { v: sv, l: PLAIN(FX(sq)) }] });
    return { t: "num", q: `Cho hình phẳng giới hạn bởi parabol $y = ${P1}$ và đường thẳng $y = ${FX(hq)}$. Tính thể tích khối tròn xoay tạo thành khi quay hình phẳng đó quanh trục $Ox$${RT(o)}.`, a: o.a, fig, gy: `$V = \\pi\\int_{-${FX(sq)}}^{${FX(sq)}} \\left[\\left(${FX(hq)}\\right)^{2} - (${P1})^{2}\\right]dx$.`,
      c: { k: "N", e: `pi*integrate((${hq.p}/${hq.q})**2 - (${mq.p}*x**2/${mq.q})**2, (x, -${sq.p}/${sq.q}, ${sq.p}/${sq.q}))`, rd: o.d },
      lg: LG(`Khối "vành khăn": hiệu thể tích khối trụ (do đường thẳng) và khối do parabol sinh ra.`, [S(`Giao điểm $x = \\pm ${FX(sq)}$.`, `Giải $f(x) = g(x)$.`, `$${P1} = ${FX(hq)}$ nên $x^{2} = ${FX(qm(sq, sq))}$.`, [`$x = -${FX(sq)}$ hoặc $x = ${FX(sq)}$.`]),
        S(`$V = \\pi\\int_{-${FX(sq)}}^{${FX(sq)}} \\left(${FX(qm(hq, hq))} - ${FL([pw(qm(mq, mq), 4)])}\\right)dx$.`, `$V = \\pi\\int_a^b [f^{2}(x) - g^{2}(x)]dx$ khi $f(x) \\ge g(x) \\ge 0$.`, `Trên đoạn đó đường thẳng nằm trên parabol, cả hai không âm.`, [`$\\left(${FX(hq)}\\right)^{2} = ${FX(qm(hq, hq))}$; $(${P1})^{2} = ${FL([pw(qm(mq, mq), 4)])}$.`]),
        S(`$V = ${FX(exact)}\\pi ${o.ap}$.`, `Newton – Leibniz.`, `Nguyên hàm $${FX(qm(hq, hq))}x - ${FX(qd(qm(mq, mq), 5))}x^{5}$; hàm chẵn nên lấy $2\\int_0^{${FX(sq)}}$.`, [`$V = \\pi\\cdot ${FX(exact)} \\approx ${DX(v.toFixed(4))}$.`])], `$V \\approx ${o.x}$.`) };
  };
  add(8, B13, "Thể tích khối tròn xoay sinh bởi hình phẳng giữa parabol và đường thẳng (khối vành khăn)", SG(B13), r => (R(r, 0, 1) ? WA : WB)(r));
  add(8, B13, "Thể tích khối tròn xoay sinh bởi đồ thị lượng giác", SG(B13), r => {
    const k = R(r, 1, 40), w = R(r, 0, 3), cs = w % 2 === 1, sq = w >= 2; if (!sq && k > 15) return null;
    const fn = cs ? "\\cos x" : "\\sin x", lo = cs ? "-\\dfrac{\\pi}{2}" : "0", hi = cs ? "\\dfrac{\\pi}{2}" : "\\pi", lon = cs ? -Math.PI / 2 : 0, hin = cs ? Math.PI / 2 : Math.PI;
    const fl = sq ? `\\sqrt{${k === 1 ? "" : k}${fn}}` : `${k === 1 ? "" : k}${fn}`, A = sq ? `${2 * k}\\pi` : `\\dfrac{${k * k === 1 ? "" : k * k}\\pi^{2}}{2}`;
    const d = (sq ? [`${k}\\pi`, `${2 * k}\\pi^{2}`, `${4 * k}\\pi`, `${2 * k}`] : [`${k * k === 1 ? "" : k * k}\\pi^{2}`, `${2 * k * k}\\pi`, `\\dfrac{${k * k === 1 ? "" : k * k}\\pi}{2}`, `${2 * k}\\pi`]).map(M);
    const f = x => sq ? Math.sqrt(Math.max(0, k * (cs ? Math.cos(x) : Math.sin(x)))) : k * (cs ? Math.cos(x) : Math.sin(x)), top = sq ? Math.sqrt(k) : k;
    const fig = PLOT({ x0: lon - 0.5, x1: hin + 0.5, y0: -top * 1.4, y1: top * 1.4, H: 220, sh: [{ f, a: lon, b: hin }], fs: [{ f, a: lon, b: hin }], rot: { f, a: lon, b: hin }, xt: cs ? [{ v: lon, l: "−π/2" }, { v: hin, l: "π/2" }] : [{ v: hin, l: "π" }] });
    const py = sq ? `${k}*${cs ? "cos" : "sin"}(x)` : `(${k}*${cs ? "cos" : "sin"}(x))**2`, Ppy = cs ? "(x, -pi/2, pi/2)" : "(x, 0, pi)";
    const step2 = sq ? S(`$\\int_{${lo}}^{${hi}} ${fn}\\,dx = 2$.`, `$\\int \\${cs ? "cos" : "sin"} x\\,dx = ${cs ? "\\sin x" : "-\\cos x"} + C$.`, `Thay cận.`, [cs ? `$\\sin\\dfrac{\\pi}{2} - \\sin\\left(-\\dfrac{\\pi}{2}\\right) = 1 - (-1) = 2$.` : `$-\\cos\\pi + \\cos 0 = 1 + 1 = 2$.`])
      : S(`$\\int_{${lo}}^{${hi}} ${cs ? "\\cos^{2}x" : "\\sin^{2}x"}\\,dx = \\dfrac{\\pi}{2}$.`, `Hạ bậc: $${cs ? "\\cos^{2}x = \\dfrac{1 + \\cos 2x}{2}" : "\\sin^{2}x = \\dfrac{1 - \\cos 2x}{2}"}$; nguyên hàm $\\dfrac{x}{2} ${cs ? "+" : "-"} \\dfrac{\\sin 2x}{4}$ (kiểm tra bằng đạo hàm).`, `Thay cận; $\\sin 2x = 0$ tại cả hai cận.`, [`Kết quả $= \\dfrac{1}{2}\\cdot\\pi = \\dfrac{\\pi}{2}$ (một nửa độ dài đoạn lấy tích phân).`]);
    return { t: "mc", q: `Thể tích khối tròn xoay tạo thành khi quay hình phẳng giới hạn bởi đồ thị $y = ${fl}$, trục hoành và hai đường thẳng $x = ${lo}$, $x = ${hi}$ quanh trục $Ox$ bằng`, a: M(A), d: uniq(M(A), d).slice(0, 3), fig,
      gy: sq ? `$f^{2}(x) = ${k}${fn}$ nên chỉ cần $\\int ${fn}\\,dx$.` : `Hạ bậc $${cs ? "\\cos" : "\\sin"}^{2}x$; tích phân trên đoạn dài $\\pi$ bằng $\\dfrac{\\pi}{2}$.`, c: { k: "N", e: `pi*integrate(${py}, ${Ppy})` },
      lg: LG(`Dùng công thức thể tích khối tròn xoay.`, [S(`$V = \\pi\\int_{${lo}}^{${hi}} ${sq ? (k === 1 ? "" : k) + fn : (k * k === 1 ? "" : k * k) + (cs ? "\\cos^{2}x" : "\\sin^{2}x")}\\,dx$.`, `$V = \\pi\\int_a^b f^{2}(x)\\,dx$.`, `Bình phương $f(x) = ${fl}$.`, [`$f^{2}(x) = ${sq ? k + fn : k * k + (cs ? "\\cos^{2}x" : "\\sin^{2}x")}$.`]), step2,
        S(`$V = ${A}$.`, `Nhân lại với hệ số và $\\pi$.`, `Thay vào $V$.`, [`$V = \\pi\\cdot ${sq ? k + "\\cdot 2" : k * k + "\\cdot\\dfrac{\\pi}{2}"} = ${A}$.`])], `Chọn $V = ${A}$.`) };
  });
  add(8, B13, "Thể tích khối cầu, chỏm cầu bằng tích phân", SG(B13), r => {
    const Rr = R(r, 2, 9), c1 = R(r, -Rr, Rr - 1), c2 = R(r, c1 + 1, Rr), full = c1 === -Rr && c2 === Rr, V = qs(Q(Rr * Rr * (c2 - c1)), Q(c2 ** 3 - c1 ** 3, 3)); if (!okA(FA(V))) return null; const f = x => Math.sqrt(Math.max(0, Rr * Rr - x * x));
    const fig = PLOT({ x0: -Rr - 0.8, x1: Rr + 0.8, y0: -Rr * 1.25, y1: Rr * 1.25, H: 220, W: 240, sh: [{ f, a: c1, b: c2 }], fs: [{ f, a: -Rr, b: Rr }], rot: { f, a: c1, b: c2 }, xt: [c1, c2].filter(Boolean) });
    return { t: "num", q: `Cho hình phẳng giới hạn bởi đồ thị $y = \\sqrt{${Rr * Rr} - x^{2}}$, trục hoành và hai đường thẳng $x = ${c1}$, $x = ${c2}$. Quay hình phẳng đó quanh trục $Ox$ được ${full ? "khối cầu" : "một phần khối cầu"} có thể tích $V = a\\pi$. Tìm $a$ (ghi dạng số nguyên hoặc phân số tối giản).`, a: FA(V), fig, gy: `$V = \\pi\\int_{${c1}}^{${c2}} (${Rr * Rr} - x^{2})dx$.`, c: { k: "N", e: `integrate(${Rr * Rr} - x**2, (x, ${c1}, ${c2}))` },
      lg: LG(`Bình phương làm mất căn; dùng công thức thể tích khối tròn xoay.`, [S(`$V = \\pi\\int_{${c1}}^{${c2}} (${Rr * Rr} - x^{2})dx$.`, `$V = \\pi\\int_a^b f^{2}(x)\\,dx$.`, `$f^{2}(x) = ${Rr * Rr} - x^{2}$ (với $|x| \\le ${Rr}$).`, [`Cận $x = ${c1}$ đến $x = ${c2}$.`]),
        S(`$V = ${FX(V)}\\pi$.`, `Nguyên hàm $${Rr * Rr}x - \\dfrac{x^{3}}{3}$; Newton – Leibniz.`, `Thay cận.`, [`$F(${c2}) = ${FX(qs(Q(Rr * Rr * c2), Q(c2 ** 3, 3)))}$.`, `$F(${c1}) = ${FX(qs(Q(Rr * Rr * c1), Q(c1 ** 3, 3)))}$.`, `$F(${c2}) - F(${c1}) = ${FX(V)}$.`], full ? `Kiểm tra lại: công thức $\\dfrac{4}{3}\\pi R^{3}$ với $R = ${Rr}$.` : "")], `$a = ${FX(V)}$.`) };
  });
  add(8, B13, "Thể tích vật thể có mặt cắt là tam giác đều", SG(B13), r => {
    const c = R(r, 1, 6), a = R(r, 0, 3), b = a + R(r, 1, 5), v = Math.sqrt(3) / 4 * c * c * (b * b - a * a) / 2, o = AR(v); if (!o) return null;
    return { t: "num", q: `Một vật thể nằm giữa hai mặt phẳng $x = ${a}$ và $x = ${b}$. Mặt cắt của vật thể bởi mặt phẳng vuông góc với $Ox$ tại điểm có hoành độ $x$ là tam giác đều cạnh $${c === 1 ? "" : c}\\sqrt{x}$. Tính thể tích vật thể${RT(o)}.`, a: o.a, fig: SLICE({ a, b }), gy: `Diện tích tam giác đều cạnh $u$ là $\\dfrac{\\sqrt{3}}{4}u^{2}$.`,
      c: { k: "N", e: `integrate(sqrt(3)/4*(${c}*sqrt(x))**2, (x, ${a}, ${b}))`, rd: o.d },
      lg: LG(`Lập $S(x)$ rồi tích phân.`, [S(`$S(x) = \\dfrac{${c * c === 1 ? "" : c * c}\\sqrt{3}}{4}x$.`, `Tam giác đều cạnh $u$: $S = \\dfrac{\\sqrt{3}}{4}u^{2}$.`, `$u = ${c}\\sqrt{x}$ nên $u^{2} = ${c * c}x$.`, [`$S(x) = \\dfrac{\\sqrt{3}}{4}\\cdot ${c * c}x$.`]),
        S(`$V = \\dfrac{${c * c === 1 ? "" : c * c}\\sqrt{3}}{4}\\cdot\\dfrac{${b * b} - ${a * a}}{2} ${o.ap}$.`, `$V = \\int_a^b S(x)\\,dx$.`, `$\\int_{${a}}^{${b}} x\\,dx = \\dfrac{${b}^{2} - ${a}^{2}}{2}$.`, [`$= \\dfrac{${c * c * (b * b - a * a)}\\sqrt{3}}{8} \\approx ${DX(v.toFixed(4))}$.`])], `$V \\approx ${o.x}$.`) };
  });
  add(8, B13, "Diện tích cổng parabol và chi phí", TNN, r => {
    const d = R(r, 2, 6) * 2, h = R(r, 3, 8), price = R(r, 2, 9) * 100, area = 2 * d * h / 3, cost = area * price / 1000, o = AR(cost, 1); if (!o) return null;
    const a = 4 * h / (d * d), f = x => h - a * x * x;
    const fig = PLOT({ x0: -d / 2 - 1, x1: d / 2 + 1, y0: -0.6, y1: h * 1.2, W: 260, sh: [{ f, a: -d / 2, b: d / 2 }], fs: [{ f, a: -d / 2, b: d / 2 }], xt: [-d / 2, d / 2], yt: [h] });
    return { t: "num", q: `Một cổng có dạng parabol, chân cổng rộng $${d}$ m, chiều cao $${h}$ m. Người ta lắp cánh cổng bằng tấm thép kín toàn bộ phần mặt cổng với giá $${price}$ nghìn đồng/m². Tính chi phí lắp cánh cổng (đơn vị: triệu đồng)${RT(o)}.`, a: o.a, fig, gy: `Chọn hệ trục: đỉnh $(0; ${h})$, chân cổng $(\\pm ${d / 2}; 0)$; diện tích $= \\dfrac{2}{3}\\cdot$ đáy $\\cdot$ cao.`,
      c: { k: "N", e: `integrate(${h} - Rational(${4 * h},${d * d})*x**2, (x, -${d / 2}, ${d / 2}))*${price}/1000`, rd: 1 },
      lg: LG(`Mô hình hoá cổng bằng parabol trong hệ trục toạ độ rồi tính diện tích bằng tích phân.`, [S(`$y = ${h} - ${FX(Q(4 * h, d * d))}x^{2}$.`, `Parabol đỉnh $(0; h)$: $y = h - ax^{2}$; qua $(\\pm m; 0)$ thì $a = \\dfrac{h}{m^{2}}$.`, `$h = ${h}$, $m = ${d / 2}$.`, [`$a = \\dfrac{${h}}{${d * d / 4}} = ${FX(Q(4 * h, d * d))}$.`]),
        S(`$S = \\int_{-${d / 2}}^{${d / 2}} \\left(${h} - ${FX(Q(4 * h, d * d))}x^{2}\\right)dx = ${FX(Q(2 * d * h, 3))}$ (m²).`, `$S = \\int_a^b f(x)\\,dx$ ($f \\ge 0$).`, `Nguyên hàm $${h}x - ${FX(Q(4 * h, 3 * d * d))}x^{3}$.`, [`$F(${d / 2}) - F(-${d / 2}) = 2\\left(${h * d / 2} - ${FX(Q(h * d, 6))}\\right) = ${FX(Q(2 * d * h, 3))}$.`, `Kiểm tra lại: $\\dfrac{2}{3}\\cdot ${d}\\cdot ${h} = ${FX(Q(2 * d * h, 3))}$.`]),
        S(`Chi phí: $${FX(Q(2 * d * h, 3))}\\cdot ${price} = ${DX(cl(area * price))}$ nghìn đồng $${o.ap}$ triệu đồng.`, `Chi phí = diện tích $\\times$ đơn giá; $1$ triệu $= 1000$ nghìn.`, `Nhân rồi đổi đơn vị.`, [`$${DX(cl(area * price))} : 1000 \\approx ${DX(cost.toFixed(3))}$.`])], `Chi phí khoảng $${o.x}$ triệu đồng.`) };
  });
  add(8, B13, "Diện tích biểu tượng giới hạn bởi hai parabol (bài toán thực tế)", TNN, r => {
    const a = R(r, 2, 6), h1 = R(r, 2, 6), h2 = R(r, 1, 4), price = R(r, 1, 6) * 50, area = 4 / 3 * a * (h1 + h2), cost = area * price / 1000, o = AR(cost, 2); if (!o) return null;
    const f = x => h1 * (1 - x * x / (a * a)), g = x => -h2 * (1 - x * x / (a * a));
    const fig = PLOT({ x0: -a - 0.9, x1: a + 0.9, y0: -h2 * 1.4, y1: h1 * 1.3, W: 260, sh: [{ f, g, a: -a, b: a }], fs: [{ f, a: -a, b: a }, { f: g, a: -a, b: a }], xt: [-a, a], yt: [h1, -h2] });
    return { t: "num", q: `Một biểu tượng được giới hạn bởi hai parabol có chung hai đầu mút cách nhau $${2 * a}$ dm; đỉnh parabol phía trên cách đường nối hai đầu mút $${h1}$ dm, đỉnh parabol phía dưới cách $${h2}$ dm (như hình). Sơn biểu tượng hết $${price}$ nghìn đồng/dm². Tính chi phí sơn (triệu đồng)${RT(o)}.`, a: o.a, fig,
      gy: `Đặt hệ trục: hai đầu mút $(\\pm ${a}; 0)$; $y_1 = ${h1}\\left(1 - \\frac{x^{2}}{${a * a}}\\right)$, $y_2 = -${h2}\\left(1 - \\frac{x^{2}}{${a * a}}\\right)$.`,
      c: { k: "N", e: `integrate(${h1}*(1 - x**2/${a * a}) + ${h2}*(1 - x**2/${a * a}), (x, -${a}, ${a}))*${price}/1000`, rd: 2 },
      lg: LG(`Mô hình hoá hai parabol trong hệ trục, diện tích là tích phân hiệu "trên trừ dưới".`, [S(`$y_1 - y_2 = ${h1 + h2}\\left(1 - \\dfrac{x^{2}}{${a * a}}\\right)$.`, `Parabol qua $(\\pm a; 0)$, đỉnh $(0; h)$: $y = h\\left(1 - \\dfrac{x^{2}}{a^{2}}\\right)$.`, `Với $a = ${a}$: đỉnh trên $(0; ${h1})$, đỉnh dưới $(0; -${h2})$.`, [`Hiệu "trên trừ dưới" $= (${h1} + ${h2})\\left(1 - \\dfrac{x^{2}}{${a * a}}\\right)$.`]),
        S(`$S = \\int_{-${a}}^{${a}} ${h1 + h2}\\left(1 - \\dfrac{x^{2}}{${a * a}}\\right)dx = ${FX(Q(4 * a * (h1 + h2), 3))}$ (dm²).`, `$S = \\int_a^b |f - g|\\,dx$; $\\int_{-a}^{a}\\left(1 - \\dfrac{x^{2}}{a^{2}}\\right)dx = \\dfrac{4a}{3}$.`, `Nguyên hàm $x - \\dfrac{x^{3}}{3a^{2}}$.`, [`$\\int_{-${a}}^{${a}}\\left(1 - \\dfrac{x^{2}}{${a * a}}\\right)dx = 2\\left(${a} - \\dfrac{${a}}{3}\\right) = ${FX(Q(4 * a, 3))}$.`, `Nhân $${h1 + h2}$: $${FX(Q(4 * a * (h1 + h2), 3))}$.`]),
        S(`Chi phí $\\approx ${o.x}$ triệu đồng.`, `Chi phí = diện tích $\\times$ đơn giá.`, `Nhân rồi đổi nghìn sang triệu.`, [`$${FX(Q(4 * a * (h1 + h2), 3))}\\cdot ${price} \\approx ${DX((area * price).toFixed(2))}$ nghìn đồng $\\approx ${DX(cost.toFixed(4))}$ triệu đồng.`])], `Chi phí khoảng $${o.x}$ triệu đồng.`) };
  });
  add(8, B12, "Quãng đường khi đồ thị vận tốc là parabol", TNN + " (đồ thị vận tốc)", r => {
    const t1 = R(r, 1, 3), vm = R(r, 4, 12), T = R(r, 1, 2 * t1), k = vm / (t1 * t1), v = vm * T * T / t1 - k * T ** 3 / 3, o = AR(v, 1); if (!o) return null; const f = x => -k * (x - t1) ** 2 + vm;
    const fig = PLOT({ x0: -0.4, x1: 2 * t1 + 0.6, y0: -vm * 0.1, y1: vm * 1.25, sh: [{ f, a: 0, b: T }], fs: [{ f, a: 0, b: 2 * t1 }], xl: "t", yl: "v", xt: [t1, T].filter((x, i, a) => a.indexOf(x) === i), yt: [vm], vl: [{ x: t1, y: vm }], hl: [{ x: t1, y: vm }], pts: [{ x: t1, y: vm, l: "I" }] });
    return { t: "num", q: `Một vật chuyển động trong $${2 * t1}$ giờ với vận tốc $v$ (km/h) phụ thuộc thời gian $t$ (h) có đồ thị là một phần parabol đi qua gốc toạ độ và có đỉnh $I(${t1}; ${vm})$ (như hình). Tính quãng đường vật đi được trong $${T}$ giờ đầu (km)${RT(o)}.`, a: o.a, fig,
      gy: `Parabol đỉnh $I(${t1}; ${vm})$: $v(t) = a(t - ${t1})^{2} + ${vm}$, qua $O$ tìm $a$.`, c: { k: "N", e: `integrate(-Rational(${vm},${t1 * t1})*(x - ${t1})**2 + ${vm}, (x, 0, ${T}))`, rd: 1 },
      lg: LG(`Lập phương trình parabol từ đỉnh và gốc toạ độ, rồi tích phân vận tốc.`, [S(`$v(t) = -${FX(Q(vm, t1 * t1))}t^{2} + ${FX(Q(2 * vm, t1))}t$.`, `Parabol có đỉnh $(t_0; v_0)$: $v = a(t - t_0)^{2} + v_0$.`, `Qua $O(0; 0)$: $a\\cdot ${t1 * t1} + ${vm} = 0$.`, [`$a = -${FX(Q(vm, t1 * t1))}$.`, `$v(t) = -${FX(Q(vm, t1 * t1))}(t - ${t1})^{2} + ${vm} = -${FX(Q(vm, t1 * t1))}t^{2} + ${FX(Q(2 * vm, t1))}t$.`]),
        S(`$s = \\int_0^{${T}} v(t)\\,dt ${o.ap}$ (km).`, `$s = \\int_a^b v(t)\\,dt$ ($v \\ge 0$).`, `Nguyên hàm $-${FX(Q(vm, 3 * t1 * t1))}t^{3} + ${FX(Q(vm, t1))}t^{2}$, thay cận $${T}$ và $0$.`, [`$s = -${FX(Q(vm, 3 * t1 * t1))}\\cdot ${T ** 3} + ${FX(Q(vm, t1))}\\cdot ${T * T} \\approx ${DX(v.toFixed(4))}$.`])], `$s \\approx ${o.x}$ km.`) };
  });
  add(8, B12, "Quãng đường khi vận tốc gồm phần parabol và phần không đổi", TNN + " (đồ thị vận tốc)", r => {
    const t1 = R(r, 1, 4), vm = R(r, 3, 15), t2 = t1 + R(r, 1, 3), k = vm / (t1 * t1), s1 = 2 * vm * t1 / 3, s2 = vm * (t2 - t1), v = s1 + s2, o = AR(v, 1); if (!o) return null;
    const f = x => x <= t1 ? -k * (x - t1) ** 2 + vm : vm;
    const fig = PLOT({ x0: -0.4, x1: t2 + 0.7, y0: -vm * 0.1, y1: vm * 1.3, sh: [{ f, a: 0, b: t2 }], fs: [{ f, a: 0, b: t2 }], xl: "t", yl: "v", xt: [t1, t2], yt: [vm], vl: [{ x: t1, y: vm }, { x: t2, y: vm }], pts: [{ x: t1, y: vm, l: "I" }] });
    return { t: "num", q: `Một xe chuyển động với vận tốc $v$ (m/s) theo thời gian $t$ (s): trong $${t1}$ giây đầu đồ thị là một phần parabol qua gốc toạ độ có đỉnh $I(${t1}; ${vm})$, sau đó xe đi đều với vận tốc $${vm}$ m/s đến thời điểm $t = ${t2}$ s (như hình). Tính quãng đường xe đi được trong $${t2}$ giây đó (mét)${RT(o)}.`, a: o.a, fig,
      gy: `Tách $[0; ${t1}]$ (parabol) và $[${t1}; ${t2}]$ (hằng số).`, c: { k: "N", e: `integrate(-Rational(${vm},${t1 * t1})*(x - ${t1})**2 + ${vm}, (x, 0, ${t1})) + ${vm}*(${t2} - ${t1})`, rd: 1 },
      lg: LG(`Vận tốc cho bởi hai công thức nên tách quãng đường thành hai phần (tính chất cộng đoạn).`, [S(`$v(t) = -${FX(Q(vm, t1 * t1))}t^{2} + ${FX(Q(2 * vm, t1))}t$ trên $[0; ${t1}]$.`, `Parabol đỉnh $(t_0; v_0)$: $v = a(t - t_0)^{2} + v_0$, qua $O$.`, `$a\\cdot ${t1 * t1} + ${vm} = 0$.`, [`$a = -${FX(Q(vm, t1 * t1))}$.`]),
        S(`$s_1 = \\int_0^{${t1}} v(t)dt = ${FX(Q(2 * vm * t1, 3))}$ (m).`, `Newton – Leibniz.`, `Nguyên hàm $-${FX(Q(vm, 3 * t1 * t1))}t^{3} + ${FX(Q(vm, t1))}t^{2}$.`, [`$F(${t1}) = -${FX(Q(vm * t1, 3))} + ${vm * t1} = ${FX(Q(2 * vm * t1, 3))}$.`]),
        S(`$s_2 = ${vm}\\cdot ${t2 - t1} = ${s2}$ (m); $s = s_1 + s_2 ${o.ap}$.`, `Chuyển động đều: $s = v\\cdot t$ (cũng là $\\int_{${t1}}^{${t2}} ${vm}\\,dt$).`, `Cộng hai phần.`, [`$s = ${FX(Q(2 * vm * t1, 3))} + ${s2} \\approx ${DX(v.toFixed(4))}$.`])], `$s \\approx ${o.x}$ m.`) };
  });
  add(8, B12, "Quãng đường khi chạy đều rồi phanh", SG(B12), r => {
    const v0 = R(r, 2, 12) * 2, T = R(r, 1, 10), a = P(r, [1, 2, 3, 4, 5, 6, 8, 10]), t0 = v0 / a, v = v0 * T + v0 * v0 / (2 * a), o = AR(v, 1); if (!o) return null; const f = x => x <= T ? v0 : Math.max(0, v0 - a * (x - T));
    const fig = PLOT({ x0: -0.5, x1: T + t0 + 1, y0: -v0 * 0.1, y1: v0 * 1.3, sh: [{ f, a: 0, b: T + t0 }], fs: [{ f, a: 0, b: T + t0 + 0.5 }], xl: "t", yl: "v", xt: [T], yt: [v0] });
    return { t: "num", q: `Một ô tô chạy đều với vận tốc $${v0}$ m/s trong $${T}$ giây thì gặp chướng ngại vật, người lái đạp phanh; từ đó ô tô chuyển động chậm dần đều với vận tốc $v(t) = ${v0} - ${a}t$ (m/s) ($t$ tính từ lúc đạp phanh). Tính quãng đường ô tô đi được từ đầu đến khi dừng hẳn (mét)${RT(o)}.`, a: o.a, fig, gy: `Quãng đường $= ${v0}\\cdot ${T} + \\int_0^{t_0} (${v0} - ${a}t)\\,dt$ với $t_0$ là lúc dừng.`,
      c: { k: "N", e: `${v0}*${T} + integrate(${v0} - ${a}*x, (x, 0, Rational(${v0},${a})))`, rd: 1 },
      lg: LG(`Chia thành giai đoạn chạy đều và giai đoạn phanh.`, [S(`Giai đoạn đều: $${v0}\\cdot ${T} = ${v0 * T}$ m.`, `$s = v\\cdot t$.`, `Nhân vận tốc với thời gian.`, [`$${v0 * T}$ m.`]), S(`Dừng khi $t_0 = ${DX(t0)}$ s.`, `Dừng khi $v(t) = 0$.`, `Giải $${v0} - ${a}t = 0$.`, [`$t_0 = \\dfrac{${v0}}{${a}} = ${DX(t0)}$.`]),
        S(`Giai đoạn phanh: $\\int_0^{${DX(t0)}} (${v0} - ${a}t)dt = ${DX(v0 * v0 / (2 * a))}$ m.`, `$\\int (m - kt)dt = mt - \\dfrac{k}{2}t^{2} + C$.`, `Thay cận.`, [`$${v0}\\cdot ${DX(t0)} - ${FX(Q(a, 2))}\\cdot ${DX(t0)}^{2} = ${DX(v0 * v0 / (2 * a))}$.`]), S(`Tổng $${o.ap}$ m.`, `Cộng hai giai đoạn.`, `Cộng.`, [`$${v0 * T} + ${DX(v0 * v0 / (2 * a))} = ${DX(v)}$.`])], `$s \\approx ${o.x}$ m.`) };
  });
  add(8, B11, "Diện tích vết dầu loang khi biết tốc độ lan", SG(B11), r => {
    const k = R(r, 1, 9) * 3, m = R(r, 1, 8), T = m * m, v = 2 * k / 3 * m ** 3, ctx = P(r, ["vết dầu loang trên mặt biển", "đám bèo trên mặt hồ", "vết mực loang trên tờ giấy thấm"]); if (!okA(String(v))) return null;
    return { t: "num", q: `Một ${ctx} có diện tích $S(t)$ (m²) tăng với tốc độ $S'(t) = ${k}\\sqrt{t}$ (m²/phút), $t$ tính bằng phút, lúc đầu $S(0) = 0$. Tính diện tích của nó sau $${T}$ phút.`, a: String(v), gy: `$S(t) = \\int ${k}\\sqrt{t}\\,dt = ${2 * k / 3}t\\sqrt{t} + C$.`, c: { k: "N", e: `integrate(${k}*sqrt(x), (x, 0, ${T}))` },
      lg: LG(`$S(t)$ là nguyên hàm của tốc độ $S'(t)$; điều kiện $S(0) = 0$ cho hằng số.`, [S(`$S(t) = ${2 * k / 3}t\\sqrt{t}$.`, `$\\int \\sqrt{t}\\,dt = \\dfrac{2}{3}t\\sqrt{t} + C$.`, `Lấy nguyên hàm rồi dùng $S(0) = 0$ được $C = 0$.`, [`$\\int ${k}\\sqrt{t}\\,dt = ${k}\\cdot\\dfrac{2}{3}t\\sqrt{t} + C = ${2 * k / 3}t\\sqrt{t} + C$.`, `$S(0) = C = 0$.`]),
        S(`$S(${T}) = ${2 * k / 3}\\cdot ${T}\\cdot ${m} = ${v}$ (m²).`, `Thay số; $\\sqrt{${T}} = ${m}$.`, `Thay $t = ${T}$.`, [`$= ${v}$.`])], `Diện tích là $${v}$ m².`) };
  });
  add(8, B11, "Lợi nhuận lớn nhất khi biết lợi nhuận cận biên", SG(B11) + " (ứng dụng kinh tế)", r => {
    const b = R(r, 1, 5) * 2, xs = R(r, 2, 10), a = b * xs, c = R(r, 0, 9) * 10, v = a * xs - b * xs * xs / 2 - c; if (!okA(String(v)) || v <= 0) return null;
    return { t: "num", q: `Lợi nhuận cận biên của một xưởng khi bán $x$ sản phẩm (mỗi ngày) là $P'(x) = ${a} - ${b}x$ (nghìn đồng/sản phẩm), và $P(0) = ${-c}$ (nghìn đồng). Tính lợi nhuận lớn nhất (nghìn đồng) xưởng có thể đạt mỗi ngày.`, a: String(v), gy: `$P(x) = \\int P'(x)dx$; $P$ lớn nhất khi $P'(x) = 0$.`,
      c: { k: "MAX", e: `integrate(${a} - ${b}*t, (t, 0, x)) - ${c}`, lo: 0, hi: 3 * xs },
      lg: LG(`Tìm $P(x)$ từ $P'(x)$, rồi khảo sát cực đại.`, [S(`$P(x) = ${a}x - ${b / 2}x^{2} - ${c}$.`, `$P(x)$ là nguyên hàm của $P'(x)$; $P(0)$ cho hằng số.`, `$\\int (${a} - ${b}x)dx = ${a}x - ${b / 2}x^{2} + C$; $P(0) = C = ${-c}$.`, [`$C = ${-c}$.`]),
        S(`$P'(x) = 0 \\Leftrightarrow x = ${xs}$; $P_{\\max} = P(${xs}) = ${v}$.`, `$P'$ đổi dấu từ $+$ sang $-$ tại $x = ${xs}$ nên đó là điểm cực đại, cũng là giá trị lớn nhất trên $[0; +\\infty)$.`, `Giải $${a} - ${b}x = 0$.`, [`$x = ${xs}$.`, `$P(${xs}) = ${a}\\cdot ${xs} - ${b / 2}\\cdot ${xs * xs} - ${c} = ${v}$.`])], `Lợi nhuận lớn nhất là $${v}$ nghìn đồng.`) };
  });
  add(8, B13, "Kiểm tra giá trị diện tích giữa parabol và đường thẳng (đúng/sai)", TND, r => {
    const p = R(r, -2, 1), q = p + R(r, 1, 4), b = R(r, -3, 3), par = [pw(1, 2), pw(b, 1)], lin = [pw(p + q + b, 1), pw(-p * q, 0)], v = Q((q - p) ** 3, 6), wrong = P(r, [Q((q - p) ** 3, 3), Q((q - p) ** 2, 2), qa(v, 1)]), ok = P(r, [true, false]), cv = ok ? v : wrong; if (qeq(wrong, v)) return null;
    return { t: "tf", q: `Khẳng định: "Diện tích hình phẳng giới hạn bởi parabol $y = ${FL(par)}$ và đường thẳng $y = ${FL(lin)}$ bằng $${FX(cv)}$."`, a: ok, gy: `Hiệu hai hàm là $-(x - ${p})(x - ${q})$; $S = \\dfrac{(${q} - ${p})^{3}}{6}$.`,
      c: { k: "N", e: `integrate(Abs((${PY(lin)}) - (${PY(par)})), (x, ${p}, ${q}))`, v: `${cv.p}/${cv.q}` },
      lg: LG(`Tính đúng diện tích rồi so với số trong khẳng định.`, stArea2(lin, par, Q(p), Q(q), v, FL(lin), FL(par)), `Khẳng định ${ok ? "Đúng" : "Sai"} ($S = ${FX(v)}$).`) };
  });
  add(8, B12, "Đọc đồ thị vận tốc gấp khúc tính quãng đường", TNN + " (đồ thị vận tốc)", r => {
    const t1 = R(r, 1, 4), t2 = t1 + R(r, 1, 5), t3 = t2 + R(r, 1, 4), vm = R(r, 2, 10) * 2, s = vm * t1 / 2 + vm * (t2 - t1) + vm * (t3 - t2) / 2; if (!okA(String(s))) return null;
    const f = x => x <= t1 ? vm * x / t1 : x <= t2 ? vm : vm * (t3 - x) / (t3 - t2), d = D3(String(s), [String(vm * t3), String(vm * (t2 - t1)), String(s + vm * t1 / 2), String(vm * (t3 + t2 - t1))]);
    const fig = PLOT({ x0: -0.5, x1: t3 + 0.8, y0: -vm * 0.1, y1: vm * 1.25, sh: [{ f, a: 0, b: t3 }], fs: [{ f, a: 0, b: t3 }], xl: "t", yl: "v", xt: [t1, t2, t3], yt: [vm], vl: [{ x: t1, y: vm }, { x: t2, y: vm }], hl: [{ x: t1, y: vm }] });
    return { t: "mc", q: `Một vật chuyển động có đồ thị vận tốc $v$ (m/s) theo thời gian $t$ (s) như hình (gồm ba đoạn thẳng). Quãng đường vật đi được từ $t = 0$ đến $t = ${t3}$ s là`, a: M(s + " \\text{ m}"), d: d.map(x => M(x + " \\text{ m}")), fig, gy: `Quãng đường = diện tích hình thang dưới đồ thị.`,
      c: { k: "N", e: `integrate(Piecewise((${vm}*x/${t1}, x <= ${t1}), (${vm}, x <= ${t2}), (${vm}*(${t3} - x)/${t3 - t2}, True)), (x, 0, ${t3}))` },
      lg: LG(`$s = \\int_0^{${t3}} v(t)\\,dt$ bằng diện tích phần dưới đồ thị (hình thang).`, [S(`Chia thành ba phần.`, `Tính chất cộng đoạn; tích phân của hàm bậc nhất không âm bằng diện tích tam giác/hình chữ nhật dưới đồ thị.`, `Các đoạn $[0; ${t1}]$, $[${t1}; ${t2}]$, $[${t2}; ${t3}]$.`, [`Tam giác trái: $\\dfrac{1}{2}\\cdot ${t1}\\cdot ${vm} = ${vm * t1 / 2}$.`, `Hình chữ nhật: $${t2 - t1}\\cdot ${vm} = ${vm * (t2 - t1)}$.`, `Tam giác phải: $\\dfrac{1}{2}\\cdot ${t3 - t2}\\cdot ${vm} = ${vm * (t3 - t2) / 2}$.`]),
        S(`$s = ${s}$ m.`, `Cộng ba phần.`, `Cộng.`, [`$${vm * t1 / 2} + ${vm * (t2 - t1)} + ${vm * (t3 - t2) / 2} = ${s}$.`], `Kiểm tra lại: diện tích hình thang $\\dfrac{(${t3} + ${t2 - t1})\\cdot ${vm}}{2} = ${s}$.`)], `Chọn $${s}$ m.`) };
  });
  /* ======================= CẢNH GIỚI 9 – VẬN DỤNG (3) ======================= */
  add(9, B12, "Xác định tam thức bậc hai từ giá trị, đạo hàm và tích phân", SG(B12), r => {
    const a = R(r, 1, 4) * 3 * P(r, [1, -1]), b = R(r, -6, 6) * 2, c = R(r, -9, 9), X = P(r, [2, 3, -1, -2]), d1 = 2 * a + b, I = a / 3 + b / 2 + c, v = a * X * X + b * X + c; if (!Number.isInteger(I) || !okA(String(v))) return null;
    return { t: "num", q: `Cho hàm số $f(x) = ax^{2} + bx + c$ thoả mãn $f(0) = ${c}$, $f'(1) = ${d1}$ và $\\int_{0}^{1} f(x)\\,dx = ${I}$. Tính $f(${X})$.`, a: String(v), gy: `Lập hệ ba phương trình ẩn $a$, $b$, $c$.`,
      c: { k: "SYS", vars: ["a", "b", "c"], eqs: [`c - (${c})`, `2*a + b - (${d1})`, `integrate(a*x**2 + b*x + c, (x, 0, 1)) - (${I})`], target: `a*(${X})**2 + b*(${X}) + c` },
      lg: LG(`Mỗi điều kiện cho một phương trình bậc nhất theo $a$, $b$, $c$.`, [S(`$c = ${c}$; $2a + b = ${d1}$; $\\dfrac{a}{3} + \\dfrac{b}{2} + c = ${I}$.`, `$f'(x) = 2ax + b$; $\\int_0^1 (ax^{2} + bx + c)dx = \\dfrac{a}{3} + \\dfrac{b}{2} + c$.`, `Thay $x = 0$ vào $f$, $x = 1$ vào $f'$; tính tích phân bằng Newton – Leibniz.`, [`$f(0) = c = ${c}$.`, `$f'(1) = 2a + b = ${d1}$.`, `$\\left. \\left(\\dfrac{ax^{3}}{3} + \\dfrac{bx^{2}}{2} + cx\\right)\\right|_0^1 = \\dfrac{a}{3} + \\dfrac{b}{2} + c = ${I}$.`]),
        S(`$a = ${a}$, $b = ${b}$.`, `Giải hệ hai phương trình bậc nhất hai ẩn.`, `Từ $c = ${c}$: $\\dfrac{a}{3} + \\dfrac{b}{2} = ${I - c}$, tức $2a + 3b = ${6 * (I - c)}$; kết hợp $2a + b = ${d1}$.`, [`Trừ vế: $2b = ${6 * (I - c) - d1}$ nên $b = ${b}$.`, `$2a = ${d1} - ${PP(b)} = ${2 * a}$ nên $a = ${a}$.`]),
        S(`$f(${X}) = ${v}$.`, `Thay số.`, `$f(x) = ${FL([pw(a, 2), pw(b, 1), pw(c, 0)])}$.`, [`$f(${X}) = ${a}\\cdot ${X * X} + ${PP(b)}\\cdot ${PP(X)} + ${PP(c)} = ${v}$.`])], `$f(${X}) = ${v}$.`) };
  });
  add(9, B12, "Tìm hàm bậc nhất từ hai tích phân", SG(B12), r => {
    const a = R(r, 1, 6) * 2 * P(r, [1, -1]), b = R(r, -9, 9), p = a * 3 / 2 + b, q = a / 2 + b, tg = P(r, [0, 1]), v = tg ? a * b : a + 2 * b; if (!okA(String(v))) return null;
    return { t: "num", q: `Cho hàm số $f(x) = ax + b$ thoả mãn $\\int_{1}^{2} f(x)\\,dx = ${p}$ và $\\int_{0}^{1} f(x)\\,dx = ${q}$. Tính ${tg ? "$a\\cdot b$" : "$a + 2b$"}.`, a: String(v), gy: `$\\int_1^2 (ax + b)dx = \\dfrac{3a}{2} + b$; $\\int_0^1 (ax + b)dx = \\dfrac{a}{2} + b$.`,
      c: { k: "SYS", vars: ["a", "b"], eqs: [`integrate(a*x + b, (x, 1, 2)) - (${p})`, `integrate(a*x + b, (x, 0, 1)) - (${q})`], target: tg ? "a*b" : "a + 2*b" },
      lg: LG(`Tính hai tích phân theo $a$, $b$ rồi giải hệ.`, [S(`$\\dfrac{3a}{2} + b = ${p}$ và $\\dfrac{a}{2} + b = ${q}$.`, `$\\int (ax + b)dx = \\dfrac{ax^{2}}{2} + bx + C$; Newton – Leibniz.`, `Thay cận.`, [`$\\left(2a + 2b\\right) - \\left(\\dfrac{a}{2} + b\\right) = \\dfrac{3a}{2} + b$.`, `$\\left(\\dfrac{a}{2} + b\\right) - 0 = \\dfrac{a}{2} + b$.`]),
        S(`$a = ${a}$, $b = ${b}$.`, `Giải hệ.`, `Trừ hai phương trình: $a = ${p} - ${PP(q)}$.`, [`$a = ${a}$; $b = ${q} - \\dfrac{${a}}{2} = ${b}$.`]), S(`${tg ? `$ab = ${v}$` : `$a + 2b = ${v}$`}.`, `Thay số.`, `Tính.`, [tg ? `$${a}\\cdot ${PP(b)} = ${v}$.` : `$${a} + 2\\cdot ${PP(b)} = ${v}$.`])], `Kết quả bằng $${v}$.`) };
  });
  add(9, B11, "Tìm hệ số để $(ax + b)e^x$ là nguyên hàm của $(cx + d)e^x$", SG(B11) + " (đạo hàm của tích)", r => {
    const c = nzc(r), d = R(r, -9, 9), a = c, b = d - c, tg = P(r, [0, 1, 2]), v = tg === 0 ? a + b : tg === 1 ? a * b : 2 * a - b; if (!okA(String(v))) return null; const tt = ["a + b", "a\\cdot b", "2a - b"][tg];
    return { t: "num", q: `Biết $F(x) = (ax + b)e^{x}$ là một nguyên hàm của hàm số $f(x) = (${FL([pw(c, 1), pw(d, 0)])})e^{x}$. Tính $${tt}$.`, a: String(v), gy: `$F'(x) = ae^{x} + (ax + b)e^{x} = (ax + a + b)e^{x}$.`,
      c: { k: "IDENT", F: "(a*x + b)*exp(x)", f: `(${c}*x + (${d}))*exp(x)`, vars: ["a", "b"], target: ["a + b", "a*b", "2*a - b"][tg] },
      lg: LG(`$F$ là nguyên hàm của $f$ nên $F'(x) = f(x)$ với mọi $x$; đồng nhất hệ số.`, [S(`$F'(x) = (ax + a + b)e^{x}$.`, `Đạo hàm của tích: $(uv)' = u'v + uv'$; $(e^{x})' = e^{x}$.`, `$u = ax + b$, $v = e^{x}$.`, [`$F'(x) = a\\cdot e^{x} + (ax + b)e^{x} = (ax + a + b)e^{x}$.`]),
        S(`$a = ${c}$, $a + b = ${d}$ nên $b = ${b}$.`, `Hai đa thức bằng nhau với mọi $x$ khi các hệ số tương ứng bằng nhau.`, `So sánh $(ax + a + b)e^{x}$ với $(${FL([pw(c, 1), pw(d, 0)])})e^{x}$ (chia hai vế cho $e^{x} > 0$).`, [`Hệ số của $x$: $a = ${c}$.`, `Hệ số tự do: $a + b = ${d}$, nên $b = ${b}$.`]), S(`$${tt} = ${v}$.`, `Thay số.`, `Tính.`, [`$= ${v}$.`])], `$${tt} = ${v}$.`) };
  });
  add(9, B12, "Tích phân của $(\\sin\\frac{x}{2} + \\cos\\frac{x}{2})^2$", SG(B12), r => {
    const k = R(r, 1, 20), mn = P(r, [1, -1]), w = R(r, 0, 2), up = ["\\pi", "2\\pi", "\\dfrac{\\pi}{2}"][w], upy = ["pi", "2*pi", "pi/2"][w], S2 = [2, 0, 1][w];
    const piC = [k === 1 ? "" : k, 2 * k, null][w], piT = w === 2 ? `\\dfrac{${k === 1 ? "" : k}\\pi}{2}` : `${piC}\\pi`, cst = k * S2 * mn;
    const ET = (pt, c0) => c0 === 0 ? pt : pt + (c0 > 0 ? " + " : " - ") + Math.abs(c0), A = ET(piT, cst);
    const d = uniq(M(A), [ET(piT, -cst || k), ET(piT, cst ? 2 * cst : 2 * k), ET(`${2 * k}\\pi`, cst), ET(piT, cst ? cst / 2 : -k), piT].map(M)); if (d.length < 3) return null;
    return { t: "mc", q: `Giá trị của $\\int_{0}^{${up}} ${k === 1 ? "" : k}\\left(\\sin\\dfrac{x}{2} ${mn > 0 ? "+" : "-"} \\cos\\dfrac{x}{2}\\right)^{2}dx$ bằng`, a: M(A), d: SH(r, d).slice(0, 3), gy: `Khai triển: $1 ${mn > 0 ? "+" : "-"} 2\\sin\\frac{x}{2}\\cos\\frac{x}{2} = 1 ${mn > 0 ? "+" : "-"} \\sin x$.`,
      c: { k: "N", e: `integrate(${k}*(sin(x/2) + (${mn})*cos(x/2))**2, (x, 0, ${upy}))` },
      lg: LG(`Khai triển bình phương, dùng $\\sin^{2}a + \\cos^{2}a = 1$ và $2\\sin a\\cos a = \\sin 2a$.`, [S(`$\\left(\\sin\\dfrac{x}{2} ${mn > 0 ? "+" : "-"} \\cos\\dfrac{x}{2}\\right)^{2} = 1 ${mn > 0 ? "+" : "-"} \\sin x$.`, `$(u \\pm v)^{2} = u^{2} + v^{2} \\pm 2uv$; $\\sin^{2}a + \\cos^{2}a = 1$; $2\\sin a\\cos a = \\sin 2a$.`, `Với $a = \\dfrac{x}{2}$ thì $2a = x$.`, [`$\\sin^{2}\\dfrac{x}{2} + \\cos^{2}\\dfrac{x}{2} = 1$.`, `$2\\sin\\dfrac{x}{2}\\cos\\dfrac{x}{2} = \\sin x$.`]),
        S(`$${k === 1 ? "" : k}\\int_0^{${up}} (1 ${mn > 0 ? "+" : "-"} \\sin x)dx = ${A}$.`, `$\\int (1 \\pm \\sin x)dx = x \\mp \\cos x + C$.`, `Thay cận $${up}$ và $0$.`, [`$\\int_0^{${up}} 1\\,dx = ${up}$; $\\int_0^{${up}} \\sin x\\,dx = -\\cos(${up}) + \\cos 0 = ${S2}$.`, `$${k}\\left(${up} ${mn > 0 ? "+" : "-"} ${S2}\\right) = ${A}$.`])], `Chọn $${A}$.`) };
  });
  add(9, B12, "Tích phân của hàm $\\max\\{x^2; kx\\}$", SG(B12) + " (tách đoạn)", r => {
    const k = R(r, 1, 6), c = k + R(r, 1, 5), mm = R(r, 0, 6), I1 = Q(k * k * k, 2), I2 = Q(c ** 3 - k ** 3, 3), v = qa(qa(I1, I2), mm * c), oF = okA(FA(v)) ? null : AR(qn(v), 1); if (!okA(FA(v)) && !oF) return null; const f = x => Math.max(x * x, k * x) + mm;
    const fig = PLOT({ x0: -0.5, x1: c + 0.6, y0: -0.5, y1: (c * c + mm) * 1.1, sh: [{ f, a: 0, b: c }], fs: [{ f: x => x * x + mm, dash: 1 }, { f: x => k * x + mm, dash: 1 }, { f, a: 0, b: c }], xt: [k, c], yt: mm ? [mm] : [] });
    return { t: "num", q: `Cho hàm số $f(x) = \\max\\{x^{2}; ${k === 1 ? "" : k}x\\}$ (giá trị lớn hơn trong hai số). Tính $\\int_{0}^{${c}} ${mm ? "[f(x) + " + mm + "]" : "f(x)"}\\,dx$ ${oF ? "(làm tròn kết quả đến hàng phần mười)" : "(ghi dạng phân số tối giản hoặc số nguyên)"}.`, a: oF ? oF.a : FA(v), fig, gy: `So sánh $x^{2}$ và $${k}x$ trên $[0; ${c}]$: đổi vai trò tại $x = ${k}$.`, c: { k: "N", e: `integrate(Max(x**2, ${k}*x) + ${mm}, (x, 0, ${c}))`, rd: oF ? 1 : null },
      lg: LG(`Viết $f$ thành hàm cho bởi hai công thức rồi dùng tính chất cộng đoạn.`, [S(`$f(x) = ${k}x$ trên $[0; ${k}]$, $f(x) = x^{2}$ trên $[${k}; ${c}]$.`, `$x^{2} - ${k}x = x(x - ${k})$ âm trên $(0; ${k})$, dương khi $x > ${k}$.`, `Xét dấu hiệu $x^{2} - ${k}x$.`, [`$x \\in [0; ${k}]$: $x^{2} \\le ${k}x$ nên $f(x) = ${k}x$.`, `$x \\in [${k}; ${c}]$: $x^{2} \\ge ${k}x$ nên $f(x) = x^{2}$.`]),
        S(`$\\int_0^{${k}} ${k}x\\,dx + \\int_{${k}}^{${c}} x^{2}dx${mm ? " + " + mm + "\\cdot " + c : ""} = ${FX(v)}$.`, `$\\int x\\,dx = \\dfrac{x^{2}}{2}$, $\\int x^{2}dx = \\dfrac{x^{3}}{3}$; Newton – Leibniz.`, `Tính từng phần.`, [`$${k}\\cdot\\dfrac{${k * k}}{2} = ${FX(I1)}$.`, `$\\dfrac{${c ** 3} - ${k ** 3}}{3} = ${FX(I2)}$.`].concat(mm ? [`$\\int_0^{${c}} ${mm}\\,dx = ${mm * c}$.`] : []).concat([`Cộng: $${FX(v)}$.`]))], `Kết quả bằng $${FX(v)}$${oF ? " $\\approx " + oF.x + "$" : ""}.`) };
  });
  add(9, B12, "Tìm tham số trong tích phân chứa $|x - k|$", SG(B12), r => {
    const L = R(r, 2, 10), a0 = R(r, 0, 3), B = a0 + L, t0 = L / 2 + R(r, 1, 9) * (L / 2) / 10, kv = a0 + t0, c = t0 * t0 - L * t0 + L * L / 2, o = AR(kv, 2); if (!o || t0 >= L || !ex(c, 2)) return null;
    return { t: "num", q: `Tìm số thực $k$ với $${DX(a0 + L / 2)} < k < ${B}$ thoả mãn $\\int_{${a0}}^{${B}} |x - k|\\,dx = ${DX(c)}$${RT(o)}.`, a: o.a, gy: `Với $${a0} < k < ${B}$: $\\int_{${a0}}^{${B}} |x - k|dx = \\dfrac{(k - ${a0})^{2}}{2} + \\dfrac{(${B} - k)^{2}}{2}$.`,
      c: { k: "SOL", eq: `integrate(Abs(x - kk), (x, ${a0}, ${B})) - (${c})`, v: "kk", lo: a0 + L / 2 + 1e-9, hi: B - 1e-9, rd: o.d, sub: 1 },
      lg: LG(`Tách đoạn tại $x = k$ để bỏ dấu giá trị tuyệt đối, được phương trình bậc hai theo $k$.`, [S(`$\\int_{${a0}}^{${B}} |x - k|dx = \\dfrac{(k - ${a0})^{2} + (${B} - k)^{2}}{2}$.`, `$|x - k| = k - x$ khi $x \\le k$, $= x - k$ khi $x \\ge k$; tính chất cộng đoạn.`, `$\\int_{${a0}}^{k} (k - x)dx = \\dfrac{(k - ${a0})^{2}}{2}$; $\\int_k^{${B}} (x - k)dx = \\dfrac{(${B} - k)^{2}}{2}$.`, [`Đặt $t = k - ${a0}$ ($${DX(L / 2)} < t < ${L}$): biểu thức bằng $t^{2} - ${L}t + ${DX(L * L / 2)}$.`]),
        S(`$t^{2} - ${L}t + ${DX(cl(L * L / 2 - c))} = 0$, chọn $t = ${DX(t0)}$, $k ${o.ap}$.`, `Giải phương trình bậc hai, đối chiếu điều kiện.`, `Phương trình $t^{2} - ${L}t + ${DX(L * L / 2)} = ${DX(c)}$.`, [`$\\Delta' = ${DX(L * L / 4)} - ${DX(cl(L * L / 2 - c))} = ${DX(cl(c - L * L / 4))}$.`, `$t = ${DX(L / 2)} + \\sqrt{${DX(cl(c - L * L / 4))}} = ${DX(t0)}$ (nghiệm dấu trừ không thoả mãn).`, `$k = ${a0} + ${DX(t0)} = ${DX(kv)}$.`])], `$k \\approx ${o.x}$.`) };
  });
  add(9, B12, "Tốc độ trung bình khi vận tốc đổi dấu", SG(B12), r => {
    const p = R(r, 1, 3), q = p + R(r, 1, 4), c = q + R(r, 1, 3), kk = P(r, [1, 2, 3]), ts = [pw(kk, 2), pw(-kk * (p + q), 1), pw(kk * p * q, 0)], A = ANTI(ts);
    const dist = qa(qa(qs(PV(A, p), 0), qm(qs(PV(A, q), PV(A, p)), -1)), qs(PV(A, c), PV(A, q))), v = qn(dist) / c, o = AR(v); if (!o) return null; const f = x => EV(ts, x);
    const fig = PLOT({ x0: -0.5, x1: c + 0.6, y0: -kk * (q - p) ** 2 / 4 - 0.8, y1: Math.max(f(0), f(c)) * 1.15, sh: [{ f, a: 0, b: c }], fs: [{ f, lab: "v(t)", lx: c, dx: -30 }], xl: "t", yl: "v", xt: [p, q, c] });
    return { t: "num", q: `Một vật chuyển động thẳng với vận tốc $v(t) = ${VX(M(FL(ts)), "t").slice(1, -1)}$ (m/s). Tính tốc độ trung bình của vật trong khoảng thời gian từ $t = 0$ đến $t = ${c}$ s (bằng quãng đường chia thời gian)${RT(o)}.`, a: o.a, fig, gy: `Quãng đường $= \\int_0^{${c}} |v(t)|dt$; vận tốc đổi dấu tại $t = ${p}$, $t = ${q}$.`,
      c: { k: "N", e: `integrate(Abs(${PY(ts)}), (x, 0, ${c}))/${c}`, rd: o.d },
      lg: LG(`Tính quãng đường bằng tích phân của $|v(t)|$ rồi chia cho thời gian.`, [S(`$v(t) < 0$ trên $(${p}; ${q})$.`, `Tam thức trái dấu hệ số $a$ giữa hai nghiệm.`, `$v(t) = ${kk === 1 ? "" : kk}(t - ${p})(t - ${q})$.`, [`Nghiệm $t = ${p}$, $t = ${q}$.`]),
        S(`$s = ${FX(dist)}$ m.`, `$s = \\int_a^b |v(t)|dt$, tách đoạn tại nghiệm.`, `Dùng $F(t) = ${VX(M(FL(A)), "t").slice(1, -1)}$.`, [`$F(0) = 0$, $F(${p}) = ${FX(PV(A, p))}$, $F(${q}) = ${FX(PV(A, q))}$, $F(${c}) = ${FX(PV(A, c))}$.`, `$s = F(${p}) - [F(${q}) - F(${p})] + [F(${c}) - F(${q})] = ${FX(dist)}$.`]),
        S(`Tốc độ trung bình $= \\dfrac{${FX(dist)}}{${c}} ${o.ap}$ m/s.`, `Tốc độ trung bình bằng quãng đường chia cho thời gian.`, `Chia cho $${c}$ s.`, [`$\\approx ${DX(v.toFixed(4))}$.`])], `Tốc độ trung bình $\\approx ${o.x}$ m/s.`) };
  });
  add(9, B12, "Thời điểm xe đuổi kịp xe chạy trước", SG(B12), r => {
    const a = R(r, 1, 4), b = R(r, 4, 15), d = R(r, 5, 60), t = (b + Math.sqrt(b * b + 2 * a * d)) / a, o = AR(t, 1); if (!o) return null;
    return { t: "num", q: `Xe B đang chạy đều với vận tốc $${b}$ m/s và ở phía trước xe A $${d}$ m. Đúng lúc đó, xe A bắt đầu xuất phát (từ trạng thái đứng yên) đuổi theo cùng chiều với vận tốc $v_A(t) = ${a === 1 ? "" : a}t$ (m/s). Hỏi sau bao nhiêu giây xe A đuổi kịp xe B${RT(o)}?`, a: o.a, gy: `Đuổi kịp khi $\\int_0^{t} v_A = ${d} + ${b}t$.`,
      c: { k: "SOL", eq: `integrate(${a}*x, (x, 0, tt)) - ${d} - ${b}*tt`, v: "tt", lo: 0.0001, hi: 200, rd: 1 },
      lg: LG(`Lập phương trình "quãng đường A = khoảng cách ban đầu + quãng đường B".`, [S(`$s_A(t) = ${FX(Q(a, 2))}t^{2}$; $s_B(t) = ${b}t$.`, `$s(t) = \\int_0^{t} v(u)\\,du$.`, `$\\int_0^{t} ${a}u\\,du = ${FX(Q(a, 2))}t^{2}$; xe B đi đều.`, [`$s_A = ${FX(Q(a, 2))}t^{2}$, $s_B = ${b}t$.`]),
        S(`$${FX(Q(a, 2))}t^{2} = ${d} + ${b}t$ nên $t ${o.ap}$.`, `Giải phương trình bậc hai, lấy nghiệm dương.`, `$${FX(Q(a, 2))}t^{2} - ${b}t - ${d} = 0$.`, [`$t = \\dfrac{${b} + \\sqrt{${b * b} + ${2 * a * d}}}{${a}} \\approx ${DX(t.toFixed(4))}$ (nghiệm còn lại âm, loại).`])], `Sau khoảng $${o.x}$ giây.`) };
  });
  add(9, B13, "Tìm $m$ để diện tích giữa parabol và đường thẳng $y = m$ bằng giá trị cho trước", SG(B13), r => {
    const s0 = R(r, 1, 5), a = R(r, 1, 3), c0 = R(r, -3, 3), m = c0 + a * s0 * s0, S0 = Q(4 * a * s0 ** 3, 3); if (!okA(String(m))) return null; const par = [pw(a, 2), pw(c0, 0)], f = x => EV(par, x);
    const fig = PLOT({ x0: -s0 - 0.8, x1: s0 + 0.8, y0: Math.min(0, c0) - 0.5, y1: Math.max(m, 1) * 1.3, sh: [{ f: () => m, g: f, a: -s0, b: s0 }], fs: [{ f }, { f: () => m, lab: "y = m", lx: s0 + 0.2, dx: 2 }], xt: [] });
    return { t: "num", q: `Tìm số thực $m > ${c0}$ sao cho hình phẳng giới hạn bởi parabol $y = ${FL(par)}$ và đường thẳng $y = m$ có diện tích bằng $${FX(S0)}$.`, a: String(m), fig, gy: `Đặt $t = m - ${PP(c0)} > 0$; giao điểm $x = \\pm\\sqrt{\\frac{t}{${a}}}$.`,
      c: { k: "SOL", eq: `integrate(mm - (${PY(par)}), (x, -sqrt((mm - (${c0}))/${a}), sqrt((mm - (${c0}))/${a}))) - ${S0.p}/${S0.q}`, v: "mm", lo: c0 + 0.01, hi: c0 + 100 },
      lg: LG(`Tính diện tích theo $m$ rồi giải phương trình.`, [S(`Giao điểm $x = \\pm u$ với $u = \\sqrt{\\dfrac{m - ${PP(c0)}}{${a}}}$.`, `Hoành độ giao điểm là nghiệm của $${FL(par)} = m$.`, `$${a === 1 ? "" : a}x^{2} = m - ${PP(c0)}$.`, [`$x^{2} = u^{2}$, $x = \\pm u$; khi đó $m - ${PP(c0)} = ${a === 1 ? "" : a}u^{2}$.`]),
        S(`$S = \\int_{-u}^{u} (m - ${FL(par)})dx = \\dfrac{4}{3}${a === 1 ? "" : a}u^{3}$.`, `$S = \\int_a^b |f - g|\\,dx$; đường thẳng nằm trên.`, `Hiệu: $m - ${FL(par)} = ${a === 1 ? "" : a}(u^{2} - x^{2})$; nguyên hàm $${a === 1 ? "" : a}\\left(u^{2}x - \\dfrac{x^{3}}{3}\\right)$.`, [`$${a === 1 ? "" : a}\\cdot 2\\left(u^{3} - \\dfrac{u^{3}}{3}\\right) = \\dfrac{4}{3}${a === 1 ? "" : a}u^{3}$.`]),
        S(`$\\dfrac{4}{3}${a === 1 ? "" : a}u^{3} = ${FX(S0)}$ nên $u = ${s0}$, $m = ${m}$.`, `Giải phương trình $u^{3} = A$.`, `Nhân hai vế với $\\dfrac{3}{${4 * a}}$.`, [`$u^{3} = ${s0 ** 3}$, $u = ${s0}$.`, `$m = ${PP(c0)} + ${a}\\cdot ${s0 * s0} = ${m}$.`])], `$m = ${m}$.`) };
  });
  add(9, B13, "Diện tích giới hạn bởi parabol và hai tiếp tuyến kẻ từ một điểm", SG(B13), r => {
    const a = P(r, [1, 2, 3]), k = R(r, 1, 4), c0 = R(r, -6, 6), v = Q(2 * a * k ** 3, 3); if (!okA(FA(v))) return null; const f = x => a * x * x + c0, t1 = x => 2 * a * k * x - a * k * k + c0, t2 = x => -2 * a * k * x - a * k * k + c0, par = [pw(a, 2), pw(c0, 0)], yM = c0 - a * k * k;
    const fig = PLOT({ x0: -k - 1, x1: k + 1, y0: Math.min(0, yM) - a * k * k * 0.3, y1: Math.max(0, c0 + a * k * k) * 1.2 + 0.5, sh: [{ f, g: x => Math.max(t1(x), t2(x)), a: -k, b: k }], fs: [{ f }, { f: t1, a: -0.3 }, { f: t2, b: 0.3 }], xt: [-k, k], pts: [{ x: 0, y: yM, l: "M", dx: 6 }] });
    return { t: "num", q: `Từ điểm $M(0; ${yM})$ kẻ hai tiếp tuyến tới parabol $(P): y = ${FL(par)}$. Tính diện tích hình phẳng giới hạn bởi $(P)$ và hai tiếp tuyến đó (ghi dạng phân số tối giản hoặc số nguyên).`, a: FA(v), fig, gy: `Hai tiếp điểm có hoành độ $\\pm ${k}$; hình đối xứng qua $Oy$.`,
      c: { k: "N", e: `2*integrate(${a}*x**2 - (${2 * a * k}*x - ${a * k * k}), (x, 0, ${k}))`, chk: `${PY(par)}` },
      lg: LG(`Tìm tiếp điểm, viết hai tiếp tuyến, rồi tính diện tích một nửa và nhân đôi.`, [S(`Tiếp điểm $x_0 = \\pm ${k}$.`, `Tiếp tuyến tại $x_0$: $y = ${2 * a}x_0(x - x_0) + ${a === 1 ? "" : a}x_0^{2}${c0 ? (c0 > 0 ? " + " : " - ") + Math.abs(c0) : ""}$; đi qua $M$.`, `Thay $M(0; ${yM})$: $${yM} = -${a === 1 ? "" : a}x_0^{2}${c0 ? (c0 > 0 ? " + " : " - ") + Math.abs(c0) : ""}$.`, [`$x_0^{2} = ${k * k}$ nên $x_0 = \\pm ${k}$.`, `Tiếp tuyến: $y = ${FL([pw(2 * a * k, 1), pw(yM, 0)])}$ và $y = ${FL([pw(-2 * a * k, 1), pw(yM, 0)])}$.`]),
        S(`$S = 2\\int_0^{${k}} \\left[(${FL(par)}) - (${FL([pw(2 * a * k, 1), pw(yM, 0)])})\\right]dx = 2\\int_0^{${k}} ${a === 1 ? "" : a}(x - ${k})^{2}dx$.`, `$S = \\int_a^b |f - g|\\,dx$; đối xứng qua $Oy$.`, `Trên $[0; ${k}]$ parabol nằm trên tiếp tuyến bên phải.`, [`Hiệu bằng $${FL([pw(a, 2), pw(-2 * a * k, 1), pw(a * k * k, 0)])} = ${a === 1 ? "" : a}(x - ${k})^{2}$.`]),
        S(`$S = 2\\cdot ${FX(Q(a * k ** 3, 3))} = ${FX(v)}$.`, `$\\int_0^{k} (x - k)^{2}dx = \\dfrac{k^{3}}{3}$ (nguyên hàm $\\dfrac{(x - k)^{3}}{3}$, kiểm tra bằng đạo hàm).`, `Thay cận.`, [`$${a}\\cdot\\dfrac{${k ** 3}}{3} = ${FX(Q(a * k ** 3, 3))}$; nhân $2$: $${FX(v)}$.`])], `$S = ${FX(v)}$.`) };
  });
  add(9, B13, "Thể tích khối tròn xoay sinh bởi $y = kx^2$", SG(B13), r => {
    const k = Q(R(r, 1, 8), P(r, [1, 2, 3, 4])), a = R(r, 1, 5), V = qm(qm(k, k), Q(a ** 5, 5)), v = Math.PI * qn(V), o = AR(v, P(r, [1, 2])) || AR(v); if (!o) return null; const f = x => qn(k) * x * x;
    const fig = PLOT({ x0: -0.6, x1: a + 0.8, y0: -f(a) * 1.3, y1: f(a) * 1.3, H: 220, sh: [{ f, a: 0, b: a }], fs: [{ f, a: 0, b: a + 0.15 }], rot: { f, a: 0, b: a }, xt: [a] });
    return { t: "num", q: `Tính thể tích khối tròn xoay tạo thành khi quay hình phẳng giới hạn bởi parabol $y = ${FL([pw(k, 2)])}$, trục hoành và đường thẳng $x = ${a}$ quanh trục $Ox$${RT(o)}.`, a: o.a, fig, gy: `$V = \\pi\\int_0^{${a}} (${FL([pw(k, 2)])})^{2}dx$.`, c: { k: "N", e: `pi*integrate((${k.p}*x**2/${k.q})**2, (x, 0, ${a}))`, rd: o.d },
      lg: LG(`Dùng công thức thể tích khối tròn xoay.`, [S(`$V = \\pi\\int_0^{${a}} ${FL([pw(qm(k, k), 4)])}\\,dx$.`, `$V = \\pi\\int_a^b f^{2}(x)\\,dx$; $(cx^{2})^{2} = c^{2}x^{4}$.`, `Cận: parabol cắt $Ox$ tại $x = 0$, đến $x = ${a}$.`, [`$f^{2}(x) = ${FL([pw(qm(k, k), 4)])}$.`]),
        S(`$V = ${FX(V)}\\pi ${o.ap}$.`, `$\\int x^{4}dx = \\dfrac{x^{5}}{5} + C$.`, `Thay cận.`, [`$${FX(qm(k, k))}\\cdot\\dfrac{${a ** 5}}{5} = ${FX(V)}$.`, `$V \\approx ${DX(v.toFixed(4))}$.`])], `$V \\approx ${o.x}$.`) };
  });
  add(9, B13, "Thể tích khối tròn xoay sinh bởi hình phẳng giữa đồ thị căn và đồ thị luỹ thừa", SG(B13), r => {
    const n = R(r, 1, 3), m = R(r, 1, 6), c = R(r, 1, 5), V = qm(Q(m * m * c), qs(Q(1, 2), Q(1, 2 * n + 1))), v = Math.PI * qn(V), o = AR(v, P(r, [1, 2])) || AR(v); if (!o) return null;
    const f = x => m * Math.sqrt(Math.max(0, x / c)), g = x => m * Math.pow(x / c, n), gl = `${m === 1 ? "" : m}\\left(\\dfrac{x}{${c}}\\right)^{${n}}`.replace("^{1}", "").replace(c === 1 ? "\\left(\\dfrac{x}{1}\\right)" : "§", "x"), fl = c === 1 ? `${m === 1 ? "" : m}\\sqrt{x}` : `${m === 1 ? "" : m}\\sqrt{\\dfrac{x}{${c}}}`;
    const fig = PLOT({ x0: -0.5, x1: c + 0.8, y0: -m * 1.3, y1: m * 1.3, H: 220, sh: [{ f, g, a: 0, b: c }], fs: [{ f, a: 0, b: c + 0.3 }, { f: g, a: 0, b: c + 0.1 }], rot: { f, a: 0, b: c }, xt: [c] });
    return { t: "num", q: `Cho hình phẳng giới hạn bởi hai đồ thị $y = ${fl}$ và $y = ${gl}$. Tính thể tích khối tròn xoay tạo thành khi quay hình phẳng đó quanh trục $Ox$${RT(o)}.`, a: o.a, fig, gy: `Giao điểm $x = 0$, $x = ${c}$; $V = \\pi\\int_0^{${c}} (f^{2} - g^{2})dx$ với $f$ là đồ thị căn (nằm trên).`,
      c: { k: "N", e: `pi*integrate((${m}*sqrt(x/${c}))**2 - (${m}*(x/${c})**${n})**2, (x, 0, ${c}))`, rd: o.d },
      lg: LG(`Tìm giao điểm, xác định đồ thị nằm trên, dùng công thức khối "vành khăn".`, [S(`Giao điểm $x = 0$, $x = ${c}$.`, `Giải $f(x) = g(x)$.`, `Đặt $u = \\dfrac{x}{${c}} \\ge 0$: $\\sqrt{u} = u^{${n}}$ cho $u = 0$ hoặc $u = 1$.`, [`$x = 0$ hoặc $x = ${c}$; trên $(0; ${c})$: $\\sqrt{u} > u^{${n}}$ nên đồ thị căn nằm trên.`]),
        S(`$V = \\pi\\int_0^{${c}} \\left[${m * m === 1 ? "" : m * m}\\cdot\\dfrac{x}{${c}} - ${m * m === 1 ? "" : m * m}\\left(\\dfrac{x}{${c}}\\right)^{${2 * n}}\\right]dx$.`, `$V = \\pi\\int_a^b [f^{2}(x) - g^{2}(x)]dx$ khi $f \\ge g \\ge 0$.`, `Bình phương từng hàm.`, [`$f^{2} = ${m * m}\\cdot\\dfrac{x}{${c}}$, $g^{2} = ${m * m}\\left(\\dfrac{x}{${c}}\\right)^{${2 * n}}$.`]),
        S(`$V = ${FX(V)}\\pi ${o.ap}$.`, `$\\int_0^{c} \\dfrac{x}{c}dx = \\dfrac{c}{2}$; $\\int_0^{c} \\left(\\dfrac{x}{c}\\right)^{k}dx = \\dfrac{c}{k + 1}$ (nguyên hàm $\\dfrac{x^{k + 1}}{(k + 1)c^{k}}$).`, `Thay $c = ${c}$, $k = ${2 * n}$.`, [`$V = \\pi\\cdot ${m * m}\\cdot ${c}\\left(\\dfrac{1}{2} - \\dfrac{1}{${2 * n + 1}}\\right) = ${FX(V)}\\pi \\approx ${DX(v.toFixed(4))}$.`])], `$V \\approx ${o.x}$.`) };
  });
  add(9, B13, "Thể tích quả bóng bầu dục (khối tròn xoay sinh bởi nửa elip)", TNN + " (bài toán thực tế)", r => {
    const a = R(r, 6, 20), b = R(r, 3, a - 2), v = 4 * Math.PI * a * b * b / 3, o = AR(v / 1000, 2); if (!o) return null; const f = x => b * Math.sqrt(Math.max(0, 1 - x * x / (a * a)));
    const fig = PLOT({ x0: -a - 2, x1: a + 2, y0: -b * 1.4, y1: b * 1.4, W: 260, H: 190, sh: [{ f, a: -a, b: a }], fs: [{ f, a: -a, b: a }], rot: { f, a: -a, b: a }, xt: [-a, a], yt: [b] });
    return { t: "num", q: `Một quả bóng bầu dục có dạng khối tròn xoay sinh ra khi quay nửa elip $y = ${b}\\sqrt{1 - \\dfrac{x^{2}}{${a * a}}}$ ($-${a} \\le x \\le ${a}$, đơn vị cm) quanh trục $Ox$. Tính thể tích quả bóng (đơn vị: lít, $1$ lít $= 1000$ cm³)${RT(o)}.`, a: o.a, fig, gy: `$V = \\pi\\int_{-${a}}^{${a}} ${b * b}\\left(1 - \\dfrac{x^{2}}{${a * a}}\\right)dx = \\dfrac{4}{3}\\pi\\cdot ${a}\\cdot ${b}^{2}$.`,
      c: { k: "N", e: `pi*integrate(${b * b}*(1 - x**2/${a * a}), (x, -${a}, ${a}))/1000`, rd: 2 },
      lg: LG(`Bình phương làm mất căn; dùng công thức thể tích khối tròn xoay.`, [S(`$V = \\pi\\int_{-${a}}^{${a}} ${b * b}\\left(1 - \\dfrac{x^{2}}{${a * a}}\\right)dx$.`, `$V = \\pi\\int_a^b f^{2}(x)\\,dx$.`, `$f^{2}(x) = ${b * b}\\left(1 - \\dfrac{x^{2}}{${a * a}}\\right)$.`, [`Cận $\\pm ${a}$.`]),
        S(`$V = \\dfrac{4}{3}\\pi\\cdot ${a}\\cdot ${b * b} = ${4 * a * b * b / 3 % 1 ? FX(Q(4 * a * b * b, 3)) : 4 * a * b * b / 3}\\pi \\approx ${DX(v.toFixed(1))}$ cm³.`, `$\\int_{-a}^{a}\\left(1 - \\dfrac{x^{2}}{a^{2}}\\right)dx = \\dfrac{4a}{3}$.`, `Nguyên hàm $x - \\dfrac{x^{3}}{3a^{2}}$, thay cận.`, [`$${b * b}\\cdot\\dfrac{4\\cdot ${a}}{3} = ${FX(Q(4 * a * b * b, 3))}$.`]),
        S(`$V ${o.ap}$ lít.`, `$1$ lít $= 1000$ cm³.`, `Chia cho $1000$.`, [`$\\dfrac{${DX(v.toFixed(1))}}{1000} \\approx ${DX((v / 1000).toFixed(4))}$.`])], `$V \\approx ${o.x}$ lít.`) };
  });
  add(9, B13, "Thể tích thùng (khối tròn xoay sinh bởi cung parabol)", TNN + " (bài toán thực tế)", r => {
    const h = R(r, 3, 10), Rr = R(r, 3, 8), r0 = R(r, 2, Rr - 1), k = (Rr - r0) / (h * h), V = Math.PI * 2 * (Rr * Rr * h - 2 * Rr * k * h ** 3 / 3 + k * k * h ** 5 / 5), o = AR(V / 1000, 2); if (!o) return null;
    const f = x => Rr - k * x * x, kq = Q(Rr - r0, h * h);
    const fig = PLOT({ x0: -h - 1.2, x1: h + 1.2, y0: -Rr * 1.35, y1: Rr * 1.35, W: 260, H: 210, sh: [{ f, a: -h, b: h }], fs: [{ f, a: -h, b: h }], rot: { f, a: -h, b: h }, xt: [-h, h], yt: [Rr] });
    return { t: "num", q: `Một chiếc thùng gỗ có dạng khối tròn xoay sinh ra khi quay cung parabol $y = ${Rr} - ${FX(kq)}x^{2}$ ($-${h} \\le x \\le ${h}$, đơn vị dm) quanh trục $Ox$ (bán kính giữa thùng $${Rr}$ dm, bán kính hai đáy $${r0}$ dm, chiều cao $${2 * h}$ dm). Tính thể tích thùng (đơn vị: m³)${RT(o)}.`, a: o.a, fig,
      gy: `$V = \\pi\\int_{-${h}}^{${h}} \\left(${Rr} - ${FX(kq)}x^{2}\\right)^{2}dx$; $1$ m³ $= 1000$ dm³.`, c: { k: "N", e: `pi*integrate((${Rr} - Rational(${kq.p},${kq.q})*x**2)**2, (x, -${h}, ${h}))/1000`, rd: 2 },
      lg: LG(`Khai triển bình phương rồi tích phân (hàm chẵn nên lấy $2\\int_0^{${h}}$).`, [S(`$\\left(${Rr} - ${FX(kq)}x^{2}\\right)^{2} = ${Rr * Rr} - ${FX(qm(kq, 2 * Rr))}x^{2} + ${FX(qm(kq, kq))}x^{4}$.`, `$(A - B)^{2} = A^{2} - 2AB + B^{2}$.`, `$A = ${Rr}$, $B = ${FX(kq)}x^{2}$.`, [`Khai triển như trên.`]),
        S(`$V = 2\\pi\\left(${Rr * Rr}\\cdot ${h} - ${FX(qm(kq, 2 * Rr))}\\cdot\\dfrac{${h ** 3}}{3} + ${FX(qm(kq, kq))}\\cdot\\dfrac{${h ** 5}}{5}\\right) \\approx ${DX(V.toFixed(2))}$ dm³.`, `$V = \\pi\\int_a^b f^{2}(x)\\,dx$; $\\int x^{n}dx = \\dfrac{x^{n + 1}}{n + 1}$.`, `Thay cận $0$ và $${h}$, nhân $2$.`, [`$V \\approx ${DX(V.toFixed(2))}$ dm³.`]),
        S(`$V ${o.ap}$ m³.`, `$1$ m³ $= 1000$ dm³.`, `Chia cho $1000$.`, [`$\\approx ${DX((V / 1000).toFixed(4))}$.`])], `$V \\approx ${o.x}$ m³.`) };
  });
  add(9, B13, "Thể tích nước trong bát hình bán cầu", TNN + " (bài toán thực tế)", r => {
    const Rr = R(r, 5, 20), hh = R(r, 1, Rr - 1), v = Math.PI * hh * hh * (Rr - hh / 3), o = AR(v / 1000, 2); if (!o) return null; const f = x => Math.sqrt(Math.max(0, Rr * Rr - x * x));
    const fig = PLOT({ x0: -0.8, x1: Rr + 1, y0: -Rr * 1.2, y1: Rr * 1.2, W: 220, H: 220, sh: [{ f, a: Rr - hh, b: Rr }], fs: [{ f, a: 0, b: Rr }], rot: { f, a: Rr - hh, b: Rr }, xt: [Rr - hh, Rr] });
    return { t: "num", q: `Một cái bát hình bán cầu bán kính trong $${Rr}$ cm đang chứa nước, mực nước sâu $${hh}$ cm. Coi khối nước là khối tròn xoay sinh ra khi quay hình phẳng giới hạn bởi $y = \\sqrt{${Rr * Rr} - x^{2}}$, trục $Ox$ và đường thẳng $x = ${Rr - hh}$ (với $x \\le ${Rr}$) quanh trục $Ox$. Tính thể tích nước (lít)${RT(o)}.`, a: o.a, fig,
      gy: `$V = \\pi\\int_{${Rr - hh}}^{${Rr}} (${Rr * Rr} - x^{2})dx$.`, c: { k: "N", e: `pi*integrate(${Rr * Rr} - x**2, (x, ${Rr - hh}, ${Rr}))/1000`, rd: 2 },
      lg: LG(`Khối nước là chỏm cầu chiều cao $${hh}$ cm; tính bằng tích phân.`, [S(`$V = \\pi\\int_{${Rr - hh}}^{${Rr}} (${Rr * Rr} - x^{2})dx$.`, `$V = \\pi\\int_a^b f^{2}(x)\\,dx$.`, `$f^{2}(x) = ${Rr * Rr} - x^{2}$; cận từ $${Rr - hh}$ (mặt nước) đến $${Rr}$ (đáy bát).`, [`Cận dưới $${Rr} - ${hh} = ${Rr - hh}$.`]),
        S(`$V = \\pi\\left[${Rr * Rr}x - \\dfrac{x^{3}}{3}\\right]_{${Rr - hh}}^{${Rr}} \\approx ${DX(v.toFixed(2))}$ cm³.`, `Nguyên hàm $${Rr * Rr}x - \\dfrac{x^{3}}{3}$; Newton – Leibniz.`, `Thay cận.`, [`Kết quả bằng $\\pi h^{2}\\left(R - \\dfrac{h}{3}\\right)$ với $h = ${hh}$: $\\approx ${DX(v.toFixed(2))}$.`]), S(`$V ${o.ap}$ lít.`, `$1$ lít $= 1000$ cm³.`, `Chia cho $1000$.`, [`$\\approx ${DX((v / 1000).toFixed(4))}$.`])], `$V \\approx ${o.x}$ lít.`) };
  });
  add(9, B13, "Thể tích vật thể có đáy hình tròn, biết hình dạng mặt cắt", SG(B13), r => {
    const R2 = R(r, 2, 40), Rr = R2 / 2, RS = DX(Rr), RR = DX(Rr * Rr), w = R(r, 0, 4), T = [
      { n: "nửa hình tròn có đường kính là dây cung của đáy", s: "\\dfrac{\\pi}{2}(R^{2} - x^{2})", k: Math.PI / 2, kt: "\\dfrac{\\pi}{2}", kp: "pi/2", why: "Nửa hình tròn bán kính $\\rho = \\sqrt{R^{2} - x^{2}}$ có diện tích $\\dfrac{\\pi\\rho^{2}}{2}$." },
      { n: "hình vuông có cạnh là dây cung của đáy", s: "4(R^{2} - x^{2})", k: 4, kt: "4", kp: "4", why: "Hình vuông cạnh $2\\sqrt{R^{2} - x^{2}}$ có diện tích $4(R^{2} - x^{2})$." },
      { n: "tam giác đều có cạnh là dây cung của đáy", s: "\\sqrt{3}(R^{2} - x^{2})", k: Math.sqrt(3), kt: "\\sqrt{3}", kp: "sqrt(3)", why: "Tam giác đều cạnh $u = 2\\sqrt{R^{2} - x^{2}}$ có diện tích $\\dfrac{\\sqrt{3}}{4}u^{2} = \\sqrt{3}(R^{2} - x^{2})$." },
      { n: "tam giác vuông cân có cạnh huyền là dây cung của đáy", s: "R^{2} - x^{2}", k: 1, kt: "1", kp: "1", why: "Tam giác vuông cân có cạnh huyền $2\\sqrt{R^{2} - x^{2}}$ thì đường cao ứng với cạnh huyền là $\\sqrt{R^{2} - x^{2}}$, diện tích $R^{2} - x^{2}$." },
      { n: "tam giác vuông cân có một cạnh góc vuông là dây cung của đáy", s: "2(R^{2} - x^{2})", k: 2, kt: "2", kp: "2", why: "Tam giác vuông cân cạnh góc vuông $2\\sqrt{R^{2} - x^{2}}$ có diện tích $\\dfrac{1}{2}\\cdot 4(R^{2} - x^{2}) = 2(R^{2} - x^{2})$." }][w];
    const v = T.k * 4 * Rr ** 3 / 3, o = AR(v); if (!o) return null;
    return { t: "num", q: `Một vật thể có đáy là hình tròn bán kính $${RS}$ (tâm $O$, $Ox$ đi qua tâm). Cắt vật thể bởi mặt phẳng vuông góc với $Ox$ tại điểm có hoành độ $x$ ($-${RS} \\le x \\le ${RS}$) được mặt cắt là ${T.n}. Tính thể tích vật thể${RT(o)}.`, a: o.a, fig: SLICE({ a: -Rr, b: Rr }),
      gy: `Dây cung tại $x$ dài $2\\sqrt{${RR} - x^{2}}$; $S(x) = ${T.s.replace(/R\^\{2\}/g, RR)}$.`, c: { k: "N", e: `integrate(${T.kp}*(Rational(${R2 * R2},4) - x**2), (x, -Rational(${R2},2), Rational(${R2},2)))`, rd: o.d },
      lg: LG(`Tìm diện tích mặt cắt $S(x)$ rồi dùng $V = \\int S(x)dx$.`, [S(`$S(x) = ${T.s.replace(/R\^\{2\}/g, RR)}$.`, `Dây cung của đường tròn $x^{2} + y^{2} = R^{2}$ tại hoành độ $x$ dài $2\\sqrt{R^{2} - x^{2}}$. ${T.why}`, `Thay $R = ${RS}$.`, [`$S(x) = ${T.s.replace(/R\^\{2\}/g, RR)}$.`]),
        S(`$V = ${T.kt === "1" ? "" : T.kt}\\int_{-${RS}}^{${RS}} (${RR} - x^{2})dx = ${T.kt === "1" ? "" : T.kt + "\\cdot "}${FX(Q(R2 ** 3, 6))} ${o.ap}$.`, `$V = \\int_a^b S(x)\\,dx$; $\\int_{-R}^{R} (R^{2} - x^{2})dx = \\dfrac{4R^{3}}{3}$.`, `Nguyên hàm $${RR}x - \\dfrac{x^{3}}{3}$, thay cận.`, [`$\\int_{-${RS}}^{${RS}} (${RR} - x^{2})dx = ${FX(Q(R2 ** 3, 6))}$.`, `$V \\approx ${DX(v.toFixed(3))}$.`])], `$V \\approx ${o.x}$.`) };
  });
  add(9, B13, "Thể tích hình nêm cắt từ khối trụ", TNN + " (bài toán thực tế)", r => {
    const Rr = R(r, 5, 60), al = P(r, [30, 45, 60]), tn = Math.tan(al * Math.PI / 180), v = 2 / 3 * Rr ** 3 * tn / 1000, o = AR(v); if (!o) return null;
    const tl = { 30: "\\dfrac{\\sqrt{3}}{3}", 45: "1", 60: "\\sqrt{3}" }[al], tpy = { 30: "sqrt(3)/3", 45: "1", 60: "sqrt(3)" }[al];
    return { t: "num", q: `Từ một khối gỗ hình trụ bán kính đáy $${Rr}$ cm, người ta cắt ra một hình nêm bằng hai mặt phẳng: mặt đáy và một mặt phẳng đi qua đường kính của đáy, hợp với đáy góc $${al}^{\\circ}$. Tính thể tích hình nêm theo đơn vị dm³ ($1$ dm³ $= 1000$ cm³)${RT(o)}.`, a: o.a, fig: SLICE({ a: -Rr, b: Rr }),
      gy: `Đặt $Ox$ theo đường kính đó; mặt cắt vuông góc với $Ox$ là tam giác vuông có cạnh góc vuông $\\sqrt{${Rr * Rr} - x^{2}}$ và $\\sqrt{${Rr * Rr} - x^{2}}\\tan ${al}^{\\circ}$.`, c: { k: "N", e: `integrate((${Rr * Rr} - x**2)*${tpy}/2, (x, -${Rr}, ${Rr}))/1000`, rd: o.d },
      lg: LG(`Dùng $V = \\int S(x)dx$ với mặt cắt là tam giác vuông.`, [S(`$S(x) = \\dfrac{1}{2}(${Rr * Rr} - x^{2})\\tan ${al}^{\\circ}$.`, `Diện tích tam giác vuông $= \\dfrac{1}{2}\\cdot$ tích hai cạnh góc vuông; $\\tan ${al}^{\\circ} = ${tl}$.`, `Một cạnh là nửa dây cung $\\sqrt{${Rr * Rr} - x^{2}}$, cạnh kia bằng cạnh đó nhân $\\tan ${al}^{\\circ}$.`, [`$S(x) = \\dfrac{1}{2}\\sqrt{${Rr * Rr} - x^{2}}\\cdot\\sqrt{${Rr * Rr} - x^{2}}\\tan ${al}^{\\circ}$.`]),
        S(`$V = \\dfrac{\\tan ${al}^{\\circ}}{2}\\int_{-${Rr}}^{${Rr}} (${Rr * Rr} - x^{2})dx = \\dfrac{2}{3}\\cdot ${NN(Rr ** 3)}\\cdot ${tl} \\approx ${DX((v * 1000).toFixed(1))}$ cm³ $${o.ap}$ dm³.`, `$V = \\int_a^b S(x)\\,dx$; $\\int_{-R}^{R}(R^{2} - x^{2})dx = \\dfrac{4R^{3}}{3}$.`, `Thay $R = ${Rr}$.`, [`$\\dfrac{1}{2}\\cdot\\dfrac{4\\cdot ${NN(Rr ** 3)}}{3}\\cdot ${tl} \\approx ${DX((v * 1000).toFixed(2))}$ cm³; chia $1000$: $\\approx ${DX(v.toFixed(4))}$ dm³.`])], `$V \\approx ${o.x}$ dm³.`) };
  });
  add(9, B13, "Sai lầm khi tính thể tích khối vành khăn (đúng/sai)", TND, r => {
    const k = R(r, 1, 6), m = R(r, 1, 6), K = k, rightV = Q(2 * K ** 5 * m * m, 15), wr = [Q(K ** 5 * m * m, 30), Q(2 * K ** 5 * m * m, 15 * 1)], w = R(r, 0, 2), useW = w > 0, ct = w === 0 ? FX(rightV) + "\\pi" : w === 1 ? FX(wr[0]) + "\\pi" : FX(rightV), cvp = w === 0 ? `${rightV.p}*pi/${rightV.q}` : w === 1 ? `${wr[0].p}*pi/${wr[0].q}` : `${rightV.p}/${rightV.q}`;
    const f = x => m * x * x, g = x => m * k * x;
    const fig = PLOT({ x0: -0.6, x1: K + 0.8, y0: -m * k * K * 1.25, y1: m * k * K * 1.25, H: 220, sh: [{ f: g, g: f, a: 0, b: K }], fs: [{ f, a: 0, b: K + 0.2 }, { f: g, a: 0, b: K + 0.3 }], rot: { f: g, a: 0, b: K }, xt: [K] });
    return { t: "tf", q: `Cho hình phẳng giới hạn bởi $y = ${m === 1 ? "" : m}x^{2}$ và $y = ${m * k === 1 ? "" : m * k}x$. Khẳng định: "Thể tích khối tròn xoay tạo thành khi quay hình phẳng đó quanh $Ox$ là $V = ${ct}$."`, a: !useW, fig, gy: `Đúng là $V = \\pi\\int (f^{2} - g^{2})dx$, không phải $\\pi\\int (f - g)^{2}dx$.`,
      c: { k: "N", e: `pi*integrate((${m * k}*x)**2 - (${m}*x**2)**2, (x, 0, ${K}))`, v: cvp },
      lg: LG(`Tính đúng thể tích khối vành khăn rồi so sánh.`, [S(`Giao điểm $x = 0$, $x = ${K}$.`, `Giải $${m}x^{2} = ${m * k}x$.`, `$${m}x(x - ${K}) = 0$.`, [`$x = 0$, $x = ${K}$.`]),
        S(`$V = \\pi\\int_0^{${K}} (${m * m * k * k}x^{2} - ${m * m}x^{4})dx = ${FX(rightV)}\\pi$.`, `$V = \\pi\\int_a^b [f^{2} - g^{2}]dx$ ($f \\ge g \\ge 0$).`, `Đường thẳng nằm trên parabol trên $(0; ${K})$.`, [`$\\pi\\left(\\dfrac{${m * m * k * k}\\cdot ${K ** 3}}{3} - \\dfrac{${m * m}\\cdot ${K ** 5}}{5}\\right) = ${FX(rightV)}\\pi$.`, `Nếu tính nhầm $\\pi\\int (f - g)^{2}dx$ sẽ được $${FX(wr[0])}\\pi$; nếu quên $\\pi$ sẽ được $${FX(rightV)}$.`])], `Khẳng định ${useW ? "Sai" : "Đúng"} ($V = ${FX(rightV)}\\pi$).`) };
  });
  add(9, B13, "Các bước tính diện tích giữa parabol và đường thẳng (kéo thả)", SG(B13), r => {
    const p = R(r, -3, 1), q = p + R(r, 1, 4), b = R(r, -3, 3), par = [pw(1, 2), pw(b, 1)], lin = [pw(p + q + b, 1), pw(-p * q, 0)], v = Q((q - p) ** 3, 6); if (!okA(FA(v)) || p === 0) return null;
    const sl = [String(p), String(q), FA(v)], ex = uniq("", [String(-p), String(-q), FA(Q((q - p) ** 3, 3)), FA(Q((q - p) ** 2, 2)), String(p + q)]).filter(x => !sl.includes(x)).slice(0, 3); if (new Set(sl).size < 3) return null;
    return { t: "fill", q: `Tính diện tích $S$ của hình phẳng giới hạn bởi $y = ${FL(par)}$ và $y = ${FL(lin)}$. Kéo số thích hợp: hai đồ thị cắt nhau tại $x =$ [[1]] và $x =$ [[2]] (nhỏ trước, lớn sau); $S =$ [[3]].`, slots: sl, extra: ex, gy: `Giải $${FL(par)} = ${FL(lin)}$; $S = \\int_p^q |\\dots|dx$.`,
      c: { k: "FILL", es: [String(p), String(q), `integrate(Abs((${PY(lin)}) - (${PY(par)})), (x, ${p}, ${q}))`] }, lg: LG(`Cận là hoành độ giao điểm; hàm dưới dấu tích phân là "trên trừ dưới".`, stArea2(lin, par, Q(p), Q(q), v, FL(lin), FL(par)), `Cắt nhau tại $x = ${p}$, $x = ${q}$; $S = ${FX(v)}$.`) };
  });
  add(9, B13, "Sắp xếp thể tích các khối tròn xoay", SG(B13), r => {
    const a = R(r, 1, 3), b = R(r, 1, 3), c = R(r, 2, 4), d = R(r, 1, 3), L = [
      { t: `\\pi\\int_{0}^{${c}} (${a === 1 ? "" : a}x)^{2}dx`, l: `quay $y = ${a === 1 ? "" : a}x$, $0 \\le x \\le ${c}$`, e: `pi*integrate((${a}*x)**2, (x, 0, ${c}))`, v: Math.PI * a * a * c ** 3 / 3 },
      { t: `\\pi\\int_{0}^{${c}} ${b * b === 1 ? "" : b * b}x\\,dx`, l: `quay $y = \\sqrt{${b * b === 1 ? "" : b * b}x}$, $0 \\le x \\le ${c}$`, e: `pi*integrate(${b * b}*x, (x, 0, ${c}))`, v: Math.PI * b * b * c * c / 2 },
      { t: `\\pi\\int_{0}^{${c}} ${d * d}\\,dx`, l: `quay $y = ${d}$, $0 \\le x \\le ${c}$`, e: `pi*integrate(${d * d}, (x, 0, ${c}))`, v: Math.PI * d * d * c },
      { t: `\\pi\\int_{-${c}}^{${c}} (${c * c} - x^{2})dx`, l: `quay $y = \\sqrt{${c * c} - x^{2}}$, $-${c} \\le x \\le ${c}$`, e: `pi*integrate(${c * c} - x**2, (x, -${c}, ${c}))`, v: 4 * Math.PI * c ** 3 / 3 }];
    if (!distinct(L.map(x => x.v), 1e-4)) return null; const T = SH(r, L).map((x, i) => Object.assign(x, { lab: "(" + (i + 1) + ")" })), tang = P(r, [0, 1]), srt = T.slice().sort((x, y) => tang ? x.v - y.v : y.v - x.v);
    return { t: "order", q: `Quay các hình phẳng (giới hạn bởi đồ thị, trục $Ox$ và các đường thẳng ở hai đầu) quanh trục $Ox$: ${T.map(x => `${x.lab} ${x.l}`).join("; ")}. Sắp xếp các khối tròn xoay theo thể tích ${tang ? "tăng dần" : "giảm dần"}.`, items: srt.map(x => x.lab), gy: `Mỗi thể tích $V = \\pi\\int f^{2}(x)dx$.`,
      c: { k: "ORD", es: T.map(x => [x.lab, x.e]), inc: !!tang },
      lg: LG(`Tính từng thể tích bằng $V = \\pi\\int_a^b f^{2}(x)dx$.`, [S(`Các thể tích (đơn vị $\\pi$): ${T.map(x => `${x.lab} $${DX((x.v / Math.PI).toFixed(3) * 1)}$`).join("; ")}.`, `$V = \\pi\\int_a^b f^{2}(x)\\,dx$.`, `Bình phương $f$ rồi tích phân.`, T.map(x => `${x.lab}: $V = ${x.t} \\approx ${DX((x.v / Math.PI).toFixed(3) * 1)}\\pi$.`)),
        S(`Thứ tự: ${srt.map(x => x.lab).join(", ")}.`, `So sánh các số.`, `Xếp ${tang ? "từ nhỏ đến lớn" : "từ lớn đến nhỏ"}.`, [srt.map(x => `$${DX((x.v / Math.PI).toFixed(3) * 1)}\\pi$`).join(tang ? " < " : " > ")])], `Thứ tự: ${srt.map(x => x.lab).join(", ")}.`) };
  });
  /* ======================= CẢNH GIỚI 10 – VẬN DỤNG CAO (1) ======================= */
  add(10, B13, "Tìm $m$ để diện tích giữa đồ thị và đường thẳng $y = m$ nhỏ nhất", SG(B13) + " (bài toán cực trị diện tích)", r => {
    const a = R(r, 1, 4), b = R(r, 0, 4), c = R(r, 1, 6) * 2, ts = [pw(a, 2), pw(b, 1)], m = PV(ts, c / 2); if (!okA(FA(m))) return null; const f = x => EV(ts, x), mn = qn(m);
    const fig = PLOT({ x0: -0.5, x1: c + 0.6, y0: -0.5, y1: f(c) * 1.15, sh: [{ f, g: () => mn, a: 0, b: c }], fs: [{ f, a: 0 }, { f: () => mn, lab: "y = m", lx: c + 0.1, dx: -6, dy: -6 }], xt: [c / 2, c], vl: [{ x: c, y: f(c) }] });
    return { t: "num", q: `Cho hàm số $f(x) = ${FL(ts)}$. Với $0 < m < ${FX(PV(ts, c))}$, gọi $S(m)$ là diện tích hình phẳng giới hạn bởi đồ thị $y = f(x)$, đường thẳng $y = m$ và hai đường thẳng $x = 0$, $x = ${c}$. Tìm $m$ để $S(m)$ nhỏ nhất.`, a: FA(m), fig,
      gy: `Gọi $t$ là hoành độ giao điểm của đồ thị với $y = m$; tính $S$ theo $t$ rồi đạo hàm.`, c: { k: "MAX", e: `integrate(Abs(${PY(ts).replace(/\bx\b/g, "t")} - x), (t, 0, ${c}))`, lo: 0, hi: qn(PV(ts, c)), kind: "min", ret: "arg", num: 1 },
      lg: LG(`$f$ đồng biến trên $[0; ${c}]$; đường $y = m$ cắt đồ thị tại $x = t$ với $f(t) = m$; tìm $t$ để $S$ nhỏ nhất.`, [S(`$S = \\int_0^{t} (m - f(x))dx + \\int_{t}^{${c}} (f(x) - m)dx$ với $f(t) = m$.`, `$S = \\int_a^b |f(x) - m|\\,dx$; $f$ đồng biến nên $f(x) < m$ khi $x < t$, $f(x) > m$ khi $x > t$.`, `$f'(x) = ${FL(DIFF(ts))} > 0$ trên $(0; ${c})$ nên $f$ đồng biến; đường $y = m$ cắt đồ thị tại đúng một điểm $x = t \\in (0; ${c})$.`, [`Tách đoạn tại $x = t$.`]),
        S(`$S'(t) = f'(t)(2t - ${c})$.`, `Gọi $F$ là một nguyên hàm của $f$; Newton – Leibniz cho $S(t) = \\int_0^{t}(f(t) - f(x))dx + \\int_t^{${c}}(f(x) - f(t))dx = (2t - ${c})f(t) - 2F(t) + F(0) + F(${c})$.`, `Đạo hàm $S(t)$ theo $t$, nhớ $F'(t) = f(t)$.`, [`$S'(t) = 2f(t) + 2tf'(t) - ${c}f'(t) - 2f(t) = f'(t)(2t - ${c})$.`, `$S'(t) = 0 \\Leftrightarrow t = ${DX(c / 2)}$; $S'$ đổi dấu từ $-$ sang $+$ nên đây là điểm cực tiểu.`]),
        S(`$m = f(${DX(c / 2)}) = ${FX(m)}$.`, `Thay số.`, `$m = f(t)$ với $t = ${DX(c / 2)}$.`, [`$f(${DX(c / 2)}) = ${FX(m)}$.`], `Mẹo nhớ: với $f$ đơn điệu, $S(m)$ nhỏ nhất khi đường $y = m$ đi qua điểm của đồ thị ở chính giữa đoạn $[0; ${c}]$.`)], `$m = ${FX(m)}$.`) };
  });
  add(10, B13, "Đường thẳng qua gốc chia đôi diện tích dưới parabol", SG(B13) + " (chia đôi diện tích)", r => {
    const p = R(r, 1, 5), a = R(r, 1, 8), h = R(r, -3, 3), k = p * a * (1 - Math.pow(2, -1 / 3)), o = AR(k); if (!o) return null; const f = x => p * (x - h) * (a + h - x), ts = [pw(-p, 2), pw(p * (a + 2 * h), 1), pw(-p * h * (a + h), 0)], t0s = [pw(-p, 2), pw(p * a, 1)], LN = h ? `k(${XM(h)})` : "kx";
    const fig = PLOT({ x0: Math.min(0, h) - 0.5, x1: Math.max(0, a + h) + 0.6, y0: -0.4, y1: p * a * a / 4 * 1.3, sh: [{ f, g: x => Math.min(f(x), k * (x - h)), a: h, b: a + h }], fs: [{ f, a: h, b: a + h }, { f: x => k * (x - h), a: h, b: h + a * 0.85 }], xt: [h, a + h].filter(Boolean) });
    return { t: "num", q: `Cho parabol $(P): y = ${FL(ts)}$. Đường thẳng $y = ${LN}$ ($0 < k < ${p * a}$) chia hình phẳng giới hạn bởi $(P)$ và trục hoành thành hai phần có diện tích bằng nhau. Tìm $k$${RT(o)}.`, a: o.a, fig, gy: `Sau khi tịnh tiến, phần giữa $(P)$ và đường thẳng có diện tích $\\dfrac{${p === 1 ? "" : p}(${a} - \\frac{k}{${p}})^{3}}{6}$; cho bằng nửa diện tích cả hình.`,
      c: { k: "SOL", eq: `integrate(${PY(ts)} - kk*(x - (${h})), (x, ${h}, ${h} + ${a} - kk/${p})) - integrate(${PY(ts)}, (x, ${h}, ${a + h}))/2`, v: "kk", lo: 0.0001, hi: p * a - 0.0001, rd: o.d },
      lg: LG(`Tính diện tích cả hình và diện tích phần nằm giữa parabol với đường thẳng, rồi cho phần này bằng một nửa.`, (h ? [S(`Đặt $X = x - ${PP(h)}$.`, `Phép tịnh tiến theo trục hoành không làm thay đổi diện tích.`, `Thay $x = X + ${PP(h)}$ vào hai phương trình.`, [`$(P): y = ${FL(t0s).replace(/x/g, "X")}$; đường thẳng: $y = kX$.`])] : []).concat([S(`$S = \\int_0^{${a}} (${FL(t0s)})dX = ${FX(Q(p * a ** 3, 6))}$.`, `$S = \\int_a^b f(x)\\,dx$ ($f \\ge 0$).`, `Parabol cắt trục hoành tại $X = 0$ và $X = ${a}$.`, [`$\\left[${FX(Q(p * a, 2))}x^{2} - ${FX(Q(p, 3))}x^{3}\\right]_0^{${a}} = ${FX(Q(p * a ** 3, 6))}$.`]),
        S(`$S_1 = \\int_0^{u} (${FL(t0s)} - kX)dX = \\dfrac{${p === 1 ? "" : p}u^{3}}{6}$ với $u = ${a} - \\dfrac{k}{${p}}$.`, `Hai đồ thị cắt nhau tại $X = 0$ và $X = u$; hiệu $= ${p === 1 ? "" : p}X(u - X)$.`, `$${FL(t0s).replace(/x/g, "X")} - kX = ${p === 1 ? "" : p}X\\left(${a} - \\dfrac{k}{${p}} - X\\right)$.`, [`$\\int_0^{u} ${p}X(u - X)dX = ${p}\\cdot\\dfrac{u^{3}}{6}$.`]),
        S(`$u^{3} = \\dfrac{${a}^{3}}{2}$ nên $k = ${p * a}\\left(1 - \\dfrac{1}{\\sqrt[3]{2}}\\right) ${o.ap}$.`, `Cho $S_1 = \\dfrac{S}{2}$.`, `$\\dfrac{${p}u^{3}}{6} = \\dfrac{${p}\\cdot ${a ** 3}}{12}$.`, [`$u = \\dfrac{${a}}{\\sqrt[3]{2}}$.`, `$k = ${p}(${a} - u) \\approx ${DX(k.toFixed(4))}$.`])]), `$k \\approx ${o.x}$.`) };
  });
  add(10, B13, "Đường thẳng nằm ngang chia đôi diện tích hình phẳng parabol", SG(B13) + " (chia đôi diện tích)", r => {
    const p = R(r, 1, 4), a = R(r, 1, 5), h = R(r, -3, 3), H = p * a * a, c = H * (1 - Math.pow(2, -2 / 3)), o = AR(c); if (!o) return null; const t0s = [pw(-p, 2), pw(H, 0)], ts = [pw(-p, 2), pw(2 * p * h, 1), pw(H - p * h * h, 0)], f = x => EV(ts, x);
    const w0 = Math.sqrt((H - c) / p), fig = PLOT({ x0: Math.min(0, h - a) - 0.7, x1: Math.max(0, h + a) + 0.7, y0: -0.5, y1: H * 1.2, sh: [{ f, g: x => Math.min(f(x), c), a: h - a, b: h + a, op: 0.25 }, { f, g: () => c, a: h - w0, b: h + w0 }], fs: [{ f, a: h - a, b: h + a }, { f: () => c, lab: "y = c", lx: h + a + 0.1, dx: -16, dy: -5 }], xt: [h - a, h + a].filter(Boolean) });
    return { t: "num", q: `Cho hình phẳng $(H)$ giới hạn bởi parabol $y = ${FL(ts)}$ và trục hoành. Đường thẳng $y = c$ ($0 < c < ${H}$) chia $(H)$ thành hai phần có diện tích bằng nhau. Tìm $c$${RT(o)}.`, a: o.a, fig, gy: `Phần phía trên $y = c$ là hình phẳng giữa parabol và đường thẳng, diện tích $\\dfrac{4}{3\\sqrt{${p}}}(${H} - c)^{\\frac{3}{2}}$.`,
      c: { k: "SOL", eq: `integrate(${PY(ts)} - cc, (x, ${h} - sqrt((${H} - cc)/${p}), ${h} + sqrt((${H} - cc)/${p}))) - integrate(${PY(ts)}, (x, ${h - a}, ${h + a}))/2`, v: "cc", lo: 0.0001, hi: H - 0.0001, rd: o.d },
      lg: LG(`Tính diện tích cả hình và phần phía trên đường thẳng, cho phần trên bằng một nửa.`, (h ? [S(`Đặt $X = x - ${PP(h)}$.`, `Phép tịnh tiến theo trục hoành không làm thay đổi diện tích và không đổi tung độ.`, `Thay $x = X + ${PP(h)}$.`, [`$y = ${FL(ts)} = ${FL(t0s).replace(/x/g, "X")}$.`])] : []).concat([S(`$S = ${FX(Q(4 * p * a ** 3, 3))}$.`, `$S = \\int_{-${a}}^{${a}} (${FL(t0s).replace(/x/g, "X")})dX$.`, `Nguyên hàm $${H}x - ${FX(Q(p, 3))}x^{3}$.`, [`$2\\left(${H * a} - ${FX(Q(p * a ** 3, 3))}\\right) = ${FX(Q(4 * p * a ** 3, 3))}$.`]),
        S(`Phần trên: $S_1 = \\dfrac{4${p === 1 ? "" : p}}{3}u^{3}$ với $u = \\sqrt{\\dfrac{${H} - c}{${p}}}$.`, `Giao điểm của parabol với $y = c$: $X = \\pm u$; hiệu $${FL(t0s).replace(/x/g, "X")} - c = ${p === 1 ? "" : p}(u^{2} - X^{2})$.`, `$\\int_{-u}^{u} ${p}(u^{2} - x^{2})dx = \\dfrac{4${p}u^{3}}{3}$.`, [`$S_1 = \\dfrac{4\\cdot ${p}}{3}u^{3}$.`]),
        S(`$u^{3} = \\dfrac{${a}^{3}}{2}$, $c = ${H}\\left(1 - \\dfrac{1}{\\sqrt[3]{4}}\\right) ${o.ap}$.`, `Cho $S_1 = \\dfrac{S}{2}$.`, `$\\dfrac{4\\cdot ${p}}{3}u^{3} = \\dfrac{2\\cdot ${p}\\cdot ${a ** 3}}{3}$.`, [`$u = \\dfrac{${a}}{\\sqrt[3]{2}}$, $c = ${H} - ${p}u^{2} = ${H}\\left(1 - 2^{-\\frac{2}{3}}\\right) \\approx ${DX(c.toFixed(4))}$.`])]), `$c \\approx ${o.x}$.`) };
  });
  add(10, B13, "Diện tích nhỏ nhất của hình phẳng do đường thẳng qua một điểm cắt parabol", SG(B13) + " (cực trị diện tích)", r => {
    const x0 = R(r, -5, 5), t0 = R(r, 1, 4), a = P(r, [1, 2, 3]), y0 = a * x0 * x0 + t0 * t0 * a, S0 = Q(4 * a * t0 ** 3, 3); if (!okA(FA(S0))) return null; const f = x => a * x * x, k = 2 * a * x0, g = x => k * (x - x0) + y0;
    const fig = PLOT({ x0: x0 - t0 - 1, x1: x0 + t0 + 1, y0: -0.6, y1: Math.max(f(x0 - t0), f(x0 + t0)) * 1.2, sh: [{ f: g, g: f, a: x0 - t0, b: x0 + t0 }], fs: [{ f }, { f: g }], pts: [{ x: x0, y: y0, l: "M" }], xt: [x0].filter(Boolean) });
    return { t: "num", q: `Cho parabol $(P): y = ${a === 1 ? "" : a}x^{2}$ và điểm $M(${x0}; ${y0})$. Đường thẳng $d$ đi qua $M$ cắt $(P)$ tại hai điểm. Tìm giá trị nhỏ nhất của diện tích hình phẳng giới hạn bởi $(P)$ và $d$ (ghi dạng phân số tối giản hoặc số nguyên).`, a: FA(S0), fig,
      gy: `Với $d: y = k(x - ${x0}) + ${y0}$, diện tích bằng $\\dfrac{${a === 1 ? "" : a}(x_2 - x_1)^{3}}{6}$; tìm $k$ để $(x_2 - x_1)^{2}$ nhỏ nhất.`, c: { k: "MINSLOPE", a, x0, y0 },
      lg: LG(`Diện tích giữa parabol và dây cung chỉ phụ thuộc khoảng cách hai giao điểm; tối ưu theo hệ số góc $k$.`, [S(`$S(k) = \\dfrac{${a === 1 ? "" : a}(x_2 - x_1)^{3}}{6}$.`, `Hiệu "trên trừ dưới" $= ${a === 1 ? "" : a}(x - x_1)(x_2 - x)$; $\\int_{x_1}^{x_2} (x - x_1)(x_2 - x)dx = \\dfrac{(x_2 - x_1)^{3}}{6}$.`, `$x_1$, $x_2$ là nghiệm của $${a === 1 ? "" : a}x^{2} - kx + (${PP(x0)}k - ${PP(y0)}) = 0$.`, [`Viète: $x_1 + x_2 = \\dfrac{k}{${a}}$, $x_1x_2 = \\dfrac{${x0}k - ${y0}}{${a}}$.`]),
        S(`$(x_2 - x_1)^{2} = \\dfrac{(${XM(2 * a * x0).replace("x", "k")})^{2} + ${4 * a * a * t0 * t0}}{${a * a}} \\ge ${4 * t0 * t0}$.`, `$(x_2 - x_1)^{2} = (x_1 + x_2)^{2} - 4x_1x_2$.`, `Biến đổi về tổng bình phương.`, [`$= \\dfrac{${FL([pw(1, 2), pw(-4 * a * x0, 1), pw(4 * a * y0, 0)]).replace(/x/g, "k")}}{${a * a}} = \\dfrac{(${XM(2 * a * x0).replace("x", "k")})^{2} + ${4 * a * y0 - 4 * a * a * x0 * x0}}{${a * a}}$.`, `Nhỏ nhất bằng $${4 * t0 * t0}$ khi $k = ${2 * a * x0}$, tức $x_2 - x_1 = ${2 * t0}$.`]),
        S(`$S_{\\min} = \\dfrac{${a}\\cdot ${2 * t0}^{3}}{6} = ${FX(S0)}$.`, `Thay vào $S(k)$; $S$ đồng biến theo $(x_2 - x_1)$.`, `Thay số.`, [`$\\dfrac{${a}\\cdot ${8 * t0 ** 3}}{6} = ${FX(S0)}$.`])], `$S_{\\min} = ${FX(S0)}$.`) };
  });
  add(10, B12, "Hàm bậc ba lẻ xác định bởi hai tích phân", SG(B12), r => {
    const a = R(r, 1, 4) * 4 * P(r, [1, -1]), b = R(r, -6, 6) * 2, A = a / 4 + b / 2, B = 4 * a + 2 * b, X = P(r, [3, -1, -2, 3]), v = a * X ** 3 + b * X; if (!okA(String(v)) || !Number.isInteger(A)) return null;
    return { t: "num", q: `Cho hàm số $f(x) = ax^{3} + bx$ thoả mãn $\\int_{0}^{1} f(x)\\,dx = ${A}$ và $\\int_{0}^{2} f(x)\\,dx = ${B}$. Tính $f(${X})$.`, a: String(v), gy: `$\\int_0^{t} (ax^{3} + bx)dx = \\dfrac{at^{4}}{4} + \\dfrac{bt^{2}}{2}$.`,
      c: { k: "SYS", vars: ["a", "b"], eqs: [`integrate(a*x**3 + b*x, (x, 0, 1)) - (${A})`, `integrate(a*x**3 + b*x, (x, 0, 2)) - (${B})`], target: `a*(${X})**3 + b*(${X})` },
      lg: LG(`Tính hai tích phân theo $a$, $b$, giải hệ.`, [S(`$\\dfrac{a}{4} + \\dfrac{b}{2} = ${A}$ và $4a + 2b = ${B}$.`, `$\\int x^{3}dx = \\dfrac{x^{4}}{4}$, $\\int x\\,dx = \\dfrac{x^{2}}{2}$; Newton – Leibniz.`, `Thay cận $1$ và $2$.`, [`$t = 1$: $\\dfrac{a}{4} + \\dfrac{b}{2}$.`, `$t = 2$: $\\dfrac{16a}{4} + \\dfrac{4b}{2} = 4a + 2b$.`]),
        S(`$a = ${a}$, $b = ${b}$.`, `Giải hệ bậc nhất.`, `Nhân phương trình đầu với $4$: $a + 2b = ${4 * A}$; trừ cho $4a + 2b = ${B}$.`, [`$3a = ${B - 4 * A}$ nên $a = ${a}$.`, `$b = \\dfrac{${4 * A} - ${PP(a)}}{2} = ${b}$.`]), S(`$f(${X}) = ${v}$.`, `Thay số.`, `$f(x) = ${FL([pw(a, 3), pw(b, 1)])}$.`, [`$f(${X}) = ${a}\\cdot ${PP(X)}^{3} + ${PP(b)}\\cdot ${PP(X)} = ${v}$.`])], `$f(${X}) = ${v}$.`) };
  });
  add(10, B12, "Tìm hàm số khi đạo hàm chứa giá trị tuyệt đối", SG(B12), r => {
    const k = R(r, 1, 4) * 2, a = R(r, 1, 4), b = a + R(r, 1, 4), c0 = R(r, -6, 6), v = qa(Q(k * (a * a + (b - a) ** 2), 2), c0); if (!okA(FA(v))) return null;
    const f = x => k * Math.abs(x - a), fig = PLOT({ x0: -0.5, x1: b + 0.7, y0: -0.5, y1: k * Math.max(a, b - a) * 1.2, sh: [{ f, a: 0, b }], fs: [{ f, lab: "y = f'(x)", lx: b, dx: -50, dy: -4 }], xt: [a, b] });
    return { t: "num", q: `Cho hàm số $f(x)$ có đạo hàm $f'(x) = ${k}|x - ${a}|$ với mọi $x$ và $f(0) = ${c0}$. Tính $f(${b})$.`, a: FA(v), fig, gy: `$f(${b}) - f(0) = \\int_0^{${b}} f'(x)\\,dx$.`, c: { k: "N", e: `${c0} + integrate(${k}*Abs(x - ${a}), (x, 0, ${b}))` },
      lg: LG(`Dùng $\\int_0^{${b}} f'(x)dx = f(${b}) - f(0)$, tách đoạn để bỏ trị tuyệt đối.`, [S(`$f(${b}) = f(0) + \\int_0^{${b}} ${k}|x - ${a}|dx$.`, `$\\int_a^b f'(x)dx = f(b) - f(a)$.`, `Chuyển $f(0)$ sang vế phải.`, [`$f(${b}) = ${c0} + \\int_0^{${b}} ${k}|x - ${a}|dx$.`]),
        S(`$\\int_0^{${b}} ${k}|x - ${a}|dx = ${k}\\cdot\\dfrac{${a * a} + ${(b - a) ** 2}}{2} = ${k * (a * a + (b - a) ** 2) / 2}$.`, `Tách đoạn tại $x = ${a}$: $\\int_0^{${a}} (${a} - x)dx = \\dfrac{${a}^{2}}{2}$, $\\int_{${a}}^{${b}} (x - ${a})dx = \\dfrac{(${b} - ${a})^{2}}{2}$.`, `Bỏ trị tuyệt đối theo dấu $x - ${a}$.`, [`$\\dfrac{${a * a}}{2} + \\dfrac{${(b - a) ** 2}}{2} = ${DX((a * a + (b - a) ** 2) / 2)}$; nhân $${k}$.`]), S(`$f(${b}) = ${c0} + ${k * (a * a + (b - a) ** 2) / 2} = ${FX(v)}$.`, `Cộng.`, `Thay số.`, [`$= ${FX(v)}$.`])], `$f(${b}) = ${FX(v)}$.`) };
  });
  add(10, B12, "Hàm số chứa tích phân của chính nó (dạng $ax + b\\cdot I$)", SG(B12) + " (tích phân là một hằng số)", r => {
    const a = R(r, 1, 9) * 2 * P(r, [1, -1]), b = P(r, [2, 3, -1, -2, -3, 3]), c = R(r, -6, 6), I = Q(a / 2 + c, 1 - b); if (!okA(FA(I)) || b === 1) return null;
    return { t: "num", q: `Cho hàm số $f(x)$ liên tục trên $\\mathbb{R}$ thoả mãn $f(x) = ${FL([pw(a, 1), pw(c, 0)])} ${b > 0 ? "+" : "-"} ${Math.abs(b) === 1 ? "" : Math.abs(b)}\\int_{0}^{1} f(t)\\,dt$ với mọi $x$. Tính $\\int_{0}^{1} f(x)\\,dx$ (ghi dạng phân số tối giản hoặc số nguyên).`, a: FA(I), gy: `Đặt $I = \\int_0^1 f(t)dt$ (là một hằng số), lấy tích phân hai vế trên $[0; 1]$.`,
      c: { k: "SYS", vars: ["I"], eqs: [`I - integrate(${a}*x + (${c}) + (${b})*I, (x, 0, 1))`], target: "I" },
      lg: LG(`Tích phân xác định là một số, nên đặt $I = \\int_0^1 f(t)dt$ rồi lấy tích phân hai vế.`, [S(`$f(x) = ${FL([pw(a, 1), pw(c, 0)])} ${b > 0 ? "+" : "-"} ${Math.abs(b) === 1 ? "" : Math.abs(b)}I$.`, `Tích phân không phụ thuộc biến: $\\int_0^1 f(t)dt = \\int_0^1 f(x)dx = I$.`, `Thay $\\int_0^1 f(t)dt$ bởi hằng số $I$.`, [`$I$ là hằng số cần tìm.`]),
        S(`$I = ${FX(Q(a, 2))} + ${PP(c)} + ${PP(b)}I$.`, `Lấy tích phân hai vế trên $[0; 1]$; $\\int_0^1 x\\,dx = \\dfrac{1}{2}$, $\\int_0^1 k\\,dx = k$.`, `Tích phân hai vế.`, [`$\\int_0^1 f(x)dx = ${a}\\cdot\\dfrac{1}{2} + ${PP(c)} + ${PP(b)}I$.`]),
        S(`$I = ${FX(I)}$.`, `Giải phương trình bậc nhất ẩn $I$.`, `Chuyển vế: $(1 - ${PP(b)})I = ${FX(Q(a / 2 + c))}$.`, [`$I = \\dfrac{${a / 2 + c}}{${1 - b}} = ${FX(I)}$.`], `Kiểm tra lại: thay $I$ vào $f(x)$ rồi tính $\\int_0^1 f$ được đúng $I$.`)], `$\\int_0^1 f(x)dx = ${FX(I)}$.`) };
  });
  add(10, B12, "Hàm số chứa tích phân của chính nó (dạng $px^2 + x\\cdot I$)", SG(B12) + " (tích phân là một hằng số)", r => {
    const p = R(r, 1, 6) * 3 * P(r, [1, -1]), q = R(r, -5, 5), s = P(r, [1, 3, 4, -1, -2]), I = Q(2 * (p / 3 + q), 2 - s), X = P(r, [1, 2, -1]), v = qa(qa(Q(p * X * X), qm(I, s * X)), q); if (!okA(FA(v))) return null;
    return { t: "num", q: `Cho hàm số $f(x)$ liên tục trên $\\mathbb{R}$ thoả mãn $f(x) = ${FL([pw(p, 2), pw(q, 0)])} ${s < 0 ? "-" : "+"} ${Math.abs(s) === 1 ? "" : Math.abs(s)}x\\int_{0}^{1} f(t)\\,dt$. Tính $f(${X})$ (ghi dạng phân số tối giản hoặc số nguyên).`, a: FA(v), gy: `Đặt $I = \\int_0^1 f(t)dt$ thì $f(x) = ${FL([pw(p, 2), pw(q, 0)])} ${s < 0 ? "-" : "+"} ${Math.abs(s) === 1 ? "" : Math.abs(s)}Ix$.`,
      c: { k: "SYS", vars: ["I"], eqs: [`I - integrate(${p}*x**2 + (${q}) + ${s}*I*x, (x, 0, 1))`], target: `${p}*(${X})**2 + (${q}) + ${s}*I*(${X})` },
      lg: LG(`Đặt $I = \\int_0^1 f(t)dt$ (hằng số), lấy tích phân hai vế để tìm $I$.`, [S(`$I = ${FX(Q(p, 3))} + ${PP(q)} ${s < 0 ? "-" : "+"} ${CO(Q(Math.abs(s), 2))}I$.`, `$\\int_0^1 x^{2}dx = \\dfrac{1}{3}$, $\\int_0^1 x\\,dx = \\dfrac{1}{2}$.`, `Tích phân hai vế của $f(x) = ${FL([pw(p, 2), pw(q, 0)])} ${s < 0 ? "-" : "+"} ${Math.abs(s) === 1 ? "" : Math.abs(s)}Ix$ trên $[0; 1]$.`, [`$\\int_0^1 f = ${p}\\cdot\\dfrac{1}{3} + ${PP(q)} + ${PP(s)}I\\cdot\\dfrac{1}{2}$.`]),
        S(`$I = ${FX(I)}$.`, `Giải phương trình bậc nhất.`, `$\\left(1 - ${FXp(Q(s, 2))}\\right)I = ${p / 3 + q}$.`, [`$I = ${FX(I)}$.`]), S(`$f(${X}) = ${FX(v)}$.`, `Thay $I$ vào công thức của $f$.`, `$f(x) = ${FL([pw(p, 2), pw(qm(I, s), 1), pw(q, 0)])}$.`, [`$f(${X}) = ${FX(v)}$.`])], `$f(${X}) = ${FX(v)}$.`) };
  });
  add(10, B12, "Vận tốc trung bình khi đồ thị vận tốc gồm hai cung parabol", TNN + " (đồ thị vận tốc)", r => {
    const t1 = R(r, 1, 3), v1 = R(r, 2, 8) * 3, t2 = t1 + R(r, 1, 3), v2 = R(r, 1, 4) * 3, k1 = v1 / (t1 * t1), D = t2 - t1;
    // cung 1: parabol đỉnh (t1; v1) qua O, trên [0; t1]; cung 2: parabol đỉnh (t2; v2) qua (t1; v1) trên [t1; t2]
    const k2 = (v1 - v2) / (D * D), s1 = 2 * v1 * t1 / 3, s2 = v2 * D + (v1 - v2) * D / 3, vtb = (s1 + s2) / t2, o = AR(vtb, 2) || AR(vtb); if (!o || v2 >= v1) return null;
    const f = x => x <= t1 ? -k1 * (x - t1) ** 2 + v1 : k2 * (x - t2) ** 2 + v2;
    const fig = PLOT({ x0: -0.4, x1: t2 + 0.7, y0: -v1 * 0.1, y1: v1 * 1.25, sh: [{ f, a: 0, b: t2 }], fs: [{ f, a: 0, b: t2 }], xl: "t", yl: "v", xt: [t1, t2], yt: [v1, v2], vl: [{ x: t1, y: v1 }, { x: t2, y: v2 }], pts: [{ x: t1, y: v1, l: "I" }, { x: t2, y: v2, l: "J" }] });
    return { t: "num", q: `Một vật chuyển động trong $${t2}$ giờ với vận tốc $v$ (km/h) có đồ thị gồm hai cung parabol (như hình): trên $[0; ${t1}]$ là cung parabol qua gốc toạ độ có đỉnh $I(${t1}; ${v1})$; trên $[${t1}; ${t2}]$ là cung parabol có đỉnh $J(${t2}; ${v2})$ đi qua $I$. Tính vận tốc trung bình của vật trong $${t2}$ giờ đó${RT(o)}.`, a: o.a, fig,
      gy: `Vận tốc trung bình $= \\dfrac{1}{${t2}}\\int_0^{${t2}} v(t)dt$; mỗi cung lập từ đỉnh và một điểm đi qua.`, c: { k: "N", e: `(integrate(-Rational(${v1},${t1 * t1})*(x - ${t1})**2 + ${v1}, (x, 0, ${t1})) + integrate(Rational(${v1 - v2},${D * D})*(x - ${t2})**2 + ${v2}, (x, ${t1}, ${t2})))/${t2}`, rd: o.d },
      lg: LG(`Lập phương trình hai cung parabol, tính quãng đường bằng tích phân rồi chia thời gian.`, [S(`$v = -${FX(Q(v1, t1 * t1))}(t - ${t1})^{2} + ${v1}$ trên $[0; ${t1}]$; $v = ${FX(Q(v1 - v2, D * D))}(t - ${t2})^{2} + ${v2}$ trên $[${t1}; ${t2}]$.`, `Parabol đỉnh $(t_0; v_0)$: $v = a(t - t_0)^{2} + v_0$; thay điểm đi qua để tìm $a$.`, `Cung 1 qua $O$: $a\\cdot ${t1 * t1} + ${v1} = 0$; cung 2 qua $I$: $a\\cdot ${D * D} + ${v2} = ${v1}$.`, [`$a_1 = -${FX(Q(v1, t1 * t1))}$, $a_2 = ${FX(Q(v1 - v2, D * D))}$.`]),
        S(`$s_1 = ${FX(Q(2 * v1 * t1, 3))}$, $s_2 = ${FX(Q(3 * v2 * D + (v1 - v2) * D, 3))}$ (km).`, `$s = \\int v(t)dt$; $\\int_{t_0 - h}^{t_0} a(t - t_0)^{2}dt = \\dfrac{ah^{3}}{3}$.`, `Mỗi cung: $\\int (a(t - t_0)^{2} + v_0)dt$ trên đoạn dài $h$ tới đỉnh bằng $\\dfrac{ah^{3}}{3} + v_0h$.`, [`$s_1 = -${FX(Q(v1, t1 * t1))}\\cdot\\dfrac{${t1 ** 3}}{3} + ${v1}\\cdot ${t1} = ${FX(Q(2 * v1 * t1, 3))}$.`, `$s_2 = ${FX(Q(v1 - v2, D * D))}\\cdot\\dfrac{${D ** 3}}{3} + ${v2}\\cdot ${D} = ${FX(Q(3 * v2 * D + (v1 - v2) * D, 3))}$.`]),
        S(`$v_{tb} = \\dfrac{s_1 + s_2}{${t2}} ${o.ap}$ km/h.`, `Vận tốc trung bình bằng quãng đường chia thời gian.`, `Cộng rồi chia.`, [`$\\dfrac{${DX((s1 + s2).toFixed(4) * 1)}}{${t2}} \\approx ${DX(vtb.toFixed(4))}$.`])], `$v_{tb} \\approx ${o.x}$ km/h.`) };
  });
  add(10, B12, "Hai chất điểm: tìm vận tốc lúc đuổi kịp", TNN + " (bài toán chuyển động)", r => {
    const al = Q(1, P(r, [60, 90, 100, 120, 150, 180])), be = Q(R(r, 1, 9), 10), T = R(r, 2, 6) * 5, dl = R(r, 1, 4) * 5; if (dl >= T) return null;
    const sA = qa(qm(al, Q(T ** 3, 3)), qm(be, Q(T * T, 2))), aB = qd(qm(sA, 2), (T - dl) ** 2), vB = qm(aB, T - dl), o = AR(qn(vB)); if (!o) return null;
    return { t: "num", q: `Một chất điểm $A$ xuất phát từ $O$ chuyển động thẳng với vận tốc $v_A(t) = ${FX(al)}t^{2} + ${FX(be)}t$ (m/s), $t$ tính từ lúc $A$ xuất phát. Sau $${dl}$ giây, chất điểm $B$ xuất phát từ $O$ cùng hướng, chuyển động nhanh dần đều (từ trạng thái nghỉ) và đuổi kịp $A$ sau $${T - dl}$ giây (kể từ lúc $B$ xuất phát). Tính vận tốc của $B$ lúc đuổi kịp $A$${RT(o)}.`, a: o.a,
      gy: `Quãng đường của $A$ sau $${T}$ s bằng quãng đường của $B$ sau $${T - dl}$ s: $\\int_0^{${T}} v_A = \\dfrac{a(${T - dl})^{2}}{2}$.`, c: { k: "SYS", vars: ["aa"], eqs: [`integrate(${al.p}*x**2/${al.q} + ${be.p}*x/${be.q}, (x, 0, ${T})) - aa*${(T - dl) ** 2}/2`], target: `aa*${T - dl}`, rd: o.d },
      lg: LG(`Lúc gặp nhau, hai chất điểm đi được quãng đường bằng nhau (cùng xuất phát từ $O$).`, [S(`$s_A = \\int_0^{${T}} v_A(t)dt = ${FX(sA)}$ (m).`, `$s = \\int_0^{T} v(t)dt$; $\\int t^{2}dt = \\dfrac{t^{3}}{3}$, $\\int t\\,dt = \\dfrac{t^{2}}{2}$.`, `$A$ đã chạy $${dl} + ${T - dl} = ${T}$ giây.`, [`$${FX(al)}\\cdot\\dfrac{${T ** 3}}{3} + ${FX(be)}\\cdot\\dfrac{${T * T}}{2} = ${FX(sA)}$.`]),
        S(`$v_B(t) = at$, $s_B = \\dfrac{a\\cdot ${(T - dl) ** 2}}{2}$; $a = ${FX(aB)}$.`, `Nhanh dần đều từ nghỉ: $v_B(t) = at$, $s_B(t) = \\int_0^{t} au\\,du = \\dfrac{at^{2}}{2}$.`, `Cho $s_B = s_A$.`, [`$\\dfrac{${(T - dl) ** 2}a}{2} = ${FX(sA)}$ nên $a = ${FX(aB)}$ (m/s²).`]),
        S(`$v_B = a\\cdot ${T - dl} ${o.ap}$ m/s.`, `$v_B = at$.`, `Thay $t = ${T - dl}$.`, [`$${FX(aB)}\\cdot ${T - dl} = ${FX(vB)} \\approx ${DX(qn(vB).toFixed(4))}$.`])], `$v_B \\approx ${o.x}$ m/s.`) };
  });
  add(10, B12, "Quãng đường xe tăng tốc rồi giảm tốc đến khi dừng", SG(B12), r => {
    const a1 = R(r, 1, 5), t1 = R(r, 2, 15), a2 = P(r, [1, 2, 3, 4, 5, 6, 8]), v1 = a1 * t1, t2 = v1 / a2, s = a1 * t1 * t1 / 2 + v1 * v1 / (2 * a2), o = AR(s, 1) || AR(s); if (!o) return null;
    const f = x => x <= t1 ? a1 * x : Math.max(0, v1 - a2 * (x - t1));
    const fig = PLOT({ x0: -0.5, x1: t1 + t2 + 1, y0: -v1 * 0.1, y1: v1 * 1.25, sh: [{ f, a: 0, b: t1 + t2 }], fs: [{ f, a: 0, b: t1 + t2 + 0.5 }], xl: "t", yl: "v", xt: [t1, { v: t1 + t2, l: DT(t1 + t2) }], yt: [v1], vl: [{ x: t1, y: v1 }] });
    return { t: "num", q: `Một ô tô xuất phát từ trạng thái nghỉ, chuyển động nhanh dần đều với gia tốc $${a1}$ m/s² trong $${t1}$ giây, sau đó chuyển động chậm dần đều với gia tốc $-${a2}$ m/s² đến khi dừng hẳn. Tính tổng quãng đường ô tô đi được (mét)${RT(o)}.`, a: o.a, fig, gy: `Giai đoạn 1: $v = ${a1}t$; giai đoạn 2: $v = ${v1} - ${a2}u$ ($u$ tính từ lúc giảm tốc).`,
      c: { k: "N", e: `integrate(${a1}*x, (x, 0, ${t1})) + integrate(${v1} - ${a2}*x, (x, 0, Rational(${v1},${a2})))`, rd: o.d },
      lg: LG(`Vận tốc là nguyên hàm của gia tốc; tính quãng đường từng giai đoạn bằng tích phân.`, [S(`Giai đoạn 1: $v(t) = ${a1}t$, $s_1 = ${a1 * t1 * t1 / 2}$ m; vận tốc cuối $${v1}$ m/s.`, `$v(t) = \\int a\\,dt$ với $v(0) = 0$; $s = \\int v\\,dt$.`, `$s_1 = \\int_0^{${t1}} ${a1}t\\,dt = ${FX(Q(a1, 2))}\\cdot ${t1 * t1}$.`, [`$s_1 = ${a1 * t1 * t1 / 2}$; $v(${t1}) = ${v1}$.`]),
        S(`Giai đoạn 2: dừng sau $${DX(t2)}$ s, $s_2 = ${DX(v1 * v1 / (2 * a2))}$ m.`, `$v(u) = ${v1} - ${a2}u$; dừng khi $v = 0$.`, `$s_2 = \\int_0^{${DX(t2)}} (${v1} - ${a2}u)du$.`, [`$u = \\dfrac{${v1}}{${a2}} = ${DX(t2)}$.`, `$s_2 = ${v1}\\cdot ${DX(t2)} - ${FX(Q(a2, 2))}\\cdot ${DX(t2)}^{2} = ${DX(v1 * v1 / (2 * a2))}$.`]), S(`$s = s_1 + s_2 ${o.ap}$ m.`, `Cộng.`, `Cộng.`, [`$${a1 * t1 * t1 / 2} + ${DX(v1 * v1 / (2 * a2))} = ${DX(s)}$.`])], `$s \\approx ${o.x}$ m.`) };
  });
  add(10, B12, "Quãng đường máy bay chạy đà trước khi cất cánh", TNN + " (bài toán thực tế)", r => {
    const q = P(r, [1, 2, 3, 4, 5, 6, 8, 10, 20]), T = R(r, 5, 60), k = R(r, 0, 10), V = T * T / q + k * T, s = T ** 3 / (3 * q) + k * T * T / 2, o = AR(s, 0) || AR(s / 1000, 2); if (!o || V > 150 || !ex(V, 1) || V < 40) return null; const km = !AR(s, 0);
    const vt = `${q === 1 ? "" : "\\dfrac{1}{" + q + "}"}t^{2}${k ? " + " + k + "t" : ""}`;
    return { t: "num", q: `Một máy bay chạy đà trên đường băng với vận tốc $v(t) = ${vt}$ (m/s), $t$ tính bằng giây từ lúc bắt đầu chạy đà. Máy bay rời đường băng khi vận tốc đạt $${DX(V)}$ m/s. Tính quãng đường máy bay chạy trên đường băng (đơn vị ${km ? "km" : "mét"})${RT(o)}.`, a: o.a, gy: `Tìm $T$ từ $v(T) = ${DX(V)}$, rồi $s = \\int_0^{T} v(t)dt$.`,
      c: { k: "N", e: `integrate(x**2/${q} + ${k}*x, (x, 0, ${T}))/${km ? 1000 : 1}`, rd: o.d, chk: `${T}**2/${q} + ${k}*${T} - ${V}` },
      lg: LG(`Tìm thời điểm cất cánh rồi tích phân vận tốc.`, [S(`$T = ${T}$ s.`, `Giải phương trình bậc hai $v(T) = ${DX(V)}$, lấy nghiệm dương.`, `$${vt.replace(/t/g, "T")} = ${DX(V)}$.`, [`$T^{2} + ${q * k}T - ${DX(cl(q * V))} = 0$ có nghiệm dương $T = \\dfrac{-${q * k} + \\sqrt{${q * q * k * k} + ${DX(cl(4 * q * V))}}}{2} = ${T}$.`]),
        S(`$s = \\int_0^{${T}} v(t)dt = \\dfrac{${T}^{3}}{${3 * q}} + ${FX(Q(k, 2))}\\cdot ${T}^{2} \\approx ${DX(s.toFixed(2))}$ m.`, `$\\int t^{2}dt = \\dfrac{t^{3}}{3}$, $\\int t\\,dt = \\dfrac{t^{2}}{2}$.`, `Thay cận $${T}$ và $0$.`, [`$\\dfrac{${NN(T ** 3)}}{${3 * q}} + \\dfrac{${k}\\cdot ${T * T}}{2} \\approx ${DX(s.toFixed(2))}$${km ? " m $= " + DX((s / 1000).toFixed(4)) + "$ km" : ""}.`])], `$s \\approx ${o.x}$ ${km ? "km" : "m"}.`) };
  });
  add(10, B12, "Độ cao lớn nhất của khinh khí cầu", TNN + " (bài toán thực tế)", r => {
    const p = R(r, 4, 30), q = P(r, [1, 2, 3, 4, 5]), qq = Q(1, q), h = p ** 3 / (6 * q), o = AR(h, 1) || AR(h); if (!o) return null;
    return { t: "num", q: `Một khinh khí cầu bay thẳng đứng lên với vận tốc $v(t) = ${q === 1 ? `${p}t - t^{2}` : "\\dfrac{1}{" + q + "}(" + p + "t - t^{2})"}$ (m/phút), $t$ tính bằng phút từ lúc rời mặt đất. Hỏi khinh khí cầu lên cao nhất bao nhiêu mét${RT(o)}?`, a: o.a, gy: `Khinh khí cầu lên cao nhất khi $v(t) = 0$ (đổi dấu từ dương sang âm), tức $t = ${p}$.`,
      c: { k: "MAX", e: `integrate((${p}*t - t**2)/${q}, (t, 0, x))`, lo: 0, hi: p + 5, rd: o.d },
      lg: LG(`Độ cao $h(t) = \\int_0^{t} v(u)du$; $h$ lớn nhất khi $v$ đổi dấu.`, [S(`$v(t) > 0$ trên $(0; ${p})$, $v(t) < 0$ khi $t > ${p}$.`, `$h'(t) = v(t)$; $h$ đạt cực đại tại điểm $v$ đổi dấu từ $+$ sang $-$.`, `$v(t) = ${q === 1 ? "" : "\\dfrac{1}{" + q + "}"}t(${p} - t)$.`, [`Nghiệm $t = 0$, $t = ${p}$.`]),
        S(`$h_{\\max} = \\int_0^{${p}} v(t)dt = \\dfrac{${p}^{3}}{${6 * q}} ${o.ap}$ m.`, `$\\int (${p}t - t^{2})dt = ${FX(Q(p, 2))}t^{2} - \\dfrac{t^{3}}{3}$.`, `Thay cận $${p}$ và $0$, nhân $${FX(qq)}$.`, [`$${FX(qq)}\\left(\\dfrac{${p}^{3}}{2} - \\dfrac{${p}^{3}}{3}\\right) = \\dfrac{${NN(p ** 3)}}{${6 * q}} \\approx ${DX(h.toFixed(3))}$.`])], `$h_{\\max} \\approx ${o.x}$ m.`) };
  });
  add(10, B12, "Thời gian bể nước chảy cạn khi tốc độ rò rỉ tăng dần", SG(B12) + " (bài toán thực tế)", r => {
    const a = R(r, 1, 10), b = R(r, 1, 6), V0 = R(r, 50, 400), t = (-a + Math.sqrt(a * a + 2 * b * V0)) / b, o = AR(t, 1); if (!o) return null;
    return { t: "num", q: `Một bể chứa $${V0}$ lít nước bị rò rỉ với tốc độ $r(t) = ${a} + ${b === 1 ? "" : b}t$ (lít/phút), $t$ tính bằng phút. Sau bao nhiêu phút thì bể cạn${RT(o)}?`, a: o.a, gy: `Lượng nước rò ra sau $T$ phút là $\\int_0^{T} r(t)dt = ${a}T + ${FX(Q(b, 2))}T^{2}$.`,
      c: { k: "SOL", eq: `integrate(${a} + ${b}*x, (x, 0, TT)) - ${V0}`, v: "TT", lo: 0.0001, hi: 500, rd: 1 },
      lg: LG(`Bể cạn khi lượng nước rò ra bằng lượng nước ban đầu.`, [S(`$\\int_0^{T} (${a} + ${b}t)dt = ${a}T + ${FX(Q(b, 2))}T^{2}$.`, `Lượng thay đổi = tích phân của tốc độ thay đổi.`, `Nguyên hàm $${a}t + ${FX(Q(b, 2))}t^{2}$.`, [`Thay cận $T$ và $0$.`]),
        S(`$${FX(Q(b, 2))}T^{2} + ${a}T - ${V0} = 0$ nên $T ${o.ap}$.`, `Giải phương trình bậc hai, lấy nghiệm dương.`, `$\\Delta = ${a * a} + ${2 * b * V0}$.`, [`$T = \\dfrac{-${a} + \\sqrt{${a * a + 2 * b * V0}}}{${b}} \\approx ${DX(t.toFixed(4))}$.`])], `Sau khoảng $${o.x}$ phút.`) };
  });
  add(10, B12, "Giá trị trung bình của nhiệt độ trong ngày", SG(B12) + " (giá trị trung bình của hàm số)", r => {
    const a = R(r, 18, 26), b = R(r, 1, 3), t0 = R(r, 10, 15), A = R(r, 4, 10), B = A + R(r, 4, 10), ts = [pw(Q(-b, 10), 2), pw(Q(2 * b * t0, 10), 1), pw(qs(a, Q(b * t0 * t0, 10)), 0)];
    const avg = qn(qd(qs(PV(ANTI(ts), B), PV(ANTI(ts), A)), B - A)), o = AR(avg, 1); if (!o) return null;
    return { t: "num", q: `Nhiệt độ (°C) ở một địa phương từ $${A}$ giờ đến $${B}$ giờ được mô hình bởi $T(t) = ${a} - ${FX(Q(b, 10))}(t - ${t0})^{2}$, $t$ là thời điểm trong ngày (giờ). Biết nhiệt độ trung bình trong khoảng $[a; b]$ là $\\dfrac{1}{b - a}\\int_a^b T(t)dt$. Tính nhiệt độ trung bình từ $${A}$ giờ đến $${B}$ giờ${RT(o)}.`, a: o.a,
      gy: `Tính $\\int_{${A}}^{${B}} T(t)dt$ rồi chia cho $${B - A}$.`, c: { k: "N", e: `integrate(${a} - Rational(${b},10)*(x - ${t0})**2, (x, ${A}, ${B}))/${B - A}`, rd: 1 },
      lg: LG(`Dùng công thức giá trị trung bình của hàm số trên một đoạn.`, [S(`$\\int_{${A}}^{${B}} T(t)dt = \\left[${a}t - ${FX(Q(b, 30))}(t - ${t0})^{3}\\right]_{${A}}^{${B}}$.`, `$\\int (t - c)^{2}dt = \\dfrac{(t - c)^{3}}{3} + C$ (kiểm tra: đạo hàm của $\\dfrac{(t - c)^{3}}{3}$ là $(t - c)^{2}$).`, `Nguyên hàm từng hạng tử.`, [`$= ${a}\\cdot ${B - A} - ${FX(Q(b, 30))}\\left[(${B - t0})^{3} - (${A - t0})^{3}\\right]$.`]),
        S(`$T_{tb} = \\dfrac{1}{${B - A}}\\int_{${A}}^{${B}} T(t)dt ${o.ap}$ °C.`, `Giá trị trung bình $= \\dfrac{1}{b - a}\\int_a^b T(t)dt$.`, `Chia cho $${B - A}$.`, [`$\\approx ${DX(avg.toFixed(4))}$.`])], `Nhiệt độ trung bình khoảng $${o.x}$ °C.`) };
  });
  add(10, B13, "Thể tích phần chung của hai khối trụ vuông góc", SG(B13) + " (thể tích theo mặt cắt)", r => {
    const R2 = R(r, 2, 80), Rr = R2 / 2, big = 16 * Rr ** 3 / 3 >= 1000, v = 16 * Rr ** 3 / 3 / (big ? 1000 : 1), o = AR(v), ctx = P(r, ["Hai khối trụ", "Hai ống trụ đặc (bằng gỗ)"]); if (!o) return null;
    return { t: "num", q: `${ctx} có cùng bán kính đáy $${DX(Rr)}$ cm, trục của chúng cắt nhau và vuông góc với nhau. Tính thể tích phần chung của hai khối (đơn vị ${big ? "dm³, $1$ dm³ $= 1000$ cm³" : "cm³"})${RT(o)}. (Gợi ý: đặt $Ox$ là đường vuông góc chung với cả hai trục tại giao điểm của chúng; mặt cắt vuông góc với $Ox$ là hình vuông.)`, a: o.a, fig: SLICE({ a: -Rr, b: Rr }),
      gy: `Mặt cắt tại $x$ là hình vuông cạnh $2\\sqrt{${DX(Rr * Rr)} - x^{2}}$.`, c: { k: "N", e: `integrate(4*(Rational(${R2 * R2},4) - x**2), (x, -Rational(${R2},2), Rational(${R2},2)))/${big ? 1000 : 1}`, rd: o.d },
      lg: LG(`Dùng $V = \\int S(x)dx$ với mặt cắt là hình vuông.`, [S(`$S(x) = 4(${DX(Rr * Rr)} - x^{2})$.`, `Mỗi khối trụ bị cắt theo một dải rộng $2\\sqrt{R^{2} - x^{2}}$; phần chung là hình vuông cạnh đó.`, `Cạnh hình vuông $2\\sqrt{${DX(Rr * Rr)} - x^{2}}$, $-${DX(Rr)} \\le x \\le ${DX(Rr)}$.`, [`$S(x) = \\left(2\\sqrt{${DX(Rr * Rr)} - x^{2}}\\right)^{2} = 4(${DX(Rr * Rr)} - x^{2})$.`]),
        S(`$V = \\int_{-${DX(Rr)}}^{${DX(Rr)}} 4(${DX(Rr * Rr)} - x^{2})dx = \\dfrac{16R^{3}}{3} ${o.ap}$.`, `$\\int_{-R}^{R}(R^{2} - x^{2})dx = \\dfrac{4R^{3}}{3}$.`, `Thay $R = ${DX(Rr)}$.`, [`$\\dfrac{16\\cdot ${DX(Rr)}^{3}}{3} \\approx ${DX((16 * Rr ** 3 / 3).toFixed(3))}$ cm³${big ? " $\\approx " + DX(v.toFixed(4)) + "$ dm³" : ""}.`])], `$V \\approx ${o.x}$.`) };
  });
  add(10, B13, "Thể tích chiếc bình sinh bởi $y = a\\sqrt{x} + b$", TNN + " (bài toán thực tế)", r => {
    const a = R(r, 1, 4), b = R(r, 1, 6), h = R(r, 4, 25), v = Math.PI * (a * a * h * h / 2 + 4 * a * b * h ** 1.5 / 3 + b * b * h), o = AR(v / 1000, 2); if (!o) return null; const f = x => a * Math.sqrt(Math.max(0, x)) + b;
    const fig = PLOT({ x0: -0.8, x1: h + 1.5, y0: -f(h) * 1.25, y1: f(h) * 1.25, W: 270, H: 210, sh: [{ f, a: 0, b: h }], fs: [{ f, a: 0, b: h }], rot: { f, a: 0, b: h }, xt: [h], yt: [b] });
    return { t: "num", q: `Một chiếc bình (đơn vị cm) có dạng khối tròn xoay sinh ra khi quay hình phẳng giới hạn bởi đồ thị $y = ${a === 1 ? "" : a}\\sqrt{x} + ${b}$, trục $Ox$ và hai đường thẳng $x = 0$, $x = ${h}$ quanh trục $Ox$. Tính thể tích của bình (lít)${RT(o)}.`, a: o.a, fig, gy: `$(a\\sqrt{x} + b)^{2} = a^{2}x + 2ab\\sqrt{x} + b^{2}$.`,
      c: { k: "N", e: `pi*integrate((${a}*sqrt(x) + ${b})**2, (x, 0, ${h}))/1000`, rd: 2 },
      lg: LG(`Khai triển bình phương rồi dùng công thức thể tích khối tròn xoay.`, [S(`$f^{2}(x) = ${a * a === 1 ? "" : a * a}x + ${2 * a * b}\\sqrt{x} + ${b * b}$.`, `$(u + v)^{2} = u^{2} + 2uv + v^{2}$.`, `$u = ${a}\\sqrt{x}$, $v = ${b}$.`, [`$f^{2}(x) = ${a * a}x + ${2 * a * b}\\sqrt{x} + ${b * b}$.`]),
        S(`$V = \\pi\\left[${FX(Q(a * a, 2))}x^{2} + ${FX(Q(4 * a * b, 3))}x\\sqrt{x} + ${b * b}x\\right]_0^{${h}} \\approx ${DX(v.toFixed(1))}$ cm³.`, `$V = \\pi\\int_a^b f^{2}(x)\\,dx$; $\\int\\sqrt{x}\\,dx = \\dfrac{2}{3}x\\sqrt{x}$.`, `Thay cận $${h}$ và $0$.`, [`$V \\approx ${DX(v.toFixed(2))}$ cm³.`]), S(`$V ${o.ap}$ lít.`, `$1$ lít $= 1000$ cm³.`, `Chia $1000$.`, [`$\\approx ${DX((v / 1000).toFixed(4))}$.`])], `$V \\approx ${o.x}$ lít.`) };
  });
  add(10, B13, "Thể tích khối vành khăn sinh bởi parabol và đường thẳng song song trục hoành", SG(B13), r => {
    const p = R(r, 1, 4), s0 = R(r, 1, 3), cq = Q(R(r, 2, 16), 2), Hq = qa(cq, p * s0 * s0), c = qn(cq), H = qn(Hq);
    const ex2 = qa(qs(qm(qs(qm(Hq, Hq), qm(cq, cq)), 2 * s0), qm(qm(Hq, 4 * p), Q(s0 ** 3, 3))), Q(2 * p * p * s0 ** 5, 5)), v = Math.PI * qn(ex2), o = AR(v, 1) || AR(v); if (!o) return null;
    const f = x => H - p * x * x, g = () => c, par = [pw(-p, 2), pw(Hq, 0)], sq = [pw(p * p, 4), pw(qm(Hq, -2 * p), 2), pw(qs(qm(Hq, Hq), qm(cq, cq)), 0)];
    const fig = PLOT({ x0: -s0 - 0.8, x1: s0 + 0.8, y0: -H * 1.25, y1: H * 1.25, W: 250, H: 230, sh: [{ f, g, a: -s0, b: s0 }], fs: [{ f, a: -s0 - 0.3, b: s0 + 0.3 }, { f: g }], rot: { f, a: -s0, b: s0 }, xt: [-s0, s0] });
    return { t: "num", q: `Cho hình phẳng giới hạn bởi parabol $y = ${FL(par)}$ và đường thẳng $y = ${FX(cq)}$. Tính thể tích khối tròn xoay tạo thành khi quay hình phẳng đó quanh trục $Ox$${RT(o)}.`, a: o.a, fig, gy: `Giao điểm $x = \\pm ${s0}$; $V = \\pi\\int_{-${s0}}^{${s0}} \\left[(${FL(par)})^{2} - \\left(${FX(cq)}\\right)^{2}\\right]dx$.`,
      c: { k: "N", e: `pi*integrate((Rational(${Hq.p},${Hq.q}) - ${p}*x**2)**2 - Rational(${cq.p * cq.p},${cq.q * cq.q}), (x, -${s0}, ${s0}))`, rd: o.d },
      lg: LG(`Khối vành khăn: hiệu thể tích do parabol (ngoài) và đường thẳng (trong) sinh ra.`, [S(`Giao điểm $x = \\pm ${s0}$.`, `Giải $${FL(par)} = ${FX(cq)}$.`, `$${p === 1 ? "" : p}x^{2} = ${FX(qs(Hq, cq))}$.`, [`$x^{2} = ${s0 * s0}$.`]),
        S(`$V = \\pi\\int_{-${s0}}^{${s0}} \\left(${FL(sq)}\\right)dx$.`, `$V = \\pi\\int_a^b [f^{2} - g^{2}]dx$ với $f \\ge g \\ge 0$; $(A - B)^{2} = A^{2} - 2AB + B^{2}$.`, `Khai triển $(${FL(par)})^{2}$ rồi trừ $\\left(${FX(cq)}\\right)^{2}$.`, [`Kết quả: $${FL(sq)}$.`]),
        S(`$V = ${FX(ex2)}\\pi ${o.ap}$.`, `Hàm chẵn: $\\int_{-s}^{s} = 2\\int_0^{s}$; nguyên hàm luỹ thừa.`, `Thay cận.`, [`$V = \\pi\\cdot ${FX(ex2)} \\approx ${DX(v.toFixed(4))}$.`])], `$V \\approx ${o.x}$.`) };
  });
  /* ======================= CẢNH GIỚI 10 – VẬN DỤNG CAO (2) ======================= */
  add(10, B13, "Diện tích giữa đồ thị hàm bậc ba và tiếp tuyến", SG(B13), r => {
    const m = P(r, [1, 2, 4]), a = R(r, 1, 3) * P(r, [1, -1]), c0 = R(r, -4, 4), v = Q(27 * m * a ** 4, 4); if (!okA(FA(v))) return null;
    const cub = [pw(m, 3), pw(c0, 0)], tg = [pw(3 * m * a * a, 1), pw(-2 * m * a ** 3 + c0, 0)], f = x => EV(cub, x), g = x => EV(tg, x), lo = Math.min(a, -2 * a), hi = Math.max(a, -2 * a), yy = [lo, hi].map(f);
    const fig = PLOT({ x0: lo - 0.6, x1: hi + 0.6, y0: Math.min(...yy, 0) - 1, y1: Math.max(...yy, 0) + 1, sh: [{ f, g, a: lo, b: hi }], fs: [{ f }, { f: g }], xt: [a, -2 * a], pts: [{ x: a, y: f(a), l: "M" }] });
    return { t: "num", q: `Cho đồ thị $(C): y = ${FL(cub)}$ và tiếp tuyến $d$ của $(C)$ tại điểm $M$ có hoành độ $x = ${a}$. Tính diện tích hình phẳng giới hạn bởi $(C)$ và $d$ (ghi dạng phân số tối giản hoặc số nguyên).`, a: FA(v), fig, gy: `$d$ cắt $(C)$ tại $x = ${a}$ (nghiệm kép) và $x = ${-2 * a}$.`,
      c: { k: "N", e: `integrate(Abs((${PY(cub)}) - (${PY(tg)})), (x, ${lo}, ${hi}))` },
      lg: LG(`Viết tiếp tuyến, tìm giao điểm còn lại, rồi tích phân hiệu.`, [S(`$d: y = ${FL(tg)}$.`, `Tiếp tuyến: $y = f'(x_0)(x - x_0) + f(x_0)$.`, `$f'(x) = ${3 * m}x^{2}$, $f'(${a}) = ${3 * m * a * a}$, $f(${a}) = ${m * a ** 3 + c0}$.`, [`$y = ${3 * m * a * a}(${XM(a)}) + ${PP(m * a ** 3 + c0)} = ${FL(tg)}$.`]),
        S(`$(C)$ và $d$ cắt nhau tại $x = ${a}$, $x = ${-2 * a}$.`, `Phương trình hoành độ giao điểm.`, `$${FL(cub)} = ${FL(tg)}$ tương đương $${m === 1 ? "" : m}(${XM(a)})^{2}(${XM(-2 * a)}) = 0$.`, [`$${FL([pw(m, 3), pw(-3 * m * a * a, 1), pw(2 * m * a ** 3, 0)])} = ${m === 1 ? "" : m}(${XM(a)})^{2}(${XM(-2 * a)})$.`]),
        S(`$S = \\int_{${lo}}^{${hi}} |${FL([pw(m, 3), pw(-3 * m * a * a, 1), pw(2 * m * a ** 3, 0)])}|dx = ${FX(v)}$.`, `$S = \\int_a^b |f(x) - g(x)|\\,dx$; trên đoạn này hiệu không đổi dấu.`, `Nguyên hàm $${FL(ANTI([pw(m, 3), pw(-3 * m * a * a, 1), pw(2 * m * a ** 3, 0)]))}$, thay cận rồi lấy giá trị tuyệt đối.`, [`$S = \\dfrac{27\\cdot ${m}\\cdot ${a ** 4}}{4} = ${FX(v)}$.`])], `$S = ${FX(v)}$.`) };
  });
  add(10, B13, "Diện tích giữa đồ thị hàm bậc ba có ba nghiệm và trục hoành", SG(B13), r => {
    const p = R(r, -3, 0), q = p + R(r, 1, 3), s0 = q + R(r, 1, 3), k = P(r, [1, -1, 2, -2]), ts = [pw(k, 3), pw(-k * (p + q + s0), 2), pw(k * (p * q + q * s0 + s0 * p), 1), pw(-k * p * q * s0, 0)], A = ANTI(ts);
    const I1 = qs(PV(A, q), PV(A, p)), I2 = qs(PV(A, s0), PV(A, q)), v = qa(Q(Math.abs(I1.p), I1.q), Q(Math.abs(I2.p), I2.q)), oF = okA(FA(v)) ? null : AR(qn(v), 1); if (!okA(FA(v)) && !oF) return null; const f = x => EV(ts, x);
    const M0 = Math.max(...[0, 1, 2, 3, 4].map(i => Math.abs(f(p + (s0 - p) * i / 4 + 0.13)))) * 1.3 + 0.5;
    const fig = PLOT({ x0: Math.min(p, 0) - 0.6, x1: s0 + 0.6, y0: -M0, y1: M0, sh: [{ f, a: p, b: s0 }], fs: [{ f, a: p - 0.25, b: s0 + 0.25 }], xt: [p, q, s0].filter(Boolean) });
    return { t: "num", q: `Tính diện tích hình phẳng giới hạn bởi đồ thị hàm số $y = ${FL(ts)}$ và trục hoành ${oF ? "(làm tròn kết quả đến hàng phần mười)" : "(ghi dạng phân số tối giản hoặc số nguyên)"}.`, a: oF ? oF.a : FA(v), fig, gy: `Đồ thị cắt $Ox$ tại $x = ${p}$, $${q}$, $${s0}$; tách thành hai đoạn.`,
      c: { k: "N", e: `integrate(Abs(${PY(ts)}), (x, ${p}, ${s0}))`, rd: oF ? 1 : null },
      lg: LG(`Tìm ba nghiệm, tách đoạn, mỗi đoạn lấy giá trị tuyệt đối của tích phân.`, [S(`Nghiệm $x = ${p}$, $x = ${q}$, $x = ${s0}$.`, `Giải $f(x) = 0$.`, `$f(x) = ${CO(Q(k))}(${XM(p)})(${XM(q)})(${XM(s0)})$.`, [`Ba nghiệm phân biệt.`]),
        S(`$\\int_{${p}}^{${q}} f = ${FX(I1)}$; $\\int_{${q}}^{${s0}} f = ${FX(I2)}$.`, `Newton – Leibniz với $F(x) = ${FL(A)}$.`, `Tính $F$ tại ba nghiệm.`, [`$F(${p}) = ${FX(PV(A, p))}$, $F(${q}) = ${FX(PV(A, q))}$, $F(${s0}) = ${FX(PV(A, s0))}$.`]),
        S(`$S = ${FX(Q(Math.abs(I1.p), I1.q))} + ${FX(Q(Math.abs(I2.p), I2.q))} = ${FX(v)}$${oF ? " $\\approx " + oF.x + "$" : ""}.`, `$S = \\int_a^b |f(x)|\\,dx = \\left|\\int_{x_1}^{x_2} f\\right| + \\left|\\int_{x_2}^{x_3} f\\right|$.`, `Cộng giá trị tuyệt đối.`, [`$S = ${FX(v)}$.`], `Lỗi hay gặp: tính $\\int_{${p}}^{${s0}} f(x)dx = ${FX(qa(I1, I2))}$ rồi coi là diện tích.`)], `$S = ${FX(v)}$${oF ? " $\\approx " + oF.x + "$" : ""}.`) };
  });
  add(10, B13, "Tìm tham số để hai phần diện tích bằng nhau (hàm bậc ba)", SG(B13) + " (tính đối xứng của đồ thị bậc ba)", r => {
    const p = R(r, -3, 3), b = R(r, -9, 3 * p * p - 1), d2 = 3 * p * p - b, m = 2 * p ** 3 - b * p; if (d2 <= 0 || !okA(String(m))) return null; const w = Math.sqrt(d2);
    const ts = [pw(1, 3), pw(-3 * p, 2), pw(b, 1)], f = x => EV(ts, x) + m, M0 = Math.max(...[-0.6, -0.3, 0.3, 0.6].map(t => Math.abs(f(p + t * w * 1.6)))) * 1.3 + 0.5;
    const fig = PLOT({ x0: Math.min(0, p - w) - 0.6, x1: Math.max(0, p + w) + 0.6, y0: -M0, y1: M0, sh: [{ f, a: p - w, b: p + w }], fs: [{ f, a: p - w - 0.3, b: p + w + 0.3 }], xt: [p].filter(Boolean) });
    return { t: "num", q: `Cho hàm số $y = ${FL(ts)} + m$. Tìm $m$ để đồ thị cắt trục hoành tại ba điểm phân biệt và hình phẳng giới hạn bởi đồ thị với trục hoành gồm hai phần (phía trên và phía dưới trục hoành) có diện tích bằng nhau.`, a: String(m), fig,
      gy: `Đồ thị hàm bậc ba nhận điểm uốn (hoành độ $x = ${p}$) làm tâm đối xứng; hai phần bằng nhau khi tâm đối xứng nằm trên $Ox$.`, c: { k: "EQA", f: `${PY(ts)} + mm`, v: "mm" },
      lg: LG(`Dùng tính đối xứng tâm của đồ thị bậc ba.`, [S(`Tâm đối xứng $I(${p}; y_I)$ với $y_I = ${FX(qa(PV(ts, p), 0))} + m$.`, `Đồ thị $y = ax^{3} + bx^{2} + cx + d$ đối xứng qua điểm $I$ có hoành độ là nghiệm của $y'' = 0$.`, `$y'' = ${FL([pw(6, 1), pw(-6 * p, 0)])}$ bằng $0$ khi $x = ${p}$.`, [`$y(${p}) = ${FX(PV(ts, p))} + m$.`]),
        S(`Hai phần bằng nhau khi $y_I = 0$, tức $m = ${m}$.`, `Nếu $I \\in Ox$ thì phép đối xứng tâm $I$ biến phần trên $Ox$ thành phần dưới $Ox$ (diện tích bằng nhau); ngược lại thì $\\int_{x_1}^{x_3} f \\ne 0$.`, `Cho $y_I = 0$.`, [`$${FX(PV(ts, p))} + m = 0$ nên $m = ${m}$.`]),
        S(`Kiểm tra: nghiệm $x = ${p}$, $x = ${p} \\pm \\sqrt{${d2}}$ (ba nghiệm phân biệt).`, `Với $m = ${m}$: $y = (${XM(p)})^{3} - ${d2}(${XM(p)})$.`, `Đặt $X = x - ${PP(p)}$: $y = X^{3} - ${d2}X = X(X^{2} - ${d2})$.`, [`$X = 0$, $X = \\pm\\sqrt{${d2}}$; hàm lẻ theo $X$ nên $\\int_{-\\sqrt{${d2}}}^{\\sqrt{${d2}}} y\\,dX = 0$, hai phần bằng nhau.`])], `$m = ${m}$.`) };
  });
  add(10, B13, "Diện tích dưới parabol đi qua ba điểm cho trên hình", TNN + " (đọc đồ thị)", r => {
    const r1 = R(r, -3, 1), r2 = r1 + R(r, 2, 5), x3 = R(r, r1 + 1, r2 - 1), y3 = R(r, 1, 8) * P(r, [1, -1]), a = Q(-y3, (x3 - r1) * (r2 - x3)), v = qm(Q(Math.abs(a.p), a.q), Q((r2 - r1) ** 3, 6)); if (!okA(FA(v))) return null;
    const ts = [pw(a, 2), pw(qm(a, -(r1 + r2)), 1), pw(qm(a, r1 * r2), 0)], f = x => EV(ts, x), top = Math.abs(qn(a)) * (r2 - r1) ** 2 / 4;
    const fig = PLOT({ x0: Math.min(0, r1) - 0.7, x1: Math.max(0, r2) + 0.7, y0: y3 > 0 ? -top * 0.3 - 0.5 : -top * 1.3, y1: y3 > 0 ? top * 1.3 : top * 0.3 + 0.5, sh: [{ f, a: r1, b: r2 }], fs: [{ f }], pts: [{ x: r1, y: 0, l: "A", dy: y3 > 0 ? 14 : -6 }, { x: r2, y: 0, l: "B", dy: y3 > 0 ? 14 : -6 }, { x: x3, y: y3, l: "C" }], xt: [r1, x3, r2].filter(Boolean), yt: [y3], vl: [{ x: x3, y: y3 }] });
    return { t: "num", q: `Một parabol $y = ax^{2} + bx + c$ đi qua ba điểm $A(${r1}; 0)$, $B(${r2}; 0)$ và $C(${x3}; ${y3})$ (như hình). Tính diện tích hình phẳng giới hạn bởi parabol và trục hoành (ghi dạng phân số tối giản hoặc số nguyên).`, a: FA(v), fig, gy: `Parabol cắt $Ox$ tại $A$, $B$ nên $y = a(x - ${PP(r1)})(x - ${r2})$; dùng $C$ để tìm $a$.`,
      c: { k: "PARA3", pts: [[r1, 0], [r2, 0], [x3, y3]] },
      lg: LG(`Lập phương trình parabol từ hai giao điểm với $Ox$ và một điểm, rồi tính diện tích.`, [S(`$y = ${FX(a)}(${XM(r1)})(${XM(r2)})$.`, `Parabol cắt $Ox$ tại $x_1$, $x_2$: $y = a(x - x_1)(x - x_2)$.`, `Thay $C(${x3}; ${y3})$.`, [`$${y3} = a(${x3} - ${PP(r1)})(${x3} - ${r2}) = ${(x3 - r1) * (x3 - r2)}a$ nên $a = ${FX(a)}$.`]),
        S(`$S = \\left|${FX(a)}\\right|\\int_{${r1}}^{${r2}} (x - ${PP(r1)})(${r2} - x)dx = ${FX(v)}$.`, `$S = \\int_a^b |f(x)|dx$; $\\int_{x_1}^{x_2} (x - x_1)(x_2 - x)dx = \\dfrac{(x_2 - x_1)^{3}}{6}$.`, `Khoảng cách hai nghiệm $${r2 - r1}$.`, [`$\\dfrac{${(r2 - r1) ** 3}}{6}\\cdot ${FX(Q(Math.abs(a.p), a.q))} = ${FX(v)}$.`], `Kiểm tra lại: có thể khai triển $y = ${FL(ts)}$ rồi tính tích phân trực tiếp.`)], `$S = ${FX(v)}$.`) };
  });
  add(10, B13, "Diện tích giữa hai đồ thị $y = k\\sin x$ và $y = k\\cos x$", SG(B13), r => {
    const k = R(r, 1, 40), sh0 = R(r, -1, 1), v = 2 * Math.SQRT2 * k, o = AR(v); if (!o) return null; const a0 = Math.PI / 4 + sh0 * Math.PI, b0 = a0 + Math.PI;
    const lab = t => { const n = 1 + 4 * t; return n === 1 ? "\\dfrac{\\pi}{4}" : `\\dfrac{${n === -1 ? "-" : n}\\pi}{4}`; }, la = lab(sh0), lb = lab(sh0 + 1);
    const f = x => k * Math.sin(x), g = x => k * Math.cos(x), fig = PLOT({ x0: a0 - 0.6, x1: b0 + 0.6, y0: -k * 1.35, y1: k * 1.35, sh: [{ f, g, a: a0, b: b0 }], fs: [{ f }, { f: g, dash: 1 }], xt: [{ v: a0, l: PLAIN(la).replace(/\\pi/g, "π") }, { v: b0, l: PLAIN(lb).replace(/\\pi/g, "π") }] });
    return { t: "num", q: `Tính diện tích hình phẳng giới hạn bởi hai đồ thị $y = ${k === 1 ? "" : k}\\sin x$, $y = ${k === 1 ? "" : k}\\cos x$ và hai đường thẳng $x = ${la}$, $x = ${lb}$${RT(o)}.`, a: o.a, fig, gy: `Trên đoạn đó hiệu $\\sin x - \\cos x$ không đổi dấu; $\\sin x - \\cos x = \\sqrt{2}\\sin\\left(x - \\frac{\\pi}{4}\\right)$.`,
      c: { k: "N", e: `integrate(Abs(${k}*sin(x) - ${k}*cos(x)), (x, ${(1 + 4 * sh0)}*pi/4, ${(5 + 4 * sh0)}*pi/4))`, rd: o.d },
      lg: LG(`Hai cận là hai giao điểm liên tiếp; tích phân hiệu "trên trừ dưới".`, [S(`$S = ${k === 1 ? "" : k}\\left|\\int_{${la}}^{${lb}} (\\sin x - \\cos x)dx\\right|$.`, `$S = \\int_a^b |f - g|dx$; giữa hai giao điểm liên tiếp hiệu không đổi dấu.`, `$\\sin x = \\cos x$ tại $x = \\dfrac{\\pi}{4} + n\\pi$; cận đã cho là hai giao điểm liên tiếp.`, [`Trên $\\left(${la}; ${lb}\\right)$ đồ thị ${sh0 % 2 === 0 ? "$\\sin x$ nằm trên" : "$\\cos x$ nằm trên"}.`]),
        S(`$\\left[-\\cos x - \\sin x\\right]_{${la}}^{${lb}} = ${sh0 % 2 === 0 ? "" : "-"}2\\sqrt{2}$ nên $S = ${k === 1 ? "" : k}\\cdot 2\\sqrt{2} ${o.ap}$.`, `$\\int (\\sin x - \\cos x)dx = -\\cos x - \\sin x + C$.`, `Tại $x = \\dfrac{\\pi}{4} + n\\pi$: $\\sin x = \\cos x = \\pm\\dfrac{\\sqrt{2}}{2}$.`, [`$-\\cos x - \\sin x$ đổi từ $\\mp\\sqrt{2}$ sang $\\pm\\sqrt{2}$, hiệu có độ lớn $2\\sqrt{2}$.`, `$S = ${2 * k}\\sqrt{2} \\approx ${DX(v.toFixed(4))}$.`])], `$S \\approx ${o.x}$.`) };
  });
  add(10, B13, "Diện tích giữa $y = me^x$, $y = me^{-x}$ và đường thẳng $x = k$", SG(B13) + " ($e^{-x} = (\\frac{1}{e})^x$)", r => {
    const m = R(r, 1, 12), k = Q(R(r, 1, 9), P(r, [1, 2, 3])), kv = qn(k), v = m * (Math.exp(kv) + Math.exp(-kv) - 2), o = AR(v); if (!o || kv > 3) return null; const f = x => m * Math.exp(x), g = x => m * Math.exp(-x);
    const fig = PLOT({ x0: -0.8, x1: kv + 0.7, y0: -0.4, y1: f(kv) * 1.15, sh: [{ f, g, a: 0, b: kv }], fs: [{ f, b: kv + 0.3 }, { f: g }], xt: [{ v: kv, l: PLAIN(FX(k)) }], vl: [{ x: kv, y: f(kv) }] });
    return { t: "num", q: `Tính diện tích hình phẳng giới hạn bởi các đồ thị $y = ${m === 1 ? "" : m}e^{x}$, $y = ${m === 1 ? "" : m}e^{-x}$ và đường thẳng $x = ${FX(k)}$${RT(o)}.`, a: o.a, fig, gy: `Hai đồ thị cắt nhau tại $x = 0$; $\\int e^{-x}dx = -e^{-x} + C$ (vì $e^{-x} = \\left(\\frac{1}{e}\\right)^{x}$).`,
      c: { k: "N", e: `integrate(${m}*exp(x) - ${m}*exp(-x), (x, 0, ${k.p}/${k.q}))`, rd: o.d },
      lg: LG(`Tìm giao điểm, rồi tích phân hiệu trên đoạn $[0; ${FX(k)}]$.`, [S(`Giao điểm $x = 0$; trên $(0; ${FX(k)})$: $e^{x} > e^{-x}$.`, `$e^{x} = e^{-x} \\Leftrightarrow e^{2x} = 1 \\Leftrightarrow x = 0$.`, `So sánh hai hàm mũ khi $x > 0$.`, [`$e^{x} > 1 > e^{-x}$ khi $x > 0$.`]),
        S(`$\\int e^{-x}dx = -e^{-x} + C$.`, `$\\int a^{x}dx = \\dfrac{a^{x}}{\\ln a} + C$ với $a = \\dfrac{1}{e}$, $\\ln\\dfrac{1}{e} = -1$.`, `Viết $e^{-x} = \\left(\\dfrac{1}{e}\\right)^{x}$.`, [`$\\int \\left(\\dfrac{1}{e}\\right)^{x}dx = \\dfrac{(1/e)^{x}}{-1} + C = -e^{-x} + C$.`]),
        S(`$S = ${m === 1 ? "" : m}\\left[e^{x} + e^{-x}\\right]_0^{${FX(k)}} = ${m === 1 ? "" : m}\\left(e^{${FX(k)}} + e^{-${FX(k)}} - 2\\right) ${o.ap}$.`, `Newton – Leibniz.`, `Thay cận.`, [`$\\approx ${DX(v.toFixed(4))}$.`])], `$S \\approx ${o.x}$.`) };
  });
  add(10, B13, "Diện tích hình phẳng giới hạn bởi đồ thị hàm mũ, đường thẳng và trục hoành", SG(B13), r => {
    const a = R(r, 2, 7), c = R(r, 1, 2), d = R(r, 0, 8) / 2, ac = a ** c, Bx = ac + c, v = (ac - Math.pow(a, -d)) / Math.log(a) + ac * ac / 2, o = AR(v, P(r, [1, 2])) || AR(v); if (!o || Bx > 30) return null;
    const f = x => Math.pow(a, x), g = x => Bx - x, h = x => x <= c ? f(x) : g(x);
    const fig = PLOT({ x0: -d - 0.6, x1: Bx + 0.7, y0: -0.5, y1: ac * 1.25, sh: [{ f: h, a: -d, b: Bx }], fs: [{ f, b: c + 0.3 }, { f: g, a: c - 0.5 }], xt: [-d, c, Bx].filter(Boolean).map(v0 => ({ v: v0, l: DT(v0) })), pts: [{ x: c, y: ac, l: "M" }] });
    return { t: "num", q: `Tính diện tích hình phẳng giới hạn bởi đồ thị $y = ${a}^{x}$, đường thẳng $y = ${Bx} - x$, trục hoành${d ? ` và đường thẳng $x = -${DX(d)}$` : " và trục tung"}${RT(o)}.`, a: o.a, fig, gy: `Đồ thị $y = ${a}^{x}$ cắt đường thẳng tại $M(${c}; ${ac})$; đường thẳng cắt $Ox$ tại $x = ${Bx}$.`,
      c: { k: "N", e: `integrate(${a}**x, (x, -Rational(${2 * d},2), ${c})) + integrate(${Bx} - x, (x, ${c}, ${Bx}))`, rd: o.d },
      lg: LG(`Chia hình thành hai phần: dưới đồ thị hàm mũ và dưới đường thẳng.`, [S(`Giao điểm $M(${c}; ${ac})$; đường thẳng cắt $Ox$ tại $x = ${Bx}$.`, `Hàm $y = ${a}^{x}$ đồng biến, $y = ${Bx} - x$ nghịch biến nên chúng cắt nhau tại nhiều nhất một điểm.`, `Thử $x = ${c}$: $${a}^{${c}} = ${ac} = ${Bx} - ${c}$.`, [`Nghiệm duy nhất $x = ${c}$.`]),
        S(`$S_1 = \\int_{${d ? "-" + DX(d) : 0}}^{${c}} ${a}^{x}dx = \\dfrac{${ac} - ${a}^{${d ? "-" + DX(d) : 0}}}{\\ln ${a}}$; $S_2 = \\dfrac{${ac}^{2}}{2}$.`, `$\\int a^{x}dx = \\dfrac{a^{x}}{\\ln a} + C$; phần dưới đường thẳng là tam giác vuông.`, `Tam giác có hai cạnh góc vuông $${Bx} - ${c} = ${ac}$ và $${ac}$.`, [`$S_1 \\approx ${DX(((ac - Math.pow(a, -d)) / Math.log(a)).toFixed(4))}$.`, `$S_2 = ${DX(ac * ac / 2)}$.`]),
        S(`$S = S_1 + S_2 ${o.ap}$.`, `Cộng.`, `Cộng hai phần.`, [`$\\approx ${DX(v.toFixed(4))}$.`])], `$S \\approx ${o.x}$.`) };
  });
  add(10, B13, "Diện tích giữa đồ thị $y = k|x^2 - a^2|$ và đường thẳng $y = ka^2$", SG(B13), r => {
    const a = R(r, 1, 5), k = R(r, 1, 6), c0 = R(r, -3, 3), v = 8 * k * a ** 3 * (Math.SQRT2 - 1) / 3, o = AR(v); if (!o) return null; const f = x => k * Math.abs(x * x - a * a) + c0, g = () => k * a * a + c0, w = a * Math.SQRT2;
    const fig = PLOT({ x0: -w - 0.7, x1: w + 0.7, y0: Math.min(0, c0) - 0.6, y1: (k * a * a + c0) * 1.35 + 0.5, sh: [{ f: g, g: f, a: -w, b: w }], fs: [{ f, a: -w - 0.3, b: w + 0.3 }, { f: g }], xt: [-a, a] });
    return { t: "num", q: `Tính diện tích hình phẳng giới hạn bởi đồ thị $y = ${k === 1 ? "" : k}|x^{2} - ${a * a}|${c0 ? (c0 > 0 ? " + " : " - ") + Math.abs(c0) : ""}$ và đường thẳng $y = ${k * a * a + c0}$${RT(o)}.`, a: o.a, fig, gy: `Giao điểm $x = 0$ và $x = \\pm ${a}\\sqrt{2}$; tách đoạn tại $x = \\pm ${a}$.`,
      c: { k: "N", e: `integrate(Abs(${k * a * a + c0} - (${k}*Abs(x**2 - ${a * a}) + (${c0}))), (x, -${a}*sqrt(2), ${a}*sqrt(2)))`, rd: o.d },
      lg: LG(`Hình đối xứng qua $Oy$; tính trên $[0; ${a}\\sqrt{2}]$ rồi nhân đôi, tách tại $x = ${a}$.`, [S(`Giao điểm: $x = 0$, $x = \\pm ${a}\\sqrt{2}$.`, `Giải $|x^{2} - ${a * a}| = ${a * a}$.`, `${c0 ? `Trừ $${c0}$ và ` : ""}chia hai vế cho $${k}$.`, [`$x^{2} - ${a * a} = ${a * a}$ hoặc $x^{2} - ${a * a} = -${a * a}$.`, `$x = \\pm ${a}\\sqrt{2}$ hoặc $x = 0$.`]),
        S(`Trên $[0; ${a}]$: hiệu $= ${k === 1 ? "" : k}x^{2}$; trên $[${a}; ${a}\\sqrt{2}]$: hiệu $= ${k === 1 ? "" : k}(${2 * a * a} - x^{2})$.`, `Bỏ trị tuyệt đối theo dấu $x^{2} - ${a * a}$.`, `Lấy đường thẳng trừ đồ thị.`, [`$x \\in [0; ${a}]$: $${k * a * a} - ${k}(${a * a} - x^{2}) = ${k}x^{2}$.`, `$x \\in [${a}; ${a}\\sqrt{2}]$: $${k * a * a} - ${k}(x^{2} - ${a * a}) = ${k}(${2 * a * a} - x^{2})$.`]),
        S(`$S = 2\\left[\\dfrac{${k}\\cdot ${a ** 3}}{3} + ${k}\\left(\\dfrac{${4 * a ** 3}\\sqrt{2}}{3} - \\dfrac{${5 * a ** 3}}{3}\\right)\\right] = \\dfrac{${8 * k * a ** 3}(\\sqrt{2} - 1)}{3} ${o.ap}$.`, `$\\int x^{2}dx = \\dfrac{x^{3}}{3}$; $\\int (c - x^{2})dx = cx - \\dfrac{x^{3}}{3}$.`, `Thay cận; $(${a}\\sqrt{2})^{3} = ${2 * a ** 3}\\sqrt{2}$.`, [`$\\approx ${DX(v.toFixed(4))}$.`])], `$S \\approx ${o.x}$.`) };
  });
  add(10, B12, "Giá trị lớn nhất của hàm số khi biết đạo hàm", SG(B12) + " (tích phân và cực trị)", r => {
    const p = R(r, 1, 3), q = p + R(r, 1, 3), L = q + R(r, 1, 3), k = P(r, [3, 6]), c0 = R(r, -9, 9), ts = [pw(k, 2), pw(-k * (p + q), 1), pw(k * p * q, 0)], A = ANTI(ts), fp = qa(PV(A, p), c0), fL = qa(PV(A, L), c0), mx = qn(fp) >= qn(fL) ? fp : fL; if (!okA(FA(mx))) return null;
    return { t: "num", q: `Cho hàm số $f(x)$ có $f'(x) = ${k}(x - ${p})(x - ${q})$ và $f(0) = ${c0}$. Tìm giá trị lớn nhất của $f(x)$ trên đoạn $[0; ${L}]$ (ghi dạng phân số tối giản hoặc số nguyên).`, a: FA(mx), gy: `$f$ đạt cực đại tại $x = ${p}$; so sánh $f(${p})$ với $f(${L})$. Dùng $f(b) = f(0) + \\int_0^{b} f'(x)dx$.`,
      c: { k: "MAX", e: `${c0} + integrate(${PY(ts).replace(/\bx\b/g, "t")}, (t, 0, x))`, lo: 0, hi: L },
      lg: LG(`Tìm $f(x)$ qua tích phân của $f'$, lập bảng biến thiên trên $[0; ${L}]$.`, [S(`$f(x) = ${FL(A)} + ${PP(c0)}$.`, `$f(x) = f(0) + \\int_0^{x} f'(t)dt$.`, `$f'(x) = ${FL(ts)}$; nguyên hàm từng hạng tử.`, [`$f(x) = ${FL(A.concat([pw(c0, 0)]))}$.`]),
        S(`$f$ tăng trên $[0; ${p}]$, giảm trên $[${p}; ${q}]$, tăng trên $[${q}; ${L}]$.`, `Xét dấu $f'(x) = ${k}(x - ${p})(x - ${q})$.`, `$f' > 0$ ngoài khoảng $(${p}; ${q})$, $f' < 0$ trong khoảng đó.`, [`Giá trị lớn nhất là $\\max\\{f(${p}); f(${L})\\}$.`]),
        S(`$f(${p}) = ${FX(fp)}$, $f(${L}) = ${FX(fL)}$; $\\max = ${FX(mx)}$.`, `Thay số.`, `Tính $f$ tại hai điểm.`, [`$f(${p}) = ${FX(fp)}$.`, `$f(${L}) = ${FX(fL)}$.`])], `Giá trị lớn nhất bằng $${FX(mx)}$.`) };
  });
  add(10, B11, "Sản lượng làm chi phí trung bình nhỏ nhất", SG(B11) + " (ứng dụng kinh tế)", r => {
    const b = R(r, 1, 5), x0 = R(r, 5, 40), F = b * x0 * x0, a = R(r, 5, 60); if (F > 9000) return null;
    return { t: "num", q: `Chi phí cận biên của một xưởng khi sản xuất $x$ sản phẩm là $C'(x) = ${a} + ${2 * b}x$ (nghìn đồng/sản phẩm) và chi phí cố định $C(0) = ${NN(F)}$ (nghìn đồng). Hỏi sản xuất bao nhiêu sản phẩm thì chi phí trung bình mỗi sản phẩm $\\dfrac{C(x)}{x}$ nhỏ nhất?`, a: String(x0), gy: `$C(x) = ${NN(F)} + ${a}x + ${b === 1 ? "" : b}x^{2}$; xét $g(x) = \\dfrac{C(x)}{x}$ trên $(0; +\\infty)$.`,
      c: { k: "MAX", e: `(${F} + integrate(${a} + ${2 * b}*t, (t, 0, x)))/x`, lo: 1, hi: 10 * x0, kind: "min", ret: "arg" },
      lg: LG(`Tìm $C(x)$ từ $C'(x)$, rồi khảo sát chi phí trung bình.`, [S(`$C(x) = ${b === 1 ? "" : b}x^{2} + ${a}x + ${NN(F)}$.`, `$C(x) = C(0) + \\int_0^{x} C'(t)dt$.`, `Nguyên hàm $${a}x + ${b}x^{2}$, cộng chi phí cố định.`, [`$C(x) = ${NN(F)} + ${a}x + ${b}x^{2}$.`]),
        S(`$g(x) = ${b === 1 ? "" : b}x + ${a} + \\dfrac{${NN(F)}}{x}$, $g'(x) = ${b} - \\dfrac{${NN(F)}}{x^{2}} = 0 \\Leftrightarrow x = ${x0}$.`, `Đạo hàm: $\\left(\\dfrac{1}{x}\\right)' = -\\dfrac{1}{x^{2}}$; $g'$ đổi dấu từ $-$ sang $+$ là cực tiểu.`, `Giải $x^{2} = \\dfrac{${NN(F)}}{${b}} = ${x0 * x0}$, $x > 0$.`, [`$x = ${x0}$; $g'(x) < 0$ khi $x < ${x0}$, $g'(x) > 0$ khi $x > ${x0}$.`])], `Sản xuất $${x0}$ sản phẩm.`) };
  });
  add(10, B12, "Tìm $m$ để $\\int_a^b (f(x) - m)^2dx$ nhỏ nhất", SG(B12) + " (giá trị trung bình của hàm số)", r => {
    const a = R(r, 0, 2), b = a + R(r, 1, 3), ts = [pw(R(r, 1, 3) * 3 * P(r, [1, -1]), 2), pw(R(r, -4, 4) * 2, 1), pw(R(r, -5, 5), 0)], mean = qd(qs(PV(ANTI(ts), b), PV(ANTI(ts), a)), b - a); if (!okA(FA(mean))) return null;
    return { t: "num", q: `Cho $f(x) = ${FL(ts)}$. Tìm số thực $m$ để $I(m) = \\int_{${a}}^{${b}} \\left(f(x) - m\\right)^{2}dx$ đạt giá trị nhỏ nhất (ghi dạng phân số tối giản hoặc số nguyên).`, a: FA(mean), gy: `$I(m) = \\int f^{2} - 2m\\int f + m^{2}(b - a)$ là tam thức bậc hai theo $m$.`,
      c: { k: "MAX", e: `integrate((${PY(ts).replace(/\bx\b/g, "t")} - x)**2, (t, ${a}, ${b}))`, lo: -500, hi: 500, kind: "min", ret: "arg" },
      lg: LG(`Khai triển bình phương: $I(m)$ là tam thức bậc hai theo $m$, đạt nhỏ nhất tại đỉnh.`, [S(`$I(m) = ${b - a}m^{2} - 2m\\int_{${a}}^{${b}} f(x)dx + \\int_{${a}}^{${b}} f^{2}(x)dx$.`, `$(f - m)^{2} = f^{2} - 2mf + m^{2}$; tính chất tuyến tính của tích phân ($m$ là hằng số).`, `Đưa $m$, $m^{2}$ ra ngoài dấu tích phân.`, [`$\\int_{${a}}^{${b}} m^{2}dx = ${b - a}m^{2}$.`]),
        S(`$m = \\dfrac{1}{${b - a}}\\int_{${a}}^{${b}} f(x)dx$.`, `Tam thức $Am^{2} + Bm + C$ ($A > 0$) nhỏ nhất tại $m = -\\dfrac{B}{2A}$.`, `$A = ${b - a}$, $B = -2\\int f$.`, [`$m = \\dfrac{2\\int f}{2\\cdot ${b - a}}$ (giá trị trung bình của $f$ trên đoạn).`]),
        S(`$\\int_{${a}}^{${b}} f = ${FX(qs(PV(ANTI(ts), b), PV(ANTI(ts), a)))}$ nên $m = ${FX(mean)}$.`, `Newton – Leibniz với $F(x) = ${FL(ANTI(ts))}$.`, `Thay cận rồi chia cho $${b - a}$.`, [`$F(${b}) - F(${a}) = ${FX(qs(PV(ANTI(ts), b), PV(ANTI(ts), a)))}$.`, `$m = ${FX(mean)}$.`])], `$m = ${FX(mean)}$.`) };
  });
  add(10, B12, "Đọc đồ thị đạo hàm (parabol) để tính giá trị hàm số", TNN + " (đọc đồ thị $y = f'(x)$)", r => {
    const p = R(r, -2, 1), q = p + R(r, 2, 4), Y = R(r, 1, 4) * P(r, [1, -1]) * 3, a = Q(-4 * Y, (q - p) ** 2), ts = [pw(a, 2), pw(qm(a, -(p + q)), 1), pw(qm(a, p * q), 0)], c0 = R(r, -6, 6), X = q + R(r, 0, 1), v = qa(qs(PV(ANTI(ts), X), PV(ANTI(ts), 0)), c0); if (!okA(FA(v))) return null;
    const f = x => EV(ts, x), xm = (p + q) / 2, top = Math.abs(Y);
    const fig = PLOT({ x0: Math.min(0, p) - 0.7, x1: X + 0.7, y0: Y > 0 ? -top * 0.6 - 1 : -top * 1.3, y1: Y > 0 ? top * 1.3 : top * 0.6 + 1, fs: [{ f, lab: "y = f'(x)", lx: X + 0.2, dx: -54, dy: Y > 0 ? 12 : -6 }], pts: [{ x: p, y: 0 }, { x: q, y: 0 }, { x: xm, y: Y }], xt: [p, q, X, { v: xm, l: DT(xm) }].filter((t, i, arr) => (typeof t === "object" ? t.v : t) !== 0), yt: [Y], vl: [{ x: xm, y: Y }], hl: [{ x: xm, y: Y }] });
    return { t: "num", q: `Cho hàm số $f(x)$ có đồ thị $y = f'(x)$ là parabol như hình (cắt trục hoành tại $x = ${p}$, $x = ${q}$ và có đỉnh $(${DX(xm)}; ${Y})$). Biết $f(0) = ${c0}$, tính $f(${X})$ (ghi dạng phân số tối giản hoặc số nguyên).`, a: FA(v), fig,
      gy: `Lập $f'(x) = a(x - ${PP(p)})(x - ${q})$ từ hình, rồi $f(${X}) = f(0) + \\int_0^{${X}} f'(x)dx$.`, c: { k: "PARA3", pts: [[p, 0], [q, 0], [xm, Y]], mode: "int", lo: 0, hi: X, add: c0 },
      lg: LG(`Lập phương trình của $f'$ từ đồ thị, rồi dùng $f(b) - f(a) = \\int_a^b f'(x)dx$.`, [S(`$f'(x) = ${FL(ts)}$.`, `Parabol cắt $Ox$ tại $x_1$, $x_2$: $y = a(x - x_1)(x - x_2)$.`, `Thay đỉnh $(${DX(xm)}; ${Y})$.`, [`$${Y} = a(${DX(xm)} - ${PP(p)})(${DX(xm)} - ${q}) = -${DX((q - p) ** 2 / 4)}a$ nên $a = ${FX(a)}$.`]),
        S(`$\\int_0^{${X}} f'(x)dx = ${FX(qs(PV(ANTI(ts), X), PV(ANTI(ts), 0)))}$.`, `Newton – Leibniz với nguyên hàm $${FL(ANTI(ts))}$.`, `Thay cận $${X}$ và $0$.`, [`Kết quả $${FX(qs(PV(ANTI(ts), X), PV(ANTI(ts), 0)))}$.`]),
        S(`$f(${X}) = ${c0} + ${FXp(qs(PV(ANTI(ts), X), PV(ANTI(ts), 0)))} = ${FX(v)}$.`, `$f(b) = f(a) + \\int_a^b f'(x)dx$.`, `Cộng $f(0)$.`, [`$= ${FX(v)}$.`])], `$f(${X}) = ${FX(v)}$.`) };
  });
  add(10, B12, "Quãng đường khi đồ thị vận tốc gồm đoạn thẳng và cung parabol", TNN + " (đồ thị vận tốc)", r => {
    const t1 = R(r, 1, 3), v1 = R(r, 2, 6) * 2, t2 = t1 + R(r, 2, 4), vm = v1 + R(r, 1, 4) * 2, tv = (t1 + t2) / 2;
    // [0; t1]: đoạn thẳng từ (0; 0) đến (t1; v1); [t1; t2]: parabol qua (t1; v1), (t2; v1), đỉnh (tv; vm)
    const s1 = v1 * t1 / 2, s2 = v1 * (t2 - t1) + 2 * (vm - v1) * (t2 - t1) / 3, s = s1 + s2, o = AR(s, 1) || AR(s); if (!o) return null; const k = (vm - v1) / ((t2 - t1) / 2) ** 2;
    const f = x => x <= t1 ? v1 * x / t1 : vm - k * (x - tv) ** 2;
    const fig = PLOT({ x0: -0.4, x1: t2 + 0.7, y0: -vm * 0.1, y1: vm * 1.25, sh: [{ f, a: 0, b: t2 }], fs: [{ f, a: 0, b: t2 }], xl: "t", yl: "v", xt: [t1, { v: tv, l: DT(tv) }, t2], yt: [v1, vm], vl: [{ x: t1, y: v1 }, { x: t2, y: v1 }, { x: tv, y: vm }], hl: [{ x: tv, y: vm }], pts: [{ x: tv, y: vm, l: "I" }] });
    return { t: "num", q: `Một vật chuyển động có vận tốc $v$ (m/s) theo thời gian $t$ (s) như hình: trên $[0; ${t1}]$ là đoạn thẳng từ gốc toạ độ đến điểm $(${t1}; ${v1})$; trên $[${t1}; ${t2}]$ là cung parabol có đỉnh $I(${DX(tv)}; ${vm})$ đi qua $(${t1}; ${v1})$ và $(${t2}; ${v1})$. Tính quãng đường vật đi được trong $${t2}$ giây${RT(o)}.`, a: o.a, fig,
      gy: `Quãng đường $= $ diện tích tam giác $+ \\int_{${t1}}^{${t2}} v(t)dt$ (phần parabol).`, c: { k: "N", e: `integrate(${v1}*x/${t1}, (x, 0, ${t1})) + integrate(${vm} - ${k}*(x - Rational(${t1 + t2},2))**2, (x, ${t1}, ${t2}))`, rd: o.d },
      lg: LG(`Tách thành hai phần theo hai công thức của vận tốc (tính chất cộng đoạn).`, [S(`$s_1 = \\dfrac{1}{2}\\cdot ${t1}\\cdot ${v1} = ${DX(s1)}$ m.`, `$\\int_0^{${t1}} \\dfrac{${v1}}{${t1}}t\\,dt$ là diện tích tam giác.`, `Đoạn thẳng qua gốc: $v = \\dfrac{${v1}}{${t1}}t$.`, [`$s_1 = ${DX(s1)}$.`]),
        S(`$v(t) = ${vm} - ${DX(k)}(t - ${DX(tv)})^{2}$ trên $[${t1}; ${t2}]$.`, `Parabol đỉnh $(t_0; v_0)$: $v = a(t - t_0)^{2} + v_0$; thay điểm $(${t1}; ${v1})$.`, `$${v1} = a(${t1} - ${DX(tv)})^{2} + ${vm}$.`, [`$a = -\\dfrac{${vm - v1}}{${DX(((t2 - t1) / 2) ** 2)}} = -${DX(k)}$.`]),
        S(`$s_2 = \\int_{${t1}}^{${t2}} v(t)dt = ${DX(cl(s2))}$ m; $s = s_1 + s_2 ${o.ap}$ m.`, `$\\int_{t_0 - h}^{t_0 + h} [v_0 - k(t - t_0)^{2}]dt = 2v_0h - \\dfrac{2kh^{3}}{3}$.`, `$h = ${DX((t2 - t1) / 2)}$.`, [`$s_2 = 2\\cdot ${vm}\\cdot ${DX((t2 - t1) / 2)} - \\dfrac{2\\cdot ${DX(k)}\\cdot ${DX(((t2 - t1) / 2) ** 3)}}{3} = ${DX(cl(s2))}$.`, `$s \\approx ${DX(s.toFixed(4))}$.`])], `$s \\approx ${o.x}$ m.`) };
  });
  add(10, B11, "Tìm hệ số để $(ax^2 + bx + c)e^x$ là nguyên hàm của $(x^2 + px + q)e^x$", SG(B11) + " (đạo hàm của tích)", r => {
    const p = R(r, -6, 6), q = R(r, -9, 9), a = 1, b = p - 2, c = q - p + 2, tg = R(r, 0, 2), v = [a + b + c, a * b * c, a - b + c][tg], tt = ["a + b + c", "abc", "a - b + c"][tg]; if (!okA(String(v))) return null;
    return { t: "num", q: `Biết $F(x) = (ax^{2} + bx + c)e^{x}$ là một nguyên hàm của $f(x) = (${FL([pw(1, 2), pw(p, 1), pw(q, 0)])})e^{x}$. Tính $${tt}$.`, a: String(v), gy: `$F'(x) = [ax^{2} + (2a + b)x + (b + c)]e^{x}$.`,
      c: { k: "IDENT", F: "(a*x**2 + b*x + c)*exp(x)", f: `(x**2 + (${p})*x + (${q}))*exp(x)`, vars: ["a", "b", "c"], target: ["a + b + c", "a*b*c", "a - b + c"][tg] },
      lg: LG(`Đồng nhất hệ số của $F'(x)$ với $f(x)$.`, [S(`$F'(x) = [ax^{2} + (2a + b)x + (b + c)]e^{x}$.`, `$(uv)' = u'v + uv'$ với $u = ax^{2} + bx + c$, $v = e^{x}$.`, `$u' = 2ax + b$.`, [`$F'(x) = (2ax + b)e^{x} + (ax^{2} + bx + c)e^{x}$.`]),
        S(`$a = 1$, $b = ${b}$, $c = ${c}$.`, `Hai đa thức bằng nhau khi các hệ số tương ứng bằng nhau.`, `So sánh với $x^{2} + ${PP(p)}x + ${PP(q)}$.`, [`$a = 1$.`, `$2a + b = ${p}$ nên $b = ${b}$.`, `$b + c = ${q}$ nên $c = ${c}$.`]), S(`$${tt} = ${v}$.`, `Thay số.`, `Tính.`, [`$= ${v}$.`])], `$${tt} = ${v}$.`) };
  });
  add(10, B13, "Sai lầm khi tính thể tích khối tròn xoay giữa parabol và dây cung (đúng/sai)", TND, r => {
    const p = R(r, -4, -1), q = R(r, 1, 4), mq = P(r, [Q(1), Q(2), Q(3), Q(1, 2)]), mm = qn(mq), k = qm(mq, p + q), m = qm(mq, -p * q), f = x => mm * x * x, g = x => qn(k) * x + qn(m), right = Math.PI * NINT(x => g(x) ** 2 - f(x) ** 2, p, q, 2000), wrong = Math.PI * NINT(x => (g(x) - f(x)) ** 2, p, q, 2000), useW = P(r, [true, false]), cv = useW ? wrong : right, o = AR(cv, P(r, [1, 0])) || AR(cv); if (!o) return null; if (rnd(wrong, o.d) === rnd(right, o.d)) return null;
    const fig = PLOT({ x0: p - 0.7, x1: q + 0.7, y0: -mm * Math.max(p * p, q * q) * 1.2, y1: mm * Math.max(p * p, q * q) * 1.2, H: 230, sh: [{ f: g, g: f, a: p, b: q }], fs: [{ f }, { f: g }], rot: { f: g, a: p, b: q }, xt: [p, q] });
    return { t: "tf", q: `Cho hình phẳng giới hạn bởi parabol $y = ${FL([pw(mq, 2)])}$ và đường thẳng $y = ${FL([pw(k, 1), pw(m, 0)])}$. Khẳng định: "Thể tích khối tròn xoay tạo thành khi quay hình phẳng đó quanh trục $Ox$ xấp xỉ $${o.x}$ (làm tròn đến ${o.t})."`, a: !useW, fig,
      gy: `Cả hai đồ thị nằm phía trên $Ox$ trên $[${p}; ${q}]$: $V = \\pi\\int (g^{2} - f^{2})dx$, không phải $\\pi\\int (g - f)^{2}dx$.`, c: { k: "N", e: `pi*integrate((${k.p}*x/${k.q} + Rational(${m.p},${m.q}))**2 - (${mq.p}*x**2/${mq.q})**2, (x, ${p}, ${q}))`, v: o.a, rd: o.d },
      lg: LG(`Tính đúng thể tích bằng công thức khối vành khăn rồi so sánh với khẳng định.`, [S(`Giao điểm $x = ${p}$, $x = ${q}$.`, `Giải $${FL([pw(mq, 2)])} = ${FL([pw(k, 1), pw(m, 0)])}$.`, `$${CO(mq)}(x - ${PP(p)})(x - ${q}) = 0$.`, [`$x = ${p}$, $x = ${q}$.`]),
        S(`$V = \\pi\\int_{${p}}^{${q}} \\left[(${FL([pw(k, 1), pw(m, 0)])})^{2} - (${FL([pw(mq, 2)])})^{2}\\right]dx \\approx ${DX(right.toFixed(3))}$.`, `$V = \\pi\\int_a^b [g^{2}(x) - f^{2}(x)]dx$ khi $g \\ge f \\ge 0$.`, `Trên $[${p}; ${q}]$: đường thẳng nằm trên parabol và cả hai không âm.`, [`Tính tích phân (khai triển bình phương, nguyên hàm luỹ thừa) được $\\approx ${DX(right.toFixed(3))}$.`, `Còn $\\pi\\int (g - f)^{2}dx \\approx ${DX(wrong.toFixed(3))}$ là cách tính sai.`])], `Khẳng định ${useW ? "Sai" : "Đúng"}.`) };
  });
  add(10, B13, "Chiều cao mực nước trong bình dạng parabol", TNN + " (bài toán thực tế)", r => {
    const k = P(r, [1, 2, 4, 5, 8, 10]), V0 = R(r, 2, 30) * 50, h = Math.sqrt(2 * k * V0 / Math.PI), o = AR(h, 1); if (!o || h > 60) return null;
    return { t: "num", q: `Một chiếc bình (đơn vị cm) có dạng khối tròn xoay sinh ra khi quay đồ thị $y = \\sqrt{\\dfrac{x}{${k}}}$ quanh trục $Ox$ (đáy bình là điểm $O$, trục bình là $Ox$). Đổ vào bình $${V0}$ cm³ nước thì mực nước cao bao nhiêu cm (tính theo trục $Ox$)${RT(o)}?`, a: o.a, gy: `Thể tích nước khi mực nước cao $h$: $V(h) = \\pi\\int_0^{h} \\dfrac{x}{${k}}dx = \\dfrac{\\pi h^{2}}{${2 * k}}$.`,
      c: { k: "SOL", eq: `pi*integrate(x/${k}, (x, 0, hh)) - ${V0}`, v: "hh", lo: 0.001, hi: 200, rd: 1 },
      lg: LG(`Lập hàm thể tích theo chiều cao mực nước rồi giải phương trình.`, [S(`$V(h) = \\dfrac{\\pi h^{2}}{${2 * k}}$.`, `$V = \\pi\\int_0^{h} f^{2}(x)dx$ với $f^{2}(x) = \\dfrac{x}{${k}}$.`, `$\\int_0^{h} \\dfrac{x}{${k}}dx = \\dfrac{h^{2}}{${2 * k}}$.`, [`$V(h) = \\dfrac{\\pi h^{2}}{${2 * k}}$.`]),
        S(`$h = \\sqrt{\\dfrac{${2 * k * V0}}{\\pi}} ${o.ap}$ cm.`, `Giải $\\dfrac{\\pi h^{2}}{${2 * k}} = ${V0}$ với $h > 0$.`, `$h^{2} = \\dfrac{${2 * k}\\cdot ${V0}}{\\pi}$.`, [`$h \\approx ${DX(h.toFixed(4))}$.`])], `$h \\approx ${o.x}$ cm.`) };
  });
  add(10, B13, "Thể tích vật thể có đáy là tam giác, mặt cắt là nửa hình tròn", SG(B13), r => {
    const m = R(r, 1, 9), c = R(r, 2, 16), v = Math.PI * m * m * c ** 3 / 24, o = AR(v, 1) || AR(v); if (!o) return null;
    return { t: "num", q: `Một vật thể có đáy là tam giác giới hạn bởi đường thẳng $y = ${m === 1 ? "" : m}x$, trục $Ox$ và đường thẳng $x = ${c}$. Cắt vật thể bởi mặt phẳng vuông góc với $Ox$ tại điểm có hoành độ $x$ ($0 \\le x \\le ${c}$) được mặt cắt là nửa hình tròn có đường kính nằm trên đáy (đường kính bằng $${m === 1 ? "" : m}x$). Tính thể tích vật thể${RT(o)}.`, a: o.a, fig: SLICE({ a: 0, b: c }),
      gy: `Nửa hình tròn đường kính $d$ có diện tích $\\dfrac{\\pi d^{2}}{8}$.`, c: { k: "N", e: `integrate(pi*(${m}*x)**2/8, (x, 0, ${c}))`, rd: o.d },
      lg: LG(`Tính $S(x)$ rồi tích phân.`, [S(`$S(x) = \\dfrac{\\pi(${m}x)^{2}}{8} = \\dfrac{${m * m === 1 ? "" : m * m}\\pi x^{2}}{8}$.`, `Nửa hình tròn bán kính $\\dfrac{d}{2}$: $S = \\dfrac{1}{2}\\pi\\left(\\dfrac{d}{2}\\right)^{2} = \\dfrac{\\pi d^{2}}{8}$.`, `$d = ${m}x$.`, [`$S(x) = \\dfrac{${m * m}\\pi x^{2}}{8}$.`]),
        S(`$V = \\int_0^{${c}} \\dfrac{${m * m}\\pi x^{2}}{8}dx = \\dfrac{${m * m}\\pi\\cdot ${NN(c ** 3)}}{24} ${o.ap}$.`, `$V = \\int_a^b S(x)dx$; $\\int x^{2}dx = \\dfrac{x^{3}}{3}$.`, `Thay cận.`, [`$\\approx ${DX(v.toFixed(4))}$.`])], `$V \\approx ${o.x}$.`) };
  });
  add(10, B12, "Thời gian bơm đầy bể khi lưu lượng tăng theo căn bậc hai", SG(B12) + " (bài toán thực tế)", r => {
    const a = R(r, 1, 12) * 3, V = R(r, 2, 60) * 100, T = Math.pow(3 * V / (2 * a), 2 / 3), o = AR(T, 1); if (!o) return null;
    return { t: "num", q: `Nước được bơm vào một bể rỗng với lưu lượng $r(t) = ${a}\\sqrt{t}$ (lít/phút), $t$ tính bằng phút. Bể chứa được $${NN(V)}$ lít. Sau bao nhiêu phút thì bể đầy${RT(o)}?`, a: o.a, gy: `Lượng nước sau $T$ phút: $\\int_0^{T} ${a}\\sqrt{t}\\,dt = ${2 * a / 3}T\\sqrt{T}$.`,
      c: { k: "SOL", eq: `integrate(${a}*sqrt(x), (x, 0, TT)) - ${V}`, v: "TT", lo: 0.001, hi: 5000, rd: 1 },
      lg: LG(`Lập phương trình "lượng nước bơm vào bằng dung tích bể".`, [S(`$\\int_0^{T} ${a}\\sqrt{t}dt = ${2 * a / 3}T\\sqrt{T}$.`, `$\\int \\sqrt{t}\\,dt = \\dfrac{2}{3}t\\sqrt{t} + C$.`, `Thay cận $T$ và $0$.`, [`$${a}\\cdot\\dfrac{2}{3}T\\sqrt{T} = ${2 * a / 3}T\\sqrt{T}$.`]),
        S(`$T^{\\frac{3}{2}} = \\dfrac{${NN(V)}}{${2 * a / 3}}$ nên $T = \\left(\\dfrac{${NN(V)}}{${2 * a / 3}}\\right)^{\\frac{2}{3}} ${o.ap}$.`, `Giải phương trình $T^{\\frac{3}{2}} = A$: $T = A^{\\frac{2}{3}}$.`, `Chia hai vế cho $${2 * a / 3}$.`, [`$\\approx ${DX(T.toFixed(4))}$.`])], `Sau khoảng $${o.x}$ phút.`) };
  });
  add(10, B13, "Thể tích vật thể có đáy giới hạn bởi hai nhánh parabol", SG(B13), r => {
    const a = R(r, 1, 6), h = R(r, 1, 8), w = R(r, 0, 2), T = [{ n: "hình vuông", k: 4, kt: "4a^{2}x", py: "4" }, { n: "tam giác đều", k: Math.sqrt(3), kt: "\\sqrt{3}a^{2}x", py: "sqrt(3)" }, { n: "nửa hình tròn", k: Math.PI / 2, kt: "\\dfrac{\\pi}{2}a^{2}x", py: "pi/2" }][w];
    const v = T.k * a * a * h * h / 2, o = AR(v); if (!o) return null;
    return { t: "num", q: `Một vật thể có đáy là hình phẳng giới hạn bởi hai đường $y = ${a === 1 ? "" : a}\\sqrt{x}$, $y = -${a === 1 ? "" : a}\\sqrt{x}$ và đường thẳng $x = ${h}$. Mặt cắt vuông góc với $Ox$ tại $x$ ($0 \\le x \\le ${h}$) là ${T.n} có ${w === 2 ? "đường kính" : "cạnh"} là đoạn thẳng nối hai điểm trên hai đường đó. Tính thể tích vật thể${RT(o)}.`, a: o.a, fig: SLICE({ a: 0, b: h }),
      gy: `Đoạn nối dài $2${a === 1 ? "" : a}\\sqrt{x}$.`, c: { k: "N", e: `integrate(${T.py}*${a * a}*x, (x, 0, ${h}))`, rd: o.d },
      lg: LG(`Tính $S(x)$ theo độ dài đoạn $2a\\sqrt{x}$ rồi tích phân.`, [S(`$S(x) = ${T.kt.replace(/a\^\{2\}/, a * a === 1 ? "" : a * a)}$.`, w === 0 ? `Hình vuông cạnh $u$: $u^{2}$.` : w === 1 ? `Tam giác đều cạnh $u$: $\\dfrac{\\sqrt{3}}{4}u^{2}$.` : `Nửa hình tròn đường kính $u$: $\\dfrac{\\pi u^{2}}{8}$.`, `$u = 2\\cdot ${a}\\sqrt{x}$, $u^{2} = ${4 * a * a}x$.`, [`$S(x) = ${T.kt.replace(/a\^\{2\}/, a * a === 1 ? "" : a * a)}$.`]),
        S(`$V = \\int_0^{${h}} S(x)dx = ${T.kt.replace(/a\^\{2\}x/, "").replace(/^$/, "")}${a * a === 1 ? "" : "\\cdot " + a * a}\\cdot\\dfrac{${h * h}}{2} ${o.ap}$.`, `$V = \\int_a^b S(x)dx$; $\\int_0^{h} x\\,dx = \\dfrac{h^{2}}{2}$.`, `Thay cận.`, [`$\\approx ${DX(v.toFixed(4))}$.`])], `$V \\approx ${o.x}$.`) };
  });
  add(10, B12, "Đọc đồ thị đạo hàm gấp khúc, tìm giá trị lớn nhất", TNN + " (đọc đồ thị $y = f'(x)$)", r => {
    const a1 = R(r, 1, 3), b1 = a1 + R(r, 1, 3), c1 = b1 + R(r, 1, 3), y1 = R(r, 1, 4) * 2, y2 = -R(r, 1, 4) * 2, f0 = R(r, -5, 5);
    // f' tuyến tính từng khúc: (0; y1) -> (a1; y1) -> (b1; y2) -> (c1; y2); đổi dấu tại z
    const z = a1 + (b1 - a1) * y1 / (y1 - y2), I = (x0, x1) => NINT(fpF, x0, x1, 2000); function fpF(x) { return x <= a1 ? y1 : x <= b1 ? y1 + (y2 - y1) * (x - a1) / (b1 - a1) : y2; }
    const mx = f0 + y1 * a1 + y1 * (z - a1) / 2, d = D3(DT(mx), [DT(f0 + y1 * a1), DT(f0 + y1 * a1 + y1 * (z - a1) / 2 + y2 * (b1 - z) / 2), DT(f0 + y1 * z), DT(f0)]); if (!ex(mx, 1) || d.length < 3) return null;
    const fig = PLOT({ x0: -0.5, x1: c1 + 0.6, y0: y2 * 1.4, y1: y1 * 1.4, fs: [{ f: fpF, a: 0, b: c1, lab: "y = f'(x)", lx: 0.1, dx: 2, dy: -8 }], xt: [a1, b1, c1, { v: z, l: DT(z) }], yt: [y1, y2], vl: [{ x: a1, y: y1 }, { x: b1, y: y2 }] });
    return { t: "mc", q: `Cho hàm số $f(x)$ liên tục trên $[0; ${c1}]$, có đồ thị $y = f'(x)$ là đường gấp khúc như hình (đi qua các điểm $(0; ${y1})$, $(${a1}; ${y1})$, $(${b1}; ${y2})$, $(${c1}; ${y2})$). Biết $f(0) = ${f0}$. Giá trị lớn nhất của $f(x)$ trên $[0; ${c1}]$ là`, a: M(DX(mx)), d: d.map(x => M(x.replace(",", "{,}"))), fig,
      gy: `$f$ đồng biến khi $f' > 0$; $f'$ đổi dấu tại $x = ${DX(z)}$, nên $\\max f = f(${DX(z)}) = f(0) + \\int_0^{${DX(z)}} f'(x)dx$ (diện tích hình thang).`, c: { k: "PIECE", f0, pts: [[0, y1], [a1, y1], [b1, y2], [c1, y2]] },
      lg: LG(`Dấu của $f'$ cho chiều biến thiên; giá trị của $f$ tính bằng $f(0)$ cộng tích phân của $f'$ (đọc diện tích trên hình).`, [S(`$f' > 0$ trên $(0; ${DX(z)})$, $f' < 0$ trên $(${DX(z)}; ${c1})$.`, `Đoạn thẳng từ $(${a1}; ${y1})$ đến $(${b1}; ${y2})$ cắt $Ox$ tại $x = ${a1} + \\dfrac{${y1}(${b1 - a1})}{${y1 - y2}}$.`, `Tìm điểm $f'$ đổi dấu.`, [`$x = ${DX(z)}$.`]),
        S(`$\\max f = f(${DX(z)})$.`, `$f$ đồng biến trên $[0; ${DX(z)}]$, nghịch biến trên $[${DX(z)}; ${c1}]$.`, `Bảng biến thiên.`, [`Giá trị lớn nhất đạt tại $x = ${DX(z)}$.`]),
        S(`$f(${DX(z)}) = ${f0} + ${y1}\\cdot ${a1} + \\dfrac{1}{2}\\cdot ${DX(z - a1)}\\cdot ${y1} = ${DX(mx)}$.`, `$f(b) = f(a) + \\int_a^b f'(x)dx$; tích phân của $f' \\ge 0$ là diện tích dưới đồ thị.`, `Diện tích gồm hình chữ nhật $${a1}\\times ${y1}$ và tam giác.`, [`$= ${DX(mx)}$.`])], `Chọn $${DX(mx)}$.`) };
  });
  add(10, B13, "Tìm tham số để diện tích giữa parabol và trục hoành bằng giá trị cho trước", SG(B13), r => {
    const k = P(r, [1, 2, 3, 4, 6, 12]), a = R(r, 1, 9) * P(r, [1, -1]), S0 = Q(k * Math.abs(a) ** 3, 6);
    const sgn = a > 0 ? "a > 0" : "a < 0", f = x => k * (x * x - a * x), lo = Math.min(0, a), hi = Math.max(0, a), top = k * a * a / 4;
    const fig = PLOT({ x0: lo - 0.7, x1: hi + 0.7, y0: -top * 1.3, y1: top * 0.6 + 0.5, sh: [{ f: () => 0, g: f, a: lo, b: hi }], fs: [{ f }], xt: [] });
    return { t: "num", q: `Cho parabol $y = ${k === 1 ? "" : k}(x^{2} - ax)$ với $${sgn}$. Tìm $a$ để hình phẳng giới hạn bởi parabol và trục hoành có diện tích bằng $${FX(S0)}$.`, a: String(a), fig, gy: `Parabol cắt $Ox$ tại $x = 0$ và $x = a$; $S = \\dfrac{${k === 1 ? "" : k}|a|^{3}}{6}$.`,
      c: { k: "SOL", eq: `integrate(Abs(${k}*(x**2 - aa*x)), (x, Min(0, aa), Max(0, aa))) - ${S0.p}/${S0.q}`, v: "aa", lo: a > 0 ? 0.001 : -50, hi: a > 0 ? 50 : -0.001, sub: 1, rd: 6 },
      lg: LG(`Tính diện tích theo $a$, lập phương trình.`, [S(`Giao điểm $x = 0$, $x = a$.`, `Giải $x^{2} - ax = 0$.`, `$x(x - a) = 0$.`, [`$x = 0$ hoặc $x = a$.`]),
        S(`$S = ${k === 1 ? "" : k}\\left|\\int_0^{a} (x^{2} - ax)dx\\right| = \\dfrac{${k === 1 ? "" : k}|a|^{3}}{6}$.`, `$S = \\int |f(x)|dx$; $\\int_0^{a} (x^{2} - ax)dx = \\dfrac{a^{3}}{3} - \\dfrac{a^{3}}{2} = -\\dfrac{a^{3}}{6}$.`, `Giữa hai nghiệm parabol nằm dưới $Ox$.`, [`$S = \\dfrac{${k}|a|^{3}}{6}$.`]),
        S(`$\\dfrac{${k}|a|^{3}}{6} = ${FX(S0)}$ nên $|a| = ${Math.abs(a)}$, $a = ${a}$.`, `Giải phương trình $|a|^{3} = A$.`, `Nhân hai vế với $\\dfrac{6}{${k}}$; điều kiện $${sgn}$.`, [`$|a|^{3} = ${Math.abs(a) ** 3}$, $|a| = ${Math.abs(a)}$.`])], `$a = ${a}$.`) };
  });
  add(10, B12, "Hàm số có đạo hàm bậc hai cho trước: tính tích phân", SG(B12), r => {
    const a = R(r, 1, 5) * P(r, [1, -1]), b = R(r, -6, 6), c0 = R(r, -5, 5), y1 = a + b + c0, d1 = 3 * a + b, I = 4 * a + 2 * b + 2 * c0;
    return { t: "num", q: `Cho hàm số $f(x)$ có $f'(x) = 3ax^{2} + b$ ($a$, $b$ là hằng số) thoả mãn $f(0) = ${c0}$, $f(1) = ${y1}$ và $f'(1) = ${d1}$. Tính $\\int_{0}^{2} f(x)\\,dx$.`, a: String(I), gy: `$f(x) = ax^{3} + bx + ${c0}$; lập hệ từ $f(1)$ và $f'(1)$.`,
      c: { k: "SYS", vars: ["a", "b"], eqs: [`a + b + (${c0}) - (${y1})`, `3*a + b - (${d1})`], target: `integrate(a*x**3 + b*x + (${c0}), (x, 0, 2))` },
      lg: LG(`Tìm $f(x)$ (nguyên hàm của $f'$), xác định $a$, $b$, rồi tính tích phân.`, [S(`$f(x) = ax^{3} + bx + ${PP(c0)}$.`, `$f(x) = \\int f'(x)dx$; $f(0)$ cho hằng số.`, `Nguyên hàm của $3ax^{2} + b$ là $ax^{3} + bx + C$, $C = f(0) = ${c0}$.`, [`$C = ${c0}$.`]),
        S(`$a + b = ${y1 - c0}$, $3a + b = ${d1}$ nên $a = ${a}$, $b = ${b}$.`, `Giải hệ bậc nhất hai ẩn.`, `Trừ hai phương trình.`, [`$2a = ${d1 - y1 + c0}$, $a = ${a}$; $b = ${b}$.`]),
        S(`$\\int_0^{2} (${FL([pw(a, 3), pw(b, 1), pw(c0, 0)])})dx = ${I}$.`, `Newton – Leibniz.`, `Nguyên hàm $${FL(ANTI([pw(a, 3), pw(b, 1), pw(c0, 0)]))}$.`, [`$F(2) = ${FX(PV(ANTI([pw(a, 3), pw(b, 1), pw(c0, 0)]), 2))}$, $F(0) = 0$.`])], `Kết quả bằng $${I}$.`) };
  });
  /* ======================= ĐĂNG KÝ VÀO GAME ======================= */
  const LOP = "12", CH = 3, TEN_CH = "Chương IV. Nguyên hàm và tích phân", TEN_NGAN = "Nguyên hàm và tích phân";
  MAU.forEach((m, i) => { m.id = LOP + "." + (CH + 1) + "." + String(i + 1).padStart(3, "0");
    m.g = r => { const q = m.f(r); if (window.__KEEPC) q._c = q.c; delete q.c; q.tag = { lop: LOP, chuong: TEN_CH, bai: m.bai, dang: m.dang,
      muc: m.lv <= 3 ? "NB" : m.lv <= 6 ? "TH" : m.lv <= 9 ? "VD" : "VDC", canh_gioi: m.lv, nguon: m.nguon, mau: m.id }; return q; }; });
  window.VGTT_VDC = window.VGTT_VDC || {}; window.VGTT_VDC[LOP + "-" + CH] = MAU;
  const L = Array.from({ length: 10 }, () => []); MAU.forEach(m => L[m.lv - 1].push(m.g));
  const BAO = [
    String.raw`$F'(x) = f(x)$; $\int x^{\alpha}dx = \dfrac{x^{\alpha+1}}{\alpha+1} + C\ (\alpha \ne -1)$, $\int \dfrac{dx}{x} = \ln|x| + C$`,
    String.raw`$\int e^{x}dx = e^{x} + C$, $\int a^{x}dx = \dfrac{a^{x}}{\ln a} + C$, $\int \sin x\,dx = -\cos x + C$, $\int \cos x\,dx = \sin x + C$`,
    String.raw`$\int \dfrac{dx}{\cos^{2}x} = \tan x + C$, $\int \dfrac{dx}{\sin^{2}x} = -\cot x + C$; $\int_a^b f(x)dx = F(b) - F(a)$`,
    String.raw`$\int_a^c f = \int_a^b f + \int_b^c f$, $\int_b^a f = -\int_a^b f$; quãng đường $s = \int_a^b |v(t)|\,dt$`,
    String.raw`$S = \int_a^b |f(x) - g(x)|\,dx$, $V = \int_a^b S(x)\,dx$, $V_{Ox} = \pi\int_a^b f^{2}(x)\,dx$`
  ];
  const G = window.GAME_DE = window.GAME_DE || {};
  if (!(G[LOP] && G[LOP][CH])) G[LOP] = Object.assign(G[LOP] || {}, { [CH]: { ten: TEN_NGAN, lv: L, bao: BAO } });
})();

/* =====================================================================
   VẠN GIỚI TOÁN TIÊN – CÂU TỪ CÁC ĐỀ THẦY GIAO GIẢI (nạp 05/12/2026, web bản 219) – LỚP 12
   31 mẫu, mỗi mẫu là hàm sinh đổi số (cùng hàm sinh với bản nhân trong kho chung).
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
  const DS=[{"id":"A-II1","c":0,"lv":4,"tag":"12|Chương I. Ứng dụng đạo hàm để khảo sát và vẽ đồ thị của hàm số|Bài 1. Tính đơn điệu và cực trị của hàm số|12.1.1 Xét tính đơn điệu bằng đạo hàm|TH|cảnh giới 5|Trích Bộ đề thi thử TN THPT 2027 – GV Phan Nhật Linh"},{"id":"A-II2","c":5,"lv":4,"tag":"12|Chương VI. Xác suất có điều kiện|Bài 19. Công thức xác suất toàn phần và công thức Bayes|12.19.2 Công thức Bayes|TH|cảnh giới 5|Trích Bộ đề thi thử TN THPT 2027 – GV Phan Nhật Linh"},{"id":"A-II3","c":3,"lv":8,"tag":"12|Chương IV. Nguyên hàm và tích phân|Bài 12. Tích phân|12.12.6 Ý nghĩa thực tế: quãng đường, lượng thay đổi|VD|cảnh giới 9|Trích Bộ đề thi thử TN THPT 2027 – GV Phan Nhật Linh"},{"id":"A-II4","c":4,"lv":9,"tag":"12|Chương V. Phương pháp tọa độ trong không gian|Bài 14. Phương trình mặt phẳng|12.14.8 Bài toán thực tế|VDC|cảnh giới 10|Trích Bộ đề thi thử TN THPT 2027 – GV Phan Nhật Linh"},{"id":"A-III1","c":0,"lv":7,"tag":"12|Chương I. Ứng dụng đạo hàm để khảo sát và vẽ đồ thị của hàm số|Bài 5. Ứng dụng đạo hàm để giải quyết một số vấn đề liên quan đến thực tiễn|12.5.2 Chi phí, lợi nhuận, doanh thu|VD|cảnh giới 8|Trích Bộ đề thi thử TN THPT 2027 – GV Phan Nhật Linh"},{"id":"A-III6","c":3,"lv":6,"tag":"12|Chương IV. Nguyên hàm và tích phân|Bài 13. Ứng dụng hình học của tích phân|12.13.4 Bài toán thực tế|VD|cảnh giới 7|Trích Bộ đề thi thử TN THPT 2027 – GV Phan Nhật Linh"},{"id":"B-I2","c":0,"lv":1,"tag":"12|Chương I. Ứng dụng đạo hàm để khảo sát và vẽ đồ thị của hàm số|Bài 1. Tính đơn điệu và cực trị của hàm số|12.1.4.1 Cực trị của hàm số|NB|cảnh giới 2|Trích Đề thực chiến số 03 (THPT-2027-03) – Bộ đề thi thử TN THPT 2027 – GV Phan Nhật Linh"},{"id":"B-I3","c":3,"lv":1,"tag":"12|Chương IV. Nguyên hàm và tích phân|Bài 12. Tích phân|12.12.1.1 Định nghĩa, tính chất của tích phân|NB|cảnh giới 2|Trích Đề thực chiến số 03 (THPT-2027-03) – Bộ đề thi thử TN THPT 2027 – GV Phan Nhật Linh"},{"id":"B-I5","c":4,"lv":1,"tag":"12|Chương V. Phương pháp tọa độ trong không gian|Bài 14. Phương trình mặt phẳng|12.14.3 Mặt phẳng theo đoạn chắn|NB|cảnh giới 2|Trích Đề thực chiến số 03 (THPT-2027-03) – Bộ đề thi thử TN THPT 2027 – GV Phan Nhật Linh"},{"id":"B-I6","c":5,"lv":1,"tag":"12|Chương VI. Xác suất có điều kiện|Bài 18. Xác suất có điều kiện|12.18.1 Tính xác suất có điều kiện bằng công thức|NB|cảnh giới 2|Trích Đề thực chiến số 03 (THPT-2027-03) – Bộ đề thi thử TN THPT 2027 – GV Phan Nhật Linh"},{"id":"B-I7","c":1,"lv":4,"tag":"12|Chương II. Vectơ và hệ trục tọa độ trong không gian|Bài 6. Vectơ trong không gian|12.6.5 Góc giữa hai vectơ, tích vô hướng|TH|cảnh giới 5|Trích Đề thực chiến số 03 (THPT-2027-03) – Bộ đề thi thử TN THPT 2027 – GV Phan Nhật Linh"},{"id":"B-I9","c":3,"lv":4,"tag":"12|Chương IV. Nguyên hàm và tích phân|Bài 13. Ứng dụng hình học của tích phân|12.13.1 Diện tích hình phẳng|TH|cảnh giới 5|Trích Đề thực chiến số 03 (THPT-2027-03) – Bộ đề thi thử TN THPT 2027 – GV Phan Nhật Linh"},{"id":"B-I10","c":0,"lv":1,"tag":"12|Chương I. Ứng dụng đạo hàm để khảo sát và vẽ đồ thị của hàm số|Bài 3. Đường tiệm cận của đồ thị hàm số|12.3.5 Tiệm cận từ bảng biến thiên, đồ thị|NB|cảnh giới 2|Trích Đề thực chiến số 03 (THPT-2027-03) – Bộ đề thi thử TN THPT 2027 – GV Phan Nhật Linh"},{"id":"B-II1","c":0,"lv":4,"tag":"12|Chương I. Ứng dụng đạo hàm để khảo sát và vẽ đồ thị của hàm số|Bài 1. Tính đơn điệu và cực trị của hàm số|12.1.4 Cực trị của hàm số|TH|cảnh giới 5|Trích Đề thực chiến số 03 (THPT-2027-03) – Bộ đề thi thử TN THPT 2027 – GV Phan Nhật Linh"},{"id":"B-II2","c":5,"lv":4,"tag":"12|Chương VI. Xác suất có điều kiện|Bài 19. Công thức xác suất toàn phần và công thức Bayes|12.19.2 Công thức Bayes|TH|cảnh giới 5|Trích Đề thực chiến số 03 (THPT-2027-03) – Bộ đề thi thử TN THPT 2027 – GV Phan Nhật Linh"},{"id":"B-II3","c":3,"lv":6,"tag":"12|Chương IV. Nguyên hàm và tích phân|Bài 12. Tích phân|12.12.6 Ý nghĩa thực tế: quãng đường, lượng thay đổi|VD|cảnh giới 7|Trích Đề thực chiến số 03 (THPT-2027-03) – Bộ đề thi thử TN THPT 2027 – GV Phan Nhật Linh"},{"id":"B-II4","c":4,"lv":9,"tag":"12|Chương V. Phương pháp tọa độ trong không gian|Bài 15. Phương trình đường thẳng trong không gian|12.15.7 Bài toán thực tế|VDC|cảnh giới 10|Trích Đề thực chiến số 03 (THPT-2027-03) – Bộ đề thi thử TN THPT 2027 – GV Phan Nhật Linh"},{"id":"B-III3","c":0,"lv":7,"tag":"12|Chương I. Ứng dụng đạo hàm để khảo sát và vẽ đồ thị của hàm số|Bài 5. Ứng dụng đạo hàm để giải quyết một số vấn đề liên quan đến thực tiễn|12.5.2 Chi phí, lợi nhuận, doanh thu|VD|cảnh giới 8|Trích Đề thực chiến số 03 (THPT-2027-03) – Bộ đề thi thử TN THPT 2027 – GV Phan Nhật Linh"},{"id":"B-III5","c":3,"lv":8,"tag":"12|Chương IV. Nguyên hàm và tích phân|Bài 13. Ứng dụng hình học của tích phân|12.13.4 Bài toán thực tế|VD|cảnh giới 9|Trích Đề thực chiến số 03 (THPT-2027-03) – Bộ đề thi thử TN THPT 2027 – GV Phan Nhật Linh"},{"id":"C-I1","c":0,"lv":1,"tag":"12|Chương I. Ứng dụng đạo hàm để khảo sát và vẽ đồ thị của hàm số|Bài 1. Tính đơn điệu và cực trị của hàm số|12.1.2 Đọc tính đơn điệu từ bảng biến thiên, đồ thị, đồ thị f'(x)|NB|cảnh giới 2|Trích Đề thực chiến số 01 (THPT-2027-01) – Bộ đề thi thử TN THPT 2027 – GV Phan Nhật Linh"},{"id":"C-I5","c":3,"lv":1,"tag":"12|Chương IV. Nguyên hàm và tích phân|Bài 11. Nguyên hàm|12.11.1 Định nghĩa, bảng nguyên hàm cơ bản|NB|cảnh giới 2|Trích Đề thực chiến số 01 (THPT-2027-01) – Bộ đề thi thử TN THPT 2027 – GV Phan Nhật Linh"},{"id":"C-I6","c":3,"lv":1,"tag":"12|Chương IV. Nguyên hàm và tích phân|Bài 12. Tích phân|12.12.1 Định nghĩa, tính chất của tích phân|NB|cảnh giới 2|Trích Đề thực chiến số 01 (THPT-2027-01) – Bộ đề thi thử TN THPT 2027 – GV Phan Nhật Linh"},{"id":"C-I7","c":4,"lv":1,"tag":"12|Chương V. Phương pháp tọa độ trong không gian|Bài 14. Phương trình mặt phẳng|12.14.2 Lập phương trình mặt phẳng|NB|cảnh giới 2|Trích Đề thực chiến số 01 (THPT-2027-01) – Bộ đề thi thử TN THPT 2027 – GV Phan Nhật Linh"},{"id":"C-I8","c":1,"lv":4,"tag":"12|Chương II. Vectơ và hệ trục tọa độ trong không gian|Bài 6. Vectơ trong không gian|12.6.3 Tổng, hiệu vectơ; quy tắc hình hộp|TH|cảnh giới 5|Trích Đề thực chiến số 01 (THPT-2027-01) – Bộ đề thi thử TN THPT 2027 – GV Phan Nhật Linh"},{"id":"C-I12","c":5,"lv":4,"tag":"12|Chương VI. Xác suất có điều kiện|Bài 19. Công thức xác suất toàn phần và công thức Bayes|12.19.2 Công thức Bayes|TH|cảnh giới 5|Trích Đề thực chiến số 01 (THPT-2027-01) – Bộ đề thi thử TN THPT 2027 – GV Phan Nhật Linh"},{"id":"C-II1","c":0,"lv":4,"tag":"12|Chương I. Ứng dụng đạo hàm để khảo sát và vẽ đồ thị của hàm số|Bài 1. Tính đơn điệu và cực trị của hàm số|12.1.4 Cực trị của hàm số|TH|cảnh giới 5|Trích Đề thực chiến số 01 (THPT-2027-01) – Bộ đề thi thử TN THPT 2027 – GV Phan Nhật Linh"},{"id":"C-II2","c":3,"lv":4,"tag":"12|Chương IV. Nguyên hàm và tích phân|Bài 13. Ứng dụng hình học của tích phân|12.13.2 Thể tích khối tròn xoay|TH|cảnh giới 5|Trích Đề thực chiến số 01 (THPT-2027-01) – Bộ đề thi thử TN THPT 2027 – GV Phan Nhật Linh"},{"id":"C-II3","c":5,"lv":7,"tag":"12|Chương VI. Xác suất có điều kiện|Bài 19. Công thức xác suất toàn phần và công thức Bayes|12.19.2 Công thức Bayes|VD|cảnh giới 8|Trích Đề thực chiến số 01 (THPT-2027-01) – Bộ đề thi thử TN THPT 2027 – GV Phan Nhật Linh"},{"id":"C-II4","c":4,"lv":9,"tag":"12|Chương V. Phương pháp tọa độ trong không gian|Bài 17. Phương trình mặt cầu|12.17.4 Vị trí tương đối, tiếp xúc|VDC|cảnh giới 10|Trích Đề thực chiến số 01 (THPT-2027-01) – Bộ đề thi thử TN THPT 2027 – GV Phan Nhật Linh"},{"id":"C-III1","c":0,"lv":6,"tag":"12|Chương I. Ứng dụng đạo hàm để khảo sát và vẽ đồ thị của hàm số|Bài 5. Ứng dụng đạo hàm để giải quyết một số vấn đề liên quan đến thực tiễn|12.5.2 Chi phí, lợi nhuận, doanh thu|VD|cảnh giới 7|Trích Đề thực chiến số 01 (THPT-2027-01) – Bộ đề thi thử TN THPT 2027 – GV Phan Nhật Linh"},{"id":"C-III5","c":3,"lv":7,"tag":"12|Chương IV. Nguyên hàm và tích phân|Bài 13. Ứng dụng hình học của tích phân|12.13.3 Thể tích vật thể theo thiết diện|VD|cảnh giới 8|Trích Đề thực chiến số 01 (THPT-2027-01) – Bộ đề thi thử TN THPT 2027 – GV Phan Nhật Linh"}];
  const G = window.GAME_DE = window.GAME_DE || {}; const CHO = window.VGTT_CHO = window.VGTT_CHO || {};
  DS.forEach(x => { const m = MAU[x.id]; if (!m) return; const g = r => adapt(m, r, x); g.tag = x.tag;
    if (G["12"] && G["12"][x.c]) G["12"][x.c].lv[x.lv].push(g); else (CHO["12|" + x.c] = CHO["12|" + x.c] || []).push({ lv: x.lv, g }); });
})();
