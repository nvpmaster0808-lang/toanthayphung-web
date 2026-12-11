/* =====================================================================
   ma-tran-up.js – Bản 340 (11/12/2026): TẢI LÊN MA TRẬN + BẢN ĐẶC TẢ → APP SOẠN ĐỀ ĐÚNG THEO ĐÓ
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

  /* ---------------- 2. NHẬN DIỆN BẢNG MA TRẬN / ĐẶC TẢ ---------------- */
  function lvOf(t) {
    const s = K(t).replace(/\b(muc|cap do|muc do)\b/g, '').trim();
    if (/^(van dung cao|vdc)$/.test(s)) return 'VDC';
    if (/^(van dung|vd|v)$/.test(s)) return 'VD';
    if (/^(nhan biet|biet|nb|b)$/.test(s)) return 'NB';
    if (/^(thong hieu|hieu|th|h)$/.test(s)) return 'TH';
    return null;
  }
  function typeOf(h) {           // chữ tiêu đề phía trên cột (đã bỏ dấu)
    if (/\btong\b|\bti le\b|\bty le\b|\bdiem\b/.test(h) && !/dung sai|tra loi ngan|tu luan|lua chon|trac nghiem/.test(h)) return 'SKIP';
    if (/\btong\b/.test(h)) return 'SKIP';
    if (/dung sai|dung\s+sai|\bds\b/.test(h)) return 'DS';
    if (/tra loi ngan|\btln\b|\btlngan\b/.test(h)) return 'TLN';
    if (/tu luan/.test(h) && !/tnkq/.test(h)) return 'TL';
    if (/nhieu lua chon|lua chon|nhieu phuong an|trac nghiem|tnkq|\bnlc\b|\btn\b/.test(h)) return 'TN';
    return null;
  }
  // Đọc số câu trong 1 ô: "2" · "Câu 1, 2" · "C1; C3-C5" · "1a,b; 2c" (đúng – sai theo ý)
  function cntOf(t) {
    let raw = noAcc(String(t || '')).replace(/\([^)]*\)/g, ' ').replace(/\[[^\]]*\]/g, ' ').trim();
    if (!raw || /^[-–—x0\s]*$/.test(raw) && !/[1-9]/.test(raw)) return null;
    if (/%|diem/.test(raw) || /\d\s*đ/i.test(String(t).replace(/\([^)]*\)/g, ''))) return null;   // điểm (0,5đ · 10%), không phải số câu ("1d" = ý d câu 1)
    let m = raw.match(/^(\d+)\s*(cau|y|ý)?\s*\.?$/); if (m) return { n: +m[1], y: 0, lab: false };
    if (/^\d*[.,]\d+$/.test(raw)) return null;                 // 0,25 · 1,5: điểm, không phải số câu
    raw = raw.replace(/\b(cau|c|tn|ds|tln|tl|pi|pii|piii|phan)\s*(?=\d)/g, ' ').replace(/\b(cau|y)\b/g, ' ');
    let n = 0, y = 0;
    raw = raw.replace(/(\d+)\s*(?:-|–|den|→|->)\s*(\d+)/g, (a, x, z) => { n += Math.max(1, Math.min(40, +z - +x + 1)); return ' '; });
    const tk = raw.split(/[;,\s/+&]+/).filter(Boolean);
    let lastNum = false;
    for (const x of tk) {
      if (/^\d+$/.test(x)) { n++; lastNum = true; }
      else if (/^\d+[a-d]+$/.test(x)) { n++; y += x.replace(/\d+/, '').length; lastNum = false; }
      else if (/^[a-d]+$/.test(x) && (y || lastNum)) { y += x.length; }
    }
    if (!n && !y) return null;
    return { n, y, lab: true };
  }
  function analyze(grid) {
    const H = Math.min(grid.length, 9); let hr = -1, lvCols = [];
    for (let r = 0; r < H; r++) {
      const cs = []; grid[r].forEach((c, i) => { const l = lvOf(c.t); if (l) cs.push([i, l]); });
      const uniq = new Set(cs.map(x => x[1]));
      if (cs.length >= 2 && uniq.size >= 2) { hr = r; lvCols = cs; }
    }
    if (hr < 0) {   // bảng không có hàng Biết/Hiểu/VD (bản đặc tả chỉ có yêu cầu cần đạt): hàng tiêu đề = hàng có "Yêu cầu cần đạt"/"Nội dung"
      for (let r = 0; r < H && hr < 0; r++) if (grid[r].some(c => /yeu cau can dat|muc do kien thuc|don vi kien thuc|noi dung/.test(K(c.t)) && K(c.t).length < 80)) hr = r;
      if (hr < 0) return null; lvCols = []; var noLv = true;
    }
    const headTxt = i => noAcc(grid.slice(0, hr + 1).map(r => (r[i] || {}).t || '').join(' ')).replace(/[^a-z0-9]+/g, ' ');
    const HR = hr;
    const roleCols = { ch: -1, nd: -1, yc: -1, tt: -1 };
    const w = grid[0] ? grid[0].length : 0, lvSet = new Set(lvCols.map(x => x[0])), ndS = [], ndW = [], chs = [];
    for (let i = 0; i < w; i++) {
      if (lvSet.has(i)) continue; const h = headTxt(i).trim();
      if (/yeu cau can dat|can dat|muc do kien thuc|ki nang can kiem tra|mo ta yeu cau|chuan kien thuc/.test(h)) { if (roleCols.yc < 0) roleCols.yc = i; }
      else if (/don vi kien thuc|bai hoc|noi dung (cu the|chi tiet)/.test(h)) ndS.push(i);
      else if (/noi dung/.test(h)) ndW.push(i);
      else if (/chuong|chu de|mach kien thuc|mach noi dung/.test(h)) chs.push(i);
      else if (/^(s?tt)\b/.test(h) && roleCols.tt < 0) roleCols.tt = i;
    }
    roleCols.nd = ndS.length ? ndS[0] : ndW.length ? ndW[ndW.length - 1] : -1;
    roleCols.ch = chs.length ? chs[0] : (ndS.length && ndW.length ? ndW[0] : -1);
    if (roleCols.nd < 0) { // cột chữ gần nhất bên trái các cột số câu
      const first = lvCols.length ? Math.min(...lvCols.map(x => x[0])) : w;
      for (let i = first - 1; i >= 0; i--) if (i !== roleCols.yc && i !== roleCols.ch && i !== roleCols.tt) { roleCols.nd = i; break; }
    }
    if (noLv && roleCols.yc < 0) return null;
    // loại câu cho từng cột mức độ
    const cols = []; const types = lvCols.map(([i]) => typeOf(headTxt(i)));
    const hasTyped = types.some(t => t && t !== 'SKIP');
    lvCols.forEach(([i, l], j) => { let t = types[j]; if (t === 'SKIP') return; if (!t) { if (hasTyped) return; t = 'TN'; } cols.push({ i, l, t }); });
    // các dòng nội dung
    const rows = [];
    for (let r = HR + 1; r < grid.length; r++) {
      const R = grid[r], lead = K(R.slice(0, Math.max(3, roleCols.nd + 1)).map(c => c.t).join(' '));
      if (/^(tong|ti le|ty le|so diem|diem|tong so|ti le chung|ty le chung|cong)\b/.test(lead)) continue;
      const nd = roleCols.nd >= 0 ? R[roleCols.nd].t : '', ch = roleCols.ch >= 0 ? R[roleCols.ch].t : '', yc = roleCols.yc >= 0 && R[roleCols.yc].o ? R[roleCols.yc].t : '';
      const c = {}; let any = false;
      cols.forEach(({ i, l, t }) => { if (!R[i].o) return; const v = cntOf(R[i].t); if (!v) return; (c[t] = c[t] || {})[l] = (c[t][l] || 0) + v.n;
        if (t === 'DS') { c._dsy = c._dsy || {}; c._dsy[l] = (c._dsy[l] || 0) + (v.y || v.n); if (v.y) c._y = true; } any = true; });
      if (!K(nd) && !K(ch)) continue;
      if (!any && !K(yc)) continue;
      rows.push({ ch: ch.trim(), nd: nd.trim(), yc: yc.trim(), c, any });
    }
    if (!rows.length) return null;
    return { kind: roleCols.yc >= 0 ? 'dt' : 'mt', cols, rows };
  }

  /* Yêu cầu cần đạt: tách theo "Nhận biết: … Thông hiểu: … Vận dụng: …", mỗi gạch đầu dòng một yêu cầu */
  function ycParse(s) {
    const out = []; let cur = null;
    const HEAD = /^\s*[-–•+*]?\s*(nhan biet|biet|thong hieu|hieu|van dung cao|van dung)\s*[:.]\s*/;
    String(s || '').split('\n').forEach(line0 => {
      let line = line0.trim(); if (!line) return;
      const m = noAcc(line).match(HEAD);
      if (m) { const nm = /cao/.test(m[1]) ? 'VDC' : /van dung/.test(m[1]) ? 'VD' : /hieu/.test(m[1]) ? 'TH' : 'NB'; cur = { m: nm, xs: [] }; out.push(cur); line = line.slice(m[0].length).trim(); if (!line) return; }
      if (!cur) { cur = { m: '', xs: [] }; out.push(cur); }
      line.split(/\s*;\s*(?=[-–•]\s)/).map(x => x.replace(/^[-–•+*]\s*/, '').replace(/[;.]\s*$/, '').trim()).filter(x => x.length > 2).forEach(x => cur.xs.push(x));
    });
    return out.filter(g => g.xs.length).map(g => [g.m ? LVN[g.m] : 'Nội dung', g.xs]);
  }

  /* ---------------- 3. GHÉP DÒNG VỚI BÀI SGK ---------------- */
  const STOP = new Set('cac cua va voi trong mot nhung la co cho ve tu den khi duoc bai chuong'.split(' '));
  const toks = s => K(String(s).replace(/^\s*(Bài|Chủ đề|Chương)\s*[\dIVXLC]+\s*[.:–-]?\s*/i, '')).split(' ').filter(x => x && !STOP.has(x));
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
    for (const l of lines) { const m = l.match(/^(?:MA TRẬN|BẢN ĐẶC TẢ|BẢNG ĐẶC TẢ|KHUNG MA TRẬN)\s+(?:VÀ\s+(?:BẢN|BẢNG)\s+ĐẶC TẢ\s+)?(?:ĐỀ\s+)?(.+?)(?:\s*[-–,]?\s*NĂM HỌC.*)?$/i); if (m && m[1] && m[1].length > 4) { o.ten = ('ĐỀ ' + m[1].replace(/\s*MÔN\s*:?\s*TOÁN.*$/i, '').replace(/\s*[-–]\s*$/, '')).toUpperCase(); break; } }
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

  /* ---------------- 4. TRẠNG THÁI + GIAO DIỆN ---------------- */
  const U = { tabs: [], text: '', files: [], L: '', rows: [], ds: 'auto', info: {} };
  function build() {
    const tabs = U.tabs;
    const L = U.L || detectLop(U.text, tabs); U.L = L;
    const hasMt = tabs.some(t => t.kind === 'mt' && t.rows.some(r => r.any));
    // đúng – sai: số ý hay số câu?
    let dsY = U.ds === 'y';
    if (U.ds === 'auto') {
      const srcT = tabs.filter(t => hasMt ? t.kind === 'mt' : true);
      const lab = srcT.some(t => t.rows.some(r => r.c._y));
      let S = 0, multi = false; srcT.forEach(t => t.rows.forEach(r => { const d = r.c.DS; if (!d) return; const v = MUCS.filter(m => d[m]); S += v.reduce((a, m) => a + d[m], 0); if (v.length >= 2) multi = true; }));
      dsY = lab || (S >= 4 && S % 4 === 0 && (S >= 8 || multi));
      U.dsAuto = dsY ? 'y' : 'cau';
    }
    U.dsY = dsY;
    const rows = [];
    tabs.forEach((t, ti) => t.rows.forEach(r => {
      const useCnt = t.kind === 'mt' || !hasMt;
      const c = zc();
      if (useCnt) LOAIS.forEach(l => { const x = r.c[l]; if (!x) return;
        if (l === 'DS' && dsY) { const y = r.c._dsy || {}, o = dsFromY(y.NB || 0, y.TH || 0, (y.VD || 0) + (y.VDC || 0)); MUCS.forEach(m => c.DS[m] += o[m]); }
        else MUCS.forEach(m => c[l][m] += x[m] || 0); });
      const yc = ycParse(r.yc);
      const tong = LOAIS.reduce((s, l) => s + MUCS.reduce((a, m) => a + c[l][m], 0), 0);
      if (!tong && !yc.length) return;
      const prev = (U.rows || []).find(x => x.nd === r.nd && x.ch === r.ch && x.ti === ti && x.L === L);
      rows.push({ ti, ch: r.ch, nd: r.nd, c, yc, tong, k: prev ? prev.k : matchRow(L, r).k, L });
    }));
    // dòng chỉ có yêu cầu cần đạt (bảng đặc tả) → gộp vào dòng ma trận cùng nội dung, khỏi hiện 2 lần
    const out = [];
    rows.forEach(r => {
      if (!r.tong && r.yc.length) { const t = out.find(x => x.tong && K(x.nd) === K(r.nd) && (!r.ch || !x.ch || K(x.ch) === K(r.ch))) || out.find(x => x.tong && x.k && x.k === r.k);
        if (t) { r.yc.forEach(([h, xs]) => { const g = t.yc.find(y => y[0] === h); if (g) xs.forEach(x => { if (!g[1].includes(x)) g[1].push(x); }); else t.yc.push([h, xs.slice()]); }); return; } }
      out.push(r);
    });
    U.rows = out;
  }
  const keyName = (L, k) => { if (!k) return '— bỏ qua dòng này —'; if (k.startsWith('c:')) { const c = ($A.KHO.sgk[L] || []).find(x => x.c === +k.slice(2)); return 'Cả ' + (c ? c.t : 'chương'); } const x = bais(L).find(y => y.k === k); return x ? x.t : k; };
  function opts(L, k) {
    const S = $A.KHO.sgk[L] || [];
    return `<option value="">— bỏ qua dòng này —</option>` + S.map(c => `<optgroup label="${esc(c.t)}"><option value="c:${c.c}"${k === 'c:' + c.c ? ' selected' : ''}>Cả ${esc(c.t.replace(/\..*$/, ''))} (chia đều các bài)</option>${c.b.map(b => `<option value="${c.c}/${b.b}"${k === c.c + '/' + b.b ? ' selected' : ''}>${esc(b.t)}</option>`).join('')}</optgroup>`).join('');
  }
  const sumTxt = c => LOAIS.map(l => { const n = MUCS.reduce((a, m) => a + c[l][m], 0); return n ? `${({ TN: 'TN', DS: 'Đ–S', TLN: 'TLN', TL: 'TL' })[l]} ${n} (${MUCS.filter(m => c[l][m]).map(m => m + ' ' + c[l][m]).join(', ')})` : ''; }).filter(Boolean).join(' · ');
  function draw() {
    const box = $('#mtupres'); if (!box) return;
    if (!U.tabs.length) { box.innerHTML = ''; return; }
    build();
    const L = U.L, rows = U.rows, nMt = U.tabs.filter(t => t.kind === 'mt').length, nDt = U.tabs.filter(t => t.kind === 'dt').length;
    const T = zc(); rows.filter(r => r.k).forEach(r => LOAIS.forEach(l => MUCS.forEach(m => T[l][m] += r.c[l][m])));
    const tong = LOAIS.reduce((s, l) => s + MUCS.reduce((a, m) => a + T[l][m], 0), 0), nYc = rows.filter(r => r.k).reduce((s, r) => s + r.yc.reduce((a, g) => a + g[1].length, 0), 0);
    const hasDS = rows.some(r => r.c.DS && MUCS.some(m => r.c.DS[m]));
    let h = `<div class="mtup-sum"><b>Đã đọc ${esc(U.files.join(', ') || 'bảng dán')}:</b> ${nMt ? nMt + ' bảng ma trận' : ''}${nMt && nDt ? ' + ' : ''}${nDt ? nDt + ' bảng đặc tả' : ''} · <b>${tong} câu</b>${nYc ? ` · ${nYc} yêu cầu cần đạt` : ''}.<br>${sumTxt(T) || '<span class="warn">Chưa đọc được số câu – thầy cô kiểm tra bảng có các cột Biết / Hiểu / Vận dụng (hoặc NB / TH / VD / VDC).</span>'}</div>`;
    h += `<div class="row" style="margin:10px 0"><label class="hint" for="mtupL">Khối lớp</label><select id="mtupL">${$A.XLOPS.filter(x => +x >= 1).map(x => `<option value="${x}"${x === L ? ' selected' : ''}>Toán ${x}</option>`).join('')}</select>`
      + (hasDS ? `<label class="hint" for="mtupds" style="margin-left:8px">Cột Đúng – Sai ghi</label><select id="mtupds"><option value="auto"${U.ds === 'auto' ? ' selected' : ''}>Tự nhận (${U.dsAuto === 'y' ? 'số ý' : 'số câu'})</option><option value="y"${U.ds === 'y' ? ' selected' : ''}>Số ý (4 ý = 1 câu)</option><option value="cau"${U.ds === 'cau' ? ' selected' : ''}>Số câu</option></select>` : '') + `</div>`;
    h += `<div class="scroll"><table class="mt mtrv"><thead><tr><th>Dòng trong file</th><th>Ghép với bài (SGK KNTT)</th><th>Số câu</th><th>Yêu cầu cần đạt</th></tr></thead><tbody>`
      + rows.map((r, i) => `<tr class="${r.k ? '' : 'skip'}"><td class="nm">${r.ch && r.ch !== r.nd ? `<span class="hint">${esc(r.ch)}</span><br>` : ''}${esc(r.nd || r.ch)}</td><td><select data-ri="${i}" aria-label="Ghép dòng ${i + 1} với bài">${opts(L, r.k)}</select></td><td style="text-align:left;font-size:12.5px">${r.tong ? esc(sumTxt(r.c)) : '<span class="hint">chỉ có đặc tả</span>'}</td><td style="text-align:left;font-size:12.5px">${r.yc.length ? r.yc.map(g => `<b>${esc(g[0])}:</b> ${g[1].length}`).join(' · ') : '–'}</td></tr>`).join('')
      + `</tbody></table></div>`;
    const miss = rows.filter(r => !r.k && r.tong).length;
    if (miss) h += `<p class="warn" style="margin:8px 0 0">${miss} dòng chưa ghép được với bài nào – thầy cô chọn bài ở cột "Ghép với bài", không thì dòng đó bị bỏ qua.</p>`;
    h += `<div class="row" style="margin-top:12px"><button class="btn gold" id="mtupgo">✅ Áp dụng và soạn đề</button><button class="btn ghost" id="mtupap">Chỉ điền vào ma trận (để chỉnh thêm)</button><button class="btn ghost" id="mtupx">Bỏ file đã tải</button></div>`;
    box.innerHTML = h;
  }
  async function readFiles(fl, st) {
    const errs = []; let got = 0;
    const isAI = f => /\.(pdf|png|jpe?g|webp|gif|bmp|heic|heif|tiff?)$/i.test(f.name) || /^image\//.test(f.type) || f.type === 'application/pdf';
    const ai = fl.filter(isAI); fl = fl.filter(f => !isAI(f));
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
  function reset() { Object.assign(U, { tabs: [], text: '', files: [], L: '', rows: [], ds: 'auto', info: {}, Lset: false }); draw(); }

  /* ---------------- 5. ÁP DỤNG VÀO MA TRẬN BƯỚC 4 ---------------- */
  async function apply(go) {
    build(); const L = U.L, rows = U.rows.filter(r => r.k);
    if (!rows.length) { $A.toast('Chưa có dòng nào được ghép với bài – thầy cô chọn bài ở cột "Ghép với bài".'); return; }
    if ($A.XS.L !== L) await $A.setLop(L);
    const chB = c => (($A.XS.chs.find(x => x.c === c) || { b: [] }).b).filter(b => b.b).map(b => c + '/' + b.b);
    const keysOf = k => k.startsWith('c:') ? chB(+k.slice(2)) : [k];
    $A.XS.gran = 'bai'; $$('#quick [data-gran]').forEach(x => x.setAttribute('aria-pressed', x.dataset.gran === 'bai'));
    $A.XS.scope = new Set(); rows.forEach(r => keysOf(r.k).forEach(k => $A.XS.scope.add(k)));
    $$('#quick [data-qi]').forEach(b => b.setAttribute('aria-pressed', false)); $A.syncTree();
    $A.XS.av = {}; $A.XS.M = {}; $A.rowsOf().forEach(k => { $A.XS.M[k] = {}; LOAIS.forEach(l => $A.XS.M[k][l] = zz()); });
    const ycd = {};
    rows.forEach(r => {
      const ks = keysOf(r.k).filter(k => $A.XS.M[k]); if (!ks.length) return;
      LOAIS.forEach(l => MUCS.forEach(m => {
        let n = r.c[l][m]; if (!n) return;
        if (ks.length === 1) { $A.XS.M[ks[0]][l][m] += n; return; }
        const ord = ks.slice().sort((a, b) => $A.availOf(b, l, m) - $A.availOf(a, l, m));   // cả chương: chia vào các bài có nhiều câu nhất
        for (let i = 0; n > 0; i++, n--) $A.XS.M[ord[i % ord.length]][l][m]++;
      }));
      if (r.yc.length) ks.forEach(k => { const cur = ycd[k] || []; r.yc.forEach(([h, xs]) => { const g = cur.find(x => x[0] === h); if (g) xs.forEach(x => { if (!g[1].includes(x)) g[1].push(x); }); else cur.push([h, xs.slice()]); }); ycd[k] = cur; });
    });
    $A.XS.ycd = ycd; $A.XS.ycdSrc = U.files.join(', ') || 'bảng dán';
    LOAIS.forEach(l => MUCS.forEach(m => $A.XS.parts[l][m] = $A.rowsOf().reduce((s, k) => s + $A.XS.M[k][l][m], 0)));
    $A.XS.pre = 'tudo'; $$('#presets .pre').forEach(y => y.setAttribute('aria-pressed', y.dataset.p === 'tudo'));
    const I = U.info;
    if (I.ten) { $('#xten').value = I.ten; $A.saveField($('#xten')); }
    if (I.tg) { $('#xtg').value = I.tg; $A.saveField($('#xtg')); }
    if (I.nam) { $('#xnam').value = I.nam; $A.saveField($('#xnam')); }
    $A.drawParts(); $A.drawMatrix(); note(); $A.saveXS();
    if (go) { const R = $A.rowsOf(); if (R.length) { await $A.genRun('cung')(); $A.toast('Đã soạn đề theo ma trận + bản đặc tả thầy cô tải lên. Tab "Ma trận – Đặc tả" dùng đúng yêu cầu cần đạt của thầy cô.', 6000); } }
    else { $('#mt').scrollIntoView({ behavior: 'smooth', block: 'center' }); $A.toast('Đã điền ma trận tải lên vào bước 4 – thầy cô chỉnh thêm rồi bấm Tạo đề.', 5000); }
  }
  function note() {
    let el = $('#mtupnote'); const mt = $('#mtnote'); if (!mt) return;
    if (!el) { el = document.createElement('p'); el.id = 'mtupnote'; el.className = 'hint'; el.style.margin = '8px 0 0'; mt.parentNode.after(el); }
    const n = $A.XS && $A.XS.ycd ? Object.keys($A.XS.ycd).filter(k => $A.rowsOf().includes(k)).length : 0;
    el.innerHTML = n ? `📎 Đang dùng bản đặc tả tải lên (${esc($A.XS.ycdSrc || 'file của thầy cô')}): ${n} bài có yêu cầu cần đạt riêng – app ưu tiên câu khớp từng yêu cầu. <button class="btn ghost" id="mtupclr" style="min-height:32px;padding:4px 10px">Bỏ đặc tả tải lên</button>` : '';
  }

  /* ---------------- 6. BỐC CÂU THEO YÊU CẦU CẦN ĐẠT ---------------- */
  const YSTOP = new Set('nhan biet thong hieu van dung cao duoc cac cua va mot so the hien neu xac dinh tinh giai quyet bai toan don gian lien quan den trong voi cho hieu dung khi la co nhung tu ve hs hoc sinh biet cach thuc hien phat bieu mo ta nhan dang vi du thuc te thuc tien phuc tap tinh duoc tim duoc'.split(' '));
  function ycScore(q, line) {
    if (!q._yq) q._yq = ' ' + K((typeof $A.dgTen === 'function' ? $A.dgTen(q) : '') + ' ' + (q.dang || '') + ' ' + (q.nd || '')) + ' ';
    const w = K(line).split(' ').filter(Boolean); let s = 0;
    for (let i = 0; i + 1 < w.length; i++) { if (YSTOP.has(w[i]) && YSTOP.has(w[i + 1])) continue; if (q._yq.includes(' ' + w[i] + ' ' + w[i + 1] + ' ')) s += 3; }
    for (const x of w) if (x.length > 1 && !YSTOP.has(x) && q._yq.includes(' ' + x + ' ')) s += 1;
    return s;
  }
  G.ycdChon = function (k, m, arr, n) {
    const g = $A.XS && $A.XS.ycd && $A.XS.ycd[$A.bkey(k)]; if (!g || !g.length || n <= 0) return arr.slice(0, n);
    const want = { NB: ['Nhận biết'], TH: ['Thông hiểu'], VD: ['Vận dụng', 'Vận dụng cao'], VDC: ['Vận dụng cao', 'Vận dụng'] }[m] || [];
    let lines = g.filter(x => want.includes(x[0])).flatMap(x => x[1]);
    if (!lines.length) lines = g.filter(x => x[0] === 'Nội dung').flatMap(x => x[1]);
    if (!lines.length) return arr.slice(0, n);
    const pick = [], used = new Set(), goc = new Set(), gO = q => String(q.goc || q.ma || q.id);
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

  /* ---------------- 7. GẮN GIAO DIỆN VÀO MỤC "ĐỀ THI" ---------------- */
  function mount() {
    const sec = $('#xuat'), sub = sec && sec.querySelector('.sub'); if (!sec || !sub || $('#mtup')) return;
    const d = document.createElement('div'); d.className = 'card noprint'; d.id = 'mtup';
    d.innerHTML = `<h2><span class="step">⇪</span>Soạn đề theo ma trận + bản đặc tả của thầy cô <span class="hint" style="font-weight:400">– không bắt buộc</span></h2>
      <p class="hint" style="margin:0 0 10px">Tải file ma trận và/hoặc bản đặc tả – <b>Word, Excel, PDF hay ảnh chụp đều được</b> (tải nhiều file một lúc), hoặc copy bảng trong Word / Excel / Google Sheets (hay ảnh chụp màn hình bảng) rồi dán vào ô bên cạnh. PDF, ảnh do AI đọc nên cần đăng nhập tài khoản thành viên (kể cả dùng thử 1 tuần). App tự nhận khối lớp, bài, số câu từng hình thức × mức độ và yêu cầu cần đạt, rồi soạn đề đúng ma trận đó. Chưa có mẫu? Lập ma trận ở bước 2–4, bấm <b>Xuất ma trận (Word)</b>, sửa số trong file rồi tải lên lại.</p>
      <div class="row"><label class="btn gold" style="cursor:pointer">📤 Tải file ma trận / đặc tả<input type="file" id="mtupf" accept=".docx,.xlsx,.xlsm,.csv,.htm,.html,.doc,.xls,.ods,.odt,.rtf,.pdf,image/*" multiple hidden></label><div id="mtpaste" class="mtpaste" contenteditable="true" role="textbox" aria-label="Dán bảng ma trận vào đây" data-ph="…hoặc bấm vào đây rồi dán (Ctrl+V) bảng ma trận / đặc tả"></div></div>
      <p class="hint" id="mtupmsg" style="margin:8px 0 0"></p><div id="mtupres"></div>`;
    sub.after(d);
    const st = document.createElement('style');
    st.textContent = '.mtpaste{flex:1;min-width:220px;min-height:44px;border:1.5px dashed var(--line);border-radius:12px;padding:10px 12px;font-size:13.5px;color:var(--mute);max-height:120px;overflow:hidden}.mtpaste:empty:before{content:attr(data-ph)}.mtpaste:focus{outline:2px solid var(--gold);color:var(--ink)}.mtup-sum{margin-top:12px;background:var(--soft);border-radius:12px;padding:10px 12px;font-size:14px;line-height:1.55}.mtrv td.nm{min-width:220px}.mtrv select{max-width:320px;font-size:13px}.mtrv tr.skip td{opacity:.55}#mtupres .row select{width:auto;min-width:150px;max-width:100%}#mtupmsg .busy{border-color:rgba(14,36,82,.2);border-top-color:#0E2452;vertical-align:-3px;margin-right:4px}';
    document.head.appendChild(st);
    const msg = (t, bad) => { const m = $('#mtupmsg'); m.innerHTML = t; m.className = bad ? 'warn' : 'hint'; };
    const after = r => { if (r.errs.length) msg(r.errs.map(esc).join('<br>'), !r.got); else msg(''); draw(); if (r.got) $('#mtupres').scrollIntoView({ behavior: 'smooth', block: 'nearest' }); };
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
      if (s.dataset.ri) { const r = U.rows[+s.dataset.ri]; if (r) r.k = s.value; s.closest('tr').className = s.value ? '' : 'skip'; return; }
      if (s.id === 'mtupL') { U.L = s.value; U.Lset = true; U.rows = []; draw(); }
      if (s.id === 'mtupds') { U.ds = s.value; draw(); }
    });
    $('#mtupres').addEventListener('click', e => {
      const b = e.target.closest('button'); if (!b) return;
      if (b.id === 'mtupgo') apply(true); else if (b.id === 'mtupap') apply(false); else if (b.id === 'mtupx') { reset(); msg(''); }
    });
    document.addEventListener('click', e => { if (e.target.id === 'mtupclr') { $A.XS.ycd = {}; $A.XS.ycdSrc = ''; $A.saveXS(); note(); $A.toast('Đã bỏ bản đặc tả tải lên – bản đặc tả dùng yêu cầu cần đạt mặc định theo chương trình.'); } });
    // cập nhật dòng ghi chú mỗi khi ma trận vẽ lại
    new MutationObserver(() => { if ($A.XS) note(); }).observe($('#mtnote'), { childList: true });
  }
  async function INIT_OK() { for (let i = 0; i < 100 && (!$A.KHO || !$A.XS); i++) await new Promise(r => setTimeout(r, 100)); if ($A.LT_READY) await $A.LT_READY; }
  G.MTUP = { aiRead, readDocx, readXlsx, readHtml, readCsv, analyze, cntOf, ycParse, matchRow, detectLop, detectInfo, dsFromY, U, build, addResult, apply };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', mount); else mount();
})(window);
