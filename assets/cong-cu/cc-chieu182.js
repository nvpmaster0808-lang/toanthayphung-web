/* Bản 182 – MÀN CHIẾU MÁY TÍNH (Th.S Nguyễn Văn Phùng)
   iPad viết bình thường (đủ thanh công cụ) → máy tính mở toanthayphung.vn/cong-cu/#xem=<mã> chỉ hiện TRANG VIẾT, giãn kín màn hình,
   nét bút hiện ngay khi đang viết, tự cuộn theo trang thầy đang viết. Trong Zoom trên máy tính: Share → Screen (màn hình máy tính)
   thay vì AirPlay → học sinh thấy trang viết rộng nhất, không có thanh công cụ, không có thanh giờ – pin của iPad.
   Kết nối trực tiếp 2 máy (WebRTC, thư viện PeerJS – assets/vendor/peerjs.min.js), không gửi tài liệu lên máy chủ nào. */
(function (W, D) {
  'use strict';
  const $ = (s, r) => (r || D).querySelector(s);
  const VS = () => W.CCViet && W.CCViet._s && W.CCViet._s();
  const toast = t => { let d = D.getElementById('cctoast'); if (!d) { d = D.createElement('div'); d.id = 'cctoast'; D.body.appendChild(d); } d.textContent = t; d.className = 'on'; clearTimeout(toast.h); toast.h = setTimeout(() => { d.className = ''; }, 4200); };
  let PJ = null;
  function taiPJ() {
    if (W.Peer) return Promise.resolve(); if (PJ) return PJ;
    PJ = new Promise((ok, no) => { const s = D.createElement('script'); s.src = '/assets/vendor/peerjs.min.js?v=155'; s.onload = ok; s.onerror = () => { PJ = null; no(new Error('Không tải được thư viện kết nối – kiểm tra mạng.')); }; D.head.appendChild(s); });
    return PJ;
  }
  // bản 184: thêm máy chủ dò đường STUN (Cloudflare, Google) để 2 máy NỐI THẲNG với nhau (nhanh nhất); TURN của PeerJS chỉ để dự phòng
  const ICE = [{ urls: ['stun:stun.cloudflare.com:3478', 'stun:stun.l.google.com:19302', 'stun:stun1.l.google.com:19302'] },
    { urls: ['turn:eu-0.turn.peerjs.com:3478', 'turn:us-0.turn.peerjs.com:3478'], username: 'peerjs', credential: 'peerjsp' }];
  const OPT = () => { let o = {}; try { o = JSON.parse(localStorage.getItem('cc_peer_test') || '{}') || {}; } catch (e) {} return Object.assign({ debug: 0, config: { iceServers: ICE, iceCandidatePoolSize: 4 } }, o); };      // máy chủ thử nghiệm (chỉ dùng khi kiểm thử)
  const PID = ma => 'toanthayphung-cc182-' + ma;
  function maMay() { let m = ''; try { m = localStorage.getItem('cc_chieu_ma') || ''; } catch (e) {}
    if (!/^\d{6}$/.test(m)) { m = String(100000 + Math.floor(Math.random() * 900000)); try { localStorage.setItem('cc_chieu_ma', m); } catch (e) {} } return m; }
  const lienKet = ma => location.origin + '/cong-cu/#xem=' + ma;
  // khoá ngắn cho ảnh nhúng trong nét (src dạng data:…) – mỗi ảnh chỉ gửi 1 lần
  const khoa = s => { let h = 2166136261; const b = Math.max(1, s.length >> 11); for (let i = 0; i < s.length; i += b) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); } return s.length.toString(36) + '_' + (h >>> 0).toString(36); };
  const rep = (st, srcs) => (k, v) => { if (k && k[0] === '_') return undefined; if (k === 'src' && typeof v === 'string' && v.length > 300) { const kk = khoa(v); if (!st.src.has(kk)) { srcs[kk] = v; st.src.add(kk); } return '@' + kk; } return v; };

  /* =============================== PHÁT (iPad) =============================== */
  const P = { peer: null, ma: '', ds: new Set(), cho: {}, hop: null, tick: 0, ban: false, lan: 0, tat: false, raf: 0 };
  function hop() {
    if (P.hop) { P.hop.hidden = false; return P.hop; }
    const h = D.createElement('div'); h.className = 'cc-chieu182'; h.innerHTML = `<div class="dau"><b>📡 Chiếu lên máy tính</b><button data-c="nho" title="Thu gọn">—</button><button data-c="tat" title="Tắt chiếu">✕</button></div>
      <div class="than"><p>Trên <b>máy tính</b> mở trình duyệt (Chrome / Edge / Cốc Cốc), vào địa chỉ:</p><div class="lk"><code></code><button data-c="chep">Chép</button></div>
      <p>hoặc vào <b>toanthayphung.vn/cong-cu</b> → <b>📺 Nhận màn iPad</b> → nhập mã:</p><div class="ma"></div>
      <p class="tt">Đang mở kết nối…</p><p class="mo">Máy tính chỉ hiện trang viết, kín màn hình (bấm F11). Trong Zoom trên máy tính chọn <b>Share → Screen</b> (không cần AirPlay).</p></div>`;
    D.body.appendChild(h); P.hop = h;
    h.addEventListener('click', e => { const b = e.target.closest('[data-c]'); if (!b) return; const c = b.dataset.c;
      if (c === 'nho') h.classList.toggle('nho'); else if (c === 'tat') tatPhat(); else if (c === 'chep') { const u = lienKet(P.ma); (navigator.clipboard ? navigator.clipboard.writeText(u) : Promise.reject()).then(() => toast('Đã chép địa chỉ – gửi sang máy tính (Zalo PC…) rồi mở.')).catch(() => prompt('Chép địa chỉ:', u)); } });
    return h;
  }
  function trangThai(t) {
    if (!P.hop) return; const e = $('.tt', P.hop), n = P.ds.size;
    let tre = ''; if (n) { const a = [...P.ds][0]; if (a.rtt) tre = ` · độ trễ ${Math.max(1, Math.round(a.rtt / 2))} ms`; if (a.loai === 'relay') tre += ' · ⚠ đang đi vòng qua máy chủ (chậm) – cho iPad và máy tính dùng CHUNG một mạng Wi-Fi sẽ nhanh tức khắc'; else if (a.loai) tre += ' · nối thẳng 2 máy'; }
    e.textContent = t || (n ? `✅ Đang chiếu lên ${n} máy tính${tre}.` : '⏳ Đang chờ máy tính mở địa chỉ trên…');
    e.className = 'tt' + (n ? ' ok' : ''); const tb = VS() && VS().tb; if (tb) { const on = !P.tat && !!P.peer; const a = $('[data-k=chieumay]', tb); if (a) a.setAttribute('aria-pressed', on); const d = $('[data-k=chieuds]', tb); if (d) d.setAttribute('aria-pressed', on || D.documentElement.classList.contains('cc-zoomchieu')); }
  }
  async function phat() {
    if (P.peer && !P.tat) { hop(); P.hop.classList.remove('nho'); return; }
    P.tat = false; P.ma = maMay(); const h = hop(); $('.lk code', h).textContent = lienKet(P.ma).replace(/^https?:\/\//, ''); $('.ma', h).textContent = P.ma.slice(0, 3) + ' ' + P.ma.slice(3);
    trangThai('Đang mở kết nối…');
    try { await taiPJ(); } catch (e) { trangThai('⚠ ' + e.message); return; }
    moPeer(); if (!P.tick) P.tick = setInterval(nhip, 40);
  }
  function moPeer() {
    if (P.tat) return; const peer = new W.Peer(PID(P.ma), OPT()); P.peer = peer;
    peer.on('open', () => { P.lan = 0; trangThai(); });
    peer.on('connection', c => {
      const vai = (c.metadata && c.metadata.vai) || 'bulk', key = c.peer;
      let st = [...P.ds].find(x => x.key === key) || P.cho[key];
      if (!st) { st = { key, c: null, l: null, src: new Set(), anh: new Set(), pj: [], ps: [], sig: '', cur: null, pRef: null, n: 0, cuon: '', rtt: 0, loai: '' }; P.cho[key] = st; }
      if (vai === 'live') st.l = c; else st.c = c;
      c.on('open', () => { if (vai === 'bulk') { delete P.cho[key]; P.ds.add(st); guiDoi(st, true); setTimeout(() => doDuong(st), 1500); } trangThai(); });
      c.on('data', m => { if (!m) return;
        if (m.k === 'xin') { st.sig = ''; st.anh.clear(); st.src.clear(); guiDoi(st, true); }      // máy tính xin gửi lại toàn bộ
        else if (m.k === 'pong') { st.rtt = Math.round(performance.now() - m.t); trangThai(); } });
      c.on('close', () => { if (vai === 'live') { if (st.l === c) st.l = null; return; } P.ds.delete(st); trangThai(); });
      c.on('error', () => { if (vai === 'live') { if (st.l === c) st.l = null; return; } P.ds.delete(st); trangThai(); });
    });
    peer.on('disconnected', () => { if (!P.tat) setTimeout(() => { try { if (!peer.destroyed) peer.reconnect(); } catch (e) {} }, 1500); });
    peer.on('error', e => {
      if (P.tat) return; const t = e && e.type;
      if (t === 'unavailable-id') { P.lan++; trangThai('Đang giành lại mã chiếu…'); try { peer.destroy(); } catch (er) {} if (P.lan > 4) { try { localStorage.removeItem('cc_chieu_ma'); } catch (er) {} P.ma = maMay(); if (P.hop) { $('.lk code', P.hop).textContent = lienKet(P.ma).replace(/^https?:\/\//, ''); $('.ma', P.hop).textContent = P.ma.slice(0, 3) + ' ' + P.ma.slice(3); } P.lan = 0; } setTimeout(moPeer, 3000); return; }
      if (t === 'network' || t === 'server-error' || t === 'socket-error' || t === 'socket-closed') { trangThai('⚠ Mất mạng – đang thử kết nối lại…'); try { peer.destroy(); } catch (er) {} setTimeout(moPeer, 4000); return; }
      if (t === 'browser-incompatible') trangThai('⚠ Trình duyệt này không hỗ trợ chiếu trực tiếp.');
    });
  }
  function tatPhat() {
    P.tat = true; clearInterval(P.tick); P.tick = 0; P.ds.forEach(st => { try { st.c.close(); } catch (e) {} try { if (st.l) st.l.close(); } catch (e) {} }); P.ds.clear(); P.cho = {};
    if (P.peer) { try { P.peer.destroy(); } catch (e) {} } P.peer = null; if (P.hop) P.hop.hidden = true; trangThai(); toast('Đã tắt chiếu lên máy tính.');
  }
  const gui = (st, m) => { try { if (st.c && st.c.open) st.c.send(m); } catch (e) {} };
  const guiL = (st, m) => { try { if (st.l && st.l.open) st.l.send(m); else gui(st, m); } catch (e) {} };      // kênh nhanh: nét đang viết, cuộn trang
  async function doDuong(st) {      // xem 2 máy nối thẳng hay đi vòng (relay)
    try { const pc = st.c && st.c.peerConnection; if (!pc) return; const r = await pc.getStats(); let pair = null, loc = {};
      r.forEach(x => { if (x.type === 'transport' && x.selectedCandidatePairId) pair = r.get(x.selectedCandidatePairId); if (x.type === 'local-candidate') loc[x.id] = x; });
      if (!pair) r.forEach(x => { if (x.type === 'candidate-pair' && (x.selected || x.nominated) && x.state === 'succeeded') pair = x; });
      if (pair && loc[pair.localCandidateId]) { st.loai = loc[pair.localCandidateId].candidateType; trangThai(); } } catch (e) {} }
  const trangDS = S => S.pages.filter(p => !p.p0);
  let dem = 0;
  function nhip() {
    const S = VS(); if (!S || !P.ds.size) return; dem++;
    P.ds.forEach(st => { guiSong(st, S); guiCuon(st, S); if (dem % 5 === 0) guiDoi(st, false); if (dem % 33 === 0) guiL(st, { k: 'ping', t: performance.now() }); });
    if (dem % 5 === 0) P.ban = false;
    if (S.cur && !P.raf) P.raf = requestAnimationFrame(khung);      // đang viết: gửi theo từng khung hình (~16 ms)
  }
  function khung() { P.raf = 0; const S = VS(); if (!S || !P.ds.size) return; P.ds.forEach(st => guiSong(st, S)); if (S.cur) P.raf = requestAnimationFrame(khung); }
  let henCuon = 0; const cuonNgay = () => { if (henCuon || !P.ds.size) return; henCuon = requestAnimationFrame(() => { henCuon = 0; const S = VS(); if (S) P.ds.forEach(st => guiCuon(st, S)); }); };
  W.addEventListener('scroll', cuonNgay, { passive: true }); D.addEventListener('scroll', cuonNgay, { passive: true, capture: true });
  function guiSong(st, S) {
    const cur = S.cur, pg = S.pg;
    if (cur && pg && !pg.p0 && cur.p && (cur.t || cur.laze) && !cur.chon) {
      const i = trangDS(S).indexOf(pg); if (i < 0) return;
      if (st.cur !== cur || st.pRef !== cur.p || cur.p.length < st.n) {
        st.cur = cur; st.pRef = cur.p; st.n = cur.p.length;
        guiL(st, { k: 'song', i, s: { t: cur.t || null, c: cur.c || null, w: cur.w || 0, b: cur.b || null, e: cur.e || null, hd: cur.hd || null, laze: cur.laze ? 1 : 0 }, p: cur.p.slice() });
      } else if (cur.p.length > st.n) { guiL(st, { k: 'them', i, n0: st.n, p: cur.p.slice(st.n) }); st.n = cur.p.length; }
    } else if (st.cur) { guiL(st, { k: 'het', laze: st.cur.laze ? 1 : 0 }); st.cur = null; st.pRef = null; st.n = 0; }
  }
  async function guiDoi(st, tatCa) {
    if (st.dang) { st.lai = true; return; } st.dang = true;
    try {
      const S = VS(); if (!S) return; const pgs = trangDS(S);
      const meta = pgs.map(p => [p.nen || null, p.mauNen || null, p.ar || null, p.pt || null, p.bia || null, p.anhId || null]), sig = JSON.stringify(meta);
      if (tatCa || sig !== st.sig) {
        for (const p of pgs) { if (p.anhId && p.imgBlob && !st.anh.has(p.anhId)) { const buf = await p.imgBlob.arrayBuffer(); gui(st, { k: 'anh', id: p.anhId, type: p.imgBlob.type || 'image/png', buf }); st.anh.add(p.anhId); } }
        const srcs = {}; st.pj = []; st.ps = [];
        const trang = pgs.map((p, i) => { const js = JSON.stringify(p.strokes, rep(st, srcs)); st.pj[i] = js; st.ps[i] = [p.strokes, p.strokes.length, p.strokes[p.strokes.length - 1]]; return { nen: p.nen, mauNen: p.mauNen || null, ar: p.ar || null, pt: p.pt || null, bia: p.bia || null, anhId: (p.anhId && st.anh.has(p.anhId)) ? p.anhId : null, ten: p.tenAnh || null, js }; });
        gui(st, { k: 'cau', trang, srcs }); st.sig = sig; return;
      }
      const vh = W.innerHeight;
      pgs.forEach((p, i) => {
        const ps = st.ps[i] || [], doiNhanh = ps[0] !== p.strokes || ps[1] !== p.strokes.length || ps[2] !== p.strokes[p.strokes.length - 1];
        let gan = false; if (P.ban && !doiNhanh) { const r = p.box.getBoundingClientRect(); gan = r.bottom > -vh && r.top < 2 * vh; }
        if (!doiNhanh && !gan) return;
        st.ps[i] = [p.strokes, p.strokes.length, p.strokes[p.strokes.length - 1]];
        const srcs = {}, js = JSON.stringify(p.strokes, rep(st, srcs)); if (js === st.pj[i]) return; st.pj[i] = js; gui(st, { k: 'trang', i, js, srcs });
      });
    } finally { st.dang = false; if (st.lai) { st.lai = false; setTimeout(() => guiDoi(st, false), 30); } }
  }
  function guiCuon(st, S) {
    const pgs = trangDS(S); if (!pgs.length) return;
    let y0 = 0; if (S.tb && !S.tb.hidden && getComputedStyle(S.tb).display !== 'none') y0 = S.tb.getBoundingClientRect().bottom + 4;
    else { const h = $('header.site'); if (h && h.offsetParent) y0 = h.getBoundingClientRect().bottom; }
    let i = pgs.findIndex(p => p.box.getBoundingClientRect().bottom > y0 + 10); if (i < 0) i = pgs.length - 1;
    const r = pgs[i].box.getBoundingClientRect(), f = Math.max(-0.05, Math.min(1, (y0 - r.top) / Math.max(1, r.height)));
    const k = i + ':' + f.toFixed(4); if (k === st.cuon) return; st.cuon = k; guiL(st, { k: 'cuon', i, f });
  }
  W.addEventListener('cc-doi', () => { P.ban = true; });

  /* =============================== XEM (máy tính) =============================== */
  const X = { cau: null, src: {}, img: {}, but: null, song: null, laze: null, cuon: null, root: null, hen: 0, peer: null, c: null };
  function khoiPhuc(js) { return JSON.parse(js || '[]', (k, v) => (k === 'src' && typeof v === 'string' && v[0] === '@') ? (X.src[v.slice(1)] || '') : v); }
  function vua() {
    const S = VS(), tr = $('#cctrang'); if (!S || !tr || !X.but) return;
    const cot = X.root.classList.contains('cc-antrh') ? 22 : 132, rong = Math.max(280, Math.min(tr.clientWidth - 24, 980 + cot));
    S.zp = Math.max(0.5, Math.min(3, (tr.clientWidth - 6) / rong)); X.but.ve(); if (X.cuon) cuonTo(X.cuon.i, X.cuon.f, true);
  }
  function dung() {
    X.hen = 0; const C = X.cau; if (!C) return;
    X.root.className = 'cc-tool cc-bang cc-xem182 cc-antrh'; X.root.innerHTML = '<div class="cc-trang" id="cctrang"></div>';
    const tai = { p0: null, trang: C.trang.map(t => { const o = { nen: t.nen, mauNen: t.mauNen, ar: t.ar, pt: t.pt, bia: t.bia, ten: t.ten, strokes: khoiPhuc(t.js) }; const a = t.anhId && X.img[t.anhId]; if (a && a.img) { o.anhId = t.anhId; o.img = a.img; o.imgBlob = a.blob; o.anhLuu = true; } return o; }) };
    X.but = W.CCViet.init({ root: X.root, main: null, trang: $('#cctrang'), nut: null, toast: () => {}, tai, ten: () => 'Màn chiếu', id: () => 'man-chieu', meta: () => ({ ten: 'Màn chiếu' }), doi: () => {} });
    const S = VS(); if (S && S.tb) S.tb.hidden = true;
    setTimeout(vua, 30);
  }
  const henDung = () => { clearTimeout(X.hen); X.hen = setTimeout(dung, 150); };
  function veBase(pg) { if (pg.ngu) return; const x = pg.base.getContext('2d'); x.clearRect(0, 0, pg.W, pg.H); pg.strokes.forEach(s => { try { W.CCViet.veNet(x, pg, s); } catch (e) {} }); }
  function pgThu(i) { const S = VS(); return S ? S.pages.filter(p => !p.p0)[i] : null; }
  function veSong() {
    const g = X.song || X.laze; if (!g) return; const pg = pgThu(g.i); if (!pg || pg.ngu) return; const x = pg.live.getContext('2d'); x.clearRect(0, 0, pg.W, pg.H);
    if (g.s.laze) { const al = g.mo == null ? 1 : g.mo; if (g.p.length < 1 || al <= 0) return; x.save(); x.globalAlpha = al; x.lineCap = x.lineJoin = 'round'; x.strokeStyle = 'rgba(255,40,40,.95)'; x.shadowColor = '#ff2a2a'; x.shadowBlur = 14; x.lineWidth = 4;
      x.beginPath(); g.p.forEach((q, k) => k ? x.lineTo(q[0] * pg.W, q[1] * pg.W) : x.moveTo(q[0] * pg.W, q[1] * pg.W)); x.stroke(); const L = g.p[g.p.length - 1]; x.fillStyle = '#ff2a2a'; x.beginPath(); x.arc(L[0] * pg.W, L[1] * pg.W, 6, 0, 7); x.fill(); x.restore(); return; }
    if (g.s.t === 'tayxoa') return;
    try { W.CCViet.veNet(x, pg, Object.assign({}, g.s, { p: g.p })); } catch (e) {}
  }
  function xoaSong(i) { const pg = pgThu(i); if (pg && !pg.ngu) pg.live.getContext('2d').clearRect(0, 0, pg.W, pg.H); }
  function cuonTo(i, f, ngay) {
    const pg = pgThu(i); if (!pg) return; const r = pg.box.getBoundingClientRect(), y = W.scrollY + r.top + f * r.height - 2;
    W.scrollTo({ top: Math.max(0, y), behavior: ngay ? 'auto' : 'auto' });
  }
  let rafCuon = 0;
  function nhan(m, c) {
    if (!m || !m.k) return;
    if (m.k === 'ping') { try { c.send({ k: 'pong', t: m.t }); } catch (e) {} return; }
    if (m.k === 'anh') { const blob = new Blob([m.buf], { type: m.type || 'image/png' }), img = new Image(); X.img[m.id] = { blob, img: null }; img.onload = () => { X.img[m.id].img = img; if (X.cau && X.cau.trang.some(t => t.anhId === m.id)) henDung(); }; img.src = URL.createObjectURL(blob); return; }
    if (m.srcs) Object.assign(X.src, m.srcs);
    if (m.k === 'cau') { X.cau = m; henDung(); trangXem('ok'); return; }
    if (!X.cau) return;
    if (m.k === 'trang') { if (X.cau.trang[m.i]) X.cau.trang[m.i].js = m.js; if (X.hen) return; const pg = pgThu(m.i); if (pg) { pg.strokes = khoiPhuc(m.js); veBase(pg); if (X.song && X.song.i === m.i) veSong(); } return; }
    if (m.k === 'song') { if (X.laze && X.laze.i !== m.i) xoaSong(X.laze.i); X.song = { i: m.i, s: m.s, p: m.p }; if (m.s.laze) { clearInterval(X.mo); X.laze = X.song; X.laze.mo = null; } veSong(); return; }
    if (m.k === 'them') { if (X.song && X.song.i === m.i) { X.song.p.length = m.n0; X.song.p.push(...m.p); veSong(); } return; }
    if (m.k === 'het') { const g = X.song; X.song = null; if (!g) return;
      if (g.s.laze) { X.laze = g; g.mo = 1; clearInterval(X.mo); X.mo = setInterval(() => { if (!X.laze || X.laze !== g) { clearInterval(X.mo); return; } g.mo -= 0.08; if (g.mo <= 0) { clearInterval(X.mo); xoaSong(g.i); X.laze = null; } else veSong(); }, 60); }
      else setTimeout(() => { if (!X.song || X.song.i !== g.i) xoaSong(g.i); }, 400); return; }
    if (m.k === 'cuon') { X.cuon = { i: m.i, f: m.f }; if (!X.hen && !rafCuon) rafCuon = requestAnimationFrame(() => { rafCuon = 0; if (X.cuon) cuonTo(X.cuon.i, X.cuon.f); }); }
  }
  function trangXem(t, ma) {
    let b = $('#ccxemtt'); if (!b) { b = D.createElement('div'); b.id = 'ccxemtt'; D.body.appendChild(b); }
    if (t === 'ok') { b.textContent = '✅ Đã nối với iPad'; b.className = 'ok'; clearTimeout(b.h); b.h = setTimeout(() => { b.className = 'an'; }, 2500); return; }
    b.className = ''; b.innerHTML = t;
  }
  async function xem(ma, root) {
    ma = String(ma || '').replace(/\D/g, '').slice(0, 6); X.root = root; D.documentElement.classList.add('cc-xem182'); D.title = 'Màn chiếu – Công cụ giảng dạy Toán';
    if (!X.cau) { root.className = 'cc-tool cc-bang cc-xem182'; root.innerHTML = `<div class="cc-xemcho"><b>📺 Màn chiếu từ iPad</b><p>Mã chiếu: <code>${ma.slice(0, 3)} ${ma.slice(3)}</code></p><p class="g">Trên iPad: mở tài liệu → thanh công cụ bấm <b>📺 Chiếu ▾</b> → <b>📡 Chiếu lên máy tính</b>.</p><p class="g">Khi đã nối: bấm <b>F11</b> để kín màn hình, rồi trong Zoom chọn <b>Share → Screen</b>.</p><button type="button" data-fs>⛶ Toàn màn hình</button></div>`; }
    trangXem('⏳ Đang tìm iPad có mã ' + ma + '…');
    try { await taiPJ(); } catch (e) { trangXem('⚠ ' + e.message); return; }
    const moi = () => {
      const peer = new W.Peer(OPT()); X.peer = peer;
      peer.on('open', () => noi());
      peer.on('error', e => { const t = e && e.type;
        if (t === 'peer-unavailable') { trangXem('⏳ Chưa thấy iPad mã ' + ma + ' – trên iPad bấm <b>📺 Chiếu ▾ → 📡 Chiếu lên máy tính</b>. Đang thử lại…'); setTimeout(noi, 3000); }
        else if (t === 'network' || t === 'server-error' || t === 'socket-error' || t === 'socket-closed' || t === 'disconnected') { trangXem('⚠ Mất mạng – đang kết nối lại…'); try { peer.destroy(); } catch (er) {} setTimeout(moi, 4000); } });
      peer.on('disconnected', () => { setTimeout(() => { try { if (!peer.destroyed) peer.reconnect(); } catch (er) {} }, 1500); });
    };
    const noi = () => {
      if (!X.peer || X.peer.destroyed || X.peer.disconnected) return; if (X.c && X.c.open) return;
      const c = X.peer.connect(PID(ma), { reliable: true, metadata: { vai: 'bulk' } }); X.c = c;
      c.on('data', m => nhan(m, c));
      c.on('open', () => { trangXem('⏳ Đã nối – đang nhận tài liệu…'); X.cau = null; let lan = 0; const xin = () => { if (X.c !== c || !c.open || X.cau || lan++ > 20) return; try { c.send({ k: 'xin' }); } catch (e) {} setTimeout(xin, 2500); }; setTimeout(xin, 2000);
        // bản 184: kênh nhanh riêng cho nét đang viết + cuộn trang (không phải xếp hàng sau ảnh, trang lớn)
        try { const l = X.peer.connect(PID(ma), { reliable: true, serialization: 'json', metadata: { vai: 'live' } }); X.l = l; l.on('data', m => nhan(m, l)); } catch (e) {} });
      c.on('close', () => { if (X.c !== c) return; X.c = null; try { if (X.l) X.l.close(); } catch (e) {} X.l = null; trangXem('⚠ iPad đã ngắt chiếu – đang chờ nối lại…'); setTimeout(noi, 2500); });
    };
    moi();
  }
  // nút toàn màn hình, chỉnh lại khi đổi cỡ cửa sổ, ô "Nhận màn iPad" ở thư viện
  D.addEventListener('click', e => {
    if (e.target.closest('[data-fs]')) { const R = D.documentElement; (R.requestFullscreen || R.webkitRequestFullscreen || (() => {})).call(R); return; }
    const n = e.target.closest('[data-tv=xem182]'); if (n) { const m = (prompt('Nhập mã chiếu (6 số) hiện trên iPad:', '') || '').replace(/\D/g, ''); if (m.length === 6) location.hash = 'xem=' + m; else if (m) alert('Mã chiếu gồm 6 chữ số.'); }
  });
  let henVua = 0; W.addEventListener('resize', () => { if (!X.but) return; clearTimeout(henVua); henVua = setTimeout(vua, 150); });
  W.CCChieu182 = { phat, tatPhat, xem, dangPhat: () => !!P.peer && !P.tat, _x: X, _p: P };
})(window, document);
