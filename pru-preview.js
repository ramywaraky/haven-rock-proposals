(function(){
var KEY='pru-preview-v1';
var OPTS=[
 {k:'S1',g:'Home: first section',t:'Seal in the hero corner'},
 {k:'S2',g:'Home: first section',t:'Seal under the hero text'},
 {k:'H1',g:'Home: first section',t:'Badge above the eyebrow'},
 {k:'H2',g:'Home: first section',t:'Logo added to the eyebrow line'},
 {k:'H3',g:'Home: first section',t:'Seal replaces the gold divider'},
 {k:'H4',g:'Home: first section',t:'Seal at the end of the chart'},
 {k:'H5',g:'Home: first section',t:'Seal on the bottom edge'},
 {k:'H6',g:'Home: first section',t:'Seal in the left corner'},
 {k:'H7',g:'Home: first section',t:'Classic rubber stamp, tilted'},
 {k:'H8',g:'Home: first section',t:'Seal as a sticker on the headline'},
 {k:'H9',g:'Home: first section',t:'Prudential mark as the chart’s end dot'},
 {k:'H10',g:'Home: first section',t:'Thin bar at the top of the hero'},
 {k:'H11',g:'Home: first section',t:'Haven Rock × Prudential lockup'},
 {k:'H12',g:'Home: first section',t:'Tab on the right edge'},
 {k:'H13',g:'Home: first section',t:'Rosette badge with ribbons'},
 {k:'H14',g:'Home: first section',t:'Faint watermark behind the headline'},
 {k:'B', g:'Home: first section',t:'One text line, no logo'},
 {k:'N', g:'Home: other sections',t:'Logo next to Haven Rock in the header'},
 {k:'A', g:'Home: other sections',t:'Trust strip under the hero'},
 {k:'W', g:'Home: other sections',t:'Line under "Why Haven Rock"'},
 {k:'F', g:'Home: other sections',t:'Line under the last call to action'},
 {k:'C', g:'About page',t:'"Our Affiliation" section'},
 {k:'D', g:'Every page',t:'Footer disclosure'},
 {k:'E', g:'Life Insurance calculator',t:'Note under the calculator'},
 {k:'P1',g:'Stronger ideas',t:'Partnership section on the home page'},
 {k:'P2',g:'Home: first section',t:'Partnership card in the hero'},
 {k:'P3',g:'Stronger ideas',t:'Thin bar above the menu on every page'},
 {k:'P4',g:'Stronger ideas',t:'Trust note beside the introduction form'},
 {k:'P5',g:'Stronger ideas',t:'Credentials row under the hero'},
 {k:'P6',g:'Home: first section',t:'Band along the bottom of the hero'},
 {k:'L1',g:'Home: first section',t:'Lockup: hairline divider'},
 {k:'L2',g:'Home: first section',t:'Lockup: framed plaque'},
 {k:'L3',g:'Home: first section',t:'Lockup: between gold rules'},
 {k:'HD1',g:'Header',t:'Logo beside Haven Rock'},
 {k:'HD2',g:'Header',t:'Two-line credit beside the logo'},
 {k:'HD3',g:'Header',t:'Partnership line under Haven Rock'},
 {k:'HD4',g:'Header',t:'Haven Rock × Prudential lockup'},
 {k:'HD5',g:'Header',t:'Prudential symbol beside the logo'},
 {k:'HD6',g:'Header',t:'Outlined partnership pill'},
 {k:'HD7',g:'Header',t:'Light strip under the header'},
 {k:'HD8',g:'Header',t:'Medallion hanging from the header'},
 {k:'HD9',g:'Header',t:'Gold ribbon under the button'},
 {k:'HD10',g:'Header',t:'Seal on the header line'},
 {k:'HD11',g:'Header',t:'Light header'},
 {k:'HD12',g:'Header',t:'Prudential at the far right'},
 {k:'HD13',g:'Header',t:'Light header with partnership line'},
 {k:'HD14',g:'Header',t:'Appears when you scroll'}
];
var st={S1:true};
try{var s=JSON.parse(localStorage.getItem(KEY)||'null');if(s)st=s;}catch(e){}
function save(){try{localStorage.setItem(KEY,JSON.stringify(st));}catch(e){}}
var QP=new URLSearchParams(location.search),ONE=QP.get('pru'),NOPANEL=true,SCROLLED=false;
try{if(ONE){sessionStorage.setItem('pru-one',ONE);sessionStorage.removeItem('hai-on')}else if(QP.get('hai')){sessionStorage.removeItem('pru-one')}else{ONE=sessionStorage.getItem('pru-one');SCROLLED=true}}catch(e){}
if(!ONE)return;
if(ONE){st={};ONE.split(',').forEach(function(k){st[k]=true});save=function(){};}
var base=(document.querySelector('base')||{}).href||'/';
var bp=new URL(base,location.href).pathname.replace(/\/$/,'');
function route(){var p=location.pathname;if(bp&&p.indexOf(bp)===0)p=p.slice(bp.length);return p.replace(/\/+$/,'')||'/';}
var LOGO=new URL('brand/prudential-logo.svg',base).href, MARK=new URL('brand/prudential-mark.svg',base).href;
var PH='<span class="pru-pw">In Partnership With Prudential</span>';var PHX='<span class="pru-ph">[Approved wording]</span>';
var RING='HAVEN ROCK • IN PARTNERSHIP WITH PRUDENTIAL • ';
function seal(cls){
 return '<div class="pru-seal '+cls+'" aria-label="Prudential seal (preview)"><svg viewBox="0 0 120 120" class="pru-ring"><defs><path id="pruc'+cls+'" d="M60,60 m-47,0 a47,47 0 1,1 94,0 a47,47 0 1,1 -94,0"/></defs><text><textPath href="#pruc'+cls+'" textLength="292">'+RING+'</textPath></text></svg><img src="'+MARK+'" alt="Prudential"></div>';
}
var BUILD={
 S1:function(){var c=document.querySelector('main>section:first-child .container-site');if(!c)return;var d=el('div','pru-x pru-s1',seal('s1'));c.appendChild(d);},
 S2:function(){var h=document.querySelector('main>section:first-child .hero-center');if(!h)return;h.appendChild(el('div','pru-x pru-s2',seal('s2')+'<p>'+PH+'</p>'));},
 B:function(){var h=document.querySelector('main>section:first-child .hero-center');if(!h)return;h.appendChild(el('p','pru-x pru-b',PH+''));},
 H1:function(){var e=document.querySelector('main>section:first-child .hero-center .eyebrow');if(!e)return;e.before(el('div','pru-x pru-h1','<span class="pru-pill"><span class="pru-pill-t">In Partnership With</span><i class="pru-pill-d"></i><img class="pru-pill-l" src="'+LOGO+'" alt="Prudential"></span>'));},
 H2:function(){var e=document.querySelector('main>section:first-child .hero-center .eyebrow .eyebrow-in');if(!e)return;e.appendChild(el('span','pru-x pru-h2','<i>·</i><img src="'+LOGO+'" alt="Prudential">'));},
 H3:function(){var h=document.querySelector('main>section:first-child #hero-title');if(!h)return;h.after(el('div','pru-x pru-h3','<span></span>'+seal('h3')+'<span></span>'));},
 H4:function(){var s=document.querySelector('main>section:first-child');if(!s)return;s.appendChild(el('div','pru-x pru-h4',seal('h4')));},
 H5:function(){var s=document.querySelector('main>section:first-child');if(!s)return;s.after(el('div','pru-x pru-h5',seal('h5')));},
 H6:function(){var c=document.querySelector('main>section:first-child .container-site');if(!c)return;c.appendChild(el('div','pru-x pru-h6',seal('h6')));},
 H7:function(){var c=document.querySelector('main>section:first-child .container-site');if(!c)return;c.appendChild(el('div','pru-x pru-h7','<div class="pru-rs"><svg viewBox="0 0 160 160"><defs><path id="pru-rsp" d="M80,80 m-58,0 a58,58 0 1,1 116,0 a58,58 0 1,1 -116,0"/></defs><circle cx="80" cy="80" r="74" class="o"/><circle cx="80" cy="80" r="68" class="i"/><circle cx="80" cy="80" r="44" class="i"/><text><textPath href="#pru-rsp" textLength="356">★ IN PARTNERSHIP WITH PRUDENTIAL ★ </textPath></text></svg><img src="'+MARK+'" alt="Prudential"></div>'));},
 H8:function(){var h=document.querySelector('main>section:first-child #hero-title');if(!h)return;h.style.position='relative';h.appendChild(el('span','pru-x pru-h8',seal('h8')));},
 H9:function(){var s=document.querySelector('main>section:first-child');var t=s&&s.querySelector('.ticker-tip');if(!t)return;var m=el('div','pru-x pru-h9','<span class="pru-h9-p"></span><img src="'+MARK+'" alt="Prudential"><em>'+PH+'</em>');s.appendChild(m);
   (function f(){if(!m.isConnected)return;var a=t.getBoundingClientRect(),b=s.getBoundingClientRect();m.style.left=(a.left-b.left+a.width/2)+'px';m.style.top=(a.top-b.top+a.height/2)+'px';requestAnimationFrame(f);})();},
 H10:function(){var s=document.querySelector('main>section:first-child');if(!s)return;s.prepend(el('div','pru-x pru-h10','<img src="'+LOGO+'" alt="Prudential"><span>'+PH+'</span>'));},
 H11:function(){var p=document.querySelector('main>section:first-child .hero-center > p:last-of-type');if(!p)return;p.after(el('div','pru-x pru-h11','<span class="pru-hrw"><img src="'+new URL('brand/hr-monogram.png',base).href+'" alt="" class="pru-hr"><span>HAVEN ROCK<small>PRIVATE WEALTH</small></span></span><i>×</i><img src="'+LOGO+'" alt="Prudential" class="pru-pl">'));},
 H12:function(){var s=document.querySelector('main>section:first-child');if(!s)return;s.appendChild(el('div','pru-x pru-h12','<img src="'+MARK+'" alt="Prudential"><span>'+PH+'</span>'));},
 H13:function(){var c=document.querySelector('main>section:first-child .container-site');if(!c)return;c.appendChild(el('div','pru-x pru-h13','<div class="pru-ros">'+seal('h13')+'<span class="rb l"></span><span class="rb r"></span></div>'));},
 H14:function(){var c=document.querySelector('main>section:first-child .hero-center');if(!c)return;c.style.position='relative';c.prepend(el('div','pru-x pru-h14','<img src="'+MARK+'" alt="">'));},
 HD1:function(){hb(function(sp){sp.appendChild(el('span','pru-x pru-hd pru-hd1','<i></i><img src="'+LOGO+'" alt="Prudential">'));});},
 HD2:function(){hb(function(sp){sp.appendChild(el('span','pru-x pru-hd pru-hd2','<i></i><span><small>In Partnership With</small><img src="'+LOGO+'" alt="Prudential"></span>'));});},
 HD3:function(){document.documentElement.classList.add('pru-hdc');[].forEach.call(document.querySelectorAll('header a[aria-label="Haven Rock home"]>span>span.flex-col'),function(c){c.appendChild(el('span','pru-x pru-hd3','<small>In Partnership With</small><img src="'+LOGO+'" alt="Prudential">'));});},
 HD4:function(){hb(function(sp){sp.appendChild(el('span','pru-x pru-hd pru-hd4','<b>×</b><img src="'+LOGO+'" alt="Prudential">'));});},
 HD5:function(){hb(function(sp){sp.appendChild(el('span','pru-x pru-hd pru-hd5','<i></i><span class="pru-hd5-c"><img src="'+MARK+'" alt="Prudential"></span><small>In Partnership<br>With Prudential</small>'));});},
 HD6:function(){hb(function(sp){sp.appendChild(el('span','pru-x pru-hd pru-hd6','<span><small>In Partnership With</small><img src="'+LOGO+'" alt="Prudential"></span>'));});},
 HD7:function(){var h=document.querySelector('#root>header');if(!h)return;h.appendChild(el('div','pru-x pru-hd7','<span class="pru-hd7-r"></span><small>In Partnership With</small><img src="'+LOGO+'" alt="Prudential"><span class="pru-hd7-r"></span>'));},
 HD8:function(){var r=document.querySelector('#root>header .relative>.container-site');if(!r)return;r.style.position='relative';var m=el('div','pru-x pru-hd8','<span class="pru-hd8-c"><img src="'+MARK+'" alt="Prudential"></span><small>In Partnership With Prudential</small>');r.appendChild(m);
  var mm=document.querySelector('#root>header .md\\:hidden');if(mm){mm.style.position='relative';mm.appendChild(el('div','pru-x pru-hd8 pru-hd8m','<span class="pru-hd8-c"><img src="'+MARK+'" alt="Prudential"></span>'));}},
 HD9:function(){var r=document.querySelector('#root>header .relative>.container-site');if(!r)return;r.style.position='relative';r.appendChild(el('div','pru-x pru-hd9','<span class="pru-hd9-c"><img src="'+MARK+'" alt="Prudential"></span><small>Partner</small>'));},
 HD10:function(){var r=document.querySelector('#root>header .relative');if(!r)return;r.appendChild(el('div','pru-x pru-hd10','<small>In Partnership With</small><img src="'+LOGO+'" alt="Prudential">'));},
 HD11:function(){hb(function(sp){sp.appendChild(el('span','pru-x pru-hd pru-hd11','<i></i><img src="'+LOGO+'" alt="Prudential">'));});document.documentElement.classList.add('pru-lh');},
 HD12:function(){document.documentElement.classList.add('pru-hdc');var r=document.querySelector('#root>header .relative>.container-site');if(r)r.appendChild(el('span','pru-x pru-hd12','<i></i><span><small>In Partnership With</small><img src="'+LOGO+'" alt="Prudential"></span>'));var mm=document.querySelector('#root>header .md\\:hidden');if(mm){mm.style.position='relative';mm.appendChild(el('span','pru-x pru-hd12m','<img src="'+LOGO+'" alt="Prudential">'));}},
 HD13:function(){document.documentElement.classList.add('pru-hdc','pru-lh');[].forEach.call(document.querySelectorAll('header a[aria-label="Haven Rock home"]>span>span.flex-col'),function(c){c.appendChild(el('span','pru-x pru-hd13','<small>In Partnership With</small><img src="'+LOGO+'" alt="Prudential">'));});},
 HD14:function(){hb(function(sp){sp.appendChild(el('span','pru-x pru-hd pru-hd14','<i></i><img src="'+LOGO+'" alt="Prudential">'));});if(!window.__pruSc){window.__pruSc=1;var f=function(){document.documentElement.classList.toggle('pru-sc',scrollY>80);};addEventListener('scroll',f,{passive:true});f();}},
 N:function(){hb(function(sp){sp.appendChild(el('span','pru-x pru-n','<i></i><img src="'+LOGO+'" alt="Prudential">'));});},
 W:function(){var s=[].slice.call(document.querySelectorAll('main>section')).filter(function(x){return /WHAT SETS US APART/i.test(x.innerText.slice(0,40));})[0];var u=s&&s.querySelector('ul');if(!u)return;u.after(el('div','pru-x pru-w','<img src="'+LOGO+'" alt="Prudential"><p>'+PH+'</p>'));},
 F:function(){var ss=document.querySelectorAll('main>section');var s=ss[ss.length-1];var c=s&&s.querySelector('.container-site');if(!c||!/START BUILDING/i.test(s.innerText.slice(0,60)))return;c.appendChild(el('div','pru-x pru-f','<img src="'+LOGO+'" alt="Prudential"><p>'+PH+'</p>'));},
 A:function(){var s=document.querySelector('main>section:first-child');if(!s)return;s.after(el('div','pru-x pru-a','<img src="'+LOGO+'" alt="Prudential"><span class="pru-vr"></span><p><strong>'+PH+'</strong><span>'+PHX+'</span></p>'));},
 C:function(){var ss=[].slice.call(document.querySelectorAll('main>section'));var t=ss.filter(function(s){return /COMPANY INFORMATION/i.test(s.innerText.slice(0,80));})[0];if(!t)return;t.after(el('section','pru-x pru-c','<div class="pru-c-in"><div class="pru-card"><div class="pru-hrw"><img src="'+new URL('brand/hr-monogram.png',base).href+'" alt="" class="pru-hr"><span>HAVEN ROCK<small>PRIVATE WEALTH</small></span></div><span class="pru-times">×</span><img src="'+LOGO+'" alt="Prudential" class="pru-pl"></div><div><p class="pru-eb">Our Affiliation</p><h2>'+PH+'</h2><p class="pru-body">'+PHX+' Two or three lines that explain the relationship between Haven Rock and Prudential, and what it means for clients.</p></div></div>'));},
 D:function(){var f=document.querySelector('footer .mt-14');if(!f)return;f.after(el('div','pru-x pru-d','<img src="'+LOGO+'" alt="Prudential"><p>'+PHX+' Official disclosure text supplied by Prudential compliance, for example which entity offers the products and services.</p>'));},
 P1:function(){var s=[].slice.call(document.querySelectorAll('main>section')).filter(function(x){return /WHAT SETS US APART/i.test(x.innerText.slice(0,40));})[0];if(!s)return;s.after(el('section','pru-x pru-p1','<div class="pru-p1-in"><div class="pru-p1-l"><img src="'+LOGO+'" alt="Prudential"><span class="pru-p1-ln"></span><div class="pru-hrw"><img src="'+new URL('brand/hr-monogram.png',base).href+'" alt="" class="pru-hr"><span>HAVEN ROCK<small>PRIVATE WEALTH</small></span></div></div><div class="pru-p1-r"><p class="pru-eb">Our Partnership</p><h2>In Partnership With <em>Prudential</em></h2><p class="pru-body">'+PHX+' Two or three sentences on what the partnership means for clients, approved by Prudential compliance.</p><ul><li>'+PHX+' Point 1</li><li>'+PHX+' Point 2</li><li>'+PHX+' Point 3</li></ul></div></div>'));},
 P2:function(){var c=document.querySelector('main>section:first-child .container-site');if(!c)return;c.appendChild(el('div','pru-x pru-p2','<img src="'+LOGO+'" alt="Prudential"><span class="pru-p2-ln"></span><p>'+PH+'</p>'));},
 P3:function(){var h=document.querySelector('#root>header');if(!h)return;h.before(el('div','pru-x pru-p3','<span>Haven Rock Private Wealth</span><i></i><span class="pru-p3-pw">In Partnership With</span><img src="'+LOGO+'" alt="Prudential">'));},
 P4:function(){var f=document.querySelector('main form');var g=f&&f.closest('.container-site');var l=g&&g.firstElementChild;if(!l||l.contains(f))return;if(l.firstElementChild&&/sticky/.test(l.firstElementChild.className))l=l.firstElementChild;l.appendChild(el('div','pru-x pru-p4','<img src="'+LOGO+'" alt="Prudential"><p><strong>'+PH+'</strong><span>'+PHX+' One line on what this means for you.</span></p>'));},
 P5:function(){var s=document.querySelector('main>section:first-child');if(!s)return;s.after(el('div','pru-x pru-p5','<p class="pru-p5-t">Affiliations &amp; Credentials</p><div class="pru-p5-r"><span class="pru-p5-c"><img src="'+LOGO+'" alt="Prudential"></span><span class="pru-p5-c pru-ph">[License or membership 1]</span><span class="pru-p5-c pru-ph">[License or membership 2]</span><span class="pru-p5-c pru-ph">[License or membership 3]</span></div>'));},
 P6:function(){var s=document.querySelector('main>section:first-child');if(!s)return;s.appendChild(el('div','pru-x pru-p6','<span class="pru-p6-ln"></span><span class="pru-p6-t">In Partnership With</span><img src="'+LOGO+'" alt="Prudential"><span class="pru-p6-ln"></span>'));},
 L1:function(){lock('l1','<p class="pru-lk-cap">In Partnership</p><div class="pru-lk-row">'+HRW()+'<span class="pru-lk-vr"></span><img class="pru-lk-pl" src="'+LOGO+'" alt="Prudential"></div>');},
 L2:function(){lock('l2','<div class="pru-lk-card"><p class="pru-lk-cap">In Partnership</p><div class="pru-lk-row">'+HRW()+'<span class="pru-lk-dm"></span><img class="pru-lk-pl" src="'+LOGO+'" alt="Prudential"></div></div>');},
 L3:function(){lock('l3','<span class="pru-lk-rule"></span><div class="pru-lk-row">'+HRW()+'<span class="pru-lk-x">&amp;</span><img class="pru-lk-pl" src="'+LOGO+'" alt="Prudential"></div><span class="pru-lk-rule"></span>');},
 E:function(){var m=document.querySelector('main');if(!m)return;var cs=[].slice.call(m.children).filter(function(x){return x.querySelector('input');})[0];if(!cs)return;cs.after(el('div','pru-x pru-e','<div class="pru-e-in"><img src="'+LOGO+'" alt="Prudential"><p>'+PHX+' Line about the insurance products being issued by Prudential (only if that is the case).</p></div>'));}
};
var WHERE={HD12:'*',HD13:'*',HD14:'*',HD9:'*',HD10:'*',HD11:'*',HD6:'*',HD7:'*',HD8:'*',HD5:'*',HD1:'*',HD2:'*',HD3:'*',HD4:'*',S1:'/',S2:'/',H1:'/',H2:'/',H3:'/',H4:'/',H5:'/',H6:'/',H7:'/',H8:'/',H9:'/',H10:'/',H11:'/',H12:'/',H13:'/',H14:'/',N:'*',W:'/',F:'/',B:'/',A:'/',C:'/about',D:'*',E:'/tools/life-insurance-needs',P1:'/',P2:'/',P3:'*',P4:'/request-an-introduction',P5:'/',P6:'/',L1:'/',L2:'/',L3:'/'};
function HRW(){return '<span class="pru-lk-hr"><img src="'+new URL('brand/hr-monogram.png',base).href+'" alt=""><span>HAVEN ROCK<small>PRIVATE WEALTH</small></span></span>';}
function lock(k,html){var p=document.querySelector('main>section:first-child .hero-center > p:last-of-type');if(!p)return;p.after(el('div','pru-x pru-'+k+' pru-lk',html));}
function hb(f){document.documentElement.classList.add('pru-hdc');[].forEach.call(document.querySelectorAll('header a[aria-label="Haven Rock home"]>span'),f);}
function el(tag,cls,html){var e=document.createElement(tag);e.className=cls;e.innerHTML=html;return e;}
function apply(){
 var r=route();
 OPTS.forEach(function(o){
  var want=st[o.k]&&(WHERE[o.k]==='*'||WHERE[o.k]===r);
  var have=document.querySelector('.pru-'+o.k.toLowerCase());
  if(want&&!have)BUILD[o.k]();
  if(!want&&have)have.remove();
 });
}
// panel
function panel(){
 var p=el('div','pru-panel'+(localStorage.getItem(KEY+'-min')==='1'?' min':''),'');
 var h='<button class="pru-tog" type="button"><span>Prudential preview</span><b>–</b></button><div class="pru-body2">';
 var g='';
 OPTS.forEach(function(o){if(o.g!==g){g=o.g;h+='<p class="pru-g">'+g+'</p>';}h+='<label><input type="checkbox" data-k="'+o.k+'"'+(st[o.k]?' checked':'')+'> <i>'+o.k+'</i> '+o.t+'</label>';});
 h+='<div class="pru-go"><a href="'+base+'">Home</a><a href="'+base+'about">About</a><a href="'+base+'tools/life-insurance-needs">Life Ins. calc</a></div><p class="pru-note">Preview only. Logo use and wording need Prudential’s approval.</p></div>';
 p.innerHTML=h;document.body.appendChild(p);
 p.querySelector('.pru-tog').onclick=function(){p.classList.toggle('min');try{localStorage.setItem(KEY+'-min',p.classList.contains('min')?'1':'0')}catch(e){}};
 [].forEach.call(p.querySelectorAll('.pru-go a'),function(a){a.onclick=function(e){e.preventDefault();history.pushState({},'',a.href);dispatchEvent(new PopStateEvent('popstate'));window.scrollTo(0,0);};});
 [].forEach.call(p.querySelectorAll('input'),function(i){i.onchange=function(){st[i.dataset.k]=i.checked;save();apply();var t=document.querySelector('.pru-'+i.dataset.k.toLowerCase());if(i.checked&&t)t.scrollIntoView({behavior:'smooth',block:'center'});};});
}
function start(){
 if(ONE){var w=WHERE[ONE.split(',')[0]];if(w&&w!=='/'&&w!=='*'){history.replaceState({},'',bp+w);dispatchEvent(new PopStateEvent('popstate'));}}
 if(!NOPANEL)panel();apply();setInterval(function(){apply();
  if(ONE&&!SCROLLED){var k=ONE.split(',')[0],o=OPTS.filter(function(x){return x.k===k})[0],t=document.querySelector('.pru-'+k.toLowerCase());
   if(o&&o.g!=='Home: first section'){if(t){SCROLLED=true;setTimeout(function(){var r=t.getBoundingClientRect();window.scrollTo(0,Math.max(0,r.top+window.scrollY-window.innerHeight/2+r.height/2));},300);}}
   else if(t)SCROLLED=true;}
 },400);}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',start);else start();
})();
