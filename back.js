/* Proposals: floating link back to the options list */
(function(){
var q=new URLSearchParams(location.search),to=null;
try{var pk=q.get('pru')||sessionStorage.getItem('pru-one');if(pk)to=/^(HD\d+|N|P3)$/.test(pk)?'header.html':'prudential.html';if(q.get('hai')||sessionStorage.getItem('hai-on'))to='chat.html';if(pk){if(q.get('from')==='sl')sessionStorage.setItem('pru-back','header-shortlist.html');else if(q.get('pru'))sessionStorage.removeItem('pru-back');var pb=sessionStorage.getItem('pru-back');if(pb)to=pb;}}catch(e){}
if(!to)return;
var top=false;try{top=to==='chat.html'&&JSON.parse(localStorage.getItem('hr-ai-preview-v1')||'{}').design==='bar'}catch(e){}
var a=document.createElement('a');a.href=new URL(to,document.baseURI).href;a.textContent='← All options';
a.setAttribute('style','position:fixed;left:12px;'+(top?'top:88px':'bottom:14px')+';z-index:43;display:inline-flex;align-items:center;padding:10px 16px;border-radius:99px;background:#1e1d1b;color:#e9cc9c;font:600 13px/1 "Public Sans",system-ui,sans-serif;letter-spacing:.04em;text-decoration:none;box-shadow:0 10px 26px -10px rgba(0,0,0,.5)');
function add(){document.body.appendChild(a)}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',add);else add();
})();
