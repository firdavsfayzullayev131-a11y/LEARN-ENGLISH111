/* AI Vocabulary Master: yagona premium dizayn + British videolar */
(()=>{
const IDS=['pn','lb','dx','eb','pf','mx','mv','st','ad','wd'],O='html :is('+IDS.map(i=>'#'+i)+')';
const css=`
§{position:fixed;inset:0;overflow:auto;padding:16px 16px 110px;color:#17155c!important;font:500 16px/1.5 system-ui;background:radial-gradient(520px 300px at 100% 0,#c9b8ff,transparent 65%),radial-gradient(460px 340px at -10% 55%,#d9ceff,transparent 70%),linear-gradient(180deg,#f3efff,#e9e5ff)!important}
html :is(#wd,#pf){display:none;z-index:10000}
§>div{max-width:600px;margin:auto}
§ :is(h2,h3,b,p,summary,label,span){color:#17155c}
§ :is(h2,h3,b){font-weight:800}
§>div>h2{font-size:25px;margin:12px 0;padding:24px 20px;border-radius:28px;color:#fff!important;background:radial-gradient(220px 120px at 90% 0,#a78bfa99,transparent),linear-gradient(135deg,#2a14b8,#6d3df5 70%,#9061f9);box-shadow:0 18px 34px -18px #4c1dd6}
§ :is(small,.mut){color:#55528f!important}
§ :is(.c,.pc,.cd,.bk,.it,.tc,.mc,details){background:linear-gradient(160deg,#fff,#f6f3ff)!important;border:1px solid #fff!important;border-radius:24px!important;box-shadow:0 14px 28px -18px #4c2fd680!important;padding:16px;margin:10px 0}
§ button{min-height:48px;margin:4px 2px;padding:11px 18px;border:1px solid #fff!important;border-radius:18px!important;background:linear-gradient(160deg,#fff,#e9e3ff)!important;color:#2b16b5!important;font:700 15px system-ui;box-shadow:0 10px 20px -14px #4c2fd6;cursor:pointer}
§ :is(button.pc,button.c){width:100%;text-align:left}
§ :is(button.p,button.big,button.on,button.ok,#ck,#in,#go,#add,button[style*="109, 74, 255"],button[style*="6d4aff"]){background:linear-gradient(135deg,#6a45f5,#3216c4)!important;color:#fff!important;border-color:#8f75ff!important}
§ :is(button.p,button.big,#ck){width:100%;min-height:56px;font-size:17px}
§ .n{background:linear-gradient(145deg,#7c5cff,#3b1fd1)!important;color:#fff!important}
§ .gr{display:grid;grid-template-columns:repeat(5,1fr);gap:9px}§ .gr button{margin:0;padding:6px;aspect-ratio:1}§ .gr i{display:block;font:600 11px system-ui}
§ :is(.tg,.gr) button.done{background:#c9f7dc!important;color:#08603a!important}
§ :is(input,textarea,select){box-sizing:border-box;width:100%;margin:6px 0 12px;padding:15px;border:2px solid #ddd3ff!important;border-radius:20px;background:#fff!important;color:#17155c!important;font:600 16px system-ui}
§ :is(input[type=range],input[type=checkbox]){width:auto}
§ .bar{height:9px;border-radius:99px;background:#ddd5ff!important;overflow:hidden}§ .bar i{display:block;height:100%;background:linear-gradient(90deg,#4f2be0,#9b6bff)!important}
§ button:active{transform:scale(.96)}
§ header{display:flex;align-items:center;gap:12px}
§ .row{display:flex;align-items:center;gap:10px;flex-wrap:wrap}§ button.row{flex-wrap:nowrap}§ button.row span:nth-child(2){flex:1}§ .row small{display:block}
§ .sg.cur{background:#e2d9ff!important;border-radius:14px;padding:8px}§ .sg span.on{background:#4f2be0;color:#fff;border-radius:6px}
html #wd .grid{display:grid;grid-template-columns:1fr 1fr;gap:10px}html #wd .grid button{min-height:92px;margin:0}html #wd .grid b{display:block}
html #wd .flash{display:grid;place-items:center;width:100%;min-height:200px;margin:12px 0;border-radius:30px!important;background:linear-gradient(135deg,#2a14b8,#7c4dff)!important;color:#fff!important;font:800 29px system-ui;text-align:center}
html #wd .opt{width:100%;text-align:left}html #wd .ok{background:#c9f7dc!important;color:#08603a!important}html #wd .no{background:#ffd9e2!important;color:#8f0f33!important}
html #pf .hero{text-align:center;border-radius:30px;padding:24px;background:radial-gradient(200px 130px at 85% 10%,#b794f6aa,transparent),linear-gradient(135deg,#2a14b8,#7c4dff);box-shadow:0 20px 36px -20px #4c1dd6}
html #pf .hero :is(h2,small){color:#fff!important}
html #pf .av{display:grid;place-items:center;width:108px;height:108px;margin:auto;border:4px solid #fff;border-radius:50%;background-color:#4f2be0;background-size:cover;color:#fff;font-size:44px;font-weight:800}
html #pf .stats{display:grid;grid-template-columns:repeat(3,1fr);gap:9px;text-align:center}html #pf .stats b{display:block;font-size:23px}
html #dx .player{padding:18px;border-radius:26px;background:#fff;box-shadow:0 16px 30px -18px #4c2fd6;flex-wrap:nowrap}
html #dx .player #pl{flex:none!important;width:62px;height:62px;min-height:62px;padding:0;border-radius:50%!important;font-size:24px;background:linear-gradient(135deg,#6a45f5,#3216c4)!important;color:#fff!important}
.trk{flex:1;height:8px;border-radius:99px;background:#ddd5ff;overflow:hidden}.trk i{display:block;width:0;height:100%;background:#5b36ee}
.micart{display:flex;justify-content:center;align-items:center;gap:6px;margin:14px 0 22px}.micart i{width:6px;height:28px;border-radius:9px;background:#9b7cff;animation:wv 1.1s ease-in-out infinite alternate}.micart i:nth-child(odd){animation-delay:.4s}@keyframes wv{to{height:62px}}
html #pn .micart button{width:104px;height:104px;margin:0 14px;padding:0;border-radius:50%!important;font-size:46px;background:linear-gradient(145deg,#8363ff,#3216c4)!important;box-shadow:0 0 0 14px #7c5cff26,0 20px 30px -12px #3216c4}
#nv{position:fixed;left:10px;right:10px;bottom:calc(10px + env(safe-area-inset-bottom,0px));z-index:10001;display:none;justify-content:space-around;max-width:580px;margin:auto;padding:8px;border-radius:28px;background:#fff;box-shadow:0 14px 34px -10px #3216c466}
#nv button{border:0;background:none;color:#4a4785;font:700 11px system-ui;padding:4px 8px}#nv span{display:block;font-size:22px}
#wdf{position:fixed;left:12px;bottom:96px;z-index:9000;border:0;border-radius:99px;padding:14px 18px;background:linear-gradient(135deg,#6a45f5,#3216c4);color:#fff;font:700 15px system-ui;box-shadow:0 10px 24px -8px #3216c4}
#bv{display:grid;gap:14px}#bv a{display:block;border-radius:24px;overflow:hidden;background:#241d73;text-decoration:none;box-shadow:0 14px 28px -16px #3216c4}#bv img,#bv iframe{display:block;width:100%;aspect-ratio:16/9;border:0;object-fit:cover}#bv b{display:block;padding:12px 16px;color:#fff!important}`;
const st=document.createElement('style');st.textContent=css.replaceAll('§',O);document.head.append(st);
const V=[['aZJ51TVW7SA','Space'],['-p1gn1lMVqw','Sport'],['VxQNOXpoLC8','Conflict'],['CYcYeTaBRvE','The Future'],['72Jatay2T6g','Language 3'],['gP2HftJJwSE','Language 2'],['WMokf0EgTcA','Wellbeing'],['bKfFvme1b8I','Food'],['Xz0zvScgW48','Women'],['0EPYNMJv-oQ','Artificial intelligence']];
function add(){const w=document.querySelector('#mv>div');if(!w||!w.querySelector('#x')||w.querySelector('#bv'))return;
w.insertAdjacentHTML('beforeend','<h3>🇬🇧 BBC Learning English · 30 daqiqalik darslar</h3><div id="bv">'+V.map(v=>'<a href="https://youtu.be/'+v[0]+'" data-v="'+v[0]+'"><img loading="lazy" alt="" src="https://i.ytimg.com/vi/'+v[0]+'/hqdefault.jpg"><b>▶ '+v[1]+'</b></a>').join('')+'</div>')}
document.addEventListener('click',e=>{const a=e.target.closest('#bv a');if(!a||!navigator.onLine)return;e.preventDefault();a.querySelector('img')?.replaceWith(Object.assign(document.createElement('iframe'),{src:'https://www.youtube.com/embed/'+a.dataset.v+'?autoplay=1&cc_load_policy=1',allow:'autoplay; fullscreen; encrypted-media',allowFullscreen:true}))});
const el=(h)=>{const d=document.createElement('div');d.innerHTML=h;return d.firstElementChild};
const shown=()=>IDS.map(i=>document.getElementById(i)).filter(e=>e&&getComputedStyle(e).display!=='none');
const shut=()=>{try{speechSynthesis.cancel()}catch(e){}shown().forEach(e=>e.style.display='none')};
const nv=el('<nav class="nav" id="nv">'+items.map(([ic,label],k)=>ic==='mid'?'<button class="mid" data-k="'+k+'"><span class="orb">'+I.cap+'</span>'+label+'</button>':'<button data-k="'+k+'">'+I[ic]+'<span>'+label+'</span></button>').join('')+'</nav>');document.body.append(nv);
let tab=2;nv.onclick=e=>{const b=e.target.closest('button');if(!b)return;const k=+b.dataset.k;tab=k;shut();if(k===1)openLibrary();else if(k===4)openProfile();else go(['home',0,'tools','course'][k])};
window.addEventListener('click',e=>{if(e.target.closest('.nav:not(#nv) [data-go="library"]')){e.preventDefault();e.stopImmediatePropagation();openLibrary()}},true);
/* audio pleyer va mikrofon bezagi */
function decorate(){
 const pl=document.querySelector('#dx #pl');if(pl&&document.querySelector('#dx #ta')&&!pl.parentNode.classList.contains('player')){pl.parentNode.classList.add('player');pl.textContent='▶';const t=el('<div class="trk"><i></i></div>');pl.after(t);
  pl.addEventListener('click',()=>{let p=0;clearInterval(t.iv);t.iv=setInterval(()=>{const on=window.speechSynthesis&&speechSynthesis.speaking;p=on?Math.min(95,p+3):100;t.firstChild.style.width=p+'%';if(!on)clearInterval(t.iv)},200)})}
 const ta=document.querySelector('#dx #ta');if(ta&&!document.querySelector('#dx .art'))ta.parentNode.append(el('<img class="art" src="art-listen.jpg" alt="">'));
 const lb=document.querySelector('#lb>div');if(lb&&/Hali/.test(lb.textContent)&&!lb.querySelector('.art'))lb.append(el('<img class="art" src="art-books.jpg" alt="">'));
 const m=document.querySelector('#pn #mic');if(m&&!document.querySelector('#pn .micart')){const a=el('<button class="micart" aria-label="Gapirish"><img src="art-mic.jpg" alt=""></button>');a.onclick=()=>m.click();m.before(a)}
}
/* ko'rinmay qoladigan yozuv va to'q kartalarni tuzatish */
const rgb=s=>(s.match(/[\d.]+/g)||[]).map(Number),lum=c=>{const f=v=>(v/=255)<=.03928?v/12.92:((v+.055)/1.055)**2.4;return .2126*f(c[0])+.7152*f(c[1])+.0722*f(c[2])};
const bgOf=e=>{for(;e&&!IDS.includes(e.id);e=e.parentElement){const s=getComputedStyle(e);if(/gradient/.test(s.backgroundImage)){const c=s.backgroundImage.match(/rgba?\([^)]*\)/g);return lum(rgb(c[c.length-1]))}const c=rgb(s.backgroundColor);if(c.length&&(c[3]??1)>.5)return lum(c)}return .85};
function fix(){for(const root of shown())for(const e of root.querySelectorAll('*')){const s=getComputedStyle(e),c=rgb(s.backgroundColor);
 if(!/^(BUTTON|I|IMG|IFRAME|VIDEO|SPAN)$/.test(e.tagName)&&s.backgroundImage==='none'&&c.length&&(c[3]??1)>.5&&lum(c)<.12&&e.textContent.trim()&&!e.querySelector('video,iframe,img'))e.style.setProperty('background','#fff','important');
 if(![...e.childNodes].some(n=>n.nodeType===3&&n.textContent.trim()))continue;
 const b=bgOf(e),t=lum(rgb(getComputedStyle(e).color));if((Math.max(b,t)+.05)/(Math.min(b,t)+.05)<3.5)e.style.setProperty('color',b>.25?'#17155c':'#fff','important')}}
let wait;const run=()=>{cancelAnimationFrame(wait);wait=requestAnimationFrame(()=>{add();decorate();fix();const o=shown().length;nv.style.display=o?'flex':'none';nv.querySelectorAll('button').forEach((x,k)=>x.classList.toggle('on',document.getElementById('lb')?.style.display==='block'?k===1:document.getElementById('pf')?.style.display==='block'?k===4:k===2))})};
new MutationObserver(m=>{if(m.some(x=>x.target!==nv))run()}).observe(document.body,{childList:true,subtree:true,attributes:true,attributeFilter:['style','hidden']});run();
})();
{const s=document.createElement('style');s.textContent='html #dx .player #pl,html #pn .micart button{display:grid;place-items:center;text-align:center}html :is(#dx,#wd) :is(.gr,.tg) button{display:grid;place-content:center;text-align:center;font-size:17px}html :is(#pn,#lb,#dx,#eb,#pf,#mx,#mv,#st,#ad,#wd)>div>h2,html #pf .hero :is(h2,small){color:#fff!important}';document.head.append(s)}
{const s=document.createElement('style');s.textContent=`#wdf,#stb{display:none!important}
#nv{position:fixed;display:none;z-index:10001;max-width:580px;margin:auto;justify-content:stretch;padding:0}
#nv button{margin:0;padding:0;background:none;box-shadow:none;border:0;color:var(--mut)}#nv button.mid{padding-bottom:9px}#nv span{font-size:11px}#nv .orb{font-size:0}#nv button.on{color:var(--pri)}
html #pn button.micart{display:block;width:100%;padding:0;border:0!important;background:none!important;box-shadow:none}
.micart img,.art{display:block;width:100%;max-width:390px;margin:0 auto;border-radius:36px;-webkit-mask-image:radial-gradient(farthest-side,#000 68%,transparent 100%);mask-image:radial-gradient(farthest-side,#000 68%,transparent 100%)}
html #pf .hero{background:linear-gradient(90deg,#2a14b8 45%,#2a14b866 75%,transparent),url(art-ben.jpg) right center/auto 100% no-repeat,linear-gradient(135deg,#2a14b8,#7c4dff)}`;document.head.append(s)}
{const s=document.createElement('style');s.textContent='#nv span.orb{display:grid;place-items:center}';document.head.append(s)}
{const s=document.createElement('style');s.textContent='html #lb img.art{max-width:250px}';document.head.append(s)}
