/* =====================================================================
   APP GIÁO VIÊN – QUY HOẠCH LẠI GIAO DIỆN CHO ÍT NÚT (bản 308, 10/12/2026)
   Thầy Phùng: "app nhiều nút quá làm giáo viên rối – quy hoạch lại cho khoa học, ít nút mà đủ tác dụng".
   • Thanh mục 13 nút → 5 nhóm: Soạn đề · Soạn bài · Lớp học · Kho của tôi · Tài khoản.
     Mỗi nhóm có thanh mục con ở đầu trang (Ví dụ Soạn đề → "Từ kho của app" | "Từ file của thầy cô").
   • Các nút mục cũ vẫn nằm trong #nav (ẩn) – nhóm mới bấm hộ nút cũ, nên mọi chức năng, khoá trợ giảng,
     mục admin "Kho đề & tài liệu"… chạy y như trước.
   • Khung xem trước: 4–5 nút tải gộp thành 1 nút "⬇ Tải về" (Word/PDF bản đang xem, bộ Word/PDF .zip,
     gộp 1 file Word kèm ma trận); 9 tab Lý thuyết + BTVN thành 2 hàng chọn: Phiếu × Bản.
   • Ô dùng thử gọn lại; "Trang web", "Công cụ giảng" thành liên kết nhỏ; bỏ thẻ "📁 Mở các tài liệu đã tạo"
     lặp lại ở cuối mỗi mục (đã có nhóm Kho của tôi).
   ===================================================================== */
