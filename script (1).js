(function(){
  var W=1672,H=941,stage=document.getElementById('stage'),mob=null;
  var portrait=function(){return false;};
  function sc(){return Math.min(innerWidth/W,innerHeight/H);}
  function place(){var s=sc();stage.style.transform='translate('+(-W*s/2)+'px,'+(-H*s/2)+'px) scale('+s+')';}

  function fit(){
    if(portrait())return;
    place();var s=sc();
    stage.querySelectorAll('[data-fit]').forEach(function(el){
      var target=+el.dataset.fit,ls=+el.dataset.ls||0,probe=100;
      el.style.fontSize=probe+'px';el.style.letterSpacing=ls+'em';
      var inner=el.querySelector('.inner')||el,r=document.createRange();r.selectNodeContents(inner);
      var w=r.getBoundingClientRect().width/s-ls*probe;if(!(w>0))return;
      var fs=probe*target/w,h=+el.dataset.h||Math.ceil(fs*1.6);
      el.style.fontSize=fs+'px';el.style.height=h+'px';el.style.top=(+el.dataset.cy-h/2)+'px';el.style.left=el.dataset.left+'px';
      el.style.display='flex';el.style.alignItems='center';
    });
  }

  var tl;
  function q(root,sel){return root.querySelectorAll(sel);}
  function buildDesktop(){
    var A=function(n){return q(stage,'[data-a="'+n+'"]');};
    gsap.set(q(stage,'[data-a]'),{opacity:0});
    gsap.set(A('t'),{opacity:1,yPercent:110});
    gsap.set(A('ul'),{scaleX:0,opacity:1});
    gsap.set(q(stage,'[data-a="eyebrow"].px'),{scaleX:0,opacity:1});
    gsap.set(A('logo'),{y:12});gsap.set(A('nav'),{y:10});gsap.set(A('ital'),{y:16});gsap.set(A('para'),{y:12});
    gsap.set(A('bar'),{y:14});gsap.set(A('btn'),{y:14});gsap.set(A('inq'),{y:10});
    gsap.fromTo('#plate',{scale:1.012,transformOrigin:'68% 40%'},{scale:1,duration:4.5,ease:'power1.out'});
    var t=gsap.timeline({defaults:{ease:'power2.out'}});
    t.to(A('logo'),{opacity:1,y:0,duration:.7,stagger:.05},.15)
     .to(A('nav'),{opacity:1,y:0,duration:.5,stagger:.08},.5).to(A('ul'),{scaleX:1,duration:.4},.9)
     .to(A('inq'),{opacity:1,y:0,duration:.5},.85)
     .to(q(stage,'[data-a="eyebrow"]:not(.px)'),{opacity:1,duration:.6},1.0).to(q(stage,'[data-a="eyebrow"].px'),{scaleX:1,duration:.7},1.0)
     .to(A('t'),{yPercent:0,duration:.8,stagger:.22,ease:'power3.out'},1.2)
     .to(A('ital'),{opacity:1,y:0,duration:.6},1.95)
     .to(A('para'),{opacity:1,y:0,duration:.55,stagger:.1},2.2)
     .to(A('bar'),{opacity:1,y:0,duration:.5,stagger:.04},2.55)
     .to(A('btn'),{opacity:1,y:0,duration:.6},3.4);
    return t;
  }
  function buildMobile(){
    var M=q(mob,'[data-m]'),li=q(mob,'.mi');
    gsap.set(M,{opacity:0,y:14});gsap.set(li,{yPercent:110});
    gsap.fromTo('#mplate',{scale:1.04,transformOrigin:'68% 30%'},{scale:1,duration:4.5,ease:'power1.out'});
    var t=gsap.timeline({defaults:{ease:'power2.out'}});
    t.to(q(mob,'.mlogo,.mburger'),{opacity:1,y:0,duration:.6,stagger:.1},.15)
     .to(q(mob,'.meyebrow'),{opacity:1,y:0,duration:.6},.5)
     .to(li,{yPercent:0,duration:.8,stagger:.2,ease:'power3.out'},.8)
     .to(q(mob,'.mital'),{opacity:1,y:0,duration:.6},1.5)
     .to(q(mob,'.mtxt'),{opacity:1,y:0,duration:.6},1.8)
     .to(q(mob,'.mstats'),{opacity:1,y:0,duration:.6},2.2)
     .to(q(mob,'.mbtn'),{opacity:1,y:0,duration:.6},2.8);
    return t;
  }

  function start(){
    if(tl)tl.kill();
    fit();
    if(!window.gsap||matchMedia('(prefers-reduced-motion:reduce)').matches){document.documentElement.classList.remove('js');return;}
    tl=portrait()?buildMobile():buildDesktop();
  }
  var wasPortrait=portrait();
  addEventListener('resize',function(){
    var p=portrait();
    if(p!==wasPortrait){wasPortrait=p;start();}else fit();
  });
  addEventListener('keydown',function(e){if(e.key==='r'||e.key==='R')start();});
  (document.fonts&&document.fonts.ready?document.fonts.ready:Promise.resolve()).then(start);
})();
