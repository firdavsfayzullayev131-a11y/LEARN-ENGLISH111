(()=>{
const get=(k,d)=>{try{return JSON.parse(localStorage.getItem(k))??d}catch(e){return d}},put=(k,v)=>localStorage.setItem(k,JSON.stringify(v));
const esc=s=>String(s||'').replace(/[&<>"]/g,c=>'&#'+c.charCodeAt(0)+';');
const root=document.createElement('div');root.id='pf';document.body.append(root);
const $=s=>root.querySelector(s),KEYS=/^(vocabMaster|dx_|spk_|pr_|eb_|pf_|mx_|cfg_|wd_)/;
function open(){const A=window.StudioAPI||{},me=(A.me&&A.me())||{u:'Mehmon',role:'viewer',guest:1};
const name=get('pf_name',me.u),av=get('pf_avatar',null),goal=get('pf_goal',3),act=get('pf_act',{}),td=act[new Date().toISOString().slice(0,10)]||(()=>{const d=new Date();return act[new Date(d-d.getTimezoneOffset()*6e4).toISOString().slice(0,10)]})()||0;
const row=(id,ic,t,s)=>'<button class="c row" id="q-'+id+'"><span>'+ic+'</span><span><b>'+t+'</b><small>'+s+'</small></span><span>›</span></button>';
const stat=(n,t)=>'<div class="c"><b>'+n+'</b><small>'+t+'</small></div>';
root.style.display='block';root.scrollTop=0;
root.innerHTML='<div><header><button id="x">‹</button><h2>Profil</h2></header>'
+'<div class="hero"><label><span class="av"'+(av?' style="background-image:url('+av+')">':'>'+esc(name[0].toUpperCase()))+'</span><small>📷 Rasmni o‘zgartirish</small><input id="pav" type="file" accept="image/*" hidden></label><h2>'+esc(name)+'</h2></div>'
+'<div class="stats">'+stat(get('wd_words',[]).length,'so‘z')+stat(Object.keys(act).length,'faol kun')+stat(td+' / '+goal,'bugungi maqsad')+'</div>'
+'<div class="c"><b>Ism</b><input id="en" maxlength="30" value="'+esc(name)+'"><b>Kunlik maqsad (mashq)</b><input id="eg" type="number" min="1" max="50" value="'+goal+'"><b>Talaffuz urg‘usi</b><select id="ea"><option value="en-GB">British</option><option value="en-US">American</option></select><button class="p" id="sv">Saqlash</button></div>'
+'<h3>Mashqlar</h3>'+row('wd','🧠','Kunlik so‘zlar','Fleshkard va testlar')+row('mine','📚','Mashqlarim','O‘z matnlaringiz')+row('mv','🎬','Movie Clips','Video darslar')+row('lib','📖','Library','Kitoblar')+row('fs','🎤','Free Speaking','Erkin gapirish')
+'<h3>Boshqaruv</h3>'+(me.role==='owner'?row('adm','🛠','Boshqaruv markazi','Sayt sozlamalari')+row('pp','👥','Odamlar','Foydalanuvchilar')+row('ai','🤖','AI va zaxira','Sozlamalar'):'')+(me.guest?'':row('stu','🎓','Studio','Material qo‘shish'))
+row('bk','💾','Zaxira olish','Natijalarni faylga saqlash')+'<label class="c row"><span>📥</span><span><b>Tiklash</b><small>Zaxira faylini tanlang</small></span><span>›</span><input id="rs" type="file" accept=".json" hidden></label>'+row('rp','🗑','Natijalarni tozalash','Ism va rasm qoladi')+(me.guest?'':row('lo','🚪','Chiqish','Hisobdan chiqish'))+'</div>';
const go=(id,f)=>{const b=$('#q-'+id);if(b)b.onclick=()=>{root.style.display='none';f()}};
$('#x').onclick=()=>root.style.display='none';
go('wd',()=>openWords());go('mine',()=>openMine('article'));go('mv',()=>openMovies());go('lib',()=>openLibrary());go('fs',()=>openFree());
go('adm',()=>openAdmin());go('pp',()=>A.people());go('ai',()=>A.settings());go('stu',()=>A.menu());go('lo',()=>A.logout());
$('#ea').value=get('pr_lang','en-GB');
$('#sv').onclick=()=>{put('pf_name',$('#en').value.trim().slice(0,30)||me.u);put('pf_goal',Math.max(1,Math.min(50,+$('#eg').value||3)));put('pr_lang',$('#ea').value);open();$('#sv').textContent='✅ Saqlandi'};
$('#pav').onchange=e=>{const f=e.target.files[0];if(!f)return;const im=new Image();im.onload=()=>{const c=document.createElement('canvas');c.width=c.height=256;const m=Math.min(im.width,im.height);c.getContext('2d').drawImage(im,(im.width-m)/2,(im.height-m)/2,m,m,0,0,256,256);put('pf_avatar',c.toDataURL('image/jpeg',.8));open()};im.src=URL.createObjectURL(f)};
$('#q-bk').onclick=()=>{const o={};for(let i=0;i<localStorage.length;i++){const k=localStorage.key(i);if(KEYS.test(k))o[k]=localStorage.getItem(k)}const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([JSON.stringify(o)],{type:'application/json'}));a.download='progress-zaxira.json';document.body.append(a);a.click();a.remove()};
$('#rs').onchange=async e=>{try{const o=JSON.parse(await e.target.files[0].text());for(const k in o)if(KEYS.test(k))localStorage.setItem(k,o[k]);location.reload()}catch(x){alert('Fayl o‘qilmadi')}};
$('#q-rp').onclick=()=>{if(!confirm('Barcha natijalar o‘chirilsinmi?'))return;['dx_prog','dx_shadow','spk_done','pr_hist','pr_miss','eb_seen','eb_star','pf_act','wd_score','vocabMaster.v1'].forEach(k=>localStorage.removeItem(k));location.reload()}}
window.openProfile=open;
})();
