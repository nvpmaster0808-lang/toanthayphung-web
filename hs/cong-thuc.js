/* =====================================================================
   APP HỌC SINH VIP – MỤC 📐 CÔNG THỨC TOÁN (bản 226, 05/12/2026; bản 249: Dạng toán thường gặp theo mã dạng App GV)
   Mỗi lớp: các chương cả năm (tóm tắt rất gọn). Mỗi chương 3 bản:
   📘 Lý thuyết chi tiết · 📐 Công thức trọng tâm SGK (ví dụ ẩn – bấm mới hiện lời giải; nút tải PDF in) ·
   🔥 Bí kíp (công thức nhanh, mẹo Casio – chứng minh / nguyên lí + ví dụ, đều ẩn đến khi bấm).
   Dữ liệu: /hs/cong-thuc/l10.json, l11.json, l12.json · PDF: /hs/cong-thuc/pdf/
   ===================================================================== */
(function () {
  'use strict';
  const GOC = '/hs/cong-thuc/', V = '360';
  const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const DATA = {}; let KX = null;
  function napKatex() {
    if (KX) return KX;
    KX = new Promise(ok => {
      const l = document.createElement('link'); l.rel = 'stylesheet'; l.href = '/assets/vendor/katex/katex.min.css?v=0.16.11'; document.head.appendChild(l);
      const s = document.createElement('script'); s.src = '/assets/vendor/katex/katex.min.js?v=0.16.11';
      s.onload = () => { const a = document.createElement('script'); a.src = '/assets/vendor/katex/contrib/auto-render.min.js?v=0.16.11'; a.onload = () => ok(true); a.onerror = () => ok(false); document.head.appendChild(a); };
      s.onerror = () => ok(false); document.head.appendChild(s);
    });
    return KX;
  }
  async function toan(el) {
    await napKatex();
    try {
      el.querySelectorAll('[data-tex]').forEach(n => { if (n.dataset.xong) { if (!n.dataset.vua && n.clientWidth) { n.dataset.vua = 1; try { vua(n); } catch (e) { } } return; } n.dataset.xong = 1; try { window.katex.render(n.dataset.tex, n, { displayMode: true, throwOnError: false }); if (n.clientWidth) { n.dataset.vua = 1; vua(n); } } catch (e) { n.textContent = n.dataset.tex; } });
      window.renderMathInElement && window.renderMathInElement(el, { delimiters: [{ left: '$$', right: '$$', display: true }, { left: '$', right: '$', display: false }], throwOnError: false, ignoredClasses: ['ct-f'] });
    } catch (e) { }
  }
  /* công thức quá rộng (điện thoại): ngắt thêm dòng tại ; \iff \Rightarrow ":\ " (chỉ ở mức ngoài cùng), vẫn rộng thì thu nhỏ chữ */
  function ngat(f) {
    const ps = []; let cu = '', sau = 0, i = 0;
    while (i < f.length) {
      const r = f.slice(i);
      if (r[0] === '\\') { const m = r.match(/^\\(left|right|begin|end)\b/); if (m) sau += (m[1] === 'left' || m[1] === 'begin') ? 1 : -1; }
      if (r[0] === '{') sau++; if (r[0] === '}') sau--;
      if (sau === 0 && cu.trim()) {
        const t = r.match(/^(\\iff|\\Rightarrow|\\Leftrightarrow)(?![a-zA-Z])/);
        if (t) { ps.push(cu); cu = ''; }
        else if (r[0] === ';') { ps.push(cu + ';'); cu = ''; i++; continue; }
        else if (/^:\\ /.test(r)) { ps.push(cu + ':'); cu = ''; i += 3; continue; }
      }
      cu += r[0]; i++;
    }
    if (cu.trim()) ps.push(cu);
    return ps.length > 1 ? ps.map(x => x.trim()).filter(Boolean).map(x => x[0] === '[' ? '{}' + x : x) : null;
  }
  function vua(n) {
    if (n.scrollWidth <= n.clientWidth + 2) return;
    const g = n.dataset.tex, m = g.match(/^\\begin\{gathered\}([\s\S]*)\\end\{gathered\}$/), ds = m ? m[1].split(' \\\\ ') : [g];
    const moi = []; ds.forEach(d => { const p = ngat(d); if (p) moi.push(...p); else moi.push(d); });
    if (moi.length > ds.length) { try { window.katex.render('\\begin{gathered}' + moi.join(' \\\\ ') + '\\end{gathered}', n, { displayMode: true, throwOnError: true }); } catch (e) { window.katex.render(g, n, { displayMode: true, throwOnError: false }); } }
    for (let k = 0; k < 4 && n.scrollWidth > n.clientWidth + 2; k++) { const c = n.querySelector('.katex-display > .katex') || n.querySelector('.katex'); if (!c) break; c.style.fontSize = (Math.max(.72, n.clientWidth / n.scrollWidth) * (parseFloat(c.style.fontSize) || 1)).toFixed(3) + 'em'; }
  }
  async function lay(lop) {
    if (DATA[lop]) return DATA[lop];
    const r = await fetch(GOC + 'l' + lop + '.json?v=' + V, { cache: 'no-cache' }); if (!r.ok) throw new Error('HTTP ' + r.status);
    return (DATA[lop] = await r.json());
  }
  const CSS = `.ctw{--n:#0E2452;--g:#C9A227;--g1:#F1D27A}
.ct-lop{display:flex;gap:8px;flex-wrap:wrap;align-items:center;margin:0 0 14px}
.ct-lop button{all:unset;cursor:pointer;padding:8px 16px;border-radius:999px;border:1.5px solid var(--g);font-weight:800;color:var(--n);background:#fff}
.ct-lop button[aria-pressed=true]{background:var(--n);color:var(--g1)}
.ct-lop .sp{flex:1}
.ct-pdf{display:inline-flex;align-items:center;gap:6px;padding:9px 14px;border-radius:12px;font-weight:800;text-decoration:none!important;color:#1B1400!important;background:linear-gradient(180deg,#fff3c4,#f1d27a 40%,#d4af37 78%,#b88d22);border:1px solid #8a6a14;box-shadow:0 3px 0 #7a5c10}
.ct-ds{display:grid;gap:12px}
.ct-ch{background:#fff;border:1px solid #E2E5EE;border-radius:16px;padding:14px 16px;border-left:5px solid var(--g)}
.ct-ch h3{margin:0 0 4px;color:var(--n);font-size:16.5px;line-height:1.35}
.ct-ch h3 small{display:inline-block;margin-right:6px;padding:1px 9px;border-radius:999px;background:var(--n);color:var(--g1);font-size:12.5px;vertical-align:2px}
.ct-ch p{margin:0 0 10px;color:#4b5368;font-size:14.5px;line-height:1.5}
.ct-3{display:flex;gap:8px;flex-wrap:wrap}
.ct-3 button{all:unset;cursor:pointer;padding:8px 12px;border-radius:10px;font-weight:700;font-size:14px;border:1px solid #d8dcea;background:#F6F7FB;color:var(--n)}
.ct-3 button:hover{border-color:var(--g)}
.ct-sap{color:#8a6a14;font-weight:700;font-size:14px}
.ct-top{display:flex;gap:8px;align-items:center;flex-wrap:wrap;margin:0 0 10px}
.ct-top .bk{all:unset;cursor:pointer;font-weight:800;color:var(--n);padding:7px 12px;border:1px solid #d8dcea;border-radius:10px;background:#fff}
.ct-h{margin:2px 0 10px;color:var(--n);font:800 19px/1.3 "Be Vietnam Pro",system-ui,sans-serif}
.ct-tab{display:flex;gap:6px;flex-wrap:wrap;margin:0 0 14px;border-bottom:2px solid #E2E5EE}
.ct-tab button{all:unset;cursor:pointer;padding:9px 14px;font-weight:800;color:#5B6378;border-radius:10px 10px 0 0;margin-bottom:-2px;border-bottom:3px solid transparent}
.ct-tab button[aria-selected=true]{color:var(--n);border-bottom-color:var(--g);background:#FFF8E1}
.ct-sec{background:#fff;border:1px solid #E2E5EE;border-radius:14px;padding:12px 16px;margin:0 0 10px}
.ct-sec h4{margin:0 0 6px;color:var(--n);font-size:15.5px}
.ct-sec ul{margin:0;padding-left:20px}.ct-sec li{margin:5px 0;line-height:1.6}
.ct-it{background:#fff;border:1px solid #E2E5EE;border-radius:14px;padding:12px 14px;margin:0 0 10px}
.ct-it.bk{border-color:#f0d58a;background:linear-gradient(180deg,#fffdf5,#fff)}
.ct-it.sieu{border:2px solid #d4af37;background:linear-gradient(180deg,#fff6d8,#fff 60%)}
.ct-sieu{display:inline-block;margin-left:8px;padding:1px 8px;border-radius:999px;background:linear-gradient(90deg,#C00000,#e65100);color:#fff;font-size:11px;font-weight:800;letter-spacing:.04em;vertical-align:2px}
.ct-it b.t{display:block;color:var(--n);font-size:15.5px;margin-bottom:4px}
.ct-it b.t i{font-style:normal;color:#C00000;margin-right:6px}
.ct-f{overflow-x:auto;overflow-y:hidden;padding:4px 2px;margin:2px 0 6px;background:#F7F9FD;border-radius:10px}
.ct-f .katex-display{margin:.4em 0}
.vd-k+.vd-k{margin-top:12px;padding-top:10px;border-top:1px dashed #c9d3e6}
.ct-hinh{display:flex;justify-content:center;margin:4px 0 8px;padding:6px;background:#fff;border:1px dashed #d7deec;border-radius:12px}.ct-hinh svg{max-width:min(100%,360px);height:auto}
.ct-nut{display:flex;gap:8px;flex-wrap:wrap}
.ct-nut button{all:unset;cursor:pointer;padding:6px 12px;border-radius:999px;font-size:13.5px;font-weight:800;border:1.5px solid var(--g);color:var(--n);background:#fff}
.ct-nut button[aria-expanded=true]{background:var(--n);color:var(--g1)}
.ct-an{margin-top:8px;padding:10px 12px;border-radius:12px;background:#F6F7FB;border:1px dashed #c9cfe0;line-height:1.65;font-size:14.8px}
.ct-an[hidden]{display:none}
.ct-an .de{margin-bottom:6px}.ct-an .de b{color:var(--n)}
.ct-an .bu{margin:3px 0}.ct-an .bu b{color:#0B5394}
.ct-an .kl{margin-top:6px;color:#C00000;font-weight:700}
.ct-an.cm{background:#FFF8E1;border-color:#e6c766}
.ct-note{font-size:13px;color:#5B6378;margin:6px 0 0}
.ct-sec .ct-hinh{margin:10px 0 2px}
.ct-it.dg{border-left:5px solid #0B5394}
.ct-it.dg b.t{color:#0B5394}
.ct-an.pp{background:#EEF5FF;border-color:#9cc0ec}
.ct-an .bu,.ct-an .de,.ct-an .kl,.ct-an li,.ct-sec li{overflow-x:auto;overflow-y:hidden}
.ct-an.pp ol{margin:0;padding-left:20px}.ct-an.pp li{margin:4px 0}
.ct-chua{padding:14px 16px;border-radius:14px;background:#FFF8E1;border:1px dashed #e6c766;color:#6b5310;font-weight:600}
.sd-bai{display:flex;flex-wrap:wrap;gap:6px;margin:0 0 10px}.sd-bai button{all:unset;cursor:pointer;padding:6px 12px;border-radius:999px;border:1.5px solid #d4af37;background:#fffaf0;color:#0E2452;font-weight:700;font-size:13.5px;line-height:1.3}.sd-bai button[aria-pressed=true]{background:linear-gradient(160deg,#0E2452,#1A3A7A);color:#F1D27A;border-color:#0E2452}
.bk-nhom{margin:16px 0 8px;padding:8px 12px;border-radius:12px;background:linear-gradient(90deg,#0E2452,#1A3A7A);color:#F1D27A;font-weight:800;font-size:15px;box-shadow:inset 0 -2px 0 #d4af37}
.sd-mode{display:inline-flex;gap:4px;padding:4px;border-radius:999px;background:#F1F3F9;border:1px solid #E2E5EE;margin:0 0 12px}
.sd-mode button{all:unset;cursor:pointer;padding:6px 16px;border-radius:999px;font-weight:800;font-size:14px;color:#5B6378}
.sd-mode button[aria-pressed=true]{background:var(--n);color:var(--g1);box-shadow:0 2px 6px rgba(14,36,82,.3)}
.sd.d3{background:radial-gradient(ellipse at 50% 40%,#1d3f86 0%,#0E2452 55%,#081633 100%);border:0;box-shadow:inset 0 0 0 1px rgba(241,210,122,.35),0 18px 40px rgba(8,22,51,.35);perspective:1100px;overflow:hidden}
.sd.d3::after{content:"";position:absolute;inset:0;pointer-events:none;background-image:radial-gradient(1.2px 1.2px at 12% 18%,#fff8,transparent),radial-gradient(1px 1px at 78% 12%,#fff7,transparent),radial-gradient(1.4px 1.4px at 88% 70%,#fff6,transparent),radial-gradient(1px 1px at 30% 82%,#fff7,transparent),radial-gradient(1.2px 1.2px at 55% 8%,#fff5,transparent),radial-gradient(1px 1px at 6% 60%,#fff6,transparent)}
.sd.d3 .sd-goc{border-radius:50%;aspect-ratio:1;display:flex;flex-direction:column;justify-content:center;padding:18px;color:#3a2600;background:radial-gradient(circle at 32% 28%,#fffbe6 0%,#f7dc84 22%,#d4af37 55%,#8a6a14 100%);box-shadow:0 0 0 3px #fff3c4,0 0 34px 6px rgba(241,210,122,.55),inset -10px -14px 24px rgba(90,60,0,.45),inset 8px 10px 18px rgba(255,255,255,.55);text-shadow:0 1px 0 #fff6}
.sd.d3 .sd-goc small{color:#0E2452}
.sd.d3 .sd-cot.l .sd-nh{transform:rotateY(16deg) translateZ(0);transform-origin:right center}
.sd.d3 .sd-cot.r .sd-nh{transform:rotateY(-16deg) translateZ(0);transform-origin:left center}
.sd.d3 .sd-nh{border:0;border-radius:16px;padding:10px 12px;background:linear-gradient(160deg,#fff 0%,color-mix(in srgb,var(--m) 10%,#fff) 100%);box-shadow:0 1px 0 color-mix(in srgb,var(--m) 70%,#000),0 2px 0 color-mix(in srgb,var(--m) 65%,#000),0 3px 0 color-mix(in srgb,var(--m) 60%,#000),0 4px 0 color-mix(in srgb,var(--m) 55%,#000),0 5px 0 color-mix(in srgb,var(--m) 50%,#000),0 14px 22px rgba(0,0,0,.45),inset 0 0 0 2px color-mix(in srgb,var(--m) 60%,#fff);transition:transform .35s}
.sd.d3 .sd-nh:hover{transform:rotateY(0) translateZ(30px) scale(1.03)}
.sd.d3 .sd-nh b{display:flex;align-items:center;gap:7px}
.sd.d3 .sd-nh b::before{content:"";width:12px;height:12px;border-radius:50%;flex:none;background:radial-gradient(circle at 35% 30%,#fff,var(--m) 60%);box-shadow:0 1px 3px rgba(0,0,0,.35)}
.sd.d3 .sd-nh li{background:linear-gradient(180deg,#fff,color-mix(in srgb,var(--m) 12%,#fff));box-shadow:0 1px 0 color-mix(in srgb,var(--m) 35%,#fff),inset 0 1px 0 #fff}
@media (prefers-reduced-motion:no-preference){.sd.d3 .sd-goc{animation:sdNoi 4s ease-in-out infinite}@keyframes sdNoi{50%{transform:translateY(-5px)}}}
.sd{position:relative;display:grid;grid-template-columns:1fr minmax(170px,230px) 1fr;gap:18px 46px;align-items:center;padding:14px 6px;background:radial-gradient(circle at 50% 50%,#fffaf0,#fff 70%);border:1px solid #efe2bb;border-radius:18px}
.sd svg{position:absolute;inset:0;width:100%;height:100%;pointer-events:none;overflow:visible}
.sd-cot{display:grid;gap:14px;position:relative;z-index:1}
.sd-goc{position:relative;z-index:1;text-align:center;padding:16px 14px;border-radius:50% / 40%;background:linear-gradient(160deg,#0E2452,#1A3A7A);color:#F1D27A;font-weight:800;line-height:1.35;box-shadow:0 0 0 4px #F1D27A,0 10px 24px rgba(14,36,82,.25)}
.sd-goc small{display:block;color:#fff;font-weight:700;font-size:12.5px;margin-bottom:4px;letter-spacing:.06em}
.sd-nh{background:#fff;border:2px solid var(--m);border-radius:14px;padding:8px 10px;box-shadow:0 4px 10px rgba(14,36,82,.07)}
.sd-nh b{display:block;color:var(--m);font-size:14.5px;margin-bottom:5px}
.sd-nh ul{margin:0;padding:0;list-style:none;display:grid;gap:4px}
.sd-nh li{font-size:13.6px;line-height:1.5;padding:4px 8px;border-radius:8px;background:color-mix(in srgb,var(--m) 9%,#fff);overflow-x:auto;overflow-y:hidden}
.sd-nh li .katex{font-size:1.02em}
@media (max-width:760px){.sd{display:flex;flex-direction:column;align-items:stretch;gap:12px;padding:12px}.sd svg{display:none}.sd-goc{border-radius:16px;order:-1}
.sd.d3 .sd-goc{aspect-ratio:auto;border-radius:22px;padding:14px}.sd.d3 .sd-cot.l .sd-nh,.sd.d3 .sd-cot.r .sd-nh{transform:none}.sd.d3::before{border-left:4px solid #F1D27A;box-shadow:0 0 12px #F1D27A}.sd.d3 .sd-nh::before{border-top-width:4px}
.sd-cot{display:contents}.sd-nh{position:relative;order:var(--o);margin-left:30px}.sd-nh::before{content:"";position:absolute;left:-20px;top:16px;width:18px;border-top:3px solid var(--m)}
.sd::before{content:"";position:absolute;left:24px;top:60px;bottom:30px;border-left:3px solid #F1D27A}}
@media (max-width:600px){.ct-ch{padding:12px}.ct-an{font-size:14.2px}.ct-f .katex{font-size:1.02em}}
.dg-gt{margin:0 0 10px;padding:10px 12px;border-radius:12px;background:#EEF5FF;border:1px solid #c6dbf5;color:#24324f;font-size:14px;line-height:1.55}
.ct-it.dg2{border-left:5px solid #0B5394;padding:0;overflow:hidden}
.ct-it.dg2.tieu{margin-left:18px;border-left-color:#C9A227;background:#fffdf6}
.dg-h{all:unset;box-sizing:border-box;cursor:pointer;display:flex;flex-wrap:wrap;align-items:baseline;gap:4px 8px;width:100%;padding:11px 14px;background:linear-gradient(90deg,#f3f7ff,#fff)}
.dg2.tieu .dg-h{background:linear-gradient(90deg,#fff6d8,#fffdf6)}
.dg-ma{flex:none;padding:1px 9px;border-radius:999px;background:#0E2452;color:#F1D27A;font-size:12px;font-weight:800;letter-spacing:.02em}
.dg2.tieu .dg-ma{background:#C9A227;color:#0E2452}
.dg-ten{flex:1 1 0;min-width:180px;color:#0B3F7A;font-weight:800;font-size:15.5px;line-height:1.4}
.dg2.tieu .dg-ten{color:#5a4300;font-size:15px}
.dg-mui{margin-left:auto;font-style:normal;color:#0E2452;font-weight:800;transition:transform .2s}
.dg-h[aria-expanded=false] .dg-mui{transform:rotate(-90deg)}
.dg-b{padding:4px 14px 12px}.dg-b[hidden]{display:none}
.dg-ghi{margin:6px 0;padding:6px 10px;border-radius:10px;background:#FFF1F1;color:#a11;font-size:13.5px;font-weight:700}
.dg-lt{margin:6px 0 10px;padding:8px 12px 10px;border-radius:12px;background:#FFFCEF;border:1.5px solid #e9d27c}
.dg-nhan{font-weight:800;color:#0E2452;font-size:14px;margin:2px 0 4px}
.dg-lt ul{margin:4px 0 0;padding-left:20px}.dg-lt li{margin:4px 0;line-height:1.6;overflow-x:auto;overflow-y:hidden}
.dg-vd,.dg-tl{margin:10px 0 0;padding:10px 12px;border-radius:12px;border:1px solid #E2E5EE;background:#fff;line-height:1.65;font-size:14.8px}
.dg-tl{background:#F7FBF7;border-color:#cfe6cf}
.dg-vd .de,.dg-tl .de{margin-bottom:6px;overflow-x:auto;overflow-y:hidden}.dg-vd .de b{color:#0B5394}.dg-tl .de b{color:#1f7a3a}
.ct-an.kq{background:#EFFAF1;border-color:#a8d8b3;color:#14532d;font-weight:600}
@media (max-width:600px){.ct-it.dg2.tieu{margin-left:8px}.dg-b{padding:2px 10px 10px}.dg-vd,.dg-tl{padding:9px 10px;font-size:14.3px}}`;
  function css() { if (document.getElementById('ctCss')) return; const s = document.createElement('style'); s.id = 'ctCss'; s.textContent = CSS; document.head.appendChild(s); }
  /* công thức dài: tách thành nhiều dòng (gathered) để vừa màn hình điện thoại */
  const tach = f => { const ps = String(f).split(/[;,]?\\qquad|;\\quad|\\quad(?=\s*\()/).map(x => x.trim()).filter(Boolean).map(x => x[0] === '[' ? '{}' + x : x);
    return ps.length > 1 ? '\\begin{gathered}' + ps.join(' \\\\ ') + '\\end{gathered}' : f; };
  const ht = t => esc(t).replace(/&lt;(\/?)b&gt;/g, '<$1b>');
  const buoc = t => esc(t).replace(/^(Bước\s*\d+\s*:)/, '<b>$1</b>');
  function vdHtml(v, nhan) {
    return `<div class="de"><b>${nhan || 'Ví dụ.'}</b> ${esc(v.de)}</div>${v.hinh ? `<div class="ct-hinh">${v.hinh}</div>` : ''}<div><b style="color:#0B5394">Lời giải</b></div>${(v.b || []).map(x => `<div class="bu">${buoc(x)}</div>`).join('')}<div class="kl">Kết luận: ${esc(v.kl)}</div>`;
  }
  let ST = { lop: '12', ch: null, tab: 'lt', sdm: '2d', sdi: -1, bkb: '', dgb: '' };
  let ROOT = null;
  async function veDs() {
    const el = ROOT; el.innerHTML = '<div class="wait"><span class="sp"></span>Đang tải…</div>';
    let d; try { d = await lay(ST.lop); } catch (e) { el.innerHTML = `<div class="empty">📡 Chưa tải được dữ liệu (${esc(e.message)}). <button class="btn" type="button" data-ctl="${ST.lop}">Thử lại</button></div>`; return; }
    el.innerHTML = `<div class="ctw"><div class="ct-lop">${['10', '11', '12'].map(l => `<button type="button" data-ctl="${l}" aria-pressed="${l === ST.lop}">Toán ${l}</button>`).join('')}<span class="sp"></span>${d.pdfCaNam ? `<a class="ct-pdf" href="${GOC + d.pdfCaNam}" target="_blank" rel="noopener" download>⬇ PDF công thức cả năm</a>` : ''}</div>
      <div class="ct-ds">${d.chuong.map((c, i) => `<div class="ct-ch"><h3><small>Chương ${esc(c.so)}</small>${esc(c.ten)}</h3>${c.sap ? '<div class="ct-sap">⏳ Thầy đang soạn chương này – sắp có trong app.</div>' : `<p>${esc(c.tom)}</p><div class="ct-3"><button type="button" data-ctc="${i}" data-ctt="lt">📘 Lý thuyết chi tiết</button><button type="button" data-ctc="${i}" data-ctt="ct">📐 Công thức trọng tâm</button><button type="button" data-ctc="${i}" data-ctt="bk">🔥 Bí kíp</button><button type="button" data-ctc="${i}" data-ctt="dang">🧩 Dạng toán</button><button type="button" data-ctc="${i}" data-ctt="sd">🧠 Sơ đồ tư duy</button></div>`}</div>`).join('')}</div></div>`;
    toan(el);
  }
  /* sơ đồ tư duy: nối nút trung tâm với từng nhánh bằng đường cong (máy tính); điện thoại dùng dạng cây */
  function veNoi() {
    const m = document.getElementById('sdMap'); if (!m) return; const sv = m.querySelector('svg'), g = m.querySelector('.sd-goc'); if (!sv || !g) return;
    if (getComputedStyle(sv).display === 'none') return;
    const d3 = m.classList.contains('d3'), R = m.getBoundingClientRect(), G = g.getBoundingClientRect(), cx = G.left + G.width / 2 - R.left, cy = G.top + G.height / 2 - R.top;
    sv.setAttribute('viewBox', `0 0 ${R.width} ${R.height}`);
    sv.innerHTML = [...m.querySelectorAll('.sd-nh')].map(n => { const B = n.getBoundingClientRect(), trai = B.left + B.width / 2 < G.left + G.width / 2,
      x1 = trai ? G.left - R.left + 6 : G.right - R.left - 6, y1 = cy, x2 = trai ? B.right - R.left : B.left - R.left, y2 = B.top + B.height / 2 - R.top, k = (x2 - x1) * 0.55,
      mau = getComputedStyle(n).getPropertyValue('--m').trim() || '#0E2452';
      const d = `M${x1},${y1} C${x1 + k},${y1} ${x2 - k},${y2} ${x2},${y2}`;
      if (d3) return `<path d="${d}" fill="none" stroke="${mau}" stroke-width="9" stroke-linecap="round" opacity=".35" filter="url(#sdGlow)"/><path d="${d}" fill="none" stroke="${mau}" stroke-width="5" stroke-linecap="round"/><path d="${d}" fill="none" stroke="#fff" stroke-width="1.6" stroke-linecap="round" opacity=".7" transform="translate(0,-1.5)"/><circle cx="${x2}" cy="${y2}" r="7" fill="url(#sdCau${n.dataset.sdi})"/><radialGradient id="sdCau${n.dataset.sdi}" cx="35%" cy="30%"><stop offset="0" stop-color="#fff"/><stop offset=".55" stop-color="${mau}"/><stop offset="1" stop-color="#000" stop-opacity=".6"/></radialGradient>`;
      return `<path d="${d}" fill="none" stroke="${mau}" stroke-width="3" stroke-linecap="round" opacity=".85"/><circle cx="${x2}" cy="${y2}" r="4" fill="${mau}"/>`; }).join('');
    if (d3) sv.innerHTML = '<defs><filter id="sdGlow" x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation="3"/></filter></defs>' + sv.innerHTML;
    void cx;
  }
  let hen = 0; addEventListener('resize', () => { clearTimeout(hen); hen = setTimeout(veNoi, 150); });
  async function veCh() {
    const d = await lay(ST.lop), c = d.chuong[ST.ch]; if (!c) return veDs();
    const T = { lt: '📘 Lý thuyết chi tiết', ct: '📐 Công thức trọng tâm SGK', bk: '🔥 Bí kíp', dang: '🧩 Dạng toán thường gặp', sd: '🧠 Sơ đồ tư duy' };
    let than = '';
    if (ST.tab === 'sd') {
      const SB = c.sdb || [], si = (ST.sdi >= 0 && ST.sdi < SB.length) ? ST.sdi : -1, NH = si < 0 ? (c.sd || []) : SB[si].nh;
      const chon = SB.length ? `<div class="sd-bai" role="group" aria-label="Chọn sơ đồ"><button type="button" data-sdb="-1" aria-pressed="${si < 0}">🗺 Cả chương</button>${SB.map((b, i) => `<button type="button" data-sdb="${i}" aria-pressed="${si === i}" title="${esc(b.ten)}">${esc(b.ngan || b.ten)}</button>`).join('')}</div>` : '';
      const M = ['#1A6FD1', '#C2410C', '#15803D', '#7C3AED', '#B45309', '#0E7490'], nh = NH.map((b, i) => `<div class="sd-nh" data-sdi="${i}" style="--m:${M[i % M.length]};--o:${i}"><b>${esc(b.t)}</b><ul>${b.ds.map(x => `<li>${esc(x)}</li>`).join('')}</ul></div>`);
      const trai = nh.filter((x, i) => i % 2 === 0), phai = nh.filter((x, i) => i % 2 === 1);
      than = chon + `<div class="sd-mode" role="group" aria-label="Kiểu sơ đồ"><button type="button" data-sdm="2d" aria-pressed="${ST.sdm !== '3d'}">2D</button><button type="button" data-sdm="3d" aria-pressed="${ST.sdm === '3d'}">3D ✨</button></div><div class="sd${ST.sdm === '3d' ? ' d3' : ''}" id="sdMap"><svg aria-hidden="true"></svg><div class="sd-cot l">${trai.join('')}</div><div class="sd-goc"><small>${si < 0 ? `CHƯƠNG ${esc(c.so)}` : esc((SB[si].ten.match(/^Bài\s*\d+/) || ['BÀI'])[0].toUpperCase())} · TOÁN ${esc(ST.lop)}</small>${esc(si < 0 ? c.ten : SB[si].ten.replace(/^Bài\s*\d+\.\s*/, ''))}</div><div class="sd-cot r">${phai.join('')}</div></div>
        <p class="ct-note">${si < 0 ? 'Sơ đồ tóm tắt công thức trọng tâm SGK + bí kíp của cả chương' : 'Sơ đồ chi tiết của riêng bài này (công thức SGK + bí kíp)'} – bấm tên bài ở trên để xem sơ đồ từng bài, bấm 2D / 3D để đổi kiểu sơ đồ.</p>`;
    } else if (ST.tab === 'lt') than = (c.lt || []).map(s => `<div class="ct-sec"><h4>${esc(s.h)}</h4><ul>${s.ds.map(x => `<li>${ht(x)}</li>`).join('')}</ul>${s.hinh ? `<div class="ct-hinh">${s.hinh}</div>` : ''}</div>`).join('');
    else if (ST.tab === 'dang') than = (c.dang || []).some(x => x.ma) ? DANG(c) : (c.dang && c.dang.length) ? c.dang.map(x => `<div class="ct-it dg"><b class="t">${esc(x.t)}</b>${x.hinh ? `<div class="ct-hinh">${x.hinh}</div>` : ''}<div class="ct-nut"><button type="button" data-cta="pp" aria-expanded="false">🧭 Phương pháp giải</button><button type="button" data-cta="vd" aria-expanded="false">👁 Ví dụ mẫu + lời giải</button></div><div class="ct-an pp" data-k="pp" hidden><ol>${(x.pp || []).map(p => `<li>${esc(p)}</li>`).join('')}</ol></div><div class="ct-an" data-k="vd" hidden>${vdHtml(x.vd, 'Ví dụ mẫu.')}</div></div>`).join('') + '<p class="ct-note">Mỗi dạng: bấm “Phương pháp giải” trước, tự làm ví dụ rồi mới bấm xem lời giải nhé.</p>'
      : '<div class="ct-chua">⏳ Thầy đang hệ thống dạng toán thường gặp cho chương này – sắp có trong app.</div>';
    else if (ST.tab === 'ct') than = (c.pdf ? `<div class="ct-top"><a class="ct-pdf" href="${GOC + c.pdf}" target="_blank" rel="noopener" download>⬇ Tải PDF công thức chương ${esc(c.so)} (in A4)</a></div>` : '')
      + (c.ct || []).map((x, i) => `<div class="ct-it"><b class="t"><i>${i + 1}.</i>${esc(x.t)}</b><div class="ct-f" data-tex="${esc(tach(x.f))}"></div>${x.hinh ? `<div class="ct-hinh">${x.hinh}</div>` : ''}${x.vd ? `<div class="ct-nut"><button type="button" data-cta aria-expanded="false">👁 Xem ví dụ + lời giải</button></div><div class="ct-an" hidden>${vdHtml(x.vd)}</div>` : ''}</div>`).join('');
    else { const BK = c.bk || [], DS = [...new Set(BK.map(x => x.bai).filter(Boolean))].sort((a, b) => (+(a.match(/\d+/) || [0])[0]) - (+(b.match(/\d+/) || [0])[0])), loc = DS.includes(ST.bkb) ? ST.bkb : '';
      let cu = null;
      than = (DS.length ? `<div class="sd-bai bk-loc" role="group" aria-label="Lọc bí kíp theo bài"><button type="button" data-bkb="" aria-pressed="${!loc}">Tất cả (${BK.length})</button>${DS.map(b => `<button type="button" data-bkb="${esc(b)}" aria-pressed="${loc === b}" title="${esc(b)}">${esc((b.match(/^Bài\s*\d+/) || [b])[0])} (${BK.filter(x => x.bai === b).length})</button>`).join('')}</div>` : '')
      + BK.map((x, i) => { if (loc && x.bai !== loc) return ''; const g = x.bai || (DS.length ? '⭐ Bí kíp trọng tâm cả chương' : ''); const hd = g && g !== cu ? `<div class="bk-nhom">${esc(g)}</div>` : ''; cu = g; return hd + BKIT(x, i); }).join('')
      + '<p class="ct-note">Bí kíp dùng để làm nhanh và kiểm tra đáp án; bài tự luận em vẫn trình bày theo cách SGK nhé.</p>'; }
    /* bản 249: Dạng toán thường gặp theo đúng mã dạng App Giáo viên – công thức hiện sẵn, lời giải / đáp số ẩn đến khi bấm */
    function DANG(c) {
      const DG = c.dang || [], DS = [...new Set(DG.map(x => x.bai).filter(Boolean))], loc = DS.includes(ST.dgb) ? ST.dgb : '';
      const dem = b => DG.filter(x => !b || x.bai === b).length;
      let cu = null;
      return `<div class="dg-gt">🧩 <b>${DG.length} dạng</b> khớp đúng mã dạng toán trên App Giáo viên. Mỗi dạng: công thức – lý thuyết → phương pháp → ví dụ mẫu giải chi tiết → bài tự luyện có đáp số. Tiểu dạng (dạng nâng cao) bấm vào tên để mở.</div>`
        + (DS.length > 1 ? `<div class="sd-bai" role="group" aria-label="Lọc dạng theo bài"><button type="button" data-dgb="" aria-pressed="${!loc}">Tất cả (${dem('')})</button>${DS.map(b => `<button type="button" data-dgb="${esc(b)}" aria-pressed="${loc === b}" title="${esc(b)}">${esc((b.match(/^Bài\s*\d+/) || [b])[0])} (${dem(b)})</button>`).join('')}</div>` : '')
        + DG.map(x => { if (loc && x.bai !== loc) return ''; const hd = x.bai && x.bai !== cu ? `<div class="bk-nhom">${esc(x.bai)}</div>` : ''; cu = x.bai; return hd + DGIT(x); }).join('')
        + '<p class="ct-note">Học nhanh: đọc khung công thức → tự làm ví dụ → bấm “Lời giải chi tiết” để so → làm bài tự luyện rồi mới bấm “Đáp số” nhé.</p>';
    }
    function DGIT(x) {
      const tieu = !!x.cha, f = x.f || [], lt = x.lt || [], vd = Array.isArray(x.vd) ? x.vd : (x.vd ? [x.vd] : []), tl = x.tl || [];
      const lg = v => `${(v.b || []).map(s => `<div class="bu">${buoc(s)}</div>`).join('')}<div class="kl">Kết luận: ${ht(v.kl)}</div>`;
      return `<div class="ct-it dg2${tieu ? ' tieu' : ''}"><button type="button" class="dg-h" data-dgt aria-expanded="${!tieu}"><span class="dg-ma">${tieu ? 'Tiểu dạng' : 'Dạng'} ${esc(x.ma)}</span><span class="dg-ten">${esc(x.t)}</span><i class="dg-mui" aria-hidden="true">▾</i></button>
        <div class="dg-b"${tieu ? ' hidden' : ''}>${x.ghi ? `<div class="dg-ghi">📌 ${esc(x.ghi)}</div>` : ''}
        ${(f.length || lt.length || x.hinh) ? `<div class="dg-lt"><div class="dg-nhan">📘 Công thức – lý thuyết</div>${f.map(t => `<div class="ct-f" data-tex="${esc(tach(t))}"></div>`).join('')}${lt.length ? `<ul>${lt.map(t => `<li>${ht(t)}</li>`).join('')}</ul>` : ''}${x.hinh ? `<div class="ct-hinh">${x.hinh}</div>` : ''}</div>` : ''}
        ${(x.pp || []).length ? `<div class="ct-nut"><button type="button" data-cta="pp" aria-expanded="false">🧭 Phương pháp giải</button></div><div class="ct-an pp" data-k="pp" hidden><ol>${x.pp.map(p => `<li>${ht(p)}</li>`).join('')}</ol></div>` : ''}
        ${vd.map((v, i) => `<div class="dg-vd"><div class="de"><b>Ví dụ ${vd.length > 1 ? i + 1 : 'mẫu'}.</b> ${ht(v.de)}</div>${v.hinh ? `<div class="ct-hinh">${v.hinh}</div>` : ''}<div class="ct-nut"><button type="button" data-cta="lg${i}" aria-expanded="false">👁 Lời giải chi tiết</button></div><div class="ct-an" data-k="lg${i}" hidden>${lg(v)}</div></div>`).join('')}
        ${tl.map((v, i) => `<div class="dg-tl"><div class="de"><b>✍ Bài tự luyện${tl.length > 1 ? ' ' + (i + 1) : ''}.</b> ${ht(v.de)}</div>${v.hinh ? `<div class="ct-hinh">${v.hinh}</div>` : ''}<div class="ct-nut"><button type="button" data-cta="da${i}" aria-expanded="false">🔑 Đáp số</button></div><div class="ct-an kq" data-k="da${i}" hidden>${ht(v.da)}</div></div>`).join('')}
        </div></div>`;
    }
    function BKIT(x, i) { return `<div class="ct-it bk${x.sieu ? ' sieu' : ''}"><b class="t"><i>${x.sieu ? '⚡' : '🔥'} ${i + 1}.</i>${esc(x.t)}${x.sieu ? '<span class="ct-sieu">SIÊU BÍ KÍP</span>' : ''}</b><div class="ct-f" data-tex="${esc(tach(x.f))}"></div>${x.hinh ? `<div class="ct-hinh">${x.hinh}</div>` : ''}<div class="ct-nut"><button type="button" data-cta="cm" aria-expanded="false">💡 Chứng minh / nguyên lí</button><button type="button" data-cta="vd" aria-expanded="false">👁 Ví dụ minh hoạ</button></div><div class="ct-an cm" data-k="cm" hidden>${esc(x.cm)}</div><div class="ct-an" data-k="vd" hidden>${(Array.isArray(x.vd) ? x.vd : [x.vd]).map((v, k, m) => `<div class="vd-k">${vdHtml(v, m.length > 1 ? `Ví dụ ${k + 1}.` : '')}</div>`).join('')}</div></div>`; }
    ROOT.innerHTML = `<div class="ctw"><div class="ct-top"><button type="button" class="bk" data-ctds>◀ Các chương Toán ${esc(ST.lop)}</button></div>
      <div class="ct-h">Chương ${esc(c.so)}. ${esc(c.ten)}</div>
      <div class="ct-tab" role="tablist">${Object.keys(T).map(k => `<button type="button" role="tab" data-ctt="${k}" data-ctc="${ST.ch}" aria-selected="${k === ST.tab}">${T[k]}</button>`).join('')}</div>
      <div>${than}</div></div>`;
    toan(ROOT).then(() => { veNoi(); setTimeout(veNoi, 400); });
  }
  document.addEventListener('click', ev => {
    if (!ROOT || !ROOT.isConnected) return;
    const t = ev.target.closest && ev.target.closest('[data-ctl],[data-ctc],[data-ctds],[data-cta],[data-sdm],[data-sdb],[data-bkb],[data-dgb],[data-dgt]'); if (!t || !ROOT.contains(t)) return;
    if (t.dataset.sdb != null) { ST.sdi = +t.dataset.sdb; veCh(); return; }
    if (t.dataset.bkb != null) { ST.bkb = t.dataset.bkb; veCh(); return; }
    if (t.dataset.dgb != null) { ST.dgb = t.dataset.dgb; veCh(); return; }
    if (t.hasAttribute('data-dgt')) { const b = t.nextElementSibling; if (!b) return; const mo = b.hidden; b.hidden = !mo; t.setAttribute('aria-expanded', String(mo)); if (mo) toan(b); return; }
    if (t.dataset.sdm) { ST.sdm = t.dataset.sdm; try { localStorage.setItem('hs_ct_sdm', ST.sdm); } catch (e) { } veCh(); return; }
    if (t.dataset.ctl) { ST.lop = t.dataset.ctl; ST.ch = null; try { localStorage.setItem('hs_ct_lop', ST.lop); } catch (e) { } veDs(); return; }
    if (t.hasAttribute('data-ctds')) { ST.ch = null; veDs(); window.scrollTo(0, 0); return; }
    if (t.dataset.ctc != null) { if (ST.ch !== +t.dataset.ctc) { ST.sdi = -1; ST.bkb = ''; ST.dgb = ''; } ST.ch = +t.dataset.ctc; ST.tab = t.dataset.ctt || 'lt'; veCh(); window.scrollTo(0, 0); return; }
    if (t.hasAttribute('data-cta')) {
      const it = t.closest('.ct-it'), k = t.dataset.cta, an = k ? it.querySelector(`.ct-an[data-k="${k}"]`) : it.querySelector('.ct-an');
      if (!an) return; const mo = an.hidden; an.hidden = !mo; t.setAttribute('aria-expanded', String(mo));
      if (mo) toan(an);
    }
  });
  window.CONG_THUC = {
    mo(el, lop) {
      css(); ROOT = el; let l = String(lop || '12');
      try { const c = localStorage.getItem('hs_ct_lop'); if (/^1[0-2]$/.test(c || '')) l = c; } catch (e) { }
      if (!/^1[0-2]$/.test(l)) l = '12';
      let m = '2d'; try { m = localStorage.getItem('hs_ct_sdm') === '3d' ? '3d' : '2d'; } catch (e) { }
      ST = { lop: l, ch: null, tab: 'lt', sdm: m, sdi: -1, bkb: '', dgb: '' }; veDs();
    }
  };
})();
