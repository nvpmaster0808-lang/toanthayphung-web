/* =====================================================================
   ma-tran-up.js – Bản 340 → 344 (11/12/2026): TẢI LÊN MA TRẬN + BẢN ĐẶC TẢ → BẢNG KIỂM TỪNG DÒNG → SOẠN ĐỀ ĐÚNG THEO ĐÓ
   • Thầy cô tải file Word (.docx), Excel (.xlsx), CSV – hoặc copy bảng trong Word / Excel / Google Sheets rồi dán.
   • App tự đọc: khối lớp, tên đề, thời gian, các dòng chương/bài, số câu từng hình thức (Nhiều lựa chọn, Đúng – Sai,
     Trả lời ngắn, Tự luận) × mức độ (Biết/NB, Hiểu/TH, Vận dụng/VD, VDC), và "Yêu cầu cần đạt" của bản đặc tả.
   • Mỗi dòng được ghép với bài SGK Kết nối tri thức (thầy cô sửa được) → điền thẳng vào ma trận bước 4 → bấm soạn đề.
   • Khi bốc câu, app ưu tiên câu khớp từng yêu cầu cần đạt (mỗi yêu cầu một câu, lần lượt); bản đặc tả trong file
     xuất dùng đúng yêu cầu cần đạt của thầy cô.
   Chạy hoàn toàn trên máy, không gọi AI, không tốn lượt Claude.
   ===================================================================== */
