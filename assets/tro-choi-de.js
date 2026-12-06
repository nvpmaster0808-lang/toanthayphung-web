/* =====================================================================
   NGÂN HÀNG CÂU HỎI "TRÒ CHƠI GIẢI TRÍ – PHÁ ĐẢO" – toanthayphung.vn (22/11/2026)
   Mỗi level là một (hoặc vài) MẪU CÂU HỎI ĐỔI SỐ: mỗi lần gọi với một "hạt giống" khác nhau sẽ ra một câu
   tương tự (cùng dạng, khác số liệu), đáp án do máy tự tính → không bao giờ lệch đáp án.
   Kiểu câu: mc (chọn 1 đáp án), tf (đúng / sai), num (nhập đáp số), order (kéo thả sắp xếp), fill (kéo thả vào chỗ trống).
   Chương: GAME_DE[lớp][số thứ tự chương trong SGK Kết nối tri thức, đếm từ 0]
   ===================================================================== */
(function () {
  "use strict";
  /* ---------------- tiện ích ---------------- */
  const R = (r, a, b) => a + Math.floor(r() * (b - a + 1));
  const RN = (r, a, b) => { let x; do { x = R(r, a, b); } while (x === 0); return x; };
  const P = (r, arr) => arr[Math.floor(r() * arr.length)];
  const SH = (r, arr) => { const a = arr.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const gcd = (a, b) => { a = Math.abs(a); b = Math.abs(b); while (b) [a, b] = [b, a % b]; return a || 1; };
  const red = (p, q) => { if (q < 0) { p = -p; q = -q; } const g = gcd(p, q); return [p / g, q / g]; };
  // phân số dạng LaTeX (không có $)
  const F = (p, q) => { [p, q] = red(p, q); if (q === 1) return String(p); return (p < 0 ? "-" : "") + `\\dfrac{${Math.abs(p)}}{${q}}`; };
  const Fv = (p, q) => { [p, q] = red(p, q); return q === 1 ? String(p) : p + "/" + q; };   // giá trị để chấm ô nhập
  const M = s => "$" + s + "$";
  const V = s => `\\overrightarrow{${s}}`;
  const n = x => String(x).replace("-", "-");
  const sg = x => (x < 0 ? "- " + (-x) : "+ " + x);                    // "+ 3" / "- 3"
  const par = x => (x < 0 ? "(" + x + ")" : String(x));                 // số âm trong ngoặc
  // hạng tử c·v (bỏ hệ số 1), first = hạng tử đầu tiên
  const T = (c, v, first) => { if (c === 0) return ""; const a = Math.abs(c), s = c < 0 ? "-" : (first ? "" : "+"); return (first ? s : " " + s + " ") + (a === 1 && v ? "" : a) + v; };
  const PL = (terms) => { let s = "", f = true; terms.forEach(([c, v]) => { if (!c) return; s += T(c, v, f); f = false; }); return s || "0"; };
  const pw = (v, e) => (e === 0 ? "" : e === 1 ? v : v + "^{" + e + "}");
  const mono = (c, ex, ey) => T(c, pw("x", ex) + pw("y", ey), true);
  const uniq = (a, arr) => [...new Set(arr.map(String))].filter(x => x !== String(a));
  const fmt = x => String(Math.round(x * 1000) / 1000).replace(".", ",");
  const LETTERS = ["A", "B", "C", "D", "E", "M", "N", "P", "Q", "I", "K", "O"];

  /* ---------------- hình vẽ (SVG) ---------------- */
  const SV = (w, h, body) => `<svg viewBox="0 0 ${w} ${h}" class="tc-fig" xmlns="http://www.w3.org/2000/svg" font-family="Times New Roman,serif" font-size="15">${body}</svg>`;
  const lab = (x, y, t, a) => `<text x="${x}" y="${y}" text-anchor="${a || "middle"}" fill="#0b1f5c" font-style="italic">${t}</text>`;
  function figHBH(L) { // hình bình hành L[0]L[1]L[2]L[3]
    const p = [[40, 130], [210, 130], [260, 30], [90, 30]];
    return SV(300, 160, `<polygon points="${p.map(q => q.join(",")).join(" ")}" fill="#22D1FD" fill-opacity=".18" stroke="#0b1f5c" stroke-width="2"/>` +
      lab(p[0][0] - 12, p[0][1] + 16, L[0]) + lab(p[1][0] + 8, p[1][1] + 16, L[1]) + lab(p[2][0] + 12, p[2][1] - 4, L[2]) + lab(p[3][0] - 10, p[3][1] - 4, L[3]));
  }
  function figTrucSo(lo, hi, q, mp) { // trục số từ lo đến hi, mỗi đơn vị chia q phần, điểm M tại mp/q
    const W = 340, x0 = 20, x1 = 320, sc = (x1 - x0) / (hi - lo), X = v => x0 + (v - lo) * sc;
    let t = `<line x1="10" y1="40" x2="332" y2="40" stroke="#0b1f5c" stroke-width="2"/><polygon points="332,40 324,36 324,44" fill="#0b1f5c"/>`;
    for (let k = lo * q; k <= hi * q; k++) { const v = k / q, big = k % q === 0; t += `<line x1="${X(v)}" y1="${big ? 32 : 35}" x2="${X(v)}" y2="${big ? 48 : 45}" stroke="#0b1f5c" stroke-width="${big ? 2 : 1}"/>`; if (big) t += `<text x="${X(v)}" y="66" text-anchor="middle" fill="#0b1f5c">${v}</text>`; }
    t += `<circle cx="${X(mp / q)}" cy="40" r="5" fill="#d62828"/>` + lab(X(mp / q), 24, "M");
    return SV(W, 76, t);
  }
  function figHaiDuong(l1, l2, px, py) { // l1, l2: [a,b,c] với ax+by=c; giao tại (px,py)
    const S = 22, O = 150, X = x => O + x * S, Y = y => O - y * S;
    let t = "";
    for (let k = -6; k <= 6; k++) t += `<line x1="${X(k)}" y1="${Y(-6)}" x2="${X(k)}" y2="${Y(6)}" stroke="#dbe4f0"/><line x1="${X(-6)}" y1="${Y(k)}" x2="${X(6)}" y2="${Y(k)}" stroke="#dbe4f0"/>`;
    t += `<line x1="${X(-6.6)}" y1="${O}" x2="${X(6.6)}" y2="${O}" stroke="#0b1f5c" stroke-width="1.6"/><line x1="${O}" y1="${Y(-6.6)}" x2="${O}" y2="${Y(6.6)}" stroke="#0b1f5c" stroke-width="1.6"/>`;
    t += lab(X(6.6), O + 16, "x") + lab(O + 10, Y(6.5), "y") + lab(O - 8, O + 15, "O");
    for (let k = -6; k <= 6; k += 2) if (k) { t += `<text x="${X(k)}" y="${O + 14}" font-size="11" text-anchor="middle" fill="#465065">${k}</text><text x="${O - 6}" y="${Y(k) + 4}" font-size="11" text-anchor="end" fill="#465065">${k}</text>`; }
    const seg = ([a, b, c], col) => { const pts = []; // giao với khung [-6,6]
      if (b !== 0) [-6, 6].forEach(x => { const y = (c - a * x) / b; if (y >= -6 && y <= 6) pts.push([x, y]); });
      if (a !== 0) [-6, 6].forEach(y => { const x = (c - b * y) / a; if (x >= -6 && x <= 6) pts.push([x, y]); });
      const u = pts.filter((p, i) => pts.findIndex(q => Math.abs(q[0] - p[0]) < 1e-9 && Math.abs(q[1] - p[1]) < 1e-9) === i).slice(0, 2);
      return u.length < 2 ? "" : `<line x1="${X(u[0][0])}" y1="${Y(u[0][1])}" x2="${X(u[1][0])}" y2="${Y(u[1][1])}" stroke="${col}" stroke-width="2.4"/>`; };
    t += seg(l1, "#0b1f5c") + seg(l2, "#1e88e5");
    t += `<line x1="${X(px)}" y1="${O}" x2="${X(px)}" y2="${Y(py)}" stroke="#0b1f5c" stroke-dasharray="4 3"/><line x1="${O}" y1="${Y(py)}" x2="${X(px)}" y2="${Y(py)}" stroke="#0b1f5c" stroke-dasharray="4 3"/>`;
    t += `<circle cx="${X(px)}" cy="${Y(py)}" r="4.5" fill="#d62828"/>`;
    return SV(300, 300, t);
  }
  function figBBT(x1, x2, f1, f2, up) { // bảng biến thiên hàm bậc ba: up=true: + 0 − 0 +
    const s1 = up ? "+" : "−", s2 = up ? "−" : "+";
    const xs = [70, 150, 240, 320];
    let t = `<rect x="2" y="2" width="356" height="176" fill="#fff" stroke="#0b1f5c" stroke-width="1.6"/><line x1="2" y1="34" x2="358" y2="34" stroke="#0b1f5c"/><line x1="2" y1="66" x2="358" y2="66" stroke="#0b1f5c"/><line x1="44" y1="2" x2="44" y2="178" stroke="#0b1f5c"/>`;
    t += lab(23, 24, "x") + lab(23, 56, "y′") + lab(23, 128, "y");
    t += [["−∞", xs[0]], [x1, xs[1]], [x2, xs[2]], ["+∞", xs[3]]].map(([v, x]) => `<text x="${x}" y="24" text-anchor="middle" fill="#0b1f5c">${v}</text>`).join("");
    t += `<text x="110" y="56" text-anchor="middle" fill="#0b1f5c">${s1}</text><text x="${xs[1]}" y="56" text-anchor="middle" fill="#0b1f5c">0</text><text x="195" y="56" text-anchor="middle" fill="#0b1f5c">${s2}</text><text x="${xs[2]}" y="56" text-anchor="middle" fill="#0b1f5c">0</text><text x="280" y="56" text-anchor="middle" fill="#0b1f5c">${s1}</text>`;
    const top = 86, bot = 168, ar = (xa, ya, xb, yb) => `<line x1="${xa}" y1="${ya}" x2="${xb}" y2="${yb}" stroke="#0b1f5c" stroke-width="1.6" marker-end="url(#ah)"/>`;
    t += `<defs><marker id="ah" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto"><path d="M0,0 L8,4 L0,8 z" fill="#0b1f5c"/></marker></defs>`;
    if (up) {
      t += `<text x="${xs[0]}" y="${bot}" text-anchor="middle" fill="#0b1f5c">−∞</text><text x="${xs[1]}" y="${top}" text-anchor="middle" fill="#0b1f5c">${f1}</text><text x="${xs[2]}" y="${bot}" text-anchor="middle" fill="#0b1f5c">${f2}</text><text x="${xs[3]}" y="${top}" text-anchor="middle" fill="#0b1f5c">+∞</text>`;
      t += ar(xs[0] + 12, bot - 14, xs[1] - 14, top + 8) + ar(xs[1] + 14, top + 8, xs[2] - 14, bot - 14) + ar(xs[2] + 14, bot - 14, xs[3] - 12, top + 8);
    } else {
      t += `<text x="${xs[0]}" y="${top}" text-anchor="middle" fill="#0b1f5c">+∞</text><text x="${xs[1]}" y="${bot}" text-anchor="middle" fill="#0b1f5c">${f1}</text><text x="${xs[2]}" y="${top}" text-anchor="middle" fill="#0b1f5c">${f2}</text><text x="${xs[3]}" y="${bot}" text-anchor="middle" fill="#0b1f5c">−∞</text>`;
      t += ar(xs[0] + 12, top + 8, xs[1] - 14, bot - 14) + ar(xs[1] + 14, bot - 14, xs[2] - 14, top + 8) + ar(xs[2] + 14, top + 8, xs[3] - 12, bot - 14);
    }
    return SV(360, 180, t);
  }

  /* =====================================================================
     LỚP 6 – CHƯƠNG I. TẬP HỢP CÁC SỐ TỰ NHIÊN
     ===================================================================== */
  const L6 = [
    [ // 1. phần tử thuộc tập hợp
      r => { const A = SH(r, [...new Set(Array.from({ length: 5 }, () => R(r, 1, 40)))]).slice(0, 4); const out = []; while (out.length < 3) { const x = R(r, 1, 45); if (!A.includes(x) && !out.includes(x)) out.push(x); }
        const a = P(r, A); return { t: "mc", q: `Cho tập hợp ${M("A = \\{" + A.join("; ") + "\\}")}. Số nào **thuộc** tập hợp ${M("A")}?`, a: M(a), d: out.map(M),
          lg: `Bước 1: Các phần tử của A là ${A.join("; ")}.\nBước 2: Trong các số đã cho chỉ có ${a} nằm trong danh sách đó.\nKết luận: ${M(a + " \\in A")}.` }; },
      r => { const A = [...new Set(Array.from({ length: 5 }, () => R(r, 2, 30)))].slice(0, 4); const yes = r() < 0.5; let x = yes ? P(r, A) : R(r, 2, 30); if (!yes) while (A.includes(x)) x++;
        return { t: "tf", q: `Cho ${M("B = \\{" + A.join("; ") + "\\}")}. Khẳng định ${M(x + " \\in B")} đúng hay sai?`, a: A.includes(x),
          lg: `Bước 1: Các phần tử của B là ${A.join("; ")}.\nBước 2: Số ${x} ${A.includes(x) ? "có" : "không có"} trong danh sách.\nKết luận: Khẳng định ${A.includes(x) ? "ĐÚNG" : "SAI"}.` }; }
    ],
    [ // 2. số phần tử
      r => { const k = R(r, 4, 15); return { t: "mc", q: `Tập hợp ${M("A = \\{x \\in \\mathbb{N} \\mid x < " + k + "\\}")} có bao nhiêu phần tử?`, a: M(k), d: [M(k - 1), M(k + 1), M(k - 2)],
        lg: `Bước 1: ${M("\\mathbb N")} có chứa số 0, nên A = {0; 1; 2; …; ${k - 1}}.\nBước 2: Từ 0 đến ${k - 1} có ${k} số.\nKết luận: A có ${k} phần tử.` }; },
      r => { const k = R(r, 4, 15); return { t: "mc", q: `Tập hợp ${M("B = \\{x \\in \\mathbb{N}^* \\mid x \\le " + k + "\\}")} có bao nhiêu phần tử?`, a: M(k), d: [M(k + 1), M(k - 1), M(k + 2)],
        lg: `Bước 1: ${M("\\mathbb N^*")} không chứa số 0, nên B = {1; 2; …; ${k}}.\nKết luận: B có ${k} phần tử.` }; },
      r => { const z = r() < 0.5; return { t: "tf", fixed: true, q: z ? `Khẳng định ${M("0 \\in \\mathbb{N}^*")} đúng hay sai?` : `Khẳng định ${M("0 \\in \\mathbb{N}")} đúng hay sai?`, a: !z,
        lg: `Bước 1: ${M("\\mathbb N = \\{0; 1; 2; …\\}")} có số 0; ${M("\\mathbb N^* = \\{1; 2; 3; …\\}")} không có số 0.\nKết luận: Khẳng định ${z ? "SAI" : "ĐÚNG"}.` }; }
    ],
    [ // 3. giá trị chữ số, sắp xếp
      r => { const ds = SH(r, [1, 2, 3, 4, 5, 6, 7, 8, 9]).slice(0, 4), num = Number(ds.join("")), i = R(r, 0, 2), d = ds[i], pos = 3 - i, val = d * 10 ** pos;
        return { t: "mc", q: `Trong số ${M(num.toLocaleString("de-DE").replace(/\./g, "\\,"))}, chữ số ${M(d)} có giá trị là`, a: M(val), d: [M(d), M(d * 10 ** (pos === 1 ? 2 : pos - 1)), M(d * 10 ** (pos + 1))],
          lg: `Bước 1: Chữ số ${d} nằm ở hàng ${["đơn vị", "chục", "trăm", "nghìn"][pos]}.\nKết luận: Giá trị của nó là ${M(d + " \\cdot " + 10 ** pos + " = " + val)}.` }; },
      r => { const base = R(r, 1, 8) * 1000; const xs = []; while (xs.length < 4) { const x = base + R(r, 0, 999); if (!xs.includes(x)) xs.push(x); }
        return { t: "order", q: "Kéo thả để sắp xếp các số theo thứ tự **tăng dần** (nhỏ ở trên, lớn ở dưới):", items: xs.slice().sort((a, b) => a - b).map(M),
          lg: `Bước 1: So sánh từ hàng cao nhất đến hàng thấp nhất.\nKết luận: ${xs.slice().sort((a, b) => a - b).join(" < ")}.` }; }
    ],
    [ // 4. đếm số tự nhiên trong khoảng, liền sau
      r => { const a = R(r, 5, 40), b = a + R(r, 6, 30); return { t: "num", q: `Có bao nhiêu số tự nhiên ${M("x")} thỏa mãn ${M(a + " \\le x < " + b)}?`, a: b - a,
        lg: `Bước 1: Các số đó là ${a}; ${a + 1}; …; ${b - 1}.\nBước 2: Số lượng là ${M((b - 1) + " - " + a + " + 1 = " + (b - a))}.\nKết luận: Có ${b - a} số.` }; },
      r => { const x = R(r, 100, 9998), after = r() < 0.5; const a = after ? x + 1 : x - 1;
        return { t: "mc", q: `Số tự nhiên liền ${after ? "sau" : "trước"} của ${M(x)} là`, a: M(a), d: [M(after ? x - 1 : x + 1), M(after ? x + 2 : x - 2), M(after ? x + 10 : x - 10)],
          lg: `Bước 1: Hai số tự nhiên liên tiếp hơn kém nhau 1 đơn vị.\nKết luận: Số liền ${after ? "sau" : "trước"} của ${x} là ${a}.` }; }
    ],
    [ // 5. tính nhanh
      r => { const a = R(r, 11, 89), b = 100 - a, c = R(r, 101, 899); return { t: "num", q: `Tính nhanh: ${M(a + " + " + c + " + " + b)}`, a: a + b + c,
        lg: `Bước 1: Giao hoán và kết hợp: ${M("(" + a + " + " + b + ") + " + c)}.\nBước 2: ${M("= 100 + " + c)}.\nKết luận: Kết quả là ${a + b + c}.` }; },
      r => { const [p, q] = P(r, [[25, 4], [125, 8], [50, 2], [20, 5]]), c = R(r, 11, 99);
        return { t: "fill", q: `Kéo thả số thích hợp vào ô trống để tính nhanh:\n${M(p + " \\cdot " + c + " \\cdot " + q + " = (" + p + " \\cdot ")} [[1]] ${M(") \\cdot " + c)}`, slots: [String(q)], extra: [String(c), String(p), String(p * q)],
          lg: `Bước 1: Đổi chỗ để nhóm ${p} với ${q}: ${M(p + " \\cdot " + q + " = " + p * q)}.\nKết luận: ${M(p + " \\cdot " + c + " \\cdot " + q + " = " + p * q + " \\cdot " + c + " = " + p * q * c)}.` }; }
    ],
    [ // 6. tìm x
      r => { const k = R(r, 2, 9), x = R(r, 3, 40), m = R(r, 5, 60), nn = k * x + m; return { t: "num", q: `Tìm số tự nhiên ${M("x")}, biết ${M(k + "x + " + m + " = " + nn)}.`, a: x,
        lg: `Bước 1: ${M(k + "x = " + nn + " - " + m + " = " + k * x)}.\nBước 2: ${M("x = " + k * x + " : " + k + " = " + x)}.\nKết luận: ${M("x = " + x)}.` }; },
      r => { const k = R(r, 2, 9), q = R(r, 3, 30), m = R(r, 2, 50), x = q * k + m; return { t: "num", q: `Tìm số tự nhiên ${M("x")}, biết ${M("(x - " + m + ") : " + k + " = " + q)}.`, a: x,
        lg: `Bước 1: ${M("x - " + m + " = " + q + " \\cdot " + k + " = " + q * k)}.\nBước 2: ${M("x = " + q * k + " + " + m + " = " + x)}.\nKết luận: ${M("x = " + x)}.` }; }
    ],
    [ // 7. luỹ thừa
      r => { const a = R(r, 2, 9), m = R(r, 3, 9), k = R(r, 2, 8), p = R(r, 2, m + k - 1), e = m + k - p;
        return { t: "mc", q: `Viết kết quả phép tính dưới dạng một luỹ thừa: ${M(a + "^{" + m + "} \\cdot " + a + "^{" + k + "} : " + a + "^{" + p + "}")}`, a: M(a + "^{" + e + "}"), d: [M(a + "^{" + (m * k - p) + "}"), M(a + "^{" + (m + k + p) + "}"), M(a + "^{" + (m + k) + "}")].filter(s => s !== M(a + "^{" + e + "}")),
          lg: `Bước 1: Nhân hai luỹ thừa cùng cơ số: cộng số mũ: ${M(a + "^{" + m + "+" + k + "} = " + a + "^{" + (m + k) + "}")}.\nBước 2: Chia: trừ số mũ: ${M(a + "^{" + (m + k) + "-" + p + "} = " + a + "^{" + e + "}")}.\nKết luận: ${M(a + "^{" + e + "}")}.` }; },
      r => { const [a, e] = P(r, [[2, 5], [2, 6], [3, 4], [5, 3], [2, 7], [3, 3], [4, 3], [10, 4], [6, 2], [7, 2]]); return { t: "num", q: `Tính giá trị của ${M(a + "^{" + e + "}")}.`, a: a ** e,
        lg: `Bước 1: ${M(a + "^{" + e + "}")} là tích của ${e} thừa số ${a}.\nKết luận: ${M(a + "^{" + e + "} = " + a ** e)}.` }; }
    ],
    [ // 8. thứ tự thực hiện
      r => { const b = R(r, 2, 9), c = R(r, 2, 5), e = R(r, 2, 9), d = e * R(r, 2, 12), a = R(r, 10, 99); const v = a + b * c * c - d / e;
        return { t: "num", q: `Tính: ${M(a + " + " + b + " \\cdot " + c + "^2 - " + d + " : " + e)}`, a: v,
          lg: `Bước 1: Luỹ thừa trước: ${M(c + "^2 = " + c * c)}.\nBước 2: Nhân, chia: ${M(b + " \\cdot " + c * c + " = " + b * c * c)}; ${M(d + " : " + e + " = " + d / e)}.\nBước 3: Cộng, trừ từ trái sang phải: ${M(a + " + " + b * c * c + " - " + d / e + " = " + v)}.\nKết luận: ${v}.` }; },
      r => { const a = R(r, 2, 6), b = R(r, 2, 9), c = R(r, 1, 9), k = R(r, 2, 5); const v = k * (a * a + b * c);
        return { t: "num", q: `Tính: ${M(k + " \\cdot [" + a + "^2 + " + b + " \\cdot " + c + "]")}`, a: v,
          lg: `Bước 1: Trong ngoặc: ${M(a + "^2 + " + b + " \\cdot " + c + " = " + a * a + " + " + b * c + " = " + (a * a + b * c))}.\nBước 2: ${M(k + " \\cdot " + (a * a + b * c) + " = " + v)}.\nKết luận: ${v}.` }; },
      r => ({ t: "order", fixed: true, q: "Kéo thả để sắp xếp **thứ tự thực hiện phép tính** trong biểu thức không có dấu ngoặc:", items: ["Luỹ thừa", "Nhân và chia (từ trái sang phải)", "Cộng và trừ (từ trái sang phải)"],
        lg: "Kết luận: Luỹ thừa → Nhân, chia → Cộng, trừ." })
    ],
    [ // 9. tìm x trong luỹ thừa
      r => { const a = P(r, [2, 3, 5]), x = R(r, 1, a === 2 ? 6 : 3), s = R(r, 0, 2); const v = a ** (x + s);
        return { t: "num", q: `Tìm số tự nhiên ${M("x")}, biết ${M(a + "^{x" + (s ? " + " + s : "") + "} = " + v)}.`, a: x,
          lg: `Bước 1: Viết ${v} thành luỹ thừa cơ số ${a}: ${M(v + " = " + a + "^{" + (x + s) + "}")}.\nBước 2: ${M("x" + (s ? " + " + s : "") + " = " + (x + s))}.\nKết luận: ${M("x = " + x)}.` }; },
      r => { const k = R(r, 2, 9), x = R(r, 2, 6), v = k * 2 ** x; return { t: "num", q: `Tìm số tự nhiên ${M("x")}, biết ${M(k + " \\cdot 2^x = " + v)}.`, a: x,
        lg: `Bước 1: ${M("2^x = " + v + " : " + k + " = " + 2 ** x)}.\nBước 2: ${M(2 ** x + " = 2^{" + x + "}")}.\nKết luận: ${M("x = " + x)}.` }; }
    ],
    [ // 10. dãy cách đều (câu điểm 10)
      r => { const d = R(r, 2, 5), a = R(r, 1, 9), cnt = R(r, 10, 40), b = a + (cnt - 1) * d, S = (a + b) * cnt / 2;
        return { t: "num", q: `Tính tổng ${M("S = " + a + " + " + (a + d) + " + " + (a + 2 * d) + " + \\dots + " + b)}.`, a: S,
          lg: `Bước 1: Số số hạng: ${M("(" + b + " - " + a + ") : " + d + " + 1 = " + cnt)}.\nBước 2: ${M("S = (" + a + " + " + b + ") \\cdot " + cnt + " : 2 = " + S)}.\nKết luận: ${M("S = " + S)}.` }; },
      r => { const d = R(r, 2, 7), a = R(r, 1, 20), cnt = R(r, 15, 60), b = a + (cnt - 1) * d;
        return { t: "num", q: `Dãy số ${M(a + "; " + (a + d) + "; " + (a + 2 * d) + "; \\dots; " + b)} có bao nhiêu số hạng?`, a: cnt,
          lg: `Bước 1: Hai số liên tiếp cách nhau ${d}.\nBước 2: Số số hạng ${M("= (" + b + " - " + a + ") : " + d + " + 1 = " + cnt)}.\nKết luận: ${cnt} số hạng.` }; }
    ]
  ];
  const BAO6 = ["$a^m \\cdot a^n = a^{m+n}$; $\\ a^m : a^n = a^{m-n}$ $(a \\ne 0,\\ m \\ge n)$",
    "Thứ tự thực hiện: Luỹ thừa → Nhân, chia → Cộng, trừ; có ngoặc thì làm $( )$ → $[\\ ]$ → $\\{\\ \\}$",
    "$\\mathbb N = \\{0; 1; 2; \\dots\\}$, còn $\\mathbb N^* = \\{1; 2; 3; \\dots\\}$ (không có số 0)",
    "Số số hạng của dãy cách đều $= (\\text{số cuối} - \\text{số đầu}) : \\text{khoảng cách} + 1$",
    "Tổng dãy cách đều $= (\\text{số đầu} + \\text{số cuối}) \\cdot \\text{số số hạng} : 2$"];

  /* =====================================================================
     LỚP 7 – CHƯƠNG I. SỐ HỮU TỈ
     ===================================================================== */
  const fr7 = r => { const q = R(r, 2, 9); let p = RN(r, -12, 12); while (gcd(p, q) !== 1) p = RN(r, -12, 12); return [p, q]; };
  const L7 = [
    [ // 1. số đối
      r => { const [p, q] = fr7(r); return { t: "mc", q: `Số đối của ${M(F(p, q))} là`, a: M(F(-p, q)), d: [M(F(p, q)), M(F(q, p)), M(F(-q, p))],
        lg: `Bước 1: Số đối của ${M("a")} là ${M("-a")}.\nKết luận: Số đối của ${M(F(p, q))} là ${M(F(-p, q))}.` }; },
      r => { const [p, q] = fr7(r), neg = r() < 0.5; const tru = neg ? p < 0 : p > 0;
        return { t: "tf", q: `Số ${M(F(p, q))} là số hữu tỉ ${neg ? "âm" : "dương"}. Đúng hay sai?`, a: tru,
          lg: `Bước 1: ${M(F(p, q))} ${p < 0 ? "nhỏ hơn" : "lớn hơn"} 0.\nKết luận: Khẳng định ${tru ? "ĐÚNG" : "SAI"}.` }; }
    ],
    [ // 2. so sánh
      r => { const q = R(r, 3, 11); let a = RN(r, -10, 10), b = RN(r, -10, 10); while (b === a) b = RN(r, -10, 10); const big = Math.max(a, b), sm = Math.min(a, b);
        return { t: "mc", q: `Số nào **lớn hơn**?`, a: M(F(big, q)), d: [M(F(sm, q)), "Hai số bằng nhau"],
          lg: `Bước 1: Hai phân số cùng mẫu dương ${q}: so sánh tử số.\nBước 2: ${big} > ${sm}.\nKết luận: ${M(F(big, q) + " > " + F(sm, q))}.` }; },
      r => { const q = R(r, 2, 6); const ps = []; while (ps.length < 4) { const p = RN(r, -11, 11); if (!ps.some(x => x * q === p * q) && !ps.includes(p)) ps.push(p); }
        const vals = ps.map(p => [p, q]).sort((x, y) => x[0] - y[0]);
        return { t: "order", q: "Kéo thả để sắp xếp các số theo thứ tự **tăng dần** (nhỏ ở trên):", items: vals.map(([p, qq]) => M(F(p, qq))),
          lg: `Bước 1: Quy về cùng mẫu ${q} rồi so sánh tử số.\nKết luận: ${vals.map(([p, qq]) => M(F(p, qq))).join(" < ")}.` }; }
    ],
    [ // 3. trục số, điền dấu
      r => { const q = P(r, [2, 3, 4]); let mp = RN(r, -2 * q, 2 * q); while (mp % q === 0) mp = RN(r, -2 * q, 2 * q);
        return { t: "mc", q: "Điểm M trên trục số (hình vẽ) biểu diễn số hữu tỉ nào?", fig: figTrucSo(-2, 2, q, mp), a: M(F(mp, q)), d: uniq(M(F(mp, q)), [M(F(-mp, q)), M(F(mp + 1, q)), M(F(mp - 1, q)), M(F(mp, q + 1))]).slice(0, 3),
          lg: `Bước 1: Mỗi đơn vị được chia thành ${q} phần bằng nhau, mỗi phần là ${M(F(1, q))}.\nBước 2: M cách 0 đúng ${Math.abs(mp)} phần về phía ${mp < 0 ? "trái" : "phải"}.\nKết luận: M biểu diễn số ${M(F(mp, q))}.` }; },
      r => { const [a, b] = fr7(r), [c, d] = fr7(r); const s = a * d - c * b, sign = s > 0 ? ">" : s < 0 ? "<" : "=";
        return { t: "fill", q: `Kéo thả dấu thích hợp vào ô trống: ${M(F(a, b))} [[1]] ${M(F(c, d))}`, slots: [sign], extra: [">", "<", "="].filter(x => x !== sign),
          lg: `Bước 1: Quy đồng: ${M(F(a, b) + " = \\dfrac{" + a * d + "}{" + b * d + "}")}, ${M(F(c, d) + " = \\dfrac{" + c * b + "}{" + b * d + "}")}.\nBước 2: So sánh tử: ${a * d} ${sign} ${c * b}.\nKết luận: ${M(F(a, b) + " " + sign + " " + F(c, d))}.` }; }
    ],
    [ // 4. cộng trừ
      r => { const [a, b] = fr7(r), [c, d] = fr7(r); const ans = F(a * d + c * b, b * d);
        return { t: "mc", q: `Tính: ${M(F(a, b) + " + " + (c < 0 ? "\\left(" + F(c, d) + "\\right)" : F(c, d)))}`, a: M(ans), d: uniq(M(ans), [M(F(a + c, b + d)), M(F(a * d - c * b, b * d)), M(F(a * c, b * d)), M(F(-(a * d + c * b), b * d))]).slice(0, 3),
          lg: `Bước 1: Quy đồng mẫu ${b * d}: ${M("\\dfrac{" + a * d + "}{" + b * d + "} + \\dfrac{" + c * b + "}{" + b * d + "}")}.\nBước 2: Cộng tử: ${M("\\dfrac{" + (a * d + c * b) + "}{" + b * d + "}")}.\nKết luận: ${M(ans)}.` }; },
      r => { const [a, b] = fr7(r), [c, d] = fr7(r); return { t: "num", q: `Tính: ${M(F(a, b) + " - " + (c < 0 ? "\\left(" + F(c, d) + "\\right)" : F(c, d)))}\n(nhập phân số tối giản dạng a/b, ví dụ -3/4)`, a: Fv(a * d - c * b, b * d),
        lg: `Bước 1: Quy đồng: ${M("\\dfrac{" + a * d + "}{" + b * d + "} - \\dfrac{" + c * b + "}{" + b * d + "}")}.\nBước 2: ${M("= \\dfrac{" + (a * d - c * b) + "}{" + b * d + "}")}.\nKết luận: ${M(F(a * d - c * b, b * d))}.` }; }
    ],
    [ // 5. nhân chia
      r => { const [a, b] = fr7(r), [c, d] = fr7(r); const ans = F(a * d, b * c);
        return { t: "mc", q: `Tính: ${M(F(a, b) + " : " + (c < 0 ? "\\left(" + F(c, d) + "\\right)" : F(c, d)))}`, a: M(ans), d: uniq(M(ans), [M(F(a * c, b * d)), M(F(-a * d, b * c)), M(F(b * c, a * d)), M(F(a * d + 1, b * c))]).slice(0, 3),
          lg: `Bước 1: Chia cho một số là nhân với số nghịch đảo: ${M(F(a, b) + " \\cdot " + F(d, c))}.\nBước 2: ${M("= " + F(a * d, b * c))}.\nKết luận: ${M(ans)}.` }; },
      r => { const [a, b] = fr7(r), [c, d] = fr7(r); return { t: "num", q: `Tính: ${M(F(a, b) + " \\cdot " + (c < 0 ? "\\left(" + F(c, d) + "\\right)" : F(c, d)))}\n(nhập phân số tối giản dạng a/b)`, a: Fv(a * c, b * d),
        lg: `Bước 1: Nhân tử với tử, mẫu với mẫu: ${M("\\dfrac{" + a + " \\cdot " + par(c) + "}{" + b + " \\cdot " + d + "}")}.\nKết luận: ${M(F(a * c, b * d))}.` }; }
    ],
    [ // 6. luỹ thừa số hữu tỉ
      r => { const q = R(r, 2, 5), e = P(r, [2, 3]), p = P(r, [-4, -3, -2, -1, 1, 2, 3, 4].filter(x => gcd(x, q) === 1));
        const ans = F(p ** e, q ** e); return { t: "mc", q: `Tính: ${M("\\left(" + F(p, q) + "\\right)^{" + e + "}")}`, a: M(ans), d: uniq(M(ans), [M(F(p * e, q * e)), M(F(p ** e, q)), M(F(-(p ** e), q ** e)), M(F(p * e, q))]).slice(0, 3),
          lg: `Bước 1: ${M("\\left(\\dfrac ab\\right)^n = \\dfrac{a^n}{b^n}")}.\nBước 2: ${M(par(p) + "^{" + e + "} = " + p ** e)}, ${M(q + "^{" + e + "} = " + q ** e)}.\nKết luận: ${M(ans)}.` }; },
      r => { const m = R(r, 2, 9), k = R(r, 2, 9), mul = r() < 0.5; const e = mul ? m + k : m * k;
        return { t: "fill", q: `Kéo thả số thích hợp vào ô trống: ${M(mul ? "x^{" + m + "} \\cdot x^{" + k + "} = x^{n}" : "\\left(x^{" + m + "}\\right)^{" + k + "} = x^{n}")} với ${M("n =")} [[1]]`, slots: [String(e)], extra: uniq(e, [m * k, m + k, Math.abs(m - k) || 1, m * k + 1]).slice(0, 3),
          lg: `Bước 1: ${mul ? M("x^m \\cdot x^n = x^{m+n}") : M("(x^m)^n = x^{m \\cdot n}")}.\nKết luận: số mũ là ${e}.` }; }
    ],
    [ // 7. tìm x (chuyển vế)
      r => { const [a, b] = fr7(r), [c, d] = fr7(r); return { t: "num", q: `Tìm ${M("x")}, biết ${M("x + " + (a < 0 ? "\\left(" + F(a, b) + "\\right)" : F(a, b)) + " = " + F(c, d))}.\n(nhập phân số tối giản dạng a/b)`, a: Fv(c * b - a * d, b * d),
        lg: `Bước 1: Chuyển vế đổi dấu: ${M("x = " + F(c, d) + " - " + (a < 0 ? "\\left(" + F(a, b) + "\\right)" : F(a, b)))}.\nBước 2: ${M("x = \\dfrac{" + (c * b - a * d) + "}{" + b * d + "}")}.\nKết luận: ${M("x = " + F(c * b - a * d, b * d))}.` }; },
      r => { const [a, b] = fr7(r), [c, d] = fr7(r); return { t: "num", q: `Tìm ${M("x")}, biết ${M(F(a, b) + " - x = " + F(c, d))}.\n(nhập phân số tối giản dạng a/b)`, a: Fv(a * d - c * b, b * d),
        lg: `Bước 1: ${M("x = " + F(a, b) + " - " + (c < 0 ? "\\left(" + F(c, d) + "\\right)" : F(c, d)))}.\nBước 2: ${M("x = \\dfrac{" + (a * d - c * b) + "}{" + b * d + "}")}.\nKết luận: ${M("x = " + F(a * d - c * b, b * d))}.` }; }
    ],
    [ // 8. biểu thức
      r => { const [a, b] = fr7(r), [c, d] = fr7(r), [e, f] = fr7(r); const pp = a * d * f - c * e * b, qq = b * d * f;
        return { t: "num", q: `Tính: ${M(F(a, b) + " - " + (c < 0 ? "\\left(" + F(c, d) + "\\right)" : F(c, d)) + " \\cdot " + (e < 0 ? "\\left(" + F(e, f) + "\\right)" : F(e, f)))}\n(nhập phân số tối giản dạng a/b)`, a: Fv(pp, qq),
          lg: `Bước 1: Nhân trước: ${M(F(c, d) + " \\cdot " + F(e, f) + " = " + F(c * e, d * f))}.\nBước 2: Trừ: ${M(F(a, b) + " - " + (c * e < 0 ? "\\left(" + F(c * e, d * f) + "\\right)" : F(c * e, d * f)) + " = " + F(pp, qq))}.\nKết luận: ${M(F(pp, qq))}.` }; },
      r => { const [a, b] = fr7(r), k = R(r, 2, 6), m = RN(r, -5, 5); const pp = (a + m * b) * k, qq = b;
        return { t: "mc", q: `Tính: ${M(k + " \\cdot \\left(" + F(a, b) + " " + sg(m) + "\\right)")}`, a: M(F(pp, qq)), d: uniq(M(F(pp, qq)), [M(F(a * k + m, b)), M(F(a + m * b, b * k)), M(F(pp, qq * k)), M(F(-pp, qq))]).slice(0, 3),
          lg: `Bước 1: Trong ngoặc: ${M(F(a, b) + " " + sg(m) + " = " + F(a + m * b, b))}.\nBước 2: Nhân với ${k}: ${M(F(pp, qq))}.\nKết luận: ${M(F(pp, qq))}.` }; }
    ],
    [ // 9. (x - a)^2 = c^2
      r => { const [a, b] = fr7(r), c = R(r, 1, 6), d = R(r, 2, 7); const ans = F(2 * a, b);
        return { t: "mc", q: `Tổng các giá trị của ${M("x")} thoả mãn ${M("\\left(x " + (a < 0 ? "+ " + F(-a, b) : "- " + F(a, b)) + "\\right)^2 = " + F(c * c, d * d))} là`, a: M(ans), d: uniq(M(ans), [M(F(a, b)), M(F(2 * c, d)), M("0"), M(F(a * d + c * b, b * d))]).slice(0, 3),
          lg: `Bước 1: ${M("\\left(x " + (a < 0 ? "+ " + F(-a, b) : "- " + F(a, b)) + "\\right)^2 = \\left(" + F(c, d) + "\\right)^2")} nên ${M("x " + (a < 0 ? "+ " + F(-a, b) : "- " + F(a, b)) + " = " + F(c, d))} hoặc ${M("x " + (a < 0 ? "+ " + F(-a, b) : "- " + F(a, b)) + " = " + F(-c, d))}.\nBước 2: ${M("x_1 = " + F(a * d + c * b, b * d))}, ${M("x_2 = " + F(a * d - c * b, b * d))}.\nBước 3: Cộng lại: ${M(F(2 * a, b))}.\nKết luận: Tổng là ${M(ans)}.` }; },
      r => { const [a, b] = fr7(r), [c, d] = fr7(r); return { t: "num", q: `Tìm ${M("x")}, biết ${M(F(a, b) + " x = " + F(c, d))}.\n(nhập phân số tối giản dạng a/b)`, a: Fv(c * b, d * a),
        lg: `Bước 1: ${M("x = " + F(c, d) + " : " + (a < 0 ? "\\left(" + F(a, b) + "\\right)" : F(a, b)))}.\nBước 2: ${M("x = " + F(c, d) + " \\cdot " + F(b, a) + " = " + F(c * b, d * a))}.\nKết luận: ${M("x = " + F(c * b, d * a))}.` }; }
    ],
    [ // 10. bài toán thực tế
      r => { const [p1, q1] = P(r, [[1, 3], [2, 5], [1, 4], [3, 8], [1, 2], [2, 7]]), [p2, q2] = P(r, [[1, 2], [3, 4], [2, 3], [1, 3], [3, 5]]); const left = (q1 - p1) * (q2 - p2), t = R(r, 2, 6); const tot = q1 * q2 * t, con = left * t;
        return { t: "num", q: `Một cửa hàng có một số gạo. Ngày thứ nhất bán ${M(F(p1, q1))} số gạo, ngày thứ hai bán ${M(F(p2, q2))} số gạo còn lại. Cuối cùng cửa hàng còn ${M(con)} kg gạo. Hỏi lúc đầu cửa hàng có bao nhiêu ki-lô-gam gạo?`, a: tot,
          lg: `Bước 1: Sau ngày 1 còn ${M("1 - " + F(p1, q1) + " = " + F(q1 - p1, q1))} số gạo.\nBước 2: Sau ngày 2 còn ${M(F(q2 - p2, q2) + " \\cdot " + F(q1 - p1, q1) + " = " + F(left, q1 * q2))} số gạo.\nBước 3: Số gạo lúc đầu: ${M(con + " : " + F(left, q1 * q2) + " = " + tot)} (kg).\nKết luận: ${tot} kg.` }; }
    ]
  ];
  const BAO7 = ["$\\dfrac ab + \\dfrac cd = \\dfrac{ad + bc}{bd}$ (quy đồng rồi cộng tử)",
    "$\\dfrac ab \\cdot \\dfrac cd = \\dfrac{ac}{bd}$; $\\ \\dfrac ab : \\dfrac cd = \\dfrac ab \\cdot \\dfrac dc$",
    "$x^m \\cdot x^n = x^{m+n}$; $\\ (x^m)^n = x^{m \\cdot n}$; $\\ \\left(\\dfrac ab\\right)^n = \\dfrac{a^n}{b^n}$",
    "Chuyển vế phải đổi dấu: $x + a = b$ thì $x = b - a$",
    "Số đối của $a$ là $-a$; $\\ X^2 = c^2$ thì $X = c$ hoặc $X = -c$"];

  /* =====================================================================
     LỚP 8 – CHƯƠNG I. ĐA THỨC
     ===================================================================== */
  const L8 = [
    [ // 1. nhận biết đơn thức
      r => { const a = RN(r, -9, 9), m = R(r, 1, 4), k = R(r, 1, 3); const good = M(mono(a, m, k));
        const bad = [M("x " + sg(R(r, 1, 9)) + " y"), M("\\dfrac{" + R(r, 2, 9) + "}{x}"), M(pw("x", R(r, 2, 3)) + " - " + R(r, 1, 9)), M("x(y + " + R(r, 1, 5) + ")")];
        return { t: "mc", q: "Biểu thức nào sau đây là **đơn thức**?", a: good, d: SH(r, bad).slice(0, 3),
          lg: `Bước 1: Đơn thức là biểu thức chỉ gồm một số, một biến hoặc một tích giữa các số và các biến.\nBước 2: Các biểu thức còn lại có phép cộng, trừ hoặc biến ở mẫu.\nKết luận: ${good} là đơn thức.` }; },
      r => { const yes = r() < 0.5, e = yes ? mono(RN(r, -9, 9), R(r, 1, 3), R(r, 1, 3)) : P(r, ["x + 2y", "\\dfrac{3}{xy}", "x^2 - y", "2x - 1"]);
        return { t: "tf", q: `Biểu thức ${M(e)} là một đơn thức. Đúng hay sai?`, a: yes,
          lg: `Bước 1: Đơn thức không chứa phép cộng, trừ và không có biến ở mẫu.\nKết luận: Khẳng định ${yes ? "ĐÚNG" : "SAI"}.` }; }
    ],
    [ // 2. bậc, hệ số
      r => { const a = RN(r, -9, 9), m = R(r, 1, 6), k = R(r, 1, 5); return { t: "num", q: `Bậc của đơn thức ${M(mono(a, m, k))} là`, a: m + k,
        lg: `Bước 1: Bậc của đơn thức (hệ số khác 0) là tổng số mũ của các biến.\nBước 2: ${M(m + " + " + k + " = " + (m + k))}.\nKết luận: Bậc ${m + k}.` }; },
      r => { const a = RN(r, -12, 12), m = R(r, 1, 4), k = R(r, 1, 4), b = RN(r, -5, 5); return { t: "mc", q: `Hệ số của đơn thức ${M(a + pw("x", m) + pw("y", k) + " \\cdot " + par(b) + "x")} (sau khi thu gọn) là`, a: M(a * b), d: uniq(a * b, [a + b, a, b, -a * b]).map(M).slice(0, 3),
        lg: `Bước 1: Thu gọn: nhân các hệ số với nhau: ${M(a + " \\cdot " + par(b) + " = " + a * b)}.\nKết luận: Hệ số là ${a * b}.` }; }
    ],
    [ // 3. đồng dạng
      r => { const m = R(r, 1, 4), k = R(r, 1, 4), a = RN(r, -9, 9), b = RN(r, -9, 9); const good = M(mono(b, m, k));
        const bad = uniq(good, [M(mono(b, k, m)), M(mono(b, m + 1, k)), M(mono(b, m, k + 1)), M(mono(a, m, 0))]).slice(0, 3);
        return { t: "mc", q: `Đơn thức nào **đồng dạng** với ${M(mono(a, m, k))}?`, a: good, d: bad,
          lg: `Bước 1: Hai đơn thức đồng dạng có hệ số khác 0 và có cùng phần biến.\nBước 2: Phần biến cần tìm là ${M(pw("x", m) + pw("y", k))}.\nKết luận: ${good}.` }; },
      r => { const m = R(r, 1, 3), k = R(r, 1, 3), a = RN(r, -9, 9), b = RN(r, -9, 9); const good = mono(b, m, k);
        return { t: "fill", q: `Kéo thả đơn thức **đồng dạng** với ${M(mono(a, m, k))} vào ô trống: [[1]]`, slots: [M(good)], extra: uniq(M(good), [M(mono(b, k + 1, m)), M(mono(b, m, k + 1)), M(mono(a, m + 1, k))]).slice(0, 3),
          lg: `Bước 1: Cần đơn thức có phần biến ${M(pw("x", m) + pw("y", k))}.\nKết luận: ${M(good)}.` }; }
    ],
    [ // 4. thu gọn tổng đơn thức đồng dạng
      r => { const m = R(r, 1, 4), k = R(r, 1, 3), a = RN(r, -9, 9), b = RN(r, -9, 9), c = RN(r, -9, 9); const s = a + b + c, ans = s === 0 ? "0" : mono(s, m, k);
        return { t: "mc", q: `Thu gọn: ${M(mono(a, m, k) + " " + (b < 0 ? "" : "+ ") + mono(b, m, k) + " " + (c < 0 ? "" : "+ ") + mono(c, m, k))}`, a: M(ans), d: uniq(M(ans), [M(mono(a + b - c || 1, m, k)), M(mono(s || 2, m * 3, k * 3)), M(mono(-s || 3, m, k)), M(mono(a * b * c || 4, m, k))]).slice(0, 3),
          lg: `Bước 1: Cộng các hệ số, giữ nguyên phần biến: ${M("(" + a + " " + sg(b) + " " + sg(c) + ")" + pw("x", m) + pw("y", k))}.\nKết luận: ${M(ans)}.` }; },
      r => { const a = RN(r, -9, 9), b = RN(r, -9, 9), c = RN(r, -9, 9); return { t: "num", q: `Sau khi thu gọn ${M(T(a, "x^2", true) + T(b, "x", false) + T(c, "x^2", false) + T(-b, "x", false) + " " + sg(R(r, 1, 9)))}, hệ số của ${M("x^2")} là`, a: a + c,
        lg: `Bước 1: Nhóm các hạng tử chứa ${M("x^2")}: ${M("(" + a + " " + sg(c) + ")x^2")}.\nBước 2: Hai hạng tử chứa x triệt tiêu nhau.\nKết luận: Hệ số của ${M("x^2")} là ${a + c}.` }; }
    ],
    [ // 5. bậc đa thức, sắp xếp
      r => { const a = RN(r, 2, 9), b = RN(r, -9, 9), c = RN(r, -9, 9), d = RN(r, -9, 9); const P5 = PL([[a, "x^3y"], [b, "x^2y^2"], [c, "xy"], [-a, "x^3y"], [d, "y^2"]]);
        return { t: "num", q: `Bậc của đa thức ${M(P5)} là`, a: 4,
          lg: `Bước 1: Thu gọn: ${M(T(a, "x^3y", true) + T(-a, "x^3y", false))} triệt tiêu nhau.\nBước 2: Còn ${M(PL([[b, "x^2y^2"], [c, "xy"], [d, "y^2"]]))}, hạng tử bậc cao nhất là ${M(T(b, "x^2y^2", true))} có bậc 4.\nKết luận: Bậc của đa thức là 4.` }; },
      r => { const cs = [RN(r, -9, 9), RN(r, -9, 9), RN(r, -9, 9), RN(r, -9, 9)]; const terms = [[cs[0], "x^4"], [cs[1], "x^3"], [cs[2], "x"], [cs[3], ""]];
        return { t: "order", q: "Kéo thả để sắp xếp các hạng tử của đa thức theo **luỹ thừa giảm dần** của biến x:", items: terms.map(([c, v]) => M(T(c, v, true) || String(c))),
          lg: `Bước 1: Bậc của các hạng tử lần lượt là 4, 3, 1, 0.\nKết luận: ${M(PL(terms))}.` }; }
    ],
    [ // 6. giá trị đa thức
      r => { const a = RN(r, -5, 5), b = RN(r, -6, 6), c = RN(r, -9, 9), x = RN(r, -3, 3), y = RN(r, -3, 3); const v = a * x * x * y + b * x * y + c;
        return { t: "num", q: `Tính giá trị của đa thức ${M("P = " + PL([[a, "x^2y"], [b, "xy"], [c, ""]]))} tại ${M("x = " + x)}, ${M("y = " + y)}.`, a: v,
          lg: `Bước 1: Thay ${M("x = " + x + ", y = " + y)}: ${M("P = " + a + " \\cdot " + par(x) + "^2 \\cdot " + par(y) + " " + sg(b) + " \\cdot " + par(x) + " \\cdot " + par(y) + " " + sg(c))}.\nBước 2: ${M("P = " + a * x * x * y + " " + sg(b * x * y) + " " + sg(c))}.\nKết luận: ${M("P = " + v)}.` }; }
    ],
    [ // 7. nhân đơn thức với đa thức
      r => { const a = RN(r, -6, 6), b = RN(r, -7, 7), c = RN(r, -9, 9); const ans = PL([[a * b, "x^2"], [a * c, "x"]]);
        return { t: "mc", q: `Kết quả của phép nhân ${M(T(a, "x", true) + "(" + PL([[b, "x"], [c, ""]]) + ")")} là`, a: M(ans), d: uniq(M(ans), [M(PL([[a * b, "x^2"], [c, ""]])), M(PL([[a * b, "x"], [a * c, ""]])), M(PL([[a * b, "x^2"], [-a * c, "x"]])), M(PL([[a + b, "x^2"], [a * c, "x"]]))]).slice(0, 3),
          lg: `Bước 1: ${M("A(B + C) = AB + AC")}.\nBước 2: ${M(T(a, "x", true) + " \\cdot " + T(b, "x", true) + " = " + T(a * b, "x^2", true))}; ${M(T(a, "x", true) + " \\cdot " + par(c) + " = " + T(a * c, "x", true))}.\nKết luận: ${M(ans)}.` }; },
      r => { const a = R(r, 2, 6), b = R(r, 2, 7), c = RN(r, -9, 9); const t2 = T(a * c, "x", false).trim();
        return { t: "fill", q: `Kéo thả hạng tử thích hợp vào ô trống: ${M(a + "x(" + b + "x " + sg(c) + ") = " + a * b + "x^2")} [[1]]`, slots: [M(t2)], extra: uniq(M(t2), [M(T(-a * c, "x", false).trim()), M(T(c, "x", false).trim()), M(T(a * c, "", false).trim())]).slice(0, 3),
          lg: `Bước 1: ${M(a + "x \\cdot " + par(c) + " = " + T(a * c, "x", true))}.\nKết luận: Ô trống là ${M(t2)}.` }; }
    ],
    [ // 8. nhân đa thức
      r => { const a = RN(r, -7, 7), b = RN(r, -7, 7); const ans = PL([[1, "x^2"], [a + b, "x"], [a * b, ""]]);
        return { t: "mc", q: `Kết quả của phép nhân ${M("(x " + sg(a) + ")(x " + sg(b) + ")")} là`, a: M(ans), d: uniq(M(ans), [M(PL([[1, "x^2"], [a * b, "x"], [a + b, ""]])), M(PL([[1, "x^2"], [a + b, ""]])), M(PL([[1, "x^2"], [a - b, "x"], [a * b, ""]])), M(PL([[1, "x^2"], [a + b, "x"], [-a * b, ""]]))]).slice(0, 3),
          lg: `Bước 1: ${M("(x + a)(x + b) = x^2 + bx + ax + ab")}.\nBước 2: ${M("x^2 " + sg(b) + "x " + sg(a) + "x " + sg(a * b))}.\nKết luận: ${M(ans)}.` }; },
      r => { const a = RN(r, -7, 7), b = RN(r, -7, 7), k = R(r, 2, 5); return { t: "num", q: `Hệ số của ${M("x")} trong kết quả của phép nhân ${M("(" + k + "x " + sg(a) + ")(x " + sg(b) + ")")} là`, a: k * b + a,
        lg: `Bước 1: Khai triển: ${M(k + "x^2 " + sg(k * b) + "x " + sg(a) + "x " + sg(a * b))}.\nBước 2: Hệ số của x: ${M(k * b + " " + sg(a) + " = " + (k * b + a))}.\nKết luận: ${k * b + a}.` }; }
    ],
    [ // 9. chia đa thức cho đơn thức
      r => { const c = RN(r, -4, 4), p = RN(r, -5, 5), q = RN(r, -5, 5); const A = PL([[c * p, "x^3y^2"], [c * q, "x^2y"]]), ans = PL([[p, "x^2y"], [q, "x"]]);
        return { t: "mc", q: `Kết quả của phép chia ${M("(" + A + ") : (" + T(c, "xy", true) + ")")} là`, a: M(ans), d: uniq(M(ans), [M(PL([[p, "x^2y"], [q, "xy"]])), M(PL([[p, "x^3y"], [q, "x"]])), M(PL([[-p, "x^2y"], [-q, "x"]])), M(PL([[p, "x^2"], [q, "x"]]))]).slice(0, 3),
          lg: `Bước 1: Chia từng hạng tử cho ${M(T(c, "xy", true))}.\nBước 2: ${M(T(c * p, "x^3y^2", true) + " : " + T(c, "xy", true) + " = " + T(p, "x^2y", true))}; ${M(T(c * q, "x^2y", true) + " : " + T(c, "xy", true) + " = " + T(q, "x", true))}.\nKết luận: ${M(ans)}.` }; }
    ],
    [ // 10. tìm x
      r => { let a, b, c, x, k; do { a = RN(r, -6, 6); b = RN(r, -6, 6); c = RN(r, -6, 6); k = a + b - c; } while (k === 0); x = RN(r, -6, 6); const d = k * x + a * b;
        return { t: "num", q: `Tìm ${M("x")}, biết ${M("(x " + sg(a) + ")(x " + sg(b) + ") - x(x " + sg(c) + ") = " + d)}.`, a: x,
          lg: `Bước 1: Khai triển: ${M("x^2 " + sg(a + b) + "x " + sg(a * b) + " - x^2 " + sg(-c) + "x = " + d)}.\nBước 2: Thu gọn: ${M(T(k, "x", true) + " " + sg(a * b) + " = " + d)}.\nBước 3: ${M(T(k, "x", true) + " = " + (d - a * b))}, nên ${M("x = " + x)}.\nKết luận: ${M("x = " + x)}.` }; }
    ]
  ];
  const BAO8 = ["Đơn thức đồng dạng: cộng (trừ) các hệ số, giữ nguyên phần biến",
    "Bậc của đơn thức = tổng số mũ các biến; bậc của đa thức = bậc của hạng tử bậc cao nhất (sau khi thu gọn)",
    "$A(B + C) = AB + AC$",
    "$(A + B)(C + D) = AC + AD + BC + BD$",
    "$x^m : x^n = x^{m-n}$ $(m \\ge n)$ – chia đa thức cho đơn thức: chia từng hạng tử"];

  /* =====================================================================
     LỚP 9 – CHƯƠNG I. PHƯƠNG TRÌNH VÀ HỆ HAI PHƯƠNG TRÌNH BẬC NHẤT HAI ẨN
     ===================================================================== */
  const eqs = (a, b, c) => PL([[a, "x"], [b, "y"]]) + " = " + c;
  const L9 = [
    [ // 1. nhận biết
      r => { const a = RN(r, -9, 9), b = RN(r, -9, 9), c = R(r, -9, 9); const good = M(eqs(a, b, c));
        return { t: "mc", q: "Phương trình nào sau đây là **phương trình bậc nhất hai ẩn**?", a: good, d: SH(r, [M("x^2 + " + R(r, 1, 5) + "y = " + R(r, 1, 9)), M(R(r, 2, 6) + "xy = " + R(r, 1, 9)), M("\\dfrac{1}{x} + y = " + R(r, 1, 9)), M("x + y^2 = " + R(r, 1, 9))]).slice(0, 3),
          lg: `Bước 1: Phương trình bậc nhất hai ẩn có dạng ${M("ax + by = c")} (a, b không đồng thời bằng 0).\nKết luận: ${good}.` }; },
      r => { const yes = r() < 0.5, e = yes ? eqs(RN(r, -9, 9), RN(r, -9, 9), R(r, -9, 9)) : P(r, ["x^2 - 3y = 1", "2xy + y = 3", "x - \\dfrac{2}{y} = 1"]);
        return { t: "tf", q: `${M(e)} là phương trình bậc nhất hai ẩn. Đúng hay sai?`, a: yes,
          lg: `Bước 1: Dạng ${M("ax + by = c")}, các ẩn chỉ có bậc 1, không nhân với nhau, không ở mẫu.\nKết luận: ${yes ? "ĐÚNG" : "SAI"}.` }; }
    ],
    [ // 2. cặp nghiệm
      r => { const a = RN(r, -5, 5), b = RN(r, -5, 5), x = RN(r, -5, 5), y = RN(r, -5, 5), c = a * x + b * y; const good = M("(" + x + "; " + y + ")");
        const bad = uniq(good, [M("(" + y + "; " + x + ")"), M("(" + (x + 1) + "; " + y + ")"), M("(" + x + "; " + (y - 1) + ")"), M("(" + -x + "; " + y + ")")]).filter(s => { const m = s.match(/\((-?\d+); (-?\d+)\)/); return a * +m[1] + b * +m[2] !== c; }).slice(0, 3);
        return { t: "mc", q: `Cặp số nào là nghiệm của phương trình ${M(eqs(a, b, c))}?`, a: good, d: bad,
          lg: `Bước 1: Thay ${M("x = " + x + ", y = " + y)}: ${M(a + " \\cdot " + par(x) + " " + sg(b) + " \\cdot " + par(y) + " = " + c)} – đúng.\nKết luận: ${good} là nghiệm.` }; },
      r => { const a = RN(r, -5, 5), b = RN(r, -5, 5), x = RN(r, -4, 4), y = RN(r, -4, 4), yes = r() < 0.5, c = a * x + b * y + (yes ? 0 : RN(r, -3, 3));
        return { t: "tf", q: `Cặp số ${M("(" + x + "; " + y + ")")} là nghiệm của phương trình ${M(eqs(a, b, c))}. Đúng hay sai?`, a: yes,
          lg: `Bước 1: Thay vào vế trái: ${M(a + " \\cdot " + par(x) + " " + sg(b) + " \\cdot " + par(y) + " = " + (a * x + b * y))}.\nBước 2: So với vế phải ${c}: ${yes ? "bằng nhau" : "khác nhau"}.\nKết luận: ${yes ? "ĐÚNG" : "SAI"}.` }; }
    ],
    [ // 3. nghiệm từ hình vẽ
      r => { const px = RN(r, -4, 4), py = RN(r, -4, 4); let a1 = RN(r, -2, 2), b1 = RN(r, 1, 2), a2 = RN(r, -2, 2), b2 = RN(r, -2, -1); if (a1 * b2 === a2 * b1) a2 = -a1 || 1;
        const l1 = [a1, b1, a1 * px + b1 * py], l2 = [a2, b2, a2 * px + b2 * py], good = M("(" + px + "; " + py + ")");
        return { t: "mc", q: `Hình vẽ là hai đường thẳng ${M(eqs(l1[0], l1[1], l1[2]))} và ${M(eqs(l2[0], l2[1], l2[2]))}. Nghiệm của hệ gồm hai phương trình đó là`, fig: figHaiDuong(l1, l2, px, py), a: good, d: uniq(good, [M("(" + py + "; " + px + ")"), M("(" + -px + "; " + py + ")"), M("(" + px + "; " + -py + ")"), M("(" + (px + 1) + "; " + py + ")")]).slice(0, 3),
          lg: `Bước 1: Nghiệm của hệ là toạ độ giao điểm của hai đường thẳng.\nBước 2: Đọc trên hình: giao điểm có hoành độ ${px}, tung độ ${py}.\nKết luận: Nghiệm là ${good}.` }; }
    ],
    [ // 4. hệ đơn giản
      r => { const x = RN(r, -9, 9), y = RN(r, -9, 9); const good = M("(" + x + "; " + y + ")");
        return { t: "mc", q: `Nghiệm của hệ ${M("\\begin{cases} x + y = " + (x + y) + " \\\\ x - y = " + (x - y) + " \\end{cases}")} là`, a: good, d: uniq(good, [M("(" + y + "; " + x + ")"), M("(" + (x + y) + "; " + (x - y) + ")"), M("(" + -x + "; " + -y + ")"), M("(" + x + "; " + -y + ")")]).slice(0, 3),
          lg: `Bước 1: Cộng hai phương trình: ${M("2x = " + 2 * x)}, nên ${M("x = " + x)}.\nBước 2: ${M("y = " + (x + y) + " - " + par(x) + " = " + y)}.\nKết luận: ${good}.` }; },
      r => { const x = RN(r, -9, 9), y = RN(r, -9, 9), k = R(r, 2, 4); return { t: "num", q: `Cho ${M("(x_0; y_0)")} là nghiệm của hệ ${M("\\begin{cases} x + " + k + "y = " + (x + k * y) + " \\\\ x - y = " + (x - y) + " \\end{cases}")}. Tính ${M("x_0 + y_0")}.`, a: x + y,
        lg: `Bước 1: Trừ hai phương trình: ${M((k + 1) + "y = " + (k + 1) * y)}, nên ${M("y = " + y)}.\nBước 2: ${M("x = " + (x - y) + " + " + par(y) + " = " + x)}.\nKết luận: ${M("x_0 + y_0 = " + (x + y))}.` }; }
    ],
    [ // 5. phương pháp thế
      r => { const m = RN(r, -3, 3), x = RN(r, -5, 5), nn = R(r, -6, 6), y = m * x + nn, a = RN(r, -4, 4), b = RN(r, -4, 4); if (a + b * m === 0) return L9[4][0](() => (r() + 0.37) % 1);
        const c = a * x + b * y, good = M("(" + x + "; " + y + ")");
        return { t: "mc", q: `Giải hệ ${M("\\begin{cases} y = " + PL([[m, "x"], [nn, ""]]) + " \\\\ " + eqs(a, b, c) + " \\end{cases}")}. Nghiệm của hệ là`, a: good, d: uniq(good, [M("(" + y + "; " + x + ")"), M("(" + x + "; " + -y + ")"), M("(" + (x + 1) + "; " + (y + m) + ")"), M("(" + -x + "; " + (nn - m * x) + ")")]).slice(0, 3),
          lg: `Bước 1: Thế ${M("y = " + PL([[m, "x"], [nn, ""]]))} vào phương trình thứ hai: ${M(T(a, "x", true) + " " + sg(b) + "(" + PL([[m, "x"], [nn, ""]]) + ") = " + c)}.\nBước 2: ${M(T(a + b * m, "x", true) + " = " + (c - b * nn))}, nên ${M("x = " + x)}.\nBước 3: ${M("y = " + m + " \\cdot " + par(x) + " " + sg(nn) + " = " + y)}.\nKết luận: ${good}.` }; },
      r => ({ t: "order", fixed: true, q: "Kéo thả để sắp xếp đúng **các bước giải hệ bằng phương pháp thế**:", items: ["Từ một phương trình, biểu diễn một ẩn theo ẩn kia", "Thế vào phương trình còn lại, được phương trình một ẩn", "Giải phương trình một ẩn đó", "Thay giá trị vừa tìm để tìm ẩn còn lại và kết luận"],
        lg: "Kết luận: Biểu diễn → Thế → Giải phương trình một ẩn → Tìm ẩn còn lại." })
    ],
    [ // 6. cộng đại số
      r => { let a1, b1, a2, b2; do { a1 = RN(r, -5, 5); b1 = RN(r, -5, 5); a2 = RN(r, -5, 5); b2 = RN(r, -5, 5); } while (a1 * b2 - a2 * b1 === 0); const x = RN(r, -5, 5), y = RN(r, -5, 5);
        const c1 = a1 * x + b1 * y, c2 = a2 * x + b2 * y, good = M("(" + x + "; " + y + ")");
        return { t: "mc", q: `Nghiệm của hệ ${M("\\begin{cases} " + eqs(a1, b1, c1) + " \\\\ " + eqs(a2, b2, c2) + " \\end{cases}")} là`, a: good, d: uniq(good, [M("(" + y + "; " + x + ")"), M("(" + -x + "; " + y + ")"), M("(" + x + "; " + -y + ")"), M("(" + -y + "; " + -x + ")")]).filter(s => { const m = s.match(/\((-?\d+); (-?\d+)\)/); return !(a1 * +m[1] + b1 * +m[2] === c1 && a2 * +m[1] + b2 * +m[2] === c2); }).slice(0, 3),
          lg: `Bước 1: Nhân hai vế phương trình (1) với ${par(a2)} và phương trình (2) với ${par(a1)} để hệ số của x bằng nhau.\nBước 2: Trừ từng vế: ${M((b1 * a2 - b2 * a1) + "y = " + (c1 * a2 - c2 * a1))}, nên ${M("y = " + y)}.\nBước 3: Thay vào (1): ${M("x = " + x)}.\nKết luận: ${good}.` }; },
      r => { const x = RN(r, -6, 6), y = RN(r, -6, 6), a = R(r, 2, 5), b = R(r, 2, 5); return { t: "num", q: `Cho ${M("(x_0; y_0)")} là nghiệm của hệ ${M("\\begin{cases} " + eqs(a, b, a * x + b * y) + " \\\\ " + eqs(a, -b, a * x - b * y) + " \\end{cases}")}. Tính ${M("x_0 \\cdot y_0")}.`, a: x * y,
        lg: `Bước 1: Cộng hai phương trình: ${M(2 * a + "x = " + 2 * a * x)}, nên ${M("x = " + x)}.\nBước 2: Trừ hai phương trình: ${M(2 * b + "y = " + 2 * b * y)}, nên ${M("y = " + y)}.\nKết luận: ${M("x_0 \\cdot y_0 = " + x * y)}.` }; }
    ],
    [ // 7. tìm m
      r => { const x = RN(r, -5, 5), y = RN(r, -6, 6), m = RN(r, -6, 6), b = RN(r, -4, 4), c = m * x + b * y;
        return { t: "num", q: `Tìm ${M("m")} để cặp số ${M("(" + x + "; " + y + ")")} là nghiệm của phương trình ${M("mx " + (b < 0 ? "- " + (b === -1 ? "" : -b) : "+ " + (b === 1 ? "" : b)) + "y = " + c)}.`, a: m,
          lg: `Bước 1: Thay ${M("x = " + x + ", y = " + y)}: ${M(par(x) + "m " + sg(b * y) + " = " + c)}.\nBước 2: ${M(par(x) + "m = " + (c - b * y))}, nên ${M("m = " + m)}.\nKết luận: ${M("m = " + m)}.` }; }
    ],
    [ // 8. đường thẳng qua hai điểm
      r => { const a = RN(r, -4, 4), b = R(r, -6, 6), x1 = RN(r, -3, 3); let x2 = RN(r, -3, 3); while (x2 === x1) x2 = RN(r, -3, 3); const y1 = a * x1 + b, y2 = a * x2 + b; const good = M("a = " + a + ",\\ b = " + b);
        return { t: "mc", q: `Đường thẳng ${M("y = ax + b")} đi qua hai điểm ${M("A(" + x1 + "; " + y1 + ")")} và ${M("B(" + x2 + "; " + y2 + ")")}. Khi đó`, a: good, d: uniq(good, [M("a = " + b + ",\\ b = " + a), M("a = " + -a + ",\\ b = " + b), M("a = " + a + ",\\ b = " + -b), M("a = " + (a + 1) + ",\\ b = " + (b - 1))]).slice(0, 3),
          lg: `Bước 1: Thay toạ độ A, B: ${M("\\begin{cases} " + x1 + "a + b = " + y1 + " \\\\ " + x2 + "a + b = " + y2 + " \\end{cases}")}.\nBước 2: Trừ hai phương trình: ${M((x1 - x2) + "a = " + (y1 - y2))}, nên ${M("a = " + a)}; rồi ${M("b = " + b)}.\nKết luận: ${good}.` }; }
    ],
    [ // 9. bài toán thực tế
      r => { const x = R(r, 5, 30), y = R(r, 5, 30); return { t: "num", q: `Vừa gà vừa chó có ${M(x + y)} con, tổng số chân là ${M(2 * x + 4 * y)}. Hỏi có bao nhiêu con gà?`, a: x,
        lg: `Bước 1: Gọi số gà là x, số chó là y: ${M("\\begin{cases} x + y = " + (x + y) + " \\\\ 2x + 4y = " + (2 * x + 4 * y) + " \\end{cases}")}.\nBước 2: Nhân (1) với 2 rồi trừ: ${M("2y = " + 2 * y)}, nên ${M("y = " + y)}; ${M("x = " + x)}.\nKết luận: Có ${x} con gà.` }; },
      r => { const p = R(r, 3, 9) * 1000, q = p + R(r, 2, 8) * 1000, x = R(r, 3, 12), y = R(r, 3, 12); return { t: "num", q: `Bạn An mua ${M(x + y)} cuốn vở gồm hai loại, loại I giá ${M(p.toLocaleString("vi-VN"))} đồng/cuốn, loại II giá ${M(q.toLocaleString("vi-VN"))} đồng/cuốn, hết tất cả ${M((p * x + q * y).toLocaleString("vi-VN"))} đồng. Hỏi An mua bao nhiêu cuốn vở loại II?`, a: y,
        lg: `Bước 1: Gọi số vở loại I, loại II lần lượt là x, y: ${M("x + y = " + (x + y))} và ${M(p + "x + " + q + "y = " + (p * x + q * y))}.\nBước 2: Thế ${M("x = " + (x + y) + " - y")}: ${M((q - p) + "y = " + ((p * x + q * y) - p * (x + y)))}, nên ${M("y = " + y)}.\nKết luận: ${y} cuốn loại II.` }; }
    ],
    [ // 10. số có hai chữ số
      r => { const a = R(r, 1, 8), b = R(r, a + 1, 9), N = 10 * a + b; return { t: "num", q: `Tìm số tự nhiên có hai chữ số, biết tổng hai chữ số bằng ${M(a + b)} và nếu đổi chỗ hai chữ số thì được số mới lớn hơn số ban đầu ${M(9 * (b - a))} đơn vị.`, a: N,
        lg: `Bước 1: Gọi số cần tìm là ${M("\\overline{xy} = 10x + y")}: ${M("x + y = " + (a + b))}.\nBước 2: ${M("(10y + x) - (10x + y) = " + 9 * (b - a))}, nên ${M("y - x = " + (b - a))}.\nBước 3: Giải hệ: ${M("x = " + a + ", y = " + b)}.\nKết luận: Số cần tìm là ${N}.` }; }
    ]
  ];
  const BAO9 = ["Phương trình bậc nhất hai ẩn: $ax + by = c$ ($a$, $b$ không đồng thời bằng 0)",
    "$(x_0; y_0)$ là nghiệm khi $a x_0 + b y_0 = c$",
    "Hai cách giải hệ: phương pháp thế và phương pháp cộng đại số",
    "Nghiệm của hệ là toạ độ giao điểm của hai đường thẳng",
    "Số có hai chữ số: $\\overline{xy} = 10x + y$"];

  /* =====================================================================
     LỚP 10 – CHƯƠNG IV. VECTƠ
     ===================================================================== */
  const pick4 = r => SH(r, ["A", "B", "C", "D", "M", "N", "P", "Q", "E", "F", "H", "K"]).slice(0, 4);
  const pt = (x, y) => "(" + x + "; " + y + ")";
  const L10 = [
    [ // 1. vectơ bằng nhau (hình bình hành)
      r => { const L = pick4(r), [A, B, C, D] = L, k = R(r, 0, 3);
        const ask = [[A + B, D + C], [A + D, B + C], [B + A, C + D], [C + B, D + A]][k], good = M(V(ask[1]));
        return { t: "mc", q: `Cho hình bình hành ${M(A + B + C + D)} (hình vẽ). Vectơ nào **bằng** vectơ ${M(V(ask[0]))}?`, fig: figHBH(L), a: good, d: uniq(good, [M(V(ask[1].split("").reverse().join(""))), M(V(A + C)), M(V(B + D)), M(V(ask[0].split("").reverse().join("")))]).slice(0, 3),
          lg: `Bước 1: Trong hình bình hành, hai cạnh đối song song và bằng nhau.\nBước 2: ${M(V(ask[0]))} và ${M(V(ask[1]))} cùng hướng, cùng độ dài.\nKết luận: ${M(V(ask[0]) + " = " + V(ask[1]))}.` }; },
      r => { const L = pick4(r), [A, B, C, D] = L, yes = r() < 0.5; const rhs = yes ? D + C : C + D;
        return { t: "tf", q: `Cho hình bình hành ${M(A + B + C + D)} (hình vẽ). Khẳng định ${M(V(A + B) + " = " + V(rhs))} đúng hay sai?`, fig: figHBH(L), a: yes,
          lg: `Bước 1: ${M(V(A + B))} cùng hướng với ${M(V(D + C))} (ngược hướng với ${M(V(C + D))}).\nKết luận: ${yes ? "ĐÚNG" : "SAI"}.` }; }
    ],
    [ // 2. đếm vectơ, cùng hướng
      r => { const k = R(r, 3, 15); return { t: "num", q: `Cho ${M(k)} điểm phân biệt. Có bao nhiêu vectơ khác ${M("\\vec 0")} có điểm đầu và điểm cuối là hai trong ${k} điểm đó?`, a: k * (k - 1),
        lg: `Bước 1: Chọn điểm đầu: ${k} cách; chọn điểm cuối khác điểm đầu: ${k - 1} cách.\nKết luận: ${M(k + " \\cdot " + (k - 1) + " = " + k * (k - 1))} vectơ.` }; },
      r => { const [A, B, C] = pick4(r); const good = M(V(A + B) + " \\text{ và } " + V(B + C));
        return { t: "mc", q: `Cho ba điểm ${M(A + ", " + B + ", " + C)} thẳng hàng, ${M(B)} nằm giữa ${M(A)} và ${M(C)}. Cặp vectơ nào **cùng hướng**?`, a: good, d: [M(V(A + B) + " \\text{ và } " + V(C + A)), M(V(B + A) + " \\text{ và } " + V(B + C)), M(V(C + B) + " \\text{ và } " + V(A + C))],
          lg: `Bước 1: ${M(V(A + B))} và ${M(V(B + C))} đều có hướng từ ${A} về phía ${C}.\nKết luận: ${good}.` }; }
    ],
    [ // 3. độ dài vectơ
      r => { const [a, b, c] = P(r, [[3, 4, 5], [6, 8, 10], [5, 12, 13], [9, 12, 15], [8, 15, 17], [12, 16, 20]]), [A, B, C, D] = pick4(r);
        return { t: "mc", q: `Cho hình chữ nhật ${M(A + B + C + D)} có ${M(A + B + " = " + a)}, ${M(B + C + " = " + b)}. Độ dài vectơ ${M(V(A + C))} là`, a: M(c), d: [M(a + b), M(b - a), M(a * b)],
          lg: `Bước 1: ${M("|" + V(A + C) + "| = " + A + C)}, đường chéo hình chữ nhật.\nBước 2: Pythagore: ${M(A + C + " = \\sqrt{" + a + "^2 + " + b + "^2} = " + c)}.\nKết luận: ${c}.` }; },
      r => { const a = R(r, 2, 9), [A, B, C, D] = pick4(r); return { t: "mc", q: `Cho hình vuông ${M(A + B + C + D)} cạnh ${M(a)}. Độ dài vectơ ${M(V(A + B) + " + " + V(A + D))} là`, a: M(a + "\\sqrt2"), d: [M(2 * a), M(a), M(a * a)],
        lg: `Bước 1: Quy tắc hình bình hành: ${M(V(A + B) + " + " + V(A + D) + " = " + V(A + C))}.\nBước 2: ${M(A + C + " = " + a + "\\sqrt2")} (đường chéo hình vuông).\nKết luận: ${M(a + "\\sqrt2")}.` }; }
    ],
    [ // 4. quy tắc ba điểm, quy tắc hiệu
      r => { const [A, B, C, X] = pick4(r); return { t: "fill", q: `Kéo thả vectơ thích hợp vào ô trống (quy tắc ba điểm): ${M(V(A + B) + " +")} [[1]] ${M("= " + V(A + C))}`, slots: [M(V(B + C))], extra: [M(V(C + B)), M(V(A + C)), M(V(B + X))],
        lg: `Bước 1: Quy tắc ba điểm: ${M(V(A + B) + " + " + V(B + C) + " = " + V(A + C))}.\nKết luận: Ô trống là ${M(V(B + C))}.` }; },
      r => { const [M1, N, Pp] = pick4(r); const good = M(V(Pp + N));
        return { t: "mc", q: `Với ba điểm ${M(M1 + ", " + N + ", " + Pp)} bất kì, ${M(V(M1 + N) + " - " + V(M1 + Pp))} bằng`, a: good, d: [M(V(N + Pp)), M(V(Pp + M1)), M(V(N + M1))],
          lg: `Bước 1: Quy tắc hiệu: ${M(V("OB") + " - " + V("OA") + " = " + V("AB"))}.\nBước 2: ${M(V(M1 + N) + " - " + V(M1 + Pp) + " = " + V(Pp + N))}.\nKết luận: ${good}.` }; }
    ],
    [ // 5. quy tắc hình bình hành
      r => { const L = pick4(r), [A, B, C, D] = L; const good = M(V(A + C));
        return { t: "mc", q: `Cho hình bình hành ${M(A + B + C + D)} (hình vẽ). Tổng ${M(V(A + B) + " + " + V(A + D))} bằng`, fig: figHBH(L), a: good, d: [M(V(B + D)), M(V(C + A)), M(V(D + B))],
          lg: `Bước 1: Quy tắc hình bình hành: ${M(V(A + B) + " + " + V(A + D) + " = " + V(A + C))}.\nKết luận: ${good}.` }; },
      r => { const L = pick4(r), [A, B, C, D] = L; return { t: "fill", q: `Cho hình bình hành ${M(A + B + C + D)}. Kéo thả vectơ thích hợp vào ô trống: ${M(V(B + A) + " + " + V(B + C) + " = ")} [[1]]`, fig: figHBH(L), slots: [M(V(B + D))], extra: [M(V(A + C)), M(V(D + B)), M(V(C + A))],
        lg: `Bước 1: Hình bình hành ${A + B + C + D} có hai cạnh chung đỉnh ${B} là ${B + A}, ${B + C}.\nBước 2: Quy tắc hình bình hành tại đỉnh ${B}: ${M(V(B + A) + " + " + V(B + C) + " = " + V(B + D))}.\nKết luận: ${M(V(B + D))}.` }; }
    ],
    [ // 6. trung điểm, trọng tâm
      r => { const [A, B, C, G0] = pick4(r), G = "G", Mm = "M", k = R(r, 0, 1); const tri = A + B + C;
        if (k === 0) { const fr = P(r, [["\\dfrac23", 1], ["\\dfrac13", 2]]); const t1 = fr[1] === 1 ? V(A + G) + " = \\dfrac23 " + V(A + Mm) : V(G + Mm) + " = \\dfrac13 " + V(A + Mm);
          const bad = fr[1] === 1 ? [V(A + G) + " = \\dfrac12 " + V(A + Mm), V(A + G) + " = \\dfrac13 " + V(A + Mm), V(A + G) + " = -\\dfrac23 " + V(A + Mm)] : [V(G + Mm) + " = \\dfrac12 " + V(A + Mm), V(G + Mm) + " = \\dfrac23 " + V(A + Mm), V(G + Mm) + " = -\\dfrac13 " + V(A + Mm)];
          return { t: "mc", q: `Cho tam giác ${M(tri)} có trọng tâm ${M(G)}, ${M(A + Mm)} là đường trung tuyến. Khẳng định nào đúng?`, a: M(t1), d: bad.map(M),
            lg: `Bước 1: Trọng tâm ${G} nằm trên trung tuyến ${A + Mm}, ${M(A + G + " = \\dfrac23 " + A + Mm)} và ${M(G + Mm + " = \\dfrac13 " + A + Mm)}.\nBước 2: Các vectơ ${M(V(A + G))}, ${M(V(G + Mm))}, ${M(V(A + Mm))} cùng hướng.\nKết luận: ${M(t1)}.` }; }
        const good = M(V(G + A) + " + " + V(G + B) + " + " + V(G + C) + " = \\vec 0");
        return { t: "mc", q: `Cho tam giác ${M(tri)} có trọng tâm ${M(G)}. Khẳng định nào đúng?`, a: good, d: [M(V(G + A) + " + " + V(G + B) + " = " + V(G + C)), M(V(A + G) + " + " + V(B + G) + " = " + V(G + C)).replace(V(G + C), V(G + C)), M(V(G + A) + " + " + V(G + B) + " + " + V(G + C) + " = " + V(A + B))].map((x, i) => i === 1 ? M(V(A + G) + " + " + V(B + G) + " = " + V(C + G)) : x),
          lg: `Bước 1: Tính chất trọng tâm tam giác.\nKết luận: ${good}.` }; },
      r => { const [I, A, B] = ["I", ...pick4(r).filter(x => x !== "I").slice(0, 2)], yes = r() < 0.5;
        return { t: "tf", q: `Cho ${M(I)} là trung điểm của đoạn thẳng ${M(A + B)}. Khẳng định ${M(yes ? V(I + A) + " + " + V(I + B) + " = \\vec 0" : V(I + A) + " = " + V(I + B))} đúng hay sai?`, a: yes,
          lg: `Bước 1: ${M(V(I + A))} và ${M(V(I + B))} ngược hướng, cùng độ dài, nên ${M(V(I + A) + " + " + V(I + B) + " = \\vec 0")}.\nKết luận: ${yes ? "ĐÚNG" : "SAI"}.` }; }
    ],
    [ // 7. toạ độ: phép toán
      r => { const a = [RN(r, -5, 5), RN(r, -5, 5)], b = [RN(r, -5, 5), RN(r, -5, 5)], k = R(r, 2, 3); const res = [a[0] + k * b[0], a[1] + k * b[1]], good = M(pt(res[0], res[1]));
        return { t: "mc", q: `Cho ${M("\\vec a = " + pt(a[0], a[1]))}, ${M("\\vec b = " + pt(b[0], b[1]))}. Toạ độ của vectơ ${M("\\vec a + " + k + "\\vec b")} là`, a: good, d: uniq(good, [M(pt(a[0] + b[0], a[1] + b[1])), M(pt(k * a[0] + b[0], k * a[1] + b[1])), M(pt(a[0] - k * b[0], a[1] - k * b[1])), M(pt(res[1], res[0]))]).slice(0, 3),
          lg: `Bước 1: ${M(k + "\\vec b = " + pt(k * b[0], k * b[1]))}.\nBước 2: Cộng từng toạ độ: ${M(pt(a[0] + " " + sg(k * b[0]), a[1] + " " + sg(k * b[1])))}.\nKết luận: ${good}.` }; },
      r => { const A = [RN(r, -6, 6), RN(r, -6, 6)], B = [RN(r, -6, 6), RN(r, -6, 6)]; const good = M(pt(B[0] - A[0], B[1] - A[1]));
        return { t: "mc", q: `Cho ${M("A" + pt(A[0], A[1]))}, ${M("B" + pt(B[0], B[1]))}. Toạ độ vectơ ${M(V("AB"))} là`, a: good, d: uniq(good, [M(pt(A[0] - B[0], A[1] - B[1])), M(pt(A[0] + B[0], A[1] + B[1])), M(pt(B[1] - A[1], B[0] - A[0]))]).slice(0, 3),
          lg: `Bước 1: ${M(V("AB") + " = (x_B - x_A; y_B - y_A)")}.\nKết luận: ${good}.` }; }
    ],
    [ // 8. trung điểm, trọng tâm theo toạ độ
      r => { const G = [RN(r, -3, 3), RN(r, -3, 3)], A = [RN(r, -6, 6), RN(r, -6, 6)], B = [RN(r, -6, 6), RN(r, -6, 6)], C = [3 * G[0] - A[0] - B[0], 3 * G[1] - A[1] - B[1]], good = M(pt(G[0], G[1]));
        return { t: "mc", q: `Cho tam giác ${M("ABC")} có ${M("A" + pt(A[0], A[1]))}, ${M("B" + pt(B[0], B[1]))}, ${M("C" + pt(C[0], C[1]))}. Toạ độ trọng tâm ${M("G")} là`, a: good, d: uniq(good, [M(pt(A[0] + B[0] + C[0], A[1] + B[1] + C[1])), M(pt(G[1], G[0])), M(pt(-G[0], -G[1])), M(pt(G[0] + 1, G[1]))]).slice(0, 3),
          lg: `Bước 1: ${M("x_G = \\dfrac{x_A + x_B + x_C}{3} = \\dfrac{" + (A[0] + B[0] + C[0]) + "}{3} = " + G[0])}.\nBước 2: ${M("y_G = \\dfrac{" + (A[1] + B[1] + C[1]) + "}{3} = " + G[1])}.\nKết luận: ${M("G" + pt(G[0], G[1]))}.` }; },
      r => { const A = [RN(r, -7, 7), RN(r, -7, 7)]; let B = [RN(r, -7, 7), RN(r, -7, 7)]; if ((A[0] + B[0]) % 2) B[0]++; if ((A[1] + B[1]) % 2) B[1]++; const I = [(A[0] + B[0]) / 2, (A[1] + B[1]) / 2];
        return { t: "num", q: `Cho ${M("A" + pt(A[0], A[1]))}, ${M("B" + pt(B[0], B[1]))}. Gọi ${M("I(a; b)")} là trung điểm của ${M("AB")}. Tính ${M("a + b")}.`, a: I[0] + I[1],
          lg: `Bước 1: ${M("I = \\left(\\dfrac{x_A + x_B}{2}; \\dfrac{y_A + y_B}{2}\\right) = " + pt(I[0], I[1]))}.\nKết luận: ${M("a + b = " + (I[0] + I[1]))}.` }; }
    ],
    [ // 9. tích vô hướng
      r => { const a = [RN(r, -6, 6), RN(r, -6, 6)], b = [RN(r, -6, 6), RN(r, -6, 6)]; return { t: "num", q: `Cho ${M("\\vec u = " + pt(a[0], a[1]))}, ${M("\\vec v = " + pt(b[0], b[1]))}. Tính tích vô hướng ${M("\\vec u \\cdot \\vec v")}.`, a: a[0] * b[0] + a[1] * b[1],
        lg: `Bước 1: ${M("\\vec u \\cdot \\vec v = x x' + y y'")}.\nBước 2: ${M(a[0] + " \\cdot " + par(b[0]) + " + " + par(a[1]) + " \\cdot " + par(b[1]) + " = " + (a[0] * b[0] + a[1] * b[1]))}.\nKết luận: ${a[0] * b[0] + a[1] * b[1]}.` }; },
      r => { const p = RN(r, -5, 5), q = RN(r, -5, 5), step = Math.abs(q) / gcd(p, q), m = step * RN(r, -3, 3); const k = -(p * m) / q;
        return { t: "num", q: `Cho ${M("\\vec a = " + pt(p, q))}, ${M("\\vec b = (" + m + "; m)")}. Tìm ${M("m")} để ${M("\\vec a \\perp \\vec b")}.`, a: k,
          lg: `Bước 1: ${M("\\vec a \\perp \\vec b \\Leftrightarrow \\vec a \\cdot \\vec b = 0")}.\nBước 2: ${M(p + " \\cdot " + par(m) + " " + sg(q) + "m = 0")}, nên ${M("m = " + k)}.\nKết luận: ${M("m = " + k)}.` }; }
    ],
    [ // 10. tìm D để ABCD là hình bình hành
      r => { const A = [RN(r, -6, 6), RN(r, -6, 6)], B = [RN(r, -6, 6), RN(r, -6, 6)], C = [RN(r, -6, 6), RN(r, -6, 6)]; if ((B[0] - A[0]) * (C[1] - A[1]) === (B[1] - A[1]) * (C[0] - A[0])) C[0] += 3;
        const D = [A[0] + C[0] - B[0], A[1] + C[1] - B[1]], good = M("D" + pt(D[0], D[1]));
        return { t: "mc", q: `Cho ${M("A" + pt(A[0], A[1]))}, ${M("B" + pt(B[0], B[1]))}, ${M("C" + pt(C[0], C[1]))}. Toạ độ điểm ${M("D")} để ${M("ABCD")} là hình bình hành là`, a: good, d: uniq(good, [M("D" + pt(B[0] + C[0] - A[0], B[1] + C[1] - A[1])), M("D" + pt(A[0] + B[0] - C[0], A[1] + B[1] - C[1])), M("D" + pt(B[0] - A[0] - C[0], B[1] - A[1] - C[1]))]).slice(0, 3),
          lg: `Bước 1: ${M("ABCD")} là hình bình hành khi ${M(V("AD") + " = " + V("BC"))}.\nBước 2: ${M(V("BC") + " = " + pt(C[0] - B[0], C[1] - B[1]))}, nên ${M("x_D = " + A[0] + " " + sg(C[0] - B[0]) + " = " + D[0])}, ${M("y_D = " + A[1] + " " + sg(C[1] - B[1]) + " = " + D[1])}.\nKết luận: ${good}.` }; },
      r => { const a = R(r, 2, 15); return { t: "mc", q: `Cho tam giác đều ${M("ABC")} cạnh ${M(a)}. Tích vô hướng ${M(V("AB") + " \\cdot " + V("AC"))} bằng`, a: M(F(a * a, 2)), d: [M(a * a), M("-" + F(a * a, 2)), M(F(a * a, 2) + "\\sqrt3")],
        lg: `Bước 1: ${M(V("AB") + " \\cdot " + V("AC") + " = AB \\cdot AC \\cdot \\cos 60^\\circ")}.\nBước 2: ${M("= " + a + " \\cdot " + a + " \\cdot \\dfrac12 = " + F(a * a, 2))}.\nKết luận: ${M(F(a * a, 2))}.` }; }
    ]
  ];
  const BAO10 = ["Quy tắc ba điểm: $\\overrightarrow{AB} + \\overrightarrow{BC} = \\overrightarrow{AC}$; quy tắc hiệu: $\\overrightarrow{OB} - \\overrightarrow{OA} = \\overrightarrow{AB}$",
    "Hình bình hành $ABCD$: $\\overrightarrow{AB} + \\overrightarrow{AD} = \\overrightarrow{AC}$",
    "$I$ trung điểm $AB$: $\\overrightarrow{IA} + \\overrightarrow{IB} = \\vec 0$; $G$ trọng tâm: $\\overrightarrow{GA} + \\overrightarrow{GB} + \\overrightarrow{GC} = \\vec 0$",
    "$\\overrightarrow{AB} = (x_B - x_A; y_B - y_A)$; $\\ x_G = \\dfrac{x_A + x_B + x_C}{3}$",
    "$\\vec u \\cdot \\vec v = xx' + yy'$; $\\ \\vec u \\perp \\vec v \\Leftrightarrow \\vec u \\cdot \\vec v = 0$"];

  /* =====================================================================
     LỚP 11 – CHƯƠNG I. HÀM SỐ LƯỢNG GIÁC VÀ PHƯƠNG TRÌNH LƯỢNG GIÁC
     ===================================================================== */
  const ANG = [[30, "\\dfrac{\\pi}{6}"], [45, "\\dfrac{\\pi}{4}"], [60, "\\dfrac{\\pi}{3}"], [90, "\\dfrac{\\pi}{2}"], [120, "\\dfrac{2\\pi}{3}"], [135, "\\dfrac{3\\pi}{4}"], [150, "\\dfrac{5\\pi}{6}"], [180, "\\pi"], [210, "\\dfrac{7\\pi}{6}"], [270, "\\dfrac{3\\pi}{2}"], [300, "\\dfrac{5\\pi}{3}"], [360, "2\\pi"]];
  const SIN = { 30: "\\dfrac12", 45: "\\dfrac{\\sqrt2}{2}", 60: "\\dfrac{\\sqrt3}{2}", 90: "1", 120: "\\dfrac{\\sqrt3}{2}", 135: "\\dfrac{\\sqrt2}{2}", 150: "\\dfrac12", 180: "0" };
  const COS = { 30: "\\dfrac{\\sqrt3}{2}", 45: "\\dfrac{\\sqrt2}{2}", 60: "\\dfrac12", 90: "0", 120: "-\\dfrac12", 135: "-\\dfrac{\\sqrt2}{2}", 150: "-\\dfrac{\\sqrt3}{2}", 180: "-1" };
  const L11 = [
    [ // 1. độ → rad
      r => { const [d, rad] = P(r, ANG); const others = SH(r, ANG.filter(x => x[0] !== d)).slice(0, 3).map(x => M(x[1]));
        return { t: "mc", q: `Đổi số đo ${M(d + "^\\circ")} sang radian:`, a: M(rad), d: others, lg: `Bước 1: ${M("180^\\circ = \\pi")} rad, nên ${M("a^\\circ = \\dfrac{a\\pi}{180}")}.\nBước 2: ${M(d + "^\\circ = \\dfrac{" + d + "\\pi}{180} = " + rad)}.\nKết luận: ${M(rad)}.` }; },
      r => { const [d, rad] = P(r, ANG); return { t: "fill", q: `Kéo thả số đo radian thích hợp vào ô trống: ${M(d + "^\\circ = ")} [[1]]`, slots: [M(rad)], extra: SH(r, ANG.filter(x => x[0] !== d)).slice(0, 3).map(x => M(x[1])),
        lg: `Bước 1: ${M(d + "^\\circ = \\dfrac{" + d + "\\pi}{180}")}.\nKết luận: ${M(rad)}.` }; }
    ],
    [ // 2. rad → độ
      r => { const [d, rad] = P(r, ANG); return { t: "num", q: `Đổi ${M(rad)} rad sang độ (chỉ nhập số, không nhập kí hiệu độ):`, a: d, lg: `Bước 1: Thay ${M("\\pi = 180^\\circ")}.\nKết luận: ${M(rad + " = " + d + "^\\circ")}.` }; },
      r => { const [d, rad] = P(r, ANG); const others = SH(r, ANG.filter(x => x[0] !== d)).slice(0, 3).map(x => M(x[0] + "^\\circ"));
        return { t: "mc", q: `Góc ${M(rad)} rad có số đo bằng độ là`, a: M(d + "^\\circ"), d: others, lg: `Bước 1: ${M("\\pi \\text{ rad} = 180^\\circ")}.\nKết luận: ${M(d + "^\\circ")}.` }; }
    ],
    [ // 3. giá trị lượng giác góc đặc biệt
      r => { const d = P(r, [30, 45, 60, 120, 135, 150]), useSin = r() < 0.5, val = (useSin ? SIN : COS)[d], rad = ANG.find(x => x[0] === d)[1];
        const pool = uniq(val, ["\\dfrac12", "\\dfrac{\\sqrt3}{2}", "\\dfrac{\\sqrt2}{2}", "-\\dfrac12", "-\\dfrac{\\sqrt3}{2}", "1", "\\sqrt3"]);
        return { t: "mc", q: `Giá trị của ${M((useSin ? "\\sin" : "\\cos") + " " + rad)} là`, a: M(val), d: SH(r, pool).slice(0, 3).map(M),
          lg: `Bước 1: ${M(rad + " = " + d + "^\\circ")}.\nBước 2: Tra bảng giá trị lượng giác các góc đặc biệt.\nKết luận: ${M((useSin ? "\\sin " : "\\cos ") + rad + " = " + val)}.` }; },
      r => { const d = P(r, [30, 60, 120, 150, 45, 135]), fn = P(r, ["sin", "cos"]), rad = ANG.find(x => x[0] === d)[1], tv = (fn === "sin" ? SIN : COS)[d], fv = (fn === "sin" ? COS : SIN)[d]; const yes = r() < 0.5 || tv === fv, val = yes ? tv : fv;
        return { t: "tf", q: `${M("\\" + fn + " " + rad + " = " + val)}. Đúng hay sai?`, a: yes, lg: `Bước 1: ${M(rad + " = " + d + "^\\circ")}; tra bảng: ${M("\\" + fn + " " + rad + " = " + tv)}.\nKết luận: ${yes ? "ĐÚNG" : "SAI"}.` }; }
    ],
    [ // 4. dấu giá trị lượng giác
      r => { const g = R(r, 1, 4), lims = ["0 < \\alpha < \\dfrac{\\pi}{2}", "\\dfrac{\\pi}{2} < \\alpha < \\pi", "\\pi < \\alpha < \\dfrac{3\\pi}{2}", "\\dfrac{3\\pi}{2} < \\alpha < 2\\pi"][g - 1];
        const sS = g <= 2 ? ">" : "<", sC = g === 1 || g === 4 ? ">" : "<", sT = g === 1 || g === 3 ? ">" : "<", kind = R(r, 0, 2);
        let good, all;
        if (kind === 0) { good = M("\\sin\\alpha " + sS + " 0,\\ \\cos\\alpha " + sC + " 0"); all = [">", "<"].flatMap(a => [">", "<"].map(b => M("\\sin\\alpha " + a + " 0,\\ \\cos\\alpha " + b + " 0"))).filter(x => x !== good); }
        else if (kind === 1) { good = M("\\tan\\alpha " + sT + " 0,\\ \\sin\\alpha " + sS + " 0"); all = [">", "<"].flatMap(a => [">", "<"].map(b => M("\\tan\\alpha " + a + " 0,\\ \\sin\\alpha " + b + " 0"))).filter(x => x !== good); }
        else { good = M("\\cot\\alpha " + sT + " 0,\\ \\cos\\alpha " + sC + " 0"); all = [">", "<"].flatMap(a => [">", "<"].map(b => M("\\cot\\alpha " + a + " 0,\\ \\cos\\alpha " + b + " 0"))).filter(x => x !== good); }
        return { t: "mc", q: `Cho ${M(lims)}. Khẳng định nào đúng?`, a: good, d: all,
          lg: `Bước 1: Điểm biểu diễn góc α nằm ở góc phần tư thứ ${["I", "II", "III", "IV"][g - 1]}.\nBước 2: sin là tung độ, cos là hoành độ; ${M("\\tan\\alpha = \\dfrac{\\sin\\alpha}{\\cos\\alpha}")}, cot cùng dấu với tan.\nKết luận: ${good}.` }; }
    ],
    [ // 5. hệ thức cơ bản
      r => { const [a, b, c] = P(r, [[3, 4, 5], [4, 3, 5], [5, 12, 13], [12, 5, 13], [8, 15, 17], [15, 8, 17], [7, 24, 25], [20, 21, 29], [9, 40, 41]]), q2 = r() < 0.5; const good = M((q2 ? "-" : "") + F(b, c));
        return { t: "mc", q: `Cho ${M("\\sin\\alpha = " + F(a, c))} với ${M(q2 ? "\\dfrac{\\pi}{2} < \\alpha < \\pi" : "0 < \\alpha < \\dfrac{\\pi}{2}")}. Giá trị của ${M("\\cos\\alpha")} là`, a: good, d: uniq(good, [M((q2 ? "" : "-") + F(b, c)), M(F(a, b)), M(F(c, b))]).slice(0, 3),
          lg: `Bước 1: ${M("\\cos^2\\alpha = 1 - \\sin^2\\alpha = 1 - " + F(a * a, c * c) + " = " + F(b * b, c * c))}.\nBước 2: Vì ${q2 ? "α thuộc góc phần tư II nên cos α < 0" : "α thuộc góc phần tư I nên cos α > 0"}.\nKết luận: ${M("\\cos\\alpha = " + (q2 ? "-" : "") + F(b, c))}.` }; }
    ],
    [ // 6. công thức nhân đôi
      r => { const [a, c] = P(r, [[1, 3], [2, 3], [1, 4], [3, 4], [2, 5], [1, 5], [3, 5], [4, 5], [1, 6], [5, 6], [2, 7], [3, 7], [1, 7]]); const v = F(c * c - 2 * a * a, c * c);
        return { t: "mc", q: `Cho ${M("\\sin\\alpha = " + F(a, c))}. Giá trị của ${M("\\cos 2\\alpha")} là`, a: M(v), d: uniq(M(v), [M(F(2 * a, c)), M(F(c * c - a * a, c * c)), M(F(2 * a * a - c * c, c * c)), M(F(1 - 2 * a, c))]).slice(0, 3),
          lg: `Bước 1: ${M("\\cos 2\\alpha = 1 - 2\\sin^2\\alpha")}.\nBước 2: ${M("= 1 - 2 \\cdot " + F(a * a, c * c) + " = " + v)}.\nKết luận: ${M(v)}.` }; },
      r => { const [a, b, c] = P(r, [[3, 4, 5], [4, 3, 5], [5, 12, 13], [12, 5, 13], [8, 15, 17], [15, 8, 17], [7, 24, 25], [20, 21, 29], [9, 40, 41], [12, 35, 37]]).map((x, i, A) => x); const v = F(2 * a * b, c * c);
        return { t: "mc", q: `Cho ${M("\\sin\\alpha = " + F(a, c))}, ${M("\\cos\\alpha = " + F(b, c))}. Giá trị của ${M("\\sin 2\\alpha")} là`, a: M(v), d: uniq(M(v), [M(F(a * b, c * c)), M(F(2 * a, c)), M(F(b * b - a * a, c * c))]).slice(0, 3),
          lg: `Bước 1: ${M("\\sin 2\\alpha = 2\\sin\\alpha\\cos\\alpha")}.\nBước 2: ${M("= 2 \\cdot " + F(a, c) + " \\cdot " + F(b, c) + " = " + v)}.\nKết luận: ${M(v)}.` }; }
    ],
    [ // 7. chu kì
      r => { const k = R(r, 2, 6), f = P(r, ["\\sin", "\\cos", "\\tan"]); const per = f === "\\tan" ? F(1, k).replace("\\dfrac{1}", "\\dfrac{\\pi}") : (k === 2 ? "\\pi" : "\\dfrac{2\\pi}{" + k + "}");
        const perT = f === "\\tan" ? (k === 1 ? "\\pi" : "\\dfrac{\\pi}{" + k + "}") : per; const others = uniq(perT, ["2\\pi", "\\pi", "\\dfrac{\\pi}{" + k + "}", "\\dfrac{2\\pi}{" + k + "}", k + "\\pi", "\\dfrac{\\pi}{" + 2 * k + "}"]);
        return { t: "mc", q: `Chu kì tuần hoàn của hàm số ${M("y = " + f + " " + k + "x")} là`, a: M(perT), d: SH(r, others).slice(0, 3).map(M),
          lg: `Bước 1: ${f === "\\tan" ? M("y = \\tan(ax)") + " có chu kì " + M("\\dfrac{\\pi}{|a|}") : M("y = \\sin(ax), \\cos(ax)") + " có chu kì " + M("\\dfrac{2\\pi}{|a|}")}.\nKết luận: Chu kì là ${M(perT)}.` }; }
    ],
    [ // 8. GTLN, GTNN
      r => { const a = RN(r, -6, 6), b = R(r, -9, 9), f = P(r, ["\\sin", "\\cos"]); return { t: "num", q: `Giá trị lớn nhất của hàm số ${M("y = " + T(a, f + " x", true) + " " + sg(b))} là`, a: Math.abs(a) + b,
        lg: `Bước 1: ${M("-1 \\le " + f + " x \\le 1")} nên ${M("-" + Math.abs(a) + " \\le " + T(a, f + " x", true) + " \\le " + Math.abs(a))}.\nBước 2: Cộng ${b}: ${M("y \\le " + (Math.abs(a) + b))}.\nKết luận: Giá trị lớn nhất là ${Math.abs(a) + b}.` }; },
      r => { const a = RN(r, -6, 6), b = R(r, -9, 9), f = P(r, ["\\sin", "\\cos"]); return { t: "num", q: `Giá trị nhỏ nhất của hàm số ${M("y = " + T(a, f + " x", true) + " " + sg(b))} là`, a: b - Math.abs(a),
        lg: `Bước 1: ${M("-" + Math.abs(a) + " \\le " + T(a, f + " x", true) + " \\le " + Math.abs(a))}.\nBước 2: ${M("y \\ge " + (b - Math.abs(a)))}.\nKết luận: Giá trị nhỏ nhất là ${b - Math.abs(a)}.` }; }
    ],
    [ // 9. phương trình lượng giác cơ bản
      r => { const useCos = r() < 0.5, k = R(r, 0, 5);
        const SINT = [["\\dfrac12", "\\dfrac{\\pi}{6}"], ["\\dfrac{\\sqrt2}{2}", "\\dfrac{\\pi}{4}"], ["\\dfrac{\\sqrt3}{2}", "\\dfrac{\\pi}{3}"], ["-\\dfrac12", "-\\dfrac{\\pi}{6}"], ["-\\dfrac{\\sqrt2}{2}", "-\\dfrac{\\pi}{4}"], ["-\\dfrac{\\sqrt3}{2}", "-\\dfrac{\\pi}{3}"]];
        const COST = [["\\dfrac12", "\\dfrac{\\pi}{3}"], ["\\dfrac{\\sqrt2}{2}", "\\dfrac{\\pi}{4}"], ["\\dfrac{\\sqrt3}{2}", "\\dfrac{\\pi}{6}"], ["-\\dfrac12", "\\dfrac{2\\pi}{3}"], ["-\\dfrac{\\sqrt2}{2}", "\\dfrac{3\\pi}{4}"], ["-\\dfrac{\\sqrt3}{2}", "\\dfrac{5\\pi}{6}"]];
        const [val, rad] = (useCos ? COST : SINT)[k], neg = rad[0] === "-", pm = neg ? "\\pi + " + rad.slice(1) : "\\pi - " + rad;
        const good = useCos ? M("x = \\pm " + rad + " + k2\\pi") : M("x = " + rad + " + k2\\pi,\\ x = " + pm + " + k2\\pi");
        const d1 = useCos ? M("x = " + rad + " + k\\pi") : M("x = \\pm " + rad + " + k2\\pi"), d2 = useCos ? M("x = \\pm " + rad + " + k\\pi") : M("x = " + rad + " + k\\pi"), d3 = useCos ? M("x = " + rad + " + k2\\pi,\\ x = \\pi - " + rad + " + k2\\pi") : M("x = " + rad + " + k2\\pi");
        return { t: "mc", q: `Nghiệm của phương trình ${M((useCos ? "\\cos x = " : "\\sin x = ") + val)} là (${M("k \\in \\mathbb Z")})`, a: good, d: [d1, d2, d3],
          lg: `Bước 1: ${M(val + " = " + (useCos ? "\\cos" : "\\sin") + "\\left(" + rad + "\\right)")}.\nBước 2: ${useCos ? M("\\cos x = \\cos\\alpha \\Leftrightarrow x = \\pm\\alpha + k2\\pi") : M("\\sin x = \\sin\\alpha \\Leftrightarrow x = \\alpha + k2\\pi") + " hoặc " + M("x = \\pi - \\alpha + k2\\pi")}.\nKết luận: ${good}.` }; }
    ],
    [ // 10. số nghiệm trên đoạn
      r => { const k = R(r, 1, 4), d = P(r, [30, 45, 60]), useCos = r() < 0.5; const val = useCos ? COS[d] : SIN[d];
        return { t: "num", q: `Phương trình ${M((useCos ? "\\cos x = " : "\\sin x = ") + val)} có bao nhiêu nghiệm thuộc đoạn ${M("[0; " + (k === 1 ? "2" : 2 * k) + "\\pi]")}?`, a: 2 * k,
          lg: `Bước 1: Trên mỗi đoạn dài ${M("2\\pi")} (một vòng tròn lượng giác), đường thẳng ${useCos ? "x = " : "y = "}${M(val)} cắt đường tròn tại đúng 2 điểm, ứng với 2 nghiệm.\nBước 2: Đoạn đã cho gồm ${k} vòng, các nghiệm không trùng đầu mút.\nKết luận: Có ${M("2 \\cdot " + k + " = " + 2 * k)} nghiệm.` }; }
    ]
  ];
  const BAO11 = ["$\\pi \\text{ rad} = 180^\\circ$; $\\ a^\\circ = \\dfrac{a\\pi}{180}$ rad",
    "$\\sin^2\\alpha + \\cos^2\\alpha = 1$",
    "$\\cos 2\\alpha = 1 - 2\\sin^2\\alpha = 2\\cos^2\\alpha - 1$; $\\ \\sin 2\\alpha = 2\\sin\\alpha\\cos\\alpha$",
    "$y = \\sin ax,\\ \\cos ax$ có chu kì $\\dfrac{2\\pi}{|a|}$; $\\ y = \\tan ax$ có chu kì $\\dfrac{\\pi}{|a|}$",
    "$\\sin x = \\sin\\alpha \\Leftrightarrow x = \\alpha + k2\\pi$ hoặc $x = \\pi - \\alpha + k2\\pi$; $\\ \\cos x = \\cos\\alpha \\Leftrightarrow x = \\pm\\alpha + k2\\pi$"];

  /* =====================================================================
     LỚP 12 – CHƯƠNG I. ỨNG DỤNG ĐẠO HÀM ĐỂ KHẢO SÁT VÀ VẼ ĐỒ THỊ HÀM SỐ
     ===================================================================== */
  const bbt = r => { const x1 = R(r, -3, 1), x2 = x1 + R(r, 1, 3), up = r() < 0.65; let f1 = R(r, -2, 6), f2 = f1 - R(r, 2, 6); if (!up) { const t = f1; f1 = f2; f2 = t; } return { x1, x2, up, f1, f2 }; };
  const iv = (a, b) => "(" + a + "; " + b + ")";
  const L12 = [
    [ // 1. khoảng đồng biến từ BBT
      r => { const B = bbt(r); const inc = B.up ? [iv("-\\infty", B.x1), iv(B.x2, "+\\infty")] : [iv(B.x1, B.x2)], dec = B.up ? [iv(B.x1, B.x2)] : [iv("-\\infty", B.x1), iv(B.x2, "+\\infty")];
        const good = M(P(r, inc)); return { t: "mc", q: "Cho hàm số có bảng biến thiên như hình. Hàm số **đồng biến** trên khoảng nào?", fig: figBBT(B.x1, B.x2, B.f1, B.f2, B.up), a: good, d: uniq(good, [...dec.map(M), M(iv(B.f2, B.f1)), M(iv(Math.min(B.f1, B.f2), Math.max(B.f1, B.f2))), M(iv("-\\infty", B.x2))]).slice(0, 3),
          lg: `Bước 1: Hàm số đồng biến trên khoảng mà ${M("y' > 0")} (mũi tên đi lên).\nBước 2: Đọc hàng ${M("x")}, không đọc hàng ${M("y")}.\nKết luận: ${good}.` }; }
    ],
    [ // 2. cực trị từ BBT
      r => { const B = bbt(r), cd = B.up ? B.f1 : B.f2, xcd = B.up ? B.x1 : B.x2, ct = B.up ? B.f2 : B.f1;
        return { t: "mc", q: "Cho hàm số có bảng biến thiên như hình. **Giá trị cực đại** của hàm số là", fig: figBBT(B.x1, B.x2, B.f1, B.f2, B.up), a: M(cd), d: uniq(cd, [ct, xcd, B.up ? B.x2 : B.x1, cd + 1, -cd, cd - 1]).map(M).slice(0, 3),
          lg: `Bước 1: Tại ${M("x = " + xcd)}, ${M("y'")} đổi dấu từ + sang −, nên hàm số đạt cực đại.\nBước 2: Giá trị cực đại đọc ở hàng y: ${cd}.\nKết luận: ${M("y_{\\text{CĐ}} = " + cd)}.` }; },
      r => { const B = bbt(r), ct = B.up ? B.f2 : B.f1, xct = B.up ? B.x2 : B.x1;
        return { t: "num", q: "Cho hàm số có bảng biến thiên như hình. Hàm số đạt cực tiểu tại điểm ${M('x = ?')}".replace("${M('x = ?')}", M("x = \\ ?")), fig: figBBT(B.x1, B.x2, B.f1, B.f2, B.up), a: xct,
          lg: `Bước 1: Tại ${M("x = " + xct)}, ${M("y'")} đổi dấu từ − sang +.\nKết luận: Điểm cực tiểu ${M("x = " + xct)} (giá trị cực tiểu là ${ct}).` }; }
    ],
    [ // 3. số điểm cực trị từ f'
      r => { const roots = SH(r, [-3, -2, -1, 0, 1, 2, 3]).slice(0, 3).sort((a, b) => a - b), ex = [R(r, 1, 3), R(r, 1, 3), R(r, 1, 3)];
        const fac = roots.map((a, i) => (a === 0 ? "x" : "(x " + sg(-a) + ")") + (ex[i] > 1 ? "^{" + ex[i] + "}" : "")).join(""), cnt = ex.filter(e => e % 2 === 1).length;
        return { t: "num", q: `Hàm số ${M("y = f(x)")} có đạo hàm ${M("f'(x) = " + fac)}. Số điểm cực trị của hàm số là`, a: cnt,
          lg: `Bước 1: ${M("f'(x)")} chỉ đổi dấu khi đi qua nghiệm bội lẻ.\nBước 2: Các nghiệm ${roots.map((a, i) => M("x = " + a) + " (bội " + ex[i] + ")").join(", ")}.\nKết luận: Có ${cnt} điểm cực trị.` }; }
    ],
    [ // 4. khoảng nghịch biến y = x^3 - 3ax^2 + c
      r => { const a = RN(r, -3, 3), c = R(r, -5, 5); const lo = Math.min(0, 2 * a), hi = Math.max(0, 2 * a), good = M(iv(lo, hi));
        return { t: "mc", q: `Hàm số ${M("y = x^3 " + sg(-3 * a) + "x^2 " + sg(c))} nghịch biến trên khoảng nào?`, a: good, d: uniq(good, [M(iv("-\\infty", lo)), M(iv(hi, "+\\infty")), M(iv(-hi, -lo)), M(iv(lo, "+\\infty"))]).slice(0, 3),
          lg: `Bước 1: ${M("y' = 3x^2 " + sg(-6 * a) + "x = 3x(x " + sg(-2 * a) + ")")}.\nBước 2: ${M("y' = 0 \\Leftrightarrow x = 0")} hoặc ${M("x = " + 2 * a)}; ${M("y' < 0")} khi x nằm giữa hai nghiệm.\nKết luận: Nghịch biến trên ${good}.` }; }
    ],
    [ // 5. giá trị cực đại
      r => { const k = R(r, 1, 3), c = R(r, -8, 8); return { t: "num", q: `Giá trị cực đại của hàm số ${M("y = x^3 - " + 3 * k * k + "x " + sg(c))} là`, a: 2 * k ** 3 + c,
        lg: `Bước 1: ${M("y' = 3x^2 - " + 3 * k * k + " = 0 \\Leftrightarrow x = \\pm " + k)}.\nBước 2: Hệ số ${M("a = 1 > 0")} nên cực đại tại ${M("x = -" + k)}.\nBước 3: ${M("y(-" + k + ") = -" + k ** 3 + " + " + 3 * k ** 3 + " " + sg(c) + " = " + (2 * k ** 3 + c))}.\nKết luận: ${M("y_{\\text{CĐ}} = " + (2 * k ** 3 + c))}.` }; }
    ],
    [ // 6. GTLN, GTNN trên đoạn
      r => { const c = R(r, -6, 6), b = R(r, 2, 3), wantMax = r() < 0.5; const f = x => x ** 3 - 3 * x + c, vals = [f(0), f(1), f(b)], mx = Math.max(...vals), mn = Math.min(...vals);
        return { t: "num", q: `${wantMax ? "Giá trị lớn nhất" : "Giá trị nhỏ nhất"} của hàm số ${M("f(x) = x^3 - 3x " + sg(c))} trên đoạn ${M("[0; " + b + "]")} là`, a: wantMax ? mx : mn,
          lg: `Bước 1: ${M("f'(x) = 3x^2 - 3 = 0 \\Leftrightarrow x = 1")} (nhận) hoặc ${M("x = -1")} (loại).\nBước 2: ${M("f(0) = " + f(0) + ",\\ f(1) = " + f(1) + ",\\ f(" + b + ") = " + f(b))}.\nKết luận: ${wantMax ? "GTLN là " + mx : "GTNN là " + mn}.` }; }
    ],
    [ // 7. tiệm cận
      r => { const a = RN(r, -6, 6), b = RN(r, -9, 9), cc = R(r, 1, 3), d = RN(r, -6, 6); if (a * d === b * cc) return L12[6][0](() => (r() + 0.41) % 1); const tcn = F(a, cc), tcd = F(-d, cc), askN = r() < 0.5;
        const good = M((askN ? "y = " : "x = ") + (askN ? tcn : tcd));
        return { t: "mc", q: `Đường tiệm cận ${askN ? "ngang" : "đứng"} của đồ thị hàm số ${M("y = \\dfrac{" + PL([[a, "x"], [b, ""]]) + "}{" + PL([[cc, "x"], [d, ""]]) + "}")} là`, a: good,
          d: uniq(good, [M((askN ? "x = " : "y = ") + (askN ? tcd : tcn)), M((askN ? "y = " : "x = ") + (askN ? tcd : tcn)), M((askN ? "y = " : "x = ") + (askN ? F(b, d) : F(d, cc))), M((askN ? "y = " : "x = ") + (askN ? F(-a, cc) : F(-b, a)))]).slice(0, 3),
          lg: `Bước 1: ${M("y = \\dfrac{ax + b}{cx + d}")} có tiệm cận đứng ${M("x = -\\dfrac dc")}, tiệm cận ngang ${M("y = \\dfrac ac")}.\nKết luận: ${good}.` }; }
    ],
    [ // 8. số nghiệm f(x) = m từ BBT
      r => { const B = bbt(r), cd = Math.max(B.f1, B.f2), ct = Math.min(B.f1, B.f2), kind = R(r, 0, 2); const m = kind === 0 ? R(r, ct + 1, cd - 1) || ct + 1 : kind === 1 ? cd : cd + R(r, 1, 3);
        const ans = m > ct && m < cd ? 3 : (m === cd || m === ct) ? 2 : 1;
        return { t: "num", q: `Cho hàm số ${M("y = f(x)")} có bảng biến thiên như hình. Số nghiệm của phương trình ${M("f(x) = " + m)} là`, fig: figBBT(B.x1, B.x2, B.f1, B.f2, B.up), a: ans,
          lg: `Bước 1: Số nghiệm bằng số giao điểm của đồ thị với đường thẳng ${M("y = " + m)}.\nBước 2: So sánh ${m} với giá trị cực đại ${cd} và cực tiểu ${ct}.\nKết luận: Có ${ans} nghiệm.` }; }
    ],
    [ // 9. tìm m để đồng biến trên R
      r => { const a = RN(r, -3, 3), v = 3 * a * a; const good = M("m \\ge " + v);
        return { t: "mc", q: `Tìm tất cả giá trị của ${M("m")} để hàm số ${M("y = x^3 " + sg(-3 * a) + "x^2 + mx + " + R(r, 1, 9))} đồng biến trên ${M("\\mathbb R")}.`, a: good, d: [M("m > " + v), M("m \\le " + v), M("m \\ge " + a * a)].filter(x => x !== good),
          lg: `Bước 1: ${M("y' = 3x^2 " + sg(-6 * a) + "x + m")}.\nBước 2: Đồng biến trên ${M("\\mathbb R")} khi ${M("y' \\ge 0, \\forall x")}, tức ${M("\\Delta' = " + 9 * a * a + " - 3m \\le 0")}.\nKết luận: ${good}.` }; }
    ],
    [ // 10. bài toán thực tiễn: hộp không nắp
      r => { const t = R(r, 2, 14), a = 6 * t; return { t: "num", q: `Từ một tấm bìa hình vuông cạnh ${M(a)} cm, người ta cắt ở bốn góc bốn hình vuông bằng nhau cạnh ${M("x")} cm rồi gập lại thành một cái hộp không nắp. Tìm ${M("x")} để thể tích hộp lớn nhất.`, a: t,
        lg: `Bước 1: ${M("V(x) = x(" + a + " - 2x)^2")}, với ${M("0 < x < " + a / 2)}.\nBước 2: ${M("V'(x) = (" + a + " - 2x)(" + a + " - 6x) = 0 \\Leftrightarrow x = " + t)}.\nBước 3: V' đổi dấu từ + sang − tại ${M("x = " + t)}.\nKết luận: ${M("x = " + t)} cm.` }; },
      r => { const t = R(r, 1, 10), a = 6 * t; return { t: "num", q: `Một tấm bìa hình vuông cạnh ${M(a)} dm được cắt bốn góc bằng bốn hình vuông bằng nhau rồi gập thành hộp không nắp. Thể tích lớn nhất của hộp là bao nhiêu ${M("dm^3")}?`, a: 16 * t ** 3,
        lg: `Bước 1: ${M("V(x) = x(" + a + " - 2x)^2")}, đạt lớn nhất tại ${M("x = \\dfrac{" + a + "}{6} = " + t)}.\nBước 2: ${M("V_{max} = " + t + " \\cdot " + (a - 2 * t) + "^2 = " + 16 * t ** 3)}.\nKết luận: ${16 * t ** 3} ${M("dm^3")}.` }; }
    ]
  ];
  const BAO12 = ["$f'(x) > 0$ trên khoảng $K$ thì $f$ đồng biến trên $K$; $f'(x) < 0$ thì nghịch biến",
    "$f'$ đổi dấu từ $+$ sang $-$ tại $x_0$: cực đại; từ $-$ sang $+$: cực tiểu (chỉ nghiệm bội lẻ mới đổi dấu)",
    "GTLN, GTNN trên $[a; b]$: so sánh $f(a)$, $f(b)$ và $f$ tại các điểm làm $f' = 0$ thuộc $[a;b]$",
    "$y = \\dfrac{ax + b}{cx + d}$: tiệm cận đứng $x = -\\dfrac dc$, tiệm cận ngang $y = \\dfrac ac$",
    "Số nghiệm của $f(x) = m$ = số giao điểm của đồ thị với đường thẳng $y = m$"];

  /* =====================================================================
     ĐỢT 2 (22/11/2026): THÊM MẪU CÂU – mỗi cảnh giới có từ 3 mẫu trở lên
     ===================================================================== */
  const add = (L, i, ...g) => L[i].push(...g);
  const ROMAN = n => { const t = [[10, "X"], [9, "IX"], [5, "V"], [4, "IV"], [1, "I"]]; let s = ""; for (const [v, c] of t) while (n >= v) { s += c; n -= v; } return s; };
  const pq = (r, list) => P(r, list);
  const fx = (p, q) => (p < 0 ? "\\left(" + F(p, q) + "\\right)" : F(p, q));   // phân số trong ngoặc nếu âm

  /* ---------- LỚP 6 ---------- */
  add(L6, 0, r => { const A = [...new Set(Array.from({ length: 6 }, () => R(r, 1, 30)))].slice(0, 4); let out = R(r, 1, 30); while (A.includes(out)) out++; const x = P(r, A);
    const good = M(out + " \\notin A"), bad = [M(x + " \\notin A"), M(out + " \\in A"), M("\\{" + x + "\\} \\in A")];
    return { t: "mc", q: `Cho ${M("A = \\{" + A.join("; ") + "\\}")}. Cách viết nào **đúng**?`, a: good, d: bad,
      lg: `Bước 1: ${out} không có trong danh sách phần tử của A nên ${M(out + " \\notin A")}.\nBước 2: ${x} có trong A nên ${M(x + " \\in A")}; kí hiệu ${M("\\in")} chỉ dùng giữa một phần tử và một tập hợp.\nKết luận: ${good}.` }; });
  add(L6, 1, r => { const a = R(r, 0, 12), b = a + R(r, 2, 4); const ls = Array.from({ length: b - a + 1 }, (_, i) => a + i); const good = M("\\{" + ls.join("; ") + "\\}");
    return { t: "mc", q: `Viết tập hợp ${M("B = \\{x \\in \\mathbb N \\mid " + a + " \\le x \\le " + b + "\\}")} bằng cách liệt kê các phần tử:`, a: good, d: [M("\\{" + ls.slice(1).join("; ") + "\\}"), M("\\{" + ls.slice(0, -1).join("; ") + "\\}"), M("\\{" + ls.slice(1, -1).join("; ") + "\\}")],
      lg: `Bước 1: Dấu ${M("\\le")} nghĩa là lấy cả ${a} và ${b}.\nKết luận: ${good}.` }; });
  add(L6, 2, r => { const nn = R(r, 4, 30), good = M("\\text{" + ROMAN(nn) + "}"); const bad = uniq(good, [nn + 1, nn - 1, nn + 5, nn - 4, nn + 10].filter(x => x > 0 && x <= 39).map(x => M("\\text{" + ROMAN(x) + "}"))).slice(0, 3);
    return { t: "mc", q: `Số ${M(nn)} được viết bằng chữ số La Mã là`, a: good, d: bad,
      lg: `Bước 1: I = 1, V = 5, X = 10; IV = 4, IX = 9.\nBước 2: ${nn} = ${String(Math.floor(nn / 10) * 10)} + ${nn % 10}.\nKết luận: ${good}.` }; });
  add(L6, 3, r => { const a = R(r, 3, 40), b = a + R(r, 8, 30); const ev = []; for (let x = a + 1; x < b; x++) if (x % 2 === 0) ev.push(x);
    return { t: "num", q: `Có bao nhiêu số tự nhiên **chẵn** ${M("x")} thoả mãn ${M(a + " < x < " + b)}?`, a: ev.length,
      lg: `Bước 1: Các số chẵn đó là ${ev[0]}; ${ev[1]}; …; ${ev[ev.length - 1]} (cách nhau 2 đơn vị).\nBước 2: Số lượng: ${M("(" + ev[ev.length - 1] + " - " + ev[0] + ") : 2 + 1 = " + ev.length)}.\nKết luận: ${ev.length} số.` }; });
  add(L6, 4, r => { const a = R(r, 12, 99), b = R(r, 11, 89), c = 100 - b, v = a * 100;
    return { t: "mc", q: `Tính nhanh: ${M(a + " \\cdot " + b + " + " + a + " \\cdot " + c)}`, a: M(v), d: [M(a * b + c), M(a + 100), M(a * 10)],
      lg: `Bước 1: Tính chất phân phối: ${M(a + " \\cdot (" + b + " + " + c + ")")}.\nBước 2: ${M("= " + a + " \\cdot 100 = " + v)}.\nKết luận: ${v}.` }; });
  add(L6, 5, r => { const b = R(r, 2, 9), c = R(r, 2, 9), a = R(r, 5, 80), x = a + b * c; return { t: "num", q: `Tìm số tự nhiên ${M("x")}, biết ${M("x - " + a + " = " + b + " \\cdot " + c)}.`, a: x,
    lg: `Bước 1: ${M("x - " + a + " = " + b * c)}.\nBước 2: ${M("x = " + b * c + " + " + a + " = " + x)}.\nKết luận: ${M("x = " + x)}.` }; });
  add(L6, 6, r => { const a = R(r, 2, 9), m = R(r, 5, 12), k = R(r, 1, m - 1); return { t: "fill", q: `Kéo thả số mũ thích hợp: ${M(a + "^{" + m + "} : " + a + "^{" + k + "} = " + a + "^{n}")} với ${M("n =")} [[1]]`, slots: [String(m - k)], extra: uniq(m - k, [m + k, m * k, m]).slice(0, 3),
    lg: `Bước 1: Chia hai luỹ thừa cùng cơ số: giữ cơ số, trừ số mũ.\nKết luận: ${M("n = " + m + " - " + k + " = " + (m - k))}.` }; });
  add(L6, 7, r => { const a = R(r, 2, 6), b = R(r, 2, 5), c = R(r, 1, b), k = R(r, 2, 4), d = R(r, 20, 90); const inner = a * (b * b - c), v = d + k * inner;
    return { t: "num", q: `Tính: ${M(d + " + " + k + " \\cdot \\{" + a + " \\cdot [" + b + "^2 - " + c + "]\\}")}`, a: v,
      lg: `Bước 1: Ngoặc vuông: ${M(b + "^2 - " + c + " = " + (b * b - c))}.\nBước 2: Ngoặc nhọn: ${M(a + " \\cdot " + (b * b - c) + " = " + inner)}.\nBước 3: ${M(d + " + " + k + " \\cdot " + inner + " = " + v)}.\nKết luận: ${v}.` }; });
  add(L6, 8, r => { const x = R(r, 2, 15), k = R(r, 2, 6); return { t: "num", q: `Tìm số tự nhiên ${M("x")}, biết ${M(k + "x^2 = " + k * x * x)}.`, a: x,
    lg: `Bước 1: ${M("x^2 = " + k * x * x + " : " + k + " = " + x * x)}.\nBước 2: ${M(x * x + " = " + x + "^2")}, x là số tự nhiên.\nKết luận: ${M("x = " + x)}.` }; });
  add(L6, 9, r => { const nn = R(r, 105, 600), dg = 9 + 180 + 3 * (nn - 99); return { t: "num", q: `Để đánh số trang một cuốn sách dày ${M(nn)} trang (bắt đầu từ trang 1) cần dùng bao nhiêu chữ số?`, a: dg,
    lg: `Bước 1: Trang 1 – 9: 9 chữ số.\nBước 2: Trang 10 – 99: 90 trang × 2 = 180 chữ số.\nBước 3: Trang 100 – ${nn}: ${nn - 99} trang × 3 = ${3 * (nn - 99)} chữ số.\nKết luận: ${M("9 + 180 + " + 3 * (nn - 99) + " = " + dg)} chữ số.` }; });

  /* ---------- LỚP 7 ---------- */
  const DEC = [[1, 2, "0,5"], [1, 4, "0,25"], [3, 4, "0,75"], [1, 5, "0,2"], [2, 5, "0,4"], [3, 5, "0,6"], [4, 5, "0,8"], [1, 8, "0,125"], [3, 8, "0,375"], [5, 4, "1,25"], [3, 2, "1,5"], [7, 4, "1,75"], [6, 5, "1,2"], [9, 4, "2,25"]];
  add(L7, 0, r => { const [p, q, d] = P(r, DEC), s = r() < 0.5 ? -1 : 1; const good = M(F(s * p, q));
    return { t: "mc", q: `Số hữu tỉ ${M((s < 0 ? "-" : "") + d)} viết dưới dạng phân số tối giản là`, a: good, d: uniq(good, [M(F(-s * p, q)), M(F(s * q, p)), M(F(s * p, q * 2)), M(F(s * p * 10, q))]).slice(0, 3),
      lg: `Bước 1: Viết số thập phân thành phân số thập phân rồi rút gọn.\nKết luận: ${M((s < 0 ? "-" : "") + d + " = " + F(s * p, q))}.` }; });
  add(L7, 1, r => { const vs = []; while (vs.length < 4) { const [p, q] = fr7(r); if (!vs.some(([a, b]) => a * q === p * b)) vs.push([p, q]); } const mn = vs.reduce((m, v) => (v[0] * m[1] < m[0] * v[1] ? v : m));
    return { t: "mc", q: "Số hữu tỉ **nhỏ nhất** trong các số sau là", a: M(F(mn[0], mn[1])), d: vs.filter(v => v !== mn).map(([p, q]) => M(F(p, q))),
      lg: `Bước 1: Số âm luôn nhỏ hơn số dương; quy đồng để so sánh các số cùng dấu.\nKết luận: Số nhỏ nhất là ${M(F(mn[0], mn[1]))}.` }; });
  add(L7, 2, r => { const q = P(r, [2, 3, 4]); let mp = RN(r, -2 * q, 2 * q); while (mp % q === 0) mp = RN(r, -2 * q, 2 * q); const yes = r() < 0.5, show = yes ? mp : (r() < 0.5 ? -mp : mp + 1);
    const tr = show * 1 === mp; return { t: "tf", q: `Điểm M trên trục số (hình vẽ) biểu diễn số ${M(F(show, q))}. Đúng hay sai?`, fig: figTrucSo(-2, 2, q, mp), a: tr,
      lg: `Bước 1: Mỗi đơn vị chia ${q} phần, mỗi phần là ${M(F(1, q))}.\nBước 2: M biểu diễn số ${M(F(mp, q))}.\nKết luận: ${tr ? "ĐÚNG" : "SAI"}.` }; });
  add(L7, 3, r => { const [p, q, d] = P(r, DEC), [c, e] = fr7(r); const ans = F(p * e + c * q, q * e);
    return { t: "mc", q: `Tính: ${M(d + " + " + fx(c, e))}`, a: M(ans), d: uniq(M(ans), [M(F(p * e - c * q, q * e)), M(F(p + c, q + e)), M(F(p * c, q * e)), M(F(-(p * e + c * q), q * e))]).slice(0, 3),
      lg: `Bước 1: Đổi ${M(d + " = " + F(p, q))}.\nBước 2: ${M(F(p, q) + " + " + fx(c, e) + " = " + ans)}.\nKết luận: ${M(ans)}.` }; });
  add(L7, 4, r => { const [a, b] = fr7(r), [c, d] = fr7(r), [e, f] = fr7(r); const pp = a * c * f, qq = b * d * e;
    return { t: "num", q: `Tính: ${M(fx(a, b) + " \\cdot " + fx(c, d) + " : " + fx(e, f))}\n(nhập phân số tối giản dạng a/b)`, a: Fv(pp, qq),
      lg: `Bước 1: Thực hiện từ trái sang phải: ${M(fx(a, b) + " \\cdot " + fx(c, d) + " = " + F(a * c, b * d))}.\nBước 2: ${M(F(a * c, b * d) + " : " + fx(e, f) + " = " + F(a * c, b * d) + " \\cdot " + fx(f, e) + " = " + F(pp, qq))}.\nKết luận: ${M(F(pp, qq))}.` }; });
  add(L7, 5, r => { const b = P(r, [-3, -2, 2, 3]), m = R(r, 2, 3), k = R(r, 1, 3), v = b ** (m + k);
    return { t: "num", q: `Tính: ${M(par(b) + "^{" + m + "} \\cdot " + par(b) + "^{" + k + "}")}`, a: v,
      lg: `Bước 1: ${M(par(b) + "^{" + m + "} \\cdot " + par(b) + "^{" + k + "} = " + par(b) + "^{" + (m + k) + "}")}.\nBước 2: Luỹ thừa bậc ${m + k} của số ${b < 0 ? "âm là số " + ((m + k) % 2 ? "âm" : "dương") : "dương"}.\nKết luận: ${v}.` }; });
  add(L7, 6, r => { const [a, b] = fr7(r), [c, d] = fr7(r); return { t: "num", q: `Tìm ${M("x")}, biết ${M("x : " + fx(a, b) + " = " + F(c, d))}.\n(nhập phân số tối giản dạng a/b)`, a: Fv(a * c, b * d),
    lg: `Bước 1: Số bị chia = thương × số chia: ${M("x = " + F(c, d) + " \\cdot " + fx(a, b))}.\nKết luận: ${M("x = " + F(a * c, b * d))}.` }; });
  add(L7, 7, r => { const [a, b] = fr7(r), d = R(r, 3, 9), c = R(r, 1, d - 1), e = d - c;
    return { t: "num", q: `Tính nhanh: ${M(F(a, b) + " \\cdot " + F(c, d) + " + " + F(a, b) + " \\cdot " + F(e, d))}\n(nhập phân số tối giản dạng a/b)`, a: Fv(a, b),
      lg: `Bước 1: Đặt nhân tử chung: ${M(F(a, b) + " \\cdot \\left(" + F(c, d) + " + " + F(e, d) + "\\right)")}.\nBước 2: ${M(F(c, d) + " + " + F(e, d) + " = 1")}.\nKết luận: ${M(F(a, b))}.` }; });
  add(L7, 8, r => { const q = R(r, 2, 9); let p = R(r, 1, 11); while (gcd(p, q) !== 1) p++; return { t: "num", q: `Tìm ${M("x > 0")}, biết ${M("x^2 = " + F(p * p, q * q))}.\n(nhập phân số tối giản dạng a/b)`, a: Fv(p, q),
    lg: `Bước 1: ${M(F(p * p, q * q) + " = \\left(" + F(p, q) + "\\right)^2")}.\nBước 2: ${M("x > 0")} nên ${M("x = " + F(p, q))}.\nKết luận: ${M("x = " + F(p, q))}.` }; });
  add(L7, 9, r => { const k = P(r, [4, 5, 10, 20]), T0 = k * R(r, 3, 30) * 10000, v = T0 - T0 / k;
    return { t: "num", q: `Một chiếc áo có giá niêm yết ${M(T0.toLocaleString("vi-VN"))} đồng. Cửa hàng giảm giá ${M(F(1, k))} giá niêm yết. Hỏi giá bán sau khi giảm là bao nhiêu đồng? (chỉ nhập số)`, a: v,
      lg: `Bước 1: Số tiền được giảm: ${M(F(1, k) + " \\cdot " + T0 + " = " + T0 / k)} (đồng).\nBước 2: Giá sau giảm: ${M(T0 + " - " + T0 / k + " = " + v)} (đồng).\nKết luận: ${v.toLocaleString("vi-VN")} đồng.` }; },
    r => { const [a, b] = P(r, [[5, 2], [7, 2], [9, 4], [11, 3], [13, 4], [8, 3]]), [c, d] = P(r, [[3, 2], [5, 4], [4, 3], [7, 5], [6, 5]]); const pp = 2 * (a * d + c * b), qq = b * d;
      return { t: "num", q: `Một mảnh vườn hình chữ nhật có chiều dài ${M(F(a, b))} m và chiều rộng ${M(F(c, d))} m. Tính chu vi mảnh vườn (mét).\n(nhập phân số tối giản dạng a/b hoặc số nguyên)`, a: Fv(pp, qq),
        lg: `Bước 1: Chu vi = (dài + rộng) × 2.\nBước 2: ${M("\\left(" + F(a, b) + " + " + F(c, d) + "\\right) \\cdot 2 = " + F(a * d + c * b, b * d) + " \\cdot 2 = " + F(pp, qq))}.\nKết luận: ${M(F(pp, qq))} m.` }; });

  /* ---------- LỚP 8 ---------- */
  add(L8, 0, r => { const a = R(r, 2, 9), b = R(r, 2, 5), m = R(r, 1, 3), k = R(r, 1, 3); const good = M(a * b + "x^{" + (m + 1) + "}y^{" + k + "}");
    return { t: "mc", q: `Thu gọn đơn thức ${M(a + "x^{" + m + "}y^{" + k + "} \\cdot " + b + "x")} được`, a: good, d: uniq(good, [M((a + b) + "x^{" + (m + 1) + "}y^{" + k + "}"), M(a * b + "x^{" + m + "}y^{" + k + "}"), M(a * b + "x^{" + (m + 1) + "}y^{" + (k + 1) + "}")]).slice(0, 3),
      lg: `Bước 1: Nhân các hệ số: ${M(a + " \\cdot " + b + " = " + a * b)}.\nBước 2: Nhân phần biến: ${M("x^{" + m + "} \\cdot x = x^{" + (m + 1) + "}")}.\nKết luận: ${good}.` }; });
  add(L8, 1, r => { const a = RN(r, -9, 9), m = R(r, 1, 5), k = R(r, 1, 4); const good = M(pw("x", m) + pw("y", k));
    return { t: "mc", q: `Phần biến của đơn thức ${M(mono(a, m, k))} là`, a: good, d: uniq(good, [M(a + ""), M(pw("x", k) + pw("y", m)), M(pw("x", m + k))]).slice(0, 3),
      lg: `Bước 1: Đơn thức = hệ số × phần biến.\nKết luận: Hệ số ${a}, phần biến ${good}.` }; });
  add(L8, 2, r => { const m = R(r, 1, 4), k = R(r, 1, 4), a = RN(r, -9, 9), b = RN(r, -9, 9), swap = r() < 0.5; const m2 = swap ? k : m, k2 = swap ? m : k, tr = m2 === m && k2 === k;
    return { t: "tf", q: `Hai đơn thức ${M(mono(a, m, k))} và ${M(mono(b, m2, k2))} đồng dạng. Đúng hay sai?`, a: tr,
      lg: `Bước 1: Đồng dạng khi có cùng phần biến (cùng số mũ của từng biến).\nBước 2: Phần biến: ${M(pw("x", m) + pw("y", k))} và ${M(pw("x", m2) + pw("y", k2))}.\nKết luận: ${tr ? "ĐÚNG" : "SAI"}.` }; });
  add(L8, 3, r => { const a = [RN(r, -6, 6), RN(r, -6, 6), RN(r, -9, 9)], b = [RN(r, -6, 6), RN(r, -6, 6), RN(r, -9, 9)]; const s = a.map((x, i) => x + b[i]), A = PL([[a[0], "x^2"], [a[1], "x"], [a[2], ""]]), B = PL([[b[0], "x^2"], [b[1], "x"], [b[2], ""]]), good = M(PL([[s[0], "x^2"], [s[1], "x"], [s[2], ""]]));
    return { t: "mc", q: `Cho ${M("A = " + A)} và ${M("B = " + B)}. Đa thức ${M("A + B")} là`, a: good, d: uniq(good, [M(PL([[a[0] - b[0], "x^2"], [a[1] - b[1], "x"], [a[2] - b[2], ""]])), M(PL([[s[0], "x^2"], [s[1], "x"], [-s[2], ""]])), M(PL([[s[0], "x^4"], [s[1], "x^2"], [s[2], ""]])), M(PL([[s[0], "x^2"], [-s[1], "x"], [s[2], ""]]))]).slice(0, 3),
      lg: `Bước 1: Nhóm các hạng tử đồng dạng: ${M("(" + a[0] + " " + sg(b[0]) + ")x^2 + (" + a[1] + " " + sg(b[1]) + ")x + (" + a[2] + " " + sg(b[2]) + ")")}.\nKết luận: ${good}.` }; });
  add(L8, 4, r => { const a = RN(r, -9, 9), b = RN(r, -9, 9), c = R(r, 1, 9), e1 = R(r, 2, 4), e2 = R(r, 1, 3); const deg = Math.max(e1 + e2, 3);
    return { t: "num", q: `Bậc của đa thức ${M(PL([[a, "x^{" + e1 + "}y^{" + e2 + "}"], [b, "x^3"], [-c, "y"], [R(r, 1, 9), ""]]))} là`, a: deg,
      lg: `Bước 1: Bậc các hạng tử: ${e1 + e2}; 3; 1; 0.\nKết luận: Bậc của đa thức là ${deg}.` }; });
  add(L8, 5, r => { const a = RN(r, -4, 4), b = RN(r, -6, 6), c = RN(r, -9, 9), x = RN(r, -3, 3); const v = a * x ** 3 + b * x + c;
    return { t: "num", q: `Tính giá trị của đa thức ${M("Q = " + PL([[a, "x^3"], [b, "x"], [c, ""]]))} tại ${M("x = " + x)}.`, a: v,
      lg: `Bước 1: Thay ${M("x = " + x)}: ${M("Q = " + a + " \\cdot " + par(x) + "^3 " + sg(b) + " \\cdot " + par(x) + " " + sg(c))}.\nBước 2: ${M("Q = " + a * x ** 3 + " " + sg(b * x) + " " + sg(c))}.\nKết luận: ${M("Q = " + v)}.` }; },
    r => { const a = RN(r, -5, 5), b = RN(r, -5, 5), x = RN(r, -3, 3), y = RN(r, -3, 3), v = a * x * y * y + b * x * x;
      return { t: "num", q: `Tính giá trị của ${M("P = " + PL([[a, "xy^2"], [b, "x^2"]]))} tại ${M("x = " + x + ",\\ y = " + y)}.`, a: v,
        lg: `Bước 1: ${M("P = " + a + " \\cdot " + par(x) + " \\cdot " + par(y) + "^2 " + sg(b) + " \\cdot " + par(x) + "^2")}.\nBước 2: ${M("P = " + a * x * y * y + " " + sg(b * x * x))}.\nKết luận: ${M("P = " + v)}.` }; });
  add(L8, 6, r => { const a = RN(r, -5, 5), b = RN(r, -6, 6), c = RN(r, -6, 6), d = RN(r, -6, 6); return { t: "num", q: `Thu gọn ${M(T(a, "x", true) + "(" + PL([[b, "x"], [c, ""]]) + ") " + sg(d) + "x")}. Hệ số của ${M("x")} là`, a: a * c + d,
    lg: `Bước 1: ${M(T(a, "x", true) + "(" + PL([[b, "x"], [c, ""]]) + ") = " + PL([[a * b, "x^2"], [a * c, "x"]]))}.\nBước 2: Cộng thêm ${M(T(d, "x", true))}: hệ số của x là ${M(a * c + " " + sg(d) + " = " + (a * c + d))}.\nKết luận: ${a * c + d}.` }; });
  add(L8, 7, r => { const p = R(r, 2, 4), a = RN(r, -7, 7), q = R(r, 2, 4), b = RN(r, -7, 7); const good = M(PL([[p * q, "x^2"], [p * b + a * q, "x"], [a * b, ""]]));
    return { t: "mc", q: `Kết quả của phép nhân ${M("(" + p + "x " + sg(a) + ")(" + q + "x " + sg(b) + ")")} là`, a: good, d: uniq(good, [M(PL([[p * q, "x^2"], [a * b, ""]])), M(PL([[p * q, "x^2"], [p * a + b * q, "x"], [a * b, ""]])), M(PL([[p + q, "x^2"], [p * b + a * q, "x"], [a * b, ""]])), M(PL([[p * q, "x^2"], [p * b + a * q, "x"], [-a * b, ""]]))]).slice(0, 3),
      lg: `Bước 1: Nhân từng hạng tử: ${M(p * q + "x^2 " + sg(p * b) + "x " + sg(a * q) + "x " + sg(a * b))}.\nKết luận: ${good}.` }; });
  add(L8, 8, r => { const p = RN(r, -5, 5), q = RN(r, -5, 5), s = RN(r, -5, 5); const good = M(PL([[p, "x^2"], [q, "x"], [s, ""]]));
    return { t: "mc", q: `Kết quả của phép chia ${M("(" + PL([[p, "x^4"], [q, "x^3"], [s, "x^2"]]) + ") : x^2")} là`, a: good, d: uniq(good, [M(PL([[p, "x^2"], [q, "x"], [s, "x"]])), M(PL([[p, "x^2"], [q, "x^3"], [s, ""]])), M(PL([[p, "x^6"], [q, "x^5"], [s, "x^4"]]))]).slice(0, 3),
      lg: `Bước 1: Chia từng hạng tử cho ${M("x^2")}: trừ số mũ của x đi 2.\nKết luận: ${good}.` }; },
    r => { const c = RN(r, -3, 3), p = RN(r, -4, 4), q = RN(r, -4, 4), x = RN(r, -3, 3), y = RN(r, -3, 3); const v = p * x * x * y + q * x;
      return { t: "num", q: `Cho ${M("A = (" + PL([[c * p, "x^3y^2"], [c * q, "x^2y"]]) + ") : (" + T(c, "xy", true) + ")")}. Tính giá trị của A tại ${M("x = " + x + ",\\ y = " + y)}.`, a: v,
        lg: `Bước 1: Thực hiện phép chia: ${M("A = " + PL([[p, "x^2y"], [q, "x"]]))}.\nBước 2: Thay số: ${M("A = " + p + " \\cdot " + par(x) + "^2 \\cdot " + par(y) + " " + sg(q) + " \\cdot " + par(x) + " = " + v)}.\nKết luận: ${v}.` }; });
  add(L8, 9, r => { let a, b, c, k, x; do { a = RN(r, -6, 6); b = RN(r, -6, 6); c = RN(r, -6, 6); k = 2 * b * (-1) + a - 2 * c; } while (k === 0); x = RN(r, -6, 6);
    // (2x + a)(x - b) - 2x(x + c) = (a - 2b - 2c)x - ab
    const d = k * x - a * b; return { t: "num", q: `Tìm ${M("x")}, biết ${M("(2x " + sg(a) + ")(x " + sg(-b) + ") - 2x(x " + sg(c) + ") = " + d)}.`, a: x,
      lg: `Bước 1: Khai triển: ${M("2x^2 " + sg(-2 * b) + "x " + sg(a) + "x " + sg(-a * b) + " - 2x^2 " + sg(-2 * c) + "x = " + d)}.\nBước 2: Thu gọn: ${M(T(k, "x", true) + " " + sg(-a * b) + " = " + d)}.\nBước 3: ${M(T(k, "x", true) + " = " + (d + a * b))}, nên ${M("x = " + x)}.\nKết luận: ${M("x = " + x)}.` }; },
    r => { const a = R(r, 1, 9), b = RN(r, -9, 9), x = RN(r, -9, 9); const v = b * x - a * a;
      return { t: "num", q: `Tính giá trị của biểu thức ${M("A = (x - " + a + ")(x + " + a + ") - x(x " + sg(-b) + ")")} tại ${M("x = " + x)}.`, a: v,
        lg: `Bước 1: Rút gọn: ${M("A = x^2 - " + a * a + " - x^2 " + sg(b) + "x = " + PL([[b, "x"], [-a * a, ""]]))}.\nBước 2: Thay ${M("x = " + x)}: ${M("A = " + b + " \\cdot " + par(x) + " - " + a * a + " = " + v)}.\nKết luận: ${v}.` }; });

  /* ---------- LỚP 9 ---------- */
  add(L9, 0, r => { const a = RN(r, -9, 9), c = RN(r, -9, 9); let b = RN(r, -9, 9); while (Math.abs(b) === Math.abs(a)) b = RN(r, -9, 9); const good = M("a = " + a + ",\\ b = " + b + ",\\ c = " + c);
    return { t: "mc", q: `Phương trình ${M(eqs(a, b, c))} có dạng ${M("ax + by = c")} với`, a: good, d: uniq(good, [M("a = " + a + ",\\ b = " + -b + ",\\ c = " + c), M("a = " + b + ",\\ b = " + a + ",\\ c = " + c), M("a = " + a + ",\\ b = " + b + ",\\ c = " + -c)]).slice(0, 3),
      lg: `Bước 1: So sánh với dạng ${M("ax + by = c")}, chú ý dấu của từng hệ số.\nKết luận: ${good}.` }; });
  add(L9, 1, r => { const a = RN(r, -5, 5), b = RN(r, -5, 5), x = RN(r, -5, 5), y = RN(r, -5, 5), c = a * x + b * y;
    return { t: "num", q: `Cặp số ${M("(" + x + "; y_0)")} là nghiệm của phương trình ${M(eqs(a, b, c))}. Tìm ${M("y_0")}.`, a: y,
      lg: `Bước 1: Thay ${M("x = " + x)}: ${M(a * x + " " + sg(b) + "y_0 = " + c)}.\nBước 2: ${M(T(b, "y_0", true) + " = " + (c - a * x))}, nên ${M("y_0 = " + y)}.\nKết luận: ${M("y_0 = " + y)}.` }; });
  add(L9, 2, r => { const x = RN(r, -5, 5), y = RN(r, -5, 5), mk = () => { const a = RN(r, -4, 4), b = RN(r, -4, 4); return [a, b, a * x + b * y]; }; const e1 = mk(), e2 = mk(), e3 = mk();
    const good = M("\\begin{cases} " + eqs(...e1) + " \\\\ " + eqs(...e2) + " \\end{cases}"), bad = [M("\\begin{cases} " + eqs(e1[0], e1[1], e1[2] + 1) + " \\\\ " + eqs(...e2) + " \\end{cases}"), M("\\begin{cases} " + eqs(...e1) + " \\\\ " + eqs(e3[0], e3[1], e3[2] - 2) + " \\end{cases}"), M("\\begin{cases} " + eqs(e2[0], e2[1], e2[2] + 3) + " \\\\ " + eqs(...e3) + " \\end{cases}")];
    return { t: "mc", q: `Hệ phương trình nào nhận cặp số ${M("(" + x + "; " + y + ")")} làm nghiệm?`, a: good, d: bad,
      lg: `Bước 1: Thay ${M("x = " + x + ", y = " + y)} vào từng phương trình.\nBước 2: Chỉ hệ đúng có cả hai phương trình được nghiệm đúng.\nKết luận: ${good}.` }; },
    r => { const a = RN(r, -4, 4), b = RN(r, -4, 4), x = RN(r, -5, 5), y = RN(r, -5, 5), c = a * x + b * y; const good = M("(" + x + "; " + y + ")");
      return { t: "mc", q: `Đường thẳng ${M(eqs(a, b, c))} đi qua điểm nào sau đây?`, a: good, d: uniq(good, [M("(" + y + "; " + x + ")"), M("(" + (x + 1) + "; " + y + ")"), M("(" + x + "; " + (y + 1) + ")"), M("(" + -x + "; " + -y + ")")]).filter(s => { const m = s.match(/\((-?\d+); (-?\d+)\)/); return a * +m[1] + b * +m[2] !== c; }).slice(0, 3),
        lg: `Bước 1: Điểm thuộc đường thẳng khi toạ độ thoả mãn phương trình.\nBước 2: ${M(a + " \\cdot " + par(x) + " " + sg(b) + " \\cdot " + par(y) + " = " + c)}.\nKết luận: ${good}.` }; });
  add(L9, 3, r => { const x = RN(r, -7, 7), y = RN(r, -7, 7); return { t: "num", q: `Cho ${M("(x_0; y_0)")} là nghiệm của hệ ${M("\\begin{cases} x + y = " + (x + y) + " \\\\ 2x - y = " + (2 * x - y) + " \\end{cases}")}. Tính ${M("x_0 - y_0")}.`, a: x - y,
    lg: `Bước 1: Cộng hai phương trình: ${M("3x = " + 3 * x)}, nên ${M("x = " + x)}.\nBước 2: ${M("y = " + (x + y) + " - " + par(x) + " = " + y)}.\nKết luận: ${M("x_0 - y_0 = " + (x - y))}.` }; });
  add(L9, 4, r => { let m, a, b; do { m = RN(r, -3, 3); a = RN(r, -4, 4); b = RN(r, -4, 4); } while (a + b * m === 0); const x = RN(r, -5, 5), nn = R(r, -6, 6), y = m * x + nn, c = a * x + b * y;
    return { t: "num", q: `Cho ${M("(x_0; y_0)")} là nghiệm của hệ ${M("\\begin{cases} y = " + PL([[m, "x"], [nn, ""]]) + " \\\\ " + eqs(a, b, c) + " \\end{cases}")}. Tìm ${M("y_0")}.`, a: y,
      lg: `Bước 1: Thế y vào phương trình thứ hai: ${M(T(a + b * m, "x", true) + " = " + (c - b * nn))}, nên ${M("x_0 = " + x)}.\nBước 2: ${M("y_0 = " + m + " \\cdot " + par(x) + " " + sg(nn) + " = " + y)}.\nKết luận: ${M("y_0 = " + y)}.` }; });
  add(L9, 5, r => { let a1, b1, a2, b2; do { a1 = RN(r, -5, 5); b1 = RN(r, -5, 5); a2 = RN(r, -5, 5); b2 = RN(r, -5, 5); } while (a1 * b2 - a2 * b1 === 0); const x = RN(r, -5, 5), y = RN(r, -5, 5);
    return { t: "num", q: `Giải hệ ${M("\\begin{cases} " + eqs(a1, b1, a1 * x + b1 * y) + " \\\\ " + eqs(a2, b2, a2 * x + b2 * y) + " \\end{cases}")} được nghiệm ${M("(x_0; y_0)")}. Tìm ${M("x_0")}.`, a: x,
      lg: `Bước 1: Khử y: nhân (1) với ${par(b2)}, (2) với ${par(b1)} rồi trừ: ${M((a1 * b2 - a2 * b1) + "x = " + ((a1 * x + b1 * y) * b2 - (a2 * x + b2 * y) * b1))}.\nBước 2: ${M("x_0 = " + x)} (và ${M("y_0 = " + y)}).\nKết luận: ${M("x_0 = " + x)}.` }; });
  add(L9, 6, r => { const x = RN(r, -4, 4), y = RN(r, -5, 5), m = RN(r, -5, 5), c1 = m * x + y, b = RN(r, -4, 4), c2 = x + b * y;
    return { t: "num", q: `Tìm ${M("m")} để hệ ${M("\\begin{cases} mx + y = " + c1 + " \\\\ " + eqs(1, b, c2) + " \\end{cases}")} có nghiệm ${M("(" + x + "; " + y + ")")}.`, a: m,
      lg: `Bước 1: Kiểm tra phương trình (2): ${M(x + " " + sg(b * y) + " = " + c2)} – đúng.\nBước 2: Thay vào (1): ${M(par(x) + "m " + sg(y) + " = " + c1)}, nên ${M("m = " + m)}.\nKết luận: ${M("m = " + m)}.` }; },
    r => { const x = RN(r, -5, 5), y = RN(r, -5, 5), a = RN(r, -6, 6), c = a * x - 2 * y; if (x === 0) return { t: "num", q: `Tìm ${M("a")} để ${M("(1; " + y + ")")} là nghiệm của ${M("ax - 2y = " + (a + 0 - 2 * y))}.`, a: a, lg: `Bước 1: ${M("a - " + par(2 * y) + " = " + (a - 2 * y))}.\nKết luận: ${M("a = " + a)}.` };
      return { t: "num", q: `Tìm ${M("a")} để ${M("(" + x + "; " + y + ")")} là nghiệm của phương trình ${M("ax - 2y = " + c)}.`, a: a,
        lg: `Bước 1: Thay vào: ${M(par(x) + "a " + sg(-2 * y) + " = " + c)}.\nBước 2: ${M(par(x) + "a = " + (c + 2 * y))}, nên ${M("a = " + a)}.\nKết luận: ${M("a = " + a)}.` }; });
  add(L9, 7, r => { const a = RN(r, -4, 4), b = R(r, -6, 6), x1 = RN(r, -3, 3); let x2 = RN(r, -3, 3); while (x2 === x1) x2 = RN(r, -3, 3);
    return { t: "num", q: `Đường thẳng ${M("y = ax + b")} đi qua ${M("A(" + x1 + "; " + (a * x1 + b) + ")")} và ${M("B(" + x2 + "; " + (a * x2 + b) + ")")}. Tính ${M("a + b")}.`, a: a + b,
      lg: `Bước 1: Lập hệ ${M("\\begin{cases} " + x1 + "a + b = " + (a * x1 + b) + " \\\\ " + x2 + "a + b = " + (a * x2 + b) + " \\end{cases}")}.\nBước 2: Giải được ${M("a = " + a + ", b = " + b)}.\nKết luận: ${M("a + b = " + (a + b))}.` }; },
    r => { const a = RN(r, -4, 4), x1 = RN(r, -4, 4), b = R(r, -7, 7), y1 = a * x1 + b;
      return { t: "num", q: `Đường thẳng ${M("y = " + a + "x + b")} đi qua điểm ${M("M(" + x1 + "; " + y1 + ")")}. Tìm ${M("b")}.`, a: b,
        lg: `Bước 1: Thay toạ độ M: ${M(y1 + " = " + a + " \\cdot " + par(x1) + " + b")}.\nBước 2: ${M("b = " + y1 + " " + sg(-a * x1) + " = " + b)}.\nKết luận: ${M("b = " + b)}.` }; });
  add(L9, 8, r => { const con = R(r, 5, 20), d = R(r, 20, 40), s0 = 2 * con + d;
    return { t: "num", q: `Tổng số tuổi của hai mẹ con là ${M(s0)}. Mẹ hơn con ${M(d)} tuổi. Hỏi con bao nhiêu tuổi?`, a: con,
      lg: `Bước 1: Gọi tuổi mẹ, tuổi con là x, y: ${M("\\begin{cases} x + y = " + s0 + " \\\\ x - y = " + d + " \\end{cases}")}.\nBước 2: Trừ hai phương trình: ${M("2y = " + (s0 - d))}, nên ${M("y = " + con)}.\nKết luận: Con ${con} tuổi.` }; });
  add(L9, 9, r => { const k = R(r, 1, 5), y = R(r, 30, 40), x = y + 2 * k, n2 = x + y;
    return { t: "num", q: `Hai lớp 9A và 9B có tổng cộng ${M(n2)} học sinh. Nếu chuyển ${M(k)} học sinh từ lớp 9A sang lớp 9B thì số học sinh hai lớp bằng nhau. Hỏi lớp 9A có bao nhiêu học sinh?`, a: x,
      lg: `Bước 1: Gọi số học sinh 9A, 9B là x, y: ${M("x + y = " + n2)} và ${M("x - " + k + " = y + " + k)}.\nBước 2: ${M("x - y = " + 2 * k)}; cộng với phương trình đầu: ${M("2x = " + 2 * x)}.\nKết luận: Lớp 9A có ${x} học sinh.` }; },
    r => { const w = R(r, 4, 20), d = R(r, 2, 15), L = w + d, Pc = 2 * (L + w);
      return { t: "num", q: `Một mảnh vườn hình chữ nhật có chu vi ${M(Pc)} m, chiều dài hơn chiều rộng ${M(d)} m. Tính diện tích mảnh vườn (m²).`, a: L * w,
        lg: `Bước 1: Gọi dài, rộng là x, y: ${M("\\begin{cases} x + y = " + Pc / 2 + " \\\\ x - y = " + d + " \\end{cases}")}.\nBước 2: ${M("x = " + L + ", y = " + w)}.\nBước 3: Diện tích ${M(L + " \\cdot " + w + " = " + L * w)}.\nKết luận: ${L * w} m².` }; });

  /* ---------- LỚP 10 ---------- */
  add(L10, 0, r => { const [A, B] = pick4(r); const good = M(V(B + A)); return { t: "mc", q: `Vectơ đối của vectơ ${M(V(A + B))} là`, a: good, d: [M(V(A + B)), M("2" + V(A + B)), M("\\vec 0")],
    lg: `Bước 1: Vectơ đối của ${M(V(A + B))} có cùng độ dài, ngược hướng.\nKết luận: ${good}.` }; });
  const TF10 = [["Hai vectơ cùng phương thì cùng hướng", false], ["Hai vectơ cùng hướng thì cùng phương", true], ["Vectơ - không cùng phương với mọi vectơ", true], ["Hai vectơ bằng nhau thì có độ dài bằng nhau", true], ["Hai vectơ có độ dài bằng nhau thì bằng nhau", false], ["Hai vectơ ngược hướng thì cùng phương", true], ["Vectơ $\\overrightarrow{AB}$ và $\\overrightarrow{BA}$ bằng nhau", false], ["$|\\overrightarrow{AB}| = |\\overrightarrow{BA}|$", true]];
  add(L10, 1, r => { const [s, v] = P(r, TF10); return { t: "tf", q: `${s}. Đúng hay sai?`, a: v, lg: `Bước 1: Nhớ lại: cùng hướng thì chắc chắn cùng phương; cùng phương có thể cùng hướng hoặc ngược hướng; hai vectơ bằng nhau phải cùng hướng và cùng độ dài.\nKết luận: ${v ? "ĐÚNG" : "SAI"}.` }; });
  add(L10, 2, r => { const a = R(r, 2, 15), [A, B, C] = pick4(r); return { t: "num", q: `Cho tam giác đều ${M(A + B + C)} cạnh ${M(a)}. Tính ${M("|" + V(A + B) + " - " + V(A + C) + "|")}.`, a: a,
    lg: `Bước 1: Quy tắc hiệu: ${M(V(A + B) + " - " + V(A + C) + " = " + V(C + B))}.\nBước 2: ${M("|" + V(C + B) + "| = " + C + B + " = " + a)}.\nKết luận: ${a}.` }; });
  add(L10, 3, r => { const [A, B, C] = pick4(r); const good = M(V(C + B)); return { t: "mc", q: `Với ba điểm ${M(A + ", " + B + ", " + C)} bất kì, ${M(V(A + B) + " + " + V(C + A))} bằng`, a: good, d: [M(V(B + C)), M(V(A + C)), M(V(C + A))],
    lg: `Bước 1: Đổi chỗ: ${M(V(C + A) + " + " + V(A + B))}.\nBước 2: Quy tắc ba điểm: ${M("= " + V(C + B))}.\nKết luận: ${good}.` }; });
  add(L10, 4, r => { const L = pick4(r), [A, B, C, D] = L; const good = M(V(D + B)); return { t: "mc", q: `Cho hình bình hành ${M(A + B + C + D)} (hình vẽ). ${M(V(A + B) + " - " + V(A + D))} bằng`, fig: figHBH(L), a: good, d: [M(V(B + D)), M(V(A + C)), M(V(C + A))],
    lg: `Bước 1: Quy tắc hiệu (cùng điểm đầu ${A}): ${M(V(A + B) + " - " + V(A + D) + " = " + V(D + B))}.\nKết luận: ${good}.` }; });
  add(L10, 5, r => { const [A, B, C] = pick4(r), Mm = "M"; const good = M("2" + V(A + Mm)); return { t: "mc", q: `Cho tam giác ${M(A + B + C)}, ${M(Mm)} là trung điểm của ${M(B + C)}. Tổng ${M(V(A + B) + " + " + V(A + C))} bằng`, a: good, d: [M(V(A + Mm)), M(V(B + C)), M("\\dfrac12" + V(A + Mm))],
    lg: `Bước 1: ${M(V(A + B) + " = " + V(A + Mm) + " + " + V(Mm + B))}, ${M(V(A + C) + " = " + V(A + Mm) + " + " + V(Mm + C))}.\nBước 2: ${M(V(Mm + B) + " + " + V(Mm + C) + " = \\vec 0")} (M là trung điểm).\nKết luận: ${good}.` }; });
  add(L10, 6, r => { const a = [RN(r, -5, 5), RN(r, -5, 5)], b = [RN(r, -5, 5), RN(r, -5, 5)]; return { t: "num", q: `Cho ${M("\\vec a = " + pt(a[0], a[1]))}, ${M("\\vec b = " + pt(b[0], b[1]))}. Vectơ ${M("2\\vec a - 3\\vec b")} có hoành độ bằng bao nhiêu?`, a: 2 * a[0] - 3 * b[0],
    lg: `Bước 1: Hoành độ: ${M("2 \\cdot " + par(a[0]) + " - 3 \\cdot " + par(b[0]) + " = " + (2 * a[0] - 3 * b[0]))}.\nKết luận: ${2 * a[0] - 3 * b[0]}.` }; });
  add(L10, 7, r => { const A = [RN(r, -6, 6), RN(r, -6, 6)], B = [RN(r, -6, 6), RN(r, -6, 6)]; const C = [2 * A[0] - B[0], 2 * A[1] - B[1]];
    return { t: "num", q: `Cho ${M("A" + pt(A[0], A[1]))}, ${M("B" + pt(B[0], B[1]))}. Điểm ${M("C")} sao cho ${M("A")} là trung điểm của ${M("BC")}. Hoành độ của ${M("C")} là`, a: C[0],
      lg: `Bước 1: A là trung điểm BC: ${M("x_A = \\dfrac{x_B + x_C}{2}")}.\nBước 2: ${M("x_C = 2x_A - x_B = " + 2 * A[0] + " " + sg(-B[0]) + " = " + C[0])}.\nKết luận: ${C[0]}.` }; });
  add(L10, 8, r => { const [p, q, h] = P(r, [[3, 4, 5], [6, 8, 10], [5, 12, 13], [8, 6, 10], [12, 5, 13], [9, 12, 15], [8, 15, 17], [4, 3, 5]]), s1 = r() < .5 ? -1 : 1, s2 = r() < .5 ? -1 : 1;
    return { t: "num", q: `Tính độ dài của vectơ ${M("\\vec u = " + pt(s1 * p, s2 * q))}.`, a: h,
      lg: `Bước 1: ${M("|\\vec u| = \\sqrt{x^2 + y^2}")}.\nBước 2: ${M("\\sqrt{" + p * p + " + " + q * q + "} = \\sqrt{" + h * h + "} = " + h)}.\nKết luận: ${h}.` }; });
  add(L10, 9, r => { const A = [RN(r, -5, 5), RN(r, -5, 5)], B = [RN(r, -5, 5), RN(r, -5, 5)], C = [RN(r, -5, 5), RN(r, -5, 5)]; const u = [B[0] - A[0], B[1] - A[1]], v = [C[0] - A[0], C[1] - A[1]];
    return { t: "num", q: `Cho ${M("A" + pt(A[0], A[1]))}, ${M("B" + pt(B[0], B[1]))}, ${M("C" + pt(C[0], C[1]))}. Tính ${M(V("AB") + " \\cdot " + V("AC"))}.`, a: u[0] * v[0] + u[1] * v[1],
      lg: `Bước 1: ${M(V("AB") + " = " + pt(u[0], u[1]))}, ${M(V("AC") + " = " + pt(v[0], v[1]))}.\nBước 2: ${M(u[0] + " \\cdot " + par(v[0]) + " + " + par(u[1]) + " \\cdot " + par(v[1]) + " = " + (u[0] * v[0] + u[1] * v[1]))}.\nKết luận: ${u[0] * v[0] + u[1] * v[1]}.` }; },
    r => { const A = [RN(r, -4, 4), RN(r, -4, 4)], d = [RN(r, -3, 3), RN(r, -3, 3)], B = [A[0] + d[0], A[1] + d[1]], t = RN(r, -3, 3), C = [A[0] + t * d[0], A[1] + t * d[1]];
      return { t: "num", q: `Cho ${M("A" + pt(A[0], A[1]))}, ${M("B" + pt(B[0], B[1]))}, ${M("C(m; " + C[1] + ")")}. Tìm ${M("m")} để ba điểm ${M("A, B, C")} thẳng hàng.`, a: C[0],
        lg: `Bước 1: ${M(V("AB") + " = " + pt(d[0], d[1]))}, ${M(V("AC") + " = (m " + sg(-A[0]) + "; " + (C[1] - A[1]) + ")")}.\nBước 2: Thẳng hàng khi hai vectơ cùng phương: ${M("\\dfrac{m " + sg(-A[0]) + "}{" + d[0] + "} = \\dfrac{" + (C[1] - A[1]) + "}{" + d[1] + "}")}.\nKết luận: ${M("m = " + C[0])}.` }; });

  /* ---------- LỚP 11 ---------- */
  add(L11, 0, r => { const k = P(r, [2, 3, 4, 6]), m = R(r, 1, 6), R0 = k * m, rad = "\\dfrac{\\pi}{" + k + "}", pi = x => (x === 1 ? "\\pi" : x + "\\pi");
    const good = M(pi(m)); const bad = uniq(good, [M(pi(2 * m)), M(pi(R0)), M("\\dfrac{" + pi(m) + "}{2}"), M(String(m)), M(pi(m + 1))]).slice(0, 3);
    return { t: "mc", q: `Một cung tròn bán kính ${M(R0)} cm có số đo ${M(rad)} rad. Độ dài cung đó là (cm)`, a: good, d: bad,
      lg: `Bước 1: Độ dài cung ${M("l = R\\alpha")} (α tính bằng radian).\nBước 2: ${M("l = " + R0 + " \\cdot " + rad + " = " + pi(m))}.\nKết luận: ${good} cm.` }; });
  add(L11, 1, r => { const R0 = R(r, 2, 9), a = R(r, 2, 6); return { t: "num", q: `Một cung tròn bán kính ${M(R0)} cm có độ dài ${M(R0 * a)} cm. Số đo của cung đó là bao nhiêu radian?`, a: a,
    lg: `Bước 1: ${M("l = R\\alpha")} nên ${M("\\alpha = \\dfrac lR")}.\nBước 2: ${M("\\alpha = \\dfrac{" + R0 * a + "}{" + R0 + "} = " + a)} (rad).\nKết luận: ${a} rad.` }; });
  const TAN = { 30: "\\dfrac{\\sqrt3}{3}", 45: "1", 60: "\\sqrt3", 120: "-\\sqrt3", 135: "-1", 150: "-\\dfrac{\\sqrt3}{3}" };
  const COT = { 30: "\\sqrt3", 45: "1", 60: "\\dfrac{\\sqrt3}{3}", 120: "-\\dfrac{\\sqrt3}{3}", 135: "-1", 150: "-\\sqrt3" };
  add(L11, 2, r => { const d = P(r, [30, 45, 60, 120, 135, 150]), rad = ANG.find(x => x[0] === d)[1], cot = r() < 0.4, fn = cot ? "\\cot" : "\\tan", val = (cot ? COT : TAN)[d]; const pool = uniq(val, Object.values(TAN).concat(["0", "\\dfrac{\\sqrt2}{2}"]));
    return { t: "mc", q: `Giá trị của ${M(fn + " " + rad)} là`, a: M(val), d: SH(r, pool).slice(0, 3).map(M),
      lg: `Bước 1: ${cot ? M("\\cot\\alpha = \\dfrac{\\cos\\alpha}{\\sin\\alpha}") : M("\\tan\\alpha = \\dfrac{\\sin\\alpha}{\\cos\\alpha}")}, với ${M(rad + " = " + d + "^\\circ")}.\nBước 2: ${cot ? M("\\dfrac{" + COS[d] + "}{" + SIN[d] + "} = " + val) : M("\\dfrac{" + SIN[d] + "}{" + COS[d] + "} = " + val)}.\nKết luận: ${M(val)}.` }; });
  const TF11 = [["\\sin(\\pi - \\alpha) = \\sin\\alpha", true], ["\\cos(\\pi - \\alpha) = \\cos\\alpha", false], ["\\cos(-\\alpha) = \\cos\\alpha", true], ["\\sin(-\\alpha) = \\sin\\alpha", false], ["\\tan(\\pi + \\alpha) = \\tan\\alpha", true], ["\\cos\\left(\\dfrac{\\pi}{2} - \\alpha\\right) = \\sin\\alpha", true], ["\\sin(\\pi + \\alpha) = \\sin\\alpha", false], ["\\cos(\\pi + \\alpha) = -\\cos\\alpha", true], ["\\tan(-\\alpha) = \\tan\\alpha", false], ["\\sin\\left(\\dfrac{\\pi}{2} - \\alpha\\right) = \\cos\\alpha", true]];
  add(L11, 3, r => { const [s, v] = P(r, TF11); return { t: "tf", q: `Với mọi ${M("\\alpha")} (làm cho biểu thức có nghĩa): ${M(s)}. Đúng hay sai?`, a: v,
    lg: `Bước 1: Nhớ: cos đối, sin bù, phụ chéo, hơn kém π thì tan (cot).\nKết luận: ${v ? "ĐÚNG" : "SAI"}.` }; },
    r => { const g = P(r, [["\\cos(-\\alpha)", "\\cos\\alpha"], ["\\sin(-\\alpha)", "-\\sin\\alpha"], ["\\sin(\\pi - \\alpha)", "\\sin\\alpha"], ["\\cos(\\pi - \\alpha)", "-\\cos\\alpha"], ["\\cos\\left(\\dfrac{\\pi}{2} - \\alpha\\right)", "\\sin\\alpha"], ["\\tan(\\pi + \\alpha)", "\\tan\\alpha"], ["\\sin\\left(\\dfrac{\\pi}{2} + \\alpha\\right)", "\\cos\\alpha"], ["\\cos\\left(\\dfrac{\\pi}{2} + \\alpha\\right)", "-\\sin\\alpha"], ["\\tan(\\pi - \\alpha)", "-\\tan\\alpha"], ["\\sin(\\pi + \\alpha)", "-\\sin\\alpha"], ["\\tan(-\\alpha)", "-\\tan\\alpha"], ["\\sin\\left(\\dfrac{\\pi}{2} - \\alpha\\right)", "\\cos\\alpha"]]);
      return { t: "mc", q: `${M(g[0])} bằng`, a: M(g[1]), d: uniq(M(g[1]), ["\\sin\\alpha", "-\\sin\\alpha", "\\cos\\alpha", "-\\cos\\alpha", "\\tan\\alpha", "-\\tan\\alpha"].map(M)).slice(0, 3),
        lg: `Bước 1: Dùng giá trị lượng giác của các góc có liên quan đặc biệt (cos đối, sin bù, phụ chéo, hơn kém π).\nKết luận: ${M(g[0] + " = " + g[1])}.` }; });
  add(L11, 4, r => { const [a, b, c] = P(r, [[3, 4, 5], [4, 3, 5], [5, 12, 13], [12, 5, 13], [8, 15, 17], [7, 24, 25], [20, 21, 29]]), q2 = r() < 0.5; const good = M((q2 ? "-" : "") + F(a, b));
    return { t: "mc", q: `Cho ${M("\\sin\\alpha = " + F(a, c))} và ${M(q2 ? "\\dfrac{\\pi}{2} < \\alpha < \\pi" : "0 < \\alpha < \\dfrac{\\pi}{2}")}. Giá trị của ${M("\\tan\\alpha")} là`, a: good, d: uniq(good, [M((q2 ? "" : "-") + F(a, b)), M((q2 ? "-" : "") + F(b, a)), M(F(a, c))]).slice(0, 3),
      lg: `Bước 1: ${M("\\cos\\alpha = " + (q2 ? "-" : "") + F(b, c))} (vì ${M("\\cos^2\\alpha = 1 - \\sin^2\\alpha")} và xét dấu theo góc phần tư).\nBước 2: ${M("\\tan\\alpha = \\dfrac{\\sin\\alpha}{\\cos\\alpha} = " + (q2 ? "-" : "") + F(a, b))}.\nKết luận: ${good}.` }; },
    r => { const [a, b, c] = P(r, [[3, 4, 5], [4, 3, 5], [5, 12, 13], [12, 5, 13], [8, 15, 17], [15, 8, 17], [7, 24, 25], [24, 7, 25], [20, 21, 29], [21, 20, 29], [9, 40, 41], [12, 35, 37]]); const v = F(a * a - b * b, c * c);
      return { t: "num", q: `Cho ${M("\\sin\\alpha = " + F(a, c))}, ${M("\\cos\\alpha = " + F(b, c))}. Tính ${M("\\sin^2\\alpha - \\cos^2\\alpha")}.\n(nhập phân số dạng a/b)`, a: Fv(a * a - b * b, c * c),
        lg: `Bước 1: ${M(F(a * a, c * c) + " - " + F(b * b, c * c) + " = " + v)}.\nKết luận: ${M(v)}.` }; });
  const SUM = [[30, [10, 20], [5, 25], [12, 18], [15, 15]], [60, [20, 40], [15, 45], [25, 35], [10, 50]], [90, [30, 60], [40, 50], [20, 70], [35, 55]], [45, [15, 30], [20, 25], [10, 35]]];
  add(L11, 5, r => { const [s, ...pairs] = P(r, SUM), [x, y] = P(r, pairs), val = SIN[s] || (s === 90 ? "1" : ""); const good = M(val);
    return { t: "mc", q: `Giá trị của biểu thức ${M("\\sin " + x + "^\\circ \\cos " + y + "^\\circ + \\cos " + x + "^\\circ \\sin " + y + "^\\circ")} là`, a: good, d: uniq(good, ["\\dfrac12", "\\dfrac{\\sqrt3}{2}", "\\dfrac{\\sqrt2}{2}", "1", "0"].map(M)).slice(0, 3),
      lg: `Bước 1: Công thức cộng: ${M("\\sin a\\cos b + \\cos a\\sin b = \\sin(a + b)")}.\nBước 2: ${M("\\sin(" + x + "^\\circ + " + y + "^\\circ) = \\sin " + s + "^\\circ = " + val)}.\nKết luận: ${good}.` }; });
  add(L11, 6, r => { const opts = [["y = \\cos x", "chẵn"], ["y = \\sin x", "lẻ"], ["y = \\tan x", "lẻ"], ["y = \\cot x", "lẻ"], ["y = x\\sin x", "chẵn"], ["y = \\sin x\\cos x", "lẻ"], ["y = \\cos 2x", "chẵn"], ["y = \\sin 3x", "lẻ"], ["y = x^2\\cos x", "chẵn"], ["y = \\tan 2x", "lẻ"], ["y = |\\sin x|", "chẵn"], ["y = x + \\sin x", "lẻ"]]; const want = P(r, ["chẵn", "lẻ"]);
    const goods = opts.filter(o => o[1] === want), bads = opts.filter(o => o[1] !== want); const g = P(r, goods);
    return { t: "mc", q: `Hàm số nào sau đây là hàm số **${want}**?`, a: M(g[0]), d: SH(r, bads).slice(0, 3).map(o => M(o[0])),
      lg: `Bước 1: Hàm chẵn: ${M("f(-x) = f(x)")}; hàm lẻ: ${M("f(-x) = -f(x)")}.\nBước 2: cos là hàm chẵn; sin, tan, cot là hàm lẻ.\nKết luận: ${M(g[0])} là hàm số ${want}.` }; },
    r => { const k = R(r, 2, 6), c = P(r, ["\\dfrac{\\pi}{3}", "\\dfrac{\\pi}{4}", "1", "\\dfrac{\\pi}{6}"]), f = P(r, ["\\sin", "\\cos"]); const per = k === 2 ? "\\pi" : "\\dfrac{2\\pi}{" + k + "}";
      return { t: "mc", q: `Chu kì tuần hoàn của hàm số ${M("y = " + f + "\\left(" + k + "x + " + c + "\\right)")} là`, a: M(per), d: uniq(per, ["2\\pi", "\\dfrac{\\pi}{" + k + "}", k + "\\pi", "\\dfrac{\\pi}{" + 2 * k + "}"]).slice(0, 3).map(M),
        lg: `Bước 1: Hằng số cộng thêm trong ngoặc không làm đổi chu kì.\nBước 2: Chu kì ${M("\\dfrac{2\\pi}{" + k + "}")}.\nKết luận: ${M(per)}.` }; });
  add(L11, 7, r => { const a = 2 * RN(r, -4, 4), b = R(r, -6, 6); return { t: "num", q: `Giá trị lớn nhất của hàm số ${M("y = " + T(a, "\\sin x\\cos x", true) + " " + sg(b))} là`, a: Math.abs(a) / 2 + b,
    lg: `Bước 1: ${M("\\sin x\\cos x = \\dfrac12\\sin 2x")} nên ${M("y = " + T(a / 2, "\\sin 2x", true) + " " + sg(b))}.\nBước 2: ${M("y \\le " + Math.abs(a / 2) + " " + sg(b) + " = " + (Math.abs(a) / 2 + b))}.\nKết luận: ${Math.abs(a) / 2 + b}.` }; });
  add(L11, 8, r => { const d = P(r, [30, 45, 60, 120, 135, 150]), rad = ANG.find(x => x[0] === d)[1], val = TAN[d]; const good = M("x = " + rad + " + k\\pi");
    return { t: "mc", q: `Nghiệm của phương trình ${M("\\tan x = " + val)} là (${M("k \\in \\mathbb Z")})`, a: good, d: [M("x = " + rad + " + k2\\pi"), M("x = \\pm " + rad + " + k\\pi"), M("x = -" + rad + " + k\\pi")],
      lg: `Bước 1: ${M(val + " = \\tan " + rad)}.\nBước 2: ${M("\\tan x = \\tan\\alpha \\Leftrightarrow x = \\alpha + k\\pi")}.\nKết luận: ${good}.` }; },
    r => { const g = P(r, [["\\sin x = 0", "x = k\\pi"], ["\\cos x = 0", "x = \\dfrac{\\pi}{2} + k\\pi"], ["\\sin x = 1", "x = \\dfrac{\\pi}{2} + k2\\pi"], ["\\cos x = 1", "x = k2\\pi"], ["\\sin x = -1", "x = -\\dfrac{\\pi}{2} + k2\\pi"], ["\\cos x = -1", "x = \\pi + k2\\pi"]]);
      const pool = ["x = k\\pi", "x = \\dfrac{\\pi}{2} + k\\pi", "x = \\dfrac{\\pi}{2} + k2\\pi", "x = k2\\pi", "x = -\\dfrac{\\pi}{2} + k2\\pi", "x = \\pi + k2\\pi"].filter(x => x !== g[1]);
      return { t: "mc", q: `Nghiệm của phương trình ${M(g[0])} là (${M("k \\in \\mathbb Z")})`, a: M(g[1]), d: SH(r, pool).slice(0, 3).map(M),
        lg: `Bước 1: Đây là trường hợp đặc biệt – nhìn trên đường tròn lượng giác.\nKết luận: ${M(g[1])}.` }; });
  add(L11, 9, r => { const k = R(r, 1, 6); return { t: "num", q: `Phương trình ${M("\\tan x = " + P(r, ["1", "\\sqrt3", "-1", "\\dfrac{\\sqrt3}{3}"]))} có bao nhiêu nghiệm thuộc khoảng ${M("\\left(-\\dfrac{\\pi}{2}; " + (k === 1 ? "" : k) + "\\pi - \\dfrac{\\pi}{2}\\right)")}?`, a: k,
    lg: `Bước 1: Các nghiệm cách nhau ${M("\\pi")}, mỗi khoảng dài ${M("\\pi")} dạng ${M("\\left(-\\dfrac{\\pi}{2} + n\\pi; \\dfrac{\\pi}{2} + n\\pi\\right)")} có đúng 1 nghiệm.\nBước 2: Khoảng đã cho dài ${M(k === 1 ? "\\pi" : k + "\\pi")}, gồm ${k} khoảng như vậy.\nKết luận: ${k} nghiệm.` }; },
    r => { const k = R(r, 1, 12); return { t: "num", q: `Phương trình ${M("\\cos x = 0")} có bao nhiêu nghiệm thuộc đoạn ${M("[0; " + (k === 1 ? "" : k) + "\\pi]")}?`, a: k,
      lg: `Bước 1: ${M("\\cos x = 0 \\Leftrightarrow x = \\dfrac{\\pi}{2} + n\\pi")}.\nBước 2: ${M("0 \\le \\dfrac{\\pi}{2} + n\\pi \\le " + (k === 1 ? "" : k) + "\\pi")} cho ${M("n = 0, 1, \\dots, " + (k - 1))}.\nKết luận: ${k} nghiệm.` }; });

  /* ---------- LỚP 12 ---------- */
  add(L12, 0, r => { const B = bbt(r); const dec = B.up ? [iv(B.x1, B.x2)] : [iv("-\\infty", B.x1), iv(B.x2, "+\\infty")], inc = B.up ? [iv("-\\infty", B.x1), iv(B.x2, "+\\infty")] : [iv(B.x1, B.x2)];
    const good = M(P(r, dec)); return { t: "mc", q: "Cho hàm số có bảng biến thiên như hình. Hàm số **nghịch biến** trên khoảng nào?", fig: figBBT(B.x1, B.x2, B.f1, B.f2, B.up), a: good, d: uniq(good, [...inc.map(M), M(iv(Math.min(B.f1, B.f2), Math.max(B.f1, B.f2))), M(iv(B.x1, "+\\infty"))]).slice(0, 3),
      lg: `Bước 1: Nghịch biến khi ${M("y' < 0")} (mũi tên đi xuống).\nKết luận: ${good}.` }; },
    r => { const B = bbt(r), x = B.up ? B.x2 : B.x1; const tr = r() < 0.5, intv = tr ? (B.up ? iv(B.x2, "+\\infty") : iv(B.x1, B.x2)) : (B.up ? iv(B.x1, B.x2) : iv(B.x2, "+\\infty"));
      return { t: "tf", q: `Cho hàm số có bảng biến thiên như hình. Hàm số đồng biến trên khoảng ${M(intv)}. Đúng hay sai?`, fig: figBBT(B.x1, B.x2, B.f1, B.f2, B.up), a: tr,
        lg: `Bước 1: Trên khoảng ${M(intv)}, dấu của ${M("y'")} là ${tr ? "+" : "−"}.\nKết luận: ${tr ? "ĐÚNG" : "SAI"}.` }; });
  add(L12, 1, r => { const B = bbt(r), xcd = B.up ? B.x1 : B.x2, xct = B.up ? B.x2 : B.x1;
    return { t: "mc", q: "Cho hàm số có bảng biến thiên như hình. Hàm số đạt **cực đại** tại điểm", fig: figBBT(B.x1, B.x2, B.f1, B.f2, B.up), a: M("x = " + xcd), d: uniq(M("x = " + xcd), [M("x = " + xct), M("x = " + Math.max(B.f1, B.f2)), M("x = " + Math.min(B.f1, B.f2)), M("x = " + (xcd + 1))]).slice(0, 3),
      lg: `Bước 1: Tại ${M("x = " + xcd)}, ${M("y'")} đổi dấu từ + sang −.\nKết luận: Điểm cực đại ${M("x = " + xcd)}.` }; });
  add(L12, 2, r => { const a = RN(r, -9, 9); return { t: "num", q: `Hàm số ${M("y = x^3 " + sg(a) + "x " + sg(R(r, -5, 5)))} có bao nhiêu điểm cực trị?`, a: a < 0 ? 2 : 0,
    lg: `Bước 1: ${M("y' = 3x^2 " + sg(a))}.\nBước 2: ${a < 0 ? M("y' = 0") + " có hai nghiệm phân biệt và y' đổi dấu" : M("y' > 0") + " với mọi x"}.\nKết luận: ${a < 0 ? 2 : 0} điểm cực trị.` }; },
    r => { const a = RN(r, -9, 9); return { t: "num", q: `Hàm số ${M("y = x^4 " + sg(a) + "x^2 " + sg(R(r, -5, 5)))} có bao nhiêu điểm cực trị?`, a: a < 0 ? 3 : 1,
      lg: `Bước 1: ${M("y' = 4x^3 " + sg(2 * a) + "x = 2x(2x^2 " + sg(a) + ")")}.\nBước 2: ${a < 0 ? M("y' = 0") + " có 3 nghiệm đơn: x = 0 và " + M("x = \\pm\\sqrt{" + F(-a, 2) + "}") : "chỉ có nghiệm x = 0 (y' đổi dấu tại đó)"}.\nKết luận: ${a < 0 ? 3 : 1} điểm cực trị.` }; });
  add(L12, 3, r => { const k = R(r, 1, 4), c = R(r, -5, 5); const good = M(iv(-k, k));
    return { t: "mc", q: `Hàm số ${M("y = -x^3 + " + 3 * k * k + "x " + sg(c))} đồng biến trên khoảng nào?`, a: good, d: [M(iv("-\\infty", -k)), M(iv(k, "+\\infty")), M(iv(0, 2 * k))],
      lg: `Bước 1: ${M("y' = -3x^2 + " + 3 * k * k + " = -3(x^2 - " + k * k + ")")}.\nBước 2: ${M("y' > 0 \\Leftrightarrow -" + k + " < x < " + k)}.\nKết luận: ${good}.` }; },
    r => { const k = R(r, 1, 3), c = R(r, -5, 5); const good = M(iv(k, "+\\infty"));
      return { t: "mc", q: `Hàm số ${M("y = x^4 - " + 2 * k * k + "x^2 " + sg(c))} đồng biến trên khoảng nào sau đây?`, a: good, d: [M(iv(-k, k)), M(iv("-\\infty", -k)), M(iv(0, k))],
        lg: `Bước 1: ${M("y' = 4x^3 - " + 4 * k * k + "x = 4x(x - " + k + ")(x + " + k + ")")}.\nBước 2: Xét dấu: ${M("y' > 0")} trên ${M(iv(-k, 0))} và ${M(iv(k, "+\\infty"))}.\nKết luận: ${good}.` }; });
  add(L12, 4, r => { const k = R(r, 1, 3), c = R(r, -8, 8); return { t: "num", q: `Giá trị cực tiểu của hàm số ${M("y = x^3 - " + 3 * k * k + "x " + sg(c))} là`, a: c - 2 * k ** 3,
    lg: `Bước 1: ${M("y' = 0 \\Leftrightarrow x = \\pm " + k)}; cực tiểu tại ${M("x = " + k)}.\nBước 2: ${M("y(" + k + ") = " + k ** 3 + " - " + 3 * k ** 3 + " " + sg(c) + " = " + (c - 2 * k ** 3))}.\nKết luận: ${c - 2 * k ** 3}.` }; },
    r => { const k = R(r, 1, 5), c = R(r, -5, 5); return { t: "num", q: `Hàm số ${M("y = -x^3 + " + 3 * k * k + "x " + sg(c))} đạt cực đại tại ${M("x = ?")}`, a: k,
      lg: `Bước 1: ${M("y' = -3x^2 + " + 3 * k * k + " = 0 \\Leftrightarrow x = \\pm " + k)}.\nBước 2: Hệ số ${M("a < 0")}: y' đổi dấu từ + sang − tại ${M("x = " + k)}.\nKết luận: ${M("x = " + k)}.` }; });
  add(L12, 5, r => { const b = R(r, -3, 3), c = R(r, -6, 6); const f = x => -x * x + 2 * b * x + c; return { t: "num", q: `Giá trị lớn nhất của hàm số ${M("f(x) = -x^2 " + sg(2 * b) + "x " + sg(c))} trên đoạn ${M("[" + (b - 1) + "; " + (b + 2) + "]")} là`, a: f(b),
    lg: `Bước 1: ${M("f'(x) = -2x " + sg(2 * b) + " = 0 \\Leftrightarrow x = " + b)} (thuộc đoạn).\nBước 2: ${M("f(" + (b - 1) + ") = " + f(b - 1) + ",\\ f(" + b + ") = " + f(b) + ",\\ f(" + (b + 2) + ") = " + f(b + 2))}.\nKết luận: GTLN là ${f(b)}.` }; },
    r => { const c = R(r, -6, 6); const f = x => x ** 4 - 2 * x * x + c; return { t: "num", q: `Giá trị nhỏ nhất của hàm số ${M("f(x) = x^4 - 2x^2 " + sg(c))} trên đoạn ${M("[0; 2]")} là`, a: c - 1,
      lg: `Bước 1: ${M("f'(x) = 4x^3 - 4x = 0 \\Leftrightarrow x = 0")} hoặc ${M("x = \\pm 1")}; trên ${M("[0; 2]")} lấy x = 0, x = 1.\nBước 2: ${M("f(0) = " + f(0) + ",\\ f(1) = " + f(1) + ",\\ f(2) = " + f(2))}.\nKết luận: GTNN là ${c - 1}.` }; });
  add(L12, 6, r => { const a = RN(r, -5, 5), b = RN(r, -9, 9), d = RN(r, -6, 6); if (a * d === -b) return { t: "num", q: `Đồ thị hàm số ${M("y = \\dfrac{" + PL([[a, "x"], [b + 1, ""]]) + "}{x " + sg(-d) + "}")} có tiệm cận đứng ${M("x = x_0")}. Tìm ${M("x_0")}.`, a: d, lg: `Bước 1: Mẫu bằng 0 tại ${M("x = " + d)}.\nKết luận: ${M("x_0 = " + d)}.` };
    return { t: "num", q: `Đồ thị hàm số ${M("y = \\dfrac{" + PL([[a, "x"], [b, ""]]) + "}{x " + sg(-d) + "}")} có tiệm cận đứng ${M("x = x_0")}. Tìm ${M("x_0")}.`, a: d,
      lg: `Bước 1: Mẫu bằng 0 tại ${M("x = " + d)}, tử khác 0 tại đó.\nKết luận: ${M("x_0 = " + d)}.` }; },
    r => { const a = RN(r, -6, 6), b = RN(r, -9, 9), c = RN(r, -5, 5); const good = M("y = " + PL([[1, "x"], [a, ""]]));
      return { t: "mc", q: `Tiệm cận xiên của đồ thị hàm số ${M("y = x " + sg(a) + " + \\dfrac{" + b + "}{x " + sg(-c) + "}")} là`, a: good, d: uniq(good, [M("y = x"), M("y = " + PL([[1, "x"], [-a, ""]])), M("x = " + c), M("y = " + PL([[1, "x"], [b, ""]]))]).slice(0, 3),
        lg: `Bước 1: Khi ${M("x \\to \\pm\\infty")}, ${M("\\dfrac{" + b + "}{x " + sg(-c) + "} \\to 0")}.\nKết luận: Tiệm cận xiên ${good}.` }; });
  add(L12, 7, r => { const c = R(r, -5, 5), cd = c + 2, ct = c - 2, k = R(r, 0, 2); const m = k === 0 ? R(r, ct + 1, cd - 1) : k === 1 ? P(r, [cd, ct]) : P(r, [cd + R(r, 1, 3), ct - R(r, 1, 3)]); const ans = m > ct && m < cd ? 3 : (m === cd || m === ct) ? 2 : 1;
    return { t: "num", q: `Số giao điểm của đồ thị hàm số ${M("y = x^3 - 3x " + sg(c))} với đường thẳng ${M("y = " + m)} là`, a: ans,
      lg: `Bước 1: ${M("y' = 3x^2 - 3 = 0 \\Leftrightarrow x = \\pm1")}; ${M("y_{\\text{CĐ}} = y(-1) = " + cd)}, ${M("y_{\\text{CT}} = y(1) = " + ct)}.\nBước 2: So sánh ${m} với ${ct} và ${cd}.\nKết luận: ${ans} giao điểm.` }; },
    r => { const B = bbt(r), cd = Math.max(B.f1, B.f2), ct = Math.min(B.f1, B.f2), v0 = P(r, [R(r, ct + 1, Math.max(ct + 1, cd - 1)), cd, ct, cd + R(r, 1, 3), ct - R(r, 1, 3)]), m2 = 2 * v0; const v = v0, ans = v > ct && v < cd ? 3 : (v === cd || v === ct) ? 2 : 1;
      return { t: "num", q: `Cho hàm số ${M("y = f(x)")} có bảng biến thiên như hình. Số nghiệm của phương trình ${M("2f(x) = " + m2)} là`, fig: figBBT(B.x1, B.x2, B.f1, B.f2, B.up), a: ans,
        lg: `Bước 1: Phương trình tương đương ${M("f(x) = " + v)}.\nBước 2: Đường thẳng ${M("y = " + v)} nằm ${ans === 3 ? "giữa" : "ngoài"} giá trị cực tiểu ${ct} và cực đại ${cd}.\nKết luận: ${ans} nghiệm.` }; });
  add(L12, 8, r => { const a = RN(r, -3, 3), b = RN(r, -4, 4), v = a * b; const good = M("m < " + v);
    return { t: "mc", q: `Tìm ${M("m")} để hàm số ${M("y = \\dfrac{" + PL([[a, "x"], [1, "m"]]) + "}{x " + sg(b) + "}")} đồng biến trên từng khoảng xác định.`, a: good, d: [M("m > " + v), M("m \\le " + v), M("m \\ge " + v)],
      lg: `Bước 1: ${M("y' = \\dfrac{" + a + " \\cdot " + par(b) + " - m}{(x " + sg(b) + ")^2}")}.\nBước 2: Đồng biến trên từng khoảng khi ${M(v + " - m > 0")}.\nKết luận: ${good}.` }; },
    r => { const a = RN(r, -3, 3), v = -3 * a * a; const good = M("m \\le " + v);
      return { t: "mc", q: `Tìm ${M("m")} để hàm số ${M("y = -x^3 " + sg(3 * a) + "x^2 + mx " + sg(R(r, 1, 9)))} nghịch biến trên ${M("\\mathbb R")}.`, a: good, d: [M("m < " + v), M("m \\ge " + v), M("m \\le " + -v)],
        lg: `Bước 1: ${M("y' = -3x^2 " + sg(6 * a) + "x + m")}.\nBước 2: Nghịch biến trên ${M("\\mathbb R")} khi ${M("\\Delta' = " + 9 * a * a + " + 3m \\le 0")}.\nKết luận: ${good}.` }; });
  add(L12, 9, r => { const t = R(r, 3, 25), Pc = 4 * t; return { t: "num", q: `Trong các hình chữ nhật có chu vi ${M(Pc)} m, hình có diện tích lớn nhất có diện tích bằng bao nhiêu m²?`, a: t * t,
    lg: `Bước 1: Gọi một cạnh là x thì cạnh kia là ${M(Pc / 2 + " - x")}: ${M("S(x) = x(" + Pc / 2 + " - x)")}.\nBước 2: ${M("S'(x) = " + Pc / 2 + " - 2x = 0 \\Leftrightarrow x = " + t)} (đổi dấu + sang −).\nBước 3: ${M("S_{max} = " + t + " \\cdot " + t + " = " + t * t)}.\nKết luận: ${t * t} m².` }; },
    r => { const k = R(r, 1, 12); return { t: "num", q: `Một vật chuyển động theo quy luật ${M("s(t) = -t^3 + " + 3 * k + "t^2")} (t tính bằng giây, s tính bằng mét). Vận tốc lớn nhất của vật (m/s) trong khoảng thời gian chuyển động là`, a: 3 * k * k,
      lg: `Bước 1: ${M("v(t) = s'(t) = -3t^2 + " + 6 * k + "t")}.\nBước 2: ${M("v'(t) = -6t + " + 6 * k + " = 0 \\Leftrightarrow t = " + k)}.\nBước 3: ${M("v(" + k + ") = " + -3 * k * k + " + " + 6 * k * k + " = " + 3 * k * k)}.\nKết luận: ${3 * k * k} m/s.` }; });

  const G0 = {
    "6": { 0: { ten: "Số tự nhiên", lv: L6, bao: BAO6 } },
    "7": { 0: { ten: "Số hữu tỉ", lv: L7, bao: BAO7 } },
    "8": { 0: { ten: "Đa thức", lv: L8, bao: BAO8 } },
    "9": { 0: { ten: "Hệ phương trình bậc nhất hai ẩn", lv: L9, bao: BAO9 } },
    "10": { 3: { ten: "Vectơ", lv: L10, bao: BAO10 } },
    "11": { 0: { ten: "Lượng giác", lv: L11, bao: BAO11 } },
    "12": { 0: { ten: "Ứng dụng đạo hàm", lv: L12, bao: BAO12 } }
  };
  const G = window.GAME_DE = window.GAME_DE || {};
  Object.keys(G0).forEach(l => { G[l] = Object.assign(G[l] || {}, G0[l]); });
  window.GAME_DE_FIG = { figHBH, figTrucSo, figHaiDuong, figBBT };
  // bộ công cụ dùng chung cho các gói câu hỏi mở rộng (assets/vgtt/*.js)
  window.VGH = { R, RN, P, SH, gcd, red, F, Fv, M, V, sg, par, T, PL, pw, mono, uniq, fmt, LETTERS, SV, lab, figHBH, figTrucSo, figHaiDuong, figBBT };
})();
/* Nâng cấp – LỚP 6 · Chương I. Tập hợp các số tự nhiên: đủ 4 mẫu mỗi cảnh giới, thay câu cố định – không dùng ⇔, ⇒ */
(function () {
  "use strict";
  const { R, RN, P, SH, M, uniq } = window.VGH;
  const ex = (arr, bad) => [...new Set(arr.map(String))].filter(x => !bad.map(String).includes(x)).slice(0, 3);
  const pad = g => r => { const q = g(r); if (q && q.t === "mc") { const d = [...new Set(q.d.map(String))].filter(x => x !== q.a); if (d.length < 3 && !d.some(x => /bằng nhau/.test(x))) { const t = [...String(q.a).matchAll(/\d+/g)]; for (const dl of [1, -1, 2, 3, -2]) { if (d.length >= 3 || !t.length) break; const m = t[t.length - 1], s = q.a.slice(0, m.index) + Math.max(0, +m[0] + dl) + q.a.slice(m.index + m[0].length); if (s !== q.a && !d.includes(s)) d.push(s); } q.d = d; } } return q; };
  const L = window.GAME_DE["6"][0].lv;
  L.forEach((gs, i) => gs.forEach((g, j) => { gs[j] = pad(g); }));
  // thay hai câu cố định
  L[1][2] = r => { const it = P(r, [[R(r, 1, 99), "\\mathbb N^*", true], [0, "\\mathbb N^*", false], [0, "\\mathbb N", true], [R(r, 1, 99), "\\mathbb N", true], ["\\dfrac{" + R(r, 1, 9) + "}{" + P(r, [2, 3, 7]) + "}", "\\mathbb N", false], [R(r, 2, 9) + ",5", "\\mathbb N", false]]);
    return { t: "tf", q: `Khẳng định ${M(it[0] + " \\in " + it[1])}.`, a: it[2],
      lg: `Bước 1: ${M("\\mathbb N = \\{0; 1; 2; \\ldots\\}")}; ${M("\\mathbb N^* = \\{1; 2; 3; \\ldots\\}")} không có số 0; phân số, số thập phân không nguyên không thuộc ${M("\\mathbb N")}.\nBước 2: Xét số ${M(it[0])}.\nKết luận: Khẳng định ${it[2] ? "ĐÚNG" : "SAI"}.` }; };
  L[7][2] = r => { const a = R(r, 2, 30), b = R(r, 2, 6), c = R(r, 2, 5), d = R(r, 1, 20); const c2 = c * c, bc = b * c2, s1 = a + bc, s2 = s1 - d;
    return { t: "order", q: `Tính ${M(a + " + " + b + " \\cdot " + c + "^2 - " + d)}. Kéo thả để sắp xếp các bước theo đúng thứ tự thực hiện phép tính:`,
      items: [M(c + "^2 = " + c2), M(b + " \\cdot " + c2 + " = " + bc), M(a + " + " + bc + " = " + s1), M(s1 + " - " + d + " = " + s2)],
      lg: `Bước 1: Luỹ thừa trước: ${M(c + "^2 = " + c2)}.\nBước 2: Rồi nhân: ${M(b + " \\cdot " + c2 + " = " + bc)}.\nBước 3: Cộng, trừ từ trái sang phải: ${M(a + " + " + bc + " - " + d + " = " + s2)}.\nKết luận: ${s2}.` }; };
  const ADD = [
    r => { const a = R(r, 2, 20), b = a + R(r, 3, 8), x = R(r, a, b - 1), y = P(r, [a - 1, b, b + 1, a - 2].filter(v => v >= 0));
      return { t: "fill", q: `Cho ${M("A = \\{x \\in \\mathbb N \\mid " + a + " \\le x < " + b + "\\}")}. Kéo thả kí hiệu thích hợp: ${M(x)} [[1]] ${M("A")};   ${M(y)} [[2]] ${M("A")}`, slots: [M("\\in"), M("\\notin")], extra: [M("\\subset"), M("=")],
        lg: `Bước 1: ${M("A = \\{" + Array.from({ length: b - a }, (_, i) => a + i).join("; ") + "\\}")}.\nBước 2: ${M(x + " \\in A")}, ${M(y + " \\notin A")}.\nKết luận: ${M("\\in")} và ${M("\\notin")}.` }; },
    r => { const a = R(r, 1, 40), b = a + R(r, 10, 60), ev = r() < 0.5; let n = 0; for (let x = a; x <= b; x++) if ((x % 2 === 0) === ev) n++;
      return { t: "num", q: `Tập hợp các số tự nhiên **${ev ? "chẵn" : "lẻ"}** từ ${M(a)} đến ${M(b)} có bao nhiêu phần tử?`, a: n,
        lg: `Bước 1: Số ${ev ? "chẵn" : "lẻ"} nhỏ nhất là ${a % 2 === (ev ? 0 : 1) ? a : a + 1}, lớn nhất là ${b % 2 === (ev ? 0 : 1) ? b : b - 1}; hai số liên tiếp cách nhau 2.\nBước 2: Số phần tử ${M("= (" + (b % 2 === (ev ? 0 : 1) ? b : b - 1) + " - " + (a % 2 === (ev ? 0 : 1) ? a : a + 1) + ") : 2 + 1 = " + n)}.\nKết luận: ${n}.` }; },
    r => { const n = R(r, 1000, 9999), d = String(n).split("").map(Number);
      return { t: "fill", q: `Kéo thả số thích hợp: ${M(n + " = " + d[0] + " \\cdot 1000 + " + d[1] + " \\cdot 100 +")} [[1]]${M("\\cdot 10 +")} [[2]]`, slots: [String(d[2]), String(d[3])], extra: ex([d[0], d[1], d[2] + 1, (d[3] + 5) % 10], [d[2], d[3]]),
        lg: `Bước 1: Chữ số hàng chục là ${d[2]}, hàng đơn vị là ${d[3]}.\nKết luận: ${d[2]} và ${d[3]}.` }; },
    r => { const n = R(r, 10, 9999), k = R(r, 0, 3); const st = [[`Số liền sau của ${n} là ${n + 1}`, true], [`Số liền trước của ${n} là ${n + 1}`, false], [`Số liền trước của ${n} là ${n - 1}`, true], [`Giữa ${n} và ${n + 2} có hai số tự nhiên`, false]][k];
      return { t: "tf", q: `${st[0]}.`, a: st[1],
        lg: `Bước 1: Số liền sau của ${M("a")} là ${M("a + 1")}; số liền trước của ${M("a")} (${M("a \\ge 1")}) là ${M("a - 1")}.\nBước 2: ${k === 3 ? "Giữa " + n + " và " + (n + 2) + " chỉ có một số là " + (n + 1) : "Đối chiếu với định nghĩa"}.\nKết luận: Khẳng định ${st[1] ? "ĐÚNG" : "SAI"}.` }; },
    r => { const a = R(r, 11, 99), b = R(r, 11, 89), c = 100 - b;
      return { t: "fill", q: `Tính nhanh: ${M(a + " \\cdot " + b + " + " + a + " \\cdot " + c + " = " + a + " \\cdot (")}[[1]]${M(") =")} [[2]]`, slots: [M(b + " + " + c), String(a * 100)], extra: [M(b + " \\cdot " + c), String(a * 10), String(a + 100)],
        lg: `Bước 1: Tính chất phân phối: ${M("a \\cdot b + a \\cdot c = a \\cdot (b + c)")}.\nBước 2: ${M(a + " \\cdot (" + b + " + " + c + ") = " + a + " \\cdot 100 = " + a * 100)}.\nKết luận: ${a * 100}.` }; },
    r => { const b = R(r, 2, 9), x = R(r, 2, 40), a = R(r, 5, 200); const c = a + b * x; const good = M("x = " + x);
      return { t: "mc", q: `Tìm số tự nhiên ${M("x")}, biết ${M(a + " + " + b + "x = " + c)}.`, a: good, d: uniq(good, [M("x = " + (c - a)), M("x = " + (x + 1)), M("x = " + Math.floor(c / b)), M("x = " + (x - 1))]).slice(0, 3),
        lg: `Bước 1: ${M(b + "x = " + c + " - " + a + " = " + (c - a))}.\nBước 2: ${M("x = " + (c - a) + " : " + b + " = " + x)}.\nKết luận: ${good}.` }; },
    r => { const a = R(r, 2, 9), m = R(r, 2, 9), n = R(r, 2, 9), p = R(r, 10, 20), q = R(r, 2, 9);
      return { t: "fill", q: `Cho ${M(a + "^{" + m + "} \\cdot " + a + "^{" + n + "} = " + a + "^u")} và ${M(a + "^{" + p + "} : " + a + "^{" + q + "} = " + a + "^v")}. Kéo thả: ${M("u =")} [[1]];   ${M("v =")} [[2]]`, slots: [String(m + n), String(p - q)], extra: ex([m * n, p + q, m + n + 1], [m + n, p - q]),
        lg: `Bước 1: ${M("a^m \\cdot a^n = a^{m + n}")}: ${M(a + "^{" + (m + n) + "}")}.\nBước 2: ${M("a^m : a^n = a^{m - n}")}: ${M(a + "^{" + (p - q) + "}")}.\nKết luận: ${m + n} và ${p - q}.` }; },
    r => { const a = R(r, 2, 9), b = R(r, 10, 99), c = R(r, 2, 9), d = R(r, 1, 50); const v = b - a * c + d;
      return { t: "num", q: `Tính giá trị biểu thức ${M(b + " - " + a + " \\cdot " + c + " + " + d)}.`, a: v,
        lg: `Bước 1: Nhân trước: ${M(a + " \\cdot " + c + " = " + a * c)}.\nBước 2: Trừ, cộng từ trái sang phải: ${M(b + " - " + a * c + " + " + d + " = " + v)}.\nKết luận: ${v}.` }; },
    r => { const a = P(r, [2, 3, 5]), x = R(r, 2, a === 2 ? 9 : 5), ok = r() < 0.5, c = ok ? x : x + P(r, [-1, 1]);
      return { t: "tf", q: `Nếu ${M(a + "^x = " + a ** x)} thì ${M("x = " + c)}.`, a: c === x,
        lg: `Bước 1: Viết ${M(a ** x + " = " + a + "^{" + x + "}")}.\nBước 2: ${M(a + "^x = " + a + "^{" + x + "}")} nên ${M("x = " + x)}.\nKết luận: Khẳng định ${c === x ? "ĐÚNG" : "SAI"}.` }; },
    r => { const a = R(r, 1, 20), d = R(r, 2, 7), n = R(r, 10, 40); const b = a + (n - 1) * d, S = n * (a + b) / 2;
      return { t: "num", q: `Tính tổng ${M(a + " + " + (a + d) + " + " + (a + 2 * d) + " + \\ldots + " + b)}.`, a: S,
        lg: `Bước 1: Dãy cách đều ${d}; số số hạng: ${M("(" + b + " - " + a + ") : " + d + " + 1 = " + n)}.\nBước 2: Tổng ${M("= (" + a + " + " + b + ") \\cdot " + n + " : 2 = " + S)}.\nKết luận: ${S}.` }; }
  ];
  ADD.forEach((g, i) => { if (L[i].length < 4) L[i].push(g); });
})();
/* Nâng cấp – LỚP 7 · Chương I. Số hữu tỉ: đủ 4 mẫu mỗi cảnh giới – không dùng ⇔, ⇒ */
(function () {
  "use strict";
  const { R, RN, P, SH, F, Fv, M, par, uniq, gcd } = window.VGH;
  const pad = g => r => { const q = g(r); if (q && q.t === "mc") { const d = [...new Set(q.d.map(String))].filter(x => x !== q.a); if (d.length < 3 && !d.some(x => /bằng nhau/.test(x))) { const t = [...String(q.a).matchAll(/\d+/g)]; for (const dl of [1, -1, 2, 3, -2]) { if (d.length >= 3 || !t.length) break; const m = t[t.length - 1], s = q.a.slice(0, m.index) + Math.max(0, +m[0] + dl) + q.a.slice(m.index + m[0].length); if (s !== q.a && !d.includes(s)) d.push(s); } q.d = d; } } return q; };
  const pf = (r, lo = 1, hi = 9) => { let p, q; do { p = RN(r, -hi, hi); q = R(r, 2, 9); } while (!p || gcd(Math.abs(p), q) !== 1); return [p, q]; };
  const pp = (a, b) => (a < 0 ? "\\left(" + F(a, b) + "\\right)" : F(a, b));
  const L = window.GAME_DE["7"][0].lv;
  L.forEach(gs => gs.forEach((g, j) => { gs[j] = pad(g); }));
  const ADD = [
    r => { const [p, q] = pf(r), c = RN(r, -20, 20) || 7;
      return { t: "fill", q: `Kéo thả số đối thích hợp: số đối của ${M(F(p, q))} là [[1]];   số đối của ${M(c)} là [[2]]`, slots: [M(F(-p, q)), M(-c)], extra: [M(F(q, p)), M(c), M(F(p, q))].filter(x => x !== M(F(-p, q)) && x !== M(-c)),
        lg: `Bước 1: Số đối của ${M("a")} là ${M("-a")}, tổng hai số đối bằng 0.\nKết luận: ${M(F(-p, q))} và ${M(-c)}.` }; },
    r => { let fs; do { fs = [pf(r), pf(r), pf(r), pf(r)]; } while (new Set(fs.map(([p, q]) => (p / q).toFixed(6))).size < 4); const s = fs.slice().sort((a, b) => a[0] / a[1] - b[0] / b[1]);
      return { t: "order", q: "Kéo thả để sắp xếp các số hữu tỉ theo thứ tự **tăng dần** (nhỏ ở trên):", items: s.map(([p, q]) => M(F(p, q))),
        lg: `Bước 1: Số âm nhỏ hơn số dương; so sánh các phân số cùng dấu bằng cách quy đồng hoặc đổi ra số thập phân: ${s.map(([p, q]) => M(F(p, q) + " \\approx " + String(Math.round(p / q * 100) / 100).replace(".", ","))).join("; ")}.\nKết luận: ${s.map(([p, q]) => M(F(p, q))).join(" < ")}.` }; },
    r => { const [p, q] = pf(r), side = r() < 0.5; const t = side ? p < 0 : p > 0;
      return { t: "tf", q: `Trên trục số nằm ngang, điểm biểu diễn số ${M(F(p, q))} nằm bên ${side ? "**trái**" : "**phải**"} điểm ${M("O")}.`, a: t,
        lg: `Bước 1: Số hữu tỉ âm nằm bên trái điểm ${M("O")}, số dương nằm bên phải.\nBước 2: ${M(F(p, q))} là số ${p < 0 ? "âm" : "dương"}.\nKết luận: Khẳng định ${t ? "ĐÚNG" : "SAI"}.` }; },
    r => { const [a, b] = pf(r), [c, d] = pf(r); const s = F(a * d + b * c, b * d);
      return { t: "fill", q: `Kéo thả kết quả đúng: ${M(F(a, b) + " + " + (c < 0 ? "\\left(" + F(c, d) + "\\right)" : F(c, d)) + " =")} [[1]]`, slots: [M(s)], extra: uniq(M(s), [M(F(a + c, b + d)), M(F(a * d - b * c, b * d)), M(F(a * c, b * d))]).slice(0, 3),
        lg: `Bước 1: Quy đồng mẫu ${b * d}: ${M("\\dfrac{" + a * d + "}{" + b * d + "} + \\dfrac{" + b * c + "}{" + b * d + "}")}.\nBước 2: Cộng tử: ${M("\\dfrac{" + (a * d + b * c) + "}{" + b * d + "} = " + s)}.\nKết luận: ${M(s)}.` }; },
    r => { const [a, b] = pf(r), [c, d] = pf(r); const g0 = M(F(a * c, b * d));
      return { t: "mc", q: `Kết quả của ${M(F(a, b) + " \\cdot " + (c < 0 ? "\\left(" + F(c, d) + "\\right)" : F(c, d)))} là`, a: g0, d: uniq(g0, [M(F(a * d, b * c)), M(F(-a * c, b * d)), M(F(a + c, b * d)), M(F(a * c, b + d))]).slice(0, 3),
        lg: `Bước 1: Nhân tử với tử, mẫu với mẫu: ${M("\\dfrac{" + a + " \\cdot " + par(c) + "}{" + b + " \\cdot " + d + "}")}.\nBước 2: Rút gọn: ${g0}.\nKết luận: ${g0}.` }; },
    r => { const [p, q] = pf(r, 1, 5), n = P(r, [2, 3]); const v = F(p ** n, q ** n);
      return { t: "fill", q: `Kéo thả kết quả đúng: ${M("\\left(" + F(p, q) + "\\right)^" + n + " =")} [[1]]`, slots: [M(v)], extra: uniq(M(v), [M(F(p * n, q * n)), M(F(p ** n, q)), M(F(-(p ** n), q ** n)), M(F(p * n, q))]).slice(0, 3),
        lg: `Bước 1: ${M("\\left(\\dfrac ab\\right)^n = \\dfrac{a^n}{b^n}")}.\nBước 2: ${M("\\dfrac{" + par(p) + "^" + n + "}{" + q + "^" + n + "} = " + v)}.\nKết luận: ${M(v)}.` }; },
    r => { const [a, b] = pf(r), [c, d] = pf(r); const x = [a * d + b * c, b * d], ok = r() < 0.5, cl = ok ? F(x[0], x[1]) : F(a * d - b * c, b * d); const t = cl === F(x[0], x[1]);
      return { t: "tf", q: `Nếu ${M("x - " + (a < 0 ? "\\left(" + F(a, b) + "\\right)" : F(a, b)) + " = " + F(c, d))} thì ${M("x = " + cl)}.`, a: t,
        lg: `Bước 1: Chuyển vế: ${M("x = " + F(c, d) + " + " + (a < 0 ? "\\left(" + F(a, b) + "\\right)" : F(a, b)))}.\nBước 2: ${M("x = " + F(x[0], x[1]))}.\nKết luận: Khẳng định ${t ? "ĐÚNG" : "SAI"}.` }; },
    r => { const [a, b] = pf(r, 1, 6), [c, d] = pf(r, 1, 6), k = R(r, 2, 5); const v = [a * d * k + c * b, b * d];
      return { t: "num", q: `Tính ${M(k + " \\cdot " + (a < 0 ? "\\left(" + F(a, b) + "\\right)" : F(a, b)) + " + " + (c < 0 ? "\\left(" + F(c, d) + "\\right)" : F(c, d)))} (ghi phân số dạng a/b nếu cần).`, a: Fv(v[0], v[1]),
        lg: `Bước 1: Nhân trước: ${M(k + " \\cdot " + pp(a, b) + " = " + F(k * a, b))}.\nBước 2: Cộng: ${M(F(k * a, b) + " + " + pp(c, d) + " = " + F(v[0], v[1]))}.\nKết luận: ${M(F(v[0], v[1]))}.` }; },
    r => { const [a, b] = pf(r, 1, 9); let [c, d] = pf(r, 1, 9); if (c < 0) c = -c; const r1 = [a * d + c * b, b * d], r2 = [a * d - c * b, b * d]; const s = [r1, r2].sort((u, v) => u[0] / u[1] - v[0] / v[1]);
      return { t: "order", q: `Kéo thả để sắp xếp hai nghiệm của phương trình ${M("\\left(x - " + (a < 0 ? "\\left(" + F(a, b) + "\\right)" : F(a, b)) + "\\right)^2 = \\left(" + F(c, d) + "\\right)^2")} theo thứ tự **tăng dần**:`, items: s.map(v => M(F(v[0], v[1]))),
        lg: `Bước 1: ${M("x - " + pp(a, b) + " = " + F(c, d))} hoặc ${M("x - " + pp(a, b) + " = -" + F(c, d))}.\nBước 2: ${M("x = " + F(r1[0], r1[1]))} hoặc ${M("x = " + F(r2[0], r2[1]))}.\nKết luận: ${s.map(v => M(F(v[0], v[1]))).join(" < ")}.` }; },
    r => { const L0 = R(r, 2, 12) * 10, [p, q] = P(r, [[1, 4], [2, 5], [3, 10], [1, 5], [3, 4], [2, 3], [1, 2]]), [p2, q2] = P(r, [[1, 2], [1, 3], [2, 3], [1, 4]]); const used1 = L0 * p / q, rest = L0 - used1, used2 = rest * p2 / q2, left = rest - used2;
      return { t: "num", q: `Một tấm vải dài ${M(L0)} m. Lần đầu cắt ${M(F(p, q))} tấm vải, lần sau cắt ${M(F(p2, q2))} phần còn lại. Tấm vải còn lại bao nhiêu mét (ghi phân số dạng a/b nếu cần)?`, a: Fv(Math.round(left * 3600), 3600),
        lg: `Bước 1: Lần đầu cắt ${M(F(p, q) + " \\cdot " + L0 + " = " + F(Math.round(used1 * 60), 60))} m, còn ${M(F(Math.round(rest * 60), 60))} m.\nBước 2: Lần sau cắt ${M(F(p2, q2) + " \\cdot " + F(Math.round(rest * 60), 60) + " = " + F(Math.round(used2 * 3600), 3600))} m.\nBước 3: Còn lại ${M(F(Math.round(left * 3600), 3600))} m.\nKết luận: ${M(F(Math.round(left * 3600), 3600))} m.` }; }
  ];
  ADD.forEach((g, i) => { if (L[i].length < 4) L[i].push(g); });
})();
/* Nâng cấp – LỚP 8 · Chương I. Đa thức: đủ 4 mẫu mỗi cảnh giới – không dùng ⇔, ⇒ */
(function () {
  "use strict";
  const { R, RN, P, SH, F, Fv, M, PL, par, uniq } = window.VGH;
  const pad = g => r => { const q = g(r); if (q && q.t === "mc") { const d = [...new Set(q.d.map(String))].filter(x => x !== q.a); if (d.length < 3 && !d.some(x => /bằng nhau/.test(x))) { const t = [...String(q.a).matchAll(/\d+/g)]; for (const dl of [1, -1, 2, 3, -2]) { if (d.length >= 3 || !t.length) break; const m = t[t.length - 1], s = q.a.slice(0, m.index) + Math.max(0, +m[0] + dl) + q.a.slice(m.index + m[0].length); if (s !== q.a && !d.includes(s)) d.push(s); } q.d = d; } } return q; };
  const ex = (arr, bad) => [...new Set(arr.map(String))].filter(x => !bad.map(String).includes(x)).slice(0, 3);
  const sg = v => (v < 0 ? "- " + -v : "+ " + v);
  const mono = (c, p, q) => (c === 1 ? "" : c === -1 ? "-" : c) + (p ? "x" + (p > 1 ? "^" + p : "") : "") + (q ? "y" + (q > 1 ? "^" + q : "") : "");
  const L = window.GAME_DE["8"][0].lv;
  L.forEach(gs => gs.forEach((g, j) => { gs[j] = pad(g); }));
  const pw = (v, e) => (e === 1 ? v : v + "^{" + e + "}");
  L[1][2] = r => { const a = RN(r, -9, 9) || 2, m = R(r, 1, 5), k = R(r, 1, 4); const good = M(pw("x", m) + pw("y", k));
    return { t: "mc", q: `Phần biến của đơn thức ${M(mono(a, m, k))} là`, a: good, d: uniq(good, [M(a + ""), M(pw("x", k) + pw("y", m)), M(pw("x", m + k)), M(pw("x", m) + pw("y", k + 1)), M(pw("x", m + 1) + pw("y", k))]).slice(0, 3),
      lg: `Bước 1: Đơn thức gồm hệ số (phần số) nhân với phần biến.\nKết luận: Hệ số ${a}, phần biến ${good}.` }; };
  const ADD = [
    r => { const c = RN(r, -9, 9) || 3, p = R(r, 1, 4), q = R(r, 1, 3), k = R(r, 0, 3); const it = [[mono(c, p, q), true], [mono(c, p, 0) + " + y", false], ["\\dfrac{" + c + "}{x}", false], [c + "x^" + p + "y^" + q + "z", true]][k];
      return { t: "tf", q: `Biểu thức ${M(it[0])} là một đơn thức.`, a: it[1],
        lg: `Bước 1: Đơn thức là biểu thức chỉ gồm một số, một biến hoặc một tích giữa các số và các biến.\nBước 2: ${it[1] ? "Biểu thức là tích của số và các biến" : k === 1 ? "Biểu thức có phép cộng" : "Biểu thức có biến ở mẫu"}.\nKết luận: Khẳng định ${it[1] ? "ĐÚNG" : "SAI"}.` }; },
    r => { const c = RN(r, -12, 12) || 5, p = R(r, 1, 5), q = R(r, 1, 4); return { t: "fill", q: `Đơn thức ${M(mono(c, p, q))}: kéo thả hệ số [[1]] và bậc [[2]]`, slots: [String(c), String(p + q)], extra: ex([p * q, -c, p, c + 1], [c, p + q]),
      lg: `Bước 1: Hệ số là phần số: ${c}.\nBước 2: Bậc là tổng số mũ của các biến: ${M(p + " + " + q + " = " + (p + q))}.\nKết luận: hệ số ${c}, bậc ${p + q}.` }; },
    r => { const p = R(r, 1, 4), q = R(r, 1, 3), a = RN(r, -9, 9) || 2, b = RN(r, -9, 9) || 7; const good = M(mono(b, p, q));
      return { t: "mc", q: `Đơn thức nào **đồng dạng** với ${M(mono(a, p, q))}?`, a: good, d: uniq(good, [M(mono(b, p + 1, q)), M(mono(b, p, q + 1)), M(mono(b, p === q ? p + 2 : q, p)), M(mono(a, p + 1, q + 1))]).slice(0, 3),
        lg: `Bước 1: Hai đơn thức đồng dạng khi có hệ số khác 0 và cùng phần biến.\nBước 2: ${good} có cùng phần biến ${M(mono(1, p, q))}.\nKết luận: ${good}.` }; },
    r => { const p = R(r, 1, 3), q = R(r, 1, 3), a = RN(r, -9, 9) || 4, b = RN(r, -9, 9) || -2, c = RN(r, -9, 9) || 3; const s = a + b - c;
      return { t: "fill", q: `Thu gọn: ${M(mono(a, p, q) + " " + (b < 0 ? "- " : "+ ") + mono(Math.abs(b), p, q) + " " + (c > 0 ? "- " : "+ ") + mono(Math.abs(c), p, q) + " =")} [[1]]${M(mono(1, p, q))}`, slots: [String(s)], extra: ex([a + b + c, a - b - c, -s], [s]),
        lg: `Bước 1: Các đơn thức đồng dạng: cộng, trừ hệ số, giữ nguyên phần biến.\nBước 2: ${M(a + " " + sg(b) + " " + sg(-c) + " = " + s)}.\nKết luận: ${M(s === 0 ? "0" : mono(s, p, q))}.` }; },
    r => { const cs = SH(r, [[RN(r, -9, 9) || 2, 3], [RN(r, -9, 9) || 5, 2], [RN(r, -9, 9) || -3, 1], [RN(r, -9, 9) || 7, 0]]); const s = cs.slice().sort((u, v) => v[1] - u[1]);
      return { t: "order", q: `Kéo thả để sắp xếp các hạng tử của đa thức ${M(cs.map(([c, e], i) => (i ? (c < 0 ? " - " : " + ") : (c < 0 ? "-" : "")) + (e && Math.abs(c) === 1 ? "" : Math.abs(c)) + (e ? "x" + (e > 1 ? "^" + e : "") : "")).join(""))} theo **luỹ thừa giảm dần** của biến:`, items: s.map(([c, e]) => M(e ? (c === 1 ? "" : c === -1 ? "-" : c) + "x" + (e > 1 ? "^" + e : "") : String(c))),
        lg: `Bước 1: Xếp theo số mũ của ${M("x")} từ lớn đến nhỏ: 3, 2, 1, 0.\nKết luận: ${s.map(([c, e]) => M(e ? (c === 1 ? "" : c === -1 ? "-" : c) + "x" + (e > 1 ? "^" + e : "") : String(c))).join(", ")}.` }; },
    r => { const a = RN(r, -4, 4) || 1, b = RN(r, -6, 6), c = RN(r, -9, 9), x = RN(r, -3, 3); const v = a * x * x + b * x + c, ok = r() < 0.5, cl = ok ? v : v + P(r, [-2, 2, 3]);
      return { t: "tf", q: `Giá trị của đa thức ${M("P(x) = " + PL([[a, "x^2"], [b, "x"], [c, ""]]))} tại ${M("x = " + x)} bằng ${M(cl)}.`, a: cl === v,
        lg: `Bước 1: ${M("P(" + x + ") = " + a + " \\cdot " + par(x) + "^2 " + sg(b) + " \\cdot " + par(x) + " " + sg(c) + " = " + v)}.\nKết luận: Khẳng định ${cl === v ? "ĐÚNG" : "SAI"}.` }; },
    r => { const k = RN(r, -6, 6) || 2, a = RN(r, -6, 6) || 3, b = RN(r, -9, 9) || 1;
      return { t: "fill", q: `Kéo thả: ${M(k + "x(" + PL([[a, "x"], [b, ""]]) + ") =")} [[1]]${M("x^2 +")} [[2]]${M("x")}`, slots: [String(k * a), String(k * b)], extra: ex([k + a, a * b, -k * a, k * b + 1], [k * a, k * b]),
        lg: `Bước 1: Nhân đơn thức với từng hạng tử: ${M(k + "x \\cdot " + par(a) + "x = " + k * a + "x^2")}, ${M(k + "x \\cdot " + par(b) + " = " + k * b + "x")}.\nKết luận: ${k * a} và ${k * b}.` }; },
    r => { const a = RN(r, -9, 9), b = RN(r, -9, 9); return { t: "num", q: `Tìm hệ số của ${M("x")} trong tích ${M("(x " + sg(a) + ")(x " + sg(b) + ")")}.`, a: a + b,
      lg: `Bước 1: ${M("(x " + sg(a) + ")(x " + sg(b) + ") = x^2 + " + par(b) + "x + " + par(a) + "x + " + par(a * b))}.\nBước 2: Hệ số của ${M("x")}: ${M(a + " + " + par(b) + " = " + (a + b))}.\nKết luận: ${a + b}.` }; },
    r => { const a = RN(r, -9, 9) || 6, b = RN(r, -9, 9) || 4, k = R(r, 1, 3); const good = M(PL([[a, "x^2"], [b, "x"]])); return { t: "mc", q: `Kết quả của ${M("(" + PL([[a, "x^" + (k + 2)], [b, "x^" + (k + 1)]]) + ") : x^" + k)} là`, a: good,
      d: uniq(good, [M(PL([[a, "x^3"], [b, "x^2"]])), M(PL([[a, "x"], [b, ""]])), M(PL([[a, "x^2"], [b, ""]])), M(PL([[a, "x^2"], [-b, "x"]]))]).slice(0, 3),
      lg: `Bước 1: Chia từng hạng tử cho ${M("x^" + k)}: ${M("x^{m} : x^{" + k + "} = x^{m - " + k + "}")}.\nKết luận: ${good}.` }; },
    r => { const a = R(r, 2, 6), b = RN(r, -9, 9) || 2, x = RN(r, -9, 9); const c = a * b * x; return { t: "num", q: `Tìm ${M("x")}, biết ${M(a + "x(x " + sg(b) + ") - " + a + "x^2 = " + c)}.`, a: x,
      lg: `Bước 1: ${M(a + "x^2 " + sg(a * b) + "x - " + a + "x^2 = " + c)}\n${M(a * b + "x = " + c)}.\nBước 2: ${M("x = " + x)}.\nKết luận: ${M("x = " + x)}.` }; }
  ];
  ADD.forEach((g, i) => { if (L[i].length < 4) L[i].push(g); });
})();
/* Nâng cấp – LỚP 9 · Chương I. Phương trình và hệ hai phương trình bậc nhất hai ẩn: đủ 4 mẫu mỗi cảnh giới, thay câu cố định – không dùng ⇔, ⇒ */
(function () {
  "use strict";
  const { R, RN, P, SH, F, Fv, M, PL, par, uniq } = window.VGH;
  const pad = g => r => { const q = g(r); if (q && q.t === "mc") { const d = [...new Set(q.d.map(String))].filter(x => x !== q.a); if (d.length < 3 && !d.some(x => /bằng nhau/.test(x))) { const t = [...String(q.a).matchAll(/\d+/g)]; for (const dl of [1, -1, 2, 3, -2]) { if (d.length >= 3 || !t.length) break; const m = t[t.length - 1], s = q.a.slice(0, m.index) + Math.max(0, +m[0] + dl) + q.a.slice(m.index + m[0].length); if (s !== q.a && !d.includes(s)) d.push(s); } q.d = d; } } return q; };
  const ex = (arr, bad) => [...new Set(arr.map(String))].filter(x => !bad.map(String).includes(x)).slice(0, 3);
  const eq = (a, b, c) => PL([[a, "x"], [b, "y"]]) + " = " + c;
  const he = (e1, e2) => "\\begin{cases} " + e1 + " \\\\ " + e2 + " \\end{cases}";
  const L = window.GAME_DE["9"][0].lv;
  L.forEach(gs => gs.forEach((g, j) => { gs[j] = pad(g); }));
  // thay câu sắp xếp cố định bằng câu có số liệu cụ thể
  L[4][1] = r => { const x = RN(r, -6, 6), y = RN(r, -6, 6), a = nz(r), b = R(r, 2, 5), c = nz(r); const e1c = x + a * y, e2c = b * x + c * y; // x + a y = e1c ; b x + c y = e2c
    if (c - a * b === 0) return L[4][0](r);
    return { t: "order", q: `Giải hệ ${M(he(eq(1, a, e1c), eq(b, c, e2c)))} bằng phương pháp thế. Kéo thả để sắp xếp các bước:`,
      items: [`Từ phương trình đầu: ${M("x = " + e1c + " " + (a < 0 ? "+ " + -a : "- " + a) + "y")}`, `Thế vào phương trình sau: ${M(b + "(" + e1c + " " + (a < 0 ? "+ " + -a : "- " + a) + "y) " + (c < 0 ? "- " + -c : "+ " + c) + "y = " + e2c)}`, `Giải được ${M("y = " + y)}`, `Suy ra ${M("x = " + x)}; nghiệm ${M("(" + x + "; " + y + ")")}`],
      lg: `Bước 1: Biểu diễn ${M("x")} theo ${M("y")}.\nBước 2: Thế vào phương trình còn lại: ${M((c - a * b) + "y = " + (e2c - b * e1c))}.\nBước 3: ${M("y = " + y)}, ${M("x = " + x)}.\nKết luận: Nghiệm ${M("(" + x + "; " + y + ")")}.` }; };
  function nz(r) { let v = 0; while (!v) v = RN(r, -5, 5); return v; }
  const ADD = [
    r => { const k = R(r, 0, 3), a = nz(r), b = nz(r), c = RN(r, -9, 9); const it = [[eq(a, b, c), true], [PL([[a, "x^2"], [b, "y"]]) + " = " + c, false], [PL([[a, "xy"]]) + " = " + c, false], [eq(0, b, c), true]][k];
      return { t: "tf", q: `Phương trình ${M(it[0])} là phương trình bậc nhất hai ẩn.`, a: it[1],
        lg: `Bước 1: Phương trình bậc nhất hai ẩn có dạng ${M("ax + by = c")}, trong đó ${M("a, b")} không đồng thời bằng 0.\nBước 2: ${it[1] ? "Phương trình có dạng trên" : "Phương trình có số hạng " + (k === 1 ? M("x^2") : M("xy"))}.\nKết luận: Khẳng định ${it[1] ? "ĐÚNG" : "SAI"}.` }; },
    r => { const a = nz(r), b = nz(r), x = RN(r, -6, 6), y = RN(r, -6, 6); const c = a * x + b * y;
      return { t: "fill", q: `Cặp số ${M("(" + x + "; " + y + ")")} là nghiệm của phương trình ${M(PL([[a, "x"], [b, "y"]]) + " = c")}. Kéo thả: ${M("c =")} [[1]]`, slots: [String(c)], extra: ex([-c, a * y + b * x, c + 1], [c]),
        lg: `Bước 1: Thay ${M("x = " + x + ", y = " + y)}: ${M("c = " + a + " \\cdot " + par(x) + " + " + par(b) + " \\cdot " + par(y) + " = " + c)}.\nKết luận: ${M("c = " + c)}.` }; },
    r => { const a = nz(r), b = nz(r), c = RN(r, -9, 9), k = R(r, 0, 2), m = P(r, [2, 3, -2]); const e2 = k === 0 ? [a * m, b * m, c * m] : k === 1 ? [a * m, b * m, c * m + P(r, [1, 2, -1])] : [a + 1, b, c]; const n = a * e2[1] - b * e2[0] !== 0 ? "Có nghiệm duy nhất" : e2[2] === c * m ? "Có vô số nghiệm" : "Vô nghiệm"; const good = n;
      return { t: "mc", q: `Hệ phương trình ${M(he(eq(a, b, c), eq(e2[0], e2[1], e2[2])))} có bao nhiêu nghiệm?`, a: good, d: ["Có nghiệm duy nhất", "Vô nghiệm", "Có vô số nghiệm", "Có đúng hai nghiệm"].filter(x => x !== good),
        lg: `Bước 1: So sánh hệ số: ${n === "Có nghiệm duy nhất" ? "hai đường thẳng có hệ số không tỉ lệ nên cắt nhau" : "hệ số của " + M("x, y") + " ở phương trình sau gấp " + m + " lần phương trình đầu"}.\nBước 2: ${n === "Có nghiệm duy nhất" ? "Hai đường thẳng cắt nhau tại một điểm" : n === "Vô nghiệm" ? "Hệ số tự do không cùng tỉ lệ nên hai đường thẳng song song" : "Hệ số tự do cũng cùng tỉ lệ nên hai đường thẳng trùng nhau"}.\nKết luận: ${good}.` }; },
    r => { const x = RN(r, -9, 12), y = RN(r, -9, 12); return { t: "num", q: `Giải hệ ${M(he("x + y = " + (x + y), "x - y = " + (x - y)))}. Tìm ${M("x")}.`, a: x,
      lg: `Bước 1: Cộng hai phương trình: ${M("2x = " + 2 * x)}.\nBước 2: ${M("x = " + x)}.\nKết luận: ${M("x = " + x)}.` }; },
    null,
    r => { const x = RN(r, -6, 6), y = RN(r, -6, 6), a = R(r, 1, 5), b = R(r, 1, 5), c = R(r, 1, 5); return { t: "fill", q: `Giải hệ ${M(he(eq(a, b, a * x + b * y), eq(c, -b, c * x - b * y)))} bằng phương pháp cộng đại số. Kéo thả: cộng từng vế được [[1]]${M("x =")} [[2]], suy ra ${M("x =")} [[3]]`, slots: [String(a + c), String((a + c) * x), String(x)], extra: ex([a - c, (a - c) * x, y], [a + c, (a + c) * x, x]),
      lg: `Bước 1: Hệ số của ${M("y")} đối nhau, cộng hai phương trình: ${M((a + c) + "x = " + (a + c) * x)}.\nBước 2: ${M("x = " + x)}.\nKết luận: ${a + c}; ${(a + c) * x}; ${x}.` }; },
    r => { const x = RN(r, -5, 5), y = RN(r, -5, 5), a = nz(r), b = nz(r); const m = a * x + b * y; return { t: "num", q: `Tìm ${M("m")} để hệ ${M(he("x + y = " + (x + y), eq(a, b, "m")))} có nghiệm ${M("(" + x + "; " + y + ")")}.`, a: m,
      lg: `Bước 1: ${M("(" + x + "; " + y + ")")} thỏa mãn phương trình đầu.\nBước 2: Thay vào phương trình sau: ${M("m = " + a + " \\cdot " + par(x) + " + " + par(b) + " \\cdot " + par(y) + " = " + m)}.\nKết luận: ${M("m = " + m)}.` }; },
    r => { const a = RN(r, -4, 4) || 2, b = RN(r, -6, 6), x1 = RN(r, -4, 4); let x2 = RN(r, -4, 4); if (x2 === x1) x2 = x1 + 1; const ok = r() < 0.5, aa = ok ? a : a + 1;
      return { t: "tf", q: `Đường thẳng đi qua hai điểm ${M("A(" + x1 + "; " + (a * x1 + b) + ")")} và ${M("B(" + x2 + "; " + (a * x2 + b) + ")")} là ${M("y = " + PL([[aa, "x"], [b, ""]]))}.`, a: ok,
        lg: `Bước 1: Gọi ${M("y = ax + b")}: ${M(he((a * x1 + b) + " = " + x1 + "a + b", (a * x2 + b) + " = " + x2 + "a + b"))}\nBước 2: Trừ vế: ${M("a = " + a)}, ${M("b = " + b)}.\nKết luận: Khẳng định ${ok ? "ĐÚNG" : "SAI"} (đường thẳng là ${M("y = " + PL([[a, "x"], [b, ""]]))}).` }; },
    r => { const nl = R(r, 20, 60), te = R(r, 20, 80), gl = P(r, [50, 60, 80, 100]), gt = P(r, [20, 30, 40]); const n = nl + te, T = nl * gl + te * gt;
      return { t: "num", q: `Một đoàn ${M(n)} người đi tham quan, giá vé người lớn ${M(gl)} nghìn đồng, trẻ em ${M(gt)} nghìn đồng; tổng tiền vé là ${M(T)} nghìn đồng. Đoàn có bao nhiêu người lớn?`, a: nl,
        lg: `Bước 1: Gọi số người lớn, trẻ em là ${M("x, y")}: ${M(he("x + y = " + n, gl + "x + " + gt + "y = " + T))}\nBước 2: Thế ${M("y = " + n + " - x")}: ${M((gl - gt) + "x = " + (T - gt * n))}\n${M("x = " + nl)}.\nKết luận: ${nl} người lớn.` }; },
    r => { const s = R(r, 30, 120), d = 2 * R(r, 1, 20) + (s % 2), x = (s + d) / 2;
      return { t: "num", q: `Hai số có tổng bằng ${M(s)} và hiệu bằng ${M(d)}. Tìm số lớn.`, a: x,
        lg: `Bước 1: Gọi hai số là ${M("x > y")}: ${M(he("x + y = " + s, "x - y = " + d))}\nBước 2: Cộng hai phương trình: ${M("2x = " + (s + d))}\n${M("x = " + x)}.\nKết luận: ${x}.` }; }
  ];
  ADD.forEach((g, i) => { if (g && L[i].length < 4) L[i].push(g); });
  if (L[4].length < 4) L[4].push(r => { const x = RN(r, -6, 6), y = RN(r, -6, 6), a = R(r, 2, 5); return { t: "num", q: `Giải hệ ${M(he("y = " + PL([[a, "x"], [y - a * x, ""]]), "x + y = " + (x + y)))} bằng phương pháp thế. Tìm ${M("y")}.`, a: y,
    lg: `Bước 1: Thế ${M("y")} vào phương trình sau: ${M("x + " + a + "x " + (y - a * x < 0 ? "- " + (a * x - y) : "+ " + (y - a * x)) + " = " + (x + y))}\n${M((a + 1) + "x = " + (a + 1) * x)}\n${M("x = " + x)}.\nBước 2: ${M("y = " + y)}.\nKết luận: ${M("y = " + y)}.` }; });
})();
/* Nâng cấp – LỚP 11 · Chương I. Hàm số lượng giác và phương trình lượng giác: đủ 4 mẫu mỗi cảnh giới */
(function () {
  "use strict";
  const { R, RN, P, SH, F, Fv, M, par, uniq, gcd } = window.VGH;
  const pad = g => r => { const q = g(r); if (q && q.t === "mc") { const d = [...new Set(q.d.map(String))].filter(x => x !== q.a); if (d.length < 3 && !d.some(x => /bằng nhau/.test(x))) { const t = [...String(q.a).matchAll(/\d+/g)]; for (const dl of [1, -1, 2, 3, -2]) { if (d.length >= 3 || !t.length) break; const m = t[t.length - 1], s = q.a.slice(0, m.index) + Math.max(0, +m[0] + dl) + q.a.slice(m.index + m[0].length); if (s !== q.a && !d.includes(s)) d.push(s); } q.d = d; } } return q; };
  const rad = (p, q) => { const g = gcd(Math.abs(p), q); p /= g; q /= g; const s = p < 0 ? "-" : ""; p = Math.abs(p); if (p === 0) return "0"; return q === 1 ? s + (p === 1 ? "" : p) + "\\pi" : s + "\\dfrac{" + (p === 1 ? "" : p) + "\\pi}{" + q + "}"; };
  const S3 = "\\dfrac{\\sqrt3}{2}", S2 = "\\dfrac{\\sqrt2}{2}", H = "\\dfrac12";
  const TB = { 0: ["0", "1"], 30: [H, S3], 45: [S2, S2], 60: [S3, H], 90: ["1", "0"], 120: [S3, "-" + H], 135: [S2, "-" + S2], 150: [H, "-" + S3], 180: ["0", "-1"], 210: ["-" + H, "-" + S3], 225: ["-" + S2, "-" + S2], 240: ["-" + S3, "-" + H], 270: ["-1", "0"], 300: ["-" + S3, H], 315: ["-" + S2, S2], 330: ["-" + H, S3] };
  const L = window.GAME_DE["11"][0].lv;
  L.forEach(gs => gs.forEach((g, j) => { gs[j] = pad(g); }));
  const ADD = [
    r => { const d = P(r, [15, 18, 20, 36, 40, 72, 75, 105, 135, 150, 210, 225, 240, 270, 300, 315, 330, 450]); const v = rad(d, 180);
      return { t: "fill", q: `Kéo thả: ${M(d + "^\\circ =")} [[1]] ${M("\\text{rad}")}`, slots: [M(v)], extra: uniq(M(v), [M(rad(d, 90)), M(rad(180, d)), M(rad(d, 360)), M(rad(d + 15, 180))]).slice(0, 3),
        lg: `Bước 1: ${M("a^\\circ = \\dfrac{a\\pi}{180}")} rad.\nBước 2: ${M(d + "^\\circ = \\dfrac{" + d + "\\pi}{180} = " + v)}.\nKết luận: ${M(v)}.` }; },
    r => { const [p, q] = P(r, [[1, 6], [1, 4], [1, 3], [1, 2], [2, 3], [3, 4], [5, 6], [5, 4], [7, 6], [4, 3], [3, 2], [5, 3], [7, 4], [11, 6]]), ok = r() < 0.5; const deg = 180 * p / q, cl = ok ? deg : deg + P(r, [-30, 30, 45, 90]);
      return { t: "tf", q: `${M(rad(p, q) + " \\text{ rad} = " + cl + "^\\circ")}.`, a: cl === deg,
        lg: `Bước 1: ${M("\\pi \\text{ rad} = 180^\\circ")}.\nBước 2: ${M(rad(p, q) + " = \\dfrac{" + p + " \\cdot 180^\\circ}{" + q + "} = " + deg + "^\\circ")}.\nKết luận: Khẳng định ${cl === deg ? "ĐÚNG" : "SAI"}.` }; },
    r => { const a = P(r, Object.keys(TB).map(Number).filter(x => x)); const [s, c] = TB[a];
      return { t: "fill", q: `Kéo thả: ${M("\\sin " + a + "^\\circ =")} [[1]];   ${M("\\cos " + a + "^\\circ =")} [[2]]`, slots: [M(s), M(c)], extra: uniq("x", [M(s.startsWith("-") ? s.slice(1) : "-" + s), M(c.startsWith("-") ? c.slice(1) : "-" + c), M(S3), M(H), M("1")]).filter(x => x !== M(s) && x !== M(c)).slice(0, 3),
        lg: `Bước 1: Xác định điểm biểu diễn góc ${a}° trên đường tròn lượng giác và góc tham chiếu.\nBước 2: ${M("\\sin " + a + "^\\circ = " + s + ",\\ \\cos " + a + "^\\circ = " + c)}.\nKết luận: ${M(s)} và ${M(c)}.` }; },
    r => { const k = R(r, 1, 4), deg = r() < 0.5, pr = P(r, [["\\sin", "\\cos"], ["\\sin", "\\tan"], ["\\cos", "\\tan"]]);
      const sg = { "\\sin": [1, 1, -1, -1], "\\cos": [1, -1, -1, 1], "\\tan": [1, -1, 1, -1] };
      const fmt = (a, b) => a + "\\alpha " + (b > 0 ? ">" : "<") + " 0";
      const opts = [[1, 1], [1, -1], [-1, -1], [-1, 1]].map(([u, v]) => M(fmt(pr[0], u) + ",\\ " + fmt(pr[1], v)));
      const good = M(fmt(pr[0], sg[pr[0]][k - 1]) + ",\\ " + fmt(pr[1], sg[pr[1]][k - 1]));
      const rng = deg ? ["0^\\circ < \\alpha < 90^\\circ", "90^\\circ < \\alpha < 180^\\circ", "180^\\circ < \\alpha < 270^\\circ", "270^\\circ < \\alpha < 360^\\circ"][k - 1] : ["0 < \\alpha < \\dfrac\\pi2", "\\dfrac\\pi2 < \\alpha < \\pi", "\\pi < \\alpha < \\dfrac{3\\pi}{2}", "\\dfrac{3\\pi}{2} < \\alpha < 2\\pi"][k - 1];
      return { t: "mc", q: `Cho ${M(rng)}. Khẳng định nào sau đây đúng?`, a: good, d: opts.filter(x => x !== good),
        lg: `Bước 1: Điểm biểu diễn ${M("\\alpha")} thuộc góc phần tư thứ ${["I", "II", "III", "IV"][k - 1]}.\nBước 2: ${M("\\sin")} mang dấu tung độ, ${M("\\cos")} mang dấu hoành độ, ${M("\\tan = \\dfrac{\\sin}{\\cos}")}.\nKết luận: ${good}.` }; },
    r => { const [p, q, h] = P(r, [[3, 5, 4], [4, 5, 3], [5, 13, 12], [12, 13, 5], [8, 17, 15], [15, 17, 8], [7, 25, 24], [24, 25, 7]]); return { t: "num", q: `Cho ${M("\\cos\\alpha = \\dfrac{" + p + "}{" + q + "}")} và ${M("0 < \\alpha < \\dfrac\\pi2")}. Tính ${M("\\tan\\alpha")} (ghi phân số dạng a/b).`, a: Fv(h, p),
      lg: `Bước 1: ${M("\\sin^2\\alpha = 1 - \\cos^2\\alpha = \\dfrac{" + h * h + "}{" + q * q + "}")}, ${M("\\sin\\alpha > 0")} nên ${M("\\sin\\alpha = \\dfrac{" + h + "}{" + q + "}")}.\nBước 2: ${M("\\tan\\alpha = \\dfrac{\\sin\\alpha}{\\cos\\alpha} = " + F(h, p))}.\nKết luận: ${M(F(h, p))}.` }; },
    r => { const k = R(r, 0, 3); const st = [["\\sin 2\\alpha = 2\\sin\\alpha\\cos\\alpha", true], ["\\cos 2\\alpha = \\cos^2\\alpha - \\sin^2\\alpha", true], ["\\sin 2\\alpha = 2\\sin\\alpha", false], ["\\cos 2\\alpha = 1 - 2\\cos^2\\alpha", false], ["\\cos 2\\alpha = 2\\cos^2\\alpha - 1", true], ["\\cos 2\\alpha = 1 - 2\\sin^2\\alpha", true]][R(r, 0, 5)];
      return { t: "tf", q: `Với mọi ${M("\\alpha")}: ${M(st[0])}.`, a: st[1],
        lg: `Bước 1: Công thức nhân đôi: ${M("\\sin 2\\alpha = 2\\sin\\alpha\\cos\\alpha")}; ${M("\\cos 2\\alpha = \\cos^2\\alpha - \\sin^2\\alpha = 2\\cos^2\\alpha - 1 = 1 - 2\\sin^2\\alpha")}.\nKết luận: Khẳng định ${st[1] ? "ĐÚNG" : "SAI"}.` }; },
    r => { const k = R(r, 2, 8), f = P(r, ["\\sin", "\\cos", "\\tan"]); const T = f === "\\tan" ? rad(1, k) : rad(2, k);
      return { t: "fill", q: `Kéo thả chu kì của hàm số ${M("y = " + f + " " + k + "x")}: [[1]]`, slots: [M(T)], extra: uniq(M(T), [M(rad(2, k)), M(rad(1, k)), M(rad(2 * k, 1)), M(rad(k, 2))]).slice(0, 3),
        lg: `Bước 1: ${f === "\\tan" ? M("y = \\tan ax") + " có chu kì " + M("\\dfrac{\\pi}{|a|}") : M("y = \\sin ax, y = \\cos ax") + " có chu kì " + M("\\dfrac{2\\pi}{|a|}")}.\nKết luận: ${M(T)}.` }; },
    r => { const a = RN(r, -5, 8), b = R(r, 1, 6), f = P(r, ["\\sin", "\\cos"]); const good = M(a + b);
      return { t: "mc", q: `Giá trị lớn nhất của hàm số ${M("y = " + a + " + " + b + f + " x")} là`, a: good, d: uniq(good, [M(a - b), M(a), M(b), M(a + 2 * b)]).slice(0, 3),
        lg: `Bước 1: ${M("-1 \\le " + f + " x \\le 1")}.\nBước 2: ${M(a - b + " \\le y \\le " + (a + b))}, dấu bằng xảy ra.\nKết luận: GTLN là ${a + b}.` }; },
    r => { const [d, v] = P(r, [[30, H], [45, S2], [60, S3]]), f = P(r, ["\\sin", "\\cos"]); const a = rad(d, 180); const good = f === "\\sin" ? M("x = " + a + " + k2\\pi \\text{ hoặc } x = " + rad(180 - d, 180) + " + k2\\pi") : M("x = \\pm " + a + " + k2\\pi");
      return { t: "mc", q: `Nghiệm của phương trình ${M(f + " x = " + v)} là (${M("k \\in \\mathbb Z")})`, a: good,
        d: uniq(good, [f === "\\sin" ? M("x = \\pm " + a + " + k2\\pi") : M("x = " + a + " + k2\\pi \\text{ hoặc } x = " + rad(180 - d, 180) + " + k2\\pi"), M("x = " + a + " + k\\pi"), M("x = " + a + " + k2\\pi"), M("x = \\pm " + rad(90 - d, 180) + " + k2\\pi")]).slice(0, 3),
        lg: `Bước 1: ${M(v + " = " + f + " " + a)}.\nBước 2: ${f === "\\sin" ? M("\\sin x = \\sin\\alpha \\Leftrightarrow x = \\alpha + k2\\pi \\text{ hoặc } x = \\pi - \\alpha + k2\\pi") : M("\\cos x = \\cos\\alpha \\Leftrightarrow x = \\pm\\alpha + k2\\pi")}.\nKết luận: ${good}.` }; },
    r => { const [d] = P(r, [[30], [60], [45]]), f = P(r, ["\\sin", "\\cos"]), n = P(r, [1, 2, 3]); const v = { 30: H, 45: S2, 60: S3 }[d]; // nghiệm trên [0; 2nπ]
      const base = f === "\\sin" ? [d, 180 - d] : [d, 360 - d]; const sols = []; for (let k = 0; k < n; k++) base.forEach(b => sols.push(b + 360 * k)); const sum = sols.reduce((a, b) => a + b, 0);
      return { t: "num", q: `Tổng các nghiệm của phương trình ${M(f + " x = " + v)} trên đoạn ${M("[0; " + 2 * n + "\\pi]")} bằng ${M("a\\pi")}. Tìm ${M("a")} (ghi phân số dạng a/b nếu cần).`, a: Fv(sum, 180),
        lg: `Bước 1: Nghiệm: ${f === "\\sin" ? M("x = " + rad(d, 180) + " + k2\\pi") + " hoặc " + M("x = " + rad(180 - d, 180) + " + k2\\pi") : M("x = \\pm " + rad(d, 180) + " + k2\\pi")}.\nBước 2: Trên đoạn đã cho: ${sols.map(x => M(rad(x, 180))).join("; ")}.\nBước 3: Tổng ${M("= " + rad(sum, 180))}.\nKết luận: ${M("a = " + F(sum, 180))}.` }; }
  ];
  ADD.forEach((g, i) => { if (L[i].length < 4) L[i].push(g); });
})();
/* Nâng cấp – LỚP 12 · Chương I. Ứng dụng đạo hàm để khảo sát và vẽ đồ thị hàm số: đủ 4 mẫu mỗi cảnh giới */
(function () {
  "use strict";
  const { R, RN, P, SH, F, Fv, M, PL, par, uniq } = window.VGH;
  const { figBBT } = window.GAME_DE_FIG;
  const pad = g => r => { const q = g(r); if (q && q.t === "mc") { const d = [...new Set(q.d.map(String))].filter(x => x !== q.a); if (d.length < 3 && !d.some(x => /bằng nhau/.test(x))) { const t = [...String(q.a).matchAll(/\d+/g)]; for (const dl of [1, -1, 2, 3, -2]) { if (d.length >= 3 || !t.length) break; const m = t[t.length - 1], s = q.a.slice(0, m.index) + Math.max(0, +m[0] + dl) + q.a.slice(m.index + m[0].length); if (s !== q.a && !d.includes(s)) d.push(s); } q.d = d; } } return q; };
  const ex = (arr, bad) => [...new Set(arr.map(String))].filter(x => !bad.map(String).includes(x)).slice(0, 3);
  const sg = v => (v < 0 ? "- " + -v : "+ " + v);
  const bbt = r => { const x1 = R(r, -3, 1), x2 = x1 + R(r, 1, 3), up = r() < 0.65; let f1 = R(r, -2, 6), f2 = f1 - R(r, 2, 6); if (!up) { const t = f1; f1 = f2; f2 = t; } return { x1, x2, up, f1, f2 }; };
  const L = window.GAME_DE["12"][0].lv;
  L.forEach(gs => gs.forEach((g, j) => { gs[j] = pad(g); }));
  const ADD = [
    r => { const a = R(r, 1, 4), c = RN(r, -5, 5), k = R(r, 0, 3); const iv = [["(" + a + "; +\\infty)", true], ["(-" + a + "; " + a + ")", false], ["(-\\infty; -" + a + ")", true], ["(0; +\\infty)", false]][k];
      return { t: "tf", q: `Hàm số ${M("y = x^3 - " + 3 * a * a + "x " + sg(c))} đồng biến trên khoảng ${M(iv[0])}.`, a: iv[1],
        lg: `Bước 1: ${M("y' = 3x^2 - " + 3 * a * a + " = 3(x - " + a + ")(x + " + a + ")")}.\nBước 2: ${M("y' > 0")} trên ${M("(-\\infty; -" + a + ")")} và ${M("(" + a + "; +\\infty)")}; ${M("y' < 0")} trên ${M("(-" + a + "; " + a + ")")}.\nKết luận: Khẳng định ${iv[1] ? "ĐÚNG" : "SAI"}.` }; },
    r => { const B = bbt(r), cd = B.up ? B.f1 : B.f2, ct = B.up ? B.f2 : B.f1;
      return { t: "fill", q: "Cho hàm số có bảng biến thiên như hình. Kéo thả: giá trị cực đại [[1]], giá trị cực tiểu [[2]]", fig: figBBT(B.x1, B.x2, B.f1, B.f2, B.up), slots: [String(cd), String(ct)], extra: ex([B.x1, B.x2, cd + 1], [cd, ct]),
        lg: `Bước 1: Cực đại tại điểm ${M("y'")} đổi dấu từ + sang −, cực tiểu tại điểm đổi dấu từ − sang +.\nBước 2: ${M("y_{CĐ} = " + cd)}, ${M("y_{CT} = " + ct)}.\nKết luận: ${cd} và ${ct}.` }; },
    r => { const rs = SH(r, [-3, -2, -1, 0, 1, 2, 3, 4]).slice(0, 3), es = [R(r, 1, 3), R(r, 1, 3), R(r, 1, 3)]; const n = es.filter(e => e % 2 === 1).length; const fx = rs.map((v, i) => (v === 0 ? "x" : "(x " + sg(-v) + ")") + (es[i] > 1 ? "^" + es[i] : "")).join("");
      return { t: "num", q: `Hàm số ${M("f(x)")} có đạo hàm ${M("f'(x) = " + fx)}. Hàm số có bao nhiêu điểm cực trị?`, a: n,
        lg: `Bước 1: ${M("f'(x) = 0")} tại ${rs.map(v => M("x = " + v)).join(", ")}.\nBước 2: ${M("f'")} chỉ đổi dấu qua nghiệm bội lẻ: ${rs.filter((v, i) => es[i] % 2 === 1).map(v => M("x = " + v)).join(", ") || "không có"}.\nKết luận: ${n} điểm cực trị.` }; },
    r => { const a = R(r, 1, 4), c = RN(r, -5, 5); const good = M("(0; " + 2 * a + ")");
      return { t: "mc", q: `Hàm số ${M("y = -x^3 + " + 3 * a + "x^2 " + sg(c))} đồng biến trên khoảng nào?`, a: good, d: uniq(good, [M("(-\\infty; 0)"), M("(" + 2 * a + "; +\\infty)"), M("(-" + 2 * a + "; 0)"), M("(0; " + a + ")"), M("(-\\infty; +\\infty)")]).slice(0, 3),
        lg: `Bước 1: ${M("y' = -3x^2 + " + 6 * a + "x = -3x(x - " + 2 * a + ")")}.\nBước 2: ${M("y' > 0")} khi ${M("0 < x < " + 2 * a)}.\nKết luận: ${good}.` }; },
    r => { const a = R(r, 1, 3), c = RN(r, -10, 10); return { t: "num", q: `Tìm giá trị cực tiểu của hàm số ${M("y = x^3 - " + 3 * a * a + "x " + sg(c))}.`, a: c - 2 * a ** 3,
      lg: `Bước 1: ${M("y' = 3x^2 - " + 3 * a * a + " = 0 \\Leftrightarrow x = \\pm " + a)}.\nBước 2: ${M("y'")} đổi dấu từ − sang + tại ${M("x = " + a)}: hàm số đạt cực tiểu tại đó.\nBước 3: ${M("y(" + a + ") = " + a ** 3 + " - " + 3 * a ** 3 + " " + sg(c) + " = " + (c - 2 * a ** 3))}.\nKết luận: ${c - 2 * a ** 3}.` }; },
    r => { const k = R(r, 2, 6), m = k + R(r, 1, 6); return { t: "num", q: `Tìm giá trị nhỏ nhất của ${M("y = x + \\dfrac{" + k * k + "}{x}")} trên đoạn ${M("[1; " + m + "]")}.`, a: 2 * k,
      lg: `Bước 1: ${M("y' = 1 - \\dfrac{" + k * k + "}{x^2} = 0 \\Leftrightarrow x = " + k)} (thuộc đoạn).\nBước 2: ${M("y(1) = " + (1 + k * k) + ",\\ y(" + k + ") = " + 2 * k + ",\\ y(" + m + ") = " + F(m * m + k * k, m))}.\nKết luận: ${M("\\min y = " + 2 * k)}.` }; },
    r => { const a = RN(r, -5, 5) || 2, b = RN(r, -9, 9), c = P(r, [1, 2, -1]), d = RN(r, -6, 6); if (a * d - b * c === 0) return L[6][0](r); const x0 = F(-d, c), y0 = F(a, c);
      return { t: "fill", q: `Đồ thị hàm số ${M("y = \\dfrac{" + PL([[a, "x"], [b, ""]]) + "}{" + PL([[c, "x"], [d, ""]]) + "}")} có tiệm cận đứng ${M("x =")} [[1]] và tiệm cận ngang ${M("y =")} [[2]]`, slots: [M(x0), M(y0)], extra: uniq("z", [M(F(d, c)), M(F(-b, a)), M(F(c, a)), M(F(b, d || 1))]).filter(x => x !== M(x0) && x !== M(y0)).slice(0, 3),
        lg: `Bước 1: Tiệm cận đứng: mẫu bằng 0, ${M(PL([[c, "x"], [d, ""]]) + " = 0 \\Leftrightarrow x = " + x0)}.\nBước 2: Tiệm cận ngang: ${M("y = \\dfrac{a}{c} = " + y0)}.\nKết luận: ${M("x = " + x0)}, ${M("y = " + y0)}.` }; },
    r => { const B = bbt(r); const hi = Math.max(B.f1, B.f2), lo = Math.min(B.f1, B.f2); const n = hi - lo - 1;
      return { t: "num", q: "Cho hàm số bậc ba có bảng biến thiên như hình. Có bao nhiêu số nguyên " + M("m") + " để phương trình " + M("f(x) = m") + " có ba nghiệm phân biệt?", fig: figBBT(B.x1, B.x2, B.f1, B.f2, B.up), a: n,
        lg: `Bước 1: Đường thẳng ${M("y = m")} cắt đồ thị tại ba điểm khi ${M(lo + " < m < " + hi)}.\nBước 2: Các số nguyên: ${Array.from({ length: n }, (_, i) => lo + 1 + i).join(", ") || "không có"}.\nKết luận: ${n}.` }; },
    r => { const a = R(r, 1, 3), m = RN(r, 0, 12), th = 3 * a * a; const t = m >= th;
      return { t: "tf", q: `Với ${M("m = " + m)}, hàm số ${M("y = x^3 + " + 3 * a + "x^2 + mx + 1")} đồng biến trên ${M("\\mathbb R")}.`, a: t,
        lg: `Bước 1: ${M("y' = 3x^2 + " + 6 * a + "x + m")}; đồng biến trên ${M("\\mathbb R")} khi ${M("\\Delta' = " + 9 * a * a + " - 3m \\le 0 \\Leftrightarrow m \\ge " + th)}.\nBước 2: ${M("m = " + m)} ${t ? "thỏa mãn" : "không thỏa mãn"}.\nKết luận: Khẳng định ${t ? "ĐÚNG" : "SAI"}.` }; }
  ];
  ADD.forEach((g, i) => { if (L[i].length < 4) L[i].push(g); });
})();
