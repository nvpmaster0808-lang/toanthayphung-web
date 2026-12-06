/* =====================================================================
   VẠN GIỚI TOÁN TIÊN – TIỂU LINH GIỚI · LỚP 4 (SGK Toán 4 – Kết nối tri thức với cuộc sống, tập một + tập hai)
   13 bí cảnh = 13 chủ đề SGK (mã GAME_DE["4"][0..12]):
     0 Ôn tập và bổ sung · 1 Góc và đơn vị đo góc · 2 Số có nhiều chữ số · 3 Một số đơn vị đo đại lượng
     4 Phép cộng và phép trừ · 5 Đường thẳng vuông góc, song song · 6 Ôn tập học kì 1 (trộn chủ đề 1–6)
     7 Phép nhân và phép chia · 8 Thống kê, xác suất · 9 Phân số · 10 Cộng, trừ phân số
     11 Nhân, chia phân số · 12 Ôn tập cuối năm (trộn cả năm)
   Mỗi bí cảnh nội dung: 10 cảnh giới × 4 mẫu; mỗi mẫu là hàm sinh r => câu hỏi (tự đổi số).
   Lời giải 2 tầng: "Bước n: <bản ngắn> ⟦<bản siêu chi tiết>⟧". q.gy = gợi ý; q.tag = tag ẩn.
   Tiểu học: không dùng ⇔, ⇒; mỗi bước một dòng; dấu nhân ×, dấu chia :.
   Th.S Nguyễn Văn Phùng – toanthayphung.vn – soạn 26/11/2026 (web bản 97)
   ===================================================================== */
