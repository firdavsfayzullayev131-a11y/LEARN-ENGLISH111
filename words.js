/* Kunlik so'zlar: kartochka, test, yozish, juftlash */
(()=>{
const get=(k,d)=>{try{return JSON.parse(localStorage.getItem(k))??d}catch(e){return d}},put=(k,v)=>localStorage.setItem(k,JSON.stringify(v));
const esc=s=>String(s||'').replace(/[&<>"]/g,c=>'&#'+c.charCodeAt(0)+';');
const day=()=>{const d=new Date();return new Date(d-d.getTimezoneOffset()*6e4).toISOString().slice(0,10)};
const mix=a=>a.map(x=>[Math.random(),x]).sort((a,b)=>a[0]-b[0]).map(x=>x[1]);
const say=t=>{try{speechSynthesis.cancel();const u=new SpeechSynthesisUtterance(t);u.lang=get('pr_lang','en-GB');u.rate=.85;speechSynthesis.speak(u)}catch(e){}};
const act=()=>{const a=get('pf_act',{});a[day()]=(a[day()]||0)+1;put('pf_act',a)};
const root=document.createElement('div');root.id='wd';document.body.append(root);
const $=s=>root.querySelector(s),$$=s=>root.querySelectorAll(s);
const all=()=>get('wd_words',[]);
function add(list){const a=all();let n=0;for(const [w,t] of list){const o=a.find(x=>x.w.toLowerCase()===w.toLowerCase());if(o){if(t&&!o.t)o.t=t}else{a.push({w,t:t||'',d:day()});n++}}put('wd_words',a);return n}
function sync(){const seen=get('wd_seen',[]),nw=get('dx_words',[]).filter(w=>!seen.includes(w));if(nw.length){add(nw.map(w=>[w]));put('wd_seen',seen.concat(nw))}}
const parse=t=>t.split('\n').map(l=>l.split(/\s*(?:—|–|=| - )\s*/)).filter(p=>p[0]&&p[0].trim()&&p[1]).map(p=>[p[0].trim(),p[1].trim().replace(/\.$/,'')]);
function view(title,back,html){root.style.display='block';root.innerHTML='<div><header><button id="b">‹</button><h2>'+title+'</h2></header>'+html+'</div>';root.scrollTop=0;$('#b').onclick=back}
const close=()=>root.style.display='none';
const fmt=d=>d===day()?'Bugun':d.split('-').reverse().join('.');
function home(){sync();const a=all(),days=[...new Set(a.map(x=>x.d))].sort().reverse(),sc=get('wd_score',{});
view('Kunlik so‘zlar',close,'<div class="c"><b>So‘z qo‘shish</b><textarea id="in" rows="3" placeholder="apple — olma&#10;har qatorga bitta so‘z"></textarea><button class="p" id="add">➕ Bugunga qo‘shish</button></div>'
+(a.length?'<button class="p" id="mx">🏆 Aralash test (barcha '+a.length+' ta so‘z)</button>':'<p>Hali so‘z yo‘q. Yuqoriga yozing.</p>')
+days.map(d=>'<button class="c row" data-d="'+d+'"><span>📅</span><span><b>'+fmt(d)+'</b><small>'+a.filter(x=>x.d===d).length+' ta so‘z'+(sc[d]!=null?' · test '+sc[d]+'%':'')+'</small></span><span>›</span></button>').join(''));
$('#add').onclick=()=>{const v=$('#in').value.trim();if(!v)return;const p=parse(v);add(p.length?p:v.split('\n').filter(Boolean).map(w=>[w.trim()]));home()};
$$('[data-d]').forEach(b=>b.onclick=()=>open(b.dataset.d));if($('#mx'))$('#mx').onclick=()=>test(mix(all()).slice(0,20),home)}
function open(d){const L=all().filter(x=>x.d===d);if(!L.length)return home();
view(fmt(d),home,'<div class="grid"><button data-m="card">🃏<b>Fleshkard</b></button><button data-m="test">✅<b>Test</b></button><button data-m="write">✍️<b>Yozish</b></button><button data-m="match">🔗<b>Juftlash</b></button></div>'
+L.map((x,i)=>'<div class="c row"><button data-s="'+i+'">🔊</button><span data-t="'+i+'"><b>'+esc(x.w)+'</b><small>'+(esc(x.t)||'✏️ tarjima qo‘shish uchun bosing')+'</small></span><button data-x="'+i+'">🗑</button></div>').join(''));
const back=()=>open(d),edit=fn=>{const a=all();fn(a);put('wd_words',a);back()};
$$('[data-m]').forEach(b=>b.onclick=()=>({card:()=>card(mix(L),0,back),test:()=>test(mix(L),back,d),write:()=>write(mix(L.filter(x=>x.t)),0,0,back),match:()=>match(L,back)})[b.dataset.m]());
$$('[data-s]').forEach(b=>b.onclick=()=>say(L[b.dataset.s].w));
$$('[data-t]').forEach(b=>b.onclick=()=>{const x=L[b.dataset.t],t=prompt(x.w+' — tarjimasi:',x.t);if(t!=null)edit(a=>a.find(y=>y.w===x.w).t=t.trim())});
$$('[data-x]').forEach(b=>b.onclick=()=>{const x=L[b.dataset.x];if(confirm(x.w+' o‘chirilsinmi?'))edit(a=>a.splice(a.findIndex(y=>y.w===x.w),1))})}
const need=back=>view('Tarjima kerak',back,'<p>Bu mashq uchun so‘zlarga tarjima qo‘shing (ro‘yxatda so‘z ustiga bosing).</p>');
function card(L,i,back){const x=L[i];view((i+1)+' / '+L.length,back,'<button class="flash" id="f">'+esc(x.w)+'</button><div class="grid"><button id="pv">‹ Oldingi</button><button id="nx">Keyingi ›</button></div><button id="s">🔊 Eshitish</button>');
let f=0;$('#f').onclick=()=>{f=!f;$('#f').textContent=f?(x.t||'Tarjima yo‘q'):x.w};$('#s').onclick=()=>say(x.w);$('#pv').onclick=()=>card(L,(i+L.length-1)%L.length,back);$('#nx').onclick=()=>card(L,(i+1)%L.length,back)}
function test(L,back,d){const q=L.filter(x=>x.t),pool=[...new Set(all().map(x=>x.t).filter(Boolean))];if(!q.length||pool.length<2)return need(back);let n=0,ok=0;
const step=()=>{if(n===q.length)return done(ok,q.length,back,d);const x=q[n],o=mix([x.t,...mix(pool.filter(t=>t!==x.t)).slice(0,3)]);
view((n+1)+' / '+q.length,back,'<div class="flash">'+esc(x.w)+'</div>'+o.map((t,i)=>'<button class="opt" data-i="'+i+'">'+esc(t)+'</button>').join(''));
$$('.opt').forEach(b=>b.onclick=()=>{$$('.opt').forEach(c=>{c.disabled=true;if(o[c.dataset.i]===x.t)c.classList.add('ok')});if(o[b.dataset.i]===x.t)ok++;else b.classList.add('no');const v=root.firstChild;setTimeout(()=>{if(root.firstChild===v&&root.style.display!=='none'){n++;step()}},900)})};step()}
function write(L,n,ok,back){if(!L.length)return need(back);if(n===L.length)return done(ok,n,back);const x=L[n];
view((n+1)+' / '+L.length,back,'<div class="flash">'+esc(x.t)+'</div><input id="in" autocomplete="off" autocapitalize="off" placeholder="Inglizcha yozing"><button class="p" id="go">Tekshirish</button><div id="r"></div>');
let r=null;$('#go').onclick=()=>{if(r!=null)return write(L,n+1,ok+r,back);r=+($('#in').value.trim().toLowerCase()===x.w.toLowerCase());$('#r').innerHTML='<div class="c '+(r?'ok':'no')+'">'+(r?'✅ To‘g‘ri':'❌ '+esc(x.w))+'</div>';$('#go').textContent='Keyingi'}}
function match(L,back){const p=mix(L.filter(x=>x.t)).slice(0,6);if(p.length<2)return need(back);let first=null,left=p.length;
view('Juftlash',back,'<div class="grid">'+mix(p.flatMap((x,i)=>[[x.w,i],[x.t,i]])).map(c=>'<button class="m" data-k="'+c[1]+'">'+esc(c[0])+'</button>').join('')+'</div>');
$$('.m').forEach(b=>b.onclick=()=>{if(b===first)return;if(!first){first=b;b.classList.add('sel');return}const a=first;first=null;a.classList.remove('sel');if(a.dataset.k===b.dataset.k){a.style.visibility=b.style.visibility='hidden';if(!--left)done(p.length,p.length,back)}else{b.classList.add('no');setTimeout(()=>b.classList.remove('no'),500)}})}
function done(ok,n,back,d){const p=Math.round(ok/n*100);act();if(d){const s=get('wd_score',{});s[d]=p;put('wd_score',s)}view('Natija',back,'<div class="flash">'+p+'%<br>'+ok+' / '+n+'</div><button class="p" id="o">Davom etish</button>');$('#o').onclick=back}
window.openWords=home;
/* Studio ro'yxatlaridan so'zlarni bir bosishda olish */
new MutationObserver(()=>{const c=document.querySelector('#st .c');if(!c||!c.parentNode.querySelector('#l')||c.parentNode.querySelector('#wdi'))return;const p=parse(c.textContent);if(p.length<2)return;
const b=document.createElement('button');b.id='wdi';b.textContent='🧠 '+p.length+' so‘zni yodlashga qo‘shish';b.onclick=()=>{add(p);document.querySelector('#st').style.display='none';home()};c.before(b)}).observe(document.body,{childList:true,subtree:true});
/* "Tez orada" tugmalarini ulash va pastki menyu */
const MAP=[[/Spelling|Word Games|Bildirishnoma|Practice/,home],[/Article|News/,()=>openMine('article')],[/Idiom|Movie|Podcast/,()=>openMovies()],[/Essay/,()=>openEssay()],[/Pronunciation/,()=>openPron()],[/Free Speaking/,()=>openFree()],[/Shadowing/,()=>openDict('shadow')],[/Dictation/,()=>openDict('dict')],[/Speaking Club/,()=>location.href='speaking.html'],[/IELTS|Exam|Start Test/,()=>openEssay()],[/Set Goal|Premium|Profile/,()=>openProfile()]];
window.addEventListener('click',e=>{const b=e.target.closest('[data-go="soon"],[data-go="profile"],.profile');if(!b)return;const t=b.textContent+' '+(b.getAttribute('aria-label')||'');
let f=b.matches('.profile,[data-go="profile"]')?()=>openProfile():(MAP.find(m=>m[0].test(t))||[])[1];
if(!f)f=b.getAttribute('aria-label')==='Qidirish'?()=>openLibrary():b.closest('.sh')?()=>openLibrary():null;
if(f){e.preventDefault();e.stopImmediatePropagation();f()}},true);
const fab=document.createElement('button');fab.id='wdf';fab.textContent='🧠 So‘zlar';fab.onclick=home;document.body.append(fab);
})();
