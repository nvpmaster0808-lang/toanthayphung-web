/* ẨN / HIỆN THANH BÊN TRÁI (Kết nối + nút Nhạc) – dùng chung cho trang chủ và trang tài liệu.
   Người xem bấm nút "‹" để thu gọn, bấm "›" để hiện lại; web nhớ lựa chọn cho lần sau. */
(function(){
  if(window.__leftBar) return; window.__leftBar=true;
  var css=".side-social,.xm-wrap{transition:transform .3s ease,opacity .3s ease}"+
  "html.ls-hidden .side-social{transform:translate(-115%,-50%);opacity:0;pointer-events:none}"+
  "html.ls-hidden .xm-wrap{transform:translateX(-130%);opacity:0;pointer-events:none}"+
  ".ls-toggle{position:fixed;left:0;top:calc(50% - 168px);z-index:2147483001;width:30px;height:42px;border:1.5px solid #d4af37;border-left:0;border-radius:0 12px 12px 0;"+
  "background:linear-gradient(160deg,#f6dc8a,#c9a227);color:#0b1b3a;font-size:20px;font-weight:800;line-height:1;cursor:pointer;display:flex;align-items:center;justify-content:center;box-shadow:0 6px 18px rgba(0,0,0,.3);padding:0;transition:width .2s}"+
  ".ls-toggle:hover{width:36px}"+
  ".ls-toggle .tip{position:absolute;left:42px;white-space:nowrap;background:#0b1b3a;color:#f1d27a;border:1px solid #d4af37;padding:5px 10px;border-radius:8px;font-size:12.5px;font-weight:600;opacity:0;pointer-events:none;transition:.18s}"+
  ".ls-toggle:hover .tip{opacity:1}"+
  "html.ls-hidden .ls-toggle{top:50%;transform:translateY(-50%);height:96px;flex-direction:column;gap:4px}"+
  "html.ls-hidden .ls-toggle small{writing-mode:vertical-rl;transform:rotate(180deg);font-size:10px;letter-spacing:.18em;font-weight:700}"+
  ".ls-toggle small{display:none}html.ls-hidden .ls-toggle small{display:block}"+
  "@media (max-width:1299px){.ls-toggle{top:auto;bottom:162px;height:36px;width:26px}html.ls-hidden .ls-toggle{top:auto;bottom:100px;transform:none;height:76px}}";
  var s=document.createElement("style"); s.textContent=css; document.head.appendChild(s);
  var hidden=false; try{hidden=localStorage.getItem("left_bar_hidden")==="1";}catch(e){}
  if(hidden) document.documentElement.classList.add("ls-hidden");
  var b=document.createElement("button"); b.type="button"; b.className="ls-toggle";
  function render(){ var h=document.documentElement.classList.contains("ls-hidden");
    b.innerHTML=(h?"›<small>HIỆN</small>":"‹")+'<span class="tip">'+(h?"Hiện thanh Kết nối":"Ẩn thanh bên trái")+'</span>';
    b.setAttribute("aria-label",h?"Hiện thanh bên trái":"Ẩn thanh bên trái"); }
  b.addEventListener("click",function(){ var h=document.documentElement.classList.toggle("ls-hidden");
    try{localStorage.setItem("left_bar_hidden",h?"1":"0");}catch(e){} render(); });
  function mount(){ document.body.appendChild(b); render(); }
  if(document.body) mount(); else document.addEventListener("DOMContentLoaded",mount);
})();