(function () {
  "use strict";
  const H = window.VGH || {};
  const R = H.R || ((r, a, b) => a + Math.floor(r() * (b - a + 1)));
  const P = H.P || ((r, arr) => arr[Math.floor(r() * arr.length)]);
  const SH = H.SH || ((r, arr) => { const a = arr.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; });
  const gcd = (a, b) => { a = Math.abs(a); b = Math.abs(b); while (b) [a, b] = [b, a % b]; return a || 1; };
  const M = s => "$" + s + "$";
  // số từ 5 chữ số trở lên: tách lớp bằng khoảng trắng (trong công thức: "\,")
  const N = x => { const s = String(x); return /^\d{5,}$/.test(s) ? s.replace(/\B(?=(\d{3})+(?!\d))/g, "\\,") : s; };
  const NT = x => { const s = String(x); return /^\d{5,}$/.test(s) ? s.replace(/\B(?=(\d{3})+(?!\d))/g, " ") : s; };
  const MN = x => M(N(x));
  const X = "\\times";
  const FR = (a, b) => "\\dfrac{" + a + "}{" + b + "}";
  const MF = (a, b) => M(FR(a, b));
  const uniq = (a, arr) => [...new Set(arr.map(String))].filter(x => x !== String(a));
  const D3 = (a, arr, more) => { let d = uniq(a, arr); let k = 1; while (d.length < 3 && k < 40) { d = uniq(a, d.concat([more ? more(k) : String(+a + k)])); k++; } return d.slice(0, 3); };
  const DN = (a, arr) => D3(NT(a), arr.filter(v => v >= 0).map(NT), k => NT(a + k * (a > 50 ? 10 : 1)));   // phương án số
  // một bước lời giải 2 tầng
  const S = (ngan, ct, dt, lam, them) => ngan + " ⟦Công thức dùng: " + ct + "\nDùng thế nào: " + dt + "\nLàm chi tiết:\n" + lam.map(x => "• " + x).join("\n") + (them ? "\n" + them : "") + "⟧";
  const LG = (pt, steps, kl) => "Phân tích: " + pt + "\n" + steps.map((s, i) => "Bước " + (i + 1) + ": " + s).join("\n") + "\nKết luận: " + kl;
  const red = (p, q) => { const g = gcd(p, q); return [p / g, q / g]; };
  const ten = ["An", "Bình", "Mai", "Lan", "Nam", "Hà", "Minh", "Hoa", "Việt", "Mi", "Khôi", "Ngọc"];
  /* ---------------- hình vẽ SVG (chữ Times 12, tô #22D1FD, nét navy) ---------------- */
  const NV = "#0b1f5c", CY = "#22D1FD";
  const SV = (w, h, body) => `<svg viewBox="0 0 ${w} ${h}" class="tc-fig" xmlns="http://www.w3.org/2000/svg" font-family="Times New Roman,serif" font-size="12">${body}</svg>`;
  const tx = (x, y, t, a, st) => `<text x="${x}" y="${y}" text-anchor="${a || "middle"}" fill="${NV}"${st ? " " + st : ""}>${t}</text>`;
  const ln = (x1, y1, x2, y2, w, da) => `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${NV}" stroke-width="${w || 1.8}"${da ? ` stroke-dasharray="${da}"` : ""}/>`;
  const dot = (x, y) => `<circle cx="${x}" cy="${y}" r="2.6" fill="${NV}"/>`;
  const rad = d => d * Math.PI / 180;
  // góc đỉnh O, cạnh OA nằm ngang, cạnh OB lệch deg độ; nhãn [O, A, B]
  function figGoc(deg, L, showDeg) {
    L = L || ["O", "A", "B"]; const ox = deg > 100 ? 120 : 40, oy = 110, len = 90;
    const ax = ox + len, ay = oy, bx = ox + len * Math.cos(rad(deg)), by = oy - len * Math.sin(rad(deg));
    const r0 = 22, ex = ox + r0 * Math.cos(rad(deg)), ey = oy - r0 * Math.sin(rad(deg));
    let b = ln(ox, oy, ax, ay) + ln(ox, oy, bx, by) + dot(ox, oy) + dot(ax, ay) + dot(bx, by);
    b += deg === 90 ? `<polyline points="${ox + 12},${oy} ${ox + 12},${oy - 12} ${ox},${oy - 12}" fill="none" stroke="${NV}" stroke-width="1.2"/>`
      : `<path d="M ${ox + r0} ${oy} A ${r0} ${r0} 0 0 0 ${ex.toFixed(1)} ${ey.toFixed(1)}" fill="${CY}" fill-opacity=".35" stroke="${NV}" stroke-width="1.2"/>`;
    b += tx(ox - 4, oy + 16, L[0]) + tx(ax + 4, ay + 16, L[1]) + tx(bx + (deg > 120 ? -8 : 8), by - 6, L[2]);
    if (showDeg) b += tx(ox + 34 * Math.cos(rad(deg / 2)) + 8, oy - 34 * Math.sin(rad(deg / 2)) + 2, deg + "°", "start", 'font-size="11"');
    const w = deg > 100 ? 250 : 170;
    return SV(w, 130, b);
  }
  // thước đo góc nửa vòng, kim chỉ deg
  function figThuoc(deg) {
    const cx = 130, cy = 120, r = 100; let b = `<path d="M ${cx - r} ${cy} A ${r} ${r} 0 0 1 ${cx + r} ${cy} Z" fill="${CY}" fill-opacity=".18" stroke="${NV}" stroke-width="1.5"/>`;
    for (let d = 0; d <= 180; d += 10) { const c = Math.cos(rad(d)), s = Math.sin(rad(d)); b += ln(cx + (r - (d % 30 ? 7 : 12)) * c, cy - (r - (d % 30 ? 7 : 12)) * s, cx + r * c, cy - r * s, 1); if (d % 30 === 0) b += tx(cx + (r - 24) * c, cy - (r - 24) * s + 4, d, "middle", 'font-size="10"'); }
    b += ln(cx, cy, cx + r * 1.08, cy, 2.2) + ln(cx, cy, cx + r * 1.08 * Math.cos(rad(deg)), cy - r * 1.08 * Math.sin(rad(deg)), 2.2) + dot(cx, cy) + tx(cx, cy + 15, "O");
    return SV(270, 138, b);
  }
  // hình chữ nhật a × b (đơn vị u)
  function figHCN(a, b, u, L) {
    const W = a === b ? 100 : 150, Hh = a === b ? 100 : Math.max(40, Math.min(100, Math.round(150 * b / a))); const x = 40, y = 20;
    return SV(240, Hh + 50, `<rect x="${x}" y="${y}" width="${W}" height="${Hh}" fill="${CY}" fill-opacity=".3" stroke="${NV}" stroke-width="1.8"/>` +
      tx(x + W / 2, y + Hh + 16, a + " " + u) + tx(x + W + 6, y + Hh / 2 + 4, b + " " + u, "start") + (L ? tx(x - 6, y - 4, L[0]) + tx(x + W + 6, y - 4, L[1]) + tx(x + W + 6, y + Hh + 12, L[2], "start") + tx(x - 8, y + Hh + 12, L[3]) : ""));
  }
  // hình bình hành / hình thoi với độ dài cạnh
  function figHBH(a, b, u, thoi) {
    const W = 130, s = thoi ? 0 : 40, h = thoi ? 0 : 70; let p;
    if (thoi) p = [[30, 75], [110, 20], [190, 75], [110, 130]]; else p = [[30, 100], [30 + W, 100], [30 + W + s, 100 - h], [30 + s, 100 - h]];
    const L = ["A", "B", "C", "D"];
    let bd = `<polygon points="${p.map(q => q.join(",")).join(" ")}" fill="${CY}" fill-opacity=".3" stroke="${NV}" stroke-width="1.8"/>`;
    const off = thoi ? [[-10, 4], [0, -6], [10, 4], [0, 16]] : [[-8, 14], [6, 14], [8, -4], [-8, -4]];
    p.forEach((q, i) => { bd += tx(q[0] + off[i][0], q[1] + off[i][1], L[i]); });
    if (thoi) bd += tx(60, 40, a + " " + u, "end"); else { bd += tx(30 + W / 2, 116, a + " " + u); bd += tx(30 + W + s / 2 + 8, 62, b + " " + u, "start"); }
    return SV(thoi ? 220 : 250, thoi ? 150 : 125, bd);
  }
  // biểu đồ cột: nhãn, giá trị, đơn vị
  function figCot(lab, val, unit, title) {
    const mx = Math.max(...val), step = mx <= 10 ? 2 : mx <= 50 ? 10 : mx <= 100 ? 20 : mx <= 250 ? 50 : 100, top = Math.ceil(mx / step) * step;
    const x0 = 46, y0 = 150, Hh = 115, bw = 28, gap = 22; let b = "";
    for (let v = 0; v <= top; v += step) { const y = y0 - Hh * v / top; b += ln(x0, y, x0 + lab.length * (bw + gap) + 10, y, .5, "3 3") + tx(x0 - 5, y + 4, v, "end", 'font-size="10"'); }
    b += ln(x0, y0, x0 + lab.length * (bw + gap) + 14, y0) + ln(x0, y0, x0, y0 - Hh - 12);
    lab.forEach((l, i) => { const x = x0 + 14 + i * (bw + gap), h = Hh * val[i] / top; b += `<rect x="${x}" y="${(y0 - h).toFixed(1)}" width="${bw}" height="${h.toFixed(1)}" fill="${CY}" fill-opacity=".55" stroke="${NV}" stroke-width="1.2"/>` + tx(x + bw / 2, y0 + 14, l, "middle", 'font-size="10.5"'); });
    b += tx(x0 - 6, 14, "(" + unit + ")", "start", 'font-size="10"') + (title ? tx(x0 + lab.length * (bw + gap) / 2 + 10, 14, title, "middle", 'font-size="11" font-weight="bold"') : "");
    return SV(x0 + lab.length * (bw + gap) + 30, 172, b);
  }
  // phân số bằng hình: băng chia n phần, tô k phần (dạng "bang") hoặc hình tròn chia quạt ("tron")
  function figPS(k, n, kieu) {
    let b = "";
    if (kieu === "tron") { const cx = 70, cy = 70, r = 55; for (let i = 0; i < n; i++) { const a1 = rad(90 - 360 * i / n), a2 = rad(90 - 360 * (i + 1) / n); const x1 = cx + r * Math.cos(a1), y1 = cy - r * Math.sin(a1), x2 = cx + r * Math.cos(a2), y2 = cy - r * Math.sin(a2); b += `<path d="M ${cx} ${cy} L ${x1.toFixed(1)} ${y1.toFixed(1)} A ${r} ${r} 0 0 1 ${x2.toFixed(1)} ${y2.toFixed(1)} Z" fill="${i < k ? CY : "#fff"}" fill-opacity="${i < k ? .7 : 1}" stroke="${NV}" stroke-width="1.4"/>`; } return SV(140, 140, b); }
    const W = Math.min(260, n * 30), w = W / n; for (let i = 0; i < n; i++) b += `<rect x="${10 + i * w}" y="10" width="${w}" height="36" fill="${i < k ? CY : "#fff"}" fill-opacity="${i < k ? .7 : 1}" stroke="${NV}" stroke-width="1.4"/>`;
    return SV(W + 20, 56, b);
  }
  // hai đường thẳng: kiểu "vg" vuông góc, "ss" song song, "cat" cắt nhau không vuông
  function figHaiDT(kieu, L) {
    L = L || ["AB", "CD"]; let b = "";
    if (kieu === "vg") { b = ln(20, 70, 200, 70) + ln(110, 10, 110, 130) + `<polyline points="122,70 122,58 110,58" fill="none" stroke="${NV}" stroke-width="1.2"/>` + tx(20, 64, L[0][0]) + tx(200, 64, L[0][1]) + tx(118, 18, L[1][0], "start") + tx(118, 130, L[1][1], "start"); }
    else if (kieu === "ss") { b = ln(20, 45, 210, 45) + ln(20, 100, 210, 100) + tx(20, 38, L[0][0]) + tx(210, 38, L[0][1]) + tx(20, 93, L[1][0]) + tx(210, 93, L[1][1]); }
    else { b = ln(20, 40, 210, 110) + ln(30, 115, 200, 30) + tx(18, 34, L[0][0]) + tx(212, 122, L[0][1]) + tx(26, 128, L[1][0]) + tx(204, 24, L[1][1]); }
    return SV(230, 140, b);
  }
  const MAU = [];   // { c, lv, bai, dang, f }
  const add = (c, lv, bai, dang, f) => MAU.push({ c, lv, bai, dang, f });
  /* ======================= CHỦ ĐỀ 1. ÔN TẬP VÀ BỔ SUNG (GAME_DE["4"][0]) ======================= */
  const B1 = "Bài 1. Ôn tập các số đến 100 000", B2 = "Bài 2. Ôn tập các phép tính trong phạm vi 100 000",
    B3 = "Bài 3. Số chẵn, số lẻ", B4 = "Bài 4. Biểu thức chứa chữ", B5 = "Bài 5. Giải bài toán có ba bước tính";
  const HANG = ["đơn vị", "chục", "trăm", "nghìn", "chục nghìn"], GT = [1, 10, 100, 1000, 10000];
  const dg = (n, i) => Math.floor(n / GT[i]) % 10;
  const n5 = r => R(r, 10000, 99999);
  /* ---------- CẢNH GIỚI 1 – LUYỆN KHÍ ---------- */
  add(0, 1, B1, "Viết số từ các hàng", r => {
    const d = [R(r, 1, 9), R(r, 0, 9), R(r, 0, 9), R(r, 0, 9), R(r, 0, 9)]; if (r() < 0.6) d[P(r, [1, 2, 3])] = 0;
    const n = d.reduce((s, x) => s * 10 + x, 0), mo = d.map((x, i) => x + " " + HANG[4 - i]).filter((s, i) => d[i] || i === 0).join(", ");
    const sai = [Number(d.filter(x => x).join("")), n + (d[2] ? 0 : 100), Math.floor(n / 10) * 10 + ((d[4] + 1) % 10), Number(String(n).split("").reverse().join(""))];
    return { t: "mc", q: `Số gồm ${mo} viết là:`, a: NT(n), d: DN(n, sai), c: String(n),
      gy: "Viết lần lượt chữ số từ hàng chục nghìn đến hàng đơn vị; hàng nào không có thì viết chữ số 0.",
      lg: LG("Số có năm chữ số: hàng chục nghìn, nghìn, trăm, chục, đơn vị.", [
        S(`Các chữ số từ trái sang phải: ${d.join(", ")}.`, "Số có năm chữ số viết theo thứ tự hàng: chục nghìn – nghìn – trăm – chục – đơn vị.",
          "Đặt mỗi chữ số vào đúng hàng của nó; hàng nào đề bài không nhắc tới thì điền chữ số 0.",
          d.map((x, i) => `Hàng ${HANG[4 - i]}: ${x}`), "Lỗi hay gặp: quên viết chữ số 0 ở hàng bị thiếu nên số chỉ còn 4 chữ số.")],
        `Số đó là ${NT(n)}.`) };
  });
  add(0, 1, B1, "Giá trị của chữ số theo hàng", r => {
    let n = n5(r), i = P(r, [1, 2, 3, 4]); while (dg(n, i) === 0) n = n5(r); const v = dg(n, i) * GT[i];
    return { t: "num", q: `Chữ số hàng ${HANG[i]} của số ${NT(n)} có giá trị bằng bao nhiêu?`, a: v, c: `${dg(n, i)}*${GT[i]}`,
      gy: `Tìm chữ số hàng ${HANG[i]}, rồi nhân với ${NT(GT[i])}.`,
      lg: LG("Giá trị của một chữ số = chữ số đó × giá trị của hàng.", [
        S(`Chữ số hàng ${HANG[i]} là ${dg(n, i)}.`, "Đếm hàng từ phải sang trái: đơn vị, chục, trăm, nghìn, chục nghìn.", `Đếm từ phải sang trái của số ${NT(n)} đến hàng ${HANG[i]}.`,
          [`Các chữ số của ${NT(n)} từ trái sang phải: ${String(n).split("").join(", ")}.`, `Hàng ${HANG[i]} là chữ số ${dg(n, i)}.`]),
        S(`Giá trị: ${M(dg(n, i) + " " + X + " " + N(GT[i]) + " = " + N(v))}.`, `Hàng ${HANG[i]} có giá trị ${NT(GT[i])}.`, "Nhân chữ số với giá trị của hàng.",
          [`${M(dg(n, i) + " " + X + " " + N(GT[i]) + " = " + N(v))}`])], `Giá trị là ${NT(v)}.`) };
  });
  add(0, 1, B3, "Nhận biết số chẵn, số lẻ", r => {
    const n = R(r, 100, 99999), ch = n % 2 === 0, hoi = P(r, ["chẵn", "lẻ"]), ok = (hoi === "chẵn") === ch;
    return { t: "tf", q: `Số ${NT(n)} là số ${hoi}. Đúng hay sai?`, a: ok, gy: "Chỉ cần nhìn chữ số hàng đơn vị.",
      lg: LG("Số chẵn có chữ số tận cùng 0, 2, 4, 6, 8; số lẻ có chữ số tận cùng 1, 3, 5, 7, 9.", [
        S(`Chữ số hàng đơn vị là ${n % 10}, nên ${NT(n)} là số ${ch ? "chẵn" : "lẻ"}.`, "Số có chữ số tận cùng là 0, 2, 4, 6, 8 là số chẵn; tận cùng là 1, 3, 5, 7, 9 là số lẻ.",
          "Chỉ xét chữ số cuối cùng (hàng đơn vị), không cần xét các chữ số khác.", [`Số ${NT(n)} tận cùng là ${n % 10}.`, `${n % 10} ${ch ? "thuộc 0, 2, 4, 6, 8" : "thuộc 1, 3, 5, 7, 9"}.`])],
        `Khẳng định ${ok ? "ĐÚNG" : "SAI"}.`) };
  });
  add(0, 1, B1, "Số liền trước, số liền sau", r => {
    const n = P(r, [R(r, 10001, 99998), R(r, 1, 9) * 10000, R(r, 10, 99) * 1000 + 999, R(r, 100, 999) * 100]), sau = r() < 0.5, v = sau ? n + 1 : n - 1;
    return { t: "num", q: `Số liền ${sau ? "sau" : "trước"} của số ${NT(n)} là số nào?`, a: v, c: sau ? `${n}+1` : `${n}-1`, gy: `Số liền ${sau ? "sau thì thêm" : "trước thì bớt"} 1 đơn vị.`,
      lg: LG(`Hai số tự nhiên liên tiếp hơn kém nhau 1 đơn vị.`, [
        S(`${M(N(n) + (sau ? " + 1 = " : " - 1 = ") + N(v))}.`, `Số liền sau = số đó + 1; số liền trước = số đó − 1.`, `Đề hỏi số liền ${sau ? "sau" : "trước"} nên ta ${sau ? "cộng" : "trừ"} 1.`,
          [`${M(N(n) + (sau ? " + 1 = " : " - 1 = ") + N(v))}`], "Lỗi hay gặp: với số tròn nghìn, tròn chục nghìn, trừ 1 phải nhớ sang các hàng (ví dụ 30 000 − 1 = 29 999).")], `Số cần tìm là ${NT(v)}.`) };
  });
  /* ---------- CẢNH GIỚI 2 – TRÚC CƠ ---------- */
  add(0, 2, B1, "So sánh các số", r => {
    const a = n5(r), i = R(r, 0, 4); let b = a; while (b === a || b < 10000 || b > 99999) b = a + (r() < 0.5 ? 1 : -1) * R(r, 1, 9) * GT[i];
    const s = a > b ? ">" : "<";
    return { t: "mc", q: `Dấu thích hợp điền vào chỗ chấm: ${MN(a)} … ${MN(b)}`, a: s, d: ["<", ">", "="].filter(x => x !== s), gy: "So sánh từng hàng từ trái sang phải.",
      lg: LG("Hai số cùng có năm chữ số: so sánh từng cặp chữ số từ hàng cao nhất.", [
        S(`Hai số khác nhau đầu tiên ở hàng ${HANG[[0, 1, 2, 3, 4].reverse().find(k => dg(a, k) !== dg(b, k))]}.`, "Hai số có cùng số chữ số: so sánh từng hàng từ trái sang phải, hàng đầu tiên khác nhau quyết định.",
          "Đặt hai số thẳng hàng rồi dò từ trái sang phải.", [`${NT(a)} và ${NT(b)}.`, `Ở hàng khác nhau đầu tiên: ${dg(a, [4, 3, 2, 1, 0].find(k => dg(a, k) !== dg(b, k)))} và ${dg(b, [4, 3, 2, 1, 0].find(k => dg(a, k) !== dg(b, k)))}.`])],
        `${NT(a)} ${s} ${NT(b)}.`) };
  });
  add(0, 2, B1, "Sắp xếp thứ tự các số", r => {
    const base = R(r, 1, 8) * 10000; let xs = []; while (xs.length < 4) { const v = base + R(r, 0, 19999); if (!xs.includes(v)) xs.push(v); }
    const tang = r() < 0.6, s = xs.slice().sort((u, v) => tang ? u - v : v - u);
    return { t: "order", q: `Kéo thả để sắp xếp các số theo thứ tự **${tang ? "từ bé đến lớn" : "từ lớn đến bé"}**:`, items: s.map(NT), gy: "So sánh hàng chục nghìn trước, rồi đến hàng nghìn, hàng trăm…",
      lg: LG("Muốn sắp xếp, ta so sánh các số với nhau theo từng hàng.", [
        S(`${tang ? "Bé nhất" : "Lớn nhất"} là ${NT(s[0])}, ${tang ? "lớn nhất" : "bé nhất"} là ${NT(s[3])}.`, "So sánh các số có cùng số chữ số: xét từng hàng từ trái sang phải.", "So sánh lần lượt các số rồi chọn dần số bé nhất (hoặc lớn nhất).",
          [`Các số: ${xs.map(NT).join("; ")}.`, `Thứ tự ${tang ? "tăng" : "giảm"} dần: ${s.map(NT).join("; ")}.`])],
        s.map(NT).join("; ") + ".") };
  });
  add(0, 2, B1, "Làm tròn số", r => {
    const n = n5(r), k = P(r, [2, 3, 4]), u = GT[k], v = Math.round(n / u) * u, dgt = dg(n, k - 1);
    return { t: "num", q: `Làm tròn số ${NT(n)} đến hàng ${HANG[k]} ta được số nào?`, a: v, c: `(${n}+${u / 2})//${u}*${u}`, gy: `Nhìn chữ số hàng ${HANG[k - 1]}: bé hơn 5 thì làm tròn xuống, từ 5 trở lên thì làm tròn lên.`,
      lg: LG(`Làm tròn đến hàng ${HANG[k]}: xét chữ số ngay bên phải hàng đó (hàng ${HANG[k - 1]}).`, [
        S(`Chữ số hàng ${HANG[k - 1]} là ${dgt} ${dgt < 5 ? "< 5: làm tròn xuống" : "≥ 5: làm tròn lên"}.`, "Khi làm tròn: chữ số bên phải bé hơn 5 thì làm tròn xuống, lớn hơn hoặc bằng 5 thì làm tròn lên.",
          `Giữ (hoặc tăng thêm 1) chữ số hàng ${HANG[k]}, các chữ số bên phải đổi thành 0.`, [`Số ${NT(n)} có chữ số hàng ${HANG[k - 1]} là ${dgt}.`, `Làm tròn ${dgt < 5 ? "xuống" : "lên"} được ${NT(v)}.`])],
        `${NT(n)} làm tròn đến hàng ${HANG[k]} được ${NT(v)}.`) };
  });
  add(0, 2, B1, "Viết số thành tổng", r => {
    let n = n5(r); while ([3, 2, 1, 0].some(i => dg(n, i) === 0)) n = n5(r);
    const ps = [4, 3, 2, 1, 0].map(i => dg(n, i) * GT[i]);
    return { t: "fill", q: `Kéo thả số thích hợp: ${NT(n)} = ${NT(ps[0])} + [[1]] + [[2]] + ${ps[3]} + ${ps[4]}`, slots: [NT(ps[1]), String(ps[2])],
      extra: uniq("x", [NT(dg(n, 3) * 100), NT(dg(n, 2) * 1000), String(dg(n, 2) * 10), NT(dg(n, 3) * 10000)]).filter(x => x !== NT(ps[1]) && x !== String(ps[2])).slice(0, 2),
      gy: "Mỗi chữ số nhân với giá trị hàng của nó.",
      lg: LG("Viết số thành tổng các chục nghìn, nghìn, trăm, chục, đơn vị.", [
        S(`Chữ số hàng nghìn là ${dg(n, 3)}, có giá trị ${NT(ps[1])}; hàng trăm là ${dg(n, 2)}, có giá trị ${ps[2]}.`, "Giá trị chữ số = chữ số × giá trị của hàng.", "Lấy chữ số hàng nghìn nhân 1 000, chữ số hàng trăm nhân 100.",
          [`${M(dg(n, 3) + " " + X + " 1\\,000 = " + N(ps[1]))}`, `${M(dg(n, 2) + " " + X + " 100 = " + ps[2])}`])],
        `${NT(n)} = ${ps.map(NT).join(" + ")}.`) };
  });
  /* ---------- CẢNH GIỚI 3 – KẾT ĐAN ---------- */
  const dtinh = (a, op, b, v) => S(`${M(N(a) + " " + op + " " + N(b) + " = " + N(v))}.`, op === "+" ? "Cộng các số: đặt tính thẳng cột, cộng từ phải sang trái, nhớ sang hàng bên trái." : op === "-" ? "Trừ các số: đặt tính thẳng cột, trừ từ phải sang trái, mượn ở hàng bên trái khi cần." : op === X ? "Nhân với số có một chữ số: nhân lần lượt từ phải sang trái, nhớ sang hàng bên trái." : "Chia cho số có một chữ số: chia lần lượt từ trái sang phải.",
    "Đặt tính rồi tính cẩn thận từng hàng.", [op === ":" ? `Thử lại: ${M(N(v) + " " + X + " " + b + " = " + N(a))}` : op === "-" ? `Thử lại: ${M(N(v) + " + " + N(b) + " = " + N(a))}` : op === "+" ? `Thử lại: ${M(N(v) + " - " + N(b) + " = " + N(a))}` : `Thử lại: ${M(N(v) + " : " + b + " = " + N(a))}`]);
  add(0, 3, B2, "Cộng các số trong phạm vi 100 000", r => { const a = R(r, 10000, 60000), b = R(r, 1000, 99999 - a), v = a + b;
    return { t: "num", q: `Tính: ${M(N(a) + " + " + N(b))}`, a: v, c: `${a}+${b}`, gy: "Đặt tính thẳng cột, cộng từ hàng đơn vị.", lg: LG("Phép cộng có nhớ.", [dtinh(a, "+", b, v)], `${NT(v)}.`) }; });
  add(0, 3, B2, "Trừ các số trong phạm vi 100 000", r => { const a = R(r, 30000, 99999), b = R(r, 1000, a - 1000), v = a - b;
    return { t: "num", q: `Tính: ${M(N(a) + " - " + N(b))}`, a: v, c: `${a}-${b}`, gy: "Đặt tính thẳng cột, trừ từ hàng đơn vị.", lg: LG("Phép trừ có nhớ.", [dtinh(a, "-", b, v)], `${NT(v)}.`) }; });
  add(0, 3, B2, "Nhân với số có một chữ số", r => { const b = R(r, 2, 9), a = R(r, 1000, Math.floor(99999 / b)), v = a * b;
    return { t: "num", q: `Tính: ${M(N(a) + " " + X + " " + b)}`, a: v, c: `${a}*${b}`, gy: "Nhân từ hàng đơn vị, nhớ sang hàng bên trái.", lg: LG("Nhân số nhiều chữ số với số có một chữ số.", [dtinh(a, X, b, v)], `${NT(v)}.`) }; });
  add(0, 3, B2, "Chia cho số có một chữ số", r => { const b = R(r, 2, 9), v = R(r, 1000, Math.floor(99999 / b)), a = v * b;
    return { t: "num", q: `Tính: ${M(N(a) + " : " + b)}`, a: v, c: `${a}//${b}`, gy: "Chia từ hàng cao nhất bên trái.", lg: LG("Phép chia hết cho số có một chữ số.", [dtinh(a, ":", b, v)], `${NT(v)}.`) }; });
  /* ---------- CẢNH GIỚI 4 – NGUYÊN ANH: biểu thức chứa chữ ---------- */
  add(0, 4, B4, "Giá trị biểu thức chứa một chữ", r => {
    const k = R(r, 2, 9), m = R(r, 2, 9), b = R(r, 5, 60), kieu = P(r, [0, 1]);
    const bt = kieu ? `(b + ${k}) ${X} ${m}` : `${b * m} : m + ${k}`, v = kieu ? (b + k) * m : b + k, thay = kieu ? `(${b} + ${k}) ${X} ${m}` : `${b * m} : ${m} + ${k}`;
    return { t: "num", q: `Tính giá trị của biểu thức ${M(bt)} với ${M((kieu ? "b = " + b : "m = " + m))}.`, a: v, c: kieu ? `(${b}+${k})*${m}` : `${b * m}//${m}+${k}`, gy: "Thay chữ bằng số rồi tính (trong ngoặc trước, nhân chia trước cộng trừ).",
      lg: LG("Mỗi lần thay chữ bằng số ta tính được một giá trị của biểu thức.", [
        S(`Thay số: ${M(thay)}.`, "Thay chữ trong biểu thức bằng số đã cho.", `Viết lại biểu thức, chỗ có chữ ${kieu ? "b" : "m"} viết số ${kieu ? b : m}.`, [`${M(bt)} trở thành ${M(thay)}.`]),
        S(`${M(thay + " = " + v)}.`, "Thứ tự thực hiện: trong ngoặc trước; nhân, chia trước; cộng, trừ sau.", kieu ? "Tính trong ngoặc trước rồi nhân." : "Tính phép chia trước rồi cộng.",
          kieu ? [`${M(b + " + " + k + " = " + (b + k))}`, `${M((b + k) + " " + X + " " + m + " = " + v)}`] : [`${M(b * m + " : " + m + " = " + b)}`, `${M(b + " + " + k + " = " + v)}`])], `Giá trị của biểu thức là ${v}.`) };
  });
  add(0, 4, B4, "Chu vi hình vuông P = a × 4", r => { const a = R(r, 5, 99), u = P(r, ["cm", "dm", "m"]), v = a * 4;
    return { t: "num", q: `Chu vi P của hình vuông có độ dài cạnh a được tính theo công thức ${M("P = a " + X + " 4")}. Tính chu vi hình vuông với a = ${a} ${u} (đơn vị ${u}).`, a: v, c: `${a}*4`, fig: figHCN(a, a, u),
      gy: "Thay a bằng số đo cạnh rồi nhân với 4.",
      lg: LG("Biểu thức a × 4 chứa một chữ a.", [S(`${M("P = " + a + " " + X + " 4 = " + v)}.`, `${M("P = a " + X + " 4")} (a là độ dài cạnh).`, `Thay a = ${a}.`, [`${M(a + " " + X + " 4 = " + v)}`])], `Chu vi là ${v} ${u}.`) }; });
  add(0, 4, B4, "Chu vi hình chữ nhật P = (a + b) × 2", r => { const a = R(r, 12, 90), b = R(r, 5, a - 2), u = P(r, ["cm", "m"]), v = (a + b) * 2;
    return { t: "num", q: `Chu vi P của hình chữ nhật có chiều dài a, chiều rộng b là ${M("P = (a + b) " + X + " 2")}. Tính P với a = ${a} ${u}, b = ${b} ${u} (đơn vị ${u}).`, a: v, c: `(${a}+${b})*2`, fig: figHCN(a, b, u),
      gy: "Cộng chiều dài với chiều rộng, rồi nhân với 2.",
      lg: LG("Biểu thức (a + b) × 2 chứa hai chữ a và b.", [S(`${M("P = (" + a + " + " + b + ") " + X + " 2 = " + v)}.`, `${M("P = (a + b) " + X + " 2")}.`, "Thay a, b rồi tính trong ngoặc trước.",
        [`${M(a + " + " + b + " = " + (a + b))}`, `${M((a + b) + " " + X + " 2 = " + v)}`], "Lỗi hay gặp: quên nhân 2 (chỉ tính nửa chu vi).")], `Chu vi là ${v} ${u}.`) }; });
  add(0, 4, B4, "Chu vi tam giác P = a + b + c", r => { const a = R(r, 20, 90), b = R(r, 20, 90), c = R(r, Math.abs(a - b) + 2, a + b - 2), u = P(r, ["cm", "dm"]), v = a + b + c;
    return { t: "num", q: `Chu vi P của hình tam giác có độ dài ba cạnh là a, b, c được tính theo công thức ${M("P = a + b + c")}. Tính P với a = ${a} ${u}, b = ${b} ${u}, c = ${c} ${u} (đơn vị ${u}).`, a: v, c: `${a}+${b}+${c}`,
      gy: "Cộng độ dài ba cạnh.", lg: LG("Biểu thức a + b + c chứa ba chữ.", [S(`${M("P = " + a + " + " + b + " + " + c + " = " + v)}.`, `${M("P = a + b + c")}.`, "Thay ba chữ bằng ba số đo rồi cộng.", [`${M(a + " + " + b + " = " + (a + b))}`, `${M((a + b) + " + " + c + " = " + v)}`])], `Chu vi là ${v} ${u}.`) }; });
  /* ---------- CẢNH GIỚI 5 – HÓA THẦN ---------- */
  add(0, 5, B2, "Tính giá trị biểu thức số", r => {
    const k = R(r, 2, 9), q = R(r, 1000, 9000), a = q * k, b = R(r, 1000, 40000), s = k + R(r, 1, 9), kieu = P(r, [0, 1]);
    const bt = kieu ? `${N(a)} : (${s} - ${s - k}) + ${N(b)}` : `${N(b)} + ${N(q)} ${X} (${s} - ${s - k})`, v = kieu ? q + b : b + q * k;
    return { t: "num", q: `Tính giá trị của biểu thức ${M(bt)}.`, a: v, c: kieu ? `${a}//(${s}-${s - k})+${b}` : `${b}+${q}*(${s}-${s - k})`, gy: "Trong ngoặc trước, rồi nhân/chia, cuối cùng cộng.",
      lg: LG("Thứ tự thực hiện phép tính: ngoặc → nhân, chia → cộng, trừ.", [
        S(`${M(s + " - " + (s - k) + " = " + k)}.`, "Biểu thức có dấu ngoặc: tính trong ngoặc trước.", "Tính phép trừ trong ngoặc.", [`${M(s + " - " + (s - k) + " = " + k)}`]),
        S(kieu ? `${M(N(a) + " : " + k + " = " + N(q))}.` : `${M(N(q) + " " + X + " " + k + " = " + N(a))}.`, "Nhân, chia trước; cộng, trừ sau.", kieu ? "Làm phép chia." : "Làm phép nhân.", [kieu ? `${M(N(a) + " : " + k + " = " + N(q))}` : `${M(N(q) + " " + X + " " + k + " = " + N(a))}`]),
        S(`${M(kieu ? N(q) + " + " + N(b) + " = " + N(v) : N(b) + " + " + N(a) + " = " + N(v))}.`, "Cộng các số.", "Cộng kết quả vừa tìm.", [`Kết quả ${NT(v)}.`])], `Giá trị của biểu thức là ${NT(v)}.`) };
  });
  add(0, 5, B4, "Biểu thức chứa ba chữ – so sánh giá trị", r => {
    let m, n, p, vs; do { m = R(r, 8, 30); n = R(r, 3, 9); p = R(r, 1, n - 1); vs = [m - (n - p), m * (n - p), m * n - m * p + 0 * 1 + (n * p), m - n + p * 2]; } while (new Set(vs).size < 4);
    const lab = [`m - (n - p)`, `m ${X} (n - p)`, `m ${X} n - m ${X} p + n ${X} p`, `m - n + p ${X} 2`], i = vs.indexOf(Math.max(...vs));
    return { t: "mc", q: `Với ${M("m = " + m + ",\\ n = " + n + ",\\ p = " + p)}, biểu thức nào có giá trị **lớn nhất**?`, a: M(lab[i]), d: lab.filter((_, k) => k !== i).map(M), c: null,
      gy: "Thay số vào từng biểu thức rồi so sánh kết quả.",
      lg: LG("Tính giá trị từng biểu thức rồi so sánh.", [
        S(`Các giá trị lần lượt: ${vs.join("; ")}.`, "Thay chữ bằng số; tính trong ngoặc trước, nhân trước cộng trừ sau.", "Tính lần lượt 4 biểu thức.", lab.map((l, k) => `${M(l)} = ${vs[k]}`))],
        `Biểu thức ${M(lab[i])} có giá trị lớn nhất (${vs[i]}).`) };
  });
  add(0, 5, B2, "Tìm thành phần chưa biết", r => {
    const kieu = R(r, 0, 3); let q, v, c, lg;
    if (kieu === 0) { const a = R(r, 1000, 40000), x = R(r, 1000, 50000); v = x; q = `Tìm số thích hợp: ${M("? + " + N(a) + " = " + N(a + x))}`; c = `${a + x}-${a}`; lg = ["Số hạng = Tổng − Số hạng kia.", `${M(N(a + x) + " - " + N(a) + " = " + N(x))}`]; }
    else if (kieu === 1) { const a = R(r, 1000, 40000), x = R(r, 1000, 50000); v = x; q = `Tìm số thích hợp: ${M(N(a + x) + " - ? = " + N(a))}`; c = `${a + x}-${a}`; lg = ["Số trừ = Số bị trừ − Hiệu.", `${M(N(a + x) + " - " + N(a) + " = " + N(x))}`]; }
    else if (kieu === 2) { const k = R(r, 2, 9), x = R(r, 1000, 9999); v = x; q = `Tìm số thích hợp: ${M("? " + X + " " + k + " = " + N(x * k))}`; c = `${x * k}//${k}`; lg = ["Thừa số = Tích : Thừa số kia.", `${M(N(x * k) + " : " + k + " = " + N(x))}`]; }
    else { const k = R(r, 2, 9), t = R(r, 1000, 9999), x = t * k; v = x; q = `Tìm số thích hợp: ${M("? : " + k + " = " + N(t))}`; c = `${t}*${k}`; lg = ["Số bị chia = Thương × Số chia.", `${M(N(t) + " " + X + " " + k + " = " + N(x))}`]; }
    return { t: "num", q, a: v, c, gy: "Nhớ lại quy tắc tìm thành phần chưa biết của phép tính.",
      lg: LG("Dùng quan hệ giữa các thành phần của phép tính.", [S(`${lg[1]}.`, lg[0], "Lấy hai số đã biết để tính số ở dấu ?.", [lg[1]], `Kiểm tra lại: thay số vừa tìm vào dấu ? thấy phép tính đúng.`)], `Số cần điền là ${NT(v)}.`) };
  });
  add(0, 5, B4, "Hai biểu thức có giá trị bằng nhau", r => {
    const m = R(r, 10, 40), n = R(r, 3, 9), p = R(r, 1, n - 1), k = R(r, 0, 2);
    const cap = [[`m - (n - p)`, `m - n + p`, true, m - (n - p), m - n + p], [`m ${X} (n - p)`, `m ${X} n - m ${X} p`, true, m * (n - p), m * n - m * p], [`m - (n - p)`, `m - n - p`, false, m - (n - p), m - n - p]][k];
    return { t: "tf", q: `Với ${M("m = " + m + ",\\ n = " + n + ",\\ p = " + p)}, hai biểu thức ${M(cap[0])} và ${M(cap[1])} có giá trị bằng nhau. Đúng hay sai?`, a: cap[2], gy: "Tính giá trị của cả hai biểu thức rồi so sánh.",
      lg: LG("Thay số vào hai biểu thức.", [S(`${M(cap[0])} = ${cap[3]}; ${M(cap[1])} = ${cap[4]}.`, "Thay chữ bằng số, tính trong ngoặc trước, nhân trước cộng trừ sau.", "Tính lần lượt từng biểu thức.", [`${M(cap[0])} = ${cap[3]}`, `${M(cap[1])} = ${cap[4]}`])],
        `Khẳng định ${cap[2] ? "ĐÚNG" : "SAI"}.`) };
  });
  /* ---------- CẢNH GIỚI 6 – LUYỆN HƯ ---------- */
  add(0, 6, B3, "Đếm số chẵn, số lẻ trong một khoảng", r => {
    const a = R(r, 10, 300), b = a + R(r, 20, 200), le = r() < 0.5; let f = a; while (f % 2 !== (le ? 1 : 0)) f++; let l = b; while (l % 2 !== (le ? 1 : 0)) l--; const v = (l - f) / 2 + 1;
    return { t: "num", q: `Từ ${a} đến ${b} có bao nhiêu số ${le ? "lẻ" : "chẵn"}?`, a: v, c: `len([x for x in range(${a},${b + 1}) if x%2==${le ? 1 : 0}])`, gy: `Tìm số ${le ? "lẻ" : "chẵn"} đầu tiên, cuối cùng; hai số ${le ? "lẻ" : "chẵn"} liên tiếp hơn kém nhau 2.`,
      lg: LG(`Các số ${le ? "lẻ" : "chẵn"} liên tiếp cách nhau 2 đơn vị.`, [
        S(`Số ${le ? "lẻ" : "chẵn"} đầu tiên là ${f}, cuối cùng là ${l}.`, `Số ${le ? "lẻ tận cùng 1, 3, 5, 7, 9" : "chẵn tận cùng 0, 2, 4, 6, 8"}.`, `Xét ${a} và ${b}, nếu chưa phải số ${le ? "lẻ" : "chẵn"} thì dịch vào 1 đơn vị.`, [`Bắt đầu: ${f}.`, `Kết thúc: ${l}.`]),
        S(`Số các số: ${M("(" + l + " - " + f + ") : 2 + 1 = " + v)}.`, "Số các số = (số cuối − số đầu) : khoảng cách + 1.", "Khoảng cách giữa hai số liên tiếp là 2.", [`${M(l + " - " + f + " = " + (l - f))}`, `${M((l - f) + " : 2 = " + (l - f) / 2)}`, `${M((l - f) / 2 + " + 1 = " + v)}`])], `Có ${v} số.`) };
  });
  add(0, 6, B5, "Bài toán hai bước: mua hàng", r => {
    const sv = R(r, 3, 9), gv = R(r, 5, 12) * 1000, sh = R(r, 2, 4), gh = R(r, 15, 35) * 1000, v = sv * gv + sh * gh, nm = P(r, ten);
    return { t: "num", q: `${nm} mua ${sv} quyển vở, mỗi quyển giá ${NT(gv)} đồng và ${sh} hộp bút chì màu, mỗi hộp giá ${NT(gh)} đồng. Hỏi ${nm} phải trả tất cả bao nhiêu tiền (đồng)?`, a: v, c: `${sv}*${gv}+${sh}*${gh}`, gy: "Tính tiền vở, tiền bút rồi cộng lại.",
      lg: LG("Tiền phải trả = tiền vở + tiền hộp bút.", [
        S(`Tiền vở: ${M(sv + " " + X + " " + N(gv) + " = " + N(sv * gv))} (đồng).`, "Giá 1 món × số món = tiền mua.", `Có ${sv} quyển vở, mỗi quyển ${NT(gv)} đồng.`, [`${M(sv + " " + X + " " + N(gv) + " = " + N(sv * gv))}`]),
        S(`Tiền bút: ${M(sh + " " + X + " " + N(gh) + " = " + N(sh * gh))} (đồng).`, "Giá 1 món × số món = tiền mua.", `Có ${sh} hộp bút, mỗi hộp ${NT(gh)} đồng.`, [`${M(sh + " " + X + " " + N(gh) + " = " + N(sh * gh))}`]),
        S(`Tất cả: ${M(N(sv * gv) + " + " + N(sh * gh) + " = " + N(v))} (đồng).`, "Cộng hai khoản tiền.", "Cộng tiền vở với tiền bút.", [`${NT(v)} đồng`])], `${nm} phải trả ${NT(v)} đồng.`) };
  });
  add(0, 6, B5, "Bài toán hai bước: chia vào túi", r => {
    const k1 = R(r, 4, 9), t1 = R(r, 4, 12), k2 = R(r, 4, 9); let t2 = R(r, 4, 12); while (t2 === t1) t2 = R(r, 4, 12); const v = Math.abs(t1 - t2), nh = t1 > t2 ? "táo" : "cam";
    return { t: "num", q: `Chia ${k1 * t1} quả táo vào các túi, mỗi túi ${k1} quả và chia ${k2 * t2} quả cam vào các túi, mỗi túi ${k2} quả. Số túi ${nh} nhiều hơn số túi ${nh === "táo" ? "cam" : "táo"} bao nhiêu túi?`, a: v, c: `abs(${k1 * t1}//${k1}-${k2 * t2}//${k2})`, gy: "Tính số túi táo, số túi cam rồi lấy số lớn trừ số bé.",
      lg: LG("Số túi = số quả : số quả mỗi túi.", [
        S(`Túi táo: ${M(k1 * t1 + " : " + k1 + " = " + t1)}.`, "Chia đều: số túi = tổng số quả : số quả mỗi túi.", "Chia số táo cho số quả mỗi túi.", [`${M(k1 * t1 + " : " + k1 + " = " + t1)} (túi)`]),
        S(`Túi cam: ${M(k2 * t2 + " : " + k2 + " = " + t2)}.`, "Như trên.", "Chia số cam cho số quả mỗi túi.", [`${M(k2 * t2 + " : " + k2 + " = " + t2)} (túi)`]),
        S(`Hơn: ${M(Math.max(t1, t2) + " - " + Math.min(t1, t2) + " = " + v)}.`, "Nhiều hơn bao nhiêu thì lấy số lớn trừ số bé.", "Trừ hai số túi.", [`${v} túi`])], `Số túi ${nh} nhiều hơn ${v} túi.`) };
  });
  add(0, 6, B3, "Số chẵn, số lẻ lớn nhất, bé nhất", r => {
    const Nn = R(r, 1000, 99000), le = r() < 0.5, lon = r() < 0.5; let v = lon ? Nn - 1 : Nn + 1; while (v % 2 !== (le ? 1 : 0)) v += lon ? -1 : 1;
    return { t: "num", q: `Tìm số ${le ? "lẻ" : "chẵn"} ${lon ? "lớn nhất bé hơn" : "bé nhất lớn hơn"} ${NT(Nn)}.`, a: v, c: lon ? `max(x for x in range(${Nn}) if x%2==${le ? 1 : 0})` : `min(x for x in range(${Nn + 1},${Nn + 4}) if x%2==${le ? 1 : 0})`,
      gy: `Bắt đầu từ số liền ${lon ? "trước" : "sau"} của ${NT(Nn)}, nếu chưa ${le ? "lẻ" : "chẵn"} thì ${lon ? "lùi" : "tiến"} thêm 1.`,
      lg: LG(`Hai số tự nhiên liên tiếp luôn có một số chẵn và một số lẻ.`, [
        S(`Số liền ${lon ? "trước" : "sau"} của ${NT(Nn)} là ${NT(lon ? Nn - 1 : Nn + 1)}.`, `Số ${lon ? "lớn nhất bé hơn" : "bé nhất lớn hơn"} một số phải xét từ số liền ${lon ? "trước" : "sau"} của nó (không lấy chính số đó).`, `${lon ? "Bớt" : "Thêm"} 1 đơn vị.`, [`${NT(lon ? Nn - 1 : Nn + 1)}`], "Lỗi hay gặp: lấy luôn số đã cho (đề hỏi bé hơn / lớn hơn chứ không phải bằng)."),
        S(`Số ${le ? "lẻ" : "chẵn"} cần tìm là ${NT(v)}.`, "Số chẵn tận cùng 0, 2, 4, 6, 8; số lẻ tận cùng 1, 3, 5, 7, 9.", `Kiểm tra chữ số tận cùng; nếu chưa đúng thì ${lon ? "lùi" : "tiến"} thêm 1 đơn vị.`, [`${NT(v)} có tận cùng ${v % 10} nên là số ${le ? "lẻ" : "chẵn"}.`])], `Số cần tìm là ${NT(v)}.`) };
  });
  /* ---------- CẢNH GIỚI 7 – HỢP THỂ (vận dụng) ---------- */
  add(0, 7, B5, "Ba bước tính: trồng cây ba đội", r => {
    const a = R(r, 40, 120), b = R(r, 5, 40), c = R(r, 3, a + b - 10), v = a + (a + b) + (a + b - c);
    return { t: "num", q: `Đội Một trồng được ${a} cây, đội Hai trồng nhiều hơn đội Một ${b} cây, đội Ba trồng ít hơn đội Hai ${c} cây. Hỏi cả ba đội trồng được bao nhiêu cây?`, a: v, c: `${a}+(${a}+${b})+(${a}+${b}-${c})`, gy: "Tìm số cây đội Hai, rồi đội Ba, rồi cộng cả ba đội.",
      lg: LG("Bài toán có ba bước tính.", [
        S(`Đội Hai: ${M(a + " + " + b + " = " + (a + b))} (cây).`, "Nhiều hơn thì làm phép cộng.", `Đội Hai nhiều hơn đội Một ${b} cây.`, [`${M(a + " + " + b + " = " + (a + b))}`]),
        S(`Đội Ba: ${M((a + b) + " - " + c + " = " + (a + b - c))} (cây).`, "Ít hơn thì làm phép trừ.", `Đội Ba ít hơn đội Hai ${c} cây.`, [`${M((a + b) + " - " + c + " = " + (a + b - c))}`]),
        S(`Cả ba đội: ${M(a + " + " + (a + b) + " + " + (a + b - c) + " = " + v)} (cây).`, "Tìm tổng thì cộng.", "Cộng số cây ba đội.", [`${v} cây`], "Lỗi hay gặp: lấy đội Một trừ c (đội Ba ít hơn đội HAI, không phải đội Một).")],
        `Cả ba đội trồng được ${v} cây.`) };
  });
  add(0, 7, B5, "Ba bước tính: bán nước mắm", r => {
    const x = R(r, 10, 35), k = P(r, [2, 3]), T = 3 * x + k * x + R(r, 5, 60), v = T - x - k * x;
    return { t: "num", q: `Một thùng nước mắm có ${T} ${M("l")}. Lần đầu bán được ${x} ${M("l")}, lần thứ hai bán được gấp ${k} lần lần đầu. Hỏi thùng còn lại bao nhiêu lít nước mắm?`, a: v, c: `${T}-${x}-${k}*${x}`, gy: "Tính lần hai, rồi cả hai lần, rồi lấy số ban đầu trừ đi.",
      lg: LG("Ba bước: lần hai → cả hai lần → còn lại.", [
        S(`Lần hai: ${M(x + " " + X + " " + k + " = " + k * x)} (l).`, "Gấp một số lên nhiều lần thì nhân.", `Gấp ${k} lần lần đầu.`, [`${M(x + " " + X + " " + k + " = " + k * x)}`]),
        S(`Hai lần: ${M(x + " + " + k * x + " = " + (k + 1) * x)} (l).`, "Cộng hai lần bán.", "Cộng lần đầu với lần hai.", [`${M(x + " + " + k * x + " = " + (k + 1) * x)}`]),
        S(`Còn lại: ${M(T + " - " + (k + 1) * x + " = " + v)} (l).`, "Còn lại = ban đầu − đã bán.", "Trừ số đã bán.", [`${v} l`])], `Thùng còn ${v} lít nước mắm.`) };
  });
  add(0, 7, B5, "Ba bước tính: bán máy tính ba ngày", r => {
    const a = R(r, 8, 30), b = R(r, 2, 9), c = R(r, 3, 15), v = a + (a + b) + (a + b + c);
    return { t: "num", q: `Một cửa hàng ngày thứ Sáu bán được ${a} máy tính, ngày thứ Bảy bán nhiều hơn ngày thứ Sáu ${b} máy, ngày Chủ nhật bán nhiều hơn ngày thứ Bảy ${c} máy. Hỏi cả ba ngày cửa hàng bán được bao nhiêu máy tính?`, a: v, c: `${a}+(${a}+${b})+(${a}+${b}+${c})`, gy: "Tìm ngày thứ Bảy, rồi Chủ nhật, rồi cộng ba ngày.",
      lg: LG("Ba bước tính.", [
        S(`Thứ Bảy: ${M(a + " + " + b + " = " + (a + b))} (máy).`, "Nhiều hơn thì cộng.", "Cộng thêm phần nhiều hơn.", [`${M(a + " + " + b + " = " + (a + b))}`]),
        S(`Chủ nhật: ${M((a + b) + " + " + c + " = " + (a + b + c))} (máy).`, "Nhiều hơn thì cộng.", "So với ngày thứ Bảy.", [`${M((a + b) + " + " + c + " = " + (a + b + c))}`]),
        S(`Ba ngày: ${M(a + " + " + (a + b) + " + " + (a + b + c) + " = " + v)} (máy).`, "Tìm tổng thì cộng.", "Cộng ba ngày.", [`${v} máy`])], `Cả ba ngày bán được ${v} máy tính.`) };
  });
  add(0, 7, B5, "Ba bước tính: tiền trả lại", r => {
    const k = R(r, 2, 6), x = R(r, 3, 9) * 1000, m = R(r, 2, 5), y = R(r, 2, 8) * 1000, tong = k * x + m * y, T = tong < 50000 ? P(r, [50000, 100000]) : 100000;
    const nm = P(r, ten), v = T - tong;
    return { t: "num", q: `${nm} mua ${k} gói bánh, mỗi gói ${NT(x)} đồng và ${m} hộp sữa, mỗi hộp ${NT(y)} đồng. ${nm} đưa cô bán hàng tờ ${NT(T)} đồng. Hỏi cô phải trả lại ${nm} bao nhiêu tiền (đồng)?`, a: v, c: `${T}-(${k}*${x}+${m}*${y})`, gy: "Tính tiền bánh, tiền sữa, tổng tiền rồi lấy số tiền đưa trừ đi.",
      lg: LG("Tiền trả lại = tiền đưa − tiền mua.", [
        S(`Tiền bánh: ${M(k + " " + X + " " + N(x) + " = " + N(k * x))}.`, "Giá 1 gói × số gói.", "Nhân.", [`${M(k + " " + X + " " + N(x) + " = " + N(k * x))}`]),
        S(`Tiền sữa: ${M(m + " " + X + " " + N(y) + " = " + N(m * y))}; tổng ${M(N(tong))}.`, "Giá 1 hộp × số hộp; rồi cộng hai khoản.", "Nhân rồi cộng.", [`${M(m + " " + X + " " + N(y) + " = " + N(m * y))}`, `${M(N(k * x) + " + " + N(m * y) + " = " + N(tong))}`]),
        S(`Trả lại: ${M(N(T) + " - " + N(tong) + " = " + N(v))}.`, "Tiền thừa = tiền đưa − tiền phải trả.", "Trừ.", [`${NT(v)} đồng`])], `Cô trả lại ${NT(v)} đồng.`) };
  });
  /* ---------- CẢNH GIỚI 8 – ĐẠI THỪA ---------- */
  const perms = (arr, k) => k === 0 ? [[]] : arr.flatMap((x, i) => perms(arr.filter((_, j) => j !== i), k - 1).map(p => [x, ...p]));
  add(0, 8, B3, "Lập số chẵn/lẻ lớn nhất, bé nhất từ các chữ số", r => {
    let ds = SH(r, [0, 1, 2, 3, 4, 5, 6, 7, 8, 9]).slice(0, 5); while (!ds.some(x => x % 2 === 0 && x) || !ds.some(x => x % 2)) ds = SH(r, [0, 1, 2, 3, 4, 5, 6, 7, 8, 9]).slice(0, 5);
    const le = r() < 0.5, lon = r() < 0.5, all = perms(ds, 5).filter(p => p[0] !== 0).map(p => +p.join("")).filter(n => n % 2 === (le ? 1 : 0)), v = lon ? Math.max(...all) : Math.min(...all);
    return { t: "num", q: `Từ các chữ số ${ds.join("; ")}, hãy lập số ${le ? "lẻ" : "chẵn"} ${lon ? "lớn nhất" : "bé nhất"} có năm chữ số khác nhau.`, a: v, c: `${lon ? "max" : "min"}(int(''.join(p)) for p in __import__('itertools').permutations('${ds.join("")}') if p[0]!='0' and int(p[4])%2==${le ? 1 : 0})`,
      gy: `Chọn chữ số hàng đơn vị là chữ số ${le ? "lẻ" : "chẵn"} phù hợp trước, rồi xếp các chữ số còn lại ${lon ? "giảm" : "tăng"} dần.`,
      lg: LG("Số chẵn/lẻ phụ thuộc chữ số hàng đơn vị; muốn số lớn (bé) thì các hàng cao phải là chữ số lớn (bé).", [
        S(`Chữ số hàng đơn vị là ${v % 10}.`, `Số ${le ? "lẻ có tận cùng 1, 3, 5, 7, 9" : "chẵn có tận cùng 0, 2, 4, 6, 8"}.`, `Chọn chữ số ${le ? "lẻ" : "chẵn"} ở hàng đơn vị sao cho phần còn lại ${lon ? "lớn" : "bé"} nhất.`,
          [`Các chữ số ${le ? "lẻ" : "chẵn"} có thể đặt ở cuối: ${ds.filter(x => x % 2 === (le ? 1 : 0)).join("; ")}.`, `Thử từng chữ số và so sánh, chọn được ${v % 10}.`], "Lỗi hay gặp: đặt chữ số 0 ở hàng chục nghìn (số khi đó không có năm chữ số)."),
        S(`Xếp các chữ số còn lại: ${NT(v)}.`, `Muốn số ${lon ? "lớn" : "bé"} nhất: hàng cao đặt chữ số ${lon ? "lớn" : "bé"} trước (chữ số 0 không đứng đầu).`, "Xếp bốn chữ số còn lại vào bốn hàng cao.", [`Được ${NT(v)}.`])],
        `Số cần lập là ${NT(v)}.`) };
  });
  add(0, 8, B4, "Giá trị biểu thức chứa ba chữ", r => {
    const a = R(r, 10, 60), b = R(r, 2, 20), c = R(r, 2, 9), kieu = P(r, [0, 1]), v = kieu ? (a + b) * c - a : a * c + b * c;
    const bt = kieu ? `(a + b) ${X} c - a` : `a ${X} c + b ${X} c`, th = kieu ? `(${a} + ${b}) ${X} ${c} - ${a}` : `${a} ${X} ${c} + ${b} ${X} ${c}`;
    return { t: "num", q: `Tính giá trị của biểu thức ${M(bt)} với ${M("a = " + a + ",\\ b = " + b + ",\\ c = " + c)}.`, a: v, c: kieu ? `(${a}+${b})*${c}-${a}` : `${a}*${c}+${b}*${c}`, gy: kieu ? "Tính trong ngoặc, nhân, rồi trừ." : "Có thể tính nhanh: (a + b) × c.",
      lg: LG("Thay ba chữ bằng ba số rồi tính.", [
        S(`${M(th)}.`, "Thay chữ bằng số.", "Viết lại biểu thức với các số.", [`${M(th)}`]),
        S(`${M(th + " = " + v)}.`, kieu ? "Ngoặc trước, nhân trước trừ sau." : `Tính chất: ${M("a " + X + " c + b " + X + " c = (a + b) " + X + " c")}.`, kieu ? "Tính lần lượt." : "Gộp thành một phép nhân cho nhanh.",
          kieu ? [`${M(a + " + " + b + " = " + (a + b))}`, `${M((a + b) + " " + X + " " + c + " = " + (a + b) * c)}`, `${M((a + b) * c + " - " + a + " = " + v)}`] : [`${M("(" + a + " + " + b + ") " + X + " " + c + " = " + (a + b) + " " + X + " " + c + " = " + v)}`])],
        `Giá trị của biểu thức là ${v}.`) };
  });
  add(0, 8, B4, "Độ dài đường gấp khúc theo biểu thức", r => {
    const m = R(r, 3, 15), k = R(r, 4, 12), n = R(r, 3, 15), T = m + k + n, hoi = r() < 0.5;
    const fig = SV(260, 110, ln(20, 95, 70, 30) + ln(70, 30, 170, 30) + ln(170, 30, 240, 95) + [[20, 95, "A"], [70, 30, "B"], [170, 30, "C"], [240, 95, "D"]].map(([x, y, t]) => dot(x, y) + tx(x + (t === "A" ? -8 : t === "D" ? 8 : 0), y + (y > 60 ? 14 : -6), t)).join("") + tx(36, 60, hoi ? "m" : m + " km", "end") + tx(120, 24, k + " km") + tx(212, 60, hoi ? "?" : "n", "start"));
    return hoi ? { t: "num", q: `Quãng đường ABCD dài ${T} km gồm ba đoạn như hình. Đoạn AB dài m km, BC dài ${k} km. Với m = ${m}, đoạn CD dài bao nhiêu ki-lô-mét?`, a: n, c: `${T}-${m}-${k}`, fig, gy: "Lấy cả quãng đường trừ đi hai đoạn đã biết.",
      lg: LG("Cả quãng đường = AB + BC + CD.", [S(`AB + BC = ${M(m + " + " + k + " = " + (m + k))}.`, "Cộng các đoạn đã biết.", "Thay m.", [`${M(m + " + " + k + " = " + (m + k))}`]), S(`CD = ${M(T + " - " + (m + k) + " = " + n)}.`, "Một đoạn = cả quãng đường − các đoạn còn lại.", "Trừ.", [`${n} km`])], `Đoạn CD dài ${n} km.`) }
      : { t: "num", q: `Quãng đường ABCD gồm ba đoạn như hình: AB = ${m} km, BC = ${k} km, CD = n km. Tính độ dài quãng đường ABCD với n = ${n} (đơn vị km).`, a: T, c: `${m}+${k}+${n}`, fig, gy: "Cộng độ dài ba đoạn.",
        lg: LG("Biểu thức m + 6 + n kiểu SGK: cộng ba đoạn.", [S(`${M(m + " + " + k + " + " + n + " = " + T)}.`, "Độ dài đường gấp khúc = tổng độ dài các đoạn.", "Thay n rồi cộng.", [`${M(m + " + " + k + " = " + (m + k))}`, `${M((m + k) + " + " + n + " = " + T)}`])], `Quãng đường dài ${T} km.`) };
  });
  add(0, 8, B4, "Giá trị lớn nhất của biểu thức K : (s − m)", r => {
    const s = R(r, 3, 6), ms = [], K0 = [12, 24, 36, 48, 60, 72][R(r, 0, 5)]; for (let m = 0; m < s; m++) if (K0 % (s - m) === 0) ms.push(m); const pick = SH(r, ms).slice(0, 3).sort((a, b) => a - b); const vals = pick.map(m => K0 / (s - m)), v = Math.max(...vals);
    return { t: "num", q: `Tính giá trị của biểu thức ${M(K0 + " : (" + s + " - m)")} với m lần lượt bằng ${pick.join("; ")}. Giá trị **lớn nhất** tìm được là bao nhiêu?`, a: v, c: `max(${K0}//(${s}-m) for m in [${pick.join(",")}])`, gy: "Số chia càng bé thì thương càng lớn.",
      lg: LG("Tính lần lượt từng giá trị rồi so sánh.", [S(`Các giá trị: ${vals.join("; ")}.`, "Thay m vào, tính trong ngoặc trước rồi chia.", "Thay từng giá trị của m.", pick.map((m, i) => `m = ${m}: ${M(K0 + " : (" + s + " - " + m + ") = " + K0 + " : " + (s - m) + " = " + vals[i])}`), "Mẹo nhớ: cùng số bị chia, số chia bé hơn thì thương lớn hơn.")], `Giá trị lớn nhất là ${v}.`) };
  });
  /* ---------- CẢNH GIỚI 9 – ĐỘ KIẾP ---------- */
  add(0, 9, B5, "Ba bước tính: gấp lần và nhiều hơn", r => {
    const s = R(r, 6, 20), k = R(r, 2, 4), d = R(r, 5, 25), v = s + s * k + (s * k + d);
    return { t: "num", q: `Vườn nhà Mai có ${s} cây sầu riêng, số cây bưởi gấp ${k} lần số cây sầu riêng, số cây xoài nhiều hơn số cây bưởi ${d} cây. Hỏi vườn có tất cả bao nhiêu cây sầu riêng, bưởi và xoài?`, a: v, c: `${s}+${s}*${k}+(${s}*${k}+${d})`, gy: "Tìm cây bưởi (nhân), cây xoài (cộng), rồi cộng cả ba loại.",
      lg: LG("Ba bước tính theo sơ đồ.", [
        S(`Bưởi: ${M(s + " " + X + " " + k + " = " + s * k)} (cây).`, "Gấp lên nhiều lần thì nhân.", `Gấp ${k} lần số sầu riêng.`, [`${M(s + " " + X + " " + k + " = " + s * k)}`]),
        S(`Xoài: ${M(s * k + " + " + d + " = " + (s * k + d))} (cây).`, "Nhiều hơn thì cộng.", "So với số cây bưởi.", [`${M(s * k + " + " + d + " = " + (s * k + d))}`]),
        S(`Tất cả: ${M(s + " + " + s * k + " + " + (s * k + d) + " = " + v)} (cây).`, "Tìm tổng thì cộng.", "Cộng ba loại cây.", [`${v} cây`])], `Vườn có ${v} cây.`) };
  });
  add(0, 9, B5, "Bài toán khán giả nam, nữ", r => {
    const F = R(r, 3000, 15000), T = 2 * F + R(r, 1000, 30000), v = T - 2 * F;
    return { t: "num", q: `Một trận bóng đá có ${NT(T)} khán giả, trong đó có ${NT(F)} khán giả nữ. Hỏi số khán giả nam nhiều hơn số khán giả nữ bao nhiêu người?`, a: v, c: `(${T}-${F})-${F}`, gy: "Tìm số khán giả nam trước.",
      lg: LG("Hai bước: tìm số nam rồi so sánh với số nữ.", [
        S(`Nam: ${M(N(T) + " - " + N(F) + " = " + N(T - F))} (người).`, "Một phần = tổng − phần kia.", "Lấy tổng số khán giả trừ số nữ.", [`${M(N(T) + " - " + N(F) + " = " + N(T - F))}`]),
        S(`Nhiều hơn: ${M(N(T - F) + " - " + N(F) + " = " + N(v))} (người).`, "Nhiều hơn bao nhiêu: lấy số lớn trừ số bé.", "Trừ.", [`${NT(v)} người`], "Lỗi hay gặp: dừng ở bước 1 (mới tìm được số nam).")], `Nam nhiều hơn nữ ${NT(v)} người.`) };
  });
  add(0, 9, B2, "Ai tiết kiệm được nhiều nhất", r => {
    let vs, ex; do { const k = R(r, 3, 9); ex = [[R(r, 10, 30) * 1000, R(r, 5, 15) * 1000, k], [R(r, 3, 9) * 1000, R(r, 20, 60) * 1000, R(r, 3, 9)], [R(r, 30, 60) * 1000, R(r, 1, 5) * 1000, R(r, 3, 9)]]; vs = [ex[0][0] + ex[0][1] * ex[0][2], ex[1][0] * ex[1][2] + ex[1][1], ex[2][0] + ex[2][1] * ex[2][2]]; } while (new Set(vs).size < 3);
    const nm = SH(r, ten).slice(0, 3), i = vs.indexOf(Math.max(...vs)), bt = [`${N(ex[0][0])} + ${N(ex[0][1])} ${X} ${ex[0][2]}`, `${N(ex[1][0])} ${X} ${ex[1][2]} + ${N(ex[1][1])}`, `${N(ex[2][0])} + ${N(ex[2][1])} ${X} ${ex[2][2]}`];
    return { t: "mc", q: `Số tiền tiết kiệm (đồng) của ba bạn là giá trị các biểu thức: ${nm[0]}: ${M(bt[0])}; ${nm[1]}: ${M(bt[1])}; ${nm[2]}: ${M(bt[2])}. Bạn nào tiết kiệm được nhiều tiền nhất?`, a: nm[i], d: nm.filter((_, k) => k !== i).concat(["Ba bạn bằng nhau"]),
      gy: "Tính giá trị từng biểu thức (nhân trước, cộng sau).",
      lg: LG("Tính số tiền của mỗi bạn rồi so sánh.", [S(`Lần lượt: ${vs.map(NT).join("; ")} đồng.`, "Trong biểu thức chỉ có cộng và nhân: nhân trước, cộng sau.", "Tính ba biểu thức.", bt.map((b, k) => `${nm[k]}: ${M(b + " = " + N(vs[k]))}`))],
        `${nm[i]} tiết kiệm được nhiều nhất (${NT(vs[i])} đồng).`) };
  });
  add(0, 9, B5, "Bài toán xe chở hàng ba bước", r => {
    const a = R(r, 15, 40) * 100, b = R(r, 2, 15) * 100, c = R(r, 3, 20) * 100, v = a + (a + b) + (a + b - c);
    return { t: "num", q: `Xe thứ nhất chở ${NT(a)} kg gạo, xe thứ hai chở nhiều hơn xe thứ nhất ${b} kg, xe thứ ba chở ít hơn xe thứ hai ${c} kg. Cả ba xe chở được bao nhiêu ki-lô-gam gạo?`, a: v, c: `${a}+(${a}+${b})+(${a}+${b}-${c})`, gy: "Tìm xe thứ hai, xe thứ ba, rồi cộng.",
      lg: LG("Ba bước tính.", [S(`Xe hai: ${M(N(a) + " + " + b + " = " + N(a + b))} (kg).`, "Nhiều hơn thì cộng.", "Cộng.", [`${M(N(a) + " + " + b + " = " + N(a + b))}`]), S(`Xe ba: ${M(N(a + b) + " - " + c + " = " + N(a + b - c))} (kg).`, "Ít hơn thì trừ.", "So với xe thứ hai.", [`${M(N(a + b) + " - " + c + " = " + N(a + b - c))}`]),
        S(`Cả ba: ${M(N(a) + " + " + N(a + b) + " + " + N(a + b - c) + " = " + N(v))} (kg).`, "Tổng thì cộng.", "Cộng ba xe.", [`${NT(v)} kg`])], `Cả ba xe chở ${NT(v)} kg gạo.`) };
  });
  /* ---------- CẢNH GIỚI 10 – PHI THĂNG (vận dụng cao) ---------- */
  add(0, 10, B3, "Đếm số chẵn lập được từ các chữ số", r => {
    const le = r() < 0.4; let ds, v; do { ds = SH(r, [0, 1, 2, 3, 4, 5, 6, 7, 8, 9]).slice(0, 4); if (r() < 0.6 && !ds.includes(0)) ds[0] = 0; v = perms(ds, 4).filter(p => p[0] !== 0 && p[3] % 2 === (le ? 1 : 0)).length; } while (v === 0);
    return { t: "num", q: `Từ bốn chữ số ${ds.join("; ")} lập được bao nhiêu số ${le ? "lẻ" : "chẵn"} có bốn chữ số khác nhau?`, a: v, c: `len([p for p in __import__('itertools').permutations('${ds.join("")}') if p[0]!='0' and int(p[3])%2==${le ? 1 : 0}])`,
      gy: `Chọn chữ số hàng đơn vị trước (phải ${le ? "lẻ" : "chẵn"}), rồi chọn hàng nghìn (khác 0), hàng trăm, hàng chục.`,
      lg: LG("Đếm theo từng trường hợp của chữ số hàng đơn vị.", [
        S(`Hàng đơn vị có thể là: ${ds.filter(x => x % 2 === (le ? 1 : 0)).join("; ")}.`, `Số ${le ? "lẻ" : "chẵn"} có chữ số tận cùng ${le ? "lẻ" : "chẵn"}.`, "Liệt kê các chữ số đặt được ở cuối.", [`Có ${ds.filter(x => x % 2 === (le ? 1 : 0)).length} cách chọn chữ số cuối.`]),
        S(`Đếm từng trường hợp, cộng lại được ${v} số.`, "Với mỗi chữ số cuối: hàng nghìn chọn trong các chữ số còn lại khác 0, sau đó hàng trăm, hàng chục.", "Nhân số cách chọn của từng hàng, rồi cộng các trường hợp.",
          ds.filter(x => x % 2 === (le ? 1 : 0)).map(u => { const con = ds.filter(x => x !== u), dau = con.filter(x => x !== 0).length; return `Tận cùng ${u}: hàng nghìn có ${dau} cách, hàng trăm 2 cách, hàng chục 1 cách → ${M(dau + " " + X + " 2 " + X + " 1 = " + dau * 2)} số.`; }),
          "Lỗi hay gặp: cho chữ số 0 đứng đầu.")], `Lập được ${v} số.`) };
  });
  add(0, 10, B3, "Tổng dãy số chẵn (lẻ) liên tiếp", r => {
    const f = R(r, 1, 40), n = R(r, 10, 60), l = f + 2 * (n - 1), v = (f + l) * n / 2, loai = f % 2 ? "lẻ" : "chẵn";
    return { t: "num", q: `Tính tổng các số ${loai} liên tiếp: ${M(f + " + " + (f + 2) + " + " + (f + 4) + " + \\dots + " + l)}`, a: v, c: `sum(range(${f},${l + 1},2))`, gy: "Ghép số đầu với số cuối thành từng cặp có tổng bằng nhau.",
      lg: LG("Ghép cặp (đầu + cuối) – cách tính tổng dãy số cách đều.", [
        S(`Dãy có ${n} số.`, "Số các số = (số cuối − số đầu) : khoảng cách + 1.", "Khoảng cách giữa hai số liên tiếp là 2.", [`${M("(" + l + " - " + f + ") : 2 + 1 = " + n)}`]),
        S(`Tổng: ${M("(" + f + " + " + l + ") " + X + " " + n + " : 2 = " + N(v))}.`, "Tổng = (số đầu + số cuối) × số các số : 2.", "Thay số vào công thức.", [`${M(f + " + " + l + " = " + (f + l))}`, `${M((f + l) + " " + X + " " + n + " = " + N((f + l) * n))}`, `${M(N((f + l) * n) + " : 2 = " + N(v))}`], "Kiểm tra lại: mỗi cặp (đầu + cuối), (số thứ hai + số kế cuối)… đều có cùng tổng.")],
        `Tổng bằng ${NT(v)}.`) };
  });
  add(0, 10, B1, "Đánh số trang sách", r => {
    const Np = R(r, 100, 999), v = 9 + 90 * 2 + (Np - 99) * 3;
    return { t: "num", q: `Để đánh số trang một cuốn sách dày ${Np} trang (bắt đầu từ trang 1) cần dùng tất cả bao nhiêu chữ số?`, a: v, c: `len(''.join(str(i) for i in range(1,${Np + 1})))`, gy: "Chia thành ba nhóm: trang có 1 chữ số, 2 chữ số, 3 chữ số.",
      lg: LG("Đếm chữ số theo nhóm trang.", [
        S("Trang 1 → 9: 9 chữ số.", "Số có một chữ số từ 1 đến 9: 9 số.", "Mỗi số dùng 1 chữ số.", [`${M("9 " + X + " 1 = 9")}`]),
        S(`Trang 10 → 99: ${M("90 " + X + " 2 = 180")} chữ số.`, "Từ 10 đến 99 có 90 số, mỗi số 2 chữ số.", "Nhân.", [`${M("99 - 10 + 1 = 90")}`, `${M("90 " + X + " 2 = 180")}`]),
        S(`Trang 100 → ${Np}: ${M((Np - 99) + " " + X + " 3 = " + (Np - 99) * 3)} chữ số.`, `Từ 100 đến ${Np} có ${Np - 99} số, mỗi số 3 chữ số.`, "Nhân.", [`${M(Np + " - 100 + 1 = " + (Np - 99))}`, `${M((Np - 99) + " " + X + " 3 = " + (Np - 99) * 3)}`]),
        S(`Tổng: ${M("9 + 180 + " + (Np - 99) * 3 + " = " + N(v))}.`, "Cộng ba nhóm.", "Cộng.", [`${NT(v)} chữ số`])], `Cần ${NT(v)} chữ số.`) };
  });
  add(0, 10, B3, "Ba số chẵn liên tiếp biết tổng", r => {
    const mid = R(r, 10, 2000) * 2, S3 = mid * 3, hoi = P(r, ["lớn nhất", "bé nhất"]), v = hoi === "lớn nhất" ? mid + 2 : mid - 2;
    return { t: "num", q: `Tổng của ba số chẵn liên tiếp là ${NT(S3)}. Tìm số ${hoi} trong ba số đó.`, a: v, c: `${S3}//3${hoi === "lớn nhất" ? "+2" : "-2"}`, gy: "Số ở giữa bằng tổng chia 3; hai số chẵn liên tiếp hơn kém nhau 2.",
      lg: LG("Ba số chẵn liên tiếp: số giữa − 2, số giữa, số giữa + 2; tổng gấp 3 lần số ở giữa.", [
        S(`Số ở giữa: ${M(N(S3) + " : 3 = " + N(mid))}.`, "Ba số chẵn liên tiếp cách đều nhau 2 đơn vị nên tổng = số giữa × 3.", "Chia tổng cho 3.", [`${M(N(S3) + " : 3 = " + N(mid))}`], `Kiểm tra lại: ${M(N(mid - 2) + " + " + N(mid) + " + " + N(mid + 2) + " = " + N(S3))}.`),
        S(`Số ${hoi}: ${M(N(mid) + (hoi === "lớn nhất" ? " + 2 = " : " - 2 = ") + N(v))}.`, "Hai số chẵn liên tiếp hơn kém nhau 2.", (hoi === "lớn nhất" ? "Cộng" : "Trừ") + " 2.", [`${NT(v)}`])], `Số ${hoi} là ${NT(v)}.`) };
  });
  /* ======================= ĐĂNG KÝ VÀO GAME ======================= */
  const LOP = "4";
  const TEN_CD = ["Chủ đề 1. Ôn tập và bổ sung", "Chủ đề 2. Góc và đơn vị đo góc", "Chủ đề 3. Số có nhiều chữ số", "Chủ đề 4. Một số đơn vị đo đại lượng",
    "Chủ đề 5. Phép cộng và phép trừ", "Chủ đề 6. Đường thẳng vuông góc. Đường thẳng song song", "Chủ đề 7. Ôn tập học kì 1", "Chủ đề 8. Phép nhân và phép chia",
    "Chủ đề 9. Làm quen với yếu tố thống kê, xác suất", "Chủ đề 10. Phân số", "Chủ đề 11. Phép cộng, phép trừ phân số", "Chủ đề 12. Phép nhân, phép chia phân số", "Chủ đề 13. Ôn tập cuối năm"];
  const BAO = {
    0: ["Số có năm chữ số: hàng **chục nghìn – nghìn – trăm – chục – đơn vị**; giá trị chữ số = chữ số × giá trị hàng",
      "**Số chẵn** tận cùng 0, 2, 4, 6, 8; **số lẻ** tận cùng 1, 3, 5, 7, 9; hai số chẵn (lẻ) liên tiếp hơn kém nhau 2",
      "Thứ tự tính: **trong ngoặc trước**; nhân, chia trước; cộng, trừ sau",
      "Chu vi: hình vuông $P = a \\times 4$; hình chữ nhật $P = (a + b) \\times 2$; tam giác $P = a + b + c$",
      "Bài toán ba bước: tìm từng phần trung gian (nhiều hơn → cộng, ít hơn → trừ, gấp → nhân) rồi mới tìm kết quả"]
  };
  const MUC = lv => lv <= 3 ? "NB" : lv <= 6 ? "TH" : lv <= 9 ? "VD" : "VDC";
  const G = window.GAME_DE = window.GAME_DE || {};
  G[LOP] = G[LOP] || {};
  const dem = {};
  MAU.forEach(m => {
    dem[m.c] = (dem[m.c] || 0) + 1;
    m.id = LOP + "." + (m.c + 1) + "." + String(dem[m.c]).padStart(3, "0");
    m.g = r => { let q = m.f(r), k = 0; while (!q && k++ < 20) q = m.f(r); delete q.c; q.tag = { lop: LOP, chuong: TEN_CD[m.c], bai: m.bai, dang: m.dang, muc: MUC(m.lv), canh_gioi: m.lv, mau: m.id }; return q; };
    const ch = G[LOP][m.c] || (G[LOP][m.c] = { ten: TEN_CD[m.c].replace(/^Chủ đề \d+\. /, ""), lv: Array.from({ length: 10 }, () => []), bao: BAO[m.c] || [] });
    ch.lv[m.lv - 1].push(m.g);
  });
  // bí cảnh ôn tập: trộn câu của các chủ đề đã có (chỉ mở khi đủ các chủ đề nguồn)
  [[6, [0, 1, 2, 3, 4, 5], "Ôn tập học kì 1"], [12, [0, 1, 2, 3, 4, 5, 7, 8, 9, 10, 11], "Ôn tập cuối năm"]].forEach(([c, src, ten]) => {
    if (!src.every(s => G[LOP][s])) return;
    G[LOP][c] = { ten, lv: Array.from({ length: 10 }, (_, i) => src.flatMap(s => G[LOP][s].lv[i])), bao: src.flatMap(s => (G[LOP][s].bao || []).slice(0, 1)).slice(0, 5) };
  });
  window.VGTT_L4 = MAU;   // dùng cho kiểm định / xuất tài liệu
})();
