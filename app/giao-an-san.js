// Giáo án soạn sẵn theo tuần (KNTT) – bản web 237 (sửa bảng 2/3 cột tự ngắt trang)
// Nội dung lưu dạng dữ liệu song ngữ; app tự dựng Word/PDF theo kiểu trình bày (4 mục / 2 cột / 3 cột) và ngôn ngữ giáo viên chọn,
// điền sẵn trường, tổ, họ tên giáo viên (mục Thông tin giáo viên) và ngày soạn.
(function () {
  const host = document.getElementById('gasan');
  if (!host) return;
  const $ = s => host.querySelector(s);
  const esc2 = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const st = (k, v) => { try { if (v === undefined) return localStorage.getItem('gvapp_gasan_' + k); localStorage.setItem('gvapp_gasan_' + k, v); } catch (e) {} };
  let DS = null, LOP = st('lop') || '', TUAN = 0, NN = st('nn') || 'vi', COT = st('cot') || '4muc';
  const CACHE = {};
  const A = () => window.__app || {};
  const NNL = { vi: 'Tiếng Việt', en: 'English', bi: 'Song ngữ' }, COTL = { '4muc': '4 mục a) b) c) d)', '2cot': '2 cột', '3cot': '3 cột' };

  // ---------- dựng khối nội dung theo ngôn ngữ + kiểu trình bày ----------
  function dung(d, L, cot) {
    const T = p => (L === 'en' ? p[1] : p[0]);
    const Hd = p => (L === 'bi' ? `${p[0]} · ${p[1].replace(/^(\d+\.|[IVX]+\.)\s+/, '')}` : T(p));
    const LB = (v, e) => (L === 'en' ? e : L === 'bi' ? `${v.replace(/:$/, '')} (${e.replace(/^[a-d]\)\s*/, '').replace(/:$/, '')}):` : v);
    const out = [];
    const para = (arr, lb, s, o = {}) => {
      if (L === 'bi') { arr.push(Object.assign({ t: 'p', lb: lb ? lb[0] : '', s: s[0] }, o)); if (s[1]) arr.push(Object.assign({ t: 'p', lb: lb ? lb[1] : '', s: s[1], i: true }, o)); }
      else arr.push(Object.assign({ t: 'p', lb: lb ? T(lb) : '', s: T(s) }, o));
    };
    const li = (arr, lb, s) => {
      if (L === 'bi') { arr.push({ t: 'li', lb: lb ? lb[0] : '', s: s[0] }); arr.push({ t: 'li', lb: lb ? lb[1] : '', s: s[1], i: true }); }
      else arr.push({ t: 'li', lb: lb ? T(lb) : '', s: T(s) });
    };
    const box = (arr, s) => arr.push({ t: 'box', s: L === 'bi' ? s[0] + '\n' + s[1] : T(s) });
    const SOL = { vi: ['Bước', 'Kết luận:', 'Lời giải:'], en: ['Step', 'Conclusion:', 'Solution:'] };
    const exNd = (arr, x) => para(arr, x.lab, x.stmt);
    const exSp = (arr, x) => {
      arr.push({ t: 'p', lb: L === 'en' ? 'Solution:' : L === 'bi' ? 'Lời giải (Solution):' : 'Lời giải:', s: '' });
      if (x.fa === 0 && x.fig) arr.push(x.fig);
      x.steps.forEach((s2, n) => { para(arr, [`Bước ${n + 1}:`, `Step ${n + 1}:`], s2); if (x.fa === n + 1 && x.fig) arr.push(x.fig); });
      para(arr, ['Kết luận:', 'Conclusion:'], x.kl);
    };
    const generic = (arr, b, sp) => {      // sp: mảng nhận lời giải (trong hoạt động) hoặc null
      switch (b.t) {
        case 'p': para(arr, b.lb, b.s); break;
        case 'ul': b.it.forEach(x => li(arr, x.lb, x.s)); break;
        case 'kn': para(arr, b.lb, ['', '']); box(arr, b.s); break;
        case 'img': arr.push(b); break;
        case 'tbl': arr.push({ t: 'tbl', head: b.head.map(h => L === 'bi' ? `${h[0]} / ${h[1]}` : T(h)), w: b.head.length === 2 ? [.4, .6] : b.head.map(() => 1 / b.head.length),
          rows: b.rows.map(r => r.map(c => { const a = []; para(a, null, c); return a; })) }); break;
        case 'ex': exNd(arr, b); exSp(sp || arr, b); break;
        case 'h2': arr.push({ t: 'h1', s: Hd(b.s) }); break;
        case 'h3': arr.push({ t: 'h2', s: Hd(b.s) }); break;
        case 'lines': arr.push({ t: 'lines', n: b.n }); break;
        case 'pb': arr.push({ t: 'pb' }); break;
      }
    };
    const NM = [['Chuyển giao nhiệm vụ', 'Assigning the task'], ['Thực hiện nhiệm vụ', 'Carrying out the task'], ['Báo cáo, thảo luận', 'Reporting and discussing'], ['Kết luận, nhận định', 'Concluding and assessing']];
    const hoatDong = (a) => {
      out.push({ t: 'h2', s: Hd(a.h) });
      para(out, ['a) Mục tiêu:', 'a) Objective:'], a.mt);
      const nd = [], sp = [];
      a.body.forEach(b => generic(nd, b, sp));
      para(out, ['b) Nội dung:', 'b) Content:'], a.nd); nd.forEach(x => out.push(x));
      if (cot === '4muc') {
        para(out, ['c) Sản phẩm:', 'c) Expected outcome:'], a.sp); sp.forEach(x => out.push(x));
        out.push({ t: 'p', lb: LB('d) Tổ chức thực hiện:', 'd) Implementation:'), s: '', kn: true });
        a.st.forEach((x, i) => { if (L === 'bi') { out.push({ t: 'li', lb: `Bước ${i + 1} – ${NM[i][0]}:`, s: x.raw[0] }); out.push({ t: 'li', lb: `Step ${i + 1} – ${NM[i][1]}:`, s: x.raw[1], i: true }); }
          else out.push({ t: 'li', lb: L === 'en' ? `Step ${i + 1} – ${NM[i][1]}:` : `Bước ${i + 1} – ${NM[i][0]}:`, s: T(x.raw) }); });
        return;
      }
      out.push({ t: 'p', lb: L === 'en' ? 'c) Expected outcome:' : L === 'bi' ? 'c) Sản phẩm (Expected outcome):' : 'c) Sản phẩm:', s: L === 'en' ? 'see the Expected outcome column.' : 'như cột Sản phẩm dự kiến.' });
      out.push({ t: 'p', lb: LB('d) Tổ chức thực hiện:', 'd) Implementation:'), s: '', kn: true });
      const spCol = []; para(spCol, null, a.sp); sp.forEach(x => spCol.push(x));
      const bt = (i) => ({ t: 'h3', s: L === 'en' ? `Step ${i + 1}: ${NM[i][1]}` : L === 'bi' ? `Bước ${i + 1}: ${NM[i][0]} (${NM[i][1]})` : `Bước ${i + 1}: ${NM[i][0]}` });
      const H2 = { vi: ['Hoạt động của GV và HS', 'Sản phẩm dự kiến'], en: ['Teacher and student activities', 'Expected outcome'] };
      const H3 = { vi: ['Hoạt động của GV', 'Hoạt động của HS', 'Sản phẩm dự kiến'], en: ["Teacher's activities", "Students' activities", 'Expected outcome'] };
      const head = (h) => (L === 'en' ? h.en : L === 'bi' ? h.vi.map((v, i) => `${v} (${h.en[i]})`) : h.vi);
      // bản 237: mỗi Bước một hàng, cột Sản phẩm chia xuống các hàng → bảng tự ngắt trang, không còn trắng trang
      const hang = (st, sp2) => (A().gaRows ? A().gaRows(st, sp2) : { rows: [st.reduce((m, r) => m.map((c, k) => c.concat(r[k])), st[0].map(() => [])).concat([sp2])] });
      if (cot === '2cot') {
        const st2 = a.st.map((x, i) => { const c1 = [bt(i)]; li(c1, null, x.gv); li(c1, null, x.hs); return [c1]; });
        out.push(Object.assign({ t: 'tbl', head: head(H2), w: [.52, .48] }, hang(st2, spCol)));
      } else {
        const st3 = a.st.map((x, i) => { const c1 = [bt(i)], c2 = [{ t: 'h3', s: L === 'en' ? `Step ${i + 1}` : `Bước ${i + 1}` }]; para(c1, null, x.gv); para(c2, null, x.hs); return [c1, c2]; });
        out.push(Object.assign({ t: 'tbl', head: head(H3), w: [.31, .29, .40] }, hang(st3, spCol)));
      }
    };
    const to = (document.getElementById('gto') || {}).value || 'Toán – Tin', ngay = (document.getElementById('gngay') || {}).value || '…/…/……';
    const gv = (A().GV ? A().GV() : null) || {}, dv = (gv.dv || '……………………').toUpperCase(), ten = gv.ten || '……………………';
    const tenBai = d.ten.map(x => x.replace(/^(Bài|Lesson)\s*(\d+)\.\s*/, (m, a, n) => `${a.toUpperCase()} ${n}. `).toUpperCase());
    d.blocks.forEach(b => {
      if (b.t === 'tiet') {
        if (out.length) out.push({ t: 'pb' });   // bản 238: mỗi tiết sang trang mới
        out.push({ t: 'hdr2', l: L === 'en' ? [`SCHOOL: ${dv}`, `DEPARTMENT: ${to.toUpperCase()}`] : [`TRƯỜNG: ${dv}`, `TỔ: ${to.toUpperCase()}`], r: [L === 'en' ? 'Teacher:' : 'Họ và tên giáo viên:', ten] });
        out.push({ t: 'p', s: (L === 'en' ? 'Date of planning: ' : 'Ngày soạn: ') + ngay, i: true });
        out.push({ t: 'title', s: L === 'en' ? 'LESSON PLAN' : L === 'bi' ? 'KẾ HOẠCH BÀI DẠY · LESSON PLAN' : 'KẾ HOẠCH BÀI DẠY' });
        out.push({ t: 'title', s: L === 'en' ? tenBai[1] : tenBai[0] });
        if (L === 'bi') out.push({ t: 'sub', s: tenBai[1] });
        out.push({ t: 'sub', s: L === 'en' ? `Subject: Mathematics; Grade ${d.lop}` : `Môn học: Toán; lớp: ${d.lop}${L === 'bi' ? ` (Mathematics – Grade ${d.lop})` : ''}` });
        out.push({ t: 'sub', s: L === 'en' ? `Period ${b.k}/${b.n}: ${b.ten[1]} · Duration: 1 period (45 minutes)` : `Tiết ${b.k}/${b.n}: ${b.ten[0]} · Thời gian thực hiện: 1 tiết (45 phút)` });
        if (L === 'bi') out.push({ t: 'sub', s: `Period ${b.k}/${b.n}: ${b.ten[1]}` });
      } else if (b.t === 'hd') hoatDong(b);
      else generic(out, b, null);
    });
    if (L !== 'vi') {
      out.push({ t: 'h1', s: L === 'en' ? 'Appendix: classroom language and glossary' : 'Phụ lục: ngôn ngữ lớp học và thuật ngữ (Classroom language – Glossary)', pbb: true });
      const bang = (rows) => ({ t: 'tbl', head: ['Tiếng Việt', 'English'], w: [.5, .5], rows: rows.map(r => [[{ t: 'p', s: r[0] }], [{ t: 'p', s: r[1] }]]) });
      out.push({ t: 'h2', s: L === 'en' ? 'Classroom language' : 'Ngôn ngữ lớp học (Classroom language)' }, bang(d.cl));
      out.push({ t: 'h2', s: L === 'en' ? 'Glossary' : 'Bảng thuật ngữ (Glossary)' }, bang(d.gl));
    }
    return out;
  }

  async function lay(file) {
    if (!CACHE[file]) CACHE[file] = await (await fetch(`giao-an/data/${file}.json?v=225`, { cache: 'no-cache' })).json();
    return CACHE[file];
  }
  const tenFile = (b) => `Giao_an_Toan${LOP}_${(A().slug ? A().slug(b.ten) : b.file)}_${{ vi: 'Viet', en: 'English', bi: 'Song_ngu' }[NN]}_${COT}`;
  const plain = () => (A().gaPlain ? A().gaPlain() : false);

  async function xem(b) {
    const P = $('#gs-paper'); $('#gs-prev').hidden = false; $('#gs-prevten').textContent = `${b.ten} · ${NNL[NN]} · ${COTL[COT]}`;
    P.innerHTML = '<p class="hint">Đang dựng giáo án…</p>';
    P.innerHTML = A().blocksHTML(dung(await lay(b.file), NN, COT));
    if (window.MathJax && MathJax.typesetPromise) { try { await MathJax.startup.promise; await MathJax.typesetPromise([P]); } catch (e) {} }
    $('#gs-prev').scrollIntoView({ behavior: 'smooth' });
  }
  async function word(b) { const a = A(); if (a.needDocx && !a.needDocx()) return; await a.saveFile(tenFile(b) + '.docx', await a.blocksToFile(dung(await lay(b.file), NN, COT), { plain: plain() })); }
  async function pdf(b) { const a = A(); await a.saveFile(tenFile(b) + '.pdf', await a.pdfFromHTML(a.blocksHTML(dung(await lay(b.file), NN, COT)), { plain: plain() })); }

  function ve() {
    const lops = Object.keys(DS.lop);
    if (!DS.lop[LOP]) LOP = lops[lops.length - 1];
    $('#gs-lop').innerHTML = lops.map(l => `<button class="chip" data-gsl="${l}" aria-pressed="${l === LOP}">Lớp ${l}</button>`).join('');
    const ds = DS.lop[LOP] || [];
    const maxT = Math.max(...ds.flatMap(b => Object.keys(b.tuan).map(Number)));
    $('#gs-tuan').innerHTML = `<button class="chip" data-gst="0" aria-pressed="${TUAN === 0}">Tất cả</button>` +
      Array.from({ length: maxT }, (_, i) => `<button class="chip" data-gst="${i + 1}" aria-pressed="${TUAN === i + 1}">Tuần ${i + 1}</button>`).join('');
    $('#gs-nn').innerHTML = Object.entries(NNL).map(([k, t]) => `<button class="chip" data-gsn="${k}" aria-pressed="${k === NN}">${t}</button>`).join('');
    $('#gs-cot').innerHTML = Object.entries(COTL).map(([k, t]) => `<button class="chip" data-gsc="${k}" aria-pressed="${k === COT}">${t}</button>`).join('');
    const list = ds.filter(b => !TUAN || b.tuan[TUAN]);
    $('#gs-list').innerHTML = list.map(b => {
      const pb = Object.entries(b.tuan).map(([t, s]) => `Tuần ${t}: ${s}`).join(' · ');
      return `<div class="gs-bai"><div class="gs-ten"><b>${esc2(b.ten)}</b><span>${b.tiet} tiết · ${esc2(pb)}</span></div>` +
        `<div class="gs-ban"><button class="btn ghost" data-gsx="${b.file}">Xem trước</button><button class="btn gold" data-gsw="${b.file}">Tải Word</button><button class="btn ghost" data-gsp="${b.file}">Tải PDF</button></div></div>`;
    }).join('') || '<p class="hint">Tuần này chưa có giáo án soạn sẵn.</p>';
    $('#gs-note').textContent = `Cập nhật ${DS.cap_nhat} · ${DS.ghi_chu}. Trường, tổ, họ tên lấy từ mục Thông tin giáo viên; ngày soạn lấy ở ô Ngày soạn bên dưới.`;
  }
  const tim = f => (DS.lop[LOP] || []).find(b => b.file === f);

  host.addEventListener('click', e => {
    const g = (a) => e.target.closest(`[${a}]`);
    let x;
    if ((x = g('data-gsl'))) { LOP = x.dataset.gsl; TUAN = 0; st('lop', LOP); ve(); }
    else if ((x = g('data-gst'))) { TUAN = +x.dataset.gst; ve(); }
    else if ((x = g('data-gsn'))) { NN = x.dataset.gsn; st('nn', NN); ve(); if (!$('#gs-prev').hidden && host._last) xem(host._last); }
    else if ((x = g('data-gsc'))) { COT = x.dataset.gsc; st('cot', COT); ve(); if (!$('#gs-prev').hidden && host._last) xem(host._last); }
    else if ((x = g('data-gsx'))) { host._last = tim(x.dataset.gsx); xem(host._last); }
    else if ((x = g('data-gsw'))) { const b = tim(x.dataset.gsw); A().withBusy(x, () => word(b)); }
    else if ((x = g('data-gsp'))) { const b = tim(x.dataset.gsp); A().withBusy(x, () => pdf(b)); }
    else if (g('data-gsclose')) { $('#gs-prev').hidden = true; }
  });

  fetch('giao-an/danh-sach.json?v=225', { cache: 'no-cache' })
    .then(r => r.json()).then(d => { DS = d; ve(); })
    .catch(() => { $('#gs-list').innerHTML = '<p class="hint">Chưa tải được danh sách giáo án. Thầy cô bấm Ctrl+F5 rồi thử lại.</p>'; });
  window.GASAN_DUNG = dung;   // dùng khi kiểm thử
})();
