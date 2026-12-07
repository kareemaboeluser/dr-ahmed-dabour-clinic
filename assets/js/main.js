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

  /* contents index: tracks the section in view and jumps on click */
  var items=$$('#toc a'), lis=$$('#toc li');
  var ids=items.map(function(a){return a.getAttribute('data-s')});
  var secs=ids.map(function(id){return document.getElementById(id)});
  function mark(i){lis.forEach(function(l,k){l.classList.toggle('on',k===i)})}
  if('IntersectionObserver' in window){
    var so=new IntersectionObserver(function(es){
      es.forEach(function(e){
        if(!e.isIntersecting) return;
        var i=secs.indexOf(e.target);
        if(i>-1) mark(i);
      });
    },{rootMargin:'-40% 0px -50% 0px'});
    secs.forEach(function(s){if(s) so.observe(s)});
  }
  items.forEach(function(a,i){
    a.addEventListener('click',function(e){
      e.preventDefault();
      var t=secs[i]; if(!t) return;
      scrollTo({top:t.getBoundingClientRect().top+scrollY-84,behavior:reduce?'auto':'smooth'});
      mark(i);
      a.focus();
    });
    a.addEventListener('keydown',function(e){
      if(e.key==='ArrowRight'&&i>0){e.preventDefault();items[i-1].focus()}
      if(e.key==='ArrowLeft'&&i<items.length-1){e.preventDefault();items[i+1].focus()}
      if(e.key==='ArrowUp'&&i>0){e.preventDefault();items[i-1].focus()}
      if(e.key==='ArrowDown'&&i<items.length-1){e.preventDefault();items[i+1].focus()}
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
