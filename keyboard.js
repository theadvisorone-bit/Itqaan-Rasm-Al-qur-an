// Keys are read from the Qur'an file itself, so no character can be missing.
const KB={el:document.getElementById('kb'),box:null,tab:0,on:true,chars:[]};
try{KB.on=localStorage.kb!=='off'}catch(e){}
KB.init=text=>{KB.chars=[...new Set(text)].filter(c=>c!==' ').sort();KB.draw();KB.label()};
KB.label=()=>document.getElementById('kbt').textContent='Keyboard '+(KB.on?'on':'off');
KB.draw=()=>{const letter=c=>c>='\u0621'&&c<='\u064A'&&c!=='\u0640'||c==='\u0671';
const keys=KB.chars.filter(c=>KB.tab?!letter(c):letter(c));
KB.el.innerHTML='<div>'+keys.map(c=>`<button data-k="${c}">${/\p{M}/u.test(c)?'◌'+c:c}</button>`).join('')+
`</div><div><button data-a="tab">${KB.tab?'حروف':'حركات ورموز'}</button><button data-k=" ">مسافة</button><button data-a="del">⌫</button><button data-a="right">→</button><button data-a="left">←</button><button data-a="clear">مسح</button><button data-a="hide">▼</button></div>`};
KB.attach=t=>{t.inputMode=KB.on?'none':'text';t.onfocus=()=>{KB.box=t;KB.el.hidden=!KB.on}};
KB.el.onpointerdown=e=>e.preventDefault();
KB.el.onclick=e=>{const b=e.target.closest('button'),t=KB.box;if(!b||!t)return;const{k,a}=b.dataset;let s=t.selectionStart,n=t.selectionEnd;
if(k)t.setRangeText(k,s,n,'end');
if(a==='del')t.setRangeText('',s===n?Math.max(0,s-1):s,n,'end');
if(a==='clear')t.value='';
if(a==='right'||a==='left'){const p=Math.max(0,s+(a==='left'?1:-1));t.setSelectionRange(p,p)}
if(a==='tab'){KB.tab^=1;KB.draw()}if(a==='hide')KB.el.hidden=true};
document.getElementById('kbt').onclick=()=>{KB.on=!KB.on;try{localStorage.kb=KB.on?'on':'off'}catch(e){}
KB.label();KB.el.hidden=true;document.querySelectorAll('textarea').forEach(t=>{t.blur();KB.attach(t)})};
