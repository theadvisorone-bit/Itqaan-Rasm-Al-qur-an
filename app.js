const $=s=>document.querySelector(s),M=$('#main');let Q={},ALL=[];
const NAMES='الفاتحة البقرة آل_عمران النساء المائدة الأنعام الأعراف الأنفال التوبة يونس هود يوسف الرعد إبراهيم الحجر النحل الإسراء الكهف مريم طه الأنبياء الحج المؤمنون النور الفرقان الشعراء النمل القصص العنكبوت الروم لقمان السجدة الأحزاب سبأ فاطر يس الصافات ص الزمر غافر فصلت الشورى الزخرف الدخان الجاثية الأحقاف محمد الفتح الحجرات ق الذاريات الطور النجم القمر الرحمن الواقعة الحديد المجادلة الحشر الممتحنة الصف الجمعة المنافقون التغابن الطلاق التحريم الملك القلم الحاقة المعارج نوح الجن المزمل المدثر القيامة الإنسان المرسلات النبأ النازعات عبس التكوير الانفطار المطففين الانشقاق البروج الطارق الأعلى الغاشية الفجر البلد الشمس الليل الضحى الشرح التين العلق القدر البينة الزلزلة العاديات القارعة التكاثر العصر الهمزة الفيل قريش الماعون الكوثر الكافرون النصر المسد الإخلاص الفلق الناس'.split(' ').map(s=>s.replace('_',' '));
const name=r=>NAMES[r.split(':')[0]-1]+' '+r;
const card=r=>`<div class="card"><small>${name(r)}</small><div class="q">${Q[r]}</div></div>`;
const store=(k,v)=>{try{if(v===undefined)return JSON.parse(localStorage[k]||'[]');localStorage[k]=JSON.stringify(v)}catch(e){return[]}};
function home(){M.innerHTML=`<div class="menu">${LESSONS.map((l,i)=>`<button data-l="${i}">${l.level}: ${l.title} ${store('done').includes(i)?'✓':''}</button>`).join('')}
<button data-go="browse">Search and read the Qur’an</button><button data-go="mist">Mistake notebook (${store('miss').length})</button></div>
<p>${store('done').length} of ${LESSONS.length} lessons completed.</p><p><small>Qur’an text: <a href="https://tanzil.net">Tanzil Project</a>, Uthmani 1.1, CC BY 3.0. By آدم عمر سركي</small></p>`}
function lesson(i){const l=LESSONS[i];let c='';
if(l.count){const hit=ALL.filter(r=>Q[r]===Q[l.count]);c=`<p><b>${hit.length} places:</b> ${hit.join(', ')}</p>`}
M.innerHTML=`<h2>${l.title}</h2><p>${l.text}</p>${c}${l.refs.map(card).join('')}<button data-quiz="${i}">Answer the questions</button>`}
function quiz(refs,done){const list=refs.flatMap(r=>['fill','write','num'].map(t=>[t,r]));let n=0,right=0;
const next=()=>{if(n>=list.length){if(done!==undefined&&right===list.length)store('done',[...new Set([...store('done'),done])]);
M.innerHTML=`<h2>${right} of ${list.length} correct</h2><p>A lesson is completed when every answer is correct.</p><button data-go="home">Home</button>`;return}
const[t,r]=list[n++],w=Q[r].split(' '),k=(c=>c[Math.floor(Math.random()*c.length)])([...w.keys()].filter(j=>w[j].length>1)),ans=t==='fill'?w[k]:t==='write'?Q[r]:r.split(':')[1];
const ask=t==='fill'?`Fill the blank in ${name(r)}<div class="q">${w.map((x,j)=>j===k?'ـــــ':x).join(' ')}</div>`:t==='write'?`Write the full verse: ${name(r)}`:`What is the verse number in this surah (${NAMES[r.split(':')[0]-1]})?<div class="q">${Q[r]}</div>`;
M.innerHTML=`<p>${n}/${list.length}</p>${ask}${t==='num'?'<input id="a" type="number">':'<textarea id="a" rows="4"></textarea>'}<p><button id="chk">Check answer</button></p><div id="fb"></div>`;
const a=$('#a');if(t!=='num'){KB.attach(a);a.focus()}else KB.el.hidden=true;
$('#chk').onclick=()=>{const v=a.value.trim().replace(/\s+/g,' '),good=v.normalize()===ans.normalize();KB.el.hidden=true;
if(good)right++;const miss=store('miss').filter(x=>x!==r);if(!good)store('miss',[...miss,r]);
$('#fb').innerHTML=(good?'<h3 class="ok">Correct</h3>':`<h3>Not yet. Correct answer:</h3><div class="q">${ans}</div>${t==='num'?'':'<p>Your answer, wrong words highlighted:</p><div class="q">'+diff(v,ans)+'</div>'}`)+'<button id="nx">Next question</button>';
$('#chk').disabled=true;$('#nx').onclick=next}};next()}
function diff(v,a){const y=a.normalize().split(' ');return v.normalize().split(' ').map((w,i)=>{const s=w.replace(/[<>&]/g,'');return w===y[i]?s:`<span class="bad">${s}</span>`}).join(' ')}
const plain=s=>s.replace(/[\u064B-\u065F\u06D6-\u06ED\u0640]/g,'').replace(/[ٱأإآ]/g,'ا').replace(/\u0670/g,'');
function browse(){M.innerHTML='<h2>Search</h2><p>Type a word, or a reference such as 2:255.</p><textarea id="s" rows="1"></textarea><p><button id="go">Search</button></p><div id="res"></div>';
const s=$('#s');KB.attach(s);$('#go').onclick=()=>{KB.el.hidden=true;const t=s.value.trim(),p=plain(t);
const hit=Q[t]?[t]:p?ALL.filter(r=>plain(Q[r]).includes(p)):[];
$('#res').innerHTML=`<p>${hit.length} verses found${hit.length>50?', showing 50':''}</p>`+hit.slice(0,50).map(card).join('')}}
function mist(){const m=store('miss');M.innerHTML='<h2>Mistake notebook</h2>'+(m.length?'<button id="rv">Practise these again</button>'+m.map(card).join(''):'<p>No mistakes saved yet. Answer a lesson’s questions to begin.</p>');if(m.length)$('#rv').onclick=()=>quiz(m)}
document.addEventListener('click',e=>{const b=e.target.closest('[data-go],[data-l],[data-quiz]');if(!b||!ALL.length)return;KB.el.hidden=true;const d=b.dataset;
if(d.go)({home,browse,mist})[d.go]();else if(d.l)lesson(+d.l);else quiz(LESSONS[d.quiz].refs,+d.quiz);scrollTo(0,0)});
$('#cover button').onclick=()=>$('#cover').hidden=true;
fetch('quran-uthmani.txt').then(r=>{if(!r.ok)throw 0;return r.text()}).then(t=>{for(const line of t.split(/\r?\n/)){const[s,a,x]=line.replace('\uFEFF','').split('|');if(!x)continue;
const r=s+':'+a;Q[r]=a==='1'&&s!=='1'&&s!=='9'?x.split(' ').slice(4).join(' '):x;ALL.push(r)}
KB.init(Object.values(Q).join('')+Q['1:1']);home()}).catch(()=>M.textContent='Could not load quran-uthmani.txt. Upload it beside index.html and reload.');
if('serviceWorker'in navigator)navigator.serviceWorker.register('sw.js');