(function () {
  'use strict';
  const A = window.__app || {}, show = A.show, VIEWS = A.VIEWS;
  const nav = document.getElementById('nav'), main = document.getElementById('view'), rail = document.querySelector('.rail');
  if (!nav || !main || !rail || typeof show !== 'function' || !Array.isArray(VIEWS)) return;
  const $ = (s, r) => (r || document).querySelector(s), $$ = (s, r) => [...(r || document).querySelectorAll(s)];
  const laThay = () => typeof A.laAdmin === 'function' && A.laAdmin();

  /* ---------------- CSS ---------------- */
  const css = document.createElement('style'); css.id = 'qhcss';
  css.textContent = `
#nav{display:none!important}#gvchip{display:none!important}
.qhnav{display:flex;flex-direction:column;gap:4px;padding:12px 10px;flex:1}
.qhnav button{display:flex;align-items:center;gap:12px;width:100%;border:0;background:none;color:#DCE2F2;padding:12px 12px;border-radius:12px;cursor:pointer;text-align:left;font:inherit;font-weight:600;font-size:15.5px;min-height:50px}
.qhnav button svg{width:22px;height:22px;flex:none;stroke:currentColor;fill:none;stroke-width:1.8}
.qhnav button small{display:block;font-weight:500;font-size:12px;color:#9fb0d3;margin-top:1px;line-height:1.3}
.qhnav button:hover{background:rgba(255,255,255,.07)}
.qhnav button[aria-current=true]{background:rgba(201,162,39,.18);color:#fff;box-shadow:inset 3px 0 0 var(--gold)}
.qhnav button[aria-current=true] small{color:#F1D27A}
.qhnav button.qhdim{opacity:.35;filter:grayscale(.8)}
.qhlinks{display:flex;gap:6px;padding:8px 10px 14px;border-top:1px solid rgba(241,210,122,.25)}
.qhlinks a{flex:1;white-space:nowrap;display:flex;align-items:center;justify-content:center;gap:6px;padding:8px 6px;border-radius:10px;color:#F1D27A!important;text-decoration:none!important;font-size:12px;font-weight:600;border:1px solid rgba(241,210,122,.35)}
.qhlinks a:hover{background:rgba(241,210,122,.12)}.qhlinks svg{width:16px;height:16px;stroke:currentColor;fill:none;stroke-width:1.8}
.rail .brand a.qhweb{color:inherit;text-decoration:none}
.rail .brand .dt-chip{font-size:11.5px;padding:4px 8px}.rail .brand .dt-tvlink{font-size:11px}.rail .brand .dt-acc{margin-top:6px}
.rail .brand .dt-acc button{font-size:11.5px;padding:4px 9px}.rail .brand .qhan{display:none!important}
.qhsub{display:flex;gap:8px;flex-wrap:wrap;margin:0 0 18px;padding:6px;border:1px solid var(--line);border-radius:16px;background:var(--panel)}
.qhsub button,.qhsub a{flex:1 1 180px;display:flex;flex-direction:column;align-items:flex-start;gap:2px;border:0;background:none;color:var(--ink);padding:10px 14px;border-radius:12px;cursor:pointer;text-align:left;font:inherit;font-weight:700;font-size:15px;text-decoration:none!important;min-height:52px}
.qhsub small{font-weight:500;font-size:12.5px;opacity:.72}
.qhsub button:hover,.qhsub a:hover{background:rgba(201,162,39,.12)}
.qhsub [aria-current=true]{background:var(--navy);color:#fff}.qhsub [aria-current=true] small{opacity:.85;color:#F1D27A}
:root[data-theme=dark] .qhsub [aria-current=true]{background:var(--gold);color:var(--navy)}:root[data-theme=dark] .qhsub [aria-current=true] small{color:var(--navy)}
.tlday{display:none!important}
.qhmore{position:relative}.qhmore>summary{list-style:none;cursor:pointer}.qhmore>summary::-webkit-details-marker{display:none}
.qhmorem{position:absolute;right:0;top:calc(100% + 6px);z-index:30;background:var(--panel);border:1px solid var(--line);border-radius:14px;box-shadow:0 16px 40px rgba(0,0,0,.2);padding:10px;width:min(300px,90vw)}
.qhmorem .row{flex-direction:column;align-items:stretch}.qhmorem .btn{justify-content:center}
#lh .qhhub{display:grid;grid-template-columns:repeat(auto-fit,minmax(260px,1fr));gap:16px}
#lh .qhhub a,#lh .qhhub button{display:block;text-align:left;border:2px solid #e6d7a8;border-radius:18px;background:var(--panel);padding:20px;cursor:pointer;font:inherit;color:var(--ink);text-decoration:none!important}
#lh .qhhub a:hover,#lh .qhhub button:hover{border-color:var(--gold);box-shadow:0 0 0 3px rgba(212,175,55,.2)}
#lh .qhhub b{display:block;font-size:19px;margin-bottom:6px}#lh .qhhub span{font-size:14px;opacity:.8;line-height:1.5}
.qhdl{position:relative;display:inline-block}
.qhdlm{position:absolute;right:0;top:calc(100% + 6px);z-index:30;width:min(400px,92vw);background:var(--panel);color:var(--ink);border:1px solid var(--line);border-radius:16px;box-shadow:0 16px 40px rgba(0,0,0,.22);padding:12px}
.qhdlm[hidden]{display:none}
.qhdlm h4{margin:4px 2px 8px;font-size:12.5px;text-transform:uppercase;letter-spacing:.04em;opacity:.65}
.qhdlm .qhr{display:flex;gap:8px;flex-wrap:wrap;margin-bottom:12px}.qhdlm .qhr .btn{flex:1 1 150px;justify-content:center}
.qhdlm .seg{display:flex;width:100%}.qhdlm .seg button{flex:1}.qhdlm .hint{display:block;margin:6px 2px 0;font-size:12.5px}
.qhdlm .eqbox{display:flex;font-size:12.5px;border-top:1px solid var(--line);padding-top:10px;margin-top:2px}
.xbar.qhgone{display:none!important}
.qhlt{display:flex;flex-direction:column;gap:8px;margin-bottom:12px}
.qhlt .qhrow{display:flex;gap:8px;align-items:center;flex-wrap:wrap}.qhlt .qhrow>span{font-size:13px;font-weight:700;opacity:.7;min-width:44px}
.qhlt .seg button{min-height:40px;padding:8px 16px}
#lttabs.qhan{display:none!important}
@media(max-width:760px){
 .qhnav{flex-direction:row;padding:4px;gap:0;justify-content:space-around}
 .qhnav button{flex:1;flex-direction:column;gap:3px;font-size:11.5px;padding:7px 2px;text-align:center;justify-content:center;min-height:56px}
 .qhnav button small{display:none}.qhnav button[aria-current=true]{box-shadow:inset 0 3px 0 var(--gold)}
 .qhlinks{display:none}
 .dt-mob>span small{display:none}
 .qhsub{position:sticky;top:0;z-index:4;flex-wrap:nowrap;overflow-x:auto;padding:4px;margin:0 0 14px}
 .qhsub button,.qhsub a{flex:1 0 auto;min-height:44px;padding:8px 12px;font-size:14px}.qhsub small{display:none}
 .qhdlm{position:fixed;left:10px;right:10px;top:auto;bottom:84px;width:auto;max-height:70vh;overflow:auto}
}`;
  document.head.appendChild(css);

  /* ---------------- Nhóm mục ---------------- */
  const IC = {
    de: '<svg viewBox="0 0 24 24"><rect x="4" y="3" width="16" height="18" rx="2"/><path d="M8 8h8M8 12h8M8 16h5"/></svg>',
    bai: '<svg viewBox="0 0 24 24"><path d="M4 5a2 2 0 0 1 2-2h13v16H6a2 2 0 0 0-2 2z"/><path d="M4 19V5M8 7h7M8 11h5"/></svg>',
    lop: '<svg viewBox="0 0 24 24"><circle cx="9" cy="8" r="3.5"/><path d="M2.5 20c.9-3.6 3.4-5.5 6.5-5.5s5.6 1.9 6.5 5.5"/><circle cx="17.5" cy="9" r="2.5"/><path d="M17 14c2.4.2 4 1.8 4.5 4.5"/></svg>',
    kho: '<svg viewBox="0 0 24 24"><path d="M3 7a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><path d="M8 13h8M8 16h5"/></svg>',
    tk: '<svg viewBox="0 0 24 24"><circle cx="12" cy="8" r="4"/><path d="M4 21c1.5-4 4.5-6 8-6s6.5 2 8 6"/></svg>',
    web: '<svg viewBox="0 0 24 24"><path d="M3 11 12 4l9 7"/><path d="M5 10v10h14V10M10 20v-6h4v6"/></svg>',
    cc: '<svg viewBox="0 0 24 24"><path d="M12 3 4 7.5v9L12 21l8-4.5v-9z"/><path d="M12 12 4 7.5M12 12l8-4.5M12 12v9"/></svg>'
  };
  const G = [
    { k: 'de', ten: 'Soạn đề', mo: 'Đề thi theo ma trận · đề của thầy cô', sub: [
      { v: 'xuat', ten: 'Đề thi từ kho app', mo: 'Ma trận đặc tả CV 7991 · mẫu 15 → 150 phút' },
      { v: 'up', ten: 'Trộn đề từ file thầy cô gửi lên', mo: 'Chú ý: APP không tự giải đề của thầy cô.' }] },
    { k: 'bai', ten: 'Soạn bài dạy', mo: 'G.A dạy thêm · đề cương · đề thi · sách', sub: [
      { v: 'lt', ten: 'G.A dạy thêm', mo: 'Phiếu học trên lớp + BTVN' },
      { v: 'cd', ten: 'Đề cương', mo: 'Kiến thức · bài tập · đề minh hoạ' },
      { v: 'xuat', ten: 'Đề thi', mo: 'Ma trận đặc tả · mẫu 15 → 150 phút' },
      { v: 'ga', ten: 'Giáo án', mo: 'Kế hoạch bài dạy theo công văn' },
      { v: 'sach', ten: 'Tạo sách', mo: 'Ebook · PDF · Word' },
      { href: '/cong-cu/', ten: 'Công cụ giảng ↗', mo: 'Bài giảng từng bước có hình động' }] },
    { k: 'lop', ten: 'Lớp học', mo: 'Học sinh · điểm · báo cáo', sub: [
      { v: 'lh', ten: 'Lớp học', mo: 'Chọn việc cần làm' },
      { href: '/app/lop/', ten: 'Lớp học của tôi ↗', mo: 'Mã học sinh, bảng điểm, báo cáo' }] },   // bản 309: bỏ mục Trợ giảng (chuyển sang App trợ giảng /tro-giang/)
    { k: 'kho', ten: 'Kho của tôi', mo: 'Tài liệu đã tạo · góp tài liệu', sub: [
      { v: 'tl', ten: 'Tài liệu đã tạo', mo: 'Mở lại, tải lại, xoá' },
      { v: 'dt', ten: 'Dạng toán', mo: 'Thêm, sửa dạng và từ khoá' },
      { v: 'gop', ten: 'Góp tài liệu', mo: 'Gửi tài liệu cho thầy Phùng duyệt' },
      { v: 'kho', ten: 'Kho đề web', mo: 'Toàn bộ đề, tài liệu trên web', admin: true },
      { v: 'congviec', ten: '📮 Công việc cần xử lý', mo: 'Ma trận GV cần bổ sung · 🚨 khẩn cấp', admin: true }] },   // bản 344
    { k: 'tk', ten: 'Tài khoản', mo: 'Thông tin & banner', sub: [
      { v: 'gv', ten: 'Thông tin giáo viên', mo: 'Banner, ảnh, logo, lịch sử câu đã xuất' }] }
  ];
  let nhomChon = '';   // bản 311: mục Đề thi có ở cả Soạn đề và Soạn bài dạy → giữ nhóm vừa bấm
  const nhomCua = v => { const c = G.find(g => g.k === nhomChon && g.sub.some(s => s.v === v)); return c || G.find(g => g.sub.some(s => s.v === v)) || G[0]; };
  const coMuc = s => s.href || (s.v === 'lh') || (VIEWS.includes(s.v) && (!s.admin || laThay()));

  /* trang "Lớp học" – 2 thẻ lớn, dễ hiểu */
  main.insertAdjacentHTML('beforeend', `<section id="lh" hidden><h1>Lớp học</h1>
    <p class="sub">Quản lý học sinh, đề online, bảng điểm và báo cáo gửi phụ huynh.</p>
    <div class="qhhub">
      <a href="/app/lop/"><b>🏫 Lớp học của tôi</b><span>Tạo lớp và mã học sinh, giao đề online, xem bảng điểm, báo cáo từng em, thư tự động cho phụ huynh.</span></a>
    </div></section>`);
  if (!VIEWS.includes('lh')) VIEWS.push('lh');

  /* bấm hộ nút mục cũ (để giữ nguyên khoá trợ giảng, admin…) */
  function moView(v) {
    const old = $(`#nav [data-v="${v}"]`);
    if (nav.classList.contains('tgkhoa') && v !== 'tg') { const t = $('#navtg'); if (t) t.click(); return; }
    if (old) old.click(); else show(v);
  }
  main.addEventListener('click', e => { const b = e.target.closest('[data-qhv]'); if (b) { e.preventDefault(); moView(b.dataset.qhv); } });

  /* thanh 5 nhóm */
  const qn = document.createElement('nav'); qn.className = 'qhnav'; qn.id = 'qhnav'; qn.setAttribute('aria-label', 'Mục chính');
  qn.innerHTML = G.map(g => `<button type="button" data-g="${g.k}" aria-current="false">${IC[g.k]}<span>${g.ten}<small data-gs="${g.k}">${g.mo}</small></span></button>`).join('');
  nav.after(qn);
  const NHO = 'gvapp_qh_nho';   // nhớ mục con gần nhất của mỗi nhóm
  const nho = () => { try { return JSON.parse(localStorage.getItem(NHO) || '{}') || {}; } catch (e) { return {}; } };
  qn.addEventListener('click', e => {
    const b = e.target.closest('[data-g]'); if (!b) return;
    nhomChon = b.dataset.g; setTimeout(capNhat, 0);
    const g = G.find(x => x.k === b.dataset.g), n = nho()[g.k];
    const v = (n && g.sub.some(s => s.v === n && coMuc(s))) ? n : g.sub.find(s => s.v && coMuc(s)).v;
    moView(v);
  });

  /* liên kết nhỏ cuối thanh + tên app bấm về web */
  const ql = document.createElement('div'); ql.className = 'qhlinks';
  ql.innerHTML = `<a href="/" target="_blank" rel="noopener" title="Về trang web toanthayphung.vn">${IC.web}Trang web</a><a href="/cong-cu/" target="_blank" rel="noopener" title="Công cụ giảng dạy: bài giảng từng bước có hình động">${IC.cc}Công cụ giảng</a>`;
  qn.after(ql);
  const brandB = $('.rail .brand b'); if (brandB && !brandB.querySelector('a')) brandB.innerHTML = `<a class="qhweb" href="/" target="_blank" rel="noopener" title="Về trang web">${brandB.innerHTML}</a>`;

  /* thanh mục con ở đầu trang */
  const qs = document.createElement('div'); qs.className = 'qhsub noprint'; qs.id = 'qhsub'; qs.setAttribute('role', 'tablist');
  const mob = $('#dtmob'); (mob ? mob.after(qs) : main.prepend(qs));
  qs.addEventListener('click', e => { const b = e.target.closest('[data-qhv]'); if (b) { e.stopPropagation(); e.preventDefault(); nhomChon = qs.dataset.g || nhomChon; moView(b.dataset.qhv); setTimeout(capNhat, 0); } });

  let dangXem = '';
  function capNhat() {
    const v = VIEWS.find(x => { const s = document.getElementById(x); return s && !s.hidden; }) || '';
    const g = nhomCua(v);
    $$('#qhnav [data-g]').forEach(b => b.setAttribute('aria-current', String(b.dataset.g === g.k)));
    const tgk = nav.classList.contains('tgkhoa');
    $$('#qhnav [data-g]').forEach(b => b.classList.toggle('qhdim', tgk && b.dataset.g !== 'lop'));
    const ds = g.sub.filter(coMuc).filter(s => !(s.v === 'lh'));
    if (v === dangXem && qs.dataset.g === g.k) return;
    dangXem = v; qs.dataset.g = g.k;
    if (v && v !== 'lh') { const n = nho(); n[g.k] = v; try { localStorage.setItem(NHO, JSON.stringify(n)); } catch (e) { } }
    if (ds.length < 2 || v === 'lh') { qs.hidden = true; qs.innerHTML = ''; return; }
    qs.hidden = false;
    qs.innerHTML = ds.map(s => s.href
      ? `<a href="${s.href}" ${/^\/cong-cu/.test(s.href) ? 'target="_blank" rel="noopener"' : ''}>${s.ten}<small>${s.mo}</small></a>`
      : `<button type="button" role="tab" data-qhv="${s.v}" aria-current="${s.v === v}">${s.ten}<small>${s.mo}</small></button>`).join('');
  }
  new MutationObserver(capNhat).observe(main, { subtree: true, attributes: true, attributeFilter: ['hidden'] });
  new MutationObserver(capNhat).observe(nav, { attributes: true, attributeFilter: ['class'] });
  capNhat();

  /* tên giáo viên hiện dưới nhóm Tài khoản */
  const gvn = $('#gvname');
  const tenGV = () => { const s = $('#qhnav [data-gs="tk"]'); if (s && gvn) { const t = gvn.textContent.trim(); s.textContent = t && !/^(Giáo viên|Nguyễn Văn A)$/.test(t) ? t + ' · banner' : 'Thông tin & banner'; } };
  if (gvn) new MutationObserver(tenGV).observe(gvn, { childList: true, characterData: true, subtree: true });
  tenGV();

  /* ô dùng thử: ẩn dòng quảng cáo dài (đã có trong cửa sổ đăng ký) */
  const brand = $('.rail .brand');
  const gonThu = () => { const l = $('#dttv'); if (l) l.classList.toggle('qhan', /^🎁/.test(l.textContent.trim())); };
  if (brand) new MutationObserver(gonThu).observe(brand, { childList: true, subtree: true, characterData: true });
  gonThu();

  /* Dạng toán: 4 nút sao lưu (.json, .csv, nạp, khôi phục) gom vào 1 nút "⋯ Sao lưu" */
  (function () {
    const j = $('#dtjson'); if (!j) return; const row = j.parentElement;
    const d = document.createElement('details'); d.className = 'qhmore';
    d.innerHTML = '<summary class="btn ghost">⋯ Sao lưu · khôi phục</summary><div class="qhmorem"></div>';
    row.before(d); d.querySelector('.qhmorem').appendChild(row);
    document.addEventListener('click', e => { if (d.open && !d.contains(e.target)) d.open = false; });
  })();

  /* thẻ "Thầy tải file lên – em soạn đúng chuẩn skill" chỉ dành cho thầy Phùng → giáo viên khác không thấy cho đỡ rối */
  const sb = $('#sbcard'); if (sb && !laThay()) sb.hidden = true;

  /* ---------------- Gộp các nút tải thành 1 nút "⬇ Tải về" ---------------- */
  function gopTai(cfg) {
    const ref = $('#' + cfg.word); if (!ref || ref.closest('.qhdlm')) return;
    const row = ref.parentElement;
    const wrap = document.createElement('div'); wrap.className = 'qhdl';
    wrap.innerHTML = `<button type="button" class="btn gold qhdlb" aria-haspopup="true" aria-expanded="false">⬇ Tải về ▾</button><div class="qhdlm" role="menu" hidden></div>`;
    const m = wrap.querySelector('.qhdlm');
    const nhom = (tieuDe, ids, nhan) => {
      const els = ids.map(id => $('#' + id)).filter(Boolean); if (!els.length) return;
      const h = document.createElement('h4'); h.textContent = tieuDe; m.appendChild(h);
      const r = document.createElement('div'); r.className = 'qhr';
      els.forEach((el, i) => { if (nhan && nhan[i]) el.innerHTML = nhan[i]; el.classList.remove('ghost', 'gold'); r.appendChild(el); });
      m.appendChild(r);
    };
    nhom('Bản đang xem', [cfg.word, cfg.pdf], ['📄 Word', '📕 PDF']);
    nhom('Cả bộ (Đề · Đáp án · Dãn dòng…)', [cfg.zw, cfg.zp], ['🗂 Bộ Word (.zip)', '🗂 Bộ PDF (.zip)']);
    if (cfg.xbar) {
      const xb = $('.xbar', document.getElementById(cfg.v));
      if (xb) {
        const h = document.createElement('h4'); h.textContent = 'Gộp 1 file Word (các mã đề)'; m.appendChild(h);
        const seg = $('#xmode'); if (seg) { const r0 = document.createElement('div'); r0.className = 'qhr'; r0.appendChild(seg); m.appendChild(r0); }
        const r = document.createElement('div'); r.className = 'qhr';
        const xde = $('#xde'), xmt = $('#xmt'); if (xde) { xde.innerHTML = '📄 Tải file Word gộp'; r.appendChild(xde); } if (xmt) { xmt.innerHTML = '📊 Chỉ ma trận'; xmt.classList.add('ghost'); r.appendChild(xmt); }
        m.appendChild(r);
        const note = $('#xmnote'); if (note) m.appendChild(note);
        xb.classList.add('qhgone');
      }
    }
    const eq = row.querySelector('.eqbox') || ($('.xbar .eqbox', document.getElementById(cfg.v))); if (eq) m.appendChild(eq);
    const onl = $('#' + cfg.onl);
    row.insertBefore(wrap, onl || row.firstChild);
    const nb = wrap.querySelector('.qhdlb');
    nb.addEventListener('click', e => { e.stopPropagation(); const mo = m.hidden; $$('.qhdlm').forEach(x => { x.hidden = true; }); m.hidden = !mo; nb.setAttribute('aria-expanded', String(mo)); });
    const sv = row.querySelector('.tlsave'); if (sv) { sv.innerHTML = '💾 Lưu'; sv.title = 'Lưu bộ đang xem vào Kho của tôi → Tài liệu đã tạo'; }
  }
  document.addEventListener('click', e => { if (!e.target.closest('.qhdl')) $$('.qhdlm').forEach(x => { x.hidden = true; }); });
  document.addEventListener('keydown', e => { if (e.key === 'Escape') $$('.qhdlm').forEach(x => { x.hidden = true; }); });
  const TAI = [
    { v: 'xuat', word: 'dlword', pdf: 'dlpdf', zw: 'dlzipw', zp: 'dlzipp', onl: 'dlonl', xbar: true },
    { v: 'up', word: 'updlword', pdf: 'updlpdf', zw: 'upzipw', zp: 'upzipp', onl: 'uponl' },
    { v: 'lt', word: 'ltword', pdf: 'ltpdf', zw: 'ltzipw', zp: 'ltzipp', onl: 'ltonl' },
    { v: 'cd', word: 'cdword', pdf: 'cdpdf', zw: 'cdzipw', zp: 'cdzipp', onl: 'cdonl' }
  ];
  TAI.forEach(c => { try { gopTai(c); } catch (e) { console.warn('qh tải', c.v, e); } });

  /* ---------------- Lý thuyết + BTVN: 9 tab → Phiếu × Bản ---------------- */
  (function () {
    const tabs = $('#lttabs'); if (!tabs) return;
    const P = [['lt', 'Lý thuyết'], ['mr', 'Mở rộng'], ['bt', 'BTVN']], B = [['', 'Đề bài'], ['d', 'Dãn dòng'], ['g', 'Đáp án']];
    const box = document.createElement('div'); box.className = 'qhlt';
    box.innerHTML = `<div class="qhrow"><span>Phiếu</span><div class="seg" role="radiogroup" aria-label="Chọn phiếu">${P.map(([k, t]) => `<button type="button" role="radio" data-qp="${k}">${t}</button>`).join('')}</div></div>
      <div class="qhrow"><span>Bản</span><div class="seg" role="radiogroup" aria-label="Chọn bản">${B.map(([k, t]) => `<button type="button" role="radio" data-qb="${k}">${t}</button>`).join('')}</div></div>`;
    tabs.before(box); tabs.classList.add('qhan');
    const hienTai = () => { const b = tabs.querySelector('[aria-selected=true]'); const k = b ? b.dataset.k : 'lt'; return { p: k.slice(0, 2), b: k.slice(2) }; };
    function ve() {
      const h = hienTai();
      $$('[data-qp]', box).forEach(x => { const o = tabs.querySelector(`[data-k="${x.dataset.qp}"]`); x.hidden = !o || o.hidden; x.setAttribute('aria-checked', String(x.dataset.qp === h.p)); });
      $$('[data-qb]', box).forEach(x => x.setAttribute('aria-checked', String(x.dataset.qb === h.b)));
    }
    box.addEventListener('click', e => {
      const x = e.target.closest('[data-qp],[data-qb]'); if (!x) return; const h = hienTai();
      const k = (x.dataset.qp != null ? x.dataset.qp : h.p) + (x.dataset.qb != null ? x.dataset.qb : h.b);
      const o = tabs.querySelector(`[data-k="${k}"]`); if (o && !o.hidden) o.click();
    });
    new MutationObserver(ve).observe(tabs, { subtree: true, attributes: true, attributeFilter: ['aria-selected', 'hidden'] });
    ve();
  })();
})();
