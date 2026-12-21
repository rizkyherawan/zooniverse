/* V6.5: transform-only idle motion + short click attractions, visibility gating and zone catalog. */
const M63={species:'harimau-sumatera',mode:'route',wide:false,focusZone:'',catalogZone:'hutan-tropis',visible:true,svg:null,observer:null,animations:[],actor:null,soundEnabled:false,sound:null};
const map63Entries=()=>WILDLIFE63.filter(map63Catalog);
function map63Current(){
 const list=map63Entries();return list.find(w=>w.id===M63.species)||list[0]||null;
}
function map63Info(){
 const w=map63Current();if(!w)return '<p class="z6-map-info">Katalog representatif belum tersedia.</p>';
 M63.species=w.id;const s=map63Catalog(w),h=HABITAT63.find(h=>h.id===w.zone),audio=audioFor(s),photo=FOTO[s.id]?.[0],thumb=typeof PHOTO_INFO!=='undefined'?PHOTO_INFO[photo]?.thumb||photo:photo;
 return `<div class="map63-info-top"><div><h3>Kenali penghuni habitat</h3><p>Ketuk flora atau fauna untuk melihat atraksi. Pilih dari daftar untuk mengenalnya.</p></div><label class="map63-species-picker"><span class="sr-only">Pilih spesies representatif</span><select id="map63-species-select" aria-label="Pilih spesies representatif">${HABITAT63.map(h=>`<optgroup label="${esc(h.name)}">${map63Entries().filter(w=>w.zone===h.id).map(v=>`<option value="${esc(v.id)}" ${v.id===w.id?'selected':''}>${esc(map63Catalog(v).n)}</option>`).join('')}</optgroup>`).join('')}</select></label></div>
 <div class="map63-species-detail"><div class="map63-detail-photo">${thumb?`<img src="${esc(thumb)}" alt="${esc(s.n)}" loading="lazy" decoding="async">`:`<span>${ic('leaf')}</span>`}</div><div class="map63-species-content"><div class="map63-species-habitat"><span style="background:${h.color}"></span>${esc(zn(w.zone)?.n||h.name)} · ${s.t==='flora'?'Flora':'Fauna'}</div><h4>${esc(s.n)}</h4><i>${esc(s.l)}</i><p>${esc(h.land)}</p><p class="map63-motion"><b>Atraksi:</b> ${esc(w.motion)}</p><div class="map63-detail-actions"><button type="button" data-v63="replay" class="map63-action map64-replay">${ic('play','h-4 w-4')} Ulangi atraksi</button><a href="#${esc(s.t)}-${esc(s.id)}" class="map63-action">${ic('book','h-4 w-4')} Profil spesies</a><button type="button" data-v63="focusSpecies" class="map63-action">${ic('pin','h-4 w-4')} Fokus di peta</button>${audio?`<button type="button" data-v63="audio" class="map63-action" aria-expanded="false">${ic('sound','h-4 w-4')} Putar rekaman</button>`:''}</div>${audio?'<div id="map63-audio" hidden></div>':''}</div></div>`;
}
function map65ZoneCatalog(){
 const zone=zn(M63.catalogZone)||Z[0];if(!zone)return '<p>Belum ada habitat.</p>';
 M63.catalogZone=zone.id;
 const list=S.filter(s=>s.z===zone.id).sort((a,b)=>a.t.localeCompare(b.t)||a.n.localeCompare(b.n,'id'));
 const fauna=list.filter(s=>s.t==='fauna').length,flora=list.filter(s=>s.t==='flora').length;
 return `<div class="map65-catalog-head"><div><h3 id="map65-zone-title">Flora &amp; fauna per habitat</h3><p>Pilih habitat untuk melihat seluruh spesies, tanpa mengubah pilihan rute.</p></div></div>
 <div class="map65-zone-tabs" role="group" aria-label="Pilih daftar spesies per habitat">${Z.map(z=>`<button type="button" class="map65-zone-tab" data-v63="zoneCatalog" data-value="${esc(z.id)}" aria-pressed="${z.id===zone.id}">${esc(z.n)} <small>${cnt(z.id)}</small></button>`).join('')}</div>
 <p class="map65-zone-summary" aria-live="polite"><strong>${esc(zone.n)}</strong> · ${list.length} spesies · ${fauna} fauna · ${flora} flora</p>
 <div class="map65-zone-grid" tabindex="0" role="region" aria-label="Daftar spesies ${esc(zone.n)}">${list.map(s=>{
  const src=home65Photo(s),thumb=typeof PHOTO_INFO!=='undefined'?PHOTO_INFO[src]?.thumb||src:src;
  return `<a class="map65-catalog-item" href="#${esc(s.t)}-${esc(s.id)}">${thumb?`<img data-home-species="${esc(s.id)}" data-home-photo="${esc(src)}" src="${esc(thumb)}" alt="" loading="lazy" decoding="async">`:`<span class="map65-empty-photo">${ic('leaf')}</span>`}<div><strong>${esc(s.n)}</strong><i>${esc(s.l)}</i><small>${s.t==='flora'?'Flora':'Fauna'}</small></div></a>`;
 }).join('')||'<p>Belum ada spesies dalam habitat ini.</p>'}</div>`;
}
function map65SetCatalog(id,scroll=false){
 const host=$('#map65-zone-catalog');if(!zn(id)||!host)return;
 if(M63.catalogZone!==id){
  const focused=document.activeElement?.matches?.('[data-v63="zoneCatalog"]');
  M63.catalogZone=id;host.innerHTML=map65ZoneCatalog();
  if(focused)host.querySelector(`[data-v63="zoneCatalog"][data-value="${CSS.escape(id)}"]`)?.focus({preventScroll:true});
 }
 if(scroll){host.scrollIntoView({behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth',block:'start'})}
}
function map63Highlight(s=$('#msvg')){
 if(!s)return;
 s.classList.toggle('map63-habitat-mode',M63.mode==='habitat');
 s.querySelectorAll('[data-map-species]').forEach(el=>{const yes=el.dataset.mapSpecies===M63.species;el.classList.toggle('is-inspected',yes);el.setAttribute('aria-pressed',String(yes))});
 const box=$('#map63-layout');if(box)box.classList.toggle('map63-wide',M63.wide);
 document.querySelectorAll('[data-v63="mode"]').forEach(b=>{const yes=b.dataset.value===M63.mode;b.classList.toggle('active',yes);b.setAttribute('aria-pressed',String(yes))});
}
function map63Select(id,scroll=false){
 const w=map63Entries().find(x=>x.id===id);if(!w)return;
 map64SoundStop();M63.species=w.id;const host=$('#map63-info');if(host){const picker=$('#map63-species-select');const focused=picker&&document.activeElement===picker;pauseAnimalAudio();host.innerHTML=map63Info();if(focused)$('#map63-species-select')?.focus({preventScroll:true});if(scroll&&innerWidth<760&&host.getBoundingClientRect().top>innerHeight-80)host.scrollIntoView({behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth',block:'nearest'})}
 map63Highlight();map65SetCatalog(w.zone);
}
function map63Focus(){
 const w=map63Current();if(!w)return;
 M63.focusZone=w.zone;const pick=$('#map63-zone-focus');if(pick)pick.value=w.zone;MAP6.zoom=2.2;MAP6.x=w.x-1200/MAP6.zoom/2;MAP6.y=w.y-800/MAP6.zoom/2;v6MapApply();
 const board=$('.z6-map-board');if(board&&board.getBoundingClientRect().top<65)board.scrollIntoView({block:'center',behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth'});
}
/* Each attraction animates a single lightweight WebP plus a small transient SVG effect.
   Motion is intentionally one-shot and only triggered by explicit interaction. */
const MAP64_MOVES={
 tiger:{name:'Auman & cakar',duration:1250,poses:['translate(0,0) scale(1)','translate(-12px,2px) rotate(-5deg) scale(1.06)','translate(25px,-8px) rotate(4deg) scale(1.12)','translate(13px,-2px) rotate(-3deg)','translate(0,0) scale(1)']},
 rafflesia:{name:'Kelopak berkilau',duration:1000,poses:['scale(1)','scale(1.12) rotate(-3deg)','scale(1.03) rotate(3deg)','scale(1)']},
 komodo:{name:'Komodo menjelajah',duration:1350,poses:['translate(0,0)','translate(13px,-2px) rotate(-3deg)','translate(28px,1px) rotate(3deg)','translate(12px,-1px) rotate(-2deg)','translate(0,0)']},
 myna:{name:'Jalak melompat',duration:1150,poses:['translate(0,0)','translate(-4px,-12px) rotate(-5deg)','translate(15px,-40px) rotate(8deg) scale(1.10)','translate(20px,-14px) rotate(-3deg)','translate(0,0)']},
 jati:{name:'Daun tertiup angin',duration:1250,poses:['rotate(0)','rotate(-6deg)','rotate(7deg)','rotate(-4deg)','rotate(0)']},
 croc:{name:'Meluncur di rawa',duration:1400,poses:['translate(0,0)','translate(-9px,0) rotate(-3deg)','translate(22px,4px) rotate(4deg)','translate(11px,1px)','translate(0,0)']},
 monkey:{name:'Lompatan & salto visual',duration:1450,poses:['translate(0,0) rotate(0deg)','translate(-3px,4px) scale(1.04,.92)','translate(4px,-40px) rotate(115deg)','translate(19px,-55px) rotate(250deg)','translate(8px,-24px) rotate(360deg)','translate(0,0) rotate(360deg)']},
 eagle:{name:'Terbang tinggi',duration:1500,poses:['translate(0,0) scale(1)','translate(-10px,-20px) rotate(-7deg) scale(1.05)','translate(-37px,-77px) rotate(-12deg) scale(.94)','translate(34px,-58px) rotate(10deg) scale(.87)','translate(14px,-14px) rotate(3deg)','translate(0,0) scale(1)']},
 edelweiss:{name:'Bunga tertiup angin',duration:1250,poses:['rotate(0)','rotate(-6deg) scale(1.03)','rotate(6deg)','rotate(-3deg)','rotate(0)']},
 turtle:{name:'Penyu berenang',duration:1550,poses:['translate(0,0) rotate(0)','translate(-13px,-12px) rotate(-12deg)','translate(17px,-28px) rotate(20deg)','translate(34px,-7px) rotate(8deg)','translate(14px,7px) rotate(-6deg)','translate(0,0) rotate(0)']},
 whale:{name:'Hiu paus berenang',duration:1600,poses:['translate(0,0)','translate(-12px,-2px) rotate(-4deg)','translate(29px,1px) rotate(6deg)','translate(41px,7px) rotate(-4deg)','translate(0,0)']},
 mangrove:{name:'Bakau tertiup angin',duration:1300,poses:['rotate(0)','rotate(-5deg)','rotate(6deg)','rotate(-3deg)','rotate(0)']}
};
function map64SoundStop(){if(M63.sound){M63.sound.pause();M63.sound=null}}
function map64Sound(w,info){
 map64SoundStop();if(!M63.soundEnabled||document.hidden)return;
 const a=audioFor(map63Catalog(w));if(!a){if(info)info.textContent+=' Tidak ada rekaman asli untuk spesies ini.';return}
 pauseAnimalAudio();const player=new Audio(a.file);M63.sound=player;player.volume=.65;
 player.addEventListener('timeupdate',()=>{if(player.currentTime>=5)player.pause()});
 player.play().catch(()=>{if(info?.isConnected)info.textContent+=' Rekaman dapat diputar dari detail spesies.'});
 if(info)info.textContent+=' Cuplikan suara asli.';
}
function map64Stop(){for(const a of M63.animations)a.cancel();M63.animations=[];if(M63.actor)M63.actor.classList.remove('map64-acting');M63.actor=null}
function map64Act(id,force=false){
 const el=document.querySelector(`[data-map-species="${CSS.escape(id)}"]`),w=map63Entries().find(x=>x.id===id);if(!el||!w)return;
 const action=MAP64_MOVES[w.kind],label=map63Catalog(w).n,info=$('#z6-map-info');map64Stop();
 if(info)info.textContent=`${label} · ${action.name}.${MAP6.paused?' Animasi dijeda; aktifkan animasi untuk melihat gerak.':''}`;
 if(!document.hidden&&(M63.visible||force))map64Sound(w,info);
 if(MAP6.paused||document.hidden||(!M63.visible&&!force))return;
 const sprite=el.querySelector('.map64-sprite'),fx=el.querySelector('.map64-fx');if(!sprite?.animate)return;
 M63.actor=el;el.classList.add('map64-acting');
 const anim=sprite.animate(action.poses.map(transform=>({transform})),{duration:action.duration,easing:'cubic-bezier(.35,.04,.26,1)',iterations:1});
 M63.animations=[anim];
 if(fx){M63.animations.push(fx.animate([{opacity:0,transform:'scale(.7)'},{opacity:1,transform:'scale(1)',offset:.38},{opacity:.7,transform:'scale(1.14)',offset:.66},{opacity:0,transform:'scale(1.28)'}],{duration:action.duration,easing:'ease-out'}))}
 anim.finished.then(()=>{if(M63.actor===el&&M63.animations[0]===anim){el.classList.remove('map64-acting');M63.animations=[];M63.actor=null;if(info?.isConnected)info.textContent=`${label} · ${action.name}. Ketuk lagi untuk mengulang.`}}).catch(()=>{});
}
function map63Playback(s=$('#msvg')){
 if(!s)return;const paused=MAP6.paused||document.hidden||!M63.visible;
 s.classList.toggle('map65-running',!paused);s.classList.toggle('map65-dragging',!!MAP6.drag);
 if(paused&&M63.actor)map64Stop();if(document.hidden||!M63.visible)map64SoundStop();
 const status=$('#map63-live-status'),txt=MAP6.paused?'Animasi dijeda':paused?'Habitat istirahat':'Habitat hidup';
 if(status){if(status.textContent!==txt)status.textContent=txt;status.classList.toggle('paused',paused)}
}
function map63Watch(){
 const s=$('#msvg');
 if(M63.svg!==s){map64Stop();M63.observer?.disconnect();M63.svg=s;M63.visible=true;
  if(s&&typeof IntersectionObserver==='function'){M63.observer=new IntersectionObserver(entries=>{const e=entries[0];if(e?.target!==M63.svg)return;M63.visible=!!e.isIntersecting;map63Playback(e.target)},{threshold:0.02});M63.observer.observe(s)}
  if(s)map63Highlight(s);
 }
 if(s)map63Playback(s);
}
const map63PriorApply=v6MapApply;
v6MapApply=function(){map63PriorApply();map63Watch()};
const map63PriorAfter=v6AfterRoute;
v6AfterRoute=function(r){map63PriorAfter(r);if(r!=='peta'){map64SoundStop();map64Stop();M63.observer?.disconnect();M63.svg=null;M63.visible=true;}};
document.addEventListener('visibilitychange',()=>map63Playback());
for(const type of ['pointerdown','pointerup','pointercancel'])document.addEventListener(type,()=>{if($('#msvg'))map63Playback()});
document.addEventListener('play',e=>{if(e.target.matches?.('audio[data-animal-audio]'))map64SoundStop()},true);
if(typeof matchMedia==='function')matchMedia('(prefers-reduced-motion: reduce)').addEventListener?.('change',e=>{if(e.matches){MAP6.paused=true;v6MapApply()}});
function map63Toolbar(){
 return `<div class="map63-toolbar"><div class="map63-mode" role="group" aria-label="Lapisan peta"><button type="button" data-v63="mode" data-value="route" aria-pressed="${M63.mode==='route'}" class="${M63.mode==='route'?'active':''}">${ic('pin','h-4 w-4')} Rute</button><button type="button" data-v63="mode" data-value="habitat" aria-pressed="${M63.mode==='habitat'}" class="${M63.mode==='habitat'?'active':''}">${ic('leaf','h-4 w-4')} Habitat</button></div><div class="map63-zoom" role="group" aria-label="Zoom peta"><button type="button" data-v6="mapZoomOut" aria-label="Perkecil peta">−</button><span id="z6-zoom-label">100%</span><button type="button" data-v6="mapZoomIn" aria-label="Perbesar peta">+</button><button type="button" data-v6="mapReset" aria-label="Reset tampilan" title="Reset zoom">${ic('fit','h-4 w-4')}</button></div><label class="map63-focus-picker"><span class="sr-only">Fokus habitat pada peta</span><select id="map63-zone-focus" aria-label="Fokus habitat pada peta"><option value="">Seluruh peta</option>${HABITAT63.map(h=>`<option value="${h.id}" ${M63.focusZone===h.id?'selected':''}>${esc(zn(h.id)?.n||h.name)}</option>`).join('')}</select></label><button type="button" class="map63-pause" data-v6="mapPause" id="z6-map-pause" aria-pressed="${MAP6.paused}">${ic(MAP6.paused?'play':'pause')}${MAP6.paused?'Aktifkan animasi':'Jeda animasi'}</button><button type="button" class="map63-pause map64-sound-toggle" data-v63="soundToggle" aria-pressed="${M63.soundEnabled}" title="Putar cuplikan rekaman asli hingga 5 detik saat gambar diklik, bila tersedia">${ic('sound','h-4 w-4')} ${M63.soundEnabled?'Suara aktif':'Suara nonaktif'}</button></div>`;
}
V.peta=id=>{
 if(id&&zn(id)?.active){M63.catalogZone=id;RZ.selected=new Set([id]);const w=map63Entries().find(a=>a.zone===id);if(w)M63.species=w.id;const h=HABITAT63.find(a=>a.id===id);if(h){M63.focusZone=id;MAP6.zoom=2.4;MAP6.x=h.focus[0]-1200/MAP6.zoom/2;MAP6.y=h.focus[1]-800/MAP6.zoom/2;}}
 if(MAP6.zoom===1)M63.focusZone='';
 RZ.selected=new Set([...RZ.selected].filter(id=>zn(id)?.active));RZ.result=rp();
 return `<div class="v4-wrap map63-wrap">${head('Peta & rute kunjungan','Jelajahi lima habitat yang hidup. Pilih zona untuk menyusun rute, lalu ketuk satwa dan tumbuhan untuk mengenalnya.',lk('rencana','Rencana cerdas',BP,'arrow'))}
 <div id="map63-layout" class="z6-map-layout map63-layout ${M63.wide?'map63-wide':''}"><div class="z6-map-main"><div class="z6-map-card map63-card"><div class="z6-map-bar"><div><div class="map63-status"><span id="map63-live-status" class="${MAP6.paused?'paused':''}">${MAP6.paused?'Animasi dijeda':'Habitat hidup'}</span></div><h2>Peta kawasan Zooniverse</h2><p id="z6-map-summary">${RZ.selected.size} habitat dipilih</p></div><div class="map63-header-actions"><button type="button" data-v63="wide" class="z6-map-plain" aria-pressed="${M63.wide}">${ic('full','h-4 w-4')} <span>${M63.wide?'Peta biasa':'Peta lebar'}</span></button><button type="button" data-v4="downloadMap" class="z6-map-plain">${ic('dl','h-4 w-4')} <span>Unduh SVG</span></button></div></div>
 ${map63Toolbar()}
 <div class="z6-map-board"><div id="route-map">${mapSvg({plan:RZ.selected.size?RZ.result:null})}</div></div>
 <div class="z6-map-bottom map63-map-bottom"><div class="z6-map-legend"><span><i class="route"></i> Rute rekomendasi</span><span><i class="main"></i> Jalur utama</span><span><i class="habitat"></i> Jalur habitat</span><span><i class="map63-boardwalk"></i> Boardwalk</span></div><span class="map63-hint">Ketuk gambar untuk atraksi · Seret setelah zoom</span></div>
 <div id="z6-map-info" class="map63-map-notice" role="status">Satwa bergerak sendiri. Ketuk satwa atau tumbuhan untuk memulai atraksi; pilih titik habitat untuk mengubah rute.</div>
 <section id="map63-info" class="map63-info" aria-label="Spesies representatif">${map63Info()}</section><section id="map65-zone-catalog" class="map65-catalog" aria-labelledby="map65-zone-title">${map65ZoneCatalog()}</section></div>
 <div class="z6-map-note">${ic('info')}<div><strong>Peta ilustrasi, bukan GPS atau denah berskala</strong><p>Habitat dan satwa merupakan ilustrasi edukasi. Atraksi adalah efek visual, bukan dokumentasi gerak asli; rekaman suara diputar terpisah. Rute memakai graf satu arah Dijkstra pada jarak simulasi; estimasi berjalan 70 m/menit belum termasuk waktu menjelajah habitat.</p></div></div></div>
 <aside class="z6-plan-side"><div class="v4-panel z6-zone-panel"><div class="v4-row"><h2>Pilih habitat</h2><span class="z6-count">${Z.length} zona</span></div><div class="z6-plan-buttons">${button('Pilih semua','routeAll','',BS)}${button('Kosongkan','routeClear','',BS)}</div><div class="z6-zone-list">${Z.map(z=>{const src=FOTO[z.im]?.[0]||'',thumb=typeof PHOTO_INFO!=='undefined'?PHOTO_INFO[src]?.thumb||src:src;return `<div class="map65-zone-choice-wrap"><label class="z6-zone-choice ${RZ.selected.has(z.id)?'selected':''}"><input type="checkbox" data-route-check value="${z.id}" ${RZ.selected.has(z.id)?'checked':''} ${z.active?'':'disabled'}><img src="${esc(thumb)}" alt="" loading="lazy"><span><b>${esc(z.n)}</b><small>${cnt(z.id)} spesies · ${z.active?esc(z.w):'Ditutup'}</small></span></label><button type="button" class="map65-zone-open" data-v63="zoneCatalogOpen" data-value="${esc(z.id)}">Lihat ${cnt(z.id)} spesies →</button></div>`}).join('')}</div></div><div class="v4-panel z6-itinerary"><h2>Rute perjalananmu</h2><div id="route-result">${mapResult()}</div></div></aside></div></div>`;
};
document.addEventListener('click',e=>{
 const map=e.target.closest('[data-map-species]');if(map&&!MAP6.blockClick){map63Select(map.dataset.mapSpecies,false);map64Act(map.dataset.mapSpecies);return}
 const pin=e.target.closest('[data-zroute]');if(pin){map65SetCatalog(pin.dataset.zroute);return}
 const b=e.target.closest('[data-v63]');if(!b)return;
 switch(b.dataset.v63){
  case 'zoneCatalog':map65SetCatalog(b.dataset.value);break;
  case 'zoneCatalogOpen':map65SetCatalog(b.dataset.value,true);break;
  case 'soundToggle':M63.soundEnabled=!M63.soundEnabled;if(!M63.soundEnabled)map64SoundStop();b.setAttribute('aria-pressed',String(M63.soundEnabled));b.innerHTML=ic('sound','h-4 w-4')+(M63.soundEnabled?' Suara aktif':' Suara nonaktif');if($('#z6-map-info'))$('#z6-map-info').textContent=M63.soundEnabled?'Ketuk satwa yang memiliki rekaman untuk mendengar cuplikan suara asli (maks. 5 detik).':'Suara atraksi dinonaktifkan. Rekaman tetap dapat diputar di detail spesies.';break;
  case 'mode':M63.mode=b.dataset.value==='habitat'?'habitat':'route';map63Highlight();break;
  case 'wide':M63.wide=!M63.wide;map63Highlight();b.setAttribute('aria-pressed',String(M63.wide));b.querySelector('span').textContent=M63.wide?'Peta biasa':'Peta lebar';break;
  case 'focusSpecies':map63Focus();break;
  case 'replay':{const w=map63Current();if(w){if(MAP6.zoom>1){map63Focus();}const board=$('.z6-map-board');if(board){board.scrollIntoView({behavior:'auto',block:'center'});}map64Act(w.id,true)}break;}
  case 'audio':{
   const panel=$('#map63-audio'),w=map63Current(),s=w&&map63Catalog(w);if(!panel||!s||!audioFor(s))break;
   if(!panel.hidden){panel.querySelector('audio')?.pause();panel.hidden=true;b.setAttribute('aria-expanded','false');b.innerHTML=ic('sound','h-4 w-4')+' Putar rekaman';break}
   panel.hidden=false;panel.innerHTML=animalAudioPanel(s).replace('preload="metadata"','preload="none"');b.setAttribute('aria-expanded','true');b.innerHTML=ic('pause','h-4 w-4')+' Tutup rekaman';
   const player=panel.querySelector('audio');player?.play().catch(()=>animalAudioStatus(player,'Tekan tombol putar untuk mendengarkan rekaman.'));
   break;
  }
 }
});
document.addEventListener('change',e=>{
 if(e.target.matches('[data-route-check]'))map65SetCatalog(e.target.value);
 if(e.target.id==='map63-species-select')map63Select(e.target.value);
 if(e.target.id==='map63-zone-focus'){
  const h=HABITAT63.find(h=>h.id===e.target.value);M63.focusZone=h?.id||'';
  if(!h){MAP6.zoom=1;MAP6.x=0;MAP6.y=0;}
  else {map65SetCatalog(h.id);MAP6.zoom=2.4;MAP6.x=h.focus[0]-1200/MAP6.zoom/2;MAP6.y=h.focus[1]-800/MAP6.zoom/2;const w=map63Entries().find(w=>w.zone===h.id);if(w)map63Select(w.id)}
  v6MapApply();
 }
});
document.addEventListener('click',e=>{if(e.target.closest('[data-v6="mapReset"]')){M63.focusZone='';const sel=$('#map63-zone-focus');if(sel)sel.value='';}});
document.addEventListener('keydown',e=>{if(['Enter',' '].includes(e.key)&&e.target.matches('[data-map-species]')){e.preventDefault();map63Select(e.target.dataset.mapSpecies,false);map64Act(e.target.dataset.mapSpecies)}});

document.addEventListener('click',async e=>{
 const trigger=e.target.closest('[data-v4="downloadMap"]');
 if(!trigger||!$('#map63-layout'))return;
 e.preventDefault();e.stopImmediatePropagation();
 const plan=M63.mode==='route'&&RZ.selected.size?RZ.result:null;
 const status=$('#z6-map-info');trigger.disabled=true;
 try{
  let content=mapSvg({sm:1,plan});
  const paths=[...new Set([...content.matchAll(/href="(\/assets\/map\/[^"]+)"/g)].map(m=>m[1]))];
  const encoded=await Promise.all(paths.map(async path=>{const res=await fetch(path);if(!res.ok)throw Error('Aset peta tidak tersedia');const blob=await res.blob();const data=await new Promise((resolve,reject)=>{const fr=new FileReader();fr.onload=()=>resolve(fr.result);fr.onerror=reject;fr.readAsDataURL(blob)});return [path,data]}));
  for(const [path,data] of encoded)content=content.replaceAll(`href="${path}"`,`href="${data}"`);
  const url=URL.createObjectURL(new Blob([content],{type:'image/svg+xml'})),a=document.createElement('a');a.href=url;a.download='zooniverse-peta-habitat.svg';a.click();setTimeout(()=>URL.revokeObjectURL(url),1000);
  if(status)status.textContent='Peta SVG lengkap telah disiapkan untuk diunduh.';
 }catch(err){if(status)status.textContent='Unduhan peta gagal. Coba lagi setelah peta selesai dimuat.';}
 finally{trigger.disabled=false}
},true);
