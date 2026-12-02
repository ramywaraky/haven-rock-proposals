/* Proposals: floating link back to the options list */
(function(){
var q=new URLSearchParams(location.search),to=null;
try{if(q.get('pru')||sessionStorage.getItem('pru-one'))to='prudential.html';if(q.get('hai')||sessionStorage.getItem('hai-on'))to='chat.html';}catch(e){}
if(!to)return;
var top=false;try{top=to==='chat.html'&&JSON.parse(localStorage.getItem('hr-ai-preview-v1')||'{}').design==='bar'}catch(e){}
var a=document.createElement('a');a.href=new URL(to,document.baseURI).href;a.textContent='← All options';
a.setAttribute('style','position:fixed;left:12px;'+(top?'top:88px':'bottom:14px')+';z-index:43;display:inline-flex;align-items:center;padding:10px 16px;border-radius:99px;background:#1e1d1b;color:#e9cc9c;font:600 13px/1 "Public Sans",system-ui,sans-serif;letter-spacing:.04em;text-decoration:none;box-shadow:0 10px 26px -10px rgba(0,0,0,.5)');
function add(){document.body.appendChild(a)}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',add);else add();
})();
