/* =====================================================================
   APP GIÁO VIÊN – 🌐 NÚT "ĐĂNG WEB" Ở MỤC SOẠN ĐỀ (bản 349, 11/12/2026) – chỉ tài khoản admin (thầy Phùng)
   • Thầy soạn đề xong (Tạo đề cùng / khác bộ câu hỏi) → bấm 🌐 ĐĂNG WEB.
   • App gom mã đề đầu: thông tin đề (tên, lớp, năm học, thời gian), từng câu theo đúng thứ tự trong đề (phần, mức độ, bài,
     nội dung, phương án, đáp án, lời giải, gợi ý, hình) + ma trận – đặc tả đang xem → gửi máy chủ (dw_gui: Drive "ĐỀ CHỜ ĐĂNG WEB",
     tab "DangWeb", mã DWxxxxx) → mở Claude với lệnh soạn sẵn "Đăng web đề DWxxxxx …".
   • Claude (skill dang-web-de-app-giao-vien) dựng bản OFFLINE (Đề / Đáp án / Dãn dòng – Word + PDF) + bản ONLINE, đăng toanthayphung.vn.
   • Bấm lại cùng một đề: không tạo việc trùng, chỉ mở lại Claude với lệnh cũ.
   ===================================================================== */
(function () {
  'use strict';
  const A = window.__app || {};
  if (!A.API_ONL || typeof A.laAdmin !== 'function' || typeof A.XS !== 'function') return;
  const SHEET = '19wvs6PCnFx8mds5L2GTtfWoaYq6XXSviPka0h78-f5o';
  const $ = s => document.querySelector(s);
  const tb = (m, ms) => { try { A.toast(m, ms); } catch (e) { alert(m); } };
  const tk = () => { try { return A.tlTk(); } catch (e) { return null; } };
  const post = o => fetch(A.API_ONL, { method: 'POST', redirect: 'follow', body: JSON.stringify(Object.assign(o, tk() || {})) }).then(r => r.json());
  const val = id => { const e = document.getElementById(id); return e ? String(e.value || '').trim() : ''; };
  const store = { get(k) { try { return JSON.parse(localStorage.getItem(k) || 'null'); } catch (e) { return null; } }, set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) { } } };

  function gan() {
    const row = $('#dlonl') && $('#dlonl').parentElement;
    if (!row || $('#dlweb')) return;
    row.insertAdjacentHTML('beforeend', '<button class="btn" id="dlweb" type="button" title="Chỉ admin: gửi đề đang xem cho Claude đăng lên toanthayphung.vn – cả bản offline (Word + PDF) và bản online" style="background:linear-gradient(180deg,#1F3864,#0E2452);color:#F1D27A;border:1px solid #C9A227;font-weight:800">🌐 ĐĂNG WEB</button>');
    $('#dlweb').addEventListener('click', bam);
  }
  function an() { const b = $('#dlweb'); if (b) b.hidden = !A.laAdmin(); }
  if (A.laAdmin()) gan();
  setInterval(() => { if (A.laAdmin()) gan(); an(); }, 3000);   // thầy đăng nhập / đăng xuất sau khi mở app

  const hash = s => { let h1 = 0x811c9dc5, h2 = 0; for (let i = 0; i < s.length; i++) { const c = s.charCodeAt(i); h1 = Math.imul(h1 ^ c, 16777619) >>> 0; h2 = (h2 * 31 + c) >>> 0; } return (h1.toString(16) + h2.toString(16)).padStart(16, '0').slice(0, 16); };
  const txt = html => { const d = document.createElement('div'); d.innerHTML = html || ''; d.querySelectorAll('style,script,button,.noprint').forEach(e => e.remove()); return (d.innerText || d.textContent || '').replace(/\n{3,}/g, '\n\n').trim(); };
  function hinh(key) {
    if (!key || typeof A.himg !== 'function') return '';
    const v = A.himg(key); if (!v) return '';
    return String(v).startsWith('<svg') ? 'svg:' + v : 'png:' + v;
  }
  function goi() {
    const X = A.XS(), g = X && X.gen; if (!g || !g.vars || !g.vars.length) return null;
    const v0 = g.vars[0], LO = A.LOAI || ['TN', 'DS', 'TLN', 'TL'], cau = [], dem = {};
    LO.forEach(l => (v0.parts[l] || []).forEach(it => {
      const x = it.x, q = x.q || {}; dem[l] = (dem[l] || 0) + 1;
      cau.push({ phan: l, stt: dem[l], md: x.m, k: x.k, bai: typeof A.rowName === 'function' ? A.rowName(x.k) : x.k,
        id: q.id, ma: q.ma || '', goc: q.goc || '', c: q.c, b: q.b, loai: q.loai, nd: q.nd || '', op: Array.isArray(q.op) ? q.op : [],
        da: q.da || '', dung: q.loai === 'TN' && typeof A.daIdx === 'function' ? 'ABCD'[A.daIdx(q)] || '' : '', lg: q.lg || '', gy: q.gy || '', kt: q.kt || '',
        dang: q.dang || '', kd: q.kd || q.ed || '', src: q.src || '', img: q.img || '', hinh: hinh(q.img) });
    }));
    if (!cau.length) return null;
    let mt = ''; try { mt = txt(A.htmlOfKind('mt')); } catch (e) { }
    const ct = LO.filter(l => dem[l]).map(l => ((A.TEN_LOAI || {})[l] || l) + ' ' + dem[l]).join(' · ');
    const info = { ten: val('xten') || ('ĐỀ KIỂM TRA TOÁN ' + X.L), lop: String(X.L || ''), nam: val('xnam'), phut: +val('xtg') || 0, so_ma: g.vars.length, ma_de: v0.ma, mode: g.mode, ct, n: cau.length,
      thieu: g.miss || [], dac_ta_tai_len: X.ycdSrc || '' };
    return { v: 1, nguon: 'App Giáo viên – Soạn đề – nút ĐĂNG WEB', info, cau, mt_txt: mt.slice(0, 60000) };
  }
  const lenh = (ma, I, fd) => `Đăng web đề ${ma} (App Giáo viên → Soạn đề → 🌐 ĐĂNG WEB).\n`
    + `Đề: ${I.ten} – Toán ${I.lop}${I.nam ? ' – năm học ' + I.nam : ''}${I.phut ? ' – ' + I.phut + ' phút' : ''} – ${I.n} câu (${I.ct}) – mã đề ${I.ma_de}.\n`
    + `Dữ liệu đề (Drive id): ${fd}\n`
    + `Yêu cầu: đăng web toanthayphung.vn cả bản OFFLINE (Đề, Đáp án, Dãn dòng – Word + PDF, 2 zip) và bản ONLINE (luyện đề online), đúng mục của Toán ${I.lop}.\n`
    + `(Nguồn: Sheet ${SHEET}, tab DangWeb.)`;
  async function bam(e) {
    const b = e.currentTarget;
    if (!A.laAdmin() || !tk()) { tb('Nút ĐĂNG WEB chỉ dùng được khi thầy đăng nhập Gmail admin.'); return; }
    const P = goi(); if (!P) { tb('Thầy bấm "Tạo đề" trước, rồi mới bấm 🌐 ĐĂNG WEB nhé.'); return; }
    const du = JSON.stringify(P), h = hash(P.info.ten + '|' + P.info.lop + '|' + P.cau.map(c => c.id + ':' + c.phan).join(','));
    if (du.length > 9e6) { tb('Đề quá lớn (nhiều hình) – thầy bớt câu có hình rồi thử lại nhé.'); return; }
    const w = window.open('', '_blank');            // mở tab ngay trong cú bấm (tránh trình duyệt chặn cửa sổ bật lên)
    if (w) { try { w.document.write('<p style="font:16px Arial;padding:24px">Đang gửi đề lên máy chủ, mở Claude ngay sau đây…</p>'); } catch (x) { } }
    const cu = b.textContent; b.disabled = true; b.textContent = '⏳ Đang gửi đề…';
    try {
      let j = null; try { j = await post({ a: 'dw_gui', du, h, lop: P.info.lop, ten: P.info.ten, nam: P.info.nam, phut: P.info.phut, n: P.info.n, ct: P.info.ct, so: P.info.so_ma }); } catch (x) { }
      if (!j || !j.ok) { if (w) w.close(); tb((j && j.loi) || 'Mạng chập chờn – chưa gửi được đề, thầy bấm lại nhé.', 6000); return; }
      const L = lenh(j.ma, P.info, j.fd), url = 'https://claude.ai/new?q=' + encodeURIComponent(L);
      if (w) w.location.href = url; else window.open(url, '_blank', 'noopener');
      if (!j.cu || /Chờ đăng/.test(j.tt || '')) post({ a: 'dw_sua', ma: j.ma, tt: 'Đã giao Claude', lenh: L }).catch(() => { });
      store.set('dw_' + h, { ma: j.ma, t: Date.now() });
      tb(j.cu ? `Đề này đã gửi rồi (mã ${j.ma}${j.tt ? ' – ' + j.tt : ''}) – em mở lại Claude với lệnh đăng web.` : `Đã gửi đề – mã ${j.ma}. Claude đã mở sẵn lệnh "Đăng web đề ${j.ma}" – thầy bấm gửi là Claude đăng cả bản offline + online.`, 7000);
    } finally { b.disabled = false; b.textContent = cu; }
  }
})();
