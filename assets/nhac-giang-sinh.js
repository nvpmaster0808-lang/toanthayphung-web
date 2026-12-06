/* =====================================================================
   NHẠC NỀN GIÁNG SINH – Toán Thầy Phùng
   - Nhạc do trình duyệt tự phát (Web Audio), không dùng file mp3 nên web không nặng.
   - 5 bài giáng sinh cổ điển (giai điệu dân gian / đã hết bản quyền), phối lại kiểu chuông.
   - Nút nổi bên trái: bấm để mở danh sách, bật / tắt, chuyển bài, chỉnh âm lượng.
   - Đang làm bài luyện đề thì nhạc tự tạm dừng, đóng bài làm thì phát tiếp.
   CẤU HÌNH: muốn tắt hẳn nhạc, đổi BAT thành false. Sau ngày DEN, nút nhạc tự ẩn.
   ===================================================================== */
(function () {
  var CAU_HINH_NHAC = {
    BAT: false,           // true = hiện nút nhạc Giáng sinh; false = ẩn hẳn
    DEN: "2027-01-10",    // sau ngày này (năm-tháng-ngày) nút nhạc tự ẩn
    AM_LUONG: 0.5         // âm lượng mặc định (0 → 1)
  };
  if (!CAU_HINH_NHAC.BAT) return;
  if (new Date() > new Date(CAU_HINH_NHAC.DEN + "T23:59:59")) return;
  if (window.__xmasMusic) return; window.__xmasMusic = true;

  /* ---------- 5 bài ---------- */
  var SONGS = [
    { t: "Jingle Bells", s: "Tiếng chuông leng keng", bpm: 140, bar: 4, off: 0, jingle: true,
      m: "G4 E5 D5 C5 G4:3 G4:.5 G4:.5 G4 E5 D5 C5 A4:4 A4 F5 E5 D5 B4:4 G5 G5 F5 D5 E5:4 " +
         "G4 E5 D5 C5 G4:4 G4 E5 D5 C5 A4:3 A4 A4 F5 E5 D5 G5 G5 G5 G5 A5 G5 F5 D5 C5:4 " +
         "E5 E5 E5:2 E5 E5 E5:2 E5 G5 C5:1.5 D5:.5 E5:4 F5 F5 F5:1.5 F5:.5 F5 E5 E5 E5:.5 E5:.5 E5 D5 D5 E5 D5:2 G5:2 " +
         "E5 E5 E5:2 E5 E5 E5:2 E5 G5 C5:1.5 D5:.5 E5:4 F5 F5 F5:1.5 F5:.5 F5 E5 E5 E5:.5 E5:.5 G5 G5 F5 D5 C5:4" },
    { t: "We Wish You a Merry Christmas", s: "Chúc mừng Giáng sinh", bpm: 168, bar: 3, off: 1,
      m: "G4 C5 C5:.5 D5:.5 C5:.5 B4:.5 A4 A4 A4 D5 D5:.5 E5:.5 D5:.5 C5:.5 B4 G4 G4 E5 E5:.5 F5:.5 E5:.5 D5:.5 C5 A4 G4:.5 G4:.5 A4 D5 B4 C5:2 " +
         "G4 C5 C5 C5 B4:2 B4 C5 B4 A4 G4:2 D5 E5 D5:.5 D5:.5 C5:.5 C5:.5 G5 G4 G4:.5 G4:.5 A4 D5 B4 C5:3" },
    { t: "Silent Night", s: "Đêm thánh vô cùng", bpm: 92, bar: 3, off: 0,
      m: "G4:1.5 A4:.5 G4 E4:3 G4:1.5 A4:.5 G4 E4:3 D5:2 D5 B4:3 C5:2 C5 G4:3 " +
         "A4:2 A4 C5:1.5 B4:.5 A4 G4:1.5 A4:.5 G4 E4:3 A4:2 A4 C5:1.5 B4:.5 A4 G4:1.5 A4:.5 G4 E4:3 " +
         "D5:2 D5 F5:1.5 D5:.5 B4 C5:3 E5:3 C5 G4 E4 G4:1.5 F4:.5 D4 C4:6" },
    { t: "Deck the Halls", s: "Trang hoàng nhà cửa", bpm: 150, bar: 4, off: 0,
      m: "G5:1.5 F5:.5 E5 D5 C5 D5 E5 C5 D5:.5 E5:.5 F5:.5 D5:.5 E5:1.5 D5:.5 C5 B4 C5:2 " +
         "G5:1.5 F5:.5 E5 D5 C5 D5 E5 C5 D5:.5 E5:.5 F5:.5 D5:.5 E5:1.5 D5:.5 C5 B4 C5:2 " +
         "D5:1.5 E5:.5 F5 D5 E5:1.5 F5:.5 G5 D5 E5:.5 F#5:.5 G5 A5:.5 B5:.5 C6 B5 A5 G5:2 " +
         "G5:1.5 F5:.5 E5 D5 C5 D5 E5 C5 A5:.5 A5:.5 A5:.5 A5:.5 G5:1.5 F5:.5 E5 D5 C5:2" },
    { t: "Joy to the World", s: "Mừng Chúa ra đời", bpm: 104, bar: 2, off: 0,
      m: "C6:2 B5:1.5 A5:.5 G5:3 F5 E5:2 D5:2 C5:3 G5 A5:3 A5 B5:3 B5 C6:3 " +
         "C6 C6 B5 A5 G5 G5:1.5 F5:.5 E5 C6 C6 B5 A5 G5 G5:1.5 F5:.5 E5 " +
         "E5 E5 E5 E5 E5:.5 F5:.5 G5:3 F5:.5 E5:.5 D5 D5 D5 D5:.5 E5:.5 F5:3 " +
         "E5:.5 D5:.5 C5 C6:2 A5 G5:1.5 F5:.5 E5 F5 E5:2 D5:2 C5:4" }
  ];

  /* ---------- phân tích nốt & tự hòa âm ---------- */
  var PC = { C: 0, D: 2, E: 4, F: 5, G: 7, A: 9, B: 11 };
  function midi(n) { var m = n.match(/^([A-G])(#|b)?(\d)$/); return 12 * (+m[3] + 1) + PC[m[1]] + (m[2] === "#" ? 1 : m[2] === "b" ? -1 : 0); }
  var CHORDS = [["C", [0, 4, 7], .3], ["F", [5, 9, 0], .25], ["G", [7, 11, 2], .25], ["Am", [9, 0, 4], 0], ["Dm", [2, 5, 9], 0], ["Em", [4, 7, 11], 0], ["D", [2, 6, 9], 0]];
  function build(song) {
    var notes = [], t = 0;
    song.m.trim().split(/\s+/).forEach(function (tok) {
      var p = tok.split(":"), d = p[1] ? parseFloat(p[1]) : 1;
      notes.push({ t: t, d: d, n: midi(p[0]) }); t += d;
    });
    var total = t, chords = [], w = song.bar <= 2 ? 2 : song.bar, prev = "C";
    for (var s = -song.off; s < total; s += w) {
      var a = Math.max(0, s), b = Math.min(total, s + w); if (b <= a) continue;
      var best = null, bs = -1;
      CHORDS.forEach(function (c) {
        var sc = c[2] + (c[0] === prev ? .15 : 0);
        notes.forEach(function (x) {
          var o = Math.min(b, x.t + x.d) - Math.max(a, x.t);
          if (o > 0 && c[1].indexOf(x.n % 12) >= 0) sc += o * (x.t >= a ? 1.2 : 1);
        });
        if (sc > bs) { bs = sc; best = c; }
      });
      prev = best[0]; chords.push({ t: a, d: b - a, c: best[1] });
    }
    return { notes: notes, chords: chords, total: total };
  }
  SONGS.forEach(function (s) { s.ev = build(s); });

  /* ---------- âm thanh ---------- */
  var ctx = null, master = null, bus = null, noiseBuf = null;
  var st = { on: false, i: 0, vol: CAU_HINH_NHAC.AM_LUONG, startAt: 0, ni: 0, ci: 0, beat: 0, timer: null };
  try { var sv = JSON.parse(localStorage.getItem("xmas_music") || "{}"); if (sv.i != null) st.i = sv.i % SONGS.length; if (sv.vol != null) st.vol = sv.vol; } catch (e) {}
  function save() { try { localStorage.setItem("xmas_music", JSON.stringify({ i: st.i, vol: st.vol, on: st.on })); } catch (e) {} }
  function hz(n) { return 440 * Math.pow(2, (n - 69) / 12); }
  function ensure() {
    if (ctx) return;
    var AC = window.AudioContext || window.webkitAudioContext; if (!AC) return;
    ctx = new AC();
    var comp = ctx.createDynamicsCompressor(); comp.threshold.value = -18; comp.ratio.value = 4;
    master = ctx.createGain(); master.gain.value = st.vol * .55;
    master.connect(comp); comp.connect(ctx.destination);
    noiseBuf = ctx.createBuffer(1, ctx.sampleRate * .3, ctx.sampleRate);
    var d = noiseBuf.getChannelData(0); for (var i = 0; i < d.length; i++) d[i] = (Math.random() * 2 - 1);
  }
  function env(g, t, peak, a, dec) { g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(peak, t + a); g.gain.exponentialRampToValueAtTime(0.0001, t + a + dec); }
  function bell(t, n, d) {
    var f = hz(n), dur = Math.max(.7, d * 1.7);
    [[1, .32, "sine"], [2.003, .12, "sine"], [3.01, .05, "sine"], [1, .06, "triangle"]].forEach(function (h) {
      var o = ctx.createOscillator(), g = ctx.createGain(); o.type = h[2]; o.frequency.value = f * h[0];
      env(g, t, h[1], .006, dur / (h[0] > 2 ? 2 : 1)); o.connect(g); g.connect(bus); o.start(t); o.stop(t + dur + .1);
    });
  }
  function pad(t, pcs, d) {
    pcs.forEach(function (pc, k) {
      var o = ctx.createOscillator(), g = ctx.createGain(); o.type = "sine"; o.frequency.value = hz(60 + pc);
      g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(.035, t + .12); g.gain.setValueAtTime(.035, t + Math.max(.13, d - .15)); g.gain.exponentialRampToValueAtTime(0.0001, t + d + .1);
      o.connect(g); g.connect(bus); o.start(t); o.stop(t + d + .15);
    });
    var b = ctx.createOscillator(), gb = ctx.createGain(); b.type = "triangle"; b.frequency.value = hz(48 + pcs[0]);
    env(gb, t, .16, .01, Math.min(d, 1.4)); b.connect(gb); gb.connect(bus); b.start(t); b.stop(t + d + .1);
  }
  function jingle(t, acc) {
    var s = ctx.createBufferSource(), f = ctx.createBiquadFilter(), g = ctx.createGain();
    s.buffer = noiseBuf; f.type = "highpass"; f.frequency.value = 7000;
    env(g, t, acc ? .07 : .035, .004, .12); s.connect(f); f.connect(g); g.connect(bus); s.start(t); s.stop(t + .2);
  }
  function startSong(i, at) {
    st.i = i; st.ni = 0; st.ci = 0; st.beat = 0;
    if (bus) { var old = bus; try { old.gain.setTargetAtTime(0.0001, ctx.currentTime, .08); setTimeout(function () { old.disconnect(); }, 600); } catch (e) {} }
    bus = ctx.createGain(); bus.gain.value = 1; bus.connect(master);
    st.startAt = (at || ctx.currentTime) + (at ? .08 : .25); save(); render();
  }
  function tick() {
    if (!ctx || !st.on) return;
    var song = SONGS[st.i], spb = 60 / song.bpm, ev = song.ev, horizon = ctx.currentTime + .25;
    while (st.ni < ev.notes.length && st.startAt + ev.notes[st.ni].t * spb < horizon) {
      var x = ev.notes[st.ni++]; bell(st.startAt + x.t * spb, x.n, x.d * spb);
    }
    while (st.ci < ev.chords.length && st.startAt + ev.chords[st.ci].t * spb < horizon) {
      var c = ev.chords[st.ci++]; pad(st.startAt + c.t * spb, c.c, c.d * spb);
    }
    if (song.jingle) while (st.beat < ev.total && st.startAt + st.beat * spb < horizon) { jingle(st.startAt + st.beat * spb, st.beat % 2 === 0); st.beat++; }
    if (st.ni >= ev.notes.length && ctx.currentTime > st.startAt + ev.total * spb - .2) startSong((st.i + 1) % SONGS.length, st.startAt + ev.total * spb + .6 * spb);
  }
  /* Mở khoá âm thanh trên điện thoại (iPhone: phát được cả khi gạt nút im lặng) */
  var silentEl = null;
  function silentWav() {
    var n = 4000, b = new Uint8Array(44 + n), v = new DataView(b.buffer), w = function (o, s) { for (var i = 0; i < s.length; i++) b[o + i] = s.charCodeAt(i); };
    w(0, "RIFF"); v.setUint32(4, 36 + n, true); w(8, "WAVEfmt "); v.setUint32(16, 16, true); v.setUint16(20, 1, true); v.setUint16(22, 1, true);
    v.setUint32(24, 8000, true); v.setUint32(28, 8000, true); v.setUint16(32, 1, true); v.setUint16(34, 8, true); w(36, "data"); v.setUint32(40, n, true);
    for (var i = 0; i < n; i++) b[44 + i] = 128;
    var s = ""; for (var j = 0; j < b.length; j++) s += String.fromCharCode(b[j]); return "data:audio/wav;base64," + btoa(s);
  }
  function unlock() {
    try { if (navigator.audioSession) navigator.audioSession.type = "playback"; } catch (e) {}
    try {
      if (!silentEl) { silentEl = document.createElement("audio"); silentEl.src = silentWav(); silentEl.loop = true; silentEl.setAttribute("playsinline", ""); silentEl.setAttribute("x-webkit-airplay", "deny"); silentEl.preload = "auto"; }
      var p = silentEl.play(); if (p && p.catch) p.catch(function () {});
    } catch (e) {}
    try { var b = ctx.createBuffer(1, 1, 22050), s = ctx.createBufferSource(); s.buffer = b; s.connect(ctx.destination); s.start(0); } catch (e) {}
  }
  function play() {
    ensure(); if (!ctx) { alert("Trình duyệt này chưa hỗ trợ phát nhạc."); return; }
    unlock(); if (ctx.state !== "running") ctx.resume();
    if (!st.on) { st.on = true; startSong(st.i); }
    clearInterval(st.timer); st.timer = setInterval(tick, 40); tick(); save(); render();
  }
  function stop() {
    st.on = false; clearInterval(st.timer); try { if (silentEl) silentEl.pause(); } catch (e) {}
    if (bus) { var old = bus; bus = null; try { old.gain.setTargetAtTime(0.0001, ctx.currentTime, .05); setTimeout(function () { old.disconnect(); }, 500); } catch (e) {} }
    save(); render();
  }
  function choose(i) { ensure(); if (!ctx) return; unlock(); if (ctx.state !== "running") ctx.resume(); st.on = true; startSong(i); clearInterval(st.timer); st.timer = setInterval(tick, 40); tick(); }

  /* ---------- giao diện ---------- */
  var css = ".xm-wrap{position:fixed;left:0;top:calc(50% + 132px);z-index:2147483000;font-family:inherit}" +
    "@media (max-width:1299px){.xm-wrap{top:auto;bottom:96px;left:10px}}" +
    ".xm-btn{width:58px;height:58px;border-radius:0 18px 18px 0;border:1.5px solid #d4af37;border-left:0;background:linear-gradient(160deg,#0f2a5a,#061226);color:#fff;cursor:pointer;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:1px;box-shadow:0 8px 24px rgba(0,0,0,.35);position:relative;padding:0}" +
    "@media (max-width:1299px){.xm-btn{border-radius:50%;border-left:1.5px solid #d4af37}}" +
    ".xm-btn .tree{font-size:24px;line-height:1}.xm-btn small{font-size:9.5px;color:#f1d27a;font-weight:700;letter-spacing:.04em}" +
    ".xm-btn:hover{box-shadow:0 0 0 3px rgba(241,210,122,.35),0 8px 24px rgba(0,0,0,.35)}" +
    ".xm-btn.on .tree{animation:xmSw 1.6s ease-in-out infinite}@keyframes xmSw{0%,100%{transform:rotate(-8deg)}50%{transform:rotate(8deg)}}" +
    ".xm-btn:not(.on)::after{content:'';position:absolute;inset:-4px;border-radius:inherit;border:2px solid rgba(241,210,122,.7);animation:xmPulse 2s ease-out infinite}@keyframes xmPulse{from{opacity:.9;transform:scale(.92)}to{opacity:0;transform:scale(1.25)}}" +
    ".xm-tip{position:absolute;left:66px;top:50%;transform:translateY(-50%);white-space:nowrap;background:#0b1b3a;color:#f1d27a;border:1px solid #d4af37;padding:6px 11px;border-radius:8px;font-size:13px;font-weight:600;pointer-events:none;opacity:0;transition:.18s}" +
    ".xm-wrap:hover .xm-tip{opacity:1}.xm-wrap.open .xm-tip{opacity:0}" +
    ".xm-panel{position:absolute;left:66px;bottom:0;width:290px;background:linear-gradient(170deg,#0f2a5a,#071530);border:1.5px solid #d4af37;border-radius:16px;box-shadow:0 18px 50px rgba(0,0,0,.45);padding:14px;color:#e8eefc;display:none}" +
    ".xm-wrap.open .xm-panel{display:block;animation:xmIn .2s ease-out}@keyframes xmIn{from{opacity:0;transform:translateX(-8px)}to{opacity:1;transform:none}}" +
    "@media (max-width:420px){.xm-panel{width:calc(100vw - 90px)}}" +
    ".xm-head{display:flex;align-items:center;justify-content:space-between;margin-bottom:10px}.xm-head b{color:#f6dc8a;font-size:15.5px}.xm-x{background:none;border:0;color:#c9d3e4;font-size:20px;cursor:pointer;line-height:1}" +
    ".xm-list{display:flex;flex-direction:column;gap:6px;margin:0;padding:0;list-style:none}" +
    ".xm-list button{width:100%;text-align:left;display:flex;align-items:center;gap:10px;padding:8px 10px;border-radius:10px;border:1px solid rgba(212,175,55,.28);background:rgba(255,255,255,.04);color:#e8eefc;cursor:pointer;font:inherit}" +
    ".xm-list button:hover{border-color:#f1d27a;background:rgba(241,210,122,.08)}" +
    ".xm-list button .n{width:24px;height:24px;border-radius:50%;flex:none;display:flex;align-items:center;justify-content:center;background:rgba(241,210,122,.15);color:#f1d27a;font-size:12px;font-weight:700}" +
    ".xm-list button .tt{display:flex;flex-direction:column;line-height:1.25}.xm-list button .tt b{font-size:14px}.xm-list button .tt small{font-size:12px;color:#9fb0d0}" +
    ".xm-list button.cur{background:linear-gradient(160deg,#f6dc8a,#c9a227);color:#0b1b3a;border-color:#f6dc8a}.xm-list button.cur .tt small{color:#3a2d06}.xm-list button.cur .n{background:#0b1b3a;color:#f6dc8a}" +
    ".xm-ctl{display:flex;align-items:center;gap:8px;margin-top:12px}.xm-ctl button{border:1px solid #d4af37;background:rgba(255,255,255,.06);color:#f6dc8a;border-radius:10px;height:36px;min-width:38px;cursor:pointer;font-size:15px}" +
    ".xm-ctl .pp{flex:1;background:linear-gradient(160deg,#f6dc8a,#c9a227);color:#0b1b3a;font-weight:700;font-size:14px}" +
    ".xm-vol{display:flex;align-items:center;gap:8px;margin-top:10px;font-size:13px;color:#c9d3e4}.xm-vol input{flex:1;accent-color:#d4af37}" +
    ".xm-snow{margin-top:10px;width:100%;height:34px;border-radius:10px;border:1px solid rgba(212,175,55,.5);background:rgba(255,255,255,.05);color:#e8eefc;cursor:pointer;font-family:inherit;font-size:13.5px;font-weight:600}.xm-snow:hover{border-color:#f1d27a}" +
    ".xm-note{margin-top:8px;font-size:11.5px;color:#8fa1c4}";
  var sty = document.createElement("style"); sty.textContent = css; document.head.appendChild(sty);
  var wrap = document.createElement("div"); wrap.className = "xm-wrap"; wrap.setAttribute("aria-label", "Nhạc Giáng sinh");
  wrap.innerHTML = '<button class="xm-btn" type="button" aria-label="Nhạc Giáng sinh"><span class="tree">🎄</span><small>NHẠC</small></button>' +
    '<span class="xm-tip">🎶 Bật nhạc Giáng sinh</span>' +
    '<div class="xm-panel" role="dialog" aria-label="Chọn nhạc Giáng sinh"><div class="xm-head"><b>🎄 Nhạc Giáng sinh</b><button class="xm-x" type="button" aria-label="Đóng">×</button></div>' +
    '<ul class="xm-list"></ul><div class="xm-ctl"><button type="button" class="prev" aria-label="Bài trước">⏮</button><button type="button" class="pp"></button><button type="button" class="next" aria-label="Bài sau">⏭</button></div>' +
    '<label class="xm-vol">🔈<input type="range" min="0" max="100" aria-label="Âm lượng"></label>' +
    '<button type="button" class="xm-snow"></button>' +
    '<div class="xm-note">Bấm tên bài để nghe. Nhạc tự chuyển bài, tự dừng khi em đang làm bài luyện đề.</div></div>';
  var btn = wrap.querySelector(".xm-btn"), list = wrap.querySelector(".xm-list"), pp = wrap.querySelector(".pp"), vol = wrap.querySelector(".xm-vol input");
  list.innerHTML = SONGS.map(function (s, i) { return '<li><button type="button" data-i="' + i + '"><span class="n">' + (i + 1) + '</span><span class="tt"><b>' + s.t + '</b><small>' + s.s + '</small></span></button></li>'; }).join("");
  vol.value = Math.round(st.vol * 100);
  document.addEventListener("visibilitychange", function () { if (!document.hidden && st.on && ctx && ctx.state !== "running") { ctx.resume(); try { silentEl && silentEl.play(); } catch (e) {} } });
  function render() {
    btn.classList.toggle("on", st.on);
    wrap.querySelector(".xm-tip").textContent = st.on ? "🎶 Đang phát: " + SONGS[st.i].t : "🎶 Bật nhạc Giáng sinh";
    pp.textContent = st.on ? "⏸ Tắt nhạc" : "▶ Bật nhạc";
    [].forEach.call(list.querySelectorAll("button"), function (b) { b.classList.toggle("cur", +b.dataset.i === st.i); });
  }
  btn.addEventListener("click", function (e) { e.stopPropagation(); wrap.classList.toggle("open"); });
  wrap.querySelector(".xm-x").addEventListener("click", function () { wrap.classList.remove("open"); });
  list.addEventListener("click", function (e) { var b = e.target.closest("button"); if (b) choose(+b.dataset.i); });
  pp.addEventListener("click", function () { st.on ? stop() : play(); });
  wrap.querySelector(".prev").addEventListener("click", function () { choose((st.i + SONGS.length - 1) % SONGS.length); });
  wrap.querySelector(".next").addEventListener("click", function () { choose((st.i + 1) % SONGS.length); });
  vol.addEventListener("input", function () { st.vol = vol.value / 100; if (master) master.gain.setTargetAtTime(st.vol * .55, ctx.currentTime, .05); save(); });
  document.addEventListener("click", function (e) { if (!wrap.contains(e.target)) wrap.classList.remove("open"); });
  var snowBtn = wrap.querySelector(".xm-snow");
  function renderSnow() { if (!window.__snow) { snowBtn.style.display = "none"; return; } snowBtn.style.display = ""; snowBtn.textContent = window.__snow.isOn() ? "❄ Tắt hiệu ứng tuyết rơi" : "❄ Bật hiệu ứng tuyết rơi"; }
  snowBtn.addEventListener("click", function () { if (window.__snow) { window.__snow.toggle(); renderSnow(); } });
  btn.addEventListener("click", renderSnow);
  function mount() { document.body.appendChild(wrap); render(); renderSnow(); }
  if (document.body) mount(); else document.addEventListener("DOMContentLoaded", mount);

  /* tự dừng khi đang làm bài luyện đề, đóng bài thì phát tiếp */
  var pausedByExam = false;
  setInterval(function () {
    var ex = document.getElementById("exam"), open = !!(ex && ex.classList.contains("open"));
    if (open && st.on) { pausedByExam = true; stop(); }
    else if (!open && pausedByExam) { pausedByExam = false; play(); }
  }, 800);
})();
