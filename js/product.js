/* Product page: colour picker, gallery, WhatsApp message */
(function(){
  var P = (window.PRODUCTS || []).filter(function(p){ return p.id === document.querySelector("[data-product]").dataset.product; })[0];
  if(!P) return;
  var $ = function(s){ return document.querySelector(s); };
  var current = P.colours[0], imgIndex = 0, opt = P.options ? P.options[0] : null;

  function message(){
    return "Hi Sofa and Bed Hub, I'd like to order the " + (opt ? opt.waName : P.waName) + " in " + current.name +
           " (" + current.trim.toLowerCase() + ")" + ((opt ? opt.price : P.price) ? " at £" + (opt ? opt.price : P.price) + ". Is it available?" : ". Could you tell me the price and if it is available?");
  }

  function show(){
    var imgs = current.images, m = $("#main");
    m.src = imgs[imgIndex];
    m.alt = P.title + " in " + current.name.toLowerCase() + (P.altTrim === false ? "" : " with " + current.trim.toLowerCase());
    $("#colourName").textContent = current.name + " · " + current.trim;
    $("#note").textContent = current.note || "";
    document.querySelectorAll("#chips .chip").forEach(function(c){ c.setAttribute("aria-pressed", c.dataset.id === current.id); });
    if(opt){
      $("#priceVal").textContent = "£" + opt.price; $("#unitVal").textContent = opt.unit;
      $("#optName").textContent = opt.label; $("#optNote").textContent = opt.note || "";
      $("#mbarPrice").textContent = "£" + opt.price; $("#mbarSub").textContent = opt.label;
      document.querySelectorAll("#opts .chip").forEach(function(c){ c.setAttribute("aria-pressed", c.dataset.id === opt.id); });
    }
    var t = $("#thumbs"); t.innerHTML = "";
    if(imgs.length > 1){
      imgs.forEach(function(src, i){
        var b = document.createElement("button");
        b.type = "button"; b.setAttribute("aria-label", "View photo " + (i+1));
        if(i === imgIndex) b.setAttribute("aria-current", "true");
        b.innerHTML = '<img src="'+src+'" alt="" loading="lazy">';
        b.onclick = function(){ imgIndex = i; show(); };
        t.appendChild(b);
      });
    }
    if(window.hasWA){
      document.querySelectorAll(".js-order").forEach(function(a){
        a.href = window.waUrl(message()); a.target = "_blank"; a.rel = "noopener";
      });
    }
  }

  function choose(id, scroll){
    current = P.colours.filter(function(c){ return c.id === id; })[0]; imgIndex = 0; show();
    if(scroll) window.scrollTo({top:0, behavior:"smooth"});
  }

  P.colours.forEach(function(c){
    var b = document.createElement("button");
    b.type = "button"; b.className = "chip"; b.dataset.id = c.id;
    b.innerHTML = '<span class="dot" style="background:'+c.swatch+'"></span>' + c.label;
    b.onclick = function(){ choose(c.id, false); };
    $("#chips").appendChild(b);

    var k = document.createElement("button");
    k.type = "button"; k.className = "card";
    k.innerHTML = '<div class="ph"><img src="'+c.images[0]+'" alt="'+P.title+' in '+c.name.toLowerCase()+'" loading="lazy" width="1200" height="900"></div>' +
                  '<div class="t"><span class="dot" style="background:'+c.swatch+'"></span><b>'+c.name+'</b><span>'+c.trim+'</span></div>';
    k.onclick = function(){ choose(c.id, true); };
    $("#grid").appendChild(k);
  });

  if(P.options){
    P.options.forEach(function(o){
      var b = document.createElement("button");
      b.type = "button"; b.className = "chip"; b.dataset.id = o.id;
      b.textContent = o.label + " · £" + o.price;
      b.onclick = function(){ opt = o; show(); };
      $("#opts").appendChild(b);
    });
  }

  $("#stage").onclick = function(){ window.openLightbox($("#main").src); };
  show();
})();
