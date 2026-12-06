/* HIỆU ỨNG TUYẾT RƠI NHẸ – mùa Giáng sinh.
   Tuyết thưa, rơi chậm, không che chữ, không cản bấm chuột. Tự ẩn khi đang làm bài luyện đề.
   CẤU HÌNH: BAT = false để tắt hẳn; DEN = ngày tự tắt; MAT_DO = độ dày (1 = mặc định, 0.5 = thưa hơn, 1.5 = dày hơn). */
(function(){
  var CFG={ BAT:true, DEN:"2027-01-10", MAT_DO:1 };
  if(!CFG.BAT || new Date()>new Date(CFG.DEN+"T23:59:59") || window.__snow) return;
  try{ if(window.top!==window.self) return; }catch(e){ return; }      // bản 207: không tuyết rơi khi trang mở trong App (khung trong app)
  if(window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  var on=true; try{ on=localStorage.getItem("snow_off")!=="1"; }catch(e){}
  var cv=document.createElement("canvas"), cx=cv.getContext("2d"), W=0,H=0,flakes=[],raf=0,dpr=Math.min(window.devicePixelRatio||1,(innerWidth<900?1:1.5));
  cv.setAttribute("aria-hidden","true");
  cv.style.cssText="position:fixed;inset:0;width:100vw;height:100vh;pointer-events:none;z-index:2147482000;transition:opacity .6s";
  var SP=document.createElement("canvas"); SP.width=SP.height=32; (function(){ var g=SP.getContext("2d"), r=g.createRadialGradient(16,16,0,16,16,16); r.addColorStop(0,"rgba(255,255,255,1)"); r.addColorStop(.45,"rgba(255,255,255,.95)"); r.addColorStop(.7,"rgba(255,255,255,.3)"); r.addColorStop(1,"rgba(255,255,255,0)"); g.fillStyle=r; g.fillRect(0,0,32,32); })(); // bông tuyết vẽ sẵn 1 lần (nhẹ hơn shadowBlur)
  function make(y){ var r=Math.random(); return { x:Math.random()*W, y:y==null?Math.random()*H:-10, r:.8+r*2.2, a:.35+r*.5, vy:.25+r*.75, ph:Math.random()*6.28, sw:.3+Math.random()*.7 }; }
  function size(){ W=innerWidth; H=innerHeight; cv.width=W*dpr; cv.height=H*dpr; cx.setTransform(dpr,0,0,dpr,0,0);
    var n=Math.round(Math.min(55,Math.max(14,W*H/38000))*CFG.MAT_DO); while(flakes.length<n) flakes.push(make()); flakes.length=n; }
  function frame(){
    cx.clearRect(0,0,W,H);
    for(var i=0;i<flakes.length;i++){ var f=flakes[i]; f.ph+=.012; f.y+=f.vy; f.x+=Math.sin(f.ph)*f.sw*.5;
      if(f.y>H+6||f.x<-10||f.x>W+10){ flakes[i]=make(-1); continue; }
      var d=f.r*4; cx.globalAlpha=f.a; cx.drawImage(SP,f.x-d/2,f.y-d/2,d,d); }
    cx.globalAlpha=1;
    raf=requestAnimationFrame(frame);
  }
  function start(){ if(raf) return; cv.style.opacity="1"; raf=requestAnimationFrame(frame); }
  function stop(){ cancelAnimationFrame(raf); raf=0; cx.clearRect(0,0,W,H); cv.style.opacity="0"; }
  function examOpen(){ var ex=document.getElementById("exam"); return !!(ex&&ex.classList.contains("open")); }
  function gameOpen(){ return document.documentElement.classList.contains("tcg-on"); }
  function update(){ (on && !document.hidden && !examOpen() && !gameOpen()) ? start() : stop(); }
  window.__snow={ isOn:function(){return on;}, toggle:function(){ on=!on; try{localStorage.setItem("snow_off",on?"0":"1");}catch(e){} update(); return on; } };
  function mount(){ document.body.appendChild(cv); size(); update(); }
  addEventListener("resize",size); document.addEventListener("visibilitychange",update); setInterval(update,1000); try{ new MutationObserver(update).observe(document.documentElement,{attributes:true,attributeFilter:["class"]}); }catch(e){}
  if(document.body) mount(); else document.addEventListener("DOMContentLoaded",mount);
})();
