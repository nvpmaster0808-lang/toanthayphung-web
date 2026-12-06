/* BÀI VIẾT TỪ GOOGLE SHEET (tab "Bài viết") – dùng cho /bai-viet/ (danh sách) và /bai-viet/<slug>/ (xem bài).
   Bài mới chỉ cần thêm 1 dòng vào tab "Bài viết" (tác vụ tự động làm việc này), web tự hiện sau ~5 phút. */
window.LINK_BAI_VIET_CSV = window.LINK_BAI_VIET_CSV || "https://docs.google.com/spreadsheets/d/e/2PACX-1vTikk0oofdaqrqS-v-kE19ThuEVdOo2WpFy_2HPib5nG-uth0nRVKgmuohkznW-hGytQNvpxcKbBJEh/pub?gid=209174331&single=true&output=csv";
(function(){
  var SITE="https://toanthayphung.vn", AUTHOR="Th.S Nguyễn Văn Phùng";
  var STATIC=[{"slug": "app-giao-vien-soan-chuyen-de-toan-tu-dong", "ten": "App Giáo viên: soạn chuyên đề Toán phân dạng tự động chỉ trong 1 phút"},{"slug": "lam-the-nao-giup-con-hoc-toan-huong-dan-phu-huynh", "ten": "Làm thế nào giúp con học Toán? Cẩm nang cho phụ huynh"}, {"slug": "van-gioi-toan-tien-tro-choi-luyen-toan-mien-phi", "ten": "Vạn Giới Toán Tiên: trò chơi luyện Toán miễn phí cho học sinh lớp 6 – 12"}, {"slug": "cong-thuc-dao-ham-day-du-va-cach-nho-nhanh", "ten": "Bảng công thức đạo hàm đầy đủ lớp 11 và mẹo nhớ nhanh"}, {"slug": "cap-so-cong-cap-so-nhan-cong-thuc-va-cac-dang-bai", "ten": "Cấp số cộng, cấp số nhân: công thức và 5 dạng bài thường gặp"}, {"slug": "cau-truc-de-thi-tot-nghiep-thpt-mon-toan-va-cach-tinh-diem", "ten": "Cấu trúc đề thi tốt nghiệp THPT môn Toán và cách tính điểm từng phần"}, {"slug": "lo-trinh-on-thi-vao-lop-10-mon-toan-6-thang", "ten": "Lộ trình ôn thi vào lớp 10 môn Toán trong 6 tháng (đạt 8+)"}, {"slug": "cong-thuc-luong-giac-can-nho-lop-10-lop-11", "ten": "Công thức lượng giác cần nhớ lớp 10 – 11 (kèm bảng giá trị đặc biệt)"}, {"slug": "phuong-trinh-bac-hai-va-dinh-li-vi-et-lop-9", "ten": "Phương trình bậc hai và định lí Vi-ét lớp 9: lý thuyết và bài tập có lời giải"}, {"slug": "cach-hoc-toan-hieu-qua-cho-hoc-sinh-mat-goc", "ten": "Cách học Toán hiệu quả cho học sinh mất gốc: 7 bước lấy lại nền tảng"}, {"slug": "gioi-han-day-so-cac-dang-bai-va-meo-giai-nhanh", "ten": "Giới hạn dãy số lớp 11: các dạng bài và mẹo giải nhanh"}]; // các bài viết cố định trong thư mục /bai-viet/
  function parseCSV(t){var R=[],r=[],c="",q=false;for(var i=0;i<t.length;i++){var ch=t[i];if(q){if(ch=='"'){if(t[i+1]=='"'){c+='"';i++;}else q=false;}else c+=ch;}else if(ch=='"')q=true;else if(ch==','){r.push(c);c="";}else if(ch=='\n'||ch=='\r'){if(ch=='\r'&&t[i+1]=='\n')i++;r.push(c);R.push(r);r=[];c="";}else c+=ch;}if(c!==""||r.length){r.push(c);R.push(r);}return R;}
  function esc(s){return String(s||"").replace(/[&<>"']/g,function(m){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[m];});}
  function pd(s){s=String(s||"").trim();var m=s.match(/^(\d{1,2})[\/\-.](\d{1,2})[\/\-.](\d{4})/);if(m)return new Date(+m[3],+m[2]-1,+m[1]);if(/^\d{5}/.test(s)){var d=new Date(1899,11,30);d.setDate(d.getDate()+Math.floor(+s));return d;}return null;}
  function fd(d){return d?("0"+d.getDate()).slice(-2)+"/"+("0"+(d.getMonth()+1)).slice(-2)+"/"+d.getFullYear():"";}
  var cache=null;
  window.loadBaiViet=function(){
    if(cache) return cache;
    cache=fetch(window.LINK_BAI_VIET_CSV,{cache:"no-store"}).then(function(r){if(!r.ok)throw new Error(r.status);return r.text();}).then(function(t){
      var rows=parseCSV(t), out=[];
      rows.forEach(function(r,i){ if(i===0&&/slug/i.test(r[0]||"")) return; var c=r.map(function(x){return String(x==null?"":x).trim();});
        if(!c[0]||!c[1]||/^kh[oô]ng$/i.test(c[13]||"")) return;
        out.push({slug:c[0].replace(/^\/+|\/+$/g,""),ten:c[1],mota:c[2],kw:c[3],lop:c[4].replace(/[^0-9]/g,""),cm:c[5]||"Bài viết",date:pd(c[6]),ngay:c[6],phut:c[7]||"",lead:c[8],html:c[9],faq:c[10],tl:c[11],anh:c[12]}); });
      out.sort(function(a,b){return (b.date?b.date.getTime():0)-(a.date?a.date.getTime():0);});
      return out;
    }).catch(function(e){ console.warn("Chưa đọc được tab Bài viết (cần Công bố lên web tab này):",e); return []; });
    return cache;
  };
  function card(a){return '<a class="card" href="/bai-viet/'+esc(a.slug)+'/"><span class="c">'+esc(a.cm)+(a.lop?" · Lớp "+esc(a.lop):"")+'</span><h3>'+esc(a.ten)+'</h3><p>'+esc(a.mota)+'</p><span class="m">📅 '+esc(fd(a.date)||a.ngay)+(a.phut?' · ⏱ '+esc(a.phut)+' phút đọc':'')+'</span></a>';}
  /* Trang danh sách: chèn bài từ Sheet lên đầu */
  window.renderBaiVietList=function(){
    var box=document.getElementById("cardsSheet"); if(!box) return;
    loadBaiViet().then(function(list){ var known={}; [].forEach.call(document.querySelectorAll(".cards a.card"),function(a){known[a.getAttribute("href")]=1;});
      box.innerHTML=list.filter(function(a){return !known["/bai-viet/"+a.slug+"/"];}).map(card).join(""); });
  };
  /* Trang xem bài */
  window.renderBaiViet=function(){
    var m=location.pathname.match(/^\/bai-viet\/([^\/]+)\/?$/), slug=m?decodeURIComponent(m[1]):"";
    var root=document.getElementById("bv");
    loadBaiViet().then(function(list){
      var a=list.filter(function(x){return x.slug===slug;})[0];
      if(!a){ root.innerHTML='<div class="hero"><h1>Không tìm thấy bài viết</h1><p class="lead">Bài viết có thể đã được đổi tên. Mời em xem danh sách bài viết.</p><div class="cta" style="margin:0"><a class="btn btn-gold" href="/bai-viet/">Xem tất cả bài viết</a></div></div>'; document.title="Không tìm thấy bài viết | Toán Thầy Phùng"; return; }
      var url=SITE+"/bai-viet/"+a.slug+"/";
      document.title=a.ten+" | Toán Thầy Phùng";
      function meta(sel,attr,val){var e=document.querySelector(sel);if(!e){e=document.createElement(sel.indexOf("link")===0?"link":"meta");var mm=sel.match(/\[(\w+(?::\w+)?)="([^"]+)"\]/);if(mm)e.setAttribute(mm[1],mm[2]);document.head.appendChild(e);}e.setAttribute(attr,val);}
      meta('meta[name="description"]',"content",a.mota); meta('meta[name="keywords"]',"content",a.kw); meta('link[rel="canonical"]',"href",url);
      meta('meta[property="og:title"]',"content",a.ten); meta('meta[property="og:description"]',"content",a.mota); meta('meta[property="og:url"]',"content",url);
      if(a.anh) meta('meta[property="og:image"]',"content",a.anh);
      var faqs=String(a.faq||"").split(/\n+/).map(function(l){var p=l.split("||");return p.length>1?{q:p[0].trim(),a:p.slice(1).join("||").trim()}:null;}).filter(Boolean);
      var div=document.createElement("div"); div.innerHTML=a.html||"";
      var hs=div.querySelectorAll("h2"), toc=""; [].forEach.call(hs,function(h,i){ if(!h.id) h.id="muc-"+(i+1); toc+='<li><a href="#'+h.id+'">'+esc(h.textContent)+'</a></li>'; });
      if(hs.length>2){ var ad=document.createElement("div"); ad.className="ad-slot"; ad.setAttribute("data-slot","mid"); hs[2].parentNode.insertBefore(ad,hs[2]); }
      var ld=[{"@context":"https://schema.org","@type":"Article","headline":a.ten,"name":a.ten,"description":a.mota,"author":{"@type":"Person","name":AUTHOR,"url":SITE+"/gioi-thieu/"},"publisher":{"@type":"Organization","name":"Toán Thầy Phùng","logo":{"@type":"ImageObject","url":SITE+"/assets/thay-phung-2.jpg"}},"datePublished":a.date?a.date.toISOString().slice(0,10):"","mainEntityOfPage":url,"image":a.anh||SITE+"/assets/thay-phung-2.jpg","inLanguage":"vi","keywords":a.kw,"articleSection":a.cm},
              {"@context":"https://schema.org","@type":"BreadcrumbList","itemListElement":[{"@type":"ListItem","position":1,"name":"Trang chủ","item":SITE+"/"},{"@type":"ListItem","position":2,"name":"Bài viết","item":SITE+"/bai-viet/"},{"@type":"ListItem","position":3,"name":a.ten,"item":url}]}];
      if(faqs.length) ld.push({"@context":"https://schema.org","@type":"FAQPage","mainEntity":faqs.map(function(f){return{"@type":"Question","name":f.q,"acceptedAnswer":{"@type":"Answer","text":f.a}};})});
      ld.forEach(function(x){var s=document.createElement("script");s.type="application/ld+json";s.textContent=JSON.stringify(x);document.head.appendChild(s);});
      var others=list.concat(STATIC).filter(function(x){return x.slug!==a.slug;}).slice(0,6).map(function(x){return '<li><a href="/bai-viet/'+esc(x.slug)+'/">'+esc(x.ten)+'</a></li>';}).join("");
      var tl=a.tl?'<div class="dl"><b>📥 Tải tài liệu của bài viết</b><p>📄 File PDF (in ngay) – tải miễn phí. 📝 File Word không công khai.</p><a class="btn btn-gold" href="'+esc(a.tl)+'" target="_blank" rel="noopener">⬇ Tải file PDF</a></div>':"";
      root.innerHTML=
        '<div class="crumb"><a href="/">Trang chủ</a> › <a href="/bai-viet/">Bài viết</a> › '+esc(a.cm)+'</div>'+
        '<div class="hero"><span class="tag">'+esc(a.cm)+(a.lop?" · Lớp "+esc(a.lop):"")+'</span><h1>'+esc(a.ten)+'</h1><p class="lead">'+(a.lead||esc(a.mota))+'</p>'+
        '<div class="meta"><span>✍ Tác giả: <b>'+AUTHOR+'</b></span><span>📅 Cập nhật: '+esc(fd(a.date)||a.ngay)+'</span>'+(a.phut?'<span>⏱ '+esc(a.phut)+' phút đọc</span>':'')+'</div></div>'+
        '<div class="layout"><article>'+(toc?'<div class="toc"><b>Nội dung bài viết</b><ul>'+toc+(faqs.length?'<li><a href="#hoi-dap">Câu hỏi thường gặp</a></li>':'')+'</ul></div>':'')+tl+
        '<div class="ad-slot" data-slot="top"></div><div id="bvBody"></div>'+
        (faqs.length?'<h2 id="hoi-dap">Câu hỏi thường gặp</h2><div class="faq">'+faqs.map(function(f){return '<details><summary>'+esc(f.q)+'</summary><p>'+esc(f.a)+'</p></details>';}).join("")+'</div>':'')+
        '<div class="cta"><b>Luyện tập ngay để nhớ lâu</b><p>Làm đề online có chấm điểm tức thì, lời giải chi tiết từng bước và báo cáo năng lực – hoàn toàn miễn phí.</p><div class="btns"><a class="btn btn-gold" href="/#luyen-de">Đề online</a><a class="btn btn-line" href="/#tai-lieu">Tải tài liệu miễn phí</a></div></div>'+
        '<div class="ad-slot" data-slot="bottom"></div>'+
        '<div class="author"><img src="/assets/thay-phung-2.jpg" alt="'+AUTHOR+'" width="62" height="62"><p><b>'+AUTHOR+'</b> – giáo viên Toán THCS và THPT, biên soạn tài liệu và đề luyện tập theo chương trình SGK mới. Liên hệ học Online + Offline: Zalo <a href="https://zalo.me/0365201693">0365.201.693</a>.</p></div>'+
        '</article><aside class="side"><div class="box"><h4>Bài viết khác</h4><ul>'+others+'</ul></div><div class="box"><h4>Đề online</h4><p style="font-size:14.5px;color:var(--muted);margin-bottom:10px">Làm đề có tính giờ, chấm điểm ngay, xem lời giải từng bước.</p><a class="btn btn-gold" href="/#luyen-de">Vào luyện đề</a></div><div class="ad-slot" data-slot="side"></div></aside></div>';
      document.getElementById("bvBody").appendChild(div);
      var go=function(){ if(window.renderMathInElement) renderMathInElement(root,{delimiters:[{left:"$$",right:"$$",display:true},{left:"$",right:"$",display:false}],throwOnError:false}); else setTimeout(go,200); }; go();
      if(location.hash){ var t=document.getElementById(location.hash.slice(1)); if(t) setTimeout(function(){t.scrollIntoView();},300); }
      document.dispatchEvent(new Event("bv:ready"));
    });
  };
})();
