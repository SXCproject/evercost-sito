(function(){
  // menu mobile
  var btn=document.querySelector('.menu-btn'),menu=document.getElementById('menu');
  if(btn&&menu){
    btn.addEventListener('click',function(){var o=menu.classList.toggle('open');btn.setAttribute('aria-expanded',o)});
    menu.querySelectorAll('a').forEach(function(a){a.addEventListener('click',function(){menu.classList.remove('open');btn.setAttribute('aria-expanded','false')})});
  }
  // header ombra
  var hd=document.querySelector('header.site');
  function sc(){if(hd)hd.classList.toggle('scrolled',window.scrollY>10)}
  window.addEventListener('scroll',sc,{passive:true});sc();
  // animazioni di comparsa
  var els=document.querySelectorAll('.rv');
  if('IntersectionObserver' in window){
    var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}})},{threshold:.12});
    els.forEach(function(e){io.observe(e)});
  }else{els.forEach(function(e){e.classList.add('in')})}
  // contatori
  document.querySelectorAll('[data-count]').forEach(function(el){
    var end=+el.dataset.count,suf=el.dataset.suffix||'',done=false;
    var o=new IntersectionObserver(function(es){if(es[0].isIntersecting&&!done){done=true;var t0=null;
      function f(t){if(!t0)t0=t;var p=Math.min((t-t0)/1200,1);el.textContent=Math.round(end*(1-Math.pow(1-p,3)))+suf;if(p<1)requestAnimationFrame(f)}
      requestAnimationFrame(f)}},{threshold:.5});o.observe(el);
  });
  // filtri cantieri
  var fb=document.querySelectorAll('.filters button');
  fb.forEach(function(b){b.addEventListener('click',function(){
    fb.forEach(function(x){x.setAttribute('aria-pressed',x===b)});
    var f=b.dataset.filter;
    document.querySelectorAll('.cards .card[data-st]').forEach(function(c){c.hidden=!(f==='tutti'||c.dataset.st===f)});
  })});
  // galleria
  var lb=document.getElementById('lb');
  if(lb&&window.GALLERIES){
    var body=lb.querySelector('.lb-body'),cap=lb.querySelector('.lb-cap'),prev=lb.querySelector('.lb-prev'),next=lb.querySelector('.lb-next'),cur=[],idx=0;
    function show(){var it=cur[idx];body.innerHTML='';
      if(it.t==='vid'){var v=document.createElement('video');v.src=it.src;v.poster=it.poster;v.controls=true;v.autoplay=true;v.playsInline=true;body.appendChild(v)}
      else{var im=document.createElement('img');im.src=it.src;im.alt=(it.alt||'Foto')+' '+(idx+1)+' di '+cur.length;body.appendChild(im)}
      cap.textContent=(it.cap?it.cap+' · ':'')+(idx+1)+' / '+cur.length;
      prev.style.display=next.style.display=cur.length>1?'flex':'none'}
    document.querySelectorAll('[data-gallery]').forEach(function(b){b.addEventListener('click',function(){cur=window.GALLERIES[b.dataset.gallery];idx=+(b.dataset.index||0);show();lb.showModal()})});
    prev.onclick=function(){idx=(idx-1+cur.length)%cur.length;show()};
    next.onclick=function(){idx=(idx+1)%cur.length;show()};
    lb.querySelector('.lb-close').onclick=function(){lb.close()};
    lb.addEventListener('close',function(){body.innerHTML=''});
    lb.addEventListener('click',function(e){if(e.target===lb)lb.close()});
    lb.addEventListener('keydown',function(e){if(e.key==='ArrowLeft')prev.click();if(e.key==='ArrowRight')next.click()});
    if(location.hash){var t=document.querySelector('[data-gallery="'+location.hash.slice(1)+'"]');if(t)t.scrollIntoView({block:'center'})}
  }
  // modulo preventivo
  var form=document.getElementById('quote');
  if(form)form.addEventListener('submit',function(e){e.preventDefault();var f=new FormData(form);
    var b='Nome: '+f.get('nome')+'\nTelefono: '+f.get('tel')+'\nEmail: '+f.get('email')+'\nTipo di lavoro: '+f.get('tipo')+'\nLocalità: '+f.get('luogo')+'\n\n'+f.get('msg');
    location.href='mailto:'+form.dataset.to+'?subject='+encodeURIComponent('Richiesta preventivo dal sito – '+f.get('tipo'))+'&body='+encodeURIComponent(b)});
})();
