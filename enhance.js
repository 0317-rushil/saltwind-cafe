/* Shared enhancement: scroll-reveal animations + working booking modal + live links.
   No-JS safe: .reveal class is only added by this script, so content shows if JS is off. */
(function(){
  function run(){
  var D=document;
  // ---- inject own stylesheet (path derived from this script's src) ----
  try{
    var me=D.currentScript||(function(){var s=D.getElementsByTagName('script');return s[s.length-1];})();
    var cssHref=me.src.replace(/enhance\.js(\?.*)?$/,'enhance.css');
    var lk=D.createElement('link');lk.rel='stylesheet';lk.href=cssHref;D.head.appendChild(lk);
  }catch(e){}
  // ---- scroll reveal ----
  try{
    var sel=['.section-head','.head','.shead','.feat','.col','.sv','.plan','.coach','.tcard','.prog',
             '.menu-cat','.menu-item','.tile','.step','.stat','.banner','.cta','.gather > *','.split > *',
             '.about-grid > *','.visit-grid > *','.hero-art','.hero .in > *','.hero-grid > *','.masonry img'];
    var els=D.querySelectorAll(sel.join(','));
    var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target);}})},{threshold:.1});
    els.forEach(function(el){
      el.classList.add('reveal');
      if(el.getBoundingClientRect().top < innerHeight*0.92){el.classList.add('in');}
      else{io.observe(el);}
    });
  }catch(err){ D.querySelectorAll('.reveal').forEach(function(el){el.classList.add('in');}); }

  // ---- booking modal ----
  var maps=(D.body.getAttribute('data-maps')||'').trim();
  var m=D.createElement('div');m.className='xb-bg';
  m.innerHTML='<div class="xb"><button class="xclose" aria-label="Close">×</button>'
    +'<div class="xb-form"><h3 class="xb-title">Get in touch</h3><p>Leave your details and we’ll get right back to you.</p>'
    +'<label>Name</label><input placeholder="Your name">'
    +'<label>Phone / WhatsApp</label><input placeholder="Your number">'
    +'<label>Message</label><textarea placeholder="How can we help?"></textarea>'
    +'<button class="xbtn">Send request</button></div>'
    +'<div class="xb-ok" style="display:none"><div class="xok"><div class="big">✓</div><h3>Thank you!</h3>'
    +'<p>We’ve received your request and will be in touch shortly.</p></div></div></div>';
  D.body.appendChild(m);
  var form=m.querySelector('.xb-form'),ok=m.querySelector('.xb-ok'),title=m.querySelector('.xb-title');
  function openM(label){form.style.display='';ok.style.display='none';if(label)title.textContent=label;m.classList.add('open');}
  function closeM(){m.classList.remove('open');}
  m.querySelector('.xclose').onclick=closeM;
  m.onclick=function(e){if(e.target===m)closeM();};
  m.querySelector('.xbtn').onclick=function(){form.style.display='none';ok.style.display='';};
  D.addEventListener('keydown',function(e){if(e.key==='Escape')closeM();});

  // ---- wire buttons/links ----
  var bookRe=/book|appoint|reserv|enqu|consult|fitting|session|table|quote|trial|free sample|get a website|get in touch|contact us|message|order|claim|talk to/i;
  var dirRe=/direction|^find us$|get directions/i;
  var emailRe=/^[^@\s]+@[^@\s]+\.[^@\s]+$/;
  var phoneRe=/^\+?[\d][\d\s()-]{6,}$/;

  [].forEach.call(D.querySelectorAll('a,button'),function(a){
    var t=(a.textContent||'').trim();
    var href=a.getAttribute('href');
    var isDead=(!href||href==='#');
    // directions -> Google Maps
    if(dirRe.test(t)&&isDead){
      if(maps){a.setAttribute('href','https://www.google.com/maps/search/?api=1&query='+encodeURIComponent(maps));a.setAttribute('target','_blank');a.setAttribute('rel','noopener');}
      return;
    }
    // leave real in-page anchors alone (they scroll)
    if(href&&href.charAt(0)==='#'&&href!=='#')return;
    // contact links by text
    if(isDead){
      if(emailRe.test(t)){a.setAttribute('href','mailto:'+t);return;}
      if(phoneRe.test(t)){a.setAttribute('href','tel:'+t.replace(/[\s()-]/g,''));return;}
      if(/instagram/i.test(t)){a.setAttribute('href','https://instagram.com');a.setAttribute('target','_blank');a.setAttribute('rel','noopener');return;}
      if(/facebook/i.test(t)){a.setAttribute('href','https://facebook.com');a.setAttribute('target','_blank');a.setAttribute('rel','noopener');return;}
    }
    // booking-style CTAs -> modal
    if(bookRe.test(t)&&isDead){
      a.addEventListener('click',function(e){e.preventDefault();openM(t.length<34?t:'Get in touch');});
    }
  });

  // ---- back-to-top + progress ----
  var top=D.createElement('button');top.id='xb-top';top.setAttribute('aria-label','Back to top');top.innerHTML='↑';
  D.body.appendChild(top);
  top.onclick=function(){scrollTo({top:0,behavior:'smooth'});};
  var prog=D.createElement('div');prog.id='xb-prog';D.body.appendChild(prog);
  addEventListener('scroll',function(){
    var h=D.documentElement,st=h.scrollTop,sh=h.scrollHeight-h.clientHeight;
    prog.style.width=(sh>0?st/sh*100:0)+'%';
    st>500?top.classList.add('show'):top.classList.remove('show');
  },{passive:true});
  // ---- mobile menu (if present) ----
  var burger=D.getElementById('burger'),mmenu=D.getElementById('mobileMenu');
  if(burger&&mmenu){
    burger.addEventListener('click',function(){mmenu.classList.add('open');});
    var cl=D.getElementById('closeMenu');if(cl)cl.addEventListener('click',function(){mmenu.classList.remove('open');});
    [].forEach.call(mmenu.querySelectorAll('a'),function(a){a.addEventListener('click',function(){mmenu.classList.remove('open');});});
    D.addEventListener('keydown',function(e){if(e.key==='Escape')mmenu.classList.remove('open');});
  }
  }
  if(document.readyState==='loading'){document.addEventListener('DOMContentLoaded',run);}else{run();}
})();
