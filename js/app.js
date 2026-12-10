/* Aksi tombol, event global, router berbasis hash (#beranda, #fauna-komodo, dst.), dan inisialisasi. */
/* aksi */
const toast=(m,t='info')=>{const c={berhasil:'border-[#2E7D32]',peringatan:'border-[#F9A825]',info:'border-[#1565C0]'}[t],d=document.createElement('div');d.className=`rounded-lg border-l-4 ${c} bg-white px-4 py-3 text-sm shadow-lg`;d.textContent=m;$('#ts').append(d);setTimeout(()=>d.remove(),3500)};
const modal=()=>{$('#md').innerHTML=`<div data-a="mc" data-v="bg" class="fixed inset-0 z-50 grid place-items-center bg-black/60 p-4"><div role="dialog" aria-modal="true" aria-labelledby="mt" class="w-full max-w-lg rounded-3xl bg-white p-8"><h2 id="mt" class="text-2xl font-semibold">Panduan Singkat</h2><ul class="mt-5 space-y-4">${[['search','Cari spesies','Ketik nama satwa atau tumbuhan di kolom pencarian.'],['sound','Dengarkan suara satwa','Buka halaman detail fauna, lalu tekan tombol putar.'],['pin','Lihat lokasi di peta','Setiap spesies punya tombol menuju zonanya di Peta Zona.']].map(([i,t,d])=>`<li class="flex gap-3"><span class="mt-1 text-g7">${ic(i)}</span><span><b class="block text-g9">${t}</b><span class="text-mu">${d}</span></span></li>`).join('')}</ul><button id="mo" data-a="mc" class="${BP} mt-7 w-full">Mengerti</button></div></div>`;$('#mo').focus()};
const mc=()=>{$('#md').innerHTML=''};
const AU={t:0,s:0},stopAu=()=>{clearInterval(AU.t);AU.t=0};
const zid=()=>location.hash.slice(6);
const rf=()=>{['k','s','h','z'].forEach(f=>E[f].clear());E.tab='semua';E.n=8};
const A={
skip:()=>app.focus(),menu:()=>{const m=$('#mm');m.hidden=!m.hidden},srch:()=>{const f=$('#sf');f.hidden=!f.hidden;if(!f.hidden)f.elements.q.focus()},ob:()=>{$('#ob').hidden=true},md:modal,
mc:(v,b,e)=>{if(v=='bg'&&e.target!=b)return;mc()},retry:()=>route(),
kls:v=>{rf();E.q='';E.k.add(v);E.keep=1},kall:()=>{rf();E.q='';E.keep=1},
tab:v=>{E.tab=v;E.n=8;paint()},cls:v=>{E.k.has(v)?E.k.delete(v):E.k.add(v);E.n=8;paint()},
rm:v=>{const[f,x]=v.split('|');E[f].delete(x);paint()},rst:()=>{['k','s','h','z'].forEach(f=>E[f].clear());E.q='';E.tab='semua';const i=$('#eq');if(i)i.value='';paint();toast('Filter sudah direset.')},more:()=>{E.n+=4;paint()},
tip:(v,b)=>{const t=$('#tip');t.hidden=!t.hidden;b.setAttribute('aria-expanded',!t.hidden)},
tabd:(v,b)=>{const r=b.closest('[data-tabs]');$$('[role=tab]',r).forEach(t=>{const on=t==b;t.setAttribute('aria-selected',on);t.className=TC(on)});$$('[role=tabpanel]',r).forEach((p,i)=>p.hidden=i!=v)},
aud:(v,b)=>{if(AU.t){stopAu();b.innerHTML=ic('play');return}b.innerHTML=ic('pause');AU.t=setInterval(()=>{AU.s++;if(AU.s>18){AU.s=0;stopAu();b.innerHTML=ic('play')}const p=$('#ap'),t=$('#at');if(p)p.style.width=AU.s/18*100+'%';if(t)t.textContent='00:'+String(AU.s).padStart(2,'0')+' / 00:18'},1000)},
ff:()=>{FI=(FI+1)%FK.length;$('#ff').innerHTML=ffh()},
pz:v=>{const h='peta-'+v;if(location.hash=='#'+h)route();else location.hash=h},mf:v=>{M.f=v;route(1)},
zm:v=>{MZ=v=='0'?1:Math.max(1,Math.min(2.4,MZ+(v=='+'?.4:-.4)));$('#mz').style.width=MZ*100+'%'},
dl:()=>{try{const s=new XMLSerializer().serializeToString($('#mz svg')),u=URL.createObjectURL(new Blob([s],{type:'image/svg+xml'})),a=document.createElement('a');a.href=u;a.download='peta-zooniverse.svg';a.click();setTimeout(()=>URL.revokeObjectURL(u),1000);toast('Peta diunduh sebagai SVG.','berhasil')}catch(e){toast('Peta belum bisa diunduh. Coba lagi.','peringatan')}},
fq:v=>{const i=zid();ZF[i]=ZF[i]==v?'':v;route(1)},
cat:v=>{C.cat=v;C.n=2;$('#cp').innerHTML=cp();$$('[data-a=cat]').forEach(b=>{const on=b.dataset.v==v;b.setAttribute('aria-pressed',on);b.className=chip(on)})},cmore:()=>{C.n+=3;$('#cp').innerHTML=cp()},
gl:v=>{const d=$(`details[data-l="${v}"]`);if(d){d.open=true;d.scrollIntoView({block:'center'})}},
qc:v=>{Q.cat=v;qp()},qn:v=>{Q.n=+v;qp()},qs:()=>{Q.qs=mkQ();Q.i=0;Q.sc=0;Q.lg=[];Q.pk=-1;Q.st='q';qp()},
qa:v=>{const q=Q.qs[Q.i];Q.pk=+v;const ok=Q.pk==q.a;if(ok)Q.sc++;Q.lg.push(ok);Q.st='fb';qp()},
qx:()=>{Q.i++;Q.pk=-1;Q.st=Q.i>=Q.n?'res':'q';qp()},qe:()=>{Q.st='start';qp()},qr:()=>{Q.st='start';qp()}};
Object.assign(A,{
hs:v=>{HI=(HI+ +v+HF.length)%HF.length;$('#hi').innerHTML=ph(HS(),'h-full w-full',1,1280);$('#hc').textContent=hcap()},
gs:v=>{GL.i=+v;const u=GL.list[GL.i];let m=$('#gm img');if(!m){m=document.createElement('img');m.className='absolute inset-0 h-full w-full object-cover';$('#gm>div').append(m)}m.classList.remove('opacity-0');m.onerror=()=>{m.onerror=null;m.src=u};m.src=rs(u,960);$$('#gt button').forEach((b,i)=>{b.classList.toggle('border-y5',i==GL.i);b.classList.toggle('border-transparent',i!=GL.i)})},
lb:async()=>{if(!GL.list.length){const r=await getImg(GL.k);if(r)GL.list=[r.t]}if(GL.list.length)lbx()},
lp:()=>{GL.i=(GL.i+GL.list.length-1)%GL.list.length;lbx()},ln:()=>{GL.i=(GL.i+1)%GL.list.length;lbx()}});
document.addEventListener('click',e=>{const b=e.target.closest('[data-a]');if(b&&A[b.dataset.a])A[b.dataset.a](b.dataset.v,b,e)});
document.addEventListener('keydown',e=>{if(e.key=='Escape'){mc();$('#sf').hidden=true}else if((e.key=='Enter'||e.key==' ')&&e.target.matches('g[data-a]')){e.preventDefault();e.target.dispatchEvent(new MouseEvent('click',{bubbles:true}))}});
document.addEventListener('input',e=>{const t=e.target;if(t.id=='eq'){E.q=t.value;E.n=8;paint()}else if(t.id=='ms'){M.q=t.value;$('#ml').innerHTML=ml()}else if(t.id=='gs'){const q=t.value.trim().toLowerCase();$$('[data-gt]').forEach(d=>d.hidden=!d.dataset.gt.includes(q));$('#ge').hidden=$$('[data-gt]').some(d=>!d.hidden)}});
document.addEventListener('change',e=>{const t=e.target;if(t.dataset.f){const s=E[t.dataset.f];t.checked?s.add(t.value):s.delete(t.value);E.n=8;paint()}else if(t.id=='so'){E.o=t.value;paint()}});
document.addEventListener('submit',e=>{const f=e.target;if(!f.matches('[data-sf]'))return;e.preventDefault();E.q=f.elements.q.value.trim();rf();E.keep=1;$('#sf').hidden=true;if(location.hash=='#eksplorasi')route();else location.hash='eksplorasi'});
/* router */
const NV=[['beranda','Beranda'],['eksplorasi','Eksplorasi Flora & Fauna'],['peta','Peta Zona'],['zooquest','ZooQuest']],NM={beranda:'beranda',eksplorasi:'eksplorasi',fauna:'eksplorasi',flora:'eksplorasi',peta:'peta',zona:'peta',zooquest:'zooquest'};
const cur=()=>(location.hash.slice(1)||'beranda').split('-')[0];let last='';
function route(keep){stopAu();AU.s=0;const h=location.hash.slice(1)||'beranda',i=h.indexOf('-'),r=i<0?h:h.slice(0,i),id=i<0?'':h.slice(i+1);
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