(function (G) {
  'use strict';
  const LVN = { NB: 'Nhận biết', TH: 'Thông hiểu', VD: 'Vận dụng', VDC: 'Vận dụng cao' };
  const LOAIS = ['TN', 'DS', 'TLN', 'TL'], MUCS = ['NB', 'TH', 'VD', 'VDC'];
  const zz = () => ({ NB: 0, TH: 0, VD: 0, VDC: 0 });
  const zc = () => ({ TN: zz(), DS: zz(), TLN: zz(), TL: zz() });
  const $A = new Proxy({}, { get: (t, k) => (G.__mtx || {})[k] });   // cổng app.js (XS, KHO, setLop, rowsOf…)
  const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
  const kd = s => String(s ?? '').replace(/[đĐ]/g, 'd').normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim().replace(/\bky\b/g, 'ki');
  const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const K = s => kd(s);
  const noAcc = s => String(s ?? '').replace(/[đĐ]/g, 'd').normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase();

  /* ---------------- 1. ĐỌC BẢNG TỪ FILE ---------------- */
  // Ô lưới: { t: chữ, o: true nếu là ô gốc (không phải bản chép do gộp ô) }
  function gridFill(rows) {   // rows: [[{t, cs, rs}]] kiểu HTML (rowspan/colspan)
    const g = [];
    rows.forEach((r, ri) => {
      g[ri] = g[ri] || []; let c = 0;
      r.forEach(cell => {
        while (g[ri][c]) c++;
        const cs = Math.max(1, cell.cs || 1), rs = Math.max(1, cell.rs || 1);
        for (let i = 0; i < rs; i++) for (let j = 0; j < cs; j++) { g[ri + i] = g[ri + i] || []; g[ri + i][c + j] = { t: cell.t, o: i === 0 && j === 0 }; }
        c += cs;
      });
    });
    const w = Math.max(0, ...g.map(r => r.length));
    return g.map(r => Array.from({ length: w }, (_, i) => r[i] || { t: '', o: true }));
  }
  const NSW = 'http://schemas.openxmlformats.org/wordprocessingml/2006/main';
  const wv = (el, a) => el && (el.getAttributeNS(NSW, a) || el.getAttribute('w:' + a));
  const kids = (el, n) => [...el.childNodes].filter(x => x.nodeName === n);
  function docxText(el) {     // chữ trong 1 ô / đoạn Word, công thức → $LaTeX$
    let s = '';
    const walk = n => {
      for (const c of n.childNodes) {
        const nm = c.nodeName;
        if (nm === 'm:oMath') { let t = ''; try { t = G.DOCUP_CORE ? G.DOCUP_CORE.omml2tex(c) : c.textContent; } catch (e) { t = c.textContent; } s += '$' + t + '$'; continue; }
        if (nm === 'w:t') s += c.textContent;
        else if (nm === 'w:tab') s += ' ';
        else if (nm === 'w:br' || nm === 'w:cr') s += '\n';
        else if (nm === 'w:tbl') continue;          // bảng lồng: đọc riêng
        else if (c.childNodes && c.childNodes.length) walk(c);
        if (nm === 'w:p') s += '\n';
      }
    };
    walk(el); return s.replace(/[ \t ]+/g, ' ').replace(/ *\n */g, '\n').replace(/\n{2,}/g, '\n').trim();
  }
  async function readDocx(buf) {
    const zip = await JSZip.loadAsync(buf), x = await zip.file('word/document.xml').async('string');
    const doc = new DOMParser().parseFromString(x, 'application/xml'), tables = [];
    const all = [...doc.getElementsByTagName('w:tbl')];
    for (const tb of all) {
      const rows = [], vm = [];       // vm[col] = ô gốc đang gộp dọc
      kids(tb, 'w:tr').forEach((tr, ri) => {
        const r = []; let col = 0;
        kids(tr, 'w:tc').forEach(tc => {
          const pr = kids(tc, 'w:tcPr')[0], gs = pr && kids(pr, 'w:gridSpan')[0], vme = pr && kids(pr, 'w:vMerge')[0];
          const cs = gs ? Math.max(1, +wv(gs, 'val') || 1) : 1, v = vme ? (wv(vme, 'val') || 'continue') : null;
          if (v === 'continue' && vm[col]) { vm[col].rs++; r.push(null); }
          else { const cell = { t: docxText(tc), cs, rs: 1 }; r.push(cell); for (let j = 0; j < cs; j++) vm[col + j] = v === 'restart' ? cell : null; }
          col += cs;
        });
        rows.push(r);
      });
      // ô "continue" đã cộng vào rowspan của ô gốc → bỏ khỏi hàng
      tables.push(gridFill(rows.map(r => r.filter(Boolean))));
    }
    const body = doc.getElementsByTagName('w:body')[0];
    const text = body ? [...body.getElementsByTagName('w:p')].map(p => docxText(p)).join('\n') : '';
    return { tables, text };
  }
  async function readXlsx(buf) {
    const zip = await JSZip.loadAsync(buf), P = s => new DOMParser().parseFromString(s, 'application/xml');
    const ssF = zip.file('xl/sharedStrings.xml'), SS = ssF ? [...P(await ssF.async('string')).getElementsByTagName('si')].map(si => [...si.getElementsByTagName('t')].map(t => t.textContent).join('')) : [];
    const sheets = Object.keys(zip.files).filter(n => /^xl\/worksheets\/sheet\d+\.xml$/.test(n)).sort((a, b) => parseInt(a.match(/\d+/)) - parseInt(b.match(/\d+/)));
    const colN = s => [...s].reduce((a, ch) => a * 26 + ch.charCodeAt(0) - 64, 0) - 1;
    const tables = []; let text = '';
    for (const sn of sheets) {
      const d = P(await zip.file(sn).async('string')), g = [];
      for (const c of d.getElementsByTagName('c')) {
        const ref = c.getAttribute('r') || '', m = ref.match(/^([A-Z]+)(\d+)$/); if (!m) continue;
        const t = c.getAttribute('t'), v = c.getElementsByTagName('v')[0];
        let s = t === 's' ? (SS[+(v && v.textContent)] || '') : t === 'inlineStr' ? [...c.getElementsByTagName('t')].map(x => x.textContent).join('') : (v ? v.textContent : '');
        if (/^\d+\.\d{6,}$/.test(s)) s = String(Math.round(+s * 100) / 100);
        const r = +m[2] - 1, ci = colN(m[1]); g[r] = g[r] || []; g[r][ci] = { t: String(s).trim(), o: true };
      }
      for (const mc of d.getElementsByTagName('mergeCell')) {
        const [a, b] = (mc.getAttribute('ref') || '').split(':'); if (!a || !b) continue;
        const A = a.match(/^([A-Z]+)(\d+)$/), B = b.match(/^([A-Z]+)(\d+)$/); if (!A || !B) continue;
        const r0 = +A[2] - 1, r1 = +B[2] - 1, c0 = colN(A[1]), c1 = colN(B[1]), src = (g[r0] && g[r0][c0]) || { t: '' };
        for (let r = r0; r <= r1; r++) for (let c = c0; c <= c1; c++) if (r !== r0 || c !== c0) { g[r] = g[r] || []; g[r][c] = { t: src.t, o: false }; }
      }
      const w = Math.max(0, ...g.filter(Boolean).map(r => r.length));
      const grid = []; for (let r = 0; r < g.length; r++) grid.push(Array.from({ length: w }, (_, i) => (g[r] && g[r][i]) || { t: '', o: true }));
      tables.push(grid); text += grid.slice(0, 6).map(r => r.map(c => c.t).join(' ')).join('\n') + '\n';
    }
    return { tables, text };
  }
  function readHtml(html) {
    const d = new DOMParser().parseFromString(html, 'text/html'), tables = [];
    const cellText = td => { const c = td.cloneNode(true); c.querySelectorAll('br').forEach(b => b.replaceWith('\n')); c.querySelectorAll('p,div,li').forEach(p => p.append('\n')); return c.textContent.replace(/[ \t ]+/g, ' ').replace(/ *\n */g, '\n').replace(/\n{2,}/g, '\n').trim(); };
    d.querySelectorAll('table').forEach(tb => {
      const rows = [...tb.rows].filter(tr => tr.closest('table') === tb).map(tr => [...tr.cells].map(td => ({ t: cellText(td), cs: td.colSpan || 1, rs: td.rowSpan || 1 })));
      tables.push(gridFill(rows));
    });
    const text = [...d.body.querySelectorAll('p,h1,h2,h3,h4,div')].filter(x => !x.closest('table')).map(x => x.textContent).join('\n');
    return { tables, text };
  }
  function readCsv(s) {
    const sep = s.includes('\t') ? '\t' : (s.match(/;/g) || []).length > (s.match(/,/g) || []).length ? ';' : ',';
    const rows = []; let cur = [''], q = false;
    for (let i = 0; i < s.length; i++) {
      const ch = s[i];
      if (q) { if (ch === '"' && s[i + 1] === '"') { cur[cur.length - 1] += '"'; i++; } else if (ch === '"') q = false; else cur[cur.length - 1] += ch; }
      else if (ch === '"') q = true; else if (ch === sep) cur.push(''); else if (ch === '\n') { rows.push(cur); cur = ['']; } else if (ch !== '\r') cur[cur.length - 1] += ch;
    }
    if (cur.length > 1 || cur[0]) rows.push(cur);
    return { tables: [gridFill(rows.map(r => r.map(t => ({ t: t.trim() }))))], text: '' };
  }

  /* Bản 341: PDF / ảnh chụp → từng trang thành ảnh → máy chủ nhờ Gemini chép mọi bảng thành HTML (giữ ô gộp)
     → ghép bảng bị ngắt trang → đọc như bảng dán. .doc / .xls → Google Drive đổi sang .docx / .xlsx → đọc trực tiếp. */
  const TK_MSG = 'Đọc ma trận từ PDF / ảnh chụp bằng AI dành cho tài khoản thành viên App (kể cả dùng thử 1 tuần miễn phí) – thầy cô bấm Đăng nhập hoặc Đăng ký rồi tải lại nhé. File Word / Excel thì đọc được ngay, không cần đăng nhập.';
  async function driveDoi(f, ra) {
    if (!$A.tlTk()) throw new Error(TK_MSG.replace('PDF / ảnh chụp bằng AI', 'file Word / Excel đời cũ'));
    const ab = await f.arrayBuffer(); if (ab.byteLength > 20 * 1048576) throw new Error('file quá lớn (trên 20 MB).');
    const j = await $A.upPost({ a: 'chuyen_pdf', ra, ten: f.name, f: $A.upB64(new Uint8Array(ab)) });
    if (!j || !j.ok || j.ra !== ra) throw new Error((j && j.loi) || 'Google Drive chưa đổi được file này.');
    return Uint8Array.from(atob(j.pdf), ch => ch.charCodeAt(0)).buffer;
  }
  async function aiRead(fl, st) {
    if (!$A.tlTk()) throw new Error(TK_MSG);
    const pages = [];
    for (const f of fl) {
      if (/\.pdf$/i.test(f.name) || f.type === 'application/pdf') pages.push(...await $A.upPdfTrang(await f.arrayBuffer(), t => st(`${esc(f.name)}: ${t}`)));
      else { st(`Đang mở ảnh ${esc(f.name)}…`); pages.push(await $A.upAnhFile(f)); }
    }
    if (!pages.length) throw new Error('Không có trang nào để đọc.');
    if (pages.length > 20) throw new Error('File ma trận + đặc tả dài hơn 20 trang – thầy cô tách bớt nhé.');
    const KQ = new Array(pages.length), hang = pages.map((_, i) => i), t0 = Date.now(); let xong = 0, dung = null;
    const tien = () => st(`🤖 AI đang đọc bảng ma trận / đặc tả · xong <b>${xong}/${pages.length}</b> trang${xong ? ` · còn khoảng ${Math.ceil((Date.now() - t0) / xong * (pages.length - xong) / 1000)} giây` : ''}…`);
    const doc1 = async i => {
      const anh = pages[i].toDataURL('image/jpeg', .9); let j = null;
      for (let lan = 0; lan < 5 && !(j && j.ok) && !dung; lan++) {
        try { j = await $A.upPost({ a: 'ai_doc', kieu: 'mt', anh, trang: i + 1, tong: pages.length, ten: fl[0].name }); } catch (e) { j = { ok: false, loi: 'Mạng chậm' }; }
        if (j && j.ok) break;
        if (j && (j.het || j.hetNgay || /hôm nay/.test(j.loi || ''))) { dung = j; break; }
        await new Promise(r => setTimeout(r, (j && j.quaTai ? 4000 : 1500) * (lan + 1)));
      }
      if (dung) throw new Error(dung.loi || 'Đã hết lượt đọc hôm nay.');
      if (!j || !j.ok) throw new Error(`Trang ${i + 1}: ${(j && j.loi) || 'AI chưa đọc được'}`);
      KQ[i] = j.kq || {}; xong++; tien();
    };
    tien();
    await Promise.all(Array.from({ length: Math.min(3, pages.length) }, async () => { while (hang.length) { const i = hang.shift(); try { await doc1(i); } catch (e) { hang.length = 0; throw e; } } }));
    // ghép: bảng "tiep" (phần tiếp ở trang sau) nối hàng vào bảng cuối của trang trước
    const P = new DOMParser(), tabs = []; let text = '';
    KQ.forEach(o => {
      text += String(o.van_ban || '') + '\n' + (o.lop ? 'Lớp ' + String(o.lop).replace(/\D/g, '') + '\n' : '');
      (Array.isArray(o.bang) ? o.bang : []).forEach(b => {
        const h = typeof b === 'string' ? b : String((b && b.html) || ''), tb = P.parseFromString(h, 'text/html').querySelector('table'); if (!tb) return;
        const last = tabs[tabs.length - 1];
        if (b && b.tiep && last) { const body = last.tBodies[0] || last; [...tb.rows].forEach(tr => body.appendChild(last.ownerDocument.importNode(tr, true))); }
        else tabs.push(tb);
      });
    });
    const r = readHtml(tabs.map(t => t.outerHTML).join('\n')); r.text = text + '\n' + r.text; return r;
  }

  /* ---------------- 2. NHẬN DIỆN BẢNG MA TRẬN / ĐẶC TẢ ----------------
     Bản 344 (11/12/2026) – viết lại sau khi chạy thử phiếu "Ma trận + đặc tả CK1 Toán 12 – THPT Chế Lan Viên":
     • Tiêu đề cột kiểu "DT1 / DT2 / DT3" (Dạng thức), "Phần I / II / III" → TN / Đúng–sai / Trả lời ngắn (/ Tự luận).
     • Ô ghi SỐ THỨ TỰ câu ("1,2" · "9" · "1a,1b" · "C1" · "Câu 3,6") ≠ ô ghi SỐ LƯỢNG ("2") – tự nhận theo cả bảng,
       đối chiếu hàng "Tổng" nếu có (vd ô "9" ở cột Hiểu là câu 9, không phải 9 câu).
     • Ý đúng – sai gom theo SỐ CÂU qua mọi dòng (câu 1: ý a,b bài Đơn điệu + ý c,d bài GTLN = 1 câu, không phải 2).
     • Cột "Mức độ kiểm tra, đánh giá" / "Yêu cầu cần đạt" = yêu cầu cần đạt; bản đặc tả KHÔNG bị đếm thành ma trận thứ hai.
     • Ô yêu cầu cần đạt bị ngắt trang / gộp nhiều dòng → nối lại đúng dòng; đề mục "Thông hiểu" thiếu dấu ":" vẫn nhận. */
  function lvOf(t) {
    const s = K(t).replace(/\b(muc|cap do|muc do)\b/g, '').trim();
    if (/^(van dung cao|vdc)$/.test(s)) return 'VDC';
    if (/^(van dung|vd|v)$/.test(s)) return 'VD';
    if (/^(nhan biet|biet|nb|b)$/.test(s)) return 'NB';
    if (/^(thong hieu|hieu|th|h)$/.test(s)) return 'TH';
    return null;
  }
  function typeOf(h) {           // chữ tiêu đề phía trên cột (đã bỏ dấu)
    const typed = /dung sai|tra loi ngan|tu luan|lua chon|trac nghiem|\bdt\s*\d|\bdt\s*i|dang thuc|\bphan\s*(\d|i)/.test(h);
    if (/\btong\b|\bti le\b|\bty le\b|\bdiem\b/.test(h) && !typed) return 'SKIP';
    if (/\btong\b/.test(h)) return 'SKIP';
    if (/dung sai|\bds\b|dang thuc\s*(2|ii)\b|\bdt\s*(2|ii)\b|\bphan\s*(2|ii)\b/.test(h)) return 'DS';
    if (/tra loi ngan|\btln\b|\btlngan\b|dang thuc\s*(3|iii)\b|\bdt\s*(3|iii)\b|\bphan\s*(3|iii)\b/.test(h)) return 'TLN';
    if (/tu luan|dang thuc\s*(4|iv)\b|\bdt\s*(4|iv)\b|\bphan\s*(4|iv)\b/.test(h) && !/tnkq/.test(h)) return 'TL';
    if (/nhieu lua chon|lua chon|nhieu phuong an|trac nghiem|tnkq|\bnlc\b|\btn\b|dang thuc\s*(1|i)\b|\bdt\s*(1|i)\b|\bphan\s*(1|i)\b/.test(h)) return 'TN';
    return null;
  }
  const TIET = /\(\s*(\d+)\s*tiết\s*\)|\b(\d+)\s*tiết\b/i;
  const ndSach = s => String(s || '').replace(/\(\s*\d+\s*tiết\s*\)/gi, ' ').replace(/\s+/g, ' ').trim();
  // Đọc 1 ô số câu → [{p: tiền tố (cau|tn|ds|tln|tl|''), n: số, y: 'a'…'d' | ''}] (null nếu ô trống / ô điểm, tỉ lệ)
  function cellTok(t) {
    const o0 = String(t || '');
    let s = noAcc(o0).replace(/\([^)]*\)/g, ' ').replace(/\[[^\]]*\]/g, ' ');
    if (!s.trim() || !/\d/.test(s)) return null;
    if (/%|diem/.test(s) || /\d\s*đ/i.test(o0.replace(/\([^)]*\)/g, ''))) return null;
    if (/^\s*\d*\.\d+\s*$/.test(s) || /^\s*0?[.,]\d+\s*$/.test(s)) return null;     // 7.5 · 0,25: điểm, không phải câu
    const amb = /^\s*\d{1,2}\s*,\s*\d{1,2}\s*$/.test(s);                       // "1,2" = câu 1, 2 hay 1,2 điểm? → quyết theo cả bảng
    s = s.replace(/\n/g, ' | ').replace(/\b(cau|c|tn|ds|tln|tl)\s*(?=\d)/g, '$1 ')
      .replace(/(\d+)\s*(?:-|–|den|→|->)\s*(?:cau|c)?\s*(\d+)\b(?![a-d])/g, (a, x, z) => { const o = []; for (let i = +x; i <= Math.min(+z, +x + 40); i++) o.push(i); return o.join(' , '); })
      .replace(/[;,+&/]/g, ' , ');
    const out = []; let p = '', lastN = null;
    for (const x of s.split(/\s+/)) {
      if (!x || x === ',') continue;
      if (x === '|') { p = ''; lastN = null; continue; }
      if (/^(cau|c|tn|ds|tln|tl)$/.test(x)) { p = x === 'c' ? 'cau' : x; continue; }
      const m = x.match(/^(\d{1,2})([a-d]*)\.?$/);
      if (m) { const n = +m[1]; if (m[2]) [...m[2]].forEach(y => out.push({ p, n, y })); else out.push({ p, n, y: '' }); lastN = n; continue; }
      if (/^[a-d]{1,4}$/.test(x) && lastN != null) { [...x].forEach(y => out.push({ p, n: lastN, y })); continue; }
    }
    if (amb) out.amb = true;
    return out.length ? out : null;
  }
  // tương thích bản cũ (dán CSV…): số câu của 1 ô
  function cntOf(t) { const tk = cellTok(t); if (!tk) return null; if (tk.length === 1 && !tk[0].y && !tk[0].p) return { n: tk[0].n, y: 0, lab: false }; const y = tk.filter(x => x.y).length; return { n: new Set(tk.map(x => x.n)).size, y, lab: true }; }
  const PFX = { tn: 'TN', ds: 'DS', tln: 'TLN', tl: 'TL' };
  function analyze(grid) {
    const H = Math.min(grid.length, 10); let hr = -1, lvCols = [];
    for (let r = 0; r < H; r++) {
      const cs = []; grid[r].forEach((c, i) => { const l = lvOf(c.t); if (l) cs.push([i, l]); });
      const uniq = new Set(cs.map(x => x[1]));
      if (cs.length >= 2 && uniq.size >= 2) { hr = r; lvCols = cs; }
    }
    let noLv = false;
    if (hr < 0) {   // bảng không có hàng Biết/Hiểu/VD (bản đặc tả chỉ có yêu cầu cần đạt)
      for (let r = 0; r < H && hr < 0; r++) if (grid[r].some(c => /yeu cau can dat|muc do (kiem tra|danh gia)|muc do kien thuc|don vi kien thuc|noi dung/.test(K(c.t)) && K(c.t).length < 80)) hr = r;
      if (hr < 0) return null; lvCols = []; noLv = true;
    }
    // hàng tiêu đề dán từ Excel / CSV mất ô gộp ("Nhiều lựa chọn" chỉ ở ô đầu nhóm) → kéo chữ sang phải cho các cột mức độ
    const lvI = new Set(lvCols.map(x => x[0])), HG = grid.slice(0, hr + 1).map(r => r.map(c => (c || {}).t || ''));
    for (let r = 0; r < hr; r++) for (let i = 1; i < HG[r].length; i++) if (!String(HG[r][i]).trim() && lvI.has(i) && lvI.has(i - 1) && String(HG[r][i - 1]).trim() && !lvOf(HG[r][i - 1])) HG[r][i] = HG[r][i - 1];
    const headTxt = i => { const seen = []; HG.forEach(r => { const t = noAcc(r[i] || '').replace(/[^a-z0-9]+/g, ' ').trim(); if (t && seen[seen.length - 1] !== t) seen.push(t); }); return seen.join(' '); };
    const HR = hr, roleCols = { ch: -1, nd: -1, yc: -1, tt: -1 };
    const w = grid[0] ? grid[0].length : 0, lvSet = new Set(lvCols.map(x => x[0])), ndS = [], ndW = [], chs = [];
    for (let i = 0; i < w; i++) {
      if (lvSet.has(i)) continue; const h = headTxt(i).trim();
      if (/yeu cau can dat|can dat|muc do (kiem tra|danh gia)|kiem tra danh gia|muc do kien thuc|ki nang can kiem tra|mo ta yeu cau|chuan kien thuc|yeu cau ve muc do/.test(h)) { if (roleCols.yc < 0) roleCols.yc = i; }
      else if (/don vi kien thuc|bai hoc|noi dung (cu the|chi tiet)/.test(h)) ndS.push(i);
      else if (/noi dung/.test(h)) ndW.push(i);
      else if (/chuong|chu de|mach kien thuc|mach noi dung/.test(h)) chs.push(i);
      else if (/^(s?tt)\b/.test(h) && roleCols.tt < 0) roleCols.tt = i;
    }
    roleCols.nd = ndS.length ? ndS[0] : ndW.length ? ndW[ndW.length - 1] : -1;
    roleCols.ch = chs.length ? chs[0] : (ndS.length && ndW.length ? ndW[0] : -1);
    if (roleCols.nd < 0) {
      const first = lvCols.length ? Math.min(...lvCols.map(x => x[0])) : w;
      for (let i = first - 1; i >= 0; i--) if (i !== roleCols.yc && i !== roleCols.ch && i !== roleCols.tt) { roleCols.nd = i; break; }
    }
    if (noLv && roleCols.yc < 0) return null;
    const cols = []; lvCols.forEach(([i, l]) => { const t = typeOf(headTxt(i)); if (t === 'SKIP') return; cols.push({ i, l, t: t || '' }); });
    const typedAny = cols.some(c => c.t);
    if (typedAny) for (let j = cols.length - 1; j >= 0; j--) if (!cols[j].t) cols.splice(j, 1);   // bảng có cột ghi rõ hình thức: bỏ cột lạ (tổng…)
    // đọc thô từng hàng
    const raw = [];
    for (let r = HR + 1; r < grid.length; r++) {
      const R = grid[r], lead = K(R.slice(0, Math.max(3, roleCols.nd + 1)).map(c => c.t).join(' '));
      const isTot = /^(tong|cong|tong cong|tong so cau)\b/.test(lead) && !/^tong hop/.test(lead);
      const isRatio = /^(ti le|ty le|so diem|diem|tong so diem|ti le chung|ty le chung|ti le phan tram)\b/.test(lead);
      raw.push({ R, isTot, isRatio, nd: roleCols.nd >= 0 ? R[roleCols.nd].t : '', ndO: roleCols.nd >= 0 ? R[roleCols.nd].o : true,
        ch: roleCols.ch >= 0 ? R[roleCols.ch].t : '', yc: roleCols.yc >= 0 ? R[roleCols.yc].t : '', ycO: roleCols.yc >= 0 ? R[roleCols.yc].o : true,
        cells: cols.map(c => R[c.i].o ? cellTok(R[c.i].t) : null) });
    }
    const data = raw.filter(x => !x.isTot && !x.isRatio), tot = raw.find(x => x.isTot);
    // ô ghi SỐ THỨ TỰ câu hay SỐ LƯỢNG câu?
    let labelMode = data.some(x => x.cells.some(c => c && ((c.length > 1 && !c.amb) || c.some(t => t.y || t.p))));
    if (tot) {
      let okL = 0, okC = 0;
      cols.forEach((c, j) => { const tv = tot.cells[j]; if (!tv || tv.length !== 1 || tv[0].y) return; const T = tv[0].n; let sL = 0, sC = 0;
        data.forEach(x => { const t = x.cells[j]; if (!t) return; sL += t.length; sC += t.length === 1 && !t[0].y && !t[0].p ? t[0].n : t.length; });
        if (sL === T) okL++; if (sC === T) okC++; });
      if (okL > okC) labelMode = true; else if (okC > okL) labelMode = false;
    }
    // cột không ghi hình thức mà trong ô lẫn "1,2" (TN) + "C1a" (ý đúng – sai) + "Câu 5" (trả lời ngắn) → tách theo cách ghi
    const mixed = cols.some((c, j) => !c.t && data.some(x => x.cells[j] && x.cells[j].some(t => t.y)));
    const rows = []; let prev = null;
    data.forEach(x => {
      const items = [];
      x.cells.forEach((tk, j) => { if (!tk || (tk.amb && !labelMode)) return; const col = cols[j];
        tk.forEach(t => {
          let ty = col.t || (t.p && PFX[t.p]) || (t.y ? 'DS' : mixed && t.p === 'cau' ? 'TLN' : 'TN');
          if (t.y) ty = 'DS';
          const isCnt = !labelMode && tk.length === 1 && !t.y && !t.p;
          items.push({ t: ty, l: col.l, n: isCnt ? null : t.n, y: t.y, k: isCnt ? t.n : 1 });
        });
      });
      const nd = ndSach(x.nd), ch = ndSach(x.ch), tm = String(x.nd).match(TIET);
      // hàng tiếp nối (ô bị ngắt trang): không tên bài mới, không số câu → nối yêu cầu cần đạt vào hàng trước
      const cont = prev && !items.length && (!K(nd) || (!x.ndO && K(nd) === K(prev.nd))) ;
      if (cont) { if (x.yc && x.ycO && !prev.yc.includes(x.yc)) prev.yc += '\n' + x.yc; if (tm && !prev.tiet) prev.tiet = +(tm[1] || tm[2]); return; }
      if (!K(nd) && !K(ch)) return;
      if (!items.length && !K(x.yc)) return;
      const r = { ch, nd: nd || ch, tiet: tm ? +(tm[1] || tm[2]) : 0, yc: String(x.yc || '').trim(), ycChung: !x.ycO, items, any: items.length > 0 };
      rows.push(r); prev = r;
    });
    if (!rows.length) return null;
    const totv = tot ? cols.map((c, j) => { const tv = tot.cells[j]; return tv && tv.length === 1 && !tv[0].y ? { t: c.t, l: c.l, T: tv[0].n } : null; }).filter(Boolean) : [];
    return { kind: roleCols.yc >= 0 ? 'dt' : 'mt', cols: cols.map(c => ({ l: c.l, t: c.t })), rows, labelMode, mixed, tot: totv, typed: typedAny };
  }

  /* Yêu cầu cần đạt: tách theo "Nhận biết: … Thông hiểu: … Vận dụng: …", mỗi gạch đầu dòng một yêu cầu.
     carry = đề mục cuối của ô trước (ô bị ngắt trang bắt đầu bằng gạch đầu dòng, không ghi lại "Thông hiểu:") */
  function ycParse(s, carry) {
    const out = []; let cur = null;
    const HEAD = /^\s*[-–•+*]?\s*(nhan biet|biet|thong hieu|hieu|van dung cao|van dung)\s*[:.]\s*/;
    const HEAD0 = /^\s*[-–•+*]?\s*(nhan biet|thong hieu|van dung cao|van dung)\s*[:.]?\s*$/;
    const lvN = h => /cao/.test(h) ? 'VDC' : /van dung/.test(h) ? 'VD' : /hieu/.test(h) ? 'TH' : 'NB';
    String(s || '').split('\n').forEach(line0 => {
      let line = line0.trim(); if (!line) return;
      const a = noAcc(line), m0 = a.match(HEAD0), m = m0 || a.match(HEAD);
      if (m) { cur = { m: lvN(m[1]), xs: [] }; out.push(cur); line = m0 ? '' : line.slice(m[0].length).trim(); if (!line) return; }
      if (!cur) { cur = { m: carry || '', xs: [] }; out.push(cur); }
      line.split(/\s*;\s*(?=[-–•]\s)/).map(x => x.replace(/^[-–•+*]\s*/, '').replace(/[;.]\s*$/, '').trim()).filter(x => x.length > 2).forEach(x => cur.xs.push(x));
    });
    const last = out.length ? out[out.length - 1].m : carry || '';
    const dangling = out.length > 0 && !out[out.length - 1].xs.length, carried = out.length > 0 && out[0].m === (carry || '') && !!carry && !HEAD.test(noAcc(String(s || '').trim())) && !HEAD0.test(noAcc(String(s || '').split('\n')[0]));
    const g = [];
    out.filter(o => o.xs.length).forEach(o => { const h = o.m ? LVN[o.m] : 'Nội dung', e = g.find(x => x[0] === h); if (e) o.xs.forEach(x => { if (!e[1].includes(x)) e[1].push(x); }); else g.push([h, o.xs.slice()]); });
    g.last = last; g.dangling = dangling; g.carried = carried; return g;
  }

  /* ---------------- 3. GHÉP DÒNG VỚI BÀI SGK ---------------- */
  const STOP = new Set('cac cua va voi trong mot nhung la co cho ve tu den khi duoc bai chuong'.split(' '));
  const toks = s => K(String(s).replace(/\(\s*\d+\s*tiết\s*\)/gi, ' ').replace(/^\s*(Bài|Chủ đề|Chương)\s*[\dIVXLC]+\s*[.:–-]?\s*/i, '')).split(' ').filter(x => x && !STOP.has(x) && x !== 'tiet');
  const bigr = a => { const o = []; for (let i = 0; i + 1 < a.length; i++) o.push(a[i] + ' ' + a[i + 1]); return o; };
  function sim(a, b) {
    const A = toks(a), B = toks(b); if (!A.length || !B.length) return 0;
    const sb = new Set(B), sa = new Set(A), u = [...sa].filter(x => sb.has(x)).length;
    const bA = new Set(bigr(A)), bB = new Set(bigr(B)), bi = [...bA].filter(x => bB.has(x)).length;
    return (u / Math.max(1, Math.min(sa.size, sb.size))) * 0.6 + (bA.size && bB.size ? bi / Math.min(bA.size, bB.size) : 0) * 0.4 + 0.2 * 2 * u / (sa.size + sb.size);
  }
  function bais(L) {
    const S = ($A.KHO && $A.KHO.sgk && $A.KHO.sgk[L]) || [], o = [];
    S.forEach(c => c.b.forEach(b => o.push({ k: c.c + '/' + b.b, c: c.c, b: b.b, t: b.t, ct: c.t })));
    return o;
  }
  function matchRow(L, row) {
    const S = ($A.KHO && $A.KHO.sgk && $A.KHO.sgk[L]) || [], B = bais(L), txt = row.nd || row.ch;
    const m = noAcc(txt).match(/\bbai\s*(\d+)\b/); if (m) { const x = B.find(y => y.b === +m[1]); if (x) return { k: x.k, sc: 1 }; }
    let best = null, bs = 0;
    const chBest = {}; S.forEach(c => { chBest[c.c] = row.ch ? sim(row.ch, c.t) : 0; });
    B.forEach(x => { const s = sim(txt, x.t) + 0.25 * (chBest[x.c] || 0); if (s > bs) { bs = s; best = x.k; } });
    // dòng chỉ ghi tên chương (hoặc khớp chương rõ hơn khớp bài) → cả chương
    let cb = null, cs = 0; S.forEach(c => { const s = sim(txt, c.t); if (s > cs) { cs = s; cb = c.c; } });
    if (cb != null && cs >= 0.5 && cs > bs + 0.1) return { k: 'c:' + cb, sc: cs };
    if (bs >= 0.28) return { k: best, sc: bs };
    if (cb != null && cs >= 0.3) return { k: 'c:' + cb, sc: cs };
    return { k: '', sc: 0 };
  }
  function detectLop(text, tabs) {
    const t = noAcc(text);
    const m = t.match(/\b(?:khoi|lop)\s*:?\s*(1[0-2]|[1-9])\b/) || t.match(/\btoan\s*(1[0-2]|[6-9])\b/);
    if (m && $A.KHO.sgk[m[1]]) return m[1];
    let best = '', bs = -1;
    ['12', '11', '10', '9', '8', '7', '6'].forEach(L => { let s = 0; tabs.forEach(tb => tb.rows.forEach(r => { s += matchRow(L, r).sc; })); if (s > bs) { bs = s; best = L; } });
    return best || '10';
  }
  function detectInfo(text) {
    const T = String(text || ''), o = {};
    const tg = noAcc(T).match(/thoi gian(?: lam bai)?\s*:?\s*(\d{2,3})\s*phut/); if (tg) o.tg = +tg[1];
    const nh = T.match(/năm học\s*:?\s*(\d{4})\s*[-–]\s*(\d{4})/i); if (nh) o.nam = nh[1] + ' – ' + nh[2];
    const lines = T.split('\n').map(x => x.trim()).filter(Boolean);
    for (const l of lines) { const m = l.match(/^(?:[IVX]+\s*[.)]\s*|\d+\s*[.)]\s*)?(?:MA TRẬN|BẢN ĐẶC TẢ|BẢNG ĐẶC TẢ|KHUNG MA TRẬN)\s+(?:VÀ\s+(?:BẢN|BẢNG)\s+ĐẶC TẢ\s+)?(?:MA TRẬN\s+)?(?:ĐỀ\s+)?(.+?)(?:\s*[-–,]?\s*NĂM HỌC.*)?$/i); if (m && m[1] && m[1].length > 4) { o.ten = ('ĐỀ ' + m[1].replace(/\s*MÔN\s*:?\s*TOÁN.*$/i, '').replace(/\s*[-–]\s*LỚP\s*\d+.*$/i, '').replace(/\s*[-–]\s*$/, '')).toUpperCase().replace(/^ĐỀ ĐỀ /, 'ĐỀ '); break; } }
    const tr = T.match(/(?:^|\n)\s*(?:TỔ\s+[^\n-–]*[-–]\s*)?(TRƯỜNG\s+[^\n]{3,60})/i); if (tr) o.truong = tr[1].trim().toUpperCase();
    return o;
  }

  /* Đúng – sai ghi theo số ý → đổi ra số câu + mức độ (mỗi câu 4 ý, mức độ ý theo DSY của app) */
  function dsFromY(B, Hh, V) {
    const tot = B + Hh + V; if (!tot) return zz();
    const n = Math.max(1, Math.round(tot / 4)), P = { NB: 'BBBH', TH: 'BBHH', VD: 'BBHV', VDC: 'BHVV' }, cnt = p => [...p].reduce((a, c) => (a[c]++, a), { B: 0, H: 0, V: 0 });
    let best = null, bd = 1e9;
    const rec = (i, start, acc, pick) => {
      if (i === n) { const d = Math.abs(acc.B - B) + Math.abs(acc.H - Hh) + Math.abs(acc.V - V); if (d < bd) { bd = d; best = pick.slice(); } return; }
      for (let j = start; j < 4; j++) { const m = MUCS[j], c = cnt(P[m]); pick.push(m); rec(i + 1, j, { B: acc.B + c.B, H: acc.H + c.H, V: acc.V + c.V }, pick); pick.pop(); }
    };
    rec(0, 0, { B: 0, H: 0, V: 0 }, []);
    const o = zz(); (best || []).forEach(m => o[m]++); return o;
  }


  /* ---------------- 4. TRẠNG THÁI + GHÉP SỐ CÂU ---------------- */
  const U = { tabs: [], text: '', files: [], fileObjs: [], L: '', rows: [], ds: 'auto', info: {}, chk: [], kq: null, thieu: [], dx: null, kMap: null, Lset: false };
  const TL = { TN: 'TN', DS: 'Đ–S', TLN: 'TLN', TL: 'TL' }, TLD = { TN: 'Trắc nghiệm', DS: 'Đúng – sai', TLN: 'Trả lời ngắn', TL: 'Tự luận' };
  const unitsZ = () => ({ TN: zz(), DSy: zz(), DS: zz(), TLN: zz(), TL: zz() });
  function unitsOf(items) { const u = unitsZ(); items.forEach(i => { if (i.t === 'DS') { if (i.y) u.DSy[i.l] += i.k; else u.DS[i.l] += i.k; } else u[i.t][i.l] += i.k; }); return u; }
  function labsOf(items) { const o = {}; items.forEach(i => { if (i.n == null) return; const key = (i.t === 'DS' && i.y ? 'DSy' : i.t) + '|' + i.l, v = i.t === 'DS' && i.y ? i.n + i.y : String(i.n); (o[key] = o[key] || []); if (!o[key].includes(v)) o[key].push(v); }); return o; }
  const addU = (a, b) => { const o = a || unitsZ(); Object.keys(b).forEach(t => MUCS.forEach(m => o[t][m] += b[t][m])); return o; };
  const mergeYc = (t, g) => g.forEach(([h, xs]) => { const e = t.yc.find(y => y[0] === h); if (e) xs.forEach(x => { if (!e[1].includes(x)) e[1].push(x); }); else t.yc.push([h, xs.slice()]); });
  const ycLines = (yc, m) => { const want = { NB: ['Nhận biết'], TH: ['Thông hiểu'], VD: ['Vận dụng', 'Vận dụng cao'], VDC: ['Vận dụng cao', 'Vận dụng'] }[m] || []; let l = yc.filter(x => want.includes(x[0])).flatMap(x => x[1]); if (!l.length) l = yc.filter(x => x[0] === 'Nội dung').flatMap(x => x[1]); return l; };
  const tongC = c => LOAIS.reduce((s, l) => s + MUCS.reduce((a, m) => a + c[l][m], 0), 0);

  // bản 350: cùng một file tải 2 lần (hoặc AI đọc lại cùng bảng) → bỏ bảng trùng (cùng loại, cùng số dòng, ≥ 70% tên bài trùng);
  //   trước đây bảng bị nhân đôi → ý đúng – sai của mỗi câu nằm ở 2 dòng → báo "câu ghép" giả, tổng số câu gấp đôi.
  function dedupTabs(tabs) {
    const out = [];
    (tabs || []).forEach(t => {
      const nds = (t.rows || []).map(r => K(r.nd || ''));
      const dup = out.some(o => { if (o.kind !== t.kind || (o.rows || []).length !== nds.length || !nds.length) return false; const s = new Set(o.rows.map(r => K(r.nd || ''))); return nds.filter(n => s.has(n)).length >= Math.ceil(nds.length * 0.7); });
      if (!dup) out.push(t);
    });
    return out;
  }
  function build() {
    U.tabs = dedupTabs(U.tabs); U.files = [...new Set(U.files || [])];
    const tabs = U.tabs, L = U.L || detectLop(U.text, tabs); U.L = L;
    const hasMt = tabs.some(t => t.kind === 'mt' && t.rows.some(r => r.any));
    const isSrc = t => hasMt ? t.kind === 'mt' : t.rows.some(r => r.any);
    const srcT = tabs.filter(isSrc);
    const labY = srcT.some(t => t.rows.some(r => r.items.some(i => i.t === 'DS' && i.y && i.n != null)));
    let dsY = U.ds === 'y';
    if (U.ds === 'auto') {
      let S = 0, multi = false;
      srcT.forEach(t => t.rows.forEach(r => { const v = MUCS.filter(m => r.items.some(i => i.t === 'DS' && !i.y && i.l === m)); r.items.forEach(i => { if (i.t === 'DS' && !i.y) S += i.k; }); if (v.length >= 2) multi = true; }));
      dsY = labY || (S >= 4 && S % 4 === 0 && (S >= 8 || multi));
      U.dsAuto = dsY ? 'y' : 'cau';
    }
    U.dsY = dsY; U.labY = labY;
    const rows = [], dsL = [];
    tabs.forEach((t, ti) => {
      let carry = ''; const src = isSrc(t);
      t.rows.forEach((r, ri) => {
        const c = zc(), ord = {};
        if (src) {
          const y0 = { NB: 0, TH: 0, VD: 0 };
          r.items.forEach(i => {
            if (i.t === 'DS') {
              if (i.y && i.n != null) dsL.push({ cau: i.n, y: i.y, l: i.l, ri: rows.length });
              else if (dsY) y0[i.l === 'VDC' ? 'VD' : i.l] += i.k;
              else { c.DS[i.l] += i.k; if (i.n != null) (ord['DS|' + i.l] = ord['DS|' + i.l] || []).push(i.n); }
            } else { c[i.t][i.l] += i.k; if (i.n != null) (ord[i.t + '|' + i.l] = ord[i.t + '|' + i.l] || []).push(i.n); }
          });
          if (y0.NB + y0.TH + y0.VD) { const o = dsFromY(y0.NB, y0.TH, y0.VD); MUCS.forEach(m => c.DS[m] += o[m]); }
        }
        const yc = ycParse(r.yc, r.ycChung ? '' : carry); carry = yc.last || carry;
        const prev = (U.rows || []).find(x => x.nd === r.nd && x.ti === ti && x.L === L);
        const pr = rows[rows.length - 1];
        if (pr && pr.ti === ti && pr.yc.dangling && yc.carried) mergeYc(pr, yc.filter(x => x[0] === LVN[yc.last] || true));   // ô yêu cầu cần đạt gộp 2 dòng bị ngắt trang → dòng trên dùng chung
        rows.push({ ti, ri, ch: r.ch, nd: r.nd, tiet: r.tiet, c, ord, yc, src, u: unitsOf(r.items), lb: labsOf(r.items), k: prev ? prev.k : matchRow(L, r).k, L, dsInfo: [] });
      });
    });
    // ý đúng – sai có số câu → gom theo câu qua mọi dòng (mức độ câu theo bộ ý: BBBH = Biết, BBHH = Hiểu, BBHV = Vận dụng)
    const by = {}; dsL.forEach(d => (by[d.cau] = by[d.cau] || []).push(d));
    U.dsSplit = [];
    Object.keys(by).map(Number).sort((a, b) => a - b).forEach(cau => {
      const ys = by[cau], n = { NB: 0, TH: 0, VD: 0 }; ys.forEach(d => n[d.l === 'VDC' ? 'VD' : d.l]++);
      const lv = dsFromY(n.NB, n.TH, n.VD), m = MUCS.find(x => lv[x]) || 'TH';
      const per = {}; ys.forEach(d => (per[d.ri] = per[d.ri] || []).push(d));
      const ris = Object.keys(per).map(Number), fy = x => Math.min(...per[x].map(d => 'abcd'.indexOf(d.y)));
      let ri = ris[0]; ris.forEach(x => { if (per[x].length > per[ri].length || (per[x].length === per[ri].length && fy(x) < fy(ri))) ri = x; });
      rows[ri].c.DS[m]++; (rows[ri].ord['DS|' + m] = rows[ri].ord['DS|' + m] || []).push(cau);
      const info = { cau, m, ri, parts: ris.sort((a, b) => fy(a) - fy(b)).map(x => ({ ri: x, ys: per[x].sort((a, b) => a.y < b.y ? -1 : 1).map(d => ({ y: d.y, l: d.l })) })) };
      rows[ri].dsInfo.push(info); if (ris.length > 1) U.dsSplit.push(info);
    });
    // bản đặc tả (không phải nguồn số câu) → gộp yêu cầu cần đạt + số câu đặc tả (để đối chiếu) vào dòng ma trận cùng bài
    const out = rows.filter(r => r.src), le = [];
    rows.filter(r => !r.src).forEach(r => {
      const t = out.find(x => x.k && x.k === r.k && !x._dtTi) || out.find(x => x.k && x.k === r.k) || out.find(x => K(x.nd) === K(r.nd));
      if (!t) { if (r.yc.length || tongC(r.c)) le.push(r); return; }
      mergeYc(t, r.yc); t.dt = addU(t.dt, r.u); t.dtLb = t.dtLb || {}; Object.entries(r.lb).forEach(([k2, v]) => { t.dtLb[k2] = (t.dtLb[k2] || []).concat(v); }); t.dtNd = r.nd; t._dtTi = r.ti;
    });
    // đúng – sai trải nhiều bài: dòng giữ câu được thêm yêu cầu cần đạt của bài kia (để bốc / soạn câu ghép đúng đặc tả)
    rows.forEach(r => (r.dsInfo || []).forEach(info => { info.parts.forEach(p => { const pr = rows[p.ri]; p.k = pr.k; p.nd = pr.nd; if (p.ri !== info.ri && pr.k) info.bk = (info.bk || []).concat([pr.k]); }); info.k = r.k; info.nd = r.nd; }));
    let res = out.filter(r => tongC(r.c) || r.yc.length).concat(le.map(r => Object.assign(r, { le: true })));
    if (U.kMap && U.kMap.length === res.length) { res.forEach((r, i) => { if (U.kMap[i] != null) r.k = U.kMap[i]; }); U.kMap = null; }
    U.rows = res;
    U.chk = checks();
  }

  /* ---------------- 5. KIỂM TRA (bảng tích OK / chưa OK) ---------------- */
  const bName = k => keyName(U.L, k);
  const labTxt = a => (a || []).slice().sort((x, y) => parseInt(x) - parseInt(y) || (x < y ? -1 : 1)).join(', ');
  function ghiChu() {   // "DT1: 12 câu (0,25 điểm/1 câu); DT2: 04 câu (Mỗi câu 1đ…); DT3: 06 câu (mỗi câu 0,5đ)"
    const t = noAcc(U.text || '').replace(/\n/g, ' '), o = {};
    const seg = t.split(/(?=\b(?:dt|dang thuc|phan)\s*(?:[1-4]|iv|i{1,3})\b\s*[:.)\-–])/);
    seg.forEach(s => {
      const m = s.match(/^(?:dt|dang thuc|phan)\s*([1-4]|iv|i{1,3})\b/); if (!m) return;
      const ty = { 1: 'TN', i: 'TN', 2: 'DS', ii: 'DS', 3: 'TLN', iii: 'TLN', 4: 'TL', iv: 'TL' }[m[1]];
      const n = s.match(/(\d{1,2})\s*cau\b/), d = s.match(/(\d+(?:[.,]\d+)?)\s*(?:diem|d)\b(?!\s*\/\s*y)/), dy = s.match(/(\d+(?:[.,]\d+)?)\s*(?:diem|d)\s*\/\s*y/);
      if (n) o[ty] = { n: +n[1], d: d ? +d[1].replace(',', '.') : null, dy: dy ? +dy[1].replace(',', '.') : null };
    });
    return o;
  }
  function checks() {
    const C = [], add = (s, t) => C.push({ s, t });   // s: 'ok' | 'warn' | 'bad'
    const R = U.rows, T = zc(); R.filter(r => r.k).forEach(r => LOAIS.forEach(l => MUCS.forEach(m => T[l][m] += r.c[l][m])));
    const tc = l => MUCS.reduce((a, m) => a + T[l][m], 0);
    // 1. ghép bài
    const nk = R.filter(r => !r.k && tongC(r.c)).length;
    nk ? add('bad', `${nk} dòng chưa ghép được với bài SGK – chọn bài ở cột "Ghép bài", không thì dòng đó bị bỏ qua.`) : add('ok', `Mọi dòng của ma trận đã ghép đúng bài SGK Kết nối tri thức Toán ${U.L}.`);
    // 2. hàng Tổng của ma trận
    U.tabs.filter(t => t.kind === 'mt' && t.tot && t.tot.length).forEach(t => {
      const bad = [];
      t.tot.forEach(x => { const ty = x.t || 'TN'; let s = 0; t.rows.forEach(r => r.items.forEach(i => { if ((i.t === ty || (!x.t && i.t !== 'DS')) && i.l === x.l) s += i.k; })); if (s !== x.T) bad.push(`${TL[ty]} ${LVN[x.l]}: hàng Tổng ghi ${x.T}, các dòng cộng lại ${s}`); });
      bad.length ? add('warn', 'Hàng "Tổng" của ma trận chưa khớp: ' + bad.join(' · ') + '.') : add('ok', `Hàng "Tổng" của ma trận khớp từng cột (${t.tot.map(x => `${TL[x.t || 'TN']} ${x.l} ${x.T}`).join(' · ')}).`);
    });
    // 3. ghi chú cấu trúc đề + điểm
    const g = ghiChu(), have = { TN: tc('TN'), DS: tc('DS'), TLN: tc('TLN'), TL: tc('TL') };
    if (Object.keys(g).length) {
      const lech = Object.entries(g).filter(([ty, v]) => v.n !== have[ty]).map(([ty, v]) => `${TLD[ty]}: ghi chú ${v.n} câu – ma trận ${have[ty]} câu`);
      lech.length ? add('bad', 'Ghi chú cấu trúc đề lệch với ma trận: ' + lech.join(' · ') + '.') : add('ok', 'Số câu từng phần khớp ghi chú: ' + Object.entries(g).map(([ty, v]) => `${TLD[ty]} ${v.n} câu`).join(' · ') + '.');
      const pts = Object.values(g); if (pts.every(v => v.d != null)) { const s = Math.round(Object.values(g).reduce((a, v) => a + v.n * v.d, 0) * 100) / 100; s === 10 ? add('ok', 'Tổng điểm theo ghi chú = 10 điểm.') : add('warn', `Tổng điểm theo ghi chú = ${String(s).replace('.', ',')} điểm (chưa đủ 10).`); }
      if (g.DS && g.DS.dy != null && g.DS.d != null && Math.abs(g.DS.dy * 4 - g.DS.d) > 1e-6) add('warn', `Ghi chú phần Đúng – sai ghi ${String(g.DS.dy).replace('.', ',')}đ/ý – kiểm tra lại (câu ${String(g.DS.d).replace('.', ',')}đ gồm 4 ý thì thường là ${String(g.DS.d / 4).replace('.', ',')}đ/ý; điểm đúng – sai còn chấm theo số ý đúng).`);
    }
    // 4. đặc tả ↔ ma trận
    const hasDt = U.tabs.some(t => t.kind === 'dt'), hasMt = U.tabs.some(t => t.kind === 'mt');
    if (hasDt && hasMt) {
      const lech = [], so = [], thieuDt = [];
      R.filter(r => r.src && tongC(r.c)).forEach(r => {
        if (!r.dt) { thieuDt.push(ndSach(r.nd)); return; }
        const d = [];
        [['TN', 'TN'], ['DSy', 'ý Đ–S'], ['DS', 'Đ–S'], ['TLN', 'TLN'], ['TL', 'TL']].forEach(([t, nm]) => MUCS.forEach(m => { const a = r.u[t][m], b = r.dt[t][m]; if (a !== b) d.push(`${nm} ${LVN[m]}: ma trận ${a} – đặc tả ${b}`); }));
        if (d.length) lech.push(`<b>${esc(ndSach(r.nd))}</b>: ${esc(d.join('; '))}`);
        else Object.keys(r.lb).forEach(key => { const a = labTxt(r.lb[key]), b = labTxt((r.dtLb || {})[key]); if (b && a !== b) so.push(`${esc(ndSach(r.nd))} (${TL[key.split('|')[0]] || 'ý Đ–S'} ${key.split('|')[1]}): ma trận ${a} – đặc tả ${b}`); });
      });
      lech.length ? add('bad', 'Số câu ở bản đặc tả lệch ma trận – app soạn theo MA TRẬN: ' + lech.join(' · ')) : add('ok', 'Bản đặc tả khớp ma trận về số câu từng hình thức × mức độ ở mọi dòng.');
      if (so.length) add('warn', 'Đặc tả đánh số câu khác ma trận (số lượng vẫn khớp) – đề đánh số theo MA TRẬN: ' + so.join(' · ') + '.');
      if (thieuDt.length) add('warn', 'Dòng có trong ma trận nhưng chưa thấy ở bản đặc tả: ' + esc(thieuDt.join(' · ')) + '.');
      const le = R.filter(r => r.le); if (le.length) add('warn', 'Dòng ở bản đặc tả không khớp dòng nào của ma trận: ' + esc(le.map(r => ndSach(r.nd)).join(' · ')) + ' – thầy cô chọn bài ở cột "Ghép bài" nếu cần.');
    } else if (hasMt && !hasDt) add('warn', 'Chưa có bản đặc tả – app dùng yêu cầu cần đạt mặc định theo chương trình. Tải thêm bản đặc tả nếu thầy cô muốn bốc câu theo yêu cầu riêng.');
    // 5. mức có câu nhưng đặc tả chưa ghi yêu cầu
    const thieuYc = [];
    R.filter(r => r.k && r.yc.length && tongC(r.c)).forEach(r => { const ms = MUCS.filter(m => LOAIS.some(l => r.c[l][m])).filter(m => !r.yc.some(x => x[0] === LVN[m] || (m === 'VD' && x[0] === 'Vận dụng cao') || (m === 'VDC' && x[0] === 'Vận dụng'))); if (ms.length) thieuYc.push(`${ndSach(r.nd)} (${ms.map(m => LVN[m]).join(', ')})`); });
    if (thieuYc.length) add('warn', 'Đặc tả chưa ghi yêu cầu cần đạt cho mức có câu: ' + esc(thieuYc.join(' · ')) + ' – app bốc theo nội dung bài.');
    // 6. đúng – sai trải nhiều bài
    U.dsSplit.forEach(x => add('warn', `Câu ${x.cau} phần Đúng – sai gồm ${x.parts.map(p => `ý ${p.ys.map(y => y.y).join(',')} (${p.ys.map(y => y.l).filter((v, i, a) => a.indexOf(v) === i).map(m => LVN[m]).join('/')} – ${esc(ndSach(p.nd || ''))})`).join(' + ')} → 1 câu mức ${LVN[x.m]}, xếp vào bài ${esc(ndSach(x.nd))}. Cần câu ghép đúng 2 bài – xem dòng kho bên dưới.`));
    const tong = LOAIS.reduce((s, l) => s + tc(l), 0);
    U.tong = tong; U.T = T;
    return C;
  }
  /* kho: số câu (khác gốc) của từng ô + yêu cầu cần đạt đã có câu khớp chưa → bảng tích từng dòng + danh sách cần bổ sung */
  async function kiemKho() {
    const L = U.L; let B = null; try { B = await $A.loadBank(L); } catch (e) { }
    if (!B) return { kq: { loi: 'Chưa tải được kho Toán ' + L + '.' }, thieu: [] };
    const gO = q => String(q.goc || q.ma || q.id);
    const keysOf = k => !k ? [] : k.startsWith('c:') ? bais(L).filter(x => x.c === +k.slice(2)).map(x => x.k) : [k];
    const poolK = (k, l, m) => $A.poolB(B, k, l, m);
    const need = {}, rowCell = [];
    U.rows.forEach((r, ri) => { if (!r.k) return; LOAIS.forEach(l => MUCS.forEach(m => { const n = r.c[l][m]; if (!n) return; const key = r.k + '|' + l + '|' + m; need[key] = (need[key] || 0) + n; rowCell.push({ ri, l, m, n, key }); })); });
    const co = {}; Object.keys(need).forEach(key => { const [k, l, m] = key.split('|'); const s = new Set(); keysOf(k).forEach(kk => poolK(kk, l, m).forEach(q => s.add(gO(q)))); co[key] = s.size; });
    const thieu = [], rowsKq = U.rows.map(() => ({ cells: [], ok: true, warn: false, yc: { n: 0, ok: 0, lines: [] } }));
    rowCell.forEach(x => { const c = co[x.key], ok = c >= need[x.key]; rowsKq[x.ri].cells.push({ l: x.l, m: x.m, n: x.n, need: need[x.key], co: c, ok }); if (!ok) rowsKq[x.ri].ok = false; });
    Object.keys(need).forEach(key => { if (co[key] >= need[key]) return; const [k, l, m] = key.split('|'); const rs = U.rows.filter(r => r.k === k);
      thieu.push({ loai: 'cau', k, bai: bName(k), l, m, can: need[key], co: co[key], thieu: need[key] - co[key], so: rs.flatMap(r => (r.ord[l + '|' + m] || []).map(String)), yc: [...new Set(rs.flatMap(r => ycLines(r.yc, m)))] }); });
    // câu đúng – sai ghép nhiều bài (bản 347: lưu kết quả theo số câu – draw() dựng lại dsSplit nên x.co cũ bị mất)
    const gCo = U.ghepCo = {};
    (U.dsSplit || []).forEach(x => {
      if (!x.k) return; const has = keysOf(x.k).some(kk => poolK(kk, 'DS', x.m).some(q => Array.isArray(q.ghep) && (x.bk || []).every(b => q.ghep.includes(b))));
      x.co = has; gCo[x.cau] = has; const ri = U.rows.findIndex(r => r.k === x.k && r.dsInfo && r.dsInfo.includes(x)); if (ri >= 0 && !has) rowsKq[ri].warn = true;
      if (!has) thieu.push({ loai: 'ghep', cau: x.cau, m: x.m, k: x.k, bai: bName(x.k), parts: x.parts.map(p => ({ k: p.k, bai: p.k ? bName(p.k) : ndSach(p.nd), ys: p.ys.map(y => y.y + ' (' + LVN[y.l] + ')').join(', ') })),
        yc: [...new Set(x.parts.flatMap(p => { const r = U.rows.find(rr => rr.k === p.k); return r ? [...new Set(p.ys.map(y => y.l))].flatMap(m => ycLines(r.yc, m)) : []; }))] });
    });
    // yêu cầu cần đạt: có câu khớp rõ chưa (từ khoá / câu Claude soạn theo đúng yêu cầu)
    U.rows.forEach((r, ri) => {
      if (!r.k || !r.yc.length) return;
      MUCS.forEach(m => { if (!LOAIS.some(l => r.c[l][m])) return;
        const P = keysOf(r.k).flatMap(kk => LOAIS.flatMap(l => poolK(kk, l, m)));
        ycLines(r.yc, m).forEach(line => { const best = P.reduce((a, q) => Math.max(a, ycScore(q, line)), 0), ok = best >= 3; rowsKq[ri].yc.n++; if (ok) rowsKq[ri].yc.ok++; else rowsKq[ri].yc.lines.push({ m, line }); });
      });
      if (rowsKq[ri].yc.lines.length) { rowsKq[ri].warn = true; rowsKq[ri].yc.lines.forEach(x => thieu.push({ loai: 'yc', k: r.k, bai: bName(r.k), m: x.m, line: x.line })); }
    });
    return { kq: { rows: rowsKq }, thieu };
  }
  function tomTat() {
    const T = U.thieu || [], c = T.filter(x => x.loai === 'cau'), g = T.filter(x => x.loai === 'ghep'), y = T.filter(x => x.loai === 'yc');
    const L = []; L.push(`Ma trận + đặc tả: ${U.info.ten || 'đề kiểm tra'} – Toán ${U.L}${U.info.tg ? ' – ' + U.info.tg + ' phút' : ''} (file: ${U.files.join(', ') || 'bảng dán'}).`);
    if (c.length) { L.push(`A. KHO THIẾU CÂU (${c.reduce((s, x) => s + x.thieu, 0)} câu):`); c.forEach((x, i) => L.push(`${i + 1}. ${x.bai} – ${TLD[x.l]} – ${LVN[x.m]}: cần ${x.can}, kho có ${x.co} → soạn thêm ${x.thieu}${x.so.length ? ' (câu ' + x.so.join(', ') + ' của ma trận)' : ''}${x.yc.length ? '. Yêu cầu cần đạt: ' + x.yc.join(' | ') : ''}`)); }
    if (g.length) { L.push(`B. CÂU ĐÚNG – SAI GHÉP NHIỀU BÀI (${g.length} câu):`); g.forEach((x, i) => L.push(`${i + 1}. Câu ${x.cau} phần II (mức ${LVN[x.m]}): ${x.parts.map(p => `ý ${p.ys} – ${p.bai}`).join(' + ')}${x.yc.length ? '. Yêu cầu cần đạt: ' + x.yc.join(' | ') : ''}`)); }
    if (y.length) { L.push(`C. YÊU CẦU CẦN ĐẠT CHƯA CÓ CÂU KHỚP RÕ (${y.length}):`); y.forEach((x, i) => L.push(`${i + 1}. ${x.bai} – ${LVN[x.m]}: ${x.line}`)); }
    return L.join('\n');
  }
  const hashOf = s => { let h = 2166136261; for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); } return (h >>> 0).toString(16); };
  const thieuHash = () => hashOf(U.L + '|' + JSON.stringify((U.thieu || []).filter(x => x.loai !== 'yc').map(x => [x.loai, x.k, x.l, x.m, x.thieu, x.cau])) + '|' + U.rows.map(r => r.k + ':' + JSON.stringify(r.c)).join(';'));

  /* ---------------- 6. GIAO DIỆN: BẢNG TÍCH TỪNG DÒNG ---------------- */
  const keyName = (L, k) => { if (!k) return '— bỏ qua dòng này —'; if (k.startsWith('c:')) { const c = ($A.KHO.sgk[L] || []).find(x => x.c === +k.slice(2)); return 'Cả ' + (c ? c.t : 'chương'); } const x = bais(L).find(y => y.k === k); return x ? x.t : k; };
  function opts(L, k) {
    const S = $A.KHO.sgk[L] || [];
    return `<option value="">— bỏ qua dòng này —</option>` + S.map(c => `<optgroup label="${esc(c.t)}"><option value="c:${c.c}"${k === 'c:' + c.c ? ' selected' : ''}>Cả ${esc(c.t.replace(/\..*$/, ''))} (chia đều các bài)</option>${c.b.map(b => `<option value="${c.c}/${b.b}"${k === c.c + '/' + b.b ? ' selected' : ''}>${esc(b.t)}</option>`).join('')}</optgroup>`).join('');
  }
  const sumTxt = c => LOAIS.map(l => { const n = MUCS.reduce((a, m) => a + c[l][m], 0); return n ? `${TL[l]} ${n} (${MUCS.filter(m => c[l][m]).map(m => m + ' ' + c[l][m]).join(', ')})` : ''; }).filter(Boolean).join(' · ');
  const ICON = { ok: '✅', warn: '⚠️', bad: '❌' };
  function cellLines(r, i) {   // từng ô ma trận của dòng: "TN · Biết 2 (câu 1, 2) — kho 37 ✅"
    const kq = U.kq && U.kq.rows && U.kq.rows[i], o = [];
    LOAIS.forEach(l => MUCS.forEach(m => {
      const n = r.c[l][m]; if (!n) return;
      let lab = (r.ord[l + '|' + m] || []).slice().sort((a, b) => a - b).join(', ');
      if (l === 'DS') { const ds = (r.dsInfo || []).filter(x => x.m === m); if (ds.length) lab = ds.map(x => x.cau + ': ' + x.parts.map(p => p.ys.map(y => y.y).join('') + (p.ri !== x.ri ? '*' : '')).join('+')).join('; '); }
      const kc = kq && kq.cells.find(x => x.l === l && x.m === m);
      o.push(`<div class="mtl"><span><b>${TL[l]}</b> · ${LVN[m]} <b>${n}</b>${lab ? ` <span class="hint">(câu ${esc(lab)})</span>` : ''}</span>${kc ? `<span class="${kc.ok ? 'okm' : 'warn'}">kho ${kc.co} ${kc.ok ? '✅' : '❌ thiếu ' + (kc.need - kc.co)}</span>` : U.kq ? '' : '<span class="hint">…</span>'}</div>`);
    }));
    (r.dsInfo || []).filter(x => x.parts.length > 1).forEach(x => o.push(`<div class="mtl"><span class="hint">* câu ${x.cau}: ý ${x.parts.filter(p => p.ri !== x.ri).map(p => p.ys.map(y => y.y).join(',') + ' thuộc ' + esc(ndSach(p.nd || ''))).join('; ')}</span>${U.kq ? `<span class="${(x.co || (U.ghepCo || {})[x.cau]) ? 'okm' : 'warn'}">${(x.co || (U.ghepCo || {})[x.cau]) ? 'có câu ghép ✅' : 'chưa có câu ghép ⚠️'}</span>` : ''}</div>`));
    return o.join('') || '<span class="hint">chỉ có đặc tả</span>';
  }
  function draw() {
    const box = $('#mtupres'); if (!box) return;
    if (!U.tabs.length) { box.innerHTML = ''; return; }
    build();
    const L = U.L, rows = U.rows, nMt = U.tabs.filter(t => t.kind === 'mt').length, nDt = U.tabs.filter(t => t.kind === 'dt').length, T = U.T;
    const nYc = rows.filter(r => r.k).reduce((s, r) => s + r.yc.reduce((a, g) => a + g[1].length, 0), 0);
    const hasDS = rows.some(r => MUCS.some(m => r.c.DS[m])) && !U.labY;
    const kq = U.kq, cauThieu = (U.thieu || []).filter(x => x.loai === 'cau'), ghep = (U.thieu || []).filter(x => x.loai === 'ghep'), ycT = (U.thieu || []).filter(x => x.loai === 'yc');
    const bad = U.chk.filter(x => x.s === 'bad').length + cauThieu.length;
    let h = `<div class="mtup-sum"><b>Đã đọc ${esc(U.files.join(', ') || 'bảng dán')}:</b> ${nMt ? nMt + ' bảng ma trận' : ''}${nMt && nDt ? ' + ' : ''}${nDt ? nDt + ' bản đặc tả' : ''} · <b>${U.tong} câu</b>${nYc ? ` · ${nYc} yêu cầu cần đạt` : ''}${U.info.ten ? ` · ${esc(U.info.ten)}` : ''}${U.info.tg ? ` · ${U.info.tg} phút` : ''}.<br>${sumTxt(T) || '<span class="warn">Chưa đọc được số câu – thầy cô kiểm tra bảng có các cột Biết / Hiểu / Vận dụng (hoặc NB / TH / VD / VDC).</span>'}</div>`;
    h += `<div class="row" style="margin:10px 0"><label class="hint" for="mtupL">Khối lớp</label><select id="mtupL">${$A.XLOPS.filter(x => +x >= 1).map(x => `<option value="${x}"${x === L ? ' selected' : ''}>Toán ${x}</option>`).join('')}</select>`
      + (hasDS ? `<label class="hint" for="mtupds" style="margin-left:8px">Cột Đúng – Sai ghi</label><select id="mtupds"><option value="auto"${U.ds === 'auto' ? ' selected' : ''}>Tự nhận (${U.dsAuto === 'y' ? 'số ý' : 'số câu'})</option><option value="y"${U.ds === 'y' ? ' selected' : ''}>Số ý (4 ý = 1 câu)</option><option value="cau"${U.ds === 'cau' ? ' selected' : ''}>Số câu</option></select>` : '') + `</div>`;
    // kết luận
    const okAll = kq && !kq.loi && !bad;
    h += `<div class="mtkl ${!kq ? 'cho' : okAll ? (ghep.length || ycT.length || U.chk.some(x => x.s === 'warn') ? 'vang' : 'xanh') : 'do'}">${!kq ? '<span class="busy"></span> Đang đối chiếu từng dòng với kho câu hỏi…'
      : kq.loi ? esc(kq.loi)
      : okAll ? `<b>✅ Ma trận + đặc tả OK</b> – kho đủ câu cho mọi dòng (${U.tong} câu).${ghep.length || ycT.length ? ` Còn ${[ghep.length ? ghep.length + ' câu đúng – sai ghép 2 bài' : '', ycT.length ? ycT.length + ' yêu cầu cần đạt chưa có câu khớp rõ' : ''].filter(Boolean).join(' và ')} (⚠️) – app vẫn soạn đủ, có thể đề xuất bổ sung cho sát đặc tả hơn.` : ''}`
      : `<b>❌ Chưa OK</b> – ${cauThieu.length ? `kho thiếu <b>${cauThieu.reduce((s, x) => s + x.thieu, 0)} câu</b> ở ${cauThieu.length} ô` : ''}${cauThieu.length && U.chk.some(x => x.s === 'bad') ? ' và ' : ''}${U.chk.some(x => x.s === 'bad') ? 'có chỗ cần sửa (xem mục kiểm tra chung)' : ''}. App vẫn soạn phần đã có; phần thiếu đã được tổng hợp gửi admin bổ sung.`}</div>`;
    h += `<h3 class="mth">📋 Bảng kiểm từng dòng ma trận + đặc tả</h3><div class="scroll"><table class="mt mtrv"><thead><tr><th>#</th><th>Dòng trong file</th><th>Ghép với bài (SGK KNTT)</th><th>Ma trận yêu cầu · kho hiện có</th><th>Đặc tả (yêu cầu cần đạt)</th><th>Kết quả</th></tr></thead><tbody>`
      + rows.map((r, i) => {
        const k = kq && kq.rows && kq.rows[i], ny = r.yc.reduce((a, g) => a + g[1].length, 0);
        const st = !r.k ? (tongC(r.c) ? ['bad', 'Chưa ghép bài'] : ['warn', 'Bỏ qua']) : !k ? ['', '…'] : !k.ok ? ['bad', 'Chưa OK – kho thiếu'] : k.warn ? ['warn', 'OK (cần xem)'] : ['ok', 'OK'];
        const chMoi = r.ch && r.ch !== r.nd && (i === 0 || rows[i - 1].ch !== r.ch);
        return `<tr class="${r.k ? '' : 'skip'}"><td>${i + 1}</td><td class="nm">${chMoi ? `<span class="hint"><b>${esc(r.ch)}</b></span><br>` : ''}${esc(ndSach(r.nd))}${r.tiet ? ` <span class="hint">(${r.tiet} tiết)</span>` : ''}${r.le ? '<br><span class="warn" style="font-size:12px">chỉ có ở bản đặc tả</span>' : ''}</td>`
          + `<td><select data-ri="${i}" aria-label="Ghép dòng ${i + 1} với bài">${opts(L, r.k)}</select></td><td style="text-align:left;font-size:12.5px;min-width:230px">${cellLines(r, i)}</td>`
          + `<td style="text-align:left;font-size:12.5px">${ny ? r.yc.map(g => `<b>${esc(g[0])}:</b> ${g[1].length}`).join(' · ') + (k && k.yc.n ? `<br><span class="${k.yc.ok === k.yc.n ? 'okm' : 'warn'}">${k.yc.ok}/${k.yc.n} yêu cầu có câu khớp ${k.yc.ok === k.yc.n ? '✅' : '⚠️'}</span>` : '') : '<span class="hint">–</span>'}</td>`
          + `<td class="mtst ${st[0]}">${st[0] ? ICON[st[0]] + ' ' : ''}${st[1]}</td></tr>`;
      }).join('') + `</tbody></table></div>`;
    h += `<details class="mtck"${U.chk.some(x => x.s !== 'ok') ? ' open' : ''}><summary><b>🔎 Kiểm tra chung</b> – ${U.chk.filter(x => x.s === 'ok').length} OK · ${U.chk.filter(x => x.s === 'warn').length} cần xem · ${U.chk.filter(x => x.s === 'bad').length} chưa OK</summary><ul>${U.chk.map(x => `<li class="${x.s}">${ICON[x.s]} ${x.t}</li>`).join('')}</ul></details>`;
    if (kq && !kq.loi && (U.thieu || []).length) h += `<details class="mtck"><summary><b>📮 Phần cần bổ sung</b> (${cauThieu.length ? cauThieu.reduce((s, x) => s + x.thieu, 0) + ' câu thiếu' : ''}${cauThieu.length && (ghep.length || ycT.length) ? ' · ' : ''}${ghep.length ? ghep.length + ' câu ghép' : ''}${ghep.length && ycT.length ? ' · ' : ''}${ycT.length ? ycT.length + ' yêu cầu cần đạt' : ''})</summary><pre class="mtpre">${esc(tomTat())}</pre></details>`;
    h += `<div id="mtdx">${dxHtml()}</div>`;
    h += `<div class="row" style="margin-top:12px"><button class="btn gold" id="mtupgo">✅ Áp dụng và soạn đề</button><button class="btn ghost" id="mtupap">Chỉ điền vào ma trận (để chỉnh thêm)</button><button class="btn ghost" id="mtupx">Bỏ file đã tải</button></div><div id="mtdc"></div>`;
    box.innerHTML = h;
    if (!kq) { const tok = (draw.tok = (draw.tok || 0) + 1); kiemKho().then(r => { if (tok !== draw.tok) return; U.kq = r.kq; U.thieu = r.thieu; draw(); tuGuiDeXuat(); }).catch(e => { if (tok === draw.tok) { U.kq = { loi: 'Chưa đối chiếu được với kho: ' + (e && e.message || e) }; draw(); } }); }
  }

  /* ---------------- 7. ĐỀ XUẤT BỔ SUNG → "CÔNG VIỆC CẦN XỬ LÝ" CỦA ADMIN + LIÊN HỆ KHẨN CẤP ---------------- */
  const LSK = 'mtb_gui';
  const lsGet = () => { try { return JSON.parse(localStorage.getItem(LSK) || '{}'); } catch (e) { return {}; } };
  const lsSet = o => { try { localStorage.setItem(LSK, JSON.stringify(o)); } catch (e) { } };
  function duLieu() {
    return JSON.stringify({ v: 344, L: U.L, Lset: U.Lset, ds: U.ds, info: U.info, text: String(U.text || '').slice(0, 20000), files: U.files, tabs: U.tabs, kMap: U.rows.map(r => r.k), thieu: U.thieu, chk: U.chk.map(x => ({ s: x.s, t: x.t.replace(/<[^>]+>/g, '') })) });
  }
  const gvInfo = () => { try { const g = $A.GV ? $A.GV() : null; return g ? { ten: g.ten && g.ten !== 'Nguyễn Văn A' ? g.ten : '', sdt: g.sdt && g.sdt !== '0900.000.000' ? g.sdt : '', dv: g.dv || '' } : {}; } catch (e) { return {}; } };
  function dxHtml() {
    const T = U.thieu || []; if (!U.kq || U.kq.loi || !T.length) return '';
    const hard = T.some(x => x.loai !== 'yc'), d = U.dx || {};
    const tk = $A.tlTk();
    return `<div class="mtdxb">${d.ma ? `<p style="margin:0 0 8px">📮 ${hard ? 'Đã tự tổng hợp phần còn thiếu và gửi vào <b>Công việc cần xử lý</b> của admin' : 'Đã gửi đề xuất bổ sung cho admin'} – mã <b>${esc(d.ma)}</b>${d.khan ? ' · <b style="color:var(--red)">🚨 đã báo khẩn cấp</b>' : ''}. Khi admin bổ sung xong, mục "Yêu cầu bổ sung của thầy cô" bên dưới hiện nút <b>🔄 Soạn lại</b> – bấm là đề khớp đặc tả.</p>`
      : d.dang ? '<p style="margin:0 0 8px"><span class="busy"></span> Đang gửi đề xuất bổ sung…</p>'
      : d.loi ? `<p class="warn" style="margin:0 0 8px">${esc(d.loi)}</p>`
      : !tk ? '<p class="hint" style="margin:0 0 8px">Thầy cô <b>đăng nhập tài khoản thành viên</b> (hoặc đăng ký dùng thử) để gửi phần còn thiếu cho admin bổ sung.</p>'
      : `<p class="hint" style="margin:0 0 8px">${hard ? 'Phần còn thiếu sẽ được gửi vào Công việc cần xử lý của admin.' : 'Kho đủ câu; có thể đề xuất admin soạn thêm câu khớp sát từng yêu cầu cần đạt.'}</p>`}
      <div class="row">${d.khan ? '' : `<button class="btn red" id="mtkhan" type="button">🚨 Liên hệ khẩn cấp với admin để bổ sung phần, câu còn thiếu</button>`}${!d.ma && !hard && tk ? '<button class="btn ghost" id="mtdxgui" type="button">📮 Gửi đề xuất bổ sung</button>' : ''}</div></div>`;
  }
  async function guiDeXuat(khan) {
    if (!$A.tlTk()) { $A.toast('Thầy cô đăng nhập tài khoản thành viên (hoặc đăng ký dùng thử 1 tuần) để gửi yêu cầu cho admin nhé.', 5000); return; }
    const h = thieuHash(), sent = lsGet(), cu = sent[h];
    U.dx = Object.assign({}, U.dx, { dang: true, loi: '' }); const el = $('#mtdx'); if (el) el.innerHTML = dxHtml();
    const T = U.thieu || [];
    const o = { a: 'mtb_gui', h, lop: U.L, ten: U.info.ten || ('Đề theo ma trận – ' + (U.files[0] || 'bảng dán')), tt: tomTat(), n: T.filter(x => x.loai === 'cau').reduce((s, x) => s + x.thieu, 0) + T.filter(x => x.loai === 'ghep').length, nyc: T.filter(x => x.loai === 'yc').length, khan: khan ? 1 : 0, gv: gvInfo(), du: duLieu() };
    if (!cu) {   // lần đầu: gửi kèm file gốc (tối đa 3 file, 15 MB)
      let tong = 0; o.files = [];
      for (const f of (U.fileObjs || []).slice(0, 3)) { if (tong + f.size > 15 * 1048576) break; tong += f.size; o.files.push({ fn: f.name, f: $A.upB64(new Uint8Array(await f.arrayBuffer())) }); }
    }
    let j = null; try { j = await $A.upPost(o); } catch (e) { }
    if (j && j.ok) { sent[h] = j.ma; lsSet(sent); try { localStorage.setItem('mtb_du_' + j.ma, o.du); } catch (e) { } U.dx = { ma: j.ma, khan: khan || (U.dx && U.dx.khan) || j.khan }; if (khan) $A.toast(`🚨 Đã báo khẩn cấp cho admin (mã ${j.ma}) – phần còn thiếu đã vào mục tài liệu cần duyệt và Gmail của admin.`, 7000); dsTai(); }
    else U.dx = { loi: (j && j.loi) || 'Mạng chập chờn – chưa gửi được, thầy cô bấm lại nhé.' };
    const e2 = $('#mtdx'); if (e2) e2.innerHTML = dxHtml();
  }
  function tuGuiDeXuat() {   // ma trận chưa OK (kho thiếu câu / câu ghép) → tự đề xuất vào Công việc cần xử lý (1 lần cho mỗi ma trận)
    const T = U.thieu || []; if (!T.some(x => x.loai !== 'yc') || !$A.tlTk()) return;
    const ma = lsGet()[thieuHash()]; if (ma) { U.dx = Object.assign({ ma }, U.dx && U.dx.ma === ma ? U.dx : {}); const el = $('#mtdx'); if (el) el.innerHTML = dxHtml(); return; }
    guiDeXuat(false);
  }
  /* danh sách yêu cầu của thầy cô + nút Soạn lại */
  const DS = { ds: null };
  async function dsTai() {
    const el = $('#mtyc'); if (!el) return;
    if (!$A.tlTk()) { el.innerHTML = ''; return; }
    let j = null; try { j = await $A.upPost({ a: 'mtb_ds' }); } catch (e) { }
    if (!j || !j.ok) { el.innerHTML = ''; return; }
    DS.ds = j.ds || []; const ds = DS.ds.filter(x => x.cua);
    if (!ds.length) { el.innerHTML = ''; return; }
    const moi = ds.filter(x => /Đã bổ sung/.test(x.tt)).length;
    el.innerHTML = `<details class="mtck"${moi ? ' open' : ''}><summary><b>📮 Yêu cầu bổ sung của thầy cô</b> (${ds.length})${moi ? ` – <b style="color:#1B7A3D">${moi} đã bổ sung, bấm 🔄 Soạn lại</b>` : ''}</summary>`
      + ds.map(x => `<div class="mtyi"><div><b>${esc(x.ma)}</b> · ${esc(x.ten)} · Toán ${esc(x.lop)} <span class="hint">${esc(x.ngay)}</span>${x.khan ? ' <b style="color:var(--red)">🚨</b>' : ''}<br><span class="bd ${/Đã bổ sung/.test(x.tt) ? 'd' : /Không/.test(x.tt) ? 'k' : 'c'}">${esc(x.tt)}</span>${x.kq ? ` <span class="hint">${esc(x.kq)}</span>` : ''}</div>`
        + `<div>${/Đã bổ sung/.test(x.tt) ? `<button class="btn gold" type="button" data-mtl="${esc(x.ma)}">🔄 Soạn lại</button>` : `<button class="btn ghost" type="button" data-mtl="${esc(x.ma)}">Mở lại ma trận</button>`}</div></div>`).join('') + `</details>`;
  }
  async function soanLai(ma, go) {
    await INIT_OK(); const msg = $('#mtupmsg'); if (msg) msg.innerHTML = '<span class="busy"></span> Đang mở lại ma trận ' + esc(ma) + '…';
    let du = null; try { du = localStorage.getItem('mtb_du_' + ma); } catch (e) { }
    if (!du) { let j = null; try { j = await $A.upPost({ a: 'mtb_lay', ma }); } catch (e) { } if (j && j.ok) du = j.du; else { if (msg) msg.innerHTML = `<span class="warn">${esc((j && j.loi) || 'Chưa mở được ma trận ' + ma)}</span>`; return; } }
    let d = null; try { d = JSON.parse(du); } catch (e) { }
    if (!d || !Array.isArray(d.tabs)) { if (msg) msg.textContent = 'Dữ liệu ma trận bị lỗi.'; return; }
    Object.assign(U, { tabs: d.tabs, text: d.text || '', files: d.files || [], fileObjs: [], L: d.L, Lset: true, ds: d.ds || 'auto', info: d.info || {}, rows: [], kq: null, thieu: [], kMap: d.kMap || null, dx: { ma } });
    if (msg) msg.innerHTML = '';
    draw();
    for (let i = 0; i < 200 && !U.kq; i++) await new Promise(r => setTimeout(r, 100));
    $('#mtup').scrollIntoView({ behavior: 'smooth', block: 'start' });
    if (go) await apply(true);
  }

  /* ---------------- 8. ÁP DỤNG VÀO MA TRẬN BƯỚC 4 + ĐỐI CHIẾU ĐỀ VỪA SOẠN ---------------- */
  async function apply(go) {
    build(); const L = U.L, rows = U.rows.filter(r => r.k && !r.le);
    if (!rows.length) { $A.toast('Chưa có dòng nào được ghép với bài – thầy cô chọn bài ở cột "Ghép với bài".'); return; }
    if ($A.XS.L !== L) await $A.setLop(L);
    const chB = c => (($A.XS.chs.find(x => x.c === c) || { b: [] }).b).filter(b => b.b).map(b => c + '/' + b.b);
    const keysOf = k => k.startsWith('c:') ? chB(+k.slice(2)) : [k];
    $A.XS.gran = 'bai'; $$('#quick [data-gran]').forEach(x => x.setAttribute('aria-pressed', x.dataset.gran === 'bai'));
    $A.XS.scope = new Set(); rows.forEach(r => keysOf(r.k).forEach(k => $A.XS.scope.add(k)));
    $$('#quick [data-qi]').forEach(b => b.setAttribute('aria-pressed', false)); $A.syncTree();
    $A.XS.av = {}; $A.XS.M = {}; $A.rowsOf().forEach(k => { $A.XS.M[k] = {}; LOAIS.forEach(l => $A.XS.M[k][l] = zz()); });
    const ycd = {}, ord = {}, ghep = {};
    rows.forEach(r => {
      const ks = keysOf(r.k).filter(k => $A.XS.M[k]); if (!ks.length) return;
      LOAIS.forEach(l => MUCS.forEach(m => {
        let n = r.c[l][m]; if (!n) return;
        if (ks.length === 1) { $A.XS.M[ks[0]][l][m] += n; const o = (r.ord[l + '|' + m] || []); if (o.length) { const key = l + '|' + ks[0] + '|' + m; ord[key] = (ord[key] || []).concat(o).sort((a, b) => a - b); } return; }
        const od = ks.slice().sort((a, b) => $A.availOf(b, l, m) - $A.availOf(a, l, m));
        for (let i = 0; n > 0; i++, n--) $A.XS.M[od[i % od.length]][l][m]++;
      }));
      if (r.yc.length) ks.forEach(k => { const cur = ycd[k] || []; r.yc.forEach(([h, xs]) => { const g = cur.find(x => x[0] === h); if (g) xs.forEach(x => { if (!g[1].includes(x)) g[1].push(x); }); else cur.push([h, xs.slice()]); }); ycd[k] = cur; });
    });
    (U.dsSplit || []).forEach(x => { if (!x.k || x.k.startsWith('c:')) return; const lines = []; x.parts.forEach(p => { const r = U.rows.find(rr => rr.k === p.k); if (r) [...new Set(p.ys.map(y => y.l))].forEach(m => ycLines(r.yc, m).forEach(t => lines.push(t))); }); ghep[x.k] = { bk: x.bk || [], m: x.m, lines }; });
    $A.XS.ycd = ycd; $A.XS.ycdSrc = U.files.join(', ') || 'bảng dán'; $A.XS.mtOrd = ord; $A.XS.mtGhep = ghep;
    LOAIS.forEach(l => MUCS.forEach(m => $A.XS.parts[l][m] = $A.rowsOf().reduce((s, k) => s + $A.XS.M[k][l][m], 0)));
    $A.XS.pre = 'tudo'; $$('#presets .pre').forEach(y => y.setAttribute('aria-pressed', y.dataset.p === 'tudo'));
    const I = U.info;
    if (I.ten) { $('#xten').value = I.ten; $A.saveField($('#xten')); }
    if (I.tg) { $('#xtg').value = I.tg; $A.saveField($('#xtg')); }
    if (I.nam) { $('#xnam').value = I.nam; $A.saveField($('#xnam')); }
    $A.drawParts(); $A.drawMatrix(); note(); $A.saveXS();
    if (go) { const R = $A.rowsOf(); if (R.length) { await $A.genRun('cung')(); doiChieu(); $A.toast('Đã soạn đề theo ma trận + bản đặc tả thầy cô tải lên – xem bảng đối chiếu ngay dưới bảng kiểm.', 6000); } }
    else { $('#mt').scrollIntoView({ behavior: 'smooth', block: 'center' }); $A.toast('Đã điền ma trận tải lên vào bước 4 – thầy cô chỉnh thêm rồi bấm Tạo đề.', 5000); }
  }
  function doiChieu() {   // đề vừa soạn có đúng từng dòng ma trận + đặc tả không
    const el = $('#mtdc'), g = $A.XS.gen; if (!el || !g || !g.base) return;
    const so = {}, dem = {}; LOAIS.forEach(l => { let i = 0; g.base.forEach(x => { if (x.l === l) { i++; const key = x.k + '|' + l + '|' + x.m; (so[key] = so[key] || []).push(i); dem[key] = (dem[key] || 0) + 1; } }); });
    const keysOf = k => k.startsWith('c:') ? (($A.XS.chs.find(x => x.c === +k.slice(2)) || { b: [] }).b).filter(b => b.b).map(b => k.slice(2) + '/' + b.b) : [k];
    let okN = 0, n = 0;
    const tr = U.rows.filter(r => r.k && !r.le && tongC(r.c)).map(r => {
      const ks = keysOf(r.k), cells = []; let ok = true;
      LOAIS.forEach(l => MUCS.forEach(m => { const need = r.c[l][m]; if (!need) return; const got = ks.reduce((s, k) => s + (dem[k + '|' + l + '|' + m] || 0), 0), nos = ks.flatMap(k => so[k + '|' + l + '|' + m] || []);
        const yc = ycLines(r.yc, m); let khop = null; if (yc.length) { const qs = g.base.filter(x => ks.includes(x.k) && x.l === l && x.m === m); khop = qs.filter(x => yc.some(t => ycScore(x.q, t) >= 3 || (Array.isArray(x.q.yc) && x.q.yc.includes(t)))).length + '/' + qs.length; }
        if (got < need) ok = false; cells.push(`${TL[l]} ${LVN[m]}: ${Math.min(got, need)}/${need}${nos.length ? ` <span class="hint">(câu ${nos.slice(0, need).join(', ')})</span>` : ''} ${got >= need ? '✅' : '❌'}${khop ? ` <span class="hint">· khớp YCCĐ ${khop}</span>` : ''}`); }));
      n++; if (ok) okN++;
      return `<tr><td class="nm">${esc(ndSach(r.nd))}</td><td style="text-align:left;font-size:12.5px">${cells.join('<br>')}</td><td class="mtst ${ok ? 'ok' : 'bad'}">${ok ? '✅ Đúng' : '❌ Thiếu'}</td></tr>`;
    });
    el.innerHTML = `<h3 class="mth">🧾 Đối chiếu đề vừa soạn (mã đề ${esc(String((g.vars && g.vars[0] && g.vars[0].ma) || ''))}) với ma trận + đặc tả: <span class="${okN === n ? 'okm' : 'warn'}">${okN}/${n} dòng đúng</span></h3><div class="scroll"><table class="mt mtrv"><thead><tr><th>Dòng ma trận</th><th>Đã lấy / cần · số câu trong đề</th><th>Kết quả</th></tr></thead><tbody>${tr.join('')}</tbody></table></div>`
      + (okN < n ? `<p class="warn" style="margin:6px 0 0">Dòng ❌ do kho chưa đủ câu – phần này đã nằm trong đề xuất bổ sung gửi admin; khi admin bổ sung xong, thầy cô bấm <b>🔄 Soạn lại</b>.</p>` : '');
  }
  function note() {
    let el = $('#mtupnote'); const mt = $('#mtnote'); if (!mt) return;
    if (!el) { el = document.createElement('p'); el.id = 'mtupnote'; el.className = 'hint'; el.style.margin = '8px 0 0'; mt.parentNode.after(el); }
    const n = $A.XS && $A.XS.ycd ? Object.keys($A.XS.ycd).filter(k => $A.rowsOf().includes(k)).length : 0;
    el.innerHTML = n ? `📎 Đang dùng bản đặc tả tải lên (${esc($A.XS.ycdSrc || 'file của thầy cô')}): ${n} bài có yêu cầu cần đạt riêng – app ưu tiên câu khớp từng yêu cầu, đánh số câu theo ma trận. <button class="btn ghost" id="mtupclr" style="min-height:32px;padding:4px 10px">Bỏ đặc tả tải lên</button>` : '';
  }

  /* ---------------- 9. BỐC CÂU THEO YÊU CẦU CẦN ĐẠT + ĐÁNH SỐ THEO MA TRẬN ---------------- */
  const YSTOP = new Set('nhan biet thong hieu van dung cao duoc cac cua va mot so the hien neu xac dinh tinh giai quyet bai toan don gian lien quan den trong voi cho hieu dung khi la co nhung tu ve hs hoc sinh biet cach thuc hien phat bieu mo ta nhan dang vi du thuc te thuc tien phuc tap tinh duoc tim duoc'.split(' '));
  function ycScore(q, line) {
    if (Array.isArray(q.yc) && q.yc.some(x => K(x) === K(line))) return 100;      // câu soạn theo đúng yêu cầu này (bổ sung từ đề xuất)
    if (!q._yq) q._yq = ' ' + K((typeof $A.dgTen === 'function' ? $A.dgTen(q) : '') + ' ' + (q.dang || '') + ' ' + (q.nd || '')) + ' ';
    const w = K(line).split(' ').filter(Boolean); let s = 0;
    for (let i = 0; i + 1 < w.length; i++) { if (YSTOP.has(w[i]) && YSTOP.has(w[i + 1])) continue; if (q._yq.includes(' ' + w[i] + ' ' + w[i + 1] + ' ')) s += 3; }
    for (const x of w) if (x.length > 1 && !YSTOP.has(x) && q._yq.includes(' ' + x + ' ')) s += 1;
    return s;
  }
  G.ycdChon = function (k, m, arr, n) {
    const X = $A.XS, bk = $A.bkey(k), g = X && X.ycd && X.ycd[bk]; if (n <= 0) return arr.slice(0, n);
    const gh = X && X.mtGhep && X.mtGhep[bk], isDS = arr[0] && arr[0].loai === 'DS';
    let pre = [];
    if (isDS && gh && gh.m === m) {   // câu đúng – sai ghép 2 bài: ưu tiên câu soạn sẵn đúng các bài đó
      const best = arr.find(q => Array.isArray(q.ghep) && gh.bk.every(b => q.ghep.includes(b))); if (best) { pre = [best]; arr = arr.filter(q => q !== best); n--; }
    }
    if (!g || !g.length || n <= 0) return pre.concat(arr.slice(0, Math.max(0, n)));
    let lines = ycLines(g, m);
    if (!lines.length) return pre.concat(arr.slice(0, n));
    const pick = pre.slice(), used = new Set(), goc = new Set(pre.map(q => String(q.goc || q.ma || q.id))), gO = q => String(q.goc || q.ma || q.id);
    n += pre.length;
    const sc = lines.map(l => arr.map(q => ycScore(q, l)));
    for (let round = 0; pick.length < n && round < n; round++) {
      let progress = false;
      for (let li = 0; li < lines.length && pick.length < n; li++) {
        let bi = -1, bs = 0;
        arr.forEach((q, qi) => { if (used.has(qi) || goc.has(gO(q))) return; const s = sc[li][qi]; if (s > bs) { bs = s; bi = qi; } });
        if (bi >= 0) { used.add(bi); goc.add(gO(arr[bi])); pick.push(arr[bi]); progress = true; }
      }
      if (!progress) break;
    }
    for (let qi = 0; qi < arr.length && pick.length < n; qi++) if (!used.has(qi) && !goc.has(gO(arr[qi]))) { used.add(qi); goc.add(gO(arr[qi])); pick.push(arr[qi]); }
    for (let qi = 0; qi < arr.length && pick.length < n; qi++) if (!used.has(qi)) { used.add(qi); pick.push(arr[qi]); }
    return pick;
  };
  // đánh số câu trong đề theo đúng số câu ghi trong ma trận (Phần II câu 1, 2, 3, 4 – không xếp lại theo mức độ)
  G.mtupOrd = function (base) {
    const O = $A.XS && $A.XS.mtOrd; if (!O || !Object.keys(O).length) return;
    const pos = {}, li = {}; base.forEach((x, i) => { if (!(x.l in li)) li[x.l] = i; const key = x.l + '|' + $A.bkey(x.k) + '|' + x.m, a = O[key]; pos[key] = pos[key] || 0; x._no = a && pos[key] < a.length ? a[pos[key]++] : 1000 + i; });
    base.sort((a, b) => li[a.l] - li[b.l] || a._no - b._no);
  };

  /* ---------------- 10. GẮN GIAO DIỆN VÀO MỤC "ĐỀ THI" ---------------- */
  function mount() {
    const sec = $('#xuat'), sub = sec && sec.querySelector('.sub'); if (!sec || !sub || $('#mtup')) return;
    const d = document.createElement('div'); d.className = 'card noprint'; d.id = 'mtup';
    d.innerHTML = `<h2><span class="step">⇪</span>Soạn đề theo ma trận + bản đặc tả của thầy cô <span class="hint" style="font-weight:400">– không bắt buộc</span></h2>
      <p class="hint" style="margin:0 0 10px">Tải file ma trận và/hoặc bản đặc tả – <b>Word, Excel, PDF hay ảnh chụp đều được</b> (tải nhiều file một lúc), hoặc copy bảng rồi dán vào ô bên cạnh. App tự nhận khối lớp, bài, số câu từng phần (kể cả kiểu ghi <b>DT1/DT2/DT3</b>, số thứ tự câu <b>1,2 · 1a,1b · C1</b>) và yêu cầu cần đạt, lập <b>bảng kiểm OK / chưa OK từng dòng</b>, rồi soạn đề đúng ma trận, đánh số câu như trong ma trận. Kho thiếu câu thì app tự tổng hợp gửi admin bổ sung – xong admin báo lại, thầy cô bấm <b>🔄 Soạn lại</b>. PDF, ảnh do AI đọc nên cần đăng nhập tài khoản thành viên (kể cả dùng thử 1 tuần).</p>
      <div class="row"><label class="btn gold" style="cursor:pointer">📤 Tải file ma trận / đặc tả<input type="file" id="mtupf" accept=".docx,.xlsx,.xlsm,.csv,.htm,.html,.doc,.xls,.ods,.odt,.rtf,.pdf,image/*" multiple hidden></label><div id="mtpaste" class="mtpaste" contenteditable="true" role="textbox" aria-label="Dán bảng ma trận vào đây" data-ph="…hoặc bấm vào đây rồi dán (Ctrl+V) bảng ma trận / đặc tả"></div></div>
      <p class="hint" id="mtupmsg" style="margin:8px 0 0"></p><div id="mtupres"></div><div id="mtyc" style="margin-top:10px"></div>`;
    sub.after(d);
    const st = document.createElement('style');
    st.textContent = '.mtpaste{flex:1;min-width:220px;min-height:44px;border:1.5px dashed var(--line);border-radius:12px;padding:10px 12px;font-size:13.5px;color:var(--mute);max-height:120px;overflow:hidden}.mtpaste:empty:before{content:attr(data-ph)}.mtpaste:focus{outline:2px solid var(--gold);color:var(--ink)}.mtup-sum{margin-top:12px;background:var(--soft);border-radius:12px;padding:10px 12px;font-size:14px;line-height:1.55}.mtrv td.nm{min-width:180px}.mtrv select{min-width:200px;max-width:300px;font-size:13px}.mtrv tr.skip td{opacity:.55}#mtupres .row select{width:auto;min-width:150px;max-width:100%}#mtupmsg .busy,#mtupres .busy{border-color:rgba(14,36,82,.2);border-top-color:#0E2452;vertical-align:-3px;margin-right:4px}'
      + '.mtkl{margin:10px 0;border-radius:12px;padding:10px 14px;font-size:14.5px;line-height:1.55;border:1.5px solid var(--line)}.mtkl.xanh{background:#E6F4EA;border-color:#9BD3AE}.mtkl.vang{background:#FFF8E1;border-color:#F1D27A}.mtkl.do{background:#FDECEA;border-color:#F0B4B0}.mtkl.cho{background:var(--soft)}'
      + '.mth{font-size:15px;margin:14px 0 6px;color:var(--navy)}.mtl{display:flex;justify-content:space-between;gap:8px;border-bottom:1px dashed var(--line);padding:2px 0}.mtl:last-child{border-bottom:0}.mtst{font-weight:700;white-space:nowrap}.mtst.ok{color:#1B7A3D}.mtst.bad{color:#B71C1C}.mtst.warn{color:#8A6200}'
      + '.mtck{margin:10px 0;border:1px solid var(--line);border-radius:12px;padding:8px 12px;background:var(--panel)}.mtck summary{cursor:pointer}.mtck ul{margin:8px 0 0;padding-left:4px;list-style:none}.mtck li{margin:4px 0;font-size:13.5px;line-height:1.5}.mtck li.bad{color:#B71C1C}.mtck li.warn{color:#7A5600}.mtck li.ok{color:inherit}.mtpre{white-space:pre-wrap;font-family:inherit;font-size:13px;line-height:1.5;margin:8px 0 0;max-height:320px;overflow:auto}'
      + '.mtdxb{margin:10px 0;border:1.5px dashed var(--gold);border-radius:12px;padding:10px 12px;background:var(--soft);font-size:14px}.btn.red{background:#B71C1C;color:#fff!important;border-color:#B71C1C}'
      + '.mtyi{display:flex;justify-content:space-between;gap:10px;align-items:center;border-bottom:1px dashed var(--line);padding:8px 0;font-size:13.5px}.mtyi:last-child{border-bottom:0}#mtup .bd{display:inline-block;border-radius:999px;padding:2px 9px;font-size:12px;font-weight:700}#mtup .bd.c{background:#FFF4D6;color:#8A6200}#mtup .bd.d{background:#E6F4EA;color:#1B7A3D}#mtup .bd.k{background:#FDECEA;color:#B71C1C}';
    document.head.appendChild(st);
    const msg = (t, bad) => { const m = $('#mtupmsg'); m.innerHTML = t; m.className = bad ? 'warn' : 'hint'; };
    const after = r => { if (r.errs.length) msg(r.errs.map(esc).join('<br>'), !r.got); else msg(''); U.kq = null; U.dx = null; draw(); if (r.got) $('#mtupres').scrollIntoView({ behavior: 'smooth', block: 'nearest' }); };
    const stt = t => msg('<span class="busy"></span> ' + t);
    $('#mtupf').addEventListener('change', async e => { const fl = [...e.target.files]; e.target.value = ''; if (!fl.length) return; await INIT_OK(); stt('Đang đọc file…'); after(await readFiles(fl, stt)); });
    $('#mtpaste').addEventListener('paste', async e => {
      e.preventDefault(); const cd = e.clipboardData, html = cd.getData('text/html'), txt = cd.getData('text/plain'); await INIT_OK();
      const img = [...(cd.files || [])].filter(f => /^image\//.test(f.type));
      if (img.length && !(html && /<table/i.test(html))) { $('#mtpaste').textContent = ''; stt('Đang đọc ảnh vừa dán…'); after(await readFiles(img.map((f, i) => new File([f], `anh-dan-${i + 1}.png`, { type: f.type })), stt)); return; }
      const r = html && /<table/i.test(html) ? readHtml(html) : txt ? readCsv(txt) : null;
      if (r && addResult(r, 'bảng dán')) after({ got: 1, errs: [] }); else after({ got: 0, errs: ['Chưa thấy bảng ma trận trong phần vừa dán – thầy cô bôi đen cả bảng (kể cả các hàng tiêu đề Biết / Hiểu / Vận dụng) rồi copy lại.'] });
      $('#mtpaste').textContent = '';
    });
    $('#mtupres').addEventListener('change', e => {
      const s = e.target;
      if (s.dataset.ri) { const r = U.rows[+s.dataset.ri]; if (r) { r.k = s.value; U.kq = null; draw(); } return; }
      if (s.id === 'mtupL') { U.L = s.value; U.Lset = true; U.rows = []; U.kq = null; draw(); }
      if (s.id === 'mtupds') { U.ds = s.value; U.kq = null; draw(); }
    });
    $('#mtupres').addEventListener('click', e => {
      const b = e.target.closest('button'); if (!b) return;
      if (b.id === 'mtupgo') apply(true); else if (b.id === 'mtupap') apply(false); else if (b.id === 'mtupx') { reset(); msg(''); }
      else if (b.id === 'mtkhan') guiDeXuat(true); else if (b.id === 'mtdxgui') guiDeXuat(false);
    });
    $('#mtyc').addEventListener('click', e => { const b = e.target.closest('[data-mtl]'); if (b) soanLai(b.dataset.mtl, /Soạn lại/.test(b.textContent)); });
    document.addEventListener('click', e => { if (e.target.id === 'mtupclr') { $A.XS.ycd = {}; $A.XS.ycdSrc = ''; $A.XS.mtOrd = {}; $A.XS.mtGhep = {}; $A.saveXS(); note(); $A.toast('Đã bỏ bản đặc tả tải lên – bản đặc tả dùng yêu cầu cần đạt mặc định theo chương trình.'); } });
    new MutationObserver(() => { if ($A.XS) note(); }).observe($('#mtnote'), { childList: true });
    // link "Soạn lại" trong Gmail: /app/?mtl=MTxxxxx#xuat
    const ma = new URLSearchParams(location.search).get('mtl');
    INIT_OK().then(() => { dsTai(); if (ma && /^MT[0-9A-Z]{4,8}$/i.test(ma)) { history.replaceState(null, '', location.pathname + '#xuat'); soanLai(ma.toUpperCase(), true); } });
  }
  async function readFiles(fl, st) {
    const errs = []; let got = 0;
    const seen = new Set((U.fileObjs || []).map(f => f.name + '|' + f.size));   // bản 350: bỏ file đã tải (trùng tên + dung lượng)
    fl = fl.filter(f => { const k = f.name + '|' + f.size; if (seen.has(k)) { errs.push(`${f.name}: file này đã tải rồi – app bỏ qua bản trùng.`); return false; } seen.add(k); return true; });
    if (!fl.length) return { got, errs };
    const isAI = f => /\.(pdf|png|jpe?g|webp|gif|bmp|heic|heif|tiff?)$/i.test(f.name) || /^image\//.test(f.type) || f.type === 'application/pdf';
    const ai = fl.filter(isAI); U.fileObjs = (U.fileObjs || []).concat(fl).slice(-6); fl = fl.filter(f => !isAI(f));
    if (ai.length) {
      try { const r = await aiRead(ai, st); addResult(r, ai.map(f => f.name).join(', ')) ? got++ : errs.push(`${ai.map(f => f.name).join(', ')}: AI chưa thấy bảng ma trận / đặc tả (cần cột Biết – Hiểu – Vận dụng hoặc cột Yêu cầu cần đạt). Ảnh nên chụp thẳng, đủ sáng, rõ chữ.`); }
      catch (e) { errs.push(`${ai.map(f => f.name).join(', ')}: ${e && e.message || e}`); }
    }
    for (const f of fl) {
      const n = f.name.toLowerCase();
      try {
        let r = null;
        if (/\.docx$/.test(n)) r = await readDocx(await f.arrayBuffer());
        else if (/\.(xlsx|xlsm)$/.test(n)) r = await readXlsx(await f.arrayBuffer());
        else if (/\.csv$/.test(n)) r = readCsv(await f.text());
        else if (/\.html?$/.test(n)) r = readHtml(await f.text());
        else if (/\.(doc|rtf|odt)$/.test(n)) { st(`Đang đổi ${esc(f.name)} sang .docx…`); r = await readDocx(await driveDoi(f, 'docx')); }
        else if (/\.(xls|ods)$/.test(n)) { st(`Đang đổi ${esc(f.name)} sang .xlsx…`); r = await readXlsx(await driveDoi(f, 'xlsx')); }
        else { errs.push(`${f.name}: chưa hỗ trợ loại file này.`); continue; }
        addResult(r, f.name) ? got++ : errs.push(`${f.name}: không thấy bảng ma trận / đặc tả (cần cột Biết – Hiểu – Vận dụng hoặc cột Yêu cầu cần đạt).`);
      } catch (e) { errs.push(`${f.name}: không đọc được (${e && e.message || e}).`); }
    }
    return { got, errs };
  }
  function addResult(r, name) {
    const found = r.tables.map(analyze).filter(Boolean);
    if (!found.length) return false;
    U.tabs = U.tabs.concat(found); U.text += '\n' + r.text; U.files.push(name);
    U.info = Object.assign(detectInfo(U.text), U.info.ten ? { ten: U.info.ten } : {});
    if (!U.Lset) U.L = '';
    return true;
  }
  function reset() { Object.assign(U, { tabs: [], text: '', files: [], fileObjs: [], L: '', rows: [], ds: 'auto', info: {}, Lset: false, kq: null, thieu: [], dx: null, chk: [] }); draw(); }
  async function INIT_OK() { for (let i = 0; i < 100 && (!$A.KHO || !$A.XS); i++) await new Promise(r => setTimeout(r, 100)); if ($A.LT_READY) await $A.LT_READY; }
  G.MTUP = { aiRead, readDocx, readXlsx, readHtml, readCsv, analyze, cellTok, cntOf, ycParse, matchRow, detectLop, detectInfo, dsFromY, U, build, checks, kiemKho, tomTat, addResult, apply, doiChieu, soanLai, guiDeXuat, draw };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', mount); else mount();
})(window);
