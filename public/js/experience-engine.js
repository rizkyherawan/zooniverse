/* Shared deterministic guide and visit planner. No external AI or maps services required. */
(function(root,factory){const model=factory();if(typeof module==='object'&&module.exports)module.exports=model;else root.ZooExperience=model;})(typeof globalThis!=='undefined'?globalThis:this,()=>{
 const norm=x=>String(x||'').normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/[^a-z0-9]+/g,' ').trim();
 const status={CR:'Kritis',EN:'Terancam Punah',VU:'Rentan',NT:'Hampir Terancam',LC:'Risiko Rendah',DD:'Data Kurang'};
 const words=x=>norm(x).split(' ').filter(Boolean);
 const patterns=[
  [/\b(makan|makanan(?:nya)?|memakan|diet|mangsa(?:nya)?|pakan|karnivora|herbivora|omnivora)\b/,'food'],
  [/\b(habitat(?:nya)?|tinggal|hidup di|lokasi(?:nya)?|zona(?:nya)?|persebaran(?:nya)?|asal(?:nya)?)\b/,'habitat'],
  [/\b(punah|konservasi|status(?:nya)?|langka|terancam|lindungi|melindungi)\b/,'status'],
  [/\b(ukuran(?:nya)?|berat(?:nya)?|besar|tinggi(?:nya)?|panjang(?:nya)?|umur(?:nya)?|usia)\b/,'size'],
  [/\b(fakta(?:nya)?|unik|menarik|ciri(?:nya)?|karakteristik|perilaku(?:nya)?)\b/,'fact'],
  [/\b(peran|ekologi|ekosistem|manfaat)\b/,'role'],
  [/\b(banding|bandingkan|perbedaan|beda|membandingkan)\b/,'compare']
 ];
 function guide(question,context,species,zones){
  const q=norm(question),wp=words(q);
  if(!q)return {text:'Ketik pertanyaan tentang flora, fauna, habitat, konservasi atau kunjungan.',ids:[],context:null};
  const found=species.map(s=>{const n=norm(s.n),l=norm(s.l),aliases=(s.w||[]).map(norm);let score=0;for(const phrase of [n,l,...aliases])if(phrase&&(' '+q+' ').includes(' '+phrase+' '))score=Math.max(score,100+phrase.length);
   const nw=words(n);if(nw[0]?.length>=4&&wp.includes(nw[0]))score=Math.max(score,30+nw.filter(w=>wp.includes(w)).length*5);
   if(words(l)[0]?.length>=5&&wp.includes(words(l)[0]))score=Math.max(score,30);
   return {s,score}}).filter(r=>r.score>0).sort((a,b)=>b.score-a.score||a.s.n.localeCompare(b.s.n));
  const exact=found.filter(r=>r.score>=100);
  const x=found[0]?.s||species.find(s=>s.id===context);const intent=patterns.find(([p])=>p.test(q))?.[1];
  const response=(text,ids=[],next=null,action=null)=>({text,ids,context:next,action});
  if(/\b(bandingkan|banding|perbedaan|beda)\b/.test(q)&&found.length>=2){const a=found[0].s,b=(exact.find(r=>r.s.id!==a.id)||found.find(r=>r.s.id!==a.id))?.s;return response(`Mari bandingkan ${a.n} dengan ${b.n}. ${a.n} termasuk ${a.k} dan ${b.n} termasuk ${b.k}; habitatnya ${a.h} dan ${b.h}. Buka perbandingan untuk melihat status, ciri dan perannya secara berdampingan.`,[a.id,b.id],a.id,'compare')}
  if(/\b(tiket|harga|biaya|reservasi|pesan|bayar)\b/.test(q)){const zz=zones.filter(z=>z.active);return response('Harga simulasi per orang per habitat:\n'+zz.map(z=>z.n+': Rp'+Number(z.price).toLocaleString('id-ID')).join('\n')+'\nTiket bisa dipesan melalui halaman Tiket. Pembayaran nyata belum diaktifkan.',[],null,'ticket')}
  if(/\b(rute|jalur|keliling|kunjungan|jalan kaki|waktu\b.*\bjelajah)\b/.test(q))return response('Gunakan Peta Zona untuk memilih habitat dan melihat jalur satu arah terpendek dari masuk hingga keluar. Jika punya batas waktu atau anggaran, Rencana Kunjungan akan memilih kombinasi habitat yang cocok. Estimasi bukan navigasi GPS.',[],null,'plan');
  if(found.length&&found[0].score<100&&!context&&found.filter(r=>r.score===found[0].score).length>1){const matches=found.filter(r=>r.score===found[0].score).slice(0,5).map(r=>r.s);return response('Ada beberapa spesies yang cocok. Pilih nama yang ingin kamu tanyakan: '+matches.map(s=>s.n).join(', ')+'.',matches.map(s=>s.id),null,'choose')}
  if(x&&(found.length||intent)){
   const z=zones.find(z=>z.id===x.z);let ans;
   if(intent==='food')ans=x.t==='fauna'?`${x.n} termasuk ${x.fa?.[3]||'jenis makanan tidak tersedia'}. ${x.tb?.[2]||''}`:`${x.n} adalah tumbuhan. Informasi katalog: ${x.tb?.[0]||x.d}`;
   else if(intent==='habitat')ans=`${x.n}: ${x.tb?.[1]||x.h} ${z?'Di peta simulasi, spesies ini berada di habitat '+z.n+'.':''}`;
   else if(intent==='status')ans=`${x.n} memiliki status ${x.s} — ${status[x.s]||'belum tersedia'} pada katalog Zooniverse. ${x.tb?.[4]||''}`;
   else if(intent==='size')ans=x.t==='fauna'?`${x.n}: ukuran ${x.fa?.[0]||'—'}, berat ${x.fa?.[1]||'—'}, umur ${x.fa?.[2]||'—'}.`:`${x.n}: tinggi ${x.fa?.[0]||'—'}, masa mekar ${x.fa?.[1]||'—'}.`;
   else if(intent==='fact')ans=x.n+': '+(x.f||x.tb?.[0]||x.d);
   else if(intent==='role')ans=x.n+': '+(x.ek||x.d);
   else ans=`${x.n} (${x.l}) — ${x.d} ${x.f||''}`;
   return response(ans,[x.id],x.id,intent==='habitat'?'map':null);
  }
  const habitat=zones.find(z=>q.includes(norm(z.n))||q.includes(norm(z.hb)));
  if(habitat){const own=species.filter(s=>s.z===habitat.id);return response(`${habitat.n}: ${habitat.d} Ada ${own.length} spesies di katalog. Contoh: ${own.slice(0,4).map(s=>s.n).join(', ')}.`,own.slice(0,4).map(s=>s.id),null,'plan')}
  if(/\b(status|konservasi|langka|punah|terancam)\b/.test(q)){const own=species.filter(s=>s.s==='CR');return response('CR (Kritis) adalah kategori dengan risiko kepunahan sangat tinggi di alam liar dalam klasifikasi katalog. Contoh: '+own.slice(0,4).map(s=>s.n).join(', ')+'.',own.slice(0,4).map(s=>s.id),null)}
  if(/\b(mamalia|aves|burung|reptil|amfibi|ikan|pisces|tumbuhan|flora|fauna|invertebrata)\b/.test(q)){const qk=({'burung':'aves','ikan':'pisces'})[wp.find(w=>['burung','ikan'].includes(w))]||wp.find(w=>['mamalia','aves','reptil','amfibi','pisces','tumbuhan','flora','fauna','invertebrata'].includes(w));const own=species.filter(s=>norm(s.k)===qk||s.t===qk);return response('Katalog memiliki '+own.length+' spesies pada kategori ini. Contoh: '+own.slice(0,5).map(s=>s.n).join(', ')+'.',own.slice(0,5).map(s=>s.id))}
  return response('Aku belum menemukan jawaban dari data katalog. Coba sebut nama lengkap spesies, misalnya “makanan Komodo”, “habitat Harimau Sumatera”, atau tanyakan harga tiket dan rute. Aku tidak menjawab di luar katalog Zooniverse.',[],null);
 }
 function planner({minutes,budget,visitors,interest,required},species,zones,router){
  minutes=Number(minutes);budget=Number(budget);visitors=Number(visitors);
  if(!Number.isFinite(minutes)||minutes<15||minutes>600||!Number.isFinite(budget)||budget<0||budget>10000000||!Number.isInteger(visitors)||visitors<1||visitors>10)return {error:'Masukkan waktu 15–600 menit, anggaran 0–10 juta, dan 1–10 pengunjung.'};
  if(!['all','fauna','flora','threatened','Mamalia','Aves','Reptil','Amfibi','Pisces','Invertebrata','Tumbuhan'].includes(interest))return {error:'Minat tidak valid.'};
  const zs=zones.filter(z=>z.active&&router.zones.includes(z.id)),all=[];if(required&&!zs.some(z=>z.id===required))return {error:'Habitat wajib tidak tersedia.'};
  for(let mask=1;mask<1<<zs.length;mask++){const chosen=zs.filter((_,i)=>mask&(1<<i)),ids=chosen.map(z=>z.id);if(required&&!ids.includes(required))continue;
   const route=router.plan(ids);if(!route)continue;
   const dwell=chosen.reduce((sum,z)=>sum+(parseInt(z.w,10)>0?parseInt(z.w,10):30),0),totalMinutes=route.minutes+dwell,price=chosen.reduce((sum,z)=>sum+Number(z.price||0),0)*visitors;
   const entries=species.filter(s=>ids.includes(s.z)),matches=entries.filter(s=>interest==='all'||s.k===interest||s.t===interest||(interest==='threatened'&&['CR','EN','VU'].includes(s.s)));
   all.push({ids,route,totalMinutes,dwell,price,visitors,speciesCount:entries.length,matching:matches.length,highlights:matches.slice(0,4).map(s=>s.id)});
  }
  const feasible=all.filter(r=>r.totalMinutes<=minutes&&r.price<=budget&&(interest==='all'||r.matching>0)).sort((a,b)=>b.matching-a.matching||b.ids.length-a.ids.length||a.totalMinutes-b.totalMinutes||a.price-b.price);
  const alternatives=all.filter(r=>interest==='all'||r.matching>0).sort((a,b)=>(Math.max(0,a.totalMinutes-minutes)/minutes+Math.max(0,a.price-budget)/Math.max(1,budget))-(Math.max(0,b.totalMinutes-minutes)/minutes+Math.max(0,b.price-budget)/Math.max(1,budget))||b.matching-a.matching);
  return {best:feasible[0]||null,alternatives:feasible.slice(1,3),nearest:feasible.length?null:alternatives[0]||null};
 }
 return {guide,planner};
});
