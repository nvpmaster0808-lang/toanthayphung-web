/* QUẢNG CÁO GOOGLE ADSENSE – chỉ hiện sau khi thầy được Google duyệt.
   Cách bật: điền mã nhà xuất bản (dạng "ca-pub-1234567890123456") vào ADSENSE_CLIENT bên dưới,
   đồng thời sửa file ads.txt ở thư mục gốc theo hướng dẫn trong HUONG-DAN.txt (mục 26).
   Để trống ADSENSE_CLIENT thì web không tải quảng cáo và các ô quảng cáo tự ẩn. */
(function(){
  var ADSENSE_CLIENT = "";      // ví dụ: "ca-pub-1234567890123456"
  var QUANG_CAO_TU_DONG = true; // true = để Google tự chọn vị trí (Auto ads); ngoài ra web còn đặt sẵn các ô trong bài viết
  if(!/^ca-pub-\d{10,}$/.test(ADSENSE_CLIENT)) return;
  var s=document.createElement("script"); s.async=true; s.crossOrigin="anonymous";
  s.src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client="+ADSENSE_CLIENT; document.head.appendChild(s);
  function fill(){
    var slots=document.querySelectorAll(".ad-slot:not([data-done])");
    for(var i=0;i<slots.length;i++){
      var ins=document.createElement("ins"); ins.className="adsbygoogle"; ins.style.display="block";
      ins.setAttribute("data-ad-client",ADSENSE_CLIENT); ins.setAttribute("data-ad-format","auto"); ins.setAttribute("data-full-width-responsive","true");
      slots[i].setAttribute("data-done","1"); slots[i].appendChild(ins); try{ (window.adsbygoogle=window.adsbygoogle||[]).push({}); }catch(e){}
    }
    if(QUANG_CAO_TU_DONG&&!fill.auto){ fill.auto=1; try{ (window.adsbygoogle=window.adsbygoogle||[]).push({google_ad_client:ADSENSE_CLIENT,enable_page_level_ads:true}); }catch(e){} }
  }
  if(document.readyState!=="loading") fill(); else document.addEventListener("DOMContentLoaded",fill);
  document.addEventListener("bv:ready",fill);
})();
