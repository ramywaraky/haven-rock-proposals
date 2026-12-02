/* Haven Rock AI-style assistant: DESIGN PREVIEW ONLY.
   Answers are assembled from existing site copy (no live AI yet). */
(function(){
var KEY='hr-ai-preview-v1';
var st={design:'copilot',tone:'white',min:false};
try{Object.assign(st,JSON.parse(localStorage.getItem(KEY)||'{}'))}catch(e){}
var QP=new URLSearchParams(location.search),EMB=QP.get('pv')==='0';
try{if(QP.get('hai'))sessionStorage.setItem('hai-on','1');else if(QP.get('pru'))sessionStorage.removeItem('hai-on');if(!sessionStorage.getItem('hai-on'))return;}catch(e){return}
if(QP.get('hai'))st.design=QP.get('hai');if(QP.get('tone'))st.tone=QP.get('tone');
function save(){if(EMB)return;try{localStorage.setItem(KEY,JSON.stringify(st))}catch(e){}}
if(QP.get('hai'))save();
var BASE=new URL(document.baseURI).pathname;

var AREAS={
'wealth-management':['Wealth Management','A coordinated approach to growing and preserving what you’ve built, guided by your goals, timeline, and comfort with risk.',['Your goals and time horizon','How much risk you can comfortably accept','Regular reviews as life and markets change'],'compound-growth'],
'tax-efficiency':['Tax Efficiency Planning','Looking at how and where you save, invest, and draw income so taxes are considered in every decision, coordinated with your tax professional.',['Which accounts you save and invest in','The order you draw income in retirement','Coordination with your CPA or tax advisor']],
'loved-one-analysis':['If Something Happens to a Spouse or Loved One','Understanding how your household would be affected if a spouse or loved one passed away or could no longer work, before and after retirement.',['Income the household would need to replace','Debts, ongoing expenses, and future goals','Resources and plans already in place'],'life-insurance-needs'],
'long-term-care':['Long-Term Care Analysis','Thinking ahead about how extended care later in life could be paid for, and what it could mean for your savings and your family.',['Potential care needs and their costs','How care could affect savings and income','Options for funding care']],
'estate-planning':['Estate Planning','Supporting you in making sure what you’ve built passes to the people and causes you choose, coordinated with your estate attorney.',['Beneficiary designations kept up to date','How assets are titled and transferred','Coordination with your estate attorney']],
'retirement-planning':['Retirement Planning','Estimating what retirement could cost and mapping the savings and income sources that could support it.',['When you hope to retire and the lifestyle you want','Savings, pensions, and Social Security timing','How long income may need to last'],'retirement-savings'],
'business-planning':['Business Planning','Aligning your business finances with your personal goals, so decisions in one support the other.',['How the business supports your household','Planning for key people and the unexpected','Retirement options for owners and teams']],
'business-succession':['Business Succession Planning','Preparing for the day ownership changes hands, whether to family, partners, employees, or a buyer.',['Who could take over, and when','How a transition could be funded','Protecting the value you’ve built']],
'college-education':['College Education Planning','Estimating future education costs and building a savings plan that fits alongside your other goals.',['Expected costs and timeline','Savings accounts that may fit','Balancing education with retirement'],'savings-goal'],
'financial-goals':['Financial Goals Planning','A clear plan for the things you want to do and own, from a vacation home to a new vehicle.',['What the goal costs and when','How much to set aside each month','Keeping other priorities on track'],'savings-goal']
};
var GOALS=[
['grow-wealth','Grow My Wealth','Pursue long-term growth through an investment strategy aligned with your goals, priorities, and comfort with risk.',['wealth-management','tax-efficiency']],
['retirement','Prepare for Retirement','Build a personalized strategy designed to support the lifestyle you envision and the freedom to enjoy it.',['retirement-planning','tax-efficiency','long-term-care']],
['business','Plan for My Business','Support the business you’ve built while preparing for future opportunities, transitions, and whatever comes next.',['business-planning','business-succession']],
['big-goals','Reach a Big Goal','Whether it’s a lifelong dream, a new adventure, or something you’ve always wanted to accomplish, let’s create a plan to pursue it.',['college-education','financial-goals']],
['protect-family','Protect My Family','Protect what you’ve built and create a thoughtful plan for the people and legacy that matter most.',['loved-one-analysis','long-term-care','estate-planning']]
];
var TOOLS={
'retirement-savings':['Retirement Savings Calculator','Project how savings and monthly contributions could grow by retirement, in future and today’s dollars.'],
'life-insurance-needs':['Life Insurance Needs Calculator','Add up what your household would need and subtract what you already have.'],
'savings-goal':['Savings Goal Calculator','Find the monthly amount that could support you in reaching a target by a set date.'],
'compound-growth':['Investment Growth Calculator','See how time, contributions, and compounding frequency shape growth.']
};
var EVENTS=[
['inheritance-and-windfall','Inheritance & Windfall','A large sum can bring opportunity and pressure at the same time. The first decisions matter most.'],
['company-stock','Company Stock','Stock options and shares can become a large part of your wealth. Clear decisions help you keep more of it.'],
['next-generation','Next Generation','Passing on wealth is about more than documents. It’s about preparing the people who will receive it.'],
['charitable-giving','Charitable Giving','Support the causes you care about while making your giving part of a thoughtful plan.'],
['fraud-and-scams','Fraud & Scams','Scammers often pretend to be people you trust. Knowing what we will never ask for is your first line of defense.']
];
var FAQ=[
['What happens during a first conversation?','A financial planner will ask about your goals, timeline, and current situation, explain how we can support you, and outline possible next steps.'],
['Is there a cost for the first conversation?','No. Your first conversation is complimentary and comes with no obligation.'],
['Do you work with clients in every state?','[List the states where the company and its representatives are licensed or registered.]'],
['What should I prepare before meeting?','A rough sense of your goals and timeline is enough to start. If convenient, gather recent statements for savings and retirement accounts. Please don’t send account numbers or Social Security numbers through our website forms.'],
['Are the calculator results a recommendation?','No. Calculators provide hypothetical estimates based on the inputs and assumptions you choose. They are not personalized advice, and actual results will vary.'],
['Do you store what I enter into calculators?','No. Calculations run in your browser and the values you enter are not sent to our servers.'],
['How do you protect my information?','We collect only what we need to respond to you, and we never ask for Social Security numbers, account credentials, or payment information through website forms. See our Privacy Policy for details.']
];



/* Questions already on the home page ("Questions We Help You Answer") */
var PROMPTS=[
['Can I retire when I want to, and stay retired?','retirement-planning'],
['Am I taking the right amount of risk for my stage of life?','wealth-management'],
['Would my family be financially secure without my income?','loved-one-analysis'],
['Am I paying more tax than I need to?','tax-efficiency'],
['Who will receive what I’ve built, and how?','estate-planning'],
['What happens to my business when I step back?','business-succession'],
['How much should I set aside for my children’s education?','college-education'],
['What if I or a parent needs long-term care?','long-term-care']
];

function el(t,c,h){var e=document.createElement(t);if(c)e.className=c;if(h!=null)e.innerHTML=h;return e}
function esc(s){return String(s).replace(/[&<>"]/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}
var SPARK='<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2.5l1.9 5.6 5.6 1.9-5.6 1.9L12 17.5l-1.9-5.6L4.5 10l5.6-1.9z"/><path d="M19 15l.9 2.1 2.1.9-2.1.9L19 21l-.9-2.1L16 18l2.1-.9z" opacity=".7"/></svg>';
var X='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><path d="M6 6l12 12M18 6 6 18"/></svg>';
var UP='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 19V5M6 11l6-6 6 6"/></svg>';
var DOC='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z"/><path d="M14 3v5h5M9 13h6M9 17h4"/></svg>';
var CALC='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><rect x="5" y="3" width="14" height="18" rx="2"/><path d="M8 7h8M8 11h2M12 11h2M16 11h0M8 15h2M12 15h2M8 18h2M12 18h2"/></svg>';
var UPV='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M7 11v9H4v-9zM7 11l4-8a2 2 0 0 1 2 2v4h6a2 2 0 0 1 2 2.3l-1.2 7A2 2 0 0 1 17.8 20H7"/></svg>';
var COPY='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><rect x="8" y="8" width="12" height="12" rx="2"/><path d="M16 8V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h2"/></svg>';

/* ---------- Panel ---------- */
var root=el('div','hai'+(EMB?' emb':''));root.id='hr-ai';
var bd=el('div','hai-bd');
var panel=el('div','hai-panel');panel.setAttribute('role','dialog');panel.setAttribute('aria-label','Haven Rock assistant');
panel.innerHTML='<div class="hai-head"><span class="hai-orb">'+SPARK+'</span><div class="hai-ht"><b>Haven Rock Assistant <em>AI</em></b><span>Answers from our website</span></div><button type="button" class="hai-new">New chat</button><button type="button" class="hai-x" aria-label="Close">'+X+'</button></div>'+
'<aside class="hai-side"></aside>'+
'<div class="hai-body"><div class="hai-empty"><span class="hai-orb lg">'+SPARK+'</span><h3>How can we help you plan?</h3><p>Ask a question, or start with one we help clients answer.</p><div class="hai-ctx"></div><div class="hai-prompts"></div></div><div class="hai-wiz"></div><div class="hai-thread" aria-live="polite"></div></div>'+
'<form class="hai-form"><div class="hai-field"><textarea rows="1" maxlength="300" placeholder="Ask about retirement, taxes, estate planning…" aria-label="Ask a question"></textarea><button type="submit" aria-label="Send">'+UP+'</button></div><p class="hai-disc">AI answers use general information from our website and are not personalized advice. Please don’t share account or Social Security numbers.</p></form>';
var launch=el('button','hai-launch');launch.type='button';
var bar=el('form','hai-bar');bar.innerHTML='<span class="hai-orb sm">'+SPARK+'</span><input type="text" maxlength="300" placeholder="Ask Haven Rock anything about your financial plan…" aria-label="Ask Haven Rock"><button type="submit" aria-label="Send">'+UP+'</button>';
root.appendChild(bd);root.appendChild(panel);root.appendChild(launch);root.appendChild(bar);

var body=panel.querySelector('.hai-body'),thread=panel.querySelector('.hai-thread'),form=panel.querySelector('.hai-form'),ta=form.querySelector('textarea');
var pr=panel.querySelector('.hai-prompts');
PROMPTS.slice(0,4).forEach(function(p){var b=el('button','hai-pc','<span>'+esc(p[0])+'</span><i>'+esc(AREAS[p[1]][0])+'</i>');b.type='button';b.onclick=function(){ask(p[0],p[1])};pr.appendChild(b)});

function open(){
 if(sec.contains(panel)){window.scrollTo({top:sec.getBoundingClientRect().top+window.scrollY-Math.max(0,(window.innerHeight-sec.offsetHeight)/2),behavior:EMB?'auto':'smooth'});if(!EMB)ta.focus({preventScroll:true});return}
 if(st.design==='header'){var hd=document.querySelector('header');root.style.setProperty('--hai-top',((hd?Math.max(0,hd.getBoundingClientRect().bottom):70)+10)+'px')}
 if(st.design==='context')fillCtx();
 root.classList.add('open');if(!EMB)setTimeout(function(){ta.focus({preventScroll:true})},300)}
function close(){root.classList.remove('open')}
launch.onclick=function(){root.classList.contains('open')?close():open()};
bd.onclick=close;panel.querySelector('.hai-x').onclick=close;
panel.querySelector('.hai-new').onclick=function(){thread.innerHTML='';body.classList.remove('has');wizStep1()};
document.addEventListener('keydown',function(e){if(e.key==='Escape'&&root.classList.contains('open'))close();if((e.metaKey||e.ctrlKey)&&e.key.toLowerCase()==='k'){e.preventDefault();open()}});
ta.addEventListener('input',function(){ta.style.height='auto';ta.style.height=Math.min(ta.scrollHeight,120)+'px'});
ta.addEventListener('keydown',function(e){if(e.key==='Enter'&&!e.shiftKey){e.preventDefault();form.requestSubmit()}});
form.onsubmit=function(e){e.preventDefault();var q=ta.value.trim();if(!q)return;ta.value='';ta.style.height='';ask(q)};
bar.onsubmit=function(e){e.preventDefault();var i=bar.querySelector('input'),q=i.value.trim();if(!q){open();return}i.value='';open();ask(q)};
bar.querySelector('input').addEventListener('focus',function(){if(st.design==='bar'&&thread.children.length)open()});

/* ---------- Search over site copy ---------- */
var IDX=[];
Object.keys(AREAS).forEach(function(s){var a=AREAS[s];IDX.push({k:'area',id:s,t:a[0],x:a[0]+' '+a[1]+' '+a[2].join(' ')+' '+s})});
PROMPTS.forEach(function(p){IDX.push({k:'area',id:p[1],t:AREAS[p[1]][0],x:p[0],w2:1})});
GOALS.forEach(function(g){IDX.push({k:'goal',id:g[0],t:g[1],x:g[1]+' '+g[2],g:g})});
EVENTS.forEach(function(e){IDX.push({k:'event',id:e[0],t:e[1],x:e[1]+' '+e[2]+' '+e[0],e:e})});
Object.keys(TOOLS).forEach(function(k){IDX.push({k:'tool',id:k,t:TOOLS[k][0],x:TOOLS[k][0]+' '+TOOLS[k][1]+' calculator estimate'})});
FAQ.forEach(function(f){IDX.push({k:'faq',id:f[0],t:f[0],x:f[0]+' '+f[1],f:f})});
IDX.push({k:'talk',id:'talk',t:'Talk to a financial planner',x:'talk speak meet meeting appointment contact call phone advisor planner introduction consultation human person'});
var STOP=('a an the i my me we you our your is are am do does to of for and or in on it what how can with be about if when should will would could this that there have has get want need from just like know help tell much many some any more than its they them their was were been who where which').split(' ');
function words(t){return t.toLowerCase().replace(/[’']/g,'').replace(/[^a-z0-9 ]/g,' ').split(/\s+/).filter(function(w){return w.length>2&&STOP.indexOf(w)<0}).map(function(w){return w.replace(/(ing|ment|ies|es|s)$/,'')})}
IDX.forEach(function(r){r.w=words(r.x)});
function search(q){
 var qw=words(q),res=IDX.map(function(r){var s=0;qw.forEach(function(w){r.w.forEach(function(x){if(x===w)s+=2;else if(w.length>3&&x.length>3&&(x.indexOf(w)===0||w.indexOf(x)===0))s+=1})});if(r.w2)s*=1.2;return{s:s,r:r}}).filter(function(x){return x.s>0}).sort(function(a,b){return b.s-a.s});
 var seen={},out=[];res.forEach(function(x){var key=x.r.k+x.r.id;if(!seen[key]&&x.s>=res[0].s/2){seen[key]=1;out.push(x.r)}});return out.slice(0,4);
}

/* ---------- Answer composition ---------- */
function src(label,href,icon){return{l:label,h:href,i:icon||DOC}}
function compose(q,forced){
 if(/\b\d{3}-?\d{2}-?\d{4}\b|\b\d{8,}\b|social security number|ssn|account number|password/i.test(q))
  return{text:['Please don’t send account numbers or Social Security numbers through our website forms.'],src:[src('Privacy Policy','legal/privacy')],fu:[]};
 if(/\b(should i (buy|sell|invest)|which (stock|fund|etf)|best (stock|fund|investment)|crypto|bitcoin|guarantee)/i.test(q))
  return{text:['I can share general information from our website, but not personalized investment advice.','A financial planner can look at your goals, timeline, and comfort with risk, and talk through options with you.'],src:[src('Wealth Management','financial-planning?area=wealth-management')],fu:[['Am I taking the right amount of risk for my stage of life?','wealth-management']],cta:1};
 var hits=forced?[typeof forced==='string'?{k:'area',id:forced}:forced]:search(q);
 if(!hits.length)return{text:['I couldn’t find that on our website. A financial planner can help with your specific question.'],src:[],fu:PROMPTS.slice(4,6),cta:1};
 var h=hits[0],o={text:[],bullets:null,src:[],fu:[],cta:0};
 if(h.k==='area'){var a=AREAS[h.id];o.title=a[0];o.text=[a[1]];o.lead='What we look at';o.bullets=a[2];o.src.push(src(a[0],'financial-planning?area='+h.id));if(a[3])o.src.push(src(TOOLS[a[3]][0],'tools/'+a[3],CALC));o.cta=1}
 else if(h.k==='goal'){var g=h.g;o.title=g[1];o.text=[g[2]];o.lead='Areas of planning that can help';o.bullets=g[3].map(function(s){return AREAS[s][0]});g[3].forEach(function(s){o.src.push(src(AREAS[s][0],'financial-planning?area='+s))});o.cta=1}
 else if(h.k==='event'){o.title=h.e[1];o.text=[h.e[2]];o.src.push(src(h.e[1],'life-events-and-security/'+h.id));o.cta=1}
 else if(h.k==='tool'){o.title=TOOLS[h.id][0];o.text=[TOOLS[h.id][1],'Calculators provide hypothetical estimates based on the inputs and assumptions you choose. They are not personalized advice, and actual results will vary.'];o.src.push(src(TOOLS[h.id][0],'tools/'+h.id,CALC))}
 else if(h.k==='faq'){o.text=[h.f[1]];o.src.push(src('FAQ','faq'));if(/first conversation/i.test(h.f[0]))o.cta=1}
 else{o.text=['Your first conversation is complimentary and comes with no obligation.','A financial planner will ask about your goals, timeline, and current situation, explain how we can support you, and outline possible next steps.'];o.cta=1}
 hits.slice(1).forEach(function(x){if(x.k==='area'&&o.src.length<4&&!o.src.some(function(s){return s.l===AREAS[x.id][0]}))o.src.push(src(AREAS[x.id][0],'financial-planning?area='+x.id))});
 var asked=thread.textContent;o.fu=PROMPTS.filter(function(p){return p[1]!==(h.k==='area'?h.id:'')&&asked.indexOf(p[0])<0}).slice(0,2);
 return o;
}

/* ---------- Rendering with streaming ---------- */
var busy=false;
function ask(q,forced,preset){
 if(busy)return;busy=true;body.classList.add('has');
 var u=el('div','hai-u');u.textContent=q;thread.appendChild(u);
 var a=el('div','hai-a');a.innerHTML='<span class="hai-orb sm">'+SPARK+'</span><div class="hai-ac"><div class="hai-think"><span>Searching Haven Rock’s website</span><i></i><i></i><i></i></div></div>';thread.appendChild(a);scroll();
 var o=preset||compose(q,forced),c=a.querySelector('.hai-ac');
 setTimeout(function(){
  c.innerHTML='';
  var parts=[];if(o.title)parts.push(['h',o.title]);o.text.forEach(function(t){parts.push(['p',t])});if(o.bullets){parts.push(['l',o.lead]);o.bullets.forEach(function(b){parts.push(['b',b])})}
  var ul=null,i=0;
  (function next(){
   if(i>=parts.length){finish();return}
   var p=parts[i++],node;
   if(p[0]==='h')node=el('h4');else if(p[0]==='l')node=el('p','hai-lead');else if(p[0]==='b'){if(!ul){ul=el('ul');c.appendChild(ul)}node=el('li')}else node=el('p');
   (p[0]==='b'?ul:c).appendChild(node);
   if(EMB){node.textContent=p[1];next();return}var w=p[1].split(' '),j=0;
   (function tick(){node.textContent=w.slice(0,++j).join(' ');scroll();if(j<w.length)setTimeout(tick,18);else setTimeout(next,90)})();
  })();
  function finish(){
   if(o.src.length){var s=el('div','hai-src','<p>Sources</p>');var g=el('div','hai-sg');o.src.forEach(function(x,n){var l=el('a','hai-sc','<b>'+(n+1)+'</b>'+x.i+'<span>'+esc(x.l)+'</span>');l.href=x.h;l.onclick=nav;g.appendChild(l)});s.appendChild(g);c.appendChild(s)}
   if(o.cta){var k=el('div','hai-cta');var r=el('a','hai-btn','Request an Introduction <span aria-hidden="true">→</span>');r.href='request-an-introduction';r.onclick=nav;k.appendChild(r);var t=el('a','hai-ln','Call 315-350-5101');t.href='tel:+13153505101';k.appendChild(t);c.appendChild(k)}
   var tools=el('div','hai-tools','<button type="button" aria-label="Helpful">'+UPV+'</button><button type="button" class="dn" aria-label="Not helpful">'+UPV+'</button><button type="button" aria-label="Copy answer">'+COPY+'</button>');
   [].forEach.call(tools.querySelectorAll('button'),function(b){b.onclick=function(){b.classList.toggle('on')}});c.appendChild(tools);
   if(o.fu&&o.fu.length){var f=el('div','hai-fu');o.fu.forEach(function(p){var b=el('button','hai-fb','<span>↳</span> '+esc(p[0]));b.type='button';b.onclick=function(){ask(p[0],p[1])};f.appendChild(b)});c.appendChild(f)}
   busy=false;scroll();
  }
 },EMB?0:900);
}
function scroll(){body.scrollTop=body.scrollHeight}
function nav(e){
 e.preventDefault();var u=new URL(e.currentTarget.href);
 history.pushState({},'',u.pathname+u.search+u.hash);dispatchEvent(new PopStateEvent('popstate'));window.scrollTo(0,0);
 if(window.innerWidth<768||/spotlight|studio|plan|header/.test(st.design))close();
}

/* ---------- Hero inline ask box (design: hero) ---------- */
var hero=el('form','hai-hero');
hero.innerHTML='<div class="hai-hero-in"><span class="hai-orb sm">'+SPARK+'</span><input type="text" maxlength="300" aria-label="Ask Haven Rock"><button type="submit">Ask <span aria-hidden="true">→</span></button></div><div class="hai-hero-p"></div>';
var hi=hero.querySelector('input'),hp=hero.querySelector('.hai-hero-p');
PROMPTS.slice(0,3).forEach(function(p){var b=el('button','',esc(p[0]));b.type='button';b.onclick=function(){open();ask(p[0],p[1])};hp.appendChild(b)});
hero.onsubmit=function(e){e.preventDefault();var q=hi.value.trim();if(!q)return;hi.value='';open();ask(q)};
var ph=0;setInterval(function(){hi.placeholder='Ask: “'+PROMPTS[ph++%PROMPTS.length][0]+'”'},3200);hi.placeholder='Ask: “'+PROMPTS[0][0]+'”';ph=1;
function placeHero(){
 var want=st.design==='hero',h=document.querySelector('main>section:first-child .hero-center'),home=/\/(index\.html)?$/.test(location.pathname)||location.pathname.split('/').filter(Boolean).length<=1;
 if(want&&h&&home){if(hero.parentNode!==h)h.appendChild(hero)}else if(hero.parentNode)hero.remove();
}
setInterval(placeHero,500);


/* ---------- Design 7: Studio sidebar (topics) ---------- */
var side=panel.querySelector('.hai-side');
(function(){
 function grp(t,items){var g=el('div','hai-sd-g','<p>'+t+'</p>');items.forEach(function(it){var b=el('button','hai-sd-b',it[0]+'<span>'+esc(it[1])+'</span>');b.type='button';b.onclick=function(){ask(it[1],it[2])};g.appendChild(b)});side.appendChild(g)}
 grp('Plan by Goal',GOALS.map(function(g){return['<i>◆</i>',g[1],{k:'goal',id:g[0],g:g}]}));
 grp('Calculators',Object.keys(TOOLS).map(function(k){return[CALC,TOOLS[k][0],{k:'tool',id:k}]}));
 grp('Life events',EVENTS.map(function(e){return['<i>◆</i>',e[1],{k:'event',id:e[0],e:e}]}));
 grp('Common questions',FAQ.slice(0,4).map(function(f){return[DOC,f[0],{k:'faq',id:f[0],f:f}]}));
})();

/* ---------- Design 6: Guided plan builder ---------- */
var wiz=panel.querySelector('.hai-wiz'),wsel=null;
function steps(n){return'<div class="hai-wz-st"><span class="'+(n>=1?'on':'')+'">1 Goal</span><i></i><span class="'+(n>=2?'on':'')+'">2 Areas</span><i></i><span class="'+(n>=3?'on':'')+'">3 Summary</span></div>'}
function wizStep1(){
 wiz.innerHTML=steps(1)+'<h3>Where Would You Like to Start?</h3><div class="hai-wz-g"></div>';
 var g=wiz.querySelector('.hai-wz-g');
 GOALS.forEach(function(x,n){var b=el('button','hai-wz-c','<b>0'+(n+1)+'</b><strong>'+esc(x[1])+'</strong><span>'+esc(x[2])+'</span>');b.type='button';b.onclick=function(){wizStep2(x)};g.appendChild(b)});
}
function wizStep2(goal){
 wsel=goal[3].slice();
 wiz.innerHTML=steps(2)+'<h3>Which areas would you like to explore?</h3><p class="hai-wz-p">We picked the areas linked to <b>'+esc(goal[1])+'</b>. Add or remove any.</p><div class="hai-wz-a"></div><div class="hai-wz-n"><button type="button" class="hai-wz-bk">← Back</button><button type="button" class="hai-btn hai-wz-go">Build my summary <span aria-hidden="true">→</span></button></div>';
 var box=wiz.querySelector('.hai-wz-a');
 Object.keys(AREAS).forEach(function(s){var b=el('button','hai-wz-t'+(wsel.indexOf(s)>-1?' on':''),esc(AREAS[s][0]));b.type='button';b.onclick=function(){var i=wsel.indexOf(s);if(i>-1)wsel.splice(i,1);else wsel.push(s);b.classList.toggle('on',i<0)};box.appendChild(b)});
 wiz.querySelector('.hai-wz-bk').onclick=wizStep1;
 wiz.querySelector('.hai-wz-go').onclick=function(){
  if(!wsel.length)return;var o={title:'Your starting point: '+goal[1],text:[goal[2]],lead:'Areas to explore',bullets:wsel.map(function(s){return AREAS[s][0]+': '+AREAS[s][1]}),src:[],cta:1,fu:[]};
  wsel.forEach(function(s){o.src.push(src(AREAS[s][0],'financial-planning?area='+s))});
  wsel.forEach(function(s){var t=AREAS[s][3];if(t&&!o.src.some(function(x){return x.l===TOOLS[t][0]}))o.src.push(src(TOOLS[t][0],'tools/'+t,CALC))});
  o.fu=PROMPTS.filter(function(p){return wsel.indexOf(p[1])>-1}).slice(0,2);
  ask('I want to: '+goal[1],null,o);
 };
}
wizStep1();

/* ---------- Design 8: Ask section on the home page ---------- */
var sec=el('section','hai hai-secw');
sec.innerHTML='<div class="hai-sec-in"><div class="hai-sec-c"><p class="hai-sec-e">'+SPARK+' Ask Haven Rock</p><h2>Have a question about <em>your plan?</em></h2><p>Ask in your own words. Answers come from our website, with links to the pages behind every answer, and a financial planner is one step away.</p><ul><li>General information, not personalized advice</li><li>Sources linked under every answer</li><li>Your first conversation is complimentary</li></ul></div><div class="hai-sec-slot"></div></div>';
var slot=sec.querySelector('.hai-sec-slot');
function isHome(){var p=location.pathname;return p===BASE||p+'/'===BASE||p===BASE+'index.html'}
function placeSection(){
 var want=st.design==='section'&&isHome(),t=null;
 if(want)[].some.call(document.querySelectorAll('main>section'),function(s){if(/Questions We Help You Answer/i.test(s.textContent)){t=s;return true}});
 if(want&&t){if(sec.previousElementSibling!==t)t.after(sec);if(panel.parentNode!==slot){slot.appendChild(panel);close()}}
 else{if(sec.parentNode)sec.remove();if(panel.parentNode!==root)root.insertBefore(panel,launch)}
 sec.dataset.tone=st.tone;root.classList.toggle('inl',!!(want&&t));
}
setInterval(placeSection,500);

/* ---------- Design 9: Page-aware + highlight to ask ---------- */
function pageCtx(){
 var p=location.pathname;if(p.indexOf(BASE)===0)p=p.slice(BASE.length);p=p.replace(/\/$/,'');var q=new URLSearchParams(location.search),m;
 if(p==='financial-planning'&&AREAS[q.get('area')])return{n:AREAS[q.get('area')][0],h:{k:'area',id:q.get('area')}};
 if((m=p.match(/^financial-planning\/([\w-]+)/))&&AREAS[m[1]])return{n:AREAS[m[1]][0],h:{k:'area',id:m[1]}};
 if((m=p.match(/^tools\/([\w-]+)/))&&TOOLS[m[1]])return{n:TOOLS[m[1]][0],h:{k:'tool',id:m[1]}};
 if(m=p.match(/^life-events-and-security\/([\w-]+)/)){var e=EVENTS.filter(function(x){return x[0]===m[1]})[0];if(e)return{n:e[1],h:{k:'event',id:e[0],e:e}}}
 return null;
}
var ctxBox=panel.querySelector('.hai-ctx');
function fillCtx(){
 var c=pageCtx();ctxBox.innerHTML='';
 if(!c)return;ctxBox.innerHTML='<span>On this page</span><b>'+esc(c.n)+'</b>';
 var b=el('button','hai-btn','Explain this page <span aria-hidden="true">→</span>');b.type='button';b.onclick=function(){ask('Explain: '+c.n,c.h)};ctxBox.appendChild(b);
}
var lastCtx='';
setInterval(function(){if(st.design!=='context')return;var c=pageCtx(),k=c?c.n:'';if(k!==lastCtx){lastCtx=k;launch.innerHTML=SPARK+'<span>'+(c?'Ask about '+esc(c.n):'Ask AI')+'</span>'}},500);
var selB=el('button','hai-sel',SPARK+'<span>Ask AI</span>');selB.type='button';selB.setAttribute('data-hai','1');
var selT='';
function onSel(){
 setTimeout(function(){
  if(st.design!=='context'){selB.classList.remove('on');return}
  var s=window.getSelection(),t=s?String(s).trim().replace(/\s+/g,' '):'';
  if(t.length<3||t.length>240||!s.rangeCount||root.contains(s.anchorNode)||sec.contains(s.anchorNode)){selB.classList.remove('on');return}
  var r=s.getRangeAt(0).getBoundingClientRect();selT=t;
  selB.style.left=Math.max(10,Math.min(window.innerWidth-120,r.left+r.width/2-50))+'px';selB.style.top=Math.max(10,r.top-46)+'px';selB.classList.add('on');
 },10);
}
document.addEventListener('mouseup',onSel);document.addEventListener('touchend',onSel);
addEventListener('scroll',function(){selB.classList.remove('on')},{passive:true});
selB.addEventListener('mousedown',function(e){e.preventDefault()});
selB.onclick=function(){selB.classList.remove('on');open();ask('“'+selT+'”');window.getSelection().removeAllRanges()};

/* ---------- Design 10: Ask button in the header ---------- */
var hb=el('button','hai-hbtn',SPARK+'<span>Ask AI</span>');hb.type='button';hb.setAttribute('aria-label','Open Haven Rock assistant');
hb.onclick=function(){root.classList.contains('open')?close():open()};
function vis(n){return n&&n.offsetParent!==null}
function placeHeader(){
 var ok=false;
 var top=document.querySelector('header>div:first-child');
 if(st.design==='header'&&window.innerWidth<768&&vis(top)){if(hb.parentNode!==top){top.style.position='relative';top.appendChild(hb)}hb.className='hai-hbtn ic mob';ok=true}
 else if(st.design==='header'){
  hb.classList.remove('mob');var cta=[].filter.call(document.querySelectorAll('header a[href$="request-an-introduction"]'),vis)[0],mt=[].filter.call(document.querySelectorAll('header .menu-toggle'),vis)[0],t=cta||mt;
  if(t){if(hb.nextElementSibling!==t)t.parentNode.insertBefore(hb,t);hb.classList.remove('ic');if(!cta||cta.getBoundingClientRect().right>document.documentElement.clientWidth-6)hb.classList.add('ic');ok=true}
 }
 if(!ok&&hb.parentNode)hb.remove();root.classList.toggle('hb-on',ok);
}
setInterval(placeHeader,500);

/* ---------- Launcher per design ---------- */
function apply(){
 root.dataset.design=st.design;root.dataset.tone=st.tone;lastCtx='-';
 var L={copilot:SPARK+'<span>Ask AI</span>',spotlight:SPARK+'<span>Ask Haven Rock</span><kbd>⌘K</kbd>',bar:'',hero:SPARK+'<span>Ask AI</span>',widget:SPARK,plan:SPARK+'<span>Plan with AI</span>',studio:SPARK+'<span>Ask AI</span>',section:SPARK,context:SPARK+'<span>Ask AI</span>',header:SPARK};
 launch.innerHTML=L[st.design]||SPARK;launch.setAttribute('aria-label','Open Haven Rock assistant');placeHero();placeSection();placeHeader();
 if(st.design==='plan'&&!body.classList.contains('has'))wizStep1();
}

/* ---------- Preview switcher ---------- */
var P=el('div','hai-pv'+(st.min?' min':''));
var D=[['copilot','Copilot side panel'],['spotlight','Spotlight search (center)'],['bar','Ask bar (bottom center)'],['hero','Ask box in the hero'],['widget','Classic AI widget'],['plan','Guided plan builder',1],['studio','Full-screen studio',1],['section','Ask section on home page',1],['context','Page-aware + highlight to ask',1],['header','Ask button in the header',1]];
var T=[['white','White'],['canvas','Warm canvas'],['onyx','Onyx header']];
function radios(n,list,cur){return list.map(function(o){return'<label><input type="radio" name="'+n+'" value="'+o[0]+'"'+(cur===o[0]?' checked':'')+'> '+o[1]+(o[2]?' <em>New</em>':'')+'</label>'}).join('')}
P.innerHTML='<button type="button" class="hai-pv-t">AI chat preview <span>'+(st.min?'+':'–')+'</span></button><div class="hai-pv-b"><a class="hai-pv-a" href="gallery.html">View all 10 designs side by side →</a><div class="hai-pv-l">Design</div>'+radios('hai-d',D,st.design)+'<div class="hai-pv-l">Color</div>'+radios('hai-t',T,st.tone)+'<button type="button" class="hai-pv-r">Open assistant</button><p>Design preview. Answers are built from text already on the site; a live AI would need a server and approval.</p></div>';
P.querySelector('.hai-pv-t').onclick=function(){st.min=!st.min;P.classList.toggle('min',st.min);this.querySelector('span').textContent=st.min?'+':'–';save()};
[].forEach.call(P.querySelectorAll('input'),function(i){i.onchange=function(){if(i.name==='hai-d')st.design=i.value;else st.tone=i.value;save();close();apply()}});
P.querySelector('.hai-pv-r').onclick=function(){open()};

function mount(){
 document.body.appendChild(root);document.body.appendChild(selB);
 var rt=QP.get('route');if(rt){history.replaceState({},'',BASE+rt);dispatchEvent(new PopStateEvent('popstate'))}
 apply();
 if(EMB&&st.design==='hero')setTimeout(function(){if(!hero.parentNode)return;var r=hero.getBoundingClientRect();if(r.bottom>innerHeight-20)window.scrollTo(0,Math.max(0,r.top+window.scrollY-innerHeight*0.45))},1600);
 if(QP.get('open')==='1')setTimeout(function(){
  open();
  if(QP.get('demo')==='1')setTimeout(function(){ask(PROMPTS[0][0],PROMPTS[0][1])},EMB?300:600);
 },st.design==='section'?1200:700);
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',mount);else mount();
})();
