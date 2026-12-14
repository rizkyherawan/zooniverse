/* Aksi tombol, event global, router berbasis hash (#beranda, #fauna-komodo, dst.), dan inisialisasi. */
/* aksi */
const toast=(m,t='info')=>{const c={berhasil:'border-[#2E7D32]',peringatan:'border-[#F9A825]',info:'border-[#1565C0]'}[t],d=document.createElement('div');d.className=`rounded-lg border-l-4 ${c} bg-white px-4 py-3 text-sm shadow-lg`;d.textContent=m;$('#ts').append(d);setTimeout(()=>d.remove(),3500)};
const modal=()=>{$('#md').innerHTML=`<div data-a="mc" data-v="bg" class="fixed inset-0 z-50 grid place-items-center bg-black/60 p-4"><div role="dialog" aria-modal="true" aria-labelledby="mt" class="w-full max-w-lg rounded-3xl bg-white p-8"><h2 id="mt" class="text-2xl font-semibold">Panduan Singkat</h2><ul class="mt-5 space-y-4">${[['search','Cari spesies','Ketik nama satwa atau tumbuhan di kolom pencarian.'],['sound','Dengarkan suara satwa','Buka halaman detail fauna, lalu tekan tombol putar.'],['pin','Lihat lokasi di peta','Setiap spesies punya tombol menuju zonanya di Peta Zona.']].map(([i,t,d])=>`<li class="flex gap-3"><span class="mt-1 text-g7">${ic(i)}</span><span><b class="block text-g9">${t}</b><span class="text-mu">${d}</span></span></li>`).join('')}</ul><button id="mo" data-a="mc" class="${BP} mt-7 w-full">Mengerti</button></div></div>`;$('#mo').focus()};
const mc=()=>{$('#md').innerHTML=''};
const AU={t:0,s:0,el:null,raf:0};
const fmtT=s=>{if(!isFinite(s)||s<0)return'--:--';const m=Math.floor(s/60),d=Math.floor(s%60);return String(m).padStart(2,'0')+':'+String(d).padStart(2,'0')};
const syncAu=a=>{const p=$('#ap'),t=$('#at'),ab=$('#ab'),b=$('#apb'),dur=isFinite(a.duration)&&a.duration>0?a.duration:0,cur=Math.min(a.currentTime||0,dur||a.currentTime||0),pct=dur?Math.min(100,cur/dur*100):0;if(p)p.style.width=pct+'%';if(t)t.textContent=`${fmtT(cur)} / ${fmtT(dur||NaN)}`;if(ab)ab.setAttribute('aria-valuenow',Math.round(pct));if(b){const on=!a.paused&&!a.ended;b.innerHTML=ic(on?'pause':'play');b.setAttribute('aria-label',on?'Jeda suara':'Putar suara')}};
const tickAu=()=>{const a=AU.el;if(!a||a.paused||a.ended){AU.raf=0;return}syncAu(a);AU.raf=requestAnimationFrame(tickAu)};
const stopAu=()=>{clearInterval(AU.t);AU.t=0;cancelAnimationFrame(AU.raf);AU.raf=0;if(AU.el){AU.el.pause();try{AU.el.currentTime=0}catch(e){}AU.el=null}};
const initAu=()=>{const a=$('#au'),ab=$('#ab');if(!a)return;AU.el=a;const s=()=>syncAu(a);a.addEventListener('loadedmetadata',s);a.addEventListener('durationchange',s);a.addEventListener('timeupdate',s);a.addEventListener('play',()=>{s();cancelAnimationFrame(AU.raf);AU.raf=requestAnimationFrame(tickAu)});a.addEventListener('pause',()=>{cancelAnimationFrame(AU.raf);AU.raf=0;s()});a.addEventListener('ended',()=>{cancelAnimationFrame(AU.raf);AU.raf=0;a.currentTime=0;s()});a.addEventListener('error',()=>{cancelAnimationFrame(AU.raf);AU.raf=0;s();const m=$('#as'),t=$('#at');if(m)m.textContent='Berkas suara tidak dapat dimuat.';if(t)t.textContent='--:-- / --:--'});if(ab)ab.addEventListener('keydown',e=>{if(!isFinite(a.duration)||!a.duration)return;const step=Math.max(1,Math.min(5,a.duration*0.1));if(e.key=='ArrowRight'||e.key=='ArrowUp'){e.preventDefault();a.currentTime=Math.min(a.duration,a.currentTime+step);s()}else if(e.key=='ArrowLeft'||e.key=='ArrowDown'){e.preventDefault();a.currentTime=Math.max(0,a.currentTime-step);s()}else if(e.key=='Home'){e.preventDefault();a.currentTime=0;s()}else if(e.key=='End'){e.preventDefault();a.currentTime=a.duration;s()}});if(a.readyState>=1)s()};
const zid=()=>location.hash.slice(6);
const rf=()=>{['k','s','h','z'].forEach(f=>E[f].clear());E.tab='semua';E.n=12};
const A={
skip:()=>app.focus(),menu:()=>{const m=$('#mm');m.hidden=!m.hidden},srch:()=>{const f=$('#sf');f.hidden=!f.hidden;if(!f.hidden)f.elements.q.focus()},ob:()=>{$('#ob').hidden=true},md:modal,
mc:(v,b,e)=>{if(v=='bg'&&e.target!=b)return;mc()},retry:()=>route(),
kls:v=>{rf();E.q='';E.k.add(v);E.keep=1},kall:()=>{rf();E.q='';E.keep=1},
tab:v=>{E.tab=v;E.n=12;paint()},cls:v=>{E.k.has(v)?E.k.delete(v):E.k.add(v);E.n=12;paint()},
rm:v=>{const[f,x]=v.split('|');E[f].delete(x);paint()},rst:()=>{['k','s','h','z'].forEach(f=>E[f].clear());E.q='';E.tab='semua';const i=$('#eq');if(i)i.value='';paint();toast('Filter sudah direset.')},more:()=>{E.n+=12;paint()},
tip:(v,b)=>{const t=$('#tip');t.hidden=!t.hidden;b.setAttribute('aria-expanded',!t.hidden)},
tabd:(v,b)=>{const r=b.closest('[data-tabs]');$$('[role=tab]',r).forEach(t=>{const on=t==b;t.setAttribute('aria-selected',on);t.className=TC(on)});$$('[role=tabpanel]',r).forEach((p,i)=>p.hidden=i!=v)},
aud:(v,b)=>{if(v){const a=$('#au');if(!a)return;AU.el=a;if(a.paused){if(a.ended||(isFinite(a.duration)&&a.duration>0&&a.currentTime>=a.duration))a.currentTime=0;const pr=a.play();if(pr&&pr.catch)pr.catch(()=>{syncAu(a);toast('Berkas suara gagal diputar.','peringatan')})}else a.pause();return}if(AU.t){stopAu();b.innerHTML=ic('play');b.setAttribute('aria-label','Putar suara');return}b.innerHTML=ic('pause');b.setAttribute('aria-label','Jeda suara');AU.t=setInterval(()=>{AU.s++;if(AU.s>18){AU.s=0;stopAu();b.innerHTML=ic('play');b.setAttribute('aria-label','Putar suara')}const p=$('#ap'),t=$('#at');if(p)p.style.width=AU.s/18*100+'%';if(t)t.textContent='00:'+String(AU.s).padStart(2,'0')+' / 00:18'},1000)},
aus:(v,b,e)=>{const a=$('#au');if(!a||!isFinite(a.duration)||!a.duration)return;const r=b.getBoundingClientRect();if(!r.width)return;a.currentTime=Math.max(0,Math.min(1,(e.clientX-r.left)/r.width))*a.duration;syncAu(a)},
ff:()=>{FI=(FI+1)%FK.length;$('#ff').innerHTML=ffh()},
pz:v=>{location.hash=M.s==v?'peta':'peta-'+v},
mf:v=>{M.f=v;const s=$('#msvg');if(s)s.dataset.f=v;$$('[data-a=mf]').forEach(b=>{const on=b.dataset.v==v;b.setAttribute('aria-pressed',on);b.className=chip(on)});$('#ml').innerHTML=ml()},
pf:v=>{const f=FAC[+v],g=$(`#msvg .fac[data-fi="${v}"]`);M.off.delete(+v);if(g)g.style.display='';PM.fly({x:f.x-250,y:f.y-167,w:500});if(g){g.classList.remove('pulse');void g.getBoundingClientRect();g.classList.add('pulse')}},
pl:(v,b)=>{const i=+v;M.off.has(i)?M.off.delete(i):M.off.add(i);const on=!M.off.has(i),g=$(`#msvg .fac[data-fi="${i}"]`);if(g)g.style.display=on?'':'none';b.setAttribute('aria-pressed',on);b.className=chip(on)+' inline-flex items-center gap-1.5'},
fs:()=>{const w=$('#mapw');try{(document.fullscreenElement?document.exitFullscreen():w.requestFullscreen()).catch(()=>{})}catch(e){}},
zm:v=>{if(v=='0')PM.fly(FULL);else PM.zoom(v=='+'?.7:1/.7)},
dl:()=>{try{const c=$('#msvg').cloneNode(true);c.setAttribute('viewBox','0 0 1200 800');c.setAttribute('width','1200');c.setAttribute('height','800');c.removeAttribute('class');c.removeAttribute('style');const s=new XMLSerializer().serializeToString(c),u=URL.createObjectURL(new Blob([s],{type:'image/svg+xml'})),b=document.createElement('a');b.href=u;b.download='peta-zooniverse.svg';b.click();setTimeout(()=>URL.revokeObjectURL(u),1000);toast('Peta diunduh sebagai SVG.','berhasil')}catch(e){toast('Peta belum bisa diunduh. Coba lagi.','peringatan')}},
fq:v=>{const i=zid();ZF[i]=ZF[i]==v?'':v;route(1)},
cat:v=>{C.cat=v;C.n=2;$('#cp').innerHTML=cp();$$('[data-a=cat]').forEach(b=>{const on=b.dataset.v==v;b.setAttribute('aria-pressed',on);b.className=chip(on)})},cmore:()=>{C.n+=3;$('#cp').innerHTML=cp()},
gl:v=>{const d=$(`details[data-l="${v}"]`);if(d){d.open=true;d.scrollIntoView({block:'center'})}},
qc:v=>{Q.cat=v;qp()},qn:v=>{Q.n=+v;qp()},qs:()=>{Q.qs=mkQ();Q.i=0;Q.sc=0;Q.lg=[];Q.pk=-1;Q.st='q';qp()},
qa:v=>{const q=Q.qs[Q.i];Q.pk=+v;const ok=Q.pk==q.a;if(ok)Q.sc++;Q.lg.push(ok);Q.st='fb';qp()},
qx:()=>{Q.i++;Q.pk=-1;Q.st=Q.i>=Q.n?'res':'q';qp()},qe:()=>{Q.st='start';qp()},qr:()=>{Q.st='start';qp()}};
Object.assign(A,{
zt:v=>{M.zt=v;const z=$('#zsp');if(z)z.innerHTML=zlist(zn(M.s))},
hs:v=>{HI=(HI+ +v+HF.length)%HF.length;$('#hi').innerHTML=ph(HS(),'h-full w-full',1,1280);$('#hc').textContent=hcap()},
gs:v=>{GL.i=+v;const u=GL.list[GL.i];let m=$('#gm img');if(!m){m=document.createElement('img');m.className='absolute inset-0 h-full w-full object-cover';$('#gm>div').append(m)}m.classList.remove('opacity-0');m.onerror=()=>{m.onerror=null;m.src=u};m.src=rs(u,960);$$('#gt button').forEach((b,i)=>{b.classList.toggle('border-y5',i==GL.i);b.classList.toggle('border-transparent',i!=GL.i)})},
lb:async()=>{if(!GL.list.length){const r=await getImg(GL.k);if(r)GL.list=[r.t]}if(GL.list.length)lbx()},
lp:()=>{GL.i=(GL.i+GL.list.length-1)%GL.list.length;lbx()},ln:()=>{GL.i=(GL.i+1)%GL.list.length;lbx()}});
document.addEventListener('click',e=>{if(drag&&drag.m)return;const b=e.target.closest('[data-a]');if(b&&A[b.dataset.a])A[b.dataset.a](b.dataset.v,b,e)});
document.addEventListener('keydown',e=>{if(e.key=='Escape'){mc();$('#sf').hidden=true}else if((e.key=='Enter'||e.key==' ')&&e.target.matches('g[data-a]')){e.preventDefault();e.target.dispatchEvent(new MouseEvent('click',{bubbles:true}))}});
document.addEventListener('input',e=>{const t=e.target;if(t.id=='eq'){E.q=t.value;E.n=12;paint()}else if(t.id=='ms'){M.q=t.value;$('#ml').innerHTML=ml()}else if(t.id=='gs'){const q=t.value.trim().toLowerCase();$$('[data-gt]').forEach(d=>d.hidden=!d.dataset.gt.includes(q));$('#ge').hidden=$$('[data-gt]').some(d=>!d.hidden)}});
document.addEventListener('change',e=>{const t=e.target;if(t.dataset.f){const s=E[t.dataset.f];t.checked?s.add(t.value):s.delete(t.value);E.n=12;paint()}else if(t.id=='so'){E.o=t.value;paint()}});
document.addEventListener('submit',e=>{const f=e.target;if(!f.matches('[data-sf]'))return;e.preventDefault();E.q=f.elements.q.value.trim();rf();E.keep=1;$('#sf').hidden=true;if(location.hash=='#eksplorasi')route();else location.hash='eksplorasi'});
/* peta: geser dengan seret, zoom Ctrl+roda, dan tooltip */
let drag=null;
document.addEventListener('pointerdown',e=>{const s=e.target.closest&&e.target.closest('#msvg');if(!s||e.button)return;drag={x:e.clientX,y:e.clientY,v:{...PM.vb},m:0}});
document.addEventListener('pointermove',e=>{const w=$('#mapw');if(!w)return;
if(drag){const dx=e.clientX-drag.x,dy=e.clientY-drag.y;if(Math.abs(dx)+Math.abs(dy)>5)drag.m=1;const r=$('#msvg').getBoundingClientRect();if(drag.m&&r.width&&drag.v.w<1200){const k=drag.v.w/r.width;PM.set(drag.v.x-dx*k,drag.v.y-dy*k,drag.v.w)}}
const t=$('#mtip'),h=e.target.closest&&e.target.closest('[data-zid],[data-fn]');
if(!h||(drag&&drag.m)){t.hidden=true;return}
const r=w.getBoundingClientRect();t.textContent=h.dataset.zid?`${zn(h.dataset.zid).n} · ${cnt(h.dataset.zid)} spesies`:h.dataset.fn;t.hidden=false;t.style.left=Math.max(4,Math.min(r.width-200,e.clientX-r.left+14))+'px';t.style.top=(e.clientY-r.top+14)+'px'});
document.addEventListener('pointerup',()=>{setTimeout(()=>{drag=null},0)});
document.addEventListener('wheel',e=>{const s=e.target.closest&&e.target.closest('#msvg');if(!s||!e.ctrlKey)return;e.preventDefault();const r=s.getBoundingClientRect(),v=PM.vb;PM.zoom(e.deltaY>0?1.15:.87,v.x+(e.clientX-r.left)/r.width*v.w,v.y+(e.clientY-r.top)/r.height*v.h)},{passive:false});
/* router */
const NV=[['beranda','Beranda'],['eksplorasi','Eksplorasi Flora & Fauna'],['peta','Peta Zona'],['zooquest','ZooQuest']],NM={beranda:'beranda',eksplorasi:'eksplorasi',fauna:'eksplorasi',flora:'eksplorasi',peta:'peta',zona:'peta',zooquest:'zooquest'};
const cur=()=>(location.hash.slice(1)||'beranda').split('-')[0];let last='';
function route(keep){stopAu();AU.s=0;const h=location.hash.slice(1)||'beranda',i=h.indexOf('-'),r=i<0?h:h.slice(0,i),id=i<0?'':h.slice(i+1);
if(r=='peta'&&last=='peta'&&$('#msvg')&&(!id||zn(id))){PM.sel(id);return}
if(r=='eksplorasi'&&last!='eksplorasi'){if(!E.keep&&last!='fauna'&&last!='flora'){E.q='';rf()}E.load=1;setTimeout(()=>{E.load=0;if(cur()=='eksplorasi')paint()},500)}
PS=null;let html;try{html=(Object.prototype.hasOwnProperty.call(V,r)?V[r](id):0)||V.nf()}catch(e){console.error(e);html=V.err()}
app.innerHTML=`<div class="fade">${html}</div>`;if(PS)PS();document.title=($('h1',app)?.textContent||'Zooniverse')+' | Zooniverse';
$$('#nv a,#mm a').forEach(a=>{const on=a.dataset.r==NM[r];a.classList.toggle('border-y5',on);a.classList.toggle('border-transparent',!on);a.classList.toggle('font-semibold',on);on?a.setAttribute('aria-current','page'):a.removeAttribute('aria-current')});
if(r=='konservasi'&&id=='glosarium')$('#glosarium').scrollIntoView();else if(!keep&&!(r=='peta'&&last=='peta'))scrollTo(0,0);
last=r;E.keep=0;$('#mm').hidden=true}
const ob=()=>{$('#ob').hidden=!(!navigator.onLine||/2g/.test(navigator.connection?.effectiveType||''))};
$('#lg').innerHTML=ic('leaf','h-6 w-6')+'Zooniverse';$('#b1').innerHTML=ic('search');$('#b2').innerHTML=ic('menu');
$('#nv').innerHTML=NV.map(([h,t])=>`<a href="#${h}" data-r="${h}" class="border-b-2 border-transparent py-5 hover:text-g7">${t}</a>`).join('');
$('#mm').innerHTML=NV.map(([h,t])=>`<a href="#${h}" data-r="${h}" class="border-l-4 border-transparent py-3 pl-3">${t}</a>`).join('');
addEventListener('hashchange',()=>route());addEventListener('online',ob);addEventListener('offline',ob);ob();route();
try{if(!localStorage.zv){localStorage.zv=1;setTimeout(modal,700)}}catch(e){}
