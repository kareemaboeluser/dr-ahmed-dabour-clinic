(function(){
  'use strict';
  var reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
  var $$=function(s,c){return [].slice.call((c||document).querySelectorAll(s))};
  var bar=document.getElementById('bar');
  function onScroll(){
    var h=document.documentElement.scrollHeight-innerHeight;
    if(bar) bar.style.transform='scaleX('+Math.min(h>0?scrollY/h:0,1)+')';
  }
  addEventListener('scroll',onScroll,{passive:true}); onScroll();

  var h1=document.querySelector('.h1');
  if(h1) requestAnimationFrame(function(){h1.classList.add('in')});

  var rev=$$('.reveal, .band');
  if(!('IntersectionObserver' in window)||reduce){rev.forEach(function(e){e.classList.add('in')})}
  else{
    var io=new IntersectionObserver(function(es){
      es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}});
    },{rootMargin:'0px 0px -8% 0px',threshold:.08});
    rev.forEach(function(e){io.observe(e)});
  }

  /* accordion contents: one open at a time, no navigation */
  var accB=$$('.acc__b');
  accB.forEach(function(b){
    b.addEventListener('click',function(){
      var open=b.getAttribute('aria-expanded')==='true';
      accB.forEach(function(o){
        o.setAttribute('aria-expanded','false');
        o.parentNode.classList.remove('open');
      });
      if(!open){ b.setAttribute('aria-expanded','true'); b.parentNode.classList.add('open'); }
    });
  });
  $$('a[href^="#"]').forEach(function(a){
    if(a.closest('#toc')) return;
    a.addEventListener('click',function(e){
      var id=a.getAttribute('href'); if(!id||id.length<2)return;
      var t=document.querySelector(id); if(!t)return;
      e.preventDefault();
      scrollTo({top:t.getBoundingClientRect().top+scrollY-84,behavior:reduce?'auto':'smooth'});
    });
  });
})();
