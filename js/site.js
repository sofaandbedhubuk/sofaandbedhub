/* Shared: WhatsApp buttons, phone/email lines, year, lightbox */
(function(){
  var S = window.SETTINGS || {};
  var digits = function(s){ return String(s||"").replace(/\D/g,""); };
  window.waUrl = function(msg){ return "https://wa.me/" + digits(S.WHATSAPP) + "?text=" + encodeURIComponent(msg); };
  window.hasWA = !!digits(S.WHATSAPP);

  /* generic WhatsApp buttons (product pages overwrite their own) */
  document.querySelectorAll(".js-wa").forEach(function(el){
    if(!window.hasWA){ el.hidden = true; return; }
    el.href = window.waUrl(el.dataset.msg || "Hi Sofa and Bed Hub, I'd like to ask about your sofas.");
    el.target = "_blank"; el.rel = "noopener";
  });

  /* contact lines */
  var L = document.getElementById("lines"), parts = [];
  var call = document.getElementById("callBtn");
  if(S.PHONE){
    var tel = "tel:" + S.PHONE.replace(/[^+\d]/g,"");
    parts.push('<a href="'+tel+'">'+S.PHONE+'</a>');
    if(call){ call.hidden = false; call.href = tel; }
  }
  if(S.EMAIL) parts.push('<a href="mailto:'+S.EMAIL+'">'+S.EMAIL+'</a>');
  if(S.ADDRESS) parts.push('<span>'+S.ADDRESS+'</span>');
  if(L) L.innerHTML = parts.join("");

  var yr = document.getElementById("yr"); if(yr) yr.textContent = new Date().getFullYear();

  /* lightbox */
  var lb = document.getElementById("lb");
  window.openLightbox = function(src){
    if(!lb) return;
    lb.querySelector("img").src = src; lb.classList.add("on"); lb.setAttribute("aria-hidden","false");
  };
  if(lb){
    lb.onclick = function(){ lb.classList.remove("on"); lb.setAttribute("aria-hidden","true"); };
    document.addEventListener("keydown", function(e){ if(e.key==="Escape") lb.onclick(); });
  }
})();
